// Build BOTH decks for the Copilot session from the slide list below, so they can't drift apart:
//   node _tools/build_copilot_session.js
// Writes slides/copilot-session.html and slides/DSPH_Copilot_and_Other_AI_Tools.pptx.
// The HTML deck reuses the style block and navigation script of slides/workshop3.html.
const fs = require('fs'), path = require('path');
const pptxgen = require('pptxgenjs');
const SL = path.join(__dirname, '..', 'slides');

const TITLE = 'Copilot and Your Other AI Tools';

// ---------------------------------------------------------------- content
// **bold** works in any text. Coordinates in the figure are px on a 1136 x 330 canvas.
const slides = [
{ k:'title', eyebrow:'AI WORKSHOPS FOR DSPH', head:TITLE,
  sub:'What Drexel gives you, how Copilot compares with the rest, and how to choose',
  name:'Alex Quistberg, PhD, MPH', role:'Associate Research Professor · Department of Environmental & Occupational Health', right:'December 17, 2026 · 2:00–3:00 PM · on Zoom',
  notes:'Paste the session page link in the Zoom chat now. Everything people need to copy is on that page. While people join, ask them to open Copilot at copilot.cloud.microsoft and sign in with their Drexel account.' },
{ k:'steps', eyebrow:"WHAT YOU'LL LEAVE WITH", head:"Today's Goals", items:[
  'Know which AI tools Drexel gives you, and which Copilot you have.',
  'Know which data can go into which tool.',
  'See Copilot at work in Word, Excel, PowerPoint, and Outlook, next to other tools.',
  'Run the same task in two tools and check the answers yourself.',
  'Pick a tool by the job, not by the brand.'],
  notes:'One minute. The session is about choosing. Copilot is the main tool for faculty and staff; students mostly use ChatGPT Edu.' },
{ k:'two', eyebrow:'ZOOM CHAT · 2 MIN', head:'Where Are You Starting From?',
  a:{h:'Type one letter in the chat',c:'teal',items:['**P**: I have Copilot Premium','**C**: I only have Copilot Chat, or I’m a student','**N**: I’m not sure','Then add the AI tool you used most recently.']},
  b:{h:'Before we start',c:'navy',items:['Put Zoom and your browser side by side.','Open the session page. The link is in the chat.','Sign in to Copilot **and** ChatGPT Edu with your Drexel account.','Stuck? Say so in the chat.']},
  notes:'Read the mix aloud: it tells you how much time to spend on slide 6. Anyone who types N can find out on slide 6. Remind people that a Premium opt-in made today may not be active during the session; Drexel does not publish an activation time.' },
{ k:'section', eyebrow:'PART 1', head:'What You Have at Drexel', desc:'Several AI tools are already covered by your Drexel account. They differ in who can use them and what data they can take.' },
{ k:'table', eyebrow:'AVAILABLE AT DREXEL', head:'The Tools You Already Have', fs:16, w:[26,21,24,29],
  rows:[['Tool','Who','Data level','Reach for it to...'],
  ['Microsoft 365 Copilot Premium','Faculty and staff, free opt-in','High Risk','Work inside Word, Excel, Outlook, Teams'],
  ['Copilot Chat','Everyone','High Risk, with Drexel sign-in','Chat with text or files you add'],
  ['ChatGPT Edu','Everyone','No PHI, restricted data, or student records','Draft, analyze, build plugins, schedule tasks'],
  ['Zoom AI Companion','Everyone','High Risk; Low Risk if recorded or transcribed','Summarize Zoom meetings'],
  ['Acrobat AI Assistant, PDF Spaces','Everyone','Moderate Risk','Ask questions of long PDFs'],
  ['Adobe Express and Creative Cloud (Firefly)','Everyone; some extra cost','Moderate Risk','Make flyers and graphics'],
  ['ArcGIS AI assistants','Everyone','Low Risk','Get help inside ArcGIS']],
  foot:'Claude, Gemini, Perplexity, and personal ChatGPT aren’t Drexel-supported: **Low Risk Data only**.',
  notes:'Do not read the table. Point to three things: Premium is free but opt-in and not for students; ChatGPT Edu is for everyone but has the tighter data rule; the personal tools at the bottom are Low Risk only. Drexel’s page also lists paid add-ons (Copilot Studio, Teams Premium, Planner Premium, Power BI Pro) that most people do not need. Source: drexel.edu/provost/ai/tools, checked December 17, 2026.' },
{ k:'two', eyebrow:'CHECK YOURS NOW', head:'Which Copilot Do You Have?',
  a:{h:'Copilot Premium',c:'navy',items:['You see **M365 Copilot (Premium)** under your name.','It works on the file or email you have open.','It can answer from files you keep together in a **notebook**.','It includes Researcher, Analyst, and agents that use your files.']},
  b:{h:'Copilot Chat',c:'teal',items:['Everyone at Drexel has it, including students.','It doesn’t search your email and files. You paste or upload.','It has the same data rule when you sign in with Drexel.','In Outlook, you still get the **Summarize** button.']},
  foot:'Check at copilot.cloud.microsoft. Faculty and staff without Premium: the opt-in form is linked on the session page.',
  notes:'Show the label under your name on your own screen. Students and people with web-only or email-only Microsoft licenses are not eligible for Premium. The activities today work in Copilot Chat too.' },
{ k:'table', eyebrow:'THE DATA RULE', head:'What Can Go Where', fs:18, center:true, w:[40,15,15,15,15],
  rows:[['What you have','Copilot (Drexel sign-in)','ChatGPT Edu','Adobe AI tools','Personal tools'],
  ['Public or made-up information','Yes','Yes','Yes','Yes'],
  ['Student records: grades, named work, advising notes','Yes','No','Yes','No'],
  ['Health information, SSNs, identifiable research data','Yes*','No','No','No'],
  ['Restricted data (must stay off Drexel’s network)','No','No','No','No']],
  foot:'* Your IRB protocol, data use agreement, and sponsor terms still apply, and research data needs the PI’s approval. Use only what the task needs. **If you could store it in your Drexel OneDrive, it can go into Copilot.**',
  notes:'This is the slide to slow down on. The data rule is often what decides the tool. Yes for Copilot means Premium, or Copilot Chat signed in with Drexel. The asterisk matters: approval of the tool is not approval of the use. Personal tools means Claude, Gemini, Perplexity, personal ChatGPT. Not sure: leave it out, or ask the IT Help Desk.' },
{ k:'section', eyebrow:'PART 2', head:'How Copilot Compares', desc:'The AI models overlap. What differs is what each tool can see, where it works, and what you’re allowed to put in it.' },
{ k:'figure', eyebrow:'THE MODEL IS NOT THE TOOL', head:'Same Models, Different Doors',
  boxes:[ // x,y,w,h,title,sub,style
   [20,20,250,70,'GPT models','OpenAI','model'],[20,130,250,70,'Claude models','Anthropic','model'],[20,240,250,70,'Gemini models','Google','model'],
   [560,5,556,70,'Copilot Premium','Drexel protections · sees your Drexel email and files','main'],
   [560,88,556,70,'ChatGPT Edu','Drexel protections · sees only what you add','ok'],
   [560,171,556,70,'Claude app or claude.ai','Personal account · Low Risk Data only','no'],
   [560,254,556,70,'Gemini app','Personal account · Low Risk Data only','no']],
  lines:[[270,45,560,35],[270,60,560,118],[270,155,560,52],[270,172,560,206],[270,275,560,289]],
  foot:'You can choose a Claude model inside Copilot. That doesn’t make claude.ai approved for Drexel data.',
  notes:'The key idea of Part 2. People ask which AI is best. Two of these products can run the same model. The rules follow the product you sign in to, not the model. In the Copilot model menu, show GPT and Claude, and say to skip any model labeled "with Data Retention". The picture leaves out other models and tools on purpose.' },
{ k:'table', eyebrow:'SIDE BY SIDE', head:'Copilot and the Others', fs:15.5, w:[19,29,26,26],
  rows:[['','Copilot Premium','ChatGPT Edu','Claude or Gemini (personal)'],
  ['Your email and files','**Yes**: the open file or email, or files in a notebook','Only what you upload','Only what you add; Low Risk only'],
  ['Inside Word, Excel, Outlook','**Yes**','No: upload, then copy back','No Drexel-approved way'],
  ['Models','GPT and Claude','GPT','Its own company’s'],
  ['Long research report','Researcher','Deep research (5 a day)','Depends on your plan'],
  ['Data analysis','Analyst, or Copilot in Excel','Upload a file','Upload a file; Low Risk only'],
  ['Reusable assistant','Agent','Plugin','Claude Project or Skill; Gemini Gem'],
  ['Runs on a schedule','Workflows agent; may vary','**Scheduled tasks** (up to 10)','Depends on your plan'],
  ['Students can use it','No','**Yes**','Yes, on their own account']],
  foot:'Features change often. The data rule and the access rule change less, so start there.',
  notes:'Let people read for 20 seconds, then make two points: the first two rows are why Copilot is the main tool for staff and faculty; the last two rows are why ChatGPT Edu stays useful. The deep research limit is from Drexel’s ChatGPT Edu FAQ. I do not rank answer quality: it changes with every model release and by task, which is why we test it ourselves in Part 4.' },
{ k:'two', eyebrow:'THE SHORT VERSION', head:'When to Use Copilot, and When Not To',
  a:{h:'Copilot is the better choice when...',c:'navy',items:['The work is already in Word, Excel, Outlook, or Teams.','The answer is in files you can keep in one notebook.','The material is sensitive and Drexel allows it in OneDrive.','You want a research report that uses your own files too.','You want a second look at **analysis code** you already have.']},
  b:{h:'Another tool is better when...',c:'teal',items:['Students will use it, or it should run every week: **ChatGPT Edu**.','It’s a Zoom meeting: **Zoom AI Companion**.','It’s a long PDF or a flyer: **Adobe**.','It’s a study guide from public readings: **Gemini Notebook**.','You want to build an analysis interactively, in code: **Claude Code, Codex, or Antigravity (agy)**. Low Risk data only.']},
  notes:'Ask in the chat: which of these did you not know? Gemini Notebook is the former NotebookLM. It is a Google tool and Low Risk only. For people who analyze data: Copilot works well for reviewing code. For something more interactive, where the tool writes the code, runs it, and fixes errors, Claude Code, Codex, or Antigravity (agy in the terminal) is the better option. It depends on the task and the data. These tools can read the folder you open, so keep sensitive data out of it. Codex is on in Drexel’s ChatGPT Edu for only a few people; there, the ChatGPT Edu data rule applies.' },
{ k:'table', eyebrow:'INSIDE COPILOT PREMIUM', head:'Which Part of Copilot?', fs:18, w:[46,54],
  rows:[['I want to...','Use'],
  ['Edit the document, sheet, or email in front of me','**Copilot in that app** (the Copilot button)'],
  ['Ask a general question, or brainstorm','**Chat**'],
  ['Get a research summary with sources','**Researcher** (takes several minutes)'],
  ['Analyze a spreadsheet and see the steps','**Analyst**, or Copilot in Excel'],
  ['Ask across one project’s files','**A notebook** (may show as Projects or Workspaces)'],
  ['Do the same task the same way each time','**An agent** you build']],
  foot:'Start in the app where the work already is. The Copilot Features page covers each part, with a prompt to try.',
  notes:'Notebooks became Workspaces starting in late October 2026, and the rollout is in phases, so some screens still say Notebooks. Do not tour every button. Point to the Copilot Features page.' },
{ k:'section', eyebrow:'PART 3 · 20 MIN', head:'Live Demos', desc:'One made-up study and one made-up spreadsheet, in several tools. Watch for what each tool can do with the same material.',
  notes:'Two halves: about 12 minutes in Microsoft apps, about 8 minutes in other tools. Have every file and tab open already. If a demo stalls for more than 20 seconds, move on and come back to it.' },
{ k:'table', eyebrow:'LIVE DEMO · COPILOT IN YOUR APPS', head:'Copilot Where You Work', fs:17, w:[16,50,34],
  rows:[['App','What I’ll ask','What to check'],
  ['Word','What would a funder expect in this study overview that isn’t here? List the gaps. Don’t rewrite.','Are the gaps real?'],
  ['Excel','Add a column that says “Over” when cost per attendee is more than $12. How many rows are over?','17 of 60 rows'],
  ['PowerPoint','Make a 5-slide deck from the study overview for a city transportation department.','Did it add anything the document doesn’t say?'],
  ['Outlook','Summarize this thread. Then draft a reply that asks who is doing the Spanish flyer.','Is the date April 17, and not final?'],
  ['Teams','After a meeting with transcription on: list the action items with owners and due dates.','Are the owners right?']],
  foot:'Copilot Premium works on the file or email you have open. The files and prompts are on the session page, so you can try these later.',
  notes:'About 9 minutes: Word 2, Excel 3, PowerPoint 2, Outlook 2. Teams is mentioned only. Start the PowerPoint request first if it was slow in rehearsal, and come back to it. EXCEL KEY: 17 of 60 rows are over $12. November HMP is exactly $12.00 and should not be flagged. Highest is June HMP, $260 for 12 people, about $21.67. Read the formula aloud before you accept it. WORD KEY: real gaps include timeline, budget, sample size, team roles, and privacy for street images. OUTLOOK: use only the made-up thread you emailed to yourself.' },
{ k:'demo', eyebrow:'LIVE DEMO · 3 MIN', head:'Ask Across Your Files With a Notebook', items:[
  'In Copilot, create a notebook. Yours may say **Projects** or **Workspaces**.',
  'Add the study overview and the attendance file.',
  'Ask the question on the right.',
  'Open a source it cites. Does it say what Copilot says it does?'],
  prompt:'Who will use the study’s results? What is the study’s budget? Which seminar had the highest cost per attendee? Name the file each answer came from.',
  side:'**Watch for:** the files don’t give a budget. Does it say so, or make one up?',
  notes:'Create the notebook and add both files before the session. KEY: the city transportation department and its Vision Zero task force use the results; no budget is given; June HMP cost the most, $260 for 12 people, about $21.67 each. Copilot also has a Work switch that searches all your email and files. It may not be on in our accounts yet. A notebook does something similar, but only with the files you add, so you know what it is reading. Hide the list of your other notebooks before you share your screen.' },
{ k:'table', eyebrow:'LIVE DEMO · OTHER TOOLS', head:'The Same Material, Elsewhere', fs:17, w:[20,46,34],
  rows:[['Tool','What I’ll ask','What to notice'],
  ['ChatGPT Edu','Upload the spreadsheet: which rows cost more than $12 per attendee? How many?','Same answer as Excel? You copy the result back yourself.'],
  ['Claude','Attach the study overview: what would a funder expect that isn’t here?','Same question as in Word. Which gaps differ?'],
  ['Gemini Notebook','Add the study overview as a source: who will use the results?','It answers from your sources and links to the passage.'],
  ['Consensus','Do lower speed limits reduce pedestrian injuries in cities?','It searches research papers. Open one and check it.']],
  foot:'Claude, Gemini Notebook, and Consensus aren’t Drexel-supported: **Low Risk Data only**. These files are made up, so they’re fine.',
  notes:'About 8 minutes, 2 each. The point is not who wins. ChatGPT Edu: did it also get 17? Claude: same question as the Word demo, so compare the two lists. Gemini Notebook is the former NotebookLM: click a citation. Consensus: open one paper and check that it says what the summary says. Short on time: drop Consensus first, then Claude.' },
{ k:'section', eyebrow:'PART 4 · ACTIVITY 1 · 12 MIN', head:'Same Task, Two Tools', desc:'You’ll give two tools the same messy email thread, then score both answers against what the thread says.' },
{ k:'demo', eyebrow:'ACTIVITY 1 · HOW TO', head:'Run the Same Task Twice', items:[
  'On the session page, copy the gray box: prompt and email thread together.',
  'Paste it into a new chat in **Copilot**. Press Enter.',
  'Paste the same text into **ChatGPT Edu**.',
  'Read both answers next to the thread. Don’t fix anything yet.',
  'React with a thumbs-up when you have two answers.'],
  prompt:'Summarize this email thread for a colleague who missed it. List the decisions, then make a table of action items with the owner and due date, then list the open questions.',
  side:'**Only one tool?** Run it twice in Copilot with two models from the model menu, or run it twice and compare. The thread is made up, so it’s safe in any tool.',
  notes:'Paste the page link again. Six minutes for this slide. Do it on your own screen first in Copilot, then let people work. Do not show slide 19 until most people have two answers: it gives the answers away.' },
{ k:'table', eyebrow:'ACTIVITY 1 · SCORE IT', head:'What the Thread Really Says', fs:17, w:[25,40,35],
  rows:[['Check','Right answer','Common mistake to look for'],
  ['1. The date','April 17. It replaced April 10.','Says April 10, or lists both'],
  ['2. Is it final?','No. It depends on the nursing students, and the library needs proof of insurance.','Calls the date confirmed'],
  ['3. Spanish flyer','Nobody has it. Luis is doing English only.','Gives it to Luis'],
  ['4. Student volunteers','Eight said yes to April 10. None has confirmed April 17.','Says eight are coming'],
  ['5. Money for cuffs','Open. It goes to the March meeting.','Says 10 cuffs were approved']],
  foot:'One point each. Post your scores in the Zoom chat, like this: **Copilot 4, ChatGPT 5**.',
  notes:'Collect scores for two minutes. Scores will differ between people using the same tool, because answers vary from run to run. Say that out loud: one try is not a ranking. The right-hand column lists mistakes to look for, not results I have measured. Other action items: Luis, English draft by March 5; Dana, insurance form to the library Wednesday; Marcus, check with the nursing students, no due date given.' },
{ k:'two', eyebrow:'ACTIVITY 1 · DISCUSS', head:'What Did You Notice?',
  a:{h:'In the Zoom chat',c:'teal',items:['Which point did your tools miss?','Which answer could you send with the fewest changes?','Did two people with the same tool get the same score?']},
  b:{h:'What to take from it',c:'navy',items:['One try doesn’t tell you which tool is better.','A clearer prompt often helps more than a new tool. Try adding: **“Say ‘no owner’ if nobody was assigned, and note any conditions.”**','You could only score it because you had the thread.']},
  notes:'Three minutes. If time allows, rerun with the added sentence on your screen and rescore. Link to verification: if you cannot check an answer against a source, you cannot score it, and you should not send it. Core 4 covers this.' },
{ k:'steps', eyebrow:'ACTIVITY 2 · 5 MIN · ZOOM CHAT', head:'Which Tool Would You Open?', small:true, items:[
  'A long email thread you need to catch up on before a 2:00 meeting',
  'A spreadsheet of student names and grades you want to check for errors',
  'An MPH student who wants practice questions from lecture slides',
  'A list of new PubMed articles on heat and health, every Monday',
  'Interview transcripts with names, collected under an IRB protocol',
  'A 90-page public report: what does it say about lead pipes?',
  'A flyer for a public event, with an illustration',
  'A grant section you’ve drafted in Word that’s 200 words too long'],
  notes:'Do only 2, 4, 5, and 7 live; the rest are on the page. Read one at a time and wait ten seconds for answers in the chat. Number 5 is the one to spend time on. Then show the next slide.' },
{ k:'table', eyebrow:'ACTIVITY 2 · ONE SET OF ANSWERS', head:'Where I’d Start', fs:16, w:[31,30,39],
  rows:[['Task','Open','Why'],
  ['1. Email thread','Copilot in Outlook','It’s already there. Everyone has **Summarize**.'],
  ['2. Names and grades','Copilot','Student records can’t go into ChatGPT Edu.'],
  ['3. Student practice questions','ChatGPT Edu','Students have it. Check the course AI policy first.'],
  ['4. Weekly PubMed list','ChatGPT Edu scheduled task','It runs on its own. Open every link.'],
  ['5. Interview transcripts','Stop and ask first','Copilot **only if** the PI, the protocol, and any agreement allow it.'],
  ['6. Long public report','Acrobat AI Assistant','It links answers to the page they came from.'],
  ['7. Event flyer','Adobe Express','Choose a Firefly model if you’ll publish it.'],
  ['8. Grant section','Copilot in Word','Check the funder’s AI rules, and edit the result yourself.']],
  foot:'More than one answer can work. The data decides first, then where the work is, then the features.',
  notes:'Other answers can be right: Copilot also handles PDFs, for example. Number 5: tool approval is not use approval. Number 8: funder rules are on the Grant and Proposal Development track page.' },
{ k:'bullets', eyebrow:'WRAP-UP', head:'Three Questions, in This Order',
  lead:'You don’t need to know every tool. Ask these before you open one.',
  items:['**What data is in it?** Student records or health information means Copilot, or no AI at all.','**Where is the work?** In Word, Excel, Outlook, or Teams, start with Copilot. In Zoom or a PDF, use the AI that’s already there.','**What has to happen?** Running on a schedule, or sharing with students, points to ChatGPT Edu.','**Then check the answer** against the source, whichever tool you used.'],
  foot:'In the Zoom chat: one task you’ll move to a different tool this week.',
  notes:'Give people a minute to type. Paste the feedback form link, which is at the bottom of the session page.' },
{ k:'closing', eyebrow:'THANK YOU', head:'Questions & Discussion',
  sub:'Keep going: the Copilot Features and Tools & Access pages. The core sessions repeat in winter quarter.',
  name:'Alex Quistberg, PhD, MPH', role:'daq26@drexel.edu', right:'Department of Environmental & Occupational Health',
  notes:'Leave the QR code up during questions.' },
];

