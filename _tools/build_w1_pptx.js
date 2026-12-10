// Rebuild Core 1 PowerPoint to match slides/workshop1.html (1280x720 px -> 20x11.25 in, 1 px = 1/64 in)
// Usage: node build_w1_pptx.js out.pptx <imgdir>   (imgdir holds sN.png: 2x screenshots of HTML slides 8-13,
//        made with: _tools/shoot_slides.sh slides/workshop1.html <imgdir> 8 9 10 11 12 13)
const pptxgen = require('pptxgenjs');
const pres = new pptxgen();
pres.defineLayout({ name: 'DSPH', width: 20, height: 11.25 });
pres.layout = 'DSPH';
pres.title = 'Core 1 — Foundations & Capabilities';
pres.author = 'Alex Quistberg';

const C = { navy: '07294D', gold: 'FFC600', teal: '006699', crimson: '971B2F', slate: '1C2530',
  gray: '5A6571', line: 'D0D3D4', sub: 'C7D2DF', dim: '9FB3CC', white: 'FFFFFF' };
const SERIF = 'Georgia', SANS = 'Futura';
const X = 1.125, W = 17.75; // left margin and content width

const FS = 1.2; // HTML px -> pt at 20in width
function txt(slide, text, o) {
  if (o.fontSize) o.fontSize = Math.round(o.fontSize * FS);
  slide.addText(text, Object.assign({ isTextBox: true, margin: 0, fontFace: SANS, color: C.slate, valign: 'top' }, o));
}
function footer(s) {
  s.addShape(pres.shapes.LINE, { x: X, y: 10.55, w: W, h: 0, line: { color: C.line, width: 0.75 } });
  txt(s, 'Environmental & Occupational Health', { x: X, y: 10.7, w: 8, h: 0.3, fontSize: 12, bold: true, color: C.navy });
  txt(s, 'Dornsife School of Public Health', { x: X + W - 8, y: 10.7, w: 8, h: 0.3, fontSize: 12, color: C.gray, align: 'right' });
}
function content(eyebrow, head, notes) {
  const s = pres.addSlide();
  s.background = { color: C.white };
  txt(s, eyebrow, { x: X, y: 0.95, w: W, h: 0.3, fontSize: 15, bold: true, color: C.teal, charSpacing: 3 });
  txt(s, head, { x: X, y: 1.3, w: W, h: 0.9, fontFace: SERIF, fontSize: 46, bold: true, color: C.navy, valign: 'middle' });
  s.addShape(pres.shapes.RECTANGLE, { x: X, y: 2.3, w: 0.85, h: 0.08, fill: { color: C.gold }, line: { type: 'none' } });
  footer(s);
  if (notes) s.addNotes(notes);
  return s;
}
function bullets(s, items, o) {
  const runs = [];
  items.forEach((it, i) => {
    const parts = Array.isArray(it) ? it : [{ text: it }];
    parts.forEach((p, j) => {
      const opts = Object.assign({}, p.options || {});
      if (j === 0) { opts.bullet = { indent: 22 }; opts.paraSpaceAfter = 12; }
      if (j === parts.length - 1 && i < items.length - 1) opts.breakLine = true;
      runs.push({ text: p.text, options: opts });
    });
  });
  txt(s, runs, Object.assign({ fontSize: 21, lineSpacingMultiple: 1.2 }, o));
}
const B = (t) => ({ text: t, options: { bold: true } });
const T = (t) => ({ text: t });
function numbered(s, items, y0, step, fs) {
  items.forEach((t, i) => {
    const y = y0 + i * step;
    s.addShape(pres.shapes.OVAL, { x: X, y, w: 0.55, h: 0.55, fill: { color: C.gold }, line: { type: 'none' } });
    txt(s, String(i + 1), { x: X, y, w: 0.55, h: 0.55, fontSize: 18, bold: true, color: C.navy, align: 'center', valign: 'middle' });
    txt(s, t, { x: X + 0.85, y, w: W - 0.85, h: 0.55, fontSize: fs, valign: 'middle' });
  });
}
function column(s, x, y, w, h, head, headColor, items, fs) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: C.white }, line: { color: C.line, width: 0.75 } });
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.85, fill: { color: headColor }, line: { type: 'none' } });
  txt(s, head, { x: x + 0.35, y, w: w - 0.7, h: 0.85, fontFace: SERIF, fontSize: 24, bold: true, color: C.white, valign: 'middle' });
  bullets(s, items, { x: x + 0.35, y: y + 1.15, w: w - 0.7, h: h - 1.4, fontSize: fs || 20 });
}
function section(n, head, desc, notes) {
  const s = pres.addSlide();
  s.background = { color: C.navy };
  txt(s, 'SECTION ' + n, { x: X, y: 3.7, w: W, h: 0.3, fontSize: 15, bold: true, color: C.gold, charSpacing: 3 });
  txt(s, head, { x: X, y: 4.1, w: W, h: 1.2, fontFace: SERIF, fontSize: 62, bold: true, color: C.white, valign: 'middle' });
  s.addShape(pres.shapes.RECTANGLE, { x: X, y: 5.55, w: 0.85, h: 0.08, fill: { color: C.gold }, line: { type: 'none' } });
  txt(s, desc, { x: X, y: 6.0, w: 14.5, h: 1.0, fontSize: 23, color: C.sub });
  if (notes) s.addNotes(notes);
}
const path = require('path');
const IMG = process.argv[3];
if (!IMG) { console.error('Usage: node build_w1_pptx.js out.pptx <imgdir>'); process.exit(1); }
function imageSlide(n, notes) {
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addImage({ path: path.join(IMG, 's' + n + '.png'), x: 0, y: 0, w: 20, h: 11.25 });
  if (notes) s.addNotes(notes);
}
function brandcard(s) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: X, y: 0.94, w: 4.9, h: 1.1, rectRadius: 0.12, fill: { color: C.white }, line: { type: 'none' } });
  txt(s, 'Drexel University', { x: X + 0.34, y: 1.08, w: 4.4, h: 0.42, fontFace: SERIF, fontSize: 20, bold: true, color: C.navy });
  txt(s, 'Dornsife School of Public Health', { x: X + 0.34, y: 1.55, w: 4.4, h: 0.34, fontSize: 13, bold: true, color: C.teal });
}
function titleSlide(eyebrow, head, sub, leftName, leftRole, right, notes, dept) {
  const s = pres.addSlide();
  s.background = { color: C.navy };
  brandcard(s);
  if (dept) txt(s, 'Department of Environmental\n& Occupational Health', { x: 14.9, y: 1.0, w: 4, h: 0.8, fontSize: 15, color: C.dim, align: 'right' });
  txt(s, eyebrow, { x: X, y: 4.45, w: W, h: 0.3, fontSize: 15, bold: true, color: C.gold, charSpacing: 3 });
  txt(s, head, { x: X, y: 4.85, w: W, h: 1.5, fontFace: SERIF, fontSize: 74, bold: true, color: C.white, valign: 'middle' });
  s.addShape(pres.shapes.RECTANGLE, { x: X, y: 6.6, w: 0.85, h: 0.08, fill: { color: C.gold }, line: { type: 'none' } });
  txt(s, sub, { x: X, y: 7.0, w: 15.5, h: 1.0, fontSize: 22, color: C.sub });
  txt(s, leftName, { x: X, y: 9.5, w: 10, h: 0.4, fontSize: 19, bold: true, color: C.white });
  txt(s, leftRole, { x: X, y: 9.92, w: 11, h: 0.35, fontSize: 16, color: C.dim });
  txt(s, right, { x: 10.4, y: 9.92, w: 8.5, h: 0.35, fontSize: 16, color: C.dim, align: 'right' });
  if (notes) s.addNotes(notes);
}

