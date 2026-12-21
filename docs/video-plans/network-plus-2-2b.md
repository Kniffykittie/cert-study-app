# Network+ 2.2 Switching Technologies and Features, Part 2 "Links and loops" — video plan

Status: APPROVED 2026-12-21 (v2.2) — plan review panel, two rounds + motion re-check

Standard: docs/video-build-standard.md · Models:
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
    old word for switch; the city analogy mapped (center = root bridge, best road = root port, barricade = blocked port,
    reopening = unblocking) and where it breaks (blocked links sit idle → link aggregation).
  - **The election (page 10):** the **bridge ID** = priority (default 32768) + MAC address (48 bits), lower is better;
    PVST+ needs one bridge ID per VLAN, so the 16-bit priority field's low 12 bits hold the VLAN number (the **extended
    system ID**, the same 12 bits as the 802.1Q VID), the top 4 bits are yours, so priority moves in steps of 4096; 32768 +
    1 = 32769, 32768 + 30 = 32798; how switches agree (each claims root, BPDUs carry the root ID and the sender's cost, a
    lower root ID is accepted and the link cost added); the four steps: root bridge (lowest bridge ID; tie → lowest MAC),
    **root port** (lowest total path cost; costs 100 / 19 / 4 / 2 for 10 Mbps / 100 Mbps / 1 Gbps / 10 Gbps, the exam's
    short method; ties → lower neighbor bridge ID → lower port ID on the neighbor's side), **designated port** (the end
    closer to the root, the one that forwards onto that link; tie → lower bridge ID; every port on the ROOT BRIDGE is
    designated, and the root bridge has no root port), **block the rest** (alternate port); the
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
narrated pins included): see "Motion plan check" for the counts. **≈ 5,071 words, 127 beats, 22 scenes →
≈ 33.4 min at 152 wpm** (the 2.1 planning rate), ≈ 31.3 min at 162 wpm (2.1 Part 2 as recorded). (v1 was 4,639 words ≈
30.5 min; the reviews added ≈ 420 words, every one a sentence a reviewer asked for: the advance organizer, "cost" and
"designated" defined where they first appear, why PortFast is still needed with RSTP, the root-side port-ID trap, the max-age
order, the hashing payoff that follows from the hash, the slow PC as an old mystery, -f / -l said aloud.) Under the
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
  ("We're about halfway through today's class…"), at the spanning tree → link aggregation boundary (≈ 56% of the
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
     19 from the same neighbor and BldgSW's Fa0/23 has the lower port ID. Port channel **Po1** = 2 × 100 Mbps = **200 Mbps**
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
- **Conventions:** Part 1's list (cues, keys, color rule, never scale text, lanes, glows, CLI cards ≤ 40 characters on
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
- **Alignment list:** this part's findings are filed as items 13–20 of Part 1's ONE list (R8; "Chapter and lab
  alignment (Part 2's items)" below; Part 1's own items 11–12 came first). Item 1 (three North clinics) is RESOLVED by the coordinator's lab fix (commit 24f8549): CoreSW's
  10.61 network is headquarters; this part says "headquarters" for CoreSW, never "North", and never uses the three-clinic
  router name "HQ" (so the two can't be confused).
- **Pronunciation:** Part 1's chapter list covers 802.1D / 802.1w / 802.3ad / 802.1AX, BldgSW / BldgSW2, CoreSW, the PC
  names, LACP and BPDUs; this part's additions are in its own watch-list (R9 asks Part 1 to add the acronyms both parts
  share: STP, RSTP, PVST+, PAgP, MTU).

## Story
- **Cold open (problem): "Two cables, one idle."** Last class's new building gets a second switch for the imaging room,
  BldgSW2, with two cables to BldgSW, "so one bad cable can't take imaging down" (Lab 30's briefing). A week later one of
  the four ports on those cables is blocking (the link is up, but the port isn't forwarding) and on busy mornings imaging uploads
  crawl along the other cable. The wrong instinct (a bad cable, a dead port) is named and set aside: "the switches blocked
  that port on purpose". The blocked port is drawn at the LINK, not at an end (which end blocks depends on which switch
  is root, and that isn't settled until imaging b4). Then Dana's whiteboard holds four jobs: **1 Imaging room** ("2
  cables, 1 blocking" / "1 cable congested"; new building, Lab 30), **2 Desk ports** ("30 s before it works" / "a visitor's
  switch?"), **3 Old slow PC** (an old mystery from before the renovation: "pings: fine" / "copies: crawl"; Dana wants it
  explained so the new core never repeats it), **4 Imaging archive** ("jumbo frames?" / "what
  changes?") (jobs 2–4 at headquarters, CoreSW, Lab 31; two file tags, as 2.1 Part 2's open).
- **Thread:** card 1's WHY is answered in imaging b4 (the alternate port, "That's the idle cable from the start of
  class") and its FIX in lacp b7 ("Job one, done", chime); card 2 in edge b5 ("Job two, done"); card 3 in mismatch b7
  ("Job three, done"); card 4 in jumbo b7 ("Job four, done"). Each job's dock chip owns the top lane in its scenes (np-1-5
  DockChip); no dock chip while the StepsRail owns the top lane (bridge-id → imaging b3) or in symptoms / final.
- **Payoff:** lacp b7: `show spanning-tree` lists Po1 forwarding with nothing blocked; both cables carry traffic (chime);
  hashing b4 then says honestly what spreads the busy morning's uploads (more machines and destinations, and a hash that
  also uses IP addresses and TCP or UDP port numbers), so card 1's answer reads "LACP Po1: both cables in use".
  Then the board closes with all four answers and the five look-alikes (final).
- **Second-angle examples** (each tagged so it never mixes with the story): the chapter's triangle (election,
  slow-link: "the chapter's example"); the wall-ports patch cable (loop b6, edge b6: "on the exam"); the 2 × 1 Gbps
  bundle (hashing b4); the pre-renovation forced port (mismatch); the generic storage path is NOT used (jumbo uses the
  archive for both the mechanism and the plan, Lab 31's own checkpoint).

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | Two cables, one idle | 257 | — | `ll-open` (new; SwitchPair [P2] `links: 2`, Board21B with WB_DECK_22B) | — |
| 2 | title | Links and Loops | 8 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 59 | — | `part-map` (reused, two parts, current 1) | — |
| 4 | plan | Class plan | 127 | — | `class-plan` intro (reused, Part 1's 8 rows) | Labs 30–31 |
| 5 | loop | Why loops are deadly | 293 | spanning-tree | `stp-loop` (new; SwitchPair `links: 2`, MacCard, TtlCards, WallLoop) | exam pin |
| 6 | stp | Spanning tree's answer | 229 | spanning-tree | `stp-answer` (new; SwitchPair, CityTree) | — |
| 7 | bridge-id | The bridge ID | 317 | stp-election | `bridge-id` (new; StepsRail, BridgeIdBar, PriorityLadder) | — |
| 8 | election | Four steps on a triangle | 411 | stp-election | `stp-election-tri` (new; StepsRail, ElectionTri, np-1-5 RowTable) | exam pin |
| 9 | slow-link | A slower link | 217 | stp-election | `stp-slow` (new; StepsRail, ElectionTri) | page pin (the page-10 tool) |
| 10 | imaging | Back to the imaging room | 301 | stp-election | `stp-imaging` (new; StepsRail, SwitchPair, CmdCard) | Lab 30 |
| 11 | rstp | Thirty seconds, or one | 286 | stp-election | `stp-clock` (new; StpClock, SwitchPair mini, CmdCard) | Lab 30 |
| 12 | edge | PortFast and BPDU guard | 320 | stp-election | `stp-edge` (new; CoreMap `core` [P2], CmdCard, LogLine, WallLoop) | Lab 31 |
| 13 | lacp | Two cables, one link | 279 | link-aggregation | `lag-bundle` (new; SwitchPair `bundle`, RowTable, ModeGrid, CmdCard) | Lab 30 |
| 14 | hashing | One conversation, one cable | 356 | link-aggregation | `lag-hash` (new; SwitchPair `bundle`, HashBox, SpeedMeters, RuleList) | — |
| 15 | duplex | Speed, duplex, and autonegotiation | 206 | speed-duplex | `duplex-basics` (new; DuplexLink, CoreMap `core` inset, CmdCard) | Lab 31 |
| 16 | mismatch | Reading the evidence | 336 | speed-duplex | `duplex-mismatch` (new; DuplexLink, CounterCards) | exam pin |
| 17 | mtu | MTU and frame sizes | 193 | mtu | `mtu-sizes` (new; FrameBar [P2] `mtuBracket` + `jumboRow`, UseChips) | — |
| 18 | jumbo | Every hop must agree | 350 | mtu | `mtu-hops` (new; HopPath, PacketSum, CmdCard, np-1-7 StepList) | Lab 31 |
| 19 | symptoms | Symptom to setting | 130 | compare | `ll-symptoms` (new; np-1-5 RowTable) | — |
| 20 | final | Dana's whiteboard, done | 147 | compare | `ll-final` (new; Board21B WB_DECK_22B, np-1-7 LookAlikes) | — |
| 21 | next | The map, complete | 39 | — | `part-map` closing (reused) | — |
| 22 | homework | Homework | 210 | — | `class-plan` homework (reused) | Labs 30–31 |
| | | **total** | **5,071** | ≈ 33.4 min at 152 wpm · ≈ 31.3 at 162 | | |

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
geometry); numbers on screen are digits, in SAY words; the color rule; never scale text; a new full-frame drawing only
after the old one has gone to 0; glows are ≥ 0.4 s soft fills + a 2–4% halo pop, never a color change alone; lower bands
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
- **A4 · Color, this part's list.** Red ONLY for: the broadcast storm and the frozen floor (loop b4–b6), the lost pings
  during recovery (rstp b2–b3; a real outage, as 2.1's failover pings), the err-disabled port's light (edge b4, Lab 31's
  own "link light goes red"), the duplex mismatch counters and the cut-off frames (mismatch b3–b6), the jumbo frame
  dropped at CoreSW (jumbo b2). **Amber:** the "spanning tree off" what-if (loop), a deliberate cut in a lab test (rstp
  b0: Lab 30 step 4 shuts the port on purpose), MAC flapping (the table changing), priorities and costs that change
  (4126, 19), the hand-set "100 / full" and the PC's guessed "half", the CoreSW "1500" hop in the jumbo what-if, every
  path trace (A2), every "trap" tag. **Neutral ✕:** a blocked port, a frame dropped AT a blocked port, the rejected
  instinct (open b3), "passive + passive" (lacp b4), a struck-out wrong option. **v2 (motion S21): also red, both real
  faults:** the board's card 3 sub "copies: crawl" (open b6) and the err-disabled port's dot at the switch end in the
  wall-ports case (edge b6). A port's link light is never colored to mean "blocked" (the narration says "the link is up, but
  the port isn't forwarding"; lead decision 5): a blocked port is shown only by the dashed link and the neutral ✕.
- **A5 · Device names on phones.** Every device carries its name on phones (SwitchPair, CoreMap, ElectionTri, HopPath,
  DuplexLink); two-word names wrap to two lines rather than shrink ("imaging" / "server").
- **A6 · One tag per lane spot (v2, phone M2 / motion M16–M17, M30).** A new tag in a SwitchPair center-lane spot (or any
  scene's tag lane) REPLACES the tag before it (the old one fades in the new one's first 0.3 s) unless its row says
  "under it"; two at once sit at y 306 and 346 (desktop x 480, phone x 270), never 20 apart. Every scene's table now
  says when each tag leaves; For the build 6 lists the reset cues.
- **A7 · Chips on the two links (v2, motion M5).** Desktop: chips riding t23 / t24 are KIT Chips at `s: 0.75` (≈ 26 tall)
  with texts ≤ 8 characters ("upload", "copy", "→ LabPC", "→ gw", "BPDU"), and the two links' chips run half a lap out
  of phase (never at the same x). Phone: chips on links are text-less np-1-2 `Pkt` dots (w 22, `s: 0.6`), and a one-line
  legend names them while they move (e.g. "● copies of one ARP broadcast"): in the LOWER band whenever it is longer than
  ≈ 10 characters (v2.1, motion N1 / phone N2: at y 380 a long legend runs into ImagingPC's icon (≈ x 384–436) and name);
  loop's legend sits at (270, 600 / 624), hashing's at (270, 566 / 592); open b2's short "● uploads" stays at (270, 380).
- **A8 · Full-frame swaps (v2, motion S1).** When a scene's picture is replaced (open b4, loop b6, stp b3 / b5, lacp b3 /
  b6, edge b6, rstp b5, final b1), the old picture fades over 0.4 s and the new set starts drawing at +0.3 s (the old one is
  under 25% by then): never an empty frame, never new text over a half-faded picture.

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
access links), names y 422, addresses mono 19 y 446 ("172.16.40.194" / "172.16.40.195"). Free lanes: the **center lane**
x 300–660, y 300–440 (cards, counters, HashBox), the **band** x 40–920, y 460–516 (one card), the **top lane**.
**phone** BldgSW (130, 200), BldgSW2 (410, 200) (s 0.8: icons 86 × 32), links y 190 / 210, x 174–366 (192 long); upper lane
y 168: "Fa0/23" start-anchored x 178 and BldgSW2's role end-anchored x 362 (BldgSW's end roles are NOT drawn per port on
phones: BldgSW's sub line says them, e.g. "root · 2 designated", ≤ 19 characters); lower lane y 240: "Fa0/24" and BldgSW2's role;
switch names under the icons at y 266 (130 / 410), sub lines y 290 (≤ 19 characters); router stub from (130, 184) up to a
chip at (130, 112) ("to routers"); LabPC (80, 360), ImagingPC (410, 360), names y 400, addresses y 424 in the short forms
"…40.194" / "…40.195". Free: center x 190–350, y 300–420 (≤ 2 short tags), the lower band y 440–640, the top lane.
New props: `t24` (same shape as t23) with `blocked` (0..1: dashes + a neutral ✕ at the link's middle; desktop (480,
224), phone (270, 210)), `roles { 'BldgSW.t23' | 'BldgSW.t24' | 'BldgSW2.t23' | 'BldgSW2.t24': { text, o, p, tone, sub } }`
(the A1 pills, in the label lanes), `ports { …same keys: { text, o, hi } }`, `cost { t23 | t24: { text, o, warn } }` (a
small cost circle in the port-name lanes' free middle on desktop, t23 (560, 150) and t24 (560, 278) (v2, motion M7: the
v1 spot (700, 186 / 238) bit BldgSW2's icon), with a tie "=" at (560, 214) in the gap between the links; on phones (270,
168) / (270, 240), no "=" (the 20-unit gap is too small; the tie is a center tag "19 = 19" at (270, 350)) — not with roles
on the same phone row: costs and roles take turns), `bundle { o, p, glow, label, labelO }` (a dashed rounded hull around
both links that never cuts the icons (v2, motion S13): desktop x 278–682, y 181–239; phone x 176–364, y 177–223; the label
"Po1 · port channel 1" in the center lane at (480, 320); phone "Po1" at (270, 320)), `flows [{ link, dir, o, text, fat,
phase }]` (chips riding a link per A7: desktop KIT Chip `s: 0.75`, ≤ 8 characters, the two links half a lap out of
phase; phone text-less `Pkt` dots + a legend (A7: lower band when long); `fat` = a 3-chip train), `stub`, `copies [{ link, dir, o }]`
(the storm's circling copies, A7), `whatIf` (Part 1's amber dashed frame), `mini` (s 0.45 icon-only form for StpClock's
corner: no lanes, no PCs, no names), `addrO` (0 hides the PC addresses: hashing, v2 motion S22, gives the hero more room).
**Role pill sub "alternate" (v2, motion M8):** on desktop it sits on the SAME line as the "blocking" pill, end-anchored 8
units left of the pill (≈ (577, 254)), never under it (the port-name lane is there); on phones it isn't drawn (spoken).
**ROOT badges (v2, phone M10 / motion S11):** desktop end-anchored (160, 182) for BldgSW, start-anchored (800, 182) for
BldgSW2's ghost; phone end-anchored (116, 152) left of the router stub, BldgSW2's ghost (410, 152).

**CoreMap [P2] (R5):** layout `core` with `svis` off (Part 2 never shows the SVI row). New props: `jack4 { o, name }` (a
wall-jack glyph where RogueSW will plug in: desktop (800, 360), phone (480, 330), name "spare jack"), `fa4` (link CoreSW →
jack4 / RogueSW; `cross` 0..1 draws it as the lab's crossover with a small "crossover" tag), `rogue { o, name }` (RogueSW
in jack4's place), `errdisabled { fa4: 0..1 }` (the link dashes, a red dot at CoreSW's end, the port tag retypes
"err-disabled"; A4), `portTagAt: 'device'` (v2, phone M3 / motion M12; default '30%' = Part 1's): the four port tags sit UNDER the device
names, centered on the device's x (desktop y 426, names at 402; phone y 392, names at 368, the jack's at y 412 under its
two-line name) (v2.1, motion N3: the v2 spot at y 322 / 300 sat on each incoming link's last stretch), and only ever say
"Fa0/1" … "Fa0/4" (Part 1's 30% spots are 60 / 42 units apart, too tight for four tags); `errdisabled` adds a second
line "err-disabled" under Fa0/4's tag on desktop (800, 448), above the band at 456 (phones: the LogLine's third line); port STATES never append to a tag: they live in a **port-state card** (one row
at a time: desktop the band x 400–920, y 456–512; phone the lower band y 490–560), with the timer chip inside the row
(`stateCard { o, text, p, timer: { text, o } }`). Geometry is Part 1's `core`, with two Part 2 position overrides for the
edge scene: desktop CoreSW (480, 150), StaffPC2 (200, 360), ExamPC2 (400, 360), Phone (600, 360), **LobbyPC (700, 360)**
(beside the phone, so the band stays free), jack / RogueSW (800, 360), names y 402 (addresses off); phone CoreSW (270, 170),
StaffPC2 (80, 330), ExamPC2 (220, 330), Phone (360, 330), **LobbyPC (300, 440)** (name (300, 476); its link is L-shaped: it
leaves the phone glyph's left edge (≈ (320, 340)), runs left to x 300, then drops straight to LobbyPC's top (300, 414), so
it clears the "IP phone" name (x ≥ 317), ExamPC2 and the Fa0/2 / Fa0/3 tags; v2.1, route v2.2 motion R3), jack / RogueSW **(466,
330)** with its name on two lines centered at x 466 ("spare" / "jack", y 368 / 390; "RogueSW" one line, ending ≈ x 507).
LobbyPC is drawn only while a beat needs it (edge b2).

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
  (copied: RulesRail draws three). Desktop four chips 210 × 36 at x 40 / 262 / 484 / 706, y 28 (ends x 916); texts "Root
  bridge", "Root ports", "Designated", "Block the rest" (20 / 800, WITHOUT digits: the chip's number circle carries the
  digit; v2, motion S2) (the longest ≈ 155 units from x + 44). Phone a 2 × 2 grid, chips 238 × 32 at x 24 / 278, y 24 and
  62 (ends y 94), the same texts at 19 / 800. Each chip `{ o, lit, done, glow }`: dashed with its number only → lit (text,
  solid) → done (the number circle shows ✓ instead of the digit; nothing is appended after the text). Kept as a LOCAL copy
  of RulesRail's chip code in np-2-2c.js (np-2-1c is a shipped video's file, so it isn't changed; lead decision 6). Owns the top lane from bridge-id b0 to
  imaging b3 (no dock chip there).
- **BridgeIdBar** + **PriorityLadder** (c) — the bridge ID TO SCALE (16 bits : 48 bits = 1 : 3). Desktop: labels y 108
  ("priority · 16 bits" start (60, 108); "MAC address · 48 bits" start (280, 108)); the bar y 120–176, priority block x
  60–270, MAC block x 270–900; values inside (mono 22, y 156): "32768" centerd (165, 156), "e.g. 0000.0c11.1111" centerd
  (585, 156). The zoom: two dashed guides from the priority block's bottom corners (60 / 270, 176) to the bit row's ends
  (60 / 896, 250); the bit row y 250–300: four cells 74 wide (x 60–356, 2 gaps) with place values above (mono 19, y 240:
  "32768", "16384", "8192", "4096"), then twelve cells 43 wide (x 380–896); bits typed in the cells (mono 20 / 800);
  brackets under the row (y 312) with labels y 336: "you set" (center 208), "VLAN number · extended system ID" (center 638,
  ≈ 340 units). PriorityLadder: an axis x 80–880 at y 410 (16 steps of 4096, 53.3 units each, a tick per step), labels
  mono 19 at y 440 under 0 (80), 4096 (133), 32768 (507) and the axis end 61440 (880, end-anchored); markers `[{ at, text,
  o }]` above the axis (y 392). The sum line (mono 22) at (480, 476), centerd; the device chips "BldgSW 32798" / "BldgSW2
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
  182 units, x 546–728); SW2 (290, 432) / (290, 456); SW3 (670, 432) / (670, 456), centerd. Cost circles (np-2-1
  `CostCircle`, r 16) at each link's midpoint pushed 26 units outward: SW1–SW2 (362, 258), SW1–SW3 (598, 258), SW2–SW3 (480,
  428). Role pills (A1, ≤ 120 units, opaque, ON the link): SW1's ends 30% along from SW1, (423, 222) and (537, 222) (v2, motion
  M6; spec synced in v2.1, phone N1: the v1 38% spot sat on the cost circles); SW2's
  and SW3's ends 30% along: SW1–SW2 at SW2 (347, 318), SW1–SW3 at SW3 (613, 318), SW2–SW3 at SW2 (404, 390) and at SW3
  (556, 390). Sum lanes: SW2's at x 40–250, y 280–350 (start-anchored x 40, two lines 30 apart); SW3's at x 712–896, y
  280–350 (start x 712, ALWAYS two lines, e.g. "direct: 4" / "SW2: 4 + 4 = 8", so nothing reaches the safe margin; v2.1).
  A "cost 0" tag under SW1's ID (546, 192) types on election b3 and stays (slow-link b3 pulses it). The cost table (np-1-5 RowTable) top-left x 40–300, y 84–232: title "path cost (exam)" y 100, rows
  y 132 / 162 / 192 / 222 ("10 Mbps · 100", "100 Mbps · 19", "1 Gbps · 4", "10 Gbps · 2", 20 / 700). "ROOT" (np-2-1
  `BadgePill`) end-anchored at (420, 132), left of SW1. Claim tags ("I'm root", 19 / 700, in opaque bubbles): SW1 (546,
  196), SW2 (290, 484), SW3 (670, 484). BPDU chips (KIT Chip, two parts "root SW1" + "cost 4", 19) ride the links' middles at `s: 0.75` on desktop (≈ 150 wide:
  parked at the s12 / s13 middles they span x ≈ 310–460 / 500–650, bottom y ≈ 283) and `s: 0.6` on phones (≈ 120 wide,
  x ≈ 125–245 / 295–415, y ≈ 290–310) (v2.2, motion R1: at s 1 the two parked chips overlapped each other and the b1 tag).
  The b1 tag lines "cost = distance" / "lower = closer" sit at (480, 330) / (480, 354) (phone (270, 340) / (270, 364)).
  Phone: SW1 (270, 180), SW2 (100, 420), SW3 (440, 420), s 0.75; SW1's name / ID start-anchored (318, 176) / (318, 200);
  SW2 and SW3 names y 452, IDs on two lines y 476 "32769" / y 500 "…22.2222" (centerd on the switch); cost circles (166,
  290), (374, 290), (270, 446); role pills (≤ 112 units): NO pills at SW1's ends (they'd sit on the (166, 290) / (374, 290) circles): SW1 gets a third line start-anchored (318,
  224) "ends: designated" instead (v2; spec synced in v2.1, phone N1), SW2 and SW3 ends of the
  diagonals (151, 348) / (389, 348), the SW2–SW3 link's ends (202, 420) / (338, 420); "ROOT" at (270, 140); claim tags
  replace the IDs' second line for the length of the claim beats (y 500). The lower band y 530–648 holds ONE of: the cost
  table as a 2 × 2 grid (cells x 24–266 / 274–516, y 530–586 / 592–648), or the sum tags (two lines y 560 / 596, start x
  24), or a hairpin / result tag (y 600). Props `{ o, sw: { SW1 | SW2 | SW3: { o, hi, nameO, idO, idP, idHi: 'pri' | 'mac',
  claim: { text, o } } }, links: { s12 | s13 | s23: { o, hi, dash, cost: { text, o, warn }, speed: { text, o } } }, roles: {
  'SW1.s12' …: { text, o, p, sub, tone } }, traces [{ path: ['SW2', 'SW3', 'SW1'], o, p, solid, sum, sumO }], bpdus [{ link,
  from, p, text }], root (0..1), costTable { o, rows: [o…] } }`. The link speed labels ("1 Gbps", 19 / 700)
  sit next to each cost circle (desktop 30 units further out) from election b0 «gigabit» until b4 «four», then fade (v2.1,
  motion N2: at (619, 235) / (341, 235) they'd sit under SW1's pills); slow-link's "100 Mbps" is a separate label
  start-anchored (622, 262). Phone: no per-link labels (one tag "all links 1 Gbps"; the slow-link tag in the lower band).
