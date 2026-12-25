# Network+ 2.4 Physical Installations, Part 2 "Power, climate, and fire" — video plan

Status: v2.1, APPROVED (2026-12-25; plan review round 1 applied, see the Review log)

Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-2-3b.md and network-plus-2-3.md. **Sibling plan:**
docs/video-plans/network-plus-2-4.md (Part 1 "The closets: cables, racks, and air", pages 1–6), which OWNS the shared sections:
`CHAPTER_2_4_MAP`, the learning path (`PATHS['network-plus']['2.4']`), both parts' class-plan rows, `LAB_DESC_2_4`, the conventions, the
chapter pronunciation watch-list, the shared drawings in np-2-4.js (Building, RackElevation, RackSide, AisleView) and the one list of
chapter / lab conflicts. This file references them by name; what it still needs from them is in "Requests to Part 1". Chapter 2.4 has no pilot
lesson: both parts are new.

## Goals
- Objective 2.4 ("Explain important factors of physical installations") has 14 leaf bullets. **Seven live on this part's pages (7–11)
  and are taught here:**

  | Leaf bullet | Taught in |
  |---|---|
  | Uninterruptible power supply (UPS) | problems (what, why, and what it does about each problem: b6), types (three designs), size, runtime, blink; pin types b9 |
  | Power distribution unit (PDU) | pdu (where it plugs in and sits, four grades); feeds (separate PDUs) |
  | Power load (named aloud, amps b1) | size b6–b8 (watts, headroom); amps (amps, 80%); feeds; blink b0–b3; pin feeds b6 |
  | Voltage | problems b1 (what it is); size b1 (the hallway); volts (120 / 208 / 230–240, auto-ranging) |
  | Temperature | temp (intake, 18–27 °C, alerts); closet b1–b2 |
  | Humidity | humidity (ESD vs condensation, 40–60%, how to raise and lower it); closet b1, b3 |
  | Fire suppression (named aloud, detect b0) | detect (triangle, detection, EPO, U.S. classes), sprinklers (four types), agents (clean agents, halon, CO₂, how to choose: b5); pin agents b6 |

  The other seven (IDF, MDF, rack size, port-side exhaust / intake, patch panel, fiber distribution panel, lockable) are Part 1's; rack
  size is worked a second time on the MDF (rack), port-side exhaust is recalled in temp b1, and all of them return in final b0–b1's walk.
- Supporting ideas the quiz, checks and labs need, each taught in a beat: volts, amps and watts (problems b1, size b1, recalled amps b1–b2); AC, DC and the inverter
  (types b0–b1); transfer time (types b6–b7); VA vs watts, apparent vs real power, power factor (size b2–b5); headroom and why you divide (size b7); capacity vs runtime
  (size b0, runtime b0–b1); circuit, breaker, trip (amps b0); continuous load and WHY 80% (amps b3); the UPS's 80% vs the breaker's (amps b4); load sharing vs redundancy (feeds b3) and why the MDF has
  neither (feeds b5); BTU/h (heat); measuring at the intake (temp b0–b1); ESD, dew point, condensation (humidity b1–b2); one trigger vs two (sprinklers b4–b6); why sprinklers at all
  (sprinklers b0); choosing pre-action or a clean agent (agents b5); a whole room walked and fixed (final b0–b2).
- Reading-only extras (named at most): the ASHRAE dew-point ranges ("that can wait", humidity b3); clean-agent product names ("recognizing the names is enough", agents b1); the interactive tools
  `power-load` (homework b0 points to it) and `airflow-check` (homework b1, page 4).
