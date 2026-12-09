# Video review panel — the standard every chapter video goes through

User direction (2026-12-09): "the video is supposed to be like the class session, the book and Packet Tracer are like
homework… I want to make sure all of the reviewers are reviewing each video as long as you think they are performing up
to standards, and if they aren't or need to be more detailed reviewers we do that."

Every video part gets all five reviewers, every time it changes meaningfully. The reviewers are subagents briefed with
the prompts below. They never edit files. Their findings are verified against the script before anything is changed.

## The reviewer pack (built per video part, in the scratchpad)

| File | What it is | Built by |
|---|---|---|
| `transcript.txt` | Every scene and beat: narration, length, the spoken words that trigger animation events, teacher marks, predicts (with answer and reveal), cards, the class-plan rows, the ready check | `transcript.mjs` |
| `stats.txt` | Minutes, words/min, cue words per minute, marks, longest beats, and the stillness scan | `transcript.mjs` |
| `desk-NN-<scene>.png`, `phone-NN-<scene>.png` | Contact sheets of real captured frames per scene (desktop 16:9, phone 4:5), each tile labelled with beat and time; the subtitle is visible in the frame | `capture11x.js` + `reviewpack.py` |
| `frames.txt` | What was being said at each captured frame | `reviewpack.py` |
| `chapter.txt` | The chapter's reading pages for this part, as plain text (for the SME and teacher) | `quizpack.mjs` |
| `quiz.txt` / `key.json` | Blind quiz: the chapter quiz items + page checks for this part's pages, without answers (the key is kept away from the reviewer) | `quizpack.mjs` |

## The five reviewers

1. **SME — Network+ instructor.** Technical accuracy of every claim, numbers and terms; consistency with the chapter
   pages; anything that would cost exam points (N10-009 wording); oversimplifications that become wrong.
2. **Master teacher — instructional design.** The teacher-voice rules (ch-1-1-lesson.js header), the class-session
   framing (the plan at the start, homework and what's next at the end, matching the chapter path), one idea at a time,
   depth (what it is → how it works → an example → a second angle → why it matters), the user's preferences (few
   interactive tasks, none for small points).
3. **Motion designer.** Contact sheets + stats against the house rules: one main thing moving, nothing before it is
   spoken, labels never covered, a purpose-built picture per scene, red only for faults, phone legibility, frame edges,
   stillness, whether teacher marks help or clutter, variety of motion.
4. **Blind beginner — comprehension test.** A 34-year-old career changer with no networking background. "Watches" the
   video (transcript + desktop sheets), then answers `quiz.txt` WITHOUT the key, tagging each answer TAUGHT (and where)
   / GUESSED / OUTSIDE KNOWLEDGE. Scored against `key.json`; every GUESSED or wrong item is a teaching gap to fix.
5. **Phone learner — hands-on.** Watches on a phone (phone sheets + transcript). Readability, subtitle pacing, what's
   too small or crowded, and whether they know exactly what homework to do next and how to start it in Packet Tracer.

## Grading the reviewers (before trusting any finding)

Each review is graded on five checks. A review that fails one is re-run (SendMessage with what was missing) or replaced
by a more detailed brief, and the brief below is updated so the next video gets the better version.

| Check | Pass when |
|---|---|
| Coverage | The required per-scene table has a line for EVERY scene (the brief lists them) |
| Specificity | At least 80% of findings name scene + beat and quote the words |
| Accuracy | Three findings spot-checked against `transcript.txt` and the frames are real (a made-up finding fails the review) |
| Actionability | Every MUST-FIX has a concrete change (new wording, a timing change, a layout change) |
| Depth for the role | SME lists how many claims it checked and flags none as "probably fine" without checking; the blind tester answers every quiz item with a source tag; the teacher scores every rule; the motion designer opens every sheet |

## Briefs

The exact briefs live in the scratchpad tool `panel-briefs.mjs` while they're being refined; the current versions are
copied below after each round (see the Phase Log entry that last changed them).
