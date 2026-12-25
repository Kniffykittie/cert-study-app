# Network+ 2.4 Physical Installations, Part 2 "Power, climate, and fire" — video plan

Status: DRAFT v1

Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-2-3b.md (APPROVED v2.1, the newest Part 2) and
network-plus-2-3.md (how a Part 1 file owns the shared sections). **Sibling plan written at the same time:**
docs/video-plans/network-plus-2-4.md (Part 1 "The closets: cables, racks, and air", pages 1–6), which OWNS the shared sections:
`CHAPTER_2_4_MAP`, the learning path (`PATHS['network-plus']['2.4']`), both parts' class-plan rows, `LAB_DESC_2_4`, the conventions, the
chapter pronunciation watch-list, the shared drawings in np-2-4.js (Building, RackElevation, RackSide, AisleView) and the one list of
chapter / lab conflicts. This file references them by name and was **reconciled with Part 1's DRAFT v1** on 2026-12-25 ("Requests to Part 1"). Chapter 2.4 has no pilot lesson: both parts are new.

## Goals
- Objective 2.4 ("Explain important factors of physical installations") has 14 leaf bullets. **Seven live on this part's pages (7–11)
  and are taught here:**

  | Leaf bullet | Taught in |
  |---|---|
  | Uninterruptible power supply (UPS) | problems (what and why), types (three designs), size, runtime, blink; pin types b9 |
  | Power distribution unit (PDU) | pdu (four grades); feeds (separate PDUs) |
  | Power load | size b5–b7 (watts, headroom); amps (amps, 80%); feeds; blink b0–b3; pin feeds b5 |
  | Voltage | volts (120 / 208 / 230–240, auto-ranging) |
  | Temperature | temp (intake, 18–27 °C, alerts); closet |
  | Humidity | humidity (ESD vs condensation, 40–60%); closet |
  | Fire suppression | detect (triangle, detection, EPO, classes), sprinklers (four types), agents (clean agents, halon, CO₂); pin agents b6 |

  The other seven (IDF, MDF, rack size, port-side exhaust / intake, patch panel, fiber distribution panel, lockable) are Part 1's; rack
  size is worked a second time on the MDF (rack), port-side exhaust is recalled in temp b1, and all seven appear in final b0–b1's walk.
- Supporting ideas the quiz, checks and labs need, each taught in a beat: AC, DC and the inverter (types b0–b1); transfer time and why a
  few milliseconds usually don't matter (types b6–b7); VA vs watts, apparent vs real power, power factor (size b1–b4); capacity vs runtime
  (size b0, runtime b0–b1); circuit, breaker, trip (amps b0); continuous load and why 80% (amps b3–b4); load sharing vs redundancy (feeds b3);
  1 W ≈ 3.41 BTU/h and why power and cooling are planned together (heat); measuring at the intake (temp b0–b1); ESD, dew point,
  condensation (humidity b1–b2); single trigger vs two triggers (sprinklers b4–b6).
- Reading-only extras (named at most, with the reason): the ASHRAE dew-point ranges ("that can wait", humidity b3); switched PDUs' other
  options; the chapter's interactive `power-load` tool (homework b0 points to it) and `airflow-check` (homework b1, page 4).
