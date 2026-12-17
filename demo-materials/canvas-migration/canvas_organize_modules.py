#!/usr/bin/env python3
"""
canvas_organize_modules.py -- put every module in the order you planned, add
missing items, remove duplicate copies, and clear out leftover modules.

DRY RUN BY DEFAULT. Without --apply, this prints what it would do and changes
nothing. Run the dry run, read it, then run again with --apply.

The plan is a CSV file with these columns (same as canvas_build_modules.py):

    module,type,ref,title,indent

Unlike canvas_build_modules.py, the plan lists EVERY item a module should
contain, in the order it should appear, including items already there
(template overview pages, SubHeaders, Kaltura or Zoom links).

    module  Exact name of an existing module. This script never creates modules.
    type    Page, Assignment, Quiz, Discussion, File, SubHeader, ExternalUrl,
            or ExternalTool (ExternalTool items can be ordered, not added)
    ref     Page: page_url; ExternalUrl: web address; SubHeader and
            ExternalTool: leave blank; everything else: numeric id
            (all from inventory.md)
    title   Required for SubHeader, ExternalUrl, ExternalTool (exact title)
    indent  Optional: 0, 1, or 2

For each module named in the plan, --apply:
  1. removes extra copies of an item that appears more than once in it
  2. adds plan items that are not in it yet
  3. puts the plan items in plan order at the top of the module; items in the
     module but not in the plan go after them and are listed for you
     (add --remove-unplanned to take those out of the module instead)
  4. sets indent where the plan gives one

Modules not named in the plan (for example, modules the Blackboard import
created, or a second module with the same name) are "leftovers". The dry run
says whether every item in each leftover is now in a planned module. With
--delete-leftovers, those fully covered leftovers are deleted. Use
--keep "Module name" (repeatable) to protect one.

Removing an item from a module, or deleting a module, removes only the link in
the Modules page. Pages, files, assignments, quizzes and discussions stay in
the course. This script never deletes course content.

Other options:
    --only "Module name"   work on one module (a safe first test)
    --order-modules        also put the planned modules in plan order at the
                           top of the Modules page

Setup (Mac Terminal; on Windows PowerShell use $env:NAME="value"):
    export CANVAS_BASE_URL="https://drexel.instructure.com"
    read -rs "CANVAS_TOKEN?Paste your Canvas token: "; echo; export CANVAS_TOKEN

Run:
    python3 canvas_organize_modules.py COURSE_ID module_plan.csv            # dry run
    python3 canvas_organize_modules.py COURSE_ID module_plan.csv --apply    # make changes

Always try it in a sandbox course first.
Uses only the Python standard library. No installs needed.
"""

import csv
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ADDABLE = {"Page", "Assignment", "Quiz", "Discussion", "File", "SubHeader", "ExternalUrl"}
ORDER_ONLY = {"ExternalTool"}
TITLE_KEYED = {"SubHeader", "ExternalTool"}


def say(msg=""):
    print(msg, flush=True)


class Canvas:
    def __init__(self, base, token):
        self.base, self.token = base, token

    def call(self, method, path, fields=None):
        """One API call, with a short wait-and-retry if Canvas throttles us."""
        data = urllib.parse.urlencode(fields or {}, doseq=True).encode() if fields else None
        url = path if path.startswith("http") else f"{self.base}/api/v1{path}"
        for attempt in range(4):
            req = urllib.request.Request(url, data=data, method=method,
                                         headers={"Authorization": f"Bearer {self.token}"})
            try:
                with urllib.request.urlopen(req, timeout=60) as resp:
                    body = resp.read()
                    return (json.loads(body) if body else {}), resp.headers.get("Link", "")
            except urllib.error.HTTPError as e:
                text = e.read().decode(errors="replace")
                if e.code == 403 and "Rate Limit" in text and attempt < 3:
                    time.sleep(2 * (attempt + 1))
                    continue
                raise

    def get_all(self, path, params=None):
        params = dict(params or {})
        params.setdefault("per_page", 100)
        url = f"{self.base}/api/v1{path}?{urllib.parse.urlencode(params, doseq=True)}"
        out = []
        while url:
            data, link = self.call("GET", url)
            out.extend(data)
            m = re.search(r'<([^>]+)>;\s*rel="next"', link)
            url = m.group(1) if m else None
        return out


def plan_key(t, ref, title):
    if t in TITLE_KEYED:
        return (t, title.strip())
    return (t, str(ref).strip())


def item_key(it):
    t = it.get("type")
    if t in TITLE_KEYED:
        return (t, (it.get("title") or "").strip())
    if t == "Page":
        return (t, str(it.get("page_url") or ""))
    if t == "ExternalUrl":
        return (t, str(it.get("external_url") or ""))
    return (t, str(it.get("content_id") or ""))


