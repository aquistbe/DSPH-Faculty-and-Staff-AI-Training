# Recording Script: Moving a Course from Blackboard to Canvas with AI

Format: recorded video, 6 short clips (about 15–20 min total), plus an optional API clip (6–8 min)
Everything you need is in this file: prep, click paths, what to say, all prompts, and all commands.
Live-session version: `blackboard-to-canvas-demo.md`. Participant page: `tracks/blackboard-to-canvas.qmd`.

---

## Part 1. Before you record

### Course and sandbox

- [ ] Canvas sandbox with **no students enrolled**.
- [ ] Pick a Blackboard course with pages, files, a test, an assignment, and at least one folder.
- [ ] **Export from Blackboard:** Packages and Utilities → Export/Archive Course → **Export Package** (not Archive). Copy links and include copies of files, including those outside the default directory. Select All → Submit. Download the .zip. **Don't unzip it.**
- [ ] **Import into Canvas:** Settings → Import Course Content → Content Type: **Blackboard 6/7/8/9 export .zip file** → **All content** → Adjust events and due dates: **Remove dates** → Import. Wait for it to finish.
- [ ] Optional: a second, empty sandbox so you can show the import screen and start an import on camera.
- [ ] Remove anything in the sandbox that names a student: old rosters, graded spreadsheets, sample student work, announcements.

### One text file with everything you'll paste (keep it open off-camera)

- [ ] **Import issues:** click the yellow **Completed** status → copy the issues list.
- [ ] **Broken links:** Settings → **Validate Links in Content → Start Link Validation** → copy results.
- [ ] **Current module list:** copy from the Modules page.
- [ ] **Syllabus schedule:** weeks and topics.
- [ ] **One messy page's HTML:** open the page → Edit → `</>` (HTML editor, bottom right) → copy. A Blackboard folder page or the old syllabus page works well.

### Copilot (or ChatGPT Edu or Claude)