// 1 Title
titleSlide('AI WORKSHOPS FOR DSPH', 'Foundations & Capabilities',
  'What generative AI is, which Drexel tools to use, and how to ask for what you need. No experience needed.',
  'Alex Quistberg, PhD, MPH', 'Associate Research Professor · Department of Environmental & Occupational Health',
  'Core 1 · on Zoom',
  'No experience needed. If you have never opened Copilot or ChatGPT, you are in the right room. By the end of the hour, everyone will have used Copilot Premium (or ChatGPT Edu, for students and anyone without Premium) for a real task.', true);

// 2 Goals
let s = content("WHAT YOU'LL LEAVE WITH", "Today's Goals",
  'Four goals for the hour. The point is one safe, useful habit started, not every feature.');
numbered(s, [
  'Say in one sentence what tools like Copilot and ChatGPT do, and what they get wrong.',
  'Know which Drexel tools to use and what goes only into an approved one.',
  'Sign in to Copilot Premium (or ChatGPT Edu), type a request, and ask a follow-up.',
  'Use four simple questions (PTCF) to get a better answer.'], 3.3, 0.95, 22);

// 3 Section
section('01', 'What AI Is', 'What these tools do, which ones to use, and the one data rule.');

// 4 Mental model
s = content('THE MENTAL MODEL', 'AI Drafts, You Decide',
  'These tools write by predicting what words come next. That makes them good at drafts and summaries. It also means they can sound sure of themselves and still be wrong. You are the quality check. Do not explain model architecture, training, or tokens. If asked, give a one-sentence answer and offer to talk afterward.');
