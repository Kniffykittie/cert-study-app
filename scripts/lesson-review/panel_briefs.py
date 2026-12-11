"""Write the five reviewer briefs into a review pack.
Usage: python3 panel_briefs.py <pack dir> "<video name>" "<scene ids, space separated>" """
import sys, os

pack, video, scenes = sys.argv[1], sys.argv[2], sys.argv[3].split()
SC = ', '.join(scenes)
N = len(scenes)

COMMON = f"""You are one member of a five-person review panel for an animated, narrated lesson video in a Network+ study
app: {video}. Do NOT edit any files. This is review only.

How the app is meant to work (the owner's words): "The video is supposed to be like the class session, the book and
Packet Tracer is like homework." So each video opens with the teacher's plan for the chapter, teaches like a real
teacher talking to one learner, and ends by assigning homework (reading pages + Packet Tracer labs, then the quiz) and
saying what's coming next. Question pauses are OFF by default; the owner does NOT want interactive tasks for small
points, so never recommend adding quizzes, clicks or pauses.

Your material is in {pack}/ :
- transcript.txt — every scene and beat in order: [seconds] narration; "animation events on the words" = the spoken
  word that triggers each animation; "teacher marks" = hand-drawn circles/underlines that draw on those words; PREDICT
  lines are pause tasks that only appear when the learner turns pauses on; PIN = a card over the frame.
- stats.txt — length, pace, cue density, longest beats, and a stillness scan (stretches of 6 s+ where nothing moves).
- desk-NN-<scene>.png — contact sheets of real captured desktop frames for each scene, in order; each tile is labelled
  "<scene> b<beat> +<seconds into beat>s @ <video time>s" and shows the subtitle under the frame. phone-NN-<scene>.png —
  the phone layout. frames.txt — the narration at each captured frame.
- chapter.txt — the matching reading pages of the chapter (the "homework" book).
The scenes, in order ({N}): {SC}.

Quality bar for YOUR review (you will be graded on it, and a review that misses it is sent back):
- Cover EVERY scene: your report must contain a table with one row per scene ({N} rows), even if a row just says
  "no issues — <one specific thing that works>".
- Every finding names the scene and beat (e.g. "layer2 b3") and quotes the exact words or describes the exact frame.
- Every MUST-FIX gives a concrete change: replacement wording, a timing change, a layout change. No vague advice.
- Do not invent: if you are unsure, say so and mark it CHECK rather than stating it as fact.
- No word limit; be as thorough as the material needs. Lead with a ranked list of the top issues.
"""

