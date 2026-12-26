# Network+ 3.1 Organizational Processes and Procedures, Part 2 "Changing it safely" — video plan

Status: v2, APPROVED (2026-12-26; plan review round 1 applied, see the Review log)

Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-2-4b.md and network-plus-2-4.md. **Sibling plan:** docs/video-plans/network-plus-3-1.md (Part 1 "Knowing what you have", pages 1–7), which OWNS the shared
sections: `CHAPTER_3_1_MAP`, the learning path, both parts' class-plan rows, `LAB_DESC_3_1` / `LAB_LABEL_3_1`, the conventions, the chapter pronunciation watch-list, the shared drawings in np-3-1.js (DocSheet, DocIcon, NightBoard, SmallNet, HqNight, Ticket,
ConfigCard …) and the one list of chapter / lab conflicts. This file names them and never re-specifies them; what it still needs is in "Requests to Part 1".

## Goals
- Objective 3.1 has 23 leaf bullets. **Ten live on this part's pages (8–12) and are taught here:**

  | Leaf bullet | Taught in |
  |---|---|
  | End-of-life (EOL) | eol b1, b3 (also "end of sale"), b6–b7; pin b8 |
  | End-of-support (EOS) | eol b2–b5 (what stops, why it matters), b7; pin b8 |
  | Software management: patches and bug fixes | kinds b3; steps b0 |
  | Software management: operating system (OS) | kinds b2; rollout b2 (both images in flash) |
  | Software management: firmware | kinds b1, b4 |
  | Decommissioning | retire (five steps in five words; two erasures; three disk levels; seven records; the old copies locked away) |
  | Change management: request process tracking / service request | ticket (stages 1–5; the objective's own words in b1), window and replaces (6–8, all eight in a row at replaces b7), types b4–b6 |
  | Production configuration | versions b1; running (all); pin recipes b4 |
  | Backup configuration | versions b2–b3, b5; recipes b2–b3 |
  | Baseline / golden configuration | versions b4–b6; audit; which b4 |

  The other thirteen are Part 1's; which b1 and final re-use four of them (cable map, IPAM, SLA, inventory).
- Supporting ideas the quiz, checks and labs need: vulnerability (eol b4), audit finding (eol b5), vlan.dat (retire b4), clear / purge / destroy (retire b5), release vs mark retired (retire b8), advisory and CVSS (steps b0, b2), release notes (steps b3), hash (hash, all), staged deployment (rollout b3), the eight
  stages (ticket b1–b8, window b0, b3, replaces b4, b6–b7), two tests (ticket b4, window b3, replaces b4), backout = rollback (ticket b5), CAB (ticket b6), maintenance window (ticket b7), standard / normal / emergency (types b1–b3), "replaces, not adds" (replaces b0–b3), running vs startup (running), drift vs approved exception (audit b3–b4), a backup holds secrets (retire b6, recipes b2),
  a restore must be tested (recipes b3).
- Reading-only extras (named at most): NIST SP 800-88 by number, degaussing and cryptographic erase as names for purge, the vendors' extra milestones (eol b3 names only "end of sale", and warns about its E O S abbreviation), the six golden-config lines page 11 has beyond Lab 40's checklist (SSH only, NTP, standard VLANs, unused ports shut), MOU and NDA (Part 1).
- Labs (this part's homework):
  - **Lab 39 `ch3-1-the-change-window` "The Change Window"** (55 min; opens brightwater-3-1-docs.pkt, saves brightwater-3-1-change.pkt): CR-1042, before-backups by TFTP to MonitorServer, VLAN 70 on CoreSW, the `allowed vlan 70` mistake, the ping test, the backout, `add 70` on both ends, VLAN 70 and Fa0/10 on IDF2SW, Printer2, after-backups, closing the ticket.
  - **Lab 40 `ch3-1-golden-and-retired` "The Golden Standard and a Retired Switch"** (50 min; opens brightwater-3-1-change.pkt, saves brightwater-3-1-golden.pkt): the unsaved description (the LEARNER types it, then finds it), the six-line audit, BPDU guard as a standard change, an upgrade plan from `show version` / `show flash:`, erasing OldSW, working through every record of it (the inventory keeps the row, marked retired).
  - Lab 38 (Part 1's homework) needs nothing from this part.

### Quiz map (every pretest item, page check and quiz item on this part's pages → the beat that teaches it)
| Item | Answer | Taught in |
|---|---|---|
| Pretest 2: what end of support means | no more patches, support, replacements | eol b2; pin b8 |
| Pretest 4: what must exist before a change | a backout plan | ticket b4–b5; pin types b7 |
| Pretest 5: golden configuration | the approved standard for a type of device | versions b4; pin recipes b4 |
| Check lifecycle 1: which milestone comes first | end of sale / end of life | eol b1, b3 |
| Check lifecycle 2: why erase a router | it holds passwords, keys, communities | retire b1, b3 |
| Check software 1 (ordering) | release notes → hash → test → backup + change → one device first | steps b3–b4, rollout b0–b3; pin rollout b5 |
| Check software 2: firmware | low-level software in the hardware | kinds b1 |
| Check change 1: standard change | low-risk, routine, pre-approved | types b1; pin b7 |
| Check change 2: the CAB's job | reviews and approves changes | ticket b6 |
| Check config 1: drift | an unrecorded difference from the standard | audit b3; pin recipes b4 |
| Check config 2: why protect backups | they hold passwords and keys | recipes b2; retire b3, b6 |
| Check compare 1 (matching) | rack / layer 3 diagram (Part 1); EOS date in the inventory; golden | eol b7, which b2–b3 |
| Check compare 2: backup vs golden | a copy of what ran vs the approved standard | versions b2, b4–b5; which b3 |
| Q13: EOL this year, EOS in three | plan and budget before EOS | eol b6–b7 (other numbers: four years) |
| Q14: records when decommissioning | release the address, mark retired, keep the history | retire b8 |
| Q15: why check the hash | not corrupted, not altered | hash b0, b3 |
| Q16: why one device first | a problem hits one, not all | rollout b3 |
| Q17: after an emergency change | documented in full afterwards | types b3; pin b7 |
| Q18: a pre-agreed low-impact time | maintenance window | ticket b7 |
| Q19 (ordering): a change's stages | request → assess and plan → approve → implement in the window → verify and document | ticket b2–b8, window b0, b3; said in a row at replaces b7 |
| Q20: production configuration | what is running now | versions b1 |
| Q21: Tuesday's change lost on Friday | running never saved to startup | running b2–b4 (another story: March and May); pin recipes b4 |
| Q22 (matching) | cable map / SLA (Part 1) / change management / golden | which b1–b3 |
| Drill "Pick the document" (patches stop within 12 months) | the inventory with EOS dates | which b2; eol b7 |
| Drill "What went wrong?" | unsaved running configuration | running b3 |
| Part 1 items | — | Pretest 1, 3; Q1–Q12, Q23, Q24; checks on pages 1–7 |

Nothing on this part's pages is answerable only from the reading.

## Length
Counted by scripts/lesson-build/plan/check.mjs (the 4 narrated pins included): **5,395 words, 130 beats, 22 scenes → ≈ 35.5 min at 152 wpm** (≈ 33.7 at 160), inside the lead's 36-minute ceiling for this part. Round 1 added the second test, the retired
switch's old copies, the eight stages in a row, "what if you'd typed add", and the open's three slots answered; it was paid for by merging the kitchen into two beats, cutting kinds b4 and shortening the closing map. Reading covered: 2,729 of 6,257 words ≈ 39 of 90 min.
- **Split check:** matches its homework (pages 8–12, Labs 39–40, the quiz). No further split.
- **Where to cut if the confirmation round wants it shorter:** kinds b4, recipes b3, which b4, audit b6 (no quiz item lost).
- No spoken video durations. **Half-time line:** types b0 (≈ 58% of the words), right after the hardest piece, "past halfway".

## Addresses, names and numbers (one source of truth: the chapter pages and the labs)
| Thing | Value | Source | Scenes |
|---|---|---|---|
| The ticket | CR-1042 "Printer VLAN, floor 2"; why "a network of their own"; who "practice manager" (named in Part 1); risk "floor 2's only way out"; four steps, the third one a sticky note; **test 1** "Floor2PC pings 10.61.10.1", **test 2** "Printer2 gets 10.61.70.x"; backout "list back to 10, 20, 50, or restore the backups"; window Sunday; a NORMAL change | Lab 39 step 1, page 10 | ticket, window, replaces, types b2, versions, audit b4, final |
| Printer VLAN | VLAN 70 Printers, 10.61.70.0/24, gateway 10.61.70.1, Printer2 from **.21** up, IDF2SW **Fa0/10**; VLAN 70 exists on BOTH switches | Lab 39 | ticket b4; replaces b4, b6; audit b4 |
| Backbone | CoreSW **Gi0/2** ↔ IDF2SW **Gi0/1**, allowed **10, 20, 50** → (mistake) 70 → 10, 20, 50 → **10, 20, 50, 70** | Labs 38–39 | ticket, window, replaces |
| Backups | MonitorServer 10.61.10.6: before / after CR-1042; idf2sw-golden-compliant (homework only) | Labs 39–40 | window b0, replaces b6, versions b2, running b5 |
| IDF2SW | 2960 in IDF-2, 10.61.10.3; desk ports lack BPDU guard; Fa0/24 "TEMP-TEST-DELETE-ME" | Labs 38, 40 | running, audit |
| CoreSW | 3560 in the MDF; the flaw: versions older than **12.2(55)**, spoken "twelve two fifty-five"; the image it gets is 12.2(55) | page 4, Part 1's flaw scene (lead decision 1) | steps, rollout b4; eol b6's "say" |
| SW1 | the original clinic's switch: replacement ordered in January, swapped on a Sunday in March, support ends **in May**. It never had headquarters' VLANs 10 / 20 / 50, so its vlan.dat is drawn "VLAN ▮▮ · ▮▮▮▮", no numbers | page 8 | retire |
| OldSW | the original clinic's SPARE, retired in Lab 40: a different switch from SW1 | Lab 40 | retire b10, homework b3 |
| Room 217 | panel port 2A-07 → a free port in VLAN 10 | page 10 | types b4–b5 |
| CVSS | 0–10; critical 9.0–10; high 7.0–8.9 | page 9 | steps b2 |
| Golden checklist | **Lab 40's six lines** (login banner; console password with timeout; enable secret; password encryption; syslog with timestamps; PortFast + BPDU guard). Page 11 lists more; the video says "the checklist you'll use in Lab forty" | Lab 40 step 2 | audit |

Invented for the story and marked as such on screen ("what if") or said as "say": the open's Tuesday (9:58, 10:00, 10:25), Sunday 9:00 / 9:41 / 9:42 / 9:43 / 9:44, SW1's "May" (page 8 says only "next spring"), a score of eight (steps b2), "four years from now" (eol b6), March and May and port 5 (running b1–b3), a jack opened 8:10 and closed 9:30
against a promise of one day (types b6), 40 switches with 2 differences (audit b6). Everything else is the chapter's or the labs'.
- **Never spoken or shown:** the labs' passwords. Secrets are gray bars (Part 1's "facts nobody has given" rule).
- **Checks run** (scratchpad l31/p2-numbers.py): 14 PASS, 0 FAIL: reading minutes per page, the three evenings (79 + 58 + 28 = 164 min ≈ 2¾ h), the two real SHA-256 codes of "example switch image" with ONE bit flipped (37cc3ca7b9ff… / ccbcae80c2c7…; 0110 0101 → 0110 0100; 64 hex characters; 11 of the 12 shown
  characters differ), the allowed-list sets, 5 of 8 stages before typing, 4 of 8 update steps before the gate.

## Chapter text alignment (findings for Part 1's ONE list; nothing edited here)
- **P2-1 · FIXED in the book ·** ch-3-1.js line 240 "The inventory (two pages back)": the inventory is page 4 and this is page 8 → "(page 4)".
- **P2-2 · FIXED in the book ·** glossary.js `decommissioning` ("sanitisation", ~1903) and `config-management` ("standardise", ~1922): US spelling. Lab 40's briefing "not into a skip" / "in the cupboard" → "dumpster" / "closet"; Lab 41's description "utilisation".
- **P2-3 ·** Two retired switches: page 8's SW1 and Lab 40's OldSW (the clinic's spare). No edit needed; the video uses SW1 for the story and names OldSW as "a spare".
- **P2-4 ·** Page 11's golden list has more lines than Lab 40's checklist, and "unused ports shut" isn't true of the lab file until chapters 4.2–4.3. The video uses the lab's six lines.
- **P2-5 · FIXED in the book ·** ch-3-1.js ~line 276 "a match proves you have the vendor's exact file": true if the published value itself is genuine. The video says "you have the exact file the vendor published" and adds what a match does NOT say (hash b4).
- **P2-6 ·** Lab 39 step 4 types the command from a sticky note although page 10 says a reviewer reads "the exact planned command". The video makes that the lesson: step 3 of the plan was never written as a command (ticket b4, window b1, replaces b5).
- **P2-7 ·** (no edit) Page 9 and Lab 40 step 4 order the upgrade IDF2SW first, CoreSW later, while page 4's flaw affects CoreSW alone. rollout b3 says so: "Today, CoreSW is the only one. But in Lab forty you'll plan an upgrade for both switches".
- **P2-8 ·** network-plus-guide.js, Lab 40 step 3's story ("A standard change: it's on the checklist and it's low risk"): being on the checklist isn't what makes a change standard; the approval in advance is. Suggested: "it's routine, it's low risk, and the procedure is pre-approved". The video says it that way (audit b5).

## Story
- **Cold open (problem): "Ten in the morning".** A what-if Tuesday: one covered line on CoreSW's backbone port, no error, and the second floor goes dark. The team checks the cable and restarts IDF2SW. Nobody asks "what changed?", and nobody could answer. Three missing things: reviewed, tested, a way back.
- **The covered note.** The command stays under a folded note from the open to window b2. ticket b1 slides it back into its pad and b4 puts it INTO the plan as step 3; window b1 unfolds it (it is step 3 of the plan); window b2 uncovers the command; replaces explains it.
- **Tuesday and Sunday are one job told twice.** Tuesday is what happens WITHOUT a process. ticket b1 rewinds aloud ("Let's rewind, to before that Tuesday, as if nobody had typed anything yet"); Sunday is the same job inside CR-1042, with the same tempting note.
- **Payoff (window, replaces):** the ping fails, the backout plan brings the floor back within minutes, curiosity comes after. **final** replays the open's exact picture: the floor stays lit, and the open's three empty slots (reviewed, tested, a way back) fill.
- **Thread to Part 1:** the storm's four questions (NightBoard): "What settings?" is ticked in versions b3–b4 (backup, golden), "What changed?" in final b2 (the ticket). running b4 explains why the storm's switch came back with settings missing.
- **Updates and changes never look alike.** An update is a FILE traveling along eight ROUND stones on a path; a change is a paper TICKET collecting eight tilted SQUARE stamps. Said aloud in ticket b1; the eight stages are said in a row in replaces b7 (five before the keyboard, three after).
- **Every process does something on screen:** bars that end at a date, a switch that is erased and let go by seven records, a file whose code changes completely, a list that goes in the trash, lines that fall out of memory, a sheet that finds a gap.

## Scenes
| # | id | title | beats | words | min | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|---|---|
| 1 | open | Ten in the morning | 6 | 239 | 1.6 | — | `dark-morning`, new; HqNight by day, OneLineCard | — |
| 2 | title | Changing It Safely | 1 | 8 | 0.1 | — | `title-icons` | — |
| 3 | map | The chapter map | 2 | 71 | 0.5 | — | `part-map`, two parts, current 1 | — |
| 4 | plan | Class plan | 4 | 122 | 0.8 | — | `class-plan` intro | Labs 39–40 |
| 5 | eol | End of life, end of support | 9 | 363 | 2.4 | lifecycle | `product-dates`, new; ServiceBars, DocSheet | G1 (b6) · exam pin |
| 6 | retire | Retiring a switch | 11 | 471 | 3.1 | lifecycle | `retire-switch`, new; RecordWall, StepWords, DocSheet | Lab 40 |
| 7 | kinds | Three kinds of software | 5 | 203 | 1.3 | software | `software-layers`, new; DeviceLayers | — |
| 8 | steps | Before you touch a switch | 5 | 224 | 1.5 | software | `update-path`, new; EightRail, DocSheet | — |
| 9 | hash | Is it the right file? | 5 | 199 | 1.3 | software | `hash-check`, new; HashTool | — |
| 10 | rollout | Test it, plan it, one device first | 6 | 241 | 1.6 | software | `update-rollout`, new; RailSlim, HqNight by day | Lab 40 · exam pin |
| 11 | ticket | Five stages before anyone types | 9 | 403 | 2.7 | change-management | `change-ticket`, new; Ticket `CR-1042`, StampColumn, StagePics | — |
| 12 | window | The same line, on a Sunday | 7 | 271 | 1.8 | change-management (Lab 39) | `change-window`, new; SmallNet, OneLineCard, Ticket `slim` | G2 (b4) |
| 13 | replaces | What the line really did | 8 | 336 | 2.2 | change-management (Lab 39) | `list-replaced`, new; ListPic, SmallNet, Ticket `slim` | — |
| 14 | types | Three routes for a change | 8 | 349 | 2.3 | change-management | `change-types`, new; RouteLanes, PersonGlyph, WallJack | exam pin |
| 15 | versions | Now, then, should | 7 | 287 | 1.9 | config-management | `three-configs`, new; ConfigCard × 3, NightBoard | — |
| 16 | running | Saved, or just running? | 7 | 326 | 2.1 | config-management (Lab 40) | `running-startup`, new; TwoStores, MonthLine | G3 (b2) · Lab 40 |
| 17 | audit | Golden against real | 7 | 303 | 2.0 | config-management (Lab 40) | `golden-audit`, new; DocSheet golden, ConfigFront, Ticket | Lab 40 |
| 18 | recipes | The kitchen, and the safe | 5 | 238 | 1.6 | config-management | `recipe-kitchen`, new; KitchenPics, SafePic | exam pin |
| 19 | which | Which one does the job? | 5 | 210 | 1.4 | compare | `need-match`, new; NeedCards | — |
| 20 | final | That Tuesday, again | 5 | 189 | 1.2 | — | `tuesday-again`, new; HqNight by day, Ticket `strip`, NightBoard | — |
| 21 | next | The map, complete | 2 | 67 | 0.4 | — | `part-map` closing | — |
| 22 | homework | Homework | 6 | 275 | 1.8 | — | `class-plan` homework | Labs 39–40 |
| | | **total** | **130** | **5,395** | **≈ 35.5** | | | |

Scene files: **np-3-1d.js** = open, eol, retire, kinds, steps, hash, rollout (owns OneLineCard, ServiceBars, RecordWall, StepWords, DeviceLayers, EightRail + RailSlim, HashTool); **np-3-1e.js** = ticket, types (owns StagePics, RouteLanes); **np-3-1f.js** = window, replaces (owns ListPic; one builder, because the second scene
starts from the first one's last frame); **np-3-1g.js** = versions, running, audit, recipes, which, final (owns TwoStores, MonthLine, ConfigFront, KitchenPics, SafePic, NeedCards). title, map, plan, next and homework use teach.js.

## Conventions (Part 1's list, plus these)
Cue notation, keys, "drawn whole", color rule, documents look like documents, lanes and the 24-unit edge: Part 1's "Conventions used in every scene". "=" in the phone column = the same event in the phone geometry; a bare coordinate = the phone position.
- **C1 · Red** only for: the dark second floor and its stopped request (open b1 «second» to b4 «broken», window b3 «cut» to b5 «fifty»). **Amber** = what-if, trap, drift, the dangerous line, a replay (replaces b1's dark floor is a replay: amber, tagged). **Neutral ✕** = ruled out (cable and switch in open b2, "adds 70?" in replaces b1, "= backup?" in running b5).
- **C2 · The covered line:** until window b2 the command is never readable anywhere: no text under the note, not in the ticket, not in a phone cell. Open's label is "one line".
- **C3 · Tracker:** FeatureTracker with n: 5, slots ['Life cycle', 'Safe updates', 'Change tickets', 'Three configs', 'Which one?'], noun 'topics', Part 1's BinderTracker settings (pillK, swap 'seq', phone dots). Slots fill at retire b10, rollout b4, types b6, recipes b3, which b4. It is off in open, final and all teach.js scenes, and on phones in rollout and window, where the scene chip has the lane.
- **C4 · Commands** are mono at 20 / 19 units on one line: the longest (38 characters) is 433 units on the phone, so a phone command card is x 28–512 with the prompt on the line above. `switchport trunk allowed vlan …` may be shortened to "… allowed vlan 70" only after it has been shown in full once.
- **C5 · Same place, same thing:** SmallNet (`trio`) never moves between window and replaces; ticket uses its `pane` preset; HqNight is always at its one fixed place and is never on a frame with a ticket form other than `strip`.
- **C6 · Two processes, two looks:** updates = round stones, file, "step"; changes = ticket, square stamps, "stage". Retiring = numbered words. A rail and a stamp column never share a scene, except the eight tiny stones that ticket b1 shows as "software" before they leave.
- **C7 · Boxes.** Every animated scene has a **Boxes** table: one box for every drawing and every text, per state, on both frames. `name [x0, y0, x1, y1]` in units; a text is “words” (x, baseline y), centered unless "start" or "end", size 20 desktop / 19 phone unless a number follows. "always" = in every state of that scene; "kept" = still there, at the box given earlier.
  "8 at a step of (0, 46)" = a series. Anything drawn INSIDE a box (rows in a DocSheet, chips in a building) stays inside it. If a word in a cue table and a box disagree, the box wins. All tables are printed from one script that checks them (see "Layout check").

## Shared drawings this part uses (specified in Part 1's file)
DocSheet (eol, retire, steps, types, audit), DocIcon `ticket, config, golden, backup, calendar, logical, ipam, cablemap, sla` (replaces, types, which), Ticket (`full` in ticket and replaces b6, `slim` in window and replaces, `strip` in final, `card` in retire and audit) with its eight square `stages`, SmallNet `pane` (ticket) and `trio` with `trunk { allowed, only, dropped, pill }`, `door` and `dark` (window, replaces), HqNight by day with `clock` and `cut` (open, rollout, final), ConfigCard with `lose`, `rise`, `star`, `bars` and `diff` (retire, window, versions, running, audit, recipes), NightBoard cards 2 and 4 in `single` form (versions, final). From earlier chapters: LabStrip (np-1-4), FeatureTracker (np-1-8), CmdCard (np-2-1a: OneLineCard is a thin wrapper), WallJack
(np-2-2), PersonGlyph and TLine (np-2-3e), StoryGlyph (np-1-6: calendar, moon, envelope, padlock, magnifier, stopwatch, coin, pencil, prompt, paper), Glyph (np-1-2: printer, disks, rack, bell), KIT.

## Layout check
`l31/v2p2/boxes.py` holds every state of the 17 new scenes: **107 states × 2 frames, 2,742 boxes, 0 problems.** It checks drawings against drawings, drawings against text, text against text, children against their container, and everything against the 24-unit edge. Text widths are estimated (Part 1's table, mono 0.6 × size), so the builder still runs
preview.mjs; what's settled is which place each thing owns. Wanted overlaps are declared one by one in the script (a ✕ on the trunk, chips at the door, a flashlight's beam on the sheet, view cones over a note, the "≠" pill on the border of two compartments).

## Component specs (Part 2's own; places are in each scene's Boxes)
- **OneLineCard** (open, window, replaces, running) — CmdCard, one line, prompt inside its top edge; `cover` 0..1 = gray bars over the text (0 = readable), `note` 0..1 = the folded sticky note opens to its own words. In open the NOTE covers the line and folds away to a small note; no text is ever in the frame.
- **ServiceBars** (eol) — four rows, two marks, one time arrow. The names of a date (letters and words) are on its flag ABOVE the chart; under the chart only the arrow, its icon and one picture at a time. "Sold" ends at mark 1; the other three at mark 2; past mark 2 a hatch. Props: `ends [0..1] × 4`, `marks`, `flags [{ letters, words }]`, `icon` (position on the arrow), `ticks`.
- **RecordWall** (retire) — seven mini cards (DocIcon, name, one "SW1" line with `state: 'known' | 'gone' | 'free' | 'retired'`), and a `fold` 0..1 into one pill "7 records still say SW1". Order: Monitoring, Backups, Firewall · DNS, Diagrams, Licenses (a seal for the certificates), IPAM, Inventory.
- **StepWords** (retire) — five numbered circles; words "1 ticket · 2 copy · 3 erase · 4 remove · 5 recycle". Phone: only the current word under them. `list` form (b9–b10): one row on desktop, a stacked list at 22 on the phone.
- **DeviceLayers** (kinds) — a switch cut open: hardware block with a chip, the operating system shelf, a crack and the piece that fits it; a flash drawer with image cards (reused by rollout b2).
- **EightRail** (steps) — eight ROUND stones on a path, arrows between them, a dashed gate after stone 4 (phone: a horizontal gate between two rows of four). Names: track, assess, read, verify, test, plan, deploy, document. **RailSlim** (rollout) — the same stones small in one line without names, plus one chip with the current step.
- **HashTool** (hash) — file → tool → code; codes are three groups of four mono characters + "…" at 24 (230 units); `compare` form = two codes under each other with a ✓ or a mark per character. Tag "example".
- **StagePics** (ticket; **high risk**: nine small pictures in one pane) — each has its boxes per beat inside the pane [630, 104, 906, 480] / [28, 454, 512, 644]; one picture at a time, the next enters only when the last is at 0.
- **ListPic** (replaces; **high risk**) — a clipboard on a string from the door in the middle of the trunk; sheets slide over each other, fall into the trash and come back; names "VLAN 10 / 20 / 50 / 70". It stands beside the PC and the printer, never over them. A chip without a name on the sheet stops at the door.
- **RouteLanes** (types) — three lanes with a gate: `standard` (stamp on the gate, stays open), `normal` (waits for three people), `emergency` (two people, quick; the folder fills AFTER). Phone: three cards 110 high with three fixed lines (name; objects; a label).
- **PersonGlyph roles** (retire, ticket, types, final) — np-2-3e's glyph with a small prop: pen, flashlight, magnifier, key.
- **TwoStores** (running; **high risk**) — a switch with two compartments, each holding a ConfigCard; one movement function for "lines fall out of memory", "lines rise from startup", "lines slide into startup"; `cover` per card (the guess in b2 must not show either line). The "≠ / =" pill sits on the border.
- **MonthLine** (running) — "Mar · Apr · May" with a dot.
- **ConfigFront** (audit) — IDF2SW's front with its console port, 24 ports and link; shrinks to a title over its own config lines.
- **KitchenPics**, **SafePic** (recipes) — card, plate, photo stack; the same stack becomes ConfigCards, then a safe closes round it.
- **NeedCards** (which) — one card at a time: a picture and the need in ≤ 5 words, the answer with its DocIcon under it; four family doors that open only on their word.
- **Four new Glyph kinds** (np-1-2, additive): `calendar31`, `update31` (a file with an arrow), `ticket31`, `golden31` (a card with a star).

### 1 · open — Ten in the morning (`dark-morning`, new; HqNight by day, OneLineCard)
Set from frame 1: HqNight by day at its fixed place, "CoreSW" and "IDF2SW" labeled, both floors lit, dots on the backbone, clock "9:58", chip "what if" start (40, 46). Lower lane empty. The covered command is a folded sticky note, never text.

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | building [60, 92, 840, 424] · “10:00” (920, 54) end · “what if” (40, 54) start | building [24, 100, 516, 492] · “10:00” (512, 54) end · “what if” (40, 54) start |
| b0 | OneLineCard [60, 440, 600, 512] · “no error” (624, 484) start · ✓ [716, 464, 744, 492] | OneLineCard [28, 508, 512, 576] · “no error” (28, 614) start · ✓ [130, 594, 158, 622] |
| b1 | “Floor2PC” (60, 84) start · “all lights on” (450, 84) · “no gateway · no records” (624, 470) start · “phones: no service” (624, 504) start · kept: OneLineCard | “Floor2PC” (28, 92) start · “all lights on” (272, 92) · “no gateway · no records” (28, 608) start · “phones: no service” (28, 640) start · kept: OneLineCard |
| b2 | folded note [60, 448, 124, 512] · chip cable [180, 456, 300, 500] · chip switch [320, 456, 440, 500] | folded note [28, 512, 92, 576] · chip cable [120, 522, 240, 566] · chip switch [256, 522, 376, 566] |
| b3 «question» to «site» | card What changed? [150, 452, 362, 508] · people [420, 446, 640, 512] · kept: folded note | folded note [28, 506, 92, 566] · card What changed? [110, 508, 348, 564] · people [28, 576, 512, 642] |
| b3 «written» on | cell change log [400, 444, 640, 510] · cell old settings [660, 444, 900, 510] · kept: folded note, card What changed? | cell change log [28, 580, 262, 644] · cell old settings [278, 580, 512, 644] · kept: folded note, card What changed? |
| b4 «change» | folded note, large [420, 440, 540, 512] | folded note, large [200, 508, 340, 620] |
| b4 «reviewed» on | slot 1–3 from [60, 444, 320, 508], 3 at a step of (290, 0) | slot 1–3 from [28, 502, 512, 542], 3 at a step of (0, 48) |
| b5 | three dots [60, 466, 160, 490] · note + clip [400, 440, 500, 512] · “chapter 2.2” (520, 482) start · stopwatch [700, 446, 750, 500] · “≈ 1 minute” (764, 482) start | three dots [220, 502, 320, 518] · note + clip [220, 526, 320, 606] · “chapter 2.2” (28, 574) start · stopwatch [340, 544, 384, 592] · “≈ 1 minute” (394, 574) start |

b0 SAY: "Picture headquarters on a normal Tuesday, just before ten in the morning. A new printer is coming for the second floor. So somebody types one line on CoreSW, on the backbone port, to get ready for it. No error message. It looks fine."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | headquarters | the building's outline glows | = |
| «ten» | just before ten | the clock "9:58" pulses | = |
| «printer» | a new printer is coming | a dashed printer drops into a second-floor room | = |
| «types» | types one line | OneLineCard slides in: "CoreSW ›" and a cursor | = |
| «backbone» | on the backbone port | CoreSW and the foot of the backbone glow | = |
| «error» | no error message | the line arrives COVERED by the folded note; "no error" beside the card | "no error" under the card |
| «fine» | looks fine | a small gray ✓ (drawn whole) | = |

b1 SAY: "At ten o'clock, the phone rings. The second floor is down. Floor2PC can't reach its gateway, or the clinic's records. The desk phones up there have gone quiet too. And the switch upstairs, IDF2SW, still has all its lights on."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «ten» | ten o'clock | the clock turns to "10:00"; "no error" leaves | = |
| «rings→rings1» | the phone rings | a desk phone shakes on floor 1 (sfx buzz) | = |
| «second» | the second floor is down | `floor2` dark with `idfDot: 0`, a red ✕ on the BACKBONE at the floor line; `cut`: dots stop there | = |
| «gateway» | can't reach the gateway | "Floor2PC" labeled in its room; request 1 runs to the ✕ and stops; "no gateway" types | = |
| «records» | or the records | request 2 stops at the same ✕; "· no records" types on the same line | = |
| «quiet» | the desk phones | "phones: no service" under it | = |
| «lights» | lights on | "all lights on" types above IDF2SW on a short leader, its lights blink normally (drawn whole) | = |

b2 SAY: "Now find the cause. Most people go straight to the hardware. They check the backbone cable. They restart the switch upstairs. Both are fine, and the floor is still dark. The restart only cost them more time."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «hardware» | straight to the hardware | the card folds to the small note in the lane's corner; the two text lines leave; a person runs to IDF-2 | = |
| «cable» | check the cable | the backbone is ringed; chip "cable" in the lane | = |
| «restart» | restart the switch | IDF2SW's lights go out and come back; chip "switch" | = |
| «fine» | both are fine | a neutral ✕ on both chips (ruled out) | = |
| «dark» | still dark | the ✕ on the backbone pulses | = |
| «time» | more time | the clock runs to "10:25" (drawn whole) | = |

b3 SAY: "Here's the question nobody asked first: what changed? And when somebody does ask it, nobody can answer. The person who typed that line left for another site, sure that it worked. Nothing was written down. There isn't even a backup of the old settings to go back to."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | the question | the chips leave; the card "What changed?" slides in beside the note | = |
| «nobody#2→nobody3b» | nobody can answer | three people, each with "?" | the row under the card |
| «typed» | typed that line | the three leave; the note glows | = |
| «site» | left for another site | a fourth person walks out of the right edge | = |
| «written» | nothing written down | cell 1 "change log" / "nothing" | = |
| «backup» | not even a backup | cell 2 "old settings" / "no backup" | = |
| «back» | to go back to | both cells fade to 45% (drawn whole) | = |

b4 SAY: "The switch was never broken. The way the change was made was. Nobody reviewed it. Nobody tested it. And nobody had a way back."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «broken» | never broken | card and cells leave; IDF2SW gets a ✓; the ✕ fades to a dim floor | = |
| «change» | the way it was made | the note grows to the lane's center, ringed amber | = |
| «reviewed» | nobody reviewed it | the note leaves; dashed slot 1 "reviewed?" | three slots stacked |
| «tested» | nobody tested it | dashed slot 2 "tested?" | = |
| «way#2→way4b» | no way back | dashed slot 3 "a way back?" (drawn whole) | = |

b5 SAY: "I'm keeping that one line covered for now. If you remember chapter two point two, you may already have a guess, so hold on to it. Later in this class we'll run the very same line again, and that time it'll be caught in about a minute."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «covered» | covered for now | the slots shrink to three dots; the note takes the center | = |
| «two#2→two5b» | chapter 2.2 | a tag "chapter 2.2" | = |
| «guess» | a guess | "?" on the note | = |
| «hold» | hold on to it | a paper clip snaps onto the note | = |
| «same» | the very same line | the three dots light one by one | = |
| «caught» | caught | a stopwatch | = |
| «minute» | in about a minute | "≈ 1 minute" (drawn whole) | = |

Motion: the building is the picture throughout; requests, the clock, the person and the note move. Red = the ✕ on the backbone, b1 «second» to b4 «broken».
Phone: one thing at a time in the lane; the people never share it with the cells.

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
| «updates→i2» | software updates | item 2 (full in 0.3 s) | = |
| «Change→i3» | change management | item 3 | = |
| «Configuration→i4» | configuration management | item 4 | = |
| «document→i5» | which document, which process | item 5 | = |

Motion: one card, chip or line per cue. Phone: Part 2's card open; Part 1 compact under it.

### 4 · plan — Class plan (`class-plan` intro)
Part 1's shared intro block for Part 2 (8 rows, `previewRows`, `doneO: 0.8`, its heights), labDesc `LAB_DESC_3_1`, labLabel `LAB_LABEL_3_1`, rowCues ['prev1', 'prev2', 'prev3', 'today', 'p', 'l39', 'l40', 'quiz'], labSlots { cue: 'labs' },
lineCues { p: { desc: 'topics0' }, l39: { desc: 'd39', opens: 'o39' }, l40: { desc: 'd40', opens: 'o40' } }, rowDesc { p: { d: 'Life cycle · updates · changes · configurations', p: ['p8 life cycle · p9 updates', 'p10 changes · p11 configs · p12'] },
quiz: { p: '80% finishes the chapter' } }, subCues { quiz: 'eighty3' }, videoShort { 2: 'Changing it safely' }, rowPulse { configs0: 'p', saved1: 'l39', purpose1: 'l39', back1: 'l39', missing2: 'l40', wipe2: 'l40', leaves2: 'l40', chapter3: 'quiz' }.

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
Set from frame 1: ServiceBars' empty chart (four row labels at 45%, a time arrow under the last bar), a core switch icon at the left end of the arrow. The WORDS of a date live on its flag above the chart; under the chart there is only the arrow and its icon. Labels: "Sold", "Fixes and patches", "Technical support", "Replacement parts".

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] · “Sold”, “Fixes and patches”, “Technical support”, “Replacement parts” (56, 150) start, 4 at a step of (0, 46) · bar 1–4 from [262, 132, 880, 156], 4 at a step of (0, 46) · “EOL” (470, 86) · “EOS” (730, 86) · “end of life” (470, 114) · “end of support” (730, 114) | tracker dots [170, 30, 370, 62] · “EOL” (230, 98) · “EOS” (412, 98) · “end of life” (230, 124) · “end of support” (412, 124) |
| b0–b2 | time arrow + icon [56, 300, 900, 336] | “Sold”, “Fixes and patches”, “Technical support”, “Replacement parts” (28, 152) start, 4 at a step of (0, 58) · bar 1–4 from [28, 160, 512, 180], 4 at a step of (0, 58) · time arrow + icon [28, 368, 512, 406] |
| b3 «store» to «letters» | shop [400, 372, 540, 470] · “1 · store” (470, 496) · “or: end of sale”, “vendor's EOS”, “≠ exam's EOS” (384, 410) end, 3 at a step of (0, 30) · kept: time arrow + icon | shop [180, 446, 360, 556] · “1 · store”, “or: end of sale”, “vendor's EOS ≠ exam's EOS” (270, 582), 3 at a step of (0, 28) · kept: “Sold”, “Fixes and patches”, “Technical support”, “Replacement parts”, bar (all), time arrow + icon |
| b3 «phone» on | ringing phone [660, 372, 800, 470] · “2 · help” (730, 496) · arrow [556, 410, 644, 430] · kept: time arrow + icon, shop, “1 · store” | shop [40, 446, 220, 556] · “1 · store” (130, 582) · arrow [232, 490, 308, 516] · ringing phone [320, 446, 500, 556] · “2 · help” (410, 582) · kept: “Sold”, “Fixes and patches”, “Technical support”, “Replacement parts”, bar (all), time arrow + icon |
| b4 «vulnerability» to «open» | CoreSW, large, cracked [400, 384, 560, 452] · “CoreSW” (480, 480) · patch and its path [150, 394, 370, 444] · attack arrow [572, 408, 632, 428] · “attackers” (640, 424) start · “+ 1 month” (800, 362) · “what if” (40, 54) start · kept: time arrow + icon | CoreSW, large, cracked [200, 486, 340, 552] · “CoreSW” (270, 580) · patch and its path [28, 494, 180, 544] · attack arrow [350, 508, 402, 528] · “attackers” (408, 524) start · “+ 1 month” (440, 434) · “what if” (40, 54) start · kept: “Sold”, “Fixes and patches”, “Technical support”, “Replacement parts”, bar (all), time arrow + icon |
| b4 «breaks» on | CoreSW, dark [400, 384, 560, 452] · empty box replacement [660, 384, 860, 452] · kept: time arrow + icon, “CoreSW”, “+ 1 month”, “what if” | CoreSW, dark [200, 486, 340, 552] · empty box replacement [170, 594, 370, 640] · kept: “Sold”, “Fixes and patches”, “Technical support”, “Replacement parts”, bar (all), time arrow + icon, “CoreSW”, “+ 1 month”, “what if” |
| b5 | Audit report (3 rows, dense) [500, 346, 900, 512] · working switch ✓ [180, 390, 340, 456] · kept: time arrow + icon, “what if” | Audit report (3 rows, dense) [28, 424, 512, 582] · working switch ✓ [200, 594, 340, 642] · kept: “Sold”, “Fixes and patches”, “Technical support”, “Replacement parts”, bar (all), time arrow + icon, “what if” |
| b6 | “this year” (470, 362) · “+ 4 years” (730, 362) · card A [60, 390, 330, 450] · card B [350, 390, 620, 450] · card C [640, 390, 900, 450] · kept: time arrow + icon | “this year” (230, 434) · “+ 4 years” (412, 434) · card A [28, 450, 512, 500] · card B [28, 510, 512, 560] · card C [28, 570, 512, 620] · kept: “Sold”, “Fixes and patches”, “Technical support”, “Replacement parts”, bar (all), time arrow + icon |
| b7 «inventory» on | “order here” (616, 362) · inventory row [60, 396, 900, 452] · kept: time arrow + icon, “this year”, “+ 4 years” | “order here (on a leader)” (336, 470) · inventory row (2 lines) [28, 496, 512, 586] · kept: “Sold”, “Fixes and patches”, “Technical support”, “Replacement parts”, bar (all), time arrow + icon, “this year”, “+ 4 years” |
| b8 (pin) | exam card [200, 316, 760, 500] | “Sold”, “Fixes and patches”, “Technical support”, “Replacement parts” (28, 142) start, 4 at a step of (0, 40) · bar 1–4 from [28, 148, 512, 160], 4 at a step of (0, 40) · exam card [28, 290, 512, 650] |

b0 SAY: "Let's start with equipment getting older. Every product has a life cycle, and the vendor publishes the dates. Two of them matter most, and their names are easy to mix up: end of life, and end of support."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «older» | getting older | the icon moves a step along the time arrow | = |
| «cycle» | a life cycle | the four row labels come to full | = |
| «dates» | the dates | two dashed date marks | = |
| «mix» | easy to mix up | both flags read "end of …" with the last word blank | = |
| «life#2→life0b» | end of life | flag 1 reads "end of life" | = |
| «support» | end of support | flag 2 reads "end of support" (drawn whole) | = |

b1 SAY: "End of life, E O L, comes first. The vendor stops making the product, selling it, or developing it. That sounds final, but your switch doesn't notice. It keeps working, and support and updates usually continue for a while."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «O→eol1» | E O L | "EOL" types above flag 1; mark 1 glows | = |
| «selling» | selling it | all four bars grow to mark 1; "Sold" STOPS there (closed end cap) | = |
| «final» | sounds final | "?" on the icon | = |
| «working» | keeps working | the icon's lights blink, ✓ | = |
| «continue» | support continues | the other three bars grow on past mark 1 (drawn whole) | = |

b2 SAY: "End of support, E O S, comes later, often years later. That's the day the help stops. No more software fixes or security patches. No technical support. And no replacement hardware."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «O→eos2» | E O S | "EOS" types above flag 2 | = |
| «later» | later | the icon rides on to mark 2 | = |
| «stops» | the help stops | mark 2 glows | = |
| «fixes» | no fixes or patches | bar 2 stops at mark 2 | = |
| «technical» | no technical support | bar 3 stops | = |
| «replacement» | no replacements | bar 4 stops; past mark 2 the chart is hatched (drawn whole) | = |

b3 SAY: "Here's the memory aid I use. At end of life, it leaves the store. Some vendors call that date end of sale, and some even shorten it to E O S, so read the words, not the letters. At end of support, nobody picks up the phone. The store first, the help last."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «store» | leaves the store | under mark 1: a shop with "closed", caption "1 · store" | alone in the lane |
| «sale» | end of sale | "or: end of sale" over the caption | = |
| «O→eos3» | shorten it to EOS | "vendor's EOS" under the caption, neutral | = |
| «letters» | not the letters | "≠ exam's EOS" follows it | = |
| «phone» | nobody picks up | under mark 2: a phone ringing, no answer, caption "2 · help" | replaces the shop |
| «first» | the store first | an arrow from the shop to the phone (drawn whole) | the shop returns at the left, arrow |
| «last» | the help last | both captions glow (drawn whole) | = |

b4 SAY: "Why does that second date matter so much? Say someone finds a new vulnerability, a weakness attackers can use, in that switch's software, a month after support ends. The vendor won't fix it, so the hole stays open for as long as you keep the switch. And if it breaks, there's no replacement under contract."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «second» | that second date | mark 2 glows; shop and phone leave; chip "what if" start (40, 46) | = |
| «vulnerability» | a new vulnerability | the switch, enlarged under the chart, gets a crack (amber) | the lane's center |
| «month» | a month after | the arrow's icon steps past mark 2, "+ 1 month" under it | = |
| «fix» | won't fix it | a patch glides in from the left and stops short, neutral ✕ | = |
| «open» | stays open | "attackers" with an arrow at the crack | from the right |
| «keep» | as long as you keep it | the arrow's icon rides on to the end of the hatch, the crack still open | = |
| «breaks» | if it breaks | patch and attackers leave; the switch goes dark | = |
| «replacement» | no replacement | an empty dashed box "replacement" (drawn whole) | = |

b5 SAY: "There's a paper cost too. Many security standards count unsupported equipment as a finding, a problem the auditor writes down and you have to fix, even if nothing has broken yet."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «paper» | a paper cost | the b4 pictures leave (the "what if" chip stays); a DocSheet "Audit report" slides in | = |
| «unsupported» | unsupported equipment | rows "Core switch" / "support ended" type | = |
| «finding» | a finding | amber stamp "finding" | = |
| «fix» | you have to fix it | row "fix by ▮▮▮" | = |
| «broken» | nothing broken | beside it a working switch, lights on, ✓ (drawn whole) | under it |

b6 (predict) SAY: "So you decide. Say the vendor stops selling CoreSW's model this year, and support ends four years from now. What do you do this year? Do you replace it now, plan the replacement, or leave it until it fails?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «selling» | stops selling this year | report, switch and the "what if" chip leave; the icon is back at mark 1, lit; "this year" under mark 1 | = |
| «four» | four years | four year ticks between the marks; "+ 4 years" under mark 2 | = |
| «this#2→this6b» | this year | "this year" glows | = |
| «replace» | replace it now | card A "replace it now" | three cards stacked |
| «plan» | plan it | card B "plan it" | = |
| «leave» | leave it | card C "wait until it fails" (drawn whole) | = |

b7 SAY: "Plan it. It still gets patches, so nothing is on fire. Put both dates in the inventory, so the new switch is in the budget a year or two before support ends. If you first asked which of the two dates had arrived, you've got the method."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Plan→plan7» | plan it | card B ✓; A and C dim | = |
| «patches» | still gets patches | bar 2 pulses, still running | = |
| «inventory» | the inventory | the cards leave; an inventory row "CoreSW · EOL ▮▮▮ · EOS ▮▮▮" | two lines |
| «budget» | in the budget | a coin lands on the arrow between year ticks 2 and 3, "order here" | on a short leader |
| «which» | which date had arrived | mark 1 glows, mark 2 stays dim | = |
| «method» | you've got the method | ✓ on the row (drawn whole) | = |

b8 (exam pin) SAY: "On the exam: end of life means it's no longer made or sold. End of support means no more patches, support, or replacements, so you replace it before that date."

- pin `{ type: 'exam', at: 'bottom' }`. On its first word (0.4 s, before the card is read): the lane is empty and the four bars stay above the card, "Sold" ending at mark 1, three at mark 2. Phone: the rows close up to a step of 40 so all four stay visible.

Motion: the four bars are the idea: one ends at the first mark, three at the second. The icon rides the time arrow through the whole scene.
Phone: bars full width under their labels; the lane holds one picture at a time.

### 6 · retire — Retiring a switch (`retire-switch`, new; RecordWall, StepWords, DocSheet)
Set from frame 1: SW1 (switch icon) working, lights on, "SW1" and "the original switch" under it; the rest empty; StepWords' five empty circles.

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] | tracker dots [170, 30, 370, 62] |
| b0 | StepWords [120, 456, 840, 506] · “support ends: May” (210, 170) · SW1 [130, 186, 290, 250] · “SW1” (210, 280) · “the original switch” (210, 308) · hand on the cord [300, 196, 360, 250] · calendar page [460, 130, 580, 240] · new switch box [640, 180, 800, 250] · “ordered” (720, 280) · path to the cart [210, 326, 740, 440] · recycling cart [760, 360, 860, 444] | StepWords circles [46, 588, 490, 618] · “2 copy” (270, 642) · calendar page [28, 100, 148, 190] · “support ends: May” (270, 98) · SW1 [180, 110, 340, 172] · “SW1” (270, 198) · “the original switch” (270, 224) · hand on the cord [352, 116, 404, 170] · new switch box [180, 256, 340, 326] · “ordered” (270, 354) · path to the cart [258, 370, 282, 480] · recycling cart [210, 488, 330, 576] |
| b1, b7 (wall) | “decommissioning” (210, 130) · impostor SW1 (b7) [110, 320, 310, 436] · record 1 [470, 104, 682, 176] · record 2 [696, 104, 908, 176] · record 3 [470, 188, 682, 260] · record 4 [696, 188, 908, 260] · record 5 [470, 272, 682, 344] · record 6 [696, 272, 908, 344] · record 7 [470, 356, 682, 428] · kept: StepWords, SW (all), “SW1” | “decommissioning” (270, 98) · SW1 [190, 110, 350, 172] · impostor SW1 (b7) [380, 106, 512, 206] · record 1 [28, 230, 262, 296] · record 2 [278, 230, 512, 296] · record 3 [28, 306, 262, 372] · record 4 [278, 306, 512, 372] · record 5 [28, 382, 262, 448] · record 6 [278, 382, 512, 448] · record 7 [28, 458, 262, 524] · kept: StepWords circles, “2 copy”, “SW1” |
| b2 | pill 7 records still say SW1 [650, 78, 904, 110] · SW1 [120, 196, 280, 260] · “SW1” (200, 290) · cables [284, 210, 436, 246] · new switch [440, 196, 600, 260] · “new switch” (520, 290) · Ticket Replace SW1 [660, 122, 900, 222] · ConfigCard [560, 326, 680, 424] · server [700, 336, 784, 424] · kept: StepWords | SW1 [28, 104, 188, 168] · “SW1” (108, 196) · cables [192, 120, 326, 152] · new switch [330, 104, 490, 168] · “new switch” (410, 196) · Ticket Replace SW1 [28, 222, 512, 322] · ConfigCard [130, 344, 260, 446] · server [300, 354, 390, 446] · pill 7 records still say SW1 [134, 520, 406, 554] · kept: StepWords circles, “2 copy” |
| b3 | SW1 [60, 150, 220, 214] · “SW1” (140, 242) · stranger + flashlight [70, 290, 150, 430] · beam [150, 300, 330, 380] · SW1 configuration (5 rows) [330, 96, 900, 440] · kept: StepWords | stranger + flashlight [40, 106, 120, 206] · beam [112, 160, 200, 230] · SW1 [190, 110, 350, 172] · “SW1” (270, 198) · SW1 configuration (5 rows) [28, 222, 512, 504] · kept: StepWords circles, “2 copy” |
| b4 | card startup-config [120, 130, 420, 370] · card vlan.dat [480, 130, 780, 370] · stranger + magnifier [800, 230, 890, 380] · kept: StepWords | card startup-config [28, 110, 262, 340] · card vlan.dat [278, 110, 512, 340] · stranger + magnifier [340, 360, 450, 490] · kept: StepWords circles, “2 copy” |
| b5 «disk» on | disk 1 [140, 120, 300, 280] · disk 2 [400, 120, 560, 280] · microscope [574, 140, 644, 280] · disk 3 [660, 120, 820, 280] · “1 clear”, “2 purge”, “3 destroy” (220, 312), 3 at a step of (260, 0) · arrow [140, 340, 820, 366] · “more private” (480, 398) · kept: StepWords | disk 1–3 from [28, 130, 168, 270], 3 at a step of (172, 0) · “1 clear”, “2 purge”, “3 destroy” (98, 302), 3 at a step of (172, 0) · microscope [230, 326, 310, 420] · arrow [60, 440, 480, 466] · “more private” (270, 498) · kept: StepWords circles, “2 copy” |
| b6 | SW1, blank [130, 130, 290, 194] · “SW1” (210, 222) · safe with 3 ConfigCards [100, 256, 320, 440] · kept: StepWords, record (all) | SW1, blank [190, 110, 350, 172] · safe (the wall leaves for it) [130, 230, 410, 500] · kept: StepWords circles, “2 copy”, “SW1” |
| b8 | IPAM card [420, 104, 900, 254] · Inventory card [420, 274, 900, 440] · “?” bubble [320, 320, 404, 390] · kept: StepWords, SW1, blank, “SW1” | IPAM card [28, 220, 512, 384] · Inventory card (“?” inside) [28, 400, 512, 568] · kept: StepWords circles, “2 copy”, SW1, blank, “SW1” |
| b9 «recycler» to «certificate» | SW1 and its path [130, 130, 590, 240] · truck [610, 120, 830, 260] · slip serial no. [130, 290, 430, 346] · slip destroyed: certificate [130, 362, 470, 418] · kept: StepWords | SW1 and its path [190, 110, 350, 220] · truck [150, 232, 390, 390] · slip serial no. [28, 416, 512, 470] · slip destroyed: certificate [28, 486, 512, 540] · kept: StepWords circles, “2 copy” |
| b9 «five» on, b10 | “1 ticket”, “2 copy”, “3 erase”, “4 remove”, “5 recycle” (160, 250) 24, 5 at a step of (160, 0) · 7 DocIcons [240, 110, 720, 162] · OldSW [400, 310, 560, 376] · “OldSW” (480, 406) · LabStrip [40, 452, 920, 512] | 7 DocIcons [50, 100, 490, 152] · “1 ticket”, “2 copy”, “3 erase”, “4 remove”, “5 recycle” (190, 206) start 22, 5 at a step of (0, 56) · OldSW [190, 470, 350, 532] · “OldSW” (270, 560) · LabStrip [24, 592, 516, 642] |

b0 SAY: "Now a switch that's getting close to that date. SW1, Brightwater's original switch, reaches end of support this May. The inventory said so, so back in January the team ordered a new one. Now it's March, and it's here. So pull the plug on the old one, and put it in the recycling? That's the mistake."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «SW1» | SW1 | the icon and its name glow | = |
| «May» | this May | a tag "support ends: May" over it | = |
| «January» | in January | a calendar page "January", an empty dashed box "ordered" | = |
| «March» | now it's March | the page turns to "March"; the new switch fills the box | = |
| «plug» | pull the plug | an amber ghost hand on SW1's power cord | = |
| «recycling» | the recycling | an amber dashed path from SW1 to a recycling cart (drawn whole) | = |
| «mistake» | the mistake | neutral ✕ on the path (drawn whole) | = |

b1 SAY: "Retiring a device properly is called decommissioning. It's a process, because two places still hold information. The switch holds your secrets. And your records still believe that the switch exists."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «decommissioning» | decommissioning | calendar, new switch, cart and path leave; the word types above SW1 | SW1 moves to the top center |
| «two» | two places | two glows: SW1, and the empty right side | below it |
| «secrets» | your secrets | a padlock INSIDE SW1 | = |
| «records» | your records | RecordWall: seven small cards, each with an "SW1" line | = |
| «exists» | still believe it exists | the seven "SW1" lines glow (drawn whole) | = |

b2 SAY: "Step one: a change request, which is a ticket that says what will change, and when. We'll open one together in a moment. One Sunday this month, the new switch goes in, and SW1's work moves over. Step two: one last backup of its configuration, for your records."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one→one2» | step one | StepWords circle 1 glows; the wall folds into one pill "7 records still say SW1" | = |
| «ticket» | a ticket | a small Ticket "Replace SW1"; StepWords 1 "ticket" | = |
| «when» | and when | its line "when:" | = |
| «together» | one together | the ticket's edge glows | = |
| «Sunday» | one Sunday | "a Sunday in March" types in the line | = |
| «goes» | goes in | the new switch slides in beside SW1 | = |
| «moves» | the work moves over | three cables slide from SW1 to the new switch | = |
| «two» | step two | circle 2 glows | = |
| «backup» | one last backup | a ConfigCard copy slides out of SW1 to a server; StepWords 2 "copy" | = |

b3 SAY: "Step three is the one people skip: erase it. A device's configuration can hold passwords, keys, and the S N M P community, which works like a password for monitoring tools. On a router, V P N secrets too. And some Cisco passwords are only scrambled. Anyone can unscramble those in seconds."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | step three | circle 3 glows; ticket, new switch, server and pill leave; a stranger stands beside SW1 with a flashlight | = |
| «configuration» | its configuration | SW1's configuration opens as a large DocSheet; the flashlight's beam falls on it | = |
| «passwords» | passwords | line 1 "enable secret ▮▮▮▮" lights (drawn whole) | = |
| «keys» | keys | line 2 "key ▮▮▮▮" lights (drawn whole) | = |
| «community» | the SNMP community | line 3 "snmp-server community ▮▮▮▮" lights | one line |
| «tools» | monitoring tools | a small gauge on line 3 | = |
| «V#1→vpn3» | VPN secrets | line 4 "VPN secret ▮▮▮▮" with a router glyph | = |
| «scrambled» | only scrambled | line 5 "password 7 ▮▮▮▮", amber | = |
| «seconds» | in seconds | an open padlock and a stopwatch on line 5, "readable" (drawn whole) | = |

b4 SAY: "On a Cisco switch, there are two things to erase. The saved configuration, and a separate file called vlan dot dat, which holds the VLAN list. Miss the second one, and whoever gets the switch next can still read how your network was divided."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | two things | SW1 and the sheet leave; two dashed card places | side by side |
| «saved» | the saved configuration | card 1 "startup-config" fills with gray bars; they fall away, "erased" | = |
| «separate» | a separate file | card 2 draws, "vlan.dat" | = |
| «list» | the VLAN list | its lines "VLAN ▮▮ · ▮▮▮▮" × 3 (no numbers: SW1 never had headquarters' VLANs) | = |
| «Miss» | miss it | card 2 glows amber | = |
| «next» | the next owner | the stranger with a magnifier looks at card 2 | under it |
| «divided» | how it was divided | its three lines pulse (drawn whole) | = |

b5 SAY: "So erase both, restart it, and it comes up blank. A server's disk needs more thought, and there are three levels. Clear means you overwrite it. Purge goes deeper, so that even a specialist lab can't get the data back. And destroy means you shred it, or crush it. The more private the data, the further down that list you go."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «both» | both erased | card 2's lines fall away too; ✓ on both; StepWords 3 "erase" | = |
| «blank» | comes up blank | both tabs flip from "SW1" to "Switch" | = |
| «disk» | a server's disk | the cards leave; three disks in a row | = |
| «three» | three levels | 1, 2, 3 under them | = |
| «Clear» | clear | disk 1's surface fills with 0s, "clear" | = |
| «Purge» | purge | disk 2 goes blank through and through, "purge" | = |
| «lab» | a specialist lab | a microscope over disk 2 finds nothing | = |
| «destroy» | destroy | disk 3 breaks into strips, "destroy" | = |
| «private» | more private | an arrow under disks 1 → 3, "more private" | = |

b6 SAY: "Step four: everything that still knows it. Monitoring stops watching it, or it'll raise an alarm all night. The backup job skips it. And that last copy gets locked away, along with the older ones, because they still hold the old secrets."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | step four | the disks leave; SW1 (dark, blank) and RecordWall return; circle 4 glows | = |
| «Monitoring» | monitoring | card 1's "SW1" line is struck and falls | = |
| «alarm» | an alarm all night | a bell on card 1 goes still | = |
| «skips» | the backup job skips it | card 2's line falls | = |
| «copy» | that last copy | step 2's ConfigCard comes to the front, its gray bars lit | = |
| «locked» | locked away | a safe door closes on it, and on two older cards behind it | = |
| «secrets» | the old secrets | the safe's padlock glows (drawn whole) | = |

b7 SAY: "Firewall rules and DNS names that mention it go. The diagrams lose a box. You take back its licenses. And you cancel its certificates, its digital I D, so nobody can pretend to be that switch."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Firewall» | firewall rules and DNS | the safe leaves; card 3 "Firewall · DNS": its line falls | = |
| «diagrams» | the diagrams | card 4's small box disappears | = |
| «licenses» | licenses | card 5 "Licenses": a tag returns to a shelf | = |
| «certificates» | certificates | a seal on card 5 is struck, "canceled" | = |
| «pretend» | pretend to be it | a second "SW1" with the struck seal at the door, neutral ✕ | = |

b8 SAY: "Two records need more care. In IPAM, you release the address, so another device can use it. But in the inventory, don't delete the row. Mark it retired, with the date, because somebody may ask where that switch went."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Two» | two records | the five finished cards and the impostor leave; cards 6 and 7 grow | full width, stacked |
| «IPAM» | in IPAM | card 6 "IPAM": SW1's address row glows | = |
| «release» | release the address | its state flips to "free" | = |
| «another» | another device | a new device icon takes the freed address | = |
| «delete» | don't delete | card 7 "Inventory": an amber eraser, neutral ✕ | = |
| «retired» | mark it retired | the row reads "SW1 · retired" + a date bar; StepWords 4 "remove" | = |
| «ask» | somebody may ask | a "?" bubble meets the row, ✓ | = |

b9 SAY: "Step five: a certified recycler, with the serial number written down. For disks, you may also need a certificate of destruction. That's all five steps, and here they are in five words: ticket, copy, erase, remove, recycle."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «recycler» | a certified recycler | cards 6 and 7 leave; SW1 rides to a recycler's truck | = |
| «serial» | the serial number | slip 1 "serial no. ▮▮▮" stays behind | = |
| «certificate» | a certificate | slip 2 "destroyed: certificate" | = |
| «five#3→five9c» | five words | truck and slips leave; the five circles rise to the center | a stacked list |
| «ticket» | ticket | "1 ticket" | = |
| «copy» | copy | "2 copy" (drawn whole) | = |
| «erase» | erase | "3 erase" (drawn whole) | = |
| «remove» | remove | "4 remove" (drawn whole) | = |
| «recycle» | recycle | "5 recycle" (sfx chime) (drawn whole) | = |

b10 SAY: "In Lab forty, you'll do it on another old switch: OldSW, the original clinic's spare. You'll erase it, and work through every record that mentions it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «forty» | Lab 40 | LabStrip "Lab 40 · retire OldSW" | = |
| «OldSW» | OldSW | a dusty switch "OldSW" under the words | = |
| «erase» | erase it | word 3 glows; the switch goes blank | = |
| «record» | every record | seven small DocIcons in a row light one by one; the tracker's slot 1 fills (drawn whole) | = |

Motion: things leave: cables, lines, cards' rows, then the switch itself. StepWords keeps the count.
Phone: SW1 at the top, one large object under it, circles at the foot with only the current word.

### 7 · kinds — Three kinds of software (`software-layers`, new; DeviceLayers)
Set from frame 1: DeviceLayers: one switch drawn as a tall cut-away with two empty shelves (hardware at the bottom). Examples appear beside it (phone: under it).

**Boxes**

| state | desktop | phone |
|---|---|---|
| all beats | tracker [480, 28, 920, 60] · cut-away switch [80, 104, 420, 440] · example area (APs · drawer · image card · page) [480, 104, 900, 386] · tag firmware [470, 402, 596, 440] · tag operating system [608, 402, 804, 440] · tag patch [816, 402, 906, 440] | tracker dots [170, 30, 370, 62] · cut-away switch [90, 96, 450, 390] · tag firmware [28, 404, 150, 440] · tag operating system [162, 404, 374, 440] · tag patch [386, 404, 512, 440] · example area (APs · drawer · image card · page) [28, 454, 512, 642] |

b0 SAY: "Now the equipment you're keeping. It runs software, and software needs looking after too. The exam names three kinds of update. You can tell them apart by asking which part of the device each one touches."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «keeping» | you're keeping | the cut-away's outline glows; "CoreSW" on it | = |
| «software» | it runs software | the shelves light in turn | = |
| «three» | three kinds | three empty name tags in a row | = |
| «part» | which part | a pointer runs up the cut-away | = |

b1 SAY: "At the bottom is the hardware, and the low-level software stored inside it is called firmware. It might be the boot code that starts a switch, or the program inside an access point or a UPS. Say laptops drop when they walk between two access points. New firmware on the access points might fix that."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «hardware» | the hardware | the bottom block (chips) glows | = |
| «firmware» | firmware | a chip label "firmware"; tag 1 fills | = |
| «boot» | boot code | "boot code" by the chip | = |
| «access» | an access point | an AP in the example area, with the same chip | = |
| «UPS» | or a UPS | a UPS beside it, with the same chip | = |
| «drop» | laptops drop | the UPS leaves, a second AP; a laptop walks between them and its link breaks | = |
| «New» | new firmware | the chips in both APs refresh | = |
| «fix» | might fix it | the laptop walks again, its link holds (drawn whole) | = |

b2 SAY: "Above that runs the operating system. On a Cisco switch it's one file, the I O S image, and the switch loads it from flash, its built-in storage, when it starts. An upgrade swaps that file for a newer version, often with new features."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «operating» | the operating system | the APs leave; shelf 2 fills "operating system"; tag 2 fills | = |
| «file» | one file | a file card "IOS image" beside it | = |
| «flash» | from flash | the card sits in a drawer "flash" | = |
| «starts» | when it starts | an arrow lifts it onto shelf 2 | = |
| «upgrade» | an upgrade | a second card "newer version" in the drawer (drawn whole) | = |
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

b4 SAY: "Vendors use these words loosely, so don't argue about the label. What matters is the job: all of it has to be tracked, tested, and updated."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «loosely» | loosely | tags 1 and 2 drift together and swap | = |
| «label» | the label | a download page "firmware / OS image" | = |
| «job» | the job | the page leaves; the three tags line up again | = |
| «tracked» | tracked, tested, updated | three ticks, one per word (drawn whole) | = |

Motion: one part of one switch per beat. Phone: the cut-away on top, tags, one example under them.

### 8 · steps — Before you touch a switch (`update-path`, new; EightRail, DocSheet)
Set from frame 1: EightRail: eight empty round stones on a path (an update is a FILE traveling along stones; a change, two scenes later, is a TICKET collecting square stamps), a dashed gate after stone 4. Under it the stage.

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] · stone 1–8 from [94, 94, 126, 126], 8 at a step of (106, 0) · “track”, “assess”, “read”, “verify”, “test”, “plan”, “deploy”, “document” (110, 152), 8 at a step of (106, 0) · gate [476, 88, 486, 166] · “not on any switch yet” (269, 186) | tracker dots [170, 30, 370, 62] · stone 1–4 from [56, 84, 84, 112], 4 at a step of (130, 0) · stone 1–4 from [56, 180, 84, 208], 4 at a step of (130, 0) · “track”, “assess”, “read”, “verify” (70, 132), 4 at a step of (130, 0) · “test”, “plan”, “deploy”, “document” (70, 228), 4 at a step of (130, 0) · gate [28, 144, 512, 150] · “not on any switch yet” (270, 172) |
| b0–b1 | Vendor advisory (1 row) [60, 210, 470, 330] · inventory row [60, 350, 470, 410] · new image [560, 220, 650, 320] · “tonight?” (605, 352) · CoreSW [720, 240, 880, 310] · “CoreSW” (800, 340) | Vendor advisory (1 row) [28, 246, 512, 362] · inventory row [28, 378, 512, 430] · new image [100, 448, 190, 548] · “tonight?” (145, 580) · CoreSW [300, 470, 460, 540] · “CoreSW” (380, 570) |
| b2 | “high 7.0–8.9” (500, 232) end · “critical 9.0–10” (512, 232) start · scale [80, 248, 560, 288] · “0” (80, 316) · “10” (560, 316) · marker [454, 292, 474, 320] · “say 8.0” (464, 346) · card Do we use it? [690, 206, 910, 270] · CoreSW, one part ringed [740, 290, 900, 360] · “CoreSW” (820, 388) · “✓ in use” (820, 418) · “soon” (716, 334) end | “critical 9.0–10” (512, 276) end · “high 7.0–8.9” (405, 304) · scale [40, 314, 500, 334] · “0” (40, 360) · “10” (500, 360) · marker [398, 338, 418, 358] · “say 8.0” (408, 382) · card Do we use it? [28, 404, 262, 464] · “soon” (145, 500) · CoreSW, one part ringed [300, 404, 460, 472] · “CoreSW” (380, 500) · “✓ in use” (380, 530) |
| b3 | Release notes · 12.2(55) (3 rows) [240, 206, 660, 398] · dark switch + moon [700, 240, 880, 340] | Release notes · 12.2(55) (3 rows) [28, 246, 512, 440] · dark switch + moon [180, 460, 360, 570] |
| b4 | file card, large [380, 206, 580, 410] | file card, large [180, 250, 360, 440] |

b0 SAY: "So how do you update safely? Last class, an advisory arrived, a notice about one specific vulnerability, and the inventory showed that CoreSW was affected. The instinct is to download the fix, and install it tonight."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «advisory» | an advisory | a DocSheet "Vendor advisory" slides in | = |
| «vulnerability» | one vulnerability | its row "3560 · older than 12.2(55)" | = |
| «inventory» | the inventory | an inventory row slides in | = |
| «CoreSW» | CoreSW was affected | the row "CoreSW · 3560" glows amber | = |
| «download» | download the fix | a file drops toward a CoreSW icon | = |
| «tonight» | install it tonight | an amber "tonight?" under the file (drawn whole) | = |

b1 SAY: "Slow down. There are eight steps, and the first four happen before that file goes on any switch, even a spare. Don't learn the numbers. Learn the order. Step one, track. Somebody reads those advisories, for the models in your inventory. That's how you knew at all."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Slow» | slow down | the file stops in the air and leaves; "tonight?" stays small beside CoreSW | = |
| «eight» | eight steps | the eight stones light in a wave | = |
| «four» | the first four | the gate glows; "not on any switch yet" by stones 1–4 | = |
| «spare» | even a spare | the gate's bar swings shut | = |
| «order» | learn the order | the path between the stones draws as arrows | = |
| «track» | track | stone 1 fills "track" | = |
| «models» | the models you own | the advisory's row links to the inventory row | = |
| «knew» | how you knew | the link pulses (drawn whole) | = |

b2 SAY: "Step two, assess. How bad is it? Advisories often carry a severity score, C V S S, from zero to ten. Nine and above is critical. Seven to eight point nine is high. Then ask what no score can answer: do we use the broken part? Say ours scores an eight, and we do use it. So it's soon, but not tonight."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «assess» | assess | stone 2 fills "assess" | = |
| «score» | a severity score | the sheets leave; a 0–10 scale draws | = |
| «ten» | zero to ten | the numbers 0 and 10 | = |
| «critical» | nine and above | "critical 9.0–10" over the last part | = |
| «high» | seven to 8.9 | "high 7.0–8.9" under the part before it | = |
| «broken» | the broken part | a card "Do we use it?" and CoreSW with one part cracked and ringed | = |
| «eight#2→mark2» | scores an eight | a marker "say 8.0" drops on the scale | = |
| «do#2→do2b» | we do use it | ✓ "in use" beside CoreSW | = |
| «soon» | soon | the "tonight?" tag turns into "soon" (drawn whole) | = |

b3 SAY: "Step three, read the release notes, the vendor's document for each version. What does it fix? What does it need? What's still broken in it? If this version wants more memory than CoreSW has, you want to learn that from a page, and not at midnight, from a switch that won't start."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | step three | the scale and card leave; stone 3 fills "read" | = |
| «notes» | the release notes | a DocSheet "Release notes · 12.2(55)" | = |
| «fix» | what it fixes | row 1 "fixes" ✓ | = |
| «need» | what it needs | row 2 "needs: memory" | = |
| «still» | what's still broken | row 3 "known issues" | = |
| «memory» | more memory | row 2 glows amber | = |
| «page» | from a page | the page glows, a small sun on it | = |
| «midnight» | not at midnight | a dark switch with a moon, at 40% (what-if) | under the page |

b4 SAY: "Step four, verify the file, as soon as it's downloaded. That one's short to say, and it's the step I'd like you to understand, not just remember."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «verify» | verify the file | page and switch leave; stone 4 fills "verify" | = |
| «downloaded» | as soon as it's downloaded | the file card lands before the gate | = |
| «short» | short to say | the rail dims to 45% | = |
| «understand» | understand it | the file card grows (drawn whole) | = |

Motion: one stone per step, one picture under it. Phone: two rows of four with the gate between them.

### 9 · hash — Is it the right file? (`hash-check`, new; HashTool)
Set from frame 1: the file card at the center left ("new image"), the chip "step 4 · verify" start (40, 46) in place of the rail.

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | “step 4 · verify” (40, 54) start · tracker [480, 28, 920, 60] | “step 4 · verify” (40, 54) start |
| b0 «core» | file card [100, 170, 260, 350] · CoreSW [640, 226, 800, 296] · “CoreSW” (720, 326) | file card [190, 90, 350, 230] · CoreSW [190, 280, 350, 350] · “CoreSW” (270, 380) |
| b0 «Two» on | slot 1 damaged [340, 140, 600, 380] · slot 2 changed [630, 140, 890, 380] · kept: file card | slot 1 damaged [28, 250, 262, 450] · slot 2 changed [278, 250, 512, 450] · kept: file card |
| b1 | tool SHA-256 [370, 180, 540, 340] · “example” (750, 196) · “37cc 3ca7 b9ff …” (750, 250) 24 mono · “always 64 characters” (750, 310) · kept: file card | tool SHA-256 [170, 244, 370, 326] · “example” (270, 352) · “37cc 3ca7 b9ff …” (270, 384) 24 mono · “always 64 characters” (270, 430) · kept: file card |
| b2 | “0110 0100” (180, 384) mono · “example” (750, 176) · “37cc 3ca7 b9ff …” (750, 220) 24 mono · “ccbc ae80 c2c7 …” (750, 290) 24 mono · “≠” (892, 258) 24 · kept: file card, tool SHA- (all) | “0110 0100” (364, 168) start mono · “ccbc ae80 c2c7 …” (270, 432) 24 mono · “≠” (420, 410) 24 · kept: file card, tool SHA- (all), “example”, “37cc 3ca7 b9ff …” |
| b3 | torn file [80, 120, 220, 280] · changed file [240, 120, 380, 280] · vendor page + code [440, 110, 900, 230] · “yours: 37cc 3ca7 b9ff …” (670, 276) 20 mono · ✓ ✓ ✓ [560, 290, 780, 316] · “✓ same file” (670, 350) · mismatch row ccbc … ≠ [440, 376, 900, 440] · trash [80, 320, 190, 440] · fresh file [240, 320, 360, 440] | vendor page + code [28, 84, 512, 184] · “yours: 37cc 3ca7 b9ff …” (270, 222) 19 mono · ✓ ✓ ✓ [160, 234, 380, 258] · “✓ same file” (270, 290) · torn file [60, 308, 230, 428] · changed file [310, 308, 480, 428] · mismatch row ccbc … ≠ [28, 444, 512, 506] · trash [100, 520, 210, 642] · fresh file [320, 520, 440, 642] |
| b4 | “✓ same file” (670, 280) · “good software?” (670, 320) · genuine file, crack inside [150, 130, 330, 350] · kept: vendor page + code | “✓ same file” (270, 222) · “good software?” (270, 256) · genuine file, crack inside [180, 280, 360, 500] · kept: vendor page + code |

b0 SAY: "You've just downloaded a file that'll run your whole core switch. Two things could be wrong with it. It could've been damaged on the way. Or somebody could've changed it, on purpose."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «file» | the file | the file card glows | = |
| «core» | your core switch | a thin line from it to a CoreSW icon | = |
| «Two» | two things | the line and icon leave; two dashed slots | = |
| «damaged» | damaged | slot 1: the file with torn pixels | = |
| «changed» | changed it | slot 2: the file with a small hidden insect, amber (drawn whole) | = |
| «purpose» | on purpose | a plain person glyph in slot 2 (drawn whole) | = |

b1 SAY: "They'd look the same in your downloads folder. So you run a hash tool, such as SHA two fifty-six. A hash is a fingerprint of a file. Put in a file of any size, and out comes a short code, always the same length."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «same» | look the same | both slots become identical file icons, then leave | = |
| «tool» | a hash tool | the tool box draws, "SHA-256" | = |
| «fingerprint» | a fingerprint | a fingerprint glyph on the tool | = |
| «any» | any size | a small and a huge file slide in, one after the other | = |
| «code» | a short code | "37cc 3ca7 b9ff …" types out of the tool | three groups fit |
| «length» | the same length | a bracket "always 64 characters" (drawn whole) | = |

b2 SAY: "The same file always gives the same code. Now change one bit in it, from a one to a zero. You'd expect the code to change a little. But look what comes out. A completely different code, from the first character to the last."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «same» | the same code | the bracket leaves; the file goes through twice: the same code twice, "=" | = |
| «bit» | one bit | the second code clears; "0110 0101" on the file, the last digit ringed | = |
| «zero» | from a one to a zero | it flips: "0110 0100" | = |
| «expect» | you'd expect | the old code dims; "a little?" beside it | = |
| «comes→comes2» | what comes out | the new code types under the old: "ccbc ae80 c2c7 …" (1 s) | = |
| «completely» | completely different | every differing character is marked, 11 of the 12 shown | = |
| «different» | a different code | "≠" between the two | = |
| «last» | first to last | both codes pulse once (drawn whole) | = |

b3 SAY: "And that's the check. The vendor publishes the code of the real file on its website. You work out yours, and compare the two. If they match, you have the exact file the vendor published, neither damaged nor altered. If they don't, delete it, and download it again."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «vendor» | the vendor publishes | b2's codes and the tool leave; a web page card with "37cc 3ca7 b9ff …" | top |
| «website» | on its website | the card's address bar glows | = |
| «yours» | you work out yours | your code under it | = |
| «compare» | compare | the two line up, group by group | = |
| «match» | they match | ✓ under each group, "✓ same file" (sfx pop) | = |
| «damaged» | neither damaged | the torn file is ruled out, neutral ✕ | = |
| «altered» | nor altered | the changed file is ruled out | = |
| «delete» | delete it | the pair of files leaves; a row "ccbc …" with "≠": its file drops into the trash | = |
| «again» | download again | a fresh file arrives (drawn whole) | = |

b4 SAY: "Now, know what a match doesn't say. It doesn't say the software is good. The vendor's own bugs are in the vendor's own file. That's what the next step is for."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «match» | what a match doesn't say | the "✓ same file" tag glows | = |
| «good» | is good | a second tag "good software?" | under it |
| «bugs» | the vendor's bugs | the genuine file opens: one small crack inside | = |
| «next» | the next step | the chip turns to "step 5 · test" (drawn whole) | = |

Motion: the code typing twice and the marks on the differing characters. The two codes are REAL SHA-256 values of a one-line example text (p2-numbers.py), shortened to 12 characters and tagged "example".
Phone: three stacked bands; codes 24 units mono, 12 characters + "…".

### 10 · rollout — Test it, plan it, one device first (`update-rollout`, new; RailSlim, HqNight by day)
Set from frame 1: RailSlim: one line of eight small stones, 1–4 done, the gate open, and ONE name chip for the current step. The stage under it is empty; the building is NOT there until b3 (it has one real size and fills the frame).

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] | – |
| b0 | “5 · test” (40, 54) start · RailSlim [60, 66, 520, 86] · new image [160, 110, 250, 206] · bench switch [140, 220, 300, 296] · “spare” (220, 326) · stopwatch [340, 226, 390, 290] · “1 afternoon” (340, 326) start · 8 room windows [560, 120, 840, 280] · CoreSW [620, 300, 780, 366] · “CoreSW” (700, 396) | “5 · test” (40, 54) start · RailSlim [60, 72, 480, 90] · new image [50, 120, 140, 216] · bench switch [160, 130, 320, 204] · “spare” (240, 232) · stopwatch [380, 130, 430, 196] · “1 afternoon” (405, 232) · 8 room windows [130, 270, 410, 410] · CoreSW [190, 430, 350, 500] · “CoreSW” (270, 530) |
| b1 | “6 · plan” (40, 54) start · Ticket Upgrade CoreSW (3 rows) [60, 110, 480, 340] · ConfigCard [540, 140, 690, 260] · server [740, 150, 840, 260] · kept: RailSlim | “6 · plan” (40, 54) start · Ticket Upgrade CoreSW (3 rows) [28, 110, 512, 356] · ConfigCard [100, 384, 240, 490] · server [300, 390, 400, 490] · kept: RailSlim |
| b2 | flash drawer [520, 120, 900, 330] · old image [540, 170, 700, 260] · new image [720, 170, 880, 260] · start arrow [700, 334, 720, 366] · switch [630, 370, 790, 436] · kept: “6 · plan”, RailSlim, Ticket Upgrade CoreSW (3 rows) | flash drawer [28, 376, 512, 520] · old image [44, 412, 260, 506] · new image [280, 412, 496, 506] · start arrow [260, 524, 280, 548] · switch [190, 552, 350, 624] · kept: “6 · plan”, RailSlim, Ticket Upgrade CoreSW (3 rows) |
| b3 | “7 · deploy” (40, 54) start · building [60, 92, 840, 424] · “Lab 40” (450, 456) · kept: RailSlim | “7 · deploy” (40, 54) start · building [24, 100, 516, 492] · “Lab 40” (270, 526) · kept: RailSlim |
| b4 | “8 · document” (40, 54) start · “12.2(55) ✓” (70, 456) start · inventory row + star [300, 440, 900, 508] · kept: RailSlim, building | “8 · document” (40, 54) start · “12.2(55) ✓” (28, 520) start · inventory row + star [28, 540, 512, 606] · kept: RailSlim, building |
| b5 (pin) | stone 1–8 from [94, 94, 126, 126], 8 at a step of (106, 0) · “track”, “assess”, “read”, “verify”, “test”, “plan”, “deploy”, “document” (110, 152), 8 at a step of (106, 0) · exam card [200, 316, 760, 500] | tracker dots [170, 30, 370, 62] · stone 1–4 from [56, 84, 84, 112], 4 at a step of (130, 0) · stone 1–4 from [56, 180, 84, 208], 4 at a step of (130, 0) · “track”, “assess”, “read”, “verify” (70, 132), 4 at a step of (130, 0) · “test”, “plan”, “deploy”, “document” (70, 228), 4 at a step of (130, 0) · exam card [28, 290, 512, 650] |

b0 SAY: "Step five, test it on a spare switch first, the same model if you can. If something's wrong with it, it costs you an afternoon. On CoreSW, it would cost the whole building its network."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «test» | test it | stone 5 fills, chip "5 · test" | = |
| «spare» | a spare switch | a switch on a bench, "spare"; the file goes in | = |
| «wrong» | something's wrong | its light stutters (amber) | = |
| «afternoon» | an afternoon | a stopwatch glyph "1 afternoon" beside it | = |
| «CoreSW» | on CoreSW | a second switch "CoreSW" at the right with eight room windows above it | under it |
| «building» | the whole building | the eight windows pulse amber (what-if) (drawn whole) | = |

b1 SAY: "Step six, plan the change. That means a change request, a maintenance window, and a backup of the configuration. And a way back, called a rollback plan."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «plan» | plan the change | bench and CoreSW leave; stone 6 fills, chip "6 · plan" | = |
| «request» | a change request | a Ticket "Upgrade CoreSW" | = |
| «window» | a window | its row "window" + a calendar glyph | = |
| «backup» | a backup | its row "backup" + a ConfigCard sliding to a server | = |
| «way» | a way back | its row "way back" glows | = |
| «rollback» | a rollback plan | "= rollback plan" in it (drawn whole) | = |

b2 SAY: "On a switch, that way back is often easy, because flash usually has room for both images. Leave the old one there. If the new one misbehaves, you tell the switch to start from the old file, and reload."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «flash» | flash | card and server leave; the drawer "flash" from scene 7 opens | under the ticket |
| «both» | both images | "old image" and "new image" side by side in it | = |
| «Leave» | leave the old one | the old card gets a "keep" tag | = |
| «misbehaves» | misbehaves | the new card shakes, amber | = |
| «old#2→old2b» | the old file | the start arrow swings from new to old (drawn whole) | = |
| «reload» | and reload | the switch's lights go off and on, ✓ (drawn whole) | = |

b3 SAY: "Step seven, deploy: one device first, and then the rest. Today, CoreSW is the only one. But in Lab forty you'll plan an upgrade for both switches, and there the order matters. IDF2SW goes first, because one floor depends on it. CoreSW goes later, because everybody does. That way, a bad surprise hits one floor, and not the whole building."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «deploy» | deploy | ticket, drawer and switch leave; stone 7 fills, chip "7 · deploy"; the building draws, by day | = |
| «only» | the only one | CoreSW glows alone | = |
| «forty» | Lab 40 | chip "Lab 40" under the building | = |
| «both» | both switches | dashed "update" rings on both | = |
| «IDF2SW» | IDF2SW first | "1" on IDF2SW; floor 2 glows | = |
| «later» | CoreSW later | "2" on CoreSW; both floors glow | = |
| «surprise» | a bad surprise | floor 2 alone flickers amber | = |
| «whole» | not the whole building | floor 1 stays lit, ✓ (drawn whole) | = |

b4 SAY: "Step eight, verify and document. Check the version it's running now. Check that PCs still get addresses, and still reach the servers. Then put the new version in the inventory. Do that every time, and each model ends up on one approved version. Remember that idea of an approved version. It's coming back."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eight» | step eight | stone 8 fills, chip "8 · document"; the Lab 40 chip leaves | = |
| «version» | the version | a tag "12.2(55) ✓" by CoreSW | = |
| «addresses» | addresses | a room's PC gets ✓ | = |
| «servers» | reach the servers | a dot runs from the room to the server, ✓ | = |
| «inventory» | the inventory | under the building, a row "CoreSW · 12.2(55)" types | = |
| «approved» | one approved version | a star tag "approved" on the row | = |
| «Remember» | remember that | the star glows | = |
| «back» | coming back | the tracker's slot 2 fills (drawn whole) | = |

b5 (exam pin) SAY: "On the exam: read the release notes, check the hash, test on a spare, back up and open a change, then update one device before the rest."

- pin `{ type: 'exam', at: 'bottom' }`. On its first word (0.4 s, before the card is read): the building leaves; the eight stones come back with their names, all done, and "read", "verify", "test", "plan" and "deploy" are ringed as the card names them.

Motion: bench, then drawer, then the building: three pictures, never two at once. Phone: rail line and chip on top, one picture under it.

### 11 · ticket — Five stages before anyone types (`change-ticket`, new; Ticket `CR-1042`, StampColumn, StagePics)
Set from frame 1: an empty Ticket with a STAMP COLUMN on its left: eight empty SQUARE boxes; a filled one holds a tilted ink stamp. (Updates were round stones on a path; a change is paper that collects stamps. The two never look alike.) Stage names: Request · Assess · Plan · Approve · Schedule · Implement · Verify · Close.
Row budget (Ticket, one line each unless marked): b2 four rows (what, why, who, where) · b3 + risk · b4 the first four fold into one line "VLAN 70 · CoreSW, IDF2SW", then risk, steps, test, test 2, backout · b5 backout gets a second line · b7 + window. Never more than seven lines on the desktop (the form holds eight). **Phone, five lines:** b4 "request ✓ · risk ✓", steps, test 1, test 2, backout; b5 the steps fold too, backout gets its second line; b7 the tests fold, window is added. replaces b6: one folded line "plan ✓ · tests ✓", then saved, backups, first try.

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] · box 1–8 from [45, 103, 75, 133], 8 at a step of (0, 46) · Ticket CR-1042 [204, 100, 610, 480] · pane [630, 104, 906, 480] | tracker dots [170, 30, 370, 62] · box 1–8 from [37, 95, 67, 125], 8 at a step of (62, 0) · Ticket CR-1042 [28, 172, 512, 440] · pane [28, 454, 512, 644] |
| b0 «VLAN» | “Request”, “Assess”, “Plan”, “Approve”, “Schedule”, “Implement”, “Verify”, “Close” (88, 125) start, 8 at a step of (0, 46) · file update [660, 190, 740, 290] · chip VLAN [790, 210, 880, 260] · bracket changes [650, 310, 890, 350] | “Implement” (270, 152) · file update [120, 480, 200, 570] · chip VLAN [330, 500, 420, 550] · bracket changes [100, 582, 440, 622] |
| b0 «parts», «come» | broken cable [650, 180, 750, 240] · folded note, large [760, 220, 890, 350] · kept: “Request”, “Assess”, “Plan”, “Approve”, “Schedule”, “Implement”, “Verify”, “Close” | broken cable [60, 510, 190, 570] · folded note, large [280, 470, 430, 620] · kept: “Implement” |
| b0 three words | tag deliberate [660, 160, 880, 206] · tag reviewed [660, 230, 880, 276] · tag reversible [660, 300, 880, 346] · kept: “Request”, “Assess”, “Plan”, “Approve”, “Schedule”, “Implement”, “Verify”, “Close” | tag deliberate [150, 466, 390, 514] · tag reviewed [150, 524, 390, 572] · tag reversible [150, 582, 390, 630] · kept: “Implement” |
| b1 | clock, backward [660, 130, 740, 210] · note + pad [780, 130, 880, 220] · “exam: request” (768, 270) · “process tracking” (768, 300) · 8 small stones [650, 340, 886, 366] · “software” (768, 396) · kept: “Request”, “Assess”, “Plan”, “Approve”, “Schedule”, “Implement”, “Verify”, “Close” | clock, backward [50, 466, 120, 536] · note + pad [400, 466, 480, 540] · “exam: request” (260, 494) · “process tracking” (260, 522) · 8 small stones [130, 558, 410, 582] · “software” (270, 614) · kept: “Implement” |
| b2, b3, b4 tests (PaneNet) | CoreSW [652, 210, 708, 250] · “CoreSW” (680, 188) · IDF2SW [822, 210, 878, 250] · “IDF2SW” (850, 188) · trunk [710, 226, 820, 234] · chips [700, 262, 830, 290] · Floor2PC [822, 350, 878, 400] · “Floor2PC” (850, 424) · Printer2, dashed [652, 350, 708, 400] · “Printer2” (680, 424) · kept: “Request”, “Assess”, “Plan”, “Approve”, “Schedule”, “Implement”, “Verify”, “Close” | CoreSW [52, 530, 108, 570] · “CoreSW” (80, 596) · IDF2SW [272, 530, 328, 570] · “IDF2SW” (300, 596) · trunk [110, 546, 270, 554] · chips [120, 502, 260, 530] · Floor2PC or Printer2 [432, 526, 488, 574] · “Floor2PC” (460, 596) · kept: “Implement” |
| b4 «steps» | “1 back up both”, “2 VLAN 70 on CoreSW”, “3”, “4 IDF2SW + Fa0/10” (642, 190) start, 4 at a step of (0, 56) · small folded note [664, 276, 704, 316] · kept: “Request”, “Assess”, “Plan”, “Approve”, “Schedule”, “Implement”, “Verify”, “Close” | “1 back up both”, “2 VLAN 70 on CoreSW”, “3”, “4 IDF2SW + Fa0/10” (48, 490) start, 4 at a step of (0, 42) · small folded note [72, 550, 110, 586] · kept: “Implement” |
| b5 | “plan” (690, 180) · “change” (840, 180) · time line [650, 196, 886, 216] · calm face [664, 236, 716, 288] · ConfigCard 1 [650, 320, 760, 430] · ConfigCard 2 [776, 320, 886, 430] · kept: “Request”, “Assess”, “Plan”, “Approve”, “Schedule”, “Implement”, “Verify”, “Close” | “plan” (120, 486) · “change” (410, 486) · time line [60, 500, 480, 518] · calm face [90, 530, 140, 580] · ConfigCard 1 [200, 532, 330, 636] · ConfigCard 2 [350, 532, 480, 636] · kept: “Implement” |
| b6 «manager» to «slow» | manager + pen [650, 130, 720, 230] · hourglass ✕ [810, 140, 870, 220] · CAB table, 3 people [650, 260, 886, 400] · “CAB” (768, 432) · kept: “Request”, “Assess”, “Plan”, “Approve”, “Schedule”, “Implement”, “Verify”, “Close” | manager + pen [44, 470, 110, 570] · CAB table, 3 people [150, 466, 390, 594] · “CAB” (270, 622) · hourglass ✕ [420, 480, 480, 560] · kept: “Implement” |
| b6 «blind» on | author [650, 130, 710, 220] · author's cone [712, 130, 890, 230] · folded note [790, 270, 860, 340] · second person [650, 300, 710, 390] · second cone [712, 256, 890, 390] · kept: “Request”, “Assess”, “Plan”, “Approve”, “Schedule”, “Implement”, “Verify”, “Close” | author [44, 466, 100, 546] · author's cone [102, 466, 300, 540] · folded note [210, 560, 270, 620] · second person [430, 550, 490, 636] · second cone [190, 552, 428, 636] · kept: “Implement” |
| b7 | week strip [640, 200, 896, 280] · envelope [650, 340, 720, 390] · “floor 2” (830, 372) · kept: “Request”, “Assess”, “Plan”, “Approve”, “Schedule”, “Implement”, “Verify”, “Close” | week strip [44, 470, 496, 550] · envelope [80, 572, 150, 620] · “floor 2” (400, 606) · kept: “Implement” |
| b8 (names leave) | note Tuesday (at box 6) [88, 326, 190, 370] · keyboard [650, 230, 886, 330] | note Tuesday (under box 6) [300, 132, 450, 166] · keyboard [140, 490, 400, 600] |

b0 SAY: "Step six said, open a change request, and that's the heart of today's class. An update is one kind of change. So is a new VLAN. Many outages don't come from broken parts. They come from changes. Change management makes each change deliberate, reviewed, and reversible, and leaves a record of it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «request» | a change request | the empty ticket glows | = |
| «update» | an update | pane: a file glyph "update" | = |
| «VLAN» | a new VLAN | pane: a chip "VLAN" beside it; both under one bracket "changes" | = |
| «parts» | broken parts | the two leave; a broken cable, small | = |
| «come#2→come0b» | from changes | the folded sticky note of the open lands beside it, larger | = |
| «deliberate» | deliberate | both leave; word tag 1 | three tags stacked |
| «reviewed» | reviewed | word tag 2 | = |
| «reversible» | reversible | word tag 3 | = |
| «record» | a record | the ticket's edge glows (drawn whole) | = |

b1 SAY: "Let's rewind, to before that Tuesday, as if nobody had typed anything yet. This time, the printer gets a ticket: change request ten forty-two. The objective calls that request process tracking. The eight steps were only for software. These eight stages are for any change, and I'll stamp them one at a time."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «rewind» | rewind | the tags leave; a clock in the pane runs backward | = |
| «typed» | nobody had typed | the folded note under it slides back into its pad | = |
| «ticket» | a ticket | the ticket's header draws; title "Printer VLAN, floor 2" | = |
| «ten» | CR-1042 | "CR-1042" types as its number | = |
| «tracking» | request process tracking | pane: "exam: request process tracking" | two lines |
| «steps» | only for software | pane: the eight round stones, tiny, "software" | = |
| «stages» | for any change | the stones leave; the eight square boxes pop in a wave | = |
| «stamp» | stamp them | a stamp tool hovers over box 1 (drawn whole) | = |

b2 SAY: "Stage one, the request. What, why, who's asking, and where. What: add VLAN seventy for printers, and carry it upstairs. Why: printers get a network of their own. Who: the practice manager. Where: two switches, CoreSW and IDF2SW."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «request» | the request | box 1 stamped (sfx pop) | name at y 152 |
| «What» | what, why, who, where | four row labels | = |
| «seventy» | add VLAN 70 | row "what: add VLAN 70, printers" | = |
| «upstairs» | carry it upstairs | pane: PaneNet's two switches and the trunk, chip "70" waiting at CoreSW | = |
| «own» | their own network | row "why: a network of their own" | = |
| «manager» | the practice manager | row "who: practice manager" | = |
| «two» | two switches | row "where: CoreSW, IDF2SW"; both icons glow | = |

b3 SAY: "Stage two, assess the risk and the impact. What could break, for whom, and for how long? Look at the drawing. The backbone trunk is the second floor's only way out. One mistake on it, and the whole floor is cut off until somebody undoes it. So write that on the ticket."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «assess» | assess | box 2 stamped; chip "70" leaves | = |
| «break» | what could break | the pane's trunk glows | = |
| «drawing» | look at the drawing | chips 10 · 20 · 50 settle on the trunk | = |
| «only» | the only way out | a dot runs from Floor2PC over the trunk | = |
| «mistake» | one mistake | the trunk gets an amber gap (what-if) | = |
| «undoes» | until undone | Floor2PC dims, amber | = |
| «write» | write that | row "risk: floor 2's only way out" types | = |
| «ticket» | on the ticket | the row glows (drawn whole) | = |

b4 SAY: "Stage three, the plan, and it has three parts. The exact steps, in order. A test, and ours asks two things. Did we break anything? Floor2PC pings its gateway. Does the new part work? Printer2 gets an address. And a backout plan: how you undo it if it goes wrong."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «plan» | the plan | box 3 stamped; the gap closes; rows 1–4 fold to one | = |
| «three#2→three4b» | three parts | three row labels: steps · test · backout | = |
| «steps» | the exact steps | the pane shows the step list: "1 back up both" · "2 VLAN 70 on CoreSW" · "3" + a small folded note · "4 IDF2SW + Fa0/10" | = |
| «break» | did we break anything | the pane returns to PaneNet | = |
| «pings» | Floor2PC pings | row "test 1: Floor2PC pings 10.61.10.1"; the pane's PC pings, ✓ | = |
| «Printer2» | Printer2 | row "test 2: Printer2 gets 10.61.70.x"; a dashed printer in the pane | = |
| «backout» | a backout plan | row "backout:" glows | = |
| «undo» | undo it | a back arrow on it | = |

b5 SAY: "Backout plan, rollback plan: two names for the same thing. You write it before the change, while you're calm and everything still works. Ours says: put the trunk's list back to ten, twenty, and fifty. If that isn't enough, restore the backups you made just before the change."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «rollback» | two names | "= rollback" beside "backout" | = |
| «before» | before the change | pane: a short time line, "plan" left of "change" | = |
| «calm» | while you're calm | a calm face at the left of the line | = |
| «list» | the trunk's list | "list back to 10, 20, 50" types | = |
| «enough» | if that isn't enough | a second line starts | = |
| «restore» | restore the backups | "or restore the backups" types; two ConfigCards in the pane, under the line | = |

b6 SAY: "Stage four, approval. A manager signs it, or the change advisory board, the CAB: a group that reviews and approves changes before they happen. I know it can feel like it's only there to slow you down. But nobody can see their own blind spot. A second person often can."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «approval» | approval | box 4 waits, dashed; the pane clears | = |
| «manager» | a manager | one person glyph with a pen | = |
| «board» | the CAB | three person glyphs round a table, "CAB" | = |
| «before» | before they happen | a small ticket lies on their table | = |
| «slow» | slow you down | a small hourglass, neutral ✕ | = |
| «blind» | a blind spot | the board leaves; the author's view cone, and the folded note lying outside it | = |
| «second» | a second person | a second person's cone covers the note (drawn whole) | = |
| «can#3→can6c» | often can | box 4 stamped "Approve" (drawn whole) | = |

b7 SAY: "Stage five, schedule it, and tell people. You pick a maintenance window, a time agreed in advance, when the change disturbs the fewest people. For the clinic, that's Sunday. And you warn the second floor before it happens."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «schedule» | schedule | box 5 waits; the cones leave | = |
| «window» | a maintenance window | a week strip in the pane, a frame looking for a place | = |
| «fewest» | the fewest people | people counts on each day; Sunday's is empty | = |
| «Sunday» | Sunday | the frame lands on Sunday; row "window: Sunday" | = |
| «warn» | you warn them | an envelope flies to "floor 2"; box 5 stamped | = |
| «before» | before it happens | the envelope lands before the frame (drawn whole) | = |

b8 SAY: "Count the stamps. That's five stages, and nobody has typed a thing yet. In our first Tuesday, somebody started at stage six."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «stamps» | the stamps | the five stamps pulse one by one | = |
| «five» | five stages | "5" bracket along boxes 1–5 | under them |
| «typed» | nobody has typed | the week strip leaves; a closed keyboard in the pane | = |
| «Tuesday» | that Tuesday | an amber note card "Tuesday" at the top of the column | = |
| «six» | at stage six | it drops past five boxes and lands on box 6 (drawn whole) | = |

Motion: one stamp per stage; the ticket fills row by row; the pane shows the thing the row talks about. Phone: eight square boxes in one row, the current name under them, the ticket, then the pane.

### 12 · window — The same line, on a Sunday (`change-window`, new; SmallNet, OneLineCard, Ticket `slim`)
Set from frame 1: SmallNet in its layer 2 dress (CoreSW, IDF2SW, Floor2PC; the trunk with chips 10 · 20 · 50), the ticket as its `slim` header, the clock chip "Sunday 9:00". Everything else of SmallNet is hidden (R1).

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] · Ticket slim [40, 66, 920, 100] · chips / gray cover [440, 258, 570, 288] · trunk [360, 204, 650, 216] · CoreSW [302, 188, 358, 232] · “CoreSW” (330, 168) · IDF2SW [652, 188, 708, 232] · “IDF2SW” (680, 168) · Floor2PC [652, 346, 708, 394] · “Floor2PC” (680, 414) | Ticket slim [28, 66, 512, 98] · chips / gray cover [206, 238, 354, 268] · trunk [180, 184, 380, 196] · CoreSW [122, 170, 178, 210] · “CoreSW” (150, 148) · IDF2SW [382, 170, 438, 210] · “IDF2SW” (410, 148) · Floor2PC [302, 366, 358, 412] · “Floor2PC” (330, 434) |
| b0 | “Sunday 9:00” (40, 54) start · MonitorServer [300, 330, 360, 396] · “MonitorServer” (372, 360) start · “before CR-1042” (372, 390) start · chip 70 [234, 196, 290, 224] · “closed” (760, 376) start | “Sunday 9:00” (40, 54) start · MonitorServer [42, 350, 98, 412] · “MonitorServer” (28, 438) start · “before CR-1042” (28, 464) start · chip 70 [60, 176, 116, 204] · “closed” (376, 396) start |
| b1 | “step 3” (60, 434) start · command card [60, 444, 560, 516] · unfolded note [590, 444, 910, 512] · kept: “Sunday 9:00”, MonitorServer, “MonitorServer”, “before CR-1042”, chip (all) | unfolded note (tag “step 3” on it) [28, 466, 512, 534] · command card [28, 548, 512, 626] · kept: “Sunday 9:00”, MonitorServer, “MonitorServer”, chip (all) |
| b2 | “no error” (590, 484) start · kept: “Sunday 9:00”, MonitorServer, “MonitorServer”, “before CR-1042”, chip (all), command card | “no error” (28, 510) start · kept: “Sunday 9:00”, MonitorServer, “MonitorServer”, chip (all), command card |
| b3 | “Sunday 9:41” (40, 54) start · ✕ on the trunk [490, 195, 520, 225] · “Request timed out.” (590, 472) start · “Request timed out.” (590, 504) start · kept: command card | “Sunday 9:41” (40, 54) start · ✕ on the trunk [265, 175, 295, 205] · “Request timed out.” (28, 492) start · “Request timed out.” (28, 522) start · kept: command card |
| b4 | “Sunday 9:43” (40, 54) start · “?” [545, 150, 585, 196] · card A [60, 446, 330, 510] · card B [350, 446, 620, 510] · card C [640, 446, 900, 510] · kept: ✕ on the trunk | “Sunday 9:43” (40, 54) start · “?” [262, 124, 298, 168] · card A [28, 464, 512, 514] · card B [28, 524, 512, 574] · card C [28, 584, 512, 634] · kept: ✕ on the trunk |
| b5 «backout» on | shelf later + “?” [60, 320, 200, 390] · backout row [590, 444, 910, 512] · kept: “Sunday 9:43”, ✕ on the trunk, command card | shelf later + “?” [40, 296, 180, 360] · backout row [28, 474, 512, 534] · kept: “Sunday 9:43”, ✕ on the trunk, command card |
| b6 «half» | stopwatch [590, 450, 640, 508] · “up to 30 s” (654, 486) start · kept: “Sunday 9:43”, shelf later + “?”, command card | stopwatch [28, 474, 76, 530] · “up to 30 s” (90, 508) start · kept: “Sunday 9:43”, shelf later + “?”, command card |
| b6 «answers» on | “Sunday 9:44” (40, 54) start · “✓ Reply from 10.61.10.1” (590, 472) start · “1 service” (590, 504) start · “2 reasons” (730, 504) start · kept: shelf later + “?”, command card | “Sunday 9:44” (40, 54) start · “✓ Reply from 10.61.10.1” (28, 492) start · “1 service” (28, 522) start · “2 reasons” (160, 522) start · kept: shelf later + “?”, command card |

