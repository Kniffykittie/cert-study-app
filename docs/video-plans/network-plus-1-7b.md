# Network+ 1.7 IPv4 Addressing and Subnetting, Part 2 "Carving, combining, and special addresses" — video plan

Status: DRAFT v1 (2026-12-18) · Standard: docs/video-build-standard.md · Model: docs/video-plans/network-plus-1-6.md
(APPROVED v3) for format and depth, docs/video-plans/network-plus-1-4.md for how two parts share a map and a class
plan · Sibling plans written at the same time: docs/video-plans/network-plus-1-7.md (Part 1 "Reading an IPv4 address",
which owns the shared chapter map, the learning path, the shared np-1-7.js drawings and the subnetting pronunciation
list) and docs/video-plans/network-plus-1-7c.md (Part 3 "Subnetting workout"). Every lesson in the 1.3–1.6 Review logs
and in docs/video-review-panel.md is applied up front (see "Lessons from the 1.3–1.6 reviews").

## Goals
- Teach **all ten official leaf bullets** of objective 1.7 (src/data/guides/network-plus/objectives.js; the chapter's
  `objectives` map): APIPA, RFC1918, Loopback/localhost, VLSM, CIDR, Class A, B, C, D, E. All ten live on this part's
  pages (vlsm, cidr, private-public, apipa-loopback, classes); Part 1 covers only the prefix notation side of CIDR
  (masks-cidr-notation). **Every bullet is TAUGHT in this video** (Coverage below); none is left to the reading.