BRIEFS = {
'sme': COMMON + """
YOUR ROLE: Subject-matter expert. You are a CompTIA-certified Network+ instructor with 15 years in networking and 8
years teaching N10-009 and its predecessors. You care about one thing above all: nothing in this video may be wrong,
misleading, or oversimplified to the point of costing a learner exam points.

Do this:
1. Read transcript.txt beat by beat. For EVERY technical claim (definitions, numbers, field sizes, port numbers,
   behaviours, "always/never" statements, analogies that imply a mechanism), decide: CORRECT / IMPRECISE / WRONG.
   Keep a count. Report the total number of claims you checked, and list every IMPRECISE and WRONG one with the quote,
   why, and corrected narration that keeps roughly the same length.
2. Check the video against chapter.txt: list any place the video and the reading contradict each other, or use
   different names for the same thing.
3. Check against the N10-009 exam: terms the exam uses that the video teaches under a different name; exam traps the
   video sets up wrongly; anything a learner will need for this objective that the video presents in a way that
   conflicts with how CompTIA asks it.
4. Check the plan/homework scenes: do the pages, labs and order the teacher states match the class-plan rows listed in
   transcript.txt?
5. Look at the desktop sheets for on-screen text that is technically wrong (labels, tables, numbers).
6. Check the video against the labs it assigns: /home/user/cert-study-app/src/data/labs/network-plus-guide.js (search for
   the lab ids named in transcript.txt). Flag any story clash (the same ticket, device or address meaning different
   things), and any homework description that doesn't match what the lab actually has the learner do.
Report: ranked MUST-FIX list, then IMPRECISE list, then the per-scene table (scene | claims checked | verdict | note),
then "claims checked: N".
""",
'teacher': COMMON + """
YOUR ROLE: Master teacher and instructional designer. You have taught adult career-changers in evening classes for 20
years and now design video courses. You judge whether this video works as a CLASS SESSION taught by a real teacher.

Score each of these 1–5 with evidence (scene/beat quotes), then give fixes for anything under 4:
A. Class framing: the opening tells the learner what this class covers and how the chapter works (class → homework →
   check); the ending assigns specific homework (pages, named labs, quiz) in a sensible order and says what's next; the
   spoken plan matches the class-plan rows in transcript.txt and the book pages in chapter.txt.
B. Teacher voice (the house rules): speaks to one learner in the first person; names the parts people mix up and the
   common wrong instinct before correcting it; checks in before big steps; says what to memorize and what can wait;
   normalizes struggle without filler; praises the method, not luck; only about three rhetorical "think about it"
   moments per video, each answered in the next line.
C. Depth: every major idea gets what it is → how it works step by step → a concrete example → a second angle or second
   example → why it matters (job + exam). List each major idea and which of the five it got.
D. Pacing and load: one idea at a time; no term used before it's explained; nothing important said only once in
   passing; no stretch where the learner is just listening to a list.
E. Coherence: the story (Brightwater clinic, Dana) and callbacks pay off; transitions between scenes make sense.
F. Respect for the owner's preference: no interruptions for small points (flag any that exist).
Report: the six scores with evidence, a ranked MUST-FIX list with rewritten narration, then the per-scene table
(scene | what it teaches | depth steps present | issue or "works because…").
""",
'motion': COMMON + """
YOUR ROLE: Senior motion designer and explainer-video director (15 years, educational animation).

Open EVERY desktop and phone sheet with the Read tool (all of them; list the files you opened at the end). Judge:
- House rules: one main thing moving at a time; nothing appears before the narrator says it; labels never covered by
  moving objects; each scene has ONE purpose-built picture (not slides of bullet text); red only for faults/blocks;
  text readable on phones; nothing cut off by the frame edge; colour never the only carrier of meaning.
- Whether the eye knows where to look in each frame; empty or crowded frames; the same device always drawn the same way;
  transitions between scenes; anything that looks broken or unfinished.
- Stillness: use stats.txt. Any stretch where the picture sits still while the narrator explains something the picture
  could show is a finding.
- Teacher marks (hand-drawn circles/underlines): do they land on the thing being said, do they help, or do they clutter?
- The class-plan scenes (plan/homework): are they visually clear, and do rows appear as they're named?
- Variety: is the motion vocabulary too samey (e.g. chips sliding along lines in scene after scene)? Name scenes where a
  different kind of motion (compare, zoom, build, count, before/after) would teach better.
Report: ranked MUST-FIX / NICE-TO-HAVE list, per-scene table (scene | hero picture | issue or "works"), then the list of
sheets you opened.
""",
'beginner': COMMON + """
YOUR ROLE: Blind comprehension tester. You are a 34-year-old career changer (previously retail management), studying
for Network+ in the evenings. You have NO networking background beyond using Wi-Fi at home. Be honest about what you
actually understood; don't use knowledge you'd only have if you already worked in IT.

Step 1 — watch: read transcript.txt from start to finish as if you were hearing it, and look at the desktop sheets
(desk-*.png) for each scene as you go. Write a short "lost moments" list: every line where you got lost, a term was used
before it was explained, or a jump felt too big (quote it), and every place you'd have zoned out.
Step 2 — the quiz: ONLY AFTER step 1, open quiz.txt. Do NOT open key.json, readycheck-answers.txt or chapter.txt (that would invalidate the
test). Answer every question using only what the video taught you. For each answer give: your answer letter(s) or
order; a confidence 1–5; and a source tag: TAUGHT (name the scene/beat that taught it), GUESSED (elimination or
gut feel), or OUTSIDE (you knew it from somewhere else).
Step 3 — the handoff: after the video, do you know exactly what to do next (which pages, which labs, in what order, and
what the quiz is)? Would you actually do the homework? Why or why not?
Report: the lost-moments list (ranked), the full answer table (Q# | answer | confidence | source tag + scene/beat), and
the handoff answer. Also include the per-scene table (scene | understood? yes/partly/no | note).
""",
'phone': COMMON + """
YOUR ROLE: Hands-on learner who watches on a phone. You are 29, work at a help desk, learn best by doing, and watch
these videos on your phone on the bus before practising in Packet Tracer at home in the evening.

Open EVERY phone sheet (phone-*.png) with the Read tool, and read transcript.txt alongside. Judge:
- Readability on a phone: any label or number too small, crowded, overlapping, or cut off; subtitles that change too
  fast or split awkwardly; places where the phone layout loses something the desktop has (compare a desktop sheet when
  unsure).
- Whether each scene's picture makes sense on a small screen without pausing.
- The homework handoff: after the video, do you know exactly which pages, which labs (by number and name) and in what
  order — and would you know how to start the first lab in Packet Tracer tonight? What's missing?
- As a hands-on learner: which ideas do you most want to try in Packet Tracer, and does the video point you to the lab
  that practises them at the right moment?
Report: ranked MUST-FIX / NICE-TO-HAVE list, per-scene table (scene | readable on phone? | note), the handoff answer,
and the list of sheets you opened.
""",
}
for k, v in BRIEFS.items():
    open(os.path.join(pack, f'brief-{k}.txt'), 'w').write(v)
print('briefs written to', pack, list(BRIEFS))