b0 SAY: "It's Sunday, nine in the morning, and the clinic is closed. Stage six: implement it, exactly as planned. First the backups. Both switches copy their configurations to MonitorServer. Then VLAN seventy goes on CoreSW. So far, so good."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Sunday» | Sunday, nine | the clock chip pulses | = |
| «closed» | closed | a "closed" sign by Floor2PC, for 2 s | = |
| «implement» | implement | box 6 lights (not stamped yet) | = |
| «backups» | the backups | a small ConfigCard leaves each switch | = |
| «MonitorServer» | to MonitorServer | they land in the server under CoreSW, "before CR-1042" | = |
| «seventy» | VLAN 70 on CoreSW | a chip "70" appears beside CoreSW | = |
| «good» | so far, so good | ✓ on the server and on the chip (drawn whole) | = |

b1 SAY: "Now the backbone. And here's the weak spot in the plan. The third step was never typed out as a command. It's a sticky note, and it says: allow VLAN seventy on the backbone. So the technician types what that sounds like."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «backbone» | the backbone | the trunk glows | = |
| «weak» | the weak spot | a small tag "step 3" in the lower lane, amber | = |
| «third» | the third step | the "3" on the tag pulses | = |
| «command» | never typed as a command | an empty command card, dashed | = |
| «sticky» | a sticky note | the folded note of the open lands beside the card | the band above it |
| «seventy» | allow VLAN 70 … | the note unfolds: "allow VLAN 70 on the backbone" | two lines |
| «types» | the technician types | the card turns solid, prompt "CoreSW(config-if)#", a cursor | = |
| «sounds» | what it sounds like | gray bars type in the card: the line is still covered (drawn whole) | = |

