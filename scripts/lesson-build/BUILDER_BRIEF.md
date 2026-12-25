# Scene builder brief (every chapter)

You build one scene file (`src/components/guide/lessonAnims/np-<ch><letter>.js`) of a narrated "class session" video. Other
builders work beside you, one file each. The lead gives you a short chapter sheet: your scenes, the recorded lengths, the
shared drawings' report, and any decisions. All commands run from the repo root; `N` stands for
`node --no-warnings --import ./scripts/lesson-qa/register.mjs`.

## The contract
- **The approved plan is the spec** (`docs/video-plans/…`). Each beat has the SAY, a said → shown table (cue, what is said,
  desktop, phone) and Set / Motion / Phone notes. Build each row as written.
- **Narration is recorded.** Never change a `say`. You may add or rename a cue KEY in your own scenes' beats (small targeted
  edits; re-read the lesson file first, others edit it too). A cue word must be spoken in its beat; keys are unique in a scene.
- **Shared drawings are frozen**: the chapter's `np-<ch>.js`, teach.js, LessonAnims.js and every earlier chapter's file. If one
  can't do what your scene needs, build it locally or ask the lead.
- Reuse `KIT` (exported by LessonAnims.js) and earlier chapters' exported pieces where the plan says so. Structure: one component
  per scene, registered with `registerAnims({ 'anim-name': Comp })`; `A.p(cue, dur, delay, ease)`, `A.on`, `A.since`; `P` = phone.

## What a good beat looks like
- The set is drawn from the scene's first frame. Nothing appears before it is said; every claim that is said is shown.
- One main thing moves at a time. Nothing stays still for 6 s.
- What has been dealt with leaves or dims before the next picture needs its space.
- Text or motion cued on a beat's last words never finishes: draw it whole, or start it on an earlier word.
- The picture must tell the truth at every moment: which device is dark, which link still works, which way things flow. When a
  line was reworded late, check every label in that beat, not only the cues.

## House rules
- CSS variables only. Phone text ≥ 19 units; never shrink text to fit: move it, break it, or shorten the label.
- About 24 units clear of the frame's edges. No label over another label or a device, no line through text, no text on a border.
- Red only for a real fault; amber = change or what-if; neutral ✕ = blocked or ruled out.
- `A.since(key)` is ±Infinity for a cue in another beat: guard it with `Number.isFinite`. A loop over time must also stop at the
  current time, or it hangs the browser. React keys unique. Shapes inside a `data-obj` group stay inside the frame.

## Tools
- `N scripts/lesson-build/preview.mjs <chapter> <part> <scene,scene | all> <outdir> [beat:seconds,…]` (~10 s): frames after every cue
  on desktop and phone, a lint report, and contact sheets. **LOOK at the sheets**, then at single frames where anything is close.
- `N scripts/lesson-build/cuts.mjs <chapter> <part>`: text still typing when its beat ends, and broken coordinates.
- `N scripts/lesson-qa/static.mjs network-plus <chapter>` → 0 fail. `npx eslint <your file>` → clean.
- Work one scene at a time: build it, preview it, look, fix, move on. Don't build all of them and look at the end.
- Don't run run.sh or `next build`, don't commit, don't stop programs you didn't start.

## Report (under 400 words)
Scenes built; each deviation from the plan and why; lesson-data edits; remaining lint flags with the reason; anything another
builder or the lead must know.