- Supporting ideas the quiz, checks and labs use (pages 5–10 and the scenarios page): why split a network (broadcasts,
  no place for rules, troubleshooting area); borrowing bits (the 00/01/10/11 patterns → four /26s of 192.168.10.0/24,
  each subnet's network / usable range / broadcast); subnets = 2^b and hosts = 2^h − 2; the two sizing questions ("at
  least 50 hosts" → /26, "5 subnets" → /27) and their trade-off; VLSM's four-step method (count the router interface);
  Dana's plan for 172.16.40.0/24 row by row and the 28 free addresses at the end; a longer prefix = a smaller subnet (the
  mix-up named); boundaries and why largest first (the smallest-first hole worked); the parking-lot analogy and where it
  breaks; the five classes from their leading bits (0, 10, 110, 1110, 1111), the ranges, why 0 and 127 are out of
  class A, default masks and sizes, D = multicast (the OSPF group 224.0.0.5 from chapter 1.4), E = experimental, class
  vs real prefix (192.168.10.77/27); the class-size waste (2,000 hosts in a class B), the routing-table growth, CIDR
  (1993) and right-sized /21; summarization by shared bits (North's 10.1.0.0–10.1.3.0 → 10.1.0.0/22), the N-networks
  shortcut and its boundary condition, /23 too long (misses two), /21 too short (claims four), the 10.1.1–10.1.4 group
  that needs three routes, numbering on boundaries; public vs private, NAT at the edge, the three RFC1918 ranges with
  sizes, the 172.16–172.31 trap worked from the /12 mask, 192.169 is public, documentation ranges (R1's 203.0.113.1)
  and 100.64.0.0/10; APIPA (169.254.0.0/16, self-assigned after no DHCP answer, local only, no gateway, a symptom, the
  four checks), loopback (127.0.0.0/8, 127.0.0.1 = localhost, tests the stack, local services) vs a router's loopback
  interface (R1's Loopback0 10.255.255.1); scenarios 1, 3 and 4 (the printer address, two hosts on a /23, the meeting
  room with APIPA). Scenario 2 is Part 1's cold open.
- Reading-only extras (named at most, detail left to the page): the APIPA practical range 169.254.1.0–169.254.254.255
  (page 9; the video says "a random address from 169.254.0.0/16"), the 192.168.16.0–23.0 → /21 shortcut example (page
  7, worked in Part 3's pattern 9), the summarization shortcut for 16 networks (Part 3), the "subnet zero" history (Part 3).
- Labs (network-plus-guide.js, chapter '1.7'; all three are this part's homework, see "Class plan rows"):
  - **Lab 20 "What Kind of Address Is That? APIPA, Loopback, and DHCP"** (40 min, beginner, opens
    **brightwater-1-6-map.pkt** (Lab 17's save), saves **brightwater-1-7-addresses.pkt**, which chapter 1.8's Lab 23
    opens): LobbyTablet on SW1 Fa0/6 gets 169.254.x.x with Records' DHCP off, ping 127.0.0.1 works, gateway and Records
    don't, Records' pool serverPool from 192.168.10.100 (50 users → .100–.149) gives the tablet 192.168.10.100, an
    address inventory by type and class (incl. R1's Loopback0 10.255.255.1 and 127.0.0.1), R1's C/L routes, a static vs
    DHCP address plan. Uses pages 4, 8, 9, 10.
  - **Lab 21 "Carve the Block: VLSM for the New Building"** (50 min, intermediate, **new empty file**, saves
    **brightwater-1-7-vlsm.pkt**, which chapter 2.1's Lab 28 opens): this video's exact plan on NewBldg (2911) G0/0
    172.16.40.1/25, G0/1 .129/26, G0/2 .193/27, the /30 on paper; StaffPC .2, ExamPC .130, LabPC .194; "variably
    subnetted" under 172.16.0.0/16 (class B); ExamPC's wrong /24 mask with proxy ARP off; the imaging room's /28 in the
    leftover space (.240/28). Uses pages 5, 6, 10 (and Part 3's pattern 10 for its last step, see "Chapter text
    alignment" 6).
  - **Lab 22 "One Route for Four: CIDR Summarization"** (45 min, intermediate, opens **brightwater-1-6-branches.pkt**
    (Lab 18's save), saves **brightwater-1-7-summary.pkt**, which chapter 1.8's Lab 24 opens): North gets loopbacks 1–3
    (10.1.1.1, 10.1.2.1, 10.1.3.1 /24) beside its 10.1.0.1/24, HQ can't reach 10.1.2.1, the /22 worked in binary,
    `ip route 10.1.0.0 255.255.252.0 172.16.1.2` replaces the /24, the /23 mistake misses 10.1.2.0 and 10.1.3.0, the
    "10.0.0.0/8 is variably subnetted" classful heading, the same /22 on South over the direct link removes the hairpin.
    Uses pages 7 and 10.

### Quiz map (every quiz, check and pretest item on this part's pages → the beat that teaches it)
Items whose page belongs to Part 1 (ipv4-anatomy … network-broadcast) or Part 3 (patterns) are listed at the end with
the part that teaches them.

| Item | Answer | Taught in |
|---|---|---|
| Quiz Q3 "14 hosts, nothing left over" | /28 (255.255.255.240) | two-questions b1 (the smallest-h method: 2^h − 2 ≥ N); Part 1's host table |
| Quiz Q4 "NOT a private address" | 172.15.0.1 | private b3–b4 (172.16–172.31 from the /12; "172.15 … public") |
| Quiz Q5 10.10.5.20/23 vs 10.10.6.20/23 | No: 10.10.4.0/23 and 10.10.6.0/23 | scenarios b4–b5 (block 2 in the third octet; "ten dot ten dot six … the next block") |
| Quiz Q6 summary of 10.1.0–3.0/24 | 10.1.0.0/22 | summarize b2–b4, b6–b8 (the /23 and /21 traps) |
| Quiz Q7 VLSM 120, 60, 2 in 192.168.100.0/24: the 60-host network | 192.168.100.128/26 | vlsm-build b0–b2 (the same shape: /25 at .0, then the /26 starts where it ended, .128) |
| Quiz Q8 APIPA range | 169.254.0.0/16 | apipa b1, pin b6 |
| Quiz Q9 two RFC1918 (multi) | 10.4.4.4, 172.20.1.1 | private b2 (10/8), b3–b4 (172.20 inside 16–31; 192.169 public) |
| Quiz Q11 /24 into /28s | 16 | borrow b2 ("four bits, sixteen"), b6 pin |
| Quiz Q14 meeting room, all 169.254 | the room's switch, uplink or port VLAN | scenarios b6–b7 |
| Quiz Q15 pinging 127.0.0.1 tests | the device's own TCP/IP software | loopback b1 |
| Quiz Q16 class E | 240–255 | classes b2, b8 pin |
| Quiz Q17 why /30 on a router link | exactly two usable | vlsm-build b4 (and Part 1's /30 page) |
| Quiz Q18 same subnet as 172.16.40.140/26 | 172.16.40.190 | scenarios b1–b2 (the exam-room subnet runs .128–.191) |
| Quiz Q19 match class → first octet | A 1–126, B 128–191, C 192–223, D 224–239 | classes b2–b3, b8 pin |
| Quiz Q20 main benefit of summarization | one route stands in for many | summarize b4; not-clean b3 |
| Quiz Q21 255.255.255.192 as a prefix | /26 | borrow b4 (the /26 mask said and shown); Part 1 |
| Quiz Q22 a class sets… | the default mask, not the one in use | classes b7 |
| Check subnetting 1: 6 subnets, fewest bits | /27 | two-questions b2–b3 (5 subnets → 3 bits → /27; the same three bits cover 5–8) |
| Check subnetting 2 (ordering: mask → block size → block → broadcast) | — | borrow b4–b5 (mask, block size, the block, broadcast = next block − 1); Part 1 teaches the method |
| Check vlsm 1: allocate first | the most hosts | vlsm-why b2; boundaries b2–b5; vlsm-build b7 pin |
| Check vlsm 2: 60 hosts | /26 | vlsm-build b2 (51 → /26); two-questions b1 (50 → /26) |
| Check cidr 1: 192.168.4–7.0 | 192.168.4.0/22 | summarize b5 (four networks → /22, the first third octet a multiple of four) |
| Check cidr 2: what CIDR solved | fixed class sizes wasted space and bloated tables | cidr b0–b2 |
| Check private-public 1: public | 172.32.1.1 | private b4 |
| Check private-public 2: why everyone can use 10/8 | routers drop private ranges; NAT at the edge | private b1 |
| Check apipa-loopback 1: 169.254.200.14, check first | its link and the DHCP server path | apipa b3–b4 |
| Check apipa-loopback 2: 127.0.0.1 works, gateway doesn't | own stack works; fault further out | loopback b1 ("If it works, the computer is fine, and the fault is further out") |
| Check classes 1: 190.20.5.1 | class B | classes b2 |
| Check classes 2: class D | multicast | classes b4 |
| Check scenarios 1: usable in 10.5.8.0/22 | 10.5.10.255 | scenarios b5 (".255 can be an ordinary host in a block bigger than a /24") + Part 3 pattern 5 |
| Check scenarios 2: 192.168.1.130/25, gateway .1 | gateway outside the subnet | Part 1 (Scenario 2's rule); not repeated here |
| Check compare (matching 169.254 / 127 / 172.16/12 / 224/4) | APIPA / loopback / RFC1918 / class D | apipa b1; loopback b0; private b2; classes b2, b4 |
| Pretest 1: private | 192.168.40.7 | private b2 |
| Pretest 3: 169.254.12.5 | couldn't reach DHCP | apipa b1–b3 |
| Pretest 4: 191.10.0.1 | class B | classes b2 |
| Pretest 2: /26 usable | 62 | borrow b3 (also Part 1) |
| Part 1 items | — | Quiz Q1, Q2, Q10, Q12, Q13; pretest 5; checks ipv4-anatomy, binary, masks-cidr-notation, network-broadcast |
| Part 3 items | — | Quiz Q23–Q28; checks patterns 1–4 |

### Coverage (10 leaf bullets → scene)
VLSM → vlsm-why, vlsm-build, boundaries · CIDR → cidr, summarize, not-clean (and Part 1's prefix notation) · RFC1918 →
private · APIPA → apipa, scenarios (meeting room) · Loopback/localhost → loopback · Class A, B, C, D, E → classes (and
the class of every label in private b6). The final scene names all ten again in its look-alikes and its card answers.

## Length
Counted by script from the SAY lines below (6 narrated exam pins included; method in "Motion plan check"):
- **4,574 words**, 21 scenes, 116 beats → **≈ 26 min** at the Heart voice's ≈ 175 wpm, ≈ 28 min at 1.6's recorded
  162 wpm (with its pins), ≈ 30 min at the old 150 wpm planning rate. Well under the ~40-minute ceiling.
- **Why this length:** this part holds every leaf bullet of the objective and three worked mechanisms that each get two
  examples (borrowing bits: the four /26s, then the two sizing questions; VLSM: the plan, then smallest first; summary:
  North's /22 with its /23 and /21 traps, then the 10.1.1–10.1.4 group that won't summarize). Every binary step is
  shown bit by bit and addresses are read slowly. Nothing was padded: the teacher-voice lines (mix-ups named, check-ins,
  three guesses with praise) are the only additions beyond the pages' own examples. The series plan's "~18 min"
  predates the build standard.
- **Split check:** the chapter is already three videos; Part 2 can't split again without separating Lab 20's pages
  (8–10) from Labs 21–22's (5–7). Head-room to ≈ 6,900 words (≈ 40 min at 175 wpm), so the plan review can add depth
  where the reviewers ask for it.
- No spoken video durations; lab times are spoken in the class plan and the homework only. The half-time line ("We're
  about halfway through today's class") opens `cidr` b0 at 47% of the words.

## Addresses and names (one source of truth: the chapter pages and the three labs; every number checked by script)
- **Brightwater Veterinary Clinic**, mentor **Dana**, the learner = the junior tech. Clinic LAN **192.168.10.0/24**:
  **R1** G0/0 **192.168.10.1**, **Records** **192.168.10.10** (server, DHCP service: off at the start of Lab 20),
  **FrontDesk 192.168.10.11/24**, ExamRoom .12 (not used here). R1's internet side **203.0.113.1** (documentation
  range, standing in for a public address), R1 **Loopback0 10.255.255.1** (/32, added for the syslog test in chapter
  1.4's labs), **BookingWeb 10.20.1.10** (cloud VPC, chapter 1.3). Records' DHCP pool (Lab 20 step 3): **serverPool**,
  start **192.168.10.100**, 50 users → **.100–.149**, gateway .1, DNS .10; the tablet gets **192.168.10.100**.
- **LobbyTablet** (Lab 20; a PC-PT stands in) on SW1 Fa0/6: **169.254.37.12** (the chapter's page 9 example; the lab
  says the last two numbers are random) with mask **255.255.0.0**, no gateway. The third ticket's PC
  **192.168.10.105** sits inside Records' pool (DHCP worked).
- **The new building** (pages 6 and 12, Lab 21): **172.16.40.0/24** (from the private 172.16.0.0/12 range the merged
  clinics use). Needs (page 6): Staff 100, Exam rooms 50, Lab equipment 20, Link to the clinic 2. Plan (largest first,
  back to back): Staff **172.16.40.0/25** (usable .1–.126, broadcast .127, 126 usable), Exam rooms **.128/26** (.129–.190,
  .191, 62), Lab equipment **.192/27** (.193–.222, .223, 30), Link **.224/30** (.225–.226, .227, 2); free **.228–.255**
  (28 addresses). Router (NewBldg) takes the first usable address of each LAN: **.1, .129, .193**; PCs **.2, .130,
  .194** (Lab 21). "+ the router" counts: 100 + 1 = 101 ≤ 126, 50 + 1 = 51 ≤ 62, 20 + 1 = 21 ≤ 30; the link's 2 hosts
  ARE the two routers.
- **Smallest first** (page 6, worked by script with first-fit on boundaries): /30 .0–.3, /27 jumps to **.32–.63**
  (hole **.4–.31**, 28 addresses), /26 **.64–.127**, /25 **.128–.255**.
- **Subnetting example** (page 5): **192.168.10.0/24 → four /26s**, mask **255.255.255.192**, block **64**: .0/26
  (.1–.62, bc .63), .64/26 (.65–.126, .127), .128/26 (.129–.190, .191), .192/26 (.193–.254, .255); patterns 00/01/10/11
  → .0/.64/.128/.192. At least 50 hosts → h = 6 → **/26** (2^5 − 2 = 30 too few). Five subnets → b = 3 → **/27** (8
  subnets of 30, 3 spare). /24 into /28s → 16.
- **Classes** (page 10): A leading bit 0, first octet 1–126 (0 = "this network", 127 = loopback; 01111111 = 127),
  default /8, 16,777,214 hosts ("about 16.7 million"); B 10, 128–191, /16, 65,534; C 110, 192–223, /24, 254; D 1110,
  224–239, multicast (**224.0.0.5**, the OSPF group from chapter 1.4); E 1111, 240–255, experimental. Examples: 10.20.1.10
  A, 172.16.40.130 B, 192.168.10.11 C, 224.0.0.5 D; **192.168.10.77/27** = class C on a /27 (Part 1's example).
- **CIDR** (page 7): three class sizes (≈ 16.7 million, 65,534, 254); 2,000 hosts in a class B leaves **63,534** unused
  (≈ 97%: 2,000 / 65,534 = 3.05%); CIDR **1993**; 2,000 → **/21**, **2,046** usable.
- **North's networks** (page 7 + Lab 22): **10.1.0.0/24** (North's LAN since Lab 18, loopback 0) and the three new ones
  from Lab 22's briefing, a **grooming wing, a pharmacy and a boarding area**: **10.1.1.0/24, 10.1.2.0/24,
  10.1.3.0/24** (the order of the briefing's list is mapped to 1, 2, 3 by this video; the lab gives no mapping). Third
  octets 00000000 / 00000001 / 00000010 / 00000011: 6 shared bits → 16 + 6 = **10.1.0.0/22** (mask 255.255.252.0,
  10.1.0.0–10.1.3.255). /23 = 10.1.0.0–10.1.1.255 (misses .2 and .3); /21 = 10.1.0.0–10.1.7.255 (claims .4–.7). HQ's
  route **S 10.1.0.0/24 via 172.16.1.2** → **S 10.1.0.0/22 via 172.16.1.2** (Lab 22 step 3; HQ–North link
  172.16.1.0/30, North .2). The 10.1.1–10.1.4 group: smallest single cover 10.1.0.0/21 (claims 10.1.0, .5, .6, .7);
  exact routes **10.1.1.0/24, 10.1.2.0/23, 10.1.4.0/24**. Internet routing table "roughly a million routes" (page 7).
  Four /24s 192.168.4–7.0 → 192.168.4.0/22 (check cidr 1; spoken nowhere, covered by the shortcut).
- **Private and public** (page 8): ≈ 4.3 billion IPv4 addresses; RFC1918 **10.0.0.0/8** (16,777,216, "about 16.7
  million"), **172.16.0.0/12** (1,048,576, "about a million"; mask **255.240.0.0**, block 16 in the second octet,
  **172.16.0.0–172.31.255.255**), **192.168.0.0/16** (65,536). 172.20.5.1 private; 172.32.0.1, 172.15.0.1 and
  192.169.1.1 public. Documentation **192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24**; carrier-grade NAT
  **100.64.0.0/10** (100.64.0.0–100.127.255.255). The NAT gateway of chapter 1.3.
- **APIPA and loopback** (page 9): **169.254.0.0/16** ("APIPA, Automatic Private IP Addressing"; standard name IPv4
  link-local), **127.0.0.0/8**, **127.0.0.1 = localhost**, http://localhost:8080 (the page's developer example). Four
  checks: link light, port + VLAN, DHCP server + pool, relay on another subnet. Three tickets (page 9 example).
- **Scenarios** (page 12): 1 = exam-room subnet **172.16.40.128/26**, candidates **.128** (network), **.150** (usable),
  **.191** (broadcast), **.200** (outside, in the .192 block = the lab-equipment /27 in Dana's plan); 3 = Host A
  **10.10.5.20/23**, Host B **10.10.4.200/23**: mask **255.255.254.0**, block **2**, both in **10.10.4.0/23**
  (10.10.4.0–10.10.5.255); 10.10.6.20/23 is in 10.10.6.0/23; **10.10.4.255** is an ordinary host in that /23; 4 = the
  meeting room with APIPA.
- **Checks run** (scratchpad l17b/checks.py, Python `ipaddress`, all PASS): the four /26s and their patterns; every
  sizing (50, 25, 14, 20, 100, 2, 60, 120, 12, 10, 2,000 hosts; 4, 5, 6 subnets; /24 → /28 = 16); the VLSM plan
  allocated in code with boundary asserts and no overlaps; the smallest-first first-fit plan and its hole; Lab 21's six
  addresses in their subnets; the leading bits of 0, 1, 126, 127, 128, 191, 192, 223, 224, 239, 240, 255, 10, 172, 169,
  100, 203, 198; class sizes and the 63,534 waste; /21 = 2,046; `collapse_addresses` on 10.1.0–3 (= /22) and 10.1.1–4
  (= the three routes); /23, /22, /21 coverage; 172.16.0.0/12 range and mask; every address's RFC1918 / documentation /
  public label; the sizes of 10/8, 172.16/12, 192.168/16, 100.64/10, 169.254/16, 127/8; is_link_local / is_loopback;
  scenarios 1 and 3 and quiz Q5, Q7, Q18; the imaging /28 at .240.

## Chapter text alignment
1. **Same: every number.** The plan, the scenarios, the classes, the summary and the private ranges match pages 5–10
   and 12 and Labs 20–22 exactly (checked by script).
2. **Differs (the video's own detail): which new North network is which.** Lab 22's briefing names three new networks
   (grooming wing, pharmacy, boarding area) without addresses; the video maps them to 10.1.1, 10.1.2, 10.1.3 in that
   order so "ping the pharmacy" means 10.1.2.1, the address Lab 22 step 1 pings. Page 7 says "The North clinic has
   four LANs" (ch-1-7.js line 274); the video tells it as the lab does (one LAN growing to four). No conflict.
3. **Differs (wording): why largest first.** Page 6 (ch-1-7.js line 245) says smallest-first leaves "a scattered gap
   that only small subnets can use". In this example the hole (.4–.31) and the largest-first leftover (.228–.255) are
   both 28 addresses and both hold at most one /28 (.16/28 vs .240/28; checked by script), so "only small subnets"
   doesn't separate them. The video says what is true here (the free space is a hole in the middle of the plan instead
   of one block at the end; in bigger plans every jump adds another hole, and the free space ends up in scraps) and
   leads with the boundary rule (boundaries b2–b5). Suggested page 6 wording: "…so it jumps to .32, leaving .4–.31 as
   a hole in the middle of the plan. Everything still fits here, but the free space now sits between subnets instead of
   in one block at the end, and in a bigger plan every jump adds another hole." Not edited (this round edits the plan only).
4. **Order: classes before CIDR.** Pages run cidr (7) → private-public (8) → apipa-loopback (9) → classes (10); the video
   teaches classes before cidr because page 7 opens with "addresses came in only three sizes, set by their class (page
   10; you don't need the details yet)". The page chip in the player's top bar shows each scene's real page, and the
   homework still says pages 5–10. The map's Part 2 items light in teaching order (see "For the build" 2).
5. **Same: scenario numbering.** The scenarios page numbers them 1–4; the video shows "1", "3", "4" and says scenario
   two was last class's opening ticket.
6. **Lab 21 step 6 uses Part 3's pattern 10** (a /28 must start on a multiple of 16, so .240/28). Part 2 shows the free
   space and names the boundary rule (boundaries b0) but doesn't place the /28, so Lab 21's last step leans on page 11,
   which is Part 3's homework. Options for the reviewers: (a) keep it (the boundary rule taught in boundaries b0–b1 is
   enough to solve it; the homework row says "page 11 pattern 10 helps with its last step"), or (b) add one beat to
   boundaries. The plan does (a) and says it in homework b2.
7. **Lab 20's title has no colon** ("What Kind of Address Is That? APIPA, Loopback, and DHCP"), so `classPlan()`'s
   short label (the title before its first colon) is the whole 56-character title, which overflows a phone row and the
   end screen's lab card header. See Component change C3; not a chapter fix.

## Story
- **Cold open (problem):** "Last class you read one address. Today Dana hands you a whole block." 172.16.40.0/24 for
  the new building next door: Staff about 100, exam rooms 50, lab equipment 20, a link back to the clinic. Equal
  pieces don't work: two halves are only two pieces, four quarters are too small for Staff (and the link wastes 60). A
  dashed silhouette of four DIFFERENT-sized pieces and a free end promises the answer. The block becomes card 1 on
  Dana's whiteboard, beside three more jobs that are exactly the three labs: North's four networks and HQ's routes
  (Lab 22), the lobby tablet with a 169.254 address (Lab 20), and "label every address: private or public, which
  class" (Lab 20 step 4).
- **Thread:** each card docks as a chip while its scene works on it and ticks where it's solved: card 1 in vlsm-build
  b5 (the plan + 28 free), card 4 in classes (the class half) and private b6 (the type half), card 2 in summarize b4,
  card 3 in apipa b5. The new building's block bar (BlockLine) returns in vlsm-build, boundaries and scenario 1 (the
  printer goes in the exam-room /26 of the same plan; the wrong candidate .200 lands in its lab-equipment /27).
- **Payoff:** the VLSM plan on the bar, row by row, with **.228–.255 free at the end** (vlsm-build b5, chime), then the
  board closed with all four answers (final b0–b1) and the four look-alike pairs (final b2).

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | One block, four needs | 267 | vlsm | `carve-open` (new; AddrTiles, BlockLine, Whiteboard) | — |
| 2 | title | Carving, Combining, and Special Addresses | 8 | — | `title-icons` (reused, `pLines`) | — |
| 3 | map | The chapter map | 85 | — | `part-map` (reused, three parts, current 1) | — |
| 4 | plan | Class plan | 112 | — | `class-plan` intro (reused + `laterSummary`) | Labs 20–22 |
| 5 | why-split | Why split a network? | 124 | subnetting | `split-why` (new; DotNet) | — |
| 6 | borrow | Borrow host bits | 260 | subnetting | `borrow-bits` (new; AddrTiles, OctetRow, BlockLine, RowTable) | exam pin |
| 7 | two-questions | Two sizing questions | 174 | subnetting | `size-two` (new; HLadder, BlockLine, BitStrip) | — |
| 8 | vlsm-why | Different sizes from one block | 133 | vlsm | `vlsm-why` (new; BlockLine, OctetRow) | — |
| 9 | vlsm-build | Carve the block | 267 | vlsm | `vlsm-build` (new; BlockLine, RowTable, LabStrip) | exam pin, Lab 21 |
| 10 | boundaries | Why largest first | 318 | vlsm | `vlsm-bound` (new; BlockLine, ParkingLot) | — |
| 11 | classes | The five classes | 417 | classes | `class-bits` (new; OctetRow, BlockLine as ClassRuler) | exam pin |
| 12 | cidr | Why CIDR replaced classes | 160 | cidr | `cidr-why` (new; WasteGrid, LogLines) | — |
| 13 | summarize | One route for four | 391 | cidr | `sum-four` (new; SiteBox, BitStack, LogLines, LabStrip) | Lab 22 |
| 14 | not-clean | When networks don't line up | 185 | cidr | `sum-messy` (new; BitStack, BlockLine) | exam pin |
| 15 | private | Public and private | 400 | private-public | `rfc1918` (new; RowTable, BlockLine) | exam pin |
| 16 | apipa | 169.254: nobody answered | 263 | apipa-loopback | `apipa` (new; Dev, Link, Hull) | exam pin, Lab 20 |
| 17 | loopback | 127: talking to yourself | 298 | apipa-loopback | `loopback` (new; LoopPC, LogLines, TicketCard) | — |
| 18 | scenarios | Given a scenario | 381 | scenarios | `scenario-three` (new; BlockLine, AddrTiles, RoomPlan) | — |
| 19 | final | Dana's whiteboard, done | 117 | compare | `carve-final` (new; Whiteboard, PairList) | — |
| 20 | next | Part two, done | 40 | — | `part-map` closing (reused) | — |
| 21 | homework | Homework | 174 | — | `class-plan` homework (reused) | Labs 20–22 |
| | | **total** (116 beats) | **4,574** | ≈ 26 min at 175 wpm · ≈ 28 min at 1.6's 162 wpm | | |

(Word counts are counted by script from the SAY lines, pins included; see "Motion plan check".)

Scene files (one per scene group, so builders can work in parallel, the 1.3–1.6 tooling lesson; the final file names
follow whatever letter scheme Part 1's plan picks, reconcile at review): `np-1-7-2a.js` (open … two-questions),
`np-1-7-2b.js` (vlsm-why … boundaries), `np-1-7-2c.js` (classes … not-clean), `np-1-7-2d.js` (private … final). The
shared drawings go in Part 1's `np-1-7.js` (AddrTiles, OctetRow, BitStack, BlockLine) and the Part-2-only drawings in
`np-1-7-2a.js` (DotNet, HLadder, BitStrip, ParkingLot, WasteGrid, LoopPC, RoomPlan, PairList).

### Conventions used in every scene below (same as 1.3–1.6)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word as `normWord` sees it (lower case, everything but letters and digits removed), so
  hyphenated number words are one cue («twenty-eight» = "twentyeight", «sixty-four», «won't» = "wont", «RFC1918» =
  "rfc1918"). The cue KEY is the word itself (normalised) unless written «word→key»; keys are unique within a scene
  (checked by script). Cue words never appear with guillemets outside their own beat.
- **Numbers and addresses are written as spoken** in SAY ("one seventy-two dot sixteen dot forty dot zero, slash
  twenty-four"), the 1.3 convention, so the subtitle reads what the narrator says and `phraseChunks` keeps each spoken
  address on one subtitle line (NUM_WORD). On screen every address and prefix is in digit form ("172.16.40.0/24").
  Long spoken addresses are kept to the ones the picture needs; a part of an address ("dot one twenty-eight") is said
  when the rest is already on screen.
- **Device and exam names are written in their on-screen form** in SAY ("R1", "HQ", "VLSM", "CIDR", "APIPA",
  "RFC1918", "BookingWeb", "FrontDesk", "Loopback zero" is spoken; the screen shows "Loopback0"); the audio gets a
  SPOKEN fix where needed (Pronunciation watch-list). Letter names that read as the article ("class A", "Host A")
  get the existing "eh" rule.
- Sound effects point at cue keys. Chimes (payoffs only): vlsm-build `grow`, summarize `job`, private `done`, apipa
  `solved`, final `labeled`.
- **Colour rule:** red only for a real fault (something that should work and doesn't): the tablet's unanswered DHCP
  and its "can't reach anything" (open b5, apipa b0), Records' "DHCP: off" (apipa b0, b5), HQ's failed ping to the
  pharmacy (summarize b1) and to the two networks a /23 misses (summarize b7), the meeting room's 169.254 laptops
  (scenarios b6), a failed loopback ping on the ticket card (loopback b5). A choice that is simply wrong gets the
  **neutral ✕** (XBadge `tone: 'neutral'`): a piece too small, "only two pieces", a candidate address that can't be
  used, a /30 that can't start at .4, a class pill that doesn't fit, a private packet refused at the internet edge.
  **Amber = "this changes / trap"**: borrowed bits, the hole a smallest-first plan leaves, the 172.16–172.31 edges, the
  /23 being tested, the /21's networks that aren't at North, "≠ subnets" where the analogy breaks, trap tags. **No
  layer colours.** Network bits vs host bits are told apart by FILL vs DASHED outline (network = a light
  `--text-primary` tint fill, host = dashed outline, borrowed = amber outline + "borrowed" label), never by colour alone.
  Free space = neutral diagonal hatching in `--text-secondary`; a hole = amber hatching with its own tag.
- **Never scale text.** A drawing that changes size re-lays out and keeps labels full size (≥ 20 desktop / ≥ 19 phone
  units), or drops them; narrow segments label in a lane with a leader, never with smaller text.
- **Content text is never faint.** Content uses `--text-primary` or `--text-secondary`; only objects the narration
  sets aside are dimmed (25–35%), and nothing dimmed carries a mark or a label the narration needs.
- **Fixed lanes:** desktop right-lane notes are ≤ 21 characters a line (19 / 600), stacked at +24; the dock lane is
  y 24–64 (dock chip start-anchored at x 40, callback / lab chips end-anchored at x 920). Phone top lane y 30–62 holds
  one chip at a time (a dock chip end-anchored at x 506; another chip takes the lane for 2.5 s and the dock chip fades
  out and back, the 1.6 rule).
- **Binary on phones:** never 32 digits on a phone. One octet at a time (8 cells × 48–52 units, digits 24 units),
  stacked 8-bit rows for comparisons (BitStack), and a digit-free 32-box strip (BitStrip) where the whole address
  matters. Desktop shows 8-bit rows too, except the BitStrip (32 boxes with no digits on phones, digits on desktop).
- **Powers on screen** follow Part 1's convention (superscripts: 2⁶, 2ʰ − 2, 2ᵇ; mono digits for bits and addresses).
  This plan writes them "2^6", "2^h − 2", "2^b" only as shorthand.
- "Phone:" lines give the 540×675 layout (labels ≥ 19 units, nothing within 24 units of the edge). A beat without a
  Phone line uses the scene's phone set with the same events.
- Each beat's SHOW line is its **said → shown table** in the 1.6 form: «cue» = the spoken word, then what appears on
  screen on that word; a "Phone:" line under a beat gives the phone difference.
- Nothing is drawn before its word; each beat moves one main thing at a time, secondary events are small (a tag, a
  pulse). Each scene's set is drawn from its first frame; an in-scene stage change fires on the beat's first cue word.
  Sequences that must finish inside a beat have a duration (the four bit patterns in borrow b1 type 0.7 s apart and
  finish in 2.8 s; the three /26 rows in borrow b5 0.6 s apart; segment draws ≤ 1.2 s).

### Shared drawings (np-1-7.js; Part 1 specifies these as owner — the props below are what Part 2 needs; reconcile at review)
Each is marked **shared, may already be specified in Part 1 — reconcile at review**. Every drawing is linted ALONE
(desktop + phone, every state, every label on) before a scene uses it, as 1.4–1.6 did.

**AddrTiles** (Part 1 may call it AddressCard) — an IPv4 address as four octet tiles + a prefix pill. Props `{ P, x, y
(centre), octets: [n, n, n, n] | text per tile, prefix, o, tileO: [..4], netBits (0–32: tiles fully inside the network
part get the network fill, the tile holding the line is split by a vertical rule at its bit position, host tiles are
dashed), hi: [tileIdx] (soft amber glow = "the interesting octet"), drop: tileIdx + k (that tile slides down to
dock on an OctetRow), mask: text (an optional mask line typed under the tiles), maskP }`. Desktop tile 96 × 56, gap 14,
digits 30 / 800, dots between tiles, the prefix pill 70 wide 16 to the right (whole 512 wide); phone tile 84 × 50, gap
10, digits 26, pill 64 (whole ≈ 442). The mask line types under the tiles (desktop +44, 22 units; phone +40, 21).

**OctetRow** (Part 1 may call it BitRow / OctetBoxes) — one octet as 8 cells. Props `{ P, x0, y, cell, bits: string |
null (null = empty cells), places: 0..1 (the 128 … 1 row above), split: 0–8 (float; the network | host divider is a
vertical bar after cell `split`, animatable), borrow: [from, to] (cells outlined amber with a "borrowed" bracket),
tags: { net, host, borrow } (19-unit bracket labels under the row), hi: [cellIdx], o, cellO: [..8], valueTag: { text,
o } (e.g. "= 127", right of the row) }`. Desktop cell 60 (row 480 wide), digits 28 / 800, places 19 / 700
`--text-secondary` 14 above; phone cell 52 (416), digits 24, places 19. Network cells = tint fill; host = dashed;
borrowed = amber outline.

**BitStack** — several OctetRows aligned in a column (Part 1's AND ladder may be the same drawing). Props `{ P, x0, y0,
pitch, cell, rows: [{ label, bits, o, p (typing), x (✕ badge: 0 | 'fault' | 'neutral'), ghost (dashed row, amber) }],
divider: 0–8 (a vertical dashed line between columns), brackets: [{ from, to, text, o, side: 'top' }], colHi: [from,
to] }`. Desktop: row labels end-anchored at x0 − 16 (mono 22), cells 56, pitch 62; phone: labels start-anchored at x 24
(mono 21, ≤ 7 characters "10.1.3."), cells 44 from x 160 (to 512), pitch 56.

**BlockLine** — a number line for one octet's 256 values (or any range), with subnets as segments. Props `{ P, orient:
'h' | 'v', at: { x0, x1, y } | { x, y0, y1 }, range: [lo, hi] (default [0, 256]), thick, scale: [values] (numbers drawn
at those points, 19 / 700 `--text-secondary`), prefix: text (e.g. "172.16.40." shown before the scale), segs: [{ from,
to (exclusive), kind: 'used' | 'free' | 'hole' | 'ghost' | 'out', p (draw progress from `from`), label, sub, lane
(desktop: 0 = inside the bar, 1–2 = lanes under it with a leader; phone v: the row text to the right), o, hi, x (✕
badge), ok (✓) }], ticks: { every, o, label } (a comb of boundary ticks), flags: [{ at, text, o }] (boundary flags with
a short label), marks: [{ at, text, kind: 'ok' | 'no' | 'note', o, drop (0..1 a chip falling onto the line) }] }`.
- Desktop horizontal: x 60–900 for 0–256 (3.28 units per address), bar 46 tall. Segment labels sit inside when the
  segment is ≥ 90 units wide (≥ 28 addresses), else in lane 1 (bar bottom + 30) or lane 2 (+ 54) with a 12-unit leader.
- Phone horizontal: x 30–510 (1.875 per address), bar 40 tall, labels inside only when ≥ 90 units (≥ 48 addresses),
  else in lanes under the bar.
- Phone vertical (the VLSM plan, boundaries, scenario 1): bar x 34–82, y 120–632 (2 units per address); each
  segment's text is a row to the right: line 1 at x 100 start-anchored (".0 /25 · Staff", 21 / 800), line 2 at +26
  (".1–.126 · bc .127", 19 / 600); a segment shorter than 56 units (the /30 = 8 units, the free 28 = 56) gets a
  single line and a 10-unit leader from its midpoint.

### Part-2-only drawings (np-1-7-2a.js)
- **DotNet** (why-split) — a grid of PC dots (desktop 8 × 5 = 40 dots, x 120–600, y 150–430, pitch 68 / 70; phone 6 ×
  6 = 36, x 70–470, y 150–470, pitch 80 / 64) inside one dashed outline with a tag; `ripple { from, p, clip }` (a
  broadcast ring that reaches every dot or stops at its group outline), `groups: k` (0..1 regroups the dots into four
  2 × 2 clusters of outlines with a router in the centre: desktop groups at (220, 210), (500, 210), (220, 390), (500,
  390), router (360, 300); phone (150, 220), (390, 220), (150, 420), (390, 420), router (270, 320)), `shield` on the
  router, `magnifier { at, p }`, `tagged: [dotIdx]` (a small card-terminal glyph on three dots).
- **HLadder** (two-questions) — a small "h · 2^h − 2" or "b · 2^b" table that types row by row, with ✓ / neutral ✕ per
  row; desktop 220 wide, rows at a 36 pitch; phone 230 wide, rows at 34.
- **BitStrip** — 32 small boxes in four groups of 8 with a sliding network | host divider and two bracket labels;
  desktop box 22 (gap 2, group gap 10: 32 × 24 + 30 = 798, x 81–879) with digits 16 only when asked (none here);
  phone box 13 (gap 1, group gap 8: 32 × 14 + 24 = 472, x 34–506), no digits.
- **ParkingLot** — the BlockLine's bar cross-faded into a lot of the same width: lane markings every 8 addresses,
  sections drawn as kerbed blocks with the tenant's name, small car glyphs (24 × 12) in used sections, a "spare" end.
- **WasteGrid** (cidr) — a 10 × 10 grid of cells (desktop 26-unit cells at x 560–830, y 150–420; phone 22-unit cells
  at x 160–390, y 250–480), `filled` (cells 0..n with the company fill), `hatch` (the rest in amber hatching), a caption.
- **LoopPC** (loopback) — a PC with a 3-row software stack drawn beside it and its NIC + cable below; `loop` (a packet
  that leaves the stack and curls back in above the NIC), `nicDim`, a cable that stays dark.
- **RoomPlan** (scenarios b6–b7) — a small floor plan: a meeting room outline with four laptops and a room switch, its
  uplink to a corridor switch, two other rooms with two PCs each, a DHCP server and a router in a side closet.
- **PairList** (final) — rows of "A ↔ B" pairs, each a short glyph pair + text (20 / 800 desktop, 19 phone).

**Reused unchanged:** np-1-5 `Whiteboard` with a `deck` (the 1.6 Component change) and `DockChip`, `RowTable`; np-1-4
`LogLines`, `LabStrip` (two-line); np-1-6 `Dev`, `Link`, `Hull`, `SiteBox`, `Lt`; KIT `TicketCard`, `Pkt`, `Check`,
`XBadge` (neutral tone), `Burst`, `Pill`, `Arrow`, `Firewall`; np-1-2 `Glyph` (kinds `lock`, `globe`, `tablet`,
`router`-type DevShapes); teach.js `part-map`, `class-plan`, `title-icons`.

**Whiteboard deck (WB_DECK_17B)** — four cards (np-1-5 geometry: desktop board x 40–600, y 70–480, cards 262 × 170;
phone board x 24–516, y 70–390, cards 234 × 136; phone ≤ 19 characters per sub or answer line):
1. "New building" / "one /24, four needs" · dock "New building · one /24, four needs" → "New building ✓ · VLSM" ·
   answer "/25 /26 /27 /30" / "28 free at .228".
2. "North grows" / "4 nets → 1 route?" · dock "North grows · 4 nets → 1 route?" → "North ✓ · /22" · answer
   "10.1.0.0/22" / "one route at HQ".
3. "Lobby tablet" / "169.254.37.12" (red sub: a fault) · dock "Lobby tablet · 169.254.37.12" (red part the address) →
   "Lobby tablet ✓ · APIPA" · answer "APIPA = no DHCP" / "turn on the pool".
4. "Label addresses" / "private? class?" · dock "Labels · class ? · private ?" → "Labels · class ✓ · private
   ?" (classes b5) → "Labels ✓" (private b6) · answer "private or doc" / "class A, B or C".
Dock chips: desktop start-anchored at x 40, y 30–64 (20 units); phone end-anchored at x 506, y 30–62 (19 units). The
longest, "New building · one /24, four needs" (34 characters), is ≈ 381 units on desktop (x 40–421) and ≈ 362 on
phones (x 144–506).

---
### 1 · open — One block, four needs (`carve-open`, new; AddrTiles, BlockLine, Whiteboard)
Set from frame 1: AddrTiles showing **192.168.10.11 /24** (FrontDesk, the address Part 1 ended on; desktop centred
(480, 96), phone (270, 100)); under it an empty BlockLine (horizontal on both layouts: desktop x 60–900, y 170–216,
scale 0 / 64 / 128 / 192 / 256 at y 158; phone x 30–510, y 176–216, scale 0 / 128 / 256 at y 164) at 35%, with no
segments. Need cards (b1) sit in a row under the bar: desktop four cards 190 × 64 at x 60 / 270 / 480 / 690, y 280–344
(name 20 / 800 at +26, number 22 / 800 at +52); phone a 2 × 2 grid, cards 226 × 60 at x 34 / 280, y 262–322 and
334–394 (name 19, number 21). Attempt tags (b2–b4) sit in lane y 248 (desktop) / y 240 (phone), between the bar and the
cards.

b0 SAY: "Last class, you learned to read one address: its network part, its host part, and the block it sits in. Today Dana hands you a whole block of addresses, and asks you to carve it up."
- SHOW: «read» the tiles brighten to full; «network» the first three tiles glow (network fill); «host» the last tile's
  dashed outline glows; «block» the BlockLine brightens and fills as one segment ".0 – .255" (0.8 s); «whole» the tiles
  retype to "172 . 16 . 40 . 0" and the pill to "/24"; the bar's prefix label "172.16.40." types at its left end
  (desktop above the bar, start-anchored (60, 150); phone (30, 156)); «addresses» the segment label becomes "256
  addresses"; «carve» a dashed cut line sweeps along the bar left to right (1 s) and fades.

b1 SAY: "It's for Brightwater's new building next door. Staff need about a hundred addresses. The exam rooms need fifty. The lab equipment needs twenty. And the building needs a link back to the clinic: two addresses, one for each router."
- SHOW: «building» a small building outline (np-1-6 SiteBox, no name) left of the tiles with the tag "new building"
  (desktop (150, 96) and tag below (150, 140); phone: the tag alone in the top lane, centred (270, 48)); «hundred»
  card 1 "Staff" / "100"; «fifty» card 2 "Exam rooms" / "50"; «twenty» card 3 "Lab equipment" / "20"; «link» card 4
  "Link to clinic" / "2"; «router» two tiny router glyphs pop at card 4's right end.

b2 SAY: "Can it all fit? Try the obvious thing first: cut the block into equal pieces. Two halves give you two pieces of a hundred twenty-six usable addresses. Staff fits, but you have four needs and only two pieces."
- SHOW: «fit» the four cards pulse in turn; «equal» a cut drops at 128; «halves» the bar shows two segments ".0 /25" and
  ".128 /25", each with the sub "126 usable" (inside both: 420 units wide desktop, 240 phone); «Staff» the Staff card
  slides up into the first half (a ghost copy rides the segment; the card stays in its slot with a ✓); «four» cards 2–4
  pulse; «pieces#2→only» the Exam card's ghost takes the second half ✓, and cards 3 and 4 get a neutral ✕ and the
  attempt tag "2 pieces for 4 needs ✕" (lane y 248 / 240).

b3 SAY: "So cut smaller. Four quarters give you four pieces, sixty-two addresses each. Now there are enough pieces, but staff's hundred won't fit in sixty-two. And the link would waste sixty of its sixty-two."
- SHOW: «smaller» the ghosts and ✕ clear, the tag fades; «quarters» cuts drop at 64 and 192: four segments ".0 /26",
  ".64 /26", ".128 /26", ".192 /26" (desktop: each 210 wide, label + sub "62 usable" inside; phone: 120 wide, label
  ".0/26" inside, sub "62" inside), 0.3 s apart; «enough» ghosts of Exam, Lab and Link ride segments 2–4 with ✓;
  «won't→wont» Staff's ghost hovers over segment 1 and is drawn WIDER than it (its overflow beyond 64 hatched amber,
  "100 > 62"), with a neutral ✕; «waste» the Link segment's sub becomes "2 used · 60 unused" with 60 of its width
  hatched neutral.

b4 SAY: "Neither works. Equal pieces either run out or come up short, and the small ones waste addresses. By the end of today's class, all four will fit in this one block, with room left over."
- SHOW: «Neither» the quarters clear; the lane shows the first attempt tag, "halves: 2 pieces ✕"; «short» the second
  beside it, "quarters: 62 < 100 ✕" (desktop at (270, 248) and (690, 248); phone stacked at (270, 236) and (270, 258), the cards
  shifted down 24); «waste→waste2» a third tag "small pieces waste" pulses in under them (phone: replaces the second line for
  2 s); «end» the tags fade and a "?" pill pops over the bar; «fit→fit4» the bar shows four DASHED ghost segments of DIFFERENT widths, unlabelled except "?"
  (the real plan's widths: 128, 64, 32, 4 addresses; nothing typed); «room» a hatched free end appears with "free?".

b5 SAY: "That's job one on Dana's whiteboard, and there are three more. North clinic is growing from one network to four, and head office doesn't want four new routes for them."
- SHOW: «job» (1.5's media-open): the cards, tags and the building fade in the first 0.25 s, the bar and tiles shrink
  toward card 1 and are at 0 by the time card 1's title types ("New building" / "one /24, four needs") while the board
  draws around it (no shrunken bar stays in the card); «three» three dashed card outlines in slots 2–4; «North» card 2
  title "North grows"; «growing» its sub types "4 nets"; «office» a tiny "HQ" chip pops in the card's corner; «routes»
  the sub ends "→ 1 route?".

b6 SAY: "The new lobby tablet shows an address starting with one sixty-nine dot two fifty-four, and it can't reach anything. And Dana wants every address the clinic uses labeled: private or public, and which class."
- SHOW: «tablet» card 3 title "Lobby tablet" with a small tablet glyph (np-1-2 Glyph `tablet`) in its empty corner;
  «sixty-nine» its sub types "169.254.37.12" in red (a fault); «anything» a small red ✕ beside the glyph; «labeled»
  card 4 title "Label addresses"; «public» its sub types "private?"; «class» it ends "class?".

b7 SAY: "Four jobs, and they're today's three big ideas: carving a block, combining blocks, and the special addresses that mean something on sight."
- SHOW: «Four→jobs» the four cards pulse in turn; «carving» desktop: the right panel heading line "carving" (628, 140) 22 /
  800 with a thin leader to card 1; card 1 glows; «combining» line 2 "combining" (628, 176) and card 2 glows;
  «special» line 3 "special addresses" (628, 212) and cards 3 and 4 glow. Phone: the three words type under the board
  (centred (270, 432) / (270, 466) / (270, 500), 22 / 800), the same glows.

Motion: one main mover per beat (the tiles → the bar → the cards → the cuts → the board). Longest run with nothing
new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: AddrTiles at 26 units; the bar horizontal; segment labels inside only when ≥ 90 units wide (halves, quarters at
120 units each hold ".64/26" (6 chars, ≈ 64 units at 19) and "62"); attempt tags in the y 236–258 lane; the board in
its 1.6 phone geometry with the three words under it.

### 2 · title — Carving, Combining, and Special Addresses (`title-icons`)
visual: `{ kicker: 'Network+ · Chapter 1.7 · Part 2', title: 'Carving, Combining, and Special Addresses', pLines:
['Carving,', 'Combining, and', 'Special Addresses'], sub: 'Subnetting, VLSM, classes, summarization, and the
addresses that mean something on sight.', icons: ['router', 'switch', 'pc', 'server', 'tablet', 'lock'], pill: { text:
'Part 2 of 3', cue: 'part' } }`. Desktop: two lines at 64 ("Carving, Combining, and" / "Special Addresses"). Phone:
`pLines` (Component change C2) three lines at 44 (the longest, "Special Addresses", 17 characters ≈ 434 units < 492).
The title names none of the labs ("What Kind of Address Is That?", "Carve the Block", "One Route for Four").

b0 SAY: "This is chapter one point seven, part two."
- SHOW: icons, kicker and title draw from frame 1; «part» the "Part 2 of 3" pill; «two→almost» the sub fades in.

Motion: one main mover per beat (icons, kicker and title from frame 1; the pill, then the sub). Longest run with nothing new: 5 spoken words ≈ 1.7 s at 175 wpm (2.0 s at 150), under the 6 s gate.
Phone: `pLines` three lines at 44; the sub ≤ 2 lines of ≤ 32 characters; the pill under the sub.

### 3 · map — The chapter map (`part-map`, three parts, current 1)
visual: Part 1's CHAPTER_1_7_MAP (chapter "Chapter 1.7 · IPv4 addressing", parts: [Part 1 "Reading an IPv4 address"
{ items: ['32 bits, two parts', 'Binary in your head', 'Masks and prefixes', 'Network, broadcast, usable'] }, Part 2
"Carving, combining, and special addresses" { items: ['Subnetting', 'VLSM', 'Summarization', 'Private and public',
'APIPA and loopback', 'Classes'] }, Part 3 "Subnetting workout" { items: ['Ten exam patterns', 'h, b and the block'] }]),
current: 1, doneParts: true, donePop: 'single', recap: { part: 0, chips: [['h = 32 − prefix', 'host'], ['hosts = 2^h −
2', 'usable'], ['block = 256 − mask', 'block']] }, brightenCues: { three: 2 }, itemCues: ['i1' … 'i6'] (see b1),
tags: [{ text: '+ 3 scenarios', cue: 'scenarios', at: [<part 2 card centre x>, 468], pAt: [270, <under the open card>] }].
Desktop: three columns, 277 units each; the recap chips sit in Part 1's card under its ticked items at a 27-unit pitch
(the longest, "hosts = 2^h − 2", ≈ 150 units at 19). Phone: Part 2's card open on top; Part 1's one-line card shows ✓
and its line is replaced by each recap chip in turn (the 1.4 behaviour), ending on the third; Part 3's card one line.

b0 SAY: "Here's where we are: class two of three. Last time you read single addresses, with three tools. Host bits are thirty-two minus the prefix. Usable hosts are two to the h, minus two. And the block size is two fifty-six minus the mask's interesting octet. Keep all three handy: today we use them constantly."
- SHOW: «Here's→here» "You are here" on Part 2; «three» Part 3's card brightens for a moment; «single» Part 1's ✓ pops;
  «tools» Part 1's card glows; «Host» recap chip 1 "h = 32 − prefix"; «Usable» chip 2 "hosts = 2^h − 2"; «block» chip
  3 "block = 256 − mask"; «interesting» its "mask" word glows (the interesting octet); «handy» the three chips glow together (phone: the compact card shows chip 3, then a "3 tools ✓"
  line); «constantly» Part 2's items fade in at 35% (previewCue 'constantly', 0.5 s apart, 3 s).

b1 SAY: "Today: subnetting, then VLSM for Dana's building. Then the old address classes, and how CIDR replaced them, with summarization. Then private and public addresses, APIPA and loopback, and three exam scenarios."
- SHOW: items to full on their words, in teaching order: «subnetting→i1», «VLSM→i2», «classes→i6», «summarization→i3»,
  «private→i4», «APIPA→i5»; «scenarios» the "+ 3 scenarios" tag under Part 2's card (desktop (centre, 468); phone
  under the open card).

Motion: one main mover per beat (the ✓ and recap chips in Part 1's card, then Part 2's items lighting one by one). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: Part 2's card open on top, Part 1 and Part 3 one-line cards below it; recap chips replace Part 1's line one at a time; the "+ 3 scenarios" tag under the open card.

### 4 · plan — Class plan (`class-plan` intro)
Rows from `classPlan()` with Part 1's PATHS (assumed: video 1 → pages 1–4 → video 2 → pages 5–10 + 12 → Labs 20, 21,
22 → video 3 → pages 11 + 13 → quiz; see "Class plan rows" and Component change C1). `doneSummary: { label: '✓ Part 1 ·
pages 1–4', ticks: ['prev1', 'prev2'] }`; `laterSummary: { label: 'Then: video 3 · pages 11 + 13 · quiz', ticks:
['v3', 'p3', 'quiz'] }` (Component change C4); rowCues: ['prev1', 'today', 'p', 'l20', 'l21', 'l22', 'v3']; labSlots
{ cue: 'labs' } (no chainCue: each lab starts from a different file); labDesc (≤ 30 characters): { 'ch1-7-what-kind-of-
address': 'A tablet gets APIPA', 'ch1-7-carve-the-block': 'Build the VLSM plan', 'ch1-7-one-route-for-four': 'Four
routes into one' }; lineCues { l20: { desc: 'd20', opens: 'o20' }, l21: { desc: 'd21', opens: 'o21' }, l22: { desc:
'd22', opens: 'o22' } }; rowDesc { p: { d: 'Subnetting → Classes, + page 12: scenarios', p: ['Subnetting → Classes',
'+ page 12: scenarios'] } }; labName { 'ch1-7-what-kind-of-address': 'What Kind of Address Is That?' } (Component
change C3). Heights: desktop 40 + 54 × 5 + 40 = 350 ≤ 396; phone 52 + 64 + 64 + 80 × 3 + 52 = 472 ≤ 522.

b0 SAY: "You've done part one and its first four pages. This video is today's class. Then your homework: pages five to ten, plus the scenarios page, page twelve. Then all three of the chapter's labs."
- SHOW: «one→prev1» the summary row appears and "✓ Part 1" ticks; «four→prev2» "pages 1–4" ticks; «video→today»
  today's row highlighted ("Class: video part 2"); «five→p» the pages row "Read pages 5–10 + 12"; «scenarios» its
  description types; «labs» three dashed lab-row outlines.

b1 SAY: "Lab twenty, What Kind of Address Is That, opens your clinic file from chapter one point six, and a tablet gives itself an APIPA address. Lab twenty-one, Carve the Block, starts a new file and builds today's plan for the new building. Lab twenty-two, One Route for Four, opens your three-clinic file and replaces four routes with one."
- SHOW: «twenty→l20» the Lab 20 row; «opens→o20» its "opens brightwater-1-6-map.pkt" types; «tablet» a small tablet glyph pops at the
  row's right end (rowGlyphs); «APIPA→d20» "~40 min · A
  tablet gets APIPA"; «twenty-one→l21» the Lab 21 row; «starts→o21» "new empty file"; «builds→d21» "~50 min · Build
  the VLSM plan"; «twenty-two→l22» the Lab 22 row; «three-clinic→o22» "opens brightwater-1-6-branches.pkt";
  «replaces→d22» "~45 min · Four routes into one".

b2 SAY: "After that comes part three, the subnetting workout: every exam pattern, worked. Then its two pages, and the chapter quiz."
- SHOW: «three→v3» the later-summary row appears and "Then: video 3" lights; «pages→p3» "pages 11 + 13" lights;
  «quiz» "quiz" lights.
- Phone: lab rows 80 tall, two lines ("~40 min · A tablet gets APIPA" / "opens brightwater-1-6-map.pkt"; the longest
  opens line, "opens brightwater-1-6-branches.pkt", 34 characters ≈ 362 units at 19, fits the 492-unit row).

Motion: one main mover per beat (the summary row ticks, then each row and its lines type in order). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: heights 52 / 64 / 64 / 80 × 3 / 52 = 472 of 522; lab rows two lines (purpose, then opens file); nothing within 24 units of the edge.

### 5 · why-split — Why split a network? (`split-why`, new; DotNet)
Set from frame 1: DotNet at 35%: the dots and one dashed outline (desktop x 90–630, y 120–460; phone x 34–506, y 120–500),
no tag. A three-slot list waits off: desktop right lane x 660–920, slots at y 170 / 250 / 330 (two lines each, 20 /
800 then 19 / 600); phone bottom lane, one slot at a time centred (270, 560) with its sub at (270, 590), and three
small numbered dots at (240 / 270 / 300, 630) that fill as each problem is named.

b0 SAY: "Page five starts with a question: why split a network at all? Picture one big network with a thousand devices on it. It has three problems."
- SHOW: «question» a "?" pill over the outline (desktop (360, 104); phone (270, 104)); «Picture» the dots brighten to
  full, row by row (0.8 s); «thousand» the outline's tag "one network · 1,000 devices" (desktop start-anchored (104,
  484); phone centred (270, 524)); «three» three empty slot outlines (phone: the three small dots).

b1 SAY: "First, noise. Every broadcast, like an ARP request or a DHCP request, reaches every device. A thousand devices means a thousand listeners for every shout."
- SHOW: «noise» slot 1 "1 · noise" (phone: dot 1 fills, the slot reads "1 · noise"); «broadcast» one dot emits a ring
  that expands across the whole grid (1.2 s); «ARP» a small chip "ARP" rides the ring; «DHCP» a second ring with
  "DHCP"; «listeners» every dot flashes once; «shout» the slot's sub "every broadcast hits all".

b2 SAY: "Second, no walls. Everyone can reach everyone directly, so there's no place to put a rule between, say, the staff PCs and the payment terminals."
- SHOW: «walls» slot 2 "2 · no walls"; «directly» a straight line from a staff dot (top-left) to a dot in the far
  corner, then two more lines (anyone to anyone); «rule» a dashed shield glyph floats over the grid with "?" (it finds
  no spot to sit); «payment» three dots in the bottom row get a small card-terminal glyph and the sub "no spot for a
  rule".

b3 SAY: "Third, when something breaks, the problem could be anywhere among those thousand devices."
- SHOW: «Third» slot 3 "3 · trouble anywhere"; «breaks» a dot shows a small red fault dot (a broken device);
  «anywhere» a magnifier wanders over the grid (1.6 s) without finding it.

b4 SAY: "Splitting into subnets fixes all three. Each subnet is a smaller broadcast area. The router between them is where rules can live. And when something breaks, you search one small subnet, not the whole thing."
- SHOW: «Splitting» `groups` 0 → 1 (1.2 s): the dots regroup into four clusters with their own outlines and a router
  in the centre; «broadcast→bc4» a ring from one dot stops at its cluster's outline, and slot 1 gets a ✓; «router»
  the router glows; «rules» a shield lands on it, slot 2 ✓; «search» the magnifier settles on the cluster holding the faulty
  dot, which glows; «whole» slot 3 ✓ (phone: the three dots tick).
- Phone: clusters at (150, 220), (390, 220), (150, 420), (390, 420), router (270, 320); the slot lane shows "✓ all
  three" after the last tick.

Motion: one main mover per beat (a broadcast ring, the direct lines, the magnifier, then the regroup into four subnets). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: a 6 × 6 dot grid, four clusters after the split, the problem list one slot at a time in the bottom lane with three numbered dots.

### 6 · borrow — Borrow host bits (`borrow-bits`, new; AddrTiles, OctetRow, BlockLine, RowTable)
Set from frame 1: AddrTiles as four EMPTY tile outlines with no prefix pill (desktop centred (480, 90); phone (270,
96)); the OctetRow slot (empty dashed cells) below: desktop x0 240, cells 60, y 210–270, places at y 196;
phone x0 62, cells 52, y 200–252, places y 186. Formula lane: desktop right lane x 760–920 (end-anchored at 920, lines
at y 220 / 250 / 280); phone start-anchored at x 300, lines at y 300 / 326 / 352 (right of the pattern list; the
longest, "2^6 − 2 = 62 usable", ≈ 200 units at 19, ends at x 500). Pattern list (b2): desktop mono 22 at x 300, rows y
312 / 340 / 368 / 396; phone mono 21 at x 50, rows y 290 / 316 / 342 / 368 (each ≈ 113 units). BlockLine slot (b4):
desktop x 60–900, y 430–476; phone x 30–510, y 430–470 (phone: no scale numbers; each segment's label ".0", ".64" …
sits inside it and its pattern "00" … above it at y 418). RowTable (b5): desktop header y 214; phone header y 200,
rows y 232 / 258 / 284 / 310 (ends above the bar).

b0 SAY: "So how do you split one? You move the line between network and host to the right. Take the clinic's own block, one ninety-two dot one sixty-eight dot ten dot zero, slash twenty-four."
- SHOW: «split→how» the empty tiles pulse; «line» a vertical rule glows between tiles 3 and 4 (the network | host
  line); «right» the rule nudges right and settles back; «clinic's» tiles 1–3 take the network fill and tile 4 the
  dashed host outline; the octets type as they are spoken: «ninety-two» "192", «sixty-eight» "168", «ten→t10» "10",
  «zero» "0"; «twenty-four» the "/24" pill pops.

b1 SAY: "The whole last octet is host bits: eight of them. Borrow two of those host bits for the network. Now those two bits can number the subnets."
- SHOW: «octet» tile 4 drops into the OctetRow: eight dashed host cells with the bracket "host bits" (places row
  128 … 1 fades in above); «eight» the cells pulse left to right (0.8 s); «Borrow» the divider slides from 0 to 2 (0.8 s)
  and cells 1–2 turn amber-outlined with the bracket "borrowed"; «network→net» the pill becomes "/26" (24 + 2), with a
  tiny "+2" that fades; «number» a tag "= subnet number" over the two borrowed cells.

b2 SAY: "Two bits have four patterns: zero zero, zero one, one zero, and one one. So four subnets. Each borrowed bit doubles the count: three bits would give eight, four bits sixteen. That's the first formula: subnets equals two to the b, where b is the number of bits you borrowed."
- SHOW: «patterns» under the OctetRow a 4-row list types "00 xxxxxx", "01 xxxxxx", "10 xxxxxx", "11 xxxxxx" (in the
  pattern-list slot), 0.7 s apart,
  finishing in 2.8 s, while the two borrowed cells cycle 00 → 01 → 10 → 11 in step; «subnets» tag "4 subnets" beside
  the list; «doubles» a ghost third borrowed cell flashes amber and the tag shows "3 bits → 8"; «sixteen» "4 bits → 16";
  the ghost fades; «formula» the formula lane's line 1: "subnets = 2^b" (24 / 800); «where» its "b" glows; «borrowed#2→bdef» line 2,
  "b = bits borrowed" (19 / 600).

b3 SAY: "And the bits that are left are still host bits: six of them. So each subnet has two to the sixth, sixty-four addresses, and sixty-two you can use. That's the host formula you already know."
- SHOW: «left» the six remaining cells glow (still dashed host); «six» bracket "h = 6"; «sixty-four» formula lane line 3
  "2^6 = 64"; «sixty-two» it becomes "2^6 − 2 = 62 usable"; «know» the recap chip "hosts =
  2^h − 2" flies in from the top lane, sits beside it for 2 s, and fades.

b4 SAY: "Where does each subnet start? The new mask is two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two. Block size: two fifty-six minus one ninety-two is sixty-four. So the subnets start at zero, sixty-four, one twenty-eight, and one ninety-two."
- SHOW: «start» the 4-row pattern list fades; the mask line types under the tiles octet by octet as it is spoken: «mask»
  "255", «fifty-five#2→m2» ".255", «fifty-five#3→m3» ".255", «ninety-two→m192» ".192" (that octet amber: the interesting one);
  «Block» the formula lane shows "256 − 192"; «sixty-four→eq64» it ends "= 64" (the block-size chip glows); «zero→seg0» the
  BlockLine draws (scale 0 / 64 / 128 / 192 / 256) and segment 1 ".0" appears; «sixty-four#2→s64» segment 2 ".64";
  «twenty-eight» segment 3 ".128"; «ninety-two#3→s192» segment 4 ".192", each with a thin dashed connector from its
  pattern ("00", "01", "10", "11" now printed small above each segment: desktop y 418, phone y 418; desktop scale
  numbers sit under the bar at y 496).

b5 SAY: "Fill in the rest with last class's method. Subnet one runs from dot zero to dot sixty-three. Dot zero names it, dot sixty-three is its broadcast, and dot one to dot sixty-two are usable. The other three follow the same way, each one a block of sixty-four."
- SHOW: «rest» the OctetRow, pattern list and formula lane fade (0.4 s) and a RowTable draws in their place: header
  "Subnet (network) · Usable · Broadcast" (desktop header y 214, columns x 80 / 330 / 640, rows y 250 / 290 / 330 /
  370; phone header "Subnet · Usable · bc" y 200, columns x 30 / 190 / 400, rows y 232 / 258 / 284 / 310); «one» row 1
  types ".0 /26 · .1 – .62 · .63"; «names» the ".0" rings; «broadcast» the ".63" rings; «usable» the ".1 – .62"
  rings; «three» rows 2–4 type 0.6 s apart (done in 1.8 s): ".64 /26 · .65 – .126 · .127", ".128 /26 · .129 – .190 ·
  .191", ".192 /26 · .193 – .254 · .255"; «sixty-four→blk» the bar's four segments pulse in turn.
- Phone: RowTable 19 units (".129 – .190" ≈ 125 units at 0.60 from x 190 ends at 315; the bc column from x 400); the
  bar stays at y 430–470 under the table, which ends at y 318.

b6 PIN exam SAY: "On the exam: borrowed bits make the subnets, two to the b. The host bits that are left make the hosts, two to the h, minus two."

Motion: one main mover per beat (the octets typing, the tile dropping into the OctetRow, the divider sliding, the four patterns, the bar's segments, then the table rows). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: one octet at a time (OctetRow 8 × 52 from x 62); the pattern list at x 50 with the formula lane to its right at x 300; the bar under the table at y 430–470 with labels inside its 120-unit segments; no 32-bit rows.

### 7 · two-questions — Two sizing questions (`size-two`, new; HLadder, BlockLine, BitStrip)
Set from frame 1: two empty question cards with dashed outlines. Desktop side by side: Q1 x 40–460, Q2 x 500–920,
y 90–330 (question text 21 / 800 at +34 and +60, HLadder at +100); phone stacked: Q1 x 24–516, y 84–300; Q2 y
316–532 (question 20 / 800 one or two lines, HLadder at +92, results right-aligned in the card). Bottom area: desktop
y 360–500, phone y 548–650 (b4's bars and strip).

b0 SAY: "The exam asks two kinds of sizing question, and they pull in opposite directions. The first: which mask gives at least fifty hosts per subnet?"
- SHOW: «two» both card outlines brighten; «opposite» a double arrow ↔ between them (desktop at (480, 210); phone a
  vertical ↕ at (500, 308)); «first» Q1's line 1 types "At least 50 hosts per subnet."; «mask» line 2 "Which mask?".

b1 SAY: "Work it from the host side. Find the smallest h where two to the h, minus two, is fifty or more. Five host bits give thirty: too few. Six give sixty-two: enough. Six host bits means thirty-two minus six: slash twenty-six."
- SHOW: «host» Q1's HLadder header "h · 2^h − 2"; «smallest» the ladder's first empty row outline; «fifty» a "≥ 50" target tag at the ladder's right; «Five» row "5 ·
  30" with a neutral ✕ "too few"; «Six» row "6 · 62" with ✓; «means» a result line "32 − 6"; «twenty-six» it ends "=
  /26" with a ✓ burst, and the mask "255.255.255.192" types under it (19 units).

b2 SAY: "Now the other way round. A slash twenty-four must be split into five subnets. Which prefix? Think about how many bits you'd have to borrow, before I answer."
- SHOW: «other» Q2 types "Split a /24 into 5 subnets." / "Which prefix?"; «five→five2» the "5" glows amber; «Which» a dashed
  answer slot "/?" at the card's bottom right; «borrow» Q2's HLadder header "b · 2^b" with an empty dashed row.

b3 SAY: "Two bits give four subnets: one short. Three bits give eight: enough. So slash twenty-four plus three: slash twenty-seven, with three subnets spare for later. If you counted subnets instead of hosts, that's exactly the right instinct for this question."
- SHOW: «Two→two3» row "2 · 4" neutral ✕ "one short"; «Three» row "3 · 8" ✓; «plus» the slot types "24 + 3"; «twenty-seven»
  "= /27" ✓ burst, the mask "255.255.255.224" under it; «spare» a tag "8 − 5 = 3 spare"; «counted» a praise-chip outline; «instinct» the small praise chip
  "subnets → borrow bits ✓" (desktop (710, 372); phone the top lane for 2.5 s).

b4 SAY: "Now put the two answers side by side. Slash twenty-seven gives you eight subnets of thirty hosts. Slash twenty-six gives you four subnets of sixty-two. More subnets always means fewer hosts in each, because you're dividing the same thirty-two bits."
- SHOW: «side» both cards shrink to their answer lines (the ladders fade); «eight» a BlockLine under Q2's side cut into
  8 segments, each "30" (desktop x 500–920, y 380–420; phone x 30–510, y 556–592), drawn left to right in 0.8 s;
  «four» a BlockLine under Q1's side cut into 4 segments "62" (desktop x 40–460, y 380–420; phone y 604–640);
  «fewer» a seesaw glyph between them, "subnets ↑ · hosts ↓" (desktop centred (480, 362), between the cards and the
  bars; phone the top lane); «thirty-two» the
  two bars cross-fade into ONE BitStrip of 32 boxes (desktop x 81–879, y 440–462, brackets at y 490; phone x 34–506, y 580–594,
  brackets at y 620) whose divider slides from after box 26 to after box 27 and back, brackets "network" / "host" (19 units) following it.

Motion: one main mover per beat (one ladder row at a time, the answer slot, then the two bars and the 32-box strip). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the two cards stacked; the bars 480 wide (8 × 60 and 4 × 120 units, labels "30" / "62" inside); the 32-box strip has no digits.

### 8 · vlsm-why — Different sizes from one block (`vlsm-why`, new; BlockLine, OctetRow)
Set from frame 1: the open's bar and its four need cards (as in open b1, no attempt, no address tiles), all at full.
The space the tiles used holds this scene's title (desktop y 70–130; phone y 70–140); desktop y 360–516 and phone y
410–650 (under the cards) hold the small OctetRows and then the method card.

b0 SAY: "Back to Dana's building. Equal-sized subnets couldn't do it, because real departments aren't the same size. The fix has a name: VLSM, variable length subnet mask."
- SHOW: «Dana's» card 1's dock chip "New building · one /24, four needs" slides into the dock lane; «Equal-sized» the
  quarters flash on the bar (four equal ghosts, Staff's overflow ✕) and fade; «size» the four need cards resize so
  their widths follow their needs (Staff widest, the link narrowest; 0.8 s); «VLSM» a title "VLSM" (desktop 30 / 900 at
  (480, 96); phone (270, 96)); «variable» its sub "Variable Length Subnet Mask" types (desktop (480, 126) 21; phone
  (270, 128) 20).

b1 SAY: "Every subnet in the block gets its own prefix length, sized to what it needs. And here's the part people mix up: a bigger number after the slash means a smaller subnet. Staff will get a short prefix and a big subnet. The link gets a long prefix and a tiny one."
- SHOW: «own» each need card gets a dashed "/?" pill at its right end; «sized» the pills pulse; «mix» a trap tag "bigger
  /n = smaller subnet" (amber, desktop centred (480, 384); phone the top lane); «Staff» two small OctetRows appear (desktop x0 120 and 540, cells 40, y 420–460; phone stacked x0 110, cells 40, y 430 and 520): row 1
  labelled "Staff · /25" with its divider after cell 1 and seven host cells, and the bracket "7 host bits · big"; «link»
  row 2 "Link · /30", divider after cell 6, two host cells, bracket "2 host bits · tiny".

b2 SAY: "Here's the method, in four steps. One: list every network you need, with its host count. Two: sort them, largest first. Three: for each one, pick the smallest subnet that still fits, and count the router's own interface as one of the hosts. Four: place them back to back from the start of the block."
- SHOW: «method» the trap tag and OctetRows fade; a method card (desktop x 60–900, y 370–510, lines
  at y 396 / 426 / 456 / 486, 20 / 700; phone x 24–516, y 420–620, lines at y 450 / 490 / 530 / 570, 19 / 700, line 3
  wrapping to "3 · smallest that fits" on phones); «One» "1 · list the needs"; «Two→sort» "2 · sort
  largest first" (the four cards shuffle, then settle in size order: they were already in it, so they swap twice and
  return); «Three» line 3's number "3 ·" appears; «smallest» "smallest subnet that fits" types; «router's» each LAN card gets a small "+1 router" chip (the link
  card gets "= 2 routers"); «Four#2→four4» "4 · back to back from .0"; «back» the four cards slide together, edge to edge; «block» the bar's left end (".0") pulses.

Motion: one main mover per beat (the dock chip, the cards resizing, the two small OctetRows, then the method lines). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the title in the tiles' old place (y 96 / 128), the trap tag in the top lane, the two OctetRows and then the method card under the cards (y 410–650).

### 9 · vlsm-build — Carve the block (`vlsm-build`, new; BlockLine, RowTable, LabStrip)
Set from frame 1: dock chip card 1; the BlockLine with no segments: desktop horizontal x 60–900, y 120–166, scale 0 /
128 / 192 / 224 / 256 at y 108 (prefix "172.16.40." at (60, 92)); lanes 1 and 2 under the bar (y 196 and y 220) for narrow segments' labels;
a RowTable header under them (desktop header y 262: "Need" x 60 · "Hosts" x 236 · "Prefix" x 330 · "Subnet" x 468 ·
"Usable" x 586 · "Broadcast" x 790; rows y 302 / 342 / 382 / 422, free row 462; widest cells checked at 0.60: "Lab equipment" x 60–216, "101 → /25 (126)" hosts+prefix split
into "101" (236) and "/25 (126)" (330–425), ".192" (468), ".193 – .222" (586–709), ".223" (790)). Phone: the vertical
BlockLine x 34–82, y 120–632 (2 units per address; scale numbers left of the bar are dropped, each segment's own row
text carries its numbers) with the row text to the right (x 100), and the need column folded into the row text.

b0 SAY: "Let's carve it together, one row at a time. Staff first: a hundred hosts, plus the router, makes a hundred and one. Two to the sixth, minus two, is sixty-two: too small. Two to the seventh, minus two, is a hundred twenty-six: it fits. Seven host bits, so slash twenty-five."
- SHOW: «together→tog0» the table header glows and the first row's slot outline appears; «Staff» table row 1 "Staff" (phone: row text line 1 "Staff · 100" at (100, 150)); «router» "+ 1 router";
  «one#2→h101» the hosts cell "101" (phone "Staff · 101 hosts"); «sixty-two» a tiny ladder chip "h 6 → 62 ✕" (neutral) beside
  the row (desktop (920, 302) end-anchored; phone (500, 178) end-anchored); «seventh» the chip's second line starts "h 7 →"; «fits» it ends "126 ✓"; «twenty-five» the
  prefix cell "/25 (126)" and the chip fades.

b1 SAY: "It starts at the very start of the block, dot zero, and takes a hundred twenty-eight addresses: dot zero to dot one twenty-seven. The router takes dot one, and dot one twenty-seven is the broadcast."
- SHOW: «starts» the bar's ".0" end glows; «zero» segment Staff starts drawing from 0; «twenty-eight» it draws to 128
  (1 s) with "Staff /25" inside (desktop) or the row text line 1 ".0 /25 · Staff" (phone); «twenty-seven» the subnet
  cell ".0" and the broadcast cell ".127" type (phone line 2 "bc .127"); «router→rtr» a small router glyph pins at the
  segment's left edge with ".1"; «broadcast» the usable cell ".1 – .126" (phone line 2 becomes ".1–.126 · bc .127").

b2 SAY: "Exam rooms next: fifty, plus the router, fifty-one. Six host bits give sixty-two, so slash twenty-six. It starts right where staff ended, at dot one twenty-eight, and runs sixty-four addresses, to dot one ninety-one."
- SHOW: «Exam» row 2 "Exam rooms"; «fifty-one» "51"; «sixty-two→p62» "/26 (62)"; «ended» the boundary at 128 pulses;
  «twenty-eight→s128» segment Exam starts at 128 ("Exam /26" inside, 210 units wide desktop); «sixty-four» it draws to 192;
  «ninety-one» cells ".128", ".129 – .190", ".191" type (phone: rows at y 400 (".128 /26 · Exam rooms") and 426).

b3 SAY: "Lab equipment: twenty, plus the router, twenty-one. Five host bits give thirty, so slash twenty-seven, from dot one ninety-two to dot two twenty-three."
- SHOW: «Lab» row 3 "Lab equipment"; «twenty-one» "21"; «thirty» "/27 (30)"; «ninety-two» segment Lab draws from 192
  ("Lab /27" inside, 105 units wide desktop); «twenty-three» to 224; cells ".192", ".193 – .222", ".223" (phone rows at
  y 528 / 554).

b4 SAY: "And the link back to the clinic: two hosts, which are the two routers themselves. A slash thirty has exactly two usable addresses, so it takes a block of four, dot two twenty-four to dot two twenty-seven."
- SHOW: «link» row 4 "Link to clinic"; «routers» "2" with two tiny router glyphs; «thirty→p30» "/30 (2)"; «four» segment
  Link draws at 224–228 (13 units wide on desktop, its label "Link /30" in lane 1 under the bar with a leader; phone: 8
  units tall at y 568–576, its row text ".224 /30 · Link · bc .227" one line at (100, 580) with a 10-unit leader);
  «twenty-seven→e227» cells ".224", ".225 – .226", ".227".

b5 SAY: "All four fit, back to back. And look what's left: dot two twenty-eight to dot two fifty-five, twenty-eight addresses, all together at the end of the block. Room to grow."
- SHOW: «fit» the four segments pulse left to right; «left» the free segment 228–256 hatches in (desktop: 92 units, its
  label "free" inside; phone: y 576–632, row text "free · .228 – .255" at (100, 618)); «fifty-five» the free row in
  the table "free · .228 – .255" (desktop y 462); «addresses» a tag "28 addresses" (desktop under the free segment in
  lane 2 (848, 220) end-anchored; phone appended to its row: "free · .228–.255 · 28"); «together» the free segment
  glows; «grow» chime; the dock chip ticks "New building ✓ · VLSM".

b6 SAY: "That's VLSM: four subnets of four different sizes, from one slash twenty-four. Equal pieces couldn't do that. You'll build this exact plan on a router in Lab twenty-one: the router takes the first address in each subnet."
- SHOW: «VLSM» the four prefix cells /25 /26 /27 /30 glow in turn; «Equal» the attempt tags "halves ✕ · quarters ✕"
  flash in the dock lane's right part (desktop end-anchored (920, 48); phone: the top lane for 2.5 s) and fade;
  «build» the four segments' outlines glow; «Lab→lab21» the table fades (0.4 s) and the LabStrip draws (desktop y 300–364 with the bar above it; phone y 570–640 over a
  dimmed lower bar): "Lab 21 · Carve the Block"; «router#2→rtr2» its sub types "new file · router .1 · .129 · .193, a
  PC in each".
- Phone: the LabStrip covers the Link and free rows (y 568–632), which dim to 25% first; the Staff, Exam and Lab rows
  stay readable above it.

b7 PIN exam SAY: "On the exam: with VLSM, allocate the largest subnet first, and give each need the smallest subnet that still fits it."

Motion: one main mover per beat (one segment drawing at a time with its table cells typing; the ladder chip; the free end; the LabStrip). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the vertical bar (2 units per address) with row text to its right; the /30 is 8 units tall with a one-line label and a leader; the LabStrip covers only the Link and free rows.

### 10 · boundaries — Why largest first (`vlsm-bound`, new; BlockLine, ParkingLot)
Set from frame 1: the finished plan from vlsm-build on the BlockLine (four segments + free), table off. Desktop: the
bar moves to y 150–196 (scale y 138) so two bars fit (b5): the "largest first" bar there, a second bar slot at y
310–356 (scale y 298); a rule lane at y 92 (centred, 22 / 800) and tick-comb lanes under each bar (y 216 and y 376).
Phone: the vertical bar as in vlsm-build (x 34–82); b3–b5 add a second vertical bar x 298–346 with its own row text at
x 364 (rows shortened to ".0 /30", ".32 /27", "hole .4–.31", ".64 /26", ".128 /25"; the first bar's row text shortens
to ".0 /25" … ".228 free" on b3's first cue); the rule lane in the top lane (one line, 19 units).

b0 SAY: "Why largest first? Because of one rule: a subnet must start on a multiple of its own block size. That starting point is called its boundary."
- SHOW: «rule» the rule line "a subnet starts on a multiple of its block size" types (desktop (480, 92); phone: the
  top lane in two parts, "starts on a multiple" then "of its block size"); «multiple» each segment's left edge pulses
  in turn; «boundary» boundary flags drop at .0, .128, .192 and .224 (small flag glyphs above the bar, desktop at y 132;
  phone: short ticks on the bar's right edge at x 86, with the word
  "boundary" once, beside the .128 row).

b1 SAY: "A slash twenty-five, a block of a hundred twenty-eight, can only start at zero or one twenty-eight. A slash twenty-six, a block of sixty-four, only at zero, sixty-four, one twenty-eight or one ninety-two. A slash thirty, a block of four, at any multiple of four."
- SHOW: one tick comb at a time in the lane under the bar (desktop y 216, 19-unit label at x 60; phone: ticks on the
  bar's right edge, x 84–94, with the label in the top lane): «twenty-five» the label "/25 starts:"; «hundred» its
  sub "block 128"; «zero» a tick at 0; «twenty-eight#2→t128» a tick at 128; «twenty-six» the comb clears and the label
  becomes "/26 starts:" (sub "block 64"); «only#2→only26» ticks at 0 / 64 / 128 / 192 draw 0.4 s apart; «ninety-two» the
  comb glows; «thirty» "/30 starts:" (sub "block 4") with a dense comb every 4 (64 ticks, drawn left to right in 0.8
  s); «four#2→any» the comb glows.

b2 SAY: "Largest first, every subnet starts exactly where the last one ended, because each smaller block size divides evenly into the bigger ones. Nothing overlaps, and nothing is wasted between them."
- SHOW: «Largest» the comb fades and the four segments pulse in order; «ended» small arrows hop from each segment's end
  to the next one's start ("127 → 128", "191 → 192", "223 → 224", 19 units, desktop lane y 216; phone beside the rows);
  «divides» a tag "128 ÷ 64 ÷ 32 ÷ 4: each fits the last" (desktop lane y 240 centred; phone the top lane);
  «overlaps» ✓ "no overlaps"; «wasted» ✓ "no gaps".

b3 SAY: "Now try it the other way, smallest first. The slash thirty goes in first, at dot zero, taking dot zero to dot three. Where can the slash twenty-seven start? Not at dot four. Think about its boundary."
- SHOW: «other» the second bar draws empty (desktop y 310–356 with the label "smallest first" start-anchored (60, 290);
  the first bar's label "largest first" (60, 130)); «thirty→l30» the Link /30 segment draws at 0–4 on the second bar;
  «three» its label ".0 – .3" in lane 1 under it; «start» a ghost /27 segment (dashed, "?") hovers at .4; «four» a
  neutral ✕ at .4; «boundary→bnd3» the /27 comb (every 32) appears under the second bar.

b4 SAY: "It has to jump to dot thirty-two, the next multiple of thirty-two. That leaves a hole from dot four to dot thirty-one: twenty-eight addresses stranded in the middle of the plan. If you went straight to the boundary, that's the rule doing its job."
- SHOW: «jump» the ghost slides to 32 and becomes solid "Lab /27" (32–64); «hole» 4–32 hatches amber with the tag
  "hole"; «thirty-one» the tag reads "hole .4 – .31"; «stranded» "28 stranded" (desktop lane 2 under the hole;
  phone its row); «middle→mid4» the hole pulses once; «boundary→praise» a praise chip "boundary first ✓" (desktop end-anchored (920, 48); phone the top
  lane for 2.5 s).

b5 SAY: "Then the slash twenty-six lands at sixty-four, and the slash twenty-five at one twenty-eight. Here, everything still fits. But the free space is now a hole in the middle, not one block at the end. In a bigger plan, every jump leaves another hole, and the free space ends up in scraps."
- SHOW: «twenty-six→l26» Exam /26 draws 64–128 on the second bar; «twenty-five→l25» Staff /25 draws 128–256; «fits» ✓ beside
  the second bar; «middle» the amber hole pulses; «end» the first bar's free end (.228–.255) pulses at the same time,
  the two tagged "28 free" each; «jump→jump5» a small amber ghost hole blinks beside the tag; «scraps» the hole's tag adds "+ a hole per jump" (amber).

b6 SAY: "Here's a picture to hang it on: dividing a parking lot among the tenants of a new building. The biggest tenant gets the biggest section, smaller tenants get smaller sections, and the spare spaces stay together at the far end."
- SHOW: «picture» the second bar and its labels fade; «parking» the first bar cross-fades into a ParkingLot of the same
  size (desktop x 60–900, y 150–230; phone: a vertical lot x 34–82, y 120–632, the bar's own width, row text kept); «tenants» four section
  kerbs appear at the segment edges; «biggest» the Staff section fills with cars and the name "Staff"; «smaller» the
  Exam, Lab and Link sections fill in turn; «spare» the free end's empty spaces glow ("spare").

b7 SAY: "And where the picture breaks: a real lot can have sections of any size, starting anywhere. Subnets come only in powers of two, they must start on their boundary, and each one loses two addresses, one for the network and one for the broadcast."
- SHOW: «breaks» an amber tag "≠ subnets" (desktop (480, 270); phone the top lane); «anywhere» the lot's Lab section
  slides to an odd spot and back (a lot allows it); «powers» the lot cross-fades back into the bar; a lane tag "sizes:
  4, 8, 16 … 128"; «boundary→bnd7» the four boundary flags pulse; «loses» a lane tag "− 2 each"; «broadcast» each segment's first and last address get a
  short tick with a neutral dot (desktop tags "net" / "bc" on the Staff segment only; phone the Staff row's line 2
  glows).

Motion: one main mover per beat (the rule, one tick comb at a time, the hop arrows, the second bar's segments and its hole, the lot cross-fade). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: two vertical bars side by side (x 34–82 and 298–346) with shortened row text; ticks on the bar's right edge; the rule and praise chips in the top lane, one at a time; the lot keeps the bar's width.

### 11 · classes — The five classes (`class-bits`, new; OctetRow, BlockLine as ClassRuler)
Set from frame 1: a first-octet ClassRuler: a BlockLine range 0–256 for the FIRST octet (desktop x 60–900, y 250–296,
scale 0 / 128 / 192 / 224 / 240 / 256 at y 238, its label "first octet" start-anchored (60, 222); phone horizontal x
30–510, y 290–330, scale 0 / 128 / 192 / 256 at y 278, label (30, 262)), empty, at 35%; an OctetRow above it
(desktop x0 240, cells 60, y 120–180, places y 106; phone x0 62, cells 52, y 140–192, places y 126), empty dashed.
Class segments: A 0–128 (desktop 420 wide), B 128–192 (210), C 192–224 (105), D 224–240 (52), E 240–256 (52). Desktop
labels inside A, B, C; D and E label in lane 1 under the bar with leaders. Phone: A 240 wide, B 120, C 60 inside;
D and E (30 units each) in lanes under the bar. Per-class info lines (b2–b4) sit in fixed lanes under the bar: desktop
lane y 330 (ranges) and y 358 (masks), each value centred on its segment (D's and E's in lane 2 at y 386 / y 410 with
leaders); phone: a small 5-row table under the bar (y 380–580, rows at 40: "A · 0 · 1–126 · /8", …) instead of
per-segment lines, because the D and E segments are only 30 units wide.

b0 SAY: "Before CIDR, which comes next, you need the old system it replaced: address classes. Before nineteen ninety-three, the first few bits of an address set the size of its network. The exam still asks about them."
- SHOW: «CIDR» a dashed title slot with a small "→ CIDR next" tag; «classes» the title "Address classes" (desktop
  (480, 74) 26 / 900; phone (270, 84)); «ninety-three» a
  small "before 1993" tag beside the title; «bits» the OctetRow's first cell glows (the first bits of the address);
  «network» the ClassRuler brightens to full; «exam» an exam glyph pops beside the title.

b1 SAY: "Look at the first octet's leading bits. If it starts with zero, it's class A. One zero is class B. One one zero, class C. One one one zero, class D. And one one one one, class E."
- SHOW (each class: the OctetRow types its leading bits with the rest "x", the segment draws on the ruler with its
  leading-bit tag above it): «leading» the OctetRow's first four cells glow (the leading bits); «A→ca» "0xxxxxxx", segment A 0–128 "A · 0…"; «B→cb» "10xxxxxx", segment B "B · 10…";
  «C→cc» "110xxxxx", C "C · 110…"; «D→cd» "1110xxxx", D "D · 1110"; «E→ce» "1111xxxx", E "E · 1111".
- Phone: the leading-bit tags sit inside A, B, C ("A · 0", "B · 10", "C · 110") and in lane 1 for D and E.

b2 SAY: "Turn those bits into numbers, and you get the ranges. Class A runs up to one twenty-seven, because zero, then seven ones, is one twenty-seven. Class B is one twenty-eight to one ninety-one. C is one ninety-two to two twenty-three. D is two twenty-four to two thirty-nine. And E is two forty and up."
- SHOW: «numbers» the OctetRow's places row brightens; «A→ra» A's range "0 – 127" types (desktop lane y 330 under A;
  phone table row 1); «ones» the OctetRow types "01111111" with the value tag "= 127" (0.8 s); «B→rb» "128 – 191";
  «C→rc» "192 – 223"; «D→rd» "224 – 239"; «E→re» "240 – 255".

b3 SAY: "Two of class A's numbers are taken. Zero means this network, and one twenty-seven is loopback, which you'll meet later today. So class A is listed as one to one twenty-six. And notice the boundaries: one twenty-eight, one ninety-two, two twenty-four, two forty. They're the mask values from last class."
- SHOW: «taken» the 0 and 127 ends of segment A get small neutral markers; «Zero» the 0 marker "this network";
  «loopback» the 127 marker "loopback" (desktop lane 2 under A's right end; phone: row 1 of the table gets the note);
  «later» the marker adds "→ later today";
  «twenty-six» A's range retypes "1 – 126" (the 0 and 127 markers stay); «boundaries» flags at 128, 192, 224, 240 pulse;
  «mask» a chip "128 · 192 · 224 · 240 = mask octets" (desktop lane y 220 centred; phone the top lane).

b4 SAY: "The first three classes each came with a default mask. A was slash eight: about sixteen point seven million hosts. B was slash sixteen: sixty-five thousand five hundred thirty-four. C was slash twenty-four: two fifty-four. D is multicast, the group addresses from chapter one point four, and E is experimental. Neither has a default mask. Don't memorize those host counts: just remember A is huge, B is big, and C is small."
- SHOW: «first» segments A, B and C glow together; «default» the mask lane draws (desktop y 358; phone the table's last
  column); «eight» A "/8 · 16.7 M";
  «sixteen#2→mb» B "/16 · 65,534"; «twenty-four» C "/24 · 254"; «multicast» D "multicast" with a small chip "224.0.0.5
  OSPF" (desktop lane 2; phone row 4); «experimental» E "experimental"; «Neither» D and E get "no default mask" (desktop
  lane 2, one tag with leaders to both; phone rows 4 and 5 end "· —").
  «Don't→dont» the three host counts dim to 60% (set aside); «huge» a tag types "A huge" (desktop lane y 440 centred;
  phone (270, 600)); «small» it ends "· B big · C small".

b5 SAY: "To memorize it: the leading bits gain a one each time, zero, one zero, one one zero, and the boundaries are mask values you already know. Now, Dana's fourth job: name the class of the clinic's addresses."
- SHOW: «memorize» a ★ tag "★ 0 · 10 · 110 · 1110 · 1111" (desktop (480, 470) 20 / 800; phone (270, 610)) (★ = "to
  memorize", its words say so; the only ★ in this video); «gain» the ★ tag's bits glow one by one; «zero→z5» the "0 · 10 · 110"
  part pulses as it is spoken; «boundaries→bnd5» a second line "128 · 192 · 224 · 240" (desktop
  (480, 496); phone (270, 636)); «fourth» card 4's dock chip "Labels · class ? · private ?" slides into the dock lane.

b6 SAY: "BookingWeb, ten dot twenty dot one dot ten: first octet ten, class A. The new building, one seventy-two dot sixteen: class B. FrontDesk, one ninety-two dot one sixty-eight: class C. And two twenty-four dot zero dot zero dot five, the OSPF group from chapter one point four: class D."
- SHOW (address chips drop onto the ruler at their first octet, each with a ✓ on its class; desktop chips 20 / 800 in
  lane y 200 above the ruler; phone chips in the top lane one at a time, with a marker on the ruler): «BookingWeb» chip
  "10.20.1.10" drops at 10; «A→ba» A pulses; «building» "172.16.40.130" at 172; «B→bb» B pulses; «FrontDesk»
  "192.168.10.11" at 192; «C→bc» C pulses; «OSPF» "224.0.0.5" at 224; «D→bd» D pulses.

b7 SAY: "One trap. A class only tells you the default mask, never the real one. Take last class's address, the one ending in dot seventy-seven, slash twenty-seven. It's a class C address on a slash twenty-seven subnet. The class comes from the first octet; the prefix says how the network is really divided."
- SHOW: «trap» an amber "trap" tag (desktop (920, 48) end-anchored; phone the top lane); «default→def7» a chip "class →
  default mask only" (desktop (480, 470); phone (270, 610), replacing the ★ lines); «real» it adds "≠ real mask";
  «Last» the OctetRow and the address chips fade and an empty AddrTiles outline draws in their place (desktop centred
  (480, 150); phone (270, 170)); «seventy-seven» the tiles type "192 . 168 . 10 . 77 /27" (the full address, from Part
  1); «C→cl» the first tile glows and a tag "class C → default /24" under it; «subnet» the "/27" pill glows with the
  tag "real: /27"; «first→first7» the first tile pulses; «divided» the /27 pill pulses.

b8 PIN exam SAY: "On the exam: class A is one to one twenty-six. B, one twenty-eight to one ninety-one. C, one ninety-two to two twenty-three. D is multicast, and E is experimental."

Motion: one main mover per beat (the OctetRow's leading bits with one ruler segment at a time, ranges and masks typing in their lanes, chips dropping onto the ruler, the AddrTiles). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: a horizontal first-octet ruler (D and E 30 units each, labelled in lanes) and a 5-row class table under it instead of per-segment lines; the address chips one at a time in the top lane.

### 12 · cidr — Why CIDR replaced classes (`cidr-why`, new; WasteGrid, LogLines)
Set from frame 1: three class pills in a row (desktop at (200, 120), (480, 120), (760, 120), each "A · /8", "B · /16",
"C · /24", 22 / 800, 220 × 46; phone stacked at (270, 96 / 150 / 204), 240 × 42) at 35%.

b0 SAY: "We're about halfway through today's class. Here's the problem with classes. Networks came in only three sizes: about sixteen point seven million addresses, sixty-five thousand, or two fifty-four. A company that needed two thousand addresses was too big for a class C, so it got a whole class B, and more than sixty-three thousand addresses went unused."
- SHOW: «halfway» a small "½ class" pill in the dock lane's right part (desktop end-anchored (920, 48); phone the top
  lane, 2.5 s); «problem» the three pills pulse; «sizes» the three pills brighten; their sizes type as spoken: «million» "16.7 M", «thousand» "65,534",
  «fifty-four» "254"; «company» a company card
  "needs 2,000" (desktop (200, 260); phone (270, 270)); «big» the C pill slides beside it: "254 < 2,000" with a neutral
  ✕; «B→gotb» the B pill glows and the WasteGrid draws (100 cells = 65,534; caption "1 cell ≈ 655 addresses", 19);
  «unused» 3 cells fill with the company fill ("2,000 = 3%") and the other 97 hatch amber, caption "63,534 unused".
- Phone: the grid x 160–390, y 330–560 (22-unit cells), the company card above it, captions under it (y 590 / 616).

b1 SAY: "And every one of those networks needed its own line in every internet router's table. By the early nineteen nineties, addresses were running out, and routing tables were filling up."
- SHOW: «line» a LogLines card "Internet router · routes" (desktop x 560–920, y 300–500, over the grid, which dims to
  25%; phone: over the dimmed grid, x 24–516, y 330–600) adds route lines quickly, one per 0.2 s; «nineties» a date chip "early 1990s"; «out» a counter
  "free addresses ↓"; «filling» the card's lines scroll faster and its count badge climbs.

b2 SAY: "CIDR, classless inter-domain routing, fixed both in nineteen ninety-three by throwing the fixed sizes away: any prefix length, anywhere. That's where the slash notation you've used all chapter comes from. The company needing two thousand addresses gets a slash twenty-one: two thousand forty-six usable."
- SHOW: «CIDR» the card fades; a title "CIDR" (desktop (480, 74); phone (270, 74)); «classless» its sub "Classless
  Inter-Domain Routing"; «ninety-three» "1993"; «any» the three fixed pills fall apart and a slider "/8 · · · /30"
  draws in their place with a thumb that slides along it; «slash» a "/24" pill on the slider pulses; «company→co2» the company card glows and the thumb
  starts sliding; «twenty-one» the thumb stops at /21: the company card reads "/21 → 2,046 usable ✓" and the grid redraws with 98 of 100 cells filled
  (2,000 / 2,046), caption "/21: 46 spare".

b3 SAY: "So CIDR gives you two things. Right-sized networks, like that slash twenty-one. And summarization, also called supernetting: one route that stands in for several networks. That's Dana's second job."
- SHOW: «two» two numbered slots (desktop right lane; phone lower half); «Right-sized» slot 1 "right-sized networks ✓";
  «summarization» slot 2 "summarization"; «supernetting» its sub "(supernetting)"; «second» card 2's dock chip "North
  grows · 4 nets → 1 route?" slides into the dock lane.

Motion: one main mover per beat (sizes typing, the WasteGrid filling and hatching, route lines scrolling, the slider's thumb). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: pills stacked, the grid 10 × 22-unit cells at x 160–390, captions under it, the route card over the dimmed grid.

### 13 · summarize — One route for four (`sum-four`, new; SiteBox, BitStack, LogLines, LabStrip)
Set from frame 1: the 1.6 three-clinic triangle in the left half (np-1-6 SiteBox, s 0.8; desktop HQ (240, 110),
North (110, 250), South (370, 250); phone a row at y 110: North (90, 110), HQ (270, 110), South (450, 110), links
between them) with North's LAN chip "10.1.0.0 · LAN" (desktop the first slot of a 2 × 2 chip block x 30–240 / 250–460,
y 312 / 352, mono 19, each chip ≤ 17 characters ≈ 194 units; phone the 2 × 2 block x 24–264 / 276–516, y 168 / 196);
HQ's routing table as a LogLines card (desktop x 30–460, y 396–500, mono 20: "HQ# show ip route" / "S 10.1.0.0/24 via
172.16.1.2", 28 characters ≈ 336 units; phone x 24–516, y 560–650, mono 19); the right half (desktop x 470–920; phone
y 200–540) empty for the BitStack. Dock chip card 2 in the dock lane.

b0 SAY: "Here's North's news: a grooming wing, a pharmacy, and a boarding area, each with its own network. Ten dot one dot one, ten dot one dot two, and ten dot one dot three, all slash twenty-four, beside the ten dot one dot zero it already has."
- SHOW: «news» North glows; «grooming» a LAN chip "grooming" under North; «pharmacy» "pharmacy"; «boarding» "boarding";
  the chips' addresses type on their words: «ten→t1» "10.1.1.0/24" on grooming; «two» "10.1.2.0/24"
  on pharmacy; «three» "10.1.3.0/24" on boarding; «already» the existing "10.1.0.0/24" chip glows.
- The four LAN chips fill the 2 × 2 block in the Set ("10.1.0.0 · LAN", "10.1.1.0 grooming", "10.1.2.0 pharmacy",
  "10.1.3.0 boarding"; the longest, 17 characters, ≈ 194 units desktop / ≈ 194 phone), each linked to North by a thin
  leader.

b1 SAY: "Head office only has a route for the first one. Ping the pharmacy from HQ, and it fails. You could add three more routes, but with fifty sites, that's how routing tables explode."
- SHOW: «route» the HQ table's S line glows; «Ping» a packet leaves HQ toward North; «fails» it stops at HQ with a red ✕
  (a fault: HQ has no route), and the table card adds the line "ping 10.1.2.1 ….." in red; «three→ghost3» three ghost lines "+ S 10.1.1.0/24 …" (dashed) appear in the card; «fifty» the ghost lines multiply
  into a scrolling stack with the badge "50 sites × …"; «explode» the stack shakes once and fades.

b2 SAY: "Instead, find one block that holds exactly these four. Write each third octet in binary. Zero is eight zeros. One ends in zero one. Two ends in one zero. Three ends in one one. Everything before those last two bits is the same."
- SHOW: «block» the ping clears; the BitStack's four row labels draw ("10.1.0.", "10.1.1.", "10.1.2.", "10.1.3.";
  desktop x0 600, cells 34 (8 × 34 = 272, x 600–872), pitch 50, rows y 150 / 200 / 250 / 300, labels end-anchored at
  x 588 mono 22; phone labels x 24, cells 44 from x 160, rows y 240 / 296 / 352 / 408); «binary» the column headers
  128 … 1 (desktop y 116; phone y 206); «Zero» row 1 types "00000000"; «One#2→r1» row 2 "00000001"; «Two→r2» row 3
  "00000010"; «Three→r3» row 4 "00000011"; «Everything» columns 1–6 glow (all four rows); «same» a dashed outline
  wraps those six columns.

b3 SAY: "So count the shared bits. The first two octets, ten dot one, are sixteen bits that all four share. Plus six more in the third octet. Sixteen plus six is twenty-two. The summary is ten dot one dot zero dot zero, slash twenty-two."
- SHOW: «shared» a dashed divider after column 6 and two brackets on top: "same: 6" over 1–6, "differ: 2" over 7–8;
  «sixteen» the row labels' "10.1." glows and a tag "16 bits"; «six» "+ 6"; «twenty-two» "= 22" (desktop the tags in a
  line at (736, 350): "16 + 6 = 22"; phone (270, 452)); «summary» a result chip "10.1.0.0/22" with its mask
  "255.255.252.0" (desktop (736, 392) and (736, 418); phone (270, 490) and (270, 516); on phones the tag line and
  the result chip fade on b4's first cue, because b4's bracket label and b8's ghost rows use that band).

b4 SAY: "It covers ten dot one dot zero dot zero, up to ten dot one dot three dot two fifty-five. That's exactly North's four networks. On HQ, one route replaces them all. That's job two, and it's exactly what you'll type in Lab twenty-two."
- SHOW: «covers» a bracket spans the four LAN chips and its label types "10.1.0.0 –"; «up» it ends
  "10.1.3.255"; «exactly» ✓; «HQ» the table's S
  line retypes "S 10.1.0.0/22 via 172.16.1.2" (the "/24" → "/22" change glows amber for 1 s, then normal); a ping
  HQ → pharmacy succeeds ✓; «job» chime; the dock chip ticks "North ✓ · /22"; «Lab» the LabStrip "Lab 22 · One Route
  for Four" (desktop over the BitStack's lower area, x 470–920, y 440–504, the stack moving up 30 first; phone y 570–640,
  over the table card, which fades) with its sub "opens your three-clinic file · /22 on HQ, then South".

b5 SAY: "Once you trust the binary, there's a shortcut. Four networks need two bits to count them, so slash twenty-four minus two: slash twenty-two. Eight networks would make a slash twenty-one. But it only works if the first network's third octet is a multiple of the count. Here that's zero, and zero is a multiple of four."
- SHOW: «shortcut» the LabStrip fades; a ★-free shortcut card (desktop x 470–920, y 440–510, two lines 20 / 700; phone
  y 560–640) "N networks → /24 − bits to count N"; «two→b5two» line 2 "4 → 2 bits"; «twenty-two→s22» it ends "→ /22"; «Eight» "8 → 3 bits →
  /21"; «works» a condition-line outline; «multiple» it types "first third octet: a multiple of N"; «Here» the "0" row label glows; «four#2→zero4» "0 ÷ 4 ✓" beside it.

b6 SAY: "Here's one for you. Someone types the summary as slash twenty-three instead. Does that still reach all four of North's networks? Count what a slash twenty-three covers before I tell you."
- SHOW: «one→turn» a "your turn" pill (desktop (920, 48) end-anchored; phone the top lane); «twenty-three» the HQ table line
  retypes "S 10.1.0.0/23 via 172.16.1.2" in amber (being tested); «four» the four LAN chips pulse; «Count» the BitStack
  divider slides from after column 6 to after column 7, the brackets empty to "?".

b7 SAY: "It doesn't. A slash twenty-three shares seven bits in the third octet, so it's a block of only two networks: dot zero and dot one. The pharmacy and the boarding area fall outside it, and HQ can't reach them. If you counted the block's size instead of trusting the number, you found the bug the way the lab does."
- SHOW: «doesn't» a neutral ✕ on the "/23" line; «seven» bracket "same: 7"; «two→two7» a bracket spans rows 1–2 only:
  "10.1.0.0 – 10.1.1.255"; «pharmacy→miss» rows 3–4 and their LAN chips get red ✕ (a fault: unreachable); «reach» an HQ
  ping to 10.1.2.1 fails (red); «size» a praise chip "count the block ✓" (where the "your turn" pill was); «bug» a ✓ lands on the struck "/23"
  line ("bug found").

b8 SAY: "The opposite mistake is a summary that's too short. A slash twenty-one would cover dot zero to dot seven: four networks that don't exist at North. Too long misses networks. Too short claims networks that aren't there."
- SHOW: «opposite» the ✕ clear; «twenty-one» the divider slides to after column 5; «seven→seven8» four ghost rows draw under the
  stack (dashed, amber: "10.1.4." … "10.1.7.", phone rows at y 464 / 492 / 520 / 548 compressed to 28 pitch with no
  cells, labels only) and «exist» the bracket "not at North"; «long» a rule line "/23 too long → misses 2"; «short#2→short2»
  "/21 too short → claims 4"; «there» the divider returns to after column 6 and the HQ line back to "/22" ✓.

Motion: one main mover per beat (the LAN chips, the failed ping, the BitStack rows typing, brackets and the divider, HQ's route line retyping). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the sites in a row at the top, the LAN chips 2 × 2, the BitStack (labels at x 24, cells 44 from x 160), the route card at the bottom; the tag line and result chip fade before b4's bracket label.

### 14 · not-clean — When networks don't line up (`sum-messy`, new; BitStack, BlockLine)
Set from frame 1: the BitStack (from summarize, without the ghost rows) at full; the sites and table off.

b0 SAY: "A second example, and a lesson about planning. Suppose North's four networks had been numbered one to four instead: ten dot one dot one up to ten dot one dot four."
- SHOW: «second» the stack's rows dim; «planning» a small "planning" tag (desktop (920, 48) end-anchored; phone the top
  lane); «numbered» the row labels retype "10.1.1." … "10.1.4."; «up» a bracket spans the labels; «four#3→rows» the bits
  retype "00000001", "00000010", "00000011", "00000100" (0.4 s apart).

b1 SAY: "Four networks need a block of four, and a block of four must start on a multiple of four: zero, four, eight. These start at one, and they cross from the zero-to-three block into the four-to-seven block."
- SHOW: «block» a small BlockLine for the third octet's values 0–8 under the stack (desktop x 520–900, y 400–440, scale
  0 … 8 every 1; phone x 30–510, y 520–560) with two dashed block outlines [0–3] and [4–7]; «multiple» flags at 0, 4,
  8; «one» the cells for 1, 2, 3, 4 fill; «cross» a bracket over 1–4 straddles the boundary at 4, drawn amber; «four-to-seven» the [4–7] outline glows.

b2 SAY: "The shortest single prefix that covers them is slash twenty-one, and it also claims ten dot one dot zero, five, six and seven: networks North doesn't have. So you'd need three routes instead: dot one slash twenty-four, dot two slash twenty-three for two and three, and dot four slash twenty-four."
- SHOW: «shortest» the bracket's outline pulses; «twenty-one» the bracket grows to 0–8; «claims» the cells 0, 5, 6, 7
  get dashed amber fills; «doesn't» their tag "not at North"; «three»
  a route card (desktop x 60–460, y 360–480 mono 20; phone y 580–650 two lines) with three empty lines; «one#2→r1»
  "10.1.1.0/24" (cell 1 rings); «twenty-three» "10.1.2.0/23" (cells 2–3 ring together); «four→r4» "10.1.4.0/24" (cell
  4 rings).
- Phone: the three routes on two lines: "10.1.1.0/24 · 10.1.2.0/23" and "10.1.4.0/24" (mono 19).

b3 SAY: "The lesson: number your networks on boundaries from the start, and they summarize cleanly. That's why companies give each site its own tidy block. The internet's routing table holds about a million routes today, and without summarization it would be many times bigger."
- SHOW: «lesson» a lesson tag outline (desktop (480, 92); phone the top lane); «boundaries» it types "number on
  boundaries"; «cleanly» it ends "→ one clean route";
  «site» the three SiteBoxes return small in the right lane (desktop x 700–900; phone hidden) each with a block tag
  "one block"; «million» a counter "≈ 1,000,000 routes" (desktop (480, 500); phone (270, 640)); «bigger» it gains a
  ghost "× many" in amber.

b4 PIN exam SAY: "On the exam: summarizing makes the prefix shorter, to combine networks into one route. Subnetting makes it longer, to split one network into many."

Motion: one main mover per beat (the rows retyping, the mini bar with its blocks and bracket, the three route lines). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the BitStack as in summarize, the 0–8 bar at y 520–560, the three routes on two lines at the bottom.

### 15 · private — Public and private (`rfc1918`, new; RowTable, BlockLine)
Set from frame 1: a horizon picture: the internet as a cloud across the top (desktop (480, 120) s 0.9, label "internet"
start-anchored (560, 126); phone (270, 120) s 0.6, label below it (270, 172)), a dashed edge line under it (desktop y
214; phone y 214) with R1 on it (desktop (480, 214); phone (270, 214)), and the clinic outline under the line (desktop
x 300–660, y 240–330 with FrontDesk and Records small inside; phone x 140–400, y 240–320). Dock chip card 4 ("Labels ·
class ✓ · private ?").

b0 SAY: "Back to Dana's fourth job, and the other half of each label: public or private? Public addresses are unique across the whole internet, and there aren't enough of them: about four point three billion, for far more devices than that."
- SHOW: «fourth» the dock chip glows; «public» the cloud's label becomes "public addresses"; «unique» one address chip
  "unique" appears on the cloud with a ✓; «internet» the cloud pulses; «billion» a counter "≈ 4.3 billion IPv4" (desktop (760, 72); phone the top
  lane for 2.5 s); «devices» device glyphs pile up beside the counter until they spill past it (amber).

b1 SAY: "So a standard called RFC1918 sets aside three private ranges that anyone may use inside their own network, and thousands of companies use the same ones at once. That works because internet routers refuse to carry them, and NAT at the edge swaps them for a public address, like the NAT gateway in chapter one point three."
- SHOW: «RFC1918» a title "RFC1918 private ranges" (desktop (480, 380) 24 / 800; phone (270, 360)); «private» three
  empty row slots under it (desktop y 420 / 456 / 492; phone y 400 / 440 / 480); «thousands» two more clinic outlines
  (left and right of the first; desktop x 60–260 and 700–900; phone hidden: the one outline gets "× 1,000s") and «same» each gets
  the same "10.x" chip; «refuse» a private packet rises to the edge line and is turned back with a neutral ✕; «NAT» a
  NAT box on R1; «public→pub1» it rewrites the chip from "192.168.10.11" to "public" and the packet passes ✓; «gateway» a
  small tag "ch 1.3: NAT gateway".

b2 SAY: "The three ranges. Ten dot zero dot zero dot zero, slash eight: about sixteen point seven million addresses, the one big companies and cloud networks use. One seventy-two dot sixteen dot zero dot zero, slash twelve: about a million. And one ninety-two dot one sixty-eight dot zero dot zero, slash sixteen: sixty-five thousand five hundred thirty-six, the range in most homes and small offices, and in our clinic."
- SHOW: «ranges» the horizon picture dims to 30% and moves up (desktop the cloud off; the rows take y 140–320); a
  RowTable "Range · Size · Typical use" (desktop header y 140, columns x 60 / 400 / 560; phone header y 120, two-line
  rows: line 1 range + size, line 2 use); «eight» row 1 "10.0.0.0/8"; «million» its size "16.7 M"; «cloud» its use "big companies,
  cloud"; «seventy-two» row 2's range starts typing; «twelve» it ends "172.16.0.0/12"; «million#2→m2» its size "~1 M";
  «ninety-two» row 3's range starts; «sixteen#3→r3» "192.168.0.0/16 · 65,536"; «homes» its use "homes, small
  offices"; «clinic» a chip "clinic: 192.168.10.0/24" beside row 3.

b3 SAY: "The trap is the middle one. Slash twelve is the mask two fifty-five dot two forty dot zero dot zero. Block size: two fifty-six minus two forty, sixteen, counted in the second octet. So the range starts at one seventy-two dot sixteen and ends at one seventy-two dot thirty-one."
- SHOW: «trap» row 2 gets an amber outline; «mask» AddrTiles "255 . 240 . 0 . 0" draw small under the table (desktop
  centred (480, 360), tiles 80; phone (270, 360), tiles 70) with tile 2 glowing from «forty» on; «Block» "256 − 240" beside it; «sixteen» "= 16";
  «second» a BlockLine for the SECOND octet, range 0–48 (desktop x 120–840, y 420–460, scale 0 / 16 / 32 / 48; phone x
  30–510, y 430–470) with the block 16–32 drawn as one segment; «starts» its left edge "172.16" glows; «thirty-one» its
  right edge "172.31".

b4 SAY: "So one seventy-two dot twenty dot five dot one is private. But one seventy-two dot thirty-two, and one seventy-two dot fifteen, are public. And it's exactly one ninety-two dot one sixty-eight: one ninety-two dot one sixty-nine is public too. Exam questions love these edges."
- SHOW: «twenty» a chip "172.20.5.1" drops onto 20 inside the segment ✓ "private"; «thirty-two» "172.32.0.1" drops at
  32, just outside, neutral ✕ "public"; «fifteen» "172.15.0.1" at 15, outside ✕ "public"; «exactly» row 3's "168" glows;
  «sixty-nine» a chip
  "192.169.1.1" by row 3 with ✕ "public"; «edges» the 16 and 31 edges and the "168" in row 3 pulse amber.
- Phone: the chips land in a lane under the second-octet bar (y 500), each with a leader to its spot.

b5 SAY: "A few more ranges aren't private, but aren't ordinary public addresses either. Our labs stand in for the internet with documentation ranges, like R1's two oh three dot zero dot one one three dot one: they're reserved for examples and never used on the real internet. And one hundred dot sixty-four, slash ten, is the shared space providers use for carrier-grade NAT."
- SHOW: «few» the second-octet bar and chips fade; «ordinary» a second small table's header "not private · not public" under the first; «labs» a small "labs
  use:" label; «documentation» row
  "192.0.2.0/24 · 198.51.100.0/24 · 203.0.113.0/24" (phone: three short lines) with "documentation"; «R1's» a chip
  outline "R1:" by it; «three#2→r1ip» it fills "203.0.113.1"; «reserved» the row's use "examples, labs"; «never» a "✕ real
  internet" tag (neutral); «hundred» row 2's range "100.64.0.0/10" types; «shared» its use "shared space";
  «carrier-grade» it ends "carrier-grade NAT".

b6 SAY: "So, Dana's labels. FrontDesk: private, from the one ninety-two dot one sixty-eight range, and class C. BookingWeb: private, the ten range, class A. The new building: private, one seventy-two dot sixteen, class B. R1's internet side: a documentation address standing in for a public one. That's job four done."
- SHOW: both tables fade; a label table "Device · Address · Type · Class" (desktop header y 150, columns x 60 / 250 /
  480 / 760; phone two-line rows "FrontDesk · 192.168.10.11" / "private · class C"): «FrontDesk» row 1; «C→fc» its class
  "C"; «BookingWeb» row 2 "10.20.1.10 · private · A"; «building» row 3 "172.16.40.130 · private · B"; «R1's→r1row» row 4
  "203.0.113.1"; «documentation→doc6» its type "documentation" and class "C" (the class cell in `--text-secondary`: a class still applies); «done» chime; the dock
  chip ticks "Labels ✓".

b7 PIN exam SAY: "On the exam: the private ranges are ten slash eight, one seventy-two dot sixteen slash twelve, which stops at one seventy-two dot thirty-one, and one ninety-two dot one sixty-eight slash sixteen."

Motion: one main mover per beat (a packet at the edge and the NAT rewrite, table rows typing, chips dropping onto the second-octet bar, the label table). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the horizon picture compact, two-line table rows (range + size, then use), the second-octet bar 480 wide with chips landing in a lane under it.

### 16 · apipa — 169.254: nobody answered (`apipa`, new; Dev, Link, Hull)
Set from frame 1: a mini clinic (np-1-6 Dev/Link): R1 (desktop (480, 110); phone (270, 110)), SW1 (480, 250 / 270, 240),
Records server (300, 380 / 110, 380) with a service tag slot, FrontDesk (480, 380 / 270, 380), LobbyTablet (Glyph
`tablet`, (660, 380) / (430, 380)) on Fa0/6 with an address box under it (desktop x 590–730, y 420–480; phone x
360–500, y 420–480); a checklist lane (desktop the free upper-left area, start-anchored at x 40, lines at y 170 / 206 / 242 / 278,
20 / 700, the longest "4 · relay (other subnet)" ≈ 290 units, ending well left of SW1; phone y 520–650, one line per
check at y 540 / 568 / 596 / 624). Dock chip card 3.

b0 SAY: "Dana's third job: the lobby tablet. It's set to get its address from DHCP, but this morning no DHCP server is answering. Watch what it does instead of giving up."
- SHOW: «third» the dock chip "Lobby tablet · 169.254.37.12" glows; «tablet» the tablet glows; «DHCP» its address box
  reads "DHCP: asking…" and a broadcast ring leaves it (reaching SW1, FrontDesk, Records); «answering» Records' tag
  "DHCP: off" in red (a fault) and the ring fades with no reply; «Watch» a second ring, also unanswered.

b1 SAY: "It picks a random address for itself from one sixty-nine dot two fifty-four, slash sixteen, checks that no neighbor is already using it, and carries on. Microsoft calls this APIPA: automatic private IP addressing. Its standard name is IPv4 link-local addressing."
- SHOW: «random» the address box's digits spin; «sixteen» they land "169.254.37.12" with the mask "255.255.0.0" under
  it; «checks» a small ARP probe ring "anyone at .37.12?" with no answer, then ✓; «carries» the address box glows "in use"; «APIPA» a title "APIPA" (desktop
  (760, 160) 26 / 900; phone the top lane); «automatic» its sub "Automatic Private IP Addressing" (desktop two lines
  end-anchored at 920, y 190 / 214; phone centred (270, 300), clear of SW1's label at y 276); «link-local» a third line "= IPv4 link-local".

b2 SAY: "With that address, the tablet can talk to other devices on its own link that did the same thing. But routers never forward one sixty-nine dot two fifty-four, and it has no default gateway. So it can't reach anything beyond its own segment."
- SHOW: «talk» a dashed ghost device "another APIPA device" appears on SW1; «same» its chip "169.254.x.x" and a ✓
  exchange runs between it and the tablet; «routers» a 169.254 packet climbs to R1; «forward» it is turned back with a
  neutral ✕ ("not forwarded"); «gateway» the
  address box adds "gateway: none"; «segment» a dashed hull around SW1's side with the tag "local only".

b3 SAY: "And here's the part people get wrong: one sixty-nine dot two fifty-four isn't a setting to fix. It's a symptom. It means this device asked for an address, and nobody answered. So you go looking for why nobody answered."
- SHOW: «wrong» an amber "trap" tag; «setting» it reads "trap: not a setting"; «symptom» a stamp "SYMPTOM: DHCP failed" over the address box;
  «asked» the tablet's first ring replays; «answered→nobody» it fades unanswered; «answered#2→why» Records' red "DHCP: off" pulses with a "?" beside it.

b4 SAY: "Four checks, in order. Is the cable connected, with the link light on? Is the switch port enabled, and in the right VLAN? Is the DHCP server running, with free addresses left in its pool? And if the server is on another subnet, is the router relaying the requests?"
- SHOW (each check types in the checklist and lights its part of the map): «cable» the tablet's cable glows; «light» "1 ·
  link light"; «switch» SW1's Fa0/6 port glows; «VLAN» "2 · port on + VLAN"; «running» Records glows; «pool» "3 · DHCP
  server + pool"; «subnet» R1 glows; «relaying» "4 · relay (other subnet)".

b5 SAY: "For the tablet, it's check three: Records' DHCP service is off. In Lab twenty, you'll turn it on with a pool from dot one hundred to dot one forty-nine, and the tablet gets a real address. That's job three solved."
- SHOW: «three→c3» check 3 ✓ (the others stay unticked: not the cause); «off» "DHCP: off" pulses; «Lab» the
  checklist fades and the LabStrip draws (desktop y 456–520; phone y 570–640): "Lab 20 · What Kind of Address Is That?"
  with its sub "opens brightwater-1-6-map.pkt"; «turn» Records' tag flips to "DHCP: on" (`--text-primary`);
  «pool→pool5» a pool chip ".100 –" types beside Records; «forty-nine» it ends ".149"; «real» the tablet's box retypes
  "192.168.10.100" ✓; «solved» chime; the dock chip ticks "Lobby tablet ✓ · APIPA".

b6 PIN exam SAY: "On the exam: one sixty-nine dot two fifty-four means DHCP failed, and the device can reach only its own local segment."

Motion: one main mover per beat (broadcast rings, the spinning digits, a packet turned back, the stamp, one checklist line at a time, the LabStrip and the new address). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: the mini clinic in a column (R1, SW1, then Records / FrontDesk / tablet), the APIPA title in the top lane and its sub at y 300, the checklist at y 540–624, then the LabStrip in the same band.

### 17 · loopback — 127: talking to yourself (`loopback`, new; LoopPC, LogLines, TicketCard)
Set from frame 1: LoopPC (desktop PC at (240, 260) with its 3-row stack "apps / TCP/IP / network card" at x 300–440,
y 170–330 and a cable down to a switch (240, 460); phone PC (140, 220), stack x 200–330, y 140–300, cable to (140,
420)); a terminal card slot (desktop x 520–920, y 150–330; phone x 24–516, y 440–560).

b0 SAY: "The other range on this page is one twenty-seven, slash eight: loopback. Anything sent to it never leaves the device. It's handed straight back to the device's own network software. The usual address is one twenty-seven dot zero dot zero dot one, and the name localhost points to it."
- SHOW: «loopback» a title "127.0.0.0/8 · loopback" (desktop (480, 74); phone (270, 74)); «leaves» a packet leaves the
  "apps" row, goes down to "TCP/IP" and curls back up (the loop arrow) without reaching "network card"; «software» the
  TCP/IP row glows; «usual» a chip outline on the loop; «twenty-seven#2→chip» it types "127.0.0.1"; «localhost» "= localhost" types after it.

b1 SAY: "That makes it a test. Ping one twenty-seven dot zero dot zero dot one, and you're testing the computer's own TCP/IP software, without touching the network card or the cable. If it fails, the problem is inside the computer. If it works, the computer is fine, and the fault is further out."
- SHOW: «test» the terminal card draws; «Ping» "C:\> ping 127.0.0.1" types; «testing» "Reply from 127.0.0.1" ×2
  (0.5 s apart); «software→sw1» the TCP/IP row glows; «card» the network card row and the cable dim with a tag "not tested"; «fails» a small branch tag "✕ →
  inside the PC" (red: a fault case) under the card; «works» a second tag "✓ → look further out" and the cable / switch
  glow.

b2 SAY: "Developers use it too. A web server running on their own laptop is opened at localhost, port eighty-eighty, and nothing crosses the network."
- SHOW: «Developers» a small code glyph "</>" pops beside the PC; «laptop» the PC becomes a laptop glyph; «localhost→lh2»
  the terminal card turns into a browser bar
  "http://localhost:8080"; «crosses» the cable stays dark with a ✓ "no traffic out".

b3 SAY: "Now the mix-up the exam loves. The loopback address, one twenty-seven, is the device talking to itself. A router's loopback interface, like R1's Loopback zero, is something else: a virtual interface you give an ordinary address."
- SHOW: «mix-up» the terminal / browser card fades and the picture slides to the left half (desktop x 40–440; phone the top half y 90–300); «address» the
  heading "loopback address" types over it; «itself» the loop pulses; «interface» the right half draws R1 (desktop (680, 220); phone (270, 400))
  under the heading "loopback interface" and «virtual» a dashed virtual-port box "Loopback0"; «ordinary» it gets the chip
  "10.255.255.1".

b4 SAY: "R1's is ten dot two fifty-five dot two fifty-five dot one. You added it for the syslog test in chapter one point four's labs, and other devices can reach it. Same word, different things."
- SHOW: «R1's» the chip pulses; «added» a small "+" badge on the Loopback0 box; «syslog» a tag "added in ch 1.4 · syslog test"; «reach» a ping from a small PC beside R1
  reaches Loopback0 ✓; «different» a "≠" between the two halves (desktop (480, 260); phone (500, 320)).

b5 SAY: "Three quick tickets to put this together. A lobby tablet shows one sixty-nine dot two fifty-four dot thirty-seven dot twelve: that's APIPA, so check its link and the DHCP pool. A PC can't ping one twenty-seven dot zero dot zero dot one: its own network software is broken, so fix that before touching any cable."
- SHOW: «tickets» the two halves fade; three KIT TicketCards (desktop side by side x 40–320 / 340–620 / 640–920, y
  120–420; phone stacked y 90–270 / 280–460 / 470–650, each 492 wide); «tablet» ticket 1 "169.254.37.12" ; «APIPA» its
  stamp "APIPA → check link + DHCP"; «ping→t2» ticket 2 "can't ping 127.0.0.1" (red); «software→sw5» its stack glyph; «broken» its stamp "own stack broken".

b6 SAY: "And a PC shows one ninety-two dot one sixty-eight dot ten dot one oh five, but can't reach the internet while its neighbors can. That's not APIPA: DHCP worked, it's an address from Records' pool. So check its gateway and DNS settings, bottom up, like chapter one point one."
- SHOW: «PC» ticket 3's outline; «five» it types "192.168.10.105"; «internet» "· no internet" (red);
  «neighbors» "neighbors OK ✓"; «APIPA→notap» a neutral tag "not APIPA"; «pool» a chip "in
  Records' pool .100–.149 ✓"; «gateway» its stamp "check gateway + DNS".

Motion: one main mover per beat (the looping packet, terminal lines, the browser bar, the two halves, then one ticket at a time). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the PC and stack in the top half, the terminal card at y 440–560, the two halves stacked (address on top, interface below), the three tickets stacked full width.

### 18 · scenarios — Given a scenario (`scenario-three`, new; BlockLine, AddrTiles, RoomPlan)
Set from frame 1: three scenario tabs along the top (desktop pills at x 220 / 480 / 740, y 78: "1 · printer", "3 · two
hosts", "4 · meeting room", 20 / 800; phone pills at x 100 / 270 / 440, y 72: "1 · printer", "3 · hosts", "4 · room",
19) at 35%, the work area under them empty.

b0 SAY: "The objective says given a scenario: the exam describes a situation and asks you to pick or fix an address. Here are three of the chapter's scenarios, each using a tool from today. Scenario two was last class's opening ticket."
- SHOW: «scenario» a title "Given a scenario…" (desktop (480, 130); phone (270, 130)); «pick» a small address chip
  with a "?" under it; «three» the three tabs brighten; «two» a dimmed "2" tab slots in between tabs 1 and 3 with "Part
  1 ✓" and fades.

b1 SAY: "Scenario one: a new printer goes in the exam-room subnet from Dana's plan, dot one twenty-eight, slash twenty-six. Which of these can it use: dot one twenty-eight, dot one fifty, dot one ninety-one, or dot two hundred?"
- SHOW: «one» tab 1 lights, the title fades; «printer» a printer glyph (desktop (120, 220); phone (60, 186)); «exam-room»
  the new building's BlockLine draws with the plan from vlsm-build (desktop x 60–900, y 300–346; phone horizontal x
  30–510, y 330–370, labels in lanes) and the Exam /26 segment glows; «twenty-six» an AddrTiles "172.16.40.128 /26"
  (desktop (520, 200); phone centred (270, 250), x 49–491); «Which» four candidate chips in a row (desktop y 430 at x 180 / 380 / 580 /
  780; phone y 470 at x 90 / 210 / 330 / 450): «twenty-eight#2→c128» ".128", «fifty» ".150", «ninety-one» ".191",
  «hundred» ".200".

b2 SAY: "Block size sixty-four, so the subnet runs from dot one twenty-eight to dot one ninety-one. Dot one twenty-eight is the network address and dot one ninety-one is the broadcast: neither can go on a device. Dot two hundred is outside, in the next block, which in Dana's plan is the lab equipment. That leaves dot one fifty."
- SHOW: «sixty-four» the exam segment glows; «twenty-eight→e128» its left edge labels ".128"; «ninety-one→e191»
  its right edge ".191"; «network» the ".128" chip drops onto the left
  edge with a neutral ✕ "network"; «broadcast» ".191" onto the right edge ✕ "broadcast"; «outside» ".200" drops past the
  exam segment's right edge; «lab» it lands in the Lab /27 segment ✕ "other subnet"; «fifty→ok150» ".150" drops inside the exam segment with ✓ and a burst.

b3 SAY: "Scenario three: Host A is ten dot ten dot five dot twenty, slash twenty-three, and Host B is ten dot ten dot four dot two hundred, slash twenty-three. Same subnet? Find each one's block."
- SHOW: «three→s3» tab 3 lights and the printer work fades; «A→ha» a host card "Host A · 10.10.5.20 /23" (desktop (240,
  180); phone (270, 160)); «twenty-three» A's "/23" pill pops; «B→hb» "Host B · 10.10.4.200 /23" (desktop (720, 180); phone (270, 210)); «Same» a "same
  subnet?" pill between them.

b4 SAY: "Slash twenty-three is the mask two fifty-five dot two fifty-five dot two fifty-four dot zero. The interesting octet is the third one, and the block size is two fifty-six minus two fifty-four: just two. So the blocks go zero, two, four, six. Host A's third octet, five, is in the four-to-five block. Host B's, four, is in the same block."
- SHOW: «mask» a mask line starts typing (desktop (480, 250); phone (270, 260)); «fifty-four» it ends "255.255.254.0";
  «third» its third number glows amber; «block» "256 − 254" types; «two#6→blk2» "= 2"; «blocks» a BlockLine for the THIRD octet, range 0–8 (desktop x 120–840, y 320–360; phone x 30–510,
  y 320–360), cut into blocks; «six» their labels [0–1] [2–3] [4–5] [6–7] type; «five» Host A's marker drops at 5; «B's» Host B's marker drops at
  4, both in [4–5], which glows.

b5 SAY: "Both are on ten dot ten dot four dot zero, slash twenty-three, which runs up to ten dot ten dot five dot two fifty-five. Same subnet: they talk directly. Notice ten dot ten dot four dot two fifty-five is an ordinary host here: only the block's very first and last addresses are reserved. But ten dot ten dot six dot twenty would sit in the next block, six to seven: a different subnet."
- SHOW: «Both» a bracket over [4–5]; «twenty-three→b23» its label "10.10.4.0/23"; «runs» "→ 10.10.5.255"; «Same→same5» the
  "same subnet?" pill turns "same subnet ✓"; «directly» an A ↔ B line with ✓; «Notice» a marker at the 4|5 seam;
  «ordinary» a chip "10.10.4.255 = a host ✓" at the 4|5 seam (desktop lane under the bar; phone y 400); «reserved» the
  bracket's two ends get small "net" / "bc" ticks; «six→six5» a ghost chip "10.10.6.20" appears; «next» it drops into [6–7], which glows; «different» a neutral ✕
  "other subnet".

b6 SAY: "Scenario four: every laptop in one meeting room shows a one sixty-nine dot two fifty-four address. Laptops everywhere else are fine. Where do you look first?"
- SHOW: «four» tab 4 lights; the RoomPlan draws (desktop x 60–900, y 130–500; phone x 24–516, y 110–520): the meeting
  room on the left with four laptops and its switch, a corridor switch, two other rooms with PCs, a closet with the DHCP
  server and a router; «room» the meeting room's laptops show "169.254" in red (a fault); «everywhere» the other rooms'
  PCs get ✓; «first» a "?" over the plan.

b7 SAY: "One sixty-nine dot two fifty-four means DHCP failed, but only here. Since everyone else gets an address, the DHCP server itself is probably fine. Suspect what's special about this room: its switch, its uplink, or its ports' VLAN. And if the room is on its own subnet, check the router's DHCP relay for it."
- SHOW: «only» the meeting room outline glows; «everyone» the other rooms' ✓ pulse; «fine» the DHCP server gets a ✓; «switch» the room's switch glows with a
  "1?" tag; «uplink» its uplink to the corridor switch glows "2?"; «VLAN» the room's ports glow "3? VLAN"; «subnet» a dashed outline marks the room's own subnet; «relay» the
  router glows "relay?".

Motion: one main mover per beat (one candidate chip dropping at a time, the host markers on the third-octet bar, one part of the room plan glowing at a time). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: tabs at y 72, AddrTiles centred at y 250, the plan bar horizontal with labels in lanes, chips in a row at y 470; host cards stacked; the room plan full width.

### 19 · final — Dana's whiteboard, done (`carve-final`, new; Whiteboard, PairList)
Set from frame 1: the Whiteboard with its four cards (no ticks) as in the open; the right panel empty (desktop x
628–920; phone under the board y 410–650).

b0 SAY: "Let's close Dana's board. The new building: VLSM, largest first, a slash twenty-five, twenty-six, twenty-seven and thirty, with twenty-eight addresses free at the end."
- SHOW: «board» the four cards pulse in turn; «building» card 1 highlights; «largest» its answer line 1 types "/25 /26
  /27 /30"; «free» line 2 "28 free at .228"; «end» card 1's ✓ lands.

b1 SAY: "North: one summary route, ten dot one dot zero dot zero, slash twenty-two, instead of four. The tablet: APIPA, a DHCP failure, not a setting. And every address labeled by type and by class."
- SHOW: «North» card 2 highlights; «summary» line 1 types "10.1.0.0"; «twenty-two» it ends "/22"; «four» line 2 "one route at HQ" and ✓; «tablet» card
  3 highlights, its red sub turns `--text-secondary`; «APIPA» line 1 "APIPA = no DHCP"; «setting» line 2 "turn on the
  pool" and ✓; «labeled» card 4: line 1 "private or doc", line 2 "class A, B or C", ✓, and all four cards pulse together
  (chime `labeled`).

b2 SAY: "And four look-alikes to keep straight. Subnetting makes the prefix longer to split a block; summarizing makes it shorter to combine blocks. VLSM is different sizes inside one block; CIDR is any prefix, anywhere. APIPA is self-assigned after a failure; the private ranges are assigned on purpose. And a class is only the default mask, never the real one."
- SHOW: the PairList heading "Look-alikes" (desktop (628, 104); phone (34, 432)); each row's two halves type on their words:
  «Subnetting» row 1 "subnetting" with a bar-splitting glyph; «summarizing» "↔ summarizing" with two bars joining;
  «VLSM» row 2 "VLSM"; «CIDR» "↔ CIDR"; «APIPA→ap2» row 3 "APIPA"; «private» "↔ RFC1918"; «class» row 4 "class";
  «real» "↔ prefix", and the four rows glow in turn.
- Desktop rows at y 150 / 200 / 250 / 300 (20 / 800, the longest "subnetting ↔ summarizing" ≈ 270 units, x 640–910);
  phone rows at y 470 / 510 / 550 / 590 (19).

Motion: one main mover per beat (one answer line at a time, then one look-alike half at a time). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the board in its 1.6 phone geometry, the look-alike rows under it at y 470–590.

### 20 · next — Part two, done (`part-map` closing)
visual: as the map scene (three parts), current 1, doneCues ['d1' … 'd6'], moveCue 'move', nextItemCues ['n1', 'n2'].

b0 SAY: "Here's the map again. Today: subnetting, VLSM, the classes, summarization, private and public, APIPA and loopback. All done."
- SHOW: «map→here» the cards; ticks on «subnetting→d1», «VLSM→d2», «classes→d6», «summarization→d3», «private→d4»,
  «APIPA→d5»; «done» chime.

b1 SAY: "Next class is the workout: ten exam patterns, each one solved with the same three numbers: h, b, and the block size."
- SHOW: «Next→move» "You are here" moves to Part 3 (phone: Part 2 folds, Part 3 opens); «patterns→n1» its first topic
  lights; «numbers» the second topic's outline flashes; «block→n2» it lights.

Motion: one main mover per beat (ticks on each topic, then "You are here" moving). Longest run with nothing new: 7 spoken words ≈ 2.4 s at 175 wpm (2.8 s at 150), under the 6 s gate.
Phone: Part 2's card folds and Part 3's opens on the move cue (the 1.4 behaviour).

### 21 · homework — Homework (`class-plan` homework)
rowCues: ['p', 'l20', 'l21', 'l22', 'next']; previewRows: true; pagesDesc: [['VLSM table p6', 'vlsm'], ['summary in
binary p7', 'binary'], ['special ranges p8–9', 'ranges']]; lineCues: { l20: { desc: 'd20', opens: 'o20' }, l21: { desc:
'd21', opens: 'o21' }, l22: { desc: 'd22', opens: 'o22' } }; labDesc as in the plan scene; rowDesc for the pages row:
{ d: '+ page 12: the scenarios', p: [...] } typed with `descAppend` on 'twelve'; `sub: { d: 'Before the next class ·
about 3 hours over 2 evenings', p: 'About 3 hours · 2 evenings' }`, subCue 'evening'; rowGlyphs { l20: [['tablet',
'tablet']], l21: [['router', 'router'], ['mask', 'mask']] } (Glyph kinds from Component change C5); descAppend { l21:
{ d: [['step 6: one more subnet', 'free', 1], ['· pattern 10, p.11', 'pattern', 1]], p: [] } } (desktop: right-aligned
under the row's right-hand text; phone: the row's two lines are full, so the same two parts type into the header sub
line's place for 3 s, "step 6 · pattern 10, p.11"); rowPulse { second: 'l21', swaps: 'l22', APIPA: 'l20' }. Five rows:
desktop 5 × 72 = 360 (y 116–476); phone 5 × 80 = 400 (y 118–518). A notes line under the rows (desktop y 500, one
line; phone two lines at y 560 / 586, 19 units): "saves …-1-7-addresses, -vlsm, -summary" / "later labs open them"
(desktop joined with ": ", ≈ 640 units).

b0 SAY: "That's today's class. Your homework: read pages five to ten, and the scenarios page, page twelve, about forty-five minutes. The VLSM table, the summary in binary, and the special ranges are all there to study slowly."
- SHOW: «class» the rows' frame; «five→p» the pages row; «twelve» "+ page 12: the scenarios" types; «forty-five→min45»
  "~45 min" pulses at the row's right; pagesDesc types on «VLSM→vlsm», «binary», «ranges»; «slowly» the row glows.

b1 SAY: "Then the labs, in number order. Lab twenty, What Kind of Address Is That, about forty minutes, the same evening as the reading. It opens the clinic file Lab seventeen saved, and the tablet you met today gets APIPA, and then a real address."
- SHOW: «twenty→l20» the Lab 20 row; «forty→d20» "~40 min · A tablet gets APIPA"; «evening» the header sub "about 3
  hours over 2 evenings" pulses (subCue); «opens→o20» "opens brightwater-1-6-map.pkt"; «tablet» the tablet glyph pops
  at the row's right end; «APIPA» the row's description glows; «real» the glyph gets a ✓.

b2 SAY: "On a second evening, Lab twenty-one, Carve the Block, about fifty minutes, in a new file: today's plan on a router, and one wrong mask to find. Its last step fits one more subnet into the free space, and pattern ten on page eleven helps with it. Then Lab twenty-two, One Route for Four, about forty-five minutes. It opens the three-clinic file from Lab eighteen, and swaps four routes for one."
- SHOW: «second» the sub's "2 evenings" pulses; «twenty-one→l21» the Lab 21 row; «fifty→d21» "~50 min · Build the VLSM
  plan"; «file→o21» "new empty file"; «router» a router glyph pops at the row's right end (rowGlyphs); «mask» a second
  glyph, a small amber "/24?" mask tag; «free» descAppend line 1 "step 6: one more subnet" (desktop: right-aligned
  under the row's right-hand text; phone: the row's sub line); «pattern» it ends "· pattern 10, p.11"; «twenty-two→l22»
  the Lab 22 row; «forty-five→d22» "~45 min · Four routes into one"; «opens→o22» "opens
  brightwater-1-6-branches.pkt"; «eighteen» a small "from Lab 18" tag at the opens line's end (desktop only; phone:
  the opens line glows); «swaps» the row's description glows.

b3 SAY: "Keep the files they save, because later labs open them. Then come back for part three, the subnetting workout. I'll see you there."
- SHOW: «files» the notes line types; «later» it glows; «three→next» the "Next class: video part 3" row with
  "Subnetting workout"; «there» its description glows.

Motion: one main mover per beat (one row and its lines at a time, glyphs popping at the row ends). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: rows 80 tall (y 118–518), the notes on two lines at y 560 / 586, the Lab 21 append shown in the sub line's place for 3 s.

---

## Class plan rows
Learning path (owned by Part 1's plan; this part assumes the brief's shared decision): video 1 → pages 1–4 → **video 2**
→ pages 5–10 + page 12 (scenarios) → Lab 20 → Lab 21 → Lab 22 → video 3 → pages 11 + 13 → quiz. All rows come from
`classPlan()`.
- **PATHS entry** (Component change C1): the pages steps are not contiguous (5–10 plus 12; then 11 plus 13). This plan
  assumes ONE row per pages step via a new `also` field (`{ kind: 'pages', from: 5, to: 10, also: [12] }` → label "Read
  pages 5–10 + 12"). If Part 1 chose two plain rows instead ("Read pages 5–10", "Read page 12"), the intro still fits
  with `laterSummary` (desktop 40 + 54 × 6 + 40 = 404: 8 over, so the today row drops to 46; phone 52 + 64 × 3 + 80 ×
  3 + 52 = 536: 14 over, so the two pages rows drop to 57) and the homework gets six rows (desktop 6 × 64 = 384 ≤ 396;
  phone 64 + 64 + 80 × 3 + 64 = 432 ≤ 522), so either way works; the `also` form reads better and is one row on the
  end screen too.
- **Intro (plan):** one done-summary row "✓ Part 1 · pages 1–4" (40 / phone 52) → today's video "Class: video part 2"
  (54 / 64) → "Read pages 5–10 + 12" (54 / 64; description "Subnetting → Classes, + page 12: scenarios") → Lab 20 → Lab 21
  → Lab 22 (54 / 80 each; "~40 min · A tablet gets APIPA" + "opens brightwater-1-6-map.pkt"; "~50 min · Build the VLSM
  plan" + "new empty file"; "~45 min · Four routes into one" + "opens brightwater-1-6-branches.pkt") → one later-summary
  row "Then: video 3 · pages 11 + 13 · quiz" (40 / 52, Component change C4). Desktop 350 ≤ 396; phone 472 ≤ 522. No
  chain arrows (labSlots without `chainCue`: Lab 20 continues Lab 17's file, Lab 21 is new, Lab 22 continues Lab 18's).
- **Homework (homework):** pages 5–10 + 12 (~45 min; pagesDesc "VLSM table p6 · summary in binary p7 · special ranges
  p8–9", "+ page 12: the scenarios") → Lab 20 (~40 min, **evening 1** with the reading, opens brightwater-1-6-map.pkt,
  saves brightwater-1-7-addresses.pkt, which chapter 1.8's Lab 23 opens) → Lab 21 (~50 min, **evening 2**, new empty
  file, saves brightwater-1-7-vlsm.pkt, which chapter 2.1's Lab 28 opens; "step 6: one more subnet · pattern 10, p.11")
  → Lab 22 (~45 min, evening 2, opens brightwater-1-6-branches.pkt, saves brightwater-1-7-summary.pkt, which chapter
  1.8's Lab 24 opens) → **Next class: video part 3 "Subnetting workout"**. Sub: "Before the next class · about 3 hours
  over 2 evenings" (phone "About 3 hours · 2 evenings"). Evening 1 ≈ 45 + 40 = 85 min; evening 2 ≈ 50 + 45 = 95 min;
  total ≈ 180 min, spoken as "about three hours" only through the sub (the narration names each lab's time). Lab
  number order (the 1.6 lesson); every lab comes after the pages it needs (all pages are read on evening 1).
- **Lab pointers inside class** (each short; the lab explains its own output): Lab 21 at vlsm-build b6 (LabStrip: "new
  file · router .1 · .129 · .193, a PC in each"); Lab 22 at summarize b4 (LabStrip: "opens your three-clinic file · /22
  on HQ, then South") and summarize b7 ("the way the lab does": its /23 step); Lab 20 at apipa b5 (LabStrip: "opens
  brightwater-1-6-map.pkt", then the pool .100–.149 drawn on Records). Lab 20's address inventory (step 4) is the
  "label every address" card, solved in classes b6 and private b6.
- labDesc (≤ 30 characters): Lab 20 "A tablet gets APIPA" · Lab 21 "Build the VLSM plan" · Lab 22 "Four routes into one".

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** two-questions b2 → b3: "A slash twenty-four must be split into five subnets. Which prefix? Think about how many
  bits you'd have to borrow, before I answer." → "Two bits give four subnets: one short. Three bits give eight: enough.
  So slash twenty-four plus three: slash twenty-seven… If you counted subnets instead of hosts, that's exactly the right
  instinct for this question." (check subnetting 1; quiz Q11 uses the same 2^b)
- **G2** boundaries b3 → b4: "Where can the slash twenty-seven start? Not at dot four. Think about its boundary." → "It
  has to jump to dot thirty-two… If you went straight to the boundary, that's the rule doing its job." (check vlsm 1)
- **G3** summarize b6 → b7: "Someone types the summary as slash twenty-three instead. Does that still reach all four of
  North's networks? Count what a slash twenty-three covers before I tell you." → "It doesn't. A slash twenty-three
  shares seven bits… If you counted the block's size instead of trusting the number, you found the bug the way the lab
  does." (quiz Q6; Lab 22 step 4)
- The three praise lines are worded differently (the instinct named, the rule doing its job, the bug found the lab's way).
- Check-ins before big steps: borrow b0 ("So how do you split one?"), vlsm-why b2 ("Here's the method, in four steps"),
  vlsm-build b0 ("Let's carve it together, one row at a time"), boundaries b0 ("Why largest first?"), summarize b2
  ("Instead, find one block…"), scenarios b0. The half-time point opens cidr b0 at 47% of the words ("We're about
  halfway through today's class").
- Teacher voice, first person to one learner: map b0 ("Keep all three handy"), classes b5 ("To memorize it"), apipa b3
  ("here's the part people get wrong"), loopback b3 ("the mix-up the exam loves"), homework b3 ("I'll see you there").
  The mix-up and the wrong instinct named FIRST: vlsm-why b1 (a bigger number after the slash means a SMALLER subnet),
  open b2–b3 (equal pieces, the obvious thing), two-questions b0 (the two questions pull in opposite directions),
  boundaries b3 (smallest first), classes b7 (the class is not the mask), private b3 (the middle range is the trap),
  apipa b3 (169.254 is a symptom, not a setting), loopback b3 (address vs interface), boundaries b7 (where the
  parking lot breaks), summarize b8 (too long vs too short).
- What to memorize, said with an aid: classes b5 ("To memorize it: the leading bits gain a one each time… the boundaries
  are mask values you already know"), the six exam pins. What can wait, said aloud: classes b4 ("Don't memorize those
  host counts: just remember A is huge, B is big, and C is small"), summarize b5 ("Once you trust the binary, there's a
  shortcut": the binary first). The APIPA practical range and RFC 5737 by name are left to the page (not spoken).
- Rhetorical questions answered in the same beat (not guesses): open b2 ("Can it all fit?"), why-split b0, borrow b4
  ("Where does each subnet start?"), boundaries b0, scenarios b1 and b6 (the next beat answers; each scenario's
  question is the page's own and is answered at once, so a viewer who doesn't pause loses nothing).

## Ready check (end screen, `readyCheck`, 5 questions)
1. A /24 must be split into 6 subnets, borrowing as few bits as possible. Which prefix? → /27 (rewatch: two-questions).
2. With VLSM, which subnet do you allocate first? → the one needing the most hosts (rewatch: boundaries).
3. Which single route summarizes 10.1.0.0/24 through 10.1.3.0/24? → 10.1.0.0/22 (rewatch: summarize).
4. Is 172.32.0.1 a private address? → no: the private 172 range stops at 172.31 (rewatch: private).
5. A laptop shows 169.254.88.3 and no gateway. What does that mean? → it couldn't reach a DHCP server (rewatch: apipa).

## Lessons from the 1.3–1.6 reviews, applied up front
| Finding (docs/video-review-panel.md and the 1.3–1.6 plan Review logs) | How this plan handles it |
|---|---|
| A count that was never worked out on screen (1.6: the blocked links) | Every number is built on its words: 2 borrowed bits → the four patterns typed → 4 subnets; 2^6 = 64 → − 2 = 62; 256 − 192 = 64; 101 → h 7 → /25; 16 + 6 = 22; the /23's bracket over two rows; 256 − 240 = 16 → 16–31; 256 − 254 = 2 → blocks 0, 2, 4, 6; 2,000 of 65,534 as 3 of 100 cells |
| Pictures that turned back into text (1.5 round 1) | Every comparison is a picture on one drawing: equal pieces vs the needs (the bar), largest first vs smallest first (two bars, the hole hatched), the parking lot drawn on the bar itself, /23 vs /22 vs /21 as the BitStack divider moving with brackets, public vs private as packets at the edge, loopback address vs interface as two halves of one frame |
| A payoff delivered as a typed card (1.4) | The VLSM payoff is the bar filling segment by segment with the free end hatched (vlsm-build b0–b5); the summary is HQ's own routing line changing and the ping succeeding (summarize b4); the tablet's fix is its address box changing (apipa b5) |
| A picture that contradicts the narration | Checked beat by beat: the "?" silhouette in open b4 has the real plan's widths but no labels (nothing taught before its word); the smallest-first plan's segments are placed by the boundary rule exactly as page 6 says (checked by script); the /21 ghost rows are drawn as networks that DON'T exist (dashed, amber), never as North's |
| A story chip that invites the wrong answer (1.4) | Each card docks only in the scene that solves it (card 1 vlsm, card 4 classes + private, card 2 summarize, card 3 apipa); no dock chip is on screen during scenarios, loopback or not-clean |
| Analogies as text tables | The parking lot is drawn on the bar (sections, cars, spare spaces) and where it breaks is drawn too (a section sliding anywhere, then the bar's sizes and boundaries) |
| Labels on borders, chips over labels | Named lanes per drawing (BlockLine lanes 1–2 with leaders for narrow segments; the phone vertical bar's row text column; BitStack label column; the fixed dock lane and phone top lane, one chip at a time) |
| Red for success (1.5 round 2) | Red is listed exhaustively in Conventions (faults only); wrong choices get a neutral ✕; borrowed bits and holes are amber; the fixed DHCP tag turns `--text-primary` |
| Rulers out of proportion | The BlockLine is to scale (address for address); the /30 is drawn 13 units wide on desktop and 8 tall on phones because it IS that small, and labels in a lane; the WasteGrid is 100 equal cells (3% filled); nothing is "not to scale" |
| A symbol that means two things | One ★ (classes b5, "to memorize"); ✓ = works / fits; neutral ✕ = wrong by design; red ✕ = fault; amber = this changes / trap |
| Text scaled below the floor; binary that can't fit a phone | Never scale text; never 32 binary digits on a phone (Conventions: one octet at a time, stacked 8-bit rows, a digit-free 32-box strip) |
| No Brightwater example | Every idea has one: subnetting (the clinic's own 192.168.10.0/24), VLSM (the new building), classes (BookingWeb, the new building, FrontDesk), CIDR (North's networks and HQ), private (the clinic's addresses labeled), APIPA (the lobby tablet), loopback (R1's Loopback0), scenarios (the exam-room /26 of the plan) |
| A term told two ways (1.5 "lanes") | "Block" always means a power-of-two run of addresses (block size, a block of four networks); "boundary" is defined once (boundaries b0) and used the same way in summarize b5 and not-clean b1; "loopback" is split explicitly into address vs interface |
| A number written two ways on one screen | Each number once per screen: the mask in dotted form under the tiles, the prefix in the pill; the summary's range as one bracket label; "28 free" once |
| Terms used before they're taught | VLSM (vlsm-why b0), boundary (boundaries b0), CIDR (cidr b2; named as "next" in classes b0 only), summarization / supernetting (cidr b3), RFC1918 (private b1), NAT (callback to 1.3, private b1), APIPA (apipa b1), link-local (apipa b1), localhost (loopback b0), multicast (callback to 1.4, classes b4), carrier-grade NAT (private b5, one line) |
| Forward reference left hanging | open b5–b6's three jobs are each solved later and ticked in final; classes b3 "loopback, which you'll meet later today" → loopback b0; homework b2 "pattern ten on page eleven" → Part 3 |
| No praise after think-moments / no half-time point | G1–G3 each praise the method in different words; half-time at cidr b0 (47%) |
| Lab detail delivered in class | Only what the idea needs: the router takes the first address (Lab 21), the pool .100–.149 (Lab 20), HQ's route line (Lab 22). Proxy ARP, "variably subnetted", `ip route` syntax, Packet Tracer's APIPA wording are left to the labs |
| A long homework not split into evenings | About three hours over two evenings, in lab-number order, each lab after the pages it needs |
| A title card reusing a lab's name | Title "Carving, Combining, and Special Addresses"; the labs are "What Kind of Address Is That?", "Carve the Block", "One Route for Four" (vlsm-build's scene title "Carve the block" is a scene title, not the video title; reviewers may rename it "Build the plan") |
| Chain arrows between labs that don't chain | No `chainCue`: the three labs start from three different files |
| Spoken number split across subtitles | Addresses are written as spoken words so `phraseChunks` (NUM_WORD) keeps each on one line. The real `phraseChunks` was run on every SAY (desktop 9 / 90, phone 8 / 72): every phrase fits its character budget (the longest phone phrase is 72 characters); four long spoken runs were shortened to do so (classes b7 says only "the one ending in dot seventy-seven, slash twenty-seven", scenarios b1 "dot one twenty-eight, slash twenty-six", summarize b4 and homework b2 got a sentence break) |
| Cue key reused in a scene; cue on the wrong occurrence | Checked by script: 0 duplicate keys; every multi-occurrence cue checked by hand (Motion plan check) |
| Said but never shown (1.6) | Every number, range and term spoken has a drawn event on its word (said → shown lines); promised payoffs ("all four will fit… with room left over", "three more jobs") are drawn and ticked |

## Motion plan check (counted, not estimated)
Method: scratchpad l16/plancheck.py run on this file (every beat's cue words found in its SAY at the stated occurrence,
duplicate keys per scene, cue order, and the longest run of spoken words with no new event across each scene, beat
tails joined to the next beat's head, pins excluded, a scene's set counting as its first event). Target: **≤ 11 spoken
words between new on-screen events** (≈ 3.8 s at 175 wpm, ≈ 4.4 s at 150; under the 6 s stillness gate with margin).
**Result (DRAFT v1): every cue word found, 0 duplicate keys, 0 out-of-order cues, longest run ≤ 11 words in every
scene; 4,574 words, 116 beats, 21 scenes; 2,165 words (47%) precede `cidr`, where the half-time line is.** Every
multi-occurrence cue in the script's list was checked by hand against the SHOW line's meaning; the ones that needed a
#n were fixed (borrow ninety-two#3 = the segment, not the mask or the block-size sum; vlsm-build one#2 = "a hundred and
one"; summarize One#2 = row 2, four#2 = "a multiple of four"; boundaries only#2 and twenty-eight#2; scenarios two#6 =
"just two"; not-clean four#3 = the last spoken network).

| scene | longest run (words) | scene | longest run (words) |
|---|---|---|---|
| open | 10 | classes | 11 |
| title | 5 (icons draw from frame 1) | cidr | 10 |
| map | 10 | summarize | 11 |
| plan | 10 | not-clean | 11 |
| why-split | 10 | private | 11 |
| borrow | 11 | apipa | 10 |
| two-questions | 11 | loopback | 11 |
| vlsm-why | 11 | scenarios | 11 |
| vlsm-build | 11 | final | 11 |
| boundaries | 11 | next | 7 |
| | | homework | 11 |

Continuous motion that also covers runs (not counted by the script, so not relied on): the four bit patterns typing in
borrow b2, the comb drawing in boundaries b1, the WasteGrid hatching and the route lines scrolling in cidr b0–b1, the
address digits spinning in apipa b1, the broadcast rings in why-split and apipa, the class-plan moving bar.
Other motion rules: one main mover per beat; each scene's set drawn from its first frame (the empty tiles, the empty
bar, the ruler at 35%, the three-clinic triangle, the mini clinic, the tabs); in-scene stage changes on the beat's first
cue (borrow b5's table, two-questions b4's bars → strip, boundaries b3's second bar and b6's lot, private b2's table,
loopback b3's two halves, scenarios' tab changes); every transition dissolves; no camera moves. Never a ✕ and a ✓ on one
object at once (the /23 line's ✕ is replaced by the "bug found" ✓ in summarize b7; the tablet's red address is replaced,
not ticked over).

## Pronunciation watch-list (phonemize every one IN CONTEXT before recording; add SPOKEN fixes only after checking)
Part 1's plan holds the shared subnetting list (h, b, slash numbers, "two to the h"); these are the words this part adds
or leans on. Proposed SPOKEN replacements (audio only; the subtitle keeps the on-screen form):
- Letter names read as the article (the 1.5 lesson): "class A" / "Class A" / "class A's" → "class eh" / "class eh's";
  "Host A" / "Host A's" → "host eh" / "host eh's"; "it's class A." (sentence end); "A is huge"; "class A, B or C" does
  not occur in SAY. The existing rule `(PC|computer|Staff|Exam|switch|port) A` doesn't cover class / Host: add
  `\b([Cc]lass|Host) A\b` → `\1 eh` and `\bA is huge\b` → `eh is huge`, then check each in context.
- Acronyms: "APIPA" (→ "ay-pippa", check; the common spoken form), "RFC1918" (→ "R F C nineteen eighteen"), "CIDR" (→
  "cider"), "VLSM" (→ "V L S M"), "NAT" (existing "nat"), "DHCP", "ARP" (existing), "OSPF" (→ "O S P F"), "IP" in
  "automatic private IP addressing", "TCP/IP" (existing), "HQ" (→ "H Q", from 1.6), "R1's", "DNS", "IPv4" (existing
  "I P version four" in "IPv4 link-local addressing").
- Names: "BookingWeb" (→ "booking web"), "FrontDesk" (→ "front desk"), "Records'", "Loopback zero" (spoken form; the
  screen shows Loopback0), "localhost" (→ "local host"), "Microsoft", "Dana", "Brightwater".
- Number words (check each reads as written; the 1.3 lesson): "one seventy-two", "one sixty-eight", "one ninety-two",
  "two fifty-five", "two fifty-four", "two fifty-six", "one twenty-eight", "one twenty-seven", "two twenty-four", "two
  twenty-three", "two twenty-seven", "two twenty-eight", "one oh five", "two oh three dot zero dot one one three dot
  one", "one sixty-nine", "nineteen ninety-three", "sixty-five thousand five hundred thirty-four", "sixteen point seven
  million", "four point three billion", "eighty-eighty" (→ check; else "eighty eighty"), "two to the sixth", "two to the
  seventh", "two to the b", "two to the h" (h → "aitch"; Part 1 sets the rule), "zero one", "one zero", "one one zero",
  "zero zero" (binary digit pairs: check they don't merge into "one hundred ten"), "slash twelve", "slash ten".
- Words: "subnetting", "supernetting", "summarization", "summarizing", "inter-domain", "carrier-grade", "link-local",
  "multicast", "experimental", "boundary", "boundaries", "three-clinic", "exam-room", "four-to-five", "zero-to-three",
  "four-to-seven", "class-C-sized" (not in SAY; dropped), "self-assigned", "right-sized", "look-alikes".

## Component changes (shared components; every chapter's frames that use them must be re-checked)
- **C1 · lessons.js PATHS `pages` step `also`** (owned by Part 1's plan, whose draft specifies the same `also` field and
  the same PATHS entry):
  `{ kind: 'pages', from, to, also: [n…] }` → one row "Read pages 5–10 + 12" with `desc` "<from heading> → <to
  heading>"; `getLearningPath` and the chapter page-1 LearningPath checklist treat the `also` pages as part of the step
  (its done state needs every listed page read). Without `also`, nothing changes. Fallback: two plain rows (see Class
  plan rows).
- **C2 · title-icons `pLines`**: explicit phone title lines (an array, 2–3 lines, drawn at 44 units when 3 lines). Needed
  because "Carving, Combining, and Special Addresses" can't be broken into three lines of ≤ 16 characters, and
  `titleLines` would silently drop the last word (`slice(0, 3)` of a 4-line wrap). Without `pLines`, nothing changes.
- **C3 · class-plan `labName` (or `classPlan()` splitting at "?")**: Lab 20's title has no colon, so its short label is
  the whole 56-character title, which overflows the phone row and the end screen's lab card header ("the title before
  its first colon"). Either (a) `classPlan()` (and LessonPlayer's lab card header) also ends the short name at the
  first "?" (keeping it: "What Kind of Address Is That?") — a shared change, re-check every chapter's lab labels (no
  other lab title contains "?" before a ":"; check), or (b) a per-scene `labName { labId: text }` option. (a) is
  preferred: it also fixes the end screen and the LabStrip.
- **C4 · class-plan `laterSummary`** (intro; Part 1's draft proposes `foldLabs` for its own intro and, for Part 2,
  `doneSummary` + explicit `heights` (full rows 48, compact 34, phone labs 72), which also fits; `laterSummary` is the
  roomier option (desktop 350, phone 472) and gives the later rows one clear "Then:" line; pick one at review): the mirror of `doneSummary`: every row after this part's block (the next
  video to the end) folds into ONE row `{ label: 'Then: video 3 · pages 11 + 13 · quiz', ticks: [cue, cue, cue] }`
  (label parts split on " · ", each lights on its cue; 40 / phone 52 tall). Needed because Part 2's intro would
  otherwise hold 11 rows (desktop ≈ 524 of 396, phone ≈ 692 of 522). Part 1's intro needs it too (its later rows are
  video 2, pages, three labs, video 3, pages, quiz). Without `laterSummary`, nothing changes.
- **C5 · np-1-2 `Glyph` kinds** `router` (a circle with four arrows) and `mask` (a small "/n" tag) for the homework's
  rowGlyphs (homework b2), and `printer` (scenarios b1), `code` ("</>", loopback b2), `terminal` (a small card-reader for
  why-split b2's payment terminals) if np-1-7.js doesn't draw them itself. Adding kinds changes no existing frame.
- **C6 · part-map with three parts**: no code change beyond Part 1's `wrapItems` (Part 2's card title wraps to two
  lines on desktop; its six items fit, the longest "APIPA and loopback"); (desktop three columns of 277 units; phone one open card +
  two one-line cards); the recap chips inside Part 1's card (desktop) and the phone chip-by-chip replacement are the 1.4
  behaviour. Check the three-part desktop layout and the "+ 3 scenarios" tag in the first capture (no shipped chapter
  has three parts yet).
- **C7 · Whiteboard deck WB_DECK_17B** (np-1-5 Whiteboard with the 1.6 `deck` prop): four new cards, the tablet glyph
  (Glyph `tablet`) in card 3's corner and a tiny "HQ" chip in card 2's, as card `photo`-style extras; no shared change
  beyond what 1.6 added.

## New components (build risk and what each reuses)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| AddrTiles (shared, Part 1) | open, borrow, classes b7, private b3, scenarios | Low | four tiles + pill + mask line; the split tile (a vertical rule at the bit position) is the only fiddly part |
| OctetRow (shared, Part 1) | borrow, vlsm-why b1, classes | Low–medium | 8 cells, places, an animatable divider, borrowed range, brackets |
| BitStack (shared, Part 1's AND ladder?) | summarize, not-clean | Medium | aligned OctetRows, a moving divider with brackets, ghost rows (amber), per-row ✕ |
| BlockLine (shared) | open, borrow, two-questions, vlsm-build, boundaries, classes (ClassRuler), not-clean, private (second octet), scenarios | **High** | the workhorse: horizontal AND phone-vertical layouts, segments with draw progress, lanes and leaders for narrow segments, combs, flags, dropping chips; lint every state (the four-segment plan + free on both layouts, the smallest-first bar with its hole, the 8-segment /27 bar on a phone, the class ruler's D and E lanes) before any scene uses it |
| DotNet | why-split | Medium | a dot grid that regroups into four clusters (positions blend), rings clipped to a cluster |
| HLadder, BitStrip | two-questions | Low | small typed tables; 32 boxes with a sliding divider |
| ParkingLot | boundaries b6–b7 | Medium | a cross-fade from the bar (same geometry), kerbs at the segment edges, car glyphs, one section sliding |
| WasteGrid | cidr | Low | 10 × 10 cells, fill / hatch counts, redraw at 98 |
| LoopPC | loopback | Low | a PC, a three-row stack, a looping packet, a dimmed NIC + cable |
| RoomPlan | scenarios b6–b7 | Low–medium | a small floor plan (rooms, switches, uplink, closet) with per-part glows and tags |
| PairList | final | Low | glyph + text rows, two halves typing on cues |
| `carve-open` | open | Medium | AddrTiles → BlockLine attempts (ghost cards riding segments, overflow hatch) → the Whiteboard morph (as 1.5/1.6's opens) |
| `borrow-bits` | borrow | Medium | tiles typing as spoken, the tile dropping into an OctetRow, the pattern list in step with the borrowed cells, the bar + table |
| `size-two` | two-questions | Low–medium | two question cards with ladders, two bars → one BitStrip |
| `vlsm-why` | vlsm-why | Low | need cards resizing, two small OctetRows, the method card |
| `vlsm-build` | vlsm-build | **Medium-high** | the payoff: BlockLine (desktop horizontal + RowTable; phone vertical with row text) filling row by row, the ladder chips, the LabStrip over a dimmed lower bar on phones |
| `vlsm-bound` | boundaries | Medium | combs, a second bar with the hole, the lot cross-fade and back |
| `class-bits` | classes | Medium | OctetRow typing leading bits, the ClassRuler with five segments (D and E in lanes), per-class info lanes (desktop) vs a 5-row table (phone), dropping address chips, AddrTiles for the trap |
| `cidr-why` | cidr | Low–medium | pills → WasteGrid → route LogLines → slider |
| `sum-four` | summarize | Medium | SiteBox triangle (smaller than 1.6), LAN chips, HQ's LogLines line retyping, BitStack with brackets and ghost rows, LabStrip |
| `sum-messy` | not-clean | Low–medium | BitStack retyped, a 0–8 BlockLine with block outlines, a route card |
| `rfc1918` | private | Medium | the horizon picture (cloud, edge, clinic, NAT rewrite), RowTables, a second-octet BlockLine with dropping chips, the label table |
| `apipa` | apipa | Medium | np-1-6 Dev/Link mini clinic, broadcast rings, digit spin, a hull, the checklist lighting map parts, the LabStrip |
| `loopback` | loopback | Low–medium | LoopPC, a terminal / browser card, two halves (address vs interface), three TicketCards |
| `scenario-three` | scenarios | Medium | tabs; the plan bar with dropping candidate chips; host cards + a 0–8 third-octet bar; the RoomPlan |
| `carve-final` | final | Low | Whiteboard answers + PairList |

Suggested build order: BlockLine (lint alone on both layouts first), AddrTiles, OctetRow, BitStack (if Part 1 hasn't
built them), then the Part-2-only drawings → open … two-questions (`np-1-7-2a.js`) → vlsm-why … boundaries
(`np-1-7-2b.js`) → classes … not-clean (`np-1-7-2c.js`) → private … final (`np-1-7-2d.js`).

## For the build (checks the plan can't settle)
1. **Part 1's shared files** (reconciled against Part 1's DRAFT v1, read at the end of this draft; settle at review):
   - **OctetRow** = Part 1's `BitCells` in an 8-cell mode (`row8` / `big8`) + `MaskLine` for the divider. Part 1 draws
     the divider amber; this plan's borrowed cells are amber too, so the colours agree ("this changes").
   - **BitStack** = Part 1's `AndLadder` in `bits` mode generalised to N labelled rows (summarize: four rows; not-clean:
     four rows + four ghost rows) with a `MaskLine` divider and top brackets. If Part 1 keeps AndLadder at three fixed
     rows, BitStack is a thin wrapper over `bitGeo` + `BitCells` per row.
   - **BlockLine** = Part 1's `BlockLine` plus the extensions this part needs: `segs` (several bands at once with draw
     progress and kinds used / free / hole / ghost / out; Part 1's note suggests `bands`), `orient: 'v'` (the phone
     plan bar), `range` other than 0–256 (third octet 0–8, second octet 0–48, the first-octet class ruler), label lanes
     with leaders for narrow segments, combs and flags. Part 1's phone bottom rule (nothing below a baseline of 640)
     is respected by every phone coordinate here.
   - **AddrTiles** is NOT Part 1's `AddressCard` (that is the IP-configuration card). AddrTiles (four octet tiles + a
     prefix pill + a mask line) is new; if Part 1 shows addresses only as `BitCells` with `dec` decimals, AddrTiles goes
     in this part's scene file instead of np-1-7.js.
   - **apipa's mini clinic** can be Part 1's `LanMap` in `mini` layout with its `ghost` slot holding LobbyTablet (Part
     1's note), instead of np-1-6 Dev/Link; the coordinates in the apipa Set then come from LanMap.
   - Part 1's solve b6 ends on the clinic's /24 cut into four dashed /26 blocks (a what-if): borrow b0 can dissolve
     from that picture (the BlockLine's ghost blocks fade as the empty tiles draw).
2. **The map's Part 2 items light in teaching order** (subnetting, VLSM, classes, summarization, private, APIPA): the
   items are Part 1's list in page order, and the video teaches classes before summarization (Chapter text alignment
   4). If the reviewers prefer the items to match, reorder Part 2's items to "Subnetting · VLSM · Classes ·
   Summarization · Private and public · APIPA and loopback" in CHAPTER_1_7_MAP (wording unchanged).
3. **PATHS** (C1) and the intro's `laterSummary` (C4): settle with Part 1 which form the learning path takes; the row
   heights above work for both.
4. **Subtitle chunks** (checked on the plan): the real `phraseChunks` (copied from LessonAnims.js into scratchpad
   l17b/pc.mjs, run by l17b/chunks.mjs) splits every SAY within its budget (desktop 9 words / 90 characters, phone 8 /
   72; the longest phone phrase is 72 characters, no spoken address split). Re-run it after any narration change.
5. **Phone geometry to lint first:** the vertical BlockLine with all five rows (vlsm-build b5) and the LabStrip over its
   lower rows (b6); boundaries b3–b5 with two vertical bars side by side (x 34–82 and x 298–346, rows shortened); the
   ClassRuler's D and E lanes; the 8-segment /27 bar (two-questions b4, 60 units per segment, label "30" inside); the
   three-part map's "+ 3 scenarios" tag.
6. **Packet Tracer's APIPA message** ("DHCP failed. APIPA is being used.") is the lab's; the video shows only the address
   box, so no PT string is copied.
7. **Settled by the files:** the router takes the first usable address (Lab 21 steps 1–3: .1, .129, .193); the tablet
   gets 192.168.10.100 (Lab 20 step 3); HQ's route line "S 10.1.0.0/22 via 172.16.1.2" (Lab 22 step 3); R1's Loopback0
   was added for the syslog test in chapter 1.4's labs (Lab 20 step 4).

## Self-check against the build rules (DRAFT v1)
| Rule (docs/video-build-standard.md) | Result |
|---|---|
| Every major idea: what → how → Brightwater example → second example → why | PASS: subnetting (why-split → borrow on 192.168.10.0/24 → the two questions → trade-off), VLSM (vlsm-why → the new building → smallest first + analogy), classes (bits → ranges → clinic addresses → trap), CIDR (problem → /21 → North's /22 → the 10.1.1–4 group → the internet table), private (why → ranges → the 172 trap → doc / CGNAT → the clinic's labels), APIPA (story → mechanism → symptom → checks → Lab 20), loopback (mechanism → test → dev use → interface vs address → tickets), scenarios (three) |
| Teacher voice: first person, mix-up named first, memorize vs can wait, check-ins, ~3 guesses answered next beat | PASS (Predicts section): 3 guesses with three different praise lines; 9 named mix-ups; one ★ memorize aid + 6 pins; two "can wait" lines; 6 check-ins; half-time line |
| Class framing: part-map, class-plan intro, class-plan homework with lab number / name / file / time and what's next | PASS: map (current 1, Part 1 ✓ with recap chips), plan (done summary, labs with files and times, later summary), next (map closing), homework (labs, files, times, evenings, next class) |
| Facts match the chapter and labs; Brightwater addresses from the labs | PASS: every number checked by script (Addresses and names); two deliberate differences explained (Chapter text alignment 2–4) |
| Everything said is drawn; nothing before its word; payoffs shown | PASS by construction (every SAY claim has a SHOW event on its word); the cold open's promise is the hatched free end in vlsm-build b5 and the board in final |
| Sequences finish inside their beat | PASS: the patterns (2.8 s), the /26 rows (1.8 s), the comb (0.8 s), segment draws ≤ 1.2 s all start on early words |
| One mover at a time; set from frame 1; no 6 s stillness | PASS: ≤ 11 words between events in every scene (script) |
| Red = fault only; amber = changes; no layer colours | PASS (Conventions list) |
| Phone first: labels ≥ 19, no 32-bit rows, no empty half-screens, nothing off the edge | PASS on paper: per-scene Phone lines; the longest phone strings measured (dock chip 362, opens line 362–388, row text ≤ 285 units); lint list in For the build 5 |
| Marks ≤ 3, never on animating lists | PASS: no teacher marks are planned; every emphasis is a drawn event. Marks may be added only after the stillness scan, under the mark rules |
| Cue keys unique per scene; sfx on keys; predicts answered aloud | PASS (script: 0 duplicates; chimes listed by key; G1–G3 answered in the next beat) |
| Homework hand-off: lab rows with time + file, buttons, pointers when the idea is taught | PASS: rows from `classPlan()` (Open Lab buttons on the end screen), pointers at vlsm-build b6, summarize b4, apipa b5 |

## Review log
**DRAFT v1 (2026-12-18).** Written from the chapter (ch-1-7.js pages 5–10 and 12, plus pages 1–4 for what Part 1
hands over), its practice file (5 pretest, 27 checks, 28 quiz), objective 1.7's 10 leaf bullets, Labs 20–22 (titles,
durations, start and save files verified in network-plus-guide.js), docs/network-plus-video-plan.md's 1.7 section, the
1.6 and 1.4 plans and docs/video-review-panel.md. Static self-check: plancheck clean (every cue found at its intended
occurrence, 0 duplicate keys, 0 order problems, longest run ≤ 11 words in every scene; 4,574 words, 116 beats, 21
scenes); every quiz, check and pretest item on this part's pages mapped to a beat; all ten leaf bullets taught; every
address and number checked with Python's ipaddress (scratchpad l17b/checks.py). Not yet reviewed by the panel.
