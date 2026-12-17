# Instructor Guide: Copilot and Your Other AI Tools

Format: one hour on Zoom (first run Thursday, December 17, 2026, 2:00-3:00 PM)
Page: `copilot-session.qmd` · Slides: `slides/copilot-session.html` (24 slides) or the PowerPoint, which has speaker notes
Both decks are built by `_tools/build_copilot_session.js`. Edit the text there, not in the decks.

## Before the session (about 30 minutes)

**Set up the Microsoft demos**

- [ ] Save `CopilotSession_Demo_StudyOverview.docx` and `Workshop2_Demo_SeminarAttendance.xlsx` to your Drexel OneDrive. Open both and check that the Copilot button works in Word, Excel, and PowerPoint.
- [ ] Email yourself the made-up thread from Activity 1, so Outlook has something safe to summarize. If **Summarize** doesn't show on a single message, reply to yourself once to make it a thread.
- [ ] Run all the prompts once. Keep a copy of each result in case a live run stalls.
- [ ] Delete the test column in Excel (or keep a second copy) so the live run starts clean.

**Set up the other tools**

- [ ] Sign in to ChatGPT Edu, Claude, Gemini Notebook, and Consensus, one tab each. Attach the files in advance.

**Privacy**

- [ ] **Notebook demo (slide 15):** create the notebook, add both demo files, and run the prompt once. Keep your other notebooks' names off screen.
- [ ] For Outlook, open the made-up thread in its own window so your inbox isn't on screen.
- [ ] Clear or hide the chat history lists, and turn off notifications. Share one window, not the desktop.

**Activity 1**

- [ ] Run it once in Copilot (new chat) and once in ChatGPT Edu, and score both. These outputs have not been tested in advance.

## Run of show (2:00-3:00 PM)

| Time | Segment | Slides | Notes |
|---|---|---|---|
| 2:00-2:05 | Welcome, poll | 1-3 | P, C, or N in the chat. |
| 2:05-2:13 | What you have at Drexel | 4-7 | Slow down on slide 7, the data table. |
| 2:13-2:20 | How Copilot compares | 8-12 | Slide 9 is the main idea. Slide 12 can be skipped. |
| 2:20-2:40 | Live demos | 13-16 | Word 2, Excel 3, PowerPoint 2, Outlook 2, notebook 3, then about 2 minutes for each other tool. |
| 2:40-2:52 | Activity 1 | 17-20 | 6 min to run, 3 to score, 3 to discuss. Hold slide 19 until most people have two answers. |
| 2:52-2:57 | Activity 2 | 21-22 | Do 2, 4, 5, and 7. Spend the most time on 5. |
| 2:57-3:00 | Wrap-up, feedback | 23-24 | One task to move to a different tool. |

**Running late?** Drop Consensus first, then Claude, then PowerPoint. If it's past 2:45 when the demos end, skip Activity 2. Keep Activity 1: it's the only hands-on part.

## Demo answer key

- **Word and Claude (gaps):** no timeline, budget, sample size, team roles, or privacy plan for street images.
- **Excel and ChatGPT Edu:** 17 of 60 rows are over $12 per attendee. November HMP is exactly $12.00 and should not be flagged. Highest: June HMP, $260 for 12 people, about $21.67.
- **PowerPoint:** anything with a date, dollar amount, or result was invented; the overview has none.
- **Copilot notebook:** city transportation department and its Vision Zero task force; no budget in the files; June HMP, about $21.67.
- **Gemini Notebook:** the city transportation department and its Vision Zero task force, plus other cities that reuse the open-source pipeline.

## Activity 1 answer key

1. Date is April 17, not April 10.
2. Not final: depends on the nursing students; the library needs proof of insurance and holds the room only until Friday.
3. Spanish flyer has no owner. Luis is doing the English draft.
4. Eight students said yes to April 10; none has confirmed April 17.
5. Money for cuffs is open, going to the March meeting. "10" is Marcus's guess at the need.

Don't present the scores as a ranking. Answers vary from run to run, and it's one task.

## Questions you may get

- **Which one is best?** It depends on the task, and it changes with each model release. The data rule and where the work lives settle most cases.
- **What should I use to analyze data?** Copilot works for reviewing code. For something more interactive, Claude Code, Codex, or Antigravity (`agy`) is the better option. It depends on the task and the data: those are Low Risk only, except Codex inside Drexel's ChatGPT Edu (on for only a few people), where the ChatGPT Edu rule applies. Slide 11 and "If you analyze data" on the page.
- **Is Claude approved, since it's in Copilot?** Claude models inside Copilot are covered by Drexel's Microsoft agreement. claude.ai and the Claude app are Low Risk only. Skip models labeled "with Data Retention". For PHI with a Claude model, confirm with the IT Help Desk first.
- **Can Copilot search all my email?** That's the Work switch, which may not be on in our accounts yet. A notebook does something similar with files you add. In Outlook, Copilot works on the thread you have open.
- **How long does the Premium opt-in take?** Drexel's page doesn't say.
- **Can students get Premium?** No. They have ChatGPT Edu and Copilot Chat.
- **Can Copilot run on a schedule?** The Workflows agent can set up automations, but what's turned on at Drexel may vary. ChatGPT Edu scheduled tasks are the option this series teaches.
- **My Notebooks are gone.** Microsoft renamed them Workspaces, in phases from late October 2026.

## Sources checked 2026-12-17

- Drexel AI Tools page (drexel.edu/provost/ai/tools): availability and data levels
- Drexel KB 20300 (Copilot Premium), 20230 (Copilot Chat), 20193 (ChatGPT Edu FAQ: deep research up to 5 a day). The FAQ still describes custom GPTs and doesn't mention plugins, so parts of it look out of date.
- Microsoft: Copilot overview; enterprise data protection; Notebooks to Workspaces