- **CityTree** (c) — the city analogy, drawn: a central square (480, 270), 70 × 70, labelled "center"; four neighborhood
  blocks (150 × 64, v2 phone M16: "neighborhood" ≈ 126 units) at (230, 140), (730, 140), (230, 400), (730, 400), labelled
  "neighborhood" in 19 / 700 inside, with a second line "= a switch" added on stp b4 «switch»; four
  radial roads (block → center) and four ring streets (block ↔ block); a barricade glyph (a short striped bar) per ring
  street. Desktop x 160–800, y 96–440; the mapping tags ("= root bridge", "= root port", "= blocked port", "= unblocked
  after a failure", 19 / 800 on opaque cards) **sit next to their element** in the picture's free spaces (the right column
  is too narrow for them): under the center (480, 334), inside the wedge between the top-left radial road and the left
  ring street (330, 250) (v2, motion S10), on the top ring street (480, 112), on the bottom ring street (480, 470); "where
  it breaks" (amber) at (480, 500). The accident (stp b4) is on the BOTTOM-LEFT radial road (an amber ✕), and the
  bottom ring street's barricade lifts so the bottom-left block's route runs along it to the bottom-right block and in
  (0.8 s trace; v2, motion S9). Phone: the city x 24–516, y 96–440 (center (270, 268) 60 × 60, blocks 144 × 56 centered at
  x 96 / 444, y 150 / 390); the mapping tags as a list in the lower band (x 24, y 476 / 512 / 548 / 584, one per spoken
  mapping; each line's element glows as it types, because the list is far from the picture), "where it breaks" y 624
  (it fades with CityTree on stp b5 «idle»).
- **WallLoop** (c, exported to d) — a switch (480, 170) with two desk cables down to two wall jacks (380, 330) and (580,
  330), names "wall port" under each (y 372), a single patch cable arc between the jacks (lowest point y 420) with its name
  "one patch cable" (480, 456); a BPDU chip can ride switch → jack 1 → arc → jack 2 → switch. Phone: switch (270, 170),
  jacks (170, 330) / (370, 330), names y 368, the arc to y 420, its name (270, 456). Props `{ o, cableO, cableP, stp: {
  text, o, warn }, ports { a | b: { text, o, tone, dot } }, bpdu { p, o }, storm (0..1: copies racing the loop), frozen
  (0..1: a red "floor frozen" pill at (480, 500) / (270, 500)) }`. **The port tags belong to the SWITCH (v2, motion M2):**
  they sit at the switch end of each desk cable, desktop end-anchored (432, 226) on the left cable and start-anchored
  (528, 226) on the right; phone end-anchored (222, 226) / start-anchored (318, 226); an err-disabled port's red dot is at
  the switch end of its cable (desktop ≈ (512, 196), phone ≈ (302, 196)). The jacks carry only their names "wall port".
- **MacCard** (c) — "BldgSW · MAC table" + one row "ImagingPC → Fa0/23" whose port retypes (amber, A4): desktop the band
  x 40–420, y 460–516 (lines y 482 / 506); phone the lower band x 24–516, y 440–500.
- **TtlCards** (c) — two opaque cards in the center lane, stacked: "IP packet · TTL" / "64 → 63 → … → 0: dropped" (two
  lines; v2, motion S16: one line was ≈ 400 units) and "Ethernet frame · no TTL field" (the second with a ghost dashed
  "TTL" cell and a neutral ✕): desktop x 280–680, y 296–360 and 368–432 (19 / 700); phone the lower band y 440–500 and 510–570 (two lines each where needed: "IP
  packet: TTL" / "64 → 63 → … → 0").
- **StpClock** (d) — the 802.1D vs RSTP timeline (v2: motion M1, M4, M11, S20 applied). Desktop: state chips y 90–126
  (four, 190 wide at x 120 / 322 / 524 / 726, 19 / 800: "blocking", "listening · 15 s", "learning · 15 s", "forwarding";
  each types only on its spoken word); row label "classic: 802.1D" start (120, 188) (PVST+ is added only when it's named,
  rstp b4); classic band x 120–860, y 196–232 over 0–50 s (14.8 units a second; listening x 120–342, learning 342–564,
  forwarding from 564). **The max-age case (rstp b2):** a dashed segment "waiting · up to 20 s" inserts at the band's START
  (x 120–416) and listening / learning / forwarding slide right 296 units in 0.6 s (listening 416–638, learning 638–860,
  forwarding at the 50 s edge); then the band slides back to the 30 s version (0.6 s) before the ping dots draw (Lab 30
  shuts the port itself, a direct failure). The bracket under the band y 244, its label (342, 258); the classic ping row sits
  below it at **y 282**, with its row label "ping" end-anchored (112, 282); the axis y
  316, ticks every 10 s, labels mono 19 y 338 ("0 s" … "50 s"); row label "rapid: 802.1w" start (120, 374); rapid band y
  382–418 (discarding 0–1 s carries NO text (15 units wide); a leader tag "discarding ≈ 1 s" start-anchored (136, 440));
  rapid ping row **y 460**, "ping" end-anchored (112, 460); the CmdCard band y 480–516 (one line + its gloss, start x 120, ≈ x 120–690), and the lab
  comparison tag end-anchored (860, 258) on the bracket-label row ("lab: ≈ 30 s lost → 1–2 pings", ≈ x 570–860; v2.1,
  motion N5). The bracket returns to 0–30 s "≈ 30 s" when the band slides back (v2.1, motion N9). The mini pair's BPDU dots
  run from rstp b0 «spare» to b2 «stop»; its "Lab 30 pair" tag fades while the ghost third switch is drawn (v2.1, N10). A **mini pair** (SwitchPair
  `mini`) in the top lane's right end, x 660–920, y 28–74, with the tag "Lab 30 pair" end-anchored at (650, 52); its upper link takes the amber cut (A4). (No "BPDUs stop" tag
  there: the waiting segment's own label names it.)
  Phone: chips 2 × 2 (238 × 32 at x 24 / 278, y 80 / 118); classic label (24, 196), band x 40–500, y 204–234 (9.2 units a
  second; the waiting segment x 40–224); ping row y 262; axis y 300, labels y 324 ("0", "10" … "50 s"); rapid label (24,
  366), band y 374–404 with the text "discarding ≈ 1 s → forwarding" start-anchored x 56 inside it (no separate tag); ping
  row y 432; the mini pair y 470–520 with "Lab 30 pair" (270, 544); CmdCard y 560–616 (two lines); the comparison tag y 636. The naming
  beat (rstp b5) replaces the bands with three tags (desktop start x 120, y 200 / 270 / 330, the callback chip at y 234;
  phone y 180 / 216 / 252) and three mini trees (desktop x 620–900, y 180–330, each a 3-switch tree with its root ringed and
  a "VLAN 10 / 20 / 30" label; phone y 300–440).
- **LogLine** (d) — np-2-1a `CmdCard` with one line (no new component; v2, motion): desktop the band x 40–920, y 460–516, "%SPANTREE-2-BLOCK_BPDUGUARD … Fa0/4 …
  Disabling port." (≈ 54 characters ≈ 615 units); phone two lines in the lower band y 560–630: "%SPANTREE-2-BLOCK_BPDUGUARD"
  (27) / "BPDU on Fa0/4: disabling port" (30). Typed (1.2 s).
- **ModeGrid** (d) — a 2 × 2 grid "this end × other end" with active / passive headers: desktop x 320–640, y 340–480 (cells
  130 × 56; headers 19 / 800 at y 330 and x 310 end-anchored); each cell ✓ or neutral ✕ on its word; phone x 150–390, y
  420–560, headers above / left, caption y 600 ("at least one active").
- **HashBox** (d) — desktop in the center lane: a rounded box x 340–620, y 300–356 "hash: last bits → cable" (v2, motion
  S15); two input bit chips (mono 19) each UNDER its own device (v2, motion S14): the source chip "ImagingPC …1" at (630,
  392), the destination chip ("LabPC …1" / "gateway …0") at (330, 392), with arrows into the box; the rule line "same → 0 ·
  different → 1" (480, 412); the output arrow leaves the box's top-right corner and rises at x 610 to t23 (y 196) or t24
  (y 224), clear of the mapping tags (v2, motion M14); the mapping tags "0 → cable one (Fa0/23)" / "1 → cable two (Fa0/24)"
  in the label lanes at (400, 174) / (400, 254); the "example bits" tag (480, 436). The PC addresses are off in this scene
  (SwitchPair `addrO: 0`) and the Po1 hull's label fades on b0 «hash» (motion M13). Phone: box x 150–390, y 300–346 in the center (text "hash → cable"), the bit chips and rule line in the lower band y
  460 / 496, the "example bits" tag y 530; SwitchPair's port names are off in this scene and the mapping tags are short,
  end-anchored at x 362 in the label lanes: "0 → Fa0/23" (362, 168), "1 → Fa0/24" (362, 240) (v2, phone M12).
- **SpeedMeters** (d) — two horizontal meters in the band: desktop "total" x 40–460 and "one transfer" x 500–920, y 470–506,
  each with its label typed in (19 / 800) and a fill; phone stacked in the lower band y 560 / 610 (x 24–516).
- **RuleList** (d) — "Every member must match" + four lines with ✓ boxes: desktop the center lane x 300–660, y 300–440
  (pitch 32), phone the lower band y 440–600 (pitch 36). HashBox and RuleList never share the lane (HashBox fades first).
- **DuplexLink** (e) — one link, two ends. Desktop: the switch end (Dev `switch` s 0.9) at (200, 250), its name under it
  (200, 290); the PC (Dev `pc`) at (760, 250), name (760, 296); the link x 254–722 drawn as two lanes y 236 (→) and y 264
  (←) for full duplex, or one shared lane y 250 for half; per-end config tags above (two lines, start-anchored x 60 at y
  160 / 184 for the switch; end-anchored x 900 for the PC); negotiation chips ("I can: 100 · full / half", 19) ride the
  link; collision bursts (KIT Burst) at a point on the link; CounterCards under each end: switch x 60–380, y 320–420; PC x
  580–900, y 320–420; a 64-byte strip (a frame bar with its first 64 bytes marked) in the band x 120–840, y 450–510. Phone:
  the switch end (270, 150), the PC (270, 400) (vertical; names right of the icons, start-anchored x 330, y 156 / 406);
  **config tags in the LEFT column** (v2, phone M5 / motion M26), start-anchored x 24, one setting per line, each ≤ 17
  characters: switch end y 146 / 170 / 194 ("speed: 100", "duplex: full", "(set by hand)"), PC end y 392 / 416 ("speed: 100 ✓",
  "duplex: half"); lanes x 256 (↓) / 284 (↑), y 172–374; the 64-byte strip y 446–486 (its "first 64 bytes" label
  start-anchored (24, 440), "late collision" end-anchored (516, 440); v2.1, motion N13 / phone N9: at 434 it touched the PC's
  "duplex: half" at 416); the counters as two cards side by side y 500–640 (x
  24–266 / 274–516), each counter row on TWO lines (the label, then "▲ rising" in red under it; v2, phone M6). Props `{ o, ends: { sw | pc: { name,
  nameO, cfg: [{ text, o, p, warn }], hi } }, mode: 'full' | 'half' | 'mismatch', laneO, chips [{ lane, p, text, o, cut }],
  bursts [{ at, o }], strip { o, mark, cut } }`.
- **CounterCards** (e) — `{ title, rows: [{ label, value, o, p, rising }], twoLine (phone) }`; a rising row shows "▲ rising" in red (A4) with
  a small ticking count animation (no number is read). Places in DuplexLink's geometry.
- **UseChips** (e) — three opaque chips with np-1-2 Glyphs: `disks` "storage · iSCSI, NFS → SAN / NAS", `vm` "VM
  migration", and an overlay chip "overlays · VXLAN" with a mini np-1-8 WrapBar (one outer block over one inner, which on
  mtu b4 «fits» pokes past a "1,500" tick). v2 (motion S19): the glyph box is np-1-2 `Appl` on its own row at the chip's
  top, the two text lines under it ("storage · iSCSI, NFS" / "→ SAN / NAS"). Desktop x 60–320 / 350–610 / 640–900, y
  130–250; phone stacked y 120–196 / 206–282 / 292–368 (glyph left, text right).
- **HopPath** + **PacketSum** (e) — the archive's path. Desktop "imaging server" (Dev `server`) (140, 220), CoreSW (Dev
  `switch`) (480, 220), "archive storage" (Glyph `disks` in a server outline) (820, 220); names y 270 (19 / 800); MTU tags y
  296 ("MTU 9000" / "MTU 1500" / "MTU 9000"; the middle one amber in the what-if); the plan tag "plan · Lab 31" start-anchored
  (40, 164) (under the CmdCard; v2, motion M23; phone (24, 92), under the dock chip); frame chips on the path y 220 (a small "ping" chip, a long "9,000-byte frame" chip); the test row y 340 ("ping
  ✓", "big copy ✕"). PacketSum: blocks desktop y 384–432, "IP · 20" x 100–250 (v2: the short form fits the block), "ICMP · 8" x 250–360, "data ·
  8,972" x 360–860 ("not to scale" tag end-anchored (860, 376)); the total bracket y 448, label "= 9,000 = the jumbo MTU"
  (480, 472). Phone: server (90, 160), CoreSW (270, 160), storage (450, 160); names two lines y 198 / 220 ("imaging" /
  "server", "CoreSW", "archive" / "storage"); MTU tags y 246; the test row y 290; PacketSum blocks y 400–446 (labels on two
  lines inside: "IP" / "20", "ICMP" / "8", "data" / "8,972"; widths 100 / 80 / 312 from x 24), bracket y 466, label (270, 490).
  The CmdCard: desktop x 40–440, y 84–146 ("ping -f -l 8972 <archive>", 25 characters; two lines in jumbo b7); phone y
  316–372. The phone legend slot for jumbo b4–b5 ("-f = don't fragment flag", "-l = data length", then the test pair) is
  y 566 / 592 (v2, phone M20). The StepList (jumbo b6): title (100, 352), steps y 384 / 416 / 448 / 480 (PacketSum is gone
  by then; v2, motion M23); phone y 520–648.
- **WB_DECK_22B** (c, exported to e) — np-2-1c `Board21B` with this part's deck (each card's number "1"–"4" top-left, 19 /
  800): 1 "Imaging room" / ["2 cables, 1 blocking", "1 cable congested"] (pSub ['2 cables,', '1 blocking'] on phones;
  Glyph `p2p`); 2 "Desk ports" / ["30 s before it works", "a visitor's switch?"] (pSub ['30 s before', 'it works'];
  Glyph `stop`); 3 "Old slow PC" (v2: the job is an old mystery, lead decision 4; also fits the phone card) / ["pings: fine",
  "copies: crawl"] (`fault` on line 2: red text, a real fault; Glyph `twist`); 4 "Imaging archive" / ["jumbo frames?", "what changes?"] (Glyph `disks`). Answers (final b0, ≤ 19
  characters a phone line): 1 ["LACP Po1: both", "cables in use"] (lead decision 1); 2 ["PortFast +", "BPDU guard"]; 3 ["hand-set port:", "auto both ends"];
  4 ["9000 every hop,", "big ping test"]. The two file tags of the open (b4) sit in the free column right of the board
  (desktop start-anchored x 620, y 150 / 174 and 230 / 254); on phones Board21B's board is WB21_PHONE (y 70–530), so the
  tags go UNDER it, start-anchored x 24, y 556 / 582 (v2, motion M18).

---

### 1 · open — Two cables, one idle (`ll-open`, new; SwitchPair `links: 2`, Board21B WB_DECK_22B)
Set from frame 1 (nothing labelled): SwitchPair with BldgSW, its router stub (no chip text), LabPC and t23 / t24 OFF;
BldgSW2 and ImagingPC are not drawn yet (they arrive on their words). The top lane is free.

b0 SAY: "Last class, you tidied the new building's switch: its VLAN database, its trunks and native VLAN, and a management address. Today that building gets a second switch, and a second cable."
- v2 (SME S7): the VLANs and trunks were built in Lab 28; last class TIDIED them (Lab 29).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Last» | last class = Part 1 | callback chip "Part 1: VLANs, trunks, SVIs" in the top lane, start (40, 46) | top lane, end-anchored (506, 46) |
| «switch» | the new building's switch | BldgSW's name "BldgSW" comes on (160, 217) | name (130, 266) |
| «database» | its VLAN database | BldgSW's sub "3 VLANs" types (y 241; ≤ 12 characters, v2 motion M19) | sub "VLANs 10 · 20 · 30" (130, 290) |
| «trunks» | its trunks | the router stub glows and its chip types "to NewBldg + BldgR2" | chip "to routers" |
| «native» | native VLAN | the sub retypes "native 999" | = |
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

b2 SAY: "A week later, two things look wrong. One of the four ports on those cables is blocking: the link is up, but the port isn't forwarding anything. And on busy mornings, imaging uploads crawl along the other cable."
- v2 (lead decision 5, SME S6): no light is named; "the link is up, but the port isn't forwarding".

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «wrong» | two things look wrong | two small "?" pills over the links' middle (480, 120) and (480, 300) | (270, 140) / (270, 300) |
| «four» | four ports | a dot pulses at each of the four link ends (0.3 s apart) | = |
| «blocking» | one is blocking | t24 goes dashed with a neutral ✕ at its MIDDLE (480, 224) (never at an end: which end blocks is decided later) and the lower "?" becomes "blocking" (A1) | ✕ (270, 210), pill "blocking" (270, 300) |
| «up» | the link is up | t24's line stays drawn end to end and glows once (the dashes mean "not forwarding", A4; no light color) | = |
| «forwarding» | isn't forwarding anything | a chip "upload" (A7) heads into t24 and stops at the ✕ (neutral) | a dot stops at the ✕ |
| «uploads» | imaging uploads | a train of three "upload" chips (A7, `s: 0.75`) rides t23 from BldgSW2 to BldgSW | three dots + legend "● uploads" (270, 380) |
| «crawl» | crawl along the other cable | the train slows; the upper "?" becomes an amber "busy" tag and a short amber load bar fills under it (480, 136) | tag (270, 140), no bar |

b3 SAY: "Most people's first guess is a bad cable, or a dead port. It's neither. The switches blocked that port on purpose, and by the end of today's class you'll know exactly why, and how to put both cables to work."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «guess» | first guess | a ghost tag "bad cable? dead port?" BELOW the "blocking" pill (480, 356) (v2, motion M17 / phone M2) | (270, 356) |
| «neither» | it's neither | a neutral ✕ on the ghost tag; it fades (0.4 s) | = |
| «purpose» | on purpose | the "blocking" pill gets a sub-tag "on purpose" under it (480, 334) | (270, 334) |
| «why» | why | the "blocking" pill glows | = |
| «both» | both cables to work | t23 and t24 glow together (t24 stays dashed) | = |

b4 SAY: "That's the first job on Dana's whiteboard. Here are the other three, all at headquarters, on its new core switch, CoreSW."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «first» | the first job | (the 1.5–2.1 media-open) the pair fades to 0 over 0.4 s while Board21B draws (WB_DECK_22B), card 1 solid "Imaging room" with "2 cables, 1 blocking" / "1 cable congested" and the `p2p` glyph | card subs as pSub (two lines) |
| «three» | the other three | cards 2–4 draw as dashed outlines with their numbers only | = |
| «headquarters» | headquarters | file tag 1 types beside the board: "New building · Lab 30" (620, 150) start, under it "(card 1)" (620, 174) | under the WB21_PHONE board (24, 556): "New building · Lab 30 (card 1)" (v2, motion M18) |
| «CoreSW» | CoreSW | file tag 2: "Headquarters · CoreSW · Lab 31" (620, 230), "(cards 2–4)" (620, 254) | (24, 582): "Headquarters · CoreSW · Lab 31 (cards 2–4)" (41 characters ≈ 410 units; v2, phone S14) |

b5 SAY: "Two: desk ports. A PC plugged into a desk port waits about thirty seconds before the port passes any traffic, and Dana wants any switch a visitor plugs in shut out."
- v2 (SME S8): the PORT holds the traffic; the PC sends.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Two» | job two | card 2 solid, title "Desk ports", `stop` glyph | = |
| «thirty» | about thirty seconds | sub 1 "30 s before it works" | pSub two lines |
| «traffic» | before the port passes traffic | sub 1 pulses | = |
| «visitor» | a visitor's switch | sub 2 "a visitor's switch?" | = |
| «out» | shut out | card 2 glows | = |

b6 SAY: "Three: an old mystery. Before the renovation, an exam room PC was slow for months. Pings worked fine, but file copies crawled. Dana wants to know why, so the new core never repeats it."
- v2 (lead decision 4, beginner M2, teacher S13): job three is an old mystery Dana wants EXPLAINED, so the new core never
  repeats it; the hand-set port turns out to be the cause (mismatch b0, b7).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Three» | job three | card 3 solid, title "Old slow PC", `twist` glyph | = |
