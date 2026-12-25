# Network+ 2.4 Physical Installations — Part 1 "The closets: cables, racks, and air" — video plan

Status: v2.1, APPROVED (2026-12-25)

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
  `doneCues`, `moveCue`, `nextItemCues`. Part 2's map puts recap chips on Part 1's card ('MDF · IDF-2', '1U = 1.75 in', 'cold side in':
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
- Each beat's table is its said → shown table: cue, what is said, desktop, phone (the phone cell always names a place or says "same", see below).
- **(new) "drawn whole"** in a row = the object appears complete in ≤ 0.35 s, no typing and no travel. Every cue among the last four spoken words
  of its beat (≈ 1.5 s) is marked drawn whole, and any row that states a duration has that time + 0.6 s of narration left (script, v2).
- **(v2) "same" in a phone cell** = the same event on the phone drawing whose coordinates are in this row's scene Set, in the row above, or in the shared
  spec. "Builder settles with the preview" marks a slot whose zone and order are fixed here and whose exact x / y the builder tunes on real frames
  (scripts/lesson-build/preview.mjs).
- Numbers on screen are digits; numbers in SAY are words. A count shown and a count spoken use the same unit: U with U, meters with
  meters. Where the chapter gives both units, the metric figure is said first for lengths of cable; rack sizes are said in inches first,
  because the exam asks them that way.
- **Color rule:** red ONLY for a real fault the narration names (the broken backbone, the server that shuts down, the "overheating" switch,
  Part 2's outage). **Amber** = a trap, a what-if, "this changes" (a run past 90 m, recirculated air, a tangle, a crack). **Neutral ✕** = ruled out
  by design (the wrong offers). ✓ = `--success`.
- **(new) Air is told apart by SHAPE and LABEL, never by hue:** cool air = straight chevrons "›››", hot air = wavy chevrons "≈›". The
  chapter's own diagram tints the aisles blue and red; the video does not, because red means a fault here.
- **(new) Sides:** in every side view the cold aisle is at the LEFT and the hot aisle at the RIGHT, exactly as in the chapter's
  `airflow-check`, so the learner can move from the video to the tool without re-mapping.
- **(v2) Port ends follow the aisles:** a port-side intake switch is drawn with its ports at the LEFT (cold) and a port-side exhaust switch with its ports at the
  RIGHT (hot), so in every correct picture the air runs left → right.
- **(new) U positions** are numbered from the bottom, U1 lowest.
- Never scale text. Labels ≥ 20 desktop / ≥ 19 phone units, full text color for anything to be read; text on a drawing sits on an opaque
  `--surface` pill.
- A new full-frame drawing takes the stage only after the old one is at 0. Every scene's Set says what carries over; a beat that reuses a
  lane names what leaves.
- "Glows" / "pulses" = a ≥ 0.4 s soft fill behind the object plus a 2–4% halo pop, or a ring.
- **Top lane:** desktop y 30–62: the order sheet's tracker is end-anchored at (920, 46) from x ≈ 610; scene chips and the dock chip are
  start-anchored at (40, 46) and end before x 480. Phone: the tracker's six dots centred in y 30–62; its pill shows in the lane for 2.5 s after a
  ring or tick (`pPill: 'lane'`); a scene chip or the dock chip fades the dots while it is there, and leaves before the next pill.
- **Lower lane:** desktop y 440–516, phone y 500–640. LabStrip band: desktop y 452–516, phone y 576–646; each beat that shows a strip says
  what leaves.
- Exam pins are narrated BeatCards (`pin: { type: 'exam' }`, `say` starts "On the exam:"). Sound effects point at cue keys: `pop` cards and
  chips, `tick` list steps, `click` a clamp or plug, `chime` payoffs only (idf b1, sizing b5, ports b5, final b2), `buzz` a real failure only.
- No teacher marks are planned. No drawing is to scale unless a beat says so; the Building carries a small "not to scale" tag in every scene (desktop (832, 414)
  end-anchored, phone (516, 92) end-anchored; on phones it gives way to idf b1's "8 rooms × 2 jacks").

### Spoken-number and vocabulary conventions (both parts)
- "one hundred twenty meters", "ninety meters", "one hundred meters", "sixty meters"; "one point seven five inches", "about forty-four
  millimeters", "seventy-three and a half inches"; "seventy or eighty centimeters".
- Rack units are said "seven U", "twelve U", "forty-two U"; the word "U" always shares a phrase with its number.
- "Cat 6a" (on screen "Cat 6a", as chapter 1.5's video); "RJ45", "LC", "SC", "MPO", "SFP"; "one-ten contacts" (on screen "110").
- Closets: "IDF-2" (spoken "I D F two"), the switch in it "IDF2SW", the PC "Floor2PC".
- **Part 1 defines (Part 2 uses without re-teaching):** patch cord, horizontal cabling, backbone, structured cabling, MDF, IDF, demarc, the
  90 + 10 m budget, riser, rack unit, 2-post / 4-post / cabinet / wall-mount, the five sizing steps, hot and cold aisle, blanking panel, port-side
  intake and exhaust, patch panel, 110 contacts, fiber distribution panel, splice tray, bend radius, high loss, fiber scope,
  console port, perforated doors, password recovery, electrical ground (as "the zero-volt point").
- **Part 1 names but does not teach:** UPS ("the battery backup you'll meet next class", rack b2). It never says PDU, amps, volts (except
  "zero-volt" for electrical ground), BTU, humidity or sprinkler outside the map, the plan and the closing map.
- US spelling on screen and in SAY: fiber, color, meter, center, labeled, organized (alignment 5).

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
  "perforated", "two-post" / "four-post", "wall-mount", "zero-volt", "color-code", "conduit", "blanking", "wiring closet", "multimode" / "single-mode", "structured cabling".
- **File names** (homework): "brightwater two dash three dash secure", "brightwater two dash four dash closets".
- Read as a pair: "live" in "Where should the second floor's switch live?" (the verb: existing "livs" fix is for "lives"; check "live" =
  "liv"); "use" (existing "yooz"); "tear" / "wind" are avoided.

### Shared drawings — np-2-4.js (both parts; one spec each, Part 2's extension points marked [P2])
`src/components/guide/lessonAnims/np-2-4.js`. Each is linted ALONE first (desktop + phone, every state, the longest text either part gives
it) and its props frozen before any scene file is built. Reused as they are: np-1-5 **LinkPath**, **CableEnd**, **PairRun**, **Plug** (`rj45`, `lc`, `mpo`),
**Optic**; np-2-2 **WallJack** (two side by side = a two-port plate); np-1-6 **StoryGlyph**, **Dev**, **Lt**; np-1-2 **Glyph**; np-2-3e **Pill**, **TLine**, **Glow**,
**TypedLines**, **PersonGlyph**; np-1-4 **LabStrip**; np-1-8 **FeatureTracker** (with 2.3's `noun` and `teaching`); np-2-3a **DecisionsCard**; KIT.

**1 · Building** (Part 1 open, rooms, limit, idf, backbone, final; [P2] any scene that shows where the MDF and IDF-2 are). Headquarters cut open: two floors with
ceiling bands, slab, ground line, riser shaft.
Props: `P, t, reduced, o, dim, textO`; `floors { f2, f1: { o, hi, tag, tagO } }`; `rooms { o: [8], hi: [8], labels: { i: text }, jacks: [8], times2 }` (each room = a
box with a two-port wall plate); `idf { o, p, hi, slot (the empty dashed place), newSwitch (0..1, drops in from above), label, gear: [panel, switch, fiber panel 0..1], gearLabels:
[3 × 0..1], lights }`; `mdf { o, hi, label, full, fullP, gearO }`; `slots { demarc, core, controller, firewall, auth, fdp: { o, hi, labelO } }`; `line { o, p }`;
`routes [{ id, pts | 'long' | 'bb', p (0..1 from its start), o, warnFrom (0..1: amber past that fraction), tick { at, text }, wave (0..1, a fading wave), dash, struck, flow, dir }]`;
`runs [8 × { p, o, hi, dot }]`; `bb { o, p, thick, pulse, pulse2 }`; `linkLight { o, state }` (at the far jack); `ntsO`; `children`. **[P2]** `dark { mdf, idf }`, `sensor
{ room, o }`. (v2: v1's copper ghost, noise and crawl props are gone: that is TwoClosets.)
**Desktop:** building x 60–840, roof y 92; floor 2 y 92–252 (ceiling band 92–124, cable lane y 108), slab 252–264, floor 1 y 264–424 (band 264–296, lane y 280), ground y
424. Rooms 214–217: x 64–368 (4 × 76, centres 102 / 178 / 254 / 330); riser x 372–396 (centre 384); **IDF-2 x 402–498** (centre 450, y 128–248, label y 150, gear bars y 176 panel /
200 switch / 224 fiber panel, 72 wide; `gearLabels` start-anchored at x 512, y 182 / 206 / 230); rooms 218–221: x 504–836 (4 × 83, centres 545 / 628 / 711 / 794). Plates y 214. No
room number is printed in the Building. **MDF box x 76–620, y 300–416**: label (92, 322) start, full name (148, 322) start; slots y 366, labels y 408: demarc 112, CoreSW
212, controller 322, firewall 426, AuthServer 535; fiber-panel box x 572–616, y 312–336, its label outside the room at (632, 330) start. Provider line x 28 → 96, y 366. `long`: (212,
300) → (212, 280) → (384, 280) → (384, 108) → (794, 108) → (794, 203). `bb`: (402, 236) → (384, 236) → (384, 280) → (594, 280) → (594, 312). Floor tags (850, 178) / (850, 350)
start; "not to scale" (832, 414) end.
**Phone:** x 24–516; floor 2 y 100–300 (band 100–128, lane y 114), slab 300–312, floor 1 y 312–492 (band 312–342, lane y 327), ground 492. Rooms left x 28–200 (4 × 43, centres 49 /
92 / 135 / 178), riser x 204–220 (centre 212), IDF-2 x 226–318 (y 134–296, label (272, 158), gear bars y 188 panel / 218 switch / 248 fiber panel, 68 wide; `gearLabels` start x 326, y 190 /
216 / 242), rooms right x 322–512 (4 × 47, centres 346 / 393 / 440 / 488); plates y 250. MDF box x 32–508, y 346–488: label (44, 372), full name (96, 372); icons y 422 at x **78** demarc /
148 / 236 / 322 / **384** AuthServer; labels in TWO lanes: y 454 demarc, controller, AuthServer; y 478 CoreSW, firewall; fiber-panel box x 462–506, y 360–384, label "fiber panel" end-anchored
**(502, 404)**. `long`: **(148, 346) → (148, 327) → (212, 327) → (212, 114) → (488, 114) → (488, 241)** (its 75% point is at x ≈ 440 on the band). `bb`: **(226, 284) → (212, 284) → (212, 327) → (484, 327)
→ (484, 360)**. Floor tags (28, 92) and (28, 512) in `open` only; "not to scale" end-anchored **(516, 92)**.

**2 · RackElevation** (+ `rackGeo({ x, y1, w, u })`; Part 1 rack, sizing, panel b6, locks; [P2] mdf-rack). A rack seen from the front, U by U, U1 at the bottom. Props: `P, x,
w, y1 (the bottom), u (units per U), n, o, frameO`; `kind: 'rails' | 'cabinet'`, `cabinetP`; `numbers { o, only: [U…] }` (end-anchored 12 left of the frame); `items [{ at (lowest U), h
(U), kind, text, textX, artX: [x0, x1] (v2: on phones the art keeps clear of the name), p (slides in from the right), o, hi, dim, ghost, warn }]`, kinds `patch`, `manager`, `switch`,
`fpanel`, `ups`, `server`, `blank`, `ball`, and **[P2]** `wlc`, `core`; `holes, bolts` (0..1); `tops [{ u, text, o, dashed, x, y }]` (a height line with its tag; the 42-inch line in rack b3 is a `tops` at
u = 24); `bracket { from, to, text, o }`; `topSlide` (rack b4: the top edge 42 → 12 → 42); `sway` (degrees); **[P2] `labels: 0`** (names off the bars) and **[P2] `hatch { from, to, p }`**. In-bar
text at 19–20 needs u ≥ 26. Used at: rack x 300–660, y1 436, u 56, n 6 / phone 60–372, y1 460, u 60; sizing x 90–410, y1 440, u 27, n 12 / phone 62–326, y1 560, u 37; 42U x 130–270, y1 440,
u 8.33 / phone 60–220, y1 478, u 9. Part 2's: x 80–300, y1 480, u 17, n 24 / phone **x 64–230**, y1 522, u 18.

**3 · RackSide** (Part 1 aisles b0–b1, b5, ports; [P2] temp-intake). One rack cut from the side: front (cold) left, back (hot) right. Props: `P, t, reduced, o`; **[P2] `x0, x1, y0, y1`** (default = the
geometry below; every inner x scales between x0 and x1, texts never scale; Part 2's temperature scene uses it to leave its own strip for a door and a thermostat); `zones { cold, hot: { text, o, hi, y, q
(shows "?" instead) } }` (texts free: Part 2 passes "cold side" / "hot side"); `slots [{ id, kind: 'server' | 'switch' | 'blank' | 'empty', ports: 'left' | 'right', text, o, p, hi, dark, warn, portsO, fansO, turn
(0..1: squash to a line and open mirrored; text never mirrors) }]`; `solo` (0..1: one switch large in the middle, 100 tall); `air { in, out: 0..1, rev, curl, gap, stop }`; `thermo { slot, k (0..1), red }` (inside the slot's right
end); `cord`; `children`. Default desktop x0 60, x1 900, y 100–430: cold zone x 60–330, rack x 340–620 (slots x 350–610), hot zone x 630–900; phone x0 24, x1 516, y 100–470: 24–150 / 156–384 (slots 166–374) /
390–516. Zone names under the zones (y1 + 30).

**4 · AisleView** (Part 1 aisles b2–b4; [P2] optional). The room from above: outer aisle · rack row A · middle aisle · rack row B · outer aisle. Props: `P, t, reduced, o, rowsO`; **`face { A: 'left' | 'right', B: 'left' |
'right' }` and `turnA` (0..1: row A turns round, 0.6 s)** (v2: per-row facing; the "front" / "back" marks follow it); `ghostRows` (0..1: the edge of a neighboring row at each outer side, "back" facing in); `names { left, middle,
right }`; `ac`; `air { theater (row A's exhaust into row B's fronts), cold, hot, back }`; `hi { A, B }`, `warnB`. Desktop columns 60–220 · 224–344 · 348–612 · 616–736 · 740–900, y 110–410, four racks per row; AC box x 420–540, y
432–464; ghost edges x 48–58 and 902–912. Phone 24–110 · 116–200 · 206–334 · 340–424 · 430–516, y 100–470, AC x 200–340, y 490–530; aisle names on two lines; ghost edges 12 wide inside the outer aisles (x 24–36, 504–516).

**5 · Small shared pieces:** `AirStream({ pts, wavy, o, p, t, reduced })` (moving chevrons; must stop at the current time and accept an infinite `since`), `Thermo({ x, y, k, red, s })`, `OrderSheet` (DecisionsCard with
`slots: ORDER_SLOTS = ['Where it goes', 'The backbone', 'The rack', 'The airflow', 'The panels', 'The lock']`, plus a 44-unit picture slot per row drawn by the scene) and `OrderTracker` (FeatureTracker `n: 6`, the same slots, `noun:
'lines'`, `teaching`, `pLayout: 'dots'`, `pPill: 'lane'`). **One local glyph set** (np-2-4.js, ≤ 40 units each): tape measure, toolbox, ladder, meter, ground symbol, key, hand, clip, punch-down tool, crimper, truck, mop, scope, eye, slider, mirror.
`gear` and `magnifier` keep their usual meanings and are not used as stand-ins. Part 2 may use the set; its own drawings stay in its own files.

### Scenes → files (both parts)
np-2-4.js (shared, first) · **np-2-4a.js**: open, path, rooms, limit, idf, backbone, post · **np-2-4b.js**: rack, types, sizing, aisles, ports ·
**np-2-4c.js**: panel, fpanel, locks, final · Part 2: np-2-4d.js, np-2-4e.js (and f if it needs one). title, map, plan, next, homework are teach.js scenes.

---
## Chapter and lab alignment (both parts; the ONE list)
**DONE in the repo by the lead (checked in the files, 2026-12-25):**
1. **Panel port 2A-07** (page 5, the glossary's `patch-panel` examples): now room 217, jack 1, which matches Lab 35's 2A-01 = room 214 jack 1. The video still uses 2A-07 only to take a label apart.
2. **The backbone's length** (Lab 35 step 2): the "why" now says "Runs between closets often pass copper's 100 m limit, and this one carries every user on the floor", and the right option is "It carries the whole floor, and may pass 100
   m". The video gives the backbone no length, and backbone b1 opens "Reason two counts even when the run is short".
3. **The glossary's `mdf` example** now says headquarters.
4. **PoE heat** (page 4; Lab 36 step 3 now calls ≈ 3,173 BTU/h an overestimate for the room). The video says "all the power that a switch or a server uses".
5. **US spelling** on the chapter's pages.
6. **Page 4, switch airflow** (SME S1): "On switches built for server racks, the fans and power supplies usually sit at the end opposite the ports… vendors sell many of those switches in two airflow directions". ports b0 and b2 say the same.

**No edit needed (the video's choice):**
7. **The MDF's contents.** Page 2 puts the firewall and the demarc in the MDF; the headquarters file has neither until Lab 42. The video follows the page, and homework b3 tells the learner that they aren't in the file yet.
8. **Where IDF-2 is.** Page 2: "a small closet in the middle of the second floor"; page 6 and Lab 37: a storeroom. locks b6 joins them: "The only space for it, in the middle of the floor, is a storeroom".
9. **The series plan** sets the cold open at the North clinic; the chapter, the labs and the video use headquarters.
10. **Growth.** Page 3 adds +3U; CHECK racks 1's explanation says "about 10.5U". Both lead to 12U. sizing b2 explains the 3: real devices, 43%, inside 25–50%.

**Open, optional:**
11. **Page 2's ground wording** (different "ground" levels "which pushes unwanted current along copper"): the video now says "can have slightly different zeros… shielded copper above all… can flow". A matching clause on the page would help.
Part 2's own findings (P2-1 to P2-7) are in its file.

## Goals (Part 1)
- Objective 2.4 ("Explain important factors of physical installations.") has **14 official leaf bullets**. Part 1 teaches **7** in full:
  | Leaf bullet (official wording) | Page(s) | Where this video teaches it |
  |---|---|---|
  | Intermediate distribution frame (IDF) | mdf-idf | limit b4–b5 (why it's needed), idf b0–b3, post b0–b3, b5 (pin) |
  | Main distribution frame (MDF) | mdf-idf | rooms b0–b3, idf b2, post b0, b5 (pin) |
  | Rack size | racks | rack b0–b4, types b0–b4, sizing b0–b7 |
  | Port-side exhaust/intake | airflow | ports b0–b10 (aisles b0–b5 first) |
  | Patch panel | cabling | path b2, panel b0–b6, fpanel b8–b9 (pin) |
  | Fiber distribution panel | cabling | path b3, fpanel b0–b9 (pin) |
  | Lockable | lockable, racks | types b1–b2, locks b0–b8 |
  Part 2 owns the other seven (UPS, PDU, Power load, Voltage, Humidity, Fire suppression, Temperature); "Temperature" starts here (aisles b0–b1).
- Supporting topics: structured cabling (path), horizontal vs backbone and the demarc (path b1–b3, rooms b1–b2, limit, backbone), heat load and
  cooling (aisles; Part 2 does the arithmetic).
- **What must be understood** (each = what → how, step by step → Brightwater → a second angle → why):
  - structured cabling: the path part by part; permanent parts vs cords; a second device in a room; why every later topic hangs on it;
  - the MDF by what the room HOLDS; the demarc as the line between "their fault" and "yours";
  - the 90 + 10 m budget: both numbers, which question wants which, cable route vs floor plan, the 120 m room, why better cable and longer cords
    don't help, and what really goes wrong past 100 m (a light is not proof);
  - the IDF as the answer to that limit: its name, its contents, mid-floor, how many a building needs, the trap (bigger, colder, locked);
  - three reasons the backbone is usually fiber (distance, speed, electricity incl. ground), pairs, the spare that needs hands, single-mode, jacket ratings;
  - a rack's two numbers (19 inches wide, U tall), 42U ≠ 42 inches (73.5), four rack kinds with the reason each fails, depth, the five sizing
    steps done in full for IDF-2;
  - heat, breathing the same air twice, why the rows turn to face each other, blanking panels; then "which aisle do the ports face?" worked in both directions; why
    the wrong model goes unnoticed; what matters in a closet without aisles;
  - what punching down is, solid vs stranded, moves, labels, what a panel is NOT, cable managers; the fiber panel's walk (clamp, splice or cassette, tray and bend
    radius, adapters, door), high loss, and the safe first check;
  - why physical access beats passwords (console, power cycle), layers from the outside in, locked but not sealed.
- **Reading-only** (left to the pages): latching power cords, mixing two airflow directions in one switch, vertical cable managers, 45U and 48U racks,
  the rail opening of 17.75 inches, cabinet depths of 1,000–1,200 mm.
- **Lab 35, step by step (nothing needed from Part 2):** step 1 the MDF by what it holds (rooms b3, idf b2); step 2 add IDF2SW and the backbone trunk, why fiber
  (backbone b0–b1; trunks are 2.2's); step 3 configure IDF2SW, Floor2PC, DHCP across the trunk (post b4); step 4 the 90 m limit
  (limit); step 5 horizontal / backbone / patch cord (path b1–b4) with riser rating (backbone b5); step 6 labels and a move (panel b3–b4). Its six
  checkpoints: "It holds the demarc, core, and backbone ends" (rooms b3), "It carries the whole floor, and may pass 100 m" (backbone b0–b1), "its
  DHCP broadcast crosses the VLAN 10 trunk" (post b4), "in-wall copper is limited to about 90 m" (limit b1–b2), "IDF-2 patch panel to the jack in
  room 214" (path b1, final b3), "one patch cord moves, or nothing at all" (panel b3).

### Quiz map (every pretest item, page check and quiz item on Part 1's pages → the beat that teaches its answer)
| Item | Answer | Taught in |
|---|---|---|
| PRETEST 1 demarc and core switches | the MDF | rooms b1, b3 |
| PRETEST 2 how tall is 1U | 1.75 inches | rack b1 |
| CHECK physical-basics 1 order the path | cord, jack, horizontal, panel, cord | path b0–b2 |
| CHECK physical-basics 2 the idea of structured cabling | permanent cables stay; changes are cords | path b4–b5 |
| CHECK mdf-idf 1 jacks 130 m from the only room | an IDF closer to them (Cat 6A doesn't help) | limit b4–b5, idf b1 |
| CHECK mdf-idf 2 why the backbone is fiber | long, fast, no interference | backbone b0–b3 |
| CHECK racks 1 7U + 50% growth | a 12U wall cabinet | sizing b2, b4–b5 |
| CHECK racks 2 heavy, deep servers | 4-post rack or cabinet | types b0–b2, sizing b7 (pin) |
| CHECK airflow 1 ports face the cold aisle | port-side intake | ports b3, b5, b10 |
| CHECK airflow 2 why blanking panels | stop hot air circling to the front | aisles b5, ports b8 |
| CHECK cabling 1 why punch down on a panel | solid can't flex; cords take the moves (distractors: boost, convert) | panel b2, b5 |
| CHECK cabling 2 what protects splices and bend radius | the FDP's splice trays | fpanel b4, b9 |
| CHECK lockable 1 past a password with physical access | console + reboot recovery | locks b2–b3 |
| CHECK lockable 2 an IDF in a shared storeroom | lockable cabinet, perforated doors | locks b5–b6, b8 |
| QUIZ 1 what an IDF contains | access switches and patch panels | idf b0, b2 |
| QUIZ 2 what the demarc is | where the provider's responsibility ends | rooms b1–b2 |
| QUIZ 3 maximum horizontal copper | 90 m | limit b1–b2 |
| QUIZ 4 a 42U rack's height | 73.5 inches | rack b3 |
| QUIZ 5 what goes at the bottom | heavy items like the UPS | sizing b3 |
| QUIZ 6 where equipment takes in air | from the cold aisle | aisles b4 |
| QUIZ 7 a port-side intake switch in the hot aisle | breathes exhaust, runs hot | ports b6 |
| QUIZ 8 the tool for a patch panel's back | a punch-down tool (not a crimper) | panel b0–b1 |
| QUIZ 9 high loss after reconnecting a fiber cord | a dirty end-face | fpanel b6–b7, b9 |
| QUIZ 10 two that protect the MDF | logged badge access, perforated cabinets | locks b4–b5 |
| QUIZ 22 matching (page 11): ports in the hot aisle / jacks 130 m away | port-side exhaust / an IDF | ports b3–b5, limit b5 |
| CHECK compare 1 matching (page 11): the two panels | horizontal copper / backbone fiber | fpanel b8 |
| page 11's drill "Pick the airflow" | port-side exhaust | ports b4–b5 |
Every item on pages 1–6 is answerable from this video. PRETEST 3–5 and QUIZ 11–21 are Part 2's.

## Length
Counted by script from the SAY lines (pins included): **5,401 words, 117 beats, 21 scenes ≈ 35.5 min at 152 words a minute** (≈ 33.8 at 160), under
the 40-minute ceiling. v2 adds about 500 words for the reviews' teaching fixes (what fails past 100 m, the `idf` scene, why aisles face each other, the console port, the fiber scope). No beat is over 60 words. The halfway line (aisles b0) comes after 54% of the words. Spoken times: "about forty minutes" (pages 1–6 ≈ 42),
"about fifty minutes" (Lab 35), "about an hour and a half" (92).

## Addresses, names and numbers (one source of truth: the chapter and the labs; every sum checked by scratchpad l24/p1-nums.py)
- **People and places:** Brightwater's **headquarters**; mentor **Dana**; the learner is the junior tech; "the practice manager" (page 6).
- **The MDF** (ground-floor network room): the provider's line and demarc, **CoreSW**, the wireless controller, the firewall, **AuthServer**, the fiber panel.
- **IDF-2** (mid second floor, a storeroom): **IDF2SW** (2960, Gi0/1 ↔ CoreSW Gi0/2), a 24-port patch panel "2A"; **Floor2PC** on Fa0/1, room 214, VLAN 10,
  DHCP from CoreSW. VLAN 10 = staff, VLAN 20 = exam. No IP address is said or shown in Part 1.
- **The floor:** eight consulting rooms, two jacks each = 16 ports, 8 spare of 24; rooms 214 and 218 are the only numbers printed (panel b3; 214 = ports 1–2, 218 = ports 9–10).
- **Distances:** farthest room ≈ 120 m of cable route from the MDF; every jack < 60 m from IDF-2; copper link 100 m = 90 m in the walls + 10 m of
  cords; the amber point on the 120 m route = 90 / 120 = 75%.
- **Rack:** 19 in wide; 1U = 1.75 in = 44.45 mm (a golf ball is about 43 mm); 42 × 1.75 = 73.5 in = 1.867 m (about 6 ft 1½ in); 42 in = 24U; IDF-2: 1 + 1 + 1 + 1 + 1 + 2 = 7U, of which managers + UPS = 4U; + 3U (43%) = 10U → 12U, 2U spare, five
  empty rows today; offers 9U / 12U / 24U.
- **Depth:** servers and UPSs 70–80 cm; a network-only cabinet about 60 cm.
- **Backbone:** 2 pairs of single-mode = 4 strands, one pair in use, one spare; OFNR or OFNP jacket.

## Story
- **Cold open:** the second floor opens next month; its farthest jack is about 120 m of cable from the only network room. The wrong instinct
  (order one long cable) is drawn as an order card and struck out, without the reason. Its link light "might even come on".
- **Thread 1, the dock chip** "120 m: how?": docks in open b3, leaves with the title, returns in limit b0 and is answered in idf b1 on the building. The link light is explained in limit b6 and recalled in final b2.
- **Thread 2, the four questions** (open b3): they become four of the order sheet's six lines (path b6), and come back, spoken and answered one by one, in final b0.
- **Thread 3, the order sheet:** six lines, each ticked with its name when its last scene ends: idf b3,
  backbone b5, sizing b5, ports b9, fpanel b8, locks b7.
- **Payoff:** idf b1 (a closet mid-floor, every jack under 60 m) and final b0–b2 (the questions answered, the full sheet, the 120 m run redrawn as short copper runs plus a
  fiber backbone).

## Scenes

| # | id | title | page | hero animation | pins / labs | ≈ min |
|---|---|---|---|---|---|---|
| 1 | open | One long cable | mdf-idf (worked example) | `hq-open`, new; Building | — | 1.0 |
| 2 | title | The Closets: Cables, Racks, and Air | — | `title-icons` | — | 0.1 |
| 3 | map | The chapter map | — | `part-map`, two parts | — | 0.7 |
| 4 | plan | Class plan | — | `class-plan` intro | Labs 35–37 (rows) | 0.8 |
| 5 | path | From desk to core | physical-basics | `desk-path`, new; LinkPath, MainRoom, PortZoom, the order sheet | — | 2.5 |
| 6 | rooms | The main room: the MDF | mdf-idf | `main-room`, new; Building, DemarcStrip, the tracker | — | 1.2 |
| 7 | limit | Ninety plus ten | mdf-idf | `copper-limit`, new; LinkPath, Building, the tracker | G1 | 2.1 |
| 8 | idf | The floor closet: the IDF | mdf-idf | `floor-closet`, new; Building, FloorStack, the tracker | payoff | 1.4 |
| 9 | backbone | Why the backbone is fiber | mdf-idf | `backbone-fiber`, new; Building, CompareBars, TwoClosets, StrandPanel, the tracker | — | 1.9 |
| 10 | post | The post office | mdf-idf | `post-office`, new; PostTown, NetRow, LabStrip | Lab 35 (strip), exam pin | 1.9 |
| 11 | rack | What a rack is | racks | `rack-basics`, new; RackElevation, the tracker | — | 1.4 |
| 12 | types | Four kinds of rack | racks | `rack-types`, new; RackKinds, DepthView | — | 1.5 |
| 13 | sizing | Sizing IDF-2's rack | racks | `rack-sizing`, new; RackElevation, the tracker | G2, Lab 36 (strip), exam pin | 2.7 |
| 14 | aisles | Hot aisle, cold aisle | airflow | `hot-cold`, new; RackSide, AisleView, the tracker | — | 1.8 |
| 15 | ports | Which way does the switch breathe? | airflow | `port-side`, new; RackSide, the tracker | G3, page-4 checker, exam pin | 3.3 |
| 16 | panel | The patch panel | cabling | `patch-panel`, new; PanelStrip, WallCable, LabStrip, the tracker | Lab 35 (strip) | 2.3 |
| 17 | fpanel | The fiber distribution panel | cabling | `fiber-panel`, new; FiberBox, PanelStrip, the tracker | exam pin | 3.0 |
| 18 | locks | Who can touch it? | lockable | `lock-down`, new; RackElevation, LockLayers, DoorCuts, the storeroom, the tracker | Lab 37 (strip), exam pin | 2.8 |
| 19 | final | The finished order sheet | all | `closet-final`, new; DecisionsCard, Building, PairCards | — | 1.3 |
| 20 | next | The map, done | — | `part-map` closing | — | 0.4 |
| 21 | homework | Homework | — | `class-plan` homework + `labPanel`, Lab 35 | Lab 35 (rows + panel) | 1.5 |

No match cuts: every transition dissolves.

---
### 1 · open — One long cable (`hq-open`, new; Building)
Set from frame 1 (nothing carries over): the shared **Building** drawing (np-2-4.js; geometry in its spec): the two-floor cut-away of
headquarters with its ceiling bands, slab and ground line; floor 2's rooms are at 0, the ground-floor room is a plain outlined box labelled
**"network room"** (the word MDF isn't used before scene 6). Top lane and lower lane (desktop y 440–516 / phone y 500–640) empty. The floor tags show in
this scene only.

b0 SAY: "Brightwater's headquarters is growing. The second floor opens next month: eight consulting rooms, and every one of them needs network jacks. Today, all the network equipment sits in one room, down here on the ground floor."
| cue | said | desktop | phone |
|---|---|---|---|
| «headquarters» | headquarters is growing | top-lane tag "headquarters" (start-anchored (40, 46)); the building outline glows | same tag at (40, 46); outline glows |
| «second» | the second floor | floor 2 lights; tag "floor 2" right of the building (850, 178), start-anchored | above the roof (28, 92) start |
| «eight» | eight consulting rooms | the eight room boxes draw left to right, 0.12 s apart (sfx pop) | same order, rooms 43–47 wide |
| «needs» | each needs network jacks | a two-port wall plate pops in every room, left to right | plates at s 0.8, y 250 |
| «equipment» | all the network equipment | three rack-glyph boxes slide into the network room (0.5 s) | in the box y 400–470 |
| «down» | down here, ground floor | tag "floor 1" (850, 350) and the network room's glow, drawn whole | under the ground line (28, 512), drawn whole |

b1 SAY: "The installer measures the way to the farthest room. Up through the floor, along the ceiling, and down inside the wall. It comes to about one hundred twenty meters of cable, for that one jack."
| cue | said | desktop | phone |
|---|---|---|---|
| «installer» | the installer measures | a tape-measure glyph (local) pops above the network room (212, 326); "not to scale" tag (832, 414) end-anchored | (148, 366); tag (516, 92) end |
| «farthest» | the farthest room | the last room (right end) gets a dashed ring and its plate glows | room centre x 488 |
| «Up» | up through the floor | the dashed `long` route draws from the room's top edge to the riser and up (0.9 s) | the spec's phone points, same three legs |
| «along» | along the ceiling | it runs right along floor 2's ceiling band (0.9 s) | y 114 |
| «inside» | down inside the wall | it drops to the jack (0.4 s) | to y 241 |
| «hundred» | about 120 meters | the tag "≈ 120 m of cable route" types under the building (480, 462) (0.7 s) | (270, 528) |

b2 SAY: "Here's the first idea most people have: fine, order one long cable. The link light might even come on. So why does Dana, your mentor at the clinic, cross that line out before the order goes in?"
| cue | said | desktop | phone |
|---|---|---|---|
| «idea» | the first idea | the "≈ 120 m" tag slides left to (60, 462), start-anchored | the tag stays at y 528 |
| «long» | order one long cable | an order card frames at x 420–900, y 440–500; "1 × copper cable, 120 m" types in it | card x 24–516, y 548–604 |
| «light» | the link light might come on | a small link light at the far jack blinks on (a pulsing ring) | beside the plate at x 488 |
| «why» | so why | an amber "?" at the card's right end | (490, 580) |
| «cross» | does Dana cross it out | a line strikes through the card's text (0.4 s); neutral, not red: it's a decision, not a fault | same card |
| «order#2» | before the order goes in | the struck card shakes once, drawn whole | same card |

b3 SAY: "And that's only the first question. Where should the second floor's switch live? What is it bolted into? How does it stay cool? And who's allowed to touch it? By the end of today's class, you'll have an answer to each one, and you'll fill in a better order sheet than that."
| cue | said | desktop | phone |
|---|---|---|---|
| «first» | the first question | the order card folds into the dock chip "120 m: how?" (top lane, start-anchored (40, 46), replacing the "headquarters" tag); the "≈ 120 m" tag leaves with it | the 120 m tag and the floor tags leave with the fold |
| «live» | where should the switch live? | the building dims to 35%, its text to 0; chip 1 "where does it live?" (150, 480) | 2 × 2 grid: (36, 536) start |
| «bolted» | what is it bolted into? | chip 2 "what holds it?" (370, 480) | (284, 536) |
| «cool» | how does it stay cool? | chip 3 "how is it cooled?" (590, 480) | (36, 576) |
| «touch» | who can touch it? | chip 4 "who can touch it?" (810, 480) | (284, 576) |
| «answer» | an answer to each one | the four chips glow in turn (0.2 s apart) and shift up 6 units | same chips |
| «better» | a better order sheet | the building goes to 0; an OPAQUE blank sheet with six dashed lines draws, centred, 220 × 210 (0.5 s) | centred (270, 290), 240 × 200 |
- Motion: b0 the floor, rooms, jacks, gear; b1 the route in three legs, then its length; b2 the order card, the light, the
  strike; b3 the fold, four chips, the blank sheet. Longest quiet ≤ 12 words.
- Phone: the building fills y 100–492; the length tag y 528, the order card y 548–604, then the four chips.
- Story rule: symptoms and questions only. The link light is explained in limit b6; the four questions return in path b6 and are answered in final b0.
### 2 · title — The Closets: Cables, Racks, and Air (`title-icons`)
visual: `{ kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 2.4 · Part 1', title: 'The Closets: Cables,
Racks, and Air', sub: 'MDF and IDF, racks, airflow, patch panels, fiber panels, and locks.', icons: ['rack', 'twist', 'fiber', 'fan',
'lock'], pill: { text: 'Part 1 of 2', cue: 'p1' } }`. No lab name reused. Desktop two lines at 64; phone three lines at 44. All five icon kinds exist
in np-1-2's Glyph.

b0 SAY: "This is chapter two point four: physical installations. Part one is the closets: the cables, the racks, and the air."
| cue | said | desktop | phone |
|---|---|---|---|
| «physical→almost» | physical installations | the sub fades in | three lines of ≤ 32 |
| «one→p1» | part one | the pill "Part 1 of 2" pops | under the sub |
- Motion: the title rises, the sub, the pill. Phone: as teach.js draws it.
### 3 · map — The chapter map (`part-map`, two parts)
visual: `CHAPTER_2_4_MAP` (Shared sections), current 0, previewCue 'preview', minutesCue 'mins', itemCues ['i1' … 'i6'],
peekCues { peek2: 1 }, peekItemCues { 1: ['pk1', 'pk2', 'pk3', 'pk4', 'pk5'] }, peekEndCue 'six1', brightenCues { teach: 0, cable2: 0 }, tags [{ text:
'← 120 m: answer', cue: 'answer2', at: [456, 264], anchor: 'end', pAt: [500, 282], pAnchor: 'end' }]. Item baselines from teach.js: desktop 228 + 36 n;
phone (two-line title) 248 + 34 n. The tag (15 characters ≈ 188 wide) starts at x 268, right of "• MDF and IDF" (ends ≈ 210). No Lab 35 tag: plan b0 names
the lab seconds later (v2; this also removes v1's tag on the wrong topic).

b0 SAY: "Here's the map. This chapter is two classes. Today is the closet itself, and everything that's bolted into it. Next class keeps it running: battery backup, power, temperature and humidity, fire, and planning a whole closet."
| cue | said | desktop | phone |
|---|---|---|---|
| «map→here» | the map | both cards + "You are here" on Part 1 | Part 1's card open, Part 2's one-line card under it |
| «classes→mins» | two classes | "about N min" on each card | on the open card |
| «closet→preview» | today is the closet itself | Part 1's six items fade in at 35%, 0.5 s apart | in the open card |
| «bolted→teach» | everything bolted into it | Part 1's card glows once | the open card glows |
| «Next→peek2» | next class | Part 2's card rings | Part 2's card opens on top |
| «battery→pk1» | battery backup | "UPS" brightens | in Part 2's open card |
| «power→pk2» | power | "Power: PDUs, amps, volts" | in Part 2's open card |
| «temperature→pk3» | temperature and humidity | "Temperature and humidity" | in Part 2's open card |
| «fire→pk4» | fire | "Fire" | in Part 2's open card |
| «planning→pk5» | planning a whole closet | "Planning a closet" brightens, drawn whole | in Part 2's open card |

b1 SAY: "Today has six stops. One cable, followed from the desk to the core. The MDF and the IDF, the two kinds of network room. Racks, and how to size one. Airflow, which is the one people get backwards. Then patch panels and fiber panels. And last, the locks."
| cue | said | desktop | phone |
|---|---|---|---|
| «six→six1» | six stops | Part 2's ring settles | Part 1's card opens again |
| «cable→i1» | one cable, desk to core | "From desk to core" to full | y 248 |
| «MDF→i2» | the MDF and the IDF | "MDF and IDF" | y 282 |
| «Racks→i3» | racks | "Racks" | y 316 |
| «Airflow→i4» | airflow | "Airflow" | y 350 |
| «patch→i5» | patch panels and fiber panels | "Patch and fiber panels" | y 384 |
| «last→i6» | the locks | "Locks" to full, drawn whole | y 418 |

b2 SAY: "And that one-hundred-twenty-meter cable from the opening? You'll get its answer early, right after we meet the main network room."
| cue | said | desktop | phone |
|---|---|---|---|
| «cable→cable2» | that cable from the opening | Part 1's card glows | the open card glows |
| «answer→answer2» | its answer comes early | "← 120 m: answer" on item 2's line | end-anchored (500, 282) |
- Motion: cards, previews, the ring and five peeks, six items, one tag. Longest quiet ≤ 12 words.
- Phone: Part 1's card open with six items (last baseline 418); Part 2's opens on «Next» and folds back on «six».
### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l35', 'v2', 'p2', 'l36', 'l37', 'quiz']; previewRows: true; labDesc `LAB_DESC_2_4`; lineCues {
l35: { desc: 'd35', opens: 'o35' } }; rowPulse { back0: 'l35', add1: 'l35', map1: 'l35', file1: 'l35', guest1: 'l35', size2: 'l36',
chain2: 'l37', fire2: 'l37' }; heights (Shared sections, Part 1's). Rows from `classPlan()` with the 2.4 PATHS (the same
eight-row shape as 2.1–2.3).

b0 SAY: "Here's how it works. This video is today's class. Your homework is pages one to six, and then Lab thirty-five, Two Closets and a Backbone."
| cue | said | desktop | phone |
|---|---|---|---|
| «video→today» | this video is today's class | today's row highlighted | row 1 |
| «six→p» | pages one to six | "Read pages 1–6" lights | row 2 |
| «thirty-five→l35» | Lab 35 | "Lab 35: Two Closets and a Backbone" lights | row 3 |
| «Closets→back0» | Two Closets and a Backbone | the row pulses, drawn whole | row 3 |

b1 SAY: "You'll find the main network room in Packet Tracer, add a switch for the second floor, and write the map of its patch panel. It opens the file you saved at the end of Lab thirty-four, the one with the staff logins and the guest network."
| cue | said | desktop | phone |
|---|---|---|---|
| «main→d35» | find the main network room | "~50 min · Two closets, one backbone" types | row 3, line 1 |
| «add→add1» | add a switch | the row pulses | row 3 |
| «map→map1» | the map of its patch panel | it pulses again | row 3 |
| «file→file1» | the file you saved | the row pulses | row 3 |
| «thirty-four→o35» | at the end of Lab 34 | "opens brightwater-2-3-secure.pkt" types | row 3, line 2, the full file name |
| «guest→guest1» | the one with the guest network | the row pulses, drawn whole | row 3 |

b2 SAY: "Then next class, part two, with its pages and two more labs that carry on from this one. Lab thirty-six is the rack, the power, and the cooling. Lab thirty-seven is monitoring, a fire plan, and locks. And then, the chapter quiz."
| cue | said | desktop | phone |
|---|---|---|---|
| «two→v2» | part two | "Class: video part 2" lights | row 4 |
| «pages→p2» | its pages | "Read pages 7–11" lights | row 5 |
| «thirty-six→l36» | Lab 36 | Lab 36's row lights ("~45 min · Rack, amps, UPS, airflow") | row 6 also shows its "opens" line |
| «sizes→size2» | sizes the rack, power, cooling | the row pulses | row 6 |
| «thirty-seven→l37» | Lab 37 | Lab 37's row lights ("~45 min · Logs, fire plan, locks") | row 7 also shows its "opens" line |
| «chain→chain2» | all three make one chain | Lab 37's row pulses | row 7 |
| «fire→fire2» | monitoring, a fire plan, locks | it pulses again | row 7 |
| «quiz→quiz» | the chapter quiz | the quiz row lights, drawn whole | row 8 |
- Motion: each row lights on its word; the chain is row pulses. Longest quiet ≤ 12 words.
- Phone: eight rows at 35% until they light. The 76-unit lab rows (35, 36 and 37) each draw two lines: "~time · purpose" and "opens <file>" (that is what teach.js does; keep it).
### 5 · path — From desk to core (`desk-path`, new; LinkPath, MainRoom, PortZoom, the order sheet)
Set from frame 1: np-1-5's **LinkPath** (chapter 1.5's drawing, a callback) at 0 except the PC and the empty baseline; it is built part by part from
the DESK end. **Desktop:** `y` 300, `x1` 690, in translate(230, 0): switch x 290–380, patch cord 380–438, patch panel 438–460, wall cable 460–733, wall
jack 733–753, cord 753–848, PC 848–920; label lanes y 266 (switch, patch panel, wall jack, PC) and y 238 (cords, wall cable), labels override { wall:
'horizontal cable', sw: null }, with the scene's own "access switch" at (312, 266), 19 / 700. The **main room** (x 36–212, y 214–392, title "main room" (124,
204)) is at 0 until b3: icons at (80, 254), (146, 254), (80, 336), (146, 336) s 0.5, labels 30 below ("core", "routers", "firewall", "internet"). **Phone:**
LinkPath vertical `px` 150, `py` 236, `scale` 0.72 (switch y 223–249 … PC y 528–563, labels start-anchored at x 183); the main room x 60–500, y 84–182, title start
(60, 77), icons in one row (y 124, labels y 166: "core" 110, "routers" 212, "firewall" 324, "internet" 440); the backbone is y 182–223 on x 150. Lower lane: desktop y
440–516, phone y 584–640.

b0 SAY: "Let's follow one connection, the way a cable installer would. You met most of this path in chapter one point five, and today each part gets its proper name. It starts at the desk: the PC plugs into the wall with a patch cord, a short, flexible cable that's easy to swap."
| cue | said | desktop | phone |
|---|---|---|---|
| «follow» | follow one connection | a dot starts at the PC and waits, pulsing; the PC glows | PC at (150, 545) |
| «installer» | the way an installer would | top-lane chip "the installer's view" (start-anchored (40, 46)) | (40, 46) |
| «path» | most of this path | the empty baseline of the path draws dashed, PC → left (0.6 s) | PC → up |
| «five» | in chapter 1.5 | the chip changes to "chapter 1.5's path", 2.5 s | same chip |
| «name» | its proper name | seven empty label slots pop along it | slots at x 183 |
| «desk» | starts at the desk | "PC" label pops; the desk outline under it | label (183, 552) |
| «wall» | plugs into the wall | the wall jack draws with its label | label y ≈ 472 |
| «patch» | a patch cord | the cord draws jack ↔ PC; "patch cord" types | label y ≈ 501 |

b1 SAY: "Behind the jack, the cable changes. This one is solid copper: stiffer wire, made to stay still. It runs through the ceiling to a closet on the same floor, installed once, then left alone. That's horizontal cabling. Some of it runs up a wall, so the word isn't about the angle. It means the cable stays on one floor."
| cue | said | desktop | phone |
|---|---|---|---|
| «jack» | behind the jack | the jack glows and its plate turns to show its back | jack at y ≈ 462 |
| «solid» | solid copper | a zoom circle: one thick wire in its jacket (np-1-5 CableEnd `utp`), tag "solid copper" (600, 470) | circle (430, 330) r 50, tag (430, 404) |
| «still» | made to stay still | the wire in the zoom stays rigid while a small arrow pushes it | in the circle |
| «ceiling» | through the ceiling | the wall cable draws jack → left (0.9 s) | jack → up |
| «closet» | a closet on the same floor | LinkPath's `closet` outline draws where the switch and panel will be | outline y 211–312 |
| «once» | installed once | the cable's flow dashes stop; it turns steady | same |
| «horizontal» | horizontal cabling | the label "horizontal cable" types above it | label y ≈ 391 |
| «wall» | some of it runs up a wall | the zoom leaves; a small arrow "↑" at (560, 470) | (400, 330) |
| «angle» | not about the angle | a second arrow "→" beside it (610, 470) | (450, 330) |
| «means» | it stays on one floor | the tag "same floor = horizontal" types in their place | two lines (430, 336 / 362) |

b2 SAY: "In the closet, that cable ends on the back of a patch panel, a row of numbered jacks in a rack. From the front of the panel, a second patch cord goes to a port on the access switch. That's the switch the desks connect to."
| cue | said | desktop | phone |
|---|---|---|---|
| «closet» | in the closet | the closet outline glows | outline y 211–312 |
| «back» | the back of a patch panel | the panel draws; its label types | label y ≈ 311 |
| «numbered» | a row of numbered jacks | the panel's three jacks light in turn | same |
| «front» | from the front of the panel | the panel's front edge glows | same |
| «second» | a second patch cord | the second cord draws panel → switch (0.6 s) | label y ≈ 267 |
| «access» | the access switch | the switch draws; "access switch" types | label (183, 243) |
| «That's» | the switch the desks connect to | the moving dot rides PC → switch once (1.0 s), the whole path glowing | dot rides up |

b3 SAY: "The access switch then needs a way to the building's main network room. That link is called backbone cabling, and it's usually fiber. Each end finishes on a fiber distribution panel, the glass version of that patch panel. And in the main room, it meets the core switch, the one that all the other switches connect to. The routers, the firewall, and the internet provider's line are in there too."
| cue | said | desktop | phone |
|---|---|---|---|
| «needs» | needs a way | a dashed stub with a "?" at the switch's left end | at its top end |
| «main» | the building's main network room | the main-room box draws with its title | y 84–182, title (60, 77) |
| «backbone» | backbone cabling | a double line draws switch → main room (x 290 → 212); "backbone" types under it (220, 356) start | "backbone" (196, 208) start |
| «fiber» | usually fiber | its label continues ": fiber"; a light pulse runs along it | same line |
| «end» | each end | a small panel box at each end: x 198–206 (inside the room) and x 280–288 (inside the closet), 40 tall | 40 × 8 boxes at (150, 174) and (150, 217) |
| «glass» | the glass version of the patch panel | "fiber panels" (220, 382) start types | (372, 208) start |
| «meets» | it meets | the light pulse arrives inside the main room and the box glows | same |
| «core» | the core switch | icon + "core" pop | x 110 |
| «routers» | the routers | icon + "routers" | x 212 |
| «firewall» | the firewall | icon + "firewall" | x 324 |
| «internet» | the provider's line | icon + "internet", drawn whole | x 440 |

b4 SAY: "Now step back and ask which parts can move. The cable in the wall stays put. The backbone stays put. When a desk moves, you move a patch cord. So the permanent parts never change, and every change is a cord. That system is called structured cabling, and it's the idea underneath today's class."
| cue | said | desktop | phone |
|---|---|---|---|
| «move» | which parts can move? | the labels dim to 60%; a "?" over the path | "?" at (430, 330) |
| «wall» | the cable in the wall stays put | a padlock pops on the horizontal cable (597, 330) | (118, 385) |
| «backbone» | the backbone stays put | a padlock on the backbone (251, 306) | (104, 200) |
| «cord» | move a patch cord | both cords wiggle and glow | same cords |
| «permanent» | the permanent parts | both padlocks glow; tag "permanent: stays" (597, 440) | (270, 604) |
| «change#2» | every change is a cord | tag "change: a patch cord" (597, 470) | (270, 630) |
| «structured» | structured cabling | the two tags join under one title "structured cabling" (597, 412) | title (270, 580) |
| «underneath» | the idea under this class | the whole path glows once, drawn whole | same |

b5 SAY: "Here's what that buys you. A consulting room gets a second device, say a label printer. Without this system, somebody pulls a new cable through the ceiling. With it, the room already has a spare jack, and its cable is already waiting on the panel. So you add one cord in the closet, and the printer is connected."
| cue | said | desktop | phone |
|---|---|---|---|
| «room» | a consulting room | a dashed room outline draws round the PC and its jack | round (150, 545) and the jack |
| «second» | a second device | the tags and all seven labels go to 0; the main room steps back to 25% | the labels go to 0 |
| «printer» | a label printer | a printer glyph slides in under the PC (884, 400) | (400, 545), PC stays at (150, 545) |
| «pulls» | pulls a new cable | an amber dashed what-if line from the printer up to the switch | (400, 453) → (440, 453) → (440, 236) → (178, 236) |
| «ceiling» | through the ceiling | a ladder glyph (local) pops on it (620, 380) | (440, 340) |
| «spare» | already has a spare jack | the what-if fades; jack 2 lights under jack 1 (743, 400) and the printer's cord plugs in | jack 2 (400, 465) |
| «waiting» | its cable waits on the panel | cable 2 draws solid, jack 2 → panel; **PortZoom** opens in the free lower left (x 60–200, y 330–500): the panel's jacks "1" and "2", 40 tall, 70 apart, with a plug in 1 | cable 2 (400, 453) → (400, 301) → (172, 301); PortZoom x 330–500, y 190–290 |
| «add» | add one cord in the closet | a second plug drops into jack "2" in the zoom (0.5 s) and its cord draws to the switch | in the zoom |
| «connected» | the printer is connected | a ✓ at the printer, drawn whole (sfx pop) | ✓ (446, 545), drawn whole |

b6 SAY: "So here's a real order sheet for the second floor. It starts with the four questions from the opening: where the closet goes, the rack that holds everything, the airflow, and the lock. And it adds two you now know to ask about: the backbone, and the panels. Six lines, and I'll tick each one off as we finish it."
| cue | said | desktop | phone |
|---|---|---|---|
| «sheet» | the order sheet | the path goes to 0; the opaque **order sheet** (DecisionsCard, box [250, 96, 710, 430], title "Order sheet: floor 2") draws with six dashed lines | box [36, 100, 504, 520] |
| «four» | the four questions | the opening's four chips fly in and wait at the sheet's left edge | they wait under the sheet, y 556 / 592 |
| «closet» | where the closet goes | chip 1 lands on line 1 and becomes "Where it goes" | line 1 |
| «rack» | the rack | chip 2 lands on line 3: "The rack" | line 3 |
| «airflow» | the airflow | chip 3 lands on line 4: "The airflow" | line 4 |
| «lock» | the lock | chip 4 lands on line 6: "The lock" | line 6 |
| «adds» | it adds two | lines 2 and 5 glow | lines 2 and 5 |
| «backbone» | the backbone | line 2 types "The backbone" | line 2 |
| «panels» | the panels | line 5 types "The panels" | line 5 |
| «Six» | six lines | the sheet folds into the tracker (top lane, six dots; 0.7 s) | six dots in the top lane |
| «finish» | tick each one off | the first dot gets its ring, drawn whole | first dot |
- Motion: the path is built from the desk end, one part per name; b4 locks and wiggles; b5 the second device and a visible plug; b6 four
  chips land, two lines are added, the fold. Longest quiet ≤ 12 words.
- Phone: the path is the column x 60–260 with labels at x 183–345; zooms and tags use x 300–516; the main room sits across the top; the sheet takes the frame
  in b6. PortZoom on phones shares x 330–500 with the what-if line's old path (gone by then) and cable 2 (y 301, below it): builder settles with the preview.
### 6 · rooms — The main room: the MDF (`main-room`, new; Building, DemarcStrip, the tracker)
Set from frame 1: **Building**, floor 2's rooms at 0 and no closet drawn there; the ground-floor room's box empty with its label "network room"; the tracker (top
lane right) with `teaching: 0`. The room's slots are in the spec. Lower lane: desktop y 440–516, phone y 516–640. No floor tags.

b0 SAY: "Line one: where does the equipment go? A building can use two kinds of network room. The main one is the MDF, the main distribution frame. It's an odd name for a room. It comes from the telephone companies, whose cables ended on one big metal frame."
| cue | said | desktop | phone |
|---|---|---|---|
| «one» | line one | the tracker's pill "Where it goes" (dashed, being taught) | the lane pill for 2.5 s |
| «kinds» | two kinds of network room | two tags in the lower lane: "main room" (200, 470) and a dashed "?" (400, 470) | (110, 532), (250, 532) |
| «MDF» | the MDF | the box's label flips to "MDF" (92, 322), glow | (44, 372) |
| «distribution» | main distribution frame | "main distribution frame" types beside it (148, 322) | (96, 372) |
| «odd» | an odd name for a room | an amber "?" over the word "frame" | same word |
| «telephone» | the telephone companies | a metal frame with a fan of phone wires draws (780, 470); tag "phone cables", end-anchored (730, 477) | glyph (430, 580), tag end-anchored (380, 586) |
| «frame#2» | one big metal frame | the frame glows, drawn whole | same |

b1 SAY: "At headquarters, the MDF is that ground-floor network room. The internet provider's line comes in here, and it stops at a point called the demarc, short for demarcation point. Up to the demarc, the provider fixes it. Past the demarc, it's yours."
| cue | said | desktop | phone |
|---|---|---|---|
| «ground-floor» | that ground-floor network room | the MDF box glows; the frame and the tags leave | same |
| «line» | the provider's line comes in | a line draws from the left edge to the wall box; the **DemarcStrip** opens in the lower lane, joined to the building by two thin leaders: the same line, large, y 470, x 60 → 900, with a cloud (100, 470) and the MDF's switch (860, 470) | strip line y 556, x 36 → 504; "provider" centred (86, 536) |
| «demarc» | the demarc | the wall box pops in the building (112, 366) and as a 40 × 36 box at (480, 470) in the strip; "demarc" (480, 440) | building slot x 78; strip box 28 × 32 at (200, 556) |
| «demarcation» | short for demarcation point | "demarcation point" (480, 512) | "= demarcation point" start (228, 536) |
| «Up» | up to the demarc, the provider fixes it | the left half of the line thickens; "provider fixes" (280, 506) | bracket y 576, x 36–188; "provider fixes" (112, 604) |
| «Past» | past the demarc, it's yours | the right half thickens; "you fix" (680, 506) | bracket x 212–504; "you fix" (358, 604) |

b2 SAY: "That one point saves you hours. When the internet is down, your first question is which side of the demarc the fault is on. Fault on the provider's side? You call them. On your side? You open the toolbox."
| cue | said | desktop | phone |
|---|---|---|---|
| «hours» | saves you hours | a stopwatch glyph at the strip's demarc (520, 446); "demarcation point" fades | (200, 520); "= demarcation point" fades |
| «down» | the internet is down | the strip's cloud greys with "internet: down" (110, 506); the stopwatch leaves | "internet: down" replaces "provider", start (36, 536) |
| «side» | which side of the demarc? | an amber "?" sits over the left half (280, 450), then the right (680, 450), 0.5 s each | (184, 526), then (358, 526) |
| «provider's» | on the provider's side | the left half glows | left bracket glows |
| «call» | you call them | a phone glyph (380, 450) | (112, 626) |
| «toolbox» | you open the toolbox | a toolbox glyph (local) (780, 450), drawn whole | (358, 626), drawn whole |

b3 SAY: "The MDF also holds the core of the network: CoreSW, the wireless controller, the firewall, and often the servers, like AuthServer. And every backbone cable in the building ends in this room. So, the provider's line, the core, the backbone ends. That's how you recognize an MDF in a question."
| cue | said | desktop | phone |
|---|---|---|---|
| «core» | the core of the network | the strip leaves; the room's slot outlines draw | same |
| «CoreSW» | CoreSW | the switch slot fills (212, 366) + label | (148, 422), label lane B y 478 |
| «controller» | the wireless controller | its slot fills (322, 366) | (236, 422), lane A y 454 |
| «firewall» | the firewall | its slot fills (426, 366) | (322, 422), lane B |
| «servers» | often the servers | the server slot (535, 366) "AuthServer" | (384, 422), lane A |
| «backbone» | every backbone cable | the fiber-panel box at (594, 324) with three cable stubs; "fiber panel" (632, 330) start | box (484, 372); "fiber panel" end-anchored (502, 404) |
| «line» | the provider's line | the demarc slot glows | same |
| «core#2» | the core | the CoreSW slot glows | same |
| «ends#2» | the backbone ends | the fiber-panel box glows | same |
| «recognize» | recognize an MDF | tag "demarc + core + backbone ends = MDF" types in the lower lane (60, 470) | two lines (36, 532) / (36, 558) |
- Motion: one thing per name: the frame, the line, the demarc, the side question, five slots, the three clues. Longest quiet ≤ 12 words.
- Phone: Building y 100–492; the MDF's labels in two lanes (y 454 and y 478); the lower lane holds the strip (b1–b2) or the clue line (b3), never both.
- No closet is drawn on floor 2 in this scene, so the guess in limit b4 isn't given away.
### 7 · limit — Ninety plus ten (`copper-limit`, new; LinkPath, Building, the tracker)
Set from frame 1: **LinkPath**: desktop y 230, x 60–900; phone vertical at the code's real defaults `px` 150, `py` 110, `scale` 1 (path y 92–564, total line y
600); `labels.wall: 'horizontal cable'` on both. Its bracket tiers are at 0. The Building is at 0 until b3 (LinkPath goes to 0 first, 0.4 s). The dock
chip "120 m: how?" is back in the top lane, left.

b0 SAY: "So can that one room serve the whole building? The answer starts with a number from chapter one point five. A twisted-pair link, the copper we've been following, can be one hundred meters at most."
| cue | said | desktop | phone |
|---|---|---|---|
| «room» | that one room | the dock chip pulses | chip at (40, 46), the dots faded |
| «number» | a number you know | the path glows end to end | same |
| «twisted-pair» | a twisted-pair link | a `twist` glyph shows above the wall cable for 1.2 s (451, 130) | (90, 315) |
| «hundred» | 100 meters at most | tier 2's bracket under the whole path: "100 m, switch to PC", drawn whole | the outer bracket + total line y 600, drawn whole |

b1 SAY: "Those hundred meters come in two parts. Ninety is the solid cable in the walls. The last ten is for the patch cords, both of them added together, at the closet and at the desk."
| cue | said | desktop | phone |
|---|---|---|---|
| «parts» | two parts | the bracket splits with two small ticks | outer bracket ticks |
| «Ninety» | 90 in the walls | tier 1's bracket under the wall cable: "90 m" | the wall's bracket; "90 m" y 346 |
| «ten» | the last 10 | the two cords' brackets draw | brackets on both cords |
| «both» | both cords together | "10 m, both cords" joins them (label at the closet cord's bracket) | "10 m in all" beside each cord |
| «closet» | at the closet | the closet cord glows, then the desk cord | same |

b2 SAY: "Learn both numbers, because questions play them against each other. One hundred meters is the whole link, from the switch to the PC. Ninety is only the horizontal part, the cable in the walls. So when a question says in the walls, or horizontal, the answer is ninety."
| cue | said | desktop | phone |
|---|---|---|---|
| «both» | learn both numbers | two empty number cards frame in the lower half, centred (270, 430) and (690, 430), 300 × 84 | cards x 364–516, y 150–240 and y 300–390 |
| «hundred» | one hundred meters | "100 m" types in card 1 | card 1 |
| «whole» | the whole link | card 1's second line "whole link" types; tier 2 glows | card 1 |
| «Ninety» | ninety | "90 m" types in card 2 | card 2 |
| «horizontal» | the horizontal part | card 2's second line "horizontal, in the walls" types; tier 1 glows | "in the walls" |
| «says» | when a question says | a magnifier glyph rides over card 2 | over card 2 |
| «answer» | the answer is ninety | card 2 gets a ✓, drawn whole | same |

b3 SAY: "And measure the cable, not the map. A room can look close on the floor plan, but the cable goes up to the ceiling, around the corner, and down the wall again. What counts is the cable route."
| cue | said | desktop | phone |
|---|---|---|---|
| «map» | not the map | the path and cards go to 0; the Building draws (rooms, plates, MDF; NO closet) | Building y 100–492 |
| «close» | can look close | a straight dotted line MDF → a middle room, tag "looks close" on an opaque pill (640, 184) | (400, 200) |
| «ceiling» | up to the ceiling | the real route draws solid: up the riser | riser x 212 |
| «corner» | around the corner | along the band | y 114 |
| «counts» | what counts is the route | the dotted line fades; the route glows; tag "count the route" (60, 470) | (36, 528) |

b4 (predict) SAY: "Now, our farthest room: one hundred twenty meters of route from the MDF. You have three offers. Better cable, Cat 6a, for the whole run. Longer patch cords, to stretch it. Or a second closet, up on that floor. Which one fixes it? Take a second and pick."
| cue | said | desktop | phone |
|---|---|---|---|
| «farthest» | our farthest room | the 120 m route draws, amber past its 90 m point (75% of its length, on the ceiling band) | amber from x ≈ 440 on the band |
| «twenty» | 120 meters | the tag "120 m > 90 m" replaces "count the route" (60, 470) | (36, 528) |
| «Better» | better cable, Cat 6a | card 1 "Cat 6a cable" (330, 480) | list (36, 560) |
| «Longer» | longer patch cords | card 2 "longer cords" (540, 480) | (36, 590) |
| «second» | a second closet | card 3 "a closet upstairs" (770, 480) | (36, 620) |
| «Which» | which one? | the three cards glow in turn | same |
- predict `{ id: 'far-room', q: 'The farthest room is 120 m of cable route from the MDF. What fixes it?', options: ['Cat 6a cable for the whole run', 'Longer patch cords at both ends', 'A second closet, on that floor'], answer: 2, reveal: 'Every twisted-pair run stops at 100 m (90 m in the walls). A closet on the floor makes the runs shorter.' }`

b5 SAY: "The closet. Cat 6a can carry faster links, but its limit is the same: ninety in the walls, and one hundred in all. Longer cords only eat into that hundred. Fiber to every desk would reach, but most PCs and phones use copper jacks. So the distance has to shrink: a switch, closer to the desks. If you checked the limit before the products, that's the right order."
| cue | said | desktop | phone |
|---|---|---|---|
| «closet» | the closet | card 3 gets a ✓ (sfx pop) | y 620 |
| «still» | still 100 meters | card 1 greys with a neutral ✕; its text becomes "still 100 m" | y 560 |
| «same» | the same hundred | card 2 greys with a neutral ✕, "same 100 m" | y 590 |
| «Fiber» | fiber to every desk? | "fiber to every desk:" types under the cards (60, 510) | takes the tag's line (36, 528) |
| «reach» | it would reach | a ✓ "reaches" after it | same |
| «copper» | most use copper | it finishes " most PCs use a copper jack" | same line |
| «shrink» | the distance has to shrink | the route's amber part blinks twice | same |
| «closer» | a switch closer to the desks | an empty dashed slot draws in the middle of floor 2 (402–498) | (226–318) |
| «limit» | the limit before the products | cards 1 and 2 leave; card 3 stays | same |
| «order» | the right order | "limit first, then products" replaces the fiber line, drawn whole | (36, 528), drawn whole |

b6 SAY: "And that link light from the opening? Copper's signal fades with every meter, and past one hundred, nobody promises it will arrive strong enough. The light may still come on, while frames get lost, or the speed drops. A light means there's a signal. It doesn't mean the cable is good."
| cue | said | desktop | phone |
|---|---|---|---|
| «light» | that link light | card 3 and the lower text leave; the far jack's link light from open b2 returns | list and line leave; light at x 488 |
| «fades» | the signal fades | a wave runs along the route, shrinking as it goes (1.2 s) | same route |
| «hundred» | past 100 m | a tick "100 m" on the route's band (on the LONG copper route, which really passes it) | on the band |
| «strong» | strong enough? | the wave reaches the jack almost flat, amber | same |
| «come» | the light may come on | the link light pulses on | same |
| «lost» | frames get lost | chip "lost frames" (300, 470) | (36, 528) |
| «drops» | the speed drops | chip "slower speed" (480, 470) | (190, 528) |
| «signal#2» | a light means a signal | tag "light = a signal" types (60, 506) | (36, 566) |
| «cable» | not that the cable is good | it finishes ", not a good cable", drawn whole | (36, 592), drawn whole |
- Motion: brackets, cards, the straight line vs the route, the three offers, the fading wave. Longest quiet ≤ 12 words.
- Phone: LinkPath vertical at the left (labels x 196–346), its cards at x 364–516; then the Building with the lower lane; the offers as a list y 560 / 590 / 620.
### 8 · idf — The floor closet: the IDF (`floor-closet`, new; Building, FloorStack, the tracker)
Set from frame 1: the Building as limit left it: rooms, plates, the MDF, the empty dashed slot mid-floor 2; the long route fades with the dissolve. The dock chip
"120 m: how?" (top lane, left; on phones the dots are faded for it). Lower lane empty.

b0 SAY: "That closet has a name: the IDF, the intermediate distribution frame. Intermediate means in between, and it sits between the MDF and the desks. It's a smaller wiring closet that serves one floor, or one area. Inside, you'll find the access switches, the patch panels for that area's horizontal cables, and a backbone link back to the MDF."
| cue | said | desktop | phone |
|---|---|---|---|
| «IDF» | the IDF | a NEW switch outline drops into the slot from above with a small "new" tag, and the closet box closes round it; label "IDF" (450, 150). CoreSW stays in the MDF | box x 226–318, label (272, 158) |
| «intermediate» | intermediate distribution frame | "intermediate distribution frame" types (60, 470) | (36, 532) |
| «between#2» | between the MDF and the desks | an arrow chain MDF → closet → one desk plate pulses along (0.9 s) | same chain |
| «smaller» | a smaller wiring closet | the closet box and the MDF box pulse together, small beside big | same |
| «floor» | serves one floor, or one area | floor 2 glows | same |
| «access» | the access switches | the switch bar fills; label right of the closet with a leader: "access switch" (512, 206) start | (326, 216) start |
| «patch» | the patch panels | the panel bar fills; "patch panel" (512, 182) | (326, 190) |
| «backbone» | a backbone link back | the backbone draws closet → riser → MDF (0.8 s); "backbone" (512, 230) | (326, 242); the spec's phone `bb` points |

b1 SAY: "So the second floor gets its own IDF, right in the middle of the floor, because that keeps the longest run short. We'll call it IDF-2. From there, every jack on the floor is less than sixty meters of cable away. Sixty is well inside ninety. And that answers the question we opened the class with."
| cue | said | desktop | phone |
|---|---|---|---|
| «second» | the second floor | the three side labels and the full name leave; floor 2 glows | same |
| «middle» | in the middle of the floor | two equal arrows, left and right, along the ceiling band | y 114 |
| «longest» | keeps the longest run short | the two arrows' ends glow | same |
| «IDF-2» | IDF-2 | the label types "IDF-2" | (272, 158) |
| «every» | every jack on the floor | the arrows leave; eight horizontal runs draw to the plates (0.08 s apart), each with a small "× 2" at its plate | runs along y 114; one tag "8 rooms × 2 jacks", end-anchored (516, 92), instead of the eight marks |
| «sixty» | less than 60 meters | "every jack < 60 m" types (60, 470) | (36, 532) |
| «ninety» | well inside 90 | it continues " ✓ under 90 m" | same line |
| «answers» | that answers it | the dock chip gets its ✓ and "a closet on the floor" beside it (sfx chime) | the dots stay faded; the chip with its ✓ slides to the lane's centre (270, 46) |

b2 SAY: "Here's the trap. Don't judge by which room is bigger, or colder, or has a lock on the door. Ask what the room holds. The provider's line and the core: that's the MDF. Access switches and patch panels for one floor: that's an IDF."
| cue | said | desktop | phone |
|---|---|---|---|
| «trap» | the trap | the lower lane clears; "don't judge by:" types (60, 470); the dock chip leaves | (36, 532) |
| «bigger» | bigger | chip "bigger?" (290, 470) | centred (86, 566) |
| «colder» | colder | chip "colder?" (420, 470) | centred (200, 566) |
| «lock» | or has a lock | chip "locked?" (550, 470); then each gets a neutral strike in turn (0.3 s apart) | centred (314, 566) |
| «holds» | what the room holds | chip "what's inside? ✓" pops (730, 470) | start (50, 606) |
| «core» | the line and the core: MDF | the demarc and CoreSW glow | same |
| «Access» | access switches and panels: IDF | the closet's two bars glow | same |
| «one» | for one floor | floor 2 glows | same |

b3 SAY: "So how many IDFs does a building need? As many as the distances ask for, and usually just one MDF. In a taller building, each floor often gets one, stacked above each other, so the backbone climbs straight up a single shaft. A very long floor might need two. And that's line one: where it goes."
| cue | said | desktop | phone |
|---|---|---|---|
| «many» | how many IDFs? | the chips leave; "N IDFs" types (60, 470) | (36, 532) |
| «distances» | what the distances ask for | the eight runs glow | same |
| «one» | usually one MDF | it continues " · 1 MDF"; the MDF glows | same line |
| «taller» | a taller building | the Building goes to 0; **FloorStack** draws: four floors, x 120–400, y 100–420, "MDF" on the ground floor | x 40–240, y 110–480 |
| «each» | each floor often gets one | a closet pops on each upper floor, bottom to top, each labelled "IDF" | same |
| «climbs» | up a single shaft | the backbone draws upward through them (0.8 s); "one shaft" (410, 260) start | (40, 506) start |
| «long» | a very long floor | a wide floor draws, x 540–900, y 230–320, one closet at its left; a "90 m" arrow falls short of its far end (amber) | x 280–510, y 230–310 |
| «two» | might need two | a second closet pops and its arrow covers the rest | same |
| «line» | line one | the tracker's first dot ticks, "Where it goes ✓" | the lane pill |
- Motion: the new switch, the chain, the contents by name, the runs, the trap's strikes, the stack. The payoff (b1) happens on the building. Longest quiet ≤ 12 words.
- Phone: Building y 100–492 with one lower lane; on b1 the top lane belongs to the dock chip, on b3 to the tracker's pill; never both.
### 9 · backbone — Why the backbone is fiber (`backbone-fiber`, new; Building, CompareBars, TwoClosets, StrandPanel, the tracker)
Set from frame 1: the Building with what idf b1 left (IDF-2, eight runs at 40%, the MDF and its fiber panel); the backbone at 0; the tracker with dot 1 ✓ and
`teaching: 1`.

b0 SAY: "Line two: the backbone, the link from IDF-2 down to the MDF. It's usually fiber, and there are three reasons. Reason one is distance. Runs between closets are often longer than copper's one hundred meters, and light in glass goes much farther."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | line two | the tracker pill "The backbone" | lane pill |
| «link» | the link down to the MDF | the backbone draws IDF-2 → riser → the MDF's fiber panel (0.9 s) | the spec's `bb` points |
| «fiber» | usually fiber | the line becomes the double fiber line; a light pulse runs down it | same |
| «three» | three reasons | three numbered empty rows in the lower lane: 1 (60, 470), 2 (360, 470), 3 (600, 470) | (36, 528), (36, 558), (36, 588) |
| «distance» | distance | row 1 "1 distance" types | y 528 |
| «longer» | longer than copper's 100 m | nothing is drawn on the building; two separate **CompareBars** draw: copper x 60–230, y 494, ending at a tick with "100 m" (240, 500) start | copper y 612, x 36–200, "100 m" (210, 618) |
| «light» | light goes much farther | the fiber bar draws x 60–560, y 512, and its light pulse runs past copper's tick and off its end, drawn whole | y 634, x 36–500, drawn whole |

b1 SAY: "Reason two counts even when the run is short: speed. One desk cable carries one desk. The backbone carries the whole floor's traffic at the same time, so it needs a much faster link. Fiber gives you that, with room to grow: later, you usually change the plug-in modules at the ends, and the glass stays."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | reason two | the bars leave; row 2's number glows | same |
| «speed» | speed | row 2 "2 speed" types | y 558 |
| «desk» | one desk cable | one run glows with one small moving dot | same |
| «whole» | the whole floor | all eight runs send a dot to IDF-2 (0.6 s); the dots merge and ride down the backbone | same |
| «faster» | a much faster link | the backbone's line thickens and glows | same |
| «Fiber» | fiber gives you that | the light pulses double | same |
| «grow» | room to grow | two faint extra pulses wait beside the running ones | same |
| «modules» | the modules at the ends | an SFP glyph at each end swaps for another | s 0.7 |
| «glass» | the glass stays | the fiber line glows, drawn whole | same |

b2 SAY: "Reason three is electricity. An elevator motor or a power cable beside copper adds electrical noise to the signal. Fiber carries light, so that noise doesn't touch it."
| cue | said | desktop | phone |
|---|---|---|---|
| «electricity» | electricity | the Building goes to 0; row 3 "3 electricity" types; the close-up **TwoClosets** draws: "IDF-2" box x 70–230 and "MDF" box x 730–890, both y 140–340; between them a copper line y 200 ("copper" (480, 186)) and a fiber line y 290 ("fiber" (480, 276)) | IDF-2 box x 60–480, y 90–150; MDF box x 60–480, y 420–480; copper at x 170, fiber at x 370; row 3 y 588 |
| «motor» | an elevator motor | a motor glyph s 2 at (480, 110) with small noise rays | (76, 280) |
| «noise» | adds electrical noise | a jagged trace replaces the middle 200 units of the copper line (np-1-5's interfered pair) | the middle of x 170 |
| «light» | fiber carries light | the light pulse crosses the fiber unchanged, ✓ | down x 370 |

b3 SAY: "There's a second half to that. The electrical systems on two floors, or in two buildings, can sit at slightly different voltages. That's called a ground difference. Join them with copper, above all a cable with a metal shield inside, and a small unwanted current can flow along it. Glass doesn't conduct, so nothing flows. If only one line sticks, keep that one."
| cue | said | desktop | phone |
|---|---|---|---|
| «half» | a second half to that | row 3 continues ": noise, ground"; the motor and the trace leave | same row |
| «ground» | not the floor you stand on | a ground symbol under each box: (150, 372) and (810, 372) | inside the boxes' right ends: (450, 120), (450, 450) |
| «zero-volt» | the zero-volt point | "0 V" types under the left one (150, 410) | end-anchored (426, 126) |
| «voltage» | every voltage is measured from it | a small meter at (230, 392) swings | (76, 280) |
| «floors» | two floors, two buildings | the two boxes glow | same |
| «different» | slightly different zeros | "a little above 0 V" types under the right one (810, 410) | end-anchored (426, 456) |
| «shielded» | shielded copper above all | the copper line gains an outer shield line, amber | both sides of x 170 |
| «current» | unwanted current can flow | amber dots crawl along the shield | down the shield |
| «Glass» | glass doesn't conduct | the copper fades; the fiber stays, ✓ at row 3 | same |

b4 SAY: "So here's the order. Two pairs of single-mode fiber, up the riser, the vertical shaft between floors. Why pairs? Because one strand sends and the other one receives, so a single link needs two strands. And the second pair is a spare, already in place in case the first one is damaged."
| cue | said | desktop | phone |
|---|---|---|---|
| «Two» | two pairs of single-mode | TwoClosets goes to 0, then the Building returns; the rows leave; the **StrandPanel** (x 560–880, y 440–516) shows four strands, bracketed two and two | strands x 40–400 at y 584 / 598 / 616 / 630 |
| «riser» | up the riser | the shaft glows; "riser" above the roof (384, 82) | end-anchored (186, 206) with a tick to the shaft |
| «sends» | one strand sends | strand 1: a dot runs right | same |
| «receives» | the other receives | strand 2: a dot runs left | same |
| «two#2» | one link needs two strands | bracket 1's label "link 1" (inside the panel's right end) | (420, 598) start |
| «spare» | a spare | bracket 2's label "spare"; strands 3–4 stay dark | (420, 630) start |
| «case» | in case the first is damaged | the label "link 1" hops to strands 3–4 and stays there (0.5 s) | same |

b5 SAY: "Multimode fiber would reach as well. Dana picks single-mode, the long-distance kind, so that faster links can use the same glass years from now. And because this cable climbs between floors, its jacket must be riser rated, so it won't help a fire climb with it. Plenum rated is fine too: that's the stricter kind, made for the air spaces above ceilings. That's line two."
| cue | said | desktop | phone |
|---|---|---|---|
| «Multimode» | multimode would reach | "multimode: reaches ✓" (60, 470) | (40, 540) |
| «single-mode» | single-mode, long distance | "single-mode: room to grow" (60, 500) | (40, 566) |
| «faster» | faster links later | the pulses on link 1 double in rate | same |
| «glass» | the same glass | both pairs glow in the panel | same |
| «climbs» | it climbs between floors | the "riser" label leaves; the shaft glows | same |
| «riser» | riser rated | a jacket pill "riser rated (OFNR)" pops above the roof (384, 82) | end-anchored (186, 206): "riser rated" |
| «plenum» | or plenum rated | a second pill beside it, "or plenum (OFNP)" (600, 82) | second line (186, 232) "or plenum" |
| «fire» | won't help a fire climb | a small flame at the shaft's foot goes out | same |
| «line» | line two | the tracker ticks "The backbone ✓", drawn whole | lane pill, drawn whole |
- Motion: the backbone, the bars, the merging dots, the close-up (a change of picture), the strands, the ratings. Longest quiet ≤ 12 words.
- Phone: the Building with three rows and two bars in the lower lane; TwoClosets stands upright; the StrandPanel at y 584–630 with y 530–570 kept empty in b4 for b5's two lines. The
  "or plenum" line on phones crosses rooms 216–217: it sits on an opaque pill; builder settles with the preview.
### 10 · post — The post office (`post-office`, new; PostTown, NetRow, LabStrip)
Set from frame 1: an empty two-lane board. Upper lane: **PostTown** (desktop y 96–260, phone y 90–300). Lower lane: **NetRow**, a simplified MDF → IDF-2 → jacks row (desktop y
280–430, phone y 330–500). Phone x positions: main office / MDF 90, branch / IDF-2 270, houses / jacks 376 / 416 / 456 / 496. The tracker shows two ✓ and no pill.

b0 SAY: "If those two names still run together, think of the post office. The main sorting office is the MDF: all the mail from outside arrives there, at one loading dock, and that dock is the demarc. Each neighborhood has its own small branch, and that branch is an IDF."
| cue | said | desktop | phone |
|---|---|---|---|
| «post» | the post office | an envelope flies in to the left | to (90, 180) |
| «sorting» | the main sorting office | a big building draws at (150, 180), "main office" under it | (90, 180), label y 236 |
| «MDF» | is the MDF | below it, the "MDF" box (150, 350) joins with a dashed line | (90, 400) |
| «outside» | mail from outside | envelopes ride in from the left edge | same |
| «dock» | one loading dock | a dock door on its left wall lights | same |
| «demarc» | that dock is the demarc | "demarc" types under the MDF's left (60, 420) start | (30, 470) start |
| «branch» | its own small branch | a small building at (480, 180), "branch" | (270, 180), label y 236 |
| «IDF» | is an IDF | the "IDF-2" box (480, 350) with its dashed link, drawn whole | (270, 400), drawn whole |

b1 SAY: "The walk from the branch to each house is horizontal cabling: short, and it stays in one neighborhood. The truck route between the branch and the main office is the backbone. It's one road, carrying everybody's mail."
| cue | said | desktop | phone |
|---|---|---|---|
| «walk» | the walk to each house | four houses at x 680 / 747 / 813 / 880, y 180; paths draw to them | houses at x 376 … 496 |
| «horizontal» | horizontal cabling | four jacks under them (y 350) with solid lines from IDF-2; "horizontal" (650, 410) | "horizontal" (436, 474) |
| «truck» | the truck route | a truck glyph (local) drives branch → main office (0.9 s) | same |
| «backbone» | is the backbone | the ROAD under it glows; below, the double line IDF-2 → MDF draws, "backbone" (315, 336) | (180, 386) |
| «one#2» | one road | four envelopes load onto the truck and it drives again (0.9 s) | same |

b2 SAY: "But here's where the comparison stops. A real branch can sort its local mail alone. Our access switch can only do that between ports in the same VLAN, the same separate group on the switch. Two PCs in the staff VLAN can talk without the MDF. A staff PC that wants the exam VLAN, or the internet, goes down the backbone to CoreSW, which does the routing."
| cue | said | desktop | phone |
|---|---|---|---|
| «breaks» | where it breaks | an amber outline round the branch, tag "where it breaks" (480, 90) | (270, 84) |
| «alone» | sorts local mail alone | an envelope loops house → branch → house | same |
| «access» | an IDF's access switch | IDF-2's box glows | same |
| «same» | ports in the same VLAN | the post picture dims to 30%; the network row to full | same |
| «staff» | two PCs in the staff VLAN | one two-line tag over jacks 1 and 2: "staff" / "VLAN 10" (713, 296 / 318) | centred (396, 344 / 366) |
| «talk» | talk without the MDF | a dot rides jack 1 → IDF-2 → jack 2 | same |
| «exam» | wants the exam VLAN | jack 4: "exam" / "VLAN 20" (880, 296 / 318) | end-anchored (514, 436): "exam VLAN 20" |
| «down» | goes down the backbone | a dot rides jack 1 → IDF-2 → backbone → MDF (0.9 s) | same |
| «CoreSW» | CoreSW does the routing | "CoreSW routes" at the MDF (150, 300); the dot rides back up to jack 4 (0.9 s) | start (28, 352) |

b3 SAY: "What happens if that backbone breaks? The switch upstairs still has power, and its lights still blink. But the floor has lost the servers, the internet, and every other VLAN. The spare pair covers a damaged strand, once you move the patch cords. It doesn't cover a cut through the whole cable, so protect that route, inside a strong conduit."
| cue | said | desktop | phone |
|---|---|---|---|
| «breaks» | if the backbone breaks | the VLAN tags leave; the backbone gets a red ✕ (a real fault); the backbone, the MDF end and jack 4's route dim; jacks 1 and 2 stay lit, their dot still looping through IDF-2 (same VLAN still works, as b2 said) | same |
| «blink» | its lights still blink | IDF-2's port lights keep blinking, tag "power ✓" (480, 420) | (270, 440) |
| «servers» | lost the servers | a grey "servers" chip crosses out (60, 470) start | (36, 540) |
| «internet» | the internet | "internet" chip (200, 470) start | (170, 540) |
| «every» | every other VLAN | "other VLANs" chip (330, 470) start | (310, 540) |
| «spare» | the spare pair | the second pair glows beside the ✕, still DARK | same |
| «cords» | once you move the patch cords | both patch cords hop from pair 1 to pair 2; THEN the pair lights, the ✕ greys, the three crossed-out chips clear, jack 4's route returns | same |
| «cut» | not a cut through the cable | an amber cut mark crosses both pairs | same |
| «protect» | protect that route | the cut mark is taken back; a conduit closes round the cable (0.6 s) | same |

b4 SAY: "You'll build this in Lab thirty-five. Floor2PC, up on the second floor, asks for an address with DHCP. The request travels inside VLAN ten, down the backbone to the MDF, and CoreSW sends an address back up."
| cue | said | desktop | phone |
|---|---|---|---|
| «Lab» | Lab 35 | the chips leave; the LabStrip "Lab 35 · step 3 · the second-floor switch" (y 452) | y 576; "Lab 35 · step 3 · floor 2's switch" |
| «Floor2PC» | Floor2PC | jack 1 becomes a PC labelled "Floor2PC" (680, 404) | (396, 440) |
| «DHCP» | asks with DHCP | a "DHCP" chip leaves it | same |
| «ten» | inside VLAN ten | the chip also reaches jack 2 and stops short of jack 4 | same |
| «down» | down the backbone | the chip rides IDF-2 → MDF (0.8 s); the strip's sub types "DHCP crosses the backbone trunk" | sub "DHCP crosses the trunk" |
| «sends» | CoreSW sends an address | an "address" chip rides back to Floor2PC (1.0 s) | same |

b5 (exam pin) SAY: "On the exam: the MDF is the main room, with the demarc and the core. An IDF is a floor closet with access switches. Copper in the walls stops at ninety meters, and the backbone between closets is usually fiber."
- pin `{ type: 'exam' }`
- Motion: two parallel pictures that build together, then the break, the spare that needs hands, then the lab. Longest quiet ≤ 12 words.
- Phone: PostTown over NetRow, x 24–516; the LabStrip at y 576 in b4.
### 11 · rack — What a rack is (`rack-basics`, new; RackElevation, the tracker)
Set from frame 1: an empty **RackElevation** `kind: 'rails'`, 6 U drawn large: desktop x 300–660, y 100–436 (u 56); phone x 60–372, y 100–460 (u 60), with the notes
in a column at x 394. The tracker: dots 1–2 ✓, `teaching: 2`.

b0 SAY: "Line three: the rack. A rack is a metal frame with two or four upright rails, and the rails are drilled, so equipment bolts straight in. Every piece of rack gear has the same front width. Nineteen inches, and that includes its ears, the brackets that bolt to the rails."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | line three | the tracker pill "The rack" | lane pill |
| «frame» | a metal frame | the frame's outline draws round the rails | same |
| «rails» | two or four upright rails | the two rails glow | same |
| «drilled» | drilled | the holes appear down both rails (0.5 s) | same |
| «bolts» | bolts straight in | a 1U switch slides in from the right to U4 and two bolts pop | same |
| «Every» | every piece, the same width | a patch panel slides in at U5, exactly as wide | same |
| «Nineteen» | 19 inches | a dimension line across the front, "19 inches" (480, 84) | (216, 82), line y 92 |
| «ears» | includes its ears | the switch's two ears glow; "ear" with a short leader (250, 270) end-anchored | "ear" start (76, 302), in the empty U3 row |
| «brackets» | brackets that bolt on | the bolts in the ears turn | same |

b1 SAY: "So a switch from any vendor fits any standard rack. Height has its own unit, the rack unit, written with a capital U. One U is one point seven five inches, about forty-four millimeters. Picture a golf ball on a shelf: that's very nearly one U."
| cue | said | desktop | phone |
|---|---|---|---|
| «vendor» | any vendor | "ear" leaves; the switch swaps for a different faceplate, same width (0.4 s) | same |
| «Height» | height has its own unit | the U numbers 1–6 type up the left rail | at x 48, end-anchored |
| «capital» | a capital U | a large "U" pops (690, 200) | (430, 200) |
| «One» | one U is 1.75 inches | the big "U" leaves; a bracket on U4's right: "1U = 1.75 in" (690, 270) start | bracket x 378–388, y 220–280; "1U =" (394, 242), "1.75 in" (394, 268) |
| «forty-four» | about 44 mm | "≈ 44 mm" under it (690, 296) | (394, 296) |
| «golf» | a golf ball on a shelf | a golf ball sits in the empty U3 row, almost filling its height | in the U3 row |

b2 SAY: "A switch is usually one U. A server, one or two. And a UPS, the battery backup you'll meet next class, is often two or three. So from here on, we'll measure all our equipment in U."
| cue | said | desktop | phone |
|---|---|---|---|
| «switch» | a switch, one U | the ball leaves; tag "switch 1U" (690, 336) | (40, 500) |
| «server» | a server, one or two | a 1U server slides in at U6; "server 1–2U" (690, 366) | (290, 500) |
| «UPS» | a UPS | a 2U UPS slides in at U1–2; "UPS 2–3U" (690, 396) | (40, 532) |
| «battery» | the battery backup | a battery mark pops on the UPS | same |
| «three» | two or three | a dashed 3U outline shows on U1–3 (U3 is empty) for 1 s | same |
| «measure» | measure in U | the U numbers glow bottom to top | same |

b3 SAY: "Here's where people slip. Forty-two U is the common full-height rack, but it isn't forty-two inches. Forty-two inches only comes up to your waist. You have to multiply: forty-two times one point seven five is seventy-three and a half inches of mounting space. That's about as tall as a tall person."
| cue | said | desktop | phone |
|---|---|---|---|
| «slip» | where people slip | the big rack leaves; a full 42U rack draws at the left (x 130–270, y 90–440, u 8.33), numbers 1 and 42 only | x 60–220, y 100–478 (u 9) |
| «common» | the common full height | "42U: full height" (320, 130) start | (250, 130) |
| «inches» | not 42 inches | "42 inches" (320, 180) with a neutral ✕ | (250, 180) |
| «waist» | up to your waist | a person draws beside the rack (720, 440 at the feet, 340 tall); a dashed "42 inches" line crosses rack and person at y 240 | person at x 440, feet y 478, 368 tall; the line at y 262 |
| «multiply» | multiply | the sum's empty line frames (320, 290) | (250, 530) |
| «times» | 42 × 1.75 | "42 × 1.75 in" types | same line |
| «seventy-three» | 73.5 inches | "= 73.5 in ≈ 1.87 m" types (320, 326) | (250, 558) |
| «space» | of mounting space | the bracket beside the rack fills bottom to top | x 226–236 |
| «tall» | a tall person | a dashed line runs from the rack's top to the top of the person's head | same |

b4 SAY: "Keep the two apart like this. Nineteen is how wide the gear is, and on a standard rack that never changes. U is how tall the rack is, and that's the part you choose."
| cue | said | desktop | phone |
|---|---|---|---|
| «Nineteen» | 19: how wide the gear is | the sums and the person leave; an arrow spans the rail faces under the 42U rack, "gear: 19 in wide, fixed" (200, 476) | (150, 510) |
| «standard» | on a standard rack | a 1U faceplate glows across the rack, ear to ear | same |
| «never» | it never changes | a padlock pops on that line | same |
| «U» | U: how tall | the bracket beside the rack becomes a vertical arrow, "U tall: you choose" (320, 270) | (250, 270) |
| «that's» | the part you choose | the rack's top edge slides 42 → 12 → 42 once (0.9 s) | same |
- Motion: bolts, gear sliding in, the golf ball, the U ruler, the multiplication beside a person, the two arrows. Longest quiet ≤ 12 words.
- Phone: the rack fills y 100–460 with its notes beside the row they belong to; b3 puts the rack left, the person right and the sums under them (y 530 / 558).
### 12 · types — Four kinds of rack (`rack-types`, new; RackKinds, DepthView)
Set from frame 1: **RackKinds**, four pairs of drawings (a 60-wide front view and a 130-wide side view that shows how the gear is held), their slots dashed. Desktop: four
columns centred x 150 / 370 / 590 / 810, drawings y 100–300, names y 334, notes y 364 / 390. Phone: one kind at a time, large (y 96–450, name y 490, notes y 522 / 552), four dots at y
604; kind 1's dashed slot is there from frame 1.

b0 SAY: "Racks come in four kinds. The two-post rack is just two rails, and the equipment hangs from its ears. That's fine for light, shallow gear, like patch panels and small switches. Put a deep, heavy server on it, and all that weight pulls on two little brackets."
| cue | said | desktop | phone |
|---|---|---|---|
| «four» | four kinds | the four slots' outlines pop in turn | the four dots |
| «two-post» | the two-post rack | kind 1 draws; "2-post" | name y 490 |
| «hangs» | hangs from its ears | in its side view a thin switch hangs from the front rail | same |
| «light» | light, shallow gear | note "light gear" types | y 522 |
| «heavy» | a deep, heavy server | a long server replaces the switch in the side view and tilts 12° (amber), its bracket bending | same |
| «weight» | all that weight | note 2 "not servers" types | y 552 |
| «pulls» | pulls on two brackets | the brackets pulse amber | same |

b1 SAY: "The four-post rack holds the equipment at the front and the back, so servers and heavy gear belong here. But it's an open frame. It has no doors, and nothing to lock."
| cue | said | desktop | phone |
|---|---|---|---|
| «four-post» | the four-post rack | kind 2 draws; "4-post" | kind 1 slides out, kind 2 in |
| «back» | front and back | its side view shows the server held at both ends, level | same |
| «servers» | servers and heavy gear | note "servers" | y 522 |
| «open» | an open frame | a dashed door outline appears and fades | same |
| «doors» | no doors, no lock | note 2 "no doors, no lock" types | y 552 |

b2 SAY: "Give it doors, side panels, and usually a lock, and you have an enclosed cabinet. That's for shared spaces, for security, and for controlling the airflow. Just leave room for the doors to swing, at the front and at the back."
| cue | said | desktop | phone |
|---|---|---|---|
| «doors» | doors | kind 3 draws as a 4-post, then its doors close over it | kind 3 slides in |
| «lock» | usually a lock | a padlock on the door | same |
| «enclosed» | an enclosed cabinet | "cabinet" | name y 490 |
| «security» | shared spaces, security | note "shared rooms" | y 522 |
| «airflow» | controlling the airflow | three air chevrons pass front → back in its side view | same |
| «swing» | room for the doors to swing | the side view turns into a view FROM ABOVE (tag "from above"): each door is a line that turns about its corner and leaves a dashed quarter-circle; note 2 "space to open" | same, tag above the drawing |
| «front» | front and back | both quarter-circles glow | same |

b3 SAY: "And when floor space is tight, there's the wall-mount: a short rack or cabinet that's fixed to a wall, often on a hinge so you can reach the back. Its limits are weight and depth. For a small IDF, this is usually where you start, and it's what we'll pick for IDF-2."
| cue | said | desktop | phone |
|---|---|---|---|
| «tight» | floor space is tight | kind 4's wall draws | kind 4 slides in |
| «wall-mount» | the wall-mount | the small cabinet pops on the wall; "wall-mount" | name y 490 |
| «fixed» | fixed to a wall | two wall bolts pop | same |
| «hinge» | often on a hinge | the side view turns into a view FROM ABOVE: the wall line, the cabinet turning 60° about one end, a cable bundle behind it | same |
| «limits» | weight and depth | note "weight + depth" | y 522 |
| «small» | for a small IDF | note 2 "small IDFs" | y 552 |
| «pick» | what we'll pick for IDF-2 | kind 4 glows, drawn whole | same |

b4 SAY: "Depth catches people out. A switch is shallow, but a server or a UPS can be seventy or eighty centimeters deep, about thirty inches. A cabinet made only for network gear may be about sixty centimeters. So before you order, find the deepest thing on your list, and leave space behind it for plugs and cables."
| cue | said | desktop | phone |
|---|---|---|---|
| «Depth» | depth catches people out | the four kinds go to 0; the **DepthView** frames, x 160–860, y 160–400, with a ruler 0 / 30 / 60 / 80 cm under it | cabinet x 40–340 (60 cm at 5 units per cm), y 220–380, ruler y 400 |
| «shallow» | a switch is shallow | a short bar "switch" | x 40–190, y 236–264 |
| «seventy» | 70 or 80 cm | a long bar "server / UPS: 70–80 cm" grows to the 80 mark | x 40–440, y 300–340, text start (52, 326) |
| «cabinet» | a cabinet for network gear | the cabinet's outline draws | same |
| «sixty» | about 60 | its back edge sits at the 60 mark: "cabinet: 60 cm" | (270, 208) |
| «deepest» | find the deepest thing | the long bar glows amber: it sticks out | same |
| «behind» | leave space behind it | the back edge slides out past the bar, leaving a "plugs" gap; the amber clears | edge 340 → 500, "plugs" (470, 326) |
- Motion: one kind per beat, each with a moving side view; the two hinges are seen from above; the depth ruler. Longest quiet ≤ 12 words.
- Phone: one kind at a time, large; the DepthView alone in b4.
### 13 · sizing — Sizing IDF-2's rack (`rack-sizing`, new; RackElevation, the tracker)
Set from frame 1: a tall empty **RackElevation** with no top yet (`kind: 'rails'`, open at the top): desktop x 90–410, bottom y 440, u 27 (12 rows to y 116), U numbers up the
left; the list column at x 490 with baselines y 112 (step 1), 144 + 28 n (six items, last 284), 320, 352, 384, 416 (steps 2–5). Phone: x 62–326, U numbers end-anchored at
x 56, bottom y 560, u 37; bar names start at x 82 WITHOUT "1U" (the U numbers show it), the item art only at x 230–312; the bracket x 328–336; the sums column from x 346.

b0 SAY: "Let's size the rack for IDF-2. Step one, list everything, and count the boring parts too. A twenty-four-port patch panel is one U. A cable manager, the bar that keeps the cords tidy, one more. The access switch, one. A second cable manager, one. The fiber panel, one. And at the bottom, the UPS takes two."
| cue | said | desktop | phone |
|---|---|---|---|
| «list» | list everything | "1 · list" (490, 112) types | (346, 130) |
| «patch» | a 24-port patch panel, 1U | the panel slides in at U7; "patch panel 1U" (490, 144) | bar name "patch panel" |
| «manager» | a cable manager, 1U | in at U6; "cable manager 1U" (490, 172) | "cable manager" |
| «switch» | the access switch, 1U | in at U5; "access switch 1U" (490, 200) | "access switch" |
| «second» | a second cable manager, 1U | in at U4; "cable manager 1U" (490, 228) | "cable manager" |
| «fiber» | the fiber panel, 1U | in at U3; "fiber panel 1U" (490, 256) | "fiber panel" |
| «bottom» | at the bottom, the UPS, 2U | in at U1–2; "UPS 2U" (490, 284) | "UPS 2U" |

b1 SAY: "Step two, add them up. One, two, three, four, five, and two more for the UPS. That's seven U today. And look at which ones they are. Four of those seven U are the two cable managers and the UPS, the things people forget to count."
| cue | said | desktop | phone |
|---|---|---|---|
| «add» | add them up | "2 · add" (490, 320) | (346, 164) |
| «One» | 1, 2, 3, 4, 5 | the bars light from U7 down to U3 at 0.35 s each; the row's own number counts 1 … 5 | same, in the row |
| «UPS» | two more for the UPS | the UPS lights; the counter jumps 5 → 7 | same |
| «seven» | seven U today | a vertical bracket draws beside U1–7 (x 416–428); the row reads "2 · add: 7U" | bracket x 328–336 |
| «which» | which ones they are | the panel, switch and fiber panel dim to 40% | same |
| «Four#2» | four of those seven | the two managers and the UPS glow; tag "4 of 7U" (700, 320) | (346, 190) |
| «managers» | the managers and the UPS | a tick beside each of the three as it is named | same |
| «forget» | the things people forget | the three glow once more, drawn whole | same |

b2 SAY: "Step three, room to grow. Twenty-five to fifty percent is common, because closets fill up faster than anyone plans. Half of seven is three and a half, but you can't buy half a device. So count real ones: one more patch panel, one more cable manager, one more switch. That's three U, inside the range, so the plan is ten."
| cue | said | desktop | phone |
|---|---|---|---|
| «grow» | room to grow | "3 · grow" (490, 352); "4 of 7U" leaves | (346, 230) |
| «fifty» | 25 to 50% | it continues " 25–50%" | same line |
| «Half» | half of 7 is 3.5 | "half of 7 = 3.5" (700, 352) | (346, 256) |
| «buy» | you can't buy half a device | half a switch glyph with a neutral ✕ (880, 346) | (430, 320) |
| «real» | count real devices | the three empty rows above U7 get dashed outlines; the 3.5 greys | same |
| «panel» | one more patch panel | a ghost panel (dashed) at U8 | same |
| «manager» | one more cable manager | a ghost manager at U9 | same |
| «switch» | one more switch | a ghost switch at U10 | same |
| «Three#3» | three U | the row reads "3 · grow: + 3U" | same line |
| «range» | inside the range | a ✓ beside it (3 of 7 is 43%) | same |
| «plan» | the plan is ten | "7U + 3U = 10U" on row 2's line (700, 320); the bracket reaches U10; drawn whole | (346, 282), drawn whole |

b3 SAY: "Step four, check the weight and the depth. The heaviest things go at the bottom, so the rack stays stable, and here that's the UPS. On a wall, check the cabinet's weight limit too. Depth is the catch: wall cabinets are shallow. So the UPS must be a shallow model, or it stands on the floor beside the cabinet. For IDF-2, we'll order the shallow one."
| cue | said | desktop | phone |
|---|---|---|---|
| «check» | step four | "4 · weight, depth" (490, 384) | "4 · check" (346, 340) |
| «heaviest» | the heaviest at the bottom | a down arrow beside the rack from U10 to U1 | same |
| «stable» | stays stable | the rack sways 2° and settles upright | same |
| «UPS» | that's the UPS | the UPS glows | same |
| «shallow» | wall cabinets are shallow | a small side view (x 670–900, y 150–260) with the UPS poking 20 units past the back, amber | x 346–512, y 352–412 |
| «shallow#2» | a shallow model | a shorter UPS bar fits; ✓ | same |
| «floor» | or on the floor | a ghost UPS on the floor line beside the side view's cabinet | same |
| «IDF-2» | for IDF-2 | the ghost leaves; the shallow one glows | same |

b4 (predict) SAY: "Now you buy it. The supplier has wall cabinets in nine U, twelve U, and twenty-four U. You have seven U today, and ten with room to grow. Which one do you order for IDF-2? Think about why the other two are wrong, too."
| cue | said | desktop | phone |
|---|---|---|---|
| «buy» | now you buy it | "5 · ?" (490, 416); the side view leaves | the rows y 130–282 and the side view fade; "today 7U" (346, 282) and "plan 10U" (346, 308) stay; "5 · ?" (346, 450) |
| «supplier» | the supplier has | "wall cabinets:" (700, 416) | (346, 478) |
| «nine» | 9U | a dashed cabinet top at U9, tag "9U" (436, 204) | (346, 240) |
| «twelve» | 12U | one at U12, "12U" (436, 130) | (346, 130) |
| «twenty-four» | 24U | an arrow upward past the frame's top (y 112 → 92), "24U ↑" (436, 86) | (346, 101) |
| «seven» | seven today | the 7U bracket glows | "today 7U" glows |
| «ten» | ten with growth | the 10U bracket glows | "plan 10U" glows |
| «Which» | which one? | the "5 · ?" head glows | same |
| «other» | why the other two are wrong | the three tags glow in turn | same |
- predict `{ id: 'idf-rack', q: 'IDF-2 needs 7U today and 10U with growth. Which wall cabinet?', options: ['9U', '12U', '24U'], answer: 1, reveal: '9U holds today but not the growth, and 24U is twice what this closet needs. 12U is the next size up from 10U.' }`

b5 SAY: "Twelve U. Nine holds today's seven, but not the ten you planned for. Twenty-four would hold it all, but it's far bigger than this closet needs. So step five: take the next standard size up, from the plan and not from today. If that's what you did, you've got it. That leaves two U spare. And that's line three."
| cue | said | desktop | phone |
|---|---|---|---|
| «Twelve» | twelve U | the 12U cabinet closes round the rack: top and sides draw (sfx chime) | same |
| «Nine» | 9U holds only today | the U9 line glows amber with the ghost at U10 above it; neutral ✕ on "9U" | same |
| «planned» | the ten you planned for | the ghosts at U8–10 glow | same |
| «bigger» | far bigger than needed | neutral ✕ on "24U ↑" | same |
| «five» | step five | row 5 retypes "5 · next size up" | (346, 450) |
| «plan» | from the plan | "10U → 12U" types (700, 416), replacing "wall cabinets:" | own line (346, 508) |
| «today» | not from today | the "7U" in row 2 greys | "today 7U" greys |
| «did» | if that's what you did | a ✓ on row 5 | same |
| «spare» | two U spare | U11–12 get the tag "2U spare" inside the rack | same |
| «line» | line three | the tracker ticks "The rack ✓", drawn whole | lane pill, drawn whole |

b6 SAY: "The MDF needs the same five steps, with more equipment in the rack: list, add, grow, check, and round up. We'll work out its total together at the start of next class, and you'll draw it in Lab thirty-six."
| cue | said | desktop | phone |
|---|---|---|---|
| «same» | the same five steps | the sums' numbers leave, the five heads stay | tags and lines leave; five heads "1 list / 2 add / 3 grow / 4 check / 5 round up" at y 130 / 160 / 190 / 220 / 250 |
| «equipment» | more equipment | three extra ghost devices stack at the right (x 700–900, y 130 / 162 / 194, 26 tall) | x 346–512 at y 284 / 316 / 348 |
| «list» | list | head 1 glows | head 1 |
| «grow» | add, grow | heads 2 and 3 glow, 0.4 s apart | heads 2–3 |
| «round» | check, round up | heads 4 and 5 glow, and the cabinet's top | heads 4–5 |
| «total» | its total, next class | "= ? U" (800, 270) with "next class" under it | (429, 410), "next class" (429, 440) |
| «draw» | you'll draw it | row 5's head leaves; the LabStrip "Lab 36 · step 2 · size the MDF's rack" (y 452) | y 576–626, clear of the rack's bottom (560) |

b7 (exam pin) SAY: "On the exam: rack gear is nineteen inches wide, and one U is one point seven five inches. A full-height rack is usually forty-two U. Add up every device, leave room to grow, and put the heaviest at the bottom. Heavy servers need four posts, not two."
- pin `{ type: 'exam' }`
- Motion: seven devices slide in on their names, the count, three ghosts, the check, three offers, the cabinet closing.
  Longest quiet ≤ 12 words.
- Phone: the rack fills y 116–560 at the left; every state of the sums column is listed above, so nothing is referred to after it has left.
### 14 · aisles — Hot aisle, cold aisle (`hot-cold`, new; RackSide, AisleView, the tracker)
Set from frame 1: **RackSide**: one rack cut from the side, its front at the left and its back at the right, three servers in it, no zone names yet. The tracker: dots 1–3
✓, `teaching: 3`. Lower lane: desktop y 474–516, phone y 580–640.

b0 SAY: "We're past the halfway point, and this next part is the one to play twice, if you play any. Line four: the air. Almost all the power that a switch or a server uses ends up as heat. So the fans inside pull cool air in on one side, and push hot air out of the other."
| cue | said | desktop | phone |
|---|---|---|---|
| «halfway» | past the halfway point | the tracker's three ✓ glow | the dots glow |
| «slow» | slow down for this one | top-lane chip "slow down here" (40, 46) | (40, 46), the dots faded |
| «four» | line four | the chip leaves; the pill "The airflow" | the chip leaves, then the lane pill |
| «power» | all the power it uses | a small power bolt enters each server | same |
| «heat» | ends up as heat | wavy heat lines rise in each server (0.8 s) | same |
| «cool» | pull cool air in | straight chevrons move in from the front; "cool" (195, 460) | (87, 500) |
| «hot» | push hot air out | wavy chevrons move out of the back; "hot" (765, 460) | (453, 500) |

b1 SAY: "The danger is breathing the same air twice. If that hot air finds its way back to the front, the device runs hotter, and its fans speed up. If it still can't cool down, it shuts down to protect itself."
| cue | said | desktop | phone |
|---|---|---|---|
| «danger» | the danger | an amber ring round the rack's front | same |
| «twice» | the same air twice | a wavy stream curls from the back over the rack's top to the front | over y 90 |
| «front» | back to the front | the stream reaches the front and joins the intake | same |
| «hotter» | runs hotter | a thermometer inside the middle server's right end rises (amber) | at x 356 |
| «fans» | its fans speed up | the fan glyphs spin faster | same |
| «cool» | still can't cool down | the thermometer reaches its red mark | same |
| «shuts» | it shuts down | the middle server goes dark with a red "off" tag (a real fault) | same |

b2 SAY: "Now fill a room with racks. The first idea is to face every row the same way, like seats in a theater. But look at the second row. Its fronts are right behind the first row's backs, so it breathes in hot air all day."
| cue | said | desktop | phone |
|---|---|---|---|
| «racks» | fill a room with racks | the side view goes to 0; **AisleView** draws from above: rows A and B, four racks each | five columns, x 24–516 |
| «same» | every row the same way | both rows get their "front" mark on the LEFT side | same |
| «theater» | like seats in a theater | two arrows point the same way, one per row | same |
| «second» | the second row | row B glows | same |
| «behind» | behind the first row's backs | wavy chevrons leave row A's backs into the middle aisle | same |
| «breathes» | it breathes in hot air | they enter row B's fronts; row B's outline turns amber | same |

b3 SAY: "So server rooms turn the rows to face each other. Front to front, and back to back. All the fronts face a cold aisle, where the air conditioning delivers cool air. All the backs face a hot aisle, where the hot air collects and goes back to be cooled again."
| cue | said | desktop | phone |
|---|---|---|---|
| «turn» | turn the rows | row A turns round (0.6 s); the wavy chevrons and the amber clear | same |
| «Front#2» | front to front | the two facing fronts glow with a short arrow between them | same |
| «back» | back to back | the ghosted edge of a neighboring row appears at each outer side, its "back" facing in | 12-unit ghost edges at x 24 and x 516 |
| «cold» | a cold aisle | "cold aisle" types in the middle aisle | two lines "cold / aisle" |
| «conditioning» | the air conditioning | the AC box pops at the bottom; straight chevrons run up the middle aisle and into both rows | AC y 490–530 |
| «hot» | a hot aisle | "hot aisle" types on both outer aisles; wavy chevrons leave the backs | "hot / aisle" |
| «goes» | goes back to be cooled | the wavy stream runs along the outer edges to the AC box | same |

b4 SAY: "One rule covers all of it. Every device breathes in from the cold aisle, and breathes out into the hot aisle. If you remember that one sentence, the next part answers itself."
| cue | said | desktop | phone |
|---|---|---|---|
| «rule» | one rule | a rule card frames in the lower lane (x 60–900, y 474–516) | y 580–640 |
| «in» | in from the cold aisle | "in: cold aisle" types; the straight chevrons brighten | line y 604 |
| «out» | out into the hot aisle | "out: hot aisle" types; the wavy chevrons brighten | line y 630 |
| «sentence» | that one sentence | the card glows | same |

b5 SAY: "Empty rack spaces break that rule. Through an open gap, hot air slips back to the front, and the equipment around the gap breathes it in. So you close each gap with a blanking panel. It's a plain metal plate, usually one or two U tall, and all it does is block the hole."
| cue | said | desktop | phone |
|---|---|---|---|
| «Empty» | empty rack spaces | AisleView goes to 0; the RackSide returns with zone names and an empty slot in the middle; the rule card stays and gets an amber edge | same |
| «slips» | hot air slips back | a wavy stream passes through the gap to the front (amber) | same |
| «breathes» | the gear breathes it in | it splits into the servers above and below | same |
| «blanking» | a blanking panel | a plate slides into the slot's front; "blanking panel" on an opaque pill in the empty slot | pill centred x 270 |
| «plain» | a plain metal plate | the stream stops at the plate and turns back | same |
| «two» | one or two U tall | size tags "1U" and "2U" in the front zone | (87, slot y ± 18) |
| «block» | it blocks the hole | the front's straight chevrons run clean; the card's edge clears; drawn whole | same |
- Motion: air always moves; one change per cue. Straight chevrons = cool, wavy = hot: told apart by shape and label, never by hue. Longest quiet ≤ 12 words.
- Phone: RackSide and AisleView each fill y 100–560; the rule card at y 580–640.
### 15 · ports — Which way does the switch breathe? (`port-side`, new; RackSide, the tracker)
Set from frame 1: RackSide with zone names "cold aisle" (left) and "hot aisle" (right), its slots empty except one server at the bottom; `solo` at 0. Lanes under the drawing:
desktop zone names y 460, "in" (195, 486) / "out" (765, 486), options (370 / 590, 486), steps y 512; phone zone names y 500, "in" (87, 526) / "out" (453, 526), options y 560, steps y 596.

b0 SAY: "Servers are easy: in at the front, out at the back, almost always. Switches are the part people get backwards. On switches built for server racks, the ports are at one end, and the fans and power supplies are at the other end. So the air goes straight through, from one end to the other."
| cue | said | desktop | phone |
|---|---|---|---|
| «front» | in at the front | chevrons run through the server, left → right | same |
| «Switches» | switches | the server dims | same |
| «backwards» | people get backwards | a "?" over the empty top slot | same |
| «ports» | the ports at one end | the solo switch draws large (`solo` 1: x 350–610, y 190–290) with its port comb at the left end, "ports" | x 166–374, y 230–320 |
| «fans» | fans and power supplies | two fan glyphs and a plug at the right end, "fans + power" | same |
| «air» | the air | a chevron waits at each end: either way is possible | same |
| «straight» | straight through | one chevron rides through, end to end, then one the other way | same |

b1 SAY: "But a switch can be mounted either way round. In a server rack, it often sits at the top with its ports facing the back. That's because the servers' network ports are at the back too, so the patch cords stay short. Now look at where those ports are: in the hot aisle."
| cue | said | desktop | phone |
|---|---|---|---|
| «switch» | a switch | the solo switch glows | same |
| «either» | either way round | the solo switch turns 180° (0.6 s: it squashes to a line and opens the other way) | same |
| «top» | at the top | it shrinks into the top slot, ports at the right | same |
| «back» | ports facing the back | its port comb glows | same |
| «servers'» | the servers' ports are at the back | the server's right end shows its two network ports | same |
| «network» | the network ports | those two ports glow | same |
| «short» | the cords stay short | a short cord joins switch and server at the right | same |
| «look» | look at where they are | an arrow from the comb into the right zone | same |
| «hot» | in the hot aisle | "hot aisle" glows, drawn whole | same |

b2 SAY: "So vendors sell many of those switches in two airflow versions. Port-side intake means air comes in at the ports. Port-side exhaust means air goes out at the ports. Read the name slowly, and it tells you: it always describes what happens on the port side."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | two airflow versions | the rack goes to 0; two switches draw one above the other (centres (480, 180) and (480, 330), 72 tall): switch 1 with its ports at the LEFT, switch 2 with its ports at the RIGHT | (270, 236), (270, 420) |
| «intake» | port-side intake | switch 1's label "port-side intake" (480, 128) | (270, 176) |
| «in#2» | in at the ports | straight chevrons enter switch 1's comb from the left | same |
| «exhaust» | port-side exhaust | switch 2's label "port-side exhaust" (480, 278) | (270, 360) |
| «out» | out at the ports | wavy chevrons leave switch 2's comb to the right | same |
| «name» | read the name | the words "port-side" in both labels glow | same |
| «describes» | describes the port side | both port combs glow | same |

b3 SAY: "Then there's one question to ask: which aisle do the ports face? If it's the cold aisle, that end has to breathe in, so you want port-side intake. If it's the hot aisle, that end has to blow out, so you want port-side exhaust."
| cue | said | desktop | phone |
|---|---|---|---|
| «question» | one question | "Which aisle do the ports face?" (480, 96) | two lines at size 22, (270, 88 / 114) |
| «cold» | the cold aisle | the cold zone (x 60–330) fades in full height with "cold aisle" (195, 250); switch 1's comb glows | "cold / aisle" (76, 230 / 254) |
| «breathe» | that end breathes in | its chevrons brighten | same |
| «intake» | port-side intake | the first label gets a ✓ | same |
| «hot» | the hot aisle | the hot zone (x 630–900) fades in with "hot aisle" (765, 330); switch 2's comb glows | "hot / aisle" (464, 414 / 438) |
| «blow» | that end blows out | its chevrons brighten: in both rows the air runs left → right, cold to hot | same |
| «exhaust» | port-side exhaust | the second label gets a ✓, drawn whole | same |

b4 (predict) SAY: "Try it. In Brightwater's server rack, the fronts of the servers face the cold aisle. The new switch goes in at the top, with its ports at the back, right beside the servers' ports. Which version do you order? Is it port-side intake, or is it port-side exhaust?"
| cue | said | desktop | phone |
|---|---|---|---|
| «server» | Brightwater's server rack | the pair goes to 0; RackSide returns: two servers, an empty top slot; only the cold zone has its name, the other shows "?" | same |
| «cold» | the fronts face the cold aisle | the left zone glows | same |
| «top» | the switch goes in at the top | the switch slides into the top slot, no chevrons | same |
| «ports» | its ports at the back | its comb at the right end glows | same |
| «beside» | right beside the servers' ports | the servers' ports glow | same |
| «version» | which version? | both option tags pop: "intake?" (370, 486) and "exhaust?" (590, 486) | (150, 560), (390, 560) |
| «intake» | port-side intake? | the first glows | same |
| «exhaust» | or port-side exhaust? | the second glows, drawn whole | same |
- predict `{ id: 'tor-airflow', q: 'The switch\'s ports are at the back of the rack, beside the servers\' ports. The servers\' fronts face the cold aisle. Which version?', options: ['Port-side intake', 'Port-side exhaust', 'Either one works'], answer: 1, reveal: 'Ports in the hot aisle must blow out: port-side exhaust. The power-supply end, in the cold aisle, breathes in.' }`

b5 SAY: "Port-side exhaust. The ports face the hot aisle, so that end has to blow out. The power supply end, in the cold aisle, breathes in. The aisle first, then the model: if you worked in that order, you've got the method. Now a second order, for another rack. This switch goes in with its ports at the front, in the cold aisle. So that one has to be port-side intake."
| cue | said | desktop | phone |
|---|---|---|---|
| «exhaust» | port-side exhaust | "exhaust?" becomes "exhaust ✓" (sfx chime); "intake?" fades | same |
| «hot» | the ports face the hot aisle | the "?" becomes "hot aisle" | same |
| «blow» | that end blows out | wavy chevrons leave the comb into the right zone | same |
| «supply» | the power supply end | the left end glows; straight chevrons enter there | same |
| «first» | the aisle first | "1 aisle" (60, 512) start types | (40, 596) |
| «model» | then the model | "2 model" (160, 512) start | (150, 596) |
| «turn» | turn it round | the switch turns (0.6 s); its comb is now in the left zone | same |
| «cold#2» | in the cold aisle | the comb and the left zone glow; the option tag clears | same |
| «intake» | port-side intake | "intake ✓" (480, 486), drawn whole | (270, 560), drawn whole |

b6 SAY: "And if someone orders the wrong one? The ports still work, so nobody notices. But the switch is breathing the servers' exhaust, the hottest air in the room. So it runs hot, and that shortens its life."
| cue | said | desktop | phone |
|---|---|---|---|
| «wrong» | the wrong one | the switch is back with its ports in the hot aisle; tags and steps leave; its label reads "intake" (amber); its chevrons reverse | label on the switch |
| «work» | the ports still work | its port lights keep blinking, "link ✓" pill (700, 150) | (453, 240) |
| «breathing» | breathing the servers' exhaust | wavy chevrons go from the right zone into the comb | same |
| «hottest» | the hottest air in the room | the wavy lines in the right zone thicken | same |
| «runs» | it runs hot | the thermometer (290, 150) climbs with a red "overheating" pill (195, 200) (a real fault) | (87, 200), pill (87, 260) |

b7 SAY: "No setting fixes that. The direction comes from the fans and power supplies fitted in it. Vendors color-code them, but each one uses different colors, so don't learn the colors. Read the model number before you order."
| cue | said | desktop | phone |
|---|---|---|---|
| «setting» | no setting fixes that | a slider glyph (local) with a neutral ✕ (150, 496), "no setting" beside it | cell 1: (90, 556), text (90, 604) |
| «fans» | from the fans and power supplies | the switch's left end (fans + power) glows | same |
| «Vendors» | vendors color-code them | two loose fan modules with different tabs (440, 496), (490, 496) | cell 2: (246, 556), (294, 556) |
| «learn» | don't learn the colors | a neutral ✕ on the tabs, "not the color" beside them | text (270, 604) |
| «model» | read the model number | a plate "model no." (790, 496) pops and glows | cell 3: pill (446, 560) |

b8 SAY: "IDF-2 has no aisles, only a cabinet on a wall, so what matters there is a clear intake and a clear exhaust. Keep cable bundles off the vents. Cover the empty rows with blanking panels. The growth isn't in there yet, so today's seven U leaves five gaps. And give the closet some ventilation: a closed cupboard heats up quickly."
| cue | said | desktop | phone |
|---|---|---|---|
| «cabinet» | a cabinet on a wall | the server rack goes to 0; the 12U wall cabinet in side view (x 420–620, y 170–400) on a wall line at x 640, inside a closet outline (x 200–660, y 100–430) | closet x 40–500, y 100–470; cabinet x 230–440; wall x 460 |
| «intake» | a clear intake | straight chevrons enter the front (left); "in" (330, 300) with a bracket | (140, 290) |
| «exhaust» | a clear exhaust | wavy chevrons turn UP and leave by a vent in the cabinet's top (560, 170); "out" (560, 146) with a bracket | (380, 146) |
| «bundles» | cable bundles off the vents | a bundle drops on the top vent (amber), then moves aside | same |
| «Cover» | cover the empty rows | five blank plates close the empty rows at the front, bottom to top | same |
| «seven» | seven U in twelve | the seven filled rows glow | same |
| «gaps» | five gaps | "5 blanks" beside them (330, 350) | (140, 350) |
| «ventilation» | ventilation | a vent opens in the closet's ceiling line above the cabinet; the wavy air leaves through it | same |
| «quickly» | heats up quickly | the closet's thermometer falls back, drawn whole | same |

b9 SAY: "That's line four. On page four, there's an airflow checker, so try all four combinations. And in Lab thirty-six, next class's homework, you'll make this same choice for the server rack."
| cue | said | desktop | phone |
|---|---|---|---|
| «line» | line four | the tracker ticks "The airflow ✓" | lane pill |
| «checker» | an airflow checker | page tag "page 4: airflow checker" (480, 480) | (270, 560) |
| «cold» | cold or hot aisle | two chips "cold / hot" light in turn (380, 512) | (170, 604) |
| «intake» | intake or exhaust | two chips "intake / exhaust" (600, 512), drawn whole | (370, 604), drawn whole |

b10 (exam pin) SAY: "On the exam: ports in the cold aisle, port-side intake. Ports in the hot aisle, port-side exhaust. And blanking panels stop hot air from circling back to the front through the empty rack spaces."
- pin `{ type: 'exam' }`
- Motion: the turn, the mount, two mirrored versions, one question, the guess and its reverse, the wrong order, the small closet. Longest quiet ≤ 12 words.
- Phone: RackSide y 100–470 with its lanes under it; the two versions stacked; b7's three facts as three cells, one per cue. The option and page tags' final x: builder settles with the preview.
### 16 · panel — The patch panel (`patch-panel`, new; PanelStrip, WallCable, LabStrip, the tracker)
Set from frame 1: **PanelStrip** (local, np-2-4c.js): a 24-port copper panel seen from the front: desktop x 76–884, y 110–190, ports at a 32 pitch (port n at 92 + 32 (n − 1)), numbers
1–24 under them; phone two rows of 12 (x 36–504, port n at 55 + 39 (n − 1) mod 12, rows y 120 and y 190). Under it an empty stage (desktop y 220–516, phone y 240–640).
Tracker: dots 1–4 ✓, `teaching: 4`.

b0 SAY: "Line five: the panels, where the cables end. A copper patch panel usually has twenty-four or forty-eight numbered RJ45 jacks across the front. Turn it around. On the back, each horizontal cable is punched down: its eight wires are pressed into metal slots with a punch-down tool."
| cue | said | desktop | phone |
|---|---|---|---|
| «five» | line five | the pill "The panels" | lane pill |
| «copper» | a copper patch panel | the strip glows | same |
| «twenty-four» | 24 or 48 jacks | the ports light left to right (0.6 s); "24 or 48 ports" (480, 244) | (270, 250) |
| «Turn» | turn it around | the strip flips (squash and open, 0.6 s): its back shows 24 slot blocks, no numbers | same |
| «punched» | each cable is punched down | a horizontal cable comes up to one block; "punched down" (300, 300) start | (40, 320) |
| «eight» | its eight wires | the cable's end fans into eight wires over a zoomed block (x 60–280, y 320–480) | (40–240, 350–500) |
| «pressed» | pressed into metal slots | the punch-down tool (local glyph) presses the wires in, left to right (0.8 s) | same |
| «slots» | metal slots | the slots close one by one behind it | same |
| «punch-down» | with a punch-down tool | "punch-down tool" beside it, drawn whole | same |

b1 SAY: "Those slots are called one-ten contacts. When the tool pushes a wire in, the metal cuts through its plastic coat and grips the copper. So match the tool to the end of the cable. For the back of a panel, it's the punch-down tool. A crimper is for putting a plug on a cord."
| cue | said | desktop | phone |
|---|---|---|---|
| «one-ten» | 110 contacts | "110 contacts" types under the zoomed block (170, 506) | (140, 526) |
| «cuts» | cuts through the plastic coat | one slot enlarges: the coat splits, the copper shows | same |
| «grips» | grips the copper | the slot closes on it, ✓ | same |
| «match» | match the tool to the end | two empty pair frames at the right (x 340–880, y 330 and 420) | lines y 560 / 600 |
| «back» | the back of a panel | pair 1: a panel block + the punch-down tool | "panel → punch-down tool" |
| «crimper» | a crimper | pair 2: a crimper glyph (local) | "crimper →" |
| «plug» | a plug on a cord | + an RJ45 plug (np-1-5 Plug), drawn whole | "plug", drawn whole |

b2 SAY: "So why not plug the wall cable straight into the switch? There are three reasons. The first is the copper itself. Wall cable is solid: great over distance, but bend it back and forth and it cracks. Patch cords are stranded, lots of thin wires that flex. The panel holds the solid cable still, and the cords do the moving."
| cue | said | desktop | phone |
|---|---|---|---|
| «straight» | straight into the switch? | b0–b1's zoom, pairs and labels go to 0; the strip shows its front; the switch bar draws (x 440–860, y 300–340) and a dashed wall cable bypasses the panel to it with a "?" | switch bar x 120–420, y 440–484 |
| «three» | three reasons | three numbered slots at x 60, y 330 / 390 / 450 | x 40, y 560 / 590 / 620 |
| «solid» | solid wall cable | slot 1 "1 solid vs stranded" types; a cable end with one thick wire (560, 430) | (150, 335) |
| «cracks» | it cracks | the solid wire bends twice and a crack mark appears (amber) | same |
| «stranded» | patch cords are stranded | a second end with seven thin wires (760, 430) | (390, 335) |
| «flex» | thin wires that flex | it bends and springs back, ✓ | same |
| «still» | the solid cable stays still | the bypass and the two ends leave; the wall cable sits behind the panel with a padlock | same |
| «moving» | the cords do the moving | the cord in front sways, drawn whole | same |

b3 SAY: "The second reason is change. Say the PC in room two fourteen moves to room two eighteen. Room two eighteen has its own cable, already on the panel. So in IDF-2 you move one patch cord, or, if that port is already patched, nothing at all."
| cue | said | desktop | phone |
|---|---|---|---|
| «change» | change | slot 2 "2 moves = one cord" types | y 590 |
| «fourteen» | room 214 | port 1 lights; a cord runs (92, 218) → the switch (480, 300); room box "214" (560, 440) with a PC in it | the room side is ABOVE the strip: "214" start (72, 90), PC at (50, 82); the cord leaves port 1 to the left, down x 30, to (120, 462) |
| «eighteen» | to room 218 | room box "218" (760, 440); the PC slides across to it | "218" start (384, 90); the PC slides to x 362 |
| «own» | its own cable, on the panel | port 9 and its wall cable behind the panel glow | port 9 at x 367 |
| «move» | you move one patch cord | the cord's panel end hops from port 1 to port 9 (348, 218) (0.6 s) | it drops from port 9 through the gap at x 387 to (387, 440) |
| «nothing» | or nothing at all | a ghost cord at port 9 shows it already patched, drawn whole | same |

b4 SAY: "The third reason is order. Every port gets a label that means something. Take two A, zero seven. That's floor two, panel A, port seven. Our second floor has eight rooms with two jacks each, so sixteen ports are in use, and eight stay free. In Lab thirty-five, you'll write that whole map."
| cue | said | desktop | phone |
|---|---|---|---|
| «order» | order | slot 3 "3 labels" types; the switch, cord, rooms and PC go to 0 | y 620 |
| «two» | 2A-07 | the big label "2A-07" (mono 40) at (620, 330) | (270, 360) |
| «floor» | floor 2 | "2" gets a bracket and "floor 2" (530, 370) | (170, 396) |
| «panel» | panel A | "A" gets "panel A" (620, 370) | (270, 396) |
| «port#2» | port seven | "07" gets "port 7" (710, 370); port 7 on the strip lights | (365, 396) |
| «eight» | eight rooms | eight brackets of two ports each pop along the strip | same, on two rows |
| «sixteen» | 16 ports in use | ports 1–16 light; "8 rooms × 2 = 16" (620, 420) | (200, 450) |
| «eight#2» | eight stay free | ports 17–24 get dashed outlines; "8 spare" (800, 420) | (400, 450) |
| «Lab» | Lab 35 | slots 1–3 leave; the LabStrip "Lab 35 · step 6 · label the panel" (y 452) | y 576 |
| «map» | that whole map | the strip's sub "24 rows: label, room, switch port", drawn whole | sub "24 rows: label, room, port", drawn whole |

b5 SAY: "And one thing a patch panel isn't. It has no power and no electronics. So it can't boost a weak signal, and it can't turn copper into fiber. It's a tidy, labeled place for cables to end. That's all it is, and that's plenty."
| cue | said | desktop | phone |
|---|---|---|---|
| «isn't» | what it isn't | the label, the count and the LabStrip leave; three empty tiles centred x 200 / 480 / 760, y 380 | three rows y 330 / 390 / 450, "not:" (40, 280) |
| «power» | no power, no electronics | tile 1: a power bolt with a neutral ✕, "no power" | row 1 |
| «boost» | can't boost a signal | tile 2: a small wave enters and leaves at the same height, "no boost" | row 2 |
| «turn» | can't turn copper into fiber | tile 3: "copper in, copper out" | row 3 |
| «tidy» | a tidy, labeled place | the strip's 24 labels light in a wave | same |
| «end» | for cables to end | the horizontal cables behind the strip glow | same |

b6 SAY: "And the cords at the front need a home too. That's the cable manager you counted in the rack. It isn't there to look pretty. A tangle of cords blocks the airflow you just planned, and it makes it easy to pull out the wrong one."
| cue | said | desktop | phone |
|---|---|---|---|
| «cords» | the cords at the front | the tiles leave and the strip goes to 0; a rack slice draws (panel, manager, switch; x 280–680, y 170–400) with cords between them | x 60–480, y 180–440 |
| «manager» | the cable manager | the manager glows and gathers the cords | same |
| «pretty» | not for looks | a mirror glyph with a neutral ✕ (760, 200) | (270, 480) |
| «tangle» | a tangle of cords | the cords fall out into a tangle over the switch (amber) | same |
| «blocks» | blocks the airflow | chevrons stop against the tangle | same |
| «easy» | makes it easy | a hand (local glyph) reaches into the tangle | same |
| «pull» | pull out the wrong one | it pulls one cord and another port's light goes out (0.8 s) | same |
- Motion: the flip, the punch, the bend test, the moved cord, the label taken apart, the tangle. Longest quiet ≤ 12 words.
- Phone: the panel as two rows of 12 at the top, rooms above it and the switch below it, so no cord crosses a number or a reason; one picture at a time under it.
### 17 · fpanel — The fiber distribution panel (`fiber-panel`, new; FiberBox, PanelStrip, the tracker)
Set from frame 1: **FiberBox** (local, np-2-4c.js; geometry in "New components"): a 1U fiber enclosure seen from above with its lid open. Desktop x 60–620, y 120–400, back at the left,
adapters at the right edge; phone x 40–500, y 140–512, back at the top, adapters at the bottom, one label column from x 300. Its clamp, tray, cassette and adapters are at 0. On phones a finished
beat's labels fade when the next beat starts.

b0 SAY: "The backbone needs the same service for glass. That's the fiber distribution panel, or fiber patch panel. It's the same job with more protection, because three things hurt fiber: being pulled, being bent too tightly, and dust."
| cue | said | desktop | phone |
|---|---|---|---|
| «glass» | the same for glass | the backbone cable's end slides in to the box's back | from y 96 to y 140 at x 170 |
| «distribution» | fiber distribution panel | "fiber distribution panel (FDP)" types over the box (340, 100) | (270, 84) |
| «protection» | more protection | the box's walls glow | same |
| «pulled» | being pulled | chip "pulling" (140, 470) | (110, 552) |
| «bent» | bent too tightly | chip "tight bends" (320, 470) | (270, 552) |
| «dust» | and dust | chip "dust" (480, 470), drawn whole | (430, 552), drawn whole |

b1 SAY: "Follow the backbone cable in. First, it's clamped at the back of the box, so if somebody tugs on the cable, the pull stops at the clamp and never reaches the glass."
| cue | said | desktop | phone |
|---|---|---|---|
| «Follow» | follow the cable in | a dot runs along the cable to the box | down x 170 |
| «clamped» | clamped at the back | the clamp closes on the cable (sfx click); "clamp" (100, 160) | label (300, 176) |
| «tugs» | somebody tugs | the cable outside jerks back twice | the 44 units above the box |
| «stops» | the pull stops at the clamp | the inside stays still; chip "pulling" gets a ✓ | same |

b2 SAY: "Next, each strand needs a connector. The usual way is a pigtail: a short piece of fiber with a connector already fitted on one end, in a factory. An electric arc melts the pigtail and the strand together, end to end. That's called fusion splicing, and it leaves one continuous piece of glass."
| cue | said | desktop | phone |
|---|---|---|---|
| «strand» | each strand | the cable opens into four strands inside the box | x 110–230 |
| «pigtail» | a pigtail | a short fiber with an LC end appears by strand 1; "pigtail" | label (300, 236) |
| «connector#2» | with a connector | the LC end glows | same |
| «factory» | fitted in a factory | a small "factory-made" tag beside it | label (300, 262) |
| «arc» | an electric arc | a small spark between the two ends (0.5 s) | same |
| «melts» | melts them together | the gap closes to one line | same |
| «fusion» | fusion splicing | "fusion splice" at the join | label (300, 300) |
| «continuous» | one continuous piece | a light pulse runs through the join, drawn whole | same |

b3 SAY: "Those splices sit in splice trays, and the spare length lies in wide, gentle loops. That's because every fiber has a minimum bend radius. Bend it tighter than that, and light leaks out of the curve, or the glass breaks."
| cue | said | desktop | phone |
|---|---|---|---|
| «splices» | back to the splices | the cassette and the page tag go to 0; the strands return | same |
| «trays» | splice trays | the tray draws round the splices; "splice tray" | label (300, 344) |
| «loops» | wide, gentle loops | the slack coils into two wide loops (0.8 s) | same |
| «radius» | minimum bend radius | a radius line in one loop, "min. bend radius" | label (300, 372) |
| «tighter» | tighter than that | a ghost loop shrinks (amber) | same |
| «leaks» | light leaks out | small light rays escape at its curve | same |
| «glass» | or the glass breaks | the ghost loop snaps and stays broken to the end of the beat; chip "tight bends" gets a ✓; drawn whole | same |

b4 SAY: "On the front are adapters, sockets for the LC or SC plugs from chapter one point five. A short patch cord goes from there to the switch's SFP, the plug-in module that sends and receives the light. And a door covers the front, because dirt on a fiber's end is one of the most common causes of a bad link."
| cue | said | desktop | phone |
|---|---|---|---|
| «adapters» | adapters | the adapters pop along the front edge | along y 500 |
| «LC» | for LC or SC plugs | "LC / SC" (560, 160) | label (300, 490) |
| «patch» | a short fiber patch cord | the switch stands at x 780–900, y 200–320; the cord draws (620, 260) → (760, 260) | the cord draws down x 484 to (484, 590) |
| «SFP» | the switch's SFP | the SFP slides into the switch (780, 260); "SFP" (840, 350) | SFP at (484, 604); "SFP" end-anchored (456, 610) |
| «light» | sends and receives the light | the link light at (880, 220) comes on; a pulse runs each way | beside the SFP |
| «door» | a door covers the front | the door closes over the adapters (0.5 s) | same |
| «dirt» | dirt on the end | an end zoom opens (690, 390) r 50 with a leader to the connector: a speck on the core | r 38 at (110, 604) |
| «causes» | a common cause of bad links | the speck blocks a light ray; chip "dust" gets a ✓ | same |

b5 SAY: "There's also a quicker way to build all that. The cable can arrive with MPO connectors already on it: the wide plug that carries many fibers at once. It clicks into a cassette, a small box that splits it out into those same LC ports. Know the word cassette, and leave the rest for page five."
| cue | said | desktop | phone |
|---|---|---|---|
| «quicker» | a quicker way | the strands and their labels go to 0; a second cable end appears | same |
| «MPO» | MPO connectors | an MPO plug (np-1-5 Plug `mpo`) with its label (180, 230) | plug (390, 190), "MPO" end-anchored (350, 196) |
| «many» | many fibers at once | its row of fiber dots lights | same |
| «cassette» | a cassette | the plug clicks into a small box (x 260–400, y 220–300) (sfx click); "cassette" | box x 300–480, y 240–300, label (390, 330) |
| «splits» | splits it into LC ports | twelve lines fan out in pairs to six LC ports at the front | LC ports y 400 |
| «Know» | the word to know | "cassette" glows | same |
| «page» | the rest on page 5 | page tag "page 5" (340, 430), drawn whole | (270, 600), drawn whole |

b6 SAY: "So picture this. Someone unplugs a fiber cord, plugs it back in, and now that link shows high loss: too much of the light disappears on the way. Don't start by swapping parts. Suspect dirt first."
| cue | said | desktop | phone |
|---|---|---|---|
| «unplugs» | unplugs a fiber cord | the zoom and the three chips leave; the door opens; the cord pulls out | same |
| «back» | plugs it back in | it returns; the link light turns amber | same |
| «loss» | high loss | the light through the cord dims to a thin ray; "high loss" (690, 230) | (270, 560) |
| «disappears» | the light disappears | the tag finishes ": light goes missing" on its second line | second line (270, 584) |
| «swapping» | don't swap parts first | a "new SFP?" tag with a neutral ✕ (840, 400) | (270, 616) |
| «Suspect» | suspect dirt | the end zoom returns with its speck, drawn whole | (110, 604) r 38; "new SFP?" leaves; drawn whole |

b7 SAY: "Turn the laser off, and check the connector's end with a fiber scope, never your bare eye. That light is invisible, and it can hurt you. Then clean it. In practice, we inspect and clean every fiber end before it goes in."
| cue | said | desktop | phone |
|---|---|---|---|
| «laser» | the laser off | the SFP's light goes off; the ray stops; "high loss" and "new SFP?" leave | same |
| «scope» | a fiber scope | the zoom's circle becomes the screen of a scope glyph; tag "fiber scope" (690, 460) | scope round (110, 604), tag start (164, 600) |
| «eye» | never your bare eye | an eye glyph with a neutral ✕ (560, 460) | (400, 560) |
| «invisible» | the light is invisible | the ray flashes as a dotted outline only | same |
| «clean» | then clean it | a wipe passes; the speck goes, ✓ | same |
| «inspect» | inspect and clean | "inspect, clean, connect" types (300, 490) | (270, 636), the scope tag leaves |
| «every» | every end, before it goes in | the cord slides in and the full ray returns (0.8 s) | same |

b8 SAY: "Now put the two side by side. The copper panel is punched down at the back, with RJ45 at the front, for the horizontal cables. The fiber panel has splices or cassettes at the back, with LC or SC at the front, for the backbone. IDF-2 gets one of each. That's line five."
| cue | said | desktop | phone |
|---|---|---|---|
| «side» | side by side | the FiberBox shrinks to the right half, the PanelStrip draws small in the left (x 60–450 / 510–900, y 150–260); headings "patch panel" (255, 130) and "fiber panel" (705, 130) | stacked: pictures x 40–200; "patch panel" (216, 126) and "fiber panel" (216, 356) start |
| «punched» | punched down at the back | "back: punched down" (255, 310) | heading + 30 |
| «RJ45» | RJ45 at the front | "front: RJ45" (255, 344) | + 60 |
| «horizontal» | for horizontal cables | "for: horizontal copper" (255, 378) | + 90 |
| «splices» | splices or cassettes | "back: splices / cassette" (705, 310) | + 30 |
| «LC» | LC or SC | "front: LC / SC" (705, 344) | + 60 |
| «backbone» | for the backbone | "for: the backbone" (705, 378) | + 90 |
| «IDF-2» | one of each | both pictures glow | same |
| «line» | line five | the tracker ticks "The panels ✓", drawn whole | lane pill, drawn whole |

b9 (exam pin) SAY: "On the exam: a patch panel is where horizontal copper is punched down. A fiber distribution panel ends the backbone fiber, and its trays protect the splices and the bend radius. And when a fiber link turns bad after somebody touched it, suspect a dirty connector first."
- pin `{ type: 'exam' }`
- Motion: the cable walks through the box: clamp, splice, tray, front, door; the dirty end and the scope; the pair. Longest quiet ≤ 12 words.
- Phone: the box stands upright, so the walk runs downward with its labels in one column; chips at y 552 until b6. The lower lane's order in b6–b7 is given above; exact heights: builder settles with the preview.
### 18 · locks — Who can touch it? (`lock-down`, new; RackElevation, LockLayers, DoorCuts, the storeroom, the tracker)
Set from frame 1: a **switch in an open rack** (RackElevation slice, 3 U: a patch panel over a switch) at the centre: desktop x 330–630, y 200–330; phone x 90–450, y 200–330; with its uplink,
a trunk port and its console port. Tracker: dots 1–5 ✓, `teaching: 5`.

b0 SAY: "Last line: the lock. You've spent whole chapters on settings that keep people out of the network. Almost all of them assume one thing: that the attacker can't reach the equipment itself."
| cue | said | desktop | phone |
|---|---|---|---|
| «lock» | the lock | the pill "The lock" | lane pill |
| «settings» | settings that keep people out | three shield tags in front of the switch: "passwords", "VLANs", "802.1X" (330 / 480 / 630, 400) | (100 / 270 / 440, 400) |
| «assume» | they assume one thing | the shields glow | same |
| «attacker» | the attacker can't reach it | a person glyph walks round the shields to the rack (0.9 s) | from (60, 480) to (60, 280) |

b1 SAY: "Now picture somebody standing right at the switch. They can unplug the uplink, the backbone link we just planned. They can plug a rogue access point into a spare switch port, or a laptop into a trunk port, which carries many VLANs."
| cue | said | desktop | phone |
|---|---|---|---|
| «standing» | standing at the switch | the shields fade; the person stands at (250, 290) | (60, 280) |
| «unplug» | unplug the uplink | the uplink cord drops; its light goes out | same |
| «backbone» | the backbone link | tag "backbone" at the loose end (480, 150) | (270, 170) |
| «rogue» | a rogue access point | an AP glyph (780, 200); tag "rogue AP" (780, 246) | (390, 420), tag y 466 |
| «patch» | into the patch panel | it clicks into the panel's free jack | same |
| «laptop» | a laptop into a trunk port | a laptop (130, 390) plugs into the trunk port; tag "trunk" (130, 440) | (150, 420), tag y 466 |
| «many» | which carries many VLANs | the tag grows to "trunk: many VLANs", drawn whole | same |

b2 SAY: "And they can use the console port. That's the socket where you connect a cable straight to the switch and type commands, with no network in between. In Packet Tracer, it's what the CLI tab gives you."
| cue | said | desktop | phone |
|---|---|---|---|
| «console» | the console port | the uplink, AP and trunk tags leave; the console port glows on the switch; "console port" (780, 330) with a leader | (390, 370) |
| «cable» | a cable straight to the switch | a thin cable draws from the laptop to it | same |
| «commands» | type commands | a prompt "Switch>" types on a small screen (130, 340) | (150, 500) |
| «network» | no network in between | a cloud glyph beside the cable with a neutral ✕ (250, 420) | (270, 440) |
| «Packet» | in Packet Tracer | tag "Packet Tracer: the CLI tab" (480, 470) | (270, 560) |

b3 SAY: "That port surprises people. Cisco devices have an official password recovery procedure. Somebody at the console turns the power off and on, which takes no password, interrupts the startup, and tells it to ignore its saved configuration, passwords and all. Then they set new ones. So a password alone won't stop a person who's standing next to the switch."
| cue | said | desktop | phone |
|---|---|---|---|
| «surprises» | it surprises people | the tag leaves; the console port pulses with a "!" | same |
| «recovery» | password recovery | a four-step rail frames under the rack: 1–4 empty (y 410–510) | list y 420–560 |
| «power» | power off, then on | "1 power off, on"; the switch goes dark and back | row 1 |
| «interrupts» | interrupts the startup | "2 interrupt" | row 2 |
| «ignore» | ignore its saved configuration | "3 ignore saved config"; a padlock on the switch opens | row 3 |
| «new» | set new ones | "4 new passwords" | row 4 |
| «alone» | a password alone | the "passwords" shield reappears above the rack (480, 176) and greys | (270, 176) |
| «standing» | a person standing there | the person glows | same |

b4 SAY: "So protect it in layers, from the outside in. First, a locked room, with badge access that records who came in. A shared key can't tell you that. Next, a lockable cabinet, front, back, and sides. Then blank covers on unused ports, and locking clips, so a cord can't be pulled by accident. And in the MDF, add a camera."
| cue | said | desktop | phone |
|---|---|---|---|
| «layers» | in layers | the attack picture leaves; **LockLayers**: three nested outlines (x 200–760, y 100–420), the switch in the middle | x 30–510, y 100–480 |
| «room» | a locked room | the outer outline turns solid with a door; "1 room" (220, 128) start | (46, 128) |
| «badge» | badge access | a keycard glyph at the door; "who + when" | (180, 128) start |
| «shared» | a shared key | a key glyph with a neutral ✕ | (330, 122) |
| «cabinet» | a lockable cabinet | the middle outline turns solid with a padlock; "2 cabinet" | (106, 188) start |
| «blank» | blank covers on unused ports | the empty jacks get covers; "3 ports" | (270, 420) |
| «clips» | locking clips | a clip closes on a cord | same |
| «accident» | not by accident | the cord is tugged and stays in | same |
| «camera» | a camera in the MDF | a camera glyph at the room's corner, drawn whole | (480, 124), drawn whole |

b5 SAY: "One warning: locked doesn't mean sealed. A solid door keeps people out, but it also keeps the heat in. So cabinet doors are usually perforated, full of small holes. People can't reach through, and the air still can."
| cue | said | desktop | phone |
|---|---|---|---|
| «sealed» | not sealed | the layers go to 0; **DoorCuts**: two cabinets cut from the side, doors at x 270 and x 690, y 140–400, the cabinet and its switch right of each door, the room left of it; a 60 × 80 front swatch above each door | stacked: y 100–300 and y 330–530, doors at x 200 |
| «solid» | a solid door | door 1 is a solid line, its swatch plain | upper cut |
| «heat» | keeps the heat in | wavy lines pile up inside, right of door 1 (amber); "solid: hot" (360, 440) | (360, 292) |
| «perforated» | perforated | door 2 is a dashed line, its swatch full of holes | lower cut |
| «reach» | people can't reach through | a hand stops at door 2's left | same |
| «air» | the air still can | chevrons pass through the gaps, ✓; "perforated: air flows" (780, 440); drawn whole | (360, 522), drawn whole |

b6 SAY: "IDF-2 shows why it matters. The only space for it, in the middle of the floor, is a storeroom that's shared with the cleaning supplies. So Dana orders a twelve U wall cabinet that locks, with perforated doors. Only IT and the practice manager hold a key. And there's a sign-in sheet on the storeroom door."
| cue | said | desktop | phone |
|---|---|---|---|
| «matters» | why it matters | the doors go to 0; the tag "IDF-2" (60, 96) start | (40, 90) |
| «middle» | in the middle of the floor | a small floor strip with IDF-2 at its centre (60–300, 130) | (36–236, 110) |
| «storeroom» | a storeroom | the strip leaves; the **storeroom** draws: walls x 180–780, y 110–430, a door at the left | x 30–510, y 100–480 |
| «cleaning» | the cleaning supplies | shelves with bottles, a mop and a bucket at the right | same |
| «twelve» | a 12U wall cabinet | the cabinet draws on the back wall (x 420–560, y 160–340) | x 210–340, y 170–350 |
| «locks» | that locks | its padlock closes | same |
| «perforated» | perforated doors | its door's holes appear; chevrons pass | same |
| «key» | IT and the practice manager | two key tags under the cabinet: "IT" (400, 400), "practice manager" (570, 400) | (50, 520) start, (124, 520) start |
| «sign-in» | a sign-in sheet | a sheet on the storeroom door | same |

b7 SAY: "Now the mop can't catch a cord, and a curious visitor can't get to the console. In Lab thirty-seven, next class's homework, you'll put a password on that console as well. It won't stop password recovery, because that skips every password. But it slows down anyone who gets past the lock. And that's line six. Our order sheet is full."
| cue | said | desktop | phone |
|---|---|---|---|
| «mop» | the mop | the mop tips over and stops at the cabinet | same |
| «visitor» | a curious visitor | a person glyph stops at the padlock | same |
| «Lab» | Lab 37 | the key tags leave; the LabStrip "Lab 37 · step 5 · console password" (y 452) | y 576 |
| «console#2» | on that console as well | a second, SMALLER padlock on the console port, seen through the holes | same |
| «recovery» | it won't stop recovery | a restart arrow passes round the small padlock (neutral) | same |
| «slows» | it slows them down | the person glyph waits at the small padlock for a moment | same |
| «six» | line six | the tracker ticks "The lock ✓" | lane pill |
| «order» | the order sheet is full | all six dots glow at once, drawn whole | same |

b8 (exam pin) SAY: "On the exam: physical access gets around most network security. In a shared space, the best choice is a lockable cabinet with perforated doors. It keeps people out, and it still lets the air through."
- pin `{ type: 'exam' }`
- Motion: the walk around the shields, the attacks, the console, four recovery steps, three layers, two doors cut from the side, the storeroom. Longest quiet ≤ 12 words.
- Phone: one picture at a time in y 100–560; the recovery steps as a list; the LabStrip at y 576 in b7.
### 19 · final — The finished order sheet (`closet-final`, new; DecisionsCard, Building, PairCards)
Set from frame 1: the tracker's line (six ✓) fades as the **order sheet** from path b6 grows back, title "Order sheet: floor 2": desktop box [120, 80, 840, 462], pitch 53 (last row y 429), aids
start-anchored at x 360; phone box [24, 96, 516, 560], pitch 64, two lines per row. Each row has a 44-unit picture slot at its right end (desktop x 790, phone x 482). Lines 1, 3, 4 and 6
show the opening's question in place of an aid until it is answered.

b0 SAY: "Remember the four questions from the opening? Here they are, answered. Where does the switch live? In a closet mid-floor, with every jack under sixty meters away. What holds it? A twelve U wall cabinet. How does it stay cool? A clear intake and exhaust, blanking panels, and a vent. Who can touch it? Whoever holds a key: IT, and the practice manager."
| cue | said | desktop | phone |
|---|---|---|---|
| «four» | the four questions | lines 1, 3, 4, 6 glow with their questions | same |
| «answered» | answered | the four questions' rows get an empty answer line each | same |
| «live» | where does it live? | line 1's question glows | same |
| «closet» | a closet mid-floor | its aid types "IDF-2, mid-floor · jacks < 60 m"; picture: a closet between two arrows | aid on line 2 of the row |
| «holds» | what holds it? | line 3's question glows | same |
| «twelve» | a 12U wall cabinet | "12U wall cabinet"; picture: the small rack | same |
| «cool» | how does it stay cool? | line 4's question glows | same |
| «Clear» | clear sides, blanks, a vent | "clear sides + blanks + vent"; picture: chevrons through a box | same |
| «touch» | who can touch it? | line 6's question glows | same |
| «key» | whoever holds a key: IT, the practice manager | "locked · IT + manager"; picture: a perforated door with a padlock | same |

b1 SAY: "And the two lines you added yourself. The backbone: two pairs of single-mode fiber down to the MDF. The panels: one for copper, and one for fiber. That's the order, and this time, Dana doesn't cross out a line."
| cue | said | desktop | phone |
|---|---|---|---|
| «added» | the two lines you added | lines 2 and 5 glow | same |
| «backbone» | the backbone | line 2 "2 pairs, single-mode"; picture: two pairs of strands | aid on line 2 of the row |
| «panels» | the panels | line 5 "1 copper + 1 fiber"; picture: two panels | same |
| «copper» | one for copper | the copper panel in the picture glows, then the fiber one | same |
| «order» | that's the order | all six ✓ glow, drawn whole | same |

b2 SAY: "And that first idea, the one Dana crossed out? One long copper cable, one hundred twenty meters, when copper is good for one hundred, and only ninety of that in the walls. The light might come on, but you couldn't trust the link. So it becomes short copper runs on the floor, and fiber down to the main room. That's the second floor, planned."
| cue | said | desktop | phone |
|---|---|---|---|
| «long» | one long copper cable | the sheet goes to 0; the Building draws with the struck 120 m route | Building y 100–492 |
| «twenty» | 120 meters | the route turns amber past its 90 m point | same |
| «ninety» | only 90 in the walls | "120 m > 90 m" (60, 470) | (36, 528) |
| «light» | the light might come on | the far jack's link light blinks | same |
| «trust» | you couldn't trust it | an amber "?" beside the light | same |
| «short» | short copper runs | the route, the light and the text go; IDF-2 and its eight runs draw | same |
| «fiber» | fiber down to the main room | the backbone draws to the MDF (0.8 s) | same |
| «second» | the second floor, planned | floor 2 glows (sfx chime), drawn whole | same |

b3 SAY: "Four pairs to keep apart. MDF and IDF: the main room, and a floor closet. Horizontal and backbone: closet to wall jack, and closet to closet. Patch panel and fiber panel: punched-down copper, and spliced fiber. Intake and exhaust: air comes in at the ports, or goes out at the ports."
| cue | said | desktop | phone |
|---|---|---|---|
| «pairs» | four pairs | the Building goes to 0; four **PairCards** frame at y 96 / 196 / 296 / 396 (x 120–840, 88 tall; each half = a 64 × 56 picture + two text lines) | y 84 / 224 / 364 / 504 (128 tall), halves stacked |
| «main» | the main room | card 1 left: the demarc + core picture, "MDF" / "main room" | upper half |
| «closet» | a floor closet | card 1 right: the small closet, "IDF" / "floor closet" | lower half |
| «jack» | closet to wall jack | card 2 left: closet → jack, "horizontal" / "closet to jack" | upper half |
| «closet#4» | closet to closet | card 2 right: closet ↔ MDF, "backbone" / "closet to closet" | lower half |
| «copper» | punched-down copper | card 3 left: a 110 block, "patch panel" / "punched-down copper" | upper half |
| «spliced» | spliced fiber | card 3 right: a splice loop, "fiber panel" / "spliced fiber" | lower half |
| «in» | in at the ports | card 4 left: straight chevrons into a port comb, "intake" / "in at the ports" | upper half |
| «out» | out at the ports | card 4 right: wavy chevrons out of it, "exhaust" / "out at the ports", drawn whole | lower half, drawn whole |
- Motion: four questions turn into answers with a picture each, the two added lines, the long cable becomes the plan, eight card halves. Longest quiet ≤ 12 words.
- Phone: the sheet y 96–560; the building y 100–492; the four cards y 84–632.
### 20 · next — The map, done (`part-map` closing)
visual: `CHAPTER_2_4_MAP`, current 0, doneCues ['d1' … 'd6'], moveCue 'move', nextItemCues ['n1' … 'n5'], brightenCues { done0: 0, run1: 1 }.

b0 SAY: "Here's the map again. Today: one cable from the desk to the core, the MDF and the IDF, racks, airflow, patch panels and fiber panels, and locks. All six done."
| cue | said | desktop | phone |
|---|---|---|---|
| «map→here» | the map | the cards | Part 1's card open |
| «cable→d1» | desk to core | tick on item 1 | y 248 |
| «MDF→d2» | the MDF and the IDF | tick item 2 | y 282 |
| «racks→d3» | racks | tick item 3 | y 316 |
| «airflow→d4» | airflow | tick item 4 | y 350 |
| «patch→d5» | patch and fiber panels | tick item 5 | y 384 |
| «locks→d6» | locks | tick item 6, drawn whole | y 418 |
| «done→done0» | all six done | Part 1's card glows, drawn whole (sfx pop) | same |

b1 SAY: "Next class: keeping it running. Battery backup with a UPS, then power, with its watts, volts, and amps. Then temperature and humidity, fire protection, and a whole closet, planned from start to finish."
| cue | said | desktop | phone |
|---|---|---|---|
| «Next→move» | next class | "You are here" moves to Part 2 | Part 1 folds, Part 2 opens |
| «running→run1» | keeping it running | Part 2's card brightens | same |
| «UPS→n1» | a UPS | "UPS" lights | in the open card |
| «power→n2» | power | "Power: PDUs, amps, volts" | in the open card |
| «temperature→n3» | temperature and humidity | "Temperature and humidity" | in the open card |
| «fire→n4» | fire protection | "Fire" | in the open card |
| «closet→n5» | a whole closet, planned | "Planning a closet" | in the open card |
- Motion: a tick per topic, the move, a light per next topic. Longest quiet ≤ 12 words.
- Phone: Part 1's card with its six ticks, then Part 2's card opens with its five topics.
### 21 · homework — Homework (`class-plan` homework + `labPanel`, Lab 35)
rowCues: ['p', 'l35', 'next']; previewRows: true; sub: { d: 'About 1½ hours · 2 evenings', p: 'About 1½ hours · 2 evenings' },
subCue 'evenings0'; pagesDesc: [['Evening 1 · about 40 min', 'forty0'], ['p3: rack', 'three0'], ['p4: airflow checker', 'checker0']]; lineCues { l35: { desc: 'd35',
opens: 'o35' } }; labDesc { 'ch2-4-two-closets': 'Evening 2 · a second closet' }; videoShort { 2: 'Power, climate, and fire' }; rowPulse { mem0: 'p', back1: 'l35', file1: 'l35',
from1: 'l35', keep1: 'l35', know3: 'l35', core3: 'l35', file3: 'l35', real3: 'l35', power4: 'next', there4: 'next' }; descAppend { l35: { d: [['saves brightwater-2-4-closets.pkt · Lab 36 opens it',
'saves1', 1]], p: [[' · saves …2-4-closets', 'saves1', 1]] }, next: { d: [[' · starts with a 1-second power cut', 'cut4']], p: [['First: a 1-second power cut', 'cut4', 1]] } }; phoneOpens {
l35: 'opens …2-3-secure.pkt' }; rowDesc { next: { p: ['Power, climate, and fire', ' '] } } (a blank second line for the phone's typed text: CHECK in the build). No footNote (teach.js draws none
under a labPanel). labPanel { lab: 'ch2-4-two-closets', title: "What you'll do in Lab 35", titleCue: 'find2', outlineCue: 'four0', previewItems: true, items: [['1 · Find the MDF (Physical tab)',
'find2b'], ['2 · Add IDF2SW, trunk to CoreSW', 'trunk2'], ['3 · Set up IDF2SW + Floor2PC', 'add2'], ['4 · Move it to its own closet', 'move2'], ['5 · Sort the cables (on paper)', 'sort2'], ['6 · Write the
panel map (on paper)', 'write2']], notes: [['Wire it in copper, document fiber', 'copper3'], ['No closet button? Rename IDF2SW', 'rename3', 's4']] }. The item numbers are the lab's own steps (checked
against network-plus-guide.js). Geometry from teach.js: desktop two columns × 3 items (y 388 / 424 / 460), note 1 as the left footer and note 2 in the right column, both y 496; phone items at y 416 + 31 n
(last 571), notes at y 602 and 629, panel bottom 646. Evenings: pages 1–6 ≈ 42 min; Lab 35 50 min; ≈ 92 min.

b0 SAY: "That's today's class. Your homework is about an hour and a half, so split it over two evenings. Evening one: read pages one to six, about forty minutes. On page three, cover the sizing table, and size the rack again from memory. And on page four, try the airflow checker."
| cue | said | desktop | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows' frame (all rows at 35%) | rows y 118 / 198 / 278 |
| «half→half0» | an hour and a half | the sub types "About 1½ hours" | y 94 |
| «evenings→evenings0» | two evenings | it finishes "· 2 evenings" | same line |
| «six→p» | pages 1–6 | the pages row lights | row 1 |
| «forty→forty0» | about 40 minutes | "Evening 1 · about 40 min" types | line 1 |
| «three→three0» | page 3: the rack | "· p3: rack" | line 1 |
| «memory→mem0» | again from memory | the pages row pulses | row 1 |
| «four→four0» | page four | the panel's outline draws with its items at 35% | panel y 356–646 |
| «airflow→checker0» | the airflow checker | "· p4: airflow checker" appears, drawn whole | line 2, drawn whole |

b1 SAY: "Evening two is Lab thirty-five, Two Closets and a Backbone, about fifty minutes. It opens the file you saved at the end of Lab thirty-four, brightwater two dash three dash secure. First, save a copy as brightwater two dash four dash closets, because the next lab opens that one."
| cue | said | desktop | phone |
|---|---|---|---|
| «thirty-five→l35» | Lab 35 | the Lab 35 row lights | row 2 |
| «Backbone→back1» | Two Closets and a Backbone | it pulses | row 2 |
| «fifty→d35» | about 50 minutes | "Evening 2 · a second closet" types (desktop homework rows show the labDesc; the time is spoken) | "~50 min · Evening 2 · a second closet" |
| «file→file1» | the file you saved | the row pulses | row 2 |
| «thirty-four→from1» | from Lab 34 | the row pulses again | row 2 |
| «secure→o35» | …2-3-secure | "opens brightwater-2-3-secure.pkt" types | "opens …2-3-secure.pkt" |
| «copy→saves1» | save a copy as …2-4-closets | line 2 types "saves brightwater-2-4-closets.pkt · Lab 36 opens it" | " · saves …2-4-closets" |
| «next→keep1» | the next lab opens it | the row pulses | row 2 |

b2 SAY: "You'll find the MDF in the Physical tab, add a switch called IDF2SW with a trunk back to CoreSW, set up that switch and a PC, and then move the switch into a closet of its own. Then, on paper, you'll sort every cable into horizontal, backbone, or patch cord, and write the panel's map."
| cue | said | desktop | phone |
|---|---|---|---|
| «find→find2» | you'll find | the panel's title "What you'll do in Lab 35" types | y 384 |
| «Physical→find2b» | the MDF in the Physical tab | item 1 | y 416 |
| «add→trunk2» | add IDF2SW with a trunk | item 2 | y 447 |
| «set→add2» | set up the switch and a PC | item 3 | y 478 |
| «move→move2» | a closet of its own | item 4 | y 509 |
| «sort→sort2» | sort every cable | item 5 | y 540 |
| «write→write2» | write the panel's map | item 6, drawn whole | y 571, drawn whole |

b3 SAY: "Three things to know. Packet Tracer calls our MDF the Main Wiring Closet, and you'll know it by its core switch, because the firewall and the provider's line aren't in our file yet. Wire the backbone with a copper crossover cable, but document it as fiber, because that's what the building would get. And if there's no button for a new closet, add IDF-2 to the switch's display name, and carry on."
| cue | said | desktop | phone |
|---|---|---|---|
| «know→know3» | three things to know | the Lab 35 row pulses | row 2 |
| «core→core3» | by its core switch | it pulses again | row 2 |
| «file→file3» | not in our file yet | item 1 in the panel is named again: the row pulses | row 2 |
| «copper→copper3» | wire copper, document fiber | note 1 "Wire it in copper, document fiber" types | y 602 |
| «building→real3» | what the building would get | the row pulses | row 2 |
| «button→s4» | no button for a new closet | note 2's dashed slot appears | y 629 |
| «rename→rename3» | rename IDF2SW | note 2 "No closet button? Rename IDF2SW" types | y 629 |

b4 SAY: "Leave the chapter quiz until after next class. That's when we keep that closet running: power, climate, and fire. We'll start with a power cut that lasts one second. I'll see you there."
| cue | said | desktop | phone |
|---|---|---|---|
| «Next→next» | next class | the "Next class: video part 2" row lights | row 3 |
| «power→power4» | power, climate, and fire | the next row pulses | row 3 |
| «cut→cut4» | a power cut of one second | the next row gains " · starts with a 1-second power cut" | line 2 types "First: a 1-second power cut" |
| «there→there4» | see you there | the row pulses, drawn whole | row 3 |
- Motion: the rows light, the pages line types in three parts, six panel items on their words, two notes. Longest quiet ≤ 12 words.
- Phone: rows at y 118 / 198 / 278 (80 each); the panel from y 356.

## Class plan rows (Part 1)
All rows come from `classPlan()` with the 2.4 PATHS.
- **Intro:** "Class: video part 1" (today) · "Read pages 1–6" · **Lab 35: Two Closets and a Backbone** (~50 min · Two closets, one backbone · opens
  brightwater-2-3-secure.pkt) · "Class: video part 2" · "Read pages 7–11" · **Lab 36: Power, Air, and the Rack** (~45 min · Rack, amps, UPS, airflow) ·
  **Lab 37: Keeping the Closets Healthy** (~45 min · Logs, fire plan, locks) · Chapter quiz. Spoken: "all three make one chain". On phones Labs 36 and 37 also show their start files.
- **Homework:** "Read pages 1–6" ("Evening 1 · about 40 min · p3: rack · p4: airflow checker") → Lab 35 ("Evening 2 · a second closet", its start
  file, then "saves brightwater-2-4-closets.pkt · Lab 36 opens it") → "Next class: video part 2" ("Power, climate, and fire · starts with a 1-second power cut"). The
  labPanel lists Lab 35's six steps by the lab's own numbers (step 2 adds IDF2SW and the trunk, step 3 sets it up with Floor2PC, steps 5–6 are on paper) with two notes.
- **Lab pointers inside class:** Lab 35 at plan b0–b1, post b4 (LabStrip, step 3), panel b4 (LabStrip, step 6), homework; Lab 36 at plan b2
  and sizing b6 (LabStrip, step 2: the MDF's total is worked together at the start of Part 2, and the lab has the learner draw it); Lab 37 at plan b2 and locks b7 (LabStrip, step 5). Packet Tracer's CLI tab at locks b2. The page 4
  airflow checker at ports b9 and homework b0.

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** limit b4 → b5: "You have three offers. Better cable, Cat 6a, for the whole run. Longer patch cords, to stretch it. Or a second closet, up on that
  floor. Which one fixes it?" → "The closet… If you checked the limit before the products, that's the right order." The IDF is neither drawn nor named before this guess (v2). (CHECK mdf-idf 1, QUIZ 22.)
- **G2** sizing b4 → b5: "You have seven U today, and ten with room to grow. Which one do you order for IDF-2?" → "Twelve U… So step five: take the next standard size up, from the plan and not from today. If that's what you did, you've got it."
  The rule is named only in the answer (v2). (CHECK racks 1.)
- **G3** ports b4 → b5: "Which version do you order? Is it port-side intake, or is it port-side exhaust?" → "Port-side exhaust… if you worked in that order, you've got the method. Now turn it round…": the reverse case is worked too, and the
  hot zone's name is hidden until the answer (v2). (Page 11's drill, QUIZ 22, CHECK airflow 1.)
- **Rhetorical questions answered in the same beat or held on screen:** open b2 (answered in limit b5–b6), open b3 (four, answered in final b0), rooms b2, limit b0, idf b3, path b4,
  backbone b4 ("Why pairs?"), post b3, panel b2, ports b6.
- **Wrong instinct first:** open b2 (one long cable), limit b2–b3 (100 vs 90; the floor plan), limit b6 (a light means it works), idf b2 (bigger, colder, locked), rack b3 (42U = 42
  inches), sizing b1 (the forgotten 4U), aisles b2 (rows like a theater), ports b0–b1 (backwards), panel b5 (what a panel isn't), fpanel b6 (swapping parts), locks b0 (settings alone), b5
  (sealed).
- **What to memorize, with an aid:** 90 = walls, 100 = whole link (limit b2); "Intermediate means in between" (idf b0); a golf ball ≈ 1U (rack b1); 42 inches = your waist, 42U = a tall person (rack b3); 19 = wide and fixed, U = tall and
  chosen (rack b4); list, add, grow, check, round up (sizing b6); in from the cold aisle, out to the hot (aisles b4); "it always describes what happens on
  the port side" (ports b2); inspect, clean, connect (fpanel b7). **What can wait:** cassette details ("leave the rest for page five", fpanel b3), the fan colors (ports b7), the MDF's total (sizing b6), the UPS
  ("you'll meet next class", rack b2).
- **Teacher voice:** path b0 ("Let's follow one connection"), b6 ("I'll tick each one off"), aisles b0 ("this next part is the one I'd slow down for"),
  sizing b6 ("We'll work out its total together"), fpanel b7 ("we inspect and clean every fiber end"), homework b4 ("I'll see you there").

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz or the page checks; answers spread C, A, D, B, C)
1. A new wing's farthest jack needs 97 m of cable in the walls. What is the right plan? A) Use Cat 6a and 3 m patch cords · B) Nothing: it is
   under 100 m · **C) Put a closet closer, so no run in the walls passes 90 m** · D) Add a patch panel halfway → C (rewatch: limit).
2. A closet has a 12U wall cabinet. How much equipment height does it hold? **A) 21 inches** · B) 12 inches · C) 19 inches · D) 73.5 inches → A (rewatch:
   rack). (12 × 1.75 = 21: checked.)
3. A switch sits at the FRONT of a server rack with its ports facing the cold aisle. Which model? A) Port-side exhaust · B) Either, if the room is
   cool · C) One with no fans · **D) Port-side intake** → D (rewatch: ports).
4. Users on floor 3 can reach others in their own VLAN, but not the servers or the internet. Their closet's switch has power. What do you check first? A) The
   patch panel's labels · **B) The backbone link to the MDF** · C) The provider's demarc on floor 3 · D) The rack's blanking panels → B (rewatch: post).
5. Which pairing is right? A) Patch panel: fusion splices · B) Fiber panel: 110 contacts · **C) Fiber panel: splice trays and LC adapters** · D) Patch panel: MPO
   cassettes → C (rewatch: fpanel, panel).

## Lessons applied (docs/video-review-panel.md, up front, and this plan's round 1)
| Finding | How this plan handles it |
|---|---|
| **2.3 · a cue on a beat's last words never finishes** | Script: every cue among a beat's last four words is marked "drawn whole"; every row that states a duration has that time + 0.6 s left. v2 moved the 14 late moves the motion review listed (rides, hops and slides now start on an earlier word) |
| **2.3 · a count said and a count shown** | six map stops, three reasons (backbone, panel), four rack kinds, five sizing steps, seven U device by device, five gaps, three things that hurt fiber (three chips, each ticked by the part that solves it), four recovery steps, four pairs; the open's four questions are the same four in path b6 and final b0 |
| **2.3 · overstatements** | "usually" / "often" for fiber backbones, one MDF, a closet per floor, wall-mounts; "switches built for server racks", "many of those switches"; "most PCs and phones"; "can flow"; "between ports in the same VLAN"; "one of the most common causes" |
| **2.3 · the analogy's "where it breaks" must clarify** | post b2: the break IS the exam point (a branch sorts alone; an IDF's switch only within one VLAN), drawn with two dots, one staying upstairs and one going down |
| **2.3 · say the WHY the exam tests** | what fails past 100 m (limit b6), why fiber gives the speed (backbone b1), why rows face each other (aisles b2–b3), why the ports' aisle decides the model (ports b3), why recovery beats a password: a power cycle needs none (locks b3) |
| **2.3 · chips over labels, outlines through text** | every lane of every crowded beat is assigned in its Set or row; the MDF's labels have two lanes on phones; the demarc lesson has its own strip; frames are linted by scripts/lesson-build/preview.mjs as they are built |
| **2.3 · scenes that are only typed text** | final b0–b1 has a picture per row; the look-alikes are PairCards; panel b5's "nots" are three tiles |
| **2.3 · one long beat hides two ideas** | no beat over 60 words (script); limit, aisles, rack, ports, locks and fpanel were each split where a reviewer found two ideas |
| **2.4 round 1 · a guess given away by the picture before it** | the IDF is drawn and named only after limit b5; step five is named only in sizing b5; the hot aisle's name is hidden in ports b4 |
| **2.4 round 1 · a hook planted and dropped** | the link light: limit b6 and final b2; the four questions: path b6 and final b0 |
| **2.4 round 1 · unsafe advice** | fpanel b7: laser off, a fiber scope, never the bare eye (chapters 1.5 and 5.2 say the same) |
| **2.4 round 1 · a scene undoing an earlier one** | locks b7 says the console password does not stop recovery; it slows people down (Lab 37's own wording) |
| **2.4 round 1 · a spare drawn as automatic failover** | post b3: the second pair stays dark until the patch cords are moved |
| **2.4 round 1 · the plan's own rule broken by a picture** | ports b2–b3 mirror the second switch, so the hot aisle stays on the right |
| 2.2 · a term used before it is explained | console port, high loss, wiring closet, conduit (drawn), adapters, SFP and ground are now defined where they first matter; "fiber distribution panel" gets half a sentence at path b3 |
| 1.7 · stale state between examples | every beat that reuses a lane names what leaves; sizing's phone column lists its state per beat |
| 1.6 · a count never worked out on screen | 1 … 5 then + 2 = 7; half of 7 = 3.5; 7U + 3U = 10U; 42 × 1.75 = 73.5; 8 rooms × 2 = 16, 8 spare; 90 + 10 = 100 |
| 1.5 · red for success; one symbol, two meanings | air differs by shape, not hue; red only for the broken backbone, the server that shuts down and the overheating switch; `gear` and `magnifier` are no longer stand-ins |
| 1.4 · payoff as a typed card; a stale story chip | idf b1 happens on the building; the dock chip is on screen only in open b3 and limit b0–idf b1 |
| 1.4 · homework not split; a lab name reused | two evenings; no title reuses a lab's name |

## Motion plan check (counted, not estimated)
Method: `scripts/lesson-build/plan/check.mjs` (0 problems, no LONG, no RUN over 12 words) and `parse.mjs` (21 scenes, beats in order), plus scratchpad l24/p1v2/mycheck.mjs: no beat over 60 words, every LATE cue marked
drawn whole, every stated duration + 0.6 s inside its beat, every row with four columns.

| scene | beats | words | longest run | scene | beats | words | longest run |
|---|---|---|---|---|---|---|---|
| open | 4 | 155 | 12 | types | 5 | 224 | 12 |
| title | 1 | 20 | 11 | sizing | 8 | 408 | 12 |
| map | 3 | 104 | 10 | aisles | 6 | 276 | 12 |
| plan | 3 | 124 | 10 | ports | 11 | 497 | 12 |
| path | 7 | 386 | 12 | panel | 7 | 350 | 12 |
| rooms | 4 | 178 | 12 | fpanel | 10 | 453 | 12 |
| limit | 7 | 313 | 12 | locks | 9 | 418 | 12 |
| idf | 4 | 214 | 12 | final | 4 | 198 | 11 |
| backbone | 6 | 288 | 12 | next | 2 | 63 | 8 |
| post | 6 | 283 | 11 | homework | 5 | 231 | 12 |
| rack | 5 | 218 | 11 | | | | |

Total: **117 beats (5 pins), 5,401 words**.

Layouts are **not** claimed as collision-free: the reviewers' coordinates are adopted, the rest name their slot, and the builders lint real frames with scripts/lesson-build/preview.mjs. Number checks: l24/p1-nums.py, 45 PASS, plus 12 × 1.75 = 21, 24U = 42 in and 3 / 7 = 43%.

## Pronunciation watch-list (Part 1, in context)
"The MDF and the IDF, the two kinds of network room" (map b1); "How many IDFs does a building need?" (idf b3); "We'll call it IDF-2" (idf b1); "a point called
the demarc, short for demarcation point" (rooms b1); "like AuthServer" and "CoreSW" (rooms b3, post b2, b4); "Better cable, Cat 6a, for the whole run" (limit
b4); "One U is one point seven five inches" and "written with a capital U" (rack b1); "measure all our equipment in U" (rack b2: a phrase end); "it isn't forty-two inches" (rack b3); "The two-post rack"
(types b0); "nine U, twelve U, and twenty-four U" (sizing b4); "the UPS must be a shallow model" (sizing b3); "seven U in a twelve U cabinet" (ports b8); "numbered RJ45 jacks" (panel b0); "one-ten contacts" (panel b1); "room two fourteen… room two eighteen" (panel b3); "Take two A, zero seven. That's
floor two, panel A, port seven" (panel b4); "MPO connectors", "ordinary LC ports" (fpanel b3); "LC or SC plugs", "the switch's SFP" (fpanel b5); "what the CLI tab gives you" (locks b2: "C L I"); "Only IT and the practice
manager" (locks b6: "I T", never "it"); "Where should the second floor's switch live?" (open b3) and "Where does the switch live?" (final b0): "liv"; "a switch called IDF2SW" (homework b2), "rename IDF2SW" (homework b3); "Floor2PC" (post b4);
"brightwater two dash three dash secure", "two dash four dash closets" (homework b1); "minimum bend radius"; "conduit" ("CON-doo-it"); "perforated"; "color-code".

## Component changes (shared code)
- **None to teach.js, KIT or earlier chapters' files.** Every option used exists: part-map `tags`, `brightenCues`, `peekEndCue`; class-plan `labDesc`, `lineCues`,
  `rowPulse`, `heights`, `pagesDesc`, `descAppend` (with a line index), `phoneOpens`, `rowDesc`, `videoShort`, `labPanel` (`previewItems`, a note with a slot cue); FeatureTracker `noun`, `teaching`;
  DecisionsCard `slots`, `box`, `pitch`, `aidX`.
- **lessons.js:** the 2.4 entries in `LESSONS` and `PATHS`. LessonPlayer.js: import np-2-4a–c (and Part 2's files).

## New components (build risk and what each reuses)
- **Building** (shared): HIGH. Build and lint it first, both layouts, with all slots, all eight runs, the long route, the new switch and the backbone at once.
- **RackSide + AirStream** (shared): HIGH. Turning slot, reversed flow, curl, gap, solo, thermometer, Part 2's x0 / x1 / y0 / y1. Lint every state alone; chevrons stop at the current time.
- **RackElevation** (shared): MEDIUM (in-bar names at u 27 / 37, `artX`, `topSlide`, Part 2's `labels: 0`). **AisleView** (shared): LOW–MEDIUM; freeze `face` / `turnA` early.
- **FiberBox** (np-2-4c): HIGH, nine beats. Desktop x 60–620, y 120–400: cable enters at the left edge (60, 260); clamp x 80–110; strands x 120–560; splice tray x 220–420, y 170–350; adapters on the right edge x 600–620; the switch, SFP, cord, link
  light and end zoom live in x 620–900. Phone x 40–500, y 140–512: cable enters at x 170 from y 96; strands x 110–230; label column start x 300 ("clamp" y 176, "pigtail" 236, "factory-made" 262, "fusion splice" 300, "splice tray" 344, "min. bend radius" 372,
  "LC / SC" 490); MPO plug (390, 190), cassette x 300–480, y 240–300, LC ports y 400; chips y 552; SFP (484, 604); end zoom r 38 at (110, 604).
- **DemarcStrip** (np-2-4a): LOW. The provider's line drawn large in the lower lane, with a cloud, a wall box and two halves that thicken. Desktop y 470, x 60–900, box (480, 470); phone y 556, x 36–504, box (200, 556), brackets y 576.
- **TwoClosets** (np-2-4a): LOW; np-1-5's PairRun draws the interfered pair and the motor (a 1.5 callback). **CompareBars**, **StrandPanel**, **FloorStack**, **PortZoom**, **MainRoom**: LOW. **PostTown + NetRow**: LOW–MEDIUM; only the truck is new.
- **RackKinds + DepthView** (np-2-4b): MEDIUM; front, side and two from-above insets.
- **PanelStrip, WallCable** (np-2-4c): MEDIUM; reuse CableEnd `utp` for the solid end and Plug `rj45`.
- **LockLayers, DoorCuts, the storeroom, PairCards** (np-2-4c): MEDIUM; DoorCuts can reuse RackSide's air.

## For the build (checks the plan can't settle)
1. New files in one commit: ch-2-4-lesson.js (+ `CHAPTER_2_4_MAP`, `LAB_DESC_2_4`), ch-2-4b-lesson.js, their audio modules, lessons.js, LessonPlayer imports, CLAUDE.md.
2. Lint np-2-4.js alone first and freeze its props, including Part 2's [P2] options; then FiberBox and DemarcStrip alone.
3. Map: the title "The closets: cables, racks, and air" on one line; the tag clear of the item text on both layouts.
4. Phone homework: the Lab 35 row's line 2 "opens …2-3-secure.pkt · saves …2-4-closets" ends ≈ 508 (inside 516); the next row's blank second line takes the typed "First: a 1-second power cut"; the pages row breaks after "p3: rack ·".
5. Phonemize the watch-list, above all "U", "UPS", "IT", "2A", "live", "CLI", IDF-2 / IDF2SW / Floor2PC.
6. limit: LinkPath's phone defaults (`py` 110, `scale` 1) and its total line at y 600; the cards at x 364–516 clear the label "horizontal cable" (ends ≈ 346).
7. Preview first (both layouts): rooms b1–b2, idf b0–b1, backbone b2–b5, sizing b2–b6, ports b2–b8, panel b2–b4, fpanel b5–b7, locks b1–b5, final b0. These hold every "builder settles" slot.
8. The two "from above" insets (types b2, b3) must carry their tag, or the hinge reads as a cabinet falling off the wall.
9. ports: the turning switch squashes to a line and opens mirrored; its text must not mirror. In ports b8 the air leaves through the cabinet's TOP, never into the wall.
10. The local glyph set (Shared drawings 5) is drawn before the scenes; no cue is left without its picture.

## Notes for Part 2 (decisions settled by this file, v2)
- **RackSide now takes `x0, x1, y0, y1`** (default = this file's geometry; texts never scale), marked [P2], for your temperature scene's door and thermostat strip. Also adopted: free zone texts, RackElevation `labels: 0` and `hatch` with your phone placement x 64–230, the map's recap chips
  ('MDF · IDF-2' first), 2.3 Part 2's intro heights, `LAB_DESC_2_4`.
- **Your open request R3 is settled:** sizing b6 says "We'll work out its total together at the start of next class, and you'll draw it in Lab thirty-six", so your rack scene keeps that promise.
- **Part 1 has already said:** "the UPS, the battery backup you'll meet next class" and "often two or three" U (rack b2); the UPS at the bottom, and **IDF-2's UPS is the shallow, rack-mounted one** (sizing b3); IDF-2 = 7U → 10U → 12U; "Every watt, all the power that a switch or a server uses, ends up as heat" (aisles b0);
  the one-sentence air rule (now **aisles b4**); a wrong-model switch "runs hot, and that shortens its life" (ports b6); IDF-2's five gaps covered with blanking panels, plus ventilation (ports b8); the storeroom with a perforated, locking 12U wall cabinet (**locks b6**); the console password "won't stop password recovery… it slows down anyone who gets past the lock" (**locks b7**: never call it a second
  lock that stops people); ground = "the zero-volt point" (backbone b3); "We'll start with a power cut that lasts one second" (homework b4).
- **Part 1 never says** what a PDU is, amps, BTU, humidity or any fire term (a riser jacket "won't help a fire climb with it" is the one exception, backbone b5).
- **Left and right:** cold aisle left, hot aisle right; ports at the end that faces their aisle; straight chevrons cool, wavy hot; U1 at the bottom. The fault tag for a hot device reads "overheating", because "hot" is a zone's name.
- The local glyph set in np-2-4.js (meter, ground symbol, key, hand, toolbox …) is free for your scenes.

## Self-check against the build rules (docs/video-build-standard.md)
- **Teaching:** each idea has what → how → Brightwater → a second angle → why ("Goals"); three guesses that nothing gives away, answered in the next beat with praise; what to learn and what can wait. ✓
- **Class framing:** map, plan (8 rows), closing map, homework (rows + Lab 35 panel with the lab's step numbers, start file, "save a copy as", two evenings). ✓
- **Facts:** matched to pages 1–6 and Labs 35–37 as they are now in the repo; the alignment list marks what is done. ✓
- **Said → shown:** every row has a cue word spoken in its beat and in order, a desktop element and a phone cell. ✓
- **Motion:** sets from frame 1; one mover per cue; longest quiet 12 words; nothing moving starts in a beat's last 1.5 s; red for faults only; dissolves only. ✓
- **Phone:** drawn portrait-first; labels ≥ 19; frames to be linted as built (no collision claim here). ✓
- **Marks:** none. **Cues:** unique per scene. **Predicts:** three. **Homework hand-off:** ✓

## Review log
- **v1 (2026-12-25), DRAFT:** written in parallel with Part 2: 4,899 words, 107 beats, 20 scenes. The lead then reworded sizing b6 and fixed the book items (alignment list).
- **v2 (2026-12-25), READY FOR CONFIRMATION:** plan review round 1, five reviews, all graded GOOD. 5,401 words, 117 beats, 21 scenes, ≈ 35.5 min.
  - **SME (APPROVE AFTER FIXES, 367 claims, 0 wrong SAY lines):** M1 fiber scope and laser (fpanel b7), M2 no 100 m mark on the building (CompareBars), M3 the spare pair needs hands (post b3), M4 the misplaced Lab 35 tag (removed: plan b0 names the lab seconds later). S1–S15 taken, incl. "built for server racks", "same VLAN", "can flow", 19 = the gear's width, two-port plates.
  - **Teacher (NOT READY, 7 MUST):** M1 what fails past 100 m (limit b6, final b2), M2, M3 the `idf` scene, M4 the unspoiled rack guess, M5 the four questions (path b6, final b0) and the shorter map, M6 rows like a theater (aisles b2–b3), M7 ground. SHOULDs taken except S16 ("Four would lead you to the same cabinet": the beginner's explanation of 3.5 → 3 replaces it).
    NICE: the MDF / IDF pin moved to the end of post.
  - **Motion (NOT READY TO BUILD, 20 MUST):** M1 mirrored switches, M2, M3 TwoClosets, M4 air out of the cabinet's top, M5 doors cut from the side, M6 hinges from above, M7 the false sum, M8 names on the closet's gear, M9 a NEW switch drops in, M10 DemarcStrip, M11 FiberBox and its right-hand room, M12 PortZoom, M13 panel b2–b4's lanes, M14–M19 collisions, M20 every late move. SHOULDs taken,
    except 10's second cut mark (no time left in the beat).
  - **Beginner (22 / 22 on the quiz, 7 MUST):** 1 the console password, 2 the console-port beat, 3 ground, 4 the link light and the limit split, 5 why fiber is fast, 6 half a device, 7 high loss. SHOULDs taken except 5 (stop vs line: the map no longer says "stop number two", so the clash is gone) and 2 in part (ports b8 says a wall closet has no aisles, so clear space is what matters; no claim about switch models).
  - **Phone (NOT READY, 14 MUST):** M1 Lab 35's step numbers and "save a copy", M2 the strip, M3 the upright FiberBox, M4 sizing's column per beat, M5 ports' three cells, M6 the panel's rooms above and switch below, M7–M14 as given. SHOULDs taken. M7's jack 2 is now in the same room, following the teacher's new example.

**Confirmation review (2026-12-25): APPROVE WITH NOTES**, no wrong technical claim, no v1 MUST-FIX open. Its notes are applied above (post b3: same-VLAN PCs keep working when the backbone breaks).
