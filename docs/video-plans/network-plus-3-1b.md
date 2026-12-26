# Network+ 3.1 Organizational Processes and Procedures, Part 2 "Changing it safely" — video plan

Status: DRAFT v1

Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-2-4b.md and network-plus-2-4.md. **Sibling plan:** docs/video-plans/network-plus-3-1.md (Part 1 "Knowing what you have", pages 1–7), which OWNS the shared
sections: `CHAPTER_3_1_MAP`, the learning path, both parts' class-plan rows, `LAB_DESC_3_1` / `LAB_LABEL_3_1`, the conventions, the chapter pronunciation watch-list, the shared drawings in np-3-1.js (DocSheet, DocIcon, NightBoard, SmallNet, HqNight, Ticket,
ConfigCard …) and the one list of chapter / lab conflicts. This file names them and never re-specifies them; what it still needs is in "Requests to Part 1".

## Goals
- Objective 3.1 has 23 leaf bullets. **Ten live on this part's pages (8–12) and are taught here:**

  | Leaf bullet | Taught in |
  |---|---|
  | End-of-life (EOL) | eol b1, b3, b6–b7; pin b8 |
  | End-of-support (EOS) | eol b2–b5 (what stops, why it matters), b7; pin b8 |
  | Software management: patches and bug fixes | kinds b3; steps b0 |
  | Software management: operating system (OS) | kinds b2; rollout b2 (both images in flash) |
  | Software management: firmware | kinds b1, b4 |
  | Decommissioning | retire (five steps; two erasures; three disk levels; seven records) |
  | Change management: request process tracking / service request | ticket (stages 1–5), window and replaces (6–8), types b4–b6 |
  | Production configuration | versions b1; running (all); pin recipes b5 |
  | Backup configuration | versions b2–b3, b5; recipes b3–b4 |
  | Baseline / golden configuration | versions b4–b6; audit; which b4 |

  The other thirteen are Part 1's; which b1 and final re-use four of them (cable map, IPAM, SLA, inventory).
- Supporting ideas the quiz, checks and labs need: vulnerability (eol b4), audit finding (eol b5), vlan.dat (retire b4), clear / purge / destroy (retire b5), release vs mark retired (retire b7), advisory and CVSS (steps b0, b2), release notes (steps b3), hash (hash, all), staged deployment (rollout b3), the eight
  stages (ticket b1–b8, window b0, b3, replaces b5), backout = rollback (ticket b5), CAB (ticket b6), maintenance window (ticket b7), standard / normal / emergency (types b1–b3), "replaces, not adds" (replaces b0–b2), running vs startup (running), drift vs approved exception (audit b3–b4), a backup holds secrets (recipes b3),
  a restore must be tested (recipes b4).