- [ ] Run Prompts 1 and 2 (below) once on your real material so you know what the output looks like.
- [ ] For the recording, open a **fresh chat**. Collapse the left pane or hide unrelated chats.
- [ ] In Copilot, turn **Work IQ off** (the Work / Web switch), so nothing from your email or files appears in an answer.
- [ ] Say once on camera that the same prompts work in ChatGPT Edu, and in Claude (chosen from Copilot's model menu, or on a personal account for Low Risk content only).

### API clip only

- [ ] Create a Canvas token: **Account → Settings → + New Access Token**, expiring in a day or two.
- [ ] Before you start recording, in Terminal, `cd` to the folder with the three scripts, then run:

```bash
export CANVAS_BASE_URL="https://drexel.instructure.com"
export CANVAS_TOKEN="paste-your-token-here"
clear
```

- [ ] Run the inventory once to confirm it works (command in Clip 7). Keep `inventory.md`.
- [ ] Generate `module_plan.csv` with Prompt 3 and run the dry run once.

### Recording setup

- [ ] Record a single browser window, not the whole screen.
- [ ] Turn off email, chat, and calendar notifications.
- [ ] Browser zoom 125–150%. Larger Terminal font.
- [ ] Record each clip separately so you can redo one without redoing all.

---

## Part 2. The clips

### Clip 1. Why now (about 1 min)

**Show:** Drexel's Canvas announcement or the Overview section of the participant page.

**Say:**
- Blackboard Learn Original courses become read-only on December 31, 2026. After that, courses are view-only for faculty.
- If you have a course you want to reuse, export it now.
- Canvas moves the content. AI helps with the cleanup, which is where the hours go. And you check everything before students see it.

---

### Clip 2. Export and import (3–4 min)

1. **Blackboard:** Control Panel → Packages and Utilities → Export/Archive Course.
   - Point to **Export Package**, then to **Archive Course**.
   - **Say:** Use the export package. The archive adds student submissions, grades, and discussion posts.
2. Show the file options: copy links and include copies of files. Show **Select All**. (No need to wait for the package to build.)
   - **Say:** Download the .zip and don't unzip it. Canvas needs the original file. Blackboard deletes export packages after 30 days, so download it right away.
3. **Canvas (sandbox):** Settings → **Import Course Content**.
   - Content Type: **Blackboard 6/7/8/9 export .zip file**.
   - **All content**.
   - Adjust events and due dates: **Remove dates**.
   - **Say:** Remove dates so you set this term's dates on purpose. Always import into a sandbox first. An import adds to a course; it doesn't replace it.
4. Cut to the finished import in your prepared sandbox.
   - **Say:** No AI is needed for this step. Canvas does the moving.

---

### Clip 3. What came over (2–3 min)

1. Open **Modules**. Point out:
   - the flat structure, with Blackboard folders turned into pages;
   - duplicate items ending in "-2" or "-3".
2. Click the yellow **Completed** status and show the issues list.
3. Settings → **Validate Links in Content** → show the results, especially links that still point to Blackboard.
4. **Say:** Missing dates, quiz settings, broken Blackboard links, a flat structure. This is the cleanup, and this is where AI helps.

---

### Clip 4. AI sorts the cleanup and plans modules (4–5 min)

1. Open Copilot (fresh chat, Work IQ off).
2. Paste **Prompt 1**, then paste the import issues, broken links, module list, and syllabus schedule underneath.

**Prompt 1**

```
I imported a Blackboard course into a Canvas sandbox. Below are (1) the import issues Canvas reported, (2) the broken links, (3) the current module list, and (4) my syllabus schedule.

Do two things:
A. Sort every issue and broken link into: Fix before students see the course / Fix later / Probably delete. One line each, with the reason.
B. Propose a module structure for Canvas: a "Start Here" module, then one module per week from the schedule. For each module, list which existing items belong in it, using their exact current titles. List any item you can't place, and any week with no content.

Don't invent content, dates, or items that aren't in my lists. Ask me if something is unclear.
```

3. Scroll through part A (the sorted to-do list).
4. Scroll through part B (the module plan). Pick one item and find it in Canvas.
5. **Say:** It doesn't know my course. I check every placement. If it renamed or invented something, point to it on screen. That is the lesson.
6. Optional: ask for one revision in plain language, for example:

```
Move the policy brief to Week 9 and split Week 5 into two modules.
```

---

### Clip 5. AI rebuilds a messy page (4–5 min)

1. In Canvas, open the messy page. Show it as students would see it.
2. Click **Edit → `</>`** to show the HTML. Copy it.
3. In Copilot, paste **Prompt 2**, then the HTML underneath.

**Prompt 2**

```
This is a course page imported from Blackboard into Canvas. Rewrite the HTML as a clean Canvas page:
- keep every piece of content and every link; do not add or remove information;
- use headings (h2, h3) in order, short paragraphs, and real lists;
- remove empty tags, inline font styling, and leftover Blackboard formatting;
- give every image an alt attribute; if you can't tell what an image shows, write alt="TODO: describe" instead of guessing;
- list any link that points to Blackboard (it will be broken in Canvas), and any date, so I can update them myself;
- do not change dates or guess new ones.
After the HTML, list every change you made.
```

4. Point out in the output:
   - the list of changes;
   - the flagged Blackboard links;
   - any `alt="TODO: describe"`;
   - the flagged dates.
   - **Say:** It flags dates and Blackboard links. It doesn't guess. Compare against the original before you save.
5. Paste the new HTML into the Canvas HTML editor → **Save**.
6. Run the **accessibility checker** in the editor.
7. Open **Student View** and click a link or two.
8. **Say:** Same content, clean structure, alt text. I still fix the Blackboard links and set the dates myself.

---

### Clip 6. What still needs your hands (about 1 min)

**Show:** the "What still needs your hands" section of the participant page.

**Say:** AI and scripts help with structure and text. These need you, in Canvas:
- **Dates:** availability windows and due dates.
- **Quiz settings:** time limits and attempts don't import. Check questions with images or formulas. Blackboard hot spot questions aren't supported.
- **Rubrics:** they may import with the layout reversed. Rebuilding is often faster.
- **Blogs, journals, and wikis:** rebuild as assignments or discussions.
- **Integrations:** Course Reserves, Kaltura, Turnitin need to be connected in the new course.
- **Help:** the Instructional Technology Group (itg@drexel.edu), and the Teaching and Learning Center's OSCQR-based course review.

---

### Clip 7 (optional). Do it in bulk with the Canvas API (6–8 min)

Terminal is already in the scripts folder with the variables set and the screen cleared. **Never type or show the token on camera.**

1. **Inventory (read-only).** Course ID is the number in the course URL.

```bash
python3 canvas_inventory.py COURSE_ID
```

   Open `inventory.md` and show the **Flags** section (Blackboard links, empty pages, duplicates, items outside any module, assignments with no due date).
   **Say:** This only reads. It changes nothing.

2. **Plan.** In Copilot, paste **Prompt 3**, then underneath: `inventory.md`, your syllabus schedule, and the list of DSPH template module names (copy them from the **Modules** section of `inventory.md` or from the Modules page).

**Prompt 3 (course built on the DSPH template)**

```
Here is an inventory of my Canvas course, my syllabus schedule, and the names of the DSPH template modules. The course already has the DSPH module structure. The content imported from Blackboard is either in no module or in modules the import created. Write a module plan as CSV with the columns module,type,ref,title,indent that puts each imported item into the DSPH module where it belongs.
- module must be one of the DSPH module names, copied exactly. Do not create new modules.
- type is one of Page, Assignment, Quiz, Discussion, File, SubHeader, ExternalUrl.
- ref is the exact "ref" value shown in the inventory (the page_url for pages, the numeric id for everything else). For ExternalUrl, ref is the web address. For SubHeader, leave ref blank and put the text in title.
- Use the syllabus schedule to decide which week each item belongs to. Leave out items that are already in a DSPH module.
- Use only items that are in the inventory. After the CSV, list items you couldn't place, and why.
```

   Save the output as `module_plan.csv`. (Or show the one you made in prep.) Check that every module name matches a DSPH module exactly.

3. **Dry run, then add items to the DSPH modules.**

```bash
python3 canvas_build_modules.py COURSE_ID module_plan.csv --existing-only
```

   **Say:** Dry run first. `--existing-only` means it only adds to modules that already exist. If a name in the plan doesn't match one of my DSPH modules exactly, it stops and changes nothing. It also skips anything already in that module.

   To make the changes:

```bash
python3 canvas_build_modules.py COURSE_ID module_plan.csv --existing-only --apply
```

   Open **Modules** in Canvas and show the items now inside the DSPH weeks. **Say:** It adds items at the end of each module and never deletes anything, so I remove the leftover import modules myself once I've checked.

4. **Pages in bulk (optional).**

```bash
python3 canvas_pages.py export COURSE_ID
python3 canvas_pages.py update COURSE_ID
python3 canvas_pages.py update COURSE_ID --apply
```

   **Say:** Export saves every page to `pages/`. I rewrite the ones that need it with Prompt 2. `update` lists only changed pages; `--apply` uploads them and saves the old versions to `backup/` first.

5. **Say:** AI helped write the plan. The scripts run on my computer with my token. The token is a password: it never goes into a chat, and I revoke it when I'm done.

If you skip this clip, a 30-second screenshot of the `inventory.md` Flags section is enough: "This is what a script can tell you in thirty seconds."

---

## Part 3. After recording

- [ ] Watch every clip and cut or blur:
  - any student name;
  - the token, the `export` lines, or Terminal history;
  - unrelated chats in the Copilot or ChatGPT sidebar, and anything Work IQ pulled from your email or files;
  - email or calendar pop-ups.
- [ ] Check captions. Auto-captions often get "Canvas," "OSCQR," "ITG," and course names wrong.
- [ ] Revoke the token: **Account → Settings**.
- [ ] Delete `pages/`, `backup/`, and `inventory.md` if you don't need them.
- [ ] Link the video from the participant page and the handout.
