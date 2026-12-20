# Network+ 2.1 Routing Technologies, Part 2 "Choosing, translating, and sharing the gateway" — video plan

Status: APPROVED 2026-12-19 (v3: confirmation round applied) · Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-1-8b.md (the
newest approved sibling part, for format and depth), docs/video-plans/network-plus-1-8.md (how a Part 1 file owns the
shared sections), docs/video-plans/network-plus-1-7.md and docs/video-plans/network-plus-1-4.md (a two-part chapter with
labs after each part). **Sibling plan written at the same time, without contact:** docs/video-plans/network-plus-2-1.md
(Part 1 "How routers learn routes", pages 1–6), which OWNS the shared sections: the two-part chapter map
(`CHAPTER_2_1_MAP`), the full learning path (lessons.js `PATHS['network-plus']['2.1']`), the props spec of every shared
drawing in np-2-1.js, and the chapter's pronunciation watch-list. This file references those by name. It was written in parallel, then
aligned with Part 1's finished file before hand-off (the lead's five decisions: AD and metric as Part 1 defines them, the
one AdLadder, the map `short`, no "via 203.0.113.2" on HQ, the closing walk naming its networks); what this part still
needs from the shared code is filed as small, default-off requests ("Shared requests to Part 1"). **v1.1 (reconciled
with Part 1):** every request is settled in Part 1's file (Review log → "Reconciliation (v1.1)"): the map lists this
part's items in teaching order, Part 1's shared specs carry every prop this part uses (marked [P2] there), the scene
files are np-2-1c/d/e.js as split in Part 1's "Scenes → Files", the chapter has one alignment list, and both parts use
one colour rule. Every lesson in docs/video-review-panel.md, through
"Chapter 1.8 (Phase 227)", is applied up front (see "Lessons applied").

## Goals
- Objective 2.1 ("Explain characteristics of routing technologies", src/data/guides/network-plus/objectives.js) has 12
  leaf bullets. **Eight live on this part's pages (7–10) and are all TAUGHT here** (Coverage below): Route selection's
  **Administrative distance**, **Prefix length** and **Metric**; Address translation's **NAT** and **Port address
  translation (PAT)**; **First Hop Redundancy Protocol (FHRP)**; **Virtual IP (VIP)**; **Subinterfaces**. The other four
  (Static routing, BGP, EIGRP, OSPF) are Part 1's; "Metric" is also mapped to page 3 (Part 1 teaches it per protocol, this
  part teaches its place in route selection).