- Labs (this part's homework):
  - **Lab 36 `ch2-4-power-and-air` "Power, Air, and the Rack"** (45 min; opens brightwater-2-4-closets.pkt, saves
    brightwater-2-4-power.pkt): `show power inline` on CoreSW; the MDF rack 10U → 15U → 24U; 930 W, 7.75 A of 12 A, ≈ 3,173
    BTU/h, UPS ≈ 1,163 W → 1,500 VA / 1,350 W line-interactive, PDU choice; save and reload CoreSW; port-side exhaust for the top-of-rack
    switch. Three of its five steps (2, 3, 5) are planning in the notes. Its **rack and airflow steps are Part 1's topics**: recalled in rack and temp b1.
  - **Lab 37 `ch2-4-healthy-closets` "Keeping the Closets Healthy"** (45 min; opens brightwater-2-4-power.pkt, saves
    brightwater-2-4-healthy.pkt): the learner ADDS MonitorServer 10.61.10.6 as the syslog server for CoreSW and IDF2SW; the cut backbone seen from the core;
    the temperature / humidity alert plan; the fire plan; IDF2SW's console password, timeout, secret and banner.
  - Lab 35 (Part 1's homework) needs nothing from this part.

### Quiz map (every pretest item, page check and quiz item on this part's pages → the beat that teaches it)
| Item | Answer | Taught in |
|---|---|---|
| Pretest 3: what a UPS does that a PDU doesn't | keeps equipment running when mains power fails | open b5; pdu b1; lookalikes b0 |
| Pretest 4: very low humidity | static discharge | humidity b1, b4; lookalikes b2 |
| Pretest 5: needs a detector alarm and an open head | pre-action | sprinklers b5–b6; pin agents b6 |
| Check ups 1: always runs from the inverter, no transfer | online (double conversion) | types b4–b5; pin types b9 |
| Check ups 2: 1,500 VA at power factor 0.9 | 1,350 W | size b4 |
| Check power 1: 1,560 W on 120 V, 15 A | no: 13 A exceeds 12 A | amps b7 |
| Check power 2: connecting two power supplies | separate PDUs on separate circuits | feeds b1–b2; pin feeds b6 |
| Check environment 1: where to measure | at the equipment's air intake | temp b0–b1 |
| Check environment 2: 85% relative humidity | condensation and corrosion | humidity b2, b4 |
| Check fire 1: no water, no residue | a clean-agent system | agents b0, b5 |
| Check fire 2: handheld for an electrical fire | Class C, CO₂ or clean agent | detect b4; pin agents b6 |
| Check compare 1 (matching): UPS, PDU, two panels | power on / shares power / copper / fiber | pdu b1; lookalikes b0 (panels: Part 1) |
| Check compare 2: apparent and real power | VA and watts | size b2–b3; lookalikes b0 |
| Q11: voltage regulation but still switches | line-interactive | types b3; pin types b9 |
| Q12: a UPS during a long cut | bridging to a generator or a shutdown | runtime b3 |
| Q13: why runtime falls with more equipment | more load drains the battery faster | runtime b0–b1 |
| Q14: power-cycle one device from home | switched PDU | pdu b3–b4 |
| Q15: why 208 V helps a 2,400 W rack | fewer amps for the same watts | volts b0, b2–b4 (heat unchanged, the wrong option: b4) |
| Q16: continuous limit on 20 A | 16 A | amps b3–b4; pin feeds b6 |
| Q17: heat of 1,000 W | 3,412 BTU/h | heat b1 ("about thirty-four hundred") |
| Q18: recommended intake range | about 18–27 °C | temp b2 |
| Q19: winter static shocks | raise the humidity | humidity b4; closet b3 |
| Q20: why dry pipe | pipes won't freeze | sprinklers b3; pin agents b6 |
| Q21: why no CO₂ flooding where people work | it harms people at fire-fighting levels | agents b3 |
| Q22 (matching): hot aisle ports / short outages / 130 m / no water | port-side exhaust / UPS / IDF / clean agent | temp b1; blink b4; Part 1; agents b5 |
| Drill "Find the problem" (1,560 W, 15 A) | 13 A, over the 12 A limit | amps b7 |
| Drill "Pick the airflow" | port-side exhaust | temp b1 (recall); Part 1 |
| Part 1 items | — | Pretest 1–2; checks on physical-basics, mdf-idf, racks, airflow, cabling, lockable; Q1–Q10 |

Nothing on this part's pages is answerable only from the reading. (The blind beginner scored 22 / 22 on v1's narration; no quiz fact was removed in v2.)

## Length
Counted by scripts/lesson-build/plan/check.mjs (the 3 narrated pins included): **5,450 words,
143 beats, 25 scenes → ≈ 36 min at 152 wpm** (the planning rate), ≈ 34 min at 160. Reading covered: about half of the chapter (≈ 43 of 85 min).
- **What v2 added (8 beats):** the hallway before the label (size b1), what the UPS does about the five problems (problems b6), the need before the voltages (volts b0–b1), our MDF's single circuit (feeds b5), the third number
  split so it ends on ours (heat b2–b3), heat and dry air as two fixes (closet b2–b3), one worked room (final b2), and how to do Lab 36 (homework b2).
- **Split check:** matches its homework exactly (pages 7–11, Labs 36–37, the quiz); under the 40-minute ceiling; no further split.
- No spoken video durations. **Half-time line:** volts b0 (49% of the words by script), right after the hardest arithmetic, with praise.

## Addresses, names and numbers (one source of truth: the chapter pages and the labs)
**Three racks, never mixed in one example.** Every on-screen figure carries its rack's tag.

| Rack | Source | Figures | Scenes |
|---|---|---|---|
| **The MDF** (ours, ground floor) | Lab 36 steps 2–3 | U: 4 × 1U (CoreSW, WLC1, AuthServer, fiber panel) + 2 + 2 + UPS 2U = **10U** → + 50% = **15U** → **24U** cabinet (12U too small; 24U is the next size on the lab's list; the PDU stands upright and takes no U). W: 520 (CoreSW with its PoE ports filled up: a planning figure) + 60 (WLC1) + 350 (AuthServer) = **930 W**. **7.75 A** at 120 V on ONE 15 A circuit (limit **12 A**, ≈ 65%). ≈ 3,173 BTU/h → "about thirty-two hundred", an overestimate because PoE power (up to 370 W of it) becomes heat elsewhere. UPS 930 ÷ 0.8 ≈ **1,163 W** → **1,500 VA / 1,350 W** line-interactive | rack, blink, amps b5–b8, feeds b5, heat b3, final |
| **IDF-2** (ours, floor 2) | page 7, page 9 | 400 (the PoE switch PLANNED for it) + 20 = **420 W** → ÷ 0.8 = **525 W** → **1,000 VA / 900 W** line-interactive, ≈ 10–15 min; the summer closet **31 °C, 25% RH** | size b6–b8, runtime b2, blink b1–b2, closet |
| **"A bigger rack, not one of ours"** (page 8's) | page 8 | **2,400 W** on 20 A circuits (limit **16 A**): 20 A at 120 V; ≈ **11.5 A** at 208 V (72% of 16); split = 1,200 W, 10 A each; ≈ 8,189 → "about eighty-two hundred" BTU/h; no UPS in its picture | volts b2–b6, feeds b3–b4, heat b2 |

Unattached examples, each tagged: 1,500 VA × 0.9 = 1,350 W with a 1,400 W load (size b4–b5, "that UPS");
20 min at half load → about 8, not 10, at full load (runtime b1, "a different UPS"); 1,560 W on a 15 A circuit = 13 A (amps b7, "what if"); 22% and 85%
RH (humidity b4); 28 vs 40 °C (temp b5); the storeroom with an open rack (final b2; 31 °C, not called IDF-2).
- **The hallway's numbers:** 4 carts × 3 boxes = 12 boxes a minute (size b1, amps b1; "12 ÷ 3 = 4", amps b2); 10 carts, one back full = 9 of 10 delivered = the 0.9 power factor (size b2–b4); 20 carts × 3 = 12 carts × 5 = **60 boxes** (volts
  b3; 3 : 5 ≈ 120 : 208); one box = 40 V under the plates: 3 / 5 / 6 boxes (volts b1).
- **Devices:** CoreSW (3560-24PS), WLC1, AuthServer in the MDF; the desk phone (Fa0/3), LAP1 (Fa0/5) and LAP2 (Fa0/6) powered over PoE; StaffLaptop on
  Wi-Fi; IDF2SW in IDF-2 on the Gi0/2 backbone, Floor2PC on its Fa0/1; MonitorServer (Lab 37) in closet b4 only. No IP addresses are spoken.
- **Thresholds:** 18–27 °C = 64–81 °F; Lab 37's warning 27 °C and critical about 32 °C; 40–60% RH.
- **Checks run** (scratchpad l24/p2-numbers.py): 42 PASS, 0 FAIL: every sum, quotient, percentage and conversion above, the traps' order (900 <
  930 < 1,000; 1,350 < 1,400 < 1,500; 12 < 13 < 15), the hallway's counts, °F, homework minutes, and the gauges' mark positions.

## Chapter text alignment (Part 1's file holds the ONE list; these are Part 2's findings for it)
- **P2-1 DONE** (glossary `ups` example now "about 10–15 minutes"). **P2-2 DONE** (Lab 36 step 2 explains the upright PDU; pdu b0 says it). **P2-3 DONE** (step 3 explains the 520 W; blink b5 says it). **P2-6 DONE** (US spelling in the
  lab banner and on the pages). **P2-7 DONE** (step 3's verify says "an overestimate for this room, and so a safe number"; heat b3 says the same).
- **Also applied by the lead after round 1, and followed here:** page 8's breaker wording ("held there for hours, the breaker heats up and can trip", "in time it trips too": volts b2, feeds b3); page 9's summer closet (raise the humidity; until then a strap that
  drains the charge to ground: closet b3); page 10's "last line of defense" paragraph (sprinklers b0) and "Never aim water at live equipment" (detect b4).
- **P2-4 · IDF-2's switch (open, no edit needed).** Pages 3 and 7 plan a PoE switch at 400 W; the labs' IDF2SW is a 2960 without PoE. Video: "The PoE switch planned for it" (size b6).
- **P2-5 · The lab reloads only CoreSW** (open, no edit needed); in the story WLC1 and AuthServer lose power too, and restart in open b3. Video: "You'll time it yourself in Lab thirty-six, by reloading CoreSW".

## Story
- **Cold open (problem): "The power blinks".** One second without power in the MDF: CoreSW, WLC1 and AuthServer off; the desk phone, LAP1 and LAP2 dark
  because PoE comes from CoreSW; StaffLaptop off the Wi-Fi; Floor2PC up but cut off from its gateway. Then minutes of recovery: all three restart, the access points find WLC1, the Wi-Fi returns. The wrong instinct, a
  better power strip, is named and answered ("it can't store any"), which is also the UPS / PDU trap.
- **Thread: four questions.** The facilities manager's three numbers (U, amps, BTU/h) and Dana's own ("if the power blinks?"), on one form (FacForm). Each
  has a DockChip in its own scenes and turns to ✓ on its answer: 1 at rack b3, Dana's at blink b5, 2 at amps b6, 3 at heat b3 (the beat's last word, on OUR number).
- **Payoff:** blink b4 replays the open's exact picture with a UPS, including floor 2's packet, now with a ✓: "Total outage: zero." final b3–b4 shows the whole form and one last blink that nobody notices.
- **Second thread for climate and fire:** "a full form doesn't keep the room healthy" (heat b4) → the summer closet → Dana's question about the
  building's sprinklers (Lab 37 step 4), answered in sprinklers b8 and agents b4–b5 → one room walked and fixed (final b2), which keeps the map's promise of "planning a whole closet".

## Scenes
| # | id | title | beats | words | min | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|---|---|
| 1 | open | The power blinks | 8 | 248 | 1.6 | — | `blink-open` (new; MdfMap, OutageBar, FacForm) | Lab 36 |
| 2 | title | Power, Climate, and Fire | 1 | 8 | 0.1 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 2 | 58 | 0.4 | — | `part-map` (two parts, current 1) | — |
| 4 | plan | Class plan | 4 | 137 | 0.9 | — | `class-plan` intro (reused) | Labs 36–37 |
| 5 | rack | The first number: how many U? | 4 | 129 | 0.8 | racks (Lab 36) | `mdf-rack` (new; RackElevation (Part 1's), UList) | — |
| 6 | problems | What a UPS protects against | 7 | 267 | 1.8 | ups | `ups-problems` (new; PowerChain `row`, VoltTrace) | — |
| 7 | types | Three kinds of UPS | 10 | 389 | 2.6 | ups | `ups-types` (new; AcDc, PowerPath, KindTabs) | G1 (b6) · exam pin |
| 8 | size | VA, watts, and headroom | 9 | 371 | 2.4 | ups | `ups-size` (new; TwinDials, CartHall, RatingBar, SumList) | — |
| 9 | runtime | How long it lasts | 5 | 198 | 1.3 | ups | `ups-runtime` (new; RuntimeChart, BridgePic) | — |
| 10 | blink | The blink, again | 6 | 228 | 1.5 | ups (Lab 36) | `blink-again` (new; SumList, RatingBar × 2, MdfMap) | G2 (b1) · Lab 36 |
| 11 | pdu | Sharing power out | 6 | 266 | 1.8 | power | `pdu-grades` (new; PowerChain `row4`, PduCard × 4) | Lab 36 |
| 12 | amps | The second number: how many amps? | 9 | 373 | 2.5 | power | `amps-rule` (new; CircuitPic, CartHall, AmpGauge) | G3 (b5) |
| 13 | volts | Higher voltage, fewer amps | 7 | 272 | 1.8 | power | `volts-higher` (new; OutletRow, AmpGauge, CartHall `pair`) | — |
| 14 | feeds | A and B feeds | 7 | 305 | 2.0 | power | `ab-feeds` (new; FeedPair) | exam pin |
| 15 | heat | The third number: BTUs | 5 | 179 | 1.2 | power | `heat-btu` (new; HeatRows, FacForm) | — |
| 16 | temp | Where to measure, and how warm | 6 | 213 | 1.4 | environment | `temp-intake` (new; RackSide (Part 1's), RangeBar) | Lab 37 |
| 17 | humidity | Too dry, too damp | 5 | 187 | 1.2 | environment | `humidity-range` (new; StaticPic, DewPic, RangeBar) | — |
| 18 | closet | The summer closet | 5 | 171 | 1.1 | environment | `summer-closet` (new; ClosetView, RangeBar × 2 small) | Lab 37 |
| 19 | detect | What a fire needs, and who notices first | 5 | 194 | 1.3 | fire | `fire-triangle` (new; FireTri, Room) | — |
| 20 | sprinklers | Four kinds of sprinkler | 9 | 342 | 2.2 | fire | `sprinkler-types` (new; PipeRig `four` / `test`) | — |
| 21 | agents | No water at all | 7 | 309 | 2.0 | fire | `clean-agents` (new; Room `gas`, Room `mdf` / `idf2`, LabStrip) | Lab 37 · exam pin |
| 22 | lookalikes | The look-alikes | 3 | 89 | 0.6 | compare | `power-lookalikes` (new; PairPics) | — |
| 23 | final | Walk the room | 5 | 182 | 1.2 | compare | `walk-room` (new; WalkTiles, Room `store`, FacForm) | — |
| 24 | next | The map, complete | 2 | 60 | 0.4 | — | `part-map` closing (reused) | — |
| 25 | homework | Homework | 6 | 275 | 1.8 | — | `class-plan` homework (reused) | Labs 36–37 |
| | | **total** | **143** | **5,450** | **≈ 36** | | | |

Scene files: **np-2-4d.js** = open, rack, problems, types, size, runtime, blink, pdu (owns MdfMap, OutageBar, FacForm, UList, VoltTrace, AcDc, PowerPath, KindTabs,
JobCard, TwinDials, **CartHall** (exported to e), RatingBar, SumList, RuntimeChart, BridgePic, PowerChain, PduCard); **np-2-4e.js** = amps, volts, feeds, heat, temp, humidity, closet, detect,
sprinklers, agents, lookalikes, final (owns CircuitPic, AmpGauge, OutletRow, FeedPair, HeatRows, RangeBar, StaticPic, DewPic, ClosetView, FireTri, Room, PipeRig, PairPics, WalkTiles). If one builder
can't hold e, split it at `temp` into e and f. title, map, plan, next and homework use teach.js.

## Conventions (Part 1's list, which is 2.3's, plus these)
Cue notation, keys (normalised word + beat number unless «word→key»), one row per spoken claim, digits on screen / words in SAY, no scaled text (≥ 20 desktop /
≥ 19 phone), a new full-frame drawing only after the old one is at 0, "says what leaves", no teacher marks: all as in 2.3. "=" in the phone column = the
same event in the phone geometry; a bare coordinate = the phone position of the row's label. **"(drawn whole)"** = a cue within the last four words of its beat: the item appears complete in ≤ 0.2 s, never typed and never travelling.
**"builder settles with the preview"** = the slot (zone, order, what fades first) is fixed here, the exact numbers are not: use scripts/lesson-build/preview.mjs.
- **B1 · Red** only for a fault the narration names: devices off after the blink (open b1), Floor2PC's stopped packet (open b2), an overloaded UPS (size b5,
  blink b2), the over-limit part of a gauge and breakers that trip (volts b2, feeds b3), a dead supply (feeds b0), a soaked rack (sprinklers b2, b4), the cut backbone
  (closet b4), a switch that shut off from heat (temp b3). **Amber** = what-if, trap, warming, out of range but still running (13 A what-if, a heating breaker, 31 °C, 22%, deluge's soak). **Neutral ✕**
  = the wrong choice or blocked by design (thermostat, halon, water on Class C, the ghost of online's direct path). A metered PDU's limit tick is text-colored, not red.
- **B2 · Water** is drawn as falling drops and a hatched pipe fill, never by hue alone; **air** in a pipe = loose dots; **gas** = haze. Room air follows Part 1's
  chevrons (straight = cool, wavy = hot).
- **B3 · Dots = power arriving**, always moving toward the equipment; a dark lamp and no dots = no power. **AC and DC are shown by the wire's shape** (∿ / ⎓ badges), never by dots. The one exception: hollow dots shuttling inside the VA hatch = current that does no
  work (size b3).
- **B4 · Gauges and bars:** the rating is always the right end, the 80% line a full-height mark; limits and VA are labelled ABOVE the bar, loads and watts UNDER it; the space
  between 80% and 100% is hatched. A load compared with a rating is its OWN bar on the same scale, with only the overhang red. Two bars on different scales are never on screen together.
- **B5 · Tags for whose rack it is:** "MDF circuit", "IDF-2", "bigger rack"; the bigger rack's items are never in the DockChip.
- **B6 · Loops stop at the current time** (2.3's browser-hang lesson): flow dots, the VoltTrace noise, the haze and the drops are pure functions of time with a fixed count.
- **B7 · One UPS truth:** no device behind a drawn, healthy UPS ever goes dark at once. problems b1–b5 takes the UPS off the picture; feeds b1 lets its battery run down first; feeds b3–b4's rack is tagged "no UPS".

## Shared drawings this part uses
From Part 1's np-2-4.js: **RackElevation** (rack; `kind: 'rails'`, desktop x 80–300, y1 480, u 17; phone x 64–230, y1 522, u 18, n 24, `labels: 0`, `hatch`, `tops`, `bracket`) and **RackSide** (temp; `x0, x1, y0, y1` override, zone texts, a
top-slot switch with its ports right and chevrons, `children`). From earlier chapters as they are: DockChip (np-1-5); LabStrip (np-1-4); TopChip, TagPill (np-2-1a);
StepList (np-1-7: SumList's steps); Dev, Link (np-1-6: MdfMap, closet b4's three devices); StoryGlyph (`power`, `battery`, `ups`, `stopwatch`, `coin`, `calendar`, `house`, `snow`, `person2`, `padlock`, `paper`); Glyph (`deskphone`,
`fan`, `bell`, `rack`, `globe`, `wifi`); Laptop (np-1-8); KIT (Txt, Pill, Check, XBadge, Burst, Qmark, Arrow, Chip).

## Component specs (Part 2's own)
Coordinates come from the two layout reviews where they gave them; everything else is a slot the builder settles with scripts/lesson-build/preview.mjs, which lints real frames, LINKS included. Each component is linted alone on both layouts, in
every state, before the scene files use it.
- **MdfMap** (open, blink; **high risk**) — build from np-1-6 Dev + Link. **Desktop** (motion review): room outline x 40–520, y 90–430; WLC1 (110, 190), name y 156; AuthServer (270, 190), name y 150; CoreSW (420, 250), name y 292; lamp (100, 360), UPS slot
  (270, 360). WLC1's link: down to y 256, then right to CoreSW; AuthServer's: down to y 242, then right. Power: slot (306, 350) → (374, 264); (258, 336) → (258, 218); (234, 350) → (90, 300) → (90, 210). Outside: desk phone (640, 130), LAP1 (640, 220),
  LAP2 (640, 310), StaffLaptop (810, 220), IDF2SW (640, 400), Floor2PC (810, 400), "floor 2" (896, 404). "off" tags (420, 222), (160, 186), (312, 186); "its gateway" takes CoreSW's tag place. **Phone** (phone review): room label (40, 104) start; top row icons at y
  146: lamp x 84, slot x 196, WLC1 x 330, AuthServer x 450, names y 188 (AuthServer 192); CoreSW (270, 268), its name to its LEFT end (216, 274); links fan from (270, 284) to the outside row (y 390: phone 74, LAP1 180, LAP2 290, IDF2SW 440; y 490:
  StaffLaptop 180, Floor2PC 440); power: slot → (270, 146) → down to CoreSW, a rail at y 216 from x 270 to 450 with drops up to WLC1 and AuthServer; "off" (324, 274), (362, 152), (476, 152) start; "its gateway" (216, 300) end. "no battery", "power strip?" and "stores
  nothing" share ONE place (phone (196, 188)). Props: `{ P, t, reduced, o, lamp, on: { id }, tags: { id: { text, o, tone } }, ups: 'none' | 'ghost' | 'on', flow, bolts, packet, links }`. blink uses the exact same coordinates.
- **OutageBar** — desktop bar x 60–900, y 462–486, labels y 510, "not to scale" start (60, 452), the bracket UNDER it (y 490–496) once the labels fade; phone bar x 30–510, y 580–606, labels y 630, "down for ? min" start (30, 566), "not to scale" end (510, 566).
- **FacForm** (open, heat, final) — desktop card x 220–740, y 84–444, title start (246, 124), rows at y 172 + 72 n: badge (266, y − 7), question start (300, y), gloss (300, y +
  26), value end (720, y); phone card x 24–516, y 104–560, title (44, 140), rows 1–3 at y 190 + 82 n with the value 32 under, gloss end (500, y); row 4: rule y 438, "Dana:" (40, 462), question y 490, value y 522.
- **UList** (rack) — desktop rows start (600, 150 / 196 / 242 / 300), total (860, 400) size 48; phone start (350, 140 / 174 / 208 / 242), total (440, 384) size 40.
- **VoltTrace** (problems) — one polyline from five precomputed segments (noise = a fixed point list); panel desktop x 60–900, y 200–440, zones 168 wide, names y 466, ONE effect line y 502; phone x 24–516, y 200–400,
  names y 428, subs y 388, effects y 470 / 496. It draws the voltage LEVEL, not the AC wave (b1's "this trace is its voltage").
- **AcDc**, **PowerPath**, **KindTabs** (types) — PowerPath desktop: wall (110, 260), "voltage regulation (AVR)" box (370–590, 164–232, two lines) on the direct path, first box (290–400, 300–348; "charger" in b2–b3, "AC → DC" in b4–b5), battery (480, 398), "inverter" box (560–670, 300–348, sub (615,
  370) "DC → AC"), switch (716, 260), CoreSW (840, 260), gap tag (840, 340); phone vertical: wall (270, 128), a drop to y 184, regulator (56–206, 304–362) on the left column, first box (310–430,
  216–262), battery (440, 340), inverter (310–430, 412–468), rejoin y 488, switch (270, 510), CoreSW (270, 566). `mode: 'standby' | 'interactive' | 'online'` changes the PATH; the parts never move. A ∿ or ⎓ badge on every segment.
- **CartHall** (size, amps, volts; **high risk**) — a corridor in side view, a shelf at the far end, carts on the floor, boxes on the carts (≥ 5 units on phones). Props: `n`, `per`, `delivered`, `back` (carts that return full), `crowd`, `heat`, `door`; forms: `one` (4 × 3 = 12), `va` (10 × 3, one back
  full), `pair` (20 × 3 over 12 × 5; geometry in volts b3). np-1-5's Hallway (floor, runner loop) is a starting point.
- **RatingBar** (size, blink), **AmpGauge** (amps, volts, feeds' readings), **RangeBar** (temp, humidity, closet's two small ones) — write ONE bar core (scale, fill, hatch, marks, label lanes above and below) with three thin wrappers. Size: rating bar desktop x 120–840, y 250–300 with the load bar at y
  222–244; phone x 40–500, y 280–326 and 250–272. Blink: one bar pair at a time, desktop load y 360–380 over rating y 386–420, phone 308–328 over 334–366; on 0–1,000: 900 / 930 at 768 / 790 (phone 454 / 468); on 0–1,500: 1,163 / 1,350 at 678 / 768. AmpGauge: desktop x 120–840, phone x 40–470; 15 A
  gauge 7.75 / 12 / 13 at 492 / 696 / 744; 20 A gauge 10 / 11.5 / 16 at 480 / 535 / 696. RangeBar: °C 10–45 desktop x 100–860 (18 / 27 / 28 / 32 / 40 at 274 / 469 / 491 / 578 / 751), phone 40–500; RH 0–100 desktop x 120–840, phone 40–500.
- **RuntimeChart**, **BridgePic** (runtime) — one curve function through (0.5, 20) and (1.0, 8), the dots ON it, a short amber segment to "10?", minutes 0–24; BridgePic = one near bank and THREE decks that stay (desktop far banks y 110 / 222 / 334; phone three full-width rows).
- **PowerChain**, **PduCard** (problems, pdu, feeds) — shared breaker, UPS, PDU and socket drawings; four card pictures of the SAME strip, each adding one part (nothing / display / + link / + toggles).
- **CircuitPic** (amps) — a panel with six breakers, a wire, three outlets and three devices that plug in.
- **OutletRow** (volts) — three plain plates (not real socket shapes), a cart with 3 / 5 / 6 boxes under each.
- **FeedPair** (feeds) — two lanes breaker → UPS → PDU → PSU; forms `two`, `one` (both cords in one lane), `noUps` (breaker → PDU → PSU), `mdf` (one lane, lane B a dashed outline). Breakers have a reading, a `warm` state and a flipped state. Server tag "the whole rack, two cords each" in b3–b4.
- **Room** (detect, agents, final) — ONE room with switchable parts (rack or cabinet, detector, sampling pipes, water pipe, extinguisher, EPO, cylinders, haze, O₂ bar, person, boxes, door), presets `mdf`, `idf2`, `gas`, `store`. Never three copies. Door-side objects at detect's coordinates.
- **ClosetView** (closet) — the sunny room, the shared wall and the closet (three parts on both layouts).
- **PipeRig** (sprinklers; **high risk**) — pipe, 1–2 heads, optional detector and valve, a rack under it; states `pipe: 'water' | 'air' | 'empty'`, `fill`, `head: [0..1]`, `flame`, `ladder`, `drops`,
  `soaked`, and an **`idle`** state per type (what `four` shows when it returns in b7). Form `four`: desktop 205 × 340; phone 238 × 214, names and subs under each. Form `test`: desktop three rigs 260 wide; phone three rows. One drop, air and fill function for all forms; lint every state with ladder, flame and
  rack together. No numerals on the frames: 1 and 2 belong to pre-action's triggers.
- **PairPics** (lookalikes) — a card with two half pictures, each half's NAME printed, one sub line; each half drawn at its own small size, never scaled. **WalkTiles** (final) — eight tiles with number + NAME, a picture and a line ≤ 17 characters (tile 8: two lines "pre-action or" / "clean agent"), plus the strip form for b2.
- **Four new Glyph kinds** (np-1-2, additive): `ups24` (a box with a battery), `pdu24` (a strip of outlets), `thermo24` (a thermometer), `fire24` (a flame).

### 1 · open — The power blinks (`blink-open`, new; MdfMap, OutageBar, FacForm)
Set from frame 1: MdfMap (geometry in its spec: the motion review's for the desktop, the phone review's for the phone) with everything running: the dashed
room outline "MDF · ground floor", its wall-power lamp lit, CoreSW, WLC1 and AuthServer inside; the desk phone, LAP1, LAP2, StaffLaptop (air link to LAP1),
IDF2SW and Floor2PC outside, link dots moving. Every device is named from frame 1; the top lane and the band are empty.

b0 SAY: "It's a busy morning at headquarters. Then, in the ground-floor network room, the power blinks. Off, and back on, in about one second."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | at headquarters | the link dots speed up once; "Headquarters" start (56, 74) | start (24, 66) |
| «room» | the ground-floor network room | the room outline glows, its label pops | = |
| «blinks» | the power blinks | the wall lamp goes dark; every device in the room dims to 30% (0.15 s) (sfx click) | = |
| «back» | and back on | the lamp lights again; the devices stay dark | = |
| «one» | about one second | the TopChip stopwatch "power off: 1 s" (drawn whole) | x 24–166, y 30–62 |

b1 SAY: "One second is enough. CoreSW shuts off, and so do WLC1 and AuthServer. The desk phone and both access points go dark too, because they get their power from CoreSW, over PoE."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «enough» | one second is enough | the stopwatch chip pulses | = |
| «CoreSW» | CoreSW shuts off | red "off" at (420, 222) | (324, 274) start |
| «WLC1» | so does WLC1 | red "off" at (160, 186) | (362, 152) start |
| «AuthServer» | and AuthServer | red "off" at (312, 186) | (476, 152) start |
| «phone» | the desk phone | it goes dark, its link breaks | = |
| «access» | both access points | LAP1 and LAP2 go dark (0.2 s apart), their links break | = |
| «power» | their power comes from CoreSW | a small power bolt leaves CoreSW on each of the three links, fades part way and stops | = |
| «PoE→poe1» | over PoE | band tag "PoE: power over the network cable" (480, 490) (drawn whole) | two lines y 594 / 620 |

b2 SAY: "StaffLaptop drops off the Wi-Fi. Upstairs, Floor2PC still has power, but it can't reach its gateway, because its gateway is CoreSW."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «StaffLaptop» | StaffLaptop | the PoE tag fades; the laptop's air link breaks | = |
| «Wi-Fi» | drops off the Wi-Fi | "no Wi-Fi" under StaffLaptop | = |
| «Upstairs» | upstairs | the "floor 2" label glows | = |
| «Floor2PC» | Floor2PC still has power | its screen stays lit; "✓ power" | = |
| «reach» | can't reach its gateway | a packet leaves Floor2PC, crosses IDF2SW and stops at CoreSW with a red ✕ (0.9 s) | = |
| «gateway#2→gw2» | its gateway is CoreSW | CoreSW's "off" tag is replaced by "its gateway" in the same place (drawn whole) | (216, 300) end |

b3 SAY: "The power is back. The clinic isn't. CoreSW, WLC1, and AuthServer all have to start up from the beginning. CoreSW powers the access points again, and they have to find WLC1, their controller, which takes another minute or two. Only then does the Wi-Fi come back."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «back» | the power is back | the wall lamp gets ✓; the b2 tags fade | = |
| «clinic» | the clinic isn't | OutageBar draws in the band: a thin "blink" tick and an empty bar, "not to scale" | y 580–606 |
| «start» | all three start up | segment 1 "all three start up" fills; CoreSW, WLC1, AuthServer light in turn (0.3 s apart), "off" tags fade; Floor2PC gets its ✓ | "start up" |
| «access» | CoreSW powers the access points | the bolts ride out; LAP1 and LAP2 light at 60%; segment 2 starts | "APs rejoin" |
| «controller» | find WLC1 | two dotted lines grow from the LAPs to WLC1 | = |
| «minute» | another minute or two | segment 2 reads "APs rejoin WLC1 · 1–2 min" | "APs · 1–2 min" |
| «does» | only then the Wi-Fi | segment 3 "Wi-Fi is back"; StaffLaptop's air link returns, ✓ | "Wi-Fi back" |

b4 SAY: "So a one-second blink becomes an outage that lasts minutes. You'll time it yourself in Lab thirty-six, by reloading CoreSW, which means restarting it. That's what a power cut does to a switch with no battery behind it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «blink» | a one-second blink | the "blink" tick glows | = |
| «minutes» | an outage that lasts minutes | the three segment labels fade; a bracket draws UNDER the bar (y 490–496), "down for minutes" (400, 512) | text above the bar, start (30, 566) |
| «time» | you'll time it | a "? min" slot (640, 512) | the text becomes "down for ? min" |
| «thirty-six» | Lab thirty-six | the top chip changes to "Lab 36: time it" | = |
| «reloading» | by reloading CoreSW | CoreSW blinks off and on once | = |
| «cut» | a power cut | the lamp and CoreSW go dark together, then light | = |
| «battery» | no battery behind it | a dashed empty slot "no battery" (amber) (drawn whole) | = |

b5 SAY: "Most people's first idea is a better power strip. But a strip only shares power out. It can't store any, so it blinks along with the wall. And there's no battery anywhere in this room."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «first» | the first idea | OutageBar and its bracket fade | = |
| «strip» | a better power strip | an amber ghost strip slides into the slot; "power strip?" REPLACES "no battery" | same place (196, 188) |
| «shares» | only shares power out | the power path from the slot to the three devices glows | = |
| «store» | can't store any | the label becomes "stores nothing" | = |
| «blinks» | it blinks along | lamp, strip and devices blink together once | = |
| «battery» | no battery anywhere | the ghost strip fades; the dashed slot and "no battery" return and pulse | = |

b6 SAY: "The same week, the facilities manager sends Dana and you a form, with three blanks. How many U, how many amps, and how many BTUs. In plain words: space, current, and heat."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «facilities» | the facilities manager | MdfMap fades to 0 (0.4 s); FacForm's frame and title draw | = |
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
| «Dana» | Dana adds | a dashed rule under row 3, "Dana:" | rule y 438, "Dana:" (40, 462) start |
| «happens» | what happens | row 4 "If the power blinks?" types (0.8 s) | question y 490, value y 522 |
| «end» | by the end of class | the four blank value slots pulse in turn (0.2 s apart) | = |
| «answered» | answered all four | the form's frame glows (drawn whole) | = |

Motion: one main mover per beat (the lamp → devices dropping → the stuck packet → the recovery bar → the bracket → the ghost strip → the form → Dana's
row). Phone: MdfMap's own phone layout; OutageBar labels y 630; FacForm x 24–516, y 104–560.

### 2 · title — Power, Climate, and Fire (`title-icons`)
visual: `{ kicker: 'Network+ · Chapter 2.4 · Part 2', title: 'Power, Climate, and Fire', sub: 'UPS and PDU, amps and volts, temperature
and humidity, and fire protection.', icons: ['ups24', 'pdu24', 'thermo24', 'fire24'], pill: { text: 'Part 2 of 2', cue: 'part0' } }`
(four new Glyph kinds). It names neither lab ("Power, Air, and the Rack", "Keeping the Closets Healthy").

b0 SAY: "This is chapter two point four, part two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «part» | part two | the "Part 2 of 2" pill (drawn whole) | under the sub |

Motion: one mover. Phone: as teach.js draws it.

### 3 · map — The chapter map (`part-map`, two parts, current 1)
visual: Part 1's `CHAPTER_2_4_MAP`, current: 1, previewCue 'mins', minutesCue 'mins', doneParts: true, donePop: 'last', recap: { part: 0,
chips: [['MDF · IDF-2', 'rooms0'], ['1U = 1.75 in', 'u0'], ['cold side in', 'cold0']] }, itemCues ['i1', 'i2', 'i3', 'i4', 'i5'],
brightenCues { today: 1, racks0: 0 }. Part 2's items: 'UPS' · 'Power: PDUs, amps, volts' · 'Temperature and humidity' · 'Fire' · 'Planning a closet'.

b0 SAY: "Here's the map: class two of two. Last class was the space. The main network room, the MDF, and the closet upstairs, IDF-2. Racks, counted in U. Air that goes in on the cold side. Then patch panels, and locks."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Here's→here» | here's the map | "You are here" on Part 2 | = |
| «class→mins» | class two of two | "about N min" on both cards; Part 2's five items at 35% | = |
| «Last→last» | last class | Part 1's ✓ pops | = |
| «MDF→mdf0» | the MDF | Part 1's card glows | = |
| «IDF-2→rooms0» | and IDF-2 | chip 1 "MDF · IDF-2" | replaces Part 1's compact line |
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
| «planning→i5» | planning a closet | item 5 (drawn whole) | = |

Motion: one card, chip or line per cue. Phone: Part 2's card open with five items; Part 1 compact under it, its line replaced by each chip in turn.

### 4 · plan — Class plan (`class-plan` intro)
Rows from `classPlan()` with Part 1's PATHS block (8 rows): `previewRows: true`, labDesc = Part 1's `LAB_DESC_2_4`, `doneO: 0.8`, rowCues
['prev1', 'prev2', 'prev3', 'today', 'p', 'l36', 'l37', 'quiz'], labSlots { cue: 'labs' }, lineCues { p: { desc: 'topics0' }, l36: {
desc: 'd36', opens: 'o36' }, l37: { desc: 'd37', opens: 'o37' } }, rowDesc { p: { d: 'UPS · power · climate · fire · planning', p:
['p7 UPS · p8 power', 'p9 climate · p10 fire · p11 plan'] }, quiz: { p: '80% finishes the chapter' } }, subCues { quiz: 'eighty3' },
videoShort { 2: 'Power, climate, and fire' }, rowPulse { plans0: 'p', saved1: 'l36', much1: 'l36', heat1: 'l36', reload1: 'l36',
logs2: 'l37', fire2: 'l37', password2: 'l37', domain3: 'quiz' }, heights = 2.3 Part 2 as built `{ d: [38, 38, 38, 49.5, 66, 58, 58,
49.5], p: [48, 48, 62, 58, 80, 80, 80, 64] }`. Existing options only.

b0 SAY: "You've done part one, pages one to six, and Lab thirty-five. This video is today's class. Then your homework: pages seven to eleven, on the UPS, power, climate, and fire, ending with the page that plans a whole closet."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one→prev1» | part one done | row 1 ticks ✓ | = |
| «six→prev2» | pages one to six | row 2 "Read pages 1–6" ticks | = |
| «thirty-five→prev3» | Lab thirty-five | row 3 (Lab 35) ticks | = |
| «video→today» | today's class | row 4 "Class: video part 2" highlighted | sub "Power, climate, and fire" |
| «seven→p» | pages seven to eleven | row 5 "Read pages 7–11" | = |
| «UPS→topics0» | the topics | its description types (1.2 s) | two lines |
| «plans→plans0» | the page that plans a closet | the pages row pulses (drawn whole) | = |

b1 SAY: "Then two labs. Lab thirty-six, Power, Air, and the Rack, opens the closets file you saved in Lab thirty-five. You'll read how much power CoreSW gives away, work out the space, the amps, and the heat, and reload CoreSW to see that blink for yourself."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «labs→labs» | two labs | two dashed lab-row outlines | = |
| «thirty-six→l36» | Lab thirty-six | row "Lab 36: Power, Air, and the Rack" | = |
| «opens→o36» | opens the closets file | "opens brightwater-2-4-closets.pkt" types | line 3 |
| «saved→saved1» | saved in Lab thirty-five | the row pulses | = |
| «much→much1» | how much power CoreSW gives | the row pulses | = |
| «space→d36» | space, amps, heat | "~45 min · Rack, amps, UPS, airflow" types | line 2 |
| «heat→heat1» | and the heat | the row pulses | = |
| «reload→reload1» | reload CoreSW | the row pulses | = |

b2 SAY: "Lab thirty-seven, Keeping the Closets Healthy, continues in Lab thirty-six's file. You'll send both switches' logs to one server, then plan the temperature alerts and the fire protection, and put a password on the console."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-seven→l37» | Lab thirty-seven | row "Lab 37: Keeping the Closets Healthy" | = |
| «file→o37» | Lab 36's file | "opens brightwater-2-4-power.pkt" types | line 3 |
| «logs→logs2» | both switches' logs | the row pulses | = |
| «plan→d37» | plan the alerts | "~45 min · Logs, fire plan, locks" types | line 2 |
| «fire→fire2» | the fire protection | the row pulses | = |
| «password→password2» | a password on the console | the row pulses (drawn whole) | = |

b3 SAY: "Then the chapter quiz, on both classes. Eighty percent finishes chapter two point four, and with it, all of domain two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «quiz→quiz» | the chapter quiz | row 8 "Chapter quiz" | = |
| «Eighty→eighty3» | eighty percent | its sub "80% finishes the chapter" types | = |
| «domain→domain3» | all of domain two | the row pulses (drawn whole) | = |

Motion: one row or line at a time. Phone: total height 520, y 118–640; both lab labels fit one line (phone review: no `labLabel` needed).

### 5 · rack — The first number: how many U? (`mdf-rack`, new; RackElevation (Part 1's), UList)
Set from frame 1: Part 1's **RackElevation** `kind: 'rails'`, `labels: 0`, empty, 24 U slots as a faint ladder numbered 1, 12 and 24 (desktop x 80–300,
bottom y 480, u 17; **phone x 64–230**, bottom y 522, u 18, numbers end at x 56), title "MDF rack". The bars are too low for text, so the names live in UList
(desktop rows start (600, 150 / 196 / 242 / 300), total (860, 400) size 48; phone start (350, 140 / 174 / 208 / 242), total (440, 384) size 40). DockChip "1 · how many U?".

b0 SAY: "The first number uses last class's skill. There, we sized IDF-2's rack. Now, as promised, the MDF's. Count every U, including the boring parts, like patch panels and cable managers."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «number» | the first number | the DockChip pulses | = |
| «IDF-2's→idf0» | last class: IDF-2 | a small grey chip "last class: IDF-2, 7U → 12U" start (400, 100) | start (248, 100), two lines |
| «MDF's→mdf0» | now the MDF's | the chip fades; the title "MDF rack" glows | = |
| «Count» | count every U | the ladder's slots flash bottom to top (0.8 s) | = |
| «boring» | the boring parts | two ghost bars appear in the ladder | = |
| «patch» | patch panels | the ghosts take the shape of a patch panel and a cable manager | = |
| «managers→mgr0» | cable managers | the ghosts fade (drawn whole) | = |

b1 SAY: "CoreSW, WLC1, AuthServer, and the fiber panel: one U each, so four. Two patch panels make six. Two cable managers make eight. And the UPS we're about to buy, two U, makes ten."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «CoreSW» | CoreSW | it slides into its slot; row 1 types "CoreSW" | row 1 on two lines |
| «WLC1» | WLC1 | slides in; "· WLC1" | = |
| «AuthServer» | AuthServer | slides in; "· AuthServer" | = |
| «fiber» | the fiber panel | slides in; "· fiber panel" | = |
| «four» | four | "= 4U" and the running total "4U" | = |
| «panels» | two patch panels | two bars; row 2 "2 patch panels" | = |
| «six» | six | total "6U" | = |
| «managers» | two cable managers | two bars; row 3 "2 cable managers" | = |
| «eight» | eight | total "8U" | = |
| «UPS» | the UPS | the 2U UPS slides in at the bottom; row 4 "UPS, 2U" | = |
| «ten→ten1» | ten | total "10U" (drawn whole) | = |

b2 SAY: "Ten U today. Add about half again for growth, and that's fifteen. A twelve U cabinet is already too small for that. The next size on our list, twenty-four U, fits with room to spare."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «today» | ten today | a bracket "today: 10U" beside slots 1–10 | (248, 440) start |
| «growth» | half again for growth | slots 11–15 hatch from the bottom up | = |
| «fifteen» | fifteen | the total turns to "15U" | = |
| «twelve» | a twelve U cabinet | an amber dashed line at slot 12, tag "12U cabinet" | (248, 302) start |
| «small» | too small | the hatch above the line glows amber; the tag adds "too small" | (248, 326) start |
| «twenty-four» | twenty-four U | the cabinet's outline draws round all 24 slots, "24U ✓" | (248, 106) start |
| «spare» | room to spare | slots 16–24 glow once (drawn whole) | = |

b3 SAY: "And the UPS goes at the bottom, because it's the heaviest thing in there. First number, done: fifteen U, in a twenty-four U cabinet. Now, what does that UPS actually do?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «bottom» | at the bottom | the UPS bar glows; an arrow points at slots 1–2 | = |
| «heaviest» | the heaviest | "heaviest: bottom" | (248, 508) start |
| «done» | first number done | the DockChip becomes "✓ 1 · 15U, 24U cabinet" (sfx tick) | = |
| «cabinet» | in a 24U cabinet | the cabinet's outline glows | = |
| «UPS#2→ups3k2» | that UPS | everything but the UPS bar dims to 30% (drawn whole) | = |

Motion: one bar at a time; the total counts up on the spoken sums. Phone: rack left, list right; no list row shares a height with a rack tag.

### 6 · problems — What a UPS protects against (`ups-problems`, new; PowerChain `row`, VoltTrace)
Set from frame 1: PowerChain `row`: wall outlet, an empty dashed box, CoreSW (desktop y 116, x 130 / 480 / 830; phone y 116, x 80 / 270 / 460); the VoltTrace
panel's frame below (desktop x 60–900, y 200–440; phone x 24–516, y 200–400), empty.

b0 SAY: "UPS stands for uninterruptible power supply. It sits between the wall outlet and the equipment, and keeps a battery charged. When the wall power fails, or goes out of range, the equipment runs from the battery."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «stands» | the name | "uninterruptible power supply" types under the dashed box (1.0 s) | "uninterruptible" / "power supply" (270, 164 / 188) |
| «between» | between wall and equipment | the box turns solid, "UPS" | = |
| «battery» | a battery, kept charged | a battery glyph inside fills | = |
| «fails» | the wall power fails | the wall link goes dark | = |
| «range» | or goes out of range | the wall link flickers amber | = |
| «runs» | runs from the battery | dots flow battery → CoreSW, which stays lit (drawn whole; the flow carries on) | = |

b1 SAY: "The building's normal supply is also called mains. This trace is its voltage, how strong that supply is, steady at about one hundred twenty volts. Now take the UPS away for a moment, and see what can go wrong."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «mains» | also called mains | "wall power = mains" under the outlet | "= mains" (80, 164) |
| «trace» | this trace | the trace draws along the normal line (1.2 s) | = |
| «voltage» | its voltage | the axis label "voltage" | = |
| «strong» | how strong it is | an up-down arrow beside the axis, "stronger / weaker" | the arrow only |
| «twenty» | one hundred twenty volts | the normal line's label "120 V" | = |
| «away» | take the UPS away | the UPS box goes back to a dashed outline at 25%, its battery and name fade; one plain wire runs wall → CoreSW; tag "no UPS" (480, 86) | (270, 80) |
| «wrong» | what can go wrong | five dashed zones on the trace (drawn whole) | five zones, 97 wide |

b2 SAY: "First, a blackout. The power fails completely, and everything stops. Any configuration you hadn't saved is gone."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «blackout» | blackout | zone 1's name; its trace drops to zero | = |
| «completely» | fails completely | the drop holds at zero, CoreSW dark | = |
| «stops» | everything stops | effect line "everything goes down" (y 502) | y 470 |
| «configuration→config2» | unsaved configuration gone | the same line continues "· unsaved config lost" | second line y 496 |

b3 SAY: "Next, two kinds of low voltage. A sag is a brief dip, from a fraction of a second to a few seconds. A brownout is low too, but it lasts minutes, or longer. Both can make devices reboot or behave strangely."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «low» | low voltage | b2's effect line fades, CoreSW lights; an arrow "low" under the normal line | = |
| «sag» | a sag | zone 2's name | = |
| «dip» | a brief dip | the trace dips and returns (0.6 s) | = |
| «seconds» | to a few seconds | zone 2's sub "seconds" | (172, 388) |
| «brownout» | a brownout | zone 3's name; a long, shallow dip draws | = |
| «minutes» | minutes or longer | zone 3's sub "minutes" | (270, 388) |
| «reboot» | can reboot or misbehave | effect line "can reboot, odd behavior"; CoreSW flickers (drawn whole) | = |

b4 SAY: "Then too high. A surge, or spike, is a brief jump above normal. It can damage a device's own power supply, the part inside that takes in the wall power. And noise is interference riding on the line. It causes errors, and it's hard on power supplies too."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «high» | too high | the "low" arrow flips to "high" above the normal line | = |
| «surge» | a surge or spike | zone 4's name; a sharp peak | = |
| «damage» | damages a power supply | effect line "can damage power supplies" | = |
| «inside» | the part inside | CoreSW opens a small window, "power supply" in it | under CoreSW, (460, 164) |
| «noise» | noise | zone 5's name; the trace goes fuzzy; the window closes | = |
| «errors» | causes errors | effect line "errors, stress on power supplies" | two lines |

b5 SAY: "The pair people mix up is sag and brownout. Both are low voltage: the sag is short, the brownout is long. And our blink? The power was fully off for a second, so it was a very short blackout."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «mix» | people mix them up | zones 1, 4 and 5 dim to 35%; b4's effect line fades | = |
| «Both→both5» | both are low | the "low" arrow returns under zones 2 and 3 | = |
| «short» | the sag is short | zone 2's sub becomes "short" | = |
| «long» | the brownout is long | zone 3's sub becomes "long" | = |
| «blink» | our blink | zone 1 to full; "our blink" above it | (75, 192), above the panel |
| «off» | fully off for a second | the zone 1 drop replays (0.8 s) | = |
| «short#2→short5k2» | a very short blackout | zone 1's sub "1 s" (drawn whole) | = |

b6 SAY: "So what does the UPS do about all five? Its battery covers the blackouts. It also guards against surges and noise, before they reach the equipment. And low voltage, the sags and the brownouts? That depends on which kind of UPS you buy. There are three kinds."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «UPS» | the UPS returns | the box, its battery and name come back; "no UPS" fades; all five zones to full | = |
| «battery» | its battery | dots battery → CoreSW; ✓ on zone 1 | = |
| «guards» | guards against surges and noise | the peak and the fuzz ride the wire into the box; a level line leaves it | = |
| «noise» | surges and noise | ✓ on zones 4 and 5 | = |
| «low» | low voltage | zones 2 and 3 get a "?" | = |
| «depends» | depends on the kind | the box's name reads "UPS: which kind?" | = |
| «three» | three kinds | three empty tabs in the top lane (types' set) (drawn whole) | = |

Motion: the trace is the one mover; each problem draws on its name; b6 answers all five in the same picture.
Phone: zone names at y 428, a 97.5 pitch from x 75; subs y 388; effects y 470 / 496. No CoreSW ever goes dark while a UPS is drawn.
### 7 · types — Three kinds of UPS (`ups-types`, new; AcDc, PowerPath, KindTabs)
Set from frame 1: problems' three empty tabs in the top lane, and AcDc's two empty cards (desktop x 60–390 and 570–900, y 100–300, the inverter slot x 405–555, y
166–234 between them; phone y 96–250 and 410–564, inverter slot y 300–360). **AC and DC are told apart by the wire's SHAPE, never by dots:** AC = a moving sine line "∿", DC = a
flat line "⎓". Dots mean power arriving, always toward CoreSW. Every PowerPath segment carries a small ∿ or ⎓ badge.

b0 SAY: "Inside, a UPS has a translation problem. The wall gives AC, alternating current: the electricity reverses direction many times a second. A battery gives DC, direct current: it flows one way. And your equipment's plug expects AC."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «translation» | a translation problem | a "?" in the inverter slot | = |
| «AC» | the wall gives AC | card 1 "Wall: AC", an outlet glyph | = |
| «reverses» | reverses direction | card 1's sine line draws and keeps moving | = |
| «battery» | a battery | card 2's battery glyph | = |
| «DC» | gives DC | card 2 "Battery: DC" | = |
| «one» | flows one way | card 2's flat line draws | = |
| «plug» | the plug expects AC | a plug glyph (480, 380), "needs AC" (480, 436) (drawn whole) | (440, 330) / (440, 380) |

b1 SAY: "So a UPS needs an inverter: a circuit that turns the battery's DC back into AC. And two questions tell the three kinds of UPS apart: what does it do about bad voltage, and when does that inverter do the work?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «inverter» | an inverter | the "?" becomes a box "inverter" | = |
| «turns» | DC back into AC | a flat line grows from card 2 into the box and comes out as a sine line to the plug (1.0 s) | = |
| «three» | three kinds | the three tabs glow in turn | = |
| «voltage» | bad voltage | question tag 1 "bad voltage?" with a wavy-level glyph by the wall card | under card 1 |
| «when» | when it works | question tag 2 "when?" with a clock glyph on the inverter | = |

b2 SAY: "The simplest is standby, also called offline. Normally, the equipment runs straight from the wall, while the battery just stays charged. It can't correct a sag. If the voltage drops too far, or the power fails, the UPS switches over to the battery and the inverter. That switch takes a few milliseconds."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «standby» | standby | the cards fade (0.4 s), PowerPath draws; tab 1 "standby" | = |
| «offline» | also called offline | the tab's sub "= offline" | (270, 84) |
| «straight» | straight from the wall | dots flow wall → direct path → CoreSW | the left column |
| «charged» | the battery stays charged | a trickle wall → "charger" → battery | = |
| «fails» | the power fails | the wall goes dark, the direct path stops | = |
| «switches» | the UPS switches over | the switch arm swings to the lower path (0.3 s) | = |
| «inverter» | battery and inverter | dots flow battery → "inverter" → CoreSW | = |
| «few» | a few milliseconds | "gap: a few ms" (840, 340) (drawn whole) | (330, 516) start |

b3 SAY: "Next, line-interactive. It's like standby, with one addition: automatic voltage regulation. In a sag or a brownout, it boosts the low voltage. If the voltage is high, it trims it. And it does that without using the battery. In a blackout, it still switches, in a few milliseconds."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «line-interactive» | line-interactive | tab 2; the wall returns; the switch arm swings back; the gap tag fades | = |
| «regulation» | voltage regulation | a box "voltage" / "regulation (AVR)" lands on the direct path (x 370–590, y 164–232) | x 56–206, y 304–362, "voltage" / "reg. (AVR)" |
| «boosts» | boosts low voltage | a sagging level enters the box and leaves level (0.8 s) | = |
| «trims» | trims high voltage | a high level enters and leaves level | = |
| «without» | without the battery | "not used" beside the battery, which stays full | (440, 406) |
| «blackout» | in a blackout | the wall goes dark; that tag fades | = |
| «switches» | it still switches | the arm swings; dots flow from the battery | = |
| «few» | a few milliseconds | "gap: a few ms" again (drawn whole) | = |

b4 SAY: "The third is online, also called double conversion. Here the equipment always runs from the inverter. AC from the wall becomes DC, and the inverter turns that back into fresh AC. Two conversions, all day long. The equipment never sees the wall power directly, so a sag or a brownout out there doesn't reach it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «online» | online | tab 3; the wall returns; the gap tag fades | = |
| «double» | double conversion | the tab's sub "= double conversion" | (270, 84) |
| «always» | always from the inverter | the direct path and the switch fade to a ghost | = |
| «becomes» | AC becomes DC | the first box now reads "AC → DC"; ∿ enters, ⎓ leaves | = |
| «turns» | back into fresh AC | "inverter": ⎓ enters, a clean ∿ leaves to CoreSW | = |
| «Two» | two conversions | badges "1" and "2" on the two boxes | = |
| «never» | never sees the wall | a dashed divider fills only the gap where the direct path was (x 480, y 150–280), neutral ✕ on its ghost; the converter path stays clear | x 131, y 290–380 |

b5 SAY: "So when the wall fails, nothing has to switch. The battery simply takes over feeding the same inverter. Transfer time: none. If you keep one fact about online, keep that one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fails» | the wall fails | the wall goes dark | = |
| «battery» | the battery takes over | dots battery → inverter without a break | = |
| «same» | the same inverter | the inverter box glows | = |
| «none» | transfer time: none | "gap: none" at CoreSW | = |
| «fact» | one fact to keep | the tag pulses | = |

b6 SAY: "Here's my question. Standby and line-interactive both leave a gap of a few milliseconds. Is that gap long enough to restart CoreSW?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | PowerPath dims to 35% except CoreSW, which gets a "?" and a small reservoir (a level bar in its power supply) | PowerPath goes to 0; CoreSW alone, centre (270, 190), 138 × 52, name (270, 248); reservoir x 190–350, y 272–296; "?" (270, 330) |
| «gap» | a gap | the ruler, row 1: a hair-thin tick, "a few ms" (band y 452–516; builder settles with the preview) | tick x 40, y 406–432; "a few ms" (56, 424) start |
| «restart» | restart CoreSW? | CoreSW's outline pulses (drawn whole) | = |

b7 SAY: "Usually not. Most power supplies hold enough charge to ride through a few milliseconds. What they can't ride through is a whole second, which is what hit the MDF. Comparing the gap with what a power supply can hold: that's how you choose a UPS."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Usually» | usually not | the "?" becomes "✓ rides through" | (270, 330) |
| «charge» | power supplies hold charge | the reservoir drains a little and refills | = |
| «can't→cant7» | can't ride through | the reservoir drains further, amber | = |
| «second» | a whole second | ruler row 2: a long bar "1 s" ending in an arrowhead INSIDE the frame, "not to scale"; the reservoir empties | "1 s" (40, 480) start, bar y 492–520 |
| «hit» | what hit the MDF | "our blink" on that bar | (270, 552) |
| «weighed» | weighed the gap | the thin tick glows | = |
| «hold#2→hold7k2» | what a supply can hold | the reservoir glows | = |
| «exactly» | how to choose a UPS | the ✓ pulses | = |

b8 SAY: "So match the kind to the job, because the price climbs with the protection. Standby: single PCs and home equipment. Line-interactive: network closets and small server racks, like ours. Online: data centers, equipment that can't take even a flicker, or a place where the power is often poor."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «match» | match kind to job | PowerPath and the ruler fade; the tabs glide to x 186 / 480 / 774 over three empty JobCards, 280 wide | cards x 24–516, y 84 / 268 / 452, 168 tall, text from x 200 |
| «price» | the price climbs | one, two, three coins on the cards | = |
| «PCs» | single PCs | card 1: a PC and a house, "PCs, home" | = |
| «closets» | network closets | card 2: a rack, "closets, small racks" | = |
| «ours» | like ours | card 2 gets "our MDF" | = |
| «data» | data centers | card 3: a row of racks, "data centers" | = |
| «flicker» | can't take a flicker | card 3's second line "no flicker allowed" | = |
| «poor» | poor power | card 3's third line "poor power" (drawn whole) | = |

b9 SAY: "On the exam: line-interactive adds voltage regulation, but still switches to battery in an outage. Online, or double conversion, always runs from its inverter, so there's no transfer time."
- PIN (exam, narrated; `page: 'ups'`).

Motion: the path the dots take is the mover; the parts keep one position across the three kinds.
Phone: PowerPath is vertical: from the wall down to y 184, split left (direct, regulator) and right (charger, battery, inverter), rejoin at y 488; the inverter box x 310–430, y 412–468 with
"inverter" (370, 436) and "DC → AC" (370, 459).

### 8 · size — VA, watts, and headroom (`ups-size`, new; TwinDials, CartHall, RatingBar, SumList)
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
| «first» | capacity first | dial 1 glows (drawn whole) | = |

b1 SAY: "Before the label, three words you'll hear for the rest of today. Picture a hallway, and boxes to deliver. Watts are how many boxes arrive each minute. That's the work that gets done. Volts are how many boxes fit on one cart. And amps, the current, are how many carts roll by each minute."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | three words | the dials fade; three empty slots "watts", "volts", "amps" start (80, 370 / 408 / 446) | start (40, 370 / 420 / 470) |
| «hallway» | a hallway | CartHall draws (x 80–880, y 130–330) | x 24–516, y 110–330 |
| «boxes» | boxes to deliver | an empty shelf at the far end | = |
| «Watts» | watts = boxes a minute | 12 boxes land on the shelf; "watts = boxes a minute: 12" | = |
| «work» | the work that gets done | the shelf glows | = |
| «Volts» | volts = boxes per cart | one cart fills with 3 boxes; "volts = boxes per cart: 3" | = |
| «amps» | amps = carts a minute | 4 carts roll in a row; "amps = carts a minute: 4" | = |
| «current» | the current | "(the current)" joins that line | = |

b2 SAY: "Now the label. It gives capacity twice: in VA, and in watts. VA, volt-amperes, is volts times amps, so it counts everything the UPS has to deliver: every cart in the hallway, and everything on it. That's called apparent power, so tie those two together: VA, apparent."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «label» | the label | a rating label card "UPS" (desktop y 84–150, right of the hallway's title lane) with two blank lines; the three slots shrink to one line | builder settles with the preview: card in y 340–400, slots fade first |
| «VA» | in VA | line 1 "VA" | = |
| «watts» | in watts | line 2 "watts" | = |
| «times» | volts times amps | "VA = volts × amps" (y 180) | = |
| «everything» | everything it delivers | RatingBar's outline draws under the hallway, full width | = |
| «cart» | every cart | ten carts are now in the hallway and all glow, "10 carts × 3 boxes" | = |
| «apparent» | apparent power | the bar's label "VA: apparent power" types | = |
| «tie» | tie them together | a bracket joins "VA" and "apparent" | = |

b3 SAY: "If every box got delivered, those two would be the same number. But some of those carts come back still full. That part only goes back and forth, without doing useful work. What really gets delivered is the real power, in watts, and it's a bit lower. This is the slippery part of the whole class, so if you keep one thing, keep this: size by watts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «carts» | some of those carts | one cart in the ten lights amber | = |
| «full» | come back still full | it rolls back with its three boxes on it | = |
| «forth» | back and forth | the bar's last tenth splits off and hatches; hollow dots shuttle inside it only | = |
| «work» | no useful work | "no useful work" over the hatch | (500, 262) end |
| «delivered» | what really gets delivered | the other nine carts unload, "9 of 10 delivered" | = |
| «real» | the real power | the rest of the bar fills solid, "watts: real power" | = |
| «lower» | a bit lower | the solid part's end marker glows (drawn whole) | = |

b4 SAY: "Watts divided by VA is called the power factor. Take a UPS rated at fifteen hundred VA, with a power factor of zero point nine. Fifteen hundred, times zero point nine, is thirteen hundred fifty watts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «factor» | power factor | the hallway fades, its last line staying: "9 of 10 → 0.9"; "power factor = W ÷ VA" types under the label card | = |
| «hundred» | 1,500 VA | "no useful work" fades; the outline's end reads "1,500 VA" | = |
| «zero» | 0.9 | "× 0.9" beside it | = |
| «times» | times 0.9 | the hatch glows | = |
| «thirteen» | 1,350 W | the solid part's end reads "1,350 W" (drawn whole) | = |

b5 SAY: "Your equipment's load adds up in watts, so size by watts. Here's the trap. Plug fourteen hundred watts into that UPS. Fourteen hundred is less than fifteen hundred, so it looks fine. But it's more than thirteen fifty. The UPS is overloaded, and it can shut itself off."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «size» | size by watts | "size by watts" under "1,350 W" | (500, 380) end |
| «trap» | the trap | the formula lines fade; "1,500 VA" steps left with a thin leader to the bar's end | (440, 262) end |
| «Plug» | 1,400 W | the load draws as its OWN bar on top, same scale, growing to 1,400 (y 222–244), "load 1,400 W" | y 250–272; label (500, 222) end; rating bar and labels move down 14 (builder settles) |
| «less» | less than 1,500 | the "1,500 VA" end glows; "looks fine?" (amber) | (40, 222) start |
| «more» | more than 1,350 | the "1,350 W" end glows; "looks fine?" fades | = |
| «overloaded» | overloaded | the part past 1,350 turns red, "overloaded" | (500, 196) end |
| «shut» | it can shut off | the label card's lamp goes dark (drawn whole) | = |

b6 SAY: "Now size one for IDF-2, the closet upstairs. Step one: add up the load. The PoE switch planned for it, including the power it sends out, is about four hundred watts. Fiber transceivers and fans, about twenty. Total: four hundred twenty."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «IDF-2» | IDF-2 | the bars and the label fade; "IDF-2" (56, 110); SumList's frame at left, a small closet at right | (24, 96); closet above the list |
| «add» | step 1: add up | step 1 "add up the load" | = |
| «switch» | the PoE switch | a switch in the closet | = |
| «planned» | planned for it | a tag "planned" on it | = |
| «power» | the power it sends out | bolts leave its ports | = |
| «hundred» | 400 W | "switch + PoE: 400 W" | = |
| «transceivers» | transceivers and fans | two transceivers and a fan land beside it; "transceivers + fans: 20 W" | = |
| «Total» | total | the sum "420 W" (drawn whole) | = |

b7 SAY: "Step two: headroom, so the UPS never runs flat out, and there's space for one more device. We want four hundred twenty to be only eighty percent of the rating. Eighty percent of what number? To find it, divide by zero point eight: five hundred twenty-five watts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headroom» | headroom | step 2 "add headroom" | = |
| «space» | space for one more | a ghost device beside the switch | = |
| «four» | 420 W | a RatingBar in the band; "420 W" fills it part way | y 470–560 |
| «eighty» | only 80% of the rating | the 80% line draws exactly at the fill's end | = |
| «what» | of what number? | the bar's end shows "? W" | = |
| «divide» | divide by 0.8 | "420 ÷ 0.8" types | = |
| «five» | 525 W | the "?" becomes "525 W" (drawn whole) | = |

b8 SAY: "Step three: choose one with at least that many watts. A UPS rated one thousand VA, nine hundred watts, line-interactive, covers it, with room to grow."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «choose» | step 3: choose | step 3 "choose: 525 W or more" | = |
| «thousand» | 1,000 VA | the 80% line fades; the outline stretches, "1,000 VA" ABOVE its end | = |
| «hundred» | 900 W | the solid part's end "900 W" UNDER the bar; a marker "525 W needed" stays inside the solid part | = |
| «line-interactive» | line-interactive | step 3's second line "line-interactive" | = |
| «covers» | covers it | ✓ on the 525 W marker | = |
| «room» | room to grow | the free part between 525 and 900 W glows and the ghost device slides into it (drawn whole) | = |

Motion: the hallway carries b1–b3, one bar b2–b5, one sum b6–b8; no two scales on screen together.
Phone: the label lane is above the bar for VA, below for watts; "1,350 W" (454, 352).

### 9 · runtime — How long it lasts (`ups-runtime`, new; RuntimeChart, BridgePic)
Set from frame 1: RuntimeChart's axes (desktop x 100–460, y 110–400; phone x 80–500, y 100–360; minutes 0–24 up, load along, full load at desktop x 460) and, on the
desktop, a UPS battery at (700, 230) with two plugs in it.

b0 SAY: "Now the other number, runtime: how long the battery lasts. It depends on the load: more load, less time. Every extra plug drains it sooner."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «runtime» | runtime | the axis label "minutes" glows | = |
| «load» | depends on the load | the axis label "load" glows | = |
| «more» | more load, less time | the curve draws, falling (1.0 s), a dot riding down it | = |
| «extra» | every extra plug | more plugs join the battery and it drains faster | the dot slides on down the curve |

b1 SAY: "And doubling the load does worse than halve the time. Say a different UPS runs a closet for twenty minutes at half load. At full load, you'd expect ten. You might get about eight, because a battery gives less energy in total when it drains fast."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «worse» | worse than half | the curve pulses along its steep part | = |
| «different» | a different UPS | the battery at right becomes two, "half load" and "full load" | under the chart |
| «twenty» | 20 min at half load | a dot ON the curve at half load, "20 min" | (300, 129) start |
| «ten» | you'd expect ten | a short amber dashed segment runs from that dot to a hollow dot at full load, "10?" | (500, 216) end |
| «eight» | about eight | the solid dot ON the curve at full load, "8 min" | (500, 301) end |
| «energy» | less energy in total | the full-load battery stops with some charge stranded in it | = |
| «fast» | drains fast | its drain replays (drawn whole) | = |

b2 SAY: "You don't have to calculate it. The manufacturer publishes a runtime chart for each model, and you read it at your load. For IDF-2's UPS, at four hundred twenty watts, that's roughly ten to fifteen minutes. Need longer? Pick a model that takes extra battery packs."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «calculate» | don't calculate | the amber segment, both dots, both numbers AND both batteries fade; the bare curve stays at 35%, "every model has its own curve" | = |
| «chart» | the maker's chart | a paper sheet "runtime chart" slides in at x 580–900, y 120–300 | x 24–516, y 404–548 |
| «IDF-2's→idf2» | IDF-2's UPS | the sheet's tag "IDF-2: 1,000 VA / 900 W" | = |
| «twenty» | 420 W | its row "420 W" highlights; the other rows are plain grey bars, no numbers | = |
| «fifteen» | 10–15 minutes | "≈ 10–15 min" types in that row | = |
| «longer» | need longer? | a second battery clips on under the sheet (0.4 s) | strip y 562–606 |
| «extra» | extra packs | its label "extra battery pack" (drawn whole) | = |

b3 SAY: "Ten minutes sounds short, until you see the job. A UPS is a bridge. It carries you through a short outage. It holds until headquarters' generator starts, usually within a minute. Or it gives servers time to shut down cleanly."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «job» | the job | chart and sheet fade; BridgePic: the near bank "power on" x 60–220, y 110–430, "outage" (400, 96), three empty far banks x 620–900, y 110 / 222 / 334 (96 tall) | three full-width rows, x 24–516, y 84–250 / 266–432 / 448–614 |
| «bridge» | a bridge | deck 1 starts across the gap | = |
| «short#2→short3k2» | a short outage | deck 1 lands: "power returns" | end (500, row) |
| «generator» | the generator | deck 2 lands on a generator, "generator ≈ 1 min" | = |
| «servers» | servers | deck 3 lands on AuthServer | = |
| «cleanly» | a clean shutdown | "clean shutdown ✓" (drawn whole) | = |

b4 SAY: "Two habits. Give the UPS a network management card, so it can send alerts by SNMP or email, and tell servers to shut down. And batteries wear out, so test them, and plan to replace them every three to five years."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «card» | a management card | BridgePic fades (0.4 s); a UPS x 100–380, y 170–330; a card slides into it | UPS (270, 190) |
| «SNMP» | SNMP or email | an alert chip travels to a bell (660, 160) (0.8 s) | bell (90, 190), "alerts" |
| «servers» | tell servers | a second chip goes to AuthServer (660, 320) | (450, 190), "shut down" |
| «wear» | batteries wear out | the battery glyph fades by a third | (110, 440) |
| «test» | test them | "test ✓" on it | = |
| «plan» | plan to replace them | a calendar (170, 440) | beside the battery |
| «three» | three to five years | "replace: every 3–5 years" (210, 446) start (drawn whole) | (516, 446) end |

Motion: the curve, then three decks that all STAY, then the alert chips.
Phone: chart, then sheet under it; three bridge rows, never swapped in place.

### 10 · blink — The blink, again (`blink-again`, new; SumList, RatingBar × 2, MdfMap)
Set from frame 1: SumList's empty frame at left (desktop x 60–420, y 90–330; phone x 24–516, y 80–260), title "MDF load"; DockChip "Dana · if the power
blinks?" (phone: end x 516). Desktop right half: the outlines of WLC1 (560, 130), CoreSW (560, 210), AuthServer (560, 300), the desk phone (800, 140) and the LAPs (800, 230).

b0 SAY: "Now let's fix the MDF. Here are its planning figures. CoreSW and everything it powers: five hundred twenty watts. WLC1: sixty. AuthServer: three hundred fifty. Total: nine hundred thirty watts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fix» | fix the MDF | the DockChip pulses | = |
| «planning» | planning figures | the title's sub "planning figures" | = |
| «CoreSW» | CoreSW + PoE | row 1 "CoreSW + PoE"; at right CoreSW lights, bolts run to the phone and the LAPs | the list's glyphs carry it |
| «five» | 520 W | "520 W" | = |
| «sixty» | WLC1 60 W | row 2 "WLC1 · 60 W"; WLC1 lights | = |
| «three» | AuthServer 350 W | row 3 "AuthServer · 350 W"; AuthServer lights | = |
| «Total» | total | the rule and "930 W" (count-up 0.6 s) | = |

b1 SAY: "Before I pick one, you try. The UPS we chose for IDF-2 was rated one thousand VA. Nine hundred thirty is less than one thousand. Would the same model work here?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «try» | you try | a "?" pulses on the total | = |
| «chose» | IDF-2's UPS | the load picture fades; RatingBar 1 draws at full width (x 120–840 = 0–1,000 VA, y 386–420), "IDF-2's model" | x 40–500, y 334–366 |
| «thousand» | 1,000 VA | its end "1,000 VA" | = |
| «Nine» | 930 | the load draws as its own bar on top (y 360–380) to 930 W (x 790) | y 308–328, x 468 |
| «same» | the same model? | a "?" at (880, 408) (drawn whole) | (270, 420) |

b2 SAY: "No. One thousand is the VA. The limit that counts is nine hundred watts, and our planned load is already past it, before we've added any headroom. If you checked the watts first, that's exactly the habit to keep."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «No» | no | the "?" becomes a neutral ✕ | = |
| «limit» | the real limit | the rating bar's solid part ends at "900 W" (x 768), under the bar | x 454 |
| «planned» | our planned load | the load bar glows, "planned load" | = |
| «past» | already past it | the load bar's overhang turns red, "over 900 W" | = |
| «headroom» | before any headroom | a dashed ghost "+ headroom" beyond the load bar | = |
| «watts#2→watts2k2» | check the watts first | "900 W" glows | = |
| «habit» | the habit to keep | "size by watts" pops (drawn whole) | = |

b3 SAY: "Add the headroom. Nine hundred thirty, divided by zero point eight, is about eleven hundred sixty-three watts. So take the next step up: fifteen hundred VA, thirteen hundred fifty watts, line-interactive."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headroom» | headroom | both bars, the ✕ and their tags fade OUT; "÷ 0.8" types under the total | = |
| «eleven» | ≈ 1,163 W | "≈ 1,163 W needed" | = |
| «step» | the next step up | RatingBar 2 draws (x 120–840 = 0–1,500 VA, y 386–420) | x 40–500, y 334–366 |
| «fifteen» | 1,500 VA | "1,500 VA" above its end | = |
| «thirteen» | 1,350 W | the solid end "1,350 W" under it; the "1,163 W" marker sits inside, ✓ | = |
| «line-interactive» | line-interactive | the bar's tag "line-interactive" (drawn whole) | = |

b4 SAY: "Now, blink the power again. The wall drops for one second. The UPS switches to its battery within a few milliseconds. CoreSW, WLC1, and AuthServer keep running. So PoE keeps flowing, the laptop stays on the Wi-Fi, and upstairs, Floor2PC still reaches its gateway. Total outage: zero."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «blink» | blink it again | list and bar fade (0.4 s); MdfMap draws at the open's exact coordinates with the UPS in its slot | = |
| «drops» | the wall drops | the lamp goes dark for 1.0 s, as in the open | = |
| «battery» | switches to battery | dots leave the UPS's battery | = |
| «CoreSW» | CoreSW | CoreSW ✓ | = |
| «AuthServer» | WLC1 and AuthServer | WLC1 ✓, AuthServer ✓ | = |
| «PoE→poe4» | PoE keeps flowing | the three bolts ride out to the phone and the LAPs | = |
| «laptop» | the laptop stays on | StaffLaptop's air link stays solid, ✓ | = |
| «Floor2PC» | Floor2PC upstairs | the open's packet leaves Floor2PC through IDF2SW | = |
| «gateway» | reaches its gateway | it lands on CoreSW with ✓ (drawn whole) | = |
| «zero» | total outage: zero | the stopwatch reads "outage: 0 s" (drawn whole; sfx chime) | x 24–166, beside the DockChip |

b5 SAY: "Dana's question, answered: the power blinks, and the clinic keeps working. One note. Five hundred twenty watts is a planning figure: it assumes the PoE ports fill up as the clinic grows. In Lab thirty-six, you'll read what CoreSW sends out today, a much smaller number, with show power inline."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «answered» | answered | the DockChip becomes "✓ Dana · keeps running"; the stopwatch fades | = |
| «working» | the clinic keeps working | the MDF outline glows | = |
| «planning» | a planning figure | "520 W = planning figure" under CoreSW's name | (270, 560) |
| «fill» | the ports fill up | ghost phones and access points light round CoreSW's ports | = |
| «thirty-six» | Lab thirty-six | LabStrip "Lab 36 · read the PoE load" | y 576–646 |
| «today» | what it sends out today | a small meter on CoreSW reads low | = |
| «show» | show power inline | the strip's sub "show power inline" (drawn whole) | = |

Motion: the load lights up, then one bar at a time, then the open's exact picture with the opposite ending.
Phone: SumList on top, one bar pair under it; MdfMap's phone layout for b4–b5; the stopwatch (24–166) and the DockChip (206–506) share the lane with 40 units between.
### 11 · pdu — Sharing power out (`pdu-grades`, new; PowerChain `row4`, PduCard × 4)
Set from frame 1: PowerChain `row4`: wall, UPS, an empty dashed slot, three device names (desktop y 130, x 110 / 330 / 560, names at (860, 92 / 142 / 192); phone y 116, x 52 / 160 /
284, names y 158, device names end (516, 92 / 124 / 156)); four empty dashed PduCard frames below (desktop 205 × 180 at y 250; phone 2 × 2, 238 × 168 from y 214 at a 180 pitch).

b0 SAY: "Next: sharing the power out. A PDU, or power distribution unit, is a strip of outlets mounted in the rack. One larger cable comes in from the UPS, and the rack's devices plug into the strip. Ours mounts upright, at the side, so it adds nothing to our fifteen U."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «PDU» | a PDU | the dashed slot turns solid, "PDU" | = |
| «distribution» | power distribution unit | "power distribution unit" types under it | (270, 186), one line |
| «outlets» | a strip of outlets | its outlets draw, left to right | = |
| «larger» | one larger cable from the UPS | the UPS → PDU cable draws, thick | = |
| «plug» | devices plug in | three thinner cables to the devices, dots flowing | = |
| «upright» | upright, at the side | card slot 1 briefly shows a small rack with the PDU as a thin vertical strip beside its rails | the same slot |
| «fifteen» | adds nothing to 15U | "15U ✓" on that little rack (drawn whole) | = |

b1 SAY: "You've met PDU before, as protocol data unit. Same letters, different thing, so let the question's context tell you. And don't mix it up with the UPS. The UPS has a battery. The PDU only shares power out."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «protocol» | protocol data unit | the little rack and the long name fade; an envelope ghosts in over the PDU, "protocol data unit" | = |
| «different» | a different thing | a neutral ✕ on the ghost | = |
| «context» | the context tells you | the ghost fades | = |
| «mix» | don't mix it up | a "≠" lands between the UPS and the PDU | = |
| «battery» | the UPS has a battery | the UPS's battery glyph glows, tag "battery" | (160, 184) |
| «shares» | the PDU shares | the PDU's three cables glow, tag "shares" (drawn whole) | (284, 184) |

b2 SAY: "PDUs come in four grades. Basic: outlets, and nothing else. Metered: it adds a display of the current, in amps, so you can see how close you are to the limit before you plug in one more device. We'll work out that limit in a few minutes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | four grades | the four card frames glow in turn | = |
| «Basic» | basic | card 1 "Basic": a strip of outlets | = |
| «Metered» | metered | card 2 "Metered": the same strip + an empty display | = |
| «amps» | the current, in amps | the display's needle swings to the middle, "amps" | = |
| «limit» | how close to the limit | a text-colored tick "limit" at the display's end, a bracket between needle and tick | = |
| «device» | one more device | a ghost plug hovers at the strip | = |
| «limit#2→limit2k2» | we'll work it out | a "?" on the limit tick | = |

b3 SAY: "Monitored: it sends those readings over the network. People mix those two up, so think of where you stand. Metered, you read at the rack. Monitored, you read from your desk, and it can send you alerts. And switched: you can turn each outlet off and on from somewhere else."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Monitored» | monitored | the "?" and the ghost plug fade; card 3 "Monitored": strip, display + a network link | = |
| «mix» | people mix them up | cards 2 and 3 glow together | = |
| «stand» | where you stand | two footprints appear, one under each card | = |
| «rack» | metered: at the rack | card 2's sub "read at the rack", a person beside the strip | sub only |
| «desk» | monitored: from your desk | card 3's sub "read at your desk", a desk at the link's end | sub only |
| «alerts» | it can send alerts | a bell chip leaves along the link | = |
| «switched» | switched | card 4 "Switched": a toggle on each outlet | = |
| «off» | off and on | one toggle flips off, then on | = |

b4 SAY: "Why pay for switched? A device freezes at two in the morning. From home, you turn its outlet off, then on again, and it restarts. And after a long outage, it can bring outlets back one by one, so all those start-up currents don't hit the circuit at once."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «pay» | why pay for it | cards 1–3 dim to 35% | = |
| «freezes» | a device freezes | AuthServer in the chain gets an amber "frozen" tag | (516, 182) end |
| «home» | from home | a house with a laptop in the band, a link to card 4 | band |
| «off» | outlet off | AuthServer goes dark | = |
| «restarts» | it restarts | AuthServer lights ✓, "frozen" fades | = |
| «outage» | after a long outage | the UPS's battery empties first, THEN all three devices go dark; the house leaves; a strip chart draws in the band (x 300–900, y 452–512) | x 200–340, y 596–640 |
| «one» | one by one | three low steps, one as each device lights (0.5 s apart) | = |
| «start-up» | the start-up currents | a tall ghost spike "all at once" draws beside them (0.6 s) | x 418–442, y 576–626, text (430, 646) |
| «once» | not at once | a neutral ✕ on the spike (drawn whole) | = |

b5 SAY: "For the MDF, metered makes sense: anybody can check the load before adding equipment. Switched is worth it if you want those remote restarts. You'll choose one in Lab thirty-six, and say why."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «metered» | metered for the MDF | the strip chart fades; card 2 to full, "MDF ✓" | = |
| «check» | check the load first | its needle swings again | = |
| «Switched» | switched is worth it if | card 4 to full | = |
| «remote» | remote restarts | its sub "remote restarts" | = |
| «choose» | you'll choose one | LabStrip "Lab 36 · pick a PDU, and say why" | y 576–646 |

Motion: the chain fills, then one part added per card; the frozen device's restart.
Phone: cards 2 × 2, one-word titles, a picture and one short sub each.

### 12 · amps — The second number: how many amps? (`amps-rule`, new; CircuitPic, CartHall, AmpGauge)
Set from frame 1: DockChip "2 · how many amps?"; CircuitPic: an electrical panel with six breakers (desktop x 60–220, y 110–380; phone x 170–370, y 90–270), three outlets (desktop x 500 / 680 /
860, y 170; phone y 470, x 110 / 270 / 430), a device waiting under each (desktop y 330; phone y 580). No wire yet.

b0 SAY: "Second number: amps. A circuit is one set of wires, from the building's electrical panel to a group of outlets. In the panel, each circuit has a breaker. If too much current flows, the breaker cuts the power, so the wires don't overheat. People say it trips."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «amps» | amps | the DockChip pulses | = |
| «circuit» | a circuit | the wire draws from panel to outlets (0.8 s) | = |
| «electrical» | the electrical panel | the panel glows, "panel" | (400, 130) start |
| «outlets» | a group of outlets | the three outlets light | = |
| «breaker» | a breaker | one breaker in the panel lights, "breaker" | (400, 190) start |
| «much» | too much current | the devices plug in one by one; the wire's dots crowd and it warms (amber) | = |
| «cuts» | cuts the power | the breaker flips; the dots stop | = |
| «overheat» | so wires don't overheat | the amber fades from the wire | = |
| «trips» | it trips | "tripped" on the breaker (drawn whole) | (400, 220) start |

b1 SAY: "Three numbers describe the power load, and you've already met them. Back to the hallway. Watts are the boxes that arrive each minute. Volts are how many fit on one cart. And amps, the current, are the carts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «load» | the power load | CircuitPic fades; title "power load", three empty slots start (80, 370 / 408 / 446) | (40, 370 / 420 / 470) |
| «hallway» | back to the hallway | CartHall draws, 4 carts × 3 boxes (size b1's picture) | = |
| «Watts» | watts = boxes a minute | "watts = boxes a minute: 12" | = |
| «Volts» | volts = boxes per cart | "volts = boxes per cart: 3" | = |
| «amps» | amps, the current | "amps = carts a minute: 4" | = |
| «carts» | the carts | the four carts glow (drawn whole) | = |

b2 SAY: "So amps equals watts divided by volts. And the hallway is the wire. What crowds it is the carts, not the boxes. In a real wire, that crowding makes heat, and the breaker is the door that shuts before it gets too hot."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «equals» | the formula | "amps = watts ÷ volts" types large (480, 502) | (270, 560) |
| «divided» | divided | "12 ÷ 3 = 4" lands beside it | (270, 596) |
| «hallway» | the hallway is the wire | "= the wire" on the hallway | = |
| «carts» | carts crowd it | more carts squeeze in | = |
| «heat» | crowding makes heat | the floor warms amber | = |
| «door» | the breaker is the door | a door at the hall's start swings shut, "= the breaker" | = |

b3 SAY: "How full is too full? Hours near full load heat the wires and the breaker itself. So American electrical code holds a continuous load, one that runs for three hours or more, to eighty percent of the breaker's rating. Network gear runs around the clock, so that's us."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «full» | how full | CartHall and the slots fade, the formula stays small; AmpGauge's frame for a 20 A breaker (y 200, x 120–840) | y 190, x 40–470 |
| «Hours» | hours near full load | the fill creeps to the end; a clock turns | = |
| «heat» | heats wires and breaker | the gauge's top end and the breaker glyph warm amber | = |
| «code» | U.S. electrical code | "U.S.: National Electrical Code" | one line |
| «three» | three hours or more | "3 h or more = continuous" | = |
| «eighty» | 80% | the 80% line draws; the part above it hatches; the fill backs down to the line | = |
| «clock» | around the clock | the clock glyph spins a full turn; "network gear" (drawn whole) | = |

b4 SAY: "So a twenty amp circuit can carry sixteen amps all day. A fifteen amp circuit, twelve. You met eighty percent at the UPS, but there it was good planning, and here it's the electrical code. There, you divided, to find a size. Here, you multiply, to find a limit."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twenty» | a 20 A circuit | gauge 1's end "20 A" | = |
| «sixteen» | sixteen | its line "16 A" | = |
| «fifteen» | a 15 A circuit | gauge 2 (y 310), end "15 A" | y 320 |
| «twelve» | twelve | its line "12 A" | = |
| «UPS» | the UPS's 80% | b3's tags fade; two short cards under the gauges, left one headed "UPS" | stacked, y 430 / 530 |
| «planning» | good planning | left card "good planning" | = |
| «code» | the electrical code | right card "breaker: electrical code" | = |
| «divided» | you divided: a size | left card "load ÷ 0.8 = size to buy" | = |
| «multiply» | you multiply: a limit | right card "rating × 0.8 = limit" | = |

b5 SAY: "Now the MDF. Facilities offers one circuit: one hundred twenty volts, fifteen amps. The load is nine hundred thirty watts. Here's my question: how many amps is that, and does it fit?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «MDF» | the MDF | gauge 1 and both cards fade; gauge 2 slides up to y 200, "MDF circuit" | = |
| «volts» | 120 V, 15 A | "· 120 V · 15 A" joins the tag | (40, 150) start |
| «thirty» | 930 W | "930 W" in the calculation row (y 340) | y 330 |
| «many» | how many amps | "930 ÷ 120 = ?" | = |
| «fit» | does it fit? | a "?" above the gauge (drawn whole) | = |

b6 SAY: "Nine hundred thirty, divided by one hundred twenty, is seven point seven five amps. The limit is twelve, not fifteen, and seven point seven five is about sixty-five percent of it. It fits. Always compare with twelve. The exam will offer you fifteen."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «divided» | 930 ÷ 120 | the row's two numbers glow | = |
| «seven» | 7.75 A | "= 7.75 A" types; the fill grows to 7.75 A | = |
| «twelve» | the limit is 12 | the 12 A line glows | = |
| «sixty-five» | about 65% | "≈ 65% of 12 A" | (270, 370) |
| «fits» | it fits | ✓; the "?" fades | = |
| «compared» | compared with twelve | the DockChip becomes "✓ 2 · 7.75 A of 12 A" (sfx tick) | = |

b7 SAY: "Watch out for a load just under the breaker's number. Fifteen hundred sixty watts on that same circuit is thirteen amps. It's under fifteen, so it looks fine. It's over twelve, so it isn't."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Watch» | watch out | the 7.75 A fill fades to an outline; "≈ 65% of 12 A" and the ✓ fade; "what if" (amber) | (516, 150) end |
| «sixty» | 1,560 W | "1,560 ÷ 120" replaces the calculation | = |
| «thirteen» | thirteen amps | the amber fill grows to 13 A, "13 A" under the bar | (413, 250) |
| «under#2→under7k2» | under fifteen | the 15 A end glows; "looks fine?" end (840, 166) | (500, 278) end |
| «over» | over twelve | the hatch between 12 and 15 glows; "over the limit" (768, 292) replaces "looks fine?" | (500, 278) end |

b8 SAY: "One piece of small print, and it can wait. Strictly, the current is VA divided by volts, so it's slightly higher than what we worked out. That's another reason to keep the margin. On the exam, use watts divided by volts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «print» | small print | the what-if fades; the 7.75 A fill returns | = |
| «VA» | VA ÷ volts | "strictly: VA ÷ volts" in the band | y 600 |
| «higher» | slightly higher | a thin hatched sliver on the fill, no number | = |
| «margin» | the margin | the space up to 12 A glows | = |
| «exam» | on the exam | "exam: watts ÷ volts" replaces the band line | = |

Motion: the wire fills, the hallway crowds, then one gauge, one number at a time.
Phone: gauges x 40–470; limits above the bar, loads under it; the calculation row at size 24.

### 13 · volts — Higher voltage, fewer amps (`volts-higher`, new; OutletRow, AmpGauge, CartHall `pair`)
Set from frame 1: amps' gauge for a 20 A circuit with its 80% line (desktop y 200; phone y 190) and the formula "amps = watts ÷ volts" under it.

b0 SAY: "That's half of today's class, and most of its arithmetic. You've turned a list of devices into watts, a UPS, and amps. Now, what if a rack needs more watts than its circuit allows? Amps are watts divided by volts. So there's another way to bring the amps down: raise the volts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «half» | half-time | a "half-time ✓" pill in the top lane for 2.5 s | = |
| «arithmetic» | the arithmetic | chips "✓ 1  ✓ Dana  ✓ 2" under the pill | = |
| «more» | more than it allows | the gauge's fill pushes past the 80% line (amber) | = |
| «divided» | watts divided by volts | the formula glows | = |
| «down» | bring the amps down | "amps" in it shrinks and the fill draws back (drawn whole) | = |
| «raise» | raise the volts | "volts" in it grows (drawn whole) | = |

b1 SAY: "A standard American office outlet gives one hundred twenty volts. Data centers and bigger racks there often use two hundred eight, common in commercial buildings. Most of the world uses two hundred thirty to two hundred forty."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «outlet» | an office outlet | gauge and formula fade; plate 1 of OutletRow (x 200 / 480 / 760, y 200), sub "U.S. offices" | x 100 / 270 / 440, y 170 |
| «twenty» | 120 V | "120 V"; under it one cart with 3 boxes (y 410) | y 440 |
| «Data» | data centers | plate 2 with a rack glyph | = |
| «eight» | 208 V | "208 V"; a cart with 5 boxes | = |
| «commercial» | commercial buildings | plate 2's sub "U.S. commercial" | two lines |
| «world» | most of the world | plate 3 with a globe | = |
| «thirty» | 230–240 V | "230–240 V"; a cart with 6 boxes | = |

b2 SAY: "Take a bigger rack, not one of ours: twenty-four hundred watts, on a twenty amp circuit. At one hundred twenty volts, that's twenty amps, and the limit is sixteen. It's over. Hold it there for hours, and the breaker heats up and can trip, even though nothing is broken."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «bigger» | not one of ours | the plates and carts fade; "bigger rack" start (56, 110) | (24, 96) start |
| «twenty-four» | 2,400 W | "· 2,400 W" joins the tag | = |
| «circuit» | a 20 A circuit | AmpGauge 1 "20 A" (y 204–240) | y 192–226 |
| «volts» | at 120 V | "2,400 ÷ 120" (120, 190) start | (40, 180) start |
| «amps» | twenty amps | the fill runs to 20 A, "= 20 A" | = |
| «sixteen» | the limit is sixteen | the 16 A line glows | = |
| «over» | it's over | the part past 16 A turns red (a named fault) | = |
| «hours» | for hours | a clock turns; the breaker glyph at the gauge's end warms amber | = |
| «trip» | can trip | the glyph flips | = |

b3 SAY: "Now at two hundred eight volts, still on a twenty amp circuit. Bigger carts, the same boxes. Twenty-four hundred divided by two hundred eight is about eleven and a half amps. That's about seventy-two percent of the limit. It fits."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eight» | at 208 V | AmpGauge 2 (y 324–360), "20 A · 208 V" | y 322–356 |
| «carts» | bigger carts | CartHall `pair`, lane 1: "120 V" (40, 436), **20 carts × 3 boxes** (y 414–446, pitch 36) | "120 V: 20 carts, 3 boxes each" (40, 456), two rows of 10, y 464–488 / 492–516, pitch 46 |
| «same» | the same boxes | lane 2: "208 V" (40, 486), **12 carts × 5 boxes** (y 462–496, pitch 60); "60 boxes = 60 boxes" | (40, 546), two rows of 6, y 554–580 / 584–610, pitch 76; "the same 60 boxes" (270, 638) |
| «divided» | 2,400 ÷ 208 | "2,400 ÷ 208" over gauge 2 | (40, 310) start |
| «eleven» | about 11.5 A | the fill runs to 11.5 A, "≈ 11.5 A" (535, 384) | (250, 382) |
| «seventy-two» | about 72% | "≈ 72% of 16 A" (720, 384) | (420, 382) |
| «fits» | it fits | ✓ (drawn whole) | = |

b4 SAY: "Notice what didn't change. The watts are the same, so the heat in the room is the same too. Only the amps went down, and that's why a higher voltage fits more equipment on one circuit."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «watts» | the same watts | "2,400" pulses in both calculation lines | = |
| «heat» | the same heat | equal heat waves UNDER each bar at the left (x 130–220), tag "heat in the room" | builder settles with the preview |
| «amps» | only the amps | a bracket between the two fills' ends (y 270–278, x 535–800), "fewer amps" | (378, 272) |
| «more» | room for more | the free part of gauge 2 up to 16 A glows | = |

b5 SAY: "Can you just plug in at two hundred eight? Most IT power supplies are auto-ranging. They accept anything from about one hundred to two hundred forty volts. Most, not all, so read the label first."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «plug» | just plug in? | the carts fade; a power supply's label card slides into the band | = |
| «auto-ranging» | auto-ranging | the label's tag "auto-ranging" | = |
| «hundred#2→hundred5k2» | 100 to 240 V | the label's line "INPUT 100–240 V" | = |
| «Most#2→most5k2» | most, not all | a second, amber label "INPUT 115 V" beside it | under it |
| «label» | read the label | a magnifier over the input line (drawn whole) | = |

b6 SAY: "The other fix stays at one hundred twenty volts: split the load across two twenty amp circuits, about ten amps each. That fits too. But it isn't a backup, and that's the next trap."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «stays» | stay at 120 V | the labels, the bracket, the heat waves and both calculations fade; gauge 1's breaker resets and its red clears; gauge 2 empties, "20 A · 120 V" | = |
| «split» | split the load | half of gauge 1's fill slides across to gauge 2 (0.8 s) | = |
| «ten» | about ten amps each | "1,200 ÷ 120 = 10 A" on both | = |
| «fits» | that fits too | ✓ on both | = |
| «backup» | not a backup | "backup?" between the gauges | = |

Motion: the fills are the movers; the carts show the same 60 boxes twice.
Phone: gauges x 40–470, the calculation above each, the carts under them.

### 14 · feeds — A and B feeds (`ab-feeds`, new; FeedPair)
Set from frame 1: FeedPair's right end only: a server with two power supply sockets (desktop x 700–890, y 200–320; phone x 120–420, y 440–540); two empty lanes (desktop y 170 / 350, nodes x 130 / 320 /
510; phone columns x 150 / 390, nodes y 130 / 214 / 296).

b0 SAY: "Many switches and servers have two power supplies, called PSUs. If one supply dies, the other carries the device. So where do you plug them in?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | two power supplies | both PSUs light | = |
| «PSUs» | PSUs | "PSU 1", "PSU 2" | = |
| «dies» | one dies | PSU 1 goes dark with a red ✕; the server stays lit | = |
| «carries» | the other carries it | dots flow from PSU 2 into the server | = |
| «plug» | where to plug in | two loose cords hang from the PSUs, "?" (drawn whole) | = |

b1 SAY: "Most people plug both into the same PDU, because it's right there. That covers a dead supply. It doesn't cover the PDU itself, or the UPS behind it. And if the breaker trips, the UPS only buys you minutes. Then both supplies go dark together."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «same» | the same PDU | PSU 1 recovers; one lane draws at mid height: breaker → UPS → PDU; both cords plug into it | one column at x 270 |
| «covers» | covers a dead supply | ✓ on the PSUs | = |
| «itself» | not the PDU itself | the PDU glows amber | = |
| «UPS» | nor the UPS behind it | the UPS glows amber | = |
| «breaker» | if the breaker trips | the breaker flips; the UPS switches to its battery; the server stays lit | = |
| «minutes» | the UPS buys minutes | the battery drains (0.8 s), "minutes" | = |
| «dark» | both go dark together | PDU, both PSUs and the server go dark (drawn whole) | = |

b2 SAY: "So each supply goes to a different PDU, on a different circuit, and ideally behind a different UPS. Those two paths are called the A feed and the B feed. Lose a PDU, a UPS, or a whole circuit on one side, and the device keeps running on the other."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «different» | a different PDU | the single lane fades; two PDUs, one in each lane; one cord to each | two columns |
| «circuit» | a different circuit | two breakers | = |
| «UPS» | a different UPS | two UPSs, "ideally" | (290, 220) |
| «paths» | two paths | dots flow in both lanes | = |
| «feed» | the A feed | "A feed" (50, 120) start | (150, 96) |
| «feed#2→feed2k2» | the B feed | "B feed" (50, 300) start | (390, 96) |
| «Lose» | lose a PDU | lane A's PDU goes dark, and PSU 1 with it | = |
| «circuit#2→circuit2k2» | or a whole circuit | lane A's UPS, then its breaker, go dark too | = |
| «running» | keeps running | the server stays lit ✓ on lane B (drawn whole) | = |

b3 SAY: "Now go back to that split. No UPS this time, just the two circuits, with every device plugged into both: ten amps on each. One breaker trips, and all twenty amps land on the other. That's well over its limit of sixteen, so it heats up, and it can trip too. Then everything goes dark. That was sharing a load, not redundancy."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «split» | back to the split | lanes light again and the two UPS boxes fade out; "bigger rack at 120 V, no UPS"; the server's tag "the whole rack, two cords each" | = |
| «ten» | ten amps on each | each breaker reads "10 A" | (180, 136) / (420, 126) start |
| «trips» | one breaker trips | breaker A flips; its lane goes dark | = |
| «twenty» | all twenty amps | breaker B climbs to "20 A" (0.6 s) | = |
| «sixteen» | its limit is sixteen | "max 16 A" under the reading, which turns red | (420, 150) start |
| «heats» | it heats up | breaker B warms amber (1.0 s); a clock turns | = |
| «trips#2→trips3k2» | in time it trips too | breaker B flips (sfx buzz) | = |
| «dark» | everything dark | lane B and the server go dark | = |
| «sharing» | sharing a load | "load sharing ≠ redundancy" | y 600 |

b4 SAY: "For true A and B feeds, each circuit must be able to carry the whole load alone. At two hundred eight volts, that rack draws about eleven and a half amps, and either twenty amp circuit can carry that by itself."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «true» | true A and B feeds | "load sharing ≠ redundancy" fades; everything lights again (still no UPS boxes) | = |
| «each» | each circuit | both lanes glow in turn | = |
| «whole» | carry the whole load | the rule card "each feed: the whole load, alone" (480, 490) | y 600 |
| «eight» | at 208 V | the tag changes to "bigger rack at 208 V, no UPS" | = |
| «eleven» | about 11.5 A | breaker A flips; breaker B reads "≈ 11.5 A" | = |
| «either» | either can carry it | ✓ under 16 A on breaker B; the server stays lit | = |

b5 SAY: "And our MDF? Facilities offered one circuit, so it has no A and B feeds. The UPS covers the short outages. But if that breaker trips and stays off, the battery only buys minutes. That's fine for now. A second circuit, and equipment with two power supplies, is what Dana will ask for next."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «MDF» | our MDF | the rule card and lane B fade; lane A becomes breaker → UPS → PDU → CoreSW, "MDF: one circuit" | one column |
| «no» | no A and B feeds | "A feed" fades; lane B's place stays a dashed outline | = |
| «covers» | the UPS covers short outages | the lane blinks; the UPS holds it lit ✓ | = |
| «trips» | the breaker trips | the breaker flips; the battery starts to drain | = |
| «minutes» | only minutes | "minutes" on the battery | = |
| «next» | the next thing to ask for | "a second circuit?" types in the dashed lane B | = |

b6 SAY: "On the exam: amps equals watts divided by volts. Keep a continuous load within eighty percent of the breaker: sixteen amps on a twenty amp circuit, twelve on a fifteen. Two power supplies go to separate PDUs, on separate circuits."
- PIN (exam, narrated; `page: 'power'`).

Motion: breakers flipping and the light following; one path fails per beat.
Phone: two vertical lanes, breaker at the top, the server at the bottom; readings stacked beside each breaker.

### 15 · heat — The third number: BTUs (`heat-btu`, new; HeatRows, FacForm)
Set from frame 1: DockChip "3 · how many BTU/h?"; CoreSW with its power cord (desktop (110, 290); phone (390, 130)) and an empty air-conditioner outline (desktop (320, 140); phone (130, 120)); HeatRows' four
row slots at right (desktop start (460, 160 / 220 / 280 / 340); phone start (40, 316 / 368 / 420 / 498)).

b0 SAY: "Third number: heat. Last class you saw that every watt a device uses ends up as heat in the room. Cooling is often sold in BTUs per hour. A BTU, a British thermal unit, is just an amount of heat."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «heat» | heat | the DockChip pulses | = |
| «watt» | every watt | dots run up the cord into CoreSW | = |
| «ends» | ends up as heat | they leave its back as rising heat waves (y 190–262) | = |
| «Cooling» | cooling | the air conditioner lights and draws the waves in | = |
| «BTUs» | BTUs per hour | "BTU/h" (320, 188) | (130, 164) |
| «thermal» | British thermal unit | "British thermal unit" (320, 214) | (130, 190) |

b1 SAY: "One watt makes about three point four one BTUs per hour. So one thousand watts makes about thirty-four hundred. That's the number to remember: roughly three point four."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «One» | one watt | row 1 "1 W" | = |
| «point» | 3.41 | "→ 3.41 BTU/h" | = |
| «thousand» | 1,000 W | row 2 "1,000 W" | = |
| «thirty-four» | about 3,400 | "→ ≈ 3,400 BTU/h" | = |
| «remember» | the number to keep | "× 3.4" pops large (250, 372) | (150, 256) |

b2 SAY: "Try the bigger rack first. Twenty-four hundred watts, times three point four one, is about eighty-two hundred BTUs per hour. So the cooling has to be able to remove at least that much."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «bigger» | the bigger rack | row 3 "bigger rack: 2,400 W", in grey (not ours) | = |
| «times» | times 3.41 | "× 3.4" glows | = |
| «eighty-two» | about 8,200 | "→ ≈ 8,200 BTU/h" | = |
| «cooling» | the cooling | the air conditioner glows | = |
| «remove» | cooling must remove it | the air conditioner carries a bigger wave off | = |

b3 SAY: "Now the MDF. Nine hundred thirty watts makes about thirty-two hundred. That's an overestimate, because CoreSW's PoE power turns into heat out at the phone and the access points, so it's a safe number. Third number, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «MDF» | the MDF | row 4 "MDF: 930 W" | = |
| «thirty-two» | about 3,200 | "→ ≈ 3,200 BTU/h" | = |
| «overestimate» | an overestimate | "overestimate = safe" under row 4 | = |
| «PoE→poe3» | the PoE power | a bolt leaves CoreSW along a cable | = |
| «phone» | heat out at the phone and APs | a phone (80, 450) and an access point (180, 450) give off two small heat waves | (330, 232) / (440, 232) |
| «safe» | a safe number | the tag gets ✓ | = |
| «done» | third number done | the DockChip becomes "✓ 3 · ≈ 3,200 BTU/h" (drawn whole; sfx tick) | = |

b4 SAY: "That's why the power plan and the cooling plan are made together: add a device to one, and you've added heat to the other. The form is full. But a full form doesn't keep the room healthy, so next, the air."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «power» | the power plan | the rows fade; a sheet "power plan" | stacked |
| «cooling» | the cooling plan | a second sheet "cooling plan" beside it | under it |
| «together» | made together | a clip joins the two sheets | = |
| «device» | add a device | a device lands on the power sheet | = |
| «added» | added heat | a heat wave appears on the cooling sheet | = |
| «form» | the form is full | the sheets fade; FacForm full size, four values and ✓ | = |
| «healthy» | a healthy room | the form dims to 40%; a thermometer rises beside it | lying flat under it, y 590–640 |
| «air» | next, the air | the thermometer's column moves (drawn whole) | = |

Motion: watts in, heat out; the last row is ours. Phone: pictures on top (y 90–260), rows under them, each one line.

### 16 · temp — Where to measure, and how warm (`temp-intake`, new; RackSide (Part 1's), RangeBar)
Set from frame 1: Part 1's **RackSide** (front left, back right), CoreSW and AuthServer in it, straight chevrons in at the front, wavy ones out at the back.
**The door and its thermostat stand OUTSIDE both aisles.** Desktop: RackSide with an `x0, x1, y0, y1` override (cold zone 60–240, rack 250–470, hot zone 480–680, y 84–330), zone texts "cold" / "hot"; thermostat (740, 170), label
(740, 220), door x 810–880, y 150–330. Phone: RackSide at its own x range, `y0: 150, y1: 340`, zone names y 328; a strip above it with the door (470, 106), the thermostat (430, 106) and "thermostat by the door" (404, 112) end. RangeBar's
empty frame below (desktop y 430–460, x 100–860; phone y 450–478, x 40–500).

b0 SAY: "So where do you measure the temperature? Most people look at the thermostat by the door. But the switch doesn't breathe the air by the door."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «measure» | where to measure | a loose sensor dot with a "?" hovers over the rack | = |
| «thermostat» | the thermostat | the sensor drops onto the thermostat by the door, amber | = |
| «breathe» | the switch breathes | the switch's intake arrows brighten | = |
| «door#2→door0k2» | not the door's air | a neutral ✕ on the thermostat's sensor (drawn whole) | = |

b1 SAY: "Measure at the air intake: the front, for most devices. That's the air the equipment actually gets. Don't judge by the hot aisle: it's supposed to be hot. And that's why, last class, a switch with its ports in the hot aisle had to be the port-side exhaust model."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «intake» | the air intake | the sensor moves to the rack's cold side and sticks, ✓ | = |
| «front» | the front | "intake" | (87, 262) |
| «gets» | the air it gets | cool chevrons pass the sensor into the rack | = |
| «hot» | not the hot aisle | the hot zone's name glows amber | = |
| «supposed» | supposed to be hot | "always" / "warm" in the hot zone | (453, 262 / 286) |
| «switch» | a top-of-rack switch | it slides into the top slot, ports to the hot side | = |
| «ports» | its ports in the hot aisle | its air leaves at the ports | = |
| «exhaust» | port-side exhaust | "port-side exhaust ✓" end (680, 356), below the drawing (drawn whole) | (270, 366) |

b2 SAY: "The range to memorize is about eighteen to twenty-seven degrees Celsius: a cool room, to a warm summer's day. That's sixty-four to eighty-one Fahrenheit. It comes from ASHRAE, the heating and cooling engineers' society."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «range» | the range | the top-of-rack switch and its tag fade; the RangeBar's scale draws | = |
| «eighteen» | 18 °C | the band's left edge "18 °C" | (145, 502) |
| «twenty-seven» | 27 °C | the band fills to "27 °C" | (263, 502) |
| «cool» | a cool room | a sweater glyph over the left edge | = |
| «warm» | a warm summer's day | a sun glyph over the right edge | = |
| «sixty-four» | 64–81 °F | "64–81 °F" under the band | (204, 530) |
| «ASHRAE» | ASHRAE | "ASHRAE guideline" at the bar's right | (40, 366) start |

b3 SAY: "A bit warmer for a short time is usually fine. But running hot shortens a device's life, and past its own limit, it slows itself down, or shuts off."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «warmer» | a bit warmer | the glyphs and "64–81 °F" fade; a pointer moves just past 27 (amber) | = |
| «shortens» | shortens its life | the pointer climbs on; the switch drawing fades a little | = |
| «limit» | past its limit | the pointer reaches the end zone "device limit" | = |
| «slows» | slows down | the switch's dots crawl | = |
| «shuts» | or shuts off | the switch goes dark, red "off" (drawn whole) | = |

b4 SAY: "Sensors turn that into an early warning. Put them at the rack intakes, and let them report to your monitoring system, often over SNMP. In Lab thirty-seven, you'll plan a warning at twenty-seven degrees, and a critical alert at about thirty-two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Sensors» | sensors | two sensor dots appear | = |
| «early» | an early warning | the pointer returns to the band; the switch lights again; "device limit" fades | = |
| «Put» | at the rack intakes | the dots stick to the two intakes | = |
| «report» | report | a chip rides from a sensor to a bell (0.8 s) | = |
| «SNMP» | over SNMP | the chip's label "SNMP" | = |
| «thirty-seven» | Lab thirty-seven | "Lab 37" (100, 418) start | (40, 412) start |
| «warning#2→warn27» | warning at 27 | flag "warning" at 27 | (252, 438) end |
| «critical» | critical at about 32 | flag "critical ≈ 32 °C" | (329, 412) start |

b5 SAY: "And it pays. A failing air conditioner is far cheaper to catch at twenty-eight degrees than at forty. And add a sensor for water, under the MDF's rack, because a leak makes no noise."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «failing» | a failing air conditioner | the cool chevrons stop; the "critical" flag and "Lab 37" fade; the pointer starts to climb | = |
| «twenty-eight» | caught at 28 °C | it trips the warning flag and stops: "28 °C: caught ✓" (491, 392) | (277, 534) |
| «forty» | not at forty | a ghost pointer "40 °C" (751, 392) | (434, 438) |
| «water» | a sensor for water | a drop sensor under the rack | = |
| «leak» | a leak | a small puddle reaches it; the bell rings (drawn whole) | = |

Motion: the sensor moves once, then the pointer is the only mover.
Phone: door strip, RackSide, then the RangeBar with its flags on two lanes.
### 17 · humidity — Too dry, too damp (`humidity-range`, new; StaticPic, DewPic, RangeBar)
Set from frame 1: two empty picture frames (desktop x 80–420 and 540–880, y 90–330; phone x 24–262 and 278–516, y 90–296) and RangeBar `rh` 0–100% below (desktop y 430–460, x 120–840; phone y
450–478, x 40–500), empty.

b0 SAY: "Now humidity. Relative humidity is how full the air is of moisture, compared with the most it could hold at that temperature. And here's the wrong instinct: electronics hate water, so the drier, the better."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «full» | how full of moisture | a narrow glass between the frames (x 440–490) fills part way | at y 380 |
| «most» | the most it could hold | the glass's rim line glows, "100%" above | = |
| «temperature» | at that temperature | a small thermometer beside the glass (x 505–525) | = |
| «instinct» | the wrong instinct | the glass fades; the RangeBar's pointer runs toward 0% (amber) | = |
| «drier» | the drier, the better | "drier = better?" (drawn whole) | = |

b1 SAY: "It isn't. In dry air, static charge builds up on people and surfaces, instead of draining away. Then you touch a component, and it discharges. That's ESD, electrostatic discharge, and it can damage the part."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «isn't» | it isn't | the tag gets a neutral ✕ | = |
| «builds» | charge builds up | left frame: a hand; small charge marks gather on it | = |
| «touch» | you touch a component | the hand moves to a module | = |
| «discharges» | it discharges | a spark jumps | = |
| «ESD» | ESD | "ESD" under the frame | (143, 326) |
| «electrostatic» | electrostatic discharge | "electrostatic discharge" under it | two lines, y 350 / 374 |
| «damage» | damages the part | an amber crack on the module (drawn whole) | = |

b2 SAY: "At the other end, very moist air leaves water on anything cool enough, like a cold glass on a summer day. That's condensation, and over time, metal corrodes. The temperature where it starts is called the dew point."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «moist» | very moist air | the pointer runs toward 100%; right frame fills with haze | = |
| «water» | leaves water | drops form on a cool metal panel | = |
| «glass» | a cold glass | a cold glass beside the panel, drops running down it | = |
| «condensation» | condensation | "condensation" under the frame | (397, 326) |
| «corrodes» | metal corrodes | the glass fades; a rust patch grows on the panel | = |
| «called» | the dew point | a small thermometer beside the panel, "dew point" (drawn whole) | = |

b3 SAY: "So aim for the middle: roughly forty to sixty percent. Newer ASHRAE guidance is wider, and it's written with dew points. That can wait. The exam's idea is: not too dry, not too damp."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «middle» | the middle | the pointer settles at 50% | = |
| «forty» | 40% | the band's left edge "40%" | (224, 502) |
| «sixty» | to 60% | the band fills to "60%" | (316, 502) |
| «wider» | wider guidance | a thin dashed band, wider on both sides | = |
| «wait» | that can wait | the dashed band fades | = |
| «dry» | not too dry | "ESD" under the left end (drawn whole) | (60, 502) |
| «damp» | not too damp | "condensation" under the right end (drawn whole) | (440, 502) |

b4 SAY: "Try two readings. It's January, the room reads twenty-two percent, and people get shocks when they touch the rack. Too dry, so raise the humidity, with a humidifier. Another room reads eighty-five percent. Too damp, so dry the air, before condensation and corrosion set in."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «January» | January | a snowflake by the bar | = |
| «twenty-two» | 22% | the pointer drops to "22%" (amber, y 418) | y 438 |
| «shocks» | shocks | the left frame's spark replays | = |
| «raise» | raise the humidity | an arrow from 22% up into the band, "raise it" | (182, 412) |
| «humidifier» | with a humidifier | a humidifier puffs in the left frame | = |
| «eighty-five» | 85% | the pointer jumps to "85%" (amber) | y 438 |
| «air» | dry the air | an arrow from 85% back into the band, "dry it" | builder settles with the preview |
| «condensation» | before condensation | the right frame's haze clears | = |

Motion: the pointer is the thread; each end wakes its own picture. Phone: pictures side by side, 238 wide.

### 18 · closet — The summer closet (`summer-closet`, new; ClosetView, RangeBar × 2 small)
Set from frame 1: ClosetView: the sunny room, the shared wall and the closet with IDF-2's cabinet, its switch and UPS (desktop: room x 60–170, wall 170–182, closet 182–500, y 90–440; phone: room 24–140, wall, closet 152–516, y 80–340);
two empty reading cards at right (desktop x 560–900, y 110–240 and 270–400; phone x 24–516, y 360–480 and 496–616).

b0 SAY: "Let me give you a real case, with both problems at once. IDF-2's closet shares a wall with a sunny room that faces west. On the first hot afternoon, its switch logs a temperature warning."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «IDF-2's→idf0» | IDF-2's closet | the closet's label "IDF-2" | = |
| «sunny» | a sunny room | the sun lights the room through its window | = |
| «west» | faces west | the window's tag "west"; the shared wall warms (amber) | = |
| «hot» | the first hot afternoon | heat waves cross the wall into the closet | = |
| «warning» | a temperature warning | a bell chip pops off the switch (drawn whole) | = |

b1 SAY: "You read two numbers at the switch: thirty-one degrees at the intake, and twenty-five percent humidity. Which one is wrong? Both. Thirty-one is over twenty-seven. Twenty-five is under forty."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-one» | 31 °C | card 1: a small temperature RangeBar, pointer at "31 °C" | = |
| «twenty-five» | 25% | card 2: a small humidity RangeBar, pointer at "25%" | = |
| «Both» | both | both pointers turn amber | = |
| «over» | over 27 | card 1's band edge "27 °C" lights | = |
| «under» | under forty | card 2's band edge "40%" lights (drawn whole) | = |

b2 SAY: "For the heat: the vent isn't enough by itself, so add a small extraction fan, to carry out what the switch and the UPS give off. And for next time, a sensor at the intake, with an alert at twenty-seven degrees."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «vent» | the vent isn't enough | the vent (low in the closet's right wall, in the drawing from frame 1) glows, and only a little warm air leaves | = |
| «fan» | an extraction fan | a fan spins high in the wall; the heat waves leave through it; card 1's pointer slides back toward the band | = |
| «switch» | the switch and UPS | their heat waves join the stream | = |
| «sensor» | a sensor | a sensor dot at the intake | = |
| «alert» | an alert at 27 | "alert: 27 °C"; card 1 ✓ (drawn whole) | = |

b3 SAY: "For the dry air, the answer is the one you just learned: raise the humidity. Until it's back up, anyone who works inside wears an anti-static wrist strap. It drains the charge safely to ground before they touch a part."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «dry» | the dry air | card 2 glows | = |
| «raise» | raise the humidity | card 2: an arrow from 25% up into the band | = |
| «Until» | until it's back up | the pointer starts to creep along the arrow | = |
| «strap» | a wrist strap | a hand with a strap and cord at the cabinet | = |
| «drains» | drains the charge | charge marks run down the cord | = |
| «ground» | to ground | the ground symbol at its end lights | = |
| «touch» | before they touch a part | the hand reaches the module, no spark; card 2 ✓ (drawn whole) | = |

b4 SAY: "Every one of those fixes depends on hearing about the problem. So what if the closet goes silent? In Lab thirty-seven, you cut IDF-2's backbone. Its own messages can't get out, but CoreSW reports the dead link to MonitorServer, so you find out from your desk."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «silent» | goes silent | the cards fade; a column draws: IDF2SW (640, 130), CoreSW (640, 250), MonitorServer (640, 370) | a row: (80, 470), (260, 470), (440, 466) |
| «thirty-seven» | Lab thirty-seven | "Lab 37" | (40, 384) start |
| «cut» | cut the backbone | the IDF2SW – CoreSW link breaks (red ✕) | = |
| «messages» | its messages can't get out | a log chip from IDF2SW stops at the break | = |
| «reports» | CoreSW reports | a chip "Gi0/2 down" rides CoreSW → MonitorServer (0.9 s) | ABOVE the link, y 408–438 |
| «find» | you find out | ✓ and a bell on MonitorServer | = |
| «desk» | from your desk | a desk glyph beside it (drawn whole) | = |

Motion: heat in through the wall, then out through the fan; charge down the cord; then one log chip.
Phone: ClosetView on top, the cards (then the three devices) under it.

### 19 · detect — What a fire needs, and who notices first (`fire-triangle`, new; FireTri, Room)
Set from frame 1: FireTri's outline, three empty sides, a small flame outline inside (desktop centred at (480, 270), side 260; phone (270, 230), side 220).

b0 SAY: "Last topic: fire. A fire needs three things: heat, fuel, and oxygen. Take one of them away, and it goes out. That's the idea behind fire suppression, and behind everything we'll use to put one out."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fire» | fire | the flame lights | = |
| «heat» | heat | side 1 "heat" | = |
| «fuel» | fuel | side 2 "fuel" | = |
| «oxygen» | oxygen | side 3 "oxygen" | = |
| «away» | take one away | one side slides off; the flame dies | = |
| «suppression» | fire suppression | the title "fire suppression" types; the side returns | = |

b1 SAY: "Water takes away the heat. Some gases lower the oxygen. Others soak up the heat, without any water at all. You'll meet both kinds in a few minutes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Water» | water | the triangle slides to x 270; a drop points at "heat" | the drop under the triangle |
| «gases» | some gases | a cylinder points at "oxygen" | = |
| «Others» | others | a second cylinder points at "heat" | = |
| «without» | without water | the drop fades from "heat"; the cylinder stays | = |
| «both» | both kinds | both cylinders dim to 35% | = |

b2 SAY: "But noticing comes first. Smoke detectors are standard. Equipment rooms often add an aspirating detector. It keeps drawing in air through small pipes, and can smell an overheating cable long before there are flames."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «noticing» | noticing first | the triangle fades; Room (`mdf`) draws: rack x 280–440, door x 830–886, y 190–420 | rack x 130–240, door x 446–500 |
| «Smoke» | smoke detectors | a round detector on the ceiling | = |
| «aspirating» | an aspirating detector | a box on the wall (110, 180), "aspirating" | (64, 170), "air sampling" |
| «pipes» | small pipes | thin pipes with holes run along the ceiling; air dots drift in | = |
| «overheating» | an overheating cable | one cable in the rack glows amber, a wisp rises into a pipe | = |
| «long» | long before | the box rings (sfx tick) | = |

b3 SAY: "By the door, an EPO button: emergency power off. It cuts all the power to the room, the UPS included, so firefighters aren't facing live equipment. And next to it, a handheld extinguisher, but only the right kind."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «EPO» | an EPO button | a covered button (800, 220), "EPO" end (774, 216) | (420, 170), text end (394, 166) |
| «emergency» | emergency power off | "emergency power off" end (774, 240) | two lines, y 190 / 212 |
| «cuts» | cuts all power | the rack goes dark (by design: neutral) and stays dark | = |
| «included» | the UPS included | the UPS's battery glyph in it goes dark too | = |
| «firefighters» | firefighters | a helmet steps in at the door | = |
| «handheld» | an extinguisher | an extinguisher (800, 330), its label blank | (420, 300) |

b4 SAY: "American extinguishers come in classes, and the one to memorize is C: live electrical equipment. Think C for current. The rest you only need to recognize: A, paper and wood. B, flammable liquids. D, burning metals. K, cooking oil. So by this door: carbon dioxide, or a clean agent, a gas that leaves nothing behind. Never aim water at live equipment."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «American» | American extinguishers | "U.S. classes" over the tile band | = |
| «classes» | classes | five empty class tiles (y 434–512) | y 414–516 / 524–626, three + two |
| «paper» | A: paper and wood | tile A, "paper, wood" | words at tile top + 90 |
| «liquids» | B: liquids | tile B, "liquids" | = |
| «electrical» | C: electrical | tile C, a bolt | = |
| «current» | C for current | "C = current" | = |
| «metals» | D: burning metals | tile D, "metals" | = |
| «cooking» | K: cooking oil | tile K, "cooking oil" | = |
| «here» | here: class C | the extinguisher's label becomes "C"; the other tiles dim | = |
| «dioxide» | CO₂ or clean agent | "CO₂ / clean agent" beside the extinguisher, end (774, 336) | in the empty sixth cell: "CO₂ or" / "clean agent" (435, 562 / 586) |
| «Never» | never water | a drop with a neutral ✕ | (435, 618) |

Motion: one object lands per word; the overheating cable is the scene's small story. Phone: the room above, the tiles in two rows.

### 20 · sprinklers — Four kinds of sprinkler (`sprinkler-types`, new; PipeRig `four` / `test`)
Set from frame 1: PipeRig `four`: four empty rigs, each a ceiling pipe with one or two heads over a small rack (desktop 205 wide at x 40 / 265 / 490 / 715, y 90–430; phone 2 × 2, 238 × 214, from y 76 at
a 284 pitch), names blank. Rigs not being taught sit at 50%.

b0 SAY: "The building already has sprinklers. And yes, that's water, right after I said never. But a sprinkler is the last line of defense: it's there to save the building, and the people in it. So Dana asks: are ordinary ones good enough for the MDF? There are four types. What separates them is what has to happen before water comes out."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «sprinklers» | sprinklers | the four pipes draw | = |
| «never» | right after I said never | detect's crossed-out drop returns small, "by hand: never" | = |
| «last» | the last line of defense | a tag "last line" on the pipes | = |
| «save» | save the building | a building outline glows round the pipes | = |
| «people» | and the people | two people inside it | = |
| «enough» | good enough for the MDF? | the drop, building and people fade; the TopChip "good enough for the MDF?" | = |
| «four» | four types | the four frames glow in turn (no numerals) | = |
| «before» | before water comes out | a drop with "?" hovers under each head (drawn whole) | = |

b1 SAY: "Wet pipe. The pipes are always full of water. Each head has a small bulb that breaks in the heat, and that one head opens. Just that head, not the whole ceiling, whatever the movies show."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Wet» | wet pipe | rig 1's name; the "?" drops fade | = |
| «full» | full of water | its pipe fills with hatching along its length (0.8 s) | = |
| «bulb» | a small bulb | head 1's bulb glows, a flame under it | = |
| «opens» | that head opens | water falls from head 1 only | = |
| «Just» | just that head | head 2 stays shut, ✓ | = |
| «movies» | not as in the movies | the flame is out (drawn whole) | = |

b2 SAY: "It's the simplest, and the fastest. But if a ladder knocks a head, or a pipe cracks, the water comes straight out onto your rack, with no fire at all."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fastest» | the fastest | rig 1's sub "fast, simple" | = |
| «ladder» | a ladder knocks it | a ladder tips against head 2 | = |
| «cracks» | or a pipe cracks | a crack mark on the pipe | = |
| «straight» | water onto the rack | water pours from head 2 onto the rack; red "soaked" | = |
| «fire» | no fire | "no fire" (drawn whole) | = |

b3 SAY: "Dry pipe. Here the pipes hold air under pressure. When a head opens, the air escapes first, and then water flows in. It's made for unheated spaces, where a water-filled pipe would freeze. The price is a short delay."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Dry» | dry pipe | rig 2's name; rig 1 dims | = |
| «air» | air under pressure | air dots fill its pipe | = |
| «opens» | a head opens | its head opens over a flame | = |
| «escapes» | the air escapes | the dots stream out (0.6 s) | = |
| «flows» | water flows in | water follows along the pipe and falls | = |
| «freeze» | would freeze | a snowflake INSIDE the rig | = |
| «price» | the price: a delay | sub "freezing spaces · short delay" | two lines |

b4 SAY: "And here's the trap. Dry pipe doesn't protect your rack from an accident. Knock that head, and the air escapes, and the water still comes. It guards against freezing, not against mistakes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «trap» | the trap | rig 2 resets: air in the pipe, no flame | = |
| «Knock» | knock that head | the ladder tips against its head | = |
| «escapes» | the air escapes | the dots stream out | = |
| «still» | water still comes | water falls on the rack; red "soaked" | = |
| «guards» | guards against freezing | the snowflake ✓ | = |
| «mistakes» | not against mistakes | the ladder ✕ (drawn whole) | = |

b5 SAY: "Pre-action fixes exactly that. The pipes stay dry until a detector raises an alarm. Only then does water fill the pipes. And even then, it comes out only where a head has opened."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Pre-action» | pre-action | rig 3's name; rig 2 dims | = |
| «dry» | the pipes stay dry | its pipe stays empty behind a closed valve | = |
| «detector» | a detector | a detector on its ceiling rings, badge "1" | = |
| «fill» | water fills the pipes | the valve opens; the pipe fills (0.8 s) | = |
| «even» | even then | the full pipe holds; no drops | = |
| «comes» | comes out only where | a flame lights under the head | = |
| «head» | a head has opened | the bulb breaks, badge "2" (drawn whole) | = |
| «opened» | opened | water falls (drawn whole) | = |

b6 SAY: "So it needs two triggers. Test it. A false alarm by itself: the pipes fill, but every head is shut, so nothing comes out. A knocked head by itself: no alarm, so there's no water behind it. A real fire does both, and the water comes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | two triggers | `four` fades; PipeRig `test` draws: three pre-action rigs (x 50–310 / 350–610 / 650–910, y 90–410) | three rows, x 24–290, 170 tall at a 186 pitch from y 80 |
| «false» | a false alarm alone | rig 1's detector rings, "alarm only" | tags start x 306 |
| «fill» | the pipes fill | its pipe fills | = |
| «nothing» | nothing comes out | "no water out ✓" | = |
| «knocked» | a knocked head alone | rig 2's ladder tips, "knocked head only" | = |
| «behind» | no water behind it | its pipe is empty; "no water out ✓" | = |
| «real» | a real fire | rig 3's flame, "a real fire" | = |
| «both» | does both | both badges light and its pipe fills (0.5 s) | = |
| «water#2→water6k2» | the water comes | water falls (drawn whole) | = |

b7 SAY: "The last type is deluge. Every head is open all the time, so when the system triggers, water sprays from all of them at once. That's for high-hazard industrial areas. In a network room, it would soak everything."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «deluge» | deluge | `test` fades; `four` returns IDLE: rig 1 full, heads shut; rig 2 air; rig 3 valve closed; no ladder, no "soaked"; rig 4's name | = |
| «open» | every head open | its heads are drawn open | = |
| «sprays» | sprays at once | water falls from both heads together | = |
| «industrial» | industrial areas | a factory glyph, sub "industrial" | = |
| «soak» | soak everything | the rack under it "soaked" (amber: a what-if) (drawn whole) | = |

b8 SAY: "So here's Dana's answer. Wet pipe is fine for most of the building. For the MDF, one bump shouldn't be able to drown the core switch. That points to pre-action."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Wet» | wet pipe | rig 1 lights, "the building" | = |
| «MDF» | for the MDF | rig 3 lights, "the MDF" | = |
| «bump» | one bump | the ladder leans on rig 3's head; nothing falls | = |
| «core» | the core switch | the rack under rig 3 reads "CoreSW" ✓ | = |
| «points» | points to pre-action | the TopChip becomes "✓ MDF: pre-action" (drawn whole) | = |

Motion: water (or air) moving in one rig at a time; the ladder is the running "accident".
Phone: 2 × 2 rigs, names and subs under each; `test` as three rows with its tags to the right.

### 21 · agents — No water at all (`clean-agents`, new; Room `gas`, Room `mdf` / `idf2`, LabStrip)
Set from frame 1: Room `gas` (desktop x 230–730, y 90–430; phone x 24–516, y 80–330): the MDF as a closed room with its rack, two gas cylinders by the wall and a ceiling nozzle.

b0 SAY: "What if you want no water at all? Then it's a clean-agent system. It floods the room with a gas that puts the fire out, and leaves no water and no residue, so the equipment can often run again once the room is cleared."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «clean-agent» | a clean-agent system | the cylinders light, "clean agent" | = |
| «floods» | floods the room | haze spreads from the nozzle (1.2 s) | = |
| «puts» | puts the fire out | a small flame in the rack dies | = |
| «residue» | no water, no residue | the room slides left to x 60–560; "no water", "no residue" at right | under the room |
| «run» | often runs again | the haze clears; the rack's lights return | = |

b1 SAY: "There are two families, and recognizing the names is enough. Chemical agents mainly soak up the heat: FM-200, and FK-5-1-12, sold for years as Novec twelve thirty. The other family is inert gas, a gas that doesn't burn or react. Those are blends of nitrogen and argon that lower the oxygen, enough to stop a fire while people can still get out."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «families» | two families | the tags fade; two cards at right (x 600–920, y 100–240 / 260–430), empty | y 346–446 / 460–600 |
| «Chemical» | chemical | card 1 "Chemical" | = |
| «FM-200» | FM-200 | "FM-200" | = |
| «FK-5-1-12» | FK-5-1-12 | "FK-5-1-12 (Novec 1230)" | = |
| «inert» | inert gas | card 2 "Inert gas: doesn't react" | = |
| «nitrogen» | nitrogen and argon | "nitrogen + argon" | = |
| «lower» | lower the oxygen | an "O₂" bar dips, but not to zero | inside the room, x 476–494, y 130–290 |
| «people» | people can get out | the door is shut; a person walks to it, "✓ can still get out" (b2 shows the full order) | = |
| «names» | the names are enough | both cards get "recognize" (drawn whole) | = |

b2 SAY: "Two conditions come with it. The room has to be sealed, or the gas leaks away and the fire can come back. And an alarm sounds before the release, so people have time to leave."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «conditions» | two conditions | the cards fade; two numbered slots | = |
| «sealed» | sealed | the room's outline closes with a solid line; slot 1 "sealed room" | = |
| «leaks» | or the gas leaks | a what-if gap in the wall lets haze out (amber) | = |
| «alarm» | an alarm first | a bell rings; slot 2 "alarm, then gas" | = |
| «release» | before the release | a countdown ring runs by the nozzle (1.2 s) while the person walks out and the door shuts | = |

b3 SAY: "Two gases are usually the wrong answer for flooding a room. Halon damages the ozone layer, so it's no longer made, and old systems are being replaced. And carbon dioxide: a handheld extinguisher is fine, but flooding a room takes enough gas to harm people, so that's kept for unoccupied spaces."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «wrong» | two wrong answers | the slots fade; two one-line cards, empty; the room is clear again | = |
| «Halon» | halon | the cylinder's label reads "Halon", neutral ✕ | = |
| «ozone» | the ozone layer | a thin arc over the roof breaks up; card 1 "Halon: ozone, not made" | = |
| «replaced» | being replaced | the cylinder is wheeled out | = |
| «dioxide» | carbon dioxide | a new cylinder, "CO₂" | = |
| «handheld» | handheld is fine | a person with an extinguisher, ✓ | = |
| «harm» | flooding harms people | haze fills the room, tag "CO₂: too much to breathe", neutral ✕ on the person's outline (no O₂ bar: CO₂ itself is harmful) | = |
| «kept» | kept for unoccupied spaces | the person is gone; card 2 "CO₂ flooding: unoccupied only" (drawn whole) | = |

b4 SAY: "So, headquarters. The MDF gets a pre-action zone, an aspirating detector, a Class C extinguisher at the door, and an EPO button. IDF-2 is small, so it keeps the building's wet pipe, gets a smoke detector, and keeps stored boxes away from the cabinet. Boxes are fuel."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | headquarters | the room and cards fade; Room `mdf` (x 40–500) and Room `idf2` (x 540–920), y 90–430 | stacked, y 80–346 and y 376–596 |
| «pre-action» | pre-action zone | the MDF's pipe and head with badges 1 and 2 | = |
| «aspirating» | aspirating detector | detect's sampling pipes | = |
| «Class» | Class C extinguisher | the "C" extinguisher at the door | = |
| «EPO» | EPO button | the EPO button | = |
| «wet» | IDF-2: wet pipe | IDF-2's pipe, full | = |
| «smoke» | a smoke detector | its ceiling detector | = |
| «boxes» | boxes away | two boxes slide away from the cabinet | = |
| «fuel» | boxes are fuel | "fuel" on the boxes (drawn whole) | = |

b5 SAY: "So which one? Listen to the question. If it says no water at all, the answer is a clean agent. If sprinklers have to stay, but an accident mustn't soak the equipment, it's pre-action. For the MDF, either one is a good plan. In Lab thirty-seven, you'll write yours, and explain why."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «which» | which one? | the two rooms fade; two question cards side by side, empty | stacked |
| «no» | "no water at all" | card 1 "no water at all" | = |
| «clean» | a clean agent | card 1's answer: the gas cylinder, "clean agent" | = |
| «sprinklers» | sprinklers have to stay | card 2 "sprinklers required" | = |
| «accident» | but no accidents | "accidental release unlikely" joins card 2 | = |
| «pre-action» | pre-action | card 2's answer: badges 1 and 2, "pre-action" | = |
| «either» | either one for the MDF | ✓ "MDF" on both cards | = |
| «thirty-seven» | Lab thirty-seven | LabStrip "Lab 37 · fire plan for both closets" | y 606–650 |

b6 SAY: "On the exam: pre-action needs two triggers, a detector's alarm and an open head. Dry pipe is for places that freeze. Clean agents use no water. And for live electrical equipment, Class C."
- PIN (exam, narrated; `page: 'fire'`).

Motion: gas spreading and clearing in one room, then one item per word in the two real rooms.
Phone: the room on top (to y 330), cards under it.

### 22 · lookalikes — The look-alikes (`power-lookalikes`, new; PairPics)
Set from frame 1: six dashed pair cards (desktop 2 × 3, 420 × 128 from (50, 100), pitch 440 × 138; phone three at a time, 492 × 176 from y 86 at a 186 pitch, two pages), heading "Look-alikes". Every half
prints its NAME on its word (phone x 147 and 393, card top + 30; desktop the same lane), its small picture under it, one sub line per card (phone card top + 162).

b0 SAY: "Now the look-alikes, in pairs. UPS and PDU: one keeps the power on, the other shares it out. VA and watts: apparent power, and real power. Size by the watts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «UPS» | UPS | card 1 left "UPS": the battery box | = |
| «PDU» | PDU | card 1 right "PDU": the outlet strip | = |
| «keeps» | keeps it on / shares it | sub "keeps it on · shares it out" | = |
| «VA» | VA | card 2 left "VA": the bar with its hatched end | = |
| «watts» | watts | card 2 right "watts": the solid part | = |
| «Size» | size by watts | sub "size by watts" (drawn whole) | = |

b1 SAY: "Line-interactive and online: one switches to battery when it has to, the other always runs from its inverter. Dry pipe and pre-action: one guards against freezing, the other against accidents."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Line-interactive» | line-interactive | card 3 left "line-interactive": the switch arm | = |
| «online» | online | card 3 right "online": the unbroken path | = |
| «switches» | switches vs always | sub "small gap · no gap" | = |
| «always» | always the inverter | card 3's right half flows without a break | = |
| «Dry» | dry pipe | card 4 left "dry pipe": a snowflake on a pipe | page 2 turns here |
| «pre-action» | pre-action | card 4 right "pre-action": badges 1 and 2 | = |
| «freezing» | freezing vs accidents | sub "freezing · accidents" (drawn whole) | = |

b2 SAY: "Two circuits sharing a load, and A and B feeds: ask whether one circuit could carry everything alone. And humidity: too low means static, and too high means condensation."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «sharing» | sharing a load | card 5 left "shared load": two half-full gauges | = |
| «feeds» | A and B feeds | card 5 right "A and B feeds": two lanes into one server | = |
| «alone» | alone? | sub "can one carry it all?" | = |
| «low» | too low | card 6 left "too dry": the spark | = |
| «static» | static | sub "ESD · condensation", first half | = |
| «high» | too high | card 6 right "too damp": the drops, and the sub's second half (drawn whole) | = |

Motion: one half-card per word. Phone: three cards per page; the page turns at «Dry».

### 23 · final — Walk the room (`walk-room`, new; WalkTiles, Room `store`, FacForm)
Set from frame 1: WalkTiles: eight empty tiles (desktop 4 × 2, 205 × 160 from (40, 90), pitch 225 × 180; phone 2 × 4, 238 × 130 from y 72, pitch 254 × 140). Each tile prints its number and NAME on its word
at the top left (tile x + 14, y + 26), its picture in the middle, its line at the bottom (phone tile y + 118).

b0 SAY: "Exam questions often describe a room, and ask what to fix. So walk it in the same order every time. The first five are last class's. Location: is every jack within ninety meters of cable? Rack: enough U, with room to grow? Airflow: in on the cold side?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «room» | a room | the eight frames glow | = |
| «order» | the same order | the numbers 1–8 light in turn (0.8 s) | = |
| «Location» | location | "1 Location", a floor plan | = |
| «ninety» | 90 m | "≤ 90 m of cable" | = |
| «Rack» | rack | "2 Rack", a rack | = |
| «grow» | room to grow | "U + growth" | = |
| «Airflow» | airflow | "3 Airflow", arrows | = |
| «cold» | the cold side | "in: cold side" (drawn whole) | = |

b1 SAY: "Cabling: does it end on patch panels? Locks: on the room, and on the cabinet? And three from today. Power: a UPS, and amps within eighty percent? Environment: eighteen to twenty-seven degrees, and the humidity in the middle? Fire: pre-action, or a clean agent?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Cabling» | cabling | "4 Cabling", a patch panel, "patch panels" | = |
| «Locks» | locks | "5 Locks", a padlock | = |
| «cabinet» | room and cabinet | "room + cabinet" | = |
| «Power» | power | "6 Power", the UPS | = |
| «eighty» | within 80% | "UPS · ≤ 80%" | = |
| «Environment» | environment | "7 Environment", a thermometer | = |
| «degrees» | 18–27 °C | "18–27 °C · 40–60%" | = |
| «fire» | fire | "8 Fire", a flame | = |
| «clean» | pre-action or clean agent | "pre-action or" / "clean agent" (drawn whole) | = |

b2 SAY: "Try it on one. A switch sits in an open rack, in a shared storeroom. Boxes are stacked around it, and its intake reads thirty-one degrees. Walk it. Nothing's said about the first four, so move on. Locks: none, so a lockable cabinet, with perforated doors. Environment: too hot, so ventilation, and a sensor. Fire: those boxes are fuel, so out they go."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Try» | try it on one | the tiles go to a strip of eight numbered names at the top (dedicated small layout, text ≥ 20) | two rows of four, number + glyph, the name only on the lit one (builder settles with the preview) |
| «rack» | an open rack | Room `store` below: an open rack with a switch | = |
| «Boxes» | boxes around it | boxes stack beside it | = |
| «thirty-one» | 31 degrees | "31 °C" at its intake (amber) | = |
| «Locks» | locks: none | stop 5 lights amber | = |
| «cabinet» | a lockable cabinet | a cabinet with a padlock closes round the rack; stop 5 ✓ | = |
| «Environment» | too hot | stop 7 lights amber | = |
| «ventilation» | ventilation, a sensor | a fan spins, a sensor dot lands, the reading drops into the band; stop 7 ✓ | = |
| «Fire» | boxes are fuel | stop 8 lights amber; "fuel" on the boxes | = |
| «out» | out they go | the boxes slide out; stop 8 ✓ (drawn whole) | = |

b3 SAY: "And here's facilities' form, answered. Fifteen U, in a twenty-four U cabinet. Seven point seven five amps, on a circuit that allows twelve. About thirty-two hundred BTUs per hour."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «form» | the form | strip and room fade (0.4 s); FacForm with four blank rows | = |
| «Fifteen» | fifteen U | value 1 "15U → 24U cabinet" ✓ | = |
| «Seven» | 7.75 A | value 2 "7.75 A of 12 A" ✓ | = |
| «allows» | allows twelve | value 2 glows | = |
| «About» | about 3,200 | value 3 "≈ 3,200 BTU/h" ✓ | = |

b4 SAY: "And if the power blinks? The battery takes over, and nobody notices. That's what a planned room feels like."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «blinks» | if it blinks | row 4 glows; a small wall lamp (790, 382) goes dark for 1 s | inside row 4, (420, 480) |
| «battery» | the battery takes over | a battery glyph lights (850, 382) | (474, 480) |
| «nobody» | nobody notices | value 4 "keeps running" ✓ (sfx chime) | = |
| «planned» | a planned room | the form's frame glows (drawn whole) | = |

Motion: one tile, then one line per cue; then one room fixed in three moves while five tiles stay quiet.
Phone: 2 × 4 tiles, then the room, then the form full screen.

### 24 · next — The map, complete (`part-map` closing)
visual: as `map`, current 1, doneCues ['d1', 'd2', 'd3', 'd4', 'd5'], brightenCues { last0: 0 }, chapterPill { text: 'Both classes ✓', cue: 'ch', at:
[690, 420], pAt: [270, 596] }, tags [{ text: '2.1 ✓', cue: 'routing1' }, { text: '2.2 ✓', cue: 'switching1' }, { text: '2.3 ✓', cue: 'wireless1' }, { text: '2.4 ✓', cue: 'rooms1' }] (each with `out:
'quiz1'`; desktop y 456 at a 95 pitch from x 548, phone x 136 / 225 / 314 / 403, y 632) + { text: 'quiz → domain 2 done', cue: 'quiz1', at: [690, 456], pAt: [270, 632] }.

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
| «Routing→routing1» | routing | "2.1 ✓" | = |
| «switching→switching1» | switching | "2.2 ✓" | = |
| «wireless→wireless1» | wireless | "2.3 ✓" | = |
| «rooms→rooms1» | the rooms they live in | "2.4 ✓" | = |
| «domain» | domain two | the four tags glow together | = |
| «quiz→quiz1» | the quiz finishes it | the four tags leave; "quiz → domain 2 done" (drawn whole) | = |

Motion: one tick per cue. Phone: Part 2's card open; the pill at y 596, one tag line at y 632.

### 25 · homework — Homework (`class-plan` homework)
rowCues ['p', 'l36', 'l37', 'quiz', 'next']; previewRows: true; pagesDesc [['Evening 1: p7, 8', 'p'], ['Evening 2: p9, 10', 'nine3'], ['Evening 3: p11',
'eleven4']]; lineCues { l36: { desc: 'd36', opens: 'o36' }, l37: { desc: 'd37', opens: 'o37' }, next: { desc: 'network5' } }; labDesc { 'ch2-4-power-and-air':
'Evening 1 · rack, amps, blink', 'ch2-4-healthy-closets': 'Evening 2 · logs, air, fire' }; rowDesc { l36: { d: 'Evening 1 · saves
brightwater-2-4-power.pkt' }, l37: { d: 'Evening 2 · saves brightwater-2-4-healthy.pkt' }, quiz: { d: 'Evening 3 · on the chapter\'s last page', p: ['Evening 3 ·
last page of the chapter', '80% finishes chapter and domain'] }, next: { d: 'Organizational Processes and Procedures · domain 3', p:
'Processes and procedures · domain 3' } }; phoneLabExtra { l36: ['saves brightwater-2-4-power.pkt', 'power1'], l37: ['saves
brightwater-2-4-healthy.pkt', 'healthy5'] }; sub { d: 'Before the next chapter · about 2½ hours, 3 evenings', p: 'About 2½ hours · 3 evenings' }, subCue
'evenings0'; footNote { d: 'Keep brightwater-2-4-healthy.pkt: chapter 3.1\'s Lab 38 opens it', p: ['Keep …2-4-healthy.pkt: Lab 38 opens it'], cue: 'keep',
glowCue: 'opens5' }; rowPulse { calculator0: 'p', saves1: 'l36', three1: 'l36', airflow1: 'l36', paper2: 'l36', stick2: 'l36', save2: 'l36', time2: 'l36', press2: 'l36', add3: 'l37', logs3: 'l37', plan3: 'l37', password3: 'l37', eleven4:
'p', eighty4: 'quiz', domain4: 'quiz', documenting5: 'next', someone5: 'next', morning5: 'next', there5: 'next' }. Phone rows as 2.3 Part 2 as built (80 each, lab rows 101, y 118–560; footNote y 592); every phone line ≤ 40 characters.
Evenings (reading minutes = the page's words ÷ 6,098 × 85, p2-numbers.py): evening 1 = pages 7 + 8 (≈ 21 min) + Lab 36 (45) ≈ 66 min; evening 2 = pages 9 + 10 (≈
14) + Lab 37 (45) ≈ 59; evening 3 = page 11 (≈ 8) + the quiz (≈ 20) ≈ 28; total ≈ 153 min = "about two and a half hours".

b0 SAY: "That's today's class. Your homework is about two and a half hours, so spread it over three evenings. Evening one: read pages seven and eight, on the UPS and power. Try the power-load calculator on page eight, because you'll need it in the lab."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows' frame (all at 35%) | = |
| «hours→hours0» | two and a half hours | the header's hours glow | = |
| «evenings→evenings0» | three evenings | the sub "about 2½ hours, 3 evenings" | = |
| «seven→p» | pages seven and eight | the pages row lights, "Evening 1: p7, 8" | = |
| «calculator→calculator0» | the calculator | the pages row pulses | = |
| «need→need0» | you'll need it | Lab 36's preview row glows | = |

b1 SAY: "Then Lab thirty-six: Power, Air, and the Rack. It takes about forty-five minutes. It opens the closets file from Lab thirty-five. First, save a copy as brightwater two dash four dash power. Three of its five steps are planning in your notes, and the last one uses page four's airflow rule."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-six→l36» | Lab thirty-six | the Lab 36 row | = |
| «forty-five→d36» | about 45 minutes | "~45 min · Evening 1 · saves brightwater-2-4-power.pkt" | "~45 min · Evening 1 · rack, amps, blink" |
| «opens→o36» | opens the closets file | "opens brightwater-2-4-closets.pkt" | = |
| «copy→saves1» | save a copy first | the row pulses | = |
| «power#2→power1» | saves …power | the row glows | third line "saves brightwater-2-4-power.pkt" |
| «Three→three1» | three steps in your notes | the row pulses | = |
| «notes→notes1» | in your notes | the row glows | = |
| «airflow→airflow1» | the airflow rule | the row pulses (drawn whole) | = |

b2 SAY: "You've seen the MDF's numbers today, so work them out again on paper before you check the answers. That's the part that makes them stick. And save the switches' configurations before you reload CoreSW. If you want to time how long the clinic takes to come back, don't press Fast Forward Time."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «numbers→numbers2» | the MDF's numbers | the Lab 36 row glows | = |
| «paper→paper2» | again on paper | the row pulses | = |
| «stick→stick2» | makes them stick | the row pulses | = |
| «save→save2» | save first | the row pulses | = |
| «time→time2» | time it | the row pulses | = |
| «press→press2» | don't press Fast Forward | the row pulses (drawn whole) | = |

b3 SAY: "Evening two: pages nine and ten, on climate and fire. Then Lab thirty-seven, Keeping the Closets Healthy, about forty-five minutes, in Lab thirty-six's file. You'll add MonitorServer, send it both switches' logs, write the alert plan and the fire plan, and put a password on IDF-2's console, behind its locked cabinet."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «nine→nine3» | pages nine and ten | "· Evening 2: p9, 10" types | = |
| «thirty-seven→l37» | Lab thirty-seven | the Lab 37 row | = |
| «forty-five→d37» | about 45 minutes | "~45 min · Evening 2 · saves brightwater-2-4-healthy.pkt" | "~45 min · Evening 2 · logs, air, fire" |
| «file→o37» | Lab 36's file | "opens brightwater-2-4-power.pkt" | = |
| «add→add3» | add MonitorServer | the row pulses | = |
| «logs→logs3» | both switches' logs | the row pulses | = |
| «plan→plan3» | the two plans | the row pulses | = |
| «password→password3» | a console password | the row pulses | = |

b4 SAY: "Evening three: page eleven, which plans a whole closet. Then skim the recaps on pages one to six, because the quiz covers both classes, and nearly half of it is last class. Then take the quiz. Score eighty percent, and chapter two point four is done, and domain two with it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eleven→eleven4» | page eleven | "· Evening 3: p11" types | = |
| «quiz→quiz» | the chapter quiz | the quiz row lights | = |
| «eighty→eighty4» | eighty percent | "80% finishes…" pulses | = |
| «domain→domain4» | domain two with it | the quiz row pulses (drawn whole) | = |

b5 SAY: "Keep the file Lab thirty-seven saves, brightwater two dash four dash healthy, because the next chapter's first lab opens it. Next class starts domain three, Network Operations, with chapter three point one: documenting a network so well that someone else could run it at two in the morning. I'll see you there."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Keep→keep» | keep the file | the footNote types | = |
| «healthy→healthy5» | brightwater 2-4 healthy | the footNote's file name glows | Lab 37's third line "saves brightwater-2-4-healthy.pkt" |
| «opens→opens5» | Lab 38 opens it | the footNote glows | = |
| «Next#2→next» | next class | the "Next class: chapter 3.1" row | = |
| «Network→network5» | domain three | its description types | = |
| «documenting→documenting5» | documenting | the row pulses | = |
| «someone→someone5» | someone else could run it | the row pulses | = |
| «morning→morning5» | two in the morning | the row pulses | = |
| «there→there5» | see you there | the row glows (drawn whole) | = |

Motion: one row and its lines at a time. Phone: rows 80 tall; each lab row = label + three lines, all ≤ 40 characters.

## Class plan rows
Learning path (the shared decision; Part 1's file holds the one PATHS block): video 1 → pages 1–6 → Lab 35 → **video 2** → pages 7–11 → Lab 36 → Lab 37 → quiz.

| Row | Lab | Time | Opens (made by) | Saves | Opened later by |
|---|---|---|---|---|---|
| Part 1 homework | Lab 35 "Two Closets and a Backbone" | 50 min | brightwater-2-3-secure.pkt (Lab 34) | brightwater-2-4-closets.pkt | Lab 36 |
| Part 2 homework | **Lab 36 "Power, Air, and the Rack"** | 45 min | brightwater-2-4-closets.pkt (Lab 35) | brightwater-2-4-power.pkt | Lab 37 |
| Part 2 homework | **Lab 37 "Keeping the Closets Healthy"** | 45 min | brightwater-2-4-power.pkt (Lab 36) | brightwater-2-4-healthy.pkt | **Lab 38** (chapter 3.1) |

- **Intro (plan):** eight rows; 1–3 tick on their words; today = row 4; Labs 36–37 show purpose + "opens"; the quiz row "80% finishes the chapter".
- **Homework:** evening 1 = pages 7 + 8, Lab 36 (≈ 66 min); evening 2 = pages 9 + 10, Lab 37 (≈ 59); evening 3 = page 11 + quiz (≈ 28); total ≈ 153 min = "about two and a half hours".
  Page order and lab order agree. b2 makes Lab 36 retrieval, not copying ("work them out again on paper before you check"), and says when the recovery can be timed ("don't press Fast Forward Time"). Next class: chapter 3.1, the start of domain 3.
- **Lab pointers inside class** (short; the labs explain their own output): Lab 36 at open b4 (reload and time it), blink b5 (`show power inline`), pdu b5 (choose a PDU); Lab 37 at temp b4 (the
  thresholds), closet b4 (the cut backbone seen from the core), agents b5 (the fire plan).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** types b6 → b7: "Is that gap long enough to restart CoreSW?" `predict: { id: 'g1-gap', q: 'A standby or line-interactive UPS leaves a gap of a few milliseconds. Does that restart a switch?', options: ['Yes: any gap restarts it', 'Usually not: its power supply rides through', 'Only if the battery is old'], answer: 1, reveal: 'Most power supplies hold enough charge for a few milliseconds. A whole second is another matter.' }`
- **G2** blink b1 → b2: "Would the same model work here?" `predict: { id: 'g2-va', q: 'The MDF is planned at 930 W. Would a UPS rated 1,000 VA / 900 W carry it?', options: ['Yes: 930 is under 1,000', 'No: its real limit is 900 W', 'Yes, but only for a few minutes'], answer: 1, reveal: 'Size by watts: 930 W is over 900 W. With headroom the MDF needs about 1,163 W.' }`
- **G3** amps b5 → b6: "How many amps is that, and does it fit?" `predict: { id: 'g3-amps', q: '930 W on a 120 V, 15 A circuit: how many amps, and does it fit?', options: ['7.75 A: fits under 12 A', '7.75 A: fits, but only under 15 A', '12 A: right at the limit'], answer: 0, reveal: '930 ÷ 120 = 7.75 A. The number to compare with is 80% of 15 A: 12 A.' }`
- No fourth guess: temp b0's, closet b1's and agents b5's questions are rhetorical and answered in the same beat; final b2's "Try it on one" is worked aloud.
- **Praise names the method each time:** weighing the gap against what a power supply can hold (types b7); checking the watts first (blink b2); comparing with twelve (amps b6). The openings vary ("Here's my question", "Before I pick one, you try").
- **Mix-ups named first:** open b5 (a power strip), problems b5 (sag / brownout), size b0 (capacity / runtime), size b5 (VA read as watts), pdu b1 (PDU twice; UPS / PDU), pdu b3 (metered / monitored), amps b4 (the two 80% rules), amps b7 (under the breaker's
  number), feeds b1 (both cords in one PDU), feeds b3 (splitting ≠ redundancy), temp b0 (the thermostat), humidity b0 (drier is better), sprinklers b0 (water after "never"), b1 (the movies) and b4 (dry pipe).
- **What to memorize, with an aid:** online = transfer time none (types b5); VA, apparent (size b2); 80%: divide for a size, multiply for a limit (amps b4); × 3.4 (heat b1); 18–27 °C, a cool room to a warm summer's day (temp b2); C for current
  (detect b4); two triggers (sprinklers b6). **What can wait:** runtime isn't calculated (runtime b2); the dew-point guidance (humidity b3); agent names (agents b1).
- **The hallway (size b1–b4, amps b1–b2, volts b1, b3):** watts = boxes delivered, volts = boxes per cart, amps = carts, a cart that comes back full = the part of VA that does no work, the hallway = the wire, the door = the breaker. Its limit is folded into the mapping ("In a
  real wire, that crowding makes heat"), so it adds the reason for the breaker instead of a puzzle.

## Ready check (end screen, `readyCheck`; none copied from the quiz, the page checks or the labs' checkpoints; answers C, A, D, B, C)
1. "A closet gets short sags in voltage several times a day, and the battery keeps being used. Which UPS design corrects them WITHOUT the battery, at the lowest cost?" A: a metered PDU · B: standby ·
   **C: line-interactive** · D: online. (rewatch: types; b3 names sags, b8 the price)
2. "A rack draws 1,320 W at 120 V. Which circuit is the smallest that can carry it all day?" **A: 15 A** (11 A, under 12) · B: 20 A · C: 30 A · D: none at 120 V. (rewatch: amps)
3. "A server's two power supplies go to PDU A and PDU B, but both PDUs are plugged into one circuit, with no UPS. What still takes the server down?" A: one failed power supply · B: PDU A failing · C: PDU B
   failing · **D: that circuit's breaker tripping**. (rewatch: feeds)
4. "Someone bumps a sprinkler head in a room with a pre-action system. There's no fire. What happens?" A: water pours out · **B: no water: no detector has raised an alarm** · C: every head opens · D: gas
   fills the room. (rewatch: sprinklers)
5. "The thermostat by the door reads 22 °C, but a switch keeps logging heat warnings. What do you check first?" A: the humidity · B: the UPS's runtime · **C: the temperature at the switch's
   intake** · D: the sprinkler type. (rewatch: temp)

## Lessons applied (docs/video-review-panel.md through "Chapter 2.3", and this plan's round 1)
| Finding | How this plan handles it |
|---|---|
| **2.3: text cued on a beat's last words never finishes** | check.mjs lists every cue in a beat's last four words (LATE); each of the 97 is marked "drawn whole" (0 unmarked, by script). sprinklers b5's second trigger now starts on «comes», four words earlier |
| **2.3: "three ways" said, two shown** | Every count is drawn: four questions (4 rows), three devices off (3 tags), three UPS kinds (3 tabs), five problems (5 zones), four grades (4 cards), three uses of a UPS (3 decks that stay), three things for fire (3 sides), four sprinklers (4 rigs), two triggers (badges 1 and 2), two families, two conditions, eight stops (8 named tiles) |
| **2.3 / SME: overstatements** | "Usually not", "most power supplies", "can make devices reboot", "guards against" (not "stops"), "heats up and can trip", "in time it trips too", "an overestimate, so it's a safe number", "a model that takes extra battery packs", "In the U.S.", "Recognizing the names is enough" |
| **2.3: say the WHY the exam tests** | Why 80% (amps b3), why divide here and multiply there (amps b4), why higher voltage helps (volts b0, b3–b4), why splitting fails (feeds b3), why the intake (temp b0–b1), why dry air is bad (humidity b1), why pre-action for the MDF (sprinklers b4–b6, b8), why sprinklers at all (sprinklers b0) |
| **Round 1: units used before they're explained** | problems b1 glosses voltage; size b1 explains watts, volts and amps before VA; amps b1 recalls them |
| **Round 1: a picture that contradicts the lesson** | B7 (one UPS truth), B3 (AC / DC by shape), runtime b2's curve loses its numbers before IDF-2's are read, volts b3's 60 boxes = 60 boxes, the thermostat outside both aisles |
| **Round 1 / 1.7: stale state between examples** | The reset table ("For the build" 4); sprinklers' `idle` state; rack tags (B5) |
| **Round 1 / 1.8: names on phones** | Every look-alike half and every walk stop prints its name; the inverter box says "inverter" |
| **2.3: scenes that are only typed text** | pdu's grades, the look-alikes, agents b3 (the room itself), closet's readings (small bars) and the final walk are pictures with one short line each |
| **2.3: loops hung the browser** | B6 |
| **2.3: a simplification must be said when drawn** | VoltTrace is "its voltage", the OutageBar and the gap ruler carry "not to scale"; 520 W is called a planning figure and explained (blink b5) |
| **2.2: a count shown and spoken in one system** | "about thirty-two hundred" ↔ "≈ 3,200"; "about eleven and a half" ↔ "≈ 11.5 A"; percentages always "of 12 A" / "of 16 A"; no numerals on the sprinkler frames |
| **2.1: story clashes with the labs** | The numbers table; P2-1 … P2-7; "the PoE switch planned for it"; "You'll add MonitorServer" |
| **1.8: order of operations** | UPS switches BEFORE devices notice; WLC1 restarts BEFORE the access points find it; pre-action: detector → fill → head; clean agent: alarm → release; Lab 36: save BEFORE the reload |
| **1.6: a fix that stops short of the claim** | feeds b5: the MDF has one circuit, so the UPS only buys minutes if the breaker stays off |
| **1.5: red for success / symbols with two meanings** | B1; dots only for power (B3); "line" is never used for the form's rows (line-interactive) |
| **1.4: long homework not split; a title reusing a lab's name** | Three evenings in page and lab order; "Power, Climate, and Fire" |
| **1.4: a story chip inviting the wrong answer** | DockChips only in their own scenes; none in types, size, pdu, volts, feeds or the climate and fire scenes |
| **1.3: lab detail in class** | No CLI except the name `show power inline`; Packet Tracer's PoE and Wi-Fi quirks (Lab 36 step 4) stay in the lab |
| **1.3: no half-time point, no praise** | volts b0 (49%); each predict's answer praises a method |

## Motion plan check (counted, not estimated)
`scripts/lesson-build/plan/check.mjs` on this file: 0 problems, no beat over 60 words (longest 59), longest run with no new event **≤ 12 spoken words in every
scene** (≈ 4.7 s), 97 LATE cues, all marked "drawn whole", no phone subtitle over 72 characters. `parse.mjs … p2`: 25 scenes, 143 beats, 3 pins, 3 predict objects on types b6, blink b1, amps b5. Layout is NOT simulated here: the reviewers' coordinates are adopted and the rest is linted on
real frames in the build.

| scene | words | beats | longest run | scene | words | beats | longest run |
|---|---|---|---|---|---|---|---|
| open | 248 | 8 | 10 | feeds | 305 | 7 | 12 |
| title | 8 | 1 | 6 | heat | 179 | 5 | 11 |
| map | 58 | 2 | 10 | temp | 213 | 6 | 11 |
| plan | 137 | 4 | 12 | humidity | 187 | 5 | 12 |
| rack | 129 | 4 | 9 | closet | 171 | 5 | 12 |
| problems | 267 | 7 | 11 | detect | 194 | 5 | 11 |
| types | 389 | 10 | 12 | sprinklers | 342 | 9 | 12 |
| size | 371 | 9 | 12 | agents | 309 | 7 | 12 |
| runtime | 198 | 5 | 12 | lookalikes | 89 | 3 | 9 |
| blink | 228 | 6 | 11 | final | 182 | 5 | 12 |
| pdu | 266 | 6 | 11 | next | 60 | 2 | 10 |
| amps | 373 | 9 | 12 | homework | 275 | 6 | 12 |
| volts | 272 | 7 | 11 | **total** | **5,450** | **143** |  |

One main mover per beat; every transition dissolves; no camera moves; no match cuts; no teacher marks. blink b4 reuses MdfMap at the open's exact coordinates, so the payoff reads as the same room.

## Pronunciation watch-list (this part's words; phonemize each in its sentence)
- **Acronyms:** UPS → "U P S" (must not read "ups"); **PDU / PDUs** → "P D U" (check the plural), **PSUs** → "P S U's"; **VA** → "V A" ("V eh": size b2–b4, b8, blink b1–b3, amps b8, lookalikes b0;
  the letter A at a phrase end); **AC / DC** → "A C" / "D C" (types b0, b1, b4: "AC from the wall becomes DC"); **BTU / BTUs** → "B T U" / "B T U's"; **PoE** (existing); **EPO** → "E P O"; **ESD** → "E S D"; **ASHRAE** → "ASH-ray"; **SNMP**
  (existing); **MDF / MDF's**, **IDF-2 / IDF-2's** (Part 1's fixes; "I D F two's"); **U.S.** (reads "U S", not "us": amps b3, volts b1, detect b4). "AVR" is on screen only.
- **The A feed / the B feed** (feeds b2, "A and B feeds" b4–b5, lookalikes b2): the letter A as a name → SPOKEN "the eh feed", "eh and B feeds"; also "A is for paper and wood" (detect b4) → "eh"; "Class C", "C for current", "D is for burning metals", "K for cooking oil".
- **Units and U:** "how many U", "one U each", "twelve U cabinet", "twenty-four U", "our fifteen U" (the letter "you"; check "U today" and "U, in"); "amps" / "amp circuit"; "volt-amperes"; "seven point seven five amps"; "three point four one"; "zero point eight", "zero point nine";
  "thirteen fifty" after "thirteen hundred fifty"; "nine hundred thirty".
- **Agents:** **FM-200** → "F M two hundred"; **FK-5-1-12** → "F K five one twelve"; **Novec twelve thirty** ("NO-vek"); **halon** ("HAY-lon"); "inert", "nitrogen", "argon".
- **Words:** "uninterruptible", "aspirating", "deluge", "double conversion", "line-interactive", "auto-ranging", "pre-action", "clean-agent" (hyphens as short joins), "brownout", "overestimate" (the noun), "humidifier", "dew point", "anti-static", "electrostatic", "unoccupied", "live equipment" (the
  adjective, "lyve": detect b3–b4, pin agents b6), "read" (pdu b3: "you read at the rack", the present tense, "reed"), "wound" and "tear" are not used.
- **Names:** CoreSW, WLC1, AuthServer, StaffLaptop, Floor2PC ("floor two P C"), MonitorServer; "Fast Forward Time"; "brightwater two dash four dash power / healthy" (Part 1's form).

## Component changes (shared code)
- **teach.js: none.** Every class-plan and part-map option used already exists. next b1 uses the shipped `tags` list with `out`: check five tags, four leaving on «quiz».
- **np-1-2 Glyph:** four additive kinds (`ups24`, `pdu24`, `thermo24`, `fire24`); no existing kind changes.

## Requests to Part 1
- **R1 · RackSide `x0, x1`** (new, the lead's note): beside the adopted `y0, y1`, an override of the drawing's x range so the desktop zones become cold 60–240, rack 250–470, hot 480–680, leaving x 700–900 for the door and the thermostat, which must stand
  outside both aisles. Zone texts short ("cold" / "hot").
- **R2 · RackElevation phone line:** Part 2's phone rack is now x 64–230 (numbers end at x 56), not 40–230, so "24" and "12" stay inside the safe area. Please correct the shared spec's "Part 2's" line.
- **Adopted earlier:** RackElevation `labels: 0` and `hatch`; RackSide `y0, y1`, free zone texts, `children`; `LAB_DESC_2_4`; 2.3 Part 2's intro heights; cold left / hot right, straight and wavy chevrons, U1 at the bottom.
- **Changed recap chip:** the map's first chip is now 'MDF · IDF-2' (was '90 m + 10 m'), because this class is built on those two names. Part 1's file mentions the old three.
- **R3 DONE:** Part 1's sizing b6 now promises "We'll work out its total together at the start of next class"; rack b0 keeps it ("Now, as promised, the MDF's").
- **Promises Part 1 makes that this part keeps:** "the battery backup you'll meet next class" → problems b0; "a power cut that lasts one second" (its homework) → open b0; the console password
  (its locks b6) → plan b2, homework b3.

## For the build (checks the plan can't settle)
1. **Lessons file:** ch-2-4b-lesson.js imports `CHAPTER_2_4_MAP` and `LAB_DESC_2_4` from ch-2-4-lesson.js; generated from this plan (SAY word for word, cues from the tables, G1–G3, three pins: types b9, feeds b6, agents b6); lessons.js entry and
   PATHS are Part 1's job.
2. **Build order:** np-2-4.js (Part 1) frozen first; then MdfMap, PowerPath, the one bar core, CartHall (freeze its counts first) and PipeRig, each linted alone in every state; then the scenes.
3. **Packet Tracer check** (Lab 36 step 4): which devices go dark on a CoreSW reload varies with the learner's power adapters; the video shows the real closet and leaves Packet Tracer's look to the lab.
4. **Reset table:** open b2 «StaffLaptop» fades the PoE tag; b3 «back» the b2 tags; b4 «minutes» the bar's labels; b5 «first» the OutageBar and bracket; b6 «facilities» the map. problems b1 «away» takes the UPS off (to 25%, no battery, one plain wire) until b6 «UPS» brings it back; b3 «low» clears b2's
   effect and relights CoreSW; b4 «noise» closes the power supply window; b5 «mix» dims zones 1, 4, 5 and clears b4's effect. types b2 «standby» fades AcDc and the two question tags; b3 and b4 restore the wall and the switch arm on their first word; b6 «question» sets PowerPath aside (phone: to 0); b8 «match» fades it and the ruler. size b1 «three» fades the
   dials; b2 «label» shrinks the three slots; b4 «factor» fades the hallway, «hundred» the "no useful work" tag; b5 «trap» the formula lines; b6 «IDF-2» the bars. runtime b2 «calculate» clears the amber segment, both dots, both numbers and both batteries; b3 «job» the chart and sheet; b4 «card» BridgePic. blink b1 «chose»
   fades the load picture; b3 «headroom» fades both bars OUT; b4 «blink» fades sums and bar; b5 «answered» the stopwatch. pdu b1 «protocol» fades the little rack; b3 «Monitored» the ghost plug and "?"; b4 «outage» the house; b5 «metered» the strip chart. amps b1 «load» fades CircuitPic; b3 «full» the hallway and slots; b4 «UPS» b3's tags; b5 «MDF»
   gauge 1 and both cards; b7 «Watch» turns the real fill to an outline and clears "≈ 65% of 12 A"; b8 «print» brings the fill back. volts b1 «outlet» fades gauge and formula; b2 «bigger» the plates and carts; b5 «plug» the carts; b6 «stays» clears labels, bracket, waves, both calculations and gauge 1's red and breaker. feeds b1 «same» revives PSU 1; b2 «different» fades
   the single lane; b3 «split» lights everything, removes both UPS boxes; b4 «true» clears "load sharing ≠ redundancy" and lights everything; b5 «MDF» turns the picture into one lane WITH its UPS. heat b4 «power» fades the rows, «form» the sheets. temp b2 «range» removes the top-of-rack switch; b3 «warmer» the two glyphs and "64–81 °F"; b4 «early» returns the pointer and relights the switch; b5
   «failing» clears "critical" and "Lab 37". humidity b0 «instinct» fades the glass; b1 «isn't» strikes the tag; b2 «corrodes» the cold glass. closet b4 «silent» fades the cards. detect b2 «noticing» fades the triangle; b3's rack STAYS dark in b4. sprinklers b0 «enough» fades the drop, building and people; b4 «trap» resets rig 2; b6 «two» swaps `four` for `test`; b7 «deluge» brings `four` back
   IDLE. agents b1 «families» fades the tags; b2 «conditions» the cards; b3 «wrong» the slots and clears the room; b4 «headquarters» fades the room; b5 «which» the two rooms. final b2 «Try» turns the tiles into the strip; b3 «form» fades strip and room.
5. **Lint targets:** MdfMap with every status tag on and its LINKS against its labels; RatingBar's 1,350 / 1,400 / 1,500 labels on phones; VoltTrace's five phone names; PipeRig `four` on phones; RangeBar's warning and critical
   flags; CartHall's boxes on phones; size b2's label card under the phone hallway; final b2's strip.
6. **Stillness:** cues that only glow must also move something (a chip, a dot) if the scan flags them: rack b2 «spare», size b8 «room», amps b8 «margin», heat b4 «air», homework b4 «domain».
7. Run static.mjs's draft checks and phonemize the watch-list before recording.

## Self-check against the build rules (docs/video-build-standard.md)
| Rule | Status |
|---|---|
| What → how → Brightwater example → second angle → why, for every major idea | ✓ v2 closes the gaps round 1 found: what the UPS does (problems b6), the MDF and A/B feeds (feeds b5), what facilities does with BTU/h (heat b2), a whole room (final b2) |
| Teacher voice; mix-ups first; memorize + aid; what can wait; ≤ 3 guesses answered next beat | ✓ (Predicts) |
| Class framing: map, plan, homework with every lab's number, name, file, time, save, next class | ✓ scenes 3, 4, 24, 25; closes domain 2, names chapter 3.1 |
| Facts match chapter and labs; figures from different racks never mixed | ✓ numbers table + 42 checks; P2 list |
| Everything said is drawn; nothing before its word | ✓ one row per claim; empty frames and slots only |
| Sequences finish in their beat; no typed text on last words | ✓ every LATE cue drawn whole |
| No quiet stretch ≥ 6 s | ✓ ≤ 12 words everywhere |
| Red / amber / neutral | ✓ B1 |
| Phone line for every beat, ≥ 19 units, ≥ 24 units from edges | ✓ phone column in every row; positions from the phone review; the rest settled on real frames |
| Cue keys scene-scoped; sfx on cue keys | ✓ parse.mjs: open b0, rack b3, blink b4, amps b6, feeds b3, heat b3, detect b2, final b4, next b0 |
| Quiz coverage | ✓ Quiz map: every item on pages 7–11 |

## Review log
- **v2, 2026-12-25 — READY FOR CONFIRMATION.** Plan review round 1 (five reviews, all graded GOOD) + the lead's twelve decisions. Every MUST-FIX is in. By reviewer:
  - **SME (approve after fixes; 372 claims, 5 wrong):** feeds b1–b3 rewritten around the UPS and the breaker's slow trip; volts b2 "can trip"; blink b2 "our planned load is already past it"; open b3 restarts all three; types b1's two questions; "overestimate"; U.S. code and classes; all 20 SHOULDs taken, except: "the proper name" for apparent power (the lead: "That's called
    apparent power") and "watch" instead of "time" in open b4 (the lead's decision 11: it can be timed, homework b2 says how).
  - **Master teacher (approve after fixes):** hallway moved to size b1 with the cart that comes back full; problems b6; closet split; the two 80% rules; the worked room; agents b5's rule; Floor2PC's ✓; volts b0–b1; heat order; map names the MDF and IDF-2; metered vs monitored; price; varied openings. S24's housekeeping is done. Changed on the way in: its problems b6 "filters out"
    became "guards against", and its closet b3 lost "this closet has no cooling system" (the lead's decisions 3 and 4).
  - **Motion (not ready to build):** all 18 MUSTs adopted (UPS off the trace, AC / DC by shape, runtime's one curve, 60 = 60 boxes, thermostat outside the aisles, MdfMap desktop, three decks, volts b6 reset, agents b3 in the room) and the SHOULDs, except: its phone MdfMap, types and temp layouts (the phone review's are used on phones), its "switches start shutting down" at 40 °C (the lead's
    decision 10; the cue moved earlier instead) and the struck-out coin on tab 3 (types b7 no longer mentions the price; b8 shows it as coins). The "49 frames, 0 overlaps" claim is deleted.
  - **Blind beginner (22 / 22, all taught):** sprinklers b0's "last line of defense"; the PDU fed from the UPS and taking no U; "Two conversions"; "planned" PoE switch; how to raise and lower humidity; how CO₂ differs; "headquarters' generator". Not taken: "only borrowed" for reactive power (the lead chose the cart that comes back full); its detect b1 (the teacher's version saves
    the names for agents; detect b4 glosses "clean agent"); the Packet Tracer "may stay lit" line in homework (Lab 36 step 4 says it where it is seen); feeds b0's note (feeds b5 does it).
  - **Phone (approve after fixes):** M1–M12 adopted (MdfMap phone, chips side by side, the ruler on its own stage, rack x 64–230, printed names, thermostat strip, 40-character lab line, size and runtime label lanes, problems subs, pdu and detect places); "American commercial buildings"; H1 and H2 in homework b1–b3; next's four tags. Not taken: the 1 s bar running off the edge (motion: an arrowhead inside the
    frame) and S20's re-run of the layout script (the lead: builders lint real frames).
- **DRAFT v1, 2026-12-25** (planner).

**Confirmation review (2026-12-25): APPROVE WITH NOTES**, no wrong technical claim, no v1 MUST-FIX open. Its notes are applied above (closet b2, volts b4, pdu b4, homework b1, rack b0 narration; pdu b4, agents b1 and b3 pictures).