- Reading-only extras (named at most): NIST SP 800-88 by number, degaussing and cryptographic erase as names for purge, the vendors' extra milestones ("You don't need those", eol b3), the six golden-config lines page 11 has beyond Lab 40's checklist (SSH only, NTP, standard VLANs, unused ports shut), MOU and NDA (Part 1).
- Labs (this part's homework):
  - **Lab 39 `ch3-1-the-change-window` "The Change Window"** (55 min; opens brightwater-3-1-docs.pkt, saves brightwater-3-1-change.pkt): CR-1042, before-backups by TFTP to MonitorServer, VLAN 70 on CoreSW, the `allowed vlan 70` mistake, the ping test, the backout, `add 70` on both ends, Printer2, after-backups, closing the ticket.
  - **Lab 40 `ch3-1-golden-and-retired` "The Golden Standard and a Retired Switch"** (50 min; opens brightwater-3-1-change.pkt, saves brightwater-3-1-golden.pkt): the unsaved description, the six-line audit, BPDU guard as a standard change, an upgrade plan from `show version` / `show flash:`, erasing OldSW, removing it from every record.
  - Lab 38 (Part 1's homework) needs nothing from this part.

### Quiz map (every pretest item, page check and quiz item on this part's pages → the beat that teaches it)
| Item | Answer | Taught in |
|---|---|---|
| Pretest 2: what end of support means | no more patches, support, replacements | eol b2; pin b8 |
| Pretest 4: what must exist before a change | a backout plan | ticket b4–b5; pin types b7 |
| Pretest 5: golden configuration | the approved standard for a type of device | versions b4; pin recipes b5 |
| Check lifecycle 1: which milestone comes first | end of sale / end of life | eol b1, b3 |
| Check lifecycle 2: why erase a router | it holds passwords, keys, communities | retire b1, b3 |
| Check software 1 (ordering) | release notes → hash → test → backup + change → one device first | steps b3–b4, rollout b0–b3; pin rollout b5 |
| Check software 2: firmware | low-level software in the hardware | kinds b1 |
| Check change 1: standard change | low-risk, routine, pre-approved | types b1; pin b7 |
| Check change 2: the CAB's job | reviews and approves changes | ticket b6 |
| Check config 1: drift | an unrecorded difference from the standard | audit b3; pin recipes b5 |
| Check config 2: why protect backups | they hold passwords and keys | recipes b3 |
| Check compare 1 (matching) | rack / layer 3 diagram (Part 1); EOS date in the inventory; golden | eol b7, which b2–b3 |
| Check compare 2: backup vs golden | a copy of what ran vs the approved standard | versions b2, b4–b5; which b3 |
| Q13: EOL this year, EOS in three | plan and budget before EOS | eol b6–b7 (other numbers: four years) |
| Q14: records when decommissioning | release the address, mark retired, keep the history | retire b7 |
| Q15: why check the hash | not corrupted, not altered | hash b0, b3 |
| Q16: why one device first | a problem hits one, not all | rollout b3 |
| Q17: after an emergency change | documented in full afterwards | types b3; pin b7 |
| Q18: a pre-agreed low-impact time | maintenance window | ticket b7 |
| Q19 (ordering): a change's stages | request → assess and plan → approve → implement in the window → verify and document | ticket b2–b8, window b0, b3, replaces b5 |
| Q20: production configuration | what is running now | versions b1 |
| Q21: Tuesday's change lost on Friday | running never saved to startup | running b2–b4 (another story: March and May) |
| Q22 (matching) | cable map / SLA (Part 1) / change management / golden | which b1–b3 |
| Drill "Pick the document" (patches stop within 12 months) | the inventory with EOS dates | which b2; eol b7 |
| Drill "What went wrong?" | unsaved running configuration | running b3 |
| Part 1 items | — | Pretest 1, 3; Q1–Q12, Q23, Q24; checks on pages 1–7 |

Nothing on this part's pages is answerable only from the reading.

## Length
Counted by scripts/lesson-build/plan/check.mjs (the 4 narrated pins included): **4,949 words, 124 beats, 22 scenes → ≈ 33 min at 152 wpm** (≈ 31 at 160). That is ~350 words over the brief's 3,600–4,600 range and well under the 40-minute ceiling; the extra is the hash check (its own scene) and the
payoff told slowly (window + replaces). Reading covered: 2,729 of 6,257 words ≈ 39 of 90 min.
- **Split check:** matches its homework (pages 8–12, Labs 39–40, the quiz). No further split.
- **Where to cut if the reviewers want it shorter:** kinds b4, recipes b2, which b4, audit b6 (≈ 170 words, no quiz item lost).
- No spoken video durations. **Half-time line:** types b0 (58% of the words), right after the hardest piece, "past halfway".

## Addresses, names and numbers (one source of truth: the chapter pages and the labs)
| Thing | Value | Source | Scenes |
|---|---|---|---|
| The ticket | CR-1042 "Printer VLAN, floor 2"; risk; steps; test "Floor2PC pings 10.61.10.1"; backout "list back to 10, 20, 50, or restore the backups"; window Sunday; a NORMAL change | Lab 39 step 1, page 10 | ticket, window, replaces, types b2, versions, audit b4, final |
| Printer VLAN | VLAN 70 Printers, 10.61.70.0/24, gateway 10.61.70.1, Printer2 from **.21** up, IDF2SW **Fa0/10** | Lab 39 | replaces b3, b5; audit b4 |
| Backbone | CoreSW **Gi0/2** ↔ IDF2SW **Gi0/1**, allowed **10, 20, 50** → (mistake) 70 → 10, 20, 50 → **10, 20, 50, 70** | Labs 38–39 | ticket, window, replaces |
| Backups | MonitorServer 10.61.10.6: before / after CR-1042; idf2sw-golden-compliant (homework only) | Labs 39–40 | window b0, replaces b5, versions b2, running b5 |
| IDF2SW | 2960 in IDF-2, 10.61.10.3; desk ports lack BPDU guard; Fa0/24 "TEMP-TEST-DELETE-ME" | Labs 38, 40 | running, audit |
| CoreSW | 3560 in the MDF; the flaw: older than 15.2(7) (page 4's example) | page 4, Part 1's flaw scene | steps, hash, rollout; eol b6's "say" |
| SW1 | the original clinic's switch, EOS next spring, ordered January, swapped a Sunday in March | page 8 | retire |
| OldSW | the original clinic's SPARE, retired in Lab 40: a different switch from SW1 | Lab 40 | retire b8, homework b3 |
| Room 217 | panel port 2A-07 → a free port in VLAN 10 | page 10 | types b4–b5 |
| CVSS | 0–10; critical 9.0–10; high 7.0–8.9 | page 9 | steps b2 |
| Golden checklist | **Lab 40's six lines** (login banner; console password with timeout; enable secret; password encryption; syslog with timestamps; PortFast + BPDU guard). Page 11 lists more; the video says "the checklist you'll use in Lab forty" | Lab 40 step 2 | audit |

Invented for the story and marked as such on screen ("what if") or said as "say": the open's Tuesday (9:58, 10:00, 10:25), Sunday 9:00 / 9:41 / 9:42, "four years from now" (eol b6), March and May (running b2), port 5 (running b2), 40 switches with 2 differences (audit b6). Everything else is the chapter's or the labs'.
- **Never spoken or shown:** the labs' passwords. Secrets are gray bars (Part 1's "facts nobody has given" rule).
- **Checks run** (scratchpad l31/p2-numbers.py): 14 PASS, 0 FAIL: reading minutes per page, the three evenings (79 + 58 + 28 = 164 min ≈ 2¾ h), the two real SHA-256 codes of "example switch image" with ONE bit flipped (37cc3ca7b9ff… / ccbcae80c2c7…; 0110 0101 → 0110 0100; 64 hex characters; 11 of the 12 shown
  characters differ), the allowed-list sets, 5 of 8 stages before typing, 4 of 8 update steps before the gate.

## Chapter text alignment (findings for Part 1's ONE list; nothing edited here)
- **P2-1 ·** ch-3-1.js line 240 "The inventory (two pages back)": the inventory is page 4 and this is page 8 → "(page 4)".
- **P2-2 ·** glossary.js `decommissioning` ("sanitisation", ~1903) and `config-management` ("standardise", ~1922): US spelling. Lab 40's briefing "not into a skip" / "in the cupboard" → "dumpster" / "closet"; Lab 41's description "utilisation".
- **P2-3 ·** Two retired switches: page 8's SW1 and Lab 40's OldSW (the clinic's spare). No edit needed; the video uses SW1 for the story and names OldSW as "a spare".
- **P2-4 ·** Page 11's golden list has more lines than Lab 40's checklist, and "unused ports shut" isn't true of the lab file until chapters 4.2–4.3. The video uses the lab's six lines.
- **P2-5 ·** ch-3-1.js ~line 276 "a match proves you have the vendor's exact file": true if the published value itself is genuine. The video says "you have the exact file the vendor published" and adds what a match does NOT say (hash b4).
- **P2-6 ·** Lab 39 step 4 types the command from a sticky note although page 10 says a reviewer reads "the exact planned command". The video makes that the lesson: step 3 of the plan was never written as a command (window b1, replaces b4).
- **P2-7 ·** Page 9 and Lab 40 step 4 order the upgrade IDF2SW first, CoreSW later, while page 4's flaw affects CoreSW alone. rollout b3 says so: "This time it's one switch. But Lab forty has a fix for both."

## Story
- **Cold open (problem): "Ten in the morning".** A what-if Tuesday: one covered line on CoreSW's backbone port, no error, and the second floor goes dark. The team checks the cable and restarts IDF2SW. Nobody asks "what changed?", and nobody could answer. Three missing things: reviewed, tested, a way back.
- **The covered note.** The command stays under a folded note from the open to window b2. ticket b1 puts the note INTO the ticket; window b1 unfolds it (it is step 3 of the plan); window b2 uncovers the command; replaces explains it.
- **Payoff (window, replaces):** the same line, inside CR-1042's Sunday window: the ping fails one minute later, the backout plan brings the floor back, curiosity comes after. **final** replays the open's exact picture: the floor stays lit.
- **Thread to Part 1:** the storm's four questions (NightBoard): "What settings?" is ticked in versions b3–b4 (backup, golden), "What did I change?" in final b2 (the ticket).
- **Every process does something on screen:** bars that end at a date, a switch that is erased and forgotten by seven records, a file whose code changes completely, a ticket that collects stamps, a list that is thrown away, lines that fall out of memory, a sheet that finds a gap.

## Scenes
| # | id | title | beats | words | min | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|---|---|
| 1 | open | Ten in the morning | 6 | 241 | 1.6 | — | `dark-morning`, new; HqNight by day, OneLineCard, Ticket | — |
| 2 | title | Changing It Safely | 1 | 8 | 0.1 | — | `title-icons` | — |
| 3 | map | The chapter map | 2 | 71 | 0.5 | — | `part-map`, two parts, current 1 | — |
| 4 | plan | Class plan | 4 | 122 | 0.8 | — | `class-plan` intro | Labs 39–40 |
| 5 | eol | End of life, end of support | 9 | 355 | 2.3 | lifecycle | `product-dates`, new; ServiceBars, DocSheet | G1 (b6) · exam pin |
| 6 | retire | Retiring a switch | 9 | 396 | 2.6 | lifecycle | `retire-switch`, new; RecordWall, StepWords | Lab 40 |
| 7 | kinds | Three kinds of software | 5 | 212 | 1.4 | software | `software-layers`, new; DeviceLayers | — |
| 8 | steps | Before you touch a switch | 5 | 199 | 1.3 | software | `update-path`, new; EightRail, DocSheet | — |
| 9 | hash | Is it the right file? | 5 | 188 | 1.2 | software | `hash-check`, new; HashTool | — |
| 10 | rollout | Test it, plan it, stage it | 6 | 228 | 1.5 | software | `update-rollout`, new; EightRail, HqNight by day | Lab 40 · exam pin |
| 11 | ticket | Five stages before anyone types | 9 | 345 | 2.3 | change-management | `change-ticket`, new; Ticket `CR-1042`, StagePics | Lab 39 |
| 12 | window | The same line, on a Sunday | 6 | 241 | 1.6 | change-management (Lab 39) | `change-window`, new; SmallNet, OneLineCard, Ticket | G2 (b4) |
| 13 | replaces | What the line really did | 6 | 238 | 1.6 | change-management (Lab 39) | `list-replaced`, new; ListPic, SmallNet, Ticket | — |
| 14 | types | Three routes for a change | 8 | 336 | 2.2 | change-management | `change-types`, new; RouteLanes, PersonGlyph, WallJack | exam pin |
| 15 | versions | Now, then, should | 7 | 277 | 1.8 | config-management | `three-configs`, new; ConfigCard × 3, NightBoard | — |
| 16 | running | Saved, or just running? | 6 | 277 | 1.8 | config-management (Lab 40) | `running-startup`, new; TwoStores, MonthLine | G3 (b2) · Lab 40 |
| 17 | audit | Golden against real | 7 | 287 | 1.9 | config-management (Lab 40) | `golden-audit`, new; DocSheet golden, ConfigCard, Ticket | Lab 40 |
| 18 | recipes | The kitchen, and the safe | 6 | 227 | 1.5 | config-management | `recipe-kitchen`, new; KitchenPics, SafePic | exam pin |
| 19 | which | Which one does the job? | 5 | 199 | 1.3 | compare | `need-match`, new; NeedCards | — |
| 20 | final | That Tuesday, again | 4 | 156 | 1.0 | — | `tuesday-again`, new; HqNight by day, Ticket, NightBoard | — |
| 21 | next | The map, complete | 2 | 83 | 0.5 | — | `part-map` closing | — |
| 22 | homework | Homework | 6 | 263 | 1.7 | — | `class-plan` homework | Labs 39–40 |
| | | **total** | **124** | **4,949** | **≈ 33** | | | |

Scene files: **np-3-1d.js** = open, eol, retire, kinds, steps, hash, rollout (owns OneLineCard (exported to e), ServiceBars, RecordWall, StepWords, DeviceLayers, EightRail, HashTool); **np-3-1e.js** = ticket, window, replaces, types (owns StagePics, ListPic, RouteLanes); **np-3-1f.js** = versions, running,
audit, recipes, which, final (owns TwoStores, MonthLine, KitchenPics, SafePic, NeedCards). title, map, plan, next and homework use teach.js.

## Conventions (Part 1's list, plus these)
Cue notation, keys, "drawn whole", color rule, documents look like documents, lanes and the 24-unit edge: Part 1's "Conventions used in every scene". "=" in the phone column = the same event in the phone geometry; a bare coordinate = the phone position.
- **C1 · Red** only for: the dark second floor and its stopped request (open b1–b3, window b3–b5). **Amber** = what-if, trap, drift, the dangerous line, a replay (replaces b1's dark floor is a replay: amber, tagged). **Neutral ✕** = ruled out (cable and switch in open b2, "adds" in replaces b1, "backup?" in running b4).
- **C2 · The covered line:** until window b2 the command is never readable anywhere: no text under the note, not in the ticket, not in a phone cell. Open's label is "one line".
- **C3 · Tracker:** FeatureTracker with n: 5, slots ['Life cycle', 'Safe updates', 'Change tickets', 'Three configs', 'Which one?'], noun 'topics', Part 1's BinderTracker settings (pillK, swap 'seq', phone dots). Slots fill at retire b8, rollout b4, types b6, recipes b4, which b4. It is off in open, final and all teach.js scenes.
- **C4 · Commands** are mono at 20 / 19 units on one line: the longest (38 characters) is 433 units on the phone, so a phone command card is x 28–512 with the prompt on the line above. `switchport trunk allowed vlan …` may be shortened to "… allowed vlan 70" only after it has been shown in full once.
- **C5 · Same place, same thing:** SmallNet never moves between ticket, window and replaces (desktop Part 1's coordinates; the pane version in ticket is its own small preset); HqNight in final is the open's frame 1.
- **C6 · One rail at a time:** update steps are round stones, change stages are stamps. They never share a scene, and neither is called by the other's word ("step" for updates and retiring, "stage" for a change).

## Shared drawings this part uses (specified in Part 1's file)
DocSheet (eol, retire, steps, types, audit), DocIcon `ticket, config, golden, backup, calendar, logical, ipam, cablemap, sla` (replaces, types, which), Ticket with its eight `stages`, `stamps` and `rows` (ticket, window, replaces, types, audit, final), SmallNet with `trunk { allowed, only, dropped }` and `dark` (ticket,
window, replaces), HqNight by day with `clock` and `cut` (open, rollout, final), ConfigCard with `lose` and `diff` (retire, window, versions, running, audit, recipes), NightBoard cards 2 and 4 (versions, final). From earlier chapters: LabStrip (np-1-4), FeatureTracker (np-1-8), CmdCard (np-2-1a: OneLineCard is a thin wrapper), WallJack
(np-2-2), PersonGlyph and TLine (np-2-3e), StoryGlyph (np-1-6: calendar, moon, envelope, padlock, magnifier, stopwatch, coin, pencil, prompt, paper), Glyph (np-1-2: printer, disks, rack, bell), KIT.

## Component specs (Part 2's own)
Checked for text collisions and edges with scratchpad l31/p2-layout.py (27 layouts, 169 boxes, 0 problems, both frames; text widths estimated). Everything else is a slot the builder settles with scripts/lesson-build/preview.mjs.
- **OneLineCard** (open, window, replaces, running) — CmdCard, one line, prompt above; `cover` 0..1 = the folded sticky note over the text (0 = readable), `note` 0..1 = the note unfolds to its own words. Desktop x 60–560, y 448–512; phone x 28–512, y 556–604.
- **ServiceBars** (eol) — four rows, two marks, one time arrow. Desktop: labels start (56, 150 + 46 n), bars x 262–880, y 132–156 + 46 n, marks x 470 / 730 with flags at y 112 and captions at y 350, pictures under them y 374–500. Phone: labels start (28, 152 + 58 n), bars UNDER their labels x 28–512, y 160–180 + 58 n, marks x 230 /
  400, flags y 122, captions y 392 at x 230 / 412, ONE picture in y 430–640. "Sold" ends at mark 1; the other three at mark 2; past mark 2 a hatch. Props: `ends [0..1] × 4`, `marks`, `icon` (position on the arrow), `crack`.
- **RecordWall** (retire) — seven mini cards (DocIcon, name, one "SW1" line with `state: 'known' | 'gone' | 'free' | 'retired'`). Desktop two columns, names start (500 / 710, 130 + 84 r); phone two columns start (44 / 290, 276 + 76 r). Order: Monitoring, Backups, Firewall · DNS, Diagrams, Licenses (with certificates), IPAM, Inventory.
- **StepWords** (retire) — five slots "1 move … 5 recycle": desktop x 160 + 160 n, y 476; phone x 66 + 101 n, y 616.
- **DeviceLayers** (kinds) — a switch cut open: hardware block with a chip, the operating system shelf, a crack and the piece that fits it; a flash drawer with image cards (reused by rollout b2).
- **EightRail** (steps, rollout) — eight stones; desktop x 110 + 106 n, y 110, names y 152; phone rows of four x 70 + 130 n, y 104 / 170, names + 34; a dashed gate after stone 4. Names: track, assess, read, verify, test, plan, deploy, document.
- **HashTool** (hash) — file → tool → code; codes are three groups of four mono characters + "…" at 24 (230 units); `compare` form = two codes under each other with a ✓ or a mark per character. Tag "example".
- **StagePics** (ticket) — one pane, one small picture per stage: note into paper; the two switches and the trunk; trunk with an amber gap; the PC's ping; a time arrow with "before"; the author's and the reviewer's view cones; a week strip; a closed keyboard.
- **ListPic** (replaces; **high risk**) — a clipboard at a door on the trunk; sheets slide, fall into a bin and come back; names "VLAN 10 / 20 / 50 / 70". The door stands ON SmallNet's trunk so chips and names are one thing: a chip without a name on the sheet stops at the door.
- **RouteLanes** (types) — three lanes with a gate: `standard` (stamp on the gate, stays open), `normal` (waits for three people), `emergency` (two people, quick; a folder fills BEHIND the target). Desktop lanes y 150 / 260 / 370; phone three cards 104 high.
- **TwoStores** (running; **high risk**) — a switch with two compartments, each holding a ConfigCard; one movement function for "lines fall out of memory", "lines rise from startup", "lines slide into startup". Never both cards amber at once.
- **MonthLine** (running) — "Mar · Apr · May" with a dot; desktop x 200–760, y 470; phone x 60–480, y 560.
- **KitchenPics**, **SafePic** (recipes) — card, plate, photo stack; the same stack becomes ConfigCards, then a safe closes round it.
- **NeedCards** (which) — one card at a time: a picture, the need in ≤ 5 words, the answer with its DocIcon; four family doors (desktop x 130 + 230 n, y 110; phone 2 × 2).
- **Four new Glyph kinds** (np-1-2, additive): `calendar31`, `update31` (a file with an arrow), `ticket31`, `golden31` (a card with a star).

### 1 · open — Ten in the morning (`dark-morning`, new; HqNight by day, OneLineCard, Ticket)
Set from frame 1: `HqNight` by day (clock "9:58", both floors lit, dots moving on the backbone, CoreSW in the MDF, IDF2SW in IDF-2; desktop its default place, phone the same preset), a "what if" chip start (40, 46). Lower
lane empty. The covered command is drawn as a folded sticky note, never as text.

b0 SAY: "Picture headquarters on a normal Tuesday, just before ten in the morning. A new printer is coming for the second floor. So somebody types one line on CoreSW, on the backbone port, to get ready for it. No error message. It looks fine."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | headquarters | the building's outline glows; "Headquarters" chip joins "what if" | = |
| «ten» | just before ten | the clock chip "9:58" pulses | end (516, 46) |
| «printer» | a new printer is coming | a printer glyph with a dashed outline drops into a second-floor room | = |
| «types» | types one line | OneLineCard (lower lane, x 60–560, y 448–512): "CoreSW ›" and a cursor | x 28–512, y 512–572 |
| «backbone» | on the backbone port | CoreSW and the bottom of the backbone glow | = |
| «error» | no error message | the typed line appears COVERED by a folded sticky note; "no error" beside it | "no error" under the note, y 600 |
| «fine» | looks fine | a small ✓? in --text-secondary, not green (drawn whole) | = |

b1 SAY: "At ten o'clock, the phone rings. The second floor is down. Floor2PC has lost its gateway, and with it the clinic's records. The desk phones up there have gone quiet too. And the switch upstairs, IDF2SW, still has all its lights on."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «ten» | ten o'clock | the clock turns to "10:00" | = |
| «rings→rings1» | the phone rings | a desk phone glyph shakes on floor 1 (sfx buzz) | = |
| «second» | the second floor is down | `floor2` → dark, red dot on the floor (not on the switch); `cut`: dots stop at CoreSW | = |
| «gateway» | lost its gateway | a request leaves Floor2PC's room, reaches IDF-2 and goes no farther, red ✕ | = |
| «records» | and the records | the tag "no gateway · no records" by floor 2 | under the building, y 500 |
| «quiet» | the desk phones | a second small tag "phones: no service" | same line, replaces it |
| «lights» | lights on | IDF2SW's lights blink normally, its box glows (drawn whole) | = |

b2 SAY: "Now find the cause. Most people go straight to the hardware. They check the backbone cable. They restart the switch upstairs. Both are fine, and the floor is still dark. The restart only cost them more time."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «hardware» | straight to the hardware | OneLineCard slides down to a slim folded note in the corner; a person glyph runs to IDF-2 | = |
| «cable» | check the cable | the backbone is ringed: ✓ "link up" | = |
| «restart» | restart the switch | IDF2SW's lights go out and come back | = |
| «fine» | both are fine | a neutral ✕ on "cable" and "switch" chips (ruled out) | chips in the lower lane |
| «dark» | still dark | the red dot pulses | = |
| «time» | more time | the clock runs to "10:25" (drawn whole) | = |

b3 SAY: "Here's the question nobody asked first: what changed? And when somebody does ask it, nobody can answer. The person who typed that line left for another site, sure that it worked. Nothing was written down. There isn't even a copy of the old settings to go back to."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | the question | a big card "What changed?" slides into the lower lane | y 512–576 |
| «nobody#2→nobody3b» | nobody can answer | three person glyphs, each with "?" | = |
| «typed» | typed that line | the folded note glows once | = |
| «site» | left for another site | the fourth person walks out of the right edge | = |
| «written» | nothing written down | an empty DocSheet outline "change log" with no rows | right of the card / under it |
| «copy» | not even a copy | an empty dashed ConfigCard "old settings?" beside it | = |
| «back» | to go back to | the dashed card fades to 40% (drawn whole) | = |

b4 SAY: "The switch was never broken. The way the change was made was. Nobody reviewed it. Nobody tested it. And nobody had a way back."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «broken» | the switch was never broken | IDF2SW gets a ✓ | = |
| «change» | the way the change was made | the folded note rings amber | = |
| «reviewed» | nobody reviewed it | dashed slot 1 "reviewed?" | three slots stacked |
| «tested» | nobody tested it | dashed slot 2 "tested?" | = |
| «way#2→way4b» | no way back | dashed slot 3 "a way back?" (drawn whole) | = |

b5 SAY: "I'm keeping that one line covered for now. If you remember chapter two point two, you may already have a guess, so hold on to it. Later in this class we'll run the very same line again, and that time it'll be caught in about a minute."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «covered» | covered for now | the folded note moves to the centre of the lower lane, a paper clip on it | = |
| «two#2→two5b» | chapter 2.2 | a small "chapter 2.2" tag on the note | = |
| «guess» | a guess | "?" on the note | = |
| «hold» | hold on to it | a paper clip snaps onto the note | = |
| «same» | the very same line | the note glows; the three slots light one by one | = |
| «caught» | caught | a stopwatch glyph | = |
| «minute» | in about a minute | "≈ 1 minute" beside it (drawn whole) | = |

Motion: the building is the picture throughout; the note, the clock and the person are the movers. No red once the floor's dot fades at b4 «broken» (it returns to a dim floor).
Phone: building y 80–480, everything else in y 500–640.

### 2 · title — Changing It Safely (`title-icons`)
visual { kicker: 'Network+ · Chapter 3.1 · Part 2', title: 'Changing It Safely', sub: 'End of support, updates, change tickets, and the three configurations.', icons: ['calendar31', 'update31', 'ticket31', 'golden31'], pill: { text: 'Part 2 of 2', cue: 'part0' } }.

b0 SAY: "This is chapter three point one, part two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «part» | part two | the "Part 2 of 2" pill (drawn whole) | = |

Motion: the icons fade in, the title rises. Phone: title 50 units on two lines ("Changing It" / "Safely").

### 3 · map — The chapter map (`part-map`, two parts, current 1)
visual: Part 1's `CHAPTER_3_1_MAP`, current: 1, previewCue 'mins', minutesCue 'mins', doneParts: true, donePop: 'last', recap { part: 0, chips: [['2A-01 → Fa0/1', 'jack0'], ['99.9% ≈ 43 min', 'uptime0'], ['−67 dBm', 'surveys0']] },
itemCues ['i1', 'i2', 'i3', 'i4', 'i5'], brightenCues { today: 1, have0: 0 }.

b0 SAY: "Here's the map: class two of two. Last class was knowing what you have. Documents that lead from a wall jack to one switch port. Uptime, turned into minutes. And surveys, that find the weak Wi-Fi."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Here's→here» | here's the map | "You are here" on Part 2 | = |
| «class→mins» | class two of two | "about N min" on both cards; Part 2's five items at 35% | = |
| «Last→last» | last class | Part 1's ✓ pops | = |
| «have→have0» | what you have | Part 1's card glows | = |
| «jack→jack0» | a jack to a port | chip 1 "2A-01 → Fa0/1" | replaces Part 1's compact line |
| «Uptime→uptime0» | uptime in minutes | chip 2 "99.9% ≈ 43 min" | replaces chip 1 |
| «surveys→surveys0» | surveys | chip 3 "−67 dBm" | replaces chip 2 |

b1 SAY: "Today is changing it safely. First, end of life, and end of support. Then software updates. Change management. Configuration management. And last, how to tell which document, or which process, a question is asking for."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Today→today» | today | Part 2's card glows | = |
| «life→i1» | end of life, end of support | item 1 to full | = |
| «updates→i2» | software updates | item 2 | = |
| «Change→i3» | change management | item 3 | = |
| «Configuration→i4» | configuration management | item 4 | = |
| «document→i5» | which document, which process | item 5 | = |

Motion: one card, chip or line per cue. Phone: Part 2's card open; Part 1 compact under it.

### 4 · plan — Class plan (`class-plan` intro)
Part 1's shared intro block for Part 2 (8 rows, `previewRows`, `doneO: 0.8`, its heights), labDesc `LAB_DESC_3_1`, labLabel `LAB_LABEL_3_1`, rowCues ['prev1', 'prev2', 'prev3', 'today', 'p', 'l39', 'l40', 'quiz'], labSlots { cue: 'labs' },
lineCues { p: { desc: 'topics0' }, l39: { desc: 'd39', opens: 'o39' }, l40: { desc: 'd40', opens: 'o40' } }, rowDesc { p: { d: 'Life cycle · updates · changes · configurations', p: ['p8 life cycle · p9 updates', 'p10 changes · p11 configs · p12'] },
quiz: { p: '80% finishes the chapter' } }, subCues { quiz: 'eighty3' }, videoShort { 2: 'Changing it safely' }, rowPulse { configs0: 'p', saved1: 'l39', purpose1: 'l39', back1: 'l39', missing2: 'l40', wipe2: 'l40', chapter3: 'quiz' }.

b0 SAY: "You've done part one, pages one to seven, and Lab thirty-eight. This video is today's class. Then your homework: pages eight to twelve, on retiring equipment, updating it, changing it, and keeping track of its settings."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one→prev1» | part one done | row 1 ticks ✓ | = |
| «seven→prev2» | pages one to seven | row 2 ticks | = |
| «thirty-eight→prev3» | Lab thirty-eight | row 3 ticks | = |
| «video→today» | today's class | row 4 highlighted | sub "Changing it safely" |
| «eight→p» | pages eight to twelve | row 5 "Read pages 8–12" | = |
| «retiring→topics0» | the topics | its description types | two lines |
| «settings→configs0» | its settings | the row pulses (drawn whole) | = |

b1 SAY: "Then two labs. Lab thirty-nine, The Change Window, opens the file you saved in Lab thirty-eight. You'll write a real change request for a printer network, make a mistake on purpose, and then bring the second floor back."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «labs→labs» | two labs | two dashed lab-row outlines | = |
| «thirty-nine→l39» | Lab thirty-nine | row "Lab 39: The Change Window" | = |
| «opens→o39» | opens the file | "opens brightwater-3-1-docs.pkt" types | line 3 |
| «saved→saved1» | saved in Lab thirty-eight | the row pulses | = |
| «request→d39» | a real change request | "~55 min · One change, start to finish" types | line 2 |
| «purpose→purpose1» | a mistake on purpose | the row pulses | = |
| «back→back1» | bring it back | the row pulses (drawn whole) | = |

b2 SAY: "Lab forty continues in that lab's file. You'll check a switch against a golden standard, fix what's missing through a ticket, and wipe an old switch clean before it leaves the building."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «forty→l40» | Lab forty | row "Lab 40: The Golden Standard" | = |
| «file→o40» | that lab's file | "opens brightwater-3-1-change.pkt" types | line 3 |
| «golden→d40» | a golden standard | "~50 min · A config check, a retirement" types | line 2 |
| «missing→missing2» | fix what's missing | the row pulses | = |
| «wipe→wipe2» | wipe an old switch | the row pulses | = |
| «leaves→leaves2» | before it leaves | the row glows (drawn whole) | = |

b3 SAY: "Then the chapter quiz, and it covers both classes. Eighty percent finishes chapter three point one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «quiz→quiz» | the chapter quiz | row 8 "Chapter quiz" | = |
| «Eighty→eighty3» | eighty percent | its sub types | = |
| «chapter#2→chapter3» | finishes the chapter | the row pulses (drawn whole) | = |

Motion: one row or line at a time. Phone: as 2.4 Part 2's intro.

### 5 · eol — End of life, end of support (`product-dates`, new; ServiceBars, DocSheet)
Set from frame 1: ServiceBars' empty chart (four row labels at 45%, a time arrow at the foot), CoreSW's icon at the left end of the arrow. Labels: "Sold", "Fixes and patches", "Technical support", "Replacement parts".

b0 SAY: "Let's start with equipment getting older. Every product has a life cycle, and the vendor publishes the dates. Two of them matter most, and their names are easy to mix up: end of life, and end of support."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «older» | getting older | the CoreSW icon moves a step along the time arrow | = |
| «cycle» | a life cycle | the four row labels come to full | = |
| «dates» | the dates | two dashed date marks (x 470, x 730) | x 230, x 400 |
| «mix» | easy to mix up | both flags read "end of …" with the last word blank | flags "EO…" |
| «life#2→life0b» | end of life | flag 1 fills: "EOL" | = |
| «support» | end of support | flag 2 fills: "EOS" (drawn whole) | = |

b1 SAY: "End of life, E O L, comes first. The vendor stops making the product, selling it, or developing it. That sounds final, but your switch doesn't notice. It keeps working, and support and updates usually continue for a while."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «first» | comes first | mark 1 glows; its caption "end of life" | = |
| «selling» | selling it | all four bars grow to mark 1; "Sold" STOPS there (closed end cap) | = |
| «final» | sounds final | "?" on the CoreSW icon | = |
| «working» | keeps working | the icon's lights blink, ✓ "still working" | = |
| «continue» | support continues | the other three bars grow on past mark 1 (drawn whole) | = |

b2 SAY: "End of support, E O S, comes later, often years later. That's the day the help stops. No more software fixes or security patches. No technical support. And no replacement hardware."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «later» | later | the icon moves on to mark 2 | = |
| «stops» | the help stops | mark 2 glows; its caption "end of support" | = |
| «fixes» | no fixes or patches | bar 2 stops at mark 2 | = |
| «technical» | no technical support | bar 3 stops | = |
| «replacement» | no replacements | bar 4 stops; past mark 2 the chart is hatched "nothing" (drawn whole) | = |

b3 SAY: "Here's an aid. At end of life, it leaves the store. At end of support, nobody picks up the phone. Vendors often publish more dates in between, such as the end of software maintenance. You don't need those. The order stays the same: the store first, the help last."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «store» | leaves the store | a shop glyph with "closed" under mark 1 (y 390) | y 450 |
| «phone» | nobody picks up | a phone glyph, ringing lines, no answer, under mark 2 | = |
| «between» | more dates in between | two small gray ticks between the marks | = |
| «need» | you don't need those | the ticks fade to 25% | = |
| «order» | the order | an arrow from the shop to the phone | = |
| «help» | the help last | "1 · store  2 · help" (drawn whole) | = |

b4 SAY: "Why does that second date matter so much? Say someone finds a new vulnerability in that switch's software, a month after support ends. The vendor won't fix it, so the hole stays open for as long as you keep the switch. And if the switch breaks, there's no replacement under contract."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «second» | that second date | mark 2 glows; shop and phone fade | = |
| «vulnerability» | a new vulnerability | in the hatched part a crack appears on the CoreSW icon (amber) | = |
| «month» | a month after | "+ 1 month" tag on the time arrow | = |
| «fix» | won't fix it | a patch glyph comes from mark 2 and stops short, neutral ✕ | = |
| «open» | stays open | the crack stays; an arrow "attackers" points at it | = |
| «keep» | as long as you keep it | the time arrow runs on past the hatch, the crack still open | = |
| «breaks» | if it breaks | the icon goes dark, amber "what if" tag | = |
| «replacement» | no replacement | an empty dashed box "replacement" (drawn whole) | = |

b5 SAY: "There's a paper cost too. Many security standards count unsupported equipment as a finding, a problem the auditor writes down and you have to fix, even if nothing has broken yet."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «paper» | a paper cost | the b4 items fade; a DocSheet "Audit report" slides in (right, x 560–900, y 340–500) | y 440–620 |
| «unsupported» | unsupported equipment | row "CoreSW · past end of support" | = |
| «finding» | a finding | amber stamp "finding" | = |
| «fix» | you have to fix it | "fix by: …" with a gray bar | = |
| «broken» | nothing broken | the icon is lit and working, ✓ (drawn whole) | = |

b6 (predict) SAY: "So you decide. Say the vendor stops selling CoreSW's model this year, and support ends four years from now. What do you do this year? Do you replace it now, plan the replacement, or leave it until it fails?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «selling» | stops selling this year | the report leaves; the marks read "this year" and "+ 4 years"; "what if" tag | = |
| «four» | four years | four small year ticks between them | = |
| «this#2→this6b» | this year | the icon stands at mark 1 | = |
| «replace» | replace it now | card A "replace now" | three cards stacked, y 440–620 |
| «plan» | plan it | card B "plan it" | = |
| «leave» | leave it | card C "wait until it fails" (drawn whole) | = |

b7 SAY: "Plan it. It still gets patches, so nothing is on fire. Put both dates in the inventory, so the new switch is in the budget a year or two before support ends. If you first asked which of the two dates had arrived, you've got the method."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Plan→plan7» | plan it | card B ✓; A and C dim | = |
| «patches» | still gets patches | bar 2 pulses, still running | = |
| «inventory» | the inventory | the cards leave; a DocSheet row "CoreSW · EOL · EOS" with both dates as gray bars | = |
| «budget» | in the budget | a coin glyph lands on year ticks 2–3 "order here" | = |
| «which» | which date had arrived | mark 1 glows, mark 2 stays dim | = |
| «method» | you've got the method | ✓ (drawn whole) | = |

b8 (exam pin) SAY: "On the exam: end of life means it's no longer made or sold. End of support means no more patches, support, or replacements, so you replace it before that date."

- pin `{ type: 'exam' }`

Motion: the four bars are the idea: one ends at the first mark, three at the second. The icon walks the time arrow.
Phone: bars full width under their labels; the lower lane holds one picture at a time.

### 6 · retire — Retiring a switch (`retire-switch`, new; RecordWall, StepWords)
Set from frame 1: SW1 (switch icon, desktop (200, 230), phone (270, 150)) working, lights on, under it "SW1 · the first clinic switch"; the right side empty; the StepWords strip empty (desktop y 470, phone y 610).

b0 SAY: "Now a switch that has reached that point. SW1, Brightwater's original switch, runs out of support next spring. The inventory said so, and in January the team ordered a new one. So pull the plug on the old one, and put it in the recycling? That's the mistake."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «SW1» | SW1 | the icon and its name glow | = |
| «spring» | next spring | a tag "EOS: next spring" | = |
| «January» | in January | a calendar glyph "January: ordered", a boxed new switch beside it | y 250 |
| «plug» | pull the plug | an amber ghost hand on the power cord | = |
| «recycling» | the recycling | an amber dashed path from SW1 to a bin at the right (drawn whole) | = |
| «mistake» | the mistake | neutral ✕ on the path (drawn whole) | = |

b1 SAY: "Retiring a device properly is called decommissioning. It's a process, because two places still hold information. The switch holds your secrets. And your records still believe that the switch exists."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «decommissioning» | decommissioning | the bin and path fade; title "Decommissioning" types | = |
| «two» | two places | two glows: SW1, and the empty right side | = |
| «secrets» | your secrets | a padlock with key glyphs appears INSIDE SW1 | = |
| «records» | your records | RecordWall: seven small cards draw at the right, each with an "SW1" line | y 250–560, 2 columns |
| «exists» | still believe it exists | the seven "SW1" lines glow (drawn whole) | = |

b2 SAY: "Step one: a change request, with a date. One Sunday in March, the new switch goes in, and SW1's work moves over to it. Step two: one last backup of its configuration, for your records."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «request» | a change request | a small Ticket "Replace SW1" (top right) | = |
| «Sunday» | one Sunday in March | the calendar turns to "March · Sunday" | = |
| «moves» | the work moves over | three cables slide from SW1 to the new switch; StepWords 1 "move" | = |
| «two» | step two | StepWords slot 2 glows | = |
| «backup» | one last backup | a ConfigCard copy slides out of SW1 to a server glyph; StepWords 2 "copy" | = |

b3 SAY: "Step three is the one people skip: erase it. An old switch's configuration holds passwords, keys, V P N secrets, and the S N M P community, which works like a password for monitoring tools. And some Cisco passwords in there are only scrambled. They come back in seconds."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | step three | StepWords slot 3 glows; RecordWall dims to 35% | hidden |
| «configuration» | its configuration | SW1's ConfigCard opens large (x 440–880, y 120–400) | x 28–512, y 230–500 |
| «passwords» | passwords | line 1 "enable secret ▮▮▮▮" | = |
| «keys» | keys | line 2 "key ▮▮▮▮" | = |
| «V#1→vpn3» | VPN secrets | line 3 "VPN secret ▮▮▮▮" | = |
| «community» | the SNMP community | line 4 "snmp-server community ▮▮▮▮" | 19 units, two lines |
| «tools» | monitoring tools | a small gauge glyph on line 4 | = |
| «scrambled» | only scrambled | a fifth line "password 7 ▮▮▮▮", amber | = |
| «seconds» | back in seconds | its bars turn into dots, "readable" (drawn whole) | = |

b4 SAY: "On a Cisco switch, there are two things to erase. The saved configuration, and a separate file called vlan dot dat, which holds the VLAN list. Miss the second one, and whoever gets the switch next can still read how your network was divided."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | two things | the ConfigCard shrinks to the left; a second dashed card outline beside it | side by side, 236 wide |
| «saved» | the saved configuration | card 1's title "startup-config"; its lines fall away, "erased" | = |
| «separate» | a separate file | card 2 draws, title "vlan.dat" | = |
| «list» | the VLAN list | its lines "10 Staff · 20 Exam · 50 Voice" | three lines |
| «Miss» | miss it | card 2 glows amber | = |
| «next» | the next owner | a person glyph with a magnifier looks at card 2 | under it |
| «divided» | how it was divided | its three lines pulse (drawn whole) | = |

b5 SAY: "So erase both, and it's clean. A server's disk needs more thought, and there are three levels. Clear means you overwrite it. Purge goes deeper, so that even a specialist lab can't get the data back. And destroy means you shred it, or crush it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «both» | both erased | card 2's lines fall away; ✓ on both; StepWords 3 "erase" | = |
| «disk» | a server's disk | the cards leave; three disk glyphs in a row (x 200 / 480 / 760, y 260) | x 100 / 270 / 440 |
| «three» | three levels | numbers 1, 2, 3 under them | = |
| «Clear» | clear | disk 1's surface fills with 0s, "clear" | = |
| «Purge» | purge | disk 2 goes blank through and through, "purge" | = |
| «lab» | a specialist lab | a microscope glyph over disk 2 finds nothing | = |
| «destroy» | destroy | disk 3 breaks into strips, "destroy" | = |
| «crush» | or crush | the strips fall (drawn whole) | = |

b6 SAY: "Step four: everything that still knows it. Monitoring stops watching it, or it'll raise an alarm all night. The backup job skips it. Firewall rules and DNS names that mention it go. The diagrams lose a box. And you take back its licenses, and cancel its certificates, its digital I D."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | step four | the disks leave; RecordWall returns to full; StepWords slot 4 glows | = |
| «Monitoring» | monitoring | card 1's "SW1" line is struck and falls | = |
| «alarm» | an alarm all night | a bell on card 1 goes still | = |
| «backup» | the backup job | card 2's line falls | = |
| «Firewall» | firewall rules and DNS | card 3 "Firewall · DNS": its line falls | = |
| «diagrams» | the diagrams | card 4's small box disappears | = |
| «licenses» | licenses | card 5 "Licenses · certificates": a tag returns to a shelf | = |
| «certificates» | certificates | its seal gets a "cancelled" strike | = |

b7 SAY: "Two records need more care. In IPAM, you release the address, so another device can use it. But in the inventory, don't delete the row. Mark it retired, with the date, because somebody may ask where that switch went."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Two» | two records | cards 6 and 7 grow, the others dim | = |
| «IPAM» | in IPAM | card 6 "IPAM": SW1's address row glows | = |
| «release» | release the address | its state flips to "free" | = |
| «another» | another device | a new device icon takes the freed address | = |
| «delete» | don't delete | card 7 "Inventory": an amber eraser, neutral ✕ | = |
| «retired» | mark it retired | the row reads "SW1 · retired" + a date bar; StepWords 4 "remove" | = |
| «ask» | somebody may ask | a "?" bubble meets the row, ✓ | = |

b8 SAY: "Step five: a certified recycler, with the serial number written down. For disks, you may also need a certificate of destruction. That's all five steps, and here they are in five words: move, copy, erase, remove, recycle. In Lab forty, you'll erase OldSW, a spare from the original clinic, and clear every record of it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «recycler» | a certified recycler | SW1, dark and empty, rides to a recycler truck | = |
| «serial» | the serial number | a slip with a gray serial bar stays behind | = |
| «certificate» | a certificate | a second slip "certificate of destruction" | = |
| «five#3→five8c» | five words | the StepWords strip moves up, its five slots empty | = |
| «move» | move | word 1 | = |
| «erase» | copy, erase | words 2 and 3 | = |
| «recycle» | remove, recycle | words 4 and 5 (sfx chime) | = |
| «OldSW» | OldSW | a LabStrip "Lab 40 · retire OldSW" | = |
| «record» | clear every record | the strip pulses (drawn whole); the tracker's slot 1 fills | = |

Motion: things leave: cables, lines, cards' rows, then the switch itself. The StepWords strip keeps the count.
Phone: SW1 at the top, one large object under it, the strip at y 610.

### 7 · kinds — Three kinds of software (`software-layers`, new; DeviceLayers)
Set from frame 1: DeviceLayers: one switch drawn as a tall cut-away with two empty shelves (hardware at the bottom); desktop x 80–440, y 110–430, phone x 60–480, y 100–380. Examples appear beside it (desktop x 500–900, phone y 410–620).

b0 SAY: "Now the equipment you're keeping. It runs software, and software needs looking after too. The exam names three kinds of update. You can tell them apart by asking which part of the device each one touches."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «keeping» | you're keeping | the cut-away's outline glows; "CoreSW" on it | = |
| «software» | it runs software | the shelves light in turn | = |
| «three» | three kinds | three empty name tags | under it |
| «part» | which part | a pointer runs up the cut-away | = |

b1 SAY: "At the bottom is the hardware, and the low-level software stored inside it is called firmware. It might be the boot code that starts a switch, or the program inside an access point or a UPS. Say laptops drop when they walk between two access points. New firmware on the access points might fix that."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «hardware» | the hardware | the bottom block (chips) glows | = |
| «firmware» | firmware | a chip label "firmware"; tag 1 fills | = |
| «boot» | boot code | "boot code" by the chip | = |
| «access» | an access point or a UPS | an AP and a UPS beside it, each with the same chip | = |
| «drop» | laptops drop | a laptop glyph walks between two APs and its link breaks | y 480 |
| «New» | new firmware | the chips in both APs refresh | = |
| «fix» | might fix it | the laptop walks again, its link holds (drawn whole) | = |

b2 SAY: "Above that runs the operating system. On a Cisco switch it's one file, the I O S image, and the switch loads it from flash, its built-in storage, when it starts. An upgrade swaps that file for a newer version, often with new features."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «operating» | the operating system | shelf 2 fills "operating system"; tag 2 fills; the APs leave | = |
| «file» | one file | a file card "IOS image (.bin)" beside it | = |
| «flash» | from flash | the card sits in a drawer "flash" | = |
| «starts» | when it starts | an arrow lifts it onto shelf 2 | = |
| «upgrade» | an upgrade | a second card "newer version" slides into the drawer | = |
| «swaps» | swaps the file | shelf 2 takes the new one | = |
| «features» | new features | a small "+" on shelf 2 (drawn whole) | = |

b3 SAY: "And the smallest is a patch, or bug fix. It repairs one specific problem, such as a flaw that lets an attacker crash the switch. On many switches, that repair arrives inside a whole new image, so read what each version fixes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «patch» | a patch | a small crack on shelf 2 and a piece that fits it; tag 3 fills | = |
| «one» | one specific problem | only the crack glows | = |
| «crash» | crash the switch | an arrow at the crack makes the lights stutter (amber) | = |
| «repair» | that repair | the piece closes the crack, ✓ | = |
| «inside» | inside a whole image | the piece sits inside the image card | = |
| «read» | read what it fixes | the card's line "fixes: 1 flaw" | = |

b4 SAY: "Vendors use these words loosely, and on a real download page the line between operating system and firmware blurs. What doesn't change is the job. All of it has to be tracked, tested, and updated."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «loosely» | loosely | tags 1 and 2 drift together | = |
| «page» | a download page | a small page "firmware / OS image" | = |
| «blurs» | the line blurs | the line between shelf 1 and 2 turns to dots | = |
| «job» | the job | the three tags line up | = |
| «tracked» | tracked, tested, updated | three ticks, one per word (drawn whole) | = |

Motion: one part of one switch per beat. Phone: the cut-away on top, one example under it.

### 8 · steps — Before you touch a switch (`update-path`, new; EightRail, DocSheet)
Set from frame 1: EightRail (eight empty numbered stones, desktop y 110, x 110 + 106 n; phone two rows of four, y 104 / 170, x 70 + 130 n), a dashed gate after stone 4. Below it a stage area (desktop y 170–480, phone y 220–640).

b0 SAY: "So how do you update safely? Last class, an advisory arrived, a notice about one specific vulnerability, and the inventory showed that CoreSW was affected. The instinct is to download the fix, and install it tonight."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «advisory» | an advisory | a DocSheet "Vendor advisory" slides in at the left | centred |
| «vulnerability» | one vulnerability | its row "3560 · older than 15.2(7)" | two lines |
| «inventory» | the inventory | a small inventory row slides beside it | under it |
| «CoreSW» | CoreSW was affected | the row "CoreSW · 3560" glows amber | = |
| «download» | download the fix | a file drops toward CoreSW | = |
| «tonight» | install it tonight | an amber "tonight?" on the file (drawn whole) | = |

b1 SAY: "Slow down. There are eight steps, and the first four happen before anything touches the switch. Step one, track. Somebody reads those advisories, for the models in your inventory. That's how you knew at all."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Slow» | slow down | the file stops in the air and returns | = |
| «eight» | eight steps | the eight stones light in a wave | = |
| «four» | the first four | the gate glows; "nothing touched yet" over stones 1–4 | under the first row |
| «track» | track | stone 1 fills "track" | = |
| «models» | the models you own | the advisory's row links to the inventory row | = |
| «knew» | how you knew | the link pulses (drawn whole) | = |

b2 SAY: "Step two, assess. How bad is it? Advisories often carry a severity score, C V S S, from zero to ten. Nine and above is critical. Seven to eight point nine is high. Then ask the question no score can answer: do we even use the part that's broken?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «assess» | assess | stone 2 fills "assess" | = |
| «score» | a severity score | the sheets move aside; a 0–10 scale draws (x 120–840, y 300) | x 40–500, y 330 |
| «ten» | zero to ten | the numbers 0 and 10 | = |
| «critical» | nine and above | the last part labelled "critical 9.0–10" | label above |
| «high» | seven to 8.9 | the part before it "high 7.0–8.9" | label below |
| «question» | the question | a card "Do we use it?" | y 470 |
| «broken» | the part that's broken | CoreSW's icon with the cracked part ringed (drawn whole) | = |

b3 SAY: "Step three, read the release notes, the vendor's document for each version. What does it fix? What does it need? What's still broken in it? If this version wants more memory than CoreSW has, you want to learn that from a page, and not at midnight, from a switch that won't start."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | step three | stone 3 fills "read"; the scale leaves | = |
| «notes» | the release notes | a DocSheet "Release notes · 15.2(7)" | = |
| «fix» | what it fixes | row 1 "fixes" ✓ | = |
| «need» | what it needs | row 2 "needs: memory, license" | = |
| «still» | what's still broken | row 3 "known issues" | = |
| «memory» | more memory | row 2 glows amber | = |
| «page» | from a page | the page glows, daylight | = |
| «midnight» | not at midnight | a dark switch with a moon, at 40% (what-if) | beside the page |

b4 SAY: "Step four, verify the file, as soon as it's downloaded. That one's short to say, and it's the step I'd like you to understand, not just remember."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «verify» | verify the file | stone 4 fills "verify" | = |
| «downloaded» | as soon as it's downloaded | the file card lands on a desk before the gate | = |
| «short» | short to say | the rail dims to 45% | = |
| «understand» | understand it | the file card grows to the centre (drawn whole) | = |

Motion: one stone per step, one picture under it. Phone: rail in two rows of four; the picture in y 220–640.

### 9 · hash — Is it the right file? (`hash-check`, new; HashTool)
Set from frame 1: the file card at the centre left ("15.2(7) image"), the rail gone except a "step 4" chip start (40, 46). HashTool desktop: file x 60–300, tool x 380–540, code x 600–900, y 170–300; phone: file y 90–190, tool y 230–300, code y 340–400.

b0 SAY: "You've just downloaded a file that'll run your whole core switch. Two things could be wrong with it. It could've been damaged on the way. Or somebody could've changed it, on purpose."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «file» | the file | the file card glows | = |
| «core» | your core switch | a thin line from it to CoreSW | = |
| «Two» | two things | two dashed slots under the file | = |
| «damaged» | damaged | slot 1: the file with torn pixels | = |
| «changed» | changed it | slot 2: the file with a small hidden insect (amber) (drawn whole) | = |
| «purpose» | on purpose | a plain person glyph beside slot 2 (drawn whole) | = |

b1 SAY: "They'd look the same in your downloads folder. So you run a hash tool, such as SHA two fifty-six. A hash is a fingerprint of a file. Put in a file of any size, and out comes a short code, always the same length."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «same» | look the same | both slots shrink to identical file icons | = |
| «tool» | a hash tool | the tool box draws, "SHA-256" | = |
| «fingerprint» | a fingerprint | a fingerprint glyph on the tool | = |
| «any» | any size | a small and a huge file slide in, one after the other | = |
| «code» | a short code | "37cc 3ca7 b9ff …" types out of the tool | three groups fit |
| «length» | the same length | a bracket "always 64 characters" (drawn whole) | = |

b2 SAY: "The same file always gives the same code. Now flip one bit in it, a single one that becomes a zero. You'd expect the code to change a little. It comes out completely different."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «same» | the same code | the file goes through twice: the same code twice, "=" | = |
| «flip» | flip one bit | the bits "0110 0101" appear on the file; the last is ringed | = |
| «zero» | becomes a zero | it flips: "0110 0100" | = |
| «expect» | you'd expect | the old code stays, one character blurred "a little?" | = |
| «completely» | completely different | the new code types under the old: "ccbc ae80 c2c7 …"; each differing character is marked (drawn whole) | = |
| «different» | different | "≠" between the two (drawn whole) | = |

b3 SAY: "And that's the check. The vendor publishes the code of the real file on its website. You work out yours, and compare the two. If they match, you have the exact file the vendor published, neither damaged nor altered. If they don't, delete it, and download it again."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «vendor» | the vendor publishes | a web page card with "37cc 3ca7 b9ff …" (right) | top |
| «website» | on its website | the page card's address bar glows | = |
| «yours» | you work out yours | your code under it | = |
| «compare» | compare | the two line up, group by group | = |
| «match» | they match | three ✓ under the groups, "✓ same file" (sfx pop) | = |
| «damaged» | neither damaged | the torn file is ruled out, neutral ✕ | = |
| «altered» | nor altered | the changed file is ruled out | = |
| «delete» | delete it | in a small second row, "ccbc …" ≠: the file drops into a bin | = |
| «again» | download again | a fresh file arrives (drawn whole) | = |

b4 SAY: "Now, know what a match doesn't say. It doesn't say the software is good. The vendor's own bugs are in the vendor's own file. That's what step five is for."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «match» | what a match doesn't say | the "✓ same file" tag glows | = |
| «good» | is good | a second tag "✓ good file?" with "?" | under it |
| «bugs» | the vendor's bugs | the genuine file opens: one small crack inside | = |
| «five» | step five | the rail's stone 5 lights at the top (drawn whole) | = |

Motion: the code typing twice and the marks on the differing characters. The two codes are REAL SHA-256 values of a one-line example text (p2-numbers.py), shortened to 12 characters and tagged "example".
Phone: three stacked bands; codes 24 units mono, 12 characters + "…".

### 10 · rollout — Test it, plan it, stage it (`update-rollout`, new; EightRail, HqNight by day)
Set from frame 1: EightRail with stones 1–4 done, the gate open; HqNight at the right (desktop x 520–920 region preset, phone y 330–640) at 45%.

b0 SAY: "Step five, test it on a spare switch first, the same model if you can. If something's wrong with it, it costs you an afternoon. On CoreSW, it would cost the whole building its network."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «test» | test it | stone 5 fills "test" | = |
| «spare» | a spare switch | a switch on a bench at the left, "spare"; the file goes in | y 230–310 |
| «wrong» | something's wrong | the spare's light stutters (amber) | = |
| «afternoon» | an afternoon | a clock "1 afternoon" beside it | = |
| «CoreSW» | on CoreSW | HqNight comes to full, CoreSW ringed | = |
| «building» | the whole building | the building's rooms pulse amber (what-if) (drawn whole) | = |

b1 SAY: "Step six, plan the change. That means a change request, a maintenance window, and a backup of the configuration. And a way back, called a rollback plan."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «plan» | plan the change | stone 6 fills "plan"; the bench leaves | = |
| «request» | a change request | a Ticket "Upgrade CoreSW" | = |
| «window» | a window | its row "window" + a calendar glyph | = |
| «backup» | a backup | its row "backup" + a ConfigCard sliding to a server | = |
| «way» | a way back | its row "way back" glows | = |
| «rollback» | a rollback plan | "rollback plan" types in it (drawn whole) | drawn whole |

b2 SAY: "On a switch, that way back is often easy, because flash usually has room for both images. Leave the old one there. If the new one misbehaves, you tell the switch to start from the old file, and reload."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «flash» | flash | the drawer "flash" from scene 7 opens under the ticket | = |
| «both» | both images | "old image" and "new image" side by side in it | = |
| «Leave» | leave the old one | the old card gets a "keep" tag | = |
| «misbehaves» | misbehaves | the new card shakes, amber | = |
| «old#2→old2b» | the old file | the start arrow swings from new to old (drawn whole) | = |
| «reload» | and reload | the switch's lights go off and on, ✓ (drawn whole) | = |

b3 SAY: "Step seven, deploy in stages. This time it's one switch. But Lab forty has a fix for both, and the order matters: IDF2SW first, because one floor depends on it, and CoreSW later, because everybody does. A bad surprise hits one device, instead of all of them."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «stages» | in stages | stone 7 fills "deploy"; ticket and drawer leave; the building to the centre | = |
| «one» | one switch | CoreSW glows alone | = |
| «both» | a fix for both | both switches get a dashed "update" ring; "Lab 40" chip | = |
| «IDF2SW» | IDF2SW first | "1" on IDF2SW; its floor glows | = |
| «CoreSW» | CoreSW later | "2" on CoreSW; both floors glow | = |
| «surprise» | a bad surprise | floor 2 alone flickers amber | = |
| «instead» | instead of all | floor 1 stays lit, ✓ | = |

b4 SAY: "Step eight, verify and document. Check the version it's running now. Check that PCs still get addresses, and still reach the servers. Then put the new version in the inventory. Do that every time, and each model ends up on one approved version. Remember that idea of an approved version. It's coming back."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eight» | step eight | stone 8 fills "document" | = |
| «version» | the version | "15.2(7)" on CoreSW's tag, ✓ | = |
| «addresses» | addresses | a PC gets ✓ "address" | = |
| «servers» | reach the servers | a dot runs PC → server ✓ | = |
| «inventory» | the inventory | the inventory row types the new version | = |
| «approved» | one approved version | both switches carry the same star tag "approved" | = |
| «Remember» | remember that | the star glows | = |
| «back» | coming back | the tracker's slot 2 fills (drawn whole) | = |

b5 (exam pin) SAY: "On the exam: read the release notes, check the hash, test on a spare, back up and open a change, then update one device before the rest."

- pin `{ type: 'exam' }`

Motion: the file travels: bench, drawer, floor 2, core. Phone: rail on top, one picture under it.

### 11 · ticket — Five stages before anyone types (`change-ticket`, new; Ticket `CR-1042`, StagePics)
Set from frame 1: an empty Ticket (desktop box [60, 170, 520, 480], phone [28, 180, 512, 420]) under a rail of eight stage dots (desktop y 110, names under them at 20; phone dots only, the current name at y 150). The picture pane beside it (desktop
x 560–900, y 170–480; phone y 440–640). Stage names: Request · Assess · Plan · Approve · Schedule · Implement · Verify · Close.

b0 SAY: "Step six said, open a change request, and that's the heart of today's class. Many outages don't come from broken parts. They come from changes. Change management makes each change deliberate, reviewed, and reversible, and leaves a record of it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «request» | a change request | the empty ticket glows | = |
| «heart» | the heart of today | the stage dots flash once in a wave | = |
| «parts» | broken parts | in the pane: a broken cable, small | = |
| «changes» | from changes | the folded sticky note from the open lands beside it, larger | = |
| «deliberate» | deliberate | word tag 1 | three tags stacked |
| «reviewed» | reviewed | word tag 2 | = |
| «reversible» | reversible | word tag 3 | = |
| «record» | a record | the ticket's edge glows (drawn whole) | = |

b1 SAY: "It all runs on a ticket, so nothing happens off the books. Let's follow the one from your next lab, C R ten forty-two: that second-floor printer. It goes through eight stages, and I'll stamp them one at a time."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «ticket» | a ticket | the pane clears; the ticket's header draws | = |
| «books» | off the books | the sticky note sinks INTO the ticket's paper | = |
| «ten» | CR-1042 | "CR-1042" types as its number | = |
| «printer» | the printer | title "Printer VLAN, floor 2" | = |
| «eight» | eight stages | the eight dots pop in a wave, names under them | dots only |
| «stamp» | stamp them | a stamp tool hovers over dot 1 (drawn whole) | = |

b2 SAY: "Stage one, the request. What, why, who's asking, and which devices. Here: add VLAN seventy for printers, and carry it upstairs to IDF2SW. Two switches are involved, CoreSW and IDF2SW."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «request» | the request | dot 1 stamped "Request" (sfx pop) | name at y 150 |
| «What» | what, why, who, which | four blank row labels: what · why · who · where | = |
| «VLAN» | add VLAN 70 | row "what: add VLAN 70, printers" | = |
| «upstairs» | carry it upstairs | in the pane: SmallNet's two switches and the trunk, a chip "70" waiting at CoreSW | = |
| «Two» | two switches | row "where: CoreSW, IDF2SW"; both icons glow | = |

b3 SAY: "Stage two, assess the risk and the impact. What could break, for whom, and for how long? Look at the drawing. The backbone trunk is the second floor's only way out. One mistake on it, and the whole floor is cut off. So write that on the ticket."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «assess» | assess | dot 2 stamped | = |
| «break» | what could break | the pane's trunk glows | = |
| «drawing» | look at the drawing | the layer 2 dress settles, chips 10 · 20 · 50 on the trunk | = |
| «only» | the only way out | a dot runs from the floor over the trunk | = |
| «mistake» | one mistake | the trunk gets an amber gap (what-if) | = |
| «write» | write that | row "risk: trunk error cuts off floor 2" types | two lines |
| «ticket» | on the ticket | the row glows (drawn whole) | = |

b4 SAY: "Stage three, the plan, and it has three parts. The exact steps, in order. A test, so you'll know whether it worked. Ours is simple: Floor2PC pings its gateway. And a backout plan: how you undo it if it goes wrong."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «plan» | the plan | dot 3 stamped | = |
| «three#2→three4b» | three parts | three rows: steps · test · backout | the earlier rows fold |
| «steps» | the exact steps | the "steps" row opens: 1 back up · 2 VLAN 70 on CoreSW · 3 a small sticky note | = |
| «test» | a test | the "test" row glows | = |
| «pings» | Floor2PC pings | "Floor2PC pings 10.61.10.1" types; the pane's PC sends a ping, ✓ | = |
| «backout» | a backout plan | the "backout" row glows | = |
| «undo» | undo it | a back arrow on it | = |

b5 SAY: "Backout plan, rollback plan: two names for the same thing. You write it before the change, while you're calm and everything still works. Ours says: put the trunk's list back to ten, twenty, and fifty. If that isn't enough, restore the backups from step one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «rollback» | two names | "= rollback" beside "backout" | = |
| «before» | before the change | the row sits left of a "change" line on a small time arrow in the pane | = |
| «calm» | while you're calm | a calm face glyph before the line | = |
| «list» | the trunk's list | "list back to 10, 20, 50" types | = |
| «enough» | if that isn't enough | a second line starts | = |
| «restore» | restore the backups | "or restore the backups" types; two ConfigCards in the pane | = |

b6 SAY: "Stage four, approval. A manager signs it, or the change advisory board, the CAB: a group that looks at changes before they happen. That's not there to slow you down. You can't see your own blind spot. A second person often can."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «approval» | approval | dot 4 waits, dashed | = |
| «manager» | a manager | one person glyph with a pen | = |
| «board» | the CAB | three person glyphs round a table, "CAB" | = |
| «happen» | before they happen | the ticket lies on their table, not yet sent on | = |
| «slow» | slow you down | a small hourglass, neutral ✕ | = |
| «blind» | a blind spot | the author's view cone with a gap in it; an amber dot in the gap | = |
| «second» | a second person | a second cone covers the gap (drawn whole) | = |
| «can» | often can | dot 4 stamped "Approve" (drawn whole) | = |

b7 SAY: "Stage five, schedule it, and tell people. You pick a maintenance window, a time agreed in advance, when the change disturbs the fewest people. For the clinic, that's Sunday. And you warn the second floor before it happens."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «schedule» | schedule | dot 5 waits | = |
| «window» | a maintenance window | a week strip in the pane, a window frame looking for a place | = |
| «fewest» | the fewest people | small people counts on each day; Sunday's is empty | = |
| «Sunday» | Sunday | the frame lands on Sunday; row "window: Sunday" | = |
| «warn» | you warn them | an envelope flies to floor 2; dot 5 stamped | = |
| «before» | before it happens | the envelope lands before the frame (drawn whole) | = |

b8 SAY: "Count the stamps. That's five stages, and nobody has typed a thing yet. On that Tuesday, somebody started at stage six."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «stamps» | the stamps | the five stamps pulse one by one | = |
| «five» | five stages | "5" bracket over dots 1–5 | = |
| «typed» | nobody has typed | a closed keyboard in the pane | = |
| «Tuesday» | that Tuesday | an amber line enters the rail from above | = |
| «six» | at stage six | it lands on dot 6, skipping five (drawn whole) | = |

Motion: one stamp per stage; the ticket fills row by row; the pane shows the thing the row talks about. Phone: the ticket shows only the two latest rows at full size.

### 12 · window — The same line, on a Sunday (`change-window`, new; SmallNet, OneLineCard, Ticket)
Set from frame 1: SmallNet in its layer 2 dress (CoreSW, IDF2SW, Floor2PC; the trunk with chips 10 · 20 · 50; StaffPC2 and ExamPC2 hidden), the ticket folded to a slim header with its rail (desktop y 60–100, phone y 60–96), clock chip "Sunday 9:00". Lower lane: OneLineCard.

b0 SAY: "It's Sunday, nine in the morning, and the clinic is closed. Stage six: implement it, exactly as planned. First the backups. Both switches copy their configurations to MonitorServer. Then VLAN seventy goes on CoreSW. So far, so good."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Sunday» | Sunday, nine | the clock chip pulses | = |
| «closed» | closed | a "closed" sign on the floor | = |
| «implement» | implement | dot 6 lights (not stamped yet) | = |
| «backups» | the backups | two ConfigCards leave the switches | = |
| «MonitorServer» | to MonitorServer | they land in a server at the lower right, "before CR-1042" | y 470 |
| «seventy» | VLAN 70 on CoreSW | a chip "70" appears at CoreSW | = |
| «good» | so far, so good | ✓ on steps 1 and 2 (drawn whole) | = |

b1 SAY: "Now the backbone. And here's the weak spot in the plan. The third step was never typed out as a command. It's a sticky note, and it says: allow VLAN seventy on the backbone. So the technician types what that sounds like."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «backbone» | the backbone | the trunk glows | = |
| «weak» | the weak spot | the ticket's step 3 opens, amber | = |
| «third» | the third step | its number 3 is ringed | = |
| «command» | never typed as a command | an empty command line, dashed | = |
| «sticky» | a sticky note | the folded note of the open unfolds in the lower lane | = |
| «seventy» | allow VLAN 70 … | "allow VLAN 70 on the backbone" (handwriting look, plain font) | two lines |
| «types» | the technician types | OneLineCard's cursor on CoreSW's Gi0/2 | = |
| «sounds» | what it sounds like | the cursor starts to type (drawn whole) | = |

b2 SAY: "This is the line I've been covering. Switchport trunk allowed vlan seventy. There's no error, because it's a perfectly good command. It just isn't the one you meant."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «covering» | the covered line | the note slides off the command | = |
| «trunk» | the command | `switchport trunk allowed vlan 70` types (mono) | one line at 19 |
| «error» | no error | "no error" | = |
| «good» | a good command | a gray ✓ beside it | = |
| «meant» | not the one you meant | the line's edge turns amber (drawn whole) | = |

b3 SAY: "Stage seven, verify. You run the test from the ticket: Floor2PC pings its gateway. Request timed out. Request timed out. The floor is cut off again, exactly like Tuesday. But look at the clock. One minute has passed, and you know what changed, because you just changed it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «verify» | verify | dot 7 lights | = |
| «pings» | Floor2PC pings | a ping leaves Floor2PC | = |
| «timed» | timed out | it stops at the trunk; "Request timed out." types | = |
| «timed#2→timed3b» | timed out again | a second line | = |
| «cut» | the floor is cut off | floor 2's side goes dark, red ✕ on the trunk (sfx buzz) | = |
| «clock» | the clock | the clock chip glows | = |
| «minute» | one minute | "9:41 → 9:42" | = |
| «changed» | what changed | the typed command and the dark floor join with a line | = |

b4 (predict) SAY: "So what's your next move? The floor is down, and you're curious. Do you work out why the trunk failed, try a better command, or put back what was there before?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «next» | your next move | the clock keeps running, one tick a second | = |
| «curious» | curious | a "?" on the trunk | = |
| «work» | work out why | card A "find out why" | three cards stacked |
| «better» | a better command | card B "try another command" | = |
| «back» | put it back | card C "put it back" (drawn whole) | = |

b5 SAY: "Put it back. While the floor is down, understanding can wait. The backout plan tells you what to type, so you don't have to think: the old list, ten, twenty, fifty. Ping again. The first tries can still time out, for up to about half a minute, while spanning tree settles. Then it answers."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Put→put5» | put it back | card C ✓; A and B dim, then all leave | = |
| «wait» | can wait | the "?" is parked on a shelf "later" | = |
| «backout» | the backout plan | the ticket's backout row slides down | = |
| «think» | don't have to think | a calm face glyph beside the row | = |
| «list» | the old list | `… allowed vlan 10,20,50` types | one line at 19 |
| «fifty» | ten, twenty, fifty | the three chips return to the trunk | = |
| «Ping→ping5» | ping again | the ping leaves, waits | = |
| «first» | the first tries | a first ping fades out, neutral | = |
| «half» | half a minute | "up to 30 s" stopwatch | = |
| «settles» | spanning tree settles | the link's lights turn steady (drawn whole) | = |
| «answers» | it answers | the floor lights, ✓ "Reply from 10.61.10.1" (sfx chime) (drawn whole) | = |

Motion: the chips, the ping and the floor's light. Red only from b3 «cut» to b5 «fifty». Phone: SmallNet y 110–430, one command or one card set under it.

### 13 · replaces — What the line really did (`list-replaced`, new; ListPic, SmallNet, Ticket)
Set from frame 1: the lit floor and the trunk with 10 · 20 · 50; the "?" on its shelf; ListPic (the allowed list as a guest list on a clipboard, desktop x 520–880, y 150–430, phone x 60–480, y 230–470) empty.

b0 SAY: "Now you're allowed to be curious. So what did that line do? Think of the allowed list as a guest list at a door. Ten, twenty, and fifty are on it. Then you hand the guard a new list, with only seventy on it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «curious» | curious | the "?" comes off the shelf | = |
| «line» | that line | the amber command from the last scene slides in, then shrinks | = |
| «guest» | a guest list | ListPic's clipboard draws at a door on the trunk | = |
| «twenty» | 10, 20, 50 | three names on it: VLAN 10, VLAN 20, VLAN 50 | = |
| «hand» | you hand over | a second sheet slides over the first | = |
| «seventy» | only seventy | "VLAN 70" alone on it (drawn whole) | = |

b1 SAY: "The guard doesn't add seventy to the old list. The old list goes in the bin. That's the whole trap: the command replaces the list, it doesn't add to it. So ten, twenty, and fifty are turned away at the door, and the second floor goes dark."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «add» | doesn't add | a "+ 70" ghost beside the old list, neutral ✕ | = |
| «bin» | in the bin | the old sheet falls into a bin | = |
| «replaces» | it replaces | big word "replaces" over the new sheet | = |
| «doesn't#2→doesnt1b» | doesn't add | "adds" struck through | = |
| «ten» | ten, twenty, fifty | the three chips stop at the door one by one | = |
| «away» | turned away | a small "no" at each chip | = |
| «dark» | goes dark | the floor dims (amber, a replay; tag "replay") (drawn whole) | = |

b2 SAY: "You met this one in chapter two point two. To put one more name on the list, you say so: switchport trunk allowed vlan add seventy. Now all four are on it. Run it at both ends of the backbone, and test again."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | chapter 2.2 | a "chapter 2.2" tag | = |
| «name» | one more name | the old sheet returns from the bin, the replay tag leaves | = |
| «trunk» | the command | `switchport trunk allowed vlan add 70` types | one line at 19 |
| «add→add2» | add | the word "add" is ringed | = |
| «four» | all four | "VLAN 70" writes itself under the three; chips 10 · 20 · 50 · 70 | = |
| «ends» | both ends | both ends of the trunk glow, ✓ ✓ | = |
| «test» | test again | Floor2PC pings, ✓ (drawn whole) | = |

b3 SAY: "And it works. Floor2PC answers, and Printer2 gets its address in ten dot sixty-one dot seventy. Stages six and seven get their stamps."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «works» | it works | the floor glows | = |
| «Printer2» | Printer2 | the printer draws beside Floor2PC | (470, 390) |
| «address» | its address | "10.61.70.21" types under it | under it |
| «Stages» | stages six and seven | dots 6 and 7 stamped (sfx pop) | = |

b4 SAY: "Could someone have stopped it earlier? Yes, at stage four. Nobody can check a sticky note. But put the exact command in the plan, and a reviewer can read it, and say: you forgot the word add. That's why the plan says exact."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «earlier» | earlier | the rail glows from dot 7 back to dot 4 | = |
| «four» | stage four | dot 4 ringed; a reviewer glyph | = |
| «sticky» | a sticky note | the reviewer looks at the note, "?" | = |
| «exact» | the exact command | the note turns into the typed command in the plan | = |
| «read» | read it | the reviewer's view cone falls on it | = |
| «forgot» | you forgot | an amber ring where "add" belongs, a caret "add" | = |
| «exact#2→exact4b» | says exact | "exact steps" glows on the ticket (drawn whole) | = |

b5 SAY: "Stage eight, document and close. Save both switches, and take new backups. Update the diagrams, and the address plan. And write down the failed first try too, because the next person will be holding that same sticky note."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «document» | document | dot 8 lights | = |
| «Save→save5» | save both | a disk glyph on each switch | = |
| «backups» | new backups | two cards to MonitorServer, "after CR-1042" | = |
| «diagrams» | the diagrams | a DocIcon `logical` gains a "70" | = |
| «address» | the address plan | a DocIcon `ipam` gains "10.61.70.0/24" | = |
| «failed» | the failed try | a row "first try: replaced the list, backed out" types | two lines |
| «next» | the next person | a person glyph reads the row | = |
| «note» | the same note | dot 8 stamped, "CLOSED" (sfx chime) (drawn whole) | = |

Motion: sheets over sheets, chips at a door, then the stamps. Phone: the clipboard centred, the command under it.

### 14 · types — Three routes for a change (`change-types`, new; RouteLanes, PersonGlyph, WallJack)
Set from frame 1: three empty horizontal lanes from a ticket icon (left) to a switch icon (right); desktop y 150 / 260 / 370, x 60–900; phone three cards y 100 / 220 / 340, x 28–512, 104 high. Lower lane empty.

b0 SAY: "That was the biggest piece of today's class, and we're past halfway. You've now seen one change, all the way through. One question's left. Does every small job need eight stages and a meeting? No. There are three types of change, and what separates them is how they get approved."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «halfway» | past halfway | a "half-time ✓" chip for 2.5 s; the tracker's slot 3 half filled | = |
| «one» | one change | CR-1042's icon, CLOSED, at the top left | = |
| «question's» | one question | "?" on lane 1's ticket | = |
| «meeting» | a meeting | the CAB's table glyph | = |
| «three» | three types | the lanes draw, one after another | = |
| «approved» | how they're approved | a gate stands in the middle of each lane (drawn whole) | = |

b1 SAY: "A standard change is low-risk and routine, like activating a wall jack on a VLAN that already exists. The board approves the written procedure once. From then on, you can follow it again and again, with no new approval. It's pre-approved. But each time still gets a ticket."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «standard» | standard | lane 1's name "Standard" | card 1 |
| «jack» | a wall jack | a WallJack glyph at its start | = |
| «exists» | already exists | "existing VLAN" under the jack | = |
| «once» | approved once | a stamp lands on the GATE itself, "approved once"; it stays open | = |
| «again#1→again1» | again and again | three small tickets ride through in a row | = |
| «pre-approved» | pre-approved | the lane's tag "pre-approved" | = |
| «ticket» | still a ticket | each of the three has a number bar (drawn whole) | = |

b2 SAY: "A normal change takes the full route you've just watched. Our printer VLAN was one: a new subnet, on the core switch, carried over the backbone. Somebody reviews that before it runs."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «normal» | normal | lane 2's name "Normal" | card 2 |
| «route» | the full route | the CR-1042 ticket rolls to the gate and WAITS | = |
| «subnet» | a new subnet | tag "new VLAN + subnet" | = |
| «core» | the core | the switch at the end is CoreSW | = |
| «reviews» | somebody reviews it | three people at the gate; it opens; the ticket rolls on | = |

b3 SAY: "An emergency change can't wait for a meeting. The service is down, or attackers are using a flaw right now. So a small group approves it quickly. Here's what people get wrong: the paperwork isn't skipped. It's done afterwards, and it's done in full."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «emergency» | emergency | lane 3's name "Emergency" | card 3 |
| «down» | service down | a switch dark with an alarm ring | = |
| «attackers» | attackers | an arrow at a crack | = |
| «small» | a small group | two people at the gate, not three | = |
| «quickly» | quickly | the ticket shoots through | = |
| «skipped» | isn't skipped | an empty folder, neutral ✕ on "skip" | = |
| «afterwards» | afterwards | BEHIND the switch the folder fills with pages, "documented after" | = |
| «full» | in full | ✓ (drawn whole) | = |

b4 SAY: "Next to changes, you'll meet the service request. That's a user asking for something ordinary. Could you activate the jack in room two-seventeen? Or, could a visitor get on the guest Wi-Fi?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «request» | a service request | lanes 2 and 3 dim; a DocSheet "Service request" at the left | under card 1 |
| «user» | a user | a vet's person glyph beside it | = |
| «two-seventeen» | room 217 | its line "activate jack, room 217" | = |
| «guest» | guest Wi-Fi | a second slip behind it "guest Wi-Fi" (drawn whole) | = |

b5 SAY: "Follow the vet's jack. The request becomes a ticket, and the ticket starts a standard change. Patch panel port two A, zero seven, to a free switch port in VLAN ten. Test it. Update the cable map. It's closed the same morning, and nobody held a meeting."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «becomes» | becomes a ticket | the slip gets a ticket edge | = |
| «standard» | a standard change | it rolls into lane 1, through the open gate | = |
| «Patch» | patch 2A-07 | "2A-07" and a switch port join with a cord | = |
| «free» | a free port | a free switch port blinks | = |
| «ten» | VLAN 10 | "VLAN 10" on the port | = |
| «Test» | test it | ✓ | = |
| «map» | the cable map | a DocIcon `cablemap` gains a row "217 → 2A-07" | = |
| «closed» | closed | "CLOSED · same morning" | = |
| «meeting» | no meeting | the table glyph stays empty (drawn whole) | = |

b6 SAY: "So the request is the asking, and the change is the doing. Both live in the same ticketing system. And that's worth more than it sounds, because every ticket knows when it was opened and when it was closed. That's how you find out whether you're keeping your SLA."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «asking» | asking | "asking" under the slip | = |
| «doing» | doing | "doing" under the lane | = |
| «Both» | both | one tray "ticketing system" holds both | = |
| «system» | one ticketing system | the tray's name types | = |
| «sounds» | worth more than it sounds | the tray's tickets line up by date | = |
| «opened» | opened | a clock stamp at the ticket's left edge | = |
| «closed» | closed | a clock stamp at its right; the span between them draws | = |
| «SLA» | the SLA | the span is laid under a DocIcon `sla` line; the tracker's slot 3 fills (drawn whole) | = |

b7 (exam pin) SAY: "On the exam: a standard change is pre-approved. A normal change gets the full review. An emergency change is approved fast, and documented fully afterwards. And the backout plan is written before the change."

- pin `{ type: 'exam' }`

Motion: tickets ride lanes; the three gates behave differently. Phone: three cards, the active one full, the others 45%.

### 15 · versions — Now, then, should (`three-configs`, new; ConfigCard × 3, NightBoard)
Set from frame 1: IDF2SW's icon (desktop (150, 240), phone (90, 170)) with three empty dashed card places (desktop x 260 / 480 / 700, w 200, y 130–330; phone stacked rows y 110 / 270 / 430, h 140).

b0 SAY: "On Sunday, the old list was enough. But you felt better knowing those backups were there. So let's look at configurations. There are three versions to keep apart: production, backup, and golden. Each one answers a different question."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «list» | the old list | a small "10, 20, 50" chip fades past | = |
| «backups» | those backups | two cards on MonitorServer glow | = |
| «three» | three versions | the three dashed places pulse | = |
| «production» | production | name 1 "production" | = |
| «backup» | backup | name 2 | = |
| «golden» | golden | name 3 with a star | = |
| «question» | a different question | a "?" under each name (drawn whole) | = |

b1 SAY: "Production answers, what is it doing now? It's the configuration that's running on the live switch. On Cisco, that's the running-config. When you typed that trunk command, production is what you changed."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «now» | now | "now?" under card 1 | = |
| «live» | the live switch | card 1 draws, a cord to IDF2SW, lines moving with its lights | = |
| «running-config» | the running-config | its tag `running` | = |
| «typed» | you typed | one of its lines retypes itself | = |
| «changed» | you changed it | the line's bar turns amber (drawn whole) | = |

b2 SAY: "A backup answers, what was it doing then? It's a copy from one moment, and you store it somewhere else, not on the switch. And you keep many. Last night's. The night before's. And the one from just before C R ten forty-two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «then» | then | "then?" under card 2 | = |
| «moment» | one moment | a copy of card 1 slides over to place 2, tag `backup`, a date bar | = |
| «somewhere» | somewhere else | card 2 stands on MonitorServer | = |
| «many» | many | the stack grows behind it | = |
| «Last» | last night's | top card "last night" | = |
| «before's» | the night before's | the next "the night before" | = |
| «ten» | before CR-1042 | the third "before CR-1042" (drawn whole) | = |

b3 SAY: "So a backup helps you twice. After a bad change, you restore it. And when something went wrong at some point this week, you lay two nights side by side, and the difference is the change. The technician in last class's storm asked, what settings should this switch have? Last night's backup is where you start."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twice» | twice | "1" and "2" by the stack | = |
| «restore» | restore it | a card runs back into the switch, ✓ | = |
| «week» | this week | seven small date tabs | = |
| «two» | two nights | two cards side by side, lines aligned | = |
| «difference» | the difference | the one unequal line gets amber bars | = |
| «storm» | the storm | NightBoard's card 2 "What settings?" slides into the lower lane | = |
| «backup#2→backup3b» | last night's backup | its answer types "backup" | = |
| «start» | where you start | card 2 half ticked (drawn whole) | = |

b4 SAY: "Golden answers, what should it be? It's the approved, known-good standard for one type of device, such as every access switch. It's also called the baseline configuration. Remember the approved version? Same idea, for settings."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «should» | should | "should?" under card 3 | = |
| «approved» | the approved standard | card 3 draws with a star and a stamp, tag `golden` | = |
| «type» | one type of device | its tab reads "access switch", not a hostname | = |
| «baseline» | the baseline | "= baseline" under the tag | = |
| «version» | the approved version | the star tag of the update scene flies in and lands on card 3 | = |
| «settings» | for settings | ✓; NightBoard's card 2 answer becomes "backup + golden", ticked (drawn whole) | = |

b5 SAY: "Now the trap. A backup isn't golden. Back up a badly configured switch, and you've got a perfect copy of a badly configured switch. So remember three words: now, then, should."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «trap» | the trap | "backup = golden?" between cards 2 and 3 | = |
| «isn't» | it isn't | "≠" replaces "=" | = |
| «badly» | badly configured | card 1 gets a crooked amber line | = |
| «copy» | a perfect copy | card 2 gets the same crooked line | = |
| «three» | three words | card 3 stays straight; the three questions grow | = |
| «now#2→now5b» | now, then, should | "now · then · should" (drawn whole) | = |

b6 SAY: "And here's how they work together. A new access switch arrives. You build it from golden, and then give it its own name and address. From that moment it's in production, and it gets backed up each night, and before each change."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «new» | a new switch | a blank switch rolls in | = |
| «golden» | from golden | card 3's lines copy into it | = |
| «name» | its own name | two lines fill: "hostname …" "address …" | = |
| «production» | in production | card 1 re-draws from it | = |
| «night» | each night | a moon drops a card on the stack | = |
| «change» | before each change | a ticket drops another (drawn whole) | = |

Motion: one card per question; copies always leave from the card they come from. Phone: three rows; the active one full.

### 16 · running — Saved, or just running? (`running-startup`, new; TwoStores, MonthLine)
Set from frame 1: IDF2SW cut open with two compartments: "memory" (left / top) and "saved" (right / bottom), each holding one ConfigCard, `running` and `startup`, with the same three lines. Desktop compartments x 60–470 and 490–900, y 110–380; phone y 100–300 and 316–516.

b0 SAY: "Cisco adds one more twist, and it catches most people once. The switch keeps two copies of its own configuration. The running-config is in memory, and that's the one the switch obeys. The startup-config is saved, and that's the one it reads when it starts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twist» | a twist | the switch opens | = |
| «two» | two copies | both cards glow | = |
| «running-config» | the running-config | card 1's tag | = |
| «obeys» | it obeys | a cord from card 1 to the ports, lights moving | = |
| «startup-config» | the startup-config | card 2's tag, a small padlock "saved" | = |
| «starts» | when it starts | a dashed arrow from card 2 up to card 1 "at start" (drawn whole) | = |

b1 SAY: "When you type a command, only the running one changes. It works straight away. And that's the trap, because it feels finished. But the saved one doesn't know about it yet."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «type» | you type | a cursor on card 1 | = |
| «only» | only the running one | line 2 on card 1 changes, amber bar | = |
| «works» | it works | the port's light, ✓ | = |
| «finished» | feels finished | a person glyph walks away | = |
| «know» | doesn't know | card 2's line 2 still old, ringed; "≠" between the cards (drawn whole) | = |

b2 (predict) SAY: "Try this one. In March, somebody moves a port on IDF2SW into the exam room VLAN. It works, so they log out. In May, the power is out for an hour. The switch comes back, and that one PC is on the wrong network. Nobody has touched anything since March. What happened?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «March» | March | MonthLine "Mar · Apr · May" in the lower lane, a dot on Mar | y 560 |
| «exam» | the exam VLAN | card 1's line "port 5: VLAN 20"; card 2's stays "VLAN 10" | hidden "≠" returns only in b3 |
| «log» | they log out | the person leaves | = |
| «May» | May | the dot travels to May | = |
| «power» | the power is out | everything goes dark for a beat | = |
| «comes» | it comes back | lights return, the two cards COVERED | = |
| «wrong» | the wrong network | one PC with an amber "?" | = |
| «touched» | nobody touched it | "no changes since March" on the line | = |
| «happened» | what happened? | a "?" over the covered cards (drawn whole) | = |

b3 SAY: "The change was never saved. A power cut empties the memory, so the switch read its startup-config, and that one still had the old VLAN. The mistake was made in March. The power cut only showed it. If you asked which copy survives a restart, you had it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «saved» | never saved | the covers lift; card 2 still says "VLAN 10" | = |
| «empties» | empties the memory | card 1's lines fall away (`lose`) | = |
| «startup-config» | read startup | card 2's lines rise into card 1 | = |
| «old» | the old VLAN | "VLAN 10" glows on both | = |
| «March» | in March | the dot jumps back to Mar, amber | = |
| «showed» | only showed it | a dotted line Mar → May | = |
| «survives» | which survives | card 2's padlock glows, ✓ (drawn whole) | = |

b4 SAY: "And that's how the switch in last class's storm came back without its settings. The cure is one line at the end of a change: copy running-config startup-config. From running, to startup. But don't call that a backup. Both copies live inside the same switch, so if the switch dies, you lose both."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «switch→switch4» | the switch | the switch's outline glows | = |
| «storm» | last class's storm | MonthLine is replaced by a small building with a bolt | = |
| «settings» | without its settings | card 1 stays empty for a moment, "▮▮▮" bars gone | = |
| «cure» | the cure | the storm picture leaves, card 1 refills; a command line opens | = |
| «copy» | the command | `copy running-config startup-config` types | one line at 19 |
| «From» | from running | card 1 glows | = |
| «startup» | to startup | its lines slide into card 2; "=" | = |
| «backup» | not a backup | a tag "backup?" gets a neutral ✕ | = |
| «inside» | inside one switch | one outline round both cards | = |
| «dies» | if it dies | the whole switch goes dark (amber what-if) (drawn whole) | = |
| «lose» | you lose both | both cards fade (drawn whole) | = |

b5 SAY: "That's why you compare. Running against startup, and both against the latest backup. In Lab forty, Dana knows that somebody tested something on IDF2SW and walked away. You'll find the line. It's in running, and it isn't in startup. That's a change waiting for the next power cut."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «compare» | compare | the switch relights; the cards line up | = |
| «latest» | the latest backup | a third card on MonitorServer lines up beside them | under them |
| «Lab» | Lab 40 | LabStrip "Lab 40 · find the unsaved line" | = |
| «walked» | walked away | the person leaves again | = |
| «line» | the line | "description TEMP-TEST-DELETE-ME" on card 1, amber | two lines |
| «isn't» | not in startup | card 2's place for it is empty, dashed | = |
| «waiting» | waiting | a small power bolt hovers over the switch | = |

Motion: lines fall out of memory and rise from the saved copy: that one movement is the scene. Phone: compartments stacked, memory on top.

### 17 · audit — Golden against real (`golden-audit`, new; DocSheet golden, ConfigCard, Ticket)
Set from frame 1: at the left an empty DocSheet with the golden star ("Golden · access switch", desktop [60, 100, 450, 440], phone [28, 96, 512, 420]), at the right IDF2SW's production card (desktop [510, 100, 900, 440]; phone: its answers sit at the END of each golden row instead of a second card).

b0 SAY: "Now put golden to work. Hold the standard next to a real switch, and compare the two, line by line. That's called an audit. The checklist you'll use in Lab forty has six lines."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «standard» | the standard | the golden sheet glows | = |
| «real» | a real switch | IDF2SW's card glows | its name over the answers |
| «line» | line by line | a ruler slides down between them | = |
| «audit» | an audit | the title "Audit" types | = |
| «Lab» | Lab 40 | LabStrip "Lab 40 · the audit" | = |
| «six» | six lines | six empty rows draw (drawn whole) | = |

b1 SAY: "A login banner. A console password, with a timeout. A secret for the admin level. Stored passwords that aren't in plain text. Logs that go to MonitorServer, with the time on them. And on each desk port, PortFast and BPDU guard."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «banner» | a login banner | row 1 "login banner" + a flag glyph | = |
| «console» | a console password | row 2 "console password + timeout" + a plug | = |
| «secret» | a secret | row 3 "enable secret" + a key | = |
| «Stored» | stored passwords | row 4 "password encryption" + a padlock | = |
| «Logs» | logs | row 5 "logs, with time" + a server | = |
| «time» | with the time | a clock joins row 5 | = |
| «desk» | desk ports | row 6 "PortFast + BPDU guard" + a jack | = |
| «guard» | BPDU guard | row 6 glows (drawn whole) | = |

b2 SAY: "Run it on IDF2SW. Lines one to five, all there. Line six: PortFast, yes. BPDU guard, no. And that matters. BPDU guard shuts a desk port when somebody plugs a switch into it. Without it, that switch could cause trouble on the whole floor."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «five» | one to five | five ✓ run down (0.25 s apart; sfx tick) | = |
| «PortFast» | PortFast, yes | row 6's first half ✓ | = |
| «no» | BPDU guard, no | its second half: an amber empty box | = |
| «matters» | that matters | the LabStrip leaves; a desk port in the lower lane | = |
| «shuts» | shuts the port | with the guard: a small switch is plugged in, the port closes | = |
| «Without» | without it | the same port stays open, amber | = |
| «floor» | the whole floor | a ripple runs from it (what-if) (drawn whole) | = |

b3 SAY: "You know the name for that gap from chapter one point eight: drift. Somebody left the line out, or took it out, and there's no ticket that says so. Drift is an unrecorded change."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «gap» | that gap | row 6 glows amber | = |
| «drift» | drift | "drift" types beside it | = |
| «took» | took it out | a ghost hand lifts the line | = |
| «ticket» | no ticket | an empty ticket outline, "none" | = |
| «unrecorded» | unrecorded | "drift = an unrecorded change" (drawn whole) | two lines |

b4 SAY: "But different isn't always wrong. IDF2SW has its own name and its own address, and it should. And one port up there is in VLAN seventy, not in ten. That's Printer2, and C R ten forty-two explains it. That's an approved exception. So don't just ask, is it different? Ask, is it recorded?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «different» | different | "≠ always wrong?" | = |
| «name» | its own name | lines "hostname IDF2SW", "10.61.10.3" on the card, ✓ | two rows under the six |
| «port» | one port | the card's Fa0/10 line glows | = |
| «seventy» | VLAN 70 | a line "Fa0/10: VLAN 70", "≠" | = |
| «Printer2» | Printer2 | the printer glyph by it | = |
| «ten#2→ten4b» | CR-1042 explains it | the CR-1042 ticket slides over and links to the line, ✓ | = |
| «exception» | an exception | tag "approved exception" | = |
| «different#2→diff4b» | is it different? | the question, struck through | = |
| «recorded» | is it recorded? | the question that stays (drawn whole) | = |

b5 SAY: "Now fix the drift, the way you've just learned. The line's in the standard, and it's low-risk, so this is a standard change. Open a ticket, add the line, save it, and take a new backup. The next audit is clean."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fix» | fix it | row 6 glows | = |
| «line's» | the line's in the standard | row 6 on the golden sheet glows | = |
| «low-risk» | low-risk | a small "low risk" tag | = |
| «standard#2→standard5b» | a standard change | a ticket with the "pre-approved" tag rolls in | = |
| «add» | add the line | "BPDU guard" types into the empty box | = |
| «save» | save | the disk glyph | = |
| «backup» | a new backup | a card to MonitorServer | = |
| «clean» | clean | six ✓ (sfx chime) (drawn whole) | = |

b6 SAY: "That was one switch, and it took a few minutes. With forty switches, nobody does that by hand. A tool compares all of them with golden each night, and in the morning you read a short list: only the differences."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one» | one switch | the audit shrinks to a tile | = |
| «forty» | forty | 40 small tiles (8 × 5) | 40 (8 × 5) |
| «tool» | a tool | a star scans across the tiles | = |
| «night» | each night | a moon | = |
| «short» | a short list | two tiles turn amber and drop into a list | = |
| «differences» | only the differences | "2 differences" (drawn whole) | = |

Motion: ticks down the list, then one gap; the port demo in the lower lane. Phone: one sheet, the focused row full size, the rest 45%.

### 18 · recipes — The kitchen, and the safe (`recipe-kitchen`, new; KitchenPics, SafePic)
Set from frame 1: a kitchen pass: three places in a row (desktop x 200 / 480 / 760, y 230; phone stacked y 160 / 310 / 460), empty.

b0 SAY: "If those three still blur together, walk into a restaurant kitchen. On the wall is the master recipe card. That's golden: how the dish should be. The plate on the table is production. And each night, somebody takes a photo of that dish, and files it by date. Those are your backups."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «kitchen» | a kitchen | the pass, a lamp, a chef's hat glyph | = |
| «card» | the recipe card | place 1: a card with a star | = |
| «golden» | golden | under it "golden · should" | right of it |
| «plate» | the plate | place 2: a plate of food | = |
| «production» | production | "production · now" | = |
| «photo» | a photo | place 3: a flash, a photo | = |
| «files» | by date | photos stack with date tabs | = |
| «backups» | backups | "backups · then" (drawn whole) | = |

b1 SAY: "One evening, a cook adds more salt, and tells nobody. The plate no longer matches the card. That's drift. And the photos tell you which night it began."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «salt» | more salt | a salt shaker over the plate | = |
| «matches» | no longer matches | "≠" between plate and card, amber | = |
| «drift» | drift | "drift" | = |
| «photos» | the photos | the stack fans out | = |
| «night» | which night | the third photo is ringed (drawn whole) | = |

b2 SAY: "Here's where the picture stops. In the kitchen, two plates of one dish should be identical. Two switches shouldn't be. Each has its own name and its own address on top of the recipe."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «stops» | where it stops | the photos and card dim | = |
| «identical» | identical | two equal plates "=" | = |
| «switches» | two switches | two switch cards replace them, the same lines | = |
| «name» | own name | "IDF2SW" / "IDF3SW"-style lines drawn as gray bars, different lengths | = |
| «top» | on top | those two lines sit ABOVE the shared block (drawn whole) | = |

b3 SAY: "One warning about that photo album. A backup contains the whole configuration, and so it contains your passwords and your keys. So lock the place where you store it, limit who can read it, and keep a copy at another site."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «album» | the album | the stack becomes the ConfigCard stack on MonitorServer | = |
| «passwords» | your passwords | "password ▮▮▮▮" lines glow in the top card | = |
| «lock» | lock it | a safe closes round the stack | = |
| «limit» | limit who reads | two person glyphs: one with a key, one stopped, neutral ✕ | = |
| «another» | another site | a copy travels to a second building (drawn whole) | = |

b4 SAY: "And try one out. Load an old backup onto a spare switch, and see whether it really comes up. A backup you've never restored is a hope, not a plan. Chapter three point three goes into that."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «try» | try one | a card leaves the safe | = |
| «spare» | a spare switch | it slides into the bench switch | = |
| «comes» | comes up | the lights start, ✓ | = |
| «never» | never restored | another card with a "?" | = |
| «hope» | a hope | "hope" under it | = |
| «plan» | a plan | "plan" under the ✓ | = |
| «three#2→three4b» | chapter 3.3 | tag "chapter 3.3"; the tracker's slot 4 fills (drawn whole) | = |

b5 (exam pin) SAY: "On the exam: production is what's running now. A backup is a saved copy from a point in time. The golden, or baseline, configuration is the approved standard. And a change nobody recorded is drift."

- pin `{ type: 'exam' }`

Motion: kitchen first, then the safe. Phone: one place at a time at full size.

### 19 · which — Which one does the job? (`need-match`, new; NeedCards) — the part's ONE table scene
Set from frame 1: four family doors (desktop x 130 / 360 / 590 / 820, y 110; phone 2 × 2, y 100 / 160): Documents · Life cycle · Change · Configuration, each with its DocIcon. Below, an empty card place (desktop x 200–760, y 220–420; phone y 230–480).

b0 SAY: "The exam likes to describe a need, and ask what serves it. So make two moves. First the family. Is it a document, a life cycle, a change, or a configuration? And then the exact item. Let's do a few, quickly."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «need» | a need | a NeedCard with a "?" | = |
| «two» | two moves | "1 family → 2 item" | = |
| «document» | a document | door 1 lights | = |
| «cycle» | a life cycle | door 2 | = |
| «change» | a change | door 3 | = |
| «configuration» | a configuration | door 4 | = |
| «item» | the exact item | the card's lower half opens | = |

b1 SAY: "Which switch port does this wall jack use? A document: the cable map. Two devices end up with the same address. Which record prevents that? IPAM. How much downtime did the provider promise? The SLA."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «jack» | this wall jack | card 1, a jack picture; door 1 glows | = |
| «map» | the cable map | its icon and "cable map" | = |
| «same» | the same address | card 2: two PCs, one address | = |
| «IPAM» | IPAM | its icon and "IPAM" | = |
| «downtime» | downtime | card 3: a clock | = |
| «SLA» | the SLA | "SLA" (drawn whole) | = |

b2 SAY: "Which switches stop getting patches this year? That's life cycle: the end of support dates, in your inventory. An old router has to leave, without its passwords? Decommissioning. A change has to be reviewed, and possible to undo? Change management."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «patches» | stop getting patches | card 4: a patch and a calendar; door 2 glows | = |
| «support» | EOS dates | "EOS date · inventory" | = |
| «router» | an old router | card 5: a router and a bin | = |
| «Decommissioning» | decommissioning | "decommissioning" | = |
| «reviewed» | reviewed | card 6: a ticket with a back arrow; door 3 glows | = |
| «management» | change management | "change management" (drawn whole) | = |

b3 SAY: "Last night's change broke a switch, and you want yesterday back? The backup. Is this switch set up the way we agreed? Golden. Those two come from the same family, so listen for the word: then, or should."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «broke» | broke a switch | card 7: a switch and a back arrow; door 4 glows | = |
| «backup» | the backup | "backup · then" | = |
| «agreed» | as agreed | card 8: a switch beside a star card | = |
| «Golden» | golden | "golden · should" | = |
| «same» | the same family | cards 7 and 8 side by side | stacked |
| «listen» | listen for the word | "then" and "should" glow | = |

b4 SAY: "One last pair, because the word comes back next class. A baseline configuration is the approved settings. A performance baseline is what normal looks like, measured over time. If the question talks about settings, it's golden. If it talks about measurements, it's the other one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «pair» | one last pair | two cards "baseline" side by side | stacked |
| «next» | next class | a "next class" tag on the right card | = |
| «settings» | approved settings | left: a star card | top |
| «normal» | what normal looks like | right: a calm graph line | bottom |
| «measured» | measured | ticks along the line | = |
| «golden» | it's golden | "golden" under the left one | = |
| «measurements» | measurements | "chapter 3.2" under the right one | = |
| «other» | the other one | the tracker's slot 5 fills (drawn whole) | = |

Motion: a card, a door, an answer, one at a time; the eight cards never stand together as a list. Phone: one card in y 230–480.

### 20 · final — That Tuesday, again (`tuesday-again`, new; HqNight by day, Ticket, NightBoard)
Set from frame 1: the open's exact picture: HqNight by day, "9:58", the printer's dashed glyph upstairs, the "what if" chip gone, the lower lane empty.

b0 SAY: "So let's go back to that Tuesday. The same printer. The same technician. The same backbone. But this time, headquarters has a process."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Tuesday» | that Tuesday | the clock "9:58" pulses | = |
| «printer» | the same printer | the printer glyph glows | = |
| «technician» | the same technician | the person glyph at CoreSW | = |
| «backbone» | the same backbone | it glows | = |
| «process» | a process | a blank ticket slides in beside the person (drawn whole) | lower lane |

b1 SAY: "The person writes the ticket first. The risk line says, floor two's only way out. So nobody does it on a Tuesday at ten. It waits for Sunday. The reviewer reads the exact command, and writes in one missing word: add. The change runs, the test passes, and floor two never notices."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «writes» | writes the ticket | the ticket's title types | = |
| «risk» | the risk line | row "risk: floor 2's only way out" | = |
| «nobody» | nobody does it then | a "not today" tag on the ticket | = |
| «waits» | it waits | "9:58" passes, "10:00" passes, floor 2 stays lit | = |
| «Sunday» | Sunday | the clock turns to "Sunday" | = |
| «exact» | the exact command | `… allowed vlan 70` in the row | = |
| «add» | add | the word "add" is written in, ringed | = |
| «passes» | the test passes | ✓ "Floor2PC pings 10.61.10.1" | = |
| «notices» | never notices | floor 2 lit, all quiet, the printer solid (drawn whole) | = |

b2 SAY: "And if the reviewer had missed it? Then you've seen that Sunday already. The test fails within a minute, and the backout plan brings the floor back. Either way, on Monday, the ticket answers the question that nobody could answer: what changed?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «missed» | had missed it | a small "what if" inset: the floor dark for a blink, amber | = |
| «Sunday→sunday2» | that Sunday | the CR-1042 stopwatch glyph | = |
| «minute» | within a minute | "≈ 1 min" | = |
| «backout» | the backout plan | the inset's floor lights | = |
| «Monday» | Monday | the inset leaves; the clock "Monday" | = |
| «ticket» | the ticket | it glows, CLOSED | = |
| «question» | the question | NightBoard's card 4 "What did I change?" slides in | = |
| «changed» | what changed | its answer "the ticket" + ✓ (sfx chime) (drawn whole) | = |

b3 SAY: "And none of that took better equipment. It took five habits. Know the end dates. Check the file before you trust it. Write the way back before you start. Save, and then back up. And compare with the standard."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «equipment» | better equipment | the building unchanged, it dims to 35% | = |
| «five» | five habits | five empty cards in a row (x 40 + 178 n, w 168, y 200–340) | five rows y 110 + 96 n |
| «dates» | the end dates | card 1: the two marks, "end dates" | = |
| «file» | check the file | card 2: a fingerprint, "check the hash" | = |
| «way» | the way back | card 3: a back arrow, "a way back" | = |
| «Save» | save, back up | card 4: a disk, "save + back up" | = |
| «compare» | compare | card 5: a star, "match golden" (drawn whole) | = |

Motion: the open's picture, undisturbed; the payoff is a floor that stays lit. Phone: building y 80–480, then the five rows.

### 21 · next — The map, complete (`part-map` closing)
visual: as `map`, current 1, doneCues ['d1', 'd2', 'd3', 'd4', 'd5'], brightenCues { last0: 0 }, chapterPill { text: 'Both classes ✓', cue: 'ch', at: [690, 420], pAt: [270, 596] }, tags [{ text: 'quiz, then chapter 3.2', cue: 'quiz1', at: [690, 456], pAt: [270, 632] }].

b0 SAY: "Here's the map, complete. Last class was what you have. Today: end of life and end of support, software updates, change management, configuration management, and matching a need to the document or process that serves it. That's both classes of chapter three point one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «map→here» | the map, complete | the cards | = |
| «Last→last0» | last class | Part 1's card brightens | = |
| «have→have0» | what you have | Part 1's ticked items glow | = |
| «support→d1» | end of life, end of support | item 1 ticks | = |
| «updates→d2» | software updates | item 2 ticks | = |
| «change→d3» | change management | item 3 ticks | = |
| «configuration→d4» | configuration management | item 4 ticks | = |
| «matching→d5» | matching a need | item 5 ticks | = |
| «process→process0» | the process that serves it | Part 2's card glows | = |
| «classes→ch» | both classes | "Both classes ✓" (sfx chime) | = |

b1 SAY: "So you can find everything, and you can change it without holding your breath. The next question is how you'd know that something's wrong before a user calls. That's the next chapter, right after your homework and the quiz."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «find» | find everything | Part 1's card glows | = |
| «change→change1» | change it | Part 2's card glows | = |
| «breath→breath1» | without holding your breath | the "Both classes ✓" pill glows | = |
| «wrong» | something's wrong | the cards settle; the pill pulses | = |
| «chapter→chapter1» | the next chapter | both cards dim a little | = |
| «homework→quiz1» | homework and the quiz | the tag "quiz, then chapter 3.2" (drawn whole) | = |

Motion: one tick per cue. Phone: Part 2's card open; pill y 596, tag y 632.

### 22 · homework — Homework (`class-plan` homework)
rowCues ['p', 'l39', 'l40', 'quiz', 'next']; previewRows: true; labLabel: LAB_LABEL_3_1; pagesDesc [['Evening 1: p8–10', 'p'], ['Evening 2: p11', 'eleven3'], ['Evening 3: p12', 'twelve4']]; lineCues { l39: { desc: 'd39', opens: 'o39' }, l40: { desc: 'd40', opens: 'o40' },
next: { desc: 'monitoring5' } }; labDesc { 'ch3-1-the-change-window': 'Evening 1 · ticket + mistake', 'ch3-1-golden-and-retired': 'Evening 2 · audit, retire' }; rowDesc { l39: { d: 'Evening 1 · saves brightwater-3-1-change.pkt' }, l40: { d: 'Evening 2 · saves brightwater-3-1-golden.pkt' }, quiz: { d: 'Evening 3 · covers both classes', p: ['Evening 3 · covers both classes', '80% finishes the chapter'] }, next: { d: 'Network Monitoring Technologies', p: 'Network Monitoring Technologies' } }; phoneLabExtra { l39: ['saves brightwater-3-1-change.pkt', 'change1'], l40: ['saves brightwater-3-1-golden.pkt', 'golden5'] }; sub { d: 'Before the next chapter · about 2¾ hours, 3 evenings', p: 'About 2¾ hours · 3 evenings' }, subCue 'evenings0'; footNote { d: 'Keep brightwater-3-1-golden.pkt: chapter 3.2\'s
Lab 41 opens it', p: ['Keep …3-1-golden.pkt: Lab 41 opens it'], cue: 'keep', glowCue: 'opens5' }; rowPulse { longest0: 'p', before1: 'l39', sticky2: 'l39', exactly2: 'l39', back2: 'l39', thirty2: 'l39', unsaved3: 'l40', plan3: 'l40', vlan3: 'l40', recaps4: 'quiz',
eighty4: 'quiz', phone5: 'next' }. Phone rows as 2.4 Part 2 as built; every phone line ≤ 40 characters.
Evenings (reading = the page's words ÷ 6,257 × 90, p2-numbers.py): evening 1 = pages 8–10 (≈ 24 min) + Lab 39 (55) ≈ 79; evening 2 = page 11 (≈ 8) + Lab 40 (50) ≈ 58; evening 3 = page 12 (≈ 8) + the quiz (≈ 20) ≈ 28; total ≈ 164 min = "about two and three-quarter hours".

b0 SAY: "That's today's class. Your homework is about two and three-quarter hours, so spread it over three evenings. Evening one is the longest. Read pages eight, nine, and ten: equipment, updates, and change management."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows' frame (all at 35%) | = |
| «hours→hours0» | two and three-quarter hours | the header's hours glow | = |
| «evenings→evenings0» | three evenings | the sub "about 2¾ hours, 3 evenings" | = |
| «longest→longest0» | the longest | the pages row glows | = |
| «eight→p» | pages 8, 9, 10 | the pages row lights, "Evening 1: p8–10" | = |

b1 SAY: "Then Lab thirty-nine, The Change Window. It takes about fifty-five minutes, and it opens the file from Lab thirty-eight. First, save a copy as brightwater three dash one dash change. And write the whole request before you open a command line: the risk, the test, and the way back."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-nine→l39» | Lab thirty-nine | the Lab 39 row | = |
| «fifty-five→d39» | 55 minutes | "~55 min · Evening 1 · saves brightwater-3-1-change.pkt" | "~55 min · Evening 1 · ticket + mistake" |
| «opens→o39» | opens Lab 38's file | "opens brightwater-3-1-docs.pkt" | = |
| «copy→copy1» | save a copy | the row glows | = |
| «change#2→change1» | …change | the file name glows | third line "saves brightwater-3-1-change.pkt" |
| «before→before1» | before the command line | the row pulses | = |
| «risk→risk1» | risk, test, way back | the row glows | = |

b2 SAY: "When you get to the sticky note, type it exactly as the lab shows it, and watch the ping fail. Then go back first, before you try to fix it. If the ping still times out, give it thirty seconds, and ping again. That's spanning tree, not a typing mistake."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «sticky→sticky2» | the sticky note | the Lab 39 row pulses | = |
| «exactly→exactly2» | exactly as shown | the row pulses | = |
| «fail→fail2» | the ping fails | the row glows | = |
| «back→back2» | go back first | the row pulses | = |
| «before→before2» | before you fix it | the row glows | = |
| «times→times2» | still times out | the row glows | = |
| «thirty→thirty2» | thirty seconds | the row pulses | = |
| «spanning→spanning2» | spanning tree | the row glows | = |

b3 SAY: "Evening two: page eleven, on configurations. Then Lab forty, The Golden Standard and a Retired Switch. That's about fifty minutes, in Lab thirty-nine's file. You'll find an unsaved line, run the audit, write an upgrade plan, and erase OldSW: its startup-config, and vlan dot dat."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eleven→eleven3» | page eleven | "· Evening 2: p11" types | = |
| «forty→l40» | Lab forty | the Lab 40 row | = |
| «fifty→d40» | 50 minutes | "~50 min · Evening 2 · saves brightwater-3-1-golden.pkt" | "~50 min · Evening 2 · audit, retire" |
| «file→o40» | Lab 39's file | "opens brightwater-3-1-change.pkt" | = |
| «unsaved→unsaved3» | an unsaved line | the row pulses | = |
| «plan→plan3» | an upgrade plan | the row pulses | = |
| «vlan→vlan3» | and vlan.dat | the row pulses (drawn whole) | = |

b4 SAY: "Evening three: page twelve, which matches each need to its document or process. Then skim the recaps on pages one to seven, because the quiz covers both classes. Then take it. Eighty percent, and chapter three point one is done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twelve→twelve4» | page twelve | "· Evening 3: p12" types | = |
| «process→process4» | its document or process | the pages row glows | = |
| «recaps→recaps4» | skim the recaps | the quiz row's preview glows | = |
| «quiz→quiz» | the quiz | the quiz row lights, "covers both classes" | = |
| «Eighty→eighty4» | eighty percent | "80% finishes…" pulses | = |

b5 SAY: "Keep the file Lab forty saves, brightwater three dash one dash golden, because the next chapter's first lab opens it. Next class is chapter three point two, monitoring: how a network tells you that something's wrong, before anybody picks up the phone. I'll see you there."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Keep→keep» | keep the file | the footNote types | = |
| «golden→golden5» | …golden | the file name glows | Lab 40's third line "saves brightwater-3-1-golden.pkt" |
| «opens→opens5» | Lab 41 opens it | the footNote glows | = |
| «Next#2→next» | next class | the "Next class: chapter 3.2" row | = |
| «monitoring→monitoring5» | monitoring | its description types | = |
| «tells→tells5» | tells you | the row glows | = |
| «phone→phone5» | the phone | the row pulses | = |

Motion: one row and its lines at a time. Phone: each lab row = label + three lines, all ≤ 40 characters.

## Class plan rows
Learning path: Part 1's PATHS block. Intro and homework visuals are in scenes 4 and 22; labels come from `LAB_DESC_3_1` / `LAB_LABEL_3_1`.

| Row | Lab | Time | Opens (made by) | Saves | Opened later by |
|---|---|---|---|---|---|
| Part 1 homework | Lab 38 "Draw It Three Ways" | 50 min | brightwater-2-4-healthy.pkt (Lab 37) | brightwater-3-1-docs.pkt | Lab 39 |
| Part 2 homework | **Lab 39 "The Change Window"** | 55 min | brightwater-3-1-docs.pkt (Lab 38) | brightwater-3-1-change.pkt | Lab 40 |
| Part 2 homework | **Lab 40 "The Golden Standard and a Retired Switch"** | 50 min | brightwater-3-1-change.pkt (Lab 39) | brightwater-3-1-golden.pkt | **Lab 41** (chapter 3.2) |

- **Evenings:** 1 = pages 8–10 + Lab 39 (≈ 79 min) · 2 = page 11 + Lab 40 (≈ 58) · 3 = page 12 + the quiz (≈ 28); total ≈ 164 min. Page order and lab order agree, and each lab comes after every page it uses (Lab 39: page 10; Lab 40: pages 8, 9, 11).
- **Lab pointers inside class:** Lab 39 at ticket b1; Lab 40 at retire b8, rollout b3, running b5, audit b0.

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** eol b6 → b7: "Replace it now, plan it, or leave it?" `predict: { id: 'g1-eol', q: 'The vendor stops selling your core switch this year. Support ends in four years. What do you do this year?', options: ['Replace it now', 'Plan and budget the replacement', 'Wait until it fails'], answer: 1, reveal: 'End of life is not end of support. It still gets patches, so record both dates and budget a year or two ahead.' }`
- **G2** window b4 → b5: "What's your next move?" `predict: { id: 'g2-backout', q: 'The test failed and the floor is down. What do you do first?', options: ['Find out why the trunk failed', 'Try a better command', 'Put back what was there before'], answer: 2, reveal: 'Backout first. Restore the old list, test, and be curious afterwards.' }`
- **G3** running b2 → b3: "What happened?" `predict: { id: 'g3-unsaved', q: 'A port was moved in March. After a power cut in May, it has its old VLAN again. Why?', options: ['The change was never saved to startup', 'The golden configuration was applied', 'The power cut damaged the switch'], answer: 0, reveal: 'The change lived only in the running-config, in memory. At start the switch reads the startup-config.' }`
- No fourth guess: retire b0's, steps b2's and types b0's questions are rhetorical and answered in the same beat; which b1–b3 answers each need itself.
- **Praise names the method:** which date had arrived (eol b7); which copy survives a restart (running b3); going back first is explained, not praised, because many learners will choose otherwise (window b5).
- **Mix-ups named first:** hardware first (open b2), EOL sounds final (eol b1), unplug and recycle (retire b0), only one thing to erase (retire b4), delete the inventory row (retire b7), install tonight (steps b0), a hash "changes a little" (hash b2), a match means good software (hash b4), "add" (replaces b1), every change needs a meeting (types
  b0), emergency = no paperwork (types b3), backup = golden (versions b5), "it works" = finished (running b1), startup = a backup (running b4), different = wrong (audit b4), two baselines (which b4).
- **What to memorize, with an aid:** store first, help last (eol b3); move, copy, erase, remove, recycle (retire b8); clear, purge, destroy (retire b5); now, then, should (versions b5); is it recorded? (audit b4); asking / doing (types b6). **What can wait:** the vendors' extra dates (eol b3), restore practice (recipes b4, chapter 3.3).

## Ready check (end screen, `readyCheck`; none copied from the quiz, the page checks or the labs' checkpoints; answers B, D, A, C, B)
1. "A switch model went end of life last month. Its support ends in two years. Today someone publishes a new flaw in it. What can you expect?" A: nothing, it's end of life · **B: a fix from the vendor** · C: a free replacement model · D: the switch stops working. (rewatch: eol)
2. "Your downloaded image gives a different hash from the one on the vendor's website. What now?" A: install it, one digit doesn't matter · B: test it on a spare switch · C: ask for a maintenance window · **D: delete it and download it again**. (rewatch: hash)
3. "A change ticket has the exact steps, a test, an approver, and a Sunday window. What's missing?" **A: how to undo it** · B: the golden configuration · C: the vendor's serial number · D: the EOS date. (rewatch: ticket)
4. "IDF2SW dies and won't start again. Where do its settings from last night come from?" A: its startup-config · B: its running-config · **C: the backup on MonitorServer** · D: the release notes. (rewatch: running)
5. "An audit finds one port that doesn't match golden, and a closed ticket explains it. What is it?" A: drift · **B: an approved exception** · C: an emergency change · D: a service request. (rewatch: audit)

## Lessons applied (docs/video-review-panel.md through "Chapter 2.4")
| Lesson | How this plan rules it out |
|---|---|
| A cue on the last words never finishes drawing | every cue in a beat's last four words is marked "(drawn whole)"; nothing travels there |
| A count spoken is the count drawn | 4 bars, 7 records, 5 words, 8 stones, 8 stamps, 6 checklist lines, 5 habits: all fixed in the specs |
| Overstatements | "many outages", "usually continue", "often", "Most people", "a second person often can"; hash b4 says what a match doesn't say; types b1 "still gets a ticket" |
| A term before it's explained | vulnerability is used after Part 1's flaw scene and shown as a hole (eol b4); CAB, backout, drift, startup each get their sentence at first use; "maintenance window" recalled from Part 1 (rollout b1), explained in ticket b7 |
| A question asked for several cases is answered for all | G1's three cards, G2's three cards and open b4's three slots are each resolved |
| Text-only scenes | every row has its object: glyph, card, chip or person; the one table scene (which) shows one pictured card at a time |
| An analogy's limit must add clarity | recipes b2's limit IS the exception rule of audit b4; the guest list (replaces) needs no limit line because the door is the trunk |
| Moving chips over labels; dashed outlines through text | chips ride the trunk, whose label sits above it; dashed slots are empty until their text arrives |
| Homework in Packet Tracer's names | OldSW, Printer2, Floor2PC, MonitorServer, "startup-config" and "vlan.dat" as the lab shows them |
| Beats over 24 s hide two ideas | none over 65 words; the payoff is two scenes (what you do, then why) |

## Motion plan check (counted by check.mjs)
| Check | Result |
|---|---|
| Longest run of words without a cue | ≤ 12 in every scene (≈ 4.7 s) |
| Cues in the last four words | all drawn whole |
| Beats over 65 words | 0 |
| Phone subtitle blocks over 38 characters | 0 |
| Text collisions and edges on fixed layouts | 0 of 27 layouts (p2-layout.py) |
| Scenes whose main object only appears as text | 0 |

## Pronunciation watch-list (this part's words; phonemize each in its sentence)
"E O L", "E O S", "C V S S", "V P N", "S N M P", "I D" (digital I D), "I O S image", "SHA two fifty-six" ("shah"), "C R ten forty-two", "vlan dot dat", "SW1" ("switch one"? check: the kit may spell S W), "OldSW" ("old switch"), "IDF2SW", "Printer2", "Floor2PC", "MonitorServer", "BPDU guard", "PortFast", "the CAB" ("cab"), "IPAM", "running-config" /
"startup-config" (one token each: check the hyphen doesn't add a pause), "switchport trunk allowed vlan add seventy", "two A, zero seven", "live switch" (the adjective), "lives" / "live" inside the same switch (the verb, running b4), "use" (verb), "read" (present tense only: retire b4 "can still read"), "minute", "decommissioning", "licenses", "recycler", "finding".

## Component changes (shared code)
- **np-1-2 Glyph:** four additive kinds (`calendar31`, `update31`, `ticket31`, `golden31`). No existing kind changes; no teach.js change (labLabel, phoneLabExtra, footNote, pagesDesc exist).

## Requests to Part 1
- **R1 · SmallNet `nodes` and `at`:** draw it with only CoreSW, IDF2SW and Floor2PC, plus an optional Printer2 (Glyph `printer`): desktop (840, 370); phone Floor2PC moves to (330, 390) and Printer2 stands at (470, 390), both under IDF2SW.
- **R2 · SmallNet `door` (0..1)** on the trunk at its middle, where ListPic's clipboard hangs; `trunk.dropped` chips stop AT the door instead of falling.
- **R3 · Ticket form `slim`** (header + rail only, desktop y 60–100, phone y 60–96) and a `rail` whose dots carry the eight stage names on desktop. Names as in scene 11: Request · Assess · Plan · Approve · Schedule · Implement · Verify · Close. A row may hold an amber note (`rows[].note`).
- **R4 · HqNight:** `clock` takes any text ("Sunday", "Monday"); a room can show a dashed or solid `printer`; `floor2` dark WITHOUT a dot on IDF2SW (its lights stay on in open b1: the switch is healthy).
- **R5 · ConfigCard:** `rise` (0..1: lines arrive from below) beside `lose`, and `star` as a prop of its own (the "approved" star travels from rollout b4 to versions b4).
- **R6 · DocIcon `compare`-row use** stays as offered. **Map recap chips** used here: '2A-01 → Fa0/1', '99.9% ≈ 43 min', '−67 dBm'; tell this part if Part 1's final numbers change.
- **Promises of Part 1 this part keeps:** the flaw scene's CoreSW → steps b0; "that's next class" (backup, golden, ticket) → versions, types, final; NightBoard 2 and 4 ticked; running b4 names why the storm's switch came back without its settings (Part 1's note 1).

## For the build (checks the plan can't settle)
1. **Lessons file:** ch-3-1b-lesson.js imports `CHAPTER_3_1_MAP`, `LAB_DESC_3_1`, `LAB_LABEL_3_1` from ch-3-1-lesson.js; generated from this plan (SAY word for word, cues from the tables, G1–G3, four pins: eol b8, rollout b5, types b7, recipes b5).
2. **Build order:** np-3-1.js (Part 1) frozen first; then ServiceBars, EightRail, HashTool, ListPic and TwoStores, each linted alone in every state; then the scenes.
3. **Reset table (stale states):** open b2 «hardware» moves the line card to the corner; b3 «question» fades the two chips; b4 «broken» clears the red dot. eol b4 «second» fades shop and phone; b5 «paper» clears crack, arrow and empty box and relights the icon; b6 «selling» removes the report and re-labels the marks; b7 «inventory» the option cards. retire b1
   «decommissioning» the bin and path; b3 «three» dims RecordWall (phone: hides it); b5 «disk» the two cards; b6 «four» the disks. kinds b2 «operating» the access points. steps b2 «score» moves the sheets aside; b3 «three» clears the scale. hash b1 «same» turns the two slots into icons; b3 «vendor» clears both codes of b2. rollout b1 «plan» the
   bench; b3 «stages» the ticket and drawer. ticket b1 «ticket» clears the pane and the word tags; every stage's cue clears the previous picture. window b5 «Put» the three cards (drawn by its end), «fifty» all red. replaces b1's dark floor ends at b2 «name»; b4 «earlier» leaves the net at 45%. types b4 «request» dims lanes 2–3 and clears the alarm. versions b3
   «twice» fades the switch cord; b5 «trap» NightBoard's card; b6 «new» straightens the crooked lines. running b2 «power» covers the cards; b3 «saved» uncovers them; b4 «storm» removes MonthLine, «cure» the storm picture; b5 «compare» relights the switch. audit b2 «matters» the LabStrip; b3 «gap» the port demo; b5 «fix» the exception's tags; b6 «one» the sheet. recipes b3 «album» the
   kitchen. final b2 «Monday» the inset; b3 «equipment» the NightBoard card and the ticket.
4. **Lint targets:** ServiceBars' phone labels against the mark lines; the ticket's rows on phones (only two at full size); ListPic's sheets over the trunk label; TwoStores' three-line cards on phones; types b5's cord; final b3's five phone rows against the dimmed building.
5. **Stillness:** glow-only cues that may need a second mover if the scan flags them: eol b4 «second», window b4, versions b0, homework b2 «fail», «before», «spanning».
6. **C2 check:** search every frame before window b2 for the readable command.

## Self-check against the build rules (docs/video-build-standard.md)
| Rule | Status |
|---|---|
| What → how → Brightwater example → second angle → why, for every major idea | ✓ EOL/EOS (bars, aid, flaw after support, audit, G1); hash (tool, one bit, compare, limit); a change (eight stages on CR-1042, the failure, the routes); replaces (guest list, chips, the reviewer); three configs (cards, kitchen); running/startup (March–May, Lab 40) |
| Teacher voice; mix-ups first; memorize + aid; what can wait; ≤ 3 guesses answered next beat | ✓ (Predicts) |
| Class framing: map, plan, homework with every lab's number, name, file, time, save, next class | ✓ scenes 3, 4, 21, 22 |
| Facts match chapter and labs | ✓ numbers table; P2-1 … P2-7 |
| Everything said is drawn; nothing before its word | ✓ one row per claim; C2 |
| At most one table scene, a picture per row | ✓ which |
| No quiet stretch ≥ 6 s | ✓ |
| Red / amber / neutral | ✓ C1 |
| Phone line for every beat, ≥ 19 units, ≥ 24 from the edges | ✓ phone column; p2-layout.py for the fixed layouts |
| Cue keys scene-scoped; sfx on cue keys | ✓ check.mjs, parse.mjs |
| Quiz coverage | ✓ Quiz map |

## Review log
- **DRAFT v1, 2026-12-26** (planner). Not reviewed yet.