b2 SAY: "This is the line I've been covering. Switchport trunk allowed vlan seventy. There's no error, because it's a perfectly good command. It just isn't the one you meant."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «covering» | the covered line | the note folds away; the bars glow | = |
| «Switchport» | the command | the bars become `switchport trunk allowed vlan 70`, typed left to right with the words | one line at 19 |
| «error» | no error | "no error" beside the card | above it |
| «good» | a good command | a gray ✓ in the card | = |
| «meant» | not the one you meant | the card's edge turns amber (drawn whole) | = |

b3 SAY: "Stage seven, verify. You run the first test on the ticket: Floor2PC pings its gateway. Request timed out. Request timed out. The floor is cut off, just as it was in our Tuesday story. But look at the clock. One minute has passed, and you know what changed, because you just changed it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «verify» | verify | box 7 lights; "no error", MonitorServer and the chip "70" leave; the clock reads "Sunday 9:41" | = |
| «pings» | Floor2PC pings | a ping leaves Floor2PC | = |
| «timed» | timed out | it stops at the door; "Request timed out." types | = |
| «timed#2→timed3b» | timed out again | a second line | = |
| «cut» | the floor is cut off | Floor2PC and IDF2SW's side go dark, red ✕ at the door; the three chips go under a gray cover (sfx buzz) | = |
| «Tuesday» | like that Tuesday | the ✕ and the dark side pulse once together | = |
| «clock» | the clock | the clock chip glows | = |
| «minute» | one minute | it turns to "Sunday 9:42" | = |
| «changed» | what changed | the command card's edge and the ✕ pulse together | = |

