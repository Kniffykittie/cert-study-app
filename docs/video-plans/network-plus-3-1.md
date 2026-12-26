# Network+ chapter 3.1, Part 1 "Knowing what you have" — video plan (+ the sections shared with Part 2)

**Status: v2, APPROVED (2026-12-26; plan review round 1 applied, see the Review log)**

**Approved with v2:** the `footNotes` under a `labPanel` change in teach.js, and Part 2's additive requests R7 (Ticket `strip` box override) and R9 (four chips 2 × 2 past the door on phones).

Shared sections first (Part 2 `network-plus-3-1b.md` references them by name), then Part 1's own plan.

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
- **(new) Documents look like documents.** Every document is a `DocSheet` (a page with a folded corner, an icon and a title) or a `Ticket`; it never holds more rows than its box (`maxRows`; older rows fold), and on phones one row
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
- Exam pins are narrated BeatCards (`pin: { type: 'exam' }`, `say` starts "On the exam:"), **always `at: 'bottom'`**. The card covers desktop y ≈ 316–500 and phone y ≈ 290–650 (measured on 2.4's frames), so **on a pin's first word the picture it names moves into the free band: desktop y 84–300, phone y 84–280.** No tracker slot fills under a pin; it fills in the beat before. Sound effects point at cue keys: `pop` cards and chips, `tick` list steps, `click` a plug, `chime` payoffs
  only, `buzz` a real failure only. No teacher marks are planned.
- **Headquarters is always the same building** (2.4's `Building`): two floors, IDF-2 in the middle of the second floor, the MDF on the first floor. "Not to scale" stays in its corner while it is on.

### Spoken-number and vocabulary conventions (both parts)
- Percentages: "ninety-nine point nine percent", "ninety-nine point nine nine", "point one percent". Minutes: "forty-three point two minutes", "forty-three thousand two hundred minutes".
- Signal: "minus sixty-seven d B m" (on screen −67 dBm), "twenty-five d B". Addresses: "ten dot sixty-one dot ten dot forty", then "dot forty". Versions: 12.2(55) is said **"twelve two fifty-five"**, 12.2(44) "twelve two forty-four", 12.1 "twelve one"; CoreSW's own is "an older twelve two release", never a number.
- Ports: "F A zero slash one" (on screen Fa0/1), "gig zero slash two" (Gi0/2). Panel ports: "panel two A, port one" (2A-01). Rooms: "room two-fourteen", "room two-eighteen". Rack: "U five".
- **Part 1 defines (Part 2 uses without re-teaching):** the four families, physical / logical / rack diagram, cable map, layer 1 / 2 / 3 diagram, asset inventory, asset tag, CMDB, perpetual and subscription license,
  warranty, support contract, next business day, RMA, EULA, IPAM, SLA, response vs resolution, maintenance window (as "the hours agreed in advance for planned work"), service credit, MOU, NDA, AUP, heat map, dBm. **Exam words spoken where they are taught:** static, excluded, scope (ipam), latency (sla), throughput (surveys), certifier (closer), site survey (surveys).
- **Part 1 names but does not teach** (Part 2 does): end of life, change ticket, backup and golden configuration (final scene: "that's next class"), software update. It never says EOS, CAB, backout, drift, startup
  or running configuration, and it says only that the storm switch came back **"with settings missing"** (never "without its settings"): Part 2's config scene explains it (changes that were never saved).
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

### Shared drawings — np-3-1.js (both parts; one spec each, Part 2's points marked [P2]; v2)
`src/components/guide/lessonAnims/np-3-1.js`. Each is linted ALONE first (desktop + phone, every state, the longest text either part gives it) and its props frozen before any scene file is built.
Reused as they are: np-2-4 **Building / buildingGeo**, **RackElevation / rackGeo**, **OnPill**, **ShopGlyph**, **runPts**; np-1-8 **FeatureTracker**, **textW**; np-2-3e **Pill**, **TLine**, **Glow**, **TypedLines**, **PersonGlyph**, **OkDot**;
np-1-6 **StoryGlyph**, **Dev**, **Lt**, **partialPts**; np-1-2 **Glyph**; np-1-4 **LabStrip**, **LogLines**; np-2-2 **WallJack**; KIT (Check, XBadge, Burst, Ring, Arrow, typed, tint).
**A box [x0, y0, x1, y1] is the whole footprint, hero and label together.** Nothing of any drawing goes outside its box; the layout script checks boxes, not only text.

**1 · DocSheet** (+ `docGeo(P, { box, rows, pitch, keyW })`): one page of paperwork. An opaque `--surface` page with a 2-unit border, a 22-unit folded corner top right, a header band (40 high) with a DocIcon
at the left and the title (22 / 800; phone 20), then rows.
Props: `P, o, box, kind (DocIcon), title, titleP, rows [{ k (label, --text-secondary), v (value), p (0..1 types both), hi, o, warn (amber left bar + amber "?"), strike, ok (✓ at the right end), bars (0..1:
the value is gray bars, a fact we don't show), lines: 1 | 2 (2 = value under the label) }], pitch, keyW, focus (phone: the row index at full strength, the others 45%, tint only, never extra height), tab, hi (whole page glows), dogeared (0..1), stack (0..2 pages behind it), dim, children`.
Defaults: desktop pitch 42, keyW 190; phone pitch 50 (`lines: 2` → 62), **`dense` = 38**, keyW 150. Text 20 / 700, phone 19 / 700; the first baseline is y0 + 72 (dense y0 + 66). `maxRows` = `floor((y1 − y0 − 72 − 12) / pitch) + 1`, returned by `docGeo`; the component logs when a scene types more. **Two ways to stay inside it:** `fold { rows, text, p }` (finished rows collapse into ONE line, e.g. "hardware ✓ 6 facts") and, on phones, `window: 4` (only four rows show; older ones scroll up and out as new ones type).
**`feature`** gives each kind of page one mark seen at a glance, so seven pages don't look alike: `cablemap` = a cable drawn through the rows' left edge · `inventory` = a barcode sticker on the edge · `ipam` = its lower half is the tile strip · `sla` = a signature line with two parties at the foot · `sheet` = spreadsheet grid lines (ddi).
**[P2]** `fields` typed by a form (blank dashed lines until p > 0), `signed { text, p }` (a signature line at the foot).

**2 · DocIcon({ kind, x, y, s, o, hi, c })**: 40 × 48 units, a small page with the kind's mark: `physical` (a floor plan), `logical` (two joined ovals), `rack` (a rack), `cablemap` (a cable between two boxes), `layers` (three offset
lines), `inventory` (a tag with a barcode), `ipam` ("10." and a grid), `sla` (a stopwatch on a line), `heatmap` (a hatched floor plan), **[P2]** `ticket`, `config`, `golden` (a config with a star), `backup` (a config with a disk), `runbook`,
`calendar`. Used on every DocSheet header, on the binder, in `final`, and in **[P2]** `which`.

**3 · Binder({ P, x, y, form: 'closed' | 'open' | 'lane', pages [{ kind, p, o, hi, out (0..1: it slides up out of the binder) }], label })**: a ring binder with six page tabs; the object the Part 1 class fills. `closed` 60 × 70 (in a person's hands) or 120 × 140;
`open` 360 × 220 (desktop centre (480, 270), phone (270, 300)); **`lane`** = flat, six tabs side by side: desktop 420 × 72 centred (480, 478), phone 484 × 96 centred (270, 572), a tab 68 / 76 wide with its DocIcon.

**4 · BinderTracker({ P, fill, teaching, pPillO, laneO, pulse, o })** = FeatureTracker with `n: 6`, `slots: BINDER_SLOTS = ['Four diagrams', 'Diagrams by layer', 'Asset inventory', 'IP addresses', 'Service levels', 'Wi-Fi survey']`, `noun: 'pages'`, `pillK: 0.58`,
`swap: 'seq'`, `layout: 'line'`, `pLayout: 'dots'`, `pPill: 'lane'`. A slot fills on the last content beat of its topic. **[P2]** Part 2 makes its own tracker (own slots, own noun) the same way.

**5 · NightBoard({ P, o, form, at, cards [{ p, hi, ans (text), ansP, ok, next (0..1: the answer line reads "next class") }] })**: the storm's four questions, **the same four texts in both files: 1 "Which closet?" · 2 "What settings?" · 3 "Who replaces it?" · 4 "What
changed?"** (never "What did I change?" on screen: it doesn't fit). A card: a number in a circle, the question (20 / 800; phone 19), one line under it for the answer or "next class" (--text-secondary).
| form | desktop | phone | for |
|---|---|---|---|
| `row` / `stack` | four cards 212 × 56 at x 36 + 224 n, y 446–502 | 2 × 2, 238 × 56, x 28 / 274, y 512 / 578 | open, families |
| `single` (only the card in `cards` with p > 0; default place) | [374, 446, 586, 502] | [151, 552, 389, 608] | Part 1 final; **[P2]** versions, final |
| `single` + `at [x0, y0]` | the scene's own place, 212 × 56 | 238 × 56 | whenever the default covers what the card talks about |
**`nums [{ card, to [x, y], p }]`**: a card's number circle lifts off and docks somewhere else in 0.6 s (families: on the family card that answers it). No lines are ever drawn from the board.
Rule: the board is never on a page, a card or a building it refers to. A scene that has anything else in the lower lane uses `single`.

**6 · SmallNet({ P, t, reduced, o, geo, k1, k2, k3, nodes, links, ports, media, vlans, trunk, hulls, hole, dark, printer, hi, dim, children })** (+ `smallGeo(P, geo)`): the chapter tool's network (`layer-views`). `k1 / k2 / k3` 0..1 = the layer 1 / 2 / 3 dress. **Switch names sit ABOVE the switch (−42), PC names below (+44)**, so no link runs through a name. The uplink's label sits under its line and its chips on a second line below it; only the port pills are on the line. (Changed after the motion review; `pane` on phones is the one exception: a flat row, names below.)
| geo | desktop | phone | used by |
|---|---|---|---|
| `full` | CoreSW (330, 210), IDF2SW (680, 210), StaffPC2 (220, 370), ExamPC2 (440, 370), Floor2PC (680, 370); names y 168 / 414; uplink label (505, 246), port pills on the line (405, 217) / (605, 217), chips (505, 272) | CoreSW (150, 190), IDF2SW (410, 190), StaffPC2 (80, 390), ExamPC2 (220, 390), Floor2PC (410, 390); names y 148 / 434; uplink label (280, 226), port pills on the line (222, 197) / (336, 197), chips (280, 252) | layers; **[P2]** window, replaces |
| `l3` (the PCs slide here when `k3` rises) | CoreSW (480, 200), StaffPC2 (180, 370), Floor2PC (320, 370), ExamPC2 (730, 370); hulls [90, 300, 410, 440] and [570, 300, 890, 440]; subnet labels y 290; gateway addresses on the hull links (340, 252) / (600, 252); `hole` (IDF2SW's empty dashed place) (740, 210) | CoreSW (270, 180), StaffPC2 (96, 390), Floor2PC (232, 390), ExamPC2 (426, 390); hulls [28, 310, 320, 446] and [340, 310, 512, 446]; labels y 300; gateways (140, 262) / (408, 262); `hole` (430, 190) | layers b4–b6 |
| `flat` | CoreSW (140, 150), IDF2SW (370, 150), names y 112; StaffPC2 (90, 252), ExamPC2 (210, 252), Floor2PC (370, 252), names y 294; uplink label (255, 182); **one dress at a time (`k1`, `k2` or `k3`), never two** | CoreSW (150, 128), IDF2SW (410, 128), names y 92; StaffPC2 (80, 214), ExamPC2 (220, 214), Floor2PC (410, 214), names y 254; uplink label (280, 162) | commands |
| **[P2]** `trio` | `full` without StaffPC2 and ExamPC2, Printer2 (Glyph `printer`) at (840, 370) | Floor2PC (330, 390), Printer2 (460, 390) | window, replaces |
| **[P2]** `pane` | CoreSW (680, 230), IDF2SW (850, 230), Floor2PC (850, 380) | one row: CoreSW (80, 550), IDF2SW (300, 550), Floor2PC (460, 550), names below y 596, chips y 516 | ticket |
**One page at a time:** a dress rising fades the one before it first; chips on → the port pills are off.
**`k3`'s slide:** on its first 0.8 s Floor2PC and ExamPC2 pass each other to their `l3` places and CoreSW moves between them; only then do the hulls close. A hull therefore never crosses a PC of the other subnet.
**[P2]** `trunk { allowed: ['10', '20', '50'], only, dropped [vlan], pill (a blank gray pill over the chips), hi }`, `door` (0..1 at the trunk's middle: desktop (505, 210), phone (280, 190)); chips that are not on the list queue AT the door: desktop in a row left of it, their "no" marks at y 176, uplink label off; phone
upward at x 232, y 190 / 154 / 118, label off. `dark { idf: 0..1, dot: 0 | 1 }` = IDF2SW's side at 35%; `dot: 0` = no red dot (the switch is healthy, only its uplink is cut).

**7 · HqNight({ P, t, reduced, o, day (0..1), floor2, idfDot, clock, clockAt, person, idf, mdf, bb, cut, rooms, tagsO, children })** = `Building` at its real and ONLY size (desktop x 60–840, y 92–424; phone x 24–516, y 100–492; its text never scales; where that doesn't fit, use MiniHQ, or nothing).
- `day` 0 = night: rooms on a dark tint, lamps as small lit windows; `day` 1 = daylight: rooms on plain `--surface`, a sun glyph at the roof's right end (desktop (812, 72), phone (492, 84)); 0 → 1 in 0.6 s. The two never differ in layout.
- `floor2` 0..1 (dark) takes the second floor's rooms to 35% and the lamps off; `idfDot` 1 = a red dot on IDF-2, 0 = none (**[P2]** open: the switch itself is healthy).
- `clock` = any text ("2:00", "Sunday"), a digital chip; `clockAt: 'right'` (default) desktop end (920, 46), phone end (516, 46); **`'left'`** start (40, 46) on both, for scenes with a tracker.
- `closets` (Part 1): three small CLOSED doors centred on IDF-2 (desktop x 420 / 450 / 480, phone 242 / 272 / 302): marks only, nothing is ever shown inside them at this size. What is behind them plays in **ClosetInset** (Part 1's file np-3-1a): an opaque card with three big doors, desktop card [270, 100, 690, 340], doors 110 × 170 at x 290 / 425 / 560, y 124; phone card [28, 110, 512, 340], doors 140 × 170 at x 44 / 200 / 356, y 134; it grows out of the three marks (0.4 s) and shrinks back into them. The MIDDLE door is IDF-2.
- `person { at: 'street' | 'closet' | [x, y] }`: street = desktop (44, 392), phone (60, 440). On phones the MDF box is [96, 346, 508, 488], which leaves a lobby at x 28–92 (`mdf.box` override: CHECK that Building takes one; if not, a default-off prop).
- **[P2]** `cut` (0..1: the backbone keeps its light but carries nothing: dots stop at CoreSW), a room's `printer` (dashed or solid), `tagsO: 0` hides the floor tags (phone y 92 and 514).

**8 · MiniHQ({ P, at, o, day, floor2, hi, devices, links, ports, stairs, children })** (new; the building when something else shares the frame): **two plain floors, full-size text.** No room walls: a device may stand in a dashed box with a tag above it (`boxes`: "room 214", "IDF-2", "MDF"; `wide` / `mid` only). Each floor is a rounded bar with its tag "floor 2" / "floor 1" at the left end; IDF2SW and Floor2PC up, StaffPC2, ExamPC2 and CoreSW down; the
backbone at the right; a stair mark at the left edge. Icons 44 × 32, names under them.
| at | desktop | phone |
|---|---|---|
| `left` (phone: `top`) | box [40, 104, 470, 404]: floors y 104–248 / 260–404; Floor2PC (130, 164), IDF2SW (320, 164); StaffPC2 (110, 320), ExamPC2 (230, 320), CoreSW (380, 320); names +42; backbone x 440 | box [24, 100, 516, 304]: floors y 100–196 / 208–304; Floor2PC (110, 134), IDF2SW (300, 134); StaffPC2 (90, 242), ExamPC2 (215, 242), CoreSW (400, 242); names +38; backbone x 470 |
| `wide` (phone: `mid`), Part 1 b0–b1 | box [60, 104, 900, 404]: the same floors; Floor2PC (220, 176), IDF2SW (560, 176); StaffPC2 (200, 332), ExamPC2 (340, 332), CoreSW (560, 332); names +42, tags −46; backbone x 700 | `top` + y 130: box [24, 230, 516, 434], tags off |
| `right` (phone: `low`) | the same, x + 450: [490, 104, 920, 404] | the same, y + 330: [24, 430, 516, 634] |
| `bar` (one line: two floors as two stacked strips, IDF2SW and CoreSW only) | 300 × 96 | 484 × 96 |
`at` may be a 0..1 mix of two places (positions interpolate, text keeps its size): Part 1 goes `wide` → `left`, phone `mid` → `top`. Part 1: diagrams. **[P2]** beside a rail, a ticket or a drawer. Never both HqNight and MiniHQ on one frame.

**9 · Ticket({ P, o, form, box, no, title, stages, at, stamps, rows, status })**: a job ticket. `no` top left, title, `status` stamp top right (OPEN / CLOSED). **Every form states how many rows it holds; the scene folds older rows into one line before a new one would overflow.**
| form | desktop | phone | holds |
|---|---|---|---|
| `card` (Part 1 final) | [560, 440, 900, 514] in the lower lane | [28, 512, 512, 616] | header + 2 lines |
| **[P2]** `full` | [204, 100, 610, 480], keyW 110, first row y 172, pitch 42 | [28, 172, 512, 440], keyW 110, first row y 236, pitch 44 | 8 rows / 5 rows |
| **[P2]** `slim` (header + stamps) | y 60–100 | y 60–96 | no rows |
| **[P2]** `strip` | [40, 438, 900, 514] | [28, 502, 512, 592] | header chip left, ONE row at a time |
**[P2]** `stages` = eight SQUARE stamp boxes (30 × 30, dashed until stamped, the stamp tilted 6°), never dots, so they don't look like the update steps: desktop in a column x 45–75, y 118 + 46 n, names start x 88; phone eight squares in one row y 110, only the current name at y 152; in `slim` a row of squares. Names: Request ·
Assess · Plan · Approve · Schedule · Implement · Verify · Close. `rows[].note` = amber note; `fold { text }` = the folded line ("request ✓ · risk ✓"). `stamps [{ stage, text, p }]`.

**10 · ConfigCard({ P, x, y, w, name, tag, lines, p, hi, o, faded, star, gap, bars, lose, rise, diff, time })**: a device's settings as a small file card: a tab with the device's name, **up to 6 monospace lines** (19, pitch 28; height 52 + 28 per line; the width must hold the longest line at 11.4 a character + 32), a tag pill. `bars [i]` = gray bars instead of text; **`gap [i]` = a
dashed amber empty line ("missing")**. Part 1 uses it in `families` (two empty cards) and in `final` b2: "now" and "backup" side by side, each ONE line on desktop (80 tall, it has to fit the lower lane) and three on phones (136 tall). **[P2]** tags `running` / `startup` / `backup` / `golden`, `lose` (0..1: chosen lines fall away at a reboot), `rise` (0..1: lines arrive from below), `star` a
prop of its own (it can travel between cards), `diff [i]` (amber bars).

**11 · FloorPlan({ P, at, o, rooms, aps, lead, shade, walker, children })** (Part 1's file np-3-1c, exported in case Part 2 wants it): the second floor from above: rooms 214–217, IDF-2, rooms 218–221 on one side of a corridor. **One room is 3 m wide in every form.** Two forms, and `at` may be a 0..1 mix of them (walls and access points interpolate; text keeps its size), so
"look closer" is a move and not a camera zoom:
| at | desktop | phone |
|---|---|---|
| `big` | [60, 96, 900, 330]: rooms y 96–250, 90 wide, 214–217 at x 60–420, IDF-2 420–540, 218–221 at x 540–900; corridor y 250–330; AP1 (200, 290), AP2 (480, 290), AP3 (700, 290) | [24, 100, 516, 300]: rooms y 100–230, 52 wide, 214–217 at x 24–232, IDF-2 232–308, 218–221 at x 308–516; corridor y 230–300; AP1 (90, 265), AP2 (270, 265), AP3 (400, 265) |
| `near` (218, 219, 220 and their corridor) | [150, 96, 810, 400]: 218 x 150–370, 219 x 370–590, 220 x 590–810, rooms y 96–270, corridor y 270–400; AP3 (530, 340) | [24, 100, 516, 400]: 218 x 24–200, 219 x 200–376, 220 x 376–516, rooms y 100–260, corridor y 260–400; AP3 (330, 335) |
**Room 219 is the X-ray room; all its walls are lined with lead** (thick, tag "lead"). Checked by script: in `near`, AP3's line to the middle of 218 crosses 219's lead walls; moved 4 m (desktop 293 units to (237, 340), phone 234 units to (96, 335)) it enters 218 through 218's own corridor wall. `shade` = one opacity per room, one hue, plus hatching below −70.

### Scenes → files (both parts)
np-3-1.js (shared, first) · **np-3-1a.js**: open (+ ClosetInset), families, two-diagrams, rack-cable, trace · **np-3-1b.js**: layers, commands, record, license, flaw, ipam, ddi · **np-3-1c.js**: sla, nines, fifty, links, agreements, signal, surveys, heatmap, final · Part 2: **np-3-1d.js – np-3-1f.js** (its
file). Title, map, plan, next and homework use teach.js. LessonPlayer.js imports the six files once each; render.mjs already imports every lessonAnims file by pattern (check).

## Chapter and lab alignment (the ONE list; nothing here is edited by the planners)
**Rows 1–4, 6 and 8–10 are FIXED in the book, glossary and labs** (checked in the files 2026-12-26); 5 and 7 needed no edit; row 11 is new.
| # | Where | What | Suggested fix | Matters to |
|---|---|---|---|---|
| 1 | src/data/guides/network-plus/ch-3-1.js line 68 | IDF-2 is "the storeroom at the end of the second-floor corridor"; chapter 2.4 (ch-2-4.js line 61) and the 2.4 video put it in the MIDDLE of the floor, which is why its cables are short | "the storeroom in the middle of the second floor" | Part 1 (the video says "the storeroom in the middle of the second floor") |
| 2 | glossary.js ~1845 `rack-diagram` example | "IDF2SW is at U5, below patch panel 2A at U6"; the 2.4 video's elevation has the panel at U7 and a cable manager at U6 | "patch panel 2A at U7" | Part 1 |
| 3 | network-plus-guide.js, Lab 38 steps 4 and 6 | They send the learner to "Lab 36's rack elevation" for IDF2SW's position, but Lab 36 drew the MDF's rack; IDF2SW's U5 is on chapter page 2 | "U5, from chapter page 2's example" | Part 1's homework says it aloud |
| 4 | glossary.js `asset-inventory`, `ipam` ("organisation"), `site-survey` ("modelled"), `heat-map` ("colour"); ch-3-1-practice.js quiz 5 and 8 ("utilisation"); Lab 39 "Recognise" | UK spelling on screen | US spelling | both |
| 5 | ch-3-1.js page 2's example vs the lab file | The story's "exam room PC" in room 214 and "records server" on VLAN 10; the file has Floor2PC there and no records server | none needed: the video shows the records server with no address and calls the PC "the PC in room 214" | Part 1 |
| 6 | ch-3-1.js page 4's example used 15.2(7), but Packet Tracer's 3560 shows an older 12.2 release | A learner would find the real switch isn't affected | FIXED: the example is now "below 12.2(55)"; 12.2(44) and 12.1 are the comparison | both: the video says CoreSW "runs an older twelve two release", no exact number |
| 7 | ch-3-1-practice.js | The quiz has **24** items (13–22 are Part 2's plus 1–12, 23, 24 Part 1's), not 22 | none (a note for whoever writes "22-question quiz") | Part 2's homework |
| 8 | ch-3-1.js line 240 | "The inventory (two pages back)": the inventory is page 4 and this is page 8 | "(page 4)" | Part 2 (its P2-1) |
| 9 | glossary.js `decommissioning` ("sanitisation"), `config-management` ("standardise"); Lab 40 "not into a skip", "in the cupboard"; Lab 41 "utilisation" | UK spelling and words | US: "dumpster", "closet" … | Part 2 (P2-2) |
| 10 | ch-3-1.js ~line 276 | "a match proves you have the vendor's exact file": true only if the published value itself is genuine | "shows you have the exact file the vendor published" | Part 2 (P2-5) |
| 11 | network-plus-guide.js, Lab 38 steps 1 and 2 | The backbone is copper in Packet Tracer and "fiber in the building" on the topology label; the video's layer 1 page says fiber, 1 Gbps | optional: one line in step 1's verify, "record it as fiber, as you planned in Lab 35" | Part 1's homework shows it as a note |

Part 2's file lists four more observations that need no edit (its P2-3, P2-4, P2-6, P2-7).

## Goals (Part 1)
**Official leaf bullets (objectives.js '3.1'): 13 of the objective's 23 are Part 1's.**
| Leaf bullet | Taught in | Second angle |
|---|---|---|
| Physical vs. logical diagrams | diagrams b1–b5 | trace b1, b3; final b1 |
| Rack diagrams | closer b0–b2 | trace b3; final b1 |
| Cable maps and diagrams | closer b3–b5 | trace b2 |
| Network diagrams: Layer 1 | layers b1–b2 | commands b1; final b1 |
| Network diagrams: Layer 2 | layers b3–b4 | commands b2; final b2 |
| Network diagrams: Layer 3 | layers b5–b7 | commands b2 |
| Asset inventory: Hardware | record b1 | license b5; final b3 |
| Asset inventory: Software | record b2 | flaw b0–b3 |
| Asset inventory: Licensing | license b0–b2 | record b2 |
| Asset inventory: Warranty support | **license b3** (what a warranty is, what a support contract adds), b4 (levels) | license b5 (RMA); final b3; homework b3 |
| IP address management (IPAM) | ipam b1–b7 | ddi b0–b3; final b3 |
| Service-level agreement (SLA) | sla b0–b6; nines b0–b3 | fifty b0–b3; links b0–b3; final b4 |
| Wireless survey/heat map | signal b0–b5; surveys b0–b3; heatmap b0–b4 | final b4 |

**Supporting topics:** the four families (families b0–b3); CMDB (record b3); perpetual / subscription, per device / user / feature (license b0–b1); warranty vs support contract (license b3); RMA (license b5); comparing versions (flaw b2); DDI (ddi b1); response vs resolution (sla b5);
independent links and automatic failover (links b1–b3); MOU, NDA, AUP, EULA (agreements b0–b3); RSSI, dBm, SNR (signal b0–b4).

**What a learner must be able to do after this part**
1. Hear a question ("which box?", "how does traffic get there?") and name the document that answers it, and say what that document leaves out.
2. Sort facts into layer 1, 2 and 3, say why IDF2SW isn't on the layer 3 page, and name the commands behind each page.
3. Say what an inventory record holds, tell a warranty from a support contract, and use the record twice: to find the affected switch, and to get a replacement.
4. Pick a safe static address from an IPAM page, and explain why ".40 looked free" went wrong.
5. Turn 99.9% into minutes from memory of one line (43.2 minutes a month) and move by ten; take out what an SLA doesn't count before comparing.
6. Read dBm (negative, closer to zero is stronger, −67 for voice), and match predictive / passive / active to before / after / in use.

**Reading only (named or left for the book):** `show spanning-tree`, `show etherchannel summary` and `show ip dhcp pool` (page 3; Lab 38 doesn't need them), reading a CMDB, operational-level agreements, heat maps of SNR and channel overlap, the full downtime table
(the video says: learn one line).

### Lab 38 step by step: what each step needs, and where the video teaches it
| Step | The lab asks | Taught in |
|---|---|---|
| 1 Layer 1 | on **CoreSW only**: `show cdp neighbors`, `show interfaces status`; add the PCs and servers from the canvas | commands b1; homework b2 (CoreSW first), b5 (why PCs aren't in CDP) |
| 2 Layer 2 | on both switches: `show vlan brief`, `show interfaces trunk`; IDF2SW's passwords are in the step's hint | commands b2; layers b3–b4; homework b5; chapter 2.2 for the allowed list |
| 3 Layer 3 | on CoreSW: `show ip interface brief`, `show ip route`; **five** subnets | commands b2; layers b5 ("the phones have a subnet too"); homework b2 ("five subnets, not two") |
| 4 Inventory | `show version` on both switches, then the table: CoreSW's place from **Lab 36's** elevation, IDF2SW at U5 in IDF-2, warranty and support "unknown" | record b1–b2; license b3; homework b3 |
| 5 IPAM sheet | on CoreSW: `show ip dhcp binding`; can a printer take 10.61.10.40? | ipam b3, b5–b7; homework b4 |
| 6 Trace Floor2PC | the PC through all the documents, with **Lab 35's** port map for the jack and the panel port | trace b1–b5; homework b4 |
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
| Check layer-diagrams 1: VLANs and trunks | layer 2 | layers b3–b4; pin commands b4 |
| Check layer-diagrams 2: the command for layer 3 facts | `show ip route` | commands b2 |
| Check inventory 1: a vulnerability is announced | the asset inventory | flaw b0–b3 |
| Check inventory 2: a license renewed yearly | subscription | license b0 |
| Check ipam 1: before giving a static address | check the IPAM record | ipam b7; pin ddi b3 |
| Check ipam 2: an IPAM tool over a spreadsheet | live DHCP and DNS data | ddi b1 |
| Check sla 1: 99.9% in a 30-day month | about 43 minutes | nines b0–b1 |
| Check sla 2: started vs fixed | response and resolution | sla b4–b5 |
| Check survey 1: a phone call while walking | active survey | surveys b3; heatmap b3 |
| Check survey 2: −78 dBm | too weak for voice | signal b3; heatmap b0 |
| Q1: purpose of a physical diagram | locations, devices, cables | diagrams b1 |
| Q2: U positions, panels, PDUs | rack diagram | closer b0–b1 |
| Q3: on a layer 1 diagram | cable types and speeds | layers b1; pin commands b4 |
| Q4: IDF2SW isn't a hop on layer 3 | it doesn't route between subnets | layers b6–b7 |
| Q5 (two): in an inventory | serial + location; warranty | record b1–b2; license b3; what doesn't belong: record b4 |
| Q6: "24×7, 4-hour" at 3 a.m. | the asset inventory's support record | license b4; final b3 |
| Q7: what IPAM tracks | subnets, assignments, what's free | ipam b4 |
| Q8: 92% used | time to act before DHCP runs out | ddi b2 |
| Q9: 99.99% in a year | about 53 minutes | nines b3 |
| Q10: needs 99.99%, one 99.9% link | a second independent link | links b0–b3 |
| Q11: from a floor plan, before install | predictive | surveys b1 |
| Q12: a heat map's usual measurement | signal strength in dBm | heatmap b0; signal b0 |
| Q22 (matching, page 12): cable map, SLA | both ends of a cable; promised service | closer b3; sla b1 (the other rows: Part 2) |
| Q23: a contractor gets the diagrams | NDA | agreements b2 |
| Q24: 50 minutes, 20 in the window | not breached: 30 < 43.2 | fifty b0–b2 |
| Check compare 1 (page 12): rack diagram, layer 3 diagram | which box; subnets and gateways | closer b1; layers b5 |
| Drill on page 7 / 12 that uses Part 1 | the document that fits | trace b5 |
Quiz 13–21 and pretest 2, 4, 5 are Part 2's.

## Length
26 scenes, 127 beats (5 exam pins, 3 predicts), **5,904 words** (check.mjs). The narrator's measured rate over the last five recorded parts (2.2 p1, 2.3 p1–2, 2.4 p1–2) is 156–181 words a minute, 167 on average: **≈ 35–36 minutes, 38 at the slowest measured rate** (check.mjs's own 152 would say 38.8). v1 had 5,520 words; the additions the
reviews asked for (warranty, layer 2's use and gap, the half-time stop, your own team as the provider, automatic failover, Lab 38's real steps) cost about 850 and the cuts pay back about 470. If the recording runs over 38 minutes, cut in this order: commands b3 (tracker slot 2 then fills on b2's
last content row), heatmap b4 (slot 6 fills on b3), record b3 (CMDB stays reading). About 140 words, most of a minute; no leaf bullet and no quiz item is lost.

## Addresses, names and numbers
| Thing | Value | Source |
|---|---|---|
| Headquarters' second floor | rooms 214–221, IDF-2 in the middle | chapter 2.4 and its video |
| IDF-2's rack | U7 patch panel 2A, U6 cable manager, U5 IDF2SW, U4 cable manager, U3 fiber panel, U1–2 UPS | 2.4's video; "U5, below the patch panel" ch 3.1 page 2 |
| Room 214 jack 1 → 2A-01 → IDF2SW Fa0/1 | Cat 6, 38 m, passed certification | page 2 |
| Backbone | CoreSW Gi0/2 – IDF2SW Gi0/1, fiber, 1 Gbps; trunk 10, 20, 50 | `layer-views`; Lab 38 |
| StaffPC2, ExamPC2 | CoreSW Fa0/1 (VLAN 10), Fa0/2 (VLAN 20) | `layer-views` |
| Floor2PC | IDF2SW Fa0/1, VLAN 10 + voice 50 | `layer-views`; Lab 38 |
| 10.61.10.0/24 | gateway .1 (CoreSW), .2 WLC1, .3 IDF2SW, .5 AuthServer, .6 MonitorServer, .10 StaffPC2; .1–.20 static (excluded), .21+ DHCP scope | Lab 38 step 5; page 5 |
| 10.61.20.0/24 | gateway 10.61.20.1 (CoreSW) | `layer-views` |
| The label printer | 10.61.10.40 (wrong) → 10.61.10.12 | page 5 |
| Models | IDF2SW Cisco 2960, CoreSW 3560 | Lab 38 step 4 |
| Versions | affected: 3560 below 12.2(55); 12.2(44) < 12.2(55); 12.1 < both; CoreSW "older 12.2 release" | page 4 |
| SLA | 99.9% / month, 15 min response, 4 h resolution, latency < 30 ms, loss < 0.1%, window Sun 01:00–03:00 | page 6 |
| A 30-day month | 30 × 24 × 60 = 43,200 min; 0.1% = 43.2 min | script |
| Downtime a month | 99%: 7.2 h (432 min); 99.9%: 43.2 min; 99.99%: 4.32 min; 99.999%: 25.9 s | script |
| Downtime a year (365 days) | 3.65 days (87.6 h); 8.76 h; 52.56 min; 5.26 min | script |
| Two independent links | 0.1% × 0.1% = 0.0001% = 1 in 1,000,000 | script |
| The fifty minutes | 50 − 20 = 30 < 43.2 | script |
| Power per 10 dB | ÷ 10; −50 → −70 = ÷ 100 | script |
| SNR | −65 − (−90) = 25 dB | script |
| Room 218 | −78 dBm → AP moved 4 m → −64 dBm; target −67 | page 7 |
| The night | 2:00 → 2:40 (40 minutes) | page 1 ("2:15", "3:30" and "9:30" in `open` are ours: "quarter past two", "three thirty", "mid-morning") |
| CoreSW's subnets | five in Lab 38 (10, 20, 50 and two more); two are drawn in `layers`, tagged so | Lab 38 step 3 |

Checks run: scratchpad l31/p1-nums.py (every figure in the SLA, signal and survey rows above).

## Story
One technician, one night, told twice. **Open:** 2 a.m., headquarters' second floor is dark after a storm, and the technician on call has never been in the building. "Drive over and start looking" costs them the night, and leaves four questions: *Which closet? What settings? Who replaces it? What
changed?* **The class** fills a binder, one page per topic, and each page is seen at work first: four documents find a loose cord in two minutes; the inventory finds one switch out of three sites; the address page stops a duplicate; the SLA turns "soon" into minutes, is kept in a fifty-minute month that still hurt, and so gets a second line; the heat map finds a lead
wall. **Payoff:** the same night with the binder. Pages 1–3 answer question 1, the inventory and the address page answer question 3, two pages stay in the binder because tonight doesn't need them, and questions 2 and 4 are handed to Part 2 aloud (final b2 "is next class", b5 "it's for next class"). The floor is back at 2:40.
The technician is never named and never "you" until the last line ("that somebody is you"); Dana doesn't appear (the learner built IDF-2 in chapter 2.4, so the stranger has to be somebody else).

## Scenes
| # | id | Title | Beats | Words | Pages |
|---|---|---|---|---|---|
| 1 | open | The 2 a.m. call | 4 | 161 | 1 |
| 2 | title | Title | 1 | 32 | – |
| 3 | map | The chapter map | 2 | 96 | – |
| 4 | plan | Class plan | 3 | 91 | – |
| 5 | families | Four families of paperwork | 5 | 187 | 1 |
| 6 | diagrams | Physical and logical | 6 | 263 | 2 |
| 7 | closer | Rack diagrams and cable maps | 6 | 292 | 2 |
| 8 | trace | One fault, four documents | 6 | 226 | 2 |
| 9 | layers | The same network, three times | 9 | 473 | 3 |
| 10 | commands | Ask the switches | 5 | 218 | 3 |
| 11 | record | One line in the inventory | 5 | 256 | 4 |
| 12 | license | Licenses, warranty, support | 6 | 313 | 4 |
| 13 | flaw | Are we affected? | 4 | 173 | 4 |
| 14 | ipam | The address that looked free | 8 | 379 | 5 |
| 15 | ddi | When a spreadsheet isn't enough | 4 | 169 | 5 |
| 16 | sla | A promise with numbers in it | 7 | 332 | 6 |
| 17 | nines | What a percentage costs in minutes | 4 | 199 | 6 |
| 18 | fifty | The fifty-minute month | 4 | 183 | 6 |
| 19 | links | Two lines, two providers | 4 | 215 | 6 |
| 20 | agreements | The SLA's relatives | 4 | 199 | 6 |
| 21 | signal | Reading a signal in d B m | 6 | 310 | 7 |
| 22 | surveys | Before, after, and in use | 4 | 203 | 7 |
| 23 | heatmap | Room 218 | 5 | 261 | 7 |
| 24 | final | The same night, with the binder | 6 | 290 | 1–7 |
| 25 | next | The map, done | 2 | 62 | – |
| 26 | homework | Homework | 7 | 321 | – |

Every phone cell that says "same" uses the phone coordinates in the scene's Set or its "- Phone:" line.

### 1 · open — The 2 a.m. call (`night-open`, new; HqNight, ClosetInset, NightBoard)
Set from frame 1: **HqNight** at full size (desktop building x 60–840, y 92–424; phone x 24–516, y 100–492), night: `floor2` 0, both floors lit, clock chip "2:00" (desktop end (920, 46), phone end (516, 46)), `closets` = three small closed doors on floor 2 (nobody knows yet which one matters), the MDF as a plain box without its name (phone MDF box x 96–508, so
the street door and lobby are at x 28–92). "not to scale" in its corner. A house glyph with the technician at home: desktop [24, 440, 130, 510], phone [28, 540, 140, 620]. The Binder is not on screen.

b0 SAY: "It's two o'clock in the morning. A storm has knocked out the power at headquarters, long enough to empty the batteries. When it comes back, the second floor's network doesn't. No phones up there, no Wi-Fi, no computers. And the technician on call tonight has never been inside this building."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | 2 a.m. | the clock chip "2:00" pulses | (516, 46) |
| «storm» | a storm | a lightning flash over the roof (0.3 s; reduced motion: a bolt glyph), all rooms go dark | same |
| «headquarters→hq0» | headquarters | the building's name glows | same |
| «batteries» | the batteries are empty | a battery glyph at the closets (450, 300) drains to empty | (272, 330) |
| «back» | the power comes back | floor 1's lamps come on | same |
| «second» | not the second floor | floor 2 stays dark, a red dot at its closets (sfx buzz) | same |
| «phones» | no phones | a deskphone glyph with a red ✕ in room 1 of floor 2 | same |
| «Wi-Fi» | no Wi-Fi | a wifi glyph with ✕ in room 3 | same |
| «computers» | no computers | a PC with ✕ in the room right of the closets | same |
| «technician» | the technician on call | at home, a PersonGlyph lifts a ringing phone (77, 475) | (84, 580) |
| «never» | never been inside | a "?" over their head | same |

b1 SAY: "The first idea is the natural one: drive over, and start looking. So here they are at quarter past two, opening doors. Which closet feeds the second floor? Nobody wrote it down."
| cue | said | desktop | phone |
|---|---|---|---|
| «drive» | drive over | the house goes; the person stands at the street door (44, 392) and walks in | (60, 440) |
| «quarter» | quarter past two | the clock turns to "2:15" | same |
| «doors» | opening doors | **ClosetInset** grows out of the three marks (desktop [270, 100, 690, 340]); the left door swings open: a mop; then the right one: coats | [28, 110, 512, 340] |
| «Which» | which closet? | NightBoard card 1 "Which closet?" (36, 446) | card 1 (28, 512) |
| «Nobody» | nobody wrote it down | a "?" on the closed middle door, drawn whole | same |

b2 SAY: "Say they find the switch. What settings should it have? And if it's dead, who replaces it, and how fast? So they start changing things to see what helps. And by three thirty, they can't say what they've changed."
| cue | said | desktop | phone |
|---|---|---|---|
| «switch» | they find the switch | the MIDDLE door opens: a switch, its power light on, its ports dark | same |
| «settings» | what settings? | card 2 "What settings?" (260, 446) | (274, 512) |
| «replaces» | who replaces it? | card 3 "Who replaces it?" (484, 446) | (28, 578) |
| «changing» | changing things | a wrench turns at the switch three times, each leaving a "?" tag on it | same |
| «three» | half past three | the clock "3:30" | same |
| «changed» | what they've changed | card 4 "What changed?" (708, 446), drawn whole | (274, 578), drawn whole |

b3 SAY: "With luck, it's fixed by mid-morning. Now take the same storm, the same building, and the same technician, but with the right paperwork. Forty minutes. The technician didn't get any smarter. Somebody just wrote things down, weeks before the storm."
| cue | said | desktop | phone |
|---|---|---|---|
| «mid-morning» | fixed by mid-morning, with luck | the inset shrinks away; the clock runs to "9:30?" and floor 2 lights | same |
| «same» | the same storm | snap: the clock is back at "2:00", floor 2 dark, the three doors closed | same |
| «technician» | the same technician | the person is back at the street door | same |
| «with#2» | with … | a closed Binder drops into their hands (sfx pop) | same |
| «Forty» | 40 minutes | the clock runs 2:00 → "2:40"; 0.8 s later floor 2 lights up (sfx chime) | same |
| «smarter» | not smarter | the four cards glow in turn | same |
| «wrote» | wrote things down | a pencil ticks across the binder | same |
- Motion: the flash, a dark floor, a person driving over, big doors opening on a mop and coats, the clock rewinding. Longest quiet ≤ 12 words.
- Phone: the building y 100–492; the inset y 110–340 covers floor 2 only while the doors are talked about; cards 2 × 2 at y 512 / 578.
### 2 · title — Title (`title-icons`)
visual: kicker 'Network+ · Chapter 3.1 · Part 1', title 'Knowing what you have', sub 'Organizational processes and procedures', icons ['folder', 'rack', 'printer', 'wifi', 'router'], pill { text: 'Part 1 of 2', cue: 'p1' }, `pLines` ['Knowing', 'what you have'].

b0 SAY: "Domain two was about building the network. Domain three, Network Operations, is about running it, day after day, without surprises. This is chapter three point one, part one: knowing what you have."
| cue | said | desktop | phone |
|---|---|---|---|
| «building→icons» | building the network | the icons pop in, 0.35 s apart | same |
| «Operations→almost» | Network Operations | the sub types | same |
| «day→days0» | day after day | the icons pulse in turn | same |
| «one#2→p1» | part one | the pill "Part 1 of 2" | under the sub |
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
visual: rowCues ['today', 'p', 'l38', 'v2', 'p2', 'l39', 'l40', 'quiz'], previewRows, `labDesc: LAB_DESC_3_1`, `labLabel: LAB_LABEL_3_1`, lineCues { l38: { desc: 'd38', opens: 'o38' } }, the shared heights, rowPulse { layers1: 'l38', list1: 'l38', file1: 'l38' }.

b0 SAY: "Here's how I've planned it. This video is today's class. Your homework is pages one to seven, and then Lab thirty-eight, Draw It Three Ways."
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

b2 SAY: "Then next class is part two: its pages, two more labs, thirty-nine and forty, and the chapter quiz, which covers both parts."
| cue | said | desktop | phone |
|---|---|---|---|
| «two→v2» | video part 2 | row 4 | same |
| «pages→p2» | its pages | row 5 | same |
| «thirty-nine→l39» | Lab 39 | row 6 | same |
| «forty→l40» | Lab 40 | row 7 | same |
| «quiz→quiz» | the quiz, both parts | row 8 | same |
- Motion: eight rows on their words.
- Phone: rows as in 2.4 Part 1.
### 5 · families — Four families of paperwork (`paper-families`, new; NightBoard, Binder)
Set from frame 1: one switch, IDF2SW, large in the centre of the frame (desktop [400, 190, 560, 270], phone [180, 170, 360, 236]) with its name; four empty dashed cards around it. Desktop cards 300 × 116 at (40, 90), (620, 90), (40, 258),
(620, 258); phone a 2 × 2 grid under the switch, 238 × 116 at x 28 / 274, y 270 / 400. Each card = a title (20 / 800) + one picture + one short line (its question), and a free 34-unit circle at its top-right corner.

b0 SAY: "The exam objective sorts all this paperwork into four families. Take one switch, our second-floor switch, IDF2SW. Each family answers a different question about it."
| cue | said | desktop | phone |
|---|---|---|---|
| «four» | four families | the four dashed cards pulse in turn | same |
| «switch» | one switch | the switch glows | same |
| «IDF2SW» | IDF2SW | its name types under it (480, 300) | (270, 258) |
| «question» | a different question | a "?" pops in each card, drawn whole | same |

b1 SAY: "Documentation answers: what do we have? Where it is, what it's plugged into, and who supports it. Life-cycle management answers: how long will it last, and what keeps it safe until then? Software gets updated. Equipment gets old, the vendor stops fixing it, and you want to plan for that day."
| cue | said | desktop | phone |
|---|---|---|---|
| «Documentation» | documentation | card 1's title "Documentation"; picture: a page with the switch on it | (28, 270) |
| «have» | what do we have? | line "what do we have?" | same |
| «Life-cycle» | life-cycle management | card 2 "Life cycle"; picture: a line from a new box to a worn one | (274, 270) |
| «last» | how long will it last? | line "how long will it last?" | same |
| «updated» | software gets updated | a small package lands on the line | same |
| «stops» | the vendor stops fixing it | an amber mark near the end of the line | same |
| «plan» | plan for that day | a calendar pops before the mark, drawn whole | same |

b2 SAY: "Change management answers: how does it change? Somebody asks, somebody approves, and somebody writes down what was done. And configuration management answers: what are its settings now, and what should they be?"
| cue | said | desktop | phone |
|---|---|---|---|
| «Change» | change management | card 3 "Change"; picture: a ticket | (28, 400) |
| «change#2→chq2» | how does it change? | line "how does it change?" | same |
| «asks» | asks, approves, writes | three dots on the ticket fill: ask, approve, write (0.9 s apart) | same |
| «configuration» | configuration management | card 4 "Configuration"; picture: two settings cards side by side | (274, 400) |
| «settings» | its settings | line "what are its settings?" | same |
| «now» | settings now | the left settings card glows: "now" | same |
| «should» | should be | the right one glows: "should be", drawn whole | same |

b3 SAY: "Now put the storm's four questions beside them. Which closet, and who replaces it? That's documentation, and that's today. What settings, and what changed? Those belong to the other families, and they're next class."
| cue | said | desktop | phone |
|---|---|---|---|
| «storm's» | the storm's questions | NightBoard's four cards rise (`row`, y 446) | `stack` at y 530 / 592 (52 tall) |
| «closet» | which closet? | number 1 lifts off its card and docks on "Documentation" (sfx tick) | same |
| «replaces» | who replaces it? | number 3 docks beside it | same |
| «today» | today | "Documentation" gets a "today" pill in its picture row | same |
| «settings» | what settings? | number 2 docks on "Configuration" | same |
| «changed» | what changed? | number 4 docks on "Change" | same |
| «other→other3» | the other families | "Life cycle", "Change" and "Configuration" glow | same |
| «next» | next class | those three get a "next class" pill, drawn whole | same |

b4 SAY: "One more thing about the exam. Many of these questions give you a situation and ask which document or process fits. So for every page we add to the binder today, ask two things. What question does it answer? And what does it leave out?"
| cue | said | desktop | phone |
|---|---|---|---|
| «exam» | about the exam | the cards, board and switch go to 0; the open, empty **Binder** rises, box [300, 160, 660, 380] | [90, 190, 450, 410] |
| «questions→qs4» | many questions | three small question cards fan out over the binder, y 96–150 | y 110–170 |
| «fits» | which one fits? | six page tabs draw on the binder, all dashed | same |
| «binder» | pages in the binder | BinderTracker "6 pages" draws in the top lane | dots in the lane |
| «answer» | what does it answer? | line "1 · What question does it answer?" (480, 440) | (270, 500) |
| «leave» | what does it leave out? | line "2 · What does it leave out?" (480, 478), drawn whole | (270, 540), drawn whole |
- Motion: four cards with moving pictures, four numbers flying to the family that answers them, a binder with six empty tabs. Longest quiet ≤ 12 words.
- Phone: the switch on top, the 2 × 2 cards y 270–516, the board y 530–644; then the binder and two lines.
### 6 · diagrams — Physical and logical (`two-diagrams`, new; MiniHQ, the tracker)
Set from frame 1: **MiniHQ** `wide` by day, on the whole frame (desktop [60, 104, 900, 404], phone `mid` [24, 230, 516, 434]): two floors with their tags, empty. No blank page anywhere: the logical page only arrives in b2. The tracker teaches slot 1.

b0 SAY: "First, diagrams. Here's a piece of headquarters: two floors, two switches, and three computers. No single drawing can answer every question, so networks get drawn several ways."
| cue | said | desktop | phone |
|---|---|---|---|
| «floors» | two floors | floor 2, then floor 1 glow | same |
| «switches» | two switches | IDF2SW (560, 176) and CoreSW (560, 332) pop with names | (300, 264), (400, 372) |
| «three» | three computers | Floor2PC, StaffPC2, ExamPC2 pop with names, upstairs then downstairs | same |
| «drawing→one0» | no single drawing | a "?" beside the building (800, 250) | (270, 480) |
| «several» | drawn several ways | the edge of a second page peeks out behind the building, drawn whole | same |

b1 SAY: "A physical diagram shows where things really are, and how they're connected: the building, the floor, the room, the closet, the cable, and the port at each end. You'd use it to find a device, to plan a cable run, or to show a contractor where to drill. It won't tell you which VLAN anything is in."
| cue | said | desktop | phone |
|---|---|---|---|
| «physical» | a physical diagram | the title "physical diagram" over the building (480, 84) | (270, 212) |
| «building» | the building | its outline glows | same |
| «room» | the room | a dashed box "room 214" draws round Floor2PC | the box without its tag |
| «closet» | the closet | dashed boxes "IDF-2" and "MDF" round the switches | the boxes without tags |
| «cable» | the cable | the run Floor2PC → IDF2SW draws, then the backbone | same |
| «port» | the port at each end | "Gi0/1" at IDF2SW and "Gi0/2" at CoreSW pop at the backbone's two ends (755, 176) / (755, 332) | (430, 264) / (430, 334) |
| «find» | find a device | a magnifier on IDF2SW | same |
| «run→run1» | plan a cable run | the run glows from end to end | same |
| «contractor» | show a contractor | a ladder glyph by the wall (840, 200) | (490, 260) |
| «VLAN» | leaves out the VLANs | "leaves out: VLANs, subnets" types under the building (60, 440), drawn whole | (36, 480) |

b2 SAY: "A logical diagram shows how traffic flows, no matter where the boxes sit: subnets, VLANs, gateways, firewalls, VPN tunnels. You'd use it when something can't be reached, or when you're planning a new subnet. It leaves out the rooms, the racks, and the cables."
| cue | said | desktop | phone |
|---|---|---|---|
| «logical» | a logical diagram | MiniHQ glides to `left` ([40, 104, 470, 404]) and the logical page slides in, box [500, 104, 920, 440], title "logical diagram" (710, 84) | MiniHQ glides up to `top` ([24, 100, 516, 304]); page [24, 340, 516, 610], title (270, 328) |
| «traffic» | how traffic flows | CoreSW drops onto the page as a gateway circle (710, 150); a dot runs through it | (270, 376) |
| «subnets» | subnets, VLANs | two empty ovals: "VLAN 10" [510, 220, 730, 370], "VLAN 20" [745, 220, 915, 370] | [28, 410, 300, 520], [330, 410, 512, 520] |
| «firewalls» | firewalls | a brick glyph on a line leaving the gateway (800, 150) | (380, 376) |
| «tunnels→tun2» | VPN tunnels | the line goes on, dashed, to the page's edge | same |
| «reached» | can't be reached | a "?" on the line between the two ovals | same |
| «planning» | a new subnet | a third oval appears dashed [640, 385, 780, 432] and leaves at the beat's end | [200, 540, 340, 590] |
| «rooms→out2» | what it leaves out | "leaves out: rooms, racks, cables" types (510, 470); the left line "leaves out: VLANs, subnets" stays at (40, 440) | (36, 634); only this line |

b3 SAY: "I want you to watch where the computers go. Floor2PC is upstairs, in VLAN ten. StaffPC2 is downstairs, and it's in VLAN ten too. So on the logical diagram, they sit together. ExamPC2 is on the same floor as StaffPC2, but it's in VLAN twenty, so it sits apart. The logical diagram doesn't care about the stairs."
| cue | said | desktop | phone |
|---|---|---|---|
| «watch→wat3» | watch the computers | an eye glyph by the building | same |
| «computers» | the computers | the three PCs in the building glow | same |
| «Floor2PC» | Floor2PC upstairs | a copy lifts off the building and flies into the VLAN 10 oval: icon (565, 285), name y 325 | (100, 462), name y 500 |
| «StaffPC2» | StaffPC2 downstairs | its copy flies into the same oval (675, 285) | (228, 462) |
| «ten#2→ten3» | VLAN 10 too | the oval's label "VLAN 10" glows | same |
| «together» | they sit together | the VLAN 10 oval glows | same |
| «ExamPC2» | ExamPC2, same floor | its copy lifts off, beside StaffPC2's | same |
| «twenty» | VLAN 20 | it lands in the VLAN 20 oval (830, 285) | (421, 462) |
| «apart» | it sits apart | the gap between the ovals pulses | same |
| «stairs» | no stairs here | the building's stair mark blinks, drawn whole | same |

b4 SAY: "And each one goes out of date for a different reason. Move a switch, or run a new cable, and the physical diagram is wrong. Change an address, a VLAN, or a route, and it's the logical one. So after any change, ask yourself: which drawing just stopped being true?"
| cue | said | desktop | phone |
|---|---|---|---|
| «Move» | move a switch | IDF2SW slides 90 units along floor 2 on the left picture | same |
| «physical» | the physical one is wrong | its title gets an amber "out of date" tag | same |
| «Change» | change a VLAN | the left tag goes; ExamPC2's copy hops into the VLAN 10 oval, which grows down to y 430: icon (620, 372), name y 412 | oval to y 606; icon (164, 550), name y 590 |
| «logical» | the logical one | its title gets the amber tag | same |
| «which» | which drawing? | IDF2SW and ExamPC2 go back to their places, both tags fade, both titles pulse | same |

b5 (exam pin) SAY: "On the exam: where is it, and what is it plugged into? That's a physical diagram. How does traffic get from here to there? That's a logical one."
- pin `{ type: 'exam', at: 'bottom' }`. On frame 1 of the beat both pages shrink into two cards in the free band, titles inside: desktop [60, 84, 470, 300] and [490, 84, 900, 300]; phone [24, 84, 262, 280] and [278, 84, 516, 280] (physical: MiniHQ `bar`, no PC names; logical: the gateway over two ovals).
| cue | said | desktop | phone |
|---|---|---|---|
| «where» | where is it? | a pin mark drops on the left card's closet | same |
| «plugged» | plugged into? | the left card's backbone glows | same |
| «physical» | physical | the left card glows whole | same |
| «traffic→traf5» | how traffic gets there | a dot runs through the right card's gateway | same |
| «logical» | logical | the right card glows whole | same |
- Motion: three PCs copied from the building onto the logical page, drawings going stale and being put right. Longest quiet ≤ 12 words.
- Phone: the building alone at y 230–434 first, then on top (y 100–304) with the logical page under it (y 340–610).
### 7 · closer — Rack diagrams and cable maps (`rack-cable`, new; RackElevation, DocSheet, WallJack)
Set from frame 1: IDF-2's rack as 2.4 drew it: **RackElevation** cabinet, 12U, desktop [90, 104, 390, 452] (y1 440, u 27); phone [62, 104, 326, 572] (y1 560, u 37); gear at 35% (U7 patch panel 2A, U6 cable manager, U5 IDF2SW, U4 cable manager, U3 fiber panel, U1–2 UPS), a power strip (the PDU) down the cabinet's right side. Desktop's right half
is the stage; phone's right strip x 340–516.

b0 SAY: "Now go inside the closet, and you need two more. You've met the first one, in chapter two point four: a rack diagram, also called a rack elevation. It's a drawing of the rack from the front, and often from the back too, with each device in its exact U position, the slot it sits in."
| cue | said | desktop | phone |
|---|---|---|---|
| «closet» | inside the closet | the cabinet's outline draws | same |
| «two→two0» | two more | two blank pages beside the cabinet (560, 260), (760, 260) | (428, 200), (428, 340) |
| «first→first0» | the first one | the first page glows; the second waits at 45% | same |
| «rack» | a rack diagram | title "rack diagram" (560, 84), start-anchored | (270, 84) |
| «elevation» | rack elevation | " = rack elevation" types | same line |
| «front» | from the front | the gear comes to 100% from the bottom up | same |
| «back» | from the back too | a second cabinet outline peeks out behind the first for 1.2 s | same |
| «position» | exact U position | the U numbers climb the rail | same |

b1 SAY: "Here's the one for IDF-2. The patch panel, at U seven. Our switch, IDF2SW, at U five. The fiber panel at three, and the battery backup at the bottom. So you can plan. Is there space for one more switch? Is there enough power on the PDU, the rack's power strip? And is there room for the air to move?"
| cue | said | desktop | phone |
|---|---|---|---|
| «IDF-2» | IDF-2's rack | three empty question tiles draw at the right, 300 × 70 at x 520, y 130 / 220 / 310 | 172 × 70 at x 342, y 130 / 220 / 310 |
| «patch» | the patch panel, U7 | U7 glows, name "patch panel 2A" | name inside the bar |
| «five» | IDF2SW, U5 | U5 glows, "IDF2SW" | same |
| «fiber» | the fiber panel, U3 | U3 glows | same |
| «battery» | the UPS at the bottom | U1–2 glow | same |
| «space» | space for one more? | tile 1 "space?"; a dashed switch slides into U9 | same |
| «PDU» | power on the PDU? | tile 2 "power?"; the PDU strip glows, one free socket pulses | same |
| «air» | room for the air? | tile 3 "air?"; chevrons pass across the rack, drawn whole | same |

b2 SAY: "And you can talk to somebody who's standing there. You both have the same drawing. You say: the switch at U five. And their hand goes to the right box."
| cue | said | desktop | phone |
|---|---|---|---|
| «talk» | talk to somebody | the tiles leave; a person at a desk (780, 250) and a person by the rack (440, 400) | (425, 240), (380, 470) |
| «same» | the same drawing | a small copy of the rack by the desk [840, 200, 900, 300] | [460, 210, 510, 290] |
| «five» | "the switch at U5" | a speech bubble "U5" (780, 180) | (430, 130) |
| «hand» | their hand | a hand glyph reaches U5, which glows (sfx tick) | same |

b3 SAY: "The second one is the cable map. For each cable, it records the label, what's at both ends, the type and category, the length, and the test results. And here's what surprised me: often, a cable map isn't a map at all. It's a table."
| cue | said | desktop | phone |
|---|---|---|---|
| «cable» | the cable map | the rack slides left and becomes a slice (U5–U7) [60, 96, 300, 176]; a cable runs from the panel to a wall jack (560, 136) | slice [28, 100, 210, 190]; jack (452, 145) |
| «label» | the label | a tag "2A-01" clips on at (400, 112) | (300, 120) |
| «ends» | both ends | both ends glow | same |
| «type» | the type | a tag "Cat 6" at (360, 164) | (252, 212) |
| «length→len3» | the length | a tag "38 m" (440, 164) | (340, 212) |
| «test» | the test results | a tag "✓" (505, 164) | (410, 212) |
| «surprised→sur3» | what surprised me | the cable straightens into one flat line | same |
| «often» | often not a map | the tags let go of the cable and float down | same |
| «map#3→map3» | not a map | an empty DocSheet "Cable map" (`cablemap`) opens under them: [420, 200, 920, 456] | [28, 250, 512, 566] |
| «table» | it's a table | the tags land in its rows, drawn whole | same |

b4 SAY: "So let's read one row. Room two-fourteen, jack one. That's panel two A, port one. It's patched to IDF2SW, port F A zero slash one. Cat 6, thirty-eight meters. And it passed certification: a more advanced tester, a certifier, measured that it meets the standard for its category."
| cue | said | desktop | phone |
|---|---|---|---|
| «two-fourteen» | room 214, jack 1 | row 1 "jack · 214, jack 1" types; the wall jack glows | same |
| «panel» | panel 2A, port 1 | row 2 "panel · 2A-01"; the panel's port glows | same |
| «patched» | IDF2SW Fa0/1 | row 3 "switch · IDF2SW Fa0/1"; the cord to the switch draws | same |
| «Cat» | Cat 6, 38 m | row 4 "cable · Cat 6 · 38 m" | same |
| «certification» | passed certification | row 5 "certified · ✓" | same |
| «certifier» | a certifier measured it | a meter glyph with the tag "certifier" runs along the cable, a small curve on its screen | same |
| «standard→std4» | meets the standard | the ✓ on the row glows, drawn whole | same, drawn whole |

b5 SAY: "And a row reads both ways. Somebody calls: the jack in room two-fourteen is dead. Read it forward, and you're at a port you can touch. Or say you want to unplug that port. Read it backward, and you know whose jack goes dark. What it doesn't say is where that switch is."
| cue | said | desktop | phone |
|---|---|---|---|
| «row→row5» | a row reads both ways | the sheet glows; "→" and "←" at its edge | same |
| «calls» | somebody calls | a speech bubble at the jack: "it's dead" | same |
| «dead» | dead | the jack's light goes out | same |
| «forward» | read it forward | a light runs down the rows and out along the cord to Fa0/1 | same |
| «touch» | a port you can touch | a hand glyph at Fa0/1 | same |
| «unplug» | unplug that port | the hand pulls the cord half out (amber, a what-if) | same |
| «backward» | read it backward | the light runs back up to the jack, which dims | same |
| «dark→drk5» | that jack goes dark | the jack's room tag "214" glows | same |
| «where» | where is the switch? | "leaves out: where the switch is" types at (420, 490), drawn whole | (36, 604) |
- Motion: gear from the bottom up, a hand guided by a voice, tags falling off a cable into a table, a light running both ways. Longest quiet ≤ 12 words.
- Phone: rack x 62–326 with the right strip for people and tiles; then the slice on top and the sheet y 250–566, five rows of 50.
### 8 · trace — One fault, four documents (`four-docs`, new; DocIcon cards, FloorPlan-like strip, RackElevation slice, the tracker)
Set from frame 1: a row of four closed document cards (DocIcon + name), desktop 200 × 74 at x 40 + 224 n, y 80–154: "logical", "cable map", "physical", "rack"; phone 4 × 116 wide at x 26 + 124 n, y 80–150, icon over name. **The problem strip**, on screen in every beat: "room 214 PC" –✕– "records", desktop [60, 456, 900, 510], phone [28, 580, 512, 640].
Between them the stage for ONE document at a time: desktop [60, 170, 900, 440], phone [24, 166, 516, 560].

b0 SAY: "Let me show you all four working together. It's an ordinary day, and a vet calls: the PC in room two-fourteen can't reach the records server. Everybody else can reach it. Only this PC can't. Four documents, four questions, and one fault to find."
| cue | said | desktop | phone |
|---|---|---|---|
| «four» | all four | the four cards glow in turn | same |
| «vet» | a vet calls | a speech bubble at the strip's PC (sfx buzz) | same |
| «records» | can't reach the records server | the strip's line gets a red ✕ | same |
| «Everybody» | everybody else can | on the stage, four small PCs with ✓ dots running to a server | same |
| «Only» | only this one | a fifth PC, "room 214", stays without a dot | same |
| «questions» | four questions | the stage clears; a "?" on each card | same |

b1 SAY: "First, the logical diagram: how should this traffic flow? The PC is in VLAN ten, on ten dot sixty-one dot ten dot zero, slash twenty-four. So is the records server. Same subnet, so nothing has to be routed, and we can leave the gateway alone. So start with what only this PC uses: its own cable."
| cue | said | desktop | phone |
|---|---|---|---|
| «logical» | the logical diagram | card 1 opens onto the stage: one oval "VLAN 10" [200, 190, 760, 420] | [40, 200, 500, 440] |
| «PC» | the PC | the PC slides into it (340, 310) | (150, 320) |
| «VLAN→vl1» | VLAN 10 | the oval glows | same |
| «twenty-four» | 10.61.10.0/24 | the oval's label "10.61.10.0/24" types | same |
| «server» | the server too | the server slides into the same oval (620, 310) | (390, 320) |
| «Same→same1» | the same subnet | the oval glows round both | same |
| «routed» | nothing is routed | CoreSW's gateway circle outside the oval (840, 300) greys with a neutral ✕ | (270, 500) |
| «only→on1» | only this PC uses it | the PC's own link draws and glows, amber "?" | same |
| «cable» | its own cable | card 1 gets a ✓; an arrow to card 2, drawn whole | same |

b2 SAY: "Second, the cable map: which port is this PC on? You've already read this row. Room two-fourteen, jack one, ends at IDF2SW, F A zero slash one."
| cue | said | desktop | phone |
|---|---|---|---|
| «cable» | the cable map | card 2 opens: one long row "214, jack 1 → 2A-01 → IDF2SW Fa0/1", dim (y 300) | on three lines, y 250 / 310 / 370 |
| «read» | you've read this row | the row glows once | same |
| «jack» | jack 1 | "214, jack 1" lights | same |
| «ends→ends2» | ends at … | "2A-01" lights | same |
| «IDF2SW» | IDF2SW Fa0/1 | "IDF2SW Fa0/1" lights; card 2 ✓ | same |

b3 SAY: "Third, the physical diagram: where is that switch? It's in IDF-2, the storeroom in the middle of the second floor. And fourth, the rack diagram: which box is it? U five, below the patch panel."
| cue | said | desktop | phone |
|---|---|---|---|
| «physical» | the physical diagram | card 3 opens: floor 2 as a strip of rooms with IDF-2 in the middle [100, 200, 860, 330] | [28, 200, 512, 320] |
| «IDF-2» | IDF-2 | the storeroom in the middle glows; a dotted path walks to it | same |
| «second» | the second floor | the tag "floor 2" pulses; card 3 ✓ | same |
| «rack» | the rack diagram | the storeroom opens into the rack slice U3–U8 [330, 180, 630, 430] | [120, 190, 420, 470] |
| «five» | U5 | U5 glows; card 4 ✓ | same |
| «patch» | below the patch panel | U7 glows, drawn whole | same |

b4 SAY: "You open the cabinet, and there it is: on panel two A, the patch cord for port one is hanging loose. You push it back in, and the link light comes on. Two minutes. You didn't search. You followed the paper."
| cue | said | desktop | phone |
|---|---|---|---|
| «cabinet» | open the cabinet | the slice grows into the panel's first six ports [260, 190, 700, 430] | [40, 190, 500, 520] |
| «panel→panel4» | on panel 2A | the panel glows | same |
| «port→port4» | the cord for port 1 | the number 1 on the panel glows | same |
| «loose» | hanging loose | port 1's cord hangs, amber | same |
| «push» | push it back in | the cord goes in (sfx click) | same |
| «light» | the light comes on | the link light turns on; **in the problem strip the ✕ goes and a dot runs PC → records** | same |
| «minutes» | two minutes | a stopwatch "2 min" (800, 300) (sfx chime) | (430, 230) |
| «followed» | you followed the paper | the four ✓ glow in order, drawn whole | same |

b5 SAY: "And remember the order, because each document handed you to the next one. How should it flow? Which port? Which room? Which box?"
| cue | said | desktop | phone |
|---|---|---|---|
| «order» | the order | the stage and strip clear; the cards grow into a row of four, 200 × 150 at y 200, icon + name + a line | 2 × 2, 238 × 150 at x 28 / 274, y 176 / 340 |
| «handed→hand5» | handed you to the next | an arrow runs along the four cards | 1 → 2 → 3 → 4 |
| «flow» | how should it flow? | card 1's line "how does it flow?" | same |
| «port» | which port? | card 2 "which port?" | same |
| «room» | which room? | card 3 "which room?", drawn whole | same |
| «box» | which box? | card 4 "which box?"; tracker slot 1 fills "Four diagrams", drawn whole | same; the pill in the lane |
- Motion: one open question passed along four cards, a broken line that heals, a cord going in. Longest quiet ≤ 12 words.
- Phone: the four icon cards y 80–150 stay, the problem strip y 580–640 stays; one document at a time between them.
### 9 · layers — The same network, three times (`layer-three-views`, new; SmallNet, the tracker)
Set from frame 1: **SmallNet** `full`, bare (five devices with names, gray links, no labels): desktop CoreSW (330, 210), IDF2SW (680, 210), PCs y 370; phone switches y 190, PCs y 390. Three page tabs along the top: "layer 1", "layer 2", "layer 3" (desktop x 90 / 210 / 330, y 100; phone x 90 / 270 / 450, y 96), all dashed. A strip for "leaves out:"
(desktop (60, 470), phone (36, 560) with its words on y 590). The tracker teaches slot 2.

b0 SAY: "The objective also splits diagrams a second way: by layer. Layer one is close to the physical diagram, without the walls and the rooms. Layers two and three split the logical one between them. Here's a small piece of our network: two switches and three computers. And watch what disappears from page to page."
| cue | said | desktop | phone |
|---|---|---|---|
| «layer» | by layer | the three tabs pulse in turn, 0.4 s apart | same |
| «one→one0» | layer 1 | tab 1 glows; a small `physical` DocIcon docks beside it (150, 100) | under the tab (90, 128) |
| «walls» | no walls, no rooms | the icon's walls fade | same |
| «two→two0» | layers 2 and 3 | tabs 2 and 3 glow; a `logical` DocIcon splits in two and docks at both | same |
| «logical→log0» | they split the logical one | both halves glow | same |
| «switches» | two switches | the icons leave; CoreSW and IDF2SW glow | same |
| «computers» | three computers | the three PCs glow | same |
| «disappears» | what disappears | the "leaves out:" label types in the strip | same |
| «page→page0» | page to page | two more pages peek out behind the drawing, drawn whole | same |

b1 SAY: "Layer one is the hardware: the devices, the ports they use, the kind of cable, and the speed. Floor2PC goes to F A zero slash one, on Cat 6. And between the two switches there's fiber, at one gigabit: from gig zero slash two on CoreSW, to gig zero slash one on IDF2SW."
| cue | said | desktop | phone |
|---|---|---|---|
| «Layer» | layer 1 | tab 1 fills | same |
| «ports» | the ports | port pills pop at every link end; the uplink's sit on the line at (405, 217) and (605, 217) | on the uplink (222, 197), (336, 197) and at Floor2PC's link only |
| «cable» | the kind of cable | the PCs' links read "Cat 6" on their midpoints | on Floor2PC's link only, end-anchored (396, 300) |
| «speed» | the speed | "100 Mbps" types beside them | (396, 326) |
| «Floor2PC» | Floor2PC on Fa0/1 | its link and "Fa0/1" glow | same |
| «Cat→cat1» | Cat 6 | the "Cat 6" on that link glows | same |
| «fiber» | fiber between switches | the uplink doubles: "fiber · 1 Gbps" (505, 246) | (280, 226) |
| «gig» | Gi0/2 on CoreSW | "Gi0/2" and CoreSW glow | same |
| «IDF2SW» | Gi0/1 on IDF2SW | "Gi0/1" and IDF2SW glow, drawn whole | same |

b2 SAY: "What does it leave out? VLANs, and IP addresses. It helps you spot a missing cable, or a link that's slower than it should be. But say somebody puts Floor2PC's port in VLAN thirty, and the line between the switches doesn't carry thirty. The cable's perfect, the link light is on, and the PC is still cut off. This page won't show you why."
| cue | said | desktop | phone |
|---|---|---|---|
| «leave» | what does it leave out? | the strip's label glows | same |
| «VLANs» | VLANs | "VLANs" types in the strip | same |
| «addresses» | IP addresses | " · IP addresses" types | same |
| «missing» | a missing cable | StaffPC2's link blinks out and back | same |
| «slower» | a slower link | the uplink's label turns amber for 1 s | same |
| «port→port2» | Floor2PC's port | "Fa0/1" glows | same |
| «thirty» | VLAN 30 | an amber what-if tag "VLAN 30" at Floor2PC's port (790, 290) | (396, 270), end-anchored |
| «perfect» | the cable's perfect | the link glows, ✓ on the cable | same |
| «cut» | cut off | a dot from Floor2PC reaches IDF2SW and stops at the uplink | same |
| «why» | this page won't show why | a "?" at the stopped dot, drawn whole | same |

b3 SAY: "Layer two. The same boxes, but now each port has a VLAN. StaffPC2 is in VLAN ten, and ExamPC2 in VLAN twenty. Upstairs, Floor2PC is in ten, with VLAN fifty for the phone on the same jack. And the line between the switches is a trunk, carrying ten, twenty, and fifty."
| cue | said | desktop | phone |
|---|---|---|---|
| «Layer» | layer 2 | tab 2 fills; the layer 1 labels and the amber tag fade | same |
| «boxes» | the same boxes | the devices glow once, unmoved | same |
| «StaffPC2» | StaffPC2, VLAN 10 | pill "VLAN 10" at its port (190, 320) | (76, 300) |
| «ExamPC2» | ExamPC2, VLAN 20 | pill "VLAN 20" (480, 320) | (250, 300) |
| «Floor2PC» | Floor2PC, VLAN 10 | pill "VLAN 10" (680, 320) | (420, 300) |
| «fifty» | voice VLAN 50 | " + 50" types, a small phone beside the PC (790, 370) | (490, 390) |
| «line→line3» | the line between them | the uplink glows | same |
| «trunk» | a trunk | the uplink's label "trunk" (505, 246) | (280, 226) |
| «carrying» | carrying 10, 20, 50 | three chips "10 · 20 · 50" under it (505, 272) | (280, 252) |

b4 SAY: "Port channels go on this page too, and spanning tree's root and blocked ports. So you open it to see how far a VLAN reaches, or where a loop could form. What does it leave out? Routing. You can see VLAN ten and VLAN twenty. You can't see how anything gets from one to the other."
| cue | said | desktop | phone |
|---|---|---|---|
| «channels» | port channels | a dashed second link draws above the uplink, a ring round both | same |
| «root» | STP root | a small tag "ROOT?" by CoreSW (230, 210) | (60, 190) |
| «blocked» | blocked ports | a block mark on the dashed link | same |
| «reaches» | how far a VLAN reaches | those marks leave; VLAN 10 lights from StaffPC2 over the trunk to Floor2PC | same |
| «loop» | where a loop could form | the dashed link comes back and a dot circles once | same |
| «leave→lv4» | what does it leave out? | the strip's label glows, its old words gone | same |
| «Routing» | routing | "routing between subnets" types in the strip | y 590 |
| «ten» | VLAN 10 | its two pills glow | same |
| «twenty» | VLAN 20 | its pill glows | same |
| «one→one4» | from one to the other | a dot from ExamPC2 reaches CoreSW and stops with a "?", drawn whole | same |

b5 SAY: "Layer three, and the picture comes apart. The boxes are now subnets. Ten dot sixty-one dot ten holds StaffPC2 and Floor2PC. Ten dot sixty-one dot twenty holds ExamPC2. And CoreSW stands between them, because it owns the gateway address in each one. The phones have a subnet too, left off here to keep it small. What does it leave out? Ports and cables."
| cue | said | desktop | phone |
|---|---|---|---|
| «Layer» | layer 3 | tab 3 fills; the VLAN pills, chips and links fade | same |
| «apart» | the picture comes apart | Floor2PC and ExamPC2 pass each other and take their `l3` places: StaffPC2 (180, 370), Floor2PC (320, 370) · ExamPC2 (730, 370); IDF2SW goes to 0 | StaffPC2 (96, 390), Floor2PC (232, 390) · ExamPC2 (426, 390) |
| «subnets» | subnets | the two hulls begin to draw | same |
| «holds» | 10.61.10.0/24 | the first closes round StaffPC2 and Floor2PC [90, 300, 410, 440], "10.61.10.0/24" (250, 290) | [28, 310, 320, 446], label y 300 |
| «twenty» | 10.61.20.0/24 | the second closes round ExamPC2 [570, 300, 890, 440], "10.61.20.0/24" (730, 290) | [340, 310, 512, 446] |
| «CoreSW» | CoreSW between them | CoreSW glows between the hulls (480, 200) with a layer 3 badge, a link to each hull | (270, 180) |
| «gateway» | the gateway in each | "10.61.10.1" (340, 252) and "10.61.20.1" (600, 252) on the links | (140, 262), (408, 262) |
| «phones» | the phones' subnet | a small dashed oval "10.61.50.0/24" shows at the right edge (850, 200) for 1.5 s and shrinks into a tag's place (780, 130) | oval (440, 190); tag (270, 480) |
| «small→two5» | to keep it small | the tag "2 of CoreSW's 5 subnets" types | same |
| «leave→out4» | what it leaves out | the strip's label glows | same |
| «Ports» | ports and cables | the strip: "switch ports, cables", drawn whole | y 590 |

b6 (predict) SAY: "Now look again, because a box is missing. IDF2SW was on the first two pages. It's still plugged in, and it's still working. So why isn't it on the layer three diagram? Take a second."
| cue | said | desktop | phone |
|---|---|---|---|
| «missing» | a box is missing | an empty dashed place pulses where IDF2SW stood (740, 210), clear of the address (600, 252) | (430, 190), clear of (408, 262) |
| «first» | on the first two pages | tabs 1 and 2 glow, a ghost IDF2SW shows in the place for 1 s | same |
| «working» | still working | its link light blinks in the ghost | same |
| «why» | why isn't it here? | "?" in the dashed place | same |
| «diagram→dia5» | the layer 3 diagram | tab 3 glows, drawn whole | same |
- predict `{ id: 'missing-switch', q: 'IDF2SW is working. Why isn\'t it on the layer 3 diagram?', options: ['It has no IP address', 'It doesn\'t route between subnets', 'It\'s on a different floor'], answer: 1, reveal: 'Layer 3 shows how packets get from one subnet to another. IDF2SW only moves frames inside a VLAN.' }`

b7 SAY: "Because it doesn't route. Layer three shows how packets get from one subnet to another, and that's CoreSW's job. IDF2SW only moves frames along, inside a VLAN. It does have an address, so we can manage it, but that makes it one more host in the ten subnet. If you asked what the box does, you've got it."
| cue | said | desktop | phone |
|---|---|---|---|
| «route» | it doesn't route | the "?" becomes "doesn't route" under the place (740, 262) | (430, 236) |
| «packets» | subnet to subnet | a dot goes from ExamPC2's hull through CoreSW to the other: the trip that stopped with "?" on layer 2 | same |
| «CoreSW's→core6» | CoreSW's job | CoreSW glows | same |
| «frames» | frames inside a VLAN | a dot runs inside the first hull only | same |
| «address» | it has an address | "10.61.10.3" pops as a small host dot above and between the two PCs in the first hull (250, 330) | (164, 342) |
| «host» | one more host | the dot glows beside the two PCs | same |
| «ten→sub6» | the .10 subnet | the first hull glows | same |
| «does#2→does6» | what the box does | CoreSW's badge glows, then the dashed place, drawn whole | same |
| «got→got6» | you've got it | sfx pop on the tabs, drawn whole | same |

b8 SAY: "And why not put it all on one big page? Every port, every VLAN, every subnet, and now nobody can read it. That's why we split them. Page three of the chapter has a tool that flips between them."
| cue | said | desktop | phone |
|---|---|---|---|
| «big» | one big page | the strip leaves; the layer 1 labels pile onto one drawing, overlapping on purpose (marked `data-obj` "clutter" so the lint knows) | same |
| «VLAN→pile7» | every VLAN | the second layer of labels lands on the pile | same |
| «subnet→pile8» | every subnet | the hulls land too | same |
| «read» | nobody can read it | a neutral ✕ over the pile | same |
| «split» | we split them | the pile fans out into three small pages, 260 × 180 at x 60 / 350 / 640, y 170 | three pages 150 × 150 in a row, y 180 |
| «three» | page 3 | a page card "page 3 · layer views" (480, 440) | (270, 440) |
| «flips» | flips the views | the three small pages light in turn, drawn whole | same |
- Motion: one network redressed three times, two PCs changing places, a box vanishing, a clutter pile fanning out. Longest quiet ≤ 12 words.
- Phone: SmallNet y 148–440, tabs on top, the "leaves out" strip y 560 / 590; the switches' names above them.
### 10 · commands — Ask the switches (`ask-switches`, new; a terminal card, SmallNet `flat`)
Set from frame 1: SmallNet `flat` with every label missing (desktop [40, 96, 440, 306], phone [28, 74, 512, 268]); a terminal card "CoreSW#" (desktop [470, 96, 920, 300]; phone [28, 280, 512, 420]); three layer lanes below, each "layer N" and empty (desktop baselines y 340 / 380 / 420, label x 60, commands x 150, a page slot at x 890;
phone baselines y 456 / 482, 516 / 542, 576 / 602, label x 36, commands x 118). **The drawing wears ONE layer at a time:** when a lane is done, its page shrinks to a DocIcon and parks at the lane's end, and the drawing is bare again.

b0 SAY: "So where does all this come from? Nobody remembers every port, and nobody has to. The switches know. You ask them, and you write down the answers. And each layer has its own commands."
| cue | said | desktop | phone |
|---|---|---|---|
| «remembers» | nobody remembers | a "?" over the bare drawing | same |
| «switches» | the switches know | CoreSW glows; the terminal's cursor blinks | same |
| «write» | write down the answers | a pencil glyph by the drawing | same |
| «commands» | its own commands | the three lanes' labels light in turn, drawn whole | same |

b1 SAY: "For layer one: show CDP neighbors. It lists the Cisco devices on the other end of your cables, and which port they're on. For other vendors there's show LLDP neighbors. Add show interfaces status, for each port's speed. One trap I'd watch for: CDP and LLDP work at layer two. But what they tell you, ports and cables, goes on the layer one page."
| cue | said | desktop | phone |
|---|---|---|---|
| «CDP» | show cdp neighbors | it types in the terminal and in lane 1 | same |
| «lists» | devices on your cables | output "IDF2SW · Gig 0/2 · Gig 0/1"; the uplink fills on the drawing | same |
| «cables→cab1» | your cables | the uplink glows | same |
| «port→port1» | which port they're on | "Gi0/2" and "Gi0/1" pop on the uplink | same |
| «LLDP» | show lldp neighbors | ", lldp neighbors" types in lane 1 | same |
| «status» | show interfaces status | it types; output "Fa0/1 connected a-100" | the lane's second line |
| «speed» | the speed | "100 Mbps" lands at StaffPC2's link | same |
| «trap» | one trap | an amber "!" at lane 1 | same |
| «work→prot1» | they work at layer 2 | a small "works at layer 2" tag over the terminal's two lines | same |
| «tell» | what they tell you | the labels on the drawing glow | same |
| «page→pg1b» | the layer 1 page | the drawing's page shrinks and parks at lane 1's end, drawn whole | same |

b2 SAY: "For layer two, show VLAN brief lists each VLAN and its ports, and show interfaces trunk lists what each trunk carries. For layer three, show IP interface brief gives the gateway addresses, and show IP route gives the subnets. If you learn only one per layer: CDP neighbors, VLAN brief, IP route. In Lab thirty-eight, you'll run them all."
| cue | said | desktop | phone |
|---|---|---|---|
| «VLAN» | show vlan brief | the drawing is bare again; it types in the terminal and lane 2 | same |
| «ports→por2» | each VLAN and its ports | "VLAN 10", "VLAN 20" land at the PCs | same |
| «trunk» | show interfaces trunk | types; "trunk · 10, 20, 50" lands on the uplink | same |
| «three» | layer 3 | page 2 parks at lane 2's end; the drawing is bare | same |
| «interface» | show ip interface brief | types in lane 3; ".10.1" and ".20.1" land at CoreSW | same |
| «route» | show ip route | types; two "C" lines; two small hulls | same |
| «one» | one per layer | the three lanes' first choices glow in turn: cdp neighbors · vlan brief · ip route | same |
| «route#2→rt2» | IP route | lane 3's choice stays lit | same |
| «thirty-eight» | in Lab 38 | LabStrip "Lab 38 · you run these" (desktop y 452–516, the lanes stay) | the terminal leaves, the lanes slide up to y 300–446; strip y 576–646 |

b3 SAY: "There are also discovery tools that ask every device for you, and draw a first version. But somebody still has to check it, and add what a tool can't see, like which room a cable goes to."
| cue | said | desktop | phone |
|---|---|---|---|
| «discovery» | discovery tools | the strip leaves; a gear glyph sweeps over the drawing, the layer 1 labels fill at once | same |
| «first→first3» | a first version | the drawing gets a "draft" tag | same |
| «check» | check it | an eye glyph moves along it | same |
| «see» | what a tool can't see | one label stays "?" at Floor2PC's far end | same |
| «room» | which room? | a pencil writes "room 214" over it; tracker slot 2 fills, drawn whole | same; the pill in the lane |

b4 (exam pin) SAY: "On the exam: cable types, ports, and speeds are layer one. VLANs and trunks are layer two. Subnets, gateways, and routes are layer three."
- pin `{ type: 'exam', at: 'bottom' }`. The drawing (desktop y 96–306, phone y 74–268) is already in the free band.
| cue | said | desktop | phone |
|---|---|---|---|
| «cable» | layer 1 | the drawing wears layer 1: ports, "Cat 6", speeds | same |
| «VLANs» | layer 2 | it flips to layer 2: VLAN pills, trunk | same |
| «Subnets» | layer 3 | it flips to layer 3: gateway addresses, hulls | same |
- Motion: commands typed, their answers landing on a bare drawing, each finished page parking in its lane. Longest quiet ≤ 12 words.
- Phone: drawing on top, terminal in the middle, lanes below; the terminal leaves for the lab strip and comes back.
### 11 · record — One line in the inventory (`asset-record`, new; DocSheet, RackArt)
Set from frame 1: IDF2SW itself, large, on the left (desktop [60, 190, 320, 250], RackArt `switch`; phone [120, 96, 420, 150]) with its cable. On the right an empty **DocSheet** "Asset inventory" (`inventory`: a barcode sticker on its edge; desktop [350, 90, 910, 440], maxRows 7; phone [28, 200, 512, 560], maxRows 6). The tracker teaches slot 3.

b0 SAY: "The diagrams tell you where a device is, and what it's plugged into. They don't tell you who made it, who owns it, or who'll send you a new one. That's the asset inventory: a list of everything the organization owns that matters to the network."
| cue | said | desktop | phone |
|---|---|---|---|
| «where» | where it is | a small diagram page (190, 130) glows | (60, 124) |
| «plugged» | what it's plugged into | its cable line glows | same |
| «made» | who made it? | "?" pops over the switch's logo plate | same |
| «new» | who sends a new one? | a dashed empty box "new?" under it (190, 330) | (470, 124) |
| «inventory» | the asset inventory | the sheet's title "Asset inventory" types; the diagram page leaves | same |
| «everything» | everything it owns | a stack of blank sheets fans out behind the page | same |
| «network→net0» | what matters | the sheets settle into one page, drawn whole | same |

b1 SAY: "Here's one page of it, for our second-floor switch. First, the hardware. The make and model: a Cisco twenty-nine sixty. The serial number, because the vendor will ask for it. The asset tag, which is our own numbered label on the box. Where it is, down to the rack position. Who owns it, and when we bought it."
| cue | said | desktop | phone |
|---|---|---|---|
| «page→page1» | one page of it | the sheet glows; the "new?" box leaves | same |
| «hardware» | hardware | a section tab "hardware" on the sheet's edge | same |
| «model» | make and model | row "model · Cisco 2960"; the faceplate glows | row 1 in focus |
| «serial» | the serial number | row "serial · ▮▮▮▮▮▮"; a small plate on the switch glows | row 2 |
| «vendor→ven1» | the vendor will ask | a phone glyph beside the row for 1 s | same |
| «tag» | the asset tag | row "asset tag · ▮▮▮▮"; a sticker lands on the switch (sfx tick) | row 3 |
| «label→label1» | our own label | the sticker glows | same |
| «position» | where it is | row "place · HQ, IDF-2, U5" | row 4 |
| «owns» | the owner | row "owner · IT" | row 5 |
| «bought» | when we bought it | row "bought · ▮▮▮▮", drawn whole | row 6, drawn whole |

b2 SAY: "Then the software: its name, its version, and where it's installed. One command, show version, gives you that, plus the model and the serial number. Then the licenses, the warranty, and the support contract. Those are the ones that cost money, so I'll take them slowly."
| cue | said | desktop | phone |
|---|---|---|---|
| «software» | software | the six hardware rows fold into one line "hardware ✓ 6 facts" (y 162) | y 272 |
| «version» | name and version | row "software · IOS ▮▮▮▮" (y 204) | y 322 |
| «installed» | where it's installed | row "on · IDF2SW, …" (y 246); two switch glyphs | y 372 |
| «show» | show version | a terminal chip `show version` under the switch (190, 330) | (270, 176) |
| «gives» | gives you that | the folded line and the software row glow together | same |
| «model→mod2» | plus the model | the serial plate and the logo plate on the switch glow | same |
| «licenses» | licenses | row "licenses · ?" (y 288) | y 422 |
| «warranty» | the warranty | row "warranty · ?" (y 330) | y 472 |
| «support» | the support contract | row "support · ?" (y 372) | y 522 |
| «money» | they cost money | a coin beside those three | same |

b3 SAY: "You'll also hear a longer name: configuration management database, or CMDB. Careful: here, configuration doesn't mean a switch's settings. It means how the pieces fit together. IDF2SW hangs off CoreSW, and the second floor's phones hang off IDF2SW. So if that switch fails, you can see who's going to call you."
| cue | said | desktop | phone |
|---|---|---|---|
| «longer→lng3» | a longer name | the sheet and switch step out | same |
| «database» | configuration management database | "configuration management database" types (480, 110) | on two lines (270, 100) / (270, 126) |
| «CMDB» | CMDB | " = CMDB" lands under it (480, 144) | (270, 160) |
| «settings» | not the settings | a ConfigCard [380, 180, 580, 300] gets a neutral ✕ and leaves | [170, 200, 370, 320] |
| «pieces» | how the pieces fit | three boxes come in: CoreSW, IDF2SW, phones (y 260, x 220 / 480 / 740) | vertical, x 270, y 250 / 370 / 490 |
| «hangs» | hangs off CoreSW | the first line draws | same |
| «phones» | the phones | the second line draws | same |
| «fails» | if it fails | IDF2SW goes dark, the phones after it (amber: a what-if) | same |
| «call» | who will call | a speech bubble at the phones, drawn whole | same |

b4 SAY: "And what doesn't belong here? How busy the switch is right now. That changes every second, and it's a job for monitoring, in chapter three point two. The switch's full settings don't belong here either. They're kept as a backup, and that's next class. The inventory is for facts that stay the same for months."
| cue | said | desktop | phone |
|---|---|---|---|
| «belong» | what doesn't belong? | the sheet and the switch are back in their places | same |
| «busy» | how busy it is | a wiggling meter tries to enter the sheet and stops with a neutral ✕ | same |
| «second→sec4» | every second | the meter wiggles faster | same |
| «monitoring» | monitoring | it flies to a chip "monitoring · chapter 3.2" (630, 480) | (270, 594) |
| «settings→set4» | the settings | a settings card tries, neutral ✕ | same |
| «backup» | kept as a backup | it flies to a chip "backup · next class" (190, 480) | (270, 634) |
| «class→class4» | next class | that chip glows | same |
| «months» | facts that last | the sheet's rows glow, drawn whole | same |
- Motion: a switch being labeled as its record fills, dependencies falling, two things turned away. Longest quiet ≤ 12 words.
- Phone: the switch on top, the sheet with one row in focus; the dependency chain vertical, alone on the frame.
### 12 · license — Licenses, warranty, support (`license-support`, new; DocSheet, Firewall)
Set from frame 1: one page only, "licenses", wide (desktop [120, 84, 840, 440], phone [28, 90, 512, 560]). No empty second page waits beside it.

b0 SAY: "A license is your permission to use something. There are two kinds. A perpetual license, you buy once, and you keep it. Support for it usually still costs extra. A subscription, you have to renew, often every year. And if you don't, features can stop working."
| cue | said | desktop | phone |
|---|---|---|---|
| «permission» | permission to use | a key glyph on the page (480, 150) | (270, 160) |
| «perpetual» | perpetual | a line "perpetual" (y 230, x 160–800) with one coin at its start, running on without end | y 240, x 50–490 |
| «buy→buy0» | you buy it once | the coin drops | same |
| «extra» | support costs extra | a small "+ support" under the line | same |
| «subscription» | subscription | a second line (y 340) made of year blocks, a coin on each | y 380 |
| «renew» | renew it | the next block draws on its coin | same |
| «stop» | features can stop | the last block has no coin: it empties, amber, drawn whole | same |

b1 SAY: "They're counted in different ways too: per device, per user, or per feature. So the inventory answers a money question. Say you paid for twenty seats, and twenty-three people use them. The vendor's audit will find that. Or you paid for twenty, and only twelve are used. Then you're wasting money every year."
| cue | said | desktop | phone |
|---|---|---|---|
| «device» | per device | the lines leave; a switch glyph (260, 160) | (100, 170) |
| «user» | per user | a person glyph (480, 160) | (270, 170) |
| «feature» | per feature | a gear glyph (700, 160) | (440, 170) |
| «twenty» | 20 paid for | a row of 20 small chairs (y 280, x 180–780), "paid: 20" | two rows of 10 (y 280 / 330) |
| «twenty-three» | 23 used | 23 dots sit down, three without a chair (amber), "used: 23" | same |
| «audit» | the vendor's audit | a magnifier stops on the three | same |
| «twelve» | only 12 used | 12 dots stay, 8 chairs are hollow, "used: 12" | same |
| «wasting» | wasting money | a coin falls from each hollow chair, drawn whole | same |

b2 SAY: "Here's the one that bites quietly. The clinic's firewall learns about new attacks from a subscription. Say nobody renews it. The firewall doesn't stop. Traffic keeps passing, and everything looks fine. But it has stopped learning, so a new attack can walk straight through. The early warning was a date, sitting in the inventory."
| cue | said | desktop | phone |
|---|---|---|---|
| «firewall» | the firewall | the page goes to 0, then the Firewall drawing stands alone (480, 250), traffic dots passing | (270, 280) |
| «learns» | learns new attacks | small signature cards drop into it, one after another | same |
| «renews» | nobody renews it | the cards stop; a calendar page reads "expired" (amber) | same |
| «passing» | traffic keeps passing | the dots go on | same |
| «fine→fine2» | everything looks fine | a ✓ over the traffic | same |
| «walk» | a new attack walks through | a striped dot passes too, amber | same |
| «date» | a date in the inventory | a one-line inventory strip "renew by ▮▮▮▮" slides in (480, 440), glowing, drawn whole | (270, 500) |

b3 SAY: "Now the hardware. New equipment usually comes with a warranty: the maker's promise to repair or replace it if it fails, until a certain date. A support contract is something you pay for on top. It can add software updates, engineers you can call, and a faster replacement. So write down both: when the warranty ends, and what the contract promises."
| cue | said | desktop | phone |
|---|---|---|---|
| «hardware» | the hardware | the firewall leaves; a new switch comes out of its box (300, 240) | (270, 180) |
| «warranty» | a warranty | a shield "warranty" slides in front of it | same |
| «fails→fai3» | if it fails | the switch goes dark behind the shield, and lights again | same |
| «date→dat3» | until a certain date | a calendar tag "until ▮▮▮▮" hangs on the shield | same |
| «contract» | a support contract | a second, larger shield "support contract" slides over the first; one coin | same |
| «updates» | software updates | a package pops at its right (560, 170), "updates" | (110, 330) |
| «engineers» | engineers | a headset (560, 250), "engineers" | (270, 330) |
| «faster» | a faster replacement | a truck (560, 330), "faster" | (430, 330) |
| «ends→end3» | when it ends | row "warranty ends · ▮▮▮▮" types on a strip (480, 420) | (270, 440) |
| «contract#2→con3» | what it promises | row "contract · level" under it (480, 458), drawn whole | (270, 484) |

b4 SAY: "How fast is faster? That's the level you bought. Next business day: call on a Friday morning, and the new switch arrives on Monday. Around the clock with four-hour replacement costs more, but the new one comes within about four hours, even if you call at three in the morning."
| cue | said | desktop | phone |
|---|---|---|---|
| «level» | the level you bought | the strip's "level" glows; everything else leaves | same |
| «business» | next business day | title "next business day" (300, 120); a week strip Fri · Sat · Sun · Mon [80, 150, 880, 230] | y 130; strip [28, 150, 512, 230] |
| «Friday» | call on Friday morning | a phone on Fri | same |
| «Monday» | arrives on Monday | a truck rolls over the weekend to Mon (sfx tick) | same |
| «clock» | around the clock | title "24×7 · 4 hours" (300, 300); a clock face (480, 350) | y 300; (270, 370) |
| «more» | costs more | two coins beside it | same |
| «four→fr4» | within four hours | an arc of 4 hours draws on the clock | same |
| «three» | at 3 a.m. | the hand runs 3:00 → 7:00, the box lands, drawn whole | same |

b5 SAY: "And when you call, the vendor will ask for two things: the serial number, and the contract. With those, they open an RMA, a return merchandise authorization. That means they've approved the return, and they ship you a new one. It's a short call, if the inventory is good."
| cue | said | desktop | phone |
|---|---|---|---|
| «vendor» | the vendor asks | the record strip "IDF2SW · serial ▮▮▮▮▮▮ · contract ▮▮▮▮" slides in [120, 90, 840, 136]; a speech bubble with two blanks [300, 160, 660, 230] | strip on two lines y 90–150; bubble y 170–240 |
| «serial» | the serial number | its bars fly into blank 1 | same |
| «contract» | the contract | its bars fly into blank 2 | same |
| «RMA» | an RMA | a form "RMA" (480, 280) | (270, 280) |
| «return» | its long name | "return merchandise authorization" types under it (480, 322) | (270, 322) |
| «approved→appr4» | they've approved it | the stamp "approved" lands on the form | same |
| «ship» | they ship a new one | the old switch goes left, a new one comes in from the right (y 390) | y 400 |
| «short» | a short call | NightBoard card 3 "Who replaces it?" appears at its `single` place and gets a ✓ (sfx pop), drawn whole | same |

- Motion: coins on a timeline, chairs and people counted, a firewall that stops learning, two shields, a truck across a weekend. Longest quiet ≤ 12 words.
- Phone: one thing on the stage at a time; every place above is given.
### 13 · flaw — Are we affected? (`flaw-search`, new; DocSheet grid, three SiteBoxes)
Set from frame 1: three sites (np-1-6 **SiteBox**: HQ, North, South; desktop x 160 / 480 / 800, y 150, 120 × 90; phone x 95 / 270 / 445, y 175), each with a few small device icons under it (2 / 1 / 1 drawn as "+ more" stacks, no counts claimed). Lower half: an inventory grid folded shut (desktop [120, 290, 840, 450],
phone [28, 300, 512, 540]).

b0 SAY: "Now watch the inventory at work. A switch vendor announces a serious flaw. It affects the thirty-five sixty, running any version older than twelve two fifty-five. And the manager asks one question: are we affected?"
| cue | said | desktop | phone |
|---|---|---|---|
| «announces» | a flaw is announced | a warning letter lands, large, over the folded grid [300, 290, 660, 420] (sfx pop) | [90, 300, 450, 430] |
| «thirty-five» | the 3560 | "Catalyst 3560" types on it (480, 340) | (270, 350) |
| «older» | older than 12.2(55) | "older than 12.2(55)" types (480, 376) | (270, 386) |
| «manager→man0» | the manager asks | a person at HQ | same |
| «affected» | are we affected? | a "?" over each site, drawn whole | same |

b1 SAY: "Without an inventory, somebody logs into every device, at three sites, one after another, and hopes they didn't forget one. There goes the morning."
| cue | said | desktop | phone |
|---|---|---|---|
| «logs» | log into every device | the letter docks as a chip "3560 · < 12.2(55)" (40, 84); a cursor hops from device to device at HQ | (36, 90) |
| «three» | three sites | it goes on to North, then South | same |
| «another» | one after another | a clock (480, 350) runs from 8:00 | (270, 380) |
| «forget» | did they forget one? | one device in South stays gray with a "?" | same |
| «morning» | the whole morning | the clock reads 12:00, drawn whole | same |

b2 SAY: "With one, you filter. Model: thirty-five sixty. The rows fall away until one is left. Then the version. You compare versions part by part, from the left. Twelve two forty-four is older than twelve two fifty-five, because forty-four is less than fifty-five. And twelve one is older than both, because one is less than two."
| cue | said | desktop | phone |
|---|---|---|---|
| «filter» | you filter | the clock leaves; the grid opens: six gray rows, a filter box | same |
| «Model» | model 3560 | "3560" types in the filter | same |
| «fall» | the rows fall away | five rows fold; one stays (y 330) | y 340 |
| «version» | then the version | the row's version cell glows | same |
| «part» | part by part | two tiles in three parts each: "12 · 2 · 44" (y 380) over "12 · 2 · 55" (y 424), x 300–560 | y 400 / 450, x 60–320 |
| «forty-four→v44» | 12.2(44) | the first tile glows, "12.2(44)" beside it | same |
| «fifty-five→v55» | 12.2(55) | the second glows; the first and the middle parts of both get an "=" between them | same |
| «less» | 44 is less than 55 | the last parts glow; the tag "older" on 12.2(44) | same |
| «one#3→v1» | 12.1 | a third tile "12 · 1" slides in above (y 336, the row steps up to y 250) | y 350 |
| «both» | older than both | its tag "oldest" | same |
| «two#3→v2» | 1 is less than 2 | the middle "1" and "2" glow, drawn whole | same |

b3 SAY: "That leaves one switch. CoreSW is our only thirty-five sixty, and it runs an older twelve two release. So yes, we're affected, by one switch. One minute, one answer. And the same record says it's under a support contract that includes updates, so we're allowed to download the fix. How you install it without breaking anything? That's next class."
| cue | said | desktop | phone |
|---|---|---|---|
| «one→one3» | one switch | the tiles leave; the one row glows | same |
| «CoreSW» | CoreSW | the row reads "CoreSW · 3560"; HQ's core lights, the "?"s on North and South go | same |
| «only→onl3» | our only 3560 | the row's model cell glows | same |
| «release» | an older 12.2 release | the version cell types "older 12.2 release", amber "!" | the row's second line |
| «affected→aff3» | yes, affected | HQ's "?" becomes an amber "!" | same |
| «minute» | one minute | a stopwatch "1 min" (sfx chime) | same |
| «contract» | under contract | the row's "support" cell gets a ✓ | same |
| «download» | allowed to download | a small package lands beside CoreSW, dashed; tracker slot 3 fills | the pill in the lane |
| «next» | next class | a "next class" tag on the package, drawn whole | same |
- Motion: a cursor crawling over three sites, rows folding to one, versions compared in parts. Longest quiet ≤ 12 words.
- Phone: sites y 130–220, the grid below; the version tiles take the folded rows' place.
### 14 · ipam — The address that looked free (`ipam-duplicate`, new; Binder, DocSheet, SmallNet pieces, tile strip)
Set from frame 1: the open **Binder**, desktop box [300, 130, 660, 350], phone [90, 190, 450, 410], three of its six tabs filled. The tracker's slots 1–3 are full; it teaches slot 4. **The star** (from b1): a switch in the middle (desktop (480, 150), phone (270, 150)) with three spokes: a label printer at the left (200, 300) / (110, 310), a tablet at the
right (760, 300) / (430, 310), a PC at the bottom (480, 350) / (270, 370).

b0 SAY: "I want to stop for a moment, because you're halfway. The diagrams find the box. The layer views show how it's connected. The inventory tells you who made it, and who replaces it. If those three feel different now, you're in good shape. Next, addresses."
| cue | said | desktop | phone |
|---|---|---|---|
| «halfway» | halfway | the binder glows; "halfway" (480, 104) | (270, 150) |
| «diagrams» | the diagrams | page 1 slides up with its icon: "which box?" (340, 400) | cards stacked, y 440 |
| «views» | the layer views | page 2: "how is it connected?" (x 480) | y 490 |
| «inventory» | the inventory | page 3: "who replaces it?" (x 620, on the next line y 440) | y 540 |
| «three→th0» | those three | the three pages glow together | same |
| «addresses» | addresses | the fourth, dashed tab glows, drawn whole | same |

b1 SAY: "A new label printer arrives, and somebody has to give it an address. They try ten dot sixty-one dot ten dot forty. Nothing answers, so it looks free. They type it in, the printer prints, and everybody's happy."
| cue | said | desktop | phone |
|---|---|---|---|
| «printer» | a label printer | the binder goes; the star draws and the printer comes out of its box | same |
| «try» | they try .40 | a ping dot goes out from the PC: "10.61.10.40 ?" | same |
| «Nothing» | nothing answers | the dot fades at the tablet, which is asleep (dimmed) | same |
| «type» | they type it in | the printer's tag "10.61.10.40" types (200, 364) | (110, 374) |
| «prints» | it prints | a label slides out (sfx pop), drawn whole | same |

b2 SAY: "Until the afternoon. Now the printer works, and then it doesn't. And in an exam room, a tablet keeps dropping off the network, and coming back. Two strange faults, on two devices that have nothing to do with each other. Except for one thing."
| cue | said | desktop | phone |
|---|---|---|---|
| «works» | works, then doesn't | the printer's link blinks on and off | same |
| «tablet» | a tablet too | the tablet wakes; its link blinks in the opposite rhythm | same |
| «strange» | two strange faults | a red "!" on each (sfx buzz) | same |
| «nothing→noth1» | nothing to do with each other | the printer and the tablet pulse at opposite sides | same |
| «Except» | except for one thing | the tablet's tag "10.61.10.40" types: the same address, drawn whole | (430, 374) |

b3 SAY: "They have the same address. Dot forty sits inside CoreSW's DHCP pool, its scope, and the tablet already had it. It was only asleep when somebody checked. No answer doesn't mean nobody's home. So now a computer sends its ARP question, who has dot forty, and both of them answer. Traffic goes to one, then the other, and each keeps dropping out."
| cue | said | desktop | phone |
|---|---|---|---|
| «same» | the same address | both tags glow red | same |
| «pool» | inside the DHCP pool | a number bar .1 … .254 draws under the star [120, 430, 840, 470], ".21 and up" shaded "DHCP pool", a marker at .40 | [28, 440, 512, 480] |
| «scope» | its scope | " = scope" types on the shaded part | same |
| «asleep» | it was asleep | the tablet dims for a moment | same |
| «home» | nobody home? | a neutral ✕ on the ping dot's "free?" tag | same |
| «ARP» | the ARP question | the PC sends "who has .40?" to both | same |
| «both» | both answer | two reply dots come back | same |
| «Traffic» | one, then the other | a stream swings from the printer to the tablet and back | same |
| «dropping→drop2» | each drops out | both links blink in turn, drawn whole | same |

b4 SAY: "What was missing is IPAM, IP address management: one record of every subnet and every address. For each one, it lists the network and its mask, the VLAN, what it's for, the gateway, which part DHCP hands out, and who has each static address. And it tells you how full it is."
| cue | said | desktop | phone |
|---|---|---|---|
| «IPAM» | IPAM | the star shrinks into [560, 90, 920, 400] and stays; the **DocSheet** "IPAM · VLAN 10" opens [40, 84, 520, 440]; the bar leaves | star [28, 84, 512, 270]; sheet [28, 280, 512, 640], pitch 46 |
| «management» | IP address management | "IP address management" types under its title | same |
| «every» | every subnet, every address | the sheet's empty lines draw | same |
| «lists→lst4» | it lists | a pencil starts at the first line | same |
| «mask» | the network and mask | row "network · 10.61.10.0/24"; a hull with that label closes round the star | in focus |
| «VLAN» | VLAN and purpose | row "VLAN 10 · staff" | same |
| «gateway» | the gateway | row "gateway · 10.61.10.1"; the star's switch gets ".1" | same |
| «DHCP» | what DHCP hands out | row "scope · .21 and up"; the tablet's .40 turns "from DHCP" | same |
| «static» | the static ones | row "static · .1 – .20"; the printer's .40 tag drops off: it's empty | same |
| «full» | how full | row "used" with a fill bar, drawn whole | same |

b5 SAY: "Look at our own page. Dot one to dot twenty are excluded from the pool. They're for static addresses, the ones you set by hand. Dot one is the gateway. Dot three is IDF2SW. Dot six is our monitoring server. And from twenty-one up, DHCP hands them out. What it leaves out is where each device is. That's the inventory's job."
| cue | said | desktop | phone |
|---|---|---|---|
| «page» | our own page | the star leaves; the sheet glows | the sheet folds to its title line, y 84–130 |
| «twenty» | .1 to .20 | a strip of 20 tiles, NUMBERS only (desktop [560, 100, 900, 270], 4 rows × 5) | [28, 150, 512, 270] |
| «excluded» | excluded from the pool | the strip's tag "excluded from DHCP" (730, 86) | (270, 142) |
| «static» | static | " · static" types on it | same |
| «gateway» | .1 the gateway | tile 1 fills; ONE caption pill under the strip names it: ".1 · gateway" (730, 300) | (270, 300) |
| «IDF2SW» | .3 IDF2SW | tile 3 fills; caption ".3 · IDF2SW" | same |
| «monitoring» | .6 MonitorServer | tile 6 fills; caption ".6 · MonitorServer"; then .2, .5 and .10 fill gray: already taken | same |
| «twenty-one» | .21 and up: DHCP | a second band "DHCP · .21 and up" [560, 330, 900, 366] | [28, 330, 512, 366] |
| «where» | where each device is | "leaves out: where it is" (560, 430) | (36, 410) |
| «inventory's» | the inventory's job | the inventory DocIcon glows beside it (840, 424), drawn whole | (460, 404) |

b6 (predict) SAY: "So, the printer. Here are three offers. Dot forty-one. Dot six. Or dot twelve. Which one would you give it? Take a second and pick."
| cue | said | desktop | phone |
|---|---|---|---|
| «printer» | the printer | the "leaves out" line goes; the printer waits at (610, 440), its tag empty | (80, 470) |
| «forty-one» | .41 | card ".41" (700, 440) | (210, 470) |
| «six» | .6 | card ".6" (780, 440) | (330, 470) |
| «twelve» | .12 | card ".12" (860, 440) | (450, 470) |
| «Which» | which one? | the three cards glow in turn | same |
- predict `{ id: 'printer-address', q: 'Which address would you give the new printer?', options: ['10.61.10.41', '10.61.10.6', '10.61.10.12'], answer: 2, reveal: '.41 is in the DHCP scope, so a client can be given it later. .6 is MonitorServer. .12 is in the static range and free: use it, and write it down.' }`

b7 SAY: "Dot twelve. Dot forty-one belongs to DHCP, so sooner or later a client may get it. Dot six is taken. Twelve is in the static range, and nobody has it. If you checked the page before you picked, that's the habit. And then comes the step people skip: you write it down."
| cue | said | desktop | phone |
|---|---|---|---|
| «twelve» | .12 | card ".12" gets a ✓ (sfx pop) | same |
| «forty-one» | .41 | card ".41" greys, neutral ✕; reason "DHCP's" under it (700, 488) | (210, 520) |
| «client→cl6» | a client may get it | the DHCP band glows and hands a dot to ".41" | same |
| «taken» | .6 is taken | card ".6" greys, neutral ✕, "taken" (780, 488); tile 6 glows | (330, 520) |
| «static» | in the static range | tile 12 glows, empty | same |
| «checked→bef6» | you checked the page | a magnifier passes over the strip | same |
| «habit» | the habit | the sheet glows | same |
| «write» | write it down | tile 12 fills, caption ".12 · label printer"; the printer's tag ".12", drawn whole | same |
- Motion: a printer and a tablet fighting over one tag, a stream swinging, each row of the page repairing the star, a strip of tiles. Longest quiet ≤ 12 words.
- Phone: star y 100–400; then star on top and sheet below; then strip, caption, band and cards from top to bottom (y 142–520).
### 15 · ddi — When a spreadsheet isn't enough (`ddi-tool`, new; DocSheet `sheet`)
Set from frame 1: the IPAM page as a small spreadsheet (desktop [40, 90, 440, 330]; phone [28, 90, 512, 280]); beside it (desktop x 480–920, phone y 310–560) the two people who edit it, at their desks.

b0 SAY: "At a small site, that page can be a spreadsheet. It works until two people edit it at the same time, or until somebody forgets to write one down."
| cue | said | desktop | phone |
|---|---|---|---|
| «spreadsheet» | a spreadsheet | the grid's lines draw | same |
| «two» | two people at once | a line runs from each person into the same cell; one entry overwrites the other (amber) | same |
| «forgets» | somebody forgets | a new printer appears beside the sheet (600, 380), no row for it, drawn whole | (270, 500) |

b1 SAY: "So bigger networks use an IPAM tool, often sold as one product called DDI: DNS, DHCP, and IPAM. Because they're connected, new leases and names show up by themselves. It scans for addresses nobody wrote down. It remembers who had an address last Tuesday. And it stops you from planning two subnets that overlap."
| cue | said | desktop | phone |
|---|---|---|---|
| «tool» | an IPAM tool | the people leave; a box "IPAM" [760, 100, 880, 150] | [360, 310, 480, 356] |
| «product→prod1» | one product | two more boxes beside it, x 500 and 630 | x 60 and 210 |
| «DNS» | DNS | the first box (x 500) types "DNS" | same |
| «DHCP» | DHCP | the second types "DHCP" | same |
| «IPAM#2→ip1» | and IPAM | the three snap together: "DDI" over them (690, 88) | under them (270, 384) |
| «leases» | leases show up | rows type themselves into the sheet | same |
| «scans» | it scans | a sweep line crosses; the forgotten printer gets its row | same |
| «wrote→wrote1» | nobody wrote it down | the printer glows, then leaves | same |
| «Tuesday» | who had it last Tuesday? | a history strip [500, 220, 880, 270], one day glows | [60, 420, 480, 470] |
| «overlap» | no overlapping subnets | two bars slide over each other and stop, neutral ✕ [500, 310, 880, 380], drawn whole | [60, 500, 480, 570] |

b2 SAY: "My favorite is the warning. Say it tells you that a subnet is ninety-two percent full. Nothing is broken yet. You've got time to make room, or plan a second subnet. Wait until it's really full, and the next laptop gets no lease. It gives itself a one sixty-nine dot two fifty-four address, and reaches nothing."
| cue | said | desktop | phone |
|---|---|---|---|
| «warning» | the warning | the right side clears; a wide fill bar [500, 110, 880, 160], "VLAN 10" | [40, 330, 500, 376] |
| «ninety-two» | 92% full | it fills to 92%, amber cap, a bell | same |
| «time» | you've got time | a calendar beside the bell | same |
| «second» | a second subnet | a second, empty bar draws under it [500, 190, 880, 240], dashed | [40, 404, 500, 450] |
| «full#2» | really full | the first bar reaches 100%; the second one goes | same |
| «laptop» | the next laptop | a laptop knocks (690, 330) and gets "no lease", red (sfx buzz); tracker slot 4 fills | (270, 500); the pill in the lane |
| «sixty-nine» | 169.254.x.x | its tag types "169.254.x.x" (690, 390) | (270, 560) |
| «reaches» | reaches nothing | its ping dot dies at the bar's edge, drawn whole | same |

b3 (exam pin) SAY: "On the exam: before you give a device a static address, check the IPAM record. And if a subnet is filling up, the tool that warns you first is IPAM."
- pin `{ type: 'exam', at: 'bottom' }`. Free band: desktop as it is (sheet y 90–330, bar y 110–160); phone the sheet narrows to [28, 84, 270, 280] and the bar goes beside it, [290, 130, 500, 180].
| cue | said | desktop | phone |
|---|---|---|---|
| «before» | before you give it | a printer glyph waits at the sheet's edge | same |
| «check» | check the record | the sheet glows, a magnifier on it | same |
| «filling» | filling up | the bar climbs to 92% and its bell rings | same |
- Motion: two people colliding in a cell, three boxes snapping together, a bar filling. Longest quiet ≤ 12 words.
- Phone: the sheet on top, the tool or the bars below it.
### 16 · sla — A promise with numbers in it (`sla-contract`, new; DocSheet `sla`, the pizza tiles)
Set from frame 1: headquarters at the left (desktop (130, 240), phone (90, 150)) and the internet provider at the right (desktop (830, 240), phone (450, 150)), each with its name under it, and the internet line between them. The SLA page's box, whenever it is open: desktop [270, 84, 690, 484] (8 rows, pitch 42);
phone [28, 234, 512, 594] (8 rows, pitch 38, first baseline y 306). The page covers the middle of the line on desktop, so the ✕ sits on the stub that stays visible, (225, 240). The tracker teaches slot 5.

b0 SAY: "Everything so far, we wrote about ourselves. The next page is a promise from somebody else. The internet line goes down, and you call the provider. They say: we'll look into it, it'll be fixed soon. How long is soon? An hour? Tomorrow?"
| cue | said | desktop | phone |
|---|---|---|---|
| «promise» | a promise | the provider glows | same |
| «down» | the line goes down | a red ✕ on the line (225, 240) (sfx buzz) | (170, 150) |
| «call» | you call | a phone at headquarters | same |
| «soon» | "soon" | the provider's bubble: "soon" (760, 150) | (400, 90) |
| «Tomorrow» | an hour? tomorrow? | "soon = ?" types (480, 200), drawn whole | (270, 230) |

b1 SAY: "A service-level agreement, an SLA, turns soon into a number. It's a written agreement between a provider and a customer. It says what level of service you'll get, how it's measured, and what happens if you don't get it."
| cue | said | desktop | phone |
|---|---|---|---|
| «Service-level» | an SLA | "soon" is struck out; an empty **DocSheet** "Service-level agreement" rises between them | below them |
| «written» | a written agreement | two signature lines at its foot, one toward each side | same |
| «level» | what you get | row "target ·" | same |
| «measured» | how it's measured | row "measured by ·" | same |
| «happens» | what happens if not | row "if missed ·" | same |

b2 SAY: "You already know one. The pizza shop says: thirty minutes, or it's free. Thirty minutes is the target. The tracker in the app is the measurement. Free is what happens if they miss it. And the fine print says: not in storms. That's the part that doesn't count."
| cue | said | desktop | phone |
|---|---|---|---|
| «pizza» | the pizza shop | a pizza box lands left of the page (140, 370) | the two ends leave; the box takes their place (270, 150) |
| «thirty» | 30 minutes, or free | "30 min, or it's free" prints on its lid | same |
| «target» | the target | "30 minutes" flies to the row "target" | same |
| «tracker» | the measurement | "the app's tracker" flies to "measured by" | same |
| «measurement→meas2» | the measurement | that row glows | same |
| «Free#2» | if missed | "it's free" flies to "if missed" | same |
| «print→fin2» | the fine print | a magnifier on the lid's smallest line | same |
| «storms» | not in storms | a small row "doesn't count · storms" | same |
| «count» | what doesn't count | that row glows, drawn whole | same |

b3 SAY: "And here's where the pizza helps the most. A free pizza doesn't save a party that's already ruined. A credit on your bill doesn't pay for an afternoon of canceled appointments. The SLA tells you what to expect. It doesn't stop the failure. That part is still your job."
| cue | said | desktop | phone |
|---|---|---|---|
| «pizza→piz3» | where the pizza helps | the pizza box opens | same |
| «party→party3» | the party | under the provider, a table with party hats (825, 380) | takes the box's place, y 90–225 |
| «ruined» | a ruined party | the hats droop; an empty plate beside the free pizza | same |
| «credit» | a credit on your bill | the pizza turns into a bill with a small minus | the picture changes to the bill |
| «appointments» | canceled appointments | the table turns into a calendar with six crossed lines, much bigger than the bill | then to the calendar |
| «expect» | what to expect | the page glows | same |
| «stop» | it doesn't stop the failure | "leaves out: a guarantee" types under the page (480, 508); the ✕ on the line pulses | (36, 622) |
| «job→job3» | still your job | a person beside the line, drawn whole | same |

b4 SAY: "Now let's say this is ours, for headquarters' internet line. Availability: ninety-nine point nine percent, each month, not each year. Response: a critical ticket is acknowledged within fifteen minutes. Resolution: a critical outage is fixed within four hours."
| cue | said | desktop | phone |
|---|---|---|---|
| «ours» | our SLA | the pizza words leave; the page clears | the two ends come back |
| «Availability» | 99.9% a month | row "availability · 99.9%" | y 306 |
| «month→mo4» | each month | " a month" types; a calendar page glows | same |
| «Response» | response, 15 min | row "response · 15 min" | y 344 |
| «acknowledged» | acknowledged | a "we got it" bubble at the provider | same |
| «Resolution» | resolution, 4 h | row "resolution · 4 h" | y 382 |
| «fixed» | fixed | a wrench on the line at (225, 240), drawn whole | (170, 150) |

b5 SAY: "This is the pair people mix up, so I'll pull them apart. Response: somebody has answered, and taken the ticket. Resolution: it works again. So fifteen minutes after your call, the line can still be down, and the promise is kept. And your own team can be a provider too. Promise the clinic fifteen minutes, and that ticket goes to the top of your list."
| cue | said | desktop | phone |
|---|---|---|---|
| «pair» | the pair people mix up | the two rows lift off the page; the page goes to 0 | same |
| «apart» | pull them apart | a timeline draws from "call" (desktop y 380, x 120–840, "not to scale" at its end) | vertical, x 90, y 240–600 |
| «answered» | somebody answered | a mark "15 min · response: acknowledged" (300, 350) | (110, 330) |
| «works» | it works again | a mark "4 h · resolution: works again" (700, 350) | (110, 560) |
| «still» | still down | the line between the marks blinks amber | same |
| «kept» | the promise is kept | a ✓ at the first mark | same |
| «team» | your own team | the provider's end becomes your own desk with three tickets | same |
| «clinic→cli5» | you promise 15 minutes | "15 min" lands on the middle ticket | same |
| «top» | top of your list | that ticket jumps to the top of the pile, drawn whole | same |

b6 SAY: "The rest is shorter. Performance: the most latency, or delay, and the most packet loss you should see. Support hours, and who to escalate to: who comes in when the first person can't solve it. A monthly report. And service credits, money off the bill when they miss a target."
| cue | said | desktop | phone |
|---|---|---|---|
| «rest» | the rest | the timeline leaves; the page is back with its three rows; the line is whole again | same |
| «latency» | latency | row "latency · < 30 ms"; a dot crosses the line on the visible stubs with a small timer | y 420; the line above |
| «loss» | packet loss | row "loss · < 0.1%"; ten dots cross, one drops out | y 458 |
| «hours» | support hours | row "support · 24×7"; a clock face goes round once | y 496 |
| «escalate» | escalate | a second person steps up behind the first at the provider | same |
| «solve→slv6» | can't solve it | the second one takes the ticket | same |
| «report» | a monthly report | row "report · monthly"; a page slides from the provider to headquarters | y 534 |
| «credits» | service credits | row "if missed · credits"; a coin comes back along the line | y 572 |
| «target» | a missed target | that row glows, drawn whole | same |
- Motion: a vague word struck out, pizza words landing on a page, a timeline with two promises, a line that acts out each number. Longest quiet ≤ 12 words.
- Phone: the two ends (or one picture) y 90–225, the page y 234–594 below.
### 17 · nines — What a percentage costs in minutes (`uptime-steps`, new)
Set from frame 1: a month as a bar: 30 day cells in one strip (desktop x 60–900, y 110–160; phone 3 rows of 10, x 40–500, y 90–210). Under it a sum lane (desktop y 210–300; phone y 240–360), then a ladder of four empty rungs (desktop x 200–760, y 330–500, pitch 44; phone x 28–512, y 390–620, pitch 58).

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
| «work→work1» | it has to work | a light runs along the strip | same |
| «percent→pct1» | 99.9% of that time | the strip fills solid but for its last edge | same |
| «rest» | the rest | a thin sliver at the strip's end turns amber, tag "0.1% · drawn bigger", end-anchored (900, 188) | tag end-anchored (500, 230) |
| «thousand» | one in a thousand | "0.1% = 1 / 1,000" types | same |
| «divide» | divide by 1,000 | a decimal point appears after 43200 and hops left over three digits: "43.2" | same |
| «Forty-three» | 43.2 minutes | rung 2 fills: "99.9% · 43.2 min a month" (sfx tick) | same |
| «dead» | dead for 45 minutes | the amber sliver blinks | same |
| «month→mon1» | every month | " · every month" types beside the rung | second line |
| «kept» | the promise is kept | a ✓ on the rung, drawn whole | same |

b2 SAY: "Now the pattern. Each nine you add allows ten times less. So one more nine, ninety-nine point nine nine: four point three minutes a month. And one nine fewer, plain ninety-nine percent, is ten times more. That's over seven hours, every month."
| cue | said | desktop | phone |
|---|---|---|---|
| «ten» | ten times less | an arrow "÷ 10" beside the ladder, pointing down | same |
| «nine#4→lab2» | 99.99% | rung 3's label "99.99%" | same |
| «four» | 4.3 minutes | rung 3 "4.3 min"; rung 4 "99.999% · 26 s" follows, quietly | same |
| «fewer» | one nine fewer | the arrow flips: "× 10", pointing up | same |
| «plain» | plain 99% | rung 1's label "99%" | same |
| «seven» | over 7 hours | rung 1 "7.2 h", drawn whole | same |

b3 SAY: "People call ninety-nine point nine three nines. The exam also asks per year. I wouldn't learn a table. Learn one line: three nines, forty-three minutes a month, almost nine hours a year. Then move by ten. Four nines: divide nine hours by ten, and it's a bit less than one hour, about fifty-three minutes. Five nines, divide again: about five minutes."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | three nines | the three 9s of "99.9%" pulse; "three nines" types beside them | same |
| «year» | per year | a second column "a year" draws on the ladder | a second figure in each rung |
| «line» | learn one line | rungs 1, 3 and 4 dim; rung 2 glows | same |
| «forty-three→ft3» | 43 minutes | "43.2 min" glows | same |
| «hours» | almost 9 hours | rung 2's year "8.76 h" | same |
| «move» | move by ten | the "÷ 10" arrow steps to rung 3 | same |
| «divide→div3» | divide 9 hours by 10 | "8.76 h" lifts off rung 2 | same |
| «less» | less than an hour | "8.76 h ÷ 10" types in the sum lane | same |
| «fifty-three» | 53 minutes | " = 52.6 min"; it lands on rung 3 | same |
| «again» | again | the arrow steps to rung 4, drawn whole | same |
| «five#2» | 5 minutes | rung 4 "5.3 min"; rung 1 "3.65 days" follows, drawn whole | same |
- Motion: a month in cells, a sum built term by term, a decimal point that hops, an arrow stepping down a ladder. Longest quiet ≤ 12 words.
- Phone: the strip in three rows, the sum on two lines, four rungs of 52 with two figures each.
### 18 · fifty — The fifty-minute month (`fifty-minutes`, new)
Set from frame 1: last month as a week-by-week calendar (desktop [60, 104, 560, 434], 5 rows × 7; phone [28, 110, 512, 390]), cells holding minutes only; at the right (desktop x 600–900, rows y 130 + 50 n) / below (phone y 430 + 50 n) an empty tally: "down", "doesn't count", "counts", "allowed". A small `sla` DocIcon sits
at the left of the "allowed" row (desktop (620, 270), phone (50, 574)).

b0 SAY: "Here's how the exam likes to test this. Last month, our line was down for fifty minutes in all. Twenty of them were on a Sunday, at two in the morning, while the provider did planned work. The other thirty were on a Wednesday afternoon, with a full waiting room."
| cue | said | desktop | phone |
|---|---|---|---|
| «exam→exam0» | how the exam tests it | the tally's four labels light | same |
| «fifty» | 50 minutes in all | tally "down · 50 min" | same |
| «Sunday» | 20 on Sunday | a Sunday cell fills "20" (gray hatch) | same |
| «planned» | planned work | a callout from it with a moon and a wrench (320, 460) | (150, 408) |
| «Wednesday» | 30 on Wednesday | a Wednesday cell fills "30" (red) (sfx buzz) | same |
| «waiting» | a full waiting room | the callout changes to four people waiting, drawn whole | (300, 408) |

b1 (predict) SAY: "The SLA says ninety-nine point nine percent a month, and that's forty-three minutes. It also says: not counting the maintenance window, the hours agreed in advance for planned work. Ours is Sundays, from one to three. So, fifty minutes down. Did the provider break the promise?"
| cue | said | desktop | phone |
|---|---|---|---|
| «says→says1» | the SLA says | the SLA icon glows | same |
| «forty-three» | 43.2 allowed | tally "allowed · 43.2 min" | same |
| «window» | the maintenance window | a bracket over every Sunday | same |
| «Sundays» | Sundays 1–3 | the bracket's tag "Sun 01:00–03:00" above the calendar, starting at its Sunday column's edge (y 92) | starts at x 28, y 98 |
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
| «compare» | compare | "30 < 43.2" (sfx pop) (750, 350) | (270, 624) |
| «kept» | the promise was kept | a ✓, drawn whole | same |

b3 SAY: "And it was still a terrible Wednesday. Both are true. If you took out the window before you compared, you've got the method. And if a business wants those Sunday hours to count too, it has to ask for that before it signs."
| cue | said | desktop | phone |
|---|---|---|---|
| «terrible» | a terrible Wednesday | the Wednesday cell pulses, next to the ✓ | same |
| «true» | both are true | the cell and the ✓ glow together | same |
| «compared→cmp3» | before you compared | "30 < 43.2" glows | same |
| «method» | the method | the numbers 1, 2, 3 glow in turn | same |
| «Sunday» | Sundays count too? | the bracket over the Sundays turns dashed | same |
| «ask→ask3» | it has to ask | a hand rises at the SLA icon | same |
| «signs» | before it signs | a pen hovers over the SLA icon, drawn whole | same |
- Motion: a calendar whose cells fly into a tally, a comparison. Longest quiet ≤ 12 words.
- Phone: the calendar y 110–390, one callout under it, the tally's four rows y 430–580, the comparison y 624.
### 19 · links — Two lines, two providers (`two-links`, new)
Set from frame 1: headquarters at the left (desktop (130, 250), phone (270, 155)), "the internet" cloud at the right (desktop (830, 250), phone (270, 480)), one line between them labeled "99.9%" (desktop y 220, phone x 190). Two time bars later (desktop x 120–840, y 370 / 400; phone x 40–500, y 545 / 572); sum lane desktop y 440 / 475, phone y 604 / 632.

b0 SAY: "The practice manager remembers that Wednesday. The promise was kept, and the waiting room was still full. Forty-three minutes is too long, so now they want four nines. But the provider only sells three. You could argue with the provider. Or you could stop depending on one line."
| cue | said | desktop | phone |
|---|---|---|---|
| «manager» | the practice manager | a person at headquarters | same |
| «Wednesday» | that Wednesday | fifty's red cell "Wed · 30" docks as a chip over them (130, 170) | (90, 102) |
| «kept→kept0» | the promise was kept | a small ✓ beside the chip | same |
| «Forty-three» | 43 minutes is too long | "43.2 min a month" beside the line, amber | same |
| «four» | they want four nines | the bubble "99.99%" | same |
| «three→thr0» | sells three nines | the line's label "99.9%" pulses | same |
| «argue» | argue? | a neutral ✕ on the bubble | same |
| «one» | not one line | a second, dashed line draws (y 290), drawn whole | x 350 |

b1 SAY: "Add a second line. Line one is down point one percent of the time. Line two, the same. You only lose the internet when both are down at the same moment. That's one thousandth of one thousandth: one in a million. Four nines allows one in ten thousand. So two ordinary lines beat it, a hundred times over."
| cue | said | desktop | phone |
|---|---|---|---|
| «second» | a second line | the dashed line turns solid, "99.9%" | same |
| «one» | line 1 down 0.1% | the time bars draw; a sliver on bar 1 | same |
| «two» | line 2 the same | a sliver on bar 2, elsewhere | same |
| «both» | both at once | the bars slide; the slivers meet once and glow red | same |
| «thousandth» | 1/1,000 of 1/1,000 | "0.1% of 0.1%" types | same |
| «million» | one in a million | " = 1 in 1,000,000" | same line |
| «Four» | four nines | "99.99% allows 1 in 10,000" types under it | y 632 |
| «beat→beat1» | two lines beat it | the first sum gets a ✓ | same |
| «hundred» | a hundred times over | "100 × better" pops at its end, drawn whole | same |

b2 SAY: "But that sum has two conditions. First, the router has to switch over by itself, like the backup route in chapter two point one. And second, the lines have to be independent: two providers, and two routes into the building. If both cables lie in the same trench, one backhoe takes them both. And your one in a million happens on a Wednesday."
| cue | said | desktop | phone |
|---|---|---|---|
| «conditions» | two conditions | the bars leave; "1" and "2" pulse at y 90 | y 76 / 104 |
| «switch» | switch over by itself | "1 · automatic failover" types (260, 90); line 1 dims and the traffic hops to line 2 | (270, 76) |
| «backup→bk2» | the backup route | a small route card "S* backup" at the router fades in and out | same |
| «second→sec2» | the second condition | the "2" pulses | same |
| «independent» | independent | "2 · independent lines" types (690, 90) | (270, 104), headquarters keeps clear below |
| «providers» | two providers | two provider signs, one per line | same |
| «routes» | two routes | the lines swing apart: one enters at the front, one at the back | same |
| «trench» | the same trench | what-if: the lines come together in one trench (amber) | same |
| «backhoe» | one backhoe | a backhoe rolls in (sfx thud); both lines ✕, red | same |
| «million→mil2» | your one in a million | "1 in 1,000,000" shakes | same |
| «Wednesday» | on a Wednesday | the "Wed" chip comes back, drawn whole | same |

b3 SAY: "So when the exam says the business needs more uptime than the SLA of its only link, the answer is a second, independent link, with automatic failover. You've built one: the backup line in Lab twenty-seven. An SLA doesn't make a line better. A design does."
| cue | said | desktop | phone |
|---|---|---|---|
| «needs» | needs more uptime | trench, backhoe, ✕s and chip are gone; "needs 99.99%" at headquarters | same |
| «only» | its only link | the single line "99.9%", the place of the second one empty | same |
| «second» | a second link | the second line draws, apart from the first | same |
| «failover» | automatic failover | line 1 dims, the traffic hops across, ✓ | same |
| «Lab» | Lab 27 | a tag "you built this · Lab 27" (480, 440) | (270, 604) |
| «design» | a design does | both routes glow; tracker slot 5 fills, drawn whole | same; the pill in the lane |
- Motion: two time bars sliding until their gaps meet, a backhoe, traffic that hops to the other line. Longest quiet ≤ 12 words.
- Phone: headquarters y 155, cloud y 480, two vertical lines; the bars and the sum under them.
### 20 · agreements — The SLA's relatives (`agreement-cards`, new; the part's one plain table scene, a picture per card)
Set from frame 1: an accordion of five cards in one column (desktop x 120–840; phone x 28–512): the OPEN card is 150 tall (picture 110 + short name 24 / 900 + full name + one line), the others 52 tall (short name + line), 8 apart; the column starts at desktop y 80, phone y 84 and is 390 tall whichever card is open. Card 1 "SLA" is
open: a stopwatch, "service-level agreement", "a number, and what if it's missed". The other four are backs.

b0 SAY: "The SLA has four relatives. The objective names only the SLA, but any of these can turn up as an answer choice. The EULA, the end user license agreement, is what you accept when you install software. The MOU, a memorandum of understanding: two partners write down what each intends to do. Say, Brightwater and an animal shelter plan a vaccination day together."
| cue | said | desktop | phone |
|---|---|---|---|
| «relatives» | four relatives | the four card backs pulse | same |
| «names→names0» | the objective names the SLA | card 1 glows | same |
| «turn» | can turn up | the four backs flip half open and shut again | same |
| «EULA» | the EULA | card 2 opens, card 1 folds: a page with an "I accept" button | same |
| «license→lic0» | end user license agreement | "end user license agreement" types | same |
| «accept→acc0» | what you accept | the button is pressed (sfx click); line "terms for software" | same |
| «MOU» | the MOU | card 3 opens, card 2 folds: two buildings, a hand between them | same |
| «understanding» | memorandum of understanding | "memorandum of understanding" types | same |
| «intends» | what each intends | line "what partners intend" | same |
| «shelter» | an animal shelter | the buildings get "Brightwater" and "animal shelter" | same |
| «vaccination» | a vaccination day | a calendar page between them; a pencil signs it: "less formal than a contract", drawn whole | same |

b1 SAY: "The NDA, a non-disclosure agreement. Somebody gets to see your information, and promises to keep it to themselves. And the AUP, an acceptable use policy: what users may do on the network, and what they may not. You click yes to it before you get a password."
| cue | said | desktop | phone |
|---|---|---|---|
| «NDA» | the NDA | card 4 opens: a folder with a padlock | same |
| «non-disclosure» | its long name | "non-disclosure agreement" types | same |
| «promises» | promises to keep it | line "keep it secret" | same |
| «AUP» | the AUP | card 5 opens: a person at a PC with a rules page | same |
| «policy» | its long name | "acceptable use policy" types | same |
| «users» | what users may do | line "rules for users" | same |
| «network→net1» | may, and may not | a ✓ line and a neutral ✕ line on the rules page | same |
| «click» | click yes | a button is pressed on the page (sfx click) | same |
| «password→pwd1» | before the password | a key appears after the click, drawn whole | same |

b2 SAY: "Let me try the words on a real case. A contractor is going to plan new cabling for us, and needs our network diagrams. Those drawings show every closet and every link. So before we hand them over, the contractor signs an NDA. Not an AUP, because nobody's getting a login. And not an SLA, because nobody's promising a service level."
| cue | said | desktop | phone |
|---|---|---|---|
| «case» | a real case | all five cards fold into a narrow column x 40–340, 52 tall at y 90 + 60 n, names only | slim rows 48 tall at y 84 + 54 n |
| «contractor» | a contractor | a person with a ladder at the right (820, 280) | (440, 500) |
| «cabling→cab2» | new cabling | a cable reel beside them | same |
| «diagrams» | our diagrams | a diagram page (440, 280) starts across toward them | (90, 500) |
| «closet» | every closet | the page glows, amber | same |
| «hand→hand2» | before we hand them over | it stops at an open hand (630, 280) | (250, 500) |
| «NDA» | sign the NDA first | card 4 glows and gets a ✓; the page goes on to them (sfx pop) | same |
| «AUP» | not an AUP | card 5 greys, neutral ✕, "no login" | same |
| «SLA» | not an SLA | card 1 greys, neutral ✕, "no service level" | same |

b3 (exam pin) SAY: "On the exam, look for the cue words. Numbers and credits: SLA. Partners and intentions: MOU. Keep it secret: NDA. Rules for users: AUP. Terms for software: EULA."
- pin `{ type: 'exam', at: 'bottom' }`. On frame 1 of the beat the five cards become one row of tiles (picture over short name) in the free band: desktop 160 wide at x 60 + 170 n, y 100–240; phone 92 wide at x 28 + 98 n, y 100–210. The named tile glows and lifts 8 units.
| cue | said | desktop | phone |
|---|---|---|---|
| «cue→cue3» | the cue words | the five tiles pulse left to right | same |
| «Numbers» | SLA | tile 1 lifts | same |
| «Partners» | MOU | tile 3 lifts | same |
| «secret» | NDA | tile 4 lifts | same |
| «Rules» | AUP | tile 5 lifts | same |
| «Terms» | EULA | tile 2 lifts, drawn whole | same |
- Motion: five cards opening on a picture each, a page stopped at a hand until the NDA. Longest quiet ≤ 12 words.
- Phone: one open card of 150 and four of 52; slim rows on top with the hand-over at y 400–600; then a row of tiles.
### 21 · signal — Reading a signal in d B m (`signal-ladder`, new)
Set from frame 1: an access point at the left end of a corridor and a laptop that can walk away from it (desktop y 130, x 90 → 860; phone y 110, x 60 → 490). Under it a vertical ladder, 0 at the top, −90 at the bottom (desktop x 380–580, y 190–490, 3.33 units per dB; phone x 120–300, y 180–560, 4.2 units per dB). Ticks sit at their true height;
names are fanned beside the ladder with short leader lines. The tracker teaches slot 6.

b0 SAY: "The last page in the binder is a picture of something you can't see: Wi-Fi coverage. To read it, you need one kind of number. How strong is the signal when it arrives? A device reports that as RSSI, received signal strength indicator, and it's usually given in d B m: decibels, compared with one milliwatt."
| cue | said | desktop | phone |
|---|---|---|---|
| «picture» | a picture | a hatched floor plan shows for 1.5 s at the right (740, 330) | behind the ladder |
| «read→read0» | to read it | the plan fades, the ladder draws | same |
| «strong» | how strong? | waves run from the AP to the laptop, shrinking | same |
| «RSSI» | RSSI | the line "RSSI = …" starts over the laptop: "RSSI" (its whole text ends at (800, 96)) | (490, 72) |
| «received» | its long name | " = received signal strength indicator" completes that line | on its own line, end-anchored (512, 160) |
| «decibels→dec0» | decibels | that name leaves; the ladder's label "dBm" (480, 180) | (210, 168) |
| «milliwatt» | compared with 1 mW | "0 dBm = 1 milliwatt" at the ladder's top (600, 197), drawn whole | "0 dBm = 1 mW" (320, 187), drawn whole |

b1 SAY: "Two things trip people up. The first: the numbers are negative. On this scale, zero doesn't mean nothing. It means exactly one milliwatt. What reaches your laptop is a tiny part of that, so it lands below zero. And that means closer to zero is stronger. Minus fifty beats minus seventy, even though seventy looks bigger."
| cue | said | desktop | phone |
|---|---|---|---|
| «negative» | negative numbers | the ladder's nine marks fill downward: −10, −20 … −90 | all nine, 42 apart |
| «nothing→zer1» | zero isn't nothing | the 0 mark glows; "nothing" beside it is struck out | same |
| «milliwatt→mw1» | one milliwatt | a bright full block of light at 0 | same |
| «tiny» | a tiny part | one grain falls off it and lands at −50 | same |
| «below→below1» | below zero | the grain's mark glows, under the 0 | same |
| «closer» | closer to zero is stronger | an arrow up along the ladder: "stronger" | same |
| «fifty» | −50 | a pill "−50" at its mark | same |
| «seventy» | −70 | a pill "−70"; 0.4 s later −50 gets a ✓ | same |
| «looks» | looks bigger | "70 > 50 ?" beside them, struck out, drawn whole | same |

b2 SAY: "The second: it isn't a ruler. You met this with antennas, in chapter two point three: ten decibels is ten times the power. So every ten steps down, ten times less. From minus fifty to minus sixty, ten times less. To minus seventy, ten times less again. That's a hundred times less than minus fifty."
| cue | said | desktop | phone |
|---|---|---|---|
| «ruler» | not a ruler | the marks wobble; the rungs shrink in width going down | same |
| «antennas» | the antennas | a small dish glyph (740, 220) for 1.5 s | (410, 230) |
| «power→pow2» | ten times the power | "10 dB = 10 ×" types beside the ladder (740, 270) | (410, 280) |
| «steps» | ten steps down | a bracket of 10 on the ladder, "÷ 10" | inside the ladder at x 210 |
| «sixty» | −60: 1/10 | a block of 100 dots at −50 shrinks to 10 at −60 (x 640–860) | x 330–500 |
| «seventy» | −70: 1/10 again | to 1 dot at −70 | same |
| «hundred» | 100 times less | "÷ 100" on the long bracket, drawn whole | same |

b3 SAY: "So what's good enough? Walk away from the access point. Minus thirty to minus fifty: excellent, you're right beside it. Minus sixty-seven or better: good enough for voice and video calls. Around minus seventy: fine for web and email. Minus eighty and weaker: slow, and it drops. Of those, I'd learn minus sixty-seven."
| cue | said | desktop | phone |
|---|---|---|---|
| «Walk» | walk away | dots and brackets are gone; the laptop starts down the corridor | same |
| «excellent» | −30 to −50 | a band on the ladder "excellent" (600, 325) | (320, 350) |
| «sixty-seven» | −67 or better | the line at −67 draws across; its name on a leader "−67 · calls" (600, 394) | (320, 440) |
| «voice→voice3» | voice and video | a deskphone beside it glows | same |
| «web» | about −70 | "−70 · web, email" on a leader (600, 428) | (320, 474) |
| «eighty» | −80 and weaker | "unreliable" (600, 470); the laptop's bars drop out, amber | (320, 536) |
| «learn» | learn −67 | the −67 line glows, drawn whole | same |

b4 SAY: "One more number goes with it. There's always some radio noise, and the signal has to stand out above it. That gap is the signal-to-noise ratio, SNR. Signal at minus sixty-five, noise at minus ninety. Count up from minus ninety to minus sixty-five: that's twenty-five d B. Twenty-five or more is a common target. In a noisy room, even a strong signal can disappoint."
| cue | said | desktop | phone |
|---|---|---|---|
| «number→num4» | one more number | the −67 line, bands and names leave; the ladder is bare | same |
| «noise» | background noise | a flickering band rises at the ladder's foot, at −90 | same |
| «above→above4» | stand out above it | a signal line draws high over the band | same |
| «signal-to-noise» | signal-to-noise ratio | a bracket opens between them; "signal-to-noise ratio" types (600, 350) | on two lines (320, 380) / (320, 404) |
| «SNR» | SNR | " = SNR" | same |
| «sixty-five» | signal −65 | the line slides to −65, pill "−65" | same |
| «ninety» | noise −90 | the band sits at −90, pill "−90" | same |
| «Count» | count up | a light climbs the ladder from −90 to −65 | same |
| «twenty-five» | 25 dB | "25 dB" on the bracket | same |
| «target→targ4» | a common target | "aim for 25 or more" types (600, 400) | (320, 440) |
| «noisy» | a noisy room | the band rises to −70; the bracket closes and its number counts down to "5 dB", amber | same |

b5 (exam pin) SAY: "On the exam: signal strength is in d B m, it's negative, and closer to zero is stronger. For voice, look for minus sixty-seven or better."
- pin `{ type: 'exam', at: 'bottom' }`. On frame 1 of the beat the ladder turns into a horizontal scale in the free band: 0 at the right end, −90 at the left (desktop x 120–840, y 170; phone x 40–500, y 180), marks −50, −67, −70.
| cue | said | desktop | phone |
|---|---|---|---|
| «strength» | signal strength | a dot slides in at the left end | same |
| «negative→neg5» | negative | the minus signs glow | same |
| «zero» | closer to zero | the dot slides right along an arrow "stronger" | same |
| «voice» | for voice | −67 pops, a deskphone over it | same |
- Motion: a laptop walking down a corridor, dots thinning by ten, a bracket counting 25 → 5. Longest quiet ≤ 12 words.
- Phone: corridor on top, the ladder x 120–300, names from x 320.
### 22 · surveys — Before, after, and in use (`three-surveys`, new; FloorPlan)
Set from frame 1: **FloorPlan** `big` (desktop [60, 96, 900, 330], phone [24, 100, 516, 300]), empty of access points. Three dashed cards below: desktop 270 × 130 at x 60 / 345 / 630, y 366; phone 484 × 96 at y 320 / 424 / 528, each with a title and a second line.

b0 SAY: "A wireless survey, or site survey, predicts, or measures, how Wi-Fi behaves in a real building. A floor plan alone won't tell you, because walls, metal shelves, and even people get in the way of the signal. There are three kinds. Think of them as before, after, and in use."
| cue | said | desktop | phone |
|---|---|---|---|
| «site» | site survey | "wireless survey = site survey" types (480, 76) | (270, 86) |
| «predicts» | predicts or measures | the plan's outline draws | same |
| «real→real0» | in a real building | the rooms draw | same |
| «plan→plan0» | the plan alone | the plan glows | same |
| «walls» | walls | waves from a test point in the corridor fade at a wall | same |
| «shelves» | metal shelves | a shelf fades them further | same |
| «people» | people | a person dims them again | same |
| «three» | three kinds | the three cards pulse | same |
| «before» | before, after, in use | tags "before", "after", "in use" on the cards | same |

b1 SAY: "Predictive comes first, before anything is installed. You give the software your floor plan, and what the walls are made of. It works out how many access points you need, and where. But nobody has measured anything yet. If you tell it the wrong wall, it draws you the wrong map."
| cue | said | desktop | phone |
|---|---|---|---|
| «Predictive» | predictive | card 1's title "predictive" | same |
| «software» | software only | the plan slides under a laptop frame | same |
| «made» | what walls are made of | two walls get tags "drywall", "glass" | one tag |
| «points» | how many, and where | three dashed access points drop on the plan at AP1, AP2, AP3 | same |
| «measured» | nobody measured | card 1's second line "nothing measured yet" | same |
| «wrong» | the wrong wall | one wall's tag gets an amber "?" | same |

b2 SAY: "Passive comes after the access points are up. You walk the building with a survey tool that only listens. It hears each access point around you: how strong, how noisy, on which channel. That's how you find a weak corner, interference, or a rogue access point, one that nobody approved."
| cue | said | desktop | phone |
|---|---|---|---|
| «Passive» | passive | card 2's title "passive"; the laptop frame goes, the three APs turn solid | same |
| «walk» | you walk | a person walks the corridor, leaving a dotted trail | same |
| «listens» | only listens | an ear glyph over them; waves only come in | same |
| «hears» | hears each AP | small bars appear along the trail | dots only |
| «channel→chan2» | strength, noise, channel | card 2's second line "strength · noise · channel" | same |
| «weak» | a weak corner | one stretch of the trail thins | same |
| «interference» | interference | the waves of two APs with the same channel number cross and flicker | same |
| «rogue» | a rogue AP | a fourth, unnamed AP lights in room 215, amber "?" | same |

b3 SAY: "Active means that the survey tool joins the network and uses it. Now you measure throughput, the real speed, then latency and packet loss, and whether the connection survives the walk from one access point to the next. Passive tells you that the signal is there. Active tells you that it works."
| cue | said | desktop | phone |
|---|---|---|---|
| «Active» | active | card 3's title "active" | same |
| «joins» | joins the network | the person's tool links to AP1, waves both ways | same |
| «throughput» | throughput | card 3's second line types: "throughput", with a small meter | "throughput" |
| «latency→lat3» | latency | " · latency", a second meter | same line |
| «loss→loss3» | packet loss | " · loss", a third meter | same line |
| «survives» | survives the walk | the link hops from AP1 to AP2 as they walk (sfx tick) | same |
| «next→next3» | to the next one | AP2 glows | same |
| «there» | the signal is there | card 2 glows | same |
| «works» | it works | card 3 glows, drawn whole | same |
- Motion: a plan that fills with access points, a walk that listens, a walk that connects. Longest quiet ≤ 12 words.
- Phone: the plan y 100–300, three cards under it.
### 23 · heatmap — Room 218 (`heat-map-218`, new; FloorPlan with shade)
Set from frame 1: FloorPlan `big` with three solid access points in the corridor. From «patch» in b0 to the end of b2 it is `near`: rooms 218, 219, 220 (desktop [150, 96, 810, 400], phone [24, 100, 516, 400]); room 219 is the X-ray room, AP3 stands in the corridor beside it. Numbers sit on opaque pills in the room (desktop (260, 180), phone (112, 180)).

b0 SAY: "The result of a survey is a heat map: your floor plan, colored or shaded by how strong the signal is at each spot. Let me show you ours. For our second floor, the predictive survey said three access points. They went up. Then the passive survey found a weak patch. Consulting room two-eighteen: minus seventy-eight."
| cue | said | desktop | phone |
|---|---|---|---|
| «heat» | a heat map | shading spreads from the three APs: dense near them, thin far off | same |
| «strong» | how strong | a small scale: "strong → weak" (60, 430) | (36, 340) |
| «spot→spot0» | each spot | a cursor touches three spots | same |
| «floor#2→flr0» | our second floor | the tag "floor 2" | same |
| «three» | three APs | the three APs glow | same |
| «passive» | the passive survey | a person walks the corridor | same |
| «patch» | a weak patch | the plan opens up to `near` in 1 s (its walls move, the text keeps its size) | same |
| «two-eighteen» | room 218 | "218" glows; the room is hatched, amber outline, drawn whole | same |
| «seventy-eight» | −78 dBm | the pill "−78 dBm", drawn whole | same |

b1 SAY: "The map shows where it's weak. It doesn't show why. So look at the wall. On the other side is the X-ray room, lined with lead. Lead stops X-rays, and it blocks Wi-Fi too. The closest access point is a few steps away, and its signal barely gets through. The software only knows the walls you describe, and nobody had told it about the lead."
| cue | said | desktop | phone |
|---|---|---|---|
| «where» | where, not why | "leaves out: why" types (150, 440) | (36, 440) |
| «wall» | the wall | the wall between 218 and 219 glows | same |
| «X-ray» | the X-ray room | 219 gets an X-ray glyph and "X-ray room" | same |
| «lead» | lined with lead | all of 219's walls thicken, tag "lead" | same |
| «blocks» | it blocks Wi-Fi | waves leave AP3 toward 218, meet the lead walls and thin out | same |
| «closest» | the closest AP | AP3 glows | same |
| «steps→steps1» | a few steps away | a dotted line of steps along the corridor | same |
| «through→thr1» | barely gets through | one thin wave reaches the pill | same |
| «software» | the software didn't know | a small laptop with a thin wall on its plan, "?" (700, 460) | (430, 480) |
| «told→told1» | nobody had told it | the thin wall gets the tag "lead?" | same |

b2 SAY: "The instinct is to turn up the power. But the wall would still be there. So they move one access point, four meters along the corridor, to where its signal misses that wall. Then they measure again. Minus sixty-four. Is that enough for a phone call in there? Minus sixty-four is closer to zero than minus sixty-seven, so yes."
| cue | said | desktop | phone |
|---|---|---|---|
| «power» | turn up the power | the laptop and the strip leave; AP3's waves grow stronger … | same |
| «still→still2» | the wall is still there | … and stop at the lead all the same; a neutral ✕ on the idea | same |
| «move» | move one AP | AP3 slides along the corridor to (237, 340) | to (96, 335) |
| «four» | 4 meters | a tape measure "4 m" under its path | same |
| «misses» | it misses that wall | its waves enter 218 through the room's own corridor wall | same |
| «again» | measure again | the hatching leaves 218 | same |
| «sixty-four» | −64 dBm | "−64 dBm" replaces "−78 dBm" (sfx tick) | same |
| «enough→enough2» | is that enough? | signal's small horizontal scale draws (desktop x 200–760, y 460): −67 marked, a deskphone over it | x 60–480, y 480 |
| «closer→closer2» | closer to zero | a dot at −64 slides in, right of −67 | same |
| «sixty-seven» | better than −67 | −67 glows, drawn whole | same |
| «yes» | yes | a ✓ on the room (sfx chime), drawn whole | same |

b3 SAY: "Last, the active survey. Somebody walks the corridor on a Wi-Fi call, and the call stays clear. And then the heat maps go in the binder, because they're the baseline. When somebody says the Wi-Fi was better last year, you can measure again, and compare."
| cue | said | desktop | phone |
|---|---|---|---|
| «active» | the active survey | the plan is `big` again, all rooms shaded; a person with a phone enters the corridor | same |
| «corridor→corr3» | the corridor | they walk it from end to end | same |
| «clear» | the call stays clear | an even sound wave beside them | same |
| «binder» | into the binder | the plan shrinks into a page and drops into the Binder (480, 280) | (270, 290) |
| «baseline» | the baseline | the page's tab reads "baseline" | same |
| «better→bett3» | better last year | a speech bubble "it was better" | same |
| «compare» | compare | two small plans side by side, "last year" and "now", drawn whole | one above the other |

b4 SAY: "And survey again when the building changes: a new wall, new metal shelves, or a room with a new job. A heat map is like each document today. It's true on the day you make it."
| cue | said | desktop | phone |
|---|---|---|---|
| «changes→chg4» | the building changes | the plan `big` comes back | same |
| «wall» | a new wall | a wall rises in room 216 | same |
| «shelves» | new shelves | a shelf appears in 220 | same |
| «job» | a room with a new job | room 214's name changes to "lab" | same |
| «today→tod4» | each document today | the binder's six tabs show behind the plan; tracker slot 6 fills | same; the pill in the lane |
| «true» | true on the day | the plan gets an amber "out of date" tag, drawn whole | same |
- Motion: shading spreading, a look closer, waves ending at a wall, an access point moving, a number changing. Longest quiet ≤ 12 words.
- Phone: the plan y 100–300, then y 100–400 up close; scale and notes in y 430–620.
### 24 · final — The same night, with the binder (`night-binder`, new; HqNight, Binder, DocIcon page, ConfigCard, Ticket)
Set from frame 1: `open`'s first frame: HqNight at full size, clock "2:00", both floors lit, three closed doors, the person at the street door (desktop (44, 392), phone (60, 440)), now holding the **Binder** (six tabs). **The lower lane holds ONE thing at a time** (desktop [60, 440, 900, 510], phone [28, 505, 512, 645]): the binder, or one page
(DocIcon + title + one fact, desktop 420 × 70 at x 270, phone 484 × 70 at y 510), or an answered card (NightBoard `single`), or the ConfigCards, or the ticket. Nothing opens over the building.

b0 SAY: "So, back to two in the morning. The same storm. The same technician, who has still never been inside this building. But this time, there's a binder."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | 2 a.m. | the clock "2:00" pulses | same |
| «storm» | the same storm | a flash; floor 2 goes dark, a red dot at its closets | same |
| «technician» | the same technician | the person glows | same |
| «never» | never been inside | the "?" over their head | same |
| «binder» | a binder | the Binder opens in the lower lane, its six tabs fan out (sfx pop), drawn whole | 216 × 130 at (270, 572) |

b1 SAY: "Which closet? The physical diagram: the second floor hangs off IDF-2, the storeroom in the middle of the floor. Which box? The rack diagram: U five. And what's it plugged into? The layer one diagram: gig zero slash one, over fiber, to CoreSW. That's the first question answered, before they've climbed the stairs."
| cue | said | desktop | phone |
|---|---|---|---|
| «physical» | the physical diagram | the page "physical diagram · 2nd floor: IDF-2" takes the lane | same |
| «storeroom» | the storeroom | the two outer doors fade; the middle one is named "IDF-2" and glows; a dotted path runs to it | same |
| «rack» | the rack diagram | the page changes: "rack diagram · U5" | same |
| «five» | U5 | IDF-2's bars show, U5 glows | same |
| «layer» | the layer 1 diagram | the page changes: "layer 1 · Gi0/1 – fiber – Gi0/2" | same |
| «gig» | Gi0/1 on the switch | "Gi0/1" glows at IDF2SW's end of the backbone | same |
| «CoreSW» | to CoreSW | the backbone draws down; "Gi0/2" and CoreSW glow | same |
| «answered» | question 1 | the lane: card 1 "Which closet?" gets "IDF-2, U5" and a ✓ | same |
| «stairs» | before the stairs | the person starts up the stairs, drawn whole | same |

b2 SAY: "At the closet, the switch has power, but it came back with settings missing. So last night's backup goes back on. Is it right? The layer two page says what this line should carry: VLANs ten, twenty, and fifty. It matches. How a switch can lose settings, and why that backup exists, is next class."
| cue | said | desktop | phone |
|---|---|---|---|
| «power» | it has power | the person is at IDF-2; the switch's power light is on, its ports dark | same |
| «missing» | settings missing | the lane: a ConfigCard "now" with ONE line, the trunk's, as a dashed amber gap (`gap`) [270, 432, 470, 512] | [28, 505, 262, 641], two gray lines and the gap |
| «backup» | last night's backup | a full ConfigCard "backup" [490, 432, 690, 512] beside it; its line slides across and fills the gap | [278, 505, 512, 641] |
| «right» | is it right? | a "?" between the cards | (270, 573) |
| «layer» | the layer 2 page | the lane: the page "layer 2 · trunk carries …" | same |
| «ten» | VLANs 10, 20, 50 | the backbone's chips "10 · 20 · 50" | (350, 327) |
| «matches» | it matches | a ✓ on the page and at the switch; its ports light | same |
| «lose» | how it lost them | the lane: card 2 "What settings?" with "backup ✓" | same |
| «next→nxt2» | next class | its tag "why: next class", drawn whole | same |

b3 SAY: "And if the switch had been dead? Then the inventory page: its serial number, and a contract with replacement on the next business day. One short call. And the address page says it's dot three, so the new switch gets the same address as the old one. The second floor waits for the box, but nobody's guessing. That's the third question."
| cue | said | desktop | phone |
|---|---|---|---|
| «dead» | what if it was dead? | what-if: the switch greys, amber dashed outline | same |
| «inventory» | the inventory | the lane: the page "inventory · serial ▮▮▮▮▮▮" | same |
| «contract→contr3» | the contract | the page's fact changes to "next business day" | same |
| «call» | one short call | a phone beside the page, 1 s | same |
| «address» | the address page | the page changes: "IPAM · .3 · IDF2SW" | same |
| «same» | the same address | a dashed new switch takes the tag "10.61.10.3" at IDF-2 | same |
| «waits» | floor 2 waits | floor 2 stays dark, a calendar "Mon" over it | same |
| «guessing» | nobody's guessing | the page glows | same |
| «third» | question 3 | the lane: card 3 "Who replaces it?" gets "contract + serial" and a ✓, drawn whole | same |

b4 SAY: "And two pages stay in the binder. The SLA, because the internet line did nothing wrong tonight. And the wireless survey, because nobody moved a wall. That's a skill too: knowing which page you don't need."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | two pages stay | the what-if is gone, the switch is healthy again; the lane: the binder, two tabs glow | same |
| «SLA» | the SLA | its tab rises; the internet line at the MDF shows ✓ | same |
| «survey» | the wireless survey | its tab rises | same |
| «moved→mov4» | nobody moved a wall | the floor's walls glow once | same |
| «need» | which you don't need | both tabs tuck back in, drawn whole | same |

b5 SAY: "Two forty. The second floor's lights come on. Forty minutes, and the technician writes down what was wrong and what they did. What changed? That's the storm's last question, and it's for next class. Nobody was a genius tonight. Weeks ago, on a quiet afternoon, somebody wrote down what we have. After Lab thirty-eight, that somebody is you."
| cue | said | desktop | phone |
|---|---|---|---|
| «forty» | 2:40 | the clock runs to "2:40" | same |
| «lights» | floor 2 is back | floor 2 lights room by room (sfx chime) | same |
| «writes» | writes it down | the lane: the **Ticket** (`card`, [560, 440, 900, 514]), two lines type | [28, 512, 512, 616] |
| «did→did5» | and what they did | the stamp "CLOSED · 40 min" lands (sfx thud) | same |
| «changed→chg5» | what changed? | the lane: card 4 "What changed?" | same |
| «next→nxt5» | next class | its tag "next class" | same |
| «genius→gen5» | nobody was a genius | the card leaves; the person glows | same |
| «quiet» | on a quiet afternoon | the building in daylight for a moment, a person with a pencil at IDF-2 | same |
| «thirty-eight» | Lab 38 | the lane: the binder with a tag "Lab 38", drawn whole | same |
- Motion: pages answering one question each while the building shows it; the floor lighting room by room. Longest quiet ≤ 12 words.
- Phone: the building y 100–492; one thing at a time in y 505–645.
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
### 26 · homework — Homework (`class-plan` homework, with the lab panel and one note at a time under it)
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

b2 SAY: "You'll start on CoreSW: ask it what's plugged in where, and draw layer one. Then VLANs and trunks, on both switches, for layer two. Then subnets and gateways for layer three. Your drawing will be bigger than mine: CoreSW has five subnets, not two."
| cue | said | desktop | phone |
|---|---|---|---|
| «CoreSW→core2b» | start on CoreSW | the lab row pulses | same |
| «plugged→i1b» | step 1: layer 1 | "1 · Layer 1: CDP, interfaces status" | y 416 |
| «VLANs→i2b» | step 2: layer 2 | "2 · Layer 2: VLANs, trunks, twice" | y 447 |
| «subnets→i3b» | step 3: layer 3 | "3 · Layer 3: subnets, gateways" | y 478 |
| «bigger→n0b» | bigger than mine | note "5 subnets here, not 2" | y 602 |
| «five→two2b» | five subnets | item 3 glows, drawn whole | same |

b3 SAY: "Then the paper part. Show version, on both switches, fills your inventory table. CoreSW's place is in your rack drawing from Lab thirty-six. IDF2SW is at U five, from today. And if you don't know when a warranty ends, write unknown. That's an honest answer, and it tells the next person what to find out."
| cue | said | desktop | phone |
|---|---|---|---|
| «version→i4b» | step 4: inventory | "4 · Inventory: show version, twice" | y 509 |
| «table→tab3b» | the inventory table | item 4 glows | same |
| «place→n2b» | CoreSW's place | note "CoreSW's rack place: Lab 36's drawing" | y 602 |
| «drawing→drw3» | your rack drawing | the lab row pulses | same |
| «five→n3b» | U5 | note "IDF2SW: IDF-2, U5" | y 602 |
| «warranty→n4b» | a warranty date | note "No warranty date? Write unknown" | y 602 |
| «unknown→unk3b» | write unknown | that note glows | same |
| «person→per3b» | the next person | item 4 glows, drawn whole | same |

b4 SAY: "The DHCP bindings fill your address sheet. And for the last step, you trace Floor2PC through every page you made. Its jack and panel port are in your port map from Lab thirty-five, so keep that beside you."
| cue | said | desktop | phone |
|---|---|---|---|
| «bindings→i5b» | step 5: addresses | "5 · Addresses: show ip dhcp binding" | y 540 |
| «trace→i6b» | step 6: trace a PC | "6 · Trace Floor2PC, page by page" | y 571 |
| «port→n5b» | its jack and port | note "Jack and port: Lab 35's port map" | y 602 |
| «beside→keep4b» | keep it beside you | that note glows, drawn whole | same |

b5 SAY: "Two warnings. Show CDP neighbors only lists Cisco devices that announce themselves: switches, phones, access points. So the PCs and servers won't be there. For those, use show interfaces status. And IDF2SW will ask for the passwords you set in Lab thirty-seven. The hints in steps two and four repeat them."
| cue | said | desktop | phone |
|---|---|---|---|
| «warnings→war5b» | two warnings | the panel's outline pulses | same |
| «CDP→n6b» | CDP: Cisco devices only | note "CDP: no PCs, no servers" | y 602 |
| «access→gear5b» | switches, phones, APs | item 1 glows | same |
| «servers→n7b» | not the PCs or servers | note "PCs, servers: interfaces status" | y 602 |
| «status→sta5b» | interfaces status | item 1 glows | same |
| «passwords→n8b» | IDF2SW's passwords | note "IDF2SW's passwords: hints, steps 2, 4" | y 602 |
| «hints→hin5b» | in the hints | the lab row glows | same |
| «repeat→rep5b» | the hints repeat them | that note glows, drawn whole | same |

b6 SAY: "Leave the chapter quiz until after next class. It covers both parts. Next time, somebody types one short command at ten in the morning, and the whole second floor goes quiet. I'll see you there."
| cue | said | desktop | phone |
|---|---|---|---|
| «quiz→quiz6» | the quiz later | the "Next class" row's outline pulses | y 278 |
| «class→next» | next class | "Next class: video part 2" lights | same |
| «parts→parts6» | both parts | the pages row and the "Next class" row pulse | same |
| «command→cmd6» | one short command | " · starts with one short command" types | "First: one short command" |
| «quiet→there6» | the floor goes quiet | the row pulses | same |
- Motion: rows, six steps, one note at a time on their words. Longest quiet ≤ 12 words.
- Phone: rows y 118 / 198 / 278; items y 416 + 31 n; one note at y 602 (its second line y 629).

## Class plan rows (Part 1)
**plan (intro):** as in scene 4; heights and options in "The class-plan rows of both parts".

**homework:** rowCues ['p', 'l38', 'next']; previewRows: true; sub { d: 'About 1 h 40 min · 2 evenings', p: 'About 1 h 40 min · 2 evenings' }, subCue 'evenings0'; pagesDesc [['Evening 1 · about 50 min', 'fifty0'], ['p3: layer views', 'flip0'],
['p6: guess, then type', 'guess0']]; lineCues { l38: { desc: 'd38', opens: 'o38' } }; labDesc { 'ch3-1-draw-it-three-ways': "Evening 2 · draw what's there" } (28); videoShort { 2: 'Changing it safely' }; rowPulse { calc0: 'p', file1: 'l38', sv1: 'l38', keep1: 'l38', core2b: 'l38', drw3: 'l38', hin5b: 'l38', quiz6: 'next',
there6: 'next', parts6: 'p' }; descAppend { l38: { d: [['saves brightwater-3-1-docs.pkt · Lab 39 opens it', 'saves1', 1]], p: [[' · saves …3-1-docs', 'saves1', 1]] }, next: { d: [[' · starts with one short command', 'cmd6']], p: [['First: one short command', 'cmd6', 1]] } }; phoneOpens { l38: 'opens …2-4-healthy.pkt' };
rowDesc { next: { p: ['Changing it safely', ' '] } }; labPanel { lab: 'ch3-1-draw-it-three-ways', title: "What you'll do in Lab 38", titleCue: 'i1b', outlineCue: 'panel0', previewItems: true, items: [['1 · Layer 1: CDP, interfaces status', 'i1b'], ['2 · Layer 2: VLANs, trunks, twice', 'i2b'], ['3 · Layer 3: subnets, gateways', 'i3b'],
['4 · Inventory: show version, twice', 'i4b'], ['5 · Addresses: show ip dhcp binding', 'i5b'], ['6 · Trace Floor2PC, page by page', 'i6b']] } (no `notes`);
**footNotes** under the panel, one at a time (each leaves when the next arrives; ≤ 38 characters): [{ d and p: '5 subnets here, not 2', cue: 'n0b' }, { "CoreSW's rack place: Lab 36's drawing", 'n2b' }, { 'IDF2SW: IDF-2, U5', 'n3b' }, { 'No warranty date? Write unknown', 'n4b', glowCue 'unk3b' }, { "Jack and port: Lab 35's port map", 'n5b', glowCue 'keep4b' },
{ 'CDP: no PCs, no servers', 'n6b' }, { 'PCs, servers: interfaces status', 'n7b' }, { "IDF2SW's passwords: hints, steps 2, 4", 'n8b', glowCue 'rep5b' }]. Step 1 also shows, unspoken, "the line between the switches: record it as fiber" as item 1's second desktop text if there is room; it is not needed on phones.
Item numbers are the lab's own steps (checked against network-plus-guide.js). An item glow (`two2b`, `tab3b`, `gear5b`, `sta5b`) uses the item's glow cue where teach.js has one; otherwise the row pulse stands in.

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
| Beat | Question | Answer (spoken in) | Why it is worth a pause |
|---|---|---|---|
| layers b6 | A working switch is missing from the layer 3 page. Why? | It doesn't route (layers b7) | It is quiz 4, and it separates "has an address" from "is a hop" |
| ipam b6 | .41, .6 or .12 for the printer? | .12 (ipam b7; .41 and .6 are ruled out aloud) | It is Lab 38 step 5's decision |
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
| Spoken count = drawn count | four families / cards, four documents, six binder pages (tracker, tabs, map), three computers, four relatives + the SLA = five cards, three surveys, four storm questions, two conditions for the sum, two warnings about the switches |
| Overstatements | "usually still costs extra", "features can stop working", "usually less formal", "nearly everything on that page", "a common target", "good enough for", "barely gets through"; the sum's two conditions, failover and independence, are a beat of their own (links b2) |
| An analogy's break must clarify | The pizza's break is the point of its own beat (sla b3): the credit is small next to the loss, so the second link is still your job; links b0–b3, right after the kept promise, pays that off |
| Say the WHY the exam tests | why layers are split (layers b8), why IDF2SW is missing (b7), why negative numbers (signal b1), why diagrams need an NDA (agreements b2), why the window doesn't count (fifty b1–b2) |
| No term before it is explained | dBm before heat maps; CDP was chapter 1.6 and gets its meaning again in one line; "maintenance window" is explained where it is first said (fifty b1); "backup" and "settings" are plain words until Part 2 |
| Announce simplifications when drawn | the 0.1% sliver is tagged "drawn bigger"; the building "not to scale"; the inventory's unknown facts are gray bars; "2 of CoreSW's 5 subnets" is on the layer 3 page |
| A picture must stay true to all definitions in the scene | diagrams: the two PCs downstairs stay side by side in the building while the ovals separate them, on both layouts; surveys: passive waves only come in, active go both ways |
| Red only for a real fault | the dark floor, two devices on one address, both links dug up, the Wednesday outage, "no lease". What-ifs (dead switch, one trench) are amber until the fault happens in them |
| One long beat hides two ideas | no beat is over 65 words; layers' second page, ipam's half-time stop and homework's steps got beats of their own |
| Homework uses Packet Tracer's names | CoreSW, IDF2SW, Floor2PC, `show` commands; CDP's missing PCs, where each rack place comes from and where the passwords are repeated are said aloud |
| Say what is worth memorizing | "learn one line" (nines b3), "I'd learn minus sixty-seven" (signal b3), "I wouldn't learn a table", said BEFORE the figures (nines b3) |
| Phone reading | documents show one row in focus; `drawn on phone` places in each Set; drawings AND labels boxed by script on both layouts |

## Motion plan check (counted, not estimated)
- check.mjs on this file: 0 problems; no stretch over 12 words (≈ 5 s) without a cue anywhere, scene joins included; no beat over 65 words; no phone subtitle block over 38 characters.
- Pin beats (5), all `at: 'bottom'`: what the pin names moves into the free band first (desktop y 84–300, phone y 84–280) and then answers each phrase; no tracker slot fills under a pin.
- Each scene's main movement is named in its "- Motion:" line. The stillest candidates for the preview pass: record b1 (rows; the switch is labeled with each one), agreements b0–b1 (cards), homework b2–b5 (items and one note at a time).

## Pronunciation watch-list (Part 1, in context)
The shared list, plus these sentences to phonemize whole: "forty-three thousand two hundred minutes"; "ninety-nine point nine nine"; "minus sixty-seven" / "twenty-five d B"; "F A zero slash one" / "gig zero slash two on CoreSW, to gig zero slash one on IDF2SW"; "any version older than twelve two fifty-five" /
"Twelve two forty-four is older than twelve two fifty-five" / "And twelve one is older than both" (never "twelve hundred"); "the thirty-five sixty" / "a Cisco twenty-nine sixty"; "panel two A, port one" (the "eh" fix); "a certifier" ("SER-tih-fy-er"); "one backhoe" ("BACK-hoe"); "a one sixty-nine dot two fifty-four address";
"who has dot forty" (dot, not "point"); "lined with lead" / "Lead stops X-rays" / "about the lead" (all "led"); "the EULA" ("yoo-la"); "an SLA" / "an RMA" / "an NDA" / "an MOU"; "RSSI"; "SNR"; "show IP route" ("root" or "rowt": keep chapter 2.1's); "two-fourteen", "two-eighteen"; "acknowledged"; "the record" (noun).
"read" is present tense in "let's read one row", "read it forward / backward", "read pages one to seven", and past in "You've already read this row".

## Component changes (shared code)
One, default off, in teach.js: **`footNotes` may be drawn under a `labPanel` that has no `notes`**, in the panel's own notes place (desktop its footer line; phone y 602, a second line y 629). Today `footNotes` need a homework scene without a panel (teach.js line 758). With no scene using both, no shipped frame changes: prove it with regress.mjs. If the
lead prefers no shared change, the same eight texts can be the panel's `notes` two at a time (n4b + n8b stay, the others are only spoken). If an item glow in the lab panel needs a cue per item, 2.4 already passes a fourth value in `items` for that ('main3'): use it. Everything else new lives in np-3-1.js and np-3-1a–c.js.

## New components (build risk and what each reuses)
| Component | File | Reuses | Risk |
|---|---|---|---|
| DocSheet, DocIcon, Binder, BinderTracker, NightBoard, SmallNet, HqNight, MiniHQ, Ticket, ConfigCard | np-3-1.js | FeatureTracker, Building, OnPill, TypedLines, np-1-6 Hull and L3Badge | SmallNet is the riskiest (Part 2 shares it): freeze it after linting all geos with the links drawn. DocSheet is in 9 scenes: lint it with the longest rows and the most rows on both layouts first |
| `night-open` + ClosetInset, `night-binder` | a, c | HqNight, NightBoard, Binder, np-1-4 DoorGlyph's `swing` | the inset hides floor 2 while it is open; `night-binder`'s lower lane holds one thing at a time |
| `paper-families` | a | NightBoard `nums`, Binder | number circles landing on the cards' corners |
| `two-diagrams` | a | MiniHQ (`wide` → `left`), np-1-6 Hull | three PCs fly between two coordinate systems |
| `rack-cable` | a | RackElevation, WallJack, np-1-5 RowTable | tags folding into rows, one tag per word |
| `four-docs` | a | DocIcon, RackElevation slice, Hull | build four small functions, each able to run alone, plus the problem strip that never leaves |
| `layer-three-views` | b | SmallNet | b5's slide before the hulls; b8's clutter pile overlaps on purpose: baseline it by eye |
| `ask-switches` | b | SmallNet `flat`, a terminal card (np-1-4 LogLines) | one dress at a time; pages park as DocIcons at the lanes' ends |
| `asset-record`, `license-support`, `flaw-search` | b | DocSheet `fold`, RackArt, Firewall, SiteBox | the two shields, the week strip and the seats row are small new drawings |
| `ipam-duplicate`, `ddi-tool` | b | Binder, DocSheet, np-1-7 AddrGrid (tiles) and PlanBar | the flipping stream must stop with the beat; tiles hold numbers only, one caption pill names them |
| `sla-contract`, `uptime-steps`, `fifty-minutes`, `two-links`, `agreement-cards` | c | DocSheet, StoryGlyph, np-1-3 BadgeReader's page, np-1-2 Pkt | the decimal point that hops; the calendar's Sundays = one column; the accordion |
| `signal-ladder` | c | Dev, np-2-4 Thermo, np-1-7 BlockLine for the flat scale | names fanned on leaders; the flat scale is used again in heatmap b2 |
| **FloorPlan** (`big` / `near`) | c | np-2-3 ApCell / Client, np-2-3e HqAir's walker | rooms 214–221 along a corridor, 219 = the X-ray room with lead walls; one opacity per room + hatching, no gradient field |

## For the build (checks the plan can't settle)
1. Build np-3-1.js first (both parts wait for it): DocSheet, SmallNet, HqNight, NightBoard, then the rest.
2. An open-ended loop over time (blinking links, the swinging stream, the walking person) stops at the current time and accepts an infinite `since`.
3. No made-up serial, contract or phone number anywhere: gray bars.
4. FloorPlan: use spec 11's coordinates. They were checked: AP3's line to room 218 crosses 219's lead walls before the move and none of them after it, on both layouts.
5. The Wednesday and Sunday cells must fall on real columns of the drawn calendar; one Sunday, one Wednesday.
6. The BinderTracker's six slots fill in: trace b5, commands b3, flaw b3, ddi b2, links b3, heatmap b4 (never under a pin). `agreements` comes after slot 5 fills and shows slot 5 as taught.
7. `open`'s first frame and `final`'s first frame are the same drawing (both floors lit) except the person at the street door with the binder instead of the house; both go dark on «storm».
8. ExamPC2 and IDF2SW are back in their places before diagrams b5; the what-if of final b3 is gone on b4's first frame; the trench of links b2 is gone on b3's.
9. ClosetInset, DocSheet and ticket boxes are opaque; a scene steps out fully (to 0) before a full-frame drawing takes over.
10. Record, then rerun the gaps with real word times (words here are counted at 2.5 a second).

## Notes for Part 2 (decisions settled by this file)
1. The storm's four questions are on `NightBoard`; 2 ("What settings?") and 4 ("What changed?") are tagged "next class" and are Part 2's to answer (backup + golden configuration; the change ticket). `final` says the switch "came back **with settings missing**" and that how this happens is next class: Part 2's running / startup scene says why (changes that were
never saved are gone after a restart). Card 2 ends Part 1 with "backup ✓ · why: next class", card 4 with "next class", both said aloud.
2. `flaw` ends with "one switch, CoreSW … how you install that fix without breaking anything is next class": the software scene can start there. CoreSW was shown with "older 12.2 release" (amber); the flaw is "below 12.2(55)".
3. Part 1's homework teases your cold open without its mechanism: "somebody types one short command at ten in the morning, and the whole second floor goes quiet".
4. The final's clock (2:00 → 2:40), IDF-2 "in the middle of the second floor", panel 2A at U7 and IDF2SW at U5 are fixed for both parts.
5. EULA, MOU, NDA and AUP are taught here (agreements); quiz 23 and 24 are answered here. The quiz has 24 items.
6. Board card 4 is spoken and drawn **"What changed?"** in every scene of this part: use the same words and label.
7. Your requests R1–R5 are in the shared specs (6–9); R6's three chips match this part's final numbers. The alignment list has your P2-1, P2-2 and P2-5 as rows 8–10.
8. SmallNet's uplink with the allowed list is ready for the `allowed vlan 70` mistake ([P2] `trunk.dropped`).

## Self-check against the build rules (docs/video-build-standard.md)
- [x] Structure: cold open with a wrong instinct → title → map → plan → content → payoff → closing map → homework.
- [x] A cue for each named thing; keys scene-scoped; every sfx on a cue; check.mjs clean.
- [x] Three spoken guesses, each answered aloud in the next beat.
- [x] All 13 leaf bullets, 14 of 24 quiz items (1–12, 23, 24) and Part 1's rows of the matching items mapped to beats.
- [x] Every figure computed (p1-nums.py); every address, port and room from the chapter or the labs.
- [x] 108 box layouts (every scene with a new drawing, desktop and phone) checked by script (l31/v2p1/layout2.py; boxes copied by hand from this plan, text widths estimated): drawings against drawings, drawings against text, names against links, contents inside their hull, room or page: 0 overlaps, nothing within 23 units of the frame edge. NOT checked: objects in flight, waves, and pin cards on real frames: the builder settles those with the preview.
- [x] First person at least once every three content scenes (diagrams, closer, trace, commands, record, ipam, ddi, sla, nines, agreements, signal, heatmap).
- [ ] Not done here: phonemizing, the confirmation round, a rendered frame of any new drawing.

## Review log

### v2 (round 1 fixed) — For the other part
1. **SmallNet:** switch names sit ABOVE the switch, PC names below; the uplink's label is under its line and its chips on a second line below. Recheck your `trio`, `pane`, `trunk` and `door` coordinates. New geo `l3`; `flat` shows one dress at a time.
2. **NightBoard:** card 4 is **"What changed?"** in both files, spoken and drawn. Part 1 answers cards 1 and 3; card 2 ends as "backup ✓ · why: next class", card 4 as "next class". Default place is the lower lane; `nums` docks number circles; no lines.
3. **The storm switch** came back "with settings missing". Your running / startup scene explains it.
4. **The flaw** is "older than 12.2(55)"; CoreSW runs "an older 12.2 release"; no exact number is shown.
5. **DocSheet** has `maxRows`, `fold`, `window` and `feature` (one look per kind of page). **Ticket** forms state how many rows they hold.
6. **HqNight** never shrinks; use MiniHQ (new places `wide` / `mid`, `boxes`). ClosetInset and FloorPlan are Part 1's, exported.
7. **Exam pins** are always `at: 'bottom'`: what the pin names moves to desktop y 84–300, phone y 84–280 first, and no tracker slot fills under a pin.
8. **Order** is nines → fifty → links. Numbers for recap chips are unchanged: 2A-01 → Fa0/1, 99.9% ≈ 43 min a month, −67 dBm.
9. **Shared code request:** `footNotes` under a `labPanel` without `notes` (default off). Your homework can use it too.

### Must-fixes → what changed
**SME**
- M1 warranty never taught → license b3 (warranty vs support contract), b4 levels, b5 RMA.
- M2 "Sunday nights" → "those Sunday hours" (fifty b3).
- M3 "no address at all" → no lease, then 169.254 (ddi b2), words and picture.
- M4 the comma that jumps → a decimal point hops three digits (nines b1).
- M5 comparison lights the wrong parts → rebuilt with the book's new versions; the last "two" has its own cue (flaw b2).
- M6 the voice subnet vanishes → said, and tagged "2 of CoreSW's 5 subnets" (layers b5).
- M7 static, excluded, scope never spoken → ipam b3–b7, pin ddi b3.
- M8 latency, throughput never spoken → sla b6, surveys b3.
- M9 cable tester → certifier (closer b4).
- M10 the sum's conditions and the manager's answer → links b1 (against 1 in 10,000) and b2 (failover, independence).

**Teacher**
- M1 → as SME M1. M4 → signal b1 says that zero means exactly one milliwatt; b2 recalls chapter 2.3.
- M2 "what does it leave out?" dropped after two pages → said for physical, logical, cable map, layers 1–3 and IPAM, "doesn't show why" for the heat map, a label for the SLA; layer 2 got its own beat (layers b4).
- M3 order and unanswered problem → fifty before links; links opens on that Wednesday and compares with four nines.
- M5 "configuration" with two meanings → record b3 names the mix-up; b4 says "settings".
- M6 question 4 left hanging → final b5 asks it and hands it to next class; "climbed the stairs"; Gi0/1 drawn at IDF2SW.
- M7 one row read three times → closer b5 reads it backward, trace b2 recalls it; trace b0–b1 give the reason for the cable.
- M8 wrong instinct missing → "turn up the power" (heatmap b2).
- M9 figures before the advice → the advice comes first; old nines b4 cut.
- M10 early or wrong cues → families, flaw and layers now fire on the right word.
- M11 no half-time stop → ipam b0.

**Beginner**
- 1 below zero → signal b1. 2 layers against physical / logical → layers b0. 3 the jump to the cable → trace b0–b1. 4 warranty → license b3. 5 fourth question → final b5. 6 early "next class" → families b3. 7 CoreSW never compared → flaw b3.

**Phone**
- 1 hull round the wrong PC → the PCs slide first (layers b5, geo `l3`). 2 "on paper" steps → the lab's real steps and commands (homework b2–b5). 3 early «next» → fixed. 4 names in tiles → numbers only, one caption. 5 the hole under an address → own places. 6 seven rows on five → pitch 38, checked.
- 7 tiny doors → ClosetInset, the middle door is IDF-2, the MDF box leaves a lobby. 8 four things in one lane → one at a time (final). 9 diagram names collide → MiniHQ `mid` / `top`, wider ovals. 10 reading wider than the room → FloorPlan `near`; the X-ray room is 219 and named.
- 11 hand-over squeezed → cards fold to slim rows, full names typed, pin at the bottom. 12 questions don't fit → 2 × 2 cards. 13 names pile up → SmallNet `flat`, commands from x 118. 14 SLA page has no place → tag above the calendar at x 28, new box for the rows.

**Motion**
- 1 → as phone 1. 2 pins hide what they name → conventions and all five pins. 3 mis-cued rows → recued. 4 commands rebuild the clutter → one dress at a time, lanes stay. 5 signal labels collide → fanned names; the bracket's number falls with the gap. 6 links through names → names above.
- 7 sheets too small → `maxRows` and `fold`. 8 ipam's page only typed → each row changes the small network. 9 terms heard, not shown → expansions typed, accordion. 10 lines across cards → number circles dock. 11 final's pages have no place → one occupant of the lower lane; the first frame matches the open.
- 12 thumbnails → ClosetInset. 13 blank half frames → MiniHQ fills the frame first; license opens on one page.

### Not taken, or taken differently
- No must-fix was rejected. Phone 7 and motion 12 also offered a camera push: the inset keeps its text at full size and clear of the clock.
- SME S24 (copper on the canvas) isn't spoken: it is a hint for the lab, alignment row 11.
- Teacher S14 asked which site the SLA is for: it is headquarters everywhere; the backup line of Lab 27 is quoted as something the learner built, not as headquarters' own.
- Beginner S6 ("fifteen point two, release seven") fell away with the new version numbers.
- Beginner S11 (add the PC's name) stays in the lab's own hint; the video says which command to use.
- Phone's "p3: layers · p6: guess" is not used: "layer views" is the tool's name on the page.
- Reviewers' replacement lines were shortened where a beat passed 65 words or a cue fell too late.

### v1
- First draft. Reviewed by five agents, 2026-12-26 (scratchpad l31/r1p1).
