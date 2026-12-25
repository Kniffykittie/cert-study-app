# Video build standard: how every chapter video is made

User direction (2026-12-10): "help insure that videos are being built with top quality from here on out without
spending 3 days to fix issues for 3 videos." Decisions that come with it:
- **Length follows the teaching.** One video per chapter up to about 40 minutes ("if something needs more time to explain
  thoroughly, take the time and do it"). Split into parts only beyond that.
- **Order:** chapters in sequence, 1.3 → 5.5.
- **The full five-reviewer panel reviews every video** (docs/video-review-panel.md).
- **The user does not pre-approve scripts.** Claude and its reviewer agents approve the script AND the animation plan
  before anything is built, so everyone works from one game plan.

Why the first three videos took so long: almost every problem was found after recording, when a narration change
means re-recording, re-timing cues and marks, and re-checking every frame. This process moves the expensive findings
to the plan, where a fix costs one sentence.

## The pipeline (each stage has a gate; don't start a stage until the previous gate passed)

| # | Stage | Output | Gate |
|---|---|---|---|
| 0 | **Read** the chapter pages, practice file (quiz + page checks), the chapter's labs (titles, start files, durations), its section in docs/network-plus-video-plan.md, and the "what the panel caught" lists in docs/video-review-panel.md | notes | — |
| 1 | **Plan**: docs/video-plans/<cert>-<chapter>.md (template below): goals, story, scene list with minutes, the full narration draft, and for every beat a **said → shown table** (every claim → what is on screen → its cue word) plus phone layout notes, components (reused vs new), lab hand-off | plan doc | static self-check against the build rules below |
| 2 | **Plan review** (agents, in parallel): SME, master teacher, motion designer, blind beginner (reads the script, then takes the chapter quiz blind), phone learner (the phone notes + hand-off). Each graded like the video panel | review files + fixed plan | every MUST-FIX resolved, plan marked APPROVED with the date and what changed |
| 3 | **Build** the animations and the lesson file exactly from the approved plan. New scene components go in `src/components/guide/lessonAnims/<cert>-<chapter>.js` | code | `scripts/lesson-qa/run.sh <ch> --only static` passes; build passes |
| 4 | **Pronunciation + record**: phonemize every capitalised/hyphenated word and single-letter name (CLAUDE.md, scripts/lesson-audio), add SPOKEN fixes, record with generate.py, open the upload window (one insert), upload.py | audio module | static check passes (no hash mismatches) |
| 5 | **Automated gates**: `scripts/lesson-qa/run.sh <ch> [part]` | report.txt | PASS: no new layout finding, 0 mark flags, no still stretch ≥ 6 s, no page errors |
| 6 | **Look at the frames yourself**: every scene's contact frames (desktop + phone) from the run's `cap/frames`, especially every new component | — | nothing you'd send back |
| 7 | **Full panel** on the built video (docs/video-review-panel.md: pack, five briefs, grading) | five graded reviews | all MUST-FIX fixed; NICE items fixed now if cheap and a learner would notice, else into the polish backlog in build-notes |
| 8 | **Verify** (run.sh again; static + changed scenes' frames), then notes (CLAUDE.md + build-notes), commit, merge to main | deployed video | report PASS |

A second panel round happens only when the fixes changed structure (a scene rebuilt, narration re-recorded across
several beats); it covers the changed scenes with the motion designer and phone learner.

## The plan doc template (docs/video-plans/<cert>-<chapter>.md)

```
# <chapter> <title> — video plan            Status: DRAFT | IN REVIEW | APPROVED <date>
## Goals        the official leaf bullets this video must make understood; what the quiz asks; what the labs need
## Length       estimated minutes (≈ words ÷ 150 + pins), one video or parts and why
## Story        cold open (the problem), the running Brightwater thread, the payoff that answers the cold open
## Scenes       table: id · title · minutes · page (section id) · hero animation (component, reused/new) · labs/pins
## Scene <id>   for each scene:
   Beats        numbered; the narration exactly as it will be recorded
   Said → shown | beat | spoken claim / term / number | what is on screen | cue word | phone difference |
   Motion       what moves in each beat (one main thing at a time); longest stretch with nothing new (must be < 6 s)
   Phone        layout notes for 540×675 (what moves, what is dropped, label sizes ≥ 19 units)
## Class plan   the plan rows (spoken) and the homework rows (pages, labs with number/name/start file/duration, quiz)
## Predicts     at most ~3 per video, each answered aloud in the next line (pauses are off by default)
## Ready check  3–5 questions with rewatch scene ids
## Review log   each reviewer's verdict, what changed, APPROVED by whom
```

## Build rules (checklist for the plan AND the build)

**Teaching**
- Every major idea: what it is → how it works step by step → a worked Brightwater example → a second example or angle →
  why it matters (job + exam). Depth over speed; take the minutes it needs.
- Teacher voice (ch-1-1-lesson.js header): first person, names the part people mix up and the wrong instinct first,
  says what to memorize (with an aid) and what can wait, checks in before big steps, about three spoken guesses per
  video answered in the next line. No pauses or clicks for small points.
- Class framing: chapter map at the start (`part-map`), the `class-plan` intro, `class-plan` homework at the end with
  every lab's number, name, start file and time, and what's next.
- Facts match the chapter pages and the labs exactly (port numbers, addresses, file names, page numbers). Story rule:
  Brightwater's addresses and devices are the ones the labs use.

**Said → shown** (the biggest source of round-2 findings)
- Everything the narration says is drawn: every number, term, step, comparison and "watch this". A claim with no
  picture is a plan bug.
- Nothing appears before its word (cue on the word that names it); nothing named stays invisible.
- A promised payoff ("the one question", "here's the answer") is shown on screen, not just spoken.
- When an animation shows a sequence, it starts early enough to finish inside its beat (a packet that starts on the
  last word never arrives).

**Motion**
- One main thing moving at a time; the set (map, stack, table) is drawn from the scene's first frame.
- No stretch of 6 s or more with nothing changing. Plan real motion for every sentence (a row typing in, a packet
  moving, a value changing); teacher marks are the exception, not the filler.
- Red means a fault only; amber = "this changes"; layer colours mean layers only.
- Transitions dissolve; never an empty frame while the narrator gets to the next picture.

**Phone (540×675) — design it first, not last**
- Every label ≥ 19 SVG units, full text colour for anything you must read (no faint grey for content).
- No empty half-screens: plan/homework/recap scenes fill the frame or centre their content.
- Nothing runs off the edge (long file names, notes): shorten the phone text or wrap it to two lines.
- Text never sits on a box border or another label; small "was …" style notes go inside their cell.

**Marks**
- At most 3 on screen; never on a list that already animates in, never on a dimmed object; notes only in empty space;
  `p: null` when the phone layout has no room. The static check enforces the count; the mark audit checks placement.

**Cues and timing**
- Cue keys are scene-scoped: a new key per beat (the static check fails duplicates).
- Sound effects point at cue keys, not words (`sfx: [['pop', 'today']]`).
- Every predict's answer is spoken (the static check lists them).

**Homework hand-off**
- Lab rows say the lab's time and the file it opens; lab and page cards have a visible "Open Lab N ▸" / "Read this
  page ▸" button; narration points to the lab when its idea is taught ("you'll watch this in Lab five").

## Tools (all in the repo)

| What | Command |
|---|---|
| Every automated check for one video | `scripts/lesson-qa/run.sh <chapter> [part] [--no-build] [--only static\|capture\|marks\|still]` → `/tmp/lesson-qa/<tag>/report.txt` |
| Static checks for every recorded lesson | `node --import ./scripts/lesson-qa/register.mjs scripts/lesson-qa/static.mjs` |
| Accept the current layout findings after checking each frame by eye | `run.sh … --accept` (writes `scripts/lesson-qa/baselines/<tag>.json`; commit it) |
| Record / upload narration | scripts/lesson-audio (generate.py, upload.py; open the gated upload window first) |
| Review panel briefs | `scripts/lesson-review/panel_briefs.py` |
| Check a plan before review (cue words, late cues, long beats, phone subtitles) | `node --no-warnings --import ./scripts/lesson-qa/register.mjs scripts/lesson-build/plan/check.mjs <plan.md>` |
| Generate a lesson file from an approved plan, then prove it matches | `scripts/lesson-build/plan/gen.mjs`, then `plan/saydiff.mjs` (usage in each header) |
| Brief for scene builders (every chapter; add a short chapter sheet) | `scripts/lesson-build/BUILDER_BRIEF.md` |
| Preview scenes while building: frames at every cue, lint, contact sheets, no server (~10 s) | `… scripts/lesson-build/preview.mjs <chapter> <part> <scene,scene> <outdir>` |
| Text still typing when its beat ends, or NaN coordinates (~10 s a chapter; also part of run.sh) | `… scripts/lesson-build/cuts.mjs <chapter> [part]` |
| Prove a shared change left every shipped frame alone (~30 s) | `… scripts/lesson-build/regress.mjs snapshot before.json`, change, `snapshot after.json`, `compare` |

Gotchas the tools now handle: the server process is `next-server` (the old `pkill -f "next start"` left a stale server
serving a mix of builds); chapter ids may be written `1.3` or `1-3`.
