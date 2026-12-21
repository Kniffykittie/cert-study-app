# Network+ 2.2 Switching Technologies and Features, Part 2 "Links and loops" — video plan

Status: DRAFT (v1, 2026-12-21; not yet reviewed) · Standard: docs/video-build-standard.md · Models:
docs/video-plans/network-plus-2-1b.md (APPROVED v3, the newest Part 2: format, depth, class framing, conventions) and
docs/video-plans/network-plus-2-1.md (how a Part 1 file owns the shared sections). **Sibling plan written at the same
time:** docs/video-plans/network-plus-2-2.md (Part 1 "VLANs, trunks, and SVIs", pages 1–6), which OWNS the shared
sections: the page split, `CHAPTER_2_2_MAP`, the learning path (`PATHS['network-plus']['2.2']`), the class-plan rows of both
parts, `LAB_DESC_2_2`, the conventions, the chapter pronunciation watch-list, the shared drawings in np-2-2.js (CoreMap,
FrameBar, SwitchPair, each with [P2] extension points that THIS file specifies) and the one chapter / lab alignment list.
This file was started before Part 1's shared sections existed and was aligned with them before hand-off (see "Matching
Part 1's shared sections"); what this part needs from the shared code or decides differently is filed as small,
default-off requests ("Shared requests to Part 1", R1–R9), **all adopted in Part 1's v1.1** ("Notes for Part 2" there).
Every lesson in docs/video-review-panel.md, through "Chapter
2.1 (Phase 228)", is applied up front ("Lessons applied").

This part REPLACES the spanning tree half of the legacy v1 pilot (src/data/guides/network-plus/lessons/ch-2-2-lesson.js:
the triangle scenes `stp-why` / `stp-how` and the six-setting round-up). Ideas kept from it: the broadcast that circles a
loop drawn frame by frame, "bridge is just an old word for switch", the SW3 root-port guess on the slow link, and "choose
your root on purpose". The narration below is new, in the teacher voice.

## Goals
- Objective 2.2 ("Given a scenario, configure switching technologies and features", objectives.js) has 10 leaf bullets.
  **Five live on this part's pages (7–12) and are all TAUGHT here**: **Link aggregation**, **Speed**, **Duplex**,
  **Spanning tree** and **Jumbo frames** (Coverage below). The other five (VLAN database, SVI, Native VLAN, Voice VLAN,
  802.1Q tagging) are Part 1's; this part recalls the 802.1Q tag (bridge-id b3, mtu b1), the native VLAN (lacp b6,
  symptoms b2) and the voice VLAN / SVIs (homework b2) without re-teaching them.
- Supporting ideas the quiz, checks and labs use (pages 7–12), each taught in a beat:
  - **Loops (page 9):** redundancy is good, but two paths at layer 2 are a loop; an Ethernet frame has no TTL (IP's TTL
    recalled from 1.1 / 1.2); a broadcast flooded both ways circles forever, every new broadcast adds copies that never die,
    and where a switch has three or more paths in the loop copies multiply: a **broadcast storm**; **MAC flapping**;
    duplicate frames; the patch-cable-between-two-wall-ports scenario; "which is NOT a loop symptom" (a native VLAN
    mismatch message).
  - **Spanning tree (page 9):** STP, IEEE 802.1D, blocks just enough ports to leave one active path; a blocked port stays
    up, listens, forwards no user frames; it unblocks when the active link fails; **BPDUs** every 2 seconds; "bridge" = an
    old word for switch; the city analogy mapped (centre = root bridge, best road = root port, barricade = blocked port,
    reopening = unblocking) and where it breaks (blocked links sit idle → link aggregation).
  - **The election (page 10):** the **bridge ID** = priority (default 32768) + MAC address (48 bits), lower is better;
    PVST+ needs one bridge ID per VLAN, so the 16-bit priority field's low 12 bits hold the VLAN number (the **extended
    system ID**, the same 12 bits as the 802.1Q VID), the top 4 bits are yours, so priority moves in steps of 4096; 32768 +
    1 = 32769, 32768 + 30 = 32798; how switches agree (each claims root, BPDUs carry the root ID and the sender's cost, a
    lower root ID is accepted and the link cost added); the four steps: root bridge (lowest bridge ID; tie → lowest MAC),
    **root port** (lowest total path cost; costs 100 / 19 / 4 / 2 for 10 Mbps / 100 Mbps / 1 Gbps / 10 Gbps, the exam's
    short method; ties → lower neighbour bridge ID → lower port ID on the neighbour's side), **designated port** (the end
    closer to the root; tie → lower bridge ID; every root port is designated), **block the rest** (alternate port); the
    triangle worked twice (all gigabit; then SW1–SW3 at 100 Mbps: 19 vs 4 + 4 = 8); choosing the root on purpose
    (priority 4096 / root primary).
  - **Recovery and edge ports (page 10 table):** 802.1D's blocking → listening (15 s) → learning (15 s) → forwarding,
    about 30 s, up to 50 s when the failure is noticed only by BPDUs stopping; **RSTP**, 802.1w: discarding / learning /
    forwarding, keeps the alternate port ready, about a second; on Cisco `spanning-tree mode rapid-pvst`; PVST+ / Rapid
    PVST+ (one tree per VLAN, so VLANs can use different roots and links); MSTP 802.1s (VLANs grouped into a few trees);
    **PortFast** (edge ports only: skip listening and learning; on RSTP it marks an edge port); **BPDU guard** (a BPDU on
    a PortFast port → **err-disabled** until shutdown / no shutdown).
  - **Link aggregation (page 7):** the problem (a second cable is blocked: a spare, not bandwidth); bundling into one
    logical link (EtherChannel, port channel, LAG, NIC teaming); STP sees one link, nothing blocks; **LACP** (IEEE 802.3ad,
    now 802.1AX; active starts, passive answers, at least one active), **PAgP** (Cisco; desirable / auto), static **on**;
    per-conversation **hashing** (the last-bit example, frames stay in order, 2 × 1 Gbps ≠ 2 Gbps for one transfer);
    members must match (speed, duplex, access VLAN or trunk allowed / native VLANs) or are **suspended**; a failed member
    leaves the bundle running with no STP recalculation; why LACP beats "on" (a miscabled static bundle can loop).
  - **Speed and duplex (page 8):** full vs half duplex (recalled from 1.5); **autonegotiation** by default; set both ends
    the same or neither; 1000BASE-T needs autonegotiation on (the timing source); fiber: speed from the transceiver,
    always full; the **duplex mismatch** step by step (forced end stops negotiating, the auto end senses speed but guesses
    half), **late collisions** on the half side (after the first 64 bytes), **CRC errors** and **runts** on the full side,
    pings fine / transfers crawl; the fix (back to auto, or both set the same); reading `a-full` / `a-100`.
  - **MTU and jumbo frames (page 11):** the MTU is the largest payload (1,500), the frame is 1,518 (1,522 tagged) (Part
    1's FrameBar sums, recalled); jumbo ≈ 9,000, one-sixth as many frames; storage (iSCSI, NFS to SAN / NAS), VM
    migration, overlays (VXLAN); every hop must agree; switches drop, can't fragment; routers could fragment IPv4 but DF is
    often set; "ping works, copies hang"; the test `ping -f -l 8972` with 8,972 + 8 + 20 = 9,000; plan every device on the
    path; keep storage in its own VLAN; CoreSW's (3560-24PS) gigabit-only jumbo limit (Lab 31 step 6).
  - **The reference page (page 12):** the symptom → setting table for this part's four symptoms (plus Part 1's native
    VLAN mismatch line, recalled), the "Find the fix" and "Who blocks?" drills, the five look-alikes of this part.
