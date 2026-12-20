# Network+ 2.1 Routing Technologies — Part 1 "How routers learn routes" — video plan

Status: APPROVED 2026-12-19 (v3: confirmation round applied) · Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-1-8.md
(APPROVED v3, the newest two-part plan: format, depth, shared sections), docs/video-plans/network-plus-1-8b.md (how a
sibling part refers to the shared sections), docs/video-plans/network-plus-1-7.md and docs/video-plans/network-plus-1-4.md
(1.4 has this chapter's exact path shape: video → pages → one lab → video → pages → two labs → quiz). Every lesson in
docs/video-review-panel.md, including "Chapter 1.8 (Phase 227)", is applied up front ("Lessons applied").

Chapter 2.1 is **two videos** (shared decision, PLANNER_BRIEF): Part 1 "How routers learn routes" (this file, pages 1–6:
routing-basics, static-routing, dynamic-routing, ospf, eigrp, bgp) and Part 2 "Choosing, translating, and sharing the
gateway" (docs/video-plans/network-plus-2-1b.md, pages 7–11: route-selection, nat-pat, fhrp, subinterfaces, compare).
**This file also holds the sections both parts share:** the two-part chapter map (`CHAPTER_2_1_MAP`), the full learning
path (lessons.js `PATHS['2.1']`), the class-plan intro layout both parts use, the conventions, the chapter's
pronunciation watch-list, the ONE props spec of every drawing both parts use (`np-2-1.js`: ClinicRouters, RouteTable,
RouteLine, AdLadder), the component changes and the one list of proposed chapter and lab edits ("Shared sections for
both parts", "Shared components (np-2-1.js) — reconciled", "Component changes", "Chapter and lab alignment (both
parts)"), and the scene → file split of both parts ("Scenes → Files"). The two drafts were written at the same time
without contact; **v1.1 reconciled them into one plan** (Review log → "Reconciliation (v1.1)"): the map's Part 2 items in
teaching order, five scene files, one spec per shared drawing with Part 2's props in it, one alignment list, one colour
rule. "Notes for Part 2" records each decision as settled. **v2 applied all five plan reviews** (SME, master teacher,
blind beginner, motion designer, phone learner: /tmp/lesson-review/plan-2-1/review-*.md) to Part 1 and the shared
sections, and merged Part 2's v2 shared requests R10–R15 into the shared specs (Review log → "v2").

## Goals
- Objective 2.1 ("Explain characteristics of routing technologies.") has **12 official leaf bullets**
  (src/data/guides/network-plus/objectives.js line 83). **Part 1 teaches 4 of them fully and introduces a fifth**, all in
  the video (Coverage below), none left to the reading:
  - **Static routing** (static, floating; the cold open's static half);
  - Dynamic routing → **Open Shortest Path First (OSPF)** (ospf, cost, heal, areas), **Enhanced Interior Gateway Routing
    Protocol (EIGRP)** (eigrp, dual), **Border Gateway Protocol (BGP)** (bgp, bgp-bw);
  - Route selection → **Metric** is introduced here (the chapter maps it to route-selection AND dynamic-routing): what a
    metric is (route-line b3), each protocol's metric (families b7), OSPF's cost sums (cost, heal) and EIGRP's composite
    (eigrp b3); **Administrative distance** is introduced as "the router's trust ranking of route sources, lower wins,
    only between routes to the same prefix" (route-line b3–b4, floating b2–b3) with each protocol's value as a fact
    (static 1, OSPF 110, EIGRP 90 / 170, eBGP 20, iBGP 200, floating 250; collected on one ladder in final b3–b4);
    **Prefix length** is previewed in one sentence (table b3, route-line b4, homework1 b3) so Lab 26 step 3 is
    answerable. Part 2 owns route selection's three rules in order, the full AD table (connected 0, RIP 120, 255) and
    the other five bullets (NAT, PAT, FHRP, VIP, subinterfaces).
- The chapter's `supporting` topics on Part 1's pages, both taught: **the routing table and route sources** (table,
  sources, route-line) and **how dynamic routing protocols work; IGP vs EGP; distance vector vs link state** (dynamic,
  families).
- What Part 1 must make understood (each idea = what it is → how it works step by step → a Brightwater example → a
  second example or angle → why it matters, job + exam):
  - the routing table: destination prefixes, next hop or exit interface, hop by hop, "best matching entry" = the most
    specific (preview); the sorting office mapped and where it breaks (people write the rules; only the next hop);
  - route sources: C and L appear by themselves for every up/up interface with an address (R1's real table from Lab
    20), S and S* typed, O / D / B learned (D = DUAL, not "distance"); three places a route comes from;
  - reading one line field by field (`O 10.2.0.0/24 [110/2] via 172.16.2.2, 00:04:11, GigabitEthernet0/1`, the chapter's
    own line): code, destination, AD, metric, next hop, age, exit interface; AD ranks sources for the same prefix, metric
    ranks paths within one protocol (the chapter's compare table wording);
  - static routes: the three parts of `ip route`, AD 1 / metric 0, the default route 0.0.0.0/0 (least specific, used only
    when nothing more specific matches; R1's from Lab 5; North and South's from Lab 18), three strengths, three
    weaknesses, when to use them (small office, stub, backup, untrusted edge);
  - floating static: a second default with AD 250 (the backhoe callback, Lab 27's exact command), same prefix → AD
    decides → it waits; main interface down → it floats in; the twist: removed only when the router can tell (exit
    interface down), the dead router behind a working cable modem, IP SLA tracking;
  - dynamic routing: the four steps (neighbors, exchange, calculate, keep checking), convergence, the cost of hellos
    and updates (QUIZ 22's trap);
  - three ways to sort protocols: IGP vs EGP, distance vector (RIP: hop count, 15 / 16) vs link state vs path vector,
    each protocol's metric; directions vs a full map, mapped and where it breaks;
  - OSPF: open-standard link-state IGP; router ID (the lab's 1.1.1.1 / 2.2.2.2 / 3.3.3.3), hellos every 10 s to
    224.0.0.5, dead interval 40 s, DR / BDR, LSAs, Full, the link-state database, SPF (Dijkstra), O routes, changes →
    convergence; the order neighbors → LSAs → map → SPF (QUIZ 6);
  - OSPF cost: 100 Mbps ÷ bandwidth, minimum 1 (10 Mbps → 10, 100 Mbps → 1, 1 Gbps → 1), raising the reference (10 Gbps
    reference: 1 Gbps → 10, 10 Gbps → 1); the clinics: direct 1 + 1 = 2, through North 1 + 1 + 1 = 3; why the lab shows
    /32 (loopback LANs); the failure → [110/3] via 172.16.1.2 (the cold open's payoff, Lab 26 step 5); `ip ospf cost 10`
    → 10 + 1 = 11 vs 3 (Lab 26 step 6), each direction decided separately;
  - OSPF areas: area 0 backbone, ABR, area 0 alone for the clinics; wildcard masks (subtract from 255; 0 bit = must
    match, 1 bit = any): /30 → 0.0.0.3, /24 → 0.0.0.255, /27 → 0.0.0.31, North's /22 → 0.0.3.255 (Lab 26 step 2);
  - EIGRP: Cisco-created, later published (an informational RFC, never called an "open standard" in the video, so
    OSPF stays "the open standard"), almost only on Cisco (mixed vendors → OSPF);
    advanced distance vector ("hybrid"); hellos to 224.0.0.10; full tables once, then only changes; bandwidth + delay
    (slowest bandwidth, total delay, × 256); AD 90 internal / 170 external (redistributed);
  - DUAL: topology table, successor, feasible successor, the feasibility check (the neighbor's reported distance, its own metric, < this
    router's best total) and why it proves loop freedom; the chapter's numbers (130,816 / 156,160 / North reports
    128,256 → feasible successor); instant switchover vs OSPF's rerun; a path that FAILS the check (South reports
    130,816 = HQ's best, not less); unequal-cost load balancing with variance 2 (2 × 130,816 = 261,632 > 156,160);
  - BGP: the internet as autonomous systems with AS numbers; configured peers over TCP 179; announcing prefixes; the AS
    path (path vector) and its loop rule; policy, not speed; ~1 million prefixes, slow and stable; Brightwater today (no
    BGP: default + floating static), if it grew (own block + ASN, two providers, eBGP to both, inbound through either,
    outbound by policy), OSPF still inside; eBGP AD 20 / iBGP AD 200 and why iBGP ranks below the IGPs.
- Reading-only on Part 1's pages (named in the video at most, detail left to the page): **VRF** (page 1's note; not an
  objective bullet, not asked by any quiz item or check), IS-IS (page 3, one line), OSPF's IP protocol 89 and the DR's
  224.0.0.6 (page 4 table), EIGRP's IP protocol 88 (page 5 table), the "three protocols side by side" table's exact
  rows (page 6; final b5–b7 speaks every contrast in it), the "When to use static routes" table's wording (static b8
  says all four rows).
- Labs (network-plus-guide.js, chapter '2.1'): **Lab 26 follows this video** (shared learning path):
  - **Lab 26 "Let the Routers Talk: OSPF Across the Clinics"** (`ch2-1-let-the-routers-talk`, 55 min, intermediate,
    opens **brightwater-1-8-golden.pkt** (Lab 25's save, the last lab of chapter 1.8), saves
    **brightwater-2-1-ospf.pkt**; no later lab opens it). Everything it needs is taught here: reading HQ's hand-typed
    routes (step 1: static, sources), router IDs + network statements with wildcard masks (step 2: ospf b1, areas
    b3–b6), FULL / DR / BDR (step 2: ospf b4–b5), a static /24 and an OSPF /32 side by side (step 3: the longest-prefix
    preview in table b3, route-line b4, homework1 b3; cost b7 explains the /32), removing the statics (step 4), cutting
    HQ–South → [110/3] via 172.16.1.2 and the traceroute (step 5: heal b0–b4, with Lab 26's own "or 10.2.0.1 in some
    versions" hedge on hop 2), `ip ospf cost 10` → 11 vs 3 and each direction decided separately (step 6: heal b5–b6; the
    reference bandwidth for its document prompt: cost b3); step 3's trap (the static's AD 1 vs the /32) named in static b2
    ("for the same prefix") and homework1 b3 ("Your instinct will say the static…"); the save-a-copy-first of step 1
    (homework1 b3, note 2). Pointers: plan b1 and homework1 b1–b3 (spoken + rows), heal b6 (spoken + LabStrip).
  - Lab 27 ("Two Doors to the Internet") is pointed to once, in floating b5 ("You'll build exactly this in Lab
    twenty-seven, after next class": its floating static is Part 1's; v2, SME SHOULD 11: Lab 27 is homework after
    video 2), with a LabStrip; Lab 28 only in the class plan. Lab 15 ("The Backup Line", chapter 1.5) is named in
    floating b1 as the lab that cabled the backup line.

### Quiz map (every item on Part 1's pages → where this video teaches it)
Item numbers are positions in src/data/guides/network-plus/ch-2-1-practice.js (QUIZ 1–22, CHECKS by page, PRETEST 1–5),
listed by script (scratchpad l21/p1/qidx.mjs) on 2026-12-19.

| Item | Answer | Taught in |
|---|---|---|
| PRETEST 2 which protocol connects organizations across the internet | BGP | families b0 (EGP), bgp b0, bgp-bw b6 pin |
| PRETEST 5 a disadvantage of static routes | they don't adapt | static b7 ("never adapts… it never finds a new path"); the cold open's static half (open b1–b2) |
| CHECK routing-basics 1 what 172.16.2.2 tells you in the route line | the next hop | route-line b5 (this exact line) |
| CHECK routing-basics 2 which routes appear automatically | connected and local | sources b1–b2 |
| CHECK static-routing 1 two defaults, AD 1 and AD 250: which is in the table | only the route via 203.0.113.2 | floating b3 (these exact two commands) |
| CHECK static-routing 2 best fit for only a static default | a branch with one link to HQ (stub) | static b4 (North and South in Lab 18), b8 ("a branch with only one way out… a stub network") |
| CHECK dynamic-routing 1 what convergence is | all routers agreeing after a change | dynamic b5 |
| CHECK dynamic-routing 2 a link-state statement | each router builds a full map and finds its paths | families b3 (A = distance vector b1, B = path vector b4, D = RIP b2) |
| CHECK ospf 1 cost of a 1 Gbps interface (default reference) | 1 | cost b2 |
| CHECK ospf 2 wildcard for the /30 172.16.1.0 | 0.0.0.3 | areas b3–b4 (this exact network statement) |
| CHECK eigrp 1 what makes EIGRP fail over so fast | a stored feasible successor | dual b7 (B = OSPF's SPF, ospf b7; D = no controller: eigrp b1 "each router learns from its neighbors") |
| CHECK eigrp 2 EIGRP's default metric values | bandwidth and delay | eigrp b3–b4 |
| CHECK bgp 1 how BGP finds peers | configured by hand | bgp b2 |
| CHECK bgp 2 what the AS path prevents | loops between autonomous systems | bgp b4 |
| QUIZ 1 what S* means | a static default route | sources b3 |
| QUIZ 2 in [110/3], what the 3 is | the metric | route-line b3, heal b3 ("Inside the brackets, only the metric changed") |
| QUIZ 3 floating static fails behind a working cable modem | the main route's interface stays up | floating b6–b7 (this exact picture) |
| QUIZ 4 an advantage of static routing at the edge | no routing protocol traffic to abuse | static b6 |
| QUIZ 5 which pair are IGPs | OSPF and EIGRP | families b0, b8 pin |
| QUIZ 6 ordering: OSPF's process | hellos/neighbors → LSAs → same database → SPF | ospf b1–b7, b9 (the order spoken as a list) |
| QUIZ 7 HQ–South fails (cost 2 vs 3) | OSPF switches to the cost-3 path | heal b0–b1 (the predict G2's answer) |
| QUIZ 8 which area every area connects to | area 0, the backbone | areas b1 |
| QUIZ 9 EIGRP internal AD | 90 | eigrp b5, dual b12 pin |
| QUIZ 10 mixed vendors: the safer IGP | OSPF, open standard | eigrp b0 ("networks that mix vendors choose OSPF"), final b6 |
| QUIZ 11 BGP transport and port | TCP 179 | bgp b2 (C = OSPF's protocol 89 is reading-only; D "UDP 179": b2 says "relies on TCP… reliably") |
| QUIZ 12 eBGP vs iBGP | between ASes vs inside one | bgp-bw b4, final b6 |
| QUIZ 22 NOT a reason to choose dynamic routing | it removes routing traffic | dynamic b6 (this exact trap) |
| CHECK compare 1 (matching; page compare) | OSPF / EIGRP / BGP / RIP descriptions | families b1–b4, b7 (RIP = hop count); final b6. Part 2 owns the page; Part 1 teaches all four |

Items on Part 2's pages that Part 1 touches (Part 2 teaches them in full): PRETEST 1 and the drill on page 11 (longest
prefix: previewed table b3, route-line b4); QUIZ 13 and CHECK route-selection 1 (same prefix → lower AD: the rule is
taught here with the floating static, floating b3; Part 2 applies it to S vs O and EIGRP vs OSPF); CHECK compare 2 ("AD
picks between sources with one prefix": route-line b4 says it); QUIZ 14 and 21 (connected 0: Part 2 only). Every other
item (PRETEST 3–4, QUIZ 15–20, the nat-pat / fhrp / subinterfaces checks, CHECK route-selection 2) is Part 2's. **Nothing
on Part 1's pages is answerable only from the reading.**

### Coverage (4 leaf bullets + metric + 2 supporting topics → scenes)
routing-basics → table, sources, route-line (+ open b1–b4: why routes matter) · static-routing → static, floating ·
dynamic-routing → dynamic, families · ospf → ospf, cost, heal, areas · eigrp → eigrp, dual · bgp → bgp, bgp-bw · all →
final. Static routing: static b0–b8, floating b0–b9, open b1–b2 · OSPF: ospf b0–b9, cost b0–b7, heal b0–b5, areas b0–b7 ·
EIGRP: eigrp b0–b5, dual b0–b12 · BGP: bgp b0–b6, bgp-bw b0–b6 · Metric: route-line b3, families b7, cost b0–b6, eigrp
b3–b4, dual b1, bgp b5 · (AD introduced: route-line b3–b4, static b2, floating b2–b3, eigrp b5, bgp-bw b4–b5, final
b3–b4 · prefix length previewed: table b3, route-line b4, homework1 b3).

## Length
Counted by script from the SAY lines below (scratchpad l21/p1/plancheck.py, adapted from the 1.8 checker; pins
included): see "Motion plan check" for the per-scene table. **v3: 5,669 words, 22 scenes, 149 beats (6 narrated exam
pins)** (v2: 5,660; v1.1: 5,304; v2 added the reviews' sentences: R1 vs HQ, the documentation ranges, the AD-first instinct, the cost
rule's destination term, the DR and router-ID wording, glosses for RIP / next hop / loopback / open standard, VRF and
IS-IS as "can wait", a few job lines) → ≈ 37 min at the Heart voice's ~152 wpm (the rate 1.8 actually recorded: 5,789
words → 38.2 min). Under the 40-minute ceiling.
- **Why this length for six pages:** 4 leaf bullets plus metric and AD introduced, two supporting topics, three
  protocols each taught as what → how → example → second angle → why, and the brief's "slow is right" list (the route
  line field by field, the OSPF cost sums, the EIGRP feasibility check) all fall in Part 1. Part 1's pages are 58% of the
  chapter's words (3,342 of 5,795, counted by script), so a longer Part 1 is the natural split. The series plan's
  ~17.5 min predates the build standard and the depth rule.
- No durations are spoken for the video itself (the map shows the recorded minutes on its `minutesCue`); the homework's
  "about fifty-five minutes" for pages 1–6 is spoken once (3,342 of 5,795 words × the chapter's 95 minutes ≈ 55 min),
  and Lab 26's fifty-five minutes from the lab file.

## Addresses and names (one source of truth: the chapter and the labs)
Every address, prefix, cost, metric and wildcard below was checked with Python (`ipaddress` and arithmetic; scratchpad
l21/p1/checks.py; output in "Motion plan check → Number checks").
- **Brightwater Veterinary Clinic**; mentor **Dana**; the learner is the junior tech. No other people.
- **The three clinics (Labs 18, 22, 24, 25, 26; OSPF_TOPOLOGY):** routers **HQ**, **North**, **South** (2911s, every link
  gigabit). Links (BRANCH_TOPOLOGY, network-plus-guide.js lines 102–113): **HQ G0/0 172.16.1.1 ↔ North G0/0 172.16.1.2**
  (172.16.1.0/30), **HQ G0/1 172.16.2.1 ↔ South G0/0 172.16.2.2** (172.16.2.0/30), **North G0/1 172.16.3.1 ↔ South G0/1
  172.16.3.2** (172.16.3.0/30). LANs are loopbacks: **HQ lo0 10.0.0.1/24** (10.0.0.0/24), **North lo0–lo3 10.1.0.1 –
  10.1.3.1 /24** (summarised as **10.1.0.0/22**, Lab 22), **South lo0 10.2.0.1/24** (10.2.0.0/24). HQ G0/2 192.168.50.1
  → ConfigServer 192.168.50.10 (Lab 25) appears only as "192.168.50.0/24 → out G0/2" in table b1. Router IDs (Lab 26):
  **HQ 1.1.1.1, North 2.2.2.2, South 3.3.3.3**.
- **HQ's static routes before OSPF (Lab 26 step 1 verify):** `S 10.1.0.0/22 [1/0] via 172.16.1.2`, `S 10.2.0.0/24 [1/0]
  via 172.16.2.2` (typed in Lab 18 as `ip route 10.2.0.0 255.255.255.0 172.16.2.2`, line 3014; the North route became
  the /22 in Lab 22); no default route on HQ. North: `S* 0.0.0.0/0 via 172.16.1.1` + `S 10.2.0.0/24 via 172.16.3.2`;
  South: `S* via 172.16.2.1` + `S 10.1.0.0/22 via 172.16.3.1` (Lab 26 step 4 hints).
- **HQ's OSPF routes (Lab 26 steps 3, 5, 6):** `O 10.2.0.1/32 [110/2] via 172.16.2.2` (loopback advertised as /32);
  after HQ–South shuts: `O 10.2.0.1/32 [110/3] via 172.16.1.2`; traceroute `1 172.16.1.2` / `2 172.16.3.2`; `ip ospf cost
  10` on HQ G0/1 → direct 10 + 1 = 11 vs through North 3 → `[110/3] via 172.16.1.2` with the link up; South still `O
  10.0.0.1/32 [110/2] via 172.16.2.1`.
- **The chapter's reading line (page 1):** `O 10.2.0.0/24 [110/2] via 172.16.2.2, 00:04:11, GigabitEthernet0/1` (HQ's
  view of South's LAN as a /24; the chapter's own note on page 4 explains why the lab shows /32).
- **R1, the main clinic (Labs 5, 13–15, 20, 23, 27):** **G0/0 192.168.10.1/24**, **G0/1 203.0.113.1** (/30, main line to
  the **ISP** at 203.0.113.2), **G0/2 192.0.2.2** (/30, the backup line through a **cable modem** to **BackupISP**
  192.0.2.1, Lab 15), **Loopback0 10.255.255.1/32** (chapter 1.4's syslog test, Lab 20 step 4 verify: C line only).
  R1's table (Lab 20 step 4 verify, line 3337): `C 192.168.10.0/24` + `L 192.168.10.1/32` (G0/0), `C 203.0.113.0/30` +
  `L 203.0.113.1/32` (G0/1), `C 192.0.2.0/30` + `L 192.0.2.2/32` (G0/2), `C 10.255.255.1/32` (Loopback0), `S* 0.0.0.0/0
  [1/0] via 203.0.113.2` (Lab 5: `ip route 0.0.0.0 0.0.0.0 203.0.113.2`); "Gateway of last resort is 203.0.113.2 to
  network 0.0.0.0". The floating route (Lab 27 step 2): `ip route 0.0.0.0 0.0.0.0 192.0.2.1 250` → `S* 0.0.0.0/0
  [250/0] via 192.0.2.1` only after G0/1 goes down. **The backhoe** (chapter 1.5 page 5, Lab 15's briefing, Lab 27's
  briefing): it cut the clinic's main line and the booking system was offline for a day.
- **R1 and HQ are different routers** (two lab files), **said aloud once in sources b0** ("This is R1, the main
  clinic's edge router, in the clinic file… HQ, North and South live in a separate file, the three-clinic model. Two
  files, two different routers.") with two file tags and an amber "≠"; R1 keeps the tag "R1 · clinic file" on R1Edge,
  static b4 says "over in the three-clinic file", and final titles its panels "R1 · clinic file" / "HQ · North · South ·
  three-clinic file". R1's scenes (sources, static b3–b6, floating, bgp-bw, final) never
  show HQ/North/South on the same drawing as R1 except final's two side-by-side panels.
- **EIGRP (page 5's worked example, a what-if):** "Picture Brightwater running EIGRP" with two direct HQ–North links: a
  **gigabit fiber** link (HQ's total **130,816**) and a **100 Mbps Fast Ethernet backup** (**156,160**; R1: Fast Ethernet's 100 µs delay, SME); North's reported distance
  **128,256** (both links reach the same neighbor); successor route `D 10.1.0.0/22 [90/130816]`; variance 2 → 2 ×
  130,816 = **261,632**. Video-only angle (V3): South's reported distance is **130,816** for North's LANs over the gigabit North–South
  link (= 256 × (10 + 501), the same arithmetic as the chapter's numbers), equal to HQ's best → fails the check.
- **BGP (page 6):** no ASNs in the chapter; the drawing labels ASes with **documentation AS numbers from RFC 5398**
  (64496–64511: Brightwater-if-it-grew 64496, the main provider 64500, BackupISP's provider 64501, two internet ASes
  64510 and 64511), **on screen only, never spoken** (V2). "about a million IPv4 prefixes". Brightwater's two providers
  in bgp-bw = the ISP and BackupISP.
- **Spoken numbers** (SAY carries them as words so subtitles never split a number): addresses "one seventy-two dot
  sixteen dot two dot two", "ten dot two dot zero dot zero, slash twenty-four", "zero dot zero dot zero dot zero, slash
  zero", "two twenty-four dot zero dot zero dot five"; brackets "one hundred ten slash two"; router IDs "one dot one dot
  one dot one"; wildcards "zero dot zero dot zero dot three"; metrics "one hundred thirty thousand, eight hundred
  sixteen". Interfaces in SAY: "GigabitEthernet zero slash one" (route-line b6, the printed name) and "G0/1" nowhere
  else spoken. Commands (`ip route …`, `network … area 0`, `ip ospf cost 10`) are on screen only; the narration names
  what they do.
- Labs named in narration: **Lab five** (sources b3), **Lab fifteen** (floating b1, the lab that cabled the backup
  line: v2), **Lab eighteen** (open b1, static b0, b4), **Lab twenty** (sources b2), **Lab twenty-five** (plan b1,
  homework1 b1), **Lab twenty-six** (plan b0, heal b6, homework1 b1), **Lab twenty-seven** (plan b2, floating b5: "after
  next class"), **Lab twenty-eight** (plan b2). Chapter callbacks: 1.4 (sources b2, the loopback), 1.5 (floating b0, the
  backhoe), 1.6 (dual b10, ECMP), 1.7 (sources b2: 203.0.113.x and 192.0.2.x are the documentation ranges, standing in
  for public addresses; the chapter 1.7 video's Part 2 teaches them).
- **Documentation ranges (v2, beginner MUST 3 for Part 1):** the first time a 203.0.113.x / 192.0.2.x address is used as
  a "public" address (R1's internet lines, sources b2) one sentence says they are the documentation ranges from chapter
  1.7, standing in for real public addresses, with a tag on screen; 198.51.100.x (static b3's destination chips) is the
  same family and isn't re-explained.

## Chapter and lab alignment (both parts)
The ONE list for the chapter (v1.1: Part 1's items 1–7 and Part 2's P2-1 … P2-4, merged; Part 2's beats still cite the
P2 tags, kept below as aliases; v2: the SME's verdicts folded in, items 12–14 added from the SME review).
**SME verdicts (v2):** items 1, 3, 4, 5, 6, 7, 9, 10 agreed as written; item 2 agreed with "and BDR" added to its `new`
text (done below); item 8 agreed with removing "via 203.0.113.2" from HQ, with the exit-interface default hedged (SME C2,
below); item 11 agreed (real IOS resigns on shutdown, Packet Tracer unverified; the `new` text below is now hedged both
ways, the brief's wording). Each item: file and line (checked 2026-12-19 against the current files), the problem,
and the exact replacement text, `old` → `new`, copied from the file so it can be applied with a find and replace (each
`old` string occurs exactly once in its file, checked by script; JavaScript escapes such as `\'` are part of the text).
**Nothing here is applied by the plan**, and **no item is MUST**: both videos are written to work with the files as they
are, and say what each item needs. The smallest edit that makes the chapter, the labs and both videos agree is preferred.

1. **Page 1's reading line shows /24; Lab 26 shows /32** (no edit). ch-2-1.js line 28 (`O 10.2.0.0/24 [110/2] via
   172.16.2.2, 00:04:11, GigabitEthernet0/1`) vs Lab 26 step 3's verify (network-plus-guide.js line 4162: `O
   10.2.0.1/32 [110/2]`). The chapter already explains it (page 4's worked example, line 133: OSPF advertises a loopback as a /32).
   Part 1 reads the page's /24 line (route-line) and explains the lab's /32 once (cost b7). Edit: none.
2. **DR / BDR: "shared Ethernet segment" vs "each Ethernet link"** (optional). **APPLIED 2026-12-19 (by the lead).** ch-2-1.js line 122 vs Lab 26 step 2's
   verify (network-plus-guide.js line 4141: "routers elect a designated router on each Ethernet link"). Both are true
   (OSPF elects on every Ethernet link; the DR saves work where many routers share one segment), but a learner who reads
   the page then sees FULL/DR on a two-router link and wonders. Part 1 says both (ospf b4).
   `old`: `On a shared Ethernet segment, the routers first elect a **designated router (DR)** and a backup (BDR), so each router swaps its information with the DR instead of with every other router.`
   `new`: `On Ethernet, the routers first elect a **designated router (DR)** and a backup (BDR); where many routers share one segment, each router then swaps its information with the DR and BDR instead of with every other router.`
   Part 1 says the same (ospf b4: "each one then swaps its information with the DR and its backup… Even on the clinics'
   two-router links, your lab shows one router as DR").
3. **Lab 26 step 3 needs the longest-prefix rule, which page 7 teaches** (optional). **APPLIED 2026-12-19 (by the lead).** network-plus-guide.js line 4160
   (step 3's content; its checkpoint, lines 4163–4168, answers "longest prefix first") vs the learning path, which puts Lab
   26 after Part 1 and pages 1–6 only. Part 1 previews the rule three times (table b3, route-line b4, homework1 b3:
   "Your instinct will say the static, because one beats one hundred ten. But distance only compares the same prefix, and
   the more specific route wins", with the homework note "Step 3: longest prefix, not AD"), static b2 says distance only
   ranks routes "for the same prefix", and page 1 says "best matching entry", so the checkpoint is answerable; one
   sentence in the step makes it certain.
   `old`: `work out which one HQ uses for a ping to 10.2.0.1 (South\'s loopback).`
   `new`: `work out which one HQ uses for a ping to 10.2.0.1 (South\'s loopback). The rule is longest prefix first: the most specific route wins (chapter 2.1 page 7 covers route selection in full).`
4. **Lab 26's briefing says it follows the route-selection page** (optional). **APPLIED 2026-12-19 (by the lead).** network-plus-guide.js line 4098 (the
   briefing's last sentence) vs the learning path (Lab 26 comes before Part 2 and page 7). Part 1's class plan and
   homework call it the lab after this class.
   `old`: `This lab follows chapter 2.1's dynamic routing, OSPF, and route selection pages.`
   `new`: `This lab follows chapter 2.1's dynamic routing and OSPF pages, with a first look at route selection (page 7).`
5. **Page 5's worked example: two HQ–North links and a /22 that North would have to summarise** (optional). **APPLIED 2026-12-19 (by the lead).** ch-2-1.js
   line 168 states "HQ reaches the North clinic over two direct links" as fact; the labs have one HQ–North link and no
   EIGRP, and line 170's `D 10.1.0.0/22 [90/130816]` implies North summarises its four /24 loopbacks, which the page
   doesn't say. Part 1 frames it as a what-if ("Picture Brightwater running EIGRP instead… two direct links", eigrp b2,
   dual b0); its numbers are real EIGRP arithmetic (checks.py: 256 × (10 + 501) = 130,816; 256 × (100 + 510) = 156,160;
   256 × (1 + 500) = 128,256). Part 2 reuses the line only as a chip (metric b3).
   `old`: `HQ reaches the North clinic over two direct links: a gigabit fiber link (metric 130,816)`
   `new`: `Picture HQ running EIGRP and reaching the North clinic over two direct links, with North sending its four LANs as one summary, 10.1.0.0/22: a gigabit fiber link (metric 130,816)`
6. **QUIZ 3's "behind a working cable modem" is about the MAIN line** (no edit). ch-2-1-practice.js line 352 vs
   Brightwater, whose main line is fiber and whose BACKUP runs through the cable modem. The page's note (ch-2-1.js line
   66) is generic. Floating b7 pictures "a main line that runs through a cable modem" generically, so the quiz answer
   (the main route's interface stays up) is exactly what's drawn. Edit: none.
7. **Page 2's "how branch routers in Lab 18 sent everything to HQ"** (no edit). ch-2-1.js line 57; it matches Lab 26
   step 4's hints (North's and South's default routes via HQ). Static b4 says it. Edit: none.
8. **(P2-1) Page 7's worked example gives HQ a default route via 203.0.113.2** (optional; the most visible item). **APPLIED 2026-12-19 (by the lead).** 
   ch-2-1.js lines 252 and 256: `S* 0.0.0.0/0 [1/0] via 203.0.113.2` on HQ, but 203.0.113.2 is the ISP on R1's link in
   the other lab world, a next hop HQ can't reach (HQ's networks are 172.16.1.0/30, 172.16.2.0/30, 10.0.0.0/24 and
   192.168.50.0/24), and Lab 26 says HQ has no default route (network-plus-guide.js lines 4114 and 4120; its checkpoint
   depends on that). Both videos already avoid it: Part 2 draws the row as a dashed what-if, `S* 0.0.0.0/0 [1/0] →
   internet`, with no next-hop address (open b2, and every later table), and the narration says "And say HQ also had a
   default route, out to the internet". The example needs a /0 (it shows "only the default route matches
   198.51.100.10"), so the fix keeps it and makes it an imagined exit-interface default, which needs no neighbour
   address (Part 2's proposal, adopted; the video's "→ internet" row agrees with it as written). **v2 (the brief's rule:
   drop or replace the row unless the example needs a default):** the example needs it (step 1 "inside everything", step
   2 "beats /22 and /0", step 3 "For 198.51.100.10, only the default route matches"), so the row stays. A next-hop
   address was looked for and rejected: every documentation address near it is already used (203.0.113.1/.2 R1's link,
   .5/.6 chapter 1.3's ISP–CloudGW link, .10–.19 Part 2's NAT pool; 198.51.100.x holds WebHost and the 3.x labs' edge;
   192.0.2.x is R1's backup line). SME C2 (an exit-interface-only default on Ethernet leans on proxy ARP) was first answered
   with a hedge; the confirmation round replaced the imagined interface with Serial0/0/0 (point to point, no proxy ARP;
   a real 2911 port name), which needs no hedge. Two strings:
   `old`: `(Imagine North's 10.1.2.0/24 is a real LAN learned through OSPF, while someone also left an older static summary in place. Static routes have no metric, so they show 0.)`
   `new` (**as revised and applied by the lead, confirmation round, SME N2:** a 2911 has no G0/3, and a point-to-point
   serial interface needs no proxy ARP, so the hedge is gone): `(Imagine North's 10.1.2.0/24 is a real LAN learned through OSPF, while someone also left an older static summary in place, and imagine HQ also had its own internet line on a serial interface, Serial0/0/0, with a default route out of it; in the labs, HQ has no default route. Static routes have no metric, so they show 0.)`
   (v2 had proposed "on G0/3 … (a real configuration would usually name the provider's address too)": superseded.)
   `old`: `` `S* 0.0.0.0/0 [1/0] via 203.0.113.2`, ``
   `new` (as applied): `` `S* 0.0.0.0/0 is directly connected, Serial0/0/0`, ``
   Optional, same item: the page-7 `route-lookup` tool (src/components/guide/GuideDiagram.js line 842) lists the same
   default; its table isn't labelled HQ on screen, so it can stay, but to match the page:
   `old`: `{ code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, via: 'via 203.0.113.2' },`
   `new` (as applied): `{ code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, via: 'directly connected, Se0/0/0' },`
   (line 843's floating `via 192.0.2.1` row is the tool's own what-if backup and is left.) The smaller one-string
   alternative (keep `via 203.0.113.2` and add "imagine HQ had its own line to a provider at 203.0.113.2") was rejected:
   203.0.113.0/30 is R1's link, so an SME would flag the address.
9. **(P2-2) Page 8's PCs reach WebHost over the backup line; in Lab 27 they can't** (optional). **APPLIED 2026-12-19 (by the lead).** ch-2-1.js line 285
   (FrontDesk and ExamRoom open a page on 198.51.100.10 through PAT on the backup link) vs Lab 27, where BackupISP
   reaches only its own test server 192.0.2.200 (steps 3 and 6; line 4403: "On the real internet both providers reach
   everything"). Part 2 follows the page with real-internet framing and says it in pat-table b6 ("In Lab twenty-seven,
   a test server at the backup provider stands in for the internet").
   `old`: `FrontDesk and ExamRoom both open a web page on 198.51.100.10.`
   `new`: `FrontDesk and ExamRoom both open a web page on 198.51.100.10, out on the internet. (In Lab 27, a test server at the backup provider, 192.0.2.200, stands in for the internet.)`
10. **(P2-3) Page 7's two candidate routes both point at North** (optional). **APPLIED 2026-12-19 (by the lead).** ch-2-1.js lines 254–255 and step 2 (line
    260): the /22 and the /24 share the next hop 172.16.1.2, so the choice changes nothing on the wire; a sharp learner
    (or the SME) asks why it matters. Part 2 says so and draws the what-if split (longest b2).
    `old`: `Longest prefix: /24 beats /22 and /0. The OSPF route wins, even though the static route has a lower AD.`
    `new`: `Longest prefix: /24 beats /22 and /0. The OSPF route wins, even though the static route has a lower AD. (Here both routes point at North, so the packet goes the same way either way; the rule matters whenever a specific route and a summary point different ways.)`
11. **(P2-4) Lab 28's failover timing when the active router is SHUT, not dead** (optional; SME to confirm Packet
    Tracer). **APPLIED 2026-12-19 (by the lead).** network-plus-guide.js line 4575 (step 5 fails NewBldg by shutting G0/0.10 and says "up to about 10 seconds,
    HSRP's default hold time"). On real IOS an active router whose interface is shut down sends a resign message, so the
    standby usually takes over at once; Packet Tracer's behaviour is unverified. Part 2 times the failover for a router
    that DIES (hsrp b2 "NewBldg dies, and the hellos stop") and says only "a few pings time out" (hsrp b4), true either
    way.
    `old`: `StaffPC\'s ping shows a few timeouts (up to about 10 seconds, HSRP\'s default hold time), then replies continue.`
    `new`: `StaffPC\'s ping shows a few timeouts, then replies continue: up to about 10 seconds (HSRP\'s default hold time), or almost none, because a router whose interface is shut down tells the standby it\'s resigning; which you see depends on the Packet Tracer version.`
   The video stays neutral either way (Part 2's hsrp b4: "a few pings time out, then the replies come back").
12. **(v2, SME MUST 3) Page 3 says the neighbor process is "the same for every protocol", with hellos** (optional). **APPLIED 2026-12-19 (by the lead).** 
    ch-2-1.js line 84 (`The general process is the same for every protocol:`, followed by "Each router sends small hello
    messages on its interfaces") vs page 6 (BGP's peers are configured by hand, no hellos) and RIP (no hello discovery).
    Part 1's dynamic b1 now says "Routing protocols follow the same four steps… OSPF and EIGRP routers send small hello
    messages", and bgp b2 says BGP's neighbors are named by hand.
    `old`: `The general process is the same for every protocol:`
    `new`: `The general process is much the same for every protocol (BGP is the exception for finding neighbors: an administrator names them, page 6):`
13. **(v2, SME MUST 6) Page 11's "Subinterface vs SVI" look-alike** (optional). **APPLIED 2026-12-19 (by the lead).** ch-2-1.js line 393 says an SVI is a
    "virtual VLAN interface on a layer 3 switch"; chapter 2.2's first lab (Lab 29, opening this chapter's
    brightwater-2-1-stick.pkt) gives the layer 2 BldgSW (a 2960) a management SVI. An SVI exists on any switch; ROUTING
    between VLANs with SVIs needs a layer 3 switch. Part 2's final b1 is fixed to match (its file).
    `old`: `Logical router interface on a trunk vs virtual VLAN interface on a layer 3 switch (chapter 2.2)`
    `new`: `Logical router interface on a trunk vs a switch's virtual VLAN interface, which routes between VLANs on a layer 3 switch (chapter 2.2)`
14. **(v2, SME optional) Page 1's reading line says the two numbers are "explained on the route selection page"**
    (optional). **APPLIED 2026-12-19 (by the lead).** ch-2-1.js line 32; Part 1 teaches them in route-line (b3–b4), so page 7 is a second explanation, not the
    first.
    `old`: `two numbers explained on the route selection page:`
    `new`: `two numbers (more on the route selection page):`
15. **(confirmation round, SME N1) Page 4's router-ID fallback** (optional). **APPLIED 2026-12-19 (by the lead).**
    ch-2-1.js page 4's "Router ID" step said "taken from its highest loopback or interface address"; ospf b1 gives the
    ordered rule (the loopback first, whatever its value).
    `old`: `or taken from its highest loopback or interface address.`
    `new`: `or taken from its highest loopback address (with no loopback, its highest interface address).`
16. **(confirmation round, teacher 4) Page 4's cost rule leaves out the destination's own cost** (optional). **APPLIED
    2026-12-19 (by the lead).** ch-2-1.js line 127; cost b0 / b5, Part 2's metric b0 and the ready check Q3 all add it, and
    the page's own sums add "South's loopback (1)".
    `old`: `a path's cost is the sum of the costs of the interfaces it leaves through.`
    `new`: `a path's cost is the sum of the costs of the interfaces it leaves through, plus the cost of the destination network itself (the last router's interface on that network).`

**Video-only choices (no chapter edit; listed so reviewers don't flag them; one list for both parts):**
- **V1** Part 1's scene order = page order (pages 1–6), with page 1 split into three scenes (table, sources,
  route-line), page 2 into two (static, floating), page 3 into two (dynamic, families), page 4 into four (ospf, cost,
  heal, areas), page 5 into two (eigrp, dual), page 6 into two (bgp, bgp-bw). Part 1's six map items follow it.
- **V2** BGP's AS numbers are RFC 5398 documentation numbers on screen only (the chapter gives none).
- **V3** dual b8–b9's failing path through South (computed with the chapter's own formula; the chapter has only the
  passing example). The series plan's angle: "a path that fails the check isn't a ready backup".
- **V4** Part 1's cold open uses Lab 18's static route and Lab 26's real OSPF lines (/32), so the payoff is exactly what
  Lab 26 shows.
- **V5** The sorting office (page 1) and the directions / road map (page 3) analogies are drawn, each mapped part chip
  on its word, with "where it breaks" drawn.
- **V6** Part 1's final b3–b4 AD ladder collects only the values pages 2–6 give (static 1, eBGP 20, EIGRP 90, OSPF 110,
  EIGRP external 170, iBGP 200, the floating static's 250); connected 0, RIP 120 and 255 are Part 2's (page 7's table,
  ad b3, on the same AdLadder).
- **V-order** (Part 2) subinterfaces are taught BEFORE FHRP (pages 10 then 9), the order Lab 28 builds them, so the
  FHRP scenes use G0/0.10, BldgSW and the trunk without a forward reference. The chapter map's Part 2 items follow the
  teaching order (decision 1 of the reconciliation): 'Choosing a route', 'NAT and PAT', 'Router on a stick', 'Sharing
  the gateway (FHRP)'. The homework still reads pages 9 and 10 on one evening, in page order.
- **V-close** (Part 2) one-trip joins the new building to R1 as a WHAT-IF: "Dana's plan for next year … Picture that
  day", the joining link dashed and tagged "planned", a "what if · Dana's plan" banner. No lab does this, so nothing in
  it is said to exist; it needs R1's PAT to cover the building's range and R1 to route back to 172.16.40.0/24, which the
  narration leaves out (it says only "R1's PAT rewrites the source"). Each stop names its network aloud ("in the new
  building's network", "At R1, in the main clinic", "still at R1") and on screen (dashed outlines "new building" and
  "main clinic"); HQ's three-clinic network isn't part of the walk.
- **V7** (v2) static b8's stub is a generic "branch" router with one link to HQ, drawn beside the map (South has two
  links, so it isn't a stub; SME SHOULD 5).
- **V8** (v2) floating b7's dead-router case is "a different office, whose main line runs through a cable modem", drawn
  as an inset with its own caption (Brightwater's cable modem is on its BACKUP line; teacher S2); it matches QUIZ 3's
  wording exactly.
- **V9** (v2) bgp-bw b4's iBGP is drawn to a ghost "2nd BGP router (if added)", never to the OSPF clinics (SME SHOULD 6).
- **V-hq** (Part 2) the open's HQ is "from the three-clinic network you met last class"; R1 is "the main clinic's edge
  router from your clinic file" with a "clinic file" tag (nat-why b0, v2: the same file names as Part 1's sources b0),
  so the two lab worlds are never merged into one device.

## Story
- **Cold open (problem):** class picks up after chapter 1.8 ("Every route between the clinics was typed by hand", Lab
  26's briefing). The HQ–South link fails. **With static routes** (Lab 18's `S 10.2.0.0/24 via 172.16.2.2`): HQ can tell
  its link is gone and removes the route; with no other route, every packet for South is dropped; North still has a
  path, "but nobody told HQ"; South stays dark from HQ until someone types a route. **With OSPF**: the same failure,
  the routers tell each other, and within seconds HQ's route is `O 10.2.0.1/32 [110/3] via 172.16.1.2`, through North.
  Promise: "two numbers changed… by the end of today's class, you'll read that line like a sentence, and you'll know
  exactly why the two became a three."
- **Thread:** the question chip "Why did 2 become 3?" docks in the top lane at the end of the open (desktop start-anchored
  (40, 46); phone the top lane) and leaves as the title starts (a story chip never sits on screen while a different
  answer is taught, the 1.4 lesson); it returns in heal b3 and gets its ✓ there. The other thread is the backhoe (1.5):
  floating b0 → bgp-bw b0 → final b1. The three clinics' map (ClinicRouters, one fixed geometry per layout) carries the
  whole second half.
- **Payoff:** heal b0–b2 (the predict G2's answer: [110/3] via North; "the administrative distance stayed one hundred
  ten… Inside the brackets, only the metric changed. Two became three, because the path got longer"; the next hop
  changed too, as the open's b4 says); final pulls every way a route arrives
  at Brightwater into two panels (R1's edge: C/L, S*, the floating 250; the clinics: C/L, O, a ghost D and a ghost B as
  what-ifs) and one AD ladder, then the look-alikes.

## Scenes

| # | id | title | page | hero animation | pins / labs |
|---|---|---|---|---|---|
| 1 | open | The link goes down | routing-basics + ospf (worked example) | `link-fails` (new; ClinicRouters `full`, RouteTable `split`) | — |
| 2 | title | How Routers Learn Routes | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | — | `part-map` (reused, two parts) | — |
| 4 | plan | Class plan | — | `class-plan` intro (reused) | Labs 26–28 (rows) |
| 5 | table | The routing table | routing-basics | `route-table-intro` (new; ClinicRouters `left`, RouteTable `line`, SortingOffice) | — |
| 6 | sources | Where routes come from | routing-basics | `route-sources` (new; RouteTable `cisco`, SourceIcons) | — |
| 7 | route-line | Reading one line | routing-basics | `route-line` (new; RouteLine, ClinicRouters `mini`) | G1, exam pin |
| 8 | static | Static and default routes | static-routing | `static-routes` (new; ClinicRouters `left`, CmdCard, R1Edge, StepList) | — |
| 9 | floating | A backup that floats | static-routing | `floating-static` (new; R1Edge, RouteTable `line`, AdLadder, LabStrip) | Lab 27 (LabStrip), exam pin |
| 10 | dynamic | How routers share routes | dynamic-routing | `dyn-steps` (new; ClinicRouters `left`, StepList) | — |
| 11 | families | Three ways to sort them | dynamic-routing | `proto-families` (new; OrgHulls, DirectionsMap) | exam pin |
| 12 | ospf | OSPF, step by step | ospf | `ospf-steps` (new; ClinicRouters `full`, FeatureTracker, LsaCard) | — |
| 13 | cost | Adding up the cost | ospf | `ospf-cost` (new; ClinicRouters `full`, CostCard, RouteTable `split`) | — |
| 14 | heal | Cut the link | ospf | `ospf-heal` (new; ClinicRouters `full`, RouteTable `split`, CmdCard, LabStrip) | G2, Lab 26 (LabStrip) |
| 15 | areas | Areas and wildcard masks | ospf | `ospf-areas` (new; AreaMap, BitCells, CmdCard) | exam pin |
| 16 | eigrp | EIGRP | eigrp | `eigrp-basics` (new; ClinicRouters `left`, AdLadder) | — |
| 17 | dual | The feasibility check | eigrp | `eigrp-dual` (new; ClinicRouters `left` + twin link, TopoTable, CheckCard) | G3, exam pin |
| 18 | bgp | BGP: between organizations | bgp | `bgp-as` (new; AsMap, MsgLadder) | — |
| 19 | bgp-bw | Would Brightwater need BGP? | bgp | `bgp-brightwater` (new; R1Edge, AsMap, AdLadder) | exam pin |
| 20 | final | Every way a route arrives | all | `final-2-1` (new; R1Edge mini, ClinicRouters `left`, AdLadder, LookAlikes) | — |
| 21 | next1 | Part one, done | — | `part-map` closing (reused) | — |
| 22 | homework1 | Homework | — | `class-plan` homework + `labPanel` (Lab 26) | Lab 26 (rows + panel) |

Words and beats per scene: "Motion plan check".

**Files (settled in v1.1, the one scene → file split for both parts).** title, map, plan, next1 and homework1 (and
Part 2's title, map, plan, next and homework) use teach.js and need no scene file. **np-2-1.js holds every drawing BOTH
parts use** (routerGeo + ClinicRouters, RouteTable, RouteLine, AdLadder), each with ONE spec in this file ("Shared
components (np-2-1.js) — reconciled"); no other drawing is used by both parts (checked: Part 2's R1 world is its own
TwoDoors, which follows R1Edge's names, see that section). A drawing only one part uses lives in that part's scene
files; when two of a part's scene files use it, it lives in the earlier file and is exported to the later one (the 1.8
rule). Part 1 → np-2-1a.js and np-2-1b.js; Part 2 → np-2-1c.js, np-2-1d.js and np-2-1e.js; shares are roughly equal
within each part (words counted by the two plan checkers; pins included).

| File | Part | Scenes | beats | ≈ words | Drawings that live in it |
|---|---|---|---|---|---|
| np-2-1.js | both | — | — | — | routerGeo, ClinicRouters, RouteTable, RouteLine, AdLadder |
| np-2-1a.js | 1 | open, table, sources, route-line, static, floating, dynamic, families, ospf (9) | 71 | 2,809 (v3) | SortingOffice, SourceIcons, CmdCard (on np-1-4 LogLines), R1Edge, OrgHulls, DirectionsMap, LsaCard; CmdCard and R1Edge exported to np-2-1b.js |
| np-2-1b.js | 1 | cost, heal, areas, eigrp, dual, bgp, bgp-bw, final (8) | 64 | 2,361 (v3) | CostCard, AreaMap, TopoTable, CheckCard, AsMap (imports CmdCard, R1Edge from np-2-1a.js) |
| np-2-1c.js | 2 | open, contains, longest, ad, metric (5) | 36 | 1,490 (v2) | RulesRail, NestBars, RuleFunnel, WB_DECK_21B (WB_DECK_21B exported to np-2-1e.js for final) |
| np-2-1d.js | 2 | nat-why, nat-kinds, pat-table, nat-limits, stick-why, subifs, stick-walk (7) | 39 | 1,661 (v2) | TwoDoors, NatWords, NatKinds, NatTable, BldgMap, TagFrame, SubifTable (TwoDoors, NatTable and BldgMap exported to np-2-1e.js) |
| np-2-1e.js | 2 | fhrp-why, vip, hsrp, fhrp-kinds, one-trip, final (6) | 29 (v2: Part 2 split fhrp-kinds b4) | 1,211 (v2) | ConfigCard, ArpCard, MacRow, VipPill, HsrpTimeline, OnCall, OneTrip + StopCards (imports WB_DECK_21B, TwoDoors, NatTable, BldgMap) |

v1.1 moved `ospf` from np-2-1b.js to np-2-1a.js (its LsaCard goes with it; nothing else uses LsaCard), so Part 1's two
files hold 2,580 / 2,277 words (71 / 64 beats; v3: 2,809 / 2,361) instead of 2,180 / 2,677; Part 2's router-on-a-stick scenes join the NAT
scenes in np-2-1d.js, so its three files hold 1,427 / 1,589 / 1,183 words (v2, after Part 2's review edits: 1,490 / 1,661 / 1,211; 36 / 39 / 29 beats). LessonPlayer.js imports np-2-1a … np-2-1e
(np-2-1.js comes with them). np-2-1.js is built, linted alone (desktop + phone, every state, the longest text any scene
of either part gives it) and frozen first.

### Conventions used in every scene below (both parts; the 1.8 conventions, unchanged except where marked)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word as `normWord` sees it (lower case, letters and digits only), so hyphenated words
  are one cue («twenty-six» = "twentysix", «loop-free» = "loopfree"). **The cue KEY is the normalised word + the beat
  number** (+ `k<n>` for «word#n»: «costs» in b5 = `costs5`, «one#3» in b2 = `one2k3`) unless written «word→key». **Keys
  are scene-scoped: a new key per beat within a scene.** The lesson file writes every key explicitly. Every key an option
  list or an sfx names is written explicitly in its beat («word→key»). Checked by script (l21/p1/plancheck.py): 0
  duplicate keys, 0 missing cues.
- **Each beat's SHOW list is its said → shown table**: one entry per spoken claim, number or term (the cue word, what
  appears, and where the phone differs).
- **Numbers on screen are digits; numbers in SAY are words** ("Addresses and names → Spoken numbers"). Commands, route
  lines and configuration are on screen; where the narration reads one, it reads it as words.
- Sound effects point at cue keys: `pop` cards and chips, `tick` cost additions and hops, `whoosh` an LSA flood or a
  route sent to many routers, `chime` payoffs only (heal `three1`, heal `two3` (v2: the dock chip's ✓, the payoff the open
  promised; heal `does2` is now a `pop`), dual `right6`, next1 `done0`), `buzz` a real failure only (open `down1`,
  `down3`; heal `answer1` (v1 wrote `answer0`; the cue is in b1); floating `down4`; dual `cut7`).
- **Colour rule (both parts):** red ONLY for a fault the narration names: the failed HQ–South link (open b1 on, b3; heal
  b1; static b7's callback flash), the dropped packets (open b2), "unreachable from HQ" (open b2), a link failing inside
  an amber "for example" frame (ospf b8: the narration says "When a link fails"; the frame keeps it a what-if), the main line down (floating b0's callback, b4),
  the provider's dead router and the lost traffic (floating b7), the cut fiber (dual b7). **Amber = "this changes / a
  trap / a look-alike / a what-if"**: a route field that changes ([110/2] → [110/3], via), a removed route's strike, the
  "250", the "≠ distance" chip, a link "what if it fails" before it does (open b0, ospf b3's quiet neighbor, heal G2's question, dual b9), the
  raised reference, the raised cost 10, "equal, not less", the EIGRP-instead what-if frame, iBGP's low rank, the
  look-alike pairs. **Neutral ✕** (XBadge `tone: 'neutral'`): refused or skipped BY DESIGN (a false route bounced off a
  router not running a protocol, BGP rejecting a looping route, "no hellos" for BGP, the keyboard nobody uses, a
  feature that isn't part of something: "link speed: not by default", "D ≠ distance" uses amber, not ✕). ✓ =
  `--success`. **Never a layer colour, and no protocol colours**: OSPF, EIGRP, BGP, static and connected are told apart
  by their code letters (O, D, B, S, C, L) and labels, never by hue (the 1.5 lesson: colours never mean two things).
  **v1.1: this is the one colour rule for both parts** (red only for a fault the narration names; amber = changes /
  trap / look-alike, and a what-if before anything has failed; neutral ✕ = blocked, refused or excluded by design).
  Part 2's Conventions list its own uses under it; v1.1 moved three of them into line: the dynamic-NAT pool's eleventh
  device (blocked by design → neutral ✕), the load balancer's skipped server (no fault is named → neutral ✕), and
  "NAT ≠ firewall" (a look-alike → amber ≠, like "D ≠ distance").
- **Never scale text.** Labels ≥ 20 desktop / ≥ 19 phone units, full text colour for anything to be read; only things
  the narration sets aside are dimmed (30–40%), and nothing dimmed carries a mark. No group that holds text ever
  shrinks; a "smaller" version is a fresh drawing at full text size.
- **Text over a drawing:** new text that lands on a drawing the narration has set aside sits on an opaque `--surface`
  card, or the drawing goes to ≤ 15% first; each beat that does this says which. **A new FULL-FRAME drawing (the sorting
  office, the directions map, final's ladder and look-alikes) takes the stage only after the old picture has gone to 0**
  (v2, motion S7: one rule for both parts; a 15% triangle behind a new line drawing reads as clutter). Nothing new is drawn
  over a half-dimmed picture (dynamic b5's phone bar now replaces the list instead).
- **What "glows" / "pulses" means (v2, motion S3):** a ≥ 0.4 s soft fill behind the object plus a 2–4 % scale pop of its
  halo (never of its text), or a ring; never a colour change alone (a recolour can miss the stillness scan). Many runs
  in the Motion plan check rely on these, so the builder treats each one as a real event.
- **Lower bands hold at most two things at once (v2, the brief's phone rule):** a card, a table or a list counts as one
  thing; single chips go to the top lane instead; each scene's Phone line says what shares the band.
- **Every scene says what leaves.** The Set says what carries over from the previous scene; a beat that reuses a lane
  names what fades on that cue.
- **No teacher marks are planned.** Every sentence has its own animated event (Motion plan check); marks are added only
  if the stillness scan finds a gap, under the 3-mark rule.
- Nothing is drawn before its word; one main mover per beat; each scene's set is drawn from its first frame; an in-scene
  stage change fires on the beat's first cue word; a sequence that must finish inside its beat carries a duration (typed
  lines ≤ 1.2 s, a Pkt run 1.2 s per link, an LSA flood ≤ 1.0 s, cost "+1" chips 0.4 s apart). **Text typed on a cue
  needs ≥ 0.6 s of narration left in its beat**; where a cue is a beat's last word, the text appears whole.
- "Phone:" lines give the 540×675 layout (labels ≥ 19 units, nothing within 24 units of an edge, nothing below a text
  baseline of 640). **The phone top lane (y 30–62) holds one chip at a time** (default 2.5 s for a passing chip; the
  question dock chip owns it at the end of the open and again in heal b3). **Desktop top lane:** its RIGHT half (x
  460–920) belongs to the FeatureTracker line in ospf; other chips go in its LEFT half, start-anchored at (40, 46), one
  at a time (v2: ospf's title is a card in cardTL, not a growing top-lane chip, motion M4).
- **Narrated exam pins stay still (v2, motion S1 considered, not adopted):** the player draws a pin as a static
  BeatCard (LessonPlayer `pinCard`) and scripts/lesson-qa/browser/stillscan.js skips pins on purpose ("pins are still on
  purpose"), so typing the card in step with the narration would be a new LessonPlayer feature for every video, not a
  plan fix. Part 1's six pins keep their cards; the longest (bgp-bw b6, 39 words ≈ 15 s) is within what 1.8 shipped.
- **Route lines are mono, never wrapped mid-field.** RouteTable's three forms (Shared components) decide how a route
  is laid out per slot; a beat names the form. The phone never shows a route line wider than 40 characters (≈ 456 units
  at mono 19).
- **LabStrip band:** the np-1-4 LabStrip's own geometry (desktop y 452, h 64 with a `sub` → bottom 516; phone y 576, h
  70 → bottom 646, sub baseline ≤ 640). Each beat that shows one says what leaves the band.
- **Match cuts:** static → floating (R1Edge, same place), cost → heal (the whole ClinicRouters set), eigrp → dual (the
  `left` map) declare `visual.enter: 'match'`; every other scene dissolves.

## Shared sections for both parts (Part 2 references these)

### The chapter map (`CHAPTER_2_1_MAP`, exported from ch-2-1-lesson.js, imported by ch-2-1b-lesson.js)
```
export const CHAPTER_2_1_MAP = {
  chapter: 'Chapter 2.1 · Routing',
  parts: [
    { title: 'How routers learn routes', short: 'How routers learn routes', minutes: <recorded>,
      items: ['Reading a route', 'Static and floating static', 'How routers share routes', 'OSPF', 'EIGRP', 'BGP'] },
    { title: 'Choosing, translating, and sharing the gateway', short: 'Choosing, translating, sharing', minutes: <recorded>,
      items: ['Choosing a route', 'NAT and PAT', 'Router on a stick', 'Sharing the gateway (FHRP)'] },
  ],
}
```
**Item order = teaching order (settled v1.1).** Part 1's six items follow its scenes (= page order, V1). Part 2's four
follow ITS scenes, which teach router on a stick BEFORE FHRP (the order Lab 28 builds them, and the HSRP scenes use the
subinterfaces: V-order), so the brief's last two items are swapped. Every beat that names or lights Part 2's items says
them in this order: Part 1's map b0 and next1 b1, Part 2's open b9, map b1 and next b0 (v2: homework1 b4 no longer
lists the four topics a fourth time, teacher S5; it says "when several routes match, which one wins"). The wording is the brief's. The `chapter` label is 21
characters ("Chapter 2.1 · Routing technologies", 34, is close to the 1.7 finding's limit on the phone card at 22 units;
the short label needs no check). Part 2's `short` (30 characters) keeps its phone one-line card "Part 2: Choosing,
translating, sharing" (38 characters ≈ 397 units) inside the ≈ 468-unit card; the full title (46 characters) would run
off it. **Settled v1.1:** Part 2 uses this `short` (its class-plan `videoShort` is the same text), and its map b0 puts the
recap chips 'routing table', 'static + floating', 'OSPF cost' on Part 1's card on its words «table», «floating», «cost». Two cards on desktop (each ≈ 428 wide):
the longest item "• Sharing the gateway (FHRP)" = 28 characters ≈ 308 units at 20, so every item fits one line; Part
1's card holds 6 items (70 + 28 + 18 + 6 × 36 = 332 < 372). No `wrapItems`. Phone: Part 1's card open (y 104–484, items
to y ≈ 330, the aside tags under them), Part 2 as a one-line card under it (y 500–562).

**The same map mechanics in both parts:** `here` on the opening word, `minutesCue`, `previewCue` (this part's items at
35%), `itemCues` in ITEM order, `peekCues` + `peekItemCues` for the other part (each named topic brightens on its word;
phone: the named part's card opens, the 1.4 mechanism); closing scenes use `doneCues` (item order), `moveCue`,
`nextItemCues` (item order). Part 2's items light on Part 1's map b0 «chooses», «translating», «cable», «gateway»
(peekItemCues) and next1 b1 «chooses», «translating», «cable», «gateway» (nextItemCues), in item order; Part 2's own map
b1 lights them on «chooses», «NAT», «cable», «share» (itemCues) and its next b0 ticks them on «choosing», «NAT», «stick»,
«sharing» (doneCues). Recap chips on the closing side: Part 2's map b0 (`recap`, part 0).

### The learning path (lessons.js `PATHS['network-plus']['2.1']`; the same block in both files)
Shared decision: video 1 → pages 1–6 → Lab 26 → video 2 → pages 7–11 → Lab 27 → Lab 28 → quiz. No `also` entries
(both page steps are single ranges, so 1.8's CC1 pair form isn't needed).
```
'2.1': [
  { kind: 'video', part: 1 },
  { kind: 'pages', from: 1, to: 6 },
  { kind: 'labs', ids: ['ch2-1-let-the-routers-talk'] },
  { kind: 'video', part: 2 },
  { kind: 'pages', from: 7, to: 11 },
  { kind: 'labs', ids: ['ch2-1-two-doors', 'ch2-1-one-cable-two-routers'] },
  { kind: 'quiz' },
],
```
`classPlan()` turns them into 8 rows: "Class: video part 1" · "Read pages 1–6" · Lab 26 · "Class: video part 2" · "Read
pages 7–11" · Lab 27 · Lab 28 · "Chapter quiz" (1.4's exact shape). Lab rows (network-plus-guide.js; short names = the
title before its colon): **Lab 26 "Let the Routers Talk"** (~55 min, opens **brightwater-1-8-golden.pkt**, which **Lab 25**
saved; saves brightwater-2-1-ospf.pkt, which no later lab opens), **Lab 27 "Two Doors to the Internet"** (~50 min, opens
**brightwater-1-8-dualstack.pkt**, which **Lab 23** saved; saves brightwater-2-1-backup.pkt), **Lab 28 "One Cable, Two
Routers"** (~65 min, opens **brightwater-1-7-vlsm.pkt**, which **Lab 21** saved; saves brightwater-2-1-stick.pkt). Three
labs, three different earlier files, none opening another 2.1 lab's save, so they can be done in any order; the
homework keeps number order. `next`: Part 1 → "Next class: video part 2"; Part 2 → "Next class: chapter 2.2". The
LearningPath checklist on chapter page 1 shows the same steps.

`LAB_DESC_2_1` (exported from ch-2-1-lesson.js, used by both class-plan intros, each ≤ 30 characters so the phone row
fits "~time · purpose"): { 'ch2-1-let-the-routers-talk': 'OSPF across the clinics' (23), 'ch2-1-two-doors': 'Backup line: floating + PAT'
(27), 'ch2-1-one-cable-two-routers': 'Router on a stick + HSRP' (24) }.

### The class-plan intro (both parts)
Both intros show all 8 rows as full rows (the 1.8 decision after its round 1: no one-row summary crammed into 9 px
text), `previewRows: true` (every row at 35% from the first frame until it lights on its word), labDesc `LAB_DESC_2_1`.
Heights (settled v1.1, the same in both intros): desktop uses teach.js's default (8 × 49 = 392 ≤ 396); the phone
default would be 4 × 64 + 3 × 80 + 64 = 560 > 522, so BOTH intros pass `heights` { p: [58, 58, 76, 58, 58, 76, 76, 56] }
= 516 ≤ 522 (lab rows keep 76 for their two lines; CHECK at build that a 58-unit row holds its label and one
description line, the 1.8 phone rule). Part 1: today =
row 1, its block = rows 1–3 (video, pages, Lab 26), lineCues for Lab 26 (desc + opens type on their words). Part 2:
today = row 4, its block = rows 4–8; `doneSummary` is NOT used (the 8 real rows fit; Part 2 lights and ticks rows 1–3 as
"done" on its plan b0 «one», «six», «twenty-six»: settled v1.1).

### Spoken-number and vocabulary conventions (both parts)
- Numbers, counts and times are WORDS in SAY. Addresses: octets as words with "dot" ("one seventy-two dot sixteen dot
  two dot two"; 172 is said "one seventy-two", 192 "one ninety-two", 224 "two twenty-four", 255 "two fifty-five", the
  chapter-1 convention); prefixes "slash twenty-four"; brackets "one hundred ten slash two" (never "one ten"); metrics
  in full ("one hundred thirty thousand, eight hundred sixteen", the comma keeps the subtitle phrase whole); AD values
  "one", "twenty", "ninety", "one hundred ten", "one seventy", "two hundred", "two fifty" (floating static), and Part 2's
  "zero" (connected), "one hundred twenty" (RIP), "two fifty-five". **v1.1, Part 2's forms (one list for both parts):**
  203 "two oh three", 168 "one sixty-eight", 113 "one thirteen", 198 "one ninety-eight", 100 "one hundred", 129 / 193 /
  125 / 126 as "one twenty-nine" / "one ninety-three" / "one twenty-five" / "one twenty-six"; after a whole address is
  said once in a beat, only the changing part ("dot twelve", "dot one twenty-five"); ports "forty-nine two hundred",
  "forty-nine two oh one", "four forty-three"; interfaces "G zero slash zero dot ten" (Part 1 reads its one printed name
  in full, "GigabitEthernet zero slash one"); "eight oh two dot one Q", "encapsulation dot one Q ten"; HSRP priority
  "one hundred", "one hundred ten", "zero to two fifty-five"; counts "one thousand twenty-four", "two hundred
  fifty-six". Neither part speaks "AD" (it says "distance" or "administrative distance") or a route code letter as a
  word except where Part 1 teaches the codes (sources, route-line).
- Terms Part 1 DEFINES that Part 2 uses without re-teaching: **routing table**, **prefix** (recalled from 1.7),
  **next hop**, **exit interface**, **route source codes C, L, S, S\*, O, D, B**, **gateway of last resort**,
  **administrative distance** (trust ranking, lower wins, only between routes to the same prefix), **metric** (ranks
  paths within one protocol), **default route**, **floating static route** (and that Lab 27 builds it), **static route
  removed only when the router can tell, usually its exit interface goes down**, **IP SLA tracking**, **dynamic routing
  protocol**, **neighbor**, **hello**, **convergence**, **IGP / EGP**, **distance vector / link state / path vector**,
  **OSPF** (router ID, LSA, LSDB, SPF, DR / BDR, area 0, ABR, cost, wildcard mask), **EIGRP** (successor, feasible
  successor, DUAL, variance, unequal-cost load balancing), **ECMP** (recalled from 1.6), **BGP** (AS, AS number, AS path,
  peer, eBGP / iBGP). Part 1 PREVIEWS but does not teach as a rule: **longest prefix match** (table b3: "Best matching
  means the most specific entry that contains the destination: the longest prefix"; route-line b4: "Next class puts them
  in order"). Part 2 owns the three rules in order and the full AD table (adds connected 0, RIP 120, 255).
- Terms Part 2 DEFINES (Part 1 never uses them): NAT, PAT, inside local / global, port forwarding, FHRP, VIP, virtual
  MAC, HSRP / VRRP / GLBP, priority, preemption, hold time, subinterface, router on a stick, `encapsulation dot1Q`, SVI.
  Part 1 says "translating private addresses to share a public one", "sharing a gateway between two routers" and
  "routing several networks over one cable" only as topic names (map b0, next1 b1; plan b2 names Lab 28 as
  "two routers sharing one gateway"), always in the map's item order. VLAN and 802.1Q tagging are recalled
  from chapter 1.x in Part 2, not used in Part 1.
- No red in either part except a real fault the narration names (Conventions → colour rule).

### Chapter pronunciation watch-list (shared; phonemize every entry IN CONTEXT before recording)
Proposed SPOKEN replacements (audio only; subtitles keep the SAY form). Check each with `Tokenizer().phonemize` in its
whole sentence first; add a fix only where the reading is wrong. Existing fixes stay (IPv4 → "I P version four", MAC →
"mack", VLAN → "vee-lan", ARP → "arp", the letter A as a name → "eh", "PC A" → "P C eh").
- **Routing acronyms (both parts):** OSPF → "O S P F"; EIGRP → "E I G R P"; BGP → "B G P"; eBGP / iBGP → "E B G P" / "I B
  G P" (the lower-case prefix must not become a word); IGP / IGPs → "I G P" / "I G P's"; EGP → "E G P"; **AS** (a bare
  capital AS, "an AS", "AS path", "AS number", "ASes") → "A S" / "A S's" (it must never read as the word "as"; rule:
  case-sensitive `\bAS(es)?\b`); ASN → "A S N"; LSA / LSAs → "L S A" / "L S A's"; LSDB → "L S D B"; SPF → "S P F";
  **DR** → "D R" (it must never read as "doctor"); BDR → "B D R"; ABR → "A B R"; DUAL → "dual" (Cisco's own reading; check
  it isn't spelled "D U A L"); AD → "A D" (check "AD" isn't read "ad" as in advert); ECMP → "E C M P"; RIP → "rip"; IS-IS
  → "I S, I S"; VRF → "V R F" (v2: Part 1 homework1 b0); NAT → "nat"; PAT → "pat"; FHRP → "F H R P"; HSRP → "H S R P"; VRRP → "V R R P"; GLBP → "G L B P"; VIP →
  "V I P"; dot1Q → "dot one Q"; 802.1Q → "eight oh two dot one Q"; SVI → "S V I"; IP SLA → "I P S L A"; TCP → "T C P";
  **ID** ("router ID") → "I D" (never "id").
- **Single-letter route codes** (Part 1's sources, route-line, final; Part 2's route selection): "O" alone → "oh"; "D" →
  "dee"; "C" → "see"; "L" → "el"; "S" → "ess"; "B" → "bee"; "S with a star" (S* is written "S with a star" in SAY).
  Check each in its sentence ("C is the connected network", "L is local", "O comes from OSPF, D from EIGRP, and B from
  BGP", "the route as a D route"): a bare capital letter at a sentence start can be read as a word.
- **Names and words:** HQ → "H Q"; R1 → "R one"; ISP → "I S P"; BackupISP (never spoken: the SAY says "the backup
  provider"); "GigabitEthernet zero slash one" (route-line b6: "gigabit ethernet"); Dijkstra → "dike-struh" (check);
  Cisco; "Loopback" (not spoken as a name); "hop-by-hop"; "loop-free"; "open-standard"; "link-state" / "link state";
  "distance-vector"; "two-hundred"; "megabit(s)", "gigabit"; "backhoe"; "autonomous"; "feasible"; "successor";
  "informational"; "redistributed" (not spoken: SAY says "copied into EIGRP from another source").
- **Numbers (both parts):** "one seventy-two dot sixteen dot two dot two" (check "seventy-two" isn't merged with "one"
  into "one hundred seventy-two" by the subtitle; spoken it's fine); "two twenty-four dot zero dot zero dot five";
  "one hundred ten slash two"; "one hundred thirty thousand, eight hundred sixteen"; "one dot one dot one dot one"; "zero
  dot zero dot three dot two fifty-five"; "two fifty" (floating AD); "ten plus one, eleven" (heal b4).
- **Run every SAY through the real phraseChunks** (desktop 9 words / 90 characters, phone 8 / 72) before recording
  (For the build 1); Part 1's run is in "Motion plan check".

## Shared components (np-2-1.js) — reconciled
**v2 changes to the shared specs** (each default-off for frames that don't ask for it, each checked in
l21/p1v2/checks2.py): routerGeo `chipAt` link-chip anchors for `full` (70% from HQ, 30 out), `left` and `top` (motion M3,
S23, Part 2's R13); ClinicRouters `lans[id].costChip` replacing v1's tag after a LAN chip (phone M11, motion M26, R14);
RouteLine's desktop labels above / below the line at y 200 with transient subs, and its phone label column at x 260
(motion M1, phone M1); AdLadder `tickNumO`, short-axis `ticks: [0, 255]`, chip `tag.side`, a two-line `arrowText`, and
`arrowAt` used by Part 1 too (motion M8, phone M12, R10–R12); np-1-3 PktChip `w` as CC4 (R15).
**One file, one spec per job.** `src/components/guide/lessonAnims/np-2-1.js` holds every drawing BOTH parts use:
**routerGeo + ClinicRouters**, **RouteTable**, **RouteLine** and **AdLadder** (no other drawing is used by both parts).
**v1.1 (reconciled):** each spec below is Part 1's spec PLUS every prop or option Part 2's beats use (its requests R3a–c
and R5, and the props its beats name), each marked **[P2]**, each with a default that leaves Part 1's frames unchanged.
Part 2's file refers to these components by name only. Part 2's own drawings (RulesRail, NestBars, RuleFunnel, TwoDoors,
NatWords, NatKinds, NatTable, BldgMap, TagFrame, HsrpTimeline, OnCall, OneTrip…) are specified in Part 2's file and live
in np-2-1c/d/e.js ("Scenes → Files"). **One world, two drawings:** R1's edge is R1Edge in Part 1 and TwoDoors in Part 2
(different layouts for different jobs); both label the providers with the labs' names, "ISP" (main line) and
"BackupISP" (backup line), both draw the cable modem (Dev `modem`) on the backup line, and both use Dev `router` for R1. Each component is linted ALONE (desktop + phone, every state, every
label on, the longest text any scene of either part gives it) and its props frozen before the scene files are built.
Coordinates are defaults; a scene passes its own (each scene's Set says which). What a scene draws AROUND a component
(pills, tags, arrows, chips, cards) is scene-level, drawn with KIT pieces (`Txt`, `Pill`, `Check`, `XBadge`, `Arrow`,
`Chip`, `Burst`, `Ring`) and np-1-6 `Lt`.

Common to all: `P` (phone layout), `t`, `reduced`, `o` (opacity, default 1). Colours by the colour rule. Reused, not
rebuilt: np-1-6 `Dev` (router, switch, server, cloud, modem, pc), `Link`, `Hull`, `StoryGlyph`, `Lt`; np-1-2 `Glyph`,
`Pkt`, `Lbl`; np-1-3 `Person`; np-1-4 `LogLines`, `MsgLadder`, `LabStrip`, `DoorGlyph`; np-1-7 `StepList`, `LookAlikes`,
`BitCells`, `tw`, `typ`, `NET`, `WARN`; np-1-8 `FeatureTracker`; KIT `Device`, `DanaBubble`.

**routerGeo(P, layout)** → `{ at: { HQ, North, South }: [x, y], s, nameAt, subAt, lanAt: { id: [x, y, anchor] },
chipAt: { 'HQ-North' | 'HQ-South' | 'North-South': [x, y, anchor] } (v2: the link-chip anchors below, per layout),
link(a, b) → { a, b, mid, out (unit normal pointing away from the triangle's centre), len }, slots: {…} }`. Router
positions keep the triangle of chapter 1.8's ClinicWan (`wan`: HQ on top, North bottom-left, South bottom-right) so the
three clinics sit where the learner last saw them. Layouts:
- **`full`** (open, ospf, cost, heal): **desktop** HQ (480, 110), North (190, 380), South (770, 380), Dev `router` s 0.9
  (half ≈ 25); names 20 / 800 centred: HQ INSIDE the triangle under its icon at (480, 162), North (190, 430), South
  (770, 430); sub line (router ID or a role) 19 / 700 `--text-primary` at +24 (HQ 186, North / South 454); LAN chips
  (19 / 700 in a rounded `--surface` chip, a small loopback ring glyph at its left) HQ (480, 214) centred (inside the
  triangle: the links are at x ≈ 368 / 592 at y 214, the 140-unit chip spans 410–550), North (190, 486), South (770,
  486) (bottom ≈ 501 ≤ 516). Slots: **cardTL** x 40–330, y 80–230 (the HQ–North line is at x ≈ 351 at y 230), **cardTR**
  x 630–920, y 80–230 (the HQ–South line is at x ≈ 609 at y 230), **inner** x 340–620, y 248–350 (inside the triangle,
  under HQ's LAN chip). Link midpoints: HQ–North (335, 245), HQ–South (625, 245), North–South (480, 380). **Link-chip anchors (v2, motion
  M3: the midpoint + 34 rule put the chips on cardTL's and cardTR's bottom corners):** every chip a scene hangs on a link
  (cost "1" / "10", "+1", "FULL", "FULL · DR", the hello-match chips, the dead-interval countdown) sits at **70% of the
  way from HQ, 30 units outward**: HQ–North **(257, 277)**, HQ–South **(703, 277)**; North–South stays at the midpoint +
  34 outward, **(480, 414)**. Text chips wider than 40 units are end-anchored at x 270 (HQ–North) / start-anchored at x
  690 (HQ–South) so they never cross their line (at y 277 the HQ–North line is at x ≈ 302); all of them sit below the
  cards (y ≥ 261) and above North's / South's icons (y ≤ 355). `routerGeo().chipAt(link)` returns these.
  **phone** HQ (270, 120), North (96, 400), South (444, 400), s 0.75 (half ≈ 21); names 19 / 800: HQ (270, 168), North
  (96, 444), South (444, 444); subs at +22; LAN chips HQ (270, 236) (links at x ≈ 198 / 342 there; chip 130 wide),
  North (96, 496), South (444, 496) (chip 130 wide: x 31–161 / 379–509, ≥ 24 from the edges). Slots: **lower** x 24–516,
  y 520–640 (one card at a time: a title + two mono-19 lines, three lines, or heal's four 30-pitch lines from y 544;
  never more than two things at once); **inner** x 190–350, y 262–360 (small: one chip or two short lines); top lane y
  30–62 (one chip). Link-chip anchors (phone, unchanged, for the r 16 cost circles and "+1"s): HQ–North (160, 252),
  HQ–South (380, 252), North–South (270, 426) (under the line; North–South's midpoint is (270, 400)). **Phone text chips
  (confirmation round, phone 2):** a text chip of ≤ 6 characters ("FULL") sits 20 units further out, at HQ–North **(140,
  240)**, HQ–South **(400, 240)**, North–South **(270, 446)** (`chipAt(link, 'text')`); anything longer ("area 0 = area 0
  ✓", "10 / 40 ✓", "FULL · DR", the countdown) goes in the phone lower band (y 560 / 592), one at a time: at 24 units
  from its line a wider pill would cross it.
- **`left`** (table, static b0–b2, dynamic, eigrp, dual, final): **desktop** the triangle in the left column x 40–450:
  HQ (240, 110), North (100, 340), South (380, 340), s 0.75; names HQ (240, 150) inside, North (100, 384), South (380,
  384); subs at +22; LAN chips HQ end-anchored at (200, 112) (left of HQ, clear of the HQ–North line, which leaves HQ's
  icon at ≈ (226, 132)), North (100, 436), South (380, 436); the **right column** x 480–920, y 76–516 is free for a
  table, a list or a card; a bottom lane y 466–516, x 40–450 for one caption or one route row. **Link-chip anchors
  (v2, motion S23 / shared request R13, the midpoint + 34 outward rule):** HQ–North (141, 207), HQ–South (339, 207),
  North–South (240, 374); a North–South `label` goes inside the triangle at (240, 316). These `left` anchors (and
  `top`'s below) take only the r 16 cost circles and chips ≤ 40 units wide: outside these links there is no room for an
  end-anchored text chip (unlike `full`), so a scene puts any longer link text in the top lane or a card (confirmation
  round, motion 5). **phone** = `top`.
- **`top`** (phone only; the phone form of `left`): HQ (270, 100), North (96, 286), South (444, 286), s 0.62; HQ's name
  start-anchored beside it at (304, 106), sub (304, 128); North (96, 324) / South (444, 324), subs at +20; LAN chips
  only when a scene passes `lans` (HQ end-anchored (236, 104), North (96, 370), South (444, 370)); the **lower band**
  y 390–640 (or y 400 with LAN chips) is free. **Link-chip anchors (v2, shared request R13):** HQ–North (158, 170),
  HQ–South (382, 170), North–South (270, 320); a North–South `label` inside the triangle at (270, 250). Cost circles and
  chips ≤ 40 units only (as `left`).
- **`mini`** (route-line, desktop only): HQ (720, 330), North (590, 460), South (850, 460), s 0.6; names beside: HQ
  start (752, 336), North (590, 500) centred, South (850, 500); no subs, no LAN chips unless a scene passes one (route-line draws South's inside the triangle at (720, 432), with a leader to
  South; confirmation round, motion 2). Phone has no mini map (route-line's phone form is the stacked field list).
  **[P2]** `lanAt` for `mini`: North end-anchored at (560, 466) (the chip spans x ≈ 430–560, left of North's icon and
  clear of the HQ–North line and of Part 2's card, x 40–560 / y 84–380), South (720, 432) inside the triangle with a
  leader, as route-line. Part 2's open
  uses `mini` on desktop (`top` on phones) with `routers[id].nameO` 0 → 1 on its words, `lans.North`, and
  `links['HQ-North'].label` "OSPF"; its metric scene uses `left` / `top` with `links[…].cost` (at the v2 anchors), `lans.South` + `costChip` (v2, R14),
  `traces` and `pkts`, all in the spec below. No other new ClinicRouters prop.

**ClinicRouters({ P, t, reduced, layout = 'full', o = 1, routers, lans, links, traces = [], pkts = [], lsas = [], hellos,
children })**
- `routers` { HQ | North | South: { o = 1, hi (glow 0..1), gear (0..1: a small `gear` StoryGlyph spinning at the
  icon's upper right, the "calculating" sign), name (default the id), nameO = 1, sub (text), subO = 0, subP = 1 (typing),
  badge: { text, o, tone } (a pill above-right of the icon: "FULL", "DR", "ABR"), dim (0..1 → 35%) } }.
- `lans` { HQ | North | South: { o, text ("10.2.0.0/24"; a changed text retypes over 0.6 s, cost b7's "10.2.0.1/32"),
  textP (typing), hi, glyphPulse (0..1: the loopback ring glyph pulses), costChip: { text, o, dashed } (v2, shared request
  R14 + phone M11 / motion M26: the LAN's cost drawn as the same r 16 cost circle the links use, at the chip's LEFT end,
  REPLACING the loopback ring glyph, on both layouts; `dashed` = an empty slot, cost b0), dimTo (0..1: the chip fades to
  30%, "dark from HQ") } } — drawn only when given. **No cost tag after a LAN chip** (a "cost 1" tag after South's phone
  chip ran off the frame and HQ's crossed the HQ–South link): a LAN's cost is `costChip`. `tag: { text, o, side = 'after'
  | 'before' | 'under' }` stays only for a short word (≤ 4 characters) where the scene has checked the room: Part 2's
  open b1 tags the `mini` North chip "LAN" (CHECK at build: the `mini` North chip is end-anchored at (560, 466), so its
  tag goes `side: 'before'` (x ≈ 380–420) or `'under'`, never after it, where North's icon sits at x ≈ 573). Part 1
  uses no LAN tag; a scene that must say more about a LAN chip uses a slot (the top lane, a card) or retypes the chip's
  own text.
- `links` { 'HQ-North' | 'HQ-South' | 'North-South': { o = 1, state: 'up' | 'down' | 'whatif' | 'idle', p = 1 (drawing),
  hi (0..1 glow), cost: { text, o, warn (amber), pulse }, addr: { a ('.1'), b ('.2'), o, hiA, hiB } (19 / 700 tags at
  22% / 78% along the link, 18 units out), label: { text, o, at } (e.g. "172.16.2.0/30", "1 Gbps fiber"), twin: { o,
  label, state, flow, gap = 16 } (a SECOND parallel line, `gap` units to the outward side: dual's 100 Mbps backup link;
  its own state and label), flow (0..1: dashes running along, the "in use" sign) } }. `down` = a red line, dashed, with
  a red ✕ (XBadge `tone: 'fault'`) at the midpoint (the fault is named whenever it's used); `whatif` = amber dashed, no
  ✕ (a link "if it fails"); `idle` = up but unused, 45% (heal b5's direct link with cost 10).
- `traces` [{ via: ['HQ', 'North', 'South', 'lan:South'], o, p (0..1 drawn along), tone: 'ok' | 'neutral' | 'warn' }]:
  a 10-unit soft band under the links along the named points (ok = `--success` tint, the chosen path; neutral = the
  other path; warn = amber).
- `pkts` [{ via, p, label, tone, drop (0..1: the Pkt falls 20 units and gets a red ✕, the fault "dropped"), o }]: an
  np-1-2 Pkt runs along the points (hidden at p 0, parked at p 1); label 19 / 700 above it ("to 10.2.0.1").
- `lsas` [{ from, to, p, text = 'LSA', o }]: an envelope chip (StoryGlyph `envelope` 0.7 + the text) travelling along a
  link; `hellos` { 'HQ-North': o, … } (0..1): small dots pulsing both ways along each named link every 1.2 s of `t` (the
  "hello" sign; `reduced` → static dots).
- Named points for `via`: HQ, North, South (the routers), 'lan:HQ' / 'lan:North' / 'lan:South' (the LAN chips), and [x,
  y].
- children are drawn last, on top. Every label in it ≥ 20 desktop / 19 phone; nothing is ever scaled.

**RouteTable({ P, x, y, w, form = 'line', title, titleO = 1, titleP = 1, gw, gwO = 0, rows = [], pitch, o = 1, box =
true })** — a terminal-style card (rounded `--surface` rect, `--text-secondary` outline, mono text in `--text-primary`).
**[P2]** `titleP` (0..1): the title types; when a scene changes `title`, the new text types over ≤ 0.6 s (Part 2's
longest b6 "On the exam").
- `rows` [{ code, prefix, ad, metric, via, iface, age, conn (true = a connected / local row: "is directly connected,
  <iface>"), o = 1, p = 1 (typing, ≤ 1.2 s), hi, ok (✓ at the end), strike (0..1: an amber line through it, then fade to
  40%: "removed"), ghost (0..1: dashed outline, 35%: "waiting / not in the table"), warn: ['ad' | 'metric' | 'via' |
  'prefix' | 'len'] (those fields in amber, "this changed"), ring: [fields] (a thin `--text-primary` ring, "look here"), at (a
  float row index; rows glide between indexes: "floats up") }]; `gw` = the "Gateway of last resort is …" header line.
  When a beat says a field "glows", that is `ring` on that field; "an amber ring" is `ring` + `warn` on the same field.
- **[P2] row additions (all default-off):** `'len'` as a `ring` / `warn` field key = only the "/nn" of the prefix (the
  longest-prefix scenes ring the length, not the whole prefix); `cont: true` = a continuation row with no code and no
  prefix, its "[ad/metric] via …" starting under the row above's AD column, as IOS prints an equal-cost second path
  (`line` form: indent = the width of the row above's "code prefix ", e.g. 16 characters for `O 172.16.3.0/30 `, so `[110/2]
  via 172.16.2.2` ends at 38 characters ≈ 433 units, inside 456; it takes one pitch and counts as a row for `at`; Part 2's
  metric b2); `dx` (0..1) = the row slides 60 units right while fading to 0 over 0.5 s, used after `strike` for a route
  that leaves the table (Part 2's ad b2, metric b1); `tail` (text) = printed in place of "via <via>", e.g. `→ internet`
  (Part 2's what-if default row, `S* 0.0.0.0/0 [1/0] → internet`, 29 characters); `ghostO` (default 0.35) = the text
  opacity of a `ghost` row (Part 2's what-if rows the narration reads use 0.7 so they stay readable; the dashed outline
  says "not real"); `slot` (0..1) = an empty dashed row outline at that index before the row types, showing only `code`
  if one is given (e.g. "?": Part 2's open b2 and ad b0). Match dots, why-pills, the "=" between equal prefixes and the
  win Burst stay scene-level.
- **Forms:** `cisco` (desktop full width, sources): IOS's own text, e.g. `C    192.168.10.0/24 is directly connected,
  GigabitEthernet0/0` (≤ 64 characters, mono 19 → ≤ 730 units, card x 40–920), pitch 32. `line` (phone everywhere;
  desktop in a ≥ 440-wide slot): `O 10.2.0.1/32 [110/3] via 172.16.1.2` (≤ 40 characters ≈ 456 units at mono 19); a
  connected row reads `C 192.168.10.0/24 · G0/0`; pitch 34. `split` (desktop slots 260–300 wide: cardTL / cardTR): two
  lines per route, line 1 `O 10.2.0.1/32 [110/2]` (≤ 22 characters ≈ 251 units), line 2 indented 24 `via 172.16.2.2`;
  pitch 26 inside a route, 40 between routes. Title 19 / 800 at the card's top-left ("HQ# show ip route", "HQ's route to
  South").
- Phone: `line` only; a card never holds more than 4 rows in the lower band (y 520–640 holds a title + 2 rows; the
  sources scene's 8 rows use the whole y 96–420 band).

**RouteLine({ P, fields = [], typeP = 1, y, o = 1 })** — the field-by-field reader (route-line scene only; Part 2 never
reads a full Cisco line field by field, so it doesn't use it; no [P2] additions).
- `fields` [{ k, text, label, sub, o = 1 (field text), box (0..1: a dashed outline around the field), lo (label
  opacity), so (sub opacity), hi (glow), ring, warn }] in line order, plus the separators the line prints (", ", " ")
  given as fields with no label.
- **Desktop (v2, motion M1: v1's two label rows under the line collided and the "O" label ran off the frame):** the
  whole line in mono 21 at **y 200** starting at x 60 (66 characters × 12.6 ≈ 832 → x 60–892). Labels go ABOVE or BELOW
  it (`side: 'above' | 'below'` per field): above-line fields get a bracket at y 180–188 and their label 19 / 800 at y 158;
  below-line fields a bracket at y 210–218 and their label at y 246. Field centres (from the character positions):
  o 66, dst 155, ad (the "110") 268, met (the "2") 305, via 431, age 595, if 778. Labels: **above** o "from OSPF"
  start-anchored at x 40 (40–137), ad "administrative distance" centred 268 (150–386), if "exit interface" centred 778
  (708–849); **below** dst "destination network" (58–251), met "metric" (274–337), via "next hop" (392–471), age "age"
  (580–611); no two labels in one row overlap. **Subs are transient** (19 / 600 `--text-primary`; above-row subs at y
  134, below-row subs at y 270): a sub shows only while its field is being read and fades when the next field's label
  arrives, so two subs never share a row. Everything sits in y 110–290; the lower band y 300–516 is free (the mini map
  x 560–900, and an opaque card slot x 40–540, y 330–420 for the scene's rules / sentence card).
- **Phone (v2, phone M1: v1's label column at x 170 ran through "via 172.16.2.2," and "GigabitEthernet0/1"):** the line
  printed whole on three mono-19 lines at y 96 / 122 / 148 (`O 10.2.0.0/24 [110/2]` / `via 172.16.2.2, 00:04:11,` /
  `GigabitEthernet0/1`); then one ROW per labelled field from y 198 at a 62 pitch: the field's text in mono 19 / 800 at
  x 40 (`[110/2]`'s two numbers are two rows: `110` and `2`; the longest, `GigabitEthernet0/1`, ends at 245), its label
  19 / 800 at **x 260** (the longest, "administrative distance", ends at 502), its sub 19 / 600 at x 260, +26 (the
  longest, "South's end of the link", ends at 502). A field row may also show a short qualifier under its field text
  (x 40, +26, ≤ 11 characters: route-line b4's "same prefix" / "one protocol"); there is never a second sub line. Seven
  rows → y 198–570, last sub baseline 596 ≤ 640. A field's box on the top lines and its row light together.

**AdLadder({ P, layout = 'h', x0, x1, y, y0, y1, chips = [], ticks = [0, 50, 100, 150, 200, 255], tickNumO = 1, axisO =
1, arrowO = 0, arrowHi = 0, arrowAt, arrowText = 'lower = more trusted', o = 1 })** — administrative distance as a scale
(floating, eigrp, bgp-bw, final; Part 2's ad). `ticks`: the short axes (floating's phone, eigrp, bgp-bw) pass [0, 255]
(v2: their middle tick numbers sat under lane-1 chips); `arrowHi` (0..1): the arrow glows (final b4 «Lower»); `arrowAt`
[x, y]: moves the arrow (start-anchored) — **v2, used by Part 1 too:** eigrp desktop (520, 500) / phone (50, 632), bgp-bw
desktop (560, 500), floating phone (50, 636); **[P2]** Part 2's phone `v` ladder puts it at **(330, 190)** with a
two-line `arrowText` "↑ lower =\nmore trusted" (lines 24 apart; v2, shared request R12: the "new" tag of R11 sits at
248–290 on y 96, where v1's (260, 96) put the arrow; nothing else is in x 330–470, y 176–220 on that ladder; it fades on
Part 2's ad b4 «yourself» before the phone bracket at x 330 draws). **`tickNumO` (0..1, v2, motion M8 / shared request
R10):** the tick NUMBERS (not the tick marks) fade to it; a ladder fades them as its first lane-1 chip lands (final b4
«twenty»; Part 2's ad b3 «External»), because lane-1 chips sit at +22 … +51 and the numbers at +10 … +26 (OSPF 110's chip
x 367–483 covers the "100" tick at x 394; iBGP 200's chip covers "200"). The chips carry their own values from then on.
The phone `v` keeps its numbers (left of the axis, x < 64, never under a chip). An `arrowText` containing "\n" draws as
two lines.
- `chips` [{ ad, text ("OSPF 110"), o, hi, warn, lane (desktop: 0 above the axis, 1 below, 2 further above, 3
  further below; a phone short `h` axis uses lanes 0 / 1 the same way), **[P2]** dy (phone `v` only: a nudge in units
  along the axis, with a thin leader line from the value to the chip; default 0), **[P2]** ghost (0..1: a dashed chip
  outline at its value with no text, "a place for a new value"; it can `hi`), **[P2]** tag ({ text, o, side = 'below' |
  'right' | 'left' }: 19 / 700, e.g. "new"; **v2, shared request R11:** 'right' draws it on the chip's own baseline 8
  units after its right end, 'left' 8 units before its left end, end-anchored: under a chip it hit the next chip on the
  phone `v` ladder (30 apart) and ran off the frame under "never installed 255"; Part 2's ad b3 uses desktop 'right' for
  connected 0 (x 200–242) and RIP 120 (x 516–558), 'left' for never installed 255 (x 622–664), and phone 'right' for all
  three (248–290 at y 96, 200–242 at y 356, 344–386 at y 632)) }]. Value → position is linear over 0–255. The values either part places: 1, 20, 90, 110, 170, 200,
  250 (Part 1) and **[P2]** 0 (connected), 120 (RIP), 255 (never installed).
- **Desktop `h`:** axis x0 80 → x1 880 at y (default 300), ticks + 19-unit numbers at `ticks`; chips
  (19 / 800, rounded, ≈ 12 units a character + 20) centred on their value with a short stem to the axis, lanes at y −34
  / +40 / −70 / +76. **Short axes (v2, motion M8 + phone M12; each checked):** eigrp b5 desktop x 520–900 at y 410: EIGRP
  90 lane 0 (y 376, x ≈ 596–712), OSPF 110 lane 1 (y 450, ≈ 626–742), "EIGRP ext 170" lane 2 (y 340, ≈ 685–861); phone x
  50–490 at y 560: 90 lane 0 (y 526, ≈ 147–263), 110 lane 1 (y 600), "EIGRP ext 170" lane 2 (y 490, ≈ 255–431). bgp-bw desktop
  x 80–880 at y 440: lane 0 (y 406) eBGP 20 (91–195), OSPF 110 (367–483), iBGP 200 (649–765), lane 1 (y 480) EIGRP 90
  (304–420); phone x 50–490 at y 560, the four alternating 526 / 600. floating phone x 50–490 at y 610, lane 0 at y 576. Close values must use different lanes (1 and 20 are 63 units apart; 90 and 110 are 63; 170, 200 and
  250 are 94 and 157 apart); final b4's lanes are given there. Chips are clamped inside x 40–920 (the stem stays on the
  value): "static 1" at 1 starts at x 40, "floating 250" at 250 ends at x 920; with final b4's lanes no two chips in one
  lane overlap (lane 0: static 40–156, EIGRP 90 304–420, EIGRP ext 170 525–701, floating 756–920; lane 1: eBGP 20 91–195,
  OSPF 110 367–483, iBGP 200 649–765; checks.py). The arrow "← lower = more trusted" (19 / 700) under the
  axis's left end at y + 112 (or + 60 with no lane-1 chips). **[P2]** Part 2's ad b3 keeps those seven chips in those
  lanes and adds "connected 0" (lane 2, clamped to x 40–192), "RIP 120" (lane 2, x 404–508) and "never installed 255"
  (lane 3, clamped to x 672–920); no two chips in a lane overlap (scratchpad l21/rc/checks.py). With its axis at y 380
  the lane-2 chips (y 310) clear its HQ card (bottom y 262), and its ad b4 brackets sit at y 482 with labels at y 508 (the
  arrow fades first, on ad b4 «yourself», on both layouts).
- **Phone `v`:** a vertical axis at x 64 from y0 (0) to y1 (255) (default y 110–620 → 2.0 units per AD), numbers left of
  it (19), chips start-anchored at x 88 beside their value (1 and 20 are 38 units apart, 90 and 110 are 40, so one lane
  fits every value Part 1 uses, all with `dy` 0: final b4's y 112 / 150 / 290 / 330 / 450 / 510 / 610 are unchanged);
  the arrow "↑ lower = more trusted" at (88, y0 − 24). Chips are 28-unit pills, so chip centres stay ≥ 30 apart.
  **[P2]** Part 2's ten values need `dy` where values crowd: 0 → −14 (y 96), 1 → +14 (126), 20 → +6 (156), 90 → 0 (290),
  110 → −6 (324), 120 → +6 (356), 170 → 0 (450), 200 → 0 (510), 250 → −12 (598), 255 → +12 (632; baseline 639 ≤ 640);
  the closest pairs are 30 apart (0/1, 1/20); the arrow at `arrowAt` (330, 190) on two lines (v2, R12) ends at x ≈ 460; "never installed 255"
  from x 88 ends at x 336. A scene that has a phone lower band
  only (floating, eigrp) uses a short horizontal phone axis instead: x 50–490 at its y, two or three chips, lanes as
  desktop.

**How Part 2 uses these specs (settled v1.1):** RouteTable `line` on both layouts for HQ's three routes (`S
10.1.0.0/22 [1/0] via 172.16.1.2` = 35 characters ✓; the default as the what-if `S* 0.0.0.0/0 [1/0] → internet` = 29 ✓,
`ghost` + `ghostO` 0.7 + `tail`, never "via 203.0.113.2" on HQ: alignment item 8), `split` only for ad b2's narrow R1
card, and the [P2] row props above; AdLadder `h` / `v` with the seven Part 1 values at Part 1's lanes plus 0, 120 and 255
(lanes and phone `dy` above); ClinicRouters `mini` / `top` (open) and `left` / `top` (metric). RouteLine: not used.
**Build rule:** lint each component with Part 1's AND Part 2's longest texts and every [P2] prop on, before either part's
scene files are built.

---

### 1 · open — The link goes down (`link-fails`, new; ClinicRouters `full`, RouteTable `split`)
Set from frame 1: ClinicRouters `full` at 100%: HQ, North, South with names (no subs), the three links `up`, LAN chips
"10.0.0.0/24" (HQ), "10.1.0.0/22" (North), "10.2.0.0/24" (South). The route card slot is **cardTL** (desktop x 40–330, y
80–230; RouteTable `split`, title "HQ's route to South"); **phone** the lower band (x 24–516, y 520–640; RouteTable
`line`). The top lane is empty; **cardTR** (desktop) is empty until b2.

b0 SAY: "Brightwater's three clinics, HQ, North and South, are joined by three links, and every route between them was typed by hand. So here's today's question: what happens when one of those links fails?"
- SHOW: «clinics» the three routers glow in turn (0.3 s apart); «joined» the three links pulse once, one after another;
  «typed» a tag "every route typed by hand" types in the top lane (desktop start-anchored (40, 46)); «question» the tag
  fades and a "?" pill drops onto the HQ–South link's midpoint; «fails» the HQ–South link turns `whatif` (amber dashed:
  a what-if, nothing has failed yet).

b1 SAY: "First, the way the clinics run today. Here's HQ's route to South's network, the one you typed in Lab eighteen: everything for South goes straight down the direct link. Now watch that link go down."
- SHOW: «today» the "?" pill leaves and the HQ–South link returns to `up`; a tag "Static routes" (top lane); «route» the
  route card draws and types `S 10.2.0.0/24 [1/0]` / `via 172.16.2.2` (phone: one line `S 10.2.0.0/24 [1/0] via
  172.16.2.2`); «eighteen» a "Lab 18" tag beside the card's title; «straight» a Pkt "to South" runs HQ → South → lan:South
  (1.2 s) and lands ✓; «down#2→down1» the HQ–South link goes `down` (red, dashed, ✕; sfx buzz on `down1`).

b2 SAY: "HQ can tell its link is gone, so it removes the route. With no other route to South, every packet for South is dropped. North still has a path to South, but nobody told HQ. Until someone types a new route, South is dark."
- SHOW: «removes» the route card's lines strike through (amber) and fade to 40%; «other» a tag "no route to South" types
  in the emptied card; «dropped» a Pkt leaves HQ toward South, stops at HQ's edge and drops (red ✕: the fault); «North»
  North glows and the North–South link pulses; «told» a dashed arrow North → HQ with a "?" (amber, 0.6 s); «types» a
  blinking cursor "_" in the empty card; «dark» South's LAN chip dims to 30% and a red-outlined card "South: unreachable
  from HQ" appears whole (it is the beat's last word) in **cardTR** (desktop x 640–910, y 150–200) with a dashed leader
  down to South's chip (v2: it overlapped South's chip at y 510); phone: a red tag "unreachable from HQ" end-anchored at
  (506, 548), under South's column, replacing the lower band's card.

b3 SAY: "Now the same failure, with one change: the routers run a routing protocol called OSPF. Here's HQ's route to South, learned by OSPF this time: still straight down the direct link, with a two at the end. The link goes down, the routers tell each other, and within seconds HQ has a new route, through North."
- SHOW (v2: staggered, one mover per word): «same» the reset: the link `up`, South's chip at full, the "unreachable" card
  and the "Lab 18" tag gone; «change» the top-lane tag cross-fades to "OSPF" (0.3 s); «protocol» the card retypes `O
  10.2.0.1/32 [110/2]` / `via 172.16.2.2` (phone one line); «OSPF» the "OSPF" tag pulses; «down#2→down3» HQ–South goes
  `down` again (sfx buzz on `down3`); «tell» two LSA chips run from HQ and from South toward North along the two live
  links (≤ 1.0 s, sfx whoosh); «seconds» a stopwatch glyph ticks once just right of the card (desktop (346, 96); phone at
  the card's right end); «route#2→route3» the card's line rewrites: "[110/3]" and "via 172.16.1.2" in amber; «North» a Pkt runs
  HQ → North → South → lan:South (1.6 s) on an `ok` trace and lands ✓.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); cue words moved: down3: «down» → «down#2»; route3: «route» → «route#2»; new cues: «learned→learned3» «two→two3»; visual changes in l21/r1/visual-p1-*.md.

b4 SAY: "Two numbers changed. The two became a three, and the next hop, the router it's handed to, moved to North. By the end of today's class, you'll read that line like a sentence, and you'll know exactly why the two became a three."
- SHOW: «numbers» the bracket "[110/3]" gets a ring; «three» the "3" pops (amber); «hop» "via 172.16.1.2" gets a ring and
  a small tag "next hop" (desktop inside the card under line 2; phone the top lane, replacing the "OSPF" tag); «handed» a
  short arrow from HQ toward North pulses once; «North» North glows; «line» the card's whole line glows once;
  «sentence» dashed boxes outline each field of the card's line, one after another (0.15 s apart); «exactly» the dock
  chip "Why did 2 become 3?" types into the top lane (replacing the "OSPF" / "next hop" tag; it leaves with the scene's
  dissolve and returns in heal b3).
- Motion: b0 routers then links then the what-if; b1 the card, the packet, the failure; b2 removal, drop, North, the
  dark chip; b3 the reset, the tag swap, the retype, then the second failure, the flood, the rewrite, the reroute; b4
  rings, the next-hop tag and the dock. Longest quiet ≤ 11 words.
- Phone: ClinicRouters `full` phone geometry (HQ (270, 120), North (96, 400), South (444, 400)); the route card in the
  lower band (one `line` row, title "HQ → South" 19 / 800 at (40, 540)); the top lane holds one tag at a time ("Static
  routes", "OSPF", "next hop", then the dock chip); "unreachable from HQ" replaces the card in b2 at (506, 548), end-anchored.

### 2 · title — How Routers Learn Routes (`title-icons`)
visual: `{ kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 2.1 · Part 1', title: 'How Routers Learn
Routes', sub: 'The routing table, static and floating routes, OSPF, EIGRP and BGP.', icons: ['router', 'router',
'switch', 'cloud', 'server'], pill: { text: 'Part 1 of 2', cue: 'p1' } }`. The title reuses no lab name ("Let the
Routers Talk", "Two Doors to the Internet", "One Cable, Two Routers") and promises only Part 1's topics. Desktop: 24
characters → two lines at 64 ("How Routers" / "Learn Routes"). Phone: the same two lines at 50; sub ≤ 3 lines of ≤ 32.

b0 SAY: "This is chapter two point one: routing technologies, the first chapter of domain two. Part one: how routers learn routes."
- SHOW: icons, kicker and title from frame 1 (the open's dock chip leaves with the 0.4 s dissolve; v2: title-icons
  doesn't draw it); «technologies» the sub fades
  in; «domain» the kicker glows once; «one#2→p1» the pill "Part 1 of 2".
- Motion: the chip leaves, the sub, the kicker glow, the pill (21 words ≈ 8 s; the icons' idle motion runs throughout).
- Phone: two-line title at 50; the pill under the sub.

### 3 · map — The chapter map (`part-map`, two parts)
visual: `CHAPTER_2_1_MAP` (Shared sections), current 0, previewCue 'preview', minutesCue 'mins', itemCues ['i1' …
'i6'], peekCues { peek2: 1 }, peekItemCues { 1: ['pk1', 'pk2', 'pk3', 'pk4'] }, brightenCues { teach: 0, build: 0 }, peekEndCue 'six1',
tags [{ text: 'exam: how it works', cue: 'aside', out: 'bye', at: [150, 512], pAt: [44, 428], pAnchor: 'start' },
{ text: 'what it measures', cue: 'measures2', out: 'bye', at: [380, 512], pAt: [276, 428], pAnchor: 'start' },
{ text: "where it's used", cue: 'used2', out: 'bye', at: [600, 512], pAt: [270, 464] },
{ text: '→ Lab 26', cue: 'lab2', at: [456, 336], anchor: 'end', pAt: [500, 322], pAnchor: 'end' }].
Positions (v2, computed from teach.js's part-map geometry): desktop cards x 40–468 / 492–920, y 112–484, items at y 228 +
36 n, so the OSPF item (n 3) sits on y 336; the three exam tags (pill width = characters × 19 × 0.56 + 28) span 40–260,
281–479 and 506–694 under both cards, none overlapping; "→ Lab 26" end-anchored at 456 spans ≈ 343–456 inside Part 1's
card on the OSPF item's line. Phone: Part 1's card y 104–484 with items at y 220 + 34 n (the last at 390), so the three
tags sit inside the card under the six items: row 1 "exam: how it works" 44–263 and "what it measures" 276–474 at y 428,
row 2 "where it's used" 176–364 at y 464 (pill bottom ≈ 472 < 484); Part 2's one-line card is y 500–562 and nothing is
drawn on it; "→ Lab 26" end-anchored at (500, 322) on the OSPF item's line (≈ 387–500). CHECK at build that a tag pill's
`y` is its text baseline (so "→ Lab 26" sits on the item's baseline).

b0 SAY: "Here's the map. This chapter is two classes. Today is about where a router's routes come from: the ones you type, and the ones routers teach each other. Next class: how a router chooses when several routes match, translating addresses, routing several networks over one cable, and sharing a gateway."
- SHOW: «map→here» both cards + "You are here" on Part 1; «classes→mins» "about N min" on each card; «from→preview» Part
  1's six items fade in at 35%, 0.5 s apart; «teach→teach» Part 1's card glows once (brightenCues); «Next→peek2» Part 2's
  card rings (phone: it opens on top, the 1.4 swap); its items brighten on their words: «chooses→pk1» "Choosing a
  route", «translating→pk2» "NAT and PAT", «cable→pk3» "Router on a stick", «gateway→pk4» "Sharing the gateway (FHRP)"
  (item order = teaching order, v1.1).

b1 SAY: "Today has six stops. How to read a route. Static routes, including one that floats. How routers share routes. Then the three protocols the exam names: OSPF, EIGRP and BGP."
- SHOW: «six» (`peekEndCue` 'six1': Part 2's ring settles; phone: Part 1's card opens again) items to full on their words: «read→i1», «floats→i2», «share→i3»,
  «OSPF→i4», «EIGRP→i5», «BGP→i6».

b2 SAY: "This objective asks you to explain these, not configure them: how each one works, what it measures, and where it's used. OSPF you'll also build yourself, in the lab after this class."
- SHOW: «configure→aside» the tag "exam: how it works" types under Part 1's card (phone: inside it, under the items);
  «measures→measures2» "what it measures" beside it; «used→used2» "where it's used" (desktop beside that; phone on the
  second row); «build→build» Part 1's card glows (brightenCues); «lab→lab2» a "→ Lab 26" tag on the OSPF item's line
  (desktop end-anchored (456, 336); phone (500, 322)); «class→bye» the three exam tags leave.
- Motion: cards + "You are here", previews, the ring and four peeks, each item on its word, the tags. Longest quiet ≤ 9
  words.
- Phone: Part 1's card open, the three tags inside it under the six items (two rows); Part 2's card opens on "Next" (its
  four topics light) and folds back on "six".

### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l26', 'v2', 'p2', 'l27', 'l28', 'quiz']; previewRows: true; labDesc `LAB_DESC_2_1`; lineCues
{ l26: { desc: 'd26', opens: 'o26' } }; rowPulse { talk0: 'l26', opening1: 'l26', twentyfive1: 'l26', itself2: 'l27', gateway2: 'l28' }; rowGlyphs { l26:
[['fork', 'reroute1']] }.
Rows (from `classPlan()` with the 2.1 PATHS): "Class: video part 1" (today) · "Read pages 1–6" · Lab 26 · "Class: video
part 2" · "Read pages 7–11" · Lab 27 · Lab 28 · the chapter quiz (8 rows, the 1.8 layout; heights: Shared sections →
class-plan intro).

b0 SAY: "Here's how it works. This video is today's class. Your homework is pages one to six, and then Lab twenty-six, Let the Routers Talk."
- SHOW: «video→today» today's row highlighted; «six→p» the pages row "Read pages 1–6" lights; «twenty-six→l26» the Lab 26
  row lights ("Lab 26: Let the Routers Talk"); «Talk» the row pulses.

b1 SAY: "You'll turn on OSPF across the three clinics, and watch it reroute around a failed link, just like the opening. It opens the golden file you saved at the end of Lab twenty-five."
- SHOW: «OSPF→d26» the row's "~55 min · OSPF across the clinics" types; «reroute» a `fork` Glyph pops at the row's right
  end (rowGlyphs { l26: [['fork', 'reroute1']] }); «opening→opening1» the row pulses; «golden→o26» "opens
  brightwater-1-8-golden.pkt" types; «twenty-five→twentyfive1» the row pulses again.

b2 SAY: "Then part two of the video and its pages, with two more labs: Lab twenty-seven, a backup internet line that takes over by itself, and Lab twenty-eight, two routers sharing one gateway. Then the chapter quiz."
- SHOW: «two→v2» the "Class: video part 2" row lights; «pages→p2» "Read pages 7–11" lights; «twenty-seven→l27» the Lab 27
  row ("Backup line: floating + PAT"); «itself→itself2» it pulses; «twenty-eight→l28» the Lab 28 row ("Router on a stick +
  HSRP"); «gateway→gateway2» it pulses; «quiz→quiz» the quiz row lights.
- Motion: each row lights on its word; the class-plan's moving bar is not counted. Longest quiet ≤ 10 words.
- Phone: the eight rows at 35% from the first frame (`previewRows`) until they light; lab rows "~time · purpose" then
  "opens <file>" (Lab 26's types on its cues; Labs 27 and 28 show theirs when lit); heights per Shared sections.

### 5 · table — The routing table (`route-table-intro`, new; ClinicRouters `left`, RouteTable `line`, SortingOffice)
Set from frame 1 (carries nothing over): ClinicRouters `left` (desktop) / `top` (phone) at 100% with names and LAN chips
(North and South only on phones); the right column (desktop x 480–920; phone lower band y 400–640) empty. The
SortingOffice (b4–b6, scene-level in np-2-1a.js, built on np-1-4 `DoorBuilding` for the doors and their names, envelopes
= StoryGlyph `envelope`) is drawn over the whole frame once the map and table have faded **to 0** (v2: one rule for
both parts, a set-aside picture goes to 0 under a new full-frame drawing).

b0 SAY: "Domain one was about what networks are made of. Domain two is about building them, and it starts with a router's main job: deciding where each packet goes next."
- SHOW: «one» a chip "Domain 1 ✓" in the right column (desktop (500, 120) start-anchored; phone the lower band, y 430: v2,
  so the right column isn't empty for 10 s); «building» it swaps to "Domain 2: building networks"; «job» HQ glows;
  «packet» a Pkt arrives at HQ from HQ's LAN chip and stops on HQ; «next» a "?" pops over it.

b1 SAY: "To decide, every router keeps a routing table: a list of destination networks, each written as a prefix, and for each one, where to send the packet. Either the next router's address, called the next hop, or an exit interface, the router's own port to send it out of."
- SHOW: «table» the domain chip fades and a table card draws in the right column (desktop x 480–920, y 90–300; phone x
  24–516, y 404–600), title "HQ's routing table (simplified)", two column heads; «destination» the left head types
  "destination"; «prefix» row 1's left cell types "10.2.0.0/24"; «where» the right head types "send to"; «address» row
  1's right cell types "172.16.2.2"; «hop» "next hop" types before it and the HQ–South link's South end gets a ".2" tag;
  «interface» row 2 types "192.168.50.0/24" → "out G0/2" (phone: "→ out G0/2"); «port» HQ's G0/2 end gets a small "port"
  tag for 2 s.

b2 SAY: "When a packet arrives, the router reads its destination address, finds the best matching entry, and forwards it. Then the next router does the same, hop by hop, until a router that's directly connected to the destination's network delivers it."
- SHOW: «arrives» the Pkt on HQ gets its label "to 10.2.0.1"; «reads» the label glows; «best» row 1 glows (match ✓);
  «forwards» the Pkt runs HQ → South (0.8 s); «same» South glows; «hop» a "hop 1" tag on the HQ–South link; «connected» a
  small card "10.2.0.0/24 → connected" with a short leader up to South's chip (desktop the bottom lane, centred (245, 496),
  v2: clear of the HQ–South line and the table card; phone a chip in the lower band under the table, y 620);
  «delivers» the Pkt lands on South's LAN chip ✓.

b3 SAY: "Best matching means the most specific entry that contains the destination: the longest prefix. That rule gets its own scene next class, because it's the one people forget most."
- SHOW: «specific» "/24" in row 1 gets a ring, and b2's "connected" card / chip fades; «prefix» a top-lane chip "best
  match = longest prefix" types (phone: the top lane, 2.5 s, then it stays as a small line under the table at (270,
  620), where b2's chip was); «next» the chip gains "· next class"; «forget» the chip pulses.

b4 SAY: "Here's a picture to keep. A router is like a postal sorting office. The rule sheet on the wall is the routing table. Streets in our own town go straight to the local carrier: those are connected networks."
- SHOW: «picture» the map, the table and the chip fade **to 0** (the stage change) and the SortingOffice draws over the
  whole frame (desktop: an office outline x 60–900, y 90–440 with a wall sheet at the left (x 90–260, y 120–300), three
  doors numbered 1–3 on the right (np-1-4 DoorGlyph, **x 560 / 700 / 840** (v2: 140 apart so the names don't touch), y
  320) with their names under them at y 366, "local carrier" (≈ 491–629), "truck 7" (≈ 662–738), "national hub" (≈
  776–904); phone: the office y 90–470, sheet x 40–200, doors numbered 1–3 in a row x 300 / 380 / 460 at y 380, no
  names under them, the names on the lines below); «office» the outline glows; «sheet» the wall sheet's three ruled
  lines draw and a chip "= routing table" sits beside it (phone: under the sheet inside the office, y ≈ 320);
  «Streets» an envelope "Main St" slides from the sorting desk toward the doors (0.8 s); «carrier» it reaches door 1 and
  the door glows (phone: line 1 at y 520 types "1 local carrier"); «connected» a chip "= connected networks" (desktop
  row y 392, end-anchored at door 1's x + 60 with a thin leader up to the door; phone: line 1 continues "= connected
  networks", "1 local carrier = connected networks", 36 characters ≈ 378 units).

b5 SAY: "Ohio goes on truck seven: that's a route with a next hop. And anything with no specific rule goes to the national hub: that's the default route."
- SHOW: «Ohio» an envelope "Ohio" slides to door 2 ("truck 7"; phone: line 2 at y 556 types "2 truck 7"); «hop» a chip
  "= route with a next hop" (desktop row y 426, end-anchored at door 2's x + 60, leader up; phone line 2 continues, 33
  characters); «rule» an envelope "?" sits on the desk; «hub» it slides to door 3 ("national hub"; phone line 3 at y 592
  types "3 national hub"); «default» a chip "= default route" (desktop row y 460, end-anchored at door 3's x + 60, leader
  up; phone line 3 continues, 30 characters).

b6 SAY: "Where it breaks: a sorting office's rules are written by people, but most routers learn and update their rules by talking to other routers. And a router only ever chooses the next hop, never the whole path."
- SHOW: «breaks» an amber "≠" chip in the top lane and the three mapping chips fade (phone: the three lines), so the
  band under the office is free; «people» a Person (np-1-3)
  beside the sheet holding a pencil; «talking» the Person fades and two small routers beside the sheet trade a route
  chip (0.6 s); «hop» a small "next office" outline lights below the office (desktop centred (840, 488), in the free band
  y 450–516, with an arrow from door 3 down to it; phone: in y 520–600 where the lines were); «path» the rest of the
  route beyond it draws dashed with a "?" off the frame's right edge (the router never sees it).
- Motion: b0 the chip, HQ, the packet; b1 the table builds cell by cell; b2 the packet's trip; b3 the ring and chip; b4–b6
  the office, one envelope or chip per phrase. Longest quiet ≤ 11 words.
- Phone: `top` layout; the table in the lower band (two rows, mono 19: "10.2.0.0/24 → next hop 172.16.2.2" = 33
  characters ≈ 376 units); the office drawing is the full frame from b4, one line per door at y 520 / 556 / 592 (door name
  on its word, the "= …" part on its own word), "= routing table" inside the office under the sheet; the lower band
  holds the table plus at most one chip or line at a time.

### 6 · sources — Where routes come from (`route-sources`, new; RouteTable `cisco`, SourceIcons)
Set from frame 1: a terminal card (RouteTable `cisco`, desktop x 40–920, y 84–404, title "R1# show ip route" at (64,
110), eight empty row slots at a 32 pitch from y 168; phone RouteTable `line`, x 24–516, y 84–404, eight slots at a 34
pitch from y 158); a small R1 icon (Dev `router` s 0.5) beside the title (desktop (880, 104); phone (490, 100)); the
legend lane under it (desktop y 420–516; phone y 420–640) empty.

b0 SAY: "Every entry in the table has a source, and the router shows it with a code letter at the start of each line. This one is R1, in the clinic file you've built since your first labs: the single router that connects Brightwater to the internet. HQ, North and South are a practice model of three clinics, in a separate file. R1 isn't HQ: two files, two different routers. Let's read R1 line by line."
- SHOW: «source» the card's title types "R1# show ip route" with a small "(simplified)" after it (19 / 600, SME C5: real
  IOS also prints classful headings); «letter» the code column (the first two characters of every slot) outlines dashed
  and pulses; «R1» the R1 icon glows; «file» a tag "R1 · clinic file" types in the legend lane (desktop start-anchored
  (64, 466); phone (40, 456)); «labs» the R1 icon and the tag pulse together; «separate» an amber "≠" (desktop (300, 466); phone (40,
  490)) and a second tag "HQ · North · South · three-clinic file" (desktop start (330, 466) → ends ≈ 760; phone (40,
  524), ≈ 40–470); «different» the "≠" pulses; «line#2→line0» the first row slot outlines. The two file tags and the "≠"
  stay until b1's "up" (the brief's R1 vs HQ decision: said plainly, once, and shown).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «internet→internet0» «practice→practice0» «isnt→isnt0»; visual changes in l21/r1/visual-p1-*.md.

b1 SAY: "When an interface has an address and is up, the router adds two lines by itself. C is the connected network: the whole clinic LAN. L is local: R1's own address, as a single-address route, slash thirty-two."
- SHOW: «up» the file tags fade and a chip "G0/0 · up/up" appears beside the R1 icon (desktop end-anchored left of it at
  (860, 112); phone in the legend lane at (40, 456), where the file tags have just faded, out on b2's "main": on the
  title line it met "(simplified)"); «itself» a "by itself" tag at the code column; «C» row 1 types `C
  192.168.10.0/24 is directly connected, GigabitEthernet0/0` (phone `C 192.168.10.0/24 · G0/0`); «LAN» "/24" gets a ring;
  «L» row 2 types `L 192.168.10.1/32 is directly connected, GigabitEthernet0/0` (phone `L 192.168.10.1/32 · G0/0`);
  «thirty-two» "/32" gets a ring.

b2 SAY: "R1's other interfaces do the same. The main internet line and the backup line each add a C and an L, on documentation addresses standing in for public ones. The loopback from chapter one point four is a single address, so its network and its address are the same, and it gets just one line. You saw this exact table in Lab twenty."
- SHOW: «main» rows 3–4 type `C 203.0.113.0/30 … GigabitEthernet0/1` / `L 203.0.113.1/32 …` (phone `· G0/1`); «backup» rows
  5–6 `C 192.0.2.0/30 … GigabitEthernet0/2` / `L 192.0.2.2/32 …`; «addresses» the address fields of rows 3–6 glow;
  «documentation» a tag "203.0.113.x · 192.0.2.x:
  documentation ranges (1.7)" types in the legend lane (desktop (64, 456); phone two lines at (40, 456) / (40, 482):
  "203.0.113.x · 192.0.2.x" / "documentation ranges (1.7)"); «public» it gains a second line "stand-ins for public
  addresses" (desktop (64, 486); phone (40, 508)); «loopback» the tag fades and row 7 types `C 10.255.255.1/32 is
  directly connected, Loopback0` (phone `C 10.255.255.1/32 · Lo0`); «single» its "/32" gets a ring; «same#2→same2» a small "network
  = address" tag after the row (desktop at x ≈ 700; phone the legend lane (40, 456)); «line#3→oneline2» row 7 pulses with a
  small "1 line" tag; «exact» the whole card pulses once;
  «twenty» a bracket on the card's LEFT edge (x 50) over rows 1–7 and the tag "automatic · Lab 20" in the legend lane
  (desktop (64, 456); phone "auto · Lab 20" end-anchored (506, 270) beside a bracket at x 326: v2, the phone rows end at
  ≈ x 314).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); visual changes in l21/r1/visual-p1-*.md.

b3 SAY: "Then the routes someone types. S is static. S with a star is a static default route, the gateway of last resort. You typed this one in Lab five: everything else goes to the internet provider."
- SHOW: «types» a pencil glyph beside the code column; «S» row 8 types `S* 0.0.0.0/0 [1/0] via 203.0.113.2`; «star» the
  "*" gets a ring; «resort» the header line `Gateway of last resort is 203.0.113.2 to network 0.0.0.0` types above the
  rows (desktop y 140; phone the title line is replaced for 2.5 s by the short form `Gateway of last resort: 203.0.113.2`,
  35 characters ≈ 399 units, then the title returns); «five» a tag "Lab 5" at row 8's end; «provider» a cloud glyph (Dev
  `cloud` s 0.4) pops after the tag (phone: above the "Lab 5" tag at (470, 370), clear of row 7).

b4 SAY: "Then the learned routes. O comes from OSPF, D from EIGRP, and B from BGP. R1 runs none of them, so it has none of these lines. Careful with D: it doesn't stand for distance. D means EIGRP. A handy hook for it is EIGRP's algorithm, DUAL."
- SHOW: «learned» the "automatic" tag fades and the legend lane draws three empty code chips (desktop at x 120 / 300 /
  480, y 456; phone stacked at y 452 / 500 / 548, x 40); «O» chip 1 "O = OSPF"; «D» chip 2 "D = EIGRP"; «B» chip 3 "B =
  BGP"; «none» the three chips get a dashed outline and a tag "not on R1" (desktop (640, 456); phone end-anchored (506,
  500)); «Careful» chip 2 gets an amber outline; «distance» an amber chip "D ≠ distance" (desktop under chip 2 at (300,
  498); phone (170, 500) start-anchored, alone on its row now that "not on R1" ends at x 506); «DUAL» it rewrites "D =
  DUAL" (not amber).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); visual changes in l21/r1/visual-p1-*.md.

b5 SAY: "So every route comes from one of three places: a connected interface, an administrator typing it, or a routing protocol. Which brings us to reading one full line."
- SHOW: the legend's code chips fade; «connected» SourceIcons draw one by one in the legend lane: a plug "connected"
  (C, L); «typing» a keyboard "static" (S, S*); «protocol» two routers trading a chip "dynamic" (O, D, B); «line→fullline5»
  the table dims to 40% except row 8.
- Motion: one row per phrase; the file tags, the rings, the bracket, the legend chips, the icons. Longest quiet ≤ 11 words.
- Phone: the eight rows in `line` form (≤ 34 characters each ≈ 388 units); the legend stacked under the table (y
  440–640), at most two items at once (the file tags and the "≠" count as one group).

### 7 · route-line — Reading one line (`route-line`, new; RouteLine, ClinicRouters `mini`)
Set from frame 1: RouteLine (desktop: the chapter's line in mono 21 at **y 200**, x 60–892, fields un-boxed, labels
above and below it (RouteLine spec, v2); phone: the line on three mono-19 lines at y 96 / 122 / 148, the field rows
empty); ClinicRouters `mini` (desktop only, x 560–900, y 300–510: HQ, North, South, the three links, no LAN chips) at
100%. Fields (k: text → label / sub): `o`: "O" → "from OSPF" (desktop above, start-anchored at x 40); `dst`: "10.2.0.0/24"
→ "destination network" / "South's LAN" (below); `ad`: "110" → "administrative distance" / "trust in the source"
(above, centred 268); `met`: "2" → "metric" / "OSPF cost of this path" (below, centred 305); `via`: "via 172.16.2.2," →
"next hop" / "South's end of the link" (below, centred 431); `age`: "00:04:11," → "age" / "learned 4 min 11 s ago"
(below, centred 595); `if`: "GigabitEthernet0/1" → "exit interface" / "HQ's port to South" (above, centred 778). Subs
are transient: each shows only while its field is being read and fades when the next field's label arrives. The rules
card / sentence card slot (b4, b6) is desktop x 40–540, y 330–420 (opaque), left of the mini map.

b0 SAY: "Here's that kind of line from HQ's routing table, the full way the router prints it, for South's whole network as a slash twenty-four. In your lab, the same route shows slash thirty-two; I'll show you why when we add up cost. It looks dense, but it's really a sentence with six parts, and we'll read it from left to right."
- SHOW: «line» the line types in (1.0 s); «HQ's» HQ glows on the mini map (phone: a tag "HQ" in the top lane);
  «prints» the line pulses once; «network→net0» South glows on the mini map (phone: the top-lane tag reads "HQ → South's
  network"); «twenty-four» "/24" glows; «thirty-two→thirtytwo0» an amber chip "lab: 10.2.0.1/32 → cost scene" in the top lane for
  2.5 s (both layouts; on phones it REPLACES the "HQ → South's network" tag, which doesn't return; it returns with a ✓ in
  cost b7); «dense» the line's fields shimmer left to right (0.4 s); «six» six dashed boxes outline the
  fields (o, dst, the bracket, via, age, if) one after another, 0.15 s apart; «left» a cursor bar sweeps left → right
  under the line (1.2 s).

b1 SAY: "O: this route was learned from OSPF. Then the destination: ten dot two dot zero dot zero, slash twenty-four, the network for South's LAN. That's what this line is about."
- SHOW: «O» the `o` box fills and its label "from OSPF" types (phone: row 1); «destination» the `dst` box fills and
  "destination network" types (row 2); «twenty-four» "/24" gets a ring; «LAN» its sub "South's LAN" types and South glows
  on the mini map with a LAN chip "10.2.0.0/24" (scene-level, centred inside the mini triangle at (720, 432) with a short
  leader to South: beside South at (850, 414) it sat on the HQ–South line and under b5's ".2" tag); «about» the `dst` field pulses.

b2 SAY: "Now the two numbers in brackets, one hundred ten slash two. Here's my question for you. They measure two different things. What would you guess each one is?"
- SHOW: «brackets» the bracket field's box fills and "South's LAN" fades; «ten» "110" glows; «slash» "2" glows;
  «question» a "your turn" chip in the top lane; «things» a "?" appears in 110's label place (above) and another in 2's
  (below) (phone rows 3 and 4 show "?"); «guess» both "?" pulse. predict G1: `{ id: 'g1-brackets', q: 'In [110/2], what
  are 110 and 2?', options: ['110 = how much the router trusts OSPF; 2 = the cost of this path', '110 = the cost of this
  path; 2 = the number of hops', '110 = the OSPF port number; 2 = the area'], answer: 0, reveal: 'The first is the
  administrative distance, the second is the metric.' }`.

b3 SAY: "The first, one hundred ten, is the administrative distance: how much the router trusts OSPF as a source of routes. The second, two, is the metric: OSPF's cost for this path. If you reasoned that two different numbers must measure two different things, one about the source and one about the path, that's exactly how to read brackets."
- SHOW: «administrative» the "?" for 110 becomes the label "administrative distance"; «trusts» its sub "trust in the
  source" types (above-row sub, y 134) with a small `shield` glyph; «metric» the "?" for 2 becomes "metric" and 110's sub
  fades; «cost» its sub "OSPF cost of this path" types (below-row sub, y 270); «source#2→source3» 110's label glows;
  «path#2→path3» 2's label glows; «brackets→split3» a thin divider drops between 110 and 2 inside the brackets ✓ (pop).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); cue words moved: split3: «split» → «brackets»; new cues: «reasoned→reasoned3»; visual changes in l21/r1/visual-p1-*.md.

b4 SAY: "Administrative distance ranks route sources offering the same prefix. The metric ranks paths within one protocol. A lower number wins in both. And next class puts them in order, with the most specific prefix checked first."
- SHOW: «ranks» 110's label pulses and 2's sub fades; «prefix» the rules card (desktop x 40–540, y 330–420, opaque) draws
  and line 1 types "AD: ranks sources · same prefix" (phone: row 3's sub retypes "ranks route sources" and a qualifier
  "same prefix" types under "110" in the left column, x 40, +26); «metric» 2's label pulses; «protocol» line 2 "metric:
  ranks paths · one protocol" (phone: row 4's sub retypes "ranks paths in OSPF" and "one protocol" types under "2");
  «lower» line 3 "lower wins in both" (phone: a top-lane chip "lower wins · both", replacing "your turn"); «order» a
  top-lane chip "1 prefix → 2 AD → 3 metric" types, replacing "your turn" (desktop) / "lower wins · both" (phone);
  «specific» its "1 prefix" pulses; «first» "· next class" appends.

b5 SAY: "Next comes via, one seventy-two dot sixteen dot two dot two. That's the next hop: the router to hand the packet to, here South's end of the direct link."
- SHOW: «via» the `via` box fills and "next hop" types (row 5); «hop» on the mini map a ".2" tag at South's end of
  HQ–South glows; «packet» a Pkt hops HQ → South (0.8 s); «link» its sub "South's end of the link" types.

b6 SAY: "Then four minutes and eleven seconds: how long ago the route was learned. And GigabitEthernet zero slash one: the exit interface, HQ's port toward South. Six parts, one sentence. Reading it is the first thing you'll do on any routing ticket."
- SHOW: «minutes» the `age` box fills and "age" types and the via sub fades; «learned» its sub "learned 4 min 11 s ago";
  «GigabitEthernet» the `if` box fills, "exit interface" types and the age sub fades; «toward» a "G0/1" tag at HQ's end of
  HQ–South on the mini map; «Six» all seven labels glow left → right (0.15 s apart; the subs have gone); «sentence»
  desktop: the rules card is replaced by the sentence card in the same slot (x 40–540, y 330–420, opaque), typing "OSPF
  says: for South's LAN, hand packets to 172.16.2.2, out G0/1. Trust 110, cost 2." (two lines ≤ 46 characters); phone:
  the same sentence replaces the field rows for the rest of the beat (y 220–320, three lines); «ticket» a top-lane chip
  "first step on any routing ticket" replaces the order chip (both layouts).

b7 PIN exam SAY: "On the exam: in brackets like one hundred ten slash two, the first number is the administrative distance and the second is the metric. C and L routes appear by themselves; S with a star is a static default route."
- SHOW: the exam card (pin `at: 'bottom'`); the line stays visible above the scrim.
- Motion: one field per phrase, its label on the field's word; b2–b3 the predict; b4 the rules card. Longest quiet ≤ 11
  words.
- Phone: the line on three lines at the top, then seven field rows (RouteLine phone spec, v2: field text mono 19 at x
  40, its label 19 / 800 at x 260, its sub at x 260 + 26; no second sub line anywhere); the sentence in b6 replaces the
  rows; no mini map (the "via" and "G0/1" tags show inside the rows' subs).

### 8 · static — Static and default routes (`static-routes`, new; ClinicRouters `left`, CmdCard, R1Edge, StepList)
Set from frame 1: ClinicRouters `left` / `top` with names and LAN chips, all links up. **Desktop (v2, motion M7):** the
command card (CmdCard = np-1-4 LogLines, scene-level in np-2-1a.js) in the **right column** x 480–920, y 90–250, two
mono-19 lines like the phone (`ip route 10.2.0.0` at y 124 / `255.255.255.0 172.16.2.2` at y 200), its part brackets
UNDER each part (y 134 and y 210) with their labels directly under them (y 156 and y 232); the RouteTable (`line`,
title "HQ's table") row at y 310 in the right column with its tags at y 340 / 370. **Phone (v2, phone M10):** the
command card at y 400–460 (the same two lines); the parts as three labelled rows under it (y 490 / 526 / 562), not
brackets; the RouteTable row at y 500 once the part rows have faded. **R1Edge** (scene-level in np-2-1a.js, exported to
np-2-1b.js; its own geometry, not np-1-6 BrightMap's, because BrightMap has no backup-provider → internet link and
spreads the edge across the whole clinic map: motion C3 checked; it uses BrightMap's names "cable modem" / phone
"modem", Dev `router` for R1, the ISP and BackupISP, Dev `modem`, Dev `cloud`; desktop R1 (300, 180), ISP (600, 110),
modem (520, 240), BackupISP (700, 240), cloud (850, 175), all inside y 84–266; phone R1 (100, 230), ISP (300, 130), modem
(240, 330), BackupISP (400, 330), cloud (450, 160)); R1's name carries a file tag "R1 · clinic file" (19 / 700 under the
name). It appears in b3 and carries into floating (match cut). In b3–b6 only R1, the ISP and the cloud are drawn (the
backup line arrives in floating b0).

b0 SAY: "Now the routes you type. A static route is a route an administrator writes by hand. You've typed plenty of them. Here's HQ's route to South, from Lab eighteen."
- SHOW: «type» a chip "S = static" in the top lane; «hand» a pencil glyph beside it; «plenty» three faint command lines
  stack in the command slot and fade (a pile, 0.6 s); «South» the command card types `ip route 10.2.0.0` /
  `255.255.255.0 172.16.2.2` (both layouts, two lines); «eighteen» a "Lab 18" tag at the card's top-right.

b1 SAY: "It has three parts. First, the destination network, ten dot two dot zero dot zero. Then its mask, two fifty-five dot two fifty-five dot two fifty-five dot zero. And then where to send packets: a next-hop address, here South's end of the link, or an exit interface instead."
- SHOW: «three» desktop: three brackets draw under the command's parts (phone: three empty row slots under the card);
  «destination» part 1's label "destination" (desktop under `10.2.0.0` at y 156; phone row 1 "10.2.0.0 → destination",
  y 490) and South's LAN chip glows; «mask» part 2's label "mask" (desktop y 232; phone row 2 "255.255.255.0 → mask");
  «zero#3→zero1» it gains "= /24"; «where» part 3's label "next hop" (desktop y 232 beside "mask", under `172.16.2.2`;
  phone row 3 "172.16.2.2 → next hop", y 562); «link» a ".2" tag at South's end of HQ–South glows; «interface» a dashed
  alternative "or an exit interface: GigabitEthernet0/1" types (desktop y 262, ≈ 400 units; phone "or: exit interface
  G0/1" at y 598).

b2 SAY: "In the routing table, it becomes S, ten dot two dot zero dot zero, slash twenty-four, one slash zero. A static route has administrative distance one, so for the same prefix, the router trusts it over any routing protocol. Its metric is zero."
- SHOW: «table» the part labels fade (phone: the part rows) and a RouteTable (`line`, title "HQ's table") row types `S
  10.2.0.0/24 [1/0] via 172.16.2.2` (desktop right column y 310; phone y 500); «twenty-four» its "/24" glows;
  «one#2→one2» "1" gets a ring with a tag "AD 1" (desktop y 340; phone one line under the row at y 532, start x 200);
  «prefix→prefix2» a chip "same prefix →" types (desktop y 370; phone the top lane, replacing "S = static"); «trusts» it
  finishes "same prefix → trusted over any protocol" (38 characters ≈ 400 units); «zero#4→zero2» "0" gets a ring with a
  tag "no metric → 0" (desktop y 340 beside "AD 1"; phone y 532, start x 300).

b3 SAY: "The most useful static route of all is the default route: zero dot zero dot zero dot zero, slash zero. A prefix of zero matches every destination, so it's the least specific route there is. The router uses it only when nothing more specific matches."
- SHOW: «default» the clinics map fades to 0 and R1Edge draws (R1 with its "R1 · clinic file" tag, the ISP, the cloud;
  desktop y 84–266) while the command card and the row glide down (desktop: card y 290–360, row y 390, its title
  retyping "R1's table"; phone: they stay at y 400–460 / 500) and b2's tags fade; the command card retypes `ip route
  0.0.0.0 0.0.0.0` / `203.0.113.2`; «slash» the RouteTable row rewrites `S* 0.0.0.0/0 [1/0] via 203.0.113.2`; «every» five
  small address chips ("198.51.100.10", "198.51.100.25", "198.51.100.40", "?", "?": destinations are addresses, never
  names, SME SHOULD 4) drift toward the cloud along R1's line; «least» a chip "/0 = least specific" (amber outline: the
  look-alike of a specific route; desktop the left half's lower band y 440–500; phone the top lane); «nothing» a
  decision chip types "more specific match? → no → default" (desktop under it; phone it replaces "/0 = least specific"
  in the top lane).

b4 SAY: "That's how R1, the main clinic's router, reaches the whole internet with one line. And over in the three-clinic file, it's what North and South used in Lab eighteen, sending everything they didn't know to HQ."
- SHOW: «R1→r1b4» R1's "R1 · clinic file" tag pulses; «internet» a Pkt runs R1 → ISP → cloud (1.2 s) ✓; «line» the S*
  row glows; «three-clinic» R1Edge and b3's chips
  fade and the clinics map returns at 100% (the stage change, on the word that names the other file) with a small tag
  "three-clinic file" under the map's title area (desktop (240, 470) in the bottom lane; phone the top lane); «North»
  North and South glow; «eighteen» North and South each get a small "S* → HQ" tag on their links to HQ; «HQ» two arrows
  (neutral) from North and South to HQ pulse.

b5 SAY: "Why type routes at all? Static routes have three strengths. They're predictable: traffic goes exactly where you said, every time. And they're light: no routing messages on the links, and no processor time spent working out paths."
- SHOW: «strengths» the command card and the S* row fade to 0 (v2: they never left before) and a StepList card
  "Strengths" (np-1-7, box, numStyle 'dot'; desktop right column y 110–300; phone y 400–600) draws with three empty
  slots; «predictable» slot 1 "predictable"; «exactly» a Pkt runs HQ → South on the same path twice; «light» slot 2
  "light"; «messages» a hello dot on HQ–North gets a neutral ✕; «processor» a `gear` StoryGlyph beside HQ stays still
  with "idle".

b6 SAY: "And they're safe at the edge. A router that isn't listening to a routing protocol can't be fed false routes. That's why the router facing the internet often has nothing but a default route."
- SHOW: «safe» slot 3 "safe at the edge"; «listening» HQ gets a tag "no routing protocol"; «false» a chip "fake route"
  flies at HQ and bounces off (neutral ✕: refused by design); «internet» a small R1 + cloud inset (an opaque card,
  desktop right column y 330–420; phone y 610–640 one line "R1: S* only") pops; «default» its "S* 0.0.0.0/0" text glows.

b7 SAY: "Now the weaknesses, and they're big. A static route never adapts: it can vanish when its own link goes down, but it never finds a new path. Every new network means a visit to each router that needs it. And one typo can send traffic in a loop, or into a black hole."
- SHOW: «weaknesses» the strengths card and the inset fade and a second StepList card "Weaknesses" (amber outline) draws
  in the same slot; «adapts» slot 1 types "never adapts"; «vanish» a small tag "it can vanish" types under slot 1;
  «down» the HQ–South link flashes the open's red ✕ once (a callback: the fault shown in the open, where the route
  vanished); «path» slot 1 finishes "never adapts: no new path";
  «network» slot 2 "every new network, every router"; «router» the three routers each get a pencil, one after another
  (0.2 s apart); «typo» slot 3 "a typo: a loop or a black hole"; «loop» an amber loop arrow circles between North and
  South; «hole» a small dark circle swallows a Pkt beside South (amber: a what-if).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); visual changes in l21/r1/visual-p1-*.md.

b8 SAY: "With three routers, that's manageable. With fifty, it isn't. So static routes fit simple places: a small office with one internet link, a branch with only one way out, called a stub network, a backup path, or an edge facing an untrusted network."
- SHOW: «manageable» the three routers glow ✓; «fifty» a grid of 50 small router dots flashes across the map area for
  1.2 s (amber) and fades; «office» the weaknesses card is replaced by a "Static fits" card: row 1 "small office, one
  link"; «branch» row 2 "a branch with one way out" and a small generic "branch" router draws beside the map with ONE
  solid link to HQ, named "branch" (no tag: row 2 already says "one way out"; desktop the router at (70, 230), its name
  start-anchored at (40, 266); phone the router at (60, 160), its name at (24, 198), and HQ's LAN chip fades so the link
  doesn't cross it; SME SHOULD 5: South has two links, so it isn't the stub);
  «stub» row 2 gains "= stub network" and the branch router glows; «backup» row 3 "a backup path" (→ the next scene);
  «untrusted» row 4 "an edge facing an untrusted network".
- Motion: one part per phrase on the command card; the list cards type slot by slot; b3 and b4 are the two stage
  changes (to R1Edge and back). Longest quiet ≤ 11 words.
- Phone: `top` layout, the command card y 400–460, then ONE more thing at a time under it (the part rows y 490–598, or
  the RouteTable row y 500 with its tags at y 532); single chips go in the top lane; from b5 the list cards take y
  400–640 alone (four list rows at a 40 pitch from y 490: 490–610); R1Edge's phone geometry in b3–b4.

### 9 · floating — A backup that floats (`floating-static`, new; R1Edge, RouteTable `line`, AdLadder, LabStrip)
Set (match cut from static b3–b4's R1Edge): R1 (with its "R1 · clinic file" tag), the ISP and the cloud carry over with
the main line R1 → ISP → cloud up; the backup line (R1 → modem → BackupISP → cloud) draws on b0 «backup». R1Edge's
default geometry keeps it in desktop y 90–266 (R1 (300, 180), ISP (600, 110), modem (520, 240), BackupISP (700, 240),
cloud (850, 175)); phone y 90–360. **Desktop slots (v2, motion M6):** the command card x 460–920, y 400–490 (two mono-19
lines; line 2, 38 characters ≈ 433 units, fits with 13 units each side); the RouteTable (`line`, title "R1's routing table") x 40–450, y
400–500 (`S* 0.0.0.0/0 [250/0] via 192.0.2.1` = 34 characters ≈ 388); the AdLadder axis at y 320, x 80–880 (chips in
lane 0 at y 286, under R1Edge). From b5 «twenty-seven» both cards rise to y 330–420 and the LabStrip takes y 452–516.
**Phone slots (v2, phone M4; at most two things in the lower band):** R1Edge y 90–360; the command card y 372–432 (lines
392 / 420) until b3 «main»; the RouteTable WITHOUT its title on phones, rows y 462 / 496; the AdLadder short `h` axis x
50–490 at y 610, lane-0 chips at y 576, the arrow "← lower = more trusted" at (50, 636); single chips go in the top lane;
the LabStrip y 576 (b5, after the ladder fades).

b0 SAY: "Remember the backhoe from chapter one point five? It cut the clinic's main line, and the booking system was offline for a whole day. So Dana added a backup line, through a cable modem to a second provider."
- SHOW: «backhoe» a chip "1.5 · the backhoe" in the top lane; «main» the R1 → ISP line flashes red ✕ (the past fault
  named) for 1.2 s, then returns to up; «day» a chip "offline: 1 day" beside the ISP; «backup» the backup line draws R1 →
  modem (Dev `modem`); «provider» → BackupISP → cloud, BackupISP's name types under it ("BackupISP").

b1 SAY: "But in Lab fifteen, the backup line did nothing, because no route pointed at it. Today's fix is a second default route through the backup provider, with one extra number on the end: two fifty."
- SHOW: «fifteen» the top-lane chip gains " · Lab 15" (the lab that cabled the backup line); «nothing» a Pkt at R1 aimed
  down the backup line stops with a neutral tag "no route"; «second» the command card types line 1 `ip route 0.0.0.0
  0.0.0.0 203.0.113.2` (the main, already there: shown whole) and line 2 `ip route 0.0.0.0 0.0.0.0 192.0.2.1 250`;
  «provider» "192.0.2.1" glows and so does BackupISP; «number» the "250" gets an amber ring; «fifty» it pops.

b2 SAY: "That number is the route's administrative distance. Normally, a static route gets one. Remember, distance is the router's trust ranking of sources, and a lower number wins."
- SHOW: «distance» the AdLadder axis draws (desktop x 80–880 at y 320, ticks 0 … 255; phone x 50–490 at y 610, ticks [0,
  255]); «one» a chip "main · 1" at 1 (lane 0); «ranking» the arrow "← lower = more trusted" types under the axis's left
  end (phone at (50, 636)); «wins» the "main · 1" chip glows.

b3 SAY: "Both routes are for exactly the same prefix, zero dot zero dot zero dot zero, slash zero, so the distance decides. One beats two fifty, so only the main route goes in the routing table. The backup waits, just out of sight."
- SHOW: «same» both command lines' `0.0.0.0 0.0.0.0` glow together; «slash» a chip "same prefix: 0.0.0.0/0" types
  (desktop the top lane's left half, replacing the backhoe chip; phone the top lane); «decides» the chip gains "→ AD
  decides" (phone: it retypes "same prefix → AD decides", 24 characters); «beats» a chip "backup · 250" lands at 250 on
  the ladder (lane 0), and "1 < 250" types between them; «main» the RouteTable row 1 types `S* 0.0.0.0/0 [1/0] via
  203.0.113.2` ✓ (phone: the command card fades first, v2); «waits» a ghost row 2 (dashed, 35%) `S* 0.0.0.0/0 [250/0]
  via 192.0.2.1` with the tag "backup: waiting · not in the table" (desktop the top lane's left half, replacing the
  "same prefix" chip: the table card has no room beside a 34-character row; phone the short tag "waiting" end-anchored
  at x 506 on row 2's line); «sight» the ghost row pulses.

b4 SAY: "Then the main line goes down. R1 can tell, because its exit interface went down, so it removes the main route. Now the backup is the best route left, and it floats up into the table. That's a floating static route."
- SHOW: «down» the R1 → ISP line goes red ✕ (sfx buzz on `down4`); «exit» R1's G0/1 port tag "G0/1 down" (red); «removes»
  row 1 strikes (amber) and fades out; «left» the ghost row solidifies (100%, solid outline); «floats» it glides up into
  row 1's place (`at` 1 → 0, 0.8 s); «floating» a chip "floating static route" pops ✓ in the top lane (desktop the left half,
  replacing "backup: waiting"; above the table it sat on the ladder's arrow at y 380; phone the top lane).

b5 SAY: "Routing now sends traffic out the backup line, with nobody typing anything. When the main line comes back, its route returns, one beats two fifty again, and the backup sinks out of view. You'll build this in Lab twenty-seven, after next class, with the address translation the backup line also needs."
- SHOW: «Traffic» a Pkt runs R1 → modem → BackupISP → cloud (1.4 s) ✓; «typing» a keyboard glyph beside R1 gets a neutral
  ✕ ("no one typed"); «back» the main line's ✕ clears, the line green; «returns» row `[1/0]` types back into row 1;
  «beats» "1 < 250" glows; «sinks» the `[250/0]` row glides down to row 2 and goes ghost (35%); «twenty-seven» the
  AdLadder fades and both cards rise to y 330–420 (desktop; phone the ladder fades and the table stays), then the
  LabStrip "Lab 27 · a backup line that takes over by itself" with the sub "after next class · opens
  brightwater-1-8-dualstack.pkt" draws (desktop y 452; phone y 576, text `{ d, p: 'Lab 27 · backup line, by itself' }`,
  sub "after next class · opens …1-8-dualstack.pkt").
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «translation→translation5»; visual changes in l21/r1/visual-p1-*.md.

b6 SAY: "Now the twist, because the exam likes it. A static route is removed only when the router can tell its path is gone, usually because the exit interface went down."
- SHOW: «twist» the LabStrip fades and an amber chip "twist" pops in the top lane; «removed» the command card and the
  RouteTable fade to 0 (v2: the rule card used to land on them) and a rule card (opaque, desktop x 120–840, y 330–420;
  phone y 450–560) types "A static route is removed only when the router can tell its path is gone."; «usually» line 2
  "usually: its exit interface went down" types; «down» the "exit interface" words glow.

b7 SAY: "Picture a different office, whose main line runs through a cable modem, and the provider's router behind the modem fails. The cable to the modem stays up, so the main route stays, the backup never floats in, and traffic disappears into a dead end."
- SHOW: «Picture» R1Edge dims to 15% and an inset (opaque card, desktop x 120–840, y 90–300; phone x 24–516, y 90–360)
  draws with the caption "another office: main line via a cable modem" (teacher S2: not Brightwater, whose cable modem is
  the BACKUP line) and its router at its left; «modem» the modem, the provider router and the cloud draw after it;
  «fails» the provider router turns red with a ✕ (the fault); «stays» the router's cable to the modem keeps a green "up"
  tag; «route» the rule card is replaced by the RouteTable (titled "its routing table"; desktop x 40–450, y 330–420;
  phone rows y 462 / 496): row 1 `S* 0.0.0.0/0 [1/0]` gets a ring; «backup» the ghost row 2 stays dashed, and one
  combined line types under the rows "main: still here · backup: still waiting" (desktop in the card's foot; phone y
  530, 40 characters ≈ 420 units); «end» a Pkt runs from the router to the modem to the provider router and stops there
  with a red ✕ (traffic lost).

b8 SAY: "Real networks fix this with tracking, such as Cisco's IP SLA, which keeps testing the path, and removes the route when the test fails."
- SHOW: «tracking» probe dots run along the inset's path every 0.8 s; «SLA» a chip "IP SLA" pops beside the inset's
  router; «testing» the probes stop at the dead router (red ✕ on each); «removes» row 1 strikes (amber) and fades; «fails»
  the ghost row floats up ✓ (as in b4).

b9 PIN exam SAY: "On the exam: a floating static route is a backup static route with a higher administrative distance. It stays out of the routing table until the main route disappears."
- SHOW: the exam card (pin `at: 'bottom'`); the inset stays visible above it.
- Motion: one change per phrase on R1Edge, the command card, the ladder, the table; b4 and b8 the two "float" moves.
  Longest quiet ≤ 11 words.
- Phone: R1Edge phone geometry in y 90–360 (R1 (100, 230), ISP (300, 130), modem (240, 330), BackupISP (400, 330),
  cloud (450, 160)); under it at most two things: the command card (b1–b3) + the ladder (b2–b3), then the table + the
  ladder (b3–b4), the table + the LabStrip (b5), the rule card alone (b6), the table + its one-line tag (b7–b8); single
  chips in the top lane.

### 10 · dynamic — How routers share routes (`dyn-steps`, new; ClinicRouters `left`, StepList)
Set from frame 1: ClinicRouters `left` / `top` at 100% with names and LAN chips, all links up, no hellos; the right
column (desktop x 480–920) holds an empty StepList card "How routing protocols work" (box, numStyle 'badge', four slots
at a 58 pitch from y 150; desktop text ≤ 30 characters); HQ's mini table is a card in the bottom lane (desktop x 40–450,
y 466–516) holding **one row at a time** (v2, motion M19); **phone** `top` + the StepList in y 400–640 (four slots at a
56 pitch from y 430) and HQ's mini table in the top lane slot only when named (2.5 s).

b0 SAY: "So instead of typing every route, let the routers do it. A dynamic routing protocol lets routers tell each other which networks they can reach. Each router builds its table from what it learns, and updates it when something changes."
- SHOW: «instead» a top-lane chip "typed by hand" with a pencil appears and gets a neutral ✕; «dynamic» it swaps to
  "dynamic routing protocol"; «tell» route chips "10.2.0.1/32" (what the lab advertises: SME SHOULD 10) slide from South
  to HQ and North (0.8 s); «reach» each router's LAN chip pulses; «builds» HQ's mini table row types `O 10.2.0.1/32 via
  172.16.2.2` (desktop bottom lane; phone the top lane for 2.5 s); «updates» the HQ–South link flickers amber (a what-if)
  and the row's "via" rewrites to "172.16.1.2" (amber), then both settle.

b1 SAY: "Most routing protocols follow the same four steps. One: find neighbors. OSPF and EIGRP routers send small hello messages on their interfaces. Routers that hear each other, and agree on some settings, become neighbors."
- SHOW: «four» the StepList's four numbered slots draw; «One» slot 1 types "Find neighbors"; «hello» hello dots pulse both
  ways on every link (`hellos`) and a small tag "OSPF, EIGRP: hellos" types under slot 1 (SME MUST 3: BGP's neighbors are
  configured, bgp b2); «hear» each link's two ends glow; «settings» a small chip "settings match ✓" in the top lane (desktop the left half, replacing "dynamic
  routing protocol"; at the `left` anchor it crossed the HQ–North line); «neighbors#2→nb1» each link gets a small handshake ✓ at its midpoint.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); visual changes in l21/r1/visual-p1-*.md.

b2 SAY: "Two: exchange routing information. Neighbors share what they know: their networks, their links, or their best routes, depending on the protocol."
- SHOW: «Two» slot 2 types "Exchange routing information"; «networks» LAN-prefix chips travel along the links; «links»
  link chips ("HQ–North") follow; «routes» route chips ("South LAN · 2 away") follow; «protocol» a tag "depends on the
  protocol" under slot 2.

b3 SAY: "Three: calculate the best paths. Each router works out the best path to every network, and puts it in its routing table."
- SHOW: «Three» slot 3 types "Calculate the best paths"; «works» the three routers' gears spin once; «network» HQ's paths
  to North's and South's LAN chips draw as thin ok traces; «table» HQ's mini table row retypes (0.3 s) `O 10.1.0.1/32 via
  172.16.1.2` (desktop: the bottom lane holds one row; phone the top lane briefly).

b4 SAY: "Four: keep checking. The hellos keep going. If a neighbor goes silent, or a link changes, the routers share the news and recalculate."
- SHOW: «Four» slot 4 types "Keep checking"; «keep» a curved return arrow draws along the list's right edge from slot 4
  back up to slot 1, "↺" (the four steps are a loop; motion S8's idea, on the existing StepList); «hellos» the hello dots
  resume their pulse; «silent» HQ–South's hello dots stop (amber, a what-if); «changes» the link goes `whatif`; «news» an
  update chip runs HQ → North (0.6 s); «recalculate» the gears spin; then the link returns to up.

b5 SAY: "The moment every router has the same, correct picture again is called convergence. Until then, some packets can be dropped or sent the wrong way, so how fast a protocol converges is one of the main things that sets protocols apart."
- SHOW: «correct» the three routers each get a ✓, one after another (the same picture everywhere); «convergence» a
  convergence bar draws under the StepList (desktop x 480–920, y 400–440; phone: the StepList fades **to 0**, a one-line
  recap "find · exchange · calculate · check" (36 characters ≈ 378) sits at y 430 and the bar draws at y 470–500):
  "change → … → converged ✓"; «dropped» a Pkt in the bar's gap drops (red ✕: lost traffic, a fault); «wrong» a second Pkt
  veers off (amber); «fast» the bar's gap shrinks from wide to narrow (1.0 s); «converges» the bar's "converged ✓" end
  pulses; «apart» a label "convergence speed" at the bar's end (part of the bar; phone under it at y 530).

b6 SAY: "And here's the trade-off people forget. Those hellos and updates are extra traffic on every link, and static routes send none. Routing protocols win on adapting, on learning new networks, and on scaling, but not on silence."
- SHOW: «trade-off» an amber chip "trade-off" (top lane); «traffic» each link gains a "+ messages" tag as the hello dots
  pulse; «none» a small strip "static: 0 messages" ✓ (desktop the right column under the convergence bar, y 460–500,
  v2: the bottom lane holds HQ's row; phone the bar and the recap fade and the strip takes y 430); «adapting» three ✓
  chips type in the StepList's place (phone y 480 / 520 / 560): "adapts"; «learning» "learns new networks"; «scaling»
  "scales"; «silence» a fourth chip "less traffic?" with an amber ✕ (phone y 600).
- Motion: one step per sentence, each with its own move on the map; the loop arrow; the bar; the trade-off. Longest
  quiet ≤ 11 words.
- Phone: `top` map (y 70–350), StepList y 400–640 (four rows at a 56 pitch from y 430, ≤ 30 characters each ≈ 320
  units); in b5 the list fades to 0 and the recap line + the bar take its place (two things); the trade-off strip and
  chips replace them in b6.

### 11 · families — Three ways to sort them (`proto-families`, new; OrgHulls, DirectionsMap)
Set from frame 1: a header strip of three tabs (desktop at y 92: "where it works" x 200, "how it shares" x 480, "what
it measures" x 760; phone at y 86, 19 / 800, x 100 / 270 / 440 with the short labels "where" / "how" / "measures")
at 35%; the content area below (desktop y 120–516; phone y 120–640) empty.

b0 SAY: "The exam sorts routing protocols three ways. First, where they work. An interior gateway protocol, an IGP, routes inside one organization: OSPF and EIGRP. Brightwater's three clinics are an IGP's job. An exterior gateway protocol, an EGP, routes between organizations. That's BGP."
- SHOW: «three» the three tabs pulse in turn; «where» tab 1 to full; «interior» an organization hull (OrgHulls,
  scene-level: a rounded Hull, desktop x 80–420, y 150–420, label "one organization") with three router dots inside;
  «IGP» a chip "IGP" in it, with a small sub "interior (the acronym list says internal) gateway protocol" (on screen only,
  teacher NICE: CompTIA's list expands IGP as "Internal"; desktop under the hull's label, phone omitted); «OSPF» chip
  "OSPF"; «EIGRP» chip "EIGRP"; «Brightwater's» the hull's label retypes "Brightwater · one organization" and its three
  dots glow (the clinics); «exterior» two more hulls (desktop x 520–900, y 150–270 and y 300–420; phone the three hulls
  stacked y 130–260 / 280–400 / 420–540 with the chips beside); «EGP» the links between the hulls draw with a chip "EGP";
  «BGP» chip "BGP" on those links.

b1 SAY: "Second, how they share. Distance vector routers tell their neighbors: here are the networks I can reach, and how far away they are. Each router trusts its neighbors' summaries, without ever seeing the whole map."
- SHOW: «how» tab 2 to full and the hulls fade to 0; «Distance» row 1 of a three-row panel (desktop y 140–240) draws
  three routers in a line, labelled "distance vector"; «reach» a speech bubble from the right router to the middle one
  types "South LAN · 1 away"; «far» the middle router passes "South LAN · 2 away" to the left one; «summaries» the left
  router's bubble pulses; «map» a small map glyph over it gets a neutral ✕ ("never sees the whole map").

b2 SAY: "RIP, the Routing Information Protocol, is the classic example; your objective doesn't name it, so its details can wait. Its metric is hop count: how many routers a packet passes through. Fifteen hops is the most it allows, and sixteen means unreachable, so old news about a lost network can't keep bouncing between routers forever. EIGRP is an advanced version of distance vector."
- SHOW: «RIP» a chip "RIP · Routing Information Protocol" at row 1's right (phone: the top lane, then "RIP" alone);
  «hop» it gains "· hop count"; «passes» a Pkt crosses row 1's three routers with a counter "1, 2, 3 hops"; «Fifteen» a
  counter "15 max" types; «sixteen» it ticks to "16 = unreachable" (amber); «bouncing» a looping arrow on row 1 starts
  counting 14, 15 …; «forever» it reaches 16 and stops ✓ (0.9 s); «EIGRP» a chip "EIGRP = advanced distance vector".
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «objective→objective2» «wait→wait2»; visual changes in l21/r1/visual-p1-*.md.

b3 SAY: "Link state routers share the details of their own links with every other router in their area, so each one builds a complete map and calculates its own paths. OSPF is the exam's example."
- SHOW: «Link» row 2 (desktop y 260–360) draws three routers, labelled "link state"; «details» each sends a small link
  card to the other two (0.8 s); «every» the cards reach every router; «complete» each router gets the same small map
  card (three copies of one small icon, no text); «calculates» their gears spin; «OSPF» a chip "OSPF = link state".
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); visual changes in l21/r1/visual-p1-*.md.

b4 SAY: "And path vector routers share routes along with the list of autonomous systems, independent networks, each route has passed through: the AS path. That's BGP, and it gets its own scene."
- SHOW: «path» row 3 (desktop y 380–480) draws three small hulls in a line, labelled "path vector"; «autonomous» the hulls
  ring; «networks» each hull gets a tiny "AS" tag; «passed» a route chip travels hull → hull gaining a path tag; «AS» the
  tag types "AS path"; «BGP» a chip "BGP = path vector"; «scene» the chip pulses.

b5 SAY: "Here's a picture for the first two. Distance vector is like asking for directions in a town where nobody has a map. Each person points you to a neighbor and says roughly how far it is. Link state gives every driver the same full road map, and each one plans their own route."
- SHOW: «picture» the three rows fade **to 0** (v2) and DirectionsMap draws (scene-level: desktop two panels x 60–450 /
  510–900, y 120–440; phone stacked y 110–360 / 380–620); «directions» left panel: a street grid and a car; «nobody» a
  map glyph with a neutral ✕; «points» a Person at a corner points down a street; «far» a bubble "≈ 3 blocks";
  «Link» right panel: three cars; «map#2→roadmap5» each car gets the same small map; «plans» each car's own route line
  draws on its map (0.3 s apart).

b6 SAY: "Mapped: the pointing person is the next hop, and how far is the metric. Every driver's map is the link-state database. Where it breaks: people giving directions can be wrong for a long time, but distance vector protocols have rules that stop wrong information from looping forever."
- SHOW: «person» a chip "= next hop" under the Person; «metric» a chip "= metric" on the bubble; «database» a chip "= the
  same database on every router" under the maps (phone: at the lower panel's top, y 396); «breaks» an amber "≠" chip in
  the top lane; «wrong» the Person's arrow turns amber and points the wrong way; «rules» a chip "16 = unreachable" (the RIP
  rule, callback) beside it; «forever» a loop arrow stops ✓.

b7 SAY: "Third, what they measure. Each protocol has its own metric: hop count for RIP, cost for OSPF, bandwidth and delay for EIGRP, and a set of policy attributes for BGP. For the first three, a lower metric means a better path."
- SHOW: «Third» the analogy fades to 0 and tab 3 goes to full; «measure» a four-row card (desktop x 200–760, y 140–420;
  phone y 120–520); «hop» row 1 "RIP · hop count"; «cost» row 2 "OSPF · cost"; «bandwidth» row 3 "EIGRP · bandwidth +
  delay"; «policy» row 4 "BGP · policy attributes"; «lower» rows 1–3 get "lower = better" tags.

b8 PIN exam SAY: "On the exam: OSPF and EIGRP are interior gateway protocols, used inside one organization. BGP is the exterior gateway protocol between organizations. OSPF is link state, EIGRP is advanced distance vector, and BGP is path vector."
- SHOW: the exam card (pin `at: 'top'`); the four-row card stays visible under the scrim.
- Motion: one hull or router row per sentence, each with its own messages moving; the analogy panels; the metric card.
  Longest quiet ≤ 11 words.
- Phone: tabs at y 86 (short labels), the hulls / rows stacked in y 120–620, one row at a time at full height (each
  row's routers at y 200 / 330 / 460, the earlier row fading to 35% as the next draws); the analogy stacked; every chip ≥
  19 units.

### 12 · ospf — OSPF, step by step (`ospf-steps`, new; ClinicRouters `full`, FeatureTracker, LsaCard)
Set from frame 1: ClinicRouters `full` at 100% (names, no subs, LAN chips, links up, no hellos); the **inner** slot
(desktop x 340–620, y 248–350; phone x 190–350, y 262–360) holds an empty dashed card outline for the link-state
database (LsaCard, scene-level in np-2-1a.js; phone: untitled, its title "link-state" / "database" on two lines at the
card's top once named, three tiles ≤ 44 wide in a row under it, no tiny map on phones); HQ's route card slot is **cardTL**
(desktop; RouteTable `split`) / the lower band (phone; `line`). **cardTL holds the OSPF title card until b1 «ID»** (v2,
motion M4). Link chips (the hello-match chips, FULL) sit at the `full` layout's link-chip anchors (routerGeo, v2: 70% of
the way from HQ, 30 units out), never on the cards. **cardTR holds one thing at a time**: each new cardTR item replaces
the last on its first cue (v2, motion S5). The FeatureTracker (np-1-8, `numbered: true`, n 6, `layout: 'line'`; desktop
the top lane's right half, pill end-anchored at (920, 46); phone 6 dots in the top lane and `pPill: 'lane'`, the pill
replacing the dots for 2.5 s, because HQ's icon sits at y 99–141 under the lane) draws on b0's «steps»; slots: 'router
ID', 'hellos', 'LSAs → Full', 'same map', 'SPF', 'changes'. Each slot fills ONLY on the word that names it. The phone
lower band holds one card or chip at a time.

b0 SAY: "We're coming up on the halfway point of today's class, and this is the big one. OSPF, Open Shortest Path First, is the most widely used open-standard IGP: open standard means any vendor's routers can run it. It's link state: every router learns the full map of its area, and works out the shortest path to every network itself. Here are its steps across the three clinics: the same four steps you just learned, split into six, with OSPF's own names."
- SHOW: «halfway» a small "½" chip in the top lane's left half (desktop (40, 46); phone the top lane for 2.5 s); «OSPF»
  the title card draws in cardTL (desktop: "OSPF" 22 / 900 at (60, 112) and "Open Shortest Path First" 19 / 800 at (60,
  140); phone the lower band, y 548 / 574); «open-standard» its line 3 types "open standard" (19 / 700, y 168; phone y
  600); «vendor's» three router icons in three outline styles pop under it for 1.5 s with a ✓ (desktop in cardTL's foot,
  y 200; phone the top lane, after the "½" chip leaves); «link» line 3 gains "· link state"; «map» the inner LsaCard
  outline pulses; «shortest#2→short0» a thin tree traces from HQ to the two LAN chips and fades; «itself» each router
  gets a `gear` (still); «steps» the FeatureTracker's six dots draw (desktop top-right; phone the top lane); «clinics» the
  three routers glow once, left to right; «same» a chip "4 steps →" in the top lane's left half for
  3 s (desktop, replacing the "½" chip; phone it replaces the tracker dots for 3 s; teacher S6); «six» it finishes "4 steps
  → 6 OSPF steps" (22 characters) and, on desktop only, four faint bracket labels draw under the tracker's dots (y ≈ 74):
  "neighbors" (dots 1–2), "exchange" (3–4), "calculate" (5), "keep checking" (6); they fade with the chip (confirmation
  round: beginner 1, teacher 1); «names→names0» the chip pulses.

b1 SAY: "Step one: each router needs a router ID, its name tag in every OSPF message: a thirty-two-bit number written like an IPv4 address. If you don't set one, it takes its highest loopback address; with no loopback, its highest interface address. You'll set them by hand in the lab, with an easy pattern. HQ is one dot one dot one dot one. North is two dot two dot two dot two. South is three dot three dot three dot three."
- SHOW: «one→one1» the tracker's slot 1 pulses; «ID» slot 1 fills ("router ID") ✓ and the title card fades (phone: the lower band clears); «tag» a chip "router
  ID = its name in OSPF" types in cardTR (desktop) / the lower band (phone); «thirty-two-bit» line 2 "32 bits"; «IPv4»
  it gains ", like an IPv4 address"; «highest» line 3 "unset: highest loopback," (phone: line 2 is replaced); «interface»
  it gains "else highest interface" (SME SHOULD 1: the loopback comes first, whatever its value); «hand» the chip fades
  and a `pencil` glyph pops beside HQ; «HQ» HQ's sub types "1.1.1.1"; «North» North's sub "2.2.2.2"; «South» South's sub
  "3.3.3.3".
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); visual changes in l21/r1/visual-p1-*.md.

b2 SAY: "Step two: hellos. Every ten seconds on Ethernet, each router sends a hello to the multicast address two twenty-four dot zero dot zero dot five, which reaches every OSPF router on the link. Neighbors must agree on details like the area number and the timers."
- SHOW: «hellos» slot 2 fills; «ten» hello dots pulse both ways on every link (`hellos`, every 1.2 s), and a clock chip
  "every 10 s" replaces b1's leftovers in cardTR (phone: the lower band); «multicast» the chip's line 2 "to 224.0.0.5";
  «reaches» the hello dots brighten; «agree» a small chip "area 0 = area 0 ✓" at HQ–North's link-chip anchor
  (desktop end-anchored at x 270, y 277; phone the lower band, y 560, replacing the clock chip); «timers» a second "10 / 40
  ✓" under it (desktop end-anchored at **x 240**, y 303, where the HQ–North line has moved left to x ≈ 273; phone y 592).

b3 SAY: "If no hello arrives for forty seconds, the dead interval, that neighbor is declared down. Hold on to that number. Forty seconds is how long OSPF waits when a neighbor goes quiet without its link going down."
- SHOW: «forty» the two hello-match chips fade; on HQ–South (now `whatif`, amber dashed: a what-if) the hello dots stop
  and a countdown chip "dead 40 s" starts (it ticks 40, 39, 38 …; desktop at HQ–South's link-chip anchor, start-anchored
  at x 690, y 277; phone the lower band, y 560); «interval» the chip's label "dead interval"; «declared» a "down?" tag
  (amber) at South's end; «number» the chip pulses; «quiet» the countdown runs on; «link→link3» the link stays drawn
  (not red: the interface is up) and then the hellos resume and everything resets.

b4 SAY: "Step three: sharing what each router knows. On Ethernet, the routers first elect a designated router, the DR, and a backup, the BDR. Where many routers share one network, say plugged into one switch, each one swaps its information with the DR and its backup, instead of with every other router, which saves a lot of exchanges. On the clinics' two-router links, your lab still shows one router as DR: it's elected anyway, with little to do. And don't mix it up with the other DR on the exam's acronym list: disaster recovery."
- SHOW: «three» slot 3 fills ("LSAs → Full"); «Ethernet» an inset (opaque card, desktop cardTR x 630–920, y 80–230,
  replacing the clock chip; phone the lower band) draws one switch with five small routers on it; «designated» one
  router gets a "DR" badge; «backup» another "BDR"; «many» five dashed lines from every router to every other draw (a
  tangle); «swaps» small info chips start along them; «DR#2→dr4» they fade, each router's single line to the DR lights
  solid and its line to the BDR dashed (SME SHOULD 2); «every» the tangle flashes once and is gone; «two-router» the
  inset fades and HQ–North glows; «shows→shows4» a "FULL · DR" tag sits at HQ–North's link-chip anchor for 2 s (what Lab
  26 step 2 shows; phone: in the lower band, y 560, since it is longer than 6 characters); «mix→mix4» an amber "≠" pops in the top lane's left half; «acronym» it becomes the amber chip "DR ≠
  disaster recovery" (a look-alike; teacher S9).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «saves→saves4» «elected→elected4»; visual changes in l21/r1/visual-p1-*.md.

b5 SAY: "What they swap are LSAs, link-state advertisements. Each router describes its own links, the networks on them, and their costs. When two neighbors have exchanged everything, their relationship reaches the Full state."
- SHOW: «LSAs» LSA envelopes run from each router along each link (≤ 1.0 s, sfx whoosh on `lsas5`); «describes» HQ's LSA
  opens into a small card in cardTR (opaque): "HQ's links:"; «links» line 1 "to North"; «networks» line 2 "its LAN" (SME N3: HQ's LAN is a loopback, advertised as a /32, which cost b7
  explains); «costs» each line gains "· cost ?" (the costs come in the next scene); «Full» each link gets a "FULL" chip
  ✓ at its link-chip anchor (phone: the text-chip anchors (140, 240) / (400, 240) / (270, 446)), one after another (0.2 s
  apart).

b6 SAY: "Step four: the map. Every router in the area now holds the same collection of LSAs, called the link-state database. It's a complete map of the routers and links."
- SHOW: «four» slot 4 fills ("same map") and the FULL chips fade; «same» the inner LsaCard fills with three LSA tiles
  (HQ, North, South); «database» its title types "link-state database" (phone: two lines "link-state" / "database" at the
  card's top); «complete» a tiny triangle map draws inside it (desktop only); «links» beside North and South a fresh small
  map glyph (a 60 × 40 triangle icon, no text) pops with the tag "same map" (desktop at (100, 330) and (860, 330); phone: a
  "×3" tag on the card instead; v2: no scaled copies of a text card).

b7 SAY: "Step five: each router runs the shortest path first calculation, also called Dijkstra's algorithm, on that map, and installs the lowest-cost path to every network as an O route."
- SHOW: «five» slot 5 fills ("SPF"); «runs» HQ's gear spins; «Dijkstra's» a chip "SPF = Dijkstra" in cardTR (desktop, replacing b5's
  LSA card: under the LsaCard it sat on the North–South line; phone the lower band); «map» the tiny map in the card highlights HQ's tree (HQ→North, HQ→South;
  phone: the big map's links glow instead); «lowest-cost» the matching traces draw on the big map (ok); «O» the route card
  (cardTL / lower band) types `O 10.2.0.1/32 [110/2]` / `via 172.16.2.2` (phone one line, replacing the chip).

b8 SAY: "And step six: changes. When a link fails, the routers beside it send new LSAs, every router updates its map and reruns the calculation, and the network converges, usually within seconds. That's what you saw at the start of class."
- SHOW: «six» slot 6 fills ("changes"); «fails» an amber dashed "for example" frame draws around the map and HQ–South
  goes `down` inside it (v2, motion S6: the flood that follows needs a real failure; the frame keeps it a what-if; heal
  does it for real); «LSAs» LSA chips leave HQ and South toward North (0.8 s); «updates» the LsaCard's HQ–South line dims;
  «reruns» the gears spin; «seconds» a stopwatch glyph ticks beside the route card; «start» the frame fades, the link
  returns to up and a chip "the opening ↺" flashes in the top lane's left half (phone: the lower band).

b9 SAY: "Here's how the six fit the four steps you learned. Router IDs and hellos find the neighbors. The DR and the LSAs exchange what each router knows. The map and the calculation work out the best paths. And reacting to changes is keep checking. Neighbors, LSAs, the shared map, then the calculation: keep that order, because the exam can ask you to put it in sequence."
- SHOW: an order strip (np-1-7 StepList, numStyle 'dot', on an opaque card; desktop the inner slot x 340–620, y 248–350, replacing the LsaCard (at y 240 its corners touched both HQ
  links); phone the lower band y 520–640) types one item per word: «Neighbors» "1 · hellos → neighbors"; «LSAs» "2 ·
  LSAs"; «map» "3 · same database"; «calculation» "4 · SPF"; «order» the strip glows; «sequence» its numbers pulse.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «fit→fit9» «ids→ids9» «dr→dr9» «changes→changes9» «neighbors#2→recap9»; visual changes in l21/r1/visual-p1-*.md.
- Motion: one step per beat, each with its own move on the map (IDs typing, hello dots, the countdown, the inset, the LSA
  flood, the database filling, the tree, the failure in its frame); the tracker fills only on each step's word. Longest
  quiet ≤ 11 words.
- Phone: `full` geometry; title, chips, the DR inset (switch + 5 routers in x 40–500, y 524–630) and the route card share
  the lower band, one at a time (each replaces the last on its first cue); the tracker dots in the top lane, its pill
  replacing them for 2.5 s.

### 13 · cost — Adding up the cost (`ospf-cost`, new; ClinicRouters `full`, CostCard, RouteTable `split`)
Set from frame 1 (ospf's map carries over: names, router IDs as subs at 100%, LAN chips, links up; the FeatureTracker,
the LsaCard and the order strip are gone): a CostCard slot **cardTR** (desktop x 630–920, y 80–230: the formula on two
lines, "cost = 100 Mbps" (y 106) / "÷ bandwidth (minimum 1)" (y 130, 23 characters ≈ 242 units: v2, one 27-character line
didn't fit the 290-unit card), then three row slots at y 160 / 186 / 212, 19 / 800; phone the lower band y 520–640: the formula on one line "cost = 100 Mbps ÷ bandwidth (min 1)" (35
characters ≈ 368) at y 548, rows at y 580 / 612, a new row replacing the oldest); the route card **cardTL** (`split`;
phone: the top lane holds the route line when it's named). Every cost chip sits at the `full` layout's link-chip anchors
(routerGeo, v2: desktop HQ–North (257, 277), HQ–South (703, 277), North–South (480, 414); phone (160, 252), (380, 252),
(270, 426)), clear of both cards. A LAN chip's cost is its `costChip` (the same r 16 circle, replacing the chip's
loopback ring glyph at its left end), never a tag after the chip (v2: a tag ran off the phone frame and crossed HQ–South).

b0 SAY: "Now the number in the route. OSPF's metric is called cost, and a path's cost is the sum of the costs of the interfaces it leaves through, plus the cost of the last router's own interface on the destination network."
- SHOW: «number» the route card (cardTL, from ospf) rings its "2"; «cost» a chip "metric = cost" types at the top of the
  CostCard; «sum» it gains "· summed"; «leaves» an outgoing arrow at HQ's G0/1 lights with an empty cost slot;
  «destination→dest0» an empty dashed cost circle appears on South's LAN chip (teacher M3: the destination network's own
  cost is part of the sum).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); visual changes in l21/r1/visual-p1-*.md.

b1 SAY: "By default, each interface's cost is one hundred megabits per second, divided by the interface's bandwidth, with a minimum of one. So a ten-megabit link costs ten, and a hundred-megabit link costs one."
- SHOW: «default» the CostCard's formula line 1 types "cost = 100 Mbps"; «divided» line 2 types "÷ bandwidth";
  «minimum» line 2 gains " (minimum 1)" (phone, one line: "· (min 1)" appends); «ten-megabit» row 1 "10 Mbps → 10"; «hundred-megabit» row 2 "100 Mbps →
  1".

b2 SAY: "So what does a gigabit link cost? A hundred divided by a thousand is less than one, and the minimum is one. So a gigabit link costs one too, exactly the same as a hundred-megabit link."
- SHOW: «gigabit» row 3 "1 Gbps → ?"; «thousand» row 1 retypes "100 ÷ 1,000 = 0.1" (phone: replaces the oldest row);
  «minimum» it gains "< 1 → 1"; «too» row 3 reads "1 Gbps → 1" ✓; «same» rows 2 and 3 get an amber bracket "same cost".

b3 SAY: "That happens because the default reference, a hundred megabits, is slower than modern links. Engineers usually raise the reference bandwidth. With a ten-gigabit reference, a gigabit link costs ten, and a ten-gigabit link costs one."
- SHOW: «reference» the formula's "100 Mbps" gets an amber ring; «modern» a chip "1 Gbps, 10 Gbps links" in the top lane's
  left half; «raise» formula line 1 rewrites "cost = 10 Gbps" (amber, "this changes"); «ten-gigabit» the new "10
  Gbps" glows; «ten→ten3» row 3 rewrites "1 Gbps → 10"; «one» row 1 retypes "10 Gbps → 1".

b4 SAY: "Every link between the three clinics is gigabit, and your lab keeps the default reference, so every link costs one. In the lab, each clinic's LAN is played by a loopback, a pretend interface on the router, so you don't need real PCs. A loopback costs one as well."
- SHOW: «gigabit» the CostCard returns to the default formula (row 3 back to "1 Gbps → 1"; rows 1–2 "10 Mbps → 10" / "100
  Mbps → 1"); «default» the card fades to 30%; «link#2→link4» cost chips "1" pop on all three links, one after another
  (`tick`); «LAN» the LAN chips glow; «loopback» a tag "loopback = stand-in LAN" appears beside South's LAN chip (desktop
  end-anchored at (690, 492), between North's and South's chips; phone: the lower band's line, replacing the faded
  card) (beginner S1); «pretend» each LAN chip's loopback glyph pulses; «loopback#2→lo4» each glyph turns into a cost
  circle "1" (`costChip`).

b5 SAY: "Now add up HQ's two ways to South's LAN. Directly: HQ's link to South, one, plus the destination, South's loopback, one. Total, two. Through North: HQ to North, one. North to South, one. South's loopback, one. Total, three."
- SHOW: «add» the stand-in tag fades and the CostCard clears and becomes the sum card (two empty lines "direct:" and
  "through North:"); «Directly» the direct path traces (ok) HQ → South → lan:South; «one» HQ–South's cost chip pulses and a
  "+1" copy flies from it to the sum line (0.4 s; motion S9: the sum is built from the map); «plus» the sum line types
  "1"; «loopback» South's LAN cost circle pulses and its "+1" flies to the sum; «two#2→two5» the sum line reads "1 + 1 =
  2"; «Through» the via-North path traces (neutral); «North#2→north5» HQ–North's chip sends its "+1"; «North#3→north5b»
  North–South's chip sends its "+1"; «loopback#2→lo5» South's LAN circle sends its "+1"; «three» the second line reads
  "1 + 1 + 1 = 3".

b6 SAY: "Lowest cost wins, so OSPF picks the direct path, and HQ's routing table shows O, ten dot two dot zero dot one, slash thirty-two, one hundred ten slash two."
- SHOW: «Lowest» the "= 2" line glows and the "= 3" line dims to 40%; «direct» a Pkt runs HQ → South → lan:South ✓;
  «table» the route card's line glows; «thirty-two» its "/32" gets a ring; «two#2→two6» its "2" gets a ring and pulses
  together with the sum's "= 2" (v2: no connector arrow across the map; phone M11).

b7 SAY: "Why slash thirty-two, and not slash twenty-four, like the line we read earlier? Because South's LAN in the lab is a loopback, and OSPF advertises a loopback as a single-address route by default, called a host route. A real slash twenty-four network there would cost the same: two."
- SHOW: «thirty-two» the "/32" ring turns amber; «twenty-four» a ghost chip "/24" sits beside the card; «earlier» it gains
  "(the line we read)"; «LAN» South's LAN chip glows; «loopback» South's LAN chip retypes its text "10.2.0.0/24" →
  "10.2.0.1/32" (amber; both layouts, v2: no tag after the chip); «single-address» a chip "/32 = one address · lo0"
  (desktop the top lane's left half; phone the lower band's line); «network» the ghost chip and the /32 ring both
  settle; «cost» "[110/2]" glows and route-line's chip "lab: 10.2.0.1/32" returns with a ✓ (the
  promise from route-line b0 is closed; desktop the top lane's left half, replacing the "/32" chip; phone: the lower
  band's line "/32 = one address · lo0" retypes "lab: 10.2.0.1/32 ✓", and the top lane keeps the route line).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «host→host7» «same→same7»; visual changes in l21/r1/visual-p1-*.md.
- Motion: the formula and one row per number; b5's sums one "+1" per spoken "one" (0.4 s apart); b6–b7 the route card.
  Longest quiet ≤ 11 words.
- Phone: `full` geometry; the CostCard / sum card in the lower band (formula on one line at y 548, rows at y 580 / 612,
  a new row replacing the oldest); the cost chips on the map at (160, 252), (380, 252), (270, 426); the route line in the
  top lane when named (≤ 36 characters ≈ 410 units).

### 14 · heal — Cut the link (`ospf-heal`, new; ClinicRouters `full`, RouteTable `split`, CmdCard, LabStrip)
Set (match cut from cost's last frame: the map with cost chips "1" at their anchors, the LAN chips' cost circles, the
route card `O 10.2.0.1/32 [110/2]` / `via 172.16.2.2`, the sum card at 40%): the sum card's two lines stay in **cardTR**
for the whole scene ("= 2" direct, "= 3" through North). The open's dock chip "Why did 2 become 3?" returns in b3.
**Desktop (v2, motion M16):** the traceroute card goes in the **inner** slot (x 340–620, y 262–360, under HQ's LAN chip);
the b5 command card in the **bottom band** x 270–690, y 444–512 (between North's and South's LAN chips); the LabStrip
(b6) replaces it at y 452 once North's and South's subs and LAN chips have faded. **Phone (v2, phone M2): one lower-band
card with four fixed mono-19 lines** (30 pitch): line 1 at y 544 is the route card's one `line` row, there b0–b5; lines
2–4 (y 574 / 604 / 634) show the part that changes: the sums (b0–b3, with b1's chip on line 4), the traceroute (b4), the
command and the new sum (b5); the LabStrip at y 576 (b6) after lines 2–4 fade. Top lane: "your turn" (b0) → the dock chip
(b3) → "steer with cost" (b5), one at a time.

b0 SAY: "So, here's my question for you. Someone shuts down the link between HQ and South. What does HQ's route to South's LAN become? Look at the costs on the map."
- SHOW: «question» a "your turn" chip in the top lane; «shuts» the HQ–South link goes `whatif` (amber dashed, no ✕ yet);
  «route» the route card glows; «become» its "[110/2]" and "via 172.16.2.2" become amber blanks "[110/?]" / "via ?";
  «costs» the three cost chips pulse in turn; «map» the sum card's two lines pulse (phone: lines 2–3 show "direct 1 + 1 =
  2" / "via North 1 + 1 + 1 = 3"). predict G2: `{ id: 'g2-heal', q: 'HQ–South goes down. What does HQ\'s route to
  South\'s LAN become?', options: ['[110/3] via 172.16.1.2, through North', '[110/2] via 172.16.1.2, through North', 'No
  route until someone types one', '[110/1] via 172.16.3.2'], answer: 0, reveal: 'Only one path is left, through North: 1
  + 1 + 1 = 3.' }`.

b1 SAY: "Here's the answer. The interface goes down, so HQ knows at once, with no waiting for the dead interval. HQ and South send new LSAs, every router reruns the calculation, and the only path left is through North. Cost three."
- SHOW: «answer» HQ–South goes `down` (red ✕, the fault; sfx buzz on `answer1`); «once» HQ glows ("knows at once");
  «dead» a chip "interface down → no 40 s wait" (desktop the top lane's left half, replacing "your turn"; phone line 4);
  «LSAs» LSA chips leave HQ and South toward North (≤ 1.0 s, sfx whoosh); «reruns» the three gears spin; «left» the
  via-North path traces (ok) and the direct line dims (phone: line 2 dims); «Cost→costs1» the sum card's "= 3" line
  returns to full; «three» it glows and pops (sfx chime on `three1`).

b2 SAY: "HQ's route becomes one hundred ten slash three, via one seventy-two dot sixteen dot one dot two: North's end of their link. If you added up the costs along the only path left, that's exactly how OSPF does it."
- SHOW: «becomes» the route card's "[110/" fills; «three» the "3" pops (amber); «via» "via 172.16.1.2" fills (amber);
  «North's» North's end of HQ–North gets a ".2" tag that glows; «costs» the three "+1" cost chips on the via-North path
  pulse in order (0.3 s apart); «exactly» a ✓ beside the route card; «does→does2» the ✓ pops (sfx pop; v2: the chime
  moves to b3's payoff).

b3 SAY: "And there's the payoff from the start of class. The administrative distance stayed one hundred ten, because it's still OSPF. Inside the brackets, only the metric changed. Two became three, because the path got longer."
- SHOW: «payoff» the dock chip "Why did 2 become 3?" returns to the top lane; «stayed» "110" gets a ring with a tag "same
  source"; «OSPF» the tag gains "· OSPF"; «brackets» the bracket "[110/3]" gets a thin outline (SME MUST 4: inside the
  brackets; the next hop changed too, open b4); «metric» "3" gets a ring; «Two» the dock chip gets its ✓ (sfx chime on
  `two3`, the payoff the open promised); «longer» the via-North trace pulses end to end (0.8 s).

b4 SAY: "Traceroute shows the new path. The first hop is North, then South. Bring the link back up, the neighbors return to Full, and the route goes back to one hundred ten slash two, via the direct link."
- SHOW: «Traceroute» a traceroute card (CmdCard; desktop the inner slot; phone lines 2–4 replace the sums) types `HQ#
  traceroute 10.2.0.1`; «North» line `1 172.16.1.2` (North glows); «South» line `2 172.16.3.2` (South glows) with Lab 26's
  own hedge under it, 19 / 600: "or 10.2.0.1, some versions" (desktop; phone on the same line, `2 172.16.3.2 (or
  10.2.0.1)`); «up» the HQ–South ✕ clears and the link goes up (the dock chip fades); «Full» a "FULL" chip on the link ✓;
  «back#2→back4» the route card rewrites "[110/2]" / "via 172.16.2.2" (no amber: back to normal); «direct» a Pkt runs HQ →
  South directly.

b5 SAY: "You can also steer OSPF on purpose. Say the direct link is the one we pay more for. Raise its cost to ten, with one command on HQ's interface, and the direct path costs ten plus one, eleven. Through North is still three."
- SHOW: «steer» a chip "steer with cost" in the top lane and the traceroute card fades (phone: lines 2–4 clear);
  «pay» a `coin` glyph pops on HQ–South (teacher S14: money, not OSPF cost); «ten» HQ–South's cost chip rewrites "10"
  (amber); «command» the command card types `interface GigabitEthernet0/1` / `ip ospf cost 10` (desktop the bottom band
  x 270–690; phone lines 2–3); «eleven» the sum card's direct line rewrites "10 + 1 = 11" (amber; phone line 4 "direct
  10 + 1 = 11 · via North 3", 33 characters ≈ 346); «three» the "= 3" line glows ✓.

b6 SAY: "So HQ sends South's traffic through North, even with the direct link up. That's the last step of Lab twenty-six. And you'll see one more thing there: each direction is decided separately. South's costs didn't change, so South still uses the direct link to reach HQ."
- SHOW: «North» a Pkt runs HQ → North → South; «up» the direct link turns `idle` (up, 45%) with a small "up" tag ✓;
  «twenty-six» the command card, the subs and LAN chips of North and South fade (phone: lines 2–4) and the LabStrip "Lab
  26 · cut a link, then steer with cost" with the sub "homework · opens brightwater-1-8-golden.pkt" draws (desktop y 452;
  phone y 576, text `{ d, p: 'Lab 26 · cut a link, steer with cost' }`, sub "homework · opens …1-8-golden.pkt");
  «direction» two small arrows on HQ–South, one each way; «costs» South's end of HQ–South gets its own cost tag "1";
  «HQ#2→hq6» a Pkt runs South → HQ over the direct link (✓).
- Motion: the predict, then one change per phrase: the failure, the flood, the trace, the route rewrite, the dock chip,
  the traceroute lines, the recovery, the cost change, the two directions. Longest quiet ≤ 11 words.
- Phone: `full` geometry; one lower-band card (line 1 the route, lines 2–4 the sums / traceroute / command); the dock
  chip and "steer" chip in the top lane; the LabStrip y 576 (lines 2–4 leave first; line 1 may stay, it ends at y 554).

### 15 · areas — Areas and wildcard masks (`ospf-areas`, new; AreaMap, BitCells, CmdCard)
Set from frame 1 (carries nothing over): AreaMap (scene-level in np-2-1b.js): four rounded hulls of router dots, none
labelled yet: the backbone hull in the middle (desktop x 360–600, y 160–360; phone x 170–370, y 220–380) and three
around it that **overlap the backbone by 40 units** (v2, motion M25: an ABR must visibly sit in two areas): desktop left
x 60–400, y 120–300; right x 560–900, y 120–300; bottom x 360–600, y 330–510; phone top x 150–390, y 80–240; left x
24–200 and right x 340–516, both y 400–560 with a lobe rising to y 360 into the backbone. Each outer hull has 4–5 small
router dots; each ABR dot sits INSIDE its overlap.

b0 SAY: "Two more OSPF ideas. In a big network, every router keeping a map of everything gets heavy, so OSPF divides the network into areas, and each router keeps a detailed map of only its own area."
- SHOW: «ideas» a chip "OSPF: 2 more" in the top lane; «network» every router dot pulses; «heavy» a big stacked database
  card (≈ 8 tiles, ≤ 70 units tall) pops beside one router (desktop (180, 340); phone centred (270, 600), ending ≤ 636);
  «areas» the hulls label "area 1", "area 2", "area 3" (the middle one still unlabelled); «own» a second, fresh small
  card with 2 tiles replaces the big one (a fresh drawing, not a shrink).

b1 SAY: "Every area connects to the backbone, area zero, through an area border router, an ABR: a router with interfaces in two areas, which passes summaries of each area's networks to the other."
- SHOW: «backbone» the middle hull glows; «zero» its label "area 0 · backbone"; «ABR» the three border routers (in the
  overlaps) get "ABR" badges, one after another; «interfaces» one ABR's two links light, one into each hull; «summaries»
  summary chips cross each ABR from its area into area 0 (0.8 s).

b2 SAY: "If Brightwater grew to forty clinics, each region could be its own area, joined to area zero at HQ. With three clinics, area zero alone is plenty. That's what your lab does."
- SHOW: «forty» the hulls pulse once with an amber what-if tag "Brightwater, 40 clinics?" in the top lane (teacher S11);
  «region» the three outer hulls' labels retype "region 1", "region 2", "region 3"; «HQ» the backbone's label retypes
  "area 0 · HQ"; «three» the hulls fade to 0 and the clinic triangle (ClinicRouters `left` desktop / `top` phone, names
  only) draws inside one hull; «alone» the hull's label "area 0" types; «lab» a chip "Lab 26: area 0" pops.

b3 SAY: "Second, on a Cisco router you tell OSPF which interfaces to use with network commands, and those use wildcard masks. A wildcard is the inverse of a subnet mask: subtract each octet from two fifty-five. For the slash thirty link, two fifty-five minus two fifty-two gives three. If that feels backwards, that's normal: it clicks after a couple of tries."
- SHOW: «Second» the right column (desktop x 480–920; phone the lower band y 400–640) clears; «Cisco» a CmdCard draws
  with its prompt line `HQ(config-router)#`; «network» it types `network 172.16.1.0 0.0.0.3 area 0`; «wildcard» "0.0.0.3"
  gets a ring; «inverse» a separate block under the command starts with the mask `255.255.255.252` (mono; phone y
  500, desktop the next line under the CmdCard); «subtract» the wildcard types aligned UNDER the mask in mono, one octet
  per 0.2 s (`  0.  0.  0.  3`; phone y 528), and one worked line "255 − 252 = 3" types under them (phone y 566) (v2, motion
  + phone M19: four "255 − x = y" columns don't fit 440 or 492 units; confirmation phone 8: the block sits under the
  command, prompt y 424 and command y 452 on phones; b4's BitCells replace the block).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «minus→minus3» «backwards→backwards3»; visual changes in l21/r1/visual-p1-*.md.

b4 SAY: "In a wildcard, a zero bit means this bit must match, and a one bit means any value. So zero dot zero dot zero dot three, with two any bits, matches four addresses: the slash thirty link between HQ and North. The command says: run OSPF on any interface in that range, in area zero."
- SHOW: «zero» the mask lines fade and a BitCells row (np-1-7, the last octet, 8 cells) types "00000011"; «match» the six
  0 cells get the tag "must match"; «one» the two 1 cells get "any"; «three» four address tiles ".0 .1 .2 .3" draw under
  it; «link» the HQ–North link glows on the small map with ".1" and ".2" tags on its ends; «command» the CmdCard glows;
  «range» the tiles glow; «area→area4» the command's "area 0" glows.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «any#2→anybits4»; visual changes in l21/r1/visual-p1-*.md.

b5 SAY: "Two more to try. Zero dot zero dot zero dot two fifty-five matches a whole slash twenty-four, like HQ's LAN. And a slash twenty-seven mask ends in two twenty-four, so two fifty-five minus two twenty-four gives thirty-one: zero dot zero dot zero dot thirty-one."
- SHOW: «try» the BitCells fade and a two-row card draws; «fifty-five» row 1 "/24 → 0.0.0.255"; «LAN» HQ's LAN chip
  "10.0.0.0/24" pops on the small map; «twenty-seven» row 2 "/27 = 255.255.255.224"; «minus» "255 − 224 = 31";
  «thirty-one#2→w31» row 2 ends "→ 0.0.0.31".

b6 SAY: "In the lab, North's four LANs are one slash twenty-two, so its wildcard is zero dot zero dot three dot two fifty-five. Same rule, one octet over."
- SHOW: «North's» North's LAN chip "10.1.0.0/22" pops on the small map; «twenty-two» row 3 "/22 = 255.255.252.0";
  «wildcard» row 3 ends "→ 0.0.3.255"; «rule» the third octet "252 → 3" gets a ring; «octet» the ring pulses.

b7 PIN exam SAY: "On the exam: OSPF is an open-standard link-state IGP. Its metric is cost, summed along the path, from bandwidth by default. Areas connect to area zero, and its administrative distance is one hundred ten."
- SHOW: the exam card (pin `at: 'top'`); the small map and the wildcard card stay visible below the scrim.
- Motion: the area hulls, the ABRs, the what-if, the shrink-free swap to the clinic map; the command, the bits, the
  tiles, one row per example. Longest quiet ≤ 11 words.
- Phone: the hull layout in y 80–560 (b0–b2); the clinic map `top` (b2 on), the command card and one bit or wildcard
  row in the lower band (BitCells phone geometry, 8 cells × 46 = 368 + gaps ≤ 470); rows one at a time.

### 16 · eigrp — EIGRP (`eigrp-basics`, new; ClinicRouters `left`, AdLadder)
Set from frame 1: ClinicRouters `left` / `top` (names, LAN chips, links up), a what-if frame not yet drawn; the right
column (desktop x 480–920; phone the lower band y 400–640) empty. **Phone lower band (v2, phone S17), one line each,
in order:** y 420 the full name, y 456 "Cisco-created · published later", y 492 "≈ only on Cisco", the vendor icons at y
540, "→ OSPF ✓" at y 590; they clear on b1 «advanced».

b0 SAY: "Next, EIGRP, the Enhanced Interior Gateway Routing Protocol. Cisco created it, and later published how it works, but you'll find it almost only on Cisco equipment, so networks that mix vendors choose OSPF, the open standard."
- SHOW: «EIGRP» a title chip "EIGRP · Enhanced Interior Gateway Routing Protocol" (desktop right column y 110, two lines;
  phone the top lane "EIGRP" + the lower band's y 420 line for the full name); «Cisco» a chip "Cisco-created";
  «published» "· published later" (beginner S4: no "open … standard" for EIGRP); «almost» a chip "≈ only on Cisco"; «vendors» three router icons in three outline styles (mixed vendors) appear under it; «OSPF» they get a
  shared chip "→ OSPF" ✓; «standard» it gains "· the open standard".

b1 SAY: "It's an advanced distance-vector protocol. Some books call it hybrid. Like distance vector, each router learns routes from its neighbors' reports, but it adds features that make it fast and loop-free."
- SHOW: «advanced» the chips clear and a chip "advanced distance vector"; «hybrid» "(some books: hybrid)"; «reports»
  report chips run North → HQ and South → HQ on the map; «fast» a chip "fast"; «loop-free» "loop-free" ✓.

b2 SAY: "Picture Brightwater running EIGRP instead of OSPF. Neighbors find each other with hellos to two twenty-four dot zero dot zero dot ten. When they first meet, they swap their full routing tables, once. After that, they send only changes, not the whole table on a timer like older protocols."
- SHOW: «instead» an amber dashed frame draws around the map (a what-if) with its label "what if: EIGRP" (desktop
  end-anchored inside the frame's top edge at (440, 96), clear of HQ's icon and the top-lane chips; phone: the frame y 66–398 around the map and its LAN chips, the label centred at (270,
  390), between North's chip (ends x 161) and South's (starts x 379); at (32, 372) it sat on North's chip); «hellos» hello dots pulse on the links; «ten» a chip "hellos to 224.0.0.10"; «full» a large
  table chip slides HQ ↔ North once (0.8 s); «once» a "×1" tag on it; «changes» a small "change" chip runs South → HQ;
  «timer» a ghost clock with a stack of tables gets a neutral ✕ ("older protocols: the whole table, on a timer").

b3 SAY: "Its metric combines two things: the slowest bandwidth along the path, and the total delay of the path's interfaces. Faster, shorter paths get smaller metrics. The formula multiplies by two hundred fifty-six, which is why EIGRP metrics are big numbers."
- SHOW: «metric» a card "EIGRP metric" (right column y 200–330; phone the lower band); «slowest» the path HQ → North →
  lan:North traces and its slowest link gets a ring with "slowest bandwidth"; «delay» small delay ticks along the path
  sum into "total delay"; «smaller» a chip "faster + shorter → smaller"; «fifty-six» "× 256"; «big» a sample "130,816"
  types.

b4 SAY: "You won't calculate one on the exam. What you need is this: bandwidth and delay by default, and lower is better."
- SHOW: «calculate» a "× 256" chip gets a neutral ✕ ("not on the exam"); «bandwidth» the card's two chips "bandwidth" +
  "delay" glow; «lower» "lower = better".

b5 SAY: "Its administrative distance is ninety for internal routes, so the router trusts EIGRP more than OSPF's one hundred ten. Routes copied into EIGRP from another source, such as static routes or OSPF, are external routes, with a distance of one seventy."
- SHOW (v2, motion M8 + phone M12: the old lanes overlapped and ran off the frame): «ninety» the card fades and an AdLadder
  draws (desktop `h` x 520–900 at **y 410**, `ticks: [0, 255]`; phone short `h` x 50–490 at **y 560**, `ticks: [0, 255]`)
  and gets "EIGRP 90" (lane 0: desktop y 376, x ≈ 596–712; phone y 526, ≈ 147–263); «trusts» the arrow "← lower = more
  trusted" (desktop `arrowAt` (520, 500), start-anchored; phone `arrowAt` (50, 632)); «ten» "OSPF 110" (lane 1: desktop y
  450, ≈ 626–742; phone y 600); «copied» a small route chip slides into the EIGRP frame from outside it; «static» the chip
  reads "S → EIGRP"; «external» a chip "external"; «seventy» "EIGRP ext 170" lands on the ladder in lane 2 (desktop y 340,
  ≈ 685–861; phone y 490, ≈ 255–431: in lane 0 it would touch the 90 chip, 147–263).
- Motion: one chip per phrase, the hello dots, the table swap, the path trace, the ladder. Longest quiet ≤ 11 words.
- Phone: `top` map, the b0 lines and the metric card in the lower band one at a time, the ladder at y 560 (three chips:
  90 in lane 0 at y 526, 110 in lane 1 at y 600, 170 in lane 2 at y 490; the arrow at y 632).

### 17 · dual — The feasibility check (`eigrp-dual`, new; ClinicRouters `left` + twin link, TopoTable, CheckCard)
Set (match cut from eigrp: the `left` map inside the amber "what if: EIGRP" frame): the HQ–North link gains its `twin`
in b0; the right column holds the TopoTable (scene-level in np-2-1b.js, on np-1-5 `RowTable`: an opaque card, desktop x
480–920, y 84–270, title "HQ's topology table · North's LANs", columns "path" / "HQ's total" / **"neighbor reports"**
(SME MUST 2, motion M10: row 3 is South's report)) and the CheckCard under it (desktop x 480–920, y 290–420); HQ's route
card in the bottom lane (desktop x 40–450, y 466–516; phone the top lane when named). **Phone (v2, phone M3):** map
`top` in y 70–340 with no LAN chips; the TopoTable in y 350–560 with NO title (the top-lane chip names it), header "path ·
total · reports" at y 368, rows at y 396 / 452 / 508, each row's tag on its own line under it (x 60, +24); the CheckCard
in y 566–640 (rule y 590, the "?" line y 622); the twin label "100 Mbps" end-anchored at (150, 200) and the main link's
"1 Gbps fiber" start-anchored at (196, 200) on the triangle's inner side (desktop: (175, 156) end-anchored / (175, 280)
start-anchored inside the triangle, confirmation motion 9). The amber what-if frame (carried over) has its phone label
"what if: EIGRP" centred at (270, 338), the frame y 66–344 (confirmation phone 1: no LAN chips here, and bottom-left would
sit in the TopoTable); the phone has no LAN chips, so a beat that pulses "North's LAN chip" pulses North's name on phones.

b0 SAY: "Here's EIGRP's best trick. It's the trickiest idea today, so we'll go slowly, with real numbers. You'll compare them, never work them out. In our picture, call HQ's link to North a gigabit fiber link, and give HQ a second, slower hundred-megabit Fast Ethernet backup link to North. EIGRP keeps every path its neighbors report in a topology table."
- SHOW: «trick» a chip "EIGRP's trick" in the top lane; «fiber» the existing HQ–North link gets its label "1 Gbps fiber"
  (desktop start-anchored inside the triangle at (175, 280); phone start-anchored at (196, 200)); «second→twin0» HQ–North's
  `twin` draws (16 units outward; teacher S4 / confirmation teacher 3: only the second link is added, in the what-if);
  «backup» the twin's label "100 Mbps" (desktop end-anchored at (175, 156), outside the twin; phone end-anchored at (150,
  200)); «North#2→north0b» the twin link pulses end to end; «topology» the TopoTable draws with two empty rows.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «trickiest→trickiest0» «slowly→slowly0» «compare→compare0» «fast→fastethernet0»; visual changes in l21/r1/visual-p1-*.md.

b1 SAY: "For the fiber path to North's LANs, which North sends as one slash twenty-two summary, one hundred thirty thousand, eight hundred sixteen is HQ's total metric. For the backup path, it's one hundred fifty-six thousand, one hundred sixty. EIGRP's algorithm, DUAL, chooses the best one: the successor."
- SHOW: «fiber» row 1 "fiber" types; «LANs» the table title's "North's LANs" glows and North's LAN chip pulses (beginner
  S3: the destination is said); «sixteen» row 1's total "130,816"; «backup» row 2 "100 Mbps"; «sixty» its total
  "156,160"; «DUAL» a chip "DUAL" beside the table title; «successor» row 1 gets the tag "successor" ✓ and the fiber link
  flows.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «summary→summary1»; visual changes in l21/r1/visual-p1-*.md.

b2 SAY: "The successor goes in the routing table as a D route, with distance ninety and that metric. Now the real question: can the backup path be stored as a ready spare?"
- SHOW: «table» HQ's route card types `D 10.1.0.0/22 [90/130816]` (desktop bottom lane; phone the top lane, 25
  characters); «ninety» "90" gets a ring; «metric» "130816" gets a ring; «backup» row 2 glows; «spare» row 2 gets a "spare?"
  tag (amber).

b3 SAY: "DUAL only keeps a path as a ready backup if it can prove it's loop-free, and the proof is one check. Take the metric the neighbor at the far end reports for its own path to those LANs. EIGRP calls it the reported distance: a metric, not the administrative distance in the brackets. It must be less than HQ's current best total."
- SHOW: «ready→ready3» row 2's "spare?" tag pulses; «prove» a chip "loop-free?" beside the "spare?" tag; «check» the CheckCard draws with its rule typed "neighbor's
  reported distance < HQ's best total"; «reports» the TopoTable's third column header "neighbor reports" glows; «LANs→lans3»
  North's LAN chip pulses; «best» row 1's
  "130,816" glows; «less» the rule's "<" pulses.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «reported→reported3» «administrative→admin3»; visual changes in l21/r1/visual-p1-*.md.

b4 SAY: "Why does that prove anything? If the neighbor is closer to those LANs than HQ is, it can't be routing back through HQ, because a path through HQ would cost it more than HQ's own total."
- SHOW: «Why» the CheckCard's rule dims; «closer» two bars draw in the CheckCard: "North → LANs" (short) and "HQ → LANs"
  (long) (phone: the dimmed rule stays at y 590 and the bars draw at y 604–616 / 624–636, labels inside them, from x 40;
  they stay until b5's "?" line replaces them); «back» an arrow North → HQ → (the LANs) draws dashed on the map; «HQ#2→hq4b» it gets a neutral ✕; «cost» a two-line tag on an opaque
  `--surface` chip inside the triangle, "costs more than" / "HQ's total" (desktop centred (240, 262 / 286); phone centred
  (270, 206 / 230); the one-line tag didn't fit the triangle and crossed both HQ links); «total» the long bar glows and the rule returns to full.

b5 SAY: "So here's my question for you. North's reported distance, the same over either link, is one hundred twenty-eight thousand, two hundred fifty-six. And HQ's best total: one hundred thirty thousand, eight hundred sixteen. Does the backup pass?"
- SHOW: «question» a "your turn" chip in the top lane; «reported→reports5» row 2's third column types "128,256", and so does row 1's
  (the same neighbor reports the same distance over both links; SME MUST 2); «fifty-six» row 2's "128,256" pulses; «best»
  row 1 glows; «sixteen» its "130,816" pulses; «pass» the CheckCard shows "128,256 < 130,816 ?" with an amber "?".
  predict G3: `{ id: 'g3-feasible', q: 'North\'s reported distance is 128,256; HQ\'s best total is 130,816. Is the
  backup a feasible successor?', options: ['Yes: 128,256 is less than 130,816', 'No: the backup\'s own total, 156,160, is
  higher than the best', 'No: only paths with equal metrics can be backups'], answer: 0, reveal: 'The check compares the
  neighbor\'s reported distance with the best total, not the backup\'s total.' }`.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); cue words moved: reports5: «reports» → «reported»; new cues: «either→either5»; visual changes in l21/r1/visual-p1-*.md.

b6 SAY: "Yes. One hundred twenty-eight thousand is less than one hundred thirty thousand, so the backup is stored as the feasible successor. Notice the backup's own total, one hundred fifty-six thousand, didn't matter. If you compared the neighbor's reported distance with the best total, and ignored the backup's total, that's the check done right."
- SHOW: «Yes» the "?" becomes ✓; «less» "<" glows; «stored» row 2 glows; «feasible» row 2's tag becomes "feasible
  successor" (no amber; phone on its own line under row 2); «total» row 2's "156,160" gets an amber ring with "not part of
  the check"; «matter» the ring pulses; «compared» "128,256" and "130,816" glow together; «ignored» "156,160" dims to 40%;
  «right» ✓ (sfx chime on `right6`).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); visual changes in l21/r1/visual-p1-*.md.

b7 SAY: "Now cut the fiber. HQ switches to the backup at once, with no hellos to wait for, no asking its neighbors, and no recalculating. That's why EIGRP converges so fast. OSPF converges quickly too, but it has to rerun its calculation."
- SHOW: «cut» the fiber link goes `down` (red ✕; sfx buzz on `cut7`); «once» the twin link flows and the route card
  rewrites `D 10.1.0.0/22 [90/156160]` (amber); «hellos» a hello glyph gets a neutral ✕; «asking» a "?" bubble gets a
  neutral ✕; «recalculating» a gear gets a neutral ✕; «fast» a stopwatch "instant"; «OSPF» a small chip "OSPF" beside
  it; «rerun» it gains ": rerun SPF".

b8 SAY: "Now a path that fails. With the fiber back, say HQ also hears about North's LANs through South. South's reported distance is exactly HQ's best total, one hundred thirty thousand, eight hundred sixteen: equal, not less."
- SHOW: «fails» a chip "a path that fails" (top lane); «back» the fiber's ✕ clears and the route card returns to
  `[90/130816]`; «South» the path HQ → South → North traces (neutral) and the TopoTable gains row 3 "via South" with "—"
  in its "HQ's total" cell (the narration gives none); «reported→reports8» row 3's "neighbor reports" cell types "130,816";
  «equal» the CheckCard shows "130,816 < 130,816 ?" and "=" glows amber; «less» a neutral ✕ on "<" ("not less").
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); cue words moved: reports8: «reports» → «reported»; visual changes in l21/r1/visual-p1-*.md.

b9 SAY: "So South's path is stored, but not as a feasible successor. That doesn't mean it loops; the check just can't prove it doesn't, so DUAL won't bet on it. If the successor fails with no feasible successor ready, EIGRP has to ask its neighbors and recalculate first, which takes longer."
- SHOW: «stored» row 3 stays in the table; «feasible» its tag "not a feasible successor" (neutral; phone on its own line
  under row 3, ends x ≈ 312); «loops» the "loop-free?" chip shows "can't prove"; «bet» it gains "≠ loops" (teacher S3:
  failing the check doesn't mean it loops); «fails» the fiber flickers amber (a what-if); «ask» "?" query chips
  run from HQ to North and South (0.6 s); «recalculate» HQ's gear spins; «longer» a slow stopwatch "slower".

b10 SAY: "One more EIGRP feature: unequal-cost load balancing. Most protocols share traffic only across paths with exactly equal metrics: that's ECMP, from chapter one point six. EIGRP can also use unequal paths, with a setting called variance."
- SHOW: «unequal-cost» the CheckCard is replaced by a "load balancing" card in the same slot (phone: the TopoTable and
  the CheckCard fade to 0 and the card takes y 350–640: bars y 380–460, chips y 490 / 530, the sum lines y 570 / 606);
  «equal» two equal bars with "="; «ECMP» a chip "ECMP · 1.6"; «unequal» two unequal bars; «variance» a chip "variance".

b11 SAY: "With variance two, any loop-free path with a metric under two times the best is used too. Two times the best, one hundred thirty thousand, eight hundred sixteen, gives two hundred sixty-one thousand, six hundred thirty-two. The backup's one hundred fifty-six thousand is under that, so both links carry traffic, with more over the faster fiber."
- SHOW: «variance» the chip reads "variance 2"; «times» "2 × the best" types; «used» a tag "loop-free paths · used too";
  «sixteen» it reads "2 × 130,816"; «thirty-two» "= 261,632"; «under#2→under11» "156,160 < 261,632 ✓"; «both» both
  HQ–North links flow (two Pkt streams); «faster» the fiber's stream doubles (more packets).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); visual changes in l21/r1/visual-p1-*.md.

b12 PIN exam SAY: "On the exam: EIGRP is Cisco's advanced distance-vector IGP. Its metric uses bandwidth and delay, a feasible successor makes failover immediate, and its administrative distance is ninety."
- SHOW: the exam card (pin `at: 'top'`); the map and the table stay visible below.
- Motion: the twin link, the table rows typing on their numbers, the check, the bars, the failover, the failing path, the
  load-balancing bars. Longest quiet ≤ 11 words.
- Phone: `top` map with the twin link (16 units outward on HQ–North's left side; labels as in the Set), the TopoTable y
  350–560 (three rows ≤ 30 characters: "fiber 130,816 · 128,256", each tag on its own line), the CheckCard y 566–640; the
  route card in the top lane when named; from b10 the load-balancing card alone in y 350–640.

### 18 · bgp — BGP: between organizations (`bgp-as`, new; AsMap, MsgLadder)
Set from frame 1 (carries nothing over): AsMap (scene-level in np-2-1b.js): a small Brightwater hull with the clinic
triangle inside (desktop x 40–260, y 200–380, label "Brightwater · OSPF inside"; phone x 24–250, y 90–230) and empty
space for the internet's autonomous systems (desktop x 300–920, y 80–460; phone y 250–640). AS clouds are np-1-6 Dev
`cloud` shapes at **s 1.0 on both layouts** (116 × 60; v2, motion M23: at s 0.8 "AS 64510" didn't fit) with the "AS
645xx" number inside (19 / 800) and the role ("provider", "cloud company", "enterprise") UNDER each cloud (19 / 700, +50;
phone SHOULD 11). The MsgLadder (b2) opens over the AS map on an opaque card (desktop x 300–920, y 100–440; phone y
250–640); the policy card (b5) and the scrolling table card (b6) are opaque too.

b0 SAY: "OSPF and EIGRP route inside one organization. But the internet is tens of thousands of separate organizations' networks, and something has to route between them. That's BGP, the Border Gateway Protocol, the only EGP in use today."
- SHOW: «inside» the Brightwater hull glows with an "IGP" chip; «internet» the AS space fills with many small faint cloud
  outlines (≈ 30 as one `<use>` pattern, 0.8 s, the only mover); «thousands» a chip "tens of thousands"; «between» thin
  links flash between them; «BGP» a title chip "BGP · Border Gateway Protocol" (top lane); «only» it gains "· the only
  EGP".

b1 SAY: "Each independent network on the internet, an internet provider, a cloud company, a large enterprise, is an autonomous system, an AS, with its own AS number."
- SHOW: «independent» the faint outlines fade to 15% and four solid AS clouds draw (desktop at (400, 160), (640, 120),
  (840, 260), (620, 380); phone at (130, 330), (400, 330), (130, 520), (400, 520): 72–188 / 342–458 wide, clear),
  unlabelled; «provider» cloud 1's role "provider" types under it; «cloud→cloud1» cloud 2 "cloud company"; «enterprise»
  cloud 3 "enterprise"; «autonomous» all four ring; «AS#2→as1b» each gets its number inside: "AS 64500", "AS 64510", "AS
  64511", "AS 64501" (documentation numbers, on screen only, V2); «number» the numbers pulse.

b2 SAY: "BGP doesn't discover its neighbors the way OSPF does. An administrator names each peer by hand, and the two routers connect over TCP, port one seventy-nine. Unlike OSPF and EIGRP, BGP relies on TCP to deliver its messages reliably."
- SHOW: «discover» hello dots on one AS link get a neutral ✕ ("no hellos"); «names» a pencil writes a small config chip
  "peer: AS 64500" beside cloud 2; «hand» the chip glows; «TCP» the MsgLadder card opens (actors "AS 64510 router" / "AS
  64500 router"; rows typed in order: "SYN →", "← SYN-ACK", "ACK →", each with the port tag "179"); «seventy-nine» the
  three tags glow "TCP 179"; «deliver» a fourth row "BGP messages ⇄" draws; «reliably» it gets a ✓.

b3 SAY: "Over that session, each AS announces the address blocks it owns or can reach. A provider announces its customers' blocks, for example."
- SHOW: «session» the ladder card fades; «announces» block chips ("a block") leave each AS cloud toward its neighbors
  (0.8 s); «reach» more chips follow; «customers'» cloud 1 (provider) passes on a chip tagged "customer's block".

b4 SAY: "Each route carries its AS path: the list of AS numbers it has passed through, each one added on the way out. That's why BGP is called path vector. It also prevents loops. A router that sees its own AS number in a path rejects the route."
- SHOW (v2, SME MUST 1: an AS adds its own number when it SENDS a route, so the tag changes as the chip LEAVES each AS):
  «path» a route chip leaves AS 64511 with the path tag "64511"; «list» it arrives at AS 64510 still reading "64511";
  «passed» it leaves AS 64510 toward AS 64500 and the tag retypes "64510 64511" as it goes; «out» it arrives at AS 64500
  reading "64510 64511", and a small chip "+ own AS, on the way out" sits by AS 64510 for 2 s; «vector» a chip "path
  vector"; «loops» AS 64500 sends it on toward AS 64511 and the tag retypes "64500 64510 64511" as it leaves; «own» on
  arrival "64511" in its tag glows amber; «rejects» a neutral ✕ (blocked by design) and the chip fades.

b5 SAY: "BGP chooses between routes by policy, using attributes administrators can tune: prefer one provider over another, avoid a particular network, and, all else equal, the shortest AS path. The speed of links isn't part of it by default."
- SHOW: «policy» a policy card (opaque, desktop x 300–620, y 300–460; phone y 480–640) titled "policy"; «tune» a slider
  glyph; «provider» row 1 "prefer provider A"; «shortest» row 2 "prefer the shortest AS path"; «avoid» row 3 "avoid one
  network"; «speed» a speedometer glyph with a neutral ✕; «default» the text "link speed: not by default" appears whole.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); visual changes in l21/r1/visual-p1-*.md.

b6 SAY: "And it's built for scale. The full internet routing table holds about a million IPv4 prefixes. BGP is built to carry that many, and to change slowly and deliberately, not to converge in seconds."
- SHOW: «scale» the policy card fades and a tall opaque table card scrolls route rows upward (desktop x 640–900, y 80–460;
  phone the lower band); «million» a chip "≈ 1,000,000 IPv4 prefixes"; «carry» the scroll speeds up; «slowly» a slow dial
  turns; «seconds» a chip "not seconds" (amber: the contrast with OSPF and EIGRP).
- Motion: the clouds, the numbers, the ladder rows, the announcements, the path tag growing as it leaves each AS, the
  loop rejection, the policy rows, the scroll. Longest quiet ≤ 11 words.
- Phone: Brightwater's hull top-left (y 90–230), the four AS clouds in a 2 × 2 grid (y 280–600; each role label under its
  cloud, y +50), the ladder card / policy card / table card each in y 250–640 on an opaque card when shown; every AS
  number 19 / 800 inside its cloud.

### 19 · bgp-bw — Would Brightwater need BGP? (`bgp-brightwater`, new; R1Edge, AsMap, AdLadder)
Set from frame 1: R1Edge (floating's geometry: R1 with its "R1 · clinic file" tag, the ISP on the main line, the cable
modem + BackupISP on the backup line, the cloud), labelled "Brightwater today"; the AdLadder slot (v2, motion M8:
desktop `h` x 80–880 at **y 440**, `ticks: [0, 255]`, `arrowAt` (560, 500); lane 0 at y 406 holds eBGP 20, OSPF 110 and
iBGP 200 from their first frame, lane 1 at y 480 holds EIGRP 90 only; phone short `h` x 50–490 at **y 560**, the four
chips alternating above (y 526) and below (y 600)) empty. The what-if Brightwater outline (b1) is desktop x 150–450, y
120–388 (R1 inside; the modem and the providers stay outside it; lane 0's chips start at y 392); phone x 24–200, y
146–480 (the modem at (240, 330) stays outside), its label on two lines "Brightwater" / "AS 64496" above R1 at (100, 170)
/ (100, 192) (phone SHOULD 12).

b0 SAY: "So, would Brightwater ever run BGP? Today, no. It has one main provider and a backup line. A default route with a floating static backup is all it needs."
- SHOW: «Brightwater» the "Brightwater today" label glows; «no» a chip "no BGP today" (neutral); «main» the main line
  glows; «backup» the backup line glows; «floating» two chips on R1: "S* [1/0]" (solid) and "S* [250/0]" (ghost, 35%);
  «needs» both chips pulse ✓.

b1 SAY: "But say Brightwater grows. It gets its own block of public addresses and its own AS number, and connects to two providers. Now it runs BGP with both of them: external BGP, between autonomous systems."
- SHOW: «grows» an amber dashed frame "what if" draws; R1Edge's two lines stay, the two R1 chips fade, and a Brightwater
  cloud outline grows around R1 (a fresh outline, labels at full size); «block» a chip "own address block" inside it;
  «AS» the outline's label types "Brightwater · AS 64496" (phone two lines); «providers» the ISP and BackupISP become AS
  clouds "AS 64500" and "AS 64501" (CHECK at build: "AS 64501" at (700, 240), x 642–758, clears the modem and the
  internet cloud); «BGP→bgp1» a small "TCP 179" session tag on each of the two links; «external» a chip "eBGP" on both
  links.

b2 SAY: "It announces its block to both providers, so the internet can reach Brightwater through either one. And it chooses which provider carries its outbound traffic by policy, not by which link is faster."
- SHOW: «announces» the block chip leaves R1 up both links; «internet» it reaches the cloud through both providers; «either»
  two inbound Pkts arrive at R1, one through each provider; «outbound» an outbound Pkt waits at R1; «policy» a policy chip
  "prefer AS 64500" pops and the Pkt takes that provider; «faster» a speed glyph with a neutral ✕.

b3 SAY: "Inside the clinics, it's still OSPF. BGP carries the outside world's routes, and OSPF carries the clinics' own."
- SHOW: «Inside» a small clinic triangle (a fresh mini drawing, not a scaled ClinicRouters: three Dev routers s 0.45, no
  labels, the chip is its only text) draws inside the Brightwater outline, under R1 (desktop (200, 330); phone (100,
  440)); «OSPF» a chip "OSPF" on it; «outside» the "eBGP" chips glow; «own» the OSPF chip glows.

b4 SAY: "BGP between routers in different autonomous systems is external BGP, or eBGP, with an administrative distance of twenty. BGP between routers inside the same AS, spreading the outside routes across it, is internal BGP, or iBGP, with a distance of two hundred."
- SHOW: «different» the two edge links glow; «eBGP» their chips read "eBGP · AD 20"; «twenty» the AdLadder axis draws and a
  chip "eBGP 20" lands (lane 0); «inside» a ghost router outline (dashed) draws inside the Brightwater outline with a dashed
  line from R1 to it (desktop the ghost at (360, 320), its label "2nd BGP router" / "(if added)" centred under it at y 350 /
  372, the line's label "inside one AS" end-anchored at (318, 262); phone the ghost at (160, 330), unlabelled, and a
  top-lane chip "iBGP: R1 ↔ a 2nd BGP router, if added") (SME SHOULD 6: iBGP runs between BGP speakers, not to the OSPF
  clinics; no real router is invented); «spreading»
  route chips run along it; «iBGP» its chip "iBGP · AD 200"; «hundred» "iBGP 200" lands on the ladder (lane 0).

b5 SAY: "Why rank internal BGP so low? For destinations inside its own network, a router should trust the view of OSPF or EIGRP over a route that merely passed through BGP. Two hundred loses to one hundred ten and ninety."
- SHOW: «low» the "iBGP 200" chip turns amber; «destinations» the clinic mini map glows; «trust» chips "OSPF 110" (lane 0)
  and "EIGRP 90" (lane 1) land on the ladder (phone: they alternate below / above); «merely» the iBGP line dims; «loses»
  a chip "200 > 110 > 90" (desktop the top lane's left half; phone the top lane); «ninety» the 90 chip pulses.

b6 PIN exam SAY: "On the exam: BGP is the exterior gateway protocol between autonomous systems. It's path vector, it runs over TCP port one seventy-nine, and it chooses paths by policy. External BGP has a distance of twenty, internal BGP two hundred."
- SHOW: the exam card (pin `at: 'top'`); the drawing and the ladder stay visible below.
- Motion: one change per phrase on the R1Edge / Brightwater drawing; the ladder chips land on their numbers. Longest
  quiet ≤ 11 words.
- Phone: R1Edge phone geometry (y 90–360); the what-if outline around R1 (x 24–200, y 146–480); the clinic mini map at
  (100, 440) and the ghost router at (160, 330); the ladder at y 560 with its four chips alternating above (y 526) and
  below (y 600).

### 20 · final — Every way a route arrives (`final-2-1`, new; R1Edge mini, ClinicRouters `left`, AdLadder, LookAlikes)
Set from frame 1: two panels titled by their lab files (the R1 vs HQ decision). Desktop side by side: left x 40–440 "R1 ·
clinic file" with a compact R1Edge (R1, ISP, modem, BackupISP; Dev s 0.6) plus a short LAN stub "LAN" left of R1 (motion
S19: R1's G0/0 is the first C / L pair the learner read); right x 480–920 "HQ · North · South · three-clinic file" (38
characters ≈ 400 units) with ClinicRouters `left` shifted right (HQ (700, 120), North (560, 330), South (840, 330), s 0.7).
**Phone (v2, phone M20):** R1 panel y 70–280: R1 (90, 190) with its LAN stub at (40, 190), ISP (300, 120), modem (230,
240), BackupISP (420, 240), title "R1 · clinic file" at (40, 96); clinics panel y 290–640: `top` shifted +230 (HQ (270,
330), North / South (96 / 444, 516), names y 554, no LAN chips), title "three-clinic file" at (40, 316), left of HQ; no
separate chip band (every b0–b2 chip sits on a panel; CHECK the C / L / S* / O / ghost D / B chips at s 0.6). Every route
chip empty at first. The AdLadder (b3–b4) and the LookAlikes (b5–b7) replace the panels on their cues; the panels fade
**to 0** under them.

b0 SAY: "Let's put today together on Brightwater. Some routes appear by themselves: every interface that's up adds its network, and its own address."
- SHOW: «together» both panels' titles glow; «themselves» small "C" chips pop on every interface of both panels (0.1 s
  apart; R1's LAN stub included); «network» the "C" chips glow; «address» "L" chips pop beside them.

b1 SAY: "Some you type: R1's default route to the main provider, and the floating backup that waits at two fifty for the backhoe's next visit."
- SHOW: «type» a pencil glyph on the R1 panel; «default» an "S*" chip on R1's main line; «floating» a ghost "S* 250" chip
  on the backup line (35%, dashed); «fifty» "250" pulses; «backhoe's» the main line flickers amber once (a what-if).

b2 SAY: "And some the routers teach each other. OSPF across the three clinics, healing around a failed link by adding up cost. EIGRP would do the same job on an all-Cisco network, with a ready spare from DUAL. And BGP only arrives if Brightwater ever connects to two providers with its own addresses."
- SHOW: «teach» "O" chips pop on the three clinic links; «healing» HQ–South flashes red ✕ (the fault named: "a failed
  link") and the via-North path traces ok with "3"; «cost» the "3" pops then the link heals; «EIGRP» a ghost "D" chip
  (35%, dashed: a what-if) on HQ–North; «all-Cisco» it gains "Cisco only"; «spare» it gains "+ FS"; «BGP» a ghost "B"
  chip (dashed) at R1's edge; «providers» it gains "2 providers · own AS".

b3 SAY: "And the brackets in every learned route hold the same two things. The first, administrative distance, says how much the router trusts that kind of route. Here are today's, in one place, worth learning by heart."
- SHOW: «brackets» a chip "[AD / metric]" in the top lane; «first» its "AD" glows; «trusts» the panels fade to 0 and the
  AdLadder draws full width (desktop x 80–880 at y 300; phone `v` x 64, y 110–620); «place» the arrow "← lower = more
  trusted" types; «heart» the axis pulses once (teacher NICE: said as a memorize item).

b4 SAY: "Connected, zero. Static, one. External BGP, twenty. EIGRP, ninety. OSPF, one hundred ten. RIP, one twenty. External EIGRP, one seventy. Internal BGP, two hundred. And our floating static, two fifty. Lower is more trusted, and next class, you'll see exactly when it decides."
- SHOW: chips land one per word (desktop lanes in brackets): «Static» "static 1" (lane 0); «twenty» "eBGP 20" (lane 1;
  the tick NUMBERS fade as it lands, `tickNumO` 1 → 0 over 0.4 s, so no lane-1 chip covers "100" or "200": motion M8);
  «ninety» "EIGRP 90" (lane 0); «ten» "OSPF 110" (lane 1); «seventy» "EIGRP ext 170" (lane 0); «Internal» "iBGP 200"
  (lane 1); «fifty» "floating 250" (lane 0, amber outline: it's a static route given a higher number on purpose);
  «Lower» the arrow glows (`arrowHi`); «decides» a tag "next class: route selection" at the ladder's right end.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «connected→connected4» «zero→zero4» «external→ebgp4» «eigrp→eigrp4» «ospf→ospf4» «rip→rip4» «twenty#2→onetwenty4» «external#2→exteigrp4» «floating→floating4»; visual changes in l21/r1/visual-p1-*.md.

b5 SAY: "Before we finish, the look-alikes that cost points. IGP versus EGP: inside one organization, or between organizations. Link state versus distance vector: a full map of your own, or your neighbors' summaries."
- SHOW: the ladder fades and LookAlikes (np-1-7 `cards`: desktop 2 columns (cards 420 × 60, one sub line ≤ 37
  characters), phone one column, cards 1–3 on page 1, 4–5 on page 2) draw empty; «look-alikes» the heading "Look-alikes
  that cost points"; «IGP» card 1 "IGP ↔ EGP"; «between» its sub "inside one org ↔ between orgs"; «Link» card 2 "link state
  ↔ distance vector"; «map» its sub types "own full map ↔"; «summaries» it finishes "neighbors' summaries".

b6 SAY: "OSPF versus EIGRP: open standard, link state and cost; or Cisco, advanced distance vector, bandwidth and delay. And external versus internal BGP: between autonomous systems at twenty, or inside one at two hundred."
- SHOW (v2, motion M11: card 3's old sub was ≈ 575 units on a 388-unit line): «OSPF» card 3's title types "OSPF · cost
  ↔"; «cost» its sub types "open, link state ↔"; «delay» the title finishes "EIGRP · bw + delay" and the sub finishes
  "Cisco, advanced DV" (title "OSPF · cost ↔ EIGRP · bw + delay", sub "open, link state ↔ Cisco, advanced DV", 37);
  «external» card 4 "eBGP ↔ iBGP" (phone: page 2 opens); «twenty» its sub types "between ASes · 20 ↔"; «hundred» it
  finishes "inside one · 200" (36 characters: lint it).

b7 SAY: "And a default route versus a floating static: the default route catches everything with no more specific match, and a floating static is a backup that stays hidden until the main route disappears. R1's floating static is a default route too."
- SHOW: «default» card 5 "default ↔ floating static"; «catches» its left term glows; «specific» its sub types
  "catches the rest ↔"; «hidden» it finishes "hidden backup" (one sub line, 32 characters); «disappears» the card's right
  term glows; «too» the card's two terms glow together; «R1's» a chip "R1: both" (an "S* 250" glyph) on the card.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); visual changes in l21/r1/visual-p1-*.md.
- Motion: one chip per phrase on the panels; the ladder chips one per word; the cards one per pair. Longest quiet ≤ 11
  words.
- Phone: the two panels stacked (R1 y 70–280, clinics y 290–640), chips ≥ 19 units; the vertical ladder (b3–b4: 7 chips
  start-anchored at x 88, values 1 / 20 / 90 / 110 / 170 / 200 / 250 at y 112 / 150 / 290 / 330 / 450 / 510 / 610 — 38+
  apart; its numbers sit left of the axis and stay); LookAlikes `cards` phone pages (3 + 2).

### 21 · next1 — Part one, done (`part-map` closing)
visual: `CHAPTER_2_1_MAP`, current 0, doneCues ['d1' … 'd6'], moveCue 'move', nextItemCues ['n1' … 'n4'].

b0 SAY: "Here's the map again. Today: reading a route, static and floating static routes, how routers share routes, OSPF, EIGRP and BGP. All done."
- SHOW: «map→here» the cards; done ticks on «route→d1», «floating→d2», «share→d3», «OSPF→d4», «EIGRP→d5», «BGP→d6»; «done→done0»
  chime.

b1 SAY: "Next class: how a router chooses when several routes match, translating private addresses to share a public one, routing several networks over one cable, and two routers sharing one gateway."
- SHOW: «Next→move» "You are here" moves to Part 2 (phone: Part 1 folds, Part 2 opens); its topics light: «chooses→n1»
  "Choosing a route"; «translating→n2» "NAT and PAT"; «public→public1» it pulses once; «cable→n3» "Router on a stick"; «gateway→n4» "Sharing the gateway
  (FHRP)" (item order = teaching order, v1.1).
- Motion: a tick per topic, the move, a light per next topic. Longest quiet ≤ 9 words.
- Phone: Part 1's card folds and Part 2's opens on "Next"; its four topics fit one per line.

### 22 · homework1 — Homework (`class-plan` homework + `labPanel`, Lab 26)
rowCues: ['p', 'l26', 'next']; previewRows: true; sub: { d: 'About 2 hours · 2 evenings', p: 'About 2 hours · 2
evenings' }, subCue 'evenings0'; pagesDesc: [['Evening 1 · about 55 min', 'fiftyfive0'], ['p1 route line', 'line0'], ['p4
cost', 'cost0'], ['p5 the check', 'check0'], ['VRF, IS-IS: names', 'wait0']]; lineCues { l26: { desc: 'd26', opens: 'o26'
} }; labDesc { 'ch2-1-let-the-routers-talk': 'Evening 2 · OSPF, the clinics' } (29 characters); rowPulse { talk1: 'l26',
twentyfive1: 'l26', step3: 'l26', inst3: 'l26', vrf0: 'p', isis0: 'p' }; labPanel { lab: 'ch2-1-let-the-routers-talk', title: "What you'll do in
Lab 26", titleCue: 'read2', outlineCue: 'slowly0', items: [["1 · HQ's hand-typed routes", 'tbl2'], ['2 · OSPF: IDs and
wildcards', 'wild2'], ['3 · Static and O side by side', 'side2'], ['4 · Remove the static routes', 'rm2'], ['5 · Cut
HQ–South: [110/3]', 'cut2'], ['6 · Steer with cost 10', 'steer2']], notes: [['Step 3: longest prefix, not AD',
'specific3', 'inst3'], ['step 1: save as …2-1-ospf.pkt', 'saves3']] }. The items now carry Lab 26's own step numbers
(SME SHOULD 7, phone SHOULD 3: step 4 "Retire the static routes" was missing, so the cut and the cost were numbered 4
and 5); note 1's slot appears on «answer» and its text types on «specific»; note 2 says the save happens at step 1
(phone SHOULD 2: Lab 26 saves a copy BEFORE anything else). Every item and note ≤ 30 characters (the phone column ≈ 350
units). Rows: "Read pages 1–6", Lab 26 (its "~55 min · Evening 2 · OSPF, the clinics" and "opens brightwater-1-8-golden.pkt"
lines), "Next class: video part 2" ("Choosing, translating, sharing"). Geometry: the 1.4 homework1 geometry (desktop rows y
116–332 (3 × 72), panel title y 362, two columns × 4 slots at a 36 pitch, last baseline 496: the 6 items + 2 notes fill
the 8 slots; phone rows from y 118 (80 each), no panel title, 6 items at 34 + 2 notes at 30 from y 398 (teach.js's
labPanel phone start), the last note at y 628). The pages description is laid out by teach.js `pagesFit` (no part broken
across lines): desktop one line (85 characters ≤ 86); phone three lines "Evening 1 · about 55 min" / "p1 route line · p4
cost · p5 the check" / "VRF, IS-IS: names", so the pages row grows by 21 and the "Next class" row gives 16 back (CHECK at
build: the last note's baseline ≤ 640, ≈ 633). Evenings: evening 1 = pages 1–6 ≈ 55 min (3,342 of the chapter's 5,795
words × 95 min); evening 2 = Lab 26, 55 min; ≈ 110 min = "about two hours".

b0 SAY: "That's today's class. Your homework is about two hours, so split it over two evenings. Evening one: read pages one to six, about fifty-five minutes. The route line, the cost sums, and the feasibility check are all there to study slowly. Page one's short note on VRF, one router keeping several separate routing tables, and page three's mention of IS-IS, another link-state protocol, used by big providers. For those two, the names are enough; the detail can wait."
- SHOW: «class» the rows' frame (all rows at 35%); «hours» the sub types "About 2 hours"; «evenings→evenings0» it finishes
  "· 2 evenings"; «six→p» the pages row lights; «fifty-five→fiftyfive0» its description types "Evening 1 · about 55 min";
  «line→line0» "· p1 route line"; «cost→cost0» "· p4 cost"; «check→check0» "· p5 the check"; «slowly→slowly0» the panel's
  outline draws (empty) under the rows; «VRF» the pages row pulses (rowPulse); «IS-IS→isis0» it pulses again; «wait→wait0» "· VRF,
  IS-IS: names" types (teacher S12: what can wait, said).
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); new cues: «tables→tables0» «providers→providers0»; visual changes in l21/r1/visual-p1-*.md.

b1 SAY: "Evening two is Lab twenty-six, Let the Routers Talk, about fifty-five minutes. It opens the golden file, your three-clinic model, saved at the end of Lab twenty-five."
- SHOW: «twenty-six→l26» the Lab 26 row lights; «Talk→talk1» it pulses; «fifty-five→d26» its "~55 min · Evening 2 · OSPF,
  the clinics" line types; «golden→o26» "opens brightwater-1-8-golden.pkt" types; «twenty-five→twentyfive1» the row pulses.

b2 SAY: "You'll read HQ's hand-typed routes, turn on OSPF with router IDs and wildcard masks, and see static and OSPF routes side by side, then remove the statics. Then you'll cut the link from HQ to South, watch the route become one hundred ten slash three, and steer traffic with cost."
- SHOW: «read→read2» (desktop) the panel's title "What you'll do in Lab 26" types; items type on their words:
  «hand-typed→tbl2» item 1; «wildcard→wild2» item 2; «side→side2» item 3; «remove→rm2» item 4; «cut→cut2» item 5;
  «become» item 5 pulses; «three» item 5's "[110/3]" glows; «steer→steer2» item 6.

b3 SAY: "One step there asks which of two routes HQ uses: a static slash twenty-four, or an OSPF slash thirty-two. The answer is the OSPF one: a slash thirty-two is the more specific prefix, and the most specific match is checked before distance. If that feels strange, good: that's exactly where next class starts. Lab twenty-six's first step saves a copy under a new name, so your golden file stays as it was."
- SHOW (teacher M1: the wrong instinct named before Lab 26 step 3 asks it): «step→step3» the Lab 26 row pulses; «static»
  item 3 glows; «thirty-two» item 3 pulses; «answer→inst3» the row pulses again and note 1's empty slot appears
  (dashed); «distance→beats3» item 3's "Static" side glows amber for 1 s (the trap); «prefix» item 3 glows (not amber); «specific→specific3»
  note 1 types "Step 3: longest prefix, not AD"; «saves→saves3» note 2 types "step 1: save as
  …2-1-ospf.pkt"; «golden→golden3» the Lab 26 row's "opens brightwater-1-8-golden.pkt" glows; «was» the panel glows.
- R1 (panel round 1, 2026-12-20): SAY rewritten (scratchpad l21/r1/narration-p1.md); cue words moved: inst3: «instinct» → «answer»; beats3: «beats» → «distance»; new cues: «strange→strange3»; visual changes in l21/r1/visual-p1-*.md.

b4 SAY: "Next class picks up exactly where this one stops: when several routes match, which one wins. I'll see you there."
- SHOW (teacher S5: the four topics aren't listed a fourth time): «Next→next» the "Next class: video part 2" row lights;
  «match» its description "Choosing, translating, sharing" glows; «wins» its first word "Choosing" pulses; «there» the
  row pulses.
- Motion: the rows light, the pages description types in five parts, the panel's items type on their words. Longest
  quiet ≤ 11 words.
- Phone: rows from y 118 (the pages row grows to hold its three description lines), the panel from y 398 (no title; 6
  items at a 34 pitch, the 2 notes at 30); the "opens" line inside the Lab 26 row (80 tall).

---

## Class plan rows
Learning path: the 2.1 `PATHS` entry in "Shared sections" (video 1 → pages 1–6 → Lab 26 → video 2 → pages 7–11 → Lab
27 → Lab 28 → quiz). All rows come from `classPlan()`.
- **Intro (plan scene):** all eight rows, each lit on the word that says it, labs described by `LAB_DESC_2_1`: "Class:
  video part 1" (today, highlighted) · "Read pages 1–6" · **Lab 26: Let the Routers Talk** (~55 min · OSPF across the
  clinics · opens brightwater-1-8-golden.pkt, which Lab 25 saved: spoken "the golden file you saved at the end of Lab
  twenty-five") · "Class: video part 2" · "Read pages 7–11" · **Lab 27: Two Doors to the Internet** (~50 min · Backup line:
  floating + PAT · opens brightwater-1-8-dualstack.pkt from Lab 23) · **Lab 28: One Cable, Two Routers** (~65 min · Router
  on a stick + HSRP · opens brightwater-1-7-vlsm.pkt from Lab 21) · Chapter quiz. Labs 27 and 28's start files are on
  screen in Part 1's intro and spoken in Part 2's homework (where they are homework).
- **Homework (homework1):** "Read pages 1–6" (sub "About 2 hours · 2 evenings"; pagesDesc "Evening 1 · about 55 min · p1
  route line · p4 cost · p5 feasibility check") → **Lab 26: Let the Routers Talk** ("~55 min · Evening 2 · OSPF, the
  clinics", "opens brightwater-1-8-golden.pkt", spoken with Lab 25 as the file's maker) → "Next class: video part 2"
  ("Choosing, translating, sharing"). The labPanel "What you'll do in Lab 26" lists its six steps by the lab's own numbers (1
  HQ's hand-typed routes, 2 IDs + wildcards, 3 static and O side by side, 4 remove the static routes, 5 the cut →
  [110/3], 6 cost 10) and two notes: "Step 3: longest prefix, not AD" (the wrong instinct named, teacher M1; alignment
  item 3) and "step 1: save as …2-1-ospf.pkt" (the lab saves a copy first). No "no Packet Tracer" line is needed: tonight's homework includes a lab.
- **Lab pointers inside class** (short; the lab explains its own steps): Lab 26 at plan b0–b1 (rows), heal b6 (spoken:
  "That's the last step of Lab twenty-six"; LabStrip "Lab 26 · cut a link, then steer with cost", sub "homework · opens
  brightwater-1-8-golden.pkt"), map b2 ("→ Lab 26" tag on the OSPF item), homework1 b1–b3. Lab 27 at plan b2 and floating
  b5 (spoken "You'll build exactly this in Lab twenty-seven, after next class"; LabStrip "Lab 27 · a backup line that takes
  over by itself", sub "after next class · opens brightwater-1-8-dualstack.pkt"). Lab 28 at plan b2 only. Earlier labs recalled by
  number where their work is on screen: Lab 5 (R1's default route), Lab 15 (the backup line's cabling), Lab 18 (HQ's static route, the branches' defaults),
  Lab 20 (R1's table), Lab 25 (the golden file). All LabStrips sit in the code-default band (desktop y 452, phone y 576).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** route-line b2 → b3 (≈ 7 min): "They measure two different things. What would you guess each one is?" → "The first,
  one hundred ten, is the administrative distance… The second, two, is the metric… If you guessed that one is about the
  source and one is about the path, that's exactly the right split." (the series plan's ~5 min predict; QUIZ 2's idea).
- **G2** heal b0 → b1 (≈ 20 min): "Someone shuts down the link between HQ and South. What does HQ's route to South's LAN
  become? Look at the costs on the map." → "Here's the answer… the only path left is through North. Cost three." and b2
  "If you added up the costs along the only path left, that's exactly how OSPF does it." (the series plan's ~10 min
  predict; QUIZ 7; the cold open's payoff).
- **G3** dual b5 → b6 (≈ 28 min): "North's reported distance, the same over either link, is… Does the backup pass?" → "Yes… If you compared the
  neighbor's reported distance with the best total, and ignored the backup's total, that's the check done right." (the series
  plan's ~15 min predict; CHECK eigrp 1's idea; the trap answer "the backup's own total is higher" is option 2).
- The three praise lines are worded differently (the right split, how OSPF does it, the check done right). Each
  `predict` object is in its beat's SHOW; with pauses off the next beat answers it aloud and on screen (G1 the labels
  under 110 and 2; G2 the route card's [110/3] and the trace; G3 the CheckCard's ✓).
- **Rhetorical questions answered in the same beat** (not guesses): open b0 ("what happens when one of those links
  fails?" → the rest of the open), static b5 ("Why type routes at all?"), cost b2 ("So what does a gigabit link cost?"),
  cost b7 ("Why slash thirty-two…?"), dual b2 ("can the backup path be stored as a ready spare?" → b3–b6), dual b4 ("Why
  does that prove anything?"), bgp-bw b0 ("would Brightwater ever run BGP? Today, no."), bgp-bw b5 ("Why rank internal BGP
  so low?").
- **Check-ins before big steps:** map b2 (what the exam asks), ospf b0 (the spoken half-time point at 45% of the words:
  "We're coming up on the halfway point of today's class, and this is the big one"), cost b5 ("Now add up…"), dual b0
  ("Here's EIGRP's best trick").
- **Teacher voice, first person:** table b3 ("it's the one people forget most"), route-line b2 ("Here's my question for
  you"), table b4 ("Here's a picture to keep"), route-line b0 ("I'll show you why when we add up cost"), eigrp b4 ("You
  won't calculate one on the exam"), homework1 b3 ("Your instinct will say the static"), homework1 b4 ("I'll see you
  there").
- **The mix-up or wrong instinct named first:** sources b0 (R1 and HQ are two different routers in two lab files),
  sources b4 ("Careful with D: it doesn't stand for distance"), route-line b0 (the lab shows /32, the book's line /24),
  route-line b3–b4 (AD vs metric: sources vs paths), static b2 (AD 1 means trusted over any routing protocol "for the
  same prefix", not "best"), homework1 b3 (the AD-first instinct Lab 26 step 3 tests: "Your instinct will say the
  static… But distance only compares the same prefix"), ospf b4 (the OSPF DR vs the acronym list's DR, disaster
  recovery), dual b9 (failing the check doesn't mean it loops), static b7 (a static route can vanish, but never finds a
  new path), heal b3 (inside the brackets, only the metric changed),
  floating b6–b7 (the twist: a route stays while its interface is up), dynamic b6 ("the trade-off people forget": routing
  protocols add traffic), families b6 (directions can be wrong for a long time), ospf b3 (the 40 s wait is for a QUIET
  neighbor; heal b1 says a downed interface is known at once), cost b2 (a gigabit link costs the same as 100 Mbps), cost
  b7 (the /32 in the lab vs the page's /24), dual b6 (the backup's own total doesn't matter), dual b8 (equal is not less),
  bgp b2 (BGP doesn't discover neighbors), bgp b5 (link speed isn't part of it), bgp-bw b5 (iBGP ranks below the IGPs on
  purpose), final b5–b7 (five look-alikes, each contrast spoken).
- **What to memorize, said with an aid:** the route line's six parts (route-line b6: "Six parts, one sentence"), the
  OSPF order (ospf b9: "Neighbors, LSAs, the shared map, then the calculation. Keep that order"), the cost formula (cost
  b1), each protocol's three-word identity (final b6: "open standard, link state and cost; or Cisco, advanced distance
  vector, bandwidth and delay"), the ADs in order (final b4, one per word, on one ladder), the six exam pins. **What can
  wait, said aloud:** map b2 ("This objective asks you to explain these, not configure them"), eigrp b4 ("You won't
  calculate one on the exam"), route-line b4 / table b3 (the full route-selection rules: "next class"), homework1 b0
  (VRF and IS-IS: "know what they are; the detail can wait"). The ADs in order are said as a memorize item in final b3
  ("worth learning by heart").

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz or the page checks)
1. A router shows `S 10.9.0.0/16 [1/0] via 10.0.0.2`. Where did the route come from, and what do the 1 and the 0 mean?
   → an administrator typed it (static); AD 1, metric 0 (rewatch: static, route-line).
2. A backup default route with distance 200 is configured, but it isn't in the routing table. The main default route
   (distance 1) is there. Why, and when will the backup appear? → same prefix, the lower AD wins; it appears only when
   the main route is removed, usually when its exit interface goes down (rewatch: floating).
3. HQ–North costs 1, North–South 1, HQ–South has been raised to 5, and South's LAN costs 1. What is HQ's metric to South's
   LAN, and which neighbor does it use? → 3, through North (the direct path is 6) (rewatch: cost, heal).
4. An EIGRP router's best total to a network is 50,000. Neighbor X reports its own metric to it, its reported distance, as 48,000;
   neighbor Y reports 52,000. Which can be a feasible successor? → X only: 48,000 < 50,000 (rewatch: dual).
5. Brightwater gets its own address block and two providers, and runs BGP with both. Should HQ, North and South switch
   from OSPF to BGP? → No: BGP (eBGP) carries the outside world's routes; OSPF keeps carrying the clinics' own (and iBGP's
   distance of 200 ranks below OSPF's 110 on purpose) (rewatch: bgp-bw).

## Lessons applied (docs/video-review-panel.md and the 1.3–1.8 Review logs, up front)
| Finding | How this plan handles it |
|---|---|
| **1.8 · order of operations or a rule stated loosely** (the most common round-1 finding) | Every rule is worded as the chapter words it: AD "ranks route sources offering the same prefix", the metric "ranks paths within one protocol" (route-line b4, the compare table's wording); "best matching = the most specific entry that contains the destination: the longest prefix", and "next class puts them in order, with the most specific prefix checked first" (table b3, route-line b4) — never "lower AD wins" without "same prefix" (floating b3 says "Both routes are for exactly the same prefix… so the distance decides"); a static route "is removed only when the router can tell its path is gone, usually because the exit interface went down" (floating b6, the page's own sentence); the default route is used "only when nothing more specific matches" (static b3); OSPF's order neighbors → LSAs → database → SPF (ospf b1–b7, spoken as a list in b9); the dead interval is for a neighbor that goes quiet, a downed interface is known at once (ospf b3, heal b1); the feasibility check is the neighbor's reported distance (its own metric, never bare "distance") < the best total, strictly (dual b3, b8 "equal… not less"); BGP's peers are configured, THEN announcements, THEN the path, THEN policy (bgp b2–b5) |
| 1.8 · phone names for every feature | Every chip has its text on both layouts (route codes, AD values, cost chips, "feasible successor", "eBGP · AD 20"); no icon stands alone for a named feature; RouteLine's phone form gives every field its own labelled row |
| 1.8 · said before shown / shown before said | Every cue sits on the word that names its thing; the cold open's [110/3] is drawn on "new" (open b3) and explained in heal; the AD chips in final land one per spoken number; nothing is pre-drawn to fill a still frame (the Set lists what is there from frame 1) |
| 1.8 · text tables where a picture was promised | The route sources are a real IOS table being typed (sources), the comparisons are drawn (the cost sums as "+1" chips on the links, the EIGRP check as two bars, BGP's loop rule as a path tag coming home, the ADs as a ladder); the protocol-comparison table on page 6 is spoken as look-alike pairs (final b5–b7), not shown as a grid |
| 1.7 · stale state between examples | Each scene's Set says what carries over; per-beat resets are stated (open b3 "everything resets", ospf b3's countdown resets, heal b4's route card returns to normal, dual b8 "with the fiber back", the AdLadder chips cleared between floating, eigrp and bgp-bw: each scene builds its own) |
| 1.7 · exam traps worded loosely | "A static route has administrative distance one, so for the same prefix, the router trusts it over any routing protocol" (static b2, v2: the "same prefix" condition the AD-first trap needs; not "trusted most": connected is 0, Part 2), and homework1 b3 names the instinct Lab 26 step 3 tests ("Your instinct will say the static… But distance only compares the same prefix"); "a static route never adapts: it can vanish when its own link goes down, but it never finds a new path" (static b7); "inside the brackets, only the metric changed" (heal b3); "EIGRP… almost only on Cisco" (the page's hedge); "In the lab, each clinic's LAN is a loopback" before the /32; "usually within seconds" (OSPF convergence); "about a million" (BGP); the metric ordering "for the first three, a lower metric means a better path" (not BGP) |
| 1.7 · text typed on a beat's last word; a placeholder that appears before its words | Conventions: ≥ 0.6 s left after a typing cue or the text appears whole (bgp b5 «default», open b2 «dark»); nothing is drawn early to cure a still frame |
| 1.6 · a count never worked out on screen | Every sum is built on its words ("+1" per spoken "one", cost b5; "10 + 1 = 11", heal b5; "2 × 130,816 = 261,632", dual b11; "100 ÷ 1,000 = 0.1", cost b2); the "four addresses" of 0.0.0.3 are four tiles (areas b4) |
| 1.6 · a fix that stops short of the claim | The floating static's limit is shown (the dead router behind a working modem, floating b7) and its fix (IP SLA, b8); OSPF's steering doesn't claim both directions (heal b6: "each direction is decided separately") |
| 1.5 · red for success; colours meaning two things | Red only for the named faults (Conventions); no protocol colours (codes and labels only); amber for changes, what-ifs and look-alikes; the EIGRP-instead frame and the BGP-if-it-grew frame are amber dashed what-ifs, never drawn as real Brightwater |
| 1.4 · a payoff as a typed text card | The payoffs happen on the map: the reroute and [110/3] (heal), the float (floating b4), the instant switchover (dual b7); the only text-led beats are the six narrated exam pins and route-line b6's one-line sentence card |
| 1.4 · a story chip that invites the wrong answer | The "Why did 2 become 3?" chip is on screen only at the end of the open and in heal b3; the backhoe chip only in floating b0 |
| 1.4 · analogies as text tables | The sorting office (table b4–b6) and the directions / road map (families b5–b6) are drawn, each mapped part chip on its word, with "where it breaks" drawn |
| 1.4 · homework not split into evenings; a title that reuses a lab name | "About two hours, so split it over two evenings" (homework1 b0); the title "How Routers Learn Routes" is no lab's name |
| 1.3 · facts that disagree between the video, the chapter and the labs | One addresses table from the labs; R1 and HQ kept apart (two lab files); the /24 vs /32 difference explained (cost b7); alignment items 1–11 (both parts, one list) give every other mismatch found, with exact replacement text |
| 1.3 · lab detail delivered in class | Lab 26 is named with its purpose and file; its steps are listed only in the homework panel; its Packet Tracer quirks (Fast Forward Time, "| include") are left to the lab |
| 1.3 · terms used before they're taught; a forward reference left hanging | Defined on first use: routing table / prefix / next hop / exit interface (table b1), connected / local (sources b1), static / default (static b0, b3), AD (route-line b3), metric (route-line b3), floating static (floating b4), dynamic routing protocol (dynamic b0), neighbor / hello (dynamic b1), convergence (dynamic b5), IGP / EGP (families b0), distance vector / link state / path vector (families b1–b4), autonomous system (families b4, bgp b1), router ID (ospf b1), DR / BDR (ospf b4), LSA (ospf b5), LSDB (ospf b6), SPF (ospf b7), area / ABR (areas b0–b1), wildcard (areas b3), successor (dual b1), feasible successor (dual b6), variance (dual b10), peer (bgp b2), AS path (bgp b4), eBGP / iBGP (bgp-bw b4). "Next class" references (table b3, route-line b4, floating b5, final b4) are all met by Part 2's route selection and Lab 27 |
| 1.3 · no praise after a think-moment; no half-time point | G1–G3 each praise the method in a different wording; the half-time point is spoken at ospf b0 (45% of the words) |
| 1.3 · spoken numbers split across subtitles | Numbers are words in SAY; the real phraseChunks over every SAY: 0 over budget, 0 numbers split (Motion plan check) |
| 1.1 round 2 · a cue key reused in a scene | Checked by script: 0 duplicate keys, 0 missing cues in 149 beats (v2 re-run) |

## Motion plan check (counted, not estimated)
Method: scratchpad l21/p1/plancheck.py (the 1.8 checker, word + beat keys, half-time marker on `ospf`): every cue
word's position in its SAY (first occurrence, or #n, using `normWord`), whether it is found, duplicate keys per scene,
cue order, and the longest run of spoken words with no new event across each scene (beat tails joined to the next
beat's head; pins excluded; a scene's set counts as the first event). Target: **≤ 11 spoken words between new on-screen
events** (≈ 4.3 s at 152 wpm; under the 6 s stillness gate with margin). **v2 result (re-run after every review fix): every cue word found in its own
beat, 0 duplicate keys, 0 problems, longest run ≤ 11 words in every scene; 5,669 words (v3), 149 beats (6 narrated exam
pins), 22 scenes; 2,568 words (45%) precede `ospf`, so "coming up on the halfway point" is honest.** The v2 edits first
left 10 runs of 12–19 words (sources b2, route-line b0, static b3–b4 and b7, ospf b0–b1 and b4, dual b2–b3, homework1
b0 and b3); each got a named event on a spoken word (scratchpad l21/p1v2/f1.py). v1: 5,304 words, 2,407 before `ospf`. The first runs found 53 runs of 12–21 words, 7 missing cues and 10 out-of-order cues; each now has a named event on
a spoken term (scripts f1–f6.py in the same folder). Subtitles: the real `phraseChunks` (extracted unchanged from LessonAnims.js lines 96–190
into l21/p1/pc.mjs; checked with l21/p1/chunks.mjs) on every SAY at phone 8 / 72 and desktop 9 / 90: **0 chunks over
budget, longest phone chunk 71 characters, 0 spoken numbers split.**

| scene | beats | words | longest run | scene | beats | words | longest run |
|---|---|---|---|---|---|---|---|
| open | 5 | 189 | 9 | ospf | 10 | 466 | 11 |
| title | 1 | 20 | 6 | cost | 8 | 293 | 11 |
| map | 3 | 112 | 8 | heal | 7 | 270 | 11 |
| plan | 3 | 93 | 9 | areas | 8 | 293 | 11 |
| table | 7 | 249 | 11 | eigrp | 6 | 218 | 10 |
| sources | 6 | 281 | 10 | dual | 13 | 530 | 11 |
| route-line | 8 | 316 | 11 | bgp | 7 | 241 | 9 |
| static | 9 | 368 | 11 | bgp-bw | 7 | 235 | 10 |
| floating | 10 | 352 | 10 | final | 8 | 281 | 11 |
| dynamic | 7 | 217 | 10 | next1 | 2 | 53 | 6 |
| families | 9 | 371 | 11 | homework1 | 5 | 221 | 11 |
| | | | | **total** | **149** | **5,669** | ≈ 37 min at 152 wpm |

Continuous motion that also covers runs (not counted by the script, so not relied on): the hello dots (dynamic, ospf,
eigrp), flowing links (dual), Pkt runs, the countdown (ospf b3), the scrolling BGP table (bgp b6), the class-plan's
moving bar. Other motion rules: one main mover per beat; each scene's set drawn from its first frame; in-scene stage
changes fire on the beat's first cue word (static b3 and b4, table b4, families b5 and b7, floating b7, areas b2, final b3
and b5); every transition dissolves except the three match cuts (static → floating, cost → heal, eigrp → dual); no
camera moves; never a ✕ and a ✓ on one object at once (heal b4 clears the link's ✕ before "FULL ✓"; dual b8 clears the
fiber's ✕ before the new path).

**Number checks (Python `ipaddress` and arithmetic, scratchpad l21/p1/checks.py; every address, prefix, cost, metric,
wildcard, AD and width in a beat, the ready check and the quiz map; all PASS):** the three /30 links hold exactly
.1/.2 (172.16.1.0, 172.16.2.0, 172.16.3.0) and so do 203.0.113.0/30 and 192.0.2.0/30 · 10.2.0.1 ∈ 10.2.0.0/24; North's
10.1.0–3.1 ∈ 10.1.0.0/22 and 10.1.4.x ∉ · 10.2.0.1/32 ⊂ 10.2.0.0/24 and longer (Lab 26 step 3) · wildcards /30 →
0.0.0.3, /24 → 0.0.0.255, /27 → 0.0.0.31 (255 − 224), /22 → 0.0.3.255 (255 − 252); 0.0.0.3 on 172.16.1.0 = .0–.3; 3 =
00000011 · OSPF costs: reference 100 → 10 Mbps 10, 100 Mbps 1, 1 Gbps 1 (0.1 → minimum 1); reference 10 Gbps → 1 Gbps 10,
10 Gbps 1; direct 1 + 1 = 2, through North 1 + 1 + 1 = 3; cost 10 → 10 + 1 = 11 > 3; South → HQ still 2 · EIGRP (256 ×
(10⁷ ÷ slowest kbps + Σ delay µs ÷ 10)): fiber 256 × 511 = 130,816; 100 Mbps 256 × 610 = 156,160; North's loopback 256 ×
501 = 128,256 < 130,816 → feasible successor; South's 130,816 = not less → fails (V3); variance 2: 261,632 > 156,160 ·
ADs spoken in increasing order 1 < 20 < 90 < 110 < 170 < 200 < 250 · AS 64496/64500/64501/64510/64511 ∈ RFC 5398's
64496–64511 · AdLadder desktop positions (83, 143, 362, 425, 613, 707, 864) and lanes (no overlap); phone y 112 … 610,
≥ 38 apart · every phone route line ≤ 36 characters (≤ 410 units), every `split` line ≤ 25 characters, the RouteLine 66
characters × 12.6 = 832 units at mono 21, the IOS rows ≤ 62 characters (707 units) · labDesc ≤ 30 characters, labPanel
items ≤ 30, the chapter label 21, Part 2's phone card line 38 (≈ 397 units) · 00:04:11 = 4 min 11 s · pages 1–6 = 3,342
of 5,795 words × 95 min = 54.8 ≈ 55 min; + Lab 26's 55 = 110 min ≈ "about two hours".

**v2 number checks (scratchpad l21/p1v2/checks2.py: 62 PASS, 0 FAIL; the v1 checks l21/p1/checks.py 62 PASS and
l21/rc/checks.py 30 PASS re-run unchanged):** `full` desktop link-chip anchors (70% from HQ, 30 out) = (257, 277) and
(703, 277), below the cards (y 230) and above North's / South's icons (y 355), the HQ–North line at x ≈ 302 there ·
`left` anchors (141, 207) / (339, 207) / (240, 374) and `top` anchors (158, 170) / (382, 170) / (270, 320) by the
midpoint + 34 rule (= Part 2's R13) · the OSPF item's baseline 336 desktop / 322 phone (teach.js part-map geometry);
map tags desktop 40–260 / 281–479 / 506–694, phone 44–263 / 276–474 at y 428 and 176–364 at y 464, all inside Part 1's
card · route-line field centres o 66, dst 154, ad 268, met 306, via 432, age 596, if 778; labels above (40–137, 150–386,
708–849) and below (58–251, 274–337, 392–471, 580–611) don't overlap; phone field texts end ≤ 245 < the label column at
x 260, every label / sub from x 260 ends ≤ 502 · eigrp ladder desktop 596–712 / 626–742 / 685–861 in lanes 0 / 1 / 2; phone
90 (147–263) and 170 (255–431) overlap in x, so 170 takes lane 2 (y 490) · bgp-bw lane 0 91–195 / 367–483 / 649–765,
lane 1 304–420, the arrow from x 560, the what-if outline's bottom 388 above lane 0's pills (392) · final look-alike subs
≤ 36 characters (≤ 378 units) on a 388-unit line, card 3's title 32 characters · sources phone gateway line 35 characters
(399 units), the file tag 2 ends 468 phone / 760 desktop · floating desktop command line 38 characters (433 units) in a
460-wide card, phone row 2 ends 428 < the "waiting" tag (432–506), the combined b7 line 40 characters · heal phone lines
≤ 33 characters (≤ 416), the desktop traceroute hedge 26 characters (273 units ≤ 280) · cost card line 2 "÷ bandwidth
(minimum 1)" 242 units in a 290-unit card · homework panel lines ≤ 30 characters, phone panel 6 items + 2 notes from y
398 → last note y 628, desktop pages description 85 characters (one line) · EIGRP 130,816 / 156,160 / 128,256 / 261,632
and OSPF 2 / 3 / 11 unchanged · total 5,669 words (v3) ≈ 37.3 min (≤ 40).

## Pronunciation watch-list (Part 1, in context; the chapter list is in "Shared sections")
Phonemize every entry IN CONTEXT (its whole sentence) before recording; add SPOKEN fixes only where the reading is wrong.
- **Acronyms in this part's sentences:** "a routing protocol called OSPF" (open b3: "O S P F"), "OSPF, EIGRP and BGP" (map
  b1), "OSPF, Open Shortest Path First, is the most widely used open-standard IGP" (ospf b0: "I G P"), "an interior
  gateway protocol, an IGP… an exterior gateway protocol, an EGP" (families b0), "the DR, and a backup, the BDR" (ospf b4:
  DR must NOT read "doctor"), "LSAs, link-state advertisements" (ospf b5), "an area border router, an ABR" (areas b1),
  "DUAL" (sources b4, dual b1: "dual"), "an autonomous system, an AS, with its own AS number" (bgp b1: AS must NOT read
  "as"), "its AS path" (bgp b4), "the same AS" (bgp-bw b4), "eBGP" / "iBGP" (bgp-bw b4), "ECMP" (dual b10), "Cisco's IP
  SLA" (floating b8: "I P S L A"), "TCP, port one seventy-nine" (bgp b2), "router ID" (ospf b1: "I D"), "the gateway of
  last resort", "IPv4" (ospf b1, bgp b6: existing fix), "RIP, the Routing Information Protocol" (families b2: "rip").
  **v2 additions:** "your lab shows one router as DR… the other DR on the acronym list: disaster recovery" (ospf b4: both
  DRs "D R", never "doctor"), "Page one's short note on VRF" (homework1 b0: "V R F"), "page three's mention of IS-IS"
  (homework1 b0: "I S, I S"), "open standard means any vendor's routers can run it" (ospf b0), "the three-clinic model"
  / "the three-clinic file" (sources b0, static b4: "three-clinic" as one word, not "three clinic"), "Lab fifteen"
  (floating b1), "remove the statics" (homework1 b2: "statics" as a noun), "any routing ticket" (route-line b6).
- **Single letters:** "O: this route was learned from OSPF" (route-line b1: "oh"), "C is the connected network… L is
  local" (sources b1), "S is static. S with a star…" (sources b3), "O comes from OSPF, D from EIGRP, and B from BGP"
  (sources b4), "Careful with D" (sources b4), "it becomes S, ten dot two…" (static b2), "as a D route" (dual b2), "C and L
  routes appear by themselves" (route-line b7 pin).
- **Names and words:** "HQ" (check "H Q"), "R1" ("R one"), "Dana", "Brightwater's", "backhoe", "Dijkstra's" (ospf b7),
  "GigabitEthernet zero slash one" (route-line b6), "hundred-megabit", "ten-megabit", "ten-gigabit", "loop-free",
  "open-standard", "link-state", "distance-vector", "all-Cisco", "hand-typed", "single-address", "thirty-two-bit",
  "lowest-cost", "unequal-cost", "next-hop", "trade-off", "feasible successor", "informational", "autonomous",
  "Enhanced Interior Gateway Routing Protocol", "Border Gateway Protocol".
- **Numbers:** "one hundred ten slash two" / "slash three" (route-line, cost, heal), "one seventy-two dot sixteen dot two dot
  two" (route-line b5), "one seventy-two dot sixteen dot one dot two" (heal b2), "two twenty-four dot zero dot zero dot
  five" / "dot ten" (ospf b2, eigrp b2), "one dot one dot one dot one" (ospf b1), "zero dot zero dot three dot two
  fifty-five" (areas b6), "one hundred thirty thousand, eight hundred sixteen" (dual), "one hundred twenty-eight thousand,
  two hundred fifty-six", "two hundred sixty-one thousand, six hundred thirty-two", "two fifty" (floating b1, b3, b5;
  final b1, b4), "one seventy" (eigrp b5, final b4), "ten plus one, eleven" (heal b5), "four minutes and eleven seconds"
  (route-line b6).
- **Short cue words that must be spoken clearly** (they drive events): "Yes." (dual b6), "no" (bgp-bw b0: "Today, no."),
  "O" (route-line b1), "D" / "B" (sources b4), "once" (heal b1, eigrp b2), "one" (cost b5's five spoken "one"s, each a
  "+1"), "Static" / "twenty" / "ninety" / "ten" / "seventy" / "Internal" / "fifty" (final b4).

## Component changes (shared code, both parts; every chapter's frames that use them must be re-checked)
1. **CC1 · lessons.js registration and path:** `'2.1': [{ ...LESSON_NP_2_1, audio: AUDIO_NP_2_1, draft: true }, {
   ...LESSON_NP_2_1B, audio: AUDIO_NP_2_1B, draft: true }]`, `partTitle`s "How routers learn routes" and "Choosing,
   translating, and sharing the gateway"; `PATHS['network-plus']['2.1']` (Shared sections; no `also`, so no CC1-of-1.8
   change); `CHAPTER_2_1_MAP` and `LAB_DESC_2_1` exported from ch-2-1-lesson.js; LessonPlayer.js imports np-2-1a.js …
   np-2-1e.js (they import np-2-1.js; the scene → file split is in "Scenes → Files"). `lessonIndex()` picks them up for scripts/lesson-qa.
2. **CC2 · no other shared-code change is needed for Part 1.** Everything else is new code in np-2-1*.js (v2's
   additions to the shared specs, `chipAt`, `costChip`, `tickNumO`, chip `tag.side`, a two-line `arrowText`, RouteLine's
   above / below labels, are all in the NEW np-2-1.js, so no existing frame changes). Checked in the code (2026-12-19):
   teach.js part-map `peekItemCues`, `peekEndCue`, `brightenCues`, `tags` (with `anchor` / `pAnchor`), `doneCues`,
   `moveCue`, `nextItemCues`; class-plan `previewRows`, `labDesc`, `lineCues` (intro too), `rowPulse`, `rowGlyphs`,
   `pagesDesc` (laid out by `pagesFit`), `sub` + `subCue`, `labPanel` with `lab` and notes' `slotCue`; np-1-8 `FeatureTracker` (`numbered`, `pPill: 'lane'`); np-1-7 `StepList`,
   `LookAlikes` (`cards`), `BitCells`; np-1-4 `LogLines`, `MsgLadder`, `LabStrip` (`sub`), `DoorGlyph`; np-1-6 `Dev`,
   `Link`, `Hull`, `StoryGlyph`; np-1-3 `Person`; np-1-2 `Glyph`, `Pkt`.
3. **Icons the scenes name → existing kinds (no new StoryGlyph or Glyph kinds):** gear → StoryGlyph `gear`; pencil →
   `pencil`; LSA envelope → `envelope`; stopwatch / clock → `stopwatch`; coin → `coin`; shield → `shield`; map glyph (families
   b1, b5) → `street`; speedometer (bgp b5, bgp-bw b2) → `dashboard`; slider (bgp b5) → `gear`; keyboard (floating b5,
   SourceIcons "static") → `prompt`; plug (SourceIcons "connected") → `power`; loopback ring (LAN chips) → `loop`;
   calculator (eigrp b4) → a "× 256" chip with a neutral ✕ instead of an icon; trucks (table b4–b5) → `car`; Person →
   np-1-3 `Person`; "fork" (plan b1's row glyph) → np-1-2 Glyph `fork`. CHECK at build that `street`, `dashboard`,
   `loop`, `power` and `prompt` read as intended at 26–40 units; if one doesn't, propose a kind then (it adds no change to
   existing frames). (v2: the families "map glyph" stays `street`; ospf b6's "same map" glyph is a 60 × 40 triangle drawn
   in np-2-1a.js, not a kit kind.)
4. **CC4 · np-1-3 `PktChip` gets a `w` prop (default `CHIP_W` = 156)** (v2, Part 2's shared request R15, phone review M6):
   the chip's width, with the text x and the glow rect following it. Part 2 passes `w: 220` in nat-why, pat-table, nat-limits and
   one-trip (its v2 file; the request first said 200; its mono-19 lines reach 17 characters, "src 192.168.10.11" ≈ 194
   units, plus 12 of padding each side; the address and the port always on separate lines). Part 1 doesn't use PktChip. Every chapter 1.3 / 1.4 frame keeps 156: re-check the chapter 1.3 frames
   that use PktChip after the change (np-1-3.js line 311–312).

## New components (build risk and what each reuses)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| routerGeo + ClinicRouters (shared) | open, table, dynamic, ospf, cost, heal, areas b2, eigrp, dual, final (+ Part 2) | **High** (the most-used drawing) | Derive the triangle from np-1-8 `clinicGeo(P, 'wan')` so 1.8 and 2.1 can't drift (motion review); Dev router, Link, Pkt, StoryGlyph gear/envelope; four layouts (`full`, `left`, `top`, `mini`); link states, `chipAt` anchors (v2, frozen in the spec before building), LAN chips with `costChip` (no tag after a chip), `twin`, traces, hellos, LSAs; build and lint first with EVERY option on at once (dual b5's state on `left`/`top`, heal b6's and ospf b5's on `full`) |
| RouteTable (shared) | open, table, sources, static, floating, cost, heal, dual (+ Part 2: open, contains, longest, ad, metric) | **Medium-high** (v2, motion review: many states) | base it on np-1-4 `LogLines` (it already places per-span brackets via `logSpanX`); lint the `cont` row and the ghost-row glide (floating b4, Part 2 ad b2) first; mono text with per-field amber, strike, ghost, gliding rows (`at`); three forms; v1.1 adds `len`, `cont`, `dx`, `tail`, `slot`, `ghostO`, `titleP` for Part 2 (default-off); lint the `cisco` 8-row card, the `split` slot widths and Part 2's `cont` row on the phone |
| RouteLine (shared) | route-line (Part 2 doesn't use it) | Medium | v2: labels above / below the line (desktop), phone label column at x 260; field boxes and brackets = `logSpanX` spans on a mono line; lint the longest labels ("administrative distance", 23) on both layouts |
| AdLadder (shared) | floating, eigrp, bgp-bw, final (+ Part 2: ad) | **Medium** (v2, motion review: the lane / tick / arrow geometry is where four scenes broke) | build the axis on np-1-7 `NumberLine` / `blockGeo`; chips with lanes and clamping; the phone vertical form; chip `ghost` / `tag` (+ `side`) / `dy`, `ticks`, `tickNumO`, `arrowHi`, `arrowAt`, two-line `arrowText` from the start; lint eigrp b5, bgp-bw b5, final b4 and Part 2's ad b3 (both layouts) |
| CmdCard, R1Edge (np-2-1a, exported) | static, floating, heal, areas, bgp-bw, final | Low | LogLines with one or two mono lines; R1Edge = R1 + ISP + modem + BackupISP + cloud from Dev with its own geometry (np-1-6 `BrightMap` checked, motion C3: it has no backup-provider → internet link and spreads the edge over the whole clinic map, so R1Edge only borrows its names); R1's "R1 · clinic file" tag |
| SortingOffice, SourceIcons, OrgHulls, DirectionsMap (np-2-1a) | table, sources, families | Low–medium | SortingOffice on np-1-4 `DoorBuilding` (doors + names already laid out) + StoryGlyph `envelope`; three icons; Hulls with router dots; two analogy panels with cars and a Person |
| LsaCard (np-2-1a), CostCard, AreaMap (np-2-1b) | ospf, cost, heal, areas | Low–medium | a tile card with a tiny map; a formula + rows card; four hulls with ABR badges |
| TopoTable, CheckCard (np-2-1b) | dual | Medium | TopoTable on np-1-5 `RowTable` (mono cells, header, slots; header "neighbor reports"); CheckCard's two bars from np-1-7 `BlockLine`, "<" and ✓ / "=" states |
| AsMap (np-2-1b) | bgp, bgp-bw | Medium | Dev cloud at s 1.0 on both layouts with "AS 645xx" inside and the role under it; the 30 faint clouds as one cheap `<use>` pattern; the path tag retyping as the chip LEAVES each AS; block chips; MsgLadder for the TCP session |
| `link-fails` … `final-2-1` (scene builders) | all | Medium | each scene's Set + per-beat SHOW from this plan |

Suggested build order: np-2-1.js first (routerGeo + ClinicRouters, RouteTable, RouteLine, AdLadder: each linted alone,
desktop + phone, with every option either part uses and the longest text any scene gives it, then frozen, reconciled
with Part 2's uses: the v1.1 spec below already includes them) → CC1 → np-2-1a.js (exports CmdCard, R1Edge) and np-2-1b.js in
parallel, one builder each (np-2-1b imports np-2-1a's two exports, so np-2-1a builds those two first) → Part 2's
np-2-1c.js, np-2-1d.js (BldgMap first: np-2-1e.js imports it) and np-2-1e.js.

## For the build (checks the plan can't settle)
1. **phraseChunks on every SAY** (desktop 9 / 90, phone 8 / 72): done in v1 and again in v2 with the real function (0
   over, longest 71, 0 splits). Re-run on any SAY changed after this plan; reword rather than add commas.
2. **First preview capture, lint these first:** ClinicRouters `full` on both layouts with names + subs + LAN chips + cost
   chips + addr tags + a route card in cardTL / the phone lower band + the top-lane tracker (ospf b7's state; heal b6's
   with the LabStrip); `left` / `top` with the twin link, the TopoTable and the CheckCard (dual b8's state: three rows +
   the "=" check), and the phone's twin-link labels at (150, 200) end / (196, 200) start; ospf b5's three FULL chips at
   the v2 link-chip anchors with the LSA card in cardTR; RouteLine desktop (labels above and below the line at y 200,
   one transient sub at a time, the rules card at x 40–540, y 330–420) and phone (seven rows to y 596, labels at x 260);
   heal's phone lower band (four lines from y 544) and its desktop inner-slot traceroute with the hedge line; RouteTable `cisco` with 8 rows and the
   gateway header (sources b3, desktop and phone `line`); floating b5's phone frame (R1Edge, command card, RouteTable,
   the ladder fading, the LabStrip at y 576) and its desktop b3 (command card x 460–920 beside the table x 40–450,
   the ladder at y 320); eigrp b5's and bgp-bw b5's short ladders (v2 lanes, `arrowAt`); final b4's AdLadder (desktop
   lanes with `tickNumO` fading on «twenty», phone vertical) and its LookAlikes (desktop 2 × 3, phone pages 3 + 2);
   map b2's three exam tags and "→ Lab 26" (desktop and phone); static b1's desktop brackets under the two-line command; families' phone rows (one row at a time); bgp b2's MsgLadder card on the phone.
3. **Class plan and path:** verify `classPlan()` with the 2.1 PATHS gives the 8 rows, the phone heights fit (Shared
   sections → class-plan intro: CHECK the default pitch; fallback `heights`), and the lab short names are "Let the Routers
   Talk", "Two Doors to the Internet", "One Cable, Two Routers" (titles before their colons).
4. **The `predict` objects** for G1–G3 are in their beats' SHOW lists; check with scripts/lesson-qa static that each is
   answered in the next beat (G2's next beat is heal b1, in the same scene).
5. **Pins:** six narrated exam pins (route-line b7 `at: 'bottom'`, floating b9 `bottom`, families b8 `top`, areas b7
   `top`, dual b12 `top`, bgp-bw b6 `top`); the longest card text (bgp-bw b6, ≈ 219 characters after "On the exam:")
   must fit the phone card (≈ 5 lines at 19). If a card is too tall, split its SAY over two pins rather than shrink.
   Pins stay still (stillscan skips them); typing them in step with the narration would be a LessonPlayer change for
   every video (motion S1, not adopted: Conventions).
6. **Alignment:** one list for both parts ("Chapter and lab alignment (both parts)", 16 items): items 2–5 and 8–16 were
   applied to the repo by the lead on 2026-12-19 (12–14 added in v2, 15–16 in the confirmation round); 1, 6 and 7 need
   no edit; nothing is MUST for either video.
7. **Icons:** the substitutes in CC3 read right at their sizes (street as a map, dashboard as a speedometer, loop as a
   loopback ring).
8. **After any SAY change,** re-run scratchpad l21/p1/plancheck.py (word + beat keys), chunks.mjs, checks.py and
   l21/p1v2/checks2.py.
9. **CHECK items left for the build (v2):** teach.js part-map: Part 1's card opening again on b1's «six» (pkSwap vs
   `peekEndCue`) and a tag pill's `y` being its text baseline; the phone homework pages row at three `pagesFit` lines
   leaving the last panel note at y ≤ 640; heal b4's Lab 26 hedge on hop 2 wording against the Packet Tracer version
   used; bgp-bw b1's "AS 64501" cloud clear of the modem and the internet cloud; the final panels' C / L / S* / O / ghost
   D / B chips at s 0.6 on the phone.

## Notes for Part 2 (all settled in v1.1; Part 2's "Shared requests" R1–R9 point here; v2's R10–R15 too)
- **v2 (Part 2's shared requests R10–R15, all merged into "Shared components (np-2-1.js) — reconciled"):** AdLadder
  `tickNumO` (R10; lane 1 stays at +40), chip `tag.side` (R11), a two-line `arrowText` and the phone `arrowAt` (330, 190)
  (R12), routerGeo `chipAt` anchors for `left` (141, 207) / (339, 207) / (240, 374) and `top` (158, 170) / (382, 170) / (270,
  320) with the North–South `label` inside the triangle at (240, 316) / (270, 250) (R13), `lans[id].costChip` (R14: Part
  1 uses it on both layouts, so Part 2's desktop `tag: { text: 'cost 1', side: 'under' }` fallback isn't needed; a LAN
  `tag` survives only for open b1's short "LAN" word, with a `side`), np-1-3 PktChip `w` as CC4 (R15; Part 2 passes 220). Other v2 spec changes Part 2 should know: the `full` desktop
  link chips moved to `chipAt` (70% from HQ); RouteLine's layout changed (Part 2 doesn't use it).
- **Shared files and specs (settled):** np-2-1.js = routerGeo + ClinicRouters, RouteTable, RouteLine, AdLadder, ONE
  spec each with Part 2's props marked [P2] ("Shared components (np-2-1.js) — reconciled"); Part 2's own drawings in
  np-2-1c/d/e.js ("Scenes → Files"). RouteTable `line` for HQ's three routes (the default as a dashed what-if with
  `tail` "→ internet"); AdLadder for the AD table with phone `dy` and `arrowAt`; ClinicRouters `mini` / `top` (open) and
  `left` / `top` (metric).
- **Map, path, class plan (settled):** `CHAPTER_2_1_MAP` with Part 2's items in teaching order ('Choosing a route', 'NAT
  and PAT', 'Router on a stick', 'Sharing the gateway (FHRP)'), Part 2's `short` 'Choosing, translating, sharing', the
  one PATHS block, `LAB_DESC_2_1`, the 8-row intro with `previewRows` and the same phone `heights` in both intros. Part
  1's map b0 lights Part 2's four items on «chooses», «translating», «cable», «gateway»; next1 b1 lights them on
  «chooses», «translating», «cable», «gateway», in item order. Recap chips on Part 1's card in Part 2's map b0:
  'routing table', 'static + floating', 'OSPF cost' (adopted). Cue keys: word + beat number in both files.
- **Terms Part 1 defines** (Part 2 recalls, never re-teaches): routing table, prefix, next hop, exit interface, the
  codes C / L / S / S* / O / D / B, gateway of last resort, AD (trust ranking of sources, lower wins, same prefix only),
  metric (paths within one protocol), default route, floating static (Lab 27 builds it: floating b5), IP SLA tracking,
  convergence, IGP / EGP, OSPF (cost, area 0, AD 110), EIGRP (AD 90 / 170), BGP (eBGP 20, iBGP 200), ECMP (from 1.6).
  **Previewed, NOT taught as a rule:** longest prefix match (table b3, route-line b4: "next class puts them in order,
  with the most specific prefix checked first"; homework1 b3 for Lab 26 step 3). Part 2's route-selection scene owns the
  three rules and adds connected 0, RIP 120, 255.
- **Callbacks Part 2 can use (each a real Part 1 beat):** the cold open's [110/2] → [110/3] (open b3–b4, heal b1–b3); the
  floating static's "1 beats 250" (floating b3) — Part 2's AD rule is the same check on other sources; R1's routing table
  (sources); final's AD ladder (final b4: Part 2's table can start from those seven chips and add 0, 120, 255); the
  backhoe (floating b0) for Lab 27's PAT on the backup line.
- **Two chapter points Part 2 should check (its pages) — settled:** (a) is alignment item 8 (P2-1: the video draws a
  dashed what-if with no address; the chapter fix is an imagined exit-interface default); (b) is V-close (one-trip names
  each network aloud and on screen, as a dashed "Dana's plan" what-if). The v1 text: (a) page 7's worked example gives HQ `S* 0.0.0.0/0 [1/0] via
  203.0.113.2` (ch-2-1.js line 252), but 203.0.113.2 is the ISP on R1's link, not a neighbor of HQ (HQ's networks are
  172.16.1.0/30, 172.16.2.0/30, 10.0.0.0/24, 192.168.50.0/24), and Lab 26 says HQ has no default route; a video that draws
  that route on HQ's map would show a next hop HQ can't reach. Suggest the example's default goes "via 172.16.1.2" or the
  router is called "a router" rather than HQ, or the video calls it a what-if. (b) The series plan's closing "one packet
  end to end: the HSRP virtual gateway, the longest-prefix route, and PAT on the backup line" crosses three different lab
  files (NewBldg / BldgR2, HQ, R1); keep the story honest about which network each step is in.
- **Colour, cue keys, conventions:** as in "Conventions" (both parts).

## Self-check against the build rules (docs/video-build-standard.md)
**Teaching**
- [x] Every major idea: what → how step by step → a Brightwater example → a second example or angle → why it matters.
  Routing table (what + next hop/exit interface → hop by hop with HQ → South → the sorting office + where it breaks →
  "the one people forget"); sources (codes → R1's real table → three places a route comes from); the route line (six
  fields on the chapter's line → G1 → the sentence → exam pin); static (parts → AD 1/metric 0 → default route on R1 → the
  branches' defaults → strengths, weaknesses, where it fits); floating (the backhoe → AD 250 → same prefix → the float →
  Lab 27 → the twist with the dead router → IP SLA → pin); dynamic (four steps on the map → convergence → the traffic
  trade-off); families (IGP/EGP → DV with RIP → LS → PV → directions vs map + where it breaks → metrics → pin); OSPF
  (six steps on the clinics → the order → cost formula → gigabit trap → reference bandwidth → the clinics' sums → the /32
  → G2 → the failure → payoff → traceroute → steering → each direction → Lab 26 → areas + ABR → wildcards with four
  examples → pin); EIGRP (what → metric → AD → the topology table → successor → the check and why it proves → G3 → the
  failover → a failing path → variance → pin); BGP (the internet as ASes → configured peers over TCP → announcements → AS
  path and loops → policy → scale → Brightwater today vs if it grew → eBGP/iBGP and why → pin). Why it matters: the job
  lines (static b5–b8, dynamic b6, eigrp b0, bgp-bw) and six exam pins.
- [x] Teacher voice: first person, mix-ups named first, memorize-with-an-aid and what-can-wait said, check-ins, a spoken
  half-time point, three spoken guesses answered in the next beat with praise (Predicts).
- [x] Class framing: part-map (two parts), class-plan intro (8 rows), homework with the pages row, Lab 26 row (number,
  name, ~55 min, opens brightwater-1-8-golden.pkt from Lab 25) and its panel, and "Next class".
- [x] Facts match the chapter and labs (Addresses and names; checks.py and checks2.py all PASS; alignment items 1–16,
  both parts, none MUST). v2: R1 and HQ told apart aloud and on screen (sources b0, static b4, final's panel titles);
  the documentation ranges named (sources b2); Lab 26's step numbers, its save-a-copy-first and its hop-2 hedge
  matched (homework1, heal b4); Lab 27 "after next class" and Lab 15 named (floating).
**Said → shown**
- [x] Every number, term, step and comparison has a cue and a picture (SHOW lists); the cold open's promise ("you'll
  know exactly why the two became a three") is paid off on screen (heal b1–b3: the trace, the "+1"s, the ringed 3, the
  dock chip's ✓); the predicts' answers are drawn.
- [x] Nothing appears before its word; sequences have durations (typed lines ≤ 1.2 s, Pkt 1.2 s per link, floods ≤ 1.0
  s, "+1" chips 0.4 s apart, the AS cloud fill 0.8 s).
**Motion**
- [x] One main mover per beat; sets drawn from frame 1; ≤ 11 words between events in every scene (script); red faults
  only, amber for change / what-if / look-alike, no layer or protocol colours; dissolves and three match cuts; no camera.
**Phone**
- [x] Designed first (v2: all 14 of the phone review's Part 1 MUST-FIXes applied, and every lower band holds at most two
  things): every scene's Phone line; ClinicRouters' phone geometry (`full`, `top`) with named slots; route
  lines ≤ 36 characters on phones; RouteLine's stacked rows; the vertical AD ladder; the top lane one chip at a time;
  label floors ≥ 19; no text ever shrinks (areas b0's "fresh small card", bgp-bw b3's mini map is a fresh drawing); every
  phone subtitle chunk ≤ 72 characters (real phraseChunks). No half-empty frames: the plan scene's 8 rows, the homework's
  panel fills the lower half.
**Marks**
- [x] None planned; if the stillness scan finds a gap, marks follow the 3-mark rule.
**Cues and timing**
- [x] Scene-scoped keys, 0 duplicates, 0 missing (script); sfx point at cue keys (Conventions); every predict answered
  aloud in the next beat.
**Homework hand-off**
- [x] The pages row says what to read, for how long and what to study slowly; Lab 26's row says its number, name, time
  and the file it opens (and which lab saved it), its panel lists what the lab does and the file it saves; Lab 26 is
  pointed to where its ideas are taught (map b2, heal b6); Lab 27 where its idea is taught (floating b5).
- Fixed during the self-check: 53 runs of 12–21 words without an event, 7 missing and 10 out-of-order cues (each now
  has a named event; f1–f6.py), the RouteLine width (mono 22 overflowed at 871 units → mono 21, 832), a 36-character labPanel
  note that overflowed the phone column ("Step 3: most specific wins"), the AdLadder's desktop chips clamped inside the
  frame with lanes checked, "every 30 s" (not in the chapter) removed from eigrp b2, and draft geometry notes cleaned out
  of four Sets.

## Review log
**DRAFT v1 (2026-12-19).** Written from pages 1–6 of src/data/guides/network-plus/ch-2-1.js (and pages 7 and 11 for the
shared rules and look-alikes), ch-2-1-practice.js (pretest, page checks and quiz items mapped above, listed by script),
objectives.js (2.1's 12 leaf bullets), Labs 26–28 in network-plus-guide.js (Lab 26 in detail: lines 4088–4256; R1's
table from Lab 20, line 3337; HQ's static from Lab 18, line 3014), the 2.1 section of docs/network-plus-video-plan.md,
docs/video-build-standard.md, docs/video-review-panel.md (through Chapter 1.8), and the 1.8 / 1.8b / 1.7 / 1.4 plans as
models. Holds the shared sections for Part 2 (map, path, class-plan intro, conventions, pronunciation, np-2-1.js specs,
component changes, alignment list). Every number checked (l21/p1/checks.py: all PASS); cues, keys and stillness runs
checked (l21/p1/plancheck.py: 0 problems, ≤ 11 words); every SAY through the real phraseChunks (l21/p1/chunks.mjs: 0 over
budget, 0 splits). Awaiting reconciliation with Part 2's draft (v1.1), then the five-reviewer plan review (stage 2).

**Reconciliation (v1.1, 2026-12-19).** The two parallel drafts made into one plan, from the lead's six decisions
(scratchpad l21/RECONCILE_BRIEF.md). What changed in THIS file:
- **Map order = teaching order (decision 1).** `CHAPTER_2_1_MAP` Part 2 items are now 'Choosing a route', 'NAT and PAT',
  'Router on a stick', 'Sharing the gateway (FHRP)' (Part 2 teaches router on a stick first, V-order). Three SAYs changed
  so the narration names them in that order (every cue word kept in its SAY):
  - map b0: "…translating addresses, sharing a gateway, and routing several networks over one cable." → "…translating
    addresses, routing several networks over one cable, and sharing a gateway." SHOW: «cable→pk3» "Router on a stick",
    «gateway→pk4» "Sharing the gateway (FHRP)".
  - next1 b1: "…to share a public one, two routers sharing one gateway, and routing several networks over one cable." →
    "…to share a public one, routing several networks over one cable, and two routers sharing one gateway." SHOW: «cable→n3»,
    «gateway→n4», plus a new «public→public1» pulse (the reorder had opened a 12-word run).
  - homework1 b4: "Next class: choosing between routes, translating addresses, and shared gateways. …" → "Next class: choosing
    between routes, translating addresses, one cable for several networks, and shared gateways. …" (+5 words); SHOW: a new
    «cable→cable4» glow on the "Next class" row.
  The map's prose, the mechanics note (peek / next / itemCues / doneCues words for both parts), "Notes for Part 2" and the
  spoken-topic note under "Terms Part 2 DEFINES" follow the new order. Class-plan rows, `LAB_DESC_2_1` and `PATHS` were
  re-checked and already agree (Lab 27 then Lab 28; "Router on a stick + HSRP"); pages rows keep page order (9 then 10).
- **Files (decision 2).** "Scenes → Files" is now the one scene → file table for both parts: np-2-1.js (shared),
  np-2-1a.js (open … families + ospf: 9 scenes, 71 beats, 2,580 words), np-2-1b.js (cost … final: 8, 64, 2,277),
  np-2-1c.js (open … metric: 5, 36, 1,427), np-2-1d.js (NAT + router on a stick: 7, 39, 1,589), np-2-1e.js (fhrp-why …
  final: 6, 28, 1,183). `ospf` moved from b to a (with LsaCard) to even Part 1's halves; CC1, New components and the
  build order now name np-2-1a … e.
- **One spec per shared component (decision 3).** "Shared components (np-2-1.js) — reconciled": every prop Part 2's beats
  use is in the spec, marked [P2], default-off: RouteTable `titleP`, row `len` (as a ring / warn key), `cont`, `dx`, `tail`,
  `ghostO`, `slot` (and "a field glows" = `ring`); AdLadder chip `dy` (phone; a checked table for Part 2's ten values, Part 1's
  seven unchanged at dy 0), `ghost`, `tag`, plus `ticks`, `arrowHi` (two Part 1 beats already used them: eigrp b5, final b4)
  and `arrowAt`; the added values 0 / 120 / 255 with their desktop lanes and clamped spans; ClinicRouters `mini`'s North
  LAN position. RouteLine: Part 2 doesn't use it. New rule: R1Edge (Part 1) and Part 2's TwoDoors draw one world, so both
  label the providers "ISP" / "BackupISP" and draw the cable modem.
- **Terms and order (decision 4).** Checked: Part 1 defines AD ("ranks route sources offering the same prefix", route-line
  b4) and metric ("ranks paths within one protocol") and only previews longest prefix (table b3, route-line b4,
  homework1 b3); Part 2 teaches it as rule one. No Part 2 term appears in a Part 1 SAY except as a map / plan topic name;
  every "last class" / "next class" / "part one" reference in either file points at a real beat (Part 2's open b0, b1, b6,
  map b0, ad b0, b2, b3, metric b0, b3 → Part 1's sources, route-line, floating, cost, dual, final b4; Part 1's table b3,
  route-line b4, floating b5, final b4 → Part 2's longest, metric b4, homework, ad). The spoken-number conventions now list
  both parts' forms (one list; no number is spoken two ways).
- **Colour rule (decision 5).** Conventions state it as the one rule for both parts and record Part 2's three fixes.
- **Closing walk (decision 6).** Unchanged in Part 2 (dashed "Dana's plan" what-if, each network named aloud and on
  screen); recorded as V-close in the one video-only list.
- **Alignment.** "Chapter and lab alignment (both parts)" is ONE numbered list of 11 items (Part 1's 1–7, Part 2's P2-1 …
  P2-4 as 8–11), each with file + current line, the problem and exact old → new text (8 edits proposed, 3 "no edit");
  every `old` string was checked to occur exactly once in its file. Item 8 (page 7's HQ default via 203.0.113.2) adopts
  Part 2's exit-interface proposal and adds an optional matching edit to the route-lookup tool. Video-only choices: one
  list (V1–V6, V-order, V-close, V-hq). Line numbers corrected to today's files (e.g. DR wording is line 122, Lab 26 step
  3 is line 4160).
- **Also:** both class-plan intros use the same phone `heights` (the default overflows: 560 > 522); status → DRAFT v1.1.
- **Checks re-run:** l21/p1/plancheck.py 0 problems, ≤ 11 words in every scene (5,304 words, 149 beats, 45% before
  `ospf`); l21/p1/chunks.mjs 0 over budget, 0 splits, longest phone chunk 71; l21/p1/checks.py 62 PASS (its stale mono-22
  width check corrected to the plan's mono 21); l21/rc/checks.py 30 PASS (new lanes, phone `dy` spacing, bracket and label
  widths, `cont` row width, the file split). Next: the five-reviewer plan review (scripts/lesson-review/plan_briefs.py).

**v2 (2026-12-19): all five plan reviews applied** (/tmp/lesson-review/plan-2-1/review-{sme,teacher,beginner,motion,phone}.md;
the editor brief scratchpad l21/EDITOR_BRIEF.md). Part 1 and the shared sections only; Part 2's file was edited by its own
editor at the same time (its items are marked "Part 2" below). Scene SAYs were rewritten in place (scratchpad
l21/p1v2/sc, f1–f17.py); no beat added or removed, so every beat number elsewhere still holds.

*The brief's decisions:* R1 vs HQ said plainly once (sources b0: "This is R1, the main clinic's edge router, in the clinic
file… HQ, North and South live in a separate file, the three-clinic model. Two files, two different routers.", two file
tags + an amber ≠), and kept unambiguous after it (R1Edge's "R1 · clinic file" tag; static b4 "over in the three-clinic
file"; final's panel titles) · the opening's route line (route-line b0 names the book's /24 line as "that kind of line…
for South's whole network", says the lab shows /32 and promises the cost scene; an amber chip; cost b7 brings it back with
a ✓) · the documentation ranges (sources b2, one sentence + a tag; first use of 203.0.113.x / 192.0.2.x as public) · AD only
between equal prefixes (static b2 "for the same prefix"; homework1 b3 names the instinct; the full rule stays Part 2's) ·
the OSPF cost rule (cost b0 "plus the cost of the destination network itself"; b5 "plus the destination"; sums re-checked:
2, 3, 11) · SME MUST 1–5 applied as written, MUST 6 is Part 2's beat (its alignment edit is item 13 here) · alignment item
8 kept the exit-interface default (the example needs a /0; every nearby documentation address is taken) with SME C2's
hedge · HSRP timing hedged both ways in item 11, the video neutral · heal b4 carries Lab 26's own "or 10.2.0.1 in some
versions" hedge · every term the beginner listed glossed where first said (next hop open b4, RIP families b2, open standard
ospf b0, area families b3 → "every other router", loopback-as-LAN cost b4, "that lab" → Lab 15) · every changed SAY re-run
through the real phraseChunks (0 over budget, longest phone chunk 71, 0 splits).

*MUST-FIX, by reviewer → what changed:*
- **SME** M1 bgp b4: the AS path tag now changes as the route LEAVES each AS, and the SAY adds "each one added on the way
  out" (+cue «out»). M2 dual: column header "neighbor reports" (Set, b3), row 1's report filled in b5, row 3's total "—"
  (b8). M3 dynamic b1: "Routing protocols follow the same four steps… OSPF and EIGRP routers send small hello messages",
  StepList title "How routing protocols work", tag "OSPF, EIGRP: hellos"; optional chapter edit = alignment item 12. M4
  heal b3: "Inside the brackets, only the metric changed" (+«brackets» outline). M5 static b7: "it can vanish when its own
  link goes down, but it never finds a new path" (slot 1 "never adapts: no new path"; the open's ✕ flashes on «down»).
  M6 Part 2's final b1 (Part 2 file); chapter edit = alignment item 13.
- **Master teacher** M1 static b2 ("for the same prefix, the router trusts it over any routing protocol"; chip "same
  prefix → trusted over any protocol") + homework1 b3 ("Your instinct will say the static… distance only compares the
  same prefix, and the more specific route wins"; note 1 "Step 3: longest prefix, not AD" with its slot on «instinct»).
  M2 sources b0 (the brief's wording, above). M3 cost b0 + b5 (the destination's cost; a dashed cost circle on South's LAN
  chip on «destination»). M4 is Part 2's (nat-why).
- **Blind beginner** M1 sources b0 (above; Part 2's open b6 is Part 2's). M2 route-line b0 + cost b7 (above). M3 is Part
  2's nat-why; Part 1's first use of the ranges is handled in sources b2 (the brief).
- **Motion** M1 route-line desktop: the line at y 200, labels above (o "from OSPF", ad, if) and below (dst, met, via, age),
  transient subs, an opaque rules / sentence card at x 40–540, y 330–420, the "your turn" chip replaced on «order»
  (RouteLine spec rewritten). M2 route-line phone: solved with the phone review's M1 layout (label column at x 260,
  start-anchored, sub under it) instead of labels end-anchored at x 500 with the sub on line 2: both fit; one column keeps
  label and sub aligned and leaves room for b4's qualifiers under the field. M3 link-chip anchors at 70% from HQ, 30 out
  ((257, 277) / (703, 277)), in the spec as `chipAt`, used by ospf, cost, heal. M4 ospf b0's title is a three-line card in
  cardTL, fading on b1 «ID». M6 floating: command card x 460–920, y 400–490 beside the table (x 40–450) on desktop; phone
  per phone M4. M7 static: the command in the right column on two lines with brackets and labels under each part; the
  row and card glide down for R1Edge in b3 and fade on b5 «strengths». M8 eigrp b5 (axis y 410, lanes 0 / 1 / 2, "EIGRP ext
  170", `arrowAt` (520, 500)), bgp-bw (axis y 440, lane 0 = 20 / 110 / 200 from their first frame, lane 1 = 90, `arrowAt`
  (560, 500), the clinic mini map at (200, 330)), and the tick-number rule as `tickNumO` (final b4 fades the numbers on
  «twenty»; Part 2's R10). M9 map tags: desktop [150 / 380 / 600, 512]; phone recomputed from teach.js (the items end at y
  390, not 330, so the review's phone y 372–440 would sit on items 5–6): two rows inside Part 1's card at y 428 / 464;
  "→ Lab 26" end-anchored on the OSPF item's baseline (desktop (456, 336), phone (500, 322); motion C1). M10 dual header (=
  SME M2), row 3 "—", phone twin label (phone M3's position), phone TopoTable without its title. M11 final b5–b7 card
  wordings: card 3 "OSPF · cost ↔ EIGRP · bw + delay" / "open, link state ↔ Cisco, advanced DV", card 5 "default ↔
  floating static" / "catches the rest ↔ hidden backup" (Part 2's final is Part 2's). M15 open b2: "South: unreachable
  from HQ" in cardTR with a leader (phone per phone S5). M16 heal: traceroute in the inner slot, the b5 command in the
  bottom band, the sum card in cardTR throughout. M17 table: the connected card in the bottom lane, doors at x 560 / 700 /
  840, mapping chips on staggered rows y 392 / 426 / 460 (faded on «breaks»), the next office at (840, 488), map and table
  to 0 under the office. M19 dynamic: the bottom lane holds one row at a time; "static: 0 messages" in the right column
  under the bar. M23 bgp: clouds at s 1.0 on both layouts, roles under the clouds. M24 ospf b6: fresh 60 × 40 map glyphs
  with "same map", no scaled copies; phone LsaCard title on two lines. M25 areas: outer hulls overlap the backbone by 40,
  each ABR inside its overlap. M26 cost: LAN costs as `costChip` circles replacing the loopback glyph (Part 2's R14;
  chosen over `tag.side` because a tag after South's phone chip has no room on either side), b7 retypes South's chip.
  M5, M12, M13, M14, M18, M20–M22 are Part 2's scenes.
- **Phone learner** M1 route-line (label column x 260; b4's "same prefix" / "one protocol" under the field, "lower wins ·
  both" in the top lane). M2 heal (one lower-band card, four lines from y 544). M3 dual (map y 70–340, TopoTable y
  350–560 untitled with tags on their own lines, CheckCard y 566–640, b4's tag on the map, b10's card alone in y 350–640,
  twin labels (150, 200) end / (196, 200) start). M4 floating (command card to b3 «main» only, table rows y 462 / 496
  untitled, "waiting" short tag, the b3 chip in the top lane, ladder axis y 610, the rule card replacing the table in b6
  on both layouts, b7's one combined line). M5 map tags (recomputed, above). M9 sources (phone gateway line "Gateway of
  last resort: 203.0.113.2", "auto · Lab 20" beside a bracket at x 326, the cloud above "Lab 5", "G0/0 · up/up"
  end-anchored (462, 104), "not on R1" end-anchored (506, 500)). M10 static (labelled part rows, the row + tags + the
  top-lane chip, the command card and row fading on «strengths»). M11 cost / heal (costChip, b7 retype, no connector
  arrow in b6). M12 eigrp (axis y 560, arrow (50, 632); "EIGRP ext 170" goes to lane 2, y 490, not lane 0: at the spec's
  chip width (12 a character + 20) it overlaps the 90 chip, checks2.py). M16 dynamic b5 (the list fades to 0; the recap
  line + the bar; "convergence speed" part of the bar). M17 table (one line per door at y 520 / 556 / 592, each half on
  its cue; "= routing table" inside the office; the next office in y 520–600 after the lines fade). M18 ospf (LsaCard title
  on two lines, no tiny map on phones, the countdown in the lower band). M19 areas b3 (the wildcard aligned under the
  mask, one worked line). M20 final (R1 panel y 70–280 with coordinates, clinics panel y 290–640 shifted +230, titles
  clear of HQ, no chip band). M6–M8, M13–M15, M21–M25 are Part 2's.

*SHOULD-FIX applied:* SME 1 (ospf b1 router-ID order), 2 (ospf b4 "the DR and its backup"; item 2's `new` text), 4
(static b3 address chips, no ".com"), 5 (static b8 generic branch router, V7), 6 (bgp-bw b4 ghost 2nd BGP router, V9), 7
(labPanel numbered by the lab's steps, item 4 added with "then remove the statics" in b2), 8 (dual b3 "only keeps a path
as a ready backup"), 9 (map b2 "This objective asks you to explain these, not configure them"), 10 (dynamic b0 chips
"10.2.0.1/32", b2 "South LAN · 2 away"), 11 (floating b5 "after next class"), C5 (sources title "(simplified)"); the
optional page-1 edit as item 14. Teacher S1 (floating b1 "Lab fifteen"), S2 (floating b7 "a different office", V8), S3
(dual b9 "That doesn't mean it loops… so DUAL won't bet on it"), S4 (dual b0 "give HQ a second direct link"), S5
(homework1 b4 no fourth topic list), S6 (ospf b0 "the same four steps you just learned, with OSPF's own names"), S7 +
beginner S8 merged (families b2: RIP expanded, hop count explained, "That cap stops a bad route bouncing between
routers, one hop longer each time, forever"), S8 (families b0 "Brightwater's three clinics are an IGP's job"), S9 (ospf
b4 DR on two-router links + "DR ≠ disaster recovery"), S10 (route-line b6 "Reading it is the first thing you'll do on any
routing ticket"), S11 (areas b2 forty clinics), S12 (homework1 b0 VRF / IS-IS "can wait"), S13 (ospf b1 "its name tag in
every OSPF message"), S14 (heal b5 "the one we pay more for"), S15 (table b1 exit interface gloss; sources b2 "its network
and its address are the same"); NICE: final b3 "worth learning by heart", IGP "internal" on screen only (families b0).
Beginner S1 (cost b4 "played by a loopback, a pretend interface"), S2 (families b3 "every other router"), S3 (dual b1 "to
North's LANs", b3 "for its own path to those LANs"), S4 (eigrp b0 "later published how it works… OSPF, the open
standard"), S5 (= teacher S1), S7 (open b4 "the next hop, the router it's handed to"), S8 (= teacher S7), S11 (ospf b0
"open standard means any vendor's routers can run it"). Motion S2 (heal: chime on `two3`, `does2` a pop, `answer1` in
Conventions, the dock chip returns in b3 everywhere), S3 (Conventions: what a glow is), S4 (open b3 staggered «same» /
«change» / «protocol»; the Lab 18 tag leaves; the stopwatch at (346, 96)), S5 (ospf cardTR one thing at a time), S6 (ospf
b8 failure inside an amber "for example" frame), S7 (Conventions: full-frame drawings over a 0% picture; table b4,
families b5, final b3), S9 (cost b5 "+1" copies fly from the map to the sum), S18 (sources desktop: bracket on the left
edge, "automatic · Lab 20" in the legend lane, "D ≠ distance" under chip 2), S19 (final R1 LAN stub), S20 (open b3 two LSA
chips), S21 (floating Set wording), S22 (the shared rules are in the spec), S23 (`left` anchors), S24 (families bubbles
"South LAN · 1 away"); title b0's dock-chip line removed; table b0's domain chips in the right column; C3 (R1Edge keeps
its own geometry: BrightMap has no backup-provider → internet link), C7 (the EIGRP frame's label placed clear of the
top lane). Phone S1, S2 (homework1 b3 "Its first step saves a copy under a new name", note 2 "step 1: save as
…2-1-ospf.pkt"), S3, S4 (pagesFit lines; panel start y 398), S5 (open b2 phone tag (506, 548)), S6 (table b2's chip fades
on «specific»), S7 (ospf lower-band hand-over on «ID»), S11 (bgp roles under the clouds), S12 (bgp-bw two-line label,
"200 > 110 > 90" in the top lane), S16 (families b6 phone chip y 396), S17 (eigrp b0 phone lines, the what-if label at
(32, 372)), S18 (areas b0 card ≤ 70 tall); CHECK heal b4 (Lab 26's hedge on screen).

*SHOULD-FIX skipped or changed, with why:* motion S1 (pins typed in step with the narration): not adopted; the player
draws pins as static cards and stillscan skips pins on purpose, so it would be a LessonPlayer change for every video,
not a plan fix (Conventions). Motion S8 (dynamic's four steps as a ring): applied in part; the StepList stays (reuse, and
static's lists already differ in style) and gains a curved "↺" return arrow from step 4 to step 1 on «keep», which gives
the loop picture without a new component. Teacher S5 changes the shared "item order" note (homework1 b4 no longer names
Part 2's topics); nothing in Part 2 depended on it. Motion M26's `lans.tag.side` was replaced by `costChip` (Part 2's
R14) for both parts. No SHOULD-FIX conflicted with another reviewer except the three layout pairs noted above (route-line
phone, eigrp phone lane, map phone tags), each settled for the phone.

*Shared requests from Part 2 (scratchpad l21/shared-requests-p2.md):* R10 AdLadder `tickNumO` — merged (Part 1's final b4
uses it too; lane 1 stays at +40). R11 chip `tag.side` — merged as written. R12 two-line `arrowText` + Part 2's phone
`arrowAt` (330, 190) — merged; the old (260, 96) text replaced. R13 `left` / `top` link-chip anchors + North–South label
positions — merged with Part 2's numbers (this editor's own computation agrees within 3 units, checks2.py). R14 `lans[id].
costChip` — merged and used by Part 1 on both layouts (answer to its question: Part 1 uses costChip, not `tag.side`; a LAN `tag` with a `side`
remains only for Part 2's open b1 "LAN"). R15 PktChip `w` — added as CC4 (Part 2's file passes 220, not the request's
200; CC4 says 220).

*Checks (re-run after the last edit):* l21/p1/plancheck.py 0 problems, 0 duplicate keys, 0 missing cues, ≤ 11 words in
every scene (5,660 words, 149 beats, 45% before `ospf`); l21/p1/chunks.mjs 0 over budget, 0 splits, longest phone chunk
71; l21/p1/checks.py 62 PASS; l21/rc/checks.py 30 PASS (its file-split assertions updated to v2: np-2-1a / b 2,805 /
2,359 words, np-2-1c / d / e 1,490 / 1,661 / 1,211 words and 36 / 39 / 29 beats after Part 2 split fhrp-kinds b4; the
v1.1 copy kept as checks.v11.py); l21/p1v2/checks2.py 62 PASS (the v2 geometry and numbers). Name check against Part 2's
v2 file (read-only): costChip, tickNumO, tag side, two-line arrowText at (330, 190), the R13 anchors, PktChip `w` all
agree; two stale mentions remain in Part 2's file, not mine to edit: its "For the build 1" still lists "homework1 b4"
among the beats naming its four topics (Part 1's b4 no longer does), and lines 1864 / 1994 still quote the old (260,
96) arrow as history. Counts:
22 scenes, 149 beats, 5,660 words ≈ 37 min. Next: stage 2's sign-off (APPROVED) or a short second look by the motion
designer and phone learner at the rebuilt layouts (route-line, static, floating, heal, dual).

**Confirmation round (v3, 2026-12-19) → APPROVED.** Verdicts (/tmp/lesson-review/plan-2-1/confirm-*.md): **SME APPROVE**
(every round-1 item fixed; N1–N4 optional); **master teacher APPROVE WITH CHANGES**; **blind beginner APPROVE WITH
CHANGES**; **motion APPROVE WITH CHANGES**; **phone learner APPROVE WITH CHANGES**. No further round (the lead). What
changed in this file, per item:
- **Beginner 1 / teacher 1** ospf b0: "…the same four steps you just learned, split into six, with OSPF's own names."; the
  «same» chip "4 steps →" finishes "4 steps → 6 OSPF steps" on «six», with four faint desktop bracket labels under the
  tracker dots (neighbors 1–2, exchange 3–4, calculate 5, keep checking 6); «names» pulses it.
- **Beginner 2 / teacher 2** homework1 b3: "Lab twenty-six's first step saves a copy under a new name…".
- **Beginner 3** cost b7: the ghost chip gains "(the line we read)". Optional N4 dual b4 "closer to those LANs than HQ
  is" and N5 ospf b4 "the exam's acronym list" applied; N6 is Part 2's.
- **Teacher 3** dual b0: "call HQ's link to North a gigabit fiber link, and give HQ a second, slower hundred-megabit
  backup link to North"; cues reordered «fiber» → «second→twin0» → «backup» (+ «North#2→north0b» for the stillness run).
  Teacher's optional homework1 b1 "the golden file, your three-clinic model, saved at the end of Lab twenty-five" applied.
  Teacher 4 (page 4's cost rule) = alignment item 16; teacher 5 is Part 2's; teacher 6 / motion N1 (pins) DECIDED by the
  lead: narrated pins stay static cards, Part 1 unchanged.
- **SME N3** ospf b5: HQ's LSA card line 2 "its LAN". SME N1 = item 15; SME N2 = the item 8 revision (Serial0/0/0, the
  proxy-ARP hedge gone); no Part 1 beat or on-screen text uses G0/3 (checked: only the item 8 history mentions it).
- **Phone 1** eigrp b2 frame y 66–398, label centred (270, 390); dual's phone frame y 66–344, label (270, 338); dual's phone
  "North's LAN chip" pulses become North's name. **Phone 2** routerGeo `full` phone: text chips ≤ 6 characters at (140,
  240) / (400, 240) / (270, 446), longer link text in the lower band (spec); ospf b2 / b4 / b5 use it. **Phone 3** sources
  b1 "G0/0 · up/up" at (40, 456), out on b2's "main". **Phone 5** route-line b0: the amber chip replaces the phone tag.
  **Phone 6** cost b7: the phone ✓ retypes the lower-band line. **Phone 7** bgp-bw Phone line x 24–200. **Phone 8**
  areas b3: mask / wildcard / worked line as a block under the command (phone y 500 / 528 / 566). **Phone 9** dual b4:
  phone bars at y 604–616 / 624–636 under the dimmed rule. **Phone 10** static b8: the branch at phone (60, 160), name
  (24, 198), with motion 3's change (the "one way out" tag dropped; HQ's phone LAN chip fades on «branch»). Phone 4, 11,
  12 are Part 2's.
- **Motion 2** route-line: South's mini LAN chip centred (720, 432) inside the triangle with a leader (scene and `mini`
  spec, incl. Part 2's `lanAt`). **Motion 3** static b8 (above). **Motion 4** floating b4: "floating static route" in the
  top lane. **Motion 5** dynamic b1: "settings match ✓" in the top lane; spec note: `left` / `top` anchors take only cost
  circles and chips ≤ 40 units. **Motion 6** ospf b2: "10 / 40 ✓" end-anchored at x 240. **Motion 7** ospf b7: "SPF =
  Dijkstra" in cardTR. **Motion 8** ospf b9: the order strip in the inner slot y 248–350. **Motion 9** dual desktop labels
  "100 Mbps" (175, 156) end / "1 Gbps fiber" (175, 280) start; b4's tag on two lines on an opaque chip ((240, 262 / 286);
  phone (270, 206 / 230)). Motion 1 (pins) decided as above; motion 10–15 are Part 2's.
- **Alignment:** the lead applied items 2–5 and 8–14 and three more to the repo; each is marked "APPLIED 2026-12-19";
  item 8's `new` text now shows the applied Serial0/0/0 version; items 15 (page 4 router ID) and 16 (page 4 cost rule)
  added with their exact text.
- **Checks re-run:** plancheck 0 problems, ≤ 11 words in every scene (5,669 words, 149 beats, 45% before `ospf`);
  chunks.mjs 0 over budget, 0 splits, longest phone chunk 71; p1/checks.py 62 PASS; rc/checks.py 30 PASS (Part 1's split
  updated to 2,809 / 2,361 words); p1v2/checks2.py 62 PASS. **APPROVED 2026-12-19 by the five-reviewer plan panel
  (confirmation round).**
