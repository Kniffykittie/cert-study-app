# Network+ 1.7 IPv4 Addressing and Subnetting — Part 1 "Reading an IPv4 address" — video plan

Status: APPROVED 2026-12-18 — v3 (all five reviewers APPROVE / APPROVE WITH CHANGES in the confirmation round; every required change applied, see Review log) · Standard: docs/video-build-standard.md · Model: docs/video-plans/network-plus-1-6.md
(APPROVED v3, built and shipped) for format and depth, docs/video-plans/network-plus-1-4.md for how parts share a map and
a class plan, and every lesson in docs/video-review-panel.md applied up front (see "Lessons from the 1.3–1.6 reviews").

Chapter 1.7 is **three videos** (shared decision, PLANNER_BRIEF): Part 1 "Reading an IPv4 address" (this file, pages
1–4), Part 2 "Carving, combining, and special addresses" (docs/video-plans/network-plus-1-7b.md, pages 5–10 + the
scenarios page's scenarios 1, 3, 4), Part 3 "Subnetting workout" (docs/video-plans/network-plus-1-7c.md, the patterns
and compare pages). **This file also holds the sections all three parts share:** the three-part chapter map
(`CHAPTER_1_7_MAP`), the full learning path (lessons.js `PATHS`), the class-plan intro layout every part uses, the
subnetting pronunciation watch-list, the spoken-number and cue-key conventions, the ONE props spec of every drawing
more than one part uses (`np-1-7.js`), the component changes all three parts need, and the one list of proposed chapter
and lab edits (see "Shared sections for all three parts", "Shared components (np-1-7.js) — reconciled", "Component
changes" and "Chapter and lab alignment (all three parts)"). The three drafts were reconciled into one game plan in
v1.1 (Review log); v2 applies all five plan reviews (Review log → v2).

## Goals
- Objective 1.7 ("Given a scenario, use appropriate IPv4 network addressing") has ten leaf bullets: APIPA, RFC1918,
  loopback/localhost, VLSM, CIDR, classes A–E (src/data/guides/network-plus/objectives.js). **Part 1 teaches none of
  them as its main idea**: it teaches the toolkit every one of them is built on, which the chapter lists as its
  `supporting` topics for pages 1–4 (network and host parts, dotted decimal; binary conversion and mask values; prefix
  lengths, masks and the AND; network, broadcast and usable addresses with the block size). It does open the **CIDR**
  bullet's notation half: the prefix length (`/n`) is taught here, and the objectives map lists `masks-cidr-notation`
  under CIDR. Summarization (CIDR's other half), VLSM, RFC1918, APIPA, loopback and the classes are Part 2; Part 1 names
  none of them except to say where they come (the loopback *interface* in tiny b3 is a router feature the learner met in
  1.4's labs; Part 2 tells it apart from the 127 loopback address).
- What Part 1 must make understood (pages 1–4, every idea taught, none left to the reading):
  - an IPv4 address is 32 bits, written as four octets (0–255) in dotted decimal; FrontDesk's 192.168.10.11 bit by bit;
  - network part vs host part; the "is this address on my network?" decision every device makes for every packet
    (local → deliver through the switch; remote → hand to the default gateway), with FrontDesk → ExamRoom (local) and
    FrontDesk → WebHost (remote);
  - the subnet mask (ones = network, zeros = host, ones first in one unbroken run), 255.255.255.0, the prefix length
    (/24); the phone-number analogy mapped and where it breaks (area codes are fixed; the mask can move the line);
  - binary place values 128 … 1; binary → decimal by adding (192, 37, 255); decimal → binary by subtraction (168 worked,
    200 as the learner's guess); the nine possible mask octets (0, 128, 192, 224, 240, 248, 252, 254, 255) and how to
    rebuild them; powers of two (2⁶ = 64, 2⁸ = 256);
  - prefix → mask (/26 = 255.255.255.192, /20 = 255.255.240.0) and mask → prefix (255.255.248.0 = /21,
    255.255.255.192 = /26);
  - host bits h = 32 − prefix; 2^h addresses; usable = 2^h − 2; the memorize ladder /24 254 … /30 2; /22 = 1,022;
  - the bitwise AND (keep the network part, zero the host part), worked bit by bit on one octet, then in decimal for
    "Is ExamRoom local?" and WebHost; the 255 / 0 shortcut and the "interesting octet";
  - the same AND under the ticket's /26: FrontDesk .11 → .0, the new PC .70 → .64 (different networks);
  - network address (all host bits 0), broadcast address (all host bits 1), usable = network + 1 … broadcast − 1, why
    "− 2"; the limited broadcast 255.255.255.255;
  - the block size (256 − the interesting octet, "the magic number") with 192.168.10.77/27 (block 32 → .64–.95, usable
    .65–.94, 30) and its AND check; the block in the third octet with 172.16.45.200/20 (block 16 → 172.16.32.0 –
    172.16.47.255, 4,094 hosts) and the trap that 172.16.32.255 and 172.16.33.0 are ordinary hosts there;
  - /30 (4 addresses, 2 usable: router links, R1–ISP 203.0.113.0/30), /31 (both usable on point-to-point links; not
    all equipment supports it), /32 (one address: a route to one host, a router's loopback interface; R1's Loopback0);
  - the cold open solved: the gateway must be inside the host's own subnet; a wrong mask can push it outside.
- Reading-only on pages 1–4 (named in the video at most): the long prefix table /8–/32 on page 3 (the video teaches the
  /24–/30 ladder plus /22 and /20 by formula; the rest is the same formula), RFC 3021 by name (page 4 note), the two
  interactive tools (binary-octet on page 2, subnet-calculator on page 4; the homework sends the learner to both).
- Quiz map below: every pretest item, page check and quiz item tied to pages 1–4 is answerable from this video (and the
  items owned by pages 5–13 that Part 1's toolkit already answers are listed too, so Parts 2 and 3 know).
- Labs (network-plus-guide.js, chapter '1.7'): no lab follows Part 1 directly (the learning path puts all three labs
  after video 2). Part 1 still points at the two places its ideas are used, so the labs feel familiar:
  - **Lab 20 "What Kind of Address Is That? APIPA, Loopback, and DHCP"** (40 min, beginner, opens
    **brightwater-1-6-map.pkt** (Lab 17's save), saves **brightwater-1-7-addresses.pkt**): step 5 reads R1's routing
    table, C 192.168.10.0/24, C 203.0.113.0/30, C 192.0.2.0/30, C 10.255.255.1/32 on Loopback0 (no L line), and asks for
    each subnet's broadcast and usable range: exactly tiny b1 and b3. Pointer: tiny b1 (spoken), tiny b3 (on screen).
  - **Lab 21 "Carve the Block: VLSM for the New Building"** (50 min, intermediate, **new empty file**, saves
    **brightwater-1-7-vlsm.pkt**): step 5 sets ExamPC's mask to 255.255.255.0 (too big) with `no ip proxy-arp` on G0/1,
    so the gateway still answers but the other subnets fail: the opposite mistake to the cold open. Pointer: solve b6.
  - **Lab 22 "One Route for Four: CIDR Summarization"** (45 min, intermediate, opens **brightwater-1-6-branches.pkt**
    (Lab 18's save), saves **brightwater-1-7-summary.pkt**): Part 2's material; named only in the class plan.

### Quiz map (every item → where this video teaches it)
Item numbers are positions in ch-1-7-practice.js (QUIZ 1–28, CHECKS by page, PRETEST 1–5); v2 renumbered QUIZ 16 → 17,
17 → 18, 20 → 21, 21 → 23 and 24 → 26 after checking the file (SME S14: v1's numbers were off by one or two).

| Item | Answer | Taught in |
|---|---|---|
| PRETEST 2 /26 usable hosts | 62 | hosts b2 (2⁶ = 64 − 2), b3 (ladder), b5 pin |
| PRETEST 5 network of 192.168.10.77/27 | 192.168.10.64 | block b0–b2 (this exact example), b4 (AND check) |
| CHECK anatomy 1 network part of 192.168.10.11/24 | 192.168.10 | two-parts b0–b1, mask b2–b3 |
| CHECK anatomy 2 what the mask tells a device | which bits are network vs host | mask b0–b1 |
| CHECK binary 1 11100000 | 224 | nine b1 (the 224 row is 11100000 = 128 + 64 + 32), block b4 |
| CHECK binary 2 172 in binary | 10101100 | to-binary b0–b5 (the subtraction method, worked twice; each option checks by adding, place b3–b4) |
| CHECK masks 1 mask for /27 | 255.255.255.224 | block b0 (/27 = .224), nine b1, prefix b0–b1 (the method) |
| CHECK masks 2 /29 usable | 6 | hosts b3 (ladder), b5 pin |
| CHECK net-bcast 1 broadcast of 10.0.0.70/26 | 10.0.0.127 | solve b1 (the same fourth-octet numbers: block 64, 70 → .64–.127) |
| CHECK net-bcast 2 first usable of 192.168.5.32/27 | 192.168.5.33 | reserved b3 ("first usable = network address plus one"), block b3 |
| QUIZ 1 network of 172.16.45.200/20 | 172.16.32.0 | big-block b0–b2 (this exact example) |
| QUIZ 2 /22 usable | 1,022 | hosts b4 (this exact example) |
| QUIZ 3 mask for 14 hosts (page: subnetting) | 255.255.255.240 | hosts b3 (/28 = 14) + prefix b0 (prefix → mask); Part 2 owns it |
| QUIZ 10 broadcast of 192.168.50.100/28 | 192.168.50.111 | block b1–b2, b5 (the method), big-block b1 (counting in 16s), big-block b5 pin |
| QUIZ 12 /21 as a mask | 255.255.248.0 | prefix b3 (255.255.248.0 = /21, this exact pair) |
| QUIZ 13 unassignable addresses in 192.168.1.0/24 | .0 and .255 | reserved b1–b2, b5 pin |
| QUIZ 17 why /30 on router links | exactly two usable | tiny b0–b1, b4 pin |
| QUIZ 18 same subnet as 172.16.40.140/26 (page: scenarios) | .190 | block method (block b1–b2, solve b1: block 64 → 128–191); Part 2 owns it |
| QUIZ 21 255.255.255.192 as a prefix | /26 | prefix b4 (this exact item), prefix b1 |
| QUIZ 23 broadcast of 10.20.37.5/21 (page: patterns) | 10.20.39.255 | the method in big-block b0–b2 + prefix b3 (/21 = .248, block 8); Part 3 owns it |
| QUIZ 26 valid subnet mask (page: patterns) | 255.255.252.0 | nine b0–b2 (only nine octet values; ones first, never mixed), mask b1 ("one unbroken run"); Part 3 owns it |
| CHECK subnetting 2 ordering: mask → block size → block → broadcast (page: subnetting) | that order | block b0–b2 (the steps in that order), big-block b5 pin; Part 2 owns it |

Every other item belongs to pages 5–13 (Parts 2 and 3). Nothing on pages 1–4 is answerable only from the reading.

### Coverage (pages 1–4 → scenes)
ipv4-anatomy → octets, two-parts, mask · binary → place, to-binary, nine · masks-cidr-notation → prefix, hosts, and,
and26 · network-broadcast → reserved, block, big-block, tiny, solve. Page 4's two worked examples are block (.77/27)
and big-block (172.16.45.200/20) exactly as the page works them; page 3's worked example ("Is ExamRoom local?") is and
b3–b4.

## Length
Counted by script from the SAY lines below (scratchpad l17p1/plancheck.py, the 1.6 checker with the half-time marker on
`and`; the six narrated exam pins included):
- **3,999 words, 21 scenes, 98 beats** (v3; v2 was 4,003, v1.1 3,868) → ≈ 23 min at the Heart voice's ~175 wpm, **≈ 25 min
  recorded** at the 162 wpm 1.6 actually recorded (1.6: 5,176 words → 32 min). The +135 words are the reviewers' fixes
  (subnet defined at mask b0, the powers-of-two link in nine b3, the 192 double job in prefix b1, Dana's question
  answered in solve b4, the limited broadcast's "routers never pass it on", the halving aid made exact in hosts b4).
- **Why this length for four pages:** the brief's rule for this chapter is "slow is right": every conversion and every
  AND is shown bit by bit, and each of the pages' worked examples gets its own scene (192 and 37 read, 168 converted, 200
  guessed, the nine mask octets, /26 and /20 and /21, the /24–/30 ladder and /22, "Is ExamRoom local?", the ticket's
  /26, .77/27, 172.16.45.200/20, /30–/32). Nothing on pages 1–4 is cut. The series plan's "~15–16 min" was written
  before the build standard and the "bit by bit" rule.
- One video for pages 1–4 (the brief's split). Head-room: up to ≈ 6,300 words (≈ 40 min) without a further split.
- No durations are spoken for the video itself (the map shows the recorded minutes on the word "classes"); the
  homework's "about forty minutes" for pages 1–4 is spoken once.

## Addresses and names (one source of truth: the chapter and the labs)
Every number below was checked with Python's `ipaddress` module (scratchpad l17p1/checks.py; the output is quoted in
"Motion plan check → Number checks").
- **Brightwater Veterinary Clinic**; mentor **Dana**; the learner is the junior tech (as in every video).
- **Clinic LAN 192.168.10.0/24** (mask 255.255.255.0): **R1** 192.168.10.1 (the default gateway; G0/0 in Lab 20),
  **Records** 192.168.10.10 (server), **FrontDesk** 192.168.10.11, **ExamRoom** 192.168.10.12 (Lab 1 onward), all on
  **SW1**. Network 192.168.10.0, broadcast 192.168.10.255, usable .1–.254 (254).
- **WebHost** 198.51.100.10 (chapter page 1 and the 1.2 labs' topology; out on the internet) → under /24 its network is
  198.51.100.0, ≠ 192.168.10.0.
- **The new PC (cold open = the chapter's Scenario 2)**: 192.168.10.70, mask 255.255.255.192 (/26), gateway
  192.168.10.1. Under /26: its network 192.168.10.64, broadcast .127, usable .65–.126 (62). The gateway .1 is in
  192.168.10.0/26 (.0–.63), and so are FrontDesk .11, ExamRoom .12 and Records .10, so all of them look remote to it.
  The video calls it "the new PC" (the chapter says "a PC"; .70 is unused in every lab, and it sits in Lab 20's
  hand-set range .2–.99, which fits "set up by hand"). The "a device at dot ninety" neighbour in solve b4 is a dashed
  what-if, never a device on the map (.90 is unused in every lab; .100 is avoided because Lab 20 gives it to
  LobbyTablet). The fix: mask 255.255.255.0 (the clinic is one /24); the alternative fix: a gateway inside .65–.126
  (solve b6 shows ".65" as the example, the first usable).
- **Page 4's examples, exactly:** 192.168.10.77/27 → mask .224, block 32, network .64, broadcast .95, usable .65–.94,
  30 hosts; 77 = 01001101, 224 = 11100000, AND = 01000000 = 64. 172.16.45.200/20 → mask 255.255.240.0, block 16 in the
  third octet, network 172.16.32.0, broadcast 172.16.47.255, usable 172.16.32.1–172.16.47.254, 4,094 hosts;
  172.16.32.255 and 172.16.33.0 are both inside it and usable.
- **Page 2's conversions:** 11000000 = 192; 00100101 = 37 (32 + 4 + 1); 168 = 10101000 (168 − 128 = 40, 40 − 32 = 8,
  8 − 8 = 0); the guess: 200 = 11001000 (200 − 128 = 72, 72 − 64 = 8, 8 − 8 = 0). FrontDesk's bits: 192 = 11000000,
  168 = 10101000, 10 = 00001010, 11 = 00001011. The ticket's octets: 70 = 01000110 (64 + 4 + 2), 11 = 00001011
  (8 + 2 + 1), 192 = 11000000; 70 AND 192 = 64, 11 AND 192 = 0.
- **Page 3's conversions:** /26 = 8 + 8 + 8 + 2 → 255.255.255.192; /20 = 8 + 8 + 4 → 255.255.240.0; 255.255.248.0 =
  8 + 8 + 5 = /21; 255.255.255.192 = /26; host bits: /26 → 6 (64 addresses, 62 usable), /22 → 10 (1,024, 1,022 usable);
  the ladder /24 254, /25 126, /26 62, /27 30, /28 14, /29 6, /30 2. The nine mask octets 0, 128, 192, 224, 240, 248,
  252, 254, 255 (cumulative place values).
- **/30, /31, /32 (page 4 note) on Brightwater's own links:** R1–ISP **203.0.113.0/30** (R1 .1, ISP .2, broadcast .3;
  Lab 5, Lab 20 step 5); /31 = two addresses, both usable on a point-to-point link; **R1's Loopback0 10.255.255.1/32**
  (added for the syslog test in chapter 1.4's labs; Lab 20 step 5 shows it as "C 10.255.255.1/32 … Loopback0", no L
  line). The BackupISP link 192.0.2.0/30 (R1 .2) is in Lab 20 step 5 too but is not shown in the video (one /30 is
  enough; no SPOKEN form needed).
- **Spoken numbers** (SAY carries them as words so subtitles never split a number, the 1.3 convention that phraseChunks
  protects): addresses "one ninety-two dot one sixty-eight dot ten dot seventy"; after the first full reading an
  address is "dot seventy", "dot eleven"; masks "two fifty-five dot two fifty-five dot two fifty-five dot one
  ninety-two"; prefixes "slash twenty-six"; powers "two to the sixth"; "h" (the host-bit count) is written "h" in SAY
  with a SPOKEN fix "aitch" (Pronunciation); "two oh three dot zero dot one one three dot zero" (1.3's reading of
  203.0.113.x); "ten dot two fifty-five dot two fifty-five dot one". Binary strings are NEVER read digit by digit (v1.1,
  for all three parts): the narration names the bits by runs or place values ("two ones, then six zeros", "ones under
  one twenty-eight, thirty-two and eight"), which is how the method works and keeps subtitles short; the digits are on
  screen. **One exception (v2, the teacher's verdict, decision 11):** a short pattern that is itself the thing to
  memorise (Part 2's class leading bits 0 / 10 / 110 / 1110 / 1111, optionally Part 2 borrow b2's two-bit subnet
  numbers) is spoken as a label WITH commas ("one, one, zero"), never "one zero" without a comma (heard as "ten"). Part 1
  has no such pattern: every binary in Part 1 is an octet value, a mask or an AND, read by runs or place values.
- Devices spoken: "FrontDesk", "ExamRoom", "Records", "WebHost", "R1", "SW1" (never needed: the map labels it), "ISP"
  (tiny b1), "Dana". No other device names. Labs named in narration: Lab twenty (tiny b1) and Lab twenty-one (solve b6); the
  plan scene describes the three labs by what they do, without numbers.

## Chapter and lab alignment (all three parts)
One list for the whole chapter (v1.1; v2 folds in the SME's verdicts and adds A10–A14): every chapter or lab edit the
three plans propose, with file, line, the problem and the exact replacement text. **None is applied here**; the
chapter-alignment pass applies them. The videos already say what the replacement says. Lines are as of 2026-12-18.
**MUST land with the videos:** A7 (Part 2 boundaries b8 and Part 3 p10 say "twelve devices"; a learner opens Lab 21 the
same evening), A10 and A11 (SME must-fix). The others are SHOULD or optional, as marked.
SME verdicts (v2): A1 correct · A2 correct with one word changed · A3 correct · A4 direction right, wording overclaimed
(replaced) · A5 correct change, wrong quiz number (fixed) · A6 correct (optional) · A7 correct, quiz number fixed · A8
conclusion correct, stated check wrong (fixed) · A9 verified.

**A1 · Page 1's "exactly that fault"** — src/data/guides/network-plus/ch-1-7.js line 34 (ipv4-anatomy). Problem: the
sentence before it names two faults (reach a remote server directly; send a neighbour's traffic to the router), and Lab
21 step 5 creates only the first (a mask too BIG: /24 instead of /26). Replace "You'll create exactly that fault in this
chapter's second lab." with: "You'll create the first of those faults, a mask that's too big, in this chapter's second
lab." (Part 1 solve b6 says the same.)

**A2 · Page 6's smallest-first claim** — ch-1-7.js line 245 (vlsm). Problem: here the hole (.4–.31) and the
largest-first leftover (.228–.255) are both 28 addresses and each holds at most one /28 (.16/28, .240/28; checked), so
"a scattered gap that only small subnets can use" doesn't tell them apart. Replace "…so it jumps to .32, leaving .4–.31
as a gap. The /26 then lands at .64 and the /25 at .128. Everything still fits here, but the free space is now a
scattered gap that only small subnets can use." with: "…so it jumps to .32, leaving .4–.31 as a hole in the middle of
the plan. The /26 then lands at .64 and the /25 at .128. Everything still fits here, but the free space now sits between
subnets instead of in one piece at the end, and in a bigger plan every jump adds another hole." (v2, SME S10: "one
piece", not "one block": 28 addresses aren't a block in this chapter's sense; the rest of the paragraph unchanged; Part
2 boundaries b3–b5).

**A3 · North's four LANs** — ch-1-7.js line 274 (cidr worked example). Problem: Lab 22 (and Part 2 summarize) has North
growing from ONE LAN (10.1.0.0/24, since Lab 18) to four. Replace "The North clinic has four LANs: 10.1.0.0/24,
10.1.1.0/24, 10.1.2.0/24, and 10.1.3.0/24." with: "The North clinic's one LAN, 10.1.0.0/24, is growing to four:
10.1.0.0/24, 10.1.1.0/24, 10.1.2.0/24, and 10.1.3.0/24."

**A4 · Scenario 2's "can't reach its gateway directly"** — ch-1-7.js line 511 (scenarios, Scenario 2 step 2). Problem:
real operating systems differ (Windows accepts an off-subnet gateway after a warning and still ARPs for it; Linux
refuses the route unless it is marked on-link); the exam's answer and Packet Tracer's behaviour is "it fails". Replace
"Its gateway, 192.168.10.1, is in the .0 subnet, not its own, so the PC can't reach its gateway directly." with: "Its
gateway, 192.168.10.1, is in the .0 subnet, not its own, so as far as the PC can tell, its gateway isn't on its network
and it can't use it. (Some operating systems try anyway, but you can't rely on it, and the exam's answer is that it
fails.)" (v2: the SME's wording, SME S1; Part 1 solve b3 says the spoken half: "a host can only hand traffic to a
gateway on its own network".)

**A5 · QUIZ 21's page tag** — src/data/guides/network-plus/ch-1-7-practice.js line 662 ("What is 255.255.255.192 as a
prefix length?", line 653; v2: it is Q21, not Q20, SME S14). Problem: mask → prefix is taught on page 3; its "Review: page N" link sends the learner to
page 2. Replace `page: 'binary',` with `page: 'masks-cidr-notation',`.

**A6 · The subnetting ordering check's page tag** — ch-1-7-practice.js line 193 (CHECKS.subnetting, the ordering item
at line 190, "Put the steps for finding a host's subnet in order."). Problem (optional; not wrong): the four steps are
page 4's method (Part 1 block b0–b2); the check stays on page 5, only its Review link should point at page 4. Replace
`page: 'subnetting',` (line 193 only) with `page: 'network-broadcast',`.

**A7 · Lab 21's imaging room: 10 vs 12 devices** — src/data/labs/network-plus-guide.js lines 3483–3485 (Lab 21 step 6
"Room to grow"). Problem: page 11 (ch-1-7.js line 472) and quiz Q28 (ch-1-7-practice.js line 737; v2: Q28, not Q26) say 12; Part 2
boundaries b8 and Part 3 p10 teach 12 (plus the router, 13 ≤ 14 for a /28; the answer, .240/28, doesn't change).
Replace in `story` "an imaging room with about 10 devices" with "an imaging room with 12 devices"; in `content` "choose
a subnet for a 10-host imaging room" with "choose a subnet for a 12-device imaging room (count the router too)"; in
`verify` "Ten hosts need a /28 (14 usable)." with "Twelve devices plus the router need a /28 (14 usable)."

**A8 · Lab 20's title has no colon** — network-plus-guide.js line 3250 ("What Kind of Address Is That? APIPA,
Loopback, and DHCP"). Problem: classPlan()'s short name was "the title before its first colon", i.e. the whole
56-character title, which overflows a phone row and the end screen's lab card. Fixed in code instead (Component change
6: the short name also ends at the first "?", giving "What Kind of Address Is That?"). Replacement text: none. Checked
(v2, SME S15 corrected v1's "the only other"): four other lab titles contain a "?", Lab 44 "What Can We Afford to Lose?"
(line 6853), Lab 57 "Who Hands Out the Addresses?" (8802), Lab 66 "Why Is That Port Dark?" (9898) and Lab 71 "Where Is
the Bottleneck?" (10453); each ENDS with its "?", so none of their short names changes.

**A9 · R1's Loopback0 in the brightwater-1-6-map.pkt chain** — network-plus-guide.js line 3320 (Lab 20 step 4: "the
virtual interface you added for the syslog test in chapter 1.4's labs"). Verified, no edit: Lab 13 step 3 creates
`interface loopback 0` / `ip address 10.255.255.1 255.255.255.255` (lines 2398–2399), its Simulation step shuts and
re-enables it (line 2436, left up), and nothing removes it along brightwater-1-4-watch.pkt (Lab 13) → 1-5-annex (Lab 14)
→ 1-5-backup (Lab 15) → 1-5-survey (Lab 16) → 1-6-map (Lab 17) → Lab 20. Part 1 tiny b3's "R1 has one" stands.

**A10 · Lab 22's description says "too-short /23"** (MUST, SME M3) — src/data/labs/network-plus-guide.js line 3510
(Lab 22 `description`). Problem: a /23 is too LONG (too specific); Lab 22 step 4's own title ("The summary that's too long
(too specific)"), its debrief and Part 2 summarize b7–b8 say so, and the description is what the lab card and the
class-plan row show. Replace "see what a too-short /23 summary misses" with "see what a too-long /23 summary misses".

**A11 · Page 7's "shortest single prefix"** (MUST, SME M1) — ch-1-7.js line 288 (cidr, second example). Problem: /21 is
the LONGEST single prefix (the smallest single block) that covers 10.1.1–10.1.4; a /20, /16 or /8 also covers them. Part
2 not-clean b2 says "longest" (v2). Replace "The shortest single prefix that covers them all is 10.1.0.0/21" with "The
longest single prefix that covers them all (the smallest single block) is 10.1.0.0/21".

**A12 · Page 11's imaging room** (optional, SME M4 follow-up) — ch-1-7.js line 472 (pattern 10). Replace "A new room
needs 12 devices: a /28 (14 hosts, block 16)." with "A new room needs 12 devices, plus the router: 13 addresses, so a /28
(14 hosts, block 16)." (Part 3 p10 b1 and Part 2 boundaries b8 count the router.)

**A13 · Page 9's "always up"** (optional, SME S2) — ch-1-7.js line 352 (apipa-loopback note). Replace "it's always up and
reachable by other devices" with "it stays up unless shut down and is reachable by other devices" (the learner shut
Loopback0 down in Lab 13 step 3; Part 1 tiny b3 says "stays up unless you shut it down").

**A14 · Page 1's area codes** (optional, SME S11) — ch-1-7.js line 32 (phone analogy row). Replace "Area codes are always
three digits." with "In a number like this, the area code is always three digits." (area codes vary in length outside
North America; Part 1 mask b5 says the new wording).

**Video-only choices (no chapter edit; listed so reviewers don't flag them):**
- **V1** (Part 1) The street-address and phone-number analogies follow page 1 (the street address in one phrase, the
  phone number drawn, mapped and broken: two-parts b0, mask b4–b5); /32 uses R1's real Loopback0 (pages 3–4 say "a
  router's loopback interface").
- **V2** (Part 2) Lab 22's briefing names North's three new networks (grooming wing, pharmacy, boarding area) without
  addresses; the video maps them to 10.1.1 / 10.1.2 / 10.1.3, so "ping the pharmacy" is 10.1.2.1, Lab 22 step 1's ping.
- **V3** (Part 2) Classes are taught before CIDR (page 10 before page 7, because page 7 opens on the class sizes); the
  map's Part 2 items are in that order and the player's page chip shows each scene's real page.
- **V4** (Part 2) The scenarios page's scenarios are shown as 1, 3, 4; scenario 2 is Part 1's cold open.
- **V5** (Part 3) Q23, Q24, Q27 and Q28 are the patterns page's own worked examples (v3: renumbered, SME confirm 1), worked as the page works them; the
  twins are new problems (checked against the chapter, practice file and labs).
- **V6** (Part 3) Pattern 10's twin, 172.16.40.232/29, is the block chapter 2.2's Lab 29 uses for management VLAN 99
  (network-plus-guide.js line 4677).
- **V7** (Part 3) Page numbers spoken: binary 2, network-broadcast (the calculator) 4, vlsm 6, cidr 7, patterns 11,
  scenarios 12, compare 13.
- **V8** (Parts 2 and 3) Lab 21's last step (the imaging room's /28) is taught in Part 2 boundaries b8, before the lab,
  and recalled in Part 3 p10; Part 3 p9 b4's "three routes, as part two showed" points at Part 2 not-clean b3 (v3: Part 2's v2 moved the three routes into its new b3, SME confirm 3).

## Story
- **Cold open (problem):** class picks up where 1.6 handed off ("what all those /30s in today's labs really mean"). Dana
  forwards a ticket: someone set up a new PC by hand last night; it can't load any web page and can't reach FrontDesk,
  though it's on the same switch. Its settings card reads 192.168.10.70 / 255.255.255.192 / 192.168.10.1. Every number
  looks normal; one is wrong; "by the end of this class you'll find which one with nothing but a pencil."
- **Thread:** the ticket docks as a chip and comes back where the toolkit touches it: two-parts b3 (a wrong line breaks
  the local-or-remote decision), mask b5 (its mask moved the line), prefix b1 (".192 is the very mask on the new PC"),
  and26 (G2: under /26, FrontDesk .11 and the new PC .70 land in different networks: "half of the ticket's answer").
- **Payoff (solve):** block size 64 → the new PC's block is .64–.127; the gateway .1 sits outside it (G3); that explains
  both symptoms (the internet needs the gateway; FrontDesk looks remote, so its traffic goes to the gateway too) AND
  Dana's question from the open (the PC decides local-or-remote before anything leaves it, so sharing a switch doesn't
  help; her bubble returns and gets its ✓); the fix (mask 255.255.255.0) puts all three in one block and both pings work;
  the ticket is stamped CLOSED ✓; the rule (a gateway must be inside its host's subnet) is pinned; Lab 21 gets the mask
  wrong the other way (too big).
- **The clinic LAN (LanMap)** is the running picture for "local or remote": FrontDesk, ExamRoom, Records, R1, WebHost
  past the internet cloud, and the new PC. It is `full` in open, two-parts, and26 b3 and solve (desktop), and `mini`
  (desktop top-left, phone top band) in and, reserved and solve (phone).

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | The PC that can't reach the front desk | 177 | scenarios (Scenario 2) | `ticket-open` (new; LanMap, AddressCard, TicketCard, DanaBubble) | — |
| 2 | title | Reading an IPv4 Address | 16 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 123 | — | `part-map` (reused, three parts) | — |
| 4 | plan | Class plan | 70 | — | `class-plan` intro (reused + Component changes 1–2) | Labs 20–22 |
| 5 | octets | Thirty-two bits, four octets | 124 | ipv4-anatomy | `addr-bits` (new; BitCells) | — |
| 6 | two-parts | Network part, host part | 205 | ipv4-anatomy | `two-parts` (new; LanMap, BitCells) | — |
| 7 | mask | The mask draws the line | 290 | ipv4-anatomy | `mask-line` (new; BitCells, MaskLine, PhoneCard) | — |
| 8 | place | Binary place values | 221 | binary | `bit-place` (new; BitCells big) | — |
| 9 | to-binary | From a number to bits | 207 | binary | `to-binary` (new; BitCells big, Counter) | G1 |
| 10 | nine | Only nine mask values | 168 | binary | `mask-nine` (new; MaskLadder, PowRow) | — |
| 11 | prefix | Prefix to mask, and back | 210 | masks-cidr-notation | `prefix-mask` (new; BitCells) | — |
| 12 | hosts | How many hosts? | 233 | masks-cidr-notation | `host-count` (new; BitCells, AddrGrid, RowTable) | exam pin |
| 13 | and | How a device uses the mask | 267 | masks-cidr-notation | `and-ladder` (new; AndLadder, DecLadder, LanMap mini) | — |
| 14 | and26 | The ticket's mask | 192 | masks-cidr-notation | `and-ladder` (reused in-file; AndLadder, LanMap) | G2 |
| 15 | reserved | Network and broadcast addresses | 262 | network-broadcast | `reserved-ends` (new; BlockLine, LanMap mini, BitCells) | exam pin |
| 16 | block | The block size | 241 | network-broadcast | `block-size` (new; BlockLine, AndLadder bits) | — |
| 17 | big-block | A block in the third octet | 219 | network-broadcast | `block-third` (new; BlockLine) | exam pin |
| 18 | tiny | Slash thirty, thirty-one, thirty-two | 219 | network-broadcast | `tiny-blocks` (new; np-1-6 Dev + Link, address strip) | exam pin, Lab 20 |
| 19 | solve | The ticket, solved | 355 | scenarios (Scenario 2) | `ticket-solve` (new; LanMap, AddressCard, BlockLine, TicketCard) | G3, exam pin, Lab 21 |
| 20 | next1 | Part one, done | 64 | — | `part-map` closing (reused) | — |
| 21 | homework1 | Homework | 136 | — | `class-plan` homework + practice panel (`labPanel`, CC3) | — |
| | | **total** (98 beats) | **3,999** | ≈ 23 min at 175 wpm · **≈ 25 min recorded** | | |

(Words per scene are counted by script, pins included; the longest-run table is in "Motion plan check".)

**Files (decided at reconciliation, all three parts).** title, map, plan, next and homework scenes use teach.js
(`title-icons`, `part-map`, `class-plan`) and need no scene file. Each part's scene builders are split so builders can
work in parallel; every drawing more than one part uses is in np-1-7.js with ONE spec ("Shared components (np-1-7.js) —
reconciled"); a drawing only one part uses lives in that part's scene file.

| File | Part | Scenes | Part-only drawings | ≈ words |
|---|---|---|---|---|
| np-1-7.js | all | — | BitCells (+ bitGeo), MaskLine, AndLadder, DecLadder, BlockLine core (+ blockGeo) with NumberLine / PlanBar / SplitBar, AddrTiles, AddressCard, PowRow, MaskLadder, AddrGrid (dots, cells, slots), LanMap, PowLadder, BitStrip, LookAlikes, StepList | — |
| np-1-7a.js | 1 | open, octets, two-parts, mask, place, to-binary, nine, prefix | PhoneCard | 1,602 |
| np-1-7b.js | 1 | hosts, and, and26, reserved, block, big-block, tiny, solve | — | 1,988 |
| np-1-7c.js | 2 | open, why-split, borrow, two-questions, vlsm-why, vlsm-build, boundaries, classes | DotNet, ParkingLot, WB_DECK_17B (exported) | 2,029 |
| np-1-7d.js | 2 | cidr, summarize, not-clean, private, apipa, loopback, scenarios, final | LoopPC (on KIT MiniStack), RoomPlan | 2,197 |
| np-1-7w.js | 3 | — (workout pieces every Part 3 scene uses) | WorkoutFrame (ProblemCard, ThreeNums, DeckDots), Countdown, AnswerRows (on RowTable), the `workout-card` shell | — |
| np-1-7e.js | 3 | open, toolkit, p1, p2, p3 | DeckStack | 1,656 |
| np-1-7f.js | 3 | p4, p5, p6, p7 | TwoSides | 1,329 |
| np-1-7g.js | 3 | p8, p9, p10, quickref, final | NetStrip, DeckGrid | 1,320 |

(v2: WasteGrid and SlotBox are AddrGrid kinds, PairList is LookAlikes, and StepList is shared, all in np-1-7.js; the
Parts 2 and 3 word counts in this table are v1.1's, their own files carry their v2 counts.)

LessonPlayer.js imports np-1-7a … g and np-1-7w (np-1-7.js comes with them). np-1-7.js is built, linted alone and
frozen first; Parts 2 and 3 build on it.

### Conventions used in every scene below (same as 1.3–1.6)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word as `normWord` sees it (lower case, letters and digits only), so hyphenated numbers
  are one cue («sixty-four» = "sixtyfour", «ninety-two» = "ninetytwo"). The cue KEY is the word itself (normalised)
  unless written «word→key»; keys are unique within a scene (checked by script). Cue words never appear with
  guillemets outside their own beat.
- **Cue keys (all three parts, decided v1.1).** The lesson file writes every key explicitly (`cues: { key: 'word#n' }`)
  and a scene never reuses a key: a new key per beat within a scene (scripts/lesson-qa static fails duplicates; a key
  reused in a scene silently takes the later beat's time). In the plans, «word→key» names the key; a plain «word» has a
  default key: **Parts 1 and 2** the normalised word itself (so a word cued in two beats of one scene carries →key),
  **Part 3** the normalised word + the beat number (+ `k<n>` for «word#n», e.g. «eight#2» in b3 → `eight3k2`), because
  its scenes cue the same numbers beat after beat. Each file is checked with its default (Motion plan check of each
  file): 0 duplicate keys in any scene of any part.
- **Each beat's SHOW list is its said → shown table** (one entry per spoken claim, number or term: the cue word, what
  appears, and where the phone differs), the 1.6 format.
- **Numbers on screen are digits, numbers in SAY are words** ("Addresses and names → Spoken numbers"). Device names are
  in their on-screen form in SAY ("FrontDesk", "R1") with SPOKEN fixes.
- Sound effects point at cue keys: `pop` for the ticket and the card rows, `buzz` for a failed ping (open b1, solve b4),
  `tick` for the counters, `chime` for payoffs only (to-binary `method`, block `magic`, solve `pings`, next1 `done`),
  `thud` for the CLOSED stamp (solve b5).
- **Colour rule:** red only for a real fault: the failed pings (open b1, solve b4), the failed path to the gateway
  (solve b3's ✕), the wrong mask row once it's named the fault (solve b5). v2 (motion M5): the gateway is NOT the wrong
  number, so its marker outside the PC's block and its card row are AMBER (solve b3), never red. **Amber = "this changes / the line /
  trap"**: the mask divider (MaskLine), the interesting octet's outline, "≠" between two network results, the
  /20 trap chips (big-block b4), the bits that flip when the line moves (mask b5), the gateway outside its block
  (solve b3). **Neutral ✕** (XBadge `tone:
  'neutral'`): a value that can't exist or can't be used by design (a mixed mask, "300", the network address offered to
  a PC, the "too-direct" what-if paths in two-parts b3). **Network bits are filled cells** (`tint('var(--text-primary)',
  18)`), **host bits are open cells** (no fill, a thin solid outline), and a **dashed** outline means an empty slot
  (nothing typed yet): one convention for all three parts. Never a layer colour (purple is layer 3 in 1.1, so it is not
  used for "network"); the brackets and tags carry the words.
- **Never scale text.** BitCells change cell size by layout, never label size; labels ≥ 20 desktop / ≥ 19 phone units;
  bit digits mono ≥ 20 desktop / ≥ 22 phone.
- **Content text is never faint.** Place values, bit digits, decimals and tags use `--text-primary` or
  `--text-secondary`; only things the narration sets aside are dimmed (to 30–40%), and nothing dimmed carries a mark.
- **No teacher marks are planned.** Every sentence has its own animated event (Motion plan check); marks are added
  only if the stillness scan finds a gap, under the 3-mark rule.
- **Phone layout for bits (designed first):** a 32-bit row cannot fit 540 units at a readable size. On phones the
  32-bit address is **four stacked 8-bit rows** (cell 40 × 40, mono 22, x 150–470, row pitch 54, the octet's decimal
  end-anchored at x 132 in 24 units), and a scene about one octet shows **only that octet, big** (cell 52, x 41–499,
  place values above at 20 units). A scene never shows more than 16 bits per phone row. Each scene's Phone line says
  which mode it uses.
- Nothing is drawn before its word; one main mover per beat; each scene's set is drawn from its first frame; an
  in-scene stage change fires on the beat's first cue word; sequences that must finish inside their beat carry a
  duration (the 32-bit typing in octets b2 ≤ 1.6 s, the AND cursor sweeps ≤ 1.6 s, the 0…63 counter in hosts b1
  ≤ 2 s).
- "Phone:" lines give the 540×675 layout (labels ≥ 19 units, full text colour for content, nothing within 24 units of
  an edge). The phone top lane (y 30–62) holds one chip at a time (the ticket dock chip, a lab chip, or a scene tag).
  **Dock-chip convention (v3, phone N5; the same sentence as Part 2's):** from two-parts b3 to solve the dock chip lives
  in the phone top lane; when a scene puts another chip "in the top lane", that chip takes the lane for its stated time
  (default 2.5 s, or until the scene says it leaves) and the dock chip fades out and back.

## Shared sections for all three parts (Parts 2 and 3 reference these)

### Reconciliation decisions (v1.1; the three plans cite these by number)
1. Files: np-1-7.js holds every drawing more than one part uses; scene files Part 1 np-1-7a/b, Part 2 np-1-7c/d, Part 3
   np-1-7w (workout pieces) + np-1-7e/f/g (Scenes → Files).
2. One component per job, one props spec, in this file ("Shared components (np-1-7.js) — reconciled").
3. Class-plan intros use `doneSummary` + `laterSummary` (Component change 2), no explicit intro heights.
4. One learning path (`PATHS['1.7']` with `also`), identical in all three files; every class-plan and homework row
   follows it.
5. Chapter map label "Chapter 1.7 · IPv4 addressing"; Part 2's items in teaching order; `wrapItems` and `recaps`
   (Component change 4); the same map mechanics in all three parts.
6. classPlan()'s short lab name also ends at the first "?" (Component change 6).
7. Part 2 teaches placing the imaging room's /28 in the leftover space (boundaries b8) because Lab 21 asks for it (12
   devices); Part 3's pattern 10 recalls it.
8. Part 3's workout twins are not predict beats (each part ≤ 3 predicts); the countdown beat stays.
9. Cue keys: explicit in the lesson file, a new key per beat within a scene (Conventions → "Cue keys").
10. Terms are defined in one part only and never used before it (Notes for Parts 2 and 3); cross-references point at
    real beats.
11. Notation: numbers as words in SAY; binary named by runs or place values, never digit by digit — **exception (v2,
    the teacher's verdict): a pattern of four bits or fewer that is itself memorised as a label (Part 2's class leading
    bits 0 / 10 / 110 / 1110 / 1111; optionally Part 2 borrow b2's two-bit subnet numbers) is spoken as a label with
    commas ("one, one, zero"; the all-ones case once both ways, "one, one, one, one: four ones"), never "one zero"
    without a comma; every octet value, mask, AND and summary keeps runs / place values**; powers as superscripts on
    screen; never 32 binary digits in one phone row; no red except a real fault.
12. (v2) Shared component shape: BlockLine = core + NumberLine / PlanBar / SplitBar; AndLadder (bits) and DecLadder
    (decimal) are two components; AddrGrid absorbs WasteGrid and SlotBox; LookAlikes absorbs PairList; StepList is
    shared (Shared components → v2). `at.y` = the baseline = the strip's bottom edge, in every part.
13. (v2) Subtitles: no phone chunk over 72 characters, no spoken address or power split across chunks, checked with the
    real `phraseChunks` on every SAY; the phone reviewer's tested rewrites are used where a line was over.

### The chapter map (`CHAPTER_1_7_MAP`, exported from ch-1-7-lesson.js, imported by ch-1-7b and ch-1-7c)
```
export const CHAPTER_1_7_MAP = {
  chapter: 'Chapter 1.7 · IPv4 addressing',
  parts: [
    { title: 'Reading an IPv4 address', short: 'Reading an IPv4 address', minutes: <recorded>,
      items: ['32 bits, two parts', 'Binary in your head', 'Masks and prefixes', 'Network, broadcast, usable'] },
    { title: 'Carving, combining, and special addresses', short: 'Carving, combining, special', minutes: <recorded>,
      items: ['Subnetting', 'VLSM', 'Classes', 'Summarization', 'Private and public', 'APIPA and loopback'] },
    { title: 'Subnetting workout', short: 'Subnetting workout', minutes: <recorded>,
      items: ['Ten exam patterns', 'h, b and the block'] },
  ],
}
```
The items are the brief's wording; Part 2's are in TEACHING order (classes before summarization, decided v1.1, so they
light top to bottom in all three map scenes). The `chapter` label is "Chapter 1.7 · IPv4 addressing"
(29 characters): the full "… IPv4 addressing and subnetting" (44) at the phone's 22 units runs to ≈ x 512–570 from
x 28, past the 24-unit margin. **One layout issue in the items, no wording change:** with three cards on desktop each card is
(960 − 80 − 48) / 3 = 277 units wide, and an item is drawn at x + 24 with "• " in 20-unit text, leaving ≈ 241 units
(≈ 21 characters at 0.56 em). "• Network, broadcast, usable" is 28 characters (≈ 314 units) and would run past the
card edge; "• Binary in your head" (21) just fits. So part-map gets **Component change 4 (`wrapItems`)**: on desktop an
item longer than the card's line wraps once, the second line indented under the text (x + 42) at the same 36-unit
pitch, and later items move down one pitch. Part 1's card then holds 5 lines (fine: 70 + 28 + 18 + 5 × 36 = 296 < 372);
Part 2's card title wraps to two lines and its six items fit (70 + 56 + 18 + 6 × 36 = 360 < 372). Phone cards are 484
wide: every item fits on one line ("• Network, broadcast, usable" ≈ 298 units at 19). Phone compact lines: "Part 2:
Carving, combining, special" (35 characters ≈ 372 units) and "Part 3: Subnetting workout" fit the 484-wide compact card.
Parts 2 and 3 use the same object with `current: 1` / `current: 2`.

**The same map mechanics in all three parts (decided v1.1).** Every map scene sets `wrapItems: true` (Component change
4) and uses the same cues: "You are here" on the opening word (`here`), `minutesCue` (the "about N min" on each card),
`previewCue` (this part's items at 35%) and `itemCues`, one cue per item in ITEM order. Done parts show ✓ (`doneParts`,
`donePop`) and their recall chips (`recap` for one part: Part 2's map; `recaps` for two: Part 3's map, Component change
4). Every closing scene (`next1`, `next`, Part 3's `next`) uses `doneCues` (item order), `moveCue` and `nextItemCues`
(item order). Part 1: map b0–b2 here; Part 2: map (here «Here's», mins «class», preview «constantly», items i1–i6 on
subnetting / VLSM / classes / summarization / private / APIPA); Part 3: map (here «map», mins «slowly», preview «Today»,
items i1–i2).

### The learning path (lessons.js `PATHS['network-plus']['1.7']`)
Shared decision: video 1 → pages 1–4 → video 2 → pages 5–10 + scenarios → Labs 20, 21, 22 → video 3 → patterns +
compare → quiz. The chapter's pages are 1 ipv4-anatomy, 2 binary, 3 masks-cidr-notation, 4 network-broadcast,
5 subnetting, 6 vlsm, 7 cidr, 8 private-public, 9 apipa-loopback, 10 classes, **11 patterns, 12 scenarios**,
13 compare, so "pages 5–10 + scenarios" is pages 5–10 plus 12, and "patterns + compare" is 11 plus 13. A `pages` step
today is one contiguous range, which would make five page rows and twelve class-plan rows. **Component change 1** lets
one pages step carry extra pages (`also: [12]`), so each "read" step stays one row:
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
`classPlan()` turns them into rows: "Class: video part 1" · "Read pages 1–4" · "Class: video part 2" · "Read pages
5–10 + 12" · Lab 20 · Lab 21 · Lab 22 · "Class: video part 3" · "Read pages 11 + 13" · "Chapter quiz" (10 rows). The
LearningPath checklist on chapter page 1 shows the same steps (LearningPath.js reads `also` for its "pages" status: a
step is done when every listed page has been reached). Homework per part (rows between its video and the next):
Part 1 = pages 1–4; Part 2 = pages 5–10 + 12, Labs 20–22; Part 3 = pages 11 + 13, the quiz. `next`: Part 1 → "Next
class: video part 2", Part 2 → "video part 3", Part 3 → "Next class: chapter 1.8". **This PATHS block is copied
verbatim into Parts 2 and 3 ("Class plan rows"); every class-plan and homework row in the three files follows it.**

### The class-plan intro (all three parts; decided v1.1)
Each intro shows the whole path with this part's block (today's video up to the next video) as full rows. Rows before
the block fold into ONE `doneSummary` row and rows after it into ONE `laterSummary` row (Component change 2). No part
sets explicit intro heights, `compactOther` or a lab fold (v1's `foldLabs` is dropped). Summary rows are 40 desktop /
52 phone for one line, + 26 / + 24 per extra line; their parts wrap greedily (part width ≈ characters × 10.1 at 19
units, 50 between parts; text from x0 + 58 to the row's right edge − 16, less any inline glyphs). When the rows total
under 70% of the band (desktop 396 between y 116 and 512, phone 522 between y 118 and 640) they are centred vertically.

| Part | Rows (desktop / phone height) | Desktop | Phone |
|---|---|---|---|
| 1 | today 54 / 64 · Read pages 1–4 54 / 64 · laterSummary "Then: video 2 · pages 5–10 + 12 · Labs 20–22 [3 glyphs] · video 3 · pages 11 + 13 · quiz" (desktop 2 lines = 66; phone 3 lines = 100) | 174 ≤ 396, centred | 228 ≤ 522, centred |
| 2 | doneSummary "✓ Part 1 · pages 1–4" 40 / 52 · today 54 / 64 · Read pages 5–10 + 12 54 / 64 · Lab 20, 21, 22 54 / 80 each · laterSummary "Then: video 3 · pages 11 + 13 · quiz" 40 / 52 (one line each: 402 of 418 units on phones) | 350 ≤ 396 | 472 ≤ 522 |
| 3 | doneSummary "✓ Parts 1–2 · pages 1–10 + 12 · Labs 20–22" (desktop 1 line = 40; phone 2 lines = 76) · today 54 / 64 · Read pages 11 + 13 54 / 64 · Chapter quiz 54 / 64 | 202 ≤ 396, centred | 268 ≤ 522, centred |

Part 1's summary lines: desktop "Then: video 2 · pages 5–10 + 12 · Labs 20–22 [glyphs] · video 3" (≈ 701 of 806 units)
/ "pages 11 + 13 · quiz"; phone "Then: video 2 · pages 5–10 + 12" / "Labs 20–22 [glyphs] · video 3" / "pages 11 + 13 ·
quiz" (≤ 332 of 418). Part 3's phone summary: "✓ Parts 1–2 · pages 1–10 + 12" / "Labs 20–22".

### Spoken-number and vocabulary conventions (all three parts)
- Addresses, masks, prefixes, powers and counts are WORDS in SAY (see "Addresses and names → Spoken numbers"):
  "one ninety-two dot one sixty-eight dot ten dot seventy", "two fifty-five dot two fifty-five dot two forty dot zero",
  "slash twenty-six", "two to the sixth", "sixty-two", "four thousand ninety-four", "one thousand twenty-two". After
  the first full reading in a scene, an address is shortened to its changing part ("dot seventy", "dot thirty-two dot
  zero").
- Binary strings are named by their runs or place values, never read digit by digit, in all three parts ("two ones,
  then six zeros"; "only the one bit on"); the digits are on screen. Exception (decision 11, v2): short patterns that are
  themselves memorised (the class leading bits) are read as labels with commas ("one, one, zero: class C"). Phones never
  show 32 binary digits in one row (16 at most).
- Terms Part 1 DEFINES that Parts 2 and 3 use without re-teaching: octet, dotted decimal, network part / host part,
  subnet ("one network, or one piece of a bigger one", mask b0, v2; recalled in reserved b0), subnet mask, prefix length, host bits **h** (hosts b0: "I'll call that number h"), 2^h − 2, the AND, **interesting
  octet** (and b5), **block size** = 256 − the interesting octet (block b1, "some people call it the magic number",
  block b5), network address, broadcast address, limited broadcast, usable range, /30 /31 /32, the default-gateway
  rule. Part 2 uses subnet as Part 1 defines it (mask b0, recalled in reserved b0: "one network, defined by an address
  and a mask"), and defines borrowed bits **b**, VLSM, summarization, the special ranges and classes; Part 3 uses h, b and the block.
- On screen: powers as Unicode superscripts (2⁶, 2⁸, 2¹², 2ʰ − 2, 2ᵇ; check the app font has ʰ U+02B0 and ᵇ U+1D47,
  else draw the letter as a raised tspan at 0.7 size); mono digits for bits and addresses; "≠" amber, "=" neutral.
  Where a plan writes "2^h" or "2^b" it means the superscript form.
- No red in any part except a real fault the narration names (each part's Conventions list its red events; Part 3 has
  none).

### Subnetting pronunciation watch-list (shared; phonemize every entry IN CONTEXT before recording)
Proposed SPOKEN replacements (audio only; subtitles keep the SAY form). Check each with `Tokenizer().phonemize` in its
sentence first; add a fix only where the reading is wrong.
- **Number words that must stay compact:** "one ninety-two", "one sixty-eight", "two fifty-five", "two fifty-six",
  "two fifty-four", "two twenty-four", "two forty", "two forty-eight", "two fifty-two", "one twenty-eight", "one
  twenty-six", "one twenty-seven", "one seventy-two", "one ninety-eight", "two oh three", "one one three": check none
  is read as "one, ninety-two" with a pause or as "one hundred ninety-two" (fine either way for meaning, but the
  subtitle must match: if the model inserts "hundred", add the SPOKEN fix "one-ninety-two" with a hyphen and re-check).
- **"dot"** between octets (check it isn't read "D O T"); "slash twenty-six", "slash thirties" (plural), "slash
  thirty-one", "slash thirty-two".
- **Letters:** "h" → "aitch" (alone, "the h", "two to the h"); "b" → "bee" (Part 2/3); "IPv4" (existing rule "I P
  version four"); "AND" / "ANDs" / "ANDed" → "and" / "ands" / "anded" (check the capitalised form isn't spelled
  "A N D"); "ISP" → "I S P"; "R1" (check); "SW1" not spoken; "RFC" (Part 2) → "R F C"; "APIPA" (Part 2) → "ay-pee-pah"
  (check the chapter's usual reading); "VLSM" → "V L S M"; "CIDR" → "cider"; "NAT" → "nat"; "DHCP" → "D H C P";
  "CGNAT" (Part 2) → "C G nat".
- **Powers:** "two to the sixth", "two to the eighth", "two to the tenth", "two to the twelfth", "two to the fifth",
  "two to the h" (check "the h" reads "the aitch").
- **Words:** "octet" / "octets" (OCK-tet), "subnet", "subnetting", "subnetted", "prefix", "dotted decimal",
  "broadcast", "usable", "interesting octet", "magic number", "loopback", "localhost" (Part 2), "summarization",
  "supernetting" (Part 2), "FrontDesk" → "front desk", "ExamRoom" → "exam room", "WebHost" → "web host", "Records",
  "Brightwater", "Dana", "Dana's".
- **Letter-A contexts** (the 1.5 lesson: a bare "A" reads as the article): Part 2's "Class A" and "Host A" → "class
  eh", "host eh". Part 1 has none.
- **Run every number phrase through phraseChunks** (desktop 9 words / 90 characters, phone 8 / 72) before recording:
  a mask is 12 words ("two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two", 70 characters); the
  number-run rule keeps it whole, so check the phone chunk with its lead-in ("Subnet mask:") still fits 72 characters,
  and if not, add a comma before the mask in SAY so the lead-in becomes its own chunk.

### Shared components (np-1-7.js) — reconciled (v2)
**One file, one spec per job.** `src/components/guide/lessonAnims/np-1-7.js` holds every drawing more than one part
uses; each has ONE props spec here, with its defaults, and Parts 2 and 3 use only these names. v1.1 merged the drafts'
overlapping proposals (Part 2's OctetRow → **BitCells** `row8` / `big8` + **MaskLine**; Part 2's BitStack →
**AndLadder** N rows; Part 2's HLadder and Part 3's PowLadder → **PowLadder**; Part 2's BitStrip and Part 3's
PrefixRuler → **BitStrip**; Part 3's OctetBoxes → **AddrTiles**; Part 3's MaskNine → **MaskLadder** `layout: 'row'`;
Part 3's SplitBar and FreeBar and Part 2's plan bar and class ruler → **BlockLine**; Part 2's apipa mini clinic →
**LanMap** `center`). **v2 (motion S9, S10; shared requests P2 R2–R4, P3 R5–R8)** changes the shape of four jobs to
lower build risk:
- **BlockLine is a core plus three thin wrappers.** The core (`blockGeo`, the baseline, ticks, tick labels, band, the
  stacking markers, tags, usable) is built and linted first; **NumberLine** (window, stubs, minor, hop, ghostBlocks,
  pieces, endTags, moveTo), **PlanBar** (segs, vertical orientation, comb, flags, candidate) and **SplitBar** (split,
  spare, extra, title) each add one prop group on top of it, are linted alone and frozen. `BlockLine` stays the public
  name: it renders the core and whichever wrapper's props it is given, so a plan may write either "BlockLine" or the
  wrapper's name (Part 1 uses only NumberLine features; Part 3 names the wrappers; Part 2 writes BlockLine).
- **AndLadder** is the bit ladder only; v1's `mode: 'dec'` is its own component, **DecLadder** (they shared nothing but
  the name).
- **AddrGrid** absorbs Part 2's WasteGrid (cidr) and Part 3's SlotBox (p1): one grid of n cells drawn as dots, squares
  or device glyphs. The names WasteGrid and SlotBox are gone.
- **LookAlikes** absorbs Part 2's PairList (final b2); **StepList** is shared by Part 2 vlsm-why b2's method card and
  Part 3 quickref b3. Part 3's AnswerRows stays in np-1-7w.js, built on np-1-5 `RowTable`; Part 2's LoopPC stays in
  np-1-7d.js, built on KIT `MiniStack` / `StackRow`.
Every component is linted ALONE (desktop + phone, every state, every label on, the longest text any part gives it) and
its props frozen before Parts 2 and 3 build. Coordinates are defaults; a scene passes its own (each scene's Set says
which). What a scene draws AROUND a component (pills, tags, arrows, captions, chips) is scene-level, drawn with KIT
pieces and placed with the exported geometry helpers `bitGeo` and `blockGeo`, so the components carry only what they
draw themselves.

Common to all: `P` (phone layout) and `o` (opacity, default 1). Colours: network bits / used space = `tint('var(
--text-primary)', 18)` fill; host bits = open cell (no fill, thin solid `--text-secondary` outline); an EMPTY slot (no
value yet) = dashed outline; amber (`--warning`) = the line, borrowed bits, the interesting octet, a trap, a hole;
neutral ✕ = wrong by design; red only for a fault the scene names (`tone: 'fault'`); ✓ = `--success`. Never a layer
colour. Text never scales with a drawing: labels ≥ 20 desktop / ≥ 19 phone units.

**bitGeo(P, { n = 32, mode, x, y, cell, gap, octGap, pitch })** → `{ cells: [{ x, y, w, h, octet, bit }], octets:
[{ x0, x1, y, cx }], boundary(k) → [x, y0, y1] }` (k = 0…n, the edge after bit k; used by MaskLine and brackets).
Defaults per mode (`x` = left edge, `y` = top of the first row, all overridable):
- `row32` (desktop): cells 22 × 30, octet gap 18 → x 101–859 (758 wide); digits mono 20.
- `stack32` (phone): four rows of 8, cells 40 × 40, x 150–470, row pitch 54 (40 = no row gaps); digits mono 22; the
  octet decimal end-anchored at x 132 (24 units); boundary(k) mid-row is a vertical line in that row only.
- `big8` (one octet, focused): desktop cells 64 × 64, gap 8 → x 196–764, digits mono 34, place values 22 at y − 18;
  phone 52 × 52, gap 6 → x 41–499, digits mono 28, place values 20 at y − 14. Parts pass their own: Part 2 borrow
  desktop `x 120, cell 60` (→ x 120–656, motion M20: at x 240 the row ran under the formula lane), Part 2 classes desktop
  `x 240, cell 60` (no formula lane there; its `sumAt: 'right'` "= 127" ends ≈ x 860; v3, motion confirm S9), and both
  phone the default `x 41, cell 52` (v1's phone x 62 ran past the margin) (digits 28 / 24, places 19 at y − 14); Part 3's work
  area `x 80, cell 48, gap 8` desktop (places 19 / 700 at y − 34) / `x 40, cell 46, gap 6` phone.
- `row16` (two octets, the AND demo): desktop cells 30 × 34, octet gap 20 → x 330–830 (label lane x 60–300); phone two
  stacked rows of 8, cells 40 × 40, x 150–470 (label lane x 24–132).
- `row8` (one octet in a ladder or a small row): desktop cells 44 × 34, gap 4 → 380 wide; phone 44 × 40, gap 4 → x
  118–498. Part 2 vlsm-why passes `cell 40`.
No mode puts more than 16 bit digits on one phone row.

**BitCells({ P, geo, bits = null, typeP = 1, cellO = [], state = {}, netTo, borrow, place = 0, placeHi = [], dec = [],
decO = 1, cursor = null, cursorO = 0, sum, sumO = 0, sumAt = 'below', label, labelO = 1, badge, brackets = [], pulse =
0, o = 1 })** — draws a bitGeo layout.
- `bits`: a string of '0' | '1' | 'x' per cell ('x' = a bit that doesn't matter: Part 2 classes "0xxxxxxx"), or null for
  empty dashed slots. `typeP` 0…1 types the digits left to right (each pops in 0.12 s); `cellO[i]` sets one digit's
  opacity, for digits typed one cue at a time (Part 3 p4).
- `state[i]`: `{ hi, warn, dim, ring, flip }` (soft glow · amber outline · 35% · a ring once · the digit rotates
  through its change).
- `netTo` (0…n, animatable): cells before it FILLED (network), the rest open (host); the fill sweeps cell by cell.
- `borrow: [from, to, p]`: those cells get an amber outline and a "borrowed" bracket under them (19 units), drawn by `p`
  (Part 2 borrow).
- `place` 0…1: the place values 128 … 1 over each octet's cells (`big8`, `row8`, `row16`; not drawn on `row32` /
  `stack32`); `placeHi: [i]` lights single place values (Part 3 p2 b2).
- `dec`: per-octet decimals (row32 above the octet, stack32 left of the row); `decO` a number or a per-octet array.
- `cursor`: a cell index; an amber bar before that cell plus a soft column glow (the subtraction method, an AND sweep).
- `sum`: a text typed by `sumO`; `sumAt: 'below'` (desktop 26 units at y + h + 46, phone 24 at y + h + 40; ≤ 26
  characters a line on phones, else two lines) or `'right'` (desktop x + row width + 20, 22 units: Part 2's "= 127",
  Part 3's "= 248"; phones always below).
- `label` (19 / 700; v2, motion M6 + shared request P3 R3): END-anchored at x0 − 16 when the row starts at x0 ≥ 140;
  otherwise drawn over the row's left end, start-anchored at x0, at y − 34 desktop / y − 8 phone (the place-values lane,
  which a labelled row never uses). v1's "start-anchored 16 left of the row" ran into the row (Part 3 p2 b8 passes rows
  at desktop x 220, so "broadcast" ends at 204; p4 b4's "a mask" sits over its row).
- `badge: { kind: 'ok' | 'no', o }`: ✓ or neutral ✕ at the row's right end.
- `brackets: [{ from, to, text, side: 'top' | 'bottom', o }]` (19 units): Part 2's "host bits", "h = 6", "= subnet
  number", "7 host bits · big".
- `pulse` 0…1: a light that sweeps the cells left to right once.

**MaskLine({ P, geo, k, o = 1, bracketO = 0, tags = { net: 'network', host: 'host' }, label, labelO = 0 })** — the amber
divider at boundary k of a bitGeo layout (k may be fractional while it slides; on `stack32` a horizontal line between
rows at an octet boundary, a vertical segment inside a row otherwise), drawn 30 units past the cells. `bracketO` draws
its brackets under the cells, `tags.net` over bits 0…k−1 and `tags.host` over k…n−1 (20 units desktop at the cells'
bottom + 34; phone: right of the stack when a row is wholly network or host, two mini brackets "net" / "host" at 19 units
under a split row). `label` is a pill on the line's top ("the line"). Parts 2 and 3 use it as their network | host
divider (Part 2 borrow b1: k 0 → 2 on a `big8`; Part 3 open b2: k = 21 on `row32` / `stack32`).

**AndLadder({ P, rows, width = 8, x0, y0, pitch, cell, cursor = null, result, resultO = 1, rules = 0, place = 0, colHi,
divider, brackets = [], o = 1 })** — aligned rows of bits, one column per bit: Part 1's AND (three rows) and Part 2's
summary stacks (four rows plus ghosts). (v1's `mode: 'dec'` is now DecLadder, below.)
- `rows: [{ label, value, p = 1, o = 1, x, ghost = false, dec }]`: `value` = a bit string; `p` types the row; `x` = a ✕
  badge at the row's end (`'neutral'` | `'fault'`); `ghost` = a dashed amber row (phones: its label only, Part 2
  summarize b8's "10.1.4." … "10.1.7."); `dec` = the row's decimal in the right lane ("= 64"). Default rows for an AND:
  "address", "mask", "AND".
- Rows of BitCells `row8` (`width: 8`) or `row16` (`width: 16`). Defaults: desktop labels end-anchored at x0 − 16 (mono
  20), x0 330, rows y 300 / 350 / 400 (pitch 50), the result's decimal in a right lane (x 700–920, 24 units); phone
  labels start-anchored at x 24 (≤ 7 characters), cells 44 from x 118 (row8). **Phone `row16` is grouped BY OCTET (v2,
  phone M5):** one block per octet, each holding all the rows for that octet (address / mask / AND), cells 40 × 40, gap
  4, x 150–470, row pitch 44, blocks 160 apart (Part 1 `and`: rows (cell tops) y 200 / 244 / 288 and 360 / 404 / 448,
  so block 2 ends at 488; v3, phone N1: v2's 152 put block 2's tag inside block 1's AND row), the row labels repeated at
  x 24 in each block and a 19-unit block tag line over each at its first row's y − 14 (186 / 346), which later
  beats may extend (".10 · octet 3 · keep the network part"); the
  cursor sweeps block 1, then block 2. v1 stacked each ROW as two lines, so a column's three bits were never adjacent.
  Part 2 summarize passes desktop x0 600, cell 34, pitch 50, and phone cells 40, gap 4, from x 150 (→ 150–498; v2,
  motion M21: v1's 44 from x 160 ran to 540), labels at x 24 (mono 19 ≤ 80 wide).
- `cursor` (a column, may be fractional) sweeps left to right writing each bit of row `result` (default the last row)
  as it passes (≤ 1.6 s for 8 or 16 columns); `resultO` fades the result's decimal in.
- `rules` 0…1: the rule chips "1 AND 1 = 1", "1 AND 0 = 0", "0 AND 1 = 0", "0 AND 0 = 0" (19 units; desktop a row at y
  96 across x 120–840; phones one chip "0 with anything → 0" in the top lane).
- `place` 0…1: column headers 128 … 1 over the top row. `colHi: { from, to, style: 'glow' | 'outline' }` glows those
  columns or wraps them in one dashed outline. `divider: { k, p }`: an amber dashed line after column k (it slides as k
  changes). `brackets: [{ from, to, text, side: 'top' | 'right', rows, o }]`: column brackets over the top row ("same:
  6", "differ: 2") or, with `side: 'right'` and `rows: [r0, r1]`, a bracket beside those rows; `text` is optional on a
  right bracket (Part 2 summarize b7 types its label elsewhere: a 223-unit label has no room right of the cells).

**DecLadder({ P, rows, keep = [], zero = [], eq, o = 1 })** (v2, split from AndLadder) — the AND in decimal: four
octet boxes per row with dots between them (desktop labels x 60–220 at 20 units, boxes 100 wide centred at x 330 / 450 /
570 / 690, rows y 140 / 186 / 232 by default; phone labels x 24–98, boxes 84 wide centred at x 170 / 260 / 350 / 440,
rows y 150 / 196 / 242). `rows: [{ label, value: [o1, o2, o3, o4], p = 1, o = 1 }]`; `keep` octets get "↓ same" from
mask to result, `zero` octets "→ 0"; `eq: { text: '=' | '≠', o }` compares the result with another ladder's ("=" neutral,
"≠" amber). Part 1 `and` b3–b5 is its only user (rows y 360 / 406 / 452 desktop, 340 / 386 / 432 phone).

**BlockLine core ({ P, orient = 'h', at, range = [0, 256], thick, outline = false, o = 1, octetLabel, octetAt, prefix,
block, ticks = 1, labels = 'auto', band, bandO = 1, whole = 0, markers = [], marker, netTag, bcTag, usable })** and
**blockGeo(props)** → `{ xOf(v), yOf(v), span }`, plus the wrappers **NumberLine** (`window`, `stubs`, `minor`, `hop`,
`ghostBlocks`, `pieces`, `endTags`, markers' `moveTo`), **PlanBar** (`segs`, `orient: 'v'`, `comb`, `flags`,
`candidate`) and **SplitBar** (`split`, `extra`). A range of values (one octet's 0–256 by default) drawn to scale as a
strip `thick` tall on a baseline. Part 1 draws it as a number line (`outline: false`: the baseline, ticks and
highlighted bands); Parts 2 and 3 draw the whole strip outlined (`outline: true`) and fill subnets inside it. One
component family for: Part 1's blocks, Part 2's equal pieces, VLSM plan bar (both layouts), boundary combs, first-octet
class ruler, second- and third-octet bars; Part 3's windows, split bars and the plan bar.
- **`at.y` has ONE meaning in every part (v2, motion M2; shared requests P2 R6, P3 R1): `at.y` = the baseline = the
  strip's BOTTOM edge.** A strip of thickness `thick` spans `at.y − thick … at.y`. A scene's "y a–b" for a strip means
  `at.y` = b and `thick` = b − a; "y N" alone means `at.y` = N. Derived lanes: markers (pin + label) at strip top − 30
  desktop (lane 2: − 54) and `at.y − 80 … at.y − 50` phone (lane 2: − 104); tick labels at `at.y + 32` desktop / `+ 30`
  phone; netTag `at.y + 64`, bcTag `at.y + 90` desktop; phone tags stacked (below).
- `at`: horizontal `{ x0, x1, y }`; defaults desktop `{ 80, 880, 360 }` (3.125 units per value) and phone `{ 40, 500,
  500 }` (1.797). Vertical (`orient: 'v'`, phones, Part 2's plan bar) `{ x0: 34, x1: 82, y0: 120, y1: 632 }` (2 units per
  value; 0 at the top). `thick` default 40 desktop / 38 phone (46 / 40 with `outline`).
- `range`: the values drawn (Part 2: `[0, 8]` third octet, `[0, 48]` second octet; the class ruler is the default 0–256
  of the FIRST octet).
- `octetLabel` ("4th octet"; desktop END-anchored under the RIGHT end at (x1, `at.y + 64`), the far end of the netTag
  lane (v3, motion N1: v2's default at `at.y + 92` under the left end lay on the new bcTag lane at `+ 90`; every netTag in
  the chapter starts at its band and ends at or before x 400 there, and no bcTag uses that lane); phone end-anchored over
  the right end at `at.y − 54`); **`octetAt: 'end-lane'`** (v2, shared request P3 R2; default off = the positions just given):
  desktop start-anchored at (x0, `at.y + 60`), phone start-anchored at (24, `at.y + 54`), 19 / 700 `--text-secondary`, in
  the end-tag lane at the line's left end (a scene keeps its end tags ≥ 250 units desktop / ≥ 200 phone from x0).
  `prefix` ("172.16.40.") typed before the first tick label.
- `block` (tick step); `ticks` 0…1 (a left-to-right sweep) or `{ [value]: o }` (one tick per cue); `labels`: `'auto'`
  (desktop every tick; phone every tick when ≥ 57 units apart, else 0, the end and the band's two ends), `'all'`,
  `'none'` or `[values]`; tick labels 20 units desktop, 19 phone.
- `band: [from, to]` + `bandO`: one highlighted block on the baseline. `whole` 0…1: one band over the whole range (or
  the whole window).
- `markers: [{ v, label, tone: 'neutral' | 'ok' | 'fault' | 'note' | 'warn', o, drop = 1, side = 'above', lane }]`:
  address pins; `marker` is one of these; `drop` 0…1 lets a pin (or a chip) fall onto the line; `tone: 'warn'` = an amber
  outline (Part 1 solve's gateway outside its block). **Stacking (v2, motion M14), both layouts:** a marker within 40
  units of an earlier one takes lane 2 (desktop strip top − 54, phone `at.y − 104`); `lane` forces one.
- **Tags (v2, motion M3):** `netTag`, `bcTag` texts at the band's start / end. Desktop TWO lanes: netTag at `at.y + 64`
  start-anchored at the band's start, bcTag at `at.y + 90` end-anchored at the band's end, each with a 12-unit leader
  when the band is under 120 units wide (v1 put both on one line, where they overlapped on every narrow band). Phone
  stacked at y 580 / 606 whatever `at.y` is (the usable line at 632), so a narrow band never collides. `usable: { from,
  to, text, p }`: desktop a bracket over the band (strip top − 30, its text above); phone one line at y 632 ("usable
  .65–.94 · 30"). A scene may switch all three off and type its own readout (Part 1 solve).
- **Phone bottom rule (every part):** nothing below a text baseline of 640 or a pill centre of 626.

NumberLine (wrapper):
- `window: [from, to]`: only that stretch is drawn, scaled across `at` (Part 1 big-block's phone line and solve's line,
  which eases from [0, 128] to [0, 256] in b5: `window` is animatable, ticks, labels, band and markers follow; Part 2
  scenarios; Part 3 everywhere); `stubs: { left: [[text, o]…], right: [[text, o]…] }` small runs
  at the ends ("0 · 8 …", "… 256"), each part with its own opacity so it types on its cue. Window rule: ≤ 9 numbered
  ticks desktop (≥ 88 units apart), ≤ 6 on phones (≥ 75 apart).
- `minor: [values]`: small numbered ticks inside a band (Part 3 p5's 9 · 10 · 11). `hop: { stops: [v…], p }`: a small
  marker hopping tick to tick (Part 1 block b4–b5; Part 3's twins). `ghostBlocks` 0…1 (with `block`): dashed outlines of
  every block (Part 1 solve b6). `pieces: { n, p, labels }`: the band redrawn as n consecutive /24-sized runs with their
  inner joints labelled ("8.255 | 9.0"; Part 3 p5 b4). Markers take `moveTo: { v, p }` (Part 3 p5 b3).
- `endTags: [{ v, text, o, lane = 1 }]`: a tag under a tick ("next block", "network starts") at `at.y + 60` desktop /
  `+ 54` phone; `lane: 2` = 24 units lower (motion S32; Part 3 fades one before the next, so it uses lane 1 only).

PlanBar (wrapper):
- `segs: [{ from, to, kind: 'used' | 'free' | 'hole' | 'ghost' | 'out', p = 1, label, sub, lane = 0, o = 1, hi = 0, x,
  ok }]`: several subnets at once. `used` = network fill; `free` = neutral diagonal hatch (`--text-secondary`); `hole` =
  amber hatch; `ghost` = dashed outline; `out` = dimmed. `p` draws from `from`. A segment's label sits inside when it is
  ≥ 90 units wide, else in `lane` 1 (strip bottom + 30) or 2 (+ 54) with a 12-unit leader; vertical: a row of text right
  of the bar (line 1 at x 100, 21 / 800; line 2 at + 26, 19 / 600; a segment under 56 units gets one line and a 10-unit
  leader). `x` / `ok`: a neutral ✕ / ✓ on the segment.
- `comb: { every, p, label, sub, o }`: boundary ticks every N in a lane under the strip (desktop strip bottom + 20; phone
  vertical: short ticks on the bar's right edge, x 84–94), with a label at its left (Part 2 boundaries "/25 starts:").
- `flags: [{ at, text, o }]`: boundary flags over the strip (desktop strip top − 18); a scene may use the flags' text as
  its only scale (Part 2 boundaries, motion M25).
- `candidate: { from, size, p, ok: true | false | null, overlap: [from, to] }`: a subnet outline (strip height + 12) that
  slides to `from` (eased by `p`): ✓ when ok, neutral ✕ when not, its overlap with another segment hatched amber (Part 2
  boundaries b9, Part 3 p10).

SplitBar (wrapper):
- `split: { n, p = 1, title, labels: [{ i, text }], hi: [i], spare: [i], extra: [text…], extraO }`: the strip cut into
  n equal subnets (cuts drop left to right with `p`; 16- and 128-way splits ≤ 1.2 s, 128 segments ≥ 3 units each and
  unlabelled on phones); a label sits inside its segment when the segment is ≥ 40 units wide, else under the strip (19
  units), at most 5 there on desktop / 4 on phones, the rest shown by "…"; `spare` segments dashed; `title`
  ("172.16.0.0/16") over the strip's left end.
- `extra` = dashed ghost segments hanging past the right end; while `extraO` > 0 the strip shortens on BOTH layouts (v2,
  motion M29 + shared request P3 R4): desktop to x 80–600 (a 4-way split → 4 × 130) with the ghosts 130 each to x 860;
  phone to x 24–420 with the ghosts in x 420–516; back to full width as `extraO` → 0 (Part 3 p7 b4).

**AddrTiles({ P, x, y, anchor = 'middle', octets, tileO = [1, 1, 1, 1], prefix = null, prefixO = 1, netBits = null,
amber = [], hi = [], dashed = [], tags = [], drop = null, mask, maskP = 0, tile, o = 1 })** — an IPv4 address (or a
dotted mask) as four octet tiles with dots between and an optional prefix pill: Part 2's address tiles and Part 3's
mask boxes. (Not AddressCard, the IP-configuration card.)
- `octets`: four strings; an entry `[old, new, p]` cross-fades a value (Part 3's boxes changing on a cue); `tileO` per
  tile (octets typed as they are spoken).
- `tile`: default desktop `{ w: 96, h: 56, gap: 14, font: 30 }`, phone `{ w: 84, h: 50, gap: 10, font: 26 }` (≈ 512 /
  442 wide with the pill). Part 3 passes desktop `{ w: 120, h: 56, gap: 28, font: 26 }` at x 80 and phone `{ w: 96, h:
  50, gap: 16, font: 23 }` at x 44, with `anchor: 'start'`; Part 2 private b3 passes `w: 80` / `70`.
- `prefix` ("/24"): a pill 70 wide (64 phone) 16 right of the last tile.
- `netBits` (0–32): tiles wholly inside the network part take the network fill, host tiles stay open, the tile holding
  the line is split by a vertical rule at its bit position.
- `amber: [i]` amber outline (the interesting octet, a trap); `hi: [i]` a 3-unit `--text-primary` outline (the tile being
  worked on); `dashed: [i]` the outline turns dashed ("not the one", Part 3 p2 b2).
- `tags: [{ i, text, o }]`: 19-unit tags under a tile (≤ 9 characters on phones).
- `drop: { i, p, to: [x, y] }`: that tile slides down to dock on a BitCells row (Part 2 borrow b1).
- `mask`, `maskP`: a mask line typed under the tiles (desktop + 44, 22 units; phone + 40, 21).

**AddressCard({ P, x, y, title, rows: [[label, value]], rowO = [], hi = [], fault = [], warn = [], fix = {}, badge = [],
compact = false, o })** — (Part 1 open and solve) the IP configuration card (Packet Tracer's IP Configuration,
simplified). Desktop x 560–920, y 100–290: title 20 / 800 at y 132; rows y 180 / 222 / 264, labels start-anchored x 580
(19 / 700 `--text-primary`), values mono 20 start-anchored x 720 ("255.255.255.192" = 15 × 12 = 180 → x 720–900). Phone
x 24–516, y 430–620: title y 462; rows y 508 / 552 / 596, labels x 44, values mono 20 x 300 (→ 480). `fix[row] = { text,
p }`: the old value strikes through and the new value types over it (the strike and new value stay inside the value
cell). `fault[row]`: red outline (a named fault only); `warn[row]`: amber outline (v2, motion M5: a number under
suspicion that isn't the fault). `badge[row]`: ✓ / ✕ at the row's right end (desktop x 908, phone x 500). **`compact`
(v2, phone M4; Part 1 solve on phones):** no title, a three-line strip y 300–400, labels "IP" / "Mask" / "Gateway" 19 /
700 at x 40, values mono 20 at x 170, rows y 326 / 360 / 394; `fix`, `fault` and `warn` work the same.

**LanMap({ P, t, layout: 'full' | 'mini' | 'center', nodes = {}, links = {}, addr = 1, pings = [], ghost, laptop, hull,
shift = [0, 0], o })** — the clinic LAN for this chapter, built from np-1-6 `Dev`, `Link`, `Lt`, `Hull`, np-1-2 `Pkt`.
- Nodes: `cloud` (the internet), `WebHost` (server beside the cloud), `R1`, `SW1`, `FrontDesk`, `ExamRoom`, `Records`,
  `newPC`; optional `ghost` (a dashed PC: the "dot ninety" what-if) and `laptop` (a dashed laptop: Part 1 reserved b4's
  limited-broadcast laptop; v2, motion S17). Each node takes `o`, `hi`, `q` (a "?" badge), `x` (neutral ✕), `fault`
  (red ✕). Address tags (mono 19) under the name: ".1", ".11", ".12", ".10", ".70", "198.51.100.10" under WebHost.
- **The "internet" label is END-anchored LEFT of the cloud** (v2, motion M9: start-anchored right of it, it lay on the
  cloud–WebHost link): desktop (250, 82), phone (228, 102). Nothing else uses either spot.
- `shift: [dx, dy]` (v2, motion M34): translates the whole map, animatable (Part 1 open b0 draws it centred, desktop
  [220, 0] / phone [0, 90], and eases it to [0, 0] on «ticket»).
- `full` desktop (map on the left, a card on the right): cloud (290, 76); WebHost (450, 76) name (450, 120), address
  (450, 144) mono 19 "198.51.100.10" (≈ 148 wide → x 376–524); R1 (290, 170) label start (322, 176) "R1 · .1"; SW1 (290,
  268) label start (322, 274) "SW1"; devices row y 392: FrontDesk (90), ExamRoom (210), Records (330), newPC (460); names
  y 444 (19 / 700), addresses y 468 (mono 19). Ghost (540, 392), ".90" at (540, 468). Card side x 560–920 stays free
  except the ghost's label (≤ 548).
- `full` phone (map in the top band under the top lane, a card under it): cloud (270, 96); WebHost (440, 96), name (440,
  138), address (440, 160) mono 19 (x 366–514); R1 (270, 172) label start (300, 178) "R1 · .1"; SW1 (270, 246) label
  start (300, 252); devices y 326: FrontDesk (72), ExamRoom (202), Records (332), newPC (462); names y 370, addresses
  y 394. Ghost (410, 262) right of SW1, ".90" start-anchored (440, 268), above the SW1–newPC link (which passes x 410 at
  y ≈ 304). Card region y 430–640. The top lane (y 24–58) is kept for the ticket dock chip.
- `mini` (a smaller layout, same label sizes, no address tags except the ones a scene names): desktop x 40–420,
  y 70–290: R1 (230, 96) label start (262, 102), SW1 (230, 170), devices y 236 at x 90, 190, 290, 380, names centred
  at y 272 ("FrontDesk" ≈ 96 wide → x 42–138; "ExamRoom" 147–233; "Records" 253–327; "new PC" 348–412), named
  addresses at y 294 (mono 19); phone y 60–290: R1 (270, 84) label start (300, 90), SW1 (270, 150), devices y 212 at
  x 72, 202, 332, 462, names y 248, named addresses y 272. The new PC is drawn only when a scene sets it (Part 1 `and`
  and `reserved` hide it; Part 1 solve's phone layout shows it). Laptop slot: desktop (372, 160) with its badge above at
  (372, 128); phone (420, 150), right of SW1. **Ghost slot in `mini` (v3, phone N2 = motion S3; both gave the same
  point):** the ghost uses the laptop slot (desktop (372, 160), its ".90" start-anchored at (402, 166); phone (420, 150),
  ".90" start-anchored at (450, 156)); a scene never shows the ghost and the laptop at once. A ping that leaves the map "to the internet" exits the mini map's top edge
  with a ✓ tag "internet".
- `pings`: [{ path: [nodeIds], p, ok: true | false | null, tag, stopAt }] — a Pkt chip runs the path; at the end a ✓, a
  red ✕ (ok false, a real failed ping) or nothing; `stopAt` (0…1) stops it partway (the new PC's pings stop 30 units
  out); `tag` is a small caption at the path's middle.
- `hull`: a dashed outline around SW1's devices ("same network").
- **`center` layout (v1.1, Part 2 apipa)**, with a **`tablet`** node (LobbyTablet on SW1 Fa0/6, np-1-2 Glyph `tablet`,
  name "LobbyTablet" under it): desktop R1 (480, 110), SW1 (480, 250), Records (300, 380), FrontDesk (480, 380), tablet
  (660, 380), names y 424 (19 / 700), the ghost slot (640, 250); phone R1 (270, 110), SW1 (270, 240), Records (110,
  380), FrontDesk (270, 380), tablet (430, 380), names y 422, the ghost slot (430, 250). cloud, WebHost, ExamRoom and
  newPC are off in this layout unless a scene sets them. The scene draws the tablet's address box under it (desktop
  x 590–730, y 420–480; phone x 360–500, y 420–480), and the tablet's name becomes that box's first line.

**PowRow({ P, n0 = 1, n1 = 12, rows = 'auto', fill = 1, cellO = [], hi = [], arrows, strip = 0, at, o })** — boxes
"2ⁿ⁰ … 2ⁿ¹" with their values under them (exponent 19 / 800 `--text-secondary` over the value, 20 mono; v2, motion S37:
desktop boxes 66 wide with a 4-unit gap, so "4,096" (≈ 60 units) has room). `n0` may be 0 (Part 1 nine b3 draws 2⁰ …
2¹¹). `rows: 'auto'` (or a number to force it): ≤ 12 boxes → desktop one row (y 200–260, from x 60, 70 per box), phone
two rows of six (x 30–510, 80 per box, y 160–220 / 250–310); n1 = 16 → desktop two rows of eight (boxes 96 × 56, gap 4,
x 80–880, y 280 / 350), phone four rows of four (112 × 54, x 32–508, y 290 / 352 / 414 / 476) (Part 3 toolkit). `fill`
0…1 fills the boxes left to right; `cellO[i]` types one box on its cue; `hi: [i]` glows boxes. `arrows: { p, from = n0,
to = n1 }`: "×2" chevrons sweeping between boxes. `strip` 0…1 collapses the row into one line "2¹ … 2ⁿ" at the top of the
work area (Part 3 toolkit b7). `at` overrides the position.

**MaskLadder({ P, layout = 'col', rows = 9, rowO = [], hi = [], bitsO = 1, decO = [], incO = 0, sweep = 0, ones = 1,
outside, y, o })** — the nine mask octets 0 · 128 · 192 · 224 · 240 · 248 · 252 · 254 · 255.
- `layout: 'col'` (Part 1 nine): one per row: the ones count, the octet as BitCells `row8` (ones filled), the decimal.
  Desktop rows y 116 … 452 (pitch 42), ones count x 120 (20 units), bits cells 40 × 30, gap 3 → x 170–511 (v2, motion
  S36: one cell size, stated once), decimal end-anchored x 600 (24 / 800), increments "+128", "+64" … between rows at x
  640 (19 units). Phone rows y 120 … 488 (pitch 46), ones count x 40, bits x 80–400 (cells 36 × 34, gap 4 → 316),
  decimal end-anchored x 500 (22 / 800); increments are dropped on phones (the decimal column pulses instead). `sweep`: a
  highlight running down the decimal column (nine rows in ≈ 4.5 s).
- `layout: 'row'` (Part 3 toolkit b7 and p4; Part 3's MaskNine): nine boxes in a row with the ones count (0–8) above each
  (`ones` 0…1 for that count row); desktop boxes 80 × 48, 10 apart, x 75–885, values 21 mono, at `y` (default 330);
  phone two rows (5 + 4), boxes 84 × 44, 12 apart, rows at y and y + 70. `rowO[i]` types box i on its cue, `hi: [i]`
  glows boxes, `outside: { text, p }` = a tenth box beside the row (the end of row 2 on phones) with a neutral ✕ (250,
  236).

**PowLadder({ P, x, y, mode = 'hosts', need, needO = 1, headerO = 1, rows = [], pitch = 40, maxRows, w, o })** — the
"smallest power that fits" search (Part 2 two-questions, Part 3 p1 and p7). Header "h · 2ʰ − 2" (`hosts`) or "b · 2ᵇ"
(`subnets`), 19 / 800 `--text-secondary`, at `y`; `need`: a "need ≥ N" chip right of the header. `rows: [{ n, val, ok:
true | false | null, tag, o, p }]`: n at x (22 / 800), the value at x + 90 (22 mono), ✓ or neutral ✕ at x + 260 (or at
the right edge when `w` is set), a short `tag` after it ("too few", "one short"); each row slides in from the left
(0.35 s) by `p`. `maxRows`: on phones only the latest N rows show (Part 3: 2). Part 2 passes `pitch: 36` (phone 34) and
`w: 220` / `230` inside its question cards. Part 1's HostLadder (a prefix table) is a different job and stays RowTable.

**BitStrip({ P, layout, x0, x1, y, digits = false, fill = 0, dividers = [], shade = [], outline = [], brackets = 'auto',
o })** — all 32 bits of an address or mask as small boxes in four groups of 8, with no digits (Part 2 two-questions b4;
Part 3 p8, which drafted it as PrefixRuler). Desktop one row: boxes 22 × 30, gap 2, group gap 10 → x 81–879. Phone
`layout: 'row'` (Part 2): boxes 13 × 14, gap 1, group gap 8 → x 34–506; `layout: 'two'` (Part 3): two rows of 16, boxes
24 × 32, x 44–496, rows at y and y + 68. `fill` (0–32) fills the first N boxes (network). `dividers: [{ k, p, label, o
}]`: amber dividers after box k that can slide (Part 2: 26 → 27 and back) with an optional marker label above (Part 3:
"default /16", "in use /24", 19 / 800). `shade: [{ from, to, o, tag }]` 30% `--text-primary` shade with a tag under it
("b = 8"); `outline: [{ from, to, tag }]` outlined boxes ("h = 8"). `brackets: 'auto'` = "network" / "host" under the
boxes following the first divider (19 units), `'none'` off. Phones never show bit digits here.

**AddrGrid({ P, n = 64, cols = 8, kind, at, cell, gap, reserved = 0, usableO = 0, filled, hatch = 0, spare = 0, glyph,
grow, outside, label, caption = [], hi = [], o })** (v2: one grid for three jobs, motion S9, shared requests P2 R2 and P3
R5) — n addresses or slots on a grid, filled row by row. `kind` need not be written: it is `'slot'` when `glyph` is set,
`'cell'` when `filled`, `hatch` or `spare` is set, else `'dot'` (Parts 2 and 3 pass only the props their requests
name).
- `kind: 'dot'` (Part 1 hosts): dots, desktop 8 × 8 at x 620–860, y 210–450; phone 8 × 8 at x 150–390, y 380–590, pitch
  30 (v2, motion M17). `reserved` outlines the first and last dot; the scene places their tags ("reserved" in hosts b2,
  never "network?" / "broadcast?" before reserved b0 names them); `usableO` fills the other n − 2.
- `kind: 'cell'` (Part 2 cidr, was WasteGrid): squares of `cell` (desktop 26, phone 22, gap 1). `filled` (count,
  animatable 0…n) fills row by row; `hatch` 0…1 draws the cells after `filled` in amber diagonal hatching (waste);
  `spare` 0…1 draws them as dashed empty slots instead; `caption: [[text, o], …]` lines 26 apart under the grid (19
  units). Part 2 geometry: desktop 10 × 10 at x 560–830, y 150–420, captions y 446 / 472 (start x 560); phone x 160–390,
  y 330–560, captions y 590 / 616 (centred x 275).
- `kind: 'slot'` (Part 3 p1, was SlotBox): cells hold a `glyph` (np-1-6 `Dev` `pc` at 0.35 scale, no text); `filled` as
  above; `label` (19 / 700 above the grid's left end); `grow: { n, cols, cell, gap, p }` re-lays the cells out (0.6 s);
  `outside: { glyph: 'router', tone: 'amber', at: [x, y], bump, slideIn, ok }` = one device outside the grid that bumps
  its edge (0.3 s shake) and slides into the next free slot. Part 3 geometry: desktop 10 × 3 (cell 46, gap 4) at x
  100–596, y 300–446, label (100, 286), grow to 62 as 16 × 4 minus 2 (cell 30, gap 4) at x 100–640, y 300–432, the
  router at (700, 372); phone 6 × 5 (cell 44, gap 6) at x 60–354, y 300–544, label (60, 288), grow to 8 × 8 minus 2
  (cell 34, gap 4) at x 60–360, y 300–600, the router at (440, 420).
Each kind is linted alone; Part 1's dot mode must render exactly as specified whatever the other kinds add.

**LookAlikes({ P, layout = 'cards', heading, headingO = 1, pairs = [], page, x, y, pitch, o })** (v2, shared by Part 2
final b2 and Part 3 quickref b4–b5; motion S9, shared requests P2 R3 and P3 R6). ONE component, exported as
`LookAlikes`; Part 2's draft called its use PairList and Part 3's v2 file calls the shared component PairList: both mean
this component (Part 2 asked for the name LookAlikes, which is Part 3's own v1 name, so it wins).
- `pairs: [{ a, b, sub, glyph, pa = 1, pb = 1, ps = 1, hi = 0 }]`: two terms (a, b) typing by `pa` / `pb`, an optional
  `sub` line typing by `ps`, an optional 26-unit np-1-2 Glyph, `hi` a glow.
- `layout: 'lines'` (Part 2): no boxes; per pair line 1 = glyph + term a (20 / 800), line 2 = "↔ " + term b indented 34.
  Desktop heading start-anchored (640, 110) 20 / 900, pairs from y 150 at a 62 pitch, glyph centred x 652, text x 676;
  phone one line per pair "a ↔ b" (19 / 800, ≤ 24 characters), glyph at x 40, text x 64, heading (34, 432), rows y 470 /
  510 / 550 / 590.
- `layout: 'cards'` (Part 3): cards with a title line (a ↔ b, 20 / 800; phone 19 / 800) and the sub line (19 / 700);
  desktop 2 columns × 4 rows, cards 420 × 60 at x 60 / 500, y 110–410 (pitch 76); phone one column, cards 492 × 96 at
  x 24, y 100 / 228 / 356 / 484 (≤ 4 at once; `page: [from, to]` shows a subset: cards 1–4, then 5–7), sub ≤ 40
  characters on one line.

**StepList({ P, x, y, title, titleO = 1, steps = [], pitch, box, numStyle = 'badge', s, o })** (v2, shared by Part 2
vlsm-why b2's method card and Part 3 quickref b3; shared requests P2 R4 and P3 R7) — a numbered list typed step by step.
- `steps: [{ n, text, ph, pn = 1, p = 1 }]`: `pn` = the number's opacity, `p` = the text typing 0…1 (Part 2's draft
  called it `pt`), `ph` = a phone text (two lines allowed, ≤ 34 characters a line; the second line indents under the
  text). Text 20 / 700 desktop, 19 / 700 phone.
- `numStyle: 'badge'` (Part 3: a 22-unit number badge left of the text) or `'dot'` (Part 2: "3 ·" before the text).
- `box: { x0, x1, y0, y1 }` draws an outlined card around the list; `pitch` the line spacing (or explicit `lines: [y…]`).
- Part 2 geometry: card desktop x 60–900, y 370–510, lines y 396 / 426 / 456 / 486; phone x 24–516, y 420–620, lines
  y 450 / 490 / 530 / 570. Part 3 geometry: desktop title (80, 120) 20 / 800, steps from y 170 at a 52 pitch (x 80, text
  at x 120, ≤ 60 characters); phone title (24, 110), steps from y 160 at a 92 pitch, two lines each.

**HostLadder** is np-1-5 `RowTable` (v2, motion S18: the columns hosts b3 really draws): desktop five columns prefix ·
mask · addresses · h · usable (x 60–900, header y 120, rows pitch 40); phone four columns prefix · addresses · h · usable
(the mask column is dropped: the 15-character masks don't fit beside three other columns at 19 units): prefix x 40,
addresses end-anchored x 250, h centred x 330, usable end-anchored x 500, header y 130, rows pitch 44.

**Reused unchanged:** np-1-6 `Dev`, `Link`, `Lt`, `Hull`, `SiteBox`, `StoryGlyph` (existing kinds this chapter uses:
`street`, `house`, `stopwatch`, `magnifier`, `loop` (R1's Loopback0), `car`, `prompt`, `building`), np-1-2 `Pkt`,
`Glyph` (existing kinds this chapter uses: `tablet`, `tiers`, `nat`, `deskphone`, `tower`), np-1-5 `DockChip`, `RowTable`,
KIT `TicketCard` (with its CLOSED stamp), `DanaBubble`, `Qmark`, `XBadge` (neutral tone), `Check`, `Burst`, `Pill`,
`Arrow`, `MiniStack`, `StackRow`, np-1-4 `LabStrip`, teach.js `part-map` / `class-plan` / `title-icons`.
**New StoryGlyph kinds** (np-1-6.js `StoryGlyph`, story-only art): `pencil` and `paper` (a scratch-paper corner with a
handwritten line of text passed as a prop) only. v1's `phone`, `exchange` and `loopback` are the existing Glyph
`deskphone`, Glyph `tower` and StoryGlyph `loop` (v2, motion S8). Adding kinds doesn't change existing frames.

---

### 1 · open — The PC that can't reach the front desk (`ticket-open`, new; LanMap, AddressCard, TicketCard, DanaBubble)
Set from frame 1: LanMap `full`, healthy (every link solid), address tags on, the new PC hidden (o 0) and no card, drawn
CENTRED (v2, motion M34: LanMap `shift` — desktop the whole map translated +220 so it spans ≈ x 260–760; phone translated
+90 down so it centres in y 96–484), so the first picture of the video has no empty half. On «ticket» (b0) the map
slides to its `full` position (0.6 s, `shift` → 0) as the TicketCard slides into the freed side: one mover.

b0 SAY: "Last class, I promised to explain all those slash thirties in your labs. To do that, we have to start at the very beginning: what an IPv4 address really is. And Dana has sent us a ticket that's going to need every bit of it."
- SHOW: «promised» a chip "/30 · /30 · /30" (the 1.6 hand-off) slides into the top lane (desktop start-anchored
  (40, 46), left of the centred map so it can't touch WebHost at (670, 76) (v3, motion C1); phone centred (270, 42)),
  empty; «thirties» its text types "/30 · /30 · /30"; «start» the chip fades;
  «beginning» the map's address tags pulse left to right (.1,
  .11, .12, .10); «IPv4» the four tags glow together; «ticket» the TicketCard (title "Ticket · new PC", lines "Can’t
  load any web page" / "Can’t reach FrontDesk") slides in (desktop x 560–920, y 100; phone x 40–500, y 450) with a
  `pop` while the map slides to its `full` position (the card's side is free only now); «bit» the card settles.

b1 SAY: "Someone set up a new PC by hand last night, plugged into the same switch as everyone else. This morning, it can't load a single web page, and it can't reach FrontDesk either."
- SHOW: «new» the new PC draws (desktop (460, 392); phone (462, 326)) with its link to SW1; «hand» its ".70" tag
  types; «switch» SW1 and the new PC's link glow; «web» a Pkt chip "web" leaves the new PC toward SW1 and stops 30 units
  out with a red ✕ (`buzz`): it never gets past the PC; «FrontDesk» a second chip "ping" toward FrontDesk does the same,
  red ✕ (`buzz`). Both ✕ stay until b2's first cue.

b2 SAY: "Here are its settings, straight from the screen. Address: one ninety-two dot one sixty-eight dot ten dot seventy. Subnet mask: two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two. Default gateway: dot one, which is R1."
- SHOW: «settings» the two ✕ fade and the TicketCard shrinks into the dock chip "Ticket · new PC" (DockChip, top lane:
  desktop start-anchored (560, 30); phone centred, y 24–58); «Address» the AddressCard draws in the card's place (title
  "new PC · IP configuration", three rows with labels "IPv4 Address", "Subnet Mask", "Default Gateway") and row 1's
  value types "192.168.10.70" (`pop`); «mask» row 2 types as it is read, octet by octet; «ninety-two#2→m192» its ".192"
  lands with a pulse; «gateway» row 3
  "192.168.10.1"; «R1» desktop: an arrow from row 3's left edge (560, 264) to R1's right side (318, 176); phone: row 3
  gains " → R1" and R1 pulses.

b3 SAY: "Every one of those looks normal. Dana's question is a good one: it's on the same switch as FrontDesk, so why can't it reach it? One of those three numbers is wrong."
- SHOW: «normal» the three rows pulse in turn (no ticks: nothing has been checked); «question» a DanaBubble "Same switch
  as FrontDesk." / "Why can’t it reach it?" (desktop x 560–920, y 316–392, under the card; phone: the cloud and WebHost
  fade to 0 for this beat and the bubble sits at y 70–140, x 40–500); «switch→sw3» SW1's links to the new PC and FrontDesk
  glow; «three» the three rows get small numbers 1–3 at their left; «wrong» a Qmark "?" lands on the card's top-right corner (desktop (900, 104); phone (496, 440)).

b4 SAY: "By the end of this class, you'll find which one with nothing but a pencil. You just need to read an address the way the PC does: as bits."
- SHOW: «find» each row's number turns into a small "?"; «pencil» a `pencil` StoryGlyph draws beside the card (desktop (540, 470); phone (380, 460), right of the card title,
  which ends ≈ x 320, clear of b3's Qmark at (496, 440)) and the bubble fades (phone: the cloud and WebHost return); «way» the new PC pulses; «bits» the ".70" of row 1
  turns into its bits for 2 s: desktop a strip under the card, "70 =" (19 units, x 576) and eight cells (BitCells
  `row8`, cells 36 × 32, x 640–920, y 308) typing 01000110; phone: row 1's value swaps to "…01000110" (mono 20, x 300)
  and back.
- Motion: one mover per beat (the chip, the PC + pings, the card rows, the bubble, the strip). Longest stretch without
  a new event: b0's "To do that, we have to start at the very" (9 words, the tags pulse sweep covers it).
- Phone: map in the top band (cloud y 96 … addresses y 394), card y 430–620, dock chip in the top lane; the bubble uses
  the band the cloud vacates. All labels ≥ 19; the card values are mono 20.

### 2 · title — Reading an IPv4 Address (`title-icons`)
visual: `{ kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 1.7 · Part 1', title: 'Reading an IPv4
Address', sub: 'Bits, masks, prefixes, and the network, broadcast, and usable addresses.', icons: ['pc', 'switch',
'router', 'server', 'cloud'], pill: { text: 'Part 1 of 3', cue: 'p1' } }`. The title reuses no lab name ("What Kind of
Address Is That?", "Carve the Block", "One Route for Four"). Desktop: 23 characters → two balanced lines at 64
("Reading an" / "IPv4 Address"). Phone: "Reading an" / "IPv4 Address" at 50; sub ≤ 3 lines of ≤ 32.

b0 SAY: "This is chapter one point seven: IPv4 addressing and subnetting. Part one: reading an IPv4 address."
- SHOW: icons, kicker and title draw from frame 1; «subnetting→almost» the sub fades in; «one#2→p1» the pill "Part 1
  of 3".
- Motion: the icons and title draw from frame 1, the sub on "subnetting", the pill on "one" (8 words ≈ 2.7 s at most).
- Phone: two-line title at 50; the pill under the sub.

### 3 · map — The chapter map (`part-map`, three parts)
visual: `CHAPTER_1_7_MAP` (Shared sections), current 0, previewCue 'preview', minutesCue 'mins', itemCues ['i1' …
'i4'], peekCues { peek2: 1, peek3: 2 }, peekEndCue 'settle', brightenCues { mh: 0, cb: 1, conversion: 0 }, `wrapItems: true`
(Component change 4), tags [{ text: 'most math on the exam', cue: 't1', out: 'i1', at: [920, 512], anchor: 'end', pAt:
[270, 420] }, { text: '+ useful on the job', cue: 't2', out: 'i1', at: [640, 512], anchor: 'end', pAt: [270, 456] }],
aside { text: 'every step, bit by bit', cue: 'aside', out: 'bye', at: [920, 512], pAt: [270, 450] } (v2, motion S1:
part-map `tags` have fixed text, so the growing tag became two tags; both leave on b1's first cue, before the aside
takes (920, 512)). Desktop: three cards side by
side (277 wide each); phone: Part 1's card open on top (y 104–484), Parts 2 and 3 as one-line cards under it (y 500–562,
574–636).

b0 SAY: "Here's the map. Addressing is the most math-heavy topic on the whole exam, and one of the most useful on the job, so this chapter is three classes. Today, we learn to read a single address. Next time, we carve blocks of addresses up and combine them. And the third class is a workout: every pattern the exam asks, worked one at a time."
- SHOW: «map→here» the three cards + "You are here" on Part 1; «math-heavy→mh» Part 1's card glows once (brightenCues); «exam→t1» the tag "most math on the exam" (desktop end-anchored (920, 512);
  phone centred (270, 420), inside Part 1's open card under its four items, which end at y ≈ 356); «job→t2» the tag "+
  useful on the job" (desktop end-anchored (640, 512), left of the first; phone (270, 456), under it; both leave on b1's
  first cue); «classes→mins» "about N min" fades in on each card; «single→preview» Part 1's four items fade in at 35%,
  0.5 s apart; «carve→peek2» Part 2's card rings (desktop: its items brighten 35% → 70% one by one; phone: its one-line
  card glows); «combine→cb» Part 2's card brightens once more (brightenCues); «workout→peek3» Part 3's card rings the
  same way; «time#2→settle» the rings settle ("one at a time"). (v2, motion S2: v1's pk2b ("its Summarization item
  brightens") needed an option part-map doesn't have; the whole card brightening is the existing `brightenCues`.)

b1 SAY: "Today has four steps. An address is thirty-two bits in two parts. The binary you need, which you can do in your head. Masks and prefixes, which say where the parts split. And the network, broadcast and usable addresses of any block."
- SHOW: items to full on their words: «parts→i1», «head→i2», «prefixes→i3», «usable→i4» (desktop: item 4 wraps to two
  lines, Component change 4).

b2 SAY: "We'll go slowly. I'll show every conversion bit by bit, every time, so nobody gets left behind."
- SHOW: «slowly→aside» the aside tag "every step, bit by bit" (desktop end-anchored (920, 512), under the cards; phone
  (270, 450), inside Part 1's card); «conversion» Part 1's card glows once (brightenCues { conversion: 0 }); «behind→bye» the aside settles (it stays to the scene's
  end; `out` only if the next scene would inherit it).
- Motion: cards + "You are here", the aside, the previews, the two rings, then each item on its word. Longest quiet ≤ 11
  words (≈ 3.8 s at 175 wpm).
- Phone: Part 1's card open (y 104–484, items to y ≈ 356), the asides at (270, 450) inside it, Parts 2 and 3 as one-line
  cards (y 500–562, 574–636); Part 3 only glows when it is named (the phone swap shows only the next part).

### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'v2']; `laterSummary: { label: 'Then: video 2 · pages 5–10 + 12 · Labs 20–22 · video 3 · pages
11 + 13 · quiz', ticks: ['v2', 'p2', 'labs', 'v3', 'p3', 'quiz'], glyphs: [[2, 'tablet', 'g1'], [2, 'tiers', 'g2'], [2,
'nat', 'g3']] }` (Component change 2: every row after this part's block folds into this one row, which appears on its
first tick's cue; the three Glyphs sit inline after its "Labs 20–22" part; all three are existing np-1-2 Glyph kinds:
`tablet`, `tiers` (three stacked bars of different widths = carving a block) and `nat` (arrows merging into one = one
route for four networks); v2, motion S8: no new Glyph kinds). Rows (from `classPlan()` with the 1.7 PATHS): "Class: video part 1" (today) · "Read pages 1–4" ·
the later summary. No explicit heights (decided v1.1): desktop 54 + 54 + 66 (the summary on two lines) = 174, phone 64 +
64 + 100 (three lines) = 228, both centred in the band (Shared sections → class-plan intro).

b0 SAY: "Here's how it works. This video is today's class. Your homework afterwards is short: the first four pages of the chapter, which go over everything from today, slowly."
- SHOW: «video→today» today's row highlighted; «four→p» the pages row "Read pages 1–4" lights; «slowly» it pulses.

b1 SAY: "Then the second class, with its pages and all three labs: you'll sort the clinic's addresses by type in Packet Tracer, carve a block for a new building, and cover four networks with one route. Then the workout class, its two pages, and the chapter quiz."
- SHOW: «second→v2» the later-summary row appears and its first part "Then: video 2" lights; «pages→p2» "pages 5–10 +
  12" lights; «labs» "Labs 20–22"; «addresses→g1» a `tablet` glyph pops inline after it; «carve→g2» a `tiers` glyph
  (three stacked bars of different widths); «one→g3» a `nat` glyph (arrows merging into one); «workout→v3» "video
  3"; «two→p3» "pages 11 + 13"; «quiz» "quiz".
- Phone: the summary row's three lines ("Then: video 2 · pages 5–10 + 12" / "Labs 20–22 [3 glyphs] · video 3" / "pages
  11 + 13 · quiz"), 19 units, parts at 45% until they light; the glyphs (26 units, 30 apart) inline on line 2.
- Motion: each part lights on its word, the three glyphs pop on theirs; the class-plan's moving bar is not counted.
  Longest quiet ≤ 11 words (≈ 3.8 s).

### 5 · octets — Thirty-two bits, four octets (`addr-bits`, new; BitCells)
Set from frame 1: FrontDesk's PC icon (desktop (250, 112), name "FrontDesk" under it at (250, 160); phone icon (80,
112), name (80, 160), so the name (≈ 96 wide → x 32–128) keeps the 24-unit margin) and the address "192.168.10.11" (desktop centred (500, 120) mono 40, 13 × 24 = 312 → x 344–656;
phone centred (290, 120) mono 34, 13 × 20.4 = 265 → x 158–423). No cells yet.

b0 SAY: "Let's start with an address you know: FrontDesk's, one ninety-two dot one sixty-eight dot ten dot eleven. You've seen it in almost every lab since Lab one. To you, it's four numbers. To FrontDesk, it's one number, thirty-two bits long."
- SHOW: «FrontDesk's» the icon glows; «eleven» the address pulses; «Lab» a chip "since Lab 1" (desktop (500, 170);
  phone (290, 166)); «four» the four numbers spread apart a little and get small numbered brackets 1–4 under them; «number→onenum»
  the brackets merge into one long bar; «thirty-two» the bar unrolls into 32 empty dashed cells (desktop `row32`,
  y 250–280; phone `stack32`, rows y 210 / 264 / 318 / 372, starting with NO row gaps (pitch 40)).

b1 SAY: "Nobody wants to read thirty-two ones and zeros, so they're chopped into four groups of eight. Each group of eight bits is called an octet, and each octet is written as an ordinary number from zero to two fifty-five, with dots in between. That style is called dotted decimal."
- SHOW: «ones→noise» the empty cells flicker with random ones and zeros (1 s), then clear; «chopped» the "since
  Lab 1" chip fades; desktop: gaps open between bits 8 | 9, 16 | 17 and 24 | 25 (0 → 18
  units); phone: the rows separate (pitch 40 → 54); «eight» octet 1's cells outline; «octet» a tag "octet = 8 bits"
  (desktop centred under octet 1 at (189, 320); phone the top lane (270, 42)); «zero» a tag "0–255" (desktop under the octet tag at (189, 346); phone: the top-lane tag extends to "octet = 8 bits ·
  0–255", 23 characters ≈ 245 units); «dots» the four decimals 192 · 168 · 10 · 11 appear over their octets (desktop at y 232, 24
  units; phone end-anchored at x 132 on each row) with dots between them on desktop; «decimal» a tag "dotted decimal"
  under the big address (desktop (500, 164); phone (290, 162)).

b2 SAY: "Here are FrontDesk's real bits. Don't try to read them yet; in a few minutes you'll be able to. For now, just notice that each octet's eight bits stand for the one number above them."
- SHOW: «real» the 32 digits type left to right in ≤ 1.6 s: 11000000 10101000 00001010 00001011; «yet» the digits dim
  to 60%; «minutes» a forward chip "binary: coming up" (desktop end-anchored (920, 470); phone (270, 626)); «notice»
  octet 1's digits return to full and glow; «above» an arrow runs from octet 1 up to "192" (phone: from row 1 left to
  its decimal), then octets 2–4 link to 168, 10, 11 in turn (0.4 s apart).
- Motion: b0 the address → brackets → bar → cells; b1 the gaps and tags; b2 the typing then the links. Longest quiet
  ≤ 9 words (b1 "Each group of eight bits is called an" carries the octet outline).
- Phone: `stack32` (four rows of 8, cells 40, x 150–470), decimals end-anchored at x 132 (24 units); tags in the top lane
  or under the stack (y 430–640 is free); the big address stays at the top (y 120).

### 6 · two-parts — Network part, host part (`two-parts`, new; LanMap, address panel)
Set from frame 1: LanMap `full` with address tags, the new PC hidden; the address panel empty (desktop x 560–920;
phone y 430–640). Panel rows (mono 28): desktop row 1 y 140 ("192.168.10" box x 580–790, "11" box x 810–900), tags at
y 186 ("network part" centred 685, "host part" centred 855); rows 2 and 3 at y 250 and 330 with their own boxes. Phone
row 1 y 476 ("192.168.10" box x 40–330, "11" box x 360–500), tags y 514, row 2 y 568, row 3 y 626.

b0 SAY: "Every address has two parts, a bit like a street address has a street name and a house number. The network part says which network the device is on, and every device on that network shares it. The host part says which device it is, and it's different for every device."
- SHOW: «two» FrontDesk's address appears in row 1 and splits into its two boxes; «street» a `street` glyph above the
  network box; «house» a `house` glyph above the host box; «network→netp» the tag "network part" (the glyphs fade);
  «device» FrontDesk glows; «shares» a dashed hull draws around R1, SW1 and the three end devices, tagged "network 192.168.10" (desktop
  start-anchored (48, 506); phone start-anchored (36, 420)); «host→hostp» the tag "host part"; «different» the map's
  ".1", ".11", ".12", ".10" tags pulse in turn.

b1 SAY: "For FrontDesk, the network part is one ninety-two dot one sixty-eight dot ten, and the host part is eleven. I'll show you how we know where it splits in a minute. ExamRoom, at dot twelve, has the same network part, so it's a neighbor. WebHost is out on the internet, at one ninety-eight dot fifty-one dot one hundred dot ten. It doesn't share that network part."
- SHOW: «FrontDesk» FrontDesk glows; «ten» row 1's network box pulses as its three octets are read; «eleven» the host box pulses; «ExamRoom» ExamRoom
  glows and row 2 types "192.168.10 | 12"; «neighbor» row 2's network box gets a neutral "=" to row 1's; «WebHost»
  WebHost glows; «internet→inet» the cloud pulses; «ninety-eight» row 3 types "198.51.100 | 10"; «share» row 3's network box gets an amber outline and "≠".

b2 SAY: "That difference decides everything. Every time FrontDesk sends a packet, it asks one question: is this address on my network? If yes, it delivers the packet directly, through the switch. If not, it hands the packet to its default gateway, R1, to route it on."
- SHOW (v2, motion M8: the decision is a box on the card side, never a pill on the map's links): «decides» the panel
  dims to 50% on desktop (it stays) and fades to 0 on phones (the box uses its region); «question» the pill "on my
  network?" (desktop centred (740, 392); phone centred (270, 462)); «yes» a line under it "yes → local: direct"
  (desktop (740, 428); phone (270, 500)) and a Pkt chip runs FrontDesk → SW1 → ExamRoom («switch» it reaches ExamRoom:
  ✓); «not» a second line "no → remote: via R1" (desktop (740, 464); phone (270, 538)); «gateway» a Pkt chip runs
  FrontDesk → SW1 → R1 → cloud → WebHost with a ✓. The map carries only the two Pkt runs.

b3 SAY: "Every device makes that decision for every packet, and it all depends on one thing: where the line between the two parts falls. Get the line wrong, and a device sends local traffic to the router, or tries to reach a far-away server directly. Keep that in mind: it's our first clue about the new PC."
- SHOW: «decision→dec» the "on my network?" pill pulses; «depends» the panel returns to full (phone: the decision box
  fades and the panel comes back in its region; desktop: the box stays under the panel's rows); «line» an amber divider
  (MaskLine style) appears between row 1's two boxes; «wrong» the divider slides left over "10" and back (a what-if);
  «router» a dashed what-if path FrontDesk → SW1 → R1 for ExamRoom's traffic, neutral ✕ at R1; «directly» a dashed
  what-if path from FrontDesk up toward WebHost that ends at the cloud's lower-left edge with a neutral ✕ (desktop
  (266, 98); phone (234, 104)), so it never crosses the "R1 · .1" label; «PC» the dock chip "Ticket · new PC" pulses into the top lane (desktop start-anchored (560, 30); phone
  centred).
- Motion: one mover per beat; the Pkt chips run 1.2 s each. Longest quiet ≤ 10 words (b0 "and every device on that
  network" is filled by the hull draw).
- Phone: map top band, panel y 430–640; the decision box (b2) uses the panel's region while the panel is faded; the
  hull tag at (36, 420) sits between the map's address row (y 394) and the panel (y 430).

### 7 · mask — The mask draws the line (`mask-line`, new; BitCells, MaskLine, PhoneCard)
Set from frame 1: FrontDesk's address "192.168.10.11" (desktop: its `row32` bits shifted right to x 150–908 so a left
label lane x 40–140 holds the row names, bits y 112–142 at full, per-octet decimals at y 100, the label "address"
start-anchored (40, 133); phone: the decimal address centred (270, 96) mono 30, no address bits). The mask rows are
empty. Desktop mask row: `row32` at x 150–908, y 208–238, per-octet decimals at y 196, label "mask" start-anchored
(40, 229). Phone mask: `stack32` at y 200 / 254 / 308 / 362 with decimals at x 132, label
"mask" centred (270, 176).

b0 SAY: "So where does the line fall? The address alone can't tell you. That's the job of the subnet mask. A subnet is one network, or one piece of a bigger one. The mask is a second thirty-two-bit number, written next to the address."
- SHOW: «line→cand» three faint dashed candidate lines between the address's octets (desktop on its bits; phone between its
  decimal octets); «alone» they blink with small "?"; «mask» the label "mask" types; «subnet#2→sub0» a tag "subnet = one
  network" (desktop centred (529, 290), under the mask row; phone the top lane); «piece» it extends ", or a piece of
  one" (phone "subnet = one network, or a piece", 32 characters); it leaves on b1's first cue; «thirty-two-bit→mrow» the
  mask's 32 empty cells draw (desktop row; phone stack).

b1 SAY: "In the mask, a one bit means the address bit in the same position is part of the network, and a zero bit means it's part of the host. The ones always come first, in one unbroken run. The clinic's mask is two fifty-five dot two fifty-five dot two fifty-five dot zero."
- SHOW: «one» mask cell 1 pops "1", filled; «position» the address bit above it rings (phone: the address's first octet
  pulses); «network→n1» the tag "1 = network" (desktop under the row at (180, 272); phone the top lane); «zero» cell 32 pops
  "0", open; «host→h1» the tag "0 = host" (desktop (780, 272); phone top lane, appended "· 0 = host") (v2, motion S11: each
  tag lands on the word it names, not ~6 words early);
  «first» the ones sweep in from the left through cell 24 and the zeros fill 25–32 (≤ 1.2 s); «unbroken» the run of
  ones glows end to end; «clinic's» the mask decimals 255 · 255 · 255 type as
  they are read; «zero#2→d0» the last decimal "0" lands with a pulse.

b2 SAY: "Each two fifty-five is eight ones in a row; I'll show you why in a few minutes. So the first three octets are network, and the last octet is host. The mask draws the line."
- SHOW: «eight» octet 1's eight ones ring and link to its "255"; «few» a forward chip "why: binary, in a few
  minutes" (desktop end-anchored (920, 470); phone (270, 626)); «three» a "network" bracket over octets 1–3 of the
  address (desktop at y 104, above the address bits — the per-octet decimals slide up to y 92 to make room; phone: a
  curly bracket right of mask rows 1–3, x 478–490, with the pill "network" above the stack at (270, 176) replacing the
  "mask" label); «last» a "host" bracket over octet 4 (phone: the pill "host" under the stack at (270, 430)); «line→ml» the
  amber MaskLine drops between bits 24 and 25 through both rows (phone: a horizontal amber line across the gap between
  rows 3 and 4) with the pill "the line".

b3 SAY: "Writing two fifty-five three times gets old, so there's a shorter way: just count the ones. Twenty-four ones is written slash twenty-four, and that's called the prefix length. You'll also hear it called CIDR notation; more on CIDR next class. One ninety-two dot one sixty-eight dot ten dot eleven slash twenty-four says the address and the line in one go."
- SHOW: «old» the three "255" decimals pulse one after another; «count» a counter pill runs 1 … 24 along the ones (desktop centred under the mask row at (529, 290), where b1's
  "1 = network" / "0 = host" tags were (they fade on b2's first cue); phone top lane) in ≈ 1.5 s (`tick`); «twenty-four» it settles on "24 ones"; «slash» it becomes "/24"; «prefix» a tag "prefix
  length" beside it; «ninety-two» the address re-types octet by octet as it
  is read; «slash#2→s24» it gains "/24" at its end (desktop: a pill "/24" under the "address" label, start-anchored (40, 160); phone the big address becomes "192.168.10.11/24", mono 28,
  16 × 16.8 = 269 → x 136–404); «go» the MaskLine pulses through both rows.

b4 SAY: "Here's a way to picture it. A phone number has an area code and then the line number. Two phones with the same area code make a local call; a different area code is long distance. The network part is the area code, the host part is the line number, and long distance means going through the default gateway."
- SHOW: «picture» the bit rows, their decimals and labels fade out, and so does b2's forward chip "why: binary…"
  (v3, motion S1: b5's tag takes its (920, 470) / (270, 626) slot) (phone: the decimal address and the mask stack fade
  out) and the PhoneCard draws in the whole frame: the number
  "(555) 867-5309" (desktop (480, 110) mono 34; phone (270, 100) mono 30); «area» a box around "(555)" with the tag
  "area code" (phone: boxes and tags at y 136); «line→ln» a box around "867-5309", tag "line"; «local» two `deskphone`
  Glyphs labelled "(555)" joined by a direct line, tag "local call" (desktop at (200, 230) and (360, 230), tag (280,
  270); phone (70, 300) and (190, 300), tag (130, 342)); «long» a third phone "(556)" reached through a `tower` Glyph
  (the exchange), tag "long distance" (desktop tower (600, 230), phone (760, 230), tag (680, 270); phone tower (330,
  300), phone (470, 300), tag (400, 342)); «network» the address returns split as "192.168.10 | 11" (desktop (480, 360);
  phone (270, 196), between the number and the phone row, with short ↓ arrows only) and an arrow runs from "(555)" down
  to "192.168.10"; «host» an arrow from "867-5309" to "11"; «long#2→ld» the long-distance phone glows; «gateway» the
  tower cross-fades into a router icon with the tag "default gateway". (v2, phone SHOULD: on phones the number, its
  boxes, the split address and the phone row are stacked top to bottom (y 100 / 136 / 196 / 300) so no arrow crosses a
  phone glyph; motion S8: `deskphone` and `tower` are existing Glyph kinds.)

b5 SAY: "And here's where the picture breaks. In a number like this, the area code is always three digits. An IP network part can be any length, because the mask can move the line. That's the whole trick behind subnetting. And that's our main suspect for the new PC: its mask may have moved the line. By the end of class, you'll know for sure."
- SHOW: «breaks» an amber "≠" between the phone number and the address; «three→d3» the "(555)" box gains "always 3
  digits"; «length» the phone picture fades and the two bit rows return to full (phone: the mask stack returns);
  «move» the MaskLine slides right from bit 24 to bit 26 and mask cells 25–26 flip 0 → 1 (amber flip), octet 4's
  decimal changes 0 → 192 (phone: the line moves into row 4, after its second cell); «subnetting» a tag "subnetting =
  moving the line" (desktop end-anchored (920, 470); phone (270, 626)); «trouble» the dock chip "Ticket · new PC" pulses
  in the top lane and becomes "Ticket · mask .192" (plain text colour: DockChip has no amber, CC8, motion S3); «moved»
  the line pulses at its new place (phone: the "host" pill under the stack becomes the spec's two mini brackets "net"
  (cells 25–26) / "host" (cells 27–32) under row 4).
- Motion: one mover per beat (the empty mask, the ones sweep, the brackets + line, the counter, the phone picture, the
  line slide). Longest quiet ≤ 10 words.
- Phone: no address bits on phones (the decimal address at the top carries it); the mask is `stack32`; brackets become
  the "network" pill above the stack and the "host" pill below it; the line between rows 3 and 4 is horizontal for /24,
  a vertical segment inside row 4 for /26. The phone picture uses the full width; labels ≥ 19.

### 8 · place — Binary place values (`bit-place`, new; BitCells big8)
Set from frame 1: one octet's eight empty dashed cells, `big8` (desktop x 196–764, cells y 230–294; phone x 41–499,
cells y 260–312), no place values. Lanes: desktop top band y 80–190 (the decimal example, the scratch paper), sum line
y 340, right lane x 780–920; phone top band y 70–220, sum y 360 (two lines if longer than 26 characters), lower band
y 400–640.

b0 SAY: "Now the part most people dread: binary. Here's the good news. You only ever need one octet at a time, eight bits, and there's one simple method that never changes."
- SHOW: «dread» the eight cells pulse once (a shiver); «octet» a bracket over them "1 octet"; «eight» the cells light
  left to right; «method» an empty row of eight place-value slots draws above the cells.

b1 SAY: "In ordinary decimal numbers, each digit is worth ten times the one to its right: ones, tens, hundreds. In binary, each bit is worth two times the one to its right. So start at the right with one, and keep doubling: two, four, eight, sixteen, thirty-two, sixty-four, one twenty-eight."
- SHOW: «decimal» a decimal example "365" with "hundreds · tens · ones" under its digits (desktop centred (480, 120) /
  (480, 156); phone (270, 110) / (270, 146)); «ten» "×10" arrows between its digits; «hundreds» the labels under its digits type; «binary→bin» the example
  fades; «two» "×2" arrows appear between the place-value slots; «start» the rightmost slot types "1"; values type right to left on their
  words: «two#2→v2», «four», «eight→v8», «sixteen», «thirty-two», «sixty-four», «twenty-eight→v128».

b2 SAY: "Those eight place values, one twenty-eight down to one, are the numbers you'll use on every page of this chapter. Write them across the top of your scratch paper before you start any question."
- SHOW: «eight→pv» the place values pulse left to right; «down→dn» the "1" at the right end rings; «every» a tag "★ memorize these eight" (the ★ meaning stated in
  its own words; desktop (480, 140); phone (270, 180)); «Write» a `pencil` glyph traces along the place-value row; «scratch» a `paper`
  glyph slides in with the handwritten row "128 64 32 16 8 4 2 1" (desktop x 600–920, y 90–150, and the tag moves left
  to (300, 140); phone x 60–480, y 90–150, and the tag drops to (270, 214)); «question» the paper settles with a small tilt.

b3 SAY: "Reading binary is just adding. A one bit adds its place value, and a zero adds nothing. Take an octet that starts with two ones, then six zeros. The one twenty-eight bit is on, and the sixty-four bit is on. One twenty-eight plus sixty-four: one ninety-two."
- SHOW: «adding» a "+" appears under the cells (phone: the `paper` glyph fades now, so b4's chip at (270, 110) never
  lands on it; the ★ tag at (270, 214) stays as the reminder); «adds» cell 1 shows "1" and "+128" drops below it (phone
  y 336, clear of the sum line at 360); «nothing» cell 8
  shows "0" and "+0" fades; «Take» the cells type 11000000 (≤ 1 s); «ones» the two 1 cells pulse; «zeros» the six 0 cells pulse; «twenty-eight» the
  128 cell glows; «sixty-four→s64» the
  64 cell glows; «plus» the sum line types "128 + 64"; «ninety-two» it ends "= 192".

b4 SAY: "That's the one ninety-two at the start of every address in the clinic. Here's another: the thirty-two bit, the four bit, and the one bit are on. Thirty-two plus four plus one is thirty-seven."
- SHOW: «start→st4» a chip "192.168.10.x" glows (desktop end-anchored (920, 176), under the paper and right of the
  place values, v3 motion N13: at (480, 120) it touched b2's ★ tag at (300, 140); phone (270, 110)); «another» the cells clear;
  «thirty-two→c32» cell 3 flips to 1; «four→c4» cell 6; «bit#3→b1» cell 8; the other cells flip to 0 with it (00100101);
  «thirty-seven» the sum "32 + 4 + 1 = 37".

b5 SAY: "And with all eight bits on, the sum is two fifty-five, the biggest one octet can hold. That's why you'll never see a three hundred in an address."
- SHOW: «all» every cell flips to 1 in a sweep; «sum» the sum types "128 + 64 + 32 + 16 + 8 + 4 + 2 + 1" (desktop one
  line, 26 units; phone two lines "128 + 64 + 32 + 16" / "+ 8 + 4 + 2 + 1"); «fifty-five» "= 255"; «biggest» a tag
  "an octet's maximum"; «hundred» a ghost "300" with a neutral ✕ (desktop right lane (850, 262); phone (270, 470)).
- Motion: one mover per beat (slots, place values, paper, bits + sum). Longest quiet ≤ 10 words.
- Phone: `big8` (cells 52, place values 20 units, x 41–499); the sum at y 360 in 24 units (≤ 26 characters a line);
  the decimal example and the paper share the top band one at a time.

### 9 · to-binary — From a number to bits (`to-binary`, new; BitCells big8, counter, step log)
Set from frame 1: `big8` with the place values shown, cells empty; a counter box "left: –" (desktop right lane x 790–920,
y 236–288, 24 units; phone centred (270, 380), 24 units); the step log empty (desktop centred under the cells, lines at
y 340 / 366 / 392, 20 units mono; phone y 420 / 448 / 476).

b0 SAY: "Going the other way, from a number to bits, uses subtraction. Start at the left. Ask: does this place value fit into what's left? If it does, write a one and subtract. If it doesn't, write a zero and move on."
- SHOW: «subtraction» the counter box glows; «left» an amber cursor bar appears before the 128 cell; «fit» a pill
  "fits?" over the cursor (desktop y 180, above the place values at 212; phone y 196, above the place values at 246);
  «one» a hint pill "yes → 1, subtract" (desktop end-anchored at x 920, y 320 → x 711–920, under the cells; phone top
  lane); «zero» a hint pill "no → 0" (under the first); «move» the cursor steps one cell right and back (a demo).

b1 SAY: "Let's do one sixty-eight, from FrontDesk's address. Does one twenty-eight fit into one sixty-eight? Yes: write a one, and one sixty-eight minus one twenty-eight leaves forty."
- SHOW: «sixty-eight» the counter reads "left: 168" and a chip "192.168.10.11" with "168" underlined sits in the top
  band; «fit→fit1» the pill reads "128 fits in 168?"; «Yes» cell 1 → 1; «forty» the counter → 40 and log line 1 "168 −
  128 = 40".

b2 SAY: "Sixty-four into forty? No: a zero. Thirty-two into forty? Yes: a one, and eight is left. Sixteen into eight? No. Eight into eight? Yes, and nothing is left. So the last three are zeros."
- SHOW: «Sixty-four» the cursor moves to 64; «No» cell 2 → 0; «Thirty-two» cursor → 32; «Yes→y32» cell 3 → 1;
  «left→l8» counter → 8, log line 2 "40 − 32 = 8"; «Sixteen» cursor → 16, cell 4 → 0; «Eight#3→e8» cursor → 8, cell 5 →
  1; «nothing» counter → 0, log line 3 "8 − 8 = 0"; «zeros» cells 6–8 → 0.

b3 SAY: "So the row has ones under one twenty-eight, thirty-two and eight, and zeros everywhere else. Check it by adding: one twenty-eight plus thirty-two plus eight. One sixty-eight."
- SHOW: «row→done» the finished row 10101000 glows; «zeros→zs3» its five 0 cells pulse; «Check» a "+" under each 1
  cell; «adding» the sum line types "128 + 32 + 8"; «sixty-eight→ok» "= 168 ✓".

b4 SAY: "Your turn. Write two hundred in binary, the same way. Pause me if you'd like a moment; then we'll do it together."
- SHOW: «turn» the cells clear to empty dashed outlines, the log clears, the counter reads "left: 200", a `pencil`
  glyph and the tag "your turn" (desktop (480, 140); phone (270, 180)); «binary» the empty cells pulse; «moment» a
  thinking ring sweeps once around the counter (2 s, inside the beat: the player doesn't hold a beat, so v1's "give it a
  few seconds" promised time that didn't exist; teacher S5).
- Predict G1 (`predict`, choice): q "200 in binary?", options ["11001000", "11000100", "10101000", "11100000"], answer
  0, reveal "128 + 64 + 8 = 200". Pauses are off by default: b5 answers it aloud.

b5 SAY: "One twenty-eight fits: a one, and seventy-two is left. Sixty-four fits: a one, and eight is left. Thirty-two and sixteen don't fit. Eight fits exactly. Then zeros. So two hundred has ones under one twenty-eight, sixty-four and eight. If you subtracted at every step instead of guessing, that's the method doing the work, and it never fails."
- SHOW: «twenty-eight→f128» cursor → 128, cell 1 → 1; «seventy-two» counter → 72, log "200 − 128 = 72";
  «Sixty-four→f64» cell 2 → 1; «eight→l8b» counter → 8, log "72 − 64 = 8"; «sixteen→z16» cells 3–4 → 0; «exactly» cell
  5 → 1, counter → 0, log "8 − 8 = 0"; «zeros→z5» cells 6–8 → 0; «hundred→res» the row 11001000 glows with "= 200"; «ones→o5» its three 1 cells pulse;
  «subtracted» the three log lines pulse in turn; «method» a ✓ Burst on the row (`chime`).
- Motion: the cursor moves on every place value it names; the counter and log change on every subtraction. Longest
  quiet ≤ 9 words.
- Phone: `big8`; counter at (270, 380), log lines at y 420–476 (mono 20, ≤ 15 characters), hints in the top lane.

### 10 · nine — Only nine mask values (`mask-nine`, new; MaskLadder, PowRow)
Set from frame 1: the MaskLadder frame with nine empty rows (desktop y 116–452; phone y 120–488), headers "ones",
"bits", "value" (desktop at y 96; phone at y 100).

b0 SAY: "Now a shortcut that saves most of the binary on the exam. Remember, a mask is always a run of ones, then zeros, never mixed. So one octet of a mask can only be one of nine values."
- SHOW: «shortcut» the frame glows; «exam» a tag "saves binary on the exam" (desktop end-anchored (920, 96);
  phone top lane); «run» row 5's cells fill ones from the left as a demo (11110000), then clear;
  «mixed» a ghost octet "10100000" with a neutral ✕ (desktop right lane (800, 200); phone the free band under the
  ladder at (270, 560), so it never shares the top lane with the exam tag); «nine» the "ones"
  column types 0 … 8 down the rows.

b1 SAY: "Fill the bits in from the left, one at a time, and keep a running total. No bits on is zero. One bit on is one twenty-eight. Add sixty-four: one ninety-two. Add thirty-two: two twenty-four. Then two forty, two forty-eight, two fifty-two, two fifty-four, and all eight ones, two fifty-five."
- SHOW: «Fill» row 1's frame glows; «left» its cells light left to right as a demo; «total» the "value" header glows; rows fill on their
  words (bits and value together): «No» row 0 "00000000 · 0"; «twenty-eight» row 1 "10000000 ·
  128"; «ninety-two» row 2 "11000000 · 192" (desktop increment "+64" between rows); «twenty-four» row 3 "224";
  «forty» row 4 "240"; «forty-eight» row 5 "248"; «fifty-two» row 6 "252"; «fifty-four» row 7 "254"; «fifty-five» row 8
  "11111111 · 255".

b2 SAY: "Learn that column. And if you forget it in the exam room, you can rebuild it from the place values in about thirty seconds."
- SHOW: «column» a highlight sweeps down the value column (3 s) and a tag "★ memorize this column" sits at its top
  (desktop (600, 70) end-anchored; phone top lane); «forget» a `paper` glyph slides in (desktop right lane; phone at (270, 590), under the ladder: nothing sits on dimmed
  content); «rebuild» the increments "+128, +64, +32 …" flash down the rows in order (phone: each row's value pulses in
  turn); «thirty» a `stopwatch` glyph with "≈ 30 s" (phone (420, 590), beside the paper).

b3 SAY: "One more set of numbers you'll lean on: powers of two. You already know most of them: they're the place values. Two to the sixth means six twos multiplied together: sixty-four. Two to the seventh, one twenty-eight. Two to the eighth, two fifty-six. The total number of addresses in a block is always a power of two, so this row keeps coming back."
- SHOW: «powers» the ladder fades to 0 (motion S14: a dimmed ladder behind the row is clutter) and the PowRow draws
  (`n0: 0, n1: 11`, 2⁰ … 2¹¹); «place» boxes 2⁰ … 2⁷ glow together and a bracket over them reads "the place values"
  (desktop y 182; phone over row 1 + the first two boxes of row 2, top lane text); «sixth» the 2⁶ box glows;
  «multiplied» "2 × 2 × 2 × 2 × 2 × 2" types under it (desktop y 300; phone y 360); «sixty-four» "= 64"; «seventh» a
  "×2" chevron runs from 2⁶ to 2⁷, which glows; «eighth» a "×2" chevron to 2⁸, which glows "256"; «counts» the row
  pulses.
- Motion: every value lands on its word; the sweep, the increments and the chevrons move through b2–b3. Longest quiet
  ≤ 10 words.
- Phone: MaskLadder rows pitch 46 (bits cells 36, value end-anchored x 500 at 22 units); no increments column; the
  paper and stopwatch at y 590 under the ladder; PowRow as two rows of six (y 160–220, 250–310) with the multiplication
  line at y 360.

### 11 · prefix — Prefix to mask, and back (`prefix-mask`, new; BitCells)
Set from frame 1: an empty mask (desktop `row32` y 230–260, per-octet decimal slots at y 214; phone `stack32` rows
y 210 / 264 / 318 / 372, decimals at x 132) and a pill "/?" (desktop (480, 110); phone (270, 120)).

b0 SAY: "With that column, you can turn any prefix into a mask. Take slash twenty-six. Every full group of eight ones is a two fifty-five. And twenty-six is eight, plus eight, plus eight, plus two."
- SHOW: «prefix» the pill pulses; «twenty-six» it reads "/26" and the cells fill 26 ones in a sweep (≤ 1.2 s) with a
  counter; «group» octet 1's ones get a bracket "8 ones = 255" (phone: a plain curly brace right of row 1, x 478–490, and the
  text "8 ones = 255" in the top lane); «twenty-six#2→eq» the equation "26 = 8 + 8 + 8 + 2" types term by term (2.5 s),
  each octet flashing as its term types (desktop (480, 320); phone (270, 470), clear of b1's "128" / "64" under cells
  25–26 at ≈ y 432).

b1 SAY: "So three octets of two fifty-five, and a last octet with just two ones: the one twenty-eight bit and the sixty-four bit. That's one ninety-two. Same number as the clinic's first octet, different job: here it's two ones in a mask. The mask is two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two, the very mask on the new PC."
- SHOW: «three» the decimals "255" appear over octets 1–3; «ones→tw» octet 4's two ones glow; «twenty-eight» "128"
  under cell 25; «sixty-four» "64" under cell 26; «ninety-two» octet 4's decimal "192"; «clinic's» a ghost chip
  "192.168.10.x" with its "192" underlined fades in (desktop (800, 110); phone top lane); «job» a tag "mask octet, not
  address" beside octet 4's "192" (desktop (800, 146), under the ghost chip; phone: the top-lane chip becomes "192 here:
  a mask octet"); both leave on the next cue; «mask#2→full» the full "255.255.255.192" starts typing as it is read
  («dot→d1» the first "255." lands, «ninety-two#2→f192» the ".192" lands with a pulse) (desktop (480, 360) mono 28;
  phone (270, 510) mono 26); «PC» the dock chip "Ticket · mask .192" pulses in the top lane. (v2, teacher S3: the same
  192 in two jobs is named.)

b2 SAY: "Try slash twenty. Eight plus eight plus four: two octets of two fifty-five, then four ones, which the column says is two forty, then a zero. Two fifty-five dot two fifty-five dot two forty dot zero. Notice the octet that isn't two fifty-five or zero has moved: it's the third one now. Soon, we'll give that octet a name."
- SHOW: «twenty» b0's equation and b1's full mask clear (0.3 s; v3, motion N2: the stale "26 = …" sat under b2's tag
  and contradicted the "/20" pill), the pill reads "/20" and the cells refill to 20 ones (sweep); «four» octet 3's four ones glow; «column»
  a chip "4 ones = 240" (from the nine-value column; desktop (800, 110); phone top lane); «forty» octet 3's decimal
  "240"; «zero» octet 4's "0"; «dot» the full "255.255.240.0" types in the full-mask slot (desktop (480, 360); phone (270, 510)); «odd» octet 3 gets
  an amber outline and the tag "the odd octet" (desktop in the equation's slot (480, 320); phone the top lane, replacing
  "4 ones = 240"); «third» the tag reads "the odd
  octet: the 3rd".

b3 SAY: "And back the other way, from a mask to a prefix: just count the ones. Two fifty-five dot two fifty-five dot two forty-eight dot zero. Eight ones, then sixteen, and two forty-eight is five more ones: twenty-one. Slash twenty-one."
- SHOW: «back» the pill turns into "mask → /?" and b2's tag and full-mask line clear; «count» a "count the
  ones" tag and the counter pill "0" (desktop (480, 320), the equation's slot; phone the top lane); «forty-eight→m248»
  the text "255.255.248.0" types (desktop (480, 360); phone (270, 510)) and its cells fill;
  «eight→c8» a counter reads 8 as octet 1 rings; «sixteen» the counter reads 16 as octet 2 rings; «forty-eight#2→f48» octet 3 shows 11111000 with "5 ones"; «twenty-one» the counter reads 21; «Slash» the pill
  reads "/21".

b4 SAY: "Here's one the exam loves. What prefix is two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two? Twenty-four, plus the two ones in one ninety-two: slash twenty-six."
- SHOW: «loves» a tag "exam favorite"; «prefix→pq» the pill "/?"; «two→mt» the mask "255.255.255.192" types as it is
  read; «ninety-two→q192» its ".192" lands; «Twenty-four» the
  counter reads 24 as octets 1–3 ring; «ones→tw4» octet 4's two ones ring, "+ 2"; «twenty-six→p26» the pill "/26" ✓.
- Motion: each conversion is a sweep plus a counter; one per beat. Longest quiet ≤ 10 words.
- Phone: `stack32` (a /20 or /21 splits inside row 3, drawn as filled vs open cells in that row); equations and full
  masks under the stack (y 450–500); chips in the top lane.

### 12 · hosts — How many hosts? (`host-count`, new; BitCells, AddrGrid, RowTable)
Set from frame 1: the /26 mask (desktop `row32` y 110–140, decimals y 98; phone `stack32` rows y 120 / 174 / 228 / 282,
decimals at x 132) with its 26 filled cells and 6 open ones; the AddrGrid hidden (desktop x 620–860, y 210–450; phone
x 150–390, y 380–590, pitch 30). Phone left lane x 24–140 (beside the grid) holds the grid's tags (v2, phone M14).

b0 SAY: "The bits the mask doesn't cover belong to the hosts. So the number of host bits is thirty-two minus the prefix. Slash twenty-six leaves six host bits. I'll call that number h, for host bits. You'll see h in every class of this chapter."
- SHOW: «cover» the six open cells glow; «thirty-two» the line "host bits = 32 − prefix" (desktop start-anchored (80,
  210); phone centred (270, 346)); «six» "32 − 26 = 6"; «h» a tag "h = 6" (desktop (80, 250); phone the left lane at (82, 420), beside the grid, so the top lane stays free for
  b2's formula card);
  «every» the "h" tag pulses.

b1 SAY: "Six bits can count from all zeros to all ones: two to the sixth, sixty-four different patterns. So a slash twenty-six holds sixty-four addresses."
- SHOW: «count» the six cells run through their patterns with a counter 0 … 63 (≈ 2 s, `tick`); «sixth» "2⁶"
  (desktop (80, 300); phone (270, 346), replacing the host-bits line); «sixty-four» "= 64"; «addresses» the AddrGrid's
  64 dots draw in rows of eight.

b2 SAY: "But two of them are reserved, so a slash twenty-six gives you sixty-two usable host addresses. The formula is two to the h, minus two. I'll show you which two are reserved in a few minutes; for now, trust the minus two."
- SHOW: «reserved» the first and last dots get strong neutral outlines and the tag "reserved" on each (desktop: under
  the grid's first and last rows; phone: the first dot's tag end-anchored (138, 386), left of it, the last dot's tag
  start-anchored (406, 596), right of it); «sixty-two» the other 62 dots fill, "62 usable" (desktop under the grid;
  phone left lane (82, 500)); «formula» the card "usable = 2ʰ − 2" (desktop (80, 360) start-anchored 28 units; phone top
  lane); «h→fh» its "h" glows and links to the "h = 6" tag (desktop a leader; phone no leader, which would cross the /26
  stack: the card's "h" and the "h = 6" tag glow together in one 1.4 s bump, v3 phone N4);
  «few» a forward chip "which two: coming up" (desktop start-anchored (80, 470), under the formula, clear of the grid's
  tags; phone (270, 624)) (v2, motion M17).

b3 SAY: "These are worth memorizing, because the exam asks for them constantly. Slash twenty-four: two fifty-four. Twenty-five: one twenty-six. Twenty-six: sixty-two. Twenty-seven: thirty. Twenty-eight: fourteen. Twenty-nine: six. And slash thirty: two."
- SHOW: «memorizing» the mask, grid and formula fade, the HostLadder frame draws with its headers (desktop "prefix ·
  mask · addresses · h · usable", phone "prefix · addresses · h · usable") and a tag "★ memorize"; rows type on their
  words: «twenty-four→r24», «twenty-five→r25», «twenty-six#2→r26», «twenty-seven→r27», «twenty-eight→r28»,
  «twenty-nine→r29», «thirty#2→r30» (each row: /24 255.255.255.0 256 8 254 … /30 255.255.255.252 4 2; the addresses
  column is drawn at 60% until b4).

b4 SAY: "Notice the pattern: each step down the table halves the total addresses, two fifty-six, one twenty-eight, sixty-four, and usable is always that total minus two. Halve the total, never the usable number."
(round 1 split) b5 SAY: "This works for any size; just count every host bit, in every octet. Slash twenty-two leaves ten host bits: two in the third octet, and all eight in the fourth. Two to the tenth is one thousand twenty-four; minus two, one thousand twenty-two. The bigger blocks in page three's table don't need memorizing; the formula gets you there."
- SHOW: «halves» the addresses column goes to full and "÷2" chevrons start down it; «total» the "addresses" header
  glows; «fifty-six→c256» the 256 row glows; «sixty-four→c64» the chevrons reach the 64 row; «usable» the usable column glows; «minus→mn4» a "− 2" chip runs
  down between the addresses and usable columns; «never» a ghost chip "254 ÷ 2 = 127 ✕ · /25: 126" (the neutral ✕ on the wrong
  halving, the real /25 value beside it, v3 teacher optional) flashes for 1.5 s (desktop end-anchored (900, 440), the
  slot under the table the /22 row only takes later, v3 motion N4: at (920, 300) it covered the /28 row; phone the top
  lane) (v2: teacher M3, SME M2, beginner
  M4 — v1's "halves the addresses, and you take away two" invited halving 254, and "bigger prefixes" named /8–/23
  backwards; the stopwatch is dropped); «twenty-two» a new row "/22 · 255.255.252.0 · ? · 10 · ?" under the table
  (desktop y 440; phone y 482); «leaves→f4» the formula chip "2ʰ − 2" returns (desktop top lane end-anchored (920, 46),
  motion S18; phone top lane) (v3, teacher optional: v2's sentence "For bigger blocks, use the formula." is cut, so
  the beat says "formula" once); «tenth» its addresses "1,024"; «twenty-two#2→r22» its usable "1,022"; «table#2→t2» a chip "page 3: /8 … /23 → use the formula" (desktop
  start-anchored (60, 490); phone (270, 530)); «formula→f42» the "2ʰ − 2" chip pulses.

b5 PIN exam SAY: "On the exam: usable hosts are two to the h, minus two, where h is thirty-two minus the prefix. Know slash twenty-four through slash thirty by heart."
- Motion: b0 lines, b1 counter, b2 grid fill, b3 rows, b4 chevrons and the /22 row. Longest quiet ≤ 10 words.
- Phone: HostLadder (RowTable) with four columns at 19 units: prefix x 40, addresses end-anchored x 250, h centred
  x 330, usable end-anchored x 500 (v2, motion M17: the v1 headers touched at x 104); header y 130, rows pitch 44 (y 174
  … 438), /22 at y 482; chips in the top lane or at y 530–626 (phone M12).

### 13 · and — How a device uses the mask (`and-ladder`, new; AndLadder, LanMap mini)
Set from frame 1: the AndLadder `bits` frame (row16: two octets per row) with row labels "address", "mask", "AND"
(desktop labels x 60–300, cells x 330–830, rows y 230 / 284 / 338; phone grouped BY OCTET, v2 phone M5, so a column's
three bits sit together: block 1 = octet 3 (".10"): address / mask / AND rows at y 200 / 244 / 288, block 2 = octet 4
(".11"): y 352 / 396 / 440, cells 40 × 40, gap 4, x 150–470; the labels "address" / "mask" / "AND" repeat at x 24 for
each block; a 19-unit tag ".10 · octet 3" / ".11 · octet 4" over each block at y 186 / 338); cells empty.

b0 SAY: "We're about halfway through today's class. You can read bits, and you can turn any prefix into a mask. If the binary felt slow, that's normal; it gets faster every time you do it. Now, let's see how a device actually uses the mask."
- SHOW: «halfway» a progress pill with a bar that fills to half (desktop top lane end-anchored (920, 46); phone top
  lane, where it fades on b1's first cue); «bits» a chip "11000000 = 192" pops (desktop (300, 140); phone (270, 120)); «prefix» a chip "/26 →
  255.255.255.192" pops (desktop (640, 140); phone (270, 160)); «normal» both chips settle; «faster» a small tag "→ faster each time"; «device» they fade and the
  ladder frame glows.

b1 SAY: "To find which network an address is on, a device runs an AND: it compares the address and the mask, one bit position at a time. The rule is simple: the result is one only when both bits are one. Anything with a zero gives zero."
- SHOW: «network→nf» a pill "which network?"; «AND» the row labels light; «position» a column cursor appears at column 1; «rule» the rule chips' frame draws; «both» a rule chip "1 AND 1 = 1"
  (desktop at y 96, start x 120; phone top lane); «zero» chips "1 AND 0 = 0", "0 AND 1 = 0", "0 AND 0 = 0" join it
  (desktop in a row at y 96 across x 120–840; phone the top lane shows "0 with anything → 0" as one chip).

b2 SAY: "Watch what that does to FrontDesk's last two octets. Where the mask has ones, the address bits pass straight through. Where the mask has zeros, the result is zeros. In plain words: keep the network part, and zero out the host part."
- SHOW: «Watch» the row labels pulse; «octets» the rows fill: address 00001010 00001011 (".10" and ".11"), mask 11111111 00000000; «ones» octet 3's
  mask cells glow; «through» the cursor sweeps octet 3 (≤ 0.8 s) writing 00001010 into the result; «zeros#2→zz» the
  cursor sweeps octet 4 writing 00000000; «keep» a tag "keep the network part" over octet 3 (desktop y 200; phone: typed onto the end of block 1's tag line, ".10
  · octet 3 · keep the network part", 37 characters ≈ 394 units from x 24, y 186); «zero→zh» a tag "zero the host part"
  over octet 4 (phone: block 2's tag line becomes ".11 · octet 4 · zero the host part", y 346); both stay through the
  beat (v3, phone N1: v2's (270, 320) / (270, 474) sat inside the AND rows the cursor was writing).

b3 SAY: "So is ExamRoom local to FrontDesk? FrontDesk ANDs its own address with its mask: one ninety-two dot one sixty-eight dot ten dot zero. Then it ANDs ExamRoom's address, dot twelve, with the same mask. Same answer. Same network, so FrontDesk delivers it directly through the switch."
- SHOW (v2, motion M16: one mover per word): «local» the bits ladder, the rule chips and the keep / zero tags fade
  (0.3 s) and LanMap `mini` draws (desktop x 40–420, y 60–290; phone y 60–290; the new PC hidden) with FrontDesk and
  ExamRoom glowing; «FrontDesk#2→fd3» the DecLadder draws (desktop rows y 360 / 406 / 452, label lane x 60–220, boxes
  centred x 330 / 450 / 570 / 690; phone rows y 340 / 386 / 432) with the address "192.168.10.11" and the mask
  "255.255.255.0"; «ANDs» octets 1–3 get "↓ same", octet 4 "→ 0"; «mask→mk3» the mask row glows; «zero→res3» the result "192.168.10.0" types and the
  results list line 1 "FrontDesk → 192.168.10.0" (desktop x 460–920, y 100; phone y 500) appears; «twelve» the address
  row becomes "192.168.10.12" and recomputes; results line 2 "ExamRoom → 192.168.10.0" (desktop y 130; phone y 540);
  «Same» a neutral "=" joins lines 1 and 2; «directly» a Pkt runs FrontDesk → SW1 → ExamRoom ✓ on the mini map.

b4 SAY: "And WebHost? One ninety-eight dot fifty-one dot one hundred dot ten, ANDed with FrontDesk's mask, gives one ninety-eight dot fifty-one dot one hundred dot zero. A different network. So FrontDesk hands it to its default gateway, R1."
- SHOW: «WebHost» the address row becomes "198.51.100.10"; «ANDed» the "↓ same" and "→ 0" arrows run again;
  «gives» the result row starts typing as it is read; «zero→wz» the result "198.51.100.0" and results line 3
  "WebHost → 198.51.100.0" (desktop y 160; phone y 580); «different» an amber "≠" between line 3 and line 1;
  «gateway» a Pkt runs FrontDesk → SW1 → R1 and out of the mini map's top edge, with an arrow tag "to the internet" ✓.

b5 SAY: "You'll rarely write that out bit by bit. A mask octet of two fifty-five keeps the address octet as it is. A zero turns it into zero. Only an octet with one of the in-between values, like one ninety-two or two twenty-four, needs real work. That's the octet you saw moving in the prefixes. We'll call it the interesting octet."
- SHOW: «rarely» the results list dims to 40%; «octet» the mask row's first "255" glows; «keeps» the three "↓ same" arrows pulse; «zero→zk» the "→ 0" pulses;
  «in-between» the mask row becomes "255.255.255.192" with an amber outline on ".192"; «twenty-four» a second chip
  "255.255.255.224" with ".224" outlined (desktop (800, 300); phone top lane); «interesting» the tag "interesting
  octet" on the ".192" box.
- Motion: one mover per beat (chips, rule chips, the cursor sweeps, the ladder + packet, the swap, the outlines).
  Longest quiet ≤ 10 words.
- Phone: the bits ladder is grouped by octet (two blocks of three 8-cell rows); the decimal ladder's boxes are 84 wide
  (x 128–482); the mini map's names at 19 units; the results list lines (mono 19, ≤ 24 characters, "ExamRoom → 192.168.10.0"
  = 23) at y 500 / 540 / 580.

### 14 · and26 — The ticket's mask (`and-ladder`; AndLadder bits ×2, LanMap)
Set from frame 1: the mask "255.255.255.192" (desktop centred (480, 110) mono 28; phone (270, 110) mono 26) and two
empty `row8` ladders (desktop, v2 motion M12: ONE shared label column, "address" / "mask" / "AND" end-anchored at x 140
on rows y 280 / 330 / 380; ladder 1 x 150–498 (cells 40 × 34, gap 4) for FrontDesk, ladder 2 x 538–886 with no row
labels of its own; the ladder titles "FrontDesk .11" / "new PC .70" over each ladder at y 250; the "?" / "≠" between the
result rows at x 518; phone (v3, phone N6): ladder 1 rows y 250 / 298 / 346 (cells end 386) with its title "FrontDesk
.11" start-anchored at (24, 236), ladder 2 rows y 456 / 504 / 552 (ends 592) with "new PC .70" at (24, 440), cells
44 × 40 at x 118–498, labels x 24–98, the "?" / "≠" line at baseline 412). The dock chip "Ticket · mask .192" is in the top lane.

b0 SAY: "Now let's use the mask from the ticket: slash twenty-six, two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two. The first three octets are two fifty-fives, so they pass straight through. The fourth octet is the interesting one."
- SHOW: «ticket» the dock chip pulses; «twenty-six» a "/26 =" prefix types before the mask; «ninety-two» the mask's ".192"
  glows; «three» octets 1–3 ring; «pass» octets 1–3 of the
  mask get "↓ same"; «fourth» octet 4 gets an amber outline and the tag "interesting octet".

b1 SAY: "Here's my question for you. With this mask, are FrontDesk, at dot eleven, and the new PC, at dot seventy, on the same network? Work out the fourth octet of each, and see if they match."
- SHOW: «question» a pill "same network?" (desktop (480, 190); phone (270, 190)); «eleven» ladder 1's label
  "FrontDesk .11" and its rows: "11" 00001011 and the mask 11000000; «seventy» ladder 2's label "new PC .70" and its
  rows: "70" 01000110 and 11000000; «network→sn» the pill pulses; «fourth→f4» both ladders' result rows outline; «match» a "?" between the two empty
  result rows (desktop x 518; phone (270, 412)).
- Predict G2 (`predict`, choice): q "With /26, are .11 and .70 on the same network?", options ["Yes", "No"], answer 1,
  reveal ".11 → .0, .70 → .64". b2 answers it aloud.

b2 SAY: "Eleven is eight plus two plus one: all its bits sit on the right, where the mask is zeros. So the result is zero. Seventy is sixty-four plus four plus two. Its sixty-four bit lines up with a one in the mask, so it survives, and the result is sixty-four. Zero and sixty-four: two different networks."
- SHOW: «Eleven→e2» ladder 1's row pulses; «eight→c8» its 8 cell glows; «one→c1» its 2 and 1 cells glow; «right» the mask's six zeros under them glow; «zero» ladder 1's cursor
  sweeps (≤ 0.8 s) writing 00000000, "= 0"; «Seventy→s2» ladder 2's 64, 4 and 2 cells glow; «lines» the 64 column glows in
  ladder 2's address and mask rows; «survives» ladder 2's cursor sweeps writing 01000000; «sixty-four#3→r70» "= 64";
  «different» the network chips "192.168.10.0" and "192.168.10.64" appear under the ladders with an amber "≠" (desktop
  under each ladder at y 430; phone ONE line at (270, 412), "192.168.10.0 ≠ 192.168.10.64", mono 19 ≈ 308 wide,
  replacing the "?", motion S19).

b3 SAY: "Notice where the answer came from: only the top two bits, the ones the mask keeps. Going there first is exactly the right instinct. And it means that with this mask, FrontDesk looks like it's on another network, so the new PC won't deliver to it directly. It hands that traffic to its gateway instead. Hold that thought: it's half of the ticket's answer."
- SHOW: «straight» the first two columns of both ladders ring; «keeps» the mask's two ones glow; «instinct» a ✓ Burst
  over them; «means» the ladders fade and LanMap `full` returns with the new PC (desktop left; phone top band); «another» the two
  network chips move to the card side as "FrontDesk: .0" / "new PC: .64" (desktop (740, 150) / (740, 180); phone y 470 /
  500) and FrontDesk gets an amber tag "other network?" (motion S12: the map return and the chips' move are two words); «directly» a dashed path new PC → SW1 → FrontDesk with a neutral ✕; «gateway» a dashed path new
  PC → SW1 → R1 with a "?" at R1; «half» the dock chip becomes "Ticket · mask .192 · ½" (22 characters).
- Motion: one mover per beat; the cursor sweeps are short. Longest quiet ≤ 10 words.
- Phone: two ladders stacked (rows y 250–346 and 456–552, titles at (24, 236) / (24, 440)); the "?" and "≠" line sits
  between them at baseline 412.

### 15 · reserved — Network and broadcast addresses (`reserved-ends`, new; BlockLine, LanMap mini, BitCells)
Set from frame 1: LanMap `mini` (desktop x 40–420, y 60–290; phone y 60–290) with ".1", ".10", ".11", ".12" tags and
the new PC hidden (SME CHECK: so b2's broadcast copies reach exactly ExamRoom, Records and R1); the BlockLine for the
clinic's 4th octet, empty (desktop `at.y` 400 = the baseline, band y 356–400, tick labels y 430, netTag y 464, bcTag
y 490, x 80–880; phone `at.y` 520, band y 482–520, labels y 548, tags y 580 / 606 / 632); the right area (desktop x
460–920, y 60–300) holds the host-bits row (`row8`, cells 44 × 34, x 500–880, y 140–174, label "host bits"
start-anchored (500, 124)) and a chip lane at y 230 / 266; phone host bits at y 330–370 (x 118–498, the label "host
bits" ABOVE the row at (24, 318), phone M13, because at x 24 it would touch cells starting at x 118), chips in the top
lane.

b0 SAY: "Now, those two reserved addresses I promised you. A subnet, remember, is one network, defined by an address and a mask, like the clinic's one ninety-two dot one sixty-eight dot ten dot zero, slash twenty-four. Every subnet sets two of its addresses aside."
- SHOW: «promised» the chip "2ʰ − 2" returns with its "− 2" glowing (desktop (680, 230); phone top lane); «subnet» the
  BlockLine draws as one whole band 0–256; «mask» a chip "subnet = address + mask" (desktop (680, 266), under the first;
  phone: it replaces the top-lane chip); «clinic's» the band's tag types "192.168.10.0/24" as it is read, INSIDE the
  band (desktop centred (480, 384), 20 units; phone centred (270, 507)), v2 motion M4: v1's tag at x 80 stacked with
  the usable bracket and a pin label; «zero» its ".0" pulses; «twenty-four» its "/24" pulses; «aside» the band's two ends (0 and 255) get strong neutral outlines.

b1 SAY: "The first one has every host bit set to zero. It's the network address: the name of the subnet itself, and the way it's written in routing tables. For the clinic, that's dot zero. You can't give it to a device."
- SHOW: «first» the 0 end glows; «zero→hb0» the host-bits row types 00000000; «network» the netTag "network .0"
  (desktop y 464 start-anchored at x 80; phone y 580); «name» it extends to "network .0 · names the subnet" (one line,
  phone M13); «routing» a chip "C 192.168.10.0/24" (R1's line, Lab 20) types (desktop (680, 230) mono 20, replacing the 2ʰ − 2 chip,
  while b0's "subnet = address + mask" chip at (680, 266) fades (0.3 s; v3 motion N3: b4's "limited broadcast" tag
  takes that point);
  phone top lane); «clinic» the ".0" end pulses; «device» a ghost PC slides toward the ".0" end and stops with a neutral ✕.

b2 SAY: "The last one has every host bit set to one. It's the broadcast address: send to it, and every device on the subnet gets a copy. For the clinic, that's dot two fifty-five. A device can't have that one either."
- SHOW: «last» the 255 end glows; «broadcast» the host bits flip to 11111111 and the bcTag "broadcast .255" (desktop
  y 490 end-anchored at x 880; phone y 606);
  «send» a Pkt leaves FrontDesk on the mini map; «copy» it splits at SW1 into copies that reach ExamRoom, Records and R1;
  «fifty-five» the ".255" end pulses; «either» a ghost PC stops at it with a neutral ✕.

b3 SAY: "Everything in between is usable: dot one to dot two fifty-four. The first usable address is the network address plus one, and the last is the broadcast minus one. That's two fifty-six minus two: two fifty-four usable, exactly what the formula said. R1 took dot one, FrontDesk dot eleven, and so on."
- SHOW: «between» the usable bracket draws from .1 (desktop over the band at strip top − 30; phone the line y 632);
  «fifty-four» it reaches ".254" (phone ".1–.254 · 254"); «plus» a "+1" arrow from the .0 end to .1; «minus» a "−1"
  arrow from .255 to .254; «fifty-six» "256 − 2 = 254" (desktop chip lane y 230; phone top lane); «formula» the formula
  chip "2ʰ − 2" gets a ✓; «R1» R1's ".1" tag glows on the mini map; «FrontDesk» FrontDesk's ".11" tag glows; «on» the
  ".10" and ".12" tags glow and a small tag "in use: .1–.12" sits under the band's left end (desktop start-anchored
  (80, 512); phone: it replaces the top-lane chip). (v2, motion M4: v1's cluster pin on values 1–12 stacked three texts
  at x 80; the mini map carries "in use" instead.)

b4 SAY: "One more you'll meet: two fifty-five dot two fifty-five dot two fifty-five dot two fifty-five. That's all ones. It's called the limited broadcast: it means everyone on the network this device is plugged into, and routers never pass it on. A device uses it before it knows its own subnet, like a new laptop asking for an address."
- SHOW: «meet» a chip frame appears and types "255.255.255.255" as it is read; «fifty-five#4→f4» its last "255" lands; «all» it gains " · 32 ones" (desktop chip
  lane y 230; phone top lane); «limited» the tag "limited broadcast" beside it (desktop (680, 266); phone (270, 300),
  under the map, phone SHOULD: the top-lane chip plus the tag would be ≈ 470 units); «plugged» a dashed hull around SW1
  and its devices on the mini map (R1 on its edge); «pass→pass4» a Pkt "255.255.255.255" leaves FrontDesk and fans out
  inside the hull, and the copy toward R1 stops AT R1 with a neutral ✕ and the tag "routers don't pass it on" (SME S7);
  «knows» a ghost laptop (DevShape `pc`, dashed) joins SW1 in the LanMap `laptop` slot (desktop (372, 160); phone (420,
  150), right of SW1; motion S17) with a "subnet?" badge; «laptop» it shows a chip "DHCP: anyone?" (desktop above it at
  (372, 128); phone the top lane) and its broadcast fans out to the devices inside the hull.

b5 PIN exam SAY: "On the exam: the network address has all host bits zero, the broadcast address has all host bits one, and neither one can be given to a device."
- Motion: one mover per beat (the band, the bits + tag, the packet copies, the bracket + pin, the hull + laptop).
  Longest quiet ≤ 10 words.
- Phone: mini map top (y 60–290), host bits y 330–370 (label above at y 318), BlockLine y 482–632 (band tag inside the
  band, tags 580 / 606 / 632), chips in the top lane one at a time.

### 16 · block — The block size (`block-size`, new; BlockLine, AndLadder bits)
Set from frame 1: the BlockLine (desktop x 80–880, `at.y` 400; phone `at.y` 520) with no ticks; the top band (desktop
y 70–300; phone y 70–440) empty for the address and the working lines (desktop start-anchored x 80, lines at y 150 /
186 / 222 / 258, 22 units; phone centred, lines at y 200 / 236 / 272 / 308).

b0 SAY: "Now the fastest trick in this chapter. If the AND made sense, this is the same idea, done in your head. Let's find the network, broadcast and usable range of one address, slash twenty-seven: one ninety-two dot one sixty-eight dot ten dot seventy-seven. First, the mask. Slash twenty-seven is three octets of two fifty-five, then two twenty-four."
- SHOW: «trick» the BlockLine glows; «network→nq» «broadcast→bq» «usable→uq» three question pills pop in turn,
  "network?", "broadcast?", "usable?" (desktop a column end-anchored at x 920, y 150 / 186 / 222, clear of the
  working lines at x 80–400; phone one row at y 150, centred: 30 characters with gaps ≈ 400 units, and the working
  lines start at y 200);
  «twenty-seven→p27» a pill "/27" (desktop centred (480, 96); phone (270, 100)); «seventy-seven» the address types in
  front of it, "192.168.10.77/27" (desktop mono 30; phone mono 28, 16 × 16.8 = 269); «mask» working line 1 "mask:";
  «twenty-seven#2→m27» it types "/27 ="; «octets→o3» it types "255.255.255." (the three octets of 255, as prefix b1
  said them; v2: the full dotted reading of .224 was the one phone subtitle chunk over 72 characters);
  «twenty-four» it completes
  "mask: 255.255.255.224" with ".224" outlined amber and the tag "interesting octet".

b1 SAY: "The interesting octet is the fourth. Subtract it from two fifty-six: two fifty-six minus two twenty-four is thirty-two. That's the block size. Subnets in that octet start at every multiple of thirty-two: zero, thirty-two, sixty-four, ninety-six, and so on up. Each subnet is one block of thirty-two addresses."
- SHOW: «fourth» the octetLabel "4th octet"; «Subtract» line 2 "256 − 224"; «thirty-two» it ends "= 32"; «block» the
  tag "block size" on it; «zero→t0» tick 0 with its label; «thirty-two#3→t32» tick 32; «sixty-four→t64» tick 64;
  «ninety-six→t96» tick 96; «up» ticks 128 … 256 sweep in (0.8 s); «Each» the eight blocks flash faintly in turn
  (0.8 s), each one block of 32 (teacher NICE: "block" as a noun is named before b2 asks "which block").

b2 SAY: "Which block holds seventy-seven? It's past sixty-four, but not yet ninety-six. So the network address is dot sixty-four, and the broadcast is one below the next block: ninety-six minus one, dot ninety-five."
- SHOW: «holds» the marker "77" drops onto the line; «past» the band 64–96 highlights; «network→n2» the netTag "network
  .64" (desktop start-anchored at the band's start, y 464; phone y 580) and the "network?" pill gets ✓;
  «broadcast→b2» the bcTag "broadcast .95" (desktop end-anchored at the band's end, y 490, with a leader because the
  band is 100 units wide; phone y 606) and its pill gets ✓ (v2, motion M3: v1 put both tags on one desktop line, where
  they overlapped by ≈ 160 units); «ninety-five» the band's right end rings.

b3 SAY: "Usable: dot sixty-five to dot ninety-four. That's thirty addresses, and the formula agrees. Five host bits: two to the fifth, minus two, thirty."
- SHOW: «Usable→u3» the usable bracket ".65–.94" (desktop over the band, strip top − 30; phone the line y 632) and the
  "usable?" pill gets ✓; «thirty» its count "30"; «formula» line 3 types "h = 5:"; «fifth» it completes "2⁵ − 2 = 30 ✓".

b4 SAY: "Why does this work? Two twenty-four has three ones: the one twenty-eight, sixty-four and thirty-two bits. The last network bit in that octet is the thirty-two bit, so the network part can only change in steps of thirty-two. Every bit to its right is a host bit, so inside one block, those bits just count from zero to thirty-one. Check it with an AND: seventy-seven is sixty-four plus eight plus four plus one, and only the sixty-four survives. Dot sixty-four."
- SHOW: «Why» the working lines and the three answered question pills fade (motion S16) and an AndLadder `bits` (row8) draws in the top band (desktop labels x 120–300,
  cells x 330–710, rows y 150 / 196 / 242; phone labels x 24–98, cells x 118–498, rows y 222 / 270 / 318, under the question pills at y 150);
  «twenty-four→m224» its mask row 11100000; «last» the mask row's three ones glow; «thirty-two#2→b32» the 32 column
  rings; «steps» a hop marker jumps 0 → 32 → 64 along
  the line's ticks; «AND#2→and» the ladder's "AND" label lights; «seventy-seven→a77» the address row types 01001101; «plus» its 64, 8, 4 and 1
  cells glow; «survives» the cursor sweeps writing 01000000;
  «sixty-four#4→chk» "= 64 ✓" and the band's .64 end pulses.

b5 SAY: "So: two fifty-six minus the interesting octet gives you the block size, the value of the mask's last one bit. Two fifty-six, not two fifty-five: an octet has two fifty-six values, from zero to two fifty-five. Start from two fifty-five, and every block comes out one short. Some people call it the magic number. Once you have it, you just count in blocks."
- SHOW: «block→rule» the AND ladder fades and the rule card "block size = 256 − interesting octet" types (desktop
  (480, 180) 24 units; phone two lines (270, 200) / (270, 232)); «last→l5» a second line "= the value of its last 1 bit"
  (desktop (480, 214) 20 units; phone (270, 262)) (beginner S11: why 256 − works); «magic» a tag "(the magic number)"
  (`chime`); «count» the marker hops 0 → 32 → 64 and lands in the band.
- Motion: one mover per beat (address, ticks, marker + band, bracket, AND ladder, rule). Longest quiet ≤ 10 words.
- Phone: BlockLine labels every tick (block 32 = 57 units apart, "224" ≈ 32 units wide); netTag y 580, bcTag y 606;
  usable at y 632 ("usable .65–.94 · 30").

### 17 · big-block — A block in the third octet (`block-third`, new; BlockLine)
Set from frame 1: as block's set, the BlockLine empty and relabelled on b0's word "third". Desktop draws the whole
0–256 range (block 16 = 50 units, every tick labelled). Phone (v2, phone M3; v3, phone N3): BlockLine `at { x0: 40, x1: 440, y: 520 }`, `window: [0, 64]` with `stubs:
{ right: [['… 256', 1]] }` (the stub at x 448–508; on the default x1 500 it had no room) for the whole scene, so the
/20's ticks 0 · 16 · 32 · 48 · 64 are all labelled (100 units apart), the band 32–48 is 100 wide (x 240–340) and the
"45" marker sits at x ≈ 321; v1's full 0–256 phone line made each block 29
units wide and left "sixteen" unlabelled.

b0 SAY: "Same method, bigger block, slash twenty: one seventy-two dot sixteen dot forty-five dot two hundred. Slash twenty is two fifty-five dot two fifty-five dot two forty dot zero, so the interesting octet is now the third one."
- SHOW: «bigger» the previous line's ticks clear; «twenty→p20» a pill "/20" (desktop centred (480, 96); phone (270,
  100)); «hundred» the address types in front of it, "172.16.45.200/20" (desktop mono 30; phone mono 26); «twenty#2→mask» line 1 "mask: 255.255.240.0" types; «forty→f240» its ".240" gets an amber outline;
  «interesting» the tag frame appears; «third»
  the tag "interesting octet: the 3rd" and the octetLabel "3rd octet".

b1 SAY: "Block size: two fifty-six minus two forty, sixteen, counted in the third octet. Zero, sixteen, thirty-two, forty-eight. Forty-five sits between thirty-two and forty-eight, so the block starts at thirty-two."
- SHOW: «Block» line 2 "256 − 240"; «sixteen» "= 16"; «counted» ticks every 16 draw (desktop labels every tick, 50
  units apart; phone the window 0–64, every tick labelled, 115 apart); «Zero→t0» tick 0 glows;
  «sixteen#2→t16» 16; «thirty-two→t32» 32; «forty-eight→t48» 48; «Forty-five» the marker "45"; «starts» the band
  32–48.

b2 SAY: "Network address: one seventy-two dot sixteen dot thirty-two dot zero. Everything after the interesting octet is zeros in the network address, and two fifty-fives in the broadcast. The next block starts at forty-eight, so this one ends at forty-seven, and the broadcast is one seventy-two dot sixteen dot forty-seven dot two fifty-five."
- SHOW: «Network» the netTag frame; «thirty-two→n32» it reads "172.16.32.0"; «Everything» the address's 4th octet
  column highlights; «zeros» its ".0" glows; «broadcast» a ghost ".255" chip beside the band's
  end; «forty-seven» the band's end "47" rings; «broadcast#2→bc2» the bcTag frame; «fifty-five» the bcTag "172.16.47.255"
  (desktop: netTag "172.16.32.0" start-anchored at the band's start, y 464, bcTag end-anchored at its end, y 490, both
  with leaders because the band is 50 units wide; phone y 580 / 606).

b3 SAY: "Usable runs from dot thirty-two dot one to dot forty-seven dot two fifty-four. Thirty-two minus twenty leaves twelve host bits: two to the twelfth, minus two, is four thousand ninety-four hosts."
- SHOW: «Usable» the usable bracket starts at "172.16.32.1"; «fifty-four» it ends "– 172.16.47.254"; «Twelve» line 3 "h = 12"; «twelfth» "2¹² = 4,096";
  «ninety-four» "− 2 = 4,094".

b4 SAY: "Now the trap. Inside this block, two addresses look like a broadcast and a network address: dot thirty-two dot two fifty-five, and dot thirty-three dot zero. They aren't. Here they're ordinary hosts. Only the very first and the very last address of the whole block are reserved."
- SHOW: «trap» b3's usable bracket and its text fade (0.3 s, motion M15: the chips rise where it was) and an amber tag
  "trap" appears; «look» two empty chip frames with amber outlines rise from the band's 32–33 region (desktop side by
  side at y 300; phone stacked at y 360 / 396, above the marker lane
  (440–470), rising from the 32 | 33 seam at x ≈ 246, v3 phone N3); «thirty-two» chip 1 types "172.16.32.255"
  (desktop tag "looks like a broadcast"); «thirty-three» chip 2 types "172.16.33.0" ("looks like a network"); «aren't»
  each gains "✓ usable host"; «first» the 32.0 end rings; «last» the 47.255 end rings. (v2: v1's SAY split the two
  spoken addresses across subtitles.)

b5 PIN exam SAY: "On the exam: find the interesting octet, subtract it from two fifty-six to get the block size, and count in blocks to the network address. The broadcast is the last address before the next block starts."
- Motion: as block. Longest quiet ≤ 10 words.
- Phone: the window 0–64 + "… 256" stub (Set); netTag / bcTag stacked y 580 / 606, usable y 632 as ".32.1 – .47.254 ·
  4,094".

### 18 · tiny — Slash thirty, thirty-one, thirty-two (`tiny-blocks`, new; Dev, address strip, route chips)
Set from frame 1: R1 and ISP (np-1-6 `Dev` router, desktop (300, 200) and (660, 200), names above; phone (130, 200) and
(410, 200)) joined by a link; nothing else.

b0 SAY: "Last piece. Remember the slash thirties from last chapter? A slash thirty leaves two host bits: four addresses. Take away the network and the broadcast, and exactly two are usable, one for each end of a link."
- SHOW: «thirties» a chip "/30" pops on the link; «two» the tag "h = 2" (desktop (480, 250); phone (270, 290)); «four» a four-cell strip draws under the link
  (desktop x 330–630, y 300–344, cells ".0 .1 .2 .3" mono 22; phone x 90–450, y 320–364); «network» ".0" gets a strong
  outline and "network"; «broadcast» ".3" "broadcast"; «usable» ".1" and ".2" get ✓; «end» ".1" slides up to R1's end of
  the link and ".2" to ISP's.

b1 SAY: "That's R1's link to the internet provider: two oh three dot zero dot one one three dot zero, slash thirty. R1 is dot one, ISP is dot two, and dot three is the broadcast. You'll read that exact line in R1's routing table in Lab twenty, after next class."
- SHOW: «R1's» R1 glows; «provider» ISP glows; «oh» the link tag starts typing as it is read; «thirty» the link tag "203.0.113.0/30" (desktop (480, 160); phone (270, 150)); «ISP» ISP's
  ".2" pulses; «broadcast→bc1» ".3" pulses; «twenty» a chip "Lab 20 · C 203.0.113.0/30" (top lane: desktop end-anchored
  (920, 46); phone centred).

b2 SAY: "A slash thirty-one has just two addresses. On a point-to-point link, both are usable, because a link with only two devices doesn't need a network or broadcast address. But not all equipment supports it, so slash thirty is still the usual choice."
- SHOW: «thirty-one» a dashed what-if strip of two cells ".0 .1" tagged "/31" replaces the /30 strip; «both» both cells
  get ✓; «only» the two routers pulse; «need» ghost tags "no network · no broadcast" appear by the strip with a neutral
  ✕ (desktop y 372; phone y 390, under the strip); «equipment» a "?" over R1; «usual» the /30 strip returns with the tag "usual".

b3 SAY: "And a slash thirty-two is one single address. It's used for a route to just one device, and often for a router's loopback interface: a virtual interface that stays up unless you shut it down."
(round 1 split) b4 SAY: "R1 has one: Loopback zero, ten dot two fifty-five dot two fifty-five dot one, which you added for the syslog test in chapter one point four. In its routing table, it's a slash thirty-two, and you'll read that line in Lab twenty too."
- SHOW: «single» a one-cell strip "/32" (desktop (480, 410); phone (270, 470)); «route» a chip "→ one host" beside it;
  «loopback» a StoryGlyph `loop` ring on R1 tagged "Loopback0" (desktop and phone under R1 at y 240); «up» the ring
  turns once; «zero» "10.255.255.1" types under the ring (y 264); «added» the ring pulses; «syslog» a small chip "from
  1.4" (desktop start-anchored right of "Loopback0"; phone the top lane, replacing the Lab 20 chip); «table» a chip "C 10.255.255.1/32 · Loopback0" (desktop (480, 480) mono
  19; phone two lines (270, 596) / (270, 620)).

b4 PIN exam SAY: "On the exam: a slash thirty gives exactly two usable addresses, which is why it's the classic choice for a link between two routers."
- Motion: one mover per beat (strip, link tag, what-if strip, loopback). Longest quiet ≤ 10 words.
- Phone: routers at y 200 with names above at y 156; "Loopback0" / "10.255.255.1" under R1 at y 240 / 264; the strip
  under the link (y 320–364); chips in the top lane or y 560–626.

### 19 · solve — The ticket, solved (`ticket-solve`, new; LanMap, AddressCard, BlockLine, TicketCard)
Set from frame 1 (v2: motion M5, M13, M14 and phone M4 applied; one layout per platform, every text in its own lane):
- **Desktop.** LanMap `full` with the new PC and address tags (x 40–540); the AddressCard (x 560–920, y 100–290) with the
  ticket's three values; the dock chip "Ticket · mask .192 · ½" in the top lane. A **chip lane** under the card (one
  chip at a time, start-anchored at x 618, pill centre y 316; nothing else uses it). The solve **BlockLine**: `at { x0:
  580, x1: 840, y: 440 }`, `window: [0, 128]` with the stub `right: [['… 256', 1]]` (at x 848–908), ticks every 64
  labelled at y 468 (0 · 64 · 128), band y 402–440, marker labels in lane 1 at y 372 and lane 2 at y 348 (the stacking
  rule: a marker within 40 units of an earlier one takes lane 2), so .1 (x 582) and .11 (x 602) never overlap. The
  component's netTag / bcTag / usable are OFF here; the scene types a two-line **readout** under the line instead
  (start-anchored x 580, 20 units, y 492 / 514), because the band is narrow and the right column is shared.
- **Phone (phone M4).** LanMap `mini` with the new PC (y 60–290: devices y 212, names 248, tags 272); the AddressCard
  `compact` strip (y 300–400: labels "IP" / "Mask" / "Gateway" 19 / 700 at x 40, values mono 20 at x 170, rows y 326 /
  360 / 394); the BlockLine `at { x0: 40, x1: 440, y: 530 }`, `window: [0, 128]`, stub "… 256" at x 448–508, ticks 0 ·
  64 · 128 labelled at y 560, markers lane 1 y 450–480, lane 2 y 426, netTag / bcTag / usable at y 580 / 606 / 632. The
  top lane holds ONE chip at a time (the dock chip yields to a step chip and returns when it fades); the card's three
  numbers stay visible the whole scene.

b0 SAY: "Now, back to Dana's ticket. You have everything you need. Address: dot seventy. The mask: two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two. Gateway: dot one."
- SHOW: «ticket» the dock chip pulses; «everything» the chip "AND · block size" pops (desktop chip lane; phone top lane
  for 2.5 s, then the dock chip returns); «seventy» card row 1 glows; «mask→mk0» row 2's label glows; «ninety-two» row 2's
  value glows; «Gateway» row 3 glows.

b1 SAY: "The interesting octet is one ninety-two, so the block size is two fifty-six minus one ninety-two: sixty-four. Seventy is between sixty-four and one twenty-eight. So the new PC's network is dot sixty-four, its broadcast is dot one twenty-seven, and its neighbors are dot sixty-five to dot one twenty-six."
- SHOW: «interesting» row 2's ".192" gets an amber outline; «block» the chip "block = 256 − 192" (desktop chip lane;
  phone top lane, it stays until b3); «sixty-four» it ends "= 64" and the BlockLine draws (ticks 0 · 64 · 128 and the
  stub); «Seventy→m70» the marker "70" drops (lane 1); «twenty-eight» the band 64–128 highlights; «network» the readout's
  line 1 types "network .64" (phone netTag y 580); «twenty-seven» it continues " · broadcast .127" (phone bcTag "broadcast
  .127" y 606); «neighbors» line 2 types "neighbors .65" (phone y 632); «twenty-six» it ends "–.126 · 62".

b2 SAY: "So here's the question that cracks it. Where's its gateway, dot one? Inside the PC's block, or outside it?"
- SHOW: «cracks» the band glows; «gateway→gw2» R1 ".1" glows on the map and a marker ".1 ?" hovers over the line's left
  end (lane 1); «outside» a "?" pulses between the band and that marker.
- Predict G3 (`predict`, choice): q "Is the gateway .1 inside the PC's block (.64–.127)?", options ["Inside",
  "Outside"], answer 1, reveal ".1 is in the .0–.63 block". b3 answers it aloud.

b3 SAY: "Outside. Dot one is in the block from zero to sixty-three, not the PC's. As far as this PC can tell, its gateway isn't on its network, and a host can't count on a gateway outside its own network. On the exam, that fails. If you checked the gateway against the block, that's the habit that solves these tickets."
- SHOW (v2, motion M5: the gateway is NOT the wrong number, so it is never red; only the failed path is): «Outside→out3»
  the ".1" marker drops into the 0–64 block with an AMBER outline, and the chip lane shows "outside its block" (phone:
  the top-lane chip becomes ".1: outside its block"); «sixty-three» that block outlines "0–63"; «tell» on the map, a
  dashed path new PC → SW1 → R1 draws; «network→nw3» the PC's band pulses with the tag "its network" inside it (19
  units); «hand» the path gets a red ✕ next to the PC (a real failure) and card row 3 an AMBER outline; «checked» the
  chip lane shows "gateway inside the block?" (25 characters, x 618–912; motion M13: v1's 40-character chip ran off the
  frame; phone: it takes the top lane for 2.5 s); «habit» it gets a ✓ Burst.

b4 SAY: "That explains both symptoms, and Dana's question. The internet needs the gateway, so it fails. FrontDesk, at dot eleven, is in the zero block too, so to this PC it looks remote. Sharing a switch doesn't help: the PC makes that choice before anything leaves it. So that traffic goes to the gateway as well, and fails. It could reach a device at, say, dot ninety, directly. There just isn't one."
- SHOW (v2, teacher M2: Dana's "same switch" question from open b3 is answered on screen): «symptoms» the open's two chips
  ("web", "ping") return beside the new PC; «question» the DanaBubble "Same switch as FrontDesk." / "Why can’t it reach
  it?" returns small (desktop in the chip lane's place, x 640–910 (v3, motion S2: clear of the ".11" lane-2 label at
  x ≈ 587–617), y 296–352, two lines; phone: one line "Same switch.
  Why can’t it reach it?" in the top lane); «internet» the web chip stops with a red ✕ (`buzz`); «FrontDesk» FrontDesk
  glows; «zero→zb» a ".11" marker drops into the 0–64 block (lane 2, stacked above ".1"); «remote» FrontDesk gets the tag
  "looks remote"; «Sharing» SW1 glows; «choice» a decision tag "local? no → gateway" appears under the new PC (desktop
  centred (460, 496), under its ".70" tag; phone: it replaces the bubble in the top lane as "new PC: local? no →
  gateway"); «traffic→tr4» the ping chip leaves the new PC; «fails#2→pingx» it stops 30 units out with a red ✕ (`buzz`)
  and the bubble (desktop) gets a ✓; «reach→rch» the PC's band glows; «ninety» the ghost PC ".90" appears (dashed; desktop the `full` ghost slot (540, 392); phone the `mini` ghost slot
  (420, 150) with ".90" at (450, 156), v3 phone N2) and a ".90" marker drops inside the band, with a dashed direct path new PC → SW1 → ghost and a ✓; «one» the ghost fades.

b5 SAY: "So the wrong number was the mask, just as we suspected. The fix: the clinic is one slash twenty-four, so the mask should be two fifty-five dot two fifty-five dot two fifty-five dot zero. Change that one number, and the PC, FrontDesk and the gateway all land in one block. Both pings work."
- SHOW: «fix» the bubble and decision tag fade and card row 2 gets a red outline (now named as the fault); «twenty-four»
  a chip "clinic: 192.168.10.0/24" (desktop chip lane; phone top lane "clinic: /24"); «mask→m5» row 2 pulses; «zero» row
  2's "255.255.255.192" strikes through and "255.255.255.0" types over it, and row 2's red and row 3's amber outlines
  clear; «number» row 2 pulses; «block→one5» the window widens from 0–128 to the whole 0–256 (0.6 s; the stub leaves) and
  fills as one band, with the markers .1, .11 and .70 inside it (stacked lanes); the readout becomes "one block .0–.255 · 254 usable"
  (phone: the three tag lines retype "network .0" / "broadcast .255" / "usable .1–.254 · 254"); «pings» both chips run,
  new PC → SW1 → FrontDesk ✓ and new PC → SW1 → R1 → cloud ✓ (`chime`; phone: the internet ping leaves the mini map's
  top edge with a ✓ tag "internet"); «work» the TicketCard opens from the dock chip (desktop x 560–920, y 300–420, over
  the chip lane and the marker lanes; phone x 40–500, y 450–600, over the BlockLine) and the CLOSED ✓ stamp lands
  (`thud`).

b6 SAY: "The other possible fix, if the clinic really had been split into slash twenty-sixes, would be a gateway inside the PC's own block, like dot sixty-five. Either way, the rule is the same. And in Lab twenty-one, you'll make the opposite mistake on purpose. You'll give a PC a slash twenty-four mask when its network is really a slash twenty-six. It thinks its network is bigger than it really is, and you'll watch what still works."
- SHOW: «other» the TicketCard shrinks back to the dock chip "Ticket ✓" and the BlockLine (now 0–256) shows its four
  64-blocks as dashed outlines (`ghostBlocks`: the four /26s Part 2's borrow b4 builds for real); «split» they fill
  faintly in turn; «inside» the
  chip lane shows "or: gateway 192.168.10.65" (25 characters; phone top lane "or: gateway .65") and a ".65" marker drops
  into the 64 block (lane 2, beside ".70", 5 units away at the 0–256 scale); «rule» a rule pill "gateway inside the host's subnet" (desktop start-anchored
  (40, 500), under the map, its pill bottom ≈ 513; phone top lane); «twenty-one» a chip "Lab 21 ·" slides into the top
  lane, replacing the dock chip (desktop end-anchored (920, 46); phone centred); «purpose» it pulses; «big» it completes
  "Lab 21 · mask too big: /24 on a /26" (34 characters, ≈ 390 units); «bigger→bg6» its "/24" glows; «works» the chip
  pulses. (v2, SME M5 + beginner M2: Lab 21 keeps the gateway INSIDE a too-big /24, so "break it the other way" became
  "get the mask wrong the other way", and "too big" is said with what it means, because a beginner reads .192 as the
  "bigger" mask number.)

b7 PIN exam SAY: "On the exam: a host's default gateway must be inside the host's own subnet. A wrong mask can push it outside."
- Motion: one mover per beat; the pings run 1.2 s. Longest quiet ≤ 11 words.
- Phone: mini map (y 60–290), the compact card strip (y 300–400, its three numbers always visible; the fix strikes and
  retypes in place), the BlockLine window 0–128, widened to 0–256 in b5 (y 426–632); the top lane one chip at a time (b0 "AND · block size" →
  dock chip → b1 block chip → b3 ".1: outside its block" → "gateway inside the block?" → b4 bubble → decision tag → b5
  "clinic: /24" → b6 "or: gateway .65" → rule pill → Lab 21 chip). Desktop: the TicketCard in b5 covers the chip lane and
  the marker lanes until b6's first cue shrinks it back to the dock chip.

### 20 · next1 — Part one, done (`part-map` closing)
visual: `CHAPTER_1_7_MAP`, current 0, doneCues ['d1' … 'd4'], moveCue 'move', nextItemCues ['n1' … 'n6'] (Part 2's items in
teaching order), `wrapItems: true`.

b0 SAY: "Here's the map again. Today: thirty-two bits in two parts, binary in your head, masks and prefixes, and the network, broadcast and usable addresses of any block. If you keep three tools from today, keep these. Host bits are thirty-two minus the prefix. Usable hosts are two to the h, minus two. And the block size is two fifty-six minus the interesting octet. All done."
- SHOW: «map→here» the cards; done ticks on «parts→d1», «head→d2», «prefixes→d3», «usable→d4»; «done» `chime`.

b1 SAY: "Next class, part two: we split one block into many, size each piece to fit, meet the old classes, and combine blocks into one route. Then the special addresses: private and public, APIPA and loopback."
- SHOW: «Next→move» "You are here" moves to Part 2 (phone: Part 1 folds, Part 2 opens); its topics light on
  «split→n1», «size→n2», «classes→n3», «combine→n4», «private→n5», «APIPA→n6» (item order = the order spoken, v1.1).
- Motion: a tick per topic, then the move and a light per next topic. Longest quiet ≤ 9 words (≈ 3.1 s).
- Phone: Part 1's card folds and Part 2's opens on "Next"; its six topics fit one per line (y ≈ 230–400).

### 21 · homework1 — Homework (`class-plan` homework + practice panel)
rowCues: ['p', 'next']; previewRows: true; pagesDesc: [['About 40 min', 'forty'], ['pages 1–2: bits and binary', 'pb'],
['3–4: masks and blocks', 'pm']] (61 characters: one desktop line, two phone lines, both drawn; v2, motion M11 / phone
M10b: teach.js builds the pages row's text from `pagesDesc` whenever it is set and ignores `rowDesc`, so v1's "About 40
minutes" never drew; it is now the first pagesDesc part); rowPulse { example: 'p', bk2: 'p', building: 'next', ready: 'next', there: 'next' }; pagesPulse { cue: 'change', part:
1 } (one pagesPulse is all the option holds);
rowGlyphs { next: [['tiers', 'carve']] }; `labPanel` with no `lab` (it already draws without one; CC3) { title: 'Practice
on the pages', outlineCue: 'tools', items: [['Page 2: tap the bits on and off', 'tap'], ['Page 4: check with the
calculator', 'calculator'], ['Work by hand first', 'hand'], ['The check at the end of each page', 'check'], ['Write 128 …
1 from memory', 'write']], notes: [['The exam has no calculator', 'exam']] }. Rows: "Read pages 1–4" and "Next class:
video part 2" ("Carving, combining, and special addresses"). Geometry (the existing class-plan + labPanel geometry, no
heights set): desktop rows y 116–260 (2 × 72), panel y 338–512 (title y 362, items in two columns at a 36 pitch from
y 388, the note as the footer line at y 496); phone rows y 118–278 (2 × 80), panel y 356–646 (title y 384, items at a
31 pitch from y 416, the note at y 571; every item ≤ 33 characters ≈ 350 units, so no phone variants are needed).

b0 SAY: "That's today's class. Your homework is short: read the first four pages of the chapter, about forty minutes. Today's methods are all there, worked step by step: the bits and binary on pages one and two, the masks and blocks on pages three and four."
- SHOW: (both rows at 35% from frame 1, `previewRows`); «four→p» the pages row lights; «forty» its description types
  "About 40 min"; «example» the row pulses; «binary→pb» the description adds "· pages 1–2: bits and binary"; «blocks→pm»
  "· 3–4: masks and blocks".

b1 SAY: "Two pages have tools to play with. On page two, tap bits on and off and watch the number change. On page four, a subnet calculator checks your answers. Do each one by hand first, though: the exam has no calculator."
- SHOW: «tools» the panel's outline draws and its title types; «tap» item 1 types; «change» the pages row's "pages
  1–2: bits and binary" glows (pagesPulse); «calculator» item 2; «hand» item 3;
  «exam» the note "The exam has no calculator".

b2 SAY: "Then answer the check questions at the end of each page. Dana's ticket is written up on page twelve; you'll read it after next class. If you can write the place values from memory and find a block size without looking, you're ready for part two."
- SHOW: «check» item 4; «write» item 5 types "Write 128 … 1 from memory"; «block→bk2» the pages row pulses (rowPulse); «ready» the "Next class" row pulses.

b3 SAY: "Next class, we carve Dana's new building out of one block of addresses. I'll see you there."
- SHOW: «Next→next» the "Next class: video part 2" row lights; «carve» a `tiers` Glyph pops at its right end (the same
  glyph the plan scene used for carving); «building» the row pulses; «there» it pulses again.
- Motion: the rows light, the pages description types in three parts, the panel's items type on their words. Longest
  quiet ≤ 11 words (≈ 3.8 s). (v2: v1's tiny flipping bit, pencil and ✓ on the panel title were scene extras class-plan
  can't draw; every event above is an existing class-plan option.)
- Phone: rows y 118–278, the panel y 356–646 (title y 384, five items from y 416 at 31, the note at y 571); nothing
  below the panel's own bottom line.

---

## Class plan rows
Learning path: the 1.7 `PATHS` entry in "Shared sections" (video 1 → pages 1–4 → video 2 → pages 5–10 + 12 → Labs 20,
21, 22 → video 3 → pages 11 + 13 → quiz). All rows come from `classPlan()`.
- **Intro (plan scene):** "Class: video part 1" (today, highlighted) · "Read pages 1–4" · then ONE later-summary row
  "Then: video 2 · pages 5–10 + 12 · Labs 20–22 · video 3 · pages 11 + 13 · quiz" (three inline glyphs after "Labs
  20–22", all existing Glyph kinds: `tablet` = finding addresses, `tiers` = carving a block, `nat` = one route for four
  networks; v2: Lab 22 ADDS no route per network, it covers four networks with one, SME S4). Desktop 174 / 396 units,
  phone 228 / 522, centred (Component change 2). The labs are named by what they do, not by number, in narration (their
  numbers and names are spoken in Part 2's class plan, where they are homework).
- **Homework (homework1):** "Read pages 1–4" (pagesDesc "About 40 min · pages 1–2: bits and binary · 3–4: masks and
  blocks"; v2: the time is the first pagesDesc part, because teach.js ignores `rowDesc` on a pages row with
  `pagesDesc`) → "Next class: video part 2" (Carving, combining, and special addresses). Two rows only, so the
  practice panel (the existing `labPanel` without a lab, CC3) fills the lower half with five items and a note, each typed on its word: the
  binary tool on page 2, the calculator on page 4, by hand first, the check on every page, the place values from memory;
  "The exam has no calculator". No lab rows (none follows video 1), so no start files; the next video's own class plan
  names Labs 20–22 with their start files (brightwater-1-6-map.pkt, new empty file, brightwater-1-6-branches.pkt) and
  times (40, 50, 45 min).
- **Lab pointers inside class** (short; the labs explain their own output): Lab 20 at tiny b1 (spoken: "You'll read that
  exact line in R1's routing table in Lab twenty, after next class"; top-lane chip "Lab 20 · C 203.0.113.0/30") and
  tiny b3 (R1's Loopback0 as "C 10.255.255.1/32", the line Lab 20 step 5 shows); Lab 21 at solve b6 (spoken: "in Lab
  twenty-one, you'll get the mask wrong the other way on purpose: a mask that's too big, so the PC thinks its network is
  bigger than it really is"; top-lane chip "Lab 21 · mask too big: /24 on a /26"; v2, SME M5: Lab 21 keeps the gateway
  inside the too-big /24, so v1's "break it" (the gateway rule) misdescribed the lab). No Packet Tracer caveat is spoken in Part 1 (Lab 21's `no ip proxy-arp` step is the lab's own business).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** to-binary b4 → b5: "Your turn. Write two hundred in binary, the same way. Pause me if you'd like a moment;
  then we'll do it together." (v2, teacher S5: the player doesn't hold a beat, so "give it a few seconds" promised time
  that didn't exist) → "One twenty-eight fits… So two hundred has ones under one twenty-eight, sixty-four and eight. If you subtracted at every step instead of
  guessing, that's the method doing the work, and it never fails." (≈ 7 min; page 2's method; CHECK binary 2 asks 172
  with the same method.)
- **G2** and26 b1 → b2/b3: "With this mask, are FrontDesk, at dot eleven, and the new PC, at dot seventy, on the same
  network? Work out the fourth octet of each…" → b2 works both ANDs aloud ("Zero and sixty-four: two different
  networks"), b3 praises the method ("If you went straight to those top two bits, the only ones the mask keeps, that's
  exactly the right instinct"). (≈ 12 min; the series plan's G2.)
- **G3** solve b2 → b3: "Where's its gateway, dot one? Inside the PC's block, or outside it?" → "Outside. Dot one is in
  the block from zero to sixty-three… If you checked the gateway against the block, that's the habit that solves these
  tickets." (≈ 22 min; the series plan's "solve the cold open before the reveal".) Dana's own question from open b3
  ("same switch, so why can't it reach it?") is answered aloud in solve b4 ("Sharing a switch doesn't help: the PC makes
  that choice before anything leaves it"), with her bubble back on screen (v2, teacher M2).
- The three praise lines are worded differently (the method, the instinct, the habit). Every predict beat carries a
  `predict` object (choices and reveal listed in its scene); with pauses off the next beat answers it, so
  scripts/lesson-qa static's predict list shows each answered.
- **Check-ins before big steps:** place b0 ("Now the part most people dread: binary. Here's the good news"), and b0 (the
  spoken half-time point: "We're about halfway through today's class… If the binary felt slow, that's normal; it gets
  faster every time you do it", at 51% of the words), solve b0 ("You have everything you need").
- **Teacher voice, first person:** open b4 ("you'll find which one with nothing but a pencil"), map b2 ("I'll show every
  conversion bit by bit"), hosts b0 ("I'll call that number h"), hosts b2 ("I'll show you which two are reserved in a
  few minutes; for now, trust the minus two", kept in reserved b0: "those two reserved addresses I promised you"), and26
  b1 ("Here's my question for you"), homework1 b3 ("I'll see you there").
- **The mix-up or wrong instinct named first:** octets b2 ("Don't try to read them yet"), mask b5 ("here's where the
  picture breaks"), prefix b1 (the same 192 as an address octet and a mask octet, v2), hosts b4 ("never the usable
  number", v2), solve b4 ("Sharing a switch doesn't help", v2), nine b0 ("never mixed", with the mixed octet crossed out), big-block b4 ("Now the trap… They
  aren't"), tiny b2 ("not all equipment supports it, so slash thirty is still the usual choice"), solve b3 (the gateway
  outside the block, not the address, is the fault).
- **What to memorize, said with an aid:** place b2 (the eight place values, written across the scratch paper), nine b2
  (the column, rebuilt in thirty seconds from the place values), nine b3 (the powers of two ARE the place values, v2),
  hosts b3 (the /24–/30 ladder) and b4 ("Halve the total, never the usable number", v2: v1's "halves the addresses, and
  you take away two" invited 254 ÷ 2), the exam pins. **What can wait, said aloud:** octets b2 ("Don't try to read them
  yet"), and b5 ("You'll rarely write that out bit by bit"), hosts b4 ("The bigger blocks in page three's table don't
  need memorizing; the formula gets you there"; v2: "blocks", not v1's backwards "prefixes").
- Rhetorical questions answered in the same beat (not guesses): mask b0 ("So where does the line fall?"), block b2
  ("Which block holds seventy-seven?"), block b4 ("Why does this work?"), prefix b4 ("as a prefix?").

## Ready check (end screen, `readyCheck`, 5 questions; numbers checked with ipaddress, none copied from the quiz)
1. What is 11110000 in decimal? → 240 (rewatch: place, nine).
2. What is /28 as a dotted-decimal mask, and how many usable hosts does it give? → 255.255.255.240, 14 (rewatch: prefix,
   hosts).
3. What are the network and broadcast addresses of 192.168.10.150/27? → 192.168.10.128 and 192.168.10.159 (rewatch:
   block).
4. What is the broadcast address of 172.16.12.9/22? → 172.16.15.255 (rewatch: big-block).
5. A PC is 192.168.10.130 with mask 255.255.255.192 and gateway 192.168.10.1. Why can't it reach the internet? → its
   gateway is outside its block (.128–.191) (rewatch: solve).

## Lessons from the 1.3–1.6 reviews, applied up front
| Finding (docs/video-review-panel.md and the 1.3–1.6 plan Review logs) | How this plan handles it |
|---|---|
| Scenes that turned back into text slides | Every computation is drawn on the bits or the number line: the subtraction method moves a cursor and a counter over the cells; the AND sweeps a cursor that writes each result bit; the block size is ticks on a 0–256 line with the address dropped in as a marker; the network/broadcast/usable answers are tags on the line's band, not a text card. The only text-led beats are the six narrated exam pins |
| A payoff delivered as a typed text card | The ticket is solved ON the line and the map: the gateway marker drops outside the PC's band (amber: it isn't the wrong number, v2), FrontDesk's marker drops in the same wrong block, the fixed mask redraws one whole band with all three markers inside, both pings run, and the ticket is stamped CLOSED ✓; Dana's "same switch" question comes back as her bubble and gets its ✓ (v2). The rule is one pill |
| A picture that contradicts the narration | The failed pings never reach R1 or the switch (the PC never sends; open b1); the reserved addresses are shown as the band's ends, not as two arbitrary dots, once their names are taught (hosts b2 calls them only "reserved"); the four 64-blocks in solve b6 are dashed what-ifs, since the clinic really is one /24; the ".90" neighbour is a dashed ghost that fades ("There just isn't one") |
| Analogies as text tables | The phone-number analogy is drawn: a number with an area-code box and a line box, two phones on a local call, a third through an exchange that turns into R1, arrows from "(555)" to "192.168.10" and from "867-5309" to "11", and the break drawn as the mask line sliding (mask b4–b5). The street address is two glyphs on one phrase |
| Labels on panel borders, chips over device labels | Every shared component has named lanes (Shared components): the LanMap's name and address rows, the AddressCard's label and value columns, the BlockLine's tag rows (phone tags stacked at y 580 / 606 so they never collide on a narrow band), the bit layouts' decimal lanes; the phone top lane holds one chip at a time. v2 fixed every placement the motion and phone reviews measured (LanMap's "internet" label, two-parts' decision box, reserved's band tag inside the band, the desktop tag lanes and marker stacking, solve's chip lane and readout, the phone solve layout). To lint at the first capture: For the build 3 |
| Red for success, colours meaning two things | Red only for faults (the failed pings, the failed path to the gateway, the wrong mask row once named; the gateway itself is amber, v2 motion M5); network bits are FILLED cells, never a layer colour (purple is layer 3 in 1.1's language); amber only for the line, the interesting octet, "≠" and the trap |
| A number written two ways on one screen | Each number has one form per screen: masks as "255.255.255.192", the octet's bits beside it only where the beat is about the bits; "2⁶ = 64" then "64 addresses"; "256 − 224 = 32" then "block size" |
| Spoken numbers split across subtitles (1.3) | Addresses and masks are words in SAY ("one ninety-two dot one sixty-eight…"), which phraseChunks keeps together; binary strings are never read digit by digit (v1.1: named by runs or place values); v2 ran the REAL phraseChunks over every SAY: 0 phone chunks over 72 characters, 0 spoken addresses or powers split (seven lines reworded, For the build 1) |
| Terms used before they're taught | Defined on first use: octet and dotted decimal (octets b1), network part / host part (two-parts b0), default gateway (two-parts b2, met in 1.1–1.2), subnet and subnet mask (mask b0; v2: "subnet" was used from minute one but defined only in scene 15, beginner S2), prefix length (mask b3), place value (place b1), host bits / h (hosts b0), usable (hosts b2), AND (and b1: "a device runs an AND", so the ear hears a thing, not the word "and"), interesting octet (and b5), network / broadcast address (reserved b1–b2), limited broadcast (reserved b4), block size (block b1), point-to-point (tiny b2, met in 1.6), loopback interface (tiny b3: "a virtual interface that stays up unless you shut it down", v2 SME S2: the learner shut it down in Lab 13). Forward names: "subnetting" (mask b5, "the whole trick behind subnetting" = next class), "reserved" (hosts b2 → reserved b0, said as a promise and kept) |
| Forward reference left hanging | hosts b2 "I'll show you which two are reserved in a few minutes" → reserved b0 "those two reserved addresses I promised you" (two scenes later, on screen as the chip "2ʰ − 2" returning); mask b2 "I'll show you why in a few minutes" → place b5 ("all eight bits on… two fifty-five"); octets b2 "in a few minutes you'll be able to" → place b3; tiny b1 / solve b6 point at Labs 20 and 21 "after next class" |
| No praise after think-moments / no half-time point | G1–G3 praise the method in three different wordings; the half-time point is spoken in and b0 at 51% of the words with a line that normalises struggle |
| Lab detail delivered in class | No Packet Tracer caveats in Part 1; Lab 20's routing-table line and Lab 21's too-big mask are named in one sentence each (v2: Lab 21's said accurately: the mask is wrong the other way, the gateway stays inside) |
| A homework that's thin or untrue | Part 1's homework is honest: pages 1–4, about forty minutes, the two page tools and the page checks; no labs follow video 1 (the path puts them after video 2), and the class plan says so ("Then the second class, with its pages and all three labs") |
| A title card reusing a lab's name | "Reading an IPv4 Address"; the labs are "What Kind of Address Is That?", "Carve the Block", "One Route for Four" |
| Chain arrows between labs that don't chain | Part 1's intro folds every later row, the labs included, into one summary row: no chain arrows at all. (Part 2's note: Lab 21 starts a new file, so a chain would be false between 20 and 21; Lab 22 opens Lab 18's file, not Lab 21's.) |
| A count never worked out on screen (1.6 round 1) | Every count is built on its words: 2⁶ = 64 counted by the cells running 0…63; 64 − 2 = 62 on the dot grid; 256 − 2 = 254 on the band; 2¹² − 2 = 4,094 and 2¹⁰ − 2 = 1,022 typed as spoken |
| A fix that stops short of the claim (1.6) | The fix names both halves: the mask fix puts the PC, FrontDesk and the gateway in one block, and both pings are shown working; the alternative fix (a gateway inside .65–.126) is offered only "if the clinic really had been split", and the rule covers both |
| Cue key reused in a scene; cue on the wrong occurrence | Checked by script: 0 duplicate keys, 0 missing cues, 0 order problems; every multi-occurrence cue checked by hand (the #2/#3/#4 cues: open ninety-two#2, map time#2, mask zero#2 / slash#2 / long#2, place two#2 / bit#3, to-binary eight#3, prefix twenty-six#2 / ninety-two#2 / forty-eight#2, hosts twenty-six#2 / thirty#2 / twenty-two#2 / formula#2, and zeros#2, and26 sixty-four#3, block thirty-two#3 / twenty-seven#2 / thirty-two#2 / AND#2 / sixty-four#4, big-block twenty#2 / sixteen#2 / broadcast#2, solve fails#2) |

## Motion plan check (counted, not estimated)
Method: scratchpad l17p1/plancheck.py (the 1.6 checker, half-time marker on `and`): every cue word's position in its
SAY (first occurrence, or #n, using `normWord`), whether it is found, duplicate keys per scene, cue order, and the
longest run of spoken words with no new event across each scene (beat tails joined to the next beat's head; pins
excluded; a scene's set counts as the first event). Target: **≤ 11 spoken words between new on-screen events** (≈ 3.8 s
at 175 wpm, ≈ 4.4 s at 150; under the 6 s stillness gate with margin). **v1 result: every cue word found, 0 duplicate
keys, 0 out-of-order cues, longest run ≤ 11 words in every scene; 3,859 words, 98 beats; 1,972 words (51%) precede
`and`.** **v1.1 re-run (after place b3, to-binary b3 / b5 and next1 b1 changed): every cue found, 0 duplicate
keys, 0 order problems, longest run ≤ 11 in every scene (place 11, to-binary 10, next1 9); 3,868 words, 98 beats;
1,981 words (51%) precede `and`.** **v2 re-run (after every review fix; scratchpad l17e1, the same plancheck.py): every
cue found, 0 duplicate keys, 0 order problems, longest run ≤ 11 in every scene; 4,003 words, 98 beats; 2,050 words (51%)
precede `and`. v3 re-run (after the confirmation round): every cue found, 0 duplicate keys, 0 order problems, longest
run ≤ 11 in every scene; 3,999 words, 98 beats; 2,044 words (51%) precede `and`; the three reworded SAYs (hosts b4,
block b4, next1 b1) and every other SAY re-run through phraseChunks: 0 over budget, longest phone chunk 72, 0 splits.
Subtitles (v2): the real `phraseChunks` (extracted unchanged from LessonAnims.js, l17e1/chunks.mjs) on every
SAY at phone 8 / 72 and desktop 9 / 90: 0 chunks over budget, longest phone chunk 72 characters, 0 spoken addresses or
powers split.**

| scene | longest run (words) | scene | longest run (words) |
|---|---|---|---|
| open | 11 | and | 11 |
| title | 8 (icons draw from frame 1) | and26 | 10 |
| map | 11 | reserved | 10 |
| plan | 11 | block | 11 |
| octets | 10 | big-block | 11 |
| two-parts | 11 | tiny | 11 |
| mask | 11 | solve | 11 |
| place | 11 | next1 | 9 |
| to-binary | 10 | homework1 | 11 |
| nine | 11 | | |
| prefix | 11 | | |
| hosts | 11 | | |

Continuous motion that also covers runs (not counted by the script, so not relied on): the values typing as they are
read (open b2, mask b1 / b3, prefix b1 / b4, and b4, reserved b0 / b4, tiny b1), the counters (mask b3, hosts b1,
to-binary), the AND cursor sweeps, the thinking ring in to-binary b4, the Pkt chips, the half-time progress bar.
Other motion rules: one main mover per beat; each scene's set drawn from its first frame (the LanMap, the empty cells,
the empty ladder, the BlockLine); in-scene stage changes fire on the beat's first cue word (mask b4's phone picture,
and b3's ladder swap, and26 b3's map, block b4's AND ladder); every transition dissolves; no camera moves; never a ✕
and a ✓ on one object at once (the mask row's red and the gateway row's amber outlines clear when the fix types; the ghost PCs' neutral ✕ belong
to ghosts that then fade).

**Number checks (Python `ipaddress`, scratchpad l17p1/checks.py; every address, mask, count and binary string in a
beat, the ready check and the quiz map):** 192.168.10.11/24 → 192.168.10.0, bcast .255, .1–.254, 254 ✓ ·
198.51.100.10/24 → 198.51.100.0 ✓ · 192.168.10.70/26 → .64, .127, .65–.126, 62 ✓ · .1, .10, .11, .12 /26 → .0/26
(.0–.63) ✓ · .1 not in .64/26 ✓ · .65 and .90 in .64/26 ✓ · .1, .11, .70 all in 192.168.10.0/24 ✓ ·
192.168.10.77/27 → .64, .95, .65–.94, 30 ✓ · 172.16.45.200/20 → 172.16.32.0, 172.16.47.255, .32.1–.47.254, 4,094 ✓ ·
172.16.32.255 and 172.16.33.0 inside it ✓ · 203.0.113.0/30 → .1–.2, bcast .3 ✓ · /31 → 2 addresses, both hosts ✓ ·
10.255.255.1/32 → one address ✓ · /26 = 255.255.255.192, /20 = 255.255.240.0, 255.255.248.0 = /21, .192 = /26 ✓ ·
the /24–/30 ladder (256/254, 128/126, 64/62, 32/30, 16/14, 8/6, 4/2) and /22 = 255.255.252.0, 1,024/1,022 ✓ · mask
octets {0, 128, 192, 224, 240, 248, 252, 254, 255} ✓ · 2¹ … 2¹² ✓ · binary: 192 = 11000000, 37 = 00100101, 168 =
10101000, 200 = 11001000, 172 = 10101100, 70 = 01000110, 11 = 00001011, 77 = 01001101, 224 = 11100000, 240 = 11110000,
10 = 00001010 ✓ · ANDs: 70 & 192 = 64, 11 & 192 = 0, 1 & 192 = 0, 77 & 224 = 64 ✓ · v2: 2⁰ … 2¹¹ (nine b3), "254 ÷ 2 =
127" (the hosts b4 wrong-instinct chip), 256 − 224 = 32 = the /27 mask's last one bit (block b5), .1 / .11 / .65 / .70 /
.90 against 192.168.10.64/26 and 192.168.10.0/24 (solve's window markers) ✓ · v3: "/25: 126" (2⁷ − 2) on the hosts b4 ghost ✓ · quiz map: 10.0.0.70/26 → .127,
192.168.5.32/27 → .33 first usable, 192.168.50.100/28 → .111, 172.16.40.140/26 → .128–.191, 10.20.37.5/21 →
10.20.39.255 ✓ · ready check: 192.168.10.150/27 → .128 / .159, 172.16.12.9/22 → 172.16.15.255, 192.168.10.130/26 →
.128–.191 (gateway .1 outside) ✓.

## Pronunciation watch-list (Part 1; the shared subnetting list is in "Shared sections")
Phonemize every entry IN CONTEXT (its whole sentence) before recording; add SPOKEN fixes only where the reading is wrong.
- **Binary named by runs** (v1.1; no digit-by-digit strings remain): place b3 "two ones, then six zeros", to-binary b3
  "ones under one twenty-eight, thirty-two and eight", b5 "So two hundred has ones under…": check "two ones" and "six
  zeros" read as counts and "ones" isn't swallowed.
- **This part's addresses:** "one ninety-two dot one sixty-eight dot ten dot seventy", "dot eleven", "dot seventy",
  "one ninety-eight dot fifty-one dot one hundred dot ten", "two oh three dot zero dot one one three dot zero" (1.3's
  reading), "ten dot two fifty-five dot two fifty-five dot one", "one seventy-two dot sixteen dot forty-five dot two
  hundred, slash twenty", "dot thirty-two dot two fifty-five", "dot thirty-three dot zero".
- **Prefixes and counts:** "slash thirties", "slash twenty-sixes" (solve b6), "slash thirty-one", "two to the sixth /
  eighth / fifth / tenth / twelfth", "two to the h" ("aitch"), "four thousand ninety-four", "one thousand twenty-four",
  "one thousand twenty-two", "sixty-three", "thirty-seven".
- **Words:** "ANDs", "ANDed" (and b3, b4: must read "ands", "anded", not letters), "octet", "dotted decimal",
  "math-heavy", "syslog", "Loopback zero", "FrontDesk's", "ExamRoom's", "R1's", "Dana's", "IPv4", "ISP", "WebHost",
  "scratch paper", "magic number"; v2 additions: "runs an AND" (and b1: AND must read "and", stressed, not "A N D"),
  "routers never pass it on", "stays up unless you shut it down", "Pause me", "the area code".
- **Short cue words that must be spoken clearly** (they drive events): "h" (hosts b0 twice), "oh" (tiny b1, inside
  "two oh three"), "zero" (several), "one" (and26 b2 "plus one").

## Component changes (shared components; every chapter's frames that use them must be re-checked)
**All three parts (v1.1, specified ONCE here; Parts 2 and 3 reference these numbers; v2 rewritten from every component
finding in the five reviews and the Parts 2 and 3 shared requests):**
1. **CC1 · lessons.js PATHS `also`** (Shared sections → learning path; the same block in all three files): a `pages`
   step may carry `also: [n, …]`; `classPlan()` labels it "Read pages 5–10 + 12" / "Read pages 11 + 13" and its `desc`
   lists the extra pages' headings; LearningPath.js marks the step done only when every listed page has been reached.
   With no `also`, nothing changes (re-check 1.1's and 1.4's chapter page 1 checklists anyway).
2. **CC2 · class-plan `doneSummary` (extended) and `laterSummary` (new)**, intro mode, all parts (reconciliation
   decision 3; no part sets intro `heights`):
   - `doneSummary { label, ticks }` (exists since 1.4): every row before today's video folds into ONE row: a ✓ icon,
     then the label's parts (split on " · ") in a line, each at 45% until its tick cue, then full with a purple ✓ and a
     small burst. **New:** parts that don't fit wrap onto further lines (greedy; a part never breaks inside).
   - `laterSummary { label, ticks, glyphs? }` (new): every row AFTER this part's block (from the next video to the quiz)
     folds into ONE row, drawn like a compact row: the row's dashed "later" outline, a small arrow icon, then the label's
     parts in a line at 45%, each lighting to full on its tick cue (no ✓: they are still to come). The row itself
     appears on its first tick's cue. `glyphs: [[partIndex, glyphKind, cue], …]`: 26-unit np-1-2 Glyphs inline after
     that part (30 apart), each popping on its cue (Part 1: the existing `tablet`, `tiers`, `nat`). Parts wrap like
     doneSummary's.
   - Both: desktop 40 tall for one line, + 26 per extra line (text 19 / 800 from x0 + 58 to the row's right edge − 16);
     phone 52 for one line, + 24 per extra line (19 / 800, same insets: ≈ 418 units of text). Part widths ≈ characters ×
     10.1 units, 50 units between parts (the ✓ or the light and the "·").
   - When the intro's rows total under 70% of the band (desktop 396, phone 522), the rows are centred vertically in it.
   - Per part: Part 1 laterSummary only (2 lines desktop, 3 phone; 174 / 228); Part 2 both, one line each (350 / 472);
     Part 3 doneSummary only (1 line desktop, 2 phone; 202 / 268). Table in Shared sections → class-plan intro.
3. **CC3 · class-plan homework `labPanel` without a lab** (Parts 1 and 3; v2): no new option is needed to draw it: the
   existing `labPanel` never reads `lab`, so `{ title, outlineCue, items, notes }` alone draws a practice checklist at its
   default geometry, quoted from teach.js's LabPanel (v3, motion N15 corrected the numbers): desktop panel y 338–512,
   title y 362, items in two columns (the first ⌈n/2⌉ left) at a 36 pitch from y 388, every other note joined into one
   footer line at y 388 + max(⌈n/2⌉, 3) × 36 (= 496); phone panel y 356–646, title y 384, items at a 31 pitch from
   y 416 and notes 27 apart after them (Part 1: five items 416 … 540, the note 571). **Two small changes:** (a) **auto-top
   (v3, motion N15):** the panel's top is `max(default, last row's bottom + 14)` with the title / first-item / bottom
   offsets kept relative to the top, so a panel never crosses a row (Part 3's phone panel moves to y 372–646, title 400,
   items 432 / 463 / 494 / 525, note 552); Part 1 is unchanged (its rows end at 260 / 278). (b) (shared request P3 R9): an item's or a note's text may be `{ d, p }` (desktop / phone text), like `rowDesc`, for an
   item too long for the phone column (≈ 44 characters at 19 units). Part 1 doesn't need it (every item ≤ 33
   characters). v1's `top` option is dropped (Part 1's two rows end at y 260; the default panel fits under them).
4. **CC4 · part-map `wrapItems` and `recaps`** (all three map and closing scenes):
   - `wrapItems: true` (desktop, three cards): an item wider than the card's text width wraps once, the second line
     indented to x + 42, later items move down one item pitch (36 units, or 27 when the card carries recap chips, the
     pitch teach.js already uses with a recap). Off by default (1.1 and 1.4's two-card maps unchanged).
   - The recap chips' y (teach.js counts `(items − 1) × 27`) must count WRAPPED lines too (v2, motion: a wrapped item
     otherwise pushes its last line under the first chip).
   - `recaps: [{ part, chips: [[text, cue], …] }, …]` (new, Part 3's map): recall chips inside more than one done part's
     card; `recap` stays the one-part form (Part 2's map). Desktop: chips under the card's ticked topics at a 27-unit
     pitch; when topics + chips don't fit the card (70 + title lines × 28 + 18 + (items + chips) × 27 > 372), the ticked
     topics fold into one line "✓ N topics" and the chips go under it (Part 2's card in Part 3's map: 6 items + 3 chips →
     fold; Part 1's card: 5 lines + 2 chips = 305, no fold). A chip holds ≤ 19 characters on a 277-unit desktop card
     (the chip rect is characters × 19 × 0.56 + 40 from x + 18; motion M10); Part 3's chips (shared request P3 R10) are
     'read one address' · 'network, broadcast' and 'carve into subnets' · 'summarize blocks' · 'special ranges'. Phone:
     each chip replaces its compact card's line in turn (the 1.4 behaviour), per card.
5. **CC5 · Glyph and StoryGlyph kinds** (adding kinds changes no existing frame; v2, motion S8 + shared request P2 R5:
   reuse first). Reused, no change: np-1-2 Glyph `tablet`, `tiers` (Part 1's v1 `vlsm`), `nat` (Part 1's v1 `merge`),
   `deskphone` (Part 1's v1 StoryGlyph `phone`), `tower` (Part 1's v1 `exchange`); np-1-6 StoryGlyph `loop` (Part 1's v1
   `loopback`), `building`, `car` (Part 2's ParkingLot), `prompt` (Part 2's v1 `code`). **New kinds:** np-1-6
   StoryGlyph `pencil` and `paper` (Part 1: a scratch-paper corner with a handwritten text prop); np-1-2 Glyph `router`
   (a circle with four arrows), `mask` (a small "/n" tag), `printer`, `cardreader` (a small card-payment reader; Part 2's
   v1 `terminal`) (Part 2).
6. **CC6 · classPlan() short lab names end at the first "?" too** (reconciliation decision 6): a lab's short name is its
   title up to the first ":" or up to and including the first "?", whichever comes first. Used by the class-plan rows,
   LessonPlayer's lab card header and the end screen's homework list. Lab 20 → "What Kind of Address Is That?" (29
   characters). The four other titles with a "?" (Lab 44 "What Can We Afford to Lose?", Lab 57 "Who Hands Out the
   Addresses?", Lab 66 "Why Is That Port Dark?", Lab 71 "Where Is the Bottleneck?") all END with it, so their short
   names don't change (v2, SME S15: v1 said Lab 44 was the only one). Re-check every chapter's lab labels once.
7. **CC7 · lessons.js registration:** `'1.7': [{ ...LESSON_NP_1_7, audio: AUDIO_NP_1_7 }, { …1_7B }, { …1_7C }]`, each
   with `draft: true` until it ships, `partTitle`s "Reading an IPv4 address", "Carving, combining, and special
   addresses", "Subnetting workout"; `CHAPTER_1_7_MAP` exported from ch-1-7-lesson.js. LessonPlayer.js imports
   np-1-7a.js … np-1-7g.js and np-1-7w.js (they import np-1-7.js).
8. **CC8 · No change** to TicketCard, DockChip, DanaBubble, RowTable, LabStrip, title-icons, the BrightMap (1.7 uses its
   own LanMap so 1.6's frames are untouched). v2: Part 1 no longer asks DockChip for an amber substring (mask b5's
   ".192" is plain text, motion S3); Part 2's loopback tickets, which needed custom stamps and line colours (motion
   M27), are Part 2's own TicketRows drawing in np-1-7d.js, so TicketCard stays as it is.
9. **CC9 · class-plan homework `footNote`** (new, v2, shared request P2 R1; Part 2 homework b3): `footNote { d: text, p:
   [line1, line2], cue, glowCue }`, off by default (nothing drawn when unset). Text 19 / 600 `--text-primary`, typed on
   `cue` (1.0 s), a soft glow on `glowCue`. Desktop one line start-anchored at x 64, baseline y 500; phone up to two lines
   start-anchored at x 40, baselines y 552 / 578. It is not drawn when a `labPanel` is set (the two share the space under
   the rows). Generic: any homework that hands files on to later chapters.
**Part-specific changes stay in their own files:** Part 2's title-icons `pLines` and Whiteboard deck WB_DECK_17B. (v2:
v1.1's "Part 3's class-plan `heights` in HOMEWORK mode" is dropped: Part 3 now uses CC3's labPanel under its three rows,
shared request P3 R9.)

## New components (build risk and what each reuses)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| bitGeo + BitCells (shared) | octets, mask, place, to-binary, nine, prefix, hosts, and, and26, reserved, block (+ Part 2 borrow, vlsm-why, classes; Part 3 open, p2, p4) | **Medium-high** | the backbone of all three parts: four layouts (`row32`, `stack32`, `big8`, `row16`/`row8`), typing, fill sweeps, cursor, per-cell states, place values, sums, the v2 label anchoring. Lint every layout alone, desktop + phone, with the longest decimals and every state on; mono digit widths checked at 20 / 22 / 28 / 34 |
| MaskLine (shared) | mask, prefix, (Parts 2–3) | Medium | a divider that slides cell by cell; on `stack32` it changes from a horizontal line between rows (byte boundary) to a vertical segment in a row; brackets and pills |
| AndLadder (shared) | and, and26, block (+ Part 2 summarize, not-clean: N rows, ghosts, divider, brackets) | Medium | bit rows only (v2), the sweeping cursor writing result bits (≤ 1.6 s), rule chips, the phone row16 grouped by octet |
| DecLadder (shared, v2 split) | and b3–b5 | Low | four octet boxes per row, "↓ same" / "→ 0", `eq` |
| BlockLine core + NumberLine / PlanBar / SplitBar (shared, v2 split) | reserved, block, big-block, solve (+ Part 2's plan bar, combs, class ruler, vertical phone bar; Part 3's windows, split bars, pieces, candidate) | **High** for the family, **Medium** per piece once split | build the core first (`blockGeo`, baseline, ticks, labels, band, stacking markers, two-lane desktop tags, phone stacked tags, usable), lint it with Part 1's four scenes, freeze it, then each wrapper alone. Lint cases: block b2's 100-unit band, big-block's 50-unit band with "172.16.32.0" / "172.16.47.255", solve's window 0–128 with .1 / .11 and .65 / .70, Part 3's `at.y` 340 / 350 |
| AddressCard (shared) | open, solve | Low | rows + strike-and-retype fix + fault / warn outlines + badges; the phone `compact` strip (v2) |
| LanMap (shared) | open, two-parts, and, and26, reserved, solve | Medium | np-1-6 `Dev` / `Link` / `Lt` / `Hull` + np-1-2 `Pkt`; `full`, `mini` and `center` layouts, `shift`, pings with stops, ghost and laptop slots, hull; lint the phone `full` layout first (four devices at 130 apart, labels ≥ 19) and the "internet" label left of the cloud |
| MaskLadder, PowRow (shared) | nine (+ Part 3: MaskLadder `row`, PowRow `n1: 16`) | Low | |
| AddrGrid (shared; v2: dots, cells, slots) | hosts (+ Part 2 cidr, Part 3 p1) | Low–medium | one grid, three kinds; Part 1's dot kind linted first and frozen |
| AddrTiles, PowLadder, BitStrip, LookAlikes, StepList (shared; no Part 1 scene) | Part 2 open, borrow, classes, private, scenarios, two-questions, vlsm-why, final; Part 3 toolkit, p1–p4, p7, p8, quickref | Low–medium | four tiles + pill (split tile, value cross-fade); a power-search table; 32 digit-less boxes with sliding dividers, shade and outline; pair rows / pair cards; a numbered typed list |
| PhoneCard (np-1-7a, scene-only) | mask b4–b5 | Medium | the phone number, two boxes, three `deskphone` Glyphs, the `tower` → router cross-fade, arrows to the address; the only analogy picture |
| `ticket-open` / `ticket-solve` | open, solve | Medium | LanMap + AddressCard + TicketCard (dock and CLOSED stamp) + BlockLine (solve's window line and readout; the phone layout with the mini map and the compact card) |
| `addr-bits`, `two-parts`, `mask-line` | octets, two-parts, mask | Medium | BitCells layouts, the gaps opening, the panel rows with "=" / "≠", two-parts' decision box |
| `bit-place`, `to-binary`, `mask-nine`, `prefix-mask`, `host-count` | place … hosts | Low–Medium | BitCells `big8` with cursor, counter and log; MaskLadder; PowRow; RowTable; AddrGrid |
| `and-ladder` | and, and26 | Medium | AndLadder + DecLadder, LanMap mini, results list, two side-by-side ladders with one shared label column |
| `reserved-ends`, `block-size`, `block-third`, `tiny-blocks` | reserved … tiny | Medium | BlockLine states; the four-cell /30 strip with cells sliding to the link ends; the `loop` ring |

Suggested build order: bitGeo + BitCells, the BlockLine core then NumberLine (Part 1's needs), AndLadder, DecLadder,
LanMap, AddressCard, MaskLine, AddrTiles, MaskLadder / PowRow / PowLadder / BitStrip / AddrGrid / LookAlikes / StepList,
PlanBar and SplitBar (each linted alone, desktop + phone, with the longest text any part gives it) → CC1–CC6, CC9 →
Part 1's np-1-7a.js / np-1-7b.js, Part 2's np-1-7c.js / np-1-7d.js, Part 3's np-1-7w.js then np-1-7e.js / f / g in
parallel. np-1-7.js is built and linted first and its API frozen before any part's scenes start.

## For the build (checks the plan can't settle)
1. **phraseChunks on every SAY** (desktop 9 / 90, phone 8 / 72): done in v2 with the REAL function (extracted unchanged
   from LessonAnims.js lines 96–155; scratchpad l17e1/chunks.mjs): 0 chunks over budget, longest phone chunk 72, 0
   spoken addresses or powers split. Re-run it on any SAY changed after this plan (a comma does NOT fix an over-long
   number run: the splitter glues tails of ≤ 3 words back on and moves a cut to the end of a number run; reword
   instead, as v2 did in two-parts b1, prefix b4, reserved b4, block b0 / b3, big-block b0 / b4 and solve b0).
2. **Superscripts:** check the app font draws "ʰ" (U+02B0) and ⁰–⁹ at 20–28 units on desktop and phone; if not, BitCells
   and the formula chips draw exponents as a raised tspan at 0.7 size.
3. **First preview capture, lint these first:** LanMap `full` on the phone (cloud y 96, devices y 326, names y 370,
   addresses y 394, the ghost's ".90" at (440, 268), "internet" left of the cloud) and open b0's centred map; BlockLine
   on the phone with block 32 (tags stacked y 580 / 606, usable 632) and big-block's window 0–64; the desktop two-lane
   tags on block b2's 100-unit band and big-block's 50-unit band; solve's desktop window line (.1 / .11 stacked, the
   readout at y 492 / 514) and its phone layout (mini map, compact card, window 0–128); MaskLine on `stack32` for /24
   (between rows) and /26 (inside row 4); (v3) big-block b2 desktop with the octetLabel at (880, 464) and the bcTag at
   y 490 (motion N1), and PlanBar `segs` + `window` + `candidate` together (Part 3 p10's zoom, Part 2 boundaries b8;
   motion S16); and's phone blocks at 200 / 360 with the extended tag lines (phone N1); the DecLadder boxes on the phone (84 wide, "198" mono 22) and and b3's results
   list (≤ 24 characters); and's phone bit ladder grouped by octet; the three-card part-map with `wrapItems` (desktop);
   the homework's labPanel under two rows on both layouts.
4. **Class-plan and path changes** (CC1, CC2, CC6): verify `classPlan()` with the 1.7 PATHS gives the 10 rows for each
   part, that each intro draws the summaries and heights in Shared sections → class-plan intro (174 / 228 centred, 350 /
   472, 202 / 268 centred), and that Lab 20's row and card read "What Kind of Address Is That?".
5. **R1's Loopback0 in brightwater-1-6-map.pkt:** verified in the lab file (alignment item A9: created in Lab 13, left
   up, never removed along the chain to Lab 20). Still glance at the saved .pkt when Lab 20 is next run.
6. **Scene files:** decided (Scenes → Files): Part 1 np-1-7a/b, Part 2 np-1-7c/d, Part 3 np-1-7w + e/f/g.
7. **Alignment:** A7, A10 and A11 must land in the same commit as the videos that speak them (Part 2 boundaries b8,
   Part 3 p10; Part 2 summarize / not-clean). A4's wording is the SME's (settled v2).
8. **Code the plan assumes exists (checked in teach.js, v2):** part-map `tags` with `out`, `brightenCues`, `aside`;
   class-plan `pagesDesc`, `pagesPulse` (ONE object), `rowPulse`, `rowGlyphs` (np-1-2 Glyph kinds), `previewRows`,
   `labPanel` (no `lab` read); StoryGlyph `building`, `loop`, `stopwatch`; Glyph `tablet`, `tiers`, `nat`, `deskphone`,
   `tower`. New code: CC1, CC2, CC3's `{ d, p }` texts, CC4, CC5's six new kinds, CC6, CC9, and np-1-7.js.

## Notes for Parts 2 and 3 (decisions made here; v1.1, updated v2)
- Part 1 DEFINES (Parts 2 and 3 use, never re-teach): octet, dotted decimal, network/host part, subnet (mask b0, v2),
  subnet mask, prefix length, host bits **h** and 2ʰ − 2, the AND, **interesting octet**, **block size** (= 256 − the interesting octet;
  "the magic number" named once, and "the value of the mask's last one bit", v2), network / broadcast / usable /
  limited broadcast ("routers never pass it on", v2), /30 /31 /32 (with R1–ISP
  203.0.113.0/30 and R1's Loopback0 10.255.255.1/32). Part 2 defines b and 2ᵇ, boundary, VLSM, summarization, RFC1918,
  APIPA / link-local, localhost; Part 3 only reviews. Checked v1.1: no part uses a term before the part that defines
  it (Part 1 names "subnetting" only as "moving the line", mask b5).
- Cross-references that point at real beats (checked v1.1): Part 2 open b0 "Last class, you learned to read one
  address" (Part 1 octets → solve); Part 2 borrow b4 builds the four /26s Part 1 solve b6 drew as dashed what-ifs (a
  callback, not a dissolve: they are different videos); Part 2 classes b7 "last class's address … dot seventy-seven"
  (Part 1 block); Part 2 scenarios b0 "Scenario two was last class's opening ticket" (Part 1 open); Part 3 toolkit b4
  "the interesting octet from part one" (Part 1 and b5); Part 3 p3 b4 "a range you met in part two" (Part 2 private);
  Part 3 p9 b4 "three routes, as part two showed" (Part 2 not-clean b2); Part 3 p10 b0 "you placed this one in part two"
  (Part 2 boundaries b8).
- Part 1 already answers several items tagged to later pages (Quiz map): QUIZ 3 (/28 for 14 hosts), QUIZ 18 (block 64),
  QUIZ 23 (10.20.37.5/21), QUIZ 26 (valid masks via the nine values), and the subnetting ordering check (v2: quiz numbers
  corrected, SME S14). Part 3's cold
  open (10.20.37.5/21) relies on big-block's "count in the third octet".
- The map, the learning path, the class-plan intro, the cue-key and spoken-number conventions, the pronunciation list,
  the shared components and the component changes are in this file and apply to all three parts.
- The ticket device is "the new PC" (192.168.10.70); nothing else in the chapter or labs uses .70, so Parts 2–3 don't
  give it to another device.
- v2 vocabulary Parts 2 and 3 inherit: Lab 21's break is "a mask that's too big" (the PC thinks its network is bigger
  than it is; the gateway stays inside), never "breaks the gateway rule"; Lab 22 "covers four networks with one route"
  (HQ had one route to North before it), never "four routes into one"; "bigger blocks", never "bigger prefixes", for
  /8–/23.

## Self-check against the build rules (docs/video-build-standard.md)
**Teaching**
- [x] Every major idea: what → how step by step → a Brightwater example → a second example or angle → why it matters.
  Address/octets (FrontDesk; 32 bits → four octets; "you've seen it since Lab 1"); network/host (FrontDesk vs ExamRoom vs
  WebHost; why: the local-or-remote decision, two-parts b2–b3); mask (/24 on the clinic; the /26 line move; phone
  analogy + where it breaks); binary (192, 37, 255; 168 then 200); nine values (+ rebuild + powers of two); prefix (/26,
  /20, /21, .192); hosts (/26, the ladder, /22); AND (.11 vs .12 vs WebHost; then /26 .11 vs .70); reserved (the clinic
  /24 + R1's routing line + limited broadcast); block (.77/27 + the AND check; 172.16.45.200/20 + the trap); /30–/32 (R1–
  ISP, /31 what-if, Loopback0). Why it matters: the ticket (job), six exam pins (exam).
- [x] Teacher voice: first person, mix-ups named first, what to memorize with an aid and what can wait, check-ins,
  three spoken guesses answered in the next beat with praise (Predicts).
- [x] Class framing: part-map (3 parts), class-plan intro, homework with every row; Part 1 has no lab rows, so no lab
  number/file/time is owed in its homework (Class plan rows explains why and where Part 2 gives them).
- [x] Facts match the chapter and labs (Addresses and names; "Chapter and lab alignment (all three parts)" lists A1–A14
  for the chapter-alignment pass, A7 / A10 / A11 marked MUST).
**Said → shown**
- [x] Every number, term and step has a cue and a picture (SHOW lists); "the one question" / "here's the answer" style
  payoffs are drawn (solve b2–b5: the gateway marker, Dana's bubble answered, both pings, CLOSED); the analogy is
  drawn; every v2 sentence change has its own cue and picture (Review log → v2).
- [x] Nothing appears before its word (cues on the naming word; values type as read). Sequences inside a beat have
  durations (typing ≤ 1.6 s, sweeps ≤ 1.2 s, the counter ≈ 2 s, the Pkt chips 1.2 s).
**Motion**
- [x] One main mover per beat; sets drawn from frame 1; ≤ 11 words between events in every scene (script); red faults
  only, amber for change/trap, no layer colours; dissolves.
**Phone**
- [x] Designed first: `stack32` / `big8` / `row8` layouts, label floors (≥ 19), the top lane one chip at a time,
  stacked BlockLine tags, the LanMap phone layout, phone-specific text (two-line sums, "addresses" column instead of
  masks in the HostLadder, solve's mini map + compact card + window 0–128, big-block's window 0–64, and's bits grouped
  by octet), every phone subtitle chunk ≤ 72 characters (real phraseChunks, v2). No half-empty frames: the homework's practice panel fills the lower
  half; the plan scene's three rows are centred in the band (CC2).
**Marks**
- [x] None planned (every sentence has its own event); if the stillness scan finds a gap, marks follow the 3-mark rule.
**Cues and timing**
- [x] Scene-scoped keys, 0 duplicates (script); sfx point at cue keys (`pop`, `buzz`, `tick`, `chime`, `thud`); every
  predict answered aloud in the next beat.
**Homework hand-off**
- [x] The pages row and the practice panel say what to do and for how long; the labs' numbers, names, start files and
  times are owed by Part 2's homework (no lab follows video 1); Labs 20 and 21 are pointed to where their ideas are
  taught (tiny b1, solve b6).
- Fixed during the self-check: 18 duplicate cue keys and 2 cue-order slips (renamed with →keys; open b2's mask cue now
  ninety-two#2; block b4's AND is AND#2, because "and" is the same normalised word); 30 runs of 12–31 words without
  an event (each now has a named event, typically the value typing as it is read or a tag on the spoken term); hosts b3's
  twenty-six cue fired on "one twenty-six" (now twenty-six#2).

## Review log
**DRAFT v1 (2026-12-18).** Written from pages 1–4 of ch-1-7.js and its Scenario 2, ch-1-7-practice.js (pretest 5,
checks for the four pages, quiz items mapped above), objectives.js (1.7), Labs 20–22 in network-plus-guide.js, the 1.7
section of docs/network-plus-video-plan.md, docs/video-build-standard.md, docs/video-review-panel.md, and the 1.4 / 1.6
plans as models. Every number checked with Python `ipaddress` (l17p1/checks.py); cues, keys and stillness runs checked
with l17p1/plancheck.py (0 problems). Holds the shared sections for Parts 2 and 3. Awaiting the five-reviewer plan review
(stage 2).

**Reconciliation (v1.1, 2026-12-18).** The three DRAFT v1 plans made into one game plan (the reconciliation decisions
1–11 in Shared sections). In this file: status DRAFT v1.1; the intro lists the shared sections; **"Chapter and lab alignment (all three
parts)"** replaces "Chapter text alignment" (A1–A9 with file, line, problem and exact replacement text, gathered from
all three plans and the planners' notes, plus V1–V8 video-only choices; none applied); a **Files** table for all three
parts (np-1-7.js shared; np-1-7a/b Part 1; np-1-7c/d Part 2; np-1-7w + e/f/g Part 3); the **cue-key convention for all
three parts** (explicit keys in the lesson file, a new key per beat per scene; plan defaults: word for Parts 1–2,
word + beat for Part 3; every file re-checked, 0 duplicates); one cell convention (filled = network, open = host,
dashed = empty slot); the map: Part 2's items in teaching order, the same map mechanics for all three parts (`wrapItems`,
`recap`/`recaps`, item-order cues); the learning path marked as copied verbatim into Parts 2 and 3; the **class-plan
intro** rewritten for `doneSummary` + `laterSummary` with every part's fit (174 / 228 centred, 350 / 472, 202 / 268
centred), v1's `foldLabs` dropped; the spoken-number conventions (binary never digit by digit; superscripts incl. ᵇ; red
only for faults); **"Shared components (np-1-7.js) — reconciled"** replaces "Shared drawings": one props spec each for
bitGeo, BitCells, MaskLine, AndLadder, BlockLine (+ blockGeo; the union of all three parts' states), AddrTiles,
AddressCard, LanMap (+ `center` layout and `tablet` node for Part 2's apipa), PowRow (+ `n1: 16`, `strip`), MaskLadder
(+ `layout: 'row'`), PowLadder, BitStrip, AddrGrid, with the merges listed at its top; **Component changes** renumbered
CC1–CC8 for all three parts (CC2 the summaries, CC4 `wrapItems` + `recaps`, CC5 every new Glyph kind, CC6 lab short
names end at "?"); New components, For the build (4–8) and Notes for Parts 2 and 3 updated (term order and every
cross-reference checked). **Narration touched:** place b3 ("Take an octet that starts with two ones, then six zeros",
cues «ones», «zeros» added), to-binary b3 ("So the row has ones under one twenty-eight, thirty-two and eight, and zeros
everywhere else"; «row→done», «zeros→zs3», «sixty-eight→ok») and b5 ("So two hundred has ones under one twenty-eight,
sixty-four and eight"; «hundred→res», «ones→o5»), all for reconciliation decision 11 (no binary read digit by digit); next1 b1 (Part 2's
topics named in the new item order: "…size each piece to fit, meet the old classes, combine blocks into one route, and
then the special addresses…"), reconciliation decision 5. The plan scene's narration is unchanged (its cues now light the later
summary's parts and inline glyphs). Every number touched re-checked with ipaddress (none changed in this file).

**DRAFT v2 — all five plan reviews applied (2026-12-18).** Reviews: /tmp/lesson-review/plan-1-7/review-{sme,teacher,
beginner,motion,phone}.md (all graded GOOD). Every number changed or added was re-checked with Python `ipaddress`;
cues, keys and stillness with l17p1/plancheck.py (0 problems, longest run ≤ 11 in every scene, 4,003 words, 98 beats,
21 scenes, ≈ 25 min recorded); every SAY through the real `phraseChunks` (0 phone chunks over 72 characters, 0 spoken
addresses or powers split). Parts 2 and 3's shared requests (scratchpad l17/shared-requests-p2.md R1–R6,
-p3.md R1–R10) were all merged; the answers are appended to those files.

MUST-FIX, by reviewer and id → what changed:
- **SME M1** (Part 2 not-clean "shortest") → new alignment **A11** (ch-1-7.js line 288); Part 2's SAY is Part 2's file.
- **SME M2** hosts b4 "bigger prefixes" → "The bigger blocks in page three's table don't need memorizing".
- **SME M3** Lab 22's "too-short /23" → new alignment **A10** (MUST).
- **SME M4** Part 3 p10 b1 → Part 3's file; optional chapter follow-up **A12**.
- **SME M5** solve b6 → "you'll get the mask wrong the other way on purpose: a mask that's too big, so the PC thinks its
  network is bigger than it really is. You'll watch what still works." (chip "Lab 21 · mask too big: /24 on a /26").
- **Teacher M2** solve b4 → Dana's question answered ("Sharing a switch doesn't help: the PC makes that choice before
  anything leaves it"), her bubble returns and gets a ✓, a "local? no → gateway" tag at the new PC.
- **Teacher M3** hosts b4 → "each step down the table halves the total addresses, two fifty-six, one twenty-eight,
  sixty-four, and usable is always that total minus two. Halve the total, never the usable number." + a neutral-✕ ghost
  "254 ÷ 2 = 127" on «never» (merged with SME M2 and beginner M4; "total addresses" instead of the teacher's "block",
  because "block" isn't defined until scene 16). Teacher M1 / M4 → Parts 2 / 3.
- **Beginner M2** solve b6 "too big" → kept the words "too big" (Lab 69's step title "A mask that's too big" uses them, and A1
  makes page 1 say them; v3 correction, beginner confirm: v2 wrongly credited Lab 21 step 5, whose title is "Break it
  with the wrong mask") but said what they mean ("so the PC thinks its network is bigger than it really is"); the
  beginner's "too short" was not used because "too short" is Part 2's word for a summary prefix, and a beginner on a
  phone would then meet one word for two different mistakes. Beginner M4 = hosts b4 above. M5 (A7 must land) → A7
  marked MUST in the alignment list and For the build 7. M1 / M3 → Parts 3 / 2.
- **Motion** (Part 1 + shared): M2 `at.y` = baseline = strip bottom, one meaning, stated in the BlockLine core · M3
  desktop netTag / bcTag in two lanes with leaders (spec; block b2, big-block b2) · M4 reserved: band tag inside the
  band, the cluster pin dropped, "in use" carried by the mini map's tags · M5 solve: the gateway marker and card row are
  AMBER, red only for the failed path and (b5) the mask; colour rule updated · M6 BitCells `label` anchoring (spec) · M8
  two-parts b2: the decision is a box on the card side (desktop (740, 392 / 428 / 464); phone the panel region) · M9
  LanMap "internet" label left of the cloud · M11 homework: "About 40 min" is the first `pagesDesc` part (rowDesc /
  subCues dropped) · M12 and26: one shared label column at x 140, ladders x 150–498 / 538–886 · M13 solve habit chip
  "gateway inside the block?" in a chip lane at x 618 · M14 marker stacking on desktop too (spec; solve) · M15
  big-block b4: the usable bracket fades on «trap» · M16 and b3: «local» clears the bit ladder, rule chips and tags,
  «FrontDesk#2» draws the DecLadder · M17 hosts: chip (80, 470), phone grid y 380–590 with side tags, HostLadder phone
  columns · M18 place b3: the phone paper fades on «adding» · M19 prefix b0: phone brace + top-lane text · M21 AndLadder
  summarize phone cells 40 from x 150 (spec) · M29 SplitBar `extra` on desktop (spec) · M34 open b0: the map drawn
  centred (LanMap `shift`) until «ticket». M10 (Part 3 chips) → CC4 text; M20 → spec `big8` overrides for Part 2; M1,
  M7, M22–M28, M30–M33 → Parts 2 / 3.
- **Phone** (Part 1 + shared): M3 big-block phone `window: [0, 64]` + "… 256" stub · M4 solve phone: LanMap `mini`,
  AddressCard `compact` strip y 300–400, BlockLine window 0–128 (widened to 0–256 in b5), top lane one chip at a time ·
  M5 and: phone bit rows grouped by octet (spec + Set) · M10b homework time drawn (as motion M11) · M12 hosts phone
  chips ≤ y 626 · M13 reserved phone: "host bits" label above its row, netTag one line, band tag inside the band · M14
  hosts phone left lane for "h = 6" / "62 usable" · M16 subtitles: two-parts b1, prefix b4, reserved b4, block b0, big-
  block b0 and solve b0 use the reviewer's tested rewrites; block b0's mask became "three octets of two fifty-five, then
  two twenty-four" (the reviewer's version still had a 73-character chunk); block b3's power split fixed ("Five host
  bits: two to the fifth, minus two, thirty."); big-block b4's split address (not in the reviewer's table) reworded.
  M1, M2, M6–M9, M11 → Parts 2 / 3 (M2's `at.y` in the shared spec).

SHOULD-FIX applied: SME S1 (solve b3 + A4 text), S2 (tiny b3 "stays up unless you shut it down" + A13), S4 (plan b1
"cover four networks with one route"), S7 (reserved b4 "routers never pass it on" + a copy stopping at R1), S10 (A2 "one
piece"), S11 (mask b5 "In a number like this" + A14), S12 (place b2 "the numbers you'll use on every page"), S14 (quiz
map, A5, A7 renumbered), S15 (A8, CC6), CHECK (reserved hides the new PC) · Teacher S3 (prefix b1, the 192 double job),
S4 (nine b3, powers = place values, PowRow 2⁰ … 2¹¹), S5 (to-binary b4 "Pause me if you'd like a moment"), NICE block b1
("Each subnet is one block of thirty-two addresses") · Beginner S1 (and b1 "runs an AND"), S2 (subnet defined in mask
b0), S3 (prefix b3), S4 (mask b1 "the address bit in the same position"), S5 (reserved b4 "this device"), S11 (block b5
"the value of the mask's last one bit") · Motion S1 (map: two tags), S2 (pk2b → brightenCues), S3 (no amber in DockChip),
S8 (no new Glyph kinds for Part 1; CC5), S9 / S10 (component merges and splits), S11 (mask b1 tags on their words), S12
(open b2, and26 b3), S13 (nine phone), S14 (nine b3 ladder to 0), S15 (to-binary pill y 180, hint end-anchored),
S16 (block b4 pills fade), S17 (LanMap laptop slot), S18 (HostLadder spec, formula chip in the top lane), S19 (and26
phone one-line chips), S32 (endTags `lane`), S36 (MaskLadder cell size), S37 (PowRow box width); per-scene notes (octets
phone x 80, open pencil, mask phone order, place "+128" y 336, prefix b3 counter, tiny y values, solve rule pill y 500,
the dock chip shortened to "Ticket · mask .192 · ½") · Phone SHOULDs for Part 1 (open pencil (380, 460), two-parts
what-if path ending at the cloud's edge, mask b4 phone order, mask b5 mini brackets, prefix phone tags, reserved b4
phone, tiny phone positions, block b3 power split).

SHOULD-FIX skipped or changed, and why:
- Motion S4 ("a `building` StoryGlyph doesn't exist"): it does (np-1-6.js StoryGlyph kinds include `building`). The
  homework now uses a `tiers` rowGlyph instead anyway, because class-plan `rowGlyphs` take np-1-2 Glyph kinds only.
- Phone M13's band tag end-anchored at (500, 460): motion M4's "inside the band" used instead (both layouts, and it
  frees both corners the two reviewers found crowded).
- Phone S (a central phraseChunks fix treating "two to the <word>" as one number run): not done here: it changes every
  lesson's subtitles; the one Part 1 power split is reworded instead. Left as a possible code change for a later session.
- Teacher M3's exact wording ("halves the block"): changed to "halves the total addresses" (see above).
- The tiny b3 phone "from 1.4" chip goes to the top lane, not the phone reviewer's (130, 280), which overlapped the
  "10.255.255.1" line at y 264.
- Motion S3 / CC8: no DockChip amber; ".192" in the dock chip is plain text (the plan changed, not the code).
- Motion CC3 `top`: dropped; the default labPanel fits under Part 1's two homework rows.

Shared spec rewritten (Shared components → v2): BlockLine = core + NumberLine / PlanBar / SplitBar; AndLadder (bits)
and DecLadder; AddrGrid absorbs WasteGrid and SlotBox; LookAlikes absorbs PairList; StepList shared; AddressCard `warn` +
`compact`; LanMap `shift`, `laptop`, the "internet" label; PowRow / MaskLadder / HostLadder cleaned. CC list rewritten:
CC3 is the existing labPanel (+ `{ d, p }` texts), CC4 counts wrapped lines and quotes Part 3's chips, CC5 reuses five
existing kinds and adds six, CC6's check corrected, CC8 includes TicketCard (unchanged), new CC9 `footNote` (Part 2).
Alignment: A2 / A4 / A5 / A7 / A8 corrected, A10–A14 added (A7, A10, A11 MUST). Reconciliation decision 11 now states
the label exception for short memorised bit patterns; decisions 12 (component shape) and 13 (subtitles) added.
Read-only check of Parts 2 and 3 after the merge: every shared name they use exists in this spec, with one mismatch:
Part 3's v2 file calls the shared pair component **PairList** (`layout: 'cards'`); this spec (and Part 2) call it
**LookAlikes**. Answered in shared-requests-p3.md; the build follows this spec. Resolved: Part 3's file now says LookAlikes throughout.
Awaiting: APPROVED once the panel signs off on the three v2 plans.

**Confirmation round + v3 (2026-12-18) — APPROVED.** Files: /tmp/lesson-review/plan-1-7/confirm-{sme,teacher,beginner,
motion,phone}.md. Verdicts: **SME APPROVE WITH CHANGES** (doc-only), **Teacher APPROVE WITH CHANGES** (its three required
changes are in Parts 2 and 3), **Beginner APPROVE** (55 / 55, no required changes), **Motion APPROVE WITH CHANGES** (17
local SHOW / spec edits, no narration), **Phone APPROVE WITH CHANGES** (22 local edits, N1–N7 in Part 1). Re-checked
after v3: plancheck 0 problems (3,999 words, 98 beats, longest run ≤ 11), the real phraseChunks on every SAY (0 over 72,
0 splits; the three reworded SAYs match the phone reviewer's tested chunks), `ipaddress` on the one new number ("/25:
126").

Required items that concern Part 1 or the shared sections → what changed:
- **SME 1** V5 → "Q23, Q24, Q27 and Q28". **SME 3** V8 → "not-clean b3". (SME 2 and 4 are Parts 2 / 3.)
- **Motion N1** BlockLine spec: the desktop `octetLabel` default is END-anchored at (x1, `at.y + 64`) = (880, at.y + 64)
  by default; added to the lint list. **N2** prefix b2: «twenty» clears b0's equation and b1's mask; "the odd octet"
  moves to (480, 320); the /20 mask types in the full-mask slot; b3's «back» clears only b2's lines. **N3** reserved b1:
  «routing» fades b0's (680, 266) chip. **N4** hosts b4: the ghost at desktop end-anchored (900, 440). **N13** place b4:
  the "192.168.10.x" chip at desktop end-anchored (920, 176). **N15** CC3: labPanel auto-top `max(default, last row
  bottom + 14)`, and the quoted geometry corrected to teach.js's (Part 1's phone note at y 571, not 567; Part 3's panel
  372–646). N5–N12, N14, N16, N17 are Parts 2 / 3.
- **Phone N1** `and` phone: block 2 at y 360 / 404 / 448 (blocks 160 apart), the keep / zero tags typed onto each block's
  tag line (y 186 / 346); spec updated. **N2** LanMap `mini` gets a ghost slot (= the laptop slot; phone (420, 150),
  ".90" at (450, 156)); solve b4 uses it. **N3** big-block phone `at { x0: 40, x1: 440, y: 520 }`, window 0–64, the stub
  at x 448–508, chips at y 360 / 396 rising from x ≈ 246. **N4** hosts b2: no phone leader; the "h" and "h = 6" glow
  together. **N5** Conventions: the dock-chip convention (another top-lane chip takes the lane for its stated time,
  default 2.5 s; the dock chip fades out and back). **N6** and26 phone: "?" / "≠" at baseline 412, titles (24, 236) /
  (24, 440), ladder 2 rows 456 / 504 / 552. **N7** block b4 "Two twenty-four has three ones: the one twenty-eight,
  sixty-four and thirty-two bits."; next1 b1 "…meet the old classes, and combine blocks into one route. Then the special
  addresses: private and public, APIPA and loopback." (cues unchanged).
- Where motion and phone gave coordinates for the same thing: the `mini` ghost slot (motion S3 / phone N2) is the same
  point, (420, 150), and phone N2's label position was used; Part 3's homework panel (motion N15 auto-top vs phone N21
  "quote the default numbers") took motion's auto-top, because the default panel top (356) crosses Part 3's third row
  (ends 358).

Optional items applied (cheap, a learner would notice): teacher hosts b4 ghost "254 ÷ 2 = 127 ✕ · /25: 126" and the cut
of "For bigger blocks, use the formula." (the f4 cue moved to «leaves»); beginner log correction (the "too big" wording
comes from Lab 69's step title and chapter page 1 (A1), not Lab 21 step 5, whose title is "Break it with the wrong
mask"); motion S1 (mask b4 «picture» fades b2's forward chip), S2 (solve b4 bubble x 640–910), S3 (= phone N2), S9 (spec:
Part 2 borrow x 120, classes x 240), S16 (lint case PlanBar segs + window + candidate), C1 (open b0's "/30" chip at
(40, 46) while the map is centred).
Skipped: phone's "minor gaps" for Part 1 (and b1's "which network?" pill and block b5's "(the magic number)" phone
positions) are left to the builder's free lane, as the reviewer marked them CHECK, not required.
Shared-spec changes that touch Parts 2 / 3: the BlockLine desktop `octetLabel` default moved (Part 3 toolkit sets no
octet label on desktop per its own N12; any scene that relied on the old left-end default should re-check); CC3's
labPanel auto-top (Part 3's panel numbers are now 372–646, title 400, items 432 / 463 / 494 / 525, note 552); LanMap
`mini` ghost slot (new, Part 1 only). No component names or existing props changed.