b4 (predict) SAY: "So what's your next move? The floor is down, and you're curious. Do you work out why the trunk failed, try a better command, or put back what was there before?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «next» | your next move | the command card and the ping lines leave; the clock runs to "Sunday 9:43" | = |
| «curious» | curious | a "?" by the door | = |
| «work» | work out why | card A "find out why" | three cards stacked |
| «better» | a better command | card B "try another command" | = |
| «back» | put it back | card C "put it back" (drawn whole) | = |

b5 SAY: "Put it back. While the floor is down, understanding can wait, and a better command is only a second guess. The backout plan tells you what to type, so you don't have to think: the old list, ten, twenty, fifty."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Put→put5» | put it back | card C ✓; A and B dim | = |
| «wait» | can wait | the "?" moves to a small shelf "later"; card A leaves | = |
| «guess» | a second guess | card B leaves, neutral ✕ | = |
| «backout» | the backout plan | card C becomes the ticket's row "backout: list back to 10, 20, 50" | two lines |
| «think» | don't have to think | the row slides beside the command card, which returns empty | above it |
| «old» | the old list | `… allowed vlan 10,20,50` types | one line at 19 |
| «fifty» | ten, twenty, fifty | the gray cover lifts: the three chips are back, the ✕ leaves (drawn whole) | = |

