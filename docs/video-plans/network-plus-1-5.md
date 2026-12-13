# Network+ 1.5 Transmission Media and Transceivers — video plan

Status: APPROVED v3 — 2026-12-12; panel round 1 (built video) narration fixes applied 2026-12-13 (≈ 6,203 words,
120 beats; see "Review log") · Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-1-4.md
(APPROVED v3) and network-plus-1-3.md, with every lesson in their Review logs and in docs/video-review-panel.md applied
up front (see "Lessons from the 1.3 and 1.4 reviews").

**Approval summary.** Plan review round 1 (five reviewers) produced v2; the confirmation round returned APPROVE WITH
CHANGES from all five, and v3 applies every required change and every N-item, NICE ones included; no further review
round is needed. The SME asked for the LEO number in the sky pin to carry "milliseconds" (it had picked up
"kilometers"), the connectors pin to say "never plug a blue UPC into a green APC" (not "never mates"), the optic gloss
in fiber-modes b4 to read "a light source, usually a laser" so multimode's LEDs don't contradict it, the phone "Field"
pill to keep "good Cat 5", and the coax / final hedges to say no more than "very unlikely"; it confirmed Q1–Q5. The
master teacher asked for a two-numbers pin with both units, "Dana's fourth question", twist b4 split into two beats
(one idea per beat), and the optional splits of categories b1 and names b3, plus a non-ticked map aside. The blind
beginner (43 / 43, all taught) asked for "the twisted pair" (not "the copper") in the halfway line, plus small
listener polish (the STP clause reordered, a channel gloss, the reason restored in final b2, "a real switch doesn't need
that"). The motion designer confirmed the ≤ 11-word stillness independently and asked for coordinate and exit fixes in
fourteen scenes (sky, wifi-bands, dac, annex, fiber-modes, twist, plenum, coax, final, optics, open, wifi-std,
categories, fiber-light). The phone learner asked for thirteen phone geometry fixes, fixed LinkPath phone label
positions, an AnnexMap minimum label pitch when scaled, and three ClassPlan options (`descAppend` line index,
`rowGlyphs`, `subCues`). See "Review log".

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
  grades (OS1/OS2, OM1–OM5), "yellow means single-mode", light sources (lasers; LEDs on older multimode gear), "fiber
  and optics must match", eye safety, what an optic is (defined at its first use); ferrule, polarity (A-to-B), UPC vs APC, dirty
  connectors; form factors, lanes, breakout cables, hot-swap, coded optics, the matching checklist; DAC vs AOC, twinax vs
  coax; plenum / riser / general purpose (non-plenum), "higher replaces lower", OFNP; Wi-Fi bands and their trade-off
  (higher bands have more room for wide channels), channels 1 / 6 / 11, channel width, theoretical vs real speed,
  backward compatibility, Wi-Fi 6E; 4G LTE vs 5G, millimeter wave, GEO vs LEO with the latency arithmetic, rain fade.
- Reading-only extras (named in the video at most, detail left to the page): Cat 3 and Cat 7 (Cat 7 named in
  categories b4 with its one exam fact: it is not the minimum for 10 Gbps at 100 m), the S/FTP naming rule (one sentence, twist b5), 2.5GBASE-T / 5GBASE-T ("ports faster than a gigabit"),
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
| Q1 25 km, single-mode, 10 Gbps | 10GBASE-ER | names b2 (E = extended, 40 km), b4 (ER read aloud); fiber-modes b5 |
| Q2 PC at 100 Mbps, jack says Cat 5 | Cat 5 = 100 Mbps; gigabit needs 5e | categories b1, b6, pin b7 |
| Q3 the S in 10GBASE-SR | short reach, multimode | names b2; fiber-modes b5, pin b9 |
| Q4 match SC / LC / ST / MPO | square click / small latched pair / round twist / 12–24 fibers | connectors b1–b2, pin b6 |
| Q5 100 Gbps in four 25 Gbps lanes | QSFP28 | optics b3, pin b8 |
| Q6 must match at both ends (two) | wavelength + fiber type; protocol | optics b5, b7, pin b8 |
| Q7 next rack, 3 m, SFP28, cheapest | SFP28 DAC | optics b2 (SFP28 = 25 Gbps); dac b1, b4, b5 ("SFP28 for twenty-five") |
| Q8 CM quoted for a return-air plenum | change to CMP | plenum b0–b5 |
| Q9 RG-59 camera connector | BNC | coax b2–b3 |
| Q10 802.11g laptop, 5 GHz-only network | can't see the network | wifi-std b4 |
| Q11 twinax vs coax | twinax two conductors, coax one | dac b2–b3 |
| Q12 LEO vs GEO | LEO far lower latency, orbits closer | sky b3–b7 (G3 asked in b4, answered in b5–b6), pin b8 |
| Q13 both bands | 802.11n and 802.11ax | wifi-std b0 ("listen hardest for the bands"), b2–b4 (the X wins), pin b7 |
| Q14 cable beside an X-ray power supply | replace with fiber | twist b2, b4 (the X-ray supply named, and "fiber, coming later, ignores that noise completely"); fiber-light b0; final b3 |
| Q15 a transceiver's job | convert electrical signals for the medium and back | optics b0 |
| Q16 green plug, blue port | don't connect: polish types don't mate | connectors b5, pin b6 |
| Q17 why single-mode for 250 m | the same cable carries faster speeds later | annex b1–b2 (G1; OM3 / OM4 named so it doesn't contradict OM1 ≈ 33 m) |
| Q18 DSL modem's phone connector | RJ11 | plugs b1; coax b5 |
| Q19 Cat 8 used appropriately | 25 Gbps server link, 20 m | categories b3 (25/40 Gbps, 30 m) |
| Q20 fiber type + jacket colour | single-mode, yellow | fiber-modes b7 ("To memorize: yellow means single-mode") |
| Q21 40 Gbps port to four 10 Gbps servers | breakout cable | optics b3; dac b5 |
| Checks (22) | — | choosing-media → open b4; twisted-pair → categories b3, plugs b2; ethernet-standards → names b2, budget b3; coax → coax b2–b3; fiber → fiber-modes b2, b4–b7; fiber-connectors → connectors b1, b3–b4; transceivers → optics b3, b4; dac → dac b1–b2; plenum → plenum b2–b4; wifi → wifi-std b2–b4; cellular-satellite → sky b2 ("running the same day, with no digging"), b5; compare (matching RJ45 / F-type / LC / MPO) → plugs b0, coax b3, connectors b1 |
| Pretest (5) | — | 100 m → budget b0; single-mode → fiber-modes b1; F-type → coax b3; plenum → plenum b2–b3; 802.11ac → wifi-std b2, b4 |

### Coverage (21 leaf bullets → scene)
RJ45, RJ11 → plugs · cable speeds → categories (+ names, budget) · 802.3 standards → names, budget · coaxial cable,
F-type, BNC → coax · single-mode vs multimode → fiber-light, fiber-modes, annex · SC, LC, ST, MPO → connectors ·
Ethernet, Fibre Channel, SFP, QSFP → optics · twinaxial cable → dac · plenum vs non-plenum → plenum · 802.11
standards → wifi-bands, wifi-std · cellular, satellite → sky. The final scene recalls every one by its deciding fact.

## Length
Counted by script from the SAY lines below (7 narrated exam pins included). v3 (APPROVED, after the confirmation round):
- **≈ 5,906 words**, 22 scenes, 119 beats → ≈ 39 min at the 150 wpm planning rate, **≈ 35–38 min recorded** (1.3
  recorded 5,720 words in 34 min, ≈ 168 wpm, which gives ≈ 35 min; 1.4 ran 155–160 wpm with its pins, which gives ≈
  37–38 min). v1 was 5,354 words / 114 beats; round 1 added ≈ 525 words of requested teaching (glosses, the
  first-person teacher lines, the Cat 7 trap, OM3 / OM4, LEDs, the BNC name, non-plenum, the connectors pin, the G3
  reorder, the homework hand-off) and two beats (wifi-std split, connectors pin) → v2 5,879 words / 116 beats. The
  confirmation round added ≈ 27 words (the channel gloss, final b2's reason, the optic's light source, the sky pin's
  units) and three beats (twist b4, categories b1 and names b3 each split in two; no words added by the splits).
- **One video.** It is under the ~40-minute ceiling, and the labs argue for one class: Lab 14's spec needs pages 5–9
  (fiber, connectors, optics, plenum), and Lab 16 needs pages 3 and 10 (802.3 names and Wi-Fi), so any split leaves
  Part 1 with no lab of its own and puts all three labs after Part 2 (the labs are a chain, 14 → 15 → 16). The chapter
  also has only two mechanisms (modal dispersion, autonegotiation) and one calculation (GEO latency); the rest is
  recognition of names and numbers, which a single class with spaced recall (open → scene → pin → final) serves well.
- Head-room: up to ≈ 6,300 words (≈ 390 more than v3) this stays one video (≈ 40 min). Beyond that, split after `connectors` (page 6): Part 1 "Copper and glass" (pages 1–6, ≈ 18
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
  the exam rooms' **802.11n (Wi-Fi 4)** access points (the chapter's story about the exam rooms, not a claim about Lab
  16's AccessPoint-PT, whose description may list an older standard) and the vets' **Wi-Fi 6** tablets; a **40 MB** X-ray.
- Lab names used on screen (labs 14–16 only, and only in LabStrips and the homework): **SW1**, **ClinicFiber**,
  **AnnexSW**, **KennelPC**, **R1**, **CableModem**, **CableCo**, **BackupISP**. The annex map draws "closet switch",
  "annex switch" and the "kennel office desk" (the real-world parts; never "KennelPC"), with the lab's names only in
  LabStrips and the homework.
- Backup line: the main line is **fiber from one provider**; the backup is **cable internet**: RG-6 coax, F-type, a
  cable modem, RJ45 Ethernet to R1. The alternative was **DSL** over the phone line with an **RJ11** cord. "Last month
  the main line was cut and bookings stopped for a day" (chapter page 1 + Lab 15's briefing: a backhoe cut it). The
  video says a second provider makes it "very unlikely" that one digger cuts both (SME S11; see Chapter text alignment).
- Annex spec (Lab 14 step 6 = chapter pages 5–9): single-mode **OS2** fiber; **LC** at both panels; one
  **10GBASE-LR SFP+** optic per switch (Ethernet, 1310 nm, coded for the switch brand); single-mode LC-LC patch cords;
  **OFNP** where the fiber crosses the return-air ceiling; the kennel office desk run **Cat 6, CMP** (the quote said CM).
- Wi-Fi upgrade: Wi-Fi 6 APs, **Cat 6a**, switch ports faster than a gigabit (chapter page 10 example).
- Numbers spoken (all from the chapter): 100 m = 90 + 10; Cat 5 100 MHz / 100 Mbps (exam); Cat 5e 100 MHz / 1 Gbps;
  Cat 6 250 MHz / 1 Gbps, 10 Gbps to 55 m; Cat 6a 500 MHz / 10 Gbps / 100 m; Cat 7 10 Gbps / 100 m (shielded, rare in
  the U.S.); Cat 8 (2,000 MHz on screen only) 25 or 40 Gbps / 30 m; 9 / 125 µm;
  50 / 125 and 62.5 / 125 µm; hair ≈ 70 µm; 850 / 1310 / 1550 nm; SR ≈ a few hundred meters, LR up to about 10 km, ER
  40 km; 10GBASE-SR on OM1 ≈ 33 m (10 Gbps at 250 m needs OM3 or OM4); MPO 12 or 24 fibers; APC 8 degrees; SFP 1,
  SFP+ 10, SFP28 25, QSFP+ 40, QSFP28 100 Gbps;
  DAC ≈ 5–7 m; 802.11b 11 Mbps, a / g 54 Mbps, n 600 Mbps, ac up to ≈ 6.9 Gbps in the standard (the chapter's cell), ax
  ≈ 9.6 Gbps, be tens of Gbps; Wi-Fi
  numbers since 2018; 4G LTE tens of Mbps, 30–50 ms; 5G hundreds of Mbps; GEO ≈ 35,800 km, ≈ 143,000 km round trip,
  ≈ 480 ms of light, ≈ 600 ms real round trip (≈ 0.3 s each way, on screen only); LEO 500–1,200 km, 25–60 ms.

## Chapter text alignment
1. **DONE (outside this plan, after round 1):** ch-1-5.js page 5 now says "a strand of glass about as thin as a human
   hair" (the SME confirmed: cladding 125 µm, a hair ≈ 70 µm). The video says the same and draws the 9 µm and 50 µm
   cores beside a 70 µm hair.
2. **DONE (outside this plan, after round 1):** Lab 16 step 1 now explains that SW1's FastEthernet desk ports top out
   at 100 Mbps, so every desk (ExamRoom included) shows a-100 because of the lab switch, not a cabling fault like exam
   room 4's (teacher S11 / phone C1). No video change.
3. **Kept as story (phone C2):** wifi-std b6's "Today's access points are 802.11n, Wi-Fi 4" is the chapter's story about
   Brightwater's exam rooms, not a claim about Lab 16's AccessPoint-PT (Lab 16 step 4 already says to record whatever
   its description lists). No change.
4. **DONE (outside this plan, after the confirmation round): the four alignments the SME asked for** ("if S1, S2, S3,
   S8 or S11 change the video, add the same wording to the chapter page"). Nothing is left for the builder here.
   - **page 10 (Wi-Fi), DONE:** it now says "higher bands have far more room for wide channels, so they carry more
     data, but they fade faster", matching wifi-bands b1. The 802.11ac cell already reads "About 3.5 Gbps (up to 6.9
     Gbps in the standard)", which matches the video's "in the standard".
   - **fiber table + recap (light sources), DONE:** the table's light-source row now reads "Cheaper sources, mostly at
     850 nm: LEDs on older gear, low-cost lasers today" ("mostly" added in panel round 1 with fiber-modes b4), and the recap says "cheaper 850 nm light sources (LEDs on older
     gear)", matching fiber-modes b4 and pin b9.
   - **page 9 (plenum), DONE (already):** the chapter already used "non-plenum" (the page heading and the table row
     "General purpose (non-plenum)"), matching plenum b2–b3.
   - **"very unlikely", DONE:** chapter page 2 (ch-1-5.js line 148, "one backhoe is very unlikely to cut both lines")
     and Lab 15's briefing ("One digger is very unlikely to take out both") match coax b5 and final b2. The video says
     "digger", the chapter "backhoe"; harmless, since Lab 15's briefing uses both words for the same event.
5. Otherwise the video uses the chapter's own examples (exam room 4, the annex at 250 m, the backup line, the storage
   server, the annex ceiling quote, the exam-room Wi-Fi, the van) and the labs' parts list. Lab 15's briefing ("a
   backhoe cut the clinic's fiber line") and the chapter ("the main line failed last month") agree with the video's
   "the main line was cut".

## Story
- **Cold open (problem):** Monday, exam room 4: an X-ray crawls onto a PC with a gigabit card, plugged into a gigabit
  switch port. The switch says the port came up at 100 Mbps. "Something between them can't keep up." The ticket goes on
  Dana's whiteboard beside three projects: the kennel annex (250 m away), a backup internet line (the main line was cut
  last month), faster exam-room Wi-Fi. One question under all four: what does the signal travel on? Dana answers it the
  same way every time, with five questions (page 1).
- **Thread:** the whiteboard's four cards. Each is solved on the diagram where its idea is taught: exam room 4 in
  `categories` b6 (the wall jack says Cat 5 and a pair is broken: re-cabled with Cat 6, up at a gigabit); the annex
  across `annex` (fiber, single-mode), `connectors` (LC, polarity), `optics` (10GBASE-LR SFP+) and `plenum` (OFNP / CMP),
  every spec item added ON the shared AnnexMap where it belongs (on the conduit, at the panels, in the switches, on the
  ceiling); the backup line in `coax` (cable modem, F-type; one digger is very unlikely to cut both); the Wi-Fi in
  `wifi-std` b6 (Wi-Fi 6 APs on Cat 6a). The van (`sky`) is the chapter's last example. Between the open and the final,
  three of Dana's five questions are called back by name where they decide something (annex b0 "how far", plenum b0
  "what's nearby", wifi-bands b0 "does it move"), each as a small FiveQs-style chip for 2 s.
- **Docked cards:** while a scene works on a card, that card sits docked as a full-size one-line chip (Whiteboard
  `dock`), never as a scaled-down card.
- **Payoff (final):** the whiteboard returns with all four cards ticked, each with its answer, the AnnexMap complete with
  its labels on the drawing, and the five questions from the open lit one by one as the deciding facts are said.

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | Exam room four | 267 | choosing-media | `media-open` (new; Whiteboard, FiveQs) | — |
| 2 | title | Copper, Glass, and Radio | 10 | — | `title-icons` (reused; new Glyph kinds) | — |
| 3 | map | The chapter map | 106 | — | `part-map` (reused, single part) | — |
| 4 | plan | Class plan | 74 | — | `class-plan` intro (reused) | Labs 14–16 |
| 5 | twist | Why the wires twist | 288 | twisted-pair | `pair-twist` (new; PairRun, CableEnd) | — |
| 6 | categories | Categories set the speed | 425 | twisted-pair | `cat-ladder` (new; RowTable, LinkPath) | exam pin |
| 7 | plugs | RJ45 and RJ11 | 108 | twisted-pair | `rj-plugs` (new; Plug) | — |
| 8 | names | Reading 802.3 names | 238 | ethernet-standards | `name-decode` (new) | Lab 16 |
| 9 | budget | A hundred meters, and autonegotiation | 269 | ethernet-standards | `link-budget` (new; LinkPath) | Lab 16 |
| 10 | coax | Coax: F-type and BNC | 294 | coax | `coax-line` (new; CableEnd, Plug) | Lab 15 |
| 11 | fiber-light | Light in glass | 198 | fiber | `fiber-core` (new; FiberRun, FiberArc, CableEnd) | — |
| 12 | fiber-modes | Single-mode vs multimode | 492 | fiber | `fiber-modes` (new; FiberRun, Hallway, Swatch) | exam pin |
| 13 | annex | Which fiber for the annex? | 195 | fiber | `annex-fiber` (new; AnnexMap) | Lab 14 |
| 14 | connectors | SC, LC, ST, MPO | 424 | fiber-connectors | `fiber-plugs` (new; Plug, AnnexMap) | exam pin (new in v2) |
| 15 | optics | Transceivers: SFP and QSFP | 452 | transceivers | `optic-slots` (new; Optic, SwitchFace, RowTable) | exam pin, Lab 14 |
| 16 | dac | DAC and twinax | 280 | dac | `dac-rack` (new; Optic, CableEnd) | — |
| 17 | plenum | Plenum cable | 335 | plenum | `plenum-air` (new; Section) | exam pin |
| 18 | wifi-bands | Three Wi-Fi bands | 216 | wifi | `wifi-bands` (new) | — |
| 19 | wifi-std | The 802.11 standards | 404 | wifi | `wifi-table` (new; RowTable with band slots) | exam pin, Lab 16 |
| 20 | sky | Cellular and satellite | 496 | cellular-satellite | `sky-links` (new; OrbitView) | exam pin |
| 21 | final | Dana's whiteboard, done | 169 | compare | `media-final` (new; Whiteboard, AnnexMap, FiveQs) | — |
| 22 | homework | Homework | 166 | — | `class-plan` homework (reused) | Labs 14–16 |
| | | **total** (119 beats) | **≈ 5,906** | ≈ 39 min at 150 wpm · **≈ 35–38 min recorded** | | |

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
  as text ("yellow", "aqua", …), so a learner on any theme, or with colour blindness, reads the fact. Every swatch has a
  2-unit `--text-primary` outline so yellow and lime stay visible on light themes (Sunshine, Acid). Nothing else in
  the video uses fixed colours. (All five reviewers accepted the exception in round 1.)
- **Never scale text.** A `scale` prop (AnnexMap, LinkPath, rack) scales SHAPES only: every label is drawn outside the
  scaled group, at the scaled position, at full size (≥ 20 desktop / ≥ 19 phone units). There are no mini maps and no
  scaled-down cards: a card that waits in a corner is a Whiteboard `dock` chip, a far-away annex is a one-line strip.
- **Content text is never faint.** Content tags use `--text-primary` or `--text-secondary`; only things the narration
  says to ignore ("nobody remembers those") may sit dimmed.
- "Phone:" lines give the 540×675 layout (labels ≥ 19 units, full text colour for content, nothing within 24 units of
  the edge). A beat without a Phone line uses the scene's phone set with the same events.
- Nothing is drawn before its word; each beat moves one main thing at a time, secondary events are small (a tag, a
  pulse). Each scene's set is drawn from its first frame; an in-scene stage change fires on the beat's first cue word.

### Shared drawings (np-1-5.js)
Every drawing is linted ALONE (desktop + phone, every state, every label on) before any scene uses it, as 1.4 did with
DoorBuilding. v2 (round 1): no drawing scales its text (Conventions), the three ladder tables share one `RowTable`,
FiberRun is split in three, AnnexMap follows np-1-3.js `VpcMap`'s slot API, and Plug ports GuideDiagram.js
`ConnectorShape` so the video and the reading page draw the same connectors.

**Whiteboard** — Dana's board with four story cards `{ id, title, sub, o, hi, done, answer }` and an optional heading.
The card look reuses KIT `TicketCard` (1.1's ticket), so the two stories look like one world.
- Desktop: board x 40–600, y 70–480 (a thin frame, a "Dana's whiteboard" tab at its top-left, y 64); four cards 2 × 2,
  each 262 × 170, at (56,104), (322,104), (56,294), (322,294); card title 22 / 800 at +34, sub 19 / 600 at +62 (≤ 22
  characters per line, two lines max), `answer` (final) 19 / 700 at +98 and +122, ✓ badge at the card's top-right inside
  (+232, +28). The right panel x 620–920 is kept free for FiveQs.
- Phone: board x 24–516, y 70–390; cards 2 × 2, each 234 × 150, at (34,96), (272,96), (34,238), (272,238); title 21 at
  +32, sub 19 at +58, answer 19 at +88 / +112 (≤ 19 characters per line). FiveQs sit below the board (y 410–640). Card
  3's small ✕-on-a-line icon sits at the card's top-right corner (where its ✓ lands later), never after the sub.
- Cards: 1 "Exam room 4" / "only 100 Mbps"; 2 "Kennel annex" / "250 m away"; 3 "Backup internet" / "main line was cut";
  4 "Exam-room Wi-Fi" / "make it faster". A ticked card's red sub turns `--text-secondary` (red = a live fault).
- **`dock` state (new in v2, replaces every scaled corner card):** one full-size one-line chip (KIT `Pill`) holding a
  status mark (a red dot = open fault, a neutral dot = open project, ✓ = solved) and the card's dock text. Desktop:
  start-anchored at x 40, y 30–64, 20 units. Phone: end-anchored at x 506, y 30–62, 19 units. The card → chip morph may
  animate (the card shrinks while its text cross-fades into the chip line); the resting state is always the chip.
  Dock texts (all ≤ 34 characters ≈ 390 units with padding; phone x ≥ 116): card 1 "Exam room 4 · 100 Mbps" (the
  "100 Mbps" in red) → "Exam room 4 · 1 Gbps ✓"; card 2 "Kennel annex · 250 m"; card 3 "Backup internet · main
  line cut" (coax) and "Backup internet ✓" → "Backup internet ✓ · or: cellular ✓" (sky); card 4 "Exam-room Wi-Fi · make
  it faster".

**FiveQs** — the five questions as a column: icon (ruler, gauge, bolt + flame, walking tablet, coin + wrench) + text
("How far?", "How fast?", "What's nearby?", "Does it move?", "What does it cost?") + an optional note per row.
- Desktop x 640–920: rows at y 160 / 246 / 310 / 374 / 438 (text 22 / 800 at x 700; note 19 / 600 at +24; row 1 alone
  has a second note line at +46, which is why row 2 sits 86 below it). Notes ≤ 20 characters (≈ 213 units, x ≤ 913).
- Phone x 34–506: heading line at y 414, rows y 452 + 40 n (icon at x 52, text 21 at x 84, note 19 right-aligned at x
  506; last row at y 612; the row text ends by x ≈ 280, so notes ≤ 19 characters fit).
- States: `compact` folds the column into one badge "5 questions" (desktop (780, 470); phone (270, 630)); `fold` (final)
  folds it into a one-line "5 questions ✓" (desktop (780, 104); phone y 420); `chip: n` draws ONE row alone as a
  FiveQs-style chip for the mid-class callbacks (annex b0, plenum b0, wifi-bands b0; 2 s, then out).

**LinkPath** — one copper run end to end: switch · patch cord · patch panel · wall cable (the permanent link) · wall
jack · patch cord · PC. Props: per-segment label, highlight, length tag, state (ok / weak / bad), `x1` (right end,
default 900; segments scale in proportion), `stretch` (the wall segment grows by up to 60 units, pushing the jack, the
cord and the PC right; the part past the 90 m mark turns dashed red), `scale` (shapes only; labels stay full size).
- Desktop horizontal at a scene's `y`: switch x 60–150, cord 150–230, panel 230–262, wall cable 262–640, jack 640–668,
  cord 668–800, PC 800–900 (at `x1` 840 every x past 150 scales by 690 / 750). **Two label lanes** (20 units, each label
  centred on its segment): lane A at y−34 = "switch", "patch panel", "wall jack", "PC"; lane B at y−62 = "patch cord",
  "wall cable", "patch cord". **Two bracket tiers** below: tier 1 (segment brackets) at y+40 with labels at y+66; tier 2
  (whole path) at y+96 with its label at y+122.
- Phone vertical along x 150: switch y 110, cord 140–190, panel 190–210, wall cable 210–420, jack 420–436, cord 436–500,
  PC y 540; labels to the RIGHT at x 196–516 in one lane, at FIXED y positions (phone N7; "middle of the segment" put
  cord 1's second line on the panel label): switch 110, cord 1 144 / 166, panel 204, wall 315 / 339, jack 428, cord 2
  468 / 492, PC 540 (the second number is a bracket's label, the segment label's second line, 19 units); the whole-path bracket at x 34 and the segment brackets at x 64; the
  whole-path total is a one-line text at y 600 ("whole path ≤ 100 m"). No stretch on phones: the wall label changes
  instead. Nothing crosses a label.

**PairRun** — one twisted pair seen from the side (two wires, solid and dashed, as interleaved sine curves; `twist`
0 = two parallel straight wires, 1 = twisted, `tight` > 1 = more crossings), an optional jacket outline, an EMI source
(a motor icon with jagged noise strokes), and a receiver scope panel headed **"Receiver"** (19 / 800) with three
labelled traces ("Wire 1", "Wire 2", "Difference"), each label led by a 24-unit line sample in its wire's style (solid,
dashed, double), that can show a signal step, equal spikes, a clean or a leftover difference, and a "−" sign between
lanes 1 and 2 when the receiver subtracts. Desktop: pair x 100–700 at y 250 (amplitude 14, period 64; tight period 36),
motor at (400, 118), scope x 730–920, y 140–410 (heading at y 162, three 80-unit lanes from y 170, label 19 at the
lane's top-left, trace below it). Phone: pair x 40–500 at y 200, motor at (160, 104) (its strokes fall at x 110–210),
scope x 24–516, y 270–560 (heading y 292, three lanes of 86 from y 302: label 19 at x 40, trace x 200–500), tags y
590–640.

**CableEnd** — a cross-section (end view) of a cable: `kind` 'utp' (jacket ring + 4 pairs as 8 small discs, one solid
one dashed per pair), 'stp' (utp + a foil ring around the pairs), 'coax' (centre conductor, insulation ring, foil ring,
braid ring (dotted), jacket), 'twinax' (two conductors in one insulation oval, shared shield, jacket), 'fiber' (core,
cladding, coating, jacket; `core` 9 or 50 µm drawn to the 125 µm cladding's scale). Per-layer opacity `o.layer` so layers
ring in on their words; leader labels (`labels: [[layer, text]]`) with `labelSide`: 'right' (default desktop: one
30-unit lane each, from the ring's right edge to x ≤ 920; phone: a right lane x 330–516 with horizontal leaders) or
'below' (default phone; 19 units, 30-unit pitch, centred). Default r: desktop 90, phone 80.

**FiberRun**, **Hallway**, **FiberArc** — FiberRun was the riskiest drawing in v1 (motion: rays, pulses, smear, a bend
engine and the runners in one component), so it is three:
- **FiberRun** — fiber seen from the side: cladding band (desktop height 110, phone 90) with a core band (single-mode 14,
  multimode 60 / phone 12 and 50, exaggerated and labelled "not to scale" once per scene), `rays` (polylines reflecting
  off the core boundary at given angles; drawn as they travel, `p` 0..1), light `pulses` (bright dots that travel,
  `speed` 1 or 0.5), and a receiver strip at the right end showing arriving pulses (sharp, or smeared by `smear` 0..1,
  overlapping in red when they blur). Desktop x 80–880 (receiver strip x 800–880); phone x 30–510 (receiver strip x
  440–510). Two runs stack (top single-mode, bottom multimode) at desktop y 170 / 330, phone y 170 / 330.
- **Hallway** — the analogy drawn on the runs: the two cores morph into top-down hallways with floor tiles (narrow 40,
  wide 120 units tall on desktop; 36 / 100 on phones; cladding hidden), runners as 10-unit-radius dots with heads (9 on
  phones). Narrow: three runners in single file start 30 units apart and arrive exactly 30 apart. Wide: three start
  abreast and arrive spread out. Path brackets show the weaving path is longer.
- **FiberArc** — a static gentle arc of one run with a ray that follows the curve (fiber-light b1 only); no general
  bend engine.

**Plug** — connector end views ported 1:1 from GuideDiagram.js `ConnectorShape` (the connector-gallery look), drawn in
SVG at any scale: rj45 (8 slots, 8 contacts), rj11 (6 slots, 2–4 contacts), ftype (threaded ring, centre pin), bnc
(collar + two studs + centre pin), sc (square), lc (a clipped pair of small squares with latch tabs), st (round with a
key), mpo (wide, a row of 12 fiber dots and two guide pins; `rows: 2` = 24). Actions animate the latch: `screw` (thread
marks rotate), `twist` (collar turns 90° and clicks), `click` (slides 12 units and flashes), `latch` (tab presses).
Contacts / pins can be lit one by one (`lit` count). `silhouette` draws the plain outline only (connectors b1 «shape»).
Labels are drawn by the scene, below each plug in one lane.

**Optic** + **SwitchFace** — a transceiver seen from above: body (SFP 40 × 112, QSFP 64 × 120), a bail (pull tab) at the
front, the port face (LC duplex holes, an MPO slot or an RJ45 opening), and `lanes` (four stripes inside a QSFP that
light on "quad"). Its label is a separate tag beside the module (never text on the module body); "different makers"
are generic marks "Maker A" / "Maker B", never real logos. Small optics in icons use Glyph `optic`; Optic is only the
large module. SwitchFace = a switch faceplate: desktop x 120–840, y 120–200 with 8 copper ports (x 150–420), 4 SFP cages
(x 470–690) and 2 QSFP cages (x 730–820); phone x 24–516, y 110–180 with 4 copper ports, 3 SFP cages, 1 QSFP cage.
Optics slide into cages from below; DAC = two Optic ends joined by a cable with a "twinax" tag; AOC = the same with a
fiber line.

**AnnexMap** — the running thread: the clinic, the parking lot and the annex, with every spec item added ON it. Built
like np-1-3.js `VpcMap`: one `annexSlots(P)` function returns fixed slots for desktop and phone; each slot takes `o`,
`hi` and `lbl`; a `scale` prop scales the geometry and draws every lane label outside the scaled group at full size at
the scaled lane position; when `scale` < 1, `annexSlots(P)` keeps a 26-unit minimum pitch between lane labels, pushing
the lower one down (phone N13: the 28-unit pairs, cable 404 / 432 and annex optic 548 / panel 576, would be 19.6 apart
at 0.7 and touch). Linted at 1.0 and 0.7, every label on, desktop and phone.
- Desktop: ground line y 380. Clinic building x 40–270, y 150–380 with a closet inset (x 150–262, y 250–370: "closet
  switch" box at (206, 290), LC patch panel strip at (206, 340)). Parking lot x 270–650 (two parked-car icons at y 360).
  Conduit: a dashed line under the lot, y 410, x 206–706, with its fiber drawn inside when a scene says "fiber". Annex x
  650–920, y 170–380: a drop-ceiling line at y 232 (the plenum band y 176–232 with faint air arrows when `air` > 0),
  "annex switch" at (706, 300), an annex LC panel at (706, 350), the office desk at (870, 350). Label lanes (nothing
  else uses them): the ruler lane y 120 ("250 m", with a "100 m" tick for twisted pair at x 422); the cable lane under
  the conduit y 440 (centre x 456), ONE evolving label: "conduit" → "single-mode fiber (conduit)" → "single-mode fiber ·
  OS2 · OFNP" (≤ 30 characters; it ends ≥ 20 units above a LabStrip at y 456); building lanes inside each building above
  its switch (clinic y 214, annex y 262: "10GBASE-LR SFP+", nothing longer); the clinic panel tag at (206, 370) "LC"; the
  annex panel tag at (746, 356) "LC"; the ceiling tag inside the plenum band at (785, 206) ("CMP · OFNP"); "office desk"
  end-anchored at (912, 318); the desk-run tag end-anchored at (912, 376) ("Cat 6 · CMP"). The desk is never labelled
  with a lab device name.
- Phone (vertical): clinic box x 24–300, y 80–230 (closet switch (210, 150), panel (210, 205)); conduit vertical at x
  162 from y 230 to y 470 through a "parking lot" band (two car icons at x 70); annex box x 24–300, y 470–640 (ceiling
  line y 512, plenum band y 476–512, annex switch (110, 570), annex panel (210, 600), desk (240, 620) with "office desk"
  start-anchored at (40, 630)). Label lane x 320–516 to the RIGHT of everything, one label per fixed y: clinic optic 150,
  panel 205, ruler "250 m" 290 (with a bracket at x 312 from y 230 to 470), "100 m" tick drawn ON the bracket at y 326
  with its tag at y 326, "conduit" 368, cable labels 404 and 432 ("single-mode fiber", "OS2 · OFNP"), ceiling 494, annex
  optic 548, annex panel "LC panel" 576, desk run 610. Every label ≤ 17 characters at 19 units (≤ 196 units wide).

**Section** — a building cut-away for plenum: two floors, each with a drop ceiling below the floor slab (the plenum
band), a room below it, a wall cavity (double line), a riser shaft through both floors, an air handler box (a fan
inside it, its blades turn when air flows) with return-air arrows flowing through both plenum bands into it; cables
drawn as thick lines (≥ 26 units desktop / 24 phone) carrying a repeating 19–20-unit jacket print ("… CAT 6 · CM …").
- Desktop: floor 2 y 80–260 (plenum band 80–136), floor 1 y 280–470 (plenum band 280–336), wall cavity x 300, riser x
  760–820, air handler x 840–920, y 120–200. Floor 1 is drawn at THIS position from the first frame of the scene.
- Phone: a top band y 24–150 for the quote card / chip / ladder (x 24–400) and the air handler (x 420–516, y 24–80);
  floor 2 y 160–380 (plenum band 160–216), floor 1 y 400–640 (plenum band 400–456), wall cavity x 250, riser x 470–500;
  floor tags at x 300–460, plenum labels start-anchored at x 40 inside the plenum bands.

**OrbitView** — Earth as a broad arc (desktop circle centre (480, 1430), r 1040 → top at y 390; phone centre (270,
1620), r 1060 → top at y 560), a LEO band just above it (desktop y 330–350; phone y 500–520) with small satellite dots
that move, a GEO satellite far up (desktop (480, 76); phone (270, 96)) with a zig-zag scale-break on each leg and a
"not to scale" tag, faint star dots that can drift (the Earth's frame for "stays over one spot"), a dish on the van
(desktop (330, 392); phone (150, 562)) and a ground station (desktop (650, 392); phone (400, 562)). Leg paths van → GEO →
station and back. The arc draws in sky b3 before the van drives onto it.
- Desktop: distance counter x 40–300, y 60–140; GEO stopwatch x 760–920, y 60–140; LEO stopwatch UNDER it x 760–920,
  y 150–230; each stopwatch titled "GEO" / "LEO"; altitude tag "≈ 35,800 km" right of GEO (x 510–700, y 80).
- Phone: counters y 116–196 (distance x 24–224, GEO stopwatch x 340–516; at y 196 the legs are at x ≈ 244 / 298, both
  clear); LEO stopwatch x 380–516, y 206–270; GEO's "≈ 35,800 km" above it at (270, 60); "not to scale" start-anchored at
  (24, 60); LEO altitude tag centred at (275, 488) (end-anchored at 506 it would cross leg 2); the call window x
  260–516, y 250–390, then a one-line chip at (270, 624) on the Earth body.

**LabStrip** (reused from np-1-4.js, plus a two-line variant, Component change 4): every in-class lab pointer. Line 1 =
the title "Lab N · what you'll do" (19 / 800), line 2 = `sub` (19 / 600, `--text-secondary`), each typed on its own
cue; no item pills in this video. Desktop y 456–520 (h 64); phone y 570–640 (h 70; title from x 78, every line ≤ 40
characters ≈ 425 units). A scene that hosts a strip keeps y ≥ 560 free on phones.

**RowTable** (new, shared by `cat-ladder`, the optics family table and `wifi-table`): a multi-column ladder whose rows
type in on cues, with per-cell cues, sub-lines (19 units under the row), an outline / glow per column, and a phone form
of two lines per row. Optional `slots` (wifi-table): three small band boxes "2.4 · 5 · 6" per row that fill when the
row's band is named. One lint target instead of three bespoke tables (`header-fields` is a two-column field / value
table, so it does not fit).

**Swatch** — `Swatch({ x, y, name, fill })`: a fixed real-world fill, a 2-unit `--text-primary` outline and its colour
name printed beside it (the one exception to CSS variables; Conventions).

Reused small pieces: np-1-2.js `Glyph` 'ear' (fiber-light's eavesdropper), 'lock' (budget's hard-set port), 'modem'
(coax chain); `Appl` with the `disks` glyph (the SAN array in optics b4 and the storage server in dac b0); GuideDiagram.js
`channel-overlap` arch maths (wifi-bands b2: eleven arches, so the video and the reading agree); KIT `TicketCard`
(plugs b2 ticket, Whiteboard cards); `XBadge tone: 'neutral'` (exists).

New **Glyph** kinds (np-1-2.js, for title-icons and small icons): `twist` (two interleaved strokes), `coax` (concentric
rings), `fiber` (a line with a light dot), `optic` (a small module outline), `dish` (a satellite dish), `tower` (a cell
mast), `motor` (a motor with a spark), `tablet`, `star-topo` and `spine-leaf` (homework b3's next-class row).

---

### 1 · open — Exam room four (`media-open`, new; Whiteboard, FiveQs)
Set from frame 1: a small room drawing: a PC (with a network card drawn as a small tab under it) and, to its right, a
switch; the cable between them is a plain line through a wall jack. The X-ray viewer is a window above the PC (not on
its tiny screen).
- Desktop: room tag at (480, 60) centred; PC at (170, 250), wall jack at (440, 250), switch at (760, 250); X-ray viewer
  window x 60–300, y 92–200 (thumbnail left, bar and % 20 units); badges under each device in one lane (y 330); clock
  chip x 40–190, y 40–76; the CLI card x 560–920, y 380–470.
- Phone: room tag end-anchored at (506, 64); X-ray panel x 24–516, y 100–170 (thumbnail x 40–100, bar x 120–400, the %
  at x 420, "slow" end-anchored at x 506); PC at (110, 230), wall jack (270, 230), switch (430, 230); badges lane y 300;
  clock chip x 24–170, y 40–76; CLI card x 24–516, y 380–470.
- The X-ray bar creeps continuously from its first cue to the end of b1 (it IS the symptom: 3% → 9% → 12%).

b0 SAY: "Monday morning at Brightwater. In exam room four, a vet opens a patient's X-ray, and waits. And waits. The PC has a gigabit network card. The switch port is gigabit too. So why does the image crawl in like it's twenty years ago?"
- SHOW: «Monday» clock chip "Mon 8:40"; «four» the room tag "Exam room 4" types; «X-ray» the X-ray viewer opens with
  its progress bar at 0%; «waits» the bar creeps (3%); «waits#2→waits2» it creeps again (5%); «card» a "1 Gbps" badge
  under the PC; «too» a "1 Gbps" badge under the switch; «crawl» a small red "slow" tag on the bar (a real fault);
  «twenty» the bar reaches 9%.

b1 SAY: "Dana checks the switch. The port that leads to exam room four didn't connect at a gigabit. It came up at a hundred megabits, a tenth of what both ends can do. So something between them can't keep up. Hold on to that; we'll find it early in today's class."
- SHOW: «checks» the CLI card slides up: "Port to exam room 4"; «leads» a line highlights from the switch port to the room;
  «gigabit» its value slot shows "1 Gbps?"; «hundred» the slot settles on "100 Mbps" in red (the fault); «tenth» a tag
  "= 1/10"; «between» the line PC → jack → switch turns dashed with a "?" pill at the wall jack; «Hold» the "?" pill
  pulses; «early» a magnifier icon parks beside it. (The bar keeps creeping to 12%.)

b2 SAY: "That ticket goes on Dana's whiteboard, next to three projects Brightwater has this month. A new kennel annex, two hundred fifty meters across the parking lot, needs a network link. The clinic needs a backup internet line, because last month the main line was cut, and bookings stopped for a whole day. And the vets want faster Wi-Fi in the exam rooms."
- SHOW: «whiteboard» the clock chip and the CLI card fade; the room shrinks into Whiteboard card 1 ("Exam room 4 / only
  100 Mbps", its sub in red) as the board draws around it; «annex» card 2 "Kennel annex"; «fifty» its sub "250 m
  away"; «parking» a small car icon on card 2; «backup» card 3 "Backup internet"; «cut» its sub "main line was cut" with
  a small red ✕ on a line icon; «bookings» a small calendar on card 3 "bookings: 0"; «Wi-Fi» card 4 "Exam-room Wi-Fi /
  make it faster".
- Phone: the room shrinks into card 1 at (34,96); cards 2–4 at their slots; card 3's ✕-line icon at its top-right
  corner; the calendar + "bookings: 0" start-anchored on card 3's answer line (+88, empty until the final), so it
  never meets the card's title; nothing below y 390 yet.

b3 SAY: "Four jobs, and one question underneath all of them: what does the signal travel on? Copper, glass, or radio. That's called the transmission medium. And Dana picks it the same way every time, with five questions."
- SHOW: «Four→jobs» the four cards pulse in turn; «underneath» a heading types across the right panel: "What does the
  signal travel on?"; «Copper» a copper icon (MediaIcon copper, `mono`, drawn in text colours) under it; «glass» a
  fiber icon; «radio» a radio icon; «medium» its own line "= the transmission medium" under the icons; «five» the
  heading lifts to one line "The medium: five questions", the icons and the medium line fade, and five empty question
  slots draw.
- Desktop: heading two lines at y 92 / 118 (x 640–920); icons at y 166; "= the transmission medium" at y 214 (19 / 700);
  on "five" the heading sits at y 104 as one line at 20 units, start-anchored at x 628 ("The medium: five questions",
  ≈ 291 units, ends by x 919), and the slots draw at the FiveQs rows (y 160–438), so the compact badge at (780, 470)
  stays clear.
- Phone: the heading is one line at y 414; the three icons at y 470 with "= the transmission medium" under them at y 520;
  on "five" the icons and that line give way to the five slots (y 452–612).

b4 SAY: "How far? Every medium fades with distance, which is called attenuation, and twisted pair, the ordinary cable at every desk, stops at a hundred meters. How fast? What's nearby, like electrical noise, or a fire code? Does it move? A tablet that walks between rooms needs radio. And what does it cost, for the cable, the parts at each end, and the labor?"
- SHOW: FiveQs rows fill: «far» "How far?"; «attenuation» its note "attenuation"; «hundred→m100» a second note line
  "twisted pair: 100 m"; «fast» "How fast?"; «nearby» "What's nearby?"; «noise» a bolt and the note "noise"; «fire» a
  flame and the note becomes "noise · fire code"; «move» "Does it move?"; «walks» a tablet icon walks across the row;
  «cost» "What does it cost?"; «parts» a coin; «labor» a wrench joins it.
- Phone: rows at a 40-unit pitch from y 452; notes right-aligned at x 506 on the same row: "attenuation" "attenuation",
  then "hundred" "attenuation · 100 m" (19 characters; the spoken words name twisted pair); row 3 "noise · fire".
- Round-1 cues (panel round 1, built video; the builders set each event): «twisted→tp».

b5 SAY: "Keep those five in your pocket: almost every scenario question on this chapter is one of them in disguise."
- SHOW: «pocket» the five rows fold into the "5 questions" badge; «scenario» a "scenario questions" tag on the badge;
  «disguise» the badge flips once (a small mask icon on its back face) and settles.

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

b0 SAY: "Here's the map for today: one class, and a full one, because this chapter is a shopping guide. It's packed with names and numbers. Nobody keeps them all after one viewing, so I'll tell you which ones to memorize, and give you a trick for the hardest."
- SHOW: «map→here» the card + "You are here"; «full→mins» "about N min" fades in; «packed→preview» the eleven items
  fade in at 35%, 0.5 s apart (5.5 s); «viewing» an aside tag "normal: nobody keeps it all" (teacher N5: no tick beside
  "not all"; desktop at (920, 72) right-anchored, phone (270, 592) inside the card under the items); «memorize» the
  aside becomes "★ what to memorize"; «trick» it becomes "★ what to memorize + tricks"; all out on the next beat's
  "copper". Build note (phone C4): part-map's `aside` alias holds one text, so the three texts are three `tags` entries,
  each with an `out` cue (no code change).
- Phone C4 settled by arithmetic: the pill at pAt (270, 592) is box y 574–604; the last item's baseline is y 560
  (bottom ≈ 565) and the card ends at 618, so it clears both; the widest text spans x 113–427.

b1 SAY: "We start with copper: why the wires twist, the categories, and the plugs. Then the names of the Ethernet standards, and coax. Then glass: single-mode and multimode fiber, and its connectors. Then the modules that plug into switches, the short copper cables inside a rack, and the fire rating on cable. And last, the air: Wi-Fi, cellular, and satellite."
- SHOW: «copper→out» the aside tag fades; items to full on their words: «twist→i1», «plugs→i2», «Ethernet→i3», «coax→i4», «multimode→i5»,
  «connectors→i6», «modules→i7», «rack→i8», «fire→i9», «Wi-Fi→i10», «satellite→i11».

### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l14', 'l15', 'l16', 'quiz']; labSlots { cue: 'three', numCue: 'order', chainCue: 'saved' };
labDesc (≤ 30 chars, shared with homework): { 'ch1-5-across-the-parking-lot': 'Fiber to the annex',
'ch1-5-the-backup-line': 'The coax backup line', 'ch1-5-reading-the-nameplates': 'Speeds, standards, Wi-Fi' }.
Rows: desktop 6 × 54 = 324 ≤ 396; phone 6 × 80 = 480 ≤ 522 (lab rows two lines: "~45 min · Fiber to the annex" /
"opens brightwater-1-4-watch.pkt"). The quiz row shows "Chapter quiz" until "eighty" types "80% finishes the chapter": ClassPlan draws a row's
sub with the row, so this needs `subCues: { quiz: 'eighty' }` (Component change 8, phone N12c; built, not accepted as
an early sub).

b0 SAY: "And here's how it works. This video is today's class. Afterwards, your homework is the chapter's twelve pages."
- SHOW: «video→today» today's row highlighted; «twelve→p» the pages row "Read pages 1–12".

b1 SAY: "Then three labs in Packet Tracer, in order, each one opening the file the last one saved. Lab fourteen, Across the Parking Lot, runs fiber to the annex. Lab fifteen, The Backup Line, connects the cable modem. Lab sixteen, Reading the Nameplates, surveys every link's speed. Then the chapter quiz, where eighty percent finishes the chapter."
- SHOW: «three» three dashed lab-row outlines; «order» they get numbers 1–3; «saved» chain arrows link them; «fourteen→l14»,
  «fifteen→l15», «sixteen→l16» fill the rows (desktop right side "~45 min · opens brightwater-1-4-watch.pkt" etc.);
  «quiz» the quiz row "Chapter quiz"; «eighty» its description "80% finishes the chapter".

### 5 · twist — Why the wires twist (`pair-twist`, new; PairRun, CableEnd)
Set from frame 1: an empty jacket outline lying across the frame (the PairRun's jacket only, desktop y 250, phone y 200).

b0 SAY: "Let's start with the cable you'll touch most: twisted pair. Almost every desk, phone and access point connects with it. Cut one open, and inside you'll find four pairs of thin copper wires, and each pair is twisted around itself."
- SHOW: «twisted» the jacket gets the tag "Twisted pair" (desktop above it at (400, 206); phone end-anchored at (506,
  160)); «desk» a desk PC icon plugs into the jacket's left end; «phone» a desk phone icon joins; «access» an AP icon
  joins (the three stack at desktop x 40–90 / phone along the top y 60); «Cut» a CableEnd 'utp' opens beside the jacket
  (desktop (560, 400) r 70, below the jacket; phone (270, 400) r 80) showing only the jacket ring; «four» four pairs
  (eight discs) pop in pair by pair; «copper» the discs fill; «itself» one pair slides out of the jacket and twists
  (PairRun `twist` 0 → 1).

b1 SAY: "Why twist them? Let me show you the trick, because it comes back later today. Each pair carries one signal as a difference between its two wires: one goes up while the other goes down. The receiver only cares about that difference."
- SHOW: «trick» the CableEnd, the "Twisted pair" tag and the three device icons fade (the tag would sit in the EMI
  strokes' path); the twisted pair alone runs the width (desktop x 100–700; phone x 40–500); «signal» the scope panel
  draws its three empty lanes "Wire 1 / Wire 2 / Difference", each label led by its line sample (solid, dashed,
  double); «difference» a signal step enters the pair from the left; «up» lane 1 rises; «down» lane 2 falls;
  «receiver→rxhead» the panel's heading "Receiver" types; «cares» lane 3 shows a clean step twice as tall ✓.

b2 SAY: "Now a motor starts up next to the cable, and its electrical noise, called EMI, hits the pair. Because the wires are twisted, they keep trading places, so the noise hits both of them almost equally. Both wires jump by the same amount, and when the receiver takes the difference, the noise cancels out."
- SHOW: «motor» the motor icon appears above the pair (desktop (400, 118); phone (160, 104)); «EMI» jagged strokes leave
  it with the tag "EMI"; «trading» the pair's crossing points tick one by one along the run; «equally» the strokes hit
  both wires at each crossing; «jump» lanes 1 and 2 each show the same spike; «receiver→rx» a "−" sign draws between
  lanes 1 and 2; «cancels» lane 3 stays clean, a ✓ burst.

b3 SAY: "Untwist them, and one wire sits closer to the motor than the other, so the noise doesn't cancel. That's why tighter, more precise twists let a cable carry faster data."
- SHOW: «Untwist» the pair straightens into two parallel wires, the solid one nearer the motor; «closer» lane 1's spike
  grows taller than lane 2's; «cancel» lane 3 shows a leftover spike with a small red "noise left" tag (a fault);
  «tighter» the pair twists again with a tighter twist (more crossings); «faster» a tag "tighter twists → faster".

b4 SAY: "Most twisted pair is UTP: unshielded twisted pair, where the twisting is its only protection. Shielded cable adds a layer of foil or braided metal around the pairs, for places full of electrical noise, like beside an X-ray machine's power supply; fiber, coming later, ignores that noise completely."
- SHOW: «UTP» the scope, the pair, the motor and its strokes fade together (0.4 s) while the CableEnd returns large
  (desktop (300, 300) r 110; phone (270, 300) r 100) labelled "UTP: unshielded"; «only» its pairs glow; «Shielded» a
  foil ring draws around the pairs (CableEnd 'stp'), label "shielded"; «foil» the ring's tag "foil"; «braided» a dotted
  braid ring outside it, tag "braid"; «electrical» noise strokes come in and bounce off the shield; «X-ray» an X-ray
  power-supply icon appears at the strokes' source (desktop (90, 300), left of the ring, strokes running right; phone
  (80, 170), upper left, strokes running down-right into the ring); «fiber→fib» a small fiber glyph with the tag
  "fiber: ignores it" (desktop: the glyph at (90, 380) with the tag on two lines centred under it, "fiber:" / "ignores
  it" at y 408 / 430, clear of the ring; phone: end-anchored at (506, 170)).
- Desktop: leader labels run right from the ring (x 410–920), clear of the X-ray icon on the left.
- Phone: labels stacked under the ring at y 426 / 454 / 482 / 510 ("UTP: unshielded" → "shielded", "foil", "braid",
  then b5's "STP · FTP"), all centred (the first line's top clears the ring's bottom at 400).

b5 SAY: "You'll see it written STP, shielded twisted pair, or FTP for foil, and those letters have nothing to do with file transfer, or with Spanning Tree, a switch feature you'll meet in chapter two."
- SHOW: (split from b4 in v3, teacher N3: one idea per beat; the words are the same, reordered per beginner N2 so "or
  with file transfer" no longer dangles after "chapter two") «STP» a label "STP = shielded twisted pair"; «FTP» it adds
  "· FTP (foil)"; «nothing» an amber tag starts "≠"; «transfer» it reads "≠ file transfer"; «Spanning» it adds "· ≠
  Spanning Tree"; «chapter» it adds "(chapter 2)".
- Desktop: the amber tag one line centred at (300, 440) ("≠ file transfer · ≠ Spanning Tree (chapter 2)", ≈ 504
  units, x 48–552).
- Phone: the amber tag on two lines, centred: y 590 "≠ file transfer", y 618 "≠ Spanning Tree (chapter 2)" (45
  characters on one line would break both margins).

b6 SAY: "One catch: the shield must be connected to ground, normally at the patch panel, the strip in the network closet where the wall cables end. A shield that isn't continuous end to end, and bonded to ground, the electrical path that drains the noise away, can collect noise instead of blocking it."
- SHOW: «catch» the amber tag fades; «ground» a ground wire runs from the shield ring down to a small patch panel icon
  with a ground symbol (desktop panel at (300, 470), below the ring; phone (440, 420)); «panel» its label "patch panel"
  (desktop start-anchored at (350, 476); phone centred at (440, 452)); «closet» a closet outline draws around the panel
  and its label, tagged "closet: where wall cables end" (desktop start-anchored at x 510, y 476, so it clears the "patch
  panel" label (x 350–467); phone in the y 570 lane); «continuous→grounded» the ground wire breaks (dashed) and noise strokes start
  sticking to the shield ring; «collect» a red "no ground: collects noise" tag (a fault; desktop centred at (700, 420);
  phone y 610); «blocking» the wire reconnects and the strokes fall away ✓.
- Phone: the tags in the lane y 560–640, one per line (closet tag y 570, red tag y 610).
- Round-1 cues (panel round 1, built video; the builders set each event): «bonded», «drains».

### 6 · categories — Categories set the speed (`cat-ladder`, new; RowTable, LinkPath)
Set from frame 1: an empty ladder table (RowTable) with four headers: "Category · Tested to · Speed · Distance".
- Desktop: table x 60–900; header y 92; rows y 140 + 48 n (Cat 5 at the TOP, Cat 8 at the bottom, in the order they
  are named; Cat 7 slides in between 6a and 8 in b3); columns at x 80 (category, 24 / 800), 270 (frequency), 450 (speed),
  690 (distance); sub-lines (19 units) sit under their row at x 80; a ★ tag sits end-anchored at x 900 on its row's
  sub-line.
- Phone: header y 104 (19 units: "Cat · MHz · Speed · Reach"); rows y 150 + 62 n, each two lines: line 1 the category
  (22 / 800, x 32) + speed (x 300) + distance (x 506, right-aligned); line 2 (19, x 32) the frequency and the row's tag
  (≤ 36 characters). A one-line note lane at y 600 takes the longer tags, one at a time (each replaces the last).

b0 SAY: "Twisted pair is sold in categories, Cat for short. Each one is tested to carry a higher frequency. Frequency is how many times per second a signal can change, measured in hertz, and a megahertz is a million changes a second. More changes per second leave room for more bits."
- SHOW: «categories» the headers draw; «Cat» a "Cat = category" tag on the first header; «tested» the "Tested to"
  header glows; «Frequency#2→freq» the sine sample draws; «change» a dot marks each change on the wave; «hertz» the tag
  "changes per second = hertz (Hz)"; «million» "1 MHz = 1,000,000 / s"; «bits» the wave doubles its cycles and bit
  marks "1 0 1 1 0 …" ride on it.
- Desktop: the sine sample uses the empty row area (wave x 300–860, y 190–300; its two tags centred at x 580, y 340 and
  372, 20 units), clear of the header row. Phone: the sample sits in the empty rows area (y 200–280), its tags at y 310
  / 340. It fades on the next beat's first cue.

b1 SAY: "Here's the ladder the exam uses. I want you to watch the speed and distance; the megahertz only explains why. Cat 5: a hundred megahertz, and on the exam, a hundred megabits."
- SHOW: «ladder» the sine sample fades; «speed→watch» the Speed and Distance headers outline; «megahertz» the "Tested
  to" header dims to 60%; «5→r5» row "Cat 5"; «hundred» its "100 MHz"; «megabits» its "100 Mbps" with the sub-line
  "exam rule".
- Phone: Cat 5 line 1 "Cat 5 · 100 Mbps" (+ distance later), line 2 "100 MHz · exam rule".

b2 SAY: "Cat 5e, the enhanced version: still a hundred megahertz, but tested to stricter noise limits between the pairs, because gigabit sends on all four pairs at once. That's the minimum for any new gigabit run. Cat 6: two hundred fifty megahertz, also a gigabit."
- SHOW: (split from b1 in v3, teacher N6: the framing and Cat 5 first, then 5e and 6) «5e→r5e» row "Cat 5e"; «enhanced»
  sub-line "e = enhanced"; «stricter» it adds "· stricter limits"; «gigabit» its "1 Gbps"; «four→all4» the sub-line adds
  ", 4 pairs"; «minimum» a ★ tag "★ new-gigabit minimum"; «6→r6» row "Cat 6"; «fifty» its "250 MHz"; «also» its "1 Gbps".
- Phone: Cat 5e line 1 "Cat 5e ★ · 1 Gbps", line 2 "100 MHz · e = enhanced"; the note lane y 600: "stricter limits: all
  4 pairs at once", replaced on "minimum" by "★ the minimum for new gigabit runs"; Cat 6 line 2 "250 MHz".

b3 SAY: "Now the part people mix up. Cat 6 can carry ten gigabits, but only to fifty-five meters. For ten gigabits across the full hundred meters, you need Cat 6a, the augmented version, at five hundred megahertz. So a ten-gig access point eighty-five meters away needs Cat 6a. And at the top, Cat 8, for data centers: twenty-five or forty gigabits, but only thirty meters."
- SHOW: «mix» an amber "mix-up" tag on the Cat 6 row (phone: in the y 600 lane, replacing the ★ note); «ten» Cat 6's
  sub-line "10 Gbps only to 55 m" types (amber); «fifty-five» "55 m" rings; «full» a ghost "100 m" cell appears at the
  distance column of the next, still empty row; «6a→r6a» that row fills "Cat 6a" with "10 Gbps", and the ghost cell
  becomes its "100 m"; «augmented» its sub-line "a = augmented"; «five» "500 MHz"; «eighty-five» a small AP icon on the
  6a row with "AP at 85 m"; «8→r8» row "Cat 8" with "2,000 MHz" in the Tested-to cell; «data» sub-line "data centers";
  «forty» "25 / 40 Gbps"; «thirty» "30 m".
- Phone: Cat 6 line 2 "250 MHz · 10 Gbps only to 55 m" (amber part from "ten"); Cat 6a line 2 "500 MHz · a = augmented
  · AP 85 m" with the AP icon at x 490; Cat 8 line 2 "2,000 MHz · data centers".

b4 SAY: "Memory trick: every twisted-pair category stops at a hundred meters, except Cat 8 at thirty. The letters mean better: e for enhanced, a for augmented. Cat 7 exists too: shielded, ten gigabits to a hundred meters, but it's rarely installed in the U.S. For ten gig at a hundred meters, the answer you want is Cat 6a. I've left the rest to the reading."
- SHOW: «trick» the distance column outlines; «hundred→h100» the distance cells of Cat 5, 5e and 6 fill "100 m" and all
  four "100 m" cells glow (the rule is spoken here, so the cells fill here); «thirty→t30» Cat 8's "30 m" rings;
  «letters» the "e" and "a" sub-lines glow; «7» a row "Cat 7 · 10 Gbps · 100 m" slides in between 6a and 8 (in
  `--text-secondary`: a reading-only row); «shielded» its sub-line "shielded"; «installed» it adds "· rare in the
  U.S."; «answer→min10» the Cat 6a row highlights; «6a→star6a» a ★ tag on it "★ minimum for 10 Gbps · 100 m";
  «reading» Cat 7's sub-line adds "· page 2".
- Phone: Cat 7 line 1 "Cat 7 · 10 Gbps · 100 m", line 2 "shielded · rare in the U.S. · page 2"; Cat 8 shifts to
  y 460 (line 2 at 486), still above the lane; the 6a ★ goes in the y 600 lane: "★ 10 Gbps · 100 m minimum: Cat 6a".

b5 SAY: "One more habit: a link is only as fast as its weakest part. And the cable run includes everything: the cable in the wall, which ends on a patch panel in the closet; the jack at the desk; and the short patch cords at each end."
- SHOW: «habit» the table fades out (desktop and phone) and a LinkPath draws (desktop y 340; phone the vertical layout
  from y 110); «weakest» one segment dips (a narrower stroke); «everything» the whole path glows once; «wall» the wall
  cable's label "wall cable" (lane B); «panel» "patch panel" (lane A); «closet→cl4» a closet outline around the switch
  and the panel; «jack» "wall jack" (lane A); «cords» both "patch cord" labels (lane B). Every part the narration names
  gets its label; a glow alone doesn't tell a beginner which part is which.

b6 SAY: "So, exam room four, and Dana's second question: how fast? The wall jack's label says Cat 5: that wing was cabled twenty years ago. For the exam, stop there: Cat 5 means a hundred megabits. But in the field, Dana also tests the cable, and one of its four pairs is broken, so the ports fell back to a hundred, which needs only two pairs; gigabit needs all four. She re-cables the run with Cat 6, and the port comes up at a gigabit."
- SHOW: «four→room4» Whiteboard card 1 docks as its chip "Exam room 4 · 100 Mbps" (Whiteboard `dock`; desktop top-left,
  phone top-right); the LinkPath's PC becomes "Exam room 4" and its switch end shows "100 Mbps" in red; «label» ONE tag
  "Cat 5" on the wall-cable segment, with a leader to the jack; «twenty» a small "cabled ~20 years ago" tag; «exam#2→examrule»
  a pill "Exam: Cat 5 = 100 Mbps"; «field→real» a second pill starts "Field:"; «also→designed» it completes "Field: gigabit can run
  on good Cat 5"; «tests» a cable tester clips to the jack; «broken» a small 4-pair cross-section beside the tester
  shows the pair labelled "pins 7–8" with a red ✕ (a fault; a pair only gigabit uses, so 100 Mbps still works; no pair
  number, no colour name); «two» "100 Mbps: pins 1-2, 3-6" under it; «all» "1 Gbps: all 4 pairs"; «re-cables» that same
  wall tag changes "Cat 5" → "Cat 6" (amber change); «comes» the port's link light starts blinking; «gigabit#2→fixed»
  the switch end shows "1 Gbps ✓" and the chip becomes "Exam room 4 · 1 Gbps ✓" with a burst (chime on `fixed`). Both
  pills stay on screen to the end of the beat: neither claim is withdrawn.
- Desktop: the chip at x 40, y 30–64; the two pills stack at x 60–520, y 110 / 160; the "Cat 5" wall tag under the wall
  segment at (451, 384) with a leader up to the jack, and "cabled ~20 years ago" under it at (451, 410) (lane B at y
  278 keeps "wall cable"; tier 1 is unused in this scene); the tester's cross-section at (780, 150) r 40 with its two
  lines under it (y 214 / 238); the LinkPath stays at y 340.
- Phone: the LinkPath becomes a column at x 90 (y 120–470; `scale` 0.8 on the shapes, labels stay 19) and its segment
  labels fade except the wall tag (start-anchored at (127, 286)), with "cabled ~20 years ago" as its second line at
  (127, 308); the pills stack in the band x 160–516 at y 190 ("Exam: Cat 5 = 100 Mbps") and y 236 ("Field: good Cat 5
  can do 1 Gbps", 31 characters: "good" stays, as on desktop); the cross-section at (330, 430) r 40 with its "pins 7–8
  ✕" leader label at x 375–481, y 430, and its two lines at y 520 / 548.
- Round-1 cues (panel round 1, built video; the builders set each event): «fast→howfast», «fell→fellback».

b7 PIN exam SAY: "On the exam: Cat 5 means a hundred megabits. Cat 5e and Cat 6 carry a gigabit to a hundred meters. Cat 6 carries ten gigabits only to fifty-five meters, Cat 6a ten the full hundred, and Cat 8 twenty-five or forty, but only to thirty."
- The longest pin (≈ 45 words): CHECK it fits the phone pin card in the first capture (1.4's pins of this length did).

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
- SHOW: «help-desk» a two-line ticket (KIT `TicketCard`, 1.1's look) "Desk has no network" (desktop x 40–420, y 36–104;
  phone x 24–516, y 36–104);
  «fits» the RJ11 starts sliding toward the RJ45; «Ethernet→jack» the RJ45 turns into a wall-jack outline (an RJ45 socket
  with its 8 pins) as the RJ11 slides into it; «click» a
  click flash; «middle» only the jack's four middle pins touch (glow); «nothing» a red ✕ on the ticket (a fault);
  «bend» the outer pins tilt (amber); «cord» the RJ11 gets a tag "phone cord"; «culprit» a magnifier settles on it; the
  ticket's red ✕ is REPLACED by a ✓ and its second line types "phone cord in the network jack" (never a ✕ and a ✓ on
  one ticket).

### 8 · names — Reading 802.3 names (`name-decode`, new)
Set from frame 1: an empty name plate (a long rounded box) in the centre (desktop x 180–780, y 120–200; phone x 40–500,
y 130–200).

b0 SAY: "Ethernet's rules come from a family of standards called 802.3, written by the IEEE, the engineering group behind Ethernet and Wi-Fi standards. Each version adds letters after 802.3, like 802.3ab, and nobody remembers those. What you do need to read is each standard's short name, because the name tells you exactly what it is."
- SHOW: «802.3» a title above the plate "IEEE 802.3 · Ethernet"; «IEEE» the "IEEE" part glows with a tag "writes the
  Ethernet + Wi-Fi standards"; «letters» the IEEE tag fades and dimmed tags "802.3ab · 802.3an · 802.3ba …" fan out
  under the plate (in `--text-secondary`: the narration says to ignore them); «nobody» they fade; «read» the empty
  plate glows; «name» it fills with "10GBASE-SR" (mono 56 desktop / 44 phone).
- Phone: the IEEE tag at y 240 (it fades on "letters"); the dimmed tags at y 250–300.

b1 SAY: "Take 10GBASE-SR apart. The number up front is the speed: ten gigabits. BASE means baseband: one signal uses the cable's whole capacity, instead of splitting it into many channels the way cable TV does. And the letters after the dash name the medium."
- SHOW: «apart» the plate splits into three blocks "10G | BASE | -SR" with gaps; «speed» under block 1 "speed: 10 Gbps";
  «baseband» under block 2 "baseband"; «capacity» a small picture under it: one wide lane "one signal"; «channels» beside
  it, the same lane split into five thin lanes; «TV» their label "broadband (cable TV)"; «letters→dash» block 3 glows;
  «medium» under it "medium".
- Desktop: block labels at y 236; the lane pictures under blocks 2 and 3 at y 270–330.
- Phone: the three blocks stack under the plate at y 240 / 330 / 420, each label to its right; the baseband picture at
  y 480–580 (one wide lane x 40–240 "one signal", five thin lanes x 300–500, "broadband (cable TV)" under them at y 600).

b2 SAY: "T means twisted pair, as in 1000BASE-T. On fiber, the first letter after the dash is the reach. S is short: a few hundred meters. L is long: up to about ten kilometers. E is extended: forty kilometers. And short and long even use different kinds of fiber; you'll see why in a few minutes."
- SHOW: «T» the lane pictures fade and a row "T = twisted pair" types; «1000BASE-T→eg1» its example "· 1000BASE-T";
  «fiber» a tag "on fiber:" starts the next row; «reach» a reach ruler draws (log-spaced, "not to scale"); «S» marker
  "S = short · a few 100 m"; «L» marker "L = long · up to 10 km"; «E» marker "E = extended · 40 km"; «kinds» a small tag
  "S and L: different fiber (soon)"; «minutes» the tag gets a small clock icon.
- Desktop: T row at y 300; "on fiber:" at (120, 360); ruler x 120–860 at y 420; marker labels alternate: S above
  (start-anchored at its tick), L below (centred), E above (end-anchored at x 900, so it stays in frame); the "kinds" tag
  centred at (420, 490).
- Phone: on the first cue the three blocks shrink back into the plate (y 130–200) with their labels in one line under it
  (y 228); the T row at y 280; "on fiber:" at y 330; the ruler at y 470 carries only the tick letters "S", "L", "E"
  (22 / 800) above their ticks and the short distances under them ("100s m", "10 km", "40 km"); the words go in a
  start-anchored legend at x 40: y 530 "S" "S = short", y 560 "L" "L = long", y 590 "E" "E = extended"; the "kinds" tag
  + clock at y 630.

b3 SAY: "Two more details. A number at the end counts lanes, separate paths whose speeds add up, so SR4 uses four fibers each way. And a C means twinax copper, which you'll meet later today."
- SHOW: «details» the decode blocks pulse once; «lanes» the -SR block gains "4" with four arrows inside it each way
  ("4 + 4"); «four» the arrows light one by one, both directions; «C» a row "C = twinax copper" (full text colour;
  desktop on the T row's line, start-anchored at (520, 300), clear of the ruler's labels; phone y 390); «later» it gets
  "(later today)".

b4 SAY: "Now let's read a few together. 1000BASE-T: one gigabit on twisted pair. 10GBASE-T: ten gigabits on twisted pair, which means Cat 6a for the full hundred meters. 10GBASE-LR: ten gigabits, long reach, ten kilometers. And 10GBASE-ER: forty kilometers. And 1000BASE-SX and LX follow the same letters: multimode and single-mode. In Lab sixteen, you'll write the 802.3 name of every link in the clinic."
- SHOW: (split from b3 in v3, teacher N6) «together» the decode blocks, the T row, the "on fiber" tag and the C row fade,
  the ruler slides up to the top (desktop y 130; phone y 110, tick letters and short distances only, its legend fades)
  and a reading list fills the space under it: «1000BASE-T» "1000BASE-T → 1 Gbps · twisted pair"; «10GBASE-T»
  "10GBASE-T → 10 Gbps · twisted pair"; «6a» it adds "· Cat 6a for 100 m"; «10GBASE-LR» "10GBASE-LR → 10 Gbps · long ·
  10 km" with its marker on the ruler glowing; «10GBASE-ER» "10GBASE-ER → 40 km" and the E marker glows; «sixteen» a
  LabStrip "Lab 16 · name every link"; «clinic» its sub "the 802.3 name of each clinic link".
- Desktop: reading list x 60–900, rows y 220 + 58 n (last at 394); the LabStrip at y 456–520.
- Phone: reading list rows y 210 + 70 n, two lines each: line 1 the name in mono 22 ("10GBASE-T"), line 2 (19) "10 Gbps ·
  twisted pair · Cat 6a" ("1 Gbps · twisted pair", "10 Gbps · long · 10 km", "10 Gbps · extended · 40 km"); the
  LabStrip at y 570–640.
- Round-1 cues (panel round 1, built video; the builders set each event): «1000BASE-SX→sxlx», «multimode→sxmm».

### 9 · budget — A hundred meters, and autonegotiation (`link-budget`, new; LinkPath)
Set from frame 1: the LinkPath from categories b5 (lane labels, no story labels), desktop y 220 with `x1` 840 (so the
95 m stretch in b1 stays in frame), phone vertical.

b0 SAY: "Every twisted-pair standard stops at a hundred meters or less, and that hundred covers the whole path from the switch to the device. The cabling standards split it: up to ninety meters of solid-core cable in the walls, where each of the eight wires is one stiff strand of copper, called the permanent link, plus up to ten meters of flexible patch cords, for both ends together."
- SHOW: «hundred» the tier-2 bracket over the whole path "100 m" (desktop y 316, label y 342; phone the bracket at x 34
  and the line "whole path ≤ 100 m" at y 600); «whole» the path glows end to end; «split» the tier-1 band draws two
  empty sub-brackets (wall, cords); «ninety» the wall bracket "≤ 90 m"; «stiff» the wall cable's lane-B label becomes
  "wall cable · solid core"; «permanent» the wall bracket's label "≤ 90 m · permanent link"; «ten» brackets over both
  cords "≤ 10 m in total"; «flexible» both cord labels become "flexible cord"; «together» the two cord brackets glow
  together.
- Desktop: tier 1 (segment brackets) at y 260 with labels at y 286; tier 2 at y 316 with its label at y 342.
- Phone: segment brackets at x 64; each bracket's label is its segment label's second line in the right lane (cord 1
  "≤ 10 m (both cords)", wall "≤ 90 m · permanent link", cord 2 "≤ 10 m (both cords)"); no "+" across the wall: on
  "together" the two cord lines glow together.
- Round-1 cues (panel round 1, built video; the builders set each event): «walls».

b1 SAY: "So a desk that's ninety-five meters of wall cable away is out of budget before you add a single patch cord. The fix is a closet closer to the desk, or fiber."
- SHOW: «ninety-five» desktop: the wall segment stretches (LinkPath `stretch`; the jack, cord and PC move right by up to
  60, the part past the 90 m mark dashed red) and its bracket reads "95 m"; phone: no stretch, the wall's second line
  changes "≤ 90 m" → "95 m"; «budget» a red ✕ "over budget" on it (a fault in the design); «closet» an option tag
  "closet closer to the desk" with a small switch icon midway; «fiber» a second option tag "fiber".
- Desktop: the two option tags at y 400 (x 180 and 620), under the tier-2 label. Phone: the fixes type at y 600,
  replacing the total: "fix: closet closer · or fiber", with the small switch icon at the wall's middle.

b2 SAY: "Now, speed and duplex. Full duplex means a link sends and receives at the same time; half duplex means it takes turns. When you plug in a cable, the two ports advertise what they can do, and pick the best that both support. That's autonegotiation. It's why a gigabit switch port and an old hundred-megabit printer settle on a hundred, full duplex, with nobody configuring anything."
- SHOW: «duplex» the LinkPath slides up and fades; two ports face each other: a switch port (desktop (200, 300); phone
  (130, 300)) and a printer (desktop (760, 300); phone (410, 300)); «Full» a two-way arrow between them "full duplex:
  both ways at once"; «half» the arrow alternates "half: take turns" (and keeps alternating through the beat);
  «plug» a cable plugs into both ports with a small flash; «advertise» each port sends a card upward (switch "I can:
  10 / 100 / 1000 · full, half"; printer "I can: 10 / 100 · full, half"; desktop cards y 120–180, phone y 120–200
  stacked, start- / end-anchored); «best» the common best "100 · full" rises between them ✓; «autonegotiation» its
  label; «printer» the printer's label; «nobody» tag "no configuration".
- Phone: the arrow label at y 340, "100 · full ✓" at y 250, "autonegotiation" at y 380, "no configuration" at y 420;
  the printer's label above it at (410, 268) (below it would hit the arrow label).

b3 SAY: "Here's the trap. If someone hard-sets one end, say the switch port, to a hundred full duplex, and leaves the other end on automatic, the hard-set port stops advertising. The automatic side can still sense the speed, but it has no duplex information, so it assumes half. It thinks it must take turns, so when both sides send at once, it thinks two senders collided, the way two people talking over each other garble the line, and it stops and resends: slow transfers and errors. That's a duplex mismatch."
- SHOW: «trap» an amber "trap" tag; «hard-sets» a lock icon (Glyph 'lock') on the switch port; «full→setfull» its card
  becomes "set by hand: 100 / full"; «automatic» the printer's card "auto"; «stops» the switch's card fades with a
  neutral ✕ ("not advertising"); «speed» the printer's card "speed: 100 ✓ (sensed)"; «half→assume» its "duplex: half?"
  (amber); «turns» a small "takes turns" tag on the printer side; «both→bothsend» frames from both sides meet in the
  middle with small red sparks (a fault); «collided→collision» the printer side's tag "collision? stop, resend"; «errors» an
  error counter under the link ticks up in red; «mismatch» the label "duplex mismatch".
- Phone: b2's tags ("100 · full ✓", "autonegotiation", "no configuration", the arrow label) fade on the trap cue;
  "trap" at y 250; the printer's card lines end-anchored at x 516, y 160 / 188; "collision? stop, resend" at y 380; the
  error counter at y 420; "duplex mismatch" at y 460.
- Round-1 cues (panel round 1, built video; the builders set each event): «garble».

b4 SAY: "The rule: leave both ends automatic, or set both ends the same. In Lab sixteen, you'll read what each port negotiated (that lab switch's desk ports top out at a hundred), then set one end by hand and see that it no longer shows as negotiated."
- SHOW: «rule» a pill "Both auto," over the link; «same» it completes "Both auto, or both the same"; «sixteen» a
  LabStrip (two-line) "Lab 16 · read every port's speed"; «hand» its sub "what each negotiated · one set by hand".
- Round-1 cues (panel round 1, built video; the builders set each event): «negotiated→negot», «hundred→top100».

### 10 · coax — Coax: F-type and BNC (`coax-line`, new; CableEnd, Plug)
Set from frame 1: an empty CableEnd outline (desktop (200, 260) r 100; phone (150, 220) r 80) and two empty icon slots
to its right (desktop (560, 260) and (780, 260); phone (330, 220) and (450, 220)): the SAY names two places.

b0 SAY: "Next, coaxial cable, or coax. It was Ethernet's first cable back in the eighties, and today it lives on in two places: cable TV and cable internet, and security cameras."
- SHOW: «coax» the outline fills as a coax cross-section (jacket only first); «eighties» a "1980s Ethernet" tag under it
  (full text colour); «TV» a TV icon in slot 1; «internet» a modem icon joins it under one bracket "cable TV + internet";
  «cameras» a camera icon in slot 2.

b1 SAY: "Here's how it's built. One copper conductor runs down the center. Around it, plastic insulation, then a metal shield of foil and braid, then the jacket. Every layer shares the same center line, which is what coaxial means, so the shield wraps the signal completely and keeps noise out."
- SHOW: the icons slide into a small row at the top-left (desktop x 40–300, y 60; phone x 24–300, y 60), clear of the
  leader-label lane; the cross-section grows (desktop (300, 280) r 140; phone (190, 300) r 120) and its layers ring in
  with leader labels: «conductor» the centre "conductor"; «insulation» "insulation"; «shield» "foil shield"; «braid» the
  dotted braid ring "braid"; «jacket» "jacket"; «center#2→axis» a dashed crosshair through every ring; «coaxial» its
  label "one shared axis = co-axial"; «completely» the shield rings glow all round; «noise» noise strokes come in from
  the left and bounce off.
- Desktop: leader labels to the right (x 450–920, one 30-unit lane each). Phone: labels start-anchored in a right lane
  x 330–516 at y 210 / 250 / 290 / 330 / 370 with horizontal leaders; "one shared axis = co-axial" at y 470.

b2 SAY: "Coax types have RG numbers. Two to know: RG-6, the thicker one, for cable TV, cable internet and satellite dishes, with an F-type connector. And RG-59, for short runs of older analog video, like security cameras, with a BNC connector."
- SHOW: the big cross-section shrinks into RG-6's place; two columns (desktop x 120–440 and 520–840; phone stacked
  bands y 90–330 and 350–600): «RG-6» a thicker cross-section "RG-6"; «satellite» TV, modem and dish icons under it;
  «F-type» an F-type plug end view, label "F-type"; «RG-59» a thinner cross-section "RG-59"; «cameras→cam2» a camera
  icon; «BNC» a BNC plug end view, label "BNC".
- Phone: each band lays out left → right: cross-section at x 100 (r 60), its title at x 170, icons on a row x 230–330,
  the plug end view at x 430 with its label under it.

b3 SAY: "Tell those two connectors apart by how they lock. The F-type screws on by hand, and the cable's own center wire is the pin. The BNC, short for Bayonet Neill–Concelman after its two inventors, pushes on and locks with a quarter twist, like a bayonet. You'll also see BNC on test gear."
- SHOW: «lock» the cross-sections and icons fade and both plugs grow; «screws» the F-type's thread marks rotate as it
  moves onto a socket; «pin» its centre wire glows "the wire is the pin"; «Bayonet» a tag "BNC = Bayonet
  Neill–Concelman"; «inventors» it adds "(two inventors)"; «pushes» the BNC slides onto its socket; «quarter» its collar
  turns 90° and clicks; «bayonet#2→bay2» a tag "bayonet: push + twist"; «test» a small meter icon beside it "test gear".

b4 SAY: "Now Brightwater's backup line. Cable internet runs over the cable TV network, following a standard called DOCSIS. The RG-6 coax screws into a cable modem with an F-type connector, and the modem hands you ordinary Ethernet on an RJ45 port. Neighbors share the street's capacity, so speeds can dip at busy times."
- SHOW: «backup» Whiteboard card 3 docks as its chip "Backup internet · main line cut" (desktop top-left, phone
  top-right); «network→net4» a chain draws left to right, starting with the street coax (desktop y 300: street coax x
  60–330, cable modem (Glyph 'modem') at (420, 300), Ethernet x 470–700, R1 at (760, 300); phone vertical x 150: street
  y 100–260, modem (150, 320), Ethernet 360–480, R1 (150, 540), labels right x 220–516); «DOCSIS» a "DOCSIS" tag on
  the street coax; «modem» the modem box; «F-type→f4» the coax end screws into the modem (F-type icon); «RJ45» an
  Ethernet cable with RJ45 plugs runs to R1, tag "RJ45"; «Neighbors» two house icons tap the same street coax; «dip» a
  speed gauge dips and recovers.
- Phone: the chain's labels start at y 130; the houses at (70, 150) and (70, 220) tapping the street line at x 150; the
  gauge in the right lane at (440, 230); R1's label to its right (the strip lane y ≥ 560 stays free).

b5 SAY: "Dana's other option was DSL from the phone company, over the old phone wire with an RJ11 cord: cheap, but slow here, because DSL weakens with distance from the phone exchange. She picks cable: a different company, and different cables in the street, so one digger is very unlikely to cut both lines. You'll wire exactly this chain in Lab fifteen: the clinic's router, R1, the cable modem, and coax to the cable company."
- SHOW: «DSL» the b4 houses and the speed gauge fade (they would sit on the fiber route and under the right-lane words)
  and a dashed alternative path draws from a phone pole to a DSL modem (desktop below the chain at y 420; phone a second
  column at x 330); «RJ11» its cord's tag "RJ11"; «slow» a "slow here" tag on it; «distance→dsldist» the DSL line fades
  along its length (attenuation, the open's word); «picks» the DSL path fades, the cable path gets a ✓;
  «different#2→street» the street splits into two routes: "main: fiber · provider 1" and "backup: coax · cable co.";
  «digger» a digger icon on the fiber route cuts it (red ✕: the fault from the whiteboard), the coax route stays ✓;
  «unlikely» a small "separate cables ✓" tag on the coax route (SME N5: it claims no more than "very unlikely");
  «fifteen» a LabStrip (two-line) "Lab 15 · the coax backup line"; «modem→labmodem» its sub "R1 → cable modem";
  «company#3→labco» the sub adds " → coax to the cable co.".
- Desktop: on the street split the fiber route draws at y 240 (x 60–330) with "main: fiber · provider 1" start-anchored
  at (60, 222); the coax stays at y 300 with "backup: coax · cable co." at (60, 334); the digger at (200, 240);
  "separate cables ✓" at (200, 360) (the DSL row has faded by then); the LabStrip at y 456–520.
- Phone: on the beat's first cue the chain's labels fade too; the DSL column at x 330 (phone pole y 130, DSL modem y
  320, joining R1 at y 540) with its tags right of it (x 360–516); on the street split the fiber route is a line at x 80
  beside the coax at x 150, with short labels over them at y 88 ("fiber", "coax"; the street starts at y 100 and the
  dock chip ends at y ≈ 60) and the full words in the right lane (free once the DSL column has faded): y 150 "main:
  fiber · provider 1", y 190 "backup: coax · cable co."; the digger on the fiber line at (80, 190); "separate cables ✓"
  start-anchored at (170, 236); the LabStrip at y 570–640.

### 11 · fiber-light — Light in glass (`fiber-core`, new; FiberRun, FiberArc, CableEnd)
Set from frame 1: a thin glass strand across the frame (desktop y 230, x 60–900; phone y 200, x 30–510). Once light
pulses start (b0 «flashes») they keep travelling through the whole scene (ambient motion).

b0 SAY: "Now glass. Fiber optic cable carries data as flashes of light through a strand of glass about as thin as a human hair. Light picks up no electrical noise, gives off no signal anyone could pick up without touching the glass, and fades far more slowly than electricity on copper. That's why fiber runs between buildings, between cities, and under oceans."
- SHOW: «glass» the strand brightens; «flashes» light pulses travel along it; «strand» the strand's outline thickens
  with a tag "one strand"; «hair» a small tag "≈ a hair"; «noise» noise strokes hit it and fall away (✓ "no EMI");
  «gives» a dashed ring around the strand shows nothing radiating, tag "no radiated signal"; «touching→nearby» an ear icon (Glyph
  'ear') beside it gets a neutral ✕; «slowly» a fade bar pair under it: copper fades fast, fiber barely; «buildings»
  three icons in one lane (desktop y 440 / phone y 560): two buildings, «cities» a city skyline, «oceans» a wave.
- Phone: "no EMI ✓" start-anchored at (24, 150), "one strand" end-anchored at (506, 170), "≈ a hair" at y 250, "no
  radiated signal" and the ear at y 290, the fade bars y 330–420 with "copper" / "fiber" at x 40.

b1 SAY: "How does the light stay inside? Each strand has a core, where the light travels, wrapped in cladding, a layer of glass made to bend light slightly differently. When light hits the boundary at a shallow angle, it bounces back in instead of escaping. That's called total internal reflection, and it keeps the light inside around gentle bends, for kilometers."
- SHOW: «inside» b0's icons, bars and tags fade and the strand zooms into a FiberRun (desktop y 260, x 80–880; phone
  y 250); «core» the core band labelled "core"; «cladding» the band around it "cladding"; «differently» a ray that
  strays into the cladding bends back toward the core; «boundary» the core/cladding boundary glows; «bounces» a ray
  hits it at a shallow angle and reflects; «reflection» label "total internal reflection"; «bends» the run is replaced
  by a FiberArc (a gentle arc) and the ray follows the curve.

b2 SAY: "Two units, and then you're ready. Core widths are measured in microns, thousandths of a millimeter. A human hair is about seventy. And light's color is its wavelength, measured in nanometers. Fiber uses eight fifty, thirteen ten and fifteen fifty nanometers, all infrared, so you can't see them. Which brings one safety rule: never look into the end of a fiber, or into an optic, the small laser module a fiber plugs into. Invisible light can still damage your eye."
- SHOW: «units» the run slides up (desktop y 120; phone y 110); «microns» a tag "1 micron (µm) = 1/1000 mm"; «seventy» a
  to-scale trio of end views, each labelled: "hair ≈ 70 µm", "9 / 125 µm" (a 125 µm cladding with a 9 µm core), "50 /
  125 µm"; «wavelength» a wave with a λ bracket; «nanometers» "nm"; «eight→w850» a wavelength strip "850"; «ten» "1310";
  «fifteen» "1550" (all nm); «infrared» the strip's band "infrared · invisible"; «never» an amber warning: an eye with a
  slash; «optic» a small optic module outline appears; «module» its tag "optic = plug-in laser module";
  «Invisible→beam» a dashed invisible-beam cone leaves its port toward the eye; «damage» the warning pulses once.
- Desktop: the trio centred at x 200 / 360 / 520, y 330 (labels at y 410); the wave and its λ bracket x 600–900, y 300;
  the wavelength strip x 600–900, y 380; the optic outline at (620, 470) with its tag under it at y 505, the cone
  running right to the eye warning at (850, 470) (moved from 750 so the optic tag, x 471–769, doesn't run under it).
- Phone: the micron tag at y 200; the trio centred at x 100 / 270 / 440 (cladding drawn at r ≤ 60) with labels ≤ 12
  characters at y 410 ("hair 70 µm", "9 / 125 µm", "50 / 125 µm"); wave and strip y 450–560; the optic tag centred at y
  585 and, under it at y 625, the optic outline (x 120), the cone and the eye warning (x 300).

### 12 · fiber-modes — Single-mode vs multimode (`fiber-modes`, new; FiberRun ×2, Hallway, Swatch)
Set from frame 1: two empty end-view outlines side by side (desktop (300, 220) and (660, 220), r 90; phone (150, 200)
and (390, 200), r 80), each with its 125 µm cladding drawn.

b0 SAY: "There are two kinds of fiber, and the whole difference is the width of the core. Single-mode fiber has a tiny core, about nine microns. Multimode has a wide one, fifty or sixty-two and a half microns. Both have the same hundred twenty-five micron cladding."
- SHOW: «two» both outlines brighten; «width» a width bracket draws across each (still empty) core space;
  «Single-mode» the left gets its label "single-mode"; «nine» its core draws to scale "9 / 125 µm"; «Multimode» the
  right gets "multimode"; «fifty» its core "50 / 125"; «half» a second label "or 62.5 / 125"; «cladding» a "125 µm"
  bracket across both claddings.

b1 SAY: "In the tiny core, light can take only one path, straight down the middle. In the wide core, light takes many paths: some rays go straight, others zigzag off the walls. Each path is called a mode, which is where the names come from: single mode, multi mode."
- SHOW: «tiny» the end views shrink into labels and two FiberRuns draw stacked (single-mode desktop y 170 / phone y 170;
  multimode y 330); «one» one straight ray runs the single-mode core; «many» three rays start in the multimode core;
  «zigzag» the steep rays bounce off the walls; «mode» each multimode ray gets a small number tag 1, 2, 3; «names» the two
  run labels glow "single-mode" / "multimode".

b2 SAY: "And that's what limits multimode, so I'm going to slow down: everything about choosing fiber hangs on this idea. The zigzag rays travel farther, so they arrive later than the straight ones. Each flash of light gets smeared out over time. At high speeds, the flashes blur into each other, and the receiver can't tell them apart. That's called modal dispersion. Single-mode has only one path, so its flashes stay sharp for kilometers."
- SHOW: «limits» the multimode run highlights; «slow→slowdown» pulses enter both runs at half speed (FiberRun `speed`
  0.5); «idea» a "key idea" tag on the multimode run; «farther» the zigzag rays' longer paths brighten; «later» at the
  multimode receiver strip the three rays' dots arrive one after another; «smeared» the received pulse widens; «blur»
  two neighbouring pulses overlap, the overlap red (a fault); «apart» bits "1 0 1" above the strip turn into "?";
  «dispersion» label "modal dispersion"; «sharp» the single-mode receiver shows crisp pulses ✓.

b3 SAY: "Picture runners in a long hallway. In a wide hallway, some run straight down the middle, others weave from wall to wall, so a group that starts together arrives spread out. In a hallway one person wide, everyone runs the same line, so the group arrives exactly as it started. Where the picture stops working: light doesn't get tired. The spread comes only from the different path lengths."
- SHOW: (the analogy is drawn ON the two runs, with Hallway) «hallway» the cores morph into top-down hallways with
  floor tiles (narrow 40 / wide 120 units tall; phone 36 / 100), the cladding hidden; «straight» a runner (a 10-unit dot
  with a head) runs the middle of the wide hallway; «weave» two runners weave wall to wall; «spread» at the finish line
  the three arrive spread out; «wide#2→narrowhall» the narrow hallway lights three runners in single file, 30 units
  apart; «line» they run; «started» they arrive exactly 30 apart, tag "same spacing in = same spacing out" ✓; «stops→breaks»
  a tag "where the picture stops working"; «tired» a "no tiring" tag; «lengths» path brackets show the weaving path is
  longer.
- Phone: the tags at y 450 / 480 and the path brackets at y 420.

b4 SAY: "Now the trade-off. At each end of a fiber sits an optic: the plug-in module with a light source, usually a laser, that sends and a detector that receives. Single-mode optics use lasers at thirteen ten or fifteen fifty nanometers, and reach ten kilometers and far beyond. The cable itself is cheap; those optics cost more. Multimode uses cheaper light sources, mostly at eight fifty: LEDs on older gear and low-cost lasers today, and reaches hundreds of meters: inside a building or a data center."
- SHOW: «trade-off» the runs shrink to two column headers "Single-mode" | "Multimode"; «optic» a small Optic (SFP
  size) appears at each end of the single-mode header with the tag "optic = plug-in module"; «laser» the tag adds
  "light source (laser)" (SME N3: multimode's LEDs come a sentence later); «detector» it adds "+ detector" (the optics and their tag fade when "cable: cheap" types); rows type under
  the headers: «lasers» "lasers"; «thirteen» "· 1310 / 1550 nm"; «beyond» "10 km and beyond"; «cheap»
  "cable: cheap"; «optics#2→costmore» "optics: cost more"; «cheaper» right column "cheaper light · 850 nm"; «LEDs» "LEDs
  on old gear, lasers today"; «hundreds» "hundreds of m"; «building» "inside buildings, data centers".
- Desktop: headers at x 260 / 680, y 230; rows at a 46 pitch from y 280.
- Phone: start-anchored columns, left at x 32 (≤ 230 wide), right at x 278 (≤ 238 wide), headers at y 220, rows at a 44
  pitch from y 264. Texts (≤ 20 characters): left "lasers 1310/1550", "10 km and beyond", "cable: cheap", "optics: cost
  more"; right "cheaper light · 850", "LEDs (old) · lasers", "hundreds of m", "inside buildings," + "data centers" (two
  lines). The optic tag at y 600.

b5 SAY: "And remember the letters from the 802.3 names? Here's why short and long use different fiber. S optics run on multimode. L and E optics almost always run on single-mode."
- SHOW: «letters» the column headers pulse and a tag "from the 802.3 names: S · L · E" types (desktop centred at (480,
  490); phone y 600); «short» its "S" glows; «S» the Multimode header gains a letter chip "S"; «L» the Single-mode header
  gains the chip "L · E". (No ruler and no long arrows: they would cross the rows.)
- Phone: the headers become "Multimode · S" and "Single-mode · L, E" (start-anchored at the column x; at 22 units the
  left one ends by x ≈ 254, clear of the right column at 278; the y 600 tag already says "optics").
- Round-1 cues (panel round 1, built video; the builders set each event): «E→e5» (the "L · E" chip's E lights).

b6 SAY: "One more way to tell them apart in a closet: the jacket. Single-mode, graded OS1 and OS2, is usually yellow. Multimode, graded OM1 to OM5, is orange on the old grades, aqua on OM3 and OM4, the common ones for ten gigabits, and lime on OM5."
- SHOW: «tell→tell6» the columns' rows and the letters tag fade out, leaving the two column headers; «closet» a swatch
  band outlines under the columns; «jacket» jacket swatches appear (Swatch: real-world fills, outlined, names printed):
  «OS1» "OS1 / OS2" grade tag under single-mode; «yellow» swatch "yellow"; «OM1» "OM1–OM5" tag under multimode; «orange»
  swatch "orange · OM1, OM2"; «aqua» swatch "aqua · OM3, OM4"; «lime» swatch "lime · OM5".
- Desktop: the swatch band is y 290–480: under single-mode the grade tag (y 300) and one swatch (y 330–366, its name
  right of it); under multimode the grade tag (y 300) and three swatches at y 330 / 380 / 430; the note centred at
  (680, 500) (≈ 330 units, x 515–845; a pill beside the orange swatch's name would run off frame).
- Phone: grade tags at y 270; swatches at y 300 (left, "yellow") and 300 / 350 / 400 (right, e.g. "orange · OM1, OM2",
  ≈ 215 units with its swatch in a 238 column); the brackets at x 28 / 274; the "⚠ upgrade trap" pill centred at (270,
  440) and the note under it at y 470.

b7 SAY: "To memorize: yellow means single-mode; the other colors are multimode. And old orange fiber is a classic reason a ten-gig upgrade fails: on OM1, 10GBASE-SR reaches only about thirty-three meters."
- SHOW: (split from b6 in panel round 1, beginner + teacher: the memory line and the trap get their own beat) «memorize»
  a bracket "single-mode" around the yellow swatch; «colors» a bracket "multimode" around the other three; «classic» the
  orange swatch's outline pulses; «fails» the orange swatch's outline turns amber and a text-primary note "⚠ upgrade
  trap" types (not amber text on orange: they would read as one colour); «thirty-three» the note extends: desktop "⚠
  upgrade trap: SR on OM1 ≈ 33 m", phone "Trap: 10GBASE-SR on OM1 ≈ 33 m".
- Layout: as b6 (the brackets and the note use the b6 swatch band positions above).

b8 SAY: "And the one rule you must never break: the fiber and the optics must match. A multimode optic on single-mode fiber, or the other way round, either won't link, or won't be reliable."
- SHOW: «rule» the swatch band, the note and the two column headers fade to 0 (on phones the headers at y 220 would
  sit where demo row 1 starts); a pill "Fiber and optics" (desktop y 120; phone y 110); «match»
  it completes "Fiber and optics must match"; «multimode→mmoptic» demo row 1: a multimode optic "multimode optic" plugs
  into a yellow swatch-labelled fiber "single-mode · yellow": red ✕ (a fault); «round» demo row 2: a single-mode optic
  into an aqua-labelled fiber "multimode · aqua": red ✕; «reliable» both ✕ settle under the pill.
- Desktop: demo rows at y 250 and 380, x 160–800. Phone: demo rows at y 280 and 420, each tag on two lines
  ("multimode optic →" / "yellow · single-mode ✕").

b9 PIN exam SAY: "On the exam: single-mode has a narrow core, one path, lasers, and kilometers of reach. Multimode has a wide core, many paths, cheaper light sources, and hundreds of meters. S optics are multimode; L and E are single-mode."

### 13 · annex — Which fiber for the annex? (`annex-fiber`, new; AnnexMap)
Set from frame 1: the AnnexMap's buildings and lot (no conduit, no labels); Whiteboard card 2 docked as its chip
"Kennel annex · 250 m" (desktop start-anchored at x 40, y 30–64; phone end-anchored at x 506, y 30–62).

b0 SAY: "Back to Dana's whiteboard: the kennel annex, two hundred fifty meters across the parking lot. Her first question, how far, settles it: twisted pair is out, because it stops at a hundred. So it's fiber, running underground through a conduit, a buried pipe."
- SHOW: «whiteboard» the chip pulses; «fifty» the ruler lane draws "250 m"; «far» a FiveQs callback chip "How far?" for
  2 s (desktop end-anchored at (920, 50); phone start-anchored at (24, 46)); «out» a twisted-pair icon starts running
  from the clinic; «hundred#2→h100» it stops at the ruler's "100 m" tick, with a neutral ✕ tag "twisted pair: 100 m" (phone,
  in the ≤ 196-unit lane: "✕ stops at 100 m"; the running icon is the twisted pair); «fiber» the conduit draws under the lot; «conduit» the cable lane's evolving label "conduit"; «pipe» it gets "(a buried
  pipe)" for this beat.

b1 SAY: "Now a puzzle. At two hundred fifty meters, newer multimode, OM3 or OM4, would work fine at one or ten gigabits, and its optics are cheaper today. Yet Dana pulls single-mode. Why? Think about that conduit."
- SHOW: the debate goes in a two-column comparison band, and the map keeps only the physical things (motion review M10):
  «puzzle» the twisted-pair ✕ tag fades (it would sit in the ruler / band area) and a "?" pill appears on the conduit;
  «multimode» the band's left header "multimode"; «OM3» it adds "OM3 / OM4"; «fine»
  its row 1 "today: ✓ 1 / 10 Gbps"; «cheaper» its row 2 "optics: $"; «single-mode» the right header "single-mode" with
  row 1 "✓" and row 2 "optics: $$", and the conduit fills with a fiber line (cable lane "single-mode fiber (conduit)");
  «Why» the "?" pulses; «conduit→think» the conduit glows.
- Desktop: band x 320–920, y 26–100 (right of the chip, which ends by x ≈ 294; above the ruler lane's "250 m"): headers
  at x 470 / 790, y 44 (20 / 800); rows at 19 units, y 68 and 92 (two rows; in b2 the 40 / 100 Gbps row replaces row 2).
- Phone: on the beat's first cue the map shrinks toward the top (AnnexMap `scale` 0.8 on the shapes, y 64–512; labels
  stay 19); the band takes x 24–516, y 524–640 (headers at y 540, rows at y 568 / 596 / 624, ≤ 20 characters per column).
- (Spoken guess G1; answered in the next beat.)

b2 SAY: "Digging that conduit across a parking lot is the expensive part, and nobody wants to dig it twice. A future forty or hundred gigabit link would be past multimode's reach at that distance, while single-mode cable costs about the same, and will carry whatever speed the optics at each end support, for decades. If you thought about the next upgrade, not just today's, that's exactly how a network planner thinks."
- SHOW: «Digging» a digger icon on the lot; «expensive» it gets "$$$"; «twice» a "×2" tag struck through; «forty» the
  band's row 2 (optics) is replaced on the left by "40 / 100 Gbps at 250 m:"; «reach» it completes with a neutral ✕;
  «same» the right side "cable: ≈ same · ✓"; «optics→opt2» a pill types "upgrade the optics," (desktop: two lines, "upgrade the optics," / "keep the
  cable", centred at (460, 220 / 246) in the empty sky over the lot, x 270–650; phone: see Phone); «decades» it
  completes with "keep the cable";
  «upgrade» the pill glows; «planner» a ✓ burst on the cable label.
- Phone: the band has room for three rows, so the 40 / 100 Gbps row ("40/100G at 250 m ✕", 18 characters, inside the
  ≤ 20-character column) and the cable row are row 3 (y 624) and row 2
  (optics) stays until "optics", when the pill replaces it ("upgrade optics," left / "keep the cable" right, y 596);
  nothing goes below y 640.

b3 SAY: "And a bonus outside: fiber with no metal in it can't carry a lightning surge from one building to the other, the way a copper cable could. In Lab fourteen, you'll build this link in Packet Tracer and write the real parts list for the contractor."
- SHOW: «bonus» the band, the pill and the digger fade; «metal» a tag "no metal"; «lightning» a lightning bolt strikes
  near the annex; «copper» a dashed copper line (a ghost) carries the surge to the clinic in red, while the fiber line
  stays ✓; «fourteen» a LabStrip (two-line) "Lab 14 · fiber to the annex"; «build» its sub "build the link"; «list» the
  sub adds " · write the parts list" (desktop y 456–520).
- Phone: the map stays at 0.8 toward the top (labels 19) and the LabStrip sits at y 570–640.

### 14 · connectors — SC, LC, ST, MPO (`fiber-plugs`, new; Plug, AnnexMap)
Set from frame 1: two fiber ends approaching from left and right on one line (desktop y 250; phone y 230).

b0 SAY: "We're about halfway through today's class: the twisted pair, the coax, and the glass itself are behind you. Now, joining two strands of glass so light passes between them is fine work. Each connector holds the fiber in a precise sleeve, usually ceramic, called a ferrule. Two ferrules meet end to end inside a coupler, so the cores line up."
- SHOW: «halfway» a small "halfway ✓" pill (desktop top-right (900, 46) right-anchored; phone (506, 46)); «twisted→cu»
  three tiny ticked icons (copper, coax, glass) join it, under the pill; «behind» they settle; «joining» the two ends move closer; «light» light dots try to cross the gap and scatter; «work» a tag "precise
  work"; «ceramic» a sleeve outline forms around each end; «ferrule» each sleeve becomes a ferrule cylinder, label "ferrule";
  «coupler» a coupler sleeve closes around both; «line» the cores align and light passes through ✓.

b1 SAY: "Four connectors are on the exam, and you tell them apart by shape and latch. SC is square: push it in and it clicks, pull to release. LC is small, about half the size of SC, with a latch like an RJ45, and it usually comes in pairs. It's the modern standard, the one you'll find on the plug-in modules we meet next. ST is round, and it locks with a push and a quarter twist, like the BNC. And MPO is wide, holding twelve or twenty-four fibers in one connector, for forty and hundred gigabit links."
- SHOW: «Four» the coupler, the "halfway ✓" pill and its ticked icons fade (they sit where "½ of SC" goes), and four
  plug slots appear in a row; «shape» four silhouette outlines draw in the
  slots (Plug `silhouette`); «latch→latch1» a small latch tick-mark on each; «SC» the SC plug + "SC"; «clicks» it slides
  and flashes; «LC» the LC + "LC"; «half» a size bracket "½ of SC"; «latch#2→latch» its latch tab presses; «pairs» a
  second LC clips beside it; «modules» a tiny module outline under it "on plug-in modules"; «ST» the ST + "ST"; «twist»
  its collar turns 90°; «BNC» a small tag "like BNC"; «MPO» the MPO + "MPO" with one row of 12 dots; «twenty-four» a
  second row of 12; «forty» tag "40 / 100 Gbps".
- Desktop: plug centres x 150 / 370 / 590 / 810, y 200 (plug scale 2); labels at y 300; "½ of SC" is a bracket above
  the LC at y 140; "on plug-in modules", "like BNC" and "40 / 100 Gbps" sit on each plug's second label line at y 326.
- Phone: 2 × 2 grid at (140, 170), (400, 170), (140, 400), (400, 400) (plug scale ≈ 1.4, drawings within y 120–220 and
  350–450); labels 70 below each (y 240 / 470); b1's small tags on the line under each label (y 268 / 498).

b2 SAY: "Memory tricks people use: SC, stick and click. ST, stick and twist. LC, little connector. CompTIA spells them out as subscriber connector, straight tip and local connector, and MPO stands for multi-fiber push on."
- SHOW: «click→m1» b1's small tags and the module outline fade (0.3 s) and the tricks take their line: "stick and
  click"; «twist→m2» "stick and twist"; «little» "little connector"; then the official names type on the next line
  (19): «subscriber» under SC, «straight» under ST, «local» under LC, «multi-fiber» under MPO "multi-fiber push on".
- Desktop: tricks at y 326, official names at y 352. Phone: per plug, label (y +70), trick (y +98), official name (y
  +126): SC "stick and click" / "subscriber connector" (centred at 140, x 33–247), LC "little connector" / "local
  connector", ST "stick and twist" / "straight tip", MPO "multi-fiber push on" on line 2 (no trick); the bottom row's
  last line lands at y 526 (400 + 126).

b3 SAY: "Most fiber links use two strands: one to send, and one to receive. So the transmit fiber at one end must arrive at the receive port at the other. Getting that right is called polarity, and the standard way is A-to-B: the fiber that leaves position A arrives at position B. I've seen this one cost a tech a whole afternoon: reverse one pair in a patch panel, and the link stays dark, with no error at all."
- SHOW: «strands» the plugs fade; two optics face each other (desktop x 160 and 800, y 260; phone x 90 and 450, y 260),
  each with two ports; «send» the left optic's "TX" port; «receive» its "RX" port; «transmit» a fiber from left TX
  starts to draw; «arrive» it reaches the right RX ✓; «other» right TX draws to left RX; «polarity» label "polarity";
  «A-to-B» "A" / "B" position tags at each end; «leaves» the A tag at the left end lights; «B→posb» the B tag at the far
  end lights; «afternoon» a small clock icon spins once "a whole afternoon"; «reverse» a patch panel between them
  crosses the pair: TX meets TX (red ✕, a fault); «dark» both link lights go dark; «error» a tag "no error message".
- Phone: TX / RX labels beside the ports (y 240 / 280), "A" / "B" at y 320, "polarity" at y 360, the clock icon at
  (270, 400), "no error message" at y 440.

b4 SAY: "That's exactly what happens at the annex. The single-mode cable ends on an LC patch panel in the clinic's closet, a short LC patch cord runs to the switch, and the link stays dark. The tech swaps the two LC connectors at the panel, transmit meets receive, and the link comes up."
- SHOW: «annex» the AnnexMap returns with the conduit's fiber and the clinic closet enlarged as a composed close-up (not a
  camera move), centred: desktop closet x 200–760, y 110–430; phone x 24–516, y 110–420; the rest of the map dims to
  30% outside it; «panel» the LC patch panel (large enough that the swap reads); «cord» a patch cord to the closet
  switch; «dark→dark4» the switch's link light dark (red); «swaps» the two LC plugs at the panel swap places; «meets»
  TX → RX arrows draw across the panel; «comes» the light turns on ✓ (chime on `comes`); the panel tag "LC" is added to
  the AnnexMap.

b5 SAY: "Two more habits. The tip of each ferrule is polished either almost flat, called UPC, blue on single-mode, or at an eight-degree angle, called APC, which is always green. The angle sends any reflected light into the cladding instead of back at the laser, so provider and fiber-TV networks use it. They don't mate properly, so check the colors before you plug in. And keep everything clean: one speck of dust on a nine-micron core blocks much of the light. Dirty connectors are the most common fiber problem there is."
- SHOW: «habits» the closet close-up fades; two ferrule tips side by side (side views): «UPC» a flat tip + swatch "blue ·
  UPC"; «eight-degree» an angled tip with an "8°" angle mark; «APC» its swatch "green · APC"; «mate» the two tips meet with a
  wedge-shaped gap, red ✕ (a fault); «colors» both swatch names glow; «clean» a dust cap snaps onto a tip; «speck» a dust
  speck lands on a 9 µm core end view and dims its light; «Dirty» a tag "#1 fiber problem".
- Desktop: the tips at (330, 200) and (630, 200), swatch names at y 290, the mating gap centred at (480, 360), the dust
  cap and the 9 µm end view in a row at y 440 (x 300 / 520), "#1 fiber problem" at (760, 440).
- Phone: tips at y 200 (x 150 / 390), swatch names at y 290, the mating gap y 360–420, the dust row y 480–560, "#1 fiber
  problem" at y 600.
- Round-1 cues (panel round 1, built video; the builders set each event): «reflected→reflect», «cladding→clad»,
  «provider».

b6 PIN exam SAY: "On the exam: SC is square and clicks, LC is small and paired, ST is round and twists, and MPO holds twelve or twenty-four fibers. And never plug a blue UPC into a green APC."

### 15 · optics — Transceivers: SFP and QSFP (`optic-slots`, new; Optic, SwitchFace, RowTable)
Set from frame 1: SwitchFace (desktop x 120–840, y 120–200; phone x 24–516, y 110–180) with its copper ports lit and
its cages empty.

b0 SAY: "Now the parts that plug into the switch. A switch port that takes fiber doesn't have the laser built in. It has an empty slot, and you plug in a transceiver, often called an optic or a module. It converts the switch's electrical signals to light, and back."
- SHOW: «switch» the faceplate brightens; «laser» a tag "no laser inside" on the cages; «slot» one cage highlights (phone: a cage at x ≥ 380, so the tags
  right-anchored at x 340 clear the hanging optic);
  «transceiver» an Optic slides up into it (label tag "transceiver"); «optic» the tag adds "· optic · module";
  «electrical» a square-wave chip enters the optic from the switch side; «light» light flashes leave its front port;
  «back» flashes return and become a square wave.
- Phone: the tags left of the module, right-anchored at x 340 (y 240 "transceiver", y 268 "· optic · module").

b1 SAY: "The same slot can take a short-reach multimode optic today, and a long-reach single-mode one tomorrow, so one switch works for every distance. And optics are hot-swappable: you can pull one and insert another while the switch keeps running. In Lab fourteen, you'll fit Packet Tracer's version, a fiber module, into a switch yourself. Packet Tracer makes you power the switch off first; a real switch doesn't need that."
- SHOW: «short-reach» the optic's tag "10GBASE-SR · multimode"; «long-reach» it slides out and an LR optic slides in,
  tag "10GBASE-LR · single-mode"; «distance» a small ruler tag "every distance"; «hot-swappable» a "hot-swap" tag;
  «running» the switch's port lights keep blinking ✓; «fourteen» a LabStrip (two-line) "Lab 14 · fit a fiber module";
  «module» its sub "Packet Tracer's stand-in for an optic"; «off→ptoff» the sub becomes "in PT: power off first (real:
  hot-swap)".
- Phone: the SR / LR tag at y 240, right-anchored at x 340 (≤ 24 characters); the LabStrip at y 570–640. Both fade on
  b2's first cue (b2's tabs sit at y 236 and b3's QSFP + breakout at y 430–640).

b2 SAY: "Optics come in standard shapes called form factors, so modules from different makers fit the same slot. The exam names two families. SFP, small form-factor pluggable, about the size of an RJ45 jack, is one gigabit. SFP+ is ten gigabits, and SFP28 is twenty-five. So the plain name is one gig, and the plus or the twenty-eight just means faster in the same size slot."
- SHOW: «Optics→ff0» the inserted optic slides out and fades, b1's tag and LabStrip fade, the cages glow; «form» a family table (RowTable) starts
  below the faceplate with headers "Form factor · Speed"; «makers» two modules marked "Maker A" / "Maker B" both fit one
  cage; «families» two empty family tabs over the table (the first gets "SFP" on the next cue; the second gets "QSFP" in
  b3); «SFP» an SFP module + row "SFP · 1 Gbps"; «RJ45» an RJ45 jack outline beside it for size; «SFP#2→sfpplus» row
  "SFP+ · 10 Gbps"; «SFP28» row "SFP28 · 25 Gbps"; «same#2→same» the three modules line up, identical outlines.
- Desktop: table x 120–520, y 260–470; the modules (makers pair, then SFP / SFP+ / SFP28 and the RJ45 outline) at x
  560–760, y 230–330.
- Phone: the table as two columns: tabs at y 236, "SFP" over x 32–250 and "QSFP" over x 278–506; left rows (19, from x
  40) at y 276 "SFP · 1 Gbps", 316 "SFP+ · 10 Gbps", 356 "SFP28 · 25 Gbps"; module drawings at y 420–540 (the makers
  pair first, then three SFP outlines + the RJ45 jack outline).
- Round-1 cues (panel round 1, built video; the builders set each event): «plain», «plus».

b3 SAY: "The second family is QSFP, and the Q means quad: four lanes in one wider module. QSFP+ is four times ten, forty gigabits. QSFP28 is four times twenty-five, a hundred gigabits. Four lanes also means one forty-gig port can be split with a breakout cable into four separate ten-gig links."
- SHOW: «QSFP» the second family tab fills "QSFP"; the three SFP modules dim in place (sliding left would push them into
  the table at x ≤ 520), and a wider QSFP module
  arrives (desktop (800, 380); phone (270, 470)) + row "QSFP"; «quad» four lane stripes light inside it; «lanes» tag "4
  lanes"; «QSFP#2→qplus» row "QSFP+ · 40 Gbps (4 × 10)"; «QSFP28» row "QSFP28 · 100 Gbps (4 × 25)"; «hundred» its "4 × 25"
  pulses; «forty-gig» the QSFP+ row glows; «breakout» a breakout cable leaves the QSFP and fans into four SFP+ ends (to
  x 900 on desktop); «separate» four small server icons light at its ends.
- Phone: right-column rows (from x 286) at y 276 "QSFP+ · 40 Gbps" with sub-line y 298 "= 4 × 10", y 336 "QSFP28 · 100
  Gbps" with "= 4 × 25" at 358; the QSFP and the breakout replace the module drawings at y 430–640.

b4 SAY: "Optics are also built for one protocol. Most are Ethernet. But storage networks, the SANs from chapter one point two, often run Fibre Channel, a storage protocol, not a kind of fiber: a separate network with its own switches and adapters. A Fibre Channel optic can look identical to an Ethernet one and fit the same slot, but it won't work in an Ethernet switch. Read the label."
- SHOW: «protocol» the table fades; an optic's label tag gains "Protocol: Ethernet"; «SANs» a storage array (Appl with
  the `disks` glyph) "SAN (1.2)" at the right; «Fibre» an FC switch icon beside it "Fibre Channel (FC)"; «adapters» it
  adds "its own switches and adapters"; «identical» a second optic slides in beside the first with the SAME outline, tag
  "Fibre Channel"; «fit» it slides into the Ethernet switch's cage; «work» the cage's light stays dark, red ✕ (a fault);
  «label» a magnifier over its tag.
- Phone: the two optics at x 200 / 340, y 220–330, tags at y 360 / 390; the SAN group at y 450–560; "SAN: its own
  switches" / "and adapters" at y 590 / 616.
- Round-1 cues (panel round 1, built video; the builders set each event): «kind→fckind».

b5 SAY: "So for a link to come up, both ends must match: the same protocol, the same speed, and the same wavelength and fiber type. And the switch has to accept the module, because some vendors only accept their own coded optics, modules carrying an ID the switch checks. Check before you buy."
- SHOW: «match» two optics face each other (desktop x 170 / 790, y 330; phone x 110 / 430, y 300) with a checklist
  between them (desktop x 300–660, y 260–440; phone x 34–506, y 380–600): «protocol→sameproto» "same protocol ✓";
  «speed» "same speed ✓"; «wavelength» "same wavelength + fiber type ✓"; «accept» "the switch accepts it ✓"; «coded» a
  small tag "coded: an ID the switch checks"; «buy» the four ticks pulse together.

b6 SAY: "Dana's ordering optics for the annex now. Both switches have SFP+ slots, and the cable is single-mode. The supplier has a box of 10GBASE-SR optics on sale. Will the link come up?"
- SHOW: «annex» the AnnexMap returns at `scale` 0.7 (shapes only; every lane label at full size at its scaled position;
  desktop x 172–788, y 40–310, so the ruler label's top stays outside the 24-unit margin and the full-size labels end by
  y ≈ 320; the building lanes at 19 units, centred on each building, since "10GBASE-LR SFP+" at 20 units (≈ 168) is wider
  than the clinic at 0.7 (≈ 161); phone y 40–432); CHECK the top label in the AnnexMap 0.7 lint; «slots» both switches show an "SFP+" cage; «single-mode» the cable label
  "single-mode fiber" glows; «sale» a box "10GBASE-SR · SALE" drops under the map (desktop (480, 420); phone (270,
  500)); «come» a "?" pill on the link.
- (Spoken guess G2; answered in the next beat.)

b7 SAY: "No. SR means short reach, and short-reach optics are multimode, at eight fifty nanometers. On single-mode cable, they won't link reliably. Dana orders two 10GBASE-LR optics instead: long reach, thirteen ten nanometers, single-mode, Ethernet, with LC connectors, coded for the switch brand. If you went straight to the letters in the name, that's the fastest way to answer this on the exam."
- SHOW: «No» a neutral ✕ on the sale box (a wrong choice, not a network fault); «multimode» its tag "multimode · 850 nm";
  «reliably» the "?" becomes a red link-down mark on the map; «10GBASE-LR» an LR optic appears in each switch on the
  map, the building lanes show "10GBASE-LR SFP+" (desktop; phone "LR SFP+"), and the sale box turns into an order slip:
  line 1 "Order: 2 × 10GBASE-LR SFP+"; «thirteen» line 2 "1310 nm · single-mode"; «Ethernet» it adds "· Ethernet";
  «LC» line 3 "LC" and LC plugs on both optics on the map; «brand» line 3 adds "· coded for the switch brand"; the link
  mark turns ✓; «letters» the "SR" / "LR" letters glow, ✓ burst; «fastest» the glowing letters fly into a pill "exam
  shortcut: read the letters".
- Desktop: the order slip x 220–740, y 372–498 (lines at y 402 / 434 / 466, 20 units); the shortcut pill centred at
  (480, 340), between the map and the slip. Phone: the slip y 452–566 (lines at y 480 / 512 / 544, x 40–500, each ≤ 32
  characters); the shortcut pill at y 610.

b8 PIN exam SAY: "On the exam: the Q in QSFP means quad, four lanes. QSFP+ is forty gigabits, QSFP28 is a hundred. And both ends must match: protocol, speed, wavelength and fiber type."

### 16 · dac — DAC and twinax (`dac-rack`, new; Optic, CableEnd)
Set from frame 1: a rack (desktop x 80–320, y 60–470, so the add-ons fill the middle and right; phone x 150–390, y
60–460) with a switch at its top and an empty slot below it.

b0 SAY: "Now the opposite problem, and Dana's fifth question, cost, decides it. In a server rack, the switch and a new storage server are one meter apart, and both have SFP+ slots. Buying two optics and a fiber cable for one meter is expensive and wasteful."
- SHOW: «rack» the rack brightens; «storage» a storage server (Appl with the `disks` glyph) slides into the slot below
  the switch; «meter» a "1 m" bracket between them; «slots» both show an SFP+ cage; «optics» two optics and a fiber patch
  cord appear beside the rack with price tags; «wasteful» an amber "overkill" tag.
- Desktop: the optics and cord at x 400–620, y 200–300, "overkill" at (510, 340). Phone: the optics and cord in the right
  column x 400–516 (icons with "$" tags ≤ 3 characters), "overkill" at y 500.
- Round-1 cues (panel round 1, built video; the builders set each event): «fifth», «cost→cost5».

b1 SAY: "The cheaper answer is a direct attach copper cable, a DAC: a short copper cable with an SFP-style module permanently attached at each end. It plugs straight into both slots like a pair of optics, but there are no lasers at all."
- SHOW: «cheaper» the optics fade; «DAC» a DAC cable appears (two module ends + a cable); «permanently» the joints
  glow "built in"; «plugs» its ends slide into both cages; «optics→ghost» a dashed ghost pair of optics outlines sits
  beside the cages, the same size as the DAC's ends; «lasers» a tag "no lasers" ✓.

b2 SAY: "The copper inside is twinax, short for twinaxial: like coax, but with two inner conductors side by side in one shared shield. They carry the signal as a pair, the same noise-cancelling trick as twisted pair, which is how twinax manages ten, twenty-five, even a hundred gigabits over a few meters."
- SHOW: «twinax» a CableEnd 'twinax' pops out of the cable, labelled "twinax"; «coax» the coax end from the coax scene
  appears beside it, labelled "coax"; «two» twinax's two conductors glow; «shield» its shared shield ring glows; «pair»
  the two conductors pulse as a pair; «noise-cancelling» a mini difference trace (the twist scene's lane 3) beside it ✓;
  «ten» a tag "10"; «hundred» it completes "10 / 25 / 100 Gbps · a few meters".
- Desktop: twinax at (560, 190) r 70 with its leader labels at x 640–920; coax at (560, 390) r 70; the mini trace at x
  640–900, y 300–350; the speeds tag end-anchored at (912, 492) (x 561–912, under the coax ring's bottom at 460).
- Phone: on "twinax" the rack slides left to x 24–220 (`scale` 0.8 on the shapes, labels 19); twinax at (380, 200) r 64,
  coax at (380, 380) r 64, a label under each (19; coax's at y ≈ 468); the mini trace at x 260–500, y 500–550 (clear of
  the coax label); the speeds tag (33 characters) at y 600.

b3 SAY: "Here's the look-alike the exam loves. Coax has one center conductor. Twinax has two."
- SHOW: «look-alike» an amber "look-alike" tag between the two end views (phone: in the y 600 lane, replacing the speeds
  tag, since the gap between the phone rings holds twinax's label); «one» coax's centre conductor glows with "1";
  «two→two3» twinax's conductors glow with "2".

b4 SAY: "The trade-off: a passive DAC, one with no electronics boosting the signal, reaches about five to seven meters. It's the cheapest option, uses almost no power, and adds almost no delay. But its length is fixed, and if it fails, you replace the whole cable. For a run a little too long for a DAC, there's the fiber version of the same idea: an active optical cable, or AOC, which is fiber with the optics built in at both ends."
- SHOW: the end views, the mini trace and the lane tag (desktop speeds tag; phone "look-alike") fade; «passive» a "passive: no electronics" tag on the DAC; a comparison grid (desktop x 640–920,
  rows y 120 + 44 n): «five» "reach: 5–7 m"; «cheapest» "cost: lowest"; «power» "power: very low"; «delay» "delay:
  very low"; «fixed» "length: fixed"; «whole» "fails → replace the cable"; «long» the DAC's reach bracket stretches and
  stops "too long?"; «fiber» a fiber line appears beside it; «AOC» an AOC (two module ends + a fiber line) appears
  beside the DAC, tag "AOC: fiber, longer"; «ends» the AOC's two module ends glow.
- Phone: the grid at y 490 / 526 / 562 in two columns: left "reach: 5–7 m", "cost: lowest", "power: very low"; right
  "delay: very low", "length: fixed", "fails → new cable"; the AOC line at y 616 "AOC = fiber, optics built in, longer"
  (36 characters).

b5 SAY: "DACs come in every size, SFP+ for ten gig and SFP28 for twenty-five, and the breakout trick works here too: a QSFP to four SFP+ DAC splits one forty-gig port into four ten-gig server links. Meanwhile, the annex, two hundred fifty meters away, still needs optics and single-mode fiber. A DAC can't go that far."
- SHOW: «size» the grid fades; size tags on the DAC's ends "SFP+ · 10G"; «SFP28» a second DAC "SFP28 · 25G"; «breakout» a
  breakout DAC appears; «QSFP» its QSFP end plugs into the switch; «forty-gig» the port's tag "40 Gbps"; «server→srv5»
  its four SFP+ ends plug into four servers in the rack, which light; «annex» a one-line annex strip (no mini map):
  building icon — fiber line — building icon (desktop x 640–920, y 440–490; phone y 600–640: buildings at x 40 and
  330, the fiber x 70–300); «fifty» the tag "250 m" above the fiber line (20 / 19 units); «single-mode» the fiber line
  glows "single-mode"; «far» a DAC stub runs from the clinic building under the fiber line, in its own lane, and stops
  after a few meters with a neutral ✕ and the tag "a few m" (merged motion N3 / phone N8: the stub starts where a DAC
  would, at the clinic, and never crosses the labels above the line).
- Desktop strip: buildings at x 655 / 905, fiber x 675–885 at y 470, "250 m · single-mode" above it centred at (780,
  456); the stub at y 486 from x 675 to 710, ✕ at 716, "a few m" start-anchored at (730, 492). The speeds tag and grid
  are gone by then.
- Phone strip (y 590–645): "250 m · single-mode" centred at (185, 600); the fiber line at y 616 (x 70–300); the stub at
  y 632 from x 70 to 120, ✕ at x 126, "a few m" start-anchored at (140, 638). b4's AOC line (y 616) fades on b5's first cue.

### 17 · plenum — Plenum cable (`plenum-air`, new; Section)
Set from frame 1: the Section's floor 1 only, already at its final position (desktop y 280–470, x 60–900; phone y
400–640): the annex's kennel office, a desk ("office desk", never a lab device name), the drop ceiling and the space
above it.

b0 SAY: "Back to the annex, and one more line on the contractor's quote: the desk cable for the kennel office. Cat 6, rated CM, which means general purpose, the cheaper kind. Dana asks her third question, what's nearby: where does it run? Above the drop ceiling, the hanging tile ceiling."
- SHOW: «annex» the office brightens; «quote» a quote card with line 1 "Fiber: single-mode ✓"; «desk» line 2 "Desk run:";
  «CM» line 2 completes "Desk run: Cat 6 · CM"; «cheaper» a "$" tag; «nearby» a FiveQs callback chip "What's nearby?"
  for 2 s; «run» a "?" on line 2; «ceiling» the cable route draws from the desk up into the space above the ceiling
  tiles; «tile» a tag "drop ceiling = hanging tiles".
- Desktop: the quote card in floor 2's still-empty space (x 60–520, y 90–240); the callback chip end-anchored at (920,
  50). Phone: the quote card in the top band (x 24–400, y 24–150; lines ≤ 30 characters); the callback chip
  end-anchored at (506, 176) for its 2 s (floor 2 is not drawn yet).

b1 SAY: "In many buildings, the space above a drop ceiling, or under a raised floor, is part of the air conditioning. Return air flows through it on its way back to the air handler, the building's big fan unit. That space is called a plenum, and whatever burns in a plenum sends its smoke straight through the building's air."
- SHOW: «buildings» the quote card folds into a one-line chip "Quote: Cat 6 · CM ?" (desktop x 40–360, y 30–64; phone
  x 24–400, y 30–62) and floor 2 and the air handler draw (the Section complete); «floor» a raised-floor variant is NOT
  drawn: a small tag "(or under a raised floor)"; «Return» return-air arrows flow through the space above the ceiling;
  «handler» the air handler box glows; «fan» its fan blades turn; «plenum» the space's label "plenum (return air)";
  «burns» a small flame on a cable in the plenum (red: a fire); «smoke» grey smoke puffs ride the arrows to the air
  handler and out of vents into the rooms.
- Phone: "plenum (return air)" and "(or under a raised floor)" start-anchored at x 40 inside the plenum bands.

b2 SAY: "Ordinary non-plenum cable has a PVC jacket, a cheap plastic that gives off thick, toxic smoke when it burns. So fire codes, in the U.S. the National Electrical Code, require plenum-rated cable in plenum spaces. Its jacket resists burning, stops burning on its own, and makes far less smoke."
- SHOW: «PVC» the burning cable's jacket tag "PVC jacket · non-plenum"; «toxic» the smoke thickens; «codes» a code-book
  icon "fire code (U.S.: NEC)"; «plenum-rated» the cable's jacket print changes to "… CAT 6 · CMP …"; «resists» the flame
  shrinks; «less» the smoke thins to a wisp ✓.

b3 SAY: "There are three ratings to know, and they're printed right on the jacket. CMP, plenum, is allowed in air-handling spaces, and anywhere else. CMR, riser, goes in vertical shafts between floors, where fire mustn't climb from floor to floor, but never in a plenum. And CM, general purpose, goes only inside walls and ordinary spaces."
- SHOW: «printed» a jacket-print strip types along the plenum cable "… CMP … CMP …"; «CMP» the plenum cable's tag "CMP ✓";
  «CMR» a cable rises in the riser shaft, tag "CMR"; «shafts» the shaft glows; «climb» a flame arrow pointing up the
  shaft stops at the floor slab; «never» a CMR cable placed in the plenum gets a red ✕ (a fault); «CM→cmwall» a cable
  inside the wall cavity, tag "CM · non-plenum"; «ordinary» a short CM cable in floor 1's room, tag "CM ✓".
- Phone: floor tags at x 300–460 (left of the riser at x 470–500), one per floor.

b4 SAY: "If you remember one rule from this scene, make it this one: it only goes one way. A higher rating can replace a lower one, never the reverse. Plenum cable can go anywhere; it just costs more, which is the only reason anyone buys the others. The same ratings exist for fiber, with their own markings, like OFNP for plenum-rated fiber."
- SHOW: «rule» a small ladder "CMP > CMR > CM"; «way» a one-way sign beside it; «replace» its down arrow "can replace ↓"
  draws; «reverse» an up arrow with a neutral ✕; «anywhere» "CMP" tags appear in all three places (plenum, shaft, wall);
  «costs» a "$$" tag on CMP; «others» the CMR and CM tags dim; «fiber» a fiber line draws in floor 1's plenum band (desktop y
  280–336, the annex office ceiling, so b5's card never covers it); «OFNP» its print
  "… OFNP …".
- Desktop: the ladder in floor 2's room, left of the wall cavity (x 70–280, y 150–250), clear of the riser shaft.
- Phone: the ladder replaces the quote chip as one line "CMP > CMR > CM · can replace ↓" (29 characters, y 30–62), with
  the up-arrow ✕ beside it at x 380.

b5 SAY: "So the quote changes. The desk run becomes plenum-rated Cat 6, CMP, and the annex fiber, which also lies in a wet conduit, becomes an indoor-outdoor cable that's also rated OFNP. It costs more, but it's the only legal choice for that space, and it goes on your Lab fourteen parts list."
- SHOW: «quote→q5» the ladder fades and the quote card returns (desktop over floor 2's room x 60–520, y 142–256, below floor 2's plenum band (y 80–136) so the return-air arrows stay
  visible; phone the
  top band x 24–400, y 24–150, the Section dimmed to 25% behind the solid card); «changes» "CM" on line 2 strikes in
  amber and «CMP→cmp5» "CMP" types in its place, while the desk run's jacket print in the Section becomes "… CAT 6 · CMP
  …"; «fiber→fib5» line 1 adds "· OFNP"; «OFNP→ofnp5» the plenum fiber's print glows "… OFNP …" (no mini map: this
  ceiling IS the annex ceiling, and the full AnnexMap gets these labels in final b1); «legal» ✓ (chime on `legal`);
  «fourteen» the card gains a footer "→ Lab 14 parts list".
- Round-1 cues (panel round 1, built video; the builders set each event): «wet».

b6 PIN exam SAY: "On the exam: plenum-rated cable, CMP, is required in air-handling spaces, and a higher rating can always replace a lower one."

### 18 · wifi-bands — Three Wi-Fi bands (`wifi-bands`, new)
Set from frame 1: an AP icon and an empty frequency axis, in a split frame so the range rings never cross the band
blocks.
- Desktop: AP at (220, 220) on the left, its label "access point (AP)" ABOVE it drawn as a solid-surface `Pill`, so
  b0's radiating arcs pass behind it (it fades on b1's first cue, before the rings draw); a short band axis on the right
  x 480–900, y 440 (block slots: 2.4 at x 540, 5 at x 700, 6 at x 860), data bars rising from it to y ≥ 300, the "not to
  scale" tag under the axis at (690, 466).
- Phone: AP at (270, 190) (its solid-surface label pill above it at y 150, fading on b1's first cue); band axis at y 620
  (blocks at x 120 / 270 / 420), data bars rising to y ≥ 540; "not to scale" start-anchored at (24, 530), fading on
  b2's first cue; a three-line legend lane start-anchored at x 40, y 400 / 432 / 464.

b0 SAY: "Now the air, the answer to Dana's fourth question: does it move? Wi-Fi is defined by the IEEE's 802.11 family, and the boxes that send it are wireless access points, usually just called APs. Wi-Fi uses three radio bands: two point four, five, and six gigahertz. That's the same unit as a cable's frequency, hertz: here, billions of waves per second."
- SHOW: «air» the AP starts radiating faint arcs; «move» a FiveQs callback chip "Does it move?" for 2 s (desktop
  end-anchored at (920, 50); phone end-anchored at (506, 46), so it never meets the title at (24, 48)); «802.11» a title
  "IEEE 802.11 · Wi-Fi" (desktop x 480–920, y 70; phone start-anchored at (24, 48)); «access» the AP's label pill
  "access point"; «APs» it adds "(AP)"; «three» three empty band blocks on the axis; «four» block 1 "2.4 GHz"; «five»
  block 2 "5 GHz"; «six» block 3 "6 GHz" (with the "not to scale" tag); «billions» tag "GHz = billions of waves / s"
  (desktop centred at (690, 494), under the "not to scale" tag and clear of b1's bars; phone y 500).

b1 SAY: "The trade-off is physics. Lower frequencies travel farther and pass through walls better. Higher bands have far more room for wide channels, the slices a band is cut into, which you'll see next, so they carry more data, but they fade faster. So two point four has the longest range, five is faster with more channels, and six is the fastest and cleanest, with the shortest range."
- SHOW: the AP's label pill fades on the beat's first cue (the term is already spoken); three range rings around the AP
  (desktop r 180 / 120 / 80, the 180 ring spanning y 40–400; phone r 170 / 120 / 80, the 170 ring at 35% where it nears
  the top margin), each tagged by its band: «farther» the 2.4 ring (phone: the title fades here); «walls» a wall slab
  (desktop x 352–364, y 60–400; phone horizontal at y 340): the 2.4 ring crosses it and continues 36 units beyond at
  60%, the 5 and 6 rings stop short of it; «room» the band blocks widen to show their room, caption "more room for wide
  channels" (phone y 500, replacing the GHz tag); «slices→lanes» thin lane dividers appear inside each block; «next» a small "→
  next" arrow on the caption; «data» a data-rate bar per band block grows (higher band, taller bar); «fade» the 5 and 6
  rings shrink in; «longest» tag "2.4: longest range"; «channels#2→ch5» "5: faster, more channels"; «cleanest» "6:
  fastest, cleanest, shortest range".
- Desktop: the caption at (690, 494) replaces the GHz tag; the three range tags in a column at x 60–360, y 420 / 448 /
  476 (under the rings). Phone: the tags are the legend lines at y 400 / 432 / 464 ("2.4: longest range", "5: faster,
  more channels", "6: fastest, cleanest, shortest").

b2 SAY: "Each band is divided into channels. On two point four, neighboring channels overlap, so only channels one, six and eleven can be used side by side without interfering. Think of the band as a road of fixed width. A wider channel is a wider lane: it carries more at once, but fewer lanes fit across the road. Unlike the QSFP lanes from earlier, these don't add up for one device."
- SHOW: «divided» the rings, the wall, the range tags and the caption fade; the 2.4 block expands across the axis area
  (desktop x 80–900, y 260–440; phone y 400–600) with eleven overlapping channel arches (GuideDiagram.js
  `channel-overlap` maths); «overlap» arches 1–5 highlight their overlap (amber); «eleven» arches 1, 6 and 11 stay
  solid, the rest fade, labels "1 · 6 · 11 (U.S.)"; «wider» the 2.4 arches shrink back and the 5 block expands with a
  row of lanes; «road→highway» one lane widens; «carries» it widens again and fills with more traffic; «fewer» the lane count
  drops "fewer lanes fit".
- Round-1 cues (panel round 1, built video; the builders set each event): «Think→think», «lane», «QSFP→qsfp»,
  «device→onedevice».

b3 SAY: "And two point four is crowded: microwave ovens and Bluetooth live there too. Six gigahertz is new and empty, but only the newest devices, Wi-Fi 6E and Wi-Fi 7, which you'll meet in a moment, can use it. That's why Brightwater's access points use two point four and five at the same time: two point four reaches the far corner of the waiting room through the walls, and five carries the X-rays in the exam room next to the AP. On the exam, range or walls means two point four; speed or crowding means five or six."
- SHOW: «crowded» the 2.4 block shrinks back; «microwave» a microwave icon on it; «Bluetooth» a Bluetooth icon; «empty»
  the 6 block glows clean; «6E» a tag "Wi-Fi 6E / Wi-Fi 7 only" over it (desktop end-anchored at (912, 280), above the 6
  bar; phone end-anchored at (506, 510), above the bars); «moment» the tag gets a small "→ next" arrow.
- Round-1 cues (panel round 1, built video; the builders set each event): «access→aps3», «time→time3», «corner»,
  «walls→walls3», «X-rays→xrays», «exam#2→exam3», «speed→speed3».

### 19 · wifi-std — The 802.11 standards (`wifi-table`, new; RowTable with band slots)
Set from frame 1: an empty table "Standard · Name · Bands · Top speed". The Bands column carries three small band slots
per row ("2.4 · 5 · 6", RowTable `slots`) that fill when the row's band is named, plus the text, so the memory trick in
b4 is three columns lighting (motion review SHOULD 21: the third ladder table in the video needed its own look).
- Desktop: x 40–920; header y 92; rows y 140 + 42 n (7 rows to y 392); columns x 60 (standard, mono 22), 250 (Wi-Fi
  name), 430 (band slots x 430–530, then the band text from x 540), 720 (speed); a lane y 430–520 for chips, tags and
  the LabStrip.
- Phone: header y 100 (19); rows y 140 + 58 n, two lines each: line 1 "802.11ac · Wi-Fi 5" (21 / 800, x 32) with the three
  band slots at its right end (x 420–506, 26-unit boxes); line 2 "5 GHz only · ≈ 6.9 Gbps" (19, x 32); last row ends y
  540; lane y 570–640.

b0 SAY: "Now the standards. Each one is 802.11 plus a letter or two, and since twenty eighteen the newer ones also have simple generation numbers, Wi-Fi 4, 5, 6 and 7, which is what you'll see on the box. Here's the ladder, oldest first. Listen hardest for the bands, because that's what the exam asks; as I go, sort each one into a bucket: two point four only, five only, or both. The speeds you only need roughly."
- SHOW: «standards» the header draws; «letter» a tag "802.11 + letter(s)"; «eighteen» the lane title "since 2018";
  «generation» it becomes "Wi-Fi generations since 2018:"; chips appear one per spoken number in the lane (desktop x 60–400, y 470; phone: the lane title at y 586, chips and the
  product box at y 622): «4→g4» "Wi-Fi 4",
  «5→g5» "5", «6→g6» "6", «7→g7» "7"; «box» a small product box "Wi-Fi 6" (desktop (520, 470); phone end-anchored at
  x 506); «oldest» an arrow down the left edge "oldest first"; «bands» the Bands header and its slots outline; «roughly»
  the Top speed header gets a small "≈" tag.
- Round-1 cues (panel round 1, built video; the builders set each event): «asks», «bucket», «both→bboth».

b1 SAY: "802.11b: two point four gigahertz only, eleven megabits. 802.11a: five gigahertz only, fifty-four megabits. 802.11g: two point four only, also fifty-four, bringing those speeds to two point four."
- SHOW: the lane chips fade; «802.11b» row "802.11b · — · 2.4 only" (its 2.4 slot fills); «eleven» its "11 Mbps";
  «802.11a» row "802.11a · — · 5 only" (5 slot); «fifty-four» its "54 Mbps"; «802.11g» row "802.11g · — · 2.4 only"
  (2.4 slot); «also» its "54 Mbps"; «bringing» a small arrow from a's speed to g's row.

b2 SAY: "802.11n is Wi-Fi 4: both bands, up to six hundred megabits, and it added MIMO, several antennas sending at once. 802.11ac is Wi-Fi 5: five gigahertz only, up to about six point nine gigabits in the standard."
- SHOW: «802.11n» row "802.11n · Wi-Fi 4 · 2.4 + 5" (two slots); «hundred» "600 Mbps"; «MIMO» a small multi-antenna icon
  "MIMO"; «802.11ac» row "802.11ac · Wi-Fi 5 · 5 only" (5 slot); «nine→ac69» "≈ 6.9 Gbps"; «standard» a small "(in the
  standard)" under it (phone: in the y 600 lane for this beat, since a 58-pitch row has no third line).
- Phone: the n row's line 2 "2.4 + 5 GHz · 600 Mbps · MIMO" (29 characters) with the MIMO icon at x 480.

b3 SAY: "802.11ax is Wi-Fi 6: both bands again, about nine point six gigabits, built for busy rooms. Wi-Fi 6E adds the six gigahertz band. And 802.11be, Wi-Fi 7, uses all three bands, at tens of gigabits."
- SHOW: «802.11ax» row "802.11ax · Wi-Fi 6 · 2.4 + 5" (two slots); «point» "≈ 9.6 Gbps"; «busy» a tag "busy rooms" in
  the lane (desktop y 470, with a short leader to the ax row; phone y 600); «6E» the ax row's Bands text becomes "2.4 +
  5 (6E: + 6)" and its 6 slot fills dashed; «802.11be» row "802.11be · Wi-Fi 7 · 2.4 + 5 + 6" (three slots); «tens»
  "tens of Gbps".
- Phone: the ax row's line 1 "802.11ax · Wi-Fi 6 / 6E" (the "/ 6E" types on "6E"), line 2 "2.4 + 5 GHz · ≈ 9.6 Gbps",
  which becomes "2.4 + 5 (6E: + 6) · ≈ 9.6 Gbps" (30 characters) on "6E".

b4 SAY: "Here's the memory trick for those bands. 802.11a and 802.11ac, the A and the A C, live on five only. The old pair, b and g, are two point four only. And 802.11n and 802.11ax, the ones with an N or an X, do both. Yes, ax starts with an A too, but the X wins. So a laptop that only speaks two point four will never even see a network broadcast only on five."
- SHOW: «trick» the band-slot columns outline; «A» the a and ac rows highlight (they are not adjacent, so no bracket)
  and their 5 slots glow, each with a "5 only" tag at its row's right end (phone: at the end of line 2); «b» the b row
  highlights; «g» the g row highlights, their 2.4 slots glow, tag "2.4 only"; «802.11n→n4» the n row highlights;
  «802.11ax→ax4» the ax row highlights; «both» both slots glow on the two rows, tag "both";
  «X#2→xwins» an amber tag "ax: the X wins → both" in the lane with a short leader to the ax row (desktop y 470; phone
  y 600 until the laptop replaces it; the ax row's right end holds only ≈ 80 units); «laptop» a laptop icon "2.4 only" and an AP "5 GHz
  only" in the lane; «see» the laptop's network list is empty, red ✕ (a fault for the user).

b5 SAY: "Two cautions about that speed column. These are theoretical maximums, for the best device right next to the AP with nobody else around. Real throughput is often half or less, and everyone on a channel shares it. And Wi-Fi is backward compatible: an old 802.11g laptop still connects to a Wi-Fi 6 AP on two point four, but only at g speeds."
- SHOW: «speed» the speed column outlines; «theoretical» it gets a tag "theoretical max"; «device» one laptop icon right
  next to an AP in the lane; «nobody» an empty room outline around them; «Real» the speed cells drop to 50% with "real:
  ½ or less"; «shares» a pie split among four users in the lane; «backward» a tag "backward compatible";
  «802.11g→oldg» an old laptop appears beside a Wi-Fi 6 AP; «connects» a link draws between them; «four→on24» the link
  label "2.4 GHz"; «speeds» it adds "· g speeds (54 Mbps max)".
- Lane items replace each other (phone y 600: "theoretical max · real: ½ or less" → the pie → "2.4 GHz · g speeds (54 max)").

b6 SAY: "So, the exam rooms. Today's access points are 802.11n, Wi-Fi 4, and a forty-megabyte X-ray, that's about three hundred twenty megabits, takes several seconds to open on a tablet. The vets' tablets support Wi-Fi 6, so Dana buys Wi-Fi 6 APs. Each one can pass more than a gigabit to its clients, so she cables them with Cat 6a and plugs them into multi-gigabit switch ports, two point five gig or faster. Otherwise the port behind the AP becomes the bottleneck. In Lab sixteen, you'll read which standard the exam-room laptop's card speaks."
- SHOW: «rooms» the table fades to 0 (not dimmed: filled shapes over dimmed words leave ghost text); Whiteboard card 4
  docks as its chip "Exam-room Wi-Fi · make it faster"; an exam-room drawing (AP on the ceiling, a tablet, a cable to a
  switch) fills the frame between the chip band and the LabStrip (desktop y 80–440); «802.11n→apn» the AP's tag "802.11n · Wi-Fi 4"; «forty-megabyte» an X-ray file "40 MB" with a
  slow bar; «tablets» the tablet's tag "Wi-Fi 6"; «buys» the AP's tag changes to "Wi-Fi 6" (amber change); «gigabit» "> 1
  Gbps" on its radio waves; «6a» its cable tag "Cat 6a"; «faster» the switch port's tag "faster than 1 Gbps"; «port» the
  cable and the port glow together; «bottleneck» a callback tag "weakest part: cable + port"; «sixteen» a LabStrip (one line) "Lab 16 · the laptop's
  Wi-Fi standard".
- Phone: AP at (270, 140), its tag to the right; tablet at (130, 330) "Wi-Fi 6" with the X-ray file beside it; the cable
  down the right side at x 460 to the switch at (400, 480) with "Cat 6a" on the cable; "faster than 1 Gbps" under the
  switch at y 530; "weakest part: cable + port" centred at (270, 420) (the cable runs at x 460); the LabStrip at y
  570–640.
- Round-1 cues (panel round 1, built video; the builders set each event): «megabits→mbits», «multi-gigabit→multigig».

b7 PIN exam SAY: "On the exam: 802.11a and 802.11ac never use two point four gigahertz, 802.11b and 802.11g never use five, and 802.11n and 802.11ax use both, with 6E adding six."

### 20 · sky — Cellular and satellite (`sky-links`, new; OrbitView)
Set from frame 1: a building with a Wi-Fi bubble (desktop (150, 330); phone (110, 300)).

b0 SAY: "Wi-Fi covers a building. To connect a whole site, or something far from any cable, there are two more wireless options. The first is cellular: the same mobile networks phones use. A cellular router takes a SIM card from a carrier, or a built-in eSIM."
- SHOW: «building» the bubble pulses; «site» a far-away site icon at the right; «options» a "?" between them; «cellular» a cell tower (Glyph `tower`)
  between them with radio arcs; «phones» a phone icon by the tower; «router» a cellular router at the site; «SIM» a SIM
  card slides into it; «eSIM» a small chip icon "eSIM".

b1 SAY: "4G LTE is widely available: typically tens of megabits, with about thirty to fifty milliseconds of delay. 5G is typically hundreds of megabits, with less delay. Its fastest bands, called millimeter wave, are very fast but short range and easily blocked, so most 5G coverage uses lower bands."
- SHOW: two rows in a lane (desktop x 420–920, y 120 / 180; phone x 24–516, y 470 / 510): «4G» "4G LTE"; «tens» it adds
  "tens of Mbps"; «fifty» "· 30–50 ms"; «5G» "5G"; «hundreds» it adds "· hundreds of Mbps"; «less» "· less delay";
  «millimeter» a narrow beam leaves the tower; «blocked» a tree blocks it (neutral ✕); «lower» a wide ring "lower bands:
  most coverage".
- Phone: the tower at (270, 300), the coverage ring r 100 (clear of the rows at y 470 / 510); the millimeter-wave beam
  goes up-right to a tree at (390, 210).

b2 SAY: "Cellular shines as a backup internet line, because it shares no cables with the main one; Dana could have picked it too, and a cellular router can be running the same day, with no digging. It's great for temporary sites and vehicles, like Brightwater's new mobile clinic, a van that visits farms. Just watch the data caps, and check the signal where the router will actually sit."
- SHOW: the 4G / 5G rows fade on the beat's first cue; «backup» Whiteboard card 3 docks as its chip "Backup internet ✓"
  (desktop top-left; phone top-right); «cables» a tag "shares no cables"; «picked» the chip extends "Backup internet ✓ ·
  or: cellular ✓"; «day→sameday» a tag "running the same day · no digging"; «temporary» a pop-up tent icon; «van» a van
  icon with a paw sign drives in (it stays for the rest of the scene); «caps» a data-cap gauge; «signal» signal bars at
  the router.
- Phone: the tent, van, gauge and signal bars in a lane y 560–640; the tags at y 470 / 510 (where the rows were).

b3 SAY: "Where there's no cable and no cell signal, like a farm in the hills, a dish talks to a satellite. And how high that satellite orbits decides almost everything. A geostationary satellite, GEO, sits about thirty-five thousand eight hundred kilometers up, and it stays over one spot, so the dish can stay fixed."
- SHOW: «Where→sky0» the tower, building, site, tags and chip fade AND the OrbitView's Earth arc draws; «farm» the van
  drives onto the arc to a farm; «dish» a dish on the van's roof; «orbits» a dashed altitude line rises from the dish into
  the empty sky; «geostationary» a GEO satellite far up with the scale-break marks and a "not to scale" tag;
  «kilometers» its altitude tag "≈ 35,800 km"; «spot» shown in the Earth's frame: faint star dots drift sideways while
  GEO stays locked above a pin on the farm, tag "turns with the Earth"; «fixed» the dish's tag "fixed dish ✓".

b4 SAY: "Picture the vet in that van, on a video consult with the main clinic over a GEO dish. Before I do the math: what will she notice? Think about how far her words have to travel."
- SHOW: «vet» a video-call window opens (desktop x 40–310, y 160–300, clear of leg 1 and of b3's dashed altitude line at
  x 330; phone x 260–516, y 250–390, solid `--surface` fill, right of the dashed van → GEO line (x ≈ 194–230 in that
  band) so its glow and pulse below stay visible; merged motion N1 / phone N1); «consult» two faces in it; «GEO» the dashed link line to GEO glows; «notice»
  a "?" pill; «travel» the GEO path pulses once along its dashed line.
- (Spoken guess G3, asked BEFORE the maths; answered in the next beat.)

b5 SAY: "The delay. Here's why, so stay with me: it's the one calculation I'll ask you to follow today. A request goes up thirty-five thousand eight hundred kilometers, and back down to a ground station, and the reply makes the same trip back. That's about a hundred forty-three thousand kilometers. Even at the speed of light, that takes nearly half a second before any processing, so real round trips are about six hundred milliseconds or more."
- SHOW: «delay» the call window shows a "…" lag (phone: the window folds to a one-line chip "call: lag …" centred at
  (270, 624), on the Earth body below the van and the station (box y 606–636), so the legs can draw and nothing in the
  chip line ever crosses them); «calculation» the distance counter and the GEO stopwatch frames
  draw empty ("0 km", "0 s"); «request» a request chip leaves the dish up leg 1 and the distance counter starts
  "35,800"; «down» leg 2 to the ground station, counter "× 2"; «reply» legs 3 and 4 back to the dish, counter "× 4";
  «forty-three» the counter settles "≈ 143,000 km"; «light» "÷ speed of light" (phone: the distance counter box is x 24–224
  so it fits; leg 1 is at x ≥ 244 there); «half» the stopwatch "≈ 0.48 s";
  «processing» "+ processing"; «six» the stopwatch "≈ 600 ms" (round trip).

b6 SAY: "So every time she finishes a sentence, more than half a second passes before she hears the other end start to answer, and they keep talking over each other. Notice you didn't need to know anything about the dish or the modem; the distance alone told you. That's the habit to keep. The fix is a low Earth orbit service, LEO: satellites only about five hundred to twelve hundred kilometers up, so the round trip drops to about twenty-five to sixty milliseconds."
- SHOW: «sentence» the vet's speech bubble ends; «hears» the reply bubble from the clinic arrives back at the van, while
  "≈ 0.3 s there" and "≈ 0.3 s back" appear (desktop start-anchored at x 600, y 214 and y 244, right of leg 2 and left
  of the GEO stopwatch: legs 3–4 retrace legs 2–1, so midpoint labels would stack; phone: the GEO
  stopwatch shows "0.3 s there" then "+ 0.3 s back" for 2 s each, then "≈ 600 ms" again) and the "≈ 600 ms" pulses;
  «talking» two speech bubbles overlap (amber "talking over each other"; phone: the chip at (270, 624) changes its text to
  "talking over each other" in amber, in the same bottom lane); «distance» the four
  legs flash in order; «habit→instinct» a ✓ burst on the stopwatch; «fix» the GEO link dims; «LEO» a fleet of LEO dots appears
  in the low band; «hundred» its altitude tag "500–1,200 km" (phone centred at (275, 488), between the legs
  at x 169 / 379); «drops» the LEO stopwatch frame draws UNDER the GEO one
  (each stopwatch titled "GEO" / "LEO"); «twenty-five» it reads "≈ 25–60 ms".
- Round-1 cues (panel round 1, built video; the builders set each event): «Notice→notice6», «dish→dish6».

b7 SAY: "LEO satellites race across the sky in minutes, so a service needs a large fleet of them, and the dish tracks them automatically. Both kinds need a clear view of the sky, and heavy rain or snow can weaken the signal, which is called rain fade. So the van uses 5G near town, and a LEO dish on its roof out at the farthest farms."
- SHOW: «race» the LEO dots move along the band; «fleet» more dots fill it; «tracks» the dish turns to follow one;
  «clear» a sky arc highlights; «rain» rain falls over the dish and its signal bars drop (amber); «fade» tag "rain fade";
  «5G→town» the van near a town icon with 5G bars; «roof» the LEO dish on the roof at the farm, ✓.

b8 PIN exam SAY: "On the exam, the two numbers to keep: GEO, about six hundred milliseconds round trip; LEO, about twenty-five to sixty milliseconds. GEO sits about thirty-five thousand eight hundred kilometers up; LEO orbits much lower."

### 21 · final — Dana's whiteboard, done (`media-final`, new; Whiteboard, AnnexMap, FiveQs)
Set from frame 1: the Whiteboard with its four cards (no ticks), as in the open.

b0 SAY: "Let's close the loop on Dana's whiteboard. Exam room four: a Cat 5 run with a broken pair, re-cabled with Cat 6, and up at a gigabit."
- SHOW: «loop» the cards pulse in turn; «four» card 1 highlights; «broken» its answer line "Cat 5 + broken pair";
  «re-cabled» its second answer line "→ Cat 6"; «gigabit» card 1's ✓, and its red sub turns `--text-secondary`.

b1 SAY: "The annex: single-mode fiber in the conduit, LC connectors at both patch panels, a 10GBASE-LR SFP+ optic in each switch, and plenum-rated cable wherever it crosses the return-air ceiling."
- SHOW: «annex» card 2 grows into the complete AnnexMap and the board fades to 0 while the map is up (a dimmed board would
  show through the map's shapes); each spec label types ON the map where it belongs: «single-mode» the cable lane
  "single-mode fiber · OS2" (phone: "single-mode fiber" at y 404, "OS2" at y 432); «LC» the panel tags "LC" at both ends
  (the clinic panel and the annex panel); «10GBASE-LR» the building lane tags "10GBASE-LR SFP+" in both buildings;
  «plenum-rated» the ceiling tag "CMP · OFNP", the desk tag "Cat 6 · CMP", and the cable lane adds "· OFNP" (phone: y 432
  becomes "OS2 · OFNP"); «ceiling» the map shrinks back into card 2, the board returns, and card 2 gets its ✓ and its
  two-line answer "single-mode · LC" / "LR · plenum".

b2 SAY: "The backup line: cable internet, RG-6 coax with an F-type connector into a cable modem, from a different company over different cables, so one digger is very unlikely to cut both lines. And the exam rooms: Wi-Fi 6 access points, cabled with Cat 6a. And the van: 5G near town, and a LEO dish at the farthest farms, because GEO's half-second delay would wreck a video call."
- SHOW: «backup» card 3 highlights; «RG-6» its answer "RG-6 · F-type"; «modem» "→ cable modem" and its ✓; «digger» two
  short vertical line stubs at the card's right edge (desktop +216 / +238; phone +200 / +214): a red ✕ on one (the cut
  fiber) and the ✓ stays on the other (coax); «rooms» card 4 highlights; «6a» its answer "Wi-Fi 6 · Cat 6a" and its ✓.
- Round-1 cues (panel round 1, built video; the builders set each event): «van», «LEO→leo», «GEO's→geo».

b3 SAY: "And notice how Dana decided every one: how far, how fast, what's nearby, does it move, and what it costs. Distance decides most choices: twisted pair a hundred meters, a DAC a few, multimode hundreds, single-mode kilometers. Then match everything end to end. And let the environment overrule the price: fiber or shielded cable near electrical noise, plenum cable in air spaces, a different medium for a backup line."
- SHOW: «notice» the FiveQs column returns on the right; rows light in turn: «far», «fast», «nearby», «move», «costs»;
  «Distance» the five rows fold into "5 questions ✓" (FiveQs `fold`) and a distance ladder draws in their place with four
  markers, ordered by distance: «twisted→copper» "twisted pair · 100 m"; «DAC» "DAC · a few m"; «multimode»
  "multimode · 100s of m"; «single-mode→sm3» "single-mode · km"; «match» its own pill "then: match end to end";
  «environment» a pill "environment beats price" with three small icons: «noise» a bolt captioned "fiber · STP",
  «plenum» a ceiling, «backup→bk3» a second line; «line→done» the four cards' ✓ pop together (chime on `done`).
- Desktop: the right panel x 640–920: "5 questions ✓" at y 104; the ladder drawn vertically at x 660, y 130–360, its
  markers labelled at x 690 (each ≤ 21 characters); the "match" pill at y 404; the environment pill at y 444 and its
  three icons on a row at y 484, the bolt's caption "fiber · STP" to the RIGHT of the bolt on the icon row (under it, it
  would reach y ≈ 512); all above the 516 safe line.
- Phone: FiveQs rows light at y 452–612 as in the open; on "Distance" they fold into "5 questions ✓" at y 420 and four
  bars draw at y 452 / 490 / 528 / 566, each from x 40 to at most x 260 (log length), with its label in one fixed
  column start-anchored at x 280 (merged motion N9 / phone N2; the phone multimode label is "multimode · 100s m", 18
  characters, and the longest, "twisted pair · 100 m", ends by x ≈ 493); the "match" pill at y 610; on "environment"
  it is replaced by the pill "environment beats price" alone, centred at (270, 600), and the three icons draw on a row
  under it at y 636: the bolt at x 60 with "fiber · STP" start-anchored at x 80, the ceiling at x 300, the second line
  at x 360.

### 22 · homework — Homework (`class-plan` homework)
rowCues: ['p', 'l14', 'l15', 'l16', 'quiz', 'next']; previewRows: true; pagesDesc: [['Day 1: pages 1–6', 'day1'],
['Day 2: pages 7–12', 'day2']]; lineCues: { l14: { desc: 'd14', opens: 'o14' }, l15: { desc: 'd15', opens: 'o15' },
l16: { desc: 'd16', opens: 'o16' } }; labDesc (homework only, so each lab row carries its day): {
'ch1-5-across-the-parking-lot': 'Day 2 · Fiber to the annex', 'ch1-5-the-backup-line': 'Day 3 · The coax backup line',
'ch1-5-reading-the-nameplates': 'Day 3 · Speeds and Wi-Fi' }; sub: desktop 'Before the next chapter · about 3½ hours over
3 days', phone 'About 3½ hours · 3 days' (the existing `sub`), with subCue: 'days' (Component change 8: the sub pulses on
its cue; this replaces v1's "3 days" title tag, which ClassPlan can't draw); rowDesc (Component change 8, with a phone
form): { quiz: { d: 'Day 3 · covers every page', p: ['Day 3 · covers every page', '80% finishes the chapter'] }, next: {
d: 'Network Topologies, Architectures, and Types', p: 'Topologies: from star to spine and leaf' } } (phone: the quiz row
reads "Day 3 · covers every page" / "80% finishes the chapter", no dangling dot; the next row fits one phone line and
shows what is said). Desktop lab rows read "Day 2 · Fiber to the annex" on the left and "~45 min · opens
brightwater-1-4-watch.pkt" on the right; phone lab rows put the time first (below).
Six rows: desktop rh = min(72, 396 / 6) = 66 (label y+26, description y+51, inside the 58-unit row); phone 6 × 80 = 480
≤ 522. Phone lab rows: "~45 min · Day 2 · Fiber to the annex" (36 chars ≤ 40) / "opens brightwater-1-4-watch.pkt";
Lab 14's line 2 is "opens brightwater-1-4-watch.pkt (Lab 13)" (40 characters ≈ 425 units from x 82, ends at x 507),
typed by `descAppend: { l14: ['(Lab 13)', 'thirteen', 1] }` (the line index 1 = the second description line, Component
change 8, phone N12a); the next row's glyphs come from `rowGlyphs: { next: [['star-topo', 'stars'], ['spine-leaf',
'spine']] }` (phone at (430, 534) and (480, 534), ≤ 26 tall; phone N12b).
The homework is about three and a half hours (Day 1 ≈ 40 min + Day 2 ≈ 80 + Day 3 ≈ 90 = ≈ 210 min), so it is split into
three days (the 1.4 panel lesson): Day 1 = pages 1–6; Day 2 = pages 7–12 then Lab 14; Day 3 = Labs 15 and 16, then the
quiz.

b0 SAY: "That's today's class. Your homework is about three and a half hours, so spread it over three days. Day one: read pages one to six: the copper, the coax, the fiber, and its connectors."
- SHOW: «class» the rows' frame (all rows at 35%); «homework→p» the pages row lights; «three#2→days» the sub "about 3½
  hours over 3 days" pulses; «six→day1» its description types "Day 1: pages 1–6"; «connectors» it pulses.

b1 SAY: "Day two: pages seven to twelve, then Lab fourteen, Across the Parking Lot, about forty-five minutes. You'll run fiber to the annex, and write the real parts list. It opens the file you saved at the end of Lab thirteen, Keeping Watch; if you don't have it, do that lab first. Every row in the homework list under this video opens its steps, so tonight, tap Lab fourteen."
- SHOW: «twelve→day2» the pages description adds "· Day 2: pages 7–12"; «fourteen→l14» the Lab 14 row; «fiber→d14» its
  line "~45 min · Day 2 · Fiber to the annex" types; «opens→o14» its "opens brightwater-1-4-watch.pkt" types;
  «thirteen» its second line adds "(Lab 13)" (`descAppend` line index 1; desktop: "(Lab 13 · Keeping Watch)" on
  «Watch→kw»); «first» the Lab 14 row pulses.
- Round-1 cues (panel round 1, built video; the builders set each event): «row→hwrow», «steps→hwsteps», «tap».

b2 SAY: "Day three: Lab fifteen, The Backup Line, about forty minutes, connects the cable modem over coax. It opens Lab fourteen's file. Then Lab sixteen, Reading the Nameplates, about thirty-five minutes: a survey of every link, wired and wireless. It opens Lab fifteen's file. Then take the chapter quiz."
- SHOW: «fifteen→l15» the Lab 15 row; «coax→d15» "~40 min · Day 3 · The coax backup line"; «opens→o15» "opens
  brightwater-1-5-annex.pkt"; «sixteen→l16» the Lab 16 row; «survey→d16» "~35 min · Day 3 · Speeds and Wi-Fi"; «opens#2→o16»
  "opens brightwater-1-5-backup.pkt"; «quiz» the quiz row lights and its "Day 3 · covers every page" types.

b3 SAY: "Score eighty percent, and chapter one point five is done. Next class is chapter one point six: the shapes networks are built in, from stars to spine and leaf. I'll see you there."
- SHOW: «eighty» the quiz row's "80% finishes the chapter" pulses; «Next→next» the "Next class: chapter 1.6" row;
  «shapes» its description types (desktop "Network Topologies, Architectures, and Types"; phone "Topologies: from star to
  spine and leaf"); «stars» a small star-topology glyph (Glyph `star-topo`, via `rowGlyphs`) on the Next row; «spine» a
  spine-and-leaf glyph (Glyph `spine-leaf`) beside it; «there» the row glows once.

---

## Class plan rows
Learning path: the default (one video → pages 1–12 → Labs 14, 15, 16 → quiz); no PATHS entry is needed. All rows come
from `classPlan()`.
- **Intro (plan):** today's video (54 / phone 64) → Read pages 1–12 → Lab 14 "Across the Parking Lot" → Lab 15 "The
  Backup Line" → Lab 16 "Reading the Nameplates" → Chapter quiz. Desktop 6 × 54 = 324; phone lab rows 80 (6 × 80 = 480).
  labDesc: Lab 14 "Fiber to the annex" · Lab 15 "The coax backup line" · Lab 16 "Speeds, standards, Wi-Fi". The quiz
  row reads "Chapter quiz" until plan b1 says "eighty percent finishes the chapter" (nothing shown before its word).
- **Homework:** pages 1–12 ("Day 1: pages 1–6 · Day 2: pages 7–12") → Lab 14 (~45 min, Day 2, opens
  brightwater-1-4-watch.pkt, the file Lab 13 "Keeping Watch" saved) → Lab 15 (~40 min, Day 3, opens
  brightwater-1-5-annex.pkt) → Lab 16 (~35 min, Day 3, opens brightwater-1-5-backup.pkt) → quiz (80%, "Day 3 · covers
  every page") → Next class: chapter 1.6 "Network Topologies, Architectures, and Types" (phone: "Topologies: from star to
  spine and leaf"). The sub reads "Before the next chapter · about 3½ hours over 3 days" (phone "About 3½ hours · 3
  days"). Total ≈ 210 min, spoken as "about three and a half hours".
- Lab pointers inside class (each one short; the lab explains its own output; all drawn with the shared two-line
  LabStrip): Lab 16 at names b4 (the 802.3 name of every clinic link), budget b4 (what each port negotiated, one end set
  by hand) and wifi-std b6 (the laptop card's standard); Lab 15 at coax b5 (R1 → cable modem → coax); Lab 14 at annex b3
  (build the link, write the parts list), optics b1 (fit a fiber module) and plenum b5 (spoken: "it goes on your Lab
  fourteen parts list"; a footer on the quote card). Packet Tracer caveats spoken in class, both there to stop a lab
  from contradicting the video: optics b1 "Packet Tracer makes you power the switch off first; a real switch doesn't need that"
  (Lab 14 step 2), and budget b4 "see that it no longer shows as negotiated" (Lab 16 step 3: the ping still works, only
  the "a-" prefix goes).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** annex b1 → b2: "…newer multimode, OM3 or OM4, would work fine… Yet Dana pulls single-mode. Why? Think about
  that conduit." → "Digging that conduit… is the expensive part… If you thought about the next upgrade, not just
  today's, that's exactly how a network planner thinks." (quiz Q17)
- **G2** optics b6 → b7: "The supplier has a box of 10GBASE-SR optics on sale. Will the link come up?" → "No. SR means
  short reach… If you went straight to the letters in the name, that's the fastest way to answer this on the exam."
  (quiz Q3, Q6)
- **G3** sky b4 → b5–b6 (v2: asked BEFORE the maths, so the line before it no longer answers it): "Picture the vet…
  over a GEO dish. Before I do the math: what will she notice? Think about how far her words have to travel." → "The
  delay. Here's why…" (the arithmetic) → "Notice you didn't need to know anything about the dish or the modem; the
  distance alone told you. That's the habit to keep." (quiz Q12; reworded in panel round 1 so the three praise lines
  don't share one formula)
- Check-ins before big steps: categories b3 ("Now the part people mix up"), fiber-modes b2 ("so I'm going to slow
  down"), budget b3 ("Here's the trap"), sky b5 ("so stay with me: it's the one calculation I'll ask you to follow
  today"). The half-time point is spoken in connectors b0 ("We're about halfway through today's class: the twisted
  pair, the coax, and the glass itself are behind you"), at 50% of the words (script: 2,964 of 5,906 words precede it).
- Teacher voice (v2, teacher review M4): ten first-person lines to one learner (v1 had three): map b0 "Nobody keeps them
  all after one viewing, so I'll tell you…" (also the normalize-the-struggle line), twist b1 "Let me show you the trick,
  because it comes back later today" (paid off in dac b2), categories b1 "I want you to watch the speed and distance",
  categories b4 "I've left the rest to the reading", fiber-modes b2 "so I'm going to slow down", connectors b3 "I've
  seen this one cost a tech a whole afternoon", plenum b4 "If you remember one rule from this scene", sky b4 "Before I
  do the math", sky b5 "the one calculation I'll ask you to follow today", homework b3 "I'll see you there".
- What to memorize, said BEFORE or WITH the numbers: categories b1 (watch speed and distance) and b4 (the 100 m trick),
  fiber-modes b7 ("To memorize: yellow means single-mode"), connectors b2 (the tricks) and pin b6, optics b3 ("Q means
  quad"), wifi-std b0 ("Listen hardest for the bands… sort each one into a bucket… the speeds you only need roughly") and b4 (the trick, with "the X
  wins"), sky b8 ("the two numbers to keep").
- The five questions are called back mid-class where they decide something: categories b6 ("Dana's second question: how
  fast?"), annex b0 ("Her first question, how far"), dac b0 ("Dana's fifth question, cost, decides it"), plenum b0 ("her
  third question, what's nearby"), wifi-bands b0 ("Dana's fourth question: does it move?"); panel round 1 added the
  second and fifth.
- The cold open's question (open b0, "So why does the image crawl in…?") is the story hook, not a think-moment: b1 narrows
  it ("something between them can't keep up") and categories b6 answers it on the diagram.
- Rhetorical questions answered in the same beat (not guesses): twist b1 ("Why twist them? Let me show you the trick."),
  fiber-light b1 ("How does the light stay inside?"), plenum b0 ("where does it run? Above the drop ceiling.").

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

## Lessons from the 1.3 and 1.4 reviews, applied up front (updated after round 1)
| Finding (docs/video-review-panel.md, 1.3 and 1.4 review logs; round 1 of this plan) | How this plan handles it |
|---|---|
| A payoff delivered as a typed text card over the diagram | Every annex spec item is applied ON the AnnexMap where it belongs (cable lane, both panels, inside each building, the ceiling band, the desk run), on its spoken word; the order details in optics b7 type into the order slip that replaced the sale box (a three-line legend, allowed by the 1.4 lesson); the final's whiteboard answers are two short lines per card, and the five questions light in a column, never a paragraph card |
| A picture that contradicts the narration | Checked beat by beat: the multimode tag says "OM3 / OM4 … today: ✓ 1 / 10 Gbps" until the word "forty" changes it; the DSL path fades only on "picks"; twinax is drawn beside coax with 2 vs 1 conductors on the words that say so; the hair is drawn to scale beside the 125 µm cladding; the broken pair is "pins 7–8", a pair only gigabit uses, so 100 Mbps still works (SME M3) |
| A story chip that invites the wrong exam answer | Whiteboard cards appear only in the scene that solves them (card 1 in categories b6, card 2 in annex, card 3 in coax b4 and sky b2, card 4 in wifi-std b6), never while a different answer is being taught, and always as a full-size `dock` chip |
| Analogies as text tables | The hallway runners are drawn ON the two fiber runs (fiber-modes b3, Hallway, single file arriving with the same spacing); the road-and-lane picture is a lane widening on the 5 GHz block (wifi-bands b2: "a road of fixed width… a wider lane", and "unlike the QSFP lanes… these don't add up for one device"; panel round 1); "baseband vs broadband" is one lane vs five lanes (names b1) |
| Labels on panel borders, chips over device labels, paths through labels | Every shared drawing has named label lanes (AnnexMap slots, LinkPath's two lanes and two bracket tiers, CableEnd, OrbitView counters clear of the legs); phone labels live in right-hand lanes that nothing else uses; round 1's coordinate fixes are in each scene |
| Text scaled below the floor (round 1: scaled corner cards and mini maps) | Never scale text (Conventions): Whiteboard `dock` chips, `scale` props that scale shapes only, no mini maps (dac b5's annex is a one-line strip; plenum b5 changes the prints on the Section it already shows) |
| 35 seconds of numbers, then "don't memorize those" | What to memorize is said up front: categories b1 ("watch the speed and distance; the megahertz only explains why"), wifi-std b0 ("Listen hardest for the bands… the speeds you only need roughly"), then the tricks (categories b4, wifi-std b4, optics b3, connectors b2); Cat 7 is handed off in one sentence with its one trap |
| A scene undoing an earlier claim | The exam-vs-field Cat 5 nuance keeps both pills on screen and the pin starts with the exam rule; "S = short" in names is extended, never corrected, in fiber-modes b5; round 1 removed four more: connectors b0 ("the twisted pair, the coax, and the glass itself are behind you", not "every cable", and not "the copper", since the DAC is copper too), annex b1 (OM3 / OM4, after OM1's 33 m), names b4 ("Cat 6a for the full hundred meters", after Cat 6's 55 m), sky b6 (half a second before she hears the answer, i.e. the round trip) |
| A guess the line before it answers (round 1: G3) | G3 is asked before the GEO maths; the answer beat praises the method the learner could actually use ("the distance, not the equipment") |
| A lab that contradicts the class (round 1) | optics b1 says Packet Tracer needs the power off; budget b4 promises only that the port "no longer shows as negotiated"; Lab 16 step 1 now explains SW1's a-100 desks |
| A long homework not split into evenings | Homework is about three and a half hours, spoken as three days, and each row carries its day on screen |
| A title card reusing a lab's name | Title "Copper, Glass, and Radio"; labs are "Across the Parking Lot", "The Backup Line", "Reading the Nameplates" |
| "Last scene" said early | No "last scene" line; the final says "Let's close the loop" |
| Terms used before they're taught | Defined on first use: transmission medium, attenuation, EMI, UTP, STP (spoken in full) and Spanning Tree placed ("a switch feature you'll meet in chapter two"), patch panel (twist b6: "the strip in the network closet where the wall cables end"), frequency / hertz, enhanced / augmented, 8P8C, DSL, IEEE, baseband, solid-core cable (budget b0: "each of the eight wires is one stiff strand of copper"; panel round 1), permanent link, full / half duplex, autonegotiation, DOCSIS, Bayonet Neill–Concelman, core / cladding / total internal reflection, micron, wavelength, **optic** (fiber-light b2: "the small laser module a fiber plugs into"; recalled in fiber-modes b4), mode, modal dispersion, conduit ("a buried pipe"), ferrule, coupler, polarity, UPC / APC, transceiver / module, form factor, hot-swappable, lanes, breakout, SAN (callback to 1.2), coded optics ("modules carrying an ID the switch checks"), DAC, passive DAC ("no electronics boosting the signal"), twinax, AOC, drop ceiling ("the hanging tile ceiling"), air handler ("the building's big fan unit"), plenum, non-plenum, riser, OFNP, AP, channel, MIMO, generation numbers (wifi-bands b3 names 6E / 7 as "the newest devices… which you'll meet in a moment"), backward compatible, SIM / eSIM, millimeter wave, GEO, LEO, rain fade. "Multimode / single-mode" are NOT used in names: names says "S is short, L is long", and fiber-modes b5 pays it off |
| Forward reference left hanging | names b2 "you'll see why in a few minutes" → fiber-modes b5; names b3 "a C means twinax copper, which you'll meet later today" → dac b2; twist b1 "it comes back later today" → dac b2; open b1 "we'll find it early in today's class" → categories b6; connectors b1 "the plug-in modules we meet next" → optics b0 |
| No praise after think-moments / no half-time point | Every G answer praises the method in different words; half-time in connectors b0 |
| Lab detail delivered in class | No Packet Tracer quirks in class beyond the power-off clause (optics b1) that keeps Lab 14 from contradicting "hot-swappable" (Switch-PT, Coaxial7 ↔ Ethernet6, a-full / a-100 notation, WPC300N, 192.0.2.0/30 are all left to the labs) |
| Phone cells without words | Every phone row uses words ("5 GHz only · ≈ 6.9 Gbps", "same protocol ✓"); real-world colour swatches carry their colour names and an outline |
| Spoken number split across subtitles | No addresses are spoken. Long numbers stay inside one sentence fragment: "thirty-five thousand eight hundred kilometers", "a hundred forty-three thousand kilometers", "two hundred fifty meters" (NUM_WORD keeps each run together) |
| Cue key reused in a scene; cue on the wrong occurrence | Checked by script (Motion plan check); "SFP+ / SFP" and "QSFP+ / QSFP" occurrences counted by hand and by script; layout notes name other events in plain words, never in guillemets |

## Motion plan check (counted, not estimated)
Method (scratchpad l15/plancheck.py, kept with the plan's scratch files; since v2 its stillness limit is 11 words, an
optional second argument; the v1 script, limit 14, is kept as plancheck-v1.py): for every beat, every cue word's position in the SAY (first occurrence, or #n, using `normWord` and the
`cueIndex` rule), whether it is found at all, duplicate keys per scene, cue order, and the longest run of spoken words
with no new event across each scene (beat tails joined to the next beat's head; pins excluded; a scene's set counts as
the first event). **v2 target (motion review M2): ≤ 11 spoken words between new on-screen events**, about 4.4 s at the
150 wpm planning rate, ≈ 5 s with a sentence stop: under the 6 s stillness gate with margin. **v3 result (re-run after the confirmation round, 119 beats): every cue word found at the intended occurrence, no
duplicate keys, no out-of-order cues, longest run ≤ 11 words in every scene.** The motion designer's own script
confirmed the same on v2; the one hidden run it found (phone sky b4: the «GEO» glow and «travel» pulse happening
behind a full-width call window) is fixed by moving the phone window to x 260–516. The three v3 beat splits (twist,
categories, names) add no words and keep every run.
Continuous motion that also covers runs (not counted by the script, so not relied on): the X-ray bar creeping through
open b0–b1, the fiber pulses through fiber-light, the half-duplex arrow alternating through budget b2, the LEO dots
racing in sky b7. The class-plan's moving bar is not counted as motion; the homework's typed lines carry the events.

| scene | longest run (words) | scene | longest run (words) |
|---|---|---|---|
| open | 11 | optics | 11 |
| title | 5 (icons draw from frame 1) | dac | 10 |
| map | 10 | plenum | 11 |
| plan | 10 | wifi-bands | 11 |
| twist | 11 | wifi-std | 11 |
| categories | 11 | sky | 11 |
| plugs | 9 | final | 10 |
| names | 11 | homework | 11 |
| budget | 11 | | |
| coax | 11 | | |
| fiber-light | 10 | | |
| fiber-modes | 11 | | |
| annex | 10 | | |
| connectors | 11 | | |

Drawn cues added in v2 to reach the target (each a real event, not a mark): open «leads», «parking», «bookings»; twist
«receiver», «electrical», «FTP», «chapter», «closet»; categories «change», «stricter», «designed», «comes»,
«everything», the «full» ghost cell, the 6a ★; names «read», «TV», the block-3 glow, «later»; budget «split», «stiff»,
«flexible», «plug», «turns», «same»; coax «coaxial», the street-coax draw, «inventors», the DSL fade, «unlikely»;
fiber-light «strand», «gives», «nearby», «differently», «module», the beam cone; fiber-modes «width», the half-speed
pulses, «idea», «farther», the narrow hallway, «line», «laser», «detector», «thirteen», «short», «colors», «classic»,
«match»; annex «far», «out», «OM3», «fine», «pipe»; connectors the three ticked icons, «shape», the latch ticks,
«other», «leaves», the B tag, «afternoon», «meets»; optics the power-off sub, «fastest»; dac the ghost optics, «ten»,
«passive», «ends», «size», «SFP28»; plenum «nearby», «tile», «fan», «way», «replace», «ordinary», «fourteen»;
wifi-bands «move», «access», «room», «highway», «carries», «moment»; wifi-std «eighteen», the four generation chips,
«bands», «roughly», «standard», «g», the n and ax rows, «device», «nobody», the 2.4 GHz link label, «port»; sky «less»,
«picked», the same-day tag, «calculation», «travel», «distance», «instinct», «drops»; homework «Watch», «stars»,
«spine», «there». (Written here in guillemets only as a list; in the scenes each appears once, in its own beat.)

Other motion rules: one main mover per beat; each scene's set drawn from its first frame (plenum's floor 1 at its final
position, sky's Earth arc drawn before the van parks on it); in-scene stage changes fire on the beat's first cue word
(so no frame is empty while the narrator gets there); every transition dissolves; no camera moves (the closet in
connectors b4 is a composed close-up, the 1.1 CLOSED-shot pattern). Colour: red only for the faults listed in the
conventions; neutral ✕ for limits and wrong choices; amber for traps and changes; never a ✕ and a ✓ on one object
(plugs b2's ticket swaps its ✕ for the ✓).

## Pronunciation watch-list (phonemize every one IN CONTEXT before recording; add SPOKEN fixes only after checking)
Proposed SPOKEN replacements (audio only; the subtitle keeps the exam form). Check each with `Tokenizer().phonemize`
in its sentence first; several may already read correctly.
- Categories: "Cat 5e" → "cat five E"; "Cat 6a" → "cat six eh" (the letter-A rule: a bare "a" reads as "uh");
  "Cat 5", "Cat 6", "Cat 7", "Cat 8" (check they read "cat five" etc., not "C A T").
- 802 names: "802.3" → "eight oh two dot three"; "802.3ab" → "eight oh two dot three eh B"; "802.11" → "eight oh two
  dot eleven"; "802.11a" → "… eleven eh"; "802.11b" → "… eleven B"; "802.11g" → "… eleven G"; "802.11n" → "… eleven N";
  "802.11ac" → "… eleven eh C"; "802.11ax" → "… eleven eh X" (never "axe"); "802.11be" → "… eleven B E".
- wifi-std b4's trick (new in v2): "the A and the A C" → "the eh and the eh C"; "an N or an X" (check "an ex"); "ax
  starts with an A" → "eh X starts with an eh" (the bare "ax" must not read "axe"); "the X wins" (check "the ex").
- Ethernet names: "10GBASE-SR" → "ten gig base S R"; "10GBASE-LR", "10GBASE-ER" ("E R"), "10GBASE-T" → "ten gig base T";
  "1000BASE-T" → "thousand base T" (the SME notes "one thousand base T" is also common; either is fine); "SR4" → "S R
  four"; "BASE" alone → "base".
- Letters: "IEEE" → "I triple E"; "UTP", "STP", "FTP", "EMI", "DSL", "PVC", "LTE", "SIM" ("sim"), "eSIM" ("ee-sim"),
  "SFP" ("S F P"), "SFP+" ("S F P plus"), "SFP28" ("S F P twenty-eight"), "QSFP" ("Q S F P"), "QSFP+", "QSFP28", "DAC"
  ("dack"), "DACs" ("dacks"), "AOC" ("eh O C"), "RJ45" ("R J forty-five"), "RJ11" ("R J eleven"), "RG-6" ("R G six"),
  "RG-59" ("R G fifty-nine"), "BNC", "SC", "LC", "ST", "MPO", "UPC", "APC" ("eh P C"), "OS1", "OS2" ("O S two"), "OM1",
  "OM3", "OM4", "OM5" ("O M five"), "CMP", "CMR", "CM", "OFNP", "APs" ("A P's" → "eh P's"), "AP" ("eh P"), "SANs"
  ("sans"), "MIMO" ("my-moh"), "GEO" ("gee-oh"), "LEO" ("lee-oh"), "4G", "5G", "6E" ("six E"), "DOCSIS" ("dock-sis"),
  "F-type" ("F type"), "eight P eight C", "LEDs" ("L E D's"), "CompTIA" ("comp-TEE-uh").
- Names: "Bayonet Neill–Concelman" → "bayonet neel CON-sel-man" (new in v2); "Keeping Watch" (Lab 13's name).
- Panel round 1 (checked in context): "1000BASE-SX and LX" reads "one thousand base S X … L X" (no rule needed);
  "GEO's" dropped its s ("gee-oh"), so a SPOKEN rule GEO's → "geo's" was added; the verb "use" after a plural noun
  read as the noun ("yoos": "access points use", "fiber-TV networks use", "802.11ax use both", "optics use", "links
  use", "never use", "even use", "long use"), so those subjects joined the existing "… use" → "yooz" rule; "6E adding
  six", "QSFP", "X-rays", "multi-gigabit", "indoor-outdoor", "fiber-TV", "R1", "switch's", "twenty-eight" all read
  correctly.
- Letter-A contexts (the existing rules may not cover them): "position A", "A-to-B" ("eh to B"), "the letter A", "a for
  augmented" (the spoken letter: "eh for augmented"), "e for enhanced" ("E for enhanced").
- Words: "coax" ("co-ax"), "coaxial", "twinax" ("twin-ax"), "twinaxial", "plenum" ("PLEE-num"), "non-plenum",
  "ferrule" ("FAIR-ul"), "multimode", "single-mode", "solid-core", "geostationary", "baseband", "autonegotiation",
  "Bluetooth", "millimeter", "microns", "nanometers", "attenuation", "hot-swappable", "eSIM", "Brightwater", "Dana".
- Numbers (check each reads as written): "eight fifty", "thirteen ten", "fifteen fifty", "sixty-two and a half", "a hundred
  twenty-five", "two hundred fifty", "fifty-five", "eighty-five", "ninety-five", "thirty-three", "two point four", "six
  point nine", "nine point six", "twenty eighteen", "thirty-five thousand eight hundred", "a hundred forty-three thousand",
  "five hundred to twelve hundred", "twenty-five to sixty", "forty-megabyte", "forty-gig", "ten-gig", "hundred-megabit",
  "three and a half hours".

## Component changes (shared components; every chapter's frames that use them must be re-checked)
1. **lessons.js**: register '1.5' as one lesson `{ ...LESSON_NP_1_5, audio: AUDIO_NP_1_5 }` with `draft: true` until it
   ships; no PATHS entry (the default path is right).
2. **Glyph** (np-1-2.js): new kinds `twist`, `coax`, `fiber`, `optic`, `dish`, `tower`, `motor`, `tablet`, `star-topo`,
   `spine-leaf` (title-icons, small icons, homework b3). Re-capture 1.2 / 1.4 frames only if Glyph's shared code changes
   (adding kinds does not). Existing kinds reused: 'ear', 'lock', 'modem', 'disks' (via `Appl`).
3. **KIT**: export `MediaIcon` from LessonAnims.js (open b3 reuses its copper / fiber / radio icons; it is unexported
   today). Its copper icon uses `--warning` for one wire; the open draws it with a prop `mono` (both wires in text
   colours) so amber keeps its meaning. `TicketCard` is already in KIT (plugs b2, Whiteboard cards).
4. **LabStrip** (np-1-4.js), **two-line variant** (new in v2, phone review M2): a `sub` prop draws a second line (19 / 600,
   `--text-secondary`) under the title, each line typed on its own cue (`p` for the title, `subP` for the sub); with
   `sub` the strip is h 64 on desktop (y 456–520) and h 70 on phones (y 570–640). The existing `items` pills (end-anchored
   120 units apart) are not used in 1.5, because the long phrases overlapped the title and each other. Without `sub`
   nothing changes; re-check the 1.4 frames that use LabStrip anyway.
5. **class-plan**: homework uses the existing `pagesDesc`, `lineCues`, `labDesc`, `previewRows` and `sub` plus change
   8; intro uses `labSlots` (as 1.3). A homework `labDesc` overrides the intro's (separate scene visuals).
6. **part-map**: no change (single part, 11 items: phone card y 104–618; desktop two columns 6 + 5); the phone aside
   at pAt (270, 592) is checked in the first capture.
7. **Real-world colour swatches**: a small `Swatch({ x, y, name, fill })` in np-1-5.js with a fixed fill, a 2-unit
   `--text-primary` outline and its colour name as text; documented as the one exception to "CSS variables only"
   (fiber-modes b6–b8; connectors b5).
8. **class-plan `rowDesc`, `sub` phone form and `subCue`** (homework; v2 extends v1's planned `rowDesc`, phone review
   M4): `rowDesc { rowCueKey: text | { d: desktopText, p: phoneText | [line1, line2] } }` replaces a row's description by
   its row cue, for any row kind (labDesc only reaches lab rows); the phone form replaces ClassPlan's built-in phone
   quiz text (`${sub} · ${desc lower-cased}`, which gave "80% finishes the chapter · day 3 ·" / "covers every page").
   Used for the quiz row ("Day 3 · covers every page" / phone "Day 3 · covers every page" + "80% finishes the
   chapter") and the next row (phone "Topologies: from star to spine and leaf"). `sub` may also be `{ d, p }`, and
   `subCue` pulses the sub on its cue (homework b0 «days»). With none of these, nothing changes; re-check the 1.3 / 1.4
   homework frames anyway.
   v3 adds three more ClassPlan options (phone confirmation N12), all built (none accepted as a workaround):
   - **`descAppend` line index:** `descAppend { rowCueKey: [text, cue, lineIndex] }`; `lineIndex` 1 types onto the row's
     SECOND description line (today `descAppend` only reaches the first). Homework b1: `{ l14: ['(Lab 13)', 'thirteen',
     1] }` → "opens brightwater-1-4-watch.pkt (Lab 13)" (40 characters, ends at x ≈ 508 on phones).
   - **`rowGlyphs`:** `rowGlyphs { rowCueKey: [[glyphKind, cue], …] }` draws small Glyphs (≤ 26 units tall) on a row.
     Homework b3: `{ next: [['star-topo', 'stars'], ['spine-leaf', 'spine']] }` (phone at (430, 534) and (480, 534); the
     row's line 1 "Next class: chapter 1.6" ends by x ≈ 327).
   - **`subCues`:** `subCues { rowCueKey: cue }` holds a row's `sub` back until its cue (ClassPlan otherwise draws the sub
     with the row). The intro's quiz row: `{ quiz: 'eighty' }`, so "80% finishes the chapter" appears on "eighty", not
     about a second early with the row.
   With none of these, nothing changes; re-check the 1.3 / 1.4 intro and homework frames anyway.
9. **AnnexMap minimum label pitch when scaled** (phone confirmation N13): with `scale` < 1, `annexSlots(P)` keeps a
   26-unit minimum pitch between lane labels and pushes the lower label down. The 28-unit phone pairs (cable 404 / 432,
   annex optic 548 / panel 576) would otherwise be 19.6 apart at 0.7 and 22.4 at 0.8, and 19-unit labels touch. Lint
   at 1.0, 0.8 and 0.7 with every label on.
10. **LinkPath fixed phone label positions** (phone confirmation N7): switch 110, cord 1 144 / 166, panel 204, wall
   315 / 339, jack 428, cord 2 468 / 492, PC 540 (second numbers = bracket labels), instead of "each at its segment's
   middle y", which put cord 1's bracket line on the "patch panel" label.

## New components (build risk and what each reuses; ratings after the motion review)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| Whiteboard (shared) | open, categories, coax, annex, wifi-std, sky, final | Medium | KIT `TicketCard` card look; card geometry fixed; the `dock` chip state (never a scaled card); lint alone with long subs and every dock text |
| FiveQs (shared) | open, annex, plenum, wifi-bands, final | Low | small glyphs; `compact`, `fold` and one-row `chip` states; the open's give-way state for the heading |
| LinkPath (shared) | categories, budget | **Medium-high** | two label lanes, two bracket tiers, `x1`, `stretch`, the vertical phone layout; lint every state with all labels on |
| PairRun (shared) | twist, (dac b2 mini trace) | **Medium-high** | sine wires with crossings, motor strokes, the three-lane "Receiver" scope with line-style legends; lint every state |
| CableEnd (shared) | twist, coax, fiber-light, fiber-modes, dac | Medium | five kinds; `labelSide` right / below |
| FiberRun (shared) | fiber-light, fiber-modes | **Medium-high** | rays reflecting at the core boundary, pulses (`speed`), smear, receiver strip; split from the analogy and the bend |
| Hallway (shared) | fiber-modes | Medium | top-down hallways morphing from the cores; single-file and abreast runners |
| FiberArc (shared) | fiber-light | Low | a static gentle arc with a ray that follows it; no bend engine |
| Plug (shared) | plugs, coax, connectors | Medium | ported 1:1 from GuideDiagram.js `ConnectorShape` + latch actions + `silhouette` |
| Optic + SwitchFace (shared) | optics, dac, fiber-modes | Medium | modules slide into cages; lanes; DAC / AOC / breakout variants; Glyph `optic` for small icons |
| AnnexMap (shared) | annex, connectors, optics, final | **High** | np-1-3.js `VpcMap` slot API (`annexSlots(P)`, per-slot `o` / `hi` / `lbl`); both panel lanes, the evolving cable-lane label, `scale` with full-size labels; lint at 1.0 and 0.7, every label on, desktop and phone |
| Section (shared) | plenum | Medium | floor 1 at its final position from frame 1; a phone top band; fan in the air handler; smoke riding the arrows |
| OrbitView (shared) | sky | Medium | Earth arc, LEO band, GEO with scale breaks, star dots, four legs; counters and stopwatches clear of the legs |
| RowTable (shared) | categories, optics, wifi-std | Medium | multi-column ladder with sub-lines, per-cell cues, phone two-line rows, optional band `slots`; one lint target for three tables |
| Swatch | fiber-modes, connectors | Low | fixed fill + outline + printed colour name |
| `media-open` | open | Medium | room drawing + X-ray viewer window → Whiteboard morph, FiveQs |
| `pair-twist` | twist | Medium-high | PairRun, CableEnd 'utp' / 'stp', ground wire, closet outline |
| `cat-ladder` | categories | Medium | RowTable, LinkPath, the exam-room payoff with both pills kept |
| `rj-plugs` | plugs | Low-medium | Plug rj45 / rj11, jack variant, TicketCard |
| `name-decode` | names | Medium | name plate split, lane picture, reach ruler (labels alternate; phone legend), reading list, LabStrip |
| `link-budget` | budget | Medium | LinkPath brackets and stretch, two ports + advertisement cards, Glyph 'lock' |
| `coax-line` | coax | Medium | CableEnd coax, RG columns, Plug actions, backup chain (Glyph 'modem'), street split |
| `fiber-core` | fiber-light | Medium | FiberRun, FiberArc, to-scale end views, wavelength strip, optic + beam cone |
| `fiber-modes` | fiber-modes | **High** | two FiberRuns, Hallway, comparison columns, swatches, demo rows |
| `annex-fiber` | annex | Medium | AnnexMap, comparison band, surge ghost line, LabStrip |
| `fiber-plugs` | connectors | Medium-high | ferrule/coupler, four Plugs, polarity diagram, closet close-up, polish tips |
| `optic-slots` | optics | **High** | SwitchFace, Optic, RowTable family table, breakout, FC look-alike (Appl 'disks'), checklist, AnnexMap at 0.7, order slip |
| `dac-rack` | dac | Medium | rack (moved left), DAC / AOC, CableEnd twinax + coax, the annex strip |
| `plenum-air` | plenum | Medium | Section, quote card ↔ chip, ratings ladder |
| `wifi-bands` | wifi-bands | Medium | split frame: AP rings left, band blocks right; `channel-overlap` arch maths; lane widths |
| `wifi-table` | wifi-std | Medium | RowTable with band slots (phone two-line rows), exam-room drawing |
| `sky-links` | sky | **Medium-high** | tower, van, OrbitView, call window ↔ chip, two stopwatches |
| `media-final` | final | Medium | Whiteboard, AnnexMap grow / shrink with the board faded, FiveQs fold, distance ladder |

Suggested build order: Whiteboard, RowTable, LinkPath, CableEnd, Plug, FiberRun / Hallway / FiberArc, AnnexMap (each
linted alone) → open … names → coax … connectors → optics … plenum → wifi-bands … final. Files: np-1-5.js (shared),
np-1-5a.js (open … budget), np-1-5b.js (coax … connectors), np-1-5c.js (optics … plenum), np-1-5d.js (wifi-bands …
final).

## Questions for the confirmation round (all answered; recorded here)
1. **"One digger … very unlikely" (SME S11). ANSWERED, DONE:** keep "very unlikely" (SME and teacher: the honest
   teaching line; no practice item depends on "can't", and the related distractor "Same provider and likely the same
   path, so one cut could take out both" is consistent with it). Chapter page 2 and Lab 15's briefing were changed to
   match outside the plan (Chapter text alignment 4). The beginner: it reads naturally and doesn't weaken the story.
2. **802.11ac at "up to about six point nine gigabits in the standard" (SME S8). ANSWERED: confirmed.** No quiz, check
   or pretest item keys 3.5 or 6.9 Gbps (the pretest's 802.11ac item tests the 5 GHz band only); 6.9 is the standard
   maximum on the same basis as ax's 9.6 (8 streams, 160 MHz); the chapter cell's "(up to 6.9 Gbps in the standard)"
   matches.
3. **LEDs for older multimode (SME S2). ANSWERED: keep it as spoken.** Third-party N10-009 material and practice sets
   consistently teach "multimode: LED (or VCSEL); single-mode: laser"; "LEDs on older gear and low-cost lasers today" is
   also accurate for real gear. The optic definition was changed to match (SME N3: "a light source, usually a laser"),
   and the chapter's table and recap now say the same (alignment 4).
4. **Cat 5e's "stricter noise limits between the pairs, because gigabit sends on all four pairs at once". ANSWERED:
   accurate, confirmed.** Cat 5e added power-sum NEXT, ELFEXT and return-loss limits because 1000BASE-T sends on all
   four pairs both ways at once; the line explains why 5e is the minimum for NEW runs, and b6 states the field reality,
   with both pills kept (the phone pill now keeps "good", SME N4). The beginner did not conclude that gigabit can't run
   on Cat 5. The SME's optional softer wording was not needed.
5. **Duplex-mismatch cause, "it sees a collision, stops and resends". ANSWERED: acceptable at this level, confirmed.**
   Collisions in the first 64 bytes are resent; late ones are dropped, and the full-duplex side sees FCS / CRC errors
   and runts, which "errors" covers (chapter 5.2 teaches late collisions later). The SME's optional tighter line was not
   needed.
6. **Merged phone layouts. ANSWERED:** motion and phone confirmed twist b4's label stack, annex b1's 0.8 map + band
   at y 524–640, sky's counters, coax's street split and final's desktop ladder; each with fixes, all applied in v3
   (the twist amber tag on two lines; the annex row-3 phone text; the sky call window at x 260–516 and a bottom-lane
   chip; the coax houses and gauge fading on "DSL" and desktop street-split coordinates; the final phone ladder in one
   label column at x 280).

## Review log
**Round 1 (plan review, 2026-12-12).** Five reviewers (SME, master teacher, motion designer, blind beginner, phone
learner) reviewed DRAFT v1; all five reviews passed grading. Verdicts: SME accurate with 5 MUST (251 of 271 claims
correct); teacher APPROVE AFTER FIXES (6 MUST); motion 18 MUST (mostly geometry); beginner 43 / 43 on the quiz, 4 MUST
(terms before use, two contradictions); phone NOT READY (19 MUST, mostly layout). v2 applies every MUST-FIX and every
SHOULD-FIX, and the NICE items that cost a sentence or less. Where reviewers overlapped, their fixes were merged into one
change (listed under the first reviewer who raised it).

- **SME:** M1 wifi-std trick rewritten so 802.11ax survives ("802.11n and 802.11ax, the ones with an N or an X, do
  both. Yes, ax starts with an A too, but the X wins"; amber "ax: the X wins → both" tag; watch-list). M2 sky: "half a
  second passes before she hears the other end start to answer" (round trip), with "≈ 0.3 s there / back" on the legs.
  M3 the broken pair is "pins 7–8" with "100 Mbps: pins 1-2, 3-6" / "1 Gbps: all 4 pairs". M4 optics b1 adds "Packet
  Tracer makes you power the switch off first; a real optic doesn't" + the LabStrip sub. M5 annex b1 "newer multimode,
  OM3 or OM4". S1 wifi-bands: same unit (hertz), "higher bands have far more room for wide channels". S2 LEDs on older
  multimode (b4 + pin). S3 "non-plenum" spoken and tagged. S4 "Bayonet Neill–Concelman after its two inventors". S5 Cat
  7's trap clause + ★ on Cat 6a. S6 (merged with teacher M2) connectors b0. S7 "twisted pair: 100 m" in the open's note
  and the final's ladder. S8 802.11ac ≈ 6.9 Gbps "in the standard". S9 "fiber or shielded cable near electrical noise" +
  "match end to end" as its own pill. S10 (merged with phone S1) budget b4 "see that it no longer shows as negotiated".
  S11 "very unlikely to cut both" in coax b5 and final b2 (chapter + Lab 15 alignment is a confirmation question). S12
  all eleven precision fixes (budget "or less", "up to about ten kilometers", "Cat 6a for the full hundred meters",
  "grounded end to end can collect", "don't mate properly", "CompTIA spells them out as", "no radiated signal", "cable and
  port", "a letter or two", "behind Ethernet and Wi-Fi standards", "scenario question"). S13 "(U.S.)" on 1 · 6 · 11,
  Cat 8's "2,000 MHz", "Maker A / Maker B", "Fibre Channel (FC)". Chapter alignment: the hair fix confirmed and done.
- **Master teacher:** M1 "optic" defined at first use (fiber-light b2) and recalled in fiber-modes b4 (merged with
  beginner M2). M2 connectors b0 "the copper, the coax, and the glass itself are behind you". M3 wifi-std b0 "Listen
  hardest for the bands… the speeds you only need roughly" before the numbers; b4 starts "the memory trick for those
  bands". M4 all six first-person lines (ten in total now). M5 map b0 "Nobody keeps them all after one viewing… a trick
  for the hardest" (merged with beginner S11), fiber-modes b6 "To memorize: yellow means single-mode", sky pin "the two
  numbers to keep". M6 G3 asked before the maths, with new praise. S1 coded optics glossed. S2 patch panel glossed at
  twist b5. S3 conduit = "a buried pipe". S4 "the plug-in modules we meet next". S5 the categories pin starts "Cat 5
  means a hundred megabits". S6 the three five-question callbacks (annex, plenum, wifi-bands). S7 wifi-std b2 split
  (n + ac | ax + 6E + be). S8 "about three and a half hours". S9 connectors exam pin. S10 "Where the picture stops
  working". S11 Lab 16 step 1 (done outside the plan). NICE applied: duplex-mismatch cause sentence, STP spoken in full
  with Spanning Tree placed, names b3's Lab 16 tie, plenum b5's Lab 14 parts list, drop ceiling and air handler glosses,
  DSL "weakens with distance". CHECK: Day 1 ≈ 40 min kept (pages 1–6 of a 75-minute reading).
- **Motion designer:** M1 (merged with phone M1 / M3) Whiteboard `dock` chips, no scaled text, no mini maps, AnnexMap
  `scale` with full-size labels. M2 stillness target ≤ 11 words, with every listed cue added (and more for the new
  runs v2 created; list in Motion plan check). M3 categories sine sample in the row area; the table fades (not shrinks)
  in b4. M4 LinkPath two lanes + two tiers + `x1` 840 for the stretch, and categories b4 labels every part it names.
  M5 twist b4 fades pair + motor + tag, X-ray icon left, b5 panel below the ring, the tag fades on «trick». M6 plenum
  floor 1 at its final position, quote card ↔ chip, ladder in floor 2's room. M7 sky arc before the van, phone call
  window, LEO stopwatch under GEO's. M8 wifi-bands split frame. M9 open heading / icons / medium line / slots, short
  notes. M10 annex comparison band. M11 fiber-modes: no long arrows, phone columns, b7 demo rows, Hallway with single
  file + the SAY tweak "the group arrives exactly as it started". M12 names ruler labels alternate, E end-anchored,
  positions and exits, no faint content. M13 connectors tag lines. M14 dac rack moved left, rings below on phones. M15
  final vertical ladder in the right panel, annex LC panel lane, two-line card-2 answer. M16 optics order slip. M17
  wifi-std 6E inline, chips in the lane, table fades to 0. M18 phone overflows (categories, coax, plugs ticket with ✕
  replaced by ✓). SHOULD 1–24 all applied (Receiver heading + line legends, bookings calendar, X-ray viewer window, two
  coax slots, coax phone bands, trio labels and positions, FiberArc, categories «full» moved, one wall tag, centred
  closet close-up, SFP module place, wider checklist, Earth-frame stars, 4G / 5G rows fade, conduit evolving label,
  board fades under the map + ticked subs turn secondary, swatch outlines + "⚠ upgrade trap" pill, phone next / quiz
  rows, plan quiz row before "eighty", AP label above, band slots, "4 + 4" arrows, aside pAt CHECK, the half arrow's
  ambient motion). Reuse adopted: VpcMap slot API, RowTable, ConnectorShape, FiberRun split, Glyph 'ear' / 'lock' /
  'modem', Appl 'disks', `channel-overlap` maths.
- **Blind beginner:** M1 (merged with SME M1) the trick; M2 (merged with teacher M1) "optic"; M3 patch panel: glossed at
  twist b5 (teacher's wording) and added to categories b4's list of parts ("ends on a patch panel in the closet"); M4
  (merged) connectors b0. S1 Cat 5e's stricter limits / four pairs (SME confirmation question 4). S2 and S3 merged with
  SME S12 / M5. S4 Spanning Tree placed ("a switch feature you'll meet in chapter two") rather than dropped, since the
  objective's STP acronym is a real exam trap. S5 twist b4 adds "fiber, coming later, ignores that noise completely" (Q14).
  S6 coded optics (teacher's wording). S7 passive DAC glossed. S8 "the newest devices, Wi-Fi 6E and Wi-Fi 7, which you'll
  meet in a moment". S9 sky b2 "a cellular router can be running the same day, with no digging" (Q42). S10 "solid-core
  cable… one stiff wire per conductor". S11 merged with teacher M5. S12 names b0 "Each version adds letters after 802.3,
  like 802.3ab". Optional Q7 aid applied: dac b5 "SFP+ for ten gig and SFP28 for twenty-five".
- **Phone learner:** M1 dock chips (merged). M2 LabStrip two-line variant (Component change 4) with every strip's text.
  M3 scale shapes only; the dac annex strip; optics map at 0.7 with full-size labels. M4 three and a half hours; the
  quiz and next rows' phone text via `rowDesc` phone forms; the "3 days" tag via the existing `sub` + `subCue` (Component
  change 8). M5–M19 all applied (attenuation on phones, twist label stack + amber at y 600, categories phone texts,
  names ruler legend + two-line reading rows, budget brackets at x 34 / 64 with no "+", coax street labels, fiber-modes
  start-anchored columns, connectors line pitch, optics two-column family table + order slip, plenum phone top band,
  sky counters at y 116–196 + call window chip, final phone ladder, dac rings, wifi-bands legend lane, wifi-std ax row).
  S1 merged with SME S10. S2 "Lab thirteen, Keeping Watch" spoken and "(Lab 13)" on the row. S3–S14 applied (X-ray
  panel, card 3 icon at the corner, both pills kept, motor at (160, 104), coax right-lane leaders, runners in wider
  hallways, swatches moved up, names b0 / b1 phone places, sky b1 rows, non-adjacent rows highlighted without a bracket,
  exam-room drawing on a faded table, card 3 line stubs, coax houses and gauge). C1 done outside the plan (Lab 16 step 1).
  C2 kept as story (Chapter text alignment 3). C3 the desk is "office desk" on every map. C4, C5 left as capture checks.
- **Not applied (deliberately):**
  - Beginner S4's alternative of dropping Spanning Tree: kept and placed instead (see above).
  - Beginner M2's fiber-light wording ("the port the light comes from"): the decision was to define "optic" at its first
    use, so the teacher's gloss is used and the beginner's fuller definition goes in fiber-modes b4.
  - Beginner M3's twist b5 wording ("the wiring closet where the cable ends"): the teacher's gloss keeps the term
    "patch panel" and defines it in the same breath.
  - Motion M2's open-b1 "continuous bar" alone: kept, but the «leads» cue was added too, because the script can't
    count ambient motion.
  - SME S11 in the chapter and Lab 15: not edited in v2 (that pass edited only the plan). DONE since: chapter page 2 and
    Lab 15's briefing now say "very unlikely" (confirmation question 1).
  - Where motion and phone gave different phone coordinates, one layout was chosen per scene (confirmation question 6):
    twist b4 uses phone M6's label stack, annex b1 uses a 0.8 map with a band at y 524–640 (motion's band position
    collided with the map), sky uses phone M15's counters and a call window that folds to a chip in b5 (needed once G3
    moved before the maths), final b3 uses phone M16's bars ordered by distance.

**Confirmation round (2026-12-12) → v3 APPROVED.** All five reviewers returned APPROVE WITH CHANGES and confirmed that
every round-1 MUST-FIX and SHOULD-FIX was applied (beat numbers in the round-1 entry above refer to v2). v3 applies
every required change and every N-item from the five confirmation reports, NICE ones included; no further round is
needed. v3: ≈ 5,906 words, 119 beats (three beat splits, no words added by them), plancheck clean at ≤ 11 words.
- **SME:** N1 sky b8 pin rewritten so both numbers carry "milliseconds" (merged with teacher N1, whose wording is
  used: "GEO, about six hundred milliseconds round trip; LEO, about twenty-five to sixty milliseconds. GEO sits about
  thirty-five thousand eight hundred kilometers up; LEO orbits much lower."). N2 connectors b6 "And never plug a blue
  UPC into a green APC." N3 fiber-modes b4 "a light source, usually a laser, that sends", tag "light source (laser)";
  fiber-light b2's "the small laser module" kept as the first gloss. N4 phone pill "Field: good Cat 5 can do 1 Gbps".
  N5 coax b5 tag "separate cables ✓"; final b2 "…into a cable modem, from a different company over different cables,
  so one digger is very unlikely to cut both lines" (merged with beginner N4). N6 the stale "can't" / non-plenum items
  marked DONE (Chapter text alignment 4, Questions, the round-1 "Not applied" line). Q1–Q5 answered and recorded in
  "Questions". The optional softer Q4 / Q5 wordings were offered as optional, not as N-items, and were not needed.
- **Master teacher:** N1 (merged above). N2 wifi-bands b0 "Dana's fourth question". N3 twist b4 split: b4 = UTP,
  shielding, X-ray, fiber; new b5 = the STP / FTP sentence; the ground beat is now b6. N4 the optic gloss (merged with
  SME N3, the SME's "usually a laser" wording). N5 map aside "normal: nobody keeps it all", then "★ what to memorize",
  "+ tricks" (built as three `tags` entries, phone C4). N6 both optional splits applied: categories b1 (framing + Cat
  5) / b2 (Cat 5e + Cat 6), names b3 (lanes, C) / b4 (the reading list + Lab 16); later beats renumbered and every
  reference outside the scenes updated. Q1 answered (keep "very unlikely"; DONE in chapter and lab).
- **Blind beginner (43 / 43, all taught):** N1 connectors b0 "the twisted pair, the coax, and the glass itself are
  behind you" (cue «twisted→cu»). N2 the STP sentence reordered ("nothing to do with file transfer, or with Spanning
  Tree, a switch feature you'll meet in chapter two") and given its own beat (teacher N3). N3 wifi-bands b1 "wide
  channels, the lanes a band is split into, which you'll see next" (with «lanes» and «next» cues to keep the run ≤
  11). N4 merged with SME N5. N5 not applied as worded (see below). N6 optics b1 "; a real switch doesn't need that."
- **Motion designer:** N1 sky: phone call window x 260–516, y 250–390 (merged with phone N1), folding in b5 to a
  bottom-lane chip at (270, 624) whose text becomes the amber "talking over each other" in b6; desktop window x 40–310;
  desktop "≈ 0.3 s there / back" start-anchored at x 600, y 214 / 244. N2 wifi-bands rings r 180 / 120 / 80, wall x
  352–364, AP label a solid pill that fades on b1's first cue (merged with phone N9), GHz tag (690, 494), 6E tag
  (912, 280) / phone (506, 510). N3 dac speeds tag end-anchored (912, 492), phone trace x 260–500, y 500–550 (merged
  with phone N8), the lane tag fades at b4, the stub merged (see phone N8). N4 annex pill on two lines at (460, 220 /
  246), phone row 3 "40/100G at 250 m ✕", the twisted-pair ✕ tag fades on «puzzle». N5 the "⚠ upgrade trap" note at
  (680, 500), extended on «thirty-three». N6 twist "fiber:" / "ignores it" under the glyph; closet tag start-anchored
  at x 510. N7 plenum b5 card y 142–256; b4's fiber line in floor 1's plenum band. N8 coax: «DSL» fades the houses and
  gauge; desktop street-split coordinates. N9 final phone ladder (merged with phone N2); desktop bolt caption beside the
  bolt. N10 optics map y 40–310, pill (480, 340), slip y 372–498, 0.7 building lane at 19 units, SFP modules dim in
  place, phone b1 tag and LabStrip fade on «Optics→ff0». N11 open heading at 20 units from x 628. N12 wifi-std "X wins"
  tag in the lane, phone lane title y 586 / chips y 622, exam-room drawing y 80–440. N13 categories wall tag (451, 384)
  and age tag (451, 410). N14 eye warning at (850, 470). N15 connectors phone y 526; the halfway pill and icons fade on
  «Four».
- **Phone learner:** N1 sky (merged above; the LEO altitude tag centred at (275, 488); the distance counter box x
  24–224). N2 final: bars ≤ x 260, labels in one column at x 280 (the motion "multimode · 100s m" text), the
  environment pill alone at (270, 600) with its icons on a row at y 636. N3 annex "✕ stops at 100 m" in the phone lane
  (row 3: motion's "40/100G at 250 m ✕" chosen; both fit, it keeps "250 m"). N4 coax houses and gauge fade on b5's
  first cue; short labels at y 88; "separate cables ✓" at (170, 236). N5 twist amber tag on two lines (y 590 / 618;
  merged with motion's two-line fallback), X-ray icon at (80, 170), fiber tag at (506, 170), red tag y 610. N6
  fiber-modes headers "Single-mode · L, E" / "Multimode · S"; trap pill at (270, 440); headers fade on «rule». N7
  LinkPath fixed phone label y (Component change 10). N8 dac: trace (merged), "look-alike" in the y 600 lane in b3, the
  stub from the clinic building under the fiber line with "a few m" (merged with motion N3: in its own lane, it never
  crosses the labels above the line). N9 wifi-bands chip end-anchored at (506, 46); AP label a solid pill. N10 wifi-std
  lane placements. N11 card 3's calendar on its answer line. N12 a–c `descAppend` line index, `rowGlyphs`, `subCues`
  (Component change 8; `subCues` built, the early sub not accepted). N13 AnnexMap minimum label pitch (Component change
  9). Every placement in the "minor gaps" table applied (categories, budget, names, connectors, plenum, optics,
  wifi-bands, fiber-light). C5 (the categories pin on a phone card) stays a first-capture check.
- **Merged coordinates (as the coordinator asked, one layout per item, every label in its own lane):** sky phone call
  window x 260–516, y 250–390 (right of the GEO line for motion, inside phone's x ≥ 250); twist amber tag two lines at
  y 590 / 618 on phones, one line at (300, 440) on desktop; final b3 phone bars ≤ x 260 with one label column at x 280
  and "multimode · 100s m"; dac stub from the clinic building under the fiber line, ✕ + "a few m" in that lower lane;
  annex row 3 "40/100G at 250 m ✕".
- **Not applied (deliberately):** beginner N5 ("the small module that sends the light" in fiber-light b2): the
  coordinator's instruction keeps "the small laser module" as the first gloss (it is what makes the eye warning matter),
  and the light-source wording goes in fiber-modes b4. Teacher N4's plain "a light source that sends": the SME's "a
  light source, usually a laser" is used instead (it keeps the «laser» cue word and the single-mode contrast).

**Panel round 1 (built video, 2026-12-13).** Five reviewers (SME, master teacher, motion designer, blind beginner,
phone learner) reviewed the built and recorded video. The narration changes below were decided by the coordinator from the
five reviews and applied here and in ch-1-5-lesson.js; visuals are fixed
by the builders afterwards. Cue KEYS were kept; where a cue word left the line, its key was retargeted to a new word
(shown as «newword→key» in the SHOW lines). New cue keys for the added words are listed in each changed beat's
"Round-1 cues" line, so every run stays ≤ 11 words (plancheck: 0 problems; 6,203 words, 120 beats).
- categories b6 (beginner MUST, teacher S7, SME I8): one story, exam rule first: "So, exam room four, and Dana's second
  question: how fast? … For the exam, stop there: Cat 5 means a hundred megabits. But in the field, Dana also tests the
  cable, and one of its four pairs is broken, so the ports fell back to a hundred, which needs only two pairs; gigabit
  needs all four. …" Retargeted: real → "field", designed → "also", fixed → "gigabit#2"; new howfast, fellback.
- categories b4 (beginner, teacher): the false "so" removed: "…rarely installed in the U.S. For ten gig at a hundred
  meters, the answer you want is Cat 6a." min10 → "answer".
- budget b0 (beginner): "where each of the eight wires is one stiff strand of copper" (no "conductor" before coax
  teaches it); new walls. budget b3 (teacher): collision defined in place ("it thinks two senders collided, the way two
  people talking over each other garble the line, and it stops and resends"); collision → "collided"; new garble.
  budget b4 (SME I1): Lab 16's switch warned about ("that lab switch's desk ports top out at a hundred"); new negot,
  top100.
- open b4 (teacher): "twisted pair, the ordinary cable at every desk"; new tp.
- twist b6 (beginner, SME I6): "A shield that isn't continuous end to end, and bonded to ground, the electrical path that
  drains the noise away, can collect noise…"; grounded → "continuous"; new bonded, drains.
- names b4 (SME): "And 1000BASE-SX and LX follow the same letters: multimode and single-mode."; new sxlx, sxmm.
- coax b5 (beginner): "the clinic's router, R1, the cable modem…".
- fiber-light b0 (SME I7): "gives off no signal anyone could pick up without touching the glass"; nearby → "touching".
- fiber-modes b4 (SME I4): "cheaper light sources, mostly at eight fifty: LEDs on older gear…" (chapter page 5's
  light-source row now says "mostly at 850 nm" too). b5 (SME I3): "L and E optics almost always run on single-mode";
  new e5. b6 SPLIT (beginner, teacher) into b6 (jackets and grades, through "lime on OM5") and b7 ("To memorize: …
  And old orange fiber is a classic reason a ten-gig upgrade fails…"), cues memorize / colors / classic / fails /
  thirtythree moved to b7; the old b7 (the match rule) is now b8 and the exam pin b9. References elsewhere in this plan
  were renumbered.
- connectors b0 (teacher): "is fine work" (no second "precise"). b5 (teacher): "The angle sends any reflected light
  into the cladding instead of back at the laser, so provider and fiber-TV networks use it."; new reflect, clad, provider.
- optics b2 (beginner): "So the plain name is one gig, and the plus or the twenty-eight just means faster in the same
  size slot."; new plain, plus. optics b4 (beginner): "Fibre Channel, a storage protocol, not a kind of fiber"; new fckind.
- plenum b0 (beginner): "rated CM, which means general purpose, the cheaper kind". plenum b5 (SME MUST M2): "the annex
  fiber, which also lies in a wet conduit, becomes an indoor-outdoor cable that's also rated OFNP"; new wet. Lab 14 step
  6 now asks for the cable's jacket as well as its rating, and its verify text says "indoor/outdoor single-mode cable
  with an OFNP rating where it crosses the return-air plenum". Chapter page 9's annex example names only the desk
  cable's rating (it never states the fiber's jacket), so it was left as it is.
- wifi-bands b1 (teacher MUST): "the slices a band is cut into"; lanes → "slices". b2 (teacher MUST): the road analogy
  mapped ("Think of the band as a road of fixed width. A wider channel is a wider lane… fewer lanes fit across the road.
  Unlike the QSFP lanes from earlier, these don't add up for one device."); highway → "road"; new think, lane, qsfp,
  onedevice. b3 (teacher MUST): the Brightwater dual-band example and the exam cue ("range or walls means two point
  four; speed or crowding means five or six"); new aps3, time3, corner, walls3, xrays, exam3, speed3.
- wifi-std b0 (teacher MUST): "as I go, sort each one into a bucket: two point four only, five only, or both"; new asks,
  bucket, bboth. b6 (beginner, teacher, SME I5): "that's about three hundred twenty megabits" and "plugs them into
  multi-gigabit switch ports, two point five gig or faster. Otherwise the port behind the AP becomes the bottleneck.";
  new mbits, multigig. Pin b7 (SME I2): "…use both, with 6E adding six."
- sky b6 (teacher S8): the third praise line varied ("Notice you didn't need to know anything about the dish or the
  modem; the distance alone told you. That's the habit to keep."); instinct → "habit"; new notice6, dish6.
- dac b0 (teacher S7): "Now the opposite problem, and Dana's fifth question, cost, decides it."; new fifth, cost5.
  With categories b6, all five questions are now named in class.
- final b2 (teacher S5): the van closed ("And the van: 5G near town, and a LEO dish at the farthest farms, because GEO's
  half-second delay would wreck a video call."); new van, leo, geo.
- homework b1 (phone MUST 3): "Every row in the homework list under this video opens its steps, so tonight, tap Lab
  fourteen."; new hwrow, hwsteps, tap.
- **Not applied (deliberately):** DOCSIS said twice (not an N10-009 1.5 leaf); dropping the Spanning Tree aside (plan
  decision: the STP letters are a real exam clash); a Lab 13 duration (not needed); a "three-quarters" marker (pacing is
  fine with the halfway line).
- **Re-recording:** every changed beat, plus fiber-modes b8 and b9 (unchanged text, but the split moved their audio
  keys).
