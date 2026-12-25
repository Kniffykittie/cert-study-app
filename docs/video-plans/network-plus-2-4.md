# Network+ 2.4 Physical Installations — Part 1 "The closets: cables, racks, and air" — video plan

Status: DRAFT v1 (2026-12-25)

Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-2-3.md (the newest two-part plan: format, depth,
shared sections) and docs/video-plans/network-plus-2-3b.md (the sibling pattern). Every lesson in docs/video-review-panel.md,
through "Chapter 2.3 (Phase 230)", is applied up front ("Lessons applied").

Chapter 2.4 is **two videos**: Part 1 "The closets: cables, racks, and air" (this file, pages 1–6: physical-basics, mdf-idf, racks,
airflow, cabling, lockable) and Part 2 "Power, climate, and fire" (docs/video-plans/network-plus-2-4b.md, written at the same time by a
second planner: pages 7–11: ups, power, environment, fire, compare). **This file owns the sections both parts share** and puts them
first: the chapter map (`CHAPTER_2_4_MAP`), the learning path (`PATHS['network-plus']['2.4']`), both parts' class-plan rows,
`LAB_DESC_2_4`, the conventions, the shared drawings in np-2-4.js (one props spec each, Part 2's extension points marked [P2]), the
chapter's pronunciation watch-list, and the one list of chapter / lab conflicts.

---

## Shared sections for both parts (Part 2 references these)

### Page split (decided by the brief; checked here)
| Part | Pages (page number · section id) | Words (counted by script, scratchpad l24/p1-words.mjs) | Reading time (share of the chapter's 85 min) |
|---|---|---|---|
| 1 "The closets: cables, racks, and air" | 1 physical-basics · 2 mdf-idf · 3 racks · 4 airflow · 5 cabling · 6 lockable | 418 + 613 + 498 + 559 + 535 + 343 = **2,966** | 2,966 / 6,038 × 85 ≈ **42 min** (spoken "about forty minutes") |
| 2 "Power, climate, and fire" | 7 ups · 8 power · 9 environment · 10 fire · 11 compare | 723 + 756 + 439 + 566 + 588 = **3,072** | 3,072 / 6,038 × 85 ≈ **43 min** |

**Why this split:** it is the chapter's own order (the room, then what keeps it running) and the labs' order. **Lab 35 needs only
pages 1, 2 and 5** (MDF and IDF, horizontal vs backbone vs patch cord, the 90 m limit, panel labels), so it is Part 1's homework with
nothing borrowed from Part 2 (checked step by step, "Goals"). **Lab 36** needs pages 7–8 plus Part 1's rack sizing (its step 2) and
port-side airflow (its step 5), and **Lab 37** needs pages 9–10 plus Part 1's locks (its console password), so both are Part 2's
homework and Part 2 recalls those three ideas.

### The chapter map (`CHAPTER_2_4_MAP`, exported from ch-2-4-lesson.js, imported by ch-2-4b-lesson.js)
```
export const CHAPTER_2_4_MAP = {
  chapter: 'Chapter 2.4 · Physical installations',
  parts: [
    { title: 'The closets: cables, racks, and air', short: 'The closets', minutes: <recorded>,
      items: ['From desk to core', 'MDF and IDF', 'Racks', 'Airflow', 'Patch and fiber panels', 'Locks'] },
    { title: 'Power, climate, and fire', short: 'Power, climate, and fire', minutes: <recorded>,
      items: ['UPS', 'Power: PDUs, amps, volts', 'Temperature and humidity', 'Fire', 'Planning a closet'] },
  ],
}
```
- Item order = teaching order = page order in both parts.
- Lengths (script): Part 1's card is 70 + 28 + 18 + 6 × 36 = **332 ≤ 372** on desktop; its title is 35 characters, exactly teach.js's
  wrap limit for a 428-wide card (one line, as 2.3's 35-character title shipped). Phone: two title lines, items at y 248 + 34 n, the last at
  418 < 484.
- Same map mechanics as 2.1–2.3: `here`, `minutesCue`, `previewCue`, `itemCues`, `peekCues` + `peekItemCues` + `peekEndCue`; closing
  `doneCues`, `moveCue`, `nextItemCues`. Part 2's map puts recap chips on Part 1's card ('90 m + 10 m', '1U = 1.75 in', 'cold side in':
  its choice, adopted).

### The learning path (lessons.js `PATHS['network-plus']['2.4']`; the same block in both files)
```
'2.4': [
  { kind: 'video', part: 1 },
  { kind: 'pages', from: 1, to: 6 },
  { kind: 'labs', ids: ['ch2-4-two-closets'] },
  { kind: 'video', part: 2 },
  { kind: 'pages', from: 7, to: 11 },
  { kind: 'labs', ids: ['ch2-4-power-and-air', 'ch2-4-healthy-closets'] },
  { kind: 'quiz' },
],
```
`classPlan()` turns it into the same eight rows as 2.1–2.3. lessons.js gains `'2.4': [{ ...LESSON_NP_2_4, audio: AUDIO_NP_2_4 }, {
...LESSON_NP_2_4B, audio: AUDIO_NP_2_4B }]` in `LESSONS` (no legacy 2.4 lesson exists).

**The labs (network-plus-guide.js lines 5545–5940; all three titles are short enough for the rows, so no `labLabel`):**
| Row | Lab | Time | Opens | Saves | Who opens the save |
|---|---|---|---|---|---|
| Part 1 homework | **Lab 35 "Two Closets and a Backbone"** (`ch2-4-two-closets`) | 50 min | **brightwater-2-3-secure.pkt** (Lab 34's save) | brightwater-2-4-closets.pkt | Lab 36 |
| Part 2 homework | **Lab 36 "Power, Air, and the Rack"** (`ch2-4-power-and-air`) | 45 min | brightwater-2-4-closets.pkt | brightwater-2-4-power.pkt | Lab 37 |
| Part 2 homework | **Lab 37 "Keeping the Closets Healthy"** (`ch2-4-healthy-closets`) | 45 min | brightwater-2-4-power.pkt | brightwater-2-4-healthy.pkt | Lab 38 (chapter 3.1) |

`LAB_DESC_2_4` (exported from ch-2-4-lesson.js; ≤ 30 characters): { 'ch2-4-two-closets': 'Two closets, one backbone' (25),
'ch2-4-power-and-air': 'Rack, amps, UPS, airflow' (24), 'ch2-4-healthy-closets': 'Logs, fire plan, locks' (22) }.
`next`: Part 1 → "Next class: video part 2" (phone: "Power, climate, and fire"); Part 2 → "Next class: chapter 3.1".

### The class-plan rows of both parts
**Intro (`class-plan` intro):** all eight rows as full rows, `previewRows: true`. **Part 1** heights = 2.3 Part 1's as built: `{ d: [44, 44, 72,
44, 44, 50, 50, 44], p: [58, 58, 76, 58, 58, 76, 76, 56] }` (desktop 392 ≤ 396, phone 516 ≤ 522). **Part 2** heights = 2.3 Part 2's as
built (`d: [38, 38, 38, 49.5, 66, 58, 58, 49.5]`, `p: [48, 48, 62, 58, 80, 80, 80, 64]`), `doneO: 0.8`.
- **Part 1** (scene `plan`): today = row 1, its block = rows 1–3; Lab 35's row "~50 min · Two closets, one backbone" / "opens
  brightwater-2-3-secure.pkt" (spoken: "the file you saved at the end of Lab thirty-four, the one with the staff logins and the guest network").
- **Part 2** (its file): today = row 4, rows 1–3 done; Labs 36 and 37 with both lines.

**Homework (`class-plan` homework):** **Part 1:** "Read pages 1–6" → Lab 35 → "Next class: video part 2"; "About 1½ hours · 2 evenings"
(42 + 50 = 92 min). **Part 2** (its file): "Read pages 7–11" → Lab 36 → Lab 37 → quiz → "Next class: chapter 3.1"; three evenings, each
reading on the evening of the lab that uses it.

### Conventions used in every scene (both parts; 2.3's, unchanged except where marked)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second. Every cue is
  one word as `normWord` sees it («thirty-five» = "thirtyfive", «servers'» = "servers", «one-ten» = "oneten"). **The key is the
  normalized word + the beat number** (+ `k<n>` for «word#n») unless written «word→key»; keys are scene-scoped. Checked by script
  (l24/p1-check.mjs).
- Each beat's table is its said → shown table: cue, what is said, desktop, phone ("=" = the same, scaled to the phone geometry the
  scene gives).
- **(new) "whole"** in a row = the object appears complete in ≤ 0.35 s, no typing and no travel. Every cue with four or fewer spoken words
  left in its beat (≈ 1.5 s) is marked whole, or is a glow / pulse / tick (script).
- Numbers on screen are digits; numbers in SAY are words. A count shown and a count spoken use the same unit: U with U, meters with
  meters. Where the chapter gives both units, the metric figure is said first for lengths of cable; rack sizes are said in inches first,
  because the exam asks them that way.
- **Color rule:** red ONLY for a real fault the narration names (the broken backbone, the overheated switch that shuts down or runs hot,
  Part 2's outage). **Amber** = a trap, a what-if, "this changes" (a run past 90 m, recirculated air, a tangle, a crack). **Neutral ✕** = ruled out
  by design (the wrong offers). ✓ = `--success`.
- **(new) Air is told apart by SHAPE and LABEL, never by hue:** cool air = straight chevrons "›››", hot air = wavy chevrons "≈›". The
  chapter's own diagram tints the aisles blue and red; the video does not, because red means a fault here.
- **(new) Sides:** in every side view the cold aisle is at the LEFT and the hot aisle at the RIGHT, exactly as in the chapter's
  `airflow-check`, so the learner can move from the video to the tool without re-mapping.
- **(new) U positions** are numbered from the bottom, U1 lowest.
- Never scale text. Labels ≥ 20 desktop / ≥ 19 phone units, full text color for anything to be read; text on a drawing sits on an opaque
  `--surface` pill.
- A new full-frame drawing takes the stage only after the old one is at 0. Every scene's Set says what carries over; a beat that reuses a
  lane names what leaves.
- "Glows" / "pulses" = a ≥ 0.4 s soft fill behind the object plus a 2–4% halo pop, or a ring.
- **Top lane:** desktop y 30–62: the order sheet's tracker is end-anchored at (920, 46) from x ≈ 640; scene chips and the dock chip are
  start-anchored at (40, 46) and end before x 480. Phone: the tracker's six dots centred in y 30–62; its pill shows in the lane for 2.5 s after a
  ring or tick (`pPill: 'lane'`); a scene chip fades the dots while it is there.
- **Lower lane:** desktop y 440–516, phone y 500–640. LabStrip band: desktop y 452–516, phone y 576–646; each beat that shows a strip says
  what leaves.
- Exam pins are narrated BeatCards (`pin: { type: 'exam' }`, `say` starts "On the exam:"). Sound effects point at cue keys: `pop` cards and
  chips, `tick` list steps, `click` a clamp or plug, `chime` payoffs only (limit b5, sizing b5, ports b5, final b1), `buzz` a real failure only.
- No teacher marks are planned. No drawing is to scale unless a beat says so; the Building carries a small "not to scale" tag from open b1.

### Spoken-number and vocabulary conventions (both parts)
- "one hundred twenty meters", "ninety meters", "one hundred meters", "sixty meters"; "one point seven five inches", "about forty-four
  millimeters", "seventy-three and a half inches", "one point nine meters"; "seventy or eighty centimeters".
- Rack units are said "seven U", "twelve U", "forty-two U"; the word "U" always shares a phrase with its number.
- "Cat 6a" (on screen "Cat 6a", as chapter 1.5's video); "RJ45", "LC", "SC", "MPO", "SFP"; "one-ten contacts" (on screen "110").
- Closets: "IDF-2" (spoken "I D F two"), the switch in it "IDF2SW", the PC "Floor2PC".
- **Part 1 defines (Part 2 uses without re-teaching):** patch cord, horizontal cabling, backbone, structured cabling, MDF, IDF, demarc, the
  90 + 10 m budget, riser, rack unit, 2-post / 4-post / cabinet / wall-mount, the five sizing steps, hot and cold aisle, blanking panel, port-side
  intake and exhaust, patch panel, 110 contacts, fiber distribution panel, splice tray, bend radius, perforated doors, password recovery.
- **Part 1 names but does not teach:** UPS ("the battery backup you'll meet next class", rack b1). It never says PDU, amps, volts (except
  "zero-volt" for electrical ground), BTU, humidity or sprinkler outside the map, the plan and the closing map.
- US spelling on screen and in SAY: fiber, color, meter, center, labeled, organized (the chapter's pages use British spellings, alignment 8).

### Chapter pronunciation watch-list (shared; phonemize every entry IN CONTEXT before recording)
Existing SPOKEN fixes stay (VLAN → "vee-lan", UPS and PDU need checking in context). Add a fix only where the reading is wrong.
- **Acronyms:** **MDF** → "M D F"; **IDF** → "I D F"; **IDFs** → "I D F's"; **IDF-2** → "I D F two" (check the hyphen isn't "dash"); **UPS** → "U P S" (must
  not read "ups"); **UPSs** (avoid in SAY); **FDP** (on screen only); **SFP** → "S F P"; **MPO** → "M P O"; **LC / SC** → "L C", "S C"; **RJ45** → "R J forty-five";
  **DHCP**, **VLAN ten**, **PC / PCs** (existing). Part 2's: **PDU** → "P D U", **PoE** (existing), **BTU / BTUs** → "B T U", **VA** → "V A", **AC / DC**,
  **EPO** → "E P O", **ESD** → "E S D", **RH**, **FM-200** → "F M two hundred", **FK-5-1-12**, **CO₂** → "C O two", **ASHRAE** → "ash-ray", **PSU**.
- **"U" as a unit:** "one U", "seven U", "forty-two U", "a capital U" (must be the letter, never "you" run into the next word; check "One U
  is one point seven five inches" and "twelve U wall cabinet").
- **A bare letter A:** "panel A" (panel b4: "That's floor two, panel A, port seven") → the existing "eh" fix; "two A, zero seven" → SPOKEN
  "two eh, zero seven"; "Cat 6a" → "cat six A" with the same check. Part 2's "the A feed", "A and B feeds".
- **Names:** **CoreSW** → "core switch" (2.2's fix), **AuthServer** → "auth server", **IDF2SW** → "I D F two switch", **Floor2PC** → "floor two P C",
  **WLC1** (Part 2) → "W L C one", **Brightwater**, **Dana**.
- **Words:** "demarc" (DEE-mark), "demarcation", "distribution", "one-ten", "punch-down", "pigtail", "fusion splicing", "cassette", "transceiver",
  "perforated", "two-post" / "four-post", "wall-mount", "zero-volt", "color-code", "multimode" / "single-mode", "structured cabling".
- **File names** (homework): "brightwater two dash three dash secure", "brightwater two dash four dash closets".
- Read as a pair: "live" in "Where should the second floor's switch live?" (the verb: existing "livs" fix is for "lives"; check "live" =
  "liv"); "use" (existing "yooz"); "tear" / "wind" are avoided.

### Shared drawings — np-2-4.js (both parts; one spec each, Part 2's extension points marked [P2])
`src/components/guide/lessonAnims/np-2-4.js`. Each is linted ALONE first (desktop + phone, every state, the longest text either part gives
it) and its props frozen before any scene file is built. Reused as they are: np-1-5 **LinkPath**, **CableEnd**, **Plug** (`rj45`, `lc`, `mpo`),
**Optic**; np-2-2 **WallJack**; np-1-6 **StoryGlyph** (`padlock`, `padlock-open`, `keycard`, `camera`, `envelope`, `building`, `house`, `battery`, `power`,
`stopwatch`, `magnifier`, `gear`), **Dev**, **Lt**; np-1-2 **Glyph** (`fan`, `twist`, `fiber`, `rack`, `motor`, `wifi`); np-2-3e **Pill**, **TLine**, **Glow**,
**TypedLines**, **PersonGlyph**; np-1-4 **LabStrip**; np-1-8 **FeatureTracker** (with 2.3's `noun` and `teaching`); np-2-3a **DecisionsCard** (its
`slots`, `rows`, `box`, `pitch`, `aidX` props already allow another card's text); KIT.

**1 · Building** (NEW, + `buildingGeo(P)`; Part 1 open, rooms, limit, backbone, final; [P2] any scene that shows where the MDF and IDF-2 are).
Headquarters cut open: two floors with ceiling bands, slab, ground line, riser shaft; "not to scale".
Props: `P, t, reduced, o, dim`; `floors { f2, f1: { o, hi, tag, tagO } }`; `rooms { o: [8], hi: [8], labels: { i: text }, jacks: [8] }` (each room =
a box with an np-2-2 WallJack at its lower wall); `idf { o, p, hi, ghost, label, gear: [panel, switch, fiber panel 0..1], lights }`; `mdf { o, hi, label,
full, fullP, gearO }`; `slots { demarc, core, controller, firewall, auth, fdp: { o, hi, labelO } }`; `line { o, p, state }` (the provider's line);
`routes [{ id, pts | 'long' | 'bb', p (0..1 drawn from its start), o, warnFrom (0..1: amber past that fraction), dash, struck, flow, dir }]`; `runs [8 × { p, o,
hi, dot }]` (closet → jack i along the band); `bb { o, p, thick, pulse, broken (red ✕), spare }`; `ghost { copper: 0..1, noise, crawl }` (an amber copper line
beside the backbone); `ntsO`; `children`. **[P2]** `dark { mdf, idf }` (0..1: that room's gear goes dark), `sensor { room, o }`, `tint` none.
Geometry v1, **desktop:** building x 60–840, roof y 92; floor 2 y 92–252 (ceiling band 92–124, cable lane y 108), slab 252–264, floor 1 y
264–424 (band 264–296, cable lane y 280), ground y 424. Rooms 214–217: x 64–368 (4 × 76, centres 102 / 178 / 254 / 330); riser shaft x 372–396 (centre
384); **IDF-2 x 402–498** (centre 450, y 128–248, label y 150, three gear bars y 176 / 200 / 224, 72 wide); rooms 218–221: x 504–836 (4 × 83,
centres 545 / 628 / 711 / 794). Jacks y 214, room numbers y 160 (only 214 and 218 are ever printed). The closet is mid-floor: 348 units to the
left end, 344 to the right. **MDF box x 76–620, y 300–416**: label (92, 322) start, full name (148, 322) start; slots at y 366, labels y 408: demarc 112, CoreSW
212, controller 322, firewall 426, AuthServer 535; fiber panel box x 572–616, y 312–336, its label OUTSIDE the room at (632, 330) start.
Provider line x 28 → 96, y 366. `long` route: (212, 300) → (212, 280) → (384, 280) → (384, 108) → (794, 108) → (794, 203). Backbone `bb`: (402, 236) → (384,
236) → (384, 280) → (594, 280) → (594, 312). Floor tags (850, 178) / (850, 350) start. **Phone:** x 24–516; floor 2 y 100–300 (band 100–128, lane y
114), slab 300–312, floor 1 y 312–492 (band 312–342, lane y 327), ground 492. Rooms left x 28–200 (4 × 43, centres 49 / 92 / 135 / 178), riser x 204–220,
IDF-2 x 226–318 (y 134–296, label y 158), rooms right x 322–512 (4 × 47, centres 346 / 393 / 440 / 488); jacks y 250, numbers y 168. MDF box x
32–508, y 346–488: label (44, 372), full name (96, 372); icons y 422 at x 66 / 148 / 236 / 322 / 400; labels in TWO lanes: y 454 demarc, controller,
AuthServer; y 478 CoreSW, firewall; fiber panel box x 462–506, y 360–384, no label. Floor tags (28, 92) and (28, 512).

**2 · RackElevation** (NEW, + `rackGeo({ x, y1, w, u })`; Part 1 rack, sizing, fpanel b8, locks; [P2] mdf-rack). A rack seen from the front, U
by U, U1 at the bottom. Props: `P, x, w, y1 (the bottom), u (units per U), n (U slots drawn), o, frameO`; `kind: 'rails' | 'cabinet'`, `cabinetP` (top and
sides close round the rails, 0..1); `numbers { o, only: [U…] }` (end-anchored 12 left of the frame); `items [{ at (lowest U), h (U), kind, text, p (slides in
from the right), o, hi, dim, ghost, warn }]`, kinds `patch` (24 small jacks), `manager` (a bar with five rings), `switch` (ports + lights), `fpanel` (LC
pairs), `ups` (a battery mark), `server`, `blank`, and **[P2]** `wlc`, `core`; `holes, bolts` (0..1); `tops [{ u, text, o, dashed, x }]` (a cabinet-height
line with its tag right of the frame); `bracket { from, to, text, o }`; `sway` (degrees); **[P2] `labels: 0`** (names off the bars, for a small `u`; Part 2's
request, adopted), **[P2] `hatch { from, to, p }`** (the growth slots). In-bar text at 19–20 needs u ≥ 26. Used at: desktop rack x 300–660, y1 436, u 56, n 6;
sizing x 90–410, y1 440, u 27, n 12; 42U x 130–270, y1 440, u 8.33. Phone: 60–480, y1 460, u 60; sizing 62–326, y1 560, u 37; 42U 60–220, y1 478, u 9.
Part 2's: x 80–300, y1 480, u 17, n 24 / phone x 40–230, y1 522, u 18.

**3 · RackSide** (NEW; Part 1 aisles b0–b1, b4, ports; [P2] temp-intake). One rack cut from the side: front (cold) left, back (hot) right.
Props: `P, t, reduced, o, y0, y1` (**[P2] height override, adopted**; default 100–430 desktop / 100–470 phone); `zones { cold, hot: { text, o, hi, y } }`
(texts free: Part 2 passes "cold side" / "hot side"); `slots [{ id, kind: 'server' | 'switch' | 'blank' | 'empty', ports: 'left' | 'right', text, o, p, hi, dark,
warn, portsO, fansO, turn (0..1: squash to a line and open mirrored) }]`; `solo` (0..1: the switch large in the middle, 100 tall); `air { in, out: 0..1,
rev (0..1, the switch's own flow reversed), curl (hot air over the top to the front), gap (hot air through the empty slot), stop }`; `thermo { slot, k (0..1),
red }`; `cord`; `children`. Desktop: cold zone x 60–330, rack x 340–620 (slots x 350–610), hot zone x 630–900; phone 24–150 / 156–384 (166–374) /
390–516. Zone texts at the bottom of each zone (y 460 / 500).

**4 · AisleView** (NEW; Part 1 aisles b2–b3; [P2] optional). The room from above. Desktop columns: hot 60–220 · rack row 224–344 · cold 348–612 · rack
row 616–736 · hot 740–900, y 110–410, four racks per row; the AC box x 420–540, y 432–464; the hot return runs along the outer edges and under the
rows to it. Phone: 24–110 · 116–200 · 206–334 · 340–424 · 430–516, y 100–470, AC x 200–340, y 490–530; aisle names on two lines ("hot" / "aisle").
Props: `P, t, reduced, o, rowsO, marks (front / back), names { cold, hot }, ac, air { cold, hot, back }, hi`.

**5 · Small shared pieces:** `AirStream({ pts, wavy, o, p, t, reduced })` (moving chevrons; must stop at the current time and accept Infinity-safe
`t`), `Thermo({ x, y, k, red, s })`, `OrderSheet` (DecisionsCard with `slots: ORDER_SLOTS = ['Where it goes', 'The backbone', 'The rack', 'The airflow',
'The panels', 'The lock']`) and `OrderTracker` (FeatureTracker `n: 6`, the same slots, `noun: 'lines'`, `teaching`, `pLayout: 'dots'`, `pPill: 'lane'`).
Part 2 keeps its own drawings (PowerChain and the rest) in its own files; nothing here depends on them.

### Scenes → files (both parts)
np-2-4.js (shared, first) · **np-2-4a.js**: open, path, rooms, limit, backbone, post · **np-2-4b.js**: rack, types, sizing, aisles, ports ·
**np-2-4c.js**: panel, fpanel, locks, final · Part 2: np-2-4d.js, np-2-4e.js (and f if it needs one). title, map, plan, next, homework are teach.js scenes.

---
## Chapter and lab alignment (both parts; the ONE list)
Problems found where the chapter pages, the glossary, the labs and the videos disagree. **Nothing here is applied by this plan.** Part 2 adds
its own items after these.
1. **What is panel port 2A-07?** Page 5 (ch-2-4.js line 155) and the glossary (`patch-panel`, line 1767; another example at line 1851) say 2A-07 "goes to
   room 214, jack 1". Lab 35 step 6 (network-plus-guide.js lines 5681–5684) maps ports 1–16 to the eight rooms, two each, with "2A-01 → room 214
   jack 1", and CLOSETS_TOPOLOGY (line 302), Lab 38 (line 6048) and Lab 75 (lines 10935–10943) all say 2A-01. Filled in order, 2A-07 is room
   217 jack 1. **SHOULD fix** (the page and the two glossary examples → 2A-01). The video uses 2A-07 only to take a label apart
   ("floor two, panel A, port seven") and never says which room it goes to; room 214 is drawn on port 1 and room 218 on port 9.
2. **How long is the backbone?** Page 2 (line 58) and Lab 35's briefing say the farthest ROOM is about 120 m from the ground-floor room, and
   that every second-floor jack is under 60 m from IDF-2. So the backbone itself is somewhere above 60 m and need not reach 100. But
   Lab 35 step 2's checkpoint (line 5603) says of the CoreSW–IDF2SW link "About 120 m of route is past copper's 100 m limit", and page 2
   (line 62) "Multimode would reach 120 m". **SHOULD fix** (e.g. "Runs between closets can pass copper's 100 m limit, and this one carries every
   user on the floor"). The video never gives the backbone a length: "runs between closets are often longer than copper's one hundred
   meters" (the chapter's general sentence).
3. **The MDF's contents.** Page 2 (line 60) puts the firewall and the demarc in the MDF; the headquarters file has no router, firewall or provider
   line until Lab 42 (EdgeR). The video follows the page (it teaches what an MDF holds) and calls the firewall "the firewall", with no name.
   No edit needed.
4. **The glossary's `mdf` example** (line 1743) says "The main clinic's ground-floor network room holds the demarc, CoreSW…". CoreSW is at
   **headquarters**; the main clinic has SW1 and R1. **SHOULD fix:** "Headquarters' ground-floor network room…".
5. **"All the electricity a switch or server uses ends up as heat in the room"** (page 4, line 126). True of what the switch uses itself; PoE power
   passes through it and becomes heat at the phone or AP. The video says "Every watt that a switch or a server uses ends up as heat". Part 2
   should keep that in mind if it turns IDF-2's 420 W (PoE included) into BTU/h. OPTIONAL edit.
6. **Where IDF-2 is.** Page 2 calls it "a small closet in the middle of the second floor"; page 6 (line 193) and Lab 37 put it in a storeroom shared
   with cleaning supplies. The two fit together if the storeroom is mid-floor; the video says "a closet in the middle of the floor" (limit b5) and
   later "the only space for it upstairs is a storeroom" (locks b5). No edit needed.
7. **The series plan** (docs/network-plus-video-plan.md, "### 2.4") sets the cold open at the North clinic. The chapter and the labs use headquarters, so
   the video does too (the brief's decision).
8. **Spelling:** the chapter's pages mix British forms (organised, labelled, metre, centre, colour) with US ones (fiber); the video uses US spelling only.
9. **Growth arithmetic.** Page 3 adds "about 50%" as +3U → 10U; CHECK racks 1's explanation says "about 10.5U". Both lead to 12U. The video
   shows 7 ÷ 2 ≈ 3.5, then three real devices = 3U, then 10U, so either wording reads as the same plan.

## Goals (Part 1)
- Objective 2.4 ("Explain important factors of physical installations.") has **14 official leaf bullets**. Part 1 teaches **7** in full:
  | Leaf bullet (official wording) | Page(s) | Where this video teaches it |
  |---|---|---|
  | Intermediate distribution frame (IDF) | mdf-idf | rooms b4–b5, limit b4–b6, post b0–b3, backbone b6 (pin) |
  | Main distribution frame (MDF) | mdf-idf | rooms b0–b3, b5, post b0, backbone b6 (pin) |
  | Rack size | racks | rack b0–b3, types b0–b4, sizing b0–b7 |
  | Port-side exhaust/intake | airflow | ports b0–b8 (aisles b0–b4 first) |
  | Patch panel | cabling | path b2, panel b0–b5, fpanel b7–b8 |
  | Fiber distribution panel | cabling | path b3, fpanel b0–b7 |
  | Lockable | lockable, racks | types b1–b2, locks b0–b7 |
  Part 2 owns the other seven (UPS, PDU, Power load, Voltage, Humidity, Fire suppression, Temperature); "Temperature" starts here (aisles b0–b1).
- Supporting topics: structured cabling (path), horizontal vs backbone and the demarc (path b1–b3, rooms b1–b2, limit, backbone), heat load and
  cooling (aisles; Part 2 does the arithmetic).
- **What must be understood** (each = what → how, step by step → Brightwater → a second angle → why):
  - structured cabling: the path part by part; permanent parts vs cords; a room move; why every later topic hangs on it;
  - MDF vs IDF by what the room HOLDS, not its size or lock; the demarc as the line between "their fault" and "yours";
  - the 90 + 10 m budget: both numbers, which question wants which, cable route vs floor plan, the 120 m room, why better cable and longer cords
    don't help, a closet mid-floor, taller buildings;
  - three reasons the backbone is usually fiber (distance, speed, electricity incl. ground levels), pairs, the spare, single-mode, jacket ratings;
  - a rack's two numbers (19 inches wide, U tall), 42U ≠ 42 inches (73.5), four rack kinds with the reason each fails, depth, the five sizing
    steps done in full for IDF-2;
  - heat, breathing the same air twice, aisles, blanking panels; then "which aisle do the ports face?" as the one question; why the wrong model
    goes unnoticed;
  - what punching down is, solid vs stranded, moves, labels, what a panel is NOT; the fiber panel's walk (clamp, splice or cassette, tray and bend
    radius, adapters, door) and the first check for high loss;
  - why physical access beats passwords, layers from the outside in, locked but not sealed.
- **Reading-only** (left to the pages): latching power cords, mixing two airflow directions in one switch, vertical cable managers, 45U and 48U racks,
  the rail opening of 17.75 inches, cabinet depths of 1,000–1,200 mm.
- **Lab 35, step by step (nothing needed from Part 2):** step 1 the MDF by what it holds (rooms b3, b5); step 2 the backbone trunk, why fiber
  (backbone b0–b1; trunks are 2.2's); step 3 IDF2SW, DHCP across the trunk (post b4; DHCP from 1.4, VLANs from 2.2); step 4 the 90 m limit
  (limit); step 5 horizontal / backbone / patch cord (path b1–b4) with riser rating (backbone b5); step 6 labels and a move (panel b3–b4). Its six
  checkpoints: "It holds the demarc, core, and backbone ends" (rooms b3), "too long and busy for copper" (backbone b0–b1; alignment 2), "its
  DHCP broadcast crosses the VLAN 10 trunk" (post b4), "in-wall copper is limited to about 90 m" (limit b0), "IDF-2 patch panel to the jack in
  room 214" (path b1, final b2), "one patch cord moves, or nothing at all" (panel b3).

### Quiz map (every pretest item, page check and quiz item on Part 1's pages → the beat that teaches its answer)
| Item | Answer | Taught in |
|---|---|---|
| PRETEST 1 demarc and core switches | the MDF | rooms b1, b3 |
| PRETEST 2 how tall is 1U | 1.75 inches | rack b1 |
| CHECK physical-basics 1 order the path | cord, jack, horizontal, panel, cord | path b0–b2 |
| CHECK physical-basics 2 the idea of structured cabling | permanent cables stay; changes are cords | path b4–b5 |
| CHECK mdf-idf 1 jacks 130 m from the only room | an IDF closer to them (Cat 6A doesn't help) | limit b3–b5 |
| CHECK mdf-idf 2 why the backbone is fiber | long, fast, no interference | backbone b0–b3 |
| CHECK racks 1 7U + 50% growth | a 12U wall cabinet | sizing b2–b5 |
| CHECK racks 2 heavy, deep servers | 4-post rack or cabinet | types b0–b2 |
| CHECK airflow 1 ports face the cold aisle | port-side intake | ports b3, b8 |
| CHECK airflow 2 why blanking panels | stop hot air circling to the front | aisles b4 |
| CHECK cabling 1 why punch down on a panel | solid can't flex; cords take the moves (distractors: boost, convert) | panel b2, b5 |
| CHECK cabling 2 what protects splices and bend radius | the FDP's splice trays | fpanel b4 |
| CHECK lockable 1 past a password with physical access | console + reboot recovery | locks b2 |
| CHECK lockable 2 an IDF in a shared storeroom | lockable cabinet, perforated doors | locks b4–b5, b7 |
| QUIZ 1 what an IDF contains | access switches and patch panels | rooms b4 |
| QUIZ 2 what the demarc is | where the provider's responsibility ends | rooms b1–b2 |
| QUIZ 3 maximum horizontal copper | 90 m | limit b0–b1 |
| QUIZ 4 a 42U rack's height | 73.5 inches | rack b2 |
| QUIZ 5 what goes at the bottom | heavy items like the UPS | sizing b3 |
| QUIZ 6 where equipment takes in air | from the cold aisle | aisles b3 |
| QUIZ 7 a port-side intake switch in the hot aisle | breathes exhaust, runs hot | ports b6 |
| QUIZ 8 the tool for a patch panel's back | a punch-down tool (not a crimper) | panel b0–b1 |
| QUIZ 9 high loss after reconnecting a fiber cord | a dirty end-face | fpanel b6 |
| QUIZ 10 two that protect the MDF | logged badge access, perforated cabinets | locks b3–b4 |
| QUIZ 22 matching (page 11): ports in the hot aisle / jacks 130 m away | port-side exhaust / an IDF | ports b3–b5, limit b4 |
| CHECK compare 1 matching (page 11): the two panels | horizontal copper / backbone fiber | fpanel b7 |
| page 11's drill "Pick the airflow" | port-side exhaust | ports b4–b5 |
Every item on pages 1–6 is answerable from this video. PRETEST 3–5 and QUIZ 11–21 are Part 2's.

## Length
Counted by script from the SAY lines (pins included): **4,899 words, 107 beats, 20 scenes ≈ 32.2 min at 152 words a minute** (≈ 30.6 at 160), under
the 40-minute ceiling and a little above the brief's 3,800–4,600-word estimate because airflow, the rack sum and the fiber panel each get
their second angle. The halfway line (aisles b0, "We're past the halfway point") comes after 56% of the words. Spoken times: "about forty minutes" (pages 1–6 ≈ 42),
"about fifty minutes" (Lab 35), "about an hour and a half" (92).

## Addresses, names and numbers (one source of truth: the chapter and the labs; every sum checked by scratchpad l24/p1-nums.py)
- **People and places:** Brightwater's **headquarters** (renovated building); mentor **Dana**; the learner is the junior tech; "the practice manager" (page 6).
- **The MDF** (ground-floor network room): the provider's line and demarc, **CoreSW** (3560-24PS), the wireless controller (WLC1 in the labs; the
  video says "the wireless controller"), the firewall, **AuthServer**, the fiber panel.
- **IDF-2** (mid second floor, a storeroom): **IDF2SW** (2960, Gi0/1 ↔ CoreSW Gi0/2), a 24-port patch panel "2A"; **Floor2PC** on Fa0/1, room 214, VLAN 10,
  DHCP from CoreSW. VLAN 10 = staff, VLAN 20 = exam. No IP address is said or shown in Part 1.
- **The floor:** eight consulting rooms, two jacks each = 16 ports, 8 spare of 24; rooms 214 and 218 are the only numbers printed (filled in
  order, 214 = ports 1–2 and 218 = ports 9–10).
- **Distances:** farthest room ≈ 120 m of cable route from the MDF; every jack < 60 m from IDF-2; copper link 100 m = 90 m in the walls + 10 m of
  cords; the amber point on the 120 m route = 90 / 120 = 75%.
- **Rack:** 19 in wide; 1U = 1.75 in = 44.45 mm; 42 × 1.75 = 73.5 in = 1.867 m; IDF-2: 1 + 1 + 1 + 1 + 1 + 2 = 7U, of which managers + UPS = 4U; + 3U (panel, manager,
  switch; 7 ÷ 2 = 3.5) = 10U → 12U, 2U spare; offers 9U / 12U / 24U.
- **Depth:** servers and UPSs 70–80 cm; a network-only cabinet about 60 cm.
- **Backbone:** 2 pairs of single-mode = 4 strands, one pair in use, one spare; OFNR or OFNP jacket.

## Story
- **Cold open:** the second floor opens next month; its farthest jack is about 120 m of cable from the only network room. The wrong instinct
  (order one long cable) is drawn as an order card and struck out, without the reason.
- **Thread 1, the dock chip** "120 m: how?": docks in open b3, leaves with the title, returns in limit b0 and is answered in limit b5 on the building.
- **Thread 2, the order sheet:** six lines for the second floor (path b6), one per topic, each ticked with its name when its last scene ends: limit b5,
  backbone b5, sizing b5, ports b7, fpanel b7, locks b6. It replaces the bad one-line order of the open.
- **Payoff:** limit b5 (a closet mid-floor, every jack under 60 m) and final b0–b1 (the full sheet; the 120 m run redrawn as short copper runs plus a
  fiber backbone).

## Scenes

| # | id | title | page | hero animation | pins / labs | ≈ min |
|---|---|---|---|---|---|---|
| 1 | open | One long cable | mdf-idf (worked example) | `hq-open` (new; Building) | — | 1.0 |
| 2 | title | The Closets: Cables, Racks, and Air | — | `title-icons` (reused) | — | 0.1 |
| 3 | map | The chapter map | — | `part-map` (reused, two parts) | — | 0.8 |
| 4 | plan | Class plan | — | `class-plan` intro (reused) | Labs 35–37 (rows) | 0.8 |
| 5 | path | From desk to core | physical-basics | `desk-path` (new; LinkPath, MainRoom, OrderSheet) | — | 2.4 |
| 6 | rooms | MDF and IDF | mdf-idf | `two-rooms` (new; Building) | — | 1.9 |
| 7 | limit | Ninety plus ten | mdf-idf | `copper-limit` (new; LinkPath, Building) | G1, payoff | 2.3 |
| 8 | backbone | Why the backbone is fiber | mdf-idf | `backbone-fiber` (new; Building, strand panel) | exam pin | 1.9 |
| 9 | post | The post office | mdf-idf | `post-office` (new; PostTown) | Lab 35 (strip) | 1.5 |
| 10 | rack | What a rack is | racks | `rack-basics` (new; RackElevation) | — | 1.2 |
| 11 | types | Four kinds of rack | racks | `rack-types` (new; RackKinds) | — | 1.4 |
| 12 | sizing | Sizing IDF-2's rack | racks | `rack-sizing` (new; RackElevation) | G2, Lab 36 (strip), exam pin | 2.5 |
| 13 | aisles | Hot aisle, cold aisle | airflow | `hot-cold` (new; RackSide, AisleView) | — | 1.5 |
| 14 | ports | Which way does the switch breathe? | airflow | `port-side` (new; RackSide) | G3, page-4 checker, exam pin | 2.9 |
| 15 | panel | The patch panel | cabling | `patch-panel` (new; PanelStrip) | Lab 35 (strip) | 2.0 |
| 16 | fpanel | The fiber distribution panel | cabling | `fiber-panel` (new; FiberBox) | — | 2.6 |
| 17 | locks | Who can touch it? | lockable | `lock-down` (new; LockLayers, the storeroom) | Lab 37 (strip), exam pin | 2.3 |
| 18 | final | The finished order sheet | all | `closet-final` (new; OrderSheet, Building, PairCards) | — | 1.0 |
| 19 | next | The map, done | — | `part-map` closing (reused) | — | 0.4 |
| 20 | homework | Homework | — | `class-plan` homework + `labPanel` (Lab 35) | Lab 35 (rows + panel) | 1.4 |

No match cuts: every transition dissolves.

---
### 1 · open — One long cable (`hq-open`, new; Building)
Set from frame 1 (nothing carries over): the shared **Building** drawing (np-2-4.js; geometry in its spec), layout `site`:
the two-floor cut-away of headquarters with its ceiling bands, slab and ground line; floor 2's rooms are at 0, the
ground-floor room is a plain outlined box labelled **"network room"** (the word MDF isn't used before scene 6). Top lane
and lower lane (desktop y 440–516 / phone y 500–640) empty.

b0 SAY: "Brightwater's headquarters is growing. The second floor opens next month: eight consulting rooms, and every one of them needs network jacks. Today, all the network equipment sits in one room, down here on the ground floor."
| cue | said | desktop | phone |
|---|---|---|---|
| «headquarters» | headquarters is growing | top-lane tag "headquarters" (start-anchored (40, 46)); the building outline glows | = |
| «second» | the second floor | floor 2 lights; tag "floor 2" pops right of the building (850, 178), start-anchored | above the roof (28, 92) start |
| «eight» | eight consulting rooms | the eight room boxes draw left to right, 0.12 s apart (sfx pop) | = (43–48 wide) |
| «needs» | each needs network jacks | a wall jack pops in every room, left to right (np-2-2 WallJack) | = (s 0.8) |
| «equipment» | all the network equipment | three rack-glyph boxes slide into the network room (0.5 s) | = |
| «down» | down here, ground floor | tag "floor 1" pops whole (850, 350) and the network room glows | under the ground line (28, 512) |

b1 SAY: "The installer measures the way to the farthest room. Up through the floor, along the ceiling, and down inside the wall. It comes to about one hundred twenty meters of cable, for that one jack."
| cue | said | desktop | phone |
|---|---|---|---|
| «installer» | the installer measures | a tape-measure glyph (StoryGlyph `magnifier` until one exists) pops at the network room | = |
| «farthest» | the farthest room | the last room (right end) gets a dashed ring and its jack glows | = |
| «Up» | up through the floor | the dashed route draws from the network room along floor 1's band to the riser and up (0.9 s) | = |
| «along» | along the ceiling | it runs right along floor 2's ceiling band (0.9 s) | = |
| «inside» | down inside the wall | it drops to the jack (0.4 s) | = |
| «hundred» | about 120 meters | the tag "≈ 120 m of cable route" types under the building (480, 462) (0.7 s) | (270, 528) |

b2 SAY: "Here's the first idea most people have: fine, order one long cable. The link light might even come on. So why does Dana cross that line out before the order goes in?"
| cue | said | desktop | phone |
|---|---|---|---|
| «idea» | the first idea | the "≈ 120 m" tag slides left to (60, 462), start-anchored | stays |
| «long» | order one long cable | an order card frames at x 420–900, y 440–500; "1 × copper cable, 120 m" types in it | x 24–516, y 548–604 |
| «light» | the link light might come on | a small link light at the far jack blinks on (a pulsing ring) | = |
| «why» | so why | an amber "?" at the card's right end | = |
| «cross» | does Dana cross it out | a line strikes through the card's text (0.4 s); neutral, not red: it's a decision, not a fault | = |
| «order#2» | before the order goes in | the struck card shakes once, whole | = |

b3 SAY: "And that's only the first question. Where should the second floor's switch live? What is it bolted into? How does it stay cool? And who's allowed to touch it? By the end of today's class, you'll have an answer to each one, and you'll fill in a better order sheet than that."
| cue | said | desktop | phone |
|---|---|---|---|
| «first» | the first question | the order card folds into the dock chip "120 m: how?" (top lane, start-anchored (40, 46), replacing the "headquarters" tag) | = |
| «live» | where should the switch live? | the building dims to 35%; chip 1 "where does it live?" (150, 480) | 2 × 2 grid: (36, 536) start |
| «bolted» | what is it bolted into? | chip 2 "what holds it?" (370, 480) | (284, 536) |
| «cool» | how does it stay cool? | chip 3 "how is it cooled?" (590, 480) | (36, 576) |
| «touch» | who can touch it? | chip 4 "who can touch it?" (810, 480) | (284, 576) |
| «answer» | an answer to each one | the four chips glow in turn (0.2 s apart) and shift up 6 units | = |
| «better» | a better order sheet | a blank sheet outline with six dashed lines draws over the dimmed building (centre, 220 × 210), whole in 0.5 s | = (240 × 200) |
- Motion: b0 the floor, rooms, jacks, gear; b1 the route in three legs, then its length; b2 the order card, the light, the
  strike; b3 the fold, four chips, the blank sheet. Longest quiet ≤ 12 words.
- Phone: the building fills y 100–492; the length tag y 528, the order card y 548–604, then the four chips; nothing else.
- Story rule: symptoms and questions only. The 100 m limit is not named here (scene 7 solves it).
### 2 · title — The Closets: Cables, Racks, and Air (`title-icons`)
visual: `{ kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 2.4 · Part 1', title: 'The Closets: Cables,
Racks, and Air', sub: 'MDF and IDF, racks, airflow, patch panels, fiber panels, and locks.', icons: ['rack', 'twist', 'fiber', 'fan',
'lock'], pill: { text: 'Part 1 of 2', cue: 'p1' } }`. No lab name reused (Lab 35 "Two Closets and a Backbone", Lab 36
"Power, Air, and the Rack", Lab 37 "Keeping the Closets Healthy"). Desktop two lines at 64 ("The Closets:" / "Cables, Racks,
and Air", ≤ 24 characters each); phone three lines at 44 ("The Closets:" / "Cables, Racks," / "and Air"). All five icon
kinds exist in np-1-2's Glyph.

b0 SAY: "This is chapter two point four: physical installations. Part one is the closets: the cables, the racks, and the air."
| cue | said | desktop | phone |
|---|---|---|---|
| «physical→almost» | physical installations | the sub fades in | = |
| «one→p1» | part one | the pill "Part 1 of 2" pops | = |
- Motion: the title rises, the sub, the pill. Phone: as teach.js draws it.
### 3 · map — The chapter map (`part-map`, two parts)
visual: `CHAPTER_2_4_MAP` (Shared sections), current 0, previewCue 'preview', minutesCue 'mins', itemCues ['i1' … 'i6'],
peekCues { peek2: 1 }, peekItemCues { 1: ['pk1', 'pk2', 'pk3', 'pk4', 'pk5'] }, peekEndCue 'six1', brightenCues { teach: 0,
today2: 0, open2: 0 }, tags [{ text: '← 120 m: solved', cue: 'answer2', at: [456, 264], anchor: 'end', pAt: [500, 282], pAnchor: 'end' }, {
text: '→ Lab 35', cue: 'lab2', at: [456, 408], anchor: 'end', pAt: [500, 418], pAnchor: 'end' }]. Item baselines from
teach.js: desktop 112 + 70 + 28 + 18 + 36 n = 228 / 264 / 300 / 336 / 372 / 408; phone (two-line title) 248 + 34 n = 248 …
418. "← 120 m: solved" (15 characters ≈ 188 wide) ends at x 456 and starts at 268, right of "• MDF and IDF" (ends ≈ 210); "→ Lab
35" starts at ≈ 339, right of "• Locks".

b0 SAY: "Here's the map. This chapter is two classes. Today is about the room itself: where the equipment lives, what holds it, how it breathes, where the cables end, and who gets in. Next class keeps it running: battery backup, power, temperature and humidity, fire, and planning a whole closet."
| cue | said | desktop | phone |
|---|---|---|---|
| «map→here» | the map | both cards + "You are here" on Part 1 | Part 1's card open, Part 2's one-line card under it |
| «classes→mins» | two classes | "about N min" on each card | = |
| «room→preview» | today is about the room itself | Part 1's six items fade in at 35%, 0.5 s apart | = |
| «breathes→teach» | how it breathes | Part 1's card glows once | = |
| «Next→peek2» | next class | Part 2's card rings | Part 2's card opens on top |
| «battery→pk1» | battery backup | "UPS" brightens | = |
| «power→pk2» | power | "Power: PDUs, amps, volts" | = |
| «temperature→pk3» | temperature and humidity | "Temperature and humidity" | = |
| «fire→pk4» | fire | "Fire" | = |
| «planning→pk5» | planning a whole closet | "Planning a closet", whole | = |

b1 SAY: "Today has six stops. One cable, followed from the desk to the core. The MDF and the IDF, the two kinds of network room. Racks, and how to size one. Airflow, which is the one people get backwards. Then patch panels and fiber panels. And last, the locks."
| cue | said | desktop | phone |
|---|---|---|---|
| «six→six1» | six stops | Part 2's ring settles | Part 1's card opens again |
| «cable→i1» | one cable, desk to core | "From desk to core" to full | = |
| «MDF→i2» | the MDF and the IDF | "MDF and IDF" | = |
| «Racks→i3» | racks | "Racks" | = |
| «Airflow→i4» | airflow | "Airflow" | = |
| «patch→i5» | patch panels and fiber panels | "Patch and fiber panels" | = |
| «last→i6» | the locks | "Locks", whole | = |

b2 SAY: "Lab thirty-five, your homework, needs only today's class. And the question from the opening, that one-hundred-twenty-meter cable, gets its answer early, at stop number two."
| cue | said | desktop | phone |
|---|---|---|---|
| «thirty-five→lab2» | Lab 35 | "→ Lab 35" on item 6's line | = |
| «only→today2» | needs only today's class | Part 1's card glows | = |
| «opening→open2» | the question from the opening | Part 1's card glows again (brightenCues) | = |
| «answer→answer2» | gets its answer early | "← 120 m: solved" on item 2's line | = |
- Motion: cards, previews, the ring and five peeks, six items, two tags. Longest quiet ≤ 12 words.
- Phone: Part 1's card open with six items (last baseline 418); Part 2's opens on «Next» and folds back on «six».
### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l35', 'v2', 'p2', 'l36', 'l37', 'quiz']; previewRows: true; labDesc `LAB_DESC_2_4`; lineCues {
l35: { desc: 'd35', opens: 'o35' } }; rowPulse { back0: 'l35', add1: 'l35', map1: 'l35', file1: 'l35', guest1: 'l35', size2: 'l36',
chain2: 'l37', fire2: 'l37' }; heights (Shared sections, Part 1's). Rows from `classPlan()` with the 2.4 PATHS (the same
eight-row shape as 2.1–2.3).

b0 SAY: "Here's how it works. This video is today's class. Your homework is pages one to six, and then Lab thirty-five, Two Closets and a Backbone."
| cue | said | desktop | phone |
|---|---|---|---|
| «video→today» | this video is today's class | today's row highlighted | = |
| «six→p» | pages one to six | "Read pages 1–6" lights | = |
| «thirty-five→l35» | Lab 35 | "Lab 35: Two Closets and a Backbone" lights | = |
| «Closets→back0» | Two Closets and a Backbone | the row pulses | = |

b1 SAY: "You'll find the main network room in Packet Tracer, add a switch for the second floor, and write the map of its patch panel. It opens the file you saved at the end of Lab thirty-four, the one with the staff logins and the guest network."
| cue | said | desktop | phone |
|---|---|---|---|
| «main→d35» | find the main network room | "~50 min · Two closets, one backbone" types | = |
| «add→add1» | add a switch | the row pulses | = |
| «map→map1» | the map of its patch panel | it pulses again | = |
| «file→file1» | the file you saved | the row pulses | = |
| «thirty-four→o35» | at the end of Lab 34 | "opens brightwater-2-3-secure.pkt" types | = |
| «guest→guest1» | the one with the guest network | the row pulses, whole | = |

b2 SAY: "Then next class, part two, with its pages and two more labs. Lab thirty-six opens Lab thirty-five's file and sizes the rack, the power, and the cooling. Lab thirty-seven opens Lab thirty-six's file, so all three make one chain. It adds monitoring, a fire plan, and locks. And then, the chapter quiz."
| cue | said | desktop | phone |
|---|---|---|---|
| «two→v2» | part two | "Class: video part 2" lights | = |
| «pages→p2» | its pages | "Read pages 7–11" lights | = |
| «thirty-six→l36» | Lab 36 | Lab 36's row lights ("~45 min · Rack, amps, UPS, airflow") | = |
| «sizes→size2» | sizes the rack, power, cooling | the row pulses | = |
| «thirty-seven→l37» | Lab 37 | Lab 37's row lights ("~45 min · Logs, fire plan, locks") | = |
| «chain→chain2» | all three make one chain | Lab 37's row pulses | = |
| «fire→fire2» | monitoring, a fire plan, locks | it pulses again | = |
| «quiz→quiz» | the chapter quiz | the quiz row lights, whole | = |
- Motion: each row lights on its word; the chain is row pulses. Longest quiet ≤ 12 words.
- Phone: eight rows at 35% until they light; Lab 35's row holds two lines; Labs 36–37 one line each.
### 5 · path — From desk to core (`desk-path`, new; LinkPath, MainRoom, the order sheet)
Set from frame 1: np-1-5's **LinkPath** (the same drawing chapter 1.5 used, so it is a callback), at 0 except the PC and the
empty baseline; it is built part by part from the DESK end. Desktop: `y` 300, `x1` 690, wrapped in translate(230, 0), so the
switch is x 290–380, patch cord 380–438, patch panel 438–460, wall cable 460–733, wall jack 733–753, cord 753–848, PC
848–920; label lanes y 266 (switch, patch panel, wall jack, PC) and y 238 (cords, wall cable), labels override { wall:
'horizontal cable' }. The **main room** (local box, x 36–212, y 214–392, title "main room" (124, 204)) is at 0 until b3, its four
icons at (80, 254), (168, 254), (80, 336), (168, 336) s 0.5 with 19-unit labels 30 below ("core", "routers", "firewall",
"internet"). Phone: LinkPath vertical `px` 150, `py` 236, `scale` 0.72 (switch y 223–249 … PC y 528–563, labels start-anchored
at x 183); the main room box x 60–500, y 84–182, its four icons in one row (y 124, labels y 166: "core" 110, "routers" 212, "firewall"
324, "internet" 440); the backbone is the piece y 182–223 on x 150. Lower lane: desktop y 440–516, phone y 584–640.

b0 SAY: "Let's follow one connection, the way a cable installer would. You met most of this path in chapter one point five, and today each part gets its proper name. It starts at the desk: the PC plugs into the wall with a patch cord, a short, flexible cable that's easy to swap."
| cue | said | desktop | phone |
|---|---|---|---|
| «follow» | follow one connection | a dot starts at the PC and waits, pulsing; the PC glows | = |
| «installer» | the way an installer would | top-lane chip "the installer's view" (start-anchored (40, 46)), whole | = |
| «path» | most of this path | the empty baseline of the path draws dashed, PC → left (0.6 s) | PC → up |
| «five» | in chapter 1.5 | the chip changes to "chapter 1.5's path", 2.5 s | = |
| «name» | its proper name | seven empty label slots pop along it | = |
| «desk» | starts at the desk | "PC" label pops; the desk outline under it | = |
| «wall» | plugs into the wall | the wall jack draws with its label | = |
| «patch» | a patch cord | the cord draws jack ↔ PC; "patch cord" types | = |

b1 SAY: "Behind the jack, the cable changes. This one is solid copper. It runs through the ceiling to a closet on the same floor, and it's installed once and then left alone. That's horizontal cabling. The word isn't about the angle, because some of it runs straight up a wall. It means the cable stays on its own floor."
| cue | said | desktop | phone |
|---|---|---|---|
| «jack» | behind the jack | the jack glows and its plate turns to show its back | = |
| «solid» | solid copper | a zoom circle at the wall cable: one thick wire in its jacket (np-1-5 CableEnd `utp`), tag "solid copper" (600, 470) | circle at (430, 330) r 50, tag (430, 404) |
| «ceiling» | through the ceiling | the wall cable draws jack → left (0.9 s) | jack → up |
| «closet» | a closet on the same floor | LinkPath `closet` outline draws where the switch and panel will be | = |
| «once» | installed once | the cable turns steady (its flow dashes stop); a small padlock on it | = |
| «horizontal» | horizontal cabling | the label "horizontal cable" types above it | = |
| «angle» | not about the angle | the zoom circle leaves; a small arrow "→" at (560, 470) | (400, 330) |
| «straight» | some of it runs up a wall | a second arrow "↑" beside it (610, 470) | (450, 330) |
| «stays» | stays on its own floor | the tag "same floor = horizontal" types in their place | (430, 336 / 362) two lines |

b2 SAY: "In the closet, that cable ends on the back of a patch panel, a row of numbered jacks in a rack. From the front of the panel, a second patch cord goes to a port on the access switch. That's the switch the desks connect to."
| cue | said | desktop | phone |
|---|---|---|---|
| «closet» | in the closet | the closet outline glows | = |
| «back» | the back of a patch panel | the panel draws; its label types | = |
| «numbered» | a row of numbered jacks | the panel's three jacks light in turn | = |
| «front» | from the front of the panel | the panel's front edge glows | = |
| «second» | a second patch cord | the second cord draws panel → switch (0.6 s) | = |
| «access» | the access switch | the switch draws; the scene's own label "access switch" (312, 266), 19 / 700 (`labels.sw` null: LinkPath's centred label would touch "patch panel") | = |
| «desks» | the switch the desks connect to | the moving dot rides PC → switch once (1.0 s), whole path glowing | = |

b3 SAY: "The access switch then needs a way to the building's main network room. That link is called backbone cabling, and it's usually fiber. It ends on a fiber distribution panel, and in that main room it meets the core switch, the routers, the firewall, and the internet provider's line."
| cue | said | desktop | phone |
|---|---|---|---|
| «needs» | needs a way | a dashed stub with a "?" at the switch's left end | at its top end |
| «main» | the building's main network room | the main-room box draws with its title | = |
| «backbone» | backbone cabling | a double line draws switch → main room (x 290 → 212); "backbone" types under it (220, 356) start | "backbone" (196, 208) start |
| «fiber» | usually fiber | its label continues ": fiber"; a light pulse runs along it | = |
| «ends» | ends on a fiber distribution panel | a small panel box at each end of the backbone (x 218 and x 278, 10 × 40) + "fiber panels" (220, 382) start | "fiber panels" (372, 208) start |
| «meets» | it meets | the light pulse arrives inside the main room and the box glows | = |
| «core» | the core switch | icon + "core" pop | = |
| «routers» | the routers | icon + "routers" | = |
| «firewall» | the firewall | icon + "firewall" | = |
| «internet» | the provider's line | icon + "internet", whole | = |

b4 SAY: "Now step back and ask which parts can move. The cable in the wall stays put. The backbone stays put. When a desk moves, you move a patch cord. So the permanent parts never change, and every change is a cord. That system is called structured cabling, and it's the idea underneath this whole chapter."
| cue | said | desktop | phone |
|---|---|---|---|
| «move» | which parts can move? | the labels dim to 60%; a "?" over the path | = |
| «wall» | the cable in the wall stays put | a padlock pops on the horizontal cable (597, 330) | (118, 385) |
| «backbone» | the backbone stays put | a padlock on the backbone (251, 306) | (118, 204) |
| «cord» | move a patch cord | both cords wiggle and glow | = |
| «permanent» | the permanent parts | both padlocks glow; tag "permanent: stays" (597, 440) | (270, 604) |
| «change#2» | every change is a cord | tag "change: a patch cord" (597, 470) | (270, 630) |
| «structured» | structured cabling | the two tags join under one title "structured cabling" (597, 412) | replaces the dock of tags' first line at (270, 580) |
| «underneath» | the idea under this chapter | the whole path glows once | = |

b5 SAY: "Here's what that buys you. A vet moves to the consulting room next door. Without this system, somebody pulls a new cable through the ceiling. With it, the new room already has a jack and a cable, waiting on the panel. So you swap one cord in the closet, and the move is done."
| cue | said | desktop | phone |
|---|---|---|---|
| «vet» | a vet moves | a person glyph beside the PC; the tags leave | = |
| «next» | the room next door | a second jack appears below the first (743, 400), "room 2"; the PC and person slide down to it (0.8 s) | jack 2 at (330, 459), the PC slides right |
| «pulls» | pulls a new cable | an amber dashed what-if line jack 2 → switch with a ladder glyph | = |
| «already» | already has a jack and a cable | the what-if fades; a second horizontal cable is there, solid, from the panel to jack 2 | = |
| «waiting» | waiting on the panel | the panel's port 2 glows | = |
| «swap» | swap one cord in the closet | the closet cord's panel end jumps from port 1 to port 2 (0.5 s) | = |
| «done» | the move is done | a ✓ at the PC, whole (sfx pop) | = |

b6 SAY: "So here's our real order sheet for the second floor. It has six lines: where the closet goes, the backbone, the rack, the airflow, the panels, and the lock. We'll fill in one line at a time, and I'll tick each one off as we finish it."
| cue | said | desktop | phone |
|---|---|---|---|
| «sheet» | the order sheet | the path dims to 25%; the **order sheet** (DecisionsCard, box [250, 96, 710, 430], title "Order sheet: floor 2") draws with six dashed lines | box [36, 100, 504, 520] |
| «closet» | where the closet goes | row 1 "Where it goes" | = |
| «backbone» | the backbone | row 2 "The backbone" | = |
| «rack» | the rack | row 3 "The rack" | = |
| «airflow» | the airflow | row 4 "The airflow" | = |
| «panels» | the panels | row 5 "The panels" | = |
| «lock» | and the lock | row 6 "The lock" | = |
| «time» | one line at a time | the sheet folds into the tracker (top lane, six dots; 0.7 s) | = |
| «finish» | tick each one off | the first dot gets its ring, whole | = |
- Motion: the path is built from the desk end, one part per name; b4 locks and wiggles; b5 the room move; b6 the sheet and
  its fold. Longest quiet ≤ 12 words.
- Phone: the path is the vertical column x 60–260 with labels to its right; zooms and tags use x 300–516; the main room sits
  across the top (y 84–182); the sheet takes the frame in b6.
### 6 · rooms — MDF and IDF (`two-rooms`, new; Building, the tracker)
Set from frame 1: **Building** `site`, floor 2's rooms and IDF-2 at 0, the ground-floor room's box empty with its label
"network room"; the tracker (top lane right) with `teaching: 0`. The ground-floor room's slots (spec): demarc, CoreSW, controller,
firewall, AuthServer, and the fiber panel. Lower lane: desktop y 440–516, phone y 500–640.

b0 SAY: "Line one: where does the equipment go? A building uses two kinds of network room. The main one is the MDF, the main distribution frame. It's an odd name for a room. It comes from the telephone companies, whose cables ended on one big metal frame."
| cue | said | desktop | phone |
|---|---|---|---|
| «one» | line one | the tracker's pill "Where it goes" (dashed, being taught) | the lane pill for 2.5 s |
| «kinds» | two kinds of network room | two empty tags in the lower lane: "main room" (200, 470), "floor closet" (480, 470) | (110, 528), (300, 528) |
| «MDF» | the MDF | the box's label flips to "MDF" (92, 322), glow | (44, 372) |
| «distribution» | main distribution frame | "main distribution frame" types beside it (148, 322) | (96, 372) |
| «odd» | an odd name for a room | a "?" pops over the word "frame" | = |
| «telephone» | the telephone companies | a small metal frame with a fan of phone wires draws in the lower lane right (780, 470); tag "a frame full of phone cables" (640, 506) | (430, 570), tag (270, 632) |
| «frame#2» | one big metal frame | the frame glows, whole | = |

b1 SAY: "At headquarters, the MDF is that ground-floor network room. The internet provider's line comes in here, and it stops at a point called the demarc, short for demarcation point. Up to the demarc, the provider fixes it. Past the demarc, it's yours."
| cue | said | desktop | phone |
|---|---|---|---|
| «ground-floor» | that ground-floor network room | the MDF box glows; the frame leaves | = |
| «line» | the provider's line comes in | a line draws from the left edge (28, 366) to the wall box; label "provider" (36, 446) start | from x 24; label (36, 516) |
| «demarc» | the demarc | the wall box pops at (112, 366) with "demarc" | (66, 422), label y 454 |
| «demarcation» | short for demarcation point | "= demarcation point" types under it in the lower lane (112, 470 start-anchored at 76) | (36, 540) |
| «Up» | up to the demarc, the provider fixes it | a bracket under the line, "theirs" (62, 494) | bracket, "provider fixes" (36, 568) |
| «Past» | past the demarc, it's yours | a bracket from the demarc right, "yours" (300, 494), whole | "you fix" (300, 568) |

b2 SAY: "That one point saves you hours. When the internet is down, your first question is which side of the demarc the fault is on. Fault on the provider's side? You call them. On your side? You open the toolbox."
| cue | said | desktop | phone |
|---|---|---|---|
| «hours» | saves you hours | a stopwatch StoryGlyph at the demarc | = |
| «down» | the internet is down | the "internet" state pill at the line's left turns to an amber "down?" | = |
| «side» | which side of the demarc? | an amber "?" hops left, then right, of the demarc (0.4 s each) | = |
| «provider's» | on the provider's side | the "theirs" bracket glows | = |
| «call» | you call them | a phone glyph at the "theirs" bracket | = |
| «toolbox» | you open the toolbox | a toolbox glyph (StoryGlyph `gear`) at "yours", whole | = |

b3 SAY: "The MDF also holds the core of the network: CoreSW, the wireless controller, the firewall, and often the servers, like AuthServer. And every backbone cable in the building ends in this room. So, the provider's line, the core, the backbone ends. That's how you recognize an MDF in a question."
| cue | said | desktop | phone |
|---|---|---|---|
| «core» | the core of the network | the brackets and glyphs leave; the slots' outlines draw | = |
| «CoreSW» | CoreSW | the switch slot fills (212, 366) + label | (148, 422), label lane B |
| «controller» | the wireless controller | its slot fills (322, 366) | (236, 422) |
| «firewall» | the firewall | its slot fills (426, 366) | (322, 422), lane B |
| «servers» | often the servers | the server slot (535, 366) "AuthServer" | (400, 422) |
| «backbone» | every backbone cable | the fiber-panel box at (594, 324) with three cable stubs rising from it; "fiber panel" (632, 330) start | (484, 372), no label (the lane tag names it) |
| «line» | the provider's line | the demarc glows | = |
| «core#2» | the core | the CoreSW slot glows | = |
| «ends#2» | the backbone ends | the fiber-panel box glows | = |
| «recognize» | recognize an MDF | tag "demarc + core + backbone ends = MDF" types in the lower lane (60, 470) | two lines (36, 532) / (36, 558) |

b4 SAY: "The other kind is the IDF, the intermediate distribution frame. Intermediate means in between: it sits between the MDF and the desks. It's a smaller closet that serves one floor, or one area. Inside, you'll find the access switches, the patch panels for that area's horizontal cables, and a backbone link back to the MDF."
| cue | said | desktop | phone |
|---|---|---|---|
| «IDF» | the IDF | the closet box draws on floor 2 (402–498), label "IDF" (its number comes in scene 7) | (226–318) |
| «intermediate» | intermediate distribution frame | "intermediate distribution frame" types in the lower lane right of centre (500, 470), replacing the last tag | (36, 532) |
| «between#2» | between the MDF and the desks | an arrow chain MDF → IDF → a desk jack pulses along (0.9 s) | = |
| «smaller» | a smaller closet | the closet box and the MDF box pulse together, small beside big | = |
| «floor» | serves one floor, or one area | floor 2 glows | = |
| «access» | the access switches | the switch bar in the closet fills | = |
| «patch» | the patch panels | the panel bar fills | = |
| «backbone» | a backbone link back | the backbone draws IDF → riser → MDF (0.8 s) | = |

b5 SAY: "Here's the trap. Don't judge by which room is bigger, or colder, or has a lock on the door. Ask what the room holds. The provider's line and the core: that's the MDF. Access switches for one floor: an IDF. A building usually has one MDF, and as many IDFs as its floors need."
| cue | said | desktop | phone |
|---|---|---|---|
| «trap» | the trap | the lower lane clears; "don't judge by:" types (60, 470) | (36, 532) |
| «bigger» | bigger | chip "bigger?" (290, 470) | (200, 532) |
| «colder» | colder | chip "colder?" (420, 470) | (310, 532) |
| «lock» | or has a lock | chip "locked?" (550, 470); then each gets a neutral strike in turn (0.3 s apart) | (420, 532) |
| «holds» | what the room holds | chip "what's inside? ✓" pops (730, 470) | (36, 566) |
| «core» | the line and the core: MDF | the demarc and CoreSW glow | = |
| «Access» | access switches: IDF | the IDF box glows | = |
| «usually» | usually one MDF | the strikes leave; "1 MDF" types (60, 470) start-anchored | (240, 566) |
| «many» | as many IDFs as needed | it continues "· N IDFs" | = |
- Motion: one thing per name: the line, demarc, side question, five slots, the closet, its contents. Longest quiet ≤ 12 words.
- Phone: Building `site` y 100–492; the MDF's labels in two lanes (y 454 demarc / controller / AuthServer, y 478 CoreSW /
  firewall); the lower lane (y 516–640) carries at most two lines.
### 7 · limit — Ninety plus ten (`copper-limit`, new; LinkPath, Building, the tracker)
Set from frame 1: **LinkPath** at chapter 1.5's defaults (desktop y 230, x 60–900; phone vertical px 150, py 130, scale 0.8)
with all seven labels; its two bracket tiers at 0. The Building is at 0 until b2 (it replaces LinkPath: LinkPath goes to 0
first, 0.4 s). The dock chip "120 m: how?" is back in the top lane, left.

b0 SAY: "How many IDFs does a building need? It comes down to one number that you already know. A twisted-pair link can be one hundred meters at most. Ninety of that is the solid cable in the walls. The last ten is for the patch cords, both of them added together, at the closet and at the desk."
| cue | said | desktop | phone |
|---|---|---|---|
| «IDFs» | how many IDFs? | dock chip pulses | = |
| «number» | one number | the path glows end to end | = |
| «hundred» | 100 meters at most | tier 2's bracket draws under the whole path: "100 m, switch to PC" | the outer bracket + total line at y 602 |
| «Ninety» | 90 in the walls | tier 1's bracket under the wall cable: "90 m" | the wall's bracket, "90 m" as its second line |
| «ten» | the last 10 | the two cords' brackets | = |
| «both» | both cords together | "10 m, both cords" joins them (label at the closet cord's bracket) | "10 m in all" beside cord 1 and cord 2 |
| «closet» | at the closet | the closet cord glows, then the desk cord | = |

b1 SAY: "Learn both numbers, because questions play them against each other. One hundred meters is the whole link, from the switch to the PC. Ninety is only the horizontal part, the cable in the walls. So when a question says in the walls, or horizontal, the answer is ninety."
| cue | said | desktop | phone |
|---|---|---|---|
| «both» | learn both numbers | two empty number cards frame in the lower half, centred (270, 420) and (690, 420), 300 × 90 | right column x 330–516: cards at y 330 and y 440, 186 × 90 |
| «hundred» | one hundred meters | "100 m" types in card 1 | = |
| «whole» | the whole link | card 1's second line "whole link" types; tier 2 glows | = |
| «Ninety» | ninety | "90 m" types in card 2 | = |
| «horizontal» | the horizontal part | card 2's second line "in the walls" types; tier 1 glows | = |
| «says» | when a question says | a magnifier StoryGlyph rides over card 2 | = |
| «answer» | the answer is ninety | card 2 gets a ✓, whole | = |

b2 SAY: "And measure the cable, not the map. A room can look close on the floor plan, but the cable goes up to the ceiling, around the corner, and down the wall again. What counts is the cable route."
| cue | said | desktop | phone |
|---|---|---|---|
| «map» | not the map | the path and cards fade; the Building draws (its rooms, jacks, MDF; the closet at 0) | = |
| «close» | can look close | a straight dotted line MDF → a middle room, tag "looks close" (640, 206) in an opaque pill | (400, 220) |
| «ceiling» | up to the ceiling | the real route draws solid: up the riser | = |
| «corner» | around the corner | along the band | = |
| «counts» | what counts is the route | the dotted line fades; the solid route glows, tag "count the route" in the lower lane (60, 470) | (36, 528) |

b3 (predict) SAY: "Now, our farthest room: one hundred twenty meters of route from the MDF. You have three offers. Better cable, Cat 6a, for the whole run. Longer patch cords, to stretch it. Or a second closet, up on that floor. Which one fixes it? Take a second and pick."
| cue | said | desktop | phone |
|---|---|---|---|
| «farthest» | our farthest room | the 120 m route draws, amber past its 90 m point (75% of its length) | = |
| «twenty» | 120 meters | the tag "120 m > 90 m" (60, 470) | (36, 528) |
| «Better» | better cable, Cat 6a | card 1 "Cat 6a cable" in the lower lane (330, 480) | list: (36, 560) |
| «Longer» | longer patch cords | card 2 "longer cords" (540, 480) | (36, 590) |
| «second» | a second closet | card 3 "a closet upstairs" (770, 480) | (36, 620) |
| «Which» | which one? | the three cards glow in turn | = |
- predict `{ id: 'far-room', q: 'The farthest room is 120 m of cable route from the MDF. What fixes it?', options: ['Cat 6a cable for the whole run', 'Longer patch cords at both ends', 'A second closet, on that floor'], answer: 2, reveal: 'Every twisted-pair run to a desk stops at 100 m (90 m in the walls). A closet on the floor makes the runs shorter.' }`

b4 SAY: "The closet. Cat 6a is faster, but it still stops at one hundred meters. Longer cords only eat into the same hundred. Fiber to every desk would reach, but PCs and phones expect a copper jack. So the distance has to shrink: the switch moves closer to the desks. If you checked the limit before the products, that's exactly the right order."
| cue | said | desktop | phone |
|---|---|---|---|
| «closet» | the closet | card 3 gets a ✓ (sfx pop) | = |
| «still» | still 100 meters | card 1 greys with a neutral ✕, tag "still 100 m" replaces its text | = |
| «same» | the same hundred | card 2 greys with a neutral ✕, "same 100 m" | = |
| «Fiber» | fiber to every desk? | "fiber to every desk:" types under the cards (60, 510) | takes the tag's line (36, 528) |
| «copper» | PCs and phones expect copper | it finishes " PCs need a copper jack" | = |
| «shrink» | the distance has to shrink | the long route retracts to the riser top (0.8 s) | = |
| «moves» | the switch moves closer | a switch glyph rides from the MDF up the riser to the middle of floor 2 (0.9 s) | = |
| «limit» | the limit before the products | cards 1 and 2 leave; card 3 stays | = |
| «order» | the right order | a tag "limit first, then products" pops in their place, whole; the fiber line leaves | (36, 528), whole, replacing the fiber line |

b5 SAY: "So the second floor gets its own closet, right in the middle of the floor, because that keeps the longest run short. We'll call it IDF-2. From there, every jack on the floor is less than sixty meters of cable away. Sixty is well inside ninety. That's our opening question answered, and that's line one."
| cue | said | desktop | phone |
|---|---|---|---|
| «second» | the second floor | floor 2 glows | = |
| «closet» | its own closet | the tag leaves; the IDF box draws around the switch glyph (sfx chime) | = |
| «middle» | in the middle of the floor | two equal arrows, left and right, along the ceiling band | = |
| «longest» | keeps the longest run short | the two arrows' ends glow: the same length each way | = |
| «IDF-2» | IDF-2 | its label types "IDF-2" | = |
| «every» | every jack on the floor | eight horizontal runs draw from the closet to the jacks (0.08 s apart) | = |
| «sixty» | less than 60 meters | tag "every jack < 60 m" in the lower lane (60, 470) | (36, 528) |
| «ninety» | well inside 90 | it continues " ✓ under 90 m" | = |
| «opening» | the opening question | the dock chip gets its ✓ and the answer "a closet on the floor" beside it | the dock chip gets its ✓ |
| «line» | that's line one | the tracker's first dot ticks, "Where it goes ✓", whole | = |

b6 SAY: "The same thinking works for a taller building. Each floor gets a closet, one above the other when you can, so the backbone climbs straight up a single shaft. And a very long floor might need two of them."
| cue | said | desktop | phone |
|---|---|---|---|
| «taller» | a taller building | the Building shrinks to the left half (x 60–400) and a small four-floor stack draws at x 520–700, y 110–410 | the Building fades; the stack takes x 60–260, y 110–490 |
| «Each» | each floor gets a closet | a closet box pops on each floor, bottom to top | = |
| «above» | one above the other | they align on one vertical line | = |
| «climbs» | straight up a single shaft | the backbone draws upward through them (0.8 s) | = |
| «long» | a very long floor | a wide single floor draws at x 740–900, y 220–300 | x 290–510, y 260–330 |
| «two» | might need two | two closet boxes pop on it, whole | = |
- Motion: brackets, cards, the straight line vs the route, the three offers, the retraction, the closet, the runs. Longest
  quiet ≤ 12 words. The payoff (b5) happens on the building, not in a card.
- Phone: LinkPath vertical at the left, its number cards at the right; then Building `site` y 100–492 with the lower lane;
  the three offers as a list at y 560 / 590 / 620.
### 8 · backbone — Why the backbone is fiber (`backbone-fiber`, new; Building, the tracker)
Set from frame 1: Building `site` with everything scene 7 b5 left (IDF-2, eight runs at 40%, the MDF and its fiber panel); the
backbone at 0; the tracker with dot 1 ✓ and `teaching: 1`.

b0 SAY: "Line two: the backbone, the link from IDF-2 down to the MDF. It's usually fiber, and there are three reasons. Reason one is distance. Runs between closets are often longer than copper's one hundred meters, and light in glass goes much farther."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | line two | the tracker pill "The backbone" | lane pill |
| «link» | the link down to the MDF | the backbone draws IDF-2 → riser → the MDF's fiber panel (0.9 s) | = |
| «fiber» | usually fiber | the line becomes the double fiber line and a light pulse runs down it | = |
| «three» | three reasons | three numbered empty rows in the lower lane: 1 (60, 470), 2 (360, 470), 3 (600, 470) | rows at (36, 528), (36, 558), (36, 588) |
| «distance» | distance | row 1 "1 distance" types | = |
| «longer» | longer than copper's 100 m | a dashed "copper: 100 m" mark on the riser | = |
| «light» | light goes much farther | a light pulse runs the whole backbone and past the mark | = |

b1 SAY: "Reason two is speed. One desk cable carries one desk. The backbone carries the whole floor, everyone's traffic at the same time, so it needs a much faster link."
| cue | said | desktop | phone |
|---|---|---|---|
| «speed» | speed | row 2 "2 speed" types | = |
| «desk» | one desk cable | one run glows with one small moving dot | = |
| «whole» | the whole floor | all eight runs send a dot to IDF-2 (0.6 s) | = |
| «everyone's» | everyone's at once | the eight dots merge onto the backbone and ride down together | = |
| «faster» | a much faster link | the backbone's line thickens and glows, whole | = |

b2 SAY: "Reason three is electricity. An elevator motor or a power cable beside copper adds electrical noise to the signal. Fiber carries light, so that noise doesn't touch it."
| cue | said | desktop | phone |
|---|---|---|---|
| «electricity» | electricity | row 3 "3 electricity" types | = |
| «motor» | an elevator motor | a motor glyph in the room beside the riser (330, 206) with small noise rays | (150, 232) |
| «noise» | adds electrical noise | a copper ghost line beside the backbone shows a jagged trace | = |
| «light» | fiber carries light | the light pulse passes the motor unchanged; the copper ghost fades | = |

b3 SAY: "There's a second half to that. Two floors, or two buildings, can sit at slightly different ground levels. Ground is the zero-volt point that every voltage is measured from. Join two different grounds with copper, and unwanted current flows along the cable. Glass doesn't conduct, so nothing flows."
| cue | said | desktop | phone |
|---|---|---|---|
| «half» | a second half to that | row 3 continues ": noise, ground" | = |
| «floors» | two floors | small ground symbols in the lower lane: "IDF-2" (640, 500) and "MDF" (800, 500), each with a dashed leader to its room; the motor leaves | (150, 624), (400, 624) |
| «different» | slightly different ground levels | the two symbols' tags type: "0 V" and "0 V + a little" | = |
| «zero-volt» | the zero-volt point | the "0 V" tag glows | = |
| «voltage» | every voltage is measured from it | a small meter glyph beside "0 V" swings | = |
| «copper» | join them with copper | the amber copper ghost connects them | = |
| «current» | unwanted current flows | amber dots crawl along the ghost | = |
| «Glass» | glass doesn't conduct | the ghost and its dots fade; the fiber stays, ✓ at row 3 | = |

b4 SAY: "So here's the order. Two pairs of single-mode fiber, up the riser, the vertical shaft between floors. Why pairs? Because one strand sends and the other one receives, so a single link needs two strands. And the second pair is a spare, already in place in case the first one is damaged."
| cue | said | desktop | phone |
|---|---|---|---|
| «Two» | two pairs of single-mode | the lower lane's rows leave; a zoom panel (x 640–880, y 440–520) shows four strands, bracketed two and two | x 24–516, y 516–640 |
| «riser» | up the riser | the shaft glows; label "riser" in an opaque pill (384, 206) | (212, 232) |
| «sends» | one strand sends | strand 1: a dot runs right | = |
| «receives» | the other receives | strand 2: a dot runs left | = |
| «two#2» | one link needs two strands | bracket 1's label "link 1" | = |
| «spare» | a spare | bracket 2's label "spare"; strands 3–4 stay dark | = |
| «damaged» | if the first is damaged | the "link 1" label hops to strands 3–4 and back once, whole | = |

b5 SAY: "Multimode fiber would reach as well. Dana picks single-mode so that faster links can use the same glass years from now, and nobody has to pull a new cable. And since it climbs between floors, its jacket must be riser rated, or plenum rated, just like in chapter one point five. That's line two."
| cue | said | desktop | phone |
|---|---|---|---|
| «Multimode» | multimode would reach | a "multimode: reaches" tag (60, 470) with a ✓ | the panel's top line (40, 540) |
| «single-mode» | Dana picks single-mode | tag "single-mode: room to grow" (60, 500) | (40, 566) |
| «faster» | faster links later | the pulses on link 1 double in rate | = |
| «glass» | the same glass | both pairs glow in the zoom panel | = |
| «pull» | nobody pulls a new cable | a ghost third cable in the riser gets a neutral ✕ | = |
| «climbs» | it climbs between floors | the riser glows | = |
| «riser» | riser rated | the cable's jacket print "OFNR" types along the riser's right side as a tag (300, 236) | (110, 262) |
| «plenum» | or plenum rated | it continues "or OFNP" | = |
| «line» | that's line two | the tracker ticks "The backbone ✓", whole | = |

b6 (exam pin) SAY: "On the exam: the MDF is the main room, with the demarc and the core. An IDF is a floor closet with access switches. Copper in the walls stops at ninety meters, and the backbone between closets is usually fiber."
- pin `{ type: 'exam' }`
- Motion: the backbone, three reasons each with its own small event, the strands, the ratings. Longest quiet ≤ 12 words.
- Phone: the lower lane holds the three reasons as rows, then the strand panel (y 516–640).
### 9 · post — The post office (`post-office`, new; PostTown, Building, LabStrip)
Set from frame 1: an empty two-lane board: the upper lane (desktop y 96–260) will hold the **PostTown** picture, the lower lane
(y 280–430) a simplified MDF → IDF-2 → jacks row drawn with the Building's icons. Phone: PostTown y 90–300, the network row y 330–500.
The tracker shows two ✓ and no pill.

b0 SAY: "If those two names still run together, think of the post office. The main sorting office is the MDF: all the mail from outside arrives there, at one loading dock, and that dock is the demarc. Each neighborhood has its own small branch, and that branch is an IDF."
| cue | said | desktop | phone |
|---|---|---|---|
| «post» | the post office | the envelope StoryGlyph flies in to the left | = |
| «sorting» | the main sorting office | a big building draws at (150, 180), "main office" under it | (90, 180) |
| «MDF» | is the MDF | below it, "MDF" box (150, 350) links up with a dashed line | (90, 400) |
| «outside» | mail from outside | envelopes ride in from the left edge | = |
| «dock» | one loading dock | a dock door on its left wall lights | = |
| «demarc» | that dock is the demarc | the "demarc" tag types under the MDF's left (60, 420) start | (30, 470) |
| «branch» | its own small branch | a small building at (480, 180), "branch" | (270, 180) |
| «IDF» | is an IDF | "IDF-2" box (480, 350), dashed link, whole | (270, 400) |

b1 SAY: "The walk from the branch to each house is horizontal cabling: short, and it stays in one neighborhood. The truck between the branch and the main office is the backbone. It's one route, carrying everybody's mail."
| cue | said | desktop | phone |
|---|---|---|---|
| «walk» | the walk to each house | four houses at x 680–880, y 180, paths draw to them | x 370–510 |
| «horizontal» | horizontal cabling | four jacks under them (y 350) with solid lines from IDF-2; label "horizontal" (650, 410) | (430, 470) |
| «truck» | the truck between them | a truck glyph drives branch → main office (0.9 s) | = |
| «backbone» | is the backbone | the double line IDF-2 → MDF draws, "backbone" (315, 336) | (180, 386) |
| «everybody's» | everybody's mail | four envelopes load onto the truck and it drives again, whole | = |

b2 SAY: "Here's where the picture breaks. A real branch can sort its local mail alone. An IDF's access switch can only do that inside one VLAN. Two PCs in the staff VLAN can talk upstairs, without the MDF. But a staff PC that wants the exam VLAN, or the internet, goes down the backbone, because CoreSW does the routing."
| cue | said | desktop | phone |
|---|---|---|---|
| «breaks» | where it breaks | an amber outline round the branch, tag "where it breaks" (480, 90) | (270, 84) |
| «alone» | sorts local mail alone | an envelope loops house → branch → house | = |
| «inside» | only inside one VLAN | the post picture dims to 30%; the network row to full | = |
| «staff» | two PCs in the staff VLAN | jacks 1 and 2 get "VLAN 10" tags | = (one tag "VLAN 10" over both) |
| «upstairs» | talk upstairs | a dot rides jack 1 → IDF-2 → jack 2 | = |
| «exam» | wants the exam VLAN | jack 4 gets "VLAN 20" | = |
| «down» | goes down the backbone | a dot rides jack 1 → IDF-2 → backbone → MDF (0.9 s) | = |
| «routing» | CoreSW does the routing | "CoreSW routes" tag at the MDF (150, 300); the dot returns to jack 4, whole tag | (90, 352) |

b3 SAY: "So what happens if that backbone breaks? The switch upstairs still has power, and its lights still blink. But the floor has lost the servers, the internet, and every other VLAN. One link takes out a whole floor. The spare pair covers a damaged strand. It doesn't cover a cut through the whole cable, so that route deserves protection too."
| cue | said | desktop | phone |
|---|---|---|---|
| «breaks» | if the backbone breaks | the backbone gets a red ✕ (a real fault) | = |
| «blink» | its lights still blink | IDF-2's port lights keep blinking, tag "power ✓" (480, 420) | (270, 440) |
| «servers» | lost the servers | a grey "servers" chip crosses out at the MDF side (60, 470) start | lower lane (36, 540) |
| «internet» | the internet | "internet" chip (200, 470) | (170, 540) |
| «every» | every other VLAN | "other VLANs" chip (330, 470) | (310, 540) |
| «whole» | a whole floor | all four jacks dim | = |
| «spare» | the spare covers a damaged strand | the second pair lights beside the ✕; the jacks return; the ✕ greys | = |
| «cut» | not a cut through the whole cable | an amber cut mark crosses both pairs; the jacks dim again | = |
| «protection» | the route deserves protection | a conduit outline closes round the cable, whole; the jacks return | = |

b4 SAY: "You'll build this in Lab thirty-five. Floor2PC, up on the second floor, asks for an address. Its broadcast stays in VLAN ten, crosses the backbone to the MDF, and CoreSW sends the answer back up from downstairs."
| cue | said | desktop | phone |
|---|---|---|---|
| «Lab» | Lab 35 | the LabStrip "Lab 35 · step 3 · the second-floor switch" (y 452) | y 576; "Lab 35 · step 3 · floor 2's switch" |
| «Floor2PC» | Floor2PC | jack 1 becomes a PC labelled "Floor2PC" | = |
| «address» | asks for an address | a "DHCP" chip leaves it | = |
| «crosses» | crosses the backbone | the chip rides IDF-2 → MDF (0.8 s); the strip's sub types "DHCP crosses the backbone trunk" | sub "DHCP crosses the trunk" |
| «CoreSW» | CoreSW answers | an "address" chip rides back to Floor2PC (1.0 s) | = |
- Motion: two parallel pictures that build together, then the break, then the lab. Longest quiet ≤ 12 words.
- Phone: PostTown over the network row, both scaled to x 24–516; the LabStrip at y 576 in b4 (b3's chips leave first).
### 10 · rack — What a rack is (`rack-basics`, new; RackElevation, the tracker)
Set from frame 1: an empty **RackElevation** (np-2-4.js) `kind: 'rails'`, 6 U of it drawn large: desktop x 300–660 (inner
width 340), y 100–436 (u 56); phone x 60–480, y 100–460 (u 60). The tracker: dots 1–2 ✓, `teaching: 2`.

b0 SAY: "Line three: the rack. A rack is a metal frame with two or four upright rails, and the rails are drilled, so equipment bolts straight in. Every piece of rack gear has the same front width. Nineteen inches, and that includes its ears, the brackets that bolt to the rails."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | line three | the tracker pill "The rack" | lane pill |
| «frame» | a metal frame | the frame's outline draws round the rails | = |
| «rails» | two or four upright rails | the two rails glow | = |
| «drilled» | drilled | the holes appear down both rails (0.5 s) | = |
| «bolts» | bolts straight in | a 1U switch slides in from the right to U4 and two bolts pop | = |
| «Every» | every piece, the same width | a patch panel slides in at U5, exactly as wide | = |
| «Nineteen» | 19 inches | a dimension line across the front, "19 inches" (480, 84) above the rack | (270, 90) |
| «ears» | includes its ears | the switch's two ears glow; "ear" label with a short leader (250, 270) end-anchored | (270, 490) with a leader up |
| «brackets» | brackets that bolt on | the bolts in the ears turn | = |

b1 SAY: "So a switch from any vendor fits any standard rack. Height has its own unit, the rack unit, written with a capital U. One U is one point seven five inches, about forty-four millimeters. A switch is usually one U. A server, one or two. And a UPS, the battery backup you'll meet next class, is often two or three."
| cue | said | desktop | phone |
|---|---|---|---|
| «vendor» | any vendor | the switch swaps for a different faceplate, same width (0.4 s) | = |
| «Height» | height has its own unit | the U numbers 1–6 type up the left rail | = |
| «capital» | a capital U | a large "U" pops beside the numbers (690, 230) | (270, 490) |
| «One» | one U is 1.75 inches | a bracket on U4's right: "1U = 1.75 in" (690, 270) start | (270, 490) |
| «forty-four» | about 44 mm | "≈ 44 mm" under it (690, 296) | (270, 516) |
| «switch#2» | a switch, one U | tag "switch 1U" (690, 336) | (40, 552) |
| «server» | a server, one or two | "server 1–2U" (690, 366); a 1U server slides in at U3 | (290, 552) |
| «UPS» | a UPS, two or three | "UPS 2–3U" (690, 396); a 2U UPS slides in at U1–2 | (40, 582) |
| «battery» | the battery backup | a battery StoryGlyph pops on the UPS | = |
| «often» | often two or three | the UPS's "2U" and "3U" outlines alternate once, whole | = |

b2 SAY: "Here's where people slip. Forty-two U is the common full-height rack, but forty-two U is not forty-two inches. You have to multiply. Forty-two times one point seven five is seventy-three and a half inches of mounting space, not quite one point nine meters."
| cue | said | desktop | phone |
|---|---|---|---|
| «slip» | where people slip | the big rack leaves; a full 42U rack draws small at the left (x 130–270, y 90–440, u 8.33), numbers 1 and 42 only | x 60–220, y 100–478 (u 9) |
| «common» | the common full height | "42U: full height" (320, 130) start | (250, 130) |
| «inches» | not 42 inches | "42 inches" (320, 180) with a neutral ✕ | (250, 180) |
| «multiply» | multiply | the sum's empty line frames (320, 230) | (250, 230) |
| «times» | 42 × 1.75 | "42 × 1.75 in" types | two lines (250, 230 / 258) |
| «seventy-three» | 73.5 inches | "= 73.5 inches" types (320, 266) | (250, 292) |
| «space» | of mounting space | the bracket beside the rack fills bottom to top | = |
| «nine» | not quite 1.9 m | "≈ 1.87 m" (320, 302), whole | (250, 324) |

b3 SAY: "Keep the two apart like this. Nineteen is how wide a rack is, and it never changes. U is how tall it is, and that's the part you choose."
| cue | said | desktop | phone |
|---|---|---|---|
| «Nineteen» | 19: how wide | a horizontal arrow under the 42U rack, "19 in wide: fixed" (320, 370) | (250, 390) |
| «never» | it never changes | a padlock pops on that line | = |
| «U» | U: how tall | a vertical arrow beside the rack, "U tall: you choose" (320, 410) | (250, 430) |
| «choose» | the part you choose | the rack's top edge slides 42 → 12 → 42 once, starting at once (0.9 s) | = |
- Motion: bolts, gear sliding in, the U ruler, the multiplication, the two arrows. Longest quiet ≤ 12 words.
- Phone: the rack fills y 100–460 with its notes under it; b2–b3 put the 42U rack left and the sums right.
### 11 · types — Four kinds of rack (`rack-types`, new; RackKinds)
Set from frame 1: **RackKinds**, four drawings in perspective-free front + side pairs (each: a front view and a small side view
showing how the gear is held), their slots dashed. Desktop four columns centred x 150 / 370 / 590 / 810, drawings y 100–300, names y
334, notes y 364 / 390. Phone: one kind at a time, large (y 96–400, name y 440, notes y 470 / 498), with four dots at y 610 showing which.
The tracker as before.

b0 SAY: "Racks come in four kinds. The two-post rack is just two rails, and the equipment hangs from its ears. That's fine for light, shallow gear, like patch panels and small switches. Put a deep, heavy server on it, and all that weight pulls on two little brackets."
| cue | said | desktop | phone |
|---|---|---|---|
| «four» | four kinds | the four slots' outlines pop in turn | the four dots |
| «two-post» | the two-post rack | kind 1 draws; "2-post" | = |
| «hangs» | hangs from its ears | in its side view a thin switch hangs from the front rail | = |
| «light» | light, shallow gear | note "light gear" types | = |
| «heavy» | a deep, heavy server | a long server replaces the switch in the side view and tilts 4° (amber) | = |
| «brackets» | pulls on two brackets | the brackets pulse amber; note 2 "not servers" | = |

b1 SAY: "The four-post rack holds the equipment at the front and the back, so servers and heavy gear belong here. But it's an open frame. It has no doors, and nothing to lock."
| cue | said | desktop | phone |
|---|---|---|---|
| «four-post» | the four-post rack | kind 2 draws; "4-post" | kind 1 slides out, kind 2 in |
| «back» | front and back | its side view shows the server held at both ends, level | = |
| «servers» | servers and heavy gear | note "servers, heavy gear" | = |
| «open» | an open frame | a dashed door outline appears and fades | = |
| «lock» | nothing to lock | note 2 "no doors, no lock", whole | = |

b2 SAY: "Give it doors, side panels, and usually a lock, and you have an enclosed cabinet. That's for shared spaces, for security, and for controlling the airflow. Just leave room for the doors to swing, at the front and at the back."
| cue | said | desktop | phone |
|---|---|---|---|
| «doors» | doors | kind 3 draws as a 4-post, then its doors close over it | = |
| «lock» | usually a lock | a padlock on the door | = |
| «enclosed» | an enclosed cabinet | "cabinet" | = |
| «security» | shared spaces, security | note "shared rooms, security" | = |
| «airflow» | controlling the airflow | three air chevrons pass front → back in its side view | = |
| «swing» | room for the doors to swing | both doors swing open 80° in the side view; note 2 "space to open" | = |
| «back» | front and back | the rear door glows, whole | = |

b3 SAY: "And when floor space is tight, there's the wall-mount: a short rack or cabinet that's fixed to a wall, often on a hinge so you can reach the back. Its limits are weight and depth. For a small IDF, this is usually where you start."
| cue | said | desktop | phone |
|---|---|---|---|
| «tight» | floor space is tight | kind 4's wall draws | = |
| «wall-mount» | the wall-mount | the small cabinet pops on the wall; "wall-mount" | = |
| «fixed» | fixed to a wall | two wall bolts pop | = |
| «hinge» | often on a hinge | it swings out from the wall 30° and back | = |
| «limits» | weight and depth | note "mind weight + depth" | = |
| «small» | for a small IDF | note 2 "small IDFs" | = |
| «start» | usually where you start | kind 4 glows, whole | = |

b4 SAY: "Depth catches people out. A switch is shallow, but a server or a UPS can be seventy or eighty centimeters deep. A cabinet made only for network gear may be about sixty. So before you order, find the deepest thing on your list, and leave space behind it for plugs and cables."
| cue | said | desktop | phone |
|---|---|---|---|
| «Depth» | depth catches people out | the four kinds dim to 30%; one large side view frames at x 260–700, y 420–500 with a depth ruler | y 200–400, the kinds leave |
| «shallow» | a switch is shallow | a short bar "switch" | = |
| «seventy» | 70 or 80 cm | a long bar "server / UPS: 70–80 cm" grows past the frame's back edge | = |
| «cabinet» | a cabinet for network gear | the frame's outline glows | = |
| «sixty» | about 60 | the frame's back edge tag "cabinet: 60 cm" | = |
| «deepest» | find the deepest thing | the long bar glows amber | = |
| «behind» | leave space behind it | the frame's back edge slides out to fit the bar plus a "plugs" gap; the amber clears | = |
- Motion: one kind per beat, each with a moving side view; the depth ruler. Longest quiet ≤ 12 words.
- Phone: one kind at a time, large; the depth view alone in b4.
### 12 · sizing — Sizing IDF-2's rack (`rack-sizing`, new; RackElevation, the tracker)
Set from frame 1: a tall empty **RackElevation** with no top yet (`kind: 'rails'`, open at the top, no U total shown): desktop
x 90–410, bottom y 440, u 27 (12 rows to y 116), U numbers up the left; the list column at x 490–900. Phone: x 62–326, U
numbers end-anchored at x 56, bottom y 560, u 37 (12 rows to y 116); the running sum at the right, x 340–516 (≤ 16 characters);
in b4 the sums of steps 1–3 fade except "10U", so the 9U / 12U / 24U tags have that column. Item kinds and their front drawings are in the spec.

b0 SAY: "Let's size the rack for IDF-2. Step one, list everything, and count the boring parts too. A twenty-four-port patch panel is one U. A cable manager, the bar that keeps the cords tidy, one more. The access switch, one. A second cable manager, one. The fiber panel, one. And at the bottom, the UPS takes two."
| cue | said | desktop | phone |
|---|---|---|---|
| «list» | list everything | "1 · list" types at the list's head (490, 120) | (340, 130) |
| «patch» | a 24-port patch panel, 1U | the panel slides in at U7; list row "patch panel 1U" (490, 156) | slides in, its label inside the bar |
| «manager» | a cable manager, 1U | in at U6; "cable manager 1U" (490, 186) | = |
| «switch» | the access switch, 1U | in at U5; "PoE switch 1U" (490, 216) | = |
| «second» | a second cable manager, 1U | in at U4; "cable manager 1U" (490, 246) | = |
| «fiber» | the fiber panel, 1U | in at U3; "fiber panel 1U" (490, 276) | = |
| «bottom» | at the bottom, the UPS, 2U | in at U1–2; "UPS 2U" (490, 306) | = |

b1 SAY: "Step two, add them up. One, two, three, four, five, and two more for the UPS. That's seven U today. And look at which ones they are. Four of those seven are cable managers and the UPS, the things people forget to count."
| cue | said | desktop | phone |
|---|---|---|---|
| «add» | add them up | "2 · add" (490, 346) | (340, 170) |
| «One» | 1, 2, 3, 4, 5 | the rows light from U7 down to U3 at 0.35 s each, a counter 1 … 5 | = |
| «UPS» | two more for the UPS | the UPS lights; the counter jumps 5 → 7 | = |
| «seven» | seven U today | a vertical bracket draws beside U1–7 (x 416–428); the row reads "2 · add: 7U" | "7U" (340, 200) |
| «which» | which ones they are | the panel, switch and fiber panel dim to 40% | = |
| «Four#2» | four of those seven | the two managers and the UPS glow; tag "4 of 7U" (700, 346) | (340, 230) |
| «managers» | cable managers and the UPS | a tick beside each of the three as it is named | = |
| «forget» | the things people forget | the three glow once more, whole | = |

b2 SAY: "Step three, room to grow. Twenty-five to fifty percent is common, because closets fill up faster than anyone plans. Half of seven is about three and a half. In real equipment, that's one more patch panel, one more cable manager, and one more switch. Three U, so the plan is ten."
| cue | said | desktop | phone |
|---|---|---|---|
| «grow» | room to grow | "3 · grow" (490, 380) | (340, 270) |
| «fifty» | 25 to 50% | "+ 25–50%" types beside it | = |
| «Half» | half of 7 is about 3.5 | "7 ÷ 2 ≈ 3.5U" (700, 380) | (340, 298) |
| «real» | in real equipment | the three empty rows above U7 get dashed outlines | = |
| «panel» | one more patch panel | a ghost panel (dashed) at U8 | = |
| «manager» | one more cable manager | a ghost manager at U9 | = |
| «switch» | one more switch | a ghost switch at U10 | = |
| «Three#3» | three U | the row now reads "3 · grow: + 3U" | = |
| «plan» | the plan is ten | "= 10U", whole, with the bracket reaching U10 | (340, 326) |

b3 SAY: "Step four, check the weight and the depth. The heaviest things go at the bottom, so the rack stays stable, and here that's the UPS. Depth is the catch: wall cabinets are shallow. So the UPS has to be a shallow model made for them, or it stands on the floor, right beside the wall cabinet."
| cue | said | desktop | phone |
|---|---|---|---|
| «check» | step four | "4 · weight, depth" (490, 414) | "4 · check" (340, 366) |
| «heaviest» | the heaviest at the bottom | a down arrow beside the rack from U10 to U1 | = |
| «stable» | stays stable | the rack sways 2° and settles upright | = |
| «UPS» | that's the UPS | the UPS glows | = |
| «shallow» | wall cabinets are shallow | a small side view (x 670–900, y 190–290) with the UPS poking 20 units past the back, amber | (340–516, 400–470) |
| «shallow#2» | a shallow model | the UPS bar shrinks to fit; ✓ | = |
| «floor» | or on the floor beside it | a ghost UPS on the floor line beside the cabinet | = |

b4 (predict) SAY: "And step five, buy the next standard size up. The supplier has wall cabinets in nine U, twelve U, and twenty-four U. Your plan says ten. Which one do you order for IDF-2? Think about why the other two are wrong, too."
| cue | said | desktop | phone |
|---|---|---|---|
| «five» | step five | "5 · next size up" (490, 448) | (340, 500) |
| «supplier» | the supplier has | "wall cabinets:" types beside the row (700, 448) | (340, 530) |
| «nine» | 9U | a dashed cabinet top at U9, tag "9U" on the rack's right edge (436, U9's top) | = |
| «twelve» | 12U | one at U12, "12U" | = |
| «twenty-four» | 24U | an arrow upward past the frame's top, "24U ↑" (436, 108) | = |
| «ten» | your plan says ten | the 10U bracket glows | = |
| «other» | why the other two are wrong | the three tags glow in turn | = |
- predict `{ id: 'idf-rack', q: 'IDF-2 needs 7U today and 10U with growth. Which wall cabinet?', options: ['9U', '12U', '24U'], answer: 1, reveal: '9U holds today but not the growth, and 24U is twice what this closet needs. 12U is the next size up from 10U.' }`

b5 SAY: "Twelve U. The nine U cabinet holds today's seven, but not the ten you planned for. The twenty-four U would hold it all, but it's far bigger than this closet needs. Twelve is the next size up, with two U spare. If you rounded up from the plan, and not from today, you've got it. That's line three."
| cue | said | desktop | phone |
|---|---|---|---|
| «Twelve» | twelve U | the 12U cabinet closes round the rack: top and sides draw (sfx chime) | = |
| «nine» | 9U holds only today | the U9 line glows amber with the ghosts at U10 above it; neutral ✕ on "9U" | = |
| «planned» | the ten you planned for | the ghosts at U8–10 glow | = |
| «twenty-four» | the 24U | "24U ↑" glows | = |
| «bigger» | far bigger than needed | neutral ✕ on "24U ↑" | = |
| «next» | the next size up | the 12U top line glows | = |
| «spare» | two U spare | U11–12 get the tag "2U spare" inside the rack | = |
| «rounded» | rounded up from the plan | "10U → 12U" types on row 5 | = |
| «today» | not from today | the "7U" in row 2 greys | = |
| «line» | line three | the tracker ticks "The rack ✓", whole | = |

b6 SAY: "The MDF needs the same five steps, with more equipment in the rack: list, add, grow, check, and round up. We'll work out its total together at the start of next class, and you'll draw it in Lab thirty-six."
| cue | said | desktop | phone |
|---|---|---|---|
| «same» | the same five steps | the list's five heads light in turn | = |
| «equipment» | more equipment | three extra ghost devices stack beside the rack | = |
| «List» | list | head 1 pulses | = |
| «add» | add | head 2 | = |
| «check» | grow, check | head 4 | = |
| «round» | round up | the cabinet's top glows | = |
| «total» | its total, next class | a "= ? U" tag beside the ghosts, "next class" under it | = |
| «Lab» | Lab 36 | the LabStrip "Lab 36 · step 2 · size the MDF's rack" (y 452); drawn whole | y 576, over the rack's lower margin (the rack rises 0; its bottom is y 560) |

b7 (exam pin) SAY: "On the exam: rack gear is nineteen inches wide, and one U is one point seven five inches. A full-height rack is usually forty-two U. Add up every device, leave room to grow, and put the heaviest at the bottom."
- pin `{ type: 'exam' }`
- Motion: seven devices slide in on their names, the count, three ghosts, the check, three offers, the cabinet closing.
  Longest quiet ≤ 12 words.
- Phone: the rack fills y 116–560 at the left (built for portrait first); the running sums at x 336–516; labels inside the bars.
### 13 · aisles — Hot aisle, cold aisle (`hot-cold`, new; RackSide, AisleView, the tracker)
Set from frame 1: **RackSide** (np-2-4.js): one rack cut from the side, its front at the left and its back at the right, three
servers in it, no zone labels yet. Desktop: front zone x 60–330, rack x 340–620, back zone x 630–900, y 100–430; phone:
24–150 / 156–384 / 390–516, y 100–470. The tracker: dots 1–3 ✓, `teaching: 3`.

b0 SAY: "We're past the halfway point, and this next part is the one I'd slow down for. Line four: the air. Every watt that a switch or a server uses ends up as heat. So the fans inside pull cool air in on one side, and push hot air out of the other."
| cue | said | desktop | phone |
|---|---|---|---|
| «halfway» | past the halfway point | the tracker's three ✓ glow | = |
| «slow» | slow down for this one | top-lane chip "slow down here", whole | = |
| «four» | line four | the pill "The airflow" | lane pill |
| «watt» | every watt | a small power bolt enters each server | = |
| «heat» | ends up as heat | wavy heat lines rise in each server (0.8 s) | = |
| «cool» | pull cool air in | straight chevrons move in from the front; label "cool" (195, 460) | (87, 500) |
| «hot» | push hot air out | wavy chevrons move out of the back; label "hot" (765, 460), whole | (453, 500) |

b1 SAY: "The danger is breathing the same air twice. If that hot air finds its way back to the front, the device runs hotter, and its fans speed up. If it still can't cool down, it shuts down to protect itself."
| cue | said | desktop | phone |
|---|---|---|---|
| «danger» | the danger | an amber ring round the rack's front | = |
| «twice» | the same air twice | a wavy stream curls from the back over the rack's top to the front | = |
| «front» | back to the front | the stream reaches the front and joins the intake | = |
| «hotter» | runs hotter | a thermometer glyph beside the middle server rises (amber) | = |
| «fans» | its fans speed up | the fan glyphs spin faster | = |
| «cool» | still can't cool down | the thermometer reaches its red mark | = |
| «shuts» | it shuts down | the middle server goes dark with a red "off" tag (a real fault) | = |

b2 SAY: "So server rooms are laid out in aisles. Here's one from above. The rows of racks stand front to front, and back to back. All the fronts face a cold aisle, where the air conditioning delivers cool air. All the backs face a hot aisle, where the hot air collects and goes back to be cooled again."
| cue | said | desktop | phone |
|---|---|---|---|
| «rooms» | server rooms | two ghost racks slide in beside the first | = |
| «above» | from above | the side view goes to 0; **AisleView** draws (two rows of four racks) | = |
| «front» | front to front | the facing sides get "front" marks and a short arrow between them | = |
| «back» | back to back | the outer sides get "back" | = |
| «cold» | a cold aisle | "cold aisle" types in the middle aisle | = |
| «conditioning» | the air conditioning | the AC box pops at the bottom; straight chevrons run up the cold aisle and into both rows | = |
| «hot» | a hot aisle | "hot aisle" types on both outer aisles; wavy chevrons leave the backs | = |
| «goes» | goes back to be cooled | the wavy stream runs along the outer edges to the AC box | = |

b3 SAY: "One rule covers all of it. Every device breathes in from the cold aisle, and breathes out into the hot aisle. If you remember that one sentence, the next part answers itself."
| cue | said | desktop | phone |
|---|---|---|---|
| «rule» | one rule | a rule card frames in the lower lane (x 60–900, y 474–516, under the AC box) | y 580–640 |
| «in» | in from the cold aisle | "in: cold aisle" types; the cold chevrons brighten | = |
| «out» | out into the hot aisle | "out: hot aisle" types; the hot chevrons brighten | = |
| «sentence» | that one sentence | the card glows | = |

b4 SAY: "Empty rack spaces break that rule. Through an open gap, hot air slips back to the front, and the equipment around the gap breathes it in. So you close each gap with a blanking panel. It's a plain metal plate, usually one or two U tall, and all it does is block the hole."
| cue | said | desktop | phone |
|---|---|---|---|
| «Empty» | empty rack spaces | AisleView goes to 0; the RackSide returns with zone labels "cold aisle" / "hot aisle" and an empty slot in the middle | = |
| «slips» | hot air slips back | a wavy stream passes through the gap to the front (amber) | = |
| «breathes» | the gear breathes it in | it splits into the servers above and below | = |
| «blanking» | a blanking panel | a plate slides into the slot's front; "blanking panel" types on it | = |
| «plain» | a plain metal plate | the stream stops at the plate and turns back | = |
| «two» | one or two U tall | size tags "1U" and "2U" beside the plate | = |
| «block» | it blocks the hole | the front's straight chevrons run clean again, whole | = |
- Motion: air always moves (chevrons), one change per cue. Straight chevrons = cool, wavy = hot: told apart by shape and label,
  never by hue. Longest quiet ≤ 12 words.
- Phone: RackSide and AisleView each fill y 100–560 (portrait first); the rule card at y 580–640.
### 14 · ports — Which way does the switch breathe? (`port-side`, new; RackSide, the tracker)
Set from frame 1: RackSide with zone labels "cold aisle" (left) and "hot aisle" (right), its slots empty except one server at the
bottom; `solo` at 0. The rule card's two halves sit as small tags in the zones: "in" at (195, 460), "out" at (765, 460).

b0 SAY: "Servers are easy: in at the front, out at the back, almost always. Switches are the part people get backwards. On most switches, the ports are at one end, and the fans and power supplies are at the other end. So the air goes straight through, from one end to the other."
| cue | said | desktop | phone |
|---|---|---|---|
| «front» | in at the front | chevrons run through the server, left → right | = |
| «Switches» | switches | the server dims | = |
| «backwards» | people get backwards | a "?" over the empty top slot | = |
| «ports» | the ports at one end | the solo switch draws large (`solo` 1: x 350–610, y 190–290) with its port comb at the left end, "ports" | = (x 166–374) |
| «fans» | fans and power supplies | two fan glyphs and a plug at the right end, "fans + power" | = |
| «air» | the air | a chevron waits at the port end | = |
| «straight» | straight through | one chevron rides through it, end to end | = |
| «end#3» | from one end to the other | a second chevron rides the other way, whole (either is possible) | = |

b1 SAY: "But a switch can be mounted either way round. In a server rack, it often sits at the top with its ports facing the back. That's because the servers' network ports are at the back too, so the patch cords stay short. Now look at where those ports are: in the hot aisle."
| cue | said | desktop | phone |
|---|---|---|---|
| «either» | either way round | the solo switch turns 180° (0.6 s: it squashes to a line and opens the other way) | = |
| «top» | at the top | it shrinks into the top slot, ports at the right | = |
| «back» | ports facing the back | its port comb glows | = |
| «servers'» | the servers' ports are at the back | the server's right end shows its two network ports | = |
| «network» | the network ports | those two ports glow | = |
| «short» | the cords stay short | a short cord joins switch and server at the right | = |
| «look» | look at where they are | an arrow from the comb into the right zone | = |
| «hot» | in the hot aisle | "hot aisle" glows, whole | = |

b2 SAY: "So vendors sell the same switch in two airflow versions. Port-side intake means air comes in at the ports. Port-side exhaust means air goes out at the ports. Read the name slowly, and it tells you: it always describes what happens on the port side."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | two airflow versions | the rack goes to 0; two switches draw one above the other (centres (480, 180) and (480, 330), 72 tall), both with ports at the left | (270, 200), (270, 390) |
| «intake» | port-side intake | the first's label "port-side intake" (480, 128) | (270, 140) |
| «in#2» | in at the ports | chevrons enter at its port end | = |
| «exhaust» | port-side exhaust | the second's label "port-side exhaust" (480, 278) | (270, 330) |
| «out» | out at the ports | chevrons leave at its port end | = |
| «name» | read the name | the words "port-side" in both labels glow | = |
| «describes» | describes the port side | both port combs glow | = |

b3 SAY: "Then there's one question to ask: which aisle do the ports face? If it's the cold aisle, that end has to breathe in, so you want port-side intake. If it's the hot aisle, that end has to blow out, so you want port-side exhaust."
| cue | said | desktop | phone |
|---|---|---|---|
| «question» | one question | "Which aisle do the ports face?" types at the top of the stage (480, 96) | two lines (270, 86 / 112) |
| «cold» | the cold aisle | a "cold aisle" zone tag slides in at the first switch's port end (230, 186) | two lines "cold / aisle" (76, 194 / 218) |
| «breathe» | that end breathes in | its chevrons brighten | = |
| «intake» | port-side intake | the first label gets a ✓ | = |
| «hot» | the hot aisle | a "hot aisle" tag at the second's port end (230, 336) | "hot / aisle" (76, 384 / 408) |
| «blow» | that end blows out | its chevrons brighten | = |
| «exhaust» | port-side exhaust | the second label gets a ✓, whole | = |

b4 (predict) SAY: "Try it. In Brightwater's server rack, the fronts of the servers face the cold aisle. The new switch goes in at the top, with its ports at the back, right beside the servers' ports. Which version do you order? Is it port-side intake, or is it port-side exhaust?"
| cue | said | desktop | phone |
|---|---|---|---|
| «server» | Brightwater's server rack | the pair goes to 0; RackSide returns: two servers, an empty top slot, both zones labelled | = |
| «cold» | the fronts face the cold aisle | the left zone glows | = |
| «top» | the switch goes in at the top | the switch slides into the top slot, no chevrons | = |
| «ports» | its ports at the back | its comb at the right end glows | = |
| «beside» | right beside the servers' ports | the servers' ports glow | = |
| «version» | which version? | a "?" on the switch | = |
| «intake» | port-side intake? | option tag "intake?" (300, 480) | (150, 540) |
| «exhaust» | or port-side exhaust? | option tag "exhaust?" (660, 480), whole | (390, 540) |
- predict `{ id: 'tor-airflow', q: 'The switch\'s ports are at the back of the rack, in the hot aisle. Which version?', options: ['Port-side intake', 'Port-side exhaust', 'Either one works'], answer: 1, reveal: 'Ports in the hot aisle must blow out: port-side exhaust. The power-supply end, in the cold aisle, breathes in.' }`

b5 SAY: "Port-side exhaust. The ports face the hot aisle, so that end has to blow out. The power supply end is in the cold aisle, and that's where it breathes in. Notice the order: the aisle first, then the model. If that's how you got there, you've already got the hard part of airflow."
| cue | said | desktop | phone |
|---|---|---|---|
| «exhaust» | port-side exhaust | "exhaust?" becomes "exhaust ✓" (sfx chime); "intake?" fades | = |
| «blow» | that end blows out | wavy chevrons leave the comb into the right zone | = |
| «supply» | the power supply end | the left end glows | = |
| «breathes» | it breathes in | straight chevrons enter there | = |
| «order» | notice the order | two small steps type: "1 aisle" (60, 480) | (40, 580) |
| «model» | then the model | "2 model" (150, 480) | (150, 580) |
| «hard» | the hard part | the whole rack's air runs left → right | = |

b6 SAY: "And if someone orders the wrong one? The ports still work, so nobody notices. But the switch is breathing the servers' exhaust, the hottest air in the room, and it runs hot. No setting fixes that. The direction comes from the fans and power supplies fitted in it. Vendors color-code them differently, so don't learn the colors. Read the model number."
| cue | said | desktop | phone |
|---|---|---|---|
| «wrong» | the wrong one | the switch's label flips to "intake" (amber); its chevrons reverse | = |
| «work» | the ports still work | its port lights keep blinking, "link ✓" | = |
| «breathing» | breathing the servers' exhaust | wavy chevrons go from the right zone into the comb | = |
| «hottest» | the hottest air in the room | the wavy lines in the right zone thicken | = |
| «hot» | it runs hot | the thermometer climbs; a red "hot" tag (a real fault) | = |
| «setting» | no setting fixes that | a gear glyph with a neutral ✕ | = |
| «fans» | from the fans and power supplies | the switch's left end (fans + power) glows | = |
| «Vendors» | vendors color-code them | two loose fan modules with different tabs appear beside the switch | = |
| «colors» | don't learn the colors | their tabs swap once; a neutral ✕ on them | = |
| «model» | read the model number | a small label plate on the switch, "model no.", glows, whole | = |

b7 SAY: "IDF-2 has no aisles, only a cabinet on a wall, but the idea holds. Keep the intake and exhaust sides clear. Don't let cable bundles block the vents. And give the closet itself some ventilation, because a closed cupboard heats up quickly. That's line four. On page four, there's an airflow checker: try all four combinations."
| cue | said | desktop | phone |
|---|---|---|---|
| «cabinet» | a cabinet on a wall | the server rack goes to 0; the 12U wall cabinet (side view) draws on a wall line inside a closet outline | = |
| «idea» | the idea holds | the tags "in" and "out" return at its two sides | = |
| «clear» | both sides clear | chevrons run through; two "clear" brackets at the sides | = |
| «bundles» | cable bundles | a cable bundle drops across the vent (amber), then moves aside | = |
| «ventilation» | ventilation | a vent opens in the closet wall; the wavy air leaves through it | = |
| «quickly» | heats up quickly | the closet's thermometer falls back | = |
| «line» | line four | the tracker ticks "The airflow ✓" | = |
| «checker» | an airflow checker | page tag "page 4: airflow checker" (480, 490) | (270, 600) |

b8 (exam pin) SAY: "On the exam: ports in the cold aisle, port-side intake. Ports in the hot aisle, port-side exhaust. And blanking panels stop hot air from circling back to the front through the empty rack spaces."
- pin `{ type: 'exam' }`
- Motion: the turn, the mount, two versions, one question, the guess, the wrong order, the small closet. Longest quiet ≤ 12 words.
- Phone: RackSide y 100–470 with the option tags at y 540 and the two steps at y 580; the two versions stacked.
### 15 · panel — The patch panel (`patch-panel`, new; PanelStrip, WallCable, LabStrip, the tracker)
Set from frame 1: **PanelStrip** (local, np-2-4c.js): a 24-port copper panel seen from the front, empty of labels: desktop x
76–884, y 110–190, ports at a 32 pitch with numbers 1–24 under them (19 units); phone two rows of 12 (x 36–504, pitch 39, rows
y 120 and y 190). Under it an empty stage (desktop y 220–516, phone y 230–640). Tracker: dots 1–4 ✓, `teaching: 4`.

b0 SAY: "Line five: the panels, where the cables end. A copper patch panel has twenty-four or forty-eight numbered RJ45 jacks across the front. Turn it around. On the back, each horizontal cable is punched down, which means its eight wires are pressed into metal slots with a punch-down tool."
| cue | said | desktop | phone |
|---|---|---|---|
| «five» | line five | the pill "The panels" | lane pill |
| «twenty-four» | 24 or 48 jacks | the ports light left to right (0.6 s); "24 or 48 ports" (480, 230) | (270, 250) |
| «Turn» | turn it around | the strip flips (squash and open, 0.6 s): its back shows 24 slot blocks | = |
| «punched» | each cable is punched down | a horizontal cable comes up from below to block 1; "punched down" types (300, 300) start | (40, 320) |
| «eight» | its eight wires | the cable's end fans into eight wires over a zoomed block (x 60–280, y 320–480) | (40–240, 350–500) |
| «pressed» | pressed into metal slots | the wires drop into the slots, left to right (0.6 s) | = |
| «tool» | with a punch-down tool | the tool glyph presses the last one, whole, "punch-down tool" | = |

b1 SAY: "Those slots are called one-ten contacts. When the tool pushes a wire in, the metal cuts through its plastic coat and grips the copper. So match the tool to the end of the cable. For the back of a panel, it's the punch-down tool. For putting a plug on a cord, it's a crimper."
| cue | said | desktop | phone |
|---|---|---|---|
| «one-ten» | 110 contacts | "110 contacts" types under the zoomed block (170, 506) | (140, 526) |
| «cuts» | cuts through the plastic coat | one slot enlarges: the coat splits, the copper shows | = |
| «grips» | grips the copper | the slot closes on it, ✓ | = |
| «match» | match the tool to the end | two pairs frame at the right (x 340–880, y 330 / 420) | y 556 / 604, one line each |
| «end» | the end of the cable | the cable's end glows | = |
| «panel» | the back of a panel | pair 1: a panel block + the punch-down tool | "panel → punch-down" |
| «plug» | a plug on a cord | pair 2: an RJ45 plug (np-1-5 Plug) | "plug →" |
| «crimper» | a crimper | + a crimper glyph, whole | "crimper" |

b2 SAY: "So why not plug the wall cable straight into the switch? There are three reasons. The first is the copper itself. Wall cable is solid: great over distance, but bend it back and forth and it cracks. Patch cords are stranded, lots of thin wires that flex. The panel holds the solid cable still, and the cords do the moving."
| cue | said | desktop | phone |
|---|---|---|---|
| «straight» | straight into the switch? | the strip shows its front again; a dashed wall cable bypasses it to a switch with a "?" | = |
| «three» | three reasons | three numbered slots at x 60, y 300 / 370 / 440 | y 300 / 330 / 360 at x 40 |
| «solid» | solid wall cable | slot 1 "solid vs stranded" types; at its right a cable end with one thick wire | cable ends at y 420–540 |
| «cracks» | it cracks | the solid wire bends twice and a crack mark appears (amber) | = |
| «stranded» | patch cords are stranded | a second end with seven thin wires | = |
| «flex» | thin wires that flex | it bends and springs back, ✓ | = |
| «still» | the solid cable stays still | the dashed bypass goes; the wall cable sits behind the panel with a padlock | = |
| «moving» | the cords do the moving | the cord in front sways, whole | = |

b3 SAY: "The second reason is change. Say the PC in room two fourteen moves to room two eighteen. Room two eighteen has its own cable, already on the panel. So in IDF-2 you move one patch cord, or, if that port is already patched, nothing at all."
| cue | said | desktop | phone |
|---|---|---|---|
| «change» | change | slot 2 "moves = one cord" types | = |
| «fourteen» | room 214 | port 1 lights; tag "214" above it; a cord runs port 1 → switch | = |
| «eighteen» | to room 218 | a PC slides from "214" to "218" under the strip; port 9 lights | = |
| «own» | its own cable, on the panel | port 9's wall cable glows behind the panel | = |
| «move» | you move one patch cord | the cord's panel end hops from port 1 to port 9 (0.6 s) | = |
| «nothing» | or nothing at all | a ghost cord at port 9 shows it already patched, whole | = |

b4 SAY: "The third reason is order. Every port gets a label that means something. Take two A, zero seven. That's floor two, panel A, port seven. Our second floor has eight rooms with two jacks each, so sixteen ports are in use, and eight stay free. In Lab thirty-five, you'll write that whole map."
| cue | said | desktop | phone |
|---|---|---|---|
| «order» | order | slot 3 "labels" types | = |
| «two» | 2A-07 | the big label "2A-07" (mono 40) at (620, 330) | (270, 440) |
| «floor» | floor 2 | "2" gets a bracket and "floor 2" | = |
| «panel» | panel A | "A" gets "panel A" | = |
| «port#2» | port seven | "07" gets "port 7"; port 7 on the strip lights | = |
| «eight» | eight rooms | eight brackets of two ports each pop along the strip | = |
| «sixteen» | 16 ports in use | ports 1–16 light; "8 rooms × 2 = 16" (620, 420) | (270, 530) |
| «eight#2» | eight stay free | ports 17–24 get dashed outlines; "8 spare" | = |
| «Lab» | Lab 35 | the LabStrip "Lab 35 · step 6 · label the panel" (y 452); slots 1–3 and the PC have left | y 576 |
| «map» | the whole map | the strip's sub types "24 rows: label, room, switch port", whole | sub "24 rows: label, room, port", whole |

b5 SAY: "And one thing a patch panel isn't. It has no power and no electronics. So it can't boost a weak signal, and it can't turn copper into fiber. It's a tidy, labeled place for cables to end. That's all it is, and that's plenty."
| cue | said | desktop | phone |
|---|---|---|---|
| «isn't» | what it isn't | the label, the count and the LabStrip leave; "not:" frames (60, 320) | (40, 320) |
| «power» | no power, no electronics | a power bolt with a neutral ✕ | = |
| «boost» | can't boost a signal | a small wave enters and leaves the same height; "no boost" | = |
| «turn» | can't turn copper into fiber | "copper in, copper out" types | = |
| «tidy» | a tidy, labeled place | the strip's 24 labels light in a wave | = |
| «end» | for cables to end | the horizontal cables behind the strip glow | = |
- Motion: the flip, the punch, the bend test, the moved cord, the label taken apart. Longest quiet ≤ 12 words.
- Phone: the panel as two rows of 12 at the top; one picture at a time under it.
### 16 · fpanel — The fiber distribution panel (`fiber-panel`, new; FiberBox, the tracker)
Set from frame 1: **FiberBox** (local, np-2-4c.js): a 1U fiber enclosure seen from above with its lid open. Desktop: x 80–880, y
120–400, back at the left, front (adapters) at the right; phone: x 40–500, y 96–500, back at the top, front at the bottom. Its
clamp, tray, cassette and adapters are at 0. Tracker as before.

b0 SAY: "The backbone needs the same service for glass. That's the fiber distribution panel, or fiber patch panel. It's the same job with more protection, because three things hurt fiber: being pulled, being bent too tightly, and dust."
| cue | said | desktop | phone |
|---|---|---|---|
| «glass» | the same for glass | the backbone cable's end slides in to the box's back | = |
| «distribution» | fiber distribution panel | "fiber distribution panel (FDP)" types over the box (480, 100) | (270, 84) |
| «protection» | more protection | the box's walls glow | = |
| «pulled» | being pulled | chip "pulling" in the lower lane (200, 470) | (110, 552) |
| «bent» | bent too tightly | chip "tight bends" (440, 470) | (270, 552) |
| «dust» | and dust | chip "dust" (680, 470), whole | (430, 552) |

b1 SAY: "Follow the backbone cable in. First, it's clamped at the back of the box, so if somebody tugs on the cable, the pull stops at the clamp and never reaches the glass."
| cue | said | desktop | phone |
|---|---|---|---|
| «Follow» | follow the cable in | a dot runs along the cable to the box | = |
| «clamped» | clamped at the back | the clamp closes on the cable (sfx click); "clamp" label | = |
| «tugs» | somebody tugs | the cable outside jerks back twice | = |
| «stops» | the pull stops at the clamp | the inside stays still; chip "pulling" gets a ✓ | = |

b2 SAY: "Next, each strand needs a connector. Usually, that's a pigtail: a short piece of fiber with a connector already fitted on one end, in a factory. An electric arc melts the pigtail and the strand together, end to end. That's called fusion splicing, and it leaves one continuous piece of glass."
| cue | said | desktop | phone |
|---|---|---|---|
| «strand» | each strand | the cable opens into four strands inside the box | = |
| «pigtail» | a pigtail | a short fiber with an LC end appears by strand 1; "pigtail" label | = |
| «connector#2» | with a connector | the LC end glows | = |
| «factory» | fitted in a factory | a small "factory-made" tag beside it | = |
| «arc» | an electric arc | a small spark between the two ends (0.5 s) | = |
| «melts» | melts them together | the gap closes to one line | = |
| «fusion» | fusion splicing | "fusion splice" label at the join | = |
| «one#2» | one continuous piece | a light pulse runs through the join | = |

b3 SAY: "There's a quicker way. The cable can arrive with MPO connectors already on it, that's the wide plug that carries many fibers at once. It clicks into a cassette, a small box that splits it out into ordinary LC ports."
| cue | said | desktop | phone |
|---|---|---|---|
| «quicker» | a quicker way | the spliced strands dim; a second cable end appears | = |
| «MPO» | MPO connectors | an MPO plug (np-1-5 Plug `mpo`) with its label | = |
| «many» | many fibers at once | its row of fiber dots lights | = |
| «cassette» | a cassette | the plug clicks into a small box (sfx click); "cassette" | = |
| «splits» | splits it into LC ports | twelve thin lines fan out to a row of LC ports | = |

b4 SAY: "Back to the splices. They sit in splice trays, and the spare length lies in wide, gentle loops. That's because every fiber has a minimum bend radius. Bend it tighter than that, and light leaks out of the curve, or the glass breaks."
| cue | said | desktop | phone |
|---|---|---|---|
| «splices» | back to the splices | the cassette leaves; the strands return to full | = |
| «trays» | splice trays | the tray draws round the splices; "splice tray" | = |
| «loops» | wide, gentle loops | the slack coils into two wide loops (0.8 s) | = |
| «radius» | minimum bend radius | a radius line in one loop, "min. bend radius" | = |
| «tighter» | tighter than that | a ghost loop shrinks (amber) | = |
| «leaks» | light leaks out | small light rays escape at its curve | = |
| «breaks» | or the glass breaks | the ghost loop snaps and leaves, whole; chip "tight bends" gets a ✓ | = |

b5 SAY: "On the front, there are LC or SC adapters. A short fiber patch cord goes from there to the switch's SFP, the small transceiver you met in chapter one point five. And a door covers the front, because dirt on the end of a fiber is one of the most common causes of a bad link."
| cue | said | desktop | phone |
|---|---|---|---|
| «front» | on the front | the adapters pop along the front edge; "LC / SC" | = |
| «cord» | a short fiber patch cord | it draws from an adapter to an SFP glyph (np-1-5 Optic) at the frame's right (880, 460) | (450, 540) |
| «SFP» | the switch's SFP | "SFP" label | = |
| «transceiver» | the small transceiver | the SFP slides into a switch port | = |
| «door» | a door covers the front | the door closes over the adapters (0.5 s) | = |
| «dirt» | dirt | a speck drops onto the fiber's end | = |
| «end» | on the end of a fiber | an end zoom (r 44) shows the speck on the core | = |
| «causes» | a common cause of bad links | the speck blocks a light ray; chip "dust" gets a ✓ | = |

b6 SAY: "So picture this. Someone unplugs a fiber cord, plugs it back in, and now that link shows high loss. Don't start by swapping parts. Look at the connector's end first, and clean it. In practice, we inspect and clean every fiber end before it goes in."
| cue | said | desktop | phone |
|---|---|---|---|
| «unplugs» | unplugs a fiber cord | the cord pulls out of the adapter | = |
| «back» | plugs it back in | it returns; the link light turns amber | = |
| «loss» | high loss | the light through it dims to a thin ray, "high loss" | = |
| «swapping» | don't swap parts first | a "new SFP?" tag with a neutral ✕ | = |
| «end» | look at the end first | the end zoom with its speck returns | = |
| «clean» | and clean it | a wipe passes; the speck goes; the ray is full again, ✓ | = |
| «inspect» | inspect and clean first | "inspect, clean, connect" types | = |
| «goes» | before it goes in | the cord slides in, whole | = |

b7 SAY: "Now put the two side by side. The copper panel is punched down at the back, with RJ45 at the front, for the horizontal cables. The fiber panel has splices or cassettes at the back, with LC or SC at the front, for the backbone. IDF-2 gets one of each. That's line five."
| cue | said | desktop | phone |
|---|---|---|---|
| «side» | side by side | FiberBox shrinks to the right half; PanelStrip's back and front draw small in the left half (x 60–450 / 510–900) | stacked: y 100–300 / 330–530 |
| «punched» | punched down at the back | "back: punched down" | = |
| «RJ45» | RJ45 at the front | "front: RJ45" | = |
| «horizontal» | for horizontal cables | "for: horizontal copper" | = |
| «splices» | splices or cassettes | "back: splices / cassette" | = |
| «LC» | LC or SC | "front: LC / SC" | = |
| «backbone» | for the backbone | "for: the backbone" | = |
| «line» | line five | the tracker ticks "The panels ✓", whole | = |

b8 SAY: "One more word on those cable managers from the rack. They aren't there to look pretty. A tangle of cords blocks the airflow you just planned, and it makes it easy to pull out the wrong one."
| cue | said | desktop | phone |
|---|---|---|---|
| «managers» | those cable managers | the two panels leave; a rack slice draws (panel, manager, switch) with cords tidy in the manager | = |
| «pretty» | not for looks | the manager glows | = |
| «tangle» | a tangle of cords | the cords fall out into a tangle over the switch (amber) | = |
| «blocks» | blocks the airflow | chevrons stop against the tangle | = |
| «easy» | makes it easy | a hand reaches into the tangle | = |
| «wrong» | pull out the wrong one | a hand pulls one cord and another port's light goes out, whole | = |
- Motion: the cable walks through the box: clamp, splice, tray, front, door; the dirty end; the pair; the tangle. Longest
  quiet ≤ 12 words.
- Phone: the box stands upright (back at the top), so the walk runs downward; chips at y 552.
### 17 · locks — Who can touch it? (`lock-down`, new; LockLayers, the storeroom, the tracker)
Set from frame 1: a **switch in an open rack** (RackElevation slice, 3 U) at the centre (desktop x 330–630, y 200–330; phone x 90–450, y
200–330), with its uplink, a trunk port, a patch panel above it, and its console port labelled lightly. Tracker: dots 1–5 ✓,
`teaching: 5`.

b0 SAY: "Last line: the lock. You've spent whole chapters on settings that keep people out of the network. Almost all of them assume one thing: that the attacker can't reach the equipment itself."
| cue | said | desktop | phone |
|---|---|---|---|
| «lock» | the lock | the pill "The lock" | lane pill |
| «settings» | settings that keep people out | three shield tags stand in front of the switch: "passwords", "VLANs", "802.1X" (330 / 480 / 630, 400) | (100 / 270 / 440, 400) |
| «assume» | they assume one thing | the shields glow | = |
| «attacker» | the attacker can't reach it | a person glyph walks round the shields to the rack (0.9 s) | = |

b1 SAY: "Now picture somebody standing right at the switch. They can unplug the uplink. They can plug a laptop into a trunk port, or a rogue access point into the patch panel. And they can plug into the console port."
| cue | said | desktop | phone |
|---|---|---|---|
| «standing» | standing at the switch | the shields fade; the person stands beside the rack | = |
| «unplug» | unplug the uplink | the uplink cord drops; its light goes out | = |
| «laptop» | a laptop into a trunk port | a laptop plugs into the trunk port; tag "trunk" | = |
| «rogue» | a rogue access point | an AP glyph appears; tag "rogue AP" | = |
| «patch» | into the patch panel | it clicks into the panel's free jack | = |
| «console» | the console port | the console port glows with a thin cable | = |

b2 SAY: "That console port surprises people. Cisco devices have an official password recovery procedure. Somebody at the console restarts the device, interrupts the startup, and tells it to ignore its saved configuration, passwords and all. Then they set new ones. So a password alone won't stop a person who's standing next to the switch."
| cue | said | desktop | phone |
|---|---|---|---|
| «surprises» | it surprises people | the console port pulses with a "!" | = |
| «recovery» | password recovery | a four-step rail frames under the rack: 1–4 empty (y 400–500) | y 400–560 |
| «restarts» | restarts the device | "1 restart"; the switch goes dark and back | = |
| «interrupts» | interrupts the startup | "2 interrupt" | = |
| «ignore» | ignore its saved configuration | "3 ignore the saved config"; a padlock on the switch opens | = |
| «new» | set new ones | "4 set new passwords" | = |
| «alone» | a password alone | the "passwords" shield reappears and greys | = |
| «standing» | a person standing there | the person glows | = |

b3 SAY: "So protect it in layers, from the outside in. First, a locked room, with badge access that records who came in. A shared key can't tell you that. Next, a lockable cabinet, with front, back, and sides. Then blank covers on the unused ports, and cords that latch. And in the MDF, add a camera."
| cue | said | desktop | phone |
|---|---|---|---|
| «layers» | in layers | the attack picture leaves; **LockLayers**: three nested outlines draw (x 200–760, y 100–420), the switch in the middle | (x 30–510, y 100–480) |
| «room» | a locked room | the outer outline turns solid with a door; "1 room" | = |
| «badge» | badge access | a keycard glyph at the door; a small log line "who + when" | = |
| «shared» | a shared key | a key glyph with a neutral ✕ | = |
| «cabinet» | a lockable cabinet | the middle outline turns solid with a padlock; "2 cabinet" | = |
| «blank» | blank covers on unused ports | the ports' empty jacks get covers; "3 ports" | = |
| «latch» | cords that latch | a latch closes on a cord | = |
| «camera» | a camera in the MDF | a camera glyph at the room's corner, whole | = |

b4 SAY: "One warning: locked doesn't mean sealed. A solid door keeps people out, but it also keeps the heat in. So cabinet doors are usually perforated, full of small holes. People can't reach through, and the air still can."
| cue | said | desktop | phone |
|---|---|---|---|
| «sealed» | not sealed | the layers fade; two cabinet doors side by side (centres 300 and 660, y 120–420) | (150 / 390, y 120–420) |
| «solid» | a solid door | door 1 fills in | = |
| «heat» | keeps the heat in | wavy lines pile up behind it (amber); "solid: hot" | = |
| «perforated» | perforated | door 2's holes appear; "perforated" | = |
| «reach» | people can't reach through | a hand stops at the door | = |
| «air» | the air still can | chevrons pass through the holes, ✓, whole | = |

b5 SAY: "IDF-2 shows why it matters. The only space for it upstairs is a storeroom that's shared with the cleaning supplies. So Dana orders a twelve U wall cabinet that locks, with perforated doors. Only IT and the practice manager hold a key. And there's a sign-in sheet on the storeroom door."
| cue | said | desktop | phone |
|---|---|---|---|
| «matters» | why it matters | the doors fade; the tag "IDF-2" pops top-left (60, 96) | (40, 90) |
| «storeroom» | a storeroom | the **storeroom** draws: walls x 180–780, y 110–430, a door at the left | x 30–510, y 100–480 |
| «cleaning» | the cleaning supplies | shelves with bottles, a mop and a bucket at the right | = |
| «twelve» | a 12U wall cabinet | the cabinet draws on the back wall | = |
| «locks» | that locks | its padlock closes | = |
| «perforated» | perforated doors | its door's holes appear; chevrons pass | = |
| «key» | IT and the practice manager | two key tags: "IT", "practice manager" | (36, 520), (110, 520) |
| «sign-in» | a sign-in sheet | a sheet on the storeroom door | = |

b6 SAY: "Now the mop can't catch a cord, and a curious visitor can't get to the console. In Lab thirty-seven, next class's homework, you'll put a password on that console as well, so there's a lock on the door and one behind it. And that's line six. Our order sheet is full."
| cue | said | desktop | phone |
|---|---|---|---|
| «mop» | the mop | the mop tips over and stops at the cabinet | = |
| «visitor» | a curious visitor | a person glyph stops at the padlock | = |
| «Lab» | Lab 37 | the LabStrip "Lab 37 · console password" (y 452); the storeroom's floor sits above it | y 576 |
| «console#2» | on that console as well | a second padlock on the console port, seen through the holes | = |
| «behind» | one behind it | both padlocks glow | = |
| «six» | line six | the tracker ticks "The lock ✓" | = |
| «full» | the sheet is full | all six dots glow in turn, whole | = |

b7 (exam pin) SAY: "On the exam: physical access gets around most network security. In a shared space, the best choice is a lockable cabinet with perforated doors. It keeps people out, and it still lets the air through."
- pin `{ type: 'exam' }`
- Motion: the walk around the shields, four attacks, four recovery steps, three layers, two doors, the storeroom. Longest
  quiet ≤ 12 words.
- Phone: one picture at a time in y 100–560; the recovery steps as a list; the LabStrip at y 576 in b6.
### 18 · final — The finished order sheet (`closet-final`, new; DecisionsCard, Building, PairCards)
Set from frame 1: the tracker's line (six ✓) fades as the **order sheet** from path b6 grows back (desktop box [120, 90, 840, 446], six
rows at a 54 pitch, aids start-anchored at x 360; phone box [24, 96, 516, 520], two lines per row at a 64 pitch), title "Order sheet: floor 2".

b0 SAY: "Here's the order sheet, with every line filled in. Where: a closet in the middle of the floor, with every jack under sixty meters away. Backbone: two pairs of single-mode fiber. Rack: a twelve U wall cabinet. Airflow: clear sides and a vent. Panels: one copper, one fiber. Lock: perforated doors, and two key holders."
| cue | said | desktop | phone |
|---|---|---|---|
| «sheet» | the order sheet | the sheet's six ✓ pop in turn | = |
| «middle» | in the middle of the floor | row 1's aid "IDF-2, mid-floor" types | line 2 of row 1 |
| «sixty» | every jack under 60 m | it finishes " · jacks < 60 m" | = |
| «pairs» | two pairs of single-mode | row 2 "2 pairs single-mode fiber" | = |
| «twelve» | a 12U wall cabinet | row 3 "12U wall cabinet" | = |
| «sides» | clear sides and a vent | row 4 "clear sides + vent" | = |
| «copper» | one copper, one fiber | row 5 "1 copper + 1 fiber" | = |
| «perforated» | perforated doors | row 6 "perforated door" | = |
| «key» | two key holders | it finishes " · 2 keys", whole | = |

b1 SAY: "And that first idea, one long copper cable? Now you can say exactly what's wrong with it, and what replaces it. One hundred twenty meters is too far for copper. So it becomes short copper runs on the floor, and fiber down to the main room. That's the second floor, planned."
| cue | said | desktop | phone |
|---|---|---|---|
| «long» | one long copper cable | the sheet goes to 0; the Building draws with the struck 120 m route | = |
| «wrong» | what's wrong with it | the route turns amber past its 90 m point | = |
| «replaces» | what replaces it | a dashed closet ghost appears mid-floor | = |
| «far» | too far for copper | "120 m > 90 m" in the lower lane | = |
| «short» | short copper runs | the route goes; IDF-2 and its eight runs draw | = |
| «fiber» | fiber down to the main room | the backbone draws to the MDF | = |
| «second» | the second floor, planned | floor 2 glows (sfx chime) | = |

b2 SAY: "Four pairs to keep apart. MDF and IDF: the main room, and a floor closet. Horizontal and backbone: closet to wall jack, and closet to closet. Patch panel and fiber panel: punched-down copper, and spliced fiber. Intake and exhaust: air comes in at the ports, or goes out at the ports."
| cue | said | desktop | phone |
|---|---|---|---|
| «pairs» | four pairs | the Building goes to 0; four **PairCards** frame at y 96 / 196 / 296 / 396 (x 120–840, 88 tall; each half = a 64 × 56 picture + two text lines) | y 84 / 224 / 364 / 504 (128 tall), halves stacked |
| «main» | the main room | card 1 left: the demarc + core picture, "MDF" / "main room" | = |
| «closet» | a floor closet | card 1 right: the small closet, "IDF" / "floor closet" | = |
| «jack» | closet to wall jack | card 2 left: closet → jack, "horizontal" / "closet to jack" | = |
| «closet#4» | closet to closet | card 2 right: closet ↔ MDF, "backbone" / "closet to closet" | = |
| «copper» | punched-down copper | card 3 left: a 110 block, "patch panel" / "punched-down copper" | = |
| «spliced» | spliced fiber | card 3 right: a splice loop, "fiber panel" / "spliced fiber" | = |
| «in» | in at the ports | card 4 left: chevrons into a port comb, "intake" / "in at the ports" | = |
| «out» | out at the ports | card 4 right: chevrons out of it, "exhaust" / "out at the ports", whole | = |
- Motion: the aids type on their words, the long cable becomes the plan, eight card halves with pictures. Longest quiet ≤ 12 words.
- Phone: the sheet y 96–520; the building y 100–492; the four cards y 84–632 (the frame, no empty half).
### 19 · next — The map, done (`part-map` closing)
visual: `CHAPTER_2_4_MAP`, current 0, doneCues ['d1' … 'd6'], moveCue 'move', nextItemCues ['n1' … 'n5'], brightenCues { done0: 0, run1: 1 }.

b0 SAY: "Here's the map again. Today: one cable from the desk to the core, the MDF and the IDF, racks, airflow, patch panels and fiber panels, and locks. All six done."
| cue | said | desktop | phone |
|---|---|---|---|
| «map→here» | the map | the cards | = |
| «cable→d1» | desk to core | tick on item 1 | = |
| «MDF→d2» | the MDF and the IDF | tick item 2 | = |
| «racks→d3» | racks | tick item 3 | = |
| «airflow→d4» | airflow | tick item 4 | = |
| «patch→d5» | patch and fiber panels | tick item 5 | = |
| «locks→d6» | locks | tick item 6, whole | = |
| «done→done0» | all six done | Part 1's card glows, whole (sfx pop) | = |

b1 SAY: "Next class: keeping it running. Battery backup with a UPS, then power, with its watts, volts, and amps. Then temperature and humidity, fire protection, and a whole closet, planned from start to finish."
| cue | said | desktop | phone |
|---|---|---|---|
| «Next→move» | next class | "You are here" moves to Part 2 | Part 1 folds, Part 2 opens |
| «running→run1» | keeping it running | Part 2's card brightens | = |
| «UPS→n1» | a UPS | "UPS" lights | = |
| «power→n2» | power | "Power: PDUs, amps, volts" | = |
| «temperature→n3» | temperature and humidity | "Temperature and humidity" | = |
| «fire→n4» | fire protection | "Fire" | = |
| «closet→n5» | a whole closet, planned | "Planning a closet" | = |
- Motion: a tick per topic, the move, a light per next topic. Longest quiet ≤ 12 words.
- Phone: Part 1's card with its six ticks, then Part 2's card opens with its five topics.
### 20 · homework — Homework (`class-plan` homework + `labPanel`, Lab 35)
rowCues: ['p', 'l35', 'next']; previewRows: true; sub: { d: 'About 1½ hours · 2 evenings', p: 'About 1½ hours · 2 evenings' },
subCue 'evenings0'; pagesDesc: [['Evening 1 · about 40 min', 'forty0'], ['p3: the rack', 'three0'], ['p4: airflow checker',
'checker0']]; lineCues { l35: { desc: 'd35', opens: 'o35' } }; labDesc { 'ch2-4-two-closets': 'Evening 2 · a second closet' };
videoShort { 2: 'Power, climate, and fire' }; rowPulse { ans0: 'p', back1: 'l35', file1: 'l35', from1: 'l35', know3: 'l35', wire3: 'l35', ver3: 'l35', keep1: 'l35', fiber3: 'l35', real3: 'l35',
power4: 'next', opens4: 'next', there4: 'next' }; descAppend { l35: { d: [['saves brightwater-2-4-closets.pkt · keep it',
'saves1', 1]], p: [[' → …2-4-closets.pkt', 'saves1', 1]] }, next: { d: [[' · Lab 36 opens your Lab 35 file', 'opens4']] } };
phoneOpens { l35: 'opens …2-3-secure.pkt' }; rowDesc { next: { p: ['Power, climate, and fire', 'Lab 36 opens your Lab 35 file']
} }. No footNote (teach.js draws none under a labPanel). labPanel { lab: 'ch2-4-two-closets', title: "What you'll do in Lab 35",
titleCue: 'find2', outlineCue: 'checker0', previewItems: true, items: [['1 · Find the MDF (Physical tab)', 'find2b'], ['2 · CoreSW Gi0/2:
a trunk', 'trunk2'], ['3 · Add IDF2SW + Floor2PC', 'add2'], ['4 · Move it to its own closet', 'move2'], ['5 · Sort the cables', 'sort2'],
['6 · Write the panel map', 'write2']], notes: [['In the lab the backbone is copper', 'copper3'], ['No closet button? Rename it', 'rename3',
's4']] }. Geometry from teach.js: desktop two columns × 3 items (y 388 / 424 / 460) with note 1 as the left footer and note 2 in the
right column, both y 496; phone items at y 416 + 31 n (last 571), notes at y 602 and 629 (≤ 640), panel bottom 646. Evenings: pages 1–6 ≈
42 min; Lab 35 50 min; ≈ 92 min = "about an hour and a half".

b0 SAY: "That's today's class. Your homework is about an hour and a half, so split it over two evenings. Evening one: read pages one to six, about forty minutes. On page three, size the rack yourself before you read the answer. And on page four, try the airflow checker."
| cue | said | desktop | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows' frame (all rows at 35%) | = |
| «half→half0» | an hour and a half | the sub types "About 1½ hours" | = |
| «evenings→evenings0» | two evenings | it finishes "· 2 evenings" | = |
| «six→p» | pages 1–6 | the pages row lights | = |
| «forty→forty0» | about 40 minutes | "Evening 1 · about 40 min" types | = |
| «three→three0» | page 3: size the rack | "· p3: the rack" | = |
| «answer→ans0» | before you read the answer | the pages row pulses | = |
| «airflow→checker0» | the airflow checker | "· p4: airflow checker" types and the panel's outline draws with its items at 35%, whole | = |

b1 SAY: "Evening two is Lab thirty-five, Two Closets and a Backbone, about fifty minutes. It opens the file you saved at the end of Lab thirty-four, brightwater two dash three dash secure. It saves as brightwater two dash four dash closets. Keep that one, because the next lab opens it."
| cue | said | desktop | phone |
|---|---|---|---|
| «thirty-five→l35» | Lab 35 | the Lab 35 row lights | = |
| «Backbone→back1» | Two Closets and a Backbone | it pulses | = |
| «fifty→d35» | about 50 minutes | "Evening 2 · a second closet" types (desktop homework rows show the labDesc; the time is spoken) | "~50 min · Evening 2 · a second closet" |
| «file→file1» | the file you saved | the row pulses | = |
| «thirty-four→from1» | from Lab 34 | the row pulses again | = |
| «secure→o35» | …2-3-secure | "opens brightwater-2-3-secure.pkt" types | "opens …2-3-secure.pkt" |
| «saves→saves1» | it saves as …2-4-closets | line 2 types "saves brightwater-2-4-closets.pkt · keep it" | " → …2-4-closets.pkt" |
| «Keep→keep1» | keep that one | the row pulses | = |

b2 SAY: "You'll find the MDF in the Physical tab, make a trunk on CoreSW for the backbone, add IDF2SW and a PC upstairs, and move that switch into a closet of its own. Then you'll sort every cable into horizontal, backbone, or patch cord, and write the panel's map."
| cue | said | desktop | phone |
|---|---|---|---|
| «find→find2» | you'll find | the panel's title "What you'll do in Lab 35" types | = |
| «Physical→find2b» | the MDF in the Physical tab | item 1 | = |
| «trunk→trunk2» | a trunk on CoreSW | item 2 | = |
| «add→add2» | add IDF2SW and a PC | item 3 | = |
| «move→move2» | a closet of its own | item 4 | = |
| «sort→sort2» | sort every cable | item 5 | = |
| «write→write2» | write the panel's map | item 6, whole | = |

b3 SAY: "Two things to know before you start. In Packet Tracer, you'll wire the backbone with copper, but you'll document it as fiber, because that's what the building would get. And if your version has no button for a new closet, just rename the switch, and carry on."
| cue | said | desktop | phone |
|---|---|---|---|
| «know→know3» | two things to know | the Lab 35 row pulses | = |
| «wire→wire3» | you'll wire the backbone | it pulses again | = |
| «copper→copper3» | wired with copper | note 1 "In the lab the backbone is copper" types | y 602 |
| «fiber→fiber3» | documented as fiber | the Lab 35 row pulses | = |
| «building→real3» | what the building would get | it pulses again | = |
| «version→ver3» | if your version | the Lab 35 row pulses | = |
| «closet→s4» | no button for a new closet | note 2's dashed slot appears | = |
| «rename→rename3» | rename the switch | note 2 "No closet button? Rename it" types | y 629 |

b4 SAY: "Next class, we keep that closet running: power, climate, and fire. We'll start with a power cut that lasts one second. I'll see you there."
| cue | said | desktop | phone |
|---|---|---|---|
| «Next→next» | next class | the "Next class: video part 2" row lights | = |
| «power→power4» | power, climate, and fire | the next row pulses | = |
| «start→opens4» | we'll start with a power cut | the next row gains " · Lab 36 opens your Lab 35 file"; it pulses | line 2 types |
| «there→there4» | see you there | the row pulses | = |
- Motion: the rows light, the pages line types in three parts, six panel items on their words, two notes. Longest quiet ≤ 12 words.
- Phone: rows at y 118 / 198 / 278 (80 each); the panel from y 356.

## Class plan rows (Part 1)
All rows come from `classPlan()` with the 2.4 PATHS.
- **Intro:** "Class: video part 1" (today) · "Read pages 1–6" · **Lab 35: Two Closets and a Backbone** (~50 min · Two closets, one backbone · opens
  brightwater-2-3-secure.pkt) · "Class: video part 2" · "Read pages 7–11" · **Lab 36: Power, Air, and the Rack** (~45 min · Rack, amps, UPS, airflow) ·
  **Lab 37: Keeping the Closets Healthy** (~45 min · Logs, fire plan, locks) · Chapter quiz. Spoken: "all three make one chain".
- **Homework:** "Read pages 1–6" ("Evening 1 · about 40 min · p3: the rack · p4: airflow checker") → Lab 35 ("Evening 2 · a second closet", its start
  file, then "saves brightwater-2-4-closets.pkt · keep it") → "Next class: video part 2" ("Power, climate, and fire · Lab 36 opens your Lab 35 file"). The
  labPanel lists Lab 35's six steps by the lab's own numbers with two notes.
- **Lab pointers inside class:** Lab 35 at map b2, plan b0–b1, post b4 (LabStrip, step 3), panel b4 (LabStrip, step 6), homework; Lab 36 at plan b2
  and sizing b6 (LabStrip, step 2: the total is NOT given, so the lab keeps its question); Lab 37 at plan b2 and locks b6 (LabStrip). The page 4
  airflow checker at ports b7 and homework b0.

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** limit b3 → b4: "You have three offers. Better cable, Cat 6a, for the whole run. Longer patch cords, to stretch it. Or a second closet, up on that
  floor. Which one fixes it?" → "The closet… If you checked the limit before the products, that's exactly the right order." (CHECK mdf-idf 1, QUIZ 22.)
- **G2** sizing b4 → b5: "nine U, twelve U, and twenty-four U. Your plan says ten. Which one do you order for IDF-2?" → "Twelve U… If you rounded up from
  the plan, and not from today, you've got it." (CHECK racks 1.)
- **G3** ports b4 → b5: "Which version do you order? Is it port-side intake, or is it port-side exhaust?" → "Port-side exhaust… Notice the order: the aisle
  first, then the model. If that's how you got there, you've already got the hard part of airflow." (Page 11's drill, QUIZ 22.)
- **Rhetorical questions answered in the same beat or held on screen:** open b2 (held by the dock chip, answered in limit b4–b5), rooms b2, path b4,
  backbone b4 ("Why pairs?"), post b3, panel b2, ports b6.
- **Wrong instinct first:** open b2 (one long cable), rooms b5 (bigger, colder, locked), limit b1–b2 (100 vs 90; the floor plan), rack b2 (42U = 42
  inches), sizing b1 (the forgotten 4U), ports b0–b1 (backwards), panel b5 (what a panel isn't), fpanel b6 (swapping parts), locks b0 (settings alone), b4
  (sealed).
- **What to memorize, with an aid:** 90 = walls, 100 = whole link (limit b1); "Intermediate means in between" (rooms b4); 19 = wide and fixed, U = tall and
  chosen (rack b3); list, add, grow, check, round up (sizing b6); in from the cold aisle, out to the hot (aisles b3); "it always describes what happens on
  the port side" (ports b2); inspect, clean, connect (fpanel b6). **What can wait:** the fan colors (ports b6), the MDF's total (sizing b6), UPS details
  ("you'll meet next class", rack b1), the fiber-length tables (never raised).
- **Teacher voice:** path b0 ("Let's follow one connection"), b6 ("I'll tick each one off"), aisles b0 ("this next part is the one I'd slow down for"),
  fpanel b6 ("we inspect and clean every fiber end"), homework b4 ("I'll see you there").

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz or the page checks; answers spread C, A, D, B, C)
1. A new wing's farthest jack needs 97 m of cable in the walls. What is the right plan? A) Use Cat 6a and 3 m patch cords · B) Nothing: it is
   under 100 m · **C) Put a closet closer, so no run in the walls passes 90 m** · D) Add a patch panel halfway → C (rewatch: limit).
2. A supplier lists a 24U rack. How much equipment height does it hold? **A) 42 inches** · B) 24 inches · C) 19 inches · D) 24 centimeters → A (rewatch:
   rack). (24 × 1.75 = 42: checked.)
3. A switch sits at the FRONT of a server rack with its ports facing the cold aisle. Which model? A) Port-side exhaust · B) Either, if the room is
   cool · C) One with no fans · **D) Port-side intake** → D (rewatch: ports).
4. Users on floor 3 can reach each other but not the servers or the internet. Their closet's switch has power. What failed first on your list? A) The
   patch panel's labels · **B) The backbone link to the MDF** · C) The provider's demarc on floor 3 · D) The rack's blanking panels → B (rewatch: post).
5. Which pairing is right? A) Patch panel: fusion splices · B) Fiber panel: 110 contacts · **C) Fiber panel: splice trays and LC adapters** · D) Patch panel: MPO
   cassettes → C (rewatch: fpanel, panel).

## Lessons applied (docs/video-review-panel.md, up front)
| Finding | How this plan handles it |
|---|---|
| **2.3 · a cue on a beat's last words never finishes** | The script fails any cue with ≤ 4 spoken words left unless its row says "whole" or is a glow / pulse / tick; six lines were reworded to move the word earlier (path b0, limit b0, sizing b3, post b4, panel b2, fpanel b2) |
| **2.3 · a count said and a count shown** | Counted per beat: six map stops, three reasons (backbone, panel), four rack kinds, five sizing steps, seven U device by device, three things that hurt fiber (three chips, each ticked by the part that solves it), four recovery steps, four pairs |
| **2.3 · overstatements** | "usually" for fiber backbones, one MDF, wall-mounts and perforated doors; "often" for runs over 100 m; "almost all" security settings; "it shuts down" only after "if it still can't cool down"; "one of the most common causes"; the post-office analogy says exactly what an IDF can do alone (inside one VLAN) |
| **2.3 · the analogy's "where it breaks" must clarify** | post b2: the break IS the exam point (a branch sorts alone; an IDF's switch only inside one VLAN), drawn with two dots, one staying upstairs and one going down |
| **2.3 · say the WHY the exam tests** | why both numbers exist (limit b1), why the ports' aisle decides the model (ports b3: "that end has to breathe in"), why solid cable needs a panel (panel b2), why recovery beats a password (locks b2), why perforated (locks b4) |
| **2.3 · numbers worth and not worth memorizing are said to be so** | "Learn both numbers" (limit b1), 19 vs U (rack b3); "don't learn the colors" (ports b6) |
| **2.3 · a simplification is owned up to** | the Building's "not to scale" tag from open b1; "about three and a half… in real equipment, that's… three U" (sizing b2) |
| **2.3 · chips over labels, outlines through text** | the MDF's labels have their own lanes (two on phones); route and backbone run in the ceiling bands, where no text sits; the "riser" label is on an opaque pill; the fiber panel's label is outside the room; l24/p1-layout.py: 40 frames, 0 collisions |
| **2.3 · scenes that are only typed text** | the look-alikes are four PairCards with a picture on each half; the order sheet appears three times (path b6, the tracker, final b0) and final b1 turns it back into the building |
| **2.3 · one long beat hides two ideas** | no beat over 65 words (script); interference and ground levels are two beats (backbone b2, b3) |
| 2.2 · a term used before it is explained | patch cord, horizontal, backbone, demarc, riser, U, ears, cable manager ("the bar that keeps the cords tidy"), aisle, blanking panel, punched down, pigtail, cassette, perforated: each defined in the sentence that first uses it; "UPS" is glossed on first use |
| 2.1 · the picture lagging the narration | the closet cord hops on «swap», the PC moves on «next», the switch's label flips on «wrong», the 12U top draws on «Twelve» |
| 1.7 · stale state between examples | each beat that reuses a lane names what leaves (rooms b1, b3; limit b2; sizing b4 on phones; panel b4–b5; locks b3–b5) |
| 1.6 · a count never worked out on screen | 1 … 5 then + 2 = 7; 7 ÷ 2 ≈ 3.5 → 3U → 10U; 42 × 1.75 = 73.5; 8 rooms × 2 = 16, 8 spare; 90 + 10 = 100 |
| 1.6 · a fix that stops short | the new closet is still one cable from the MDF: post b3 breaks the backbone and says what the spare pair covers (a damaged strand) and what it doesn't (a cut cable) |
| 1.5 · red for success; one symbol, two meanings | hot and cold air differ by shape, not hue; red only for the broken backbone and the overheated switch |
| 1.4 · payoff as a typed card; a stale story chip | limit b5 happens on the building; the dock chip is on screen only in open b3 and limit b0–b5 |
| 1.4 · homework not split; a lab name reused | two evenings; no title reuses "Two Closets and a Backbone" |
| 1.3 · facts that disagree | alignment items 1 and 2 are worked around in the narration, not repeated |

## Motion plan check (counted, not estimated)
Method: scratchpad l24/p1-check.mjs (2.3's checker, using the app's real `phraseChunks` and `normWord`, plus two new rules: no beat over 65 words, and
no cue with ≤ 4 words left unless whole). Target ≤ 12 spoken words between events (≈ 4.7 s at 152 wpm). **Result: every cue word found in its own beat and in
spoken order, 0 duplicate keys, 0 late cues, 0 runs over 12 words, 0 subtitle chunks over budget, 0 phone blocks too wide.**

| scene | beats | words | longest run | scene | beats | words | longest run |
|---|---|---|---|---|---|---|---|
| open | 4 | 155 | 12 | types | 5 | 217 | 12 |
| title | 1 | 20 | 11 | sizing | 8 | 381 | 12 |
| map | 3 | 122 | 11 | aisles | 5 | 235 | 12 |
| plan | 3 | 123 | 10 | ports | 9 | 446 | 12 |
| path | 7 | 361 | 12 | panel | 6 | 305 | 12 |
| rooms | 6 | 286 | 12 | fpanel | 9 | 395 | 12 |
| limit | 7 | 347 | 12 | locks | 8 | 354 | 12 |
| backbone | 7 | 293 | 11 | final | 3 | 157 | 11 |
| post | 5 | 240 | 11 | next | 2 | 63 | 8 |
| rack | 4 | 182 | 11 | homework | 5 | 217 | 12 |

Total: **107 beats (4 pins), 4,899 words**.

Layout check (l24/p1-layout.py: text ≈ characters × size × 0.56, icons and boxes by their sides, cables as segments): 40 frames (desktop and phone), 0
overlaps, 0 edge or link hits. Number checks (l24/p1-nums.py): 45 PASS, 0 FAIL.

## Pronunciation watch-list (Part 1, in context)
"The MDF and the IDF, the two kinds of network room" (map b1); "How many IDFs does a building need?" (limit b0); "We'll call it IDF-2" (limit b5); "a point called
the demarc, short for demarcation point" (rooms b1); "like AuthServer" and "CoreSW" (rooms b3, post b2, b4); "Better cable, Cat 6a, for the whole run" (limit
b3); "One U is one point seven five inches" and "written with a capital U" (rack b1); "forty-two U is not forty-two inches" (rack b2); "The two-post rack"
(types b0); "nine U, twelve U, and twenty-four U" (sizing b4); "numbered RJ45 jacks" (panel b0); "one-ten contacts" (panel b1); "Take two A, zero seven. That's
floor two, panel A, port seven" (panel b4); "MPO connectors", "ordinary LC ports" (fpanel b3); "LC or SC adapters", "the switch's SFP" (fpanel b5); "Only IT and the practice
manager" (locks b5: "I T", never "it"); "Where should the second floor's switch live?" (open b3); "add IDF2SW and a PC upstairs" (homework b2); "Floor2PC" (post b4);
"brightwater two dash three dash secure" (homework b1).

## Component changes (shared code)
- **None to teach.js, KIT or earlier chapters' files.** Every option used exists: part-map `tags`, `brightenCues`, `peekEndCue`; class-plan `labDesc`, `lineCues`,
  `rowPulse`, `heights`, `pagesDesc`, `descAppend`, `phoneOpens`, `rowDesc`, `videoShort`, `labPanel` (`previewItems`, a note with a slot cue); FeatureTracker `noun`, `teaching`;
  DecisionsCard `slots`.
- **lessons.js:** the 2.4 entries in `LESSONS` and `PATHS`. LessonPlayer.js: import np-2-4a–c (and Part 2's files).

## New components (build risk and what each reuses)
- **Building** (shared): high risk (most scenes, tight phone rooms): build and lint it first, both layouts, with all slots, all eight runs, the long route and the backbone at once.
- **RackElevation** (shared): medium; the in-bar labels at u 27 / 37 and Part 2's `labels: 0`.
- **RackSide, AisleView, AirStream** (shared): medium; the moving chevrons must stop at the current time and never cross a label.
- **MainRoom, PostTown, StrandPanel** (np-2-4a): a box with four icons; four buildings and a truck; four strands in brackets. Low–medium.
- **RackKinds** (np-2-4b): four front + side pairs with one moving part each. Medium.
- **PanelStrip, WallCable, FiberBox** (np-2-4c): a 24-port strip that flips; a cable end that fans out; the enclosure with clamp, tray, cassette, adapters, door. FiberBox is the
  highest-risk local drawing: nine beats walk through it.
- **LockLayers, the storeroom, PairCards** (np-2-4c): three nested outlines; a room with a cabinet, shelves, a mop; four split cards (2.3's PairCards are local to np-2-3c, so
  redraw them here with these pictures).

## For the build (checks the plan can't settle)
1. New files in one commit: ch-2-4-lesson.js (+ `CHAPTER_2_4_MAP`, `LAB_DESC_2_4`), ch-2-4b-lesson.js, their audio modules, lessons.js, LessonPlayer imports, CLAUDE.md.
2. Lint np-2-4.js alone first and freeze its props, including Part 2's [P2] options.
3. Map: the title "The closets: cables, racks, and air" on one line; the two tags clear of the item texts on both layouts.
4. Phone class-plan rows: "~45 min · Rack, amps, UPS, airflow" (34) on one line; the homework's phone line 2 "opens …2-3-secure.pkt → …2-4-closets.pkt" inside the row (else drop
   the arrow part to " · saves …closets.pkt").
5. Phonemize the watch-list, above all "U", "UPS", "IT", "2A", "live", IDF-2 / IDF2SW / Floor2PC.
6. path: LinkPath with `x1` 690 inside translate(230, 0): its `closet` outline (x 278–472) must stay clear of the backbone label at y 356.
7. limit b3: the route's amber part starts at 75% of its drawn length, on the ceiling band, not at a corner.
8. The first phone frames to look at: rooms b3 (five slots, two label lanes), sizing b0–b5 (labels in the bars, sums at the right), aisles b2 (two-line aisle names), fpanel b2–b5 (the upright box).
9. StoryGlyph has no tape measure, toolbox, mop, crimper or truck: draw them locally (≤ 40 units) or use the named fallback; never leave a cue without its picture.
10. ports b1's turn: the switch squashes to a line and opens mirrored; its text must not mirror.

## Notes for Part 2 (decisions settled by this file)
- **Your requests, read in your scene drafts and adopted:** RackElevation `labels: 0` and a growth `hatch`; RackSide `y0, y1` override and free zone texts; the map's recap chips; 2.3 Part 2's
  intro heights; `LAB_DESC_2_4` as you quote it.
- **Part 1 has already said:** "the UPS, the battery backup you'll meet next class" (rack b1), a UPS is 2–3U and goes at the bottom (rack b1, sizing b3), IDF-2 = 7U → 10U → 12U
  (sizing), "We'll work out its total together at the start of next class" (sizing b6), "Every watt that a switch or a server uses ends up as heat" (aisles b0), the
  one-sentence air rule (aisles b3), IDF-2 in a storeroom with a perforated, locking 12U wall cabinet (locks b5), "you'll put a password on that console" (locks b6), and "We'll start with a
  power cut that lasts one second" (homework b4).
- **Part 1 never says** what a PDU is, amps, watts beyond "every watt", BTU, humidity or any fire term.
- **Left and right:** cold aisle left, hot aisle right in every side view; straight chevrons cool, wavy hot; U1 at the bottom.
- Heat: see alignment 5 before turning a PoE switch's watts into BTU/h.

## Self-check against the build rules (docs/video-build-standard.md)
- **Teaching:** each idea has what → how → Brightwater → a second angle → why ("Goals"); three guesses answered in the next beat with praise; what to learn and what can wait. ✓
- **Class framing:** map, plan (8 rows), closing map, homework (rows + Lab 35 panel with step numbers, start file, save, two evenings). ✓
- **Facts:** matched to pages 1–6 and Labs 35–37; 45 number checks; nine alignment items with the video's choice. ✓
- **Said → shown:** every row has a cue word spoken in its beat and in order, a desktop element and a phone note. ✓
- **Motion:** sets from frame 1; one mover per cue; longest quiet 12 words; red for faults only; dissolves only. ✓
- **Phone:** the Building, the racks, the fiber box and the aisles are drawn portrait-first; labels ≥ 19; 40-frame layout check clean. ✓
- **Marks:** none. **Cues:** unique per scene. **Predicts:** three. **Homework hand-off:** ✓

## Review log
- **v1 (2026-12-25), DRAFT:** written in parallel with Part 2. Checks run: p1-check.mjs (0 problems), p1-layout.py (40 frames, 0), p1-nums.py (45 PASS). 4,899 words, 107
  beats, 20 scenes. Not yet reviewed.