b6 SAY: "Now ping again. The first tries can still time out, for up to about half a minute, while spanning tree settles. Then it answers. If you chose to put it back, that's the right order: service first, reasons second."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «ping→ping6» | ping again | the backout row leaves; a ping leaves Floor2PC and waits at the door | = |
| «first» | the first tries | it fades out, neutral; a second one starts | = |
| «half» | half a minute | "up to 30 s" with a stopwatch | = |
| «settles» | spanning tree settles | the trunk's end lights turn steady | = |
| «answers» | it answers | Floor2PC and IDF2SW light up, "Reply from 10.61.10.1" ✓; the clock "Sunday 9:44" (sfx chime) | = |
| «service» | service first | "1 service" in the lane (drawn whole) | = |
| «reasons» | reasons second | "2 reasons", and the "?" on its shelf glows (drawn whole) | = |

Motion: the chips, the ping and the floor's light. Red only from b3 «cut» to b5 «fifty». Phone: the net on top; two bands under it, never three.

### 13 · replaces — What the line really did (`list-replaced`, new; ListPic, SmallNet, Ticket `slim`)
Set from frame 1: window's last picture: the lit net, chips 10 · 20 · 50 on the trunk, the "?" on its shelf, the slim ticket. The clock chip is gone. The port labels Gi0/1 and Gi0/2 are off whenever chips stand at the door.

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] | tracker dots [170, 30, 370, 62] |
| b0 | Ticket slim [40, 66, 920, 100] · trunk [360, 204, 650, 216] · CoreSW [302, 188, 358, 232] · “CoreSW” (330, 168) · IDF2SW [652, 188, 708, 232] · “IDF2SW” (680, 168) · Floor2PC [652, 346, 708, 394] · “Floor2PC” (680, 414) · door [496, 180, 514, 240] · string [500, 240, 510, 258] · clipboard (header + 4 lines) [400, 258, 612, 426] · chips past the door [522, 196, 648, 224] · command card [60, 444, 560, 516] | Ticket slim [28, 66, 512, 98] · trunk [180, 184, 380, 196] · CoreSW [122, 170, 178, 210] · “CoreSW” (150, 148) · IDF2SW [382, 170, 438, 210] · “IDF2SW” (410, 148) · Floor2PC [302, 366, 358, 412] · “Floor2PC” (330, 434) · door [272, 162, 288, 216] · string [236, 214, 284, 242] · clipboard (header + 4 lines) [40, 242, 274, 428] · chips past the door, 2 × 2 [296, 144, 362, 204] · command card [28, 548, 512, 626] |
| b1, b2 | chips queue at the door [368, 196, 492, 224] · trash [236, 336, 330, 430] · “adds 70? ✕  /  what if” (590, 484) start · “replay” (730, 376) start · kept: Ticket slim, trunk, CoreSW, “CoreSW”, IDF2SW, “IDF2SW”, Floor2PC, “Floor2PC”, door, string, clipboard (header + 4 lines), command card | chips queue at the door, upward [216, 106, 250, 204] · trash [60, 446, 150, 532] · “adds 70? ✕  /  what if” (176, 500) start · “replay” (330, 466) · kept: Ticket slim, trunk, CoreSW, “CoreSW”, IDF2SW, “IDF2SW”, Floor2PC, “Floor2PC”, door, string, clipboard (header + 4 lines), command card |
| b3 | 4 chips past the door [522, 196, 648, 224] · “chapter 2.2” (590, 484) start · kept: Ticket slim, trunk, CoreSW, “CoreSW”, IDF2SW, “IDF2SW”, Floor2PC, “Floor2PC”, door, string, clipboard (header + 4 lines), command card | 4 chips past the door, 2 × 2 [296, 144, 362, 204] · “chapter 2.2” (28, 500) start · kept: Ticket slim, trunk, CoreSW, “CoreSW”, IDF2SW, “IDF2SW”, Floor2PC, “Floor2PC”, door, string, clipboard (header + 4 lines), command card |
| b4 | Printer2 [812, 346, 868, 394] · “Printer2” (840, 414) · pill Fa0/10 [736, 270, 808, 298] · “10.61.70.21” (840, 444) · test 1 [60, 456, 400, 508] · test 2 [430, 456, 770, 508] · kept: Ticket slim, trunk, CoreSW, “CoreSW”, IDF2SW, “IDF2SW”, Floor2PC, “Floor2PC”, door, string, clipboard (header + 4 lines), 4 chips past the door | Printer2 [432, 366, 488, 412] · “Printer2” (460, 434) · pill Fa0/10 [420, 280, 492, 306] · “10.61.70.21” (456, 464) · test 1 [28, 490, 262, 540] · test 2 [278, 490, 512, 540] · kept: Ticket slim, trunk, CoreSW, “CoreSW”, IDF2SW, “IDF2SW”, Floor2PC, “Floor2PC”, door, string, clipboard (header + 4 lines), 4 chips past the door, 2 × (all) |
| b5 «sticky» | reviewer [120, 170, 200, 330] · folded note + “?” [260, 180, 380, 310] · kept: Ticket slim | folded note + “?” [200, 150, 340, 290] · reviewer [210, 480, 330, 630] · kept: Ticket slim |
| b5 «exact» on | view cone [202, 180, 398, 320] · plan sheet, exact steps [400, 130, 906, 330] · kept: Ticket slim, reviewer | plan sheet, exact steps [28, 130, 512, 330] · view cone [190, 334, 350, 476] · kept: Ticket slim, reviewer |
| b6 | box 1–8 from [45, 103, 75, 133], 8 at a step of (0, 46) · “Request”, “Assess”, “Plan”, “Approve”, “Schedule”, “Implement”, “Verify”, “Close” (88, 125) start, 8 at a step of (0, 46) · Ticket CR-1042 [204, 100, 610, 480] · DocIcon logical [650, 130, 700, 196] · “+ 70” (716, 170) start · DocIcon ipam [650, 226, 700, 292] · “10.61.70.0/24” (716, 266) start · next person [710, 330, 790, 450] | box 1–8 from [37, 95, 67, 125], 8 at a step of (62, 0) · “Implement” (270, 152) · Ticket CR-1042 [28, 172, 512, 440] · DocIcon logical [40, 460, 90, 526] · “+ 70” (100, 500) start · DocIcon ipam [200, 460, 250, 526] · “10.61.70.0/24” (262, 500) start · next person [420, 456, 490, 560] |
| b7 | “before” (274, 176) · bracket before [60, 186, 490, 204] · “after” (778, 176) · bracket after [640, 186, 906, 204] · stamp 1–5 from [73, 232, 107, 266], 5 at a step of (92, 0) · stamp 6 [663, 232, 697, 266] · stamp 7 [763, 232, 797, 266] · stamp 8 [859, 232, 893, 266] · “Request”, “Assess”, “Plan”, “Approve”, “Schedule” (90, 300), 5 at a step of (92, 0) · “Implement” (680, 300) · “Verify” (780, 300) · “Close” (876, 300) · keyboard [522, 216, 618, 284] | “before” (110, 126) · “after” (430, 198) · keyboard [210, 300, 330, 370] · stamp 1–5 from [40, 146, 74, 180], 5 at a step of (0, 72) · “Request”, “Assess”, “Plan”, “Approve”, “Schedule” (88, 170) start, 5 at a step of (0, 72) · stamp 1–3 from [360, 218, 394, 252], 3 at a step of (0, 72) · “Implement”, “Verify”, “Close” (406, 242) start, 3 at a step of (0, 72) |

b0 SAY: "Now you're allowed to be curious. So what did that line do? Think of the allowed list as a guest list at a door. Ten, twenty, and fifty are on it. Then you hand the guard a new list, with only seventy on it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «curious» | curious | the "?" comes off the shelf and pops; the shelf leaves | = |
| «line» | that line | the amber command shows in the command card | = |
| «guest» | a guest list | a door in the middle of the trunk; ListPic's clipboard hangs from it on a string | = |
| «twenty» | 10, 20, 50 | three names: VLAN 10, VLAN 20, VLAN 50 | = |
| «hand» | you hand over | a second sheet slides over the first | = |
| «seventy» | only seventy | "VLAN 70" alone on it (drawn whole) | = |

b1 SAY: "The guard doesn't add seventy to the old list. The old list goes in the trash. That's the whole trap: the command replaces the list. It doesn't add to it. So ten, twenty, and fifty are turned away at the door, and the second floor goes dark."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «add» | doesn't add | under the command: "adds 70?" with a neutral ✕ | = |
| «trash» | in the trash | the old sheet falls into the trash | = |
| «replaces» | it replaces | "replaces" on the clipboard's header, large | = |
| «ten» | ten, twenty, fifty | the three chips stop at the door one by one and queue | = |
| «away» | turned away | they turn gray | = |
| «dark» | goes dark | the far side dims (amber, tag "replay") (drawn whole) | = |

b2 SAY: "So what if you'd typed it again, this time with the word add? Nothing would come back. Seventy is already on the new list. It's ten, twenty, and fifty that are gone. That's why you put the old list back first."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «again» | typed it again | the command card clears | = |
| «add» | with add | `… allowed vlan add 70` types, tag "what if" | = |
| «Nothing» | nothing comes back | the far side stays dim; the card's edge gray | = |
| «already» | already on it | "VLAN 70" glows on the sheet | = |
| «gone» | they're gone | three empty dashed lines under it | = |
| «old» | the old list back | the old sheet rises from the trash and covers the new one: 10, 20, 50 (drawn whole) | = |
| «first» | first | the chips pass the door, the far side lights, tags leave (drawn whole) | = |

b3 SAY: "Now the old list is on the door again, and you want one more name on it. You met the command in chapter two point two: switchport trunk allowed vlan add seventy. One extra word, and all four are on the list."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «old» | the old list | the sheet glows | = |
| «name» | one more name | an empty fourth line under the three | = |
| «two» | chapter 2.2 | a "chapter 2.2" tag beside the card | under it |
| «switchport» | the command | `switchport trunk allowed vlan add 70` types with the words | one line at 19 |
| «add→add3» | add | the word "add" is ringed | = |
| «extra» | one extra word | the ring pulses | = |
| «four» | all four | "VLAN 70" writes itself on line 4; chip "70" joins the others past the door (drawn whole) | = |

b4 SAY: "The other end needs it too. IDF2SW gets VLAN seventy, its own end of the trunk, and the printer's port. Then both tests. Floor2PC answers. And Printer2 gets its address: ten dot sixty-one dot seventy dot twenty-one. Stages six and seven get their stamps."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «other» | the other end | IDF2SW glows; the command card leaves | = |
| «own» | its end of the trunk | the trunk's far end gets ✓ | = |
| «port» | the printer's port | Printer2 draws under IDF2SW with a cable, "Fa0/10" | = |
| «tests» | both tests | two empty check boxes in the lane, "test 1", "test 2" | = |
| «answers» | Floor2PC answers | a ping and a reply; test 1 ✓ | = |
| «address» | its address | "10.61.70.21" types under Printer2; test 2 ✓ | = |
| «stamps» | the stamps | boxes 6 and 7 stamped (sfx pop) (drawn whole) | = |

b5 SAY: "Could someone have stopped it earlier? Yes, at stage four. Nobody can check a sticky note. But put the exact command in the plan, and a reviewer can read it, and say: you forgot the word add. That's why the plan says exact."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «earlier» | earlier | net, clipboard and tests leave; the boxes glow from 7 back to 4 | = |
| «four» | stage four | box 4 ringed; a reviewer at the left | = |
| «sticky» | a sticky note | the folded note in front of the reviewer, "?" | = |
| «exact» | the exact command | the note leaves; a plan sheet with `… allowed vlan 70` | = |
| «read» | read it | the reviewer's view cone falls on the line | = |
| «forgot» | you forgot | an amber caret where "add" belongs; `add` writes itself in | = |
| «exact#2→exact5b» | says exact | "exact steps" glows as the sheet's title (drawn whole) | = |

b6 SAY: "Stage eight, document and close. Save both switches, and take new backups. Update the diagrams, and the address plan. And write down the failed first try too, because the next person may be holding that same sticky note."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «document» | document | sheet and reviewer leave; box 8 lights; the full ticket opens | = |
| «Save→save6» | save both | row "saved: CoreSW, IDF2SW" + a disk glyph | = |
| «backups» | new backups | row "backups: after CR-1042" | = |
| «diagrams» | the diagrams | beside it a DocIcon `logical` gains a "70" | under it |
| «address» | the address plan | a DocIcon `ipam` gains "10.61.70.0/24" | = |
| «failed» | the failed try | row "first try: replaced the list" types | = |
| «next» | the next person | a person glyph reads the ticket | = |
| «same» | the same note | box 8 stamped, "CLOSED" (sfx chime) (drawn whole) | = |

b7 SAY: "And that's the list worth learning, so split it at the keyboard. Five before anybody types: request, assess, plan, approve, schedule. Three after: implement, verify, and close. If the exam asks you for the order, that's it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «split» | split it | icons and person leave, the ticket shrinks away; eight stamped squares in one row, a keyboard between 5 and 6 | two columns, the keyboard between them |
| «Five» | five before | a bracket "before" over the first five | = |
| «request» | request | name 1 | = |
| «assess» | assess | name 2 (drawn whole) | = |
| «plan» | plan | name 3 (drawn whole) | = |
| «approve» | approve | name 4 (drawn whole) | = |
| «schedule» | schedule | name 5 (drawn whole) | = |
| «Three» | three after | a bracket "after" over the last three | = |
| «implement» | implement | name 6 | = |
| «verify» | verify | name 7 (drawn whole) | = |
| «close» | close | name 8 (drawn whole) | = |
| «order» | the order | the eight pulse once, left to right (drawn whole) | = |

Motion: sheets over sheets, chips at a door, then the stamps. Phone: the clipboard under the net at CoreSW's side, the command under both. The far side's four chips stand two by two there.

### 14 · types — Three routes for a change (`change-types`, new; RouteLanes, PersonGlyph, WallJack)
Set from frame 1: CR-1042's small icon, CLOSED, at the top left; the rest empty. The lanes are drawn on «three», not before.

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] | – |
| b0 «question's», «meeting» | “past halfway ✓” (40, 54) start · CR-1042 icon [60, 66, 100, 102] · “?” [440, 180, 520, 290] · CAB table [390, 310, 570, 420] | “past halfway ✓” (40, 54) start · CR-1042 icon [28, 66, 60, 96] · “?” [230, 180, 310, 290] · CAB table [180, 320, 360, 440] |
| b1–b3 | CR-1042 icon [60, 64, 96, 98] · lane 1 [60, 106, 900, 198] · “Standard” (76, 138) start · “pre-approved” (76, 172) start · glyph 1 [296, 128, 346, 176] · tickets 1 [360, 132, 456, 172] · gate 1 [466, 114, 510, 190] · people 1 [524, 120, 660, 184] · folder 1 [690, 126, 770, 178] · switch 1 [800, 116, 876, 162] · “CoreSW” (838, 188) · lane 2 [60, 216, 900, 308] · “Normal” (76, 248) start · “new subnet” (76, 282) start · glyph 2 [296, 238, 346, 286] · tickets 2 [360, 242, 456, 282] · gate 2 [466, 224, 510, 300] · people 2 [524, 230, 660, 294] · folder 2 [690, 236, 770, 288] · switch 2 [800, 226, 876, 272] · “CoreSW” (838, 298) · lane 3 [60, 326, 900, 418] · “Emergency” (76, 358) start · “documented after” (76, 392) start · glyph 3 [296, 348, 346, 396] · tickets 3 [360, 352, 456, 392] · gate 3 [466, 334, 510, 410] · people 3 [524, 340, 660, 404] · folder 3 [690, 346, 770, 398] · switch 3 [800, 336, 876, 382] · “CoreSW” (838, 408) | tracker dots [170, 30, 370, 62] · CR-1042 icon [28, 64, 60, 94] · lane 1 [28, 100, 512, 210] · “Standard” (44, 126) start · glyph 1 [44, 138, 90, 178] · tickets 1 [104, 140, 190, 176] · gate 1 [200, 134, 240, 182] · people 1 [250, 136, 350, 180] · folder 1 [362, 138, 420, 178] · switch 1 [432, 138, 500, 178] · “pre-approved” (44, 200) start · lane 2 [28, 218, 512, 328] · “Normal” (44, 244) start · glyph 2 [44, 256, 90, 296] · tickets 2 [104, 258, 190, 294] · gate 2 [200, 252, 240, 300] · people 2 [250, 254, 350, 298] · folder 2 [362, 256, 420, 296] · switch 2 [432, 256, 500, 296] · “new subnet” (44, 318) start · lane 3 [28, 336, 512, 446] · “Emergency” (44, 362) start · glyph 3 [44, 374, 90, 414] · tickets 3 [104, 376, 190, 412] · gate 3 [200, 370, 240, 418] · people 3 [250, 372, 350, 416] · folder 3 [362, 374, 420, 414] · switch 3 [432, 374, 500, 414] · “documented after” (44, 436) start |
| b4 | “CoreSW” (838, 188) · Service request (2 rows, dense) [60, 220, 470, 364] · vet [500, 230, 570, 350] · kept: CR-1042 icon, lane (all), “Standard”, “pre-approved”, glyph (all), tickets (all), gate (all), people (all), folder (all), switch (all) | Service request (2 rows, dense) [28, 226, 512, 372] · vet [230, 390, 310, 520] · kept: tracker dots, CR-1042 icon, lane (all), “Standard”, glyph (all), tickets (all), gate (all), people (all), folder (all), switch (all), “pre-approved” |
| b5 | Service request, ticket edge [60, 220, 470, 364] · panel port [520, 226, 640, 290] · “2A-07” (580, 318) · cord [644, 248, 756, 268] · switch port [760, 226, 860, 290] · “VLAN 10” (810, 318) · DocIcon cablemap [520, 346, 566, 406] · “217 → 2A-07” (580, 384) start · “CLOSED · same morning” (60, 404) start · kept: CR-1042 icon, lane (all), “Standard”, “pre-approved”, glyph (all), tickets (all), gate (all), people (all), folder (all), switch (all), “CoreSW” | Service request, ticket edge [28, 226, 512, 372] · panel port [40, 390, 160, 446] · “2A-07” (100, 474) · cord [164, 408, 356, 428] · switch port [360, 390, 470, 446] · “VLAN 10” (415, 474) · DocIcon cablemap [40, 494, 86, 552] · “217 → 2A-07” (100, 530) start · “CLOSED · same morning” (28, 590) start · kept: tracker dots, CR-1042 icon, lane (all), “Standard”, glyph (all), tickets (all), gate (all), people (all), folder (all), switch (all), “pre-approved” |
| b6 | “asking” (265, 392) · “doing” (560, 220) · tray ticketing system [500, 232, 900, 350] · “opened 8:10” (60, 430) start · span [60, 440, 220, 456] · “closed 9:30” (232, 456) start · bar 1 day [60, 480, 640, 496] · “promise: 1 day” (654, 496) start · DocIcon sla [816, 440, 858, 500] · you [866, 430, 906, 500] · kept: CR-1042 icon, lane (all), “Standard”, “pre-approved”, glyph (all), tickets (all), gate (all), people (all), folder (all), switch (all), “CoreSW”, Service request, ticket edge | “doing” (290, 126) start · “asking” (270, 398) · tray ticketing system [28, 408, 512, 480] · “opened 8:10” (28, 508) start · span [28, 516, 180, 532] · “closed 9:30” (192, 532) start · bar 1 day [28, 552, 512, 568] · “promise: 1 day” (28, 598) start · DocIcon sla [360, 580, 406, 640] · you [430, 580, 480, 646] · kept: tracker dots, CR-1042 icon, lane (all), “Standard”, glyph (all), tickets (all), gate (all), people (all), folder (all), switch (all), “pre-approved”, Service request, ticket edge |
| b7 (pin) | “Standard” (200, 124) · gate 1 [178, 140, 222, 220] · stamp or people 1 [240, 146, 320, 216] · “pre-approved” (200, 252) · “Normal” (480, 124) · gate 2 [458, 140, 502, 220] · stamp or people 2 [520, 146, 600, 216] · “full review” (480, 252) · “Emergency” (760, 124) · gate 3 [738, 140, 782, 220] · stamp or people 3 [800, 146, 880, 216] · “documented after” (760, 252) · exam card [200, 316, 760, 500] · kept: CR-1042 icon | “Standard” (104, 124) · gate 1 [44, 140, 84, 214] · stamp or people 1 [94, 146, 174, 210] · “pre-approved” (104, 244) · “Normal” (270, 124) · gate 2 [210, 140, 250, 214] · stamp or people 2 [260, 146, 340, 210] · “full review” (270, 244) · “Emergency” (436, 124) · gate 3 [376, 140, 416, 214] · stamp or people 3 [426, 146, 506, 210] · “documented” (436, 244) · “after” (436, 268) · exam card [28, 290, 512, 650] · kept: tracker dots, CR-1042 icon |