| «mystery» | an old mystery | a small "?" on card 3's glyph | = |
| «Pings» | pings fine | sub 1 "pings: fine" with a small ✓ | = |
| «crawled» | copies crawled | sub 2 "copies: crawl" (the card's `fault`: red text, a real fault, A4) | = |
| «why» | Dana wants to know why | card 3's "?" pulses | = |
| «repeats» | never repeats it | card 3 glows (last word) | = |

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
left end, the BLOCKING pill and "busy" tag in the center column at y 300 / 140); the board in Board21B's phone geometry (WB21_PHONE, x
24–516, y 70–530) with the two file tags under it (y 556 / 582, ≤ 41 characters ≈ 410 units); card subs ≤ 19 characters a
line (pSub where longer); chips on links per A7 (dots + a legend on phones).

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
file: the plan says it in b1 and the row's "opens" line names it; Lab 31 is a new file). **labLabel { 'ch2-2-switch-that-routes':
'Lab 31: A Switch That Routes' }** (v2, NEW default-off class-plan option, see Component changes: teach.js draws a lab row's
label from the title before its first colon, and Lab 31's title has none, so the 60-character label runs into the row's
right-hand text on desktop and off the phone row; and a phone LAB row ignores a `rowDesc` array, so v1's phone rowDesc
fix (and Part 1's) never took effect). Lab 31's phone row then reads, by teach.js's own phone lab-row form: "Lab 31: A
Switch That Routes" / "~60 min · L3 switch + phone + PortFast" / "new empty file" (the third line is the hand-off fact:
it does NOT continue Lab 30's file; phone M8). Heights per R2: { d: [38, 38, 38,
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
| «thirty-one→l31» | Lab thirty-one | row "Lab 31: A Switch That Routes" (`labLabel`) | = |
| «new→o31» | a new file | "new empty file" types (teach.js's text for a lab with no start file) | line 3 "new empty file" |
| «SVIs→d31» | uses last class's ideas | "~60 min · L3 switch + phone + PortFast" types | line 2 |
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
Phone: R2's heights (522); each lab row is its label + two lines ("~60 min · Spanning tree + LACP" 30 characters / "opens
brightwater-2-2-vlans.pkt" 31; Lab 31 "~60 min · L3 switch + phone + PortFast" / "new empty file"); nothing within 24
units of an edge.

### 5 · loop — Why loops are deadly (`stp-loop`, new; SwitchPair `links: 2`, MacCard, TtlCards, WallLoop)
Set from frame 1: SwitchPair with both switches, both links SOLID (no block, no roles), LabPC and ImagingPC with names and
addresses, port names on; the center lane and band empty. The board has gone (the open's last beat).

b0 SAY: "Let's start with why that port blocks. Redundancy is good: with two cables, one can fail and imaging stays up. But to a switch, two paths between the same two switches make a loop."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «blocks» | why that port blocks | a "why?" pill in the center lane (480, 320) | center (270, 320) |
| «Redundancy» | redundancy | both links glow | = |
| «fail» | one can fail | an amber dashed what-if cut on t23 (A4: a what-if, not a fault) for 1.2 s, then it heals | = |
| «up» | imaging stays up | a small ✓ by ImagingPC (790, 380) (it fades on «paths») | (460, 360) |
| «paths» | two paths | the "why?" pill fades; an amber dashed loop trace runs out t23 and back along t24 (A2, 1.0 s) and stays | = |
| «loop» | a loop | the trace gets the tag "loop" (480, 320) (last word: pops whole) | (270, 320) |

b1 SAY: "Switches run spanning tree out of the box, so picture it switched off for a moment. ImagingPC sends one broadcast, an ARP request asking who has its gateway's address. BldgSW2 floods it out every other port, so a copy goes down each cable."
- v2 (teacher S6): "off" is the unusual case.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «box» | on by default | a tag "spanning tree: on by default" in the top lane (40, 46) | top lane (one chip) |
| «off» | picture it off | the "loop" tag fades (A6); SwitchPair `whatIf` frame, and the top-lane tag retypes "what if: spanning tree off" (amber) | = |
| «broadcast» | one broadcast | the loop trace fades (the what-if frame takes over); a chip "ARP" (A7) leaves ImagingPC up its access link (0.6 s) | a dot + legend "● copies of one ARP broadcast" in the lower band (270, 600) (v2.1, motion N1) |
| «address» | who has its gateway's address | a small tag "who has .193?" beside BldgSW2 (start-anchored (800, 266)) | the legend line 2 "(who has .193?)" (270, 624); it fades on «IP» with the desktop tag |
| «floods» | floods it out every other port | the chip splits at BldgSW2 into two "copy" chips | two dots |
| «cable» | a copy down each cable | one copy rides t23, the other t24, half a lap apart (A7), toward BldgSW (0.8 s) | = |

b2 SAY: "BldgSW gets two copies. It floods each one out every other port, and that includes the other cable, straight back to BldgSW2."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | two copies | both copies arrive at BldgSW and pulse | = |
| «floods» | floods each one | each copy sends a copy down to LabPC and up the router stub (the stub's chip keeps its generic text "to NewBldg + BldgR2"; the copies fade at the chip with no tag: routers don't forward broadcasts, and NewBldg is the .193 the ARP asks for; v2, SME S14) | = |
| «other» | the other cable | the copy that came in on t23 turns onto t24, the t24 copy onto t23 (the crossing is the point) | = |
| «back» | straight back to BldgSW2 | both copies arrive back at BldgSW2 | = |

b3 SAY: "BldgSW2 does the same in return, and nothing ever stops them. An IP packet carries a time to live, a TTL, that counts down at every router. But an Ethernet frame has no TTL at all, so each copy goes round and round forever."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «same» | the same in return | the two copies cross back over (0.8 s) | = |
| «stops» | nothing stops them | they loop again (continuous orbit, 1.6 s a lap, half a lap apart, from here to b5) | = |
| «IP» | an IP packet's TTL | the "who has .193?" tag fades; TtlCards card 1 "IP packet · TTL" / "64 → 63 → … → 0: dropped" in the center lane (x 280–680, y 296–360), its count typing | lower band card 1 (y 440–500, two lines) |
| «TTL» | a TTL | card 1's "TTL" glows | = |
| «router» | counts down at every router | card 1's "→ 0: dropped" finishes | = |
| «Ethernet» | an Ethernet frame | card 2 "Ethernet frame · no TTL field" (y 368–432) | lower band card 2 (y 510–570) |
| «TTL#2→ttl3» | no TTL at all | card 2's ghost dashed "TTL" cell gets a neutral ✕ | = |
| «forever» | forever | the orbiting copies glow; a "∞" tag beside the trace's old spot (480, 286) | (270, 290) |

b4 SAY: "And it gets worse. Every new broadcast, every ARP and every DHCP request, adds two more copies that never die. Where a switch has three or more looped ports, copies multiply at every pass. Within seconds the cables are full: a broadcast storm."
- v2 (SME S9, beginner S7): "looped ports", which is what the inset draws.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «worse» | it gets worse | TtlCards and the "∞" tag fade (0.4 s); a counter "copies circling: 2" types in the center lane (480, 330) | (270, 330); the lower-band legend retypes "● broadcast copies" (ARP and DHCP copies join; v2.2, motion nit) |
| «ARP» | every ARP | a new ARP chip leaves ImagingPC and splits; counter "4" | = |
| «DHCP» | every DHCP request | a "DHCP" chip leaves LabPC and splits; counter "6" | = |
| «die» | copies that never die | six chips orbit (staggered) | = |
| «three» | three or more looped ports | an inset card in the band (x 560–920, y 452–516): a switch with three looped ports, one copy in → two copies out | lower band (y 450–550) |
| «multiply» | copies multiply | the inset's copies double twice (1 → 2 → 4) | = |
| «seconds» | within seconds | the counter runs up fast ("copies circling: …" ticking, no number read) and both links thicken with chips | = |
| «storm» | a broadcast storm | both links turn red and a red pill "broadcast storm" replaces the counter (A4: a fault the narration names) (last word: pops whole) | = |

b5 SAY: "Meanwhile the MAC address tables go wrong. Copies of ImagingPC's broadcast keep arriving on both cables, so BldgSW learns its MAC on Fast Ethernet zero slash twenty-three, then on twenty-four, then twenty-three again. That's called MAC flapping, and the devices in the VLAN get duplicate frames."
- v2 (teacher S5: why it flaps; SME S10: only the VLAN's devices; teacher CHECK: A3's full port name once).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «tables» | the MAC tables | the inset fades; MacCard in the band (x 40–420): "BldgSW · MAC table" | lower band (y 440–500) |
| «arriving» | copies arrive on both cables | the two orbiting copies flash as they enter BldgSW | = |
| «learns» | BldgSW learns its MAC | MacCard's row starts typing "ImagingPC →" | = |
| «twenty-three» | port twenty-three | its row types "ImagingPC → Fa0/23" | = |
| «twenty-four» | then twenty-four | the port retypes "Fa0/24" (amber, A4) | = |
| «again» | twenty-three again | it retypes "Fa0/23" (amber) | = |
| «flapping» | MAC flapping | a tag "MAC flapping" beside the card (460, 494) start | (270, 520) |
| «duplicate» | the VLAN's devices get duplicates | LabPC (VLAN 30) gets two arriving copies and a "×2" tag (290, 380) | (150, 360) |

b6 SAY: "The exam's favorite version: on a switch with spanning tree off, someone joins two wall ports with one patch cable, and the whole floor freezes. One cable, and a broadcast storm."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «favorite» | the exam's version | the pair, MacCard, the storm pill, the what-if frame and its top-lane tag fade (0.4 s; v2, motion M30); WallLoop draws (A8): the switch, two desk cables, two jacks "wall port" | = (the lower-band legend fades too) |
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
Phone: SwitchPair phone geometry; the center column (x 190–350) holds the loop tag / counter / "∞" (one at a time); the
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
| «tree#2→tree0» | a tree ("Spanning tree" is the first "tree") | a tag "1 path · no loops" in the center lane (480, 320) (it fades on b1 «shut», A6) | (270, 320) |

b1 SAY: "The blocked port isn't shut down. It stays connected, it still hears the switches' messages, and it forwards no user frames. If the active cable fails, spanning tree unblocks the spare."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «shut» | isn't shut down | "1 path · no loops" fades; a ghost tag "shut down?" with a neutral ✕ (480, 306) | (270, 306) |
| «connected» | stays connected | the ghost tag fades; t24 stays drawn end to end; tag "link up · hears BPDUs" (480, 346) (v2, SME M3: never "listening", which is a port STATE) | two lines "link up" / "hears BPDUs" (270, 330 / 354) (v2.1, motion nit: one line reached ImagingPC) |
| «user» | forwards no user frames | a chip "data" (A7) reaches t24's middle and stops at the ✕ | a dot |
| «fails» | the active cable fails | t23: an amber dashed what-if cut (A4) | = |
| «spare» | unblocks the spare | t24 goes solid, its ✕ fades, the tag retypes "forwarding" (480, 346); after 1.2 s the what-if heals, t24 returns to dashed and the tag retypes "link up · hears BPDUs" | = |

b2 SAY: "To do all this, the switches swap small messages called BPDUs, bridge protocol data units, every two seconds. Bridge is just the old word for a switch."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «BPDUs» | BPDUs | the center tag fades; small "BPDU" chips (A7) pulse along t23 both ways and along t24 only TOWARD the ✕ from BldgSW's side, stopping there (it hears them; nothing leaves the blocked side; v2, SME S13), every 2 s of animation, to b2's end | dots |
| «units» | bridge protocol data units | the top-lane tag retypes "BPDU = bridge protocol data unit" | = (≈ 34 characters ≈ 360 units) |
| «seconds» | every two seconds | a tag "every 2 s" (480, 320) | (270, 320) |
| «switch» | bridge = switch | tags under the two names: "bridge" (sub lines y 241) | sub (y 290) |

b3 SAY: "Here's a picture to hang it on. Think of a city that closes some streets, so every neighborhood has one loop-free route to the center. Nobody is cut off: you can still reach any neighborhood through the center."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «picture» | a picture | the pair fades to 0 (0.4 s); CityTree draws: the center square, four neighborhood blocks, eight streets | = |
| «closes» | closes some streets | the four ring streets get barricades, one by one (0.2 s apart) | = |
| «route» | one loop-free route | the four radial roads glow from the blocks inward | = |
| «center» | to the center | the center square glows | = |
| «through» | reach any neighborhood through the center | a trace from the top-left block through the center to the bottom-right block (0.8 s) | = |

b4 SAY: "Map it across. Each neighborhood is a switch, and the center is the root bridge, the one switch the whole tree is built around. Each neighborhood's best road to the center is that switch's root port. The barricades are blocked ports, and reopening one after an accident is spanning tree unblocking a port."
- v2 (teacher S1): the first mapping (neighborhood = switch) and what a root bridge IS.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «switch» | each neighborhood = a switch | each block's label gains a second line "= a switch" | = (two lines inside the 144 × 56 blocks; not a list line) |
| «root» | the center = root bridge | tag "= root bridge" under the center (480, 334) | lower band list line 1 (24, 476) |
| «around» | the switch the tree is built around | the center square glows and the four radial roads pulse inward | = |
| «road» | best road = root port | tag "= root port" in the wedge by the top-left radial road (330, 250) | line 2 (24, 512) |
| «barricades» | barricades = blocked ports | tag "= blocked port" on the top ring street (480, 112) | line 3 (24, 548) |
| «accident» | reopening after an accident | the bottom-left radial road gets an amber ✕; the bottom ring street's barricade lifts and the bottom-left block's route runs along it to the bottom-right block and in (0.8 s trace; v2, motion S9) | = |
| «port#2→unblock4» | spanning tree unblocking a port | tag "= unblocked after a failure" on the bottom ring street (480, 470) (last word: pops whole; "root port" is the first "port", "ports" is another word) | line 4 (24, 584) |

b5 SAY: "And where the picture breaks: a city keeps its busy roads open. Classic spanning tree just leaves the blocked cable sitting idle. That's one big reason link aggregation exists, and you'll put it to work later today."
- v2 (SME S11): "one big reason", not "exactly why".

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «breaks» | where it breaks | amber tag "where it breaks" (480, 500) | (24, 624) |
| «open» | a city keeps busy roads open | the four ring streets get faint car chips moving (barricades lifted in the what-if) | = |
| «idle» | the blocked cable sits idle | CityTree and "where it breaks" fade (A8); the SwitchPair returns with t24 dashed, tag "idle" at its middle (480, 300) | (270, 300) |
| «aggregation» | link aggregation | a ghost dashed `bundle` hull around both links (o 0.5) with the tag "later today" in the center lane (480, 330) | (270, 330) |

Motion: one main mover per beat (the block + the path → the what-if failover → the BPDU pulses → the city building →
the mapping tags → back to the idle cable). Longest run with nothing new: ≤ 12 words.
Phone: SwitchPair phone geometry b0–b2 and b5; CityTree's phone layout b3–b4 (the city x 24–516, y 96–440, the mapping
list in the lower band y 476–584, "where it breaks" y 624).

### 7 · bridge-id — The bridge ID (`bridge-id`, new; StepsRail, BridgeIdBar, PriorityLadder)
Set from frame 1: an empty bar outline (BridgeIdBar `barO` 0.5, no labels); the top lane empty (the stp tag has gone);
the SwitchPair has faded with the previous scene.

b0 SAY: "This next part is the one people find hardest, so we'll take it slowly, and do it three times: on the book's triangle, with one slower link, then on our imaging room. Spanning tree builds its tree in four steps, and every step compares numbers. The first number is the bridge ID. Every switch has one, and lower is better, all the way through."
- v2 (teacher S2): an advance organizer before the hardest stretch.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «hardest» | the hardest part | the bar outline glows | = |
| «three» | three times | one dashed tag in the center, "triangle · slower link · imaging room" (480, 320) | (270, 320) two lines "triangle · slower link" / "· imaging room" (270, 320 / 346) |
| «triangle» | the book's triangle | the tag's first word glows | = |
| «slower» | one slower link | its second part glows | = |
| «room» | our imaging room | its third part glows | = |
| «four» | four steps | the tag fades; StepsRail draws: four dashed chips with their numbers only | 2 × 2 grid |
| «numbers» | compares numbers | the four chips pulse left to right (0.15 s apart) | = |
| «bridge» | the bridge ID | the bar goes solid; a tag "bridge ID" above it (480, 84) | one tag "bridge ID · lower wins" centered (270, 112), b0 only (v2, phone M9: under the rail grid, which ends at y 94) |
| «lower» | lower is better | a tag "lower wins" (end-anchored (900, 84)) | (the phone tag's second half glows) |
| «through» | all the way through | the four rail chips glow together | = |

b1 SAY: "A bridge ID has two parts. First a priority, which defaults to thirty-two thousand, seven hundred sixty-eight. Then the switch's MAC address, forty-eight bits, burned into the switch."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | two parts | (phone: the b0 tag fades) the bar splits into its two blocks (a gap opens at x 270 for 0.4 s, then closes) | blocks stack (y 120 / 200) |
| «priority» | a priority | the priority block lights, label "priority" types (60, 108) | (24, 112) |
| «thirty-two» | 32,768 | "32768" types in it (mono 22) | = |
| «MAC» | the MAC address | the MAC block lights, label "MAC address" (280, 108) and "e.g. 0000.0c11.1111" inside | (24, 192), value mono 20 |
| «forty-eight» | forty-eight bits | the MAC label appends " · 48 bits" | = |
| «burned» | burned into the switch | the MAC block glows (fixed: a tiny lock glyph at its right end (880, 148)) | (500, 222) |

b2 SAY: "Now the part people find strange. Cisco switches run a separate spanning tree for every VLAN, so each tree needs its own bridge ID. Here's the trick: the priority field is sixteen bits, and its low twelve bits hold the VLAN number."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «strange» | the strange part | the priority block glows | = |
| «separate» | a tree per VLAN | three small tree tags "VLAN 10", "VLAN 20", "VLAN 30" (19 / 700) under the bar's MAC block (x 400 / 560 / 720, y 214), each with a tiny tree glyph; nothing is ever appended to them (v2, motion M20 / phone M17) | (y 274, x 120 / 270 / 420) |
| «own» | its own bridge ID | one caption "each tree: its own bridge ID" types under them (560, 244) | (270, 300) |
| «sixteen» | sixteen bits | the tree tags and the caption fade; the priority label appends " · 16 bits"; the zoom guides draw and the 16 empty cells appear (4 + 12) | phone: four cells y 296, twelve y 376 |
| «twelve» | the low twelve bits | the twelve right cells glow; bracket under them | label (270, 440) |
| «number» | hold the VLAN number | bracket label "VLAN number" (center 638, y 336) | = |

b3 SAY: "That's called the extended system ID. It's twelve bits, the same size as the VLAN number in last class's eight oh two dot one Q tag."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «extended» | the extended system ID | the bracket label appends " · extended system ID" | = |
| «twelve» | twelve bits | the twelve cells pulse | = |
| «tag» | last class's 802.1Q tag | a callback chip "Part 1: 802.1Q VID · 12 bits" in the empty band, centered (480, 470) (v2, motion S3: the rail is never dimmed under a chip); it fades on b4 «steps» | the chip in the lower band (270, 600) |
Also on the words: «VLAN» the bracket label "VLAN number" glows.

b4 SAY: "That leaves only the top four bits for you to set. Their values are thirty-two thousand, seven hundred sixty-eight; then half that, sixteen thousand, three hundred eighty-four; then eight thousand, one hundred ninety-two; then four thousand ninety-six. So priority moves in steps of four thousand ninety-six, and any priority you type has to be one of those steps. Memorize just two numbers: the default, and the step."
- v2 (beginner S2: "then half that" lets the ear hear where each number ends; teacher S3: what to memorize, and the consequence).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «top» | the top four bits | the four left cells glow; bracket "you set" (center 208, y 336) | (270, 360) |
| «thirty-two» | 32,768 | place value 1 "32768" types above cell 1 (mono 19, y 240) | y 286 |
| «half» | then half that | a small "÷ 2" arrow from cell 1 toward cell 2 | = |
| «sixteen» | 16,384 | place value 2 "16384" | = |
| «eight» | 8,192 | place value 3 "8192" | = |
| «ninety-six» | 4,096 | place value 4 "4096" | = |
| «steps» | steps of 4,096 | the callback chip fades; PriorityLadder draws (axis + 16 ticks, 0.8 s) with labels "0", "4096", "32768", "61440" | phone ladder y 500 |
| «ninety-six#2→step4» | (repeats 4,096) | the "4096" tick and its label glow; a bracket between ticks 0 and 4096 "+4096" (y 392) | = |
| «type» | any priority you type is a step | every tick pulses left to right (0.6 s) | = |
| «Memorize» | memorize two | the ladder's "32768" and "4096" labels glow and stay bold | = |
| «step→stepb4» | the step | the "+4096" bracket pulses (last word) | = |

b5 SAY: "Put it together for VLAN thirty on a switch left at the default. Thirty-two thousand, seven hundred sixty-eight, plus thirty, gives thirty-two thousand, seven hundred ninety-eight. That's what BldgSW and BldgSW2 both show in Lab thirty."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty» | VLAN thirty | the twelve cells type 0000 0001 1110 (typed right to left, 0.8 s) and a tag "= 30" under the bracket (638, 360) | (400, 462) (v2, phone S13: clear of the ladder's "default" marker) |
| «default» | left at the default | the four cells type 1 0 0 0 (the 32768 bit set) | = |
| «plus» | 32,768 + 30 | the sum line types "32768 + 30" (480, 476) | (270, 576) |
| «gives» | = 32,798 | the sum appends " = 32798" | = |
| «BldgSW» | BldgSW … | chip "BldgSW 32798" (250, 506) (v2, motion S4) | (140, 616) |
| «BldgSW2» | … and BldgSW2 | chip "BldgSW2 32798" (710, 506) | (400, 616) |
| «Lab» | Lab thirty | a small tag "Lab 30 · step 2" between the chips (480, 506) | a caption "Lab 30 · step 2" (270, 648) (v2, phone S1) |

b6 SAY: "And when two priorities tie, the lower MAC address breaks the tie. Out of the box every switch has the same priority, so the root is often the oldest switch in some closet, because older switches tend to have lower MAC addresses. Hold that thought: you'll fix it for Brightwater in a few minutes."
- v2 (beginner M3, teacher S4, lead decision 3): "oldest" is about the MAC address, not about which switch was powered on first.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «tie» | priorities tie | the lab tag fades; an amber "=" between the two chips (480, 506) | = (270, 616); the phone caption fades |
| «MAC» | the lower MAC wins | the bar's MAC block glows; a tag "tie → lower MAC wins" (end-anchored (900, 196)) | the MAC label line (24, 192) retypes "MAC · lower MAC wins a tie" for the rest of the scene (v2, phone M9) |
| «box» | out of the box | the two device chips glow | = |
| «same» | the same priority out of the box | the ladder's "32768" tick gets a marker "default" (507, 392) | = |
| «oldest» | the oldest switch | the sum line and the "=" fade (the tie is made); a tag "oldest switch = lowest MAC" (480, 466) | (270, 552); the sum and the "=" fade (v2.1, phone N3) |
| «older» | older switches, lower MACs | the tag's second line "(not: first powered on)" types under it (480, 490) (≈ x 360–600, between the chips; v2.1, motion N6) | line 2 (270, 576), above the chips (y ≥ 599) |
| «thought» | hold that thought | the tag pulses | = |
| «minutes» | a few minutes | StepsRail chip 1 glows (step one comes next) | = |

Motion: one main mover per beat (the rail → the two blocks → the zoom into 16 cells → the bracket → the four place values
and the ladder → the bits typing and the sum → the tie). Longest run with nothing new: ≤ 12 words (b4's number list has an
event on every value).
Phone: the BridgeIdBar phone geometry (blocks y 120–246, cells y 296–416, labels y 360 / 440, ladder y 500, sum y 576, chips
y 616); the StepsRail grid y 24–94 throughout; nothing else in the top lane.

### 8 · election — Four steps on a triangle (`stp-election-tri`, new; StepsRail, ElectionTri, np-1-5 RowTable)
Set from frame 1: StepsRail (all dashed); ElectionTri's three switches and three links drawn, no names, IDs, costs or roles;
the cost table's frame empty.

b0 SAY: "Let's walk the four steps on the chapter's own example: three switches in a triangle, SW1, SW2 and SW3, every link a gigabit. All three have priority thirty-two thousand, seven hundred sixty-nine: the default, plus VLAN one, the default VLAN."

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

b1 SAY: "First, how do the switches even agree? At the start, every switch claims to be the root, and says so in its BPDUs. Each BPDU carries the root it believes in, and the sender's cost to reach it. Cost is spanning tree's distance: the lower, the closer to the root."
- v2 (beginner S4, lead decision 3): "cost" defined where it first appears.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «agree» | how do they agree | the "32768 + 1" tag fades; the three switches pulse together | = |
| «claims» | each claims root | each switch gets a claim bubble "I'm root" | claim replaces ID line 2 |
| «BPDUs» | in its BPDUs | three BPDU chips (`s: 0.75`) leave the switches along the links (one per switch, 0.8 s) | = (chips `s: 0.6`) (v2.2, motion R1) |
| «believes» | the root it believes in | each chip's first part types "root: me" | = |
| «cost» | the sender's cost | each chip's second part types "cost 0" | = |
| «distance» | cost = distance | a tag "cost = distance" in the triangle's middle (480, 330) (v2.1, motion N4 / phone N6: the longer "…to the root" ran across both links; v2.2, motion R1: below the parked chips) | (270, 340) |
| «closer» | lower = closer | a second line "lower = closer" (480, 354) (inside the triangle's x ≈ 318–642 at y 354, above the s23 chip at y 377); both fade on b2 «lower» | (270, 364) |

b2 SAY: "When a switch hears a lower bridge ID than its own, it accepts that switch as the root, adds the cost of the link it heard it on, and passes the news along. Within seconds, everyone agrees."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «lower» | hears a lower bridge ID | SW1's chips reach SW2 and SW3; their IDs' MAC parts type ("…11.1111" on SW1, "…22.2222", "…33.3333") and SW1's is ringed "lowest" | MAC on ID line 2 |
| «accepts» | accepts it as root | SW2's and SW3's claims retype "root: SW1" | = |
| «adds» | adds the link's cost | a "+4" pops at SW2's and SW3's ends of their SW1 links | = |
| «passes» | passes the news along | SW2 and SW3 send BPDUs to each other: "root SW1" + "cost 4" | = |
| «agrees» | everyone agrees | all three claims read "root: SW1" and glow (last word: pops whole) | = |

b3 SAY: "Step one: elect the root bridge, the lowest bridge ID. The priorities tie, so the MAC addresses decide. SW1's MAC is the lowest, so SW1 is the root: the center of the tree, the switch every cost is measured to."
- v2 (teacher M2, lead decision 3): "designated" is no longer used here; it is defined in b6 before it is drawn.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one» | step one | StepsRail chip 1 lights "Root bridge"; the claims fade | = |
| «tie» | the priorities tie | the three "32769" parts glow with amber "=" between them (SW1–SW2 midway (420, 300), SW2–SW3 (480, 456)) | one "=" tag (270, 600) |
| «decide» | the MACs decide | the three MAC parts glow | = |
| «lowest#2→low3» | SW1's MAC is lowest | SW1's MAC ring turns solid ✓ | = |
| «root#2→root3» | SW1 is the root | "ROOT" badge by SW1 (420, 132) | (270, 140) |
| «center» | the center of the tree | the ROOT badge glows and a small tag "cost 0" appears under SW1's ID (546, 192) | the ROOT badge glows only |
| «measured» | every cost is measured to it | the three links pulse toward SW1 (0.6 s) | = |

b4 SAY: "Step two: every other switch picks one root port, its cheapest path to the root. Cost depends on speed. Here's the exam's table: ten megabits costs one hundred, a hundred megabits costs nineteen, a gigabit costs four, and ten gigabits costs two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | step two | StepsRail chip 2 lights "Root ports"; chip 1 ✓ | = |
| «cheapest» | cheapest path | SW2 and SW3 pulse | = |
| «speed» | cost depends on speed | the cost table's frame + title "path cost (exam)" | lower band 2 × 2 frame |
| «hundred» | 10 Mbps = 100 | row 1 "10 Mbps · 100" types | cell 1 |
| «nineteen» | 100 Mbps = 19 | row 2 "100 Mbps · 19" | cell 2 |
| «gigabit» | a gigabit … | row 3 "1 Gbps · 4" types whole (v2, motion M3: "gigabit" is spoken before "four") | cell 3 |
| «four» | … costs four | the three cost circles pop "4" and row 3 glows (our links); the three "1 Gbps" speed labels fade (the circles and row 3 now carry the speed; v2.1, motion N2: from b6 they'd sit under SW1's pills) | = |
| «two#2→ten4» | 10 Gbps = 2 | row 4 "10 Gbps · 2" (the beat's last word: pops whole) | cell 4 |

b5 SAY: "For SW2, the direct link to SW1 costs four. Going round through SW3 costs four plus four, eight. Four is cheaper, so SW2's root port faces SW1, and it forwards. SW3 works it out the same way. These are the exam's short costs: some switches show much bigger numbers for the same links."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «direct» | SW2's direct path | an amber trace SW2 → SW1 (A2); SW2's sum lane line 1 "direct: 4" (40, 290) | the cost table folds away; sum line 1 (24, 560) |
| «round» | round through SW3 | a second trace SW2 → SW3 → SW1 | = |
| «eight» | 4 + 4 = 8 | sum line 2 "via SW3: 4 + 4 = 8" (40, 320) | line 2 (24, 596) |
| «cheaper» | 4 is cheaper | the direct trace goes solid ✓, the other fades to 0 | = |
| «faces» | SW2's root port faces SW1 | role pill "root port" at SW2's end of SW1–SW2 (347, 318) | (151, 348) |
| «forwards» | root ports forward | the pill glows | = |
| «SW3#2→sw3b5» | SW3 the same | SW3's sum lane types two lines, "direct: 4" (712, 290) and "SW2: 4 + 4 = 8" (712, 320) (v2.1, motion N7: one line ran into the safe margin); pill "root port" at SW3's end of SW1–SW3 (613, 318) | sums retype for SW3; pill (389, 348) |
| «short» | the exam's short costs | the cost table (back at full) glows | the 2 × 2 grid returns |
| «bigger» | bigger numbers elsewhere | a small tag "long method: bigger numbers" under the table (40, 266) (v2, motion S5) | omitted on phones (spoken; "what can wait"; v2, phone S12): the grid's frame pulses instead |

b6 SAY: "Step three: every link gets one designated port, the end closer to the root, the one that forwards onto that link. Every port on the root is designated, so SW1's two ends are done. On the link between SW2 and SW3, both ends are four from the root. A tie."
- v2 (teacher M2): the definition first ("the one that forwards onto that link"), then SW1's ends.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | step three | StepsRail chip 3 lights "Designated"; chip 2 ✓; the sum lanes clear (reset) | = ; the phone cost grid folds away too (v2, phone M14) |
| «closer» | the end closer to the root | a small arrow on each link pointing to its root-ward end | = |
| «forwards» | forwards onto that link | the arrows pulse along each link | = |
| «root#2→rootb6» | every port on the root | SW1's ROOT badge pulses | = |
| «done» | SW1's two ends designated | role pills "designated" at SW1's two ends, 30% along from SW1: (423, 222) and (537, 222) (v2, motion M6 / phone M1: clear of the cost circles) | no pills at SW1's ends: SW1 gets a third line start-anchored (318, 224) "ends: designated" (16 characters) |
| «SW3» | the SW2–SW3 link | the SW2–SW3 link glows | = |
| «four→four6» | both ends 4 from the root | cost tags "4" at both its ends (SW2 (380, 368), SW3 (580, 368)) | (202, 396) / (338, 396) |
| «tie» | a tie | an amber "=" between the two tags (480, 368) | (270, 396) |

b7 SAY: "A tie goes to the lower bridge ID. SW2's MAC is lower than SW3's, so SW2's end is designated."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «lower» | the lower bridge ID wins | SW2's and SW3's IDs glow | = |
| «SW2's» | SW2's MAC is lower | SW2's MAC part rings ✓, SW3's gets a neutral "higher" tag | = |
| «designated» | SW2's end designated | the "=" and both "4" tags fade (v2, motion S6); pill "designated" at SW2's end of SW2–SW3 (404, 390) (last word) | (202, 420), the SW2–SW3 pills capped at 104 wide |

b8 SAY: "Step four: everything else blocks. SW3's port toward SW2 is neither a root port nor a designated port, so it becomes an alternate port, blocking. The loop is broken, and traffic from SW2 to SW3 now goes up through SW1."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | step four | StepsRail chip 4 lights "Block the rest"; chip 3 ✓ | = |
| «toward» | SW3's port toward SW2 | SW3's end of SW2–SW3 glows; a "?" at it (556, 390) | (338, 420) |
| «neither» | neither root nor designated | the "?" retypes "neither" | = |
| «alternate» | an alternate port, blocking | pill "blocking" + sub "alternate" at (556, 390); the SW2–SW3 link dashes from SW3's end, neutral ✕ (A1) | = |
| «broken» | the loop is broken | the triangle's loop trace (amber) draws and is cut at the ✕ | = |
| «SW1» | SW2 to SW3 through SW1 | a hairpin trace SW2 → SW1 → SW3 (0.8 s) with the tag "SW2 → SW1 → SW3" (480, 500) | (270, 600) |

b9 SAY: "On the exam: root bridge first, then a root port on every other switch, then a designated port on every link, then block the rest. The lowest bridge ID wins the root, and the lowest cost wins the root port."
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
| «change» | change one thing | every role pill except SW1's two "designated" fades to 0 (SW2's root port comes back in b2 on «keeps»); the hairpin tag clears; StepsRail chips 2–4 back to dashed (reset table, For the build 6) | = (SW1's "ends: designated" line stays) |
| «SW3» | the SW1–SW3 link | the SW1–SW3 link glows | = |
| «hundred» | a hundred megabits | a speed label "100 Mbps" (amber, A4) types start-anchored at (622, 262), right of the SW1–SW3 cost circle (≈ x 622–707, clear of SW1's pill and the SW3 sum lane; v2.1, motion N2) | a tag "SW1–SW3: 100 Mbps" (270, 600) |
| «nineteen» | costs nineteen | its cost circle retypes "19" (amber) | the cost grid's "100 Mbps · 19" cell shows alone in the lower band for 1.5 s, then the band hands back to the speed tag (v2, phone M14) |
| «root» | SW1 is still the root | the ROOT badge pulses | = |

b1 SAY: "So here's my question for you. Which port is SW3's root port now? Add up both of its paths before you answer."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | a "?" pill by SW3 (732, 372) start (v2, motion S7) | (440, 380) |
| «SW3's» | SW3's root port | SW3's old root port pill area shows a dashed empty slot (613, 318) | (389, 348) |
| «paths» | both paths | two ghost traces: SW3 → SW1 and SW3 → SW2 → SW1 (dashed, o 0.5) | = |
| «answer» | before you answer | the "?" pulses (last word) | = |

b2 SAY: "Straight to SW1 costs nineteen. Through SW2 costs four plus four, eight. Eight is cheaper, so SW3's root port is now the port toward SW2. SW2 keeps its direct link: four beats four plus nineteen. If you added both paths before deciding, that's exactly the method."
- v2 (SME M2, lead decision 2): SW2's root port is restated and drawn, so the second election is complete.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Straight» | direct = 19 | the direct trace goes amber solid; SW3's sum line 1 "direct: 19" (712, 290) | sums in the lower band (24, 560) |
| «Through» | via SW2 | the second trace goes amber solid | = |
| «eight» | 4 + 4 = 8 | sum line 2 "SW2: 4 + 4 = 8" (712, 320) (v2, motion S8: fits before x 912) | (24, 596) |
| «cheaper» | 8 < 19 | the via-SW2 trace goes solid ✓, the direct trace fades to 0 | = |
| «toward» | root port toward SW2 | pill "root port" at SW3's end of SW2–SW3 (556, 390); the "?" fades | (338, 420) |
| «keeps» | SW2 keeps its direct link | pill "root port" at SW2's end of SW1–SW2 (347, 318) | (151, 348) |
| «nineteen#2→nineteen2» | 4 beats 4 + 19 | SW2's sum lane types "direct: 4 · via SW3: 23" (40, 290) | the lower band's sums retype for SW2 (24, 560), after SW3's have shown ≥ 1 s |
| «method» | that's the method | both sum lanes glow (praise moment) | = |

b3 SAY: "Now the designated ports. On the slow link, SW1 is the root, cost zero, so its end is designated. On the link between SW2 and SW3, SW2 is four from the root and SW3 is eight, so SW2's end is designated, and SW3's end is its root port."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «designated» | the designated ports | StepsRail chip 3 lights | = |
| «slow» | the slow link | the slow link glows | = |
| «zero» | SW1 cost 0 | the sum lanes fade; the "cost 0" tag under SW1's ID (546, 192; election b3) pulses, no new tag (v2.1, motion N8); its "designated" pill (537, 222) pulses | SW1's "ends: designated" line pulses |
| «four» | SW2 is 4 | tag "4" at SW2's end of SW2–SW3 (380, 368) | (202, 396) |
| «eight» | SW3 is 8 | tag "8" at SW3's end (580, 368) | (338, 396) |
| «designated#3→des3» | SW2's end designated | pill "designated" at SW2's end (404, 390) (the tags fade) | (202, 420) |
| «port» | SW3's end = its root port | SW3's "root port" pill pulses (last word) | = |
Also on the words: «link#2→link3» the SW2–SW3 link glows.

b4 SAY: "That leaves SW3's end of the slow link: not a root port, not designated, so it blocks. The slow link is the one left idle, which is exactly what you want: the fast links carry the traffic. And if that took you two passes, that's normal."
- v2 (teacher S19): say why it's what you want.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «leaves» | SW3's end of the slow link | StepsRail chip 4 lights; a "?" at SW3's end of the slow link (613, 318) | (389, 348) |
| «designated» | not root, not designated | the "?" retypes "not root · not designated" | the "?" retypes "neither" (v2, phone M15) |
| «blocks» | it blocks | pill "blocking" + sub "alternate"; the slow link dashes from SW3's end, neutral ✕ | pill only |
| «idle» | the slow link is idle | the slow link's "19" circle and the dashes glow together | = |
| «want» | exactly what you want | a ✓ tag "slow link idle" (720, 200) start | (270, 600) |
| «fast» | the fast links carry traffic | a chip (A7) runs SW3 → SW2 → SW1 along the two gigabit links | = |
| «traffic→traf4» | carry the traffic | the chip arrives at SW1 with a small ✓ | = |
| «normal» | two passes is normal | the StepsRail's four ✓ chips glow once | = |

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
| «root» | becomes the root | a ghost dashed "ROOT?" badge alternates between the two switches (0.6 s each; BldgSW's end-anchored (160, 182), BldgSW2's start-anchored (800, 182)) | (116, 152) / (410, 152) |
| «either» | could be either one | both ghost badges show at once (o 0.6) (the beat's second-last word) | = |
Also on the words: «Both→both0» both switches glow; «VLAN→vlan0» a tag "for VLAN 30" in the center lane (480, 306) (phone (270, 306)); «Packet» a tag "MACs differ per file" under it (480, 346) (phone (270, 346)) (A6 spots; v2.1, motion N14).

b1 SAY: "Dana wants BldgSW as the root, because that's where the routers connect. In Lab thirty, one command on BldgSW sets its priority to four thousand ninety-six for every VLAN in use."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Dana» | Dana wants BldgSW | the ghost badges and b0's two center tags fade (A6); BldgSW glows | = |
| «routers» | where the routers connect | the router stub and its chip glow | = |
| «command» | one command | CmdCard in the band (x 40–920): "BldgSW(config)# spanning-tree vlan 1,10,20,30,99,999 priority 4096" (≈ 66 characters ≈ 750 units, mono 19) | lower band y 450–530, three lines: "BldgSW(config)#" / "spanning-tree vlan 1,10,20,30,99,999" (36) / "  priority 4096" (v2, phone S2) |
| «four» | priority 4,096 | "4096" in the card glows | = |
| «use» | every VLAN in use | the VLAN list "1,10,20,30,99,999" glows (last word) | = |

b2 SAY: "So VLAN thirty's bridge ID on BldgSW is four thousand ninety-six plus thirty: four thousand one hundred twenty-six. That's lower than thirty-two thousand, seven hundred ninety-eight, so BldgSW wins step one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty's→vlan2» | VLAN thirty's bridge ID | the CmdCard fades; StepsRail chip 1 lights | = |
| «plus» | 4,096 + 30 | BldgSW's sub retypes "4096 + 30" (amber) | = |
| «twenty-six» | = 4,126 | the sub retypes "4126" (amber, A4) | = |
| «lower» | lower than 32,798 | BldgSW2's sub "32798" glows; a "<" tag between the switches (480, 306) | (270, 306) |
| «wins» | BldgSW wins | "ROOT" badge on BldgSW (end-anchored (160, 182)), sub "4126 · root"; the "<" fades | badge end-anchored (116, 152), left of the router stub (v2, phone M10) |

b3 SAY: "Step two: BldgSW2 picks its root port. Both cables are Fast Ethernet, a hundred megabits each, so each costs nineteen. Both paths cost nineteen. A tie."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | step two | StepsRail chip 2 lights; chip 1 ✓ | = |
| «Ethernet» | Fast Ethernet | the four port names glow | = |
| «hundred» | 100 Mbps each | a tag "100 Mbps each" in the center lane (480, 306) | (270, 306) |
| «nineteen» | cost 19 | cost circles "19" in the port-name lanes' middle, t23 (560, 150) and t24 (560, 278) (v2, motion M7: clear of BldgSW2's icon) | (270, 168) / (270, 240) |
| «tie» | a tie | an amber "=" between the two cost circles, in the gap between the links (560, 214) | no "=" on the link gap: a tag "19 = 19" under the first one (270, 346) |

b4 SAY: "When root port costs tie, a switch first picks the neighbor with the lower bridge ID. Here both cables lead to the same neighbor, so that can't break it. The next tie-breaker is the port ID: a port priority, the same on every port unless you change it, then the port number. And it's the root's port that counts, not BldgSW2's own. BldgSW's port twenty-three beats its port twenty-four."
- v2 (teacher M5, beginner S6, SME S12, lead decision 3): the root-port tie order is taught, port priority is explained,
  and the trap is named: the tie-break uses the NEIGHBOR's (the root's) port ID, not BldgSW2's own (Lab 30 step 3's
  checkpoint and its distractor "BldgSW2 always blocks its last port").

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «tie» | when root port costs tie | the "=" pulses | the "19 = 19" tag pulses |
| «neighbor» | the neighbor's bridge ID first | BldgSW's sub "4126 · root" glows | = |
| «same» | both lead to the same neighbor | both links glow toward BldgSW | = |
| «can't» | that can't break it | "100 Mbps each" and "19 = 19" fade (A6); a ghost tag "bridge ID: same switch" with a neutral ✕ (480, 306) | (270, 306) |
| «ID#2→pid4» | the port ID | the cost circles fade; BldgSW's two port names glow | = |
| «change» | a port priority, the same unless changed | the ghost tag is replaced by "port priority: same on both" (480, 306) | (270, 306) |
| «number» | then the port number | BldgSW's "Fa0/23" and "Fa0/24" pulse in turn | = |
| «own» | the root's port counts, not BldgSW2's | BldgSW2's two port names glow briefly; the center tag is replaced by a ghost "not BldgSW2's own" with a neutral ✕ | (270, 306) |
| «twenty-three» | BldgSW's port 23 … | the ghost fades; a ring on BldgSW's "Fa0/23" | phone: ring on "Fa0/23" (178, 168) |
| «twenty-four» | … beats its port 24 | BldgSW's "Fa0/24" gets a neutral "higher" tag (last word: pops whole) | = |

b5 SAY: "So BldgSW2's port twenty-three is its root port, and forwards. BldgSW's ends are designated, because every port on the root is. And BldgSW2's port twenty-four is neither: alternate, blocking. That's the idle cable from the start of class."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «root» | BldgSW2's 23 = root port | role "root port" at BldgSW2's t23 end (680, 174); StepsRail chip 2 ✓, chip 3 lit | phone role (362, 168) end |
| «designated» | BldgSW's ends designated | roles "designated" at BldgSW's two ends (280, 174) / (280, 254); chip 3 ✓, chip 4 lit | BldgSW's sub "root · 2 designated" (19 characters; v2, phone M11) |
| «neither» | BldgSW2's 24 is neither | a "?" at BldgSW2's t24 end (680, 254) | (362, 240) |
| «blocking» | alternate, blocking | role "blocking" at BldgSW2's t24 end with "alternate" on the same line, end-anchored 8 units left of the pill (≈ (577, 254); v2, motion M8); t24 dashes, the neutral ✕ moves from the link's middle to BldgSW2's end (650, 224) | role "blocking" (362, 240) end; ✕ (340, 210) |
| «idle» | the idle cable from the start of class | the ✕ glows and a tag "job 1: why it blocks ✓" appears in the center lane (480, 330) (no dock chip: the StepsRail owns the top lane until b6) | (270, 330) |
Also on the words: «every» BldgSW's ROOT badge pulses; «start» t24's ✕ pulses.

b6 SAY: "In Lab thirty you'll see this in show spanning-tree vlan thirty. It lists port twenty-three as the root port, forwarding, and port twenty-four as the alternate, blocking, each written in short form. Spanning tree did its job. But that cable still sits idle, and we'll put it to work after one more spanning tree problem: time."
- v2 (beginner S13): what the learner will actually see is named ("in short form"); (motion M9 / M10) the four-line card
  moves to the center lane, the lab tag to the band.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Lab» | in Lab thirty | the center tag "job 1: why it blocks ✓" fades; a tag "Lab 30 · steps 2–3" start-anchored (40, 496) in the band | (folded into the card's title, below) |
| «show» | show spanning-tree vlan 30 | CmdCard in the center lane x 280–680, y 300–436: title "BldgSW2# show spanning-tree vlan 30" | lower band y 440–640, title on two lines "Lab 30 · BldgSW2#" / "show spanning-tree vlan 30" (v2, phone S1) |
| «lists» | it lists the roles | the card's header row types "Interface  Role  Sts  Cost" | "Port Role Sts Cost" |
| «root» | 23 = root port, forwarding | line "Fa0/23  Root  FWD  19" types | = |
| «alternate» | 24 = alternate, blocking | line "Fa0/24  Altn  BLK  19" types | = |
| «short» | written in short form | "Root", "FWD", "Altn", "BLK" glow | = |
| «job» | spanning tree did its job | StepsRail chip 4 ✓ | = |
| «idle» | still sits idle | t24's dashes glow | = |
| «work» | we'll put it to work | both links glow | = |
| «time» | one more problem: time | a small clock glyph with "30 s?" start-anchored (560, 496) in the band (last word: pops whole) | (270, 330) in the empty center lane (v2.1, phone N4: y 620 was inside the CmdCard) |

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
| «spare» | the spare | the mini pair's lower link glows; small BPDU dots start crossing both mini links (they stop on b2 «stop»; v2.1, motion N10) | = |
| «classic» | classic 802.1D | the row label "classic: 802.1D" types (120, 188) (PVST+ is added when it's named, b4; v2, teacher S9) | (24, 196) |
| «earn» | earn its way | chip 1 "blocking" and chip 4 "forwarding" type (the start and the goal); chips 2–3 stay dashed until their words (v2, motion M4) | 2 × 2 chips |

b1 SAY: "From blocking it goes to listening: fifteen seconds of exchanging BPDUs, forwarding nothing. Then learning: fifteen more seconds of filling its MAC table, still forwarding nothing. Then, at last, forwarding."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «listening» | listening | chip 2 types "listening"; the classic band's first segment grows 0 → 15 s (x 120–342) with "listening" inside | = |
| «fifteen» | fifteen seconds | chip 2 appends " · 15 s"; the axis gets its tick labels ("0 s" … "50 s") and the "15 s" tick glows | = |
| «learning» | learning | chip 3 types "learning · 15 s"; the second segment grows 15 → 30 s, "learning" | = |
| «table» | filling the MAC table | a tiny MAC-table glyph in the learning segment fills (3 rows) | = |
| «last» | at last, forwarding | chip 4 lights; the band shows "forwarding" from 30 s on | = |

b2 SAY: "That's about thirty seconds. And when the failure is further away, the switch only notices it when BPDUs stop arriving, so the port first waits up to twenty seconds in blocking: thirty to fifty in all. In Lab thirty you shut the port itself, so there's no extra wait: a continuous ping from ImagingPC to LabPC loses about thirty seconds of replies."
- v2 (SME M4, motion M1, lead decision 2): the max-age wait happens FIRST, while blocking; teacher S8: why a switch would
  only notice late ("further away"); the lab is a direct failure, so it shows the 30 s case.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty» | about thirty seconds | a bracket under the band's 0–30 s (y 244), label "≈ 30 s" centered (342, 258) | under the band (270, 248) |
| «further» | a failure further away | the "Lab 30 pair" tag fades (v2.1, motion N10: the ghost lands on it); the mini pair's cut moves off the pair (a ghost third switch beyond BldgSW, the cut on ITS link) | the band's frame pulses |
| «stop» | BPDUs stop arriving | the mini pair's BPDU dots stop | = |
| «twenty» | waits up to 20 s in blocking, first | a dashed segment "waiting · up to 20 s" inserts at the band's START (x 120–416) and listening / learning / forwarding slide right 296 units (0.6 s) | the waiting segment x 40–224, the rest slides right at 9.2 units / s |
| «fifty» | 30 to 50 in all | the bracket spans 0–50 s, label "30–50 s" | = |
| «itself» | the lab shuts the port itself | the ghost third switch fades and the "Lab 30 pair" tag returns; the band slides back to the 30 s version (0.6 s) and the bracket returns to 0–30 s, label "≈ 30 s" (v2.1, motion N9) | = |
| «ping» | a continuous ping | the classic ping row (y 282, labelled "ping") draws its dots up to 0 s as ✓ | (y 262) |
| «replies» | loses about thirty seconds | red ✕ dots from 0 to 30 s, then ✓ (A4: lost replies, a real outage) | = |

b3 SAY: "Rapid spanning tree, RSTP, eight oh two dot one w, fixes that. It keeps the alternate port ready, so when the root port fails, the alternate moves straight to forwarding. Recovery takes about a second."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Rapid» | rapid spanning tree | the row label "rapid: 802.1w" types (120, 374) | (24, 366) |
| «RSTP» | RSTP | the label's "802.1w" glows | = |
| «ready» | the alternate kept ready | the mini pair's lower link gets a "ready" tag (amber-free, neutral) | the phone mini pair's lower link (y 470–520) glows; no "ready" segment (a 1 s segment is 9 units wide; v2.1, phone S6) |
| «straight» | straight to forwarding | the rapid band: "discarding" for 0–1 s, then "forwarding" (the jump is a 0.3 s pop) | = |
| «second» | about a second | the rapid ping row (y 460, labelled "ping"): one red ✕ at 0–2 s, then ✓; a leader tag "≈ 1 s" start-anchored (136, 440) points at the 1 s segment (v2, motion M11b) | the band's text "≈ 1 s → forwarding" (x 56); the ping row y 432 |
Also on the words: «fixes» the rapid band's empty frame draws.

b4 SAY: "Its port states are discarding, learning and forwarding: discarding replaces classic's blocking and listening, so four states become three. It's the modern IEEE standard. Cisco's classic mode is called PVST+, and many switches still start in it, so you turn rapid on with spanning-tree mode rapid-pvst: rapid spanning tree, per VLAN. In the lab: about thirty seconds of lost pings before, one or two after."
- v2 (teacher S7 / S9, beginner S5, lead decision 3): "discarding" is defined; PVST+ is named before the command; rapid-pvst
  is unpacked ("rapid spanning tree, per VLAN").

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «discarding» | discarding, learning, forwarding | the leader tag retypes "discarding ≈ 1 s"; three small state chips under the rapid label's right (start x 420, y 374): "discarding · learning · forwarding" | the band's text retypes "discarding ≈ 1 s → forwarding" |
| «replaces» | discarding = blocking + listening | the classic chips "blocking" and "listening" slide together and land ON the first rapid state chip "discarding" (start x 420, y 374), which pulses (0.6 s; v2.1, motion N11) | the two classic chips glow, then retype as one "discarding" |
| «three» | four states become three | the three rapid chips pulse | = |
| «IEEE» | the modern IEEE standard | the "802.1w" in the rapid row label glows (no separate tag; v2, motion M11c) | = |
| «PVST+» | Cisco's classic mode: PVST+ | the classic row label appends " · PVST+" | = |
| «start» | many switches start in it | the classic band glows once | = |
| «rapid-pvst» | the command | CmdCard in the band "spanning-tree mode rapid-pvst" (start x 120, y 480–516) | card y 560–616 (start x 24; two lines; v2.1, phone N8) |
| «VLAN» | rapid spanning tree, per VLAN | the card's "rapid-pvst" glows and "= rapid, per VLAN" types after it inside the card | the card's second line "= rapid, per VLAN" |
| «before» | 30 s lost before | the comparison tag end-anchored (860, 258) on the bracket-label row (between the bracket at y 244 and the classic ping row at 282; v2.1, motion N5: in the band it met the card's gloss) types "lab: ≈ 30 s lost"; the classic ✕ run glows | comparison tag (270, 636) "lab: ≈ 30 s lost" |
| «after» | one or two after | the tag appends " → 1–2 pings"; the rapid ✕ glows (last word: pops whole) | the phone tag appends " → 1–2 pings" |

b5 SAY: "One more naming pair. Cisco's PVST+ runs one spanning tree per VLAN, which is why the VLAN number sits in the bridge ID, and it lets different VLANs use different roots and links. Rapid PVST+ is the same idea, using RSTP. And MSTP, eight oh two dot one s, groups many VLANs into a few trees instead. For the exam, the names are enough."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «naming» | naming pair | the bands, ping rows, axis, chips and CmdCard fade to 0 (0.4 s) | = |
| «PVST+» | PVST+ | tag 1 "PVST+ · Cisco · one tree per VLAN" (120, 200) | (24, 180) |
| «bridge» | the VLAN in the bridge ID | a callback chip "4126 = 4096 + 30" under tag 1 (start (120, 234)) | omitted (tag 1 glows) |
| «roots» | different roots and links | three mini trees (x 560–900), 0.2 s apart: VLAN 10 rooted on the left switch, VLAN 20 on the right (a different link blocked), VLAN 30 on the left; each root ringed | mini trees (y 300–440) |
| «Rapid» | Rapid PVST+ | tag 2 "Rapid PVST+ · the same, with RSTP" (120, 270) (v2, motion M11e) | (24, 216) |
| «MSTP» | MSTP, 802.1s | tag 3 "MSTP · 802.1s · VLANs grouped into a few trees" (120, 330; ≈ 46 characters ≈ 470 units, ends x 590: the mini trees move right to x 620–900 before it types) | (24, 252) "MSTP · 802.1s · VLANs grouped" |
| «instead» | instead of one each | the three mini trees merge into one labelled "instance 1: VLANs 10–30" | = |
Also on the words: «VLAN» tag 1 glows; «groups» the three mini trees start sliding together; «names» the three tags glow.

Motion: one main mover per beat (the state chips → the classic band growing → the lost pings → the rapid band → the command
and the comparison → the naming tags and the trees). Longest run with nothing new: ≤ 12 words.
Phone: StpClock phone geometry (chips 2 × 2 y 80–150, bands y 204 / 374, ping rows y 262 / 432, axis y 300, the mini pair
y 470–520 with its tag y 544, the CmdCard y 560–616, the comparison tag y 636); b5's tags y 180–252 and trees y 300–440.

### 12 · edge — PortFast and BPDU guard (`stp-edge`, new; CoreMap `core` [P2], CmdCard, LogLine, WallLoop)
Set from frame 1: CoreMap `core` without SVIs, `portTagAt: 'device'` (v2, phone M3 / motion M12): CoreSW, StaffPC2 (Fa0/1),
ExamPC2 (Fa0/2), the phone (Fa0/3), jack4 (Fa0/4), links, and the port tags "Fa0/1" … "Fa0/4" at the device ends
(under the device names: desktop y 426, phone y 392, the jack's 412; v2.1, motion N3; they never carry states); names OFF
(the tags still sit at their v2.1 spots, under where the names will type); addresses off; LobbyPC and RogueSW not drawn; the
port-state card (desktop band x 400–920, y 456–512; phone y 490–560) empty. The top lane is free for the dock chip.

b0 SAY: "Now headquarters, and job two. That thirty-second wait hits every desk port too. When StaffPC2 boots, its port spends thirty seconds listening and learning before it forwards a single frame."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | headquarters | names on: "CoreSW", "StaffPC2", "ExamPC2", "IP phone", "spare jack" | = (names y 368; "spare" / "jack" two lines at x 466) |
| «two» | job two | DockChip "Desk ports" in the top lane (start (40, 46)) | top lane |
| «desk» | every desk port | the four port tags glow left to right | = |
| «boots» | StaffPC2 boots | StaffPC2 glows; its link lights | = |
| «listening» | listening and learning | the port-state card types "Fa0/1 · listening → learning" with a timer chip "30 s" in the row counting down as a COMPRESSED count (30 → 0 in ≈ 1.8 s, stepping by 5; v2, motion S23) | card y 490–560 |
| «frame» | a single frame | the timer reaches 0 and a first frame chip passes CoreSW ↔ StaffPC2 (last word: pops whole) | = |

b1 SAY: "A PC is an edge device: it can't make a loop, so there's nothing to wait for. PortFast tells a port to skip listening and learning and forward at once. Use it only on ports to end devices, never on a port to another switch."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «edge» | an edge device | the state card retypes "Fa0/1 · edge port" | = |
| «loop» | can't make a loop | a neutral ✕ on a ghost loop trace by StaffPC2 | = |
| «PortFast» | PortFast | CmdCard (desktop x 40–380, y 84–150, line 1) "spanning-tree portfast" | phone CmdCard y 72–146 |
| «skip» | skip listening + learning | the state card retypes "Fa0/1 · 0 s · forwarding" (the timer chip shows "0 s") | = |
| «once» | forward at once | a frame passes immediately ✓ | = |
| «end» | end devices | StaffPC2 and ExamPC2 glow | = |
| «switch» | never to another switch | a ghost switch at jack4 with a neutral ✕ and the tag "never to a switch" (800, 300) | two lines "never to" / "a switch" centered (466, 244 / 268) (v2, phone M4; v2.1, phone N5) |

b2 SAY: "You might expect rapid spanning tree to fix this wait. It doesn't: its quick handshake needs a switch on the other end to agree, and a PC can't answer. So PortFast is also how you mark an edge port with rapid spanning tree. In Lab thirty-one it goes on CoreSW's desk ports, one to four, and that includes the phone's port: a phone with one PC behind it is still an edge."
- v2 (teacher M3, beginner S1, lead decision 3): why PortFast is still needed with rapid spanning tree.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «expect» | rapid would fix it? | the ghost switch fades; the state card retypes "Fa0/1 · rapid spanning tree?" | = |
| «handshake» | its quick handshake | a ghost handshake arrow CoreSW → StaffPC2 on Fa0/1's link | = |
| «agree» | needs a switch to agree | the "agree?" tag types on the arrow (split from «handshake», which draws the arrow alone) | = |
| «answer» | a PC can't answer | a neutral ✕ where the reply would come back; the state card retypes "Fa0/1 · PC can't answer" | = |
| «PortFast» | PortFast marks an edge port | the arrow fades; a tag "RSTP: PortFast = edge port" under the CmdCard (40, 176) | the CmdCard glows (no tag) |
| «mark» | how you mark an edge port | Fa0/1's port tag glows | = |
| «Lab» | Lab thirty-one | a tag "Lab 31 · step 4" (end-anchored (920, 108)) | the CmdCard gains a header line "Lab 31 · step 4" (v2, phone S1) |
| «desk» | desk ports one to four | the state card retypes "Fa0/1–4 · PortFast ✓" and the four port tags glow in turn (0.2 s apart) | = |
| «phone's» | the phone's port | the phone's link glows | = |
| «behind» | one PC behind it | LobbyPC draws beside the phone (700, 360), name "LobbyPC" (700, 402) | (300, 440), name (300, 476); an L-shaped link from the phone glyph's left edge (≈ (320, 340)) left to x 300, then down to LobbyPC's top (300, 414) (v2.1; route v2.2, motion R3) |
| «edge#2→edge2» | still an edge | Fa0/3's tag glows (last word: pops whole) | = |

b3 SAY: "But PortFast trusts that nobody plugs in a switch: if someone does, the port forwards at once, before spanning tree can spot a loop. So pair it with BPDU guard. A PC never sends BPDUs. If one arrives on a BPDU guard port, a switch must be on the other end, and the port shuts itself down."
- v2 (teacher S10): the risk of PortFast alone is said, not implied.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «trusts» | PortFast trusts | LobbyPC fades; the jack4 link glows | = |
| «does» | if someone plugs one in | a ghost switch outline at jack4 | = |
| «loop» | before spanning tree spots a loop | a ghost amber loop trace through the ghost switch for 1 s | = |
| «guard» | BPDU guard | the ghost fades; CmdCard line 2 "spanning-tree bpduguard enable" types | = (30 characters) |
| «never» | a PC never sends BPDUs | the state card retypes "PCs send no BPDUs" | = |
| «arrives» | if one arrives | a ghost BPDU chip travels from jack4 to CoreSW's Fa0/4 | = |
| «switch#2→sw3» | a switch must be there | the ghost switch outline returns at jack4 | = |
| «down» | the port shuts itself down | the ghost chip and outline fade; the state card retypes "Fa0/4 · would shut down" (amber what-if) | = |

b4 SAY: "In the lab you play the visitor: you plug a spare switch, RogueSW, into desk port four. Within seconds CoreSW logs a BPDU guard message, and port four goes err-disabled: shut down by the switch for a violation."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «visitor» | play the visitor | the state card empties; RogueSW draws where jack4 was (jack4 fades) | RogueSW at (466, 330) |
| «RogueSW» | RogueSW | name "RogueSW"; the fa4 link redraws as a crossover with the tag "crossover" | name (466, 368) |
| «four» | desk port four | a BPDU chip leaves RogueSW toward CoreSW Fa0/4 | = |
| «logs» | logs a message | the state card is replaced by the LogLine in the band (typed, 1.2 s) | LogLine two lines in the lower band (y 560 / 590) |
| «err-disabled» | err-disabled | Fa0/4: `errdisabled` (dashes, a red dot at CoreSW's end of the link, A4); its port tag gets a second line "err-disabled" under "Fa0/4" (desktop (800, 448); ≤ 12 characters ≈ 125 units; v2.1, motion N3: y 344 sat inside RogueSW's icon) | the LogLine gains a third line "Fa0/4: err-disabled" (y 616) (no room under the phone's port tag) |
| «violation» | shut down for a violation | the err-disabled line glows (last word) | = |

b5 SAY: "It stays down until you fix it: take the rogue switch away, then shut the port down and bring it back up with no shutdown. Job two, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «stays» | it stays down | Fa0/4's red dot pulses | = |
| «away» | remove the rogue switch | RogueSW fades; jack4 returns; the LogLine fades | = |
| «shut» | shut the port down | the CmdCard retypes "interface FastEthernet0/4" / "shutdown" | phone CmdCard y 72–146, three lines; the "Lab 31 · step 4" header drops from here on (already shown in b2) (v2, phone S17; v2.1) |
| «no» | no shutdown | line 3 "no shutdown" types; Fa0/4's dashes heal and the "err-disabled" line becomes "✓" | = |
| «done» | job two, done | DockChip retypes "Desk ports ✓ · PortFast + BPDU guard" (mark `done`; sfx chime on `done5`) | = (≈ 36 characters) |

b6 SAY: "One more angle the exam likes. Someone joins two wall ports with one patch cable, on a switch where spanning tree is on and the desk ports have BPDU guard. The switch's own BPDU goes out one port and comes back in the other, and that port err-disables. No storm."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «angle» | another angle | CoreMap, the CmdCard and the dock chip fade (A8); WallLoop draws (switch, two desk cables, two jacks named "wall port") | = |
| «patch» | one patch cable | the patch cable arc draws | = |
| «on» | spanning tree on | WallLoop's tag "spanning tree: on" (480, 108), neutral | = |
| «desk» | the desk ports | the two desk cables glow | = |
| «guard» | BPDU guard | the SWITCH's two port tags "BPDU guard" at the switch end of each desk cable (desktop end-anchored (432, 226) / start-anchored (528, 226); v2, motion M2: never on the jacks) | end-anchored (222, 226) / start-anchored (318, 226) |
| «own» | the switch's own BPDU | a BPDU chip leaves the switch down cable 1 toward jack 1 | = |
| «back» | comes back in the other | the chip rides the arc and comes back up cable 2 to the switch | = |
| «err-disables» | that port err-disables | the switch's port 2 tag retypes "err-disabled" with a red dot at the switch end of cable 2 (≈ (512, 196); A4) | dot ≈ (302, 196) |
| «storm» | no storm | a ghost "storm" tag with a neutral ✕ (480, 500) (last word: pops whole) | (270, 500) |

Motion: one main mover per beat (the 30-second timer → PortFast's skip → rapid's handshake that a PC can't answer → the
four ports → BPDU guard's what-if → RogueSW and the log → the recovery → the wall loop). Longest run with nothing new: ≤ 12
words.
Phone: CoreMap `core` phone geometry with Part 2's overrides (CoreSW (270, 170), PCs y 330, names y 368, jack4 / RogueSW
(466, 330) with two-line names, LobbyPC (300, 440) only in b2), port tags under the names (y 392; the jack's 412), the CmdCard at y
72–146 (above CoreSW; the SVI row is off), the port-state card y 490–560, the LogLine in the lower band y 560–630 (+ its
third line y 616 in b4); WallLoop's phone geometry in b6.

### 13 · lacp — Two cables, one link (`lag-bundle`, new; SwitchPair `bundle`, np-1-5 RowTable, ModeGrid, CmdCard)
Set from frame 1: SwitchPair in the imaging result (BldgSW ROOT, roles: BldgSW2 t23 "root port", t24 "blocking" +
"alternate", BldgSW's ends "designated"), port names on. The top lane is free.

b0 SAY: "We're about halfway through today's class, and the hardest part, the election, is behind you. Now let's put that idle cable to work. More cables won't do it: spanning tree blocks every extra one. The answer is link aggregation."
- v2 (teacher S17): praise in the half-time line; (motion S24) DockChip has no badge prop, so no "½" badge.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «halfway» | halfway | DockChip "Imaging room" in the top lane (start (40, 46)) | top lane |
| «election» | the election is behind you | the "root port" / "blocking" role pills glow once (A1: "Root FWD" is CLI-only; v2.1, motion N15) | = |
| «idle» | the idle cable | t24's dashes glow | = |
| «More» | more cables | a ghost third link (dashed) appears between the switches at y 252 (below t24, in the lower label lane's space; the lane's labels fade for it) | a ghost link y 226 |
| «extra» | spanning tree blocks it | the ghost gets its own neutral ✕; it fades after 1.0 s and the labels return | = |
| «aggregation» | link aggregation | a title tag "link aggregation" in the center lane (480, 320) | (270, 320) |

b1 SAY: "Link aggregation bundles several physical links into one logical link. Cisco calls it an EtherChannel, and the logical interface is a port channel: here, port channel one, shown as P O one. You'll also hear LAG, and on servers, NIC teaming."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «bundles» | bundles links | the `bundle` hull draws around both links (dashed, 0.8 s) | = |
| «logical» | one logical link | the hull goes solid-dashed with a glow | = |
| «EtherChannel» | EtherChannel | the center tag retypes "EtherChannel (Cisco)" | = |
| «one#2→po1» | port channel one | the hull's label "Po1 · port channel 1" (480, 320) replaces the tag | "Po1" (270, 320) |
| «LAG» | LAG | a tag "LAG" beside it (center lane line 2, (420, 352)) | "LAG" centered (270, 352) |
| «teaming» | NIC teaming | a tag "NIC teaming (servers)" ((540, 352) start) (last word: pops whole) | the phone line becomes "LAG · NIC teaming" centered (270, 352) (v2, motion M29 / phone S3) |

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
| «agree» | the switches must agree | the pair, inset and tags fade (A8); RowTable draws its frame and headers "method · standard? · modes" (columns x 60–200 / 210–560 / 570–900, header y 110; rows at a 60 pitch with two-line cells; v2, motion S17) | three cards: card 1 y 84–214 (title + 3 lines), card 2 y 222–300, card 3 y 308–386 (v2, phone M13) |
| «three» | three ways | three dashed row slots (y 160 / 220 / 280) | three dashed cards |
| «LACP» | LACP | row 1 types "LACP" | card 1 title |
| «standard» | the open standard | row 1's column 2 "open standard" | = |
| «A#3→ax3» | now 802.1AX | column 2's second line "→ now 802.1AX" (column 2 = "open standard · IEEE 802.3ad" / "→ now 802.1AX") | card 1 lines 2–3 the same |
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
| «Lab» | in Lab thirty | the RowTable and ModeGrid fade (A8); the SwitchPair returns with the Po1 hull; tag "Lab 30 · step 5" in the top lane after the dock chip (end-anchored (920, 46)) | the CmdCard (lower band) opens with a header line "Lab 30 · step 5" (v2, phone S1) |
| «channel-group» | channel-group 1 mode active | CmdCard in the band, line "channel-group 1 mode active" (start x 40) | lower band |
| «twenty-four» | on 23 and 24 | the four port names glow | = |
| «summary» | show etherchannel summary | the card retypes "show etherchannel summary" + the output line "1  Po1(SU)  LACP  Fa0/23(P) Fa0/24(P)" (40 characters) | = (40 ≤ 40) |
| «use» | S U = layer 2, in use | "(SU)" glows; a tag "S = layer 2 · U = in use" in the center lane (480, 360) (v2, motion M10: clear of ImagingPC's address) | lower band line 3 (24, 622) |
| «bundled» | P = bundled | both "(P)" glow (last word) | = |

b7 SAY: "And show spanning-tree now lists Po1, forwarding, with nothing blocked. Both cables carry traffic, and in a minute you'll see how they share it. Job one, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «spanning-tree» | show spanning-tree | the center tag fades; the card retypes "BldgSW# show spanning-tree vlan 30" / "Po1  Desg  FWD" (BldgSW is the root, so its Po1 is designated; v2, SME S15: the prompt names the switch; if PT prints a cost for Po1, keep PT's) | = (two lines ≤ 36 characters) |
| «nothing» | nothing blocked | a ✓ by the hull (640, 170) (v2, motion S12) | (270, 160) (v2, phone S5) |
| «traffic» | both cables carry traffic | both links carry chips, half a lap apart (A7) | dots |
| «share» | how they share it | a small "how?" tag under the hull's label (480, 360) | (270, 360) |
| «done» | job one, done | DockChip retypes "Imaging room ✓ · LACP Po1" (mark `done`; sfx chime on `done7`) | = |

Motion: one main mover per beat (the ghost cable → the hull → spanning tree's view → the method table → the mode grid →
the PAgP / on rows → the lab output → the payoff). Longest run with nothing new: ≤ 12 words.
Phone: SwitchPair phone geometry (b0–b2, b6–b7; the Po1 label (270, 320)); the RowTable as three cards (y 90–360) and
ModeGrid (y 420–560) in b3–b5; the CmdCard in the lower band.

### 14 · hashing — One conversation, one cable (`lag-hash`, new; SwitchPair `bundle`, HashBox, SpeedMeters, RuleList)
Set from frame 1: SwitchPair with the Po1 hull, both links solid, port names on (desktop; off on phones, v2 phone M12), no
roles, PC addresses off (`addrO: 0`, v2 motion S22: HashBox is the hero and gets the room); the dock chip "Imaging room ✓
· LACP Po1" stays in the top lane.

b0 SAY: "Now, how does a bundle share the traffic? It doesn't split each frame across the cables. It runs a hash: a quick calculation on the addresses in each frame, the source and destination MAC or IP addresses, and on some switches the TCP or UDP port numbers too, and the answer picks the cable."
- v2 (teacher M4, lead decision 1): "TCP or UDP port numbers", never bare "ports": in this part "port" is a switch port.
- v2.1 (SME N1): "on some switches" hedges the port numbers; our 2960s hash on MAC or IP only, so b4's payoff names IP alone.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «share» | how traffic is shared | both links glow | = |
| «split» | doesn't split frames | a frame chip splits in two halves at BldgSW2, neutral ✕, and fades | = |
| «hash» | a hash | the hull's label fades (v2, motion M13); HashBox draws in the center lane "hash" | center (x 150–390, y 300–346) |
| «addresses» | addresses in each frame | two input chips "source" (630, 392) / "destination" (330, 392) slide into the box | lower band (y 460) |
| «MAC» | MAC or IP addresses | the box's text types "MAC · IP" | = |
| «TCP» | on some switches, TCP or UDP port numbers | the box's text appends " · (TCP/UDP ports)" in parentheses (some switches) | " · (TCP/UDP)" |
| «cable» | the answer picks the cable | an arrow leaves the box's top-right corner and rises at x 610 to t23 "→ cable" (last word: pops whole) | = |

b1 SAY: "Here's a simple version. Take the last bit of the source MAC, and the last bit of the destination MAC. If they're the same, the answer is zero; if they differ, it's one. Zero means cable one, one means cable two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «simple» | a simple version | the box's text retypes "last bits → cable" | = |
| «source» | source MAC's last bit | input chip 1 retypes "src …?" | = |
| «destination» | destination's last bit | input chip 2 retypes "dst …?" | = |
| «same» | same → 0 | the rule line types "same → 0" (480, 412) | (270, 496) |
| «differ» | differ → 1 | the rule line appends " · different → 1" | = |
| «Zero#2→zero1» | 0 = cable one ("the answer is zero" is the first) | tag "0 → cable one (Fa0/23)" in the upper label lane (400, 174) (no roles are drawn in this scene; v2, motion M14) | "0 → Fa0/23" end-anchored (362, 168) (v2, phone M12) |
| «two» | 1 = cable two | tag "1 → cable two (Fa0/24)" in the lower label lane (400, 254) (last word: pops whole) | "1 → Fa0/24" end-anchored (362, 240) |

b2 SAY: "Say ImagingPC's MAC ends in a one bit. Talking to LabPC, whose MAC ends in a one, the answer is zero: cable one. Talking to its gateway, ending in zero, the answer is one: cable two. Two conversations, over both cables."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Say» | an example | the tag "example bits" (480, 436) | (270, 530) |
| «one» | ImagingPC's bit = 1 | input chip 1 retypes "ImagingPC …1" | = |
| «LabPC» | to LabPC (…1) | input chip 2 retypes "LabPC …1" | = |
| «zero» | → 0 → cable one | the box outputs "0"; a chip "→ LabPC" (A7: the input chips already say who is talking) rides t23 | a dot + legend "● ImagingPC → LabPC · cable one" in the lower band (270, 566) (v2.1, motion N1 / phone N2: at y 380 it ran into ImagingPC) |
| «gateway» | to its gateway (…0) | input chip 2 retypes "gateway …0" | = |
| «two» | → 1 → cable two | the box outputs "1"; a chip "→ gw" rides t24, half a lap out of phase | a dot + legend line 2 "● → gateway · cable two" (270, 592) |
| «both» | two conversations, both cables | both chips loop on their links (continuous, to b3's end) | = |

b3 SAY: "The same pair of addresses always gives the same answer, so each conversation stays on one cable and its frames arrive in order. Many conversations spread across every cable. But one huge conversation, like a single backup stream, uses only one."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «always» | same pair, same answer | the box pulses with each passing chip | = |
| «order» | frames in order | the t23 chips get numbers "1", "2", "3" arriving in order at BldgSW | = |
| «Many» | many conversations | HashBox, its inputs, the rule line, "example bits" and both mapping tags fade (v2, motion M14; v2.1 motion N16); a dozen small chips spread over both links | dots; the legend and "example bits" fade |
| «huge» | one huge conversation | the small chips fade; one fat train "backup" rides t23 | = |
| «one#3→only3» | uses only one | t24 sits empty with a tag "idle for this one" (480, 254) (last word: pops whole) | "idle" end-anchored (362, 240) |
Also on the words: «stays→stays3» the t23 chip keeps its lane (glow).

b4 SAY: "On the exam it's usually two one-gigabit links: two gigabits in total, but never two gigabits to one transfer. Our Po1 has two hundred megabits in total, and one upload still tops out at a hundred. But on a busy morning there are more conversations: more imaging machines, more destinations, and a hash that also uses IP addresses spreads those uploads over both cables. That matters because every server off our subnet shares one MAC: the gateway's."
- v2 (lead decision 1, teacher M1, beginner M1): the payoff now FOLLOWS from the hash just taught. One address pair always
  hashes to one cable, so what spreads the uploads is more conversations (more machines, more destinations), told apart
  even better by a hash that also uses IP addresses. The exam's 2 × 1 Gbps case is named as the exam's, not derived from
  our cables.
- v2.1 (SME N1 / N2, teacher N1): Lab 30's 2960s hash on MAC or IP only (no TCP/UDP port numbers), so the payoff names IP
  alone; the destinations are off-subnet servers reached via the gateway, and the last line says why the IP hash matters
  (every off-subnet destination shares the gateway's MAC). "On a busy morning there are more conversations" (teacher N1).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «exam» | the exam's version | SpeedMeters draw in the band: left "exam: 2 × 1 Gbps = 2 Gbps total" | lower band line 1 (y 560) |
| «total» | two gigabits in total | the left meter fills | = |
| «transfer» | not to one transfer | right meter "one transfer ≤ 1 Gbps" (its fill stops at half) | line 2 (y 610) |
| «Po1» | our Po1 | the meters retype: "Po1: 2 × 100 = 200 Mbps total" | = |
| «upload» | one upload | a single "upload" chip rides t23 | a dot |
| «hundred#2→hund4» | one upload ≤ 100 | "one upload ≤ 100 Mbps"; the fat train fades | = |
| «machines» | more imaging machines | two ghost imaging-PC outlines fade in beside ImagingPC (s 0.6, (830, 360) and (890, 360)) | one ghost outline (480, 360) |
| «destinations» | more destinations | small destination tags "→ LabPC", "→ server 1 · gw", "→ server 2 · gw" stack left of BldgSW (start-anchored (44, 284 / 308 / 332), ≤ 15 characters ≈ 157 units, so each ends before x 205, clear of LabPC's access link at x 220) (v2.1, SME N2: no "archive", which is Lab 31's world; v2.2, motion R2) | omitted (spoken); the ghost PC glows |
| «IP» | a hash that also uses IP | a tag "hash: MAC + IP" in the center lane (480, 306) | (270, 316) |
| «spreads» | spreads the uploads | upload chips from the three machines ("PC 1", "PC 2", "PC 3", A7) hash onto BOTH links | unlabelled dots on both links |
| «cables» | over both cables | both links glow; a tag "uploads spread ✓" under the hash tag (480, 346) | (270, 346) |
| «matters» | why IP matters | the two "· gw" destination tags glow | the ghost PC's dots glow |
| «gateway's» | one MAC: the gateway's | the 346 tag retypes "servers 1 + 2: the gateway's MAC" (≈ 325 wide, x 318–642) (last word: pops whole) | the 346 tag retypes "one MAC: gw's" |

b5 SAY: "A bundle has rules. Every member must match: the same speed and duplex, and the same mode: all access ports in one VLAN, or all trunks with the same allowed VLANs and native VLAN. A member that doesn't match is suspended from the bundle."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «rules» | a bundle has rules | the chips, the ghost PCs, the destination tags, both center tags and the band clear; RuleList title "Every member must match" (center lane) | lower band |
| «speed» | speed and duplex | line 1 "speed + duplex" ✓ | = |
| «mode» | the same mode | line 2 "access (one VLAN)" ✓ | = |
| «allowed» | the same allowed VLANs | line 3 "the same allowed VLANs" ✓ | = |
| «native» | and native VLAN | line 4 "the same native VLAN" ✓ | = |
| «suspended» | a mismatch is suspended | t24 keeps full strength (nothing dimmed carries text); BldgSW2's t24 end gets an amber "(s) suspended" tag (lower label lane, end-anchored (680, 254)) and its chips stop | "suspended" end-anchored (362, 240) |
Also on the words: «trunks» line 2 appends " or trunk" (it was typed as "access (one VLAN)" on «mode»).

b6 SAY: "And if a member fails, the bundle carries on with the rest at lower capacity, and spanning tree doesn't recalculate at all."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fails» | a member fails | RuleList fades (its job is done; v2, motion M15); the suspended tag clears; t24 takes an amber what-if cut (A4) | = |
| «carries» | carries on | chips keep riding t23 | = |
| «capacity» | at lower capacity | the hull's label returns as "Po1 · 100 Mbps now" (480, 320) | "Po1 · 100 now" (270, 320) |
| «all» | no STP recalculation | a ✓ tag "spanning tree: no change" (480, 360) (last word: pops whole) | "STP: no change" (270, 352) (v2, phone S4) |

b7 SAY: "So why LACP rather than on? With on, nothing checks that both ends really belong to the same bundle, so a miscabled bundle can make a loop. LACP only bundles links that both ends agree on."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «why» | why LACP | the cut heals; the "no change" tag fades | = |
| «nothing» | with on, nothing checks | an inset in the band: a static "on" bundle between two switches (amber what-if) | lower band inset (y 450–560) |
| «loop» | it can make a loop | an amber loop trace through the inset's three switches | = |
| «agree» | LACP checks first | the inset's link to the third switch gets a neutral ✕ with "LACP: not agreed"; the real Po1 hull glows ✓ (last word: pops whole) | = |
Also on the words: «miscabled» the inset's third switch appears with the cable to it (the «nothing» event draws only the two-switch static bundle).
Also on the words: «belong» the two switches of the inset glow.

Motion: one main mover per beat (the hash box → the bits → the two conversations → the fat train → the meters → the rules
→ the failure → the miscabled inset). Longest run with nothing new: ≤ 12 words.
Phone: SwitchPair phone geometry; HashBox in the center (x 150–390, y 300–346) with its inputs and rule line in the lower
band (y 460 / 496); SpeedMeters y 560 / 610; RuleList y 440–600; the miscabled inset y 450–560.

### 15 · duplex — Speed, duplex, and autonegotiation (`duplex-basics`, new; DuplexLink, CmdCard)
Set from frame 1: DuplexLink with the switch end named "CoreSW · Fa0/2" and the PC "ExamPC2" (headquarters, Lab 31),
the link drawn as one plain line (no lanes yet), no config tags. The SwitchPair and the dock chip have faded.

b0 SAY: "Job three: the old slow PC. First, the settings behind it. Every Ethernet link has two settings that both ends have to agree on. Speed: ten, a hundred, a thousand megabits or more. And duplex."
- v2 (teacher NICE): a signpost, because the slow PC itself returns only in the next scene.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | job three | DockChip "Old slow PC" in the top lane | = |
| «settings» | the settings behind it | the two ends' config slots draw as dashed outlines | = |
| «Ethernet» | every Ethernet link | the link glows end to end | = |
| «agree» | both ends agree | small "?" tags above both ends (the config tag slots) | = |
| «Speed» | speed | both ends' tag line 1 types "speed: 10 / 100 / 1000…" (the choices) | left column (x 24): "speed: 10/100/1G…" (17 characters; v2, phone M5; v2.1, motion nit) |
| «thousand» | up to a thousand or more | "1000…" glows | = |
| «duplex» | duplex | both ends' tag line 2 "duplex: ?" (last word: pops whole) | left column "duplex: ?" |

b1 SAY: "Full duplex sends and receives at the same time. Half duplex takes turns, the old shared hub behavior from chapter one point one, where two senders at once means a collision."
- v2 (beginner S12, checked: hubs and collision domains are chapter 1.1's, not 1.5's).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Full» | full duplex | the link splits into two lanes; chips ride both directions at the same moment | = |
| «time» | at the same time | a "both at once ✓" tag mid-link (480, 206) | (330, 280) start |
| «Half» | half duplex | the lanes merge into one; chips take turns | = |
| «hub» | old shared hub | a small hub glyph tag "1.1: hubs" (480, 206) replacing the ✓ tag | = |
| «collision» | two at once = collision | two chips meet mid-link: a Burst (neutral: normal on a hub) | = |
Also on the words: «senders» two chips start toward each other.

b2 SAY: "By default both ends use autonegotiation. When the link comes up, each port advertises what it can do, and the two pick the best that both support. And the rule if you ever set them by hand: set both ends the same, or neither. Only do it for an old or special device, like some medical equipment, and write it down."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «autonegotiation» | autonegotiation | the link returns to two lanes; a tag "auto" above each end | = |
| «advertises» | each advertises | two chips cross: "I can: 100 · full / half" from each end | = |
| «best» | the best both support | both ends' tags type "100 · full" ✓ | left column "100 · full ✓" at each end |
| «support» | both support | both ends' "100 · full" tags glow | = |
| «hand» | if set by hand | a CmdCard ghost in the band: "speed 100 · duplex full" (amber, what-if) | lower band (y 470) |
| «same» | both the same | the ghost fades; a rule card in the empty center between the ends (480, 350): "both ends the same, or neither" (v2, motion M24) | lower band (y 470) |
| «neither» | or neither | the rule card glows | = |
| «medical→med2» | rarely, for old / special devices | a tag "rarely: old or special devices · write it down" in the band (480, 500) | two lines "rarely: old or special devices" / "· write it down" start-anchored (24, 590 / 614) (v2, phone S8) |

b3 SAY: "One exception: gigabit over copper, one thousand BASE-T, needs autonegotiation left on, even if you fix the speed, because the two ends also use it to agree which one provides the timing signal. And on fiber, the transceiver sets the speed and duplex is always full."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «exception» | one exception | the rule card and the "rarely" tag fade; a tag "exception" in the center (480, 330) (v2, motion M24) | (270, 458) |
| «BASE-T» | 1000BASE-T | it retypes "1000BASE-T: autonegotiation stays on" | two lines (270, 458 / 482) |
| «speed→spd3» | even with a fixed speed | the switch end's config line 1 retypes "speed 1000 (fixed)" (ghost, amber) (no new tag; motion CHECK) | left column line 1 retypes |
| «agree→agree3» | the ends agree on timing | two small arrows cross between the ends | = |
| «timing» | who provides timing | the exception tag's second line "(it also agrees who sets the timing)" (480, 354) | (270, 506) |
| «fiber» | on fiber | a second tag "fiber: speed from the transceiver" (480, 400); the ghost config line returns to "100 · full ✓" | two lines (270, 556 / 580) (v2, phone S9) |
| «full» | always full duplex | it appends " · always full" (last word: pops whole) | (on line 2) |

b4 SAY: "In Lab thirty-one you'll read CoreSW's desk ports with show interfaces status. Each says full and a hundred, with a little a in front of both: the a means autonegotiated. Both ends agreed."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Lab» | Lab thirty-one | the two tags fade; a tag "Lab 31 · step 5" (end-anchored (920, 108)) | the CmdCard's header line "Lab 31 · step 5" (v2, phone S1) |
| «status» | show interfaces status | CmdCard in the band: "CoreSW# show interfaces status" / "Fa0/2  connected  20  a-full  a-100" (≈ 36 characters) | lower band (y 450–530) |
| «hundred» | full and a hundred | "a-full" and "a-100" glow | = |
| «autonegotiated» | a = autonegotiated | a tag "a- = autonegotiated" (end-anchored (920, 444)) | lower band line 2 |
| «agreed» | both ends agreed | both ends' "100 · full" tags glow ✓ (last word) | = |

Motion: one main mover per beat (the two settings → the lanes → the negotiation chips → the exceptions → the CLI line).
Longest run with nothing new: ≤ 12 words.
Phone: DuplexLink phone geometry (switch end (270, 150), PC (270, 400), names right of the icons, config tags in the LEFT
column x 24, ≤ 17 characters a line, lanes x 256 / 284); tags and cards in the lower band y 450–640 (one card at a time,
≤ 2 items).

### 16 · mismatch — Reading the evidence (`duplex-mismatch`, new; DuplexLink, CounterCards)
Set from frame 1: DuplexLink with the switch end renamed "old switch port" and the PC "exam-room PC", a "before the renovation" tag
start-anchored (40, 108); both ends' tags empty; the dock chip stays.

b0 SAY: "Now that old mystery, back before the renovation. Years ago, to fix some other problem, someone set the old switch's port by hand, which feels safe: speed one hundred, duplex full. The PC was left on auto."
- v2 (lead decision 4, beginner M2, teacher NICE): the hand setting was a fix for SOMETHING ELSE, and it turns out to be the
  cause (b7).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «mystery» | the old mystery | the "before the renovation" tag glows | phone tag (24, 108) |
| «Years» | years ago | the switch end glows | = |
| «problem→prob0» | to fix some other problem | a small ghost tag "(another problem)" by the switch end (200, 130) | omitted (spoken) |
| «hand» | set by hand | the switch end's tags type "speed 100 · duplex full" with "(set by hand)" (amber, A4) | left column (x 24): "speed: 100" (146), "duplex: full" (170), "(set by hand)" (194) |
| «safe» | feels safe | a ghost "safe?" tag beside the config (amber) | omitted |
| «full» | duplex full | "duplex full" glows | = |
| «auto» | the PC on auto | the PC end's tag types "auto" (last word: pops whole) | left column (24, 392) "auto" |

b1 SAY: "The PC listens for negotiation and hears nothing. It can still tell the speed from the signal, so it picks a hundred. But it has to guess the duplex, and the standard says: guess half."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «listens» | the PC listens | an "I can: …" chip leaves the PC; no reply comes back | = |
| «nothing» | hears nothing | a neutral ✕ where the reply would be | = |
| «signal» | speed from the signal | the PC's tag types "100 ✓" | left column (24, 392) "speed: 100 ✓" |
| «guess» | it must guess duplex | the PC's tag line 2 "duplex: ?" | (24, 416) "duplex: ?" |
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

b3 SAY: "Because the switch never waits its turn, the collision can come anywhere in a frame. One noticed after the first sixty-four bytes is called a late collision, and on a healthy link it never happens. So the PC's end counts late collisions."
- v2 (teacher S11): why the collisions are LATE.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «waits» | the switch never waits | the 64-byte strip draws in the band (a frame bar, x 120–840, y 450–510); the switch's chip leaves mid-way through the PC's frame on it | strip y 440–480 |
| «anywhere» | anywhere in a frame | a small marker slides along the strip | = |
| «sixty-four» | the first 64 bytes | the strip's first 64 bytes marked "first 64 bytes" | label start-anchored (24, 440), strip y 446–486 |
| «late» | a late collision | a Burst on the strip PAST the mark, tagged "late collision" | tag end-anchored (516, 434) |
| «never#2→never3» | never on a healthy link | a small tag "healthy link: never" (neutral) | omitted (spoken; no room) |
| «collisions» | the PC counts them | the PC's CounterCard: "exam-room PC" / "late collisions ▲ rising" (red, A4) | card 2 (x 274–516, y 500–640), the row on two lines: "late collisions" / "▲ rising" (v2, phone M6) |

b4 SAY: "Here's my question. Those cut-off frames land on the switch. What does the switch's end count?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | a "?" on the empty switch CounterCard slot | card 1 slot (x 24–266, y 500–640) |
| «cut-off» | cut-off frames | a cut-off chip arrives at the switch end | = |
| «count» | what does it count | the "?" pulses (last word) | = |

b5 SAY: "CRC errors. Every frame ends with an FCS, a checksum calculated with a CRC, and a cut-off frame fails it. Fragments shorter than sixty-four bytes are also counted as runts. If you thought of the checksum, you're reading the evidence the right way."
- v2 (beginner S10, lead decision 3): CRC linked to FCS.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «CRC» | CRC errors | the switch CounterCard: "old switch port" / "CRC errors ▲ rising" (red) | card 1, the row on two lines |
| «FCS» | every frame ends with an FCS | the strip's last cell lights "FCS" | = |
| «calculated» | a checksum made with a CRC | the FCS cell gains a sub "= CRC checksum" | = |
| «fails» | the cut frame fails it | a red ✕ on the strip's FCS cell (a fault, A4) | = |
| «runts» | runts | card 1's next row "runts ▲ rising" | card 1 rows 3–4 ("runts" / "▲ rising"; five lines at a 24 pitch fit y 500–640) |
| «evidence» | reading the evidence | both cards glow | = |

b6 SAY: "And the user's view: pings work, because they're tiny, but file copies crawl. It's a classic case of it works, but it's slow."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «pings» | pings work | a ping row ✓ ✓ ✓ in the center (480, 300) | (330, 300) start |
| «tiny» | they're tiny | the ping chips are small | = |
| «crawl» | copies crawl | a copy progress bar crawls (amber) under the pings (480, 330) | (330, 330) |
| «slow» | it works, but it's slow | a tag "works, but slow" (480, 360) (last word: pops whole) | (330, 360) |

b7 SAY: "So the pattern to remember: the half side feels the crash, so it counts late collisions; the full side gets the broken pieces, so it counts CRC errors. The cause was that hand-set port. On the new core, the fix is simple: leave both ends on auto, or set both by hand, the same. Do that, and the errors stop and copies run at full speed. Job three, done."
- v2 (teacher S12: a memory aid; lead decision 4 / beginner M2: the hand-set port was the cause, and the fix is for the new
  core; motion M25: b6's leftovers fade first and the two tags get their own spots).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «remember» | the pattern | b6's ping row, copy bar and "works, but slow" fade; the strip fades; a pattern card in the band "half side: late collisions · full side: CRC" (x 120–840, y 452–512, two halves) | the CounterCards fade; the pattern card y 500–560 (two lines) (v2, phone S10) |
| «crash» | the half side feels the crash | the pattern's first half glows and the PC card's "late collisions" row pulses | the first line glows |
| «pieces» | the full side gets the pieces | the second half glows and the switch card's "CRC errors" row pulses | the second line glows |
| «cause» | the hand-set port was the cause | the switch end's "(set by hand)" gets a ring | = (left column, y 194) |
| «core» | on the new core | both CounterCards fade (they belong to the old switch port; v2.1, teacher N2 / motion N12); the "before the renovation" tag retypes "new core" and the ends rename "CoreSW · Fa0/2" / "ExamPC2" | = (the cards are already gone on phones) |
| «fix» | the fix | a "fix" tag (480, 320) | (270, 600) |
| «auto» | leave both on auto | both ends' tags retype "speed auto · duplex auto" ✓ (the amber clears) | left column "auto · auto ✓" at each end |
| «same» | or both the same | a small alt tag "or: both the same" (480, 350) | omitted (spoken) |
| «stop» | the errors stop | the link redraws as two lanes end to end (full duplex on both ends) and the pattern card glows | the lanes redraw; the pattern card glows |
| «speed» | full speed | a copy bar fills quickly in the center (480, 384, ≤ 150 wide) | omitted (the lower band holds the pattern card and the fix tag) |
| «done» | job three, done | DockChip retypes "Old slow PC ✓ · duplex" (mark `done`; sfx chime on `done7`) | = |

b8 SAY: "On the exam: a duplex mismatch shows late collisions on the half duplex end and CRC errors on the full duplex end. Set both ends the same, or leave both on auto."
- PIN (exam, narrated static card). Phone: the player's pin width.

Motion: one main mover per beat (the forced end → the PC's guess → the collision → the late-collision strip → the
question → the CRC card → the user's view → the fix). Longest run with nothing new: ≤ 12 words.
Phone: DuplexLink phone geometry with the config tags in the LEFT column (x 24, ≤ 17 characters a line); the strip y
446–486 with its labels at y 440; the two CounterCards side by side y 500–640 with two-line rows; the pattern card y
500–560 and the "fix" tag (270, 600) in b7.

### 17 · mtu — MTU and frame sizes (`mtu-sizes`, new; FrameBar [P2], UseChips)
Set from frame 1: FrameBar without the tag cell (Part 1's geometry: desktop bar x 60–900, y 330–378; phone x 24–516, y
400–444), cells outlined, labels off; the DuplexLink has gone.

b0 SAY: "Job four: jumbo frames for the imaging archive. First, the MTU, the maximum transmission unit: the biggest payload a link will carry in one frame."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | job four | DockChip "Imaging archive" in the top lane | = |
| «MTU» | the MTU | a title tag "MTU = maximum transmission unit" centerd (480, 230) (the top lane is the dock chip's) | (270, 300) |
| «payload» | the biggest payload | the data cell lights; its label "Data" types | = |
| «frame» | in one frame | the other cells' labels type (Dst · Src · Type · FCS) (last word: pops whole) | short labels |

b1 SAY: "Last class you added up a full frame: a fourteen-byte header, up to one thousand five hundred bytes of data, and a four-byte FCS. That's one thousand five hundred eighteen, or one thousand five hundred twenty-two with a tag."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Last» | last class's sum | the title tag fades (v2, phone M18 / motion M27); a small "Part 1" tag at the bar's left (60, 312) | (24, 388) |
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
| «Jumbo» | jumbo frames | the "trap" and "exam" tags and the total bracket fade (v2, motion M27: the frame is no longer 1,518); the data cell retypes "≤ 9,000" (`dataText`) and `mtuBracket` "jumbo MTU ≈ 9,000" | = |
| «nine» | nine thousand | `jumboRow`: the 9,000 bar draws (to scale) with its "to scale" tag | = |
| «six» | six standard ones | the six 1,500 bars draw under it, one by one (0.15 s apart) | = |
| «sixth» | a sixth as many frames | the tag "= 6 standard frames" | = |
| «headers» | less work on headers | the six bars' small header blocks glow (six headers vs one) | = |
Also on the words: «scale» the "to scale" tag pulses.

b4 SAY: "Where do they help? Storage traffic, like iSCSI and NFS to a SAN or a NAS from chapter one point two. Virtual machine migrations. And overlays like VXLAN from chapter one point eight, which add headers of their own, so a full-size frame no longer fits in one thousand five hundred."
- v2 (teacher S14): why overlays need a bigger MTU.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «help» | where they help | the jumbo row fades to 0; three dashed UseChips slots (y 140–250) | (y 120–368) |
| «Storage» | storage | chip 1 "storage · iSCSI, NFS" with Glyph `disks` | = |
| «Virtual» | VM migration | chip 2 "VM migration" with Glyph `vm` | = |
| «VXLAN» | overlays like VXLAN | chip 3 "overlays · VXLAN" with the mini WrapBar | = |
| «own» | add headers of their own | chip 3's outer block glows | = |
| «fits» | no longer fits in 1,500 | chip 3's outer block pokes past a small "1,500" tick drawn on the chip | = |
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
| «drops» | drops bigger frames | a ghost what-if: a long chip meets a "1500" gate glyph on CoreSW and stops (neutral: still a what-if) | the gate glyph on CoreSW (270, 160), the chip on the path lane |
| «split» | can't split it | a ghost "split?" with a neutral ✕ above CoreSW (480, 180) | (270, 128) |
| «fragment» | no fragmenting at layer 2 | a tag "layer 2: no fragmenting" (480, 340) (last word: pops whole) | (270, 290) |

b1 SAY: "So picture the imaging server and its archive both set to nine thousand, while CoreSW is still at one thousand five hundred. Think about it for a second: a normal ping, and a big file copy. Which one works?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «server» | the server at 9000 | b0's "catch" tag, the gate, "split?" and the layer-2 tag fade (v2, motion M22a / phone M19); MTU tag "MTU 9000" under the server | = |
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
Also on the words: «dropped→drop2» the red ✕ lands at CoreSW (the «copy» event starts the long chip's run); «Small#2→small2» the "ping ✓" glows.

b3 SAY: "If a router sits on the path, it can split an oversized IPv4 packet, but most systems set a flag in the packet that says don't fragment, so it's dropped there too."
- v2 (teacher S15, beginner S9, lead decision 3): the router condition, and the "don't fragment flag".

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «router» | if a router is on the path | a small router glyph inset in the band (x 60–420, y 460–516) with a packet beside it | lower band |
| «split» | it can split an IPv4 packet | a ghost split of the packet into two halves | = |
| «oversized» | an oversized packet | the packet chip widens | = |
| «flag» | the don't fragment flag | the packet gets a "DF = don't fragment" flag tag (amber) and the split ghost gets a neutral ✕ | = |
| «dropped» | dropped there too | the packet drops with a neutral ✕ (DF forbids the split by design) | = |
| «too» | (beat end) | the inset fades (last word) | = |

b4 SAY: "The test is a ping that's too big for any one-thousand-five-hundred hop, and isn't allowed to fragment. On Windows that's ping minus f, which sets the don't fragment flag, and minus l, the length of the data: eight thousand nine hundred seventy-two bytes. Why that number?"
- v2 (beginner S8, lead decision 3): -f and -l are said aloud.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «test» | the test | the test row, the stuck bar, "MTU mismatch" and the two END "MTU 9000" tags fade, KEEPING CoreSW's amber "MTU 1500" (v2, motion M22b–c); CmdCard (x 40–440, y 84–146) "ping -f -l 8972 <archive>" | CmdCard y 316–372 |
| «hop» | any 1,500 hop | CoreSW's "MTU 1500" pulses | = |
| «fragment» | not allowed to fragment | "-f" glows | = |
| «flag» | -f sets the DF flag | a tag "-f = don't fragment flag" centered (480, 330) | (24, 566) |
| «l» | minus l | "-l" glows | = |
| «length» | the data length | a tag "-l = data length" (480, 356) | (24, 592) |
| «seventy-two» | 8,972 | "8972" glows | = |
| «Why» | why that number? | PacketSum's data block draws "data · 8,972" (x 360–860) (the beat's second-last word) | (x 204–516) |

b5 SAY: "Add the eight-byte ICMP header, and the twenty-byte IP header. Eight thousand nine hundred seventy-two, plus eight, plus twenty, makes exactly nine thousand: the jumbo MTU. If any hop is still at one thousand five hundred, this ping fails while a normal one works."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «ICMP» | 8-byte ICMP header | block "ICMP · 8" slides in left of the data | = |
| «IP» | 20-byte IP header | block "IP · 20" slides in left of ICMP | = |
| «plus» | 8,972 + 8 | the bracket line starts "8,972 + 8" (480, 472) | (270, 490) |
| «twenty→tw5» | + 20 (the first "twenty" alone; "twenty-byte" is another word) | it appends " + 20" | = |
| «exactly» | = 9,000 | it appends " = 9,000" and the bracket closes over all three blocks | = |
| «MTU» | the jumbo MTU | a tag "= the jumbo MTU" after it | phone: line 2 (270, 514) |
| «fails» | fails if any hop is 1500 | the two flag tags fade; a test pair in their place: "-l 8972 ✕ (a 1500 hop)" (480, 330) | the legend slot (24, 566) (v2, phone M20) |
| «works» | a normal one works | "normal ping ✓" (480, 356), under the test pair (last word: pops whole; v2.1, motion N17) | line 2 of the legend slot (24, 592) |
Also on the words: «hop→hop5» CoreSW glows.

b6 SAY: "So Dana's plan for the archive, from Lab thirty-one: list every device on the path, the server's network card, every switch port and link in between, and the storage. Set all of them to nine thousand. Test with the big ping. And keep the storage traffic in its own VLAN, so jumbo frames never meet a device that can't take them."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «plan» | Dana's plan | PacketSum and the test pair fade (CoreSW's "MTU 1500" stays); StepList title "Jumbo plan" (100, 352), steps y 384 / 416 / 448 / 480 (v2, motion M23b) | lower band (y 520–648); the legend slot clears |
| «list» | list every device | step 1 "list every device on the path" | = |
| «card» | the server's network card | the server glows | = |
| «nine» | set all to 9,000 | step 2 "set every one to 9,000"; the three MTU tags type "9000" (CoreSW's retypes from amber "1500") | = |
| «Test» | test with the big ping | step 3 "test: ping -f -l 8972" | = |
| «VLAN» | its own VLAN | step 4 "storage in its own VLAN" | = |
| «them#2→them6» | (beat end) | the StepList glows (last word) | = |
Also on the words: «switch» CoreSW glows; «storage» the storage glows (the «card» event glows the server only); «traffic→traf6» a small "storage VLAN" hull around the path (y 176–310, clear of the StepList).

b7 SAY: "One lab detail matters. CoreSW is a thirty-five sixty, and on it only its two gigabit ports can run jumbo frames. So the server and the archive go on gigabit ports. In the lab you'll check the MTU, one thousand five hundred today, and write that plan. Job four, done."
- v2 (teacher S16: the 1,998 figure dropped, it's lab trivia; SME S17: "its two gigabit ports").

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «detail» | one lab detail | a tag "Lab 31 · step 6" (end-anchored (920, 108)) | the CmdCard's header line "Lab 31 · step 6" |
| «sixty» | a 3560 | CoreSW's name retypes "CoreSW · 3560" | = |
| «gigabit» | its two gigabit ports | CoreSW's links to the server and storage get "Gi" tags | = |
| «archive» | both on gigabit ports | the two links glow with ✓ | = |
| «check» | check the MTU | CmdCard retypes, two lines: "show interfaces FastEthernet0/1" / "→ MTU 1500 bytes" (card y 84–146; v2, motion M23c) | CmdCard y 316–392 (header + two lines; PacketSum is gone by now) (v2, phone S7; v2.1, phone N8) |
| «plan» | write the plan | the StepList glows | = |
| «done» | job four, done | DockChip retypes "Imaging archive ✓ · jumbo plan" (mark `done`; sfx chime on `done7`) | = |

Motion: one main mover per beat (the what-if drop → the ping vs the copy → the DF inset → the command → the three blocks →
the plan → the gigabit detail). Longest run with nothing new: ≤ 12 words.
Phone: HopPath phone geometry (devices y 160, names y 198 / 220, MTU tags y 246, the test row y 290, CmdCard y 316–372 (b7: y 316–392 with its header line),
PacketSum y 400–514, StepList y 520–648) (v2.1, phone N1: synced with the scene table).

### 19 · symptoms — Symptom to setting (`ll-symptoms`, new; np-1-5 RowTable)
Set from frame 1: an empty RowTable (np-1-5) with faint headers "symptom → likely cause → fix" (desktop columns x 60–400 /
410–720 / 730–900 with two-line cells (v2, motion S18), header y 110, rows y 160 / 220 / 280 / 340 / 400 at a 60 pitch;
phone: cards, two to a page, y 90–330 and 350–590, each card's lines 2 and 3 prefixed "cause:" / "fix:" (v2, phone S11)). No dock chip (all four jobs
are done).

b0 SAY: "The exam asks this chapter as scenarios: here's a symptom, which setting fixes it? Here are today's four, plus one from last class."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «scenarios» | scenarios | the headers come to full | = |
| «symptom» | symptom → setting | the header "symptom" and "fix" glow | = |
| «four» | today's four | four dashed row slots | page 1: two card slots |
| «class» | one from last class | a fifth slot with a "Part 1" tag (last word: pops whole) | (on page 3) |

b1 SAY: "A second link between switches added no bandwidth: spanning tree is blocking it, so bundle the links with LACP. Slow transfers, with CRC errors on one end and late collisions on the other: a duplex mismatch, so set both ends the same."
- v2 (the fix is said aloud, as M6 asks for row 3).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «bandwidth» | second link, no bandwidth | row 1 symptom "2nd link added no bandwidth" | card 1 |
| «blocking» | STP blocking it | row 1 cause "spanning tree blocks it" | "cause: STP blocks it" |
| «LACP» | bundle with LACP | row 1 fix "LACP bundle" ✓ | "fix: LACP bundle" |
| «transfers» | slow transfers | row 2 symptom starts "slow ·" | card 2 |
| «CRC» | CRC on one end | it appends " CRC +" | = |
| «late» | late collisions on the other | it appends " late collisions" | = |
| «mismatch» | a duplex mismatch | row 2 cause "duplex mismatch" | "cause: duplex mismatch" |
| «same» | set both ends the same | row 2 fix "auto both, or same" (last word: pops whole) | "fix: auto both, or same" |

b2 SAY: "The whole network floods and freezes right after a cable was added: a loop, with spanning tree off. The fix: spanning tree on, and BPDU guard on the desk ports. Pings work, but large transfers hang: an MTU mismatch, with jumbo frames on some hops only. And from last class: a native VLAN mismatch message means the trunk's two ends disagree on the untagged VLAN."
- v2 (teacher M6, beginner S11, lead decision 3): BPDU filtering (never taught) is dropped; row 3's fix is said aloud.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «freezes» | floods and freezes | row 3 symptom "floods + freezes after a new cable" | page 2, card 3 |
| «loop» | a loop, STP off | row 3 cause "loop: spanning tree off" | "cause: loop, STP off" |
| «guard» | the fix: STP on + BPDU guard | row 3 fix "STP on + BPDU guard" | "fix: STP on + BPDU guard" |
| «Pings» | pings work | row 4's slot glows | card 4 |
| «hang» | big transfers hang | row 4 symptom "pings OK, big transfers hang" | = |
| «mismatch» | an MTU mismatch | row 4 cause "MTU mismatch" | "cause: MTU mismatch" |
| «hops» | jumbo on some hops | row 4 fix "same MTU every hop" | "fix: same MTU every hop" |
| «native» | native VLAN mismatch | row 5 symptom "native VLAN mismatch log" | page 3, card 5 |
| «untagged» | ends disagree | row 5 cause "trunk ends' native VLANs differ"; fix "match both ends" | "cause: native VLANs differ" / "fix: match both ends" |

Motion: one row (or one card) per cue group. Longest run with nothing new: ≤ 12 words.
Phone: cards two to a page (np-1-7 LookAlikes `cards` paging: page [0, 2] → [2, 4] on «freezes» → [4, 5] on «native»), each
card three lines (symptom / cause / fix, 19 / 700, ≤ 34 characters a line).

### 20 · final — Dana's whiteboard, done (`ll-final`, new; Board21B WB_DECK_22B, np-1-7 LookAlikes)
Set from frame 1: the board with all four cards ticked (`done`), no answers yet.

b0 SAY: "Back to Dana's whiteboard. Why did an imaging cable block? Spanning tree broke the loop, and LACP put both cables to work as port channel one. The desk ports: PortFast to start at once, and BPDU guard to shut out switches. The old slow PC: a duplex mismatch from that hand-set port, fixed by letting both ends negotiate. And the archive: nine thousand on every hop, tested with the big ping."
- v2 (lead decision 1: card 1 reads "LACP Po1: both cables in use"; lead decision 4: card 3 names the cause).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Back» | back to the board | the board glows | = |
| «block» | why it blocked | card 1's "blocking" line pulses | = |
| «loop» | spanning tree broke the loop | card 1 glows | = |
| «one» | LACP, port channel one | card 1's answer types "LACP Po1: both cables in use" | two lines "LACP Po1: both" / "cables in use" |
| «PortFast» | PortFast | card 2's answer starts "PortFast +" | = |
| «guard» | BPDU guard | … "BPDU guard" | = |
| «PC» | the old slow PC | card 3 glows | = |
| «hand-set» | from the hand-set port | card 3's answer line 1 "hand-set port:" | = |
| «negotiate» | both ends negotiate | line 2 "auto both ends" | = |
| «hop» | 9000 every hop | card 4's answer "9000 every hop," | = |
| «ping» | big ping test | … "big ping test" (last word: pops whole) | = |

b1 SAY: "Five look-alikes cost the most points. Link aggregation uses every link as one; spanning tree blocks the extra ones. LACP is the open standard, active and passive; PAgP is Cisco's, desirable and auto. Classic spanning tree takes thirty to fifty seconds; rapid takes about one. There's one root port on every switch except the root, but one designated port on every link. And the MTU, one thousand five hundred, is the payload; the frame is bigger."
- v2 (SME M1, lead decision 2: the root bridge has NO root port; motion M28: one column of five cards fills the frame).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «look-alikes» | five look-alikes | the board fades (A8); the heading "Look-alikes" types; LookAlikes `cards` in ONE column of five, cards 840 × 64 at y 104 / 184 / 264 / 344 / 424 (to y 488), first term in the left half, second in the right | `page` [0, 3] |
| «aggregation» | link aggregation ↔ STP | card 1 "link aggregation ↔ spanning tree" (sub "uses all links ↔ blocks extras") | = |
| «blocks» | spanning tree blocks extras | card 1's right half types | = |
| «LACP» | LACP ↔ PAgP | card 2 "LACP ↔ PAgP" (sub "active/passive ↔ desirable/auto") | = |
| «PAgP» | PAgP's modes | card 2's right half | = |
| «Classic» | STP ↔ RSTP | card 3 "STP ↔ RSTP" (sub "30–50 s ↔ about 1 s") | = |
| «rapid» | rapid takes about one | card 3's right half | = |
| «root» | root port ↔ designated | card 4 "root port ↔ designated port" (sub desktop "every non-root switch ↔ every link") | page turns to [3, 5]; sub "non-root switches ↔ every link" (30 characters) |
| «designated» | one designated port per link | card 4's right half | = |
| «MTU» | MTU ↔ frame size | card 5 "MTU ↔ frame size" (sub "1,500 payload ↔ 1,518 / 1,522") | = |
| «payload» | the MTU is the payload | card 5's left half glows | = |
| «bigger» | the frame is bigger | card 5 glows (last word) | = |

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
rowCues ['p', 'l30', 'l31', 'quiz', 'next']; previewRows: true; pagesDesc [['Evening 1 · p7, 9, 10', 'p'], ['p10 STP
tool', 'tool0'], ['Evening 2 · p8, 11', 'eight2'], ['Evening 3 · p12', 'twelve3']] (desktop one line ≈ 64 characters; on
phones teach.js wraps the joined text at 40 characters: "Evening 1 · p7, 9, 10 · p10 STP tool ·" (38) / "Evening 2 ·
p8, 11 · Evening 3 · p12" (v2, phone S15)); labLabel { 'ch2-2-switch-that-routes': 'Lab 31: A Switch That Routes' }
(the plan scene's new option, Component changes); lineCues {
l30: { desc: 'd30', opens: 'o30' }, l31: { desc: 'd31', opens: 'o31' }, next: { desc: 'wireless4' } }; labDesc (this
scene's own, ≤ 30 characters): { 'ch2-2-two-switches-one-loop': 'Evening 1 · STP + LACP', 'ch2-2-switch-that-routes': 'Evening
2 · edge ports + MTU' }; rowDesc { l30: { d: 'Evening 1 · STP + LACP · saves brightwater-2-2-loop.pkt' } (v2, phone S16 / lead decision 7: the save
named; desktop only, a phone lab row keeps its two lines), quiz: { d: 'Evening 3 · on the chapter\'s last page', p:
['Evening 3 · last page of the chapter', '80% finishes the chapter'] }, next: { d: 'Wireless Devices and Technologies', p:
'Wireless' } }; sub { d: 'Before the next chapter · a little over 3 hours, 3 evenings', p: 'About 3 hours · 3 evenings' },
subCue 'evenings0'; footNote { d: 'Keep brightwater-2-2-core.pkt: chapter 2.3\'s Lab 33 opens it', p: ['Lab 30 saves brightwater-2-2-loop.pkt', 'Keep
brightwater-2-2-core.pkt:', 'chapter 2.3\'s Lab 33 opens it'], cue: 'keep', pCues: ['loop1', 'keep', 'keep'], glowCue: 'open4' } (phone: the first line names
Lab 30's save, because a phone lab row has no room for it, and types on b1's «loop#2→loop1», where it is said; `pCues` is a
new default-off footNote option, v2.1); rowPulse { ten0: 'p', agg0: 'p', copy1: 'l30', loop1: 'l30',
room1: 'l30', mismatch1: 'l30', half2: 'l31', voice2: 'l31', rogue2: 'l31', guard2: 'l31', plan2: 'l31', twelve3: 'p',
eighty3: 'quiz', done3: 'quiz', there4: 'next' }. Five rows: desktop rh 72 (y 116–476) + footNote y 500; phone 5 × 80 (y
118–518) + footNote y 552 / 578 / 604.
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
| «tool→tool0» | the page-ten tool | "· p10 STP tool" types (the pagesDesc's last part) | = |
| «ten#2→ten0» | (page ten) | the pages row glows (last word: pulse only) | = |
Also on the words: «aggregation→agg0» the pages row pulses (rowPulse).

b1 SAY: "Then Lab thirty, Two Switches, One Loop, about sixty minutes, the same evening. It opens the file Lab twenty-nine saved, and its first step saves a copy as brightwater two two loop, so Lab twenty-nine's file stays safe. It's today's imaging room by hand, plus one native VLAN mismatch from last class, caused on purpose."
- v2 (teacher S18: no repeat of plan b1's step list; lead decision 7 / phone S16: Lab 30's save is named).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty→l30» | Lab thirty | the Lab 30 row | = |
| «sixty→d30» | about sixty minutes | "~60 min · Evening 1 · STP + LACP · saves brightwater-2-2-loop.pkt" | "~60 min · Evening 1 · STP + LACP" |
| «opens→o30» | opens Lab 29's file | "opens brightwater-2-2-vlans.pkt" | = |
| «copy→copy1» | saves a copy | the row pulses | = |
| «loop#2→loop1» | as brightwater two two loop ("One Loop" in the lab's name is the first) | the row's "saves brightwater-2-2-loop.pkt" glows | the row pulses, and the footNote's FIRST phone line "Lab 30 saves brightwater-2-2-loop.pkt" types now (`pCues`; v2.1, phone N7: it is said here, not in b4) |
| «room→room1» | today's imaging room, by hand | the row pulses | = |
| «mismatch→mismatch1» | a native VLAN mismatch | the row glows | = |

b2 SAY: "Evening two: pages eight and eleven, on speed and duplex and on MTU. Then Lab thirty-one, about sixty minutes, in a new file for headquarters' new core switch. Its first half is last class's SVIs and voice VLAN. Then today's: shut out a rogue switch with BPDU guard, read speed and duplex, and write the jumbo plan."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eight→eight2» | pages eight and eleven | "· Evening 2 · p8, 11" types; the pages row pulses | = |
| «thirty-one→l31» | Lab thirty-one | the Lab 31 row, "Lab 31: A Switch That Routes" (`labLabel`) | = |
| «sixty→d31» | about sixty minutes | "~60 min · Evening 2 · edge ports + MTU" | line 2 |
| «new→o31» | a new file | "new empty file" types | line 3 "new empty file" (lead decision 7) |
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

b4 SAY: "Keep the file Lab thirty-one saves: chapter two point three's Lab thirty-three opens it. Next class is chapter two point three: wireless, from bands and channels to locking Wi-Fi down. I'll see you there."
- v2 (SME M5, phone M7, lead decision 2): only Lab 33 opens brightwater-2-2-core.pkt (Lab 32 opens …2-1-backup.pkt).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Keep→keep» | keep the file | the footNote types | three lines |
| «opens→open4» | Lab 33 opens it | the footNote glows | = |
| «Next→next» | next class: 2.3 | the "Next class: chapter 2.3" row | = |
| «wireless→wireless4» | wireless | its description "Wireless Devices and Technologies" types | "Wireless" |
| «there→there4» | see you there | the row glows once | = |

Motion: one row and its lines at a time. Longest run with nothing new: ≤ 12 words.
Phone: rows 80 tall; each lab row is its label + two lines (Lab 30 "~60 min · Evening 1 · STP + LACP" 32 characters / "opens
brightwater-2-2-vlans.pkt" 31; Lab 31 "Lab 31: A Switch That Routes" / "~60 min · Evening 2 · edge ports + MTU" / "new empty
file"); the pages description two lines (≤ 40 each); the footNote's three lines under the last row (y 552 / 578 / 604).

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
  (label "Lab 31: A Switch That Routes" via the new `labLabel`, "~60 min · L3 switch + phone + PortFast" + "new empty file",
  which the phone row shows as its third line) → "Chapter quiz" ("80% finishes the chapter"). Heights per R2.
  No chain arrows (Lab 30 opens Lab 29's file, which the narration says: "opens the file you saved in Lab twenty-nine";
  Lab 31 is a new file).
- **Homework (homework):** pages 7–12 (pagesDesc "Evening 1 · p7, 9, 10 · p10 STP tool · Evening 2 · p8, 11 · Evening 3 ·
  p12") → **Lab 30** (~60 min, **evening 1**, opens **brightwater-2-2-vlans.pkt** (Lab 29's save), its step 1 saves a copy
  as brightwater-2-2-loop.pkt, which no later lab opens; v2: the save is SPOKEN in homework b1 ("saves a copy as
  brightwater two two loop") and shown on the desktop row and the phone footNote's first line) → **Lab 31** (~60 min, **evening 2**, a **new file** saved as
  **brightwater-2-2-core.pkt**, which chapter 2.3's **Lab 33** opens; its first half is Part 1's SVIs and voice VLAN) → quiz
  (**evening 3**, "on the chapter's last page", 80%) → **Next class: chapter 2.3 "Wireless Devices and Technologies"**. Sub
  "Before the next chapter · a little over 3 hours, 3 evenings" (phone "About 3 hours · 3 evenings"). Evening 1 ≈ 89 min,
  evening 2 ≈ 73 min, evening 3 ≈ 29 min; total ≈ 191 min. Lab-number order; every lab after the pages it needs; each
  reading on the evening of the lab that uses it (the 1.8 round-1 rule). footNote "Keep brightwater-2-2-core.pkt: chapter
  2.3's Lab 33 opens it" (Part 1's suggestion); phone three lines: "Lab 30 saves brightwater-2-2-loop.pkt" (37) / "Keep
  brightwater-2-2-core.pkt:" (30) / "chapter 2.3's Lab 33 opens it" (29). Lab 31's row label is "Lab 31: A Switch That Routes"
  (`labLabel`) and its phone third line is "new empty file".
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
  ("Here's the catch"). Advance organizer: bridge-id b0 ("we'll take it slowly, and do it three times"). Half-time line, with
  praise for getting through the election: lacp b0 (56% of the words, at the spanning tree → link aggregation boundary).
  Normalizing line: slow-link b4 ("And if that took you two passes, that's normal").
- Teacher voice, first person to one learner: open b3 ("Most people's first guess… It's neither"), slow-link b1 ("So here's my
  question for you"), mismatch b4 ("Here's my question"), jumbo b1 ("Think about it for a second"), homework b4 ("I'll see you
  there"). Mix-ups and wrong instincts named FIRST: open b3 (a bad cable / dead port), stp b1 (blocked ≠ shut down), bridge-id
  b2 (the VLAN inside the priority), election b5 (short vs long costs), imaging b0 (the root is random until you set it),
  rstp b2 (thirty, up to fifty), edge b1 (never on a switch port), lacp b0 (more cables won't help), lacp b4 (passive +
  passive), hashing b0 (frames aren't split) and b4 (2 × 1 Gbps ≠ 2 Gbps for one transfer), mismatch b1 (the auto end
  guesses half), mtu b2 (MTU ≠ frame size), jumbo b0 (switches can't fragment), final b1 (five look-alikes).
- What to memorize, with an aid: the four steps (StepsRail, the election pin), the cost table ("cost depends on speed":
  faster is cheaper), "one root port on every switch except the root, one designated port on every link" (final b1), "late collisions on the half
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
| **1.8: order of operations stated loosely** | The election in its strict order (root → root ports → designated → block, with "every port on the root bridge is designated" stated before the designated step); the tie-breaks in order (cost → neighbor's bridge ID → neighbor's port ID; designated: cost → bridge ID); 802.1D states in order with their times; the mismatch in order (forced end stops negotiating → the auto end senses speed → guesses half → collision → stop → resend → CRC on the other end) |
| **1.6: a count never worked out on screen** | Every number is drawn as it's spoken: 32768 + 30 = 32798, 4096 + 30 = 4126, the four place values, 4 vs 4 + 4 = 8, 19 vs 8, 19 = 19 → port ID, 2 copies → 4 → 6, 2 × 100 = 200, 14 + 1,500 + 4 = 1,518, + 4 = 1,522, 9,000 = 6 × 1,500 (to scale), 8,972 + 8 + 20 = 9,000 |
| **1.6: "N blocked" vs the drawing** | Exactly one blocked port in each picture (the pair, both triangles), drawn where the rules put it; the open's "one of the four ports" is drawn at the link, not at an end |
| **1.5 / 1.4: pictures that turn back into text; a payoff as a typed card** | The payoff (lacp b7) is the hull, nothing blocked and both cables carrying chips, not a card; the CLI cards only show what the lab will print and are never the main mover for more than one beat |
| **1.4: a story chip inviting the wrong answer** | No dock chip during the election (the StepsRail owns the top lane), none in symptoms / final; each job's chip changes to "✓ …" only after the narration says "done" |
| **1.4: labels on borders / chips over labels** | SwitchPair's label lanes (R4) keep every port name, role and cost off the links on desktop; ElectionTri's pills are opaque and spaced (checked against the cost circles and icons); every lower band holds ≤ 2 things |
| **1.5: red for success / a word with two meanings** | A4 lists every red; "port" = a switch port in this part, and the one place layer 4 ports appear (hashing b0 / b4) says "TCP or UDP port numbers" in full (v2, teacher M4); "root" is always "root bridge" or "root port", never alone on screen; "cable one / two" = Fa0/23 / Fa0/24 only in hashing |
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
gate). **Result (v2.1, re-run after the confirmation-round fixes): every cue word found, 0 duplicate keys, longest run ≤ 12 in every scene, 0
phone blocks over 38 characters (longest phone phrase 71 characters), 5,071 words, 127 beats, 22 scenes, 4 narrated
pins.** v1's first count found 60 runs of 13–25 words; 13 were cues landing on an EARLIER occurrence of their word (e.g.
«tree» on "Spanning tree", «one» on "dot one D", «thirty» missing "thirty's"), fixed with «word#n»; the rest got their own
events ("Also on the words" lines). v2's rewrite produced 3 cue-count errors and 10 new runs of 13–16 words, all fixed the
same way (and two cues that would have fired on an earlier word: «Small» → «Small#2», «loop» → «loop#2» in homework b1,
whose first "loop" is the lab's name). Numbers: scratchpad p22b/checks.mjs, 20 PASS (v2 adds 4 + 19 = 23, SW2's root port
on the slow link and "the root bridge has no root port" against `stpElect`, and 20 + 15 + 15 = 50).

| scene | words | longest run | scene | words | longest run |
|---|---|---|---|---|---|
| open | 257 | 12 | edge | 320 | 12 |
| title | 8 | 6 | lacp | 279 | 12 |
| map | 59 | 12 | hashing | 356 | 12 |
| plan | 127 | 11 | duplex | 206 | 12 |
| loop | 293 | 12 | mismatch | 336 | 12 |
| stp | 229 | 11 | mtu | 193 | 11 |
| bridge-id | 317 | 11 | jumbo | 350 | 12 |
| election | 411 | 12 | symptoms | 130 | 12 |
| slow-link | 217 | 12 | final | 147 | 11 |
| imaging | 301 | 12 | next | 39 | 8 |
| rstp | 286 | 11 | homework | 210 | 12 |
| | | | **total** | **5,071** | |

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
  twenty-six"; "eight thousand nine hundred seventy-two (bytes)"; "one thousand five
  hundred eighteen / twenty-two"; "one-thousand-five-hundred hop" (jumbo b4: check the hyphens read as spaces); "thirty-five
  sixty" (jumbo b7: a model number, check it isn't "thirty-five, sixty"); "two hundred megabits"; "one-gigabit".
- **Words:** headquarters, headquarters' (open b4, plan b2, homework b2), renovation, neighbor, neighborhood, barricades, loop-free, autonegotiation, autonegotiated, negotiate, desirable, miscabled,
  oversized, fragment, behavior, favorite, mid-frame, cut-off, hundred-megabit, fourteen-byte, eight-byte, twenty-byte,
  four-byte, half-time ("halfway"), redundancy, redundant.
- **v2 additions (new narration; phonemize in context):** "brightwater two two loop" (homework b1: a file name, check
  "brightwater" reads as one word); "the don't fragment flag" (jumbo b3–b4); "minus f, which sets…", "minus l, the length"
  (the letters "eff" / "ell"); "TCP or UDP port numbers" (hashing b0 / b4); "hand-set port" (mismatch b7, final b0); "four
  plus nineteen" (slow-link b2); "advance": "three times: on the book's triangle" (bridge-id b0); "rapid spanning tree, per
  VLAN" (rstp b4); "PVST+" now first spoken in rstp b4; "Lab thirty-three" (homework b4); "a little eh in front of both"
  stays (duplex b4). "Altn" is no longer spoken (imaging b6 says "the alternate, blocking, each written in short form").

## Component changes (shared code)
- **Part 1's np-2-2.js drawings get this part's [P2] extensions** (R4 SwitchPair `links: 2`, `t24`, `roles`, `ports`,
  `cost`, `bundle`, `flows`, `copies`, `stub`, `mini`, and v2's `addrO`, the "alternate" sub on the pill's line, the
  ROOT badge spots; R5 CoreMap `jack4`, `fa4` + `cross`, `rogue`, `errdisabled`, `timers`, and v2's `portTagAt:
  'device'`, `stateCard` and the edge scene's position overrides; R6 FrameBar `mtuBracket`, `totalBracket`, `jumboRow`),
  all default-off so Part 1's frames are unchanged (np-2-2.js is not yet built or shipped); lint each drawing alone in Part
  1's states AND this part's before the scene files are built.
- **v2: ONE new default-off option in teach.js `class-plan`: `labLabel { labId: text }`** (lead decision 6: an option on a
  shared component, with the default unchanged). It replaces a lab row's label (both layouts) for a lab whose title has no
  colon, so teach.js's short name is the whole title: Lab 31's "A Switch That Routes, and a Phone That Shares a Port" (60
  characters with "Lab 31: ") runs into the desktop row's right-hand text and off the phone row. The v1 workaround (and
  Part 1's, its alignment item 12) was a phone `rowDesc` array, but reading teach.js shows that a phone LAB row ignores a
  `rowDesc` array (it builds its own two lines from `labDesc` and the start file), so that fix never takes effect. With
  `labLabel`, the phone Lab 31 row reads "Lab 31: A Switch That Routes" / "~60 min · …" / "new empty file". No shipped video
  passes `labLabel`, so their frames are unchanged (check one shipped intro and one homework frame after the change).
- **v2.1: a second default-off option, `footNote.pCues` [cue per phone line]** (phone N7): each phone footNote line types
  on its own cue; without it every line keeps `cue` (today's behavior). Used only by this part's homework (Lab 30's save is
  said in b1, the core file in b4).
- Everything else in teach.js is used as is: `part-map` (two parts, `recap`, `doneCues`, `chapterPill`, `tags`,
  `brightenCues`), `class-plan` (previewRows, heights, lineCues, labDesc, rowDesc, subCues, videoShort, pagesDesc,
  rowPulse, footNote with three phone lines), `title-icons`.
- **Not changed (lead decision 6):** np-2-1c `RulesRail` (a shipped video's file) — StepsRail is a local copy of its chip
  code with four chips and the digit-in-circle `done` state (motion S2), rather than a `count` option on the shipped one.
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
- **R8 — the alignment list:** append this part's items to Part 1's ONE list (Part 1 v1.1 numbers them 13–18; v2 adds 19–20).
- **R9 — the chapter pronunciation list:** add STP, RSTP, PVST+, MSTP, PAgP, MTU, CRC, FCS, IEEE, err-disabled (both parts
  may say them; Part 1's FrameBar uses FCS).

## Chapter and lab alignment (Part 2's items, appended to Part 1's ONE list as items 13–20)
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
    (duplex b4). v2: the video frames it as an old mystery Dana wants explained "so the new core never repeats it"
    (open b6), and names the hand-set port as the cause (mismatch b7). No edit needed.
19. **Lab 30 step 1's verify (v2, SME S6 / C1, pending a PT check):** "the links are green (amber while spanning tree
    settles, then green)" may not hold for the one port spanning tree keeps blocking, which a Catalyst (and likely Packet
    Tracer) shows differently from a forwarding port. The video never names a light or a color ("the link is up, but the
    port isn't forwarding", open b2; lead decision 5), so nothing depends on it. Optional lab edit after the check: add "(the
    one port spanning tree blocks in step 2 doesn't turn fully on: that's the alternate port)".
20. **Part 1's alignment item 12 fix doesn't take effect (v2, found while revising this plan):** a phone `rowDesc` array is
    ignored on a LAB row (teach.js builds a phone lab row's lines from `labDesc` and the start file), so the Lab 31
    `rowDesc { l31: { p: [...] } }` both intros pass would leave the 60-character label running off the phone row. This part
    uses a new default-off `labLabel` option instead (Component changes); Part 1's intro should pass the same `labLabel`
    (or the lab can gain a colon, Part 1's optional edit).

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
2. **SwitchPair first:** build R4's two-link form and lint it alone in five states (Lab 30 step 2 with the block at the
   middle; step 3 roles with the "alternate" sub on the pill's line and the cost circles at (560, 150 / 278); Po1; the
   storm's copies on both links at once (A7, half a lap apart); hashing's mapping tags) on both layouts before any scene
   file starts.
3. **`labLabel` in teach.js** (Component changes): add the default-off option first, render Lab 31's intro and homework
   rows on both layouts, and diff one shipped intro and one shipped homework frame (they must not change).
4. **Packet Tracer checks (one pass, Lab 30's and Lab 31's files):** the show spanning-tree header text in PT ("Interface
   Role Sts Cost Prio.Nbr Type"; the plan shows four columns), the `show etherchannel summary` line layout (the plan's one
   40-character line), the %SPANTREE-2-BLOCK_BPDUGUARD text, and `show interfaces status`' column order. Adjust the CmdCard
   text to what PT prints (no narration change).
5. **Unit-check ElectionTri's roles** against GuideDiagram's exported logic: `stpElect('SW1', -1)` and `stpElect('SW1', 1)`
   must give exactly the roles the plan draws (election b3–b8, slow-link b0–b4, INCLUDING SW2's root port toward SW1 on the
   slow link, and NO root port on SW1), so the video and the page-10 tool agree (p22b/checks.mjs already does this).
6. **Reset table (stale state, the 1.7 lesson):** election → slow-link «change» clears every role but SW1's two
   "designated" and the hairpin tag, and sets StepsRail chips 2–4 back to dashed; slow-link → imaging: StepsRail all dashed,
   no triangle; imaging b2 «thirty's» hides the CmdCard before the sums; hashing b0 clears Po1's roles; hashing b3 «Many»
   clears HashBox before the many chips; hashing b5 clears the meters before RuleList; mismatch's Set renames both ends
   (never "CoreSW"); jumbo b4 «test» clears the test row, the MTU tags and the stuck bar; jumbo b6 re-types all three MTU
   tags "9000"; final b1 clears the board before the cards. **v2 additions (motion M13–M17, M22, M25, M27, M30; phone M2,
   M14, M18–M19):** open b3 the ghost tag fades on «neither»; loop b1 «off» fades the "loop" tag, «broadcast» the trace,
   b6 «favorite» the what-if frame and its tag; stp b1 «shut» fades "1 path · no loops", «connected» fades "shut down?", b2
   «BPDUs» fades b1's tag; bridge-id b0's phone tag fades on b1 «two», the callback chip on b4 «steps», the sum on b6
   «oldest»; election b1's "32768 + 1" tag fades on «agree», the cost tag on b2 «lower», the phone cost grid folds on b6
   «three», b7 «designated» fades the "4" tags; slow-link b0 «change» keeps only SW1's designated ends, b3 «zero» fades the
   sum lanes; imaging b1 «Dana» fades b0's center tags, b4 «can't» fades "100 Mbps each" and "19 = 19", the ghost tags
   replace each other (A6); rstp b2 «itself» slides the band back before the pings; edge b2 «expect» fades the ghost
   switch, b4 «logs» swaps the state card for the LogLine, b5 «away» fades the LogLine; lacp b7 «spanning-tree» fades the
   S U tag; hashing b0 «hash» fades the hull label, b3 «Many» fades HashBox, inputs, rule line and both mapping tags, b5
   «rules» fades the ghost PCs, destination tags and both center tags, b6 «fails» fades RuleList; mtu b1 «Last» fades the
   title tag, b3 «Jumbo» fades "trap", "exam" and the total bracket; jumbo b1 «server» fades b0's four tags, b4 «test»
   keeps only CoreSW's "MTU 1500", b5 «fails» swaps the flag tags for the test pair; mismatch b7 «remember» fades b6's
   center items and the strip.
7. **Lint targets** (the capture lint's known weak spots, both layouts): SwitchPair's label lanes with roles + port names
   and chips on both links; ElectionTri with all its pills, the three cost circles and the speed labels at once (pill ∩
   cost circle); StpClock at 0, 15, 30 and 50 s and with the 20 s waiting segment inserted; CoreMap's device-end port tags
   with the state card; DuplexLink's left-column phone tags and two-line counter rows; HopPath's two-line names; the
   WB_DECK_22B answers (card 3 "Old slow PC" with its glyph at phone size); the final scene's one column of five cards.
   **v2.2 (motion re-check nits):** measure hashing b0's box text "MAC · IP · (TCP/UDP ports)" (≈ 260–275 units) in the
   280-wide HashBox (≈ 256 inside its padding); if it doesn't fit, fall back to "MAC · IP · (ports)". Check edge b1
   «switch»'s desktop tag "never to a switch" (800, 300) against the CoreSW → jack link (≈ x 718 at y 300); if they touch,
   start-anchor it at (740, 292). The build's capture lint is the final check on every coordinate in this plan.
9. **Packet Tracer check C1 (SME):** look at the blocked port's link dot in Lab 30 after step 3; the narration never
   names a light or a color, so nothing in the video depends on it, but if PT shows it differently from Lab 30 step 1's
   verify text, alignment item 19 applies.
8. **Run every SAY through `scripts/lesson-qa/static.mjs --draft`** once the lesson file exists (the plan's own check used
   the same functions).

## Self-check against the build rules (docs/video-build-standard.md; v2)
- Teaching: every leaf bullet gets what → how → a Brightwater example → a second angle → why (Length); teacher voice (three
  guesses answered next line, praise, check-ins, half-time line, a normalizing line, what to memorize, what can wait); class
  framing (map, intro plan, homework with every lab's number, name, start file and time, and "Next class is chapter two
  point three"). ✓
- Facts match the pages and labs (Addresses and names; alignment items 13–20 say where the files disagree). ✓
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

### Plan review round 1 → v2 (2026-12-21; reviews in /tmp/lesson-review/plan-network-plus-2-2-p2/, with the lead's decisions)
Every MUST-FIX is fixed; the cheap SHOULD-FIXes a learner would notice are taken; the declined items are listed with a
reason. After the edits: plancheck PASS (every cue spoken in its beat, 0 duplicate keys, ≤ 12 words between events in
every scene, 0 phone subtitle blocks over 38 characters, longest phone phrase 71), checks.mjs 20 PASS; 5,057 words, 127
beats, ≈ 33.3 min at 152 wpm (≈ 31.2 at 162).

| Reviewer | Verdict | MUST-FIXes → what changed |
|---|---|---|
| **SME** (231 SAY claims: 221 correct, 8 imprecise, 2 wrong; ~95 screen texts: 2 wrong, 4 imprecise) | 5 MUST, 12 SHOULD | **M1** final b1 now "one root port on every switch except the root, but one designated port on every link"; card 4 sub "every non-root switch ↔ every link" (phone "non-root switches ↔ every link"); the Goals / Predicts / Lessons-applied / election notes say "every port on the root bridge is designated". **M2** slow-link b2 "SW2 keeps its direct link: four beats four plus nineteen", with its pill and sum (4 vs 23). **M3** stp b1 tag "link up · hears BPDUs". **M4** rstp b2: the up-to-20 s wait inserts FIRST, in blocking, the band slides, then slides back for the lab's direct failure (with the SME's SAY line). **M5** homework b4 "chapter two point three's Lab thirty-three opens it". SHOULDs taken: S6 (no light named, lead decision 5), S7 (open b0 "tidied"), S8, S9, S10, S11, S12, S13 (BPDUs only toward the ✕), S14, S15 (BldgSW# prompt), S16 (US spelling throughout), S17 ("its two gigabit ports"); alignment item 19 (C1). |
| **Master teacher** (every rule scored) | 6 MUST, 19 SHOULD, NICE | **M1** hashing b4 rewritten: the payoff follows from the hash (more machines and destinations, a hash that also uses IP addresses and TCP or UDP port numbers), drawn with ghost PCs, destination tags and chips on both links; card 1 "LACP Po1: both cables in use" (lead decision 1). **M2** election b3 no longer uses "designated"; b6 defines it ("the one that forwards onto that link") and draws SW1's ends there; b5 adds "and it forwards". **M3** edge b2 explains why PortFast is still needed with rapid spanning tree (its handshake needs a switch to agree; a PC can't answer), drawn. **M4** hashing b0 "the TCP or UDP port numbers". **M5** imaging b4 teaches the root-port tie order, port priority, and names the trap (the root's port ID, not BldgSW2's own). **M6** symptoms b2 drops "its messages filtered" and says the fix. SHOULDs taken: S1–S15, S17–S19 (S16: the 1,998 figure dropped, see SME S17); NICE taken: TTL acronym, duplex signpost, "feels safe", "the default VLAN", A3 applied in loop b5. |
| **Motion designer** (geometry checked by arithmetic) | 30 MUST, 24 SHOULD | Picture truth: **M1** StpClock's 20 s wait inserted at the start; **M2** BPDU guard / err-disabled tags on the SWITCH's ports in WallLoop; **M3** «gigabit» types row 3; **M4** state chips type on their own words. Collisions / stale state: **M5** chip rule A7 (s 0.75, ≤ 8 characters, half a lap apart; phone dots + legend); **M6** SW1's pills at 30% (phone: a "ends: designated" line); **M7** SwitchPair cost circles at (560, 150 / 278) with "=" between the links; **M8** "alternate" on the pill's line; **M9–M10** imaging b6 card in the center lane, lab tags off ImagingPC's address; **M11** StpClock rows re-spaced, leader tag for the 1 s segment, one comparison tag; **M12** CoreMap port tags at the device ends + a port-state card; **M13–M15** hashing's hull label, arrow route, mapping tags, RuleList fades; **M16–M17, M30** A6 (one tag per spot) and the fades; **M18** phone file tags under WB21_PHONE; **M19** BldgSW sub "3 VLANs"; **M20–M21** bridge-id tags; **M22–M23** jumbo's stale tags and CmdCard / StepList / plan tag places; **M24–M26** DuplexLink tags (center rule card, left-column phone tags); **M27** mtu fades; **M28** final's look-alikes in one column of five; **M29** phone "LAG · NIC teaming". SHOULDs taken: S1 (A8 swaps), S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S23, S24 (no badge); S22 partly (addresses off in hashing). |
| **Blind beginner** (quiz 25/25; 22 from a named beat) | 3 MUST, 13 SHOULD | **M1** = teacher M1 (hashing payoff; lacp b7 adds "in a minute you'll see how they share it"). **M2** job three is an old mystery Dana wants explained (open b6, card "Old slow PC"), the hand setting was a fix for something else (mismatch b0), and it was the cause (mismatch b7, final b0) (lead decision 4). **M3** bridge-id b6 "older switches tend to have lower MAC addresses", with the tag "oldest switch = lowest MAC (not: the first one powered on)". SHOULDs taken: S1 (= teacher M3), S2 ("then half that"), S3 (= teacher M2), S4 ("cost" defined), S5 (rapid-pvst, discarding), S6, S7, S8 (-f, -l said), S9 ("don't fragment flag"), S10 (FCS "a checksum calculated with a CRC"), S11, S12 (hubs = chapter 1.1, checked), S13 (imaging b6 "each written in short form"). |
| **Phone learner** (every phone coordinate placed) | 20 MUST, 17 SHOULD | **M1** pills off the cost circles; **M2** A6 + the center-lane fades; **M3–M4** edge port tags at the device ends, a port-state card, names inside the margin; **M5** DuplexLink phone config tags in the left column; **M6** two-line counter rows, cards y 500–640; **M7** homework b4 (= SME M5); **M8** Lab 31's phone row shows "new empty file" as its third line, with the label via the new `labLabel` (teach.js ignores a phone `rowDesc` array on lab rows, so the 3-line rowDesc couldn't work); **M9** bridge-id phone tags; **M10** ROOT badge left of the stub; **M11** "root · 2 designated"; **M12** hashing phone tags at x 362; **M13** lacp phone cards; **M14** election / slow-link phone grid folds; **M15** "neither"; **M16** wider city blocks; **M17** tree tags not appended; **M18** mtu title fades; **M19** jumbo b0 tags fade; **M20** jumbo phone legend slot. SHOULDs taken: S1 (lab pointers in CmdCard headers), S2–S17 (S16 = lead decision 7: Lab 30's save named). |

**Lead decisions applied:** 1 (hashing payoff, card 1, "TCP or UDP port numbers"), 2 (SME facts), 3 (designated before use,
PortFast with RSTP, imaging b4 trap, symptoms fix, "oldest switch" = MAC, cost / rapid-pvst / discarding defined, -f / -l and
"don't fragment flag", CRC ↔ FCS), 4 (old mystery), 5 (no light named), 6 (every motion and phone MUST; local layouts in the
2.2 scene files; the one shared option, teach.js `labLabel`, is default-off), 7 (Lab 30's save named; Lab 31's "new empty
file" line on phones), 8 (US spelling, no colors named, labels with their numbers, every cue spoken).

**Declined, with reasons:**
- Teacher NICE "move 'why LACP rather than on' (hashing b7) next to lacp b5": keeps hashing's three rule beats (members match,
  a member fails, why not on) together; the reviewer rated it low priority.
- Teacher NICE edge b0 "long enough for its first request for an address to go unanswered": adds a DHCP-timeout claim that
  isn't on 2.2's pages (it's chapter 5.3's), for one clause of motivation.
- Motion "extend RulesRail with a `count` param": np-2-1c is a shipped video's file (lead decision 6); StepsRail stays a
  local copy.
- Motion S22's "HashBox at s 1.2": the convention "never scale text" wins; the box gets more room instead (addresses off,
  x 340–620).
- Phone M8's three-entry phone `rowDesc`: replaced by `labLabel`, because teach.js ignores a phone rowDesc array on lab
  rows (Component changes; alignment item 20).
- SME C3 (a 2960's default `src-mac` load balancing would put both of ImagingPC's conversations on one member in the lab):
  no change; the video never claims the lab shows the split, so no lab pointer is added to hashing.
- SME C4 (with BPDU guard on both wall ports, either or both may err-disable): no change; the narration's "that port
  err-disables" holds.
- Beginner's Q12 / Q25 (voice VLAN wording, SVI vs subinterface): Part 1's pages and Part 1's video; passed to the
  coordinator, no Part 2 change.

**Shared with Part 1 (for the coordinator):** no change to `CHAPTER_2_2_MAP` items or to the learning path. One new
default-off teach.js option, `class-plan` `labLabel { labId: text }`, which BOTH intros should pass for Lab 31 (Part 1's
alignment item 12 phone `rowDesc` fix doesn't take effect on a lab row; this part's alignment item 20). This part's phone
homework footNote now has three lines (Part 2 only). Part 1's chapter pronunciation list may want "neighbor" spelled the US
way if it lists it.

### Confirmation round → v2.1 (2026-12-21; the "## Confirmation (v2)" sections of the same five reviews)
Verdicts: SME, teacher, beginner and phone APPROVE (WITH NOTES); motion NOT YET (8 blockers, all coordinate or fade edits).
Every note below is applied; only one narration line changed in meaning (hashing b4, an accuracy fix). After the edits:
plancheck PASS (every cue spoken in its beat, ≤ 12 words between events everywhere, 0 phone blocks over 38 characters,
longest phone phrase 71), checks.mjs 20 PASS; 5,071 words, 127 beats, ≈ 33.4 min at 152 wpm (≈ 31.3 at 162).

- **Motion blockers.**
  - **N1:** phone legends longer than ≈ 10 characters move to the lower band: loop (270, 600 / 624), hashing (270, 566 / 592). A7 now says so.
  - **N2:** election's three "1 Gbps" labels fade on b4 «four». slow-link b0 «hundred» types "100 Mbps" at (622, 262).
  - **N3:** CoreMap port tags sit under the device names (desktop y 426, phone y 392, the jack's 412). The err-disabled line is at (800, 448). The phone LobbyPC moves to (300, 440), with its link from the phone's left side.
  - **N4:** election b1 tags become "cost = distance" / "lower = closer" (480, 296 / 320; phone 316 / 340).
  - **N5:** rstp b4's comparison tag is end-anchored at (860, 258).
  - **N6:** bridge-id b6 line 2 is "(not: first powered on)". The "=" fades on «oldest». Phone lines are at y 552 / 576.
  - **N7:** election b5's SW3 sum is on two lines at x 712.
  - **N8:** slow-link b3 «zero» pulses the existing "cost 0" tag instead of adding a new "0".
- **Motion non-blocking.**
  - **N9:** the StpClock bracket returns to "≈ 30 s" on «itself».
  - **N10:** the "Lab 30 pair" tag fades while the ghost switch is drawn. The mini pair's BPDU dots start on b0 «spare».
  - **N11:** the merged "discarding" chip lands on the first rapid chip.
  - **N12:** mismatch's CounterCards fade on «core». «stop» redraws the two lanes.
  - **N13:** the phone strip moves to y 446–486, with its labels at y 440.
  - **N14:** imaging b0's tags move to y 306 / 346.
  - **N15:** lacp b0 glows the "root port" pill, not "Root FWD".
  - **N16:** "example bits" fades on hashing b3 «Many».
  - **N17:** "normal ping ✓" goes at (480, 356).
  - Nits taken: stp b1's phone tag on two lines; duplex b0 phone "speed: 10/100/1G…".
- **Phone.**
  - **N1 (stale specs):** ElectionTri now gives SW1's pills at (423, 222) / (537, 222), with no SW1 pills on phones and the "ends: designated" line instead. It also covers the sum lanes at x 712 on two lines, the "cost 0" tag, and the speed labels (fade + slow-link's own). SwitchPair's phone sub is "root · 2 designated". The stp Phone line is x 24–516. jumbo's CmdCard is y 316–372 (b7: 316–392).
  - **N2** = motion N1.
  - **N3** = motion N6.
  - **N4:** imaging b6's clock tag is at (270, 330).
  - **N5:** edge b1's "never to / a switch" is at (466, 244 / 268).
  - **N6** = motion N4.
  - **N7:** the homework footNote's first phone line types on b1 «loop#2→loop1» (new default-off `footNote.pCues`).
  - **N8:** CmdCard heights are y 560–616 for rstp b4 and y 316–392 for jumbo b7.
  - **N9:** homework b0 «tool» types "· p10 STP tool". The strip moves as in motion N13.
  - **S6:** rstp b3's phone «ready» glows the mini pair's lower link; the "ready" segment is dropped.
  - **S17:** edge b5 drops the CmdCard's header line on phones.
- **SME.**
  - **N1:** Lab 30's 2960s hash on MAC or IP only. hashing b4's payoff now says "a hash that also uses IP addresses spreads those uploads over both cables", tagged "hash: MAC + IP". b0 keeps the general port numbers, hedged with "and on some switches".
  - **N2:** the destination tags are "→ LabPC", "→ server 1 (via gw)", "→ server 2 (via gw)" (no "archive"). A new last line says "That matters because every server off our subnet shares one MAC: the gateway's.", with «matters» / «gateway's» drawn.
- **Teacher.**
  - **N1:** hashing b4 says "But on a busy morning there are more conversations: more imaging machines, more destinations…".
  - **N2:** mismatch b7's CounterCards fade on «core». This is the fade option, not the keep-the-names option.
  - **N3:** homework b1 says "…so Lab twenty-nine's file stays safe".
- **Beginner:** APPROVE, nothing to change.

**Declined:** the motion nit on the phone bracket label touching the ping row by ≈ 1 unit is left for the build lint.

**Shared with Part 1 (for the coordinator):** one more default-off teach.js option, `footNote.pCues` (a cue for each phone line). Only this part's homework uses it. CoreMap's `portTagAt: 'device'` now places tags under the device names, and the edge scene's phone LobbyPC override is (300, 440); both are Part 2 only. Nothing changes in the map items, the class-plan rows or `labLabel`.

### Motion re-check → v2.2 (2026-12-21; "## Re-check (v2.1)" in review-motion.md)
Motion re-check: N1–N8 resolved; R1–R3 applied exactly as the reviewer specified, coordinates only; the build's capture
lint is the final check.
- **R1 (election b1):** ElectionTri's BPDU chips draw at `s: 0.75` on desktop and `s: 0.6` on phones. The tag lines
  "cost = distance" / "lower = closer" move to (480, 330) / (480, 354) on desktop and (270, 340) / (270, 364) on phones.
  The ElectionTri spec says so.
- **R2 (hashing b4):** the destination tags are now "→ LabPC", "→ server 1 · gw", "→ server 2 · gw". They are
  start-anchored at x 44 and end before x 205, clear of LabPC's access link. «matters» glows the two "· gw" tags.
- **R3 (edge b2, phone):** LobbyPC's link is L-shaped. It leaves the phone glyph's left edge (≈ (320, 340)), runs left to
  x 300, then drops to LobbyPC's top at (300, 414).
- **Nits:**
  - The phone loop legend retypes "● broadcast copies" on b4 «worse», when the DHCP copies join.
  - Two measurements go under For the build 7 for the build lint to confirm: hashing b0's box text, and edge b1's "never
    to a switch".

No narration, cue or timing changed. plancheck PASS, checks.mjs 20 PASS; 5,071 words, 127 beats, ≈ 33.4 min at 152 wpm.