txt(s, 'Copilot and ChatGPT write text by predicting what words should come next, based on patterns in a huge amount of writing.',
  { x: X, y: 2.95, w: 16.3, h: 1.3, fontSize: 24, lineSpacingMultiple: 1.25 });
bullets(s, [
  'Good at drafting, summarizing, rewriting, and explaining.',
  'Can sound confident and still be wrong. They are not search engines or databases.',
  'Think of a fast, eager assistant who has read a lot but is sometimes wrong. You check the draft before you use it.'],
  { x: X, y: 4.6, w: 16.3, h: 3.5 });

// 5 Terms
s = content("A FEW WORDS YOU'LL HEAR", 'Four Terms',
  'Read each term and definition aloud. Hallucination is the one that matters most for safety.');
const cw = 8.6, gap = 0.55, ch = 3.0;
column(s, X, 2.95, cw, ch, 'Prompt', C.teal, ['What you type into the box: a question, a request, or instructions.']);
column(s, X + cw + gap, 2.95, cw, ch, 'Chat', C.teal, ['One conversation. It remembers earlier messages in the same chat, not other chats.']);
column(s, X, 2.95 + ch + 0.45, cw, ch, 'Model', C.teal, ['The AI system underneath the tool. You can use the default.']);
column(s, X + cw + gap, 2.95 + ch + 0.45, cw, ch, 'Hallucination', C.crimson, ['When the AI states something false as if it were true.']);

// 6 Tools
s = content('TOOLS & DATA', 'Which Tool, and the One Data Rule',
  "For Drexel work, our main tool is Microsoft 365 Copilot Premium: free for faculty and professional staff who opt in. Students and anyone without Premium use ChatGPT Edu. Personal accounts and other tools are for public information only. The rule: sensitive information goes only into a tool approved for it. Copilot (Premium, or Copilot Chat signed in with your Drexel account) is approved up to High Risk Data: anything you can store in your Drexel OneDrive, including PHI and FERPA student records. ChatGPT Edu: no PHI, restricted data, or FERPA records. Consumer tools: Low Risk Data only. Research data also needs the PI's OK and the IRB protocol. Today, fictional material only. Point to the Tools & Access page for the full list; do not walk through every tool and data classification here.");
column(s, X, 2.95, cw, 4.6, 'Which tool to use', C.teal, [
  [B('Copilot Premium'), T(': main tool; faculty and staff opt in')],
  [B('ChatGPT Edu'), T(': second tool; students’ main tool')],
  'Personal ChatGPT, Claude, Gemini: public or low-risk information only']);
column(s, X + cw + gap, 2.95, cw, 4.6, 'Only in an approved tool', C.crimson, [
  'Health information, student records, SSNs, identifiable research data',
  'Copilot: anything you can store in your Drexel OneDrive, incl. PHI and student records. ChatGPT Edu: no PHI or student records',
  'Research data also needs your PI’s OK and the IRB protocol',
  'Today: fictional or non-sensitive material only']);

// 7 Section
section('02', 'What It Can Do', 'Six real tasks from public health work: analyze data, review a draft, build slides, sort an inbox, find sources, form student groups, and one look past the chat box.',
  'Transition: before you try it, here is what it can do on work like ours. About 8 minutes; one live demo.');

