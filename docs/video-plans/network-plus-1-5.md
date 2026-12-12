# Network+ 1.5 Transmission Media and Transceivers — video plan

Status: DRAFT v1 — 2026-12-12 (stage 1 written; the static self-check against the build rules passed, see "Motion plan
check"; plan review round 1 not run yet) · Standard: docs/video-build-standard.md · Models:
docs/video-plans/network-plus-1-4.md (APPROVED v3) and network-plus-1-3.md, with every lesson in their Review logs and in
docs/video-review-panel.md applied up front (see "Lessons from the 1.3 and 1.4 reviews").

## Goals
- Make all **21 official leaf bullets** of objective 1.5 understood (src/data/guides/network-plus/objectives.js): 802.11
  standards, cellular, satellite, 802.3 standards, single-mode vs multimode fiber, twinaxial cable, coaxial cable, cable
  speeds, plenum vs non-plenum cable, Ethernet and Fibre Channel transceivers, SFP, QSFP, SC, LC, ST, MPO, RJ11, RJ45,
  F-type, BNC. **Every bullet is TAUGHT in the video** (Coverage table below); none is handed only to the reading.
- Supporting ideas the quiz and checks use: the five questions for choosing a medium (distance, speed, what's nearby,
  does it move, cost); why pairs are twisted (the difference signal) and shielding + grounding; frequency in hertz;
  "a link is only as fast as its weakest part"; exam rule vs field reality for Cat 5; decoding an 802.3 name (speed,
  BASE, T / S / L / E, lanes); the 100 m budget = 90 m permanent link + 10 m of patch cords; autonegotiation, full vs
  half duplex and the duplex mismatch; coax construction, RG-6 vs RG-59, cable modem + DOCSIS, DSL on RJ11; core,
  cladding, total internal reflection, microns, wavelengths (850 / 1310 / 1550 nm), modal dispersion, jacket colours and
  grades (OS1/OS2, OM1–OM5), "fiber and optics must match", eye safety; ferrule, polarity (A-to-B), UPC vs APC, dirty
  connectors; form factors, lanes, breakout cables, hot-swap, coded optics, the matching checklist; DAC vs AOC, twinax vs
  coax; plenum / riser / general purpose, "higher replaces lower", OFNP; Wi-Fi bands and their trade-off, channels 1 / 6 /
  11, channel width, theoretical vs real speed, backward compatibility, Wi-Fi 6E; 4G LTE vs 5G, millimeter wave, GEO vs
  LEO with the latency arithmetic, rain fade.
- Reading-only extras (named in the video at most, detail left to the page): Cat 3 and Cat 7 (Cat 7 named in
  categories b3), the S/FTP naming rule (one sentence, twist b4), 2.5GBASE-T / 5GBASE-T ("ports faster than a gigabit"),
  the SR4/LR4 lane detail, the OM-grade reach table (only "OM1 ≈ 33 m" is spoken), BiDi optics, 16 / 32 GFC speeds,
  iSCSI's Ethernet optics, 10BASE2, OFDMA / MU-MIMO, OFNR and other fiber markings. None is a leaf bullet.
- Quiz (21 items) + page checks (22, incl. one matching) + pretest (5): every item is answerable from the video alone
  (checked item by item: "Quiz map" below).
- Labs (network-plus-guide.js, chapter '1.5'; numbers 14–16), all three continue the clinic file in order:
  - **Lab 14 "Across the Parking Lot: Fiber to the Kennel Annex"** (45 min, intermediate, opens
    **brightwater-1-4-watch.pkt** (Lab 13's save), saves **brightwater-1-5-annex.pkt**): why fiber at 250 m; two generic
    Switch-PT switches, ClinicFiber and AnnexSW, each fitted (power off) with a PT-SWITCH-NM-1FGE fiber module; fiber
    ClinicFiber ↔ AnnexSW, crossover SW1 Fa0/5 → ClinicFiber Fa0/1, KennelPC 192.168.10.30 on AnnexSW; a ping in
    Simulation shows only layer 1 changes; the real-world spec (OS2 single-mode, LC, 10GBASE-LR SFP+ 1310 nm, single-mode
    LC-LC patch cords, OFNP where it crosses the return-air ceiling, Cat 6 within 90 + 10 m).
  - **Lab 15 "The Backup Line: Coax and a Cable Modem"** (40 min, intermediate, opens **brightwater-1-5-annex.pkt**,
    saves **brightwater-1-5-backup.pkt**): Cable-Modem-PT "CableModem", Cloud-PT "CableCo" (Coaxial7 ↔ Ethernet6),
    2911 "BackupISP" 192.0.2.1; R1 G0/2 192.0.2.2 /30; a DSL modem's phone port compared (RJ11); "a second line still
    needs a route" (domain 2).
  - **Lab 16 "Reading the Nameplates: Speeds, Standards, and Wi-Fi"** (35 min, beginner, opens
    **brightwater-1-5-backup.pkt**, saves **brightwater-1-5-survey.pkt**): `show interfaces status` (a-full / a-100 /
    a-1000), the 802.3 name of each link, Fa0/2 hard-set to 100/full then back to auto, the WPC300N card (802.11n,
    Wi-Fi 4) and ExamAP's 2.4 GHz channel, a media map with the slowest-link rule.

### Quiz map (every item → where the video teaches it)
| Item | Answer | Taught in |
|---|---|---|
| Q1 25 km, single-mode, 10 Gbps | 10GBASE-ER | names b2 (E = extended, 40 km), b3 (ER read aloud); fiber-modes b5 |
| Q2 PC at 100 Mbps, jack says Cat 5 | Cat 5 = 100 Mbps; gigabit needs 5e | categories b1, b5 |
| Q3 the S in 10GBASE-SR | short reach, multimode | names b2; fiber-modes b5, pin b8 |
| Q4 match SC / LC / ST / MPO | square click / small latched pair / round twist / 12–24 fibers | connectors b1–b2 |
| Q5 100 Gbps in four 25 Gbps lanes | QSFP28 | optics b3, pin b8 |
| Q6 must match at both ends (two) | wavelength + fiber type; protocol | optics b5, b7, pin b8 |
| Q7 next rack, 3 m, SFP28, cheapest | SFP28 DAC | optics b2 (SFP28 = 25 Gbps); dac b1, b4 |
| Q8 CM quoted for a return-air plenum | change to CMP | plenum b0–b5 |
| Q9 RG-59 camera connector | BNC | coax b2–b3 |
| Q10 802.11g laptop, 5 GHz-only network | can't see the network | wifi-std b3 |
| Q11 twinax vs coax | twinax two conductors, coax one | dac b2–b3 |
| Q12 LEO vs GEO | LEO far lower latency, orbits closer | sky b3–b7, pin b8 |
| Q13 both bands | 802.11n and 802.11ax | wifi-std b2–b3, pin b6 |
| Q14 cable beside an X-ray power supply | replace with fiber | twist b2, b4 (the X-ray supply named); fiber-light b0; final b3 |
| Q15 a transceiver's job | convert electrical signals for the medium and back | optics b0 |
| Q16 green plug, blue port | don't connect: polish types don't mate | connectors b5 |
| Q17 why single-mode for 250 m | the same cable carries faster speeds later | annex b1–b2 (G1) |
| Q18 DSL modem's phone connector | RJ11 | plugs b1; coax b5 |
| Q19 Cat 8 used appropriately | 25 Gbps server link, 20 m | categories b2 (25/40 Gbps, 30 m) |
| Q20 fiber type + jacket colour | single-mode, yellow | fiber-modes b6 |
| Q21 40 Gbps port to four 10 Gbps servers | breakout cable | optics b3; dac b5 |
| Checks (22) | — | choosing-media → open b4; twisted-pair → categories b2, plugs b2; ethernet-standards → names b2, budget b3; coax → coax b2–b3; fiber → fiber-modes b2, b4–b6; fiber-connectors → connectors b1, b3–b4; transceivers → optics b3, b4; dac → dac b1–b2; plenum → plenum b2–b4; wifi → wifi-std b2–b3; cellular-satellite → sky b2, b4; compare (matching RJ45 / F-type / LC / MPO) → plugs b0, coax b3, connectors b1 |
| Pretest (5) | — | 100 m → budget b0; single-mode → fiber-modes b1; F-type → coax b3; plenum → plenum b2–b3; 802.11ac → wifi-std b2–b3 |

### Coverage (21 leaf bullets → scene)
RJ45, RJ11 → plugs · cable speeds → categories (+ names, budget) · 802.3 standards → names, budget · coaxial cable,
F-type, BNC → coax · single-mode vs multimode → fiber-light, fiber-modes, annex · SC, LC, ST, MPO → connectors ·
Ethernet, Fibre Channel, SFP, QSFP → optics · twinaxial cable → dac · plenum vs non-plenum → plenum · 802.11
standards → wifi-bands, wifi-std · cellular, satellite → sky. The final scene recalls every one by its deciding fact.

## Length
Counted by script from the SAY lines below (6 narrated exam pins included). v1:
- **≈ 5,354 words**, 22 scenes, 114 beats → ≈ 36 min at the 150 wpm planning rate, **≈ 32–35 min recorded** (1.3
  recorded 5,720 words in 34 min, ≈ 168 wpm; 1.4 ran 155–160 wpm with its pins, which would give ≈ 34–35 min).
- **One video.** It is under the ~40-minute ceiling, and the labs argue for one class: Lab 14's spec needs pages 5–9
  (fiber, connectors, optics, plenum), and Lab 16 needs pages 3 and 10 (802.3 names and Wi-Fi), so any split leaves
  Part 1 with no lab of its own and puts all three labs after Part 2 (the labs are a chain, 14 → 15 → 16). The chapter
  also has only two mechanisms (modal dispersion, autonegotiation) and one calculation (GEO latency); the rest is
  recognition of names and numbers, which a single class with spaced recall (open → scene → pin → final) serves well.
- Head-room: the review rounds of 1.3 and 1.4 added 300–500 words of requested teaching. Up to ≈ 6,300 words (≈ 950
  more than v1) this stays one video (≈ 40 min). Beyond that, split after `connectors` (page 6): Part 1 "Copper and glass" (pages 1–6, ≈ 18
  min), Part 2 "Modules, ratings, and the air" (pages 7–12), with the 1.4-style per-part map, plan and homework; all
  three labs would then sit in Part 2's homework.
- No spoken durations for the video (the map shows the recorded minutes on screen, on the word "full"); lab times are spoken in
  the homework only.

## Addresses and names (one source of truth: the chapter and the labs)
- **Brightwater Veterinary Clinic**; mentor **Dana**. Clinic LAN 192.168.10.0/24 (never spoken in this video).
- Story devices drawn in class (chapter examples): **exam room 4**'s PC and its switch port (chapter page 2 example; not
  a lab device, so no lab port name such as Fa0/2 is shown); the **kennel annex**, **250 m** across the parking lot,
  single-mode fiber in an underground **conduit**; the clinic's **network closet** with an **LC patch panel**; the
  **contractor's quote**; the **storage server** one meter below its switch (page 8); the **mobile vet van** (page 11);
  the exam rooms' **802.11n (Wi-Fi 4)** access points and the vets' **Wi-Fi 6** tablets; a **40 MB** X-ray.
- Lab names used on screen (labs 14–16 only, and only in LabStrips and the homework): **SW1**, **ClinicFiber**,
  **AnnexSW**, **KennelPC**, **R1**, **CableModem**, **CableCo**, **BackupISP**. The annex map draws "Clinic closet
  switch" and "Annex switch" (the real-world parts), with the lab's names only in Lab 14's strip.
- Backup line: the main line is **fiber from one provider**; the backup is **cable internet**: RG-6 coax, F-type, a
  cable modem, RJ45 Ethernet to R1. The alternative was **DSL** over the phone line with an **RJ11** cord. "Last month
  the main line was cut and bookings stopped for a day" (chapter page 1 + Lab 15's briefing: a backhoe cut it).
- Annex spec (Lab 14 step 6 = chapter pages 5–9): single-mode **OS2** fiber; **LC** at both panels; one
  **10GBASE-LR SFP+** optic per switch (Ethernet, 1310 nm, coded for the switch brand); single-mode LC-LC patch cords;
  **OFNP** where the fiber crosses the return-air ceiling; the kennel office desk run **Cat 6, CMP** (the quote said CM).
- Wi-Fi upgrade: Wi-Fi 6 APs, **Cat 6a**, switch ports faster than a gigabit (chapter page 10 example).
- Numbers spoken (all from the chapter): 100 m = 90 + 10; Cat 5 100 MHz / 100 Mbps (exam); Cat 5e 100 MHz / 1 Gbps;
  Cat 6 250 MHz / 1 Gbps, 10 Gbps to 55 m; Cat 6a 500 MHz / 10 Gbps / 100 m; Cat 8 25 or 40 Gbps / 30 m; 9 / 125 µm;
  50 / 125 and 62.5 / 125 µm; hair ≈ 70 µm; 850 / 1310 / 1550 nm; SR ≈ a few hundred meters, LR 10 km, ER 40 km;
  10GBASE-SR on OM1 ≈ 33 m; MPO 12 or 24 fibers; APC 8 degrees; SFP 1, SFP+ 10, SFP28 25, QSFP+ 40, QSFP28 100 Gbps;
  DAC ≈ 5–7 m; 802.11b 11 Mbps, a / g 54 Mbps, n 600 Mbps, ac ≈ 3.5 Gbps, ax ≈ 9.6 Gbps, be tens of Gbps; Wi-Fi
  numbers since 2018; 4G LTE tens of Mbps, 30–50 ms; 5G hundreds of Mbps; GEO ≈ 35,800 km, ≈ 143,000 km round trip,
  ≈ 480 ms of light, ≈ 600 ms real; LEO 500–1,200 km, 25–60 ms.

## Chapter text alignment
1. **ch-1-5.js page 5 (fiber), first paragraph:** "a strand of glass thinner than a human hair" contradicts the same
   page's "a human hair is about 70 microns across" and the 125-micron cladding. Change to "a strand of glass about as
   thin as a human hair" (the video says that, and draws the 9 µm and 50 µm cores beside a 70 µm hair). The builder does
   this in the same build; the SME should confirm.
2. Nothing else: the video uses the chapter's own examples (exam room 4, the annex at 250 m, the backup line, the
   storage server, the annex ceiling quote, the exam-room Wi-Fi, the van) and the labs' parts list. Lab 15's briefing
   ("a backhoe cut the clinic's fiber line") and the chapter ("the main line failed last month") agree with the video's
   "the main line was cut".

## Story
- **Cold open (problem):** Monday, exam room 4: an X-ray crawls onto a PC with a gigabit card, plugged into a gigabit
  switch port. The switch says the port came up at 100 Mbps. "Something between them can't keep up." The ticket goes on
  Dana's whiteboard beside three projects: the kennel annex (250 m away), a backup internet line (the main line was cut
  last month), faster exam-room Wi-Fi. One question under all four: what does the signal travel on? Dana answers it the
  same way every time, with five questions (page 1).