- Labs (this part's homework):
  - **Lab 36 `ch2-4-power-and-air` "Power, Air, and the Rack"** (45 min; opens brightwater-2-4-closets.pkt, saves
    brightwater-2-4-power.pkt): `show power inline` on CoreSW; the MDF rack 10U → 15U → 24U; 520 + 60 + 350 = 930 W, 7.75 A of 12 A, ≈ 3,173
    BTU/h, UPS ≈ 1,163 W → 1,500 VA / 1,350 W line-interactive, PDU choice; save and reload CoreSW; port-side exhaust for the top-of-rack
    switch. Its **rack and airflow steps are Part 1's topics**: recalled in rack (whole scene) and temp b1.
  - **Lab 37 `ch2-4-healthy-closets` "Keeping the Closets Healthy"** (45 min; opens brightwater-2-4-power.pkt, saves
    brightwater-2-4-healthy.pkt): MonitorServer 10.61.10.6 as the syslog server for CoreSW and IDF2SW; the cut backbone seen from the core;
    the temperature / humidity alert plan; the fire plan; IDF2SW's console password, timeout, secret and banner.
  - Lab 35 (Part 1's homework) needs nothing from this part (checked: rooms, trunk, closet, cable schedule, patch panel map).

### Quiz map (every pretest item, page check and quiz item on this part's pages → the beat that teaches it)
| Item | Answer | Taught in |
|---|---|---|
| Pretest 3: what a UPS does that a PDU doesn't | keeps equipment running when mains power fails | open b5; pdu b1; lookalikes b0 |
| Pretest 4: very low humidity | static discharge | humidity b1, b4; lookalikes b2 |
| Pretest 5: needs a detector alarm and an open head | pre-action | sprinklers b5–b6; pin agents b6 |
| Check ups 1: always runs from the inverter, no transfer | online (double conversion) | types b4–b5; pin types b9 |
| Check ups 2: 1,500 VA at power factor 0.9 | 1,350 W | size b3 |
| Check power 1: 1,560 W on 120 V, 15 A | no: 13 A exceeds 12 A | amps b7 |
| Check power 2: connecting two power supplies | separate PDUs on separate circuits | feeds b1–b2; pin feeds b5 |
| Check environment 1: where to measure | at the equipment's air intake | temp b0–b1 |
| Check environment 2: 85% relative humidity | condensation and corrosion | humidity b2, b4 |
| Check fire 1: no water, no residue | a clean-agent system | agents b0 |
| Check fire 2: handheld for an electrical fire | Class C, CO₂ or clean agent | detect b4; pin agents b6 |
| Check compare 1 (matching): UPS, PDU, two panels | power on / shares power / copper / fiber | pdu b1; lookalikes b0 (panels: Part 1) |
| Check compare 2: apparent and real power | VA and watts | size b1–b2; lookalikes b0 |
| Q11: voltage regulation but still switches | line-interactive | types b3; pin types b9 |
| Q12: a UPS during a long cut | bridging to a generator or a shutdown | runtime b3 |
| Q13: why runtime falls with more equipment | more load drains the battery faster | runtime b0–b1 |
| Q14: power-cycle one device from home | switched PDU | pdu b3–b4 |
| Q15: why 208 V helps a 2,400 W rack | fewer amps for the same watts | volts b1–b3 (heat unchanged, the wrong option: b3) |
| Q16: continuous limit on 20 A | 16 A | amps b3–b4; pin feeds b5 |
| Q17: heat of 1,000 W | 3,412 BTU/h | heat b1 ("about thirty-four hundred") |
| Q18: recommended intake range | about 18–27 °C | temp b2 |
| Q19: winter static shocks | raise the humidity | humidity b4 |
| Q20: why dry pipe | pipes won't freeze | sprinklers b3; pin agents b6 |
| Q21: why no CO₂ flooding where people work | it harms people at fire-fighting levels | agents b3 |
| Q22 (matching): hot aisle ports / short outages / 130 m / no water | port-side exhaust / UPS / IDF / clean agent | temp b1; blink b4; Part 1; agents b0 |
| Drill "Find the problem" (1,560 W, 15 A) | 13 A, over the 12 A limit | amps b7 |
| Drill "Pick the airflow" | port-side exhaust | temp b1 (recall); Part 1 |
| Part 1 items | — | Pretest 1–2; checks on physical-basics, mdf-idf, racks, airflow, cabling, lockable; Q1–Q10 |

Nothing on this part's pages is answerable only from the reading.

## Length
Counted by script from the SAY lines (scratchpad l24/p2-pc.mjs, which runs the app's own subtitle code; the 3 narrated pins included): **4,762 words,
135 beats, 25 scenes → ≈ 31 min at 152 wpm** (the planning rate), ≈ 29 min at 162. Reading covered: 3,089 of the chapter's 6,098 words (≈ 43 of 85 min).
- **Where the time goes:** the slow topics each get their own scene and at least two angles: the inverter (types: AC / DC → standby →
  line-interactive → online → does the gap matter?), VA vs watts (size: the split bar → 1,500 VA × 0.9 → the 1,400 W trap → IDF-2 → the
  930 W question), capacity vs runtime (two dials → the curve → the maker's chart → the bridge), amps (circuit → the hallway → the 80%
  rule → the MDF → the 1,560 W trap), voltage (2,400 W at 120 and 208 V), A / B feeds vs split circuits (five beats), the sprinkler types (one
  rig each, then three tests of pre-action).
- **Split check:** matches its homework exactly (pages 7–11, Labs 36–37, the quiz); under the 40-minute ceiling; no further split.
- No spoken video durations. **Half-time line:** volts b0 (49% of the words by script), right after the hardest arithmetic, with praise.

## Addresses, names and numbers (one source of truth: the chapter pages and the labs)
**Three racks, never mixed in one example.** Every on-screen figure carries its rack's tag.

| Rack | Source | Figures | Scenes |
|---|---|---|---|
| **The MDF** (ours, ground floor) | Lab 36 steps 2–3 | U: 4 × 1U (CoreSW, WLC1, AuthServer, FDP) + 2 + 2 + UPS 2U = **10U** → + 50% = **15U** → **24U** cabinet (12U too small). W: 520 (CoreSW with its PoE loads) + 60 (WLC1) + 350 (AuthServer) = **930 W**. **7.75 A** at 120 V on a 15 A circuit (limit **12 A**, 64.6% ≈ 65%). ≈ 3,173 BTU/h → spoken "about thirty-two hundred" (the lab's debrief). UPS 930 ÷ 0.8 = 1,162.5 ≈ **1,163 W** → **1,500 VA / 1,350 W** line-interactive | rack, blink, amps b5–b8, heat b2, final |
| **IDF-2** (ours, floor 2) | page 7, page 9 | 400 + 20 = **420 W** → ÷ 0.8 = **525 W** → **1,000 VA / 900 W** line-interactive, ≈ 10–15 min; the summer closet **31 °C, 25% RH** | size b5–b7, runtime b2, blink b1–b2, closet |
| **"The chapter's bigger rack"** (not ours, said each time) | page 8 | **2,400 W** on 20 A circuits (limit **16 A**): 20 A at 120 V; 11.54 ≈ **11.5 A** at 208 V (72% of 16); split = 10 A each; ≈ 8,189 → "about eighty-two hundred" BTU/h | volts b1–b5, feeds b3–b4, heat b2 |

Unattached examples, each tagged: 1,500 VA × 0.9 = 1,350 W with a 1,400 W load (size b3–b4, "that UPS", before the MDF picks the same size);
20 min at half load → 8, not 10, at full load (runtime b1, "say a UPS"); 1,560 W on a 15 A circuit = 13 A (amps b7, "what if"); 22% and 85%
RH (humidity b4); 28 vs 40 °C (temp b5).
- **Devices:** CoreSW (3560-24PS), WLC1, AuthServer in the MDF; the desk phone (Fa0/3), LAP1 (Fa0/5) and LAP2 (Fa0/6) powered over PoE; StaffLaptop on
  Wi-Fi; IDF2SW in IDF-2 on the Gi0/2 backbone, Floor2PC on its Fa0/1; MonitorServer (Lab 37) in closet b3 only. No IP addresses are spoken.
- **Thresholds:** 18–27 °C = 64–81 °F; Lab 37's warning 27 °C and critical about 32 °C; 40–60% RH.
- **Checks run** (scratchpad l24/p2-numbers.py): 34 PASS, 0 FAIL: every sum, quotient, percentage and conversion above, the traps' order (900 <
  930 < 1,000; 1,350 < 1,400 < 1,500; 12 < 13 < 15), °F, homework minutes, and the x positions of every gauge mark on both layouts.

## Chapter text alignment (Part 1's file holds the ONE list; these are Part 2's findings for it; nothing was edited)
- **P2-1 · UPS runtime.** glossary.js line 1791 (`ups` example: "about 15 minutes" for the 1,000 VA unit) vs ch-2-4.js page 7's worked example
  ("roughly 10–15 minutes"). Video: "roughly ten to fifteen minutes". Suggest: the glossary says "10–15 minutes".
- **P2-2 · The rack count has no PDU.** Lab 36 step 2 (network-plus-guide.js line 5741) lists 10U without a PDU, and step 3 asks for one. Not wrong
  (many rack PDUs mount vertically and take no U), but a careful learner will ask. Video: follows the lab's 10U. Suggest: "(the PDU mounts
  vertically, so it takes no U)" in step 2's verify.
- **P2-3 · 520 W vs the PoE reading.** Lab 36 step 1 has the learner read (or assume) about 7 + 2 × 15.4 ≈ 38 W of PoE; step 3 gives CoreSW "with its
  PoE loads" 520 W without saying where it comes from. Video: blink b5 calls it a planning figure. Suggest: step 3 says "planning figure:
  the switch near its full PoE load, not today's reading".
- **P2-4 · IDF-2's switch.** Page 7 (and page 3) give IDF-2 a PoE switch at 400 W; the labs' IDF2SW is a 2960 (CLOSETS_TOPOLOGY) with no phones or
  access points. Video: says "the switch, including the power it sends out over PoE" for the chapter's plan and never shows IDF2SW's model.
- **P2-5 · The lab simulates only CoreSW's reload** (step 4); in the story WLC1 and AuthServer lose power too. Video: shows all three off, then
  says "you'll time it… by reloading CoreSW" (open b4).
- **P2-6 · Spelling.** Lab 37's banner "Authorised staff only" (step 5) and debrief "organisational", page 9 "vapour", page 10 "pressurised" are British
  forms; the videos use US spelling. None of them is quoted on screen.
- **P2-7 · PoE heat** (Part 1's item 5). The MDF's 930 W includes PoE power that becomes heat at the phone and the access points, so Lab 36's ≈ 3,173 BTU/h for the room is
  slightly high. Video: uses the lab's figure and says so (heat b2). Suggest: one clause in Lab 36 step 3's verify.
- **Checked, no conflict:** page 9's 27 °C alert = Lab 37's 27 °C warning; page 10's headquarters example = Lab 37 step 4 (both allow a clean agent for
  the MDF; agents b5 says so); page 8's 3.41 and the quiz's 3,412.

## Story
- **Cold open (problem): "The power blinks".** One second without power in the MDF: CoreSW, WLC1 and AuthServer off; the desk phone, LAP1 and LAP2 dark
  because PoE comes from CoreSW; StaffLaptop off the Wi-Fi; Floor2PC up but cut off from its gateway. Then minutes of recovery, in Lab 36 step
  4's order. The wrong instinct, a better power strip, is named and answered ("it can't store any"), which is also the UPS / PDU trap.
- **Thread: four questions.** The facilities manager's three numbers (U, amps, BTU/h) and Dana's own ("if the power blinks?"), on one form (FacForm). Each
  has a DockChip in its own scenes and turns to ✓ on its answer: 1 at rack b3, Dana's at blink b5, 2 at amps b6, 3 at heat b2. Dana's comes
  before 2 because the chapter teaches the UPS before the circuit (said by order only, no apology needed).
- **Payoff:** blink b4 replays the open's exact picture with a UPS: the stopwatch reads "outage: 0 s". final b2–b3 shows the whole form and one
  last blink that nobody notices.
- **Second thread for climate and fire:** "a full form doesn't keep the room healthy" (heat b3) → the summer closet → Dana's question about the
  building's sprinklers (Lab 37 step 4), answered in sprinklers b8 and agents b4.

## Scenes
| # | id | title | words | min | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|---|
| 1 | open | The power blinks | 235 | 1.5 | — | `blink-open` (new; MdfMap, OutageBar, FacForm) | Lab 36 |
| 2 | title | Power, Climate, and Fire | 8 | 0.1 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 57 | 0.4 | — | `part-map` (two parts, current 1) | — |
| 4 | plan | Class plan | 137 | 0.9 | — | `class-plan` intro (reused) | Labs 36–37 |
| 5 | rack | The first number: how many U? | 135 | 0.9 | racks (Lab 36) | `mdf-rack` (new; RackElevation (shared, Part 1), UList) | — |
| 6 | problems | What a UPS protects against | 197 | 1.3 | ups | `ups-problems` (new; PowerChain `row`, VoltTrace) | — |
| 7 | types | Three kinds of UPS | 365 | 2.4 | ups | `ups-types` (new; AcDc, PowerPath, KindTabs) | G1 · exam pin |
| 8 | size | VA, watts, and headroom | 287 | 1.9 | ups | `ups-size` (new; TwinDials, RatingBar, SumList) | — |
| 9 | runtime | How long it lasts | 177 | 1.2 | ups | `ups-runtime` (new; RuntimeChart, BridgePic) | — |
| 10 | blink | The blink, again | 205 | 1.3 | ups (Lab 36) | `blink-again` (new; SumList, RatingBar × 2, MdfMap) | G2 · Lab 36 |
| 11 | pdu | Sharing power out | 217 | 1.4 | power | `pdu-grades` (new; PowerChain `row4`, PduCard × 4) | Lab 36 |
| 12 | amps | The second number: how many amps? | 331 | 2.2 | power | `amps-rule` (new; CircuitPic, CartHall, AmpGauge) | G3 |
| 13 | volts | Higher voltage, fewer amps | 230 | 1.5 | power | `volts-higher` (new; OutletRow, AmpGauge, CartHall `pair`) | — |
| 14 | feeds | A and B feeds | 232 | 1.5 | power | `ab-feeds` (new; FeedPair, AmpGauge) | exam pin |
| 15 | heat | The third number: BTUs | 166 | 1.1 | power | `heat-btu` (new; HeatRows, FacForm) | — |
| 16 | temp | Where to measure, and how warm | 189 | 1.2 | environment | `temp-intake` (new; RackSide (shared, Part 1), RangeBar) | Lab 37 |
| 17 | humidity | Too dry, too damp | 172 | 1.1 | environment | `humidity-range` (new; StaticPic, DewPic, RangeBar) | — |
| 18 | closet | The summer closet | 150 | 1.0 | environment | `summer-closet` (new; ClosetView, ReadCard × 2, CoreMini) | Lab 37 |
| 19 | detect | What a fire needs, and who notices first | 174 | 1.1 | fire | `fire-triangle` (new; FireTri, RoomKit) | — |
| 20 | sprinklers | Four kinds of sprinkler | 317 | 2.1 | fire | `sprinkler-types` (new; PipeRig `four` / `test`) | — |
| 21 | agents | No water at all | 273 | 1.8 | fire | `clean-agents` (new; GasRoom, RoomPlan × 2, LabStrip) | Lab 37 · exam pin |
| 22 | lookalikes | The look-alikes | 89 | 0.6 | compare | `power-lookalikes` (new; PairPics) | — |
| 23 | final | Walk the room | 131 | 0.9 | compare | `walk-room` (new; WalkTiles, FacForm) | — |
| 24 | next | The map, complete | 60 | 0.4 | — | `part-map` closing (reused) | — |
| 25 | homework | Homework | 228 | 1.5 | — | `class-plan` homework (reused) | Labs 36–37 |
| | | **total** | **4,762** | **≈ 31** | | 135 beats | |

Scene files: **np-2-4d.js** = open, rack, problems, types, size, runtime, blink, pdu (owns MdfMap, OutageBar, FacForm, UList, VoltTrace, AcDc, PowerPath, KindTabs,
JobCard, TwinDials, RatingBar, SumList, RuntimeChart, BridgePic, PowerChain, PduCard); **np-2-4e.js** = amps, volts, feeds, heat, temp, humidity, closet, detect,
sprinklers, agents, lookalikes, final (owns CircuitPic, CartHall, AmpGauge, OutletRow, FeedPair, HeatRows, RangeBar, StaticPic, DewPic, ClosetView,
ReadCard, CoreMini, FireTri, RoomKit, PipeRig, GasRoom, RoomPlan, PairPics, WalkTiles). If one builder can't hold e, split it at `temp` into e and f. title, map, plan, next and
homework use teach.js.

## Conventions (Part 1's list, which is 2.3's, plus these)
Cue notation, keys (normalised word + beat number unless «word→key»), one row per spoken claim, digits on screen / words in SAY, no scaled text (≥ 20 desktop /
≥ 19 phone), a new full-frame drawing only after the old one is at 0, "says what leaves", no teacher marks: all as in 2.3. "=" in the phone column = the
same event in the phone geometry. "(drawn whole)" = a cue within the last four words, so the item appears at once in ≤ 0.2 s, never typed; "(glow only)" = a cue on the
last words that only lights something already drawn.
- **B1 · Red** only for a fault the narration names: devices off after the blink (open b1), Floor2PC's stopped packet (open b2), an overloaded UPS (size b4,
  blink b2), the over-limit part of a gauge and its tripped breaker (volts b1, feeds b3), a dead supply (feeds b0), a soaked rack (sprinklers b2, b4), the cut backbone
  (closet b3), a switch that shut off from heat (temp b3). **Amber** = what-if, trap, out of range but still running (13 A what-if, 31 °C, 22%, deluge's soak). **Neutral ✕**
  = the wrong choice or blocked by design (thermostat, halon, water on Class C).
- **B2 · Water** is drawn as falling drops and a hatched pipe fill, never by hue alone; **air** in a pipe = loose dots; **gas** = haze. Room air follows Part 1's
  chevrons (straight = cool, wavy = hot).
- **B3 · Power flow** = dots moving along the wire; a dark lamp and still dots = no power. Red / amber never color the wire itself except where it overheats
  (amber, amps b0).
- **B4 · Gauges:** the breaker's rating is always the right end, the 80% line a full-height mark with its label ABOVE the bar, the load's label UNDER it; the space
  between 80% and 100% is hatched. RatingBar uses the same rule (VA above, watts under), so two ends 66–150 units apart never collide.
- **B5 · Tags for whose rack it is:** "MDF circuit", "IDF-2", "bigger rack"; the bigger rack's items are never in the DockChip.
- **B6 · Loops stop at the current time** (2.3's browser-hang lesson): flow dots, the VoltTrace noise, the haze and the drops are pure functions of time with a fixed
  count, never an open-ended loop.

## Shared drawings this part uses
From Part 1's np-2-4.js: **RackElevation** (rack; `kind: 'rails'`, x 80–300, y1 480, u 17 / phone x 40–230, y1 522, u 18, n 24, `labels: 0`, `hatch`, `tops`, `bracket`) and **RackSide** (temp; `y0, y1` override, zone labels, a top-slot
switch with its ports right and chevrons, `children`). From earlier chapters as they are: DockChip (np-1-5); LabStrip (np-1-4); TopChip, TagPill (np-2-1a);
StepList (np-1-7: SumList's steps); StoryGlyph (`power`, `battery`, `ups`, `stopwatch`, `coin`, `calendar`, `house`, `snow`, `person2`, `padlock`, `paper`); Glyph (`deskphone`,
`fan`, `bell`, `rack`, `globe`, `wifi`); Dev, Link (np-1-6); Laptop (np-1-8); KIT (Txt, Pill, Check, XBadge, Burst, Qmark, Arrow, Chip).

## Component specs (Part 2's own; coordinates checked by scratchpad l24/p2-layout.py, 49 key frames, 0 overlaps, 0 edge hits)
Each is linted alone on both layouts, in every state, before the scene files use it.
- **MdfMap** (open, blink) — room outline desktop x 40–520, y 90–430, label start (56, 116); phone x 24–516, y 84–336, label (40, 104). Desktop: CoreSW (300, 220), WLC1 (130, 170),
  AuthServer (460, 170), wall lamp (100, 360), UPS slot (270, 360); outside: desk phone (640, 130), LAP1 (640, 220), LAP2 (640, 310), StaffLaptop (810, 220), IDF2SW (640, 400), Floor2PC (810,
  400), "floor 2" (896, 404). Phone: CoreSW (270, 190), WLC1 (90, 140), AuthServer (450, 140), lamp (84, 280), slot (210, 280); outside: phone (74, 390), LAP1 (180, 390), LAP2 (290,
  390), IDF2SW (440, 390), StaffLaptop (180, 490), Floor2PC (440, 490). Names 42 / 40 under the icons. Status tags beside each icon on its free side ("off" at CoreSW's
  right, WLC1's right, AuthServer's left). Props: `{ P, t, reduced, o, lamp, on: { id: 0..1 }, tags: { id: { text, o, tone } }, ups: 'none' | 'ghost' | 'on', flow, bolts, packet, links }`.
- **OutageBar** — desktop bar x 60–900, y 462–486, labels y 510, "not to scale" start (60, 452); phone bar x 30–510, y 580–606, labels y 630. Segments fill left to right;
  the bracket and "? min" slot above it.
- **FacForm** (open, heat, final) — desktop card x 220–740, y 84–444, title start (246, 124), rows at y 172 + 72 n: number badge (266, y − 7), question start (300, y), gloss (300, y +
  26), value end-anchored (720, y); phone card x 24–516, y 104–560, title (44, 140), rows y 190 + 98 n, value on its own line (84, y + 34), gloss end (500, y). Row 4 sits under a dashed
  rule with "Dana:". Props: `{ P, o, rows: [{ qO, glossO, value, p, check, hi }], frameHi }`.
- **UList** (rack) — four rows + a running total (size 48 at (860, 400) / 40 at (440, 390)).
- **VoltTrace** (problems) — one polyline from five precomputed segments; panel desktop x 60–900, y 200–440, zones 168 wide, names y 466, effect line y 502; phone x 24–516, y 200–400,
  zones 97 wide, names y 428, effects y 470 / 496. It draws a voltage LEVEL, not the AC wave (b1's "this trace is its voltage").
- **AcDc**, **PowerPath**, **KindTabs** (types) — PowerPath desktop: wall (110, 260), regulator box (380–580, 176–224) on the direct path, AC → DC box (290–400, 300–348), battery (480, 398), DC → AC
  box (560–670, 300–348), switch (716, 260), CoreSW (840, 260), "gap" tag (840, 340); phone vertical: wall (270, 128), regulator (56–206, 310–356) on the left column, AC → DC (310–430,
  216–262), battery (440, 340), DC → AC (310–430, 420–466), switch (270, 510), CoreSW (270, 566). `mode: 'standby' | 'interactive' | 'online'` picks the parts; `wall` 0..1. The battery
  hangs beside the converter path, so in `online` it visibly feeds the same inverter. Tabs at y 46, subs y 80 / 84.
- **RatingBar** (size, blink) — a VA outline with a solid watt part and a hatched rest, one load marker above, optional 80% line. Size's trap: desktop x 120–840, y 250–300 (1,350 W at 768,
  1,400 W at 792); phone x 40–500 (454, 469). Blink's bars: bar 1 (0–1,000) desktop x 120–600, y 366–400 / phone 40–347, y 320–352; bar 2 (0–1,500) desktop 120–840, y 456–490 /
  phone 40–500, y 450–482. "900 W" is end-anchored under its mark and "930 W" sits above it.
- **RuntimeChart**, **BridgePic** (runtime) — one falling curve, two dots, an amber straight-line ghost; two banks and a deck whose far bank swaps between three pictures.
- **PowerChain**, **PduCard** (problems, pdu) — wall → UPS → PDU → devices; four card pictures of the SAME strip, each adding one part (nothing / display / + link / + toggles), so the
  grades read as pictures, not a table.
- **CartHall** (amps, volts) — a corridor in side view, carts on the floor, boxes on the carts; `per` (boxes a cart), `n` carts, `heat`, `door`; form `pair` = a lane of 20 small carts
  over a lane of 11–12 big ones. The counts are drawn, not only said.
- **AmpGauge** — desktop x 120–840, phone x 40–470; `max` 15 | 20, `load`, `limit` = 0.8 × max, `whatIf`, `over`. Marks: 15 A gauge 7.75 / 12 / 13 at 492 / 696 / 744; 20 A gauge 10 / 11.5 / 16 at
  480 / 535 / 696 (phone computed from its own width).
- **FeedPair** (feeds) — two lanes breaker → UPS → PDU → PSU; desktop lanes y 170 / 350, x 130 / 320 / 510, server x 700–890; phone columns x 150 / 390, y 130 / 214 / 296, server y 440–540;
  form `one` = a single lane both cords share. Breakers have a reading and a flipped state.
- **RangeBar** (temp, humidity) — a scale, a band, one pointer, up to two flags. °C 10–45: desktop x 100–860 (18 / 27 / 32 at 274 / 469 / 578), phone 40–500; RH 0–100: desktop x 120–840, phone 40–500.
- **ClosetView**, **FireTri**, **RoomKit**, **GasRoom**, **RoomPlan** — rooms drawn from the same parts (cabinet, detector, pipe, extinguisher, EPO), so detect's objects are the ones agents b4
  places.
- **PipeRig** (sprinklers) — pipe, 1–2 heads, optional detector and valve, a rack under it; states `pipe: 'water' | 'air' | 'empty'`, `fill`, `head: [0..1]`, `flame`, `ladder`, `drops`,
  `soaked`. Form `four`: desktop 205 × 340 at x 40 + 225 n; phone 238 × 214, 2 × 2 at a 284 pitch, names and subs under each. Form `test`: desktop three rigs 260 wide; phone three rows, tags at
  x 306. **Highest build risk: one drop, air or fill function for all forms, each state linted alone.**
- **PairPics** (lookalikes) — a card with two half pictures (reusing the scenes' own drawings) + one sub line. **WalkTiles** (final) — eight picture tiles, lines ≤ 17 characters.
- **Four new Glyph kinds** (np-1-2, additive): `ups24` (a box with a battery), `pdu24` (a strip of outlets), `thermo24` (a thermometer), `fire24` (a flame).

### 1 · open — The power blinks (`blink-open`, new; MdfMap, OutageBar, FacForm)
Set from frame 1: MdfMap with everything running: the dashed room outline "MDF · ground floor", its wall-power lamp lit, CoreSW,
WLC1 and AuthServer inside; the desk phone, LAP1, LAP2, StaffLaptop (air link to LAP1), IDF2SW and Floor2PC outside, link
dots moving. Every device is named from frame 1 (they are last chapter's devices); the top lane and the band are empty.

b0 SAY: "It's a busy morning at headquarters. Then, in the ground-floor network room, the power blinks. Off, and back on, in about one second."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | at headquarters | the link dots speed up once; a tag "Headquarters" types start (56, 74) | start (24, 66) |
| «room» | the ground-floor network room | the MDF outline glows and its label "MDF · ground floor" pops | = |
| «blinks» | the power blinks | the wall lamp goes dark, every device in the room dims to 30% (0.15 s) (sfx click) | = |
| «back» | and back on | the lamp lights again; the devices stay dark | = |
| «one» | about one second | the TopChip stopwatch reads "power off: 1 s" (drawn whole) | top lane |

b1 SAY: "One second is enough. CoreSW shuts off, and so do WLC1 and AuthServer. The desk phone and both access points go dark too, because they get their power from CoreSW, over PoE."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «enough» | one second is enough | the stopwatch chip pulses | = |
| «CoreSW» | CoreSW shuts off | red "off" tag on CoreSW (a real fault, B1) | = |
| «WLC1» | so does WLC1 | red "off" tag on WLC1 | = |
| «AuthServer» | and AuthServer | red "off" tag on AuthServer | = |
| «phone» | the desk phone | the phone goes dark, its link breaks | = |
| «access» | both access points | LAP1 and LAP2 go dark (0.2 s apart), their links break | = |
| «power» | they get power from CoreSW | a small power bolt rides each of the three links backwards to CoreSW and stops there | = |
| «PoE→poe1» | over PoE | a tag "PoE: power over the network cable" in the band (drawn whole) | band y 600, two lines |

b2 SAY: "StaffLaptop drops off the Wi-Fi. Upstairs, Floor2PC still has power, but it can't reach its gateway, because its gateway is CoreSW."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «StaffLaptop» | StaffLaptop | the PoE tag fades; the laptop's air link breaks | = |
| «Wi-Fi» | drops off the Wi-Fi | tag "no Wi-Fi" under StaffLaptop | = |
| «Upstairs» | upstairs | the "floor 2" label glows | = |
| «Floor2PC» | Floor2PC still has power | Floor2PC's screen stays lit; a ✓ "power" | = |
| «reach» | can't reach its gateway | a packet leaves Floor2PC, crosses IDF2SW and stops at CoreSW with a red ✕ (0.9 s) | = |
| «gateway#2→gw2» | its gateway is CoreSW | tag "its gateway" on CoreSW (drawn whole) | = |

b3 SAY: "The power is back. The clinic isn't. CoreSW has to start up from the beginning. Then the access points power on and find the controller again, which takes another minute or two. Only then does the Wi-Fi come back."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «back» | the power is back | the wall lamp glows green ✓; the b2 tags fade | = |
| «clinic» | the clinic isn't | OutageBar draws in the band: a thin tick "blink" and an empty bar, tag "not to scale" | band y 584–640 |
| «start» | CoreSW starts up | segment 1 "CoreSW starts up" fills (1.2 s); at its end CoreSW lights and Floor2PC gets its ✓ | "CoreSW" |
| «access» | the access points power on | LAP1 and LAP2 light at 60%; segment 2 "APs rejoin WLC1" starts | "APs rejoin" |
| «controller» | find the controller | two dotted lines grow from the LAPs to WLC1 | = |
| «minute» | another minute or two | segment 2 gets "1–2 min" | = |
| «does» | only then the Wi-Fi | segment 3 "Wi-Fi is back"; StaffLaptop's air link returns, ✓ (drawn whole) | "Wi-Fi back" |

b4 SAY: "So a one-second blink becomes an outage that lasts minutes. You'll time it yourself in Lab thirty-six, by reloading CoreSW. That's what a power cut does to a switch with no battery behind it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «blink» | a one-second blink | the "blink" tick on the OutageBar glows | = |
| «minutes» | an outage that lasts minutes | a bracket "down for minutes" grows over the three segments | = |
| «time» | you'll time it | a "? min" slot appears at the bracket's end | = |
| «thirty-six» | Lab thirty-six | the top chip changes to "Lab 36: time it" | = |
| «reloading» | by reloading CoreSW | CoreSW blinks off and on once | = |
| «cut» | a power cut | the lamp and CoreSW go dark together, then light | = |
| «battery» | no battery behind it | a dashed, empty slot "no battery" beside the wall lamp (amber) (drawn whole) | = |

b5 SAY: "Most people's first idea is a better power strip. But a strip only shares power out. It can't store any, so it blinks along with the wall. Nothing in this room stores power."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «first» | the first idea | OutageBar fades | = |
| «strip» | a better power strip | an amber ghost strip slides into the slot between the lamp and the devices, tag "power strip?" | = |
| «shares» | only shares power out | three short lines fan from the strip to the three devices | = |
| «store» | can't store any | tag "stores nothing" replaces "power strip?" | = |
| «blinks» | it blinks along | lamp, strip and devices blink together once | = |
| «Nothing» | nothing stores power | the ghost strip fades; the dashed "no battery" slot glows | = |

b6 SAY: "The same week, the facilities manager wants three numbers from Dana and you. How many U, how many amps, and how many BTUs. In plain words: space, current, and heat."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «facilities» | the facilities manager | MdfMap fades to 0 (0.4 s) while FacForm's frame and title "Facilities form · MDF" draw | = |
| «three» | three numbers | three empty rows numbered 1–3 | = |
| «U» | how many U | row 1 "How many U?" | = |
| «amps» | how many amps | row 2 "How many amps?" | = |
| «BTUs» | how many BTUs | row 3 "How many BTU/h?" | = |
| «space» | space | row 1's gloss "space" (drawn whole) | = |
| «current» | current | row 2's gloss "current" (drawn whole) | = |
| «heat» | and heat | row 3's gloss "heat" (drawn whole) | = |

b7 SAY: "And Dana adds a question underneath: what happens if the power blinks? By the end of today's class, you'll have answered all four."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Dana» | Dana adds | a dashed rule draws under row 3, "Dana:" in the margin | = |
| «happens» | what happens | row 4 "If the power blinks?" types (0.8 s) | = |
| «end» | by the end of class | the four blank value slots pulse in turn (0.2 s apart) | = |
| «all→all7» | all four | the form's frame glows (glow only) | = |

Motion: one main mover per beat (the lamp → devices dropping → the stuck packet → the recovery bar → the bracket → the ghost
strip → the form → Dana's row).
Phone: MdfMap phone layout; OutageBar in y 584–640 with short segment names; FacForm fills x 24–516, y 96–560.

### 2 · title — Power, Climate, and Fire (`title-icons`)
visual: `{ kicker: 'Network+ · Chapter 2.4 · Part 2', title: 'Power, Climate, and Fire', sub: 'UPSs, PDUs, amps and volts, temperature
and humidity, and fire protection.', icons: ['ups24', 'pdu24', 'thermo24', 'fire24'], pill: { text: 'Part 2 of 2', cue: 'part0' } }`
(four new Glyph kinds, "New components"). 24 characters: desktop two lines at 64, phone two or three. It names neither lab ("Power,
Air, and the Rack", "Keeping the Closets Healthy").

b0 SAY: "This is chapter two point four, part two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «part» | part two | the "Part 2 of 2" pill (drawn whole) | under the sub |

Motion: one mover. Phone: as teach.js draws it (sub on three lines, ≤ 32 characters each).

### 3 · map — The chapter map (`part-map`, two parts, current 1)
visual: Part 1's `CHAPTER_2_4_MAP`, current: 1, previewCue 'mins', minutesCue 'mins', doneParts: true, donePop: 'last', recap: { part: 0,
chips: [['90 m + 10 m', 'ch0'], ['1U = 1.75 in', 'u0'], ['cold side in', 'cold0']] }, itemCues ['i1', 'i2', 'i3', 'i4', 'i5'],
brightenCues { today: 1, racks0: 0 }. Part 2's items: 'UPS' · 'Power: PDUs, amps, volts' · 'Temperature and humidity' · 'Fire' ·
'Planning a closet'.

b0 SAY: "Here's the map: class two of two. Last class was the space. No more than ninety meters of cable in the walls. Racks, counted in U. Air that goes in on the cold side. Then patch panels, and locks."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Here's→here» | here's the map | "You are here" on Part 2 | = |
| «class→mins» | class two of two | "about N min" on both cards; Part 2's five items at 35% | = |
| «Last→last» | last class | Part 1's ✓ pops | = |
| «ninety→ch0» | ninety meters in the walls | chip 1 "90 m + 10 m" | replaces Part 1's compact line |
| «Racks→racks0» | racks | Part 1's card glows | = |
| «U→u0» | counted in U | chip 2 "1U = 1.75 in" | replaces chip 1 |
| «cold→cold0» | in on the cold side | chip 3 "cold side in" | replaces chip 2 |

b1 SAY: "Today: the UPS. Then PDUs, amps, and volts. Temperature and humidity. Fire. And last, planning a whole closet."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Today→today» | today | Part 2's card glows | = |
| «UPS→i1» | the UPS | item 1 to full | = |
| «PDUs→i2» | PDUs, amps, volts | item 2 | = |
| «Temperature→i3» | temperature and humidity | item 3 | = |
| «Fire→i4» | fire | item 4 | = |
| «planning→i5» | planning a closet | item 5 (lights whole) | = |

Motion: one card, chip or line per cue. Phone: Part 2's card open with five items, Part 1 compact under it, its line replaced by each chip in turn.

### 4 · plan — Class plan (`class-plan` intro)
Rows from `classPlan()` with Part 1's PATHS block (8 rows): `previewRows: true`, labDesc = Part 1's `LAB_DESC_2_4`, `doneO: 0.8`, rowCues
['prev1', 'prev2', 'prev3', 'today', 'p', 'l36', 'l37', 'quiz'], labSlots { cue: 'labs' }, lineCues { p: { desc: 'topics0' }, l36: {
desc: 'd36', opens: 'o36' }, l37: { desc: 'd37', opens: 'o37' } }, rowDesc { p: { d: 'UPS · power · climate · fire · planning', p:
['p7 UPS · p8 power', 'p9 climate · p10 fire · p11 plan'] }, quiz: { p: '80% finishes the chapter' } }, subCues { quiz: 'eighty3' },
videoShort { 2: 'Power, climate, and fire' }, rowPulse { plans0: 'p', saved1: 'l36', much1: 'l36', heat1: 'l36', reload1: 'l36',
logs2: 'l37', fire2: 'l37', console2: 'l37', domain3: 'quiz' }, heights = 2.3 Part 2 as built `{ d: [38, 38, 38, 49.5, 66, 58, 58,
49.5], p: [48, 48, 62, 58, 80, 80, 80, 64] }`. No existing option is changed.

b0 SAY: "You've done part one, pages one to six, and Lab thirty-five. This video is today's class. Then your homework: pages seven to eleven, on the UPS, power, climate, and fire, ending with the page that plans a whole closet."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one→prev1» | part one done | row 1 ticks ✓ | = |
| «six→prev2» | pages one to six | row 2 "Read pages 1–6" ticks | = |
| «thirty-five→prev3» | Lab thirty-five | row 3 (Lab 35) ticks | = |
| «video→today» | today's class | row 4 "Class: video part 2" highlighted | sub "Power, climate, and fire" |
| «seven→p» | pages seven to eleven | row 5 "Read pages 7–11" | = |
| «UPS→topics0» | the topics | its description types (1.2 s) | two lines |
| «plans→plans0» | the page that plans a closet | the pages row pulses (glow only) | = |

b1 SAY: "Then two labs. Lab thirty-six, Power, Air, and the Rack, opens the closets file you saved in Lab thirty-five. You'll read how much power CoreSW gives away, work out the space, the amps, and the heat, and reload CoreSW to see that blink for yourself."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «labs→labs» | two labs | two dashed lab-row outlines | = |
| «thirty-six→l36» | Lab thirty-six | row "Lab 36: Power, Air, and the Rack" | = |
| «opens→o36» | opens the closets file | "opens brightwater-2-4-closets.pkt" types | line 3 (33 characters) |
| «saved→saved1» | saved in Lab thirty-five | the row pulses | = |
| «much→much1» | how much power CoreSW gives | the row pulses | = |
| «space→d36» | space, amps, heat | "~45 min · Rack, amps, UPS, airflow" types (Part 1's `LAB_DESC_2_4`) | line 2 |
| «heat→heat1» | and the heat | the row pulses | = |
| «reload→reload1» | reload CoreSW | the row pulses | = |

b2 SAY: "Lab thirty-seven, Keeping the Closets Healthy, continues in Lab thirty-six's file. You'll send both switches' logs to one server, then plan the temperature alerts and the fire protection, and put a password on the console."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-seven→l37» | Lab thirty-seven | row "Lab 37: Keeping the Closets Healthy" | = |
| «file→o37» | Lab 36's file | "opens brightwater-2-4-power.pkt" types | line 3 (31 characters) |
| «logs→logs2» | both switches' logs | the row pulses | = |
| «plan→d37» | plan the alerts | "~45 min · Logs, fire plan, locks" types | line 2 |
| «fire→fire2» | the fire protection | the row pulses | = |
| «console→console2» | a password on the console | the row pulses (glow only) | = |

b3 SAY: "Then the chapter quiz. Eighty percent finishes chapter two point four, and with it, all of domain two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «quiz→quiz» | the chapter quiz | row 8 "Chapter quiz" | = |
| «Eighty→eighty3» | eighty percent | its sub "80% finishes the chapter" types | the 64-unit row shows it |
| «domain→domain3» | all of domain two | the row pulses (glow only) | = |

Motion: one row or line at a time.
Phone: 2.3 Part 2's shipped heights; both lab labels fit one line at 19 ("Lab 37: Keeping the Closets Healthy" = 35 characters ≈ 372
units: CHECK against the row's label width in the build; if it wraps, `labLabel` 'Lab 37: Healthy Closets').

### 5 · rack — The first number: how many U? (`mdf-rack`, new; RackElevation (shared, Part 1), UList)
Set from frame 1: Part 1's **RackElevation** (np-2-4.js) `kind: 'rails'`, empty, 24 U slots as a faint ladder numbered 1, 12 and 24 only
(desktop x 80–300, bottom y 480, u 17, so 24 U ends at y 72; phone x 40–230, bottom y 522, u 18, top y 90), title "MDF rack". At u 17–18 a
1U bar is too low for a label inside it, so the names live in UList at the right (desktop x 400–920; phone x 256–516), each row lighting
with its bar: `labels: 0` and `hatch` (both adopted by Part 1). DockChip "1 · how many U?" in the top lane.

b0 SAY: "The first number uses last class's skill. Then, we sized IDF-2's rack, and I kept the MDF's total for later. Now we need it. Count every U, including the boring parts, like patch panels and cable managers."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «number» | the first number | the DockChip pulses | = |
| «IDF-2's→idf0» | last class: IDF-2 | a small grey chip "last class: IDF-2, 7U → 12U" start (400, 100) | start (256, 100), two lines |
| «MDF's→mdf0» | the MDF's total | the chip fades; the title "MDF rack" glows | = |
| «Count» | count every U | the ladder's slots flash bottom to top (0.8 s) | = |
| «boring» | the boring parts | two ghost bars appear in the ladder | = |
| «managers→mgr0» | panels and managers | the ghosts take the shape of a patch panel and a cable manager, then fade (drawn whole) | = |

b1 SAY: "CoreSW, WLC1, AuthServer, and the fiber panel: one U each, so four. Two patch panels make six. Two cable managers make eight. And the UPS we're about to buy, two U, makes ten."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «CoreSW» | CoreSW | CoreSW slides into its slot | = |
| «WLC1» | WLC1 | WLC1 slides in | = |
| «AuthServer» | AuthServer | AuthServer slides in | = |
| «fiber» | the fiber panel | the FDP slides in | = |
| «four» | four | UList row 1 "4 devices × 1U" and the running total "4U" | = |
| «panels» | two patch panels | two bars slide in; row 2 "2 patch panels" | = |
| «six» | six | total "6U" | = |
| «managers» | two cable managers | two bars; row 3 "2 cable managers" | = |
| «eight» | eight | total "8U" | = |
| «UPS» | the UPS | the 2U UPS slides in at the bottom; row 4 "UPS, 2U" | = |
| «ten→ten1» | ten | total "10U" (drawn whole) | = |

b2 SAY: "Ten U today. Add about half again for growth, and that's fifteen. A twelve U cabinet is already too small for that, so the next size up, twenty-four U, fits with room to spare."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «today» | ten today | a bracket "today: 10U" beside slots 1–10 | = |
| «growth» | half again for growth | slots 11–15 hatch from the bottom up | = |
| «fifteen» | fifteen | the total turns to "15U" | = |
| «twelve» | a twelve U cabinet | an amber dashed line across slot 12, tag "12U cabinet" | = |
| «small» | too small | the part of the hatch above the line glows amber; the tag adds "too small" | = |
| «twenty-four» | twenty-four U | the cabinet's outline draws round all 24 slots, tag "24U ✓" | = |
| «spare» | room to spare | slots 16–24 glow once (glow only) | = |

b3 SAY: "And the UPS goes at the bottom, because it's the heaviest thing in there. First number, done: fifteen U, in a twenty-four U cabinet. Now, what does that UPS actually do?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «bottom» | at the bottom | the UPS bar glows; an arrow points at slots 1–2 | = |
| «heaviest» | the heaviest | tag "heaviest: bottom" | = |
| «done» | first number done | the DockChip becomes "✓ 1 · 15U, 24U cabinet" (sfx tick) | = |
| «cabinet» | in a 24U cabinet | the cabinet's outline glows | = |
| «UPS#2→ups3k2» | that UPS | everything but the UPS bar dims to 30% (glow only) | = |

Motion: one bar at a time; the total counts up on the spoken sums.
Phone: rack left, the list right with short rows ("4 × 1U", "2 panels", "2 managers", "UPS 2U") at y 150 / 200 / 250 / 300 and the total at (386, 380), size 40.

### 6 · problems — What a UPS protects against (`ups-problems`, new; PowerChain `row`, VoltTrace)
Set from frame 1: PowerChain `row` of three: wall outlet, an empty dashed box, CoreSW (desktop y 116, x 130 / 480 / 830; phone y 116, x
80 / 270 / 460); the VoltTrace panel's frame below (desktop x 60–900, y 210–440; phone x 24–516, y 200–400), empty.

b0 SAY: "UPS stands for uninterruptible power supply. It sits between the wall outlet and the equipment, and keeps a battery charged. When the wall power fails, or goes out of range, the equipment runs from the battery."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «stands» | the name | "uninterruptible power supply" types under the dashed box (1.0 s) | two lines |
| «between» | between wall and equipment | the box turns solid, "UPS" | = |
| «battery» | a battery, kept charged | a battery glyph inside fills | = |
| «fails» | the wall power fails | the wall link goes dark | = |
| «range» | or goes out of range | the wall link flickers amber | = |
| «runs» | runs from the battery | dots flow battery → CoreSW, which stays lit (drawn at once; the flow carries on into b1) | = |

b1 SAY: "The building's normal supply is also called mains. This trace is its voltage, steady at about one hundred twenty volts. Now here's what can go wrong with it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «mains» | also called mains | tag "wall power = mains" under the outlet | = |
| «trace» | this trace | the trace draws left to right along the normal line (1.2 s) | = |
| «voltage» | its voltage | the axis label "voltage" | = |
| «twenty» | one hundred twenty volts | the dashed normal line's label "120 V" | = |
| «wrong» | what can go wrong | five dashed zones appear on the trace (drawn whole) | five narrower zones |

b2 SAY: "First, a blackout. The power fails completely, and everything stops. Any configuration you hadn't saved is gone."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «blackout» | blackout | zone 1's name; its trace drops to zero | = |
| «completely» | fails completely | the drop holds at zero (0.5 s), CoreSW dark | = |
| «stops» | everything stops | effect line "everything goes down" | effect lines sit under the trace, y 470 / 496 |
| «saved→saved2» | unsaved configuration gone | effect line 2 "unsaved config lost" (drawn whole) | = |

b3 SAY: "Next, two kinds of low voltage. A sag is a brief dip, from a fraction of a second to a few seconds. A brownout is low too, but it lasts minutes, or longer. Both make devices reboot or behave strangely."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «low» | low voltage | b2's effect lines fade; an arrow "low" under the normal line | = |
| «sag» | a sag | zone 2's name | = |
| «dip» | a brief dip | the trace dips and returns (0.6 s) | = |
| «second» | a fraction of a second | a narrow bracket under the dip | = |
| «seconds» | to a few seconds | zone 2's sub "≤ a few s" | = |
| «brownout» | a brownout | zone 3's name; a long, shallow dip draws | = |
| «minutes» | minutes or longer | zone 3's sub "minutes +" | = |
| «reboot» | reboot or behave strangely | effect line "reboots, odd behavior"; CoreSW flickers (drawn whole) | = |

b4 SAY: "Then too high. A surge, or spike, is a brief jump above normal, and it can damage a power supply. And noise is interference riding on the line. It causes errors, and it's hard on power supplies."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «high» | too high | the "low" arrow flips to "high" above the normal line | = |
| «surge» | a surge or spike | zone 4's name; a sharp peak | = |
| «damage» | damages a power supply | effect line "can damage power supplies" | = |
| «noise» | noise | zone 5's name; the trace goes fuzzy | = |
| «errors» | causes errors | effect line "errors, stress on power supplies" | two lines |

b5 SAY: "The pair people mix up is sag and brownout. Both are low voltage: the sag is short, the brownout is long. And our blink? The power was fully off for a second, so it was a very short blackout."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «mix» | people mix them up | zones 1, 4 and 5 dim to 35% | = |
| «Both→both5» | both are low | the "low" arrow returns under zones 2 and 3 | = |
| «short» | the sag is short | a width bracket under zone 2: "short" | = |
| «long» | the brownout is long | a wider bracket under zone 3: "long" | = |
| «blink» | our blink | zone 1 to full, the brackets fade; a tag "our blink" above it | = |
| «off» | fully off for a second | the zone 1 drop replays (0.8 s) | = |
| «short#2→short5k2» | a very short blackout | zone 1's sub "1 s" (drawn whole) | = |

Motion: the trace is the one mover; each problem draws on its name.
Phone: five zones 97 wide, names at y 428 (19 units, "blackout" and "brownout" ≈ 85 wide), the effect lines under them.
### 7 · types — Three kinds of UPS (`ups-types`, new; AcDc, PowerPath, KindTabs)
Set from frame 1: AcDc's two empty cards (desktop: left x 60–400, right x 560–900, y 110–330; phone stacked: y 84–254 and y 420–590, x
40–500) with a gap between them for the inverter. KindTabs (three tab outlines in the top lane) appear at b2.

b0 SAY: "Inside, a UPS has a translation problem. The wall gives AC, alternating current: it reverses direction many times a second. A battery stores DC, direct current: it flows one way. And your equipment's plug expects AC."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «translation» | a translation problem | a "?" between the cards | = |
| «AC» | the wall gives AC | card 1 "Wall: AC", an outlet glyph | = |
| «reverses» | reverses direction | card 1's dots run right, then left, repeating | = |
| «battery» | a battery | card 2's battery glyph | = |
| «DC» | stores DC | card 2 "Battery: DC" | = |
| «one» | flows one way | card 2's dots run one way only | = |
| «plug» | the plug expects AC | a plug glyph under the "?" with "needs AC" (drawn whole) | right of the "?" |

b1 SAY: "So a UPS needs an inverter: a circuit that turns the battery's DC back into AC. And the three kinds of UPS differ in one thing above all: when that inverter does the work."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «inverter» | an inverter | the "?" becomes a box "inverter" | = |
| «turns» | DC back into AC | DC dots enter from card 2 and leave as AC dots to the plug (1.0 s) | = |
| «three» | three kinds | three empty tabs in the top lane | = |
| «when» | when it works | a small clock glyph on the inverter | = |

b2 SAY: "The simplest is standby, also called offline. Normally, the equipment runs straight from the wall, while the battery just stays charged. When the power fails, the UPS switches over to the battery and the inverter. That switch takes a few milliseconds."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «standby» | standby | the cards fade (0.4 s), PowerPath draws; tab 1 "standby" | = |
| «offline» | also called offline | the tab's sub "= offline" | under the tabs |
| «straight» | straight from the wall | dots flow wall → direct path → CoreSW | the direct path is the left column |
| «charged» | the battery stays charged | a trickle wall → charger → battery | = |
| «fails» | the power fails | the wall goes dark, the direct path stops | = |
| «switches» | the UPS switches over | the switch arm swings to the lower path (0.3 s) | = |
| «inverter» | battery and inverter | dots flow battery → inverter → CoreSW | = |
| «few» | a few milliseconds | tag "gap: a few ms" at the switch (drawn whole) | = |

b3 SAY: "Next, line-interactive. It's like standby, with one addition: automatic voltage regulation. In a brownout, it boosts the low voltage. If the voltage is high, it trims it. And it does that without using the battery. In a blackout, it still switches, in a few milliseconds."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «line-interactive» | line-interactive | tab 2; the wall returns; the switch arm swings back | = |
| «regulation» | voltage regulation | a box "voltage regulation" lands on the direct path | "regulator" |
| «boosts» | boosts low voltage | a sagging level enters the box and leaves level (0.8 s) | = |
| «trims» | trims high voltage | a high level enters and leaves level | = |
| «without» | without the battery | the battery stays full, a tag "battery not used" | = |
| «blackout» | in a blackout | the wall goes dark; that tag fades | = |
| «switches» | it still switches | the arm swings; dots flow from the battery | = |
| «few» | a few milliseconds | "gap: a few ms" again (drawn whole) | = |

b4 SAY: "The third is online, also called double conversion. Here the equipment always runs from the inverter. AC from the wall becomes DC, and the inverter builds fresh AC from it, all day long. The equipment never sees the wall power directly."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «online» | online | tab 3; the wall returns; the gap tag fades | = |
| «double» | double conversion | the tab's sub "= double conversion" | under the tabs |
| «always» | always from the inverter | the direct path and the switch fade out | = |
| «becomes» | AC becomes DC | dots wall → "AC → DC" box | = |
| «builds» | fresh AC | "AC → DC" → "DC → AC" → CoreSW, one smooth flow | = |
| «long» | all day long | a small clock turns beside the inverter | = |
| «never» | never sees the wall | a dashed divider rises between the wall and CoreSW | = |

b5 SAY: "So when the wall fails, nothing has to switch. The battery simply takes over feeding the same inverter. Transfer time: none. If you keep one fact about online, keep that one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fails» | the wall fails | the wall goes dark | = |
| «battery» | the battery takes over | dots battery → inverter without a break | = |
| «same» | the same inverter | the inverter box glows | = |
| «none» | transfer time: none | tag "gap: none" at CoreSW | = |
| «one» | one fact to keep | the tag pulses | = |

b6 SAY: "Here's my question. Standby and line-interactive both leave a gap of a few milliseconds. Is that gap long enough to restart CoreSW?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | PowerPath dims to 35%; a "?" beside CoreSW | = |
| «gap» | a gap | the gap ruler draws in the band: a hair-thin tick "a few ms" | band y 584–640 |
| «restart» | restart CoreSW? | CoreSW's outline pulses with the "?" (glow only) | = |

b7 SAY: "Usually not. Most power supplies hold enough charge to ride through a few milliseconds. What they can't ride through is a whole second, which is what hit the MDF. If you said it survives, you've just saved the clinic the price of an online UPS."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Usually» | usually not | the "?" becomes ✓ "rides through" | = |
| «charge» | power supplies hold charge | a small reservoir in CoreSW drains a little and refills | = |
| «can't→cant7» | can't ride through | the reservoir drains further, amber | = |
| «second» | a whole second | a second bar "1 s", running off the band's right edge, tag "not to scale" | = |
| «hit» | what hit the MDF | tag "our blink" on that bar; the reservoir empties | = |
| «saved» | saved the price | a coin glyph pops beside tab 2 | = |

b8 SAY: "So match the kind to the job. Standby: single PCs, and home equipment. Line-interactive: network closets and small server racks, like ours. Online: data centers, equipment that can't take even a flicker, or a place where the power is often poor."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «match» | match kind to job | PowerPath fades; three JobCards under the tabs, empty | stacked cards |
| «PCs» | single PCs | card 1: a PC and a house glyph, "PCs, home" | = |
| «closets» | network closets | card 2: a rack glyph, "closets, small racks" | = |
| «ours» | like ours | card 2 gets "our MDF" | = |
| «data» | data centers | card 3: a row of racks, "data centers" | = |
| «flicker» | can't take a flicker | card 3's second line "no flicker allowed" | = |
| «poor» | poor power | card 3's third line "poor power" (drawn whole) | = |

b9 SAY: "On the exam: line-interactive adds voltage regulation, but still switches to battery in an outage. Online, or double conversion, always runs from its inverter, so there's no transfer time."
- PIN (exam, narrated; `page: 'ups'`).

Motion: the flow of dots is the one mover; each kind redraws the path the dots take.
Phone: PowerPath turns vertical (wall at the top, CoreSW at the bottom); the direct path is the left column, the converter path the right.

### 8 · size — VA, watts, and headroom (`ups-size`, new; TwinDials, RatingBar, SumList)
Set from frame 1: two empty dials side by side (desktop centres (300, 260) and (660, 260), r 90; phone (150, 250) and (390, 250), r 72).

b0 SAY: "A UPS comes with two different numbers. Capacity is how much load it can carry. Runtime is how long it can carry it. People mix them up, so we'll take them one at a time. Capacity first."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Capacity» | capacity | dial 1 "capacity" | = |
| «much» | how much load | its sub "how much?"; a weight glyph lands on it | = |
| «Runtime» | runtime | dial 2 "runtime" | = |
| «long» | how long | its sub "how long?"; the hand sweeps once | = |
| «mix» | people mix them up | the two labels swap places, then swap back (0.8 s) | = |
| «one» | one at a time | dial 2 dims to 35% | = |
| «first» | capacity first | dial 1 glows (glow only) | = |

b1 SAY: "The label gives capacity twice: in VA, and in watts. VA, volt-amperes, is simply volts times amps. It's all the current the UPS has to deliver. The exam's name for that is apparent power, so tie those two together: VA, apparent."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «label» | the label | the dials fade; a rating label card "UPS" draws, two blank lines | = |
| «VA» | in VA | line 1 "VA" | = |
| «watts» | in watts | line 2 "watts" | = |
| «times» | volts times amps | "VA = volts × amps" types | = |
| «all» | all the current | RatingBar's outline draws, full width | = |
| «deliver» | has to deliver | dots fill the whole bar and flow | = |
| «apparent» | apparent power | the bar's label "VA: apparent power" types | = |
| «tie» | tie the two together | a bracket joins "VA" and "apparent power" | = |

b2 SAY: "But some of that current only flows back and forth, without doing useful work. The part that does the work is the real power, in watts, and it's a bit lower."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «some» | some of that current | the bar's last tenth splits off with a thin gap | = |
| «forth» | back and forth | the bar's last tenth hatches; dots inside it shuttle left and right | = |
| «work» | no useful work | tag "no useful work" over the hatch | = |
| «real» | the real power | the rest of the bar fills solid, label "watts: real power" | = |
| «lower» | a bit lower | the solid part's end marker glows (glow only) | = |

b3 SAY: "Watts divided by VA is called the power factor. Take a UPS rated at fifteen hundred VA, with a power factor of zero point nine. Fifteen hundred, times zero point nine, is thirteen hundred fifty watts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «factor» | power factor | "power factor = W ÷ VA" types under the label card | = |
| «hundred» | 1,500 VA | the outline's end reads "1,500 VA" | = |
| «zero» | 0.9 | "× 0.9" beside it | = |
| «times» | times 0.9 | the hatch glows | = |
| «thirteen» | 1,350 W | the solid part's end reads "1,350 W" (drawn whole) | = |

b4 SAY: "Your equipment's load adds up in watts, so size by watts. Here's the trap. Plug fourteen hundred watts into that UPS. Fourteen hundred is less than fifteen hundred, so it looks fine. But it's more than thirteen fifty, and the UPS is overloaded."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «size» | size by watts | "size by watts" tag beside "1,350 W" | = |
| «trap» | the trap | the formula line fades | = |
| «Plug» | 1,400 W | a load marker slides along the bar to 1,400 W (0.8 s) | = |
| «less» | less than 1,500 | the "1,500 VA" end glows; "looks fine?" (amber) | = |
| «more» | more than 1,350 | the "1,350 W" end glows; "looks fine?" fades | = |
| «overloaded» | overloaded | the marker turns red, "overloaded" (drawn whole; a real fault) | = |

b5 SAY: "Now size one for IDF-2, the closet upstairs. Step one: add up the load. The switch, including the power it sends out over PoE, is about four hundred watts. Fiber transceivers and fans, about twenty. Total: four hundred twenty."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «IDF-2» | IDF-2 | the bar and the label fade; a closet tag "IDF-2" (56, 110); SumList's frame | (24, 96) |
| «add» | step 1: add up | step 1 "add up the load" | = |
| «switch» | the switch | a switch drawing, with PoE bolts leaving its ports | = |
| «hundred» | 400 W | "switch + PoE: 400 W" | = |
| «fans» | transceivers and fans | "optics + fans: 20 W" | = |
| «Total» | total | the sum "420 W" (drawn whole) | = |

b6 SAY: "Step two: headroom. We want that load to be only eighty percent of the rating, so divide by zero point eight. Four hundred twenty, divided by zero point eight, is five hundred twenty-five watts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headroom» | headroom | step 2 "add headroom" | = |
| «eighty» | 80% of the rating | a RatingBar in the band, empty, with an 80% line | band y 470–560 |
| «divide» | divide by 0.8 | "÷ 0.8" types | = |
| «Four» | 420 ÷ 0.8 | the bar fills to the 80% line, "420 W" | = |
| «five» | 525 W | the bar's end reads "525 W" and step 2 types "525 W needed" (drawn whole) | = |

b7 SAY: "Step three: choose one with at least that many watts. A UPS rated one thousand VA, nine hundred watts, line-interactive, covers it, with room to grow."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «choose» | step 3: choose | step 3 "choose the next size" | = |
| «thousand» | 1,000 VA | the bar's outline stretches; end label "900 W · 1,000 VA" | = |
| «line-interactive» | line-interactive | step 3's second line "line-interactive" | = |
| «covers» | covers it | the 420 W fill now ends under half way; ✓ | = |
| «grow» | room to grow | the empty part glows (glow only) | = |

Motion: one bar or one line at a time; the load marker's slide is the trap's mover.
Phone: RatingBar x 40–500; "1,350 W" under the bar, "1,500 VA" above it, so the two ends never collide.

### 9 · runtime — How long it lasts (`ups-runtime`, new; RuntimeChart, BridgePic)
Set from frame 1: RuntimeChart's axes only (desktop x 100–500, y 110–400; phone x 80–500, y 100–360): "minutes" up, "load" along.

b0 SAY: "Now the other number, runtime: how long the battery lasts. It depends on the load. More load, less time."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «runtime» | runtime | the axis label "minutes" glows | = |
| «load» | depends on the load | the axis label "load" glows | = |
| «less» | more load, less time | the curve draws, falling (0.7 s, starts on the word and ends with the beat's tail) | = |

b1 SAY: "And it doesn't fall evenly. Say a UPS runs a closet for twenty minutes at half load. At full load, you'd expect ten. You might get about eight, because batteries deliver less total energy when they're drained quickly."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «evenly» | not evenly | an amber dashed "expected" line beside the curve | = |
| «twenty» | 20 min at half load | a dot at half load, "20 min" | = |
| «ten» | you'd expect ten | an amber hollow dot at full load, "10?" | = |
| «eight» | about eight | the solid dot at full load, "8 min" | = |
| «energy» | less total energy | two battery glyphs: the quickly drained one shows some charge stranded | under the chart |
| «quickly» | drained quickly | that battery's drain replays (glow only) | = |

b2 SAY: "You don't have to calculate it. The manufacturer publishes a runtime chart, and you read it at your load. For IDF-2's UPS, at four hundred twenty watts, that's roughly ten to fifteen minutes. Need longer? Add battery packs."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «calculate» | don't calculate | the amber line and dot fade | = |
| «chart» | the maker's chart | a paper sheet "runtime chart" slides in at right (600–900, y 120–300) | y 400–540 |
| «IDF-2's→idf2» | IDF-2's UPS | the sheet's tag "IDF-2: 1,000 VA / 900 W" | = |
| «twenty» | 420 W | its row "420 W" highlights | = |
| «fifteen» | 10–15 minutes | "≈ 10–15 min" types | = |
| «packs» | battery packs | a second battery clips on under the sheet (0.4 s, drawn whole) | = |

b3 SAY: "Ten minutes sounds short, until you see the job. A UPS is a bridge. It carries you through a short outage. It holds until the building's generator starts, usually within a minute. Or it gives servers time to shut down cleanly."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «job» | the job | chart and sheet fade; BridgePic: two banks "power on" and an outage gap | = |
| «bridge» | a bridge | the UPS deck draws across the gap | = |
| «carries» | carries you through | dots cross the deck | = |
| «short#2→short3k2» | a short outage | bank 1 on the far side: "power returns" | three rows, one per use |
| «generator» | the generator | the far bank becomes a generator glyph, "generator ≈ 1 min" | = |
| «servers» | servers | the far bank's third form: AuthServer | = |
| «cleanly» | a clean shutdown | "clean shutdown ✓" (drawn whole) | = |

b4 SAY: "Two habits. Give the UPS a network management card, so it can send alerts by SNMP or email, and tell servers to shut down. And batteries wear out, so test them, and plan to replace them every three to five years."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «card» | a management card | a card slides into the UPS; a network link to a bell glyph | = |
| «SNMP» | SNMP or email | an alert chip travels to the bell (0.8 s) | = |
| «servers» | tell servers | a second chip goes to AuthServer | = |
| «wear» | batteries wear out | the battery glyph fades by a third | = |
| «test» | test them | a ✓ "test" on it | = |
| «plan» | plan to replace them | a calendar glyph beside the battery | = |
| «three» | three to five years | "replace: every 3–5 years" (drawn whole) | = |

Motion: the curve, then the bridge deck, then the alert chip.
Phone: chart above, the sheet below; BridgePic full width with the far bank swapped in place.

### 10 · blink — The blink, again (`blink-again`, new; SumList, RatingBar × 2, MdfMap)
Set from frame 1: SumList's empty frame at left (desktop x 60–420, y 90–330; phone x 24–516, y 80–260), title "MDF load"; DockChip "Dana ·
if the power blinks?".

b0 SAY: "Now let's fix the MDF. Here are its planning figures. CoreSW and everything it powers: five hundred twenty watts. WLC1: sixty. AuthServer: three hundred fifty. Total: nine hundred thirty watts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fix» | fix the MDF | the DockChip pulses | = |
| «planning» | planning figures | the title's sub "planning figures" | = |
| «CoreSW» | CoreSW + PoE | row 1 "CoreSW + PoE" with its glyph | = |
| «five» | 520 W | "520 W" | = |
| «sixty» | WLC1 60 W | row 2 "WLC1 · 60 W" | = |
| «three» | AuthServer 350 W | row 3 "AuthServer · 350 W" | = |
| «Total» | total | the rule and "930 W" (count-up 0.6 s) | = |

b1 SAY: "Here's my question. The UPS we chose for IDF-2 was rated one thousand VA. Nine hundred thirty is less than one thousand. Would the same model work here?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «chose» | IDF-2's UPS | RatingBar 1 (desktop y 366–400, x 120–600 = 0–1,000 VA) draws, tag "IDF-2's model" | y 320–352 |
| «thousand» | 1,000 VA | its end "1,000 VA" | = |
| «Nine» | 930 | the 930 W load marker slides in above the bar | = |
| «same» | the same model? | a "?" at the bar's right (drawn whole) | = |

b2 SAY: "No. One thousand is the VA. The limit that counts is nine hundred watts, so the MDF would overload it on day one. If you checked the watts first, that's exactly the habit to keep."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «No» | no | the "?" becomes a neutral ✕ | = |
| «limit» | the real limit | the bar's solid part ends at "900 W" (under the bar) | = |
| «overload» | overloaded | the marker past 900 turns red | = |
| «watts#2→watts2k2» | check the watts first | "900 W" glows | = |
| «habit» | the habit to keep | the tag "size by watts" (from the size scene) pops (drawn whole) | = |

b3 SAY: "Add the headroom. Nine hundred thirty, divided by zero point eight, is about eleven hundred sixty-three watts. So take the next step up: fifteen hundred VA, thirteen hundred fifty watts, line-interactive."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headroom» | headroom | bar 1 dims to 35%; "÷ 0.8" types under the total | = |
| «eleven» | ≈ 1,163 W | "≈ 1,163 W needed" | = |
| «step» | the next step up | RatingBar 2 (desktop y 456–490, x 120–840 = 0–1,500 VA) draws | y 450–482 |
| «fifteen» | 1,500 VA | its end "1,500 VA" | = |
| «thirteen» | 1,350 W | its solid end "1,350 W"; the 1,163 marker sits inside it, ✓ | = |
| «line-interactive» | line-interactive | bar 2's tag "line-interactive" (drawn whole) | = |

b4 SAY: "Now, blink the power again. The wall drops for one second. The UPS switches to its battery within a few milliseconds. CoreSW, WLC1, and AuthServer keep running, so PoE keeps flowing, and the phone, the access points, and the laptop never notice."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «blink» | blink it again | list and bars fade (0.4 s), MdfMap draws with the UPS in its slot | = |
| «drops» | the wall drops | the lamp goes dark for 1.0 s, as in the open | = |
| «battery» | switches to battery | dots leave the UPS's battery | = |
| «CoreSW» | CoreSW | CoreSW ✓ | = |
| «AuthServer» | WLC1 and AuthServer | WLC1 ✓, AuthServer ✓ | = |
| «PoE→poe4» | PoE keeps flowing | the three bolts ride out to the phone and the LAPs | = |
| «laptop» | the laptop | StaffLaptop's air link stays solid, ✓ (drawn whole) | = |
| «notice» | never notice | the stopwatch chip reads "outage: 0 s" (drawn whole, sfx chime) | = |

b5 SAY: "Dana's question, answered: the power blinks, and the clinic keeps working. One note. Five hundred twenty watts is a planning figure. In Lab thirty-six, you'll read what CoreSW really sends out to its PoE devices, with show power inline."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «answered» | answered | the DockChip becomes "✓ Dana · keeps running" | = |
| «working» | the clinic keeps working | the MDF outline glows | = |
| «planning» | a planning figure | a tag "520 W = planning figure" by CoreSW | in the band |
| «thirty-six» | Lab thirty-six | LabStrip "Lab 36 · read the PoE load" | y 576 |
| «really» | what it really sends out | a small meter on CoreSW swings | = |
| «inline» | show power inline | the strip's sub "show power inline" (drawn whole) | = |

Motion: sums, then two bars, then the replay of the open's exact picture with the opposite ending.
Phone: SumList on top, the two bars under it; MdfMap's phone layout for b4–b5.
### 11 · pdu — Sharing power out (`pdu-grades`, new; PowerChain `row4`, PduCard × 4)
Set from frame 1: PowerChain `row4`: wall, UPS, an empty dashed slot, a stack of three devices (CoreSW, WLC1, AuthServer) (desktop y 130, x
110 / 330 / 560 / 830; phone y 120, x 64 / 190 / 330 / 470); four empty dashed PduCard frames below (desktop 205 × 180 at y 250; phone 2
× 2, 238 × 168 from y 214 at a 180 pitch).

b0 SAY: "Next: sharing the power out. A PDU, or power distribution unit, is a strip of outlets built into the rack. One larger input cable comes in, and the rack's devices plug into it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «PDU» | a PDU | the dashed slot turns solid, "PDU" | = |
| «distribution» | power distribution unit | "power distribution unit" types under it | two lines |
| «outlets» | a strip of outlets | its outlets draw, left to right | = |
| «input» | one input cable | the UPS → PDU cable draws, thick | = |
| «plug» | devices plug in | three thinner cables to the devices, dots flowing (drawn at once; the flow carries on into b1) | = |

b1 SAY: "You've met PDU before, as protocol data unit. Same letters, different thing, so let the question's context tell you. And don't mix it up with the UPS. The UPS stores power. The PDU only shares it out."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «protocol» | protocol data unit | an envelope glyph ghosts in over the PDU, "protocol data unit" | = |
| «different» | a different thing | a neutral ✕ on the ghost | = |
| «context» | the context tells you | the ghost fades | = |
| «mix» | don't mix them up | a "≠" lands between the UPS and the PDU | = |
| «stores» | the UPS stores | the UPS's battery glyph glows, tag "stores" | = |
| «shares» | the PDU shares | the PDU's three cables glow, tag "shares" (drawn whole) | = |

b2 SAY: "PDUs come in four grades. Basic: outlets, and nothing else. Metered: it adds a display of the current, so you can see how close the circuit is to its limit before you plug in one more device."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | four grades | the four card frames glow in turn | = |
| «Basic» | basic | card 1 "Basic": a strip of outlets | = |
| «Metered» | metered | card 2 "Metered": the same strip + an empty display | = |
| «display» | a display of the current | the display's needle swings to the middle, "amps" | = |
| «close» | how close it is | a bracket opens between needle and limit | = |
| «limit» | how close to the limit | a red-line mark at the display's end | = |
| «device» | one more device | a ghost plug hovers at the strip (drawn whole) | = |

b3 SAY: "Monitored: it sends those readings over the network, so you get alerts without visiting the room. And switched: you can turn each outlet off and on from somewhere else."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Monitored» | monitored | card 3 "Monitored": strip, display + a network link | = |
| «alerts» | alerts | a bell chip leaves along the link | = |
| «switched» | switched | card 4 "Switched": the strip with a toggle on each outlet | = |
| «off» | off and on | one toggle flips off, then on | = |

b4 SAY: "Why pay for switched? A device freezes at two in the morning. From home, you turn its outlet off, then on again, and it restarts. And after an outage, it can bring outlets back one by one, so every device's start-up current doesn't hit the circuit at once."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «pay» | why pay for it | cards 1–3 dim to 35% | = |
| «freezes» | a device freezes | AuthServer in the chain gets an amber "frozen" tag | = |
| «home» | from home | a house glyph with a laptop in the band, a link to card 4 | band y 580 |
| «off» | outlet off | AuthServer goes dark | = |
| «restarts» | it restarts | AuthServer lights ✓ | = |
| «outage» | after an outage | all three devices dark | = |
| «one» | one by one | they light in turn, 0.5 s apart | = |
| «start-up» | start-up current | each device's small inrush spike shows as it lights | = |
| «once» | not all at once | a ghost spike "all at once" beside the steps (drawn whole) | = |

b5 SAY: "For the MDF, metered makes sense: anybody can check the load before adding equipment. Switched is worth it if you want those remote restarts. You'll choose one in Lab thirty-six, and say why."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «metered» | metered for the MDF | card 2 to full, tag "MDF ✓" | = |
| «check» | check the load first | its needle swings again | = |
| «Switched» | switched is worth it if | card 4 to full | = |
| «remote» | remote restarts | its tag "remote restarts" | = |
| «thirty-six» | Lab thirty-six | LabStrip "Lab 36 · pick a PDU, and say why" (drawn whole) | y 576 |

Motion: the chain fills, then one card per grade; the frozen device's restart.
Phone: cards 2 × 2 with one-word titles and a picture each.

### 12 · amps — The second number: how many amps? (`amps-rule`, new; CircuitPic, CartHall, AmpGauge)
Set from frame 1: DockChip "2 · how many amps?"; CircuitPic: an electrical panel (desktop (110, 250)), a wire to a row of three outlets
(500–860, 250); phone panel (90, 200), outlets (300 / 390 / 480, 200).

b0 SAY: "Second number: amps. A circuit is one set of wires, from the building's electrical panel to a group of outlets. In the panel, each circuit has a breaker. If too much current flows, the breaker cuts the power, so the wires don't overheat. People say it trips."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «amps» | amps | the DockChip pulses | = |
| «circuit» | a circuit | the wire draws from panel to outlets (0.8 s) | = |
| «electrical» | the electrical panel | the panel glows, "panel" | = |
| «outlets» | a group of outlets | the three outlets light | = |
| «breaker» | a breaker | one breaker switch in the panel lights, "breaker" | = |
| «much» | too much current | dots crowd the wire; the wire warms (amber) | = |
| «cuts» | cuts the power | the breaker flips; the dots stop | = |
| «overheat» | so wires don't overheat | the amber fades from the wire | = |
| «trips» | it trips | tag "tripped" on the breaker (drawn whole) | = |

b1 SAY: "Three numbers describe the load. Picture a hallway, and boxes to deliver. Watts are how many boxes arrive each minute. Volts are how many boxes fit on one cart. And amps are how many carts that takes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Three» | three numbers | CircuitPic fades; three empty label slots W, V, A in the lower band | y 420 / 470 / 520 |
| «hallway» | a hallway | CartHall draws (desktop x 80–880, y 130–330; phone x 24–516, y 110–330) | = |
| «Watts» | watts = boxes | boxes stack at the far end, "watts = boxes a minute" | = |
| «Volts» | volts = boxes per cart | one cart fills with boxes, "volts = boxes per cart" | = |
| «amps» | amps = carts | carts roll in a row, "amps = carts a minute" | = |
| «takes» | how many that takes | a cart counter ticks (glow only) | = |

b2 SAY: "So amps equals watts divided by volts. And the hallway is the wire. What crowds it is the carts, not the boxes. In a real wire, that crowding is heat, and the breaker is the door that shuts before it gets too hot."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «equals» | the formula | "amps = watts ÷ volts" types large in the band (1.0 s) | y 600 |
| «hallway» | the hallway is the wire | tag "= the wire" on the hallway | = |
| «carts» | carts crowd it | more carts squeeze in | = |
| «heat» | crowding is heat | the floor warms amber | = |
| «door» | the breaker is the door | a door at the hall's start swings shut, "= the breaker" | = |

b3 SAY: "How full is too full? Network gear runs around the clock. A load that runs for three hours or more is called continuous, and electrical codes limit a continuous load to eighty percent of the breaker's rating."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «full» | how full | CartHall fades; AmpGauge's frame for a 20 A breaker (desktop y 200, x 120–840; phone y 190, x 40–470) | = |
| «clock» | around the clock | a clock glyph spins a full turn | = |
| «three» | three hours or more | "3 h or more = continuous" types | = |
| «codes» | electrical codes | tag "U.S.: National Electrical Code" | two lines |
| «eighty» | 80% | the 80% line draws on the gauge, the part above it hatches | = |
| «rating» | of the breaker's rating | the gauge's end label glows (glow only) | = |

b4 SAY: "So a twenty amp circuit can carry sixteen amps all day. A fifteen amp circuit, twelve. Memorize the eighty percent, and you can work out the rest."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twenty» | a 20 A circuit | gauge 1's end "20 A" | = |
| «sixteen» | sixteen | its 80% line "16 A" | = |
| «fifteen» | a 15 A circuit | gauge 2 (desktop y 330; phone y 330), end "15 A" | = |
| «twelve» | twelve | its line "12 A" | = |
| «Memorize» | memorize 80% | "80%" pops between the gauges | = |
| «work» | work out the rest | "breaker × 0.8" types beside it (drawn whole) | = |

b5 SAY: "Now the MDF. Facilities offers one circuit: one hundred twenty volts, fifteen amps. The load is nine hundred thirty watts. Here's my question: how many amps is that, and does it fit?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «MDF» | the MDF | gauge 1 and "80%" fade; gauge 2 slides up to y 200, tag "MDF circuit" | = |
| «volts» | 120 V | "120 V · 15 A" beside the tag | = |
| «thirty» | 930 W | "930 W" in the calculation row (desktop y 340) | y 330 |
| «many» | how many amps | "930 ÷ 120 = ?" | = |
| «fit» | does it fit? | a "?" above the gauge (drawn whole) | = |

b6 SAY: "Nine hundred thirty, divided by one hundred twenty, is seven point seven five amps. The limit is twelve, not fifteen, and seven point seven five is about sixty-five percent of it. It fits. If you compared it with twelve, that's how the exam does it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «divided» | 930 ÷ 120 | the row's two numbers glow | = |
| «seven» | 7.75 A | "= 7.75 A" types; the fill grows to 7.75 A | = |
| «twelve» | the limit is 12 | the 12 A line glows | = |
| «sixty-five» | about 65% | "≈ 65% of 12 A" types | = |
| «fits» | it fits | ✓; the "?" fades | = |
| «compared» | compared with twelve | the DockChip becomes "✓ 2 · 7.75 A of 12 A" (sfx tick) | = |

b7 SAY: "The trap is a load just under the breaker's number. Fifteen hundred sixty watts on that same circuit is thirteen amps. It's under fifteen, so it looks fine. It's over twelve, so it isn't."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «trap» | the trap | the 7.75 A fill fades to an outline; tag "what if" (amber) | = |
| «sixty» | 1,560 W | "1,560 ÷ 120" replaces the calculation | = |
| «thirteen» | thirteen amps | the amber fill grows to 13 A | = |
| «under#2→under7k2» | under fifteen | the 15 A end glows, "looks fine?" | = |
| «over» | over twelve | the hatch between 12 and 15 glows, "over the limit" (drawn whole) | = |

b8 SAY: "One piece of small print. Strictly, the current is VA divided by volts, so it's slightly higher than what we worked out. That's another reason to keep the margin."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «print» | small print | the what-if fades; the 7.75 A fill returns | = |
| «VA» | VA ÷ volts | "strictly: VA ÷ volts" types in the band | y 600 |
| «higher» | slightly higher | a thin extra sliver on the fill | = |
| «margin» | the margin | the space up to 12 A glows (glow only) | = |

Motion: the cart hall is the picture; then one gauge, one number at a time.
Phone: gauges x 40–470; the calculation row at size 24; labels above the bar for limits, under it for the load.

### 13 · volts — Higher voltage, fewer amps (`volts-higher`, new; OutletRow, AmpGauge, CartHall `pair`)
Set from frame 1: OutletRow: three empty outlet plates (desktop x 200 / 480 / 760, y 200; phone x 100 / 270 / 440, y 170); a tag "the
chapter's bigger rack" waits off stage until b1.

b0 SAY: "That's half of today's class, and most of its arithmetic. Nicely done. The other lever is the voltage. A standard office outlet in the U.S. gives one hundred twenty volts. Data centers and bigger racks often use two hundred eight, common in U.S. commercial buildings. Most of the world uses two hundred thirty to two hundred forty."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «half» | half-time | a "half-time ✓" pill in the top lane for 2.5 s | = |
| «arithmetic» | the arithmetic | "✓ 1 ✓ 2" chips of the two finished numbers under the pill | = |
| «voltage» | the voltage | the three plates glow | = |
| «twenty» | 120 V | plate 1 "120 V" | = |
| «Data» | data centers | plate 2's rack glyph | = |
| «eight» | 208 V | plate 2 "208 V" | = |
| «commercial» | U.S. commercial | plate 2's sub "U.S. commercial" | two lines |
| «world» | most of the world | plate 3's globe glyph | = |
| «thirty» | 230–240 V | plate 3 "230–240 V" | = |

b1 SAY: "Take the chapter's bigger rack, not ours: twenty-four hundred watts, on a twenty amp circuit. At one hundred twenty volts, that's twenty amps, and the limit is sixteen. It's over, so under heavy load the breaker trips."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «bigger» | not our rack | the plates shrink away (fade); tag "bigger rack: 2,400 W" (56, 110) | (24, 96) |
| «circuit» | a 20 A circuit | AmpGauge 1 "20 A" (desktop y 210; phone y 200) | = |
| «volts» | at 120 V | "2,400 ÷ 120" types over the gauge | = |
| «twenty#3→amps20» | twenty amps | the fill runs to 20 A, "20 A" | = |
| «sixteen» | the limit is sixteen | the 16 A line glows | = |
| «over» | it's over | the part past 16 A turns red (a real fault) | = |
| «trips» | the breaker trips | a breaker glyph flips at the gauge's end (drawn whole) | = |

b2 SAY: "Now at two hundred eight volts. Bigger carts, the same boxes. Twenty-four hundred divided by two hundred eight is about eleven and a half amps. That's about seventy-two percent of the limit. It fits."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eight» | at 208 V | AmpGauge 2 (desktop y 330; phone y 330), "208 V" | = |
| «carts» | bigger carts | CartHall `pair` in the band: many small carts above fewer big ones | y 480–620 |
| «divided» | 2,400 ÷ 208 | "2,400 ÷ 208" over gauge 2 | = |
| «eleven» | about 11.5 A | the fill runs to 11.5 A, "≈ 11.5 A" | = |
| «seventy-two» | about 72% | "≈ 72% of 16 A" | = |
| «fits» | it fits | ✓ (drawn whole) | = |

b3 SAY: "Notice what didn't change. The watts are the same, so the heat is the same too. Only the amps went down, and that's why a higher voltage fits more equipment on one circuit."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «watts» | the same watts | "2,400 W" glows beside both gauges | = |
| «heat» | the same heat | equal heat waves over both | = |
| «amps» | only the amps | a bracket between the two fills' ends, "fewer amps" | = |
| «more» | room for more | the free part of gauge 2 up to 16 A glows | = |

b4 SAY: "Can you just plug in at two hundred eight? Most IT power supplies are auto-ranging. They accept anything from about one hundred to two hundred forty volts. Most, not all, so read the label first."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «plug» | just plug in? | the carts fade; a power supply's label card slides into the band | = |
| «auto-ranging» | auto-ranging | the label's tag "auto-ranging" | = |
| «hundred#2→hundred4k2» | 100 to 240 V | the label's line "INPUT 100–240 V" | = |
| «Most#2→most4k2» | most, not all | a second, amber label "INPUT 115 V" beside it | under it |
| «label» | read the label | a magnifier over the input line (drawn whole) | = |

b5 SAY: "The other fix stays at one hundred twenty volts: split the load across two twenty amp circuits, about ten amps each. That fits too. But it isn't a backup, and that's the next trap."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «stays» | stay at 120 V | the labels fade; gauge 2 turns into a second 120 V circuit | = |
| «split» | split the load | half of gauge 1's fill slides across to gauge 2 (0.8 s) | = |
| «ten» | about ten amps each | "10 A" on each | = |
| «fits» | that fits too | ✓ on both | = |
| «backup» | not a backup | tag "backup?" with a "?" between the gauges | = |

Motion: the fills are the movers; the carts echo them once.
Phone: gauges full width, the calculation above each, the carts under them.

### 14 · feeds — A and B feeds (`ab-feeds`, new; FeedPair, AmpGauge)
Set from frame 1: FeedPair's right end only: a server drawing with two power supply sockets (desktop (790, 260); phone (270, 470), 300
wide); two empty lanes to its left (desktop y 170 and y 350; phone columns x 150 and x 390, above it).

b0 SAY: "Many switches and servers have two power supplies, called PSUs. If one supply dies, the other carries the device. So where do you plug them in?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | two power supplies | both PSUs light | = |
| «PSUs» | PSUs | labels "PSU 1", "PSU 2" | = |
| «dies» | one dies | PSU 1 goes dark with a red ✕; the server stays lit | = |
| «carries» | the other carries it | dots flow from PSU 2 into the server | = |
| «plug» | where to plug in | two loose cords hang from the PSUs, "?" (drawn whole) | = |

b1 SAY: "Most people plug both into the same PDU, because it's right there. That covers a dead supply. It doesn't cover the PDU itself, the UPS behind it, or the breaker. Lose any one of those, and both supplies go dark together."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «same» | the same PDU | one lane draws at the middle height: breaker → UPS → PDU; both cords plug into it | one column at x 270 |
| «covers» | covers a dead supply | a ✓ on PSU 1 / PSU 2 | = |
| «itself» | not the PDU itself | the PDU glows amber | = |
| «UPS» | the UPS behind it | the UPS glows amber | = |
| «breaker» | or the breaker | the breaker glows amber | = |
| «Lose» | lose any one | the breaker flips; the lane goes dark | = |
| «together» | both go dark together | both PSUs and the server go dark (drawn whole) | = |

b2 SAY: "So each supply goes to a different PDU, on a different circuit, and ideally behind a different UPS. Those two paths are called the A feed and the B feed. Trip one breaker, and the device keeps running on the other."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «different» | a different PDU | the single lane fades; two PDUs, one in each lane; one cord to each | two columns |
| «circuit» | a different circuit | two breakers | = |
| «UPS» | a different UPS | two UPSs, tag "ideally" | = |
| «paths» | two paths | dots flow in both lanes | = |
| «feed» | the A feed | lane label "A feed" | = |
| «feed#2→feed2k2» | the B feed | lane label "B feed" | = |
| «Trip» | trip one breaker | lane A's breaker flips, the lane goes dark | = |
| «running» | keeps running | the server stays lit ✓ on lane B (drawn whole) | = |

b3 SAY: "Now go back to that split: ten amps on each of two circuits. One breaker trips. All twenty amps land on the other one. Its limit is sixteen, so it trips too, and everything goes dark. That was sharing a load, not redundancy."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «split» | back to the split | lanes reset; tag "bigger rack at 120 V"; each breaker shows "10 A" | = |
| «trips» | one breaker trips | breaker A flips | = |
| «twenty» | all twenty amps | breaker B's reading climbs to "20 A" (0.6 s) | = |
| «sixteen» | its limit is sixteen | "limit 16 A" beside it, the reading turns red | = |
| «dark» | everything dark | breaker B flips, lane B and the server go dark (sfx buzz) | = |
| «sharing» | sharing a load | tag "load sharing ≠ redundancy" (drawn whole) | = |

b4 SAY: "For true A and B feeds, each circuit must be able to carry the whole load alone. At two hundred eight volts, that rack draws about eleven and a half amps, and either twenty amp circuit can carry that by itself."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «true» | true A and B feeds | everything lights again | = |
| «each» | each circuit | both lanes glow in turn | = |
| «whole» | carry the whole load | the rule card "each feed: the whole load, alone" types | band y 600 |
| «eight» | at 208 V | the tag changes to "bigger rack at 208 V" | = |
| «eleven» | about 11.5 A | breaker A flips; breaker B reads "≈ 11.5 A" | = |
| «either» | either can carry it | ✓ under 16 A on breaker B; the server stays lit | = |

b5 SAY: "On the exam: amps equals watts divided by volts. Keep a continuous load within eighty percent of the breaker: sixteen amps on a twenty amp circuit, twelve on a fifteen. Two power supplies go to separate PDUs, on separate circuits."
- PIN (exam, narrated; `page: 'power'`).

Motion: breakers flipping and the light following; one path fails per beat.
Phone: two vertical lanes, breaker at the top, the server at the bottom.

### 15 · heat — The third number: BTUs (`heat-btu`, new; HeatRows, FacForm)
Set from frame 1: DockChip "3 · how many BTU/h?"; a CoreSW drawing (desktop (200, 240); phone (270, 150)) with its power cord; HeatRows'
empty frame (desktop x 440–900, y 120–400; phone x 24–516, y 250–560).

b0 SAY: "Third number: heat. Last class you saw that every watt a device uses ends up as heat in the room. Cooling is often sold in BTUs per hour. A BTU, a British thermal unit, is just an amount of heat."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «heat» | heat | the DockChip pulses | = |
| «watt» | every watt | dots run up the cord into CoreSW | = |
| «ends» | ends up as heat | they leave its back as rising heat waves | = |
| «Cooling» | cooling | an air-conditioner glyph draws opposite, blowing back | = |
| «BTUs» | BTUs per hour | its label "BTU/h" | = |
| «thermal» | British thermal unit | "British thermal unit" types under it | = |

b1 SAY: "One watt makes about three point four one BTUs per hour. So one thousand watts makes about thirty-four hundred. That's the number to remember: roughly three point four."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «One» | one watt | row 1 "1 W" | = |
| «point» | 3.41 | "→ 3.41 BTU/h" | = |
| «thousand» | 1,000 W | row 2 "1,000 W" | = |
| «thirty-four» | about 3,400 | "→ ≈ 3,400 BTU/h" | = |
| «remember» | the number to keep | "× 3.4" pops large beside the rows | above the rows |

b2 SAY: "The MDF: nine hundred thirty watts, times three point four one, is about thirty-two hundred BTUs per hour. That's slightly high, because the PoE power turns into heat out at the phone and the access points, so we're on the safe side. Third number, done. The chapter's bigger rack, at twenty-four hundred watts, makes about eighty-two hundred."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «MDF» | the MDF | row 3 "MDF: 930 W" | = |
| «thirty-two» | about 3,200 | "→ ≈ 3,200 BTU/h" | = |
| «slightly» | slightly high | a small tag "a little high = safe" under row 3, start (460, 306) | start (40, 450) |
| «PoE→poe2» | the PoE power | a bolt leaves CoreSW along a cable | = |
| «phone» | heat at the phone and APs | a phone and an access point at the cable's end give off two small heat waves | = |
| «safe» | on the safe side | the tag gets ✓ | = |
| «done» | third number done | the DockChip becomes "✓ 3 · ≈ 3,200 BTU/h" (sfx tick) | = |
| «bigger» | the bigger rack | row 4 "bigger rack: 2,400 W", in grey (not ours) | = |
| «eighty-two» | about 8,200 | "→ ≈ 8,200 BTU/h" (drawn whole) | = |

b3 SAY: "That's why the power plan and the cooling plan are made together: add a device to one, and you've added heat to the other. The form is full. But a full form doesn't keep the room healthy, so next, the air."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «power» | the power plan | the rows fade; a sheet "power plan" | stacked |
| «cooling» | the cooling plan | a second sheet "cooling plan" beside it | under it |
| «together» | made together | a clip joins the two sheets | = |
| «device» | add a device | a device lands on the power sheet | = |
| «added» | added heat | a heat wave appears on the cooling sheet | = |
| «form» | the form is full | the sheets fade; FacForm full size, all four rows with their values and ✓ | = |
| «healthy» | a healthy room | the form dims to 40%; a thermometer glyph rises beside it | = |
| «air» | next, the air | the thermometer's column moves (glow only) | = |

Motion: watts in, heat out; one row per example.
Phone: CoreSW and the air conditioner on top, the rows under them (each one line, ≤ 32 characters).

### 16 · temp — Where to measure, and how warm (`temp-intake`, new; RackSide (shared, Part 1), RangeBar)
Set from frame 1: Part 1's **RackSide** (one rack cut from the side, front left, back right), CoreSW and AuthServer in it, straight chevrons in
at the front, wavy ones out at the back, zone texts "cold side" / "hot side" at y 318, at the shorter height y 84–330 on both layouts
(Part 1's adopted `y0, y1` override); a door with a wall thermostat as `children` at its right end (desktop (872,
130); phone (488, 130)); the RangeBar's empty frame below (desktop y 430, x 100–860; phone y 450, x 40–500).

b0 SAY: "So where do you measure the temperature? Most people look at the thermostat by the door. But the switch doesn't breathe the air by the door."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «measure» | where to measure | a loose sensor dot with a "?" hovers in the room | = |
| «thermostat» | the thermostat | the sensor drops onto the thermostat by the door, amber | = |
| «breathe» | the switch breathes | the switch's intake arrows brighten | = |
| «door#2→door0k2» | not the door's air | a neutral ✕ on the thermostat's sensor (drawn whole) | = |

b1 SAY: "Measure at the air intake: the front, for most devices. That's the air the equipment actually gets. Don't judge by the hot aisle: it's supposed to be hot. And that's why, last class, a switch with its ports in the hot aisle had to be the port-side exhaust model."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «intake» | the air intake | the sensor moves to the rack's cold side and sticks, ✓ | = |
| «front» | the front | tag "intake" | = |
| «gets» | the air it gets | cool arrows pass the sensor into the rack | = |
| «hot» | not the hot aisle | the hot side's label glows amber | = |
| «supposed» | supposed to be hot | tag "exhaust: always warm" | = |
| «last→last1» | last class | a tag "last class" at the rack's top | = |
| «ports» | ports in the hot aisle | a top-of-rack switch appears, ports to the hot side | = |
| «exhaust» | port-side exhaust | its air leaves at the ports, tag "port-side exhaust ✓" (drawn whole) | = |

b2 SAY: "The range to memorize is about eighteen to twenty-seven degrees Celsius. That's sixty-four to eighty-one Fahrenheit. It comes from ASHRAE, the heating and cooling engineers' society."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «range» | the range | the RangeBar's scale draws; the top-of-rack switch fades | = |
| «eighteen» | 18 °C | the band's left edge "18 °C" | = |
| «twenty-seven» | 27 °C | the band fills to "27 °C" | = |
| «sixty-four» | 64–81 °F | "64–81 °F" under the band | = |
| «ASHRAE» | ASHRAE | tag "ASHRAE guideline" at the bar's right | above the bar |

b3 SAY: "A bit warmer for a short time is usually fine. But running hot shortens a device's life, and past its own limit, it slows itself down, or shuts off."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «warmer» | a bit warmer | a pointer moves just past 27 (amber) | = |
| «shortens» | shortens its life | the pointer climbs on; the switch drawing fades a little | = |
| «limit» | past its limit | the pointer reaches the end zone "device limit" | = |
| «slows» | slows down | the switch's dots crawl | = |
| «shuts» | or shuts off | the switch goes dark (red "off", drawn whole) | = |

b4 SAY: "Sensors turn that into an early warning. Put them at the rack intakes, and let them report to your monitoring system, often over SNMP. In Lab thirty-seven, you'll plan a warning at twenty-seven degrees, and a critical alert at about thirty-two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Sensors» | sensors | the pointer returns to the band; two sensor dots appear | = |
| «Put» | at the rack intakes | the sensor dots stick to the two intakes | = |
| «report» | report | a chip rides from the sensor to a bell glyph (0.8 s) | = |
| «SNMP» | over SNMP | the chip's label "SNMP" | = |
| «thirty-seven» | Lab thirty-seven | tag "Lab 37" over the bar | = |
| «warning#2→warn27» | warning at 27 | flag "warning" at 27 | = |
| «critical» | critical at about 32 | flag "critical ≈ 32 °C" | flag on a second lane |

b5 SAY: "And it pays. A failing air conditioner is far cheaper to catch at twenty-eight degrees than at forty."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «failing» | a failing air conditioner | the cool arrows stop; the pointer starts to climb | = |
| «catch» | catch it | the pointer trips the warning flag and stops at "28" ✓ | = |
| «forty» | not at forty | a ghost pointer at "40" (drawn whole) | = |

Motion: the sensor moves once, then the pointer is the only mover.
Phone: RackSide above, the RangeBar with its flags on two lanes under it.
### 17 · humidity — Too dry, too damp (`humidity-range`, new; StaticPic, DewPic, RangeBar)
Set from frame 1: two empty picture frames (desktop left x 80–420, right x 540–880, y 90–330; phone x 24–262 and x 278–516, y 90–320) and
RangeBar `rh` 0–100% below (desktop y 430, x 120–840; phone y 450, x 40–500), empty.

b0 SAY: "Now humidity. Relative humidity is how full the air is of moisture, compared with the most it could hold at that temperature. And here's the wrong instinct: electronics hate water, so the drier, the better."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «full» | how full of moisture | a glass outline between the frames fills part way | at y 380 |
| «most» | the most it could hold | the glass's rim line glows "100%" | = |
| «temperature» | at that temperature | a small thermometer beside the glass | = |
| «instinct» | the wrong instinct | the glass fades; the RangeBar's pointer runs toward 0% (amber) | = |
| «drier» | the drier, the better | tag "drier = better?" (drawn whole) | = |

b1 SAY: "It isn't. In dry air, static charge builds up on people and surfaces, instead of draining away. Then you touch a component, and it discharges. That's ESD, electrostatic discharge, and it can damage the part."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «isn't» | it isn't | the tag gets a neutral ✕ | = |
| «builds» | charge builds up | left frame: a hand; small charge marks gather on it | = |
| «touch» | you touch a component | the hand moves to a module | = |
| «discharges» | it discharges | a spark jumps; the module shows an amber crack | = |
| «ESD» | ESD | "ESD" titles the frame | = |
| «electrostatic» | electrostatic discharge | "electrostatic discharge" types under it | two lines |
| «damage» | damages the part | the crack on the module widens (drawn whole) | = |

b2 SAY: "At the other end, very moist air leaves water on anything cool enough. That's condensation, and over time, metal corrodes. The temperature where it starts is called the dew point."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «moist» | very moist air | the pointer runs toward 100%; right frame fills with haze | = |
| «water» | leaves water | drops form on a cool metal panel | = |
| «condensation» | condensation | "condensation" titles the frame | = |
| «corrodes» | metal corrodes | a rust patch grows on the panel | = |
| «dew» | the dew point | a small thermometer beside the panel, "dew point" (drawn whole) | = |

b3 SAY: "So aim for the middle: roughly forty to sixty percent. Newer ASHRAE guidance is wider, and it's written with dew points. That can wait. The exam's idea is: not too dry, not too damp."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «middle» | the middle | the pointer settles at 50% | = |
| «forty» | 40% | the band's left edge "40%" | = |
| «sixty» | to 60% | the band fills to "60%" | = |
| «wider» | wider guidance | a thin dashed band, wider on both sides | = |
| «wait» | that can wait | the dashed band fades | = |
| «dry» | not too dry | "ESD" under the left end (drawn whole) | = |
| «damp» | not too damp | "condensation" under the right end (drawn whole) | = |

b4 SAY: "Try two readings. It's January, the room reads twenty-two percent, and people get shocks when they touch the rack. Too dry, so raise the humidity. Another room reads eighty-five percent. Too damp, so watch for condensation and corrosion."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «January» | January | a snowflake glyph by the bar | = |
| «twenty-two» | 22% | the pointer drops to "22%" (amber) | = |
| «shocks» | shocks | the left frame's spark replays | = |
| «raise» | raise the humidity | an arrow from 22% up into the band, "raise it" | = |
| «eighty-five» | 85% | the pointer jumps to "85%" (amber) | = |
| «watch» | condensation and corrosion | the right frame glows | = |

Motion: the pointer is the thread; each end wakes its own picture.
Phone: pictures side by side, 238 wide; the bar's labels on two lanes.

### 18 · closet — The summer closet (`summer-closet`, new; ClosetView, ReadCard × 2, CoreMini)
Set from frame 1: ClosetView (desktop x 60–500, y 90–440; phone x 24–516, y 80–340): the storeroom closet with IDF-2's cabinet, its switch and UPS;
two empty ReadCards at right (desktop x 560–900, y 110 and y 270, 130 tall; phone y 360 and y 496, 120 tall).

b0 SAY: "Put the two together, with a real case. IDF-2's closet shares a wall with a sunny room that faces west. On the first hot afternoon, its switch logs a temperature warning."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «IDF-2's→idf0» | IDF-2's closet | the closet's label "IDF-2" | = |
| «sunny» | a sunny room | the sun appears beyond the left wall | = |
| «west» | faces west | the shared wall warms (amber) | = |
| «hot» | the first hot afternoon | heat waves cross the wall into the closet | = |
| «warning» | a temperature warning | a bell chip pops off the switch (drawn whole) | = |

b1 SAY: "You read two numbers at the switch: thirty-one degrees at the intake, and twenty-five percent humidity. Which one is wrong? Both. Thirty-one is over twenty-seven. Twenty-five is under forty."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-one» | 31 °C | ReadCard 1 "31 °C at the intake" | = |
| «twenty-five» | 25% | ReadCard 2 "25% humidity" | = |
| «Both» | both | both cards turn amber | = |
| «over» | over 27 | card 1's line "over 27 °C" | = |
| «under» | under forty | card 2's line "under 40%" (drawn whole) | = |

b2 SAY: "For the heat: a vent and a small extraction fan, to carry out what the switch and the UPS give off. For next time: a sensor, with an alert at twenty-seven degrees. And for the static: an anti-static wrist strap for anyone who works inside."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «vent» | a vent | a vent opens low in the closet's right wall | = |
| «fan» | an extraction fan | a fan spins high in the wall; the heat waves leave through it | = |
| «switch» | the switch and UPS | their heat waves join the stream | = |
| «sensor» | a sensor | a sensor dot at the intake | = |
| «alert» | an alert at 27 | its tag "alert: 27 °C" | = |
| «strap» | a wrist strap | a hand with a strap and a ground cord in card 2 | = |
| «inside» | anyone inside | card 2 gets ✓ (glow only) | = |

b3 SAY: "And what if the closet goes silent? In Lab thirty-seven, you cut IDF-2's backbone. Its own messages can't get out, but CoreSW reports the dead link to MonitorServer, so you find out from your desk. The MDF gets a water sensor too, under the rack."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «silent» | goes silent | the cards fade; CoreMini draws at right: IDF2SW – CoreSW – MonitorServer | = |
| «thirty-seven» | Lab thirty-seven | tag "Lab 37" | = |
| «cut» | cut the backbone | the IDF2SW – CoreSW link breaks (red ✕) | = |
| «messages» | its messages can't get out | a log chip from IDF2SW stops at the break | = |
| «reports» | CoreSW reports | a chip "Gi0/2 down" rides CoreSW → MonitorServer (0.9 s) | = |
| «desk» | from your desk | a ✓ on MonitorServer | = |
| «water» | a water sensor | a drop glyph with "MDF: water sensor" | = |

Motion: heat in through the wall, then out through the fan; then one log chip.
Phone: ClosetView on top, the cards (then CoreMini) under it.

### 19 · detect — What a fire needs, and who notices first (`fire-triangle`, new; FireTri, RoomKit)
Set from frame 1: FireTri's outline, three empty sides (desktop centre (270, 270), side 260; phone centre (270, 230), side 220); a small flame outline inside.

b0 SAY: "Last topic: fire. A fire needs three things: heat, fuel, and oxygen. Take one of them away, and it goes out. That's the idea behind the systems on this page."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fire» | fire | the flame lights | = |
| «heat» | heat | side 1 "heat" | = |
| «fuel» | fuel | side 2 "fuel" | = |
| «oxygen» | oxygen | side 3 "oxygen" | = |
| «away» | take one away | one side slides off; the flame dies | = |
| «idea» | the idea behind them | the side returns; the triangle glows (glow only) | = |

b1 SAY: "Water takes away the heat. Inert gases, and carbon dioxide, lower the oxygen. And chemical clean agents mainly soak up heat, without any water. We'll come back to those."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Water» | water | a drop points at "heat" | = |
| «Inert» | inert gases | a gas cylinder points at "oxygen" | = |
| «dioxide» | carbon dioxide | "CO₂" joins the cylinder | = |
| «chemical» | chemical agents | a second cylinder points at "heat" | = |
| «back» | we'll come back | both cylinders dim (glow only) | = |

b2 SAY: "But noticing comes first. Smoke detectors are standard. Equipment rooms often add an aspirating detector. It keeps drawing in air through small pipes, and can smell an overheating cable long before there are flames."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «noticing» | noticing first | the triangle shrinks away (fade); RoomKit draws: the MDF's side view with the rack (desktop x 60–900, y 90–420) | x 24–516, y 80–400 |
| «Smoke» | smoke detectors | a round detector on the ceiling | = |
| «aspirating» | an aspirating detector | a box on the wall, "aspirating" | "air sampling" |
| «pipes» | small pipes | thin pipes run along the ceiling with holes; air dots drift in | = |
| «overheating» | an overheating cable | one cable in the rack glows amber, a wisp rises into a pipe | = |
| «flames» | before there are flames | the box rings (drawn whole, sfx tick) | = |

b3 SAY: "By the door, an EPO button: emergency power off. It cuts all the power to the room, so firefighters aren't facing live equipment. And next to it, a handheld extinguisher, but only the right kind."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «EPO» | an EPO button | a covered button by the door, "EPO" | = |
| «emergency» | emergency power off | "emergency power off" types beside it | two lines |
| «cuts» | cuts all power | the whole rack goes dark (by design: neutral) | = |
| «firefighters» | firefighters | a helmet glyph steps in at the door | = |
| «handheld» | an extinguisher | an extinguisher hangs under the button, label blank | = |

b4 SAY: "Extinguishers have classes. A is for paper and wood. B, flammable liquids. C, live electrical equipment. Think C for current. D is for metals, and K for cooking oil. So here you want Class C: carbon dioxide, or a clean agent. Never water, because water conducts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «classes» | classes | five empty class tiles in the band (desktop y 434–512) | y 414–626, two rows |
| «paper» | A: paper and wood | tile A, a paper glyph | = |
| «liquids» | B: liquids | tile B, a can | = |
| «electrical» | C: electrical | tile C, a bolt | = |
| «current» | C for current | tile C's sub "C = current" | = |
| «metals» | D: metals | tile D, a bar | = |
| «cooking» | K: cooking oil | tile K, a pan | = |
| «here» | here: class C | the extinguisher's label becomes "C"; the other tiles dim | = |
| «dioxide» | CO₂ or clean agent | "CO₂ / clean agent" under tile C | = |
| «Never» | never water | a drop with a neutral ✕ | = |

Motion: one object lands per word; the overheating cable is the scene's small story.
Phone: RoomKit above, the class tiles in two rows (A B C / D K).

### 20 · sprinklers — Four kinds of sprinkler (`sprinkler-types`, new; PipeRig `four` / `test`)
Set from frame 1: PipeRig `four`: four empty rigs, each a ceiling pipe with one or two heads over a small rack (desktop 205 wide at x 40 / 265 / 490
/ 715, y 90–430; phone 2 × 2, 238 × 214, from y 76 at a 284 pitch), names blank.

b0 SAY: "The building already has sprinklers. Dana's question is whether ordinary ones are good enough for the MDF. There are four types, and what separates them is what has to happen before water comes out."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «sprinklers» | sprinklers | the four pipes draw | = |
| «enough» | good enough for the MDF? | a TopChip "good enough for the MDF?" | = |
| «four» | four types | the four frames number 1–4 | = |
| «before» | before water comes out | a drop with "?" hovers under each head (drawn whole) | = |

b1 SAY: "Wet pipe. The pipes are always full of water. Each head has a small bulb that breaks in the heat, and that one head opens. Just that head, not the whole ceiling, whatever the movies show."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Wet» | wet pipe | rig 1's name | = |
| «full» | full of water | its pipe fills blue-grey along its length (0.8 s) | = |
| «bulb» | a small bulb | head 1's bulb glows, a flame under it | = |
| «opens» | that head opens | water falls from head 1 only | = |
| «Just» | just that head | head 2 stays shut, ✓ | = |
| «movies» | not as in the movies | the flame is out (glow only) | = |

b2 SAY: "It's the simplest, and the fastest. But if a ladder knocks a head, or a pipe cracks, the water comes straight out onto your rack, with no fire at all."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fastest» | the fastest | rig 1's sub "fast, simple" | = |
| «ladder» | a ladder knocks it | a ladder tips against head 2 | = |
| «cracks» | or a pipe cracks | a crack mark on the pipe | = |
| «straight» | water onto the rack | water pours from head 2 onto the rack; red "soaked" | = |
| «fire» | no fire | tag "no fire" (drawn whole) | = |

b3 SAY: "Dry pipe. Here the pipes hold air under pressure. When a head opens, the air escapes first, and then water flows in. It's made for unheated spaces, where a water-filled pipe would freeze. The price is a short delay."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Dry» | dry pipe | rig 2's name | = |
| «air» | air under pressure | air dots fill its pipe | = |
| «opens» | a head opens | its head opens over a flame | = |
| «escapes» | the air escapes | the dots stream out (0.6 s) | = |
| «flows» | water flows in | water follows along the pipe and falls | = |
| «freeze» | would freeze | a snowflake beside the rig | = |
| «delay» | a short delay | sub "for freezing spaces" (drawn whole) | = |

b4 SAY: "And here's the trap. Dry pipe doesn't protect your rack from an accident. Knock that head, and the air escapes, and the water still comes. It guards against freezing, not against mistakes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «trap» | the trap | rig 2 resets, dry | = |
| «Knock» | knock that head | the ladder tips against its head | = |
| «escapes» | the air escapes | the dots stream out | = |
| «still» | water still comes | water reaches the head and falls on the rack; red "soaked" | = |
| «mistakes» | not against mistakes | the snowflake ✓, the ladder ✕ (drawn whole) | = |

b5 SAY: "Pre-action fixes exactly that. The pipes stay dry until a detector raises an alarm. Only then does water fill the pipes. And even then, it comes out only where a head has opened."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Pre-action» | pre-action | rig 3's name | = |
| «dry» | the pipes stay dry | its pipe stays empty behind a closed valve | = |
| «detector» | a detector | a detector on its ceiling rings, "1" | = |
| «fill» | water fills the pipes | the valve opens; the pipe fills (0.8 s) | = |
| «even» | even then | the full pipe holds; no drops | = |
| «opened» | where a head opened | the head opens over a flame, "2", and water falls (drawn whole) | = |

b6 SAY: "So it needs two triggers. Test it. A false alarm by itself: the pipes fill, but every head is shut, so nothing comes out. A knocked head by itself: no alarm, so there's no water behind it. A real fire does both, and the water comes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | two triggers | `four` fades; PipeRig `test` draws: three pre-action rigs (desktop x 50–310 / 350–610 / 650–910) | three rows, 160 tall |
| «false» | a false alarm alone | rig 1's detector rings, tag "alarm only" | = |
| «fill» | the pipes fill | its pipe fills | = |
| «nothing» | nothing comes out | "no water out ✓" | = |
| «knocked» | a knocked head alone | rig 2's ladder tips, tag "knocked head only" | = |
| «behind» | no water behind it | its pipe is empty; "no water out ✓" | = |
| «real» | a real fire | rig 3's flame, detector and head | = |
| «both» | does both | both badges "1" and "2" light | = |
| «comes#2→comes6k2» | the water comes | water falls (0.4 s, drawn at once) | = |

b7 SAY: "The last type is deluge. Every head is open all the time, so when the system triggers, water sprays from all of them at once. That's for high-hazard industrial areas. In a network room, it would soak everything."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «deluge» | deluge | `test` fades, `four` returns; rig 4's name | = |
| «open» | every head open | its heads are drawn open | = |
| «sprays» | sprays at once | water falls from both heads together | = |
| «industrial» | industrial areas | a factory glyph, "industrial" | = |
| «soak» | soak everything | the rack under it "soaked" (amber: a what-if) (drawn whole) | = |

b8 SAY: "So Dana's answer. Wet pipe is fine for most of the building. For the MDF, one bump shouldn't be able to drown the core switch. That points to pre-action."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Wet» | wet pipe | rig 1 glows, tag "the building" | = |
| «MDF» | for the MDF | rig 3 lights, tag "the MDF" | = |
| «bump» | one bump | the ladder leans on rig 3's head; nothing falls | = |
| «core» | the core switch | the rack under rig 3 reads "CoreSW" ✓ | = |
| «points» | points to pre-action | rig 3 glows; the TopChip becomes "✓ MDF: pre-action" (drawn whole) | = |

Motion: water (or air) moving in one rig at a time; the ladder is the running "accident".
Phone: 2 × 2 rigs with names under each; `test` as three rows with the tag on the right of each rig.

### 21 · agents — No water at all (`clean-agents`, new; GasRoom, RoomPlan × 2, LabStrip)
Set from frame 1: GasRoom (desktop x 60–560, y 90–430; phone x 24–516, y 80–360): the MDF drawn as a closed room with its rack, two gas cylinders by
the wall and a ceiling nozzle; the right side empty.

b0 SAY: "What if you want no water at all? Then it's a clean-agent system. It floods the room with a gas that puts the fire out, and leaves no water and no residue, so the equipment can often run again once the room is cleared."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «clean-agent» | a clean-agent system | the cylinders light, "clean agent" | = |
| «floods» | floods the room | gas haze spreads from the nozzle (1.2 s) | = |
| «puts» | puts the fire out | a small flame in the rack dies | = |
| «residue» | no water, no residue | tags "no water", "no residue" at right | under the room |
| «run» | often runs again | the haze clears; the rack's lights return | = |

b1 SAY: "There are two families. Chemical agents: FM-200, and FK-5-1-12, sold for years as Novec twelve thirty. And inert gas: blends of nitrogen and argon that lower the oxygen, enough to stop a fire while people can still get out."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «families» | two families | two cards at right, empty | stacked |
| «Chemical» | chemical | card 1 "Chemical" | = |
| «FM-200» | FM-200 | line "FM-200" | = |
| «FK-5-1-12» | FK-5-1-12 | line "FK-5-1-12 (Novec 1230)" | = |
| «inert» | inert gas | card 2 "Inert gas" | = |
| «nitrogen» | nitrogen and argon | line "nitrogen + argon" | = |
| «lower» | lower the oxygen | an "O₂" bar beside the room dips, but not to zero | = |
| «people» | people can get out | a person glyph walks out of the door | = |

b2 SAY: "Two conditions come with it. The room has to be sealed, or the gas leaks away and the fire can come back. And an alarm sounds before the release, so people have time to leave."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «conditions» | two conditions | the family cards fold to their titles; two numbered slots | = |
| «sealed» | sealed | the room's outline closes with a solid line; slot 1 "sealed room" | = |
| «leaks» | or the gas leaks | a what-if gap in the wall lets haze out (amber) | = |
| «alarm» | an alarm first | a bell rings; slot 2 "alarm, then gas" | = |
| «release» | before the release | a countdown ring runs by the nozzle (1.2 s) while a person glyph walks out | = |

b3 SAY: "Two gases show up as wrong answers. Halon damages the ozone layer, so it's no longer made, and old systems are being replaced. And carbon dioxide: a handheld extinguisher is fine, but flooding a room with it is dangerous to people, so that's kept for unoccupied spaces."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «wrong» | two wrong answers | the slots and folded cards fade; two new empty cards | = |
| «Halon» | halon | card "Halon" with a neutral ✕ | = |
| «ozone» | the ozone layer | line "damages the ozone layer" | = |
| «replaced» | being replaced | line "being replaced" | = |
| «dioxide» | carbon dioxide | card "CO₂ flooding" | = |
| «handheld» | handheld is fine | line "handheld: fine ✓" | = |
| «dangerous» | flooding is dangerous | line "flooding: harms people"; neutral ✕ | = |
| «unoccupied» | unoccupied spaces | line "unoccupied spaces only" (drawn whole) | = |

b4 SAY: "So, headquarters. The MDF gets a pre-action zone, an aspirating detector, a Class C extinguisher at the door, and an EPO button. IDF-2 is small, so it keeps the building's wet pipe, gets a smoke detector, and keeps stored boxes away from the cabinet. Boxes are fuel."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | headquarters | GasRoom and cards fade; two RoomPlans "MDF" and "IDF-2" (desktop x 40–500 and 540–920) | stacked, y 80–346 and y 376–596 |
| «pre-action» | pre-action zone | the MDF's pipe and head with badges 1 and 2 | = |
| «aspirating» | aspirating detector | its sampling pipes | = |
| «Class» | Class C extinguisher | the "C" extinguisher at the door | = |
| «EPO» | EPO button | the EPO button | = |
| «wet» | IDF-2: wet pipe | IDF-2's pipe, full | = |
| «smoke» | a smoke detector | its ceiling detector | = |
| «boxes» | boxes away | two boxes slide away from the cabinet | = |
| «fuel» | boxes are fuel | tag "fuel" on the boxes (drawn whole) | = |

b5 SAY: "A clean-agent system would be a good answer for the MDF too. In Lab thirty-seven, you'll write this plan yourself, and explain why you chose what you chose."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «clean-agent» | a clean-agent system | a dashed cylinder beside the MDF, "or clean agent" | = |
| «good» | a good answer too | ✓ on it | = |
| «thirty-seven» | Lab thirty-seven | LabStrip "Lab 37 · fire plan for both closets" | y 606, h 44 |
| «explain» | explain why | the strip glows (glow only) | = |

b6 SAY: "On the exam: pre-action needs two triggers, a detector's alarm and an open head. Dry pipe is for places that freeze. Clean agents use no water. And for live electrical equipment, Class C."
- PIN (exam, narrated; `page: 'fire'`).

Motion: gas spreading and clearing; then one item per word in the two rooms.
Phone: the room on top, cards under it; the two RoomPlans stacked.

### 22 · lookalikes — The look-alikes (`power-lookalikes`, new; PairPics)
Set from frame 1: six dashed pair cards (desktop 2 × 3, 420 × 128 from (50, 100), pitch 440 × 138; phone three at a time, 492 × 176 from y 86 at a 186 pitch, two
pages), heading "Look-alikes".

b0 SAY: "Now the look-alikes, in pairs. UPS and PDU: one keeps the power on, the other shares it out. VA and watts: apparent power, and real power. Size by the watts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «UPS» | UPS | card 1 left: the battery box | = |
| «PDU» | PDU | card 1 right: the outlet strip | = |
| «keeps» | keeps it on / shares it | card 1's sub "keeps it on · shares it out" | = |
| «VA» | VA | card 2 left: the hatched-end bar | = |
| «watts» | watts | card 2 right: the solid part | = |
| «Size» | size by watts | card 2's sub "size by watts" (drawn whole) | = |

b1 SAY: "Line-interactive and online: one switches to battery when it has to, the other always runs from its inverter. Dry pipe and pre-action: one is for freezing, the other for accidents."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Line-interactive» | line-interactive | card 3 left: the switch arm | = |
| «online» | online | card 3 right: the unbroken path | = |
| «switches» | switches vs always | card 3's sub "small gap · no gap" | = |
| «always» | always the inverter | card 3's right half flows without a break | = |
| «Dry» | dry pipe | card 4 left: a snowflake on a pipe (phone: page 2 turns here) | = |
| «pre-action» | pre-action | card 4 right: badges 1 and 2 | = |
| «freezing» | freezing vs accidents | card 4's sub "freezing · accidents" | = |

b2 SAY: "Two circuits sharing a load, and A and B feeds: ask whether one circuit could carry everything alone. And humidity: too low means static, and too high means condensation."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «sharing» | sharing a load | card 5 left: two half-full gauges | = |
| «feeds» | A and B feeds | card 5 right: two lanes into one server | = |
| «alone» | alone? | card 5's sub "can one carry it all?" | = |
| «low» | too low | card 6 left: the spark | = |
| «static» | static | card 6's sub "ESD · condensation" types its first half | = |
| «high» | too high | card 6 right: the drops, and the sub's second half (drawn whole) | = |

Motion: one half-card per word.
Phone: three cards per page; the page turns at «Dry».

### 23 · final — Walk the room (`walk-room`, new; WalkTiles, FacForm)
Set from frame 1: WalkTiles: eight empty tiles (desktop 4 × 2, 205 × 160 from (40, 90), pitch 225 × 180; phone 2 × 4, 238 × 130 from y 72, pitch 254
× 140), numbered 1–8.

b0 SAY: "Exam questions often describe a room, and ask what to fix. So walk it in the same order every time. Location: is every jack within ninety meters of cable? Rack: enough U, with room to grow? Airflow: in on the cold side?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «room» | a room | the eight frames glow | = |
| «order» | the same order | the numbers 1–8 light in turn (0.8 s) | = |
| «Location» | location | tile 1, a floor plan glyph | = |
| «ninety» | 90 m | its line "≤ 90 m of cable" | = |
| «Rack» | rack | tile 2, a rack | = |
| «grow» | room to grow | its line "U + growth" | = |
| «Airflow» | airflow | tile 3, arrows | = |
| «cold» | the cold side | its line "in: cold side" (drawn whole) | = |

b1 SAY: "Cabling: does it end on patch panels? Locks: on the room, and on the cabinet? Power: a UPS, and amps within eighty percent? Environment: eighteen to twenty-seven degrees, and the humidity in the middle? And fire: pre-action, or a clean agent?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Cabling» | cabling | tile 4, a patch panel, "patch panels" | = |
| «Locks» | locks | tile 5, a padlock | = |
| «cabinet» | room and cabinet | its line "room + cabinet" | = |
| «Power» | power | tile 6, the UPS | = |
| «eighty» | within 80% | its line "UPS · ≤ 80%" | = |
| «Environment» | environment | tile 7, a thermometer | = |
| «degrees» | 18–27 °C | its line "18–27 °C · 40–60%" | = |
| «fire» | fire | tile 8, a flame | = |
| «clean» | pre-action or clean agent | its line "pre-action / gas" (drawn whole) | = |

b2 SAY: "And here's facilities' form, answered. Fifteen U, in a twenty-four U cabinet. Seven point seven five amps, on a circuit that allows twelve. About thirty-two hundred BTUs per hour."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «form» | the form | the tiles fade (0.4 s); FacForm with four blank rows | = |
| «Fifteen» | fifteen U | value 1 "15U → 24U cabinet" ✓ | = |
| «Seven» | 7.75 A | value 2 "7.75 A of 12 A" ✓ | = |
| «allows» | allows twelve | value 2 glows | = |
| «thirty-two» | about 3,200 | value 3 "≈ 3,200 BTU/h" ✓ | = |

b3 SAY: "And if the power blinks? The battery takes over, and nobody notices. That's what a planned room feels like."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «blinks» | if it blinks | row 4 glows; a small wall lamp beside it goes dark for 1 s | = |
| «battery» | the battery takes over | a battery glyph lights | = |
| «nobody» | nobody notices | value 4 "keeps running" ✓ (sfx chime) | = |
| «planned» | a planned room | the form's frame glows (glow only) | = |

Motion: one tile, then one line per cue.
Phone: 2 × 4 tiles (lines ≤ 20 characters), then the form full screen.

### 24 · next — The map, complete (`part-map` closing)
visual: as `map`, current 1, doneCues ['d1', 'd2', 'd3', 'd4', 'd5'], brightenCues { last0: 0 }, chapterPill { text: 'Both classes ✓', cue: 'ch', at:
[690, 420], pAt: [270, 596] }, tags [{ text: 'quiz → domain 2 done', cue: 'quiz1', at: [690, 456], pAt: [270, 632] }] (2.3 Part 2's positions;
CHECK with five items in the phone card).

b0 SAY: "Here's the map, complete. Last class: closets, racks, and air. Today: the UPS, then PDUs and amps, temperature and humidity, fire, and planning a whole closet. That's both classes of chapter two point four."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «map→here» | the map, complete | the cards | = |
| «Last→last0» | last class | Part 1's card brightens | = |
| «UPS→d1» | the UPS | item 1 ticks | = |
| «PDUs→d2» | PDUs and amps | item 2 ticks | = |
| «temperature→d3» | temperature and humidity | item 3 ticks | = |
| «fire→d4» | fire | item 4 ticks | = |
| «planning→d5» | planning a closet | item 5 ticks | = |
| «classes→ch» | both classes | the "Both classes ✓" pill (sfx chime) | = |

b1 SAY: "And it closes something bigger. Routing, switching, wireless, and now the rooms they live in: that's all of domain two, Network Implementation. The quiz finishes it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «bigger» | something bigger | both cards glow | = |
| «Routing→routing1» | routing, switching, wireless | the pill's text continues "2.1 ✓ 2.2 ✓ 2.3 ✓" one per word (tags, 0.4 s each) | one line, y 632 |
| «rooms» | the rooms they live in | "2.4 ✓" joins them | = |
| «domain» | domain two | the four ticks glow together | = |
| «quiz→quiz1» | the quiz finishes it | the tag "quiz → domain 2 done" (drawn whole) | replaces the ticks |

Motion: one tick per cue. Phone: Part 2's card open; the pill at y 596, one tag line at y 632.

### 25 · homework — Homework (`class-plan` homework)
rowCues ['p', 'l36', 'l37', 'quiz', 'next']; previewRows: true; pagesDesc [['Evening 1: p7, 8', 'p'], ['Evening 2: p9, 10', 'nine2'], ['Evening 3: p11',
'eleven3']]; lineCues { l36: { desc: 'd36', opens: 'o36' }, l37: { desc: 'd37', opens: 'o37' }, next: { desc: 'network4' } }; labDesc { 'ch2-4-power-and-air':
'Evening 1 · rack, amps, blink', 'ch2-4-healthy-closets': 'Evening 2 · logs, climate, fire' }; rowDesc { l36: { d: 'Evening 1 · saves
brightwater-2-4-power.pkt' }, l37: { d: 'Evening 2 · saves brightwater-2-4-healthy.pkt' }, quiz: { d: 'Evening 3 · on the chapter\'s last page', p: ['Evening 3 ·
last page of the chapter', '80% finishes chapter and domain'] }, next: { d: 'Organizational Processes and Procedures · domain 3', p:
'Processes and procedures · domain 3' } }; phoneLabExtra { l36: ['saves brightwater-2-4-power.pkt', 'power1'], l37: ['saves
brightwater-2-4-healthy.pkt', 'healthy4'] }; sub { d: 'Before the next chapter · about 2½ hours, 3 evenings', p: 'About 2½ hours · 3 evenings' }, subCue
'evenings0'; footNote { d: 'Keep brightwater-2-4-healthy.pkt: chapter 3.1\'s Lab 38 opens it', p: ['Keep …2-4-healthy.pkt: Lab 38 opens it'], cue: 'keep',
glowCue: 'opens4' }; rowPulse { calculator0: 'p', save1: 'l36', time1: 'l36', airflow1: 'l36', logs2: 'l37', password2: 'l37', eleven3: 'p', eighty3:
'quiz', domain3: 'quiz', someone4: 'next', there4: 'next' }. Phone rows as 2.3 Part 2 as built (80 each, lab rows 101, y 118–560; footNote y 592).
Evenings (reading minutes = the page's words ÷ 6,098 × 85, checks.py): evening 1 = pages 7 + 8 (≈ 21 min) + Lab 36 (45) ≈ 66 min; evening 2 = pages 9 + 10 (≈
14) + Lab 37 (45) ≈ 59; evening 3 = page 11 (≈ 8) + the quiz (≈ 20) ≈ 28; total ≈ 153 min = "about two and a half hours".

b0 SAY: "That's today's class. Your homework is about two and a half hours, so spread it over three evenings. Evening one: read pages seven and eight, on the UPS and power. Try the power-load calculator on page eight, because you'll need it in the lab."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows' frame (all at 35%) | = |
| «homework→homework0» | the homework | the header pulses | = |
| «hours→hours0» | two and a half hours | the header's hours glow | = |
| «evenings→evenings0» | three evenings | the sub "about 2½ hours, 3 evenings" | = |
| «seven→p» | pages seven and eight | the pages row lights, "Evening 1: p7, 8" | = |
| «calculator→calculator0» | the calculator | the pages row pulses | = |
| «need→need0» | you'll need it | Lab 36's preview row glows (glow only) | = |

b1 SAY: "Then Lab thirty-six, Power, Air, and the Rack, about forty-five minutes. It opens the closets file from Lab thirty-five, and saves brightwater two dash four dash power. Save the switches' configurations before you reload CoreSW, and time how long the clinic takes to come back. The last step uses last class's airflow rule, from page four."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-six→l36» | Lab thirty-six | the Lab 36 row | = |
| «forty-five→d36» | about 45 minutes | "~45 min · Evening 1 · saves brightwater-2-4-power.pkt" | "~45 min · Evening 1 · rack, amps, blink" |
| «opens→o36» | opens the closets file | "opens brightwater-2-4-closets.pkt" | = |
| «power#2→power1» | saves …power | the row glows | third line "saves brightwater-2-4-power.pkt" |
| «Save→save1» | save first | the row pulses | = |
| «time→time1» | time it | the row pulses | = |
| «back→back1» | come back | the row pulses | = |
| «airflow→airflow1» | the airflow rule | the row pulses | = |

b2 SAY: "Evening two: pages nine and ten, on climate and fire. Then Lab thirty-seven, Keeping the Closets Healthy, about forty-five minutes, in Lab thirty-six's file. You'll send logs to MonitorServer, write the alert plan and the fire plan, and put a password on IDF-2's console, behind its locked cabinet."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «nine→nine2» | pages nine and ten | "· Evening 2: p9, 10" types | = |
| «thirty-seven→l37» | Lab thirty-seven | the Lab 37 row | = |
| «forty-five→d37» | about 45 minutes | "~45 min · Evening 2 · saves brightwater-2-4-healthy.pkt" | "~45 min · Evening 2 · logs, climate, fire" |
| «file→o37» | Lab 36's file | "opens brightwater-2-4-power.pkt" | = |
| «logs→logs2» | logs | the row pulses | = |
| «plan→plan2» | the two plans | the row pulses | = |
| «password→password2» | a console password | the row pulses | = |
| «cabinet→cabinet2» | behind a locked cabinet | the row glows (glow only) | = |

b3 SAY: "Evening three: page eleven, which plans a whole closet, then the chapter quiz. Score eighty percent, and chapter two point four is done, and domain two with it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eleven→eleven3» | page eleven | "· Evening 3: p11" types | = |
| «quiz→quiz» | the chapter quiz | the quiz row lights | = |
| «eighty→eighty3» | eighty percent | "80% finishes…" pulses | = |
| «domain→domain3» | domain two with it | the quiz row pulses (glow only) | = |

b4 SAY: "Keep the file Lab thirty-seven saves, brightwater two dash four dash healthy, because the next chapter's first lab opens it. Next class starts domain three, Network Operations, with chapter three point one: documenting a network so well that someone else could run it at two in the morning. I'll see you there."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Keep→keep» | keep the file | the footNote types | = |
| «healthy→healthy4» | brightwater 2-4 healthy | the footNote's file name glows | Lab 37's third line "saves brightwater-2-4-healthy.pkt" types |
| «opens→opens4» | Lab 38 opens it | the footNote glows | = |
| «Next#2→next» | next class | the "Next class: chapter 3.1" row | = |
| «Network→network4» | domain three | its description types | = |
| «documenting→doc4» | documenting | the row pulses | = |
| «someone→someone4» | someone else could run it | the row pulses | = |
| «morning→morning4» | two in the morning | the row pulses | = |
| «there→there4» | see you there | the row glows (glow only) | = |

Motion: one row and its lines at a time.
Phone: rows 80 tall; each lab row = label + three lines (longest "~45 min · Evening 2 · logs, climate, fire" = 41 characters: CHECK, else "logs, air, fire").

## Class plan rows
Learning path (the shared decision; Part 1's file holds the one PATHS block): video 1 → pages 1–6 → Lab 35 → **video 2** → pages 7–11 → Lab 36 → Lab 37 → quiz.

| Row | Lab | Time | Opens (made by) | Saves | Opened later by |
|---|---|---|---|---|---|
| Part 1 homework | Lab 35 "Two Closets and a Backbone" | 50 min | brightwater-2-3-secure.pkt (Lab 34) | brightwater-2-4-closets.pkt | Lab 36 |
| Part 2 homework | **Lab 36 "Power, Air, and the Rack"** | 45 min | brightwater-2-4-closets.pkt (Lab 35) | brightwater-2-4-power.pkt | Lab 37 |
| Part 2 homework | **Lab 37 "Keeping the Closets Healthy"** | 45 min | brightwater-2-4-power.pkt (Lab 36) | brightwater-2-4-healthy.pkt | **Lab 38** (chapter 3.1) |

- **Intro (plan):** eight rows; 1–3 tick on their words; today = row 4; Labs 36–37 show purpose + "opens"; the quiz row "80% finishes the chapter".
- **Homework:** evening 1 = pages 7 + 8, Lab 36 (≈ 66 min); evening 2 = pages 9 + 10, Lab 37 (≈ 59); evening 3 = page 11 + quiz (≈ 28); total ≈ 153 min = "about two and a half hours".
  Page order and lab order agree, so nothing is read out of order. Next class: chapter 3.1, the start of domain 3.
- **Lab pointers inside class** (short; the labs explain their own output): Lab 36 at open b4 (reload and time it), blink b5 (`show power inline`), pdu b5 (choose a PDU); Lab 37 at temp b4 (the
  thresholds), closet b3 (the cut backbone seen from the core), agents b5 (the fire plan).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** types b6 → b7: "Is that gap long enough to restart CoreSW?" `predict: { id: 'g1-gap', q: 'A standby or line-interactive UPS leaves a gap of a few milliseconds. Does that
  restart a switch?', options: ['Yes: any gap restarts it', 'Usually not: its power supply rides through', 'Only if the battery is old'], answer: 1, reveal: 'Most power supplies hold enough charge
  for a few milliseconds. A whole second is another matter.' }`
- **G2** blink b1 → b2: "Would the same model work here?" `predict: { id: 'g2-va', q: 'The MDF draws 930 W. Would a UPS rated 1,000 VA / 900 W carry it?', options: ['Yes: 930 is under 1,000', 'No: its
  real limit is 900 W', 'Yes, but only for a few minutes'], answer: 1, reveal: 'Size by watts: 930 W is over 900 W. With headroom the MDF needs about 1,163 W.' }`
- **G3** amps b5 → b6: "How many amps is that, and does it fit?" `predict: { id: 'g3-amps', q: '930 W on a 120 V, 15 A circuit: how many amps, and does it fit?', options: ['7.75 A: fits under 12 A',
  '7.75 A: fits, but only under 15 A', '12 A: right at the limit'], answer: 0, reveal: '930 ÷ 120 = 7.75 A. The number to compare with is 80% of 15 A: 12 A.' }`
- No fourth guess: temp b0's and closet b1's questions are rhetorical and answered in the next sentence of the same beat.
- **Mix-ups named first:** open b5 (a power strip), problems b5 (sag / brownout), size b0 (capacity / runtime), size b4 (VA read as watts), pdu b1 (PDU twice; UPS / PDU), amps b7 (under the breaker's
  number), feeds b1 (both cords in one PDU), feeds b3 (splitting ≠ redundancy), temp b0 (the thermostat), humidity b0 (drier is better), sprinklers b1 (the movies) and b4 (dry pipe).
- **What to memorize, with an aid:** online = transfer time none (types b5); the 80% (amps b4: "and you can work out the rest"); × 3.4 (heat b1); 18–27 °C (temp b2); C for current
  (detect b4); two triggers (sprinklers b6). **What can wait:** runtime isn't calculated (runtime b2); the dew-point guidance (humidity b3).
- **Analogy (amps b1–b2):** watts = boxes, volts = boxes per cart, amps = carts, the hallway = the wire, the door = the breaker. Its "where it breaks" is folded into the mapping ("In a real wire, that
  crowding is heat"), so it adds the reason for the breaker instead of a puzzle; volts b2 reuses it ("bigger carts, the same boxes").

## Ready check (end screen, `readyCheck`; none copied from the quiz, the page checks or the labs' checkpoints; answers C, A, D, B, C)
1. "A closet gets short dips in voltage several times a day, and the battery keeps being used. Which UPS design corrects the dips WITHOUT the battery, at the lowest cost?" A: a metered PDU · B: standby ·
   **C: line-interactive** · D: online. (rewatch: types)
2. "A rack draws 1,320 W at 120 V. Which circuit is the smallest that can carry it all day?" **A: 15 A** (11 A, under 12) · B: 20 A · C: 30 A · D: none at 120 V. (rewatch: amps)
3. "A server's two power supplies go to PDU A and PDU B, but both PDUs are plugged into one circuit. What still takes the server down?" A: one failed power supply · B: PDU A failing · C: PDU B
   failing · **D: that circuit's breaker tripping**. (rewatch: feeds)
4. "Someone bumps a sprinkler head in a room with a pre-action system. There's no fire. What happens?" A: water pours out · **B: no water: no detector has raised an alarm** · C: every head opens · D: gas
   fills the room. (rewatch: sprinklers)
5. "The thermostat by the door reads 22 °C, but a switch keeps logging heat warnings. What do you check first?" A: the humidity · B: the UPS's runtime · **C: the temperature at the switch's
   intake** · D: the sprinkler type. (rewatch: temp)
(Checked: 1,320 ÷ 120 = 11 A ≤ 12 A.)

## Lessons applied (docs/video-review-panel.md through "Chapter 2.3")
| Finding | How this plan handles it |
|---|---|
| **2.3: text cued on a beat's last words never finishes** | The checker lists every cue with fewer than 4 words after it; each is a drawn-whole item or a glow, marked in its row (0 unmarked) |
| **2.3: "three ways" said, two shown** | Every count is drawn: four questions (4 rows), three devices off (3 tags), three UPS kinds (3 tabs), five problems (5 zones), four grades (4 cards), three uses of a UPS (3 far banks), three things for fire (3 sides), four sprinklers (4 rigs), two triggers (badges 1 and 2), two families, two conditions, eight stops (8 tiles) |
| **2.3 / SME: overstatements** | "Usually not", "most power supplies", "Most, not all, so read the label", "mainly soak up heat", "can often run again", "roughly", "ideally behind a different UPS", "That's the idea behind the systems on this page", "wet pipe is fine for most of the building"; the breaker trips "under heavy load" |
| **2.3: say the WHY the exam tests** | Why 80% (heat over hours, amps b2–b3), why higher voltage helps (amps b1–b2, volts b2–b3), why splitting fails (feeds b3), why the intake (temp b0–b1), why dry air is bad (humidity b1), why pre-action for the MDF (sprinklers b4–b6), why never water (detect b4) |
| **2.3: an analogy's break point must help** | See "Analogy" above |
| **2.3: scenes that are only typed text** | pdu's grades, the look-alikes and the final walk are pictures (PduCard, PairPics, WalkTiles) with one short line each |
| **2.3: numbers worth memorizing vs not** | Said each way (Predicts) |
| **2.3: loops hung the browser** | B6 |
| **2.3: a simplification must be said when drawn** | VoltTrace is "its voltage", the OutageBar and the gap ruler carry "not to scale"; 520 W is called a planning figure (blink b5) |
| **2.2: a count shown and spoken in one system** | "about thirty-two hundred" ↔ "≈ 3,200"; "about eleven and a half" ↔ "≈ 11.5 A"; percentages always "of 12 A" / "of 16 A" on screen |
| **2.2: a late consequence named but not drawn** | Each consequence has its own event: the soaked rack, the second breaker tripping, the reservoir emptying |
| **2.1 / 1.7: stale state between examples** | The reset table ("For the build" 4); rack tags (B5) |
| **2.1: story clashes with the labs** | The numbers table; P2-1 … P2-6 |
| **1.8: order of operations** | UPS switches BEFORE devices notice; pre-action: detector → fill → head; clean agent: alarm → release; Lab 36: save BEFORE the reload |
| **1.5: red for success / symbols with two meanings** | B1; ✕ is always neutral except named faults; "line" is never used for the form's rows (line-interactive), "boxes" only in the hallway |
| **1.4: long homework not split; a title reusing a lab's name** | Three evenings in page and lab order; "Power, Climate, and Fire" |
| **1.4: a story chip inviting the wrong answer** | DockChips only in their own scenes; none in types, size, pdu, volts, feeds or the climate and fire scenes |
| **1.3: lab detail in class** | No CLI except the name `show power inline`; Packet Tracer's PoE and Wi-Fi quirks (Lab 36 step 4) stay in the lab |
| **1.3: no half-time point, no praise** | volts b0 (49%); each predict's answer praises a method |

## Motion plan check (counted, not estimated)
scratchpad l24/p2-pc.mjs (2.3 Part 2's checker + a tail-cue and beat-length check), run with the app's own `normWord`, `phraseChunks` and `keepNumbersTogether`: every cue word found at its stated
occurrence; 0 duplicate keys in a scene; **0 unmarked cues within 4 words of a beat's end; 0 beats over 65 words** (longest 57); longest run with no new event **≤ 12 spoken words in every
scene** (≈ 4.7 s); 0 phone subtitle blocks over 38 characters (longest phone phrase 73 characters).

| scene | words | beats | longest run | scene | words | beats | longest run |
|---|---|---|---|---|---|---|---|
| open | 235 | 8 | 10 | feeds | 232 | 6 | 10 |
| title | 8 | 1 | 6 | heat | 166 | 4 | 12 |
| map | 57 | 2 | 8 | temp | 189 | 6 | 11 |
| plan | 137 | 4 | 12 | humidity | 172 | 5 | 12 |
| rack | 135 | 4 | 8 | closet | 150 | 4 | 12 |
| problems | 197 | 6 | 12 | detect | 174 | 5 | 12 |
| types | 365 | 10 | 11 | sprinklers | 317 | 9 | 12 |
| size | 287 | 8 | 12 | agents | 273 | 7 | 12 |
| runtime | 177 | 5 | 10 | lookalikes | 89 | 3 | 9 |
| blink | 205 | 6 | 11 | final | 131 | 4 | 12 |
| pdu | 217 | 6 | 11 | next | 60 | 2 | 10 |
| amps | 331 | 9 | 12 | homework | 228 | 5 | 14 |
| volts | 230 | 6 | 11 | **total** | **4,762** | **135** |  |

One main mover per beat; every transition dissolves; no camera moves; no match cuts; no teacher marks. blink b4 reuses MdfMap at the open's exact coordinates, so the payoff reads as the same room.

## Pronunciation watch-list (this part's words; phonemize each in its sentence)
- **Acronyms:** UPS → "U P S" (must not read "ups"); **PDU / PDUs** → "P D U" (existing 1.1 reading; check the plural), **PSUs** → "P S U's"; **VA** → "V A" ("V eh": size b1–b3, blink b1–b3, amps b8, lookalikes b0;
  the letter A at a phrase end); **AC / DC** → "A C" / "D C" (types b0, b1, b4: "AC becomes DC"); **BTU / BTUs** → "B T U" / "B T U's"; **PoE** (existing); **EPO** → "E P O"; **ESD** → "E S D"; **ASHRAE** → "ASH-ray"; **SNMP**
  (existing); **MDF / MDF's**, **IDF-2 / IDF-2's** (Part 1's fixes; "I D F two's"); **U.S.** (reads "U S", not "us").
- **The A feed / the B feed** (feeds b2, "A and B feeds" b4, lookalikes b2): the letter A as a name → SPOKEN "the eh feed", "eh and B feeds"; also "A is for paper and wood" (detect b4) → "eh"; "Class C", "C for current", "D is for metals", "K for cooking oil".
- **Units and U:** "how many U", "one U each", "twelve U cabinet", "twenty-four U" (the letter "you"; check "U today" and "U, in"); "amps" / "amp circuit"; "volt-amperes"; "seven point seven five amps"; "three point four one"; "zero point eight", "zero point nine";
  "thirteen fifty" after "thirteen hundred fifty"; "nine hundred thirty".
- **Agents:** **FM-200** → "F M two hundred"; **FK-5-1-12** → "F K five one twelve"; **Novec twelve thirty** ("NO-vek"); **halon** ("HAY-lon"); "inert", "nitrogen", "argon".
- **Words:** "uninterruptible", "aspirating", "deluge", "double conversion", "line-interactive", "auto-ranging", "pre-action", "clean-agent" (hyphens as short joins), "brownout", "dew point", "anti-static", "electrostatic", "unoccupied", "live equipment" (the
  adjective, "lyve"), "live electrical equipment" (detect b3–b4, pin agents b6).
- **Names:** CoreSW, WLC1, AuthServer, StaffLaptop, Floor2PC ("floor two P C"), MonitorServer; "brightwater two dash four dash power / healthy" (Part 1's form).

## Component changes (shared code)
- **teach.js: none.** Every class-plan and part-map option used already exists. `tags` in next b1 needs five small tags in sequence: check the shipped `tags` list draws them one per cue.
- **np-1-2 Glyph:** four additive kinds (`ups24`, `pdu24`, `thermo24`, `fire24`); no existing kind changes.

## Requests to Part 1 (answered by its DRAFT v1; one still open)
- **Adopted:** RackElevation `labels: 0` and `hatch` at u 17 / 18 with 24 rows; RackSide's `y0, y1` override, free zone texts, a top-slot switch with its ports right, `children`; the map's
  recap chips; `LAB_DESC_2_4` and 2.3 Part 2's intro heights; cold left / hot right, straight and wavy chevrons, U1 at the bottom.
- **Still open, R3 (for the lead):** Part 1's sizing b6 says "In Lab thirty-six, you'll run the same five steps for the MDF… I won't spoil the total", and this part's rack scene then works that
  total in class (the brief's shared decision: each of the three numbers worked in full). rack b0 bridges it ("I kept the MDF's total for later. Now we need it"). Cleaner: Part 1 ends
  "…we'll do it together next class, and you'll check it in Lab thirty-six."
- **Two forms, two rooms:** Part 1's thread is its order sheet for floor 2; this part's is the facilities form for the MDF. Neither appears in the other part.
- **Promises Part 1 makes that this part keeps:** "the battery backup you'll meet next class" → problems b0; "a power cut that lasts one second" (its homework) → open b0; the console password
  (its locks b6) → plan b2, homework b2.

## For the build (checks the plan can't settle)
1. **Lessons file:** ch-2-4b-lesson.js imports `CHAPTER_2_4_MAP` and `LAB_DESC_2_4` from ch-2-4-lesson.js; generated from this plan (SAY word for word, cues from the tables, G1–G3, three pins); lessons.js entry and
   PATHS are Part 1's job.
2. **Build order:** np-2-4.js (Part 1) frozen first; then MdfMap, PowerPath, AmpGauge / RatingBar and PipeRig, each linted alone in every state; then the scenes.
3. **Packet Tracer check** (Lab 36 step 4): which devices go dark on a CoreSW reload varies with the learner's power adapters; the video shows the real closet and says nothing about Packet Tracer's look.
4. **Reset table:** open b2 «StaffLaptop» fades the PoE tag; b3 «back» the b2 tags; b5 «first» the OutageBar; b6 «facilities» the map. problems b3 «low» clears b2's effects; b5 «mix» dims zones 1, 4, 5. types b2
   «standby» fades AcDc; b3 and b4 restore the wall and the switch arm on their first word; b8 «match» fades PowerPath. size b1 «label» fades the dials; b4 «trap» the formula; b5 «IDF-2» the bar. runtime b2
   «calculate» the ghost line; b3 «job» the chart. blink b3 «headroom» dims bar 1; b4 «blink» fades sums and bars. pdu b1 «context» the ghost. amps b1 «Three» fades CircuitPic; b3 «full» the hallway; b5 «MDF»
   gauge 1; b7 «trap» turns the real fill to an outline; b8 «print» brings it back. volts b1 «bigger» fades the plates; b4 «plug» the carts; b5 «stays» the labels. feeds b2 «different» fades the single lane; b3 «split»
   and b4 «true» light everything again. heat b3 «power» fades the rows, «form» the sheets. temp b2 «range» removes the top-of-rack switch; b4 «Sensors» returns the pointer. humidity b0 «instinct» fades the
   glass; b1 «isn't» strikes the tag. closet b3 «silent» fades the cards. detect b2 «noticing» fades the triangle. sprinklers b4 «trap» resets rig 2; b6 «two» swaps `four` for `test`; b7 «deluge» swaps back. agents
   b2 «conditions» folds the families; b3 «wrong» clears them; b4 «headquarters» fades the room. final b2 «form» fades the tiles.
5. **Lint targets:** MdfMap with every status tag on; RatingBar's 900 / 930 and 1,350 / 1,400 pairs on phones; VoltTrace's five phone names; PipeRig `four` on phones (names and subs under each rig); RangeBar's warning and critical
   flags; the plan rows' long lab titles on phones; the homework rows' 41-character line.
6. **Stillness:** cues that only glow must also move something (a chip, a dot) if the scan flags them: rack b2 «spare», amps b8 «margin», heat b3 «air», homework b3 «domain».
7. Run static.mjs's draft checks and phonemize the watch-list before recording.

## Self-check against the build rules (docs/video-build-standard.md)
| Rule | Status |
|---|---|
| What → how → Brightwater example → second angle → why, for every major idea | ✓ (Length lists the chains) |
| Teacher voice; mix-ups first; memorize + aid; what can wait; ≤ 3 guesses answered next beat | ✓ (Predicts) |
| Class framing: map, plan, homework with every lab's number, name, file, time, save, next class | ✓ scenes 3, 4, 24, 25; closes domain 2, names chapter 3.1 |
| Facts match chapter and labs; figures from different racks never mixed | ✓ numbers table + 34 checks; conflicts P2-1 … P2-6 filed |
| Everything said is drawn; nothing before its word | ✓ one row per claim; empty frames and slots only |
| Sequences finish in their beat; no typed text on last words | ✓ checker, 0 unmarked |
| No quiet stretch ≥ 6 s | ✓ ≤ 12 words everywhere |
| Red / amber / neutral | ✓ B1 |
| Phone line for every beat, ≥ 19 units, ≥ 24 units from edges | ✓ phone column in every row; layout script on 49 key frames, 0 fails (approximate text widths; not covered: AcDc, OutletRow, the cart hall, RuntimeChart and BridgePic, which have few labels: lint them first in the build) |
| Cue keys scene-scoped; sfx on cue keys | ✓ checker; sfx on open `blinks0`, rack `done3`, blink `notice4`, amps `compared6`, feeds `dark3`, heat `done2`, detect `flames2`, final `nobody3`, next `ch` |
| Quiz coverage | ✓ Quiz map: every item on pages 7–11 |

## Review log
- **DRAFT v1, 2026-12-25** (planner). First draft for the plan review panel. Checks: p2-pc.mjs PASS, p2-numbers.py 34 PASS, p2-layout.py 49 frames 0 fails.
