# Network+ chapter 3.1, Part 1 "Knowing what you have" — video plan (+ the sections shared with Part 2)

**Status: DRAFT v1.** Shared sections first (Part 2 `network-plus-3-1b.md` references them by name), then Part 1's own plan.

Chapter 3.1 "Organizational Processes and Procedures" is the first chapter of domain 3 (Network Operations). It is two videos. This file is the plan for
**Part 1** (pages 1–7, then Lab 38) and the one place that holds everything both parts share: the map, the learning path, the class-plan rows, the
conventions, the vocabulary, the pronunciation watch-list, the shared drawings (`np-3-1.js`) and the one list of chapter / lab conflicts.

## Shared sections (both parts)

### Page split (counted by script, scratchpad l31/p1-words.mjs)
| Part | Pages (page number · section id) | Words | Reading time (share of the chapter's 90 min) |
|---|---|---|---|
| 1 "Knowing what you have" | 1 why-processes · 2 diagrams · 3 layer-diagrams · 4 inventory · 5 ipam · 6 sla · 7 survey | 384 + 527 + 367 + 585 + 335 + 825 + 505 = **3,528** | 3,528 / 6,257 × 90 ≈ **51 min** (spoken "about fifty minutes") |
| 2 "Changing it safely" | 8 lifecycle · 9 software · 10 change-management · 11 config-management · 12 compare | 544 + 500 + 592 + 538 + 555 = **2,729** | 2,729 / 6,257 × 90 ≈ **39 min** (spoken "about forty minutes") |

**Why this split:** Part 1 is everything you write down about the network as it is; Part 2 is everything that happens when it changes. It is also the labs'
order: **Lab 38 needs only pages 2–5** (diagrams, layers, inventory, IPAM; checked step by step under "Goals"), Lab 39 needs page 10 (plus the allowed list from
chapter 2.2), and Lab 40 needs pages 8, 9 and 11.

### The chapter map (`CHAPTER_3_1_MAP`, exported from ch-3-1-lesson.js, imported by ch-3-1b-lesson.js)
```
export const CHAPTER_3_1_MAP = {
  chapter: 'Chapter 3.1 · Processes and procedures',
  parts: [
    { title: 'Knowing what you have', short: 'Knowing what you have', minutes: <recorded>,
      items: ['Four kinds of diagram', 'Diagrams by layer', 'Asset inventory', 'IP address management', 'Service-level agreements', 'Wireless surveys'] },
    { title: 'Changing it safely', short: 'Changing it safely', minutes: <recorded>,
      items: ['End of life, end of support', 'Software updates', 'Change management', 'Configuration management', 'Which document, which process'] },
  ],
}
```
- Item order = teaching order = page order in both parts. Both titles fit one line on both layouts (21 and 18 characters).
- Part 1's card on desktop is 70 + 28 + 18 + 6 × 36 = **332 ≤ 372**; the widest item ("Which document, which process", 29 characters ≈ 300 units at 20) fits the
  428-wide card (404 available). Baselines with a ONE-line title: desktop 228 + 36 n; phone 220 + 34 n (the last of six: 390).
- Same map mechanics as 2.1–2.4: `here`, `minutesCue`, `previewCue`, `itemCues`, `peekCues` + `peekItemCues` + `peekEndCue`; closing `doneCues`, `moveCue`,
  `nextItemCues`.

### The learning path (lessons.js `PATHS['network-plus']['3.1']`; the same block for both parts)
```
'3.1': [
  { kind: 'video', part: 1 },
  { kind: 'pages', from: 1, to: 7 },
  { kind: 'labs', ids: ['ch3-1-draw-it-three-ways'] },
  { kind: 'video', part: 2 },
  { kind: 'pages', from: 8, to: 12 },
  { kind: 'labs', ids: ['ch3-1-the-change-window', 'ch3-1-golden-and-retired'] },
  { kind: 'quiz' },
],
```
`classPlan()` turns it into eight rows, as in 2.1–2.4. lessons.js gains `'3.1': [{ ...LESSON_NP_3_1, audio: AUDIO_NP_3_1 }, { ...LESSON_NP_3_1B, audio: AUDIO_NP_3_1B }]`.

**The labs (network-plus-guide.js, chapter '3.1'):**
| Row | Lab | Time | Opens | Saves | Who opens the save |
|---|---|---|---|---|---|
| Part 1 homework | **Lab 38 "Draw It Three Ways"** (`ch3-1-draw-it-three-ways`) | 50 min | **brightwater-2-4-healthy.pkt** (Lab 37's save) | brightwater-3-1-docs.pkt | Lab 39 |
| Part 2 homework | **Lab 39 "The Change Window"** (`ch3-1-the-change-window`) | 55 min | brightwater-3-1-docs.pkt | brightwater-3-1-change.pkt | Lab 40 |
| Part 2 homework | **Lab 40 "The Golden Standard and a Retired Switch"** (`ch3-1-golden-and-retired`) | 50 min | brightwater-3-1-change.pkt | brightwater-3-1-golden.pkt | Lab 41 (chapter 3.2) |

`LAB_DESC_3_1` (exported from ch-3-1-lesson.js; ≤ 30 characters): { 'ch3-1-draw-it-three-ways': 'Draw headquarters, 3 layers' (27), 'ch3-1-the-change-window': 'One change, start to finish' (27),
'ch3-1-golden-and-retired': 'A config check, a retirement' (28) }.
`LAB_LABEL_3_1` = { 'ch3-1-golden-and-retired': 'Lab 40: The Golden Standard' } (the full title is 48 characters with "Lab 40: " and would run off the row on phones; both intros and
Part 2's homework pass `labLabel: LAB_LABEL_3_1`; the narration says the whole title once, in Part 2's homework).
`next`: Part 1 → "Next class: video part 2" (phone: "Changing it safely"); Part 2 → "Next class: chapter 3.2".

### The class-plan rows of both parts
**Intro (`class-plan` intro):** all eight rows, `previewRows: true`. **Part 1** heights = 2.4 Part 1's as built: `{ d: [44, 44, 72, 44, 44, 50, 50, 44], p: [58, 58, 76, 58, 58, 76, 76, 56] }`
(desktop 392 ≤ 396, phone 516 ≤ 522). **Part 2** heights = 2.4 Part 2's as built: `{ d: [38, 38, 38, 49.5, 66, 58, 58, 49.5], p: [48, 48, 62, 58, 80, 80, 80, 64] }`, `doneO: 0.8`.
- **Part 1** (scene `plan`): today = row 1, its block = rows 1–3; Lab 38's row "~50 min · Draw headquarters, 3 layers" / "opens brightwater-2-4-healthy.pkt" (spoken: "the file you saved
  at the end of Lab thirty-seven").
- **Part 2** (its file): today = row 4, rows 1–3 done; Labs 39 and 40 with both lines.

**Homework (`class-plan` homework):** **Part 1:** "Read pages 1–7" → Lab 38 → "Next class: video part 2"; "About 1 h 40 min · 2 evenings" (51 + 50 = 101 min). **Part 2** (its file): "Read
pages 8–12" → Lab 39 → Lab 40 → quiz (80%, **covers both parts**: say so) → "Next class: chapter 3.2"; 39 + 55 + 50 min + the quiz, three evenings, each reading on the evening of the lab that uses it
(pages 8–10 before Lab 39, pages 11–12 before Lab 40 is Part 2's choice).

### Conventions used in every scene (both parts; 2.4's, unchanged except where marked)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second. Every cue is one word as `normWord` sees it («thirty-eight» =
  "thirtyeight", «ninety-nine» = "ninetynine", «two-fourteen» is one token too). Keys are scene-scoped and new in every beat; "«word→key»" names one, otherwise the builder uses the word + the beat number.
- Each beat's table is its said → shown table: cue, what is said, desktop, phone. "same" in a phone cell = the same event on the phone drawing whose coordinates are in the scene's Set, the row
  above, or the shared spec.
- **"drawn whole"** = the object appears complete in ≤ 0.35 s, no typing and no travel. Every cue among the last four spoken words of its beat is marked so.
- Numbers on screen are digits; numbers in SAY are words. A count shown and a count spoken use the same unit.
- **Color rule:** red ONLY for a real fault the narration names (the dark second floor, two devices on one address, both links down). **Amber** = a trap, a what-if, "this changed", "this is out of
  date". **Neutral ✕** = ruled out by design (the documents that don't answer this question). ✓ = `--success`. **A heat map is the one exception:** its shading is a scale of one hue (strong = solid, weak =
  thin hatching), never red / green, and every spot the narration names carries its dBm number, so nothing depends on hue.
- **(new) Documents look like documents.** Every document is a `DocSheet` (a page with a folded corner, an icon and a title) or a `Ticket`; it holds at most 8 rows on desktop, and on phones one row
  is in focus (full size, the others at 45%). A document is never on screen without its picture partner: the thing it describes (the room, the switch, the building) is beside it or lights with it.
- **(new) A document DOES something in every scene it appears in:** it answers a question card, stops a mistake, or hands over to the next one. A scene of typed rows with nothing lighting up beside them
  is a plan error.
- **(new) Facts nobody has given are not invented:** serial numbers, contract numbers and phone numbers are drawn as gray bars ("▮▮▮▮▮▮"), never as made-up digits.
- Never scale text. Labels ≥ 20 desktop / ≥ 19 phone units, full text color for anything to be read; text on a drawing sits on an opaque `--surface` pill; ≥ 24 units from the frame edges.
- A new full-frame drawing takes the stage only after the old one is at 0. Every scene's Set says what carries over.
- "Glows" / "pulses" = a ≥ 0.4 s soft fill behind the object plus a 2–4% halo pop, or a ring.
- **Top lane:** desktop y 30–62: the tracker is end-anchored at (920, 46); scene chips are start-anchored at (40, 46) and end before x 470. Phone: the tracker's dots centred in y 30–62, its pill
  in the lane for 2.5 s after a ring or tick; a scene chip fades the dots while it is there.
- **Lower lane:** desktop y 440–516, phone y 500–640. LabStrip band: desktop y 452–516, phone y 576–646; each beat that shows a strip says what leaves.
- Exam pins are narrated BeatCards (`pin: { type: 'exam' }`, `say` starts "On the exam:"). Sound effects point at cue keys: `pop` cards and chips, `tick` list steps, `click` a plug, `chime` payoffs
  only, `buzz` a real failure only. No teacher marks are planned.
- **Headquarters is always the same building** (2.4's `Building`): two floors, IDF-2 in the middle of the second floor, the MDF on the first floor. "Not to scale" stays in its corner while it is on.

### Spoken-number and vocabulary conventions (both parts)
- Percentages: "ninety-nine point nine percent", "ninety-nine point nine nine", "point one percent". Minutes: "forty-three point two minutes", "forty-three thousand two hundred minutes".
- Signal: "minus sixty-seven d B m" (on screen −67 dBm), "twenty-five d B". Addresses: "ten dot sixty-one dot ten dot forty", then "dot forty". Versions: "fifteen point two, parenthesis seven" is said **"fifteen
  two seven"** with the full form on screen (15.2(7)).
- Ports: "F A zero slash one" (on screen Fa0/1), "gig zero slash two" (Gi0/2). Panel ports: "panel two A, port one" (2A-01). Rooms: "room two-fourteen", "room two-eighteen". Rack: "U five".
- **Part 1 defines (Part 2 uses without re-teaching):** the four families, physical / logical / rack diagram, cable map, layer 1 / 2 / 3 diagram, asset inventory, asset tag, CMDB, perpetual and subscription license,
  support contract, next business day, RMA, EULA, IPAM, SLA, response vs resolution, maintenance window (as "the hours agreed in advance for planned work"), service credit, MOU, NDA, AUP, heat map, dBm.
- **Part 1 names but does not teach** (Part 2 does): end of life, change ticket, backup and golden configuration (final scene: "that's next class"), software update. It never says EOS, CAB, backout, drift, startup
  or running configuration, and it never explains why the switch lost its settings: Part 2's config scene does.
- **Part 2 may recall from Part 1 in one line:** "the inventory finds which devices run the flawed version" (flaw scene) → its software scene picks up exactly there; "the four questions from the storm"
  (`NightBoard`): questions 2 and 4 are Part 2's to tick.
- US spelling on screen and in SAY: color, organization, utilization, modeled, recognize.

### Chapter pronunciation watch-list (shared; phonemize every entry IN CONTEXT before recording)
Existing SPOKEN fixes stay (VLAN, DHCP, PoE, IDF2SW, Floor2PC, CoreSW, the bare letter A). Add a fix only where the reading is wrong.
- **Part 1:** **CMDB** → "C M D B"; **IPAM** → "eye-pam" (say it as a word; check it is not spelled); **DDI** → "D D I"; **SLA / SLAs** → "S L A"; **MOU, NDA, AUP** → spelled; **EULA** → "yoo-la"; **RMA** → "R M A"; **RSSI** →
  "R S S I"; **SNR** → "S N R"; **dBm** in SAY as "d B m" → "dee bee em"; **CDP, LLDP** → spelled; **SVI** (avoid in Part 1); **IDF-2** → "I D F two"; **MDF** → "M D F"; **UPS** → "U P S"; "two A, zero one" → "two eh, zero one";
  "panel two A"; "F A zero slash one"; "U five"; **2960** "twenty-nine sixty", **3560** "thirty-five sixty"; **StaffPC2**, **ExamPC2** → "staff P C two", "exam P C two"; **WLC1**, **AuthServer**, **MonitorServer**; **ARP** ("arp").
- **Part 2:** **EOL / EOS** → "E O L", "E O S"; **CAB** → say "change advisory board", or "cab" once; **CVSS** → "C V S S"; **CR-1042** → "C R ten forty-two"; **IOS** → "I O S"; **SHA / MD5** → "shah", "M D five"; **TFTP** → "T F T P"; **vlan.dat** → "V LAN dot
  dat" (existing "vee-lan"); **OldSW** → "old switch"; **Printer2** → "printer two"; `write erase` ("write" the verb).
- **Words:** "record" (noun REC-ord: "one record", "the record"; verb re-CORD avoided), "live" / "lives" (existing fixes), "lead-lined" (must be "led", not "leed": → SPOKEN "led-lined"), "read" (past tense
  avoided), "use" (existing), "minute" (noun), "resume" (avoided), "perpetual", "acknowledged", "elevation", "memorandum", "non-disclosure", "predictive", "milliwatt", "decibels".
- **File names** (homework): "brightwater two dash four dash healthy", "brightwater three dash one dash docs", "… three dash one dash change", "… three dash one dash golden".

### Shared drawings — np-3-1.js (both parts; one spec each, Part 2's extension points marked [P2])
`src/components/guide/lessonAnims/np-3-1.js`. Each is linted ALONE first (desktop + phone, every state, the longest text either part gives it) and its props frozen before any scene file is built.
Reused as they are: np-2-4 **Building / buildingGeo**, **RackElevation / rackGeo**, **OnPill**, **ShopGlyph**, **runPts**; np-1-8 **FeatureTracker**, **textW**; np-2-3e **Pill**, **TLine**, **Glow**, **TypedLines**, **PersonGlyph**, **OkDot**;
np-1-6 **StoryGlyph**, **Dev**, **Lt**, **partialPts**; np-1-2 **Glyph**; np-1-4 **LabStrip**, **LogLines**; np-2-2 **WallJack**; KIT (Check, XBadge, Burst, Ring, Arrow, typed, tint).

**1 · DocSheet** (+ `docGeo(P, { box, rows, pitch, keyW })`): one page of paperwork. An opaque `--surface` page with a 2-unit border, a 22-unit folded corner top right, a header band (40 high) with a DocIcon
at the left and the title (22 / 800; phone 20), then rows.
Props: `P, o, box [x0, y0, x1, y1], kind (DocIcon), title, titleP, rows [{ k (label, --text-secondary), v (value), p (0..1 types both), hi, o, warn (amber left bar + amber "?"), strike, ok (✓ at the right end), bars (0..1:
the value is gray bars, a fact we don't show), lines: 1 | 2 (2 = value under the label) }], pitch, keyW, focus (phone: the row index at full strength, the others 45%), tab (a small label on the page's top edge,
e.g. "VLAN 10"), hi (whole page glows), dogeared (0..1), stack (0..2 pages behind it), dim, children`.
Defaults: desktop box [300, 96, 860, 430], pitch 42, keyW 190; phone box [28, 100, 512, 560], pitch 50 (`lines: 2` → 62), keyW 150. Text 20 / 700, phone 19 / 700; the first baseline is y0 + 72.
**[P2]** `fields` typed by a form (blank dashed lines until p > 0), `signed { text, p }` (a signature line at the foot).

**2 · DocIcon({ kind, x, y, s, o, hi, c })**: 40 × 48 units, a small page with the kind's mark: `physical` (a floor plan), `logical` (two joined ovals), `rack` (a rack), `cablemap` (a cable between two boxes), `layers` (three offset
lines), `inventory` (a tag with a barcode), `ipam` ("10." and a grid), `sla` (a stopwatch on a line), `heatmap` (a hatched floor plan), **[P2]** `ticket`, `config`, `golden` (a config with a star), `backup` (a config with a disk), `runbook`,
`calendar`. Used on every DocSheet header, on the binder, in `final`, and in **[P2]** `compare`.

**3 · Binder({ P, x, y, s, open (0..1), pages [{ kind, p, o, hi, out (0..1: it slides up out of the binder) }], label })**: a ring binder with six page tabs; the object the Part 1 class fills. Closed 120 × 140; open 360 × 220. Desktop
default (480, 300), phone (270, 330). Part 1's `families` b4 (empty), `final` (full).

**4 · BinderTracker({ P, fill, teaching, pPillO, laneO, pulse, o })** = FeatureTracker with `n: 6`, `slots: BINDER_SLOTS = ['Four diagrams', 'Diagrams by layer', 'Asset inventory', 'IP addresses', 'Service levels', 'Wi-Fi survey']`, `noun: 'pages'`, `pillK: 0.58`,
`swap: 'seq'`, `layout: 'line'`, `pLayout: 'dots'`, `pPill: 'lane'`. A slot fills on the last content beat of its topic. **[P2]** Part 2 makes its own tracker (own slots, own noun) the same way.

**5 · NightBoard({ P, o, x, y, form: 'row' | 'stack', cards [{ p, hi, ans (text), ansP, ok, next (0..1: a "next class" tag) }] })**: the storm's four questions, one card each: **1 "Which closet?" · 2 "What settings?" · 3 "Who replaces it?" · 4 "What
changed?"**. Card 212 × 56 desktop, `row` at x 36 + 224 n, y 446–502 (text 20 / 800 start-anchored 24 in; the answer types under the question, which moves up); phone `stack` 2 × 2, each 238 × 56 at x 28 / 274, y 512 / 578. Number in
a circle on the card's left edge. Part 1 answers 1 and 3; **[P2]** Part 2 answers 2 (backup, golden configuration) and 4 (change ticket) and may open or close with the board.

**6 · SmallNet({ P, t, reduced, o, k1, k2, k3, nodes, links, ports, media, vlans, trunk, hulls, svi, dropIdf, hi, dim, children })** (+ `smallGeo(P)`): the chapter tool's network (`layer-views`): CoreSW, IDF2SW, StaffPC2, ExamPC2, Floor2PC. `k1 / k2 / k3` 0..1 = the layer 1 / 2 / 3
dress (labels cross-fade, boxes stay put for 1 and 2; for 3 the hulls draw round the PCs and IDF2SW fades with `dropIdf`).
Desktop: CoreSW (330, 210), IDF2SW (680, 210), StaffPC2 (220, 370), ExamPC2 (440, 370), Floor2PC (680, 370); names under each device (+44), the uplink label over the line at (505, 178), its two port pills on the line at (405, 217) and (605, 217), PC port pills beside each PC link (never over a device name). Phone: CoreSW (150, 190), IDF2SW (410, 190),
StaffPC2 (80, 390), ExamPC2 (220, 390), Floor2PC (410, 390); uplink label (280, 150). **[P2]** `trunk { allowed: ['10', '20', '50'], only, dropped [vlan], hi }` = the allowed list as chips on the uplink; a dropped VLAN's chip falls
off (Part 2's cold open: `allowed vlan 70`), or, with `door` (0..1, a door drawn on the trunk's middle), stops at the door, `dark { idf: 0..1 }` = IDF2SW's side goes dark with a red dot.

   Part 2's preset: `nodes` = only CoreSW, IDF2SW, Floor2PC and an optional Printer2 (Glyph `printer`): desktop (840, 370); on phones Floor2PC moves to (330, 390) and Printer2 stands at (460, 390).

**7 · HqNight({ P, t, reduced, o, floor2 (0..1 dark), clock, person { room | [x, y], q }, idf, mdf, bb, children })** = `Building` with this chapter's presets: rooms unlabeled, `idf { slot, gear: [1, 1, 1] }`, `slots { core }`, `bb`, no demarc unless asked; `floor2` 0..1 dims
the second floor's rooms to 35%, puts a small red dot on IDF-2 and turns the room lamps off; `clock "2:00"` = a digital clock chip, desktop end-anchored (920, 46), phone (516, 46). **[P2]** the same building by day (`clock "10:00"`), `cut`
(0..1: the backbone keeps its light but carries nothing: dots stop at CoreSW); `clock` takes any text ("Sunday"); a room may show a `printer` (dashed or solid); `idfDot: 0` = floor 2 dark with no red dot on IDF2SW (the switch itself is healthy).

**8 · Ticket({ P, o, box, no, title, stages, at, stamps, rows, status })**: a job ticket: number top left, title, a row of stage dots, a status stamp top right (OPEN / CLOSED). Part 1 uses it only in `open` b0 (an outage ticket with no number: "02:00 · floor 2 has no network") and
`final` b5 (CLOSED, "40 min"). Desktop box [560, 96, 900, 236], phone [28, 504, 512, 616]. **[P2]** `no: 'CR-1042'`, `stages` = the eight stages of a change as a line of dots with the current one named (phone: only the current stage's name),
`stamps [{ stage, text, p }]` (tilted stamps: approved, tested, backed out), `rows` (risk, test plan, backout plan; a row may carry an amber `note`), `slim` = header + rail only (desktop y 60–100, phone y 60–96), a `rail` whose dots carry all eight names on desktop. Names: Request · Assess · Plan · Approve · Schedule · Implement · Verify · Close.

**9 · ConfigCard({ P, x, y, w, name, tag, lines, p, hi, o, faded, star, time })**: a device's settings as a small file card: a tab with the device's name, up to 4 monospace lines (19), a tag pill. Part 1 uses it once (`final` b2: tag "backup · last night",
three gray-bar lines). **[P2]** tags `running` / `startup` / `backup` / `golden`, `lose` (0..1: the lines fall away at a reboot), `rise` (0..1: lines arrive from below), `star` as a prop of its own (it can travel between cards), `diff [line indices]` (amber bars).

### Scenes → files (both parts)
np-3-1.js (shared, first) · **np-3-1a.js**: open, families, two-diagrams, rack-cable, trace · **np-3-1b.js**: layers, commands, record, license, flaw, ipam, ddi · **np-3-1c.js**: sla, nines, links, fifty, agreements, signal, surveys, heatmap, final · Part 2: **np-3-1d.js – np-3-1f.js** (its
file). Title, map, plan, next and homework use teach.js. LessonPlayer.js imports the six files once each; render.mjs already imports every lessonAnims file by pattern (check).

## Chapter and lab alignment (the ONE list; nothing here is edited by the planners)
| # | Where | What | Suggested fix | Matters to |
|---|---|---|---|---|
| 1 | src/data/guides/network-plus/ch-3-1.js line 68 | IDF-2 is "the storeroom at the end of the second-floor corridor"; chapter 2.4 (ch-2-4.js line 61) and the 2.4 video put it in the MIDDLE of the floor, which is why its cables are short | "the storeroom in the middle of the second floor" | Part 1 (the video says "the storeroom in the middle of the second floor") |
| 2 | glossary.js ~1845 `rack-diagram` example | "IDF2SW is at U5, below patch panel 2A at U6"; the 2.4 video's elevation has the panel at U7 and a cable manager at U6 | "patch panel 2A at U7" | Part 1 |
| 3 | network-plus-guide.js, Lab 38 steps 4 and 6 | They send the learner to "Lab 36's rack elevation" for IDF2SW's position, but Lab 36 drew the MDF's rack; IDF2SW's U5 is on chapter page 2 | "U5, from chapter page 2's example" | Part 1's homework says it aloud |
| 4 | glossary.js `asset-inventory`, `ipam` ("organisation"), `site-survey` ("modelled"), `heat-map` ("colour"); ch-3-1-practice.js quiz 5 and 8 ("utilisation"); Lab 39 "Recognise" | UK spelling on screen | US spelling | both |
| 5 | ch-3-1.js page 2's example vs the lab file | The story's "exam room PC" in room 214 and "records server" on VLAN 10; the file has Floor2PC there and no records server | none needed: the video shows the records server with no address and calls the PC "the PC in room 214" | Part 1 |
| 6 | ch-3-1.js page 4's example (15.2(7)) vs Packet Tracer's 3560, which shows an older 12.2 release in Lab 38 step 4 | A learner may think the real switch is affected | none needed: the video shows no version for CoreSW, only "older than 15.2(7)", and calls it an example | Part 1; Part 2's software scene must not contradict it |
| 7 | ch-3-1-practice.js | The quiz has **24** items (13–22 are Part 2's plus 1–12, 23, 24 Part 1's), not 22 | none (a note for whoever writes "22-question quiz") | Part 2's homework |
| 8 | ch-3-1.js line 240 | "The inventory (two pages back)": the inventory is page 4 and this is page 8 | "(page 4)" | Part 2 (its P2-1) |
| 9 | glossary.js `decommissioning` ("sanitisation"), `config-management` ("standardise"); Lab 40 "not into a skip", "in the cupboard"; Lab 41 "utilisation" | UK spelling and words | US: "dumpster", "closet" … | Part 2 (P2-2) |
| 10 | ch-3-1.js ~line 276 | "a match proves you have the vendor's exact file": true only if the published value itself is genuine | "shows you have the exact file the vendor published" | Part 2 (P2-5) |

Part 2's file lists four more observations that need no edit (its P2-3, P2-4, P2-6, P2-7).

## Goals (Part 1)
**Official leaf bullets (objectives.js '3.1'): 13 of the objective's 23 are Part 1's.**
| Leaf bullet | Taught in | Second angle |
|---|---|---|
| Physical vs. logical diagrams | diagrams b1–b5 | trace b1, b3; final b1 |
| Rack diagrams | closer b0–b2 | trace b3; final b1 |
| Cable maps and diagrams | closer b3–b5 | trace b2 |
| Network diagrams: Layer 1 | layers b1–b2 | commands b1; final b1 |
| Network diagrams: Layer 2 | layers b3 | commands b2; final b2 |
| Network diagrams: Layer 3 | layers b4–b6 | commands b2 |
| Asset inventory: Hardware | record b1 | license b4; final b3 |
| Asset inventory: Software | record b2 | flaw b0–b3 |
| Asset inventory: Licensing | license b0–b2 | record b2 |
| Asset inventory: Warranty support | license b3–b4 | final b3 |
| IP address management (IPAM) | ipam b0–b6 | ddi b0–b3; final b3 |
| Service-level agreement (SLA) | sla b0–b6; nines b0–b4 | links b0–b3; fifty b0–b3; final b4 |
| Wireless survey/heat map | signal b0–b5; surveys b0–b3; heatmap b0–b4 | final b4 |

**Supporting topics:** the four families (families b0–b3); CMDB (record b3); perpetual / subscription, per device / user / feature (license b0–b1); RMA (license b4); comparing versions (flaw b2); DDI (ddi b1); response vs resolution (sla b5);
independent links (links b1–b2); MOU, NDA, AUP, EULA (agreements b0–b3); RSSI, dBm, SNR (signal b0–b4).

**What a learner must be able to do after this part**
1. Hear a question ("which box?", "how does traffic get there?") and name the document that answers it, and say what that document leaves out.
2. Sort facts into layer 1, 2 and 3, say why IDF2SW isn't on the layer 3 page, and name the commands behind each page.
3. Say what an inventory record holds and use it twice: to find the affected switch, and to get a replacement.
4. Pick a safe static address from an IPAM page, and explain why ".40 looked free" went wrong.
5. Turn 99.9% into minutes from memory of one line (43.2 minutes a month) and move by ten; take out what an SLA doesn't count before comparing.
6. Read dBm (negative, closer to zero is stronger, −67 for voice), and match predictive / passive / active to before / after / in use.

**Reading only (named or left for the book):** `show spanning-tree`, `show etherchannel summary` and `show ip dhcp pool` (page 3; Lab 38 doesn't need them), reading a CMDB, operational-level agreements, heat maps of SNR and channel overlap, the full downtime table
(the video says: learn one line).

### Lab 38 step by step: what each step needs, and where the video teaches it
| Step | The lab asks | Taught in |
|---|---|---|
| 1 Layer 1 | `show cdp neighbors`, `show interfaces status`; why PCs and servers aren't listed | commands b1; homework b3 (says it outright) |
| 2 Layer 2 | `show vlan brief`, `show interfaces trunk`; which VLANs the backbone carries | commands b2; layers b3; chapter 2.2 for the allowed list |
| 3 Layer 3 | `show ip interface brief`, `show ip route`; subnets and gateways | commands b2; layers b4 |
| 4 Inventory | `show version` on both switches, a table with warranty columns, "unknown" where nobody knows | record b1–b2; license b3; homework b4 (U5 and "unknown") |
| 5 IPAM sheet | `show ip dhcp binding`; can a printer take 10.61.10.40? | ipam b2, b4–b6 |
| 6 Trace Floor2PC | the PC through all the documents | trace b1–b5 |
Nothing in Lab 38 needs Part 2. It saves the running file only for Lab 39 to open.

### Quiz map (every Part 1 pretest item, page check and quiz item → the beat that teaches its answer)
| Item | Answer | Beat |
|---|---|---|
| Pretest 1: subnets, VLANs, routing, wherever devices sit | logical diagram | diagrams b2, b5 |
| Pretest 3: 99.9% uptime, 15-minute response | SLA | sla b1, b4 |
| Check why-processes 1: the four families | documentation, life cycle, change, configuration | families b1–b2 |
| Check why-processes 2: how documents change the 2 a.m. call | they point to the device, the port, the saved configuration | open b3; final b1–b3 |
| Check diagrams 1: a contractor drilling | physical diagram | diagrams b1 |
| Check diagrams 2: jack, panel port, switch port, category | cable map | closer b3–b5 |
| Check layer-diagrams 1: VLANs and trunks | layer 2 | layers b3; pin commands b4 |
| Check layer-diagrams 2: the command for layer 3 facts | `show ip route` | commands b2 |
| Check inventory 1: a vulnerability is announced | the asset inventory | flaw b0–b3 |
| Check inventory 2: a license renewed yearly | subscription | license b0 |
| Check ipam 1: before giving a static address | check the IPAM record | ipam b6; pin ddi b3 |
| Check ipam 2: an IPAM tool over a spreadsheet | live DHCP and DNS data | ddi b1 |
| Check sla 1: 99.9% in a 30-day month | about 43 minutes | nines b0–b1 |
| Check sla 2: started vs fixed | response and resolution | sla b4–b5 |
| Check survey 1: a phone call while walking | active survey | surveys b3; heatmap b3 |
| Check survey 2: −78 dBm | too weak for voice | signal b3; heatmap b0 |
| Q1: purpose of a physical diagram | locations, devices, cables | diagrams b1 |
| Q2: U positions, panels, PDUs | rack diagram | closer b0–b1 |
| Q3: on a layer 1 diagram | cable types and speeds | layers b1; pin commands b4 |
| Q4: IDF2SW isn't a hop on layer 3 | it doesn't route between subnets | layers b5–b6 |
| Q5 (two): in an inventory | serial + location; warranty | record b1–b2; what doesn't belong: record b4 |
| Q6: "24×7, 4-hour" at 3 a.m. | the asset inventory's support record | license b3; final b3 |
| Q7: what IPAM tracks | subnets, assignments, what's free | ipam b3 |
| Q8: 92% used | time to act before DHCP runs out | ddi b2 |
| Q9: 99.99% in a year | about 53 minutes | nines b3 |
| Q10: needs 99.99%, one 99.9% link | a second independent link | links b0–b3 |
| Q11: from a floor plan, before install | predictive | surveys b1 |
| Q12: a heat map's usual measurement | signal strength in dBm | heatmap b0; signal b0 |
| Q22 (matching, page 12): cable map, SLA | both ends of a cable; promised service | closer b3; sla b1 (the other rows: Part 2) |
| Q23: a contractor gets the diagrams | NDA | agreements b2 |
| Q24: 50 minutes, 20 in the window | not breached: 30 < 43.2 | fifty b0–b2 |
| Check compare 1 (page 12): rack diagram, layer 3 diagram | which box; subnets and gateways | closer b1; layers b4 |
| Drill on page 7 / 12 that uses Part 1 | the document that fits | trace b5 |
Quiz 13–21 and pretest 2, 4, 5 are Part 2's.

## Length
26 scenes, 124 beats (5 exam pins, 3 predicts), **5,520 words** (check.mjs) ≈ **35–36 minutes**. That is above the brief's 4,200–5,200 estimate and inside its 40-minute limit. The long scenes are the ones the brief names as slow (layers 406, ipam 317, sla 301, signal
283). If the review wants it shorter, cut in this order: ddi b0, commands b3, record b3, nines b4 (≈ 210 words, 1.4 min) without losing a leaf bullet or a quiz item.

## Addresses, names and numbers
| Thing | Value | Source |
|---|---|---|
| Headquarters' second floor | rooms 214–221, IDF-2 in the middle | chapter 2.4 and its video |
| IDF-2's rack | U7 patch panel 2A, U6 cable manager, U5 IDF2SW, U4 cable manager, U3 fiber panel, U1–2 UPS | 2.4's video; "U5, below the patch panel" ch 3.1 page 2 |
| Room 214 jack 1 → 2A-01 → IDF2SW Fa0/1 | Cat 6, 38 m, passed certification | page 2 |
| Backbone | CoreSW Gi0/2 – IDF2SW Gi0/1, fiber, 1 Gbps; trunk 10, 20, 50 | `layer-views`; Lab 38 |
| StaffPC2, ExamPC2 | CoreSW Fa0/1 (VLAN 10), Fa0/2 (VLAN 20) | `layer-views` |
| Floor2PC | IDF2SW Fa0/1, VLAN 10 + voice 50 | `layer-views`; Lab 38 |
| 10.61.10.0/24 | gateway .1 (CoreSW), .2 WLC1, .3 IDF2SW, .5 AuthServer, .6 MonitorServer, .10 StaffPC2; .1–.20 fixed, .21+ DHCP | Lab 38 step 5; page 5 |
| 10.61.20.0/24 | gateway 10.61.20.1 (CoreSW) | `layer-views` |
| The label printer | 10.61.10.40 (wrong) → 10.61.10.12 | page 5 |
| Models | IDF2SW Cisco 2960, CoreSW 3560 | Lab 38 step 4 |
| Versions | 15.2(4) < 15.2(7); 15.1 < both | page 4 |
| SLA | 99.9% / month, 15 min response, 4 h resolution, latency < 30 ms, loss < 0.1%, window Sun 01:00–03:00 | page 6 |
| A 30-day month | 30 × 24 × 60 = 43,200 min; 0.1% = 43.2 min | script |
| Downtime a month | 99%: 7.2 h (432 min); 99.9%: 43.2 min; 99.99%: 4.32 min; 99.999%: 25.9 s | script |
| Downtime a year (365 days) | 3.65 days (87.6 h); 8.76 h; 52.56 min; 5.26 min | script |
| Two independent links | 0.1% × 0.1% = 0.0001% = 1 in 1,000,000 | script |
| The fifty minutes | 50 − 20 = 30 < 43.2 | script |
| Power per 10 dB | ÷ 10; −50 → −70 = ÷ 100 | script |
| SNR | −65 − (−90) = 25 dB | script |
| Room 218 | −78 dBm → AP moved 4 m → −64 dBm; target −67 | page 7 |
| The night | 2:00 → 2:40 (40 minutes) | page 1 ("2:30", "3:30" and "9:30" in `open` are ours: "half past two", "three thirty", "mid-morning") |

Checks run: scratchpad l31/p1-nums.py (every figure in the SLA, signal and survey rows above).

## Story
One technician, one night, told twice. **Open:** 2 a.m., headquarters' second floor is dark after a storm, and the technician on call has never been in the building. "Drive over and start looking" costs them the night, and leaves four questions: *Which closet? What settings? Who replaces it? What
changed?* **The class** fills a binder, one page per topic, and each page is seen at work first: four documents find a loose cord in two minutes; the inventory finds one switch out of three sites; the address page stops a duplicate; the SLA turns "soon" into minutes and survives a fifty-minute month; the heat map finds a lead
wall. **Payoff:** the same night with the binder. Pages 1–3 answer question 1, the inventory and the address page answer question 3, two pages stay in the binder because tonight doesn't need them, and questions 2 and 4 are handed to Part 2. The floor is back at 2:40.
The technician is never named and never "you" until the last line ("that somebody is you"); Dana doesn't appear (the learner built IDF-2 in chapter 2.4, so the stranger has to be somebody else).

## Scenes
| # | id | Title | Beats | Words | Pages |
|---|---|---|---|---|---|
| 1 | open | The 2 a.m. call | 4 | 156 | 1 |
| 2 | title | Title | 1 | 30 | – |
| 3 | map | The chapter map | 2 | 96 | – |
| 4 | plan | Class plan | 3 | 117 | – |
| 5 | families | Four families of paperwork | 5 | 184 | 1 |
| 6 | diagrams | Physical and logical | 6 | 247 | 2 |
| 7 | closer | Rack diagrams and cable maps | 6 | 265 | 2 |
| 8 | trace | One fault, four documents | 6 | 238 | 2 |
| 9 | layers | The same network, three times | 8 | 406 | 3 |
| 10 | commands | Ask the switches | 5 | 214 | 3 |
| 11 | record | One line in the inventory | 5 | 264 | 4 |
| 12 | license | Licenses and support | 5 | 261 | 4 |
| 13 | flaw | Are we affected? | 4 | 161 | 4 |
| 14 | ipam | The address that looked free | 7 | 317 | 5 |
| 15 | ddi | When a spreadsheet isn't enough | 4 | 173 | 5 |
| 16 | sla | A promise with numbers in it | 7 | 301 | 6 |
| 17 | nines | What a percentage costs in minutes | 5 | 210 | 6 |
| 18 | links | Two lines, two providers | 4 | 180 | 6 |
| 19 | fifty | The fifty-minute month | 4 | 185 | 6 |
| 20 | agreements | The SLA's relatives | 4 | 184 | 6 |
| 21 | signal | Reading a signal in dBm | 6 | 283 | 7 |
| 22 | surveys | Before, after, and in use | 4 | 200 | 7 |
| 23 | heatmap | Room 218 | 5 | 243 | 7 |
| 24 | final | The same night, with the binder | 6 | 273 | 1–7 |
| 25 | next | The map, done | 2 | 62 | – |
| 26 | homework | Homework | 6 | 270 | – |

Every phone cell that says "same" uses the phone coordinates in the scene's Set or its "- Phone:" line.

### 1 · open — The 2 a.m. call (`night-open`, new; HqNight, Ticket, NightBoard)
Set from frame 1: **HqNight** at full size (desktop building x 60–840, y 92–424; phone y 100–492), night: `floor2` 0, both floors lit, clock chip "2:00", IDF-2's box drawn as one more closed door (`idf.o` 0: nobody
knows yet which closet matters; three plain closet doors on floor 2 at desktop x 402 / 432 / 462, phone 230 / 258 / 286), the MDF as a plain box without its name. "not to scale" in its corner.

b0 SAY: "It's two o'clock in the morning. A storm has knocked out the power at headquarters. The power comes back, but the second floor's network doesn't. No phones up there, no Wi-Fi, no computers. And the technician on call tonight has never been inside this building."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | 2 a.m. | the clock chip "2:00" pulses | (516, 46) |
| «storm» | a storm | a lightning flash over the roof (0.3 s; reduced motion: a bolt glyph), all rooms go dark | same |
| «back» | the power comes back | floor 1's lamps come on | same |
| «second» | not the second floor | floor 2 stays dark, the red dot at its closets (sfx buzz) | same |
| «phones» | no phones | a deskphone glyph with a red ✕ in room 1 of floor 2 | same |
| «Wi-Fi» | no Wi-Fi | a wifi glyph with ✕ in room 3 | same |
| «computers» | no computers | a PC with ✕ in room 5 | same |
| «technician» | the technician on call | a PersonGlyph at the street door (48, 400), phone in hand | (40, 470) |
| «never» | never been inside | a "?" over their head | same |

b1 SAY: "The first idea is the natural one: drive over, and start looking. So here they are at half past two, opening doors. Which closet feeds the second floor? Nobody wrote it down."
| cue | said | desktop | phone |
|---|---|---|---|
| «drive» | drive over | the person walks in through the door | same |
| «half» | half past two | the clock turns to "2:30" | same |
| «doors» | opening doors | the person climbs to floor 2; two of the three doors swing open: a mop, a coat | same |
| «Which» | which closet? | NightBoard card 1 "Which closet?" (36, 446) | card 1 (28, 512) |
| «Nobody» | nobody wrote it down | a "?" on each door, drawn whole | same |

b2 SAY: "Say they find the switch. What settings should it have? And if it's dead, who replaces it, and how fast? So they start changing things to see what helps. And by three thirty, they can't say what they've changed."
| cue | said | desktop | phone |
|---|---|---|---|
| «switch» | they find the switch | the third door opens: a switch, its lights off | same |
| «settings» | what settings? | card 2 "What settings?" (260, 446) | (274, 512) |
| «replaces» | who replaces it? | card 3 "Who replaces it?" (484, 446) | (28, 578) |
| «changing» | changing things | three wrench ticks on the switch, one after another | same |
| «three» | half past three | the clock "3:30" | same |
| «changed» | what they've changed | card 4 "What changed?" (708, 446), drawn whole | (274, 578), drawn whole |

b3 SAY: "With luck, it's fixed by mid-morning. Now take the same storm, the same building, and the same technician, but with the right paperwork. Forty minutes. The technician didn't get any smarter. Somebody just wrote things down, weeks before the storm."
| cue | said | desktop | phone |
|---|---|---|---|
| «mid-morning» | fixed by mid-morning, with luck | the clock runs to "9:30?" | same |
| «same» | the same storm | the clock snaps back to "2:00"; the doors close | same |
| «technician» | the same technician | the person is back at the street door | same |
| «paperwork» | with the right paperwork | a closed Binder drops into their hands (sfx pop) | same |
| «Forty» | 40 minutes | the clock runs 2:00 → "2:40"; floor 2 lights up (sfx chime) | same |
| «smarter» | not smarter | the four cards glow in turn | same |
| «wrote» | wrote things down | a pencil ticks across the binder, drawn whole | same |
- Motion: the flash, a dark floor, a person walking, doors, four question cards, the clock rewinding. Longest quiet ≤ 11 words.
- Phone: the building y 100–492; cards 2 × 2 at y 512 / 578; the clock top right.
### 2 · title — Title (`title-icons`)
visual: kicker 'Network+ · Chapter 3.1 · Part 1', title 'Knowing what you have', sub 'Organizational processes and procedures', icons ['folder', 'rack', 'printer', 'wifi', 'router'], pill { text: 'Part 1 of 2', cue: 'p1' }, `pLines` ['Knowing', 'what you have'].

b0 SAY: "Domain two was about building the network. Domain three is about running it, day after day, without surprises. This is chapter three point one, part one: knowing what you have."
| cue | said | desktop | phone |
|---|---|---|---|
| «building→icons» | building the network | the icons pop in, 0.35 s apart | same |
| «running→almost» | running it | the sub types | same |
| «one→p1» | part one | the pill "Part 1 of 2" | same |
- Motion: icons, the sub, the pill.
- Phone: the title on two lines, the pill under the sub.
### 3 · map — The chapter map (`part-map`)
visual: `CHAPTER_3_1_MAP`, current 0, previewCue 'preview', minutesCue 'mins', itemCues ['i1' … 'i6'], peekCues { peek2: 1 }, peekItemCues { 1: ['pk1' … 'pk5'] }, peekEndCue 'six1'.

b0 SAY: "Here's the map. This chapter is two classes. Today is everything you should know about a network before anything goes wrong. Next class is how you change it without breaking it: old equipment, updates, change management, and configurations. Then we choose the right document for the job."
| cue | said | desktop | phone |
|---|---|---|---|
| «map→here» | the map | "You are here" on Part 1 | Part 1's card open |
| «classes→mins» | two classes | "about N min" on both cards | same |
| «Today→preview» | today | Part 1's six items at 35% | y 220 + 34 n |
| «network→net0» | the whole network | the chapter title glows | same |
| «Next→peek2» | next class | Part 2's card rings | its card opens |
| «old→pk1» | old equipment | "End of life, end of support" | in the open card |
| «updates→pk2» | updates | "Software updates" | in the open card |
| «change#2→pk3» | change management | "Change management" | in the open card |
| «configurations→pk4» | configurations | "Configuration management" | in the open card |
| «choose→pk5» | choose the right one | "Which document, which process" | in the open card |

b1 SAY: "Today has six stops. Four kinds of diagram. Then the same network drawn layer by layer. The inventory: what you own, and who'll replace it. IP addresses, and who has which. Service-level agreements, where a promise turns into minutes. And wireless surveys, a map of something you can't see."
| cue | said | desktop | phone |
|---|---|---|---|
| «six→six1» | six stops | the peek ring settles | Part 1's card open again |
| «diagram→i1» | four kinds of diagram | item 1 lights | y 220 |
| «layer→i2» | layer by layer | item 2 | y 254 |
| «inventory→i3» | the inventory | item 3 | y 288 |
| «addresses→i4» | IP addresses | item 4 | y 322 |
| «Service-level→i5» | service-level agreements | item 5 | y 356 |
| «wireless→i6» | wireless surveys | item 6 | y 390 |
- Motion: two cards, eleven topics lighting on their words.
- Phone: Part 2's card opens while it is named, then Part 1's again.
### 4 · plan — Class plan (`class-plan` intro)
visual: rowCues ['today', 'p', 'l38', 'v2', 'p2', 'l39', 'l40', 'quiz'], previewRows, `labDesc: LAB_DESC_3_1`, `labLabel: LAB_LABEL_3_1`, lineCues { l38: { desc: 'd38', opens: 'o38' } }, the shared heights, rowPulse { layers1: 'l38', list1: 'l38', file1: 'l38', window2: 'l39', gold2: 'l40' }.

b0 SAY: "Here's how it works. This video is today's class. Your homework is pages one to seven, and then Lab thirty-eight, Draw It Three Ways."
| cue | said | desktop | phone |
|---|---|---|---|
| «video→today» | today's video | row 1 lights | same |
| «seven→p» | pages 1–7 | row 2 | same |
| «thirty-eight→l38» | Lab 38 | row 3, drawn whole | same |

b1 SAY: "You'll take our own headquarters, ask its switches what's really there, and draw it at three layers. Then you'll build its inventory and its address sheet. It opens the file you saved at the end of Lab thirty-seven, the one with the healthy closets."
| cue | said | desktop | phone |
|---|---|---|---|
| «headquarters→d38» | our headquarters | the row's "Draw headquarters, 3 layers" types | same |
| «three→layers1» | three layers | the row pulses | same |
| «inventory→list1» | inventory + addresses | the row pulses | same |
| «file→file1» | the file you saved | the row pulses | same |
| «thirty-seven→o38» | Lab 37's file | "opens brightwater-2-4-healthy.pkt" types | same |

b2 SAY: "Then next class, part two, with its pages and two more labs. In Lab thirty-nine, you make a change the careful way, inside a maintenance window. Lab forty compares our switches with a golden standard, and retires an old one. And then the chapter quiz, which covers both parts."
| cue | said | desktop | phone |
|---|---|---|---|
| «two→v2» | video part 2 | row 4 | same |
| «pages→p2» | its pages | row 5 | same |
| «thirty-nine→l39» | Lab 39 | row 6 | same |
| «window→window2» | a maintenance window | row 6 pulses | same |
| «forty→l40» | Lab 40 | row 7 | same |
| «golden→gold2» | a golden standard | row 7 pulses | same |
| «quiz→quiz» | the quiz, both parts | row 8 | same |
- Motion: eight rows on their words.
- Phone: rows as in 2.4 Part 1.
### 5 · families — Four families of paperwork (`paper-families`, new; NightBoard, Binder)
Set from frame 1: one switch, IDF2SW, large in the centre of the frame (desktop (480, 232), s 1.5; phone (270, 210), s 1.3) with its name; four empty dashed quarter cards around it. Desktop cards 300 × 116 at (40, 90), (620, 90), (40, 258),
(620, 258); phone a 2 × 2 grid under the switch, 238 × 116 at x 28 / 274, y 270 / 400. Each card = a title (20 / 800) + one picture + one short line.

b0 SAY: "The objective sorts all this paperwork into four families. Take one switch, our second-floor switch, IDF2SW. Each family answers a different question about it."
| cue | said | desktop | phone |
|---|---|---|---|
| «four» | four families | the four dashed cards pulse in turn | same |
| «switch» | one switch | the switch glows | same |
| «IDF2SW» | IDF2SW | its name types under it | (270, 256) |
| «question» | a different question | a "?" pops in each card, drawn whole | same |

b1 SAY: "Documentation answers: what do we have? Where it is, what it's plugged into, and who supports it. Life-cycle management answers: how long will it last? Equipment gets old, the vendor stops fixing it, and you want to plan for that day before it comes."
| cue | said | desktop | phone |
|---|---|---|---|
| «Documentation» | documentation | card 1's title "Documentation"; picture: a page with the switch on it | (28, 270) |
| «have» | what do we have? | line "what do we have?" | same |
| «Life-cycle» | life-cycle management | card 2 "Life cycle"; picture: a line from a new box to a worn one | (274, 270) |
| «last» | how long will it last? | line "how long will it last?" | same |
| «stops» | the vendor stops fixing it | an amber mark near the end of the line | same |
| «plan» | plan for that day | a calendar pops before the mark | same |

b2 SAY: "Change management answers: how does it change? Somebody asks, somebody approves, and somebody writes down what was done. And configuration management answers: what are its settings now, and what should they be?"
| cue | said | desktop | phone |
|---|---|---|---|
| «Change» | change management | card 3 "Change"; picture: a ticket | (28, 400) |
| «asks» | asks, approves, writes | three dots on the ticket fill: ask, approve, write (0.9 s apart) | same |
| «configuration» | configuration management | card 4 "Configuration"; picture: two settings cards side by side | (274, 400) |
| «now» | settings now | the left card glows: "now" | same |
| «should» | should be | the right one glows: "should be", drawn whole | same |

b3 SAY: "Now put the four questions from the storm next to them. Which closet, and who replaces it? That's documentation, and that's today. What settings, and what did I change? Those belong to the other families, and they're next class."
| cue | said | desktop | phone |
|---|---|---|---|
| «storm» | the storm's questions | NightBoard's four cards rise into the lower lane | 2 × 2 at y 530 / 592 (52 tall) |
| «next» | next class | cards 2 and 4 get a "next class" tag | same |
| «closet» | which closet? | card 1 glows and a line runs to "Documentation" | same (no line: both glow) |
| «replaces» | who replaces it? | card 3 glows, a line to "Documentation" | same |
| «today» | today | "Documentation" gets a "today" pill | same |
| «settings» | what settings? | card 2 glows, a line to "Configuration" | same |
| «change» | what did I change? | card 4 glows, a line to "Change" | same |
| «other→other3» | the other families | cards 2, 3 and 4 glow | same |

b4 SAY: "One more thing about the exam. Most of these questions give you a situation and ask which document or process fits. So for every page we add to the binder today, ask two things. What question does it answer? And what does it leave out?"
| cue | said | desktop | phone |
|---|---|---|---|
| «exam» | about the exam | the cards, board and switch go to 0; the open, empty **Binder** rises (480, 270) | (270, 300) |
| «questions→qs4» | most questions | three small question cards fan out over the binder | above the binder |
| «fits» | which one fits? | six page tabs draw on the binder, all dashed | same |
| «binder» | pages in the binder | BinderTracker "6 pages" draws in the top lane | dots in the lane |
| «answer» | what does it answer? | line "1 · What question does it answer?" (480, 440) | (270, 540) |
| «leave» | what does it leave out? | line "2 · What does it leave out?" (480, 478), drawn whole | (270, 574), drawn whole |
- Motion: four cards with moving pictures, lines from the storm's questions, a binder with six empty tabs. Longest quiet ≤ 12 words.
- Phone: the switch on top, the 2 × 2 cards y 270–516, the board y 530–644; then the binder and two lines.
### 6 · diagrams — Physical and logical (`two-diagrams`, new; HqNight by day, SmallNet hulls, the tracker)
Set from frame 1: the **physical** picture: HqNight by day (clock off), desktop scaled into x 40–480, y 100–420 (a half-size cut-away drawn by the scene from `buildingGeo` at 0.55: rooms, IDF-2, MDF, backbone); phone y 90–300. Three PCs: Floor2PC
in a second-floor room, StaffPC2 and ExamPC2 side by side on the first floor. The right half (desktop x 500–920) / the lower half (phone y 330–560) is an empty page. The tracker teaches slot 1.

b0 SAY: "First, diagrams. Here's a piece of headquarters: two floors, two switches, and three computers. No single drawing can answer every question about it, so networks get drawn several ways, each for a different job."
| cue | said | desktop | phone |
|---|---|---|---|
| «floors» | two floors | floor 2, then floor 1 glow | same |
| «switches» | two switches | IDF2SW in IDF-2 and CoreSW in the MDF pop with names | same |
| «three» | three computers | Floor2PC, StaffPC2, ExamPC2 pop with names | same |
| «drawing→one0» | no single drawing | a "?" beside the building | same |
| «several» | drawn several ways | the empty page on the right pulses; a second page peeks behind it | lower page |

b1 SAY: "A physical diagram shows where things really are, and how they're connected: the building, the floor, the room, the closet, the cable, and the port at each end. You'd use it to find a device, to plan a cable run, or to show a contractor where to drill."
| cue | said | desktop | phone |
|---|---|---|---|
| «physical» | a physical diagram | the page title "physical diagram" over the building (260, 84) | (270, 82) |
| «building» | the building | its outline glows | same |
| «room» | the room | Floor2PC's room glows | same |
| «closet» | the closet | IDF-2 glows | same |
| «cable» | the cable | the run from the room to IDF-2 draws, then the backbone | same |
| «port» | the port at each end | port pills "Fa0/1" and "Gi0/2" pop at the ends | same |
| «find» | find a device | a magnifier on IDF2SW | same |
| «contractor» | show a contractor | a ladder glyph by the wall, drawn whole | same |

b2 SAY: "A logical diagram shows how traffic flows, no matter where the boxes sit: subnets, VLANs, gateways, firewalls, VPN tunnels. You'd use it when something can't be reached, or when you're planning a new subnet."
| cue | said | desktop | phone |
|---|---|---|---|
| «logical» | a logical diagram | the right page's title "logical diagram" (710, 84) | (270, 328) |
| «traffic» | how traffic flows | CoreSW drops onto the page as a gateway circle (710, 150); a dot runs through it | (270, 370) |
| «subnets» | subnets, VLANs | two empty ovals frame: "VLAN 10" (610, 290), "VLAN 20" (820, 290) | (150, 470), (400, 470) |
| «tunnels→tun2» | VPN tunnels | a dashed line leaves the gateway to the page's edge | same |
| «reached» | can't be reached | a "?" on the line between two ovals | same |
| «planning» | planning a new subnet | a third oval appears dashed at the edge (710, 400), drawn whole | (270, 548) |

b3 SAY: "Watch where the computers go. Floor2PC is upstairs, in VLAN ten. StaffPC2 is downstairs, and it's in VLAN ten too. So on the logical diagram, they sit together. ExamPC2 is on the same floor as StaffPC2, but it's in VLAN twenty, so it sits apart. The logical diagram doesn't care about the stairs."
| cue | said | desktop | phone |
|---|---|---|---|
| «Floor2PC» | Floor2PC upstairs | a copy lifts off the building and flies into the VLAN 10 oval (590, 300) | (110, 480) |
| «StaffPC2» | StaffPC2 downstairs | its copy flies into the same oval (640, 300) | (190, 480) |
| «ten#2→ten3» | VLAN 10 too | both PCs' "VLAN 10" tags show in the building | same |
| «together» | they sit together | the VLAN 10 oval glows | same |
| «ExamPC2» | ExamPC2, same floor | its copy lifts off, beside StaffPC2's | same |
| «twenty» | VLAN 20 | it lands in the VLAN 20 oval (820, 300) | (400, 480) |
| «apart» | it sits apart | the gap between the ovals pulses | same |
| «stairs» | no stairs here | the building's staircase line blinks, drawn whole | same |

b4 SAY: "And each one goes out of date for a different reason. Move a switch, or run a new cable, and the physical diagram is wrong. Change an address, a VLAN, or a route, and it's the logical one. So after any change, ask yourself: which drawing just stopped being true?"
| cue | said | desktop | phone |
|---|---|---|---|
| «Move» | move a switch | IDF2SW slides to another room on the left picture | same |
| «physical» | the physical one is wrong | its title gets an amber "out of date" tag | same |
| «Change» | change a VLAN | ExamPC2's copy hops into the VLAN 10 oval on the right | same |
| «logical» | the logical one | its title gets the amber tag; the left one's is gone | same |
| «which» | which drawing? | both titles pulse in turn | same |

b5 (exam pin) SAY: "On the exam: where is it, and what is it plugged into? That's a physical diagram. How does traffic get from here to there? That's a logical one."
- pin `{ type: 'exam', at: 'bottom' }`
| cue | said | desktop | phone |
|---|---|---|---|
| «physical» | physical | the left page glows | same |
| «logical» | logical | the right page glows, drawn whole | same |
- Motion: three PCs copied from the building onto the logical page, drawings going stale. Longest quiet ≤ 12 words.
- Phone: the building y 90–300, the logical page y 330–560, one above the other.
### 7 · closer — Rack diagrams and cable maps (`rack-cable`, new; RackElevation, DocSheet, WallJack)
Set from frame 1: IDF-2's rack as 2.4 drew it: **RackElevation** cabinet, 12U, desktop x 90, w 300, y1 440, u 27; phone x 62, w 264, y1 560, u 37; gear at 35% (U7 patch panel 2A, U6 cable manager, U5 IDF2SW, U4 cable manager, U3 fiber panel, U1–2 UPS). Desktop's right half
empty; phone's right strip x 340–516.

b0 SAY: "Now go inside the closet, and you need two more. You've met the first one, in chapter two point four: a rack diagram, also called a rack elevation. It's a drawing of the rack from the front, and often from the back too, with each device in its exact U position."
| cue | said | desktop | phone |
|---|---|---|---|
| «closet» | inside the closet | the cabinet's outline draws | same |
| «two→two0» | two more | two blank pages beside the cabinet | over the right strip |
| «first→first0» | the first one | the first page glows | same |
| «rack» | a rack diagram | title "rack diagram" (640, 110) | (270, 84) |
| «elevation» | rack elevation | " = rack elevation" types | same line |
| «front» | from the front | the gear comes to 100% from the bottom up | same |
| «back» | from the back too | a second cabinet outline peeks out behind the first for 1.2 s | same |
| «position» | exact U position | the U numbers climb the rail, drawn whole | same |

b1 SAY: "Here's the one for IDF-2. The patch panel, at U seven. Our switch, IDF2SW, at U five. The fiber panel at three, and the battery backup at the bottom. So you can plan: is there space for one more switch? Is there enough power, and room for the air?"
| cue | said | desktop | phone |
|---|---|---|---|
| «patch» | the patch panel, U7 | U7 glows, name "patch panel 2A" | name inside the bar |
| «five» | IDF2SW, U5 | U5 glows, "IDF2SW" | same |
| «fiber» | the fiber panel, U3 | U3 glows | same |
| «battery» | the UPS at the bottom | U1–2 glow | same |
| «space» | space for one more? | a dashed switch slides into U9 | same |
| «power» | enough power? | a power glyph beside it (430, 200) | (430, 250) |
| «air» | room for the air | chevrons pass across the rack, drawn whole | same |

b2 SAY: "And you can talk to somebody who's standing there. You're at home, they're in the closet, and you both have the same drawing. You say: the switch at U five. And their hand goes to the right box."
| cue | said | desktop | phone |
|---|---|---|---|
| «talk» | talk to somebody | a person at a desk (700, 200) and a person by the rack (430, 380) | (430, 180), (430, 470) |
| «home→home2» | you're at home | the person at the desk glows | same |
| «same» | the same drawing | a small copy of the rack appears by the desk | same |
| «five» | "the switch at U5" | a speech bubble "U5" (790, 160) | (430, 130) |
| «hand» | their hand | a hand glyph reaches U5, which glows (sfx tick) | same |

b3 SAY: "The second one is the cable map. For each cable, it records the label, what's at both ends, the type and category, the length, and the test results. And here's what surprises people: a cable map is often not a map at all. It's a table."
| cue | said | desktop | phone |
|---|---|---|---|
| «cable» | the cable map | the rack slides left and dims to a slice (U5–U7); a drawn cable runs from the panel to a wall jack (560, 200) | the slice y 100–210, the jack (420, 160) |
| «label» | the label | a tag "2A-01" clips on | same |
| «ends» | both ends | both ends glow | same |
| «type» | type, length, tests | three small tags pop along the cable: "Cat 6", "38 m", "tested ✓" (0.6 s apart) | same, stacked under it |
| «length→len3» | the length | the tag "38 m" (its own word) | same |
| «surprises→sur3» | what surprises people | the cable straightens into one flat line | same |
| «map#2→map3» | not a map | the wall jack and panel shrink to two dots | same |
| «table» | it's a table | the tags fold down into an empty DocSheet "Cable map" (420, 270)–(920, 430), drawn whole | sheet y 250–560, drawn whole |

b4 SAY: "So let's read one row. Room two-fourteen, jack one. That's panel two A, port one. It's patched to IDF2SW, port F A zero slash one. Cat 6, thirty-eight meters. And it passed certification: a cable tester confirmed that it meets the standard for its category."
| cue | said | desktop | phone |
|---|---|---|---|
| «two-fourteen» | room 214, jack 1 | row 1 "jack · 214, jack 1" types; the wall jack glows | same |
| «panel» | panel 2A, port 1 | row 2 "panel · 2A-01"; the panel's port glows | same |
| «patched» | IDF2SW Fa0/1 | row 3 "switch · IDF2SW Fa0/1"; the cord to the switch draws | same |
| «Cat» | Cat 6, 38 m | row 4 "cable · Cat 6 · 38 m" | same |
| «certification» | passed certification | row 5 "test · passed" with a ✓ | same |
| «tester» | a cable tester confirmed it | a tester glyph runs along the cable | same |
| «standard→std4» | meets the standard | the ✓ on the row glows, drawn whole | same, drawn whole |

b5 SAY: "Think about what that row does. Somebody calls and says: the jack in room two-fourteen is dead. That's all they know. One row later, it's a port on a switch that you can go and touch."
| cue | said | desktop | phone |
|---|---|---|---|
| «row» | one row later | a light runs down the five rows | same |
| «calls» | somebody calls | a speech bubble at the jack: "it's dead" | same |
| «dead» | dead | the jack's light goes out | same |
| «port» | a port on a switch | Fa0/1 lights on the switch slice | same |
| «touch» | go and touch it | a hand glyph on it, drawn whole | same |
- Motion: gear from the bottom up, a hand guided by a voice, a cable folding into a table row by row. Longest quiet ≤ 12 words.
- Phone: rack x 62–326 with the right strip for people; then the slice on top and the sheet y 250–560, five rows of 50.
### 8 · trace — One fault, four documents (`four-docs`, new; DocSheet minis, HqNight, RackElevation slice, the tracker)
Set from frame 1: a row of four closed document cards (DocIcon + name), desktop 200 × 74 at x 40 + 224 n, y 80: "logical", "cable map", "physical", "rack"; phone 4 × 116 wide at x 26 + 124 n, y 80–150, icon over name. Below: the stage (desktop y 176–500, phone y 176–560) shows a PC in
"room 214" and a server "records", with a broken line between them.

b0 SAY: "Now watch all four work together. It's an ordinary day, and a vet calls: the PC in room two-fourteen can't reach the records server. Four documents, four questions, and one fault to find."
| cue | said | desktop | phone |
|---|---|---|---|
| «four» | all four | the four cards glow in turn | same |
| «vet» | a vet calls | a speech bubble at the PC (sfx buzz) | same |
| «records» | can't reach the records server | the line between them gets a red ✕ | same |
| «questions» | four questions | a "?" on each card | same |

b1 SAY: "First, the logical diagram: how should this traffic flow? The PC is in VLAN ten, on ten dot sixty-one dot ten dot zero, slash twenty-four. And the records server is in VLAN ten as well. Same subnet, so nothing has to be routed. That means we can leave the gateway and the routing alone, and go looking for the cable."
| cue | said | desktop | phone |
|---|---|---|---|
| «logical» | the logical diagram | card 1 opens onto the stage: one oval "VLAN 10" | same |
| «ten» | VLAN 10 | the PC slides into it | same |
| «twenty-four» | 10.61.10.0/24 | the oval's label "10.61.10.0/24" types | same |
| «server» | the server too | the server slides into the same oval | same |
| «Same→same1» | the same subnet | the oval glows round both | same |
| «routed» | nothing is routed | CoreSW's gateway circle outside the oval greys with a neutral ✕ | same |
| «routing→rt1» | leave the routing alone | the greyed gateway steps back | same |
| «cable» | look for the cable | card 1 gets a ✓ and "same VLAN"; an arrow to card 2, drawn whole | same |

b2 SAY: "Second, the cable map: which port is this PC on? Room two-fourteen, jack one, is panel two A, port one. And that goes to IDF2SW, F A zero slash one."
| cue | said | desktop | phone |
|---|---|---|---|
| «cable» | the cable map | card 2 opens: one long row | the row on two lines |
| «jack» | jack 1 | "214, jack 1" lights, then → | same |
| «panel» | 2A-01 | "2A-01" lights, then → | same |
| «IDF2SW» | IDF2SW Fa0/1 | "IDF2SW Fa0/1" lights; card 2 ✓ | same |

b3 SAY: "Third, the physical diagram: where is that switch? It's in IDF-2, the storeroom in the middle of the second floor. And fourth, the rack diagram: which box is it? U five, below the patch panel."
| cue | said | desktop | phone |
|---|---|---|---|
| «physical» | the physical diagram | card 3 opens: a small floor plan of floor 2 | same |
| «IDF-2» | IDF-2 | the storeroom in the middle glows; a dotted path walks to it | same |
| «second» | the second floor | the floor's tag "floor 2" pulses; card 3 ✓ | same |
| «rack» | the rack diagram | the storeroom opens into the rack slice U3–U8 | same |
| «five» | U5 | U5 glows; card 4 ✓ | same |
| «patch» | below the patch panel | U7 glows, drawn whole | same |

b4 SAY: "You open the cabinet, and there it is: on panel two A, the patch cord for port one is hanging loose. You push it back in, and the link light comes on. Two minutes. You didn't search. You followed the paper."
| cue | said | desktop | phone |
|---|---|---|---|
| «cabinet» | open the cabinet | the slice zooms in on the panel's first ports | same |
| «panel→panel4» | on panel 2A | the panel glows | same |
| «port→port4» | the cord for port 1 | the number 1 on the panel glows | same |
| «loose» | hanging loose | port 1's cord hangs, amber | same |
| «push» | push it back in | the cord goes in (sfx click) | same |
| «light» | the light comes on | the link light turns on; the line at the top left heals | same |
| «minutes» | two minutes | a stopwatch "2 min" (sfx chime) | same |
| «followed» | you followed the paper | the four ✓ glow in order, drawn whole | same |

b5 SAY: "And remember the order, because each document handed you to the next one. How should it flow? Which port? Which room? Which box? On the exam, when a question describes a job, find which of those four it's asking."
| cue | said | desktop | phone |
|---|---|---|---|
| «handed→hand5» | handed you to the next | an arrow runs along the four cards | same |
| «flow» | how should it flow? | card 1's line becomes "how it flows" | under its icon |
| «port» | which port? | card 2 "which port" | same |
| «room» | which room? | card 3 "which room" | same |
| «box» | which box? | card 4 "which box"; tracker slot 1 fills "Four diagrams" | same; the pill in the lane |
| «job» | a job in a question | the four cards glow together | same |
- Motion: one open question passed along four cards, a walk through the floor, a cord going in. Longest quiet ≤ 12 words.
- Phone: the four icon cards y 80–150 stay; one document at a time on the stage y 176–560.
### 9 · layers — The same network, three times (`layer-three-views`, new; SmallNet, the tracker)
Set from frame 1: **SmallNet** bare (five devices with names, gray links, no labels): desktop y 180–420; phone y 160–440. Three page tabs along the top: "layer 1", "layer 2", "layer 3" (desktop x 60 / 200 / 340, y 100; phone x 90 / 270 / 450, y 96), all dashed. A strip for "leaves out" (desktop y 470, phone y
560). The tracker teaches slot 2.

b0 SAY: "The objective also splits diagrams a second way: by layer. Here's one small piece of our network: two switches and three computers. We'll draw it three times, once for layer one, once for layer two, and once for layer three. Watch what shows up on each page, and watch what disappears."
| cue | said | desktop | phone |
|---|---|---|---|
| «layer» | by layer | the three tabs pulse in turn, 0.4 s apart | same |
| «switches» | two switches | CoreSW and IDF2SW glow | same |
| «computers» | three computers | the three PCs glow | same |
| «three#2» | three times | two more pages peek out behind the drawing | same |
| «one#2→one0» | layer 1 | tab 1 glows | same |
| «two#2→two0» | layer 2 | tab 2 glows | same |
| «three#3→three0» | layer 3 | tab 3 glows | same |
| «page→page0» | each page | the pages behind lift a little | same |
| «disappears» | what disappears | the "leaves out:" label types in the strip, drawn whole | same |

b1 SAY: "Layer one is the hardware: the devices, the ports they use, the kind of cable, and the speed. Floor2PC goes to F A zero slash one, on Cat 6. And between the two switches there's fiber, at one gigabit, gig zero slash two to gig zero slash one."
| cue | said | desktop | phone |
|---|---|---|---|
| «Layer» | layer 1 | tab 1 fills | same |
| «ports» | the ports | port pills pop at every link end; the uplink's sit on the line at (405, 217) and (605, 217) | (222, 192), (336, 192) |
| «cable» | the kind of cable | the PCs' links read "Cat 6" on their midpoints | on Floor2PC's link only |
| «speed» | the speed | "100 Mbps" types beside them | same |
| «Floor2PC» | Floor2PC on Fa0/1 | its link and "Fa0/1" glow | same |
| «Cat→cat1» | Cat 6 | the "Cat 6" on that link glows | same |
| «fiber» | fiber between switches | the uplink doubles: "fiber · 1 Gbps" (505, 178) | (280, 150) |
| «gig» | Gi0/2 to Gi0/1 | the two uplink port pills glow, drawn whole | same |

b2 SAY: "What does it leave out? VLANs, and IP addresses. So layer one can tell you a cable is missing, or a link is running slow. But two computers with perfect cables may still be unable to talk, and this page won't show you why."
| cue | said | desktop | phone |
|---|---|---|---|
| «leave» | what does it leave out? | the strip's label glows | same |
| «VLANs» | VLANs | "VLANs" struck through types in the strip | same |
| «addresses» | IP addresses | "IP addresses" struck through | same |
| «missing» | a cable missing | StaffPC2's link blinks out and back | same |
| «slow» | a link running slow | the uplink's speed pill turns amber for 1 s | same |
| «perfect» | perfect cables, no talk | a dot from StaffPC2 to ExamPC2 stops with a "?" | same |
| «page→page2» | this page won't show you | the "?" grows; the strip glows | same |

b3 SAY: "Layer two. The same boxes, but now each port has a VLAN. StaffPC2 is in VLAN ten, and ExamPC2 in VLAN twenty. Upstairs, Floor2PC is in ten, with VLAN fifty for the phone on the same jack. And the line between the switches is a trunk, carrying ten, twenty, and fifty. Port channels go on this page too, and spanning tree's root and blocked ports."
| cue | said | desktop | phone |
|---|---|---|---|
| «Layer» | layer 2 | tab 2 fills; the layer 1 labels fade | same |
| «boxes» | the same boxes | the devices glow once, unmoved | same |
| «StaffPC2» | StaffPC2, VLAN 10 | pill "VLAN 10" at its port | same |
| «ExamPC2» | ExamPC2, VLAN 20 | pill "VLAN 20" | same |
| «Floor2PC» | Floor2PC, VLAN 10 | pill "VLAN 10" | same |
| «fifty» | voice VLAN 50 | " + 50" types, a small phone beside the PC | same |
| «line→line3» | the line between them | the uplink glows | same |
| «trunk» | a trunk | the uplink reads "trunk" (505, 178) | (280, 150) |
| «carrying» | carrying 10, 20, 50 | three chips "10 · 20 · 50" under it (505, 238) | same |
| «channels» | port channels | a ghost second link beside the uplink, 1.2 s | same |
| «root» | STP root and blocked | "ROOT ?" at CoreSW, a small block mark on the ghost link, drawn whole | same |

b4 SAY: "Layer three, and the picture comes apart. The boxes are now subnets. Ten dot sixty-one dot ten holds StaffPC2 and Floor2PC. Ten dot sixty-one dot twenty holds ExamPC2. And CoreSW stands between them, because it owns the gateway address in each one. Ports and cables? Gone. That's what this page leaves out."
| cue | said | desktop | phone |
|---|---|---|---|
| «Layer» | layer 3 | tab 3 fills; the VLAN labels and links fade | same |
| «subnets» | subnets | two hull ovals begin to draw | same |
| «holds» | 10.61.10.0/24 | the first hull closes round StaffPC2 and Floor2PC, "10.61.10.0/24" | same |
| «twenty» | 10.61.20.0/24 | the second closes round ExamPC2, "10.61.20.0/24" | same |
| «CoreSW» | CoreSW between them | CoreSW moves between the hulls with a layer 3 badge | same |
| «gateway» | the gateway in each | "10.61.10.1" and "10.61.20.1" at its two sides | same |
| «cables» | ports and cables gone | the strip: "switch ports, cables" struck through | same |
| «leaves→out4» | what it leaves out | the strip glows, drawn whole | same |

b5 (predict) SAY: "Now look again, because a box is missing. IDF2SW was on the first two pages. It's still plugged in, and it's still working. So why isn't it on the layer three diagram? Take a second."
| cue | said | desktop | phone |
|---|---|---|---|
| «missing» | a box is missing | an empty dashed place where IDF2SW stood pulses | same |
| «first» | on the first two pages | tabs 1 and 2 glow, a ghost IDF2SW shows for 1 s | same |
| «working» | still working | its link light blinks in the ghost | same |
| «why» | why isn't it here? | "?" in the dashed place | same |
| «diagram→dia5» | the layer 3 diagram | tab 3 glows, drawn whole | same |
- predict `{ id: 'missing-switch', q: 'IDF2SW is working. Why isn\'t it on the layer 3 diagram?', options: ['It has no IP address', 'It doesn\'t route between subnets', 'It\'s on a different floor'], answer: 1, reveal: 'Layer 3 shows how packets get from one subnet to another. IDF2SW only moves frames inside a VLAN.' }`

b6 SAY: "Because it doesn't route. Layer three shows how packets get from one subnet to another, and that's CoreSW's job. IDF2SW only moves frames along, inside a VLAN. It does have an address, so we can manage it, but that makes it one more host in the ten subnet. If you asked yourself what the box does, you're reading these the right way."
| cue | said | desktop | phone |
|---|---|---|---|
| «route» | it doesn't route | the "?" becomes "doesn't route" | same |
| «packets» | subnet to subnet | a dot goes from one hull through CoreSW to the other | same |
| «CoreSW's→core6» | CoreSW's job | CoreSW glows | same |
| «frames» | frames inside a VLAN | a dot runs inside the first hull only | same |
| «does» | what the box does | CoreSW's badge glows | same |
| «address» | it has an address | "10.61.10.3" pops as a small host dot in the first hull | same |
| «host» | one more host | the dot glows beside the two PCs | same |
| «ten→sub6» | the .10 subnet | the first hull glows | same |
| «yourself→your6» | ask yourself | the dashed place glows | same |
| «right» | the right way | sfx pop on the tabs, drawn whole | same |

b7 SAY: "And why not put it all on one big page? Watch. Every port, every VLAN, every subnet... and now nobody can read it. That's why we split them. There's a small tool on page three of the chapter that flips between these three views. Try it before the lab."
| cue | said | desktop | phone |
|---|---|---|---|
| «big» | one big page | the three layers' labels pile onto one drawing, overlapping on purpose (0.8 s, 45% each; marked `data-obj` "clutter" so the lint knows) | same |
| «VLAN→pile7» | every VLAN | the second layer of labels lands on the pile | same |
| «read» | nobody can read it | a neutral ✕ over the pile | same |
| «split» | we split them | the pile fans out into three small pages, side by side | stacked |
| «tool» | a tool on page 3 | a page card "page 3 · layer views" (480, 440) | (270, 540) |
| «flips» | flips the views | the three small pages light in turn | same |
- Motion: one network redressed three times, a box vanishing, a clutter pile fanning out. Longest quiet ≤ 12 words.
- Phone: SmallNet y 160–440, tabs on top, the "leaves out" strip y 560.
### 10 · commands — Ask the switches (`ask-switches`, new; a terminal card, SmallNet small)
Set from frame 1: SmallNet at 0.55 (desktop x 40–440, y 110–300; phone y 90–260) with every label missing; a terminal card "CoreSW#" (desktop [470, 96, 920, 300]; phone [28, 280, 512, 420]); three layer lanes below (desktop y 340 / 390 / 440, phone y 450 / 510 / 570), each "layer N" and empty.

b0 SAY: "So where does all this come from? Nobody remembers every port, and nobody has to. The switches know. You ask them, and you write down the answers. And each layer has its own commands."
| cue | said | desktop | phone |
|---|---|---|---|
| «remembers» | nobody remembers | a person with a "?" beside the bare drawing | same |
| «switches» | the switches know | CoreSW glows; the terminal's cursor blinks | same |
| «write» | write down the answers | a pencil glyph by the drawing | same |
| «commands» | its own commands | the three lanes' labels light in turn, drawn whole | same |

b1 SAY: "For layer one: show CDP neighbors. It lists the Cisco devices on the other end of your cables, and which port they're on. For other vendors there's show LLDP neighbors. Add show interfaces status, for the speed of each port. CDP and LLDP are layer two protocols, by the way. It's what they reveal that belongs on layer one."
| cue | said | desktop | phone |
|---|---|---|---|
| «CDP» | show cdp neighbors | it types in the terminal and in lane 1 | same |
| «lists» | devices on your cables | output "IDF2SW · Gig 0/2 · Gig 0/1"; the uplink's labels fill on the drawing | same |
| «cables→cab1» | your cables | the uplink glows | same |
| «port→port1» | which port they're on | the port pills "Gi0/2" and "Gi0/1" glow | same |
| «LLDP» | show lldp neighbors | " · show lldp neighbors" types in lane 1 | second line of the lane |
| «status» | show interfaces status | it types; output "Fa0/1 connected a-100" | same |
| «speed» | the speed | "100 Mbps" lands on the drawing | same |
| «protocols→prot1» | layer 2 protocols | a small "layer 2" tag on both commands | same |
| «reveal» | what they reveal | the labels on the drawing glow | same |

b2 SAY: "For layer two, show VLAN brief and show interfaces trunk. Those two give you nearly everything on that page. And for layer three, show IP interface brief, and show IP route. In your lab, you'll run each of these on our own switches, and draw from what comes back."
| cue | said | desktop | phone |
|---|---|---|---|
| «VLAN» | show vlan brief | types in the terminal and lane 2; "VLAN 10", "VLAN 20" land on the drawing | same |
| «trunk» | show interfaces trunk | types; "10 · 20 · 50" lands on the uplink | same |
| «page→page2» | that page | the layer 2 lane glows | same |
| «interface» | show ip interface brief | types in lane 3; ".10.1" and ".20.1" land at CoreSW | same |
| «route» | show ip route | types; two "C" lines | same |
| «lab» | in your lab | LabStrip "Lab 38 · you run these" (desktop y 452–516, over lane 3's place: the lanes leave) | y 576–646 |
| «draw→draw2» | draw from what comes back | a pencil runs over the drawing, drawn whole | same |

b3 SAY: "There are also discovery tools that ask every device for you, and draw a first version. They save hours. But somebody still has to check the drawing, and add what a tool can't see. A switch knows its port. It doesn't know which room the cable goes to."
| cue | said | desktop | phone |
|---|---|---|---|
| «discovery» | discovery tools | a gear glyph sweeps over the drawing, all labels fill at once | same |
| «first→first3» | a first version | the drawing gets a "draft" tag | same |
| «hours→hrs3» | they save hours | a clock spins once | same |
| «check» | check the drawing | an eye glyph moves along it | same |
| «see» | what a tool can't see | one label stays "?" at Floor2PC's far end | same |
| «room» | which room? | a person writes "room 214" over it | same |

b4 (exam pin) SAY: "On the exam: cable types, ports, and speeds are layer one. VLANs and trunks are layer two. Subnets, gateways, and routes are layer three."
- pin `{ type: 'exam', at: 'bottom' }`
| cue | said | desktop | phone |
|---|---|---|---|
| «one» | layer 1 | the cable labels glow | same |
| «two» | layer 2 | the VLAN labels glow | same |
| «Subnets» | layer 3 | the gateway addresses glow; tracker slot 2 fills | same |
- Motion: commands typed, their answers landing on a bare drawing. Longest quiet ≤ 12 words.
- Phone: drawing on top, terminal in the middle, lanes below; the lanes leave for the lab strip.
### 11 · record — One line in the inventory (`asset-record`, new; DocSheet, RackArt)
Set from frame 1: IDF2SW itself, large, on the left (desktop centre (170, 220), RackArt `switch` 220 wide; phone (270, 130), 300 wide). On the right an empty **DocSheet** "Asset inventory" (desktop [350, 90, 910, 440]; phone [28, 200, 512, 560], focus on). The tracker teaches slot 3.

b0 SAY: "The diagrams tell you where a device is, and what it's plugged into. They don't tell you who made it, who owns it, or who'll send you a new one. That's the asset inventory: a list of everything the organization owns that matters to the network, with the facts about each thing."
| cue | said | desktop | phone |
|---|---|---|---|
| «where» | where it is | a small diagram page beside the switch glows | same |
| «plugged» | what it's plugged into | its cable line glows | same |
| «made» | who made it? | "?" pops over the switch's logo plate | same |
| «new» | who sends a new one? | a dashed empty box "new?" beside it | same |
| «inventory» | the asset inventory | the sheet's title "Asset inventory" types; the diagram page leaves | same |
| «everything» | everything it owns | a stack of blank sheets fans out behind the page | same |
| «network→net0» | what matters | the sheets settle into one page | same |

b1 SAY: "Here's one page of it, for our second-floor switch. First, the hardware. The make and model: a Cisco twenty-nine sixty. The serial number. The asset tag, which is our own numbered label on the box. Where it is, down to the rack position. Who owns it, and when we bought it."
| cue | said | desktop | phone |
|---|---|---|---|
| «page→page1» | one page of it | the sheet glows | same |
| «hardware» | hardware | a section tab "hardware" on the sheet | same |
| «model» | make and model | row "model · Cisco 2960"; the faceplate glows | row 1 in focus |
| «serial» | the serial number | row "serial · ▮▮▮▮▮▮"; a small plate on the switch glows | row 2 |
| «tag» | the asset tag | row "asset tag · ▮▮▮▮"; a sticker lands on the switch (sfx tick) | row 3 |
| «label→label1» | our own label | the sticker glows | same |
| «position» | where it is | row "place · HQ, IDF-2, U5" | row 4 |
| «owns» | the owner | row "owner · IT" | row 5 |
| «bought» | when we bought it | row "bought · ▮▮▮▮", drawn whole | row 6, drawn whole |

b2 SAY: "Then the software: its name, its version, and where it's installed. That one's going to save us a whole morning, in a minute. Then the licenses, and the support contract. We'll take those two slowly, because they're the ones that cost money."
| cue | said | desktop | phone |
|---|---|---|---|
| «software» | software | section tab "software"; row "version · ▮▮▮▮" | in focus |
| «installed» | where it's installed | a list glyph beside it, two devices | same |
| «morning» | save a morning | the row glows | same |
| «licenses» | licenses | section tab "licenses", an empty row | same |
| «contract» | the support contract | section tab "support", an empty row | same |
| «money» | they cost money | a coin beside both tabs, drawn whole | same |

b3 SAY: "You'll also hear a longer name: configuration management database, or CMDB. It's an inventory that knows how things depend on each other. IDF2SW hangs off CoreSW, and the second floor's phones hang off IDF2SW. So if that switch fails, you can see who's going to call you. A small site can do well with a spreadsheet, as long as somebody keeps it up to date."
| cue | said | desktop | phone |
|---|---|---|---|
| «database» | a CMDB | the sheet shrinks to a chip "CMDB = inventory + relationships" (630, 110) | (270, 220) |
| «depend» | how things depend | three boxes link up: CoreSW → IDF2SW → phones (desktop y 220, x 420 / 620 / 820) | vertical, x 270, y 290 / 380 / 470 |
| «hangs» | hangs off CoreSW | the first line draws | same |
| «phones» | the phones | the second line draws | same |
| «fails» | if it fails | IDF2SW goes dark, the phones after it (amber: a what-if) | same |
| «call» | who will call | a speech bubble at the phones | same |
| «spreadsheet» | a spreadsheet | the boxes fold back into a small grid page | same |
| «date» | up to date | a pencil ticks the page, drawn whole | same |

b4 SAY: "And what doesn't belong here? How busy the switch is right now. That changes every second, and it's a job for monitoring, in chapter three point two. The full configuration doesn't belong here either. It's kept as a backup, and that's next class. The inventory is for facts that stay the same for months."
| cue | said | desktop | phone |
|---|---|---|---|
| «busy» | how busy it is | a wiggling meter tries to enter the sheet and stops with a neutral ✕ | same |
| «second→sec4» | every second | the meter wiggles faster | same |
| «monitoring» | monitoring | it flies to a chip "monitoring · chapter 3.2" | same |
| «configuration» | the configuration | a settings card tries, neutral ✕ | same |
| «backup» | kept as a backup | it flies to a chip "backup · next class" | same |
| «class→class4» | next class | that chip glows | same |
| «months» | facts that last | the sheet's rows glow, drawn whole | same |
- Motion: a switch being labeled as its record fills, dependencies falling, two things turned away. Longest quiet ≤ 12 words.
- Phone: the switch on top, the sheet with one row in focus; the dependency chain vertical.
### 12 · license — Licenses and support (`license-support`, new; DocSheet, Firewall, HqNight's clock)
Set from frame 1: the sheet's two empty sections as two half pages: "licenses" (desktop [40, 90, 470, 440]) and "support" (desktop [490, 90, 920, 440], at 35%); phone one page at a time [28, 90, 512, 560].

b0 SAY: "A license is your permission to use something. There are two kinds. A perpetual license, you buy once, and you keep it. Support for it usually still costs extra. A subscription, you have to renew, often every year. And if you don't, features can stop working."
| cue | said | desktop | phone |
|---|---|---|---|
| «permission» | permission to use | a key glyph beside the page | same |
| «perpetual» | perpetual | a line "perpetual" with one coin at its start, running on without end | y 180 |
| «buy→buy0» | you buy it once | the coin drops | same |
| «extra» | support costs extra | a small "+ support" under the line | same |
| «subscription» | subscription | a second line made of year blocks, a coin on each | y 300 |
| «renew» | renew it | the next block draws on its coin | same |
| «stop» | features can stop | the last block has no coin: it empties, amber, drawn whole | same |

b1 SAY: "They're counted in different ways too: per device, per user, or per feature. So the inventory answers a money question. Do we use more than we paid for? Then an audit will find it. Or do we pay for licenses nobody uses? Then we're wasting money every year."
| cue | said | desktop | phone |
|---|---|---|---|
| «device» | per device | a switch glyph | y 400, x 100 |
| «user» | per user | a person glyph | x 270 |
| «feature» | per feature | a gear glyph | x 440 |
| «more» | more than we paid for | a row of seats: more people than chairs, the extra ones amber | y 480 |
| «audit» | an audit finds it | a magnifier stops on them | same |
| «nobody» | licenses nobody uses | the row flips: more chairs than people, empty chairs hollow | same |
| «wasting» | wasting money | a coin falls from each empty chair, drawn whole | same |

b2 SAY: "Here's the one that bites quietly. The clinic's firewall learns about new attacks from a subscription. Say nobody renews it. The firewall doesn't stop. Traffic keeps passing, and everything looks fine. But it has stopped learning, so a new attack can walk straight through. The only early warning was a date, in the inventory."
| cue | said | desktop | phone |
|---|---|---|---|
| «firewall» | the firewall | both pages step back to 25%; the Firewall drawing stands in the middle (480, 250), traffic dots passing | (270, 280) |
| «learns» | learns new attacks | small signature cards drop into it, one after another | same |
| «renews» | nobody renews it | the cards stop; a calendar page reads "expired" (amber) | same |
| «passing» | traffic keeps passing | the dots go on | same |
| «fine→fine2» | everything looks fine | a ✓ over the traffic | same |
| «walk» | a new attack walks through | a striped dot passes too, amber | same |
| «date» | a date in the inventory | the "licenses" page comes back with one row "renew by ▮▮▮▮" glowing, drawn whole | same |

b3 SAY: "Now the support contract. It says how fast a broken device gets replaced. Next business day means what it says: call on a Friday morning, and the new switch arrives on Monday. Around the clock with four-hour replacement costs more, and the box is there in four hours, even at three in the morning."
| cue | said | desktop | phone |
|---|---|---|---|
| «support» | the support contract | the "support" page comes to 100% | takes the page |
| «business» | next business day | row "next business day"; a week strip Fri · Sat · Sun · Mon | y 200 |
| «Friday» | call on Friday morning | a phone on Fri | same |
| «Monday» | arrives on Monday | a truck rolls over the weekend to Mon (sfx tick) | same |
| «clock» | around the clock | row "24×7 · 4 hours"; a clock face | y 360 |
| «more» | costs more | two coins beside it | same |
| «three» | at 3 a.m. | the clock's hand runs 3:00 → 7:00, the box lands, drawn whole | same |

b4 SAY: "And when you call, the vendor will ask for two things: the serial number, and the contract. With those, they open an RMA, a return merchandise authorization. That means they've approved the return, and they ship you a new one. It's a short call, if the inventory is good. If it isn't, somebody's behind the rack with a flashlight."
| cue | said | desktop | phone |
|---|---|---|---|
| «vendor» | the vendor asks | a speech bubble with two blanks | y 460 |
| «serial» | the serial number | the serial's gray bars fly from the sheet into blank 1 | same |
| «contract» | the contract | the contract's into blank 2 | same |
| «RMA» | an RMA | a form "RMA" stamps "approved" | same |
| «approved→appr4» | they've approved it | the stamp glows | same |
| «ship» | they ship a new one | the old switch goes left, a new one comes in from the right | same |
| «short» | a short call | storm card 3 "Who replaces it?" appears and gets a ✓ (sfx pop) | same |
| «behind» | behind the rack | a person peers behind a rack, 1.2 s | same |

- Motion: coins on a timeline, chairs and people, a firewall that stops learning, a truck across a weekend. Longest quiet ≤ 12 words.
- Phone: one page at a time; the firewall and the phone call take the full stage.
### 13 · flaw — Are we affected? (`flaw-search`, new; DocSheet grid, three SiteBoxes)
Set from frame 1: three sites (np-1-6 **SiteBox**: HQ, North, South; desktop x 160 / 480 / 800, y 130; phone x 100 / 270 / 440, y 130), each with a few small device icons under it (2 / 1 / 1 drawn as "+ more" stacks, no counts claimed). Lower half: an inventory grid folded shut (desktop [120, 280, 840, 440],
phone [28, 280, 512, 540]).

b0 SAY: "Now watch the inventory at work. A switch vendor announces a serious flaw. It affects the thirty-five sixty, running any version older than fifteen two seven. And the manager asks one question: are we affected?"
| cue | said | desktop | phone |
|---|---|---|---|
| «announces» | a flaw is announced | a warning letter drops in at the top (480, 60) (sfx pop) | (270, 60) |
| «thirty-five» | the 3560 | "3560" types on it | same |
| «older» | older than 15.2(7) | "older than 15.2(7)" types | same |
| «manager→man0» | the manager asks | a person at HQ | same |
| «affected» | are we affected? | a "?" over each site, drawn whole | same |

b1 SAY: "Without an inventory, somebody logs into every device, at three sites, one after another, and hopes they didn't forget one. That's the morning I was talking about."
| cue | said | desktop | phone |
|---|---|---|---|
| «logs» | log into every device | a cursor hops from device to device at HQ | same |
| «three» | three sites | it goes on to North, then South | same |
| «another» | one after another | a clock beside it runs from 8:00 | same |
| «forget» | did they forget one? | one device in South stays gray with a "?" | same |
| «morning» | the whole morning | the clock reads 12:00, drawn whole | same |

b2 SAY: "With one, you filter. Model: thirty-five sixty. The rows fall away until one is left. Then the version. You compare versions part by part, from the left. Fifteen two four is older than fifteen two seven, because four is less than seven. And fifteen one is older than both, because one is less than two."
| cue | said | desktop | phone |
|---|---|---|---|
| «filter» | you filter | the grid opens: six gray rows, a filter box | same |
| «Model» | model 3560 | "3560" types in the filter | same |
| «fall» | the rows fall away | five rows fold; one stays | same |
| «version» | then the version | the row's version cell glows (its value is gray bars) | same |
| «part» | part by part | two example tiles line up: "15.2(4)" over "15.2(7)", split in three parts (600, 380) | y 430 |
| «four→vfour2» | 15.2(4) | the first tile glows | same |
| «two#2→two2» | 1 is less than 2 | the two middle parts pulse | same |
| «less» | 4 is less than 7 | the last parts glow, "older" tags the first | same |
| «fifteen#3→fif2» | 15.1 | the tile "15.1" slides in | same |
| «both» | older than both | its tag "oldest" | same |

b3 SAY: "In the chapter's example, that leaves one switch: CoreSW. One minute, one answer. And the same record says it's under a support contract that includes updates, so we're allowed to download the fix. How you install that fix without breaking anything? That's next class."
| cue | said | desktop | phone |
|---|---|---|---|
| «example→ex3» | the chapter's example | the page number "page 4" beside the grid | same |
| «one→one3» | one switch | the one row glows | same |
| «CoreSW» | one switch: CoreSW | the row reads "CoreSW · 3560"; HQ's core lights, the "?"s on North and South go | same |
| «minute» | one minute | a stopwatch "1 min" (sfx chime) | same |
| «contract» | under contract | the row's "support" cell gets a ✓ | same |
| «download» | allowed to download | a small package lands beside CoreSW, dashed | same |
| «next» | next class | a "next class" tag on the package; tracker slot 3 fills, drawn whole | the pill in the lane |
- Motion: a cursor crawling over three sites, rows folding to one, versions compared in parts. Longest quiet ≤ 12 words.
- Phone: sites on top, the grid below; the version tiles replace the folded rows.
### 14 · ipam — The address that looked free (`ipam-duplicate`, new; DocSheet, SmallNet pieces, LanMap-style line)
Set from frame 1: a switch in the middle (desktop (480, 150), phone (270, 130)) with three spokes: a label printer in its box at the left (200, 300) / (110, 300), a tablet at the right (760, 300) / (430, 300), a PC at the bottom (480, 330) / (270, 340). The tracker teaches slot 4.

b0 SAY: "Next page: addresses. A new label printer arrives, and somebody has to give it one. They try ten dot sixty-one dot ten dot forty. Nothing answers, so it looks free. They type it in, the printer prints, and everybody's happy."
| cue | said | desktop | phone |
|---|---|---|---|
| «printer» | a label printer | it comes out of its box | same |
| «try» | they try .40 | a ping dot goes out from the PC: "10.61.10.40 ?" | same |
| «Nothing» | nothing answers | the dot fades at the tablet, which is asleep (dimmed) | same |
| «type» | they type it in | the printer's tag "10.61.10.40" types | same |
| «prints» | it prints | a label slides out (sfx pop), drawn whole | same |

b1 SAY: "Until the afternoon. Now the printer works, and then it doesn't. And in an exam room, a tablet keeps dropping off the network, and coming back. Two strange faults, on two devices that have nothing to do with each other. Except for one thing."
| cue | said | desktop | phone |
|---|---|---|---|
| «works» | works, then doesn't | the printer's link blinks on and off | same |
| «tablet» | a tablet too | the tablet wakes; its link blinks in the opposite rhythm | same |
| «strange» | two strange faults | a red "!" on each (sfx buzz) | same |
| «nothing→noth1» | nothing to do with each other | the printer and the tablet pulse at opposite sides | same |
| «Except» | except for one thing | the tablet's tag "10.61.10.40" types: the same address, drawn whole | same |

b2 SAY: "They have the same address. Dot forty sits inside CoreSW's DHCP pool, and the tablet already had it. It was only asleep when somebody checked. So now, when a computer asks who has dot forty, both of them answer. Traffic goes to one, then to the other, and each of them drops out again and again."
| cue | said | desktop | phone |
|---|---|---|---|
| «same» | the same address | both tags glow red | same |
| «pool» | inside the DHCP pool | a bracket "DHCP pool" on the switch side covers .40 | same |
| «asleep» | it was asleep | the tablet dims for a moment | same |
| «asks» | who has .40? | the PC sends "who has .40?" to both | same |
| «both» | both answer | two reply dots come back | same |
| «Traffic» | one, then the other | a stream swings from the printer to the tablet and back | same |
| «drops→drop2» | each of them drops out | both links blink in turn | same |

b3 SAY: "What was missing is a page called IPAM: IP address management. For every subnet, it writes down the network and its mask, the VLAN, what it's for, the gateway, which part belongs to DHCP, and who has each fixed address. And it tells you how full it is."
| cue | said | desktop | phone |
|---|---|---|---|
| «IPAM» | IPAM | the network goes to 0; the **DocSheet** "IPAM · VLAN 10" grows (desktop [60, 84, 520, 440]) | [28, 84, 512, 560] |
| «network» | the network and mask | row "network · 10.61.10.0/24" | in focus |
| «VLAN» | VLAN and purpose | row "VLAN 10 · staff" | same |
| «gateway» | the gateway | row "gateway · 10.61.10.1" | same |
| «DHCP» | what belongs to DHCP | row "DHCP · .21 and up" | same |
| «fixed» | the fixed ones | row "fixed · .1 – .20" | same |
| «full» | how full | a fill bar under the rows, drawn whole | same |

b4 SAY: "Look at our own page. Dot one to dot twenty are kept out of the pool, for devices that need a fixed address. Dot one is the gateway. Dot three is IDF2SW. Dot six is our monitoring server. And from twenty-one up, DHCP hands them out."
| cue | said | desktop | phone |
|---|---|---|---|
| «page» | our own page | the sheet glows | same |
| «twenty» | .1 to .20 | a strip of 20 tiles draws on the right (desktop x 560–900, 4 rows × 5, y 110–270) | strip y 330–450 replaces the lower rows |
| «fixed» | fixed addresses | the strip's tag "fixed" | same |
| «gateway» | .1 the gateway | tile 1 fills "gateway" | same |
| «IDF2SW» | .3 IDF2SW | tile 3 fills | same |
| «monitoring» | .6 MonitorServer | tile 6 fills, then .2, .5 and .10 in gray: already taken | same |
| «twenty-one» | .21 and up: DHCP | a second band "DHCP .21 +" (560–900, 300–340) | y 470–510 |

b5 (predict) SAY: "So, the printer. Here are three offers. Dot forty-one. Dot six. Or dot twelve. Which one would you give it? Take a second and pick."
| cue | said | desktop | phone |
|---|---|---|---|
| «printer» | the printer | it waits below the strip, its tag empty | same |
| «forty-one» | .41 | card ".41" (y 400) | y 560 |
| «six» | .6 | card ".6" | same |
| «twelve» | .12 | card ".12" | same |
| «Which» | which one? | the three cards glow in turn | same |
- predict `{ id: 'printer-address', q: 'Which address would you give the new printer?', options: ['10.61.10.41', '10.61.10.6', '10.61.10.12'], answer: 2, reveal: '.41 belongs to DHCP, so a client can be given it later. .6 is MonitorServer. .12 is in the fixed range and free: use it, and write it down.' }`

b6 SAY: "Dot twelve. Dot forty-one belongs to DHCP, so sooner or later a client may get it, and we're back where we started. Dot six is taken. Twelve is in the fixed range, and nobody has it. If you checked the page before you picked, that's the habit. And then comes the step people skip: you write it down."
| cue | said | desktop | phone |
|---|---|---|---|
| «twelve» | .12 | card ".12" gets a ✓ (sfx pop) | same |
| «forty-one» | .41 | card ".41" greys, neutral ✕, "DHCP's" | same |
| «client→cl6» | a client may get it | a tablet reaches for ".41" | same |
| «started→st6» | where we started | the red double tag flickers once at ".41" | same |
| «taken» | .6 is taken | card ".6" greys, neutral ✕, "MonitorServer" | same |
| «fixed» | in the fixed range | tile 12 glows, empty | same |
| «before→bef6» | before you picked | the magnifier passes over the strip | same |
| «habit» | the habit | the sheet glows | same |
| «write» | write it down | tile 12 fills "label printer", drawn whole | same |
- Motion: a printer and a tablet fighting over one tag, a stream swinging, a strip of tiles. Longest quiet ≤ 12 words.
- Phone: the star y 100–400; then the sheet with a tile strip under it.
### 15 · ddi — When a spreadsheet isn't enough (`ddi-tool`, new; DocSheet, AddrGrid-style bar)
Set from frame 1: the IPAM page as a small spreadsheet (desktop [40, 90, 440, 330]; phone [28, 90, 512, 280]); the right half (desktop x 480–920) / lower half (phone y 310–560) empty.

b0 SAY: "At a small site, that page can be a spreadsheet. It works until two people edit it at the same time, or until somebody forgets. And somebody always forgets on a Friday."
| cue | said | desktop | phone |
|---|---|---|---|
| «spreadsheet» | a spreadsheet | the grid's lines draw | same |
| «two» | two people at once | two cursors in the same cell, one entry overwrites the other (amber) | same |
| «forgets» | somebody forgets | a new printer appears beside the sheet, no row for it | same |
| «Friday» | on a Friday | a calendar "Fri" flips, drawn whole | same |

b1 SAY: "So bigger networks use an IPAM tool, often sold as one product with DNS and DHCP, called DDI. Because it's connected to them, new leases and names show up by themselves. It scans for addresses nobody wrote down. It remembers who had an address last Tuesday. And it stops you from planning two subnets that overlap."
| cue | said | desktop | phone |
|---|---|---|---|
| «tool» | an IPAM tool | a box "IPAM" (700, 130), DNS and DHCP boxes beside it | (270, 330), DNS / DHCP under it |
| «product→prod1» | one product | the three boxes lean together | same |
| «DDI» | DDI | the three snap together: "DDI = DNS + DHCP + IPAM" | same |
| «leases» | leases show up | rows type themselves into the sheet | same |
| «scans» | it scans | a sweep line crosses; the forgotten printer gets its row | same |
| «wrote→wrote1» | nobody wrote it down | the unrecorded printer glows | same |
| «Tuesday» | who had it last Tuesday? | a history strip under the box, one day glows | y 470 |
| «overlap» | no overlapping subnets | two bars slide over each other and stop, neutral ✕, drawn whole | y 530 |

b2 SAY: "My favorite is the warning. Say it tells you that a subnet is ninety-two percent full. Nothing is broken yet. You've got time to make room, or plan a second subnet. Wait until it's really full, and the next laptop that comes in gets no address at all. That's a bad way to find out."
| cue | said | desktop | phone |
|---|---|---|---|
| «warning» | the warning | the right half clears; a tall fill bar (700, 100–400) | (270, 320–540), lying down |
| «ninety-two» | 92% full | it fills to 92%, amber cap, a bell | same |
| «time» | you've got time | a calendar beside it | same |
| «second» | a second subnet | a second, empty bar draws next to it | same |
| «full#2» | really full | the first bar reaches 100% | same |
| «laptop» | the next laptop | a laptop knocks and gets "no address", red (sfx buzz) | same |
| «address→addr2» | no address at all | the laptop's tag stays empty | same |

b3 (exam pin) SAY: "On the exam: before you give a device a fixed address, check the IPAM record. And if a subnet is filling up, the tool that warns you first is IPAM."
- pin `{ type: 'exam', at: 'bottom' }`
| cue | said | desktop | phone |
|---|---|---|---|
| «check» | check the record | the sheet glows | same |
| «filling» | filling up | the bar glows; tracker slot 4 fills | same |
- Motion: two cursors colliding, three boxes snapping together, a bar filling. Longest quiet ≤ 12 words.
- Phone: the sheet on top, the tool or the bar below it.
### 16 · sla — A promise with numbers in it (`sla-contract`, new; DocSheet, the pizza tiles)
Set from frame 1: Brightwater's clinic (left, desktop (130, 240), phone (90, 170)) and the internet provider (right, desktop (830, 240), phone (450, 170)) with the internet line between them. The tracker teaches slot 5.

b0 SAY: "Everything so far, we wrote about ourselves. The next page is a promise from somebody else. The internet line goes down, and you call the provider. They say: we'll look into it, it'll be fixed soon. How long is soon? An hour? Tomorrow?"
| cue | said | desktop | phone |
|---|---|---|---|
| «promise» | a promise | the provider glows | same |
| «down» | the line goes down | a red ✕ on the line (sfx buzz) | same |
| «call» | you call | a phone at the clinic | same |
| «soon» | "soon" | the provider's bubble: "soon" | same |
| «Tomorrow» | an hour? tomorrow? | "soon = ?" types under the bubble, drawn whole | same |

b1 SAY: "A service-level agreement, an SLA, turns soon into a number. It's a written agreement between a provider and a customer. It says what level of service you'll get, how it's measured, and what happens if you don't get it."
| cue | said | desktop | phone |
|---|---|---|---|
| «Service-level» | an SLA | "soon" is struck out; an empty **DocSheet** "Service-level agreement" rises between them (desktop [270, 90, 690, 440]) | [28, 240, 512, 560] |
| «written» | a written agreement | a line runs from each side to the page | same |
| «level» | what you get | row "what · the target" | in focus |
| «measured» | how it's measured | row "measured by" | same |
| «happens» | what happens if not | row "if missed" | same |

b2 SAY: "You already know one. The pizza shop says: thirty minutes, or it's free. Thirty minutes is the target. The tracker in the app is the measurement. Free is what happens if they miss it. And the small print, not valid in storms, is what doesn't count."
| cue | said | desktop | phone |
|---|---|---|---|
| «pizza» | the pizza shop | a pizza box tile lands left of the page (140, 380) | the ends leave; tiles take their place (y 90–220) |
| «target» | the target | "30 minutes" flies to the row "what" | same |
| «tracker» | the measurement | "the tracker" to "measured by" | same |
| «measurement→meas2» | the measurement | that row glows | same |
| «Free#2» | if missed | "it's free" to "if missed" | same |
| «miss→miss2» | if they miss it | that row glows | same |
| «storms» | what doesn't count | a new small row "doesn't count · storms", drawn whole | same |

b3 SAY: "And here's where the pizza helps the most. A free pizza doesn't save a party that's already ruined. In the same way, a credit on your bill doesn't pay for an afternoon of canceled appointments. The SLA tells you what to expect. It doesn't stop the failure. That part is still your job."
| cue | said | desktop | phone |
|---|---|---|---|
| «pizza→piz3» | where the pizza helps | the pizza box opens | same |
| «party→party3» | the party | a table with party hats | same |
| «ruined» | a ruined party | a sad table with an empty plate beside the free pizza | same |
| «credit» | a credit on your bill | the pizza turns into a bill with a small minus | same |
| «appointments» | canceled appointments | a calendar with six crossed lines, much bigger than the bill | same |
| «expect» | what to expect | the page glows | same |
| «stop» | it doesn't stop the failure | the ✕ on the line stays, drawn beside the page | same |
| «job→job3» | still your job | a person beside the line, drawn whole | same |

b4 SAY: "Now let's say this is ours, for the internet line. Availability: ninety-nine point nine percent, each month. Response: a critical ticket is acknowledged within fifteen minutes. Resolution: a critical outage is fixed within four hours."
| cue | said | desktop | phone |
|---|---|---|---|
| «ours» | our SLA | the pizza words leave; the page clears | same |
| «Availability» | 99.9% a month | row "availability · 99.9% / month" | in focus |
| «Response» | response, 15 min | row "response · 15 min" | in focus |
| «acknowledged» | acknowledged | a "we got it" bubble at the provider | same |
| «Resolution» | resolution, 4 h | row "resolution · 4 h" | in focus |
| «fixed» | fixed | a wrench on the line, drawn whole | same |

b5 SAY: "Keep response and resolution apart. Response means that somebody has started. Resolution means that it works again. So fifteen minutes after your call, the line can still be down, and the provider is keeping its promise."
| cue | said | desktop | phone |
|---|---|---|---|
| «apart» | keep them apart | the page slides up; a timeline draws under it: call → (desktop y 470, x 80–880) | the page leaves; timeline vertical, x 90, y 120–520 |
| «started» | somebody has started | a mark at 15 min "response" | same |
| «works» | it works again | a mark at 4 h "resolution" | same |
| «still» | still down | the line between the marks blinks amber | same |
| «promise» | keeping its promise | a ✓ at the first mark, drawn whole | same |

b6 SAY: "The rest of the page is shorter. Performance: how much delay and packet loss you should expect. Support hours, and who to escalate to: who comes in when the first person can't solve it. A monthly report. And service credits, money off the bill when they miss a target."
| cue | said | desktop | phone |
|---|---|---|---|
| «Performance» | performance | row "delay < 30 ms · loss < 0.1%" | in focus |
| «hours» | support hours | row "support · 24×7" | in focus |
| «escalate» | escalate | a second person steps up behind the first | same |
| «first→first6» | the first person | the first person shrugs | same |
| «report» | a monthly report | row "report · monthly" | in focus |
| «credits» | service credits | row "if missed · service credits"; a coin | in focus |
| «target» | a missed target | the row glows, drawn whole | same |
- Motion: a vague word struck out, four pizza words landing on a page, a timeline with two promises. Longest quiet ≤ 12 words.
- Phone: the two ends on top, the page y 240–560 with one row in focus; the timeline vertical.
### 17 · nines — What a percentage costs in minutes (`uptime-steps`, new)
Set from frame 1: a month as a bar: 30 day cells in one long strip (desktop x 60–900, y 110–160; phone 3 rows of 10, x 40–500, y 90–210). Under it a sum lane (desktop y 210–300; phone y 240–360), then a ladder of four empty rungs (desktop y 330–500; phone y 390–620).

b0 SAY: "Ninety-nine point nine percent sounds like always. So let's turn it into time, one step at a time. A month of thirty days. Times twenty-four hours. Times sixty minutes. That's forty-three thousand two hundred minutes in a month."
| cue | said | desktop | phone |
|---|---|---|---|
| «always» | sounds like always | the whole strip lights | same |
| «time→time0» | into time | the strip splits into its 30 cells | same |
| «thirty» | 30 days | "30" types in the sum lane | same |
| «twenty-four» | × 24 hours | " × 24"; one cell opens into 24 ticks | same |
| «sixty» | × 60 minutes | " × 60" | same |
| «forty-three» | 43,200 minutes | " = 43,200 min" | second line |
| «minutes#2→month0» | minutes in a month | the whole sum glows, drawn whole | same |

b1 SAY: "If the line has to work ninety-nine point nine percent of that time, it may be down for the rest: point one percent. That's one part in a thousand. So divide by a thousand. Forty-three point two minutes. The line can be dead for almost three quarters of an hour, every single month, and the promise is kept."
| cue | said | desktop | phone |
|---|---|---|---|
| «work→work1» | it has to work | the line pulses, working | same |
| «percent→pct1» | 99.9% of that time | the strip is 99.9% solid | same |
| «rest» | the rest | a thin sliver at the strip's end turns amber (not to scale; the tag says "0.1%, drawn bigger") | same |
| «thousand» | one in a thousand | "0.1% = 1 / 1,000" types | same |
| «divide» | divide by 1,000 | the comma in "43,200" jumps three places: "43.2" | same |
| «Forty-three» | 43.2 minutes | rung 2 of the ladder fills: "99.9% · 43.2 min a month" (sfx tick) | same |
| «dead» | dead for 45 minutes | the clinic's line shows ✕ over the sliver | same |
| «month→mon1» | every month | the strip's twelve little copies pulse | same |
| «kept» | the promise is kept | a ✓ on the rung, drawn whole | same |

b2 SAY: "Now the pattern. Each nine you add allows ten times less. So one more nine, ninety-nine point nine nine: four point three minutes. One more: twenty-six seconds. And go the other way, down to plain ninety-nine percent: more than seven hours, every month."
| cue | said | desktop | phone |
|---|---|---|---|
| «ten» | ten times less | an arrow "÷ 10" beside the ladder | same |
| «four» | 99.99% | rung 3 "99.99% · 4.3 min" | same |
| «twenty-six» | 99.999% | rung 4 "99.999% · 26 s" | same |
| «other» | the other way | the arrow flips "× 10" | same |
| «seven» | 99% | rung 1 "99% · 7.2 h", drawn whole | same |

b3 SAY: "The exam also asks per year. Three nines is almost nine hours a year. Four nines, about fifty-three minutes. Five nines, about five minutes. Don't learn the whole table. Learn one line: three nines, forty-three minutes a month, almost nine hours a year. Then move by ten."
| cue | said | desktop | phone |
|---|---|---|---|
| «year» | per year | a second column "a year" draws on the ladder | second line in each rung |
| «nine» | 8.76 hours | rung 2 "8.76 h" | same |
| «fifty-three» | 53 minutes | rung 3 "52.6 min" | same |
| «five» | 5 minutes | rung 4 "5.3 min"; rung 1 "3.65 days" follows | same |
| «one» | learn one line | rungs 1, 3 and 4 dim; rung 2 glows | same |
| «forty-three→ft3» | 43 minutes | "43.2 min" glows | same |
| «move» | move by ten | both arrows pulse, drawn whole | same |

b4 SAY: "There's an uptime calculator on page six of the chapter. Type in a percentage, and it gives you the time. Guess first, then type."
| cue | said | desktop | phone |
|---|---|---|---|
| «calculator» | the uptime calculator | the ladder steps back; a page card "page 6 · uptime calculator" (480, 400) | (270, 500) |
| «Type» | type a percentage | "99.9" types in a small box | same |
| «time» | the time | "43.2 min" pops out | same |
| «Guess» | guess first | the box pulses, drawn whole | same |
- Motion: a month in cells, a sum built term by term, a comma that jumps, a ladder that fills from the middle. Longest quiet ≤ 12 words.
- Phone: the strip in three rows, the sum on two lines, four rungs of 56 with two figures each.
### 18 · links — Two lines, two providers (`two-links`, new)
Set from frame 1: the clinic at the left (desktop (130, 250), phone (270, 120)), "the internet" cloud at the right (desktop (830, 250), phone (270, 480)), one line between them, labeled "99.9%". Sum lane desktop y 430–500, phone y 540–630.

b0 SAY: "The practice manager looks at that line and says: forty-three minutes is too long. We need four nines. But the provider only sells three. So what do you do? You could argue with the provider. Or you could stop depending on one line."
| cue | said | desktop | phone |
|---|---|---|---|
| «manager» | the practice manager | a person at the clinic, bubble "4 nines" | same |
| «long→long0» | too long | "43.2 min a month" beside the line, amber | same |
| «three» | sells three nines | the line's label "99.9%" pulses | same |
| «argue» | argue? | a neutral ✕ on the bubble | same |
| «one» | not one line | a second, dashed line draws below the first (desktop y 310), drawn whole | x 380 |

b1 SAY: "Add a second line. Now here's the nice part. Line one is down point one percent of the time. Line two, the same. You only lose the internet when both are down at the same moment. That's one thousandth of one thousandth: one in a million. Or point zero zero zero one percent."
| cue | said | desktop | phone |
|---|---|---|---|
| «second» | a second line | the dashed line turns solid, "99.9%" | same |
| «one#2» | line 1 down 0.1% | two time bars under the picture (desktop y 380 / 410): a sliver on bar 1 | y 540 / 570 |
| «two» | line 2 the same | a sliver on bar 2, elsewhere | same |
| «both» | both at once | the bars slide; the slivers meet once and glow red | same |
| «thousandth» | 1/1,000 of 1/1,000 | "0.1% of 0.1%" types | same |
| «million» | one in a million | " = 1 in 1,000,000" | second line |
| «zero» | 0.0001% | " = 0.0001%" types | second line |
| «percent#2→pct1» | that percentage | "0.0001%" glows, drawn whole | same |

b2 SAY: "But that sum has a condition. The two lines have to be independent. That means two different providers, and two different cable routes into the building. If both cables lie in the same trench, one digger takes them both. And then your one in a million happens on a Wednesday."
| cue | said | desktop | phone |
|---|---|---|---|
| «condition→cond2» | a condition | the sum gets an amber "if" | same |
| «independent» | independent | the word types over the picture (480, 90) | (270, 84) |
| «providers» | two providers | two provider signs, one per line | same |
| «routes» | two routes | the lines swing apart: one enters at the front, one at the back | same |
| «trench» | the same trench | what-if: the lines come back together in one trench (amber) | same |
| «digger» | one digger | a digger rolls in (sfx thud); both lines ✕, red | same |
| «million→mil2» | your one in a million | "1 in 1,000,000" shakes | same |
| «Wednesday» | on a Wednesday | a calendar "Wed", drawn whole | same |

b3 SAY: "So when the exam says the business needs more uptime than the SLA of its only link, the answer is a second, independent link. An SLA doesn't make a line better. A design does."
| cue | said | desktop | phone |
|---|---|---|---|
| «needs» | needs more uptime | "needs 99.99%" at the clinic | same |
| «only» | its only link | the single line "99.9%" with a gap under it | same |
| «second» | a second link | the second line draws, apart from the first, ✓ | same |
| «design» | a design does | both routes glow, drawn whole | same |
- Motion: two time bars sliding until their gaps meet, a digger, routes that swing apart. Longest quiet ≤ 12 words.
- Phone: clinic on top, cloud below, two vertical lines; the bars and the sum under them.
### 19 · fifty — The fifty-minute month (`fifty-minutes`, new)
Set from frame 1: last month as a week-by-week calendar (desktop [60, 90, 560, 420], 5 rows × 7; phone [28, 90, 512, 380]); at the right (desktop x 600–900) / below (phone y 400–620) an empty tally: "down", "doesn't count", "counts", "allowed".

b0 SAY: "Here's how the exam likes to test this. Last month, our line was down for fifty minutes in all. Twenty of them were on a Sunday, at two in the morning, while the provider did planned work. The other thirty were on a Wednesday afternoon, with a full waiting room."
| cue | said | desktop | phone |
|---|---|---|---|
| «exam→exam0» | how the exam tests it | the calendar's month name types | same |
| «fifty» | 50 minutes in all | tally "down · 50 min" | same |
| «Sunday» | 20 on Sunday | a Sunday cell fills "20 min" (gray hatch), a moon | same |
| «planned» | planned work | a wrench on it | same |
| «Wednesday» | 30 on Wednesday | a Wednesday cell fills "30 min" (red) (sfx buzz) | same |
| «waiting» | a full waiting room | four person glyphs in the cell's callout, drawn whole | same |

b1 (predict) SAY: "The SLA says ninety-nine point nine percent a month, and that's forty-three minutes. It also says: not counting the maintenance window, the hours agreed in advance for planned work. Ours is Sundays, from one to three. So, fifty minutes down. Did the provider break the promise?"
| cue | said | desktop | phone |
|---|---|---|---|
| «says→says1» | the SLA says | the SLA page peeks in beside the tally | above the tally |
| «forty-three» | 43.2 allowed | tally "allowed · 43.2 min" | same |
| «window» | the maintenance window | a bracket over every Sunday | same |
| «Sundays» | Sundays 1–3 | the bracket's tag "Sun 01:00–03:00" | same |
| «fifty» | 50 down | "50" and "43.2" pulse side by side | same |
| «break» | broken? | a "?" between them, drawn whole | same |
- predict `{ id: 'fifty', q: '50 minutes down: 20 inside the maintenance window, 30 outside. The SLA is 99.9% a month, maintenance excluded. Broken?', options: ['Yes: 50 is more than 43.2', 'No: only 30 minutes count', 'Yes: any daytime outage breaks it'], answer: 1, reveal: 'Take out the 20 minutes in the window. 30 is less than 43.2, so the SLA is met, even though users suffered.' }`

b2 SAY: "No. Do it in this order. Start with everything: fifty. Take out what doesn't count: the twenty on Sunday, because they're inside the window. That leaves thirty. Now compare: thirty is less than forty-three point two. The promise was kept, and there's no credit."
| cue | said | desktop | phone |
|---|---|---|---|
| «order» | in this order | the tally's rows get numbers 1, 2, 3 | same |
| «fifty» | everything: 50 | row 1 glows | same |
| «Take» | take out 20 | the Sunday cell flies to "doesn't count · − 20" | same |
| «inside→in2» | inside the window | the bracket over Sunday glows | same |
| «thirty» | 30 left | "counts · 30" types | same |
| «compare» | compare | "30 < 43.2" (sfx pop) | same |
| «kept» | the promise was kept | a ✓, drawn whole | same |

b3 SAY: "And it was still a terrible Wednesday. Both things are true at once. If you took out the window before you compared, you've got the method. And if a business wants Sunday nights to count too, it has to ask for that before it signs."
| cue | said | desktop | phone |
|---|---|---|---|
| «terrible» | a terrible Wednesday | the Wednesday cell pulses, next to the ✓ | same |
| «true» | both are true | the cell and the ✓ glow together | same |
| «compared→comp3» | before you compared | row 3 glows | same |
| «method» | the method | the numbers 1, 2, 3 glow | same |
| «Sunday» | Sundays count too? | the bracket over the Sundays dissolves (dashed) | same |
| «ask→ask3» | it has to ask | a hand rises beside the SLA page | same |
| «signs» | before it signs | a pen hovers over the SLA page; tracker slot 5 fills, drawn whole | same |
- Motion: a calendar whose cells fly into a tally, a comparison. Longest quiet ≤ 12 words.
- Phone: the calendar y 90–380, the tally's four rows y 400–620.
### 20 · agreements — The SLA's relatives (`agreement-cards`, new; the part's one plain table scene, a picture per row)
Set from frame 1: five card backs in one column (desktop x 120–840, y 80 + 82 n, 74 tall; phone x 28–512, y 84 + 104 n, 96 tall). A face = picture (56 units) + the short name (24 / 900) + one line (20 / 700). Card 1 "SLA" is already open: a stopwatch, "a number, and what if it's missed".

b0 SAY: "The SLA has four relatives, and the exam mixes them on purpose. First the EULA, the end user license agreement: the terms you accept when you install software. Next, the MOU, a memorandum of understanding. Two partners write down what each of them intends to do. It's usually less formal than a contract."
| cue | said | desktop | phone |
|---|---|---|---|
| «relatives» | four relatives | four card backs pulse | same |
| «mixes→mix0» | the exam mixes them | the four backs shuffle once | same |
| «EULA» | the EULA | card 2 opens: a page with an "I accept" button, "terms for software" | same |
| «accept→acc0» | the terms you accept | the button is pressed (sfx click) | same |
| «MOU» | the MOU | card 3 opens: two hands shaking, "MOU" | same |
| «partners» | two partners | two buildings either side of the hands | same |
| «intends» | what each intends | "what partners intend" types | same |
| «formal» | less formal | a pencil, not a stamp, signs it, drawn whole | same |

b1 SAY: "The NDA, a non-disclosure agreement. Somebody gets to see your information, and promises to keep it to themselves. And the AUP, an acceptable use policy: what users may do on the network, and what they may not. You've probably clicked yes to one before you got a password."
| cue | said | desktop | phone |
|---|---|---|---|
| «NDA» | the NDA | card 4 opens: a folder with a padlock, "NDA" | same |
| «promises» | promises to keep it | "keep it secret" types | same |
| «AUP» | the AUP | card 5 opens: a person at a PC with a rules page, "AUP" | same |
| «users» | what users may do | "rules for users" types | same |
| «network→net1» | what they may do | a ✓ line and a neutral ✕ line on the rules page | same |
| «clicked» | clicked yes | a button is pressed on the page (sfx click) | same |
| «password→pwd1» | before the password | a key appears after the click, drawn whole | same |

b2 SAY: "Try the words on a real case. A contractor is going to plan new cabling for us, and needs our network diagrams. Those drawings show every closet and every link. So before we hand them over, the contractor signs an NDA. Not an AUP, because nobody's getting a login. And not an SLA, because nobody's promising a service level."
| cue | said | desktop | phone |
|---|---|---|---|
| «contractor» | a contractor | cards 1–3 dim; a person with a ladder arrives at the right (880, 200) | (480, 60) |
| «cabling→cab2» | new cabling | a cable reel beside the contractor | same |
| «diagrams» | our diagrams | a small diagram page slides toward them and stops | same |
| «closet» | every closet | the page glows, amber | same |
| «hand→hand2» | before we hand them over | the page stops at an open hand | same |
| «NDA» | sign the NDA first | card 4 glows and gets a ✓; the page goes on to them (sfx pop) | same |
| «AUP» | not an AUP | card 5 greys, neutral ✕, "no login" | same |
| «SLA» | not an SLA | card 1 greys, neutral ✕, "no service level" | same |

b3 (exam pin) SAY: "On the exam, look for the cue words. Numbers and credits: SLA. Partners and intentions: MOU. Keep it secret: NDA. Rules for users: AUP."
- pin `{ type: 'exam', at: 'top' }`
| cue | said | desktop | phone |
|---|---|---|---|
| «Numbers» | SLA | card 1 glows | same |
| «Partners» | MOU | card 3 glows | same |
| «secret» | NDA | card 4 glows | same |
| «Rules» | AUP | card 5 glows, drawn whole | same |
- Motion: five cards opening on a picture each, a page stopped at a hand until the NDA. Longest quiet ≤ 12 words.
- Phone: five cards of 96, one line each.
### 21 · signal — Reading a signal in d B m (`signal-ladder`, new)
Set from frame 1: an access point at the left end of a corridor and a laptop that can walk away from it (desktop y 130, x 90 → 860; phone y 110, x 60 → 490). Under it a vertical ladder, 0 at the top, −90 at the bottom (desktop x 380–580, y 190–490, 3.33 units per dB; phone x 120–300, y 180–560, 4.2 units per dB). The tracker teaches slot 6.

b0 SAY: "The last page in the binder is a picture of something you can't see: Wi-Fi coverage. To read it, you need one kind of number. How strong is the signal when it arrives? A device reports that as RSSI, received signal strength indicator, and it's measured in d B m: decibels, compared with one milliwatt."
| cue | said | desktop | phone |
|---|---|---|---|
| «picture» | a picture | a hatched floor plan shows for 1.5 s at the right | behind the ladder |
| «read→read0» | to read it | the plan fades, the ladder draws | same |
| «strong» | how strong? | waves run from the AP to the laptop, shrinking | same |
| «RSSI» | RSSI | the laptop's bars get the tag "RSSI" | same |
| «indicator» | its long name | "received signal strength indicator" (480, 180) | (270, 160) |
| «milliwatt» | compared with 1 mW | "0 dBm = 1 milliwatt" at the ladder's top (600, 197), drawn whole | "0 dBm = 1 mW" (320, 187), drawn whole |

b1 SAY: "Two things trip people up. The first: the numbers are negative. What reaches your laptop is a tiny part of one milliwatt, far less than one, so it lands below zero. And that means closer to zero is stronger. Minus fifty beats minus seventy, even though seventy looks bigger."
| cue | said | desktop | phone |
|---|---|---|---|
| «negative» | negative numbers | the ladder's marks fill downward: −10, −20 … −90 | every second mark |
| «tiny» | a tiny part | a grain falls from the top and lands at −50 | same |
| «below→below1» | below zero | the grain's mark glows, under the 0 | same |
| «closer» | closer to zero is stronger | an arrow up along the ladder: "stronger" | same |
| «fifty» | −50 | a pill "−50" at its mark | same |
| «beats» | −50 wins | −50 gets a ✓ | same |
| «seventy» | −70 | a pill "−70" at its mark | same |

b2 SAY: "The second: it isn't a ruler. Every ten steps down, the signal has ten times less power. So from minus fifty to minus sixty, ten times less. To minus seventy, ten times less again. That's a hundred times less than minus fifty."
| cue | said | desktop | phone |
|---|---|---|---|
| «ruler» | not a ruler | the marks wobble, the ladder's rungs shrink in width going down | same |
| «ten» | ten steps | a bracket of 10 on the ladder | same |
| «power→pow2» | ten times less power | "÷ 10" on the bracket | same |
| «sixty» | −60: 1/10 | a block of 100 dots at −50 shrinks to 10 at −60 (right of the ladder, x 640–860) | x 330–500 |
| «seventy» | −70: 1/10 again | to 1 dot at −70 | same |
| «hundred» | 100 times less | "÷ 100" on the long bracket, drawn whole | same |

b3 SAY: "So what's good enough? Walk away from the access point. Minus thirty to minus fifty: excellent, you're right beside it. Minus sixty-seven or better: good enough for voice and video calls. Around minus seventy: fine for web and email. Minus eighty and weaker: slow, and it drops. Of those, learn minus sixty-seven."
| cue | said | desktop | phone |
|---|---|---|---|
| «Walk» | walk away | the laptop starts down the corridor | same |
| «excellent» | −30 to −50 | a band on the ladder "excellent" | right of the ladder |
| «sixty-seven» | −67 or better | the line at −67 draws across, a deskphone glyph: "calls" | same |
| «voice→voice3» | voice and video | the deskphone glows | same |
| «web» | about −70 | "web, email" | same |
| «eighty» | −80 and weaker | "unreliable"; the laptop's bars drop out, amber | same |
| «learn» | learn −67 | the −67 line glows, drawn whole | same |

b4 SAY: "One more number goes with it. There's always some radio noise, and the signal has to stand out above it. That gap is the signal-to-noise ratio, SNR. Signal at minus sixty-five, noise at minus ninety. The gap is twenty-five d B, and twenty-five or more is a common target. In a noisy room, even a strong signal can disappoint."
| cue | said | desktop | phone |
|---|---|---|---|
| «number→num4» | one more number | a "+ 1" by the ladder | same |
| «noise» | background noise | a flickering band rises at the ladder's foot, at −90 | same |
| «above→above4» | stand out above it | the signal line glows above the band | same |
| «gap» | the gap | a bracket opens between the line and the band | same |
| «SNR» | SNR | the bracket's tag "SNR" | same |
| «sixty-five» | signal −65 | the line sits at −65 | same |
| «ninety» | noise −90 | the band sits at −90 | same |
| «twenty-five» | 25 dB | "25 dB" on the bracket | same |
| «target→targ4» | a common target | "aim for 25 or more" types | same |
| «noisy» | a noisy room | the band rises to −70, the bracket closes, amber | same |

b5 (exam pin) SAY: "On the exam: signal strength is in d B m, it's negative, and closer to zero is stronger. For voice, look for minus sixty-seven or better."
- pin `{ type: 'exam', at: 'bottom' }`
| cue | said | desktop | phone |
|---|---|---|---|
| «zero» | closer to zero | the "stronger" arrow glows | same |
| «voice» | for voice | the −67 line glows | same |
- Motion: a laptop walking down a corridor as its mark slides down a ladder, dots thinning by ten. Longest quiet ≤ 12 words.
- Phone: corridor on top, the ladder x 120–300, names at x 320.
### 22 · surveys — Before, after, and in use (`three-surveys`, new; FloorPlan)
Set from frame 1: **FloorPlan** of the second floor (new small drawing: rooms 214–221 in two groups with the closet between them, a corridor along them; desktop x 60–900, y 110–330; phone x 24–516, y 100–300), empty of access points. Three dashed cards below: desktop 270 × 130 at x 60 / 345 / 630, y 366; phone 484 × 96 at y 330 / 434
/ 538.

b0 SAY: "Now the survey itself. A wireless survey predicts, or measures, how Wi-Fi behaves in a real building. A floor plan alone won't tell you, because walls, metal shelves, and even people get in the way of the signal. There are three kinds. Think of them as before, after, and in use."
| cue | said | desktop | phone |
|---|---|---|---|
| «predicts» | predicts or measures | the plan's outline draws | same |
| «real→real0» | in a real building | the rooms draw | same |
| «plan→plan0» | the plan alone | the plan glows | same |
| «walls» | walls | waves from a test point bend and fade at a wall | same |
| «shelves» | metal shelves | a shelf stops them | same |
| «people» | people | a person dims them | same |
| «three» | three kinds | the three cards pulse | same |
| «before» | before, after, in use | tags "before", "after", "in use" on the cards | same |

b1 SAY: "Predictive comes first, before anything is installed. You give the software your floor plan, and what the walls are made of. It works out how many access points you need, and where. But nobody has measured anything yet. If you tell it the wrong wall, it draws you the wrong map."
| cue | said | desktop | phone |
|---|---|---|---|
| «Predictive» | predictive | card 1 fills: "predictive · software only" | same |
| «floor» | your floor plan | the plan slides under a laptop frame | same |
| «walls» | the walls | the walls get tags "drywall", "glass" | one tag |
| «points» | how many, and where | three dashed access points drop on the plan | same |
| «measured» | nobody measured | card 1's second line "nothing measured yet" | same |
| «wrong» | the wrong wall | one wall's tag gets an amber "?" | same |

b2 SAY: "Passive comes after the access points are up. You walk the building with a survey tool that only listens. It hears each access point around you: how strong, how noisy, on which channel. That's how you find a weak corner, interference, or a rogue access point, one that nobody approved."
| cue | said | desktop | phone |
|---|---|---|---|
| «Passive» | passive | card 2 fills: "passive · listens" ; the three APs turn solid | same |
| «walk» | you walk | a person walks the corridor, leaving a dotted trail | same |
| «listens» | only listens | an ear glyph over them; waves only come in | same |
| «hears» | hears each AP | small numbers appear along the trail | dots only |
| «channel→chan2» | on which channel | "1 · 6 · 11" at the three APs | same |
| «weak» | a weak corner | one stretch of the trail thins | same |
| «rogue» | a rogue AP | a fourth, unnamed AP lights in a room, amber "?" | same |

b3 SAY: "Active means that the survey tool joins the network and uses it. Now you measure real speed, delay, and loss, and whether the connection survives the walk from one access point to the next. Passive tells you that the signal is there. Active tells you that it works."
| cue | said | desktop | phone |
|---|---|---|---|
| «Active» | active | card 3 fills: "active · connects" | same |
| «joins» | joins the network | the person's tool links to the nearest AP, waves both ways | same |
| «speed» | speed, delay, loss | three small meters rise | same |
| «survives» | survives the walk | the link hops from AP 1 to AP 2 as they walk (sfx tick) | same |
| «next→next3» | to the next one | AP 2 glows | same |
| «there» | the signal is there | card 2 glows | same |
| «works» | it works | card 3 glows, drawn whole | same |
- Motion: a plan that fills with access points, a walk that listens, a walk that connects. Longest quiet ≤ 12 words.
- Phone: the plan y 100–300, three cards under it.
### 23 · heatmap — Room 218 (`heat-map-218`, new; FloorPlan with HeatShade)
Set from frame 1: the FloorPlan larger (desktop x 60–900, y 90–400; phone x 24–516, y 100–420) with three solid access points in the corridor and rooms 217–220 named. Lower lane empty.

b0 SAY: "The result of a survey is a heat map: your floor plan, shaded by how strong the signal is at each spot. Let's use one. For our second floor, the predictive survey said three access points. They went up. Then the passive survey found a weak patch. Consulting room two-eighteen: minus seventy-eight."
| cue | said | desktop | phone |
|---|---|---|---|
| «heat» | a heat map | shading spreads from the three APs: dense near them, thin far off | same |
| «strong» | how strong | a small scale beside it: "strong → weak" (60, 430) | (36, 450) |
| «spot→spot0» | each spot | a cursor touches three spots | same |
| «floor#2→flr0» | our second floor | the tag "floor 2" | same |
| «three» | three APs | the three APs glow | same |
| «passive» | the passive survey | a person walks in to room 218 | same |
| «patch» | a weak patch | room 218's shading thins to hatching, amber outline | same |
| «two-eighteen» | room 218 | "218" glows, drawn whole | same |
| «seventy-eight» | −78 dBm | "−78 dBm" on the room, drawn whole | same |

b1 SAY: "Why there? Look at the wall. On the other side is the X-ray room, and its walls are lined with lead. Lead stops X-rays, and it blocks Wi-Fi too. So the closest access point is only a few steps away, and its signal barely gets through. The software only knows the walls you describe, and nobody had told it about the lead."
| cue | said | desktop | phone |
|---|---|---|---|
| «wall» | the wall | the wall between two rooms glows | same |
| «X-ray» | the X-ray room | the neighbour gets an X-ray glyph and its name | same |
| «lead» | lined with lead | the wall thickens, tag "lead" | same |
| «stops» | it blocks Wi-Fi | the waves hit it; only a thin one goes on | same |
| «closest» | the closest AP | the AP beyond the wall glows | same |
| «steps→steps1» | a few steps away | a dotted line of steps from the AP to the wall | same |
| «through→thr1» | barely gets through | one thin wave gets past the wall | same |
| «software» | the software didn't know | a small laptop with a thin wall on its plan, "?" | same |
| «told→told1» | nobody had told it | the thin wall on the laptop gets the tag "lead?" | same |

b2 SAY: "So they move one access point, four meters along the corridor, to where it can reach the room without crossing that wall. Then they measure again. Minus sixty-four. Is that enough for a phone call in there? Minus sixty-four is closer to zero than minus sixty-seven, so yes."
| cue | said | desktop | phone |
|---|---|---|---|
| «move» | move one AP | the AP slides along the corridor | same |
| «four» | 4 meters | a tape measure "4 m" under its path | same |
| «reach» | reaches the room | its waves enter 218 past the wall | same |
| «again» | measure again | the walker returns; the shading redraws | same |
| «sixty-four» | −64 dBm | "−64 dBm" replaces "−78 dBm" | same |
| «enough→enough2» | is that enough? | a deskphone with "?" in the room | same |
| «closer→closer2» | closer to zero | the pill −64 moves up | same |
| «sixty-seven» | better than −67 | a small ladder: −64 above the −67 line, drawn whole | same |
| «yes» | yes | a ✓ on the room (sfx chime), drawn whole | same |

b3 SAY: "Last, the active survey. Somebody walks the corridor on a Wi-Fi call, and the call stays clear. And then the heat maps go in the binder, because they're the baseline. When somebody says the Wi-Fi was better last year, you can measure again, and compare."
| cue | said | desktop | phone |
|---|---|---|---|
| «active» | the active survey | a person with a phone walks the corridor | same |
| «corridor→corr3» | the corridor | the corridor glows | same |
| «clear» | the call stays clear | an even sound wave beside them | same |
| «binder» | into the binder | the plan shrinks into a page and drops into the Binder | same |
| «baseline» | the baseline | the page's tab reads "baseline" | same |
| «better→bett3» | better last year | a speech bubble "it was better" | same |
| «compare» | compare | an old and a new plan side by side, drawn whole | same |

b4 SAY: "And survey again when the building changes: a new wall, new metal shelves, or a room with a new job. A heat map is like each document today. It's true on the day you make it."
| cue | said | desktop | phone |
|---|---|---|---|
| «wall» | a new wall | a wall rises on the plan | same |
| «shelves» | new shelves | a shelf appears | same |
| «job» | a room with a new job | a room's name changes | same |
| «true» | true on the day | the old page gets an amber "out of date"; tracker slot 6 fills | same |
- Motion: shading spreading, waves ending at a wall, an access point moving, a number changing. Longest quiet ≤ 12 words.
- Phone: the plan y 100–420, numbers on opaque pills in the rooms.
### 24 · final — The same night, with the binder (`night-binder`, new; HqNight, Binder, DocSheet, RackElevation slice, SmallNet, Ticket)
Set from frame 1: `open`'s first frame: HqNight at full size, clock "2:00", floor 2 dark with its red dot, three plain closet doors, the person at the street door, now holding the **Binder** (full, six tabs). NightBoard's four cards wait at 35% in the lower lane.

b0 SAY: "So, back to two in the morning. The same storm. The same technician, who has still never been inside this building. But this time, there's a binder."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | 2 a.m. | the clock "2:00" pulses | same |
| «storm» | the same storm | floor 2 goes dark | same |
| «technician» | the same technician | the person at the door | same |
| «never» | never been inside | the "?" over their head | same |
| «binder» | a binder | the Binder opens, its six tabs fan out (sfx pop), drawn whole | same |

b1 SAY: "Which closet? The physical diagram: the second floor hangs off IDF-2, the storeroom in the middle of the floor. Which box? The rack diagram: U five. And what's it plugged into? The layer one diagram: gig zero slash one, over fiber, to CoreSW. That's the first question answered, before they've even parked the car."
| cue | said | desktop | phone |
|---|---|---|---|
| «physical» | the physical diagram | its page slides out; two plain doors fade, the middle one is named "IDF-2" | same |
| «storeroom» | the storeroom | the closet glows; a dotted path from the street door to it | same |
| «rack» | the rack diagram | its page slides out; IDF-2's bars show, U5 glows | same |
| «layer» | the layer 1 diagram | its page slides out; the backbone draws down to CoreSW | same |
| «CoreSW» | to CoreSW | CoreSW glows, "Gi0/2" | same |
| «answered» | question 1 | card 1 "Which closet?" gets "IDF-2, U5" and a ✓ | same |
| «parked→park1» | before they park | a small car outside, drawn whole | same |

b2 SAY: "At the closet, the switch has power, but it came back without its settings. So the layer two page says what this line should carry: VLANs ten, twenty, and fifty. And there's a backup, from last night, to put back. How a switch can lose its settings, and why that backup exists, is next class."
| cue | said | desktop | phone |
|---|---|---|---|
| «power» | it has power | the person is at IDF-2; the switch's power light is on, its ports dark | same |
| «settings» | without its settings | an empty ConfigCard beside it (desktop (700, 150)) | (400, 150) |
| «carry» | what the line carries | the backbone's chips "10 · 20 · 50" | same |
| «backup» | last night's backup | a filled ConfigCard "backup · last night" slides over the empty one | same |
| «lose» | how it lost them | card 2 "What settings?" gets a "next class" tag | same |
| «exists» | why the backup exists | the tag pulses, drawn whole | same |

b3 SAY: "And if the switch had been dead? Then the inventory page: its serial number, and a contract with replacement on the next business day. One short call. And the address page says it's dot three, so the new switch gets the same address as the old one. That's the third question."
| cue | said | desktop | phone |
|---|---|---|---|
| «dead» | what if it was dead? | what-if: the switch greys, amber outline | same |
| «inventory» | the inventory | its page slides out; "serial ▮▮▮▮" and "next business day" | same |
| «contract→contr3» | the contract | "next business day" glows | same |
| «call» | one short call | a phone, 1 s | same |
| «address» | the address page | the IPAM page slides out: ".3 · IDF2SW" | same |
| «same» | the same address | a ghost new switch takes the tag "10.61.10.3" | same |
| «third» | question 3 | card 3 "Who replaces it?" gets "contract + serial" and a ✓, drawn whole | same |

b4 SAY: "And two pages stay in the binder. The SLA, because the internet line did nothing wrong tonight. And the wireless survey, because nobody moved a wall. That's a skill too: knowing which page you don't need."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | two pages stay | the two last tabs glow on the binder | same |
| «SLA» | the SLA | its tab, with the internet line working at the MDF | same |
| «survey» | the wireless survey | its tab; the floor's walls glow, unmoved | same |
| «moved→mov4» | nobody moved a wall | the walls glow once | same |
| «need» | which you don't need | both tabs tuck back in, drawn whole | same |

b5 SAY: "Two forty. The second floor's lights come on. Forty minutes, and the technician writes down what was wrong and what they did, and closes the ticket. Nobody was a genius tonight. Weeks ago, on a quiet afternoon, somebody wrote down what we have. After Lab thirty-eight, that somebody is you."
| cue | said | desktop | phone |
|---|---|---|---|
| «forty» | 2:40 | the clock runs to "2:40" | same |
| «lights» | floor 2 is back | floor 2 lights room by room (sfx chime) | same |
| «writes» | writes it down | a **Ticket** opens, two lines type | y 504 |
| «closes» | closes the ticket | the stamp "CLOSED · 40 min" lands | same |
| «quiet» | on a quiet afternoon | the building in daylight for a moment, a person with a pencil in the storeroom | same |
| «thirty-eight» | Lab 38 | a "Lab 38" tag on the binder, drawn whole | same |
- Motion: pages sliding out of the binder onto the building, one per question; the floor lighting room by room. Longest quiet ≤ 12 words.
- Phone: the building y 100–492; the sliding page takes a slot at y 500–640 in place of the question cards, which return for their ✓.
### 25 · next — The map, done (`part-map` closing)
visual: `CHAPTER_3_1_MAP`, current 0, doneCues ['d1' … 'd6'], moveCue 'move', nextItemCues ['n1' … 'n5'], brightenCues { done0: 0, break1: 1 }.

b0 SAY: "Here's the map again. Today: four kinds of diagram, the same network by layer, the inventory, IP addresses, service-level agreements, and wireless surveys. All six done."
| cue | said | desktop | phone |
|---|---|---|---|
| «map→here» | the map | the cards | Part 1's card open |
| «four→d1» | four kinds of diagram | tick on item 1 | y 220 |
| «layer→d2» | by layer | tick item 2 | y 254 |
| «inventory→d3» | the inventory | tick item 3 | y 288 |
| «addresses→d4» | IP addresses | tick item 4 | y 322 |
| «service-level→d5» | service levels | tick item 5 | y 356 |
| «wireless→d6» | wireless surveys | tick item 6 | y 390 |
| «done→done0» | all six done | the card glows, drawn whole (sfx pop) | same |

b1 SAY: "Next class: changing all of it without breaking it. When equipment reaches its end of life. How to update software safely. Then change management, and configuration management. And finally, which document or process fits which situation."
| cue | said | desktop | phone |
|---|---|---|---|
| «Next→move» | next class | "You are here" moves to Part 2 | Part 1 folds, Part 2 opens |
| «breaking→break1» | without breaking it | Part 2's card brightens | same |
| «life→n1» | end of life | "End of life, end of support" | in the open card |
| «software→n2» | update software | "Software updates" | in the open card |
| «change→n3» | change management | "Change management" | in the open card |
| «configuration→n4» | configuration management | "Configuration management" | in the open card |
| «document→n5» | which document or process | "Which document, which process" | in the open card |
- Motion: a tick per topic, the move, a light per next topic. Longest quiet ≤ 12 words.
- Phone: Part 1's card with its six ticks, then Part 2's card with its five topics.
### 26 · homework — Homework (`class-plan` homework, with the lab panel)
visual: see "Class plan rows".

b0 SAY: "That's today's class. Your homework is about an hour and forty minutes, so split it over two evenings. Evening one: read pages one to seven, about fifty minutes. On page three, flip through the layer views. And on page six, guess before you type a number into the uptime calculator."
| cue | said | desktop | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows at 35% | same |
| «forty→half0» | 1 h 40 min | the header sub shows | same |
| «evenings→evenings0» | two evenings | the sub pulses | same |
| «seven→p» | pages 1–7 | the pages row lights | y 118 |
| «fifty→fifty0» | about 50 minutes | "Evening 1 · about 50 min" types | same |
| «flip→flip0» | the layer views | "p3: layer views" types | same |
| «six→panel0» | page 6 | the lab panel's outline draws, items at 35% | panel y 356–646 |
| «guess→guess0» | the calculator | "p6: guess, then type" types | same |
| «calculator→calc0» | the calculator | the pages row pulses, drawn whole | same |

b1 SAY: "Evening two is Lab thirty-eight, Draw It Three Ways, about fifty minutes. It opens the file you saved at the end of Lab thirty-seven, brightwater two dash four dash healthy. First, save a copy as brightwater three dash one dash docs, because the next lab opens that one."
| cue | said | desktop | phone |
|---|---|---|---|
| «thirty-eight→l38» | Lab 38 | the lab row lights | y 198 |
| «fifty→d38» | about 50 minutes | "Evening 2 · draw what's there" types | same |
| «file→file1» | the saved file | the row pulses | same |
| «saved→sv1» | the end of Lab 37 | the row glows | same |
| «healthy→o38» | 2-4-healthy | "opens brightwater-2-4-healthy.pkt" types | "opens …2-4-healthy.pkt" |
| «copy→saves1» | save a copy | "saves brightwater-3-1-docs.pkt · Lab 39 opens it" types | " · saves …3-1-docs" |
| «next→keep1» | the next lab | the row pulses | same |

b2 SAY: "You'll ask CoreSW and IDF2SW what's plugged in where, and draw layer one. Then VLANs and trunks for layer two, and subnets and gateways for layer three. After that, an inventory table, an address sheet, and at the end you trace Floor2PC through every page you made."
| cue | said | desktop | phone |
|---|---|---|---|
| «plugged→i1b» | step 1: layer 1 | "1 · Layer 1: what's plugged in where" | y 416 |
| «VLANs→i2b» | step 2: layer 2 | "2 · Layer 2: VLANs, trunks" | y 447 |
| «subnets→i3b» | step 3: layer 3 | "3 · Layer 3: subnets, gateways" | y 478 |
| «inventory→i4b» | step 4: inventory | "4 · Inventory table (on paper)" | y 509 |
| «address→i5b» | step 5: the address sheet | "5 · Address sheet (on paper)" | y 540 |
| «trace→i6b» | step 6: trace a PC | "6 · Trace Floor2PC through all of it" | y 571 |
| «page→pg2» | every page you made | item 6 glows, drawn whole | same |

b3 SAY: "Two things to know about the switches. Show CDP neighbors only lists network gear, so the PCs and servers won't be there. For those, use show interfaces status. And IDF2SW will ask for the passwords you set in Lab thirty-seven. The lab's text repeats them."
| cue | said | desktop | phone |
|---|---|---|---|
| «switches→know3» | the switches | the panel's outline pulses | same |
| «CDP→n1b» | CDP: network gear only | note 1 "PCs aren't in CDP: show interfaces status" | y 602 |
| «gear→gear3» | network gear | item 1 glows | same |
| «PCs→pcs3» | not the PCs | note 1 glows | same |
| «status→stat3» | show interfaces status | item 1 glows again | same |
| «passwords→pw3» | IDF2SW's passwords | the lab row pulses | same |
| «repeats→rep3» | the text repeats them | the panel's outline pulses, drawn whole | same |

b4 SAY: "And two about the inventory. When it asks for IDF2SW's place in the rack, write U five, from today's class. And if you don't know when a warranty ends, write unknown. Don't guess. An honest unknown tells the next person what to find out."
| cue | said | desktop | phone |
|---|---|---|---|
| «inventory→inv4» | the inventory | item 4 glows | same |
| «five→n2b» | U5 | note 2 "IDF2SW: U5 · no date? Write unknown" | y 629 |
| «warranty→war4» | a warranty date | an empty cell beside item 4 | same |
| «unknown→unk4» | write unknown | note 2 glows | same |
| «guess→gs4» | don't guess | the row pulses | same |
| «person→per4» | the next person | item 6 glows | same |

b5 SAY: "Leave the chapter quiz until after next class, because it covers both parts. Next time, somebody types one short command at ten in the morning, and the whole second floor goes quiet. I'll see you there."
| cue | said | desktop | phone |
|---|---|---|---|
| «quiz→quiz5» | the quiz later | the "Next class" row's outline pulses | y 278 |
| «Next→next» | next class | "Next class: video part 2" lights | same |
| «parts→parts5» | both parts | the pages row and the "Next class" row pulse | same |
| «command→cmd5» | one short command | " · starts with one short command" types | "First: one short command" |
| «quiet→there5» | the floor goes quiet | the row pulses | same |
- Motion: rows, six steps, two notes on their words. Longest quiet ≤ 12 words.
- Phone: rows y 118 / 198 / 278; items y 416 + 31 n; notes y 602 / 629.

## Class plan rows (Part 1)
**plan (intro):** as in scene 4; heights and options in "The class-plan rows of both parts".

**homework:** rowCues ['p', 'l38', 'next']; previewRows: true; sub { d: 'About 1 h 40 min · 2 evenings', p: 'About 1 h 40 min · 2 evenings' }, subCue 'evenings0'; pagesDesc [['Evening 1 · about 50 min', 'fifty0'], ['p3: layer views', 'flip0'],
['p6: guess, then type', 'guess0']]; lineCues { l38: { desc: 'd38', opens: 'o38' } }; labDesc { 'ch3-1-draw-it-three-ways': "Evening 2 · draw what's there" } (28); videoShort { 2: 'Changing it safely' }; rowPulse { calc0: 'p', file1: 'l38', sv1: 'l38', keep1: 'l38', pw3: 'l38', gs4: 'l38', quiz5:
'next', there5: 'next', parts5: 'p' }; descAppend { l38: { d: [['saves brightwater-3-1-docs.pkt · Lab 39 opens it', 'saves1', 1]], p: [[' · saves …3-1-docs', 'saves1', 1]] }, next: { d: [[' · starts with one short command', 'cmd5']], p: [['First: one short command', 'cmd5', 1]] } }; phoneOpens { l38: 'opens …2-4-healthy.pkt' };
rowDesc { next: { p: ['Changing it safely', ' '] } }; labPanel { lab: 'ch3-1-draw-it-three-ways', title: "What you'll do in Lab 38", titleCue: 'i1b', outlineCue: 'panel0', previewItems: true, items: [["1 · Layer 1: what's plugged in where", 'i1b'], ['2 · Layer 2: VLANs, trunks', 'i2b'], ['3 · Layer 3: subnets, gateways', 'i3b'],
['4 · Inventory table (on paper)', 'i4b'], ['5 · Address sheet (on paper)', 'i5b'], ['6 · Trace Floor2PC through all of it', 'i6b']], notes: [["PCs aren't in CDP: show interfaces status", 'n1b'], ['IDF2SW: U5 · no date? Write unknown', 'n2b', 'inv4']] }.
Item numbers are the lab's own steps (checked against network-plus-guide.js). An item glow (`gear3`, `pcs3`, `inv4` …) uses the item's glow cue where teach.js has one; otherwise the row pulse stands in. No footNote (none is drawn under a labPanel).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
| Beat | Question | Answer (spoken in) | Why it is worth a pause |
|---|---|---|---|
| layers b5 | A working switch is missing from the layer 3 page. Why? | It doesn't route (layers b6) | It is quiz 4, and it separates "has an address" from "is a hop" |
| ipam b5 | .41, .6 or .12 for the printer? | .12 (ipam b6; .41 and .6 are ruled out aloud) | It is Lab 38 step 5's decision |
| fifty b1 | 50 minutes down: is the promise broken? | No: 30 count (fifty b2, as three steps) | It is quiz 24 |
All other questions in the narration are answered inside their own beat.

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz or the page checks; answers spread C, A, D, B, C)
1. The label on a wall jack is gone, and you need to know which switch port it goes to. Which document do you open? A layer 3 diagram · B SLA · **C cable map** · D heat map. Rewatch `closer`.
2. A drawing shows two subnets with CoreSW's gateway address in each, and no port numbers. Which is it? **A layer 3 diagram** · B layer 1 diagram · C rack diagram · D cable map. Rewatch `layers`.
3. The firewall still passes traffic, but it hasn't learned a new attack for two months. What most likely lapsed? A its warranty · B its perpetual license · C the SLA · **D its signature subscription**. Rewatch `license`.
4. A provider's SLA is 99.9% a month, windows excluded. It was down 25 minutes in the window and 40 outside it. What now? A Broken: 65 minutes · **B Kept: 40 is less than 43.2** · C Broken: any daytime outage counts · D Can't tell without a year of data. Rewatch `fifty`.
5. Two spots measure −58 dBm and −74 dBm. Which is ready for a voice call? A the −74 one, the bigger number · B both · **C the −58 one: closer to zero** · D neither. Rewatch `signal`.

## Lessons applied (docs/video-review-panel.md and the brief, up front)
| Lesson | Where this plan applies it |
|---|---|
| A video about paperwork turns into typed lists | A document does something in each content scene: four hand a fault along (trace), one filters three sites (flaw), one stops a duplicate (ipam), one loses "soon" (sla). Only `agreements` is a plain card table, and each row has a picture |
| Cues on the last words never finish | 80+ rows on a beat's last four words are marked "drawn whole"; typed text sits earlier (check.mjs) |
| Spoken count = drawn count | four families / cards, four documents, six binder pages (tracker, tabs, map), three computers, four relatives + the SLA = five cards, three surveys, four storm questions, two notes about switches and two about the inventory |
| Overstatements | "usually still costs extra", "features can stop working", "usually less formal", "nearly everything on that page", "a common target", "good enough for", "barely gets through"; the independence condition is a beat of its own (links b2) |
| An analogy's break must clarify | The pizza's break is the point of its own beat (sla b3): the credit is small next to the loss, so the second link is still your job; links b0–b3 pays that off |
| Say the WHY the exam tests | why layers are split (layers b7), why IDF2SW is missing (b6), why negative numbers (signal b1), why diagrams need an NDA (agreements b2), why the window doesn't count (fifty b1–b2) |
| No term before it is explained | dBm before heat maps; CDP was chapter 1.6 and gets its meaning again in one line; "maintenance window" is explained where it is first said (fifty b1); "backup" and "settings" are plain words until Part 2 |
| Announce simplifications when drawn | the 0.1% sliver is tagged "drawn bigger"; the building "not to scale"; the inventory's unknown facts are gray bars; the flaw is "the chapter's example" |
| A picture must stay true to all definitions in the scene | diagrams: the two PCs downstairs stay side by side in the building while the ovals separate them, on both layouts; surveys: passive waves only come in, active go both ways |
| Red only for a real fault | the dark floor, two devices on one address, both links dug up, the Wednesday outage, "no address". What-ifs (dead switch, one trench) are amber until the fault happens in them |
| One long beat hides two ideas | no beat is over 65 words; ipam's page and its question, and homework's four things, were split in the plan |
| Homework uses Packet Tracer's names | CoreSW, IDF2SW, Floor2PC, `show` commands; CDP's missing PCs and the U5 gap in the lab text are said aloud |
| Say what is worth memorizing | "learn one line" (nines b3), "learn minus sixty-seven" (signal b3), "don't learn the whole table" |
| Phone reading | documents show one row in focus; `drawn on phone` places in each Set; label boxes checked by script |

## Motion plan check (counted, not estimated)
- check.mjs on this file: 0 problems; no stretch over 12 words (≈ 5 s) without a cue anywhere, scene joins included; no beat over 65 words; no phone subtitle block over 38 characters.
- Pin beats (5) keep the scene behind the scrim moving with two to four glows each.
- Each scene's main movement is named in its "- Motion:" line. The stillest candidates for the preview pass: layers b2 (small blinks), agreements b0–b1 (cards), sla b6 (rows): their rows' pictures must move, not only type.

## Pronunciation watch-list (Part 1, in context)
The shared list, plus these sentences to phonemize whole: "forty-three thousand two hundred minutes"; "point zero zero zero one percent"; "minus sixty-seven d B m" / "twenty-five d B"; "F A zero slash one" / "gig zero slash two to gig zero slash one"; "Fifteen two four is older than fifteen two seven" / "running any version older than
fifteen two seven" (never "fifteen thousand"); "a thirty-five sixty"; "panel two A, port one" (the "eh" fix); "An honest unknown"; "who has dot forty" (dot, not "point"); "lined with lead" ("led"); "the EULA" ("yoo-la"); "an SLA" / "an RMA" / "an NDA" / "an MOU"; "RSSI"; "show IP route" ("root" or "rowt": keep chapter 2.1's);
"two-fourteen", "two-eighteen"; "Around the clock with four-hour replacement"; "the record" (noun). "read" is present tense in "let's read one row", "read ours", "read pages one to seven".

## Component changes (shared code)
None planned in teach.js or KIT. If an item glow in the lab panel needs a cue per item, 2.4 already passes a fourth value in `items` for that ('main3'): use it. Everything new lives in np-3-1.js and np-3-1a–c.js.

## New components (build risk and what each reuses)
| Component | File | Reuses | Risk |
|---|---|---|---|
| DocSheet, DocIcon, Binder, BinderTracker, NightBoard, SmallNet, HqNight, Ticket, ConfigCard | np-3-1.js | FeatureTracker, Building, OnPill, TypedLines | DocSheet is in 9 scenes: lint it alone with the longest rows ("performance · < 30 ms, < 0.1%") on both layouts first |
| `night-open`, `night-binder` | a, c | HqNight, NightBoard, Binder | The building + the board + a sliding page on phones: y 100–492 + 500–640 only |
| `paper-families` | a | NightBoard, Binder | the lines from the board to the cards (desktop only) |
| `two-diagrams` | a | buildingGeo at 0.55 | labels don't scale: names on pills beside the small building; three PCs fly between two coordinate systems |
| `rack-cable` | a | RackElevation, WallJack | tags folding into rows |
| `four-docs` | a | DocIcon, RackElevation slice, SmallNet hull | four mini documents on one stage |
| `layer-three-views` | b | SmallNet | b7's clutter pile overlaps on purpose: baseline it by eye |
| `ask-switches` | b | SmallNet at 0.55, a terminal card (np-1-4 LogLines) | phone lanes: 19-unit command names on two lines |
| `asset-record`, `license-support`, `flaw-search` | b | DocSheet, RackArt, Firewall, SiteBox | the week strip and the seats row are small new drawings |
| `ipam-duplicate`, `ddi-tool` | b | DocSheet, np-1-7 AddrGrid | the flipping stream must stop with the beat |
| `sla-contract`, `uptime-steps`, `two-links`, `fifty-minutes`, `agreement-cards` | c | DocSheet, StoryGlyph | the comma jump; the calendar has 30 numbered cells (Sundays = one column) |
| `signal-ladder` | c | Dev, np-2-4 Thermo's idea | phones: right labels start at x 320 |
| **FloorPlan** (+ HeatShade) | c (local) | np-2-3 antenna arcs | rooms 214–221 along a corridor, IDF-2 between the groups; the X-ray room is a room beside 218 with its own wall; shading = one hue in three densities + hatching. If Part 2 needs a floor plan, move it to np-3-1.js |

## For the build (checks the plan can't settle)
1. Build np-3-1.js first (both parts wait for it): DocSheet, SmallNet, HqNight, NightBoard, then the rest.
2. An open-ended loop over time (blinking links, the swinging stream, the walking person) stops at the current time and accepts an infinite `since`.
3. No made-up serial, contract or phone number anywhere: gray bars.
4. FloorPlan: the closest access point must really be the one behind the X-ray wall, and after moving 4 m its line to 218 must miss that wall, on both layouts.
5. The Wednesday and Sunday cells must fall on real columns of the drawn calendar; one Sunday, one Wednesday.
6. The BinderTracker's six slots fill in: trace b5, commands b4, flaw b3, ddi b3, fifty b3, heatmap b4. `agreements` comes after slot 5 fills and shows slot 5 as taught.
7. `open`'s first frame and `final`'s first frame are the same drawing except the binder.
8. Record, then rerun the gaps with real word times (words here are counted at 2.5 a second).

## Notes for Part 2 (decisions settled by this file)
1. The storm's four questions are on `NightBoard`; 2 ("What settings?") and 4 ("What changed?") are tagged "next class" and are Part 2's to answer (backup + golden configuration; the change ticket). `final` says the switch "came back without its settings" and that how this happens is next class: Part 2's running / startup scene should say
that this is what happened (settings never saved are gone after a restart) or another clear cause.
2. `flaw` ends with "one switch, CoreSW … how you install that fix without breaking anything is next class": the software scene can start there. No version for CoreSW was shown.
3. Part 1's homework teases your cold open without its mechanism: "somebody types one short command at ten in the morning, and the whole second floor goes quiet".
4. The final's clock (2:00 → 2:40), IDF-2 "in the middle of the second floor", panel 2A at U7 and IDF2SW at U5 are fixed for both parts.
5. EULA, MOU, NDA and AUP are taught here (agreements); quiz 23 and 24 are answered here. The quiz has 24 items.
6. Board card 4 is spoken "what did I change?" but reads **"What changed?"** (the longer text doesn't fit a 212-wide card): use the shared label in versions, final and which.
7. Your requests R1–R5 are in the shared specs (6–9); R6's three chips match this part's final numbers. The alignment list has your P2-1, P2-2 and P2-5 as rows 8–10.
8. SmallNet's uplink with the allowed list is ready for the `allowed vlan 70` mistake ([P2] `trunk.dropped`).

## Self-check against the build rules (docs/video-build-standard.md)
- [x] Structure: cold open with a wrong instinct → title → map → plan → content → payoff → closing map → homework.
- [x] A cue for each named thing; keys scene-scoped; every sfx on a cue; check.mjs clean.
- [x] Three spoken guesses, each answered aloud in the next beat.
- [x] All 13 leaf bullets, 14 of 24 quiz items (1–12, 23, 24) and Part 1's rows of the matching items mapped to beats.
- [x] Every figure computed (p1-nums.py); every address, port and room from the chapter or the labs.
- [x] Label boxes of 33 frames checked by script (l31/p1-layout.py): no overlaps, nothing within 23 units of the frame edge. Small pictures, flying objects and the FloorPlan were NOT boxed: the builder settles them with the preview.
- [ ] Not done here: phonemizing, a second pair of eyes (the plan panel).

## Review log
- **DRAFT v1** (this version). Fixed while writing: ipam's page and question split (one beat was 66 words); the EULA moved from the license scene to the agreements scene (it was taught twice); the support example starts on Friday morning (a Friday-night call may not count as that business day); "Lead … blocks Wi-Fi" softened, because the
survey did measure −78 dBm; the storm card reads "What changed?" (the longer question didn't fit its card).
