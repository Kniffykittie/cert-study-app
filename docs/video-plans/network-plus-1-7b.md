# Network+ 1.7 IPv4 Addressing and Subnetting, Part 2 "Carving, combining, and special addresses" — video plan

Status: APPROVED 2026-12-18 — v3 (all five reviewers APPROVE / APPROVE WITH CHANGES in the confirmation round; every required change applied, see Review log) · Standard: docs/video-build-standard.md · Model: docs/video-plans/network-plus-1-6.md
(APPROVED v3) for format and depth, docs/video-plans/network-plus-1-4.md for how two parts share a map and a class
plan · Sibling plans written at the same time: docs/video-plans/network-plus-1-7.md (Part 1 "Reading an IPv4 address",
which owns the shared chapter map, the learning path, the shared np-1-7.js drawings and the subnetting pronunciation
list) and docs/video-plans/network-plus-1-7c.md (Part 3 "Subnetting workout"). Every lesson in the 1.3–1.6 Review logs
and in docs/video-review-panel.md is applied up front (see "Lessons from the 1.3–1.6 reviews"). **Reconciled with Parts 1
and 3 (v1.1):** the shared components (one props spec each), the chapter map, the learning path, the class-plan options,
the cue-key convention and the one chapter/lab alignment list live in Part 1's file; this file uses those names
(Review log v1.1 lists what changed here).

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
    leftover space (.240/28: 12 devices + the router, TAUGHT in boundaries b8–b9 so the lab's last step isn't new). The
    /30 link stays on paper (the lab builds the /25, /26 and /27; vlsm-build b6 says so, v2). Uses pages 5, 6, 10.
  - **Lab 22 "One Route for Four: CIDR Summarization"** (45 min, intermediate, opens **brightwater-1-6-branches.pkt**
    (Lab 18's save), saves **brightwater-1-7-summary.pkt**, which chapter 1.8's Lab 24 opens): North gets loopbacks 1–3
    (10.1.1.1, 10.1.2.1, 10.1.3.1 /24) beside its 10.1.0.1/24, HQ can't reach 10.1.2.1, the /22 worked in binary,
    `ip route 10.1.0.0 255.255.252.0 172.16.1.2` replaces HQ's ONE /24 route (so the video says the summary "reaches
    four networks with one route", never "four routes into one", v2), the /23 mistake (too LONG) misses 10.1.2.0 and
    10.1.3.0, the
    "10.0.0.0/8 is variably subnetted" classful heading, the same /22 on South over the direct link removes the hairpin.
    Uses pages 7 and 10.

### Quiz map (every quiz, check and pretest item on this part's pages → the beat that teaches it)
Items whose page belongs to Part 1 (ipv4-anatomy … network-broadcast) or Part 3 (patterns) are listed at the end with
the part that teaches them. Quiz numbers are the QUIZ order in ch-1-7-practice.js (re-checked v2, SME S14: the
12-address room is Q28, not Q26).

| Item | Answer | Taught in |
|---|---|---|
| Quiz Q3 "14 hosts, nothing left over" | /28 (255.255.255.240) | two-questions b1 (the smallest-h method: 2^h − 2 ≥ N); Part 1's host table |
| Quiz Q4 "NOT a private address" | 172.15.0.1 | private b3–b4 (172.16–172.31 from the /12; "172.15 … public") |
| Quiz Q5 10.10.5.20/23 vs 10.10.6.20/23 | No: 10.10.4.0/23 and 10.10.6.0/23 | scenarios b4–b5 (block 2 in the third octet; "ten dot ten dot six … the next block") |
| Quiz Q6 summary of 10.1.0–3.0/24 | 10.1.0.0/22 | summarize b2–b4, b6–b8 (the /23 and /21 traps) |
| Quiz Q7 VLSM 120, 60, 2 in 192.168.100.0/24: the 60-host network | 192.168.100.128/26 | vlsm-build b0–b2 (the same shape: /25 at .0, then the /26 starts where it ended, .128) |
| Quiz Q8 APIPA range | 169.254.0.0/16 | apipa b1, pin b6 |
| Quiz Q9 two RFC1918 (multi) | 10.4.4.4, 172.20.1.1 | private b2 (10/8), b3–b4 (172.20 inside 16–31; 192.169 public) |
| Quiz Q11 /24 into /28s | 16 | borrow b2 ("four bits, sixteen"), b7 pin |
| Quiz Q14 meeting room, all 169.254 | the room's switch, uplink or port VLAN | scenarios b6–b7 |
| Quiz Q15 pinging 127.0.0.1 tests | the device's own TCP/IP software | loopback b1 |
| Quiz Q16 class E | 240–255 | classes b2, b8 pin |
| Quiz Q17 why /30 on a router link | exactly two usable | vlsm-build b4 (and Part 1's /30 page) |
| Quiz Q18 same subnet as 172.16.40.140/26 | 172.16.40.190 | scenarios b1–b2 (the exam-room subnet runs .128–.191) |
| Quiz Q19 match class → first octet | A 1–126, B 128–191, C 192–223, D 224–239 | classes b2–b3, b8 pin |
| Quiz Q20 main benefit of summarization | one route stands in for many | summarize b4 ("one route covers them all"); not-clean b4 |
| Quiz Q21 255.255.255.192 as a prefix | /26 | borrow b4 (the /26 mask said and shown); Part 1 |
| Quiz Q22 a class sets… | the default mask, not the one in use | classes b7 |
| Check subnetting 1: 6 subnets, fewest bits | /27 | two-questions b2–b3 (5 subnets → 3 bits → /27; the same three bits cover 5–8) |
| Check subnetting 2 (ordering: mask → block size → block → broadcast) | — | borrow b4, b6 (mask, block size, the block, broadcast = next block − 1); Part 1 teaches the method |
| Check vlsm 1: allocate first | the most hosts | vlsm-why b2; boundaries b2–b5; vlsm-build b7 pin |
| Check vlsm 2: 60 hosts | /26 | vlsm-build b2 (51 → /26); two-questions b1 (50 → /26) |
| Check cidr 1: 192.168.4–7.0 | 192.168.4.0/22 | summarize b5 (four networks → /22, the first third octet a multiple of four) |
| Check cidr 2: what CIDR solved | fixed class sizes wasted space and bloated tables | cidr b0–b2 |
| Check private-public 1: public | 172.32.1.1 | private b4 |
| Check private-public 2: why everyone can use 10/8 | routers drop private ranges; NAT at the edge | private b1 |
| Check apipa-loopback 1: 169.254.200.14, check first | its link and the DHCP server path | apipa b3–b4 |
| Check apipa-loopback 2: 127.0.0.1 works, gateway doesn't | own stack works; fault further out | loopback b1 ("If it works, its TCP/IP software is fine, and the fault is further out") |
| Check classes 1: 190.20.5.1 | class B | classes b2 |
| Check classes 2: class D | multicast | classes b4 |
| Check scenarios 1: usable in 10.5.8.0/22 | 10.5.10.255 | scenarios b5 (".255 can be an ordinary host in a block bigger than a /24") + Part 3 pattern 5 |
| Check scenarios 2: 192.168.1.130/25, gateway .1 | gateway outside the subnet | Part 1 (Scenario 2's rule); not repeated here |
| Check compare (matching 169.254 / 127 / 172.16/12 / 224/4) | APIPA / loopback / RFC1918 / class D | apipa b1; loopback b0; private b2; classes b2 ("two twenty-four dot zero dot zero dot zero, slash four", v2), b4 |
| Pretest 1: private | 192.168.40.7 | private b2 |
| Pretest 3: 169.254.12.5 | couldn't reach DHCP | apipa b1–b3 |
| Pretest 4: 191.10.0.1 | class B | classes b2 |
| Pretest 2: /26 usable | 62 | borrow b3 (also Part 1) |
| Part 1 items | — | Quiz Q1, Q2, Q10, Q12, Q13; pretest 5; checks ipv4-anatomy, binary, masks-cidr-notation, network-broadcast |
| Quiz Q28 12 addresses in 172.16.40.228–.255 (page: patterns) | 172.16.40.240/28 | boundaries b8–b9 (Lab 21's imaging room, sized in b8 and placed on the plan bar in b9); Part 3 p10 recalls it |
| Part 3 items | — | Quiz Q23–Q27; checks patterns 1–4 |

### Coverage (10 leaf bullets → scene)
VLSM → vlsm-why, vlsm-build, boundaries · CIDR → cidr, summarize, not-clean (and Part 1's prefix notation) · RFC1918 →
private · APIPA → apipa, scenarios (meeting room) · Loopback/localhost → loopback · Class A, B, C, D, E → classes (and
the class of every label in private b6). The final scene names all ten again in its look-alikes and its card answers.

## Length
Counted by script from the SAY lines below (6 narrated exam pins included; method in "Motion plan check"):
- **4,833 words** (v3; v2 4,806), 21 scenes, 120 beats (v2: + borrow b5 "why those four numbers", boundaries b8 split into b8 / b9,
  not-clean b2 split into b2 / b3, and the sentence-level review fixes) → **≈ 27.5 min** at the Heart voice's ≈ 175
  wpm, ≈ 30 min at 1.6's recorded 162 wpm (with its pins), ≈ 32 min at the old 150 wpm planning rate. Well under the
  ~40-minute ceiling.
- **Why this length:** this part holds every leaf bullet of the objective and three worked mechanisms that each get two
  examples (borrowing bits: the four /26s, then the two sizing questions; VLSM: the plan, then smallest first; summary:
  North's /22 with its /23 and /21 traps, then the 10.1.1–10.1.4 group that won't summarize). Every binary step is
  shown bit by bit and addresses are read slowly. Nothing was padded: the teacher-voice lines (mix-ups named, check-ins,
  three guesses with praise) are the only additions beyond the pages' own examples. The series plan's "~18 min"
  predates the build standard.
- **Split check:** the chapter is already three videos; Part 2 can't split again without separating Lab 20's pages
  (8–10) from Labs 21–22's (5–7). Head-room to ≈ 6,900 words (≈ 40 min at 175 wpm); v2 used 161 of it.
- No spoken video durations; lab times are spoken in the class plan and the homework only. The half-time line ("We're
  about halfway through today's class") opens `cidr` b0 at 49% of the words (2,358 of 4,833).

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
- **The imaging room** (Lab 21 step 6; page 11's pattern 10 and quiz Q28 say "12 devices"/"12 addresses"; the lab's
  old "about 10" was alignment item A7 in Part 1's file, now applied: Lab 21 says "12 devices" and "count the router
  too"): 12 devices + the router = 13 ≤ 14 → **/28**, block 16. The free
  space starts at .228, which isn't a multiple of 16; the /28 that holds .228 is **.224/28**, which overlaps the link
  .224/30. So **172.16.40.240/28** (usable .241–.254, broadcast .255), and **.228–.239** (12 addresses) stays free.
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
  scenarios 1 and 3 and quiz Q5, Q7, Q18; the imaging /28 at .240 (v1.1 re-check: .240/28 → .241–.254, bc .255, 14
  usable; .224/28 overlaps .224/30, .240/28 doesn't; free after it .228–.239 = 12; 228 mod 16 = 4).

## Chapter text alignment
Every proposed chapter or lab edit from all three plans is in ONE numbered list in Part 1's file, "Chapter and lab
alignment (all three parts)" (A1–A9, each with file, line, problem and the exact replacement text; none applied). The
ones that touch this part: **A2** page 6's "scattered gap that only small subnets can use" (boundaries b3–b5 say what
is true here instead; "in one piece at the end", SME S10), **A3** page 7's "The North clinic has four LANs" (the video
tells it as Lab 22 does: one LAN growing to four), **A7** Lab 21 step 6's "about 10 devices" (the video and the page
say 12; boundaries b8 says "twelve devices", so A7 must land in the same commit as this video, beginner MUST 5 / phone),
**A8** Lab 20's title (now handled by classPlan()'s short name, Part 1's Component change 6), and the v2 items the SME
added: **A10** Lab 22's description "a too-short /23" → "a too-long /23" (summarize b7–b8 say "too long"), **A11** page
7's "The shortest single prefix that covers them all is 10.1.0.0/21" → "longest … (the smallest single block)" (not-clean
b2 now says exactly that), **A12** (optional) page 11's pattern 10 "12 devices: a /28" → "12 devices, plus the router:
13 addresses, so a /28" (boundaries b8 counts the router). Video-only choices, no chapter edit (Part 1's list
V2–V4, V8): which new North network is which (grooming 10.1.1, pharmacy 10.1.2, boarding 10.1.3, so "ping the
pharmacy" is Lab 22 step 1's 10.1.2.1); classes taught before CIDR (page 10 before page 7, because page 7 opens on the
class sizes; the player's page chip shows each scene's real page and the map's items are in teaching order); scenarios
shown as 1, 3, 4 (two was Part 1's cold open); Lab 21's last step (the imaging room's /28) is taught in boundaries b8–b9.
Every number matches pages 5–10 and 12 and Labs 20–22 (checked by script).

## Story
- **Cold open (problem):** "Last class you read one address. Today Dana hands you a whole block." 172.16.40.0/24 for
  the new building next door: Staff about 100, exam rooms 50, lab equipment 20, a link back to the clinic. Equal
  pieces don't work: two halves are only two pieces, four quarters are too small for Staff (and the link wastes 60). A
  dashed silhouette of four DIFFERENT-sized pieces and a free end promises the answer. The block becomes card 1 on
  Dana's whiteboard, beside three more jobs that are exactly the three labs: North's four networks and HQ's routes
  (Lab 22), the lobby tablet with a 169.254 address (Lab 20), and "label every address: private or public, which
  class" (Lab 20 step 4). (v2: the block is SAID, "one seventy-two dot sixteen dot forty dot zero, slash twenty-four",
  and named again at vlsm-build b0, teacher M1.)
- **Thread:** each card docks as a chip while its scene works on it and ticks where it's solved: card 1 in vlsm-build
  b5 (the plan + 28 free), card 4 in classes (the class half) and private b6 (the type half), card 2 in summarize b4,
  card 3 in apipa b5. The new building's block bar (BlockLine) returns in vlsm-build, boundaries (where b8–b9 place Lab
  21's imaging room in the free end) and scenario 1 (the printer goes in the exam-room /26 of the same plan; the wrong
  candidate .200 lands in its lab-equipment /27).
- **Payoff:** the VLSM plan on the bar, row by row, with **.228–.255 free at the end** (vlsm-build b5, chime), then the
  board closed with all four answers (final b0–b1) and the four look-alike pairs (final b2).

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | One block, four needs | 276 | vlsm | `carve-open` (new; AddrTiles, BlockLine, Whiteboard) | — |
| 2 | title | Carving, Combining, and Special Addresses | 8 | — | `title-icons` (reused, `pLines`) | — |
| 3 | map | The chapter map | 85 | — | `part-map` (reused, three parts, current 1) | — |
| 4 | plan | Class plan | 113 | — | `class-plan` intro (reused + `laterSummary`) | Labs 20–22 |
| 5 | why-split | Why split a network? | 126 | subnetting | `split-why` (new; DotNet) | — |
| 6 | borrow | Borrow host bits | 312 | subnetting | `borrow-bits` (new; AddrTiles, BitCells, BlockLine, RowTable) | exam pin |
| 7 | two-questions | Two sizing questions | 180 | subnetting | `size-two` (new; PowLadder, BlockLine, BitStrip) | — |
| 8 | vlsm-why | Different sizes from one block | 133 | vlsm | `vlsm-why` (new; BlockLine, BitCells, StepList per R4) | — |
| 9 | vlsm-build | Carve the block | 277 | vlsm | `vlsm-build` (new; BlockLine, RowTable, LabStrip) | exam pin, Lab 21 |
| 10 | boundaries | Why largest first | 406 | vlsm | `vlsm-bound` (new; BlockLine, ParkingLot) | Lab 21 (b8–b9) |
| 11 | classes | The five classes | 442 | classes | `class-bits` (new; BitCells, BlockLine as ClassRuler) | exam pin |
| 12 | cidr | Why CIDR replaced classes | 160 | cidr | `cidr-why` (new; AddrGrid per R2, LogLines) | — |
| 13 | summarize | One route for four | 403 | cidr | `sum-four` (new; SiteBox, AndLadder bits, LogLines, LabStrip) | Lab 22 |
| 14 | not-clean | When networks don't line up | 208 | cidr | `sum-messy` (new; AndLadder bits, BlockLine) | exam pin |
| 15 | private | Public and private | 418 | private-public | `rfc1918` (new; RowTable, BlockLine) | exam pin |
| 16 | apipa | 169.254: nobody answered | 263 | apipa-loopback | `apipa` (new; LanMap `center`) | exam pin, Lab 20 |
| 17 | loopback | 127: talking to yourself | 305 | apipa-loopback | `loopback` (new; LoopPC, LogLines, TicketRows) | — |
| 18 | scenarios | Given a scenario | 381 | scenarios | `scenario-three` (new; BlockLine, AddrTiles, RoomPlan) | — |
| 19 | final | Dana's whiteboard, done | 117 | compare | `carve-final` (new; Whiteboard, LookAlikes per R3) | — |
| 20 | next | Part two, done | 40 | — | `part-map` closing (reused) | — |
| 21 | homework | Homework | 180 | — | `class-plan` homework (reused) | Labs 20–22 |
| | | **total** (120 beats) | **4,833** | ≈ 27.5 min at 175 wpm · ≈ 30 min at 1.6's 162 wpm | | |

(Word counts are counted by script from the SAY lines, pins included; see "Motion plan check".)

Scene files (decided at reconciliation; the full table for all three parts is in Part 1's "Scenes"): **np-1-7c.js**
holds open, why-split, borrow, two-questions, vlsm-why, vlsm-build, boundaries and classes, with the Part-2-only
drawings DotNet, ParkingLot and the Whiteboard deck WB_DECK_17B (exported for final); **np-1-7d.js** holds cidr,
summarize, not-clean, private, apipa, loopback, scenarios and final, with LoopPC, TicketRows and RoomPlan (v2: WasteGrid
and PairList became shared, per shared requests R2 and R3; TicketRows is new, motion M27). Eight scene builders each
(≈ 2,170 / 2,240 words). title, map, plan, next and homework use teach.js (no scene file).
Every drawing more than one part uses is in Part 1's **np-1-7.js** with one props spec (Part 1, "Shared components
(np-1-7.js) — reconciled"): here BitCells (was OctetRow), MaskLine, AndLadder in bits mode (was BitStack), BlockLine,
AddrTiles, PowLadder (was HLadder), BitStrip, LanMap, and (v2, the motion review's merges; filed as shared requests
R2–R4 in scratchpad l17/shared-requests-p2.md) AddrGrid (absorbing WasteGrid), LookAlikes (absorbing PairList) and
StepList (the vlsm-why method card). All accepted (v3): AddrGrid `kind: 'cell'`, LookAlikes `layout: 'lines'`, StepList.

### Conventions used in every scene below (same as 1.3–1.6)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word as `normWord` sees it (lower case, everything but letters and digits removed), so
  hyphenated number words are one cue («twenty-eight» = "twentyeight", «sixty-four», «won't» = "wont", «RFC1918» =
  "rfc1918"). The cue KEY is the word itself (normalised) unless written «word→key»; keys are unique within a scene
  (checked by script). Cue words never appear with guillemets outside their own beat. This is Part 1's cue-key
  convention (Part 1, Conventions → "Cue keys (all three parts)"); the lesson file writes every key explicitly.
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
  layer colours.** Network bits vs host bits are told apart by FILL vs OPEN cell (network = a light
  `--text-primary` tint fill, host = an open cell with a thin solid outline, borrowed = amber outline + "borrowed"
  label), never by colour alone; a DASHED outline means an empty slot (nothing typed yet), the same in all three parts.
  Free space = neutral diagonal hatching in `--text-secondary`; a hole = amber hatching with its own tag.
- **Never scale text.** A drawing that changes size re-lays out and keeps labels full size (≥ 20 desktop / ≥ 19 phone
  units), or drops them; narrow segments label in a lane with a leader, never with smaller text.
- **Content text is never faint.** Content uses `--text-primary` or `--text-secondary`; only objects the narration
  sets aside are dimmed (25–35%), and nothing dimmed carries a mark or a label the narration needs.
- **BlockLine positions (v2, motion M2; shared request R6):** every "x a–b, y c–d" written for a BlockLine below is the
  strip itself: `at` = { x0: a, x1: b, y: d } (y = the baseline = the strip's BOTTOM) and `thick` = d − c. One meaning
  in all three parts.
- **Fixed lanes:** desktop right-lane notes are ≤ 21 characters a line (19 / 600), stacked at +24; the dock lane is
  y 24–64 (dock chip start-anchored at x 40, callback / lab chips end-anchored at x 920). Phone top lane y 30–62 holds
  one chip at a time (a dock chip end-anchored at x 506; another chip takes the lane for 2.5 s and the dock chip fades
  out and back, the 1.6 rule).
- **Binary on phones:** never 32 digits on a phone. One octet at a time (8 cells × 48–52 units, digits 24 units),
  stacked 8-bit rows for comparisons (AndLadder bits), and a digit-free 32-box strip (BitStrip) where the whole address
  matters. Desktop shows 8-bit rows too, except the BitStrip (32 boxes, no digits in this part).
- **Binary in narration** (all three parts): named by runs or place values ("only the two bit on", "zero, then seven
  ones"), never read digit by digit; the digits are on screen. **Exception (decided v2, teacher verdict; Part 1's
  reconciliation decision 11 states it):** short patterns that are themselves what gets memorised are spoken as LABELS
  with commas: here only the class leading bits (classes b1 "One, one, zero: class C", the b5 chant). The optional
  two-bit subnet labels in borrow b2 are NOT used: said in a row ("zero, zero; zero, one; …") they blur by ear, and the
  decimal "zero up to three" plus borrow b5's place values carry the idea. Every octet value, mask, AND and summary
  keeps runs / place values.
- **Powers on screen** follow Part 1's convention (superscripts: 2⁶, 2ʰ − 2, 2ᵇ; mono digits for bits and addresses).
  This plan writes them "2^6", "2^h − 2", "2^b" only as shorthand.
- "Phone:" lines give the 540×675 layout (labels ≥ 19 units, nothing within 24 units of the edge). A beat without a
  Phone line uses the scene's phone set with the same events.
- Each beat's SHOW line is its **said → shown table** in the 1.6 form: «cue» = the spoken word, then what appears on
  screen on that word; a "Phone:" line under a beat gives the phone difference.
- Nothing is drawn before its word; each beat moves one main thing at a time, secondary events are small (a tag, a
  pulse). Each scene's set is drawn from its first frame; an in-scene stage change fires on the beat's first cue word.
  Sequences that must finish inside a beat have a duration (the four bit patterns in borrow b1 type 0.7 s apart and
  finish in 2.8 s; the three /26 rows in borrow b6 0.6 s apart; segment draws ≤ 1.2 s).

### Shared components used here (np-1-7.js; ONE spec each, in Part 1's file)
Specified once in Part 1's "Shared components (np-1-7.js) — reconciled", with every prop and its default; this part's
scenes use them by these names and pass the coordinates given in each Set. Linted alone (desktop + phone, every state,
the longest text this part gives them) before any scene uses them.
- **BitCells** (`big8` / `row8` with `x`, `y`, `cell`; this draft's OctetRow) + **MaskLine** (the network | host
  divider): borrow (desktop `big8` x 120, cells 60; phone the default `big8` x 41, cells 52 (v2, motion M20); `place`,
  `netTo`, `borrow`, `brackets`, the line sliding 0 → 2), vlsm-why b1 (two small `row8` rows, cell 40), classes (desktop
  x 240, cells 60; phone x 41; `bits` with "x" cells, `place`, `sum` at `'right'`: "= 127").
- **AndLadder** in `bits` mode with N rows (this draft's BitStack): summarize (four rows "10.1.0." …, `place`, `colHi`,
  `divider`, `brackets`, a `side: 'right'` bracket over rows 1–2, four `ghost` rows) and not-clean (rows retyped).
- **BlockLine**: open, borrow, two-questions (`split` into 8 and 4), vlsm-build and boundaries (`segs` with lanes, the
  phone vertical plan bar, `comb`, `flags`, and `candidate` in boundaries b9), classes (the first-octet ruler: A–E as
  `segs`), not-clean (`range: [0, 8]`), private (the second octet, `range: [0, 48]`), scenarios (the plan; the third
  octet `range: [0, 8]`).
- **AddrTiles** (four octet tiles + prefix pill + mask line): open, borrow, classes b7, private b3 (`tile.w` 80 / 70),
  scenarios. It is not Part 1's AddressCard (the IP-configuration card).
- **PowLadder** (this draft's HLadder): two-questions (`pitch` 36 desktop / 34 phone, `w` 220 / 230).
- **BitStrip** (`layout: 'row'` on phones, no digits): two-questions b4.
- **LanMap** `center` layout with the `tablet` node (LobbyTablet on SW1 Fa0/6): apipa.
- **AddrGrid** (v2, per shared request R2; absorbs this draft's WasteGrid): cidr b0–b2 (100 cells, `filled`, `hatch`,
  `spare`, captions).
- **LookAlikes** (v2, per shared request R3; Part 3's quickref component, absorbs PairList): final b2 (`layout: 'lines'`
  on desktop).
- **StepList** (v2, per shared request R4; Part 3's quickref component): vlsm-why b2's four-step method card.
What a scene draws around them (tags, chips, arrows, the formula lane) is scene-level, placed with `bitGeo` / `blockGeo`.

### Part-2-only drawings (np-1-7c.js and np-1-7d.js)
- **DotNet** (why-split; np-1-7c.js) — a grid of PC dots (desktop 8 × 5 = 40 dots, x 120–600, y 150–430, pitch 68 / 70; phone 6 ×
  6 = 36, x 70–470, y 150–470, pitch 80 / 64) inside one dashed outline with a tag; `ripple { from, p, clip }` (a
  broadcast ring that reaches every dot or stops at its group outline), `groups: k` (0..1 regroups the dots into four
  2 × 2 clusters of outlines with a router in the centre: desktop groups at (220, 210), (500, 210), (220, 390), (500,
  390), router (360, 300); phone (150, 220), (390, 220), (150, 420), (390, 420), router (270, 320)), `shield` on the
  router, `magnifier { at, p }`, `tagged: [{ idx, glyph, tag, o }]` (a small Glyph on a dot: `cardreader` on one,
  `wifi` on three; v2).
- **ParkingLot** (boundaries; np-1-7c.js) — the BlockLine's bar cross-faded into a lot of the same width: lane markings every 8 addresses,
  sections drawn as kerbed blocks with the tenant's name, small car glyphs (np-1-6 StoryGlyph `car`, 24 × 12) in used
  sections, a "spare" end. Desktop horizontal (the bar's own x 60–900); phone (v2, motion M26) HORIZONTAL too, x 24–516,
  y 210–330, 1.92 units per address (Staff 246, Exam 123, Lab 62, Link 8 with a leader, spare 53), cross-faded from and
  back to the vertical plan bar.
- **LoopPC** (loopback; np-1-7d.js) — a PC with a 3-row software stack drawn beside it (KIT `MiniStack` / `StackRow`, v2,
  motion S9) and its NIC + cable below; `loop` (a packet that leaves the stack and curls back in above the NIC), `nicDim`,
  a cable that stays dark.
- **TicketRows** (loopback b5–b6; np-1-7d.js; v2, motion M27: KIT TicketCard stamps only "CLOSED ✓" in one colour and is
  ≥ 370 wide, and CC8 keeps it unchanged) — N ticket rows, each `{ num, lines: [{ text, tone: 'normal' | 'fault' |
  'ok', p }], stamp: { text, p }, glyph, o }`: an outlined card with a ticket number (19 / 800 `--text-secondary`), its
  lines (21 / 700; `fault` = `--error-text`, a real failure on the ticket), and a stamp (a slightly rotated outlined pill,
  19 / 800, right-aligned). Desktop full-width rows x 60–900, y 110 / 236 / 362, 110 tall, lines at x 84, stamp at x 860;
  phone stacked x 24–516, y 88–260 / 270–442 / 452–624, lines at x 44, stamp under the lines right-aligned at x 496.
- **RoomPlan** (scenarios b6–b7; np-1-7d.js) — a small floor plan built from np-1-6 `Dev` / `Link` / `Hull` (no new art): a
  meeting room outline with four laptops and a room switch, its uplink to a corridor switch, two other rooms with two PCs
  each, a DHCP server and a router in a side closet; `roomTag` (phone: one tag over the room instead of per-laptop
  labels).

**Reused unchanged:** np-1-5 `Whiteboard` with a `deck` (the 1.6 Component change) and `DockChip`, `RowTable`; np-1-4
`LogLines`, `LabStrip` (two-line; its `x` / `w` set per scene: apipa b5 x 40–560); np-1-6 `Dev`, `Link`, `Hull`,
`SiteBox`, `Lt`, `StoryGlyph` (`car`, `prompt`, `magnifier`); KIT `MiniStack`, `Pkt`, `Check`, `XBadge` (neutral tone),
`Burst`, `Pill`, `Arrow`, `Firewall`; np-1-2 `Glyph` (kinds `lock`, `globe`, `tablet`, `wifi`, `router`-type DevShapes;
new kinds per CC5 / shared request R5); teach.js `part-map`, `class-plan`, `title-icons`.

**Whiteboard deck (WB_DECK_17B, exported from np-1-7c.js for final)** — four cards (np-1-5 geometry: desktop board x 40–600, y 70–480, cards 262 × 170;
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
Set from frame 1: AddrTiles showing **192.168.10.11 /24** (FrontDesk, the first address Part 1 read, in its octets b0; desktop centred
(480, 96), phone (270, 100)); under it an empty BlockLine (horizontal on both layouts: desktop x 60–900, y 170–216,
scale 0 / 64 / 128 / 192 / 256 at y 158; phone x 30–510, y 176–216, scale 0 / 128 / 256 at y 164) at 35%, with no
segments. Need cards (b1) sit in a row under the bar: desktop four cards 190 × 64 at x 60 / 270 / 480 / 690, y 280–344
(name 20 / 800 at +26, number 22 / 800 at +52); phone a 2 × 2 grid, cards 226 × 60 at x 34 / 280, y 262–322 and
334–394 (name 19, number 21). Attempt tags (b2–b4) sit in lane y 248 (desktop) / y 240 (phone), between the bar and the
cards.

b0 SAY: "Last class, you learned to read one address: its network part, its host part, and the block it sits in. Today Dana hands you a whole block, one seventy-two dot sixteen dot forty dot zero, slash twenty-four, and asks you to carve it up."
- SHOW: «read» the tiles brighten to full; «network» the first three tiles glow (network fill); «host» the last tile's
  open (host) outline glows; «block» the BlockLine brightens and fills as one segment ".0 – .255" (0.8 s); «whole» the
  tiles empty to dashed slots and the pill clears (the new block is about to be read); the tiles then retype octet by
  octet AS SPOKEN (v2, teacher M1: the building's block is said aloud): «seventy-two→t172» "172", «sixteen» "16",
  «forty» "40" (and the whole-bar segment's inside label retypes from ".0 – .255" to "172.16.40.0 – .255"; v3, motion
  N10: no separate prefix label, which sat on the scale's "0"), «zero→t0» "0"; «twenty-four» the "/24" pill pops and the
  segment label ends "· 256 addresses" (≈ 360 units at 19, inside the 840 / 480-unit segment); «carve» a dashed cut line sweeps along the bar left to right (1 s) and fades.

b1 SAY: "It's for Brightwater's new building next door. Staff have about a hundred devices. The exam rooms have fifty. The lab equipment has twenty. And the building needs a link back to the clinic: two addresses, one for each router."
- (v2, SME S8 / teacher S2: "devices", so vlsm-build's "plus the router" doesn't double-count.)
- SHOW: «building» a small building outline (np-1-6 SiteBox, no name) left of the tiles with the tag "new building"
  ABOVE it (desktop building (150, 96), tag (150, 54): v2, motion M28; nothing else is in that lane during the open;
  phone: the tag alone in the top lane, centred (270, 48)); «hundred»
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
  beside it, "quarters: 62 < 100 ✕" (desktop at (270, 248) and (690, 248); phone stacked at (270, 236) and (270, 266),
  a 30-unit pitch so the 26-unit pills don't touch, the cards shifted down 32: v2, motion S20 / phone); «waste→waste2» a third tag "small pieces waste" pulses in between them (desktop (480, 248), x 370–590 is free:
  v3, motion S4; phone: replaces the second line for
  2 s); «end» the tags fade and a "?" pill pops over the bar; «fit→fit4» the bar shows four DASHED ghost segments of DIFFERENT widths, unlabelled except "?"
  (the real plan's widths: 128, 64, 32, 4 addresses; nothing typed); «room» a hatched free end appears with "free?".

b5 SAY: "That's job one on Dana's whiteboard, and there are three more. North clinic is growing from one network to four, and head office doesn't want a separate route for every one."
- SHOW: «job» (1.5's media-open): the cards, tags and the building fade in the first 0.25 s, the bar and tiles shrink
  toward card 1 and are at 0 by the time card 1's title types ("New building" / "one /24, four needs") while the board
  draws around it (no shrunken bar stays in the card); «three» three dashed card outlines in slots 2–4; «North» card 2
  title "North grows"; «growing» its sub types "4 nets"; «office» a tiny "HQ" chip pops in the card's corner; «route→routes»
  the sub ends "→ 1 route?" (v2, beginner S6: summarize b1 says HQ would ADD three routes, so "four new routes" went).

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
120 units each hold ".64/26" (6 chars, ≈ 64 units at 19) and "62"); attempt tags at y 236 / 266 (cards shifted down
32); the board in its 1.6 phone geometry with the three words under it.

### 2 · title — Carving, Combining, and Special Addresses (`title-icons`)
visual: `{ kicker: 'Network+ · Chapter 1.7 · Part 2', title: 'Carving, Combining, and Special Addresses', pLines:
['Carving,', 'Combining, and', 'Special Addresses'], sub: 'Subnetting, VLSM, classes, summarization, and the
addresses that mean something on sight.', icons: ['router', 'switch', 'pc', 'server', 'tablet', 'lock'], pill: { text:
'Part 2 of 3', cue: 'part' } }`. Desktop: two lines at 64 ("Carving, Combining, and" / "Special Addresses"). Phone:
`pLines` (this part's own Component change C2) three lines at 44 (the longest, "Special Addresses", 17 characters ≈ 434 units < 492).
The title names none of the labs ("What Kind of Address Is That?", "Carve the Block", "One Route for Four").

b0 SAY: "This is chapter one point seven, part two."
- SHOW: icons, kicker and title draw from frame 1; «part» the "Part 2 of 3" pill; «two→almost» the sub fades in.

Motion: one main mover per beat (icons, kicker and title from frame 1; the pill, then the sub). Longest run with nothing new: 5 spoken words ≈ 1.7 s at 175 wpm (2.0 s at 150), under the 6 s gate.
Phone: `pLines` three lines at 44; the sub ≤ 2 lines of ≤ 32 characters; the pill under the sub.

### 3 · map — The chapter map (`part-map`, three parts, current 1)
visual: Part 1's CHAPTER_1_7_MAP (chapter "Chapter 1.7 · IPv4 addressing", parts: [Part 1 "Reading an IPv4 address"
{ items: ['32 bits, two parts', 'Binary in your head', 'Masks and prefixes', 'Network, broadcast, usable'] }, Part 2
"Carving, combining, and special addresses" { items: ['Subnetting', 'VLSM', 'Classes', 'Summarization', 'Private and
public', 'APIPA and loopback'] } (teaching order), Part 3 "Subnetting workout" { items: ['Ten exam patterns', 'h, b and
the block'] }]), current: 1, `wrapItems: true` (Part 1's Component change 4), minutesCue 'mins', doneParts: true,
donePop: 'single', recap: { part: 0, chips: [['h = 32 − prefix', 'host'], ['hosts = 2^h −
2', 'usable'], ['block = 256 − mask', 'block']] }, brightenCues: { three: 2 }, itemCues: ['i1' … 'i6'] (see b1),
tags: [{ text: '+ 3 scenarios', cue: 'scenarios', at: [480, 506], pAt: [270, 446] }] (v2, motion S21 / phone M11:
desktop under the three cards, centred on Part 2's; phone inside the open card under its sixth item, not on its border).
Desktop: three columns, 277 units each; the recap chips sit in Part 1's card under its ticked items at a 27-unit pitch
(the longest, "hosts = 2^h − 2", ≈ 150 units at 19). Phone: Part 2's card open on top; Part 1's one-line card shows ✓
and its line is replaced by each recap chip in turn (the 1.4 behaviour), ending on the third; Part 3's card one line.

b0 SAY: "Here's where we are: class two of three. Last time you read single addresses, with three tools. Host bits are thirty-two minus the prefix. Usable hosts are two to the h, minus two. And the block size is two fifty-six minus the mask's interesting octet, the one that isn't two fifty-five or zero. Keep all three handy: today we use them constantly."
- SHOW: «Here's→here» "You are here" on Part 2; «class→mins» "about N min" fades in on each card; «three» Part 3's
  card brightens for a moment; «single» Part 1's ✓ pops;
  «tools» Part 1's card glows; «Host» recap chip 1 "h = 32 − prefix"; «Usable» chip 2 "hosts = 2^h − 2"; «block» chip
  3 "block = 256 − mask"; «interesting» its "mask" word glows (the interesting octet); «handy» the three chips glow together (phone: the compact
  card keeps chip 3; v2, motion S7: the "3 tools ✓" line isn't a part-map option, dropped); «constantly» Part 2's items fade in at 35% (previewCue 'constantly', 0.5 s apart, 3 s).

b1 SAY: "Today: subnetting, then VLSM for Dana's building. Then the old address classes, and how CIDR replaced them, with summarization. Then private and public addresses, APIPA and loopback, and three exam scenarios."
- SHOW: items to full on their words, in item order (= teaching order): «subnetting→i1», «VLSM→i2», «classes→i3»,
  «summarization→i4», «private→i5», «APIPA→i6»; «scenarios» the "+ 3 scenarios" tag (desktop (480, 506) under the cards;
  phone (270, 446) inside the open card).

Motion: one main mover per beat (the ✓ and recap chips in Part 1's card, then Part 2's items lighting one by one). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: Part 2's card open on top, Part 1 and Part 3 one-line cards below it; recap chips replace Part 1's line one at a time; the "+ 3 scenarios" tag inside the open card at (270, 446).

### 4 · plan — Class plan (`class-plan` intro)
Rows from `classPlan()` with the 1.7 PATHS (Part 1's Shared sections; the identical block is in "Class plan rows"
below). rowPulse: { APIPA: 'l20' }. `doneSummary: { label: '✓ Part 1 ·
pages 1–4', ticks: ['prev1', 'prev2'] }`; `laterSummary: { label: 'Then: video 3 · pages 11 + 13 · quiz', ticks:
['v3', 'p3', 'quiz'] }` (both summaries are Part 1's Component change 2; one line each on both layouts); rowCues: ['prev1', 'today', 'p', 'l20', 'l21', 'l22', 'v3']; labSlots
{ cue: 'labs' } (no chainCue: each lab starts from a different file); labDesc (≤ 30 characters): { 'ch1-7-what-kind-of-
address': 'A tablet gets APIPA', 'ch1-7-carve-the-block': 'Build the VLSM plan', 'ch1-7-one-route-for-four': 'One
route, four networks' } (v2, SME S4: Lab 22 replaces ONE route; the summary covers four networks); lineCues { l20: { desc: 'd20', opens: 'o20' }, l21: { desc: 'd21', opens: 'o21' }, l22: { desc:
'd22', opens: 'o22' } }; rowDesc { p: { d: 'Subnetting → Classes, + page 12: scenarios', p: ['Subnetting → Classes',
'+ page 12: scenarios'] } }. Lab 20's row reads "What Kind of Address Is That?" because classPlan()'s short name ends
at the first "?" (Part 1's Component change 6). No explicit heights: desktop 40 + 54 × 5 + 40 = 350 ≤ 396; phone 52 + 64
+ 64 + 80 × 3 + 52 = 472 ≤ 522 (Part 1's Shared sections → class-plan intro).

b0 SAY: "You've done part one and its first four pages. This video is today's class. Then your homework: pages five to ten, plus the scenarios page, page twelve. Then all three of the chapter's labs."
- SHOW: «one→prev1» the summary row appears and "✓ Part 1" ticks; «four→prev2» "pages 1–4" ticks; «video→today»
  today's row highlighted ("Class: video part 2"); «five→p» the pages row "Read pages 5–10 + 12"; «scenarios» its
  description types; «labs» three dashed lab-row outlines.

b1 SAY: "Lab twenty, What Kind of Address Is That, opens your clinic file from chapter one point six, and a tablet gives itself an APIPA address. Lab twenty-one, Carve the Block, starts a new file and builds today's plan for the new building. Lab twenty-two, One Route for Four, opens your three-clinic file and reaches four networks with one route."
- (v2, SME S4: "reaches four networks with one route", not "replaces four routes with one".)
- SHOW: «twenty→l20» the Lab 20 row; «opens→o20» its "opens brightwater-1-6-map.pkt" types; «tablet→d20» "~40 min · A
  tablet gets APIPA" types (2.4 s, through "gives itself an APIPA address"; v2: no tablet row glyph, because on phones
  the glyph at x 480 sat on the end of the long label "Lab 20: What Kind of Address Is That?"); «APIPA» the row's
  description glows (rowPulse); «twenty-one→l21» the Lab 21 row; «starts→o21» "new empty file"; «builds→d21» "~50 min ·
  Build the VLSM plan"; «twenty-two→l22» the Lab 22 row; «three-clinic→o22» "opens brightwater-1-6-branches.pkt";
  «reaches→d22» "~45 min · One route, four networks".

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

b2 SAY: "Second, no walls. Everyone can reach everyone directly, so there's no place to put a rule between, say, the front desk's card terminal and the guest Wi-Fi."
- (v2, teacher NICE: a Brightwater example; chapter 4.1's labs build exactly this fence later.)
- SHOW: «walls» slot 2 "2 · no walls"; «directly» a straight line from a dot (top-left) to a dot in the far corner,
  then two more lines (anyone to anyone); «rule» a dashed shield glyph floats over the grid with "?" (it finds no spot
  to sit); «terminal» one dot in the bottom row gets a small card-reader glyph (np-1-2 Glyph `cardreader`, per shared
  request R5) with the tag "front desk"; «Wi-Fi→wifi» three dots in the far corner get a small Glyph `wifi` with the
  tag "guests", a dashed line joins them to the card reader, and the slot's sub types "no spot for a rule".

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

### 6 · borrow — Borrow host bits (`borrow-bits`, new; AddrTiles, BitCells, BlockLine, RowTable)
Set from frame 1: AddrTiles as four EMPTY tile outlines with no prefix pill (desktop centred (480, 90); phone (270,
96)); the BitCells row slot (empty dashed cells) below: desktop `big8` x0 120, cells 60, gap 8 → x 120–656, y 210–270,
places at y 196; phone the spec default `big8` x0 41, cells 52, gap 6 → x 41–499, y 200–252, places y 186 (v2, motion
M20: the desktop row no longer runs under the formula lane, the phone row stays inside the 24-unit margin). Formula
lane: desktop start-anchored at x 690, lines at y 220 / 250 / 280 (the longest, "2^6 − 2 = 62 usable" at 19 / 600 ≈
200 units, ends at x 890); phone start-anchored at x 300, lines at y 316 / 342 / 368 (right of the pattern list; ends
at x 500). Pattern list (b2): desktop mono 22 at x 300, rows y 312 / 340 / 368 / 396; phone mono 21 at x 50, rows y
306 / 332 / 358 / 384 (each ≈ 113 units; v2, phone: 30 units under the "borrowed" / "h = 6" brackets at ≈ y 276).
BlockLine slot (b4):
desktop x 60–900, y 430–476; phone x 30–510, y 430–470 (phone: no scale numbers; each segment's label ".0", ".64" …
sits inside it and its pattern "00" … above it at y 418). RowTable (b5): desktop header y 214; phone header y 200,
rows y 232 / 258 / 284 / 310 (ends above the bar).

b0 SAY: "So how do you split one? You move the line between network and host to the right. Take the clinic's own block, one ninety-two dot one sixty-eight dot ten dot zero, slash twenty-four, and split it on paper. The real clinic stays one block."
- (v2, teacher S6: Part 1 ended on "the clinic is one /24", so the split is said to be on paper.)
- SHOW: «split→how» the empty tiles pulse; «line» a vertical rule glows between tiles 3 and 4 (the network | host
  line); «right» the rule nudges right and settles back; «clinic's» tiles 1–3 take the network fill and tile 4 the
  open host outline; the octets type as they are spoken: «ninety-two» "192", «sixty-eight» "168", «ten→t10» "10",
  «zero» "0"; «twenty-four» the "/24" pill pops; «paper» a dashed "on paper" tag beside the tiles (desktop start-
  anchored (760, 96); phone the top lane for 2.5 s); «stays» the tag adds a second line "real: one /24" (≈ 138 units →
  x 760–898; phone: the top-lane chip reads "on paper · real: one /24").

b1 SAY: "The whole last octet is host bits: eight of them. Borrow two of those host bits for the network. Now those two bits can number the subnets."
- SHOW: «octet» tile 4 drops into the BitCells row: eight open host cells with the bracket "host bits" (places row
  128 … 1 fades in above); «eight» the cells pulse left to right (0.8 s); «Borrow» the divider slides from 0 to 2 (0.8 s)
  and cells 1–2 turn amber-outlined with the bracket "borrowed"; «network→net» the pill becomes "/26" (24 + 2), with a
  tiny "+2" that fades; «number» a tag "= subnet number" over the two borrowed cells.

b2 SAY: "Two bits can count from zero up to three: four patterns, so four subnets. Each borrowed bit doubles the count: three bits would give eight, four bits sixteen. That's the first formula: subnets equals two to the b, where b is the number of bits you borrowed."
- SHOW: «count→cnt» under the BitCells row a 4-row list types "00 xxxxxx = 0", "01 xxxxxx = 1", "10 xxxxxx = 2", "11
  xxxxxx = 3" (in the pattern-list slot; the binary is on screen, the narration says only "zero up to three"), 0.7 s
  apart, finishing in 2.8 s, while the two borrowed cells cycle 00 → 01 → 10 → 11 in step; «patterns» tag "4 patterns"
  beside the list (desktop start-anchored at (500, 340), right of the list's longest row (v3, motion N11: x 430 lay on
  "01 xxxxxx = 1"); phone the top lane, v2: beside the list it ran into the formula lane); «subnets» it reads "4 patterns = 4 subnets"; «doubles» a ghost third borrowed cell flashes amber and the tag shows "3 bits → 8"; «sixteen» "4 bits → 16";
  the ghost fades; «formula» the formula lane's line 1: "subnets = 2^b" (24 / 800); «where» its "b" glows; «borrowed#2→bdef» line 2,
  "b = bits borrowed" (19 / 600).

b3 SAY: "And the bits that are left are still host bits: six of them. So each subnet has two to the sixth, sixty-four addresses, and sixty-two you can use. That's the host formula you already know."
- SHOW: «left» the six remaining cells glow (still open host cells); «six» bracket "h = 6"; «sixty-four» formula lane line 3
  "2^6 = 64"; «sixty-two» it becomes "2^6 − 2 = 62 usable"; «know» the recap chip "hosts =
  2^h − 2" flies in from the top lane, sits beside it for 2 s, and fades.

b4 SAY: "Where does each subnet start? Start from the new mask, written out in full: two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two. Block size: two fifty-six minus one ninety-two is sixty-four. So the subnets start at zero, sixty-four, one twenty-eight, and one ninety-two."
- SHOW: «start» the 4-row pattern list fades; the mask line types under the tiles octet by octet as it is spoken: «mask»
  "255", «fifty-five#2→m2» ".255", «fifty-five#3→m3» ".255", «ninety-two→m192» ".192" (that octet amber: the interesting one);
  «Block» the formula lane shows "256 − 192"; «sixty-four→eq64» it ends "= 64" (the block-size chip glows); «zero→seg0» the
  BlockLine draws (scale 0 / 64 / 128 / 192 / 256) and segment 1 ".0" appears; «sixty-four#2→s64» segment 2 ".64";
  «twenty-eight» segment 3 ".128"; «ninety-two#3→s192» segment 4 ".192", each with a thin dashed connector from its
  pattern ("00", "01", "10", "11" now printed small above each segment: desktop y 418, phone y 418; desktop scale
  numbers sit under the bar at y 496).

b5 SAY: "Why those four numbers? The two borrowed bits: the one twenty-eight bit and the sixty-four bit. With neither on, the subnet starts at zero. The sixty-four bit alone is sixty-four, the one twenty-eight bit alone is one twenty-eight, and both together make one ninety-two."
- (v3, teacher required 1: the zero start is said, so all FOUR numbers are explained; phone N14: "The two borrowed bits
  are the" no longer ends a subtitle on "the".)
- (v2, NEW beat, teacher S7: the patterns are tied to the starts by place value, so 01 → 64 is understood, not a
  trick. Place values, not bit labels: decision 11's exception covers only memorised patterns.)
- SHOW: «Why→why5» the four segment starts on the bar pulse in turn; «borrowed→bb5» the two borrowed cells of the
  BitCells row glow (amber outline) and the place values over them brighten; «twenty-eight→pl128» "128" over cell 1
  rings; «sixty-four→pl64» "64" over cell 2 rings; «neither→p00» both borrowed cells stay dark (outlined) and the small "00"
  over segment .0 glows, with a leader from the cells to it; «sixty-four#3→p01» cell 2 alone lights and the small "01" over
  segment .64 glows, with a leader from the cell to it; «twenty-eight#3→p10» cell 1 alone lights and "10" over .128
  glows; «both» both cells light; «ninety-two→p11» "11" over .192 glows and a small sum "128 + 64 = 192" types beside
  the formula lane (desktop (690, 310); phone the top lane for 2.5 s).

b6 SAY: "Fill in the rest with last class's method. Subnet one runs from dot zero to dot sixty-three. Dot zero names it, dot sixty-three is its broadcast, and dot one to dot sixty-two are usable. The other three follow the same way, each one a block of sixty-four."
- SHOW: «rest» the BitCells row, pattern list and formula lane fade (0.4 s) and a RowTable draws in their place: header
  "Subnet (network) · Usable · Broadcast" (desktop header y 214, columns x 80 / 330 / 640, rows y 250 / 290 / 330 /
  370; phone header "Subnet · Usable · Broadcast" y 200 (v2, phone: "bc" spelled out; "Broadcast" ≈ 95 units from x
  400), columns x 30 / 190 / 400, rows y 232 / 258 / 284 / 310); «one» row 1
  types ".0 /26 · .1 – .62 · .63"; «names» the ".0" rings; «broadcast» the ".63" rings; «usable» the ".1 – .62"
  rings; «three» rows 2–4 type 0.6 s apart (done in 1.8 s): ".64 /26 · .65 – .126 · .127", ".128 /26 · .129 – .190 ·
  .191", ".192 /26 · .193 – .254 · .255"; «sixty-four→blk» the bar's four segments pulse in turn.
- Phone: RowTable 19 units (".129 – .190" ≈ 125 units at 0.60 from x 190 ends at 315; the bc column from x 400); the
  bar stays at y 430–470 under the table, which ends at y 318.

b7 PIN exam SAY: "On the exam: borrowed bits make the subnets, two to the b. The host bits that are left make the hosts, two to the h, minus two."

Motion: one main mover per beat (the octets typing, the tile dropping into the BitCells row, the divider sliding, the four patterns, the bar's segments, the borrowed bits' place values lighting the starts, then the table rows). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: one octet at a time (BitCells `big8` 8 × 52 from x 41); the pattern list at x 50 (y 306–384) with the formula lane to its right at x 300 (y 316–368); the bar under the table at y 430–470 with labels inside its 120-unit segments; "4 patterns", "on paper" and "128 + 64 = 192" in the top lane one at a time; no 32-bit rows.

### 7 · two-questions — Two sizing questions (`size-two`, new; PowLadder, BlockLine, BitStrip)
Set from frame 1: two empty question cards with dashed outlines. Desktop side by side: Q1 x 40–460, Q2 x 500–920,
y 90–350 (question text 21 / 800 at +34 and +60, PowLadder at +100, w 220, at most two rows: header y 190, rows 226 /
262); the result line (24 mono, start-anchored at the card's x + 20, y 304: "32 − 6 = /26" ≈ 173 units) and its mask (20
mono, y 334: "255.255.255.192" ≈ 180 units) sit under the ladder, 16 units above the card's bottom edge (v2, motion
S23: the cards grew from 330 to 350 so the mask no longer sits on the border; a slot right of the ladder is too narrow
for the 180-unit mask beside the ladder's "too few" tags). Phone stacked: Q1 x 24–516, y 84–300; Q2 y 316–532 (question
20 / 800 one or two lines, PowLadder at +92, w 230, two rows; result and mask right-aligned at x 500 on the ladder's
two row lines' right side, result at +92 + 34 and mask at +92 + 68, 21 / 19 mono; CHECK the card bottom in the first
phone preview of b1 and b3). Bottom area: desktop y 366–500 (the seesaw at y 366, the bars at y 392–432, the strip at
y 452–474 with tags at y 500), phone y 548–640 (b4's bars and strip).

b0 SAY: "The exam asks two kinds of sizing question, and they pull in opposite directions. The first: which mask gives at least fifty hosts per subnet?"
- SHOW: «two» both card outlines brighten; «opposite» a double arrow ↔ between them (desktop at (480, 210); phone a
  vertical ↕ at (500, 308)); «first» Q1's line 1 types "At least 50 hosts per subnet."; «mask» line 2 "Which mask?".

b1 SAY: "Work it from the host side. Find the smallest h where two to the h, minus two, is fifty or more. Five host bits give thirty: too few. Six give sixty-two: enough. Six host bits means thirty-two minus six: slash twenty-six."
- SHOW: «host» Q1's PowLadder header "h · 2^h − 2"; «smallest» the ladder's first empty row outline; «fifty» a "≥ 50" target tag at the ladder's right; (v3, phone N8: on phones the rows carry no "too few" / "one short" tags, which ran into the right-aligned result; the
  neutral ✕ and the narration say it; desktop keeps them) «Five» row "5 ·
  30" with a neutral ✕ "too few"; «Six» row "6 · 62" with ✓; «means» a result line "32 − 6"; «twenty-six» it ends "=
  /26" with a ✓ burst, and the mask "255.255.255.192" types under it (both in the result slot under the ladder, the Set's
  y 304 / 334).

b2 SAY: "Now the other way round. A slash twenty-four must be split into five subnets. Which prefix? Think about how many bits you'd have to borrow, before I answer."
- SHOW: «other» Q2 types "Split a /24 into 5 subnets." / "Which prefix?"; «five→five2» the "5" glows amber; «Which» a dashed
  answer slot "/?" in Q2's result slot (under its ladder, y 304); «borrow» Q2's PowLadder header "b · 2^b" with an empty dashed row.

b3 SAY: "Two bits give four subnets: one short. Three bits give eight: enough. So slash twenty-four plus three: slash twenty-seven, with three subnets spare for later. If you counted subnets instead of hosts, that's exactly the right instinct for this question."
- SHOW: «Two→two3» row "2 · 4" neutral ✕ "one short"; «Three» row "3 · 8" ✓; «plus» the slot types "24 + 3"; «twenty-seven»
  "= /27" ✓ burst, the mask "255.255.255.224" under it; «spare» a tag "8 − 5 = 3 spare"; «counted» a praise-chip outline; «instinct» the small praise chip
  "subnets → borrow bits ✓" (desktop (710, 372), fading on b4's first cue; phone the top lane for 2.5 s).

b4 SAY: "Now put the two answers side by side. Slash twenty-seven gives you eight subnets of thirty hosts. Slash twenty-six gives you four subnets of sixty-two. More subnets always means fewer hosts in each, because every bit you borrow comes out of the same eight host bits."
- (v2, teacher S8 / beginner S9: what is shared is the /24's eight host bits, not all thirty-two.)
- SHOW: «side» both cards shrink to their answer lines (the ladders fade); «eight» a BlockLine under Q2's side cut into
  8 segments, each "30" (desktop x 500–920, y 392–432; phone x 30–510, y 556–592), drawn left to right in 0.8 s;
  «four» a BlockLine under Q1's side cut into 4 segments "62" (desktop x 40–460, y 392–432; phone y 600–636);
  «fewer» a seesaw glyph between them, "subnets ↑ · hosts ↓" (desktop centred (480, 370), between the cards and the
  bars; phone the top lane); «borrow→bor4» the two bars cross-fade into ONE BitStrip of 32 boxes (`brackets: 'none'`;
  desktop x 81–879, y 452–474, tags at y 500; phone `layout: 'row'` x 34–506, y 580–594, tags at y 620) with the first 24 boxes filled
  (network) and a fixed divider after box 24; «eight#2→eight4» the last eight boxes get an outline bracket "8 host bits
  = b + h" (`outline`), then a second divider slides from after box 26 to after box 27 and back, the boxes between the
  two dividers shaded with the tag "b" (`shade`) and the rest outlined "h", the tags following it (19 units).

Motion: one main mover per beat (one ladder row at a time, the answer slot, then the two bars and the 32-box strip). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the two cards stacked; the bars 480 wide (8 × 60 and 4 × 120 units, labels "30" / "62" inside); the 32-box strip has no digits; its "8 host bits = b + h" tag at y 620.

### 8 · vlsm-why — Different sizes from one block (`vlsm-why`, new; BlockLine, BitCells)
Set from frame 1: the open's bar and its four need cards (as in open b1, no attempt, no address tiles), all at full.
The space the tiles used holds this scene's title (desktop y 70–130; phone y 70–140); desktop y 360–516 and phone y
410–650 (under the cards) hold the small BitCells rows and then the method card.

b0 SAY: "Back to Dana's building. Equal-sized subnets couldn't do it, because real departments aren't the same size. The fix has a name: VLSM, variable length subnet mask."
- SHOW: «Dana's» card 1's dock chip "New building · one /24, four needs" slides into the dock lane; «Equal-sized» the
  quarters flash on the bar (four equal ghosts, Staff's overflow ✕) and fade; «size» each need card draws a to-scale bar
  under its number (v2, motion S22: cards that resize to 100 : 50 : 20 : 2 would make the link card 10 units wide; a bar
  inside each fixed card keeps the cards readable and the sizes honest): desktop 1.6 units per host, Staff 160, Exam 80,
  Lab 32, Link 3 with a "2" tag beside it; phone the same (each phone card is 226 wide), 0.8 s, all four together; «VLSM» a title "VLSM" (desktop 30 / 900 at
  (480, 96); phone (270, 96)); «variable» its sub "Variable Length Subnet Mask" types (desktop (480, 126) 21; phone
  (270, 128) 20).

b1 SAY: "Every subnet in the block gets its own prefix length, sized to what it needs. And here's the part people mix up: a bigger number after the slash means a smaller subnet. Staff will get a short prefix and a big subnet. The link gets a long prefix and a tiny one."
- SHOW: «own» each need card gets a dashed "/?" pill at its right end; «sized» the pills pulse; «mix» a trap tag "bigger
  /n = smaller subnet" (amber, desktop centred (480, 370), clear of row 2's label at (540, 406) (v3, motion S5); phone
  the top lane); «Staff» two small BitCells rows appear (desktop x0 120 and 540, cells 40, y 420–460, labels above at y 406, brackets
  under at y 486; phone stacked x0 110, cells 40, row 1 y 440 (label 426, bracket 500), row 2 y 548 (label 534, bracket
  608): v2, phone): row 1
  labelled "Staff · /25" with its divider after cell 1 and seven host cells, and the bracket "7 host bits · big"; «link»
  row 2 "Link · /30", divider after cell 6, two host cells, bracket "2 host bits · tiny".

b2 SAY: "Here's the method, in four steps. One: list every network you need, with its host count. Two: sort them, largest first. Three: for each one, pick the smallest subnet that still fits, and count the router's own interface as one of the hosts. Four: place them back to back from the start of the block."
- SHOW: «method» the trap tag and BitCells rows fade; a method card (the shared StepList, per shared request R4; desktop x
  60–900, y 370–510, lines at y 396 / 426 / 456 / 486, 20 / 700; phone x 24–516, y 420–620, lines at y 450 / 490 / 530 /
  570, 19 / 700; phone line 3 reads "3 · smallest that fits, + 1 router"); «One» "1 · list the needs"; «Two→sort» "2 ·
  sort largest first" and a ✓ tag "already largest first" over the four cards (v2, motion: the fake shuffle that
  returned to the same order was motion without meaning); «Three» line 3's number "3 ·" appears; «smallest» "smallest subnet that fits" types; «router's» each LAN card gets a small "+1 router" chip (the link
  card gets "= 2 routers"); «Four#2→four4» "4 · back to back from .0"; «back» the four cards slide together, edge to edge; «block» the bar's left end (".0") pulses.

Motion: one main mover per beat (the dock chip, the to-scale need bars, the two small BitCells rows, then the method lines). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the title in the tiles' old place (y 96 / 128), the trap tag in the top lane, the two BitCells rows and then the method card under the cards (y 410–650).

### 9 · vlsm-build — Carve the block (`vlsm-build`, new; BlockLine, RowTable, LabStrip)
Set from frame 1: dock chip card 1; the BlockLine with no segments: desktop horizontal x 60–900, y 120–166, scale 0 /
128 / 192 / 224 / 256 at y 108 (prefix "172.16.40." at (60, 92)); lanes 1 and 2 under the bar (y 196 and y 220) for narrow segments' labels;
a RowTable header under them (desktop header y 262: "Need" x 60 · "Hosts" x 236 · "Prefix" x 330 · "Subnet" x 468 ·
"Usable" x 586 · "Broadcast" x 790; rows y 302 / 342 / 382 / 422, free row 462; widest cells checked at 0.60: "Lab equipment" x 60–216, "101 → /25 (126)" hosts+prefix split
into "101" (236) and "/25 (126)" (330–425), ".192" (468), ".193 – .222" (586–709), ".223" (790)). Phone: the vertical
BlockLine x 34–82, y 120–632 (2 units per address; scale numbers left of the bar are dropped, each segment's own row
text carries its numbers) with the row text to the right (x 100), and the need column folded into the row text.

b0 SAY: "Let's carve one seventy-two dot sixteen dot forty together, one row at a time. Staff first: a hundred hosts, plus the router, makes a hundred and one. Two to the sixth, minus two, is sixty-two: too small. Two to the seventh, minus two, is a hundred twenty-six: it fits. Seven host bits, so slash twenty-five."
- (v2, teacher M1: the block is named again where its rows are carved.)
- SHOW: «forty→pre0» the bar's prefix label "172.16.40." glows; «together→tog0» the table header glows and the first
  row's slot outline appears; «Staff» table row 1 "Staff" (phone: row text line 1 "Staff · 100" at (100, 150)); «router» "+ 1 router";
  «one#3→h101» the hosts cell "101" ("a hundred and one"; v2: "one seventy-two" is now the first "one") (phone "Staff · 101 hosts"); «sixty-two» a tiny ladder chip "h 6 → 62 ✕" (neutral) beside
  the row (desktop (920, 302) end-anchored; phone (500, 178) end-anchored); «seventh» the chip's second line starts "h 7 →"; «fits» it ends "126 ✓"; «twenty-five» the
  prefix cell "/25 (126)" and the chip fades.

b1 SAY: "It starts at the very start of the block, dot zero, and takes a hundred twenty-eight addresses: dot zero to dot one twenty-seven. The router takes dot one, and dot one twenty-seven is the broadcast."
- SHOW: «starts» the bar's ".0" end glows; «zero» segment Staff starts drawing from 0; «twenty-eight» it draws to 128
  (1 s) with "Staff /25" inside (desktop) or the row text line 1 ".0 /25 · Staff" (phone); «twenty-seven» the subnet
  cell ".0" and the broadcast cell ".127" type (phone line 2 "broadcast .127"); «router→rtr» a small router glyph pins at the
  segment's left edge with ".1"; «broadcast» the usable cell ".1 – .126" (phone line 2 becomes ".1–.126 · broadcast .127", 24 characters ≈ 255 units from x 100;
  v3, phone N12: "bc" spelled out in every phone row).

b2 SAY: "Exam rooms next: fifty, plus the router, fifty-one. Six host bits give sixty-two, so slash twenty-six. It starts right where staff ended, at dot one twenty-eight, and runs sixty-four addresses, to dot one ninety-one."
- SHOW: «Exam» row 2 "Exam rooms"; «fifty-one» "51"; «sixty-two→p62» "/26 (62)"; «ended» the boundary at 128 pulses;
  «twenty-eight→s128» segment Exam starts at 128 ("Exam /26" inside, 210 units wide desktop); «sixty-four» it draws to 192;
  «ninety-one» cells ".128", ".129 – .190", ".191" type. Phone (v2, phone: the counts get a picture too): the row text
  line 1 at y 400 types "Exam rooms · 51" on the fifty-one cue, "→ /26 (62)" on the p62 cue, then retypes ".128 /26 ·
  Exam rooms" on the s128 cue; line 2 at y 426 ".129–.190 · broadcast .191" on the ninety-one cue.

b3 SAY: "Lab equipment: twenty, plus the router, twenty-one. Five host bits give thirty, so slash twenty-seven, from dot one ninety-two to dot two twenty-three."
- SHOW: «Lab» row 3 "Lab equipment"; «twenty-one» "21"; «thirty» "/27 (30)"; «ninety-two» segment Lab draws from 192
  ("Lab /27" inside, 105 units wide desktop); «twenty-three» to 224; cells ".192", ".193 – .222", ".223" (phone rows at
  y 528 / 554: line 1 "Lab · 21 → /27 (30)" on the twenty-one / thirty cues, retyped ".192 /27 · Lab" on the ninety-two
  cue; line 2 ".193–.222 · broadcast .223" on the twenty-three cue).

b4 SAY: "And the link back to the clinic: two hosts, which are the two routers themselves. A slash thirty has exactly two usable addresses, so it takes a block of four, dot two twenty-four to dot two twenty-seven."
- SHOW: «link» row 4 "Link to clinic"; «routers» "2" with two tiny router glyphs; «thirty→p30» "/30 (2)"; «four» segment
  Link draws at 224–228 (13 units wide on desktop, its label "Link /30" in lane 1 under the bar with a leader; phone: 8
  units tall at y 568–576, its row text ".224 /30 · Link · broadcast .227" (≈ 340 units) one line at (100, 580) with a 10-unit leader);
  «twenty-seven→e227» cells ".224", ".225 – .226", ".227".

b5 SAY: "All four fit, back to back. And look what's left: dot two twenty-eight to dot two fifty-five, twenty-eight addresses, all together at the end of the block. Room to grow."
- SHOW: «fit» the four segments pulse left to right; «left» the free segment 228–256 hatches in (desktop: 92 units, its
  label "free" inside; phone: y 576–632, row text "free · .228 – .255" at (100, 618)); «fifty-five» the free row in
  the table "free · .228 – .255" (desktop y 462); «addresses» a tag "28 addresses" (desktop under the free segment in
  lane 2 (848, 220) end-anchored; phone appended to its row: "free · .228–.255 · 28"); «together» the free segment
  glows; «grow» chime; the dock chip ticks "New building ✓ · VLSM".

b6 SAY: "That's VLSM: four subnets of four different sizes, from one slash twenty-four. Equal pieces couldn't do that. You'll build this plan on a router in Lab twenty-one: the three rooms for real, and the link only on paper. In each subnet, the router takes the first address."
- (v2, SME S5: Lab 21 builds the /25, /26 and /27; the /30 stays on paper. v3, teacher required 2: two sentences, so
  the colon no longer makes "the router takes the first address" sound like the reason.)
- SHOW: «VLSM» the four prefix cells /25 /26 /27 /30 glow in turn; «Equal» the attempt tags "halves ✕ · quarters ✕"
  flash in the dock lane's right part (desktop end-anchored (920, 48); phone: the top lane for 2.5 s) and fade;
  «build» the four segments' outlines glow; «Lab→lab21» the table fades (0.4 s) and the LabStrip draws (desktop y 300–364 with the bar above it; phone y 570–640 over a
  dimmed lower bar): "Lab 21 · Carve the Block"; «paper» the Link segment's outline turns dashed and its lane-1 label
  becomes "Link /30 · on paper" (desktop, with its leader; phone: a chip "/30: on paper" in the top lane for 2.5 s, the
  dock chip fading out and back); «router#2→rtr2» its sub types "new file · router .1 / .129 / .193" (v2, motion: the phone sub was ≈ 554
  units in a 492-unit strip; this one is ≈ 360).
- Phone: the LabStrip covers the Link and free rows (y 568–632), which dim to 25% first; the Staff, Exam and Lab rows
  stay readable above it.

b7 PIN exam SAY: "On the exam: with VLSM, allocate the largest subnet first, and give each need the smallest subnet that still fits it."

Motion: one main mover per beat (one segment drawing at a time with its table cells typing; the ladder chip; the free end; the LabStrip). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the vertical bar (2 units per address) with row text to its right; the /30 is 8 units tall with a one-line label and a leader; the LabStrip covers only the Link and free rows.

### 10 · boundaries — Why largest first (`vlsm-bound`, new; BlockLine, ParkingLot)
Set from frame 1: the finished plan from vlsm-build on the BlockLine (four segments + free), table off. Desktop: the
bar moves to y 150–196 so two bars fit (b5): the "largest first" bar there, a second bar slot at y 310–356; NO separate
scale numbers on either bar (v2, motion M25: the flags at y 132 sat on a scale at y 138): the boundary flags carry the
numbers on their pennants (".0", ".128", ".192", ".224", 19 units), the combs carry theirs; a rule lane at y 92
(centred, 22 / 800) and tick-comb lanes under each bar (y 216 and y 376); bar labels "largest first" start-anchored at
(60, 116) and "smallest first" at (60, 290).
Phone: the vertical bar as in vlsm-build (x 34–82); b3–b5 add a second vertical bar x 298–346 with its own row text at
x 364 (rows shortened to ".0 /30", ".32 /27", "hole .4–.31", ".64 /26", ".128 /25"; the first bar's row text shortens
to ".0 /25" … ".228 free" on b3's first cue); the rule lane in the top lane (one line, 19 units).

b0 SAY: "Why largest first? Because of one rule: a subnet must start on a multiple of its own block size. That starting point is called its boundary."
- SHOW: «rule» the rule line "a subnet starts on a multiple of its block size" types (desktop (480, 92); phone: the
  top lane in two parts, "starts on a multiple" then "of its block size"); «multiple» each segment's left edge pulses
  in turn; «boundary» boundary flags drop at .0, .128, .192 and .224 (small flag glyphs above the bar with the numbers on their
  pennants, desktop at y 132;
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
  «divides» a tag "64, 32 and 4 each divide 128" (desktop lane y 240 centred; phone the top lane; v2, SME S9: a chained
  "÷" read as arithmetic);
  «overlaps» ✓ "no overlaps"; «wasted» ✓ "no gaps".

b3 SAY: "Now try it the other way, smallest first. The slash thirty goes in first, at dot zero, taking dot zero to dot three. Where can the slash twenty-seven start? Not at dot four. Think about its boundary."
- SHOW: «other» the second bar draws empty (desktop y 310–356 with the label "smallest first" start-anchored (60, 290);
  the first bar's label "largest first" (60, 116)); «thirty→l30» the Link /30 segment draws at 0–4 on the second bar;
  «three» its label ".0 – .3" in lane 1 under it; «start» a ghost /27 segment (dashed, "?") hovers at .4; «four» a
  neutral ✕ at .4; «boundary→bnd3» the /27 comb (every 32) appears under the second bar. (The bar label "largest first"
  is at (60, 116) from the Set, v2.)

b4 SAY: "It has to jump to dot thirty-two, the next multiple of thirty-two. That leaves a hole from dot four to dot thirty-one: twenty-eight addresses stranded in the middle of the plan. If you jumped straight to dot thirty-two, you used the boundary rule instead of guessing: that's the method."
- SHOW: «jump» the ghost slides to 32 and becomes solid "Lab /27" (32–64); «hole» 4–32 hatches amber with the tag
  "hole"; «thirty-one» the tag reads "hole .4 – .31"; «stranded» "28 stranded" (desktop lane 2 under the hole;
  phone: the hole's row text on two lines at x 364, "hole .4–.31" y 150 / "28 stranded" y 174, beside the hole at y
  128–184; v2, phone); «middle→mid4» the hole pulses once; «boundary→praise» a praise chip "boundary first ✓" (desktop end-anchored (920, 48); phone the top
  lane for 2.5 s).

b5 SAY: "Then the slash twenty-six lands at sixty-four, and the slash twenty-five at one twenty-eight. Here, everything still fits. But the free space is now a hole in the middle, not one piece at the end. In a bigger plan, every jump leaves another hole, and the free space ends up in scraps."
- (v2, SME S10: 28 addresses aren't a "block" in this chapter's sense, so "one piece".)
- SHOW: «twenty-six→l26» Exam /26 draws 64–128 on the second bar; «twenty-five→l25» Staff /25 draws 128–256; «fits» ✓ beside
  the second bar; «middle» the amber hole pulses; «end» the first bar's free end (.228–.255) pulses at the same time,
  the two tagged "28 free" each; «jump→jump5» a small amber ghost hole blinks beside the tag; «scraps» the hole's tag adds "+ a hole per jump" (amber).

b6 SAY: "Here's a picture to hang it on: dividing a parking lot among the tenants of a new building. The biggest tenant gets the biggest section, smaller tenants get smaller sections, and the spare spaces stay together at the far end."
- SHOW: «picture» the second bar and its labels fade; «parking» the first bar cross-fades into a ParkingLot of the same
  size (desktop x 60–900, y 150–230; phone (v2, motion M26: a 48-unit lot reads as texture): the vertical bar and its
  row text cross-fade into a HORIZONTAL lot x 24–516, y 210–330, sections to scale at 1.92 units per address: Staff
  246, Exam 123, Lab 62, Link 8 with a leader to its name, spare 53); «tenants» four section kerbs appear at the segment
  edges; «biggest» the Staff section fills with cars and the name "Staff"; «smaller» the
  Exam, Lab and Link sections fill in turn; «spare» the free end's empty spaces glow ("spare").

b7 SAY: "And where the picture breaks: a real lot can have sections of any size, starting anywhere. Subnets come only in powers of two, they must start on their boundary, and up to a slash thirty, each one loses two addresses, one for the network and one for the broadcast."
- SHOW: «breaks» an amber tag "≠ subnets" (desktop (480, 270); phone the top lane); «anywhere» the lot's Lab section
  slides to an odd spot and back (a lot allows it); «powers» the lot cross-fades back into the bar (phone: back into the
  vertical bar with its row text); a lane tag "sizes:
  4, 8, 16 … 128"; «boundary→bnd7» the four boundary flags pulse; «loses» a lane tag "− 2 each"; «broadcast» each segment's first and last address get a
  short tick with a neutral dot (desktop tags "net" / "broadcast" on the Staff segment only; phone the Staff row's line 2
  glows).

b8 SAY: "That boundary rule also places anything you add later. In Lab twenty-one, Dana asks for an imaging room with twelve devices. Twelve, plus the router, is thirteen, so a slash twenty-eight, a block of sixteen."
- (v1.1, reconciliation decision 7: Lab 21's last step is taught here, so the lab and Part 3's pattern 10 only recall it.
  v2, teacher S10: the 81-word beat is split into b8 (the size) and b9 (the place).)
- SHOW: «later→later8» b7's lane tags, the "≠ subnets" tag and b0's rule line fade, and the bar's free end (.228–.255)
  glows; on desktop the bar eases to `window: [192, 256]` (0.6 s, a "… .192" stub at its left; v3, motion N7: at 3.3 units
  per address the right end couldn't hold the imaging room's labels): at 13.1 units per address Lab 192–224 spans x
  60–480, Link 224–228 x 480–532 (its label "Link /30" moves to lane 2, y 250, with its leader), free 228–256 x 532–900
  (the same zoom Part 3 p10 uses); «Lab→lab8» a chip "Lab 21 · step 6" (desktop end-anchored (920, 48); phone the top
  lane for 2.5 s); «imaging» a need chip "imaging room" (desktop in the rule lane, centred (480, 92); phone the top
  lane); «twelve→tw8» it adds "· 12 devices"; «thirteen» "+ 1 router = 13"; «twenty-eight→p28» "→ /28 (14)";
  «sixteen→blk8» "· block 16", and a /28 comb (every 16) draws under the bar (desktop lane y 216, numbered at x 480 /
  690 / 900: "224", "240", "256"; phone short ticks on the bar's right edge at y 568 / 600 / 632 with NO numbers (v3,
  phone N11: numbers at x 96–130 would sit on the row text from x 100; the rows carry .224 / .240)).

b9 SAY: "The free space starts at dot two twenty-eight. Can a slash twenty-eight start there? Two twenty-eight isn't a multiple of sixteen, so no. The block of sixteen it falls in starts at two twenty-four, and that's the link. The next multiple of sixteen is two forty. So the imaging room runs from dot two forty to dot two fifty-five."
(round 1, new beat) b10 SAY: "That leaves twelve addresses, dot two twenty-eight to two thirty-nine, still free: room for a few small links later. Adding things later is exactly when the boundary rule matters."
- (v3, teacher optional: Part 3 p10 b3's wording, clearer by ear than "the block at two twenty-four holds the link".)
- SHOW (desktop: each candidate tag types in the rule lane (480, 92) and replaces the one before; phone: the top lane):
  «starts→st9» the free end's left edge ".228" pulses; «multiple→mult9» a dashed /28 BlockLine `candidate` appears at
  .228 with a neutral ✕ and the amber tag "228: not a multiple of 16"; «holds→hold9» the rule-lane tag becomes "which /28 holds 228?"
  and the candidate's outline pulses; «twenty-four→c224» the candidate slides back to .224; «link→link9» its overlap with Link /30 hatches amber, neutral ✕, tag "overlaps the link"; «forty→nx240» the
  comb's "240" glows and reads "240 = 15 × 16"; «forty#2→at240» the candidate slides to .240 and turns solid, "imaging
  /28" ✓ (`--success`); «fifty-five→e255» its range ".240–.255" types INSIDE its segment (desktop, 210 units wide; phone
  its row text) and the space left, .228–.239, keeps its free hatch with "12 free" inside it (desktop, 158 units).
- Phone: the vertical plan bar as in b5–b7 (x 34–82, 2 units per address: .224 at y 568, .228 at 576, .240 at 600, .256
  at 632); the bottom rows with 10-unit leaders at y 580 (".224 /30 · Link"), 606 ("free .228–.239 · 12") and 632
  (".240 /28 · imaging ✓") (v3, motion N7 and phone N11 give the same three rows); the chips take the top lane one at a time (≤ 26 characters: "12 + 1 router = 13 → /28").

Motion: one main mover per beat (the rule, one tick comb at a time, the hop arrows, the second bar's segments and its hole, the lot cross-fade, the imaging room's size, then its candidate sliding to its boundary). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: two vertical bars side by side (x 34–82 and 298–346) with shortened row text; ticks on the bar's right edge; the rule and praise chips in the top lane, one at a time; the lot drawn HORIZONTAL (x 24–516, y 210–330) for b6–b7, then back to the vertical bar; b8–b9 on the one plan bar with the free row split in two.

### 11 · classes — The five classes (`class-bits`, new; BitCells, BlockLine as ClassRuler)
Set from frame 1: a first-octet ClassRuler: a BlockLine range 0–256 for the FIRST octet (desktop x 60–900, y 250–296,
scale 0 / 128 / 192 / 224 / 240 / 256 at y 238, its label "first octet" start-anchored (60, 222); phone horizontal x
30–510, y 290–330, scale 0 / 128 / 192 / 256 at y 278, label (30, 262)), empty, at 35%; a BitCells row above it
(desktop `big8` x0 240, cells 60, gap 8 → x 240–776, y 120–180, places y 106; phone the spec default `big8` x0 41,
cells 52, gap 6 → x 41–499, y 140–192, places y 126; v2, motion M20), empty dashed.
Class segments: A 0–128 (desktop 420 wide), B 128–192 (210), C 192–224 (105), D 224–240 (52), E 240–256 (52).
**Desktop (v2, motion M23):** the leading-bit tags sit INSIDE A, B and C ("A · 0…", "B · 10…", "C · 110…", the last ≈ 90
units in a 105-unit segment); D and E carry only their letter inside, and their bits sit ABOVE the scale with leaders,
"1110" centred over D at y 214 and "1111" centred over E at y 194 (mono 19, ≈ 46 wide each). Ranges and masks for A, B
and C sit in fixed lanes under the bar, centred on their segments: y 330 (ranges) and y 358 (masks). D's and E's info
is two lines end-anchored at x 920 with leaders to their segments: "D: 224 – 239" (y 386) and "E: 240 – 255" (y 410),
which later gain "· multicast" / "· experimental" (≈ 255 units each). Free lanes: y 434 (b4's "no default mask"
tag, end-anchored 920), y 440 centred (b4's "A huge" tag, x ≈ 353–607), y 466 end-anchored 920 (b4's OSPF chip), y 470
/ 496 centred (b5's ★ lines; b4's tag and chip fade on b5's first cue).
**Phone (v2, phone M6):** the segments carry only their letter ("A" … "E", 19 / 800; even E's 30 units hold it); the
leading bits live in a 5-row table under the ruler instead, typing on the same cues: rows y 384 / 429 / 474 / 519 / 564
(45 apart), four columns: "A · 0" (x 34, the bits mono 19), range (x 150, "1 – 126"), mask (x 280, "/8"), size or role
end-anchored at x 506 ("16.7 M", "65,534", "254", "multicast", "experimental"). Chips that don't fit the table (A's
"loopback → later today", D's "224.0.0.0/4" and "224.0.0.5 OSPF") take the top lane for 2.5 s each. b4's tag at (270,
600); b5's ★ lines at (270, 600) / (270, 626) after b4's tag fades.

b0 SAY: "Before CIDR, the modern system we'll meet next, you need the old one it replaced: address classes. Before nineteen ninety-three, the first few bits of an address set the size of its network. The exam still asks about them."
- (v2, beginner S8: CIDR gets a one-phrase meaning before cidr b2 expands it.)
- SHOW: «CIDR» a dashed title slot; «next→nx0» a small tag "→ CIDR: the modern system, next"; «classes» the title "Address classes" (desktop
  (480, 74) 26 / 900; phone (270, 84)); «ninety-three» a small "before 1993" tag beside the title; «bits» the BitCells
  row's first cell glows (the first bits of the address); «network» the ClassRuler brightens to full; «exam» an exam
  glyph pops beside the title.

b1 SAY: "Look at the first octet's leading bits. Starts with zero: class A. Starts one, zero: class B. One, one, zero: class C. One, one, one, zero: class D. And one, one, one, one, four ones: class E."
- (v2, teacher S1 and the decided exception to reconciliation decision 11: these short patterns ARE what gets
  memorised, so they're spoken as labels, with commas so "one, zero" is never heard as "ten"; the all-ones case is said
  both ways once.)
- SHOW (each class: the BitCells row types its leading bits with the rest "x", the segment draws on the ruler; desktop
  its bit tag inside A / B / C or above D / E, phone the table row's first column types "A · 0" …): «leading» the
  BitCells row's first four cells glow (the leading bits); «A→ca» "0xxxxxxx", segment A 0–128 "A · 0…"; «B→cb»
  "10xxxxxx", segment B "B · 10…"; «C→cc» "110xxxxx", C "C · 110…"; «D→cd» "1110xxxx", D (desktop "1110" above it);
  «E→ce» "1111xxxx", E (desktop "1111" above it).

b2 SAY: "Turn those bits into numbers, and you get the ranges. Class A runs up to one twenty-seven, because zero, then seven ones, is one twenty-seven. Class B is one twenty-eight to one ninety-one. C is one ninety-two to two twenty-three. D is two twenty-four to two thirty-nine. And E is two forty and up."
- (v2, beginner S10: the compare check's matching item (CHECKS.compare, "224.0.0.0/4" → class D) needs it; the video
  now says it, built from the four fixed bits.)
- SHOW: «numbers» the BitCells row's places row brightens; «A→ra» A's range "0 – 127" types (desktop lane y 330 under A;
  phone table row 1); «ones» the BitCells row types "01111111" with the value tag "= 127" (0.8 s); «B→rb» "128 – 191";
  «C→rc» "192 – 223"; «D→rd» "D: 224 – 239" (desktop y 386, end-anchored 920; phone row 4); «fixed» D's "1110" glows
  and a tag "4 fixed bits" appears left of it (desktop end-anchored (792, 214); phone the top lane); «block→blk2» D's
  segment outline glows as one block; «slash→d4» the tag
  fades and the D line ends "· 224.0.0.0/4" (desktop; phone a top-lane chip "D = 224.0.0.0/4"); «E→re» "E: 240 – 255" (desktop y 410; phone row 5).

b3 SAY: "Two of class A's numbers are taken. Zero is reserved: it stands for this network, and never goes on a device. And one twenty-seven is loopback, which you'll meet later today. So class A is listed as one to one twenty-six. And notice the boundaries: one twenty-eight, one ninety-two, two twenty-four, two forty. They're the mask values from last class."
- SHOW: «taken» the 0 and 127 ends of segment A get small neutral markers; «Zero» the 0 marker "this network";
  «loopback» the 127 marker "loopback" (desktop lane 2 under A's right end; phone: a top-lane chip "127 = loopback");
  «later» the marker adds "→ later today" (phone: the chip reads "127 = loopback → later today");
  «twenty-six» A's range retypes "1 – 126" (the 0 and 127 markers stay); «boundaries» flags at 128, 192, 224, 240 pulse;
  «mask» a chip "128 · 192 · 224 · 240 = mask octets" (desktop lane y 220 centred; phone the top lane).

b4 SAY: "The first three classes each came with a default mask, and that's the part to remember: A is slash eight, B is slash sixteen, and C is slash twenty-four. The host counts are just for scale: A was huge, about sixteen point seven million. B, about sixty-five thousand. And C small, two fifty-four. D is multicast, the group addresses from chapter one point four, and E is experimental. Neither has a default mask."
- (v2, teacher S9: the permission comes BEFORE the numbers, the 1.4 lesson; the counts are drawn at 60% from the start,
  set aside.)
- SHOW: «first» segments A, B and C glow together; «default» the mask lane draws (desktop y 358; phone the table's mask
  column); «need→dont» a small tag "exact counts: not needed" (desktop end-anchored (920, 48); phone the top lane for 2.5 s),
  and every host count below types at 60% (set aside); «huge» a tag types "A huge" (desktop (480, 440)
  centred; phone (270, 600)); «small» it ends "· B big · C small"; «eight» A "/8 · 16.7 M" (the count at 60%);
  «sixteen#2→mb» B "/16 · 65,534"; «twenty-four» C "/24 · 254"; «multicast» the D line gains "· multicast" and a small
  chip "224.0.0.5 · OSPF" (desktop y 466, end-anchored 920; phone a top-lane chip, then row 4's role reads "multicast");
  «experimental» the E line gains "· experimental" (phone row 5); «Neither» a tag "D, E: no default mask" with leaders
  to both lines (desktop y 434, end-anchored 920; phone rows 4 and 5's mask cells read "—").

b5 SAY: "To memorize it: each class adds a one before the zero. Zero. One, zero. One, one, zero. One, one, one, zero. Then all ones. And the boundaries are mask values you already know. Now, the labels job on Dana's board: name the class of the clinic's addresses."
- (v2, teacher S1: the aid becomes a chant of the labels, with commas.)
- SHOW: «memorize» b4's tag and OSPF chip fade and a ★ tag "★ 0 · 10 · 110 · 1110 · 1111" types (desktop (480, 470) 20 /
  800; phone (270, 600)) (★ = "to memorize", its words say so; the only ★ in this video); «adds» the added 1s in the ★
  tag glow (the second pattern's first bit, the third's first two, the fourth's first three); «zero→z5» the zero that
  ends "0", "10", "110" and "1110" glows in each; the chant lights the patterns one at a time: «zero#2→k0» "0", «zero#3→k10»
  "10", «zero#4→k110» "110", «zero#5→k1110» "1110", «ones→k1111» "1111"; «boundaries→bnd5» a second line "128 · 192 ·
  224 · 240" (desktop (480, 496); phone (270, 626)); «fourth» card 4's dock chip "Labels · class ? · private ?" slides
  into the dock lane.

b6 SAY: "BookingWeb, ten dot twenty dot one dot ten: first octet ten, class A. The new building, one seventy-two dot sixteen: class B. FrontDesk, one ninety-two dot one sixty-eight: class C. And two twenty-four dot zero dot zero dot five, the group address OSPF routers use to talk to each other, from chapter one point four: class D."
- SHOW (address chips drop onto the ruler at their first octet, each with a leader to its spot and a ✓ on its class;
  desktop (v2, motion M23: the chips stay on screen, so they alternate two lanes above the ruler, 20 / 800):
  «BookingWeb» the BitCells row and the ★ lines fade, and the chip "10.20.1.10" drops at 10 (lane y 196, start-anchored
  x 60); «A→ba» A pulses; «building» "172.16.40.130" at 172 (lane y 152, centred x 624); «B→bb» B pulses; «FrontDesk»
  "192.168.10.11" at 192 (lane y 196, centred x 730 with its leader to 690, clear of chip 2's leader at x 624 (v3,
  motion S11)); «C→bc» C pulses; «OSPF» "224.0.0.5" at 224 (lane y 152, centred
  x 795); «D→bd» D pulses. Phone: chips in the top lane one at a time, with a marker on the ruler that stays.

b7 SAY: "One trap. A class only tells you the default mask, never the real one. Take last class's address, the one ending in dot seventy-seven, slash twenty-seven. It's a class C address on a slash twenty-seven subnet. The class comes from the first octet; the prefix says how the network is really divided."
- SHOW: «trap» an amber "trap" tag (desktop (920, 48) end-anchored; phone the top lane); «default→def7» a chip "class →
  default mask only" (desktop (480, 470); phone (270, 610), replacing the ★ lines); «real» it adds "≠ real mask";
  «Last» the address chips fade and an empty AddrTiles outline draws in their place (desktop centred (480, 150); phone
  (270, 170)); «seventy-seven» the tiles type "192 . 168 . 10 . 77 /27" (the full address, from Part 1); «C→cl» the
  first tile glows and a tag "class C → default /24" under it; «subnet» the "/27" pill glows with the tag "real: /27";
  «first→first7» the first tile pulses; «divided» the /27 pill pulses.

b8 PIN exam SAY: "On the exam: class A is one to one twenty-six. B, one twenty-eight to one ninety-one. C, one ninety-two to two twenty-three. D is multicast, and E is experimental."

Motion: one main mover per beat (the BitCells row's leading bits with one ruler segment at a time, ranges and masks typing in their lanes, the chant lighting the ★ patterns, chips dropping onto the ruler, the AddrTiles). Longest run with nothing new: see "Motion plan check" (≤ 11 spoken words), under the 6 s gate.
Phone: a horizontal first-octet ruler with letters only, and a 5-row class table under it (bits · range · mask · size or role); extra chips one at a time in the top lane.

### 12 · cidr — Why CIDR replaced classes (`cidr-why`, new; AddrGrid as the waste grid (per shared request R2), LogLines)
Set from frame 1: three class pills in a row (desktop at (200, 120), (480, 120), (760, 120), each "A · /8", "B · /16",
"C · /24", 22 / 800, 220 × 46; phone stacked at (270, 96 / 150 / 204), 240 × 42) at 35%.

b0 SAY: "We're about halfway through today's class. Here's the problem with classes. Networks came in only three sizes: about sixteen point seven million addresses, sixty-five thousand, or two fifty-four. A company that needed two thousand addresses was too big for a class C, so it got a whole class B, and more than sixty-three thousand addresses went unused."
- SHOW: «halfway» a small "½ class" pill in the dock lane's right part (desktop end-anchored (920, 48); phone the top
  lane, 2.5 s); «problem» the three pills pulse; «sizes» the three pills brighten; their sizes type as spoken: «million» "16.7 M", «thousand» "65,534",
  «fifty-four» "254"; «company» a company card
  "needs 2,000" (desktop (200, 260); phone (150, 270)); «big» the C pill slides beside it: "254 < 2,000" with a neutral
  ✕ (phone: the comparison at (390, 270), right of the card; v2, phone); «B→gotb» the B pill glows and the waste grid
  draws (AddrGrid, per shared request R2: 100 cells = 65,534; caption "1 cell ≈ 655 addresses", 19); «unused» 3 cells
  fill with the company fill ("2,000 = 3%") and the other 97 hatch amber, caption "63,534 unused".
- Phone: the grid x 160–390, y 330–560 (22-unit cells), the company card and the comparison above it, captions under it
  (y 590 / 616).

b1 SAY: "And every one of those networks needed its own line in the tables of the big routers at the heart of the internet. By the early nineteen nineties, addresses were running out, and routing tables were filling up."
- SHOW: «line» the grid fades to 0 (v2, motion S24: no map buried under an overlay; b2 redraws it) and a LogLines card
  "Internet router · routes" draws in its place (desktop x 560–920, y 300–500; phone x 24–516, y 330–600) adds route lines quickly, one per 0.2 s; «nineties» a date chip "early 1990s"; «out» a counter
  "free addresses ↓"; «filling» the card's lines scroll faster and its count badge climbs.

b2 SAY: "CIDR, classless inter-domain routing, fixed both in nineteen ninety-three by throwing the fixed sizes away: any prefix length, with no classes. That's where the slash notation you've used all chapter comes from. The company needing two thousand addresses gets a slash twenty-one: eleven host bits, two to the eleventh minus two, two thousand forty-six usable."
- SHOW: «CIDR» the card fades; a title "CIDR" (desktop (480, 74); phone (270, 74), where the A and B pills fade on this
  cue (v3, phone N13: they sat under the title and sub)); «classless» its sub "Classless Inter-Domain Routing" (desktop
  start-anchored after the title at (530, 82), above the pills' top at y 97; phone (270, 108)); «ninety-three» "1993"
  (desktop end-anchored left of the title (430, 82); phone (270, 134)); «any» the fixed pills fall apart and a slider "/8
  · · · /30" draws in their place (phone at y 170) with a thumb that slides along it; «slash» a "/24" pill on the slider pulses; «company→co2» the company card glows and the thumb
  starts sliding; «twenty-one» the thumb stops at /21: the company card reads "/21 → 2,046 usable ✓" and the grid redraws with 98 of 100 cells filled
  (2,000 / 2,046) and the last 2 as dashed spare slots (no hatch), caption "/21: 46 spare".

b3 SAY: "So CIDR gives you two things. Right-sized networks, like that slash twenty-one. And summarization, also called supernetting: one route that stands in for several networks. That's Dana's second job."
- SHOW: «two» the grid and its captions fade on BOTH layouts (v3, motion S12: on desktop the slots lay over the redrawn
  grid) and two numbered slots draw (desktop the right lane, x 560–900, y 180 / 260; phone y 380 / 440); «Right-sized» slot 1 "right-sized networks ✓";
  «summarization» slot 2 "summarization"; «supernetting» its sub "(supernetting)"; «second» card 2's dock chip "North
  grows · 4 nets → 1 route?" slides into the dock lane.

Motion: one main mover per beat (sizes typing, the waste grid filling and hatching, route lines scrolling, the slider's thumb). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: pills stacked, the grid 10 × 22-unit cells at x 160–390, captions under it, the route card in the grid's place (the grid faded), the two slots at y 380 / 440.

### 13 · summarize — One route for four (`sum-four`, new; SiteBox, AndLadder bits, LogLines, LabStrip)
Set from frame 1: the 1.6 three-clinic triangle in the left half (np-1-6 SiteBox, s 0.8; desktop HQ (240, 110),
North (110, 250), South (370, 250); phone a row at y 110: North (90, 110), HQ (270, 110), South (450, 110), links
between them) with North's LAN chip "10.1.0.0 · LAN" (desktop the first slot of a 2 × 2 chip block x 30–240 / 250–460,
y 312 / 352, mono 19, each chip ≤ 17 characters ≈ 194 units; phone the 2 × 2 block x 24–264 / 276–516, y 158 / 184);
HQ's routing table as a LogLines card (desktop x 30–460, y 396–500, mono 20: "HQ# show ip route" / "S 10.1.0.0/24 via
172.16.1.2", 28 characters ≈ 336 units, room for two more lines at y 470 / 494 that b8 uses; phone x 24–516, y
556–632, two lines at y 584 / 612, mono 19); the right half (desktop x 470–920) empty for the AndLadder. Dock chip card
2 in the dock lane.
**AndLadder geometry (v2, motion M21 / phone M8):** desktop labels end-anchored at x 588 (mono 22), cells 34 from x 600
(x 600–872), rows y 150 / 200 / 250 / 300 (pitch 50), column headers y 116, the bracket lane over them at y 96, the tag
line slot at (736, 350) and the result chip at (736, 392) / (736, 418), BOTH fading on b4's first cue on desktop too, so
b7's label and b8's ghost rows have y 350–500 to themselves. Phone: labels start-anchored at x 24 (mono 19, ≤ 80
units), cells 40 × 40, gap 4, from x 150 (→ x 150–498), the bracket lane y 212, column headers y 236, rows y 250 / 300
/ 350 / 400 (cell tops; pitch 50), the "16 + 6 = 22" tag at (270, 470) and the result chip at (270, 500) / (270, 526),
fading on b4's first cue; b8's ghost rows y 456 / 484 / 512 / 540 (labels only); the route card y 556–632.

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

b2 SAY: "Instead, find one block that holds exactly these four. Write each third octet in binary. Zero is all zeros. One has only the one bit on. Two has only the two bit on. Three has both. Everything before those last two bits is the same."
- SHOW: «block» the ping clears; the AndLadder's four row labels draw ("10.1.0.", "10.1.1.", "10.1.2.", "10.1.3.";
  geometry in the Set); «binary» the column headers
  128 … 1 (desktop y 116; phone y 236); «Zero» row 1 types "00000000"; «One#2→r1» row 2 "00000001"; «Two→r2» row 3
  "00000010"; «Three→r3» row 4 "00000011"; «Everything» columns 1–6 glow (all four rows); «same» a dashed outline
  wraps those six columns.

b3 SAY: "So count the shared bits. The first two octets, ten dot one, are sixteen bits that all four share. In the third octet, only the last two bits change, so the first six are shared too. Sixteen plus six is twenty-two, so the summary route is ten dot one dot zero dot zero, slash twenty-two. If that took you two looks, that's normal: page seven writes it out row by row."
- (v2, teacher S11: where the six comes from is said.)
- SHOW: «shared» the outlined six columns pulse once; «sixteen» the row labels' "10.1." glows and a tag "16 bits"
  starts the tag line; «third→th3» the third octet's column headers glow; «change» the two right-hand columns get amber outlines and the bracket "differ: 2" over 7–8;
  «six» the six left columns ring, the bracket "same: 6" over 1–6 and a dashed divider after column 6 draw, and the tag
  line adds "+ 6"; «twenty-two» it ends "= 22" (desktop the tag line at (736, 350): "16 bits + 6 = 22"; phone (270,
  470)); «summary» a result chip "10.1.0.0/22" with its mask "255.255.252.0" (desktop (736, 392) and (736, 418); phone
  (270, 500) and (270, 526)); the tag line and the result chip fade on b4's first cue on BOTH layouts (b4's bracket
  label, b7's label and b8's ghost rows use that band).

b4 SAY: "It covers every address from ten dot one dot zero dot zero through ten dot one dot three dot two fifty-five. That's exactly North's four networks. On HQ, one route covers them all. That's job two, and it's exactly what you'll type in Lab twenty-two."
- (v2, SME S4 consistency: HQ had ONE route to North, so the summary "covers" the four networks rather than "replaces"
  four routes.)
- SHOW: «covers» a bracket spans the four LAN chips and its label types "10.1.0.0 –"; «up» it ends
  "10.1.3.255"; «exactly» ✓; «HQ» the table's S
  line retypes "S 10.1.0.0/22 via 172.16.1.2" (the "/24" → "/22" change glows amber for 1 s, then normal); a ping
  HQ → pharmacy succeeds ✓; «job» chime; the dock chip ticks "North ✓ · /22"; «Lab» the LabStrip "Lab 22 · One Route
  for Four" (desktop over the AndLadder's lower area, x 470–920, y 440–504; phone y 562–632, over the route card, which
  fades) with its sub "opens three-clinic file · /22 on HQ" (v2, motion: the longer sub overran the 450-unit strip).

b5 SAY: "Once you trust the binary, there's a shortcut. Four networks need two bits to count them, so slash twenty-four minus two: slash twenty-two. Eight networks would make a slash twenty-one. But it only works if the count is a power of two, and the first network's third octet is a multiple of it. Here that's zero, and zero is a multiple of four."
- SHOW: «shortcut» the LabStrip fades; a ★-free shortcut card (desktop x 470–920, y 440–510, two lines 20 / 700; phone
  y 556–632, over the route card, which fades) "N networks → /24 − bits to count N"; «two→b5two» line 2 "4 → 2 bits"; «twenty-two→s22» it ends "→ /22"; «Eight» "8 → 3 bits →
  /21"; «works» a condition-line outline; «multiple» it types "first third octet: a multiple of N"; «Here» the "0" row label glows; «four#2→zero4» "0 ÷ 4 ✓" beside it.

b6 SAY: "Here's one for you. Someone types the summary as slash twenty-three instead. Does that still reach all four of North's networks? Count what a slash twenty-three covers before I tell you."
- SHOW: «one→turn» b5's shortcut card fades (0.3 s; v3, motion N5: nothing cleared it) and a "your turn" pill pops
  (desktop (920, 48) end-anchored; phone the top lane), and on phones HQ's route card returns in the shortcut card's
  place (y 556–632); «twenty-three» the HQ table line
  retypes "S 10.1.0.0/23 via 172.16.1.2" in amber (being tested); «four» the four LAN chips pulse; «Count» the AndLadder
  divider slides from after column 6 to after column 7, the brackets empty to "?".

b7 SAY: "It doesn't. A slash twenty-three shares seven bits in the third octet, so it's a block of only two networks: dot zero and dot one. The pharmacy and the boarding area fall outside it, and HQ can't reach them. If you counted the block's size instead of trusting the number, you found the bug the way the lab does."
- SHOW: «doesn't» a neutral ✕ on the "/23" line; «seven» bracket "same: 7"; «two→two7» a bracket (no text) spans rows 1–2
  only on the ladder's right side, and its label "/23 = 10.1.0.0 – 10.1.1.255" types in the tag-line slot (desktop
  (736, 350), free since b4; phone (270, 470)) (v2, motion M21: a label beside the cells ran to x ≈ 1107); «pharmacy→miss» rows 3–4 and their LAN chips get red ✕ (a fault: unreachable); «reach» an HQ
  ping to 10.1.2.1 fails (red); «size» a praise chip "count the block ✓" (where the "your turn" pill was); «bug» a ✓ lands on the struck "/23"
  line ("bug found").

b8 SAY: "The opposite mistake is a summary that's too short. A slash twenty-one would cover dot zero to dot seven: four networks that don't exist at North. Too long misses networks. Too short claims networks that aren't there."
- SHOW: «opposite» the ✕ clear, and b7's right-side bracket and its "/23 = 10.1.0.0 – 10.1.1.255" label fade (v3,
  motion N5: b8's ghost rows land in that band); «twenty-one» the divider slides to after column 5; «seven→seven8» four ghost rows draw under the
  stack (dashed, amber: "10.1.4." … "10.1.7.", phone rows at y 456 / 484 / 512 / 540 compressed to 28 pitch with no
  cells, labels only) and «exist» the bracket "not at North"; «long» a rule line "/23 too long → misses 2"; «short#2→short2»
  "/21 too short → claims 4" (v2, motion M21: desktop as two extra lines in HQ's route card at y 470 / 494, next to the
  route being discussed; phone a top-lane chip each, 2.5 s, the dock chip fading out and back); «there» the divider returns to after column 6 and the HQ line back to "/22" ✓.

Motion: one main mover per beat (the LAN chips, the failed ping, the AndLadder rows typing, brackets and the divider, HQ's route line retyping). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the sites in a row at the top, the LAN chips 2 × 2 (y 158 / 184), the AndLadder (labels at x 24, cells 40 from x 150, rows y 250–440), the route card at y 556–632; the tag line and result chip fade on b4's first cue; the two rule lines as top-lane chips.

### 14 · not-clean — When networks don't line up (`sum-messy`, new; AndLadder bits, BlockLine)
Set from frame 1: the AndLadder (from summarize, without the ghost rows) at full; the sites and table off. Phone (v2,
phone M8): the ladder as in summarize (rows y 250–440), the 0–8 bar at y 476–512 with its scale labels at y 540, the
route card at y 560–632 (two lines at y 588 / 614).

b0 SAY: "A second example, and a lesson about planning. Suppose North's four networks had been numbered one to four instead: ten dot one dot one up to ten dot one dot four."
- SHOW: «second» the stack's rows dim; «planning» a small "planning" tag (desktop (920, 48) end-anchored; phone the top
  lane); «numbered» the row labels retype "10.1.1." … "10.1.4."; «up» a bracket spans the labels; «four#3→rows» the bits
  retype "00000001", "00000010", "00000011", "00000100" (0.4 s apart).

b1 SAY: "Four networks need a block of four, and a block of four must start on a multiple of four: zero, four, eight. These start at one, and they cross from the zero-to-three block into the four-to-seven block."
- SHOW: «block» a small BlockLine for the third octet's values 0–8 under the stack (desktop x 520–900, y 400–440, scale
  0 … 8 every 1; phone x 30–510, y 476–512) with two dashed block outlines [0–3] and [4–7]; «multiple» flags at 0, 4,
  8; «one» the cells for 1, 2, 3, 4 fill; «cross» a bracket over 1–4 straddles the boundary at 4, drawn amber; «four-to-seven» the [4–7] outline glows.

b2 SAY: "The smallest clean block that covers one to four is zero to seven: eight networks. Eight networks need three bits, so slash twenty-four minus three: slash twenty-one. And it also claims ten dot one dot zero, five, six and seven: networks that wouldn't be North's."
- (v2, SME M1 / beginner MUST 3: v1 said "shortest", the opposite of what summarize b8 just taught; /21 is the LONGEST
  prefix, the smallest block, that covers 10.1.1–10.1.4. Chapter alignment A11 fixes page 7's same word.)
- (v3, SME O2: since summarize b0, North HAS 10.1.0.0, so in this what-if numbering those networks "wouldn't be North's".)
- SHOW: «longest» the amber bracket's outline pulses; «smallest» a tag "smallest block that covers 1–4?" over it
  (desktop centred (710, 352), clear of the flag at 4 (v3, motion N17); phone the top lane); «twenty-one» the bracket
  grows to 0–8 and the tag reads "/21 = 0–7"; «claims» the cells 0, 5, 6, 7 get dashed amber fills; «wouldn't→wouldnt»
  their tag "not North's".

b3 SAY: "So you'd need three routes instead: dot one slash twenty-four, dot two slash twenty-three for two and three, and dot four slash twenty-four. Two is a multiple of two, so dot two and dot three make one clean block of two."
- (v2: b2 split in two; the last sentence is teacher S12, why a /23 may start at .2.)
- SHOW: «three» a route card (desktop x 60–460, y 360–480 mono 20; phone y 560–632, two lines) with three empty lines;
  «one→r1» "10.1.1.0/24" (cell 1 rings); «twenty-three» "10.1.2.0/23" (cells 2–3 ring together); «four→r4»
  "10.1.4.0/24" (cell 4 rings); «multiple→mult3» a small bracket over cells 2–3 with the tag "2 ÷ 2 ✓" (desktop over
  the bar; phone the top lane); «clean→clean3» the bracket fills "one block of 2".
- Phone: the three routes on two lines: "10.1.1.0/24 · 10.1.2.0/23" and "10.1.4.0/24" (mono 19).

b4 SAY: "The lesson: number your networks on boundaries from the start, and they summarize cleanly. That's why companies give each site its own tidy block. The internet's routing table holds about a million routes today, and without summarization it would be many times bigger."
- SHOW: «lesson» the AndLadder and the 0–8 bar fade (0.4 s; v2, motion: the SiteBoxes below land where the ladder was)
  and a lesson tag outline draws (desktop (480, 92); phone the top lane); «boundaries» it types "number on
  boundaries"; «cleanly» it ends "→ one clean route";
  «site» the three SiteBoxes return small in the right lane (desktop x 700–900; phone hidden) each with a block tag
  "one block"; «million» a counter "≈ 1,000,000 routes" (desktop (480, 500); phone (270, 600), after the route card
  dims to 0 on the site cue); «bigger» it gains a ghost "× many" in amber.

b5 PIN exam SAY: "On the exam: summarizing makes the prefix shorter, to combine networks into one route. Subnetting makes it longer, to split one network into many."

Motion: one main mover per beat (the rows retyping, the mini bar with its blocks and bracket, the bracket growing to the /21, the three route lines, the lesson). Longest run with nothing new: see "Motion plan check" (≤ 11 spoken words), under the 6 s gate.
Phone: the AndLadder as in summarize, the 0–8 bar at y 476–512 (labels y 540), the three routes on two lines at y 588 / 614, the counter at (270, 600) after the route card dims.

### 15 · private — Public and private (`rfc1918`, new; RowTable, BlockLine)
Set from frame 1: a horizon picture: the internet as a cloud across the top (desktop (480, 120) s 0.9, label "internet"
start-anchored (560, 126); phone (270, 120) s 0.6, label below it (270, 172)), a dashed edge line under it (desktop y
214; phone y 214) with R1 on it (desktop (480, 214); phone (270, 214)), and the clinic outline under the line (desktop
x 300–660, y 240–330 with FrontDesk and Records small inside; phone x 140–400, y 240–320). Dock chip card 4 ("Labels ·
class ✓ · private ?").

b0 SAY: "Back to the labels job, and the other half of each label: public or private? Public addresses are unique across the whole internet, and there aren't enough of them: the whole IPv4 space is only about four point three billion addresses, for far more devices than that."
- SHOW: «fourth» the dock chip glows; «public» the cloud's label becomes "public addresses"; «unique» one address chip
  "unique" appears on the cloud with a ✓; «internet» the cloud pulses; «billion» a counter "≈ 4.3 billion IPv4" (desktop (760, 72); phone (270, 350),
  under the clinic outline; v2, phone M15: the top lane belongs to the dock chip); «devices» device glyphs pile up
  beside the counter until they spill past it (amber; phone a row at y 380).

b1 SAY: "So a standard called RFC1918 sets aside three private ranges that anyone may use inside their own network, and thousands of companies use the same ones at once. That works because internet routers refuse to carry them, and NAT at the edge swaps them for a public address, like the NAT gateway in chapter one point three."
- SHOW: «RFC1918» a title "RFC1918 private ranges" (desktop (480, 380) 24 / 800; phone (270, 360), after b0's counter
  and glyph row fade on this cue: v3, phone N9); «private» three
  empty row slots under it (desktop y 420 / 456 / 492; phone y 400 / 440 / 480); «thousands» two more clinic outlines
  (left and right of the first; desktop x 60–260 and 700–900; phone hidden: the one outline gets "× 1,000s") and «same» each gets
  the same "192.168.x" chip (v2, motion S25: the clinic's own range, the one the NAT rewrite below shows); «refuse» a private packet rises to the edge line and is turned back with a neutral ✕; «NAT» a
  NAT box on R1; «public→pub1» it rewrites the chip from "192.168.10.11" to "public" and the packet passes ✓; «gateway» a
  small tag "ch 1.3: NAT gateway".

b2 SAY: "The three ranges. Ten dot zero dot zero dot zero, slash eight: about sixteen point seven million addresses, the one big companies and cloud networks use. One seventy-two dot sixteen dot zero dot zero, slash twelve: about a million. And one ninety-two dot one sixty-eight dot zero dot zero, slash sixteen: sixty-five thousand five hundred thirty-six, the range in most homes and small offices, and in our clinic."
- SHOW: «ranges» the horizon picture fades to 0 (v2, motion S25: not dimmed behind a table) and the title and slots
  move up into a RowTable "Range · Size · Typical use" (desktop header y 140, rows y 180 / 230 / 280, columns x 60 / 400
  / 560; phone header y 120, two-line rows at y 160 / 186, 222 / 248, 284 / 310: line 1 range + size, line 2 use); «eight» row 1 "10.0.0.0/8"; «million» its size "16.7 M"; «cloud» its use "big companies,
  cloud"; «seventy-two» row 2's range starts typing; «twelve» it ends "172.16.0.0/12"; «million#2→m2» its size "~1 M";
  «ninety-two» row 3's range starts; «sixteen#3→r3» "192.168.0.0/16 · 65,536"; «homes» its use "homes, small
  offices"; «clinic» a chip "clinic: 192.168.10.0/24" UNDER row 3 (desktop start-anchored (560, 310); v2, motion M24:
  beside it ran to x ≈ 1043; phone the top lane for 2.5 s).

b3 SAY: "The trap is the middle one. Slash twelve is eight bits in the first octet and four more in the second. Those four are worth one twenty-eight, sixty-four, thirty-two and sixteen, and they add up to two forty. So the mask is two fifty-five dot two forty dot zero dot zero. Block size: two fifty-six minus two forty, sixteen, counted in the second octet. So the range starts at one seventy-two dot sixteen and ends at one seventy-two dot thirty-one."
- SHOW: «trap» row 2 gets an amber outline; «mask» AddrTiles "255 . 240 . 0 . 0" draw small under the table (desktop
  centred (480, 360), tiles 80; phone (270, 360), tiles 70) with tile 2 glowing from «forty» on; «Block» "256 − 240"
  types (desktop beside the tiles, start-anchored (720, 368); phone on its own line at (270, 410), v2, phone M15: there
  was no room beside the 310-wide tiles); «sixteen» "= 16"; «second» a BlockLine for the SECOND octet, range 0–48
  (desktop x 120–840, y 420–460, `labels: 'none'` (v3, motion N6: its tick labels at y 492 were b4's chip lane), the
  scale being the two edge tags below; phone x 30–510, y 434–470, scale labels y 498) with the block 16–32 drawn as one
  segment; «starts» its left edge tag "172.16" types and glows (desktop ABOVE the strip, start-anchored (360, 412);
  phone under the left edge); «thirty-one» its right edge tag "172.31" (desktop end-anchored (600, 412)).

b4 SAY: "So one seventy-two dot twenty dot five dot one is private. But one seventy-two dot thirty-two, and one seventy-two dot fifteen, are public. And the last range is only one ninety-two dot one sixty-eight: one ninety-two dot one sixty-nine is already public. Exam questions love these edges."
- (v2, beginner S7: "it's exactly" had no clear subject.)
- SHOW: the chips hang on leaders under the bar (v2, motion M24: at 15 units per value 172.15 and 172.20 are 75 apart,
  so chips centred on their spots collided): «twenty» a chip "172.20.5.1 ✓ private" drops onto 20 inside the segment
  (desktop start-anchored (430, 492)); «thirty-two» "172.32.0.1 ✕ public" drops at 32, just outside (start-anchored (610,
  492)); «fifteen» "172.15.0.1 ✕ public" at 15, outside (end-anchored (335, 492)); «only→only4» row 3's "168" glows;
  «sixty-nine» the clinic chip under row 3 fades and a chip "192.169.1.1 ✕ public" takes its place (desktop (560,
  310)); «edges» the 16 and 31 edges and the "168" in row 3 pulse amber.
- Phone: each chip drops into one lane under the bar at y 540 with a leader to its spot, replacing the previous one
  after 2.2 s (v2, phone M15: y 500 was the bar's scale labels); "192.169.1.1 ✕ public" in the same lane.

b5 SAY: "A few more ranges aren't private, but aren't ordinary public addresses either. First, three small documentation ranges. They're reserved for books, examples and labs, and never used on the real internet. That's why our labs use them to stand in for the internet: R1's internet side is two oh three dot zero dot one one three dot one, and WebHost, the web server in our labs, is one ninety-eight dot fifty-one dot one hundred dot ten."
(round 1, new beat) b6 SAY: "And one hundred dot sixty-four, slash ten, is for internet providers. When a provider hides many customers behind its own NAT, which is called carrier-grade NAT, it numbers them from this range. So if a home router's internet side shows a one hundred dot sixty-four address, it's behind the provider's NAT, not on a real public address." (old b6 → b7, the pin → b8)
- (v3, beginner optional: WebHost, "out on the internet" in Part 1, is in a documentation range too; the sentence split
  also removed v2's two-word subtitle "like R1's".)
- (v2, beginner S13: "three small" so Part 3's quickref "three small ranges" was heard here first; all three are on screen.)
- SHOW: «few» the tiles, the second-octet bar and the chips fade; «ordinary» a second small table's header "not private
  · not public" (desktop y 350, under the first; phone: the first table fades and this header takes y 130); «labs» a
  small "labs use:" label; «documentation» its row (desktop y 392: "192.0.2.0/24 · 198.51.100.0/24 · 203.0.113.0/24",
  mono 20, x 60–612, with "documentation · examples" types on a second line at y 418; phone three mono lines at y 176 /
  204 / 232 with a right bracket and its text on two lines "documentation" / "examples, labs" at x 300); «R1's» a chip
  outline "R1:" (desktop end-anchored at x 900, y 392; phone y 272 with a leader to line 3); «three#3→r1ip» it fills
  "203.0.113.1" ("one one three" is the third "three"); «WebHost→wh5» a second chip "WebHost: 198.51.100.10" with a
  leader to line 2 (desktop end-anchored (900, 418); phone y 300, start-anchored x 40); «reserved» the use line ends ",
  labs"; «never» a "✕ real internet" tag (neutral; desktop end-anchored (900, 444); phone y 328); «hundred#2→cg» row 2's
  range "100.64.0.0/10" types
  (desktop y 462, x 60; phone y 360); «shared» its use "shared space" (desktop x 300; phone y 388); «carrier-grade» it
  ends "· carrier-grade NAT".

b6 SAY: "So, Dana's labels. FrontDesk is in one ninety-two dot one sixty-eight: private, and class C. BookingWeb: private, the ten range, class A. The new building: private, one seventy-two dot sixteen, class B. R1's internet side: a documentation address standing in for a public one. That's the labels job done."
- (v3, phone N14: v2's "FrontDesk: private, from the" ended a subtitle on "the".)
- SHOW: both tables fade; a label table "Device · Address · Type · Class" (desktop header y 150, columns x 60 / 250 /
  480 / 760; phone two-line rows "FrontDesk · 192.168.10.11" / "private · class C"): «FrontDesk» row 1; «C→fc» its class
  "C"; «BookingWeb» row 2 "10.20.1.10 · private · A"; «building» row 3 "172.16.40.130 · private · B"; «R1's→r1row» row 4
  "203.0.113.1"; «documentation→doc6» its type "documentation" and class "C" (the class cell in `--text-secondary`: a class still applies); «done» chime; the dock
  chip ticks "Labels ✓".

b7 PIN exam SAY: "On the exam: the private ranges are ten slash eight, one seventy-two dot sixteen slash twelve, which stops at one seventy-two dot thirty-one, and one ninety-two dot one sixty-eight slash sixteen."

Motion: one main mover per beat (a packet at the edge and the NAT rewrite, table rows typing, chips dropping onto the second-octet bar, the label table). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the horizon picture compact (the 4.3 billion counter under it at y 350), two-line table rows (range + size, then use), "256 − 240 = 16" on its own line at y 410, the second-octet bar 480 wide (y 434–470) with chips landing one at a time in a lane at y 540, the second table alone from y 130.

### 16 · apipa — 169.254: nobody answered (`apipa`, new; LanMap `center`)
Set from frame 1: Part 1's LanMap in its `center` layout (R1 desktop (480, 110) / phone (270, 110), SW1 (480, 250 /
270, 240), Records (300, 380 / 110, 380) with a service tag slot ABOVE its icon (desktop (300, 346); phone (96, 346), left of the SW1 → Records link; v3,
motion C3: under the name, the b5 LabStrip at y 440–504 would cover "DHCP: on", the beat's payoff), FrontDesk (480, 380 / 270, 380), and the `tablet` node
= LobbyTablet ((660, 380) / (430, 380)) on Fa0/6; cloud, WebHost, ExamRoom and the new PC off; its `ghost` slot is b2's
"another APIPA device"; `pings` carry the rings' packet and b2's turned-back packet; `hull` is b2's "local only"), with
an address box under the tablet (desktop x 590–730, y 420–480; phone x
360–500, y 420–480); a checklist lane (desktop the free upper-left area, start-anchored at x 40, lines at y 170 / 206 / 242 / 278,
20 / 700, the longest "4 · relay (other subnet)" ≈ 290 units, ending well left of SW1; phone y 520–650, one line per
check at y 540 / 568 / 596 / 624). Dock chip card 3.

b0 SAY: "Dana's last job: the lobby tablet. It's set to get its address from DHCP, but no DHCP server on the clinic network is answering yet. Watch what it does instead of giving up."
- SHOW: «third» the dock chip "Lobby tablet · 169.254.37.12" glows; «tablet» the tablet glows; «DHCP» its address box
  reads "DHCP: asking…" and a broadcast ring leaves it (reaching SW1, FrontDesk, Records); «answering» Records' tag
  "DHCP: off" in red (a fault) and the ring fades with no reply; «Watch» a second ring, also unanswered.

b1 SAY: "It picks a random address for itself from one sixty-nine dot two fifty-four, slash sixteen, checks that no neighbor is already using it, and carries on. Microsoft calls this APIPA: automatic private IP addressing. Its standard name is IPv4 link-local addressing."
- SHOW: «random» the address box's digits spin; «sixteen» they land "169.254.37.12" with the mask "255.255.0.0" under
  it; «checks» a small ARP probe ring "anyone at .37.12?" with no answer, then ✓; «carries» the address box glows "in use"; «APIPA» a title "APIPA" (desktop
  (760, 160) 26 / 900; phone the top lane); «automatic» its sub "Automatic Private IP Addressing" (desktop two lines
  end-anchored at 920, y 190 / 214; phone centred (270, 506), under the address box; v2, phone M9: at y 300 it crossed
  three links); «link-local» a third line "= IPv4 link-local" (phone (270, 532)); on phones both lines fade on b4's
  first cue (the checklist lane starts at y 540).

b2 SAY: "With that address, the tablet can talk to other devices on its own link that did the same thing. But routers never forward one sixty-nine dot two fifty-four, and it has no default gateway. So it can't reach anything beyond its own segment."
- SHOW: «talk» a dashed ghost device appears on SW1 with its label "another APIPA device" start-anchored right of it
  (desktop (680, 256), off the SW1 → tablet link; phone two lines "another" / "APIPA device" centred under the ghost at
  (430, 286) / (430, 308), inside the frame; v2, motion S27 / phone M9); «same» its chip "169.254.x.x" and a ✓
  exchange runs between it and the tablet; «routers» a 169.254 packet climbs to R1; «forward» it is turned back with a
  neutral ✕ ("not forwarded"); «gateway» the
  address box adds "gateway: none"; «segment» a dashed hull around SW1's side with the tag "local only".

b3 SAY: "And here's the part people get wrong: one sixty-nine dot two fifty-four isn't a setting to fix. It's a symptom. It means this device asked for an address, and nobody answered. So you go looking for why nobody answered."
- SHOW: «wrong» an amber "trap" tag; «setting» it reads "trap: not a setting"; «symptom» a stamp "SYMPTOM: DHCP failed"
  over the address box (phone two lines "SYMPTOM" / "DHCP failed", ≤ 125 units, inside x 360–500; v2, phone M9);
  «asked» the tablet's first ring replays; «answered→nobody» it fades unanswered; «answered#2→why» Records' red "DHCP: off" pulses with a "?" beside it.

b4 SAY: "Four checks, in order. Is the cable connected, with the link light on? Is the switch port enabled, and in the right VLAN? Is the DHCP server running, with free addresses left in its pool? And if the server is on another subnet: a DHCP request is a broadcast, and routers don't pass broadcasts on. So is the router set to relay it to the server?"
- SHOW (each check types in the checklist and lights its part of the map): «cable» the tablet's cable glows; «light» "1 ·
  link light"; «switch» SW1's Fa0/6 port glows; «VLAN» "2 · port on + VLAN"; «running» Records glows; «pool» "3 · DHCP
  server + pool"; «subnet» R1 glows; «relaying» "4 · relay (other subnet)".

b5 SAY: "For the tablet, it's check three: Records' DHCP service is off. In Lab twenty, you'll turn it on, with a pool from dot one hundred to dot one forty-nine, and the tablet gets a real address. That's the tablet job solved."
- (v2: a comma after "turn it on" so the phone subtitle no longer splits "dot | one hundred".)
- SHOW: «three→c3» check 3 ✓ (the others stay unticked: not the cause); «off» "DHCP: off" pulses; «Lab» the
  checklist fades and the LabStrip draws (desktop x 40–560, y 440–504, left of the tablet's address box so the payoff
  stays visible: v2, motion M22; phone y 562–632): "Lab 20 · What Kind of Address Is That?" with its sub "opens
  brightwater-1-6-map.pkt"; «turn» Records' tag flips to "DHCP: on" (`--text-primary`); «pool→pool5» a pool chip ".100
  –" types beside Records (desktop end-anchored (250, 366), left of Records' icon and clear of the SW1 → Records link;
  phone (110, 452) under Records' name; v2); «forty-nine» it ends ".149"; «real» the tablet's box retypes
  "192.168.10.100" ✓; «solved» chime; the dock chip ticks "Lobby tablet ✓ · APIPA".

b6 PIN exam SAY: "On the exam: one sixty-nine dot two fifty-four means DHCP failed, and the device can reach only its own local segment."

Motion: one main mover per beat (broadcast rings, the spinning digits, a packet turned back, the stamp, one checklist line at a time, the LabStrip and the new address). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: the mini clinic in a column (R1, SW1, then Records / FrontDesk / tablet), the APIPA title in the top lane and its sub at y 506 / 532 under the address box until b4, the checklist at y 540–624, then the LabStrip at y 562–632 in the same band.

### 17 · loopback — 127: talking to yourself (`loopback`, new; LoopPC, LogLines, TicketRows)
Set from frame 1: LoopPC (desktop PC at (240, 260) with its 3-row stack "apps / TCP/IP / network card" at x 300–440,
y 170–330 and a cable down to a switch (240, 460); phone PC (140, 220), stack x 200–330, y 140–300, cable to (140,
420)); a terminal card slot (desktop x 520–920, y 150–330; phone x 24–516, y 440–560).

b0 SAY: "The other range on this page is one twenty-seven, slash eight: loopback. Anything sent to it never leaves the device. It's handed straight back to the device's own network software. The usual address is one twenty-seven dot zero dot zero dot one, and the name localhost points to it."
- SHOW: «loopback» a title "127.0.0.0/8 · loopback" (desktop (480, 74); phone (270, 74)); «leaves» a packet leaves the
  "apps" row, goes down to "TCP/IP" and curls back up (the loop arrow) without reaching "network card"; «software» the
  TCP/IP row glows; «usual» a chip outline on the loop; «twenty-seven#2→chip» it types "127.0.0.1"; «localhost» "= localhost" types after it.

b1 SAY: "That makes it a test. Ping one twenty-seven dot zero dot zero dot one, and you're testing the computer's own TCP/IP software, without touching the network card or the cable. If it fails, the problem is inside the computer. If it works, the TCP/IP software itself is running, so check the rest: the computer's own address settings, its network card, the cable, or beyond."
- (v2, SME S3: a loopback ping proves the TCP/IP software, not the whole computer.)
- SHOW: «test» the terminal card draws; «Ping» "C:\> ping 127.0.0.1" types; «testing» "Reply from 127.0.0.1" ×2
  (0.5 s apart); «software→sw1» the TCP/IP row glows; «card» the network card row and the cable dim with a tag "not tested"; «fails» a small branch tag "✕ →
  inside the PC" under the card (v2, motion S26: a NEUTRAL ✕, because this is a what-if, not a fault on screen; red is
  kept for ticket 2's real failure in b5); «works» a second branch outline; «fine→fine1» its tag "✓ → TCP/IP fine"; «cable#2→cab1» the card row, the
  cable and the switch glow in turn with the tag "look further out".

b2 SAY: "Developers use it too. A web server running on their own laptop is opened at localhost, port eighty-eighty, and nothing crosses the network."
- SHOW: «Developers» a small code-prompt glyph (np-1-6 StoryGlyph `prompt`, per shared request R5) pops beside the PC; «laptop» the PC becomes a laptop glyph; «localhost→lh2»
  the terminal card turns into a browser bar
  "http://localhost:8080"; «crosses» the cable stays dark with a ✓ "no traffic out".

b3 SAY: "Now the mix-up the exam loves. The loopback address, one twenty-seven, is the device talking to itself. A router's loopback interface, like R1's Loopback zero, is something else: a virtual interface you give an ordinary address."
- SHOW: «mix-up» the terminal / browser card fades and the picture slides to the left half (desktop x 40–440; phone the top half y 90–300); «address» the
  heading "loopback address" types over it; «itself» the loop pulses; «interface» the right half draws R1 (desktop (680, 220); phone (270, 400))
  under the heading "loopback interface" and «virtual» a dashed virtual-port box "Loopback0"; «ordinary» it gets the chip
  "10.255.255.1".

b4 SAY: "R1's Loopback zero uses an ordinary address, ten dot two fifty-five dot two fifty-five dot one. You added it for the syslog test in chapter one point four's labs, and other devices can reach it. Routers use one because it stays up as long as the router does, so it's a steady address to reach the router by. Same word, different things."
- SHOW: «R1's» the chip pulses; «added» a small "+" badge on the Loopback0 box; «syslog» a tag "added in ch 1.4 · syslog test"; «reach» a ping from a small PC beside R1
  reaches Loopback0 ✓; «different» a "≠" between the two halves (desktop (480, 260); phone (500, 320)).

b5 SAY: "Two quick tickets to put this together. A PC can't ping one twenty-seven dot zero dot zero dot one: its own network software is broken, so fix that before touching any cable."
- SHOW: «tickets» the two halves fade; three ticket rows draw (TicketRows, a Part-2-only drawing: v2, motion M27, KIT
  TicketCard only stamps "CLOSED ✓" in one colour and is 370 wide at least): desktop three full-width rows x 60–900, y
  110 / 236 / 362, 110 tall, a ticket number at x 84 (19 / 800 `--text-secondary`), the ticket's lines start-anchored
  at x 84 (21 / 700), its stamp right-aligned at x 860 (a rotated outlined pill, 19 / 800); phone stacked full width x
  24–516, y 88–260 / 270–442 / 452–624 (v2, phone M12: the third ended at 650), lines at x 44, the stamp under the lines
  right-aligned at x 496; «tablet» ticket 1's line "169.254.37.12"; «APIPA» its stamp "APIPA → check link + DHCP";
  «ping→t2» ticket 2's line "can't ping 127.0.0.1" (red: the ticket's real failure); «software→sw5» a small three-row
  stack glyph (KIT MiniStack) beside it with its middle row glowing; «broken» its stamp "own stack broken".

b6 SAY: "And a PC shows one ninety-two dot one sixty-eight dot ten dot one oh five, but can't reach the internet while its neighbors can. That's not APIPA: it has a real address on the clinic's network, so getting an address worked. Check its gateway and DNS settings next, bottom up, like chapter one point one."
- SHOW: «PC» ticket 3's outline; «five» it types "192.168.10.105"; «internet» "· no internet" (red);
  «neighbors» "neighbors OK ✓"; «APIPA→notap» a neutral tag "not APIPA"; «pool» a chip "in
  Records' pool .100–.149 ✓"; «gateway» its stamp "check gateway + DNS".

Motion: one main mover per beat (the looping packet, terminal lines, the browser bar, the two halves, then one ticket at a time). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the PC and stack in the top half, the terminal card at y 440–560, the two halves stacked (address on top, interface below), the three ticket rows stacked full width (y 88–624).

### 18 · scenarios — Given a scenario (`scenario-three`, new; BlockLine, AddrTiles, RoomPlan)
Set from frame 1: three scenario tabs along the top (desktop pills at x 220 / 480 / 740, y 78: "1 · printer", "3 · two
hosts", "4 · meeting room", 20 / 800; phone pills at x 100 / 270 / 440, y 72: "1 · printer", "3 · hosts", "4 · room",
19) at 35%, the work area under them empty.

b0 SAY: "The objective says given a scenario: the exam describes a situation and asks you to pick or fix an address. Here are three of the chapter's scenarios, each using a tool from this chapter. Scenario two, the PC whose gateway sat outside its own subnet, was last class's opening ticket."
- SHOW: «scenario» a title "Given a scenario…" (desktop (480, 130); phone (270, 130)); «pick» a small address chip
  with a "?" under it; «three» the three tabs brighten; «two» a dimmed "2" tab slots in between tabs 1 and 3 with "Part
  1 ✓" and fades (phone: no tab, the tabs are 50 units apart: a line "Scenario 2 = Part 1's ticket ✓" at (270, 104)
  under the tabs, fading; v2, motion S29).

b1 SAY: "Scenario one: a new printer goes in the exam-room subnet from Dana's plan, dot one twenty-eight, slash twenty-six. Which of these can it use: dot one twenty-eight, dot one fifty, dot one ninety-one, or dot two hundred?"
- SHOW: «one» tab 1 lights, the title fades; «printer» a printer glyph (desktop (120, 220); phone (60, 186)); «exam-room»
  the new building's BlockLine draws with the plan from vlsm-build (desktop x 60–900, y 300–346, segment names inside:
  "Staff /25", "Exam /26", "Lab /27", Link and free in lane 1 with leaders; phone horizontal `at { x0: 120, x1: 510, y: 370 }`
  (thick 40) with `window: [128, 256]` and a left stub "Staff …" (≈ 75 units) at x 34–110 at 40% (v2, phone M7: on a
  0–256 phone line .191 and .200 sat 17 units apart; v3, phone N10: on a strip from x 30 the stub had nowhere to go): at
  3.05 units per address Exam 128–192 spans x 120–315 and Lab 192–224 x 315–412 with their names inside ("Exam /26",
  "Lab /27", the same names as the vertical bar in vlsm-build, motion S30), Link + free in lane 1 with leaders; .150
  lands at x 187, .191 at 312, .200 at 339) and the Exam /26
  segment glows; «twenty-six» an AddrTiles "172.16.40.128 /26"
  (desktop (520, 200); phone centred (270, 250), x 49–491); «Which» four candidate chips in a row (desktop y 430 at x 180 / 380 / 580 /
  780; phone y 470 at x 90 / 210 / 330 / 450): «twenty-eight#2→c128» ".128", «fifty» ".150", «ninety-one» ".191",
  «hundred» ".200".

b2 SAY: "Block size sixty-four, so the subnet runs from dot one twenty-eight to dot one ninety-one. Dot one twenty-eight is the network address and dot one ninety-one is the broadcast: neither can go on a device. Dot two hundred is outside, in the next block, which in Dana's plan is the lab equipment. That leaves dot one fifty."
- SHOW: «sixty-four» the exam segment glows; «twenty-eight→e128» its left edge labels ".128"; «ninety-one→e191»
  its right edge ".191"; «network» the ".128" chip drops onto the left
  edge with a neutral ✕ "network"; «broadcast» ".191" onto the right edge ✕ "broadcast" (phone: its ✕ tag in lane 1,
  ".200"'s in lane 2, so they don't touch); «outside» ".200" drops past the
  exam segment's right edge; «lab» it lands in the Lab /27 segment ✕ "other subnet"; «fifty→ok150» ".150" drops inside the exam segment with ✓ and a burst.

b3 SAY: "Scenario three: Host A is ten dot ten dot five dot twenty, slash twenty-three, and Host B is ten dot ten dot four dot two hundred, slash twenty-three. Same subnet? Find each one's block."
- SHOW: «three→s3» tab 3 lights and the printer work fades; «A→ha» a host card "Host A · 10.10.5.20 /23" (desktop (240,
  180); phone (270, 140)); «twenty-three» A's "/23" pill pops; «B→hb» "Host B · 10.10.4.200 /23" (desktop (720, 180);
  phone (270, 182)); «Same» a "same subnet?" pill between them (desktop (480, 180); phone (270, 222); v2, motion S29).

b4 SAY: "Slash twenty-three is the mask two fifty-five dot two fifty-five dot two fifty-four dot zero. The interesting octet is the third one, and the block size is two fifty-six minus two fifty-four: just two. So the blocks go zero, two, four, six. Host A's third octet, five, is in the four-to-five block. Host B's, four, is in the same block."
- SHOW: «mask» a mask line starts typing (desktop (480, 250); phone (270, 260)); «fifty-four» it ends "255.255.254.0";
  «third» its third number glows amber; «block» "256 − 254" types; «two#6→blk2» "= 2"; «blocks» a BlockLine for the THIRD octet, range 0–8 (desktop x 120–840, y 320–360; phone x 30–510,
  y 320–360), cut into blocks; «six» their labels [0–1] [2–3] [4–5] [6–7] type; «five» Host A's marker drops at 5; «B's» Host B's marker drops at
  4, both in [4–5], which glows.

b5 SAY: "Both are on ten dot ten dot four dot zero, slash twenty-three, which runs up to ten dot ten dot five dot two fifty-five. Same subnet: they talk directly. Notice ten dot ten dot four dot two fifty-five is an ordinary host here: only the block's very first and last addresses are reserved. But ten dot ten dot six dot twenty would sit in the next block, six to seven: a different subnet."
- SHOW: «Both» a bracket over [4–5]; «twenty-three→b23» its label "10.10.4.0/23"; «runs» "→ 10.10.5.255"; «Same→same5» the
  "same subnet?" pill turns "same subnet ✓"; «directly» an A ↔ B line with ✓; «Notice» a marker at the 4|5 seam;
  «ordinary» a chip "10.10.4.255 = a host ✓" at the 4|5 seam (desktop lane under the bar; phone y 400); «reserved» the
  bracket's two ends get small "net" / "broadcast" ticks; «six→six5» a ghost chip "10.10.6.20" appears; «next» it drops into [6–7], which glows; «different» a neutral ✕
  "other subnet".

b6 SAY: "Scenario four: every laptop in one meeting room shows a one sixty-nine dot two fifty-four address. Laptops everywhere else are fine. Where do you look first?"
- SHOW: «four» tab 4 lights; the RoomPlan draws (built from np-1-6 `Dev` / `Link` / `Hull`, not new art; desktop x 60–900,
  y 130–500; phone x 24–516, y 110–520): the meeting room on the left with four laptops and its switch, a corridor
  switch, two other rooms with PCs, a closet with the DHCP server and a router; «room» the meeting room's laptops show
  "169.254" in red (a fault; phone: the four laptop screens tint red and ONE red room tag "169.254 × 4" sits over the
  meeting room, v2, phone M7: four 75-unit labels don't fit 200 units); «everywhere» the other rooms'
  PCs get ✓; «first» a "?" over the plan.

b7 SAY: "One sixty-nine dot two fifty-four means DHCP failed, but only here. Since everyone else gets an address, the DHCP server itself is probably fine. Suspect what's special about this room: its switch, its uplink, or its ports' VLAN. And if the room is on its own subnet, check the router's DHCP relay for it."
- SHOW: «only» the meeting room outline glows; «everyone» the other rooms' ✓ pulse; «fine» the DHCP server gets a ✓; «switch» the room's switch glows with a
  "1?" tag; «uplink» its uplink to the corridor switch glows "2?"; «VLAN» the room's ports glow "3? VLAN"; «subnet» a dashed outline marks the room's own subnet; «relay» the
  router glows "relay?".

Motion: one main mover per beat (one candidate chip dropping at a time, the host markers on the third-octet bar, one part of the room plan glowing at a time). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: tabs at y 72, AddrTiles centred at y 250, the plan bar horizontal with a 128–256 window and the names inside, chips in a row at y 470; host cards at y 140 / 182 with the pill at y 222; the room plan full width with one "169.254 × 4" room tag.

### 19 · final — Dana's whiteboard, done (`carve-final`, new; Whiteboard, LookAlikes per shared request R3)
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

b2 SAY: "And four look-alikes to keep straight. Subnetting makes the prefix longer to split a block; summarizing makes it shorter to combine blocks. VLSM is different sizes inside one block; CIDR is any prefix length, with no classes. APIPA is self-assigned after a failure; the private ranges are assigned on purpose. And a class only tells you the default mask; the prefix tells you the real one."
- SHOW: the LookAlikes heading "Look-alikes" (desktop start-anchored (640, 110); phone (34, 432)); each pair's two
  halves type on their words:
  «Subnetting» row 1 "subnetting" with a bar-splitting glyph; «summarizing» "↔ summarizing" with two bars joining;
  «VLSM» row 2 "VLSM"; «CIDR» "↔ CIDR"; «APIPA→ap2» row 3 "APIPA"; «private» "↔ RFC1918"; «class» row 4 "class";
  «real» "↔ prefix", and the four rows glow in turn.
- Desktop (v2, motion S28: "subnetting ↔ summarizing" on one line left no room for its glyph): two lines per pair,
  `layout: 'lines'`, pairs from y 150 at a 62 pitch (line 1 y, line 2 y + 26): glyph centred x 652, line 1 = the first
  term at x 676, line 2 = "↔ " + the second term at x 710 (20 / 800; the longest line "↔ summarizing" ≈ 170 units →
  x 710–880); the last pair ends at y 362. Phone: one line per pair, glyph at x 40, text x 64, rows at y 470 / 510 /
  550 / 590 (19 / 800, ≤ 24 characters ≈ 260 units).

Motion: one main mover per beat (one answer line at a time, then one look-alike half at a time). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the board in its 1.6 phone geometry, the look-alike rows under it at y 470–590.

### 20 · next — Part two, done (`part-map` closing)
visual: as the map scene (three parts, `wrapItems: true`), current 1, doneCues ['d1' … 'd6'] in item order, moveCue 'move',
nextItemCues ['n1', 'n2'].

b0 SAY: "Here's the map again. Today: subnetting, VLSM, the classes, summarization, private and public, APIPA and loopback. All done."
- SHOW: «map→here» the cards; ticks on «subnetting→d1», «VLSM→d2», «classes→d3», «summarization→d4», «private→d5»,
  «APIPA→d6» (item order = the order spoken, v1.1); «done» chime.

b1 SAY: "Next class is the workout: ten exam patterns, each one solved with the same three numbers: h, b, and the block size."
- SHOW: «Next→move» "You are here" moves to Part 3 (phone: Part 2 folds, Part 3 opens); «patterns→n1» its first topic
  lights; «numbers» the second topic's outline flashes; «block→n2» it lights.

Motion: one main mover per beat (ticks on each topic, then "You are here" moving). Longest run with nothing new: 7 spoken words ≈ 2.4 s at 175 wpm (2.8 s at 150), under the 6 s gate.
Phone: Part 2's card folds and Part 3's opens on the move cue (the 1.4 behaviour).

### 21 · homework — Homework (`class-plan` homework)
rowCues: ['p', 'l20', 'l21', 'l22', 'next']; previewRows: true; pagesDesc (v2, motion M11 / phone M10a: teach.js builds
the pages row's text from `pagesDesc` alone, so the scenarios page and the reading time are parts of it, in spoken
order): [['p12 scenarios', 'twelve'], ['~45 min', 'min45'], ['VLSM p6', 'vlsm'], ['binary summary p7', 'binary'],
['ranges p8–9', 'ranges']] (66 characters: one desktop line; phone two lines "p12 scenarios · ~45 min · VLSM p6 ·" /
"binary summary p7 · ranges p8–9", checked with wrapText at 40); lineCues: { l20: { desc: 'd20', opens: 'o20' }, l21:
{ desc: 'd21', opens: 'o21' }, l22: { desc: 'd22', opens: 'o22' } }; labDesc as in the plan scene ('A tablet gets
APIPA', 'Build the VLSM plan', 'One route, four networks'); rowDesc { l21: { p: 'VLSM plan' } } (phone only, so the
step-6 append fits the row's first line); `sub: { d: 'Before the next class · about 3 hours over 2 evenings', p: 'About
3 hours · 2 evenings' }`, subCue 'evening'; rowGlyphs { l21: [['router', 'router'], ['mask', 'mask']] } (Glyph kinds
from Part 1's CC5; v2: no tablet glyph on Lab 20, because on phones it sat on the end of the long label "Lab 20: What
Kind of Address Is That?"); descAppend { l20: { d: [['from Lab 17', 'seventeen', 1]], p: [] }, l21: { d: [['step 6:
imaging room · .240/28', 'img240', 1]], p: [['· imaging at .240', 'img240', 0]] }, l22: { d: [['from Lab 18',
'eighteen', 1]], p: [] } } (desktop: right-aligned under the row's right-hand text, one entry per row because two
entries on one line would draw on top of each other; phone: the Lab 21 row's first line becomes "~50 min · VLSM plan ·
imaging at .240", 37 characters ≈ 394 units); rowPulse { twelve: 'p', APIPA: 'l20', seventeen: 'l20', second: 'l21',
imaging: 'l21', reaches: 'l22', eighteen: 'l22' }. Five rows: desktop 5 × 72 = 360 (y 116–476); phone 5 × 80 = 400 (y
118–518). Notes line under the rows = Part 1's CC9 `footNote { d, p: [l1, l2], cue: 'files', glowCue: 'later' }` (shared
request R1, accepted) (desktop one line at y 500: "Keep the files each lab saves:
brightwater-1-7-addresses, -vlsm, -summary"; phone two lines at y 552 / 578: "Keep the files each lab saves:" /
"brightwater-1-7-addresses, -vlsm, -summary"; v2, phone: the v1.1 shorthand "saves …-1-7-addresses" was hard to
decode).

b0 SAY: "That's today's class. Your homework: read pages five to ten, and the scenarios page, page twelve, about forty-five minutes. The VLSM table, the summary in binary, and the special ranges are all there to study slowly."
- SHOW: «class» the rows' frame; «five→p» the pages row; «twelve» the pages row pulses and its description starts
  "p12 scenarios"; «forty-five→min45» "· ~45 min"; then «VLSM→vlsm» "· VLSM p6", «binary» "· binary summary p7",
  «ranges» "· ranges p8–9"; «slowly» the row glows.

b1 SAY: "Then the labs, in number order. Lab twenty, What Kind of Address Is That, about forty minutes, the same evening as the reading. It opens the clinic file Lab seventeen saved. You add the lobby tablet yourself, watch it give itself APIPA, test it with the loopback ping, and then give it a real address."
- SHOW: «twenty→l20» the Lab 20 row; «forty→d20» "~40 min · A tablet gets APIPA"; «evening» the header sub "about 3
  hours over 2 evenings" pulses (subCue); «opens→o20» "opens brightwater-1-6-map.pkt"; «seventeen» the row pulses and
  (desktop) "from Lab 17" types right-aligned under its right-hand text; «APIPA» the row's description glows.

b2 SAY: "On a second evening, Lab twenty-one, Carve the Block, about fifty minutes, in a new file: today's plan on a router, and a wrong mask you set on purpose, to see which pings it breaks. Its last step fits the imaging room into the free space, at dot two forty, just as we did today. Then Lab twenty-two, One Route for Four, about forty-five minutes. It opens the three-clinic file from Lab eighteen, and reaches all four of North's networks with one route."
- (v2, SME S6 / beginner S12: in Lab 21 the learner SETS the wrong mask on purpose; SME S4: Lab 22 reaches four networks
  with one route, it doesn't replace four.)
- SHOW: «second» the sub's "2 evenings" pulses; «twenty-one→l21» the Lab 21 row; «fifty→d21» "~50 min · Build the VLSM
  plan" (phone "~50 min · VLSM plan"); «file→o21» "new empty file"; «router» a router glyph pops at the row's right end
  (rowGlyphs); «mask» a second glyph, a small amber "/n" mask tag; «imaging» the row pulses; «forty→img240» desktop
  "step 6: imaging room · .240/28" types right-aligned under the row's right-hand text; phone the first line ends "·
  imaging at .240"; «twenty-two→l22» the Lab 22 row; «forty-five→d22» "~45 min · One route, four networks"; «opens→o22»
  "opens brightwater-1-6-branches.pkt"; «eighteen» the row pulses and (desktop) "from Lab 18" types under its
  right-hand text; «reaches» the row's description glows.

b3 SAY: "Keep the files they save, because later labs open them. Then come back for part three, the subnetting workout, and after it the chapter quiz. I'll see you there."
- SHOW: «files» the notes line types (CC9 footNote); «later» it glows; «three→next» the "Next class: video part
  3" row with "Subnetting workout"; «there» its description glows.

Motion: one main mover per beat (one row and its lines at a time, glyphs popping at the row ends). Longest run with nothing new: see "Motion plan check" (≤ 11 spoken words), under the 6 s gate.
Phone: rows 80 tall (y 118–518); the pages row's description on two lines; the Lab 21 row's first line carries the step-6 append; the notes on two lines at y 552 / 578.

---

## Class plan rows
Learning path (decided; the same block in all three plans, Part 1's Component change 1 adds `also`): video 1 → pages
1–4 → **video 2** → pages 5–10 + 12 (scenarios) → Labs 20, 21, 22 → video 3 → pages 11 + 13 → quiz. All rows come
from `classPlan()`.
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
- **Intro (plan):** one done-summary row "✓ Part 1 · pages 1–4" (40 / phone 52) → today's video "Class: video part 2"
  (54 / 64) → "Read pages 5–10 + 12" (54 / 64; description "Subnetting → Classes, + page 12: scenarios") → Lab 20 → Lab 21
  → Lab 22 (54 / 80 each; "~40 min · A tablet gets APIPA" + "opens brightwater-1-6-map.pkt"; "~50 min · Build the VLSM
  plan" + "new empty file"; "~45 min · One route, four networks" + "opens brightwater-1-6-branches.pkt") → one later-summary
  row "Then: video 3 · pages 11 + 13 · quiz" (40 / 52, Part 1's CC2). Desktop 350 ≤ 396; phone 472 ≤ 522. No
  chain arrows (labSlots without `chainCue`: Lab 20 continues Lab 17's file, Lab 21 is new, Lab 22 continues Lab 18's).
- **Homework (homework):** pages 5–10 + 12 (pagesDesc "p12 scenarios · ~45 min · VLSM p6 · binary summary p7 · ranges
  p8–9") → Lab 20 (~40 min, **evening 1** with the reading, opens brightwater-1-6-map.pkt,
  saves brightwater-1-7-addresses.pkt, which chapter 1.8's Lab 23 opens) → Lab 21 (~50 min, **evening 2**, new empty
  file, saves brightwater-1-7-vlsm.pkt, which chapter 2.1's Lab 28 opens; "step 6: imaging room · .240/28", taught in boundaries b8–b9)
  → Lab 22 (~45 min, evening 2, opens brightwater-1-6-branches.pkt, saves brightwater-1-7-summary.pkt, which chapter
  1.8's Lab 24 opens) → **Next class: video part 3 "Subnetting workout"**. Sub: "Before the next class · about 3 hours
  over 2 evenings" (phone "About 3 hours · 2 evenings"). Evening 1 ≈ 45 + 40 = 85 min; evening 2 ≈ 50 + 45 = 95 min;
  total ≈ 180 min, spoken as "about three hours" only through the sub (the narration names each lab's time). Lab
  number order (the 1.6 lesson); every lab comes after the pages it needs (all pages are read on evening 1).
- **Lab pointers inside class** (each short; the lab explains its own output): Lab 21 at vlsm-build b6 (LabStrip: "new
  file · router .1 / .129 / .193", and "the link kept on paper") and boundaries b8–b9 (its step 6); Lab 22 at summarize
  b4 (LabStrip: "opens three-clinic file · /22 on HQ") and summarize b7 ("the way the lab does": its /23 step); Lab 20 at apipa b5 (LabStrip: "opens
  brightwater-1-6-map.pkt", then the pool .100–.149 drawn on Records). Lab 20's address inventory (step 4) is the
  "label every address" card, solved in classes b6 and private b6.
- labDesc (≤ 30 characters): Lab 20 "A tablet gets APIPA" · Lab 21 "Build the VLSM plan" (homework phone rowDesc "VLSM
  plan", so the step-6 append fits) · Lab 22 "One route, four networks" (v2, SME S4).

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
  ("Instead, find one block…"), scenarios b0. The half-time point opens cidr b0 at 48% of the words ("We're about
  halfway through today's class").
- Teacher voice, first person to one learner: map b0 ("Keep all three handy"), classes b5 ("To memorize it"), apipa b3
  ("here's the part people get wrong"), loopback b3 ("the mix-up the exam loves"), homework b3 ("I'll see you there").
  The mix-up and the wrong instinct named FIRST: vlsm-why b1 (a bigger number after the slash means a SMALLER subnet),
  open b2–b3 (equal pieces, the obvious thing), two-questions b0 (the two questions pull in opposite directions),
  boundaries b3 (smallest first), classes b7 (the class is not the mask), private b3 (the middle range is the trap),
  apipa b3 (169.254 is a symptom, not a setting), loopback b3 (address vs interface), boundaries b7 (where the
  parking lot breaks), summarize b8 (too long vs too short).
- What to memorize, said with an aid: classes b5 ("To memorize it: each class adds a one before the zero. Zero. One,
  zero. One, one, zero…", a chant of the labels on screen; "the boundaries are mask values you already know"), the six
  exam pins. What can wait, said aloud and BEFORE the numbers (v2, teacher S9): classes b4 ("You don't need their exact
  host counts; just remember A is huge, B is big, and C is small"), summarize b5 ("Once you trust the binary, there's a
  shortcut": the binary first). The APIPA practical range and RFC 5737 by name are left to the page (not spoken).
- Rhetorical questions answered in the same beat (not guesses): open b2 ("Can it all fit?"), why-split b0, borrow b4
  ("Where does each subnet start?"), borrow b5 ("Why those four numbers?", v2), boundaries b0, scenarios b1 and b6 (the next beat answers; each scenario's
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
| Pictures that turned back into text (1.5 round 1) | Every comparison is a picture on one drawing: equal pieces vs the needs (the bar), largest first vs smallest first (two bars, the hole hatched), the parking lot drawn on the bar itself, /23 vs /22 vs /21 as the AndLadder divider moving with brackets, public vs private as packets at the edge, loopback address vs interface as two halves of one frame |
| A payoff delivered as a typed card (1.4) | The VLSM payoff is the bar filling segment by segment with the free end hatched (vlsm-build b0–b5); the summary is HQ's own routing line changing and the ping succeeding (summarize b4); the tablet's fix is its address box changing (apipa b5) |
| A picture that contradicts the narration | Checked beat by beat: the "?" silhouette in open b4 has the real plan's widths but no labels (nothing taught before its word); the smallest-first plan's segments are placed by the boundary rule exactly as page 6 says (checked by script); the /21 ghost rows are drawn as networks that DON'T exist (dashed, amber), never as North's |
| A story chip that invites the wrong answer (1.4) | Each card docks only in the scene that solves it (card 1 vlsm, card 4 classes + private, card 2 summarize, card 3 apipa); no dock chip is on screen during scenarios, loopback or not-clean |
| Analogies as text tables | The parking lot is drawn on the bar (sections, cars, spare spaces) and where it breaks is drawn too (a section sliding anywhere, then the bar's sizes and boundaries) |
| Labels on borders, chips over labels | Named lanes per drawing (BlockLine lanes 1–2 with leaders for narrow segments; the phone vertical bar's row text column; AndLadder label column; the fixed dock lane and phone top lane, one chip at a time) |
| Red for success (1.5 round 2) | Red is listed exhaustively in Conventions (faults only); wrong choices get a neutral ✕; borrowed bits and holes are amber; the fixed DHCP tag turns `--text-primary` |
| Rulers out of proportion | The BlockLine is to scale (address for address); the /30 is drawn 13 units wide on desktop and 8 tall on phones because it IS that small, and labels in a lane; the waste grid (AddrGrid) is 100 equal cells (3% filled); nothing is "not to scale" |
| A symbol that means two things | One ★ (classes b5, "to memorize"); ✓ = works / fits; neutral ✕ = wrong by design; red ✕ = fault; amber = this changes / trap |
| Text scaled below the floor; binary that can't fit a phone | Never scale text; never 32 binary digits on a phone (Conventions: one octet at a time, stacked 8-bit rows, a digit-free 32-box strip) |
| No Brightwater example | Every idea has one: subnetting (the clinic's own 192.168.10.0/24), VLSM (the new building), classes (BookingWeb, the new building, FrontDesk), CIDR (North's networks and HQ), private (the clinic's addresses labeled), APIPA (the lobby tablet), loopback (R1's Loopback0), scenarios (the exam-room /26 of the plan) |
| A term told two ways (1.5 "lanes") | "Block" always means a power-of-two run of addresses (block size, a block of four networks); "boundary" is defined once (boundaries b0) and used the same way in summarize b5 and not-clean b1; "loopback" is split explicitly into address vs interface; the 28 free addresses are "one piece", never "a block" (v2, SME S10) |
| A number written two ways on one screen | Each number once per screen: the mask in dotted form under the tiles, the prefix in the pill; the summary's range as one bracket label; "28 free" once |
| Terms used before they're taught | VLSM (vlsm-why b0), boundary (boundaries b0), CIDR (cidr b2; named as "next" in classes b0 only), summarization / supernetting (cidr b3), RFC1918 (private b1), NAT (callback to 1.3, private b1), APIPA (apipa b1), link-local (apipa b1), localhost (loopback b0), multicast (callback to 1.4, classes b4), carrier-grade NAT (private b5, one line) |
| Forward reference left hanging | open b5–b6's three jobs are each solved later and ticked in final; classes b3 "loopback, which you'll meet later today" → loopback b0; boundaries b8–b9 place Lab 21's imaging room, and homework b2 points back to it ("just as we did today") |
| No praise after think-moments / no half-time point | G1–G3 each praise the method in different words; half-time at cidr b0 (48%) |
| Lab detail delivered in class | Only what the idea needs: the router takes the first address (Lab 21), the pool .100–.149 (Lab 20), HQ's route line (Lab 22). Proxy ARP, "variably subnetted", `ip route` syntax, Packet Tracer's APIPA wording are left to the labs |
| A long homework not split into evenings | About three hours over two evenings, in lab-number order, each lab after the pages it needs |
| A title card reusing a lab's name | Title "Carving, Combining, and Special Addresses"; the labs are "What Kind of Address Is That?", "Carve the Block", "One Route for Four" (vlsm-build's scene title "Carve the block" is a scene title, not the video title; reviewers may rename it "Build the plan") |
| Chain arrows between labs that don't chain | No `chainCue`: the three labs start from three different files |
| Spoken number split across subtitles | Addresses are written as spoken words so `phraseChunks` (NUM_WORD) keeps each on one line. The real `phraseChunks` was run on every SAY (desktop 9 / 90, phone 8 / 72): every phrase fits its character budget (the longest phone phrase is 72 characters); four long spoken runs were shortened to do so (classes b7 says only "the one ending in dot seventy-seven, slash twenty-seven", scenarios b1 "dot one twenty-eight, slash twenty-six", summarize b4 and homework b2 got a sentence break). v2: every changed SAY re-run (0 phone chunks over 72, longest 72; 0 powers split as "two | to the …"); apipa b5 got a comma so "dot one hundred" is no longer split from its "dot" |
| Cue key reused in a scene; cue on the wrong occurrence | Checked by script: 0 duplicate keys; every multi-occurrence cue checked by hand (Motion plan check) |
| Said but never shown (1.6) | Every number, range and term spoken has a drawn event on its word (said → shown lines); promised payoffs ("all four will fit… with room left over", "three more jobs") are drawn and ticked |

## Motion plan check (counted, not estimated)
Method: scratchpad l16/plancheck.py run on this file (every beat's cue words found in its SAY at the stated occurrence,
duplicate keys per scene, cue order, and the longest run of spoken words with no new event across each scene, beat
tails joined to the next beat's head, pins excluded, a scene's set counting as its first event). Target: **≤ 11 spoken
words between new on-screen events** (≈ 3.8 s at 175 wpm, ≈ 4.4 s at 150; under the 6 s stillness gate with margin).
**Result (v3, re-run after the confirmation-round edits): every cue word found, 0 duplicate keys, 0 out-of-order cues,
longest run ≤ 11 words in every scene (boundaries b9's new sentence first gave 12 and got «holds»); 4,833 words, 120
beats, 21 scenes; 2,358 words (49%) precede `cidr`, where the half-time line is.** (v2: 4,806 words, same checks.) Four v2 runs first came out at 14–16 words and got a new event on a spoken word: classes b0
(«next», the "CIDR: the modern system" tag), classes b2 («block», D's segment as one block), summarize b3 («third», the
third octet's headers), loopback b1 («fine», the "TCP/IP fine" tag). Every multi-occurrence cue the script lists was
checked by hand against the SHOW line's meaning; v2 re-checks: open b0 «block» = "the block it sits in"; vlsm-build b0
«one#3→h101» ("one seventy-two" is now the first "one"); borrow b5 «sixty-four#3» / «twenty-eight#3» = the values said
after "alone is"; classes b5 «zero» = "before the zero", the chant's zeros are #2–#5; boundaries b9 «starts» / «multiple»
/ «forty» = their first occurrences, «forty#2» = "starts at dot two forty"; summarize b3 «six» = "the first six";
summarize b4 «covers» = "It covers", not "one route covers"; not-clean b3 «one→r1» = "dot one slash"; private b5
«three#3» = "one one three" ("three small" is now the first); loopback b1 «card» = "network card", «cable#2» = "the
cable, or beyond". Earlier ones still hold (borrow count = "can count"; borrow ninety-two#3 = the segment; summarize
One#2 = row 2, four#2 = "a multiple of four"; boundaries only#2 and twenty-eight#2; scenarios two#6 = "just two";
not-clean four#3 = the last spoken network).

| scene | longest run (words) | scene | longest run (words) |
|---|---|---|---|
| open | 10 | classes | 11 |
| title | 5 (icons draw from frame 1) | cidr | 10 |
| map | 10 | summarize | 11 |
| plan | 10 | not-clean | 11 |
| why-split | 10 | private | 11 |
| borrow | 10 | apipa | 10 |
| two-questions | 11 | loopback | 11 |
| vlsm-why | 11 | scenarios | 11 |
| vlsm-build | 11 | final | 11 |
| boundaries | 11 | next | 7 |
| | | homework | 10 |

Continuous motion that also covers runs (not counted by the script, so not relied on): the four bit patterns typing in
borrow b2, the comb drawing in boundaries b1, the waste grid hatching and the route lines scrolling in cidr b0–b1, the
address digits spinning in apipa b1, the broadcast rings in why-split and apipa, the class-plan moving bar.
Other motion rules: one main mover per beat; each scene's set drawn from its first frame (the empty tiles, the empty
bar, the ruler at 35%, the three-clinic triangle, the mini clinic, the tabs); in-scene stage changes on the beat's first
cue (borrow b6's table, two-questions b4's bars → strip, boundaries b3's second bar and b6's lot, private b2's table,
loopback b3's two halves, scenarios' tab changes); every transition dissolves; no camera moves. Never a ✕ and a ✓ on one
object at once (the /23 line's ✕ is replaced by the "bug found" ✓ in summarize b7; the tablet's red address is replaced,
not ticked over).

## Pronunciation watch-list (phonemize every one IN CONTEXT before recording; add SPOKEN fixes only after checking)
Part 1's plan holds the shared subnetting list (h, b, slash numbers, "two to the h"); these are the words this part adds
or leans on. Proposed SPOKEN replacements (audio only; the subtitle keeps the on-screen form):
- Letter names read as the article (the 1.5 lesson): "class A" / "Class A" / "class A's" → "class eh" / "class eh's";
  "Host A" / "Host A's" → "host eh" / "host eh's"; "class A." (sentence end, classes b1 / b6); "A is huge" and (v2)
  "A was slash eight" (classes b4, a bare "A" at a sentence start); "class A, B or C" does not occur in SAY. The
  existing rule `(PC|computer|Staff|Exam|switch|port) A` doesn't cover these: add `\b([Cc]lass|Host) A\b` → `\1 eh`,
  `\bA is huge\b` → `eh is huge` and `\bA was\b` → `eh was`, then check each in context.
- **Bit labels (v2, classes b1 and b5):** "Starts with zero", "Starts one, zero", "One, one, zero", "One, one, one,
  zero", "one, one, one, one, four ones", and the chant "Zero. One, zero. One, one, zero. One, one, one, zero. Then all
  ones." Phonemize each IN ITS SENTENCE: "one, zero" must never come out as "ten" or "one-oh", and each comma should give
  a short pause (a longer one is fine). If the model runs "one one zero" together, keep the commas and add a SPOKEN fix
  with a period-free pause mark the generator honours (check generate.py), never change the subtitle.
- Acronyms: "APIPA" (→ "ay-pippa", check; the common spoken form), "RFC1918" (→ "R F C nineteen eighteen"), "CIDR" (→
  "cider"), "VLSM" (→ "V L S M"), "NAT" (existing "nat"), "DHCP", "ARP" (existing), "OSPF" (→ "O S P F"), "IP" in
  "automatic private IP addressing", "TCP/IP" (existing), "HQ" (→ "H Q", from 1.6), "R1's", "DNS", "IPv4" (existing
  "I P version four" in "IPv4 link-local addressing").
- Names: "BookingWeb" (→ "booking web"), "FrontDesk" (→ "front desk"), "Records'", "Loopback zero" (spoken form; the
  screen shows Loopback0), "localhost" (→ "local host"), "Microsoft", "Dana", "Brightwater".
- Number words (check each reads as written; the 1.3 lesson): "one seventy-two", "one sixty-eight", "one ninety-two",
  "two fifty-five", "two fifty-four", "two fifty-six", "one twenty-eight", "one twenty-seven", "two twenty-four", "two
  twenty-three", "two twenty-seven", "two twenty-eight", "one oh five", "two oh three dot zero dot one one three dot
  one", "one sixty-nine", "nineteen ninety-three", "sixteen point seven
  million", "four point three billion", "eighty-eighty" (→ check; else "eighty eighty"), "two to the sixth", "two to the
  seventh", "two to the b", "two to the h" (h → "aitch"; Part 1 sets the rule), the bit labels (see "Bit labels" above), "slash
  twelve", "slash ten", "slash four", "sixty-five thousand" (classes b4 now says it without the "five hundred
  thirty-four"; private b2 still says "sixty-five thousand five hundred thirty-six").
- Words: "imaging" (boundaries b8, homework b2), "subnetting", "supernetting", "summarization", "summarizing", "inter-domain", "carrier-grade", "link-local",
  "multicast", "experimental", "boundary", "boundaries", "three-clinic", "exam-room", "four-to-five", "zero-to-three",
  "four-to-seven", "class-C-sized" (not in SAY; dropped), "self-assigned", "right-sized", "look-alikes"; v2 additions:
  "Wi-Fi" (why-split b2, → "why-fye" if needed), "card terminal", "on paper", "smallest block", "longest single
  prefix", "two twenty-four dot zero dot zero dot zero, slash four", "one seventy-two dot sixteen dot forty" (open b0,
  vlsm-build b0).

## Component changes (shared components; every chapter's frames that use them must be re-checked)
Every change shared by the three parts is specified ONCE in Part 1's "Component changes" (CC1–CC8); this part uses:
- **CC1 · lessons.js PATHS `also`** (the block in "Class plan rows"): one row "Read pages 5–10 + 12".
- **CC2 · class-plan `doneSummary` + `laterSummary`** (plan scene): "✓ Part 1 · pages 1–4" and "Then: video 3 · pages
  11 + 13 · quiz", one line each on both layouts (this draft's C4; Part 1's v1 `foldLabs` / explicit heights dropped).
- **CC4 · part-map `wrapItems`** (map and next scenes; this draft's C6) and the existing one-part `recap`.
- **CC5 · np-1-2 `Glyph` kinds** this part adds (v2, per shared request R5, motion S8): `router` (a circle with four
  arrows) and `mask` (a small "/n" tag) for the homework's rowGlyphs, `printer` (scenarios b1), `cardreader` (a small
  card-payment reader, why-split b2; v1.1 called it `terminal`). `code` is dropped: loopback b2 uses the existing
  StoryGlyph `prompt`; ParkingLot's cars are the existing StoryGlyph `car`. Adding kinds changes no existing frame.
- **Shared merges Part 2 asked for (v2, motion S9; scratchpad l17/shared-requests-p2.md):** R1 a class-plan homework
  notes line (homework b3), R2 AddrGrid absorbs WasteGrid (cidr), R3 LookAlikes absorbs PairList (final b2), R4
  StepList draws the vlsm-why method card, R6 one meaning of BlockLine `at.y`. All six accepted (R1 became CC9
  `footNote`).
- **CC9 · class-plan homework `footNote`** (Part 1's, from R1): homework b3's notes line.
- **CC6 · classPlan() short lab name ends at the first "?"** (this draft's C3: Lab 20 reads "What Kind of Address Is
  That?"; the per-scene `labName` option is not needed).
Part-2-only changes (stay here):
- **C2 · title-icons `pLines`**: explicit phone title lines (an array, 2–3 lines, drawn at 44 units when 3 lines). Needed
  because "Carving, Combining, and Special Addresses" can't be broken into three lines of ≤ 16 characters, and
  `titleLines` would silently drop the last word (`slice(0, 3)` of a 4-line wrap). Without `pLines`, nothing changes.
- **C7 · Whiteboard deck WB_DECK_17B** (np-1-5 Whiteboard with the 1.6 `deck` prop): four new cards, the tablet glyph
  (Glyph `tablet`) in card 3's corner and a tiny "HQ" chip in card 2's, as card `photo`-style extras; no shared change
  beyond what 1.6 added.
- No change to KIT `TicketCard` (CC8 holds): loopback's tickets are the Part-2-only TicketRows drawing (v2, motion M27).

## New components (build risk and what each reuses)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| AddrTiles (shared, np-1-7.js; spec in Part 1) | open, borrow, classes b7, private b3, scenarios | Low | four tiles + pill + mask line; the split tile (a vertical rule at the bit position) is the only fiddly part |
| BitCells + MaskLine (shared; this draft's OctetRow) | borrow, vlsm-why b1, classes | Low–medium | `big8` / `row8` with x, y, cell; places, the sliding line, the borrowed range, brackets |
| AndLadder bits (shared; this draft's BitStack) | summarize, not-clean | Medium | N labelled rows, a moving divider with brackets, ghost rows (amber), per-row ✕ |
| BlockLine (shared) | open, borrow, two-questions, vlsm-build, boundaries, classes (ClassRuler), not-clean, private (second octet), scenarios | **High** | the workhorse: horizontal AND phone-vertical layouts, segments with draw progress, lanes and leaders for narrow segments, combs, flags, dropping chips; lint every state (the four-segment plan + free on both layouts, the smallest-first bar with its hole, the 8-segment /27 bar on a phone, the class ruler's D and E lanes) before any scene uses it |
| DotNet | why-split | Medium | a dot grid that regroups into four clusters (positions blend), rings clipped to a cluster |
| PowLadder, BitStrip (shared; this draft's HLadder) | two-questions | Low | the "smallest power that fits" table; 32 boxes with a sliding divider |
| ParkingLot | boundaries b6–b7 | Medium | a cross-fade from the bar (same geometry), kerbs at the segment edges, car glyphs, one section sliding |
| AddrGrid as the waste grid (shared, per R2) | cidr | Low | 10 × 10 cells, fill / hatch / spare counts, redraw at 98 |
| TicketRows | loopback b5–b6 | Low | three outlined rows with a number, typed lines (one may be red: a real fault) and a stamp pill |
| LoopPC | loopback | Low | a PC, a three-row stack (KIT MiniStack), a looping packet, a dimmed NIC + cable |
| RoomPlan | scenarios b6–b7 | Low–medium | a small floor plan (rooms, switches, uplink, closet) with per-part glows and tags |
| LookAlikes `lines` (shared, per R3) | final | Low | glyph + two-line pairs on desktop, one line on phones, halves typing on cues |
| `carve-open` | open | Medium | AddrTiles → BlockLine attempts (ghost cards riding segments, overflow hatch) → the Whiteboard morph (as 1.5/1.6's opens) |
| `borrow-bits` | borrow | Medium | tiles typing as spoken, the tile dropping into a BitCells row, the pattern list in step with the borrowed cells, the bar + table |
| `size-two` | two-questions | Low–medium | two question cards with ladders, two bars → one BitStrip |
| `vlsm-why` | vlsm-why | Low | need cards with to-scale bars, two small BitCells rows, the StepList method card |
| `vlsm-build` | vlsm-build | **Medium-high** | the payoff: BlockLine (desktop horizontal + RowTable; phone vertical with row text) filling row by row, the ladder chips, the LabStrip over a dimmed lower bar on phones |
| `vlsm-bound` | boundaries | Medium | combs, a second bar with the hole, the lot cross-fade and back (phone: vertical bar → horizontal lot → vertical bar), the imaging candidate |
| `class-bits` | classes | Medium | BitCells row typing leading bits, the ClassRuler with five segments (desktop D / E bits above the scale, their info end-anchored at x 920), per-class info lanes (desktop) vs a 5-row table with the bits column (phone), the ★ chant lighting patterns, address chips in two alternating lanes, AddrTiles for the trap |
| `cidr-why` | cidr | Low–medium | pills → waste grid (AddrGrid) → route LogLines (grid faded) → slider |
| `sum-four` | summarize | Medium | SiteBox triangle (smaller than 1.6), LAN chips, HQ's LogLines line retyping, AndLadder with brackets and ghost rows, LabStrip |
| `sum-messy` | not-clean | Low–medium | AndLadder retyped, a 0–8 BlockLine with block outlines, a route card |
| `rfc1918` | private | Medium | the horizon picture (cloud, edge, clinic, NAT rewrite), RowTables, a second-octet BlockLine with dropping chips, the label table |
| `apipa` | apipa | Medium | LanMap `center` (Part 1's), broadcast rings, digit spin, a hull, the checklist lighting map parts, the LabStrip |
| `loopback` | loopback | Low–medium | LoopPC, a terminal / browser card, two halves (address vs interface), three TicketRows |
| `scenario-three` | scenarios | Medium | tabs; the plan bar with dropping candidate chips (phone `window: [128, 256]`); host cards + a 0–8 third-octet bar; the RoomPlan |
| `carve-final` | final | Low | Whiteboard answers + LookAlikes |

Suggested build order: the shared np-1-7.js components come first, built and frozen from Part 1's spec (BlockLine's
segs / vertical / comb / candidate / split states linted here on both layouts before any scene); then the Part-2-only
drawings → open … classes (`np-1-7c.js`) → cidr … final (`np-1-7d.js`).

## For the build (checks the plan can't settle)
1. **Shared components: settled at reconciliation (v1.1).** OctetRow = BitCells (`row8` / `big8`) + MaskLine; BitStack
   = AndLadder `bits` with N rows; HLadder = PowLadder; BlockLine is one spec with every state this part uses (`segs`,
   `orient: 'v'`, `range`, lanes, `comb`, `flags`, `split`, `candidate`); AddrTiles is shared (Part 3's mask boxes use
   it too) and is not AddressCard; apipa uses LanMap's `center` layout. All in Part 1's "Shared components (np-1-7.js)
   — reconciled". Part 1's solve b6 ends on the clinic's /24 cut into four dashed /26 blocks; borrow b4 builds the same
   four /26s for real on the same BlockLine look (a callback a learner can recognise; no cross-video dissolve).
2. **The map's Part 2 items are in teaching order** (decided): "Subnetting · VLSM · Classes · Summarization · Private
   and public · APIPA and loopback", in CHAPTER_1_7_MAP and in all three map scenes.
3. **PATHS and the intro summaries are decided** (Part 1's CC1, CC2): the heights above are final.
4. **Subtitle chunks** (checked on the plan, v2): the real `phraseChunks` (copied from LessonAnims.js into scratchpad
   l17b/pc.mjs, run by l17b/chunks2.mjs, which also flags a power split as "two | to the …" and a chunk ending on "dot")
   splits every SAY within its budget (desktop 9 words / 90 characters, phone 8 / 72; the longest phone phrase is 72
   characters, no spoken address or power split; the class bit labels come out one pattern per subtitle). Re-run it
   after any narration change.
5. **Phone geometry to lint first:** the vertical BlockLine with all five rows (vlsm-build b5) and the LabStrip over its
   lower rows (b6); boundaries b3–b5 with two vertical bars side by side (x 34–82 and x 298–346, rows shortened) and
   b6–b7's horizontal lot; the ClassRuler with letters only and the 5-row table (y 384–564); the 8-segment /27 bar
   (two-questions b4, 60 units per segment, label "30" inside) and the two question cards' bottoms (b1, b3: CHECK); the
   scenarios plan bar in its 128–256 window (at x 120–510, the "Staff …" stub left of it); the three-part map's "+ 3
   scenarios" tag at (270, 446). Desktop: BlockLine PlanBar `segs` + `window` + `candidate` together (boundaries b8–b9's
   [192, 256] zoom; motion S16, the same case as Part 3 p10).
8. **Chapter / lab text this video relies on** (Part 1's alignment list): A7 (Lab 21's imaging room says 12 devices,
   as boundaries b8 does), A10 (Lab 22's description "too-long /23"), A11 (page 7's "longest single prefix"), A2, A12:
   all APPLIED in the repo (SME confirmation round checked them live). Re-check they are still there at build time.
9. **Shared requests** (scratchpad l17/shared-requests-p2.md, R1–R6): all six ACCEPTED by Part 1's editor (R1 = CC9
   `footNote`; R2 AddrGrid `kind: 'cell'`; R3 LookAlikes `layout: 'lines'`; R4 StepList (its text-typing prop is `p`, not
   v2's `pt`; numbers with `numStyle: 'dot'`); R5 CC5 kinds; R6 `at.y`). Build from Part 1's spec; the fallbacks are void.
6. **Packet Tracer's APIPA message** ("DHCP failed. APIPA is being used.") is the lab's; the video shows only the address
   box, so no PT string is copied.
7. **Settled by the files:** the router takes the first usable address (Lab 21 steps 1–3: .1, .129, .193); the tablet
   gets 192.168.10.100 (Lab 20 step 3); HQ's route line "S 10.1.0.0/22 via 172.16.1.2" (Lab 22 step 3); R1's Loopback0
   was added for the syslog test in chapter 1.4's labs (Lab 20 step 4).

## Self-check against the build rules (DRAFT v1, re-run for v1.1 and v2)
| Rule (docs/video-build-standard.md) | Result |
|---|---|
| Every major idea: what → how → Brightwater example → second example → why | PASS: subnetting (why-split → borrow on 192.168.10.0/24 → the two questions → trade-off), VLSM (vlsm-why → the new building → smallest first + analogy), classes (bits → ranges → clinic addresses → trap), CIDR (problem → /21 → North's /22 → the 10.1.1–4 group → the internet table), private (why → ranges → the 172 trap → doc / CGNAT → the clinic's labels), APIPA (story → mechanism → symptom → checks → Lab 20), loopback (mechanism → test → dev use → interface vs address → tickets), scenarios (three) |
| Teacher voice: first person, mix-up named first, memorize vs can wait, check-ins, ~3 guesses answered next beat | PASS (Predicts section): 3 guesses with three different praise lines; 9 named mix-ups; one ★ memorize aid + 6 pins; two "can wait" lines; 6 check-ins; half-time line |
| Class framing: part-map, class-plan intro, class-plan homework with lab number / name / file / time and what's next | PASS: map (current 1, Part 1 ✓ with recap chips), plan (done summary, labs with files and times, later summary), next (map closing), homework (labs, files, times, evenings, next class) |
| Facts match the chapter and labs; Brightwater addresses from the labs | PASS: every number checked by script (Addresses and names; re-run v2, see Review log); the deliberate differences listed (Chapter text alignment → Part 1's V2–V4, V8); v2 fixed the SME's one WRONG (not-clean b2) and every IMPRECISE line for this part, and the chapter / lab edits that must ship with it are For the build 8 |
| Everything said is drawn; nothing before its word; payoffs shown | PASS by construction (every SAY claim has a SHOW event on its word); the cold open's promise is the hatched free end in vlsm-build b5 and the board in final |
| Sequences finish inside their beat | PASS: the patterns (2.8 s), the /26 rows (1.8 s), the comb (0.8 s), segment draws ≤ 1.2 s all start on early words |
| One mover at a time; set from frame 1; no 6 s stillness | PASS: ≤ 11 words between events in every scene (script) |
| Red = fault only; amber = changes; no layer colours | PASS (Conventions list) |
| Phone first: labels ≥ 19, no 32-bit rows, no empty half-screens, nothing off the edge | PASS on paper after v2: every phone collision the phone and motion reviews found is fixed in its beat (classes table, scenarios window, summarize / not-clean bands, apipa texts, private lanes, loopback tickets to y 624, the horizontal phone lot, the map tag, the homework rows); the longest phone strings measured (dock chip 362, opens line 362–388, Lab 21 row 394, row text ≤ 285 units); nothing below y 640; lint list in For the build 5 |
| Marks ≤ 3, never on animating lists | PASS: no teacher marks are planned; every emphasis is a drawn event. Marks may be added only after the stillness scan, under the mark rules |
| Cue keys unique per scene; sfx on keys; predicts answered aloud | PASS (script: 0 duplicates; chimes listed by key; G1–G3 answered in the next beat) |
| Homework hand-off: lab rows with time + file, buttons, pointers when the idea is taught | PASS: rows from `classPlan()` (Open Lab buttons on the end screen), pointers at vlsm-build b6, boundaries b8–b9, summarize b4 / b7, apipa b5; each lab described as it really is (the /30 on paper, the wrong mask set on purpose, one route for four networks) |

## Review log
**DRAFT v1 (2026-12-18).** Written from the chapter (ch-1-7.js pages 5–10 and 12, plus pages 1–4 for what Part 1
hands over), its practice file (5 pretest, 27 checks, 28 quiz), objective 1.7's 10 leaf bullets, Labs 20–22 (titles,
durations, start and save files verified in network-plus-guide.js), docs/network-plus-video-plan.md's 1.7 section, the
1.6 and 1.4 plans and docs/video-review-panel.md. Static self-check: plancheck clean (every cue found at its intended
occurrence, 0 duplicate keys, 0 order problems, longest run ≤ 11 words in every scene; 4,574 words, 116 beats, 21
scenes); every quiz, check and pretest item on this part's pages mapped to a beat; all ten leaf bullets taught; every
address and number checked with Python's ipaddress (scratchpad l17b/checks.py). Not yet reviewed by the panel.

**Reconciliation (v1.1, 2026-12-18)**, against Parts 1 and 3 (Part 1's reconciliation decisions 1–11). Narration touched: borrow
b2 ("Two bits can count from zero up to three: four patterns…", reconciliation decision 11: no binary read digit by digit), classes b1
("If the first bit is zero… One, then zero… Two ones, then zero…") and b5 ("gain a one each time, before the zero"),
summarize b2 ("Zero is all zeros. One has only the one bit on…"), the NEW boundaries b8 (Lab 21's imaging room placed at
.240/28 with the boundary rule, reconciliation decision 7), homework b2 ("Its last step fits the imaging room into the free space, at
dot two forty, just as we did today", replacing the page-eleven pointer). Cue keys of map b1 and next b0 renamed to the
new item order (no narration change). Other changes: status DRAFT v1.1; shared drawings replaced by Part 1's one spec
(OctetRow → BitCells + MaskLine, BitStack → AndLadder bits, HLadder → PowLadder; BitStrip and AddrTiles now shared; the
apipa mini clinic is LanMap `center`); scene files np-1-7c.js / np-1-7d.js; map items in teaching order with
`wrapItems` and a minutesCue on "class"; the plan's lab short name from classPlan() (no `labName`), summaries per
Part 1's CC2; the PATHS block (identical in all three files) replaces the two-row fallback; Component changes point at
Part 1's CC1–CC6; "Chapter text alignment" now points at Part 1's A1–A9 / V1–V8; host cells are OPEN, dashed = empty
slot (one convention for all parts); Q26 mapped to boundaries b8; Length, Scenes, Motion plan check re-counted
(plancheck: 0 problems; phraseChunks on every SAY: 0 phone chunks over 72 characters).

**DRAFT v2 (2026-12-18): all five plan reviews applied** (/tmp/lesson-review/plan-1-7/review-{sme,teacher,beginner,
motion,phone}.md, all graded GOOD). Counts after v2: 4,806 words, 21 scenes, 120 beats (+3: borrow b5, boundaries b9,
not-clean b3), ≈ 27.5 min at 175 wpm; plancheck: every cue found, 0 duplicate keys, 0 order problems, longest run ≤ 11
words in every scene; the real phraseChunks on all 120 SAYs: 0 phone chunks over 72 (longest 72), 0 powers split, 0
spoken addresses split; every new number re-checked with Python ipaddress (224.0.0.0/4 = 224–239; /21 is the LONGEST
prefix that covers 10.1.1–10.1.4 and /20 covers them too; 10.1.2.0/23 is aligned; 240 = 15 × 16; 64, 32 and 4 divide 128;
the pattern starts 0 / 64 / 128 / 192; the l17b/checks.py run still passes). Shared needs filed as R1–R6 in scratchpad
l17/shared-requests-p2.md (each with a Part-2-only fallback).

MUST-FIX, by reviewer:
- **SME M1** not-clean b2 "shortest single prefix" (WRONG) → "The longest single prefix that still covers them, the
  smallest block, is slash twenty-one" (cue «longest», new «smallest»); chapter A11 in Part 1's list.
- **Teacher M1** the new building's block never spoken → open b0 says "one seventy-two dot sixteen dot forty dot zero,
  slash twenty-four", the tiles type octet by octet on the spoken words (t172 / sixteen / forty / t0 / twenty-four);
  vlsm-build b0 opens "Let's carve one seventy-two dot sixteen dot forty together" («forty→pre0»; «one#3→h101»).
- **Beginner MUST 3** = SME M1 (same fix). **Beginner MUST 5** (Lab 21 still says "about 10 devices") → For the build 8:
  A7 ships in the same commit (Part 1's alignment list owns the text).
- **Motion M2** (`at.y` read two ways) → Conventions "BlockLine positions" + shared request R6. **M11** (rowDesc ignored
  with pagesDesc) → homework pagesDesc carries "p12 scenarios" and "~45 min" as parts in spoken order, no rowDesc on the
  pages row. **M20** borrow / classes BitCells overruns → desktop borrow x 120 (formula lane at x 690), phone `big8` x
  41 in both. **M21** summarize → phone cells 40 from x 150, desktop tag line + result chip fade on b4 on both layouts,
  b7's /23 label in the tag-line slot, b8's rule lines in HQ's route card (phone: top-lane chips). **M22** apipa
  LabStrip x 40–560 (the address box stays visible), pool chip end-anchored (250, 366). **M23** classes desktop: A–C bit
  tags inside, D / E bits above the scale, D / E info end-anchored at 920, b6 chips in two alternating lanes. **M24**
  private b2 clinic chip under row 3, b4 chips on leaders at y 492. **M25** boundaries: no separate scale, flags carry the
  numbers, "largest first" at (60, 116). **M26** phone parking lot horizontal (x 24–516). **M27** loopback tickets →
  Part-2-only TicketRows (TicketCard / CC8 unchanged), desktop three full-width rows. **M28** open b1 building tag above
  the building (150, 54).
- **Phone M6** classes phone: letters only on the ruler, the bits in a 5-row table (y 384–564), extra chips in the top
  lane. **M7** scenarios phone `window: [128, 256]` + left stub, ✕ tags in two lanes, one "169.254 × 4" room tag.
  **M8** summarize / not-clean phone bands (chips 158 / 184, headers 236, rows 250–440, route card 556–632, 0–8 bar
  476–512, counter after the card dims). **M9** apipa phone: stamp and ghost label on two lines, sub at y 506 / 532, pool
  chip (110, 452). **M10a** homework pages row (as motion M11). **M11** map tag at (270, 446) inside the open card (desktop
  (480, 506)). **M12** loopback tickets end at y 624. **M15** private phone: counter (270, 350), "256 − 240 = 16" at y
  410, bar 434–470, chip lane y 540, b5's second table from y 130. **M16** subtitles: Part 2 already passed; every changed
  SAY re-run, and apipa b5 got a comma so "dot | one hundred" no longer splits.

SHOULD-FIX applied:
- SME: **S3** loopback b1 "its TCP/IP software is fine … the card, the cable, or beyond"; **S4** plan b1 / homework b2
  "reaches (all) four (of North's) networks with one route", labDesc "One route, four networks" (and summarize b4 "one
  route covers them all"); **S5** vlsm-build b6 "with the link kept on paper" (+ «paper» event); **S6** homework b2 "a
  wrong mask you set on purpose"; **S8** open b1 "devices"; **S9** boundaries b2 tag "64, 32 and 4 each divide 128";
  **S10** boundaries b5 "one piece at the end"; **S14** quiz map Q26 → Q28 (and Part 3's items Q23–Q27).
- Teacher: **S1** classes b1 labels with commas + b5 chant (the decided exception to decision 11); **S2** = SME S8; **S6**
  borrow b0 "split it on paper. The real clinic stays one block."; **S7** NEW borrow b5 "Why those four numbers?" (the
  borrowed bits are the 128 and 64 bits, said by place value); **S8** two-questions b4 "the same eight host bits" (BitStrip
  shows 24 filled + "8 host bits = b + h"); **S9** classes b4 "You don't need their exact host counts" before the numbers;
  **S10** boundaries b8 split into b8 (size) + b9 (place, + "The next multiple is two forty"); **S11** summarize b3 says
  where the six comes from (+ «third», «change»); **S12** not-clean b3 "Two is a multiple of two…" (b2 split into b2 /
  b3); NICE why-split b2 "the front desk's card terminal and the guest Wi-Fi".
- Beginner: **S6** open b5 "a separate route for every one"; **S7** private b4 "the last range is only one ninety-two dot
  one sixty-eight … already public"; **S8** classes b0 "the modern system we'll meet next"; **S9** = teacher S8; **S10**
  classes b2 "four fixed bits … slash four" (+ check compare mapping); **S12** = SME S6; **S13** private b5 "three small
  documentation ranges" (cue «three#3→r1ip»).
- Motion: **S5** homework notes line → shared request R1 (fallback named), phone Lab 21 via rowDesc p "VLSM plan" +
  descAppend "· imaging at .240"; **S7** map "3 tools ✓" dropped; **S8** glyphs: `cardreader` (was `terminal`), StoryGlyph
  `prompt` (was `code`), StoryGlyph `car` (R5); **S9** merges AddrGrid ⊇ WasteGrid (R2), LookAlikes ⊇ PairList (R3),
  StepList for the method card (R4), LoopPC on KIT MiniStack; **S20** open b4 tags at a 30 pitch; **S21** map tag;
  **S22** vlsm-why: to-scale bars INSIDE fixed cards instead of floored card widths (floored widths would not be to scale,
  the 1.6 "rulers out of proportion" lesson); the fake sort shuffle → "already largest first" ✓; **S23** two-questions:
  cards 20 taller and the result + mask UNDER the ladder (a slot right of the ladder is narrower than the 180-unit mask
  once the ladder's "too few" tags sit there); **S24** cidr grid fades under the route card; **S25** private "192.168.x"
  chips, horizon fades to 0, phone "256 − 240" line; **S26** loopback b1 neutral ✕; **S27** apipa ghost label / sub;
  **S28** final LookAlikes two lines per pair on desktop; **S29** scenarios phone b0 line, b3 cards 140 / 182 + pill 222;
  **S30** the phone horizontal plan bar keeps the segment names; per-scene: vlsm-build phone LabStrip sub, summarize
  LabStrip sub, not-clean b4 fades the ladder before the SiteBoxes, classes phone host counts in the table.
- Phone: borrow ("4 patterns" in the top lane, "Broadcast" spelled out, list / formula y), vlsm-why b1 row y's,
  vlsm-build b2–b3 phone counts, boundaries b4 hole text on two lines, cidr phone comparison + slots, open b4, the
  plan / homework tablet row glyph dropped (it sat on Lab 20's long label), homework notes wording.

Where reviewers differed (the choice that serves a beginner on a phone): open b4 tag pitch → motion's 30 units (phone's
26 still touches); apipa phone sub → phone's y 506 / 532 (motion's 560 / 590 sits in the checklist band that starts at
540); summarize phone cells → motion's 40 × 40 from x 150 (the phone review's 44-unit cells add up to x 540); not-clean
b2 → both wordings ("longest single prefix", the exam's term, plus "the smallest block", the beginner's).

SHOULD-FIX / NICE skipped: teacher's optional borrow b2 bit labels (said in a row, four two-bit labels blur by ear; the
decimal count plus the new borrow b5 place values carry it); beginner S8's map b1 "CIDR" (a map preview list, like
"VLSM" there; classes b0 now gives the meaning before cidr b2 expands it); SME's optional why-split "broadcast area"
nuance (correct as CompTIA says it; chapter 2.2 makes it exact); motion S10 (split BlockLine / AndLadder) and the BlockLine
spec items (M3, M14, M29) are Part 1's shared spec; teacher NICE "vary look-alike wording" is Part 3's.

Still open for the build (v2): the two-questions phone card bottoms (CHECK in the first preview), Part 1's answers to R1–R6,
and the pronunciation of the comma bit labels (phonemize in context).

**Confirmation round + v3 (2026-12-18).** Verdicts (/tmp/lesson-review/plan-1-7/confirm-*.md): **SME** APPROVE WITH
CHANGES (doc-only items; every number re-checked correct), **master teacher** APPROVE WITH CHANGES, **blind beginner**
APPROVE (55 / 55, Q55 now taught outright), **motion designer** APPROVE WITH CHANGES, **phone learner** APPROVE WITH
CHANGES. Nothing structural. After v3: 4,833 words, 21 scenes, 120 beats, ≈ 27.6 min at 175 wpm; plancheck 0 problems,
longest run ≤ 11 in every scene; chunks2.mjs on all 120 SAYs: 0 phone chunks over 72 (longest 72), 0 powers or
addresses split; changed numbers re-checked with ipaddress (198.51.100.10 and 203.0.113.1 in documentation /24s,
.224/28 overlaps .224/30, the [192, 256] zoom at 13.1 units per address: 224 → x 480, 228 → 532.5, 240 → 690; the
phone scenarios window at 3.05 per address: .150 → 187, .191 → 312, .200 → 339).

Required items → what changed:
- **Teacher 1** borrow b5: "With neither on, the subnet starts at zero." + «neither→p00» (both borrowed cells stay
  dark, "00" over .0 glows). **Teacher 2** vlsm-build b6: "…in Lab twenty-one. The link stays on paper, and the router
  takes the first address in each subnet." (Teacher 3 is Part 3's.)
- **SME 2** Addresses "The imaging room": quiz Q26 → Q28, and A7 recorded as applied; quiz-map row "Check
  apipa-loopback 2" quotes the v2 sentence; classes b2's note now cites the compare check's matching item, not "quiz item
  55". For the build 8 says A2, A7, A10, A11, A12 are live. (SME 1, 3, 4 are Parts 1 and 3.)
- **Motion N5** summarize b6 «one→turn» fades b5's shortcut card (phone: the route card returns), b8 «opposite» clears
  b7's bracket and "/23 = …" label. **N6** private b3: desktop second-octet bar `labels: 'none'`, edge tags "172.16" /
  "172.31" above the strip at y 412 (b4's chips own y 492). **N7** boundaries b8–b9: desktop eases to `window: [192,
  256]` with a "… .192" stub (the same zoom as Part 3 p10), need chip and candidate tags in the rule lane (480, 92),
  comb numbers at x 480 / 690 / 900 with "240 = 15 × 16", "Link /30" in lane 2, ".240–.255" and "12 free" inside their
  segments; phone rows 580 / 606 / 632. **N10** open b0: no prefix label; the whole-bar segment's label retypes
  "172.16.40.0 – .255" on «forty» and ends "· 256 addresses" on «twenty-four». **N11** borrow b2 "4 patterns" at (500,
  340). **N17** not-clean b2 tag at (710, 352). (N1–N4, N8, N9, N12–N16 are Parts 1 and 3; Part 1's v3 shared-spec
  changes (octetLabel default, LanMap mini ghost slot, CC3 phone top, the top-lane convention) touch nothing in Part 2:
  no Part 2 scene sets `octetLabel`, uses LanMap `mini` or a labPanel, and every Part 2 top-lane chip already follows
  "takes the lane for 2.5 s, the dock chip fades out and back".)
- **Phone N8** two-questions: no row tags on phones. **N9** private b1: b0's counter and glyph row fade on «RFC1918».
  **N10** scenarios phone `at` x 120–510 with the "Staff …" stub at x 34–110. **N11** = motion N7's phone rows (both
  reviewers gave 580 / 606 / 632, so no choice was needed), comb ticks without numbers on phones. **N12** "broadcast"
  spelled out in every phone row text (vlsm-build b1–b4, boundaries b7, scenarios b5). **N13** cidr b2: the A / B pills
  fade on «CIDR» on phones, sub (270, 108), "1993" (270, 134), slider at y 170; desktop sub start-anchored (530, 82),
  "1993" end-anchored (430, 82). **N14** borrow b5 "The two borrowed bits: the one twenty-eight bit…" and private b6
  "FrontDesk is in one ninety-two dot one sixty-eight: private, and class C." (no subtitle ends on "the").

Optional items applied (cheap, a learner would notice): teacher's boundaries b9 wording from Part 3 p10 b3 ("The slash
twenty-eight that holds it really starts at two twenty-four, and that overlaps the link", + «holds», «twenty-four»
events); SME O2 not-clean b2 "networks that wouldn't be North's" (cue «wouldn't», tag "not North's"); beginner's
WebHost in private b5 ("R1's internet side is … and WebHost is one ninety-eight dot fifty-one dot one hundred dot
ten", + «WebHost→wh5» chip; «hundred» → «hundred#2→cg»; the split also removed v2's two-word subtitle "like R1's");
motion S4 (open b4 third tag at (480, 248)), S5 (vlsm-why trap tag (480, 370)), S11 (classes chip 3 centred x 730),
S12 (cidr b3 grid fades on desktop too), S16 (lint case in For the build 5), C3 (Records' service tag above its icon,
desktop (300, 346), phone (96, 346) left of the SW1 → Records link). Shared requests R1–R6: all accepted by Part 1
(R1 = CC9 `footNote`); references updated, fallbacks removed.
Skipped: motion C2 (boundaries ".0" flag vs "largest first") stays a lint CHECK on «boundary»'s first frame, as the
reviewer framed it; the two-questions phone card bottoms remain a first-preview CHECK.

**APPROVED 2026-12-18** (v3) by the five-reviewer plan panel's confirmation round.