// ---------------------------------------------------------------- HTML deck
const esc = t => t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const H = t => esc(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const COL = { teal:'var(--teal)', navy:'var(--navy)', crimson:'var(--crimson)' };
const FOOT = '<div class="footer"><span class="f-left">Environmental &amp; Occupational Health</span><span class="f-right">Dornsife School of Public Health</span></div>';
const CARD = '<div class="brandcard"><span class="bc-1">Drexel University</span><span class="bc-2">Dornsife School of Public Health</span></div>';
const yn = t => /^Yes/.test(t) ? 'color:var(--teal);font-weight:700' : /^No$/.test(t) ? 'color:var(--crimson);font-weight:700' : '';
function list(items, small){ const g = small ? 13 : 22, f = small ? 20 : 21;
  return `<ol class="agenda" style="margin-top:${small?28:44}px">` + items.map((t,i)=>`<li style="margin-bottom:${g}px"><span class="num">${i+1}</span><span class="atext" style="font-size:${f}px">${H(t)}</span></li>`).join('') + '</ol>'; }
function html(s){
  if (s.k==='title'||s.k==='closing') { const c = s.k==='closing';
    return `<section class="slide s-${s.k}">${CARD}${c?'':'<div class="t-dept">Department of Environmental<br>&amp; Occupational Health</div>'}
  <div class="t-body"${c?' style="right:400px"':' style="top:280px"'}><div class="eyebrow gold">${esc(s.eyebrow)}</div><h1 class="serif"${c?'':' style="font-size:66px"'}>${esc(s.head)}</h1><div class="rule"></div><p class="t-sub">${H(s.sub)}</p></div>
  ${c?'<div style="position:absolute;right:72px;top:220px;background:#fff;border-radius:8px;padding:16px;text-align:center;width:270px"><img src="qr-workshop-feedback.png" alt="QR code for the workshop feedback form" style="width:238px;height:auto;display:block"><div style="color:var(--navy);font-weight:700;font-size:15px;margin-top:8px">Please give us feedback</div></div>':''}
  <div class="t-foot"><div class="t-pres"><span class="pres-name">${esc(s.name)}</span><span class="pres-role">${esc(s.role)}</span></div><div class="t-event">${esc(s.right)}</div></div></section>`; }
  if (s.k==='section') return `<section class="slide s-section"><div class="sec-inner"><div class="eyebrow gold">${esc(s.eyebrow)}</div><h2 class="serif">${esc(s.head)}</h2><div class="rule"></div><p class="sec-desc">${H(s.desc)}</p></div></section>`;
  let b = '';
  if (s.k==='steps') b = list(s.items, s.small);
  if (s.k==='two') b = '<div class="compare" style="margin-top:30px">' + [s.a,s.b].map(c=>`<div class="col"><div class="col-head" style="background:${COL[c.c]}">${esc(c.h)}</div><ul class="bullets">${c.items.map(t=>`<li>${H(t)}</li>`).join('')}</ul></div>`).join('') + '</div>';
  if (s.k==='table') { const [h,...r] = s.rows, al = j => s.center&&j ? 'text-align:center;' : '', pad = s.fs<17?8:11;
    b = `<table class="xtable" style="margin-top:22px;table-layout:fixed"><tr>${h.map((t,j)=>`<th style="width:${s.w[j]}%;font-size:${s.fs}px;padding:${pad}px 14px;${al(j)}">${H(t)}</th>`).join('')}</tr>` +
      r.map(x=>`<tr>${x.map((t,j)=>`<td style="font-size:${s.fs}px;padding:${pad}px 14px;${al(j)}${j?(s.center?yn(t):''):'font-weight:700;color:var(--navy)'}">${H(t)}</td>`).join('')}</tr>`).join('') + '</table>'; }
  if (s.k==='demo') b = `<div class="duo"><ol class="agenda" style="margin-top:4px">${s.items.map((t,i)=>`<li style="margin-bottom:18px"><span class="num">${i+1}</span><span class="atext" style="font-size:20px">${H(t)}</span></li>`).join('')}</ol>
    <div class="prompts"><div class="prompt"><span class="p-step">The prompt</span>${H(s.prompt)}</div><div class="prompt" style="border-left-color:var(--teal);font-family:var(--sans);font-size:17px">${H(s.side)}</div></div></div>`;
  if (s.k==='bullets') b = `<p class="lead">${H(s.lead)}</p><ul class="bullets">${s.items.map(t=>`<li>${H(t)}</li>`).join('')}</ul>`;
  if (s.k==='figure') { const st = {model:['#F5F6F7','#5A6571'],main:['#FFF7DC','#FFC600'],ok:['#fff','#006699'],no:['#fff','#971B2F']};
    b = `<div class="fig"><svg viewBox="0 0 1136 330" width="1136" height="330" role="img" aria-label="GPT models run in Copilot Premium and ChatGPT Edu. Claude models run in Copilot Premium and the Claude app. Gemini models run in the Gemini app.">` +
      s.lines.map(l=>`<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="#5A6571" stroke-width="2.5"/>`).join('') +
      s.boxes.map(([x,y,w,h,t,u,k])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${st[k][0]}" stroke="${st[k][1]}" stroke-width="${k==='main'?4:2.5}"/><text x="${x+20}" y="${y+31}" font-family="Georgia,serif" font-size="21" font-weight="bold" fill="#07294D">${esc(t)}</text><text x="${x+20}" y="${y+55}" font-size="16" fill="${k==='no'?'#971B2F':'#5A6571'}">${esc(u)}</text>`).join('') + '</svg></div>'; }
  const f = s.foot ? `<p class="figcap" style="text-align:left;font-style:normal;margin-top:16px">${H(s.foot)}</p>` : '';
  return `<section class="slide s-content"><div class="eyebrow teal">${esc(s.eyebrow)}</div><h2 class="serif head">${esc(s.head)}</h2><div class="rule"></div>${b}${f}${FOOT}</section>`;
}
const base = fs.readFileSync(path.join(SL,'workshop3.html'),'utf8');
const cut = base.indexOf('<!-- 1 -->'), tail = base.lastIndexOf('</div></div>\n<div id="prev"');
if (cut < 0 || tail < 0) throw new Error('slides/workshop3.html changed; cannot reuse its frame');
fs.writeFileSync(path.join(SL,'copilot-session.html'),
  base.slice(0,cut).replace(/<title>.*?<\/title>/, `<title>${TITLE} — AI Workshops for DSPH</title>`) +
  slides.map((s,i)=>`<!-- ${i+1} -->\n${html(s)}`).join('\n') + '\n' + base.slice(tail));

// ---------------------------------------------------------------- PowerPoint (64 px per inch)
const P = new pptxgen(); P.defineLayout({name:'DSPH',width:20,height:11.25}); P.layout='DSPH'; P.title=TITLE; P.author='Alex Quistberg';
const C = {navy:'07294D',gold:'FFC600',teal:'006699',crimson:'971B2F',slate:'1C2530',gray:'5A6571',line:'D0D3D4',off:'F5F6F7',sub:'C7D2DF',dim:'9FB3CC',white:'FFFFFF'};
const X=1.125, W=17.75, pt = px => Math.round(px*1.125*2)/2;
const R = (t,o={}) => t.split(/\*\*/).map((x,i)=>({text:x,options:Object.assign({},o,i%2?{bold:true}:{})})).filter(r=>r.text);
const tx = (s,t,o) => s.addText(typeof t==='string'?R(t):t, Object.assign({margin:0,fontFace:'Futura',color:C.slate,valign:'top'},o,{fontSize:pt(o.fontSize)}));
const rect = (s,x,y,w,h,f,l) => s.addShape(P.shapes.RECTANGLE,{x,y,w,h,fill:{color:f},line:l?{color:l,width:1}:{type:'none'}});
function bl(s,items,o){ const runs=[]; items.forEach((t,i)=>{ const r=R(t); r[0].options.bullet={indent:20}; r.forEach(q=>q.options.paraSpaceAfter=10); if(i<items.length-1) r[r.length-1].options.breakLine=true; runs.push(...r); }); tx(s,runs,o); }
function num(s,items,y0,step,fs,w){ items.forEach((t,i)=>{ const y=y0+i*step; s.addShape(P.shapes.OVAL,{x:X,y,w:.55,h:.55,fill:{color:C.gold},line:{type:'none'}});
  tx(s,String(i+1),{x:X,y,w:.55,h:.55,fontSize:17,bold:true,color:C.navy,align:'center',valign:'middle'}); tx(s,t,{x:X+.85,y:y-.15,w,h:.85,fontSize:fs,valign:'middle'}); }); }
for (const s of slides) {
  const d = P.addSlide(); if (s.notes) d.addNotes(s.notes);
  if (['title','closing','section'].includes(s.k)) {
    d.background={color:C.navy}; const sec=s.k==='section', y=sec?3.7:4.4;
    if (!sec) { d.addShape(P.shapes.ROUNDED_RECTANGLE,{x:X,y:.94,w:4.9,h:1.1,rectRadius:.12,fill:{color:C.white},line:{type:'none'}});
      tx(d,'Drexel University',{x:X+.34,y:1.08,w:4.4,h:.42,fontFace:'Georgia',fontSize:20,bold:true,color:C.navy});
      tx(d,'Dornsife School of Public Health',{x:X+.34,y:1.55,w:4.4,h:.34,fontSize:14,bold:true,color:C.teal}); }
    const bw = s.k==='closing'?12.2:W;
    tx(d,s.eyebrow,{x:X,y,w:bw,h:.35,fontSize:14,bold:true,color:C.gold,charSpacing:3});
    tx(d,s.head,{x:X,y:y+.4,w:bw,h:1.3,fontFace:'Georgia',fontSize:62,bold:true,color:C.white,valign:'middle',fit:'shrink'});
    rect(d,X,y+1.85,.85,.08,C.gold); tx(d,s.sub||s.desc,{x:X,y:y+2.3,w:s.k==='closing'?12:14.5,h:1.3,fontSize:22,color:C.sub});
    if (!sec) { tx(d,s.name,{x:X,y:9.5,w:10,h:.4,fontSize:19,bold:true,color:C.white}); tx(d,s.role,{x:X,y:9.95,w:11.5,h:.4,fontSize:15,color:C.dim}); tx(d,s.right,{x:12.4,y:9.95,w:6.5,h:.4,fontSize:15,color:C.dim,align:'right'}); }
    if (s.k==='closing') { d.addShape(P.shapes.ROUNDED_RECTANGLE,{x:14.65,y:3.4,w:4.2,h:4.75,rectRadius:.12,fill:{color:C.white},line:{type:'none'}});
      d.addImage({path:path.join(SL,'qr-workshop-feedback.png'),x:14.9,y:3.65,w:3.7,h:3.7,altText:'QR code for the workshop feedback form',sizing:{type:'contain',w:3.7,h:3.7}}); tx(d,'Please give us feedback',{x:14.65,y:7.5,w:4.2,h:.4,fontSize:15,bold:true,color:C.navy,align:'center'}); }
    continue;
  }
  tx(d,s.eyebrow,{x:X,y:.95,w:W,h:.35,fontSize:14,bold:true,color:C.teal,charSpacing:3});
  tx(d,s.head,{x:X,y:1.3,w:W,h:.9,fontFace:'Georgia',fontSize:44,bold:true,color:C.navy,valign:'middle'}); rect(d,X,2.3,.85,.08,C.gold);
  d.addShape(P.shapes.LINE,{x:X,y:10.4,w:W,h:0,line:{color:C.line,width:.75}});
  tx(d,'Environmental & Occupational Health',{x:X,y:10.55,w:8,h:.3,fontSize:13,bold:true,color:C.navy}); tx(d,'Dornsife School of Public Health',{x:X+W-8,y:10.55,w:8,h:.3,fontSize:13,color:C.gray,align:'right'});
  if (s.k==='steps') num(d,s.items,s.small?2.8:3.2,s.small?.9:1.15,s.small?20:21,16.5);
  if (s.k==='two') [s.a,s.b].forEach((c,i)=>{ const x=X+i*9.15; rect(d,x,2.85,8.6,6.1,C.white,C.line); rect(d,x,2.85,8.6,.85,C[c.c]);
    tx(d,c.h,{x:x+.35,y:2.85,w:7.9,h:.85,fontFace:'Georgia',fontSize:23,bold:true,color:C.white,valign:'middle'}); bl(d,c.items,{x:x+.35,y:4,w:7.9,h:4.8,fontSize:22}); });
  if (s.k==='table') d.addTable(s.rows.map((r,i)=>r.map((t,j)=>{ const v=s.center&&j&&i; const col=v&&/^Yes/.test(t)?C.teal:v&&t==='No'?C.crimson:null;
      return {text:R(t,{bold:!i||!j||!!col,color:!i?C.white:j?(col||C.slate):C.navy}),options:{fill:{color:!i?C.navy:i%2?C.white:C.off},align:s.center&&j?'center':'left'}}; })),
      {x:X,y:2.65,w:W,colW:s.w.map(p=>W*p/100),fontFace:'Futura',fontSize:pt(s.fs*1.1),rowH:Math.min(.95,6.3/s.rows.length),valign:'middle',margin:[.08,.2,.08,.2],border:{type:'solid',pt:.75,color:C.line}});
  if (s.k==='demo') { num(d,s.items,2.95,1.15,20,8.2); [[2.85,2.7,C.gold,s.prompt,'THE PROMPT','Consolas',16],[5.8,2.5,C.teal,s.side,null,'Futura',17]].forEach(([y,h,c,t,l,ff,f])=>{ rect(d,10.6,y,8.27,h,C.white,C.line); rect(d,10.6,y,.09,h,c);
      if(l) tx(d,l,{x:10.95,y:y+.2,w:7.6,h:.3,fontSize:12.5,bold:true,color:C.teal,charSpacing:1.5}); tx(d,t,{x:10.95,y:y+(l?.6:.25),w:7.6,h:h-(l?.75:.4),fontFace:ff,fontSize:f}); }); }
  if (s.k==='bullets') { tx(d,s.lead,{x:X,y:2.95,w:16,h:.6,fontSize:23}); bl(d,s.items,{x:X,y:4,w:16.3,h:4.6,fontSize:21}); }
  if (s.k==='figure') { const ox=X, oy=2.85, u=1/64, st={model:[C.off,C.gray],main:['FFF7DC',C.gold],ok:[C.white,C.teal],no:[C.white,C.crimson]};
    s.lines.forEach(([a,b,c,e])=>d.addShape(P.shapes.LINE,{x:ox+a*u,y:oy+Math.min(b,e)*u,w:(c-a)*u,h:Math.abs(e-b)*u,flipV:e<b,line:{color:C.gray,width:2}}));
    s.boxes.forEach(([x,y,w,h,t,v,k])=>{ d.addShape(P.shapes.ROUNDED_RECTANGLE,{x:ox+x*u,y:oy+y*u,w:w*u,h:h*u,rectRadius:.09,fill:{color:st[k][0]},line:{color:st[k][1],width:k==='main'?3:2}});
      tx(d,t,{x:ox+x*u+.3,y:oy+y*u+.12,w:w*u-.5,h:.42,fontFace:'Georgia',fontSize:20,bold:true,color:C.navy}); tx(d,v,{x:ox+x*u+.3,y:oy+y*u+.58,w:w*u-.5,h:.4,fontSize:15,color:k==='no'?C.crimson:C.gray}); }); }
  if (s.foot) tx(d,s.foot,{x:X,y:s.k==='figure'?8.6:9.3,w:W,h:.9,fontSize:17,color:C.gray,valign:'middle'});
}
P.writeFile({fileName:path.join(SL,'DSPH_Copilot_and_Other_AI_Tools.pptx')}).then(f=>console.log(slides.length,'slides ->',f));