- **Thread:** the whiteboard's four cards. Each is solved on the diagram where its idea is taught: exam room 4 in
  `categories` b5 (the wall jack says Cat 5 and a pair is broken: re-cabled with Cat 6, up at a gigabit); the annex
  across `annex` (fiber, single-mode), `connectors` (LC, polarity), `optics` (10GBASE-LR SFP+) and `plenum` (OFNP / CMP),
  every spec item added ON the shared AnnexMap where it belongs (on the conduit, at the panels, in the switches, on the
  ceiling); the backup line in `coax` (cable modem, F-type; one digger can't cut both); the Wi-Fi in `wifi-std` b5
  (Wi-Fi 6 APs on Cat 6a). The van (`sky`) is the chapter's last example.
- **Payoff (final):** the whiteboard returns with all four cards ticked, each with its answer, the AnnexMap complete with
  its labels on the drawing, and the five questions from the open lit one by one as the deciding facts are said.

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | Exam room four | 267 | choosing-media | `media-open` (new; Whiteboard, FiveQs) | — |
| 2 | title | Copper, Glass, and Radio | 10 | — | `title-icons` (reused; new Glyph kinds) | — |
| 3 | map | The chapter map | 96 | — | `part-map` (reused, single part) | — |
| 4 | plan | Class plan | 68 | — | `class-plan` intro (reused) | Labs 14–16 |
| 5 | twist | Why the wires twist | 245 | twisted-pair | `pair-twist` (new; PairRun, CableEnd) | — |
| 6 | categories | Categories set the speed | 361 | twisted-pair | `cat-ladder` (new; LinkPath) | exam pin |
| 7 | plugs | RJ45 and RJ11 | 108 | twisted-pair | `rj-plugs` (new; Plug) | — |
| 8 | names | Reading 802.3 names | 210 | ethernet-standards | `name-decode` (new) | — |
| 9 | budget | A hundred meters, and autonegotiation | 245 | ethernet-standards | `link-budget` (new; LinkPath) | Lab 16 |
| 10 | coax | Coax: F-type and BNC | 279 | coax | `coax-line` (new; CableEnd, Plug) | Lab 15 |
| 11 | fiber-light | Light in glass | 189 | fiber | `fiber-core` (new; FiberRun, CableEnd) | — |
| 12 | fiber-modes | Single-mode vs multimode | 425 | fiber | `fiber-modes` (new; FiberRun) | exam pin |
| 13 | annex | Which fiber for the annex? | 181 | fiber | `annex-fiber` (new; AnnexMap) | Lab 14 |
| 14 | connectors | SC, LC, ST, MPO | 368 | fiber-connectors | `fiber-plugs` (new; Plug, AnnexMap) | — |
| 15 | optics | Transceivers: SFP and QSFP | 430 | transceivers | `optic-slots` (new; Optic, SwitchFace) | exam pin, Lab 14 |
| 16 | dac | DAC and twinax | 260 | dac | `dac-rack` (new; Optic, CableEnd) | — |
| 17 | plenum | Plenum cable | 302 | plenum | `plenum-air` (new; Section, AnnexMap) | exam pin |
| 18 | wifi-bands | Three Wi-Fi bands | 176 | wifi | `wifi-bands` (new) | — |
| 19 | wifi-std | The 802.11 standards | 365 | wifi | `wifi-table` (new) | exam pin, Lab 16 |
| 20 | sky | Cellular and satellite | 453 | cellular-satellite | `sky-links` (new; OrbitView) | exam pin |
| 21 | final | Dana's whiteboard, done | 155 | compare | `media-final` (new; Whiteboard, AnnexMap, FiveQs) | — |
| 22 | homework | Homework | 161 | — | `class-plan` homework (reused) | Labs 14–16 |
| | | **total** (114 beats) | **≈ 5,354** | ≈ 36 min at 150 wpm · **≈ 32–35 min recorded** | | |

(Word counts are counted by script from the SAY lines, pins included; see "Motion plan check".)

New scene components live in `src/components/guide/lessonAnims/np-1-5.js` (the shared drawings below) and one file per
scene group so fix agents can work in parallel (the 1.3 / 1.4 tooling lesson): `np-1-5a.js` (open … budget),
`np-1-5b.js` (coax … connectors), `np-1-5c.js` (optics … plenum), `np-1-5d.js` (wifi-bands … final).

### Conventions used in every scene below (same as 1.3 and 1.4)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word as `normWord` sees it (lower case, everything but letters and digits removed), so
  hyphenated words are one cue («fifty-five», «A-to-B»). The cue KEY is the word itself (normalised) unless written
  «word→key»; keys are unique within a scene (checked by script; see Motion plan check). Cue words never appear with
  guillemets outside their own beat (layout notes name other beats' events in plain words).
- **`normWord` drops "+"**: "SFP+" and "SFP" are the same cue word ("sfp"), and so are "QSFP+" and "QSFP". Where both
  appear in one beat, the plan counts occurrences («SFP#2→sfpplus»). The static check confirms it.
- **Exam names are written in their exam form** in SAY ("Cat 5e", "Cat 6a", "10GBASE-LR", "802.11ac", "SFP28", "RG-6",
  "OM3", "CMP"), so the subtitle shows exactly what the exam prints; the audio gets a SPOKEN fix for each (Pronunciation
  watch-list). Plain quantities are spelled as spoken ("a hundred meters", "thirteen ten nanometers", "two point four
  gigahertz"), and every spoken number is short enough to stay inside one subtitle phrase.
- Sound effects point at cue keys. Chimes (payoffs only): categories `fixed`, connectors `comes`, plenum `legal`,
  final `done`.
- **Colour rule:** red only for a real fault (something that should work and doesn't: the slow X-ray, the 100 Mbps link,
  the broken pair, noise left on an untwisted pair, the ungrounded shield, an out-of-budget run, the duplex mismatch's
  errors, the cut main line, blurred multimode pulses, a mismatched optic, the dark reversed link, a Fibre Channel optic
  that won't link, the CM cable in a plenum, a laptop that can't see the network). A choice that is simply wrong or a
  limit that is doing its job (twisted pair stopping at 100 m, the SR box on sale, a DAC that can't reach the annex) gets
  the **neutral ✕** (XBadge `tone: 'neutral'`). Amber = "this changes / trap / mix-up". **No layer colours.** Copper
  wires are drawn as a solid (`--text-primary`) and a dashed (`--text-secondary`) wire per pair, never amber.
- **Real-world colours (an explicit exception, reviewers please confirm):** fiber jacket colours (yellow, orange, aqua,
  lime) and connector polish colours (blue UPC, green APC) ARE the facts being taught (quiz Q16, Q20). They are drawn as
  small swatches with fixed real-world fills that do not change with the theme, and every swatch carries its colour NAME
  as text ("yellow", "aqua", …), so a learner on any theme, or with colour blindness, reads the fact. Nothing else in
  the video uses fixed colours.
- "Phone:" lines give the 540×675 layout (labels ≥ 19 units, full text colour for content, nothing within 24 units of
  the edge). A beat without a Phone line uses the scene's phone set with the same events.
- Nothing is drawn before its word; each beat moves one main thing at a time, secondary events are small (a tag, a
  pulse). Each scene's set is drawn from its first frame; an in-scene stage change fires on the beat's first cue word.

### Shared drawings (np-1-5.js)
Every drawing is linted ALONE (desktop + phone, every state) before any scene uses it, as 1.4 did with DoorBuilding.

**Whiteboard** — Dana's board with four story cards `{ id, title, sub, o, hi, done, answer }` and an optional heading.
- Desktop: board x 40–600, y 70–480 (a thin frame, a "Dana's whiteboard" tab at its top-left, y 64); four cards 2 × 2,
  each 262 × 170, at (56,104), (322,104), (56,294), (322,294); card title 22 / 800 at +34, sub 19 / 600 at +62 (≤ 22
  characters per line, two lines max), `answer` (final) 19 / 700 at +98 and +122, ✓ badge at the card's top-right inside
  (+232, +28). The right panel x 620–920 is kept free for FiveQs.
- Phone: board x 24–516, y 70–390; cards 2 × 2, each 234 × 150, at (34,96), (272,96), (34,238), (272,238); title 21 at
  +32, sub 19 at +58, answer 19 at +88 / +112 (≤ 19 characters per line). FiveQs sit below the board (y 410–640).
- Cards: 1 "Exam room 4" / "only 100 Mbps"; 2 "Kennel annex" / "250 m away"; 3 "Backup internet" / "main line was cut";
  4 "Exam-room Wi-Fi" / "make it faster".

**FiveQs** — the five questions as a column: icon (ruler, gauge, bolt + flame, walking tablet, coin + wrench) + text
("How far?", "How fast?", "What's nearby?", "Does it move?", "What does it cost?") + an optional note per row. Desktop x
640–920, rows y 132 + 64 n (text 22 / 800 at x 700; note 19 / 600 under it). Phone x 34–506, heading line at y 414, rows y 452 + 40 n (icon at x 52,
text 21 at x 84, note 19 right-aligned at x 506; last row at y 612). A `compact` state folds the column into one badge "5 questions"
(desktop (780, 470); phone (270, 630)).

**LinkPath** — one copper run end to end: switch · patch cord · patch panel · wall cable (the permanent link) · wall
jack · patch cord · PC. Props: per-segment label, highlight, length tag, state (ok / weak / bad). Desktop horizontal at
a scene's `y` (default 300): switch x 60–150, cord 150–230, panel 230–262, wall cable 262–640, jack 640–668, cord
668–800, PC 800–900; segment labels above at y−34 (19–20 units, one lane, centred on each segment); dimension brackets
in one band below at y+40 with labels at y+72. Phone vertical along x 150: switch y 110, cord 140–190, panel 190–210,
wall cable 210–420, jack 420–436, cord 436–500, PC y 540; labels to the RIGHT at x 196–516 (one lane, each at its
segment's middle y); brackets on the LEFT at x 60–80, and each bracket's label sits right of its segment label as a
second line (19 units). Nothing crosses a label.

**PairRun** — one twisted pair seen from the side (two wires, solid and dashed, as interleaved sine curves; `twist`
0 = two parallel straight wires, 1 = twisted, `tight` > 1 = more crossings), an optional jacket outline, an EMI source
(a motor icon with jagged noise strokes), and a receiver scope panel with three labelled traces ("Wire 1", "Wire 2",
"Difference") that can show a signal step, equal spikes, a clean or a leftover difference. Desktop: pair x 100–700 at y
250 (amplitude 14, period 64; tight period 36), motor at (400, 118), scope x 730–920, y 140–410 (three 80-unit lanes,
label 19 at the lane's top-left, trace below it). Phone: pair x 40–500 at y 200, motor at (270, 104), scope x 24–516, y
270–560 (three lanes of 96: label 19 at x 40, trace x 200–500), tags y 590–640.

**CableEnd** — a cross-section (end view) of a cable: `kind` 'utp' (jacket ring + 4 pairs as 8 small discs, one solid
one dashed per pair), 'stp' (utp + a foil ring around the pairs), 'coax' (centre conductor, insulation ring, foil ring,
braid ring (dotted), jacket), 'twinax' (two conductors in one insulation oval, shared shield, jacket), 'fiber' (core,
cladding, coating, jacket; `core` 9 or 50 µm drawn to the 125 µm cladding's scale). Per-layer opacity `o.layer` so layers
ring in on their words; leader labels (`labels: [[layer, text]]`) to the right on desktop (one 30-unit lane each, from
the ring's right edge to x ≤ 920) and stacked below on phones (19 units, 30-unit pitch). Default r: desktop 90, phone 80.

**FiberRun** — fiber seen from the side: cladding band (desktop height 110, phone 90) with a core band (single-mode 14,
multimode 60 / phone 12 and 50, exaggerated and labelled "not to scale" once per scene), `rays` (polylines reflecting
off the core boundary at given angles; drawn as they travel, `p` 0..1), light `pulses` (bright dots that travel), and a
receiver strip at the right end showing arriving pulses (sharp, or smeared by `smear` 0..1, overlapping in red when
they blur). Desktop x 80–880 (receiver strip x 800–880); phone x 30–510 (receiver strip x 440–510). Two runs stack
(top single-mode, bottom multimode) at desktop y 170 / 330, phone y 170 / 330.

**Plug** — connector end views in the connector-gallery look (GuideDiagram.js `ConnectorShape`), drawn in SVG at any
scale: rj45 (8 slots, 8 contacts), rj11 (6 slots, 2–4 contacts), ftype (threaded ring, centre pin), bnc (collar + two
studs + centre pin), sc (square), lc (a clipped pair of small squares with latch tabs), st (round with a key), mpo (wide,
a row of 12 fiber dots and two guide pins; `rows: 2` = 24). Actions animate the latch: `screw` (thread marks rotate),
`twist` (collar turns 90° and clicks), `click` (slides 12 units and flashes), `latch` (tab presses). Contacts / pins can
be lit one by one (`lit` count). Labels are drawn by the scene, below each plug in one lane.

**Optic** + **SwitchFace** — a transceiver seen from above: body (SFP 40 × 112, QSFP 64 × 120), a bail (pull tab) at the
front, the port face (LC duplex holes, an MPO slot or an RJ45 opening), and `lanes` (four stripes inside a QSFP that
light on "quad"). Its label is a separate tag beside the module (never text on the module body). SwitchFace = a switch
faceplate: desktop x 120–840, y 120–200 with 8 copper ports (x 150–420), 4 SFP cages (x 470–690) and 2 QSFP cages (x
730–820); phone x 24–516, y 110–180 with 4 copper ports, 3 SFP cages, 1 QSFP cage. Optics slide into cages from below;
DAC = two Optic ends joined by a cable with a "twinax" tag; AOC = the same with a fiber line.

**AnnexMap** — the running thread: the clinic, the parking lot and the annex, with every spec item added ON it.
- Desktop: ground line y 380. Clinic building x 40–270, y 150–380 with a closet inset (x 150–262, y 250–370: "closet
  switch" box at (206, 290), LC patch panel strip at (206, 340)). Parking lot x 270–650 (two parked-car icons at y 360).
  Conduit: a dashed line under the lot, y 410, x 206–706, with its fiber drawn inside when a scene says "fiber". Annex x 650–920,
  y 170–380: a drop-ceiling line at y 232 (the plenum band y 176–232 with faint air arrows when `air` > 0), "annex
  switch" at (706, 300), KennelPC desk at (860, 338). Label lanes (nothing else uses them): the ruler lane y 120 ("250
  m", with a "100 m" tick for twisted pair at x 422); the cable lane under the conduit y 440 (centre x 456: "single-mode
  fiber", later "OS2 · OFNP" appended; it ends ≥ 20 units above a LabStrip at y 462); building lanes inside each building above its switch (clinic y 214, annex y
  262: "10GBASE-LR SFP+"); the panel tag at (206, 370) "LC"; the ceiling tag inside the plenum band at (785, 206) ("CMP
  · OFNP"); the desk-run tag at (860, 372) ("Cat 6 · CMP").
- Phone (vertical): clinic box x 24–300, y 80–230 (closet switch (210, 150), panel (210, 205)); conduit vertical at x
  162 from y 230 to y 470 through a "parking lot" band (two car icons at x 70); annex box x 24–300, y 470–640 (ceiling
  line y 512, plenum band y 476–512, annex switch (110, 570), desk (240, 600)). Label lane x 320–516 to the RIGHT of
  everything, one label per fixed y: clinic optic 150, panel 205, ruler "250 m" 290 (with a bracket at x 312 from y 230
  to 470), "100 m" tick drawn ON the bracket at y 326 with its tag at y 326, cable labels 404 and 432 ("single-mode
  fiber", "OS2 · OFNP"), ceiling 494, annex optic 560, desk run 610. Every label ≤ 17 characters at 19 units (≤ 196 units wide).

**Section** — a building cut-away for plenum: desktop two floors (floor 2 y 80–260, floor 1 y 280–470), each with a
drop ceiling 56 below the floor slab (the plenum band), a room below it, a wall cavity at x 300 (double line), a riser
shaft x 760–820 through both floors, an air handler box at x 840–920, y 120–200 with return-air arrows flowing through
both plenum bands into it; cables drawn as thick lines with a repeating jacket print ("… CAT 6 · CM …"). Phone: the same
two floors stacked x 24–516 (floor 2 y 90–320, floor 1 y 340–600), riser x 430–470, air handler box x 420–516, y 40–84.

**OrbitView** — Earth as a broad arc (desktop circle centre (480, 1430), r 1040 → top at y 390; phone centre (270,
1620), r 1060 → top at y 560), a LEO band just above it (desktop y 330–350; phone y 500–520) with small satellite dots
that move, a GEO satellite far up (desktop (480, 76); phone (270, 96)) with a zig-zag scale-break on each leg and a
"not to scale" tag, a dish on the van (desktop (330, 392); phone (150, 562)) and a ground station (desktop (650, 392);
phone (400, 562)). Leg paths van → GEO → station and back. Counters in one lane: desktop distance x 40–300, y 60–140,
stopwatch x 760–920, y 60–140; phone distance x 24–260 and stopwatch x 280–516, both y 150–230.

**LabStrip** (reused from np-1-4.js): every in-class lab pointer, "Lab N · what you'll do" + ≤ 2 small items, desktop
y 460–520 / phone y 590–640 unless a scene says otherwise.

New **Glyph** kinds (np-1-2.js, for title-icons and small icons): `twist` (two interleaved strokes), `coax` (concentric
rings), `fiber` (a line with a light dot), `optic` (a small module outline), `dish` (a satellite dish), `tower` (a cell
mast), `motor` (a motor with a spark), `tablet`.

---

### 1 · open — Exam room four (`media-open`, new; Whiteboard, FiveQs)
Set from frame 1: a small room drawing labelled "Exam room 4": a PC (with a network card drawn as a small tab under it)
and, to its right, a switch; the cable between them is a plain line through a wall jack.
- Desktop: PC at (170, 250), wall jack at (440, 250), switch at (760, 250); badges under each device in one lane (y
  330); clock chip x 40–190, y 40–76; the CLI card x 560–920, y 380–470.
- Phone: PC at (110, 230), wall jack (270, 230), switch (430, 230); badges lane y 300; clock chip x 24–170, y 40–76; CLI
  card x 24–516, y 380–470.

b0 SAY: "Monday morning at Brightwater. In exam room four, a vet opens a patient's X-ray, and waits. And waits. The PC has a gigabit network card. The switch port is gigabit too. So why does the image crawl in like it's twenty years ago?"
- SHOW: «Monday» clock chip "Mon 8:40"; «four» the room tag "Exam room 4" types; «X-ray» an X-ray thumbnail opens on
  the PC's screen with a progress bar at 0%; «waits» the bar creeps (3%); «waits#2→waits2» it creeps again (5%); «card»
  a "1 Gbps" badge under the PC; «too» a "1 Gbps" badge under the switch; «crawl» a small red "slow" tag on the bar (a
  real fault); «twenty» the bar reaches 9%.

b1 SAY: "Dana checks the switch. The port that leads to exam room four didn't connect at a gigabit. It came up at a hundred megabits, a tenth of what both ends can do. So something between them can't keep up. Hold on to that; we'll find it early in today's class."
- SHOW: «checks» the CLI card slides up: "Port to exam room 4"; «gigabit» its value slot shows "1 Gbps?"; «hundred» the
  slot settles on "100 Mbps" in red (the fault); «tenth» a tag "= 1/10"; «between» the line PC → jack → switch turns
  dashed with a "?" pill at the wall jack; «Hold» the "?" pill pulses; «early» a magnifier icon parks beside it.

b2 SAY: "That ticket goes on Dana's whiteboard, next to three projects Brightwater has this month. A new kennel annex, two hundred fifty meters across the parking lot, needs a network link. The clinic needs a backup internet line, because last month the main line was cut, and bookings stopped for a whole day. And the vets want faster Wi-Fi in the exam rooms."
- SHOW: «whiteboard» the room shrinks into Whiteboard card 1 ("Exam room 4 / only 100 Mbps", its sub in red) as the
  board draws around it; «annex» card 2 "Kennel annex"; «fifty» its sub "250 m away"; «backup» card 3 "Backup
  internet"; «cut» its sub "main line was cut" with a small red ✕ on a line icon; «Wi-Fi» card 4 "Exam-room Wi-Fi /
  make it faster".
- Phone: the room shrinks into card 1 at (34,96); cards 2–4 at their slots; nothing below y 390 yet.

b3 SAY: "Four jobs, and one question underneath all of them: what does the signal travel on? Copper, glass, or radio. That's called the transmission medium. And Dana picks it the same way every time, with five questions."
- SHOW: «Four→jobs» the four cards pulse in turn; «underneath» a heading types across the right panel (desktop x 640–920,
  y 92, two lines; phone y 420): "What does the signal travel on?"; «Copper» a copper
  icon (MediaIcon copper, drawn in text colours) under it; «glass» a fiber icon; «radio» a radio icon; «medium» the
  heading's second line becomes "= the transmission medium"; «five» five empty question slots draw under the icons.
- Phone: the heading is one line at y 414; the three icons at y 470 with "= the transmission medium" under them at y 520;
  on "five" the icons and that line give way to the five slots (y 452–612).

b4 SAY: "How far? Every medium fades with distance, which is called attenuation, and twisted copper stops at a hundred meters. How fast? What's nearby, like electrical noise, or a fire code? Does it move? A tablet that walks between rooms needs radio. And what does it cost, for the cable, the parts at each end, and the labor?"
- SHOW: FiveQs rows fill: «far» "How far?"; «attenuation» its note "fades: attenuation"; «hundred→m100» the note adds
  "copper: 100 m"; «fast» "How fast?"; «nearby» "What's nearby?"; «noise» a bolt on that row; «fire» a flame beside it;
  «move» "Does it move?"; «walks» a tablet icon walks across the row; «cost» "What does it cost?"; «parts» a coin; «labor»
  a wrench joins it.
- Phone: rows at a 40-unit pitch from y 452; notes right-aligned at x 506 on the same row ("100 m", "noise · fire").

b5 SAY: "Keep those five in your pocket: almost every exam question on this chapter is one of them in disguise."
- SHOW: «pocket» the five rows fold into the "5 questions" badge; «exam» an "exam" tag on the badge; «disguise» the
  badge flips once (a small mask icon on its back face) and settles.

### 2 · title — Copper, Glass, and Radio (`title-icons`)
visual: `{ kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 1.5', title: 'Copper, Glass, and Radio', sub:
'Transmission media and transceivers: what every packet travels on.', icons: ['twist', 'coax', 'fiber', 'optic', 'wifi',
'dish'] }`, cues `{ almost: 'transmission' }`. The title names none of the labs ("Across the Parking Lot", "The Backup
Line", "Reading the Nameplates").

b0 SAY: "This is chapter one point five: transmission media and transceivers."
- SHOW: icons, kicker and title draw from frame 1; «transmission→almost» the sub fades in.
- Desktop: one line at 64 (24 characters). Phone: "Copper, Glass," / "and Radio" at 50; sub ≤ 3 lines of ≤ 32 chars.

### 3 · map — The chapter map (`part-map`, single part)
visual: chapter "Chapter 1.5 · Transmission media", parts: [{ title: 'Cables, fiber, and radio', minutes: <recorded>,
items: ['Twisted pair and categories', 'RJ45 and RJ11', 'Reading 802.3 names', 'Coax: F-type and BNC', 'Single-mode vs
multimode', 'Fiber connectors', 'Transceivers: SFP and QSFP', 'DAC and twinax', 'Plenum cable', 'Wi-Fi standards',
'Cellular and satellite'] }], current: 0, previewCue: 'preview', minutesCue: 'mins', itemCues: ['i1' … 'i11']. Card
header "Today's class". Desktop: two columns (6 + 5). Phone: one column, card y 104–618 (title one line; 11 × 34).

b0 SAY: "Here's the map for today: one class, and a full one, because this chapter is a shopping guide. It's packed with names and numbers, and I'll tell you which ones to memorize, with a trick for each."
- SHOW: «map→here» the card + "You are here"; «full→mins» "about N min" fades in; «packed→preview» the eleven items
  fade in at 35%, 0.5 s apart (5.5 s); «memorize» an aside tag "★ what to memorize + a trick" (part-map `aside`, out on
  the next beat's "copper"; desktop at (920, 72) right-anchored, phone (270, 600) inside the card under the items).

b1 SAY: "We start with copper: why the wires twist, the categories, and the plugs. Then the names of the Ethernet standards, and coax. Then glass: single-mode and multimode fiber, and its connectors. Then the modules that plug into switches, the short copper cables inside a rack, and the fire rating on cable. And last, the air: Wi-Fi, cellular, and satellite."
- SHOW: «copper→out» the aside tag fades; items to full on their words: «twist→i1», «plugs→i2», «Ethernet→i3», «coax→i4», «multimode→i5»,
  «connectors→i6», «modules→i7», «rack→i8», «fire→i9», «Wi-Fi→i10», «satellite→i11».

### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l14', 'l15', 'l16', 'quiz']; labSlots { cue: 'three', numCue: 'order', chainCue: 'saved' };
labDesc (≤ 30 chars, shared with homework): { 'ch1-5-across-the-parking-lot': 'Fiber to the annex',
'ch1-5-the-backup-line': 'The coax backup line', 'ch1-5-reading-the-nameplates': 'Speeds, standards, Wi-Fi' }.
Rows: desktop 6 × 54 = 324 ≤ 396; phone 6 × 80 = 480 ≤ 522 (lab rows two lines: "~45 min · Fiber to the annex" /
"opens brightwater-1-4-watch.pkt").

b0 SAY: "And here's how it works. This video is today's class. Afterwards, your homework is the chapter's twelve pages."
- SHOW: «video→today» today's row highlighted; «twelve→p» the pages row "Read pages 1–12".

b1 SAY: "Then three labs in Packet Tracer, in order, each one opening the file the last one saved. Lab fourteen, Across the Parking Lot, runs fiber to the annex. Lab fifteen, The Backup Line, connects the cable modem. Lab sixteen, Reading the Nameplates, surveys every link's speed. Then the chapter quiz."
- SHOW: «three» three dashed lab-row outlines; «order» they get numbers 1–3; «saved» chain arrows link them; «fourteen→l14»,
  «fifteen→l15», «sixteen→l16» fill the rows (desktop right side "~45 min · opens brightwater-1-4-watch.pkt" etc.);
  «quiz» the quiz row "80% finishes the chapter".

### 5 · twist — Why the wires twist (`pair-twist`, new; PairRun, CableEnd)
Set from frame 1: an empty jacket outline lying across the frame (the PairRun's jacket only, desktop y 250, phone y 200).

b0 SAY: "Let's start with the cable you'll touch most: twisted pair. Almost every desk, phone and access point connects with it. Cut one open, and inside you'll find four pairs of thin copper wires, and each pair is twisted around itself."
- SHOW: «twisted» the jacket gets the tag "Twisted pair" (desktop above it at y 206; phone y 160); «desk» a desk PC icon
  plugs into the jacket's left end; «phone» a desk phone icon joins; «access» an AP icon joins (the three stack at
  desktop x 40–90 / phone along the top y 60); «Cut» a CableEnd 'utp' opens beside the jacket (desktop (560, 400) r 70,
  below the jacket; phone (270, 400) r 80) showing only the jacket ring; «four» four pairs (eight discs) pop in pair by
  pair; «copper» the discs fill; «itself» one pair slides out of the jacket and twists (PairRun `twist` 0 → 1).

b1 SAY: "Why twist them? Here's the trick. Each pair carries one signal as a difference between its two wires: one goes up while the other goes down. The receiver only cares about that difference."
- SHOW: «trick» the CableEnd fades; the twisted pair alone runs the width (desktop x 100–700; phone x 40–500); «signal»
  the scope panel draws its three empty lanes "Wire 1 / Wire 2 / Difference"; «difference» a signal step enters the
  pair from the left; «up» lane 1 rises; «down» lane 2 falls; «cares» lane 3 shows a clean step twice as tall ✓.

b2 SAY: "Now a motor starts up next to the cable, and its electrical noise, called EMI, hits the pair. Because the wires are twisted, they keep trading places, so the noise hits both of them almost equally. Both wires jump by the same amount, and when the receiver takes the difference, the noise cancels out."
- SHOW: «motor» the motor icon appears above the pair (desktop (400, 118); phone (270, 104)); «EMI» jagged strokes leave
  it with the tag "EMI"; «trading» the pair's crossing points tick one by one along the run; «equally» the strokes hit
  both wires at each crossing; «jump» lanes 1 and 2 each show the same spike; «cancels» lane 3 stays clean, a ✓ burst.

b3 SAY: "Untwist them, and one wire sits closer to the motor than the other, so the noise doesn't cancel. That's why tighter, more precise twists let a cable carry faster data."
- SHOW: «Untwist» the pair straightens into two parallel wires, the solid one nearer the motor; «closer» lane 1's spike
  grows taller than lane 2's; «cancel» lane 3 shows a leftover spike with a small red "noise left" tag (a fault);
  «tighter» the pair twists again with a tighter twist (more crossings); «faster» a tag "tighter twists → faster".

b4 SAY: "Most twisted pair is UTP: unshielded twisted pair, where the twisting is its only protection. Shielded cable adds a layer of foil or braided metal around the pairs, for places full of electrical noise, like beside an X-ray machine's power supply. You'll see it written STP, or FTP for foil, and those letters have nothing to do with Spanning Tree or file transfer."
- SHOW: «UTP» the scope fades; the CableEnd returns large (desktop (300, 300) r 110; phone (270, 300) r 100) labelled
  "UTP: unshielded"; «only» its pairs glow; «Shielded» a foil ring draws around the pairs (CableEnd 'stp'), label
  "shielded"; «foil» the ring's tag "foil"; «braided» a dotted braid ring outside it; «X-ray» an X-ray power-supply icon
  beside the cable (desktop (620, 200); phone (440, 150)) with noise strokes bouncing off the shield; «STP» the label
  adds "STP · FTP"; «nothing» an amber "≠ Spanning Tree · ≠ file transfer" tag under it (desktop y 440; phone y 470).

b5 SAY: "One catch: the shield must be connected to ground, normally at the patch panel. A shield that isn't grounded collects noise instead of blocking it."
- SHOW: «catch» the amber tag fades; «ground» a ground wire runs from the shield ring to a small patch panel icon with
  a ground symbol (desktop panel at (620, 320); phone (440, 420)); «grounded» the ground wire breaks (dashed) and
  noise strokes start sticking to the shield ring; «collects» the ring shows a red "no ground: collects noise" tag (a
  fault); «blocking» the wire reconnects and the strokes fall away ✓.
- Phone: the tags in the lane y 560–640.

### 6 · categories — Categories set the speed (`cat-ladder`, new; LinkPath)
Set from frame 1: an empty ladder table with four headers: "Category · Tested to · Speed · Distance".
- Desktop: table x 60–900; header y 92; rows y 140 + 48 n (Cat 5 at the TOP, Cat 8 at the bottom, in the order they
  are named); columns at x 80 (category, 24 / 800), 270 (frequency), 450 (speed), 690 (distance); a tag lane at x
  770–920 on the row's right end is NOT used (tags sit in a sub-line under their row, 19 units, x 270). A frequency
  sample (a small sine wave) sits top-right x 700–900, y 60–110 in b0 only.
- Phone: header y 104 (19 units: "Cat · MHz · Speed · Reach"); rows y 150 + 62 n, each two lines: line 1 "Cat 6a"
  (22 / 800, x 32) + speed (x 300) + distance (x 506, right-aligned); line 2 (19, x 32) the frequency and any tag.

b0 SAY: "Twisted pair is sold in categories, Cat for short. Each one is tested to carry a higher frequency. Frequency is how many times per second a signal can change, measured in hertz, and a megahertz is a million changes a second. More changes per second leave room for more bits."
- SHOW: «categories» the headers draw; «Cat» a "Cat = category" tag on the first header; «tested» the "Tested to"
  header glows; «Frequency#2→freq» the sine sample draws; «hertz» it gets "changes per second = hertz (Hz)"; «million»
  "1 MHz = 1,000,000 / s"; «bits» the wave doubles its cycles and bit marks "1 0 1 1 0 …" ride on it.
- Phone: the sine sample sits in the empty rows area (y 200–280) and fades on the next beat.

b1 SAY: "Here's the ladder the exam uses. Cat 5: a hundred megahertz, and on the exam, a hundred megabits. Cat 5e, the enhanced version: still a hundred megahertz, but a full gigabit. That's the minimum for any new gigabit run. Cat 6: two hundred fifty megahertz, also a gigabit."
- SHOW: «ladder» the sine sample fades; «5→r5» row "Cat 5"; «hundred» its "100 MHz"; «megabits» its "100 Mbps (exam)";
  «5e→r5e» row "Cat 5e"; «enhanced» sub-line "e = enhanced"; «gigabit» its "1 Gbps"; «minimum» a star "minimum for new
  gigabit"; «6→r6» row "Cat 6"; «fifty» its "250 MHz"; «also» its "1 Gbps".

b2 SAY: "Now the part people mix up. Cat 6 can carry ten gigabits, but only to fifty-five meters. For ten gigabits across the full hundred meters, you need Cat 6a, the augmented version, at five hundred megahertz. So a ten-gig access point eighty-five meters away needs Cat 6a. And at the top, Cat 8, for data centers: twenty-five or forty gigabits, but only thirty meters."
- SHOW: «mix» an amber "mix-up" tag on the Cat 6 row; «ten» Cat 6's sub-line "10 Gbps only to 55 m" types (amber);
  «fifty-five» "55 m" rings; «full» the distance column fills "100 m" for Cat 5, 5e and 6; «6a→r6a» row "Cat 6a" with
  "10 Gbps · 100 m"; «augmented» its sub-line "a = augmented"; «five» "500 MHz"; «eighty-five» a small AP icon on the
  6a row with "AP at 85 m"; «8→r8» row "Cat 8"; «data» sub-line "data centers"; «forty» "25 / 40 Gbps"; «thirty» "30 m".

b3 SAY: "Memory trick: every twisted-pair category stops at a hundred meters, except Cat 8 at thirty. The letters mean better: e for enhanced, a for augmented. Cat 7 exists too, but it's rarely installed in the U.S., so I've left it to the reading."
- SHOW: «trick» the distance column outlines; «hundred→h100» the four "100 m" cells glow; «thirty→t30» Cat 8's "30 m"
  rings; «letters» the "e" and "a" sub-lines glow; «7» a faint row "Cat 7 · page 2" slides in between 6a and 8;
  «installed» its sub-line "rare in the U.S."; «reading» its "page 2" glows.

b4 SAY: "One more habit: a link is only as fast as its weakest part. And the cable run includes everything: the cable in the wall, the jacks, and the short patch cords at each end."
- SHOW: «habit» the table shrinks to the top half (desktop y 60–250; phone fades to 0) and a LinkPath draws (desktop y
  380; phone the vertical layout from y 110); «weakest» one segment dips (a narrower stroke); «wall» the wall cable
  segment's label "wall cable"; «jacks» the panel and the wall jack glow; «cords» both patch cords glow.

b5 SAY: "So, exam room four. The wall jack's label says Cat 5: that wing was cabled twenty years ago. On the exam, that alone explains a hundred megabits. In real life, gigabit was designed to run on good Cat 5, so Dana also tests the cable, and one of the four pairs is broken. A hundred megabits needs only two pairs, but gigabit needs all four. She re-cables the run with Cat 6, and the port comes up at a gigabit."
- SHOW: «four→room4» the shrunk table fades out; Whiteboard card 1 slides into the top-right corner (desktop x 760–920,
  y 40–142 at 0.6×; phone x 386–516, y 30–112 at 0.55×); the LinkPath's PC becomes "Exam room 4" and its switch end shows "100 Mbps" in red; «label» the wall jack gets a tag "Cat 5";
  «twenty» a small "cabled ~20 years ago" tag; «exam#2→examrule» a pill "Exam: Cat 5 = 100 Mbps"; «real» a pill "Field: gigabit
  can run on good Cat 5"; «tests» a cable tester clips to the jack; «broken» a small 4-pair cross-section beside the
  tester shows pair 3 with a red ✕ (a fault); «two» "100 Mbps: 2 pairs" under it; «all» "1 Gbps: all 4"; «re-cables» the
  wall segment's tag changes "Cat 5" → "Cat 6" (amber change); «gigabit#3→fixed» the switch end shows "1 Gbps ✓" and card 1
  gets a ✓ (chime on `fixed`).
- Desktop: the two pills stack at x 60–520, y 110 / 160; the tester's 4-pair cross-section at (650, 210) r 44 with its
  two lines under it (y 280 / 304); the LinkPath stays at y 380.
- Phone: the LinkPath shrinks to a column at x 90 (y 120–470, scale 0.8) and its segment labels fade except the jack's
  tag; the pills appear one at a time in a band x 160–516, y 170–330 (two lines each, each replacing the last); the
  cross-section at (330, 430) r 40 with its two lines at y 520 / 548.

b6 PIN exam SAY: "On the exam: Cat 5e and Cat 6 carry a gigabit to a hundred meters. Cat 6 carries ten gigabits only to fifty-five meters, Cat 6a carries ten the full hundred, and Cat 8 carries twenty-five or forty, but only to thirty."

### 7 · plugs — RJ45 and RJ11 (`rj-plugs`, new; Plug)
Set from frame 1: two empty plug outlines side by side (desktop RJ45 at (300, 240) scale 3, RJ11 at (650, 240) scale 3;
phone RJ45 at (150, 220) scale 2.2, RJ11 at (390, 220) scale 2.2); labels lane below them (desktop y 350; phone y 300).

b0 SAY: "Now the plugs on the ends. Ethernet uses the RJ45: eight positions, with eight contacts fitted, so you'll see it written eight P eight C."
- SHOW: «plugs» both outlines brighten; «RJ45» the left one fills as an RJ45, label "RJ45 · Ethernet"; «positions»
  eight slots outline; «contacts» eight contacts light one by one; «P» a tag "8P8C" under the label.

b1 SAY: "Its smaller cousin is the RJ11, for phone lines and DSL, which is internet over the old phone wires. Six positions, usually just two or four contacts. Side by side, the RJ11 is visibly narrower."
- SHOW: «RJ11» the right outline fills as an RJ11, label "RJ11"; «phone» a phone icon beside the label; «DSL» "phone ·
  DSL"; «Six» six slots outline; «two» two middle contacts light; «four» two more light (tag "6P2C / 6P4C"); «narrower»
  width brackets over both plugs: "wider" / "narrower".

b2 SAY: "And here's the classic help-desk call. An RJ11 fits into an Ethernet jack. It may even click. But it only reaches the middle contacts, so nothing works, and it can bend the jack's outer pins. If someone plugged a phone cord into the network jack, that's your culprit."
- SHOW: «help-desk» a ticket chip "Desk has no network" (desktop top-left x 40–300, y 40–90; phone y 40–90);
  «fits» the RJ11 starts sliding toward the RJ45; «Ethernet→jack» the RJ45 turns into a wall-jack outline (an RJ45 socket
  with its 8 pins) as the RJ11 slides into it; «click» a
  click flash; «middle» only the jack's four middle pins touch (glow); «nothing» a red ✕ on the ticket (a fault);
  «bend» the outer pins tilt (amber); «cord» the RJ11 gets a tag "phone cord"; «culprit» a magnifier settles on it and the ticket
  shows "phone cord in the network jack ✓".

### 8 · names — Reading 802.3 names (`name-decode`, new)
Set from frame 1: an empty name plate (a long rounded box) in the centre (desktop x 180–780, y 120–200; phone x 40–500,
y 130–200).

b0 SAY: "Ethernet's rules come from a family of standards called 802.3, written by the IEEE, the engineering group behind most networking standards. Nobody remembers the letters that follow 802.3. What you do need to read is each standard's short name, because the name tells you exactly what it is."
- SHOW: «802.3» a title above the plate "IEEE 802.3 · Ethernet"; «IEEE» the "IEEE" part glows with a tag "the engineers'
  standards body"; «Nobody» faint tags "802.3ab · 802.3an · 802.3ba …" fan out under the plate; «follow» they fade (they
  are what nobody remembers); «name» the plate fills with "10GBASE-SR" (mono 56 desktop / 44 phone).

b1 SAY: "Take 10GBASE-SR apart. The number up front is the speed: ten gigabits. BASE means baseband: one signal uses the cable's whole capacity, instead of splitting it into many channels the way cable TV does. And the letters after the dash name the medium."
- SHOW: «apart» the plate splits into three blocks "10G | BASE | -SR" with gaps; «speed» under block 1 "speed: 10 Gbps";
  «baseband» under block 2 "baseband"; «capacity» a small picture under it: one wide lane "one signal"; «channels» beside
  it, the same lane split into five thin lanes "broadband (cable TV)"; «medium» under block 3 "medium".
- Phone: the three blocks stack under the plate at y 240 / 330 / 420, each label to its right.

b2 SAY: "T means twisted pair, as in 1000BASE-T. On fiber, the first letter after the dash is the reach. S is short: a few hundred meters. L is long: ten kilometers. E is extended: forty kilometers. And short and long even use different kinds of fiber; you'll see why in a few minutes."
- Phone: on the first cue the three blocks shrink back into the plate (y 130–200) with their labels in one line under it
  (y 228); the T row at y 280, the "on fiber:" tag at y 330, the ruler at y 470 with marker labels alternately above and
  below it.
- SHOW: «T» a row "T = twisted pair"; «1000BASE-T→eg1» its example "1000BASE-T"; «fiber» a tag "on fiber:"
  starts the next row; «reach» a reach ruler draws (desktop x 120–860, y 400,
  log-spaced, "not to scale"; phone x 40–500, y 470); «S» marker "S = short · a few 100 m"; «L» marker "L = long · 10
  km"; «E» marker "E = extended · 40 km"; «kinds» a small tag "S and L: different fiber (soon)" between the S and L
  markers; «minutes» the tag gets a small clock icon.

b3 SAY: "Two more details. A number at the end counts lanes, separate paths whose speeds add up, so SR4 uses four fibers each way. And a C means twinax copper, which you'll meet later today. Now let's read a few together. 1000BASE-T: one gigabit on twisted pair. 10GBASE-T: ten gigabits on twisted pair, which means Cat 6a. 10GBASE-LR: ten gigabits, long reach, ten kilometers. And 10GBASE-ER: forty kilometers."
- SHOW: «details» the decode blocks pulse once; «lanes» the -SR block gains "4" with four thin lines inside it; «four» the lines light one by one; «C» a faint row
  "C = twinax copper (later)"; «together» the decode blocks fade, the ruler slides up to the top (desktop y 130; phone y 110) and
  a reading list fills the space under it (desktop x 60–900, rows y 220 + 58 n, last at 394; phone x 32–508, rows y 210
  + 70 n, last at 420, 20 units): «1000BASE-T» "1000BASE-T → 1 Gbps · twisted
  pair"; «10GBASE-T» "10GBASE-T → 10 Gbps · twisted pair"; «6a» it adds "· Cat 6a"; «10GBASE-LR» "10GBASE-LR → 10 Gbps
  · long · 10 km" with its marker on the ruler glowing; «10GBASE-ER» "10GBASE-ER → 40 km" and the E marker glows.

### 9 · budget — A hundred meters, and autonegotiation (`link-budget`, new; LinkPath)
Set from frame 1: the LinkPath from categories b4 (no story labels), desktop y 220, phone vertical.

b0 SAY: "Every twisted-pair standard stops at a hundred meters, and that hundred covers the whole path from the switch to the device. The cabling standards split it: up to ninety meters of solid cable in the walls, called the permanent link, plus up to ten meters of patch cords, for both ends together."
- SHOW: «hundred» a bracket over the whole path "100 m" (desktop band y 260–292; phone left bracket); «whole» the path
  glows end to end; «ninety» a bracket over the wall segment "≤ 90 m"; «permanent» the segment's label "permanent link";
  «ten» brackets over both cords "≤ 10 m in total"; «together» a "+" joins the two cord brackets.

b1 SAY: "So a desk that's ninety-five meters of wall cable away is out of budget before you add a single patch cord. The fix is a closet closer to the desk, or fiber."
- SHOW: «ninety-five» the wall segment stretches and its bracket reads "95 m"; «budget» a red ✕ "over budget" on it (a
  fault in the design); «closet» an option tag "closet closer to the desk" with a small switch icon midway; «fiber» a
  second option tag "fiber".

b2 SAY: "Now, speed and duplex. Full duplex means a link sends and receives at the same time; half duplex means it takes turns. When you plug in a cable, the two ports advertise what they can do, and pick the best that both support. That's autonegotiation. It's why a gigabit switch port and an old hundred-megabit printer settle on a hundred, full duplex, with nobody configuring anything."
- SHOW: «duplex» the LinkPath slides up and fades; two ports face each other: a switch port (desktop (200, 300); phone
  (130, 300)) and a printer (desktop (760, 300); phone (410, 300)); «Full» a two-way arrow between them "full duplex:
  both ways at once"; «half» the arrow alternates "half: take turns"; «advertise» each port sends a card upward
  (switch "I can: 10 / 100 / 1000 · full, half"; printer "I can: 10 / 100 · full, half"; desktop cards y 120–180, phone
  y 120–200 stacked); «best» the common best "100 · full" rises between them ✓; «autonegotiation» its label; «printer»
  the printer's label; «nobody» tag "no configuration".

b3 SAY: "Here's the trap. If someone hard-sets one end, say the switch port, to a hundred full duplex, and leaves the other end on automatic, the hard-set port stops advertising. The automatic side can still sense the speed, but it has no duplex information, so it assumes half. One side talks while the other is still sending: slow transfers and errors. That's a duplex mismatch."
- SHOW: «trap» an amber "trap" tag; «hard-sets» a lock icon on the switch port; «switch» its card becomes "set by hand:
  100 / full"; «automatic» the printer's card "auto"; «stops» the switch's card fades with a neutral ✕ ("not advertising");
  «speed» the printer's card "speed: 100 ✓ (sensed)"; «half→assume» its "duplex: half?" (amber); «talks» frames from both
  sides meet in the middle with small red sparks (a fault); «errors» an error counter under the link ticks up in red;
  «mismatch» the label "duplex mismatch".

b4 SAY: "The rule: leave both ends automatic, or set both ends the same. In Lab sixteen, you'll read what each port negotiated, then set one end by hand and watch what changes."
- SHOW: «rule» a pill "Both auto, or both the same" over the link; «sixteen» a LabStrip "Lab 16 · read every port's
  speed" with items "what each port negotiated" and «hand» "one end set by hand".

### 10 · coax — Coax: F-type and BNC (`coax-line`, new; CableEnd, Plug)
Set from frame 1: an empty CableEnd outline (desktop (200, 260) r 100; phone (150, 220) r 80) and three empty icon slots
to its right.

b0 SAY: "Next, coaxial cable, or coax. It was Ethernet's first cable back in the eighties, and today it lives on in two places: cable TV and cable internet, and security cameras."
- SHOW: «coax» the outline fills as a coax cross-section (jacket only first); «eighties» a faint "1980s Ethernet" tag
  under it; «TV» a TV icon in slot 1; «internet» a modem icon in slot 2; «cameras» a camera icon in slot 3.

b1 SAY: "Here's how it's built. One copper conductor runs down the center. Around it, plastic insulation, then a metal shield of foil and braid, then the jacket. Every layer shares the same center line, which is what coaxial means, so the shield wraps the signal completely and keeps noise out."
- SHOW: the icons slide aside; the cross-section grows (desktop (300, 280) r 140; phone (270, 300) r 120) and its
  layers ring in with leader labels: «conductor» the centre "conductor"; «insulation» "insulation"; «shield» "foil
  shield"; «braid» the dotted braid ring "braid"; «jacket» "jacket"; «center#2→axis» a dashed crosshair through every
  ring "one shared axis: co-axial"; «completely» the shield rings glow all round; «noise» noise strokes bounce off.

b2 SAY: "Coax types have RG numbers. Two to know: RG-6, the thicker one, for cable TV, cable internet and satellite dishes, with an F-type connector. And RG-59, for short runs of older analog video, like security cameras, with a BNC connector."
- SHOW: two columns (desktop x 120–440 and 520–840; phone stacked top y 90–330 and bottom y 350–600): «RG-6» a thicker
  cross-section "RG-6"; «satellite» TV, modem and dish icons under it; «F-type» an F-type plug end view under it, label
  "F-type"; «RG-59» a thinner cross-section "RG-59"; «cameras→cam2» a camera icon; «BNC» a BNC plug end view, label "BNC".

b3 SAY: "Tell those two connectors apart by how they lock. The F-type screws on by hand, and the cable's own center wire is the pin. The BNC pushes on and locks with a quarter twist, like a bayonet. You'll also see BNC on test gear."
- SHOW: «lock» both plugs grow; «screws» the F-type's thread marks rotate as it moves onto a socket; «pin» its centre
  wire glows "the wire is the pin"; «pushes» the BNC slides onto its socket; «quarter» its collar turns 90° and clicks;
  «bayonet» tag "bayonet: push + twist"; «test» a small meter icon beside it "test gear".

b4 SAY: "Now Brightwater's backup line. Cable internet runs over the cable TV network, following a standard called DOCSIS. The RG-6 coax screws into a cable modem with an F-type connector, and the modem hands you ordinary Ethernet on an RJ45 port. Neighbors share the street's capacity, so speeds can dip at busy times."
- SHOW: «backup» Whiteboard card 3 shrinks into the top-left corner; a chain draws left to right (desktop y 300: street
  coax x 60–330, cable modem at (420, 300), Ethernet x 470–700, R1 at (760, 300); phone vertical x 150: street y
  100–260, modem (150, 320), Ethernet 360–480, R1 (150, 540), labels right x 220–516); «DOCSIS» a "DOCSIS" tag on the
  street coax; «modem» the modem box; «F-type→f4» the coax end screws into the modem (F-type icon); «RJ45» an Ethernet
  cable with RJ45 plugs runs to R1, tag "RJ45"; «Neighbors» two house icons tap the same street coax; «dip» a speed gauge
  dips and recovers.
- Phone: card 3 sits top-right (x 396–516, y 30–100); the chain's labels start at y 130.

b5 SAY: "Dana's other option was DSL from the phone company, over the old phone wire with an RJ11 cord: cheap, but slow this far from the phone exchange. She picks cable: a different company, and different cables in the street, so one digger can't cut both lines. You'll wire exactly this chain in Lab fifteen: R1, the cable modem, and coax to the cable company."
- SHOW: «DSL» a dashed alternative path from a phone pole to a DSL modem (desktop below the chain at y 420; phone to the
  left of it); «RJ11» its cord's tag "RJ11"; «slow» a "slow here" tag on it; «picks» the DSL path fades, the cable path gets a ✓;
  «different#2→street» the street splits into two routes: "main line: fiber (provider 1)" and "backup: coax (cable
  company)";
  «digger» a digger icon on the fiber route cuts it (red ✕: the fault from the whiteboard), the coax route stays ✓;
  «fifteen» a LabStrip "Lab 15 · the coax backup line" with items «modem→labmodem» "R1 → cable modem" and «company#3→labco» "coax →
  the cable company".
- Phone: on the beat's first cue the chain's labels fade; the DSL alternative draws as a dashed second column at x 380
  (phone pole y 130, DSL modem y 320, joining R1 at y 540) with its tags right of it (x 410–516); on the street split the
  fiber route is a line at x 80 beside the coax at x 150 (labels at y 110 above each); the LabStrip at y 590–640.

### 11 · fiber-light — Light in glass (`fiber-core`, new; FiberRun, CableEnd)
Set from frame 1: a thin glass strand across the frame (desktop y 230, x 60–900; phone y 200, x 30–510).

b0 SAY: "Now glass. Fiber optic cable carries data as flashes of light through a strand of glass about as thin as a human hair. Light picks up no electrical noise, gives off no signal anyone nearby could pick up, and fades far more slowly than electricity on copper. That's why fiber runs between buildings, between cities, and under oceans."
- SHOW: «glass» the strand brightens; «flashes» light pulses travel along it; «hair» a small tag "≈ a hair"; «noise»
  noise strokes hit it and fall away (✓ "no EMI"); «gives» a dashed eavesdropper ear beside it gets a neutral ✕ ("no
  leaks"); «slowly» a fade bar pair under it: copper fades fast, fiber barely; «buildings» three icons in one lane (desktop
  y 440 / phone y 560): two buildings, «cities» a city skyline, «oceans» a wave.

b1 SAY: "How does the light stay inside? Each strand has a core, where the light travels, wrapped in cladding, a layer of glass made to bend light slightly differently. When light hits the boundary at a shallow angle, it bounces back in instead of escaping. That's called total internal reflection, and it keeps the light inside around gentle bends, for kilometers."
- SHOW: «inside» the strand zooms into a FiberRun (desktop y 260, x 80–880; phone y 250); «core» the core band labelled
  "core"; «cladding» the band around it "cladding"; «boundary» the core/cladding boundary glows; «bounces» a ray hits it
  at a shallow angle and reflects; «reflection» label "total internal reflection"; «bends» the run curves gently and the
  ray follows the curve.

b2 SAY: "Two units, and then you're ready. Core widths are measured in microns, thousandths of a millimeter. A human hair is about seventy. And light's color is its wavelength, measured in nanometers. Fiber uses eight fifty, thirteen ten and fifteen fifty nanometers, all infrared, so you can't see them. Which brings one safety rule: never look into the end of a fiber or an optic. Invisible light can still damage your eye."
- SHOW: «units» the run slides up (desktop y 120; phone y 110); «microns» a tag "1 micron (µm) = 1/1000 mm"; «seventy» a
  to-scale trio of end views (desktop (200–520, 330); phone (100–440, 330)): a 70 µm hair, a 125 µm fiber cladding with
  a 9 µm core, and a 50 µm core; «wavelength» a wave with a λ bracket (desktop x 600–900, y 300); «nanometers» "nm";
  «eight→w850» a wavelength strip "850"; «ten» "1310"; «fifteen» "1550" (all nm); «infrared» the strip's band "infrared
  · invisible"; «never» an amber warning: an eye with a slash; «damage» it pulses once.
- Phone: wave and strip below the trio, y 450–560; the warning at y 600–640.

### 12 · fiber-modes — Single-mode vs multimode (`fiber-modes`, new; FiberRun ×2)
Set from frame 1: two empty end-view outlines side by side (desktop (300, 220) and (660, 220), r 90; phone (150, 200)
and (390, 200), r 80), each with its 125 µm cladding drawn.

b0 SAY: "There are two kinds of fiber, and the whole difference is the width of the core. Single-mode fiber has a tiny core, about nine microns. Multimode has a wide one, fifty or sixty-two and a half microns. Both have the same hundred twenty-five micron cladding."
- SHOW: «two» both outlines brighten; «Single-mode» the left gets its label "single-mode"; «nine» its core draws to scale
  "9 / 125 µm"; «Multimode» the right gets "multimode"; «fifty» its core "50 / 125"; «half» a second label "or 62.5 / 125";
  «cladding» a "125 µm" bracket across both claddings.

b1 SAY: "In the tiny core, light can take only one path, straight down the middle. In the wide core, light takes many paths: some rays go straight, others zigzag off the walls. Each path is called a mode, which is where the names come from: single mode, multi mode."
- SHOW: «tiny» the end views shrink into labels and two FiberRuns draw stacked (single-mode desktop y 170 / phone y 170;
  multimode y 330); «one» one straight ray runs the single-mode core; «many» three rays start in the multimode core;
  «zigzag» the steep rays bounce off the walls; «mode» each multimode ray gets a small number tag 1, 2, 3; «names» the two
  run labels glow "single-mode" / "multimode".

b2 SAY: "And that's what limits multimode. The zigzag rays travel farther, so they arrive later than the straight ones. Each flash of light gets smeared out over time. At high speeds, the flashes blur into each other, and the receiver can't tell them apart. That's called modal dispersion. Single-mode has only one path, so its flashes stay sharp for kilometers."
- SHOW: «limits» pulses enter both runs; «later» at the multimode receiver strip the three rays' dots arrive one after
  another; «smeared» the received pulse widens; «blur» two neighbouring pulses overlap, the overlap red (a fault);
  «apart» bits "1 0 1" above the strip turn into "?"; «dispersion» label "modal dispersion"; «sharp» the single-mode
  receiver shows crisp pulses ✓.

b3 SAY: "Picture runners in a long hallway. In a wide hallway, some run straight down the middle, others weave from wall to wall, so a group that starts together arrives spread out. In a hallway one person wide, everyone runs the same line and arrives together. Where it breaks: light doesn't get tired. The spread comes only from the different path lengths."
- SHOW: (the analogy is drawn ON the two runs) «hallway» the runs' cores take on floor tiles: the multimode core becomes
  a wide hallway, the single-mode core a narrow one; «straight» a runner figure runs the middle of the wide hallway;
  «weave» two runners weave wall to wall; «spread» at the finish line they arrive spread out; «together#2→together» in the narrow
  hallway three runners arrive together ✓; «breaks» a tag "where it breaks"; «tired» a "no tiring" tag; «lengths» path
  brackets show the weaving path is longer.

b4 SAY: "Now the trade-off. Single-mode uses lasers at thirteen ten or fifteen fifty nanometers, and reaches ten kilometers and far beyond. The cable itself is cheap; the optics at each end cost more. Multimode uses cheaper lasers at eight fifty, and reaches hundreds of meters: inside a building or a data center."
- SHOW: «trade-off» the runs shrink to two column headers "Single-mode" | "Multimode" (desktop x 260 / 680, y 230; phone
  x 150 / 390, y 220) and rows type under them (desktop pitch 46 from y 280; phone 44): «lasers» "lasers · 1310 / 1550
  nm"; «beyond» "10 km and beyond"; «cheap» "cable: cheap"; «optics» "optics: cost more"; «cheaper» right column "cheaper
  lasers · 850 nm"; «hundreds» "hundreds of m"; «building» "inside buildings, data centers".

b5 SAY: "And remember the letters from the 802.3 names? Here's why short and long use different fiber. S optics run on multimode. L and E optics run on single-mode."
- SHOW: «letters» the reach ruler from names returns small at the bottom (desktop y 480; phone y 620); «S» an arrow "S →
  multimode" to the right column; «L» an arrow "L, E → single-mode" to the left column.

b6 SAY: "One more way to tell them apart in a closet: the jacket. Single-mode, graded OS1 and OS2, is usually yellow. Multimode, graded OM1 to OM5, is orange on the old grades, aqua on OM3 and OM4, the common ones for ten gigabits, and lime on OM5. Old orange fiber is a classic reason a ten-gig upgrade fails: on OM1, 10GBASE-SR reaches only about thirty-three meters."
- SHOW: «tell→tell6» the columns' rows fade out; «closet» a swatch band outlines under the columns; «jacket» jacket swatches appear (real-world colours with their names printed): «OS1» "OS1 /
  OS2" grade tag under single-mode; «yellow» swatch "yellow"; «OM1» "OM1–OM5" tag under multimode; «orange» swatch
  "orange · OM1, OM2"; «aqua» swatch "aqua · OM3, OM4"; «lime» swatch "lime · OM5"; «fails» an amber "upgrade trap"
  tag on the orange swatch; «thirty-three» "10GBASE-SR on OM1 ≈ 33 m".
- Desktop: on the beat's first cue the rows and the reach ruler fade to 0, leaving the two column headers; the swatch band
  is y 290–480: under single-mode the grade tag (y 300) and one swatch (y 330–366, its name right of it); under multimode
  the grade tag (y 300) and three swatches at y 330 / 380 / 430; the "≈ 33 m" note at (680, 500), right of the orange
  swatch's amber tag.
- Phone: the rows fade to 0; the grade tags at y 400, swatches y 420–600 in two columns, the note at y 632; text 19.

b7 SAY: "And the one rule you must never break: the fiber and the optics must match. A multimode optic on single-mode fiber, or the other way round, either won't link, or won't be reliable."
- SHOW: «rule» a pill "Fiber and optics must match" (desktop y 120; phone y 110); «multimode→mmoptic» a multimode optic
  plugs into a yellow-labelled fiber: red ✕ (a fault); «round» a single-mode optic into an aqua-labelled fiber: red ✕;
  «reliable» both ✕ settle under the pill.

b8 PIN exam SAY: "On the exam: single-mode has a narrow core, one path, lasers, and kilometers of reach. Multimode has a wide core, many paths, and hundreds of meters. S optics are multimode; L and E are single-mode."

### 13 · annex — Which fiber for the annex? (`annex-fiber`, new; AnnexMap)
Set from frame 1: the AnnexMap's buildings and lot (no conduit, no labels); Whiteboard card 2 in the top-left corner
(desktop x 40–220, y 40–100 at 0.6×; phone top-right x 330–516, y 40–100).

b0 SAY: "Back to Dana's whiteboard: the kennel annex, two hundred fifty meters across the parking lot. Twisted pair is out, because it stops at a hundred. So it's fiber, running underground through a conduit."
- SHOW: «whiteboard» card 2 pulses; «fifty» the ruler lane draws "250 m"; «hundred#2→h100» a twisted-pair icon runs from
  the clinic and stops at the ruler's "100 m" tick, with a neutral ✕ "twisted pair: 100 m"; «fiber» the conduit draws under
  the lot; «conduit» its tag "conduit".

b1 SAY: "Now a puzzle. At two hundred fifty meters, multimode would work fine at one or ten gigabits, and its optics are cheaper today. Yet Dana pulls single-mode. Why? Think about that conduit."
- SHOW: «puzzle» a "?" pill in the cable lane; «multimode» a tag "multimode: fine at 1 / 10 Gbps ✓" over the lot;
  «cheaper» a "$ optics" tag; «single-mode» the conduit fills with a fiber line, cable-lane label "single-mode fiber";
  «Why» the "?" pulses; «conduit→think» the conduit glows.
- (Spoken guess G1; answered in the next beat.)

b2 SAY: "Digging that conduit across a parking lot is the expensive part, and nobody wants to dig it twice. A future forty or hundred gigabit link would be past multimode's reach at that distance, while single-mode cable costs about the same, and will carry whatever speed the optics at each end support, for decades. If you thought about the next upgrade, not just today's, that's exactly how a network planner thinks."
- SHOW: «Digging» a digger icon on the lot; «expensive» it gets "$$$"; «twice» a "×2" tag struck through; «forty» the
  multimode tag changes to "multimode at 40 / 100 Gbps:"; «reach» it completes "too short at 250 m" with a neutral ✕; «same» a tag "cable: about the same cost";
  «decades» an arrow over each building "upgrade the optics, keep the cable"; «upgrade» the arrows glow; «planner» a ✓
  burst on the cable label.

b3 SAY: "And a bonus outside: fiber with no metal in it can't carry a lightning surge from one building to the other, the way a copper cable could. In Lab fourteen, you'll build this link in Packet Tracer and write the real parts list for the contractor."
- SHOW: «bonus» the tags fade; «metal» a tag "no metal"; «lightning» a lightning bolt strikes near the annex; «copper» a dashed copper line (a
  ghost) carries the surge to the clinic in red, while the fiber line stays ✓; «fourteen» a LabStrip "Lab 14 ·
  fiber to the annex" with items «build» "build the link" and «list» "write the parts list" (desktop y 462–516).
- Phone: on the beat's first cue the whole map shrinks to 0.8× toward the top (y 64–512, labels keep their 19 units) and the LabStrip
  sits at y 590–640.

### 14 · connectors — SC, LC, ST, MPO (`fiber-plugs`, new; Plug, AnnexMap)
Set from frame 1: two fiber ends approaching from left and right on one line (desktop y 250; phone y 230).

b0 SAY: "We're about halfway through today's class, and every cable is behind you. Now, joining two strands of glass so light passes between them is precise work. Each connector holds the fiber in a precise sleeve, usually ceramic, called a ferrule. Two ferrules meet end to end inside a coupler, so the cores line up."
- SHOW: «halfway» a small "halfway ✓" pill (desktop top-right (900, 46) right-anchored; phone (506, 46)); «behind» it
  settles; «joining» the two ends move closer; «light» light dots try to cross the gap and scatter; «work» a tag "precise
  work"; «ceramic» a sleeve outline forms around each end; «ferrule» each sleeve becomes a ferrule cylinder, label "ferrule";
  «coupler» a coupler sleeve closes around both; «line» the cores align and light passes through ✓.

b1 SAY: "Four connectors are on the exam, and you tell them apart by shape and latch. SC is square: push it in and it clicks, pull to release. LC is small, about half the size of SC, with a latch like an RJ45, and it usually comes in pairs. It's the modern standard, the one you'll find on most switch modules. ST is round, and it locks with a push and a quarter twist, like the BNC. And MPO is wide, holding twelve or twenty-four fibers in one connector, for forty and hundred gigabit links."
- SHOW: «Four» the coupler shrinks away; four plug slots in a row (desktop centres x 150 / 370 / 590 / 810, y 200, plug scale 2;
  labels y 300; phone 2 × 2: (140, 170), (400, 170), (140, 400), (400, 400), labels 70 below each): «SC» the SC plug + "SC";
  «clicks» it slides and flashes; «LC» the LC + "LC"; «half» a size bracket "½ of SC"; «latch#2→latch» its latch tab presses;
  «pairs» a second LC clips beside it; «modules» a tiny module outline under it "on switch modules"; «ST» the ST + "ST";
  «twist» its collar turns 90°; «BNC» a small tag "like BNC"; «MPO» the MPO + "MPO" with one row of 12 dots;
  «twenty-four» a second row of 12; «forty» tag "40 / 100 Gbps".

b2 SAY: "Memory tricks people use: SC, stick and click. ST, stick and twist. LC, little connector. Their official names are subscriber connector, straight tip and local connector, and MPO stands for multi-fiber push on."
- SHOW: under each plug (desktop y 330; phone the second line under each label): «click→m1» "stick and click"; «twist→m2»
  "stick and twist"; «little» "little connector"; then the official names type in a second line (19): «subscriber» under
  SC, «straight» under ST, «local» under LC, «multi-fiber» under MPO "multi-fiber push on".

b3 SAY: "Most fiber links use two strands: one to send, and one to receive. So the transmit fiber at one end must arrive at the receive port at the other. Getting that right is called polarity, and the standard way is A-to-B: the fiber that leaves position A arrives at position B. Reverse one pair in a patch panel, and the link stays dark, with no error at all."
- SHOW: «strands» the plugs fade; two optics face each other (desktop x 160 and 800, y 260; phone x 90 and 450, y 260),
  each with two ports; «send» the left optic's "TX" port; «receive» its "RX" port; «transmit» a fiber from left TX
  starts to draw; «arrive» it reaches the right RX ✓, and right TX draws to left RX; «polarity» label "polarity"; «A-to-B» "A" / "B" position tags at each
  end; «Reverse» a patch panel between them crosses the pair: TX meets TX (red ✕, a fault); «dark» both link lights go
  dark; «error» a tag "no error message".

b4 SAY: "That's exactly what happens at the annex. The single-mode cable ends on an LC patch panel in the clinic's closet, a short LC patch cord runs to the switch, and the link stays dark. The tech swaps the two LC connectors at the panel, transmit meets receive, and the link comes up."
- SHOW: «annex» the AnnexMap returns with the conduit's fiber and the clinic closet enlarged (a composed close-up of
  the closet, not a camera move: desktop closet x 120–520, y 120–420; phone x 24–516, y 110–420; the rest of the map
  dims to 30%); «panel» the LC patch panel; «cord» a patch cord to the closet switch; «dark→dark4» the switch's link
  light dark (red); «swaps» the two LC plugs at the panel swap places; «comes» the light turns on ✓ (chime on `comes`);
  the panel tag "LC" is added to the AnnexMap.

b5 SAY: "Two more habits. The tip of each ferrule is polished either almost flat, called UPC, blue on single-mode, or at an eight-degree angle, called APC, which is always green. They don't mate, so check the colors before you plug in. And keep everything clean: one speck of dust on a nine-micron core blocks much of the light. Dirty connectors are the most common fiber problem there is."
- SHOW: «habits» the closet close-up fades; two ferrule tips side by side (side views): «UPC» a flat tip + swatch "blue ·
  UPC"; «eight-degree» an angled tip with an "8°" angle mark; «APC» its swatch "green · APC"; «mate» the two tips meet with a
  wedge-shaped gap, red ✕ (a fault); «colors» both swatch names glow; «clean» a dust cap snaps onto a tip; «speck» a dust
  speck lands on a 9 µm core end view and dims its light; «Dirty» a tag "#1 fiber problem".

### 15 · optics — Transceivers: SFP and QSFP (`optic-slots`, new; Optic, SwitchFace)
Set from frame 1: SwitchFace (desktop x 120–840, y 120–200; phone x 24–516, y 110–180) with its copper ports lit and
its cages empty.

b0 SAY: "Now the parts that plug into the switch. A switch port that takes fiber doesn't have the laser built in. It has an empty slot, and you plug in a transceiver, often called an optic or a module. It converts the switch's electrical signals to light, and back."
- SHOW: «switch» the faceplate brightens; «laser» a tag "no laser inside" on the cages; «slot» one cage highlights;
  «transceiver» an Optic slides up into it (label tag "transceiver"); «optic» the tag adds "· optic · module";
  «electrical» a square-wave chip enters the optic from the switch side; «light» light flashes leave its front port;
  «back» flashes return and become a square wave.

b1 SAY: "The same slot can take a short-reach multimode optic today, and a long-reach single-mode one tomorrow, so one switch works for every distance. And optics are hot-swappable: you can pull one and insert another while the switch keeps running. In Lab fourteen, you'll fit Packet Tracer's version, a fiber module, into a switch yourself."
- SHOW: «short-reach» the optic's tag "10GBASE-SR · multimode"; «long-reach» it slides out and an LR optic slides in,
  tag "10GBASE-LR · single-mode"; «distance» a small ruler tag "every distance"; «hot-swappable» a "hot-swap" tag; «running»
  the switch's port lights keep blinking ✓; «fourteen» a LabStrip "Lab 14 · fit a fiber module"; «module» its item
  "Packet Tracer's stand-in for an optic".

b2 SAY: "Optics come in standard shapes called form factors, so modules from different makers fit the same slot. The exam names two families. SFP, small form-factor pluggable, about the size of an RJ45 jack, is one gigabit. SFP+ is ten gigabits, and SFP28 is twenty-five, in the same size slot."
- SHOW: «Optics→ff0» the cages glow; «form» a family table starts below the faceplate (desktop x 120–520, y 260–470; phone x 24–516, y 220–400) with
  headers "Form factor · Speed"; «makers» two modules with different makers' logos both fit one cage; «families» two empty family tabs over the table
  (the first gets "SFP" on the next cue; the second gets "QSFP" in b3); «SFP» an SFP module + row "SFP · 1 Gbps"; «RJ45» an RJ45 jack outline beside it for
  size; «SFP#2→sfpplus» row "SFP+ · 10 Gbps"; «SFP28» row "SFP28 · 25 Gbps"; «same#2→same» the three modules line up,
  identical outlines.

b3 SAY: "The second family is QSFP, and the Q means quad: four lanes in one wider module. QSFP+ is four times ten, forty gigabits. QSFP28 is four times twenty-five, a hundred gigabits. Four lanes also means one forty-gig port can be split with a breakout cable into four separate ten-gig links."
- SHOW: «QSFP» the second family tab fills "QSFP"; a wider QSFP module (desktop at (680, 360); phone (270, 470)) + row
  "QSFP"; «quad» four lane stripes
  light inside it; «lanes» tag "4 lanes"; «QSFP#2→qplus» row "QSFP+ · 40 Gbps (4 × 10)"; «QSFP28» row "QSFP28 ·
  100 Gbps (4 × 25)"; «hundred» its "4 × 25" pulses; «forty-gig» the QSFP+ row glows; «breakout» a breakout cable leaves the QSFP and fans into four SFP+ ends; «separate» four small server icons
  light at its ends.
- Phone: the table's rows compress to one line each (19) at y 220–400; the QSFP and breakout draw at y 430–640.

b4 SAY: "Optics are also built for one protocol. Most are Ethernet. But storage networks, the SANs from chapter one point two, often run Fibre Channel: a separate network with its own switches and adapters. A Fibre Channel optic can look identical to an Ethernet one and fit the same slot, but it won't work in an Ethernet switch. Read the label."
- SHOW: «protocol» the table fades; an optic's label tag gains "Protocol: Ethernet"; «SANs» a storage array icon "SAN
  (1.2)" at the right; «Fibre» an FC switch icon beside it "Fibre Channel"; «adapters» it adds "its own switches and adapters"; «identical» a
  second optic slides in beside the first with the SAME outline, tag "Fibre Channel"; «fit» it slides into the Ethernet
  switch's cage; «work» the cage's light stays dark, red ✕ (a fault); «label» a magnifier over its tag.

b5 SAY: "So for a link to come up, both ends must match: the same protocol, the same speed, and the same wavelength and fiber type. And the switch has to accept the module, because some vendors only accept their own coded optics. Check before you buy."
- SHOW: «match» two optics face each other (desktop x 200 / 760, y 330; phone x 110 / 430, y 300) with a checklist
  between them (desktop x 330–630, y 260–440; phone x 34–506, y 380–600): «protocol→sameproto» "same protocol ✓"; «speed» "same
  speed ✓"; «wavelength» "same wavelength + fiber type ✓"; «accept» "the switch accepts it ✓"; «coded» a small tag
  "coded optics"; «buy» the four ticks pulse together.

b6 SAY: "Dana's ordering optics for the annex now. Both switches have SFP+ slots, and the cable is single-mode. The supplier has a box of 10GBASE-SR optics on sale. Will the link come up?"
- SHOW: «annex» the AnnexMap returns (desktop at 0.7× in the upper half, y 40–300; phone 0.7×, y 40–380); «slots» both
  switches show an "SFP+" cage; «single-mode» the conduit label "single-mode fiber" glows; «sale» a box "10GBASE-SR ·
  SALE" drops beside the map (desktop (760, 420); phone (270, 470)); «come» a "?" pill on the link.
- (Spoken guess G2; answered in the next beat.)

b7 SAY: "No. SR means short reach, and short-reach optics are multimode, at eight fifty nanometers. On single-mode cable, they won't link reliably. Dana orders two 10GBASE-LR optics instead: long reach, thirteen ten nanometers, single-mode, Ethernet, with LC connectors, coded for the switch brand. If you went straight to the letters in the name, that's the fastest way to answer this on the exam."
- SHOW: «No» a neutral ✕ on the sale box (a wrong choice, not a network fault); «multimode» its tag "multimode · 850 nm";
  «reliably» the "?" becomes a red link-down mark on the map; «10GBASE-LR» an LR optic appears in each switch on the map,
  and the building lane tag "10GBASE-LR SFP+" types in both buildings; «thirteen» the tag adds "1310 nm"; «Ethernet» a
  small "Ethernet" tag; «LC» LC plugs on both optics; «brand» a "coded" tag; the link mark turns ✓; «letters» the "SR" /
  "LR" letters glow, ✓ burst.

b8 PIN exam SAY: "On the exam: the Q in QSFP means quad, four lanes. QSFP+ is forty gigabits, QSFP28 is a hundred. And both ends must match: protocol, speed, wavelength and fiber type."

### 16 · dac — DAC and twinax (`dac-rack`, new; Optic, CableEnd)
Set from frame 1: a rack (desktop x 340–620, y 60–470; phone x 150–390, y 60–460) with a switch at its top and an empty
slot below it.

b0 SAY: "Now the opposite problem. In a server rack, the switch and a new storage server are one meter apart, and both have SFP+ slots. Buying two optics and a fiber cable for one meter is expensive and wasteful."
- SHOW: «rack» the rack brightens; «storage» a storage server slides into the slot below the switch; «meter» a "1 m"
  bracket between them; «slots» both show an SFP+ cage; «optics» two optics and a fiber patch cord appear beside the rack
  with price tags; «wasteful» an amber "overkill" tag.

b1 SAY: "The cheaper answer is a direct attach copper cable, a DAC: a short copper cable with an SFP-style module permanently attached at each end. It plugs straight into both slots like a pair of optics, but there are no lasers at all."
- SHOW: «cheaper» the optics fade; «DAC» a DAC cable appears (two module ends + a cable); «permanently» the joints
  glow "built in"; «plugs» its ends slide into both cages; «lasers» a tag "no lasers" ✓.

b2 SAY: "The copper inside is twinax, short for twinaxial: like coax, but with two inner conductors side by side in one shared shield. They carry the signal as a pair, the same noise-cancelling trick as twisted pair, which is how twinax manages ten, twenty-five, even a hundred gigabits over a few meters."
- SHOW: «twinax» a CableEnd 'twinax' pops out of the cable (desktop (800, 200) r 80; phone (440, 220) r 70) labelled
  "twinax"; «coax» the coax end from the coax scene appears beside it, labelled "coax" (desktop (800, 400); phone (440,
  400)); «two» twinax's two conductors glow; «shield» its shared shield ring glows; «pair» the two conductors pulse as a pair; «noise-cancelling» a mini difference
  trace (the twist scene's lane 3) beside it ✓; «hundred» a tag "10 / 25 / 100 Gbps · a few meters".

b3 SAY: "Here's the look-alike the exam loves. Coax has one center conductor. Twinax has two."
- SHOW: «look-alike» an amber "look-alike" tag between the two end views; «one» coax's centre conductor glows with "1";
  «two→two3» twinax's conductors glow with "2".

b4 SAY: "The trade-off: a passive DAC reaches about five to seven meters. It's the cheapest option, uses almost no power, and adds almost no delay. But its length is fixed, and if it fails, you replace the whole cable. For a run a little too long for a DAC, there's the fiber version of the same idea: an active optical cable, or AOC, which is fiber with the optics built in at both ends."
- SHOW: the end views fade; a comparison grid (desktop x 640–920, rows y 120 + 44 n; phone below the rack x 34–506, y
  470–640, two columns): «five» "reach: 5–7 m"; «cheapest» "cost: lowest"; «power» "power: very low"; «delay» "delay:
  very low"; «fixed» "length: fixed"; «whole» "fails → replace the cable"; «long» the DAC's reach
  bracket stretches and stops "too long?"; «fiber» a fiber line appears beside it; «AOC» an AOC (two module ends + a fiber line)
  appears beside the DAC, tag "AOC: fiber, longer".

b5 SAY: "And the breakout trick works here too: a QSFP to four SFP+ DAC splits one forty-gig port into four ten-gig server links. Meanwhile, the annex, two hundred fifty meters away, still needs optics and single-mode fiber. A DAC can't go that far."
- SHOW: «breakout» a breakout DAC appears; «QSFP» its QSFP end plugs into the switch; «forty-gig» the port's tag "40
  Gbps"; «server→srv5» its four SFP+ ends plug into four servers in the rack, which light; «annex» a mini AnnexMap
  (desktop (780, 420) 0.35×; phone (270, 600) 0.3×); «fifty» its "250 m" tag; «single-mode» its fiber glows; «far» a DAC
  icon stretched toward it stops short with a neutral ✕.

### 17 · plenum — Plenum cable (`plenum-air`, new; Section, AnnexMap)
Set from frame 1: the Section's floor 1 only (the annex's kennel office: a desk with KennelPC, the drop ceiling and the
space above it), desktop y 200–470 at full width x 60–900; phone y 200–600.

b0 SAY: "Back to the annex, and one more line on the contractor's quote: the desk cable for the kennel office. Cat 6, rated CM, the cheaper kind. Dana asks one question: where does it run? Above the drop ceiling."
- SHOW: «annex» the office brightens; «quote» a quote card (desktop x 40–360, y 40–170; phone x 24–516, y 40–150) with
  line 1 "Fiber: single-mode ✓"; «desk» line 2 "Desk run:"; «CM» line 2 completes "Desk run: Cat 6 · CM"; «cheaper» a
  "$" tag; «run» a "?" on line 2; «ceiling» the cable route draws from the desk up into the space above the ceiling
  tiles.

b1 SAY: "In many buildings, the space above a drop ceiling, or under a raised floor, is part of the air conditioning. Return air flows through it on its way back to the air handler. That space is called a plenum, and whatever burns in a plenum sends its smoke straight through the building's air."
- SHOW: «buildings» floor 2 and the air handler draw (the Section complete); «floor» a raised-floor variant is NOT
  drawn: a small tag "(or under a raised floor)"; «Return» return-air arrows flow through the space above the ceiling;
  «handler» the air handler box glows; «plenum» the space's label "plenum (return air)"; «burns» a small flame on a
  cable in the plenum (red: a fire); «smoke» grey smoke puffs ride the arrows to the air handler and out of vents into
  the rooms.

b2 SAY: "Ordinary cable has a PVC jacket, a cheap plastic that gives off thick, toxic smoke when it burns. So fire codes, in the U.S. the National Electrical Code, require plenum-rated cable in plenum spaces. Its jacket resists burning, stops burning on its own, and makes far less smoke."
- SHOW: «PVC» the burning cable's jacket tag "PVC jacket"; «toxic» the smoke thickens; «codes» a code-book icon "fire
  code (U.S.: NEC)"; «plenum-rated» the cable's jacket print changes to "… CAT 6 · CMP …"; «resists» the flame shrinks;
  «less» the smoke thins to a wisp ✓.

b3 SAY: "There are three ratings to know, and they're printed right on the jacket. CMP, plenum, is allowed in air-handling spaces, and anywhere else. CMR, riser, goes in vertical shafts between floors, where fire mustn't climb from floor to floor, but never in a plenum. And CM, general purpose, goes only inside walls and ordinary spaces."
- SHOW: «printed» a jacket-print strip types along the plenum cable "… CMP … CMP …"; «CMP» the plenum cable's tag "CMP ✓";
  «CMR» a cable rises in the riser shaft, tag "CMR"; «shafts» the shaft glows; «climb» a flame arrow pointing up the
  shaft stops at the floor slab; «never» a CMR cable placed in the plenum gets a red ✕ (a fault); «CM→cmwall» a cable
  inside the wall cavity, tag "CM".
- Phone: tags in the floors' right side x 300–516, one per floor.

b4 SAY: "The rule only goes one way: a higher rating can replace a lower one, never the reverse. Plenum cable can go anywhere; it just costs more, which is the only reason anyone buys the others. The same ratings exist for fiber, with their own markings, like OFNP for plenum-rated fiber."
- SHOW: «rule» a small ladder at the right (desktop x 760–920, y 260–460; phone the quote card's place y 40–150): "CMP >
  CMR > CM" with a down arrow "can replace ↓"; «reverse» an up arrow with a neutral ✕; «anywhere» "CMP" tags appear in
  all three places (plenum, shaft, wall); «costs» a "$$" tag on CMP; «others» the CMR and CM tags dim; «fiber» a fiber line
  draws in the plenum; «OFNP» its print "… OFNP …".

b5 SAY: "So the quote changes. The desk run becomes plenum-rated Cat 6, CMP, and the annex fiber, which crosses the same ceiling, gets an OFNP jacket. It costs more, but it's the only legal choice for that space."
- SHOW: «quote→q5» the quote card returns; «changes» "CM" on line 2 strikes in amber and «CMP→cmp5» "CMP" types in
  its place; «fiber→fib5» line 1 adds "· OFNP"; «OFNP→ofnp5» the AnnexMap's ceiling tag "CMP · OFNP" and desk tag "Cat 6 · CMP" (a mini map,
  desktop (780, 110) 0.35×; phone hidden); «legal» ✓ (chime on `legal`).

b6 PIN exam SAY: "On the exam: plenum-rated cable, CMP, is required in air-handling spaces, and a higher rating can always replace a lower one."

### 18 · wifi-bands — Three Wi-Fi bands (`wifi-bands`, new)
Set from frame 1: an AP icon (desktop (230, 230); phone (270, 220)) and an empty frequency axis (desktop x 80–900, y
440; phone x 30–510, y 560).

b0 SAY: "Now the air. Wi-Fi is defined by the IEEE's 802.11 family, and the boxes that send it are wireless access points, usually just called APs. Wi-Fi uses three radio bands: two point four, five, and six gigahertz. That's the same idea as a cable's frequency: billions of changes per second."
- SHOW: «air» the AP starts radiating faint arcs; «802.11» a title "IEEE 802.11 · Wi-Fi" (desktop x 480–920, y 70;
  phone y 70); «APs» the AP's label "access point (AP)"; «three» three empty band blocks on the axis; «four» block 1
  "2.4 GHz"; «five» block 2 "5 GHz"; «six» block 3 "6 GHz" (with a "not to scale" tag); «billions» tag "GHz = billions
  of changes / s".

b1 SAY: "The trade-off is physics. Lower frequencies travel farther and pass through walls better. Higher frequencies carry more data, but fade faster. So two point four has the longest range, five is faster with more channels, and six is the fastest and cleanest, with the shortest range."
- SHOW: three range rings around the AP (desktop r 200 / 145 / 100; phone r 190 / 135 / 90), each tagged by its band:
  «farther» the 2.4 ring; «walls» a wall slab (desktop x 392–408, y 60–400; phone horizontal at y 380): the 2.4 ring crosses it and continues
  beyond at 60%, the 5 and 6 rings stop short of it; «data» a data-rate bar per band block grows (higher band, taller bar);
  «fade» the 5 and 6 rings shrink in; «longest» tag "2.4: longest range"; «channels» "5: faster, more channels";
  «cleanest» "6: fastest, cleanest, shortest range".

b2 SAY: "Each band is divided into channels. On two point four, neighboring channels overlap, so only channels one, six and eleven can be used side by side without interfering. And a wider channel is like a wider highway lane: it carries more at once, but fewer lanes fit in the band."
- SHOW: «divided» the rings fade; the 2.4 block expands across the axis area (desktop y 260–440; phone y 330–560) with
  eleven overlapping channel arches; «overlap» arches 1–5 highlight their overlap (amber); «eleven» arches 1, 6 and 11
  stay solid, the rest fade, labels "1 · 6 · 11"; «wider» the 2.4 arches shrink back and the 5 block expands
  with a row of lanes; one lane widens, then widens again; «fewer» the lane count drops "fewer lanes fit".

b3 SAY: "And two point four is crowded: microwave ovens and Bluetooth live there too. Six gigahertz is new and empty, but only Wi-Fi 6E and Wi-Fi 7 devices can use it."
- SHOW: «crowded» the 2.4 block shrinks back; «microwave» a microwave icon on it; «Bluetooth» a Bluetooth icon; «empty»
  the 6 block glows clean; «6E» a tag "Wi-Fi 6E / Wi-Fi 7 only" on it.

### 19 · wifi-std — The 802.11 standards (`wifi-table`, new)
Set from frame 1: an empty table "Standard · Name · Bands · Top speed".
- Desktop: x 40–920; header y 92; rows y 140 + 42 n (7 rows to y 392); columns x 60 (standard, mono 22), 250 (Wi-Fi
  name), 430 (bands), 690 (speed); a lane y 430–520 for tags and the LabStrip.
- Phone: header y 100 (19); rows y 140 + 58 n, two lines each: line 1 "802.11ac · Wi-Fi 5" (21 / 800, x 32); line 2
  "5 GHz only · ≈ 3.5 Gbps" (19, x 32); last row ends y 540; lane y 570–640.

b0 SAY: "Now the standards. Each one is 802.11 plus a letter, and since twenty eighteen the newer ones also have simple generation numbers, Wi-Fi 4, 5, 6 and 7, which is what you'll see on the box. Here's the ladder, oldest first."
- SHOW: «standards» the header draws; «letter» a tag "802.11 + letter(s)"; «generation» chips "Wi-Fi 4 · 5 · 6 · 7"
  appear in the Name column header; «box» a small product box "Wi-Fi 6" in the lane; «oldest» an arrow down the left
  edge "oldest first".

b1 SAY: "802.11b: two point four gigahertz only, eleven megabits. 802.11a: five gigahertz only, fifty-four megabits. 802.11g: two point four only, also fifty-four, bringing those speeds to two point four."
- SHOW: «802.11b» row "802.11b · — · 2.4 only"; «eleven» its "11 Mbps"; «802.11a» row "802.11a · — · 5 only"; «fifty-four»
  its "54 Mbps"; «802.11g» row "802.11g · — · 2.4 only"; «also» its "54 Mbps"; «bringing» a small arrow from a's speed to
  g's row.

b2 SAY: "802.11n is Wi-Fi 4: both bands, up to six hundred megabits, and it added MIMO, several antennas sending at once. 802.11ac is Wi-Fi 5: five gigahertz only, about three and a half gigabits. 802.11ax is Wi-Fi 6: both bands again, about nine point six gigabits, built for busy rooms. Wi-Fi 6E adds the six gigahertz band. And 802.11be, Wi-Fi 7, uses all three bands, at tens of gigabits."
- SHOW: «802.11n» row "802.11n · Wi-Fi 4 · 2.4 + 5"; «hundred» "600 Mbps"; «MIMO» a small multi-antenna icon "MIMO";
  «802.11ac» row "802.11ac · Wi-Fi 5 · 5 only"; «half» "≈ 3.5 Gbps"; «802.11ax» row "802.11ax · Wi-Fi 6 · 2.4 + 5";
  «point» "≈ 9.6 Gbps"; «busy» a tag "busy rooms"; «6E» a sub-line "Wi-Fi 6E: + 6 GHz"; «802.11be» row "802.11be · Wi-Fi 7
  · 2.4 + 5 + 6"; «tens» "tens of Gbps".

b3 SAY: "Here's the memory trick, because bands are what the exam asks about. The two with the letter A, 802.11a and 802.11ac, live on five only. The old pair, b and g, are two point four only. And 802.11n and 802.11ax do both. So a laptop that only speaks two point four will never even see a network broadcast only on five."
- SHOW: «trick» the Bands column outlines; «A» the a and ac rows highlight with a bracket "5 only"; «b» the b and g rows
  "2.4 only"; «both» the n and ax rows "both"; «laptop» a laptop icon "2.4 only" and an AP "5 GHz only" in the lane;
  «see» the laptop's network list is empty, red ✕ (a fault for the user).

b4 SAY: "Two cautions about that speed column. These are theoretical maximums, for the best device right next to the AP with nobody else around. Real throughput is often half or less, and everyone on a channel shares it. And Wi-Fi is backward compatible: an old 802.11g laptop still connects to a Wi-Fi 6 AP on two point four, but only at g speeds."
- SHOW: «speed» the speed column outlines; «theoretical» it gets a tag "theoretical max"; «Real» its cells drop to 50%
  with "real: ½ or less"; «shares» a pie split among four users in the lane; «backward» a tag "backward compatible";
  «802.11g→oldg» an old laptop appears beside a Wi-Fi 6 AP; «connects» a link draws between them; «speeds» its link label "g speeds (54 Mbps max)".

b5 SAY: "So, the exam rooms. Today's access points are 802.11n, Wi-Fi 4, and a forty-megabyte X-ray takes several seconds to open on a tablet. The vets' tablets support Wi-Fi 6, so Dana buys Wi-Fi 6 APs. Each one can pass more than a gigabit to its clients, so she cables them with Cat 6a, into switch ports faster than a gigabit. Otherwise the cable behind the AP becomes the bottleneck. In Lab sixteen, you'll read which standard the exam-room laptop's card speaks."
- SHOW: «rooms» the table dims to 25%; Whiteboard card 4 slides into the corner; an exam-room drawing (AP on the ceiling,
  a tablet, a cable to a switch) fills the frame; «802.11n→apn» the AP's tag "802.11n · Wi-Fi 4"; «forty-megabyte» an X-ray
  file "40 MB" with a slow bar; «tablets» the tablet's tag "Wi-Fi 6"; «buys» the AP's tag changes to "Wi-Fi 6" (amber
  change); «gigabit» "> 1 Gbps" on its radio waves; «6a» its cable tag "Cat 6a"; «faster» the switch port's tag "faster
  than 1 Gbps"; «bottleneck» a callback tag "weakest part"; «sixteen» a LabStrip "Lab 16 · which standard the laptop
  speaks".

b6 PIN exam SAY: "On the exam: 802.11a and 802.11ac never use two point four gigahertz, 802.11b and 802.11g never use five, and 802.11n and 802.11ax use both."

### 20 · sky — Cellular and satellite (`sky-links`, new; OrbitView)
Set from frame 1: a building with a Wi-Fi bubble (desktop (150, 330); phone (110, 300)).

b0 SAY: "Wi-Fi covers a building. To connect a whole site, or something far from any cable, there are two more wireless options. The first is cellular: the same mobile networks phones use. A cellular router takes a SIM card from a carrier, or a built-in eSIM."
- SHOW: «building» the bubble pulses; «site» a far-away site icon at the right; «options» a "?" between them; «cellular» a cell tower (Glyph `tower`)
  between them with radio arcs; «phones» a phone icon by the tower; «router» a cellular router at the site; «SIM» a SIM
  card slides into it; «eSIM» a small chip icon "eSIM".

b1 SAY: "4G LTE is widely available: typically tens of megabits, with about thirty to fifty milliseconds of delay. 5G is typically hundreds of megabits, with less delay. Its fastest bands, called millimeter wave, are very fast but short range and easily blocked, so most 5G coverage uses lower bands."
- SHOW: two rows in a lane (desktop x 420–920, y 120 / 180; phone x 24–516, y 380 / 430): «4G» "4G LTE";
  «tens» it adds "tens of Mbps"; «fifty» "· 30–50 ms"; «5G» "5G · hundreds of Mbps · less delay"; «millimeter» a narrow beam leaves the tower; «blocked» a tree blocks it
  (neutral ✕); «lower» a wide ring "lower bands: most coverage".

b2 SAY: "Cellular shines as a backup internet line, because it shares no cables with the main one; Dana could have picked it too. It's great for temporary sites and vehicles, like Brightwater's new mobile clinic, a van that visits farms. Just watch the data caps, and check the signal where the router will actually sit."
- SHOW: «backup» Whiteboard card 3 appears small with a second option "or: cellular ✓"; «cables» a tag "shares no
  cables"; «temporary» a pop-up tent icon; «van» a van icon with a paw sign drives in (it stays for the rest of the
  scene); «caps» a data-cap gauge; «signal» signal bars at the router.

b3 SAY: "Where there's no cable and no cell signal, like a farm in the hills, a dish talks to a satellite. And how high that satellite orbits decides almost everything. A geostationary satellite, GEO, sits about thirty-five thousand eight hundred kilometers up, and it stays over one spot, so the dish can stay fixed."
- SHOW: «Where→sky0» the tower fades; «farm» the van drives to a farm on the OrbitView's Earth arc; «dish» a dish on the van's roof;
  «orbits» the Earth arc and the empty sky draw; «geostationary» a GEO satellite far up with the scale-break marks and a
  "not to scale" tag; «kilometers» its altitude tag "≈ 35,800 km"; «spot» the Earth turns while GEO stays over the same
  marker; «fixed» the dish's tag "fixed dish ✓".

b4 SAY: "Here's the catch, so stay with me. A request goes up thirty-five thousand eight hundred kilometers, and back down to a ground station, and the reply makes the same trip back. That's about a hundred forty-three thousand kilometers. Even at the speed of light, that takes nearly half a second before any processing, so real round trips are about six hundred milliseconds or more."
- SHOW: «request» a request chip leaves the dish up leg 1 and the distance counter starts "35,800"; «down» leg 2 to the
  ground station, counter "× 2"; «reply» legs 3 and 4 back to the dish, counter "× 4"; «forty-three» the counter settles
  "≈ 143,000 km"; «light» "÷ speed of light"; «half» the stopwatch "≈ 0.48 s"; «processing» "+ processing"; «six» the
  stopwatch "≈ 600 ms".

b5 SAY: "Picture the vet in that van, on a video consult with the main clinic over a GEO dish. What will she notice?"
- SHOW: «vet» a video-call window opens above the van (desktop x 40–360, y 160–300; phone x 24–300, y 250–380);
  «consult» two faces in it; «GEO» the link line to GEO glows; «notice» a "?" pill.
- (Spoken guess G3; answered in the next beat.)

b6 SAY: "The delay. Every time she finishes a sentence, more than half a second passes before the other end hears it, so they keep talking over each other. If you added up the four trips, up, down, back up and back down, you've got it. The fix is a low Earth orbit service, LEO: satellites only about five hundred to twelve hundred kilometers up, so the round trip drops to about twenty-five to sixty milliseconds."
- SHOW: «delay» the call window shows a "…" lag; «sentence» the vet's speech bubble ends; «hears» the
  other face's bubble starts half a second later; «talking» two speech bubbles overlap (amber "talking over each other");
  «four» the four legs flash in order; «got» a ✓ burst on the
  stopwatch; «fix» the GEO link dims; «LEO» a fleet of LEO dots appears in the low band; «hundred» its altitude tag
  "500–1,200 km"; «twenty-five» the stopwatch "≈ 25–60 ms" (a second, LEO stopwatch beside the GEO one).

b7 SAY: "LEO satellites race across the sky in minutes, so a service needs a large fleet of them, and the dish tracks them automatically. Both kinds need a clear view of the sky, and heavy rain or snow can weaken the signal, which is called rain fade. So the van uses 5G near town, and a LEO dish on its roof out at the farthest farms."
- SHOW: «race» the LEO dots move along the band; «fleet» more dots fill it; «tracks» the dish turns to follow one;
  «clear» a sky arc highlights; «rain» rain falls over the dish and its signal bars drop (amber); «fade» tag "rain fade";
  «5G→town» the van near a town icon with 5G bars; «roof» the LEO dish on the roof at the farm, ✓.

b8 PIN exam SAY: "On the exam: GEO is about thirty-five thousand eight hundred kilometers up, with about six hundred milliseconds round trip. LEO orbits much lower, with about twenty-five to sixty."

### 21 · final — Dana's whiteboard, done (`media-final`, new; Whiteboard, AnnexMap, FiveQs)
Set from frame 1: the Whiteboard with its four cards (no ticks), as in the open.

b0 SAY: "Let's close the loop on Dana's whiteboard. Exam room four: a Cat 5 run with a broken pair, re-cabled with Cat 6, and up at a gigabit."
- SHOW: «loop» the cards pulse in turn; «four» card 1 highlights; «broken» its answer line "Cat 5 + broken pair";
  «re-cabled» its second answer line "→ Cat 6"; «gigabit» card 1's ✓.

b1 SAY: "The annex: single-mode fiber in the conduit, LC connectors at both patch panels, a 10GBASE-LR SFP+ optic in each switch, and plenum-rated cable wherever it crosses the return-air ceiling."
- SHOW: «annex» card 2 grows into the complete AnnexMap (the board dims to 25% behind it); each spec label types ON the map
  where it belongs: «single-mode» the cable lane "single-mode fiber · OS2"; «LC» the panel tags "LC" at both ends;
  «10GBASE-LR» the building lane tags "10GBASE-LR SFP+" in both buildings; «plenum-rated» the ceiling tag "CMP · OFNP"
  and the desk tag "Cat 6 · CMP"; «ceiling» the map shrinks back into card 2, which gets its ✓ and answer "single-mode ·
  LC · LR · plenum".

b2 SAY: "The backup line: cable internet, RG-6 coax with an F-type connector into a cable modem, so one digger can't cut both lines. And the exam rooms: Wi-Fi 6 access points, cabled with Cat 6a."
- SHOW: «backup» card 3 highlights; «RG-6» its answer "RG-6 · F-type"; «modem» "→ cable modem" and its ✓; «digger» a
  small digger icon appears on card 3 beside its fiber line, while the coax line beside it keeps its ✓; «rooms» card 4 highlights; «6a» its answer "Wi-Fi 6 · Cat
  6a" and its ✓.

b3 SAY: "And notice how Dana decided every one: how far, how fast, what's nearby, does it move, and what it costs. Distance decides most choices: copper a hundred meters, a DAC a few, multimode hundreds, single-mode kilometers. Then match everything end to end. And let the environment overrule the price: fiber near electrical noise, plenum cable in air spaces, a different medium for a backup line."
- SHOW: «notice» the FiveQs column returns on the right; rows light in turn: «far», «fast», «nearby», «move», «costs»;
  «Distance» a distance ruler draws under the board (desktop x 60–600, y 500; phone: the ruler replaces the FiveQs,
  y 420–560) with four markers: «copper» "copper 100 m"; «DAC» "DAC: a few m"; «multimode» "multimode: 100s of m";
  «single-mode→sm3» "single-mode: km"; «match» the "How far?" row's note becomes "match end to end"; «environment» a pill
  "environment beats price" with three small icons: «noise» a bolt, «plenum» a ceiling, «backup→bk3» a second line;
  «line→done» the four cards' ✓ pop together (chime on `done`).

### 22 · homework — Homework (`class-plan` homework)
rowCues: ['p', 'l14', 'l15', 'l16', 'quiz', 'next']; previewRows: true; pagesDesc: [['Day 1: pages 1–6', 'day1'],
['Day 2: pages 7–12', 'day2']]; lineCues: { l14: { desc: 'd14', opens: 'o14' }, l15: { desc: 'd15', opens: 'o15' },
l16: { desc: 'd16', opens: 'o16' } }; labDesc (homework only, so each lab row carries its day): {
'ch1-5-across-the-parking-lot': 'Day 2 · Fiber to the annex', 'ch1-5-the-backup-line': 'Day 3 · The coax backup line',
'ch1-5-reading-the-nameplates': 'Day 3 · Speeds and Wi-Fi' }; rowDesc: { quiz: 'Day 3 · covers every page' } (component
change 8: replaces the quiz row's description; desktop "Day 3 · covers every page"; phone "80% finishes the chapter ·
day 3 ·" / "covers every page", two lines of ≤ 40). Desktop lab rows read "Day 2 · Fiber to the annex" on the left and
"~45 min · opens brightwater-1-4-watch.pkt" on the right; phone lab rows put the time first (below).
Six rows: desktop rh = min(72, 396 / 6) = 66 (label y+26, description y+51, inside the 58-unit row); phone 6 × 80 = 480
≤ 522. Phone lab rows: "~45 min · Day 2 · Fiber to the annex" (36 chars ≤ 40) / "opens brightwater-1-4-watch.pkt".
The homework is about three hours, so it is split into three days (the 1.4 panel lesson): Day 1 = pages 1–6 (~40 min);
Day 2 = pages 7–12 then Lab 14 (~80 min); Day 3 = Labs 15 and 16, then the quiz (~90 min).

b0 SAY: "That's today's class. Your homework is about three hours, so spread it over three days. Day one: read pages one to six: the copper, the coax, the fiber, and its connectors."
- SHOW: «class» the rows' frame (all rows at 35%); «homework→p» the pages row lights; «three#2→days» a small tag "3 days"
  by the title; «six→day1» its description types "Day 1: pages 1–6"; «connectors» it pulses.

b1 SAY: "Day two: pages seven to twelve, then Lab fourteen, Across the Parking Lot, about forty-five minutes. You'll run fiber to the annex, and write the real parts list. It opens the file you saved at the end of Lab thirteen; if you don't have it, do Lab thirteen first."
- SHOW: «twelve→day2» the pages description adds "· Day 2: pages 7–12"; «fourteen→l14» the Lab 14 row; «fiber→d14» its
  line "~45 min · Day 2 · Fiber to the annex" types; «opens→o14» its "opens brightwater-1-4-watch.pkt" types; «thirteen» that line glows;
  «first» the Lab 14 row pulses.

b2 SAY: "Day three: Lab fifteen, The Backup Line, about forty minutes, connects the cable modem over coax. It opens Lab fourteen's file. Then Lab sixteen, Reading the Nameplates, about thirty-five minutes: a survey of every link, wired and wireless. It opens Lab fifteen's file. Then take the chapter quiz."
- SHOW: «fifteen→l15» the Lab 15 row; «coax→d15» "~40 min · Day 3 · The coax backup line"; «opens→o15» "opens
  brightwater-1-5-annex.pkt"; «sixteen→l16» the Lab 16 row; «survey→d16» "~35 min · Day 3 · Speeds and Wi-Fi"; «opens#2→o16»
  "opens brightwater-1-5-backup.pkt"; «quiz» the quiz row lights and its "Day 3 · covers every page" types.

b3 SAY: "Score eighty percent, and chapter one point five is done. Next class is chapter one point six: the shapes networks are built in, from stars to spine and leaf. I'll see you there."
- SHOW: «eighty» the quiz row's "80% finishes the chapter" pulses; «Next→next» the "Next class: chapter 1.6" row;
  «shapes» its description types "Network Topologies, Architectures, and Types".

---

## Class plan rows
Learning path: the default (one video → pages 1–12 → Labs 14, 15, 16 → quiz); no PATHS entry is needed. All rows come
from `classPlan()`.
- **Intro (plan):** today's video (54 / phone 64) → Read pages 1–12 → Lab 14 "Across the Parking Lot" → Lab 15 "The
  Backup Line" → Lab 16 "Reading the Nameplates" → Chapter quiz. Desktop 6 × 54 = 324; phone lab rows 80 (6 × 80 = 480).
  labDesc: Lab 14 "Fiber to the annex" · Lab 15 "The coax backup line" · Lab 16 "Speeds, standards, Wi-Fi".
- **Homework:** pages 1–12 ("Day 1: pages 1–6 · Day 2: pages 7–12") → Lab 14 (~45 min, Day 2, opens
  brightwater-1-4-watch.pkt) → Lab 15 (~40 min, Day 3, opens brightwater-1-5-annex.pkt) → Lab 16 (~35 min, Day 3,
  opens brightwater-1-5-backup.pkt) → quiz (80%, "Day 3 · covers every page") → Next class: chapter 1.6 "Network Topologies,
  Architectures, and Types".
- Lab pointers inside class (each one short; the lab explains its own output; all drawn with the shared LabStrip):
  Lab 16 at budget b4 (what each port negotiated, one end set by hand) and wifi-std b5 (the laptop card's standard);
  Lab 15 at coax b5 (R1 → cable modem → coax); Lab 14 at annex b3 (build the link, write the parts list) and optics b1
  (fit a fiber module). The only Packet Tracer caveat spoken in class is optics b1's "Packet Tracer's version, a fiber
  module" (Lab 14 says why ClinicFiber exists).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** annex b1 → b2: "multimode would work fine… Yet Dana pulls single-mode. Why? Think about that conduit." →
  "Digging that conduit… is the expensive part… If you thought about the next upgrade, not just today's, that's exactly
  how a network planner thinks." (quiz Q17)
- **G2** optics b6 → b7: "The supplier has a box of 10GBASE-SR optics on sale. Will the link come up?" → "No. SR means
  short reach… If you went straight to the letters in the name, that's the fastest way to answer this on the exam."
  (quiz Q3, Q6)
- **G3** sky b5 → b6: "Picture the vet… over a GEO dish. What will she notice?" → "The delay… If you added up the four
  trips, up, down, back up and back down, you've got it." (quiz Q12)
- Check-ins: categories b2 ("Now the part people mix up"), budget b3 ("Here's the trap"), sky b4 ("so stay with me").
  The half-time point is spoken in connectors b0 ("We're about halfway through today's class"), at 50% of the words
  (script: 2,684 of 5,354 words precede it).
- The cold open's question (open b0, "So why does the image crawl in…?") is the story hook, not a think-moment: b1 narrows
  it ("something between them can't keep up") and categories b5 answers it on the diagram.
- Rhetorical questions answered in the same beat (not guesses): twist b1 ("Why twist them? Here's the trick."),
  fiber-light b1, plenum b0 ("where does it run? Above the drop ceiling.").

## Ready check (end screen, `readyCheck`, 5 questions)
1. A 10 Gbps access point must be cabled 85 meters from its switch over twisted pair. Which category? → Cat 6a
   (rewatch: categories).
2. A switch module is labeled 10GBASE-SR. Which fiber does it need? → multimode (rewatch: fiber-modes).
3. A new duplex fiber link stays dark although the optics and cable match and are clean. What do you try next? → swap the
   two fibers of the pair at one end (polarity) (rewatch: connectors).
4. A cable will run above a drop ceiling that carries return air. What rating must it have? → plenum (CMP) (rewatch:
   plenum).
5. A laptop supports only 802.11g, and the new network broadcasts only on 5 GHz. What happens? → the laptop can't see the
   network (rewatch: wifi-std).

## Lessons from the 1.3 and 1.4 reviews, applied up front
| Finding (docs/video-review-panel.md, 1.3 and 1.4 review logs) | How this plan handles it |
|---|---|
| A payoff delivered as a typed text card over the diagram | Every annex spec item is applied ON the AnnexMap where it belongs (cable lane, panels, inside each building, the ceiling band, the desk run), on its spoken word; the final's whiteboard answers are two short lines per card, and the five questions light in a column, never a paragraph card |
| A picture that contradicts the narration | Checked beat by beat: the multimode tag says "fine at 1 / 10 Gbps" until the word "forty" changes it; the DSL path fades only on "picks"; twinax is drawn beside coax with 2 vs 1 conductors on the words that say so; the hair is drawn to scale beside the 125 µm cladding (and the chapter text is aligned, see above) |
| A story chip that invites the wrong exam answer | Whiteboard cards appear only in the scene that solves them (card 1 in categories b5, card 2 in annex, card 3 in coax b4 and sky b2, card 4 in wifi-std b5), never while a different answer is being taught |
| Analogies as text tables | The hallway runners are drawn ON the two fiber runs (fiber-modes b3); the highway-lane picture is a lane widening on the 5 GHz block (wifi-bands b2); "baseband vs broadband" is one lane vs five lanes (names b1) |
| Labels on panel borders, chips over device labels, paths through labels | Every shared drawing has named label lanes (AnnexMap, LinkPath, CableEnd, OrbitView); phone labels live in a right-hand lane x ≥ 196 or ≥ 320 that nothing else uses |
| 35 seconds of numbers, then "don't memorize those" | The number-heavy scenes say up front what to memorize and give an aid (categories b3 "every category stops at a hundred, except Cat 8"; wifi-std b3 "the two with the letter A live on five"; optics b3 "Q means quad"); the one number we tell learners to skip (Cat 7) is handed off in one clause BEFORE any detail |
| A scene undoing an earlier claim | The exam-vs-field Cat 5 nuance is introduced as "On the exam, that alone explains it. In real life…", so neither claim is withdrawn; "S = short" in names is extended, never corrected, in fiber-modes b5 |
| A long homework not split into evenings | Homework is about three hours, spoken as three days, and each row carries its day on screen |
| A title card reusing a lab's name | Title "Copper, Glass, and Radio"; labs are "Across the Parking Lot", "The Backup Line", "Reading the Nameplates" |
| "Last scene" said early | No "last scene" line; the final says "Let's close the loop" |
| Terms used before they're taught | Defined on first use: transmission medium, attenuation, EMI, UTP, frequency / hertz, enhanced / augmented, 8P8C, DSL, IEEE, baseband, permanent link, full / half duplex, autonegotiation, DOCSIS, core / cladding / total internal reflection, micron, wavelength, mode, modal dispersion, ferrule, coupler, polarity, UPC / APC, transceiver / optic / module, form factor, hot-swappable, lanes, breakout, SAN (callback to 1.2), coded optics, DAC, twinax, AOC, plenum, riser, OFNP, AP, channel, MIMO, generation numbers, backward compatible, SIM / eSIM, millimeter wave, GEO, LEO, rain fade. "Multimode / single-mode" are NOT used in names (where they would be forward references): names says "S is short, L is long", and fiber-modes b5 pays it off |
| Forward reference left hanging | names b2 "you'll see why in a few minutes" → paid off in fiber-modes b5 (three scenes later, named "the letters from the 802.3 names"); names b3 "a C means twinax copper, which you'll meet later today" → dac b2; open b1 "we'll find it early in today's class" → categories b5 |
| No praise after think-moments / no half-time point | Every G answer praises the method in different words; half-time in connectors b0 |
| Lab detail delivered in class | No Packet Tracer quirks in class (Switch-PT, power-off module rule, Coaxial7 ↔ Ethernet6, a-full / a-100 notation, WPC300N, 192.0.2.0/30 are all left to the labs); one clause in optics b1 says the lab's switch takes "a fiber module" |
| Phone cells without words | Every phone row uses words ("5 GHz only · ≈ 3.5 Gbps", "same protocol ✓"); real-world colour swatches carry their colour names |
| Spoken number split across subtitles | No addresses are spoken. Long numbers stay inside one sentence fragment: "thirty-five thousand eight hundred kilometers", "a hundred forty-three thousand kilometers", "two hundred fifty meters" (NUM_WORD keeps each run together) |
| Cue key reused in a scene; cue on the wrong occurrence | Checked by script (Motion plan check); "SFP+ / SFP" and "QSFP+ / QSFP" occurrences counted by hand and by script |

## Motion plan check (counted, not estimated)
Method (scratchpad l15/plancheck.py, kept with the plan's scratch files): for every beat, every cue word's position in
the SAY (first occurrence, or #n, using `normWord` and the `cueIndex` rule), whether it is found at all, duplicate keys
per scene, and the longest run of spoken words with no new event across each scene (beat tails joined to the next
beat's head; pins excluded; a scene's set counts as the first event). **v1 result: every cue word found at the intended
occurrence, no duplicate keys, longest run ≤ 14 words in every scene** (14 words ≈ 5 s at 170 wpm, under the 6 s
stillness gate). The class-plan's moving bar is not counted as motion; the homework's typed lines carry the events.

| scene | longest run (words) | scene | longest run (words) |
|---|---|---|---|
| open | 14 | optics | 13 |
| title | 5 (icons draw from frame 1) | dac | 13 |
| map | 11 | plenum | 14 |
| plan | 10 | wifi-bands | 14 |
| twist | 13 | wifi-std | 14 |
| categories | 13 | sky | 13 |
| plugs | 9 | final | 9 |
| names | 13 | homework | 14 |
| budget | 14 | | |
| coax | 13 | | |
| fiber-light | 14 | | |
| fiber-modes | 14 | | |
| annex | 14 | | |
| connectors | 14 | | |

Other motion rules: one main mover per beat; each scene's set drawn from its first frame; in-scene stage changes fire on
the beat's first cue word (so no frame is empty while the narrator gets there); every transition dissolves; no camera
moves (the closet in connectors b4 is a composed close-up, the 1.1 CLOSED-shot pattern). Colour: red only for the
faults listed in the conventions; neutral ✕ for limits and wrong choices; amber for traps and changes.

## Pronunciation watch-list (phonemize every one IN CONTEXT before recording; add SPOKEN fixes only after checking)
Proposed SPOKEN replacements (audio only; the subtitle keeps the exam form). Check each with `Tokenizer().phonemize`
in its sentence first; several may already read correctly.
- Categories: "Cat 5e" → "cat five E"; "Cat 6a" → "cat six eh" (the letter-A rule: a bare "a" reads as "uh");
  "Cat 5", "Cat 6", "Cat 7", "Cat 8" (check they read "cat five" etc., not "C A T").
- 802 names: "802.3" → "eight oh two dot three"; "802.11" → "eight oh two dot eleven"; "802.11a" → "… eleven eh";
  "802.11b" → "… eleven B"; "802.11g" → "… eleven G"; "802.11n" → "… eleven N"; "802.11ac" → "… eleven eh C"; "802.11ax" →
  "… eleven eh X" (never "axe"); "802.11be" → "… eleven B E"; "802.3ab" etc. are on screen only.
- Ethernet names: "10GBASE-SR" → "ten gig base S R"; "10GBASE-LR", "10GBASE-ER" ("E R"), "10GBASE-T" → "ten gig base T";
  "1000BASE-T" → "thousand base T"; "SR4" → "S R four"; "BASE" alone → "base".
- Letters: "IEEE" → "I triple E"; "UTP", "STP", "FTP", "EMI", "DSL", "PVC", "NEC" (on screen only), "LTE", "SIM"
  ("sim"), "eSIM" ("ee-sim"), "SFP" ("S F P"), "SFP+" ("S F P plus"), "SFP28" ("S F P twenty-eight"), "QSFP" ("Q S F
  P"), "QSFP+", "QSFP28", "DAC" ("dack"), "AOC" ("eh O C"), "RJ45" ("R J forty-five"), "RJ11" ("R J eleven"), "RG-6" ("R
  G six"), "RG-59" ("R G fifty-nine"), "BNC", "SC", "LC", "ST", "MPO", "UPC", "APC" ("eh P C"), "OS1", "OS2" ("O S
  two"), "OM1", "OM3", "OM4", "OM5" ("O M five"), "CMP", "CMR", "CM", "OFNP", "APs" ("A P's" → "eh P's"), "AP" ("eh P"),
  "SANs" ("sans"), "MIMO" ("my-moh"), "GEO" ("gee-oh"), "LEO" ("lee-oh"), "4G", "5G", "6E" ("six E"), "DOCSIS"
  ("dock-sis"), "F-type" ("F type"), "eight P eight C".
- Letter-A contexts (the existing rules may not cover them): "position A", "A-to-B" ("eh to B"), "the letter A", "a for
  augmented" (the spoken letter: "eh for augmented"), "e for enhanced" ("E for enhanced").
- Words: "coax" ("co-ax"), "coaxial", "twinax" ("twin-ax"), "twinaxial", "plenum" ("PLEE-num"), "ferrule" ("FAIR-ul"),
  "multimode", "single-mode", "geostationary", "baseband", "autonegotiation", "Bluetooth", "millimeter", "microns",
  "nanometers", "attenuation", "hot-swappable", "eSIM", "Brightwater", "Dana".
- Numbers (check each reads as written): "eight fifty", "thirteen ten", "fifteen fifty", "sixty-two and a half", "a hundred
  twenty-five", "two hundred fifty", "fifty-five", "eighty-five", "ninety-five", "thirty-three", "two point four", "nine
  point six", "twenty eighteen", "thirty-five thousand eight hundred", "a hundred forty-three thousand", "five hundred to
  twelve hundred", "twenty-five to sixty", "forty-megabyte", "forty-gig", "ten-gig", "hundred-megabit".

## Component changes (shared components; every chapter's frames that use them must be re-checked)
1. **lessons.js**: register '1.5' as one lesson `{ ...LESSON_NP_1_5, audio: AUDIO_NP_1_5 }` with `draft: true` until it
   ships; no PATHS entry (the default path is right).
2. **Glyph** (np-1-2.js): new kinds `twist`, `coax`, `fiber`, `optic`, `dish`, `tower`, `motor`, `tablet` (title-icons and
   small icons). Re-capture 1.2 / 1.4 frames only if Glyph's shared code changes (adding kinds does not).
3. **KIT**: export `MediaIcon` from LessonAnims.js (open b3 reuses its copper / fiber / radio icons; it is unexported
   today). Its copper icon uses `--warning` for one wire; the open draws it with a prop `mono` (both wires in text
   colours) so amber keeps its meaning.
4. **LabStrip** (np-1-4.js): reused unchanged.
5. **class-plan**: homework uses the existing `pagesDesc`, `lineCues`, `labDesc` and `previewRows` plus one new option
   (change 8); intro uses `labSlots` (as 1.3). Check that a homework `labDesc` overrides the intro's (they differ: the
   homework's carries the day) — they are separate scene visuals, so it does.
6. **part-map**: no change (single part, 11 items: phone card y 104–618; desktop two columns 6 + 5).
8. **class-plan `rowDesc { rowCueKey: text }`** (homework): replaces a row's description by its row cue, for any row
   kind (labDesc only reaches lab rows). Used once, for the quiz row's "Day 3 · covers every page". With no `rowDesc`
   nothing changes; re-check 1.3 / 1.4 homework frames anyway.
7. **Real-world colour swatches**: a small `Swatch({ x, y, name, fill })` in np-1-5.js with a fixed fill and its colour
   name as text; documented as the one exception to "CSS variables only" (fiber-modes b6, b7; connectors b5).

## New components (build risk and what each reuses)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| Whiteboard (shared) | open, categories, coax, annex, wifi-std, sky, final | Low-medium | DanaBubble look for the tab; card geometry fixed; lint alone with long subs |
| FiveQs (shared) | open, final | Low | icons are new small glyphs; compact badge state |
| LinkPath (shared) | categories, budget | Medium | horizontal desktop / vertical phone; one label lane; brackets band |
| PairRun (shared) | twist, (dac b2 mini trace) | **Medium-high** | sine wires with crossings, motor strokes, three-lane scope; lint every state |
| CableEnd (shared) | twist, coax, fiber-light, fiber-modes, dac | Medium | five kinds; leader labels right (desktop) / stacked (phone) |
| FiberRun (shared) | fiber-light, fiber-modes | **Medium-high** | rays reflecting at the core boundary, pulses, smear, receiver strip; analogy runners on the cores |
| Plug (shared) | plugs, coax, connectors | Medium | the connector-gallery shapes in SVG + latch actions |
| Optic + SwitchFace (shared) | optics, dac | Medium | modules slide into cages; lanes; DAC / AOC / breakout variants |
| AnnexMap (shared) | annex, connectors, optics, plenum, dac, final | **Medium-high** | label lanes fixed per item; phone vertical layout; lint with every label on |
| Section (shared) | plenum | Medium | two floors, riser, air arrows, smoke puffs riding the arrows |
| OrbitView (shared) | sky | Medium | Earth arc, LEO band, GEO with scale breaks, four legs + counters |
| Swatch | fiber-modes, connectors | Low | fixed fill + printed colour name |
| `media-open` | open | Medium | room drawing → Whiteboard morph, FiveQs |
| `pair-twist` | twist | Medium-high | PairRun, CableEnd 'utp' / 'stp', ground wire |
| `cat-ladder` | categories | Medium | ladder table with sub-lines, LinkPath, exam-room payoff |
| `rj-plugs` | plugs | Low-medium | Plug rj45 / rj11, jack variant |
| `name-decode` | names | Medium | name plate split, lane picture, reach ruler, reading list |
| `link-budget` | budget | Medium | LinkPath brackets, two ports + advertisement cards |
| `coax-line` | coax | Medium | CableEnd coax, RG columns, Plug actions, backup chain |
| `fiber-core` | fiber-light | Medium | FiberRun, to-scale end views, wavelength strip |
| `fiber-modes` | fiber-modes | **Medium-high** | two FiberRuns, runners, comparison columns, swatches |
| `annex-fiber` | annex | Medium | AnnexMap, surge ghost line, LabStrip |
| `fiber-plugs` | connectors | Medium-high | ferrule/coupler, four Plugs, polarity diagram, closet close-up, polish tips |
| `optic-slots` | optics | Medium-high | SwitchFace, Optic, family table, breakout, FC look-alike, checklist, AnnexMap |
| `dac-rack` | dac | Medium | rack, DAC / AOC, CableEnd twinax + coax |
| `plenum-air` | plenum | Medium | Section, quote card, ratings ladder, mini AnnexMap |
| `wifi-bands` | wifi-bands | Medium | AP rings, wall slab, band blocks, 2.4 channel arches, lane widths |
| `wifi-table` | wifi-std | Medium | table (phone two-line rows), exam-room drawing |
| `sky-links` | sky | **Medium-high** | tower, van, OrbitView, call window, two stopwatches |
| `media-final` | final | Medium | Whiteboard, AnnexMap grow/shrink, FiveQs, distance ruler |

Suggested build order: Whiteboard, LinkPath, CableEnd, Plug, FiberRun, AnnexMap (each linted alone) → open … names →
coax … connectors → optics … plenum → wifi-bands … final. Files: np-1-5.js (shared), np-1-5a.js (open … budget),
np-1-5b.js (coax … connectors), np-1-5c.js (optics … plenum), np-1-5d.js (wifi-bands … final).

## Editor's questions for the plan reviewers
1. **One video (≈ 32–35 min) or two parts?** The plan argues one (labs need pages from both halves; few mechanisms).
   The fallback split is after `connectors`.
2. **Exam-form names in the SAY** ("10GBASE-LR", "802.11ac", "Cat 6a") with SPOKEN fixes, instead of spelled-out words:
   the subtitles then match the exam. Any objection (subtitle readability, TTS risk)?
3. **Real-world colour swatches** for jacket and polish colours (the one exception to CSS variables). Acceptable?
4. **Exam-room 4's Cat 5 nuance** (exam rule vs field reality, categories b5): clear enough, or too much for class?
5. **Cat 7**: named and handed to the reading in one clause; SME, is that enough for N10-009?
6. **Six exam pins** (categories, fiber-modes, optics, plenum, wifi-std, sky): right set? names has none, because its
   rule needs the fiber modes, so the 802.3 letter rule lives in fiber-modes' pin.

## Review log
Round 1 not run yet. Plan briefs: `scripts/lesson-review/plan_briefs.py` → /tmp/lesson-review/plan-1-5/.