b0 SAY: "That was the biggest piece of today's class, and we're past halfway. You've now seen one change, all the way through. One question's left. Does every small job need eight stages and a meeting? No. There are three types of change, and what separates them is how they get approved."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «halfway» | past halfway | a "past halfway ✓" chip for 2.5 s; the tracker's slot 3 half filled | = |
| «one» | one change | CR-1042's icon glows | = |
| «question's» | one question | "?" in the center | = |
| «meeting» | a meeting | the CAB's table glyph under it | = |
| «three» | three types | "?" and table leave; the lanes draw, one after another | three cards |
| «approved» | how they're approved | a gate stands in the middle of each lane (drawn whole) | = |

b1 SAY: "A standard change is low-risk and routine, like activating a wall jack on a VLAN that already exists. The board approves the written procedure once. From then on, you can follow it again and again, with no new approval. It's pre-approved. But each time still gets a ticket."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «standard» | standard | lane 1's name "Standard" | card 1 |
| «jack» | a wall jack | a WallJack glyph at its start | = |
| «exists» | already exists | line 2: "existing VLAN" | = |
| «once» | approved once | a stamp lands on the GATE itself; it stays open | = |
| «again#1→again1» | again and again | three small tickets ride through in a row | = |
| «pre-approved» | pre-approved | line 2 becomes "pre-approved" | = |
| «ticket» | still a ticket | each of the three has a number bar (drawn whole) | = |

b2 SAY: "A normal change takes the full route you've just watched. Our printer VLAN was one: a new subnet, on the core switch, carried over the backbone. Somebody reviews that before it runs."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «normal» | normal | lane 2's name "Normal" | card 2 |
| «route» | the full route | the CR-1042 ticket rolls to the gate and WAITS | = |
| «subnet» | a new subnet | line 2: "new subnet" | = |
| «core» | the core | the switch at the end reads "CoreSW" | the switch glows, no label |
| «reviews» | somebody reviews it | three people at the gate; it opens; the ticket rolls on | = |

b3 SAY: "An emergency change can't wait for a meeting. The service is down, or attackers are using a flaw right now. That's when a fix tonight is right, and a small group approves it quickly. Here's what people get wrong: the paperwork isn't skipped. It's done after, and it's done in full."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «emergency» | emergency | lane 3's name "Emergency" | card 3 |
| «down» | service down | the switch at its end dark, with an alarm ring | = |
| «flaw» | a flaw | an arrow at a crack in it | = |
| «tonight» | a fix tonight | line 2: "tonight" with a moon | = |
| «small» | a small group | two people at the gate, not three | = |
| «quickly» | quickly | the ticket shoots through; the switch lights | = |
| «skipped» | isn't skipped | an empty folder at the lane's end | = |
| «after» | after | the folder fills with pages; line 2: "documented after" | = |
| «full» | in full | ✓ on it (drawn whole) | = |

b4 SAY: "Next to changes, you'll meet the service request. That's a user asking for something ordinary. Could you activate the jack in room two-seventeen? Or, could a visitor get on the guest Wi-Fi?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «request» | a service request | lanes 2 and 3 leave; a DocSheet "Service request" under lane 1 | under card 1 |
| «user» | a user | a vet's person glyph beside it | = |
| «two-seventeen» | room 217 | its line "activate jack, room 217" | = |
| «guest» | guest Wi-Fi | a second line "guest Wi-Fi, one visitor" (drawn whole) | = |

b5 SAY: "Follow the vet's jack. The request becomes a ticket, and the ticket starts a standard change. Patch panel port two A, zero seven, to a free switch port in VLAN ten. Test it. Update the cable map. It's closed the same morning, and nobody held a meeting."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «becomes» | becomes a ticket | the vet and the second line leave; the sheet gets a ticket edge | = |
| «standard» | a standard change | a small ticket leaves it and rides lane 1 through the open gate | = |
| «Patch» | patch 2A-07 | a panel port "2A-07" | = |
| «free» | a free port | a switch port, blinking; a cord joins the two | = |
| «ten» | VLAN 10 | "VLAN 10" on the port | = |
| «Test» | test it | ✓ on the cord | = |
| «map» | the cable map | the DocIcon `cablemap` and "217 → 2A-07" | = |
| «closed» | closed | "CLOSED · same morning" | = |
| «meeting» | no meeting | the ticket's stamp glows (drawn whole) | = |

b6 SAY: "So the request is the asking, and the change is the doing. Both live in the same ticketing system, and it knows when each one was opened, and when it was closed. Say your team promised that a new jack works within a day. That's a service level too, and this time, you're the provider."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «asking» | asking | the patch picture leaves; "asking" under the sheet | = |
| «doing» | doing | "doing" beside lane 1 | in card 1 |
| «system» | one ticketing system | one tray, "ticketing system", with two tickets | = |
| «opened» | opened | a line from "opened 8:10" | = |
| «closed» | closed | to "closed 9:30" | = |
| «day» | within a day | a longer bar "promise: 1 day" under it; the first fits inside, ✓ | = |
| «service» | a service level | a DocIcon `sla` at the bar | = |
| «provider» | you're the provider | a person glyph "you" by it; the tracker's slot 3 fills (drawn whole) | = |

b7 (exam pin) SAY: "On the exam: a standard change is pre-approved. A normal change gets the full review. An emergency change is approved fast, and documented fully after. And the backout plan is written before the change."

- pin `{ type: 'exam', at: 'bottom' }`. On its first word (0.4 s, before the card is read): the sheet, the tray and the bars leave; the three gates stand side by side: a stamp on the first, three people at the second, two at the third.

Motion: tickets ride lanes; the three gates behave differently. Phone: three cards with three fixed lines; from b4 only card 1 stays.

### 15 · versions — Now, then, should (`three-configs`, new; ConfigCard × 3, NightBoard)
Set from frame 1: IDF2SW's icon and an empty row beside it. The three dashed card places are drawn on «three».

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] · IDF2SW [110, 180, 190, 230] · “IDF2SW” (150, 260) | tracker dots [170, 30, 370, 62] |
| b0 before «three» | chip 10, 20, 50 [220, 188, 350, 224] · 2 ConfigCards [460, 150, 660, 270] · server [690, 170, 780, 270] | IDF2SW [190, 110, 350, 170] · “IDF2SW” (270, 198) · chip 10, 20, 50 [200, 220, 340, 256] · 2 ConfigCards [130, 290, 410, 400] · server [220, 420, 320, 520] |
| b0 «three» to b3 «week», b6 | card production [260, 120, 460, 296] · card backup [480, 120, 680, 296] · card golden [700, 120, 900, 296] · “production”, “backup”, “golden” (360, 326), 3 at a step of (220, 0) · “now?”, “then?”, “should?” (360, 356), 3 at a step of (220, 0) · server [436, 372, 476, 416] · “MonitorServer” (488, 402) start · “= baseline” (800, 386) | card production [176, 100, 512, 226] · card backup [176, 244, 512, 370] · card golden [176, 388, 512, 514] · “production”, “backup”, “golden” (28, 136) start, 3 at a step of (0, 144) · “now?”, “then?”, “should?” (28, 166) start, 3 at a step of (0, 144) · server [40, 322, 84, 366] · “= baseline” (28, 484) start |
| b3 «storm» to b4 | NightBoard card [374, 446, 586, 502] · kept: card production, card backup, card golden, “production”, “backup”, “golden”, “now?”, “then?”, “should?”, server, “MonitorServer”, “= baseline” | NightBoard card [151, 552, 389, 608] · kept: card production, card backup, card golden, “production”, “backup”, “golden”, “now?”, “then?”, “should?”, server, “= baseline” |
| b3 «side», «difference» | two-nights sheet (over the dimmed row) [260, 104, 890, 340] | two-nights sheet (over the dimmed rows) [28, 220, 512, 440] |
| b5 | “backup ≠ golden” (480, 484) 24 · kept: card production, card backup, card golden, “production”, “backup”, “golden”, “now?”, “then?”, “should?”, server, “MonitorServer”, “= baseline” | “backup ≠ golden” (270, 590) 24 · kept: card production, card backup, card golden, “production”, “backup”, “golden”, “now?”, “then?”, “should?”, server, “= baseline” |

b0 SAY: "On Sunday, the old list was enough. But I felt better knowing those backups were there. So let's look at configurations. There are three versions to keep apart: production, backup, and golden. Each one answers a different question."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «list» | the old list | a chip "10, 20, 50" beside IDF2SW | = |
| «backups» | those backups | two small ConfigCards on a server glow | = |
| «three» | three versions | chip, cards and server leave; three dashed places | three rows |
| «production» | production | name 1 "production" | = |
| «backup» | backup | name 2 | = |
| «golden» | golden | name 3 with a star | = |
| «question» | a different question | a "?" under each name (drawn whole) | = |

b1 SAY: "Production answers, what is it doing now? It's the configuration that's running on the live switch. On Cisco, that's the running-config. When you typed that trunk command, production is what you changed."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «now» | now | "now?" under name 1 | = |
| «live» | the live switch | card 1 draws, a cord to IDF2SW, lines moving with its lights | no icon: card 1's tab reads "IDF2SW", its lights run along its edge |
| «running-config» | the running-config | its tag `running` | = |
| «typed» | you typed | one of its lines retypes itself | = |
| «changed» | you changed it | the line's bar turns amber (drawn whole) | = |

b2 SAY: "A backup answers, what was it doing then? It's a copy from one moment, and you store it somewhere else, not on the switch. And you keep many. Last night's. The night before's. And the one from just before C R ten forty-two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «then» | then | "then?" under name 2 | = |
| «moment» | one moment | a copy of card 1 slides over to place 2, tag `backup` | = |
| «somewhere» | somewhere else | a server icon under card 2; no cord to IDF2SW | the server at the row's right |
| «many» | many | two cards show behind it | = |
| «Last» | last night's | the top card's tab "last night" | = |
| «before's» | the night before's | the stack turns: "the night before" | = |
| «ten» | before CR-1042 | it turns: "before CR-1042" (drawn whole) | = |

b3 SAY: "So a backup helps you twice. After a bad change, you restore it. And when something went wrong at some point this week, you lay two nights side by side, and the difference is the change. The technician in last class's storm asked, what settings should this switch have? Last night's backup is where you start."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twice» | twice | "×2" on the stack | = |
| «restore» | restore it | a card runs back into the switch, ✓ | = |
| «week» | this week | the stack's tab runs through "Mon … Sun" | = |
| «side» | side by side | an overlay sheet over the row: Monday's and Tuesday's card, lines aligned | the overlay fills the middle |
| «difference» | the difference | the one unequal line gets amber bars | = |
| «storm» | the storm | the overlay leaves; NightBoard's card "What settings?" in the lower lane | = |
| «backup#2→backup3b» | last night's backup | its answer line, "next class" since Part 1, becomes "backup" | = |
| «start» | where you start | the answer line glows (drawn whole) | = |

b4 SAY: "Golden answers, what should it be? It's the approved, known-good standard for one type of device, such as every access switch. It's also called the baseline configuration. Remember the approved version? Same idea, for settings."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «should» | should | "should?" under name 3 | = |
| «approved» | the approved standard | card 3 draws with a star, tag `golden` | = |
| «type» | one type of device | its tab reads "access switch", not a hostname | = |
| «baseline» | the baseline | "= baseline" beside the name | = |
| «version» | the approved version | the star tag of rollout b4 flies in and lands on card 3 | = |
| «settings» | for settings | NightBoard's answer becomes "backup + golden", ✓ (drawn whole) | = |

b5 SAY: "Now the trap, and it's the pair I'd like you to get right. A backup isn't golden. Back up a badly configured switch, and you've got a perfect copy of a badly configured switch. So remember three words: now, then, should."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «trap» | the trap | NightBoard's card leaves; in its place "backup = golden?" | = |
| «isn't» | it isn't | "≠" replaces "=" | = |
| «badly» | badly configured | card 1 gets a crooked amber line | = |
| «copy» | a perfect copy | card 2 gets the same crooked line | = |
| «three» | three words | the trap line leaves; card 3 stays straight | = |
| «now#2→now5b» | now, then, should | the three questions grow and glow in turn, 0.25 s apart (drawn whole) | = |

b6 SAY: "And here's how they work together. A new access switch arrives. You build it from golden, and then give it its own name and address. From that moment it's in production, and it gets backed up each night, and before each change."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «new» | a new switch | the crooked lines straighten; IDF2SW's icon turns into a blank new switch | card 1 empties, its tab blank |
| «golden» | from golden | card 3's lines copy into card 1's place | = |
| «name» | its own name | two gray lines on top of card 1 fill | = |
| «production» | in production | the cord and the lights start | the tab gets a name, the lights start |
| «night» | each night | a moon drops a card on the stack | = |
| «change» | before each change | a ticket drops another (drawn whole) | = |

Motion: one card per question; copies always leave from the card they come from. Phone: three rows; the active one full, the others 45%.

### 16 · running — Saved, or just running? (`running-startup`, new; TwoStores, MonthLine)
Set from frame 1: IDF2SW cut open with two compartments, "memory" and "saved", each holding one ConfigCard, `running` and `startup`, with the same three lines (hostname, port 5, address).

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] · memory [60, 110, 470, 380] · saved [490, 110, 900, 380] · “memory” (80, 140) start · “saved” (510, 140) start · card running [84, 154, 446, 330] · port lights [84, 342, 446, 368] · card startup [514, 154, 876, 330] · padlock [846, 116, 880, 148] · ≠ / = pill [458, 226, 502, 262] | tracker dots [170, 30, 370, 62] · memory [28, 96, 512, 300] · saved [28, 316, 512, 516] · “memory” (44, 124) start · “saved” (44, 344) start · card running [60, 134, 480, 268] · port lights [60, 274, 430, 294] · card startup [60, 354, 480, 488] · padlock [400, 320, 430, 350] · ≠ / = pill [440, 286, 484, 330] |
| b0–b1 | person [440, 444, 500, 512] | person [240, 540, 300, 632] |
| b2–b3 | “power out · 1 hour” (480, 412) · MonthLine [200, 440, 600, 484] · “no changes since March” (400, 510) · PC + “?” [740, 440, 830, 512] | MonthLine [50, 536, 380, 576] · “no changes since March” (210, 606) · “power out · 1 hour” (210, 640) · PC + “?” [410, 540, 490, 630] |
| b4 | storm cloud (leaves before the card) [600, 440, 720, 512] · command card [60, 444, 560, 516] | storm cloud [210, 530, 330, 640] |
| b4 «cure» on | kept: command card | command card [28, 548, 512, 626] |
| b5 | “= backup? ✕ (then the “=”)” (480, 416) · slim backup card [280, 444, 680, 494] | “= backup? ✕ (then the “=”)” (270, 546) · slim backup card [28, 560, 512, 610] |
| b6 | bolt [466, 78, 494, 106] · “save it” (330, 420) start · “or remove it” (480, 420) start · LabStrip [40, 452, 920, 512] | bolt [256, 66, 284, 92] · “save it” (110, 560) start · “or remove it” (270, 560) start · LabStrip [24, 592, 516, 642] |

b0 SAY: "Cisco adds one more twist, and it catches most people once. It caught me too. The switch keeps two copies of its own configuration. The running-config is in memory, and that's the one the switch obeys. The startup-config is saved, and that's the one it reads when it starts."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twist» | a twist | the switch's outline opens round the two compartments | = |
| «caught» | it caught me too | a small person with a "?" in the lower lane | = |
| «two» | two copies | the person leaves; both cards glow | = |
| «running-config» | the running-config | card 1's tag | = |
| «obeys» | it obeys | port lights under card 1 start moving with its lines | = |
| «startup-config» | the startup-config | card 2's tag, a small padlock "saved" | = |
| «starts» | when it starts | a dashed arrow from card 2 to card 1 (drawn whole) | = |

b1 SAY: "Change a setting on a port, and only the running one changes. It works right away. And that's the trap, because it feels finished. But the saved one doesn't know about it yet."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «setting» | a setting | a cursor on card 1's line "port 5" | = |
| «only» | only the running one | "VLAN 10" becomes "VLAN 20", amber bar | = |
| «works» | it works | the port's light, ✓ | = |
| «finished» | feels finished | a person glyph in the lower lane walks away | = |
| «know» | doesn't know | card 2's line still "VLAN 10", ringed; "≠" on the border (drawn whole) | = |

b2 (predict) SAY: "Try this one. In March, somebody moves a port on IDF2SW into the exam room VLAN. It works, so they log out. In May, the power is out for an hour. The switch comes back, and that one PC is on the wrong network. Nobody has touched anything since March. What happened?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «March» | March | card 2 gets a cover, "≠" leaves; MonthLine "Mar · Apr · May" in the lower lane, a dot on Mar | = |
| «exam» | the exam VLAN | card 1's line "port 5: VLAN 20" glows | = |
| «log» | they log out | a small person leaves the line's left end | = |
| «May» | May | the dot travels to May | = |
| «power» | the power is out | card 1 gets a cover too; the lights go out; outlines stay at 35%; "power out · 1 hour" | = |
| «comes» | it comes back | the outlines and lights return, both covers stay | = |
| «wrong» | the wrong network | at the lane's right a PC with an amber "?" | = |
| «touched» | nobody touched it | "no changes since March" under the line | = |
| «happened» | what happened? | a "?" on both covers (drawn whole) | = |

b3 SAY: "The change was never saved. A power cut empties the memory, so the switch read its startup-config, and that one still had the old VLAN. The mistake was made in March. The power cut only showed it. If you asked which copy survives a restart, you had it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «saved» | never saved | the covers lift: card 1 as in March, "VLAN 20"; card 2 "VLAN 10" | = |
| «empties» | empties the memory | card 1's lines fall away (`lose`) | = |
| «startup-config» | read startup | card 2's lines rise into card 1 | = |
| «old» | the old VLAN | "VLAN 10" glows on both | = |
| «March» | in March | the dot jumps back to Mar, amber | = |
| «showed» | only showed it | a dotted line Mar → May | = |
| «survives» | which survives | card 2's padlock glows, ✓ (drawn whole) | = |

b4 SAY: "That's what happened to the switch in last class's storm. Some of its changes had never been saved, and the restart brought back the last saved copy. The cure is one line at the end of a change: copy running-config startup-config. From running, to startup."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «switch→switch4» | the switch | the switch's outline glows | = |
| «storm» | last class's storm | MonthLine, PC and line leave; a storm cloud with a bolt in the lane | = |
| «Some» | some of its changes | card 1: lines 2 and 3 with amber bars | = |
| «restart» | the restart | those two lines fall; card 2's lines rise in their place | = |
| «copy→copy4a» | the last saved copy | card 2's padlock glows | = |
| «cure» | the cure | the storm picture leaves; card 1's line 2 gets its amber bar again; a command card opens | = |
| «copy#2→copy4» | the command | `copy running-config startup-config` types | one line at 19 |
| «From» | from running | card 1 glows (drawn whole) | = |
| «startup» | to startup | its lines slide into card 2; "=" on the border (drawn whole) | = |

b5 SAY: "But I don't want you to call that a backup. Both copies live inside the same switch. If the switch dies, you lose both. A backup lives somewhere else. So compare running with startup, and both of them with the latest backup."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «backup» | not a backup | the command card leaves; a tag "= backup?" with a neutral ✕ | = |
| «inside» | inside one switch | one outline round both cards pulses | = |
| «dies» | if it dies | the whole switch dims, amber edge (what-if) | = |
| «lose» | you lose both | both cards' lines fade | = |
| «somewhere» | somewhere else | the tag leaves; a slim backup card on MonitorServer in the lower lane, lit | = |
| «compare» | compare | the switch relights; "=" on the border | = |
| «latest» | the latest backup | a second "=" between the switch and the slim card (drawn whole) | = |

b6 SAY: "In Lab forty, you'll play the careless tester. You type a description on a port of IDF2SW, and you don't save it. Then you compare, and find your own line in running, and not in startup. And then you decide: save it, or remove it. What you don't do is leave it for the next power cut."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «forty» | Lab 40 | the slim card leaves; LabStrip "Lab 40 · find the unsaved line" | = |
| «description» | a description | card 1's line 2 becomes "Fa0/24: TEMP-TEST …", amber | = |
| «don't» | not saved | "≠" on the border | = |
| «find» | find it | a magnifier over card 1's line | = |
| «startup» | not in startup | card 2's place for it dashed and empty | = |
| «save#2→save6b» | save it | in the lane: "save it" | = |
| «remove» | or remove it | "or remove it" | = |
| «power» | the next power cut | a small bolt over the switch, amber (drawn whole) | = |

Motion: lines fall out of memory and rise from the saved copy: that one movement is the scene. Phone: compartments stacked, memory on top.

### 17 · audit — Golden against real (`golden-audit`, new; DocSheet golden, ConfigFront, Ticket)
Set from frame 1: at the left an empty DocSheet with the golden star ("Golden · access switch"); at the right IDF2SW's front with its name.

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] | tracker dots [170, 30, 370, 62] |
| b0–b1 | golden sheet [60, 96, 450, 440] · “login banner”, “console password + timeout”, “enable secret”, “password encryption”, “logs, with time”, “PortFast + BPDU guard” (90, 170) start, 6 at a step of (0, 42) · ✓ 1–6 from [412, 152, 436, 176], 6 at a step of (0, 42) · “audit” (710, 116) · IDF2SW front [540, 136, 880, 250] · “IDF2SW” (710, 280) · key, padlock [560, 310, 700, 380] · server + clock [730, 300, 860, 390] · LabStrip [40, 452, 920, 512] | golden sheet [28, 96, 512, 424] · “login banner”, “console password + timeout”, “enable secret”, “password encryption”, “logs, with time”, “PortFast + BPDU guard” (60, 168) start, 6 at a step of (0, 42) · ✓ / glyph 1–6 from [470, 150, 496, 176], 6 at a step of (0, 42) · IDF2SW front [120, 438, 420, 520] · “IDF2SW” (270, 546) · “audit” (270, 574) · LabStrip [24, 592, 516, 642] |
| b2 | “IDF2SW” (690, 128) · “banner ▮▮▮▮”, “exec-timeout 5 0”, “enable secret ▮▮▮▮”, “service password-encryption”, “logging 10.61.10.6”, “spanning-tree portfast” (480, 170) start 19 mono, 6 at a step of (0, 42) · empty line [480, 394, 800, 420] · desk port demo [300, 450, 660, 514] · “with guard” (680, 488) start · kept: golden sheet, “login banner”, “console password + timeout”, “enable secret”, “password encryption”, “logs, with time”, “PortFast + BPDU guard”, ✓ (all) | empty line (in row 6) [60, 390, 330, 414] · desk port demo [50, 450, 360, 560] · “with guard” (376, 512) start · kept: golden sheet, “login banner”, “console password + timeout”, “enable secret”, “password encryption”, “logs, with time”, “PortFast + BPDU guard”, ✓ / glyph (all) |
| b3 | “drift = a difference nobody recorded” (60, 484) start 24 · ticket outline, no ticket [700, 448, 880, 512] · kept: golden sheet, “login banner”, “console password + timeout”, “enable secret”, “password encryption”, “logs, with time”, “PortFast + BPDU guard”, ✓ (all), “IDF2SW”, “banner ▮▮▮▮”, “exec-timeout 5 0”, “enable secret ▮▮▮▮”, “service password-encryption”, “logging 10.61.10.6”, “spanning-tree portfast”, empty line | “drift = a difference” (28, 470) start 24 · “nobody recorded” (28, 504) start 24 · ticket outline, no ticket [180, 530, 360, 620] · kept: golden sheet, “login banner”, “console password + timeout”, “enable secret”, “password encryption”, “logs, with time”, “PortFast + BPDU guard”, ✓ / glyph (all) |
| b4 «different» | golden sheet, folded [60, 96, 450, 236] · “≠ always wrong?” (60, 488) start 24 · kept: “IDF2SW” | golden sheet, folded [28, 96, 512, 212] · “≠ always wrong?” (270, 556) 24 |
| b4 «name» on | “5 lines ✓” (90, 170) start · “PortFast + BPDU guard” (90, 212) start · “hostname IDF2SW”, “10.61.10.3”, “Fa0/9  · VLAN 10”, “Fa0/10 · VLAN 70 ≠”, “Fa0/11 · VLAN 10” (480, 170) start 19 mono, 5 at a step of (0, 42) · Printer2 [720, 270, 770, 312] · ticket CR-1042 ✓ [80, 264, 400, 330] · “approved exception” (240, 362) · “is it different?” (60, 488) start 24 · “is it recorded?” (330, 488) start 24 · kept: golden sheet, folded, “IDF2SW” | “5 lines ✓” (60, 152) start · “PortFast + BPDU guard” (60, 192) start · “hostname IDF2SW”, “10.61.10.3”, “Fa0/9  · VLAN 10”, “Fa0/10 · VLAN 70 ≠”, “Fa0/11 · VLAN 10” (44, 246) start 19 mono, 5 at a step of (0, 34) · Printer2 [400, 326, 446, 364] · ticket CR-1042 ✓ [28, 402, 512, 462] · “approved exception” (270, 494) · “is it different?” (270, 556) 24 · “is it recorded?” (270, 608) 24 · kept: golden sheet, folded |
| b5 | “PortFast + BPDU guard” (90, 380) start · “bpduguard enable” (480, 412) start 19 mono · “routine” (60, 484) start · “low risk” (150, 484) start · gate, stamped [260, 444, 306, 512] · “standard change” (320, 484) start · small ticket [500, 456, 570, 502] · disk [610, 454, 660, 504] · ConfigCard [690, 444, 780, 512] · kept: golden sheet, “login banner”, “console password + timeout”, “enable secret”, “password encryption”, “logs, with time”, ✓ (all), “IDF2SW”, “banner ▮▮▮▮”, “exec-timeout 5 0”, “enable secret ▮▮▮▮”, “service password-encryption”, “logging 10.61.10.6”, “spanning-tree portfast” | “PortFast + BPDU guard” (60, 378) start · “+ bpduguard enable” (60, 410) start 19 mono · “routine” (28, 456) start · “low risk” (120, 456) start · gate, stamped [40, 476, 90, 552] · “standard change” (104, 520) start · small ticket [270, 490, 340, 540] · disk [364, 490, 414, 540] · ConfigCard [430, 476, 508, 556] · kept: golden sheet, “login banner”, “console password + timeout”, “enable secret”, “password encryption”, “logs, with time”, ✓ / glyph (all) |
| b6 | 40 tiles, 8 × 5 [200, 110, 760, 410] · moon [800, 110, 860, 170] · list 2 differences [300, 430, 660, 506] | 40 tiles, 8 × 5 [40, 100, 500, 390] · moon [240, 410, 300, 470] · list 2 differences [90, 490, 450, 580] |

