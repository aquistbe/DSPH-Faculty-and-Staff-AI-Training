#!/usr/bin/env python3
"""
canvas_build_modules.py -- build Canvas modules from a plan you have reviewed.

DRY RUN BY DEFAULT. Without --apply, this prints what it would do and changes
nothing. With --apply, it adds items to modules.

Existing modules (for example the DSPH course template's weekly modules):
if a module name in the plan matches an existing module exactly, items are
added to the END of that module. Items already in that module are skipped.
If a name doesn't match, a new UNPUBLISHED module is created, unless you add
--existing-only, which stops instead so a typo can't create a stray module.

It never deletes, renames, reorders, or edits existing modules or content.
An item can sit in two modules in Canvas; remove the old one by hand.

The plan is a CSV file with these columns:

    module,type,ref,title,indent

    module  Module name, e.g. "Week 1: Cities and Health"
    type    Page, Assignment, Quiz, Discussion, File, SubHeader, or ExternalUrl
    ref     Page: the page's url slug (from inventory.md, e.g. "week-1-overview")
            Assignment, Quiz, Discussion, File: the numeric id from inventory.md
            ExternalUrl: the full web address
            SubHeader: leave blank
    title   Optional for most types; required for SubHeader and ExternalUrl
    indent  Optional: 0, 1, or 2

Rows for the same module must be together. Modules are created in the order
they first appear.

Setup (Mac Terminal; on Windows PowerShell use $env:NAME="value"):
    export CANVAS_BASE_URL="https://drexel.instructure.com"
    export CANVAS_TOKEN="paste-your-token-here"

Run:
    python3 canvas_build_modules.py COURSE_ID module_plan.csv            # dry run
    python3 canvas_build_modules.py COURSE_ID module_plan.csv --apply    # make changes

    Add --existing-only to use only modules that already exist in the course.

Always run it in a sandbox course first.

Uses only the Python standard library. No installs needed.
"""

import csv
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

TYPES = {"Page", "Assignment", "Quiz", "Discussion", "File", "SubHeader", "ExternalUrl"}


