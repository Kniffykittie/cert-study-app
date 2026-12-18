# Network+ 1.7 IPv4 Addressing and Subnetting, Part 3 "Subnetting workout" — video plan

Status: **APPROVED 2026-12-18 — v3 (all five reviewers APPROVE / APPROVE WITH CHANGES in the confirmation round; every
required change applied, see Review log)** · Standard: docs/video-build-standard.md · Model:
docs/video-plans/network-plus-1-6.md (APPROVED v3, built and shipped) and the two-part docs/video-plans/network-plus-1-4.md,
with every lesson in their Review logs and in docs/video-review-panel.md applied up front (see "Lessons applied").
Sister plans written at the same time: **Part 1** docs/video-plans/network-plus-1-7.md (holds the shared chapter map
CHAPTER_1_7_MAP, the full learning path, the shared np-1-7.js drawings and the subnetting pronunciation watch-list) and
**Part 2** docs/video-plans/network-plus-1-7b.md. **Reconciled with both (v1.1):** every drawing more than one part
uses, the chapter map, the learning path, the class-plan options, the cue-key convention and the one chapter/lab
alignment list are specified ONCE in Part 1's file; this plan uses those names (Review log v1.1 lists what changed here).

## Goals
- This part is a **worked-examples video**: it teaches no new concept. Its job is speed and certainty on the exam's
  subnetting questions, using only tools Parts 1 and 2 taught (host bits, borrowed bits, the block size, the nine mask
  values, powers of two, the boundary rule, the summary rule). It covers two pages:
  - page 11 **`patterns`** "Subnetting workout: every exam pattern": all ten patterns, each worked as the page works it,
    with every number shown; plus the page's powers-of-two extension (2^13–2^16), its subnet-zero note and its try-it.
  - page 13 **`compare`** "Quick reference and look-alikes": the special-ranges table, the five-step method, the seven
    look-alike pairs.
- Official leaf bullets (objective 1.7, src/data/guides/network-plus/objectives.js): this part TEACHES none for the first
  time (they are Part 1 and Part 2's), but it exercises **CIDR** (prefix lengths on every card; summarization in pattern
  9), **VLSM** (pattern 10 places a subnet in the VLSM plan's leftover space), **RFC1918** (pattern 3's 172.16–172.31
  explanation; the quick reference), **APIPA** and **loopback/localhost** (quick reference) and **Class A–E** (pattern
  8; the quick reference). The objective's "given a scenario" verb is the point of the whole video.
- "Almost nothing new" (teacher NICE): the two small facts this part adds are the subnet-zero note (p6 pin) and the
  gap-in-the-ones check for a mask (p4); both are the patterns page's own.