b0 SAY: "Now put golden to work. Hold golden next to a real switch, and compare the two, line by line. That's called an audit. The checklist you'll use in Lab forty has six lines."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «golden#2→golden0b» | golden | the golden sheet glows | = |
| «real» | a real switch | IDF2SW's front glows | = |
| «line» | line by line | a ruler slides down between them | down the sheet |
| «audit» | an audit | "audit" types over the switch | under it |
| «Lab» | Lab 40 | LabStrip "Lab 40 · the audit" | = |
| «six» | six lines | six empty rows draw (drawn whole) | = |

b1 SAY: "A login banner. A console password, with a timeout. A secret for the admin level. Stored passwords that aren't in plain text. Logs that go to MonitorServer, with the time on them. And on each desk port, PortFast and BPDU guard."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «banner» | a login banner | row 1 "login banner"; on the switch's front a small screen lights | the glyph at the row's end |
| «console» | a console password | row 2 "console password + timeout"; the console port lights | = |
| «secret» | a secret | row 3 "enable secret"; a key over the front | = |
| «Stored» | stored passwords | row 4 "password encryption"; a padlock | = |
| «Logs» | logs | row 5 "logs, with time"; a cable to a server | = |
| «time» | with the time | a clock joins the server | = |
| «desk» | desk ports | row 6 "PortFast + BPDU guard"; the 24 ports light | = |
| «guard» | BPDU guard | row 6 glows (drawn whole) | = |

b2 SAY: "Run it on IDF2SW. Lines one to five, all there. Line six: PortFast, yes. BPDU guard, no. And that matters. BPDU guard shuts a desk port when somebody plugs a switch into it. Without it, that switch could cause trouble on the whole floor."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Run» | run it | the front shrinks to a title strip; IDF2SW's own config lines type opposite the rows, 0.2 s apart | = (at the rows' ends only ✓ boxes) |
| «five» | one to five | five ✓ run down (0.25 s apart; sfx tick) | = |
| «PortFast» | PortFast, yes | `spanning-tree portfast` ✓ | = |
| «no» | BPDU guard, no | under it an amber empty line | = |
| «matters» | that matters | the LabStrip leaves; a desk port in the lower lane | = |
| «shuts» | shuts the port | a small switch is plugged in, the port closes, "with guard" | = |
| «Without» | without it | the same port stays open, amber | = |
| «floor» | the whole floor | a ripple runs from it (what-if) (drawn whole) | = |

b3 SAY: "You know the name for that gap from chapter one point eight: drift. Somebody left the line out, or took it out, and there's no ticket that says so. Drift is a difference from the standard that nobody recorded."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «gap» | that gap | the port demo leaves; row 6 and its empty line glow amber | = |
| «drift» | drift | "drift" types in the lane | = |
| «took» | took it out | the empty line's ghost text appears and fades | = |
| «ticket» | no ticket | an empty ticket outline "no ticket" | = |
| «difference» | a difference | "= a difference" beside "drift" | under it |
| «recorded» | nobody recorded | "nobody recorded" (drawn whole) | = |

b4 SAY: "But different isn't always wrong. IDF2SW has its own name and address, and it should. And one port up there is in VLAN seventy, when every other desk port is in ten. That's Printer2, and C R ten forty-two explains it. It's an approved exception. So I don't want you to ask, is it different? Ask, is it recorded?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «different» | different | rows 1–5 fold to "5 lines ✓"; the lane's text leaves; "≠ always wrong?" takes the questions' line | = |
| «name» | its own name | right: "hostname IDF2SW" ✓ | rows below the fold line |
| «address» | its address | "10.61.10.3" ✓ | = |
| «seventy» | VLAN 70 | "Fa0/10 · VLAN 70", "≠" | = |
| «other» | every other port | "Fa0/9 · VLAN 10" and "Fa0/11 · VLAN 10" above and under it, gray | = |
| «Printer2» | Printer2 | a printer glyph by the line | = |
| «ten#2→ten4c» | CR-1042 explains it | a small ticket "CR-1042 ✓" links to the line | = |
| «exception» | an exception | tag "approved exception" | = |
| «different#2→diff4b» | is it different? | the question leaves "is it different?", dimmed | = |
| «recorded» | is it recorded? | "is it recorded?" full size (drawn whole) | = |

b5 SAY: "Now fix the drift, the way you've just learned. It's routine, it's low-risk, and the board has already approved the procedure. So which route is it? A standard change. Open a ticket, add the line, save it, and take a new backup. The next audit is clean."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fix» | fix it | the exception's lines and questions leave; the six rows return; row 6 glows | = |
| «routine» | routine | tag "routine" in the lane | = |
| «low-risk» | low-risk | tag "low risk" | = |
| «approved» | already approved | types' stamped gate rolls in, open | = |
| «standard» | a standard change | "standard change" under the gate | = |
| «ticket» | a ticket | a small ticket rides through the gate | = |
| «add» | add the line | `bpduguard enable` types into the empty line | = |
| «save» | save | a disk glyph | = |
| «backup» | a new backup | a ConfigCard beside it | = |
| «clean» | clean | six ✓ (sfx chime) (drawn whole) | = |

b6 SAY: "That was one switch, and it took a few minutes. With forty switches, nobody does that by hand. A tool compares all of them with golden each night, and in the morning you read a short list: only the differences."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one» | one switch | the audit shrinks to one tile | = |
| «forty» | forty | 40 small tiles (8 × 5) | = |
| «tool» | a tool | a star scans across the tiles | = |
| «night» | each night | a moon | = |
| «short» | a short list | two tiles turn amber and drop into a list | = |
| «differences» | only the differences | "2 differences" (drawn whole) | = |

Motion: ticks down the list, then one gap; the port demo in the lower lane. Phone: one sheet, the focused row full size, the rest 45%.

### 18 · recipes — The kitchen, and the safe (`recipe-kitchen`, new; KitchenPics, SafePic)
Set from frame 1: a kitchen pass with a lamp; three places, empty.

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] | tracker dots [170, 30, 370, 62] |
| b0–b1 «photos» | lamp [440, 76, 520, 108] · recipe card [110, 124, 290, 310] · plate + salt [390, 124, 570, 310] · photo stack [670, 124, 850, 310] · “golden · should”, “production · now”, “backups · then” (200, 342), 3 at a step of (280, 0) · “≠” (340, 220) 28 · “drift” (340, 256) | lamp [410, 96, 490, 140] · recipe card [50, 100, 220, 240] · plate + salt [50, 266, 220, 406] · photo stack [50, 432, 220, 572] · “golden · should”, “production · now”, “backups · then” (246, 176) start, 3 at a step of (0, 166) · “≠” (300, 254) 26 · “drift” (324, 252) start |
| b1 «identical» on | plate 1 / switch card 1 [230, 140, 430, 330] · “=” (480, 240) 28 · plate 2 / switch card 2 [530, 140, 730, 330] | plate 1 / switch card 1 [40, 180, 240, 380] · “=” (270, 284) 28 · plate 2 / switch card 2 [300, 180, 500, 380] |
| b2 | safe round the stack [130, 110, 390, 350] · “MonitorServer” (260, 380) · person with key [440, 150, 520, 270] · person stopped ✕ [550, 150, 630, 270] · second building [700, 150, 870, 300] · “another site” (785, 330) | safe round the stack [50, 96, 310, 330] · “MonitorServer” (180, 360) · person with key [340, 120, 410, 240] · person stopped ✕ [430, 120, 500, 240] · second building [180, 390, 360, 540] · “another site” (270, 570) |
| b3 | safe [130, 110, 390, 350] · bench switch [470, 160, 640, 240] · “a plan ✓” (555, 272) · “chapter 3.3” (555, 312) · card “?” [720, 140, 850, 246] · “a hope” (785, 276) | safe [50, 96, 310, 330] · bench switch [50, 380, 220, 460] · “a plan ✓” (135, 494) · “chapter 3.3” (135, 530) · card “?” [320, 370, 460, 470] · “a hope” (390, 500) |
| b4 (pin) | ConfigCard 1–3 from [120, 100, 280, 210], 3 at a step of (280, 0) · “production”, “backup”, “golden” (200, 240), 3 at a step of (280, 0) · “now?”, “then?”, “should?” (200, 270), 3 at a step of (280, 0) · exam card [200, 316, 760, 500] | ConfigCard 1–3 from [34, 96, 174, 196], 3 at a step of (166, 0) · “production”, “backup”, “golden” (104, 224), 3 at a step of (166, 0) · “now?”, “then?”, “should?” (104, 252), 3 at a step of (166, 0) · exam card [28, 290, 512, 650] |

b0 SAY: "If those three still blur together, walk into a restaurant kitchen. On the wall is the master recipe card. That's golden: how the dish should be. The plate on the table is production. And each night, somebody takes a photo of that dish, and files it by date. Those are your backups."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «kitchen» | a kitchen | the pass and its lamp light | = |
| «card» | the recipe card | place 1: a card with a star | = |
| «golden» | golden | "golden · should" | right of it |
| «plate» | the plate | place 2: a plate of food | = |
| «production» | production | "production · now" | = |
| «photo» | a photo | place 3: a flash, a photo | = |
| «files» | by date | photos stack with date tabs | = |
| «backups» | backups | "backups · then" (drawn whole) | = |

b1 SAY: "One evening, a cook adds more salt, and tells nobody. That's drift: the plate no longer matches the card, and the photos show you which night it began. But the picture has a limit. Two plates of one dish should be identical. Two switches shouldn't be. Each has its own name and address, on top of the recipe."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «salt» | more salt | a salt shaker over the plate | = |
| «drift» | drift | "≠" between card and plate, amber; "drift" under it | "≠ drift" on one line between them |
| «photos» | the photos | the stack fans out, the third one ringed | = |
| «limit» | a limit | everything leaves but the plate | = |
| «identical» | identical | a second plate, "=" | = |
| «switches» | two switches | two switch cards replace them, the same shared lines | = |
| «name» | own name | a gray bar of its own above each block, different lengths | = |
| «top» | on top | the shared block and the two bars glow in turn (drawn whole) | = |

b2 SAY: "One warning about that photo album. A backup contains the whole configuration, and so it contains your passwords and your keys. So lock the place where you store it, limit who can read it, and keep a copy at another site."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «album» | the album | a stack of ConfigCards on MonitorServer | = |
| «passwords» | your passwords | "password ▮▮▮▮" and "key ▮▮▮▮" lines glow in the top card | = |
| «lock» | lock it | a safe closes round the stack | = |
| «limit» | limit who reads | two people: one with a key, one stopped, neutral ✕ | = |
| «another» | another site | a copy travels to a second building (drawn whole) | = |

b3 SAY: "And try one out. Load an old backup onto a spare switch, and see whether it really comes up. A backup you've never restored is a hope, not a plan. Chapter three point three goes into that."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «try» | try one | people and building leave; a card leaves the safe | = |
| «spare» | a spare switch | it slides into a bench switch | = |
| «comes» | comes up | the lights start, ✓ | = |
| «never» | never restored | another card with a "?" | = |
| «hope» | a hope | "a hope" under it | = |
| «plan» | a plan | "a plan" under the ✓ | = |
| «three→three3b» | chapter 3.3 | tag "chapter 3.3"; the tracker's slot 4 fills (drawn whole) | = |

b4 (exam pin) SAY: "On the exam: production is what's running now. A backup is a saved copy from a point in time. Golden, also called the baseline, is the approved standard. A difference from golden that nobody recorded is drift. And a change that disappears after a restart was never saved to startup."

- pin `{ type: 'exam', at: 'bottom' }`. On its first word (0.4 s, before the card is read): safe and bench leave; three ConfigCards side by side, "production · now?", "backup · then?", "golden · should?".

Motion: kitchen first, then the safe. Phone: one place at a time at full size.

### 19 · which — Which one does the job? (`need-match`, new; NeedCards) — the part's ONE table scene
Set from frame 1: four closed family doors with their DocIcons at 45%: Documents · Life cycle · Change · Configuration. Below, an empty card place. A door opens only on its word.

**Boxes**

| state | desktop | phone |
|---|---|---|
| always | tracker [480, 28, 920, 60] · door Documents [54, 72, 206, 166] · door Life cycle [284, 72, 436, 166] · door Change [514, 72, 666, 166] · door Configuration [744, 72, 896, 166] | tracker dots [170, 30, 370, 62] · door Documents [28, 76, 262, 132] · door Life cycle [278, 76, 512, 132] · door Change [28, 140, 262, 196] · door Configuration [278, 140, 512, 196] |
| b0–b3 one card | card: need [200, 190, 760, 330] · card: answer [200, 330, 760, 470] | card: need [28, 216, 512, 420] · card: answer [28, 436, 512, 606] |
| b3 «same», b4 pairs | left card [130, 190, 460, 440] · right card [500, 190, 830, 440] | upper card [28, 216, 512, 410] · lower card [28, 426, 512, 620] |

b0 SAY: "The exam likes to describe a need, and ask what serves it. So make two moves. First the family: a document, a life cycle, a change, or a configuration. Then the exact item. I'll describe a need, and you name what serves it, before I do."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «need» | a need | the card with "need" and a "?" | = |
| «two» | two moves | "1 family → 2 item" on the card | = |
| «document» | a document | door 1 to full | = |
| «cycle» | a life cycle | door 2 | = |
| «change» | a change | door 3 | = |
| «configuration» | a configuration | door 4 | = |
| «item» | the exact item | the card's lower half opens | = |
| «before» | before I do | the lower half shows "?" (drawn whole) | = |

b1 SAY: "Which switch port does this wall jack use? A document: the cable map. Two devices end up with the same address. Which record prevents that? A document again: IPAM. How much uptime did the provider promise? The SLA."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «jack» | this wall jack | card 1, a jack picture | = |
| «document» | a document | door 1 opens | = |
| «map» | the cable map | its icon and "cable map" | = |
| «same» | the same address | card 2: two PCs, one address | = |
| «IPAM» | IPAM | its icon and "IPAM" | = |
| «uptime» | uptime | card 3: a clock | = |
| «SLA» | the SLA | "SLA" (drawn whole) | = |

b2 SAY: "Which switches stop getting patches this year? That's life cycle: the end of support dates, in your inventory. An old router has to leave, without its passwords? Life cycle again: decommissioning. A change has to be reviewed, and possible to undo? Change management."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «patches» | stop getting patches | card 4: a patch and a calendar; door 1 closes | = |
| «life» | life cycle | door 2 opens | = |
| «support» | EOS dates | "EOS date · inventory" | = |
| «router» | an old router | card 5: a router and a truck | = |
| «decommissioning» | decommissioning | "decommissioning" | = |
| «reviewed» | reviewed | card 6: a ticket with a back arrow; door 2 closes | = |
| «management» | change management | door 3 opens; "change management" (drawn whole) | = |

b3 SAY: "Last night's change broke a switch, and you want yesterday back? The backup. Is this switch set up the way we agreed? Golden. Those two come from the same family, configuration, so listen for the word: then, or should."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «broke» | broke a switch | card 7: a switch and a back arrow; door 3 closes | = |
| «backup» | the backup | door 4 opens; "backup" | = |
| «agreed» | as agreed | card 8: a switch beside a star card | = |
| «Golden» | golden | "golden" | = |
| «same» | the same family | cards 7 and 8 side by side | stacked |
| «then» | then | "then" glows on card 7 (drawn whole) | = |
| «should» | should | "should" glows on card 8 (drawn whole) | = |

b4 SAY: "One last pair, because the word comes back next class. A baseline configuration is the approved settings. Baseline metrics are what normal looks like, measured over time. If the question talks about settings, it's golden. If it talks about measurements, it's the other one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «pair» | one last pair | two cards "baseline" side by side | stacked |
| «next» | next class | a "next class" tag on the second card | = |
| «settings» | approved settings | card 1: a star card, "configuration" | = |
| «metrics» | baseline metrics | card 2: "metrics" | = |
| «normal» | what normal looks like | a calm graph line in it | = |
| «golden» | it's golden | "= golden" on card 1 | = |
| «measurements» | measurements | "= chapter 3.2" on card 2 | = |
| «other» | the other one | the tracker's slot 5 fills (drawn whole) | = |

Motion: a card, a door, an answer, one at a time; the eight cards never stand together as a list. Phone: the need above, its answer under it.

### 20 · final — That Tuesday, again (`tuesday-again`, new; HqNight by day, Ticket `strip`, NightBoard)
Set from frame 1: the open's exact picture: HqNight by day, "9:58", the printer's dashed glyph upstairs, the lower lane empty.

**Boxes**

| state | desktop | phone |
|---|---|---|
| b0 | building [60, 92, 840, 424] · “Sunday” (920, 54) end · technician [56, 440, 116, 514] · ticket strip [130, 440, 900, 514] | building [24, 100, 516, 492] · “Sunday” (512, 54) end · ticket strip [28, 502, 512, 578] · technician [240, 584, 300, 648] |
| b1 | kept: building, “Sunday”, ticket strip | kept: building, “Sunday”, ticket strip |
| b2 | “what if” (40, 54) start · ticket strip [40, 440, 670, 514] · NightBoard card [688, 448, 900, 504] · kept: building, “Sunday” | “what if” (40, 54) start · NightBoard card [151, 588, 389, 644] · kept: building, “Sunday”, ticket strip |
| b3 (building at 10%) | habit 1–5 from [40, 190, 208, 350], 5 at a step of (178, 0) · “end dates”, “check the hash”, “second reader”, “save + back up”, “match golden” (124, 336), 5 at a step of (178, 0) | habit 1–5 from [28, 110, 512, 194], 5 at a step of (0, 96) · “end dates”, “check the hash”, “second reader”, “save + back up”, “match golden” (130, 158) start, 5 at a step of (0, 96) |
| b4 | slot 1–3 from [60, 444, 320, 508], 3 at a step of (290, 0) · kept: building, “Sunday” | slot 1–3 from [28, 502, 512, 542], 3 at a step of (0, 48) · kept: building, “Sunday” |

b0 SAY: "So let's play that Tuesday one last time. The same printer. The same technician. The same backbone. But this time, headquarters has a process."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Tuesday» | that Tuesday | the clock "9:58" pulses | = |
| «printer» | the same printer | the printer glyph glows | = |
| «technician» | the same technician | a person glyph in the lower lane | = |
| «backbone» | the same backbone | it glows | = |
| «process» | a process | a blank ticket strip beside the person (drawn whole) | = |

b1 SAY: "The ticket comes first. The risk line says, floor two's only way out. So nobody does it on a Tuesday at ten. It waits for Sunday. The reviewer reads the exact command, and writes in one missing word: add. The change runs, both tests pass, and floor two never notices."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «ticket» | the ticket | "CR-1042" types on the strip; the person steps out | = |
| «risk» | the risk line | the strip's line: "risk: floor 2's only way out" | = |
| «nobody» | nobody does it | the strip's edge glows amber | = |
| «ten» | not at ten | the clock turns to "10:00" and stays 1 s: floor 2 is lit | = |
| «Sunday» | Sunday | the clock turns to "Sunday" | = |
| «exact» | the exact command | the line changes: `… allowed vlan 70` | = |
| «add» | add | `add` writes itself in: `… allowed vlan add 70`, ringed | = |
| «tests» | both tests | "test 1 ✓ · test 2 ✓" | = |
| «notices» | never notices | floor 2 lit, the printer solid (drawn whole) | = |

b2 SAY: "And if the reviewer had missed it? Then you've seen that Sunday already. The test fails within a minute, and the backout plan brings the floor back. Either way, on Monday, the ticket answers the question that nobody could answer: what changed?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «missed» | had missed it | chip "what if"; the strip dims; floor 2 dims, amber | = |
| «minute» | within a minute | the strip's line "test 1 fails · 1 minute", amber | = |
| «backout» | the backout plan | "backout: 10, 20, 50"; floor 2 lights | = |
| «Monday» | Monday | the "what if" chip leaves; the clock "Monday" | = |
| «answers» | the ticket | the strip "CR-1042 · CLOSED" | = |
| «question» | the question | NightBoard's card "What changed?" beside it | under it |
| «changed» | what changed | its answer line, "next class" since Part 1, becomes "CR-1042" ✓ (sfx chime) (drawn whole) | = |

b3 SAY: "And none of that took better equipment. It took five habits. Know the end dates. Check the file before you trust it. Have somebody read the plan, with the way back in it. Save, and then back up. And compare with golden."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «equipment» | better equipment | strip and card leave; the building glows once, then fades to 10% | = |
| «five» | five habits | five empty cards | five rows |
| «dates» | the end dates | card 1: a calendar, "end dates" | = |
| «file» | check the file | card 2: a fingerprint, "check the hash" | = |
| «read» | somebody reads it | card 3: a person at a sheet, "second reader" | = |
| «way» | with the way back | a back arrow on the sheet | = |
| «Save» | save, back up | card 4: a disk, "save + back up" | = |
| «compare» | compare | card 5: a star, "match golden" (drawn whole) | = |

b4 SAY: "At the start of class, three things were missing. Now the plan is reviewed. It's tested. And there's a way back. That line isn't dangerous anymore. It's just a change."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | three things missing | the cards leave, the building returns; the open's three dashed slots | = |
| «reviewed» | reviewed | slot 1 "reviewed ✓", solid | = |
| «tested» | tested | slot 2 "tested ✓" | = |
| «way» | a way back | slot 3 "a way back ✓" | = |
| «line» | that line | the backbone glows, dots running | = |
| «just» | just a change | all three glow (sfx chime) (drawn whole) | = |

Motion: the open's picture, undisturbed; the payoff is a floor that stays lit. Phone: the building, one strip under it; then the five rows.

### 21 · next — The map, complete (`part-map` closing)
visual: as `map`, current 1, doneCues ['d1', 'd2', 'd3', 'd4', 'd5'], brightenCues { last0: 0 }, chapterPill { text: 'Both classes ✓', cue: 'ch', at: [690, 420], pAt: [270, 596] }, tags [{ text: 'next: how would you know?', cue: 'wrong1', out: 'quiz1', at: [690, 456], pAt: [270, 632] }, { text: 'quiz, then chapter 3.2', cue: 'quiz1', at: [690, 456], pAt: [270, 632] }].

b0 SAY: "Here's the map, complete. Last class was what you have. Today was how you change it: life cycle, updates, changes, configurations, and matching the need. That's both classes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «map→here» | the map, complete | the cards | = |
| «Last→last0» | last class | Part 1's card brightens | = |
| «have→have0» | what you have | Part 1's ticked items glow | = |
| «life→d1» | life cycle | item 1 ticks | = |
| «updates→d2» | updates | item 2 ticks | = |
| «changes→d3» | changes | item 3 ticks | = |
| «configurations→d4» | configurations | item 4 ticks | = |
| «matching→d5» | matching the need | item 5 ticks | = |
| «both→ch» | both classes | "Both classes ✓" (sfx chime) (drawn whole) | = |

b1 SAY: "So you can find everything, and you can change it without holding your breath. The next question is how you'd know that something's wrong before a user calls. That's the next chapter, right after your homework and the quiz."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «find→find1» | find everything | Part 1's card glows | = |
| «change→change1» | change it | Part 2's card glows | = |
| «breath→breath1» | without holding your breath | the "Both classes ✓" pill glows | = |
| «wrong→wrong1» | something's wrong | the tag "next: how would you know?" | = |
| «chapter→chapter1» | the next chapter | the tag glows | = |
| «homework→quiz1» | homework and the quiz | it becomes "quiz, then chapter 3.2" (drawn whole) | = |

Motion: one tick per cue. Phone: Part 2's card open; pill y 596, tag y 632.

### 22 · homework — Homework (`class-plan` homework)
rowCues ['p', 'l39', 'l40', 'quiz', 'next']; previewRows: true; labLabel: LAB_LABEL_3_1; pagesDesc [['Evening 1: p8–10', 'p'], ['Evening 2: p11', 'eleven3'], ['Evening 3: p12', 'twelve4']]; lineCues { l39: { desc: 'd39', opens: 'o39' }, l40: { desc: 'd40', opens: 'o40' }, next: { desc: 'monitoring5' } };
labDesc { 'ch3-1-the-change-window': 'Evening 1 · ticket + mistake', 'ch3-1-golden-and-retired': 'Evening 2 · audit, retire' }; rowDesc { l39: { d: 'Evening 1 · saves brightwater-3-1-change.pkt' }, l40: { d: 'Evening 2 · saves brightwater-3-1-golden.pkt' }, quiz: { d: 'Evening 3 · covers both classes', p: ['Evening 3 · covers both classes', '80% finishes the chapter'] }, next: { d: 'Network Monitoring Technologies', p: 'Network Monitoring Technologies' } };
phoneLabExtra { l39: ['saves brightwater-3-1-change.pkt', 'change1'], l40: ['saves brightwater-3-1-golden.pkt', 'golden3'] }; sub { d: 'Before the next chapter · about 2¾ hours, 3 evenings', p: 'About 2¾ hours · 3 evenings' }, subCue 'evenings0';
**footNotes** (one reminder at a time under the rows, as 2.4 Part 2; every phone line ≤ 40 characters):