def label(it_or_row, known=None):
    t = it_or_row.get("type")
    title = it_or_row.get("title") or ""
    if not title and known is not None:
        ref = it_or_row.get("ref") or it_or_row.get("page_url") or str(it_or_row.get("content_id") or "")
        title = known.get(t, {}).get(ref, ref)
    return f"{t}: {title}"


def simulate_moves(current, desired):
    """Return the (item_id, position) moves that turn `current` into `desired`.

    Canvas moves an item to a 1-based position and shifts the others, so we
    walk the desired order and move only what is out of place."""
    order, moves = list(current), []
    for i, iid in enumerate(desired):
        if order[i] != iid:
            order.remove(iid)
            order.insert(i, iid)
            moves.append((iid, i + 1))
    return moves


def main():
    flags = {"--apply", "--remove-unplanned", "--delete-leftovers", "--order-modules"}
    argv = sys.argv[1:]
    only, keep, args = None, set(), []
    i = 0
    while i < len(argv):
        a = argv[i]
        if a in ("--only", "--keep"):
            if i + 1 >= len(argv):
                sys.exit(f"{a} needs a module name in quotes.")
            if a == "--keep":
                keep.add(argv[i + 1])
            else:
                only = argv[i + 1]
            i += 2
            continue
        if a.startswith("--") and a not in flags:
            sys.exit(f"Unknown option {a}.")
        if a not in flags:
            args.append(a)
        i += 1
    apply = "--apply" in argv
    remove_unplanned = "--remove-unplanned" in argv
    delete_leftovers = "--delete-leftovers" in argv
    order_modules = "--order-modules" in argv
    if len(args) != 2:
        sys.exit("Usage: python3 canvas_organize_modules.py COURSE_ID module_plan.csv "
                 "[--only \"Module\"] [--remove-unplanned] [--delete-leftovers] "
                 "[--keep \"Module\"] [--order-modules] [--apply]")
    course, plan_file = args
    base = re.sub(r"/(courses|api)(/.*)?$", "",
                  os.environ.get("CANVAS_BASE_URL", "").strip().rstrip("/"))
    token = os.environ.get("CANVAS_TOKEN", "")
    if not base or not token:
        sys.exit("Set CANVAS_BASE_URL and CANVAS_TOKEN first (see the top of this file).")
    cv = Canvas(base, token)
    c = f"/courses/{course}"

    with open(plan_file, newline="", encoding="utf-8-sig") as fh:
        rows = [{(k or "").strip().lower(): (v or "").strip() for k, v in r.items()}
                for r in csv.DictReader(fh)]
    if not rows:
        sys.exit("The plan file has no rows.")

    # ---- Read the course (read-only) ----
    say("Reading the course from Canvas (read-only)...")
    known = {
        "Page": {p["url"]: p["title"] for p in cv.get_all(f"{c}/pages")},
        "Assignment": {str(a["id"]): a["name"] for a in cv.get_all(f"{c}/assignments")},
        "Quiz": {str(q["id"]): q["title"] for q in cv.get_all(f"{c}/quizzes")},
        "Discussion": {str(d["id"]): d["title"] for d in cv.get_all(f"{c}/discussion_topics")},
        "File": {str(f["id"]): f["display_name"] for f in cv.get_all(f"{c}/files")},
    }
    modules = sorted(cv.get_all(f"{c}/modules"), key=lambda m: m.get("position", 0))
    for m in modules:
        m["items"] = sorted(cv.get_all(f"{c}/modules/{m['id']}/items"),
                            key=lambda it: it.get("position", 0))
    say(f"  {len(modules)} modules, {sum(len(m['items']) for m in modules)} module items.")

    # A name used by more than one module: the published one, then the one
    # higher on the page, is the real one; the others count as leftovers.
    by_name = {}
    for m in sorted(modules, key=lambda m: (not m.get("published"), m.get("position", 0))):
        by_name.setdefault(m["name"], []).append(m)

    # ---- Check the plan before changing anything ----
    problems, plan = [], {}
    order = []
    for n, r in enumerate(rows, start=2):
        t, ref, title, name = r.get("type", ""), r.get("ref", ""), r.get("title", ""), r.get("module", "")
        if not name:
            problems.append(f"row {n}: no module name")
            continue
        if name not in by_name:
            problems.append(f"row {n}: no module is named '{name}' (names must match exactly)")
            continue
        if t not in ADDABLE | ORDER_ONLY:
            problems.append(f"row {n}: unknown type '{t}'")
            continue
        if t in known and ref not in known[t]:
            problems.append(f"row {n}: {t} '{ref}' is not in this course")
            continue
        if t in TITLE_KEYED | {"ExternalUrl"} and not title:
            problems.append(f"row {n}: {t} needs its exact title")
            continue
        if t == "ExternalUrl" and not ref.startswith("http"):
            problems.append(f"row {n}: ExternalUrl needs a full web address in ref")
            continue
        if r.get("indent") and r["indent"] not in ("0", "1", "2"):
            problems.append(f"row {n}: indent must be 0, 1 or 2")
            continue
        if name not in plan:
            plan[name] = []
            order.append(name)
        key = plan_key(t, ref, title)
        if any(plan_key(x["type"], x.get("ref", ""), x.get("title", "")) == key for x in plan[name]):
            problems.append(f"row {n}: this item is listed twice for '{name}'")
            continue
        r["_row"] = n
        plan[name].append(r)
    # ExternalTool items can't be added, so they must already be in that module.
    for name, prows in plan.items():
        present = {item_key(it) for it in by_name[name][0]["items"]}
        for r in prows:
            if r["type"] == "ExternalTool" and plan_key("ExternalTool", "", r["title"]) not in present:
                problems.append(f"row {r['_row']}: ExternalTool '{r['title']}' is not in '{name}'. "
                                "Add tool links in Canvas by hand.")
    if problems:
        say("\nFix these rows before running again. Nothing was changed.")
        for p in problems:
            say(f"  - {p}")
        sys.exit(1)

    if only:
        if only not in plan:
            sys.exit(f"'{only}' is not a module in the plan.")
        order = [only]

    # Where else does each planned item appear? (to flag items in two modules)
    placed_in = {}
    for name in plan:
        for r in plan[name]:
            placed_in.setdefault(plan_key(r["type"], r.get("ref", ""), r.get("title", "")), []).append(name)

    say(f"\n{'APPLYING' if apply else 'DRY RUN (nothing will change)'}"
        f"{'' if not only else f' for one module: {only}'}\n")
    failures = 0
    planned_keys = set()

    for name in order:
        m = by_name[name][0]
        mid = m["id"]
        items = m["items"]
        say(f"Module: {name}")

        # 1. duplicates inside this module: keep the first copy
        first, dupes = {}, []
        for it in items:
            k = item_key(it)
            if k in first:
                dupes.append(it)
            else:
                first[k] = it
        for it in dupes:
            say(f"   - remove extra copy: {label(it, known)}")
            if apply:
                try:
                    cv.call("DELETE", f"{c}/modules/{mid}/items/{it['id']}")
                except urllib.error.HTTPError as e:
                    failures += 1
                    say(f"     ! Canvas refused ({e.code}). Remove it by hand.")
        current = [it["id"] for it in items if it not in dupes]

        # 2. add what's missing
        desired, sim_id, new_labels = [], -1, {}
        for r in plan[name]:
            k = plan_key(r["type"], r.get("ref", ""), r.get("title", ""))
            planned_keys.add(k)
            if r["type"] != "SubHeader" and len(placed_in.get(k, [])) > 1:
                say(f"   ! {label(r, known)} is planned for more than one module: "
                    f"{', '.join(placed_in[k])}")
            if k in first:
                it = first[k]
                desired.append(it["id"])
                want = r.get("indent")
                if want and str(it.get("indent", 0)) != want:
                    say(f"   > indent {label(it, known)} to {want}")
                    if apply:
                        try:
                            cv.call("PUT", f"{c}/modules/{mid}/items/{it['id']}",
                                    {"module_item[indent]": want})
                        except urllib.error.HTTPError as e:
                            failures += 1
                            say(f"     ! Canvas refused ({e.code}).")
                continue
            say(f"   + add {label(r, known)}")
            fields = {"module_item[type]": r["type"]}
            if r.get("title"):
                fields["module_item[title]"] = r["title"]
            if r.get("indent"):
                fields["module_item[indent]"] = r["indent"]
            if r["type"] == "Page":
                fields["module_item[page_url]"] = r["ref"]
            elif r["type"] == "ExternalUrl":
                fields["module_item[external_url]"] = r["ref"]
            elif r["type"] != "SubHeader":
                fields["module_item[content_id]"] = r["ref"]
            new_id = sim_id
            sim_id -= 1
            if apply:
                try:
                    created, _ = cv.call("POST", f"{c}/modules/{mid}/items", fields)
                    new_id = created["id"]
                except urllib.error.HTTPError as e:
                    failures += 1
                    say(f"     ! Canvas refused this item ({e.code}). Add it by hand.")
                    continue
            current.append(new_id)
            desired.append(new_id)
            new_labels[new_id] = label(r, known)

        # 3. items in the module that the plan doesn't mention
        unplanned = [it for it in items if it not in dupes and it["id"] not in desired]
        for it in unplanned:
            if remove_unplanned:
                say(f"   - remove (not in plan): {label(it, known)}")
                if apply:
                    try:
                        cv.call("DELETE", f"{c}/modules/{mid}/items/{it['id']}")
                    except urllib.error.HTTPError as e:
                        failures += 1
                        say(f"     ! Canvas refused ({e.code}).")
                current.remove(it["id"])
            else:
                say(f"   ? not in plan, kept at the end: {label(it, known)}")
                desired.append(it["id"])
                planned_keys.add(item_key(it))

        # 4. order
        moves = simulate_moves(current, desired)
        if moves:
            say(f"   ~ reorder: {len(moves)} move(s)")
            if apply:
                for iid, pos in moves:
                    try:
                        cv.call("PUT", f"{c}/modules/{mid}/items/{iid}", {"module_item[position]": pos})
                    except urllib.error.HTTPError as e:
                        failures += 1
                        say(f"     ! Canvas refused a move ({e.code}). Check this module's order by hand.")
                        break
        else:
            say("   = already in plan order")
        lookup = {it["id"]: label(it, known) for it in items}
        lookup.update(new_labels)
        say("   Final order:")
        for pos, iid in enumerate(desired, start=1):
            say(f"     {pos:>2}. {lookup.get(iid, 'item')}")
        say()

    # ---- Leftover modules (skipped with --only) ----
    deleted = set()
    if not only:
        leftovers = [m for m in modules
                     if m["name"] not in plan or m is not by_name[m["name"]][0]]
        if leftovers:
            say("Leftover modules (not in the plan, or a second module with the same name):")
        for m in leftovers:
            real = [it for it in m["items"] if it.get("type") != "SubHeader"]
            missing = [it for it in real if item_key(it) not in planned_keys]
            tag = f"'{m['name']}' ({len(m['items'])} items, {'published' if m.get('published') else 'unpublished'})"
            if m["name"] in keep:
                say(f"   = keep {tag} (--keep)")
            elif missing:
                say(f"   ? {tag}: {len(missing)} item(s) are not in any planned module. Kept.")
                for it in missing[:10]:
                    say(f"        {label(it, known)}")
                if len(missing) > 10:
                    say(f"        ... and {len(missing) - 10} more")
            elif delete_leftovers:
                say(f"   - delete {tag}: every item is in a planned module")
                deleted.add(m["id"])
                if apply:
                    try:
                        cv.call("DELETE", f"{c}/modules/{m['id']}")
                    except urllib.error.HTTPError as e:
                        failures += 1
                        say(f"     ! Canvas refused ({e.code}). Delete it by hand.")
            else:
                say(f"   ok {tag}: every item is in a planned module. "
                    "Add --delete-leftovers to delete it.")
        say()

        # ---- Module order on the Modules page ----
        if order_modules:
            current = [m["id"] for m in modules if m["id"] not in deleted]
            first_ids = [by_name[n][0]["id"] for n in order]
            desired = first_ids + [x for x in current if x not in first_ids]
            moves = simulate_moves(current, desired)
            say(f"Modules page: {len(moves)} move(s) to put planned modules in plan order."
                if moves else "Modules page: planned modules are already in plan order.")
            if apply:
                for mid, pos in moves:
                    try:
                        cv.call("PUT", f"{c}/modules/{mid}", {"module[position]": pos})
                    except urllib.error.HTTPError as e:
                        failures += 1
                        say(f"   ! Canvas refused a move ({e.code}).")
                        break
            say()

    if apply:
        say("Done." + (f" {failures} change(s) failed; see the ! lines." if failures else ""))
        say("Check the Modules page and Student View. Added items keep their own published setting.")
    else:
        say("Dry run finished. Nothing changed. Run again with --apply to make these changes.")


if __name__ == "__main__":
    try:
        main()
    except urllib.error.HTTPError as e:
        if e.code == 401:
            sys.exit("Canvas rejected the token (401). Check CANVAS_TOKEN and that it hasn't expired.")
        sys.exit(f"Canvas returned an error ({e.code} {e.reason}). Check the course ID and your access.")
    except urllib.error.URLError as e:
        sys.exit(f"Could not reach Canvas: {e.reason}. Check CANVAS_BASE_URL.")
    except KeyboardInterrupt:
        sys.exit("\nStopped. Changes already sent stay in Canvas; running again is safe.")