// 8-13 Use cases (screenshots of the HTML slides)
imageSlide(8, "LIVE (~3 min). Open Copilot's Analyst agent, upload demo-materials/Workshop1_Demo_RivertonPedCrashes.csv, and paste the prompt on the slide. While it works: 'It is writing and running analysis code.' Point to the flagged problems (6 missing speed limits, 3 rows with hour = 99). If it misses them, ask: 'Are there any missing or impossible values?' The chart on the slide came from ChatGPT Edu; yours will look different. If Analyst or the network fails, use ChatGPT Edu or this slide; it shows a real result from the same file.");
imageSlide(9, "~1 min. 'This is my draft, not the AI's. I ask it to act like a study section reviewer and to not rewrite anything.' The critique is real model output, trimmed. NIH will not review applications substantially developed by AI (NOT-OD-25-132). Use it to critique, not to write.");
imageSlide(10, "~1 min. The mini-slides are an example. Copilot in PowerPoint (Premium) can build a deck from a Word file or a prompt. It also works for updating last year's deck with new numbers.");
imageSlide(11, "~1.5 min. Email triage is the easy win for staff; in Outlook, Copilot Premium works on the thread itself. Citations: a model was asked for 5 LPI studies, gave 2, and declined to invent the rest. Fayish & Gross 2010 (10.3141/2198-03) is correct. Van Houten et al. 2000: it gave 10.3141/1734-11, which resolves to a motorcycle helmet paper; correct is 10.3141/1734-13. 'Even a careful answer had a wrong citation.'");
imageSlide(12, "~1 min. 'Even in an approved tool, I don't upload names. I swap names for IDs in Excel, upload only what matters for grouping, and match the names back myself.' Point to 'check each rule' in the prompt and tell them to count anyway. Roster is fabricated (demo-materials/Workshop1_Demo_AnonymizedRoster.csv); the groups shown meet all three rules.");
imageSlide(13, "~1 min. This section was built by an agentic tool working in my OneDrive folder. Stress the label: not Drexel-supported, low-risk data only. Everyone starts with Copilot Premium today; its Researcher and Analyst agents are a first step in this direction.");

// 14 Section
section('03', 'How AI Gets Things Wrong', 'And who is responsible when it does.');

// 15 Cards
s = content('THREE THINGS TO REMEMBER', 'Wrong, Biased, and Yours',
  "It can invent facts and citations. Check anything that matters. It learned from writing that reflects society's inequities, so it can repeat stereotypes. In public health our work affects real communities. If your name is on it, you own it. 'The AI wrote it' is never the answer. Core 4 covers verification and disclosure in depth; the Bias & Equity Audit track covers bias.");
const cards = [
  ['It Makes Things Up', 'It predicts likely-sounding text, so it can invent facts, numbers, and citations. Check anything that matters.', C.navy],
  ['It Can Be Biased', "It learned from writing that reflects society's inequities, so answers can repeat stereotypes. Our work affects real communities.", C.teal],
  ['You Are Responsible', 'If your name is on it, you own it: accuracy, fairness, and tone. “The AI wrote it” is never the answer.', C.gold]];
const kw = 5.5, kg = 0.625;
cards.forEach(([h, p, col], i) => {
  const x = X + i * (kw + kg);
  s.addShape(pres.shapes.RECTANGLE, { x, y: 2.95, w: kw, h: 4.6, fill: { color: C.white }, line: { color: C.line, width: 0.75 } });
  s.addShape(pres.shapes.RECTANGLE, { x, y: 2.95, w: kw, h: 0.1, fill: { color: col }, line: { type: 'none' } });
  txt(s, h, { x: x + 0.4, y: 3.4, w: kw - 0.8, h: 0.6, fontFace: SERIF, fontSize: 26, bold: true, color: C.navy });
  txt(s, p, { x: x + 0.4, y: 4.2, w: kw - 0.8, h: 3.0, fontSize: 19, color: C.gray, lineSpacingMultiple: 1.25 });
});

// 16 Section
section('04', 'Hands-On', 'A guided tour, three first requests, and a simple recipe for better answers.');

// 17 Guided tour
s = content('GUIDED TOUR · ~10 MIN · FOLLOW ALONG', 'Copilot Premium, Step by Step',
  'Do each step on your shared screen and pause. Ask people to react with a thumbs-up in Zoom when they have finished a step. Steps 4 and 6 teach the most important idea: a chat remembers earlier messages, and a new chat starts fresh. No Premium (all students, and staff whose opt-in is not active yet): the same steps in ChatGPT Edu, or Copilot Chat as a last resort. Ask people who are stuck to say so in the chat.');