- Reading-only extras (named at most, with the reason): MSTP's instances (named once, rstp b5: the table names it, no
  quiz item asks more); the long-method costs (one tag, "bigger numbers", election b5: the chapter gives one example and
  says the exam uses the short ones); root guard, BPDU filter, UDLD (not on 2.2's pages; chapter 5.3's); the IOS
  `errdisable recovery` timer (chapter 5.2's). The IOS commands taught in class are only the ones the quiz or a check
  depends on or the lab result reads back: `spanning-tree vlan … priority 4096` (imaging b2), `spanning-tree mode
  rapid-pvst` (rstp b4), `spanning-tree portfast` / `bpduguard enable` (edge b2–b3), `channel-group 1 mode active` and
  `show etherchannel summary` (lacp b6), `show interfaces status` (duplex b4), `ping -f -l 8972` (jumbo b4). Everything
  else (`interface range`, trunk commands on the port channel, `show system mtu`, the jumbo command) is Lab 30 / 31's job
  (the 1.3 "lab detail delivered in class" lesson).
- Labs (src/data/labs/network-plus-guide.js, chapter '2.2'; Part 2's homework is Labs 30 and 31, Part 1's file's table):
  - **Lab 30 `ch2-2-two-switches-one-loop` "Two Switches, One Loop: Spanning Tree and LACP"** (60 min, advanced; opens
    **brightwater-2-2-vlans.pkt**, Lab 29's save; step 1 saves a copy as **brightwater-2-2-loop.pkt**, which no later lab
    opens): BldgSW2 (2960) + ImagingPC (PC-PT, 172.16.40.195/27, gateway .193, VLAN 30 on BldgSW2 Fa0/1); BldgSW Fa0/23 ↔
    BldgSW2 Fa0/23 and Fa0/24 ↔ Fa0/24 with Copper Cross-Over cables, both trunks, native VLAN 999; step 2 `show
    spanning-tree vlan 30`: both priorities 32798, the lower MAC is root, exactly one of the four ports is Altn BLK; step 3
    `spanning-tree vlan 1,10,20,30,99,999 priority 4096` on BldgSW → 4126, BldgSW2 Fa0/23 Root FWD, Fa0/24 Altn BLK (the
    root side's lower port ID); step 4 `ping -t 172.16.40.194` from ImagingPC, shut BldgSW2 Fa0/23: ~30 s lost under PVST+,
    1–2 under `spanning-tree mode rapid-pvst` (both switches); step 5 `channel-group 1 mode active` on Fa0/23–24, port
    channel 1 as the trunk (native 999), `show etherchannel summary` → Po1(SU), LACP, Fa0/23(P) Fa0/24(P), no blocked port;
    step 6 the native VLAN mismatch (Part 1's topic) on the port channel.
  - **Lab 31 `ch2-2-switch-that-routes` "A Switch That Routes, and a Phone That Shares a Port"** (60 min, advanced; **a
    new file** saved as **brightwater-2-2-core.pkt**, which chapter 2.3's **Lab 33** opens): headquarters' new core ("Headquarters is being renovated"),
    CoreSW (3560-24PS); steps 1–3 are Part 1's (SVIs, an SVI going up/down, the voice VLAN with the phone on Fa0/3 and
    LobbyPC behind it); step 4 `interface range FastEthernet0/1 - 4`, `spanning-tree portfast`, `spanning-tree bpduguard
    enable`, RogueSW (2960) Fa0/1 → CoreSW Fa0/4 on a crossover → `%SPANTREE-2-BLOCK_BPDUGUARD`, Fa0/4 err-disabled,
    recovery = remove RogueSW, then shutdown / no shutdown; step 5 `show interfaces status` (Fa0/1–3 connected, a-full,
    a-100) and `show interfaces FastEthernet0/2` ("Full-duplex, 100Mb/s", CRC / late collision counters 0); step 6 `show
    interfaces FastEthernet0/1` (MTU 1500), `show system mtu`, a jumbo plan for the imaging archive (gigabit ports only on a
    3560-24PS; 10/100 ports stop at 1998), tested with `ping -f -l 8972`.
  - **Lab 29** (Part 1's homework, done before this class) is called back once: its save is the file Lab 30 opens (plan
    b1, homework b1), and its management / native VLAN 999 settings are why the two new trunks carry native 999.

### Quiz map (every pretest item, page check and quiz item on this part's pages → the beat that teaches it)
Quiz numbers are the QUIZ order in ch-2-2-practice.js (Q1–Q22). Items on Part 1's pages are listed at the end.

| Item | Answer | Taught in |
|---|---|---|
| Pretest 2: why run spanning tree | prevent loops on redundant links | loop b0–b4; stp b0 |
| Pretest 4: standard Ethernet MTU | 1,500 bytes | mtu b1–b2 |
| Pretest 5: port hard-set 100/full, PC on auto, slow + errors | duplex mismatch | mismatch b0–b7 |
| Check link-aggregation 1: which LACP pair won't form | passive + passive | lacp b4 |
| Check link-aggregation 2: 2 × 1 Gbps, one backup transfer | about 1 Gbps | hashing b3–b4 |
| Check speed-duplex 1: symptoms of a duplex mismatch | late collisions one end, CRC the other | mismatch b3–b5, b7; pin b8 |
| Check speed-duplex 2: rule for setting by hand | both ends the same, or neither | duplex b2; mismatch b7 |
| Check spanning-tree 1: why a storm doesn't fade | Ethernet frames have no TTL | loop b3 |
| Check spanning-tree 2: a blocked port | stays up, forwards no user frames | stp b1 |
| Check stp-election 1: all default priorities, who's root | lowest MAC | bridge-id b6; election b3; imaging b0 |
| Check stp-election 2 (ordering): the four decisions | root → root ports → designated → block | election b3–b8; pin b9 |
| Check mtu 1: servers at 9000, one switch at 1500 | small pings work, large transfers fail | jumbo b1–b2 |
| Check mtu 2: which traffic uses jumbo frames | storage to a SAN | mtu b4 |
| Check compare 1 (matching): four symptoms | native mismatch / duplex / STP blocking / MTU | symptoms b1–b2 (the native line recalls Part 1) |
| Q10 (multi): two true statements about link aggregation | STP sees one link; members match | lacp b2; hashing b5 (wrong options: hashing b0 "doesn't split each frame", lacp b5 "PAgP is Cisco's own") |
| Q11: which standard defines LACP | 802.3ad | lacp b3 |
| Q12: PC on auto, switch forced 100/full: PC's duplex | half | mismatch b1 |
| Q13: required for 1000BASE-T | autonegotiation on | duplex b3 |
| Q14: STP off, patch cable between two wall ports, floor freezes | a loop and a broadcast storm | loop b6; edge b6 |
| Q15: default cost of a 100 Mbps link | 19 | election b4; imaging b2 |
| Q16: make the core switch the root | lowest priority | bridge-id b6; imaging b1 |
| Q17: RSTP's main advantage | converges in about a second | rstp b3; final b1 |
| Q18: visitor's switch on a PortFast + BPDU guard port | err-disabled | edge b3–b4 |
| Q19: full-size tagged frame | 1,522 bytes | mtu b1 |
| Q20: test jumbo frames end to end | a large don't-fragment ping | jumbo b4–b5 |
| Q21 (matching): native / voice / SVI / port channel | port channel = several links bundled as one | lacp b1 (the other three are Part 1's) |
| Q22: NOT a loop symptom | a native VLAN mismatch log message | loop b7 pin |
| Drill "Find the fix" (compare page) | LACP on both cables | open b2–b3; lacp b0–b7; symptoms b1 |
| Drill "Who blocks?" (compare page) | SW3's port to SW2 | election b6–b8 (the drill's own triangle) |
| Part 1 items | — | Pretest 1, 3; every check on switching-basics, vlans, trunking, native-vlan, voice-vlan, svi; check compare 2 (SVI vs subinterface); Q1–Q9 |

Nothing on this part's pages is answerable only from the reading.

### Coverage (5 leaf bullets → scenes)
Link aggregation → open (the problem), stp b5 (why it exists), lacp (bundle, LACP / PAgP / on, Lab 30's Po1), hashing
(sharing, rules, suspended, failure, LACP vs on), symptoms b1, final · Speed → duplex (speeds, autonegotiation, 1000BASE-T,
fiber), mismatch b1 (the auto end senses the speed), hashing b5 (members match) · Duplex → duplex (full / half), mismatch
(the mismatch, its evidence and fix), symptoms b1, final · Spanning tree → loop, stp, bridge-id, election, slow-link,
imaging, rstp, edge, symptoms b2, final · Jumbo frames → mtu (sizes, jumbo, uses), jumbo (every hop, the test, the plan),
symptoms b2, final. The final scene names all five again (the board's answers and the look-alikes).

## Length
Counted by script from the SAY lines below (scratchpad p22b/plancheck.mjs, which also runs the real `phraseChunks`; the 4
narrated pins included): see "Motion plan check" for the counts. **≈ 4,639 words, 127 beats, 22 scenes →
≈ 30.5 min at 152 wpm** (the 2.1 planning rate), ≈ 28.6 min at 162 wpm (2.1 Part 2 as recorded). Under the
~40-minute ceiling.
- **Why this length:** this part carries the chapter's two "slow is right" topics and takes them slowly: the spanning
  tree election is five scenes (bridge-id, election, slow-link, imaging, and the "how switches agree" beats) with every
  number spoken and drawn: the bridge ID bit by bit (16-bit priority, 12-bit extended system ID, steps of 4096, 32768 +
  30 = 32798, 4096 + 30 = 4126), the cost table, every path sum (4; 4 + 4 = 8; 19 vs 8; 19 = 19 → port ID), every
  designated-port tie; and the MTU arithmetic (14 + 1,500 + 4 = 1,518; + 4 = 1,522; 9,000 ÷ 1,500 = 6; 8,972 + 8 + 20 =
  9,000). Each of the five leaf bullets gets what → how → a Brightwater example → a second angle → why: spanning tree (the
  imaging room's two cables → the triangle twice → Lab 30's real numbers → the 30-second wait → desk ports), link
  aggregation (the idle cable → Po1 → hashing with ImagingPC's conversations → the 2 × 1 Gbps exam version → the rules),
  speed / duplex (CoreSW's a-full / a-100 → the pre-renovation forced port → the evidence on each end), jumbo frames (the
  frame sums → six to one → headquarters' imaging archive and CoreSW → the big ping's arithmetic → the gigabit-only limit).
- **Split check:** this part matches its homework exactly (pages 7–12, Labs 30–31 as Part 1's learning path says). It
  can't split further without separating Lab 30 from the spanning tree pages or Lab 31 from speed / duplex and MTU.
- No spoken video durations; lab times are spoken only in the class plan and the homework. **Half-time line:** lacp b0
  ("We're about halfway through today's class…"), at the spanning tree → link aggregation boundary (≈ 55% of the
  words, counted by script).

## Addresses and names (one source of truth: the chapter pages and the labs; every number checked by script)
- **Brightwater Veterinary Clinic**, mentor **Dana**, the learner = the junior tech. Three worlds, never drawn together:
  1. **The new building's imaging room** (Labs 28–30; Part 1's SwitchPair): **BldgSW** (2960) — trunks to **NewBldg**
     (router, Gi0/1) and **BldgR2** (router, Gi0/2) from chapter 2.1; **LabPC 172.16.40.194** on BldgSW (VLAN 30, Fa0/3);
     **BldgSW2** (2960, new in Lab 30) with **ImagingPC 172.16.40.195/27**, gateway **172.16.40.193** (NewBldg's VLAN 30
     subinterface), on BldgSW2 **Fa0/1**, VLAN 30; the two inter-switch links **BldgSW Fa0/23 ↔ BldgSW2 Fa0/23** and
     **Fa0/24 ↔ Fa0/24**, FastEthernet = **100 Mbps = cost 19 each**, both trunks with **native VLAN 999**. Bridge IDs for
     VLAN 30: both **32798** by default (32768 + 30), so the lower MAC is root (Packet Tracer's MACs decide: either switch
     can win, Lab 30 step 2); after step 3 BldgSW **4126** (4096 + 30) = root, BldgSW2 32798. The result: BldgSW's two
     ports designated, **BldgSW2 Fa0/23 root port (FWD)**, **BldgSW2 Fa0/24 alternate (Altn BLK)**, because both paths cost
     19 from the same neighbour and BldgSW's Fa0/23 has the lower port ID. Port channel **Po1** = 2 × 100 Mbps = **200 Mbps**
     total, one conversation ≤ 100 Mbps. Lab 30's ping: ImagingPC → LabPC (`ping -t 172.16.40.194`).
  2. **The chapter's triangle** (page 10's worked examples, the compare page's "Who blocks?" drill, and the page-10
     `stp-election` tool): **SW1, SW2, SW3**, every link 1 Gbps = **cost 4**, every priority **32769** (32768 + VLAN 1); MACs
     as in GuideDiagram.js's STP_SWITCHES so the video and the page's tool agree: **SW1 0000.0c11.1111**, **SW2
     0000.0c22.2222**, **SW3 0000.0c33.3333** (shown as "…11.1111" etc. on the triangle). Example 1: SW1 root, SW2 and SW3
     root ports toward SW1 (4 vs 4 + 4 = 8), SW2–SW3 tie at 4 → SW2 designated, **SW3's port toward SW2 blocks**. Example 2
     (SW1–SW3 at 100 Mbps, **cost 19**): SW3 direct 19 vs via SW2 4 + 4 = **8** → SW3's root port faces SW2; SW1's end of
     the slow link designated (cost 0); SW2's end of SW2–SW3 designated (4 vs 8); **SW3's end of the slow link blocks**.
     Port names (G0/1, G0/2) are never shown (the chapter's example has none).
  3. **Headquarters' new core** (Lab 31, after the coordinator's story fix, commit 24f8549: the 10.61 network is
     headquarters; "North" is only the separate clinic across town, 10.62.0.0/16, Lab 50, never mentioned in this part; Part 1's CoreMap, layout `core`): **CoreSW** (3560-24PS, layer 3, PoE) with
     **StaffPC2 10.61.10.10** (Fa0/1, VLAN 10), **ExamPC2 10.61.20.10** (Fa0/2, VLAN 20), the **IP phone** (7960, Fa0/3,
     voice VLAN 50) with **LobbyPC** behind it (VLAN 10, DHCP), a spare desk jack **Fa0/4**, and **RogueSW** (2960, its
     Fa0/1 to CoreSW Fa0/4 on a crossover, step 4). Desk ports Fa0/1–4 get PortFast + BPDU guard; Fa0/1–3 read **a-full /
     a-100**. MTU **1500** today; jumbo **9000** only on the gigabit ports (10/100 ports max **1998**). The imaging archive
     (a server + its storage) is Lab 31 step 6's PLAN only (never built in Packet Tracer): drawn as "imaging server" and
     "archive storage" with a "plan · Lab 31" tag.
- **The slow PC from before the renovation** (mismatch scene) is Lab 31 step 5's story line ("The exam-room PC was 'slow' at
  the old clinic", i.e. headquarters before its renovation; the video says "before the renovation" so "old clinic" is
  never heard as a different site) worked with the chapter's own example (page 8: switch port hard-set `speed 100` + `duplex full`, the PC on auto
  → 100 half, CRC errors climbing on the switch). Drawn as "old switch port" and "exam-room PC" with a "before the renovation" tag;
  never given an address or a device name from a lab.
- **The jumbo test's arithmetic:** 8,972 (ICMP data) + 8 (ICMP header) + 20 (IP header) = **9,000** = the MTU; 9,000 ÷
  1,500 = **6**; frame sums 14 + 1,500 + 4 = **1,518**, + 4 (802.1Q tag) = **1,522** (Part 1's FrameBar sums, recalled).
- **Bridge ID arithmetic:** priority field 16 bits = 4 (yours) + 12 (extended system ID); the top four bits' values
  32,768 / 16,384 / 8,192 / 4,096; steps of 4,096 from 0 to 61,440 (16 values; 61,440 shown as the axis end, not spoken);
  32768 + 1 = 32769; 32768 + 30 = 32798; 4096 + 30 = 4126; 2¹² = 4,096 (not spoken: the 12-bit VLAN range is Part 1's).
- **The hashing example** uses example bits, tagged "example bits" on screen: ImagingPC's MAC ends in a 1 bit; LabPC's
  in a 1 (1 and 1 → 0 → cable one, Fa0/23); the gateway's (NewBldg's VLAN 30 subinterface) in a 0 (1 and 0 → 1 → cable
  two, Fa0/24). No MAC value is shown (none is in the labs).
- **Checks run** (scratchpad p22b/checks.mjs, plain arithmetic + the GuideDiagram `stpElect` function run under node: all PASS, and both triangles' roles equal the plan's): both
  triangle examples' roles from `stpElect('SW1', -1)` and `stpElect('SW1', 1)` (the slow link is STP_LINKS index 1, SW1–SW3);
  32768 + 1, + 30; 4096 + 30; the four place values; 14 + 1500 + 4; + 4; 9000 / 1500; 8972 + 8 + 20; 2 × 100; the Lab 30
  pair (equal costs 19, root side port IDs 23 < 24 → Fa0/23 root port, Fa0/24 alternate) by a 2-switch version of the same
  rules.

## Matching Part 1's shared sections (what this file adopts, and what it asks to change)
- **Page split:** pages 7–12 (link-aggregation, speed-duplex, spanning-tree, stp-election, mtu, compare): adopted.
- **Learning path:** video 1 → pages 1–6 → Lab 29 → **video 2** → pages 7–12 → Lab 30 → Lab 31 → quiz (Part 1's PATHS
  block, copied in "Class plan rows"): adopted, no change.
- **`LAB_DESC_2_2`:** Lab 30 'Spanning tree + LACP', Lab 31 'L3 switch + phone + PortFast': adopted for the intro; the
  homework passes its own per-evening descriptions (2.1b's pattern).
- **`CHAPTER_2_2_MAP`:** Part 1's v1 kept Part 2's five item texts in PAGE order and gave Part 2 the wording and the order
  (**Part 1 v1.1 has adopted R1**: the items below are now its map). This part teaches spanning tree BEFORE link aggregation (the cold open's idle cable needs spanning tree first, and Lab 30 runs
  in that order: block → root → recovery → LACP), so **R1 asks for the same five texts in teaching order**:
  `['Why loops are deadly', 'How spanning tree chooses', 'Link aggregation', 'Speed and duplex', 'MTU and jumbo frames']`
  (unchanged wording, so Part 1's peek words «deadly», «chooses», «bundling», «duplex», «frames» still name them; only the
  `peekItemCues` / `nextItemCues` arrays are re-ordered to item order). RSTP, PortFast and BPDU guard sit under "How
  spanning tree chooses" (they're on the same page, 10). Recap chips on Part 1's card: Part 1's suggestion, adopted:
  'VLAN database', 'tags + native', 'SVIs'.
- **Class-plan intro:** Part 1's 8 rows, `previewRows`, `LAB_DESC_2_2`, rows 1–3 tick on plan b0 «one», «six»,
  «twenty-nine»: adopted. **R2** asks for Part 2's intro heights to be 2.1 Part 2's AS BUILT (desktop `[38, 38, 38, 49.5, 66,
  58, 58, 49.5]` = 395, phone `[54, 54, 76, 58, 62, 84, 84, 50]` = 522): the panel found the 2.1 plan's heights too short
  for a lit lab row's two lines plus the moving bar, and this intro lights two lab rows with two lines each.
- **Homework:** Part 1's suggestion (three evenings, lab-number order, pages 7 + 9 + 10 with Lab 30, pages 8 + 11 with Lab
  31, page 12 + quiz; the reminder that Lab 31 steps 1–3 are Part 1's; footNote on …2-2-core.pkt): adopted word for word.
- **Conventions:** Part 1's list (cues, keys, colour rule, never scale text, lanes, glows, CLI cards ≤ 40 characters on
  phones, LabStrip band, pins, sounds): adopted, with three Part 2 additions in "Conventions (Part 2 additions)".
- **Spoken numbers:** Part 1's forms ("one thousand five hundred eighteen", "nine thousand", "eight thousand nine hundred
  seventy-two", "port channel one", "Fast Ethernet zero slash two"): adopted. **Addition (R3):** after a port's full name
  is spoken once in a scene ("Fast Ethernet zero slash twenty-three"), later beats say "port twenty-three" (the label and its
  number stay together; the screen keeps "Fa0/23").
- **Shared drawings:** this part uses **SwitchPair** (loop, stp, imaging, rstp, lacp, hashing, open), **CoreMap**
  (edge, duplex) and **FrameBar** (mtu) with the [P2] extension points specified below ("Shared drawings: Part 2's
  extensions", R4–R6), all default-off so Part 1's frames don't change.
- **Scenes → files:** Part 1's table leaves np-2-2c / np-2-2d to this part; this part uses **np-2-2c.js, np-2-2d.js and
  np-2-2e.js** (three builders, as 2.1 Part 2) (R7 adds the e row).
- **Alignment list:** this part's findings are filed as items 13–18 of Part 1's ONE list (R8; "Chapter and lab
  alignment (Part 2's items)" below; Part 1's own items 11–12 came first). Item 1 (three North clinics) is RESOLVED by the coordinator's lab fix (commit 24f8549): CoreSW's
  10.61 network is headquarters; this part says "headquarters" for CoreSW, never "North", and never uses the three-clinic
  router name "HQ" (so the two can't be confused).
- **Pronunciation:** Part 1's chapter list covers 802.1D / 802.1w / 802.3ad / 802.1AX, BldgSW / BldgSW2, CoreSW, the PC
  names, LACP and BPDUs; this part's additions are in its own watch-list (R9 asks Part 1 to add the acronyms both parts
  share: STP, RSTP, PVST+, PAgP, MTU).

## Story
- **Cold open (problem): "Two cables, one idle."** Last class's new building gets a second switch for the imaging room,
  BldgSW2, with two cables to BldgSW, "so one bad cable can't take imaging down" (Lab 30's briefing). A week later one of
  the four ports on those cables is blocking (plugged in, light on, carrying nothing) and on busy mornings imaging uploads
  crawl along the other cable. The wrong instinct (a bad cable, a dead port) is named and set aside: "the switches blocked
  that port on purpose". The blocked port is drawn at the LINK, not at an end (which end blocks depends on which switch
  is root, and that isn't settled until imaging b4). Then Dana's whiteboard holds four jobs: **1 Imaging room** ("2
  cables, 1 blocking" / "1 cable congested"; new building, Lab 30), **2 Desk ports** ("30 s before it works" / "a visitor's
  switch?"), **3 Slow exam-room PC** ("pings: fine" / "copies: crawl"), **4 Imaging archive** ("jumbo frames?" / "what
  changes?") (jobs 2–4 at headquarters, CoreSW, Lab 31; two file tags, as 2.1 Part 2's open).
- **Thread:** card 1's WHY is answered in imaging b4 (the alternate port, "That's the idle cable from the start of
  class") and its FIX in lacp b7 ("Job one, done", chime); card 2 in edge b5 ("Job two, done"); card 3 in mismatch b7
  ("Job three, done"); card 4 in jumbo b7 ("Job four, done"). Each job's dock chip owns the top lane in its scenes (np-1-5
  DockChip); no dock chip while the StepsRail owns the top lane (bridge-id → imaging b3) or in symptoms / final.
- **Payoff:** lacp b7: `show spanning-tree` lists Po1 forwarding with nothing blocked; both cables carry traffic (chime).
  Then the board closes with all four answers and the five look-alikes (final).
- **Second-angle examples** (each tagged so it never mixes with the story): the chapter's triangle (election,
  slow-link: "the chapter's example"); the wall-ports patch cable (loop b6, edge b6: "on the exam"); the 2 × 1 Gbps
  bundle (hashing b4); the pre-renovation forced port (mismatch); the generic storage path is NOT used (jumbo uses the
  archive for both the mechanism and the plan, Lab 31's own checkpoint).

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | Two cables, one idle | 236 | — | `ll-open` (new; SwitchPair [P2] `links: 2`, Board21B with WB_DECK_22B) | — |
| 2 | title | Links and Loops | 8 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 59 | — | `part-map` (reused, two parts, current 1) | — |
| 4 | plan | Class plan | 127 | — | `class-plan` intro (reused, Part 1's 8 rows) | Labs 30–31 |
| 5 | loop | Why loops are deadly | 271 | spanning-tree | `stp-loop` (new; SwitchPair `links: 2`, MacCard, TtlCards, WallLoop) | exam pin |
| 6 | stp | Spanning tree's answer | 213 | spanning-tree | `stp-answer` (new; SwitchPair, CityTree) | — |
| 7 | bridge-id | The bridge ID | 252 | stp-election | `bridge-id` (new; StepsRail, BridgeIdBar, PriorityLadder) | — |
| 8 | election | Four steps on a triangle | 375 | stp-election | `stp-election-tri` (new; StepsRail, ElectionTri, np-1-5 RowTable) | exam pin |
| 9 | slow-link | A slower link | 201 | stp-election | `stp-slow` (new; StepsRail, ElectionTri) | page pin (the page-10 tool) |
| 10 | imaging | Back to the imaging room | 269 | stp-election | `stp-imaging` (new; StepsRail, SwitchPair, CmdCard) | Lab 30 |
| 11 | rstp | Thirty seconds, or one | 248 | stp-election | `stp-clock` (new; StpClock, SwitchPair mini, CmdCard) | Lab 30 |
| 12 | edge | PortFast and BPDU guard | 275 | stp-election | `stp-edge` (new; CoreMap `core` [P2], CmdCard, LogLine, WallLoop) | Lab 31 |
| 13 | lacp | Two cables, one link | 262 | link-aggregation | `lag-bundle` (new; SwitchPair `bundle`, RowTable, ModeGrid, CmdCard) | Lab 30 |
| 14 | hashing | One conversation, one cable | 314 | link-aggregation | `lag-hash` (new; SwitchPair `bundle`, HashBox, SpeedMeters, RuleList) | — |
| 15 | duplex | Speed, duplex, and autonegotiation | 202 | speed-duplex | `duplex-basics` (new; DuplexLink, CoreMap `core` inset, CmdCard) | Lab 31 |
| 16 | mismatch | Reading the evidence | 296 | speed-duplex | `duplex-mismatch` (new; DuplexLink, CounterCards) | exam pin |
| 17 | mtu | MTU and frame sizes | 181 | mtu | `mtu-sizes` (new; FrameBar [P2] `mtuBracket` + `jumboRow`, UseChips) | — |
| 18 | jumbo | Every hop must agree | 339 | mtu | `mtu-hops` (new; HopPath, PacketSum, CmdCard, np-1-7 StepList) | Lab 31 |
| 19 | symptoms | Symptom to setting | 116 | compare | `ll-symptoms` (new; np-1-5 RowTable) | — |
| 20 | final | Dana's whiteboard, done | 137 | compare | `ll-final` (new; Board21B WB_DECK_22B, np-1-7 LookAlikes) | — |
| 21 | next | The map, complete | 39 | — | `part-map` closing (reused) | — |
| 22 | homework | Homework | 219 | — | `class-plan` homework (reused) | Labs 30–31 |
| | | **total** | **4,639** | ≈ 30.5 min at 152 wpm · ≈ 28.6 at 162 | | |

Scene files (Part 1's "Scenes → files" leaves Part 2's to this file; R7): **np-2-2c.js** = open, loop, stp, bridge-id,
election, slow-link (owns MacCard, TtlCards, WallLoop (exported to d), CityTree, StepsRail (exported to d), BridgeIdBar,
PriorityLadder, ElectionTri, WB_DECK_22B (exported to e)); **np-2-2d.js** = imaging, rstp, edge, lacp, hashing (owns
StpClock, LogLine, ModeGrid, HashBox, SpeedMeters, RuleList); **np-2-2e.js** = duplex, mismatch, mtu, jumbo, symptoms, final
(owns DuplexLink, CounterCards, UseChips, HopPath, PacketSum). title, map, plan, next and homework use teach.js.
SwitchPair, CoreMap and FrameBar are Part 1's np-2-2.js components with this part's [P2] extensions.

## Conventions (Part 1's list, adopted; Part 2 additions)
Part 1's "Conventions used in every scene (both parts)" apply unchanged: «word» cues on the FIRST occurrence in the beat's
SAY, «word#n» the n-th, keys = the normalised word + the beat number unless «word→key»; each beat's table is its said →
shown table (cue · what is said · what appears on desktop · what differs on the phone, "=" = the same in the scene's phone
geometry); numbers on screen are digits, in SAY words; the colour rule; never scale text; a new full-frame drawing only
after the old one has gone to 0; glows are ≥ 0.4 s soft fills + a 2–4% halo pop, never a colour change alone; lower bands
hold at most two things; the phone top lane (y 30–62) one chip at a time, the desktop top lane start-anchored at (40, 46);
every scene says what leaves; no teacher marks planned; text typed on a cue needs ≥ 0.6 s of narration left in its beat
(else it appears whole); CLI lines ≤ 40 characters on phones; exam pins are static narrated cards; sounds on cue keys.

**Part 2 additions:**
- **A1 · Port roles on screen.** Teaching pills use words, ≤ 10 characters: "root port", "designated", "blocking" (with a
  neutral ✕ and the link dashed: blocked BY DESIGN, never red), "forwarding". The IOS abbreviations "Root FWD", "Desg FWD",
  "Altn BLK" appear only inside CLI cards, from imaging b5 on, after the narration says Packet Tracer shortens them.
  "Alternate" is spoken where the chapter uses it and shown as a small sub-tag "alternate" under a "blocking" pill.
- **A2 · Path sums.** A path is an amber dashed trace drawn along its links (0.8 s) with its sum tag in the scene's sum
  lane; a sum types term by term on the spoken numbers ("4", "+ 4", "= 8"). The winning path's trace turns solid
  (`--success` ✓ at its end), the losing one fades to 0 (never left half-dimmed).
- **A3 · Interfaces in SAY.** The first time a port is named in a scene it's spoken in full ("Fast Ethernet zero slash
  twenty-three"); later beats say "port twenty-three" (label and number together); the screen always shows "Fa0/23".
  Port channel 1 is spoken "port channel one" and shown "Po1" (lacp b1 says the screen name once: "shown as P O one").
- **A4 · Colour, this part's list.** Red ONLY for: the broadcast storm and the frozen floor (loop b4–b6), the lost pings
  during recovery (rstp b2–b3; a real outage, as 2.1's failover pings), the err-disabled port's light (edge b4, Lab 31's
  own "link light goes red"), the duplex mismatch counters and the cut-off frames (mismatch b3–b6), the jumbo frame
  dropped at CoreSW (jumbo b2). **Amber:** the "spanning tree off" what-if (loop), a deliberate cut in a lab test (rstp
  b0: Lab 30 step 4 shuts the port on purpose), MAC flapping (the table changing), priorities and costs that change
  (4126, 19), the hand-set "100 / full" and the PC's guessed "half", the CoreSW "1500" hop in the jumbo what-if, every
  path trace (A2), every "trap" tag. **Neutral ✕:** a blocked port, a frame dropped AT a blocked port, the rejected
  instinct (open b3), "passive + passive" (lacp b4), a struck-out wrong option.
- **A5 · Device names on phones.** Every device carries its name on phones (SwitchPair, CoreMap, ElectionTri, HopPath,
  DuplexLink); two-word names wrap to two lines rather than shrink ("imaging" / "server").

## Shared drawings: Part 2's extensions (np-2-2.js; all default-off, so Part 1's frames don't change)
Part 1's file holds the one props spec of each drawing; these [P2] extensions go into it in v1.1 (R4–R6).

**SwitchPair [P2] (R4):** `links: 2` draws the second trunk t24 under t23. Part 2 passes its own positions (Part 1:
"coordinates are defaults; a scene passes its own"): **desktop** BldgSW (220, 210), BldgSW2 (740, 210) (the icons 108 × 40
at s 1, so links can leave the icon faces at y 196 / 224), links t23 y 196 and t24 y 224, x 274–686 (412 long); **label
lanes** (no text on a link): upper lane port names y 150 ("Fa0/23", start-anchored x 280 at BldgSW's end, end-anchored x
680 at BldgSW2's end) and roles y 174 (same anchors); lower lane roles y 254 and port names y 278. Switch names beside
the icons: "BldgSW" end-anchored (160, 217), "BldgSW2" start-anchored (800, 217), one sub line each at y 241 (e.g.
"32798", "4126 · root"; ≤ 12 characters so BldgSW's stays inside x ≥ 40). An unlabelled **router stub** (`stub { o,
text, textO }`) rises from BldgSW's top (220, 190) to (220, 132) and ends in a chip at (220, 112) ("to NewBldg + BldgR2"
on its word; ≈ 200 units wide, x 120–320). LabPC (220, 380) under BldgSW, ImagingPC (740, 380) under BldgSW2 (vertical
access links), names y 422, addresses mono 19 y 446 ("172.16.40.194" / "172.16.40.195"). Free lanes: the **centre lane**
x 300–660, y 300–440 (cards, counters, HashBox), the **band** x 40–920, y 460–516 (one card), the **top lane**.
**phone** BldgSW (130, 200), BldgSW2 (410, 200) (s 0.8: icons 86 × 32), links y 190 / 210, x 174–366 (192 long); upper lane
y 168: "Fa0/23" start-anchored x 178 and BldgSW2's role end-anchored x 362 (BldgSW's end roles are NOT drawn per port on
phones: BldgSW's sub line says them, e.g. "root · both designated"); lower lane y 240: "Fa0/24" and BldgSW2's role;
switch names under the icons at y 266 (130 / 410), sub lines y 290 (≤ 19 characters); router stub from (130, 184) up to a
chip at (130, 112) ("to routers"); LabPC (80, 360), ImagingPC (410, 360), names y 400, addresses y 424 in the short forms
"…40.194" / "…40.195". Free: centre x 190–350, y 300–420 (≤ 2 short tags), the lower band y 440–640, the top lane.
New props: `t24` (same shape as t23) with `blocked` (0..1: dashes + a neutral ✕ at the link's middle; desktop (480,
224), phone (270, 210)), `roles { 'BldgSW.t23' | 'BldgSW.t24' | 'BldgSW2.t23' | 'BldgSW2.t24': { text, o, p, tone, sub } }`
(the A1 pills, in the label lanes), `ports { …same keys: { text, o, hi } }`, `cost { t23 | t24: { text, o, warn } }` (a
small cost circle at the link's far right end on desktop, (700, 186) / (700, 238), in the label lanes' free middle on
phones (270, 168) / (270, 240) — not with roles on the same phone row: costs and roles take turns), `bundle { o, p, glow,
label, labelO }` (a dashed rounded hull around both links, desktop x 268–692, y 184–236, the label "Po1 · port channel 1"
in the centre lane at (480, 320); phone x 168–372, y 180–220, label "Po1" at (270, 320)), `flows [{ link, dir, o, text,
fat }]` (chips riding a link: KIT Chip 19, `fat` = a 3-chip train), `stub`, `copies [{ link, dir, o, text }]` (the storm's
circling copies), `whatIf` (Part 1's amber dashed frame), `mini` (s 0.45 icon-only form for StpClock's corner: no lanes, no
PCs, no names).

**CoreMap [P2] (R5):** layout `core` with `svis` off (Part 2 never shows the SVI row). New props: `jack4 { o, name }` (a
wall-jack glyph where RogueSW will plug in: desktop (800, 360), phone (480, 330), name "spare jack"), `fa4` (link CoreSW →
jack4 / RogueSW; `cross` 0..1 draws it as the lab's crossover with a small "crossover" tag), `rogue { o, name }` (RogueSW
in jack4's place), `errdisabled { fa4: 0..1 }` (the link dashes, a red dot at CoreSW's end, the port tag retypes
"err-disabled"; A4), `timers { fa1..fa4: { text, o, p } }` (a small clock chip beside a port tag; desktop 26 units right of
the tag, phone above it), `portTags` (Part 1's, used for "Fa0/1" … "Fa0/4" and their states). Geometry is Part 1's `core`
(desktop CoreSW (480, 150), StaffPC2 (200, 360), ExamPC2 (400, 360), Phone (600, 360), LobbyPC (600, 470), RogueSW / jack
(800, 360), names y 402, addresses y 426; phone CoreSW (270, 170), StaffPC2 (80, 330), ExamPC2 (220, 330), Phone (360,
330), LobbyPC (360, 430), RogueSW / jack (480, 330), names y 368, addresses y 390). LobbyPC is drawn only while a beat needs
it (edge b2), so the desktop band y 452–516 stays free for the CmdCard / LogLine.

**FrameBar [P2] (R6):** `mtuBracket { o, p, text }` (a bracket OVER the data cell with its label above it: desktop bracket
y 316, label y 304; phone bracket y 392, label y 380), `totalBracket { o, p, text }` (the whole bar, under the byte counts:
desktop y 426, label y 448; phone y 486, label y 506; never with Part 1's `sizes` line on), `jumboRow { o, p, six, sixO,
tag, tagO }` (TO SCALE: a 9,000 bar and six 1,500 bars under it; desktop the 9,000 bar x 60–900, y 120–152, the six bars
each 136 wide with 4.8 gaps, y 176–204, the tag "= 6 standard frames" end-anchored at (900, 236); phone the 9,000 bar x
24–516, y 130–162, six bars 78 wide, y 178–202, the tag (516, 232) end-anchored; a small "to scale" tag at the row's
left, desktop (60, 108), phone (24, 118)), and Part 1's own `dataText` (retype the data cell, "≤ 9,000").

## Part-2-only drawings (np-2-2c/d/e.js)
Each is linted ALONE (desktop + phone, every state, the longest text this plan gives it) before any scene is built.

- **StepsRail** (c, exported to d) — the four election steps in the top lane, built on np-2-1c `RulesRail`'s chip code
  (copied: RulesRail draws three). Desktop four chips 210 × 36 at x 40 / 262 / 484 / 706, y 28 (ends x 916); texts "1 Root
  bridge", "2 Root ports", "3 Designated", "4 Block the rest" (20 / 800; the longest ≈ 175 units). Phone a 2 × 2 grid,
  chips 238 × 32 at x 24 / 278, y 24 and 62 (ends y 94), the same texts at 19 / 800. Each chip `{ o, lit, done, glow }`:
  dashed with its number only → lit (text, solid) → done (a ✓ after the text). Owns the top lane from bridge-id b0 to
  imaging b3 (no dock chip there).
- **BridgeIdBar** + **PriorityLadder** (c) — the bridge ID TO SCALE (16 bits : 48 bits = 1 : 3). Desktop: labels y 108
  ("priority · 16 bits" start (60, 108); "MAC address · 48 bits" start (280, 108)); the bar y 120–176, priority block x
  60–270, MAC block x 270–900; values inside (mono 22, y 156): "32768" centred (165, 156), "e.g. 0000.0c11.1111" centred
  (585, 156). The zoom: two dashed guides from the priority block's bottom corners (60 / 270, 176) to the bit row's ends
  (60 / 896, 250); the bit row y 250–300: four cells 74 wide (x 60–356, 2 gaps) with place values above (mono 19, y 240:
  "32768", "16384", "8192", "4096"), then twelve cells 43 wide (x 380–896); bits typed in the cells (mono 20 / 800);
  brackets under the row (y 312) with labels y 336: "you set" (centre 208), "VLAN number · extended system ID" (centre 638,
  ≈ 340 units). PriorityLadder: an axis x 80–880 at y 410 (16 steps of 4096, 53.3 units each, a tick per step), labels
  mono 19 at y 440 under 0 (80), 4096 (133), 32768 (507) and the axis end 61440 (880, end-anchored); markers `[{ at, text,
  o }]` above the axis (y 392). The sum line (mono 22) at (480, 476), centred; the device chips "BldgSW 32798" / "BldgSW2
  32798" (19 / 800 in KIT Chips) at (330, 506) and (630, 506). Phone: "priority · 16 bits" (24, 112), block x 24–516, y
  120–166 ("32768"); "MAC address · 48 bits" (24, 192), block y 200–246 ("e.g. 0000.0c11.1111", mono 20 ≈ 230 units); the
  zoom guides from y 166 to y 296 (drawn left of the MAC block, x 30); four cells 112 wide x 46–494 (gaps 0), y 296–336,
  place values y 286; label "you set" (270, 360); twelve cells 38 wide x 42–498, y 376–416; label "VLAN number · extended
  system ID" (270, 440); the ladder x 40–500 at y 500 (labels y 528: "0" start-anchored at 40, "4096" (71), "32768" (270),
  "61440" end-anchored at 500); the sum (270, 576) mono 20; chips (140, 616) / (400, 616). Props `{ o, barO, priO, macO,
  values { pri: { text, p, o, warn }, mac }, zoom (0..1), cells { top: [bit…], vlan: [bit…], typeP }, places { o, p }, brackets
  { you, vlan } }` and PriorityLadder `{ o, p, markers, ticksO }`. Reuse note: the cells are np-1-7 BitCells' look (its
  geometry is octet-based, so the 4 + 12 split is drawn here).
- **ElectionTri** (c, exported to d) — the chapter's triangle. Desktop SW1 (480, 150), SW2 (290, 390), SW3 (670, 390), Dev
  `switch` s 0.9 (98 × 36); names + bridge IDs: SW1 start-anchored (546, 144) / (546, 168) "32769 · …11.1111" (mono 19 ≈
  182 units, x 546–728); SW2 (290, 432) / (290, 456); SW3 (670, 432) / (670, 456), centred. Cost circles (np-2-1
  `CostCircle`, r 16) at each link's midpoint pushed 26 units outward: SW1–SW2 (362, 258), SW1–SW3 (598, 258), SW2–SW3 (480,
  428). Role pills (A1, ≤ 120 units, opaque, ON the link): SW1's ends 38% along from SW1, (408, 241) and (552, 241); SW2's
  and SW3's ends 30% along: SW1–SW2 at SW2 (347, 318), SW1–SW3 at SW3 (613, 318), SW2–SW3 at SW2 (404, 390) and at SW3
  (556, 390). Sum lanes: SW2's at x 40–250, y 280–350 (start-anchored x 40, two lines 30 apart); SW3's at x 720–920, y
  280–350 (start x 720). The cost table (np-1-5 RowTable) top-left x 40–300, y 84–232: title "path cost (exam)" y 100, rows
  y 132 / 162 / 192 / 222 ("10 Mbps · 100", "100 Mbps · 19", "1 Gbps · 4", "10 Gbps · 2", 20 / 700). "ROOT" (np-2-1
  `BadgePill`) end-anchored at (420, 132), left of SW1. Claim tags ("I'm root", 19 / 700, in opaque bubbles): SW1 (546,
  196), SW2 (290, 484), SW3 (670, 484). BPDU chips (KIT Chip, two parts "root SW1" + "cost 4", 19) ride the links' middles.
  Phone: SW1 (270, 180), SW2 (100, 420), SW3 (440, 420), s 0.75; SW1's name / ID start-anchored (318, 176) / (318, 200);
  SW2 and SW3 names y 452, IDs on two lines y 476 "32769" / y 500 "…22.2222" (centred on the switch); cost circles (166,
  290), (374, 290), (270, 446); role pills (≤ 112 units): SW1's ends (202, 276) / (338, 276), SW2 and SW3 ends of the
  diagonals (151, 348) / (389, 348), the SW2–SW3 link's ends (202, 420) / (338, 420); "ROOT" at (270, 140); claim tags
  replace the IDs' second line for the length of the claim beats (y 500). The lower band y 530–648 holds ONE of: the cost
  table as a 2 × 2 grid (cells x 24–266 / 274–516, y 530–586 / 592–648), or the sum tags (two lines y 560 / 596, start x
  24), or a hairpin / result tag (y 600). Props `{ o, sw: { SW1 | SW2 | SW3: { o, hi, nameO, idO, idP, idHi: 'pri' | 'mac',
  claim: { text, o } } }, links: { s12 | s13 | s23: { o, hi, dash, cost: { text, o, warn }, speed: { text, o } } }, roles: {
  'SW1.s12' …: { text, o, p, sub, tone } }, traces [{ path: ['SW2', 'SW3', 'SW1'], o, p, solid, sum, sumO }], bpdus [{ link,
  from, p, text }], root (0..1), costTable { o, rows: [o…] } }`. The link speed labels ("1 Gbps" / "100 Mbps", 19 / 700)
  sit next to each cost circle (desktop 30 units further out; phone inside the circle's tag, one word "1G" is NOT used:
  the phone shows the cost only and says the speed in the slow-link title tag).
- **CityTree** (c) — the city analogy, drawn: a central square (480, 270), 70 × 70, labelled "centre"; four neighbourhood
  blocks (110 × 64) at (230, 140), (730, 140), (230, 400), (730, 400), labelled "neighbourhood" in 19 / 700 inside; four
  radial roads (block → centre) and four ring streets (block ↔ block); a barricade glyph (a short striped bar) per ring
  street. Desktop x 160–800, y 96–440; the mapping tags ("= root bridge", "= root port", "= blocked port", "= unblocked
  after a failure", 19 / 800 on opaque cards) **sit next to their element** in the picture's free spaces (the right column
  is too narrow for them): under the centre (480, 334), on the top-left radial road's outside (300, 210), on the
  top ring street (480, 112), on the bottom ring street (480, 470); "where it breaks" (amber) at (480, 500). Phone: the
  city x 40–500, y 96–440 (centre (270, 268) 60 × 60, blocks 96 × 56 at (110, 150), (430, 150), (110, 390), (430, 390));
  the mapping tags as a list in the lower band (x 24, y 476 / 512 / 548 / 584, one per spoken mapping), "where it breaks"
  y 624.
- **WallLoop** (c, exported to d) — a switch (480, 170) with two desk cables down to two wall jacks (380, 330) and (580,
  330), names "wall port" under each (y 372), a single patch cable arc between the jacks (lowest point y 420) with its name
  "one patch cable" (480, 456); a BPDU chip can ride switch → jack 1 → arc → jack 2 → switch. Phone: switch (270, 170),
  jacks (170, 330) / (370, 330), names y 368, the arc to y 420, its name (270, 456). Props `{ o, cableO, cableP, stp: {
  text, o, warn }, ports { a | b: { text, o, tone } }, bpdu { p, o }, storm (0..1: copies racing the loop), frozen (0..1: a
  red "floor frozen" pill at (480, 500) / (270, 500)) }`.
- **MacCard** (c) — "BldgSW · MAC table" + one row "ImagingPC → Fa0/23" whose port retypes (amber, A4): desktop the band
  x 40–420, y 460–516 (lines y 482 / 506); phone the lower band x 24–516, y 440–500.
- **TtlCards** (c) — two opaque cards in the centre lane, stacked: "IP packet · TTL 64 → 63 → … → 0: dropped" and "Ethernet
  frame · no TTL field" (the second with a ghost dashed "TTL" cell and a neutral ✕): desktop x 300–660, y 300–360 and
  370–430 (19 / 700, the first ≈ 350 units); phone the lower band y 440–500 and 510–570 (two lines each where needed: "IP
  packet: TTL" / "64 → 63 → … → 0").
- **StpClock** (d) — the 802.1D vs RSTP timeline. Desktop: state chips y 90–126 (four, 190 wide at x 120 / 322 / 524 /
  726: "blocking", "listening · 15 s", "learning · 15 s", "forwarding"); row label "classic: 802.1D · PVST+" start (120,
  188); classic band x 120–860, y 196–232 over 0–50 s (14.8 units a second; listening x 120–342, learning 342–564,
  forwarding from 564, a dashed ghost "+ up to 20 s" x 564–860 when asked); classic ping row y 266 (a dot per 2 s: ✓ or a
  red ✕); the axis y 312, ticks every 10 s, labels mono 19 y 336 ("0 s" … "50 s"); row label "rapid: 802.1w · Rapid PVST+"
  start (120, 374); rapid band y 382–418 (discarding 0–1 s, forwarding from 1 s); rapid ping row y 452; the CmdCard band y
  476–516 (one line). A **mini pair** (SwitchPair `mini`) in the top lane's right end, x 660–920, y 28–74 with the tag "Lab
  30 pair" end-anchored at (650, 52); its upper link takes the amber cut (A4). Phone: chips 2 × 2 (238 × 32 at x 24 / 278,
  y 80 / 118); classic label (24, 196), band x 40–500, y 204–234 (9.2 units a second); ping row y 262; axis y 300, labels
  y 324 ("0", "10" … "50 s"); rapid label (24, 366), band y 374–404, ping row y 432; the mini pair y 470–520 with "Lab 30
  pair" (270, 544); CmdCard y 566–604; the comparison tag y 636. The naming beat (rstp b5) replaces the bands with three
  tags (desktop start x 120, y 200 / 250 / 300; phone y 180 / 216 / 252) and three mini trees (desktop x 560–900, y
  180–330, each a 3-switch tree with its root ringed and a "VLAN 10 / 20 / 30" label; phone y 300–440).
- **LogLine** (d) — one opaque mono card: desktop the band x 40–920, y 460–516, "%SPANTREE-2-BLOCK_BPDUGUARD … Fa0/4 …
  Disabling port." (≈ 54 characters ≈ 615 units); phone two lines in the lower band y 560–630: "%SPANTREE-2-BLOCK_BPDUGUARD"
  (27) / "BPDU on Fa0/4: disabling port" (30). Typed (1.2 s).
- **ModeGrid** (d) — a 2 × 2 grid "this end × other end" with active / passive headers: desktop x 320–640, y 340–480 (cells
  130 × 56; headers 19 / 800 at y 330 and x 310 end-anchored); each cell ✓ or neutral ✕ on its word; phone x 150–390, y
  420–560, headers above / left, caption y 600 ("at least one active").
- **HashBox** (d) — desktop in the centre lane: a rounded box x 360–600, y 300–356 "hash: last bits → cable"; two input bit
  chips ("src …1", "dst …1", mono 19) at (330, 392) / (630, 392) with arrows into the box; the rule line "same → 0 · different
  → 1" (480, 412); an output arrow from the box up to the chosen link with "→ cable one" / "→ cable two" (480, 286); the
  "example bits" tag (480, 436). Phone: box x 150–390, y 300–346 in the centre (taller text: "hash → cable"), the bit chips
  and rule line in the lower band y 460 / 496, the "example bits" tag y 530.
- **SpeedMeters** (d) — two horizontal meters in the band: desktop "total" x 40–460 and "one transfer" x 500–920, y 470–506,
  each with its label typed in (19 / 800) and a fill; phone stacked in the lower band y 560 / 610 (x 24–516).
- **RuleList** (d) — "Every member must match" + four lines with ✓ boxes: desktop the centre lane x 300–660, y 300–440
  (pitch 32), phone the lower band y 440–600 (pitch 36). HashBox and RuleList never share the lane (HashBox fades first).
- **DuplexLink** (e) — one link, two ends. Desktop: the switch end (Dev `switch` s 0.9) at (200, 250), its name under it
  (200, 290); the PC (Dev `pc`) at (760, 250), name (760, 296); the link x 254–722 drawn as two lanes y 236 (→) and y 264
  (←) for full duplex, or one shared lane y 250 for half; per-end config tags above (two lines, start-anchored x 60 at y
  160 / 184 for the switch; end-anchored x 900 for the PC); negotiation chips ("I can: 100 · full / half", 19) ride the
  link; collision bursts (KIT Burst) at a point on the link; CounterCards under each end: switch x 60–380, y 320–420; PC x
  580–900, y 320–420; a 64-byte strip (a frame bar with its first 64 bytes marked) in the band x 120–840, y 450–510. Phone:
  the switch end (270, 150), the PC (270, 400) (vertical; names right of the icons, start-anchored x 330, y 156 / 406;
  config tags under the names, y 180 / 430); lanes x 256 (↓) / 284 (↑), y 172–374; the 64-byte strip y 450–490; the
  counters as two cards side by side y 510–640 (x 24–266 / 274–516, three lines each). Props `{ o, ends: { sw | pc: { name,
  nameO, cfg: [{ text, o, p, warn }], hi } }, mode: 'full' | 'half' | 'mismatch', laneO, chips [{ lane, p, text, o, cut }],
  bursts [{ at, o }], strip { o, mark, cut } }`.
- **CounterCards** (e) — `{ title, rows: [{ label, value, o, p, rising }] }`; a rising row shows "▲ rising" in red (A4) with
  a small ticking count animation (no number is read). Places in DuplexLink's geometry.
- **UseChips** (e) — three opaque chips with np-1-2 Glyphs: `disks` "storage · iSCSI, NFS → SAN / NAS", `vm` "VM
  migration", and an overlay chip "overlays · VXLAN" with a mini np-1-8 WrapBar (one outer block over one inner). Desktop
  x 60–320 / 350–610 / 640–900, y 140–250 (two text lines each); phone stacked y 120–196 / 206–282 / 292–368.
- **HopPath** + **PacketSum** (e) — the archive's path. Desktop "imaging server" (Dev `server`) (140, 220), CoreSW (Dev
  `switch`) (480, 220), "archive storage" (Glyph `disks` in a server outline) (820, 220); names y 270 (19 / 800); MTU tags y
  296 ("MTU 9000" / "MTU 1500" / "MTU 9000"; the middle one amber in the what-if); the plan tag "plan · Lab 31" start-anchored
  (40, 108); frame chips on the path y 220 (a small "ping" chip, a long "9,000-byte frame" chip); the test row y 340 ("ping
  ✓", "big copy ✕"). PacketSum: blocks desktop y 384–432, "IP header · 20" x 100–250, "ICMP · 8" x 250–360, "data ·
  8,972" x 360–860 ("not to scale" tag end-anchored (860, 376)); the total bracket y 448, label "= 9,000 = the jumbo MTU"
  (480, 472). Phone: server (90, 160), CoreSW (270, 160), storage (450, 160); names two lines y 198 / 220 ("imaging" /
  "server", "CoreSW", "archive" / "storage"); MTU tags y 246; the test row y 290; PacketSum blocks y 400–446 (labels on two
  lines inside: "IP" / "20", "ICMP" / "8", "data" / "8,972"; widths 100 / 80 / 312 from x 24), bracket y 466, label (270, 490).
  The CmdCard: desktop x 40–440, y 84–122 ("ping -f -l 8972 <archive>", 25 characters); phone y 330–366.
- **WB_DECK_22B** (c, exported to e) — np-2-1c `Board21B` with this part's deck (each card's number "1"–"4" top-left, 19 /
  800): 1 "Imaging room" / ["2 cables, 1 blocking", "1 cable congested"] (pSub ['2 cables,', '1 blocking'] on phones;
  Glyph `p2p`); 2 "Desk ports" / ["30 s before it works", "a visitor's switch?"] (pSub ['30 s before', 'it works'];
  Glyph `stop`); 3 "Slow exam-room PC" / ["pings: fine", "copies: crawl"] (`fault` on line 2: red text, a real fault;
  Glyph `twist`); 4 "Imaging archive" / ["jumbo frames?", "what changes?"] (Glyph `disks`). Answers (final b0, ≤ 19
  characters a phone line): 1 ["LACP: Po1,", "nothing blocked"]; 2 ["PortFast +", "BPDU guard"]; 3 ["duplex: auto", "on both ends"];
  4 ["9000 every hop,", "big ping test"]. The two file tags of the open (b4) sit in the free column right of the board
  (desktop start-anchored x 620, y 150 / 174 and 230 / 254; phone under the board, start-anchored x 24, y 430 / 456).

---

### 1 · open — Two cables, one idle (`ll-open`, new; SwitchPair `links: 2`, Board21B WB_DECK_22B)
Set from frame 1 (nothing labelled): SwitchPair with BldgSW, its router stub (no chip text), LabPC and t23 / t24 OFF;
BldgSW2 and ImagingPC are not drawn yet (they arrive on their words). The top lane is free.

b0 SAY: "Last class, you split the new building's switch into VLANs, carried them over trunks, and gave it a management address. Today that building gets a second switch, and a second cable."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Last» | last class = Part 1 | callback chip "Part 1: VLANs, trunks, SVIs" in the top lane, start (40, 46) | top lane, end-anchored (506, 46) |
| «switch» | the new building's switch | BldgSW's name "BldgSW" comes on (160, 217) | name (130, 266) |
| «VLANs» | VLANs | BldgSW's sub "VLANs 10 · 20 · 30" types (y 241, ≤ 18 characters) | sub (130, 290) |
| «trunks» | trunks | the router stub glows and its chip types "to NewBldg + BldgR2" | chip "to routers" |
| «management» | a management address | the sub retypes "mgmt VLAN 99" | = |
| «Today» | today | the callback chip fades (0.4 s) | = |
| «switch#2→sw0» | a second switch | a dashed ghost outline of a switch where BldgSW2 will stand (740, 210) | (410, 200) |
| «cable» | a second cable | a dashed ghost line between the two switches at y 210 | y 200 |

b1 SAY: "The imaging room gets that new switch, BldgSW2, the one you met last class. Dana wants two cables between the switches, so that one bad cable can't take imaging down."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «imaging» | the imaging room | ImagingPC draws under the ghost (740, 380), name "ImagingPC" + "172.16.40.195" | (410, 360), "…40.195" |
| «BldgSW2» | BldgSW2 | the ghost becomes BldgSW2 (solid), name "BldgSW2" (800, 217); the access link to ImagingPC draws | name (410, 266) |
| «met» | you met it last class | a callback tag "Part 1" under BldgSW2's name (800, 241) for 2 s (Part 1 introduces BldgSW2 and ImagingPC in its tag b9 and native b2) | (410, 290) |
| «two» | two cables | the ghost line clears; t23 draws left to right (0.6 s) | = |
| «cables» | (the second) | t24 draws (0.6 s) | = |
| «switches» | between the switches | the four port names type: "Fa0/23" ×2 (y 150), "Fa0/24" ×2 (y 278) | "Fa0/23" (178, 168), "Fa0/24" (178, 240) only |
| «down» | can't take imaging down | both links glow once | = |
Also on the words: «Dana» LabPC fades in under BldgSW (220, 380), "LabPC" + "172.16.40.194" (the other end of imaging's
traffic; phone (80, 360), "…40.194").

b2 SAY: "A week later, two things look wrong. One of the four ports on those cables is blocking: plugged in, light on, carrying nothing. And on busy mornings, imaging uploads crawl along the other cable."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «wrong» | two things look wrong | two small "?" pills over the links' middle (480, 120) and (480, 300) | (270, 140) / (270, 300) |
| «four» | four ports | a dot pulses at each of the four link ends (0.3 s apart) | = |
| «blocking» | one is blocking | t24 goes dashed with a neutral ✕ at its MIDDLE (480, 224) (never at an end: which end is decided later) and the lower "?" becomes "blocking" (A1) | ✕ (270, 210), pill "blocking" (270, 300) |
| «light» | plugged in, light on | both t24 port dots stay lit (no fade) | = |
| «nothing» | carrying nothing | a chip "upload" heads into t24 and stops at the ✕ (neutral) | = |
| «uploads» | imaging uploads | a train of three "upload" chips rides t23 from BldgSW2 to BldgSW | = |
| «crawl» | crawl along the other cable | the train slows; the upper "?" becomes an amber "busy" tag and a short amber load bar fills under it (480, 136) | tag (270, 140), no bar |

b3 SAY: "Most people's first guess is a bad cable, or a dead port. It's neither. The switches blocked that port on purpose, and by the end of today's class you'll know exactly why, and how to put both cables to work."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «guess» | first guess | a ghost tag "bad cable? dead port?" over t24 (480, 300) | (270, 320) |
| «neither» | it's neither | a neutral ✕ on the ghost tag; it fades (0.4 s) | = |
| «purpose» | on purpose | the "blocking" pill gets a sub-tag "on purpose" (480, 324) | (270, 324) |
| «why» | why | the "blocking" pill glows | = |
| «both» | both cables to work | t23 and t24 glow together (t24 stays dashed) | = |

b4 SAY: "That's the first job on Dana's whiteboard. Here are the other three, all at headquarters, on its new core switch, CoreSW."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «first» | the first job | (the 1.5–2.1 media-open) the pair fades to 0 over 0.4 s while Board21B draws (WB_DECK_22B), card 1 solid "Imaging room" with "2 cables, 1 blocking" / "1 cable congested" and the `p2p` glyph | card subs as pSub (two lines) |
| «three» | the other three | cards 2–4 draw as dashed outlines with their numbers only | = |
| «headquarters» | headquarters | file tag 1 types beside the board: "New building · Lab 30" (620, 150) start, under it "(card 1)" (620, 174) | under the board (24, 430): "New building · Lab 30 (card 1)" |
| «CoreSW» | CoreSW | file tag 2: "Headquarters · CoreSW · Lab 31" (620, 230), "(cards 2–4)" (620, 254) | (24, 456): "Headquarters · CoreSW · Lab 31 (2–4)" (35 characters) |

b5 SAY: "Two: desk ports. A PC plugged into a desk port waits about thirty seconds before it can send anything, and Dana wants any switch a visitor plugs in shut out."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Two» | job two | card 2 solid, title "Desk ports", `stop` glyph | = |
| «thirty» | about thirty seconds | sub 1 "30 s before it works" | pSub two lines |
| «visitor» | a visitor's switch | sub 2 "a visitor's switch?" | = |
| «out» | shut out | card 2 glows | = |
Also on the words: «anything» card 2's sub 1 pulses.

b6 SAY: "Three: an exam room PC that was slow before the renovation. Pings worked fine, but file copies crawled."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Three» | job three | card 3 solid, title "Slow exam-room PC", `twist` glyph | = |
| «Pings» | pings fine | sub 1 "pings: fine" with a small ✓ | = |
| «crawled» | copies crawled | sub 2 "copies: crawl" (the card's `fault`: red text, a real fault) (pops whole: last word) | = |

b7 SAY: "And four: the new imaging archive wants jumbo frames. What has to change, and how do you test it?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | job four | card 4 solid, title "Imaging archive", `disks` glyph | = |
| «jumbo» | jumbo frames | sub 1 "jumbo frames?" | = |
| «change» | what has to change | sub 2 "what changes?" | = |
| «test» | how do you test it | card 4 glows | = |

b8 SAY: "Spanning tree, bundled links, speed and duplex, and frame sizes. That's today's class."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Spanning» | spanning tree | cards 1 and 2 glow (both are spanning tree's) | = |
| «bundled» | bundled links | card 1 glows again | = |
| «duplex» | speed and duplex | card 3 glows | = |
| «sizes» | frame sizes | card 4 glows | = |
| «class» | today's class | the two file tags fade (0.4 s); the board stays | = |

Motion: one main mover per beat (BldgSW's labels → BldgSW2 and the two cables → the block and the busy train → the
rejected guess → the board → one card per beat). Longest run with nothing new: ≤ 12 words (Motion plan check).
Phone: SwitchPair phone geometry (R4: BldgSW (130, 200), BldgSW2 (410, 200), links y 190 / 210, port names only on the
left end, the BLOCKING pill and "busy" tag in the centre column at y 300 / 140); the board in its np-1-5 phone geometry (x
24–516, y 70–390) with the two file tags under it (y 430 / 456, ≤ 34 characters ≈ 360 units); card subs ≤ 19 characters a
line (pSub where longer).

### 2 · title — Links and Loops (`title-icons`)
visual: `{ kicker: 'Network+ · Chapter 2.2 · Part 2', title: 'Links and Loops', sub: 'Spanning tree, link aggregation,
speed and duplex, and jumbo frames.', icons: ['switch', 'switch', 'p2p', 'twist', 'disks'], pill: { text: 'Part 2 of 2',
cue: 'part0' } }`. Desktop one line at 72 ("Links and Loops", 15 characters ≤ 22); phone one line at 54 (15 ≤ 16). The
title names neither lab ("Two Switches, One Loop", "A Switch That Routes, and a Phone That Shares a Port"): "Loops"
echoes Lab 30's word but not its title (the 1.4 lesson is about reusing a lab's NAME).

b0 SAY: "This is chapter two point two, part two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| (set) | — | icons, kicker, title and the sub from frame 1 (a sub on the last word would show < 0.5 s) | sub on three lines (≤ 32 characters each) |
| «part» | part two | the "Part 2 of 2" pill | under the sub |

Motion: one mover. Longest run with nothing new: 6 words.

### 3 · map — The chapter map (`part-map`, two parts, current 1)
visual: Part 1's `CHAPTER_2_2_MAP` with R1's item order (Part 2: 'Why loops are deadly', 'How spanning tree chooses',
'Link aggregation', 'Speed and duplex', 'MTU and jumbo frames'), current: 1, previewCue 'mins', minutesCue 'mins',
doneParts: true, donePop: 'last', recap: { part: 0, chips: [['VLAN database', 'database0'], ['tags + native',
'tags0'], ['SVIs', 'svi0']] } (Part 1's suggestion, on their words), itemCues ['i1', 'i2', 'i3', 'i4', 'i5'] on «loop»,
«chooses», «aggregation», «duplex», «jumbo» (b1 speaks them in item order), brightenCues { today: 1, link1: 1 }.
Desktop: two cards (≈ 428 units each; "• How spanning tree chooses" = 27 characters ≈ 295 units at 20, one line); Part 1's
card with five items + three chips = 70 + 28 + 18 + 8 × 27 = 332 ≤ 372. Phone: Part 2's card open (five items at a 34 pitch,
the last at y 356), Part 1 compact under it with each chip replacing its line in turn.

b0 SAY: "Here's the map: class two of two. Last class, you built the VLAN database, tagged VLANs across trunks with a native VLAN for untagged frames, and gave switches their own addresses with SVIs."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Here's→here» | here's the map | "You are here" on Part 2 | = |
| «class→mins» | class two of two | "about N min" on both cards; Part 2's five items at 35% | = |
| «Last→last» | last class | Part 1's ✓ pops (donePop) | = |
| «database→database0» | the VLAN database | chip 1 "VLAN database" in Part 1's card | replaces Part 1's compact line |
| «native→tags0» | tags + the native VLAN | chip 2 "tags + native" | replaces chip 1 |
| «SVIs→svi0» | SVIs | chip 3 "SVIs" | replaces chip 2 |

b1 SAY: "Today: why a loop is deadly, how spanning tree chooses what to block and how fast it recovers, link aggregation, speed and duplex, and jumbo frames."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Today→today» | today | Part 2's card glows | = |
| «loop→i1» | why a loop is deadly | item 1 to full | = |
| «chooses→i2» | how spanning tree chooses | item 2 to full | = |
| «recovers» | how fast it recovers | item 2 glows (recovery sits under it) | = |
| «aggregation→i3» | link aggregation | item 3 | = |
| «duplex→i4» | speed and duplex | item 4 | = |
| «jumbo→i5» | jumbo frames | item 5 (the beat's second-last word: pops whole) | = |
Also on the words: «link→link1» Part 2's card glows once more.

Motion: one card or line per cue. Longest run with nothing new: 10 words.

### 4 · plan — Class plan (`class-plan` intro)
Rows from `classPlan()` with Part 1's PATHS block (copied in "Class plan rows"). Part 1's decision for both intros: all 8
rows, `previewRows: true`, labDesc `LAB_DESC_2_2`, no `doneSummary`; rows 1–3 tick on this part's own cues. rowCues
['prev1', 'prev2', 'prev3', 'today', 'p', 'l30', 'l31', 'quiz']; labSlots { cue: 'labs' }; lineCues { p: { desc:
'link0' }, l30: { desc: 'd30', opens: 'o30' }, l31: { desc: 'd31', opens: 'o31' } }; rowDesc { p: { d: 'aggregation ·
duplex · spanning tree · MTU · reference', p: 'p7 LAG · p8 duplex · p9–10 STP · p11–12' } } (phone: one line, 40
characters ≈ 410 units); subCues { quiz: 'eighty3' }; videoShort { 2: 'Links and loops' }; rowPulse { reference0: 'p',
jumbo0: 'p', twentynine1: 'l30', root1: 'l30', rapid1: 'l30', lacp1: 'l30', port2: 'l31', voice2: 'l31', mtu2: 'l31',
finishes3: 'quiz' }; chainCue none (Lab 30 opens Lab 29's
file: the plan says it in b1 and the row's "opens" line names it; Lab 31 is a new file). Heights per R2: { d: [38, 38, 38,
49.5, 66, 58, 58, 49.5], p: [54, 54, 76, 58, 62, 84, 84, 50] } (2.1 Part 2 as built).

b0 SAY: "You've done part one, pages one to six, and Lab twenty-nine. This video is today's class. Then your homework: pages seven to twelve, on link aggregation, speed and duplex, spanning tree, and jumbo frames, and the chapter's quick reference."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one→prev1» | part one done | row 1 "Class: video part 1" lights and ticks ✓ | = |
| «six→prev2» | pages one to six | row 2 "Read pages 1–6" ticks | = |
| «twenty-nine→prev3» | Lab twenty-nine | row 3 (Lab 29) ticks | = |
| «video→today» | today's class | row 4 "Class: video part 2" highlighted | sub "Links and loops" |
| «seven→p» | pages seven to twelve | row 5 "Read pages 7–12" | = |
| «link→link0» | the topics | its description types (desktop one line ≈ 55 characters, 1.6 s) | "p7 LAG · p8 duplex · p9–10 STP · p11–12" |
| «reference→reference0» | quick reference | the row glows (rowPulse) | = |
Also on the words: «jumbo→jumbo0» the pages row pulses (rowPulse).

b1 SAY: "Then two labs. Lab thirty, Two Switches, One Loop, opens the file you saved in Lab twenty-nine. You'll watch spanning tree block a cable, choose the root, time classic against rapid recovery, then bundle both cables with LACP."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «labs→labs» | two labs | two dashed lab-row outlines | = |
| «thirty→l30» | Lab thirty, Two Switches, One Loop | row "Lab 30: Two Switches, One Loop" | = |
| «opens→o30» | opens the file | "opens brightwater-2-2-vlans.pkt" types (1.0 s) | = (31 characters ≈ 330 units) |
| «twenty-nine→twentynine1» | from Lab twenty-nine | the row pulses (rowPulse) | = |
| «block→d30» | what you'll do | "~60 min · Spanning tree + LACP" types (LAB_DESC_2_2) | = |
| «LACP→lacp1» | LACP | the row glows (last word: pulse only) | = |
Also on the words: «root→root1» the Lab 30 row pulses; «rapid→rapid1» it pulses again (rowPulse).

b2 SAY: "Lab thirty-one, A Switch That Routes, and a Phone That Shares a Port, starts a new file for headquarters' new core. It uses last class's SVIs and voice VLAN, then today's PortFast, BPDU guard, speed and duplex, and MTU."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-one→l31» | Lab thirty-one | row "Lab 31: A Switch That Routes, and a Phone That Shares a Port" (the row label is teach.js's; desktop one line ≈ 640 units at 20 fits the 880-wide row; phone the row's label ellipsizes at the edge, so the phone row gets `rowDesc { l31: { p: ['Lab 31: A Switch That Routes', '~60 min · L3 switch + phone + PortFast'] } }`, see For the build 3) | two lines as given |
| «new→o31» | a new file | "new file" types | = |
| «SVIs→d31» | uses last class's ideas | "~60 min · L3 switch + phone + PortFast" types | (in the rowDesc above) |
| «voice→voice2» | last class's voice VLAN | the row pulses | = |
| «MTU→mtu2» | today's settings | the row glows (last word: pulse only) | = |
Also on the words: «Port→port2» the Lab 31 row's label finishes typing and the row pulses (rowPulse { port2: 'l31' }).

b3 SAY: "Then the chapter quiz. Eighty percent finishes chapter two point two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «quiz→quiz» | the chapter quiz | row 8 "Chapter quiz" | = |
| «Eighty→eighty3» | eighty percent | its sub "80% finishes the chapter" types (subCues) | = |
| «finishes→finishes3» | finishes the chapter | the row glows | = |

Motion: one row or line at a time. Longest run with nothing new: 12 words.
Phone: R2's heights (522); the lab rows two lines ("~60 min · Spanning tree + LACP" 30 characters / "opens
brightwater-2-2-vlans.pkt" 31); the Lab 31 row's two-line rowDesc; nothing within 24 units of an edge.

### 5 · loop — Why loops are deadly (`stp-loop`, new; SwitchPair `links: 2`, MacCard, TtlCards, WallLoop)
Set from frame 1: SwitchPair with both switches, both links SOLID (no block, no roles), LabPC and ImagingPC with names and
addresses, port names on; the centre lane and band empty. The board has gone (the open's last beat).

b0 SAY: "Let's start with why that port blocks. Redundancy is good: with two cables, one can fail and imaging stays up. But to a switch, two paths between the same two switches make a loop."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «blocks» | why that port blocks | a "why?" pill in the centre lane (480, 320) | centre (270, 320) |
| «Redundancy» | redundancy | both links glow | = |
| «fail» | one can fail | an amber dashed what-if cut on t23 (A4: a what-if, not a fault) for 1.2 s, then it heals | = |
| «up» | imaging stays up | a small ✓ by ImagingPC (790, 380) | (460, 360) |
| «paths» | two paths | the "why?" pill fades; an amber dashed loop trace runs out t23 and back along t24 (A2, 1.0 s) and stays | = |
| «loop» | a loop | the trace gets the tag "loop" (480, 320) (last word: pops whole) | (270, 320) |

b1 SAY: "Picture it with spanning tree switched off. ImagingPC sends one broadcast, an ARP request asking who has its gateway's address. BldgSW2 floods it out every other port, so a copy goes down each cable."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «off» | spanning tree off | SwitchPair `whatIf` frame + the tag "what if: spanning tree off" (amber) in the top lane, start (40, 46) | top lane (one chip) |
| «broadcast» | one broadcast | a chip "ARP broadcast" leaves ImagingPC up its access link (0.6 s) | = |
| «address» | who has its gateway's address | the chip's second line types "who has .193?" | the chip stays one line "ARP: who has .193?" |
| «floods» | floods it out every other port | the chip splits at BldgSW2 into two copies "copy" | = |
| «cable» | a copy down each cable | one copy rides t23, the other t24, toward BldgSW (0.8 s) | = |

b2 SAY: "BldgSW gets two copies. It floods each one out every other port, and that includes the other cable, straight back to BldgSW2."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | two copies | both copies arrive at BldgSW and pulse | = |
| «floods» | floods each one | each copy sends a copy down to LabPC and up the router stub (the routers drop broadcasts; the stub copies fade at the chip) | = |
| «other» | the other cable | the copy that came in on t23 turns onto t24, the t24 copy onto t23 (the crossing is the point) | = |
| «back» | straight back to BldgSW2 | both copies arrive back at BldgSW2 | = |

b3 SAY: "BldgSW2 does the same in return, and nothing ever stops them. An IP packet carries a time to live that counts down at every router. But an Ethernet frame has no TTL at all, so each copy goes round and round forever."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «same» | the same in return | the two copies cross back over (0.8 s) | = |
| «stops» | nothing stops them | they loop again (continuous orbit, 1.6 s a lap, from here to b5) | = |
| «IP» | an IP packet's TTL | TtlCards card 1 "IP packet · TTL 64 → 63 → … → 0: dropped" in the centre lane (x 300–660, y 300–360), its count typing | lower band card 1 (y 440–500, two lines) |
| «router» | counts down at every router | card 1's "→ 0: dropped" finishes | = |
| «Ethernet» | an Ethernet frame | card 2 "Ethernet frame · no TTL field" (y 370–430) | lower band card 2 (y 510–570) |
| «TTL» | no TTL at all | card 2's ghost dashed "TTL" cell gets a neutral ✕ | = |
| «forever» | forever | the orbiting copies glow; a "∞" tag beside the trace (480, 286) | (270, 290) |

b4 SAY: "And it gets worse. Every new broadcast, every ARP and every DHCP request, adds two more copies that never die. Where a switch has three or more paths in the loop, copies multiply at every pass. Within seconds the cables are full: a broadcast storm."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «worse» | it gets worse | TtlCards fade (0.4 s); a counter "copies circling: 2" types in the centre lane (480, 330) | (270, 330) |
| «ARP» | every ARP | a new ARP chip leaves ImagingPC and splits; counter "4" | = |
| «DHCP» | every DHCP request | a "DHCP" chip leaves LabPC and splits; counter "6" | = |
| «die» | copies that never die | six chips orbit (staggered) | = |
| «three» | three or more paths | an inset card in the band (x 560–920, y 452–516): a switch with three looped ports, one copy in → two copies out | lower band (y 450–550) |
| «multiply» | copies multiply | the inset's copies double twice (1 → 2 → 4) | = |
| «seconds» | within seconds | the counter runs up fast ("copies circling: …" ticking, no number read) and both links thicken with chips | = |
| «storm» | a broadcast storm | both links turn red and a red pill "broadcast storm" replaces the counter (A4: a fault the narration names) (last word: pops whole) | = |

b5 SAY: "Meanwhile the MAC address tables go wrong. BldgSW learns ImagingPC's MAC on port twenty-three, then on twenty-four, then twenty-three again. That's called MAC flapping, and every device on the switches gets duplicate frames."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «tables» | the MAC tables | the inset fades; MacCard in the band (x 40–420): "BldgSW · MAC table" | lower band (y 440–500) |
| «twenty-three» | port twenty-three | its row types "ImagingPC → Fa0/23" | = |
| «twenty-four» | then twenty-four | the port retypes "Fa0/24" (amber, A4) | = |
| «again» | twenty-three again | it retypes "Fa0/23" (amber) | = |
| «flapping» | MAC flapping | a tag "MAC flapping" beside the card (460, 494) start | (270, 520) |
| «duplicate» | duplicate frames | LabPC gets two arriving copies and a "×2" tag (290, 380) | (150, 360) |

b6 SAY: "The exam's favourite version: on a switch with spanning tree off, someone joins two wall ports with one patch cable, and the whole floor freezes. One cable, and a broadcast storm."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «favourite» | the exam's version | the pair, MacCard and the storm pill fade to 0 (0.4 s); WallLoop draws: the switch, two desk cables, two jacks "wall port" | = |
| «off» | spanning tree off | WallLoop's tag "spanning tree: off" (amber) at (480, 108) | (270, 108) |
| «patch» | one patch cable | the patch cable arc draws between the jacks (0.8 s), "one patch cable" | = |
| «freezes» | the floor freezes | a red pill "floor frozen" (480, 500) (A4) | (270, 500) |
| «storm» | a broadcast storm | WallLoop's `storm`: copies race the loop (last word: pops whole) | = |

b7 SAY: "On the exam: a layer two loop shows up as a broadcast storm, MAC addresses flapping between ports, and duplicate frames. A native VLAN mismatch message is a different problem."
- PIN (exam; a narrated static card, the player's `pinCard`): the card's text = the SAY minus "On the exam:". Phone: the
  card wraps to the player's pin width. (Quiz Q22's "NOT a loop symptom".)

Motion: one main mover per beat (the loop trace → the broadcast splitting → the crossing copies → the two TTL cards and
the orbit → the counter and the inset → the MAC row flipping → the wall loop). The orbit runs continuously b3–b5 (≈ 1.6 s a
lap). Longest run with nothing new: ≤ 12 words.
Phone: SwitchPair phone geometry; the centre column (x 190–350) holds the loop tag / counter / "∞" (one at a time); the
lower band holds TtlCards (two cards, b3), the 3-port inset (b4) or MacCard (b5), never two of them; the storm pill
replaces the counter at (270, 330); WallLoop's phone geometry in b6.

### 6 · stp — Spanning tree's answer (`stp-answer`, new; SwitchPair, CityTree)
Set from frame 1: SwitchPair (storm cleared: links normal, no chips), port names on, no roles, no what-if frame.

b0 SAY: "Spanning tree is the fix, and its standard is eight oh two dot one D. The switches find every redundant path and block just enough ports to leave exactly one active path between any two points: a tree, with branches and no loops."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fix» | spanning tree | a title tag "STP · spanning tree" in the top lane (40, 46) | top lane |
| «eight» | 802.1D | the tag appends " · 802.1D" | = |
| «redundant» | every redundant path | both links glow | = |
| «block» | block just enough ports | t24 dashes with the neutral ✕ at its MIDDLE (still no end named, A1) | = |
| «one#2→one0» | one active path ("dot one D" is the first "one") | t23 gets a solid ✓ path trace ImagingPC → BldgSW2 → t23 → BldgSW → LabPC (0.8 s) | = |
| «tree#2→tree0» | a tree ("Spanning tree" is the first "tree") | a tag "1 path · no loops" in the centre lane (480, 320) | (270, 320) |

b1 SAY: "The blocked port isn't shut down. It stays connected, it still hears the switches' messages, and it forwards no user frames. If the active cable fails, spanning tree unblocks the spare."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «shut» | isn't shut down | a ghost tag "shut down?" with a neutral ✕ (480, 300) | (270, 300) |
| «connected» | stays connected | t24's port dots stay lit; tag "up · listening" (480, 340) | (270, 340) |
| «user» | forwards no user frames | a chip "data" reaches t24's middle and stops at the ✕ | = |
| «fails» | the active cable fails | t23: an amber dashed what-if cut (A4) | = |
| «spare» | unblocks the spare | t24 goes solid, its ✕ fades, a tag "forwarding" (480, 340); after 1.2 s the what-if heals and t24 returns to dashed | = |

b2 SAY: "To do all this, the switches swap small messages called BPDUs, bridge protocol data units, every two seconds. Bridge is just the old word for a switch."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «BPDUs» | BPDUs | small "BPDU" chips start pulsing along BOTH links (also into the blocked one: it still hears them) every 2 s of animation, continuing to b2's end | = |
| «units» | bridge protocol data units | the top-lane tag retypes "BPDU = bridge protocol data unit" | = (≈ 34 characters ≈ 360 units) |
| «seconds» | every two seconds | a tag "every 2 s" (480, 320) | (270, 320) |
| «switch» | bridge = switch | tags under the two names: "bridge" (sub lines y 241) | sub (y 290) |

b3 SAY: "Here's a picture to hang it on. Think of a city that closes some streets, so every neighbourhood has one loop-free route to the centre. Nobody is cut off: you can still reach any neighbourhood through the centre."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «picture» | a picture | the pair fades to 0 (0.4 s); CityTree draws: the centre square, four neighbourhood blocks, eight streets | = |
| «closes» | closes some streets | the four ring streets get barricades, one by one (0.2 s apart) | = |
| «route» | one loop-free route | the four radial roads glow from the blocks inward | = |
| «centre» | to the centre | the centre square glows | = |
| «through» | reach any neighbourhood through the centre | a trace from the top-left block through the centre to the bottom-right block (0.8 s) | = |

b4 SAY: "Map it across. The centre is the root bridge. Each neighbourhood's best road to the centre is that switch's root port. The barricades are blocked ports, and reopening one after an accident is spanning tree unblocking a port."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «root» | the centre = root bridge | tag "= root bridge" under the centre (480, 334) | lower band list line 1 (24, 476) |
| «road» | best road = root port | tag "= root port" on the top-left radial road's outside (300, 210) | line 2 (24, 512) |
| «barricades» | barricades = blocked ports | tag "= blocked port" on the top ring street (480, 112) | line 3 (24, 548) |
| «accident» | reopening after an accident | a radial road gets a small ✕ (an accident, amber) and the bottom barricade lifts | = |
| «port#2→unblock4» | spanning tree unblocking a port | tag "= unblocked after a failure" on the bottom ring street (480, 470) (last word: pops whole; "root port" is the first "port", "ports" is another word) | line 4 (24, 584) |

b5 SAY: "And where the picture breaks: a city keeps its busy roads open. Classic spanning tree just leaves the blocked cable sitting idle. That's exactly why link aggregation exists, and you'll put it to work later today."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «breaks» | where it breaks | amber tag "where it breaks" (480, 500) | (24, 624) |
| «open» | a city keeps busy roads open | the four ring streets get faint car chips moving (barricades lifted in the what-if) | = |
| «idle» | the blocked cable sits idle | CityTree fades to 0; the SwitchPair returns with t24 dashed, tag "idle" at its middle (480, 300) | (270, 300) |
| «aggregation» | link aggregation | a ghost dashed `bundle` hull around both links (o 0.5) with the tag "later today" in the centre lane (480, 330) | (270, 330) |

Motion: one main mover per beat (the block + the path → the what-if failover → the BPDU pulses → the city building →
the mapping tags → back to the idle cable). Longest run with nothing new: ≤ 12 words.
Phone: SwitchPair phone geometry b0–b2 and b5; CityTree's phone layout b3–b4 (the city x 40–500, y 96–440, the mapping
list in the lower band y 476–584, "where it breaks" y 624).

### 7 · bridge-id — The bridge ID (`bridge-id`, new; StepsRail, BridgeIdBar, PriorityLadder)
Set from frame 1: an empty bar outline (BridgeIdBar `barO` 0.5, no labels); the top lane empty (the stp tag has gone);
the SwitchPair has faded with the previous scene.

b0 SAY: "Spanning tree builds its tree in four steps, and every step compares numbers. The first number is the bridge ID. Every switch has one, and lower is better, all the way through."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | four steps | StepsRail draws: four dashed chips with their numbers only | 2 × 2 grid |
| «numbers» | compares numbers | the four chips pulse left to right (0.15 s apart) | = |
| «bridge» | the bridge ID | the bar goes solid; a tag "bridge ID" above it (480, 84) | (270, 100) |
| «lower» | lower is better | a tag "lower wins" (end-anchored (900, 84)) | (516, 100) end |
| «through» | all the way through | the four rail chips glow together | = |

b1 SAY: "A bridge ID has two parts. First a priority, which defaults to thirty-two thousand, seven hundred sixty-eight. Then the switch's MAC address, forty-eight bits, burned into the switch."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | two parts | the bar splits into its two blocks (a gap opens at x 270 for 0.4 s, then closes) | blocks stack (y 120 / 200) |
| «priority» | a priority | the priority block lights, label "priority" types (60, 108) | (24, 112) |
| «thirty-two» | 32,768 | "32768" types in it (mono 22) | = |
| «MAC» | the MAC address | the MAC block lights, label "MAC address" (280, 108) and "e.g. 0000.0c11.1111" inside | (24, 192), value mono 20 |
| «forty-eight» | forty-eight bits | the MAC label appends " · 48 bits" | = |
| «burned» | burned into the switch | the MAC block glows (fixed: a tiny lock glyph at its right end (880, 148)) | (500, 222) |

b2 SAY: "Now the part people find strange. Cisco switches run a separate spanning tree for every VLAN, so each tree needs its own bridge ID. Here's the trick: the priority field is sixteen bits, and its low twelve bits hold the VLAN number."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «strange» | the strange part | the priority block glows | = |
| «separate» | a tree per VLAN | three small tree tags "VLAN 10", "VLAN 20", "VLAN 30" (19 / 700) under the bar's MAC block (x 400 / 560 / 720, y 214), each with a tiny tree glyph | (y 274, x 110 / 270 / 430) |
| «own» | its own bridge ID | each tree tag gets "· own ID" appended | = |
| «sixteen» | sixteen bits | the tree tags fade; the priority label appends " · 16 bits"; the zoom guides draw and the 16 empty cells appear (4 + 12) | phone: four cells y 296, twelve y 376 |
| «twelve» | the low twelve bits | the twelve right cells glow; bracket under them | label (270, 440) |
| «number» | hold the VLAN number | bracket label "VLAN number" (centre 638, y 336) | = |

b3 SAY: "That's called the extended system ID. It's twelve bits, the same size as the VLAN number in last class's eight oh two dot one Q tag."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «extended» | the extended system ID | the bracket label appends " · extended system ID" | = |
| «twelve» | twelve bits | the twelve cells pulse | = |
| «tag» | last class's 802.1Q tag | a callback chip "Part 1: 802.1Q VID · 12 bits" in the top lane's right end (end-anchored (920, 46): StepsRail is drawn at 30% under it for this beat only, then returns) | phone: the chip in the band y 600 (the top lane holds the rail grid) |
Also on the words: «VLAN» the bracket label "VLAN number" glows.

b4 SAY: "That leaves only the top four bits for you to set. Their values are thirty-two thousand, seven hundred sixty-eight, sixteen thousand, three hundred eighty-four, eight thousand, one hundred ninety-two, and four thousand ninety-six. So priority moves in steps of four thousand ninety-six."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «top» | the top four bits | the four left cells glow; bracket "you set" (centre 208, y 336) | (270, 360) |
| «thirty-two» | 32,768 | place value 1 "32768" types above cell 1 (mono 19, y 240) | y 286 |
| «sixteen» | 16,384 | place value 2 "16384" | = |
| «eight» | 8,192 | place value 3 "8192" | = |
| «ninety-six» | 4,096 | place value 4 "4096" | = |
| «steps» | steps of 4,096 | PriorityLadder draws (axis + 16 ticks, 0.8 s) with labels "0", "4096", "32768", "61440" | phone ladder y 500 |
| «ninety-six#2→step4» | (repeats 4,096) | the "4096" tick and its label glow; a bracket between ticks 0 and 4096 "+4096" (y 392) | = |

b5 SAY: "Put it together for VLAN thirty on a switch left at the default. Thirty-two thousand, seven hundred sixty-eight, plus thirty, gives thirty-two thousand, seven hundred ninety-eight. That's what BldgSW and BldgSW2 both show in Lab thirty."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty» | VLAN thirty | the twelve cells type 0000 0001 1110 (typed right to left, 0.8 s) and a tag "= 30" under the bracket (638, 360) | (270, 462) |
| «default» | left at the default | the four cells type 1 0 0 0 (the 32768 bit set) | = |
| «plus» | 32,768 + 30 | the sum line types "32768 + 30" (480, 476) | (270, 576) |
| «gives» | = 32,798 | the sum appends " = 32798" | = |
| «BldgSW» | BldgSW … | chip "BldgSW 32798" (330, 506) | (140, 616) |
| «BldgSW2» | … and BldgSW2 | chip "BldgSW2 32798" (630, 506) | (400, 616) |
| «Lab» | Lab thirty | a small tag "Lab 30 · step 2" between the chips (480, 506) | omitted (no room): the chips' own glow instead |

b6 SAY: "And when two priorities tie, the lower MAC address breaks the tie. Out of the box every switch has the same priority, so the root is often just the oldest switch in some closet. Hold that thought: you'll fix it for Brightwater in a few minutes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «tie» | priorities tie | an amber "=" between the two chips (480, 506 → replacing the lab tag) | = (270, 616) |
| «MAC» | the lower MAC wins | the bar's MAC block glows; a tag "tie → lower MAC wins" (end-anchored (900, 196)) | (270, 270) |
| «same» | the same priority out of the box | the ladder's "32768" tick gets a marker "default" (507, 392) | = |
| «oldest» | the oldest switch | a ghost tag "oldest switch in a closet?" over the chips (480, 470 → the sum line fades first) | (270, 576) |
| «thought» | hold that thought | the ghost tag pulses | = |
| «minutes» | a few minutes | StepsRail chip 1 glows (step one comes next) | = |
Also on the words: «box» the two device chips glow.

Motion: one main mover per beat (the rail → the two blocks → the zoom into 16 cells → the bracket → the four place values
and the ladder → the bits typing and the sum → the tie). Longest run with nothing new: ≤ 12 words (b4's number list has an
event on every value).
Phone: the BridgeIdBar phone geometry (blocks y 120–246, cells y 296–416, labels y 360 / 440, ladder y 500, sum y 576, chips
y 616); the StepsRail grid y 24–94 throughout; nothing else in the top lane.

### 8 · election — Four steps on a triangle (`stp-election-tri`, new; StepsRail, ElectionTri, np-1-5 RowTable)
Set from frame 1: StepsRail (all dashed); ElectionTri's three switches and three links drawn, no names, IDs, costs or roles;
the cost table's frame empty.

b0 SAY: "Let's walk the four steps on the chapter's own example: three switches in a triangle, SW1, SW2 and SW3, every link a gigabit. All three have priority thirty-two thousand, seven hundred sixty-nine: the default, plus VLAN one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «example» | the chapter's example | a tag "page 10's example" start-anchored (40, 100), in the cost table's still-empty spot (it fades at b4 «speed») | omitted (the rail grid owns the top); the triangle glows |
| «triangle» | a triangle | the three links glow in turn | = |
| «SW1» | SW1 | name "SW1" (546, 144) | (318, 176) |
| «SW2» | SW2 | name "SW2" (290, 432) | (100, 452) |
| «SW3» | SW3 | name "SW3" (670, 432) | (440, 452) |
| «gigabit» | every link a gigabit | speed labels "1 Gbps" by each link (next to where the cost circles will sit) | phone: one tag "all links 1 Gbps" (270, 300) |
| «thirty-two» | priority 32,769 | the three IDs' priority parts type "32769" | IDs line 1 "32769" |
| «one» | the default + VLAN one | each ID's priority glows; a small tag "32768 + 1" under SW1's ID (546, 192) | omitted |

b1 SAY: "First, how do the switches even agree? At the start, every switch claims to be the root, and says so in its BPDUs. Each BPDU carries the root it believes in, and the sender's cost to reach it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «agree» | how do they agree | the three switches pulse together | = |
| «claims» | each claims root | each switch gets a claim bubble "I'm root" | claim replaces ID line 2 |
| «BPDUs» | in its BPDUs | three BPDU chips leave the switches along the links (one per switch, 0.8 s) | = |
| «believes» | the root it believes in | each chip's first part types "root: me" | = |
| «cost» | the sender's cost | each chip's second part types "cost 0" | = |

b2 SAY: "When a switch hears a lower bridge ID than its own, it accepts that switch as the root, adds the cost of the link it heard it on, and passes the news along. Within seconds, everyone agrees."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «lower» | hears a lower bridge ID | SW1's chips reach SW2 and SW3; their IDs' MAC parts type ("…11.1111" on SW1, "…22.2222", "…33.3333") and SW1's is ringed "lowest" | MAC on ID line 2 |
| «accepts» | accepts it as root | SW2's and SW3's claims retype "root: SW1" | = |
| «adds» | adds the link's cost | a "+4" pops at SW2's and SW3's ends of their SW1 links | = |
| «passes» | passes the news along | SW2 and SW3 send BPDUs to each other: "root SW1" + "cost 4" | = |
| «agrees» | everyone agrees | all three claims read "root: SW1" and glow (last word: pops whole) | = |

b3 SAY: "Step one: elect the root bridge, the lowest bridge ID. The priorities tie, so the MAC addresses decide. SW1's MAC is the lowest, so SW1 is the root. And every port on the root is a designated port, forwarding."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one» | step one | StepsRail chip 1 lights "1 Root bridge"; the claims fade | = |
| «tie» | the priorities tie | the three "32769" parts glow with amber "=" between them (SW1–SW2 midway (420, 300), SW2–SW3 (480, 456)) | one "=" tag (270, 600) |
| «decide» | the MACs decide | the three MAC parts glow | = |
| «lowest#2→low3» | SW1's MAC is lowest | SW1's MAC ring turns solid ✓ | = |
| «root#3→root3» | SW1 is the root | "ROOT" badge by SW1 (420, 132) | (270, 140) |
| «designated» | every root port is designated | role pills "designated" at SW1's two ends (408, 241) / (552, 241) | (202, 276) / (338, 276) |
| «forwarding» | forwarding | both pills glow (last word) | = |

b4 SAY: "Step two: every other switch picks one root port, its cheapest path to the root. Cost depends on speed. Here's the exam's table: ten megabits costs one hundred, a hundred megabits costs nineteen, a gigabit costs four, and ten gigabits costs two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | step two | StepsRail chip 2 lights "2 Root ports"; chip 1 ✓ | = |
| «cheapest» | cheapest path | SW2 and SW3 pulse | = |
| «speed» | cost depends on speed | the cost table's frame + title "path cost (exam)" | lower band 2 × 2 frame |
| «hundred» | 10 Mbps = 100 | row 1 "10 Mbps · 100" types | cell 1 |
| «nineteen» | 100 Mbps = 19 | row 2 "100 Mbps · 19" | cell 2 |
| «four» | 1 Gbps = 4 | row 3 "1 Gbps · 4"; the three cost circles pop "4" | cell 3 |
| «two#2→ten4» | 10 Gbps = 2 | row 4 "10 Gbps · 2" (the beat's last word: pops whole) | cell 4 |
Also on the words: «gigabit» row 3 glows (our links).

b5 SAY: "For SW2, the direct link to SW1 costs four. Going round through SW3 costs four plus four, eight. Four is cheaper, so SW2's root port faces SW1, and SW3 works it out the same way. These are the exam's short costs: some switches show much bigger numbers for the same links."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «direct» | SW2's direct path | an amber trace SW2 → SW1 (A2); SW2's sum lane line 1 "direct: 4" (40, 290) | the cost table folds away; sum line 1 (24, 560) |
| «round» | round through SW3 | a second trace SW2 → SW3 → SW1 | = |
| «eight» | 4 + 4 = 8 | sum line 2 "via SW3: 4 + 4 = 8" (40, 320) | line 2 (24, 596) |
| «cheaper» | 4 is cheaper | the direct trace goes solid ✓, the other fades to 0 | = |
| «faces» | SW2's root port faces SW1 | role pill "root port" at SW2's end of SW1–SW2 (347, 318) | (151, 348) |
| «SW3#2→sw3b5» | SW3 the same | SW3's sum lane types "direct: 4 · via SW2: 8" (720, 290); pill "root port" at SW3's end of SW1–SW3 (613, 318) | sums retype for SW3; pill (389, 348) |
| «short» | the exam's short costs | the cost table (back at full) glows | the 2 × 2 grid returns |
| «bigger» | bigger numbers elsewhere | a small tag "long method: bigger numbers" under the table (40, 254) | (270, 520) |

b6 SAY: "Step three: every link gets one designated port, the end closer to the root. SW1's ends are designated already. On the link between SW2 and SW3, both ends are four from the root. A tie."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | step three | StepsRail chip 3 lights "3 Designated"; chip 2 ✓; the sum lanes clear (reset) | = |
| «closer» | the end closer to the root | a small arrow on each link pointing to its root-ward end | = |
| «already» | SW1's ends already | SW1's two "designated" pills pulse | = |
| «SW3» | the SW2–SW3 link | the SW2–SW3 link glows | = |
| «four» | both ends 4 from the root | cost tags "4" at both its ends (SW2 (380, 368), SW3 (580, 368)) | (202, 396) / (338, 396) |
| «tie» | a tie | an amber "=" between the two tags (480, 368) | (270, 396) |

b7 SAY: "A tie goes to the lower bridge ID. SW2's MAC is lower than SW3's, so SW2's end is designated."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «lower» | the lower bridge ID wins | SW2's and SW3's IDs glow | = |
| «SW2's» | SW2's MAC is lower | SW2's MAC part rings ✓, SW3's gets a neutral "higher" tag | = |
| «designated» | SW2's end designated | the "=" fades; pill "designated" at SW2's end of SW2–SW3 (404, 390) (last word) | (202, 420) |

b8 SAY: "Step four: everything else blocks. SW3's port toward SW2 is neither a root port nor a designated port, so it becomes an alternate port, blocking. The loop is broken, and traffic from SW2 to SW3 now goes up through SW1."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | step four | StepsRail chip 4 lights "4 Block the rest"; chip 3 ✓ | = |
| «toward» | SW3's port toward SW2 | SW3's end of SW2–SW3 glows; a "?" at it (556, 390) | (338, 420) |
| «neither» | neither root nor designated | the "?" retypes "neither" | = |
| «alternate» | an alternate port, blocking | pill "blocking" + sub "alternate" at (556, 390); the SW2–SW3 link dashes from SW3's end, neutral ✕ (A1) | = |
| «broken» | the loop is broken | the triangle's loop trace (amber) draws and is cut at the ✕ | = |
| «SW1» | SW2 to SW3 through SW1 | a hairpin trace SW2 → SW1 → SW3 (0.8 s) with the tag "SW2 → SW1 → SW3" (480, 500) | (270, 600) |

b9 SAY: "On the exam: root bridge first, then each switch's root port, then a designated port on every link, then block the rest. The lowest bridge ID wins the root, and the lowest cost wins the root port."
- PIN (exam, narrated static card). Phone: the player's pin width. (Check stp-election 2, the ordering item; the "Who
  blocks?" drill's answer is b8.)

Motion: one main mover per beat (names and IDs → the claims and BPDUs → the agreement → the root → the cost table → the
two traces → the designated tie → the block and the hairpin). Longest run with nothing new: ≤ 12 words.
Phone: ElectionTri phone geometry; the StepsRail grid y 24–94; the lower band y 530–648 holds the cost table OR the sums OR
the hairpin tag (b5 folds the table while the sums type, b5's «short» brings it back after the sums have gone).

### 9 · slow-link — A slower link (`stp-slow`, new; StepsRail, ElectionTri)
Set from frame 1 (= election's end): the triangle with all roles from election, "ROOT" on SW1, the StepsRail all ✓.

b0 SAY: "Now change one thing. The link between SW1 and SW3 is only a hundred megabits, so it costs nineteen. The bridge IDs haven't changed, so SW1 is still the root."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «change» | change one thing | every role pill except SW1's fades to 0; the hairpin tag clears; StepsRail chips 2–4 back to dashed (reset table, For the build 6) | = |
| «SW3» | the SW1–SW3 link | the SW1–SW3 link glows | = |
| «hundred» | a hundred megabits | its speed label retypes "100 Mbps" (amber, A4) | a tag "SW1–SW3: 100 Mbps" (270, 600) |
| «nineteen» | costs nineteen | its cost circle retypes "19" (amber) | = |
| «root» | SW1 is still the root | the ROOT badge pulses | = |

b1 SAY: "So here's my question for you. Which port is SW3's root port now? Add up both of its paths before you answer."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | a "?" pill by SW3 (720, 380) start | (440, 380) |
| «SW3's» | SW3's root port | SW3's old root port pill area shows a dashed empty slot (613, 318) | (389, 348) |
| «paths» | both paths | two ghost traces: SW3 → SW1 and SW3 → SW2 → SW1 (dashed, o 0.5) | = |
| «answer» | before you answer | the "?" pulses (last word) | = |

b2 SAY: "Straight to SW1 costs nineteen. Through SW2 costs four plus four, eight. Eight is cheaper, so SW3's root port is now the port toward SW2. If you added both paths before deciding, that's exactly the method."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Straight» | direct = 19 | the direct trace goes amber solid; SW3's sum line 1 "direct: 19" (720, 290) | sums in the lower band (24, 560) |
| «Through» | via SW2 | the second trace goes amber solid | = |
| «eight» | 4 + 4 = 8 | sum line 2 "via SW2: 4 + 4 = 8" (720, 320) | (24, 596) |
| «cheaper» | 8 < 19 | the via-SW2 trace goes solid ✓, the direct trace fades to 0 | = |
| «toward» | root port toward SW2 | pill "root port" at SW3's end of SW2–SW3 (556, 390); the "?" fades | (338, 420) |
| «method» | that's the method | SW3's sum lines glow (praise moment) | = |

b3 SAY: "Now the designated ports. On the slow link, SW1 is the root, cost zero, so its end is designated. On the link between SW2 and SW3, SW2 is four from the root and SW3 is eight, so SW2's end is designated, and SW3's end is its root port."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «designated» | the designated ports | StepsRail chip 3 lights | = |
| «slow» | the slow link | the slow link glows | = |
| «zero» | SW1 cost 0 | a "0" cost tag at SW1's end; its "designated" pill (552, 241) pulses | = |
| «four» | SW2 is 4 | tag "4" at SW2's end of SW2–SW3 (380, 368) | (202, 396) |
| «eight» | SW3 is 8 | tag "8" at SW3's end (580, 368) | (338, 396) |
| «designated#3→des3» | SW2's end designated | pill "designated" at SW2's end (404, 390) (the tags fade) | (202, 420) |
| «port» | SW3's end = its root port | SW3's "root port" pill pulses (last word) | = |
Also on the words: «link#2→link3» the SW2–SW3 link glows.

b4 SAY: "That leaves SW3's end of the slow link: not a root port, not designated, so it blocks. The slow link is the one left idle, which is exactly what you want. And if that took you two passes, that's normal."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «leaves» | SW3's end of the slow link | StepsRail chip 4 lights; a "?" at SW3's end of the slow link (613, 318) | (389, 348) |
| «blocks» | it blocks | pill "blocking" + sub "alternate"; the slow link dashes from SW3's end, neutral ✕ | = |
| «idle» | the slow link is idle | the slow link's "19" circle and the dashes glow together | = |
| «want» | exactly what you want | a ✓ tag "slow link idle" (720, 200) start | (270, 600) |
Also on the words: «designated→des4» the "?" retypes "not root · not designated"; «normal→norm4» the StepsRail's four ✓ chips glow once.

b5 SAY: "You can try both triangles yourself with the spanning tree tool on page ten: pick a root, slow a link, and watch the ports move."
- PIN (page, narrated static card with a "Read this page ▸" button to section `stp-election`; the card shows the SAY
  text). Phone: the player's pin width.

Motion: one main mover per beat (the reset and the slowed link → the question → the two traces → the designated ends → the
block). Longest run with nothing new: ≤ 12 words.
Phone: ElectionTri phone geometry; the lower band holds the speed tag, then the sums, then the result tag, one at a time.

### 10 · imaging — Back to the imaging room (`stp-imaging`, new; StepsRail, SwitchPair, CmdCard)
Set from frame 1: SwitchPair (both links solid, port names on, no roles, the router stub with its chip text), LabPC and
ImagingPC; the StepsRail back to all dashed (reset).

b0 SAY: "Back to the imaging room, with real numbers. Both switches start at the default, thirty-two thousand, seven hundred ninety-eight for VLAN thirty, so whichever has the lower MAC address becomes the root. That depends on the MACs Packet Tracer gave them, so in your lab it could be either one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Back» | back to the imaging room | the pair glows | = |
| «thirty-two» | 32,798 | both switch subs type "32798" (y 241) | subs (y 290) |
| «MAC» | the lower MAC wins | both subs append " · MAC?" | = |
| «root» | becomes the root | a ghost dashed "ROOT?" badge alternates between the two switches (0.6 s each) | = |
| «either» | could be either one | both ghost badges show at once (o 0.6) (the beat's second-last word) | = |
Also on the words: «Both→both0» both switches glow; «VLAN→vlan0» a tag "for VLAN 30" in the centre lane (480, 320) (phone (270, 320)); «Packet» a tag "MACs differ per file" under it (480, 344) (phone (270, 344)).

b1 SAY: "Dana wants BldgSW as the root, because that's where the routers connect. In Lab thirty, one command on BldgSW sets its priority to four thousand ninety-six for every VLAN in use."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Dana» | Dana wants BldgSW | the ghost badges fade; BldgSW glows | = |
| «routers» | where the routers connect | the router stub and its chip glow | = |
| «command» | one command | CmdCard in the band (x 40–920): "BldgSW(config)# spanning-tree vlan 1,10,20,30,99,999 priority 4096" (≈ 66 characters ≈ 750 units, mono 19) | lower band, two lines: "spanning-tree vlan 1,10,20,30,99,999" (36) / "  priority 4096" |
| «four» | priority 4,096 | "4096" in the card glows | = |
| «use» | every VLAN in use | the VLAN list "1,10,20,30,99,999" glows (last word) | = |

b2 SAY: "So VLAN thirty's bridge ID on BldgSW is four thousand ninety-six plus thirty: four thousand one hundred twenty-six. That's lower than thirty-two thousand, seven hundred ninety-eight, so BldgSW wins step one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty's→vlan2» | VLAN thirty's bridge ID | the CmdCard fades; StepsRail chip 1 lights | = |
| «plus» | 4,096 + 30 | BldgSW's sub retypes "4096 + 30" (amber) | = |
| «twenty-six» | = 4,126 | the sub retypes "4126" (amber, A4) | = |
| «lower» | lower than 32,798 | BldgSW2's sub "32798" glows; a "<" tag between the switches (480, 300) | (270, 320) |
| «wins» | BldgSW wins | "ROOT" badge on BldgSW (end-anchored (160, 182)), sub "4126 · root"; the "<" fades | badge (130, 150) |

b3 SAY: "Step two: BldgSW2 picks its root port. Both cables are Fast Ethernet, a hundred megabits each, so each costs nineteen. Both paths cost nineteen. A tie."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | step two | StepsRail chip 2 lights; chip 1 ✓ | = |
| «Ethernet» | Fast Ethernet | the four port names glow | = |
| «hundred» | 100 Mbps each | a tag "100 Mbps each" in the centre lane (480, 320) | (270, 320) |
| «nineteen» | cost 19 | cost circles "19" on both links (neutral style: nothing about them changes here) | in the label lanes' middle (270, 168) / (270, 240) |
| «tie» | a tie | an amber "=" between the two cost circles (700, 212) | (300, 204) |

b4 SAY: "Same neighbour on both cables, so the bridge IDs can't break it. The last tie-breaker is the port ID on the root's side, and both ports keep the default port priority, so the lower port number wins: BldgSW's port twenty-three beats port twenty-four."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «neighbour» | the same neighbour | BldgSW glows; both links glow toward it | = |
| «can't» | bridge IDs can't break it | a ghost tag "bridge ID: same switch" with a neutral ✕ (480, 320) | (270, 320) |
| «port» | the port ID on the root's side | the cost circles fade; BldgSW's two port names glow | = |
| «priority» | the default port priority | a tag "port priority: same" (480, 340) | (270, 340) |
| «number» | the lower port number | BldgSW's "Fa0/23" gets a ring | phone: "Fa0/23" ring (178, 168) |
| «twenty-four» | 23 beats 24 | BldgSW's "Fa0/24" gets a neutral "higher" tag (last word: pops whole) | = |
Also on the words: «side» BldgSW's end of both links glows.

b5 SAY: "So BldgSW2's port twenty-three is its root port, and forwards. BldgSW's ends are designated, because every port on the root is. And BldgSW2's port twenty-four is neither: alternate, blocking. That's the idle cable from the start of class."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «root» | BldgSW2's 23 = root port | role "root port" at BldgSW2's t23 end (680, 174); StepsRail chip 2 ✓, chip 3 lit | phone role (362, 168) end |
| «designated» | BldgSW's ends designated | roles "designated" at BldgSW's two ends (280, 174) / (280, 254); chip 3 ✓, chip 4 lit | BldgSW's sub "root · both designated" |
| «neither» | BldgSW2's 24 is neither | a "?" at BldgSW2's t24 end (680, 254) | (362, 240) |
| «blocking» | alternate, blocking | role "blocking" + sub "alternate"; t24 dashes, the neutral ✕ moves from the link's middle to BldgSW2's end (650, 224) | ✕ (340, 210) |
| «idle» | the idle cable from the start of class | the ✕ glows and a tag "job 1: why it blocks ✓" appears in the centre lane (480, 330) (no dock chip: the StepsRail owns the top lane until b6) | (270, 330) |
Also on the words: «every» BldgSW's ROOT badge pulses; «start» t24's ✕ pulses.

b6 SAY: "In Lab thirty you'll see this in show spanning-tree vlan thirty. Packet Tracer shortens the roles: port twenty-three says Root, forwarding; port twenty-four says alternate, blocking. Spanning tree did its job. But that cable still sits idle, and we'll put it to work after one more spanning tree problem: time."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «show» | show spanning-tree vlan 30 | the centre tag fades; CmdCard in the band: title "BldgSW2# show spanning-tree vlan 30" | lower band (title line, 35 characters) |
| «shortens» | the roles, shortened | the card's header row types "Interface  Role  Sts  Cost" | "Port Role Sts Cost" |
| «Root» | 23: Root, forwarding | line "Fa0/23  Root  FWD  19" types | = |
| «alternate» | 24: alternate, blocking | line "Fa0/24  Altn  BLK  19" types | = |
| «job» | spanning tree did its job | StepsRail chip 4 ✓ | = |
| «idle» | still sits idle | t24's dashes glow | = |
| «time» | one more problem: time | a small clock glyph with "30 s?" pops in the centre lane (480, 320) (last word: pops whole) | (270, 330) |
Also on the words: «Lab→lab6» a tag "Lab 30 · steps 2–3" end-anchored (920, 444) (phone omitted: the card's title names the switch); «work» both links glow.

Motion: one main mover per beat (the ghost root → the command → 4126 → the cost tie → the port-ID tie-break → the three
roles → the CLI lines). Longest run with nothing new: ≤ 12 words.
Phone: SwitchPair phone geometry (BldgSW2's roles end-anchored at x 362 in the label lanes; BldgSW's roles in its sub);
the StepsRail grid y 24–94; the lower band holds one CmdCard (b1, b6) at a time.

### 11 · rstp — Thirty seconds, or one (`stp-clock`, new; StpClock, SwitchPair `mini`, CmdCard)
Set from frame 1: StpClock's four state chips drawn dashed (no text), the axis without labels, both bands empty, the
mini pair (icons only) in the top lane's right end with its "Lab 30 pair" tag; the StepsRail has gone (to 0) with the
previous scene.

b0 SAY: "So when the active cable fails, how long until the spare takes over? With classic eight oh two dot one D, the spare has to earn its way to forwarding."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fails» | the active cable fails | the mini pair's upper link takes an amber cut (A4: Lab 30 step 4 shuts it on purpose) | = |
| «spare» | the spare | the mini pair's lower link glows | = |
| «classic» | classic 802.1D | the row label "classic: 802.1D · PVST+" types (120, 188) | (24, 196) |
| «earn» | earn its way | the four state chips type their texts left to right (0.2 s apart): "blocking", "listening · 15 s", "learning · 15 s", "forwarding" | 2 × 2 chips |

b1 SAY: "From blocking it goes to listening: fifteen seconds of exchanging BPDUs, forwarding nothing. Then learning: fifteen more seconds of filling its MAC table, still forwarding nothing. Then, at last, forwarding."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «listening» | listening | chip 2 lights; the classic band's first segment grows 0 → 15 s (x 120–342) with "listening" inside | = |
| «fifteen» | fifteen seconds | the axis gets its tick labels ("0 s" … "50 s") and the "15 s" tick glows | = |
| «learning» | learning | chip 3 lights; the second segment grows 15 → 30 s, "learning" | = |
| «table» | filling the MAC table | a tiny MAC-table glyph in the learning segment fills (3 rows) | = |
| «last» | at last, forwarding | chip 4 lights; the band shows "forwarding" from 30 s on | = |

b2 SAY: "That's about thirty seconds, and up to twenty seconds more if the switch only notices the failure when BPDUs stop arriving: thirty to fifty in all. In Lab thirty, a continuous ping from ImagingPC to LabPC loses about thirty seconds of replies."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty» | about thirty seconds | a bracket under the band's 0–30 s (y 244), label "≈ 30 s" centred (342, 258) | under the band (270, 248) |
| «twenty» | up to twenty more | a dashed ghost extension "+ up to 20 s" (x 564–860, the band's lane) | = |
| «fifty» | 30 to 50 in all | the bracket's label retypes "30–50 s" | = |
| «ping» | a continuous ping | the classic ping row draws its dots up to 0 s as ✓ | = |
| «replies» | loses about thirty seconds | red ✕ dots from 0 to 30 s, then ✓ (A4: lost replies, a real outage) | = |
Also on the words: «BPDUs→bpdu2» on the mini pair, a "BPDUs stop" tag (end-anchored (650, 74)) (phone: the ghost extension's label "BPDUs stop" instead).

b3 SAY: "Rapid spanning tree, RSTP, eight oh two dot one w, fixes that. It keeps the alternate port ready, so when the root port fails, the alternate moves straight to forwarding. Recovery takes about a second."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Rapid» | rapid spanning tree | the row label "rapid: 802.1w · Rapid PVST+" types (120, 374) | (24, 366) |
| «RSTP» | RSTP | the label's "802.1w" glows | = |
| «ready» | the alternate kept ready | the mini pair's lower link gets a "ready" tag (amber-free, neutral) | omitted (the mini pair has no lane on phones): the rapid band shows a short "ready" segment instead |
| «straight» | straight to forwarding | the rapid band: "discarding" for 0–1 s, then "forwarding" (the jump is a 0.3 s pop) | = |
| «second» | about a second | the rapid ping row: one red ✕ at 0–2 s, then ✓; a tag "≈ 1 s" under the band (y 432) | = |
Also on the words: «fixes» the rapid band's empty frame draws.

b4 SAY: "Its port states are discarding, learning and forwarding, and it's the modern IEEE standard. On Cisco switches you turn it on with spanning-tree mode rapid-pvst, because many still start in the classic mode. In the lab: about thirty seconds of lost pings before, one or two after."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «discarding» | discarding, learning, forwarding | a tag after the rapid label (start x 420, y 374): "states: discarding · learning · forwarding" | the rapid label retypes "states: discarding · learning · forwarding" (40 characters) for 3 s, then returns |
| «IEEE» | the modern IEEE standard | a tag "the modern standard" end-anchored (860, 374) | omitted; the rapid label glows |
| «rapid-pvst» | the command | CmdCard in the band "spanning-tree mode rapid-pvst" (start x 120) | (24, 566) |
| «classic» | many start classic | the classic row label glows | = |
| «before» | 30 s lost before | a tag "PVST+: ≈ 30 s of lost pings" (end-anchored (860, 266), on the classic ping row's right) | comparison tag (270, 636) "PVST+ ≈ 30 s lost · rapid 1–2 pings" |
| «after» | one or two after | a tag "rapid: 1–2 pings" (end-anchored (860, 452)) (last word: pops whole) | (the same phone tag completes) |

b5 SAY: "One more naming pair. Cisco's PVST+ runs one spanning tree per VLAN, which is why the VLAN number sits in the bridge ID, and it lets different VLANs use different roots and links. Rapid PVST+ is the same idea, using RSTP. And MSTP, eight oh two dot one s, groups many VLANs into a few trees instead. For the exam, the names are enough."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «naming» | naming pair | the bands, ping rows, axis, chips and CmdCard fade to 0 (0.4 s) | = |
| «PVST+» | PVST+ | tag 1 "PVST+ · Cisco · one tree per VLAN" (120, 200) | (24, 180) |
| «bridge» | the VLAN in the bridge ID | a callback chip "4126 = 4096 + 30" under tag 1 (120, 228) | omitted (tag 1 glows) |
| «roots» | different roots and links | three mini trees (x 560–900), 0.2 s apart: VLAN 10 rooted on the left switch, VLAN 20 on the right (a different link blocked), VLAN 30 on the left; each root ringed | mini trees (y 300–440) |
| «Rapid» | Rapid PVST+ | tag 2 "Rapid PVST+ · the same, with RSTP" (120, 250) | (24, 216) |
| «MSTP» | MSTP, 802.1s | tag 3 "MSTP · 802.1s · VLANs grouped into a few trees" (120, 300; ≈ 46 characters ≈ 470 units, ends x 590: the mini trees move right to x 620–900 before it types) | (24, 252) "MSTP · 802.1s · VLANs grouped" |
| «instead» | instead of one each | the three mini trees merge into one labelled "instance 1: VLANs 10–30" | = |
Also on the words: «VLAN» tag 1 glows; «groups» the three mini trees start sliding together; «names» the three tags glow.

Motion: one main mover per beat (the state chips → the classic band growing → the lost pings → the rapid band → the command
and the comparison → the naming tags and the trees). Longest run with nothing new: ≤ 12 words.
Phone: StpClock phone geometry (chips 2 × 2 y 80–150, bands y 204 / 374, ping rows y 262 / 432, axis y 300, the mini pair
y 470–520 with its tag y 544, the CmdCard y 566–604, the comparison tag y 636); b5's tags y 180–252 and trees y 300–440.

### 12 · edge — PortFast and BPDU guard (`stp-edge`, new; CoreMap `core` [P2], CmdCard, LogLine, WallLoop)
Set from frame 1: CoreMap `core` without SVIs: CoreSW, StaffPC2 (Fa0/1), ExamPC2 (Fa0/2), the phone (Fa0/3), jack4 (Fa0/4),
links and port tags "Fa0/1" … "Fa0/4" on, names OFF; LobbyPC and RogueSW not drawn. The top lane is free for the dock
chip.

b0 SAY: "Now headquarters, and job two. That thirty-second wait hits every desk port too. When StaffPC2 boots, its port spends thirty seconds listening and learning before it forwards a single frame."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | headquarters | names on: "CoreSW", "StaffPC2", "ExamPC2", "IP phone", "spare jack" | = (names y 368) |
| «two» | job two | DockChip "Desk ports" in the top lane (start (40, 46)) | top lane |
| «desk» | every desk port | the four port tags glow left to right | = |
| «boots» | StaffPC2 boots | StaffPC2 glows; its link lights | = |
| «listening» | listening and learning | a timer chip "30 s" beside Fa0/1's tag counts down (timers.fa1) and the tag reads "listening → learning" | timer above the tag |
| «frame» | a single frame | the timer reaches 0 and a first frame chip passes CoreSW ↔ StaffPC2 (last word: pops whole) | = |

b1 SAY: "A PC is an edge device: it can't make a loop, so there's nothing to wait for. PortFast tells a port to skip listening and learning and forward at once. Use it only on ports to end devices, never on a port to another switch."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «edge» | an edge device | a tag "edge port" on Fa0/1's tag (A1 neutral) | = |
| «loop» | can't make a loop | a neutral ✕ on a ghost loop trace by StaffPC2 | = |
| «PortFast» | PortFast | CmdCard (desktop x 40–380, y 84–150, line 1) "spanning-tree portfast" | phone CmdCard y 76–132 |
| «skip» | skip listening + learning | Fa0/1's timer drops from "30 s" to "0 s" with "listening → learning" struck | = |
| «once» | forward at once | a frame passes immediately ✓ | = |
| «switch» | never to another switch | a ghost switch at jack4 with a neutral ✕ and the tag "never to a switch" (800, 300) | (480, 290) |
Also on the words: «end» StaffPC2 and ExamPC2 glow (end devices).

b2 SAY: "PortFast is how you mark an edge port with rapid spanning tree too. In Lab thirty-one it goes on CoreSW's desk ports, one to four, and that includes the phone's port: a phone with one PC behind it is still an edge."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «rapid» | true with RSTP too | a tag "RSTP: PortFast = edge port" under the CmdCard (40, 176) | omitted; the CmdCard glows |
| «Lab» | Lab thirty-one | a tag "Lab 31 · step 4" (end-anchored (920, 108)) | (506, 150) end |
| «desk» | desk ports one to four | the four port tags append " ✓ PortFast" one by one (0.2 s apart) | the tags glow in turn |
| «phone's» | the phone's port | the phone's link glows | = |
| «behind» | one PC behind it | LobbyPC draws behind the phone (600, 470), name "LobbyPC" | (360, 430) |
| «edge#2→edge2» | still an edge | Fa0/3's tag glows (last word: pops whole) | = |

b3 SAY: "But PortFast trusts that nobody plugs in a switch. So pair it with BPDU guard. A PC never sends BPDUs. If one arrives on a BPDU guard port, a switch must be on the other end, and the port shuts itself down."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «trusts» | PortFast trusts | LobbyPC fades to 0 (the band clears); the jack4 link glows (the "edge port" tags stay) | = |
| «guard» | BPDU guard | CmdCard line 2 "spanning-tree bpduguard enable" types | = (30 characters) |
| «never» | a PC never sends BPDUs | a tag "PC: no BPDUs" by StaffPC2 (200, 300) | (80, 290) |
| «arrives» | if one arrives | a ghost BPDU chip travels from jack4 to CoreSW's Fa0/4 | = |
| «switch#2→sw3» | a switch must be there | a ghost switch outline at jack4 | = |
| «down» | the port shuts itself down | the ghost chip and outline fade; Fa0/4's tag shows a "shuts down" preview tag (amber what-if) | = |

b4 SAY: "In the lab you play the visitor: you plug a spare switch, RogueSW, into desk port four. Within seconds CoreSW logs a BPDU guard message, and port four goes err-disabled: shut down by the switch for a violation."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «visitor» | play the visitor | the preview tag fades; RogueSW draws where jack4 was (jack4 fades) | = |
| «RogueSW» | RogueSW | name "RogueSW"; the fa4 link redraws as a crossover with the tag "crossover" | = |
| «four» | desk port four | a BPDU chip leaves RogueSW toward CoreSW Fa0/4 | = |
| «logs» | logs a message | LogLine types in the band (1.2 s) | lower band two lines (y 560 / 590) |
| «err-disabled» | err-disabled | Fa0/4: `errdisabled` (dashes, a red dot at CoreSW's end, A4), its tag retypes "err-disabled" | = |
| «violation» | shut down for a violation | the tag glows (last word) | = |

b5 SAY: "It stays down until you fix it: take the rogue switch away, then shut the port down and bring it back up with no shutdown. Job two, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «stays» | it stays down | Fa0/4's red dot pulses | = |
| «away» | remove the rogue switch | RogueSW fades; jack4 returns | = |
| «shut» | shut the port down | the CmdCard retypes "interface FastEthernet0/4" / "shutdown" | phone CmdCard 2 lines |
| «no» | no shutdown | line 3 "no shutdown" types; Fa0/4's dashes heal, the tag retypes "Fa0/4" ✓ | = |
| «done» | job two, done | DockChip retypes "Desk ports ✓ · PortFast + BPDU guard" (mark `done`; sfx chime on `done5`) | = (≈ 36 characters) |

b6 SAY: "One more angle the exam likes. Someone joins two wall ports with one patch cable, on a switch where spanning tree is on and the desk ports have BPDU guard. The switch's own BPDU goes out one port and comes back in the other, and that port err-disables. No storm."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «angle» | another angle | CoreMap, the CmdCard and the dock chip fade to 0; WallLoop draws (switch, two jacks) | = |
| «patch» | one patch cable | the patch cable arc draws | = |
| «on» | spanning tree on | WallLoop's tag "spanning tree: on" (480, 108), neutral | = |
| «guard» | BPDU guard | the two wall ports' tags "BPDU guard" | = |
| «own» | the switch's own BPDU | a BPDU chip leaves the switch toward jack 1 | = |
| «back» | comes back in the other | the chip rides the arc and comes back up to the switch through jack 2 | = |
| «err-disables» | that port err-disables | jack 2's port tag retypes "err-disabled" (red dot, A4) | = |
| «storm» | no storm | a ghost "storm" tag with a neutral ✕ (480, 500) (last word: pops whole) | (270, 500) |
Also on the words: «desk» the two jacks glow.

Motion: one main mover per beat (the 30-second timer → PortFast's skip → the four ports → BPDU guard's what-if → RogueSW and
the log → the recovery → the wall loop). Longest run with nothing new: ≤ 12 words.
Phone: CoreMap `core` phone geometry (CoreSW (270, 170), PCs y 330, names y 368, jack4 / RogueSW (480, 330), LobbyPC (360,
430) only in b2), the CmdCard at y 76–132 (above CoreSW; the SVI row is off), the LogLine in the lower band y 560–630;
WallLoop's phone geometry in b6.

### 13 · lacp — Two cables, one link (`lag-bundle`, new; SwitchPair `bundle`, np-1-5 RowTable, ModeGrid, CmdCard)
Set from frame 1: SwitchPair in the imaging result (BldgSW ROOT, roles: BldgSW2 t23 "root port", t24 "blocking" +
"alternate", BldgSW's ends "designated"), port names on. The top lane is free.

b0 SAY: "We're about halfway through today's class, and it's time to put that idle cable to work. More cables won't do it: spanning tree blocks every extra one. The answer is link aggregation."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «halfway» | halfway | DockChip "Imaging room" in the top lane (start (40, 46)) with a small "½" badge after it (the class half-time) | top lane |
| «idle» | the idle cable | t24's dashes glow | = |
| «More» | more cables | a ghost third link (dashed) appears between the switches at y 252 (below t24, in the lower label lane's space; the lane's labels fade for it) | a ghost link y 226 |
| «extra» | spanning tree blocks it | the ghost gets its own neutral ✕; it fades after 1.0 s and the labels return | = |
| «aggregation» | link aggregation | a title tag "link aggregation" in the centre lane (480, 320) | (270, 320) |

b1 SAY: "Link aggregation bundles several physical links into one logical link. Cisco calls it an EtherChannel, and the logical interface is a port channel: here, port channel one, shown as P O one. You'll also hear LAG, and on servers, NIC teaming."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «bundles» | bundles links | the `bundle` hull draws around both links (dashed, 0.8 s) | = |
| «logical» | one logical link | the hull goes solid-dashed with a glow | = |
| «EtherChannel» | EtherChannel | the centre tag retypes "EtherChannel (Cisco)" | = |
| «one#2→po1» | port channel one | the hull's label "Po1 · port channel 1" (480, 320) replaces the tag | "Po1" (270, 320) |
| «LAG» | LAG | a tag "LAG" beside it (centre lane line 2, (420, 352)) | (230, 352) |
| «teaming» | NIC teaming | a tag "NIC teaming (servers)" ((540, 352) start) (last word: pops whole) | (290, 352) start "NIC teaming" |

b2 SAY: "Here's why it fixes our problem. Spanning tree sees the bundle as just one link. One link between two switches is no loop, so nothing blocks, and the switches spread their traffic over both cables."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «sees» | spanning tree sees one link | the role tags fade; an inset in the band "what spanning tree sees" (x 560–920): two switch glyphs joined by ONE thick link "Po1" | lower band (y 450–540) |
| «loop» | no loop | the inset's link gets a ✓ | = |
| «blocks» | nothing blocks | t24's dashes and ✕ fade; t24 solid | = |
| «both» | traffic over both cables | upload chips ride both links (two trains) | = |
| «cables» | (beat end) | both links glow (last word) | = |
Also on the words: «One#2→onelink2» the inset's single link glows.

b3 SAY: "Two switches have to agree on a bundle, and there are three ways. LACP, the Link Aggregation Control Protocol, is the open standard: eight oh two dot three A D, now eight oh two dot one A X. Its modes are active, which starts the negotiation, and passive, which only answers."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «agree» | the switches must agree | the pair, inset and tags fade to 0 (0.4 s); RowTable draws its frame and headers "method · standard? · modes" (x 60–900, header y 110) | three cards (y 90–360) |
| «three» | three ways | three dashed row slots (y 160 / 220 / 280) | three dashed cards |
| «LACP» | LACP | row 1 types "LACP" | card 1 title |
| «standard» | the open standard | row 1's column 2 "open standard" | = |
| «A#3→ax3» | now 802.1AX | column 2 appends " → 802.1AX" (desktop column 2 reads "open standard · IEEE 802.3ad → 802.1AX", ≈ 40 characters; phone card line 2 the same, two lines) | = |
| «active» | active starts | column 3 "active (starts)" | = |
| «passive» | passive answers | column 3 appends " · passive (answers)" (≈ 32 characters) | = |
Also on the words: «three#2→ad3» column 2 appends "IEEE 802.3ad" (the «standard» event types "open standard" first).

Cue note: the letter A in "one A X" is the THIRD "a" in the SAY ("on a bundle", "three A D", "one A X"), so the cue is
«A#3→ax3» (row above).

b4 SAY: "Here's the trap: if both ends are passive, nobody asks, and the bundle never forms. At least one end must be active."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «trap» | the trap | ModeGrid frame + headers (this end / other end; active / passive) (x 320–640, y 340–480) | (x 150–390, y 420–560) |
| «passive» | both passive | cell passive × passive: neutral ✕ (A4) | = |
| «asks» | nobody asks | a small tag "no one asks" under the grid (480, 500) | (270, 600) |
| «active» | one end active | the three other cells ✓, one after another (0.2 s) | = |

b5 SAY: "PAgP is Cisco's own version, with desirable and auto, and at least one end must be desirable. And static mode on skips negotiation: both ends are simply set to on."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «PAgP» | PAgP | ModeGrid fades; row 2 types "PAgP · Cisco only" | card 2 |
| «desirable» | desirable and auto | row 2 column 3 "desirable · auto" | = |
| «desirable#2→des5» | one end desirable | a small "≥ 1 desirable" note under it | = |
| «static» | static on | row 3 types "static · no negotiation" | card 3 |
| «on#2→on5» | both ends on | row 3 column 3 "on · on" (last word: pops whole) | = |

b6 SAY: "In Lab thirty, both switches get channel-group one, mode active, on ports twenty-three and twenty-four. Show etherchannel summary then shows Po1, S U: layer two and in use, with both ports flagged P, bundled."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Lab» | in Lab thirty | the RowTable fades to 0; the SwitchPair returns with the Po1 hull; tag "Lab 30 · step 5" in the top lane after the dock chip (end-anchored (920, 46)) | omitted (the dock chip owns the phone top lane) |
| «channel-group» | channel-group 1 mode active | CmdCard in the band, line "channel-group 1 mode active" (start x 40) | lower band |
| «twenty-four» | on 23 and 24 | the four port names glow | = |
| «summary» | show etherchannel summary | the card retypes "show etherchannel summary" + the output line "1  Po1(SU)  LACP  Fa0/23(P) Fa0/24(P)" (40 characters) | = (40 ≤ 40) |
| «use» | S U = layer 2, in use | "(SU)" glows; a tag "S = layer 2 · U = in use" (end-anchored (920, 444)) | lower band line 3 (24, 622) |
| «bundled» | P = bundled | both "(P)" glow (last word) | = |

b7 SAY: "And show spanning-tree now lists Po1, forwarding, with nothing blocked. Both cables carry traffic. Job one, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «spanning-tree» | show spanning-tree | the card retypes "show spanning-tree vlan 30" / "Po1  Desg  FWD" (on BldgSW; BldgSW2 shows "Root FWD") (≤ 30 characters) | = |
| «nothing» | nothing blocked | a ✓ by the hull (700, 176) | (380, 176) |
| «traffic» | both cables carry traffic | both links carry chips | = |
| «done» | job one, done | DockChip retypes "Imaging room ✓ · LACP Po1" (mark `done`; sfx chime on `done7`) | = |

Motion: one main mover per beat (the ghost cable → the hull → spanning tree's view → the method table → the mode grid →
the PAgP / on rows → the lab output → the payoff). Longest run with nothing new: ≤ 12 words.
Phone: SwitchPair phone geometry (b0–b2, b6–b7; the Po1 label (270, 320)); the RowTable as three cards (y 90–360) and
ModeGrid (y 420–560) in b3–b5; the CmdCard in the lower band.

### 14 · hashing — One conversation, one cable (`lag-hash`, new; SwitchPair `bundle`, HashBox, SpeedMeters, RuleList)
Set from frame 1: SwitchPair with the Po1 hull, both links solid, port names on, no roles; the dock chip "Imaging room ✓
· LACP Po1" stays in the top lane.

b0 SAY: "Now, how does a bundle share the traffic? It doesn't split each frame across the cables. It runs a hash: a quick calculation on the addresses in each frame, the source and destination MAC or IP, sometimes ports, and the answer picks the cable."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «share» | how traffic is shared | both links glow | = |
| «split» | doesn't split frames | a frame chip splits in two halves at BldgSW2, neutral ✕, and fades | = |
| «hash» | a hash | HashBox draws in the centre lane "hash" | centre (x 150–390, y 300–346) |
| «addresses» | addresses in each frame | two input chips "source" / "destination" slide into the box | lower band (y 460) |
| «ports» | sometimes ports | the box's text appends "MAC · IP · ports" | = |
| «cable» | the answer picks the cable | an arrow from the box up to t23 "→ cable" (last word: pops whole) | = |

b1 SAY: "Here's a simple version. Take the last bit of the source MAC, and the last bit of the destination MAC. If they're the same, the answer is zero; if they differ, it's one. Zero means cable one, one means cable two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «simple» | a simple version | the box's text retypes "last bits → cable" | = |
| «source» | source MAC's last bit | input chip 1 retypes "src …?" | = |
| «destination» | destination's last bit | input chip 2 retypes "dst …?" | = |
| «same» | same → 0 | the rule line types "same → 0" (480, 412) | (270, 496) |
| «differ» | differ → 1 | the rule line appends " · different → 1" | = |
| «Zero#2→zero1» | 0 = cable one ("the answer is zero" is the first) | tag "0 → cable one (Fa0/23)" in the upper label lane's middle (480, 174) (no roles are drawn in this scene) | (270, 168), the label lane's middle slot |
| «two» | 1 = cable two | tag "1 → cable two (Fa0/24)" in the lower label lane (480, 254) (last word: pops whole) | (270, 240) |

b2 SAY: "Say ImagingPC's MAC ends in a one bit. Talking to LabPC, whose MAC ends in a one, the answer is zero: cable one. Talking to its gateway, ending in zero, the answer is one: cable two. Two conversations, over both cables."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Say» | an example | the tag "example bits" (480, 436) | (270, 530) |
| «one» | ImagingPC's bit = 1 | input chip 1 retypes "ImagingPC …1" | = |
| «LabPC» | to LabPC (…1) | input chip 2 retypes "LabPC …1" | = |
| «zero» | → 0 → cable one | the box outputs "0"; a chip "ImagingPC → LabPC" rides t23 | = |
| «gateway» | to its gateway (…0) | input chip 2 retypes "gateway …0" | = |
| «two» | → 1 → cable two | the box outputs "1"; a chip "ImagingPC → gateway" rides t24 | = |
| «both» | two conversations, both cables | both chips loop on their links (continuous, to b3's end) | = |

b3 SAY: "The same pair of addresses always gives the same answer, so each conversation stays on one cable and its frames arrive in order. Many conversations spread across every cable. But one huge conversation, like a single backup stream, uses only one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «always» | same pair, same answer | the box pulses with each passing chip | = |
| «order» | frames in order | the t23 chips get numbers "1", "2", "3" arriving in order at BldgSW | = |
| «Many» | many conversations | HashBox fades; a dozen small chips spread over both links | = |
| «huge» | one huge conversation | the small chips fade; one fat train "backup" rides t23 | = |
| «one#3→only3» | uses only one | t24 sits empty with a tag "idle for this one" (480, 254) (last word: pops whole) | (270, 240) |
Also on the words: «stays→stays3» the t23 chip keeps its lane (glow).

b4 SAY: "So two one-gigabit links give two gigabits in total, but never two gigabits to one transfer. Our Po1 has two hundred megabits in total, and one imaging upload still tops out at a hundred. On a busy morning, though, many uploads now share both cables."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one-gigabit→gig4» | two 1 Gbps links | SpeedMeters draw in the band: left "2 × 1 Gbps = 2 Gbps total" | lower band line 1 (y 560) |
| «transfer» | not to one transfer | right meter "one transfer ≤ 1 Gbps" (its fill stops at half) | line 2 (y 610) |
| «Po1» | our Po1 | the meters retype: "Po1: 2 × 100 = 200 Mbps total" | = |
| «hundred#2→hund4» | one upload ≤ 100 | "one upload ≤ 100 Mbps" | = |
| «busy» | a busy morning | the fat train fades; many "upload" chips ride both links | = |
| «cables» | share both cables | both links glow; the open's "busy" problem answered: a tag "uploads spread ✓" (480, 330) (last word) | (270, 330) |
Also on the words: «total→total4» the left meter fills; «imaging→img4» a single "upload" chip rides t23.

b5 SAY: "A bundle has rules. Every member must match: the same speed and duplex, and the same mode: all access ports in one VLAN, or all trunks with the same allowed VLANs and native VLAN. A member that doesn't match is suspended from the bundle."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «rules» | a bundle has rules | the chips and the band clear; RuleList title "Every member must match" (centre lane) | lower band |
| «speed» | speed and duplex | line 1 "speed + duplex" ✓ | = |
| «mode» | the same mode | line 2 "access (one VLAN)" ✓ | = |
| «allowed» | the same allowed VLANs | line 3 "the same allowed VLANs" ✓ | = |
| «native» | and native VLAN | line 4 "the same native VLAN" ✓ | = |
| «suspended» | a mismatch is suspended | t24 keeps full strength (nothing dimmed carries text); BldgSW2's t24 end gets an amber "(s) suspended" tag (lower label lane, end-anchored (680, 254)) and its chips stop | (362, 240) end |
Also on the words: «trunks» line 2 appends " or trunk" (it was typed as "access (one VLAN)" on «mode»).

b6 SAY: "And if a member fails, the bundle carries on with the rest at lower capacity, and spanning tree doesn't recalculate at all."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fails» | a member fails | the suspended tag clears; t24 takes an amber what-if cut (A4) | = |
| «carries» | carries on | chips keep riding t23 | = |
| «capacity» | at lower capacity | the hull's label appends " · 100 Mbps now" | "Po1 · 100 now" |
| «all» | no STP recalculation | a ✓ tag "spanning tree: no change" (480, 352) (last word: pops whole) | (270, 352) |

b7 SAY: "So why LACP rather than on? With on, nothing checks that both ends really belong to the same bundle, so a miscabled bundle can make a loop. LACP only bundles links that both ends agree on."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «why» | why LACP | the cut heals; RuleList fades | = |
| «nothing» | with on, nothing checks | an inset in the band: a static "on" bundle between two switches (amber what-if) | lower band inset (y 450–560) |
| «loop» | it can make a loop | an amber loop trace through the inset's three switches | = |
| «agree» | LACP checks first | the inset's link to the third switch gets a neutral ✕ with "LACP: not agreed"; the real Po1 hull glows ✓ (last word: pops whole) | = |
Also on the words: «miscabled» the inset's third switch appears with the cable to it (the «nothing» event draws only the two-switch static bundle).
Also on the words: «belong» the two switches of the inset glow.

Motion: one main mover per beat (the hash box → the bits → the two conversations → the fat train → the meters → the rules
→ the failure → the miscabled inset). Longest run with nothing new: ≤ 12 words.
Phone: SwitchPair phone geometry; HashBox in the centre (x 150–390, y 300–346) with its inputs and rule line in the lower
band (y 460 / 496); SpeedMeters y 560 / 610; RuleList y 440–600; the miscabled inset y 450–560.

### 15 · duplex — Speed, duplex, and autonegotiation (`duplex-basics`, new; DuplexLink, CmdCard)
Set from frame 1: DuplexLink with the switch end named "CoreSW · Fa0/2" and the PC "ExamPC2" (headquarters, Lab 31),
the link drawn as one plain line (no lanes yet), no config tags. The SwitchPair and the dock chip have faded.

b0 SAY: "Job three: the slow exam room PC. Every Ethernet link has two settings that both ends have to agree on. Speed: ten, a hundred, a thousand megabits or more. And duplex."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | job three | DockChip "Slow exam-room PC" in the top lane | = |
| «Ethernet» | every Ethernet link | the link glows end to end | = |
| «agree» | both ends agree | small "?" tags above both ends (the config tag slots) | = |
| «Speed» | speed | both ends' tag line 1 types "speed: 10 / 100 / 1000…" (the choices) | tags under the names |
| «thousand» | up to a thousand or more | "1000…" glows | = |
| «duplex» | duplex | both ends' tag line 2 "duplex: ?" (last word: pops whole) | = |

b1 SAY: "Full duplex sends and receives at the same time. Half duplex takes turns, the old shared hub behaviour from chapter one point five, where two senders at once means a collision."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Full» | full duplex | the link splits into two lanes; chips ride both directions at the same moment | = |
| «time» | at the same time | a "both at once ✓" tag mid-link (480, 206) | (330, 280) start |
| «Half» | half duplex | the lanes merge into one; chips take turns | = |
| «hub» | old shared hub | a small hub glyph tag "1.5: hubs" (480, 206) replacing the ✓ tag | = |
| «collision» | two at once = collision | two chips meet mid-link: a Burst (neutral: normal on a hub) | = |
Also on the words: «senders» two chips start toward each other.

b2 SAY: "By default both ends use autonegotiation. When the link comes up, each port advertises what it can do, and the two pick the best that both support. And the rule if you ever set them by hand: set both ends the same, or neither. Only do it for an old or special device, like some medical equipment, and write it down."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «autonegotiation» | autonegotiation | the link returns to two lanes; a tag "auto" above each end | = |
| «advertises» | each advertises | two chips cross: "I can: 100 · full / half" from each end | = |
| «best» | the best both support | both ends' tags type "100 · full" ✓ | = |
| «hand» | if set by hand | a CmdCard ghost in the band: "speed 100 · duplex full" (amber, what-if) | lower band |
| «same» | both the same | a rule card replaces it: "both ends the same, or neither" | = |
| «neither» | or neither | the rule card glows | = |
Also on the words: «support» both ends' "100 · full" tags glow; «medical→med2» a tag "rarely: old or special devices · write it down" (480, 500) (phone (270, 600)).

b3 SAY: "One exception: gigabit over copper, one thousand BASE-T, needs autonegotiation left on, even if you fix the speed, because the two ends also use it to agree which one provides the timing signal. And on fiber, the transceiver sets the speed and duplex is always full."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «exception» | one exception | the rule card fades; a tag "exception" (480, 470) | (270, 470) |
| «BASE-T» | 1000BASE-T | it retypes "1000BASE-T: autonegotiation stays on" | two lines |
| «timing» | who provides timing | the tag appends a second line "(it also agrees who sets the timing)" | = |
| «fiber» | on fiber | a second tag "fiber: speed from the transceiver" (480, 500) | (270, 520) |
| «full» | always full duplex | it appends " · always full" (last word: pops whole) | = |
Also on the words: «speed→spd3» a ghost tag "speed 1000 (fixed)" at the switch end; «agree→agree3» two small arrows cross between the ends.

b4 SAY: "In Lab thirty-one you'll read CoreSW's desk ports with show interfaces status. Each says full and a hundred, with a little a in front of both: the a means autonegotiated. Both ends agreed."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Lab» | Lab thirty-one | the two tags fade; a tag "Lab 31 · step 5" (end-anchored (920, 108)) | omitted |
| «status» | show interfaces status | CmdCard in the band: "Fa0/2  connected  20  a-full  a-100" (≈ 36 characters) | = |
| «hundred» | full and a hundred | "a-full" and "a-100" glow | = |
| «autonegotiated» | a = autonegotiated | a tag "a- = autonegotiated" (end-anchored (920, 444)) | lower band line 2 |
| «agreed» | both ends agreed | both ends' "100 · full" tags glow ✓ (last word) | = |

Motion: one main mover per beat (the two settings → the lanes → the negotiation chips → the exceptions → the CLI line).
Longest run with nothing new: ≤ 12 words.
Phone: DuplexLink phone geometry (switch end (270, 150), PC (270, 400), names right of the icons, lanes x 256 / 284); tags
and cards in the lower band y 450–640 (one card at a time, ≤ 2 items).

### 16 · mismatch — Reading the evidence (`duplex-mismatch`, new; DuplexLink, CounterCards)
Set from frame 1: DuplexLink with the switch end renamed "old switch port" and the PC "exam-room PC", a "before the renovation" tag
start-anchored (40, 108); both ends' tags empty; the dock chip stays.

b0 SAY: "Now that slow PC, back before the renovation. Years ago, someone fixed a problem by setting the switch port by hand: speed one hundred, duplex full. The PC was left on auto."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «before» | before the renovation | the "before the renovation" tag glows | phone tag (24, 108) |
| «hand» | set by hand | the switch end's tags type "speed 100 · duplex full" with "(set by hand)" (amber, A4) | = |
| «full» | duplex full | "duplex full" glows | = |
| «auto» | the PC on auto | the PC end's tag types "auto" (last word: pops whole) | = |
Also on the words: «Years→years0» the switch end glows.

b1 SAY: "The PC listens for negotiation and hears nothing. It can still tell the speed from the signal, so it picks a hundred. But it has to guess the duplex, and the standard says: guess half."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «listens» | the PC listens | an "I can: …" chip leaves the PC; no reply comes back | = |
| «nothing» | hears nothing | a neutral ✕ where the reply would be | = |
| «signal» | speed from the signal | the PC's tag types "100 ✓" | = |
| «guess» | it must guess duplex | the PC's tag line 2 "duplex: ?" | = |
| «half» | guess half | "duplex: half" (amber, A4) (last word: pops whole) | = |

b2 SAY: "Now one end is full and the other is half. The half duplex end thinks the cable is shared. So when the switch sends while the PC is sending, the PC sees a collision, stops mid-frame, and sends again."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «full» | one end full | the link draws as two lanes at the switch's half and one shared lane at the PC's half (`mode: 'mismatch'`) | = |
| «shared» | the PC thinks it's shared | the PC's half of the link gets a tag "shared?" | = |
| «sending» | both send at once | chips leave both ends at the same moment | = |
| «collision» | the PC sees a collision | a Burst at the PC's end (red: a real fault, A4) | = |
| «stops» | stops mid-frame | the PC's chip is cut short (its tail fades) | = |
| «again» | sends again | the PC's chip resends (last word) | = |
Also on the words: «half→half2» the PC end's "half" glows.

b3 SAY: "A collision noticed after the first sixty-four bytes of a frame is called a late collision, and on a healthy link it never happens. So the PC's end counts late collisions."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «sixty-four» | the first 64 bytes | the 64-byte strip in the band: a frame bar with its first 64 bytes marked "first 64 bytes" | strip (y 450–490) |
| «late» | a late collision | a Burst on the strip PAST the mark, tagged "late collision" | = |
| «never» | never on a healthy link | a small tag "healthy link: never" (neutral) | = |
| «collisions» | the PC counts them | the PC's CounterCard: "exam-room PC" / "late collisions ▲ rising" (red, A4) | card 2 (x 274–516, y 510–640) |

b4 SAY: "Here's my question. Those cut-off frames land on the switch. What does the switch's end count?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | a "?" on the empty switch CounterCard slot | card 1 slot (x 24–266) |
| «cut-off» | cut-off frames | a cut-off chip arrives at the switch end | = |
| «count» | what does it count | the "?" pulses (last word) | = |

b5 SAY: "CRC errors. Every frame ends with an FCS, a checksum, and a cut-off frame fails it. Fragments shorter than sixty-four bytes are also counted as runts. If you thought of the checksum, you're reading the evidence the right way."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «CRC» | CRC errors | the switch CounterCard: "old switch port" / "CRC errors ▲ rising" (red) | card 1 |
| «FCS» | every frame ends with an FCS | the strip's last cell lights "FCS" | = |
| «fails» | the cut frame fails it | a red ✕ on the strip's FCS cell (a fault, A4) | = |
| «runts» | runts | card 1's line 2 "runts ▲ rising" | = |
| «evidence» | reading the evidence | both cards glow | = |

b6 SAY: "And the user's view: pings work, because they're tiny, but file copies crawl. It's a classic case of it works, but it's slow."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «pings» | pings work | a ping row ✓ ✓ ✓ in the centre (480, 300) | (330, 300) start |
| «tiny» | they're tiny | the ping chips are small | = |
| «crawl» | copies crawl | a copy progress bar crawls (amber) under the pings (480, 330) | (330, 330) |
| «slow» | it works, but it's slow | a tag "works, but slow" (480, 360) (last word: pops whole) | (330, 360) |

b7 SAY: "So the pattern to remember: late collisions on the half side, CRC errors on the full side. The fix: put the switch port back to auto, so both ends negotiate, or set both ends by hand, the same. The errors stop, and the copies speed up. Job three, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «remember» | the pattern | a pattern card in the band "half side: late collisions · full side: CRC" (the strip fades first) | lower band (replaces the cards: two lines) |
| «auto» | back to auto | the switch end's tags retype "speed auto · duplex auto" (✓, the amber clears) | = |
| «negotiate» | both negotiate | negotiation chips cross both ways; both ends "100 · full" ✓ | = |
| «same» | or both the same | a small alt tag "or: both set the same" (480, 412) | omitted (spoken) |
| «stop» | the errors stop | both CounterCards' "▲ rising" freeze and lose the red | = |
| «done» | job three, done | DockChip retypes "Exam PC ✓ · duplex" (mark `done`; sfx chime on `done7`) | = |
Also on the words: «late→late7» the pattern's first half glows; «CRC→crc7» its second half glows; «fix→fix7» a "fix" tag (480, 412) (phone (270, 600)).

b8 SAY: "On the exam: a duplex mismatch shows late collisions on the half duplex end and CRC errors on the full duplex end. Set both ends the same, or leave both on auto."
- PIN (exam, narrated static card). Phone: the player's pin width.

Motion: one main mover per beat (the forced end → the PC's guess → the collision → the late-collision strip → the
question → the CRC card → the user's view → the fix). Longest run with nothing new: ≤ 12 words.
Phone: DuplexLink phone geometry; the strip y 450–490, the two CounterCards side by side y 510–640, the pattern card in the
lower band in b7.

### 17 · mtu — MTU and frame sizes (`mtu-sizes`, new; FrameBar [P2], UseChips)
Set from frame 1: FrameBar without the tag cell (Part 1's geometry: desktop bar x 60–900, y 330–378; phone x 24–516, y
400–444), cells outlined, labels off; the DuplexLink has gone.

b0 SAY: "Job four: jumbo frames for the imaging archive. First, the MTU, the maximum transmission unit: the biggest payload a link will carry in one frame."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | job four | DockChip "Imaging archive" in the top lane | = |
| «MTU» | the MTU | a title tag "MTU = maximum transmission unit" centred (480, 230) (the top lane is the dock chip's) | (270, 300) |
| «payload» | the biggest payload | the data cell lights; its label "Data" types | = |
| «frame» | in one frame | the other cells' labels type (Dst · Src · Type · FCS) (last word: pops whole) | short labels |

b1 SAY: "Last class you added up a full frame: a fourteen-byte header, up to one thousand five hundred bytes of data, and a four-byte FCS. That's one thousand five hundred eighteen, or one thousand five hundred twenty-two with a tag."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Last» | last class's sum | a small "Part 1" tag at the bar's left (60, 312) | (24, 388) |
| «fourteen-byte→hdr1» | the 14-byte header | Dst + Src + Type glow together, bytes "14" under them | = |
| «five» | 1,500 of data | the data cell's bytes "≤ 1,500" | = |
| «FCS» | a four-byte FCS | the FCS cell's bytes "4" | = |
| «eighteen» | 1,518 | `totalBracket` under the bar, label "= 1,518" | = |
| «tag» | 1,522 with a tag | the tag cell slides in (Part 1's `tagSlide`), bytes "4"; the label retypes "= 1,522" (last word: pops whole) | = |

b2 SAY: "That one thousand five hundred is the MTU. Here's the trap: the MTU is the payload, not the whole frame. If a question says one thousand five hundred eighteen, it's asking about the frame."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «MTU» | that's the MTU | `mtuBracket` over the data cell, label "MTU = 1,500" | = |
| «trap» | the trap | an amber "trap" tag (end-anchored (900, 304)) | (516, 380) end |
| «payload» | payload, not frame | the data cell glows; the total bracket stays at full strength and gets the tag "frame" | = |
| «eighteen» | 1,518 = the frame | the total bracket's label retypes "frame = 1,518" (the tag slides out) | = |
Also on the words: «question» a small "exam" tag beside the total bracket.

b3 SAY: "Jumbo frames raise the MTU, usually to nine thousand bytes. Drawn to scale, one jumbo frame carries as much as six standard ones, so a big file moves in a sixth as many frames, with less work spent on headers and on each frame."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Jumbo» | jumbo frames | the data cell retypes "≤ 9,000" (`dataText`) and `mtuBracket` "jumbo MTU ≈ 9,000" | = |
| «nine» | nine thousand | `jumboRow`: the 9,000 bar draws (to scale) with its "to scale" tag | = |
| «six» | six standard ones | the six 1,500 bars draw under it, one by one (0.15 s apart) | = |
| «sixth» | a sixth as many frames | the tag "= 6 standard frames" | = |
| «headers» | less work on headers | the six bars' small header blocks glow (six headers vs one) | = |
Also on the words: «scale» the "to scale" tag pulses.

b4 SAY: "Where do they help? Storage traffic, like iSCSI and NFS to a SAN or a NAS from chapter one point two. Virtual machine migrations. And overlays like VXLAN from chapter one point eight, which add headers of their own."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «help» | where they help | the jumbo row fades to 0; three dashed UseChips slots (y 140–250) | (y 120–368) |
| «Storage» | storage | chip 1 "storage · iSCSI, NFS" with Glyph `disks` | = |
| «Virtual» | VM migration | chip 2 "VM migration" with Glyph `vm` | = |
| «VXLAN» | overlays like VXLAN | chip 3 "overlays · VXLAN" with the mini WrapBar | = |
| «own» | add headers of their own | chip 3's outer block glows (last word) | = |
Also on the words: «SAN→san4» chip 1 appends " → SAN / NAS" (the «Storage» event types "storage · iSCSI, NFS").

Motion: one main mover per beat (the cells' labels → the sums → the MTU bracket → the to-scale jumbo row → the use chips).
Longest run with nothing new: ≤ 12 words.
Phone: FrameBar phone geometry (bar y 400–444, bytes y 466, brackets y 392 / 486); the jumbo row y 130–232; UseChips y
120–368 (the jumbo row has gone first).

### 18 · jumbo — Every hop must agree (`mtu-hops`, new; HopPath, PacketSum, CmdCard, np-1-7 StepList)
Set from frame 1: HopPath (imaging server, CoreSW, archive storage, links; names on; MTU tags OFF); the "plan · Lab 31" tag;
the dock chip stays.

b0 SAY: "Here's the catch with jumbo frames: every hop on the path must agree. A switch drops any frame bigger than its port's MTU, and it can't split a frame into smaller ones. Layer two has no way to fragment."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «catch» | the catch | a "catch" tag (amber) start (40, 340) | (24, 290) |
| «hop» | every hop | the three devices pulse left to right | = |
| «drops» | drops bigger frames | a ghost what-if: a long chip meets a "1500" gate glyph on CoreSW and stops (neutral: still a what-if) | = |
| «split» | can't split it | a ghost "split?" with a neutral ✕ | = |
| «fragment» | no fragmenting at layer 2 | a tag "layer 2: no fragmenting" (480, 340) (last word: pops whole) | (270, 290) |

b1 SAY: "So picture the imaging server and its archive both set to nine thousand, while CoreSW is still at one thousand five hundred. Think about it for a second: a normal ping, and a big file copy. Which one works?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «server» | the server at 9000 | MTU tag "MTU 9000" under the server | = |
| «archive» | the archive at 9000 | "MTU 9000" under the storage | = |
| «CoreSW» | CoreSW at 1500 | "MTU 1500" under CoreSW (amber, A4: the what-if hop) | = |
| «ping» | a normal ping | a small "ping" chip parks at the server | = |
| «copy» | a big file copy | a long "9,000-byte frame" chip parks behind it | = |
| «works» | which works? | a "?" between them (last word: pops whole) | = |
Also on the words: «Think→think1» the three MTU tags glow.

b2 SAY: "The ping works, because it's small enough to fit through. The big copy fails, because its full-size frames are dropped at CoreSW. Small things work and big transfers hang. If you guessed that, you've just diagnosed an MTU mismatch."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «ping» | the ping works | the ping chip travels to the storage and back ✓; the test row "ping ✓" (y 340) | (y 290) |
| «copy» | the copy fails | the long chip travels to CoreSW (0.8 s); test row "big copy ✕" | = |
| «hang» | big transfers hang | a progress bar stuck at 3% (amber) under the test row (480, 372) | (270, 316) |
| «diagnosed» | an MTU mismatch | a tag "MTU mismatch" (480, 400) | (270, 342) |
Also on the words: «dropped→drop2» the red ✕ lands at CoreSW (the «copy» event starts the long chip's run); «Small» the "ping ✓" glows.

b3 SAY: "Routers can fragment an oversized IPv4 packet, but modern systems often set don't fragment, so the packet gets dropped there too."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Routers» | routers can fragment | a small router glyph inset in the band (x 60–420, y 460–516) splitting a packet into two | lower band |
| «fragment#2→df3» | don't fragment | the packet gets a "DF" flag tag (amber) | = |
| «dropped» | dropped there too | the split ghost gets a neutral ✕ (DF forbids it by design) and the packet drops with a neutral ✕ | = |
| «too» | (beat end) | the inset fades (last word) | = |
Also on the words: «oversized» the packet chip widens.

b4 SAY: "The test is a ping that's too big for any one-thousand-five-hundred hop, and isn't allowed to fragment. On Windows that's ping minus f, minus l, eight thousand nine hundred seventy-two. Why that number? Because that's the data."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «test» | the test | the test row, MTU tags and the stuck bar fade; CmdCard (x 40–440, y 84–122) "ping -f -l 8972 <archive>" | (y 330–366) |
| «fragment» | not allowed to fragment | "-f" glows; tag "-f = don't fragment" centred (480, 330) (the centre is empty after «test») | lower band line 1 |
| «l» | minus l | "-l" glows; tag "-l = data size" (480, 356) | line 2 |
| «seventy-two» | 8,972 | "8972" glows | = |
| «data» | that's the data | PacketSum's data block draws "data · 8,972" (x 360–860) (last word: pops whole) | (x 228–516 phone widths) |
Also on the words: «hop» the ghost "1500" hop tag on CoreSW pulses.

Cue note: «l» is the letter "l" (normWord "l"); its first occurrence in this SAY is "minus l" (no other standalone "l").

b5 SAY: "Add the eight-byte ICMP header, and the twenty-byte IP header. Eight thousand nine hundred seventy-two, plus eight, plus twenty, makes exactly nine thousand: the jumbo MTU. If any hop is still at one thousand five hundred, this ping fails while a normal one works."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «ICMP» | 8-byte ICMP header | block "ICMP · 8" slides in left of the data | = |
| «IP» | 20-byte IP header | block "IP header · 20" slides in left of ICMP | = |
| «plus» | 8,972 + 8 | the bracket line starts "8,972 + 8" (480, 472) | (270, 490) |
| «twenty→tw5» | + 20 (the first "twenty" alone; "twenty-byte" is another word) | it appends " + 20" | = |
| «exactly» | = 9,000 | it appends " = 9,000" and the bracket closes over all three blocks | = |
| «MTU» | the jumbo MTU | a tag "= the jumbo MTU" after it | phone: line 2 (270, 514) |
| «fails» | fails if any hop is 1500 | a test pair under the CmdCard: "-l 8972 ✕ (a 1500 hop)" | = |
| «works» | a normal one works | "normal ping ✓" (last word: pops whole) | = |
Also on the words: «hop→hop5» CoreSW glows.

b6 SAY: "So Dana's plan for the archive, from Lab thirty-one: list every device on the path, the server's network card, every switch port and link in between, and the storage. Set all of them to nine thousand. Test with the big ping. And keep the storage traffic in its own VLAN, so jumbo frames never meet a device that can't take them."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «plan» | Dana's plan | PacketSum and the test pair fade to 0; StepList title "Jumbo plan" (x 100–860, y 300) | lower band (y 520–648) |
| «list» | list every device | step 1 "list every device on the path" | = |
| «card» | the server's network card | the server glows | = |
| «nine» | set all to 9,000 | step 2 "set every one to 9,000"; the three MTU tags type "9000" | = |
| «Test» | test with the big ping | step 3 "test: ping -f -l 8972" | = |
| «VLAN» | its own VLAN | step 4 "storage in its own VLAN" | = |
| «them#2→them6» | (beat end) | the StepList glows (last word) | = |
Also on the words: «switch» CoreSW glows; «storage» the storage glows (the «card» event glows the server only); «traffic→traf6» a small "storage VLAN" hull around the path.

b7 SAY: "One lab detail matters. CoreSW is a thirty-five sixty, and on it only the gigabit ports can run jumbo frames; its hundred-megabit ports stop at one thousand nine hundred ninety-eight. So the server and the archive go on gigabit ports. In the lab you'll check the MTU, one thousand five hundred today, and write that plan. Job four, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «detail» | one lab detail | a tag "Lab 31 · step 6" (end-anchored (920, 108)) | omitted |
| «sixty» | a 3560 | CoreSW's name retypes "CoreSW · 3560" | = |
| «gigabit» | gigabit ports only | CoreSW's links to the server and storage get "Gi" tags | = |
| «ninety-eight» | 10/100 stop at 1,998 | a tag "10/100 ports: max 1,998" under CoreSW (480, 320) | (270, 270) |
| «archive» | both on gigabit ports | the two links glow with ✓ | = |
| «check» | check the MTU | CmdCard retypes "show interfaces FastEthernet0/1 → MTU 1500 bytes" | phone two lines |
| «plan» | write the plan | the StepList glows | = |
| «done» | job four, done | DockChip retypes "Imaging archive ✓ · jumbo plan" (mark `done`; sfx chime on `done7`) | = |
Also on the words: «hundred-megabit→fe7» CoreSW's FastEthernet ports glow.

Motion: one main mover per beat (the what-if drop → the ping vs the copy → the DF inset → the command → the three blocks →
the plan → the gigabit detail). Longest run with nothing new: ≤ 12 words.
Phone: HopPath phone geometry (devices y 160, names y 198 / 220, MTU tags y 246, the test row y 290, CmdCard y 330–366,
PacketSum y 400–514, StepList y 520–648).

### 19 · symptoms — Symptom to setting (`ll-symptoms`, new; np-1-5 RowTable)
Set from frame 1: an empty RowTable (np-1-5) with faint headers "symptom → likely cause → fix" (desktop x 60–900, header y
110, rows y 160 / 220 / 280 / 340 / 400; phone: cards, two to a page, y 90–330 and 350–590). No dock chip (all four jobs
are done).

b0 SAY: "The exam asks this chapter as scenarios: here's a symptom, which setting fixes it? Here are today's four, plus one from last class."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «scenarios» | scenarios | the headers come to full | = |
| «symptom» | symptom → setting | the header "symptom" and "fix" glow | = |
| «four» | today's four | four dashed row slots | page 1: two card slots |
| «class» | one from last class | a fifth slot with a "Part 1" tag (last word: pops whole) | (on page 3) |

b1 SAY: "A second link between switches added no bandwidth: spanning tree is blocking it, so bundle the links with LACP. Slow transfers, with CRC errors on one end and late collisions on the other: a duplex mismatch."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «bandwidth» | second link, no bandwidth | row 1 symptom "2nd link added no bandwidth" | card 1 |
| «blocking» | STP blocking it | row 1 cause "spanning tree blocks it" | = |
| «LACP» | bundle with LACP | row 1 fix "LACP bundle" ✓ | = |
| «transfers» | slow, CRC + late collisions | row 2 symptom "slow · CRC + late collisions" | card 2 |
| «mismatch» | a duplex mismatch | row 2 cause "duplex mismatch"; fix "auto both, or same" (last word: pops whole) | = |
Also on the words: «CRC→crc1» and «late→late1» row 2's symptom text types in two parts.

b2 SAY: "The whole network floods and freezes right after a cable was added: a loop, with spanning tree off or its messages filtered. Pings work, but large transfers hang: an MTU mismatch, with jumbo frames on some hops only. And from last class: a native VLAN mismatch message means the trunk's two ends disagree on the untagged VLAN."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «freezes» | floods and freezes | row 3 symptom "floods + freezes after a new cable" | page 2, card 3 |
| «loop» | a loop | row 3 cause "loop: STP off / BPDUs filtered"; fix "STP on + BPDU guard" | = |
| «hang» | pings work, copies hang | row 4 symptom "pings OK, big transfers hang" | card 4 |
| «mismatch» | an MTU mismatch | row 4 cause "MTU mismatch" | = |
| «native» | native VLAN mismatch | row 5 symptom "native VLAN mismatch log" | page 3, card 5 |
| «untagged» | ends disagree | row 5 cause "trunk ends' native VLANs differ"; fix "match both ends" | = |
Also on the words: «Pings→pings2» row 4's slot glows; «hops» row 4's fix "same MTU every hop" types (moved from «mismatch»).

Motion: one row (or one card) per cue group. Longest run with nothing new: ≤ 12 words.
Phone: cards two to a page (np-1-7 LookAlikes `cards` paging: page [0, 2] → [2, 4] on «freezes» → [4, 5] on «native»), each
card three lines (symptom / cause / fix, 19 / 700, ≤ 34 characters a line).

### 20 · final — Dana's whiteboard, done (`ll-final`, new; Board21B WB_DECK_22B, np-1-7 LookAlikes)
Set from frame 1: the board with all four cards ticked (`done`), no answers yet.

b0 SAY: "Back to Dana's whiteboard. Why did an imaging cable block? Spanning tree broke the loop, and LACP put both cables to work as port channel one. The desk ports: PortFast to start at once, and BPDU guard to shut out switches. The slow PC: a duplex mismatch, fixed by letting both ends negotiate. And the archive: nine thousand on every hop, tested with the big ping."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Back» | back to the board | the board glows | = |
| «loop» | spanning tree broke the loop | card 1 glows | = |
| «one» | LACP, port channel one | card 1's answer types "LACP: Po1, nothing blocked" | two lines |
| «PortFast» | PortFast | card 2's answer starts "PortFast +" | = |
| «guard» | BPDU guard | … "BPDU guard" | = |
| «negotiate» | both ends negotiate | card 3's answer "duplex: auto on both ends" | two lines |
| «hop» | 9000 every hop | card 4's answer "9000 every hop," | = |
| «ping» | big ping test | … "big ping test" (last word: pops whole) | = |
Also on the words: «block→block0» card 1's "blocking" line pulses; «PC→pc0» card 3 glows; «mismatch→mm0» card 3's answer starts typing.

b1 SAY: "Five look-alikes cost the most points. Link aggregation uses every link as one; spanning tree blocks the extra ones. LACP is the open standard, active and passive; PAgP is Cisco's, desirable and auto. Classic spanning tree takes thirty to fifty seconds; rapid takes about one. There's one root port per switch, but one designated port per link. And the MTU, one thousand five hundred, is the payload; the frame is bigger."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «look-alikes» | five look-alikes | the board fades to 0; the heading "Look-alikes" types; LookAlikes `cards` desktop 2 columns × 3 rows (cards 420 × 60 at y 110 / 186 / 262) | `page` [0, 3] |
| «aggregation» | link aggregation ↔ STP | card 1 "link aggregation ↔ spanning tree" (sub "uses all links ↔ blocks extras") | = |
| «LACP» | LACP ↔ PAgP | card 2 "LACP ↔ PAgP" (sub "active/passive ↔ desirable/auto") | = |
| «Classic» | STP ↔ RSTP | card 3 "STP ↔ RSTP" (sub "30–50 s ↔ about 1 s") | = |
| «root» | root port ↔ designated | card 4 "root port ↔ designated port" (sub "one per switch ↔ one per link") | page turns to [3, 5] |
| «MTU» | MTU ↔ frame size | card 5 "MTU ↔ frame size" (sub "1,500 payload ↔ 1,518 / 1,522") | = |
| «bigger» | the frame is bigger | card 5 glows (last word) | = |
Also on the words: «blocks» card 1's right half types; «PAgP» card 2's right half; «rapid» card 3's right half;
«designated» card 4's right half; «payload» card 5's left half glows.

Motion: one card answer or one pair per cue. Longest run with nothing new: ≤ 12 words.
Phone: the board's answers ≤ 19 characters a line (WB_DECK_22B answers); the look-alikes as LookAlikes `cards`, two pages
(cards 1–3 at y 100 / 228 / 356, then 4–5 at y 100 / 228), titles 19 / 800, subs 19 / 700 ≤ 34 characters.

### 21 · next — The map, complete (`part-map` closing)
visual: as `map`, current 1, doneCues ['d1', 'd2', 'd3', 'd4', 'd5'] (item order), brightenCues { learn0: 0 }, chapterPill
{ text: 'Both classes ✓', cue: 'ch', at: [690, 420], pAt: [270, 596] } and tags [{ text: 'quiz → chapter done', cue:
'quiz0', at: [690, 456], pAt: [270, 632] }] (2.1 Part 2's as-built phone positions, under Part 1's compact card).

b0 SAY: "Here's the map, complete. Last class: VLANs, trunks and SVIs. Today: why loops are deadly, how spanning tree chooses, link aggregation, speed and duplex, and jumbo frames. That's both classes of chapter two point two. The quiz finishes it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «map→here» | the map, complete | the cards | = |
| «VLANs→learn0» | last class | Part 1's card brightens | = |
| «deadly→d1» | why loops are deadly | item 1 ticks | = |
| «chooses→d2» | how spanning tree chooses | item 2 ticks | = |
| «aggregation→d3» | link aggregation | item 3 ticks | = |
| «duplex→d4» | speed and duplex | item 4 ticks | = |
| «jumbo→d5» | jumbo frames | item 5 ticks | = |
| «classes→ch» | both classes | the "Both classes ✓" pill (sfx chime on `ch`) | (270, 596) |
| «quiz→quiz0» | the quiz finishes it | the tag "quiz → chapter done" | (270, 632) |

Motion: one tick per cue. Longest run with nothing new: 7 words.

### 22 · homework — Homework (`class-plan` homework)
rowCues ['p', 'l30', 'l31', 'quiz', 'next']; previewRows: true; pagesDesc [['Evening 1 · p7, 9, 10', 'p'], ['try the p10
tool', 'tool0'], ['Evening 2 · p8, 11', 'eight2'], ['Evening 3 · p12', 'twelve3']] (desktop one line ≈ 68 characters; phone
two lines "Evening 1 · p7, 9, 10 · try the p10 tool ·" / "Evening 2 · p8, 11 · Evening 3 · p12", ≤ 40 each); lineCues {
l30: { desc: 'd30', opens: 'o30' }, l31: { desc: 'd31', opens: 'o31' }, next: { desc: 'wireless4' } }; labDesc (this
scene's own, ≤ 30 characters): { 'ch2-2-two-switches-one-loop': 'Evening 1 · STP + LACP', 'ch2-2-switch-that-routes': 'Evening
2 · edge ports + MTU' }; rowDesc { l30: { d: 'Evening 1 · spanning tree + LACP · save a copy first' }, l31: { p: ['Lab 31:
A Switch That Routes', '~60 min · Evening 2 · edge + MTU'] }, quiz: { d: 'Evening 3 · on the chapter\'s last page', p:
['Evening 3 · last page of the chapter', '80% finishes the chapter'] }, next: { d: 'Wireless Devices and Technologies', p:
'Wireless' } }; sub { d: 'Before the next chapter · a little over 3 hours, 3 evenings', p: 'About 3 hours · 3 evenings' },
subCue 'evenings0'; footNote { d: 'Keep brightwater-2-2-core.pkt: chapter 2.3\'s Lab 33 opens it', p: ['Keep
brightwater-2-2-core.pkt:', 'chapter 2.3\'s Lab 33 opens it'], cue: 'keep', glowCue: 'open4' }; rowPulse { ten0: 'p',
copy1: 'l30', blocked1: 'l30', mismatch1: 'l30', half2: 'l31', guard2: 'l31', plan2: 'l31', twelve3: 'p', eighty3: 'quiz',
done3: 'quiz', there4: 'next', agg0: 'p', sw1: 'l30', root1: 'l30', rapid1: 'l30', chan1: 'l30', voice2: 'l31', rogue2:
'l31' }. Five rows: desktop rh 72 (y 116–476) + footNote y 500; phone 5 × 80 (y 118–518) +
footNote y 552 / 578.
Evenings (lab-number order; each reading on the evening of the lab that uses it; reading minutes = the page's words ÷ the
chapter's 6,110 × 95, Part 1's method): evening 1 = pages 7, 9, 10 (502 + 395 + 951 words ≈ 29 min) + Lab 30 (60) ≈ 89
min; evening 2 = pages 8 and 11 (495 + 356 ≈ 13 min) + Lab 31 (60) ≈ 73 min; evening 3 = page 12 (606 ≈ 9 min) + the quiz
(≈ 20) ≈ 29 min; total ≈ 191 min = "a little over three hours" (Part 1's estimate: ≈ 3 h 10 min).

b0 SAY: "That's today's class. Your homework is a little over three hours, so spread it over three evenings. Evening one: read pages seven, nine and ten, on link aggregation and spanning tree, and try the spanning tree tool on page ten."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows' frame (all at 35%) | = |
| «homework→homework0» | the homework | the header sub pulses | = |
| «evenings→evenings0» | three evenings | the sub "a little over 3 hours, 3 evenings" | "About 3 hours · 3 evenings" |
| «seven→p» | pages seven, nine, ten | the pages row lights, "Evening 1 · p7, 9, 10" | = |
| «tool→tool0» | the page-ten tool | "· try the p10 tool" types | = |
| «ten#2→ten0» | (page ten) | the pages row glows (last word: pulse only) | = |
Also on the words: «aggregation→agg0» the pages row pulses (rowPulse).

b1 SAY: "Then Lab thirty, Two Switches, One Loop, about sixty minutes, the same evening. It opens the file Lab twenty-nine saved, and its first step saves a copy under a new name. You'll add BldgSW2 with two cables, find the blocked port, make BldgSW the root, time classic against rapid recovery, bundle the cables into port channel one, and cause one native VLAN mismatch on purpose."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty→l30» | Lab thirty | the Lab 30 row | = |
| «sixty→d30» | about sixty minutes | "~60 min · Evening 1 · spanning tree + LACP · save a copy first" | "~60 min · Evening 1 · STP + LACP" |
| «opens→o30» | opens Lab 29's file | "opens brightwater-2-2-vlans.pkt" | = |
| «copy→copy1» | saves a copy | the row pulses | = |
| «blocked→blocked1» | find the blocked port | the row pulses | = |
| «mismatch→mismatch1» | a native VLAN mismatch | the row glows | = |
Also on the words: «BldgSW2→sw1» the Lab 30 row pulses; «root→root1», «rapid→rapid1», «channel→chan1» it pulses again (rowPulse).

b2 SAY: "Evening two: pages eight and eleven, on speed and duplex and on MTU. Then Lab thirty-one, about sixty minutes, in a new file for headquarters' new core switch. Its first half is last class's SVIs and voice VLAN. Then today's: shut out a rogue switch with BPDU guard, read speed and duplex, and write the jumbo plan."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eight→eight2» | pages eight and eleven | "· Evening 2 · p8, 11" types; the pages row pulses | = |
| «thirty-one→l31» | Lab thirty-one | the Lab 31 row | phone rowDesc (two lines) |
| «sixty→d31» | about sixty minutes | "~60 min · Evening 2 · edge ports + MTU" | (in the rowDesc) |
| «new→o31» | a new file | "new file" types | = |
| «half→half2» | first half = Part 1 | the row pulses; a small "Part 1" tag on the row's right (desktop only) | = (pulse) |
| «guard→guard2» | BPDU guard | the row pulses | = |
| «plan→plan2» | the jumbo plan | the row glows | = |
Also on the words: «voice→voice2», «rogue→rogue2» the Lab 31 row pulses (rowPulse).

b3 SAY: "Evening three: page twelve, the chapter's quick reference and look-alikes, then the chapter quiz. Score eighty percent, and chapter two point two is done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twelve→twelve3» | page twelve | "· Evening 3 · p12" types and the pages row pulses | = |
| «quiz→quiz» | the chapter quiz | the quiz row lights "Evening 3 · on the chapter's last page" | two lines |
| «eighty→eighty3» | eighty percent | "80% finishes the chapter" pulses | = |
| «done→done3» | the chapter is done | the quiz row glows | = |

b4 SAY: "Keep the file Lab thirty-one saves: chapter two point three's labs open it. Next class is chapter two point three: wireless, from bands and channels to locking Wi-Fi down. I'll see you there."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Keep→keep» | keep the file | the footNote types | two lines |
| «open→open4» | 2.3's labs open it | the footNote glows | = |
| «Next→next» | next class: 2.3 | the "Next class: chapter 2.3" row | = |
| «wireless→wireless4» | wireless | its description "Wireless Devices and Technologies" types | "Wireless" |
| «there→there4» | see you there | the row glows once | = |

Motion: one row and its lines at a time. Longest run with nothing new: ≤ 12 words.
Phone: rows 80 tall; lab rows two lines (Lab 30 "~60 min · Evening 1 · STP + LACP" 32 characters / "opens brightwater-2-2-vlans.pkt"
31; Lab 31 its rowDesc); the pages description two lines (≤ 40 each); the footNote under the last row.

---

## Class plan rows
Learning path (Part 1's shared decision; its file holds the one PATHS block and both files use it as is): video 1 → pages
1–6 → Lab 29 → **video 2** → pages 7–12 → Lab 30 → Lab 31 → quiz. 2.1's shape, already supported by `classPlan()`:
```
'2.2': [
  { kind: 'video', part: 1 },
  { kind: 'pages', from: 1, to: 6 },
  { kind: 'labs', ids: ['ch2-2-vlans-done-properly'] },
  { kind: 'video', part: 2 },
  { kind: 'pages', from: 7, to: 12 },
  { kind: 'labs', ids: ['ch2-2-two-switches-one-loop', 'ch2-2-switch-that-routes'] },
  { kind: 'quiz' },
],
```
- **Intro (plan):** Part 1's 8 rows with `previewRows` and `LAB_DESC_2_2`: "Class: video part 1" ✓ → "Read pages 1–6" ✓ → Lab 29
  ✓ (rows 1–3 tick on «one», «six», «twenty-nine») → today's video "Class: video part 2" (phone sub `videoShort` "Links and
  loops") → "Read pages 7–12" (description "aggregation · duplex · spanning tree · MTU · reference", phone "p7 LAG · p8
  duplex · p9–10 STP · p11–12") → Lab 30 ("~60 min · Spanning tree + LACP" + "opens brightwater-2-2-vlans.pkt") → Lab 31
  ("~60 min · L3 switch + phone + PortFast" + "new file") → "Chapter quiz" ("80% finishes the chapter"). Heights per R2.
  No chain arrows (Lab 30 opens Lab 29's file, which the narration says: "opens the file you saved in Lab twenty-nine";
  Lab 31 is a new file).
- **Homework (homework):** pages 7–12 (pagesDesc "Evening 1 · p7, 9, 10 · try the p10 tool · Evening 2 · p8, 11 · Evening 3
  · p12") → **Lab 30** (~60 min, **evening 1**, opens **brightwater-2-2-vlans.pkt** (Lab 29's save), its step 1 saves a copy
  as brightwater-2-2-loop.pkt, which no later lab opens) → **Lab 31** (~60 min, **evening 2**, a **new file** saved as
  **brightwater-2-2-core.pkt**, which chapter 2.3's **Lab 33** opens; its first half is Part 1's SVIs and voice VLAN) → quiz
  (**evening 3**, "on the chapter's last page", 80%) → **Next class: chapter 2.3 "Wireless Devices and Technologies"**. Sub
  "Before the next chapter · a little over 3 hours, 3 evenings" (phone "About 3 hours · 3 evenings"). Evening 1 ≈ 89 min,
  evening 2 ≈ 73 min, evening 3 ≈ 29 min; total ≈ 191 min. Lab-number order; every lab after the pages it needs; each
  reading on the evening of the lab that uses it (the 1.8 round-1 rule). footNote "Keep brightwater-2-2-core.pkt: chapter
  2.3's Lab 33 opens it" (Part 1's suggestion; the phone's first line, "Keep brightwater-2-2-core.pkt:", 30 characters).
- **Lab pointers inside class** (short; the lab explains its own output; only the commands listed in Goals are shown):
  Lab 30 at bridge-id b5 (step 2: both show 32798), imaging b1 (step 3: the priority command), imaging b6 (steps 2–3: Root
  FWD / Altn BLK), rstp b2 and b4 (step 4: the ping -t timing, rapid-pvst on both switches), lacp b6 (step 5: channel-group,
  Po1(SU), (P)); Lab 31 at edge b2 and b4 (step 4: Fa0/1–4, RogueSW, err-disabled), duplex b4 (step 5: a-full / a-100),
  jumbo b6–b7 (step 6: the plan, the 3560's gigabit-only jumbo frames, MTU 1500). Lab 30 step 6 (the native VLAN mismatch)
  is named in the homework only (Part 1 taught it).
- labDesc (plan): Part 1's `LAB_DESC_2_2`, Lab 30 'Spanning tree + LACP' · Lab 31 'L3 switch + phone + PortFast'; homework's
  own: 'Evening 1 · STP + LACP' · 'Evening 2 · edge ports + MTU'.

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
Each carries a `predict` object in the lesson file (the 2.1 lessons' pattern), used only when the learner turns pauses on.
- **G1** slow-link b1 → b2 (≈ 11 min): "Which port is SW3's root port now? Add up both of its paths before you answer." →
  "Straight to SW1 costs nineteen. Through SW2 costs four plus four, eight… If you added both paths before deciding, that's
  exactly the method." `predict: { id: 'g1-slow-link', q: 'SW1–SW3 is now 100 Mbps (cost 19). Which port is SW3\'s root
  port?', options: ['The port toward SW1 (one hop)', 'The port toward SW2 (4 + 4 = 8)', 'Both, sharing the traffic'], answer:
  1, reveal: 'Through SW2 costs 4 + 4 = 8, cheaper than 19 straight to SW1.' }` (the series plan's "Who blocks?" moment; the
  compare drill; quiz Q15).
- **G2** mismatch b4 → b5 (≈ 22 min): "Those cut-off frames land on the switch. What does the switch's end count?" → "CRC
  errors… If you thought of the checksum, you're reading the evidence the right way." `predict: { id: 'g2-duplex', q: 'Cut-off
  frames from the half-duplex PC reach the full-duplex switch port. What does the switch count?', options: ['Late
  collisions', 'CRC errors (and runts)', 'Nothing: the frames are fine'], answer: 1, reveal: 'A cut-off frame fails its FCS
  checksum, so the full-duplex end counts CRC errors; fragments under 64 bytes are runts.' }` (the series plan's ~5 min
  predict, moved to where it's taught; check speed-duplex 1; pretest 5).
- **G3** jumbo b1 → b2 (≈ 26 min): "A normal ping, and a big file copy. Which one works?" → "The ping works… If you guessed that,
  you've just diagnosed an MTU mismatch." `predict: { id: 'g3-mtu', q: 'Server and archive at MTU 9000, CoreSW still at
  1500. Which works?', options: ['Both work: CoreSW fragments the big frames', 'The ping works; the big copy hangs', 'Neither
  works'], answer: 1, reveal: 'Small packets fit through a 1500 hop; full-size jumbo frames are dropped there, and a switch
  can\'t fragment.' }` (the series plan's ~14 min predict; check mtu 1).
- The cold open's question ("why the switches blocked that port on purpose… you'll know exactly why") is the HOOK, not a
  fourth predict: open b3 names the wrong instinct, and imaging b5 answers it on screen ("That's the idle cable from the
  start of class") ≈ 13 min later, lacp b7 fixes it ("Job one, done", chime). lacp b4's "if both ends are passive… the
  bundle never forms" is a stated trap, not a guess.
- Three praise lines, each naming a different method (add both paths before deciding; read the evidence from the checksum;
  diagnose from "small works, big fails").
- Check-ins before big steps: loop b0 ("Let's start with why that port blocks"), bridge-id b2 ("Now the part people find
  strange"), election b0 ("Let's walk the four steps"), election b1 ("First, how do the switches even agree?"), imaging b0
  ("Back to the imaging room, with real numbers"), hashing b0 ("Now, how does a bundle share the traffic?"), jumbo b0
  ("Here's the catch"). Half-time line: lacp b0 (55% of the words, at the spanning tree → link aggregation boundary).
  Normalising line: slow-link b4 ("And if that took you two passes, that's normal").
- Teacher voice, first person to one learner: open b3 ("Most people's first guess… It's neither"), slow-link b1 ("So here's my
  question for you"), mismatch b4 ("Here's my question"), jumbo b1 ("Think about it for a second"), homework b4 ("I'll see you
  there"). Mix-ups and wrong instincts named FIRST: open b3 (a bad cable / dead port), stp b1 (blocked ≠ shut down), bridge-id
  b2 (the VLAN inside the priority), election b5 (short vs long costs), imaging b0 (the root is random until you set it),
  rstp b2 (thirty, up to fifty), edge b1 (never on a switch port), lacp b0 (more cables won't help), lacp b4 (passive +
  passive), hashing b0 (frames aren't split) and b4 (2 × 1 Gbps ≠ 2 Gbps for one transfer), mismatch b1 (the auto end
  guesses half), mtu b2 (MTU ≠ frame size), jumbo b0 (switches can't fragment), final b1 (five look-alikes).
- What to memorize, with an aid: the four steps (StepsRail, the election pin), the cost table ("cost depends on speed":
  faster is cheaper), "one root port per switch, one designated port per link" (final b1), "late collisions on the half
  side, CRC errors on the full side" (mismatch b7 + pin), "the MTU is the payload" (mtu b2), "8,972 + 8 + 20 = 9,000" (jumbo
  b5). What can wait, said aloud: MSTP's details ("For the exam, the names are enough", rstp b5), the long-method costs
  (election b5), why 1000BASE-T needs autonegotiation beyond "the timing signal" (duplex b3).

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz or the page checks; numbers checked)
Answer letters spread over A–D (B, C, A, D, B).
1. "Two switches run VLAN 1. SW-A has priority 32769 and MAC 0000.0c11.1111; SW-B has priority 28673 and MAC
   0000.0c99.9999. Which is the root bridge?" A: SW-A, the lower MAC · **B: SW-B, the lower priority** (28672 + 1; priority
   is compared before the MAC) · C: neither, they tie · D: whichever booted first. (rewatch: bridge-id)
2. "SW3 can reach the root directly over a 10 Mbps link, or through SW2 over two 1 Gbps links. Which is SW3's root port?"
   A: the direct port, because it's one hop · B: both, sharing the load · **C: the port toward SW2 (4 + 4 = 8 beats 100)** · D:
   neither: both block. (rewatch: slow-link)
3. "One end of a new port channel is set to LACP passive. What must the other end be for the bundle to form?" **A: active**
   · B: passive · C: desirable · D: auto. (rewatch: lacp)
4. "A switch port's counters show late collisions, and the PC on it reports CRC errors. Which end is running half duplex?"
   A: the PC · B: both · C: neither: it's a cable fault · **D: the switch port** (late collisions are counted on the half
   side; the inverse of the video's example, which checks the rule, not the story). (rewatch: mismatch)
5. "Why does the jumbo-frame test use ping -f -l 8972?" A: 8,972 is the largest standard frame · **B: 8,972 bytes of data +
   8 (ICMP) + 20 (IP) = 9,000, the jumbo MTU** · C: -l sets the PC's MTU · D: 8,972 leaves room for an 802.1Q tag.
   (rewatch: jumbo)

## Lessons applied (docs/video-review-panel.md through "Chapter 2.1 (Phase 228)", up front)
| Finding | How this plan handles it |
|---|---|
| **2.1: the picture lagging the narration** (a stale route card, a chip keeping its old address) | A reset table for every example change (For the build 6): election → slow-link (every role except SW1's cleared on «change»), bridge-id's ladder vs the sum, imaging (StepsRail back to dashed, roles cleared), hashing (each input chip retyped on its word, the fat train cleared before the meters), mismatch (the switch end renamed "old switch port" in the Set, never carrying CoreSW's a-full), jumbo (the what-if MTU tags cleared on «test», re-set to 9000 on «nine») |
| **2.1: story clashes with the labs** | Every Brightwater number is Lab 30's or Lab 31's (Addresses and names): Fa0/23 / Fa0/24, FastEthernet = cost 19, 32798 → 4126, Fa0/23 root / Fa0/24 Altn BLK via the root side's port ID, ImagingPC → LabPC ping, rapid-pvst on both switches, Po1(SU) / (P), CoreSW Fa0/1–4, RogueSW on Fa0/4 by crossover, a-full / a-100, MTU 1500, gigabit-only jumbo on the 3560-24PS (1998 on 10/100). The cold open never names the blocking END (Lab 30 step 2: either switch may be root) |
| **2.1: phone notes for every beat** | Every beat's table has a phone column; every scene has a Phone line; the three new geometries (SwitchPair R4, ElectionTri, StpClock) are specified for 540 × 675 with label lanes, not squeezed desktop layouts |
| **2.1: no text-only beats where a picture was promised** | The loop is copies orbiting a real pair; the election is the triangle with traces and sums; the city analogy is drawn (CityTree); recovery is a timeline with ping rows; hashing is bits into a box and chips on cables; duplex is lanes and a collision; the MTU is a to-scale bar; the only tables are the cost table, the LACP / PAgP / on table and the symptoms table, each one the narration calls a table or a list of scenarios |
| **2.1: a new fact in a recap** | final b0–b1 and symptoms repeat only what scenes taught (symptoms b2's native VLAN line is Part 1's, said as "from last class") |
| **2.1: subtitles** | Every SAY run through the real `phraseChunks(say, 8, 72, 40)` and `keepNumbersTogether`: 0 blocks over 38 characters, longest phone phrase 71 characters; labels keep their numbers ("port twenty-three", "VLAN thirty", "priority four thousand ninety-six") |
| **1.8: order of operations stated loosely** | The election in its strict order (root → root ports → designated → block, with "every root port is designated" stated before the designated step); the tie-breaks in order (cost → neighbour's bridge ID → neighbour's port ID; designated: cost → bridge ID); 802.1D states in order with their times; the mismatch in order (forced end stops negotiating → the auto end senses speed → guesses half → collision → stop → resend → CRC on the other end) |
| **1.6: a count never worked out on screen** | Every number is drawn as it's spoken: 32768 + 30 = 32798, 4096 + 30 = 4126, the four place values, 4 vs 4 + 4 = 8, 19 vs 8, 19 = 19 → port ID, 2 copies → 4 → 6, 2 × 100 = 200, 14 + 1,500 + 4 = 1,518, + 4 = 1,522, 9,000 = 6 × 1,500 (to scale), 8,972 + 8 + 20 = 9,000 |
| **1.6: "N blocked" vs the drawing** | Exactly one blocked port in each picture (the pair, both triangles), drawn where the rules put it; the open's "one of the four ports" is drawn at the link, not at an end |
| **1.5 / 1.4: pictures that turn back into text; a payoff as a typed card** | The payoff (lacp b7) is the hull, nothing blocked and both cables carrying chips, not a card; the CLI cards only show what the lab will print and are never the main mover for more than one beat |
| **1.4: a story chip inviting the wrong answer** | No dock chip during the election (the StepsRail owns the top lane), none in symptoms / final; each job's chip changes to "✓ …" only after the narration says "done" |
| **1.4: labels on borders / chips over labels** | SwitchPair's label lanes (R4) keep every port name, role and cost off the links on desktop; ElectionTri's pills are opaque and spaced (checked against the cost circles and icons); every lower band holds ≤ 2 things |
| **1.5: red for success / a word with two meanings** | A4 lists every red; "port" = a switch port only in this part (no TCP/UDP ports are mentioned); "root" is always "root bridge" or "root port", never alone on screen; "cable one / two" = Fa0/23 / Fa0/24 only in hashing |
| **1.7: stale state; exam traps worded loosely** | Reset table (For the build 6); "lower is better, all the way through"; "a blocked port stays connected, forwards no user frames"; "never on a port to another switch"; "at least one end must be active"; "never two gigabits to one transfer"; "the MTU is the payload, not the whole frame"; "a switch can't split a frame" |
| **1.3: terms before they're taught** | BPDU (stp b2) before the election uses it; bridge ID (bridge-id b0) before "lowest bridge ID"; root port / designated (election b4 / b6) before imaging; alternate (election b8) before Lab 30's "Altn"; edge port (edge b1); autonegotiation (duplex b2) before the mismatch; FCS recalled from Part 1 / 1.1 (mismatch b5 says "a checksum") |
| **1.3: lab detail delivered in class** | Only the commands the quiz or a lab readback needs (Goals); no `interface range`, no trunk lines on the port channel, no `system mtu` commands |
| **1.4: a long homework not split** | A little over three hours over three evenings, lab-number order |
| **1.4: a title card reusing a lab's name** | "Links and Loops" (Lab 30 is "Two Switches, One Loop") |
| **1.8: phone names for every icon** | A5: every device named on phones; two-word names wrap |
| **1.7: a forward reference left hanging** | The open's "why" is answered at imaging b5 (≈ 13 min), the fix at lacp b7; "you'll fix it for Brightwater in a few minutes" (bridge-id b6) pays off at imaging b1 (≈ 4 min) |

## Motion plan check (counted, not estimated)
Method: scratchpad p22b/plancheck.mjs run on this file under `node --import ./scripts/lesson-qa/register.mjs` (so it uses
the app's own `normWord`, `phraseChunks` and `keepNumbersTogether`): every cue word found in its beat's SAY at the stated
occurrence; duplicate keys per scene (default key = word + beat); the longest run of spoken words with no new event across
each scene (beat tails joined to the next beat's head; a pin is its own still card; a scene's set counts as its first
event); phone subtitle blocks. Target **≤ 12 spoken words between events** (≈ 4.7 s at 152 wpm, under the 6 s stillness
gate). **Result (v1): every cue word found, 0 duplicate keys, longest run ≤ 12 in every scene, 0 phone blocks over 38
characters (longest phone phrase 71 characters), 4,639 words, 127 beats, 22 scenes, 4 narrated pins.** The first count
found 60 runs of 13–25 words; 13 were cues landing on an EARLIER occurrence of their word (e.g. «tree» on "Spanning tree",
«one» on "dot one D", «thirty» missing "thirty's"), fixed with «word#n»; the rest got their own events ("Also on the words"
lines).

| scene | words | longest run | scene | words | longest run |
|---|---|---|---|---|---|
| open | 236 | 12 | lacp | 262 | 12 |
| title | 8 | 6 | hashing | 314 | 12 |
| map | 59 | 12 | duplex | 202 | 12 |
| plan | 127 | 11 | mismatch | 296 | 12 |
| loop | 271 | 12 | mtu | 181 | 11 |
| stp | 213 | 11 | jumbo | 339 | 12 |
| bridge-id | 252 | 11 | symptoms | 116 | 12 |
| election | 375 | 12 | final | 137 | 11 |
| slow-link | 201 | 12 | next | 39 | 8 |
| imaging | 269 | 11 | homework | 219 | 12 |
| rstp | 248 | 12 | | | |
| edge | 275 | 12 | **total** | **4,639** | |

Continuous motion that also covers runs (not counted, not relied on): the storm's orbiting copies (loop b3–b5), the BPDU
pulses (stp b2), the StpClock bands growing (rstp b1), the 30-second timer (edge b0), conversation chips looping (hashing
b2), the class-plan moving bar. One main mover per beat; every transition dissolves; no camera moves; no teacher marks.

## Pronunciation watch-list (this part's words, in context; Part 1's file holds the chapter list)
Phonemize every entry IN ITS SENTENCE before recording (generate.py's Tokenizer); add SPOKEN fixes only where the reading is
wrong. Subtitles keep the SAY form. Part 1's list already covers 802.1D / 802.1w / 802.3ad / 802.1AX (SAY spells them "eight
oh two dot one D" etc.), BldgSW / BldgSW2 → "building switch (two)", CoreSW → "core switch", StaffPC2, ExamPC2, LobbyPC,
ImagingPC, LabPC, LACP, BPDUs, VLAN(s), MAC, ARP, DHCP, CDP.
- **Acronyms (R9 asks Part 1 to add the shared ones to the chapter list):** STP → "S T P"; RSTP → "R S T P"; **PVST+** →
  "P V S T plus" (the "+" must be read; subtitle keeps "PVST+"); "Rapid PVST+"; MSTP → "M S T P"; **PAgP** → "pag P" (Cisco's
  own reading; check it isn't "P A G P" or "page P"); LAG → "lag"; NIC → "nick"; MTU → "M T U"; CRC → "C R C"; FCS → "F C S";
  TTL → "T T L"; ICMP → "I C M P"; IPv4 (existing); **IEEE** → "I triple E"; **iSCSI** → "eye scuzzy"; NFS → "N F S"; SAN →
  "san"; NAS → "nas"; VXLAN → check 1.8's existing reading ("V X LAN"); BPDU (singular) → "B P D U".
- **Letters as names (the existing "letter A → eh" rule applies):** "a little a in front of both: the a means
  autonegotiated" (duplex b4) → SPOKEN "a little eh in front of both: the eh means" (only these two; every other "a" is the
  article); "three A D", "one A X" (lacp b3: check "A" reads "eh"); "dot one w" (rstp b3: the letter "double-u"), "dot one
  s" (rstp b5: the letter "ess", not a plural); "P O one" (lacp b1); "S U" (lacp b6: must not read "sue"); "flagged P"
  (lacp b6); "minus f, minus l" (jumbo b4: the letters "eff", "ell").
- **Names:** SW1 / SW2 / SW3 and SW1's / SW2's / SW3's → "S W one" … "S W one's" (check the possessive); RogueSW → "rogue
  switch"; PortFast → "port fast"; EtherChannel → "ether channel"; Packet Tracer; Dana's; Cisco's.
- **Commands and IOS words:** "show spanning-tree vlan thirty" → "show spanning tree vee-lan thirty"; "spanning-tree mode
  rapid-pvst" → "spanning tree mode rapid P V S T"; "channel-group one, mode active"; "Show etherchannel summary"; "show
  interfaces status"; **err-disabled** / **err-disables** → "error disabled" / "error disables" (check the hyphen); "no
  shutdown"; "one thousand BASE-T" → "one thousand base T".
- **Numbers:** "thirty-two thousand, seven hundred sixty-eight"; "… sixty-nine"; "… ninety-eight"; "sixteen thousand, three
  hundred eighty-four"; "eight thousand, one hundred ninety-two"; "four thousand ninety-six"; "four thousand one hundred
  twenty-six"; "eight thousand nine hundred seventy-two"; "one thousand nine hundred ninety-eight"; "one thousand five
  hundred eighteen / twenty-two"; "one-thousand-five-hundred hop" (jumbo b4: check the hyphens read as spaces); "thirty-five
  sixty" (jumbo b7: a model number, check it isn't "thirty-five, sixty"); "two hundred megabits"; "one-gigabit".
- **Words:** headquarters, headquarters' (open b4, plan b2, homework b2), renovation, neighbour, neighbourhood, barricades, loop-free, autonegotiation, autonegotiated, negotiate, desirable, miscabled,
  oversized, fragment, behaviour, favourite, mid-frame, cut-off, hundred-megabit, fourteen-byte, eight-byte, twenty-byte,
  four-byte, half-time ("halfway"), redundancy, redundant.

## Component changes (shared code)
- **Part 1's np-2-2.js drawings get this part's [P2] extensions** (R4 SwitchPair `links: 2`, `t24`, `roles`, `ports`,
  `cost`, `bundle`, `flows`, `copies`, `stub`, `mini`; R5 CoreMap `jack4`, `fa4` + `cross`, `rogue`, `errdisabled`,
  `timers`; R6 FrameBar `mtuBracket`, `totalBracket`, `jumboRow`), all default-off so Part 1's frames are unchanged; lint
  each drawing alone in Part 1's states AND this part's before the scene files are built.
- **Nothing in teach.js** is planned to change: `part-map` (two parts, `recap`, `doneCues`, `chapterPill`, `tags`,
  `brightenCues`), `class-plan` (previewRows, heights, lineCues, labDesc, rowDesc incl. phone arrays, subCues, videoShort,
  pagesDesc, rowPulse, footNote), `title-icons`. CHECK at build (For the build 3): Lab 31's long row label on phones.
- Reused unchanged: np-2-1c `Board21B` (with the new deck) and RulesRail's chip code (copied into StepsRail); np-2-1a
  `CmdCard`; np-2-1 `CostCircle`, `BadgePill`; np-1-5 `DockChip`, `RowTable`; np-1-7 `LookAlikes`, `StepList`; np-1-8
  `WrapBar` (UseChips' overlay); np-1-6 `Dev`, `Link`, `Hull`, `Lt`; np-1-2 `Glyph` (`p2p`, `stop`, `twist`, `disks`, `vm`,
  `router`); KIT `Chip`, `Burst`, `XBadge`, `Check`, `Pill`. CHECK at build: Glyph has `p2p`, `stop`, `twist`, `disks`, `vm`
  (all in np-1-2's list today).

## New components (build risk and what each reuses)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| SwitchPair [P2] (R4) | open, loop, stp, imaging, lacp, hashing; `mini` in rstp | **High**: three lanes, two links, roles and costs taking turns on phones | Part 1's SwitchPair; np-1-6 Dev / Link / Hull; lint every role combination (Lab 30 step 2 and step 3 states, Po1) on both layouts |
| ElectionTri | election, slow-link | **High**: 6 pills, 3 cost circles, traces, IDs | np-1-6 `LoopTri` / `loopGeo` (the triangle geometry and link helpers); np-2-1 CostCircle, BadgePill; verify the roles against GuideDiagram `stpElect` in a unit check (For the build 5) |
| StepsRail | bridge-id, election, slow-link, imaging | Low | np-2-1c RulesRail's chip code (four chips; 2 × 2 on phones) |
| BridgeIdBar + PriorityLadder | bridge-id | Medium | np-1-7 BitCells' look, BlockLine's axis |
| CityTree | stp | Medium | np-1-6 `ShapeNet` style; barricade glyph new (a striped bar) |
| WallLoop | loop, edge | Low | np-1-6 Dev / Link; the jack is a small rect glyph |
| MacCard, TtlCards, LogLine, RuleList | loop, edge, hashing | Low | np-1-7 AddressCard look |
| StpClock | rstp | Medium-high: two bands, two ping rows, a growing timeline tied to cues | np-2-1e HsrpTimeline's axis and ping row (copy the code); lint at 0, 15, 30 and 50 s on both layouts |
| ModeGrid | lacp | Low | np-1-5 RowTable cells |
| HashBox, SpeedMeters | hashing | Medium | KIT Chip / Arrow; meters as plain rects |
| DuplexLink + CounterCards | duplex, mismatch | **High** on phones (vertical lanes, tags right of icons) | np-1-5 `PairRun` (two lanes) for the lane look; KIT Burst |
| UseChips | mtu | Low | np-1-2 Glyph, np-1-8 WrapBar |
| HopPath + PacketSum | jumbo | Medium | np-1-6 Dev / Link; np-1-8 WrapBar blocks for PacketSum |
| WB_DECK_22B | open, final | Low | np-2-1c Board21B |

## Shared requests to Part 1 (all default-off; ALL ADOPTED in Part 1's v1.1, its "Notes for Part 2")
- **R1 — map item order.** `CHAPTER_2_2_MAP.parts[1].items` in teaching order: `['Why loops are deadly', 'How spanning tree
  chooses', 'Link aggregation', 'Speed and duplex', 'MTU and jumbo frames']` (the same five texts). Part 1's map b0
  `peekItemCues[1]` and next1 b1 `nextItemCues` re-ordered to item order (its peek words «deadly», «chooses», «bundling»,
  «duplex», «frames» are unchanged).
- **R2 — Part 2's intro heights** `{ d: [38, 38, 38, 49.5, 66, 58, 58, 49.5], p: [54, 54, 76, 58, 62, 84, 84, 50] }` (2.1 Part
  2 as built after its panel), not the shared default, because this intro lights two lab rows with two lines each and the
  moving bar must run under them. Part 1's own intro may keep its heights.
- **R3 — interfaces in SAY:** after a port's full name once in a scene, "port twenty-three" (A3). Add to the shared
  "Spoken-number and vocabulary conventions".
- **R4 / R5 / R6 — SwitchPair, CoreMap, FrameBar [P2] specs** as given in "Shared drawings: Part 2's extensions", copied into
  Part 1's one spec. Note R4 passes its own positions (BldgSW (220, 210), BldgSW2 (740, 210)) to make room for the label
  lanes; Part 1's single-link frames keep (260, 210) / (700, 210).
- **R7 — Scenes → files:** add the row "np-2-2e.js · 2 · duplex, mismatch, mtu, jumbo, symptoms, final" and set c / d to this
  file's split (c: open, loop, stp, bridge-id, election, slow-link; d: imaging, rstp, edge, lacp, hashing). LessonPlayer.js
  imports np-2-2a … np-2-2e.
- **R8 — the alignment list:** append this part's items to Part 1's ONE list (Part 1 v1.1 numbers them 13–18).
- **R9 — the chapter pronunciation list:** add STP, RSTP, PVST+, MSTP, PAgP, MTU, CRC, FCS, IEEE, err-disabled (both parts
  may say them; Part 1's FrameBar uses FCS).

## Chapter and lab alignment (Part 2's items, appended to Part 1's ONE list as items 13–18)
Nothing here is applied by this plan (the brief: point them out, don't fix the chapter or labs), and no item is MUST: the
video is written to work with the files as they are. Part 1's items 1–12 stand (12 = Lab 31's colon-less title, found by this part's plan b2); item 1 (three North clinics) is resolved
by the coordinator's lab fix (commit 24f8549): this part calls CoreSW's site "headquarters" (open b4's file tag, plan b2,
edge b0, duplex, homework b2) and never says "North" or the three-clinic router name "HQ".
13. **Page 9's storm step 3 overstates the two-switch case** (ch-2-2.js line 238). With two switches joined by two links
    (the page's own example), each switch has only two looped ports, so the two copies circle forever and every NEW
    broadcast adds two more; copies multiply only where a switch has three or more looped ports. "Copies multiply with
    every pass" is what an SME would flag. The video says it precisely (loop b4). Suggested edit: `old` `Switch A floods
    those again. Copies multiply with every pass: a **[[broadcast-storm|broadcast storm]]**.` → `new` `Switch A floods those
    again, so both copies circle forever, and every new broadcast adds two more that never die. Where a switch has three or
    more looped links, copies also multiply at every pass. The result is a **[[broadcast-storm|broadcast storm]]**.`
14. **Page 9's "Switches run it by exchanging BPDUs every 2 seconds"** (line 253) is a fair simplification (in classic 802.1D
    the root originates hellos every 2 s and the others relay them; with RSTP every switch sends its own). The video uses
    the same simplification ("the switches swap small messages… every two seconds", stp b2). No edit; noted for the SME.
15. **Lab 30's two links are FastEthernet (cost 19), page 7 and the compare drill use 1 Gbps links.** Not a conflict, but a
    learner who takes the page's numbers into the lab will expect cost 4. The video gives Lab 30's real numbers (imaging
    b3: "Fast Ethernet, a hundred megabits each, so each costs nineteen") and calls 2 × 1 Gbps "the exam's version"
    (hashing b4). Optional Lab 30 step 3 `verify` addition: "(Both links are FastEthernet, cost 19 each, so the tie is
    broken by the root's port ID.)"
16. **Lab 30 step 2: which switch is root before step 3 depends on Packet Tracer's MACs**, so the blocked port can be on
    either switch. The cold open draws the block at the link's middle and imaging b0 says "in your lab it could be either
    one". No edit.
17. **Page 11's jumbo plan says "set MTU 9000 on … every switch port"** (line 316), while Lab 31 step 6 notes that on a
    Catalyst it's the system MTU (`system mtu jumbo 9000`, effective after a reload) and that a 3560-24PS's 10/100 ports
    stop at 1998. The video says "set all of them to nine thousand" (the plan) and then the 3560's gigabit-only limit (jumbo
    b7). Optional page edit: after "every switch port and inter-switch link on the path" add "(on many switches this is one
    system-wide setting that only takes effect after a reload)".
18. **Lab 31 step 5's story line** ("The exam-room PC was 'slow' at the old clinic") and **page 8's worked example** (a switch
    port hard-set to 100 / full during "an old fix") are joined in the video: the mismatch scene IS that pre-renovation
    port, drawn as "old switch port" / "exam-room PC" with a "before the renovation" tag (after the story fix, "the old
    clinic" means headquarters before its renovation, but a learner may hear another site; optional lab edit: `at the
    old clinic` → `before the renovation`), and CoreSW's healthy a-full / a-100 comes first
    (duplex b4). No edit.

**Video-only choices (no chapter edit; listed so reviewers don't flag them):**
- **V6** Spanning tree is taught BEFORE link aggregation (pages 9–10, then 7), then speed / duplex (8) and MTU (11): Lab 30's
  order (block → root → recovery → LACP), Lab 31's (PortFast / BPDU guard → speed / duplex → MTU), and the cold open's idle
  cable needs spanning tree first. The homework reads pages in a per-evening order that follows the labs; the map's items
  follow the teaching order (R1).
- **V7** RSTP, PortFast and BPDU guard (page 10's table) get their own scenes (rstp, edge) under the map item "How spanning
  tree chooses".
- **V8** The chapter's generic triangle keeps its generic names (SW1–SW3) and the page-10 tool's MACs, tagged "page 10's
  example"; Brightwater's numbers come only from Labs 30 and 31.
- **V9** The jumbo scene uses headquarters' archive (Lab 31 step 6) for both the mechanism and the plan; the page's generic
  "two servers, two switches, a SAN" path isn't drawn.

## For the build (checks the plan can't settle)
1. **Retire the legacy pilot with Part 1** (Part 1's For the build 1): `LESSONS['network-plus']['2.2']` becomes `[{
   ...LESSON_NP_2_2, audio }, { ...LESSON_NP_2_2B, audio }]`; ch-2-2b-lesson.js imports `CHAPTER_2_2_MAP` and `LAB_DESC_2_2`
   from ch-2-2-lesson.js; the lesson file is GENERATED from this plan (every SAY word for word; every cue from the tables
   and "Also on the words" lines; default key = word + beat number).
2. **SwitchPair first:** build R4's two-link form and lint it alone in four states (Lab 30 step 2 with the block at the
   middle; step 3 roles; Po1; the storm's copies) on both layouts before any scene file starts.
3. **Lab 31's row label on phones:** confirm how teach.js draws "Lab 31: A Switch That Routes, and a Phone That Shares a
   Port" in a phone row; if it ellipsizes, the plan's rowDesc arrays carry "Lab 31: A Switch That Routes" (plan b2, homework
   b2). If rowDesc can't replace a phone lab row's LABEL, add a small default-off `labShort { labId: text }` to class-plan
   (shipped videos unaffected).
4. **Packet Tracer checks (one pass, Lab 30's and Lab 31's files):** the show spanning-tree header text in PT ("Interface
   Role Sts Cost Prio.Nbr Type"; the plan shows four columns), the `show etherchannel summary` line layout (the plan's one
   40-character line), the %SPANTREE-2-BLOCK_BPDUGUARD text, and `show interfaces status`' column order. Adjust the CmdCard
   text to what PT prints (no narration change).
5. **Unit-check ElectionTri's roles** against GuideDiagram's exported logic: `stpElect('SW1', -1)` and `stpElect('SW1', 1)`
   must give exactly the roles the plan draws (election b3–b8, slow-link b0–b4), so the video and the page-10 tool agree.
6. **Reset table (stale state, the 1.7 lesson):** election → slow-link «change» clears every role but SW1's two
   "designated" and the hairpin tag, and sets StepsRail chips 2–4 back to dashed; slow-link → imaging: StepsRail all dashed,
   no triangle; imaging b2 «thirty's» hides the CmdCard before the sums; hashing b0 clears Po1's roles; hashing b3 «Many»
   clears HashBox before the many chips; hashing b5 clears the meters before RuleList; mismatch's Set renames both ends
   (never "CoreSW"); jumbo b4 «test» clears the test row, the MTU tags and the stuck bar; jumbo b6 re-types all three MTU
   tags "9000"; final b1 clears the board before the cards.
7. **Phone lint targets** (the capture lint's known weak spots): SwitchPair's label lanes with roles + port names, ElectionTri
   with all six pills, StpClock at 50 s, DuplexLink's right-of-icon tags, HopPath's two-line names, the WB_DECK_22B answers.
8. **Run every SAY through `scripts/lesson-qa/static.mjs --draft`** once the lesson file exists (the plan's own check used
   the same functions).

## Self-check against the build rules (docs/video-build-standard.md; DRAFT v1)
- Teaching: every leaf bullet gets what → how → a Brightwater example → a second angle → why (Length); teacher voice (three
  guesses answered next line, praise, check-ins, half-time line, a normalising line, what to memorize, what can wait); class
  framing (map, intro plan, homework with every lab's number, name, start file and time, and "Next class is chapter two
  point three"). ✓
- Facts match the pages and labs (Addresses and names; alignment items 13–18 say where the files disagree). ✓
- Said → shown: every beat has its table; every number drawn as spoken; nothing before its word (cues on the naming word;
  sets unlabelled); payoffs on screen (the hull + nothing blocked, the four ✓ jobs, the 9,000 bracket). ✓
- Motion: ≤ 12 spoken words between events in every scene (counted); one main mover per beat; sets drawn from the first
  frame; red only per A4; dissolves only. ✓
- Phone: every beat has a phone column; labels ≥ 19; long names wrap; lower bands ≤ 2 things; nothing within 24 units of an
  edge in the given positions. ✓ (to be linted: For the build 7)
- Marks: none planned. Cues: scene-scoped keys, 0 duplicates; sfx on keys (`done5`, `done7`, `ch`). Predicts: 3, each
  answered in the next beat (Predicts). ✓
- Homework hand-off: lab rows with time and file; narration points to the lab where its idea is taught (Class plan rows →
  Lab pointers). ✓

## Review log
- **v1 (2026-12-21, DRAFT):** written in parallel with Part 1 (docs/video-plans/network-plus-2-2.md, DRAFT v1), then aligned
  with its shared sections before hand-off (page split, learning path, LAB_DESC_2_2, class-plan rows, homework shape,
  conventions, SwitchPair / CoreMap / FrameBar extension points, the alignment list); what differs is filed as R1–R9. Plan
  check (p22b/plancheck.mjs): PASS. Not yet reviewed: next is the five-reviewer plan review (scripts/lesson-review/
  plan_briefs.py).
- **v1, story fix (2026-12-21, from the coordinator):** the 10.61 / CoreSW network is now **headquarters** (labs fixed in
  commit 24f8549; Lab 31: "Headquarters is being renovated…"). Every "North clinic" for CoreSW became "headquarters" (open
  b4 + its file tag, plan b2, edge b0, duplex Set, homework b2; the archive is "the imaging archive", mtu b0 / jumbo b1 / open
  b7); Lab 31 step 5's "old clinic" is said as "before the renovation" (open b6, mismatch b0 and its tag) so it can't be
  heard as another site. Part 2 never says "North" or the three-clinic router name "HQ". Re-checked: PASS, 4,639 words.