def request(base, token, method, path, fields=None):
    """Send one request to the Canvas API and return the JSON reply."""
    data = urllib.parse.urlencode(fields or {}, doseq=True).encode() if fields else None
    req = urllib.request.Request(f"{base}/api/v1{path}", data=data, method=method,
                                 headers={"Authorization": f"Bearer {token}"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.load(resp), resp.headers.get("Link", "")


def get_all(base, token, path):
    """GET every page of a Canvas list."""
    out, url_path = [], f"{path}?per_page=100"
    while url_path:
        data, link = request(base, token, "GET", url_path)
        out.extend(data)
        m = re.search(r'<[^>]*?/api/v1([^>]+)>;\s*rel="next"', link)
        url_path = m.group(1) if m else None
    return out


def main():
    flags = {"--apply", "--existing-only"}
    args = [a for a in sys.argv[1:] if a not in flags]
    apply = "--apply" in sys.argv
    existing_only = "--existing-only" in sys.argv
    if len(args) != 2:
        sys.exit("Usage: python3 canvas_build_modules.py COURSE_ID module_plan.csv [--existing-only] [--apply]")
    course, plan_file = args
    # Accept a pasted course address too: keep only https://school.instructure.com
    base = re.sub(r"/(courses|api)(/.*)?$", "", os.environ.get("CANVAS_BASE_URL", "").strip().rstrip("/"))
    token = os.environ.get("CANVAS_TOKEN", "")
    if not base or not token:
        sys.exit("Set CANVAS_BASE_URL and CANVAS_TOKEN first (see the top of this file).")
    c = f"/courses/{course}"

    with open(plan_file, newline="", encoding="utf-8-sig") as fh:
        rows = [{k.strip().lower(): (v or "").strip() for k, v in r.items()} for r in csv.DictReader(fh)]

    # ---- Check the plan against what is really in the course ----
    print("Checking the plan against the course (read-only)...")
    # For each type, map the ref used in the plan to the item's title.
    known = {
        "Page": {p["url"]: p["title"] for p in get_all(base, token, f"{c}/pages")},
        "Assignment": {str(a["id"]): a["name"] for a in get_all(base, token, f"{c}/assignments")},
        "Quiz": {str(q["id"]): q["title"] for q in get_all(base, token, f"{c}/quizzes")},
        "Discussion": {str(d["id"]): d["title"] for d in get_all(base, token, f"{c}/discussion_topics")},
        "File": {str(f["id"]): f["display_name"] for f in get_all(base, token, f"{c}/files")},
    }
    existing_modules = {}
    duplicate_names = set()
    for m in get_all(base, token, f"{c}/modules"):
        if m["name"] in existing_modules:
            duplicate_names.add(m["name"])
        else:
            existing_modules[m["name"]] = m["id"]

    problems = []
    for n, r in enumerate(rows, start=2):  # row 1 is the header
        t = r.get("type", "")
        if t not in TYPES:
            problems.append(f"row {n}: unknown type '{t}'")
        elif t in known and r.get("ref") not in known[t]:
            problems.append(f"row {n}: {t} '{r.get('ref')}' is not in this course")
        elif t in ("SubHeader", "ExternalUrl") and not r.get("title"):
            problems.append(f"row {n}: {t} needs a title")
        elif t == "ExternalUrl" and not r.get("ref", "").startswith("http"):
            problems.append(f"row {n}: ExternalUrl needs a full web address in ref")
        if not r.get("module"):
            problems.append(f"row {n}: no module name")
        elif r["module"] in duplicate_names:
            problems.append(f"row {n}: more than one module is named '{r['module']}'; rename one in Canvas first")
        elif existing_only and r["module"] not in existing_modules:
            problems.append(f"row {n}: no existing module is named '{r['module']}' (names must match exactly)")
    if problems:
        print("\nFix these rows before running again. Nothing was changed.")
        for p in problems:
            print("  -", p)
        sys.exit(1)

    # ---- Group rows into modules, keeping order ----
    order, items = [], {}
    for r in rows:
        if r["module"] not in items:
            order.append(r["module"])
            items[r["module"]] = []
        items[r["module"]].append(r)

    print(f"\n{'APPLYING' if apply else 'DRY RUN (nothing will change)'}: "
          f"{len(order)} modules, {len(rows)} items\n")
    created = 0
    for name in order:
        module_id = existing_modules.get(name)
        already = set()
        if module_id:
            print(f"Module: {name}  (existing module; items go at the end)")
            for it in get_all(base, token, f"{c}/modules/{module_id}/items"):
                key = it.get("page_url") or it.get("content_id") or it.get("external_url") or it.get("title")
                already.add((it.get("type"), str(key)))
        else:
            print(f"Module: {name}  (NEW module, will be unpublished)")
            if apply:
                mod, _ = request(base, token, "POST", f"{c}/modules", {"module[name]": name})
                module_id = mod["id"]
                created += 1
                # Keep new modules hidden from students until you review them.
                request(base, token, "PUT", f"{c}/modules/{module_id}", {"module[published]": "false"})
        for r in items[name]:
            t, ref = r["type"], r.get("ref", "")
            if (t, ref if t != "SubHeader" else r.get("title", "")) in already:
                print(f"   = {t}: {r.get('title') or known.get(t, {}).get(ref, ref)} (already in this module; skipped)")
                continue
            fields = {"module_item[type]": t}
            if r.get("title"):
                fields["module_item[title]"] = r["title"]
            if r.get("indent", "").isdigit():
                fields["module_item[indent]"] = r["indent"]
            if t == "Page":
                fields["module_item[page_url]"] = ref
            elif t == "ExternalUrl":
                fields["module_item[external_url]"] = ref
            elif t != "SubHeader":
                fields["module_item[content_id]"] = ref
            print(f"   + {t}: {r.get('title') or known.get(t, {}).get(ref, ref)}")
            if apply:
                try:
                    request(base, token, "POST", f"{c}/modules/{module_id}/items", fields)
                except urllib.error.HTTPError as e:
                    print(f"     ! Canvas refused this item ({e.code}). Check it by hand.")
    print("\nDone." if apply else "\nDry run finished. Run again with --apply to make these changes.")
    if apply:
        if created:
            print(f"{created} new module(s) are UNPUBLISHED. Review them in Canvas, then publish.")
        print("Items added to existing modules keep their own published/unpublished setting. Check them in Student View.")


if __name__ == "__main__":
    try:
        main()
    except urllib.error.HTTPError as e:
        if e.code == 401:
            sys.exit("Canvas rejected the token (401). Check CANVAS_TOKEN and that it hasn't expired.")
        sys.exit(f"Canvas returned an error ({e.code} {e.reason}). Check the course ID and your access.")
    except urllib.error.URLError as e:
        sys.exit(f"Could not reach Canvas: {e.reason}. Check CANVAS_BASE_URL.")