- Supporting ideas the quiz, checks and labs use (pages 7–11), each taught in a beat:
  - Route selection: "does the route contain the destination?" as the first question (a prefix is a range: /22 = 10 host
    bits = 1,024 addresses, /24 = 256, /0 = every address); **rule 1, longest prefix match, whatever the source** (the
    chapter's wording: "Of all the routes that contain the destination address, the one with the longest prefix (the most
    specific) wins, whatever its source"); **rule 2, administrative distance, only for exactly the same prefix** from
    different sources ("AD is the router's trust ranking of route sources", lower wins); **rule 3, metric, only within one
    protocol**, ties → ECMP; the losing route never appears in `show ip route` (how the floating static stays hidden); the AD
    table 0 / 1 / 20 / 90 / 110 / 120 / 170 / 200 / 255; metrics from different protocols can't be compared ("that's why AD
    exists"); page 7's worked example (10.1.2.5, 10.1.3.9, 198.51.100.10 against S 10.1.0.0/22, O 10.1.2.0/24, S*
    0.0.0.0/0); the compare page's drill (10.20.30.7); Lab 26 step 3's /32-beats-/24 callback; the `route-lookup` tool.
  - NAT: why a private address can't use the backup line (the reply has no route home; Lab 27 step 3); the rewrite at R1;
    inside / outside, local / global, the four names; static (one-to-one, a server, one public address each), dynamic (a
    pool of 10, 203.0.113.10–.19, the 11th device dropped until an address is released and times out), PAT (many-to-one by
    port, NAT overload, every home router); page 8's two-PCs table row by row (49200 → 49201); replies matched by port; the
    ICMP query ID in Lab 27; port forwarding = static NAT for one port (192.0.2.2:443 → 192.168.10.10:443, Lab 27's document
    prompt); NAT isn't a firewall; NAT's costs (VoIP, IPsec without NAT-T, peer-to-peer, logs); IPv6 doesn't need it.
  - Subinterfaces (taught BEFORE FHRP, the lab's order: V-order in Part 1's "Chapter and lab alignment (both parts)"): the problem (one router port
    and cable per subnet, Lab 21's build); access vs trunk ports; the 4-byte 802.1Q tag added on a trunk and removed before an
    access port; G0/0.10 / .20 / .30, `encapsulation dot1Q 10`, the address = the VLAN's gateway; the number after the dot is
    only a name; page 10's table; the StaffPC → LabPC walk (up tagged 10, routed by longest match to the connected /27, down
    tagged 30, tag removed); the trade-off (crosses the trunk twice, one link's bandwidth shared); SVIs (chapter 2.2) and WAN
    subinterfaces named.
  - FHRP / VIP: the gateway as a single point of failure (a second router alone doesn't help); the shared virtual IP AND
    virtual MAC (why: the ARP cache); active / standby; real addresses .125 / .126 (Lab 28); HSRP election (priority 0–255,
    default 100, 110 on NewBldg, a tie → the higher real address = BldgR2); hellos every 3 s, hold time 10 s, the failover
    timeline, gratuitous ARP and the switch's MAC table moving the virtual MAC from Gi0/1 to Gi0/2; the hosts never notice;
    preemption (off by default in HSRP, on in VRRP; what Lab 28 configures); HSRP / VRRP / GLBP; a load balancer's VIP
    (chapter 1.2); the on-call phone analogy and where it breaks.
- Reading-only extras (named at most, with the reason): VRF (page 1, Part 1's page); "outside local" is named and defined
  once (nat-why b6, r1 numbering) but never drilled (the chapter: "usually the same address"); GLBP's mechanics beyond "several forwarders,
  one virtual MAC each" (no quiz item asks more); WAN subinterfaces (one sentence, stick-walk b5; the chapter gives one
  sentence); the IOS commands for NAT (`ip nat inside/outside`, `overload`) and HSRP (`standby 1 ip …`) are Lab 27/28's
  job and are NOT taught in class (the 1.3 "lab detail delivered in class" lesson); `encapsulation dot1Q` IS taught (a page
  check asks for it).
- Labs (src/data/labs/network-plus-guide.js, chapter '2.1'; Labs 27 and 28 are this part's homework, see "Class plan rows"):
  - **Lab 27 `ch2-1-two-doors` "Two Doors to the Internet: Floating Static Routes and PAT"** (50 min, intermediate, opens
    **brightwater-1-8-dualstack.pkt** (Lab 23's save), saves **brightwater-2-1-backup.pkt**, which chapter 2.3's Lab 32
    opens): BackupISP test loopback 192.0.2.200; R1's main default S* [1/0] via 203.0.113.2; the floating static `ip route
    0.0.0.0 0.0.0.0 192.0.2.1 250` hidden until G0/1 is shut ([250/0]); R1's own ping works, FrontDesk's fails (the backup
    provider has no route to 192.168.10.0/24); PAT with access-list 1 + `ip nat inside` (G0/0) / `outside` (G0/2) +
    `overload`; `show ip nat translations` with ICMP query IDs; the main line returns. Uses pages 2 (Part 1) and 7–8.
  - **Lab 28 `ch2-1-one-cable-two-routers` "One Cable, Two Routers: Router on a Stick and HSRP"** (65 min, advanced, opens
    **brightwater-1-7-vlsm.pkt** (Lab 21's save), saves **brightwater-2-1-stick.pkt**, which chapter 2.2's Lab 29 opens):
    BldgSW (2960) VLANs 10 Staff / 20 Exam / 30 Lab, Fa0/1–3 access, Gi0/1 trunk to NewBldg G0/0; G0/0.10 / .20 / .30 with
    dot1Q and .1/25, .129/26, .193/27; StaffPC pings ExamPC and LabPC; BldgR2 on BldgSW Gi0/2 (trunk); HSRP group 1 VIP
    172.16.40.1, NewBldg .125 priority 110 preempt, BldgR2 .126; `ping -t` failover (up to about 10 s), preemption on return.
    Uses pages 9–10.
  - **Lab 26 `ch2-1-let-the-routers-talk`** (Part 1's homework, done before this class per the learning path) is called back
    twice: longest b3 (step 3, the OSPF /32 beating the static /24) and metric b2 (step 3, the two equal-cost via lines).

### Quiz map (every quiz item, page check and pretest item on this part's pages → the beat that teaches it)
Quiz numbers are the QUIZ order in ch-2-1-practice.js (Q1–Q22). Items on Part 1's pages are listed at the end.

| Item | Answer | Taught in |
|---|---|---|
| Pretest 1: /16 vs /24 for 10.5.7.20 | the /24, more specific | longest b0 (rule 1, "whatever its source"), b6 (the exam's /16 vs /24) |
| Pretest 3: share one public IP across an office | PAT | nat-kinds b3–b4; pat-table b0–b5 |
| Pretest 4: two routers share one gateway address | an FHRP | vip b0 |
| Check route-selection 1: 10.9.0.0/24 from EIGRP and OSPF | the EIGRP route, AD 90 | ad b5 (South's 10.2.0.0/24 from both: "ninety beats one hundred ten"); ad b3 ladder |
| Check route-selection 2 (ordering): the three rules | prefix → AD → metric | metric b4 (the funnel, in order) and b5 (exam pin); the rail chips through contains–metric |
| Check nat-pat 1: what is the inside local address | the device's real private address | nat-why b5 (NatWords grid), b7 (the mix-up, r1); pat-table b5 |
| Check nat-pat 2: server behind PAT reachable on TCP 443 | a port forwarding rule | nat-limits b0–b1 |
| Check fhrp 1: hosts' default gateway with an FHRP | the virtual IP | vip b0, b3; hsrp b4 ("its gateway is still dot one") |
| Check fhrp 2: the open-standard FHRP | VRRP | fhrp-kinds b1, b6 pin |
| Check subinterfaces 1: tie a subinterface to VLAN 20 | `encapsulation dot1Q 20` | subifs b1–b2 (the command, "what really ties a subinterface to its VLAN") |
| Check subinterfaces 2: router on a stick's main limitation | all VLANs share one link's capacity | stick-walk b4 |
| Check compare 2: which statement is true | AD picks between sources with one prefix | ad b0, b6; metric b3; final b1 |
| Quiz Q13: S 10.1.0.0/22 [1/0] vs O 10.1.0.0/22 [110/2] for 10.1.1.9 | the static route, lower AD | ad b1 (this exact pair, worked) |
| Quiz Q14: lowest AD | connected | ad b3–b4 ("connected networks, zero", "the cable you plugged in") |
| Quiz Q15 (multi): two true statements about PAT | many share one address; told apart by port | nat-kinds b3–b4; pat-table b3, b5 (the wrong options: one address each = nat-kinds b0–b2; inbound = nat-limits b0–b1) |
| Quiz Q16: pool of 10, each active device borrows one | dynamic NAT | nat-kinds b2 (the same pool, worked) |
| Quiz Q17: HSRP standby stops hearing hellos | takes over the VIP | hsrp b2–b3 |
| Quiz Q18: a VIP besides FHRPs | a load balancer | fhrp-kinds b3, b6 pin |
| Quiz Q19: GLBP's difference | spreads traffic across routers | fhrp-kinds b2, b6 pin |
| Quiz Q20: StaffPC (VLAN 10) → LabPC (VLAN 30) on router on a stick | up the trunk and back down | stick-walk b1–b4 (the wrong "SVI" option: stick-walk b5) |
| Quiz Q21 (matching): AD 0 / 1 / 90 / 110 | connected / static / EIGRP internal / OSPF | ad b3; metric b5 pin |
| Drill "Which route wins?" (compare page) | the OSPF /24 | longest b6 (the drill's own routes) |
| Part 1 items | — | Pretest 2, 5; every check on routing-basics, static-routing, dynamic-routing, ospf, eigrp, bgp; check compare 1 (the protocol matching); quiz Q1–Q12, Q22; drill "Pick the protocol" |

Nothing on this part's pages is answerable only from the reading.

### Coverage (8 leaf bullets → scenes)
Prefix length → contains (a prefix is a range), longest (rule 1), one-trip b2 · Administrative distance → ad (rule 2, the
ladder, the floating static), metric b3–b5, one-trip b2, final · Metric → metric (rule 3, ECMP, can't compare across
protocols) · NAT → nat-why (the problem, the rewrite, the four names), nat-kinds (static, dynamic), nat-limits (port
forwarding, not a firewall, costs) · PAT → nat-kinds b3–b4, pat-table, one-trip b3 · Subinterfaces → stick-why (access /
trunk / 802.1Q), subifs, stick-walk · FHRP → fhrp-why, vip, hsrp, fhrp-kinds · VIP → vip, hsrp, fhrp-kinds b3 (the load
balancer), one-trip b1. The final scene names all eight again (the board answers and the five look-alikes).

## Length
Counted by script from the SAY lines below (scratchpad l21/p2/plancheck.py; the 4 narrated pins included):
- **v3: 4,801 words, 23 scenes, 117 beats → ≈ 31.6 min** at 152 wpm (the brief's planning rate; 1.8 recorded 5,789 words in
  38.2 min), ≈ 29.6 min at 162 wpm, ≈ 27.4 min at 175. Under the ~40-minute ceiling. (v2 was 4,777 words; the confirmation round added the spoken on-call mapping and "its own management address", +24. v1 was 4,614 words, 116 beats: the
  plan reviews added 163 words, all of them sentences a reviewer asked for: R1's file, why the main line worked, the
  documentation ranges, the cost rule with the destination's own cost, the eBGP exception, the SVI wording, the PAT list, and the on-call analogy split into two beats.)
- **Why this length:** this part carries three of the chapter's "slow is right" topics and takes them slowly: route
  selection is five scenes (contains, longest, ad, metric + the open's question) with every rule worked on HQ's own table,
  then a second example, then the exam's version; the PAT table is built one cell at a time, both directions, then read row
  by row; the HSRP failover is a timeline in seconds (hellos at 3 s, the hold time at 10 s, gratuitous ARP, the ping row),
  then the preemption question. Each of the eight leaf bullets gets what → how → a Brightwater example → a second angle →
  why: route selection (HQ's three routes → 10.1.3.9 → Lab 26's /32 → the exam's /16 vs /24), AD (the /22 pair → the
  floating static → South's /24 from EIGRP and OSPF), metric (direct vs via North → the ECMP tie → kilometres and
  kilograms), NAT (the backup line → the three kinds), PAT (two PCs → port forwarding → the costs), subinterfaces (the
  three cables → the table → the walk → SVIs and WAN), FHRP / VIP (the SPOF → the VIP and MAC → the timeline → VRRP /
  GLBP → the load balancer → the on-call phone). Then one packet crosses all of it (one-trip).
- **Split check:** this part matches its homework exactly (pages 7–11, Labs 27–28); it can't split further without
  separating Lab 27 from the NAT pages or Lab 28 from FHRP.
- No spoken video durations; lab times are spoken in the class plan and the homework only. The half-time line ("We're
  about halfway through today's class") opened nat-limits b0 at 53% of the words (2,529 of 4,801, v3). **Panel round 1:**
  it moved to the topic boundary, stick-why b0 ("That's routes and NAT done, and we're past halfway…", ≈ 57% of 5,026
  words), with one normalising line; the part is now 5,026 words, 119 beats (≈ 31 min at 162 wpm).

## Addresses and names (one source of truth: the chapter pages and the labs; every number checked by script)
- **Brightwater Veterinary Clinic**, mentor **Dana**, the learner = the junior tech. Two lab worlds, as in the labs:
  1. **The three clinics** (Labs 18, 22, 24–26; Part 1's world): **HQ** G0/0 **172.16.1.1** — **North** G0/0 **172.16.1.2**
     (172.16.1.0/30); HQ G0/1 **172.16.2.1** — **South** G0/0 **172.16.2.2** (172.16.2.0/30); North G0/1 **172.16.3.1** —
     South G0/1 **172.16.3.2** (172.16.3.0/30); HQ lo0 10.0.0.1/24, North lo0–lo3 **10.1.0.1–10.1.3.1**, South lo0
     **10.2.0.1/24**; all links gigabit, OSPF cost 1 each, loopbacks cost 1. **Page 7's HQ table** (the cold open): **S
     10.1.0.0/22 [1/0] via 172.16.1.2**, **O 10.1.2.0/24 [110/2] via 172.16.1.2** (the chapter's "imagine North's 10.1.2.0/24
     is a real LAN"), a default route as a WHAT-IF only (v1 page 7 had "via 203.0.113.2", unreachable from HQ; alignment item 8 (P2-1) changed
     page 7's imagined row to `S* 0.0.0.0/0 is directly connected, Serial0/0/0`, an imagined serial line on HQ; the video
     shows "S* 0.0.0.0/0 [1/0] → internet", dashed, no interface name). Destinations **10.1.2.5**
     (→ /24), **10.1.3.9** (→ /22), **198.51.100.10** (→ default). Ranges: /22 = **10.1.0.0 – 10.1.3.255, 1,024**; /24 =
     **10.1.2.0 – 10.1.2.255, 256**. Quiz Q13's pair **S / O 10.1.0.0/22** and **10.1.1.9**. ad b5's **D / O 10.2.0.0/24**
     (90 vs 110). Lab 26 step 3: **S 10.2.0.0/24 [1/0] via 172.16.2.2** vs **O 10.2.0.1/32 [110/2] via 172.16.2.2**; **O
     172.16.3.0/30 [110/2]** via 172.16.1.2 and via 172.16.2.2 (ECMP). Costs to 10.2.0.1: direct **1 + 1 = 2**, via North
     **1 + 1 + 1 = 3**. Part 1's EIGRP example **D 10.1.0.0/22 [90/130816]** (metric b3 only). The exam's drill **S
     10.20.0.0/16 [1/0]**, **O 10.20.30.0/24 [110/20]**, **10.20.30.7**.
  2. **The clinic LAN and its two providers** (Labs 5, 15, 23, 27): **R1** G0/0 **192.168.10.1**, G0/1 **203.0.113.1**
     (main) — ISP G0/0 **203.0.113.2** (203.0.113.0/30), G0/2 **192.0.2.2** (backup) — **BackupISP** G0/0 **192.0.2.1**
     (192.0.2.0/30), BackupISP lo0 **192.0.2.200** (Lab 27's test server); **FrontDesk 192.168.10.11**, **ExamRoom
     192.168.10.12**, **Records 192.168.10.10**; **WebHost 198.51.100.10** (behind the main ISP in the labs; page 8 and this
     video reach it through the backup provider too, "on the real internet": alignment item 9 (P2-2)). R1's defaults: **S* [1/0] via
     203.0.113.2**, floating **S* [250/0] via 192.0.2.1**. PAT (page 8): **192.168.10.11:49200 → 192.0.2.2:49200**,
     **192.168.10.12:49200 → 192.0.2.2:49201**, outside **198.51.100.10:443**. Port forwarding **192.0.2.2:443 →
     192.168.10.10:443**. Dynamic NAT pool **203.0.113.10 – 203.0.113.19** (10 addresses; page 8's own example).
  3. **The new building** (Labs 21, 28): block **172.16.40.0/24**; **NewBldg** (2911) G0/0 trunk to **BldgSW** (2960) Gi0/1;
     **BldgR2** G0/0 to BldgSW Gi0/2; **G0/0.10** VLAN 10 Staff **172.16.40.1/25** (172.16.40.0/25; Lab 28 then moves it to
     **.125** and makes **.1** the HSRP VIP; BldgR2 **.126**), **G0/0.20** VLAN 20 Exam **172.16.40.129/26**, **G0/0.30** VLAN
     30 Lab **172.16.40.193/27**; **StaffPC 172.16.40.2** (Fa0/1), **ExamPC 172.16.40.130** (Fa0/2), **LabPC 172.16.40.194**
     (Fa0/3). Masks .128 / .192 / .224. HSRP group **1**, priority **110** (NewBldg, preempt) vs default **100**, range
     **0–255**, hello **3 s**, hold **10 s**. VLAN names: the chapter says "Staff", "Exam rooms", "Lab equipment"; Lab 28 names
     them Staff / Exam / Lab (the video says the chapter's words, the screen shows the lab's short names on tags and both in
     the table).
- The **virtual MAC** is shown as "virtual MAC", never as a value (neither the chapter nor Lab 28 gives one).
- **v2, said aloud once each:** 192.0.2.x, 198.51.100.x and 203.0.113.x are chapter 1.7's documentation ranges standing in
  for public addresses (nat-why b2, with a tag); R1 is the main clinic's edge router in the clinic file (Labs 5, 15, 23,
  27) and HQ / North / South are the three-clinic file (Labs 18, 22, 26) (open b6 with two file tags and an amber "≠",
  again in nat-why b0); the main line worked in the labs only because Lab 5 gave the main provider a route to the clinic
  LAN (nat-why b1, Lab 27 step 3's own reason). v2 number checks: scratchpad l21/p2v2/checks_v2.py, 33 PASS (the EIGRP
  130,816 for 10.2.0.0/24, the documentation ranges, the PAT list, the hsrp b2 timing, the R13 anchors, every new width and
  parking box).
- **Checks run** (scratchpad l21/p2/checks.py, Python `ipaddress`, **57 PASS, 0 FAIL**): every candidate set and winner for
  10.1.2.5, 10.1.3.9, 198.51.100.10 (three rules applied in order by code); the /22 and /24 ranges, sizes and nesting; the
  marker positions on NestBars' axis (50.5%, 75.9%); quiz Q13, the compare drill, pretest 1, ad b5 (90 vs 110), Lab 26's
  /32 vs /24; the cost sums 2 and 3 and the 172.16.3.0/30 ECMP tie; every /30 pairing; the AD order and 250's place; the
  RFC 1918 addresses; the pool's 10 addresses; the PAT port allocation (49200 → 49201) and the reverse lookup; the three VLSM
  subnets, masks, gateways and PCs; VIP .1, .125, .126 usable in the /25 and the tie-break (.126 > .125); hellos due at 3 / 6
  / 9 inside the 10 s hold; 2¹² − 2 = 4,094 (not spoken); the close's R1 lookup (only /0 matches 198.51.100.10); the ready
  check's 10.1.1.200 → /22.

## Chapter and lab alignment (in Part 1's one list since v1.1)
The chapter has ONE alignment list, in docs/video-plans/network-plus-2-1.md → "Chapter and lab alignment (both parts)",
with file, line, the problem and the exact old → new text for each item. This part's four items are there under their
old tags, which this file's beats still cite: **P2-1 = item 8** (v1 page 7's `S* 0.0.0.0/0 [1/0] via 203.0.113.2` on HQ, now
`S* 0.0.0.0/0 is directly connected, Serial0/0/0`: the video draws a dashed what-if with no address or interface, open b2),
**P2-2 = item 9** (page 8's PCs reach WebHost over the backup line; Lab 27 uses a test server: pat-table b6 says so),
**P2-3 = item 10** (page 7's two candidates both point at North: longest b2 draws the what-if split), **P2-4 = item 11**
(Lab 28's failover time when the active router is shut, not dead: hsrp b2 times a router that dies, hsrp b4 says "a few
pings time out"). The video-only choices **V-order** (subinterfaces before FHRP; the map's items follow it), **V-close**
(one-trip as a dashed "Dana's plan" what-if that names each network aloud and on screen) and **V-hq** (the two lab
worlds never merged) are in the same section's video-only list. None needs a chapter or lab edit for this video to work.

## Story
- **Cold open (problem):** "Three routes, one packet." HQ (Part 1's three-clinic network) holds a static summary to
  10.1.0.0/22, an OSPF route to North's 10.1.2.0/24 and a static default; a packet for 10.1.2.5 matches all three. The wrong
  instinct (static's AD 1 beats OSPF's 110) is named and set aside; "you'll have the real answer in a few minutes". Then the
  other three jobs go on Dana's whiteboard: **1 Which route?** (10.1.2.5 at HQ), **2 Backup line** (the floating static works
  for R1 but the front desk's replies never come back), **3 New building** (three subnets, three cables → one switch, one
  cable), **4 Second router** (the staff gateway can't die; no PC may change).
- **Thread:** card 1 is answered on the table in longest b1 ("That's the answer to the opening question"); card 2 is the dock
  chip through nat-why → pat-table (ticked pat-table b4, "Job two, done"); card 3 through stick-why → stick-walk (ticked
  stick-walk b4); card 4 through fhrp-why → hsrp (ticked hsrp b4). No dock chip during the route-selection scenes (the rules
  rail holds the top lane) or during nat-kinds / nat-limits' exam content after job two (the chip says "✓ PAT" there, never
  a wrong answer: the 1.4 lesson), and none in fhrp-kinds (job four is done).
- **Payoff:** the /24 wins (longest b1, chime) — longest prefix first, whatever its source. Then **one-trip** follows one
  packet through all four jobs' answers at once: StaffPC → the VIP (NewBldg active) → NewBldg's default → R1's floating
  static (the main default has left the table, so the AD 250 route has floated in) → PAT on 192.0.2.2 → WebHost, and the reply home
  (chime). Then the board closes with all four answers and the five look-alikes (final).

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | Three routes, one packet | 355 | route-selection | `rs-open` (new; ClinicRouters, RouteTable `line`, Whiteboard WB_DECK_21B) | — |
| 2 | title | Choosing, Translating, and Sharing the Gateway | 8 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 70 | — | `part-map` (reused, two parts, current 1) | — |
| 4 | plan | Class plan | 110 | — | `class-plan` intro (reused, Part 1's 8 rows) | Labs 27–28 |
| 5 | contains | Which routes contain the address? | 208 | route-selection | `rs-contains` (new; RulesRail, RouteTable, NestBars) | — |
| 6 | longest | Rule one: longest prefix match | 309 | route-selection | `rs-longest` (new; RouteTable + a lab card, NestBars) | Lab 26 callback |
| 7 | ad | Rule two: administrative distance | 339 | route-selection | `rs-ad` (new; RouteTable, Part 1's AdLadder) | — |
| 8 | metric | Rule three: metric | 279 | route-selection | `rs-metric` (new; ClinicRouters `left`, RouteTable, RuleFunnel) | exam pin, page 7 tool pin, Lab 26 callback |
| 9 | nat-why | Private addresses on the backup line | 348 | nat-pat | `nat-why` (new; TwoDoors, PktChip, NatWords) | — |
| 10 | nat-kinds | Three kinds of NAT | 193 | nat-pat | `nat-kinds` (new; NatKinds) | — |
| 11 | pat-table | Two PCs, one address | 310 | nat-pat | `pat-table` (new; TwoDoors `pat`, PktChip, NatTable) | Lab 27 |
| 12 | nat-limits | Inbound, and what NAT isn't | 236 | nat-pat | `nat-limits` (new; TwoDoors `pat`, NatTable, KIT Firewall) | exam pin |
| 13 | stick-why | Three subnets, one cable | 164 | subinterfaces | `stick-why` (new; BldgMap `cables` → `stick`, TagFrame) | — |
| 14 | subifs | Subinterfaces | 191 | subinterfaces | `subifs` (new; BldgMap `stick-top`, SubifTable) | Lab 28 |
| 15 | stick-walk | Up the trunk and back down | 219 | subinterfaces | `stick-walk` (new; BldgMap `stick`, TagFrame, step lane) | — |
| 16 | fhrp-why | One gateway, one weak point | 112 | fhrp | `fhrp-why` (new; BldgMap + BldgR2, ConfigCard) | — |
| 17 | vip | A virtual IP, and a virtual MAC | 176 | fhrp | `fhrp-vip` (new; BldgMap, VipPill, ConfigCard, ArpCard) | Lab 28 |
| 18 | hsrp | Election, failover and preemption | 312 | fhrp | `hsrp-time` (new; BldgMap `mini`, HsrpTimeline, MacRow) | Lab 28 |
| 19 | fhrp-kinds | Three FHRPs, and VIPs elsewhere | 265 | fhrp | `fhrp-kinds` (new; RowTable, Appl `fork`, OnCall) | exam pin |
| 20 | one-trip | One packet, end to end | 221 | compare | `one-trip` (new; OneTrip, PktChip, StopCards) | — |
| 21 | final | Dana's whiteboard, done | 149 | compare | `rs-final` (new; Whiteboard, np-1-7 LookAlikes) | — |
| 22 | next | The map, complete | 37 | — | `part-map` closing (reused) | — |
| 23 | homework | Homework | 190 | — | `class-plan` homework (reused) | Labs 27–28 |
| | | **total** (117 beats) | **4,801** | ≈ 31.6 min at 152 wpm · ≈ 29.6 at 162 | | |

Scene files (settled v1.1; the one table for both parts is Part 1's "Scenes → Files"; Part 1 takes np-2-1a/b.js):
**np-2-1c.js** = open, contains, longest, ad, metric (5 scenes, 36 beats, ≈ 1,490 words; owns RulesRail, NestBars,
RuleFunnel and WB_DECK_21B, the last EXPORTED to np-2-1e.js for final); **np-2-1d.js** = nat-why, nat-kinds, pat-table,
nat-limits, stick-why, subifs, stick-walk (7 scenes, 39 beats, ≈ 1,661 words; owns TwoDoors, NatWords, NatKinds,
NatTable, BldgMap, TagFrame and SubifTable; TwoDoors, NatTable and BldgMap EXPORTED to np-2-1e.js); **np-2-1e.js** =
fhrp-why, vip, hsrp, fhrp-kinds, one-trip, final (6 scenes, 29 beats, ≈ 1,235 words; owns ConfigCard, ArpCard, MacRow,
VipPill, HsrpTimeline,
OnCall, OneTrip). title, map, plan, next and homework use teach.js.

## Conventions used in every scene below (as 1.8; route-line, NAT and HSRP additions are new)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#n» = its n-th
  occurrence. Every cue is one word as `normWord` sees it (lower case, letters and digits only: «twenty-two» =
  "twentytwo", «HQ's» = "hqs", «higher-priority» = "higherpriority"). **Default cue key = the normalised word + the beat
  number (+ `k<n>` for «word#n»)**, 1.8's convention (Part 1 is asked to use the same: "Shared requests to Part 1" R6);
  «word→key» names a key explicitly; the lesson file writes every key explicitly. Checked by script: 0 duplicate keys in
  any scene.
- Each beat's SHOW list is its said → shown table (one entry per claim, number or term: the cue word, what appears, where
  the phone differs). **"Also on the words:" lines** add events to the same beat in their own order (they were added after
  the stillness count; the builder merges them into one timeline by cue word). "Phone:" lines give the 540×675 difference.
- **Numbers in SAY are words, numbers on screen are digits** (the 1.3 convention), so the subtitle reads what the narrator
  says. Addresses are read octet by octet with "dot" ("ten dot one dot two dot five", "one ninety-two dot zero dot two dot
  two", "two oh three dot zero dot one thirteen dot ten"); prefix lengths "slash twenty-two"; ports "forty-nine two hundred",
  "forty-nine two oh one", "four forty-three"; ADs "one hundred ten", "two fifty", "two fifty-five"; interfaces "G zero
  slash zero dot ten"; 802.1Q "eight oh two dot one Q"; the command "encapsulation dot one Q ten" (the screen shows
  `encapsulation dot1Q 10`). Route codes (S, O, D, S*) are never spoken: the narration says "a static route", "an OSPF
  route". A whole address is spoken at most once per beat; after that only the changing part ("dot twelve", "dot one
  twenty-five").
- **Route lines on screen (phone first):** Part 1's RouteTable, form `line` on both layouts (the full Cisco line with its
  age and interface never appears in this part): one mono-19 line per route, ≤ 40 characters ≈ 456 units ("S 10.1.0.0/22
  [1/0] via 172.16.1.2" = 35, "O 172.16.3.0/30 [110/2] via 172.16.1.2" = 38), pitch 34; form `split` (two lines a route)
  only in desktop slots narrower than 440 (ad b2's R1 card). The focused field glows in place (`ring` / `warn` on prefix,
  ad, metric, via, and RouteTable's `len` key for the "/nn" part alone); why-pills are scene-level: desktop in a lane
  right of the card, phone in a lane under it (one at a time).
- **NAT table on screen (phone first):** desktop = a 3-column table (Inside local · Inside global · Outside); phone = one card
  per row with three labelled lines (label 19 / 700 at x 40, value mono 20 end-anchored at x 500).
- **The AD table on screen:** Part 1's AdLadder (a 0–255 scale with chips at their values): desktop `h` under the HQ card
  (axis y 380), phone `v` full height, only while the cards are faded (ad b3–b4). Part 1's final scene left seven chips on
  it (1, 20, 90, 110, 170, 200, 250); this part recalls them on their words and adds 0, 120 and 255 (the lead's decision).
- **Colour rule (the one rule for both parts, Part 1's Conventions):** red only for a fault the narration names: the main
  line cut (open b6 card, nat-why b0, one-trip b0), the lost reply and the PCs' "no replies" (nat-why b1, open b6), the
  router that dies and the staff cut off (open b8 card: "If it dies, they're all cut off"; fhrp-why b0–b1; hsrp b2), the
  lost pings during failover (hsrp b4). **Amber = this changes / a trap / a look-alike:** the rewritten addresses and
  ports at R1, a priority raised to 110, the tag changing 10 → 30, NewBldg's .1 → .125, the MAC table's Gi0/1 → Gi0/2,
  the "10 ports?" ghost, the "AD first?" trap tag, "NAT ≠ firewall" (v1.1: a look-alike, like Part 1's "D ≠ distance"),
  the hold bar; v2 adds open b6's "≠" between the two lab files, nat-why b1's "Lab 5: the main ISP was given a route" chip
  (a lab shortcut that looks like the real internet but isn't), ad b4's ring on "eBGP 20" (learn this one) and
  fhrp-kinds b5's "where it breaks" tag. **Neutral ✕** (XBadge `tone: 'neutral'`) for blocked, refused or excluded by design: the instinct "static
  wins", "not a candidate", the inbound request with no row, the dynamic-NAT pool's eleventh device (v1.1: blocked by
  design, no longer red), the load balancer's skipped server (v1.1: the narration names no fault, no longer red), a
  second router that's unused, the idle GLBP ghost. No layer colours; VLANs are told
  apart by their labels and outline styles, never by colour alone.
- **Never scale text:** nothing that holds text is shrunk or grown; pictures fade in place; labels ≥ 20 desktop / ≥ 19 phone;
  mono ≥ 19. Nothing new is drawn over a half-dimmed picture (it fades to 0, or the new thing sits on an opaque card).
- **Fixed lanes:** the RulesRail owns the top lane in contains–metric (desktop y 26–66, three chips 280 wide at x 40 / 340 /
  640; phone y 26–62, chips 160 wide at x 24 / 190 / 356, short texts "1 Prefix" / "2 AD" / "3 Metric"); the dock chip owns
  it in nat-why → pat-table, stick-why → stick-walk and fhrp-why → hsrp (np-1-5 DockChip, desktop start-anchored x 40,
  phone end-anchored x 506); callback chips sit in the stage, never in the top lane while the rail or a chip holds it.
  **LabStrips** (np-1-4: one line, an optional sub line, up to two right-end items; never typed route lines, v2 motion M12)
  use the np-1-4 band (desktop y 452–516, phone y 576–646) except where a beat names another place (pat-table b6 full width
  y 238–302 / phone y 300–370, subifs b4 phone y 360–430); longest b3's lab lines are a RouteTable card, not a strip.
  **Phone lower lanes** hold at most two things at once (contains / longest y 560–640, ad's lanes A / B, the nat-why right
  panel), and an item there always replaces the one before it on a named cue.
- **What "glows" means (v2, motion S3):** a glow is a soft fill behind the object for ≥ 0.4 s plus a 2–4 % scale pop of its
  HALO (never of its text), or a thin ring; never a colour change alone, which the stillness scan can miss. Many of the
  "Also on the words" events are glows; each must be a real, visible change by this rule.
- **Narrated exam pins are STATIC cards (v3, the lead's decision after the confirmation round; Part 1's rule word for
  word):** the player draws a pin as a static BeatCard (LessonPlayer `pinCard`) and scripts/lesson-qa/browser/stillscan.js
  skips pins on purpose, so typing the card in step would be a new player feature for every video, not a plan fix. Part
  2's four pins (metric b5 and b6, nat-limits b5, fhrp-kinds b6) keep their cards; metric b5 + b6 back to back (≈ 25 s) is
  the longest still stretch, within what 1.8 shipped.
- **Packet chips (v2, phone M6):** every np-1-3 PktChip in this part is 220 wide (per shared request R15, `w`: 12 units of padding each side of a 17-character mono-19 line, 194 units), with its
  address and its port on separate lines ("to 192.168.10.11" / "port 49200"); a 13–17-character mono-19 line (≈ 148–194
  units) never runs past the chip's edge. Each scene names ONE parking spot per router and, where two chips must wait,
  a second spot that never overlaps it.
- **No teacher marks are planned.** Every sentence has its own animated event (Motion plan check: ≤ 12 spoken words between
  events in every scene); marks are added only if the stillness scan finds a gap, under the 3-mark rule.
- **Events on a beat's last spoken word pop whole** (no typing): 58 such cues (listed by scratchpad l21/p2's last-word
  script; e.g. open b0 «packet», ad b3 «installed», hsrp b4 «done»).
- Sound effects point at cue keys: `pop` for table rows and card titles, `whoosh` for travelling chips, `tick` for the
  HSRP playhead's seconds, `buzz` for the red faults, `chime` for payoffs only (longest `ospf1`, pat-table `done4`,
  stick-walk `done4`, hsrp `done4`, one-trip `home3`, next `ch`).
- Nothing is drawn before its word; one main mover per beat; each scene's set is drawn from its first frame; sequences that
  must finish inside their beat carry a duration (chip runs ≤ 1.2 s, retypes ≤ 0.6 s) and start ≥ 0.6 s before the beat
  ends; the HSRP playhead is the one sequence tied to two cues instead ("dies" = 1 s, "gone" = 10 s: v2, motion M5).

## Shared components (np-2-1.js; specified ONCE in Part 1's file — this part uses them by name)
Part 1's "Shared components (np-2-1.js) — reconciled" holds the one props spec for **routerGeo + ClinicRouters**,
**RouteTable**, **RouteLine** and **AdLadder**, including every prop this part's beats use (marked [P2] there; v1.1
settled the requests R3–R5). Nothing here re-specifies them; this list only says where each is used. **v2:** six more
default-off requests, R10–R15 (the AdLadder tick numbers, chip tag side and two-line arrow; ClinicRouters' `left` / `top`
cost-chip anchors and a LAN cost circle; PktChip `w`), are filed with Part 1's editor (scratchpad
l21/shared-requests-p2.md) and listed in "Shared requests to Part 1" below; the beats cite them as "per shared request
R<n>".
- **ClinicRouters** — open (desktop `mini`, phone `top`: names on their words, North's LAN chip, the HQ–North link's
  "OSPF" label) and metric (desktop `left`, phone `top`: link costs, South's LAN chip with its tag, the two traces, the
  ECMP packets).
- **RouteTable** — form `line` on both layouts (open, contains, longest, ad, metric), `split` only for ad b2's narrow R1
  card; rows with typing, `hi`, `ok`, `ring` (a field "glows"), `warn`, `strike`, `ghost` + `ghostO` (the open's what-if
  default), `tail` ("→ internet"), `slot` (empty dashed rows before typing: open b2, ad b0), `at` (ad b2's floating row),
  `len` (the "/nn" alone), `cont` (metric b2's second equal-cost via line), `dx` (a route sliding out: ad b2, metric b1)
  and `titleP` (longest b6's retyped title). Match dots, why-pills, "=" signs and the win Burst are scene-level.
- **AdLadder** — ad b0–b5 (desktop `h`, axis x 80–880 at y 380 under the HQ card; phone `v`, x 64, y 110–620): Part 1's
  seven chips at Part 1's lanes, plus "connected 0" (lane 2), "RIP 120" (lane 2) and "never installed 255" (lane 3);
  chip `ghost` (the three new places), `tag` ("new"), phone `dy` and `arrowAt` (values in Part 1's spec).
- **RouteLine** — not used (this part never reads a full Cisco line field by field; Part 1 did).
- Reused from the kit unchanged: np-1-5 `Whiteboard` (`deck`) + `DockChip`; np-1-7 `LookAlikes`; np-1-3 `PktChip` (lab / ip /
  port / old / strike), `Person`; np-1-4 `LabStrip`; np-1-2 `Appl`, `Glyph` (`fork`, `nat`, `modem`, `router`, `rack`,
  `globe`, `ear`, `phone`), `Pkt`; np-1-6 `Dev`, `Link`, `SiteBox`, `Hull`, `L3Badge`; np-1-5 `RowTable` (fhrp-kinds,
  SubifTable); KIT `Chip`, `Burst`, `XBadge`, `Firewall`, `Check`, `Pill`; teach.js `part-map`, `class-plan`,
  `title-icons`.

## Part-2-only drawings (np-2-1c/d/e.js)
- **RulesRail** (c) — three rounded chips in the top lane (desktop 280 × 40 at x 40 / 340 / 640, y 26; phone 160 × 36 at
  x 24 / 190 / 356, y 26); each `{ o, lit, text, textP, tag: { text, o }, glow }`; dashed outline + number only until lit;
  texts desktop "1 Longest prefix" / "2 Lowest AD" / "3 Lowest metric" (20 / 800), phone "1 Prefix" / "2 AD" / "3 Metric"
  (19 / 800); tags 19 / 700 under the chip on desktop only where nothing is below it; v2 (phone M13): a rail chip's tag
  never sits under the chip on the phone (it landed on the card's top edge): it goes in the scene's lane (ad b6: lane A),
  and on desktop ad b6's tags go in the free right column. Motion's reuse note: build the chips on np-1-8 FeatureTracker's
  `header` pills, restyled to the top lane.
- **NestBars** (c) — an address axis for 10.1.0.0 → 10.1.4.0 (desktop x 140–860 at y 470, ticks "10.1.0.0" … "10.1.4.0" mono
  19; phone x 60–480 at y 500, ticks "10.1.0" … "10.1.4" at y 524: v2, motion S10 moved the phone stage up so no band sits
  empty) and three bars TO SCALE on it: /0 (beyond both ends, with arrowheads; desktop y 320 x 60–900, phone y 330 x 24–516),
  /22 (the whole axis; desktop y 370, phone y 380), /24 (from 10.1.2.0 to 10.1.3.0; desktop y 420 x 500–680, phone y 428 x
  270–375), phone bars h 26; each bar `{ o, p (draw 0..1), hi, text, textO }`;
  markers `[{ at (address string), o, tag, tagO, checks: { b0, b22, b24 }, miss: 'b24' }]` drawn as a vertical line from the
  /0 bar to the axis; marker 3 = an arrow off the right end. Desktop range texts inside / left of their bars (19 / 700);
  phone range texts one at a time in the lane y 460; phone marker tags at y 308, marker 3's at y 284 (v2, phone M15).
  Positions computed from the address (10.1.2.5 → 50.5%, 10.1.3.9 → 75.9%), never hand-typed. Motion's reuse note: build
  the bars on np-1-7 `blockGeo` / `BlockLine` (to-scale ranges were built for 1.7).
- **RuleFunnel** (c) — three stacked filter bars (desktop x 200–760, y 120 / 230 / 340, h 64; phone x 40–500, y 130 / 270 /
  410, h 90, two-line text), each `{ o, text, textP, sub }` (20 / 800, subs 19 / 700), and up to three candidate chips that
  drop into bar 1 (`drop` 0..1, `stop: [chipIndex]`).
- **WB_DECK_21B** (c, exported) — np-1-5 Whiteboard `deck`: 1 "Which route?" / "10.1.2.5 at HQ" (Glyph `fork`); 2 "Backup
  line" / ["floating route: ✓", "PCs: no replies"] (`fault`; Glyph `modem`); 3 "New building" / ["3 subnets, 3 cables", "→ 1
  switch, 1 cable"] (Glyph `rack`); 4 "Second router" / ["router dies → staff cut off", "no PC changes"] (pSub ['router dies
  →', 'staff cut off']; Glyph `router`). Each card shows its number "1"–"4" (19 / 800) top-left. Answers (final b0, ≤ 19
  characters a line on phones): 1 ["the /24:", "longest prefix"], 2 ["PAT on 192.0.2.2"], 3 ["subinterfaces +", "trunk"], 4
  ["FHRP: VIP .1"].
- **TwoDoors** (d, exported) — the R1 world. `layout: 'map'` (nat-why; desktop in x 40–600: internet cloud (320, 80),
  WebHost (500, 80), backup provider (190, 180), main provider (450, 180), R1 (320, 270), SW1 (320, 350), FrontDesk (170,
  440), ExamRoom (320, 440), Records (470, 440), names y 482, addresses mono 19 y 504; phone in y 60–470: cloud (200, 90),
  WebHost (420, 90), backup provider (110, 190), main provider (430, 190), R1 (270, 270), SW1 (270, 330), PCs y 400 at x 110 /
  270 / 430, names y 436, addresses y 458) and `layout: 'pat'` (pat-table, nat-limits; desktop FrontDesk (80, 330), ExamRoom
  (80, 450), Records (200, 450), R1 (330, 390), boundary x 430, cloud (640, 390), WebHost (860, 390); phone FrontDesk (90,
  100), ExamRoom (90, 220), Records (190, 240), R1 (270, 160), boundary x 350, WebHost (460, 160)). Props `nodes { id: { o,
  hi, name, nameO, addr, addrO } }`, `links { id: { o, hi, tag, tagO, cut (red ✕), grey } }`, `boundary { o, inside, outside }`,
  `chips [PktChip props + { at | path, p }]`. Uses np-1-6 Dev / Link. **v1.1 (one world, two drawings: Part 1's
  R1Edge):** the providers' names are the labs' and R1Edge's, "ISP" (main) and "BackupISP" (backup), 19 / 700 ("ISP"
  under its icon; v3, motion confirmation N10: "BackupISP" end-anchored LEFT of its icon at desktop (162, 186) and ABOVE it
  on the phone at (110, 162), because under the icon it met the moved modem and its own link), coming on with their link tags (nat-why b0 «main#2→mainline», «backup#2→bkline»); the backup link carries R1Edge's
  cable modem, a small unlabelled Dev `modem` (s 0.5) on the backup link (v2, motion M13 / phone M7: desktop (242, 216), 60%
  of the way from R1; phone (150, 210), 75% of the way from R1), so nat-why b4's boundary (desktop y 236, phone y 238) passes
  under it and above R1's icon: the modem is the provider's side, outside. Chips run through it. **v2 parking spots** (all
  chips PktChip w 220, per shared request R15): `map` at R1 desktop (480, 324) (x 370–590, y 286–362), phone (404, 300) (x
  294–514, y 262–338); at WebHost desktop (640, 90), phone (290, 172) (v3, phone confirmation N4); `pat` at R1 desktop (316, 296), phone (270, 300), and a
  waiting spot outside, desktop (630, 300), phone (404, 220). Motion's reuse note: np-1-7 `LanMap` (`layout: 'full'`, the
  clinic LAN to an exit cloud) is the base for the `map` layout. The narration keeps saying
  "main provider" / "backup provider".
- **NatWords** (d) — the 2 × 2 grid (rows inside / outside, columns local / global). v2 (phone M8, and the same sum on
  desktop: two 13-character addresses need ≈ 2 × 164 plus a label column): desktop x 516–920, y 290–450, row labels x
  516–592 (end-anchored at 586), cells 164 × 80 (x 592–756 / 756–920), column headers y 282, values mono 19; phone row labels
  x 24–104, cells 200 × 66 (x 104–304 / 304–504), headers y 486, rows y 494–560 / 560–626, values mono 20; subs 19 / 600 ≤ 13
  characters on both ("real address", "seen outside", "server's real", "usually same"). Props `{ frameO, rowO, colO, cells {
  il, ig, ol, og: { text, p, sub, o, hi } } }`. Motion's reuse note: np-1-7 `AddressCard` covers the cell look.
- **NatKinds** (d) — three panels (desktop x 40–320 / 340–620 / 640–920, y 84–470; phone stacked 174 tall): panel 1 a device
  ↔ public tile with a fixed double arrow and an outside user; panel 2 a 2 × 5 pool (".10" … ".19", mono 19) with PCs taking
  tiles and an eleventh PC; panel 3 four PCs converging on one tile with ":port" tags and a home glyph. Each panel `{ o, hi,
  title, sub, step (0..n per picture), tag }`. The pool reuses np-1-7 `AddrTiles` / `AddrGrid`; on the phone the borrowing
  devices are small dots under one PC icon (v2, motion C5).
- **NatTable** (d, exported) — desktop 3 columns (x 60 / 360 / 640, header y 100, rows y 146 / 196, mono 22); phone one card
  per row (x 24–516, 116 tall, three labelled lines 36 apart). Rows `{ il, ig, out, p (cell typing 0..3), hi: { il, ig, out },
  amber: { ig }, tag: { cell, text, o } }`; `columnHi { il, ig, out }`; a `rule` row (nat-limits: the fixed rule box, on the
  phone in card 2's slot) and a one-row compact form (one-trip, desktop only; on the phone the row lives in StopCard 3).
  Motion's reuse note: desktop = np-1-5 `RowTable`, phone = one np-1-7 `AddressCard` per row.
- **BldgMap** (d, exported to e) — the new building. Modes `cables` (three router cables G0/0 / G0/1 / G0/2 straight to the PCs; no switch),
  `stick` (desktop NewBldg (300, 110), BldgR2 (660, 110), BldgSW (480, 260), StaffPC (200, 420), ExamPC (480, 420), LabPC
  (760, 420), names y 462, addresses mono 19 y 486, VLAN tags under the hulls; phone NewBldg (150, 120), BldgR2 (400, 120),
  BldgSW (270, 270), PCs y 420 at x 90 / 270 / 450, names y 458, addresses y 482), `stick-top` (subifs: desktop NewBldg
  (300, 100), BldgSW (300, 230), PCs at y 230 x 520 / 680 / 840; phone NewBldg (150, 110), BldgSW (150, 250), PCs at x 290 /
  390 / 490, y 250) and `mini` (hsrp: desktop NewBldg (300, 100), BldgR2 (660, 100), BldgSW (480, 190), StaffPC (150, 250);
  phone NewBldg (150, 100), BldgR2 (400, 100), BldgSW (270, 190), StaffPC (90, 280)). Props `nodes { id: { o, hi, dark,
  offline, dead, name, addr, tag: { text, o, tone } } }`, `links { id: { o, hi, thick (trunk), ghost } }`, `hulls { v10 | v20
  | v30: { o, glow, tag } }` (dashed, labelled, no fill colour), `ghostCables { n, o }`, `subifs { lines: [{ text, o, hi }],
  at }`, `chips [{ text, tag, path, p }]`, `outline { o, glow }` (the building's dashed outline). Uses np-1-6 Dev / Link / Hull.
  **v2 (motion: risk HIGH, "spec a lane table per mode before building").** Simplified: BldgMap itself draws only devices,
  links, hulls, names and addresses from one position table per mode (`cables` is `stick` without the switch and with three
  router cables); every tag, card, pill and chip around it is scene-level and goes in the lanes below, so the component
  has four position tables and no per-scene logic. Lint each mode, both layouts, with every lane filled at once.

  | mode (scenes) | desktop lanes | phone lanes |
  |---|---|---|
  | `cables` (stick-why b0) | NewBldg (300, 110); PCs (200 / 480 / 760, 420), names y 462, subnet tags y 486; "Lab 21 · 1.7" (350, 116) start; block tag above NewBldg y 70; port labels at the cable ends | NewBldg (150, 120); PCs (90 / 270 / 450, 420), names 458, subnet tags 482; "Lab 21 · 1.7" (200, 124) |
  | `stick` (stick-why b1–b3, stick-walk, fhrp-why, vip) | + BldgSW (480, 260), BldgR2 (660, 110) when drawn; VLAN tags two lines right of each PC icon (PC x + 40, y 414 / 438); legend x 600, y 110 / 140 (only while BldgR2 isn't drawn); subinterface tags x 60–240, y 90–170; route card (384, 150); step lane y 470–516 (stick-walk draws no PC address row, v3 N13); stick-walk b4's items x 560–920, y 90–200; ConfigCard (200, 330); ArpCard x 40–380, y 200–292; VipPill (480, 60), FHRP title pill (600, 46) start | + BldgSW (270, 270), BldgR2 (400, 120); VLAN tags y 506; legend y 560 / 588; subinterface lane x 220–516, y 80–170; step lane y 556–636; ConfigCard (90, 330); ArpCard y 560 / 586; VipPill and FHRP title pill (270, 80) |
  | `stick-top` (subifs) | NewBldg (300, 100), BldgSW (300, 230), PCs (520 / 680 / 840, 230); access cables as stacked elbows above the icons (x 360, y 150 / 136 / 122; v3 N14); VLAN tags left of each PC (end x = PC x − 30, y 238), names y 272, gateway / "✓ gw" row y 292; subinterface lane x 40–250, y 70–200; table zone x 40–920 (header y 320, rows 360 / 400 / 440), strip y 452–516 | NewBldg (150, 110), BldgSW (150, 250), PCs (260 / 360 / 460, 250), elbow cables at y 214 / 204 / 194, names y 288, VLAN tags y 310, no addresses; subinterface lane x 220–516, y 80–170; cards y 360–648 (or the strip y 360–430) |
  | `mini` (hsrp) | NewBldg (300, 100), BldgR2 (660, 100), BldgSW (480, 190), StaffPC (150, 250), names (300, 142) / (660, 142) / (480, 232) / (150, 292); VipPill (480, 40) one line, HSRP pill (580, 40) start; "group 1" (480, 100), "elect" / "0–255" (480, 136); meters x 340 / 620; ConfigCard x 40–250, y 96–146; ArpCard x 40–250, y 156–206; MacRow x 560–900, y 176–206; timeline: ping row 340, hellos 390, axis 430, hold bar 438–446, ticks 470, event pills 506 | NewBldg (150, 100), BldgR2 (400, 100), BldgSW (270, 190), StaffPC (90, 280), names (150, 138) / (400, 138) / (270, 228) / (90, 318); VipPill (270, 80) one line, HSRP pill (40, 46) start; "group 1" (270, 120), "elect" / "0–255" (270, 150); meters x 196 / 354; MacRow y 330 (x 160–516); StaffPC's card x 24–320, y 352–406; ping row 444, hellos 490, axis 520, hold bar 528–536, ticks 566, one event pill 606 |
- **TagFrame** (d) — a KIT Chip with a separate tag cell ("802.1Q · VLAN 10", 19 / 800) that can slide on, retype (10 → 30,
  amber) and drop off (`tag { text, o, slide, drop }`). v2 (motion's reuse note, risk Low): built on np-1-8 `WrapBar`, whose
  block with `fresh` slides on and `peel` lifts off: exactly "tag added / tag removed".
- **ConfigCard**, **ArpCard**, **MacRow** (e) — small opaque cards (19 / 700 + mono 19): "Default gateway · 172.16.40.1";
  "ARP cache" / "172.16.40.1 → virtual MAC" (+ a ghost row with a neutral ✕; two or three lines, never one long line, v2);
  "virtual MAC → Gi0/1" retyping "Gi0/2". Places per scene in BldgMap's lane table (v2, motion M21 / phone M14). Each `{ x,
  y, o, rows: [{ text, p, o, hi, ghost, x }] }`.
- **VipPill** (e) — "VIP 172.16.40.1" (+ line 2 "+ virtual MAC") with dashed leaders to one or both routers (`leaders { NewBldg,
  BldgR2: o }`, `swing` 0..1 between them).
- **HsrpTimeline** (e) — desktop axis x 120–860 at y 430 over −6…12 s (41.1 units / s; tick labels every 3 s, mono 19, at y
  470); phone x 40–500 at y 520 over −3…12 s (30.7 / s; tick labels at y 566). Rows, given as absolute y (v2, phone M14: the
  relative offsets put the phone ping row on the hello row and the tick labels on the hold bar): hellos (desktop y 390, phone
  490; solid dots at −6, −3, 0; dashed empty slots at 3, 6, 9, each appearing as the playhead passes it), the ping row
  (desktop 340, phone 444; ✓ / red ✕ per second), the hold bar (desktop 438–446, phone 528–536, amber, 0 → 10 s, its label
  desktop end-anchored at (358, 448), phone in the event-pill row), event pills (desktop y 506, both; phone y 606, one at a
  time). Props `{ o, ticksO, playhead (seconds), hellos [{ t, o, missing }], holdP, pings: { from, to, o }, events [{ t,
  text, o }] }`; the scene maps `playhead` from the cues ("dies" → 1 s, "gone" → 10 s: v2, motion M5). Risk medium-high: lint
  at playhead 1, 5, 10 and 12 s on both layouts.
- **OnCall** (e) — the analogy: a number card "on-call number" (= VIP), two np-1-3 Person glyphs with a phone glyph handed
  between them, mapping tags "= active router" / "= standby", and two small router glyphs that replace the persons for "where
  it breaks". Desktop centred x 200–760, y 120–420; phone stacked.
- **OneTrip** + **StopCards** (e) — the close's path (positions in one-trip's Set) reusing Dev / Link / VipPill / a compact
  NatTable; the planned link dashed with its "planned" tag; StopCards `[{ title, lines: [text…], o, glow }]` (desktop three,
  one line each; phone one at a time, up to four lines, because on the phone R1's route lines and the NAT row live in the
  cards, v2 phone M21). Risk medium-high: lint both layouts at every stop (motion).
---
### 1 · open — Three routes, one packet (`rs-open`, new; ClinicRouters, RouteTable `line`, Whiteboard WB_DECK_21B)
Set from frame 1 (nothing labelled): Part 1's ClinicRouters with names off (`nameO: 0`) — desktop `mini` (HQ (720, 330),
North (590, 460), South (850, 460)), phone `top` (HQ (270, 100), North (96, 286), South (444, 286)); an empty RouteTable
card (form `line`, mono 19, pitch 34, no title yet) desktop x 40–560, y 84–300 (title (60, 110), rows y 150 / 184 / 218,
code column x 64), phone in the lower band x 24–516, y 400–570 (title y 424, rows y 456 / 490 / 524, code column x 56); an
empty exits lane under the card (desktop x 40–560, y 320–380; phone y 580–630). The top lane (desktop y 24–64,
phone y 26–62) is free.

b0 SAY: "Last class, routers learned their routes: typed in by hand, or shared by OSPF, EIGRP and BGP. Today starts with a harder question. What does a router do when it knows more than one route that could carry the same packet?"
- SHOW: «Last» a callback chip "Part 1: how routers learn routes" in the top lane (desktop start-anchored x 40; phone
  end-anchored x 506); «hand» a source-code chip "S" (mono 22 / 800, a 40 × 30 rounded box) pops in the card's code
  column, row 1; «OSPF» "O" pops under it; «EIGRP» "D"; «BGP» "B" (v2, motion M18 + phone M22: IN the card's code column,
  the cells the rows type into in b2: desktop x 64, y 150 / 184 / 218 / 252; phone x 56, y 456 / 490 / 524 / 558, pitch
  34, boxes 30 tall so they never touch; nothing lands on the map); «Today» the callback chip fades; «question» the D and B chips fade to 0 (they leave; only
  static and OSPF matter today) and S and O glow once; «packet» a packet chip (KIT Chip, one part "packet", 19 / 800)
  slides in from the frame's right edge and parks beside HQ's router (desktop (800, 300), phone (360, 70)).
- Also on the words: «router» HQ's router glows once; «more» the S and O chips pulse together.

b1 SAY: "Here's HQ, from the three-clinic network you met last class. Say North's ten dot one dot two network has become a real LAN, learned through OSPF, while someone left an old static summary route in place."
- SHOW: «HQ» ClinicRouters' name "HQ" comes on (`nameO`) and the card's title "HQ# show ip route" types (19 / 800;
  desktop (60, 110), phone (40, 424)); «network» North's and South's names come on and the three links glow once; «North's»
  North glows (`hi`); «LAN» North's LAN chip "10.1.2.0/24" (`lans.North`) with its tag "LAN" (`tag: { text: 'LAN', side }` as Part 1's v2
  spec defines it: desktop `side: 'before'`, x ≈ 380–420 left of the end-anchored `mini` chip, never after it where North's
  icon sits at x ≈ 573; phone `side: 'under'`, y ≈ 394, because the centred `top` chip spans x 31–161 and a tag before it
  would leave the frame); «OSPF» the HQ–North link's
  label "OSPF" (`links['HQ-North'].label`); «summary» a dashed note chip "old summary" beside HQ (scene-level, neutral,
  19 / 700; desktop start-anchored at (580, 250), clear of the card (x ≤ 560) and of the mini map (HQ at (720, 330)); v2,
  motion; phone (236, 104) end-anchored). The S and O chips stay in the card's code
  column.

b2 SAY: "So HQ's table holds three routes. A static route to ten dot one dot zero dot zero, slash twenty-two. An OSPF route to ten dot one dot two dot zero, slash twenty-four. And say HQ also had a default route, out to the internet."
- SHOW: «three» three dashed row slots in the card (RouteTable `slot`); «static» row 1 types "S 10.1.0.0/22 [1/0] via 172.16.1.2" (1.0 s;
  the S chip slides into its code cell); «OSPF» row 2 types "O 10.1.2.0/24 [110/2] via 172.16.1.2" (the O chip slides in);
  «default» row 3 types as a WHAT-IF: RouteTable `ghost` with `ghostO: 0.7` (dashed outline, text readable) and `tail` "→ internet": "S* 0.0.0.0/0 [1/0] → internet" with a tag
  "what if" (19 / 700; HQ has no default route in the labs, and page 7 now imagines it as `directly connected, Serial0/0/0`
  (alignment item 8, P2-1); the on-screen row names no next hop and no interface, so it agrees with the page); «internet» the exits lane draws two arrows from the via cells:
  "→ North" (rows 1 and 2) and a dashed "→ internet?" (row 3), 20 / 700; on desktop a short dashed stub leaves HQ's router
  in the mini map toward the frame edge.
- Phone: `line` rows fit one line each (≤ 33 characters ≈ 376 units at mono 19); the exits as two short arrows under the
  card at y 600.
- Also on the words: «twenty-two» row 1's prefix cell glows as its typing ends; «twenty-four» row 2's prefix cell glows.

b3 SAY: "Now a packet arrives for ten dot one dot two dot five. Check it against each route, and all three could carry it. Which one does HQ use?"
- SHOW: «packet» the parked chip slides onto HQ's router and its label types "to 10.1.2.5" (mono 19); «each» a thin scan
  bar runs down the three rows (0.9 s); «all» each row gets a small ✓ dot at its left, 0.3 s apart; «use» a "?" pill at
  the card's right edge (desktop (580, 190), phone (500, 440)).
- Also on the words: «five» the chip pulses at HQ.

b4 SAY: "Most people's first instinct is the static route: its administrative distance, A D for short, is one, and that beats OSPF's one hundred ten. That instinct is wrong. If you did Lab twenty-six, step three already showed you the answer, so hold that thought. You'll have the full reason in a few minutes."
- r1 (panel round 1): beginner M3 + lead, "A D for short" where administrative distance is FIRST named in this part (the rail's "Lowest AD" and longest's "AD first? ✕" come before ad); new cue «short→short4» (a small "AD" tag beside the ringed "1"; visual-p2-c.md). Pronunciation: "A D" needs a SPOKEN rule (eh D). Teacher S: the lab step reference rephrased.
- SHOW: «instinct» row 1 glows; «distance» row 1's "1" in "[1/0]" gets an amber ring; «hundred» row 2's "110" gets an
  amber ring; «wrong» a neutral ✕ (XBadge `tone: 'neutral'`) on row 1's glow (wrong by design, not a fault); «Lab» a small
  tag "Lab 26 · step 3" (19 / 700) beside the "?" pill (desktop start-anchored (580, 226), under the pill; phone
  end-anchored (506, 392), above the card); «thought» the "?" pill pulses; «minutes» the rings clear and the tag fades.
  (v2, teacher S17: the learner did Lab 26's step 3 the evening before, so the open allows for it instead of sounding as if
  the homework never happened; longest b3 pays it off.)

b5 SAY: "That's the first job on Dana's whiteboard today. Here are the other three."
- SHOW: «first» (the 1.5–1.8 media-open) the card, ClinicRouters and the packet fade to 0 over 0.4 s while the board
  draws (np-1-5 Whiteboard, deck WB_DECK_21B; each card carries its number "1"–"4" in its top-left corner, 19 / 800)
  with card 1 "Which route?" / "10.1.2.5 at HQ" and a small `fork` glyph in its top-right; «three» cards 2–4 draw as
  dashed outlines with their numbers only.

b6 SAY: "Two: the backup internet line from chapter one point five. When the main line fails, a floating static route sends traffic out the backup, just as you learned last class. That happens on R1, the main clinic's edge router, in your clinic file, not on HQ. R1 itself gets through. But the front desk PC doesn't: its replies never come back."
- r1 (beginner #9, teacher S): the two-files clause trimmed to "in your clinic file, not on HQ"; «HQ→hqtag» unchanged, «HQ→separate6» (the ≠ pulse now lands with the ≠ itself; "separate" is no longer spoken). The file tags stay on screen (phone #10 wants them).
- SHOW: «backup» card 2 solid, title "Backup line", a `modem` glyph; «floating» its sub line 1 "floating route: ✓";
  «R1→r1tag» (v2, the R1-vs-HQ decision: beginner M1, teacher M2) a file tag beside the board, "R1 · clinic file" with
  "Labs 5, 15, 23, 27" under it (desktop: the free column right of the board, start-anchored x 620, y 150 / 174, 19 / 700 then
  19 / 600; phone: under the board, start-anchored x 24, y 430, one line "R1 · clinic file (Labs 5, 15, 23, 27)" ≈ 390 units);
  «HQ→hqtag» an amber "≠" (desktop (620, 214); phone (24, 462)) and the second tag "HQ · North · South" / "three-clinic
  file" / "Labs 18, 22, 26" (desktop y 250 / 274 / 298; phone y 494 "HQ · North · South: three-clinic file" + y 518
  "(Labs 18, 22, 26)"); «R1#2→r1ok» a small ✓ after "R1" on sub line 2 "R1: ✓"; «PC» sub line 2 retypes "PCs: no replies"
  (the card's `fault`: red sub text, a real fault). The two file tags stay until b7's "building" cue, then fade (0.4 s).
- Also on the words: «fails» a small red ✕ on card 2's modem glyph (the main line's fault); «learned» a small tag "Part 1" after sub line 1; «separate» the "≠" pulses once.

b7 SAY: "Three: the new building from chapter one point seven. Three departments, three subnets, and a separate router cable for each. Dana wants one switch and a single cable to the router."
- SHOW: «building» card 3 solid, title "New building", a `rack` glyph (b6's file tags fade); «subnets» sub "3 subnets, 3 cables"; «single»
  sub line 2 "→ 1 switch, 1 cable".
- Also on the words: «Dana» card 3 glows.

b8 SAY: "And four: that router is the only way out for every staff PC. If it dies, they're all cut off. A second router is coming, but how do the PCs use it without changing a single setting?"
- SHOW: «four» card 4 solid, title "Second router", a `router` glyph; «dies» sub "router dies → staff cut off" (fault,
  red); «coming» a second small `router` glyph beside the first; «setting» sub line 2 "no PC changes".
- Also on the words: «only» card 4's router glyph glows.

b9 SAY: "Choosing a route, translating addresses, one cable for many networks, and sharing a gateway. That's today's class."
- SHOW: «Choosing» card 1 glows; «translating» card 2; «cable» card 3; «sharing» card 4; «class» all four settle.

Motion: one main mover per beat (source chips → the story on ClinicRouters → three rows typing → the packet and the scan →
the two rings → the board → one card per beat). Longest run with nothing new: 11 spoken words (≈ 4.3 s at 152 wpm).
Phone: ClinicRouters `top` (y 70–370, North's LAN chip at (96, 370)) with the card in the lower band (title y 424, rows
y 456 / 490 / 524, one `line` each; b0's source chips in its code column at x 56); b6's two file tags under the board (y
430–518, start-anchored x 24, ≤ 39 characters ≈ 410 units); the board in its np-1-5 phone geometry (x 24–516, y 70–390) — the card
subs are ≤ 19 characters ("PCs: no replies", "3 subnets, 3 cables", "→ 1 switch, 1 cable", "no PC changes"; "router
dies → staff cut off" is 27, so the phone card uses `pSub: ['router dies →', 'staff cut off']`).

### 2 · title — Choosing, Translating, and Sharing the Gateway (`title-icons`)
visual: `{ kicker: 'Network+ · Chapter 2.1 · Part 2', title: 'Choosing, Translating, and Sharing the Gateway', sub:
'Route selection, NAT and PAT, router on a stick, and first hop redundancy.', icons: ['router', 'fork', 'nat', 'switch',
'router', 'pc'], pLines: ['Choosing,', 'Translating, and', 'Sharing the Gateway'], pill: { text: 'Part 2 of 2', cue:
'part' } }`. Desktop: two lines at 64 ("Choosing, Translating," 22 characters / "and Sharing the Gateway" 23), from
`balancedLines(title, 24)` (≈ 735 / 800 units by teach.js `textW` at 64, inside the 880-unit line). Phone: three lines at 44
(`pLines`; the longest, "Sharing the Gateway", ≈ 458 units by `textW`, inside x 24–516). The title names none of the labs ("Two Doors to the Internet", "One Cable, Two Routers").

b0 SAY: "This is chapter two point one, part two."
- SHOW: icons, kicker, title and the sub from frame 1 (the 1.8 rule: a sub on the beat's last word would show < 0.5 s);
  «part» the "Part 2 of 2" pill.

Motion: one mover. Longest run with nothing new: 6 words. Phone: three title lines at 44; the sub on three lines (≤ 32
characters each); the pill under it.

### 3 · map — The chapter map (`part-map`, two parts, current 1)
visual: Part 1's `CHAPTER_2_1_MAP` (Part 2's `short` 'Choosing, translating, sharing'). **Item order (settled v1.1, R1):**
Part 2's items are in teaching order, 'Choosing a route', 'NAT and PAT', 'Router on a stick', 'Sharing the gateway
(FHRP)' (this part teaches router on a stick before FHRP: V-order), the same list Part 1's map and next1 light; itemCues
['i1', 'i2', 'i3', 'i4'] on «chooses», «NAT», «cable», «share» (b1 speaks them in that order). current: 1, previewCue 'mins', minutesCue 'mins', doneParts: true, donePop: 'last', recap: { part: 0, chips:
[['routing table', 'table0'], ['static + floating', 'floating0'], ['OSPF cost', 'cost0']] } (Part 1's chips, adopted, on
their words).
Two cards on desktop (≈ 428 units each; "• Sharing the gateway (FHRP)" = 28 characters ≈ 300 units at 20, one line).
Part 1's card: six items + three chips = 70 + 28 + 18 + 9 × 27 = 359 ≤ 372. Phone: Part 2's card open on top (four items
at 36 pitch), Part 1 compact below with each chip replacing its line in turn (the 1.7 / 1.8 behaviour).

b0 SAY: "Here's the map: class two of two. Last class, you learned to read a routing table, with the distance and metric in brackets, how a floating static route waits behind a better one, and how OSPF adds up cost to find the best path."
- SHOW: «Here's→here» "You are here" on Part 2; «class→mins» "about N min" on both cards and Part 2's four items at 35%;
  «Last→last» Part 1's ✓ pops (donePop); «table→table0» chip 1 "routing table"; «brackets» chip 1 glows; «floating→floating0»
  chip 2 "static + floating"; «cost→cost0» chip 3 "OSPF cost".
- Also on the words: «OSPF» Part 1's "OSPF" item glows.

b1 SAY: "Today: how a router chooses between routes, how NAT and PAT translate addresses, how one cable carries several networks, and how two routers share one gateway."
- SHOW: «Today→today» Part 2's card glows; items to full on their words: «chooses→i1», «NAT→i2», «cable→i3», «share→i4»;
  «gateway» Part 2's card glows once more.

Motion: one card or line per cue. Longest run with nothing new: 9 words.
Phone: Part 2 open on top (70 + 28 + 4 × 36 = 242), Part 1 compact below, its line replaced by each chip in turn.

### 4 · plan — Class plan (`class-plan` intro)
Rows from `classPlan()` with Part 1's PATHS block (copied in "Class plan rows"). Part 1's decision for both intros: all 8
real rows, `previewRows: true`, no `doneSummary`; Part 2 lights rows 1–3 as done on its own cues. rowCues ['prev1',
'prev2', 'prev3', 'today', 'p', 'l27', 'l28', 'quiz']; labSlots { cue: 'labs' } (no chainCue: Labs 27 and 28 open different
files); labDesc = Part 1's `LAB_DESC_2_1` ('Backup line: floating + PAT', 'Router on a stick + HSRP'); lineCues { p: { desc: 'choosing0' }, l27:
{ desc: 'd27', opens: 'o27' }, l28: { desc: 'd28', opens: 'o28' } }; rowDesc { p: { d: 'Route selection · NAT · FHRP ·
subinterfaces · quick reference', p: 'p7 routes · p8 NAT · p9–10 · p11' } } (v2, phone M23: the pages row is 58 tall on
phones, room for ONE description line; 32 characters ≈ 336 units); subCues
{ quiz: 'eighty' }; videoShort { 2: 'Choosing, translating, sharing' }. Heights (settled v1.1, the same in both intros,
Part 1's "class-plan intro"): desktop default 8 × 49 = 392 ≤ 396; phone `heights` { p: [58, 58, 76, 58, 58, 76, 76, 56] }
= 516 ≤ 522 (Lab 26's row, done, keeps its two lines).

b0 SAY: "You've done part one, pages one to six, and Lab twenty-six. This video is today's class. Then your homework: pages seven to eleven, on choosing routes, NAT, first hop redundancy, subinterfaces, and the chapter's quick reference."
- SHOW: «one→prev1» row 1 "Class: video part 1" lights and ticks ✓; «six→prev2» row 2 "Read pages 1–6" ticks; «twenty-six→prev3»
  row 3 (Lab 26) ticks; «video→today» today's row highlighted ("Class: video part 2"); «seven→p» the pages row "Read pages 7–11";
  «choosing→choosing0» its description types (desktop one line ≈ 61 characters ≈ 640 units; phone one line "p7 routes ·
  p8 NAT · p9–10 · p11"); «reference» the description finishes and the row glows once.

b1 SAY: "Then two labs. Lab twenty-seven, Two Doors to the Internet, opens your dual-stack file from Lab twenty-three. You'll make the backup line take over by itself, and let the PCs share one public address with PAT."
- r1 (teacher M7): "let the PCs share one public address with PAT"; cues unchanged.
- SHOW: «labs→labs» two dashed lab-row outlines; «twenty-seven→l27» the Lab 27 row "Lab 27: Two Doors to the Internet";
  «opens→o27» "opens brightwater-1-8-dualstack.pkt" types; «twenty-three» the row pulses (Lab 23 made the file);
  «backup→d27» "~50 min · Backup line: floating + PAT" types (1.2 s); «PAT» the row glows.

b2 SAY: "Lab twenty-eight, One Cable, Two Routers, opens the new building's file from Lab twenty-one. You'll route three networks over one cable, then add a second router behind a shared gateway address."
- r1 (teacher M7): "three networks" (VLANs aren't taught yet); «networks→d28».
- SHOW: «twenty-eight→l28» the Lab 28 row "Lab 28: One Cable, Two Routers"; «opens→o28» "opens brightwater-1-7-vlsm.pkt";
  «twenty-one» the row pulses (Lab 21 made the file); «VLANs→d28» "~65 min · Router on a stick + HSRP" types; «gateway» the row
  glows.

b3 SAY: "Then the chapter quiz. Eighty percent finishes chapter two point one."
- SHOW: «quiz→quiz» the quiz row "Chapter quiz"; «eighty→eighty» its sub "80% finishes the chapter" (subCues); «finishes»
  the row glows once.

Motion: one row or line at a time. Longest run with nothing new: 11 words.
Phone: Part 1's heights (516 of 522); lab rows two lines ("~50 min · Backup line: floating + PAT" 36 characters ≈ 360 units / "opens brightwater-1-8-dualstack.pkt" 35 characters ≈ 373 units); nothing within 24 units
of an edge.

### 5 · contains — Which routes contain the address? (`rs-contains`, new; RulesRail, RouteTable, NestBars)
Set from frame 1: the RulesRail (three dashed chips, numbers only, no text) in the top lane; HQ's RouteTable card with its
three rows at full (recalled from the open; Part 1's RouteTable `line`, title "HQ# show ip route"; desktop x 40–590, y
84–262; phone x 24–516, y 78–220, rows at y 134 / 168 / 202; the default row still the dashed what-if); the NestBars stage
below, empty (desktop y 290–500; phone, v2 motion S10, moved up so no band sits empty: bars y 330 / 380 / 428, the
range-text lane y 460, the axis y 500, ticks y 524, and a lower lane y 560–640 for at most two pills at a time). The why
lane (phone y 250) sits between the card and the bars. ClinicRouters is not drawn (motion: one picture per job).

b0 SAY: "Back to HQ's three routes. A router chooses with three rules, always in the same order, and the exam tests them hard, so we'll take them one at a time. But before any rule, it asks one question of every route: does this route contain the destination address at all?"
- r1 (teacher M5): the exam line added; new cues «exam→exam0», «time→time0» (see visual-p2-c.md).
- SHOW: «Back» the card pulses; «rules» the RulesRail's three chips draw solid (numbers "1" "2" "3", no text yet);
  «order» a thin arrow runs left to right under the rail (0.6 s); «question» a pill "contains the address?" (20 / 800)
  in the empty why lane (desktop start-anchored (610, 240), where the /0 bar won't draw; phone the lower lane, (40, 580));
  «destination» the packet chip "to 10.1.2.5" appears (desktop end-anchored (900, 186); phone end-anchored (500, 616))
  (v2, motion S11: both used to sit where b2's /0 bar draws).

b1 SAY: "A route's prefix is a range of addresses. Slash twenty-two leaves ten host bits, so ten dot one dot zero dot zero, slash twenty-two, runs from ten dot one dot zero dot zero up to ten dot one dot three dot two fifty-five. That's one thousand twenty-four addresses."
- SHOW: «range» NestBars' axis draws (desktop x 140–860 at y 470, ticks "10.1.0.0" … "10.1.4.0" mono 19 under it; phone
  x 60–480 at y 500, ticks "10.1.0" … "10.1.4" at y 524); «twenty-two» row 1's prefix cell glows; «ten→bits1» a pill "32 − 22 = 10
  host bits" beside row 1 (desktop (610, 130) start; phone the why lane under the card, y 250, for 3 s); «runs» the /22 bar draws
  left to right over the axis (desktop y 370, x 140–860, h 30; phone y 380, x 60–480, h 26) in 1.0 s; «up» its range text
  "10.1.0.0 – 10.1.3.255" types inside it (desktop) / in the phone text lane (y 460); «thousand» "· 1,024 addresses"
  appends.
- Also on the words: «twenty-two#2→p1b» row 1's prefix cell pulses again as the range is read.

b2 SAY: "Slash twenty-four is smaller: ten dot one dot two dot zero through dot two fifty-five, two hundred fifty-six addresses, sitting inside the slash twenty-two. And slash zero has no network bits at all, so it contains every address there is."
- SHOW: «smaller» row 2's prefix cell glows; the /24 bar draws from 10.1.2.0 to 10.1.3.0 (desktop y 420, x 500–680;
  phone y 428, x 270–375), TO SCALE on the same axis; «through» its range text "10.1.2.0 – 10.1.2.255"
  types end-anchored left of the bar (desktop x 490; phone lane y 460 replaces the /22 text); «fifty-six» "· 256" appends;
  «inside» two dashed guide lines drop from the /24 bar's ends to the /22 bar (it sits inside); «zero#2→zero2» row 3's
  prefix cell glows; «every» the /0 bar draws above the others (desktop y 320, x 60–900, h 30, with arrowheads off both
  ends; phone y 330, x 24–516) and "every address" types inside it.
- Phone: the three bars at y 330 / 380 / 428 (h 26), the range texts one at a time in the lane y 460, the axis at y 500
  with its tick labels at y 524; b0's pill and packet chip in the lower lane (y 580 / 616).

b3 SAY: "Now drop the packet's address onto the ranges. Ten dot one dot two dot five lands inside the slash twenty-four, inside the slash twenty-two, and inside the default route. All three contain it, so all three are candidates."
- SHOW: «drop» the packet chip slides down and becomes a vertical marker line at 10.1.2.5 (50.5% of the axis: desktop
  x 503.6; phone x 272; on the phone the chip rises from the lower lane to the axis) crossing all three bars (its tag types on the word "five", below); «twenty-four» a ✓ where
  it crosses the /24 bar; «twenty-two» ✓ on the /22 crossing; «default» ✓ on the /0 crossing; «candidates» the three
  table rows get their ✓ "candidate" dots (scene-level, as in longest; v1.1: RouteTable has no `match` state).
- Also on the words: «ranges» the three bars pulse once; «five» the marker's tag "10.1.2.5" types (on its spoken number).

b4 SAY: "Try two more. Ten dot one dot three dot nine misses the slash twenty-four, so only two routes contain it. And a web server's address, like one ninety-eight dot fifty-one dot one hundred dot ten, matches only the default route. The candidates change with every destination."
- SHOW: «Try» marker 1 dims to 40% and the table's ✓ dots clear (reset); «nine» marker 2 drops at 10.1.3.9 (75.9%: desktop
  x 686; phone x 379) with its tag "10.1.3.9"; «misses» a neutral ✕ in the /24 row just right of the bar's end (the
  marker passes it by); «two#2→two4» ✓ on its /22 and /0 crossings; «hundred» marker 3: an arrow from the axis' right end
  running off the frame, tagged "198.51.100.10" (desktop end-anchored x 900, y 300; phone end-anchored (506, 284), one row
  ABOVE markers 1–2's tags at y 308, v2 phone M15: at the same height the two tags overlapped); its ✓ only on
  the /0 bar's right arrowhead comes on the word "matches" (below); «destination» all three markers pulse together.
- Also on the words: «web» a small globe glyph (np-1-2 Glyph `globe`) at the axis' right end; «matches» the ✓ on the /0 arrowhead.

Motion: one main mover per beat (rail → axis + /22 bar → /24 and /0 bars → marker 1 → markers 2–3). Longest run with
nothing new: 11 words.
Phone: rail y 26–62; table `line` rows y 134 / 168 / 202 (card y 78–220), the why lane y 250; bars y 330 / 380 / 428; the
range text lane y 460 (one line at a time); axis y 500 with five tick labels at y 524 (mono 19, "10.1.0" ≈ 68 units, 105
apart); marker tags above the /0 bar at y 308 (marker 3's one row higher, end-anchored (506, 284)); the lower lane y 560–640
(b0's two items).

### 6 · longest — Rule one: longest prefix match (`rs-longest`, new; RulesRail, RouteTable (+ a lab card), NestBars)
Set from frame 1 (= contains' end, reset to the 10.1.2.5 example): the rail (chip 1 dashed, chips 2–3 dashed); HQ's card
with the three rows and their ✓ candidate dots; NestBars with all three bars and marker 1 at 10.1.2.5 (markers 2 and 3
gone). A "why" lane right of the card (desktop x 610–920, y 100–260; phone: a why lane under the card at y 250, one pill
at a time); on the phone the order line, the callbacks and the "Your turn" pill use the lower lane y 560–640 (two at a
time at most: y 580 / 616; v2, phone S9 + motion S10). Wins and losses are RouteTable's own props (`ok`, `ring`, `hi`, `o`); match dots and why-pills are
scene-level.

b0 SAY: "Rule one: longest prefix match. Of all the routes that contain the destination, the one with the longest prefix, the most specific, wins, whatever its source. Here, slash twenty-four is longer than slash twenty-two, which is longer than slash zero."
- SHOW: «one» rail chip 1 lights and types "1 Longest prefix" (phone "1 Prefix"); «contain» the three ✓ dots pulse;
  «specific» the /24 bar (the narrowest) glows; «source» the code column (S, O, S*) glows once and settles (the source
  doesn't matter here); «twenty-four→p24» a pill "/24" in the why lane beside row 2; «twenty-two→p22» "/22" beside row 1;
  «longer#2→order0» a ">" joins the first two pills; «zero» "/0" beside row 3 and the second ">": "/24 > /22 > /0" (phone: one line in the lower
  lane, y 580).

b1 SAY: "So HQ uses the OSPF route, even though its administrative distance, one hundred ten, is higher than the static route's one. That's the answer to the opening question. Comparing distances first is the mistake the exam is built to catch."
- SHOW: «OSPF» row 2 wins: a text-primary ring + ✓ (Burst; sfx chime on key `ospf1`: the cold open's payoff); rows 1 and 3 drop to 45%
  with the why pill "lost: shorter prefix"; «hundred» row 2's "110" glows amber once; «static» row 1's "1" glows once
  (dimmed row, glow only, no mark); «answer» a callback chip "Which route? → the /24" in the why lane's foot (desktop
  (610, 290) start; phone y 580 replacing the order line); «mistake» a ghost line "AD first?" with a neutral ✕ (19 / 700;
  desktop start-anchored (610, 250) in the why lane, above the callback (v2, motion S12: "beside" it ran past x 980);
  phone y 616 under the callback).
- Also on the words: «catch» the ghost line's ✕ pulses.

b2 SAY: "Here, both routes happen to point at North, so the packet goes the same way either way. But a static route and a learned route won't always agree, and when they don't, this rule decides where the packet goes."
- SHOW: (v2, motion S12: on the word "both" the why pills fade, so the arrows below leave the card into an empty lane;
  the callback and "AD first?" stay) «North» both rows' "via 172.16.1.2" cells glow, and one short arrow "→ North" leaves them
  (the card's right edge);
  «agree» a what-if: the arrow splits in two (dashed), one "→ North", one "→ ?" (neutral); «decides» the /24's arrow turns
  solid with ✓, the dashed one fades.
- Also on the words: «both» the two via cells glow (before the arrow) and the why pills fade; «packet» a small packet chip runs along the "→ North" arrow; «static» row 1 glows; «learned» row 2 glows.

b3 SAY: "You've seen this already. In Lab twenty-six, before you removed the static routes, HQ held a static route to South's whole slash twenty-four, and an OSPF route to just one address, ten dot two dot zero dot one, slash thirty-two. Your ping to South used the OSPF slash thirty-two, because it's longer."
- SHOW: (v2, motion M12: a LabStrip can't hold typed route lines, so the lab's two lines are a second RouteTable card,
  the one drawing for route lines) «already» NestBars, b2's callback and "AD first?" fade to 0 (nothing drawn over them;
  v3, motion confirmation N12: the callback at (610, 290) sat where the lab card draws; b6 brings "AD first?" back); «Lab» a RouteTable card
  (`line`, title "Lab 26 · step 3") in the stage, desktop x 60–900, y 300–440 (title y 326, rows y 366 / 400), phone x
  24–516, y 290–420 (title y 316, rows y 350 / 384); «twenty-four» row 1 types "S 10.2.0.0/24 [1/0] via 172.16.2.2";
  «thirty-two» row 2 ("O 10.2.0.1/32 [110/2] via 172.16.2.2", typing from the word "OSPF", below) glows its "/32" (`ring:
  ['len']`); «ping» a packet chip "to 10.2.0.1" (desktop at the card's left edge, (60, 450) start-anchored under it; phone
  in the why lane, y 250); «longer» row 2 gets `ok` (✓) and the pill beside it retypes "/32 > /24" (desktop start-anchored (520, 400),
  row 2 ends at x ≈ 490; phone the why lane, replacing the packet chip).
- Phone: each lab row is one mono-19 line ("O 10.2.0.1/32 [110/2] via 172.16.2.2" = 36 characters ≈ 410 units); the why
  lane (y 250) shows "/32 = one address", then the packet chip, then "/32 > /24", one at a time.
- Also on the words: «removed» the title retypes "Lab 26 · step 3 (before step 4)" (`titleP`, 0.6 s); «HQ» the title gains
  "HQ · " at its start (desktop; on the phone "HQ" is spoken only, the title stays 31 characters ≈ 330 units); «OSPF» row 2
  starts typing (its "/32" glows on the word "thirty-two"); «address» a pill "/32 = one address" beside row 2 as it types
  (desktop start-anchored (520, 400); phone the why lane).

b4 SAY: "Your turn. A packet for ten dot one dot three dot nine arrives at HQ. Which route carries it? Use the same two steps: which routes contain it, then which is longest."
- SHOW: «turn» the lab card fades; NestBars returns with no marker (reset); the table's rows return to full with no dots,
  no ring, no why pills (reset); a "Your turn" pill (desktop (610, 290), phone the lower lane (40, 580)); «nine» marker 2 drops at
  10.1.3.9 with its tag; «contain» a soft pulse runs down the three bars (no ✓ yet); «longest» the prefix column glows.
- Also on the words: «carries» a "?" pill by the marker; «steps» two small step tags in the why lane: "contains? → longest?".

b5 SAY: "The static slash twenty-two. Ten dot one dot three dot nine isn't inside the slash twenty-four, so that route isn't even a candidate. Of the two left, slash twenty-two is longer than slash zero. If you checked what contains the address before you compared lengths, that's exactly the method."
- SHOW: «static» row 1 rings + ✓; «inside» a neutral ✕ in the /24 row beside the marker and row 2 drops to 35% with
  "not a candidate"; «left» ✓ on the /22 and /0 crossings; «longer» the pill "/22 > /0" in the why lane; «method» rail
  chip 1 pulses.
- Also on the words: «candidate» row 2's "not a candidate" tag types (the dim starts on "inside"); «checked» step tag 1 glows; «compared» step tag 2 glows.

b6 SAY: "On the exam the numbers change, but the trap doesn't. A static route to ten dot twenty dot zero dot zero, slash sixteen, and an OSPF route to ten dot twenty dot thirty dot zero, slash twenty-four. For a packet to ten dot twenty dot thirty dot seven, the OSPF slash twenty-four wins. Longest prefix first, always."
- SHOW: «exam» HQ's rows and NestBars fade to 0 (reset) and the card's title retypes "On the exam" (RouteTable `titleP`); «sixteen» row A ("S 10.20.0.0/16 [1/0]",
  typing from the word "static", below) glows its "/16"; «twenty-four» row B ("O 10.20.30.0/24 [110/20]", the compare page's
  drill as written there) glows its "/24"; «seven» a packet tag "to 10.20.30.7" at the card's left; «wins» row B rings + ✓, row A drops to 45% "lost:
  shorter prefix"; «always» rail chip 1 glows.
- Also on the words: «trap» the ghost "AD first?" tag reappears with its neutral ✕; «static» row A starts typing (its "/16" glows on "sixteen"); «OSPF» row B starts typing (its "/24" glows on "twenty-four").

Motion: one main mover per beat (rail text → the win → the split arrow → the lab lines → marker 2 → the win → the exam
rows). Longest run with nothing new: 11 words.
Phone: rail chip 1 "1 Prefix"; why pills one at a time in the lane y 250; the order line, the callbacks, "AD first?" and
"Your turn" in the lower lane (y 580 / 616, two at a time at most); the lab card at y 290–420 (NestBars at 0 then);
NestBars as in contains (bars y 330 / 380 / 428, axis y 500).

### 7 · ad — Rule two: administrative distance (`rs-ad`, new; RulesRail, RouteTable `line` / `split`, AdLadder)
Set from frame 1: the rail (chip 1 lit "1 Longest prefix", chips 2–3 dashed); an empty HQ card (RouteTable `line`, title
"HQ# show ip route"; desktop x 40–560, y 84–262; phone x 24–516, y 78–200, title y 104, rows y 140 / 174); desktop's right
column (x 600–920, y 84–262) empty; on the phone two lanes under the card, lane A y 236 and lane B y 268 (one pill each at
a time; v2, phone M13); Part 1's AdLadder (desktop `h`, axis x 80–880 at y 380, lanes −34 / +40 / −70 / +76; phone `v`, axis x 64 from y
110 to y 620) with `axisO` 0 and no chips. Part 1's final scene put seven distances on this same ladder (1, 20, 90, 110,
170, 200, 250); this scene recalls them on their words and adds 0, 120 and 255.

b0 SAY: "Rule two only comes into play when rule one ties: two routes to exactly the same prefix, from different sources. Then the source with the lower administrative distance wins. As you saw last class, administrative distance is the router's trust ranking of route sources. Lower means more trusted."
- SHOW: «two» rail chip 2 lights "2 Lowest AD" (phone "2 AD"); «ties» two dashed row slots (RouteTable `slot`, `code: '?'`) with an "=" between their
  prefix cells; «sources» their code cells show "?" and "?"; «lower» a small tag "lower wins" beside the slots (phone: lane A, (40, 236)); «saw»
  desktop: a callback chip "Part 1" by the ladder's place, (80, 300) (it fades on b3's word "trust", before "connected 0"
  lands there; v2, motion S13); phone: no separate chip (v2, phone M13: it sat on the pill); lane A's tag retypes "lower
  wins · Part 1";
  «ranking» desktop: the ladder's axis draws (`axisO`, 0.6 s, ticks 0 … 255); phone: lane A retypes the pill "trust ranking
  · Part 1"; «trusted» desktop: the arrow "← lower = more trusted" under the axis's left end (y 492); phone: lane B "↑ lower
  = more trusted".

b1 SAY: "Say OSPF also learned ten dot one dot zero dot zero, slash twenty-two, the very prefix of HQ's static summary. A packet for ten dot one dot one dot nine matches both, with the same length, so rule one can't choose. Static's distance is one, OSPF's is one hundred ten, so the static route wins."
- SHOW: «OSPF» slot 2 types "O 10.1.0.0/22 [110/2] via 172.16.1.2"; «summary» slot 1 types "S 10.1.0.0/22 [1/0] via
  172.16.1.2"; «nine» a packet tag "to 10.1.1.9" at the card's left and ✓ candidate dots on both rows (scene-level);
  «length» both "/22" glow (`ring: ['prefix']`) with "=" between them; «choose» rail chip 1 dims to 60% ("tied"); «Static's»
  row 1's "1" glows (`ring: ['ad']`); «hundred» row 2's "110" glows; «wins» row 1 gets `ok` + a ring, row 2 drops to 45%
  with a why-pill "lost: AD 110" (desktop beside row 2; phone lane A, replacing b0's pills).
- Also on the words: «twenty-two» slot 2's "/22" glows as it finishes; «prefix» an "=" ghosts between the two slots.

b2 SAY: "And the losing route doesn't even appear in the routing table. Show ip route lists only the winner for each prefix. That's exactly how your floating static route from last class stays hidden: distance two fifty loses to one until the main route disappears."
- SHOW: «appear» row 2 gets `strike` (an amber line, then 40%) and slides out of the card (`dx`, 0.5 s); «winner» row 1 pulses;
  «floating» a small card "R1# show ip route" (desktop: the right column x 600–920, RouteTable `split`: "S* 0.0.0.0/0
  [1/0]" / "via 203.0.113.2"; phone x 24–516, y 290–430, title y 316, `line` rows y 350 / 384: "S* 0.0.0.0/0 [1/0] via
  203.0.113.2") with under it the `ghost` row "S* 0.0.0.0/0 [250/0] via 192.0.2.1" and a "hidden" tag (desktop under the
  card; phone end-anchored at x 506 on the ghost row's line, which ends at x ≈ 428); «fifty» "250" glows; «disappears» the main row
  fades to a ghost and the floating row glides up into its place (`at`), solid, tag "floats in" (amber) — the what-if
  demo (1.5 s), then both return. (This is R1's table, in the clinic: Part 1's floating scene, recalled.)

b3 SAY: "Here's the trust ranking from last class. Connected networks, zero, the most trusted of all. Static, one. External BGP, twenty. EIGRP, ninety. OSPF, one hundred ten. RIP, one hundred twenty. External EIGRP, routes EIGRP brought in from outside, one seventy. Internal BGP, two hundred. And your floating static, two fifty. Today we add one more: two fifty-five, which means the route is never installed."
- r1 (lead: Part 1's final now teaches connected 0 and RIP 120 too; beginner #5): the whole ranking is recalled from last class, only 255 is new; «Connected» lands first; «brought→copied3»; «Today→three3» (only the 255 chip is a fresh ghost now); «RIP→info3».
- SHOW: «trust» the R1 card and the desktop "Part 1" callback fade to 0 (phone: the HQ card, the R1 card and lanes A / B
  fade to 0 and the `v` axis draws); chips pop on
  their words, at Part 1's final-scene lanes on desktop (lane 0: static 1, EIGRP 90, EIGRP ext 170, floating 250; lane 1:
  eBGP 20, OSPF 110, iBGP 200): «Static» "static 1"; «External→ext3» "eBGP 20", and on desktop the ladder's tick NUMBERS fade (per shared request R10: `tickNumO` 1 → 0
  over 0.4 s; the chips carry their own values from here; the motion review M8 found lane-1 chips covering "100" and
  "200"); «EIGRP» "EIGRP 90"; «OSPF» "OSPF 110"; «copied»
  "EIGRP ext 170"; «Internal» "iBGP 200"; «floating» "floating 250"; «three» three dashed chip outlines at 0, 120 and 255
  (the new ones' places); «Connected» "connected 0" (lane 2, clamped to start at x 40: x 40–192); «RIP» "RIP 120" (lane
  2, x 404–508); «installed» "never installed 255" (lane 3, clamped to end at x 920: x 672–920). The three new chips carry
  a small "new" tag (19 / 700) for the rest of the scene, on the chip's own baseline (per shared request R11 `tag.side`;
  v2, phone M13 + the desktop equivalent: a tag UNDER "connected 0" landed on "static 1"): desktop connected 0 and RIP
  120 'right' (x 200–242 / 516–558, lane 2), never installed 255 'left' (x 622–664, lane 3); phone all 'right' (248–290 at
  y 96, 200–242 at y 356, 344–386 at y 632).
- Also on the words: «Information→info3» the new "RIP 120" chip glows once (v2: the name is glossed; the beginner review
  found RIP never expanded); «fifty-five→ff3» the dashed outline at 255 glows before its chip pops.
- Phone (`v`, 2 units an AD): chips start-anchored at x 88 beside their value, with Part 1's settled `dy` table (v1.1:
  0 → −14, 1 → +14, 20 → +6, 110 → −6, 120 → +6, 250 → −12, 255 → +12, the rest 0; centres at y 96 / 126 / 156 / 290 /
  324 / 356 / 450 / 510 / 598 / 632, never closer than 30 for 28-unit pills; scratchpad l21/rc/checks.py) and the arrow on
  two lines "↑ lower =" / "more trusted" at `arrowAt` (330, 190) (per shared request R12; v2, phone M13: at (260, 96) it
  met connected 0's "new" tag at 248–290), clear of every chip (eBGP 20 at y 156 ends x 192; EIGRP 90 sits at y 290).

b4 SAY: "Here's how I remember it. What you set up yourself is trusted most: the cable you plugged in, zero, and the route you typed, one. Then the routing protocols, from external BGP, twenty, to RIP, one hundred twenty. Routes that arrived second-hand sit near the bottom: external EIGRP, and internal BGP, passed between BGP routers inside your own network. Your floating static sits below them, on purpose. Learn all nine by heart; two fifty-five you only need to recognise."
- r1 (teacher M1, SME I2, lead: the list matches Part 1's nine): new cues «RIP→rip4», «floating→floating4», «purpose→purpose4», «recognise→recognise4»; «external#2→copied4»; «heart» now lights all nine chips.
- SHOW: «yourself» the arrow "lower = more trusted" fades on both layouts (v1.1: on desktop the brackets' row takes its place
  under the axis; on the phone the first bracket's label, at x 350 beside the 0 / 1 chips, would cross it) and a
  bracket under the axis spans the "connected 0" and "static 1" chips (desktop x 40–192, y 482, below the lane-3 chip's
  bottom at 470, label "you set them up" 19 / 700 at y 508; phone: a vertical bracket right of the chips at x 330, label at
  x 350, ending at x ≈ 508); «plugged» "connected 0" glows; «typed» "static 1" glows; «protocols» a bracket spans eBGP 20 →
  RIP 120 (desktop x 143–456, y 482) "routing protocols" (phone: two lines, "routing" / "protocols", since one line would
  run past x 516); «heart→heart4» (v2, teacher S16 + beginner S9: the aid's one exception, said and drawn) the
  "routing protocols" bracket's left end glows; «external→ext4» the "eBGP 20" chip gets an amber ring (`warn` + a soft glow:
  "learn this one") that stays for the rest of the scene; «second-hand» a bracket spans EIGRP ext 170 → iBGP 200 (desktop x
  613–707, y 482) "second-hand"; «bottom» that bracket glows. (Brackets are scene-level drawing, not teacher marks: the chips
  already animated in.)
- Also on the words: «copied» "EIGRP ext 170" glows; «passed» "iBGP 200" glows.

b5 SAY: "One more example. If EIGRP and OSPF both offered South's ten dot two dot zero dot zero, slash twenty-four, EIGRP's route would win, because ninety beats one hundred ten."
- SHOW: «example» the brackets fade; the HQ card's rows are replaced (desktop: the ladder stays under the card; phone: the
  ladder fades and the card returns) by two rows: «EIGRP» "D 10.2.0.0/24 [90/130816]"; «OSPF» "O 10.2.0.0/24 [110/2]" (v2: the
  EIGRP metric is shown, never spoken: 256 × (10 + 501) = 130,816 for this /24 over a gigabit link, the SME review's figure,
  the same pair metric b3 then compares); «twenty-four» both "/24" glow "="; «ninety» row D gets `ok` + a ring; desktop:
  the ladder's "EIGRP 90" and "OSPF 110" chips glow; phone: a pill "90 < 110" in lane A (y 236).

b6 SAY: "And the trap: distance only ever compares routes to the same prefix. It never beats a longer prefix. You saw that with ten dot one dot two dot five."
- SHOW: «trap» rail chip 2 glows and a tag "AD: same prefix only" types (19 / 700; v2, phone M13: never under a rail chip,
  where it landed on the card's top edge; desktop the right column, start-anchored (620, 110); phone lane A, replacing "90
  < 110"); «never» rail chip 1 glows and a second tag "prefix: checked first" types (desktop (620, 140); phone lane A,
  replacing the first); «five» a callback chip "10.1.2.5: the /24 beat AD 1" (desktop the right column at (620, 184);
  phone lane B, y 268).
- Also on the words: «saw» the callback chip starts typing (it finishes on "five").

Motion: one main mover per beat (rail + slots → two rows typing → the strike + R1's floating row → ten ladder chips on
their words → three brackets → the EIGRP rows → the tags). Longest run with nothing new: ≤ 12 words (script).
Phone: the HQ card y 78–200, lane A y 236 and lane B y 268 (one pill each; b0 "lower wins" → "trust ranking · Part 1"
with "↑ lower = more trusted" in lane B; b1 "lost: AD 110"; b5 "90 < 110"; b6 the two rail tags, then the callback in lane
B); R1's card y 290–430 in b2; the `v` ladder fills the stage only in b3–b4 (the cards and lanes fade first); chip texts ≤
19 characters ("never installed 255" ≈ 230 units from x 88).

### 8 · metric — Rule three: metric (`rs-metric`, new; RulesRail, ClinicRouters `left`, RouteTable `line`, RuleFunnel)
Set from frame 1: the rail (chips 1–2 lit, chip 3 dashed); Part 1's ClinicRouters at full — desktop `left` (HQ (240, 110),
North (100, 340), South (380, 340), s 0.75; names on; the right column x 480–920 free), phone `top` (HQ (270, 100), North
(96, 286), South (444, 286); the lower band y 390–640 free); no costs yet; South's LAN chip off. HQ's card (RouteTable
`line`, title "HQ's route to South") in the right column (desktop x 480–920, y 84–262, title y 110, rows y 150 / 184 /
218; phone the lower band, y 400–534, title y 418, rows y 452 / 486 / 520), empty. Sum pills sit in the bottom lane
(desktop x 40–450, y 466–516, two pills side by side; phone y 572 / 606, under the card's third row; v2, phone S8). Link
cost chips sit at the `left` / `top` anchors of shared request R13 (desktop HQ–North (141, 207), HQ–South (339, 207),
North–South (240, 374); phone (158, 170), (382, 170), (270, 320); motion S23: Part 1's spec had them for `full` only).

b0 SAY: "Rule three: metric. When one protocol offers several paths to the same prefix, the lowest metric wins. You met OSPF's metric last class: cost, added up over the links the packet leaves through, plus the destination network itself."
- SHOW: «three» rail chip 3 lights "3 Lowest metric" (phone "3 Metric"); «paths» two dashed `traces` from HQ to 'lan:South'
  (direct; through North), tone neutral; «lowest» a pill "lowest wins" beside the card's title; «cost» `links[…].cost` "1" on
  each of the three links (R13 anchors); «destination» (v2, the brief's cost-rule decision, teacher M3: the rule is stated
  so b1's sums come out right, outgoing interfaces plus the destination network's own cost) South's LAN chip "10.2.0.1/32"
  (`lans.South`) gets its own cost "1" as the same r 16 cost circle at the chip's left end (`lans.South.costChip`, per shared
  request R14; phone M11 / motion M26: a "cost 1" tag after the chip ran off the phone frame).
- Also on the words: «added» the direct path's link cost pulses; «leaves» the arrow of travel shows on the direct link (out of HQ's G0/1).

b1 SAY: "HQ to South's loopback, which stands in for South's LAN: ten dot two dot zero dot one. Directly, the cost is one plus one: two. Through North, it's one plus one plus one: three. Both are OSPF, so the metric decides. Cost two wins, and it's the only path HQ installs."
- SHOW: «Directly» the direct trace turns solid; «plus» the sum pill "1 + 1 = 2" types beside it (its second "1" pulses with
  South's LAN cost circle: the destination's own cost, as b0 said); «North» the via-North
  trace turns solid; «three» "1 + 1 + 1 = 3"; «decides» the card types two rows: "O 10.2.0.1/32 [110/2] via 172.16.2.2"
  and, dashed, "O 10.2.0.1/32 [110/3] via 172.16.1.2"; «wins» row 1 rings + ✓; «installs» row 2 slides out (`dx`: not
  installed).
- Phone: the sums at y 572 / 606 ("1 + 1 = 2", "1 + 1 + 1 = 3", ≤ 13 characters); the rows one `line` each.
- Also on the words: «loopback» South's LAN chip "10.2.0.1/32" glows; «stands→stands1» (v2, the brief's gloss list:
  "loopback as a LAN") a note line types in the card's first row slot, "South's LAN = loopback 10.2.0.1" (19 / 700; desktop
  (500, 150); phone (40, 452)); «LAN→lan1» the LAN chip pulses. The note fades on the word "decides" as the rows type.

b2 SAY: "If the costs tie, the router keeps both. In Lab twenty-six, HQ's route to the small network on the cable between North and South showed two via lines with the same cost. That's equal-cost multipath, or ECMP: the traffic is shared across both paths."
- r1 (beginner #4): "the small network on the cable"; «cable→link2».
- SHOW: «tie» both traces glow equally; «Lab» the card's title retypes "HQ's routes" (`titleP`; v2, phone S8: it now
  holds a route that isn't to South) and a small tag "Lab 26 · step 3" types after it (desktop end-anchored (900, 110); phone
  end-anchored (506, 418)); «link» the North–South line glows and its label "172.16.3.0/30" comes on INSIDE the triangle
  (R13 `label.at`: desktop (240, 316), phone (270, 250)); «same» the card types "O 172.16.3.0/30 [110/2] via 172.16.1.2" with a second line
  "[110/2] via 172.16.2.2" under it (RouteTable `cont: true`: indented to the AD column on both layouts, 38 characters ≈
  433 units; on the phone it is the card's third line); «ECMP» a pill "ECMP"; «shared»
  two `pkts` alternate on the two paths HQ → North → the link and HQ → South → the link (loop, 1.2 s each).

b3 SAY: "Here's the trap. A metric only means something inside its own protocol. Take OSPF's cost of two, and an EIGRP metric, say one hundred thirty thousand, eight hundred sixteen. They measure completely different things, like kilometres and kilograms. That's why administrative distance exists: it decides between protocols, and the metric decides within one."
- r1 (lead): the six-digit metric ends its own subtitle chunk ("say one hundred thirty thousand, eight hundred sixteen."); cues unchanged.
- SHOW: «trap» ClinicRouters and the card fade to 0; two route chips appear side by side (desktop centred at (300, 250) and
  (660, 250); phone stacked, start-anchored at x 60, y 200 / 300, so both "[" sit at character 15 and a vertical bracket can
  join the two AD values and another the two metrics): "O 10.2.0.0/24 [110/2]" and "D 10.2.0.0/24 [90/130816]" (v2, SME
  S3: ONE prefix, as ad b5, because two routes to different prefixes are never compared by distance or metric; the EIGRP
  number is real for this /24: 256 × (10 + 501) = 130,816); «two» the "2" glows; «sixteen» the "130816" glows; «different» a neutral "≠" between the two metric values;
  «kilometres» two unit tags under them, "km" and "kg", with "≠" (the analogy drawn, 22 / 800); «between» a bracket over
  the AD values "AD: between protocols"; «within» a bracket under the metrics "metric: within one protocol".
- Also on the words: «metric» both chips' metric cells glow.

b4 SAY: "So here are all three rules, in the order the router uses them. One: longest prefix. Two: for the same prefix, the lowest administrative distance. Three: within one protocol, the lowest metric, and ties share the traffic."
- SHOW: «rules» the chips and tags fade; RuleFunnel (Part-2 drawing: three stacked filter bars, desktop x 200–760, y
  120 / 230 / 340, h 64; phone x 40–500, y 130 / 270 / 410, h 90 with two-line text) draws its outlines; three candidate
  chips (S /22, O /24, S* /0) wait above it; «One» bar 1 types "1 · Longest prefix" and the chips drop into it: two stop
  (/22, /0), the /24 passes; «Two» bar 2 types "2 · Same prefix: lowest AD"; «Three#2→r3» bar 3 types "3 · One protocol: lowest
  metric"; «ties» its sub "ties → ECMP" types (19 / 700).

b5 SAY: "On the exam: route selection checks prefix length first, and the longest wins, then administrative distance, then metric. Know the distances: connected zero, static one, eBGP twenty, EIGRP ninety, OSPF one hundred ten, RIP one hundred twenty, external EIGRP one seventy, iBGP two hundred, and a floating static, often two fifty."
- r1 (SME I1: the objective's words "prefix length"; lead: the list matches Part 1's nine).
- PIN: `{ type: 'exam', at: 'bottom' }` (the card text is this narration, a static card; the funnel stays above it).

b6 SAY: "Page seven has a route lookup tool. Type any destination, and it shows which routes match and which rule decides. Try it tonight."
- PIN: `{ type: 'page', page: 'route-selection', at: 'bottom' }` with its "Read this page ▸" button (opens page 7 at the
  `route-lookup` tool); a static card, like every pin.

Motion: one main mover per beat (rail + traces → the sums → the rows → the ECMP packets → the two chips → the funnel bars
filling → the pins). Longest run with nothing new: 11 words (pins excluded).
Phone: ClinicRouters `top` (y 70–370), the card in the lower band (y 400–534: title 418, rows 452 / 486 / 520), the sums
under it at y 572 / 606; the trap's chips stacked at x 60 (y 200 / 300) with the two brackets; the funnel's three bars at
y 130 / 270 / 410 (two-line text, 20 / 800).

### 9 · nat-why — Private addresses on the backup line (`nat-why`, new; TwoDoors, PktChip, NatWords)
Set from frame 1: TwoDoors (Part-2 drawing; desktop in x 40–600, phone y 60–470; see "Part-2-only drawings") at full,
names only on the nodes the beats name (R1, FrontDesk, WebHost appear with their words; SW1, ExamRoom, Records and the two
providers are drawn unlabelled at 70% until their names come on in b0); both provider links solid, the backup link through
its small cable modem (v2, motion M13 / phone M7: desktop (242, 216), phone (150, 210), so b5's boundary passes under it,
not through it); the right panel (desktop x 516–920, y 84–500; phone y 480–650) empty. The dock lane holds the board's
card 2 from b0 on. Every PktChip here is 220 wide (per shared request R15, PktChip `w`), its address and its port on
separate lines.

b0 SAY: "Job two: the backup line. Here's R1, the main clinic's edge router from your clinic file, with its main internet line on the right and the backup on the left. The front desk PC sends a request to WebHost, a web server out on the internet. Today the main line is down, so R1's floating static route sends it out the backup."
- SHOW: «Job» the dock chip "Backup line · PCs: no replies" (np-1-5 DockChip, `red: 'no replies'`; desktop start x 40,
  phone end x 506); «R1» R1's name; «file→file0» a small tag "clinic file" under R1's name (desktop start-anchored (360, 304);
  phone end-anchored (236, 300); it fades on b1's word "source"; v2, the R1-vs-HQ decision: open b6 showed the two files, this
  repeats it where R1 is drawn); «main#2→mainline» the right-hand provider link glows with its tag "main" (19 / 700) and its
  provider's name "ISP" comes on; «backup#2→bkline» the left link's tag "backup" and the name "BackupISP"; «front»
  FrontDesk's name and its glow; «request» a PktChip (np-1-3, w 220; lab "request", ip line empty) forms at FrontDesk;
  «WebHost» WebHost's name; «server→srv0» its sub "web server" (19 / 600) under the name (v2, beginner S6: WebHost was never
  introduced); «down» the main link gets a red ✕ and greys (a real fault); «floating» a tag beside R1 "floating static ✓"
  (desktop (400, 262) start; phone start-anchored (24, 470), under the PCs' addresses, where nothing else is until b4; it
  fades on b1's word "source"; v2, phone M7: at (330, 262) it sat on the parking box); «out#2→out0» the chip runs R1 → backup provider →
  internet → WebHost (1.2 s) and parks beside WebHost (desktop (640, 90), x 530–750, right of WebHost's icon; phone (290,
  172), x 180–400, y 134–210, under the cloud and left of the main provider; v3, phone confirmation N4: WebHost's phone sub
  "web server" fades as the chip arrives, its name stays).

b1 SAY: "The request may get there. But look at its source address: one ninety-two dot one sixty-eight dot ten dot eleven, a private address from chapter one point seven. WebHost replies to that address, and no router on the internet, the backup provider included, has a route to private addresses. The reply is lost."
- r1 (panel round 1, teacher M6 / beginner M1, lead: the Lab 5 sentence moved to its own beat, b2, where the learner's
  instinct is named first; the old b2–b5 are now b3–b6).
- SHOW: «there» a ✓ on the parked chip (v2, SME S12: "may", because real providers usually drop private sources at
  their edge; in Lab 27 it arrives); «source» the chip's ip line types "src 192.168.10.11" (b0's two R1 tags fade);
  «private» that line turns amber with a tag "private (RFC 1918)"; «replies» a reply chip (lab "reply", ip "to
  192.168.10.11") leaves WebHost; «internet→inet1» it enters the internet cloud; «included» the backup provider glows;
  «route» the reply stops at the cloud with a "?" pill; «lost» a red ✕ on the reply chip (a real fault); the reply stays
  with its ✕ to the end of the beat (r1: motion M3, the reply runs back WebHost → cloud → BackupISP and dies AT BackupISP,
  see visual-p2-d.md).

b2 SAY: "You might be thinking: the main line worked without any of this. It did, but only because back in Lab five, the main provider was given a route to the clinic's network: a lab shortcut no real provider would take. On the real internet, the main line would need NAT too."
- r1 (new beat, teacher M6 / beginner M1 / lead). Cue keys kept from the old b1 (worked1, given1, five1, real1) + new
  thinking2, shortcut2, nat2.
- SHOW: «thinking» the dead reply and the parked request fade; «worked» the greyed main link glows faintly (it worked
  before today); «given» the main provider glows; «five» (v2, teacher M4 + the brief's decision, Lab 27 step 3's own
  reason) a chip in the right panel, amber (a look-alike: a lab shortcut, not how the internet works): "Lab 5: the main
  ISP" / "was given a route to the clinic" (desktop start-anchored x 640, y 214 / 256 / 280; phone x 24, y 500 / 540);
  «shortcut» the chip gets a small "lab shortcut" tag; «real#2→real1» under it a tag "real internet: no route" / "to
  192.168.x.x" (desktop y 320 / 344; phone y 584 / 610); «NAT→nat2» a dashed "NAT?" pill on the main link (it fades on
  b3's "own" with the two right-panel tags).

b3 SAY: "So why does R1's own traffic get through? R1 sends from its own address on the backup link, one ninety-two dot zero dot two dot two. Like WebHost's address, treat it as a real public one. The backup provider is connected to that address, so its replies find their way home."
- r1 (beginner #8: one layer of pretend, not two; Part 1's sources b2 already taught the documentation ranges): «treat→documentation2» (the right-panel note "documentation ranges (1.7) = stand-ins for public IPs" still types, on screen only).
- SHOW: «own» R1 glows; «link» the backup link's tag retypes "backup · G0/2 192.0.2.2" (mono 19 for the address);
  «WebHost's→wh2» WebHost's address "198.51.100.10" (mono 19) types under its sub; «documentation» (v2, beginner M3 + the
  brief's decision: these are chapter 1.7's documentation ranges standing in for public addresses, so "private can't
  come home, but this other reserved address can" no longer sounds contradictory) a tag in the right panel "192.0.2.2,
  198.51.100.10:" / "documentation ranges (1.7)" (desktop start-anchored x 640, y 150 / 174; phone x 24, y 500 / 524, "doc
  ranges (1.7) =" / "stand-ins for public IPs"); «public→pub2» the tag's last line types "= stand-ins for public IPs"
  (desktop y 198; phone already in line 2) and both addresses glow once; «connected» the backup provider glows with its
  link; «home» a small chip "from 192.0.2.2" makes the round trip R1 → backup provider → R1 with ✓ (1.0 s).
- Also on the words: «sends» a small chip forms at R1 (label "R1's own"); «provider» the backup provider glows (before its link glows on "connected").

b4 SAY: "That's the fix. If R1 rewrites the front desk's packets so they come from one ninety-two dot zero dot two dot two, the replies come back to R1, and R1 rewrites them back. That rewriting is network address translation: NAT."
- SHOW: «fix» the documentation tag fades; a new request chip "src 192.168.10.11" leaves FrontDesk and parks AT R1, touching
  its right side (v2, motion M13 / phone M7: desktop (480, 324), x 370–590, y 286–362, clear of R1's and SW1's icons (x ≤ 348) and of
  the "floating static ✓" tag; phone (404, 300), x 294–514, y 262–338, clear of R1 and SW1 at x ≤ 291); «rewrites» on the
  spot its src strikes (amber: this changes; the rewrite happens at R1, not in a far-off chip: the 1.3 lesson); «come» it
  retypes "src 192.0.2.2"; «replies» it runs out, and a reply "to 192.0.2.2" comes back and parks in the same spot;
  «rewrites#2→rwb3» the reply's dst strikes and retypes "to 192.168.10.11"; «translation» it runs to FrontDesk with ✓ (no
  chip is left at R1 when b5's grid draws); «NAT» a `nat` glyph pill "NAT" on R1.

b5 SAY: "NAT has its own words for these addresses, and the exam uses them. Inside means your network, and outside means the internet. Local is an address as seen from inside, and global is how it's seen from outside. So the front desk's real address is its inside local address. The public address it appears as is its inside global address."
- SHOW: «own» the right panel's NatWords grid (Part-2 drawing: 2 × 2, rows "inside" / "outside", columns "local" /
  "global") draws its frame; «Inside» a dashed boundary across the map between the providers and R1 (v2, motion M13 /
  phone M7: desktop y 236, under the modem (bottom y 229) and above R1's icon (top y 242), with "outside" start-anchored at
  (40, 226) and "inside" at (40, 258); phone y 238, "outside" centred at (280, 226) and "inside" start-anchored at (346,
  254) (v3, phone confirmation N12: at (335, 252) its first letter touched the main link), both clear of the two links) with "inside" and the grid's row label "inside"; «outside» "outside" and the grid's
  second row label; «Local» column header "local"; «global» column header "global"; «real» cell inside-local types
  "192.168.10.11" with sub "real address" (19 / 600); «appears» cell inside-global types "192.0.2.2" with sub "seen
  outside".
- Desktop grid (v2: two 164-unit cells hold a 13-character address in mono 19 ≈ 148; the old 140-unit cells didn't): x
  516–920, y 290–450; row-label column x 516–592 (labels end-anchored at 586), cells 164 × 80 (x 592–756 / 756–920),
  column headers at y 282; clear of the map (Records' icon ends x 498, its address line is at y 504, under the grid).
- Phone grid (v2, phone M8: 2 × 230 + labels was 535 units in a 492 frame): row-label column x 24–104, cells 200 × 66 (x
  104–304 / 304–504), column headers at y 486, rows y 494–560 / 560–626; values mono 20 ("192.168.10.11" ≈ 156); subs ≤ 13
  characters on both layouts: "real address", "seen outside", "server's real", "usually same".

b6 SAY: "The server's side has names too. Its real public address is the outside global address, and outside local is how it looks from inside, which is usually the same. Inside local and inside global are the two you'll use most."
- SHOW: «server's» WebHost glows; «global» cell outside-global types "198.51.100.10" with sub "server's real";
  «same» cell outside-local types "198.51.100.10" with sub "usually same" (the same address, seen from inside); «most» the two inside cells glow.
- Also on the words: «local» the outside-local cell's frame glows (before its text on "same").

b7 SAY: "Here's the one people trip on. Inside global sounds as if it belongs to the internet, but it's still your front desk PC, just as the internet sees it. Inside or outside says whose device it is; local or global says who's looking. If that feels slippery now, that's normal: the translation table in a minute makes it concrete."
- r1 (new beat, teacher M2 + lead: the inside-global mix-up named and normalised).
- SHOW: «trip» the inside-global cell glows amber; «global→ig7» its header "global" pulses; «belongs» a dashed arrow from
  the cell toward the cloud with a small "?" (the wrong reading); «front» the arrow swings back to FrontDesk (it fades) and
  FrontDesk glows; «sees» the cell's sub "seen outside" glows; «whose» the row labels get a bracket "whose device"
  (desktop left of the row labels; phone over them); «looking» the column headers get a bracket "who's looking";
  «normal» both brackets settle; «table» the grid steps back to 70% (pat-table's table comes next).

Motion: one main mover per beat (the request's trip → the lost reply → the Lab 5 chip → R1's own round trip → the
rewrite at R1 → the grid's labels → the outside cells → the mix-up on the grid). Longest run with nothing new: ≤ 12 words (script).
Phone: TwoDoors in y 60–470 (cloud (200, 90), WebHost (420, 90), backup provider (110, 190), the modem (150, 210), main
provider (430, 190), R1 (270, 270), SW1 (270, 330), PCs at y 400; names 19, addresses mono 19 only where spoken); chips park
at (404, 300), x 294–514, y 262–338 (w 220), beside R1 and clear of WebHost (y ≤ 118) and of the PCs' names (y 436); the
right panel (y 480–650) holds at most two tags at a time in b0–b4, then the grid (b5–b7).

### 10 · nat-kinds — Three kinds of NAT (`nat-kinds`, new; NatKinds)
Set from frame 1: three empty dashed panels (desktop x 40–320 / 340–620 / 640–920, y 84–470; phone stacked x 24–516,
y 76–250 / 262–436 / 448–622). The dock chip stays.

b0 SAY: "There are three kinds of NAT, and the difference is how many inside devices share each public address. First, static NAT: one to one. One private address always maps to the same public address."
- SHOW: «three» the three panels pulse once; «share» a small "inside → public" axis label in each panel's foot (19 /
  700); «static» panel 1's title "Static NAT"; «one» its sub "one-to-one"; «maps» an inside device glyph and a "public"
  tile joined by a fixed double arrow (no addresses).

b1 SAY: "That's for a server the outside must reach at a fixed address. Say the clinic hosted its own booking server: static NAT would give that one server its own public address. It costs one public address per server."
- r1 (teacher S, a concrete static NAT example): new cue «booking→booking1».
- SHOW: «server» the inside glyph becomes a server glyph "server"; «reach» an outside user glyph sends an arrow in to the
  public tile and on to the server, ✓; «costs» a tag "1 public address per server".

b2 SAY: "Second, dynamic NAT: a pool. Inside devices borrow a public address from the pool while they're active, and give it back afterwards. A pool of ten addresses, two oh three dot zero dot one thirteen dot ten through dot nineteen, serves ten devices at a time. An eleventh device's traffic is dropped until an address is released and times out."
- SHOW: «Second» panel 2's title "Dynamic NAT"; «pool» its sub "borrowed from a pool"; «borrow» a PC glyph takes a tile
  from a small pool (2 rows × 5 tiles); «back» the tile returns; «nineteen» the pool's range types "203.0.113.10 – .19"
  (mono 20) and the ten tiles number ".10" … ".19"; «ten#3→ten2» ten PC glyphs each take a tile (1.2 s), the pool shows
  "10 in use" (amber); «eleventh» an eleventh PC's arrow stops at the empty pool with a neutral ✕ (blocked by design: the pool is
  full; v1.1 colour rule); «released» one tile returns, and the eleventh PC takes it (✓).
- Also on the words: «active» the PC's borrowed tile glows; «addresses» the pool's ten tiles draw empty (numbers come on "nineteen").
- Also on the words: «through» the range starts typing "203.0.113.10 –" (it finishes on "nineteen").

b3 SAY: "Third, port address translation, PAT, also called NAT overload. Many inside devices share one public address at the same time, and the router tells their conversations apart by port number. This is what nearly every home and office router does."
- SHOW: «Third» panel 3's title "PAT"; «overload» its sub "NAT overload"; «Many» four PC glyphs with arrows toward
  one public tile; «port#2→port3» each arrow gets a small port tag ":port" (19 / 700); «home» a small house glyph (np-1-6 SiteBox,
  s 0.4) with "home router" (19 / 700) in the panel's foot.
- Also on the words: «share» the four arrows converge on the tile (the four PCs appear on "Many"); «conversations» the arrows glow one by one.
- Also on the words: «time» the four arrows reach the tile together.

b4 SAY: "So: static is one to one, dynamic borrows from a pool, and PAT is many to one, told apart by ports. On the backup line, R1 runs PAT on its one address, one ninety-two dot zero dot two dot two."
- SHOW: «static» panel 1 glows; «dynamic» panel 2 glows; «many» panel 3 glows; «R1» panel 3's public tile retypes
  "192.0.2.2" with the tag "R1 · backup line".
- Also on the words: «address» the tile's old text fades as "192.0.2.2" types.

Motion: one panel at a time; inside a panel one mover (the arrow, the pool filling, the converging arrows). Longest run
with nothing new: 11 words.
Phone: three panels stacked (174 tall each): title left (20 / 800), sub right (19 / 600), the picture across the panel;
the pool as 2 × 5 tiles 36 × 30 with ".10" … ".19" mono 19 (np-1-7 `AddrTiles` / `AddrGrid` for the tiles, motion's reuse
note). v2 (motion C5, settled here rather than at build): on the phone the ten borrowing devices are ten small dots (r 6)
in a row under ONE PC icon, and the eleventh is a dot with its neutral ✕; desktop keeps PC glyphs.

### 11 · pat-table — Two PCs, one address (`pat-table`, new; TwoDoors `pat`, PktChip, NatTable)
Set from frame 1: TwoDoors `pat` (TwoDoors' "pat" layout: desktop FrontDesk (80, 330), ExamRoom (80, 450), R1 (330, 390), a
dashed vertical boundary x 430 (y 270–510) with "inside" end-anchored at (420, 290) and "outside" start-anchored at (440,
290), the backup line (R1 → internet cloud (640, 390)) and WebHost (860, 390); phone: FrontDesk (90, 100), ExamRoom (90,
220), R1 (270, 160), boundary x 350 (y 70–250), WebHost (460, 160)); the NatTable frame with its three headers "Inside
local · Inside global · Outside" (desktop x 40–920, y 70–230, header y 100; phone: two empty card outlines y 384–504 /
516–636 with no labels). No names yet except R1 (recalled). Every chip is a PktChip w 220 (per shared request R15) with
three lines: lab (top), address, port (v2, phone M6: "to 192.168.10.11:49200" on one line is 22 characters ≈ 251 units, wider
than the chip). One parking spot at R1 for every chip: desktop (316, 296) (x 206–426, y 258–334: above R1's icon, left of
the boundary at x 430, under the table); phone (270, 300) (x 160–380, y 262–338). A second chip waits OUTSIDE until the spot
is free: desktop (630, 300) (x 520–740, clear of the "outside" label, which ends x 510, and of the cloud, top y 360); phone
(404, 220) (x 294–514, y 182–258, at WebHost, covering its name while it waits).

b0 SAY: "Let's watch PAT keep two conversations apart. The front desk PC and the exam room PC both open a page on WebHost at the same time."
- SHOW: «conversations» the NatTable frame pulses; «front» FrontDesk's name + glow; «exam» ExamRoom's name + glow;
  «WebHost» WebHost's name + glow; «time» two small "page" request chips form at both PCs together.

b1 SAY: "The front desk sends from one ninety-two dot one sixty-eight dot ten dot eleven, source port forty-nine two hundred, to WebHost on port four forty-three. R1 rewrites the source to one ninety-two dot zero dot two dot two, keeps port forty-nine two hundred, and writes the pair into its translation table."
- SHOW: «sends» FrontDesk's request becomes a PktChip with "src 192.168.10.11" and slides to R1's parking spot; «port» its
  port line "port 49200" types; «forty-three» its top line (the lab line) types "to WebHost :443"; «rewrites» at R1
  the src strikes and retypes "src 192.0.2.2" (amber); «keeps» "port 49200" glows (unchanged); «table» table row 1 types
  cell by cell: "192.168.10.11:49200" | "192.0.2.2:49200" | "198.51.100.10:443" (phone: card 1's three labelled lines);
  the chip runs on to WebHost.

b2 SAY: "Now the exam room PC sends from dot twelve. And by chance, it also picked source port forty-nine two hundred. So here's my question for you. R1 can't use one ninety-two dot zero dot two dot two, port forty-nine two hundred, twice. What does it do?"
- SHOW: «twelve» ExamRoom's chip "src 192.168.10.12" slides to R1's parking spot (FrontDesk's chip has left for WebHost); «chance» its "port 49200" types amber; «question» a
  "?" pill at R1; «twice» a tag "taken" on row 1's inside-global cell; «do» the "?" pulses.
- Also on the words: «use» row 1's inside-global cell "192.0.2.2:49200" glows amber.
- Also on the words: «port#2→port2b» the ":49200" part of that cell glows.

b3 SAY: "It picks a different free outside port, here forty-nine two oh one. Source one ninety-two dot zero dot two dot two, port forty-nine two oh one, goes into the second row. If you saw that the port is what has to stay unique, you've got the whole idea of PAT."
- r1 (SME I6): "a different free outside port, here …"; cues unchanged.
- SHOW: «different» at R1 the chip's src retypes "src 192.0.2.2" (amber); «port» its port "49200" retypes "49201" (amber);
  «Source» row 2 types its first two cells "192.168.10.12:49200" | "192.0.2.2:49201"; «row» its outside cell
  "198.51.100.10:443" and the chip runs on to WebHost; «unique» the inside-global column glows down both rows (":49200" /
  ":49201").
- Also on the words: «port#2→port3b» the new ":49201" in row 2's inside-global cell glows.

b4 SAY: "Now the replies. WebHost answers both at the same public address, one to port forty-nine two hundred and the other to forty-nine two oh one. R1 looks up each port in its table, rewrites the destination back, and sends one reply to the front desk and the other to the exam room. Job two, done."
- SHOW: «replies» WebHost glows (the replies form on "both", below: PktChips "reply" / "to 192.0.2.2" / "port 49200" and
  "reply" / "to 192.0.2.2" / "port 49201"; v2, motion S14 + phone M6: never stacked at R1, where two 76-tall chips ran into
  the table and the cards: reply 1 runs to R1's parking spot, reply 2 waits at the outside spot); «looks» row 1's
  inside-global cell glows; «rewrites» reply 1's address line retypes "to 192.168.10.11" (amber; its port stays "port
  49200"); «front» it runs to FrontDesk with ✓ and reply 2 moves into the parking spot; «exam» row 2 glows, reply 2's lines
  retype "to 192.168.10.12" / "port 49200" (amber) and it runs to ExamRoom with ✓; «done» the dock chip retypes "Backup line ✓ · PAT" (mark `done`; sfx chime on key `done4`).
- Also on the words: «both» two reply chips form at WebHost; «address» they run back toward R1 (reply 1 to the parking spot, reply 2 to the outside spot); «other» the second chip's port "49201" glows.

b5 SAY: "Read the table one row at a time. Inside local is each PC's real address and port. Inside global is what the internet sees. Outside is the server. Every row is one conversation, and the port column is what keeps the rows apart."
- SHOW: «row» row 1 glows; «local» the "Inside local" header and column glow; «global» the "Inside global" column; «Outside»
  the "Outside" column; «conversation» row 2 glows; «apart» the two inside-global ports glow.
- Phone: the cards' labels glow ("Inside local", "Inside global", "Outside", 19 / 700 at x 40; values mono 20 end-anchored
  at x 500).

b6 SAY: "In Lab twenty-seven, WebHost sits behind the main provider, so the backup provider's test server, one ninety-two dot zero dot two dot two hundred, stands in for it. You'll give R1 a short list of the inside addresses to translate, and read this table with show ip nat translations. Pings have no port, so ICMP's query ID plays the part of the port."
- r1 (SME M3, lead; teacher M4's list line): WebHost sits behind the main provider in Lab 27, so the backup provider's test server stands in; R1's list of inside addresses named for one-trip b3; «stands→internet6» (WebHost dims), new «main→main6», «list→list6».
- SHOW: (v2, motion M12: np-1-4's LabStrip is one line + a sub line + up to two right-end items, so it is used that way,
  full width where nothing else is) «Lab» the boundary's two labels fade and its top end shortens to y 310 (v3, motion
  confirmation N11: they sat inside the strip band, and the strip's fill is a 12% tint), then a LabStrip, desktop x 40–920, y 238–302 (between the table, bottom 230, and the
  PCs; no chip is left by now), phone x 24–516, y 300–370 (under ExamRoom's name, above card 1): text "Lab 27 · steps 3–5"
  (phone "Lab 27"); «test» its sub types "a test server at the backup provider, 192.0.2.200, stands in for the internet"
  (desktop ≈ 75 characters ≈ 790 units; phone "test server 192.0.2.200 = the internet", 37 ≈ 390) and a server item (`dev:
  'server'`) pops at its right end (the backup provider's loopback, Lab 27 step 1); «internet» WebHost dims to 40% (the
  lab reaches the test server instead); «table» the table glows once; «translations» the strip's text appends "· show ip nat
  translations" (phone: the text becomes "Lab 27 · show ip nat translations", 33 ≈ 350); «port» the port cells dim to 50%
  with a tag "pings: no port" (desktop inside the table frame, end-anchored (900, 222); phone: the strip's sub retypes it);
  «ID» the tag retypes "ICMP query ID ≈ port".

Motion: one main mover per beat (the request chips → FrontDesk's rewrite + row 1 → the clash → the new port + row 2 → the
two replies → the column glows → the lab strip). Longest run with nothing new: 11 words.
Phone: TwoDoors `pat` in y 60–330 (one parking spot under R1 at y 262–338, one waiting spot at WebHost y 182–258; chips
fade after their run); the lab strip y 300–370 in b6; two cards y 384–504 / 516–636
("Inside local" label 19 / 700 at x 40 + "192.168.10.11:49200" mono 20 end-anchored at x 500 ≈ 228 units; three lines
36 apart).

### 12 · nat-limits — Inbound, and what NAT isn't (`nat-limits`, new; TwoDoors `pat`, NatTable, Firewall)
Set from frame 1: pat-table's end state (the flow, both rows; no chips; the LabStrip gone). Records drawn on the inside
(desktop (200, 450) beside ExamRoom; phone (190, 240)), unlabelled until named.

b0 SAY: "One gap in PAT: it only handles conversations that start inside. A request that arrives from the internet matches no row, so R1 has nowhere to send it."
- r1 (teacher M5, lead): the halfway line moved to stick-why b0; «halfway» gone (drop the "½" pill, visual-p2-d.md).
- SHOW: «halfway» a small "½" progress pill beside the dock chip (desktop (380, 46); phone start-anchored (40, 46), at the
  lane's other end from the dock chip, which runs x 306–506: v2, phone M24); «inside» both table rows glow (both started
  inside); «arrives» an inbound chip "to 192.0.2.2:443" (a one-line KIT Chip, mono 19 ≈ 205 wide: v2, motion S14, on the
  flow line, desktop y 390, phone y 210) runs from the internet to R1;
  «row» a scan runs down the two rows and finds nothing; «nowhere» a neutral ✕ on the chip at R1 (by design, not a fault).
- Also on the words: «gap» a small dashed "gap" tag at R1's outside edge.

b1 SAY: "To let the outside start a connection to an inside server, you add a fixed rule: traffic to R1's public address on TCP port four forty-three goes to port four forty-three on the records server, one ninety-two dot one sixty-eight dot ten dot ten. That's port forwarding: static NAT for one port."
- SHOW: «outside» a new inbound chip "to 192.0.2.2:443" appears at the internet edge; «server» Records' name + glow; «rule» a
  ruled box under the table (desktop x 40–920, y 240–270; phone: a card in card 2's slot, y 516–636, replacing card 2 for
  this scene; v2, phone S10: the plan named two different slots) draws (outline
  text-primary + "NEW" tag) with the text "fixed rule:"; «public» its left part types "192.0.2.2:443"; «forty-three#2→f43b»
  its right part starts "→ …:443"; «records» the right part finishes "→ 192.168.10.10:443" and the ✕ on R1 clears;
  «ten#2→ten1e» the inbound chip retries at R1 and the rule box glows as it matches; «forwarding» the chip runs R1 → Records with ✓ and a pill
  "port forwarding = static NAT for one port".

b2 SAY: "And one myth to drop. NAT hides your inside addresses, so people often call it a security feature. But NAT isn't a firewall: hiding an address isn't the same as checking traffic against rules. Keep a real firewall."
- SHOW: «myth» the table and the rule box fade to 40%; «hides» the inside PCs' names soften behind a dashed "hidden" tag
  at the boundary; «firewall» a pill "NAT ≠ firewall" (amber ≠: a look-alike, v1.1 colour rule) at R1; «rules» a KIT `Firewall` drawing beside R1 on the
  inside with three short rule lines; «real» the firewall glows.
- Also on the words: «security» a tag "security feature?" by the hidden-tag (the "?" in amber).

b3 SAY: "NAT has other costs, too. It breaks the idea that an address means the same thing everywhere, so some protocols need workarounds: voice over IP, IPsec without the NAT traversal from chapter one point four, and peer-to-peer apps. And logs on the outside show only the shared address, not which PC it was."
- SHOW: «costs» the firewall fades, and so do (to 0, v2 motion M14: nothing new over a half-dimmed picture) the table,
  the rule box and TwoDoors' outside half (cloud, WebHost, the boundary's labels); R1 and the inside PCs stay. A costs list
  on an opaque card in the right half (desktop x 480–920, y 100–420; phone y 384–636, the cards having faded to 0) with its
  title "NAT's costs"; «voice» item "voice over IP" with a `phone` glyph; «IPsec» item
  "IPsec without NAT-T (1.4)"; «peer-to-peer» item "peer-to-peer apps"; «logs» a log line "192.0.2.2 … which PC?" (mono 19)
  with the "which PC?" in amber.
- Also on the words: «everywhere» a small tag "one address ≠ one device" under the list title; «workarounds» the list's first slot draws dashed; «shared» "192.0.2.2" in the log line glows.
- Also on the words: «idea» the list title glows once.

b4 SAY: "And IPv6, from chapter one point eight, has so many addresses that it doesn't need NAT to share them."
- SHOW: «IPv6» a pill "IPv6: enough addresses" (desktop centred (700, 456), under the costs card; phone centred (270,
  300), above the list and clear of the PCs' names, with its sub at y 330: v2, phone M24, "under the list" was past y 640);
  «share» the pill's "no sharing needed" sub types.
- Also on the words: «addresses» the pill's sub "plenty of addresses" types ("no sharing needed" replaces it on "share").

b5 SAY: "On the exam: static NAT is one to one, dynamic NAT borrows from a pool, and PAT is many to one, by port. Port forwarding lets the outside reach an inside server. NAT hides addresses, but it isn't a firewall."
- PIN: `{ type: 'exam', at: 'top' }`.

Motion: one main mover per beat. Longest run with nothing new: 11 words (pin excluded).
Phone: the rule box in card 2's slot (y 516–636) with two lines ("192.0.2.2:443 →" / "192.168.10.10:443"); the costs list
four lines (20 / 700, 40 apart) from y 400.

### 13 · stick-why — Three subnets, one cable (`stick-why`, new; BldgMap, TagFrame)
Set from frame 1: BldgMap in its `cables` mode (Part-2 drawing): NewBldg (desktop (300, 110); phone (150, 120)) with three
separate cables to StaffPC, ExamPC, LabPC (desktop y 420 at x 200 / 480 / 760; phone y 420 at x 90 / 270 / 450), the PCs'
names drawn (recalled from chapter 1.7's lab), no addresses, no port labels; BldgSW and BldgR2 not drawn.

b0 SAY: "That's routes and NAT done, and we're past halfway through today's class. If the NAT words are still settling, that's normal: Lab twenty-seven's translation table is where they click. Job three: the new building. In Lab twenty-one, back in chapter one point seven, you carved its block into three subnets and gave each one its own router port and cable: staff, exam rooms, and lab equipment."
- r1 (teacher M5, lead): the check-in at the topic boundary, with one normalising line; new cues «done→done0», «halfway→halfway0», «normal→normal0», «click→click0»; «Lab#2→lab0» (the first "Lab" is now Lab 27).
- SHOW: «Job» the dock chip "New building · 3 subnets, 1 cable"; «subnets» three subnet tags under the PCs' names (mono
  19): "172.16.40.0/25", "172.16.40.128/26", "172.16.40.192/27" (phone: "…40.0/25", "…40.128/26", "…40.192/27"); «port» port
  labels at NewBldg's cable ends "G0/0", "G0/1", "G0/2" (19 / 700); «staff» StaffPC glows; «rooms» ExamPC glows;
  «equipment» LabPC glows.
- Also on the words: «building» a dashed outline around the whole map glows; «Lab» (v2, teacher NICE: the homework calls the file "the new building's file from Lab twenty-one", so the class names the lab too) a small tag "Lab 21 · 1.7" beside NewBldg (desktop start-anchored (350, 116); phone start-anchored (200, 124)); «carved» a block tag "172.16.40.0/24" over NewBldg (mono 19).

b1 SAY: "That works for three. But a building with ten departments would need ten router ports and ten cables. The answer is a switch with VLANs: separate networks inside one switch, which chapter two point two covers in depth."
- SHOW: «three» the three cables pulse; «ten#2→ports1» seven more dashed ghost cables fan out from NewBldg with a tag
  "10 ports, 10 cables?" (amber: this changes); «switch» the ghosts fade, BldgSW draws between NewBldg and the PCs
  (desktop (480, 260); phone (270, 270)) and the three PC cables re-route to it (0.8 s); «VLANs» three dashed hulls around
  the switch's PC ports, tagged (19 / 700; v2, motion M22: under the hulls there was no room above the subnet tags, and
  over the PCs they sat on the cables) desktop as two-line tags RIGHT of each PC icon, "VLAN 10" / "Staff", "VLAN 20" /
  "Exam", "VLAN 30" / "Lab" (start-anchored at the PC's x + 40, y 414 / 438); phone as a third line under each PC, "VLAN 10 ·
  Staff" (≈ 150 units in a 180 column) at y 506; «depth» a small chip "more in 2.2" beside the switch.
- Phone: VLAN tags at y 506 (one per PC column, under the names y 458 and the subnet tags y 482).
- Also on the words: «separate» the three hulls pulse.

b2 SAY: "A switch has two kinds of port. An access port belongs to one VLAN and sends ordinary frames to the PC plugged into it. The PC never knows VLANs exist."
- SHOW: «kinds» two empty legend slots (v2, motion M22: desktop top-right, start-anchored x 600, y 110 / 140, where BldgR2
  isn't drawn in this scene; phone y 560 / 588, under the VLAN tags); «access» the three PC ports glow and
  legend slot 1 types "access port: one VLAN"; «ordinary» a plain frame chip (KIT Chip "frame") runs down StaffPC's cable;
  «exist» StaffPC's tag "untagged".
- Also on the words: «plugged» StaffPC's port glows.

b3 SAY: "A trunk port carries many VLANs over one cable. On a trunk, the switch adds a four-byte eight oh two dot one Q tag to each frame from these VLANs, holding its VLAN number, so the far end knows which network the frame belongs to. Before delivering a frame out an access port, the switch removes the tag again."
- SHOW: «trunk» the three router cables fade and ONE cable joins BldgSW to NewBldg's G0/0 (thick), legend slot 2 types
  "trunk port: many VLANs"; «tag» a frame chip on the trunk gets a 4-byte tag block "802.1Q" (TagFrame: a chip with a
  separate tag cell, 19 / 800); «number» the tag cell types "VLAN 10"; «removes» a frame runs down to LabPC and its tag
  cell drops off at the switch (amber flash, 0.4 s).
- Also on the words: «many» three tiny "10" / "20" / "30" chips ride the trunk once; «adds» the tag cell slides onto a frame chip at the switch; «far» NewBldg's end of the trunk glows; «belongs» the "VLAN 10" cell glows with StaffPC's hull; «delivering» a frame starts down toward LabPC.

Motion: one main mover per beat (tags + ports → ghosts → the switch → the frame → the trunk + tags). Longest run with
nothing new: 11 words.
Phone: BldgMap phone geometry (NewBldg (150, 120), BldgSW (270, 270), PCs at y 420, names y 458, subnet tags y 482 mono
19, VLAN tags y 506); the legend lines at y 560 / 588; the tag chip on the trunk ≤ 150 units wide ("802.1Q · VLAN 10" at 19).

### 14 · subifs — Subinterfaces (`subifs`, new; BldgMap `stick`, SubifTable)
Set from frame 1: BldgMap `stick` (NewBldg, one trunk to BldgSW, the three access ports and PCs with their VLAN tags);
the subinterface lane and the table zone are empty (positions below).
Desktop layout for this scene: the map draws in its compact `stick-top` form (NewBldg (300, 100), BldgSW (300, 230), the
PCs at y 230 to the right of the switch at x 520 / 680 / 840; v3, motion confirmation N14: the three access cables run as
stacked ELBOWS above the icons, from BldgSW's right side out to x 360, up to y 150 (StaffPC) / 136 (ExamPC) / 122 (LabPC),
right to the PC's x and down to its top, so no cable crosses a nearer PC; the VLAN tags sit LEFT of each PC icon,
end-anchored at the PC's x − 30, y 238) so the table zone y 300–500
is free; under each PC's name (y ≈ 272) a free row at y 292 holds b1's gateway card and b3's "✓ gw" tags (v2, motion
S16: above the PCs is where the VLAN tags are). Phone: the map at y 60–330 (NewBldg (150, 110), BldgSW (150, 250), PCs at x
260 / 360 / 460, y 250, the access cables as stacked elbows above the icons (out to x 190, up to y 214 / 204 / 194,
across and down; v3, motion N14), names under them (y 288) and the VLAN tags under the names (y 310), no addresses in this mode: v2, phone S13, at x 490 "LabPC"
and its tag ran past x 516); the subinterface lane right of NewBldg (x 220–516, y 80–170); the table as cards y 360–640.
Desktop subinterface lane: left of NewBldg, x 40–250, y 70–200; desktop table zone: x 40–920, y 300–500 (header y 320, rows
y 360 / 400 / 440, so the rows end at y 444 and b4's strip at y 452 needs no fade: v2, motion M12).

b0 SAY: "Now the router's side. Connect it to the switch with one trunk, and split its one physical port into subinterfaces: logical interfaces named like G zero slash zero dot ten, dot twenty and dot thirty."
- SHOW: «router's» NewBldg glows; «trunk» the trunk glows; «split» NewBldg's port label "G0/0" types in the lane; «ten»
  "G0/0.10" types under it (mono 20); «twenty» "G0/0.20"; «thirty» "G0/0.30" (three lines, 32 apart; phone 30 apart).
- Also on the words: «subinterfaces» three dashed tag slots under "G0/0"; «logical» a small tag "logical" beside the slots.

b1 SAY: "Each subinterface is told which VLAN tag it handles. Encapsulation dot one Q ten means: accept and send frames tagged with VLAN ten. Then it gets an IP address, and that address becomes the VLAN's default gateway."
- SHOW: «tag» the "G0/0.10" line glows; «Encapsulation» a command line types beside it "encapsulation dot1Q 10" (mono 19;
  desktop on the table zone's first line, (60, 336), since NewBldg sits at x 300 beside the lane (and 22 units under b1's
  gateway card at y 292); phone card 1's line 1); «accept» a VLAN-10 frame (TagFrame "VLAN 10") climbs the
  trunk into G0/0.10; «address» the line appends " · 172.16.40.1/25"; «gateway» StaffPC's small config card "gateway
  172.16.40.1" (19 / 700) glows (desktop centred under StaffPC's name, (520, 292); phone: card 1's line 2 "= StaffPC's
  gateway", v2 phone S13).
- Also on the words: «send» a frame goes back down from G0/0.10, tagged 10.

b2 SAY: "The number after the dot is only a name. By habit it matches the VLAN, but the encapsulation command is what really ties a subinterface to its VLAN."
- SHOW: «name» the ".10" in "G0/0.10" glows (neutral); «habit» a tag "= VLAN 10, by habit" beside it; «ties» the command
  line glows with a tag "this ties it" (amber underline of the line's own box, not a teacher mark).

b3 SAY: "The whole plan fits in one table. Dot ten: VLAN ten, staff, one seventy-two dot sixteen dot forty dot one, slash twenty-five. Dot twenty: VLAN twenty, exam rooms, dot one twenty-nine, slash twenty-six. Dot thirty: VLAN thirty, lab equipment, dot one ninety-three, slash twenty-seven. Each address is the gateway the PCs already use."
- SHOW: «table» SubifTable's header types (desktop columns "Subinterface · VLAN tag · Address (the VLAN's gateway)" at y
  320, the command line moved into row 1's note); «staff» row 1 "G0/0.10 · 10 (Staff) · 172.16.40.1/25" types; «rooms» row 2
  "G0/0.20 · 20 (Exam rooms) · 172.16.40.129/26"; «equipment» row 3 "G0/0.30 · 30 (Lab equipment) · 172.16.40.193/27";
  «already» each PC's gateway tag pops "✓ gw" under its name (desktop y 292; StaffPC's gateway card gains the ✓; phone a
  "✓ gw" after each card's address) (no PC changed).
- Phone: three cards (y 360–448 / 460–548 / 560–648): line 1 "G0/0.10 · VLAN 10 Staff" (20 / 800), line 2
  "172.16.40.1/25" (mono 20).
- Also on the words: «twenty-five» row 1's address cell glows; «VLAN#2→v20» row 2's slot outline draws; «twenty-seven» row 3's address glows; «gateway» the address column glows.

b4 SAY: "One physical port, one cable, three networks. This design is called router on a stick. In Lab twenty-eight you'll build exactly this, and in Packet Tracer's simulation mode you can see the VLAN number in each frame's tag."
- SHOW: «port» G0/0 glows; «cable» the trunk glows; «networks» the three subinterface lines glow in turn; «stick» a pill
  "router on a stick" over the trunk (the router on its one "stick"); «Lab» a LabStrip "Lab 28 · steps 1–3" (v2, motion
  M12: desktop x 40–920, y 452–516, under the table's last row, nothing faded; phone: cards 1–3 fade to 0 and the strip sits
  at y 360–430); «tag» a TagFrame "VLAN 10" pops at the strip's right end (desktop x 740–900, y 466–502, an opaque chip;
  phone under the strip, centred (270, 470)); its number glows on "number", below.
- Also on the words: «build» the strip's text appends " · build router on a stick" (phone: the sub line "build router on a
  stick"); «simulation» the strip's sub types "Simulation mode shows the tag" (phone: it replaces the sub).
- Also on the words: «number» the TagFrame's "10" glows.

Motion: one main mover per beat (subinterface lines → the command + frame → the tags → three table rows → the pill and
strip). Longest run with nothing new: 11 words.
Phone: the command line inside card 1 ("encapsulation dot1Q 10 · 172.16.40.1/25", 39 characters mono 19 ≈ 445 units),
its line 2 "= StaffPC's gateway"; the lane's three lines at x 240 (y 92 / 122 / 152); the map's PCs at x 260 / 360 / 460;
b4's strip y 360–430 with the TagFrame at (270, 470) after the cards fade.

### 15 · stick-walk — Up the trunk and back down (`stick-walk`, new; BldgMap `stick`, TagFrame, a step lane)
Set from frame 1: BldgMap `stick` full (desktop: NewBldg (300, 110), BldgSW (480, 260), PCs y 420 x 200 / 480 / 760 with
names and VLAN tags and NO address row (v3, motion confirmation N13: the step lane at y 470–516 ran through the addresses
at y 486; nothing in this scene reads a PC address); the three subinterface tags beside NewBldg (desktop x 60–240, y 90–170; phone the lane right
of NewBldg)); a step lane at the foot (desktop y 470–516, four numbered slots; phone y 556–636, one step at a time: v2,
motion S15, y 650 was past the 640 limit).

b0 SAY: "Let's follow one ping. StaffPC, in VLAN ten, pings LabPC, in VLAN thirty. LabPC is on another network, so StaffPC sends the packet to its gateway, one seventy-two dot sixteen dot forty dot one."
- SHOW: «ping» a packet chip "ping" at StaffPC; «ten» StaffPC's VLAN tag glows; «thirty» LabPC's VLAN tag glows; «network»
  a tag "other subnet" between them (neutral); «gateway» the chip's label types "→ gw 172.16.40.1".

b1 SAY: "One: the switch tags the frame VLAN ten and sends it up the trunk. The router receives it on G zero slash zero dot ten."
- SHOW: «One» step slot 1 types "1 · up the trunk, tagged 10"; «tags» the chip gets its tag cell "10" at the switch;
  «trunk» it climbs the trunk (0.8 s); «receives» "G0/0.10" glows.

b2 SAY: "Two: the router looks up LabPC's address. The longest match is its connected network, one seventy-two dot sixteen dot forty dot one ninety-two, slash twenty-seven, on dot thirty. So it routes the packet out G zero slash zero dot thirty."
- SHOW: «Two» step slot 2 "2 · routed"; «looks» a mini route card beside NewBldg types "C 172.16.40.192/27 · G0/0.30" (mono
  19; desktop start-anchored (384, 150), right of the trunk (x ≈ 348 there: v3, motion confirmation N13) and clear of the dock chip, which ends near
  x 380 at y 62: v2, motion S15; phone the step lane's second line); «longest» a small "rule 1" tag beside the card; «routes»
  "G0/0.30" glows and the chip moves to it.
- Also on the words: «connected» the route card's "C" glows; «twenty-seven» its "/27" glows; «thirty» "G0/0.30" glows on the card.

b3 SAY: "Three: dot thirty tags it VLAN thirty and sends it back down the same cable. Four: the switch removes the tag and delivers the frame out LabPC's access port."
- SHOW: «Three» step slot 3 "3 · down the trunk, tagged 30"; «tags» the tag cell retypes "30" (amber: this changes);
  «down» the chip descends the same trunk (0.8 s); «Four» step slot 4 "4 · tag removed, delivered"; «removes» the tag cell
  drops off at the switch; «delivers» the chip reaches LabPC with ✓.

b4 SAY: "So every packet routed between VLANs crosses the trunk twice, up and back down, and every VLAN shares that one link's bandwidth. That's router on a stick's trade-off. It saves ports and cables, and it suits a small site like the new building. Job three, done."
- r1 (SME I4, lead): "every packet routed between VLANs"; cues unchanged.
- SHOW: (v3, motion confirmation N13: b4's items get places and leave before b5) «twice» a "× 2" pill on the trunk with an
  up and a down arrow; «shares» a capacity bar split in three labelled parts "10 | 20 | 30" (19 / 700, no colour coding);
  «trade-off» a pill "trade-off"; «saves» a ✓ tag "1 port, 1 cable" (desktop: the bar, the pill and the tags in the free
  right half, x 560–920, y 90–200; phone: the step lane, y 556–636, after step 4 fades: the bar on line 1, the pill and
  tags one at a time on line 2); they all fade on b5's word "layer"; «done» the dock chip retypes "New building ✓ · router on a stick" (mark `done`; sfx chime on key `done4`).
- Also on the words: «routed» the trunk glows; «suits» a tag "small site" (in the same right-half / step-lane place); «building» the building's dashed outline glows.

b5 SAY: "Bigger sites route between VLANs inside a layer three switch instead, with a virtual interface for each VLAN, called an SVI. That's chapter two point two. And subinterfaces aren't only for VLANs: one physical link to a provider can carry separate connections to several sites, one subinterface each."
- r1 (beginner #6): the WAN sentence in plain words; «provider→wan5».
- SHOW: «layer» the route card fades, and a ghost layer 3 switch (Dev `switch` + a small "L3" badge, np-1-6 L3Badge)
  draws beside BldgSW (dashed: a what-if; desktop (640, 260), its tag ABOVE it at (640, 222), clear of the BldgSW → LabPC
  cable; phone (420, 270), its tag under it on two lines at (420, 310 / 334)); «SVI» its tag "SVI per VLAN · chapter 2.2"
  (phone "SVI per VLAN" / "chapter 2.2"); «WAN» (v2, motion S15 / phone S15: never over a 40% map) the map and the ghost
  switch fade to 0 and a small WAN picture types in the cleared stage: one line from a router splitting into two dashed
  circuits to two small houses (np-1-6 SiteBox s 0.4; desktop x 200–760, y 140–420; phone y 160–540, the router at
  (270, 200), the houses at (130, 480) / (410, 480)); «sites#2→sites5» the two circuits glow.
- Also on the words: «virtual» three small dashed interface boxes "VLAN 10 / 20 / 30" on the ghost switch; «subinterfaces» BldgMap's three subinterface tags glow once.

Motion: one main mover per beat (the ping chip and its tag through four steps). Longest run with nothing new: 11 words.
Phone: the chip 70 wide; the step lane one step at a time (two lines, 20 / 800 then mono 19); the route card in the step
lane.

### 16 · fhrp-why — One gateway, one weak point (`fhrp-why`, new; BldgMap `stick` + BldgR2, ConfigCard)
Set from frame 1: BldgMap `stick` (NewBldg, BldgSW, three PCs; BldgR2 not drawn); a small ConfigCard above StaffPC (desktop
(200, 330); phone (90, 330)) empty.

b0 SAY: "Job four: the staff network can't go down. Every PC has exactly one default gateway address. StaffPC's gateway, on NewBldg, is one seventy-two dot sixteen dot forty dot one. If NewBldg fails, every staff PC is cut off."
- r1 (phone #20): no subtitle chunk ends "and StaffPC's is"; «NewBldg» now comes before the address types.
- SHOW: «Job» the dock chip "Second router · same gateway"; «gateway» StaffPC's ConfigCard types "Default gateway" + "172.16
  .40.1" (19 / 700 + mono 19); «NewBldg» NewBldg glows with the tag ".1"; «fails» NewBldg goes dark (np-1-6 Dev `dark`, red
  ✕: a real fault); «off» StaffPC goes offline (Dev `offline`, red dot) and its packet chip stops at the switch with a red ✕.
- Also on the words: «staff» StaffPC's VLAN hull glows; «PC» the ConfigCard's frame draws (empty); «StaffPC's» its value starts typing (finishes on "one").

b1 SAY: "So add a second router, BldgR2, on the same network. Does that fix it? Not by itself. The PCs still send everything to dot one, and nobody told them about the new router. The gateway is still a single point of failure."
- SHOW: «second» NewBldg returns (dark clears) and BldgR2 draws (desktop (660, 110), phone (400, 120)) with a trunk to BldgSW;
  «itself» a "?" pill then a neutral ✕; «everything» NewBldg goes dark again and StaffPC's chip runs to it and stops (red ✕);
  «told» BldgR2 greys with a tag "unused"; «failure» a tag "single point of failure" (amber) on NewBldg.
- Also on the words: «BldgR2» BldgR2's name; «network» its trunk to the switch glows; «gateway» StaffPC's ConfigCard glows.

b2 SAY: "You could change every PC's gateway by hand after a failure. Nobody wants that at two in the morning. What we need is a gateway address that doesn't belong to either router."
- SHOW: «hand» StaffPC's ConfigCard: a ghost strike over ".1" and ".126" typed dashed after it (a what-if, neutral);
  «morning» a small clock glyph "2:00" beside it; «either» the ghost clears, NewBldg comes back, and a dashed address pill
  "172.16.40.1" floats up to sit between the two routers on neither (desktop (480, 60); phone (270, 80), the VipPill's phone place in vip
  and hsrp: v2, phone M25).

Motion: one main mover per beat. Longest run with nothing new: 11 words.
Phone: ConfigCard 220 × 56 above StaffPC (two lines); BldgR2's trunk from (400, 120) to the switch.

### 17 · vip — A virtual IP, and a virtual MAC (`fhrp-vip`, new; BldgMap + BldgR2, VipPill, ConfigCard, ArpCard)
Set from frame 1: fhrp-why's end (both routers up, BldgR2 grey "unused" tag cleared, the dashed pill between them, StaffPC's
ConfigCard with ".1"); an ArpCard slot (v2, motion M21: desktop x 40–380, y 200–292 (three lines), directly ABOVE StaffPC's ConfigCard
(y ≈ 302–358) so the PC's two cards read as one stack, clear of the BldgSW → StaffPC cable (x ≈ 451 there) and the trunk;
the old right-panel slot sat on the BldgSW → LabPC cable; phone y 560–640), empty.

b0 SAY: "That's what a first hop redundancy protocol, an FHRP, does. Two routers share one virtual IP address, a VIP, and the PCs use the VIP as their gateway. Here, the VIP is one seventy-two dot sixteen dot forty dot one, the address the PCs already have."
- SHOW: «FHRP» a title pill "FHRP · first hop redundancy" (v2, motion M21 / phone M25: desktop start-anchored (600, 46),
  x 600–910, inside the safe area and clear of the VipPill at (480, 60), which spans x ≈ 395–565; phone centred (270, 80),
  under the top lane and its dock chip, the VipPill's own place: on the word "VIP" the title pill becomes the VipPill there); «share» two dashed
  leaders join the pill to both routers; «VIP» it turns solid "VIP 172.16.40.1" (VipPill); «already» StaffPC's ConfigCard
  ".1" glows with ✓ (unchanged).
- Also on the words: «gateway» StaffPC's ConfigCard glows; «Here» the VipPill's address "172.16.40.1" types.
- Also on the words: «address#2→addr0» the VipPill's address pulses.
- Also on the words: «sixteen» the address types octet by octet in step with the words ("172." on "Here", "16." here, "40.1" on the last words).

b1 SAY: "Each router keeps its own real address too. In Lab twenty-eight, NewBldg's subinterface moves from dot one to dot one twenty-five, and BldgR2 gets dot one twenty-six. That frees dot one to become the virtual address, without touching a single PC."
- SHOW: «real» a real-address tag under each router (mono 19); «moves» NewBldg's tag types ".1" then retypes ".125" (amber);
  «twenty-six» BldgR2's tag ".126"; «frees» the VipPill glows; «PC» the three PCs get ✓ ticks.
- Also on the words: «BldgR2» BldgR2's tag slot draws.

b2 SAY: "Why share a virtual MAC address too? Remember ARP: a PC asks once for its gateway's MAC address, then caches it. If that MAC belonged to NewBldg's own port, the PCs' caches would keep sending to the dead router after a failure. So the routers share a virtual MAC as well, and it moves with the VIP."
- SHOW: «MAC» the VipPill gains a second line "+ virtual MAC"; «ARP» a small broadcast ring from StaffPC "who has .1?";
  «caches» the ArpCard types "ARP cache" / "172.16.40.1 → virtual MAC" (19 / 700 + mono 19; desktop lines y 222 / 250 in
  the card x 40–380, y 200–292, its ghost row at y 278; phone two lines y 560 / 586, the ghost row replacing line 2 while it
  shows); «dead» the ghost row gets a neutral ✕ (the what-if) and NewBldg ghosts dark; «moves» the VipPill's two lines
  glow together.
- Also on the words: «belonged» the ArpCard's ghost row "… → NewBldg's own MAC" types (its ✕ comes on "dead"); «share#2→share2» the VipPill's second line glows (it pulses again on "moves").
- Also on the words: «caches#2→caches2b» the ArpCard's real row glows.

b3 SAY: "One router, the active router, answers for the VIP and forwards the PCs' traffic. The other is the standby: it listens, and waits. The PCs never need to know which is which."
- SHOW: «active» NewBldg's tag "Active" (text-primary pill); «forwards» StaffPC's packet runs to the VIP and through NewBldg
  with ✓; «standby» BldgR2's tag "Standby"; «listens» an `ear` glyph by BldgR2; «which» StaffPC's ConfigCard glows.

Motion: one main mover per beat. Longest run with nothing new: 11 words.
Phone: the title pill and then the VipPill under the top lane (270, 80); the real-address tags under the routers (y 156); the ArpCard two lines
at y 560 / 586.

### 18 · hsrp — Election, failover and preemption (`hsrp-time`, new; BldgMap `mini`, HsrpTimeline, MacRow, ArpCard)
Set from frame 1: BldgMap `mini` (desktop: NewBldg (300, 100), BldgR2 (660, 100), BldgSW (480, 190) with a MacRow slot
right of it (x 560–900, y 176–206), StaffPC (150, 250); the names (v3, motion confirmation N15: given here) NewBldg
(300, 142), BldgR2 (660, 142), BldgSW (480, 232), StaffPC (150, 292), phone (150, 138), (400, 138), (270, 228), (90, 318);
StaffPC's ConfigCard x 40–250, y 96–146, and b4's ArpCard slot under it, x 40–250, y 156–206, in the free top-left, ending
12 units before NewBldg's name (v2, motion M21: "with StaffPC" they fell on the ping row and the hello row); the VipPill
at (480, 40) as ONE line, "VIP 172.16.40.1" (v3, N15: two lines centred at y 40 rose past the 24-unit margin; the virtual
MAC is the MacRow's job in this scene); the priority meters' places beside the routers, x 340 (NewBldg) and x 620 (BldgR2), not under
them where BldgMap draws the names); the HsrpTimeline stage (desktop: ping row y 340, hellos y 390, axis y 430, x 120–860,
−6…12 s, the hold bar y 438–446 with its label end-anchored at (358, 448), tick labels y 470, event pills y 506; phone, v2
phone M14, one stack with no shared rows: MacRow y 330 (x 160–516), StaffPC's card x 24–320, y 352–406 (line 1 "gateway
172.16.40.1" y 372, line 2 for the ARP cache y 398), ping row y 444, hello row y 490, axis y 520 (x 40–500, −3…12 s), the
hold bar y 528–536, tick labels y 566, ONE event pill at a time at y 606) drawn as an empty axis without tick labels; phone
map: NewBldg (150, 100), BldgR2 (400, 100), BldgSW (270, 190), StaffPC (90, 280), the VipPill (270, 80), meters beside the
routers at x 196 and x 354.

b0 SAY: "Here's how Cisco's version, HSRP, picks the active router and fails over. Both routers join group one with the same VIP. They elect the router with the higher priority, a number from zero to two fifty-five that defaults to one hundred."
- SHOW: «HSRP» a pill "HSRP (Cisco)" by the VipPill (desktop start-anchored (580, 40); phone start-anchored (40, 46), the
  top lane's free left end); «group» a "group 1" tag joining both routers (desktop (480, 100); phone (270, 120)); «priority»
  a priority meter (a short vertical bar + number) BESIDE each router (desktop x 340 / 620; phone x 196 / 354); «zero» the
  range tag "0–255" (desktop (480, 136), replacing "elect"; phone (270, 150)); «hundred» both meters show "100".
- Also on the words: «elect» a small "elect" tag between the routers (desktop (480, 136); phone (270, 150), under "group
  1": v2 phone M14, y 80 is the VipPill's).

b1 SAY: "In Lab twenty-eight, you'll give NewBldg a priority of one hundred ten, so it wins. If the priorities tied, the higher real address would win instead, and that would be BldgR2, at dot one twenty-six. So always set the priority on the router you want active."
- SHOW: «ten» NewBldg's meter rises to "110" (amber: this changes); «wins» its "Active" tag; «tied» a what-if: both meters
  ghost to "100" and a pill ".125 < .126" appears; «BldgR2» BldgR2 gets a dashed "would win" outline; «active» the ghosts
  clear, NewBldg "Active" ✓, BldgR2 "Standby".
- Also on the words: «Lab» a small tag "Lab 28" by NewBldg; «always» NewBldg's meter glows.

b2 SAY: "Both routers send a hello every three seconds, and BldgR2 listens for NewBldg's. Now watch the clock. NewBldg dies, and the hellos stop. BldgR2 waits for the hold time, ten seconds with no hello by default, before it decides the active router is gone."
- r1 (SME I7): both routers send hellos; cues unchanged.
- SHOW: «hello» the axis gets its tick labels ("0 s", "3 s" … "12 s", mono 19) and hello dots (np-1-3 KIT Chip "hello", 19)
  land on the hello row at −6, −3 and 0 s from NewBldg (phone −3 and 0); «three» a bracket "3 s" between two hellos;
  «clock» a playhead appears at 0 s, still, and the hello at 0 s pulses; «dies» (v2, motion M5: the failover plays at its
  true speed and lands on its words) NewBldg goes dark (red ✕), a pill "NewBldg dies" appears under the axis at 1 s, and
  the playhead starts moving from 1 s: its position is tied to the cues, "dies" = 1 s and "gone" = 10 s, linear between
  them (25 words apart ≈ 9.9 s at 152 wpm for 9 timeline seconds, so it runs at about real time); the hold bar (amber) fills with it from 0 s,
  the last hello; the dashed empty hello slots appear ONE BY ONE as the playhead passes 3, 6 and 9 s; «stop» the hello row's
  label "hellos" turns amber; «hold» the hold bar's label "hold time 10 s" types (desktop end-anchored (358, 448); phone the
  event-pill row y 606, replacing "NewBldg dies"); «gone» the playhead reaches 10 s and the bar is full.
- Also on the words: «seconds#2→sec2b» the label's "10 s" glows; «decides» BldgR2 glows.

b3 SAY: "At the hold time, BldgR2 becomes active. It takes over the VIP and the virtual MAC, and sends a gratuitous ARP: an unrequested ARP reply, broadcast, so the switch learns which port the virtual MAC now lives behind."
- SHOW: «active» a pill "BldgR2 active" under the axis at 10 s and BldgR2's tag "Active" ✓; «takes» the VipPill's leader
  swings to BldgR2 alone; «gratuitous» a broadcast ring from BldgR2 through BldgSW; «switch» the MacRow types "virtual MAC →
  Gi0/1" and retypes "Gi0/2" (amber); «behind» the switch–BldgR2 link glows.

b4 SAY: "From StaffPC's side, a few pings time out, then the replies come back. Its gateway is still dot one, and its ARP cache still holds the same virtual MAC. It never noticed which router answered. Job four, done."
- SHOW: «pings» a ping row above the axis: ✓ ✓ before 1 s, red ✕ marks from 1 s to 10 s (a real fault: lost replies), ✓
  after; «back» the ✓s after 10 s pop; «gateway» StaffPC's ConfigCard ".1" glows ✓; «cache» the ArpCard under it (desktop x 40–250, y 156–206; phone StaffPC's card line 2) types "ARP .1 → virtual MAC" and
  glows ✓ (unchanged); «done» the dock chip retypes "Second router ✓ · FHRP" (mark `done`; sfx chime on key
  `done4`).
- Also on the words: «noticed» StaffPC glows.

b5 SAY: "Now NewBldg comes back. Here's my question. Preemption is the setting that lets a higher-priority router take back the active role, and in HSRP it's off by default. With it off, who's active now?"
- SHOW: «back» NewBldg lights again (dark clears; its meter "110"); «Preemption» a toggle chip "preempt" (19 / 800) between
  the routers; «off» the toggle reads "off (HSRP default)"; «now#2→now5» a "?" pill between the routers.
- Also on the words: «higher-priority» NewBldg's "110" glows; «role» a ghost "Active" tag drifts toward NewBldg and back (what preemption would do).

b6 SAY: "BldgR2 stays active, even though NewBldg has the higher priority. Without preemption, the backup keeps the job until it fails too. If you remembered that the default is off, well spotted: that's an exam favourite."
- SHOW: «stays» BldgR2's "Active" pulses; «higher» NewBldg's tag "110 · Standby"; «fails» a faint "until it fails" tag
  under BldgR2; «off» the toggle's "off" glows.

b7 SAY: "With preempt on, which is what you'll set on NewBldg in the lab, NewBldg takes the active role back as soon as it returns. You want that when the main router is the better one, say with a faster uplink."
- SHOW: «on» the toggle flips to "on"; «back» the VipPill's leader swings back to NewBldg, tags swap ("Active" / "Standby");
  «faster» NewBldg's uplink gets a tag "faster uplink".
- Also on the words: «lab» a small "Lab 28" tag on NewBldg; «returns» a ✓ by NewBldg; «main» NewBldg glows; «better» a tag "better router".

Motion: one main mover per beat (meters → the clock and hold bar → BldgR2's takeover and the MAC row → the ping row → the
toggle). v2 (motion M5): b2's playhead is still from "clock" to "dies", then runs from 1 s on "dies" to 10 s on "gone"
(the 15th and 40th spoken words, ≈ 10 s apart), so NewBldg dies on its word and the hold time runs out on "gone"; b3's
"BldgR2 active" pill at 10 s sits exactly where the playhead stopped. Longest run with nothing new: ≤ 12 words (script).
Phone: the timeline −3…12 s (30.7 units a second): hello dots at −3 and 0, dashed slots at 3 / 6 / 9; the stack of the Set
(MacRow 330, StaffPC's card 352–406, ping row 444, hellos 490, axis 520, hold bar 528–536, ticks 566, one event pill at
606); the MacRow "virtual MAC → Gi0/2" (19 ≈ 200 units).

### 19 · fhrp-kinds — Three FHRPs, and VIPs elsewhere (`fhrp-kinds`, new; RowTable, Appl `fork`, OnCall)
Set from frame 1: an empty RowTable (np-1-5) with column headers drawn faint (desktop x 60–692, header y 110 "Protocol ·
Made by · Roles · Preemption", columns ≈ 90 / 140 / 190 / 140 wide with 20-unit gaps, so x 710–920 is a real free column
for b2's GLBP picture: v2, motion S17; phone: cards). Dock lane empty (job four is done).

b0 SAY: "HSRP isn't the only FHRP. There are three names to know. HSRP is Cisco's, with an active and a standby router, and preemption off by default."
- SHOW: «only» the headers come to full; «three» three dashed row slots; «HSRP#2→hsrp0» row 1 types "HSRP · Cisco · active /
  standby · off by default".
- Also on the words: «active» row 1's roles cell glows; «preemption» its preemption cell glows.

b1 SAY: "VRRP is the open standard, so it works across vendors. Its routers are called master and backup, and newer documents say active and backup. Preemption is on by default."
- SHOW: «VRRP» row 2 types "VRRP · open standard · master / backup · on by default"; «vendors» a tag "any vendor"; «newer»
  row 2's sub "(newer: active / backup)" (19 / 600, under the Roles and Preemption columns, x 330–692; phone line 3 of
  card 2); «on» its "on by default" glows.

b2 SAY: "GLBP is Cisco's too, but it shares the load. Several routers forward for the same VIP, each with its own virtual MAC, instead of leaving the standby idle."
- SHOW: «GLBP» row 3 types "GLBP · Cisco · several forwarders · —"; «load» a mini picture in the free right column (x 710–920, y 110–330): two
  router glyphs, both with arrows (phone: inside card 3, right of its text); «MAC» their tags "vMAC 1" / "vMAC 2"; «idle» a ghost "idle" tag struck (neutral).
- Also on the words: «Several» the two router glyphs' arrows draw.

b3 SAY: "A VIP isn't only for gateways. Any address that isn't tied to one physical device is a virtual IP. You met another one in chapter one point two: the load balancer in front of the booking site. Customers connect to its VIP, and it hands each connection to a healthy server."
- SHOW: «gateways» the table fades to 0; «device» a centre-left slot glows where the load balancer will draw (desktop
  (300, 270), the servers at (620, 180) / (620, 360), the customer chip coming from the left edge; phone, v2 phone S15: the
  cleared stage, the balancer at (270, 300), the servers at (150, 480) / (390, 480), the customer chip coming down from
  (270, 110));
  «booking» two web servers behind it "booking site"; «Customers» a customer's chip arrives at the VIP; «healthy» one server
  greys with a neutral ✕ (skipped: the narration names only the healthy one, so no red; v1.1 colour rule) and the chip goes
  to the other with ✓.
- Also on the words: «virtual» a tag "VIP = not tied to one device"; «met» a small "1.2" callback chip; «balancer» the load balancer draws (its VIP pill on "device" moves to here).

b4 SAY: "Here's a picture for the whole idea: a hospital's on-call phone number. Patients always call the same number. Whichever doctor is on call carries the phone, and if that doctor becomes unavailable, the phone is handed to the backup. The number is the VIP, the doctor carrying the phone is the active router, and the backup doctor is the standby."
- SHOW: (v2, teacher NICE: the analogy, its mapping and "where it breaks" were one 63-word beat; now the mapping has
  this beat and "where it breaks" the next; v3, teacher confirmation 5: the mapping is spoken, and each tag lands on its
  word) «on-call» the load balancer fades; OnCall (Part-2 drawing: a number card "on-call number", two np-1-3 Person
  glyphs, a phone glyph) draws; «doctor» Person 1 holds the phone; «backup» Person 2 glows; «VIP→num4» the card's tag "=
  VIP"; «active» Person 1's tag "= active router"; «standby» Person 2's tag "= standby".
- Also on the words: «carries» the phone glyph by Person 1; «unavailable» Person 1 greys; «handed» the phone travels to Person 2.

b5 SAY: "Where it breaks: a hand-off waits for a person to notice. Routers notice by themselves when the hellos stop, and announce the change with that gratuitous ARP."
- SHOW: «breaks» a tag "where it breaks" (amber: a look-alike that stops matching); «person» a "?" by Person 2 (the
  hand-off waits until someone notices); «Routers» two small router glyphs replace the two persons; «hellos» a hello ring
  between the two routers' places, then it stops; «ARP» a broadcast ring from the second router.

b6 SAY: "On the exam: an FHRP gives hosts a virtual gateway that survives a router failure. HSRP: Cisco, active and standby. VRRP: the open standard, master and backup. GLBP: Cisco, and it shares the load. A VIP is any address not tied to one device."
- PIN: `{ type: 'exam', at: 'bottom' }` (a static card).

Motion: one row or one person at a time. Longest run with nothing new: 11 words (pin excluded).
Phone: the three rows as cards (two lines each: "HSRP · Cisco" / "active / standby · preempt off"); OnCall stacked (the card
top, the two persons under it).

### 20 · one-trip — One packet, end to end (`one-trip`, new; OneTrip, PktChip, StopCards)
A WHAT-IF scene (video-only choice V-close, in Part 1's "Chapter and lab alignment (both parts)"): the labs never join the new building to
the main clinic, so the joining link is drawn dashed with the tag "planned" from its first frame, and the narration says
"Picture that day". Set from frame 1: OneTrip (Part-2 drawing; desktop two rows: row 1 y 130 StaffPC (90), BldgSW (220),
NewBldg (370, 100) over BldgR2 (370, 190) with the VipPill above them at (470, 56) and dashed leaders down to both (v2,
motion M20: at (450, 145) the planned link ran through it); row 2 y 330 R1 (560), the backup provider (720), WebHost (870);
the main provider ghosted at (560, 230) above R1; the dashed "planned" link NewBldg → R1; R1's mini card slot x 600–900, y
206–266, the PAT-list tag's place above it (y 176) and the one-row NatTable's place under it (x 600–920, baseline y 290);
phone: StaffPC (80, 100), BldgSW (190, 100), NewBldg (320, 80), BldgR2 (450, 80), VipPill start-anchored at (340, 140), x
340–510, clear of the vertical planned link at x 320; R1 (320, 260), the main provider ghost (460, 260); the backup
provider (150, 360), WebHost (420, 360); on the phone R1's route lines and the NAT row live INSIDE the stop cards, v2 phone
M21); all names drawn faint (40%), no addresses; three empty StopCards (desktop x 40–320 / 340–620 / 640–920, y 410–510;
phone one card at a time, y 470–640). Chips are PktChips w 220 (per shared request R15), so they have named places: the
chip forms under StaffPC (desktop (190, 356), x 80–300, between the banner and the stop cards; phone (134, 210), x 24–244,
under the building's outline), travels along the path, and parks AT R1 for the rewrite (desktop (380, 356), x 270–490,
left of the "main clinic" outline; phone (154, 296), x 44–264, clear of R1's outline at x 270 and above the backup
provider (top y ≈ 339): v3, phone confirmation N11).

b0 SAY: "Let's put the whole class together with one packet. Dana's plan for next year is to cable the new building to R1, at the main clinic. Picture that day, with the main internet line down again. StaffPC opens a page on WebHost."
- SHOW: «together» the names come to full (0.5 s); «plan» the "planned" tag on the dashed link glows (the banner "what if · Dana's plan",
  dashed outline, 19 / 700, draws on "Picture", below: desktop start-anchored (40, 296), between the building's outline
  and the stop cards; phone start-anchored (24, 440), between WebHost's name and the stop cards; v2, motion M20 / phone M21:
  at the top-left it overlapped b1's "new building" outline); «down» the main provider's line
  gets a red ✕ (a real fault); «WebHost» a PktChip at StaffPC "to WebHost" (lab line), WebHost glows.
- Also on the words: «cable» the dashed planned link draws (0.8 s); «Picture» the "what if · Dana's plan" banner draws (moved here from "plan", which now only glows the "planned" tag).

b1 SAY: "Stop one, the gateway, in the new building's network. StaffPC sends to its gateway, the VIP, dot one. NewBldg is active, so NewBldg forwards it. If NewBldg had failed, BldgR2 would have answered at the same address."
- SHOW: «Stop» StopCard 1 types "① Gateway"; «VIP» the chip runs StaffPC → BldgSW → the VipPill; card 1's line "VIP .1 →
  NewBldg (active)"; «forwards» NewBldg glows "Active" and the chip passes into it; «BldgR2» a dashed ghost path VipPill →
  BldgR2 (neutral, fades).
- Also on the words: «building's» a dashed outline "new building" (19 / 700) glows around StaffPC, BldgSW, NewBldg, BldgR2 and the VipPill (desktop x 40–580, y 34–250; phone x 24–516, y 50–170).

b2 SAY: "Stop two, the route. NewBldg's only match for WebHost is its default route, toward R1. At R1, in the main clinic, the main default route left the table when R1's main interface went down, so the floating static, distance two fifty, has floated in. It carries the packet to the backup line."
- r1 (SME I3): the default route leaves when R1's main interface goes down; cues unchanged.
- SHOW: «Stop» StopCard 2 types "② Route"; «match» a mini route line at NewBldg "S* 0.0.0.0/0 → R1" (mono 19; desktop
  start-anchored (130, 236), with a short leader to NewBldg, clear of the planned link; phone card 2's first line,
  "NewBldg: 0.0.0.0/0 → R1", y 526); «R1» the chip runs the dashed planned link to R1; «left» R1's route lines (desktop the
  mini card x 600–900, y 206–266; phone card 2's lines y 562 / 594): "S* [1/0] via 203.0.113.2" as a faded ghost (it left
  the table); «floating» under it "S* [250/0] via 192.0.2.1" types solid; «carries» card 2's line "only /0 matches ·
  floating static (AD 250)" (desktop only; on the phone the two route lines carry it) and the chip moves onto R1's backup
  side.
- Also on the words: «clinic» a dashed outline "main clinic" glows around R1 only (desktop x 496–596, y 290–392; phone x 270–370, y 220–300; v2 motion M20 / phone M21: the larger outline crossed the mini card).

b3 SAY: "Stop three, the translation, still at R1. The new building's addresses are private too, so they're added to the list of inside addresses R1 translates. On the way out the backup line, PAT rewrites the source, one seventy-two dot sixteen dot forty dot two, to R1's own address, one ninety-two dot zero dot two dot two, with a port of its own, and records the row. WebHost's reply comes back to that address and port, and R1 sends it home to StaffPC."
- r1 (lead, teacher M4, beginner M2): no "PAT list"; the building's addresses are private; new «private→private3»; «PAT→pat3b» (PAT is now said once).
- SHOW: «Stop» StopCard 3 types "③ Translation"; «list→list3» (v2, SME S13: in Lab 27 R1's PAT list covers only
  192.168.10.0/24, so Dana's plan must add the building, said and shown) a tag "PAT list + 172.16.40.0/24" (19 / 700) types
  by R1's "NAT" pill (desktop start-anchored (600, 176), above the mini card; phone card 3's line 1, y 526); «rewrites» AT
  R1 the chip's src "172.16.40.2" strikes (amber; the new text types on "own" and "port", below); «records» a one-row
  NatTable slides in ("172.16.40.2 → 192.0.2.2:port"; mono 19; desktop x 600–920 at y 290, under the mini card and right of
  the "main clinic" outline; phone card 3's line 2, y 562);
  «reply» the chip runs to WebHost and a reply runs back to R1; «home» at R1 its dst retypes "172.16.40.2" and it runs back
  across the planned link and the VIP to StaffPC with ✓ (sfx chime on key `home3`).
- Also on the words: «R1» R1 glows; «backup» the chip moves to R1's backup side; «PAT#2→pat3b» R1's "NAT" pill glows; «own» the src starts retyping "192.0.2.2" (the strike came on "rewrites"); «port→port3a» " : port" appends.
- Also on the words: «source» the struck src line "172.16.40.2" pulses amber once.

b4 SAY: "Gateway, route, translation. Three decisions on three different devices, and StaffPC never saw any of them."
- SHOW: «Gateway» StopCard 1 glows; «route» card 2; «translation» card 3; «never» StaffPC glows.

Motion: one chip moving at a time, one stop card per beat. Longest run with nothing new: 11 words.
Phone: the stop cards one at a time (card 1: "① Gateway" 20 / 800 + its line, 19 / 700; card 2: "② Route", NewBldg's line
y 526, R1's two route lines y 562 / 594, mono 19, ≤ 26 characters ≈ 296 units; card 3: "③ Translation", the PAT-list tag y
526, the NAT row y 562 (28 characters ≈ 319 units)); no separate mini card or NatTable on the phone (v2, phone M21);
the banner at (24, 440); the VipPill at (340, 140).

### 21 · final — Dana's whiteboard, done (`rs-final`, new; Whiteboard WB_DECK_21B, LookAlikes)
Set from frame 1: the board (np-1-5 Whiteboard, deck WB_DECK_21B) with all four cards ✓ (`done`, ticked in their scenes),
no answers yet.

b0 SAY: "Back to Dana's whiteboard. Which route wins for ten dot one dot two dot five? The OSPF slash twenty-four, because longest prefix comes first. Why couldn't the front desk use the backup line? Private addresses can't come home, so PAT shares R1's address. One cable for three networks: subinterfaces on a trunk. And the second router: an FHRP's virtual gateway."
- SHOW: «Back» the board glows; «twenty-four» card 1's answer line types "the /24: longest prefix"; «PAT» card 2's answer
  "PAT on 192.0.2.2"; «subinterfaces» card 3's answer "subinterfaces + trunk"; «FHRP's» card 4's answer "FHRP: VIP .1".
- Also on the words: «route» card 1 glows; «OSPF» card 1's answer starts typing; «longest» card 1's ✓ pulses; «front» card 2 glows; «Private» card 2's answer starts typing.

b1 SAY: "Five look-alikes cost the most points. Distance ranks sources for the same prefix; the metric ranks paths inside one protocol. A longer prefix always beats a lower distance. Dynamic NAT lends each active device its own address from a pool; PAT shares one by port. HSRP is Cisco's; VRRP is the open standard. And a subinterface lives on a router; an SVI is a VLAN's interface inside a switch, which is how a layer three switch routes between VLANs."
- r1 (lead, teacher M3, beginner #7): no new fact in the recap; l2b1 and management1 are gone (drop the "layer 2 switch" line, visual-p2-e.md).
- SHOW: «look-alikes» the board fades to 0 (nothing new over a half-dimmed board) and the LookAlikes heading types "Look-alikes";
  pair cards on their words (np-1-7 LookAlikes `cards` on BOTH layouts, v2 motion M11: desktop's `lines` filled only x
  640–920 and left two-thirds of the frame empty for ≈ 30 s, and five phone cards at a 128 pitch ran off the frame; desktop
  2 columns × 3 rows, cards 420 × 60 at y 110 / 186 / 262; phone `page` [0, 3], turning to [3, 5] on the word "HSRP"; each card a
  title `a ↔ b` (20 / 800, 19 on phones) and ONE sub ≤ 34 characters, typed with its right half): «Distance» "AD" (sub
  "ranks sources ↔ ranks paths"); «longer» "longest prefix" (sub "a /24 beats AD 1"); «Dynamic» "dynamic NAT" (sub "own
  address ↔ shared by port"); «HSRP» "HSRP" (sub "Cisco ↔ open standard"); «subinterface» "subinterface" (sub "router ↔
  a switch's VLAN interface").
- Also on the words: «metric» pair 1's right half "metric" types; «distance#2→dist1b» pair 2's right half "lowest AD"; «PAT» pair 3's right half "PAT"; «VRRP» pair 4's right half "VRRP"; «SVI» pair 5's right half "SVI" (v2, SME MUST 6: an SVI exists on any switch, even a layer 2 one for management; what needs a layer 3 switch is routing between VLANs with SVIs, and Lab 29's 2960 gets a management SVI next chapter); «three→l3b1» a note line under the cards types "layer 3 switch: routes between VLANs" (desktop start-anchored (60, 360); phone (24, 380), under page 2's two cards, which end at y 324); «two→l2b1» a second line "layer 2 switch: one SVI, for management" (desktop y 392; phone y 412) starts typing and finishes on «management».

Motion: one card answer or one pair per cue. Longest run with nothing new: 11 words.
Phone: the board's answers ≤ 19 characters ("the /24: longest" + line 2 "prefix" where needed: card 1 uses answer lines ["the /24:",
"longest prefix"]); the look-alikes as LookAlikes `cards` in two pages (cards 1–3 at y 100 / 228 / 356, then cards 4–5 at y
100 / 228 with the two SVI note lines at y 380 / 412), titles 19 / 800 and subs 19 / 700 ≤ 34 characters (≈ 357 units in a
460-unit text area).

### 22 · next — The map, complete (`part-map` closing)
visual: as `map`, current 1, doneCues ['d1', 'd2', 'd3', 'd4'] (item order), brightenCues { learn0: 0 }, chapterPill { text:
'Both classes ✓', cue: 'ch', at: [690, 420], pAt: [270, 470] } and tags [{ text: 'quiz → chapter done', cue: 'quiz0', at:
[690, 456], pAt: [270, 506] }] (v2, phone S14: at y 420 / 456 they sat on Part 1's compact card, ≈ y 362–424) (the 1.8 settled form: the chapter isn't done before the quiz).

b0 SAY: "Here's the map, complete. Last class: how routers learn routes. Today: choosing a route, NAT and PAT, router on a stick, and sharing the gateway. That's both classes of chapter two point one. The quiz finishes it."
- SHOW: «map→here» the cards; «learn→learn0» Part 1's card brightens; ticks on «choosing→d1», «NAT→d2», «stick→d3»,
  «sharing→d4»; «classes→ch» the "Both classes ✓" pill (sfx chime on `ch`); «quiz→quiz0» the tag "quiz → chapter
  done".

Motion: one tick per cue. Longest run with nothing new: 9 words.
Phone: Part 2's card on top with its four ticks; Part 1's compact card brightens; the pill and tag at (270, 470 / 506),
under Part 1's compact card.

### 23 · homework — Homework (`class-plan` homework)
rowCues ['p', 'l27', 'l28', 'quiz', 'next']; previewRows: true; pagesDesc [['Evening 1 · p7–8', 'p'], ['try the p7 tool',
'tool0'], ['Evening 2 · p9–10', 'nine2'], ['Evening 3 · p11', 'eleven3']] (v2, phone M23: the four parts join to 72
characters, so the desktop row keeps ONE line and the phone row TWO, "Evening 1 · p7–8 · try the p7 tool ·" / "Evening 2 ·
p9–10 · Evening 3 · p11" (≤ 40 characters each), with no phone variant and no taller row; the topics are spoken and the
lab rows carry the evenings);
lineCues { l27: { desc: 'd27', opens: 'o27' }, l28: { desc: 'd28', opens: 'o28' } }; labDesc (this scene's own, ≤ 30
characters): { 'ch2-1-two-doors': 'Evening 1 · backup + PAT', 'ch2-1-one-cable-two-routers': 'Evening 2 · trunk + HSRP' };
sub { d: 'Before the next chapter · about 3 hours over 3 evenings', p: 'About 3 hours · 3 evenings' }, subCue 'evenings0';
rowGlyphs { l27: [['nat', 'pat1']], l28: [['router', 'move2']] }; rowDesc { quiz:
{ d: 'Evening 3 · on the chapter\'s last page', p: ['Evening 3 · last page of the chapter', '80% finishes the chapter'] },
next: { d: 'Switching Technologies and Features', p: 'Switching technologies' } }; footNote { d: 'Keep …2-1-backup.pkt and
…2-1-stick.pkt: chapters 2.2 and 2.3 open them', p: ['Keep …2-1-backup.pkt and …2-1-stick.pkt:', 'chapters 2.2 and 2.3 open
them'], cue: 'keep', glowCue: 'open4' }. Five rows: desktop rh 72 (y 116–476) with the footNote at y 500; phone 5 × 80 = 400
(y 118–518) with the footNote at y 552 / 578.
Evenings (lab-number order; each reading on the evening of the lab that uses it): evening 1 = pages 7–8 (≈ 20 min) + Lab 27
(50) ≈ 70 min; evening 2 = pages 9–10 (≈ 20) + Lab 28 (65) ≈ 85 min; evening 3 = page 11 (≈ 10) + the quiz (≈ 20) ≈ 30 min;
total ≈ 185 min = "about three hours".

b0 SAY: "That's today's class. Your homework is about three hours, so spread it over three evenings. Evening one: read pages seven and eight, on choosing routes and on NAT, and try the route lookup tool on page seven."
- SHOW: «class» the rows' frame (all rows at 35%); «homework» the sub pulses; «evenings→evenings0» the sub "about 3 hours over
  3 evenings"; «seven→p» the pages row lights, its description "Evening 1 · p7–8"; «eight» the row glows;
  «tool→tool0» "· try the p7 tool".

b1 SAY: "Then Lab twenty-seven, Two Doors to the Internet, about fifty minutes, the same evening. It opens the dual-stack file Lab twenty-three saved, and its first step saves a copy under a new name, so that file stays safe. You'll add the floating backup route, watch the front desk's replies get lost, fix them with PAT, and read the translation table."
- r1 (phone #6): Lab 27's first step saves a copy; new cue «copy→copy1».
- SHOW: «twenty-seven→l27» the Lab 27 row; «fifty→d27» "~50 min · Evening 1 · backup + PAT"; «opens→o27» "opens
  brightwater-1-8-dualstack.pkt"; «floating» the row pulses; «lost» the row's description glows; «PAT→pat1» a `nat` glyph pops
  on the row (rowGlyphs); «table» the row glows.

b2 SAY: "Evening two: read pages nine and ten, on first hop redundancy and subinterfaces. Page ten, router on a stick, is the lab's first half, so you can read it first. Then Lab twenty-eight, One Cable, Two Routers, about sixty-five minutes. It opens the new building's file from Lab twenty-one. You'll build router on a stick, add BldgR2 behind the VIP, then shut NewBldg's staff subinterface and watch the VIP move."
- r1 (SME I5, teacher S, phone #9/#19): page ten can go first; the lab SHUTS NewBldg's staff subinterface; new cues «subinterfaces→subif2», «Page→page2», «half→half2»; «stick#2→stick2»; «shut→fail2».
- SHOW: «nine→nine2» "· Evening 2 · p9–10" types on the pages row and it pulses; «twenty-eight→l28» the
  Lab 28 row; «sixty-five→d28» "~65 min · Evening 2 · trunk + HSRP"; «opens→o28» "opens brightwater-1-7-vlsm.pkt"; «stick» the
  row pulses; «move→move2» a `router` glyph pops on the row (rowGlyphs).
- Also on the words: «twenty-one» the Lab 28 row pulses; «fail» its description glows.

b3 SAY: "Evening three: page eleven, the chapter's quick reference and look-alikes, then the chapter quiz. Score eighty percent, and chapter two point one is done."
- SHOW: «eleven→eleven3» "· Evening 3 · p11" types and the pages row pulses; «quiz→quiz» the quiz row lights with
  "Evening 3 · on the chapter's last page"; «eighty» its "80% finishes the chapter" pulses; «done» the quiz row glows.

b4 SAY: "Keep the files these labs save. The next two chapters' labs open them. Next class is chapter two point two: switching, where VLANs, trunks and SVIs get the full treatment. I'll see you there."
- SHOW: «Keep→keep» the footNote types; «open→open4» it glows; «Next#2→next» the "Next class: chapter 2.2" row; «switching» its
  description "Switching Technologies and Features" types; «there» the row glows once.
- Also on the words: «treatment» the description finishes typing.

Motion: one row and its lines at a time. Longest run with nothing new: 11 words.
Phone: rows 80 tall; lab rows two lines ("~50 min · Evening 1 · backup + PAT" 34 characters ≈ 345 units / "opens
brightwater-1-8-dualstack.pkt" 35 ≈ 373); the pages description two lines (≤ 40 characters each); the footNote under the
last row.
---

## Class plan rows
Learning path (the brief's shared decision; Part 1's file holds the one PATHS block and both files use it as is): video 1 →
pages 1–6 → Lab 26 → **video 2** → pages 7–11 → Lab 27 → Lab 28 → quiz. The 1.4 shape (labs between the videos) is already
supported by `classPlan()`, so no component change is needed:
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
- **Intro (plan):** Part 1's 8 real rows with `previewRows` and `LAB_DESC_2_1`: "Class: video part 1" ✓ → "Read pages 1–6" ✓
  → Lab 26 ✓ (rows 1–3 tick on «one», «six», «twenty-six») → today's video "Class: video part 2" (phone sub `videoShort`
  "Choosing, translating, sharing") → "Read pages 7–11" (description "Route selection · NAT · FHRP · subinterfaces · quick
  reference", phone one line "p7 routes · p8 NAT · p9–10 · p11") → Lab 27 ("~50 min ·
  Backup line: floating + PAT" + "opens brightwater-1-8-dualstack.pkt") → Lab 28 ("~65 min · Router on a stick + HSRP" +
  "opens brightwater-1-7-vlsm.pkt") → "Chapter quiz" ("80% finishes the chapter" on «eighty»). Desktop 8 × 49 = 392 ≤ 396;
  phone `heights` { p: [58, 58, 76, 58, 58, 76, 76, 56] } = 516 ≤ 522. No chain arrows: Lab 27 opens Lab 23's file and Lab
  28 opens Lab 21's; plan b1 / b2 say which lab made each file.
- **Homework (homework):** pages 7–11 (pagesDesc "Evening 1 · p7–8 · try the p7 tool · Evening 2 · p9–10 · Evening 3 ·
  p11", v2) → Lab 27 (~50 min, **evening 1**, opens brightwater-1-8-dualstack.pkt, saves
  brightwater-2-1-backup.pkt, which chapter 2.3's Lab 32 opens) → Lab 28 (~65 min, **evening 2**, opens
  brightwater-1-7-vlsm.pkt, saves brightwater-2-1-stick.pkt, which chapter 2.2's Lab 29 opens) → quiz (**evening 3**, "on
  the chapter's last page", 80%) → **Next class: chapter 2.2 "Switching Technologies and Features"**. Sub "Before the next
  chapter · about 3 hours over 3 evenings" (phone "About 3 hours · 3 evenings"). Evening 1 ≈ 70 min (pages 7–8 ≈ 20 + Lab
  27), evening 2 ≈ 85 min (pages 9–10 ≈ 20 + Lab 28), evening 3 ≈ 30 min (page 11 ≈ 10 + the quiz ≈ 20); total ≈ 185 min =
  "about three hours". Lab-number order; every lab after the pages it needs; each reading on the evening of the lab that uses
  it (the 1.8 round-1 rule). footNote "Keep …2-1-backup.pkt and …2-1-stick.pkt: chapters 2.2 and 2.3 open them" (≈ 401 units
  on the phone's first line). Lab 26's file (brightwater-2-1-ospf.pkt) isn't mentioned: no later lab opens it (Lab 26 step 6
  hint).
- **Lab pointers inside class** (short; the lab explains its own output; no IOS commands for NAT or HSRP taught): Lab 26 at
  longest b3 (step 3: the /32 beat the /24) and metric b2 (step 3: two equal-cost via lines); Lab 27 at pat-table b6 (steps
  3–5: the test server stands in for the internet, `show ip nat translations`, the ICMP query ID); Lab 28 at subifs b4 (steps
  1–3, Simulation shows the tag), vip b1 (step 4: .1 → .125, BldgR2 .126), hsrp b1 (step 4: priority 110) and hsrp b7 (step 6:
  preempt on NewBldg).
- labDesc (plan): Part 1's `LAB_DESC_2_1`, Lab 27 "Backup line: floating + PAT" · Lab 28 "Router on a stick + HSRP"; homework's own: "Evening 1 · backup +
  PAT" · "Evening 2 · trunk + HSRP".

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** longest b4 → b5: "Your turn. A packet for ten dot one dot three dot nine arrives at HQ. Which route carries it? Use
  the same two steps…" → "The static slash twenty-two… If you checked what contains the address before you compared
  lengths, that's exactly the method." (pretest 1, the compare drill; page 7's second destination)
- **G2** pat-table b2 → b3: "R1 can't use one ninety-two dot zero dot two dot two, port forty-nine two hundred, twice. What
  does it do?" → "It picks a different outside port: forty-nine two oh one… If you saw that the port is what has to stay
  unique, you've got the whole idea of PAT." (the series plan's ~5 min predict; quiz Q15)
- **G3** hsrp b5 → b6: "With it off, who's active now?" → "BldgR2 stays active… If you remembered that the default is off,
  well spotted: that's an exam favourite." (the series plan's ~10 min predict; quiz HSRP vs VRRP look-alike)
- The cold open's question ("Which one does HQ use?… If Lab twenty-six's step three comes to mind, hold that thought", v2) is the HOOK, not a fourth predict: open b4
  already names the wrong instinct, and longest b1 answers it on screen ("That's the answer to the opening question", chime),
  ≈ 4 min later — the 1.8 open's pattern ("How can they talk at all?").
- Three praise lines, each naming a different method (containment before length, keep the port unique, remember the default).
- Check-ins before big steps: contains b0 ("But before any rule, it asks one question"), pat-table b0 ("Let's watch PAT keep
  two conversations apart"), stick-walk b0 ("Let's follow one ping"), hsrp b2 ("Now watch the clock"), one-trip b0 ("Let's put
  the whole class together"). Half-time line: nat-limits b0 (53%).
- Teacher voice, first person to one learner: open b4 ("Most people's first instinct… That instinct is wrong"), ad b4
  ("Here's how I remember it"), pat-table b2 ("So here's my question for you"), hsrp b5 ("Here's my question"), homework b4
  ("I'll see you there"). Mix-ups and wrong instincts named FIRST: open b4 (AD first), longest b1 ("Comparing distances first
  is the mistake the exam is built to catch"), longest b2 (both routes point the same way here, not always), ad b6 (distance
  never beats a longer prefix), metric b3 (metrics across protocols), nat-limits b2 (NAT isn't a firewall), subifs b2 (the
  number after the dot is only a name), fhrp-why b1 (a second router alone doesn't help), hsrp b1 (a tie goes to the higher
  real address: set the priority), hsrp b6 (HSRP's preemption is off by default), final b1 (five look-alikes), and in v2 nat-why b1 (the main line only
  worked because Lab 5 gave the provider a route) and ad b4 (the aid's one exception, eBGP 20).
- What to memorize, with an aid: the three exam pins (metric b5, nat-limits b5, fhrp-kinds b6), the AD aid "what you set up
  yourself → protocols → second-hand" (ad b4), the funnel (metric b4), "the port is what has to stay unique" (pat-table b3),
  "gateway, route, translation" (one-trip b4). What can wait, said aloud: outside local ("usually the same… Inside local and
  inside global are the two you'll use most", nat-why b5), VLANs in depth and SVIs ("chapter two point two covers in depth",
  stick-why b1, stick-walk b5).

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz or the page checks; numbers checked)
1. HQ has S 10.1.0.0/22 [1/0], O 10.1.2.0/24 [110/2] and S* 0.0.0.0/0 [1/0]. Which route carries a packet to 10.1.1.200? →
   the static /22 (10.1.1.200 is outside the /24; the /22 is longer than /0) (rewatch: longest).
2. OSPF and RIP both offer a route to exactly the same prefix. Which goes in the routing table? → the OSPF route (AD 110
   beats 120) (rewatch: ad).
3. In R1's PAT table, what is 192.0.2.2:49201? → ExamRoom's inside global address and port (how it appears outside)
   (rewatch: pat-table).
4. Two HSRP routers both keep priority 100; their real addresses are .125 and .126. If they start at the same time, which
   becomes active? → the one at .126 (the higher real address wins a tie; v2, SME S17: without preemption, whichever router
   comes up first stays active) (rewatch: hsrp).
5. On a router, what does `encapsulation dot1Q 30` under G0/0.30 do? → ties that subinterface to frames tagged VLAN 30
   (rewatch: subifs).

## Lessons applied (docs/video-review-panel.md through "Chapter 1.8 (Phase 227)", up front)
| Finding | How this plan handles it |
|---|---|
| Order of operations stated loosely (1.8, the commonest round-1 finding) | Every rule in the chapter's own words: rule 1 "of all the routes that contain the destination… the longest prefix… wins, whatever its source"; rule 2 only "when rule one ties: two routes to exactly the same prefix, from different sources"; rule 3 "when one protocol offers several paths to the same prefix"; "distance only ever compares routes to the same prefix"; the funnel draws the order; containment is shown as the step BEFORE rule 1 (contains), never as a rule of its own. The HSRP sequence in order: hellos stop → hold time → active → VIP + MAC → gratuitous ARP → MAC table; NAT: rewrite out, record, reply, look up, rewrite back |
| A count never worked out on screen (1.6) | 32 − 22 = 10 host bits → 1,024; 256; 1 + 1 = 2 and 1 + 1 + 1 = 3 as pills on the path; 49200 taken → 49201; ten pool tiles + an eleventh PC; hellos at 3 / 6 / 9 against a 10 s hold bar |
| Pictures that turned back into text (1.5) / a payoff as a typed card (1.4) | Containment as bars to scale with markers; AD as Part 1's 0–255 scale with the new chips and brackets; metric as two paths with sums; NAT as chips rewritten AT R1; the four NAT names as a grid; the three NAT kinds as pictures; router on a stick as a frame climbing and descending one trunk; FHRP as a pill moving between routers and a timeline; the on-call analogy drawn; the payoff (one-trip) as one chip crossing three stops |
| A picture that contradicts the narration (1.4) | The route-selection winner is ringed only on "OSPF" after the rule is named; NAT's rewrite happens in the chip parked AT R1 (the 1.3 lesson); the VipPill sits between the routers on NEITHER until "active"; the what-if (one-trip, the tie, the second via) is dashed and tagged |
| A story chip that invites the wrong answer (1.4) | No dock chip during route selection; job two's chip shows "✓ PAT" only after the replies return; none in fhrp-kinds (VRRP / GLBP) |
| Analogies as text tables | The on-call phone (fhrp-kinds b4, with "where it breaks" in its own beat b5 since v2) and kilometres vs kilograms (metric b3) are drawn; the sorting-office analogy is page 1's (Part 1) |
| Labels on borders / chips over labels | Named lanes per scene: the rules rail, the why lane, NestBars' range-text lane, the right panel (NatWords, AdLadder), the step lane, the stop cards; PktChips park beside R1 in a stated box (x 252–408, y 262–338 on phones) |
| Red for success (1.5) | Red is listed exhaustively (Conventions: only faults the narration names; v1.1 moved the pool's eleventh device and the skipped server to neutral ✕); success = ✓, change / trap / look-alike = amber, blocked or excluded by design = neutral ✕ |
| A number written two ways on one screen (1.5) | The VIP is always "172.16.40.1" (spoken "dot one" only after it's shown whole); ports are "49200"/"49201", never "port 49,200"; "[110/2]" never also shown as "AD 110, metric 2" on the same screen |
| A word with two meanings (1.5) | "Gateway" = a host's default gateway only (the FHRP "virtual gateway"; routers' next hops are "next hop"); "table" = routing table or translation table, always named in full on first use per scene; "port" = a switch / router port in stick-why–stick-walk and a TCP/UDP port in the NAT scenes — the two never share a scene |
| Terms used before they're taught (1.3) | AD and metric (Part 1, recalled in the map b0); candidate (contains b3); ECMP (metric b2, from 1.6); NAT (nat-why b3); inside / outside / local / global (nat-why b4–b5); PAT (nat-kinds b3); access / trunk / 802.1Q (stick-why b2–b3); subinterface (subifs b0); FHRP / VIP (vip b0); active / standby (vip b3); priority, hello, hold time, gratuitous ARP, preemption (hsrp); SVI (stick-walk b5) |
| A forward reference left hanging | The open's question is answered at longest b1 (≈ 4 min); the four jobs tick in their scenes and again in final; "you'll have the real answer in a few minutes" is kept |
| No praise after think-moments / no half-time point (1.3) | G1–G3 each praise a different method; half-time at nat-limits b0 (53%); r1: moved to stick-why b0 (the routes/NAT → subinterfaces boundary) |
| Lab detail delivered in class (1.3) | Only what the idea needs: Lab 26's two table facts, Lab 27's test server and `show ip nat translations` + ICMP query ID, Lab 28's .125 / .126 / priority 110 / preempt / Simulation's tag. Not taught: `ip nat inside/outside`, `overload`, access-list 1, `standby` commands, `switchport mode trunk` |
| A long homework not split into evenings (1.4) | About three hours over three evenings, lab-number order, each reading on its lab's evening |
| Title card reusing a lab's name (1.4) | "Choosing, Translating, and Sharing the Gateway"; labs are "Two Doors to the Internet", "One Cable, Two Routers" |
| Stale state between examples (1.7 Part 3) | Reset table in For the build 6 (contains b4, longest b4 / b6, ad b5, metric b3, pat-table, hsrp b1 / b7) |
| Exam traps worded loosely (1.7) | "Whatever its source"; "only ever compares routes to the same prefix"; "inside its own protocol"; "NAT isn't a firewall: hiding an address isn't the same as checking traffic against rules"; "in HSRP it's off by default"; "the number after the dot is only a name"; "a few pings time out" (not a count) |
| Phone: spoken number split across subtitles (1.7) | The real `phraseChunks` (copied live from LessonAnims.js) on every SAY: 0 phrases over budget, 0 address / number splits, longest phone phrase 72 characters (two beats were rewritten to get there: metric b3, nat-limits b1) |
| Phone names for every icon (1.8) | Every device, card and chip carries its name on phones (TwoDoors, BldgMap, NatKinds titles, OnCall's tags); phone short texts are written into the beats (rail "1 Prefix", "2 AD", "3 Metric"; board subs; StopCards) |
| Said before shown / shown before said (1.8) | Every name, address and pill appears on its word; sets show unlabelled shapes only; 58 last-word events pop whole; the ladder's nine rows each on their word |
| Text tables where a picture was promised (1.8) | The only tables are tables the narration calls tables (HQ's routing table, the translation table, the subinterface table, the FHRP comparison); everything else is a picture |
| Shared homes that collide (1.8) | The rail and the dock chip never share the top lane; LabStrips' exceptions are written into their beats; the AdLadder takes the phone stage only while the cards are faded |
| v2: geometry stated but not laid out against its neighbours (the 2.1 plan reviews' commonest finding) | Every chip, card and tag the reviews placed on something now has a stated box checked against its neighbours (parking spots, lanes A / B, the lower lane, BldgMap's lane table, the HsrpTimeline's absolute rows); phone lower bands hold at most two things; new widths and boxes checked by script (l21/p2v2/checks_v2.py) |
| v2: a picture that runs ahead of its words (motion M5) | The HSRP playhead is tied to "dies" and "gone"; missing hellos appear as the playhead passes them |

## Motion plan check (counted, not estimated)
Method: scratchpad l21/p2/plancheck.py run on this file: every cue word found in its beat's SAY at the stated occurrence,
duplicate keys per scene (default key = word + beat), cue order within each SHOW / "Also" list, and the longest run of
spoken words with no new event across each scene (beat tails joined to the next beat's head, pin beats excluded, a scene's
set counting as its first event). Target **≤ 12 spoken words between new on-screen events** (≈ 4.7 s at 152 wpm, ≈ 4.1 s at
175; under the 6 s stillness gate). **Result (v2): every cue word found, 0 duplicate keys, 0 out-of-order cues, longest run
≤ 12 in every scene; 4,801 words (v3), 117 beats, 23 scenes, 4 narrated pins (static cards, skipped by the stillness scan).** (v1: the
same with 4,614 words, 116 beats.) The first count found 70 runs of 13–30 words
(spoken addresses and lists); each now has its own event ("Also on the words" lines), and the second pass's leftovers (vip
b0, nat-limits b1, one-trip b3) were fixed the same way.

| scene | longest run (words) | scene | longest run (words) |
|---|---|---|---|
| open | 12 | stick-why | 12 |
| title | 6 | subifs | 12 |
| map | 10 | stick-walk | 12 |
| plan | 12 | fhrp-why | 12 |
| contains | 12 | vip | 12 |
| longest | 11 | hsrp | 12 |
| ad | 12 | fhrp-kinds | 12 |
| metric | 12 | one-trip | 12 |
| nat-why | 12 | final | 12 |
| nat-kinds | 12 | next | 7 |
| pat-table | 12 | homework | 12 |
| nat-limits | 11 | | |

Continuous motion that also covers runs (not counted, not relied on): rows and addresses typing over their spoken words,
travelling chips (≤ 1.2 s), the ECMP packets alternating (metric b2), the pool filling (nat-kinds b2), the HSRP playhead and
hold bar (hsrp b2), the class-plan moving bar. One main mover per beat; every transition dissolves; no camera moves.

## Pronunciation watch-list (this part's words, in context; the chapter list is in Part 1's file)
Phonemize every entry IN ITS SENTENCE before recording (generate.py's Tokenizer); add SPOKEN fixes only where the reading is
wrong. Subtitles keep the SAY form.
- **Device names (new):** NewBldg → SPOKEN "new building" (the screen and subtitle keep "NewBldg"); BldgR2 → "building R
  two"; BldgSW (never spoken); StaffPC → "staff P C", LabPC → "lab P C", ExamPC (never spoken); R1 → "R one"; HQ, HQ's →
  "H Q", "H Q's"; WebHost → "web host"; Dana's.
- **Acronyms:** OSPF, OSPF's → "O S P F (s)"; EIGRP, EIGRP's → "E I G R P (s)" (check it isn't "eye-grip"); BGP; eBGP / iBGP
  → "E B G P" / "I B G P" (check the lower-case prefix isn't dropped: "Ebb G P"); RIP → "rip"; AD is never spoken (the
  narration says "distance" or "administrative distance"); ECMP → "E C M P"; NAT → "nat"; NAT's → "nat's"; PAT → "pat";
  NAT64 is not spoken; FHRP, FHRP's → "F H R P (s)"; HSRP → "H S R P"; VRRP → "V R R P"; GLBP → "G L B P"; **VIP → "V I P"**
  (check it isn't read "vip" like the word: the chapter and CompTIA say the letters); MAC → "mack" (existing); ARP → "arp"
  (existing); ICMP's → "I C M P's"; IPsec → "I P sec"; IPv6 (existing); SVI, SVIs → "S V I (s)"; VLAN(s) → "vee-lan(s)"
  (existing); WAN → "wan"; LAN → "lan"; TCP; PC, PCs, PCs' → "P C (s)".
- **Commands and interface names:** "show ip route" → "show I P route"; "show ip nat translations" → "show I P nat
  translations"; "G zero slash zero dot ten" (check "slash" and "dot" read as words, not punctuation); "eight oh two dot one
  Q"; "Encapsulation dot one Q ten" (check "Q" reads as the letter "queue", not "quarter").
- **Numbers:** "ten dot one dot zero dot zero, slash twenty-two"; "one ninety-two dot one sixty-eight dot ten dot eleven";
  "one ninety-two dot zero dot two dot two"; "two oh three dot zero dot one thirteen dot ten"; "one seventy-two dot sixteen
  dot forty dot one ninety-two"; "forty-nine two hundred", "forty-nine two oh one" (check "two oh one" isn't "two hundred
  one"); "four forty-three"; "one hundred ten", "two fifty", "two fifty-five"; "one hundred thirty thousand, eight hundred
  sixteen"; "one thousand twenty-four"; "eighty percent".
- **Words:** administrative, encapsulation, subinterface(s), preemption, preempt, gratuitous, unrequested, multipath,
  kilometres, kilograms, second-hand, higher-priority, on-call, hand-off, peer-to-peer, four-byte, dual-stack, three-clinic,
  look-alikes.
- **v2 additions (new narration, phonemize in context):** "Routing Information Protocol" (ad b3); "Lab twenty-six's step
  three" (open b4: the possessive on a number); "edge router", "clinic file" (open b6, nat-why b0); "documentation ranges",
  "standing in" (nat-why b2); "WebHost's address" (nat-why b2: "web host's"); "lends" (final b1); "a VLAN interface", "for
  management", "layer two switch" (final b1); "PAT list" ("pat list", not "P A T"); "Lab twenty-one" (stick-why b0).

## Component changes (shared code)
- **v2: one kit change, filed as shared request R15:** np-1-3 `PktChip` gets a `w` prop (default 156 = today's CHIP_W, so
  chapters 1.3 / 1.4 are unchanged; re-check their PktChip frames after the change); this part passes `w: 220` (phone M6: a 17-character mono-19 line is 194 units, plus 12 of padding each side).
  The np-2-1.js additions R10–R14 are Part 1's shared components (default-off), listed under "Shared requests to Part 1".
- Everything else this part uses exists: `part-map` (two parts, `recap`, `doneCues`, `chapterPill`, `tags`), `class-plan`
  (previewRows, heights, lineCues incl. a pages-row desc, labDesc, rowDesc, subCues, videoShort, pagesDesc, rowGlyphs, footNote with
  five rows), np-1-5 Whiteboard + DockChip, np-1-7 LookAlikes, np-1-5 RowTable, np-1-3 PktChip / Person, np-1-4 LabStrip,
  np-1-6 Dev / Link / SiteBox / Hull / L3Badge, np-1-2 Appl / Glyph / Pkt, KIT. CHECK at build: Glyph has `ear`, `nat`,
  `phone`, `rack`, `modem`, `router`, `globe`, `fork` (all present in np-1-2's list today).
- The shared drawings (ClinicRouters, RouteTable, AdLadder) are Part 1's np-2-1.js components; the default-off additions
  this part needs (RouteTable `len`, `cont`, `dx`, `tail`, `slot`, `ghostO`, `titleP`; AdLadder chip `ghost` / `tag` /
  `dy`, `arrowAt`; ClinicRouters' `mini` North LAN position) are in Part 1's reconciled spec (v1.1), marked [P2]; v2's
  R10–R14 are filed for the same spec.

## New components (build risk and what each reuses)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| RouteTable (Part 1's) | open, contains, longest, ad, metric | Medium-high (motion: many states) | used as specified (`line`, `split`) with the [P2] props of Part 1's reconciled spec (`len`, `cont`, `dx`, `tail`, `slot`, `ghostO`, `titleP`); this part's scene-level match dots, why-pills and "=" signs are linted with it (the why lane, the phone lane y 250) |
| NestBars | contains, longest | Medium | to-scale bars on one axis with computed markers; the phone range-text lane; built on np-1-7 `blockGeo` / `BlockLine` (motion) |
| AdLadder (Part 1's) | ad | Medium (motion: the lane / tick geometry is where four scenes broke) | three more chips at the lanes worked out in ad b3, scene-level brackets; phone `dy` + `arrowAt` (Part 1's spec); R10–R12 (tick numbers fade, tag side, two-line arrow) |
| ClinicRouters (Part 1's) | open, metric | Low here (High as a whole, Part 1's lint) | `mini` / `left` / `top` as specified; the `mini` North LAN position is in Part 1's spec ([P2]); R13 / R14 (cost-chip anchors in `left` / `top`, the LAN cost circle) |
| RulesRail | contains … metric | Low | three pills; np-1-8 FeatureTracker `header` pills restyled (motion) |
| RuleFunnel | metric | Low | three bars + three dropping chips |
| TwoDoors (+ `pat`), NatWords, NatKinds, NatTable | nat-why … nat-limits, one-trip | Medium | Dev / Link maps (np-1-7 `LanMap` as the base); PktChip (w 220) rewrites at R1 (strike + retype) in named parking spots; NatWords / NatTable cells from np-1-7 `AddressCard`, NatTable desktop = np-1-5 `RowTable`; the pool = np-1-7 `AddrTiles` |
| BldgMap (four modes) | stick-why … hsrp, one-trip | **High** (motion; v1 said medium-high) | the most reused Part-2 drawing; simplified in v2 to four position tables (devices, links, hulls, names, addresses) with every tag and card scene-level in the lane table (Part-2-only drawings → BldgMap); VLAN hulls without colour coding |
| TagFrame | stick-why, subifs, stick-walk | Low | np-1-8 `WrapBar` (`fresh` slides on, `peel` lifts off) |
| ConfigCard, ArpCard, MacRow, VipPill | fhrp-why … hsrp, one-trip | Low | small opaque cards; the VipPill's swing between routers |
| HsrpTimeline | hsrp | Medium-high (motion) | an axis in seconds, the playhead tied to two cues, missing hellos appearing as passed, the hold bar, the ping row; absolute row positions (v2); lint at 1 / 5 / 10 / 12 s |
| OnCall | fhrp-kinds | Low–medium | Person glyphs + a phone glyph + tags |
| OneTrip + StopCards | one-trip | Medium-high (motion) | reuses BldgMap / TwoDoors pieces in one path; the planned link dashed; phone stop cards carry R1's route lines and the NAT row |
| WB_DECK_21B | open, final | Low | np-1-5 Whiteboard `deck` |

Suggested build order: np-2-1.js first (Part 1's build order: every shared component linted with both parts' longest
texts and every [P2] prop, then frozen) → np-2-1c.js (open, contains, longest, ad, metric) → np-2-1d.js (NAT, then BldgMap,
TagFrame and the three router-on-a-stick scenes) → np-2-1e.js (fhrp-why … final, importing BldgMap, TwoDoors, NatTable and
WB_DECK_21B).

## Shared requests to Part 1 (R1–R9 settled in v1.1; R10–R15 filed in v2)
**v2 requests (filed in scratchpad l21/shared-requests-p2.md for Part 1's editor to merge into the shared spec and the CC
list; each default-off):**
- **R10 · AdLadder `tickNumO`** (0..1): the tick numbers fade (not the ticks) once lane-1 chips land; ad b3 fades them on
  «External» on desktop (motion M8: "OSPF 110" covered "100", "iBGP 200" covered "200").
- **R11 · AdLadder chip `tag.side`** ('below' | 'right' | 'left'): ad b3's "new" tags on the chip's baseline (desktop:
  connected 0 and RIP 120 right, never installed 255 left; phone all right) (phone M13: tags under chips 30 apart collided).
- **R12 · AdLadder `arrowText` with '\n'** and the phone `v` `arrowAt` (330, 190) for Part 2's ad: "↑ lower =" / "more
  trusted" (phone M13: the v1 position met connected 0's "new" tag). Merged by Part 1 (its v2 AdLadder spec: `arrowAt`
  (330, 190), two lines).
- **R13 · ClinicRouters cost-chip anchors and the North–South `label.at` for `left` and `top`** (desktop (141, 207), (339,
  207), (240, 374), label (240, 316); phone (158, 170), (382, 170), (270, 320), label (270, 250)) (motion S23).
- **R14 · ClinicRouters `lans[id].costChip`**: a LAN chip's cost as the r 16 cost circle at its left end (metric b0's South
  "1"; phone M11 / motion M26: a "cost 1" tag after the phone chip ran off the frame). If Part 1 adds `lans.tag.side`
  instead, Part 2 uses that on desktop and needs costChip only on the phone.
- **R15 · np-1-3 PktChip `w`** (default 156): Part 2 passes 220 (phone M6); a CC item, kit code.

**v1 requests (settled in v1.1; Part 1's "Notes for Part 2" and reconciled sections hold the outcome):**
**Outcome (v1.1):** R1 granted (Part 2's items in teaching order in `CHAPTER_2_1_MAP`; Part 1's map b0, next1 b1 and
homework1 b4 said them in that order in v1; since v2 Part 1's homework1 b4 names only the first); R2 adopted; R3 granted plus the further RouteTable props this part's beats use
(`tail`, `slot`, `ghostO`, `titleP`); R4 confirmed, with `mini`'s North LAN position added; R5 granted, with a
revised `dy` table (0 / 1 at ∓14 so they also clear 20) and `arrowAt`; R6 confirmed (both files); R7 confirmed against
Part 1's beats; R8 confirmed; R9 done (items 8–11 of the one list). The v1 requests follow, unchanged, for the record.
- **R1 · map item order.** Part 1's `CHAPTER_2_1_MAP` keeps the brief's page order ('Choosing a route', 'NAT and PAT',
  'Sharing the gateway (FHRP)', 'Router on a stick'). This part teaches router on a stick FIRST (V-order: Lab 28 builds it
  first, and the FHRP scenes then use BldgSW, the trunk and NewBldg's staff subinterface without a forward reference;
  page 10's own note says ".1 can become the virtual address", which reads after the subinterfaces). Request: swap the last
  two items, and Part 1's map b0 / next1 b1 peek words to «cable» then «gateway». If Part 1 keeps the order, this part keeps
  its scenes and changes only its map b1 sentence order (see map) — the cards then list topics in a different order from
  the video, which a reviewer may flag.
- **R2 · recap chips** — adopted Part 1's 'routing table', 'static + floating', 'OSPF cost' (map b0 «table», «floating»,
  «cost»).
- **R3 · RouteTable** — three default-off additions: (a) `len` as a `ring` / `warn` field key (the "/nn" only); (b) a
  continuation row `cont: true` (an indented second "[AD/metric] via …" line for an ECMP route); (c) `dx` (slide sideways
  while fading out). Everything else is used as Part 1 specified (`line` / `split`, `ok`, `ring`, `warn`, `strike`, `ghost`,
  `at`).
- **R4 · ClinicRouters** — no change; this part uses `mini` (desktop) / `top` (phone) in the open and `left` / `top` in
  metric. (Earlier draft's ClinicTri is withdrawn.)
- **R5 · AdLadder** — phone chips accept a `dy` nudge (0 / 1 and 250 / 255 sit 2 and 10 units apart on the `v` axis); this
  part adds connected 0, RIP 120 and never installed 255 at the desktop lanes in ad b3.
- **R6 · cue key convention** — default key = normalised word + beat number (+ `k<n>`), as 1.8 (Part 1's Conventions say "the
  1.8 conventions, unchanged").
- **R7 · terms this part recalls from Part 1 without re-teaching** (all in Part 1's list): administrative distance (trust
  ranking, same prefix only), metric (within one protocol), "[110/2]", the floating static (AD 250, "1 beats 250"), loopback
  as a /32, next hop / "via", ECMP, the EIGRP example [90/130816], the three-clinic network. Longest prefix match is
  previewed in Part 1 and taught here as THE first rule.
- **R8 · Part 1's homework "Next class" row** — "Next class: video part 2" + videoShort "Choosing, translating, sharing".
- **R9 · chapter alignment items** P2-1 … P2-4 join Part 1's one list ("Chapter and lab alignment (both parts)").

## For the build (checks the plan can't settle)
1. **Map items order** (R1, settled v1.1): the cards list Part 2's items in teaching order, and every beat in both files
   that names them says that order (Part 1 map b0 and next1 b1; Part 1's homework1 b4 no longer lists them, since v2 it says
   only "when several routes match, which one wins"; this part's open b9, map b1, next b0). Re-check
   if either file's narration changes.
2. **Phone geometry to lint first (v2 numbers):** RouteTable `line` rows (pitch 34) with the why lane under the card (y
   250) and the lower lane y 560–640 (two items at most); NestBars on the phone (bars at 330 / 380 / 428, range lane 460,
   axis 500, ticks 524) with three marker tags (308, marker 3 at 284); ad's lanes A / B (236 / 268) and the AdLadder `v` with
   ten chips, the `dy` nudges, the "new" tags on the right (R11) and the two-line arrow at (330, 190) (R12); the NatTable
   cards (116 tall) and NatWords' cells (80 + 2 × 200); TwoDoors' PktChips (w 220) parked at (404, 300) and (404, 220) clear
   of R1, SW1, WebHost and the PCs' names; the boundary at y 238 under the modem (150, 210); BldgMap's four modes with every
   lane of the lane table filled at once; the HsrpTimeline stack (MacRow 330 … event pill 606); OneTrip with one StopCard at
   a time holding up to four lines. Desktop first lints: NatWords at x 516–920 beside Records, pat-table's two parking spots
   and the full-width lab strip, the look-alike `cards` (2 × 3), one-trip's mini card / PAT-list tag / NAT row column.
3. **Subtitle chunks** (checked on the plan): scratchpad l21/p2/chunks.mjs runs the live `phraseChunks` (copied from
   LessonAnims.js on 2026-12-19): 0 over budget, 0 number splits, longest phone phrase 72. Re-run after any narration change.
4. **Cue check** (l21/p2/plancheck.py): 0 missing, 0 duplicate keys, 0 out-of-order, ≤ 12 words between events. The lesson
   file writes every key explicitly; the builder merges each beat's SHOW and "Also on the words" lists into one cue-ordered
   timeline.
5. **Pronunciation first** (the watch-list): VIP as letters, NewBldg / BldgR2 SPOKEN forms, "dot one Q", "forty-nine two oh
   one", "eBGP" / "iBGP", "EIGRP".
6. **Reset table (the 1.7 stale-state lesson):** contains b4 «Try» clears marker 1's ✓s and the table's dots; longest b3
  «already» fades NestBars to 0 before the lab card, b4 «turn» clears the lab card, the rows' ring / why pills / dots and every
  marker; longest b6 «exam» fades HQ's rows and NestBars to 0 before the exam rows; ad b5 «example» replaces the card's rows
  (desktop: the R1 card fades; phone: the ladder fades first); metric b3 «trap» fades ClinicRouters and the card to 0; metric b4
  «rules» fades the chips; pat-table: every chip fades after its run (no chip outlives its beat); hsrp b1 «active» clears the
  tie what-if; hsrp b7 «on» swaps the Active / Standby tags back. Each new example's first frame shows no value from the last.
7. **Lab facts the video relies on** (re-check at build): Lab 26 step 3's verify (the S /24 and O /32 side by side; O
   172.16.3.0/30 with two via lines); Lab 27 steps 1–5 (192.0.2.200 test loopback; [250/0] after G0/1 shut; R1's ping works,
   FrontDesk's fails; ICMP query IDs in `show ip nat translations`); Lab 28 steps 1–6 (VLAN names Staff / Exam / Lab; Gi0/1 to
   NewBldg, Gi0/2 to BldgR2; .125 / .126; priority 110 preempt; "up to about 10 seconds"; preemption on return). Alignment
   P2-4 asks the SME about the shut-down timing.
8. **The two lab worlds:** HQ (three clinics) and R1 (the clinic LAN) never appear in one picture except one-trip's what-if,
   which shows R1 and the new building only; the open's ClinicRouters and nat-why's TwoDoors are separate drawings.
9. **Narrated pins are static cards (v3, Part 1's rule):** metric b5 (39 words), metric b6's page pin (23), nat-limits b5
   (40) and fhrp-kinds b6 (44) are drawn by `pinCard` as static BeatCards; stillscan skips pins on purpose. Typed pins would
   be a LessonPlayer + stillscan change for every video: not this one.
10. **Shared requests:** R1–R9 settled in Part 1's file (v1.1); v2's R10–R15 filed with Part 1's editor. Build np-2-1.js from
    Part 1's spec once it carries R10–R14, and np-1-3 PktChip with R15's `w`, before any np-2-1c/d/e scene file.
11. **Lab facts the v2 narration adds (re-check at build):** Lab 27 step 3's `why` ("The main provider was given a route to
    the clinic LAN back in Lab 5; the backup provider doesn't, and on the real internet nobody would") behind nat-why b1;
    Lab 27's PAT list is access-list 1 for 192.168.10.0/24 only (one-trip b3 adds the building as Dana's plan); Lab 28 step 5
    shuts NewBldg's staff subinterface and says "a few timeouts (up to about 10 seconds)", which the neutral hsrp b4 ("a few
    pings time out") fits either way (alignment item 11 proposes the hedged lab line).

## Self-check against the build rules (docs/video-build-standard.md; DRAFT v2)
| Rule | Result |
|---|---|
| Every major idea: what → how → Brightwater example → second example → why | PASS: route selection (containment → rule 1 on HQ's table → 10.1.3.9 → Lab 26's /32 → the exam's /16 vs /24 → why: "the mistake the exam is built to catch", "this rule decides where the packet goes"); AD (the /22 pair → the hidden floating static → South's /24 from EIGRP and OSPF → the trap); metric (direct vs via North → the ECMP tie → kilometres vs kilograms → the funnel); NAT (the backup line → the rewrite → the four names → the three kinds); PAT (two PCs, both directions → the table read row by row → Lab 27); port forwarding + not a firewall + costs; subinterfaces (three cables → trunk + tags → subinterfaces + table → the walk → the trade-off → SVI / WAN); FHRP / VIP (the SPOF → VIP + virtual MAC → election → the timeline → preemption → VRRP / GLBP → the load balancer → the on-call phone); one-trip ties them together |
| Teacher voice: first person, mix-ups first, memorize vs can wait, check-ins, ≤ 3 guesses answered next beat | PASS (Predicts): 3 guesses, 3 different praise lines; 11 mix-ups named first; 3 pins + 5 aids; 2 "can wait" lines; 5 check-ins; a half-time line (53%) |
| Class framing: part-map, class-plan intro, homework with lab number / name / file / time and what's next | PASS: map (current 1, Part 1 ✓ with recap chips), plan (Part 1's 8 rows, rows 1–3 ticked, Labs 27–28 with files, the labs that made them, times, the quiz), next (map closing + "Both classes ✓" + "quiz → chapter done"), homework (three evenings, files opened and saved, the footNote, next chapter) |
| Facts match the chapter and labs; Brightwater addresses from the labs | PASS: 57 scripted checks (v1) + 33 (v2, l21/p2v2/checks_v2.py: the EIGRP metric, the documentation ranges, the PAT list, the HSRP timing, every new width and box); Lab 27 step 3's own reason quoted for nat-why b1; four alignment items (P2-1 … P2-4 = items 8–11 of Part 1's one list, with exact old → new text) and three video-only choices (V-order, V-close, V-hq) recorded there |
| Everything said is drawn; nothing before its word; payoffs shown | PASS by construction: every claim has a SHOW event on its word; sets are unlabelled; the open's answer is ringed on the table (longest b1); each job ticks on the drawing that solves it; one-trip's payoff is the reply arriving home |
| Sequences finish inside their beat | PASS: chip runs ≤ 1.2 s, retypes ≤ 0.6 s, the HSRP playhead 3 s from the 4th word of a 35-word beat; 58 last-word events pop whole |
| One mover at a time; set from frame 1; no 6 s stillness | PASS: ≤ 12 words between events in every scene (script) |
| Red = fault only; amber = changes; no layer colours | PASS (Conventions list every red event under the one colour rule for both parts; VLANs by label, not colour) |
| Phone first: labels ≥ 19, no long line, no empty half-screens, nothing off the edge, never shrink text | PASS on paper (v2: all 11 of the phone review's Part 2 MUST-FIXes laid out with stated boxes; nothing shrunk, text dropped, split or moved instead): route lines in Part 1's `line` form (≤ 40 characters ≈ 456 units at mono 19), NAT rows as cards, the AD ladder full-width only while the stage is clear, widths measured with teach.js `textW` for the title, chips, rows and footNote; lint list in For the build 2 |
| Marks ≤ 3, never on animating lists | PASS: no teacher marks planned (brackets on the AD ladder are part of the drawing) |
| Cue keys unique per scene; sfx on keys; predicts answered aloud | PASS (script: 0 duplicates; chimes listed by key; G1–G3 answered in the next beat) |
| Homework hand-off: lab rows with time + file, buttons, pointers when the idea is taught | PASS: rows from `classPlan()`; page 7's tool pin has "Read this page ▸"; pointers at longest b3, metric b2, pat-table b6, subifs b4, vip b1, hsrp b1 / b7 |

## Review log
**DRAFT v1 (2026-12-19).** Written from the chapter (ch-2-1.js pages 7–11, plus pages 1–6 for what Part 1 teaches), its
practice file (pretest 5, checks 22, quiz 22; this part's items in the Quiz map), objective 2.1's 12 leaf bullets (eight
here), Labs 26–28 (titles, times, start and save files, steps; Lab 26 only for callbacks), the series plan's 2.1 section,
docs/video-build-standard.md, docs/video-review-panel.md through Phase 227, and the 1.8b / 1.8 / 1.7 / 1.4 plans for format.
Every number checked with Python `ipaddress` (scratchpad l21/p2/checks.py, 57 PASS). Cue words, keys, order and stillness
checked with l21/p2/plancheck.py; subtitle phrases with the live `phraseChunks` (l21/p2/chunks.mjs). Written at the same time
as Part 1's plan without contact; what this part needs from it is listed once in "Shared requests to Part 1" (R1–R8) and in
"Shared components" (marked "shared, reconcile with Part 1"). **Aligned with Part 1 (same day, before hand-off):** after the lead's message and Part 1's finished file, this part
dropped its own ClinicTri, RouteTable and ladder specs for Part 1's ClinicRouters, RouteTable (`line` on phones, one line
per route) and AdLadder (the 0–255 scale, Part 1's seven chips recalled + 0 / 120 / 255 added in ad b3, rewritten); spoke
ADs Part 1's way ("one hundred ten"); took Part 1's recap chips and 8-row class-plan intro with `LAB_DESC_2_1`; drew HQ's
default route as a dashed what-if with no "via 203.0.113.2" and proposed a chapter fix (P2-1); named each network in the
closing walk. Re-checked: cue script 0 missing / 0 duplicate / 0 out-of-order, ≤ 12 words between events; live
`phraseChunks` 0 over budget, 0 splits. Open item for the reconciliation: the map's item order (R1). Next: the five-reviewer
plan review (scripts/lesson-review/plan_briefs.py).

**Reconciliation (v1.1, 2026-12-19).** Reconciled with Part 1 (docs/video-plans/network-plus-2-1.md, whose Review log
has the full list). What changed in THIS file (no SAY changed; word count, beats and cue keys unchanged):
- **Map order settled (R1):** the map scene's visual note now states the teaching-order items as shipped (no conditional);
  map b1 and next b0 already said them in that order; open b9 too.
- **Files:** the scene-file paragraph is settled: np-2-1c.js (open … metric), np-2-1d.js (NAT + stick-why, subifs,
  stick-walk), np-2-1e.js (fhrp-why … final); BldgMap and TagFrame now live in np-2-1d.js (BldgMap exported to e); the
  build order follows.
- **Shared components by name only:** the section now lists where each Part 1 component is used and points at Part 1's
  reconciled spec for every prop (the requests R3–R5 became [P2] props there, plus `tail`, `slot`, `ghostO`, `titleP`).
  Beats now name those props: open b2 (`slot`; the what-if default row as `ghost` + `ghostO` 0.7 + `tail`), contains b3
  (candidate dots are scene-level; the `match` state is gone), longest b6 (`titleP`), ad b0 (`slot` with "?"), ad b2
  (`dx`), metric b1 (`dx`), metric b2 (`cont`).
- **AdLadder phone numbers settled:** ad b3's phone `dy` table (0 −14, 1 +14, 20 +6, 110 −6, 120 +6, 250 −12, 255 +12;
  centres ≥ 30 apart) and the arrow at (260, 96) (superseded in v2: `arrowAt` (330, 190) on two lines, Part 1's v2 AdLadder
  spec, R12); ad b4's desktop brackets moved to y 482 / labels y 508 (under the
  lane-3 chip) with the arrow fading on «yourself», and the phone label "routing protocols" on two lines (checked:
  scratchpad l21/rc/checks.py).
- **Colour rule (one rule for both parts):** nat-kinds b2's eleventh device → neutral ✕ (blocked by design), fhrp-kinds
  b3's skipped server → neutral ✕ (no fault named), nat-limits b2's "NAT ≠ firewall" → amber ≠ (a look-alike); the
  Conventions, Lessons applied and Self-check rows say so.
- **One world, two drawings:** TwoDoors now labels its providers "ISP" / "BackupISP" (on nat-why b0's «main» / «backup»
  cues) and draws the cable modem on the backup link, as Part 1's R1Edge does (CHECK the modem against the chip parking
  box at build).
- **Alignment:** this file's list became a pointer: P2-1 … P2-4 are items 8–11 of Part 1's one list (with exact old →
  new text), V-order / V-close / V-hq are in its video-only list; beat references updated (open b2, Addresses, one-trip's
  header no longer cites P2-3).
- **Settled elsewhere:** class-plan heights (the same in both intros), "Shared requests to Part 1" (outcome paragraph
  added, R1–R9 all settled), For the build 1 and 10. Status → DRAFT v1.1.
- **Checks re-run:** l21/p2/plancheck.py 0 BAD (0 missing, 0 duplicate, 0 out-of-order; ≤ 12 words between events;
  4,614 words, 116 beats); l21/p2/chunks.mjs 0 over budget, 0 splits, longest phone phrase 72; l21/p2/checks.py 57 PASS.

**v2 (2026-12-19): all five plan reviews applied** (/tmp/lesson-review/plan-2-1/review-{sme,teacher,beginner,motion,phone}.md,
with the lead's decisions in the editor brief). Edited in parallel with Part 1's editor; what this part needs from the
shared code is filed as R10–R15 (scratchpad l21/shared-requests-p2.md), not edited into Part 1's file.

MUST-FIXes (every one that concerns Part 2):
- **SME 6** final b1: "an SVI lives on a layer three switch" → "an SVI is a VLAN interface on a switch: a layer three switch
  routes between them, and even a layer two switch uses one for management" (the brief's wording); card 5's sub "router ↔
  a switch's VLAN interface"; two note lines under the cards on «three» / «two». (SME MUSTs 1–5 and the DR wording are Part 1's.)
- **Teacher M4** nat-why b1: one sentence, Lab 27 step 3's own reason: "The main line only ever worked because the main
  provider was given a route to the clinic's network back in Lab five; on the real internet, no provider would have one."
  Amber "Lab 5" chip + a "real internet: no route" tag in the right panel.
- **Beginner M1** (the R1-vs-HQ decision) open b6: "That happens on R1, the main clinic's edge router, in your clinic file;
  HQ, North and South live in a separate file", with the two file tags (Labs 5, 15, 23, 27 / 18, 22, 26) and an amber ≠;
  nat-why b0: "the main clinic's edge router from your clinic file" + a "clinic file" tag under R1.
- **Beginner M3** (the documentation-range decision) nat-why b2: "Like WebHost's address, it comes from the documentation
  ranges in chapter one point seven, standing in for a real public address", with a tag; WebHost's address drawn.
- **Motion M5** hsrp b2: the playhead is still from «clock» to «dies», then tied to "dies" = 1 s and "gone" = 10 s (25 words
  ≈ 9.9 s, about real time); missing hellos appear as it passes them. **M8** ad b3: tick numbers fade on «External» (R10).
  **M11** final b1: LookAlikes `cards` on both layouts (desktop 2 × 3, phone pages 3 + 2), subs ≤ 34. **M12** longest b3: the
  lab lines are a RouteTable card, not a LabStrip; pat-table b6: a full-width strip (desktop y 238–302, phone y 300–370);
  subifs b4: rows end at 444 so the strip needs no fade, phone cards fade first. **M13** nat-why: parking at (480, 324),
  the modem at (242, 216) and the boundary at y 236, the request chip fades on «lost», the grid re-measured. **M14**
  nat-limits b3: table, rule box and the outside half fade to 0; the list on an opaque card. **M18** open b0: source chips
  in the card's code column. **M20** one-trip: VipPill at (470, 56), mini card / PAT tag / NAT row positions, smaller
  "main clinic" outline. **M21** vip / hsrp: ArpCard above StaffPC's ConfigCard, the FHRP title pill at (600, 46), hsrp's
  cards top-left, meters beside the routers. **M22** stick-why: VLAN tags right of the PCs (desktop) / under them (phone),
  the legend top-right / y 560. (M1–M4, M6, M7, M9, M10, M15–M17, M19, M23–M26 are Part 1's.)
- **Phone M6** PktChip w 220 (R15), address and port on separate lines, one parking spot + one waiting spot in pat-table;
  **M7** nat-why phone parking (404, 300), modem (150, 210), boundary y 238, the "floating static ✓" tag moved; **M8**
  NatWords 80 + 2 × 200 with ≤ 13-character subs (desktop re-measured too: x 516–920); **M13** ad: no phone "Part 1" chip,
  "new" tags right of the chips (R11), two-line arrow at (330, 190) (R12), rail tags in lane A; **M14** hsrp phone stack
  (MacRow 330 … event pill 606); **M15** contains marker 3's tag one row up; **M21** one-trip: route lines and the NAT row
  inside the phone stop cards, banner at (24, 440); **M22** open b0 chips (as motion M18); **M23** plan rowDesc one line,
  homework pagesDesc shortened to 72 characters (desktop 1 line, phone 2); **M24** nat-limits "½" at (40, 46), IPv6 pill at
  (270, 300); **M25** vip's FHRP pill at (270, 80), the VipPill's own place.

SHOULD-FIXes applied: SME 3 (metric b3: one prefix, 10.2.0.0/24, EIGRP 130,816; ad b5 shows the same number), 12
(nat-why b1 "may get there"), 13 (one-trip b3: "with the new building added to its PAT list" + tag), 14 (stick-why b3 "from
these VLANs"), 15 (contains b4 "a web server's address"), 16 (final b1 "lends each active device"), 17 (ready check Q4 "if
they start at the same time"). Teacher S16 (ad b4: "the one to learn by heart is external BGP, twenty, at the top of them",
amber ring), S17 (open b4: "If Lab twenty-six's step three comes to mind, hold that thought"), NICE fhrp-kinds split (b4
the mapping, b5 "where it breaks", b6 the pin), NICE stick-why b0 "In Lab twenty-one". Beginner S6 (nat-why b0 "a web
server out on the internet"), S9 (ad b4, in the teacher's wording), S10 (= SME 15), and the brief's gloss list: RIP
expanded (ad b3), the loopback as South's LAN (metric b1, with a note line), the cost rule with the destination's own cost
(metric b0, the brief's cost decision). Motion S1 (pins type in step: Conventions + metric b5 / b6, nat-limits b5,
fhrp-kinds b6, For the build 9), S3 (what "glows" means, Conventions), S7 (already Part 2's rule), S10 (phone NestBars up,
lower lane y 560–640), S11 (contains b0 pill / chip), S12 (longest "AD first?" in the why lane, pills fade on «both»), S13
(ad callback fades on b3 "trust"), S14 (nat-limits inbound chips one-line on the flow line), S15 (stick-walk route card
(360, 150), phone step lane 556–636, the WAN picture on a cleared stage), S16 (subifs gateway row under the names), S17
(fhrp-kinds table x 60–692, GLBP column x 710–920), S23 (R13), C5 (phone pool as dots), C6 (hsrp pill / tag places), the
risk ratings (BldgMap High, with a lane table and four position tables; HsrpTimeline, OneTrip, RouteTable medium-high;
AdLadder medium) and every reuse note (WrapBar, BlockLine, AddressCard, AddrTiles, RowTable, LanMap, FeatureTracker).
Phone S8 (metric b2 retitle + rows / sums), S9 (longest's lanes), S10 (nat-limits rule card in card 2's slot), S13 (subifs
phone PCs at 260 / 360 / 460, config in card 1), S14 (next's pill / tag at y 470 / 506), S15 (stick-walk WAN and the load
balancer placed on the phone).

Skipped or changed, with why:
- Teacher M4's optional b3 follow-on ("…and on a real clinic's main line, it runs there too"): skipped; b1's new sentence
  already says no provider would route a private address, and nat-kinds b3 says nearly every home and office router runs
  PAT, so the "NAT is only for backups" reading is closed without a third mention and another tag on the crowded main link.
- Beginner S9's reason ("external BGP is high because it's the only source for the outside world"): not used, because it
  isn't why eBGP is 20; the teacher's "learn this one by heart" wording is used instead.
- Motion S14's one-line reply chips in pat-table b4: replaced by phone M6's layout (two-line PktChips, one parking spot at
  R1, a waiting spot outside), because one-line "to 192.168.10.11:49200" chips (≈ 271 units) still crossed the boundary
  and the address-and-port lines match the requests the learner just watched; the motion review's concern (two stacked
  76-tall chips at R1) is gone. Its one-line chips are used for nat-limits' inbound requests.
- Motion M13's phone boundary y 232 / NatWords 90 + 190: phone M7 / M8's numbers used (y 238, 80 + 200), the phone
  reviewer's measurements being specific to the phone layout.
- Shared-spec rules (motion S22: tick-number fade, `lans.tag` side, link-chip anchors) and every Part 1 finding: Part 1's
  editor's; this file's needs are R10–R15.

Checks re-run: l21/p2/plancheck.py 0 missing / 0 duplicate / 0 out-of-order, ≤ 12 words between events in every scene
(4,777 words, 117 beats, 23 scenes, 4 pins); l21/p2/chunks.mjs (the live `phraseChunks`) 0 over budget, 0 number splits,
longest phone phrase 72; l21/p2/checks.py 57 PASS; l21/p2v2/checks_v2.py 33 PASS. Updated: Status, Length, Scenes table,
scene-file counts (c 36 / 1,490, d 39 / 1,661, e 29 / 1,211), Quiz map (fhrp-kinds pin → b6), Conventions, Part-2-only
drawings, Component changes, New components, Shared requests (R10–R15), For the build 2 / 6 / 9 / 10 / 11, Lessons
applied, Motion plan check, Pronunciation (v2 additions), Ready check Q4, Self-check. Next: Part 1's editor merges R10–R15;
then the reconciliation check of names across both files, and APPROVED.

**Confirmation round (v3, 2026-12-19): APPROVED.** Verdicts (/tmp/lesson-review/plan-2-1/confirm-*.md): **SME APPROVE**;
**teacher, beginner, motion, phone APPROVE WITH CHANGES**; no further round (the lead). Changes in this file, per item:
- **Narrated pins (motion N1, teacher N6; the lead's decision):** pins are STATIC cards, Part 1's rule word for word
  (LessonPlayer `pinCard` draws a static BeatCard; stillscan.js skips pins). The v2 "types in step" clauses are removed
  from the Conventions, metric b5 and b6, fhrp-kinds b6, the Motion plan check and For the build 9.
- **Teacher 5:** fhrp-kinds b4 speaks the mapping, "The number is the VIP, the doctor carrying the phone is the active
  router, and the backup doctor is the standby."; the three tags land on «VIP» (key num4), «active», «standby»; «doctor» /
  «backup» now only move the phone and light Person 2. (Teacher N1–N4 are Part 1's.)
- **Beginner N6 (optional, applied):** final b1 "even a layer two switch uses one for its own management address".
  (Beginner N1–N5 are Part 1's.)
- **SME N4:** the builder notes in Addresses (page 7's HQ default), the alignment pointer and open b2's "what if" note no
  longer quote "via 203.0.113.2" as page 7's row; page 7's imagined row is now `S* 0.0.0.0/0 is directly connected,
  Serial0/0/0`, and the on-screen row names no interface. Nothing in this file says G0/3. (SME N1–N3 are Part 1's.)
- **Phone N4:** nat-why's phone WebHost parking spot (290, 172), x 180–400; WebHost's phone sub fades as the chip arrives.
  **N11:** one-trip's phone parking (154, 296), x 44–264, clear of R1's outline. **N12:** nat-why b4's phone "inside" at
  (346, 254). (Phone N1–N3, N5–N10 are Part 1's.)
- **Motion N10:** TwoDoors' "BackupISP" name left of its icon on desktop (162, 186), above it on the phone (110, 162).
  **N11:** pat-table b6 «Lab»: the boundary labels fade and its top shortens to y 310 before the strip draws. **N12:**
  longest b3 «already»: b2's callback and "AD first?" fade with NestBars. **N13:** stick-walk draws no PC address row; the
  route card at (384, 150) (the trunk is at x ≈ 348 there); b4's five items placed (desktop x 560–920, y 90–200; phone the
  step lane) and faded on b5's "layer". **N14:** `stick-top`'s access cables as stacked elbows above the icons (desktop x
  360, y 150 / 136 / 122; phone y 214 / 204 / 194), VLAN tags left of each PC (desktop) / under the names (phone y 310).
  **N15:** hsrp's VipPill is one line; ConfigCard and ArpCard end at x 250; `mini` name positions given (Set and lane table).
  (Motion N2–N9 are Part 1's.)
Checks re-run on every changed beat: plancheck 0 BAD (4,801 words, 117 beats, ≤ 12 words between events); chunks.mjs 0 over
budget, 0 splits, longest phone phrase 72; checks.py 57 PASS; checks_v2.py 33 PASS. Updated: Status, Length, Scenes table
(fhrp-kinds 265, final 149), scene-file counts (e 1,235), half-time (2,529 of 4,801), Motion plan check.

### Panel round 1 (2026-12-20): narration consolidated
Five reviews (SME, master teacher, blind beginner, motion, phone) in scratchpad l21/r1/reviews/p2-*.md. 28 beats changed
in one batch (25 changed SAYs incl. the metric b5 pin, + 2 new beats: nat-why b2 split out of b1, nat-why b7), so the part is 119 beats, 5,026 words: every
change is listed OLD → NEW with its finding in scratchpad l21/r1/narration-p2.md, and each changed beat above carries an
"r1" line naming its finding and any cue retargets. Lead decisions applied: WebHost behind the main provider in Lab 27
(pat-table b6), nat-why b1 split with the learner's instinct named (new b2), "A D for short" (open b4, where AD is first named), the memorize list =
Part 1's nine (ad b3–b4, metric b5) with 255 the only new value, the inside-global mix-up named (new nat-why b7), no "PAT
list" (one-trip b3), no new fact in final b1, the check-in moved to stick-why b0, "every packet routed between VLANs"
(stick-walk b4), the six-digit metric ending its subtitle (metric b3). Visual fixes per scene file: l21/r1/visual-p2-c/d/e
and -teach.md; chapter/lab text: l21/r1/chapter-p2.md.