| # | desktop | phone | cue | out |
|---|---|---|---|---|
| 1 | Write first: the risk, the test, the way back | Write first: risk, test, way back | before1 | next |
| 2 | IDF2SW asks for Lab 37's passwords: they're in the hints | IDF2SW's passwords are in the hints | hints1 | next |
| 3 | The sticky note: type it exactly as shown | Sticky note: type it exactly | exactly2 | next |
| 4 | Ping fails? Back out first, then fix it | Ping fails? Back out first | back2 | next |
| 5 | Still no reply? Wait 30 seconds and ping again | Still no reply? Wait 30 s, ping again | thirty2 | l40 |
| 6 | When reload asks to save, answer no | When reload asks to save, answer no | no3 | twelve4 |
| 7 | Before the quiz: skim the recaps on pages 1–7 | Before the quiz: skim pages 1–7 | recaps4 | next |
| 8 | Keep brightwater-3-1-golden.pkt: chapter 3.2's Lab 41 opens it | Keep …3-1-golden.pkt: Lab 41 opens it | keep | — (glowCue opens5) |

rowPulse { longest0: 'p', copy1: 'l39', passwords1: 'l39', sticky2: 'l39', fail2: 'l39', before2: 'l39', still2: 'l39', spanning2: 'l39', unsaved3: 'l40', plan3: 'l40', erase3: 'l40', warning3: 'l40', process4: 'p', eighty4: 'quiz', tells5: 'next', phone5: 'next' }.
Evenings (reading = the page's words ÷ 6,257 × 90, p2-numbers.py): evening 1 = pages 8–10 (≈ 24 min) + Lab 39 (55) ≈ 79; evening 2 = page 11 (≈ 8) + Lab 40 (50) ≈ 58; evening 3 = page 12 (≈ 8) + the quiz (≈ 20) ≈ 28; total ≈ 164 min = "about two and three-quarter hours".

b0 SAY: "That's today's class. Your homework is about two and three-quarter hours, so spread it over three evenings. Evening one is the longest. Read pages eight, nine, and ten: equipment, updates, and change management."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows' frame (all at 35%) | = |
| «hours→hours0» | two and three-quarter hours | the header's hours glow | = |
| «evenings→evenings0» | three evenings | the sub "about 2¾ hours, 3 evenings" | = |
| «longest→longest0» | the longest | the pages row glows | = |
| «eight→p» | pages 8, 9, 10 | the pages row lights, "Evening 1: p8–10" | = |

b1 SAY: "Then Lab thirty-nine, The Change Window. It takes about fifty-five minutes, and it opens the file from Lab thirty-eight. Save a copy as brightwater three dash one dash change. Write the whole request before you open a command line. And IDF2SW still asks for the passwords from Lab thirty-seven. They're in the hints."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-nine→l39» | Lab thirty-nine | the Lab 39 row | = |
| «fifty-five→d39» | 55 minutes | "~55 min · Evening 1 · saves brightwater-3-1-change.pkt" | "~55 min · Evening 1 · ticket + mistake" |
| «opens→o39» | opens Lab 38's file | "opens brightwater-3-1-docs.pkt" | = |
| «copy→copy1» | save a copy | the row pulses | = |
| «change#2→change1» | …change | the file name glows | third line "saves brightwater-3-1-change.pkt" |
| «before→before1» | before the command line | footNote 1 | = |
| «passwords→passwords1» | the passwords | the row pulses | = |
| «hints→hints1» | in the hints | footNote 2 (drawn whole) | = |

b2 SAY: "When you get to the sticky note, type it exactly as the lab shows it, and watch the ping fail. Then go back first, before you try to fix it. If the ping still times out, give it thirty seconds, and ping again. That's spanning tree, not a typing mistake."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «sticky→sticky2» | the sticky note | the Lab 39 row pulses | = |
| «exactly→exactly2» | exactly as shown | footNote 3 | = |
| «fail→fail2» | the ping fails | the row pulses | = |
| «back→back2» | go back first | footNote 4 | = |
| «before→before2» | before you fix it | the row pulses | = |
| «still→still2» | still times out | the row pulses | = |
| «thirty→thirty2» | thirty seconds | footNote 5 | = |
| «spanning→spanning2» | spanning tree | the row pulses | = |

b3 SAY: "Evening two: page eleven, on configurations. Then Lab forty, about fifty minutes, in Lab thirty-nine's file. Save a copy first, ending in golden. You'll leave one line unsaved and catch it, run the audit, write an upgrade plan, and erase OldSW. One warning: when it reloads, it may ask you to save. Say no, or you'll undo the erase."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eleven→eleven3» | page eleven | "· Evening 2: p11" types | = |
| «forty→l40» | Lab forty | the Lab 40 row | = |
| «fifty→d40» | 50 minutes | "~50 min · Evening 2 · saves brightwater-3-1-golden.pkt" | "~50 min · Evening 2 · audit, retire" |
| «file→o40» | Lab 39's file | "opens brightwater-3-1-change.pkt" | = |
| «golden→golden3» | …golden | the file name glows | third line "saves brightwater-3-1-golden.pkt" |
| «unsaved→unsaved3» | one line unsaved | the row pulses | = |
| «plan→plan3» | an upgrade plan | the row pulses | = |
| «erase→erase3» | erase OldSW | the row pulses | = |
| «warning→warning3» | one warning | the row pulses | = |
| «no→no3» | say no | footNote 6 | = |

b4 SAY: "Evening three: page twelve, which matches each need to its document or process. Then skim the recaps on pages one to seven, because the quiz covers both classes. Then take it. Eighty percent, and chapter three point one is done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twelve→twelve4» | page twelve | "· Evening 3: p12" types | = |
| «process→process4» | its document or process | the pages row pulses | = |
| «recaps→recaps4» | skim the recaps | footNote 7 | = |
| «quiz→quiz» | the quiz | the quiz row lights, "covers both classes" | = |
| «Eighty→eighty4» | eighty percent | the quiz row pulses | = |

b5 SAY: "Keep the file Lab forty saves, because the next chapter's first lab opens it. Next class is chapter three point two, monitoring: how a network tells you that something's wrong, before anybody picks up the phone. I'll see you there."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Keep→keep» | keep the file | footNote 8 | = |
| «opens→opens5» | Lab 41 opens it | it glows | = |
| «Next#2→next» | next class | the "Next class: chapter 3.2" row | = |
| «monitoring→monitoring5» | monitoring | its description types | = |
| «tells→tells5» | tells you | the row pulses | = |
| «phone→phone5» | the phone | the row pulses | = |

Motion: one row and its lines at a time, plus one reminder. Phone: each lab row = label + three lines, all ≤ 40 characters.

## Class plan rows
Learning path: Part 1's PATHS block. Intro and homework visuals are in scenes 4 and 22; labels come from `LAB_DESC_3_1` / `LAB_LABEL_3_1`.

| Row | Lab | Time | Opens (made by) | Saves | Opened later by |
|---|---|---|---|---|---|
| Part 1 homework | Lab 38 "Draw It Three Ways" | 50 min | brightwater-2-4-healthy.pkt (Lab 37) | brightwater-3-1-docs.pkt | Lab 39 |
| Part 2 homework | **Lab 39 "The Change Window"** | 55 min | brightwater-3-1-docs.pkt (Lab 38) | brightwater-3-1-change.pkt | Lab 40 |
| Part 2 homework | **Lab 40 "The Golden Standard and a Retired Switch"** | 50 min | brightwater-3-1-change.pkt (Lab 39) | brightwater-3-1-golden.pkt | **Lab 41** (chapter 3.2) |

- **Evenings:** 1 = pages 8–10 + Lab 39 (≈ 79 min) · 2 = page 11 + Lab 40 (≈ 58) · 3 = page 12 + the quiz (≈ 28); total ≈ 164 min. Page order and lab order agree, and each lab comes after every page it uses (Lab 39: page 10; Lab 40: pages 8, 9, 11).
- **Lab pointers inside class:** Lab 40 at retire b10, rollout b3, running b6, audit b0. Lab 39 is named in the plan and the homework only: ticket to replaces IS its story, and saying so would give away the note.

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** eol b6 → b7: "Replace it now, plan it, or leave it?" `predict: { id: 'g1-eol', q: 'The vendor stops selling your core switch this year. Support ends in four years. What do you do this year?', options: ['Replace it now', 'Plan and budget the replacement', 'Wait until it fails'], answer: 1, reveal: 'End of life is not end of support. It still gets patches, so record both dates and budget a year or two ahead.' }`
- **G2** window b4 → b5: "What's your next move?" `predict: { id: 'g2-backout', q: 'The test failed and the floor is down. What do you do first?', options: ['Find out why the trunk failed', 'Try a better command', 'Put back what was there before'], answer: 2, reveal: 'Backout first. Restore the old list, test, and be curious afterwards.' }`
- **G3** running b2 → b3: "What happened?" `predict: { id: 'g3-unsaved', q: 'A port was moved in March. After a power cut in May, it has its old VLAN again. Why?', options: ['The change was never saved to startup', 'The golden configuration was applied', 'The power cut damaged the switch'], answer: 0, reveal: 'The change lived only in the running-config, in memory. At start the switch reads the startup-config.' }`
- No fourth guess: retire b0's, steps b2's ("do we use the broken part?" → "Say ours scores an eight, and we do use it"), replaces b0's and b2's, and types b0's questions are answered in the same beat; which b1–b3 answers each need itself.
- **Praise names the method:** which date had arrived (eol b7); which copy survives a restart (running b3); going back first is explained when it is answered (window b5) and praised once it has worked (window b6).
- **Mix-ups named first:** hardware first (open b2), EOL sounds final (eol b1), unplug and recycle (retire b0), only one thing to erase (retire b4), delete the inventory row (retire b8), install tonight (steps b0), a hash "changes a little" (hash b2), a match means good software (hash b4), "it adds" (replaces b1), typing it again with add (replaces b2), every change needs a meeting (types
  b0), emergency = no paperwork (types b3), backup = golden (versions b5), "it works" = finished (running b1), startup = a backup (running b5), different = wrong (audit b4), two baselines (which b4).
- **What to memorize, with an aid:** store first, help last (eol b3); ticket, copy, erase, remove, recycle (retire b9); clear, purge, destroy (retire b5); now, then, should (versions b5); five before the keyboard, three after (replaces b7); is it recorded? (audit b4); asking / doing (types b6). **What can wait:** the numbers of the eight update steps ("Learn the order", steps b1), restore practice (recipes b3, chapter 3.3).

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
| A count spoken is the count drawn | 4 bars, 7 records, 5 words, 8 stones, 8 stamps, 2 tests, 6 checklist lines, 5 habits: all fixed in the specs |
| Overstatements | "many outages", "usually continue", "often", "Most people", "a second person often can"; hash b4 says what a match doesn't say; types b1 "still gets a ticket" |
| A term before it's explained | vulnerability is used after Part 1's flaw scene and shown as a hole (eol b4); "change request" gets its sentence in retire b2; vulnerability, CAB, backout, drift, startup at first use; "maintenance window" recalled from Part 1 (rollout b1), explained in ticket b7 |
| A question asked for several cases is answered for all | G1's and G2's three cards are each resolved; open b4's three slots fill in final b4; ticket b2's four labels all fill |
| Text-only scenes | every row has its object: glyph, card, chip or person; the one table scene (which) shows one pictured card at a time |
| An analogy's limit must add clarity | recipes b1's limit IS the exception rule of audit b4; the guest list (replaces) needs no limit line because the door is the trunk |
| Moving chips over labels; dashed outlines through text | chips ride the trunk, whose label sits above it; dashed slots are empty until their text arrives |
| A tool or a scene described as something it isn't | Lab 40's learner PLAYS the careless tester (running b6, homework b3); two passwords hints and the reload question are warned about in the homework |
| Homework in Packet Tracer's names | OldSW, Printer2, Floor2PC, MonitorServer, "startup-config" and "vlan.dat" as the lab shows them |
| Beats over 24 s hide two ideas | none over 65 words; the payoff is two scenes (what you do, then why) |

## Motion plan check (counted by check.mjs)
| Check | Result |
|---|---|
| Longest run of words without a cue | 15 (≈ 5.9 s); every scene under 6 s |
| Cues in the last four words | all drawn whole |
| Beats over 65 words | 0 (longest 62) |
| Phone subtitle blocks over 38 characters | 0 |
| Drawings and text colliding, or near an edge | 0 in 107 states × 2 frames, 2,742 boxes (v2p2/boxes.py) |
| Scenes whose main object only appears as text | 0 |

## Pronunciation watch-list (this part's words; phonemize each in its sentence)
"E O L", "E O S", "C V S S", "V P N", "S N M P", "I D" (digital I D), "I O S image", "SHA two fifty-six" ("shah"), "C R ten forty-two", "vlan dot dat", "SW1" ("switch one"? check: the kit may spell S W), "OldSW" ("old switch"), "IDF2SW", "Printer2", "Floor2PC", "MonitorServer", "BPDU guard", "PortFast", "the CAB" ("cab"), "IPAM", "running-config" /
"startup-config" (one token each: check the hyphen doesn't add a pause), "switchport trunk allowed vlan add seventy", "two A, zero seven", "live switch" (the adjective), "lives" / "live" inside the same switch (the verb, running b5), "use" (verb), "read" (present tense only: retire b4 "can still read", replaces b5 "can read it"), "minute", "decommissioning", "licenses", "recycler", "finding", "twelve two fifty-five" (with a small pause between the parts), "two-seventeen", "ten dot sixty-one dot seventy dot twenty-one" (one number run: the subtitle must not split it), "OldSW: the original clinic's spare".

## Component changes (shared code)
- **np-1-2 Glyph:** four additive kinds (`calendar31`, `update31`, `ticket31`, `golden31`). No existing kind changes; no teach.js change (labLabel, phoneLabExtra, footNote, pagesDesc exist).

## Requests to Part 1
R1–R5 of v1 are in the shared specs (SmallNet `trio` / `pane` / `door` / `dropped`, Ticket `full` / `slim` / `strip` with square stages, HqNight `clock` / `printer` / `idfDot` / `cut`, ConfigCard `rise` / `star`). Still open, all additive:
- **R7 · Ticket `strip`: a `box` override.** final b2 needs it shorter so NightBoard's card fits beside it: desktop [40, 440, 670, 514] with the card at [688, 448, 900, 504]; phone strip [28, 502, 512, 578] with the card under it at [151, 588, 389, 644]. final b0–b1 use desktop [130, 440, 900, 514] (a person stands at its left).
- **R9 · SmallNet on phones, chips past the door** (replaces b0, b2–b4): four chips on the far side stand 2 × 2 in [296, 144, 362, 204], because the half trunk is 90 units long.
- Already in Part 1's specs and used as they are: NightBoard `single` with `at` (final b2), SmallNet `dark { dot: 0 }` (window b3), the phone queue at the door (x 232, going up), exam pins `at: 'bottom'`.

## For the build (checks the plan can't settle)
1. **Lessons file:** ch-3-1b-lesson.js imports `CHAPTER_3_1_MAP`, `LAB_DESC_3_1`, `LAB_LABEL_3_1` from ch-3-1-lesson.js; generated from this plan (SAY word for word, cues from the tables, G1–G3, four pins: eol b8, rollout b5, types b7, recipes b4).
2. **Build order:** np-3-1.js (Part 1) frozen first; then ServiceBars, EightRail, HashTool, StagePics, ListPic and TwoStores, each linted alone in every state of its Boxes table; then the scenes.
3. **Reset table (stale states).** The Boxes tables say what is on screen in each state: whatever isn't listed is at 0. The easy ones to miss: open b2 «hardware» both text lines; b4 «broken» the ✕. eol b4 «second» shop and phone; b5 «paper» the b4 pictures (the "what if" chip stays until b6 «selling»). retire b2 «one» the wall folds to a pill, back at b6 «four»; b3 «three» ticket, new switch,
   server; b7 «Firewall» the safe; b9 «five» the truck and slips. steps b2 «score» both sheets. hash b0 «Two» the CoreSW icon; b3 «vendor» both codes and the tool. rollout b1 «plan» the bench; b2 «flash» card and server; b3 «deploy» everything. ticket: each stage's cue clears the last picture. window b2 «covering» the note; b4 «next» command and ping lines; b5 «guess» card B;
   «fifty» all red; b6 «ping» the backout row. replaces b0 «curious» the shelf; b2 «first» the replay tag; b4 «other» the command card; b5 «earlier» net and clipboard; b7 «split» the ticket. types b4 «request» lanes 2–3; b5 «becomes» the vet; b6 «asking» the patch picture. versions b3 «storm» the overlay; b5 «trap» NightBoard's card; «three» the trap line; b6 «new» the crooked lines.
   running b1 «finished» the person; b3 «saved» the covers; b4 «storm» MonthLine and PC, «cure» the cloud; b5 «backup» the command card; b6 «forty» the slim card. audit b2 «matters» the LabStrip; b3 «gap» the port demo; b4 «different» rows 1–5 fold; b5 «fix» they return; b6 «one» all. recipes b1 «limit» all but the plate; b3 «try» people and building. final b2 «Monday» the "what if" chip; b3 «equipment»
   strip and card, building to 10%; b4 «three» the habits.
4. **Lint targets:** the pane pictures of ticket b1, b5 and b6 on phones; ListPic's string over the door; the four chips 2 × 2 on the phone; TwoStores' "≠" pill over both compartments; types' phone cards (three fixed lines); audit b4's five mono rows on the phone (pitch 34); final b3's rows against the 10% building.
5. **Stillness:** glow-only cues that may need a second mover if the scan flags them: eol b4 «second», window b4, versions b4, homework b2 «fail», «before», «still» (the footNotes now move under them).
6. **C2 check:** search every frame before window b2 for the readable command.

## Self-check against the build rules (docs/video-build-standard.md)
| Rule | Status |
|---|---|
| What → how → Brightwater example → second angle → why, for every major idea | ✓ EOL/EOS (bars, aid, flaw after support, audit, G1); hash (tool, one bit, compare, limit); a change (eight stages on CR-1042, the failure, the routes); replaces (guest list, chips, the reviewer); three configs (cards, kitchen); running/startup (March–May, the storm, Lab 40) |
| Teacher voice; mix-ups first; memorize + aid; what can wait; ≤ 3 guesses answered next beat | ✓ (Predicts) |
| Class framing: map, plan, homework with every lab's number, name, file, time, save, next class | ✓ scenes 3, 4, 21, 22 |
| Facts match chapter and labs | ✓ numbers table; P2-1 … P2-7 |
| Everything said is drawn; nothing before its word | ✓ one row per claim; C2 |
| At most one table scene, a picture per row | ✓ which |
| No quiet stretch ≥ 6 s | ✓ (longest run 15 words) |
| Red / amber / neutral | ✓ C1 |
| Phone line for every beat, ≥ 19 units, ≥ 24 from the edges | ✓ phone column; every drawing and text has a phone box |
| Cue keys scene-scoped; sfx on cue keys | ✓ check.mjs, parse.mjs |
| Quiz coverage | ✓ Quiz map |

## Review log
### v2, 2026-12-26 (round 1: SME, teacher, blind beginner, motion, phone)
**For the other part**
- No shared card text, number or hand-off line changed. Map recap chips are still '2A-01 → Fa0/1', '99.9% ≈ 43 min', '−67 dBm'; NightBoard's texts are Part 1's four, and this part closes cards 2 and 4.
- Two small needs left, R7 and R9 (additive). Two lines of this part lean on Part 1: the storm's switch came back "with settings missing" (running b4), and the practice manager (ticket b2).
- NightBoard's cards 2 and 4 start here on "next class", as Part 1's `final` leaves them, and get their answers.
- Alignment list: row 6's image is 12.2(55) here too; please add P2-8 (Lab 40 step 3's reason for "standard change").

**Must-fixes → what changed**
| Review | Finding | Change |
|---|---|---|
| SME M1 | one ping can't show that the change worked | two tests: ticket b4, window b3 ("the first test"), replaces b4, final b1 |
| SME M2, beginner 2 | records lost "with" the gateway | open b1 "can't reach its gateway, or the clinic's records"; two requests stop at the same ✕ on the backbone |
| SME M3, phone M9 | "clear every record" of OldSW | retire b10 "work through every record that mentions it"; b8 keeps the inventory row, marked retired |
| SME M4 | Printer2 works though IDF2SW has no VLAN 70 | step 4 on the ticket; replaces b4: VLAN 70, its end of the trunk, the printer's port, and the whole address 10.61.70.21 |
| SME M5 | the CAB "looks at" changes | "reviews and approves" (ticket b6) |
| SME M6 | drift too narrow | "a difference from the standard that nobody recorded" (audit b3, pin recipes b4) |
| SME M7, teacher M9 | the old backups still hold the secrets | retire b6: the last copy and two older ones go into a safe |
| SME M8 | "first four" not true as said | "before that file goes on any switch, even a spare" (steps b1), gate text to match |
| SME M9 | British words | trash, right away, memory aid; none left |
| Teacher M1 | "type it again with add" never refuted | replaces b2 plays it: nothing comes back, 10 / 20 / 50 are gone from the list |
| Teacher M2, beginner 1 | did Tuesday happen? | ticket b1 rewinds aloud and on a clock; window b3 "in our Tuesday story" |
| Teacher M3 | "do we use it?" left hanging | steps b2: a score of eight, in use, so soon but not tonight |
| Teacher M4, beginner 3, motion M6 | eight stages never said together; two lists of eight look and sound alike | replaces b7 (five before, three after); round stones and a file vs square stamps and a ticket; "step" vs "stage"; ticket b1 says which list is for what |
| Teacher M5 | wrong reason for "standard change" | audit b5: "the board has already approved the procedure" |
| Teacher M6 | the open's cards never collected | final b4 fills the three slots; b2 closes "What changed?" |
| Teacher M7, beginner 4 | "why" and "who" promised, never filled | ticket b2: a network of their own; the practice manager |
| Teacher M8 | eol b3 waves off "end of sale" | b3 names it and warns about vendors' E O S |
| Beginner 5 | SW1's dates don't add up | support ends this May, ordered in January, it's March now |
| Motion M1, phone M1 | the clipboard covers the switch, the PC, the printer | desktop [400, 258, 612, 426], phone [40, 242, 274, 428]: free places under the trunk; nothing it talks about is behind it |
| Motion M2, phone M2 | the building doesn't fit beside the rail | no building before rollout b3; bench with eight windows, then ticket / drawer, then HqNight at its one place; RailSlim + one chip |
| Motion M3, phone M3 | the reveal contradicts itself; no lanes on the phone | gray cover over bars, uncovered only in window b2; chips' story b3 «cut» → b5 «fifty»; two bands + the card, never three |
| Motion M4 | half an empty desktop in audit | IDF2SW's front lights each part as it is named; its own lines type in b2 |
| Motion M5 | the ticket overflows | Ticket `full`, a row budget of 7, folded rows |
| Motion M7, phone M6 | seven cards where the next beats need the stage | the wall folds to a pill b2–b5; big single objects on the phone; stacked five words |
| Motion M8 | no room for the time arrow | date words above the chart, only arrow + one picture below |
| Motion M9 | open's lane overloaded | one thing at a time: card → chips → card + people → cells → slots |
| Motion M10, phone M8 | glow-only homework; instructions never written | eight `footNotes`; next b1's tags change |
| Motion M11 | no place for final's ticket; habits on the building | `strip`; the clock turns three times, each on its word; building at 10% under the habits |
| Motion M12 | the guess given away; three things in one lane | covers on both cards in running b2; slim card, tag and LabStrip follow each other |
| Motion M13, phone M7 | NightBoard on the golden card | desktop [374, 446, 586, 502], phone rows end y 514 and the card starts y 552; "backup ≠ golden" takes the same place |
| Phone M4, M5 | gate text and CVSS label have no room | horizontal gate y 144–150 with its text at y 172; "critical 9.0–10" ends at x 512 |
| Phone M9 | Lab 40 described as something it isn't | running b6, homework b3: you type the line yourself, then find it |

**Main job of the round (motion + phone): boxes.** Every drawing and every text of the 17 new scenes now has a box on both frames, checked against each other (107 states, 2,742 boxes, 0 problems).

**Should-fixes not taken, or taken another way**
- Door at CoreSW's end of the phone trunk (phone M1): kept in the middle, where Part 1's `door` is drawn; the queue goes up on its left and the far side stands 2 × 2.
- "Who" = second-floor staff / office manager (SME S16, beginner 4): the practice manager, who is already in Part 1.
- "The window's still open, and the reviewer agrees" (beginner 12): not added; the added word goes through the reviewer in replaces b5, and window b6 already ends on service first, reasons second.
- "Nobody had ever saved it, so it came back with nothing" (beginner 3, teacher S14): against lead decision 2; "some of its changes had never been saved".
- A baseline of times and an SLA sentence in types b6 (beginner 2, teacher S8): one line instead, "your team promised … you're the provider".
- MonitorServer as a labeled shelf line in versions (motion 28): kept as a small icon; the box check shows room for it.
- The kitchen cut entirely (teacher S1): cut from three beats to two, because its limit teaches the approved exception a second way.

### v1, 2026-12-26
Draft (planner).