numbered(s, [
  'Go to copilot.cloud.microsoft and sign in. Check for M365 Copilot (Premium) under your name.',
  'Find the message box at the bottom of the screen.',
  'Type: “In two sentences, what can you help a public health staff member with?”',
  'Follow up in the same chat: “Give me three examples.”',
  'Copy the answer with the copy icon.',
  'Click “New chat.” It does not remember the old one.',
  'Find past chats on the left. Leave Work IQ off today.'], 2.95, 0.95, 21);
txt(s, 'React with a thumbs-up in Zoom after each step. No Premium? Same steps in ChatGPT Edu. Stuck? Say so in the chat.',
  { x: X, y: 9.6, w: 17.75, h: 0.45, fontSize: 17, italic: true, color: C.gray });

// 18 Activity 1
s = content('ACTIVITY 1 · ~11 MIN', 'Your First Three Requests',
  'Participants copy the three prompts from the Core 1 workshop page, then try one follow-up. The goal is one successful answer per person. Prioritize people who have not gotten any response yet. If someone wants to use sensitive work content, have them make up a version with the same structure.');
txt(s, 'Copy each prompt from the workshop page into Copilot (or ChatGPT Edu), one at a time. There are no wrong answers.',
  { x: X, y: 2.95, w: 16.3, h: 1.0, fontSize: 24, lineSpacingMultiple: 1.25 });
bullets(s, [
  [B('Summarize: '), T('a short paragraph on pedestrian deaths, in 3 bullet points.')],
  [B('Draft: '), T('a friendly reminder email to a committee, under 100 words.')],
  [B('Explain: '), T('what a “data use agreement” is, in plain language.')],
  [B('Then follow up: '), T('“Make it shorter,” “More formal,” or “Add a sentence about ___.”')]],
  { x: X, y: 4.75, w: 16.3, h: 4.0 });

// 19 Activity 2
s = content('ACTIVITY 2 · ~11 MIN', 'Four Questions Before You Type',
  "Run the short prompt and the full prompt on your shared screen so everyone sees the difference. Then ask everyone to write a PTCF prompt for a real email or short document they need this week, using made-up names and details. You don't need all four parts every time; adding even one or two helps. Ask people to paste their prompt in the Zoom chat, and read two or three aloud.");
column(s, X, 2.95, cw, 4.9, 'PTCF', C.teal, [
  [B('Persona: '), T('who should it act as?')],
  [B('Task: '), T('what do you want it to do?')],
  [B('Context: '), T('what does it need to know?')],
  [B('Format: '), T('what should the answer look like?')]]);
column(s, X + cw + gap, 2.95, cw, 4.9, 'Try both', C.crimson, [
  [B('Short: '), T('“Write an email about a meeting.”')],
  [B('Full: '), T('“You are an experienced department administrator. Write an email announcing a staff meeting Tuesday at 10 in Room 204 about the new travel policy. Under 100 words, warm tone, date and time first.”')]]);

// 20 Wrap-up
s = content('WRAP-UP', 'What to Take Away',
  'One task to try before Core 2. Remind faculty and staff to opt in to Copilot Premium now so it is active for Core 2; the link is on the workshop page. Point to the feedback form at the bottom of the workshop page.');
txt(s, 'AI writes drafts. You check them and decide.', { x: X, y: 2.95, w: 16.3, h: 0.8, fontSize: 24 });
bullets(s, [
  'For Drexel work, use Copilot Premium (or ChatGPT Edu) and follow the data rule.',
  'Before you type, ask the four questions: Persona, Task, Context, Format.',
  'Before Core 2: do one weekly task (an email, a summary, notes) with Copilot or ChatGPT Edu, and bring it. Faculty and staff: opt in to Copilot Premium now.'],
  { x: X, y: 4.1, w: 16.3, h: 3.5 });

// 21 Closing
titleSlide('THANK YOU', 'Questions & Discussion',
  'Next: Core 2 — Workflow Enhancement. Start from your own plan, then let AI draft or refine.',
  'Alex Quistberg, PhD, MPH', 'daq26@drexel.edu', 'Department of Environmental & Occupational Health', null, false);

pres.writeFile({ fileName: process.argv[2] }).then(f => console.log('wrote', f));