- Every pattern scene follows one shape (the brief's): **setup → the three numbers (h, b, block) → answer → a near-twin
  "your turn"**. Every twin is a NEW problem (not on the page, in the page checks, in the quiz, in the drills or in the
  pretest) and every number in it was checked with Python's `ipaddress` module (see "Addresses and numbers").
- Quiz: the chapter quiz is this part's last homework row and covers the whole chapter (28 items). The pattern-style
  items (Q23–Q28 are tagged page `patterns`, and Q1, Q2, Q3, Q10, Q11, Q12, Q18, Q21 are worked with the same tools) are
  each answerable from a beat here (Quiz map). The pages' own checks (4 on `patterns`, 1 matching on `compare`) and the
  page drills (patterns try-it, compare's two drills) are mapped too.
- Labs: none in this part's homework. Labs 20–22 come BEFORE this video on the learning path (Part 2's homework), so the
  class plan shows them done. Two patterns call back to them by number: pattern 9 (Lab 22, North's /22) and pattern 10
  (Lab 21's leftover space, which Part 2's boundaries b8 already placed, so the card is a recall at speed; its twin
  lands exactly on the block chapter 2.2's Lab 29 later uses for management).

### Quiz map (every pattern-style item → the beat that teaches its answer)
Item numbers are the order in `QUIZ` (src/data/guides/network-plus/ch-1-7-practice.js, from line 414; v2 renumbered from
the file itself, SME S14: v1.1 had Q17–Q28 shifted).
| Item | Question (short) | Answer | Taught here | First taught |
|---|---|---|---|---|
| Q1 | network of 172.16.45.200/20 | 172.16.32.0 | p2 b3–b5 (block in the 3rd octet, count, network = copy · block start · 0); ready check 1 | Part 1 (network-broadcast) |
| Q2 | usable hosts in a /22 | 1,022 | p1 b3 (2^10 − 2 = 1,022 for /22) | Part 1 |
| Q3 | mask for 14 hosts, none left over | 255.255.255.240 | p10 b1 (h = 4 → 14 usable → /28; 12 devices + the router = 13 needs the same) + toolkit b7 (the nine mask values: four ones = 240) | Part 2 (subnetting) |
| Q10 | broadcast of 192.168.50.100/28 | .111 | p5 b2 (broadcast = next block − 1) + toolkit b4 (block = 256 − mask octet) — also compare drill 1 | Part 1 |
| Q11 | /24 into /28s, how many | 16 | p6 b1 (2^b with b = new − old); p6 b5 (count without listing) | Part 2 |
| Q12 | /21 as a mask | 255.255.248.0 | p2 b1–b2 (21 = 8 + 8 + 5 → 248) | Part 1 |
| Q18 | same subnet as 172.16.40.140/26 | .190 | p2 b4 (which block) + p5 b4 (only the block's first and last are reserved); toolkit b5 (/26 blocks .128–.191) | Part 2 (scenarios) |
| Q21 | 255.255.255.192 as a prefix | /26 | p4 b1 (count the ones) and b7 (192 = two ones); toolkit b4 (/26 = 255.255.255.192) | Part 1 |
| **Q23** | broadcast of 10.20.37.5/21 | 10.20.39.255 | **open + p2 b6** (this exact card) and final b1 | — |
| **Q24** | /20s from 172.16.0.0/16, hosts each | 16 of 4,094 | **p6 b1–b2** (this exact example; the "16 of 4,096" trap named in p6 b2) | — |
| **Q25** | summary of 10.8.32.0–10.8.47.0 | 10.8.32.0/20 | **p9 b1–b2** (16 networks → /20; first third octet a multiple of 16) | — |
| **Q26** | valid mask | 255.255.252.0 | **p4 b3–b4** (one of the nine; 250 and "zeros then 255" are invalid) | — |
| **Q27** | class B 172.16.0.0 with 255.255.255.0 | 256 subnets | **p8 b1** (this exact example) | — |
| **Q28** | 12 addresses in free space .228–.255 | .240/28 | **p10 b1–b4** (this exact example, with the .228 and .224 traps; b1 counts the router: 12 + 1 = 13 ≤ 14) | Part 2 (boundaries b8, Lab 21's imaging room) |
| Other quiz items (Q4–Q9, Q13–Q17, Q19, Q20, Q22) | RFC1918, APIPA, loopback, classes, VLSM, /30, summarization benefit, scenarios | — | quickref b1–b2 recalls the ranges and classes; taught in Parts 1–2 | Parts 1–2 |
| Check `patterns` 1 | smallest prefix for 700 hosts | /22 | p1 b3 (1,000 → /22; 2^9 − 2 = 510 too few) | — |
| Check `patterns` 2 | network of 10.44.130.9/18 | 10.44.128.0 | p4 b7 (the /18 twin: block 64 in the 3rd octet, 0/64/128/192) | — |
| Check `patterns` 3 | 5 equal subnets of ≥ 28 hosts from a /24 | 255.255.255.224 | p7 b1–b2 (subnets first, then check hosts) | — |
| Check `patterns` 4 | 172.20.63.255 with 255.255.240.0 | the broadcast | p5 b1–b2 (work out the block; this address is the broadcast) | — |
| Check `compare` (matching) | 169.254/16, 127/8, 172.16/12, 224/4 | APIPA, loopback, RFC1918, class D | quickref b1–b2 | Part 2 |
| Drill `patterns` try-it | broadcast of 172.18.45.200 mask 255.255.240.0 | 172.18.47.255 | p4 b1–b2 (dotted mask → prefix → card two) | — |
| Drill `compare` 1 | network of 192.168.50.100/28 | .96 | p2 b4–b5; toolkit b5 | Part 1 |
| Drill `compare` 2 | 25 hosts, least waste | /27 | p1 b5 (count the router: a /27 holds 30) | Part 2 |
| Pretest 2, 5 | /26 hosts; network of 192.168.10.77/27 | 62; .64 | toolkit b1 (/26 → 62); p2 method | Part 1 |
Nothing in the pattern items is reading-only. The reading-only extras are named in "Coverage".

### Coverage (both pages → scenes)
- `patterns`: powers 2^13–2^16 → toolkit b6 · Pattern 1 → p1 · Pattern 2 (incl. 172.30.200.9/19) → p2 · Pattern 3 (incl.
  172.16.0.0/12 and 100.64.0.0/10, /16 with no block) → p3 · Pattern 4 (dotted mask, invalid masks, the nine values) → p4 ·
  Pattern 5 → p5 · Pattern 6 (incl. listing, the /23 count, /26s in a /22, the subnet-zero note) → p6 · Pattern 7 (both
  versions) → p7 · Pattern 8 → p8 · Pattern 9 (shortcut, 192.168.16.0/21, 172.16.8.0/21, 10.1.1–4 not clean) → p9 ·
  Pattern 10 → p10 · try-it drill → mapped (p4) · recap → final b2.
- `compare`: special ranges (all nine rows) → quickref b1–b2 · five-step method → quickref b3 (and the toolkit's three
  numbers) · seven look-alikes → quickref b4–b5 · the two drills → mapped · recap → quickref, final.
- Reading-only (named at most): pattern 2's second example's host count (8,190) and its first/last usable addresses;
  pattern 6's /23 list (172.16.0.0/23, 172.16.2.0/23…) and the first /23's range (172.16.0.1–172.16.1.254); class E's
  "255.255.255.255 = limited broadcast" note in the ranges table; pattern 9's 172.16.8.0/21 example left to the page (192.168.16.0/21 is
  the one worked); the documentation ranges' three numbers are on screen in quickref b2, spoken as "the three documentation
  ranges, like the two oh three block our labs use" (v2, beginner S13). None is a quiz answer.

## Length
Counted by script from the SAY lines below (method in "Motion plan check"):
- **≈ 4,558 words** (v3; v2 4,551, v1.1 4,555), 19 scenes, 135 beats → ≈ 30.4 min at the 150 wpm planning rate; at the Heart voice's
  ≈ 170–180 wpm (the brief's rate; 1.5 recorded ≈ 162 wpm with pins) **≈ 26–28 min recorded**.
- **One video, Part 3 of 3**, under the ~40-minute ceiling. The length is the teaching: ten patterns, each with a worked
  example, a twin and a spoken answer, at a deliberately slow pace (every block count spoken tick by tick). Spoken
  addresses are long ("one seventy-two dot thirty dot two twenty-three dot two fifty-five" is ten words), which is why
  this part reads more words per idea than 1.6.
- Head-room: up to ≈ 6,800 words this stays under 40 minutes. If the panel asks for more, it should go into the twins'
  answers (slower), never into new content.
- No spoken durations for the video (the map shows the recorded minutes on screen); no lab times (no labs in this
  part's homework).

## Addresses and numbers (one source of truth: the chapter, the labs and the checks below)
Worked examples are the page's own (src/data/guides/network-plus/ch-1-7.js lines 399–492, 542–620). Twins are new.
Every row was computed with Python's `ipaddress` (scratchpad l17c/check.py; output reproduced in the "Checks run" list).
| Scene | Problem | Answer (what the video says and draws) | Source |
|---|---|---|---|
| open, p2, final | 10.20.37.5/21: network, first, last, broadcast | mask 255.255.248.0 · block 8 in octet 3 · 37 in 32–39 · network 10.20.32.0 · first 10.20.32.1 · last 10.20.39.254 · broadcast 10.20.39.255 · h = 11 → 2,046 hosts | page P2 (= quiz Q23) |
| toolkit | 192.168.10.0/24 into /26s | b = 2 → 4 subnets · h = 6 → 62 hosts · mask 255.255.255.192 · block 64 · starts .0 .64 .128 .192 | subnetting page |
| p1 | 500 hosts · 1,000 hosts · 30 PCs + router | h = 9 (2^8 − 2 = 254 ✕, 2^9 − 2 = 510 ✓) → /23 255.255.254.0 · h = 10 (1,022) → /22 255.255.252.0 · 31 addresses: /27 = 30 ✕ → /26 = 62 | page P1 |
| p1 twin | 3,000 hosts on one subnet | 2^11 − 2 = 2,046 ✕ · 2^12 − 2 = 4,094 ✓ · h = 12 → /20 · 255.255.240.0 | NEW |
| p2 | 172.30.200.9/19 | 255.255.224.0 · block 32 · 200 in 192–223 · network 172.30.192.0 · broadcast 172.30.223.255 · 8,190 hosts (screen only) | page P2 |
| p2 twin | 10.60.93.14/22: network, broadcast | 255.255.252.0 · block 4 · 93 in 92–95 · network 10.60.92.0 · broadcast 10.60.95.255 · first .92.1, last .95.254 · h = 10 → 1,022 | NEW |
| p3 | 10.100.5.1/12 · 172.16.0.0/12 · 100.64.0.0/10 · 172.20.9.9/16 | 255.240.0.0, block 16 in octet 2, 100 in 96–111 → 10.96.0.0 / 10.111.255.255 · 172.16–172.31 · 255.192.0.0, block 64 → 100.64.0.0–100.127.255.255 · no block → 172.20.0.0 / 172.20.255.255 | page P3 |
| p3 twin | 10.77.200.3/11 | 255.224.0.0 · block 32 in octet 2 · 77 in 64–95 · network 10.64.0.0 · broadcast 10.95.255.255 | NEW |
| p4 | 10.1.77.9 mask 255.255.248.0 · 255.255.255.250 · 255.255.0.255 | /21 · block 8 · 77 in 72–79 · 10.1.72.0 / 10.1.79.255 · 250 = 11111010 invalid · "0 then 255" invalid | page P4 |
| p4 twin | 172.16.150.20 mask 255.255.192.0; is 255.255.255.236 a mask? | /18 · block 64 in octet 3 · 150 in 128–191 · network 172.16.128.0 (broadcast 172.16.191.255 on screen) · 236 = 11101100, not one of the nine → invalid | NEW |
| p5 | 10.5.11.255/22 · 10.5.10.255/22 | block 4 · 8–11 · network 10.5.8.0 · broadcast 10.5.11.255 → the first is the broadcast, the second a host | page P5 |
| p5 twin | 10.9.64.0/19 vs 10.9.95.0/19 | 255.255.224.0 · block 32 · both in 64–95 · 10.9.64.0 = the network (not usable) · broadcast 10.9.95.255 → 10.9.95.0 is a host | NEW |
| p6 | 172.16.0.0/16 → /20s · ≥ 500 hosts · /26s in a /22 | b = 4 → 16 · h = 12 → 4,094 · .0 .16 .32 .48 … third = 172.16.32.0/20, last 172.16.240.0/20 · /23 → b = 7 → 128 · 2^4 = 16 | page P6 (= quiz Q24) |
| p6 twin | 172.20.0.0/16 → /19s: count, hosts, fifth | b = 3 → 8 · h = 13 → 8,190 · block 32: 0, 32, 64, 96, **128** → 172.20.128.0/19 | NEW |
| p7 | 192.168.1.0/24: 6 × ≥ 25 · 6 × ≥ 40 | b = 3 → /27, 30 ≥ 25 ✓, 2 spare · 40 → /26, only 4 fit ✕ → bigger block (/23) or VLSM | page P7 |
| p7 twin | 192.168.8.0/24: 10 equal subnets of ≥ 20 | 10 → b = 4 → /28 → 14 < 20 ✕ · 20 → /27 → 8 subnets < 10 ✕ → no | NEW |
| p8 | class B with 255.255.255.0 | default /16 → b = 8 → 256 subnets of 254 | page P8 (= quiz Q27) |
| p8 twin | 10.0.0.0 with 255.255.240.0 | class A, default /8 · /20 · b = 12 → 4,096 subnets · h = 12 → 4,094 hosts | NEW |
| p9 | North 10.1.0–3.0 · 192.168.16–23.0 · 10.1.1–4.0 | /22 (0 is a multiple of 4) · 8 → 192.168.16.0/21 · 1 isn't a multiple of 4 → 10.1.0.0/22 covers 0–3, misses 4 → three routes (10.1.1.0/24, 10.1.2.0/23, 10.1.4.0/24, on screen) | cidr page, Lab 22, page P9 |
| p9 twin | 10.40.12.0–10.40.19.0 (/24s) | 8 networks, 12 not a multiple of 8 ✕ · split at 16 → 10.40.12.0/22 + 10.40.16.0/22 · the smallest single cover is 10.40.0.0/19 (32 /24s, 24 that don't exist) | NEW |
| p10 | 12 devices + the router in 172.16.40.228–.255 | 13 addresses → h = 4 → /28 (14 ≥ 13) · block 16 · .228 not a multiple; a /28 holding .228 is .224/28, overlaps the link .224/30 · .240/28, usable .241–.254 | page P10 (= quiz Q28) |
| p10 twin | 5 addresses for the building's switches and router, after .240/28 | h = 3 → /29 (6) · block 8 · free .228–.239 · 232 ✓ (228 ✕) → 172.16.40.232/29, usable .233–.238 (broadcast .239) · .228/30 stays spare | NEW (= the block Lab 29 later uses for management VLAN 99: NewBldg .233, BldgSW .234) |
| ready check | 172.16.77.10/21 · 900 hosts · 10.3.15.255/20 · /27s in a /22 · 192.168.40–47.0 | 172.16.72.0 · /22 · broadcast (not usable) · 32 · 192.168.40.0/21 | NEW |

Checks run (python3 + ipaddress, all passed): every network/broadcast/first/last/usable above via `ip_interface(a).network`;
smallest h per host need via 2^h − 2 ≥ N; subnet counts via `len(list(net.subnets(new_prefix=p)))`; summaries via
`collapse_addresses` (10.1.0–3 → 10.1.0.0/22; 10.1.1–4 → 10.1.1.0/24 + 10.1.2.0/23 + 10.1.4.0/24; 192.168.16–23 →
/21; 10.40.12–19 → 10.40.12.0/22 + 10.40.16.0/22; 192.168.40–47 → /21); the smallest covering prefix for 10.40.12–19
(10.40.0.0/19, 32 /24s); overlaps for p10 (`overlaps` against .0/25, .128/26, .192/27, .224/30: .224/28 overlaps, .240/28,
.232/29 and .228/30 don't); invalid masks (`ip_network('0.0.0.0/255.255.255.250')`, …/255.255.0.255, …/255.255.255.236 all
rejected); binaries (37 = 00100101, 248 = 11111000, 250 = 11111010, 236 = 11101100, 12 = 00001100, 19 = 00010011);
ANDs (93 & 252 = 92, 100 & 240 = 96, 77 & 224 = 64, 150 & 192 = 128, 95 & 224 = 64). Twin "newness" was checked by grep
against ch-1-7.js, ch-1-7-practice.js and network-plus-guide.js: none of 10.60.93, 10.77.200, 172.16.150, …236, 10.9.64,
10.9.95, 172.20.0.0/16 → /19, 192.168.8.0, 10.40.12, 3,000 hosts, 10.0.0.0 with /20 appears; 172.16.40.232 appears only
as a quiz distractor (/28) and in Lab 21's verify text ("spare") and Lab 29 (management VLAN), never as this question.
- Names: **Dana** (mentor), **Brightwater**, **North** (Lab 22), the **new building** 172.16.40.0/24 and its VLSM plan
  (Staff .0/25, Exam rooms .128/26, Lab equipment .192/27, Link to the clinic .224/30, free .228–.255), the **clinic
  network** 192.168.10.0/24. No other device names are needed.
- **Dana's deck** (this video's own story detail): Dana kept ten index cards from studying for this exam, one per
  question pattern. The cold open's card is the deck's card two; each pattern scene deals one card. Nothing in the
  chapter or labs contradicts it.

## Chapter text alignment
Every proposed chapter or lab edit from all three plans is in ONE numbered list in Part 1's file, "Chapter and lab
alignment (all three parts)" (A1–A9 with file, line, problem and the exact replacement text; none applied). The one
that touches this part: **A7**, Lab 21 step 6's "about 10 devices" (network-plus-guide.js lines 3483–3485) against
page 11's and quiz Q28's 12 (applied in commit cf4909f, with A12 on page 11: Lab 21 now says 12 devices plus the router); the video says twelve, and since Part 2's boundaries b8 now places the lab's imaging room,
p10 calls it "the imaging room" too. Video-only notes (Part 1's V5–V8, no chapter edit): Q23, Q24, Q27 and Q28 are the
patterns page's own worked examples, worked as the page works them (the twins are new); pattern 10's twin,
172.16.40.232/29, is the block chapter 2.2's Lab 29 uses for management VLAN 99 (line 4677); pattern 9's third example
("you'd need three routes, as part two showed") points at Part 2's not-clean b3 (v2 moved the three routes there), which works exactly those three
routes; page numbers spoken: binary 2, network-broadcast (the calculator) 4, vlsm 6, cidr 7, patterns 11, scenarios 12,
compare 13. Otherwise the video uses the pages' examples and numbers exactly.

## Story
- **Cold open (problem):** "This one is different: almost nothing new today, just practice." Dana's deck lands; card two is
  face up: **10.20.37.5/21**, with four questions at once (network, first usable, last usable, broadcast). The wrong
  instinct is named first (write all thirty-two bits) and a one-minute timer wobbles. The promise: "you'll answer this
  card in about thirty seconds, with just three small numbers. And every card in Dana's deck comes down to the same
  three."
- **Thread:** the deck. Every pattern scene deals its card (the top-lane DeckDots fill one by one), works it, then flips
  it to its twin ("Your turn"). The three numbers live in one fixed strip (ThreeNums) in every pattern scene, so the eye
  learns where h, b and the block always are; a number the card doesn't need reads "not needed".
- **Halfway point** spoken at the end of p5 ("Five cards down, five to go").
- **Payoff (final):** card two again, solved on screen in one beat with the timer showing it under thirty seconds; then
  the ten cards fan out in a grid and each lights the numbers it used (h / b / block), on the spoken words: every
  pattern reduces to h, b and the block. The map closes the chapter; homework is pages 11 and 13 and the quiz.

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | Four questions, one address | 163 | patterns | `workout-open` (new; DeckStack, BitCells + MaskLine, ThreeNums) | — |
| 2 | title | Subnetting Workout | 11 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 76 | — | `part-map` (reused, three parts, current 2) | — |
| 4 | plan | Class plan | 49 | — | `class-plan` intro (reused, doneSummary) | — |
| 5 | toolkit | Three numbers and the kit | 359 | patterns, compare | `workout-kit` (new; ThreeNums, AddrTiles, NumberLine, SplitBar, PowRow, MaskLadder) | — |
| 6 | p1 | Pattern 1: size for N hosts | 312 | patterns | `workout-card` (new; WorkoutFrame, PowLadder, AddrGrid) | predict G1 |
| 7 | p2 | Pattern 2: the block in the third octet | 444 | patterns | `workout-card` (WorkoutFrame, AddrTiles, BitCells, NumberLine, AnswerRows) | — |
| 8 | p3 | Pattern 3: the second octet, or no block | 377 | patterns | `workout-card` (NumberLine in octet 2, AnswerRows) | — |
| 9 | p4 | Pattern 4: a dotted mask | 359 | patterns | `workout-card` (MaskLadder, BitCells, NumberLine) | — |
| 10 | p5 | Pattern 5: is it usable? | 288 | patterns | `workout-card` (NumberLine + `pieces`, AnswerRows) | half-time |
| 11 | p6 | Pattern 6: counting subnets | 364 | patterns | `workout-card` (SplitBar, AnswerRows) | exam pin |
| 12 | p7 | Pattern 7: subnets and hosts together | 298 | patterns | `workout-card` (TwoSides, PowLadder, SplitBar) | predict G2 |
| 13 | p8 | Pattern 8: start from the class | 185 | patterns | `workout-card` (BitStrip, ThreeNums) | — |
| 14 | p9 | Pattern 9: summarizing | 374 | patterns | `workout-card` (NetStrip) | Lab 22 callback |
| 15 | p10 | Pattern 10: the leftover space | 293 | patterns | `workout-card` (PlanBar + candidate) | predict G3, Lab 21 callback |
| 16 | quickref | Quick reference and look-alikes | 295 | compare | `quick-ref` (new; RowTable, StepList, LookAlikes) | exam pin |
| 17 | final | Card two in thirty seconds | 172 | patterns | `workout-final` (new; WorkoutFrame, NumberLine, DeckGrid) | — |
| 18 | next | The map, complete | 26 | — | `part-map` closing (reused) | — |
| 19 | homework | Homework | 113 | — | `class-plan` homework (reused) + CC3 practice panel | — |
| | | **total** (135 beats) | **≈ 4,558** | ≈ 30.4 min at 150 wpm · **≈ 26–28 min recorded** | | |

Every pattern gets its own scene (p1 … p10), so the player's "Chapters in this video" list reads as a pattern index
("Pattern 1: size for N hosts" … "Pattern 10: the leftover space"). Each scene's `short` (phone header) is "Pattern N".

Files (decided at reconciliation; the table for all three parts is in Part 1's "Scenes"): **np-1-7w.js** holds the
workout pieces every Part 3 scene uses (WorkoutFrame with its ProblemCard, ThreeNums and DeckDots; Countdown;
AnswerRows on RowTable; the `workout-card` shell); **np-1-7e.js** holds open, toolkit, p1, p2, p3 (+ DeckStack);
**np-1-7f.js** p4, p5, p6, p7 (+ TwoSides); **np-1-7g.js** p8, p9, p10, quickref, final (+ NetStrip, DeckGrid). v2:
SlotBox became the shared AddrGrid, and LookAlikes and StepList moved into the shared file (motion S9; shared requests R5–R7). ≈ 1,660 / 1,330 / 1,320 words. title, map, plan, next and homework use teach.js. Every drawing
more than one part uses comes from Part 1's **np-1-7.js** (one spec each): BitCells, MaskLine, AddrTiles, the BlockLine
core with its NumberLine / SplitBar / PlanBar wrappers, PowRow, MaskLadder, PowLadder, BitStrip, AddrGrid, LookAlikes,
StepList.

### Conventions used in every scene below (same as 1.3–1.6)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word as `normWord` sees it (lower case, everything but letters and digits removed), so
  hyphenated numbers are one cue («thirty-seven» = "thirtyseven", «fifty-five» = "fiftyfive"). The cue KEY is
  `<normWord><beat>` (plus `k<n>` for «word#n») unless written «word→key» (the default-key rule in "Motion plan
  check"), so keys are unique within a scene (checked by script). This is the Part 3 default of the one
  cue-key convention for all three parts (Part 1, Conventions → "Cue keys (all three parts)"); the lesson file writes
  every key explicitly. **Spoken numbers
  are spelled as spoken** ("two fifty-five", "one ninety-two"), so "two" in "two fifty-five" IS a "two" for cue counting;
  every #k below was counted by script against the SAY text (the checker prints each cue's neighbours; see "Motion plan
  check").
- **The SHOW line under each beat is its said → shown table** in the 1.6 form: every spoken claim, term and number is
  followed by what draws on its cue word. A "Phone:" line gives the 540×675 difference; a beat without one uses the
  scene's phone set with the same events.
- **Powers on screen are superscripts** (2⁴, 2ʰ − 2, 2ᵇ); where this plan writes "2^h − 2" or "2^b" (ladder headers,
  step 5's text) it is shorthand for the superscript form. **Binary is named by runs or place values in narration**
  ("five ones, then a zero, a one, and a zero"), never read digit by digit (Part 1's convention for all parts). Part 1's
  reconciliation decision 11 (v2) has one exception: a short pattern that is itself what gets memorised (the class
  leading bits 0 / 10 / 110 / 1110 / 1111; Part 2's two-bit subnet numbers) is read as a label with commas ("one, one,
  zero"). No such pattern is spoken in this part: every binary here is an octet value (p2 b2, p4 b3, p4 b8), so it keeps
  runs and place values.
- **Addresses are spoken in words and drawn in digits.** SAY spells them ("ten dot twenty dot thirty-seven dot five,
  slash twenty-one"); every address on screen is mono digits ("10.20.37.5/21"). The subtitle shows the spoken form
  (`phraseChunks` keeps a spoken number run together; see "For the build" 3).
- **Colour rule: no red in this video.** Nothing here is a fault: a too-small prefix, an invalid mask, a block that
  won't fit, a summary that doesn't line up and an overlapping /28 are wrong CHOICES, so they get the **neutral ✕**
  (XBadge `tone: 'neutral'`, drawn in `--text-primary`). **Amber** = "trap / this changes": the router that makes 31,
  the ".255 that is a host", the ".0 that is a host", the .228 start, the "≠" between h and b, the boundary a group
  crosses, the "no minus two" warning. A correct step gets a ✓ in `--success`. No layer colours.
- **Positions:** every line's or bar's `y` is `at.y`, the strip's bottom edge (shared request R1), and every pattern
  scene places things on the work-area lanes in "Drawings" (split chip, NumberLine, end tags, AnswerRows, chip captions).
- **One main thing moves per cue**; secondary events are small (a chip glow, a tick). Each scene's set is drawn from
  its first frame (the WorkoutFrame with its empty slots), so dissolves never land on an empty frame.
- **Never scale text.** Labels ≥ 20 desktop / ≥ 19 phone units, content in `--text-primary` (or `--text-secondary` for
  headers and "not needed"), never faint; dimmed objects (25–35%) carry nothing the narration needs.
- **Teacher marks:** none planned. Every sentence's motion is a component event (a row typing, a tick dropping, a
  bracket sliding), so marks would only add clutter (the round-2 lesson). The mark budget stays 0.

### Drawings (Part 3's own in np-1-7w.js and its scene files; shared ones from np-1-7.js)
Every drawing is linted ALONE (desktop + phone, every state, every label on, the longest text this plan puts in it)
before any scene uses it, as 1.4–1.6 did. Geometry below was laid out at 0.56 em per character for proportional text
and 0.60 for mono (the 1.6 convention).

**Shared components (np-1-7.js; ONE spec each in Part 1's "Shared components (np-1-7.js)").** This part uses them by these
names, passing the coordinates of its lanes (the table below); each scene's Set gives the rest:
- **BitCells** + **MaskLine**: the open's 32 bits (`row32` desktop / `stack32` phone, typed with `typeP`, the line at
  boundary 21), and one octet in the work area (`big8` with `x`/`y`/`cell`: desktop x 80, cell 48, gap 8, place values
  19 / 700 at y − 34, `sum` at `'right'`; phone x 40, cell 46, gap 6, `sum` below). Typed digit by digit on cues with
  `cellO`; `label` ("network", "broadcast", "a mask") is placed per **shared request R3** (end-anchored at x0 − 16 when
  x0 ≥ 140, else over the row's left end in the place-values lane), `badge` (✓ / neutral ✕) as p2 b8 and p4 b4 use them.
- **AddrTiles** (this draft's OctetBoxes): the four mask or address boxes (`anchor: 'start'`, `tile` desktop { w: 120,
  h: 56, gap: 28, font: 26 } at x 80, phone { w: 96, h: 50, gap: 16, font: 23 } at x 44), with `amber` (the
  interesting octet), `hi`, `dashed` (p2 b2: "not the one"), `tags` and the `[old, new, p]` value cross-fade.
- **BlockLine core and its three wrappers** (motion S10; the wrapper names per **shared request R8**): **NumberLine**
  (`window` + `stubs`, `minor`, `markers` with `moveTo`, `band`, `endTags`, `pieces`, `hop`: toolkit b5/b7, p2–p5,
  final), **SplitBar** (`split` with `spare` and `extra`, `title`: toolkit b2/b5, p6, p7) and **PlanBar** (`segs`,
  `window` for the zoom, `candidate`: p10; Part 2's vlsm-build bar is the same drawing). **In this plan a line's or bar's
  `y` is always `at.y`, the strip's BOTTOM edge** (one meaning in all three parts: **shared request R1**); a strip of
  thickness t spans y − t … y. The octet label sits in the end-tag lane at the line's left end (`octetAt: 'end-lane'`,
  **shared request R2**); SplitBar's `extra` shortens the strip on desktop too (**shared request R4**).
- **PowRow** with `n1: 16` (its `rows: 'auto'` gives desktop 2 × 8, phone 4 × 4) and `strip` (toolkit b7).
- **MaskLadder** with `layout: 'row'` (this draft's MaskNine): nine boxes with the ones count above, `outside` for 250 /
  236 (toolkit b7, p4).
- **PowLadder** (shared with Part 2's two-questions): p1 and p7; `maxRows: 2` on phones; its header always 26 units
  above its first row.
- **BitStrip** with `layout: 'two'` on phones (this draft's PrefixRuler): p8's 32 mask boxes, `fill`, two `dividers`
  with marker labels ("default /16", "in use /24"), `shade` ("b = 8") and `outline` ("h = 8").
- **AddrGrid** (Part 1's grid, with the `glyph`, `outside` and `grow` props of **shared request R5**): p1's box of 30
  slots that grows to 62 (this draft's SlotBox; the merge the motion review asked for, S9).
- **LookAlikes** (the shared pair list with `layout: 'cards'`, **shared request R6**): quickref's seven look-alikes.
- **StepList** (one numbered typed list shared with Part 2's method card, **shared request R7**): quickref's five steps.
- np-1-5 **RowTable** (reused unchanged): quickref's ranges table, and the base AnswerRows is built on.
What this part draws around them (tags, captions, chips, the h/b/block captions) is scene-level, placed with `bitGeo`
/ `blockGeo` and the lanes below.

**Work-area lanes (v2: every pattern scene, toolkit and final use these, so the three builders read one layout).** From
the motion review's M1, M2 and M7 and the phone review's M1 and M2:

| lane | desktop (work area x 40–920, y 248–512) | phone (work area x 24–516, y 266–640) |
|---|---|---|
| **split chip**: the prefix split or a mask count ("21 = 8 + 8 + 5", "192 = 2 ones → /18"); 20 mono, typed part by part on its cues; it fades when the stage changes, always before a line's markers draw | start-anchored (80, 272) | start-anchored (40, 286) |
| **NumberLine** (`at.y`) | 340: strip 300–340, x 80–880; markers + labels ≈ 262–296; tick labels 372 | 350: strip 312–350, x 44–496; markers 270–300; tick labels 380 |
| **end tags + octet label** (R2) | y 400: octet label start-anchored at x 80 ("3rd octet"); an end tag centred on its tick, and every tagged tick ≥ 250 units right of x 80 | y 404: octet label start-anchored at x 24; tagged ticks ≥ 200 units right of x 24 |
| **AnswerRows** | rows y 430 / 470 (column 2 at x 520), a fifth row (hosts) at y 506 | one column, rows y 430 / 468 / 506 / 544 / 582 |
| **chip captions** (a formula under a ThreeNums chip: "32 − 21", "20 − 16") | 19 / 700 at y 250, start-anchored at the chip's x + 16 | the split-chip lane |

Only one of "split chip" and "NumberLine markers" is on screen at a time; a stage that needs the work area's top (stage
A in p2, MaskLadder in p4) fades the AnswerRows first and brings them back when the answers start.

**WorkoutFrame** (np-1-7w.js) — the set of every pattern scene (p1–p10, final). Bands:
- Desktop: **top lane** y 30–64: pattern chip start-anchored (40, 48) 20/800 ("Pattern 2 · block in the 3rd octet", ≤
  38 characters ≈ 426 units, ends ≤ x 466); **DeckDots** end-anchored at x 920: ten card glyphs 18 × 24, 8 apart (x
  662–920, y 36–60); done = filled + a small ✓, current = filled + a 2-unit `--text-primary` ring, future = outline. A
  top-lane pill that goes WITH the dots (p5's "halfway") is end-anchored at (652, 48), left of them (motion S31).
  **ProblemCard** x 40–920, y 76–156 (rounded 12, `--surface`, 2-unit `--text-secondary` border): text start-anchored
  at x 64, lines at y 106 / 138, 22 units (addresses mono 22, ≤ 52 characters ≈ 690 units, so x ≤ 754); its right zone
  x 780–904 holds the **mode tag** centred (842, 106) 19/800: "WORKED" (`--text-secondary`) or "YOUR TURN"
  (`--text-primary`, on a 30% `--warning` pill ≈ x 780–903: the twin is "this changes"; no ✎ on the pill, motion S31).
  Nothing is written under the card's octets: a prefix split or a ones count goes in the work area's split chip (motion
  M7). A twin FLIPS the card (scaleY 1 → 0 → 1 over 0.5 s about its centre line, the text swapping at 0) on its cue.
  **ThreeNums** y 170–232: three chips x 40–320, 340–620, 640–920 (280 × 62, rounded 10): the letter start-anchored at
  x+22, baseline y+40 (26/800: "h", "b", "block"; "block" ≈ 78 units, ends at x+100), the **value start-anchored at
  x+112 in all three chips** (21/700 mono, ≤ 12 characters ≈ 151 units, ends ≤ x+263), so the values line up and never
  touch the letter (motion M1, phone M1). A formula is never a value: it is a chip caption (lanes above). Chip states:
  `empty` (dashed border, letter only), `q` ("?" value, the twin's reset), `val` (value typed in over 0.5 s), `lit` (a
  30% `--warning` glow behind the chip while it is spoken about, 1.4 s bump), `off` ("not needed" in `--text-secondary`
  at full opacity; the border dashed). **Work area** x 40–920, y 248–512.
- Phone (540 × 675): top lane y 28–64: pattern chip start-anchored (24, 46) 19/800 "Pattern 2" (+ " · your turn" during
  a twin, ≤ 21 characters ≈ 224 units); DeckDots replaced by the text "2 / 10" end-anchored (516, 46) 19/700.
  ProblemCard x 24–516, y 74–184: lines at y 104 / 134 / 164, 21 units (mono 21: ≤ 36 characters ≈ 454 units, start
  x 40); no right zone (the mode lives in the top chip). ThreeNums y 196–252: chips x 24–176, 194–346, 364–516 (152 × 56),
  **stacked**: the letter at (x+12, y+21) 19/800 `--text-secondary` (a header), the value at (x+12, y+46) 21/700 mono,
  ≤ 10 characters (≈ 126 units, ends ≤ x+138 of the 152; v3, phone N16 / motion S6: 11 ran to the border). So the phone
  chip carries the desktop text where it fits ("not needed", "start on N", "= 11"), and p9's b chip reads "drop bits" on
  the phone; the octet name lives on the line's octet label. Work area x 24–516, y 266–640.
- **Twin reset** (on the twin beat's first cue): the work area's contents fade (0.4 s) while the card flips; the
  ThreeNums values become "?" (state `q`); nothing else moves.

**Countdown** (np-1-7w.js) — the pause-and-try beat. A ring (radius 54, 8-unit stroke, `--text-primary` on a 20%
track) centred in the empty work area (desktop (480, 380); phone (270, 448)) drains clockwise continuously across the
beat (it is the beat's motion, never still), a "⏸" glyph + "pause now to try it" under it (desktop (480, 468) 20/700;
phone (270, 538) 19/700), and the digits **3**, **2**, **1** (52/900, centred in the ring) each pop (scale 1.25 → 1,
0.25 s, sfx `tick`) on their spoken words. The ring appears on the beat's FIRST word (cue key `cd<beat>`), ends
full-drained on the last «one» and fades with the next beat's first cue. p10 moves it under the bar: desktop ring
(480, 430), label (480, 500); phone ring (270, 512), label (270, 602). Reduced motion: no drain; the digit changes only.
The beat's wording varies after card three (teacher S13; Predicts → "The ten twins").

**`workout-card`** (np-1-7w.js) — the one scene component every pattern scene (p1–p10) names. It draws the
WorkoutFrame, runs the twin reset and the Countdown on the beats that ask for them, and hands the work area to that
pattern's stage drawer, registered from its scene file (`registerWorkoutStage(n, Component)` in np-1-7e.js for p1–p3,
np-1-7f.js for p4–p7, np-1-7g.js for p8–p10), so three builders can work in parallel. The scene's visual: `{ kind:
'anim', name: 'workout-card', pattern: n, title, short }`.

**AnswerRows** (np-1-7w.js, built on np-1-5 `RowTable`, motion S9) — the card's answers: `{ P, x, y, rows: [{ label,
value, p (typing), o, hi, tag, tagTone ('ok' ✓ | 'x' neutral ✕ | 'amber') }] }`. Rows on the AnswerRows lanes. Desktop:
two columns (label 20/700 `--text-secondary` at x, value 22 mono at x + 150), column 2 at x 520; phone: one column,
label at x 40, value at x 186 (mono 21, ≤ 14 characters ≈ 176 units → ends x 362), tag at x 380 (≤ 9 characters).

**TwoSides** (np-1-7f.js, p7) — two gauge rows "Subnets" / "Hosts", each `need`, `have` and a ✓ / neutral ✕
(geometry in p7's Set).

**NetStrip** (np-1-7g.js, pattern 9) — consecutive /24s as small boxes on a third-octet strip: `{ P, x0, y, first,
last (the window, e.g. 8–24), members: [range] (filled boxes: the networks to summarise), groups: [{ from, size, p, o,
ok: true|false|null, label, num }] (a bracket over size boxes starting at from: ✓ when it covers exactly the members,
neutral ✕ when it misses or adds; amber when it is the boundary the group crosses; `num` draws a small "1", "2", "3"
instead of the label, for routes listed elsewhere), boundaries: [v] (a tall tick line at a multiple of N, labelled),
binary: { rows: [v], p } (optional) }`. Desktop box 44 × 40, 4 apart (16 boxes = 768, x 96–864), the third-octet number
19/700 inside. Phone box 34 × 34, 2 apart: a window of ≤ 12 boxes stays ONE row (12 boxes = 430, x 54–484), so a
boundary inside it is a line the group can visibly cross (phone review, p9 b7); 16 boxes show as two rows of 8; the
/19's 32 boxes as four rows of 8 (y 300–420).

**DeckGrid** (np-1-7g.js, final) — the ten cards fanned into a grid (desktop 5 × 2, card 160 × 110, gap 16, x 48–912,
y 250–486; phone 2 × 5, card 230 × 64, gap 8, x 30–510, y 262–614, so the grid ends above the bottom rule (motion M31,
phone M12)): each card shows "N" (24/900) and its short name (19/700, ≤ 12 characters: "N hosts", "3rd octet", "2nd
octet", "dotted mask", "usable?", "count subnets", "both", "class", "summary", "leftover"), and three small badges h ·
b · blk (19/800) along its bottom edge (phone: the name on line 1, the badges on line 2) that light (filled
`--text-primary`, text `--surface`) on cue; unused badges stay as outlines.

**DeckStack** (np-1-7e.js, open) — the deck as a small stack of ten cards (default centred (480, 300), 300 × 170; phone
(270, 330), 280 × 160), the top card face up showing the problem in mono 28 (phone 24); `fan` spreads the ten cards in
an arc for 1 s and back. **The open's Set overrides the default position** (desktop x 40–380, y 90–260; phone x 130–410,
y 76–236).

### 1 · open — Four questions, one address (`workout-open`, new; DeckStack, BitCells, MaskLine, ThreeNums)
Set from frame 1: the empty desk (the WorkoutFrame's bands drawn as faint guides at 15%, so the dissolve lands on a set),
the top-lane chip slot empty. Desktop: **DeckStack** left (cards x 40–380, y 90–260); **AnswerRows** right (x 420–920,
four rows at y 120 / 158 / 196 / 234, label at x 420, value at x 600); bottom band y 290–512 (bits, then ThreeNums at
y 330–392). Phone: DeckStack centred (x 130–410, y 76–236); AnswerRows y 266–380 (four rows, 38 apart, label x 40,
value x 220); bottom band y 400–640 (ThreeNums at y 440–496). This Set overrides DeckStack's default position. The
open's ThreeNums use the WorkoutFrame chip layout (desktop letter x+22, value x+112; phone letter over value) at their
own y.

b0 SAY: "Welcome to the last class of chapter one point seven. This one is different: almost nothing new today, just practice. Dana kept a deck of cards from studying for this exam, one card for every kind of subnetting question. Ten cards. Here's one of them."
- SHOW: «Welcome» the faint set guides brighten to full; «last» a pill "Chapter 1.7 · last class" pops (desktop
  centred (480, 160); phone (270, 160)); «different» it becomes "almost nothing new"; «practice» "almost nothing new ·
  just practice" (phone: two lines); «deck» the pill fades, the top-lane chip "Dana's deck" fades in (desktop start (40, 48); phone (24, 46)) and
  the DeckStack slides up into place (0.6 s); «kind» the stack fans (1 s) and closes;
  «Ten» DeckDots: ten outlines pop left to right in the top lane (desktop x 662–920; phone the text "– / 10");
  «Here's→here» the top card flips face up: "10.20.37.5/21" (mono 28; phone 24); DeckDot 2 fills (phone "2 / 10").

b1 SAY: "Ten dot twenty dot thirty-seven dot five, slash twenty-one. The card asks four things at once: the network address, the first usable address, the last usable address, and the broadcast address."
- SHOW: «Ten» the card's four octets glow left to right as they're spoken (one sweep, 2 s); «twenty-one» "/21"
  pulses; «four» four dashed answer rows draw (values "?"); «network» row 1 label "Network"; «first» "First usable";
  «last» "Last usable"; «broadcast» "Broadcast".

b2 SAY: "On the exam you'd have about a minute for this, and this is where people panic. Slash twenty-one doesn't stop at a dot, so the line between network and host falls in the middle of the third number, thirty-seven. So most people start writing out all thirty-two bits."
- SHOW: «minute» a timer chip "1:00" (desktop end-anchored (920, 48), replacing the DeckDots for this beat; phone end
  (516, 46) replacing "2 / 10") starts counting down (it runs on through b3: continuous motion); «panic» the timer shakes
  once and turns amber; «dot» Part 1's BitCells draws EMPTY (dashed cells) in the bottom band with the four octet
  decimals "10 · 20 · 37 · 5" (desktop `row32` at y 360, decimals above each octet; phone `stack32`, four rows of 8 at x
  150–470, y 410 / 464 / 518 / 572, decimals end-anchored at x 132); «line» MaskLine drops its amber "network | host"
  divider at boundary 21 (desktop inside octet 3; phone inside row 3, after its 5th cell); «middle» octet 3's cells glow;
  «thirty-seven» its decimal "37" pulses; «thirty-two» the 32 bits type in over 2.5 s: 00001010 00010100 00100101
  00000101 (Part 1's `typeP`).
- Phone: the four 8-cell rows (y 410–612) sit under the AnswerRows (which end at y 380); no 32-cell single row on the
  phone (Part 1's `stack32` keeps digits at 22 mono).

b3 SAY: "You won't need to. By the end of today you'll answer this card in about thirty seconds, with three small numbers. And every card in Dana's deck comes down to the same three. Let's find out what they are."
- SHOW: «won't» the bit rows and the divider fade (0.4 s) and the timer stops; «answer» the four answer rows pulse
  their "?"; «thirty» the timer resets to "0:30"
  (amber → `--text-primary`); «three» the ThreeNums strip draws in the bottom band, its three dashed chips popping in
  turn with their letters "h", "b", "block" (desktop y 330–392, x 40–920; phone y 440–496); «every» the stack fans
  again and every card shows three tiny dots; «same» the three chips pulse together; «find» the deck slides out right
  (the dissolve to the title carries it).
- Motion: one main thing per cue (deck → rows → timer → bits → chips). Longest quiet stretch: 12 words (≈ 4.8 s at 150 wpm, 4.1 s at 175).
- Phone: the bottom band holds only one thing at a time (boxes + bits in b2, chips in b3); every label ≥ 19.

### 2 · title — Subnetting Workout (`title-icons`)
visual: `{ kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 1.7 · Part 3', title: 'Subnetting Workout',
sub: 'Ten exam patterns, three numbers: h, b and the block.', icons: ['pc', 'switch', 'router', 'server', 'cloud'],
pill: { text: 'Part 3 of 3', cue: 'three0' } }`. The title names no lab. Desktop: one line at 72 (18 characters). Phone:
"Subnetting" / "Workout" at 50; the sub wraps to two lines of ≤ 32.

b0 SAY: "This is chapter one point seven, part three: the subnetting workout."
- SHOW: icons, kicker and title draw from frame 1; «three» the "Part 3 of 3" pill; «workout→almost» the sub fades in.
- Motion: two events in a 4-second beat. Longest quiet stretch: 7 words (≈ 2.8 s at 150 wpm, 2.4 s at 175).
- Phone: title two lines at 50 ("Subnetting" / "Workout"), the pill at the computed pill line; no other text.
### 3 · map — The chapter map (`part-map`, three parts, current 2)
visual: the shared CHAPTER_1_7_MAP from Part 1's plan (chapter "Chapter 1.7 · IPv4 addressing"; parts [Part 1
"Reading an IPv4 address": "32 bits, two parts" · "Binary in your head" · "Masks and prefixes" · "Network, broadcast,
usable"], [Part 2 "Carving, combining, and special addresses": "Subnetting" · "VLSM" · "Classes" · "Summarization" ·
"Private and public" · "APIPA and loopback" (teaching order)], [Part 3 "Subnetting workout": "Ten exam patterns" · "h,
b and the block"]), current: 2, `wrapItems: true`, doneParts: true, donePop: 'behind', previewCue: 'preview',
minutesCue: 'slowly1', itemCues: ['i1', 'i2'], brightenCues: { read: 0, carved: 1 }, **recaps** (Part 1's Component
change 4; Part 2's card has more topics plus chips than fit, so its ticked topics fold into one "✓ 6 topics" line on
desktop): part 0 chips [['read one address', 'single0'], ['network, broadcast', 'broadcast0']],
part 1 chips [['carve into subnets', 'subnets0'], ['summarize blocks', 'summaries0'], ['special ranges', 'special0']] (v2:
every chip ≤ 19 characters, so it fits the 277-unit card: part-map sizes a chip at characters × 19 × 0.56 + 40 from the
card's x + 18, motion M10; shared request R10);
tags: [{ text: '✎ a twin for you after every card', cue: 'lifting1', at: [920, 506], pAt: [270, 300], anchor: 'end' }]
(phone: inside Part 3's open card under its two items, which end at y ≈ 190; y 628 sat on the second compact card,
phone M11).
Parts 1 and 2 use the map's own `short` titles on the phone (Part 1's CHAPTER_1_7_MAP: "Part 1: Reading an IPv4
address", "Part 2: Carving, combining, special"). Desktop:
three cards (277 wide each); the current card holds only two items, so its items sit at the card's top and the tag goes
under the cards. Phone: Part 3's card on top (expanded, two items), Parts 1 and 2 as one-line cards below with their
chips replacing the line in turn.

b0 SAY: "Here's the map. Parts one and two are behind you. In part one you learned to read a single address: its mask, its network and its broadcast. In part two you carved blocks into subnets, combined them into summaries, and met the special ranges."
- SHOW: «map→here» the card + "You are here" on Part 3; «behind» the ✓ pops on Parts 1 and 2; «read» Part 1's card
  brightens; «single» its chip "read one address"; «broadcast» its chip "network, broadcast";
  «carved» Part 2's card brightens; «subnets» chip "carve into subnets"; «summaries» "summarize blocks"; «special»
  "special ranges".

b1 SAY: "Today the map has just two items: ten exam patterns, and the three numbers underneath all of them. It's a workout, so we'll go slowly at first, and you'll do some of the lifting."
- SHOW: «Today→preview» Part 3's two items at 35%; «patterns→i1» "Ten exam patterns" to full; «numbers→i2» "h, b and
  the block"; «slowly» the minutes chip "about N min" fades in (`minutesCue: 'slowly1'`); «lifting» the tag "✎ a twin for
  you after every card".
- Motion: one card or chip per cue. Longest quiet stretch: 11 words (≈ 4.4 s at 150 wpm, 3.8 s at 175).
- Phone: Part 3's card on top (y 104, two items at 34 pitch); Parts 1 and 2 one-line cards below; each recap chip
  replaces its card's line for 2.5 s; the tag centred at (270, 300) inside Part 3's open card, 19 units, ≤ 33 characters.
### 4 · plan — Class plan (`class-plan` intro, doneSummary)
rowCues: ['prev1', 'today', 'p', 'quiz']; doneSummary: { label: '✓ Parts 1–2 · pages 1–10 + 12 · Labs 20–22',
ticks: ['prev1', 'prev2', 'prev3'] } (Part 1's Component change 2; no laterSummary: nothing follows this part's block);
pagesDesc: [['about 45 min', 'minutes1'], ['ten patterns p11', 'patterns1'], ['quick reference p13',
'reference1']]; rowPulse: { eleven1: 'p', thirteen1: 'p' }; subCues: { quiz: 'eighty1' } (option lists name cue KEYS). No
explicit heights (reconciliation decision 3): desktop 40 + 54 + 54 + 54 = 202 ≤ 396, phone 76 (the summary wraps to two lines) + 64 +
64 + 64 = 268 ≤ 522; both under 70% of the band, so CC2 centres the rows vertically (Part 1's Shared sections →
class-plan intro). The one pages row comes from the path step `{ kind: 'pages', from: 11, to: 11, also: [13] }` ("Read
pages 11 + 13"); its desc "about 45 min · ten patterns p11 · quick reference p13" (53 characters ≈ 534 units) is one
line on desktop and wraps to two 19-unit lines on the phone (a 64-unit phone row draws two description lines).

b0 SAY: "You've done the first two classes, their pages, and Labs twenty, twenty-one and twenty-two. If you skipped a lab, do it before the quiz. This video is today's class."
- SHOW: «two→prev1» the summary row appears and its first part "✓ Parts 1–2" ticks; «pages→prev2» "pages 1–10 + 12"
  ticks (one written form, the label's: motion's plan note); «Labs→prev3» "Labs 20–22" ticks; «video→today» today's row highlighted ("Class: video part 3 · Subnetting
  workout").

b1 SAY: "Afterwards, your homework: two pages, about forty-five minutes. Page eleven: today's ten patterns, on paper. Page thirteen: the quick reference. Then the chapter quiz, where eighty percent finishes the chapter."
- SHOW: «homework→p» the "Read pages 11 + 13" row; «minutes» its desc types "about 45 min"; «eleven» the row glows
  (`rowPulse`); «patterns» the desc adds "· ten patterns p11"; «thirteen» the row glows again; «reference» the desc adds
  "· quick reference p13"; «quiz» the quiz row; «eighty» its sub "80% finishes the chapter". (v2: the time is spoken
  and drawn, teacher S14; v3, teacher confirm 3: the forty-five minutes is said to be the two pages', not the quiz's; the label's "13" can't pulse on its own in teach.js, so the whole row glows.)
- Motion: one row per cue; the active row's progress bar runs along its bottom edge. Longest quiet stretch: 10 words (≈ 4.0 s at 150 wpm, 3.4 s at 175).
- Phone: four rows, centred (heights above); the summary row's three parts on two lines ("✓ Parts 1–2 · pages 1–10 + 12"
  / "Labs 20–22"); the pages row's desc wraps to two 19-unit lines ("about 45 min · ten patterns p11 ·" / "quick
  reference p13").
### 5 · toolkit — Three numbers and the kit (`workout-kit`, new; WorkoutFrame, ThreeNums, AddrTiles, NumberLine, SplitBar, PowRow, MaskLadder, Countdown)
Set from frame 1: the WorkoutFrame with its top chip "The kit" (no DeckDots), an empty ProblemCard and the three dashed
ThreeNums chips (letters hidden). The chips' values stay short ("host bits", "= 6", ≤ 12 characters); each FORMULA is a
chip caption (v2, motion M1): desktop 19/700 at y 250 under its chip, start-anchored at the chip's x + 16 ("= 32 −
prefix", "= new − start", "= 256 − mask octet"); phone work-area rows at y 290 / 326 / 362 (19/700, start x 40) that
fade on b6 «handy» (motion M32), and the scene's other phone pictures start at y 400. Lines and bars (y = `at.y`, the
strip's bottom): b2's SplitBar desktop 486 (x 80–880, strip 440–486), phone 604 (x 24–516, 560–604); b5's NumberLine
desktop 400 (x 80–880; tick labels 432; NO octet label on desktop, v3 motion N12: the default lane fell inside the
SplitBar, and box 4's amber outline already names the octet), phone 520 (x 44–496; labels 550; the octet label keeps its
phone default over the right end, y 466); b5's SplitBar desktop 498 (452–498, so it
ends inside the work area, motion S35), phone 620 (576–620, labels inside the segments, phone M12); b7's NumberLine
desktop 450, phone 520.

b0 SAY: "Before the first card, let's lay out the tools. You already own all three, and you've met their names in parts one and two. The first is h, the host bits: thirty-two minus the prefix."
- SHOW: «tools» the three chips' borders turn solid one by one (0.9 s); «own» each gets a small ✓ from Parts 1–2
  (fades after 1 s); «names» the letters type: "h", "b", "block"; «host» the h chip lights, value "host bits";
  «thirty-two» its caption "= 32 − prefix" types (phone: formula row 1 "h = 32 − prefix").

b1 SAY: "Take the clinic's network, one ninety-two dot one sixty-eight dot ten dot zero, slash twenty-four, and suppose we split it into slash twenty-sixes. Thirty-two minus twenty-six is six. So h is six, and h gives you the hosts: two to the sixth, minus two. Sixty-two usable hosts in each subnet."
- SHOW: «clinic's» the ProblemCard types "192.168.10.0"; «twenty-four» it adds "/24"; «split» it adds " → split into /26s" and "/26" pulses;
  «six» a work-area line "32 − 26 = 6"
  (desktop (80, 290) 22 mono; phone (40, 410)); «h#2→h6» the h chip's value "= 6" (its caption stays);
  «hosts» line 2 "2⁶ − 2" types (desktop (80, 330); phone (40, 446)); «Sixty-two» it ends "= 62 usable hosts".

b2 SAY: "The second is b, the borrowed bits: the new prefix minus the prefix you started with. Twenty-six minus twenty-four is two. So b is two, and b gives you the subnets: two to the b. Two times two, four subnets."
- SHOW: «borrowed» the b chip lights, value "borrowed", caption "= new − start" (phone formula row 2 "b = new −
  start"); «started» the card's "/24" gets a
  `--text-primary` outline; «two» line 3 "26 − 24 = 2" (desktop (80, 370); phone (40, 482)); «b#2→b2» the b chip "= 2";
  «subnets» a SplitBar "192.168.10.0/24" draws (Set: desktop y 486, phone 604); «four» it splits into four
  segments numbered 1–4.

b3 SAY: "Here's the mix-up to watch. h always counts back from thirty-two. b counts from where you started. Swap them, and you'll answer a hosts question with a subnet count."
- SHOW: «mix-up» an amber "≠" between the h and b chips (in the 20-unit gap, x 330); «thirty-two» the h chip's
  caption turns amber and reads "counts back from 32" (phone: formula row 1 turns amber, same words); «started» the b
  caption "counts from your start" (phone row 2); «Swap» the two chips' numbers swap places (0.6 s) and a neutral ✕
  lands between them; «count» they swap back, the ✕ fades and both captions return to their formulas.

b4 SAY: "The third is the block size: two fifty-six minus the mask octet that isn't two fifty-five or zero. That's the interesting octet from part one. Slash twenty-six is two fifty-five, two fifty-five, two fifty-five, one ninety-two. Two fifty-six minus one ninety-two: sixty-four."
- SHOW: «block» the block chip lights; «octet» its caption types "= 256 − mask octet" (phone formula row 3 "block =
  256 − mask octet"); «interesting» the caption adds "· interesting octet" (desktop; ≈ 360 units from x 656 would pass
  x 920, so it replaces the caption for 2 s) / phone row 3 glows; «Slash» the work-area lines and b2's SplitBar fade (b5 brings the bar back) and AddrTiles draw empty (desktop y 290–346;
  phone y 400–450); «fifty-five#2→m1» box 1 "255"; «fifty-five#3→m2» box 2 "255"; «fifty-five#4→m3» box 3 "255";
  «ninety-two» box 4 "192", outlined (the interesting octet); «sixty-four» the block chip "= 64".

b5 SAY: "And the block tells you where every subnet starts. Count in sixty-fours: zero, sixty-four, one twenty-eight, one ninety-two. Those would be its four subnets."
- SHOW: «starts» a NumberLine, window 0–256, draws under the boxes (Set: desktop y 400, phone 520; "4th octet" label on
  the phone only); «sixty-fours» its ticks at 64s draw left to right; «zero» "0"; «sixty-four» "64"; «twenty-eight» "128";
  «ninety-two» "192"; «four» the SplitBar returns under the line (Set: desktop y 498, phone 620) with segment labels
  ".0", ".64", ".128", ".192" inside the segments.

b6 SAY: "Keep three things handy with them. First, the powers of two. Page two's table goes as far as two to the twelfth: four thousand ninety-six. Today you'll need one more: two to the thirteenth, eight thousand one ninety-two. Page eleven lists a few beyond that. Each one just doubles the last."
- SHOW: «handy» the work area clears (0.4 s; phone: the three formula rows fade too, the chips keep their numbers);
  «powers» PowRow draws its 16 empty cells as two rows of eight (desktop boxes 96 × 56, gap 4, x 80–856, y 280 and 350 (the shared spec's numbers, v3 motion S10),
  exponent 19/800 `--text-secondary` over the value 21 mono; phone four rows of four, cells 112 × 54, x 32–508, y 290 /
  352 / 414 / 476); «table» cells 2¹–2¹² fill quickly (0.8 s) with a tag "page 2's table" over them (desktop (80, 270)
  start; phone the top-lane chip "The kit · page 2"); «twelfth» 2¹² = 4,096 glows; «more» cell 13's dashed outline
  pulses; «thirteenth» 2¹³ = 8,192 types and glows; «beyond» 2¹⁴–2¹⁶ fade in at 60% with a small "page 11" tag
  (desktop end-anchored (880, 430); phone (508, 556)); «doubles» "×2" chevrons run along the row, 2¹ → 2¹³. (v2,
  teacher M4: only 2¹³ is used later, p6 b9, so only 2¹³ is spoken; phone S: "two to the twelfth" stays in one
  subtitle.)

b7 SAY: "Second, the nine mask values: zero, one twenty-eight, one ninety-two, two twenty-four, two forty, two forty-eight, two fifty-two, two fifty-four and two fifty-five. The small number over each one is how many ones it has. Third, the boundary rule: every subnet starts on a multiple of its own block size. That's the whole kit."
- SHOW: «nine» PowRow slides up and fades to a one-line strip "2¹ … 2¹³" at the top of the work area (desktop y 262;
  phone y 280), and the MaskLadder row's nine empty boxes draw (desktop y 330; phone two rows y 330 / 400); the values type on
  «zero», «twenty-eight», «ninety-two», «twenty-four», «forty», «forty-eight», «fifty-two», «fifty-four», «fifty-five»
  (the ones-count row "0 … 8" above them types with them); «boundary» the NumberLine (step 64, from b5) returns
  under them (Set: desktop y 450, phone 520); «multiple» its ticks pulse left to right; «kit» the top-lane chip becomes
  "The kit: powers · nine masks · boundaries" (desktop, ≈ 460 units: this scene has no DeckDots; phone "The kit ✓").

b8 SAY: "Here's how each card goes. I work one example with you, all the way through. Then I show you its twin: a fresh problem with the same shape. If you want to try it yourself, pause the video when I count down. Then we work it together, step by step."
- SHOW: «card» the work area clears and the ProblemCard's mode tag reads "WORKED" (phone: top chip "The kit · worked");
  «example» the card types "a worked example"; «twin» the card flips: "YOUR TURN" (phone top chip "The kit · your turn") and
  the ThreeNums numbers become "?"; «fresh» the card types "a fresh problem, same shape"; «try» a "✎ try it" tag on the
  card's line 2 end (desktop start (600, 138); phone the top chip gains " ✎"): the one place ✎ is defined; «pause» the Countdown ring appears in the work area and drains over the rest of the
  beat (no digits); «together» the ring completes, the card flips back and the "?" values clear.
- Motion: every sentence has its own picture (chips → card + lines → split bar → swap → mask boxes → block line → powers
  → mask values → card flip + ring). Longest quiet stretch: 12 words (≈ 4.8 s at 150 wpm, 4.1 s at 175).
- Phone: formulas live in the work-area rows (b0–b5), never in the 152-unit chips, and leave on b6's "handy" cue; PowRow is
  4 × 4 (y 290–530); MaskLadder two rows (y 330 / 400); nothing below y 620.

### 6 · p1 — Pattern 1: size for N hosts (`workout-card`, new; WorkoutFrame, PowLadder, AddrGrid, Countdown)
Set from frame 1: the WorkoutFrame, top chip "Pattern 1 · size for N hosts" (phone "Pattern 1"), DeckDots (dot 1
current; phone "1 / 10"), an empty ProblemCard tagged "WORKED", ThreeNums dashed. PowLadder: desktop x 80, header y 280,
rows from y 320, 40 apart; the "need ≥ N" chip end-anchored (600, 280); answers (prefix, mask) as a big answer chip
desktop centred (760, 380) (28 mono), phone in the card's last line. Phone: ladder x 40, header y 290, rows from y 330.
The slot box (b4–b5) is the shared **AddrGrid** with `glyph: 'pc'`, `outside` and `grow` (shared request R5; this
draft's SlotBox): desktop 30 slots 10 × 3 (cell 46, gap 4) at x 100–596, y 300–446, label (100, 286), growing to 62 as 16
× 4 minus 2 (cell 30) at x 100–640, y 300–432; the router at (700, 372), its "gateway" tag (700, 414), the "31 needed"
chip centred (700, 316). Phone 6 × 5 (cell 44, gap 6) at x 60–354, y 300–544, label (60, 288), growing to 8 × 8 minus 2
(cell 34) at x 60–360, y 300–600; the router at (440, 420), "gateway" (440, 462), "31 needed" (440, 498). Positions per
the motion review's p1 CHECK and the phone review's p1 note.

b0 SAY: "Card one: how big a subnet do you need for a number of hosts? On the exam the number is often a big one. Five hundred hosts: which prefix?"
- SHOW: «one» the top chip types and DeckDot 1 fills; «hosts» the card types "How big a subnet for N hosts?";
  «big» "N" glows amber for 1 s; «Five» line 2 "500 hosts → prefix?".

b1 SAY: "Only h matters on this card. We want the smallest h where two to the h, minus two, is at least five hundred. Two to the eighth is two fifty-six; minus two, two fifty-four. Not enough."
- SHOW: «Only» the h chip lights; the b and block chips go to "not needed" (`off`); «smallest» the PowLadder header
  "h · 2^h − 2"; «least» the chip "need ≥ 500"; «eighth» row "8 · 256 − 2"; «fifty-four» it ends "= 254"; «enough» a neutral
  ✕ on the row.

b2 SAY: "Two to the ninth is five twelve; minus two, five ten. That's enough. So h is nine, and the prefix is thirty-two minus nine: slash twenty-three. As a mask, that's two fifty-five, two fifty-five, two fifty-four, zero."
- SHOW: «ninth» row "9 · 512 − 2"; «ten» "= 510"; «enough» ✓; «nine» the h chip "= 9"; «twenty-three» the answer chip
  "/23"; «mask» "255.255." types under it; «fifty-four» "254.0".

b3 SAY: "Same move for a thousand hosts. Two to the ninth gave five ten: too few. Two to the tenth is one thousand twenty-four; minus two, one thousand twenty-two. So h is ten, and the answer is slash twenty-two."
- SHOW: «thousand» card line 2 becomes "1,000 hosts → prefix?", the need chip "need ≥ 1,000", and the answer chip clears;
  «few» row 9's ✓ turns into a neutral ✕; «tenth» row "10 · 1,024 − 2"; «twenty-two» it ends "= 1,022" ✓; «ten#2→h10» the h
  chip "= 10"; «twenty-two#2→a22» the answer chip "/22".

b4 SAY: "Now the trap on this card. Thirty PCs, plus the router's own interface, the gateway. A slash twenty-seven gives thirty usable hosts. Is that enough? Think about it for a second."
- SHOW: «trap» the ladder and the "/22" answer chip fade (v3 motion S7) and an amber "trap" pill pops by the card; card line 2 "30 PCs + the router → ?";
  «Thirty» AddrGrid: 30 small PC glyphs fill a box of 30 slots, row by row (Set geometry); «router's» a router
  glyph appears beside the box with an amber outline (Set: desktop (700, 372), phone (440, 420)); «gateway» its tag
  "gateway"; «twenty-seven» the box's label "/27 · 30 usable";
  «enough» a "?" over the router.

b5 SAY: "No: it's one short. Thirty PCs plus one router is thirty-one addresses, and a slash twenty-seven holds thirty. You need a slash twenty-six, with sixty-two. If you counted the router, that's exactly the habit the exam tests: count every device that needs an address, the gateway included."
- SHOW: «short» the router bumps the full box edge and gets a neutral ✕; «thirty-one» a chip "31 needed" (Set position); «twenty-six»
  the box grows to 62 slots (desktop 16 × 4 minus 2; phone 8 × 8 minus 2; cells shrink, no text in them), the router
  slides into a free slot with a ✓, label "/26 · 62"; «counted» the router glows; «habit» the "trap" pill becomes "count the gateway";
  «gateway» it pulses.

b6 SAY: "Your turn. A warehouse needs three thousand host addresses on one subnet. What's the smallest prefix that works?"
- SHOW: «turn» twin reset (the card flips to "YOUR TURN", ThreeNums "?", the slot box fades); «warehouse» the card
  types "A warehouse needs 3,000 hosts on one subnet."; «thousand» "3,000" pulses; «smallest» line 2 "Smallest prefix?".

b7 SAY: "Pause the video now if you want to work it out. Three, two, one."
- SHOW: «Pause→cd7» the Countdown ring appears and drains; «Three→c3» "3"; «two→c2» "2"; «one→c1» "1".

b8 SAY: "Two to the eleventh, minus two, is two thousand forty-six: too few. Two to the twelfth, minus two, is four thousand ninety-four: enough. So h is twelve, and thirty-two minus twelve is slash twenty. The mask: two fifty-five, two fifty-five, two forty, zero."
- SHOW: «eleventh» the ladder returns with the need chip "need ≥ 3,000" and the row "11 · 2,048 − 2 = 2,046"; «few» a
  neutral ✕ on it; «twelfth» row "12 · 4,096 − 2 = 4,094"; «enough» ✓; «twelve» the h chip "= 12"; «twenty» the answer
  chip "/20"; «mask» "255.255.240.0" under it.

b9 SAY: "Climb the powers of two until you've passed the number you need: that's the whole method for card one."
- SHOW: «climbed» the two rows pulse bottom to top; «passed» a dashed "3,000" line slides between rows 11 and 12;
  «one» DeckDot 1 gets its ✓ (phone "1 / 10 ✓").
- Motion: one row, box or chip per cue; the twin's countdown ring is continuous. Longest quiet stretch: 12 words (≈ 4.8 s at 150 wpm, 4.1 s at 175).
- Phone: the ladder never holds more than two rows at once (each new pair replaces the last); AddrGrid cells carry no
  text; the grown grid ends at y 600.

### 7 · p2 — Pattern 2: the block in the third octet (`workout-card`; AddrTiles, BitCells, NumberLine, AnswerRows)
Set from frame 1: the WorkoutFrame, top chip "Pattern 2 · block in the 3rd octet" (phone "Pattern 2"), DeckDot 2.
Work-area stages (v2 positions on the Drawings lanes): **A (mask)** the split chip (desktop (80, 272), phone (40, 286));
AddrTiles desktop y 290–346 (x 80–644); BitCells `big8` under them at desktop y 400 (x 80–520, place values 366, sum
right at x 540); phone AddrTiles y 300–350 (x 44–476), BitCells y 410 (x 40–450, place values 396) with the sum below
(270, 496). The answer rows are OFF during stage A (nothing dimmed under the bits). **B (block)** the mask flies into
card line 2 ("mask 255.255.248.0") and the split chip fades; NumberLine desktop y 340, phone y 350 (`at.y`), octet label
"3rd octet" in the end-tag lane (desktop (80, 400), phone (24, 404); shared request R2). **C (answers)** AnswerRows on
their lanes, in a fixed order (v3, motion S14): desktop column 1 Network (y 430) / Broadcast (470), column 2 (x 520)
First usable (430) / Last usable (470), hosts y 506 in column 1; phone Network 430 / First 468 / Last 506 / Broadcast
544 / Hosts 582. A tag on a row ("all ones") goes RIGHT of the value (desktop start x 400, phone the tag column x 380),
never over it, so it can't meet an end tag at y 400.

b0 SAY: "Card two is the one from the start of class: ten dot twenty dot thirty-seven dot five, slash twenty-one. Network, first, last and broadcast."
- SHOW: «two» the top chip types and DeckDot 2 fills; «start» the card types "10.20.37.5/21"; «Network» the four dashed
  answer rows draw with their labels ("Network", "First usable", "Last usable", "Broadcast"), values "?".

b1 SAY: "Step one, the mask. Twenty-one is eight plus eight plus five. So the mask starts two fifty-five, two fifty-five, then an octet with five ones, then zero."
- SHOW: «mask» the answer rows fade out (0.4 s; they return in b5) and AddrTiles draw empty (stage A); «eight» the
  split chip types "21 = 8" (box 1 glows); «eight#2→e2» "+ 8" (box 2 glows); «five» "+ 5" (box 3 glows; motion M7: no
  tags under the tiles or the card); «fifty-five→m1» box 1 "255";
  «fifty-five#2→m2» box 2 "255"; «ones» a BitCells row under box 3 types 1 1 1 1 1 0 0 0; «zero» box 4 "0".

b2 SAY: "Five ones are one twenty-eight, sixty-four, thirty-two, sixteen and eight. Add them up: two forty-eight. That's the octet that isn't two fifty-five or zero, so this time the block lives in the third octet."
- SHOW: «Five» the five 1 bits glow; «twenty-eight» place value 128 lights; «sixty-four» 64; «thirty-two» 32;
  «sixteen» 16; «eight» 8; «forty-eight» the sum "= 248" and box 3 "248"; «isn't→not» the outlines of boxes 1, 2 and 4 turn dashed (255, 255,
  0: not the one); «block» the block chip lights (no value yet); «third» box 3 gets the amber outline and the split chip adds "→ 3rd
  octet".

b3 SAY: "Step two, the block size. Two fifty-six minus two forty-eight is eight. Counting in the third octet, networks start at zero, eight, sixteen, twenty-four, thirty-two, forty, and so on."
- SHOW: «block» the mask boxes fly into card line 2 "mask 255.255.248.0" (0.6 s), the BitCells and the split chip fade,
  the block chip lights; «eight» the block chip "= 8"; the b chip goes to "not needed"; «third» the NumberLine draws,
  octet label "3rd octet", window 0–48 (desktop; phone window 16–48 with a "0 · 8 …" stub at the left);
  «zero» tick 0 (phone: the stub's "0"); «eight#2→t8» 8 (phone: the stub's "· 8"); «sixteen» 16; «twenty-four» 24;
  «thirty-two» 32; «forty» 40, and the line runs on past 48 with "…".

b4 SAY: "Step three: which block? The third number is thirty-seven, and thirty-seven sits between thirty-two and forty. So it's in the block that starts at thirty-two."
- SHOW: «which» the card's "37" gets an outline; «thirty-seven» a marker "37" drops onto the line; «between» ticks 32
  and 40 pulse; «starts» the band 32–39 fills and the end tag "network starts" sits under 32 (desktop x 613, phone x 270: clear
  of the octet label).

b5 SAY: "Now build the answers. The network copies the octets before the block, ten dot twenty. It puts thirty-two in the block octet, and zero after it. Ten dot twenty dot thirty-two dot zero."
- SHOW: «build» the answer rows fade back in on their lanes (stage C; the NumberLine stays above them); «copies» the card's "10.20"
  glows and flies into the Network row; «thirty-two» ".32" types; «zero» ".0" types; «Ten#2→net» the row glows ✓.

b6 SAY: "The broadcast is one less than the next block. The next block starts at forty, so the third octet is thirty-nine, and the last octet is all ones: two fifty-five. Ten dot twenty dot thirty-nine dot two fifty-five."
- SHOW: «broadcast» the Broadcast row lights and "network starts" fades; «next» the 40 tick gets the end tag "next
  block" (one end tag at a time, so the two never sit 6 units apart: motion S32); «forty» it pulses;
  «thirty-nine» "10.20.39" types; «ones» an "all ones" tag right of the Broadcast value (Set); «fifty-five» ".255"; «Ten» the row ✓.

b7 SAY: "First usable: the network plus one, dot thirty-two dot one. Last usable: the broadcast minus one, dot thirty-nine dot two fifty-four. And h is thirty-two minus twenty-one, eleven. Two to the eleventh, minus two: two thousand and forty-six hosts."
- SHOW: «First» the row types "10.20.32.1"; «Last» "10.20.39"; «fifty-four» ".254"; «h» the h chip lights with the
  caption "32 − 21" (desktop chip caption at y 250; phone the split-chip lane "h = 32 − 21"); «eleven» the h chip "= 11";
  «forty-six» a fifth row "Hosts 2,046" (desktop y 506 column 1; phone y 582).

b8 SAY: "Why zero and two fifty-five in the last octet? Because that whole octet is host bits. The network has every host bit off. The broadcast has every host bit on."
- SHOW: «Why» a "?" pops over the answer rows; «last» the last octets of the Network and Broadcast rows outline; «host» the NumberLine fades and two BitCells
  rows draw empty in its place: desktop `big8` at x 220, y 272 and 352 (cells 48, to y 400), labels "network" /
  "broadcast" end-anchored at x 204 (shared request R3); phone `row8` (cells 44 × 40) at x 118, y 300 and 372, labels over
  their left ends at y 292 / 364 (the shared spec's rule; v3 picks motion N9 over phone N17's narrower x 130 rows, so the
  phone follows the one spec rule: beside the rows "broadcast" ran into the first cell); row 2 ends at y 412, above the
  first answer row's text;
  «off» the first types 00000000; «on» the second types 11111111.

b9 SAY: "One more, quickly, because speed is the point. One seventy-two dot thirty dot two hundred dot nine, slash nineteen. Nineteen is eight, eight and three, and three ones make two twenty-four."
- SHOW: «quickly» the work area clears, the answer rows reset to "?" (only Network and Broadcast this time), h → "not
  needed"; «hundred» the card types "172.30.200.9/19"; «Nineteen#2→n19» the split chip types "19 = 8 + 8 + 3";
  «twenty-four» card line 2 "mask 255.255.224.0".

b10 SAY: "Block thirty-two. Two hundred sits between one ninety-two and two twenty-four. Network: one seventy-two dot thirty dot one ninety-two dot zero. Broadcast: one less than two twenty-four, so one seventy-two dot thirty dot two twenty-three dot two fifty-five."
- SHOW: «Block» the split chip fades, the block chip "= 32", and a NumberLine window 160–256 (ticks 160 · 192 · 224 ·
  256) draws; «hundred» the
  marker "200"; «ninety-two» the band 192–223; «Network» the row types "172.30.192.0"; «Broadcast» the row lights; «less» the 224 tick gets "next block";
  «twenty-three» "172.30.223" types; «fifty-five» ".255".

b11 SAY: "Your turn. Ten dot sixty dot ninety-three dot fourteen, slash twenty-two. Find the network and the broadcast."
- SHOW: «turn» twin reset; «Ten» the card types "10.60.93.14/22"; «network» two dashed rows "Network ?", "Broadcast ?".

b12 SAY: "Pause the video now if you want to work it out. Three, two, one."
- SHOW: «Pause→cd12» the Countdown ring appears and drains; «Three→c3» "3"; «two→c2» "2"; «one→c1» "1".

b13 SAY: "Twenty-two is eight, eight and six, and six ones make two fifty-two. Two fifty-six minus two fifty-two: the block is four, in the third octet. The quick way to find the block: four goes into ninety-three twenty-three times, and twenty-three fours is ninety-two. So ninety-three sits between ninety-two and ninety-six."
- SHOW: «Twenty-two» the split chip types "22 = 8 + 8 + 6"; «fifty-two» card line 2 "mask 255.255.252.0"; «four» the
  block chip "= 4" (h and b "not needed"); «third» the split chip fades and a NumberLine window 84–100 (ticks 84 · 88 ·
  92 · 96 · 100) draws; «Ninety-three» the marker "93" HOPS in from 84 tick by tick (84 → 88 → 92, `hop`, 0.9 s: the
  counting the narration praises, motion S38); «ninety-two» it lands and the band 92–95 fills.

b14 SAY: "Network: ten dot sixty dot ninety-two dot zero. Broadcast: one less than ninety-six, so ten dot sixty dot ninety-five dot two fifty-five. If you found ninety-two by dividing or by counting in fours, you've got this card."
- SHOW: «Network» the row types "10.60.92.0"; «Broadcast» the row lights; «less» the 96 tick gets "next block";
  «ninety-five» "10.60.95" types; «fifty-five» ".255"; «counting» the ticks 84, 88, 92 pulse in
  turn; «card» DeckDot 2 gets its ✓.
- Motion: stage A (boxes, bits) → B (line, marker, band) → C (rows typing); each cue moves one object. Longest quiet
  stretch: 12 words (≈ 4.8 s at 150 wpm, 4.1 s at 175).
- Phone: the NumberLine never shows more than 6 numbered ticks (window 16–48 plus a stub; 160–256; 84–100); answer
  values are mono 21, ≤ 14 characters ("172.30.223.255" ends at x 362); markers sit at y 270–300, under the ThreeNums
  strip (phone M2).

### 8 · p3 — Pattern 3: the second octet, or no block (`workout-card`; AddrTiles, NumberLine, AnswerRows)
Set from frame 1: the WorkoutFrame, top chip "Pattern 3 · 2nd octet, or none" (phone "Pattern 3"), DeckDot 3. On the
Drawings lanes: AddrTiles desktop y 290–346 / phone 300–350 (tags under the tiles at desktop 372 / phone 374: nothing
else is under them in this scene); NumberLine `at.y` desktop 340 / phone 350, octet label "2nd octet" in the end-tag
lane; answer rows Network and Broadcast only (desktop y 430, two columns; phone y 430 / 468); range chips (b4–b5)
desktop centred (480, 450), phone two lines centred at y 440 / 466 (the answer rows are off then).

b0 SAY: "Card three moves the block one octet to the left. Ten dot one hundred dot five dot one, slash twelve."
- SHOW: «three» the top chip and DeckDot 3; «left» a small four-box AddrTiles row in the work area with an outline that
  slides from box 3 to box 2 (0.6 s) and fades; «Ten» the card types "10.100.5.1/12".

b1 SAY: "Twelve is eight plus four. So the mask is two fifty-five, then four ones, two forty, then zero and zero. The interesting octet is now the second one. The block: two fifty-six minus two forty, sixteen."
- SHOW: «Twelve» the split chip types "12 = 8 + 4"; «four» box 2 tag "4 ones"; «forty» box 2 "240"; «zero» boxes 3
  and 4 "0", "0"; «second» box 2 outlined, its tag becomes "2nd octet"; «sixteen» the mask flies into card line 2 "mask 255.240.0.0" and the block chip "= 16".

b2 SAY: "Count in sixteens in the second octet: zero, sixteen, thirty-two, forty-eight. Then sixty-four, eighty, ninety-six, one twelve. One hundred sits between ninety-six and one twelve, so the block starts at ninety-six."
- SHOW: «sixteens» the split chip and the tiles fade and the NumberLine draws (desktop window 0–128, nine ticks 100 apart; phone window 64–128 with a stub
  "0 · 16 · 32 · 48 …" whose parts appear on the first four numbers); «zero» 0; «sixteen» 16; «thirty-two» 32;
  «forty-eight» 48; «sixty-four» 64; «eighty» 80; «ninety-six» 96; «twelve» 112; «hundred» the marker "100";
  «starts» the band 96–111. (v2 SAY: the count splits into two sentences so no phone subtitle passes 72 characters,
  phone M16.)

b3 SAY: "Network: ten dot ninety-six dot zero dot zero. Every octet after the block octet is zero. The broadcast: one twelve minus one is one eleven, then two fifty-fives. Ten dot one eleven dot two fifty-five dot two fifty-five."
- SHOW: «Network» the row types "10.96.0.0"; «after» its two trailing ".0" pulse; «broadcast» the Broadcast row
  lights and the 112 tick gets "next block"; «eleven» "10.111" types; «fifty-fives» ".255.255" types; «Ten#2→bc» ✓.

b4 SAY: "This explains a range you met in part two. The private block one seventy-two dot sixteen, slash twelve, has the same block of sixteen in the second octet. It starts at sixteen and ends at sixteen plus sixteen minus one: thirty-one. That's why the private range runs from one seventy-two dot sixteen to one seventy-two dot thirty-one."
- SHOW: «explains» the answer rows fade; «range» card line 2 shows "172.16.0.0/12"; «private» it adds " · private (RFC1918)"; «same» the
  NumberLine's window becomes 0–48 (ticks 0 · 16 · 32 · 48); «starts» the band 16–31 fills; «minus» the end tag
  "16 + 16 − 1" under 31 (desktop x 597, phone x 336); «thirty-one» it ends "= 31"; «runs» a range chip "172.16.0.0 –
  172.31.255.255" (Set position).

b5 SAY: "Carrier-grade NAT's range, the space internet providers use for customers behind their own NAT, is one hundred dot sixty-four, slash ten. Ten is eight plus two, so the mask's second octet is one ninety-two, and two fifty-six minus one ninety-two is sixty-four. So it runs up to one hundred dot one twenty-seven."
- SHOW: «Carrier-grade» card line 2 becomes "carrier-grade NAT"; «providers» a small chip "provider ↔ customers" in the split-chip
  lane (the card has no room under it, motion M7); «own» it adds "· their NAT"; «sixty-four» line 2 adds ": 100.64.0.0"; «ten» it adds "/10"; «sixty-four#2→b64» the block chip
  "= 64" and the window becomes 0–192 (ticks 0 · 64 · 128 · 192); «second» the band 64–127; «twenty-seven» the range
  chip "100.64.0.0 – 100.127.255.255".

b6 SAY: "And when every mask octet is two fifty-five or zero, there's no block to find at all. One seventy-two dot twenty dot nine dot nine, slash sixteen. Keep the two fifty-five octets, one seventy-two dot twenty. Then zeros for the network, and two fifty-fives for the broadcast. The same works for slash eight and slash twenty-four."
- SHOW: «every» the NumberLine and range chip fade and AddrTiles draw the mask "255 · 255 · 0 · 0"; «block» the block
  chip "none" (`off`) with the caption "255s and 0s only" (desktop
  chip caption y 250 at x 656; phone the split-chip lane; v3: 17 characters overflowed the chip, motion N8 / phone N15,
  motion's wording kept); «nine» card line 1
  "172.20.9.9/16", line 2 "mask 255.255.0.0"; «Keep» AddrTiles "172 · 20 · __ · __" with the first two glowing;
  «zeros» the Network row "172.20.0.0"; «broadcast» the Broadcast row "172.20.255.255"; «eight» a chip "/8 · /16 · /24:
  no block" under the rows (desktop start (80, 506); phone (40, 520)).

b7 SAY: "Your turn. Ten dot seventy-seven dot two hundred dot three, slash eleven. Network and broadcast?"
- SHOW: «turn» twin reset; «Ten» the card types "10.77.200.3/11"; «Network» the two dashed rows.

b8 SAY: "Pause the video now if you want to work it out. Three, two, one."
- SHOW: «Pause→cd8» the Countdown ring; «Three→c3» "3"; «two→c2» "2"; «one→c1» "1".

b9 SAY: "Eleven is eight plus three: two fifty-five, two twenty-four, zero, zero. Block thirty-two, in the second octet: zero, thirty-two, sixty-four, ninety-six. Seventy-seven sits between sixty-four and ninety-six."
- SHOW: «Eleven» the split chip types "11 = 8 + 3"; «twenty-four» card line 2 "mask 255.224.0.0"; «Block» the split
  chip fades, the block chip "= 32", and the NumberLine "2nd octet" window 0–128 (ticks 0 · 32 · 64 · 96 · 128) draws;
  «zero#3→t0» 0; «thirty-two#2→t32» 32; «sixty-four» 64; «ninety-six» 96; «Seventy-seven» the marker "77" hops in tick by
  tick (0 → 32 → 64, `hop`, motion S38) and the band 64–95 fills.

b10 SAY: "Network: ten dot sixty-four dot zero dot zero. Broadcast: ten dot ninety-five dot two fifty-five dot two fifty-five. And notice: the two hundred didn't matter at all. Once the block is in the second octet, everything after it is host bits."
- SHOW: «Network» the row types "10.64.0.0"; «Broadcast» the row lights; «ninety-five» "10.95" types; «fifty-five»
  ".255.255"; «notice» the card glows; «hundred» its "200" glows; «matter» the
  card's ".200.3" gets an amber outline; «second» the "77" octet is outlined; «host» a tag "→ after it: host bits" types right of the octet label in the end-tag lane (desktop start (200, 400);
  phone start (134, 404); the card has no room under it, motion M7); DeckDot 3 ✓.
- Motion: box outline → ticks → marker → rows; the range chips in b4–b5 move the band, not new pictures. Longest quiet
  stretch: 11 words (≈ 4.4 s at 150 wpm, 3.8 s at 175).
- Phone: window stubs keep ≤ 6 numbered ticks; the RFC1918 and CGNAT range chips wrap to two lines (y 440 / 466);
  markers at y 270–300, under the ThreeNums strip.

### 9 · p4 — Pattern 4: a dotted mask (`workout-card`; MaskLadder row, BitCells, NumberLine, AnswerRows)
Set from frame 1: the WorkoutFrame, top chip "Pattern 4 · a dotted mask" (phone "Pattern 4"), DeckDot 4. On the
Drawings lanes (v2, motion M7): the split chip (desktop (80, 272), phone (40, 286)); MaskLadder desktop boxes y 330–378
(ones-count row y 310, so it clears the chip), phone two rows, boxes y 330–374 and 400–444, counts above each; BitCells
`big8` rows: the 250 row desktop x 80, y 300 (place values 266) with its ✕ tag at the row's right end (start (540,
330)), the model row desktop x 80, y 420, label "a mask" over it at 386 (shared request R3); phone the 250 row y 330
(places 316, its tag "not a mask octet" in the split-chip lane), the model row y 440 (label 432); b8's 236 row desktop
y 440 (places 406), phone y 480 (places 466), under the MaskLadder. The twin's bonus question rides on the card: desktop
line 2 "Prefix? Network? Bonus: 255.255.255.236 a mask?" (47 characters, ends ≈ x 640), phone line 3 "Bonus:
255.255.255.236?". The "dotted mask" tag sits in the card's right zone under the mode tag (desktop centred (842, 138);
phone the top chip's second half).

b0 SAY: "Card four gives you the mask in dotted form, the way a real device shows it. Ten dot one dot seventy-seven dot nine, mask two fifty-five, two fifty-five, two forty-eight, zero."
- SHOW: «four» the top chip and DeckDot 4; «dotted» a tag "dotted mask" (Set position); «device» it becomes "how devices
  show it"; «Ten» card line 1 "10.1.77.9"; «mask#2→mask2» line 2 "mask 255.255." types; «forty-eight» "248."; «zero» "0".

b1 SAY: "Turn it into a prefix by counting the ones. Two fifty-five is eight ones. Two forty-eight is five: it's one of the nine mask values, the one with five ones. So eight, plus eight, plus five, plus zero: slash twenty-one."
- SHOW: «prefix» a prefix slot "/ ?" appears after the card's mask; «counting» MaskLadder draws with its ones-count row
  (the kit's row, back); «eight» 255's count "8" glows;
  «five» 248's count "5" glows; «nine» the row pulses once; «plus» the split chip types "8 + 8 + 5 + 0" (1.2 s;
  motion M7: no tags under the card); «twenty-one» the chip adds "= /21" and the card's mask line ends "= /21".

b2 SAY: "From there, it's card two again. Block eight in the third octet. Seventy-seven sits between seventy-two and eighty. Network: ten dot one dot seventy-two dot zero. Broadcast: ten dot one dot seventy-nine dot two fifty-five."
- SHOW: «again» MaskLadder and the split chip fade and DeckDot 2 pulses; «Block» the block chip "= 8" and a NumberLine
  "3rd octet", window 64–88 (64 · 72 · 80 · 88), draws; «Seventy-seven» the marker "77"; «seventy-two» the band 72–79; «Network» the
  row types "10.1.72.0"; «Broadcast» the row lights; «seventy-nine» "10.1.79" types; «fifty-five» ".255".

b3 SAY: "This card has a second trick. Is two fifty-five, two fifty-five, two fifty-five, two fifty a valid mask? Write two fifty in binary: five ones, then a zero, a one, and a zero. There's a gap in the middle of the ones."
- SHOW: «trick» the line and rows fade; «valid» card line 2 becomes "255.255.255.250 · a mask?"; «binary» a BitCells
  `big8` row draws empty under its place values (Set: desktop y 300, phone 330); «ones» 1 1 1 1 1 type; «zero→z1» 0 types; «one→o1» 1; «zero#2→z2» 0;
  «middle» the 0 in the 4s place gets an amber outline.

b4 SAY: "A mask is all ones, then all zeros, with no gaps. So two fifty can't be a mask octet, and that's why there are only nine values. Two fifty-five, two fifty-five, zero, two fifty-five fails too: ones after zeros. If an octet isn't one of the nine, or ones come back after a zero, the mask is invalid."
- SHOW: «ones» a model BitCells "11111000" draws under the 250 row (Set: desktop y 420, phone 440), labelled "a mask"
  over its left end (motion M6: beside the 250 row it ran off the frame); «zeros» its zeros glow; «gaps» it gets a ✓; «can't» a neutral ✕ and the tag "not a mask octet" on 250 (Set positions);
  «nine» the BitCells rows fade and MaskLadder returns with 250 as its outside box (✕); «zero» card line 2 becomes
  "255.255.0.255 · a mask?"; «after» its last octet gets an amber outline and a neutral ✕; «isn't» the MaskLadder row's frame
  glows; «back» the 255.255.0.255 ✕ pulses; «invalid» both ✕ pulse.

b5 SAY: "Your turn, two questions. A host is one seventy-two dot sixteen dot one fifty dot twenty, with mask two fifty-five, two fifty-five, one ninety-two, zero. What's the prefix, and what's the network? And a bonus: is two fifty-five, two fifty-five, two fifty-five, two thirty-six a real mask?"
- SHOW: «turn» twin reset; «host» card line 1 "172.16.150.20"; «mask» it adds " mask 255.255.192.0"; «prefix» line 2
  "Prefix? Network?"; «bonus» line 2 adds "Bonus: 255.255.255." (phone: card line 3 "Bonus: 255.255.255."); «thirty-six»
  it adds "236 a mask?" (phone "236?").

b6 SAY: "Same steps as the worked one. Pause now if you like. Three, two, one."
- SHOW: «Same→cd6» the Countdown ring; «Three→c3» "3"; «two→c2» "2"; «one#2→c1» "1".

b7 SAY: "One ninety-two is two ones, so eight, eight, two, zero: slash eighteen. The block is sixty-four, in the third octet: zero, sixty-four, one twenty-eight, one ninety-two. One fifty sits in the block that starts at one twenty-eight. Network: one seventy-two dot sixteen dot one twenty-eight dot zero."
- SHOW: «two» the split chip types "192 = 2 ones" (motion M7: the card has no room above its 192); «eighteen» it adds
  "→ /18" and the card's line 1 ends "= /18"; «sixty-four» the chip fades, the block chip "= 64", and a NumberLine "3rd
  octet", window 0–256 (0 · 64 · 128 · 192 · 256), draws; «zero#2→t0» 0; «sixty-four#2→t64» 64;
  «twenty-eight» 128; «ninety-two#2→t192» 192; «fifty» the marker "150" hops in tick by tick (0 → 64 → 128, `hop`, motion S38); «starts» the band 128–191; «Network» the row
  types "172.16.128.0".

b8 SAY: "And two thirty-six? It's not one of the nine. In binary it's three ones, a zero, two ones, then two zeros: a zero inside the ones. Not a mask. Checking it against the list of nine is the fastest way to spot it."
- SHOW: «thirty-six» the card's bonus glows; «nine» the NumberLine and the answer row fade and MaskLadder returns with
  236 as its outside box; «binary» a BitCells `big8` row draws empty under it (Set: desktop y 440, phone 480); «three» 1 1 1 type; «zero» 0; «two#2→ones2» 1 1; «zeros» 0 0; «inside» the 0 in place 4 (the 16s place) gets an amber outline; «mask» a
  neutral ✕ on 236; «fastest» DeckDot 4 gets its ✓.
- Motion: one picture per sentence (mask row → tags → line → bits → ✕). Longest quiet stretch: 12 words (≈ 4.8 s at 150 wpm, 4.1 s at 175).
- Phone: MaskLadder in two rows (5 + 4, the outside box at the end of row 2); BitCells cells 46; no row and line at once;
  the 250 row's tag "not a mask octet" sits in the split-chip lane (the row ends at x 450).

### 10 · p5 — Pattern 5: is it usable? (`workout-card`; NumberLine with `pieces`, AnswerRows)
Set from frame 1: the WorkoutFrame, top chip "Pattern 5 · is it usable?" (phone "Pattern 5"), DeckDot 5. NumberLine
(`at.y` desktop 340 / phone 350) "3rd octet" window 4–16 (ticks 4 · 8 · 12 · 16 at desktop x 80 / 347 / 613 / 880,
phone x 44 / 195 / 345 / 496) with minor ticks 9 · 10 · 11 numbered inside the 8–12 block (desktop 66 units apart;
phone 38 apart, numbers 19 units). Answer rows: Network and Broadcast (desktop y 430, two columns; phone y 430 / 468).
The **pieces strip** of b4 is NumberLine's `pieces` state (the block's span drawn as four /24-sized pieces with their
inner joints labelled): joint labels in the tick-label lane (".255" sides, desktop 372 / phone 380) and the end-tag
lane (".0" sides, 400 / 404); the strip's two ends desktop start-anchored at x 80 and end-anchored at x 880, phone
start-anchored at x 24 and end-anchored at x 516 (phone S: centred at x 496 they ran off the frame), as two lines
(desktop y 400 / 424, phone 404 / 428). On «trap» the answer rows and the octet label fade (both are done), so the
pieces own the lanes.

b0 SAY: "Card five: a host is given ten dot five dot eleven dot two fifty-five, slash twenty-two. Can it use that address?"
- SHOW: «five» the top chip and DeckDot 5; «host» the card types "10.5.11.255"; «twenty-two» it adds "/22"; «use» line 2 "Usable?".

b1 SAY: "Don't judge it by the last number. Work it out. Slash twenty-two is two fifty-two in the third octet, so the block is four. Eight, nine, ten and eleven make one block."
- SHOW: «judge» the card's ".255" gets an amber outline and the tag "looks like a broadcast"; «Work» the tag fades;
  «fifty-two» card line 2 "mask 255.255.252.0 · usable?"; «four» the block chip "= 4" (h and b "not needed") and the
  NumberLine draws; «Eight» the band starts at 8; «nine» minor tick 9; «ten» 10; «eleven» 11, the band 8–11 completes
  and the marker "11" drops.

b2 SAY: "Network: ten dot five dot eight dot zero. The next block starts at twelve, so the broadcast is ten dot five dot eleven dot two fifty-five. That's this exact address. It's the broadcast, so no host can use it."
- SHOW: «Network» the row lights; «eight» "10.5.8" types; «zero» ".0"; «twelve» the 12 tick gets "next block"; «broadcast» the row types
  "10.5.11.255"; «exact» a thin line joins the card's address and the row, both glow; «use» a neutral ✕ tag "not
  usable" on the card.

b3 SAY: "Now change one digit: ten dot five dot ten dot two fifty-five. It still ends in two fifty-five. But this block's broadcast is eleven dot two fifty-five, so ten dot two fifty-five is an ordinary, usable host."
- SHOW: «change» the card's "11" gets an outline and the ✕ tag fades; «ten#2→swap» it crossfades to "10"; «ends» its
  ".255" gets an amber outline; «broadcast» the Broadcast row pulses; «eleven» its "11" gets an outline; «ordinary» the marker moves to 10 inside the band; «usable» a ✓ tag "usable
  host" on the card.

b4 SAY: "That's the trap. In any subnet bigger than a slash twenty-four, meaning a shorter prefix like this slash twenty-two, an address ending in dot zero or dot two fifty-five can be a normal host. Only the very first and the very last address of the whole block are reserved."
- SHOW: «trap» an amber "trap" pill (desktop by the card's mode tag (842, 138); phone the top chip's second half); the
  answer rows and the octet label fade; «bigger» the window eases from 4–16 to 8–12 (0.6 s; v3 motion S13: at 4–16 the ".255"
  joint labels would sit 67 units apart) and the NumberLine becomes the pieces strip: the block drawn as four pieces
  "8 · 9 · 10 · 11", each one /24-sized run; «zero» the inner joints' ".0" sides label "9.0", "10.0", "11.0";
  «fifty-five» the ".255" sides label "8.255", "9.255", "10.255"; «normal» the six inner labels get small ✓; «first»
  the strip's left end "8.0" / "network" (two lines, Set position); «last» the right end "11.255" / "broadcast".
- Phone: pieces labelled 8 · 9 · 10 · 11 (x 44–496); each inner joint gets one tag "host" under it (19 units, y 380);
  the ends get the two-line tags "8.0" / "network" (start-anchored x 24) and "11.255" / "broadcast" (end-anchored x
  516) at y 404 / 428.

b5 SAY: "Your turn. Both of these are slash nineteen: ten dot nine dot sixty-four dot zero, and ten dot nine dot ninety-five dot zero. Which one can a host use?"
- SHOW: «turn» twin reset; «nineteen» card line 1 "Both /19:"; «sixty-four» it adds "10.9.64.0"; «ninety-five» "and
  10.9.95.0"; «Which» line 2 "Which can a host use?" (phone: three lines).

b6 SAY: "Pencil ready? Pause now. Three, two, one."
- SHOW: «Pencil→cd6» the Countdown ring; «Three→c3» "3"; «two→c2» "2"; «one→c1» "1".

b7 SAY: "Slash nineteen is two twenty-four in the third octet: block thirty-two. Both sit in the block from sixty-four to ninety-five. So ten dot nine dot sixty-four dot zero is the very first address: the network. Not usable."
- SHOW: «twenty-four» card line 2 "mask 255.255.224.0"; «thirty-two» the block chip "= 32" and a NumberLine window
  32–128 (32 · 64 · 96 · 128) draws; «Both» markers "64" and "95" drop (two markers, so no hop here: S38 is applied to
  the one-marker twins p2–p4); «ninety-five» the band 64–95; «first» the 64
  marker's tag "network"; «usable» a neutral ✕ on "10.9.64.0" in the card.

b8 SAY: "And ten dot nine dot ninety-five dot zero only looks like a network address. The broadcast is ninety-five dot two fifty-five, so ninety-five dot zero is a normal host. If you found the block first, well done. Five cards down, five to go: we're halfway. If one felt fast, that's normal: replay it before you go on."
- SHOW: «looks» the card's "10.9.95.0" gets an amber outline; «broadcast» a Broadcast row "10.9.95.255"; «normal» a ✓
  tag "host" on "10.9.95.0"; «found» the band pulses; «cards» DeckDots 1–5 pulse in turn; «halfway» DeckDot 5 gets its ✓ and a "halfway" pill appears
  end-anchored at (652, 48), left of the dots (motion S31: between dots 8 units apart it covered them; phone "5 / 10 ·
  halfway").
- Motion: ticks → band → rows → the strip's joint labels; one event per cue. Longest quiet stretch: 12 words (≈ 4.8 s at 150 wpm, 4.1 s at 175).
- Phone: the NumberLine window 4–16 has four numbered ticks plus the minor 9 · 10 · 11 inside the band (38 apart); b7's
  markers "64" (x 195) and "95" (x 341) are 146 apart, both above the line at y 270–300; answer rows y 430 / 468.
### 11 · p6 — Pattern 6: counting subnets (`workout-card`; SplitBar, AnswerRows)
Set from frame 1: the WorkoutFrame, top chip "Pattern 6 · counting subnets" (phone "Pattern 6"), DeckDot 6. SplitBar
(y = `at.y`, the strip's bottom): desktop x 80–880, y 344 (strip 300–344), segment labels 19/700 under the segments at
y 370 (≤ 5 labels at once: ".0", ".16", ".32", ".48", "…", ".240"); phone x 24–516, y 356 (strip 312–356), labels y 380,
≤ 4 at once (".0", ".16", ".32", "…"). Tags ("16 subnets", "4,094 hosts each") start-anchored at desktop (80, 420) /
(80, 456), phone (40, 430) / (40, 466); b2's neutral ✕ chip "4,096" and caption "− 2 = network + broadcast" at desktop
(520, 456) / (520, 482), phone centred (270, 500) / (270, 526) (motion p6 CHECK); they fade on b3 «list», before the
answer row (desktop y 490; phone y 560) appears. Chip captions ("20 − 16", "2¹³ = 8,192") desktop under the chip at
y 250, phone in the split-chip lane.

b0 SAY: "Card six counts subnets, and the twist is where you start. One seventy-two dot sixteen dot zero dot zero, slash sixteen, split into slash twenties. How many subnets, and how many hosts in each?"
- SHOW: «six» the top chip and DeckDot 6; «twist» an amber tag "the start isn't /24"; «start» it pulses; «split» the
  card types "172.16.0.0/16 → /20s"; «hosts» line 2 "Subnets? Hosts each?".

b1 SAY: "This is where b earns its place. b is the new prefix minus the old one: twenty minus sixteen, four. Two to the fourth: sixteen subnets."
- SHOW: «b» the b chip lights; «minus» a caption "20 − 16" (Set: chip caption); «four» the b chip "= 4"; «fourth» (phone: the caption fades so the
  bar's title "172.16.0.0/16" has the lane, v3 motion C4) the SplitBar
  "172.16.0.0/16" draws and splits into 16 segments (1 s); «subnets» the tag "2⁴ = 16 subnets".

b2 SAY: "And h is thirty-two minus twenty: twelve. Two to the twelfth, minus two: four thousand ninety-four hosts in each. Not four thousand ninety-six: the minus two is the network and broadcast addresses."
- SHOW: «h» the h chip lights; «twelve» "= 12"; «ninety-four» the tag "4,094 hosts each"; «Not» a neutral ✕ chip
  "4,096"; «network» a caption "− 2 = network + broadcast".

b3 SAY: "Can you list them? The block is sixteen in the third octet, so they start at dot zero, dot sixteen, dot thirty-two, dot forty-eight, and on up. The third one is one seventy-two dot sixteen dot thirty-two dot zero, slash twenty. The last one starts at dot two forty."
- SHOW: «list» the ✕ chip and caption fade and the 16 segments pulse left to right; «block» the block chip "= 16"; «zero» segment 1 ".0";
  «sixteen#2→s16» segment 2 ".16"; «thirty-two» segment 3 ".32"; «forty-eight» segment 4 ".48"; «up» "…" over 5–15;
  «third#2→third» segment 3 glows and the answer row "3rd: 172.16.32.0"; «twenty» it adds "/20"; «last» segment 16 ".240".

b4 SAY: "Turn it around. From the same slash sixteen, you need subnets of at least five hundred hosts. Card one says that's a slash twenty-three. So b is twenty-three minus sixteen: seven. Two to the seventh: one hundred twenty-eight subnets."
- SHOW: «around» the labels and answer row fade and the SplitBar shows one whole bar again; «same» its label
  "172.16.0.0/16" pulses; «hundred» card line 2
  "Subnets of ≥ 500 hosts?"; «one» DeckDot 1 pulses and the
  h chip "= 9"; «twenty-three» the card adds "→ /23s"; «seven» the b chip "= 7"; «seventh» the SplitBar re-splits into
  128 thin segments (no labels); «twenty-eight» the tag "2⁷ = 128 subnets".

b5 SAY: "One more count you'll see: how many slash twenty-sixes fit in a slash twenty-two? Don't list them. b is twenty-six minus twenty-two, four. So, sixteen."
- SHOW: «count» card line 2 clears; «twenty-sixes» it types "/26s in"; «twenty-two» "a /22?"; «list» the SplitBar fades; «four» the b chip "= 4"; «sixteen» the tag
  "2⁴ = 16".

b6 PIN exam SAY: "On the exam, subnets are two to the b, with no minus two. Some older books subtract two, because old rules and early routers avoided the first and last subnets. Modern equipment uses them all, and so does the exam."
- PIN (exam, narrated; the card shows the narration without "On the exam,"; `pin.at: 'bottom'` over the work area).

b7 SAY: "Your turn. One seventy-two dot twenty dot zero dot zero, slash sixteen, split into slash nineteens. How many subnets, how many hosts in each, and where does the fifth subnet start?"
- SHOW: «turn» twin reset; «split» the card types "172.20.0.0/16 → /19s"; «hosts» line 2 "Subnets? Hosts each? The
  5th?"; «fifth» "The 5th?" gets an amber outline.

b8 SAY: "Now you do the lifting. Three, two, one."
- SHOW: «Now→cd8» the Countdown ring; «Three→c3» "3"; «two→c2» "2"; «one→c1» "1".

b9 SAY: "b is nineteen minus sixteen: three, so eight subnets. h is thirty-two minus nineteen: thirteen. Two to the thirteenth is eight thousand one ninety-two; minus two, eight thousand one hundred ninety hosts each."
- SHOW: «b» the b chip lights; «three» "= 3"; «eight» the SplitBar "172.20.0.0/16" draws and splits into 8, the tag
  "8 subnets"; «thirteen» the h chip "= 13"; «thirteenth» the h chip's caption "2¹³ = 8,192" (the one power the toolkit added); «ninety» the tag "8,190 hosts each".

b10 SAY: "The block is thirty-two in the third octet: zero, thirty-two, sixty-four, ninety-six, and the fifth one starts at one twenty-eight. That's one seventy-two dot twenty dot one twenty-eight dot zero, on a slash nineteen. Dot zero is counted as the first subnet: that's the habit the exam expects."
- SHOW: «block» the block chip "= 32"; «zero» segment 1 ".0"; «thirty-two#2→s32» segment 2 ".32"; «sixty-four»
  segment 3 ".64"; «ninety-six» segment 4 ".96"; «fifth» segment 5 ".128" glows; «seventy-two» the answer row "5th:
  172.20.128.0"; «nineteen» it adds "/19"; «counted» segment 1 pulses with a "1st" tag; «habit» DeckDot 6 gets its ✓.
- Motion: one split, label or tag per cue; the 16- and 128-way splits run ≤ 1.2 s. Longest quiet stretch: 12 words (≈ 4.8 s at 150 wpm, 4.1 s at 175).
- Phone: the 128 segments are 3.5 units each (no labels); labels never more than four at once. b10's SAY (v2) puts the
  address in its own subtitle ("That's one seventy-two … dot zero," / "on a slash nineteen."), phone M16.

### 12 · p7 — Pattern 7: subnets and hosts together (`workout-card`; TwoSides, PowLadder, SplitBar)
Set from frame 1: the WorkoutFrame, top chip "Pattern 7 · subnets and hosts" (phone "Pattern 7"), DeckDot 7.
**TwoSides** (new, small): two gauge rows, "Subnets" and "Hosts", each `need` ("≥ 6"), `have` ("8") and a ✓ / neutral
✕; desktop x 80–600 at y 280 and 324 (20/700: label x 80, need x 230, have x 380, ✓/✕ x 560), a small PowLadder at
x 640–900 (header y 254, two rows at y 280 / 320: motion p7 CHECK); the ↔ text "more of one, less of the other" start
(80, 372); the SplitBar y 450 (`at.y`; strip 406–450, x 80–880; while b4's `extra` ghosts show it shortens to x 80–600
with the ghosts to x 860, shared request R4, motion M29), its "spare" tag at y 474; b5's fix chips start (80, 500) and
(420, 500); b9's answer pill centred (480, 500). Phone: gauge rows y 288 / 326 (label x 40, need x 150 so "≥ 40 → /26"
ends ≈ x 256, have x 330, ✓/✕ x 470); the ladder x 40, header y 360, rows 386 / 420; the ↔ text centred (270, 470); the SplitBar y 540 (strip
496–540, x 24–516; x 24–420 while the ghosts show), "spare" y 564; the fix chips as one line centred (270, 600) and the
answer pill (270, 600) (each fades before the next appears).

b0 SAY: "Card seven asks for both at once. From one ninety-two dot one sixty-eight dot one dot zero, slash twenty-four, you need six subnets, all the same size, each with at least twenty-five hosts."
- SHOW: «seven» the top chip and DeckDot 7; «both» the two gauge rows draw, "Subnets ≥ ?" and "Hosts ≥ ?"; «ninety-two»
  the card types "192.168.1.0"; «twenty-four» "/24"; «six» line 2 "6 subnets" and the Subnets row "≥ 6"; «twenty-five» line 2 adds "· ≥ 25
  hosts each" and the Hosts row "≥ 25"; «same» line 2 adds "· equal size" (v3: the SAY now says "all the same size" before the host
  count, so this fires before «twenty-five»; the old "six subnets of / at least…" subtitle ended on "of").

b1 SAY: "Start with the subnets. Find the smallest b, so that two to the b is at least six. Two to the second is four: too few. Two to the third is eight. So b is three, and the prefix is twenty-four plus three: slash twenty-seven."
- SHOW: «subnets» the Subnets row lights; «smallest» the small PowLadder (mode subnets, "b · 2^b"); «least» its "need ≥ 6" chip; «second» row "2 · 4";
  «few» a neutral ✕; «third» row "3 · 8" ✓; «three» the b chip "= 3"; «twenty-seven» the card adds "→ /27" and the
  SplitBar "192.168.1.0/24" splits into 8. (v2 SAY: "two to the b" no longer straddles two subtitles, phone S.)

b2 SAY: "Now check the hosts. A slash twenty-seven leaves five host bits: two to the fifth, minus two, thirty. Thirty is at least twenty-five, so it works, with two subnets to spare."
- SHOW: «hosts» the Hosts row lights; «five» the h chip "= 5"; «thirty» the Hosts row "have 30"; «works» both rows ✓
  (Subnets "have 8"); «spare» split-bar segments 7 and 8 turn dashed with the tag "spare".

b3 SAY: "Now change one number: six subnets of at least forty hosts. Will that still fit in the same slash twenty-four? Take a guess."
- SHOW: «change» card line 2 becomes "6 subnets · ≥ 40 hosts each", "40" amber; «forty» the Hosts row "≥ 40" and both
  ✓ clear; «fit» both rows show "?"; «guess» the "?" pulse.

b4 SAY: "It won't. Forty hosts need six host bits, a slash twenty-six. But a slash twenty-four holds only four slash twenty-sixes, and you need six. Good if you checked both sides: the subnet count and the host count pull against each other, so always test both."
- SHOW: «won't» a neutral ✕ pill "won't fit"; «six» the h chip "= 6"; «twenty-six» the Hosts row: need "≥ 40 → /26", have "62" ✓ (phone S34: "/26 · have 62" ran into the ✓ column);
  «four» the SplitBar re-splits into 4 (shortened, Set) and two dashed ghost segments "5" and "6" hang off its right end
  with a neutral ✕, the Subnets row "have 4 ✕"; «Good» the ghost segments fade; «subnet» the Subnets row pulses; «host#2→hostc» the Hosts row pulses; «pull» a ↔ arrow between the rows and the text "more of one,
  less of the other" (Set position); «test» both rows glow.

b5 SAY: "The fix: start from a bigger block. A slash twenty-three holds eight slash twenty-sixes, so six fit. Or use VLSM, different sizes from one block, if they don't all need forty."
- SHOW: «bigger» a chip "fix: a bigger block (/23)"; «VLSM» a second chip "or VLSM" (Set positions; phone one line).

b6 SAY: "Your turn. From one ninety-two dot one sixty-eight dot eight dot zero, slash twenty-four, you need ten equal subnets, each with at least twenty hosts. Can it be done?"
- SHOW: «turn» twin reset (the rows reset to "?"); «eight» the card types "192.168.8.0/24" (v3 SAY: ", each with at
  least twenty hosts", so no subtitle ends on "of"); «ten» line 2 "10 equal
  subnets"; «twenty» it adds "· ≥ 20 hosts each"; «done» "Possible?".

b7 SAY: "Pause now. Three, two, one."
- SHOW: «Pause→cd7» the Countdown ring; «Three→c3» "3"; «two→c2» "2"; «one→c1» "1".

b8 SAY: "Ten subnets need four borrowed bits, because two to the third is only eight. That makes slash twenty-eights, and a slash twenty-eight has only fourteen hosts. Not enough."
- SHOW: «Ten» the Subnets row "≥ 10" and the Hosts row "≥ 20"; «four» the b chip "= 4" and the ladder row "4 · 16 ✓";
  «eight» the row "3 · 8" above it with a neutral ✕; «twenty-eights» the card adds "→ /28s?"; «fourteen» the Hosts row
  "have 14 ✕" (neutral).

b9 SAY: "Try the other side. Twenty hosts need a slash twenty-seven, and one slash twenty-four holds only eight of those. Not enough either. Neither side works, so no: not from one slash twenty-four. If you tested both directions, that's exactly the method."
- SHOW: «other» the Hosts row lights; «twenty-seven» the h chip "= 5 → /27"; «eight» the Subnets row "have 8 ✕";
  «Neither» both rows' ✕ pulse; «no» the answer pill "No: not from one /24" (Set position); «tested» DeckDot 7 gets its ✓.
- Motion: row → ladder → bar per cue; the ghost segments are b4's one main move. Longest quiet stretch: 11 words (≈ 4.4 s at 150 wpm, 3.8 s at 175).
- Phone: positions in the Set; the need column carries the prefix ("≥ 40 → /26") so "have" stays a number; nothing
  below y 620.
### 13 · p8 — Pattern 8: start from the class (`workout-card`; BitStrip)
Set from frame 1: the WorkoutFrame, top chip "Pattern 8 · start from the class" (phone "Pattern 8"), DeckDot 8.
**BitStrip** (shared, Part 1's spec; this draft's PrefixRuler): the 32 bits of a mask as boxes with octet gaps, no
digits; `dividers` drop at a prefix with marker labels ("default /16", "in use /24"); `shade` the boxes between two
markers (30% `--text-primary`) with a "b = 8" tag; `outline` the boxes after the last marker, "h = 8". Desktop one row
(x 81–879, y 320, marker labels above at y 290, 19/800; the shade / outline tags under the boxes at y 376; the tags
"2⁸ = 256 subnets" / "254 hosts each" centred (480, 420) / (480, 452), motion p8 CHECK); phone `layout: 'two'`, two
rows of 16 (boxes 24 × 32, x 44–496, y 320 and 388), markers above each row; the tags at y 470 / 506.

b0 SAY: "Card eight starts from a class. A class B network is subnetted with the mask two fifty-five, two fifty-five, two fifty-five, zero. How many subnets?"
- SHOW: «eight» the top chip and DeckDot 8; «B» the card types "A class B network"; «mask» it adds "· mask
  255.255.255.0"; «subnets» line 2 "How many subnets?".

b1 SAY: "The class only gives you where to start. Class A defaults to slash eight, class B to slash sixteen, and class C to slash twenty-four. This is class B, so we start at sixteen. The mask in use is slash twenty-four. So b is twenty-four minus sixteen: eight. Two to the eighth: two hundred fifty-six subnets, each with two fifty-four hosts."
- SHOW: «start» the BitStrip draws (32 empty boxes); «sixteen» the marker "default /16" drops at cell 16 and cells
  1–16 fill; «twenty-four» the marker "in use /24" drops at cell 24; «eight» cells 17–24 shade with the tag "b = 8" and
  the b chip "= 8"; «eighth» the tag "2⁸ = 256 subnets"; «fifty-four» cells 25–32 outline "h = 8", the h chip "= 8" and
  the tag "254 hosts each".

b2 SAY: "That's all the class is for: where you start counting. From there, it's card six again."
- SHOW: «all» the "default /16" marker pulses; «counting» the shaded cells pulse 17 → 24; «six» DeckDot 6 pulses.

b3 SAY: "Your turn. Take the network ten dot zero dot zero dot zero. It's subnetted with the mask two fifty-five, two fifty-five, two forty, zero. How many subnets, and how many hosts in each?"
- SHOW: «turn» twin reset (the ruler clears); «ten» the card types "10.0.0.0"; «mask» it adds "· mask 255.255.240.0";
  «subnets» line 2 "Subnets? Hosts each?". (v2 SAY in two sentences: no phone subtitle over 72 characters, phone M16.)

b4 SAY: "Pause now. Three, two, one."
- SHOW: «Pause→cd4» the Countdown ring; «Three→c3» "3"; «two→c2» "2"; «one→c1» "1".

b5 SAY: "Ten is below one twenty-eight, so it's class A, and the default is slash eight. Two forty in the third octet makes the mask slash twenty. So b is twenty minus eight: twelve. Four thousand ninety-six subnets."
- SHOW: «class» a tag "first octet 10 → class A"; «eight» the marker "default /8" and cells 1–8 fill; «twenty» the
  marker "in use /20"; «twelve» cells 9–20 shade "b = 12" and the b chip "= 12"; «ninety-six» the tag "2¹² = 4,096
  subnets".

b6 SAY: "And h is thirty-two minus twenty: also twelve. Four thousand ninety-four hosts each. Same twelve, two answers: subnets have no minus two, hosts do. If you caught that difference, you've got cards six and eight."
- SHOW: «h» the h chip lights; «twelve» "= 12" and cells 21–32 outline "h = 12"; «ninety-four» the tag "4,094 hosts
  each"; «Same» both "12"s pulse; «subnets» the two tags line up side by side: "4,096 (no − 2)" and "4,094 (− 2)";
  «caught» DeckDot 8 gets its ✓.
- Motion: one marker or shaded run per cue. Longest quiet stretch: 11 words (≈ 4.4 s at 150 wpm, 3.8 s at 175).
- Phone: the ruler as two rows of 16 cells (row 1 bits 1–16, row 2 bits 17–32); "default /16" sits at the end of row
  1, "in use /24" over row 2's 8th cell; tags at y 470 / 506; never more than two tags.
### 14 · p9 — Pattern 9: summarizing (`workout-card`; NetStrip)
Set from frame 1: the WorkoutFrame, top chip "Pattern 9 · summarizing" (phone "Pattern 9"), DeckDot 9. NetStrip:
desktop boxes y 330–370 (x 96–864 for 16 boxes; 8-box windows centred), brackets above at y 300 (labels 20 mono at
y 284), the shortcut table at x 600–900, y 400–500 (four rows, 26 apart, 19/700), and the same slot holds b4's route
list after the table has gone (lines "1 · 10.1.1.0/24", "2 · 10.1.2.0/23", "3 · 10.1.4.0/24" at y 400 / 426 / 452,
motion M30); phone: a window of ≤ 12 boxes is ONE row (34 × 34, x 54–484, y 320–354; b0, b3 and b4 show 8 boxes, b7–b8
show 8–19), the /19's 32 boxes four rows of 8 (y 300 / 340 / 380 / 420), brackets as outlines with labels under the
rows, the shortcut table at y 556–632 (two columns of two rows at y 580 / 608, phone M12), b4's route list as three
lines under the strip at y 470 / 496 / 522. The Lab 22 chip: desktop centred (480, 262), fading on b0 «HQ» before the bracket label at y 284 draws (v3 motion
S8); phone the top-lane chip text "Pattern 9 · Lab 22" for 3 s. b4's tags (v3, motion S8 / phone N19): "starts at 1" is
the amber outline alone (the narration says it); "1 isn't a multiple of 4" desktop in the split-chip lane (80, 272),
fading on «cover»; "misses 4" and "claims 0" desktop under their boxes at y 396; phone ONE tag lane at y 420, each tag
fading on the next cue; the route lines stay at 470 / 496 / 522.

b0 SAY: "Card nine goes the other way: combining networks. You built this one in Lab twenty-two. North had four networks, ten dot one dot zero through ten dot one dot three, each a slash twenty-four. HQ reached all four with one slash twenty-two."
- SHOW: «nine» the top chip and DeckDot 9; «combining» the ThreeNums b chip shows "← drop bits" (b in reverse) and the
  block chip "start on N"; h "not needed"; «Lab» the chip "Lab 22 · One Route for Four"; «four» NetStrip window 0–7
  draws (labels 0 … 7); «three» boxes 0–3 fill one by one; «twenty-four» the tag "each /24"; «HQ» the Lab 22 chip fades and a small router glyph "HQ" left
  of the strip; «twenty-two#2→sum» a bracket over 0–3 "10.1.0.0/22 ✓". (v2 SAY: "HQ reached…" is its own sentence, so the
  subtitle stays under 72 characters, phone M16.)

b1 SAY: "Here's the shortcut. For N networks in a row, all slash twenty-fours, the summary gives back one of its bits each time N doubles. Two networks: slash twenty-three. Four: slash twenty-two. Eight: slash twenty-one. Sixteen: slash twenty. So on this card, b counts bits given back, not borrowed."
- SHOW: «shortcut» the shortcut table's header "N in a row → summary"; «row» boxes 0–3 pulse as one run; «summary» a
  caption types "summary = /24 −"; «bits» it adds "bits to count N";
  «Two» row "2 → /23 (1 bit)"; «Four» "4 → /22 (2 bits)"; «Eight» "8 → /21 (3 bits)"; «Sixteen» "16 → /20 (4 bits)".

b2 SAY: "And two conditions. N must be a power of two: two, four, eight or sixteen networks, never six. And the first network's third octet must be a multiple of N. North's four start at zero, a multiple of four. That's why the slash twenty-two works."
- SHOW: «condition» an amber tag "start on a multiple of N" (the block chip glows); «multiple» boundary lines at 0 and
  4 draw through the strip; «zero» box 0 outlined; «works» the /22 bracket pulses ✓.

b3 SAY: "Try it: one ninety-two dot one sixty-eight dot sixteen through dot twenty-three. Count them: that's eight networks. Sixteen is a multiple of eight, so the summary is slash twenty-one: one ninety-two dot one sixty-eight dot sixteen dot zero."
- SHOW: «Try» the strip re-windows (desktop 16–31; phone 16–23) and the bracket clears; «sixteen» box 16; «twenty-three»
  boxes 16–23 fill; «Count» a counter 1 … 8 ticks along them; «eight» the tag "8 networks"; «multiple» boundary lines at
  16 and 24 "multiples of 8"; «twenty-one» the tag adds "→ /21"; «ninety-two#2→ans» a bracket over 16–23 with its label
  typing "192.168.16.0/21 ✓". (v2 SAY: the prefix is said before the address, so the address is its own subtitle, phone
  M16.)

b4 SAY: "Now ten dot one dot one through ten dot one dot four: four networks again. But they start at one, and one isn't a multiple of four. Ten dot one dot zero, slash twenty-two, would cover zero to three. It misses four, and it claims zero, which isn't there. You'd need three routes: one alone, two and three together, and four alone."
- SHOW: «Now» the strip re-windows 0–7 and the bracket clears; «four» boxes 1–4 fill; «start» box 1 gets an amber
  outline; «isn't» boundary lines at 0 and 4 and a neutral ✕ "1 isn't a multiple of 4"; «zero» box 0 gets a dashed
  outline; «cover» a bracket
  over 0–3 "10.1.0.0/22"; «misses» box 4 outside it gets a neutral ✕ "misses 4"; «claims» empty box 0 inside it hatches
  amber "claims 0"; «three#2→routes» three small numbered brackets "1", "2", "3" over boxes 1, 2–3 and 4, and the three routes
  type as numbered lines in the route-list slot (Set; motion M30: three full labels over 48-unit boxes overlapped).

b5 SAY: "Your turn. Ten dot forty dot twelve dot zero through ten dot forty dot nineteen dot zero, all slash twenty-fours. Can one route summarize them exactly? And if not, what's the fewest routes?"
- SHOW: «turn» twin reset; «twelve» the card types "10.40.12.0"; «nineteen» it adds "– 10.40.19.0 (/24s)"; «exactly»
  line 2 "One route? If not, the fewest?".

b6 SAY: "Pause now. Three, two, one."
- SHOW: «Pause→cd6» the Countdown ring; «Three→c3» "3"; «two→c2» "2"; «one→c1» "1".

b7 SAY: "That's eight networks, so you'd want a slash twenty-one, and a slash twenty-one has to start on a multiple of eight. Twelve isn't one. Look where the boundaries fall: eight and sixteen. The group crosses the line at sixteen."
- SHOW: «eight» NetStrip window 8–23 (phone ONE row 8–19, 12 boxes, so the line at 16 is inside the row: phone S) with
  boxes 12–19 filled and the tag "8 networks"; «twenty-one» the tag "→ /21?"; «multiple» boundary lines at 8, 16 (and 24
  on desktop; on the phone 8 is the row's left edge); «Twelve» box 12 gets an amber
  outline and a neutral ✕ "12: not a multiple of 8"; «boundaries» the lines pulse; «crosses» the line at 16 turns amber
  and the group shakes across it.

b8 SAY: "So split it at sixteen. Twelve to fifteen is four networks starting at twelve, a multiple of four: ten dot forty dot twelve dot zero, slash twenty-two. Sixteen to nineteen is another four: ten dot forty dot sixteen dot zero, slash twenty-two. Two routes."
- SHOW: «split» the group splits at 16 (the halves slide 12 units apart); «fifteen» a bracket over 12–15; «multiple» its
  tag "12 = 3 × 4 ✓"; «twenty-two» its label "10.40.12.0/22 ✓"; «nineteen» a bracket over 16–19;
  «twenty-two#2→r2» "10.40.16.0/22 ✓"; «Two» the tag "2 routes".

b9 SAY: "A single route that crosses sixteen needs a block of thirty-two, so it starts at zero: ten dot forty dot zero dot zero, slash nineteen. That's networks zero to thirty-one, so it would claim twenty-four that don't exist. If you split at the boundary, nice work. That's why the chapter says to number your networks on boundaries from the start."
- SHOW: «single» the strip widens to 0–31 (desktop 32 boxes of 22 × 34, 2 apart; phone four rows of 8) and a dashed
  outline draws around all of it; «forty» its label types "10.40.0.0"; «nineteen» it adds "/19"; «claim» the 24 empty boxes inside it hatch amber "24 that don't exist";
  «exist» a neutral ✕ on the /19 outline; «split» the two /22 brackets glow; «nice» their ✓ pulse; «chapter» a tag types "number networks on boundaries";
  «boundaries» the boundary lines pulse;
  «start» DeckDot 9 gets its ✓.
- Motion: re-window → fill → bracket per sentence; one main move per cue. Longest quiet stretch: 12 words (≈ 4.8 s at 150 wpm, 4.1 s at 175).
- Phone: one row of ≤ 12 boxes (34 × 34) for every window but the /19; brackets become outlines with their labels under
  the row; the shortcut table is two columns of two rows at y 556–632; the 32-box /19 view is four rows (y 300–454) with
  the outline around them; nothing below y 632.
### 15 · p10 — Pattern 10: the leftover space (`workout-card`; PlanBar)
Set from frame 1: the WorkoutFrame, top chip "Pattern 10 · the leftover space" (phone "Pattern 10"), DeckDot 10.
**PlanBar** (the BlockLine core's plan-bar wrapper with `outline`, the plan's `segs`, `window: [224, 256]` for the zoom
and a `candidate`; the same drawing as Part 2's vlsm-build bar; this draft's FreeBar). y = `at.y`, the strip's bottom
(v2, motion M2: at the old y 300 the "Link /30" label landed in the ThreeNums strip): desktop full view x 80–880, y 350
(strip 302–350; segment labels inside: "Staff /25", "Exam /26", "Lab /27"; "Link /30" above with a leader at y 284;
the free hatch .228–.255 with its tag BELOW the strip, end-anchored at the bar's right end in the empty tick-label
lane: desktop (880, 382), phone (496, 390); v3 motion N14, chosen over phone N18's (516, 386) so both layouts follow one
review; from b1's zoom the tag sits inside its now wide segment), zoom view .224–.256 (x 80–880, 25 units per address, ticks
numbered 224 · 232 · 240 · 248 · 256 or by 16, labels y 382), the candidate outline 52 units tall (y 300–352); answer
rows desktop y 430 / 470; phone: full view x 44–496, y 360 (strip 320–360; labels "Staff", "Exam", "Lab" inside,
"Link" above at y 300, the free tag below as above), zoom x 44–496 (14 units per address, labels y 390), rows y 430 / 468. The "spare" label goes
INSIDE its dashed segment (desktop "spare /30", 100 units wide; phone "spare", 56 units). The card (phone: three
lines) carries the device count: line 1 "Imaging room: 12 devices → where?", line 2 "12 + router = 13 → /28" (phone
line 3 "2⁴ − 2 = 14 ≥ 13", the desktop caption under the h chip).

b0 SAY: "Last card, and you placed this one in part two and in Lab twenty-one: the new building. After the VLSM plan, one seventy-two dot sixteen dot forty still has free space: dot two twenty-eight to dot two fifty-five. The imaging room needs twelve devices. Now do it at exam speed."
- SHOW: «Last» the top chip and DeckDot 10; «placed» a small tag "recall · part 2" under the card's mode tag (phone:
  the top chip's second half for 2.5 s); «building» the plan bar "172.16.40.0/24" draws empty; «VLSM» its four
  subnets fill left to right with their labels (1 s); «free» the empty stretch after the link gets a dashed outline and
  the tag "free" (Set: below the strip); «twenty-eight» the free hatch starts at .228; «fifty-five» it runs to .255 and the tag becomes "free
  .228–.255" (v2 SAY: the range is its own phrase, so no subtitle splits "dot / two twenty-eight"); «twelve» the card types "Imaging room: 12 devices → where?"; «speed» the card's mode tag pulses.

b1 SAY: "Twelve devices, plus the router, is thirteen. So h is four: fourteen usable, a slash twenty-eight. Block size: sixteen."
- SHOW: «thirteen» the card's line 2 types "12 + router = 13" (v2, SME M4 / beginner MUST 1: the workout practises the
  habit card one taught, and Part 2 b8 counted this room the same way); «h» the h chip lights; «four» "= 4";
  «fourteen» the caption "2⁴ − 2 = 14 ≥ 13" (desktop under the h chip; phone card line 3); «twenty-eight» line 2 adds
  "→ /28"; «sixteen» the block chip "= 16" and the plan bar zooms to .224–.256 with ticks at 224 · 240 · 256.

b2 SAY: "The free space starts at dot two twenty-eight. Can the new subnet start right there? You know the rule."
- SHOW: «free» the hatch pulses; «twenty-eight» a candidate /28 outline sits at .228–.243 with a "?"; «rule» the "?"
  pulses. (v2, teacher NICE: the learner placed this room in Part 2, so the guess is asked as recall.)

b3 SAY: "It can't. A block must start on a multiple of its own size, and two twenty-eight isn't a multiple of sixteen. The slash twenty-eight that holds two twenty-eight really starts at two twenty-four, and that overlaps the link to the clinic. If you checked the multiple first, that's the rule that matters."
- SHOW: «can't» a neutral ✕ on the candidate; «multiple» ticks 224 and 240 pulse with the tag "multiples of 16";
  «isn't» a "228 ✕" tag; «really» the candidate snaps back to .224–.239; «overlaps» its overlap with "Link /30" hatches
  amber and a neutral ✕ "overlaps the link"; «checked» the 240 tick glows.

b4 SAY: "So walk up the multiples of sixteen. Two twenty-four is taken, and the next one is two forty. One seventy-two dot sixteen dot forty dot two forty, slash twenty-eight. Usable: dot two forty-one to dot two fifty-four."
- SHOW: «walk» the candidate slides right; «taken» it pauses at 224 (✕); «forty» it snaps to .240–.255 ✓; «twenty-eight»
  the answer row "172.16.40.240/28"; «Usable» the row "usable .241–.254".

b5 SAY: "Your turn. With that room in place, Dana wants a small network for the new building's switches and its router: five addresses. Where does it go?"
- SHOW: «turn» twin reset (the .240/28 stays filled, labelled "imaging room"); «room» it pulses; «switches» the card types
  "Switches + router:"; «five» it adds "5 addresses"; «go» line 2 "Where?".

b6 SAY: "Pause now. Three, two, one."
- SHOW: «Pause→cd6» the Countdown ring (over the work area's lower half; the bar stays visible above it: desktop ring
  (480, 430), label (480, 500); phone ring (270, 512), label (270, 602), so the label ends above the bottom rule, phone
  M12); «Three→c3» "3"; «two→c2» "2"; «one→c1» "1".

b7 SAY: "Five hosts: h is three, six usable, so a slash twenty-nine with a block of eight. What's still free now is dot two twenty-eight to dot two thirty-nine. Multiples of eight in there: two thirty-two. Two twenty-eight isn't one."
- SHOW: «three» the h chip "= 3"; «twenty-nine» the card adds "→ /29"; «eight» the block chip "= 8"; «free» the remaining hatch starts pulsing at .228; «thirty-nine» it
  is outlined to .239; «Multiples» the zoom ticks change to 8s (224 · 232 · 240 · 248 · 256); «thirty-two» the 232 tick
  gets a ✓; «isn't» a "228 ✕" tag.

b8 SAY: "So it's one seventy-two dot sixteen dot forty dot two thirty-two, slash twenty-nine, usable dot two thirty-three to dot two thirty-eight. Dot two twenty-eight to two thirty-one stays spare: one slash thirty. Keep this answer. In Lab twenty-nine, in chapter two point two, the building's management network lands on exactly this block."
- SHOW: «thirty-two» a /29 candidate snaps in at .232–.239 ✓ and the answer row "172.16.40.232/29"; «usable» the row
  "usable .233–"; «thirty-eight» ".238"; «spare» .228–.231 turns dashed with "spare /30" inside it (phone "spare"); «Keep» the answer row glows; «management» a chip "→ chapter 2.2:
  management network" (desktop centred (480, 500); phone (270, 600)); «block» DeckDot 10 gets its ✓ and all ten dots
  pulse.
- Motion: one fill, snap or tag per cue; the candidate's slide is b4's one main move. Longest quiet stretch: 12 words (≈ 4.8 s at 150 wpm, 4.1 s at 175).
- Phone: the zoom view's numbers are 19 units, 112 units apart (8 per tick at 14 units per address); never both the
  full and the zoom view at once.

### 16 · quickref — Quick reference and look-alikes (`quick-ref`, new; RowTable, StepList, LookAlikes)
Set from frame 1: the top lane (chip "Quick reference", DeckDots all ✓) and an empty table frame. No ProblemCard or
ThreeNums in this scene: the whole area below the top lane (desktop y 80–512, phone y 80–640) holds one picture at a
time. **Ranges table** (RowTable, np-1-5): desktop header y 104 ("Range" x 80, "What it is" x 520), nine rows from y 136,
30 apart (range 20 mono, meaning 20/700; every range cell ends before x 512: row 9 reads "192.0.2 · 198.51.100 ·
203.0.113 /24", 36 characters ≈ 432 units, meaning "documentation (examples)", motion M33); phone: nine two-line rows
from y 96, 56 apart (range 19 mono on line 1, the meaning 19/700 on line 2), the documentation row as "192.0.2.0/24 ·
198.51.100.0/24" / "203.0.113.0/24 · documentation", ending at y 620 (phone M12). **StepList** (shared request R7):
desktop title (80, 120) 20/800, steps from y 170 at a 52 pitch (x 80, text at x 120); phone title (24, 110), steps from
y 160 at a 92 pitch, two lines each (≤ 34 characters a line). **LookAlikes** `layout: 'cards'` (shared request R6): seven pair cards, desktop 2 columns × 4 rows, cards 420 × 60, x 60 / 500, y 110–410 (pitch 76);
phone one column, cards 492 × 96 at y 100 / 228 / 356 / 484, at most four at once (cards 1–4 in b4, replaced by 5–7 in
b5, motion S33), each a title line (20/800; phone 19/800) and ONE sub line (19/700, ≤ 40 characters, the same text on
both layouts, phone M12), typing on its cue.

b0 SAY: "Ten cards done. Before we close, here's page thirteen, the quick reference: what to know cold for the exam. First, the special ranges from part two."
- SHOW: «done» the ten DeckDots pulse; «thirteen» the top chip types "Quick reference · page 13" (phone "Page 13"); «cold»
  a tag "know these cold" beside it (desktop; phone the chip becomes "Page 13 · know these cold", ≈ 260 units, clear of
  "10 / 10", phone S); «special» the ranges table's header draws.

b1 SAY: "The three private ranges, called RFC nineteen eighteen: ten slash eight, one seventy-two dot sixteen slash twelve, which runs to one seventy-two dot thirty-one, and one ninety-two dot one sixty-eight slash sixteen. One sixty-nine dot two fifty-four is APIPA: DHCP failed. One twenty-seven is loopback: the device talking to itself."
- SHOW: «private» three empty row slots with "RFC1918 private" typing in their meaning column; «eight» row 1
  "10.0.0.0/8"; «twelve» row 2 "172.16.0.0/12"; «thirty-one» it adds "(172.16 – 172.31)"; «sixteen#2→r3» row 3
  "192.168.0.0/16"; «APIPA» row 4 "169.254.0.0/16 · APIPA"; «failed» it adds "(DHCP failed)"; «loopback» row 5
  "127.0.0.0/8 · loopback (127.0.0.1 = localhost)".

b2 SAY: "Two twenty-four to two thirty-nine is class D, multicast. Two forty and up is class E, experimental, except all two fifty-fives: that's the limited broadcast. One hundred dot sixty-four slash ten is carrier-grade NAT. And the three documentation ranges, like the two oh three block our labs use, are set aside for examples."
- SHOW: «twenty-four» row 6 "224 – 239"; «multicast» "class D multicast"; «forty» row 7 "240 – 255"; «experimental»
  "class E experimental"; «sixty-four» row 8 "100.64.0.0/10 · carrier-grade NAT"; «three» row 9's ranges type (Set
  text); «documentation» its meaning "documentation"; «labs» its "203.0.113" glows (R1's internet side, the one Part 2
  named); «examples» the meaning adds "(examples)". (v2, beginner S13: "three small ranges" was never listed aloud; now
  the three are on screen and the one the labs use is named.)

b3 SAY: "Second, the method for any subnet question, in five steps. One: write the mask. Two: find the interesting octet and the block size. Three: count in blocks to the network. Four: the broadcast is the next block, minus one. Five: usable is everything between, and hosts are two to the h, minus two."
- SHOW: «Second» the table slides out left; «method» the StepList title "Any subnet question" (Set); «five» five numbered
  slots; «mask» step 1 types "Write the mask (prefix → dotted)"; «interesting» step 2 "Interesting octet → block size";
  «count» step 3 "Count in blocks → network"; «broadcast» step 4 "Next block − 1 → broadcast"; «usable» step 5 "Usable =
  between"; «hosts» it adds " · hosts = 2^h − 2".

b4 SAY: "Third, the look-alikes that cost points. APIPA isn't one of the RFC nineteen eighteen ranges: one is a failure, the other is a choice. A one twenty-seven loopback address is the device itself, not a router's loopback interface. One seventy-two dot thirty-two is public. And a class isn't a prefix: the class only sets the default mask."
- SHOW: «Third» the StepList slides out and the LookAlikes frame "Look-alikes" draws; «APIPA» card 1 "APIPA ≠
  RFC1918"; «failure» its sub "a failure vs a deliberate choice"; «loopback» card 2 "127.x ≠ a loopback
  interface"; «interface» its sub "itself vs a router's real interface"; «public» card 3 "172.32 and up:
  public" with the sub "private is 172.16 – 172.31 only"; «class» card 4 "class ≠ prefix" with the sub "the first octet
  vs the mask in use".

b5 SAY: "A longer prefix splits a block: that's subnetting. A shorter one combines blocks: that's summarizing. CIDR allows any prefix length, not just eight, sixteen and twenty-four; VLSM uses different prefixes inside one block. And the network and broadcast addresses, all host bits off and all host bits on, never go on a device. The one exception is a slash thirty-one link, where both addresses are used."
- SHOW: «longer» card 5 "subnetting vs summarizing" with the sub "longer: split" (phone: cards 1–4 fade and
  cards 5–7 take their places); «subnetting» the title's "subnetting" glows; «shorter» the sub adds "· shorter:
  combine"; «summarizing» "summarizing" glows; «CIDR» card 6 "CIDR vs VLSM" with the sub "any prefix"; «VLSM» it adds
  "· mixed sizes in a block"; «network» card 7 "network vs broadcast"; «off» the sub "all 0s / all 1s"; «device» it
  adds "· never on a device". (v2, teacher NICE: the wording differs from Part 2's look-alikes so it doesn't sound
  pasted.)
- Phone: cards are one column, four at most at once. Every sub is one line of ≤ 35 characters on both layouts (v3,
  motion N16: the 420-wide desktop card holds ≈ 37): "a failure vs a deliberate choice", "itself vs a router's real
  interface", "private is 172.16 – 172.31 only", "the first octet vs the mask in use", "longer: split · shorter:
  combine", "any prefix · mixed sizes in a block", "all 0s / all 1s · never on a device".

b6 PIN exam SAY: "On the exam, there's no calculator. As soon as the exam starts, before your first question, write two lists on the note board, or the online whiteboard: the powers of two, and the nine mask values. Then work every subnet question from them."
- PIN (exam, narrated; `pin.at: 'bottom'`). (v2, SME S13: online exams give an on-screen whiteboard, not a note
  board. v3, SME O1: "As soon as the exam starts, before your first question" so it isn't heard as "before the exam
  starts".)
- Motion: one row or card per cue; three pictures in turn (table → steps → look-alikes), each fills the area. Longest
  quiet stretch: 10 words (≈ 4.0 s at 150 wpm, 3.4 s at 175).

### 17 · final — Card two in thirty seconds (`workout-final`, new; WorkoutFrame, NumberLine, AnswerRows, DeckGrid)
Set from frame 1: the WorkoutFrame (top chip "Card 2, again", DeckDots all ✓), an empty card, ThreeNums dashed. On the
Drawings lanes: NumberLine `at.y` desktop 340 / phone 350 (window 24–48: ticks 24 · 32 · 40 · 48 at desktop x 80 / 347
/ 613 / 880, phone 44 / 195 / 345 / 496), the four answer rows in p2's order (desktop column 1 Network 430 / Broadcast 470, column 2 First usable 430 / Last
usable 470; phone Network 430 / First 468 / Last 506 / Broadcast 544). Top lane: the stopwatch end-anchored at desktop
(920, 48) / phone (516, 46) from b0 to b2 (it takes the place of the DeckDots, and on the phone of the "10 / 10 ✓" text,
as the open's timer replaced "2 / 10": v3 phone N20); from b3 «exam» the "h · b · block" pill
takes its place; the b4 page chips replace the top-lane chip at the left (desktop start (40, 48), phone start (24, 46),
phone texts ≤ 18 characters so they end before the pill at x ≈ 376, phone S); b4's "✎ by hand first" tag desktop
centred (480, 506) under the grid; phone plain text (no pill) centred at baseline (270, 636) (v3 motion S15: a pill there
would cross the 626 rule).

b0 SAY: "Let's go back to the card from the start of class. Ten dot twenty dot thirty-seven dot five, slash twenty-one. Watch how short it is now."
- SHOW: «back» the card flips in; «Ten» it types "10.20.37.5/21"; «twenty-one» the four dashed answer rows draw;
  «Watch» a stopwatch chip "0:00" (desktop end-anchored (920, 48), the DeckDots step aside; phone (516, 46)) starts
  counting up (continuous through b1).

b1 SAY: "Twenty-one is eight, eight, five: two forty-eight, so the block is eight in the third octet. Thirty-seven is in thirty-two to thirty-nine. Network: dot thirty-two dot zero. Broadcast: dot thirty-nine dot two fifty-five. First and last are one inside each. And h is eleven: two thousand and forty-six hosts."
- SHOW: «Twenty-one» card line 2 "8 + 8 + 5"; «forty-eight» it becomes "mask 255.255.248.0"; «block» the block chip "=
  8"; «third» a NumberLine "3rd octet" window 24–48 draws fast (0.5 s); «Thirty-seven» the marker "37" and the band
  32–39; «Network» the row "10.20.32.0"; «Broadcast» "10.20.39.255"; «inside» "10.20.32.1" and "10.20.39.254" type
  together; «eleven» the h chip "= 11 · 2,046" (12 characters; phone "11 · 2,046").

b2 SAY: "Under thirty seconds, with three small numbers. And here's the whole deck. Sizing for hosts: h. Counting subnets: b, with h for the hosts in each. Finding a network or a broadcast: the block. Placing or summarizing: the block's boundary rule."
- SHOW: «Under» the stopwatch stops and gets "✓ under 30 s"; «three» the three chips pulse; «deck» the work area
  clears and the DeckGrid fans out (ten cards); «Sizing» card 1's h badge lights; «Counting» cards 6, 7 and 8 light b;
  «hosts#2→hosts2» cards 6, 7, 8 and 2 light h; «Finding» cards 2, 3, 4 and 5 light block; «Placing» card 10 lights h and block;
  «summarizing» card 9 lights b and block.

b3 SAY: "Every card came down to the same three numbers: h, b and the block. That's what you take into the exam."
- SHOW: «Every» every lit badge pulses once; «h» the h chip glows; «b» the b chip glows; «block» the block chip glows;
  «exam» the three chips slide together into one pill "h · b · block" that takes the stopwatch's place in the top lane
  (Set).

b4 SAY: "It only gets fast one way: by doing more of them. Page eleven has every card on paper. The subnet calculator on page four will check your answers, but do each one by hand first."
- SHOW: «fast» the "h · b · block" pill pulses; «doing» the deck re-shuffles (cards swap places once); «eleven» a chip
  "page 11: every card on paper" (phone "page 11: on paper"); «calculator» "page 4: subnet calculator" (phone "page 4:
  calculator"); «answers» it adds "· checks answers" (desktop; the phone chip glows); «hand» a ✎ "by hand first" tag
  (Set position).
- Motion: the answer builds at speed (one row per cue), then the grid's badges light on their words. Longest quiet
  stretch: 11 words (≈ 4.4 s at 150 wpm, 3.8 s at 175).
- Phone: DeckGrid 2 × 5 (cards 230 × 64, gap 8, y 262–614: motion M31 / phone M12; the name on line 1, the badges on
  line 2); the page chips replace the top-lane chip in turn, clear of the pill.

### 18 · next — The map, complete (`part-map` closing)
visual: as `map`, current 2, doneCues ['d1', 'd2'], brightenCues { reading: 0, carving: 1 }, chapterPill { text:
'Chapter 1.7 ✓', cue: 'ch', pAt: [270, 300] }. Phone: the "Chapter 1.7 ✓" pill centred at (270, 300) inside Part 3's
open card, under its two items (at y 610 it sat on the second compact card, phone M11).

b0 SAY: "Here's the map one last time. Reading one address. Carving, combining and the special ranges. And today: ten patterns, three numbers. That's chapter one point seven."
- SHOW: «map→here» the card; «Reading→reading» Part 1 brightens; «Carving→carving» Part 2 brightens; «patterns→d1» "Ten
  exam patterns" ✓; «numbers→d2» "h, b and the block" ✓; «seven→ch» the "Chapter 1.7 ✓" pill (sfx chime on `ch`).
- Motion: one card or tick per cue. Longest quiet stretch: 9 words (≈ 3.6 s at 150 wpm, 3.1 s at 175).
- Phone: Part 3's card on top with its two ticks; Parts 1 and 2 one-line cards brighten; the pill at (270, 300).
### 19 · homework — Homework (`class-plan` homework + practice panel)
rowCues: ['p', 'quiz', 'next']; previewRows: true; pagesDesc: [['About 45 min', 'minutes0'], ['p11: ten patterns',
'eleven0'], ['p13: quick reference', 'reference1']]; lineCues: { quiz: { desc: 'dq' }, next: { desc: 'dn' } };
descAppend: { next: ['· IPv6', 'ipv62'] }; subCues: { quiz: 'eighty1' }; rowPulse: { thirteen1: 'p' }; rowPulseAll:
'done2'; and Part 1's **CC3 `panel`** (a practice checklist without a lab, shared request R9) at its default position:
{ title: 'With a pencil', outlineCue: 'pencil0', items: [['Work each card on paper', 'paper0'], ['Then read its
answer', 'answer0'], ['Page 11: the try-it', 'tryit0'], ['Page 13: two drills', 'drills1']], notes: [['The exam has no
calculator', 'hand1']] }. (Option lists name cue KEYS: the default `<word><beat>` keys or an explicit «word→key».)
**v2 (motion S6, phone CHECK):** no homework-mode `heights` (teach.js draws at most two description lines in a row, so
v1.1's 200-unit phone row stood two-thirds empty); the default rows (desktop 3 × 72 = y 116–332, phone 3 × 80 = y
118–358) and the panel under them fill the frame. Panel geometry quoted from teach.js `LabPanel` (v3, phone N21 /
motion N15), with CC3's phone auto-top that Part 1's editor added (top = max(default, last row bottom + 14)): desktop
panel 338–512 (default; the rows end at 332), title y 362, items in two columns at a 36 pitch (column 1 at x 64: 388 /
424; column 2 at x 488: 388 / 424), the note as the footer line at y 496; phone panel 372–646 (max(356, 358 + 14)),
title y 400, items 432 / 463 / 494 / 525 (31 apart), the note at 552 (Part 1's v3 CC3 numbers), all above the 640 floor. The pages desc "About 45 min ·
p11: ten patterns · p13: quick reference" (54 characters) is one desktop line and two phone lines (≤ 40 each). Rows:
"Read pages 11 + 13", "Chapter quiz" ("Covers every page of the chapter", sub "80% finishes the chapter"), "Next class:
chapter 1.8" ("Modern Network Environments").

b0 SAY: "That's today's class. Your homework starts with two pages, about forty-five minutes with a pencil, and no Packet Tracer tonight. Page eleven has all ten cards, with every number shown. Work each one on paper first, then read the answer, and finish with the try-it, the practice problem at the end."
- SHOW: «class» the rows show at 35%; «homework→p» the title "Your homework" pulses and the pages row lights;
  «minutes» its desc types "About 45 min" (v2, teacher S14: the time is spoken and drawn; v3: spoken as the two
  pages' time, and drawn on the pages row, so it can't be heard as covering the quiz); «pencil» the panel's
  outline and title "With a pencil" draw; «eleven» the desc adds "· p11: ten patterns"; «shown» the row's icon pulses;
  «paper» item 1 "Work each card on paper"; «answer» item 2 "Then read its answer"; «try-it» item 3 "Page 11: the
  try-it".

b1 SAY: "Page thirteen is the quick reference and the look-alikes, with two more drills. Do them by hand too: the exam has no calculator. Then the chapter quiz. It covers every page of the chapter, all three classes, and eighty percent finishes it."
- SHOW: «thirteen» the pages row glows (`rowPulse`); «reference» the desc adds "· p13: quick reference"; «drills» item
  4 "Page 13: two drills"; «hand» the note "The exam has no calculator"; «quiz» the quiz row; «every→dq» its desc
  "Covers every page of the chapter"; «eighty» its sub "80% finishes the chapter".

b2 SAY: "Next class is chapter one point eight, modern network environments, where we meet IPv6 and the addresses get a lot longer. Well done today. I'll see you there."
- SHOW: «Next→next» the "Next class: chapter 1.8" row; «modern→dn» its desc "Modern Network Environments" types; «IPv6»
  "· IPv6" is appended; «done» every row pulses in turn (`rowPulseAll`).
- Motion: one row, desc part or checklist item per cue; the active row's bar runs along its bottom edge. Longest quiet
  stretch: counted in "Motion plan check".
- Phone: three rows y 118–358 (the pages desc on two lines), the panel (372–646) with its title at 400, four items at
  432–525 (≤ 24 characters each) and the note at 552; no text below y 640.

---

## Class plan rows
**Learning path** (decided; the same block in all three plans, Part 1's Component change 1 adds `also`): video 1 →
pages 1–4 → video 2 → pages 5–10 + 12 → Labs 20, 21, 22 → video 3 → pages 11 + 13 → quiz (10 rows).
```
'1.7': [
  { kind: 'video', part: 1 },
  { kind: 'pages', from: 1, to: 4 },
  { kind: 'video', part: 2 },
  { kind: 'pages', from: 5, to: 10, also: [12] },
  { kind: 'labs', ids: ['ch1-7-what-kind-of-address', 'ch1-7-carve-the-block', 'ch1-7-one-route-for-four'] },
  { kind: 'video', part: 3 },
  { kind: 'pages', from: 11, to: 11, also: [13] },
  { kind: 'quiz' },
],
```
- **Part 3 intro (plan):** the doneSummary row "✓ Parts 1–2 · pages 1–10 + 12 · Labs 20–22" (ticks on prev1/prev2/prev3)
  → "Class: video part 3 · Subnetting workout" (highlighted) → "Read pages 11 + 13 · about 45 min · ten patterns p11 ·
  quick reference p13" → "Chapter quiz · 80% finishes the chapter".
- **Part 3 homework (homework):** pages 11 + 13 ("About 45 min · p11: ten patterns · p13: quick reference") → quiz (desc
  "Covers every page of the chapter", sub 80%) → "Next class: chapter 1.8 · Modern Network Environments" (+ "· IPv6"),
  with CC3's practice panel under the rows ("With a pencil": work each card on paper · then read its answer · page 11's
  try-it · page 13's two drills; note "The exam has no calculator"). Time: page 11 is ≈ 1,700 words of worked patterns
  and page 13 ≈ 900 words with two drills; working ten cards by hand plus the drills is ≈ 45 minutes (teacher S14; the
  chapter gives 115 minutes for 13 pages, and these two are the densest to work).
- **No labs in this part's homework.** The three chapter labs sit before this video on the path, so they are spoken
  only in the plan's summary row ("Labs twenty, twenty-one and twenty-two") and as two callbacks: p9 b0 ("You built this
  one in Lab twenty-two"), p10 b0 ("you placed this one in part two": Lab 21's imaging room, taught in Part 2's
  boundaries b8) and p10 b8 (the twin's block is chapter 2.2's management network, Lab 29). Lab times and start
  files belong to Part 2's homework, which lists them (Lab 20 ~40 min opens brightwater-1-6-map.pkt; Lab 21 ~50 min new
  empty file; Lab 22 ~45 min opens brightwater-1-6-branches.pkt; verified against network-plus-guide.js).
- lessons.js: Part 3's `partTitle` "Subnetting workout"; every pattern scene's `title` is "Pattern N: …" (the chapter
  list) and `short` "Pattern N" (the phone header).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
Three `predict` beats (choice), so a learner who turns on "⚡ Pause for questions" gets the overlay; with pauses off the
next beat answers it aloud:
- **G1** p1 b4 → b5: "Thirty PCs, plus the router's own interface… A slash twenty-seven gives thirty usable hosts. Is
  that enough?" `{ id: 'g1-router', q: '30 PCs + the router: is a /27 (30 usable) enough?', options: ['Yes, 30 fits',
  'No, one short'], answer: 1, reveal: '31 addresses: a /27 is one short, so a /26 (62).' }` → b5 "No: it's one short…
  If you counted the router, that's exactly the habit the exam tests."
- **G2** p7 b3 → b4: "six subnets of at least forty hosts. Will that still fit…?" `{ id: 'g2-fit', q: '6 equal subnets
  of ≥ 40 hosts from one /24?', options: ['Fits as /26s', "Won't fit"], answer: 1, reveal: '40 hosts needs a /26, and a
  /24 holds only four /26s.' }` → b4 "It won't… Good if you checked both sides."
- **G3** p10 b2 → b3: "Can the new subnet start right there?" `{ id: 'g3-228', q: 'Can the /28 start at .228?', options:
  ['Yes, it is free', 'No, 228 is not a multiple of 16'], answer: 1, reveal: 'A /28 starts on a multiple of 16: .240.' }`
  → b3 "It can't… If you checked the multiple first, that's the rule that matters." (v2: b2 now ends "You know the
  rule.", recall rather than a guess, teacher NICE; the overlay's question is unchanged.)
- **The ten twins are NOT `predict` beats.** They are this video's workout (the series plan exempts it from the
  "few questions" rule), and a predict overlay on top of the countdown would pause the video twice. Each twin is a
  problem beat, the Countdown beat and the spoken answer beats. **v2 (teacher S13): the Countdown line varies** so ten
  identical lines don't drag: p1–p3 "Pause the video now if you want to work it out. Three, two, one." (the routine is
  set); p4 "Same steps as the worked one. Pause now if you like. Three, two, one."; p5 "Pencil ready? Pause now. Three,
  two, one."; p6 "Now you do the lifting. Three, two, one."; p7–p10 "Pause now. Three, two, one." (≈ 20 s saved). The
  answer beats each ending with praise for the method (p1 b9, p2 b14, p3 b10, p4 b8, p5 b8, p6 b10, p7 b9, p8 b6, p9
  b9, p10 b8). **Decided at reconciliation (reconciliation decision 8): the twins are NOT predict beats** (this part keeps its three
  predicts G1–G3); the Countdown beat stays as each twin's pause point.

## Ready check (end screen, `readyCheck`, 5 questions; all new, checked with ipaddress)
1. What is the network address of 172.16.77.10/21? A 172.16.72.0 ✓ · B 172.16.77.0 · C 172.16.64.0 · D 172.16.76.0 —
   rewatch **p2** (block 8 in the 3rd octet: 72–79).
2. Smallest prefix for a subnet of 900 hosts? A /23 · B /22 ✓ · C /21 · D /24 — rewatch **p1** (2^9 − 2 = 510 too few).
3. Can a host use 10.3.15.255/20? A Yes, it's a normal host · B No, it's the broadcast ✓ · C No, it's the network · D No,
   the mask is invalid — rewatch **p5** (block 16: 0–15, so .15.255 is the last address).
4. How many /27s fit in a /22? A 5 · B 16 · C 32 ✓ · D 30 — rewatch **p6** (b = 27 − 22 = 5).
5. Which single route summarizes 192.168.40.0/24 through 192.168.47.0/24? A 192.168.40.0/22 · B 192.168.40.0/21 ✓ ·
   C 192.168.32.0/20 · D 192.168.40.0/23 — rewatch **p9** (8 networks; 40 is a multiple of 8).

## Lessons applied (docs/video-review-panel.md and the 1.3–1.6 Review logs), up front
- **A promised payoff is shown, not just spoken** (round 1): the open's "about thirty seconds" is SHOWN in final b0–b2
  (a stopwatch runs and stops with "✓ under 30 s"); "every card comes down to the same three" is SHOWN as the DeckGrid's
  badges lighting on their words (final b2) and the three chips merging (final b3).
- **A count that was never worked out on screen** (1.6 SME): every count is drawn as it's said: the 16 and 128 splits
  (split bar), "two to the b" ladders (PowLadder rows), the eight networks counted box by box (p9 b3), the /19's 24 extra
  networks hatched box by box (p9 b9), the 31st address bumping a 30-slot box (p1 b5).
- **A number written two ways** (1.5): 4,094 vs 4,096 is contrasted on screen (p6 b2, p8 b6: "subnets have no minus two,
  hosts do"); 2^13 = 8,192 shown before 8,190 (p6 b9).
- **Wrong facts / numbers** (every round): every address and count in the plan was computed with Python's ipaddress
  (Addresses and numbers); twins were grepped for newness.
- **Terms used before they're taught** (1.3): this part defines nothing new; it only reviews. h, 2ʰ − 2, the
  interesting octet and the block size are Part 1's (toolkit b0 and b4 say so: "you've met their names in parts one
  and two", "the interesting octet from part one"); b, 2ᵇ, the boundary rule, VLSM, summarization and the special
  ranges are Part 2's; carrier-grade NAT gets a one-line gloss again where it appears (p3 b5); "subnet zero" is the
  patterns page's own note, explained in the p6 pin before the twin relies on it.
- **Teacher voice** (1.3, 1.4): the wrong instinct is named first (open b2 "most people start writing out all
  thirty-two bits"; toolkit b3 the h/b mix-up; p5 b1 "don't judge it by the last number"); what to memorise is named
  with an aid (powers of two "each one just doubles"; the nine mask values; the quickref pin's note-board habit);
  praise for the method after every twin and predict; a spoken half-time point (p5 b8 "Five cards down, five to go");
  "last card" is said only in p10; "Before we close" is said in quickref (three short scenes before the end).
- **A story chip that invites the wrong answer** (1.4): no ticket stays on screen; the DeckDots carry no answers; the
  cold-open card returns only in final.
- **A picture that contradicts the narration** (1.4): each comparison is drawn on the sentence that names it (the h/b
  swap, "won't fit" with ghost segments, ".255 that is a host" on the pieces strip).
- **Labels on borders, chips over labels** (1.4, 1.5): fixed lanes per band (WorkoutFrame); one picture in the work
  area at a time; nothing dimmed carries content.
- **Red for success** (1.5 round 2): no red at all in this video; ✓ is `--success`, wrong choices are the neutral ✕.
- **A symbol whose legend exists only on desktop** (1.5): no symbols beyond ✓ / ✕ / ✎ / "?"; ✎ is defined in the
  toolkit (b8's "✎ try it" tag, both layouts; v2 drops it from the "YOUR TURN" pill, which it pushed onto the card border).
- **Subtitles splitting a spoken number** (1.4, 1.5): addresses are spoken as number runs, which `phraseChunks` keeps
  together. v2 ran the real `phraseChunks` (LessonAnims.js lines 96–155, phone 8 words / 72 characters, desktop 9 / 90)
  on every SAY: six phone phrases were over 72 and two powers ("two / to the twelfth", "two / to the b") and one address
  ("dot / two twenty-eight") were split; all are reworded (Review log v2), and the run now finds 0 problems.
- **Homework order and truth** (1.6): homework rows follow the path order; nothing is claimed for the pages that isn't
  there (page 11 has all ten patterns with every number shown and a try-it; page 13 has the quick reference, the
  look-alikes and two drills: checked in ch-1-7.js).
- **A homework of ~3 hours not split** (1.4): this part's homework is two pages and the quiz; no split needed.
- **Teacher marks as clutter** (round 2): no marks planned.

## Motion plan check (counted, not estimated)
Method: scratchpad l17c/cues.py (every cue word's occurrence in its beat's SAY using `normWord`; duplicate keys per
scene under the default-key rule; words and beats) and l17c/runs.py (the longest run of spoken words with no new
on-screen event across each scene, beat tails joined to the next beat's head, pins excluded, the scene's set counting
as the first event; every cue printed with its neighbours and checked by hand that it fires on the occurrence the SHOW
line means; the #k cues were set from that check). Target: **≤ 12 spoken words between new events** (≈ 4.8 s at 150
wpm, ≈ 4.1 s at 175: under the 6 s gate with a sentence stop's margin). **v1 result: every cue word found, 0 duplicate
keys, longest run ≤ 12 words in every scene; 4,544 words, 135 beats.** **v1.1 re-run (after p10 b0 changed): 0
duplicate keys, every cue found, longest run ≤ 12 words in every scene (p10: 12); 4,555 words, 135 beats.** **v2 re-run
(after every review fix; scripts l17c/cues.py + l17c/runs.py, unchanged): 0 duplicate keys, every cue found, longest run
≤ 12 words in every scene; 4,551 words, 135 beats.** **v3 re-run (confirmation round): 0 duplicate keys, every cue
found, longest run ≤ 12 words in every scene; 4,558 words, 135 beats.** (The only "GAP" lines the script prints are the two narrated exam
pins, p6 b6 and quickref b6, which hold a card, not a moving picture.)

| scene | longest run (words) | scene | longest run (words) |
|---|---|---|---|
| open | 12 | p6 | 12 |
| title | 7 | p7 | 10 |
| map | 11 | p8 | 11 |
| plan | 6 | p9 | 12 |
| toolkit | 12 | p10 | 12 |
| p1 | 12 | quickref | 10 |
| p2 | 12 | final | 11 |
| p3 | 11 | next | 9 |
| p4 | 12 | homework | 10 |
| p5 | 12 |  |  |

**Default cue keys:** a cue written «word» gets the key `<normWord><beat>` (e.g. «thirty-two» in b3 → `thirtytwo3`;
«eight#2» in b3 → `eight3k2`), so the same number can be a cue in many beats of one scene without a duplicate key; a cue
written «word→key» uses that key. The lesson file writes every key explicitly (`cues: { thirtytwo3: 'thirty-two', …
}`), so `scripts/lesson-qa/static.mjs` sees unique keys.
Continuous motion that also covers runs (not counted, so not relied on): the Countdown ring (every twin), the open's
timer and the final's stopwatch, typed lines (≈ 1.4 s each), the class-plan's row bar.
Other motion rules: one main mover per cue; each scene's set (the WorkoutFrame) is drawn from its first frame; a twin
reset fires on the twin beat's first cue; every transition dissolves; no camera moves; reduced motion = no ring drain,
no fans, no slides (end states only).

## Pronunciation watch-list (phonemize every one IN CONTEXT before recording; add SPOKEN fixes only after checking)
Part 1's plan holds the chapter-wide subnetting list; these are the ones this part adds or leans on hardest:
- **"h"** as a variable ("So h is six", "two to the h, minus two", "h always counts back"): a single letter, likely read
  oddly; expect a SPOKEN fix "h" → "aitch" for the standalone lower-case h (never inside words).
- **"b"** as a variable ("b is two", "two to the b"): check it reads "bee", not "be"; fix "b" → "bee" if needed.
- **"N"** ("N networks", "to count N", "a multiple of N"): check "en".
- **"class A"** (p8 b5): the existing letter-A rule → "class eh"; check "class B", "class D", "class E" too.
- **APIPA, DHCP, NAT ("Carrier-grade NAT's"), CIDR, VLSM, RFC ("RFC nineteen eighteen"), HQ, PCs, IPv6** (existing fix
  "I P version six"): use Part 1/2's choices; check "NAT's" possessive.
- **Spoken numbers:** "two fifty-five", "one ninety-two", "one twenty-eight", "two forty-eight", "five twelve", "five
  ten", "one eleven", "one twelve" (all must read as numbers, not times or years); "nineteen eighteen" (RFC) must not
  sound like a year in a way that confuses; plurals "twenty-sixes", "twenty-eights", "nineteens", "sixteens",
  "sixty-fours", "two fifty-fives".
- **Binary runs** (Part 1's convention: runs, not digit by digit): "five ones, then a zero, a one, and a zero" and
  "three ones, a zero, two ones, then two zeros": check "a one" isn't swallowed and "zeros" reads as the plural.
- **Hyphenated:** "carrier-grade", "mix-up", "look-alikes", "try-it", "subnet-zero".
- **"slash"** before a number and **"dot"** inside addresses: confirm a natural run (1.3 recorded these fine).
- **v2 additions:** "two oh three" (quickref b2: "oh", not "zero"); "whiteboard", "note board" (quickref b6);
  "Pencil ready?" (p5 b6, a question intonation); "forty-five minutes" (plan b1, homework b0); "thirteen" right after
  "is" ("…the router, is thirteen", p10 b1).

## Component changes (shared components; every chapter's frames that use them must be re-checked)
Every change the three parts share is specified ONCE in Part 1's "Component changes"; this part uses:
- **CC1 · lessons.js PATHS `also`** ("Read pages 11 + 13" as one row) and **CC7** registration (Part 3's `partTitle`
  "Subnetting workout").
- **CC2 · class-plan `doneSummary`** (the plan scene's summary row; it wraps to two lines on phones; rows centred).
- **CC3 · class-plan `panel`** (labPanel without a lab; homework, v2: shared request R9), at its default position under
  the three rows.
- **CC4 · part-map `recaps`** (map b0, Parts 1 and 2; this draft's change 1; chip texts ≤ 19 characters, shared request
  R10) and `wrapItems` (map and next scenes).
- Part 1's **shared component spec** covers this draft's change 3 (BlockLine core `at.y`, `window` + `stubs`, `minor`,
  `markers[].moveTo`, `endTags`, `pieces`, `split`, `candidate`; BitCells `big8` with `x` / `y`; PowRow `n1: 16`), plus
  this part's v2 requests in scratchpad l17/shared-requests-p3.md: **R1** one meaning for `at.y` (the strip's bottom),
  **R2** `octetAt: 'end-lane'`, **R3** BitCells `label` anchoring, **R4** SplitBar `extra` on desktop, **R5** AddrGrid
  `glyph` / `outside` / `grow` (replaces SlotBox), **R6** LookAlikes `layout: 'cards'` (absorbs Part 2's LookAlikes; Part 1 kept the name LookAlikes), **R7** one
  shared StepList, **R8** the NumberLine / SplitBar / PlanBar wrapper names, **R9** CC3 for Part 3's homework, **R10**
  the recap chip texts.
- **No Part-3-only component change remains.** v1.1's "class-plan `heights` in homework mode" is dropped (motion S6,
  phone CHECK: teach.js draws at most two description lines a row, so the tall rows would have stood empty); the
  homework uses CC3's panel instead. title-icons: none (the `pill` option already exists).

## New components (build risk and what each reuses)
| Component | File | Reuses | Risk |
|---|---|---|---|
| WorkoutFrame (top lane, DeckDots, ProblemCard with flip, ThreeNums) | np-1-7w.js | KIT Txt/Pill | **medium**: used by 12 scenes; lint it alone first at every state (empty, val, lit, off, q, twin flip) and the longest texts here |
| `workout-card` shell + `registerWorkoutStage` | np-1-7w.js | WorkoutFrame, Countdown | medium (the per-pattern stage drawers live in np-1-7e/f/g.js) |
| Countdown | np-1-7w.js | KIT Txt; sfx `tick` | low |
| AnswerRows | np-1-7w.js | np-1-5 RowTable (motion S9) | low |
| DeckStack | np-1-7e.js | — | low |
| TwoSides | np-1-7f.js | — | low |
| NetStrip | np-1-7g.js | — | medium (windows that change, 32 boxes on a phone as four rows, brackets as outlines) |
| DeckGrid | np-1-7g.js | — | low (phone 2 × 5 at 230 × 64 must end at y 614) |
| Shared (np-1-7.js, Part 1's spec): BitCells, MaskLine, AddrTiles (was OctetBoxes), the BlockLine core with NumberLine / SplitBar / PlanBar (was FreeBar), PowRow `n1: 16`, MaskLadder `row` (was MaskNine), PowLadder, BitStrip (was PrefixRuler), AddrGrid (was SlotBox), LookAlikes (was LookAlikes), StepList; np-1-5 RowTable for the ranges | np-1-7.js | — | shared; built and frozen before Part 3's scenes; this part's lint cases: the 128-way split on a phone (≥ 3 units per segment, no labels), the plan bar's zoom + candidate, AddrGrid's grow to 62 (both layouts), LookAlikes cards on a phone (four at a time) |
Scene builders: `workout-open` (open), `workout-kit` (toolkit), `workout-card` (p1–p10, one shell with a stage drawer per
pattern), `quick-ref`, `workout-final`. Builder split: np-1-7e.js (open, toolkit, p1–p3), np-1-7f.js (p4–p7),
np-1-7g.js (p8–p10, quickref, final).

## For the build (checks the plan can't settle)
1. **Reconciled (v1.1; v2 names in Drawings):** the map strings are Part 1's CHAPTER_1_7_MAP (label "Chapter 1.7 · IPv4 addressing", Part 2's
   items in teaching order); the shared drawings are Part 1's one spec (OctetBoxes → AddrTiles, MaskNine → MaskLadder
   `row`, SplitBar and FreeBar → BlockLine `split` / plan bar, PrefixRuler → BitStrip, PowLadder shared with Part 2);
   Part 2 keeps the 10.1.1–4 "three routes" example (not-clean b3 since Part 2's v2), so p9 b4's "as part two showed" stands.
2. **Cue keys:** write every default key explicitly in the lesson file (rule in "Motion plan check").
3. **Subtitles:** v2 ran the real `phraseChunks` on every SAY (phone 8 / 72, desktop 9 / 90; scratchpad
   l17c2/chunks.mjs, a verbatim copy of LessonAnims.js lines 96–155): 0 phone phrases over 72 characters, no spoken
   address or power split across two subtitles. Re-run it on the lesson file's `say` strings at build time (the copy
   must still match LessonAnims.js) and diff every phrase before accepting.
4. **Countdown beats** are ten SAY lines in four wordings (p1–p3 the full line, p4, p5, p6 and p7–p10 shorter, teacher
   S13); each is its own beat key, recorded separately (the generator's reuse is per beat key). The ring starts on the
   beat's first word (key `cd<beat>`) and the digits pop on the recorded word times of "Three", "two" and the last
   "one" (p4's line has an earlier "one": its cue is «one#2»).
5. **Exam pins** start "On the exam," (comma): confirm the player's card text strips that form (1.6's pins used it).
6. **The final's stopwatch** shows real elapsed time from «Watch» (A.since) and stops at «Under»; if the recorded b0
   tail + b1 ever exceeds 30 s, shorten b1 rather than change the claim.
7. **Frames to check first** (the 1.5 lesson: compare beats and new components first): the WorkoutFrame alone with
   "block" + its longest value on both layouts (motion M1 / phone M1), a NumberLine marker against the ThreeNums strip
   on a phone (p2 b4, phone M2), toolkit b3 (the swap), p1 b5 (the 31st address), p2 b8 (two labelled bit rows above the
   answer rows), p5 b4 (the pieces strip and its end tags), p7 b4 (ghost segments, desktop), p9 b4 (numbered route
   brackets) and b9 (32 boxes on a phone), p10 b3 (overlap hatch), quickref b4–b5 (look-alike cards on a phone), final
   b2 (DeckGrid badges, phone bottom), homework (rows + panel fill the phone frame).
9. **A7 is applied** (commit cf4909f): Lab 21 step 6 now says 12 devices plus the router need a /28, matching p10 b0–b1,
   page 11 (A12, also live) and quiz Q28. Re-check at build time that it is still there (SME confirm change 4).
10. **BlockLine lint case** (v3, motion S16): add "PlanBar `segs` + `window` + `candidate`" (p10's zoom, as Part 2
   boundaries b8 uses it) to the shared lint list, next to NumberLine's windows.
8. **Every on-screen address** must be copied from "Addresses and numbers"; re-run the python check on the lesson
   file's strings at build time (a scratchpad script that extracts every dotted quad and prefix from the lesson and
   compares it with the table).

## Self-check (the build rules, run against this plan)
| Rule | Result |
|---|---|
| Every major idea: what → how → Brightwater example → second example → why | ✓ for a worked-examples video: the toolkit defines each number on the clinic's /24; every pattern has a worked example, (mostly) a second angle and a twin; "why it matters" is the exam framing in each setup and the pins |
| Teacher voice, wrong instinct first, memorise-with-aid, check-ins, ~3 guesses answered next | ✓ (three predicts G1–G3; check-ins "Stay with" not used: the twins are the check-ins; half-time spoken) |
| Class framing: map at the start, class-plan intro, homework with every lab's number/name/file/time, what's next | ✓ map, plan, homework, next class 1.8; this part has no lab rows (labs are Part 2's homework), so the lab detail rule applies to Part 2's plan; the labs are named in the summary row |
| Facts match the chapter and labs | ✓ every number computed; page numbers checked; Lab 21/page mismatch (10 vs 12 devices) noted, not contradicted |
| Said → shown: every number/term drawn, on its word; payoffs shown | ✓ checked beat by beat while writing; the payoffs (thirty seconds, three numbers) are drawn |
| One main thing moving; set from frame 1 | ✓ WorkoutFrame from frame 1; one event per cue |
| No stretch ≥ 6 s with nothing changing | ✓ longest run 12 words (≈ 4.8 s at 150 wpm), re-counted for v2 |
| Red only for faults; amber = trap/changes; no layer colours | ✓ no red used |
| Transitions dissolve; no empty frame | ✓ every scene's set is drawn from its first frame |
| Phone: labels ≥ 19, no empty half-screens, nothing off the edge, no text on borders | ✓ v2: one set of work-area lanes (Drawings) so markers clear the ThreeNums strip and nothing goes below y 640; the plan's rows centred (Part 1's CC2), the homework's rows + CC3 panel fill the frame; 32 bits only in the open (`stack32` on phones) and p8's digit-free BitStrip (two rows of 16 on phones) |
| Marks ≤ 3, never on lists/dimmed | ✓ none |
| Cue keys unique per scene; sfx on keys | ✓ (default-key rule); sfx: `tick` on c3/c2/c1, chime on `ch` |
| Every predict's answer spoken | ✓ G1–G3 answered in the next beat; every twin answered in its own beats |
| Homework: page/lab cards with buttons | ✓ the class-plan homework rows link (pages 11 and 13, the quiz); no lab rows |

## Review log
- **v1 (2026-12-18):** drafted by the Part 3 planner in parallel with Parts 1 and 2. Not yet reviewed. Open points for
  the reconcile + review round: (1) shared component names/props with Part 1; (2) the map's exact strings; (3) whether
  the twins should also be `predict` beats; (4) Part 1's `also` pages step vs two one-page rows; (5) Part 2 keeping the 10.1.1–4
  three-route example.
- **Reconciliation (v1.1, 2026-12-18)** against Parts 1 and 2 (Part 1's reconciliation decisions 1–11). The five open points
  are closed: (1) shared components are Part 1's one spec (OctetBoxes → AddrTiles, MaskNine → MaskLadder `layout:
  'row'`, SplitBar → BlockLine `split`, FreeBar → the BlockLine plan bar with `window` + `candidate`, PrefixRuler →
  BitStrip, PowLadder shared with Part 2, this draft's BlockLine / BitCells / PowRow requests folded into the spec);
  (2) the map uses CHAPTER_1_7_MAP exactly (label "Chapter 1.7 · IPv4 addressing", Part 2's items in teaching order,
  the map's own `short` titles, `wrapItems`, `recaps` = Part 1's CC4); (3) the twins are NOT predict beats (reconciliation decision 8;
  the Countdown stays); (4) the PATHS block with `also` is decided (identical in all three files; the two-row fallback
  is gone); (5) Part 2 keeps the three-route example (not-clean b2). Also: status DRAFT v1.1; files np-1-7w.js +
  np-1-7e.js / np-1-7f.js / np-1-7g.js (scene split listed in "Scenes"), `workout-card` as one shell with per-pattern
  stage drawers; the plan scene's explicit heights replaced by CC2's doneSummary with centred rows (202 / 268); Lab 21's
  /28 is now taught in Part 2 (boundaries b8), so **p10 b0's narration changed** to recall it ("Last card, and you placed
  this one in part two: the new building… The imaging room needs twelve devices. Now do it at exam speed.", cues
  «placed» and «speed» added) and the card text reads "Imaging room"; Q26's "first taught" is Part 2; "Chapter text
  alignment" points at Part 1's A7 and V5–V8; the conventions point at Part 1's cue-key rule and add the superscript and
  binary-in-narration notes; "Lessons applied → Terms" says this part only reviews; Component changes point at Part 1's
  CC1, CC2, CC4, CC7 (homework-mode heights stay here); Length, Scenes and the motion check re-counted (cues.py +
  runs.py: 0 problems, longest run 12). phraseChunks run on every SAY (reconciler): six phone chunks over 72 characters,
  long spoken number runs and lists kept whole (toolkit b6, p3 b2, p6 b10, p8 b3, p9 b0, p9 b3); For the build 3 already owes
  this check, so no narration was changed for it here.
- **v2 (2026-12-18): all five plan reviews applied** (/tmp/lesson-review/plan-1-7/review-{sme,teacher,beginner,motion,
  phone}.md, all graded GOOD). Every number that changed was re-checked with python3 `ipaddress` (scratchpad
  l17c/check.py: all pass); every changed SAY went through the real `phraseChunks` (scratchpad l17c2/chunks.mjs, a
  verbatim copy of LessonAnims.js lines 96–155, phone 8 / 72, desktop 9 / 90: **0 phone phrases over 72 characters, 0
  split addresses or powers**); l17c/cues.py + runs.py: 0 duplicate keys, every cue found, longest run ≤ 12 words in
  every scene. **4,551 words, 19 scenes, 135 beats, ≈ 30.3 min at 150 wpm, ≈ 26–28 min recorded.** Shared-component
  needs filed as R1–R10 in scratchpad l17/shared-requests-p3.md (for Part 1's editor).
  **MUST-FIX, by reviewer:**
  - SME **M4** (= beginner **MUST 1**; brief decision "imaging room"): p10 b1 now counts the router: "Twelve devices,
    plus the router, is thirteen. So h is four: fourteen usable, a slash twenty-eight. Block size: sixteen."; «thirteen»
    types "12 + router = 13" on the card, the h caption reads "2⁴ − 2 = 14 ≥ 13"; Addresses table and quiz map (Q28, Q3)
    updated.
  - Teacher **M4**: toolkit b6 no longer recites 2¹⁴–2¹⁶: "…Today you'll need one more: two to the thirteenth, eight
    thousand one ninety-two. Page eleven lists a few beyond that." SHOW: 2¹–2¹² fill, 2¹³ types on «thirteenth»,
    2¹⁴–2¹⁶ fade in at 60% with a "page 11" tag on «beyond»; b7's strip reads "2¹ … 2¹³".
  - Beginner **MUST 5** (A7, Lab 21's "about 10 devices"): it is Part 1's alignment item; added For the build 9 and a
    note in Chapter text alignment that Part 3 ships only after A7 lands.
  - Motion **M1** = phone **M1** (ThreeNums letter over value): desktop values start at x+112 in all three chips (≤ 12
    characters); phone chips stacked (letter at y+21 19/800, value at y+46 21 mono, ≤ 11 characters), so the phone keeps
    the desktop text ("not needed", "← drop bits"); formulas are chip captions (desktop y 250) or phone work-area rows,
    never values (toolkit Set, b0–b4; p2 b7; p6 b1, b9).
  - Motion **M2** = phone **M2** (markers in the ThreeNums strip; two meanings of `at.y`): one meaning, `y` = `at.y` =
    the strip's bottom (shared request R1); a new "Work-area lanes" table in Drawings (desktop NumberLine 340, end tags
    400, AnswerRows 430 / 470 / 506; phone NumberLine 350, end tags 404, AnswerRows 430 / 468 / 506 / 544 / 582); every
    pattern scene's Set restated on the lanes (toolkit, p2–p10, final); the octet label moves to the end-tag lane
    (shared request R2).
  - Motion **M6** (BitCells labels off the frame): shared request R3; p2 b8's rows at desktop x 220 (labels end at 204)
    and phone `row8` rows at y 300 / 356 with labels beside them; p4 b4's model row under the 250 row with "a mask"
    over it.
  - Motion **M7** (tags under / over the card): one "split chip" lane (desktop (80, 272), phone (40, 286)) for p2 b1,
    b9, b13, p3 b1, b9, p4 b1, b7; p3 b5's "provider ↔ customers" chip in that lane; p3 b10's "host bits" tag in the
    end-tag lane; p4's MaskLadder moves down one lane (boxes 330–378).
  - Motion **M10** (recap chips overflow): map chips "network, broadcast" and "summarize blocks" (≤ 19 characters;
    shared request R10).
  - Motion **M29** (p7 ghost segments off the frame): SplitBar `extra` shortens the strip on desktop too (x 80–600,
    ghosts to 860; shared request R4); p7's Set.
  - Motion **M30** (p9 b4 route labels overlap): numbered brackets 1 / 2 / 3 over the boxes, the three routes listed as
    lines in the shortcut table's slot (desktop y 400 / 426 / 452; phone 470 / 496 / 522).
  - Motion **M31** = phone **M12** (DeckGrid past the floor): phone cards 230 × 64, gap 8, y 262–614.
  - Motion **M32** (toolkit phone formula rows collide): they fade on b6 «handy».
  - Motion **M33** (quickref doc row crosses the meaning column): row 9 reads "192.0.2 · 198.51.100 · 203.0.113 /24"
    (desktop), two lines on the phone.
  - Phone **M11** (tags on the compact map cards): map tag `pAt: [270, 300]` and next's chapterPill `pAt: [270, 300]`,
    inside Part 3's open card.
  - Phone **M12** (bottom rule): quickref phone rows from y 96 at 56 (documentation two lines, ends 620); LookAlikes
    phone subs one line ≤ 40 characters; DeckGrid (above); p9's phone shortcut table y 556–632; p10's countdown ring
    (270, 512) with its label at 602; toolkit b5's SplitBar phone strip 576–620 with labels inside.
  - Phone **M16** (subtitles; brief decision: the phone reviewer's tested rewrites): toolkit b6 (merged with teacher M4,
    keeping the tested "goes as far as two to the twelfth: four thousand ninety-six"), p3 b2 ("…forty-eight. Then
    sixty-four…"), p6 b10 ("That's one seventy-two … dot zero, on a slash nineteen."; new cue «nineteen» adds "/19"),
    p8 b3 ("Take the network … It's subnetted with …"), p9 b0 ("…each a slash twenty-four. HQ reached …"), p9 b3 (the
    prefix before the address; «twenty-one» and «ninety-two#2→ans» re-ordered in the SHOW). The split powers: toolkit
    b6 (above) and p7 b1 ("Find the smallest b, so that two to the b is at least six."). My own run also found p10 b0
    splitting "dot / two twenty-eight": reworded ("…one seventy-two dot sixteen dot forty still has free space: dot two
    twenty-eight to dot two fifty-five."; «free» now draws the free outline before the hatch). For the build 3 now
    records the 0-problem run.
  (SME M1–M3, M5, teacher M1–M3, beginner MUST 2–4, motion M3–M5, M8, M9, M11–M28, M34 and phone M3–M10, M13–M15 are
  Parts 1–2's. Motion M3 (netTag / bcTag lanes) names Part 3 p2–p5 and final, but this part draws its answers in
  AnswerRows and never uses netTag / bcTag, so nothing changes here.)
  **SHOULD-FIX applied:**
  - SME **S13**: quickref b6 "…write two lists on the note board, or the online whiteboard: the powers of two, and the
    nine mask values. Then work every subnet question from them." (also keeps "powers of two" in one subtitle).
  - SME **S14**: quiz map renumbered from the file (Q17→Q18, Q20→Q21, Q21–Q26→Q23–Q28; "other items" list; Goals; the
    Addresses table's "= quiz" notes).
  - Teacher **S13**: countdown lines vary (p1–p3 full; p4 "Same steps as the worked one. Pause now if you like."; p5
    "Pencil ready? Pause now."; p6 "Now you do the lifting."; p7–p10 "Pause now."), ring cue on each beat's first word
    (key `cd<beat>`), p4's last «one» is «one#2».
  - Teacher **S14**: "about forty-five minutes" spoken in plan b1 and homework b0 and drawn as the pages row's first
    desc part (in both scenes); the basis is in Class plan rows.
  - Beginner **S13**: quickref b2 "And the three documentation ranges, like the two oh three block our labs use, are set
    aside for examples." with «labs» lighting 203.0.113 and «examples».
  - Motion **S6** = phone homework CHECK: homework-mode `heights` dropped (teach.js draws ≤ 2 description lines); the
    homework uses CC3's practice panel under its three rows ("With a pencil": four items + "The exam has no calculator"
    note, typed on new cue words in homework b0–b1) and the pages desc fits two phone lines; the Part-3-only component
    change is gone (shared request R9).
  - Motion **S9** (merges): SlotBox → shared AddrGrid (R5), LookAlikes → shared LookAlikes `cards` (R6), StepList shared
    with Part 2's method card (R7), AnswerRows built on RowTable.
  - Motion **S10** (BlockLine split): this part names NumberLine / SplitBar / PlanBar throughout (R8).
  - Motion **S31**: "YOUR TURN" pill without ✎ (✎ is defined by toolkit b8's "✎ try it" tag); p5's "halfway" pill
    end-anchored at (652, 48).
  - Motion **S32**: done in the scene, not the component: "network starts" fades before "next block" appears (p2 b6), so
    one end-tag lane is enough (no request filed).
  - Motion **S33** = phone M12: phone look-alike cards four at a time (cards 1–4 in b4, 5–7 in b5), 96 tall.
  - Motion **S34** = phone p7 SHOULD: the phone need column carries "≥ 40 → /26", have "62"; need column at x 150.
  - Motion **S35**: toolkit b5's SplitBar desktop `at.y` 498 (ends inside the work area).
  - Motion **S38**: the one-marker twins' markers hop tick to tick (p2 b13, p3 b9, p4 b7). Not p5's twin: it drops two
    markers at once, and hopping both would read as counting to the wrong one.
  - Motion per-scene CHECKs: open's Set overrides DeckStack's default; plan b0 writes "pages 1–10 + 12" (one form); p1's
    "31 needed" chip and router positions; p6's ✕ chip and caption positions; p7's PowLadder header (y 254) and answer
    pill; p8's desktop tags (480, 420 / 452); p10's countdown label.
  - Phone SHOULDs: p9 b7 phone window 8–19 in ONE row (the group visibly crosses 16); p5 b4 end tags anchored at 24 /
    516; quickref b0 phone chip "Page 13 · know these cold"; final b4 phone chips ≤ 18 characters and the stopwatch
    replaced by the "h · b · block" pill (b3) so the lane never holds both; p1's "31 needed" phone position.
  - Teacher NICE (cheap, applied): open b0 "almost nothing new today"; p10 b2 asked as recall ("You know the rule.", cue
    «rule»); quickref b5's look-alike wording varied ("A longer prefix splits a block: that's subnetting…").
  - Brief decision on binary: Conventions cite Part 1's decision 11 exception (memorised ≤ 4-bit labels with commas); no
    Part 3 beat reads such a pattern, so every binary here keeps runs and place values.
  - Option lists (pagesDesc, subCues, panel, map tags/chips, title pill) now name cue KEYS (`minutes1`, `eighty1`…), per
    the cue-key convention.
  **SHOULD-FIX not applied, and why:**
  - Phone M2's per-scene phone answer rows (p3 y 440 / 478, p5 450 / 488): this plan uses ONE lane set (430 / 468) in
    every scene; p3's range chips and p5's pieces strip only appear after the answer rows fade, so the shift isn't
    needed, and one lane set is what three builders can't misread.
  - Motion M2's phone `at.y` 370: the brief chose the phone reviewer's 350 (markers 270–300, answer rows from 430).
  - Motion M1's phone `off` state "—": the brief chose the phone reviewer's stacked chip, which fits "not needed".
  - Motion S36 / S37 (MaskLadder and PowRow spec text): Part 1's shared specs; nothing in this plan depends on them.
  - Teacher NICE "look-alikes said three times": only quickref b5 was reworded; b4's lines are page 13's own look-alikes
    and stay as the page says them.
  Status → DRAFT v2 (all five plan reviews applied); APPROVED waits on Part 1's merge of R1–R10 and a name check.
- **Confirmation round + v3 (2026-12-18).** Verdicts (/tmp/lesson-review/plan-1-7/confirm-*.md): **SME APPROVE WITH
  CHANGES** (doc-only), **teacher APPROVE WITH CHANGES**, **beginner APPROVE** (55 / 55 from the narration, no required
  change), **motion APPROVE WITH CHANGES** (N1–N17, nothing structural), **phone APPROVE WITH CHANGES** (N15–N22 are
  Part 3's). After v2 the coordinator renamed PairList → LookAlikes in this file to match Part 1's spec; v3 cleaned the
  two sentences that rename left reading "LookAlikes … became LookAlikes". Checks re-run after v3: l17c/cues.py (0
  duplicate keys, every cue found), l17c/runs.py (longest run ≤ 12 words in every scene), l17c2/chunks.mjs on every SAY
  (0 phone phrases over 72, no split address or power; the copy still matches LessonAnims.js lines 96–155), l17c/check.py
  (all numbers pass). **4,558 words, 19 scenes, 135 beats, ≈ 30.4 min at 150 wpm, ≈ 26–28 min recorded.**
  **Required items → what changed:**
  - SME change 4: For the build 9 now records that A7 is applied (cf4909f; A12 on page 11 too); Chapter text alignment
    says the same. (SME change 3, Part 1 V8: this file's two pointers to Part 2's "not-clean b2" now read b3.)
  - Teacher change 3: plan b1 "Afterwards, your homework: two pages, about forty-five minutes." and homework b0 "Your
    homework starts with two pages, about forty-five minutes with a pencil." (cues «homework→p», «minutes», «pencil»
    unchanged; the time stays drawn on the pages row).
  - Motion N8 = phone N15 (p3 b6 value 17 characters): value "none" (`off`) with the caption "255s and 0s only"
    (desktop y 250 at x 656; phone split-chip lane). Both reviews put it in the same place; motion's wording kept.
  - Motion N9 vs phone N17 (p2 b8 phone rows): **motion's** chosen: `row8` rows at x 118, y 300 / 372, labels over their
    left ends at 292 / 364 (the shared spec's R3 rule, so the phone follows one rule; phone's narrower x 130 rows would
    have been a one-off).
  - Motion N12 (toolkit): the desktop NumberLine draws no octet label (box 4's amber outline names it; the phone keeps
    its default at y 466), and b4 «Slash» fades b2's SplitBar before b5 brings it back. Part 1's new desktop octetLabel
    default (end-anchored at (x1, at.y + 64)) touches no other Part 3 beat: every pattern scene and final use `octetAt:
    'end-lane'` (re-checked p2–p5, final).
  - Motion N14 vs phone N18 (p10 free tag): **motion's** coordinates chosen: below the strip, end-anchored desktop
    (880, 382), phone (496, 390), in the empty tick-label lane; "Link /30" stays above with its leader.
  - Motion N15 = phone N21 (homework panel): the panel numbers are now quoted from teach.js `LabPanel` and Part 1's v3
    CC3 phone auto-top: desktop panel 338–512, title 362, items 388 / 424 in two columns (x 64 / 488), footer note 496;
    phone panel 372–646 (max(356, 358 + 14)), title 400, items 432 / 463 / 494 / 525, note 552. All four items and the
    note fit, no text below 640.
  - Motion N16 (look-alike subs ≤ 35 characters): "a failure vs a deliberate choice", "itself vs a router's real
    interface", "longer: split · shorter: combine" (typed in two parts on «longer» / «shorter»), "all 0s / all 1s · never
    on a device" (on «off» / «device»); one text on both layouts.
  - Phone N16 / motion S6: phone ThreeNums values capped at 10 characters (mono 21, ends ≤ x+138); p9's phone b value
    reads "drop bits".
  - Phone N19 / motion S8 (p9 b4 tags): "starts at 1" is the amber outline alone; desktop "1 isn't a multiple of 4" in the
    split-chip lane fading on «cover», "misses 4" / "claims 0" under their boxes at y 396; phone one tag lane at y 420,
    each tag fading on the next cue. Also the Lab 22 chip fades on b0 «HQ» (motion S8).
  - Phone N20: final's stopwatch takes the place of the phone's "10 / 10 ✓" text (as the open's timer replaced
    "2 / 10").
  - Phone N22: p3 b10 "And notice: the two hundred didn't matter at all." (one subtitle; cues «notice», «hundred»,
    «matter» unchanged).
  **Optional items applied (cheap, a learner would notice):** SME O1 quickref b6 "As soon as the exam starts, before your
  first question, write two lists…"; motion S7 (p1 b4 fades the stale "/22" chip), S10 (toolkit PowRow boxes 96 × 56,
  gap 4, the spec's numbers), S13 (p5 b4 window eases 4–16 → 8–12), S14 (fixed AnswerRows order in p2 and final; "all
  ones" right of the value), S15 (final b4 phone "✎ by hand first" as plain text at baseline 636), S16 (For the build 10:
  PlanBar `segs` + `window` + `candidate` added to the lint list), C4 (p6 b1 phone caption fades on «fourth» so the bar's
  title has the lane). My own subtitle pass also found p7 b0 and b6 ending a phone phrase on "of" ("six subnets of / at
  least…"): reworded to "…you need six subnets, all the same size, each with at least twenty-five hosts." and "…you need
  ten equal subnets, each with at least twenty hosts." (cues unchanged; «same» now fires before «twenty-five»).
  **Skipped, and why:** SME O2 (Part 2's wording); the teacher's optional notes (all Part 1 / Part 2 lines); the beginner's
  two optional notes (a Review-log wording point and Part 2 private b5); phone's "minor gaps" list for Part 3 (p6 b10
  "1st" tag, p7 "won't fit" pill, p8 tags, DeckGrid "count subnets" at 13 characters): marked CHECK, not required, and
  each sits in a lane its scene's Set already leaves free, so the builder places it at lint time; motion C1–C3 and
  S1–S5, S9, S11, S12 (Parts 1–2).
  Status → **APPROVED 2026-12-18 — v3.**
