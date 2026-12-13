# Network+ 1.6 Network Topologies, Architectures, and Types — video plan

Status: DRAFT v1 — 2026-12-13 (not yet reviewed; see "Review log") · Standard: docs/video-build-standard.md · Models:
docs/video-plans/network-plus-1-5.md (APPROVED v3, built and shipped) and network-plus-1-4.md, with every lesson in their
Review logs and in docs/video-review-panel.md (1.3, 1.4 and 1.5 sections) applied up front (see "Lessons from the 1.3,
1.4 and 1.5 reviews").

## Goals
- Make all **11 official leaf bullets** of objective 1.6 understood (src/data/guides/network-plus/objectives.js): mesh,
  hybrid, star/hub and spoke, spine and leaf, point to point, the three-tier hierarchical model (core, distribution,
  access), collapsed core, and traffic flows (north-south, east-west). **Every bullet is TAUGHT in the video**
  (Coverage below); none is handed only to the reading.
- Supporting ideas the quiz and checks use (all from the chapter's `supporting` list and pages): LAN vs WAN; topology =
  the network's shape; physical vs logical topology (the VPN tunnel and the VLAN examples); single point of failure
  (SPOF); the four things a shape decides (what breaks, cost, growth, troubleshooting); discovering a topology with CDP
  and LLDP (`show cdp neighbors` read as a sentence; PCs don't run it; switch it off toward the provider); "hub" in a
  topology name ≠ the layer 1 hub; hairpinning and why it matters; the airline analogy and where it breaks; leased line,
  wireless bridge, tunnels as logical point to point; /30 and /31 on point-to-point links; the full-mesh formula
  n × (n − 1) ÷ 2 worked from link ends; growth (5 → 10, 10 → 45, 20 → 190); partial mesh; wireless mesh and its
  per-hop airtime cost; naming the shapes of a real network (Brightwater, the pet-supply chain) and the exam rule for
  hybrid; uplink, aggregation, distribution block, policy, VLAN; following a packet through five switches; one
  distribution switch failing, then one core switch; the access switch as the remaining SPOF; why policy sits at
  distribution; the three payoffs of a hierarchy; the roads analogy and where it breaks; why a single building collapses
  core and distribution; when a collapsed core is outgrown; leaf (top-of-rack) and spine; the two strict rules; fabric;
  path cost and ECMP; losing a spine; TTL vs frames without TTL, the broadcast storm and Spanning Tree blocking links,
  so fabrics route at layer 3 (VXLAN named and handed to 1.8); cables = leaves × spines (4 × 2 = 8, 6 × 3 = 18) and how a
  fabric grows; the map convention behind north/south/east/west; where the boundary is drawn; why east-west dominates;
  edge firewalls see north-south only; microsegmentation (and security groups from 1.3 as the cloud version);
  Brightwater's own flows by direction; the "spot what's wrong" traps (leaf-to-leaf links, ACLs on the core).
- Reading-only extras (named in the video at most, detail left to the page): bus and ring (page 1's note: not on
  N10-009; not spoken), the CDP/LLDP holdtime (180 s, Lab 17 explains it), the leaf peer link inside one rack (page 8),
  the spine/leaf port limits in the growth table (page 8), RFC 3021 by name, the look-alike table (page 10). None is a
  leaf bullet.
- Quiz (20 items) + page checks (19, incl. one ordering and one matching) + pretest (5): every item is answerable from
  the video alone (checked item by item: "Quiz map" below).
- Labs (network-plus-guide.js, chapter '1.6'; numbers 17–19). **Only Lab 17 continues the clinic file; Labs 18 and 19
  start new, empty files** (no `startFrom`), so the class plan draws NO chain arrows between the three labs:
  - **Lab 17 "Draw the Map: Discover and Classify the Clinic's Topology"** (40 min, beginner, opens
    **brightwater-1-5-survey.pkt** (Lab 16's save), saves **brightwater-1-6-map.pkt**): set hostnames, `show cdp
    neighbors` on SW1 (R1 on Gig 0/1, ClinicFiber on Fas 0/5), `show cdp neighbors` / `detail` on R1 (SW1 on Gig 0/0,
    ISP on Gig 0/1), ISP (R1, CloudGW; WebHost found with `show ip interface brief`), a shape table (two stars, point to
    point links, hub and spoke around ISP, a logical point-to-point tunnel, hybrid overall), SPOFs (SW1, ClinicFiber and
    the fiber, R1, ISP), flows (KennelPC → Records and R1 → Records syslog east-west; FrontDesk → WebHost and a customer
    → the booking site north-south), `no cdp enable` on R1 G0/1 and G0/2. Chapter 1.7's first lab continues this file.
  - **Lab 18 "Three Clinics: Hub and Spoke, Then Mesh"** (55 min, intermediate, **new empty file**, saves
    **brightwater-1-6-branches.pkt**): HQ / North / South 2911s, links 172.16.1.0/30 and 172.16.2.0/30, loopbacks
    10.0.0.1, 10.1.0.1, 10.2.0.1 /24, static routes (spokes default to HQ), North → South traceroute = 2 hops via HQ,
    HQ powered off = SPOF, a North–South link 172.16.3.0/30 = full mesh, 1 hop, survives HQ off; 10 sites → 45.
  - **Lab 19 "Spine and Leaf: A Small Data-Center Fabric"** (60 min, advanced, **new empty file**, saves
    **brightwater-1-6-fabric.pkt**): Riverside Animal Hospital (where Brightwater's X-rays will be stored); 2911 routers
    play Spine1, Spine2, Leaf1, Leaf2 (Packet Tracer has no data-center switches); AppServer 10.10.1.10, DbServer
    10.10.2.10; four /30 leaf–spine links; two equal static routes per leaf (ECMP); tracert = leaf → spine → leaf (four
    hops counting the server); Spine1 off → traffic continues via Spine2; growth (a third leaf = 2 cables, more spines =
    more bandwidth); flows.

### Quiz map (every item → where the video teaches it)
| Item | Answer | Taught in |
|---|---|---|
| Q1 8 sites, full mesh | 28 | mesh b1–b3 (formula from link ends), b7 pin; clinics b6–b7 (the six-office guess) |
| Q2 Branch A → Branch B, both linked only to head office | via head office | hub-spoke b1 (hairpinning) |
| Q3 least policy, fastest | core | tiers b5 ("as little policy as possible"), tier-walk b7, final b6 |
| Q4 the two spine-and-leaf rules | every leaf to every spine; no leaf-to-leaf | spine-leaf b3, b8 pin |
| Q5 250 staff, three floors | collapsed core | collapsed b0–b2 (Brightwater's three floors) |
| Q6 east-west | between devices inside | flows b1, b3 |
| Q7 one fiber run main building → annex | point to point | p2p b1; hybrid b1 |
| Q8 match the three layers to their jobs | access / distribution / core | tiers b3–b5, b8 pin |
| Q9 why fabrics route at layer 3 | loop prevention would block the extra links | loops b1–b4 (G3) |
| Q10 single point of failure | one part others depend on, no backup | open b2; star b2 (defined) |
| Q11 stars + fiber + hub-and-spoke VPNs | hybrid | hybrid b3, b6 |
| Q12 head-office router fails in hub and spoke | every branch loses every other site | hub-spoke b2, b4 ("strands everybody"); clinics b2 |
| Q13 3 spines, 6 leaves | 18 | fabric-math b1 (the rule), b3 (this exact item) |
| Q14 the leaf is typically | the top-of-rack switch | spine-leaf b2 |
| Q15 full vs partial mesh | full links every pair; partial only where needed | mesh b0, b5 |
| Q16 PoE + VLAN per port | access | tiers b3, b8 pin |
| Q17 what ECMP lets a leaf do | use all its spine links at once | spine-leaf b6 |
| Q18 logical point to point that isn't one cable | a VPN tunnel | shape b2; p2p b1 |
| Q19 "most traffic goes between servers" | spine and leaf | flows b5; fabric-math b4 |
| Q20 why two uplinks per access switch | one distribution switch can fail safely | tiers b4; tier-walk b3–b4 (G2) |
| Checks (19) | — | topology-why: physical vs logical → shape b1–b4; CDP → cdp b0–b2 · star: branch-to-branch path → hub-spoke b1; star weakness → star b2 · point-to-point: leased line → p2p b2; /30 → p2p b4 · mesh: growth → mesh b4; partial → mesh b5 · hybrid: overall topology → hybrid b3, b6; "most real networks" → hybrid b3 · three-tier: inter-VLAN routing + ACLs → tiers b2, b4; ordering (access → distribution → core → distribution → access) → tier-walk b2 · collapsed-core: what it combines → collapsed b1; best fit → collapsed b0 · spine-leaf: path → spine-leaf b4; more bandwidth → fabric-math b2 · traffic-flows: edge firewall vs an attacker inside → microseg b1; customer loading the website → flows b1, microseg b5 · compare (matching three-tier / collapsed / spine and leaf / hub and spoke) → final b4–b5 |
| Pretest (5) | — | star → star b0; 4 routers → mesh b1–b2; access → tiers b3; web → database east-west → flows b1, b4; what connects to a leaf → spine-leaf b2–b3 |

### Coverage (11 leaf bullets → scene)
Star/hub and spoke → star, hub-spoke · point to point → p2p · mesh → mesh, clinics · hybrid → hybrid · core,
distribution, access → tiers, tier-walk · collapsed core → collapsed · spine and leaf → spine-leaf, loops, fabric-math ·
north-south, east-west → flows, microseg. The final scene recalls all eleven in "the chapter in one breath".

## Length
Counted by script from the SAY lines below (6 narrated exam pins included; method in "Motion plan check"):
- **≈ 4,752 words**, 22 scenes, 134 beats → ≈ 32 min at the 150 wpm planning rate, **≈ 29–31 min recorded** (1.5
  recorded 6,203 words in 38.2 min, ≈ 162 wpm, which gives ≈ 29 min; 1.4 ran 155–160 wpm with its pins, ≈ 30 min).
- **One video.** It is under the ~40-minute ceiling, and the chapter's three mechanisms (the full-mesh formula, the
  failure walks through the hierarchy, and the routed fabric with ECMP and its cable count) each need two worked examples
  that build on the shapes before them. A split would also break the labs: Lab 17 needs pages 1–5 and 9, Lab 18 pages
  2–4, Lab 19 pages 8–9, so a Part 1 would end with only Lab 17 and a Part 2 would open with no lab of its own until
  the end. The user's rule is one video up to about 40 minutes.
- Why longer than the overview's "~22 min": that estimate (docs/network-plus-video-plan.md) was made before the
  build standard; this plan gives every idea the what → how → Brightwater example → second example → why pattern, two
  worked failure walks, three think-moments and six exam pins, like 1.5 (estimated 24.5, recorded 38).
- Head-room: up to ≈ 6,300 words (≈ 1,550 more than v1) this stays one video (≈ 40 min). Beyond that, split after `hybrid` (page 5): Part 1 "Shapes"
  (pages 1–5, Lab 17 and Lab 18), Part 2 "Designs and directions" (pages 6–10, Lab 19).
- No spoken durations for the video (the map shows the recorded minutes on screen, on the word "class"); lab times are
  spoken in the homework only.

## Addresses and names (one source of truth: the chapter and the labs)
- **Brightwater Veterinary Clinic**; mentor **Dana**. Clinic LAN 192.168.10.0/24 (never spoken in this video).
- **The clinic map** (the BrightMap drawing; the file Lab 17 opens, brightwater-1-5-survey.pkt = BACKUP_TOPOLOGY):
  **R1** (2911), **SW1** (2960), **FrontDesk**, **ExamRoom**, **Records** (server), **ExamAP** (the exam-room access
  point; the chapter calls it "the exam-room access point"), **ClinicFiber** (switch with the fiber module), **AnnexSW**,
  **KennelPC** (in the kennel annex), **ISP** (the provider's router), **WebHost** (server), **Cloud** (the VPC behind
  CloudGW; drawn as one cloud labelled "Cloud"), **cable modem** (phone label "modem"), **BackupISP**. VetLaptop and
  CableCo are left off the drawing (not needed by the chapter's shapes). The chapter itself uses these lab names in its
  pages (hybrid table, CDP table), so the map shows them; narration says "SW1", "R1", "ISP", "AnnexSW", "KennelPC" with
  SPOKEN fixes (Pronunciation watch-list).
- Ports and CDP (chapter page 1 table = Lab 17 steps 1–2): SW1 sees **R1** on local **Gig 0/1**, R1's port **Gig 0/0**,
  capability R, platform 2911; **ClinicFiber** on local **Fas 0/5**, its port **Fas 0/1**, capability S, platform
  PT-Switch. R1 sees **SW1** on its Gig 0/0 (SW1's Gig 0/1, platform 2960) and **ISP** on its Gig 0/1 (ISP's Gig 0/0,
  2911). CDP announces every **60 s**, LLDP every **30 s**; LLDP = the vendor-neutral standard (IEEE 802.1AB, not
  spoken). PCs, servers and the access point don't run CDP. CDP is turned off on R1's internet-facing ports (Lab 17
  step 6: G0/1 and G0/2).
- R1 ↔ ISP is **203.0.113.0/30** (R1 **.1**, ISP **.2**; Lab 5); the addresses appear on screen in p2p b4 only, never
  spoken. **/30** = exactly two usable addresses; **/31** = two addresses in total, both usable.
- **The Saturday outage** (chapter page 2 example): SW1's power supply failed one Saturday; every device on SW1 went
  offline at once (the video adds the annex, which reaches the clinic through SW1, as Lab 17 step 5 says). Dana kept
  the star and reduced the impact: a **spare switch** on the shelf and SW1 on a **UPS** (battery backup). The time
  ("ten past nine") is the video's own detail.
- **The contractor** (Lab 17 briefing): a new IT contractor starts **next week**; the only diagram is a **photo of
  Dana's whiteboard from last year**.
- **The merger** (chapter page 4 example = Lab 18): Brightwater becomes **HQ**; the two other clinics are **North** and
  **South**. Hub and spoke = 2 links; full mesh = 3. North → South trace: hop 1 **172.16.1.1 (HQ)**, hop 2
  **172.16.2.2 (South)**; after the third link: one hop **172.16.3.2 (South)**; South's LAN **10.2.0.1** (all on screen
  only, in the traceroute card).
- **Riverside Animal Hospital** (Lab 19 briefing; the chapter's "regional animal hospital"): will store Brightwater's
  X-rays; **4 racks, a leaf on each, 2 spines → 8 cables**; a fifth rack = one leaf + 2 cables. Lab 19 builds a
  2-spine, 2-leaf model with routers.
- Other chapter examples used: the nurse in **Building A** opening a file on a server in **Building C** (page 6);
  Brightwater growing to **three floors** (page 7, also Lab 17 step 6's document prompt); the **pet-supply chain**: 40
  stores, a head office, two data centers (page 5); the **booking web server** attack (page 9).
- Numbers spoken (all from the chapter): n × (n − 1) ÷ 2; 4 × 3 = 12 ends ÷ 2 = 6; 5 → 10, 10 → 45, 20 → 190; 6 → 15;
  10 branches → 10 links (hub and spoke); 3 sites → 3 links; 40 buildings → 40 blocks; five switches (access,
  distribution, core, distribution, access) vs three (leaf, spine, leaf); 4 leaves × 2 spines = 8; 6 × 3 = 18; one of
  four uplinks under Spanning Tree; CDP 60 s, LLDP 30 s.

## Chapter text alignment
Places where the chapter pages, the labs and this video don't say exactly the same thing. Nothing here was edited; the
user decides.
1. **The Saturday outage and the annex.** Chapter page 2 ("Brightwater as a star") lists FrontDesk, ExamRoom, Records
   and the exam-room access point going offline when SW1's power supply failed. The video also darkens the annex
   (ClinicFiber, AnnexSW, KennelPC), because the annex reaches the clinic through SW1 Fa0/5, which is exactly what Lab
   17 step 5's verify text says ("every device in the main building and, through ClinicFiber, the annex"). Suggest
   adding "and, through ClinicFiber, the annex" to page 2's example. No contradiction, just more.
2. **The UPS as the fix for a dead power supply.** Page 2 says Dana's fix was "put SW1 on a UPS (battery backup) and
   keep a spare switch on the shelf". A UPS doesn't fix an internal power-supply failure; it protects against mains
   power problems. The video orders it honestly: "She kept a spare switch on the shelf, so a dead switch is a quick swap,
   and put SW1 on a UPS, a battery backup, so a power cut can't take it down either" (star b3). Suggest the same order
   and reason on page 2.
3. **Riverside's name.** Page 8's example is "a regional animal hospital"; Lab 19 names it **Riverside Animal Hospital**
   and the video uses the lab's name. Suggest naming it on page 8 too.
4. **Lab 19's trace has four hops, the chapter says "three switches".** Page 8: leaf → spine → leaf is "three
   switches"; Lab 19 step 4's tracert lists four hops (Leaf1, a spine, Leaf2, then the server). The video says "three
   switches" and the LabStrip says "trace leaf, spine, leaf"; the lab explains its own output. No change needed, noted
   so a reviewer doesn't flag it.
5. **Two "North" clinics.** Lab 18's North/South are linked by private point-to-point links in a model file; chapter 3.5
   later connects a North clinic (NorthR, 10.62.0.0/16) over a site-to-site VPN across the internet. Not a conflict in
   this video (it says only "two other clinics, North and South"), but the later chapter may want one line saying the
   merger's WAN became VPNs.
6. **Hub and spoke "ten branches need only ten links".** Page 2's steps say "a company with ten branches needs only
   ten links" ✓ (the video says the same). The airline analogy table (page 2) and the roads table (page 6) are drawn
   ON the diagrams in the video, never as tables (panel lesson).
7. **Doubling bandwidth.** Page 8's example: "Doubling the bandwidth between racks adds 2 spines, each cabled to all 4
   leaves." The video says "Add a spine, cabled to every leaf" (fabric-math b2, the general rule from the page's growth
   table). Compatible; noted.
8. **CDP timers.** Page 1 and Lab 17 agree (CDP 60 s, LLDP 30 s, holdtime 180 s); the video speaks only the two
   intervals.
Otherwise the video uses the chapter's own examples (the Saturday outage, the clinic map, the merger, the three floors,
the pet-supply chain, the nurse's packet, the booking-server attack, Riverside) and the labs' device names, ports and
addresses.

## Story
- **Cold open (problem):** the class picks up where 1.5 handed off ("Last class, you mapped every link… Today we step
  back and look at the shape"). Last Saturday at ten past nine, every desk at Brightwater went dark at once, including
  the kennel annex: one box, SW1's power supply, and the shape of the network carried the failure everywhere. The
  outage goes on Dana's whiteboard beside three jobs: the contractor's map (starts next week; the only diagram is a
  year-old photo of the whiteboard), the merger with North and South (two links or three?), and Riverside's new data
  center ("why spine and leaf?"). One idea under all four: the network's shape, its topology, and the four things a
  shape decides (what breaks, what it costs, how it grows, how you troubleshoot it).
- **Thread:** the whiteboard's four cards, each solved where its idea is taught and docked as a full-size chip
  (Whiteboard `dock`) while a scene works on it: the outage in `star` b3 (keep the star; a spare + a UPS); the
  contractor's map across `cdp` (let the devices draw it) and `hybrid` (name every shape: a hybrid); the merger in
  `clinics` (full mesh, three links, survives HQ going down); Riverside in `fabric-math` (equal, short paths, built for
  east-west). The four questions come back as small FourQs-style chips on the spoken word wherever a shape answers one
  (star b1–b2, hub-spoke b2, p2p b3 and b5, mesh b1, tier-walk b8, fabric-math b2).
- **The clinic map (BrightMap)** is the running picture for the clinic's own network: it is the outage in the open,
  the physical vs logical views, the CDP walk, the star, the point-to-point links, the hybrid naming and Brightwater's
  flows. It is drawn north-up (the internet side at the top), so `flows` can reuse the map convention it teaches.
- **Payoff (final):** the whiteboard returns with all four cards ticked and two-line answers, then "the chapter in one
  breath" ladder lights every shape and design on its spoken cue, and two traps are shown and fixed on small drawings.

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | Saturday, every desk dark | 247 | topology-why | `shape-open` (new; BrightMap, Whiteboard, FourQs) | — |
| 2 | title | The Shape of a Network | 11 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 75 | — | `part-map` (reused, single part) | — |
| 4 | plan | Class plan | 83 | — | `class-plan` intro (reused) | Labs 17–19 |
| 5 | shape | Physical and logical | 198 | topology-why | `shape-views` (new; BrightMap, ShapeNet) | exam pin |
| 6 | cdp | Let the devices draw the map | 220 | topology-why | `cdp-walk` (new; BrightMap, RowTable) | Lab 17 |
| 7 | star | The star and its weak point | 215 | star | `star-spof` (new; BrightMap) | — |
| 8 | hub-spoke | Hub and spoke | 263 | star | `hub-spoke` (new; ShapeNet, SiteBox) | exam pin |
| 9 | p2p | Point to point | 235 | point-to-point | `p2p-links` (new; BrightMap, ShapeNet) | — |
| 10 | mesh | Full and partial mesh | 321 | mesh | `mesh-count` (new; MeshRing, RowTable) | exam pin |
| 11 | clinics | Two links or three? | 215 | mesh | `tri-clinics` (new; ShapeNet, SiteBox, LogLines) | Lab 18 |
| 12 | hybrid | What real networks look like | 229 | hybrid | `hybrid-names` (new; BrightMap, ShapeNet) | — |
| 13 | tiers | Access, distribution, core | 344 | three-tier | `tier-stack` (new; TierStack) | exam pin |
| 14 | tier-walk | Follow one packet, then break it | 361 | three-tier | `tier-walk` (new; TierStack) | — |
| 15 | collapsed | Collapsed core | 220 | collapsed-core | `collapsed-core` (new; TierStack) | — |
| 16 | spine-leaf | Spine and leaf | 311 | spine-leaf | `fabric` (new; TierStack → Fabric) | exam pin |
| 17 | loops | Why fabrics route | 229 | spine-leaf | `loop-storm` (new; LoopTri, Fabric) | — |
| 18 | fabric-math | Count the cables | 188 | spine-leaf | `fabric-grow` (new; Fabric) | Lab 19 |
| 19 | flows | North-south and east-west | 209 | traffic-flows | `flow-compass` (new; FlowView) | — |
| 20 | microseg | Microsegmentation | 208 | traffic-flows | `microseg` (new; FlowView, BrightMap) | exam pin |
| 21 | final | Dana's whiteboard, done | 203 | compare | `shape-final` (new; Whiteboard, Ladder) | — |
| 22 | homework | Homework | 167 | — | `class-plan` homework (reused) | Labs 17–19 |
| | | **total** (134 beats) | **≈ 4,752** | ≈ 32 min at 150 wpm · **≈ 29–31 min recorded** | | |

(Word counts are counted by script from the SAY lines, pins included; see "Motion plan check".)

New scene components live in `src/components/guide/lessonAnims/np-1-6.js` (the shared drawings below) and one file per
scene group so builders can work in parallel (the 1.3 / 1.4 / 1.5 tooling lesson): `np-1-6a.js` (open … p2p),
`np-1-6b.js` (mesh … hybrid), `np-1-6c.js` (tiers … loops), `np-1-6d.js` (fabric-math … final).

### Conventions used in every scene below (same as 1.3, 1.4 and 1.5)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word as `normWord` sees it (lower case, everything but letters and digits removed), so
  hyphenated words and port names are one cue («north-south» = "northsouth", «top-of-rack», «0/1» = "01", «/30» =
  "30"). The cue KEY is the word itself (normalised) unless written «word→key»; keys are unique within a scene (checked
  by script). Cue words never appear with guillemets outside their own beat (layout notes name other beats' events in
  plain words).
- **Device and exam names are written in their on-screen form** in SAY ("SW1", "R1", "ISP", "Gig 0/1", "/30", "ECMP",
  "VXLAN", "SPOF"), so the subtitle matches the label and the lab; the audio gets a SPOKEN fix for each (Pronunciation
  watch-list). Plain quantities are spelled as spoken ("forty-five", "a hundred ninety"). No addresses are spoken.
- Sound effects point at cue keys. Chimes (payoffs only): star `impact`, clinics `between`, hybrid `room`,
  fabric-math `done`, final `done`.
- **Colour rule:** red only for a real fault (something that should work and doesn't): the dead SW1 and the dark
  devices in the open and star b2, the bad cable in star b1, the failed R1–ISP link in p2p b5, the failed link in mesh
  b0, HQ powered off and the failed ping in clinics, the snowstorm-closed hub in the airline picture, the dead
  distribution / core switch in tier-walk, the dead spine in spine-leaf b7 and fabric-math b5, the broadcast storm's
  links in loops b1, the compromised web server and the reached servers in microseg b1–b2. A choice that is simply
  wrong or a rule doing its job gets the **neutral ✕** (XBadge `tone: 'neutral'`): the absent leaf-to-leaf and
  spine-to-spine links, Spanning Tree's blocked links, the dropped attempts at the microsegmentation fences, CDP
  stopped at R1's internet port, "no separate core". Amber = "this changes / trap / a SPOF that hasn't failed": the
  direct branch link being added, the North–South link being added, hub = SPOF, "+ delay", the access-switch SPOF in
  tier-walk b6, the "≠ roads" tag, the traps in final b6. **No layer colours.** North-south and east-west are told
  apart by arrow STYLE and their tags (north-south solid, east-west dashed), never by colour alone.
- **Never scale text.** A drawing's `scale` (or a layout with smaller devices) scales SHAPES only; every label is drawn
  at full size (≥ 20 desktop / ≥ 19 phone units) in its own lane. No mini maps, no scaled-down cards: a waiting card is
  a Whiteboard `dock` chip; a picture that changes size (the mesh ring from 4 to 20 nodes, the fabric from 4 to 6
  leaves) re-lays out its nodes and keeps its labels full size or drops them (20 nodes carry no labels).
- **Content text is never faint.** Content tags use `--text-primary` or `--text-secondary`; only objects the narration
  sets aside are dimmed (to 25–35%), and nothing dimmed carries a mark or a label the narration needs.
- "Phone:" lines give the 540×675 layout (labels ≥ 19 units, full text colour for content, nothing within 24 units of
  the edge). A beat without a Phone line uses the scene's phone set with the same events.
- **Phone top lane (y 30–62) holds one chip at a time.** When a scene shows a dock chip (end-anchored at x 506) and a
  FourQs callback chip is due, the callback chip takes the lane for 2.5 s (the dock chip fades out and back in); on
  desktop the dock chip is start-anchored at x 40 and the callback chip end-anchored at x 920 in the same lane, both
  visible.
- Nothing is drawn before its word; each beat moves one main thing at a time, secondary events are small (a tag, a
  pulse). Each scene's set is drawn from its first frame; an in-scene stage change fires on the beat's first cue word.

### Shared drawings (np-1-6.js)
Every drawing is linted ALONE (desktop + phone, every state, every label on) before any scene uses it, as 1.4 did with
DoorBuilding and 1.5 with AnnexMap. Device icons are KIT `Device` / `DevShape` (pc, switch, router, server, cloud) and
the access point and cable modem are np-1-2 `Appl` boxes (`wifi`, `modem`), so 1.6 looks like 1.1–1.5. Device scale:
desktop 0.85, phone 0.7 unless a drawing says otherwise; labels are drawn by the drawing in named lanes (never KIT
Device's default label when the lane says otherwise).

**BrightMap** — the clinic's network, north-up, built like np-1-3.js `VpcMap`: one `brightSlots(P)` function returns
fixed slots for every node, link and tag lane on desktop and phone; each node and link takes `o`, `hi` (soft glow),
`dark` (an unpowered device: icon at 35%, LEDs off, a small red dot at its top-right, a fault), `q` (a "?" pill on the
node: unknown); links also take `dash` (unknown / physical-only), `solid` (drawn by discovery), `flow` (moving dashes),
`cut` (red ✕ at the midpoint, a fault) and `stop` (neutral ✕). Hulls (`hull: 'sw1' | 'annex' | 'isp' | 'all'`) are
dashed rounded outlines drawn behind the nodes with a region tag in a fixed tag slot; `tunnel` draws np-1-3 `Tube`
from R1 to the Cloud; `boundary` draws a dashed outline with a tag (LAN, "inside the clinic network").
- Desktop (960×540; nothing above y 70, so the dock lane y 24–64 stays free):
  - North row y 122: **BackupISP** router (150, 122), **ISP** router (480, 122), **Cloud** (820, 130, cloud 0.85); labels
    ABOVE the icons at y 84 ("BackupISP" 102–198, "ISP", "Cloud").
  - Middle row y 228: **cable modem** Appl `modem` (300, 228) label below "cable modem" (300, 272); **R1** router
    (480, 228) label right "R1" start-anchored (514, 235); **WebHost** server (660, 225) label right "WebHost"
    start-anchored (690, 232).
  - Switch row y 335: **SW1** (480, 335) label end-anchored (424, 318) "SW1"; **ClinicFiber** (680, 335) label below
    (680, 388); **AnnexSW** (840, 335) label below (840, 388).
  - Desk row y 445: **FrontDesk** (180, 445), **ExamRoom** (320, 445), **Records** server (480, 445), **ExamAP** Appl
    `wifi` (620, 445), **KennelPC** (840, 445); labels below at y 498.
  - Links: BackupISP–modem (diagonal), modem–R1 (y 228), R1–ISP (x 480), ISP–Cloud (y 122), ISP–WebHost (diagonal),
    R1–SW1 (x 480), SW1 → FrontDesk / ExamRoom / Records (vertical) / ExamAP, SW1–ClinicFiber (y 335, x 526–634),
    ClinicFiber–AnnexSW (the fiber, y 335, x 726–794), AnnexSW–KennelPC (x 840).
  - Annex outline dashed x 776–912, y 280–512, tag "kennel annex" centred (844, 270).
  - Tunnel (Tube, w 22): quadratic from R1's right (505, 222) via (660, 160) to the Cloud's left (782, 138); it passes
    above WebHost (top at 196) and below the ISP–Cloud line (y 122).
  - Tag slots (each used by one tag at a time): `left` (40–300, y 286–380, the free area left of SW1's links: pills at
    (40, 300) and (40, 344), start-anchored); `wanL` "point to point" end-anchored (465, 175) left of R1–ISP; `wanM`
    "point to point" centred (390, 214) above modem–R1; `isp` "hub and spoke" centred (600, 104) above the ISP–Cloud
    line; `tun` end-anchored (920, 196) "logical point to point"; `fib` centred (760, 364) between the ClinicFiber and
    AnnexSW labels; `annexTag` end-anchored (906, 300) inside the annex outline; `sw1Tag` the `left` slot; `top` the
    dock lane's right part, end-anchored at (920, 48).
- Phone (540×675; nothing above y 72 except the top lane y 30–62):
  - North row y 120: **BackupISP** (80, 120), **ISP** (270, 120), **Cloud** (440, 120, cloud 0.55); labels above at y 86
    ("BackupISP" 32–128).
  - Middle row y 236: **cable modem** (80, 236) label below "modem" (80, 280); **R1** (270, 236) label right "R1" (296,
    243); **WebHost** (440, 236) label below (440, 285).
  - **SW1** (250, 360) label end-anchored (212, 345); **ClinicFiber** (420, 360) label above (420, 334) (362–478);
    end devices: **FrontDesk** (80, 470), **ExamRoom** (200, 470), **Records** (330, 470), labels below at y 515
    (FrontDesk 32–128, ExamRoom 157–243, Records 292–368); **ExamAP** (250, 590) label below (250, 637) — the SW1–ExamAP
    link runs straight down x 250, 7 units clear of the ExamRoom label; **AnnexSW** (440, 480) label below (440, 525);
    **KennelPC** (440, 590) label below (440, 637); annex outline x 384–512, y 404–650, tag "annex" end-anchored (506,
    428) (the ClinicFiber–AnnexSW link enters at x ≈ 430, clear of it).
  - Tunnel: straight-ish curve R1 (290, 226) → Cloud (412, 132); it crosses the ISP–WebHost link, which is dimmed
    whenever the tunnel is drawn.
  - Tag slots: `top` lane y 30–62 centred (270, 48) (only when no dock chip is shown); `wanL` end-anchored (250, 180)
    "point to point" (101–250); `wanM` centred (175, 262); `isp` end-anchored (516, 190) "hub and spoke" (378–516,
    between the Cloud and WebHost, above the ISP–WebHost link at that x); `fib` centred (330, 410)
    ("point to point", 255–405; between SW1–ClinicFiber at y 360 and the end-device row); `annexTag` the "annex" slot; `pLeft` start-anchored at x 24, three
    19-unit lines at y 326 / 352 / 378, each ≤ 14 characters (≤ 150 units): the free area left of SW1, above the
    SW1–FrontDesk link (which is at x ≥ 170 there) and left of the "SW1" label (x 180–212, y 331–349); a hub icon fits
    centred at (90, 360). The bottom (y 596–650) is NOT free (devices), so phone captions use `top`, `pLeft` or a slot
    above.

**Whiteboard** (reused from np-1-5.js) with a new `deck` prop (Component change 1): the four 1.6 cards REPLACE
`WB_CARDS` instead of merging over them (the 1.5 icons, car / calendar / cut line, are off). Geometry unchanged
(desktop board x 40–600, y 70–480, cards 262 × 170 at (56,104), (322,104), (56,294), (322,294); phone board x 24–516,
y 70–390, cards 234 × 136). Cards (phone ≤ 19 characters per sub / answer line):
1. "Saturday outage" / "all desks went dark" (red until ticked) · dock "Saturday · all desks dark" (red part "all desks
   dark") → "Saturday outage ✓" · answer "star: SW1 = SPOF" / "→ spare + UPS".
2. "Contractor’s map" / "starts next week" · a small tilted photo (a polaroid frame with a faint scribble, 40 × 34)
   pinned at the card's top-right (where its ✓ lands later; it fades as the ✓ arrives) · dock "Contractor’s map · next
   week" → "Contractor’s map ✓ · hybrid" · answer "stars, links, a hub" / "hybrid, SPOFs found".
3. "Merger" / "North + South" / "2 links or 3?" · dock "Merger · 2 links or 3?" → "Merger ✓ · full mesh" · answer
   "full mesh: 3 links" / "survives HQ down".
4. "Riverside" / "why spine and leaf?" · dock "Riverside · why spine and leaf?" → "Riverside ✓ · equal paths" · answer
   "equal paths, ECMP" / "built for east-west".
Dock chips: desktop start-anchored at x 40, y 30–64 (20 units); phone end-anchored at x 506, y 30–62 (19 units). The
longest dock text ("Riverside · why spine and leaf?", 31 characters) is ≈ 340 units on desktop (x 40–380) and ≈ 345 on
phones (x 161–506).

**FourQs** — a four-row copy of 1.5's FiveQs (same code shape; new icons; Component change 2 explains why it is a new
component and not a FiveQs option): rows "What breaks?" (a link with a gap), "What does it cost?" (a coin), "How does it
grow?" (a node with a "+"), "How to troubleshoot?" (a magnifier).
- Desktop x 620–920: heading at (628, 104) 20 / 800; rows at y 170 / 236 / 302 / 368 (icon at x 648, text 21 / 800 at
  x 676; the longest row, "How to troubleshoot?", ≈ 235 units, ends at x 911); optional note 19 / 600 at +24.
- Phone: heading at (34, 414) 21; rows at y 456 + 44 n (icon at x 52, text 21 at x 84; last row y 588).
- States: `slots` (four dashed empty rows), `compact` (folds into a "4 questions" badge: desktop (780, 470), phone
  (270, 630)), `fold` ("4 questions ✓", desktop (780, 104) / phone (270, 420), final b4), and `chip: n` (one row alone
  as a callback chip: desktop end-anchored at (920, 48); phone in the top lane at (24, 46) start-anchored, swapping with
  the dock chip as the Conventions say).

**SiteBox** — a WAN site: a small building outline (desktop 48 × 40, phone 40 × 34; HQ 1.2× with a flag) with its name
below (20 / 800 desktop, 19 phone) and an optional sub; `o`, `hi`, `dead` (red ✕ badge at the top-right, outline 35%, a
fault), `snow` (a snow cloud over it, used with `dead`), `kind: 'airport'` (the outline cross-fades into a control
tower + runway glyph with a small plane; airline analogy only).

**ShapeNet** — generic nodes + links for the topology pictures that aren't the clinic: nodes `{ id, kind ('pc' |
'switch' | 'router' | 'server' | 'ap' | 'site'), at: [x, y], label, labelAt: [x, y, anchor] }`, links `{ a, b, o, p
(draw progress), hi, dash, cut, stop, flow, style ('solid' | 'dashed') }`, `layouts` (named position sets) with
`layout` + `from` + `k` for a morph (positions blend; labels cross-fade at the new positions, never slide through
other labels), `path: { nodes: [...], p }` (one KIT `Pkt` travelling along a node path), `hulls` (dashed region
outlines with a tag slot each).

**MeshRing** — n nodes on a circle with links that draw one by one, link-end STUBS (a 26-unit line leaving a node toward
its partner, drawn before the link exists) that can join into links, and a node relabel. Routers (s 0.75) for n ≤ 6,
plain dots (r 8) for n = 10 and 20 (no labels). Desktop: centre (270, 300), r 160 (nodes from the top, clockwise; labels
A–D outside the ring at r + 44); the right panel x 520–920 holds the formula (28 / 800 at (540, 120)), the worked line
(22 / 700 at (540, 168)), and a growth `RowTable` (header y 250, rows y 290 / 330 / 370: devices x 560, links x 700,
ports each x 880 end-anchored). Phone: centre (270, 220), r 120; formula (270, 410) 24; worked line (270, 446) 21;
growth rows (single-line, 21) at y 500 / 536 / 572 ("5 → 10 links · 4 ports each").

**TierStack** — the three-tier campus. Two distribution blocks (Building A, Building C), each a dashed outline with a
distribution pair and two access switches; a core pair above; the nurse's PC under Building A's first access switch and
the file server under Building C's first access switch. Links: every access switch to both distribution switches of its
block (an X), the distribution pair link, every distribution switch to both core switches, the core pair link, PC →
access, server → access. Props per node: `o`, `hi`, `dead` (red ✕, a fault), `shield` (a policy shield glyph on the
icon's top-right, 0..1), `ghost` (dashed outline, for "what if"); per link `o`, `hi`, `flow`, `grey`. Variants:
`collapsed` 0..1 (the core pair slides down onto the distribution row and the band labels merge; one building only),
`floors` (the collapsed variant with three access switches "Floor 1 / 2 / 3", R1 and Records on the pair), `servers`
(the PC becomes "server 1", plus "server 2" under the same access switch, for spine-leaf b1).
- Desktop: band labels start-anchored at x 40 (20 / 800, `--text-primary`): "Core" y 107, "Distribution" y 227,
  "Access" y 347 (≤ 134 units, x 40–174). Core C1 (360, 100), C2 (480, 100). Building A outline x 176–384, y 172–512:
  DA1 (230, 220), DA2 (330, 220), AA1 (230, 340), AA2 (330, 340), PC (230, 430) "nurse" below at (230, 477). Building C
  outline x 456–664, y 172–512: DC1 (510, 220), DC2 (610, 220), AC1 (510, 340), AC2 (610, 340), server (510, 430)
  "server" below at (510, 486). Building tags end-anchored inside the outlines: "Building A" (378, 502), "Building C"
  (658, 502). Switches s 0.75 (81 wide). **Right lane x 690–920** for notes (19 / 600, ≤ 21 characters a line) at each
  band's y (core 92 / 116 / 140, distribution 212 / 236 / 260, access 332 / 356 / 380) and for the roads analogy (a
  24-unit glyph at x 704 + text at x 724). **Left lane under each band label** (x 40–168, +26) for nothing but the
  band's analogy glyph in tiers b6 (no text).
- Phone: band labels start-anchored at x 24 (19 / 800), ABOVE each row in the free space left of the diagram: "Core"
  (24, 86), "Distribution" (24, 214) (24–152), "Access" (24, 344). Core C1 (290, 120), C2 (410, 120). Building A outline
  x 156–310, y 196–560: DA1 (190, 250), DA2 (270, 250), AA1 (190, 380), AA2 (270, 380), PC (190, 470) "nurse" (190,
  512). Building C outline x 340–512, y 196–560: DC1 (380, 250), DC2 (470, 250), AC1 (380, 380), AC2 (470, 380), server
  (380, 470) "server" (380, 520). Building tags centred (230, 548) and (426, 548). Switches s 0.5 (54 wide; DC2 443–497).
  Notes: the bottom lane y 590–650, two lines centred at (270, 604 / 632), one band's note at a time.

**Fabric** — spine and leaf. Spines on a top row, leaves on a lower row each sitting on a rack outline with three server
slots; `cables` (an ordered list of leaf–spine pairs, each with `p` draw progress, so cables can draw one by one with a
counter), `paths` (`{ via: spine, from: leaf, to: leaf, style, p }`), `flows` (moving packet trains on paths), `dead`
spine, `stop` dashed links (leaf–leaf, spine–spine) with neutral ✕, `outline` (the "fabric" dashed hull), band labels.
Layouts (positions only; labels never shrink):
- Desktop: band labels "Spine" (40, 127) and "Leaf (ToR)" (40, 307), 20 / 800. Spines y 120: 2 → x 380, 620; 3 → 300,
  500, 700; 4 → 260, 420, 580, 740. Leaves y 300 (s 0.75): 4 → x 230, 410, 590, 770; 5 → 220, 360, 500, 640, 780; 6 →
  220, 340, 460, 580, 700, 820 (s 0.6). Racks x ± 42, y 330–440 (4- and 5-leaf layouts only); rack labels "rack 1 … 4"
  19 / 600 at y 466. Counter pill end-anchored (920, 48) when no dock chip needs that spot (fabric-math puts it at
  (900, 160) under the dock lane, right of the spines).
- Phone: band labels "Spine" (24, 84) and "Leaf (ToR)" (24, 262) (24–130; the first leaf's uplinks pass x ≥ 140 at that
  height); spines y 130: 2 → x 230, 390; 3 → 190, 310, 430; 4 → 170, 270, 370, 470. Leaves y 300 (s 0.55): 4 → x 140,
  250, 360, 470; 5 → 110, 205, 300, 395, 485 (s 0.45) and then "Leaf (ToR)" moves below the racks to (24, 470); 6 → 80,
  160, 240, 320, 400, 480 (s 0.4, no racks). Racks x ± 28, y 330–430. The counter sits end-anchored at (516, 84), right of the
  "Spine" label and above the spines.

**LoopTri** — two triangles side by side: three switches (left) and three routers (right), each with a `frame` (a KIT
`Chip` "broadcast" or "TTL 64") that circles its triangle, `copies` (multiplying chips with a counter), `blocked` (one
link with a neutral ✕ and "blocked"), `ttl` (the chip's number counting down).
- Desktop: switches SA (130, 150), SB (370, 150), SC (250, 330) s 0.8, title "switches (layer 2)" (250, 84), counter
  (250, 430); routers RA (590, 150), RB (830, 150), RC (710, 330) s 0.9, title "routers (layer 3)" (710, 84), TTL note
  (710, 430). A thin divider at x 480 (y 70–470).
- Phone: switches SA (110, 140), SB (430, 140), SC (270, 280), title (270, 96), counter (270, 210) inside the triangle;
  routers RA (110, 440), RB (430, 440), RC (270, 580), title (270, 396), TTL note (270, 512) inside; divider y 350.
- The G3 picture (loops b3–b5): one leaf with four uplinks to four spines (desktop leaf (480, 400), spines y 170 at x
  240, 400, 560, 720; phone leaf (270, 500), spines y 240 at x 120, 220, 320, 420), the second leaf joining in b5
  (desktop (720, 400) with the first moving to (240, 400); phone (410, 500) with the first at (130, 500)).

**FlowView** — a data center seen the traditional way, north-up.
- Desktop: compass (880, 82) (a small cross, r 26; letters 19 / 800 at N (880, 50), E (914, 88), S (880, 126), W (846,
  88)); internet cloud (480, 74) s 0.8, label right "internet" (530, 81); users (two person icons) at (220, 84), label
  "users" (220, 128); edge firewall (KIT `Firewall`) (480, 176), label right "edge firewall" (520, 183); data-center
  outline x 80–860, y 236–512, tag "data center" start-anchored (96, 262) (the tag text changes per scene). Server rows:
  flows (5 servers) at y 390, x 180, 340, 500, 660, 800 ("web", "app", "database", "cache", "login" below at y 445);
  microseg (4 servers) at y 390, x 200, 400, 600, 780 ("booking web", "database", "Records", "backups"). North-south =
  a solid vertical double arrow x 480 from the cloud through the firewall to the web server's row; east-west = dashed
  arcs above the server row (y 330–350) between neighbours. Fences (microseg) = dashed rounded rects around each server
  (± 54, y 336–462) with a small gate glyph on top.
- Phone: compass (470, 76) (letters at (470, 46), (502, 82), (470, 118), (438, 82)); cloud (270, 76) s 0.6, label left
  end-anchored "internet" (222, 83); users (90, 84) label (90, 126); firewall (270, 176) label right "edge firewall"
  (304, 183); outline x 24–516, y 230–650, tag (36, 256). Flows servers: row 1 y 360 at x 110, 270, 430 (web, app,
  database), row 2 y 530 at x 190, 350 (cache, login), labels below (19). Microseg servers 2 × 2: (140, 360) booking
  web, (400, 360) database, (140, 530) Records, (400, 530) backups.

**Ladder** (final) — the chapter in one breath: rows of a small glyph + the design's name (20 / 800). Desktop right
panel x 628–920: heading "The chapter in one breath" (628, 140) 20 / 800; rows at y 176 + 34 n (n = 0 … 9; last 482),
glyph at x 644 (24 units), text at x 668. Phone: under the board, heading (34, 418) 21; two columns of five (x 40 and
x 290, rows y 452 + 40 n; last 612), glyph + text 19. Glyphs: star-topo, hub (a star with a "spoke" highlighted),
p2p (two dots and a line), mesh (four dots, six lines), hybrid (star + line + star), tiers (three stacked bars),
collapsed (two stacked bars), spine-leaf, north-south (a vertical arrow), east-west (a horizontal dashed arrow). The
non-existing Glyph kinds are added to np-1-2.js `Glyph` (Component change 3).

**Reused unchanged:** KIT `Pkt` (np-1-2), `Tube` and `BadgeReader` (np-1-3), `LogLines` (np-1-4; the traceroute card),
`LabStrip` two-line variant (np-1-4; every in-class lab pointer: desktop y 456–520, phone y 570–640; title "Lab N ·
what you'll do" typed on its cue, `sub` typed on its own cue), `RowTable` (np-1-5; the CDP neighbor table and the mesh
growth table), KIT `Firewall`, `Person` (np-1-3), `XBadge` (neutral tone), `Check`, `Burst`, `Pill`, `Arrow`.

---

### 1 · open — Saturday, every desk dark (`shape-open`, new; BrightMap, Whiteboard, FourQs)
Set from frame 1: the BrightMap, complete and healthy (every link solid, LEDs blinking), no tags. The open continues
straight from 1.5's media map, so the first frame IS the clinic.
- Desktop: the clock chip x 40–300, y 30–64 (the dock lane; nothing else uses it in this scene before b3). Media tags
  (b0 only) sit on their links in fixed spots: "Cat 6" centred (250, 400) on SW1–FrontDesk's midpoint lane, "fiber"
  in the `fib` slot (760, 364), "coax" end-anchored (215, 178) left of BackupISP–modem, "1 Gbps" end-anchored (465,
  290) left of R1–SW1, "802.11n" start-anchored (650, 452) right of ExamAP (clear of the SW1–ExamAP link).
- Phone: clock chip start-anchored x 24–220, y 30–62; media tags: "Cat 6" (140, 425), "fiber" (440, 420) left of the
  ClinicFiber–AnnexSW link's top, "1 Gbps" end (258, 305), "coax" start-anchored (92, 185) right of the
  BackupISP–modem link; "802.11n" (330, 590) right of ExamAP. (All 19 units.)

b0 SAY: "Last class, you mapped every link in the clinic: its cable, its speed, its standard. Today we step back and look at the shape all those links make together. Because last Saturday, that shape cost Brightwater a morning."
- SHOW: «mapped» every link lights in a quick sweep from R1 outward; «cable» the three cable tags pop ("Cat 6",
  "fiber", "coax"); «speed» "1 Gbps" pops; «standard» "802.11n" pops; «step» the five tags fade together; «shape» the
  links pulse once, all at once, as one figure; «together» a faint dashed outline traces the whole map's silhouette
  and fades; «Saturday» the clock chip "Saturday" slides in; «morning» SW1 pulses once (amber).

b1 SAY: "At ten past nine, the front desk is booking a patient when the screen freezes. Then the exam room's PC drops. Then the records server, the Wi-Fi, and even the kennel annex across the parking lot. Every desk, all at once."
- SHOW: «nine» the clock chip becomes "Sat 9:10" (the minutes roll in); «booking» FrontDesk's screen glows (in use);
  «freezes» FrontDesk goes `dark` (red dot); «drops» ExamRoom `dark`; «records» Records `dark`; «Wi-Fi» ExamAP `dark`;
  «kennel» ClinicFiber, AnnexSW and KennelPC go `dark` together; «parking» the fiber link dims to grey; «once» the clock
  chip extends: "Sat 9:10 · every desk down" (the second half red; chip x 40–330 desktop, phone end at 330).

b2 SAY: "Dana finds the cause in a minute: one box. SW1's power supply died, and every device that hangs off SW1 went down with it. Nothing else was broken. One part failed, and the shape of the network carried that failure to every desk."
- SHOW: «cause» a magnifier glides from FrontDesk to SW1; «box» SW1 ringed; «supply» a red ✕ badge on SW1 and the red
  tag "power supply failed" (desktop start-anchored (540, 300), x 540–742, between R1's label and ClinicFiber; phone in
  the top lane, replacing the clock chip: "SW1: power supply failed" centred (270, 48)); «hangs» SW1's six links flash red
  one after another; «Nothing» small ✓ on R1, ISP and the Cloud (still up); «failed» SW1's ✕ pulses; «shape→hull» a dashed
  hull draws around SW1 and everything below it, annex included; «desk» the hull pulses once.

b3 SAY: "That outage goes on Dana's whiteboard, next to three more jobs this month. Next week a new contractor starts, and the only network diagram is a photo of this whiteboard from last year."
- SHOW: «whiteboard» the map shrinks into card 1 ("Saturday outage" / "all desks went dark", the sub red) as the board
  draws around it (the clock chip and the red tag fade); «three» three dashed card outlines in slots 2–4; «contractor»
  card 2's title "Contractor’s map" types; «starts» its sub "starts next week"; «photo» a small tilted photo (a polaroid
  frame with a faint scribble of the old map) pins itself to card 2's top-right corner; «year» an amber tag "last
  year" on the photo (out of date).
- Phone: the map shrinks into card 1 at (34, 96); outlines in slots 2–4; the photo at card 2's top-right (≈ (480, 112));
  the amber "last year" tag under the photo at (460, 150), inside card 2's empty answer area.

b4 SAY: "Brightwater is merging with two other clinics, North and South: link them with two lines, or three? And Riverside Animal Hospital, which will store our X-rays, has just rebuilt its data center as something called spine and leaf."
- SHOW: «merging» card 3 "Merger"; «North» its sub "North + South"; «three→card3» its second sub line "2 links or 3?";
  «Riverside» card 4 "Riverside"; «X-rays» a small X-ray film glyph (a dark rectangle with three rib arcs, 30 × 24) at
  card 4's bottom-right; «data» a tiny rack glyph beside it; «spine» card 4's sub "why spine and leaf?".

b5 SAY: "Four jobs, one idea underneath all of them: the network's shape, which is called its topology. And the shape decides four things: what breaks when one part fails, what it costs, how it grows, and how you troubleshoot it."
- SHOW: «Four→jobs» the four cards pulse in turn; «underneath» a heading types in the right panel "The network’s shape"
  (desktop (628, 104) 20 / 800; phone (34, 414)); «topology» it becomes "The network’s shape = its topology" (desktop:
  a second line "= its topology" at (628, 130)); «decides» the heading becomes the one line "What the shape decides"
  and FourQs `slots` draw (four dashed rows); «breaks» row 1 "What breaks?" fills with its broken-link icon; «costs»
  row 2 "What does it cost?"; «grows» row 3 "How does it grow?"; «troubleshoot» row 4 "How to troubleshoot?".
- Phone: heading one line at (34, 414); rows at y 456 / 500 / 544 / 588 (below the board, which ends at y 390).

b6 SAY: "Keep those four questions in mind. Every shape we meet today, I'll ask them again."
- SHOW: «Keep» the four rows fold into the "4 questions" badge (desktop (780, 470); phone (270, 630)); «Every» the badge
  pulses and a small ↺ arrow circles it once; «again» the ↺ settles beside the badge.

### 2 · title — The Shape of a Network (`title-icons`)
visual: `{ kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 1.6', title: 'The Shape of a Network',
sub: 'Network topologies, architectures, and traffic flows.', icons: ['star-topo', 'switch', 'router', 'spine-leaf',
'server', 'cloud'] }`. The title names none of the labs ("Draw the Map", "Three Clinics", "Spine and Leaf"). Desktop:
one line at 72 (22 characters, the one-line limit). Phone: "The Shape of" / "a Network" at 50; sub ≤ 2 lines of ≤ 32.

b0 SAY: "This is chapter one point six: network topologies, architectures, and types."
- SHOW: icons, kicker and title draw from frame 1; «topologies→almost» the sub fades in.

### 3 · map — The chapter map (`part-map`, single part)
visual: chapter "Chapter 1.6 · Topologies and architectures", parts: [{ title: 'Shapes, designs, and flows', minutes:
<recorded>, items: ['Physical vs logical, and CDP', 'Star and hub and spoke', 'Point to point', 'Full and partial mesh',
'Hybrid', 'Access, distribution, core', 'Collapsed core', 'Spine and leaf', 'North-south and east-west'] }], current: 0,
previewCue: 'preview', minutesCue: 'mins', itemCues: ['i1' … 'i9']. Card header "Today's class". Desktop: two columns
(5 + 4). Phone: one column, card y 104–542 (title one line; 9 × 34 = 306 for the items); the aside tags sit under the
card at pAt (270, 580).
Aside (three `tags` entries, as 1.5): "fewer names to memorize", then "+ more pictures to understand", then "★ draw it,
then break it" (cues in b0; all out on b1's first cue). Desktop at (920, 72) end-anchored; phone (270, 580) centred
(the widest, "+ more pictures to understand", 29 characters ≈ 309 units, x 116–425). ★ here means "how this class
works", and the aside's own words say so; no other ★ appears in this video.

b0 SAY: "Here's the map for today: one class. Compared with last time, there are fewer names to memorize and more pictures to understand, so I'll draw every shape, and then break it."
- SHOW: «map→here» the card + "You are here"; «class→mins» "about N min" fades in; «Compared→preview» the nine items fade
  in at 35%, 0.5 s apart (4.5 s); «names» aside 1; «pictures» aside 2; «draw» aside 3 "★ draw it"; «break» it adds ",
  then break it".

b1 SAY: "First the basic shapes: physical and logical, star and hub and spoke, point to point, mesh, and hybrid. Then the designs built from them: the three tiers of a campus, the collapsed core, and spine and leaf. And last, which way the traffic flows."
- SHOW: «shapes→out» the aside fades; items to full on their words: «logical→i1», «spoke→i2», «point→i3», «mesh→i4»,
  «hybrid→i5», «tiers→i6», «collapsed→i7», «leaf→i8», «flows→i9».

### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l17', 'l18', 'l19', 'quiz']; labSlots { cue: 'three', numCue: 'order' } (**no chainCue**: only
Lab 17 continues a saved file; Labs 18 and 19 start new, empty files, so a chain would be false); labDesc (≤ 30 chars,
intro): { 'ch1-6-draw-the-map': 'Map the clinic with CDP', 'ch1-6-three-clinics': 'Hub and spoke, then mesh',
'ch1-6-spine-and-leaf': 'Build a small fabric' }; lineCues { l17: { desc: 'd17', opens: 'o17' }, l18: { desc:
'd18', opens: 'o18' }, l19: { desc: 'd19', opens: 'o19' } }; subCues: { quiz: 'eighty' }. The opens lines come from
`classPlan()`: Lab 17 "opens brightwater-1-5-survey.pkt", Labs 18 and 19 "new empty file". Rows: desktop 6 × 54 = 324;
phone 6 × 80 = 480 ≤ 522 (lab rows two lines: "~40 min · Map the clinic with CDP" / "opens brightwater-1-5-survey.pkt").

b0 SAY: "And here's how it works. This video is today's class. Afterwards, your homework is the chapter's ten pages."
- SHOW: «video→today» today's row highlighted; «ten→p» the pages row "Read pages 1–10".

b1 SAY: "Then three labs in Packet Tracer. Lab seventeen, Draw the Map, opens your file from the last chapter and lets the devices map the clinic for you. Lab eighteen, Three Clinics, starts a new file: hub and spoke, then mesh. Lab nineteen, Spine and Leaf, starts another new file and builds a small data-center fabric. Then the chapter quiz, where eighty percent finishes the chapter."
- SHOW: «three» three dashed lab-row outlines; «Packet→order» they get numbers 1–3; «seventeen→l17» the Lab 17 row;
  «opens→o17» its "opens brightwater-1-5-survey.pkt" types; «devices→d17» its "~40 min · Map the clinic with CDP";
  «eighteen→l18» the Lab 18 row; «starts→o18» its "new empty file"; «hub→d18» "~55 min · Hub and spoke, then mesh";
  «nineteen→l19» the Lab 19 row; «another→o19» "new empty file"; «builds→d19» "~60 min · Build a small fabric";
  «quiz» the quiz row "Chapter quiz"; «eighty» its sub "80% finishes the chapter".

### 5 · shape — Physical and logical (`shape-views`, new; BrightMap, ShapeNet)
Set from frame 1: the BrightMap, healthy, all labels on (the outage is over; the dissolve from the plan lands on it).

b0 SAY: "First, two words you'll hear all day. A LAN, a local area network, covers one site you control: the clinic's switch, its PCs, its servers. A WAN, a wide area network, links sites that are far apart, usually over lines rented from a provider."
- SHOW: «two» two empty tag pills appear (desktop: in the `left` slot at (40, 300) and (40, 344); phone: the `top` lane,
  side by side at (150, 48) and (390, 48)); «LAN» a dashed boundary draws around the inside of the clinic (desktop x
  140–920, y 276–512: SW1's row, the desks and the annex; phone x 30–512, y 318–650) and the first pill reads "LAN";
  «local» it reads "LAN: local area network" (desktop the pill grows right to x ≈ 290; phone "LAN: local area" / the
  boundary glow carries the rest); «switch» SW1 glows; «PCs» FrontDesk and ExamRoom glow; «servers» Records glows;
  «WAN» the links above the boundary glow (BackupISP–modem, modem–R1, R1–ISP, ISP–Cloud, ISP–WebHost) and the second
  pill reads "WAN"; «wide» "WAN: wide area network"; «apart» ISP, the Cloud and BackupISP pulse; «rented» a small
  "rented line" tag in the `wanL` slot beside R1–ISP.
- Phone: pill texts "LAN: local area" (≤ 15 characters, ≈ 160 units) and "WAN: wide area" in the top lane; the boundary
  and the glowing links carry "network".

b1 SAY: "A topology is the shape those links make, and every network has two of them. The physical topology is how the cables actually run: which port plugs into which. The logical topology is how the data actually flows."
- SHOW: «topology» the LAN/WAN pills and the boundary fade; every link pulses; «two→tabs» two tabs replace the pills
  (desktop `left` slot: "Physical" (40, 300), "Logical" (40, 344); phone top lane: "Physical" (190, 48), "Logical"
  (350, 48)); «physical→phys» the Physical tab lights; «cables» every link thickens into a cable (5 units, rounded);
  «port» small plug dots light at both ends of SW1's six links; «logical→logic» the Logical tab lights, the cables thin
  back; «flows» moving dashes run FrontDesk → SW1 → R1 → ISP → WebHost.

b2 SAY: "Here's where they differ. Physically, R1 reaches the cloud through ISP's router and the internet. But the VPN tunnel you built in chapter one point three makes R1 and the cloud's router direct neighbors. Logically, that's one link."
- SHOW: «differ» the Physical tab lights; «Physically» the path R1 → ISP → Cloud highlights (amber) with hop pills "1"
  and "2" on its two links (desktop at (494, 175) and (650, 108); phone (286, 180) and (350, 104)); «internet» the
  ISP–Cloud link pulses; «VPN» the tunnel `Tube` draws from R1 to the Cloud; «three» a tag "chapter 1.3" in the `tun`
  slot; «neighbors» the tube glows and the tag becomes "direct neighbors"; «Logically» the Logical tab lights, the
  physical path dims to grey and its hop pills fade; «link» the tag becomes "logically: 1 link".
- Phone: the two tabs own the top lane, so the phone `tun` tag uses the `isp` slot, end-anchored (516, 190) ("direct neighbors", then "logically: 1 link",
  ≤ 18 characters ≈ 192 units, x 324–516; ISP–WebHost is dimmed while the tunnel shows).

b3 SAY: "A second example, closer to home. Six PCs plugged into one switch are a physical star. Split them into a staff network and a guest network, called VLANs, and logically they become two networks that can only reach each other through a router. And not one cable moved."
- SHOW: «second» the map fades out (0.4 s) while a ShapeNet star draws in its place: a switch at desktop (480, 230)
  (phone (270, 260)) and six PCs on an arc (desktop y 400 at x 180, 300, 420, 540, 660, 780; phone two rows: y 420 at
  x 90, 210, 330, 450 and y 560 at x 150, 390); «Six» the six PCs pop in one by one with their cables; «star» a dashed
  star hull and the tag "physical star" (desktop (480, 172); phone (270, 196)); «staff» the left three PCs get a dashed
  group outline tagged "staff"; «guest» the right three "guest" (phone: PCs 1–3 vs 4–6; the outlines never cross a
  cable); «VLANs» the tags become "staff VLAN" and "guest VLAN"; «two→twonets» the two outlines pulse apart (a gap opens
  between them at the switch); «router» a router draws above the switch (desktop (480, 96); phone (270, 140)) and an
  arrow runs staff PC → switch → router → switch → guest PC, tag "only through a router"; «cable» every cable flashes
  once, tag "cables unchanged ✓".

b4 PIN exam SAY: "On the exam, read the scenario's verbs. If it describes how things are cabled, it's asking about the physical topology. If it describes how data travels, it's the logical one."

### 6 · cdp — Let the devices draw the map (`cdp-walk`, new; BrightMap, RowTable, LabStrip)
Set from frame 1: the BrightMap, healthy (the star from shape b3 dissolves back into the map).
The CDP table lives in the bottom band: desktop window x 40–920, y 400–512 (prompt line y 424 mono 20, header y 452
19 / 700 `--text-secondary`, rows y 478 and 504, 20 / 700); columns: Device ID x 64, Local intf x 250, Capability x 410,
Platform x 560, Port ID x 740. Phone window x 24–516, y 440–650: prompt (36, 466) mono 19; two-line rows (RowTable
phone form) at y 512 / 538 and 586 / 612: line 1 "R1 · Gig 0/1 · R" (device, local port, capability), line 2 "2911 ·
port Gig 0/0" (platform, port ID); a header line "Device · my port · type" (36, 492) 19 `--text-secondary`. While the
table shows, the desk devices and the annex (the band it covers) are at 0, which the narration sets up in b0 ("no
diagram": the end devices are unknown).

b0 SAY: "Now the contractor's problem: a network with no diagram. You don't have to guess. Cisco devices run CDP, the Cisco Discovery Protocol, and most vendors, Cisco included, also support a standard that does the same job: LLDP."
- SHOW: «contractor's» card 2's dock chip "Contractor’s map · next week" slides into the dock lane; «diagram» every link
  fades to a faint dashed line and the end devices (FrontDesk, ExamRoom, Records, ExamAP, KennelPC) fade to 25% with a
  "?" pill each; «guess» the "?" pills pulse once and the end devices and annex fade out (the table's band clears);
  «CDP» SW1, R1, ISP and ClinicFiber each send out two rings; a tag "CDP" (desktop in the dock lane's right part,
  end-anchored (920, 48); phone centred (270, 470)); «Discovery» the tag types ": Cisco Discovery Protocol"; «standard»
  it adds " · standard:"; «LLDP» it adds " LLDP" (desktop: "CDP: Cisco Discovery Protocol · standard: LLDP", 46
  characters at 19 ≈ 490 units, x 430–920, right of the dock chip, which ends at x ≈ 360; phone two lines centred at
  y 470 / 500: "CDP: Cisco Discovery Protocol" and "standard: LLDP").

b1 SAY: "Every minute or so, each switch and router announces its name, its model, and the port it's using to whatever is plugged into it: CDP every sixty seconds, LLDP every thirty."
- SHOW: «minute» a small timer ring sweeps once beside SW1 (desktop (548, 300); phone (310, 330)); «announces» R1 sends
  an announcement chip (KIT `Chip`) down its link toward SW1; «name» the chip reads "R1"; «model» "R1 · 2911"; «port»
  "R1 · 2911 · Gig 0/0"; «plugged» the chip lands on SW1, which glows; «sixty» the tag lane changes to "CDP: every 60 s";
  «thirty» it adds " · LLDP: every 30 s" (phone: second line "LLDP: every 30 s").

b2 SAY: "So on SW1 you type show cdp neighbors, and it lists every directly connected device that runs CDP."
- SHOW: «SW1» SW1 glows and the tag lane clears; «type» the table window draws in the bottom band with the prompt
  "SW1# show cdp neighbors" typing; «lists» the header row types ("Device ID · Local intf · Capability · Platform · Port
  ID"; phone "Device · my port · type"); «directly» row 1 types: "R1 · Gig 0/1 · R · 2911 · Gig 0/0"; «runs» row 2:
  "ClinicFiber · Fas 0/5 · S · PT-Switch · Fas 0/1".

b3 SAY: "Read each row as a sentence. R1, a 2911 router, is plugged into my port Gig 0/1, on its own port Gig 0/0. ClinicFiber, a switch, is on my port Fas 0/5."
- SHOW: «sentence» row 1 highlights; «R1→r1row» its Device cell rings and the R1–SW1 link draws solid on the map;
  «router» the Capability "R" and Platform "2911" cells ring; «0/1→my» the Local "Gig 0/1" cell rings and a port tag
  "Gig 0/1" appears at SW1's end of the link (desktop start-anchored (490, 300), right of the link; phone start
  (268, 330)); «0/0→own» the Port
  ID cell rings and a tag "Gig 0/0" at R1's end (desktop start (490, 268), just under R1; phone start (296, 276)); «ClinicFiber» row 2
  highlights and the SW1–ClinicFiber link draws solid; «switch» its "S" cell rings; «0/5→fa05» its Local cell rings and
  a tag "Fas 0/5" under that link near SW1 (desktop centred (580, 360); phone centred (335, 382)).

b4 SAY: "Notice who's missing: the PCs, the records server, the access point. They don't run CDP, so you find them from the switch's MAC address table, from chapter one point one, or by following the cables."
- SHOW: «missing» the table fades and the end devices return at 25% with their "?" pills; «PCs» FrontDesk and ExamRoom's
  pills pulse; «access» Records' and ExamAP's pills pulse; «run» a tag "no CDP" (desktop `left` slot (40, 344);
  phone `pLeft` line 1); «MAC» the four desk links draw solid one after another and the devices
  return to full, each "?" replaced by its name; «chapter→ch11» a small tag "MAC table · chapter 1.1" in the `left`
  slot under "no CDP" (phone `pLeft` lines 2–3: "MAC table" / "chapter 1.1"); «cables» the ClinicFiber–AnnexSW fiber and AnnexSW–KennelPC draw solid and
  the annex returns.

b5 SAY: "Then you hop to R1 and ask again, and keep walking, device by device, until the whole map is drawn. That's Lab seventeen."
- SHOW: «hop» a "you are here" marker (a small purple pin) moves from SW1 up to R1; «again» the table window returns with
  "R1# show cdp neighbors" and two rows ("SW1 · Gig 0/0 · S · 2960 · Gig 0/1", "ISP · Gig 0/1 · R · 2911 · Gig 0/0")
  while the R1–ISP link draws solid (the desks fade out again under the table); «walking» the marker hops to ISP and the
  ISP–Cloud link draws solid; «drawn» the table fades, every remaining link draws solid, all devices return: the map is
  complete; «seventeen» the LabStrip (two-line) "Lab 17 · let CDP draw the clinic’s map" with sub "then name every shape
  on it" (typed on the same cue, 0.6 s later).

b6 SAY: "One habit to take with you. CDP tells anyone on the link your model and software version. Inside the clinic that's handy. On the link to the internet provider, it's free information for an attacker, so in that lab you'll switch it off there."
- SHOW: «habit» the LabStrip fades and the R1–ISP link highlights; «anyone» an announcement chip appears at R1 heading up
  the link; «software» it reads "R1 · 2911 · IOS 15"; «Inside» a twin chip goes down to SW1 with a ✓ "inside: handy"
  (desktop `left` slot; phone `pLeft` line 1); «provider» the up-chip reaches ISP; «attacker» a small person icon (np-1-3
  `Person`) appears left of ISP (desktop (410, 130); phone (200, 140), clear of ISP's links) with an eye glyph; «off» R1's ISP-facing port gets
  a tag "no cdp enable" (the `wanL` slot) and the next up-chip stops at R1 with a neutral ✕.

### 7 · star — The star and its weak point (`star-spof`, new; BrightMap)
Set from frame 1: the BrightMap, complete; the dock lane empty.
- New PC (b1): desktop (80, 360) with label "new PC" (80, 413) (x 48–112) and a cable to SW1's left side; phone (80,
  560), label (80, 607), its cable to SW1 passing left of ExamRoom (x ≈ 156 at y 470, x ≈ 118 at the ExamRoom label's
  baseline).
- Closet outline (b0): a dashed rounded rect around SW1 (desktop x 410–550, y 300–370), tag "network closet" in the
  `left` slot (40, 300) (x 40–189; the FrontDesk link runs below it). The b0 "star" tag uses the `top` slot
  (end-anchored (920, 48)). Phone: outline x 200–300, y 336–384; the "star" tag and then the "network closet" tag take
  the top lane (270, 48) in turn.
- UPS and spare (b3): UPS box (desktop (390, 265), 50 × 36, a battery glyph inside; tag "UPS" end-anchored (356, 272);
  phone (150, 300), tag "UPS" end (118, 306)); spare switch on a shelf line (desktop (580, 280) s 0.7, tag "spare" above
  (580, 258)); phone: the free spots near SW1 are taken by cables and labels, so the spare is a small switch icon +
  "spare" chip in the top lane, centred (270, 48), which slides toward SW1 and back in b3.

b0 SAY: "Let's name the most common shape of all: the star. Every device connects to one central device, and to nothing else. Almost every wired office is a physical star: each PC, server, and access point has its own cable back to a switch in the network closet."
- SHOW: «shape» everything except SW1 and the six devices on its links dims to 25%; «star» a dashed star hull around SW1
  and its devices, tag "star" in the `top` slot (phone top lane); «central» SW1 glows; «else» a dashed line between
  FrontDesk and ExamRoom with a neutral ✕ (no device-to-device links); «PC» FrontDesk and ExamRoom flash; «server»
  Records flashes; «access» ExamAP flashes; «cable» SW1's six links redraw one by one from each device to SW1; «closet»
  the closet outline and its tag "network closet".

b1 SAY: "That makes a star easy to grow: a new device is one more cable. And easy to troubleshoot: a bad cable takes down only the device on it."
- SHOW: «grow» the FourQs chip "How does it grow?" (desktop end-anchored (920, 48); phone top lane), the closet tag
  fades, and a new PC slides in with its cable to SW1; «cable→pluscable» a "+1 cable" tag on that cable; «troubleshoot» the chip becomes "How to troubleshoot?";
  «bad» the SW1–ExamRoom link gets a red ✕ and ExamRoom goes `dark` (a fault); «only» small ✓ on the other devices.

b2 SAY: "Its one weakness is the center. If SW1 fails, everything on it is cut off, which is exactly what happened last Saturday. A part that everything else depends on, with no backup, is called a single point of failure, or SPOF."
- SHOW: «weakness» the chip becomes "What breaks?"; the new PC fades and ExamRoom's link heals; «center» SW1 ringed;
  «fails» a red ✕ badge on SW1; «cut» every device on SW1 goes `dark` (the open's picture, quickly); «Saturday» card 1's
  dock chip "Saturday · all desks dark" slides into the dock lane (red part "all desks dark"); «depends» thin arrows run
  from each dark device to SW1; «backup» a dashed empty slot beside SW1 tagged "no backup" (desktop (580, 280), where the
  spare will land; phone top lane, swapping with the dock chip); «single» the tag "single point of failure" (desktop
  `left` slot, two lines "single point" / "of failure"; phone `pLeft` lines 1–2, "single point" / "of failure"); «SPOF» it adds "(SPOF)" (desktop a third line at y
  388; phone `pLeft` line 3).

b3 SAY: "So did Dana change the shape? No. A star is still the right design for desks. She kept a spare switch on the shelf, so a dead switch is a quick swap, and put SW1 on a UPS, a battery backup, so a power cut can't take it down either. Same shape, much smaller impact."
- SHOW: «shape→keep» the star hull pulses; «No» the hull gets a ✓ and the tag "keep the star"; «desks» the desks pulse;
  «spare» a spare switch fills the dashed "no backup" slot (on its shelf line); «shelf» the shelf line draws under it,
  tag "spare"; «swap» the spare slides toward SW1 and back (one quick amber pulse: "this is how it changes"); «UPS» the
  UPS box draws beside SW1 with its tag; «battery» its battery fills; «cut→powercut» a jagged power line strikes the UPS and SW1
  stays lit; «impact» SW1's ✕ is replaced by a ✓, every device relights, and the dock chip becomes "Saturday outage ✓"
  (chime `impact`).

b4 SAY: "One word of caution. In chapter one point one, a hub was an old device that repeats every signal out of every port. In a topology name, hub just means the device in the middle. A modern star has a switch at its center."
- SHOW: «caution» the UPS, spare and tags fade; an amber tag "⚠ the word hub" (desktop end-anchored (920, 48); phone top
  lane); «hub» an old hub icon (KIT `Device` hub, s 0.8) draws in the `left` slot (desktop (110, 330); phone `pLeft`, centred (90, 360))
  with four short port stubs; «repeats» a signal pulse leaves it out of every stub at once; «name» the hub icon fades,
  the amber tag becomes "hub = the device in the middle"; «middle» SW1 ringed; «switch» a ✓ on SW1 and the tag "star:
  a switch at the center".

### 8 · hub-spoke — Hub and spoke (`hub-spoke`, new; ShapeNet, SiteBox)
Set from frame 1: five SiteBoxes at 35%, no links: HQ (desktop (480, 280); phone (270, 340)) labelled "Head office",
and Branch 1–4 (desktop (220, 140), (740, 140), (740, 420), (220, 420); phone (110, 170), (430, 170), (430, 510), (110,
510)), each labelled below ("Branch 1" … ; phone 85 units wide). The tag lane is the top centre (desktop (480, 48);
phone (270, 48)); a second lane is the bottom centre (desktop (480, 506); phone (270, 600)).

b0 SAY: "Now scale the star up to a whole company, and it gets a new name: hub and spoke. Head office is the hub. Each branch office is a spoke, with one link back to the hub, and nothing else."
- SHOW: «star» a small star glyph flashes at HQ (the shape being scaled up); «company» the five sites brighten to full;
  «hub» the top tag "hub and spoke" types; «Head» HQ glows, its label becomes "Head office = hub"; «branch» the four
  branches glow; «spoke#2→links» the four links draw from HQ to each branch, 0.3 s apart; «link» each link pulses once;
  «else» a dashed Branch 1–Branch 2 line with a neutral ✕.

b1 SAY: "Each branch reaches head office directly. But when Branch 1 needs Branch 3, the traffic goes up to the hub and back out again. Network people call that hairpinning."
- SHOW: «directly» a packet travels Branch 2 → HQ (✓); «1→b1» Branch 1 glows; «3→b3» Branch 3 glows; «up» a packet
  travels Branch 1 → HQ; «back» it continues HQ → Branch 3; «hairpinning» the path redraws as one highlighted
  hairpin (amber, a U through HQ) and the bottom tag "hairpinning" types.

b2 SAY: "It's cheap and simple: ten branches need only ten links. But the hub is a single point of failure for the whole company, and branch-to-branch traffic always takes the long way round."
- SHOW: «cheap» the FourQs chip "What does it cost?" (desktop end-anchored (920, 48), the top tag moving left to (420,
  48); phone: the chip takes the top lane for 2.5 s); «ten» the bottom tag "10 branches → 10 links"; «single» the chip
  becomes "What breaks?" and an amber "SPOF" tag sits on HQ's top-right (a SPOF that hasn't failed); «branch-to-branch»
  the hairpin highlight pulses; «long» a "2 links, not 1" tag on the hairpin's bend.

b3 SAY: "Why does the long way matter on the job? A video call between two branches picks up extra delay. And the hub's links carry that call twice, once in and once out, using head-office bandwidth for traffic that isn't even for head office."
- SHOW: «matter» the "2 links" tag fades; «video» camera glyphs on Branch 1 and Branch 3; «delay» an amber "+ delay" tag
  rides along the hairpin; «twice» the two hub links each get a call chip; «in» the Branch 1 → HQ chip reads "in";
  «out» the HQ → Branch 3 chip reads "out"; «bandwidth» a small bar beside HQ fills (amber) with the tag "head office’s
  bandwidth" (desktop start-anchored (540, 300); phone (270, 410) centred); «isn't» the bar's tag adds ": not its
  traffic".

b4 SAY: "Airlines fly the same way. Small cities each have flights to one hub airport, so getting from one small city to another means changing planes at the hub. And a snowstorm at the hub strands everybody."
- SHOW: «Airlines» the SiteBoxes cross-fade into airports (`kind: 'airport'`) and the links become flight arcs; «cities»
  the branch labels become "small city"; «hub→hubair» HQ's label becomes "hub airport"; «changing» a plane flies Branch
  1 → HQ, waits with a tag "change planes", then flies on to Branch 3; «snowstorm» a snow cloud over HQ and a red ✕ on
  it (the hub is closed: a fault); «strands» every flight arc turns grey and each small city gets a "stranded" tag.

b5 SAY: "Here's where the analogy breaks. A passenger can buy a direct flight. A branch can't, unless someone adds a link between two branches, and that turns the design into a partial mesh, which you'll meet in a few minutes."
- SHOW: «breaks» the airports turn back into sites, the snow and ✕ clear, the labels return; «direct» a dashed line
  Branch 1 → Branch 2 along the top (it never crosses HQ); «can't» a neutral ✕ on it; «adds» it turns solid (amber, "this
  changes"); «turns» the top tag "hub and spoke" gains an arrow "→"; «partial» it becomes "hub and spoke →
  partial mesh"; «minutes» a small "(page 4)" after it.

b6 PIN exam SAY: "On the exam: CompTIA lists star and hub and spoke as one item, so a question may use either name for the same shape. In everyday use, star usually means a LAN around a switch, and hub and spoke a WAN around a central site."

### 9 · p2p — Point to point (`p2p-links`, new; BrightMap, ShapeNet)
Set from frame 1: the BrightMap at full.
The three-pair strip (b2–b3), drawn while the map is faded out: desktop columns centred at x 170, 480, 790 between y 230
and 420 (pair 1: two SiteBoxes 220 apart joined by a line, tag "leased line" below at y 440; pair 2: two routers;
pair 3: two building outlines with a road between them and an antenna on each roof, tag "wireless bridge"); phone rows
centred at y 170, 360, 540 (pairs 200 wide, tags below each at +56).

b0 SAY: "The simplest shape of all: one link between exactly two devices, and nothing else on it. That's point to point. You've already built several."
- SHOW: «simplest» the map dims to 25%; «link» the R1–ISP link brightens; «two» R1 and ISP brighten; «nothing» the link
  pulses alone; «point» the tag "point to point" in the `wanL` slot; «several» the three point-to-point links pulse in
  turn (R1–ISP, the annex fiber, and a ghost of the tunnel).

b1 SAY: "R1's link to its internet provider. The fiber across the parking lot to the annex. And the VPN tunnel to the cloud: physically it crosses the internet, but logically its two ends are directly connected."
- SHOW: «provider» R1–ISP glows (its tag stays); «fiber» the ClinicFiber–AnnexSW link glows with the tag "point to
  point" in the `fib` slot; «annex» the annex outline pulses; «tunnel» the tunnel `Tube` draws from R1 to the Cloud;
  «physically» the physical path R1 → ISP → Cloud shows dashed under it; «logically» the tube glows and the `tun` tag
  "logical point to point" (phone: the `isp` slot); «connected» the dashed path fades.

b2 SAY: "Out in the world, companies join two sites with a leased line: a private circuit rented from a carrier, and billed every month whether it's busy or idle. Routers inside a network are linked with point-to-point links too. And buildings that can see each other but can't easily be cabled are often joined by a wireless bridge: two antennas aimed precisely at each other."
- SHOW: «world» the map fades out; «leased» pair 1 draws (two SiteBoxes and the line between them); «carrier» its tag
  "leased line"; «month» a small calendar glyph with "$ / month" on the line; «idle» the line dims and pulses (busy or
  idle, the bill is the same); «Routers» pair 2: two routers and a line; «point-to-point» pair 2's tag "router to
  router"; «buildings» pair 3: two buildings with a road between them; «cabled» a neutral ✕ on a dashed cable across
  the road; «wireless» an antenna on each roof; «antennas» a narrow beam draws between them and the tag "wireless
  bridge".

b3 SAY: "Why use it? There's nothing to share and nothing to decide: whatever one end sends goes to the other. It's also the easiest link to troubleshoot, because there are only two ends to check."
- SHOW: «share» a packet bounces between the two ends of pair 1 only; «decide» tag "one way out" under pair 1's left end;
  «other» the packet lands ✓; «troubleshoot» the FourQs chip "How to troubleshoot?"; «two→ends» two magnifiers settle on the
  two ends of pair 1.

b4 SAY: "A link with only two devices doesn't need a big subnet. That's why your ISP links used a /30: exactly two usable addresses, one for each end. Some networks even use a /31, which has two addresses in total, both usable. Chapter one point seven shows the math."
- SHOW: the strip fades and the map returns at 25% with R1–ISP bright, on the beat's first cue; «two→two4» R1 and ISP pulse;
  «subnet» an address strip of four empty boxes draws beside the link (desktop x 300–460, y 150–190, start-anchored;
  phone x 100–250, y 150–186); «/30→30» the strip's tag "/30" and the boxes ".0 .1 .2 .3", with .0 and .3 dimmed (and a
  small "reserved" under them); «each» ".1" connects to R1 ("R1 .1") and ".2" to ISP ("ISP .2") with thin leader lines;
  «/31→31» the strip becomes "/31": two boxes ".0 .1"; «both» both boxes light ✓; «math» a tag "chapter 1.7" under
  the strip.

b5 SAY: "And the weakness: if that one link fails, the two ends are cut off. The fix is a second, independent link, like the backup cable line you built last chapter."
- SHOW: «weakness» the strip fades; the FourQs chip "What breaks?"; «fails» a red ✕ on the R1–ISP link (a fault); «cut»
  ISP and the Cloud dim; «second» the R1 → cable modem → BackupISP path brightens; «backup» its tag "backup line ✓" in
  the `wanM` slot.

### 10 · mesh — Full and partial mesh (`mesh-count`, new; MeshRing, RowTable)
Set from frame 1: four routers on the ring at 35% (no labels, no links); the right panel empty.

b0 SAY: "In a mesh, devices have more than one path to each other, so traffic can route around a failure. In a full mesh, every device has a direct link to every other one: the most redundancy you can get, and every pair is one hop apart."
- SHOW: «mesh» the four routers brighten and five links draw (the ring's four sides and one diagonal, A–C); «path» a
  packet from the left router to the right one shows two routes (both highlighted); «failure» one of them gets a red ✕
  on a link and the packet takes the other (✓); «full» the ✕ clears and the last diagonal draws: six links, tag "full
  mesh" (desktop (540, 120); phone (270, 410)); «direct» each link pulses in turn; «redundancy» the tag adds "· most
  redundant"; «hop» a "1 hop" pill on each link, briefly.

b1 SAY: "The catch is the number of links. Let's count with four routers: A, B, C, and D. Each one needs a link to the other three. Four times three is twelve link ends."
- SHOW: «catch» the FourQs chip "What does it cost?"; the tags fade; «count» the six links fade away; «routers» labels
  A, B, C, D type outside the ring; «D» D glows; «three» three stubs leave A, one toward each of the others; «twelve»
  every router grows its three stubs (twelve in all) and the worked line types "4 × 3 = 12 link ends".

b2 SAY: "But every link has two ends. The A to B link is counted once from A, and again from B. So twelve divided by two: six links."
- SHOW: «ends» the stubs between A and B face each other; «once» A's stub toward B glows; «again» B's stub toward A
  glows and the two join into one link; «divided» the worked line adds "÷ 2"; «six» all twelve stubs join pairwise
  into six links and the line ends "= 6 links".

b3 SAY: "That's the formula: n times n minus one, divided by two, where n is the number of devices. To memorize it: everyone times everyone else, then halve it, because each link has two ends."
- SHOW: «formula» "n × (n − 1) ÷ 2" types (desktop (540, 120) 28 / 800; phone (270, 410) 24); «minus» "(n − 1)" glows;
  «two» "÷ 2" glows; «devices» a sub "n = number of devices" (19 / 600); «memorize» a ★ tag "everyone × everyone else,
  ÷ 2" (desktop (540, 210); phone (270, 470)); «halve» the "÷ 2" pulses; «ends→ends3» the six links' ends pulse.
  (★ here = "to memorize", its words say so; it is the only ★ after the map's aside.)

b4 SAY: "And watch how fast it grows. Five devices need ten links. Ten devices need forty-five. Twenty need a hundred ninety. Going from ten sites to twenty more than quadruples the links, which is why full mesh is kept for a few very important devices, like the core routers of a big network."
- SHOW: «grows» the growth RowTable header types ("Devices · Links · Ports each"); «Five» a fifth router joins the ring
  and its four new links draw: ten; row "5 · 10 · 4"; «forty-five» the ring re-lays out to ten dots (no labels) and
  45 links draw fast; row "10 · 45 · 9"; «hundred» twenty dots, 190 links (a dense web); row "20 · 190 · 19";
  «quadruples» an amber bracket from the 45 row to the 190 row "× 4+"; «kept» a tag "full mesh: kept for" under
  the table; «important» it continues "a few critical devices"; «core» it adds ": core routers".
- Phone: single-line rows at y 500 / 536 / 572 ("5 → 10 links · 4 each", "10 → 45 · 9 each", "20 → 190 · 19 each");
  the bracket at x 500; the tag at (270, 620).

b5 SAY: "A partial mesh adds extra links only where they matter. A company might link its two data centers and its three biggest offices to each other, and give each small branch one link to the nearest big site. It's the compromise between full mesh's resilience and hub and spoke's low cost, and it's what most real WANs look like."
- SHOW: «partial» the table and the web fade; the ring re-lays out as the partial example: five big sites on an inner
  pentagon and three small branches outside it; «matter» tag "partial mesh: links where they matter"; «data» two of the
  inner sites labelled "data center"; «offices» the other three "office"; «other» the ten inner links draw; «branch» the
  three outer branches each draw ONE link to the nearest big site; «compromise» a balance glyph with "resilience" on
  one pan; «cost» "cost" on the other, level; «WANs» tag "most real WANs".
- Desktop geometry: pentagon centre (420, 290) r 120; branches at r 230 at 3 points (labels "branch" 19 below each);
  tags in the right panel. Phone: pentagon centre (270, 240) r 100; branches at r 190; tags at y 470–560.

b6 SAY: "The same idea works over radio. In a wireless mesh, access points relay traffic to each other, so only one or two of them need a cable. The trade-off: every relay hop shares the same airtime, so speed drops with each hop away from the wired one."
- SHOW: «radio» the drawing re-lays out as four access points in a row (Appl `wifi`; desktop y 260 at x 200, 400, 600,
  800; phone y 300 at x 90, 210, 330, 450); «wireless» radio arcs between neighbours; «relay» a packet hops AP to AP;
  «only» the first AP glows; «cable» it gets a cable down to a switch (desktop (200, 400); phone (90, 420)), tag
  "wired"; «trade-off» a speed bar under each AP appears (desktop y 340–360; phone y 350–366); «airtime» the bars split
  into shared slices; «drops» the bars step down from AP to AP (full, about half, less) with the tag "slower each hop";
  «wired» the first AP's bar glows (the fastest).

b7 PIN exam SAY: "On the exam: full mesh needs n times n minus one, divided by two links. Practice it with four, five, and six devices."

### 11 · clinics — Two links or three? (`tri-clinics`, new; ShapeNet, SiteBox, LogLines, LabStrip)
Set from frame 1: three SiteBoxes at 35%, no links: HQ (desktop (300, 130); phone (270, 120)) labelled "HQ
(Brightwater)", North (desktop (130, 390); phone (110, 320)), South (desktop (470, 390); phone (430, 320)). A link
counter pill sits inside the triangle (desktop (300, 300); phone (270, 250)). The traceroute card is a `LogLines`
window: desktop x 590–920, y 110–330 (mono 20, ≤ 27 characters a line); phone x 24–516, y 410–600 (mono 19). Lines:
"North# traceroute 10.2.0.1", "1  172.16.1.1  (HQ)", "2  172.16.2.2  (South)"; later "North# ping 10.2.0.1",
"....." and "Success rate is 0 percent" (red: a fault); later "1  172.16.3.2  (South)".

b0 SAY: "Now Dana's merger. Brightwater becomes head office, HQ, with the two other clinics, North and South. Hub and spoke needs two links: HQ to North, and HQ to South."
- SHOW: «merger» card 3's dock chip "Merger · 2 links or 3?"; «HQ» HQ brightens; «North» North brightens; «South» South
  brightens; «two#2→count» the counter pill "links: 2" pops; «North#2→ln» the HQ–North link draws; «South#2→ls» the
  HQ–South link draws.

b1 SAY: "Trace from North to South's network, and the path goes North, HQ, South: two hops, a hairpin through head office."
- SHOW: «Trace» the traceroute card draws with its command line typing; «path» a packet leaves North; «HQ→hop1» it reaches HQ
  and line 1 types "1  172.16.1.1  (HQ)"; «South→hop2» it reaches South and line 2 types "2  172.16.2.2  (South)";
  «hops» a "2 hops" tag beside the card's lines; «hairpin» the path highlights as a hairpin through HQ (amber).

b2 SAY: "Now the storm hits the hub. Power off HQ, and North can't reach South at all. Head office is a single point of failure."
- SHOW: «storm» a snow cloud drifts over HQ (the airline callback); «Power» HQ goes `dead` (red ✕, a fault); «reach»
  the card clears to "North# ping 10.2.0.1" and "....." types dot by dot; «all» "Success rate is 0 percent" types in
  red; «single» an amber "SPOF" tag on HQ.

b3 SAY: "Full mesh adds one link: North straight to South. Three sites, three times two, divided by two: three links."
- SHOW: «Full» HQ recovers (✕ and snow clear; the card fades); «one» the counter adds "+1"; «straight» the North–South
  link draws (amber while it draws, then normal); «sites» the three sites pulse; «divided» the counter becomes
  "3 × 2 ÷ 2"; «links» "= 3 links".

b4 SAY: "Trace again, and North reaches South in one hop. Power off HQ again, and North and South keep talking over their own link. For one extra link, the hub stopped being a single point of failure between them."
- SHOW: «again» the card returns with the command and one line "1  172.16.3.2  (South)"; «hop» tag "1 hop"; «Power→power2»
  HQ goes `dead` again (red ✕); «talking» packets run North ↔ South over the new link with a ✓; «extra» a "+1 link" tag
  on it; «between» the dock chip becomes "Merger ✓ · full mesh" (chime `between`).

b5 SAY: "You'll build both designs in Lab eighteen and watch the trace change. With three sites, one more link buys a lot. With twenty, a full mesh would cost a hundred ninety links, and a partial mesh would make far more sense."
- SHOW: HQ recovers on the first cue; «eighteen» the card fades and the LabStrip "Lab 18 · hub and spoke, then mesh"
  draws (desktop y 456–520; phone y 570–640), its sub "new file · trace it, power off HQ, add a link" typing 0.6 s
  later; «trace→trace5» the hairpin and the direct path flash in turn; «lot» the counter pill "3 sites: 3 links" glows; «twenty»
  the counter becomes "20 sites:"; «ninety» it adds " 190 links" (amber); «partial» it becomes "20 sites → partial mesh".

b6 SAY: "Here's one for you. A company wants a full mesh between six regional offices. How many links? Work it out before I do."
- SHOW: «one→turn» the LabStrip and the triangle fade; a "your turn" pill (desktop in the dock lane's right part,
  end-anchored (920, 48); phone (270, 380), since the dock chip owns the top lane); «six» six
  SiteBoxes draw on a ring (desktop centre (300, 290) r 170; phone centre (270, 230) r 130), no links; «links→q» a pill "?
  links" in the ring's centre; «Work» a dashed formula slot "6 × ? ÷ 2" (desktop (540, 290) start-anchored 26 / 800;
  phone (270, 440) centred).

b7 SAY: "Six times five is thirty, divided by two: fifteen. If you remembered to halve it, you dodged the trap answer, thirty."
- SHOW: «five» the slot fills "6 × 5"; «thirty» "= 30"; «divided→div2» "÷ 2"; «fifteen» "= 15 links" and the fifteen links
  draw quickly on the ring (the centre pill becomes "15"); «halve» a ✓ burst on "÷ 2"; «trap» an amber "30 = every link
  counted twice" tag (desktop (540, 340); phone (270, 480)).

### 12 · hybrid — What real networks look like (`hybrid-names`, new; BrightMap, ShapeNet)
Set from frame 1: the BrightMap at 35% (labels on).
The pet-supply chain (b4–b6) is a ShapeNet that replaces the map: head office (desktop (480, 330); phone (270, 330)),
two data centers (desktop (300, 150) and (660, 150); phone (130, 150) and (410, 150)), labels "head office" right
start-anchored (530, 337) (phone below (270, 382)) and "data center" above each (desktop y 112; phone y 112); six
store boxes in a row (desktop y 460 at x 120, 220, 320, 640, 740, 840; phone y 470 at x 60, 150, 390, 480) with a
"… 40 stores" tag in the gap (desktop (480, 506); phone (270, 520)); one store's star (a star-topo glyph + "star") at
the first store's top-right.

b0 SAY: "Real networks are rarely one pure shape. A hybrid topology combines two or more, each used where it fits best. So let's name the shapes in Brightwater's own map: the contractor's job."
- SHOW: «rarely» three small glyphs appear in a row in the tag lane (star, a line, a mesh) (desktop end-anchored at
  (920, 48); phone top lane); «hybrid» they join with "+" signs into "hybrid"; «combines» the glyph row pulses; «best»
  each glyph flashes once; «Brightwater's» the glyph row fades and the map brightens to full; «contractor's» card 2's
  dock chip "Contractor’s map · next week" slides in.

b1 SAY: "The desks around SW1: a star. The annex around AnnexSW: a second, smaller star. And the fiber joining the two: point to point."
- SHOW: «desks» the SW1 hull draws (SW1 and its devices, not the annex), tag "star" in the `left` slot (phone `pLeft`
  line 1); «annex» the annex hull draws (AnnexSW and KennelPC), tag "star" in the `annexTag` slot; «smaller» it pulses;
  «fiber» the fiber link glows, tag "point to point" in the `fib` slot.

b2 SAY: "R1's links to the provider and to the cable modem: two more point-to-point links. The provider's router, ISP, linking the clinic, the web host, and the cloud: hub and spoke, with ISP as the hub. And the VPN tunnel: a logical point-to-point link."
- SHOW: «provider» the R1–ISP link glows, tag "point to point" in the `wanL` slot; «modem» the modem–R1 link glows, tag
  "point to point" in the `wanM` slot; «ISP» ISP glows; «linking» its R1 spoke glows; «cloud» its WebHost and Cloud
  spokes glow; «hub» the ISP hull draws, tag "hub and spoke" in the `isp` slot; «tunnel» the tunnel `Tube` draws, tag
  "logical point to point" in the `tun` slot (phone: the dock chip owns the top lane, so the hub-and-spoke tag fades when the
  tunnel tag takes the `isp` slot).

b3 SAY: "So the whole thing is a hybrid, and that's normal for anything bigger than a single room."
- SHOW: «whole» an outer hull around the whole map, tag "hybrid" (desktop end-anchored (920, 48); phone: the dock chip
  text becomes "Contractor’s map · hybrid"); «normal» every inner tag pulses once; «room» the dock chip becomes
  "Contractor’s map ✓ · hybrid" (chime `room`).

b4 SAY: "One more, from outside the clinic. A pet-supply chain has forty stores, a head office, and two data centers. In each store, the tills and PCs are cabled to one switch: a star. Each store has one VPN to head office, and nothing else: hub and spoke."
- SHOW: «outside» the map fades out and the dock chip folds away; «pet-supply» the head office and the six store boxes
  draw; «forty» the "… 40 stores" tag; «data» the two data centers draw; «store» the first store glows; «switch» its
  star glyph and the tag "star"; «VPN» dashed tunnels draw from every store up to the head office; «spoke» the tag
  "hub and spoke" (desktop start-anchored (530, 362), under "head office" and clear of the tunnels converging below
  it; phone (270, 410)).

b5 SAY: "Head office and the two data centers each link to the other two: a full mesh of three. The data centers also share a dedicated fiber line: point to point. And the whole company: hybrid."
- SHOW: «data→dc5» the two data centers pulse; «other» the three links among head office and the data centers draw;
  «mesh» tag "full mesh" in the triangle's centre (desktop (480, 230); phone (270, 230)); «fiber→fiber5» the data center–data
  center link glows, tag "point to point" above it (desktop (480, 132); phone (270, 132)); «whole→whole5» a dashed hull around
  everything, tag "hybrid" (desktop end-anchored (920, 48); phone top lane); «hybrid→hyb5» it pulses.

b6 SAY: "So here's the exam rule. If a scenario mixes several shapes, the answer is hybrid. If it describes one clear shape, like every device cabled to one switch, name that shape instead."
- SHOW: «rule» the hybrid tag gains "exam rule:" before it; «mixes» the outer hull pulses with the tags inside it;
  «hybrid→hyb6» the tag becomes "mix → hybrid"; «clear» everything dims except the first store's star; «switch→one» its star
  glows, tag "one shape → name it" beside it; «instead» a ✓ on the store.

### 13 · tiers — Access, distribution, core (`tier-stack`, new; TierStack)
Set from frame 1: TierStack at 35%, band labels hidden, the right lane empty.

b0 SAY: "We're about halfway through today's class. The basic shapes are behind you; now come the designs built out of them. To cable a whole campus, with thousands of users in many buildings, engineers use the three-tier hierarchical model: three layers, each with one clear job."
- SHOW: «halfway» a "halfway" pill with a half-filled progress ring (desktop centred (480, 48); phone (270, 48));
  «shapes» five small shape glyphs tick on in a row under the pill (desktop y 48 at x 560–700; phone: the pill's text
  becomes "halfway · shapes ✓"); «designs» the TierStack brightens to 60%; «campus» the building outlines brighten;
  «users» the PC and server pulse; «buildings» the "Building A" and "Building C" tags type; «three-tier» the three bands
  get thin band outlines; «layers» the band labels type ("Core", "Distribution", "Access"); «job» the drawing reaches
  full strength and the pill fades.

b1 SAY: "First, five words you'll meet everywhere in network design. An uplink is a switch's connection up to the next layer. Aggregation means many access switches' uplinks landing on one pair of switches, so their traffic is gathered in one place."
- SHOW: «five» a small counter "5 words" (desktop right lane (690, 300); phone (270, 604)); «uplink» Building A's first
  access switch's two uplinks glow, right-lane term "uplink:" + "a link up to the next layer" (desktop y 324 / 348;
  phone the bottom lane, two lines); «next» a small arrow runs up the uplink; «Aggregation» all four of Building A's
  uplinks glow converging on its distribution pair, term "aggregation:" + "many uplinks, one pair"; «pair» the pair
  glows; «gathered» the four uplinks pulse into the pair.

b2 SAY: "A distribution block is one building's distribution pair, plus every access switch under it. Policy means the rules about which traffic may go where: access lists like the one you wrote on R1, routing between VLANs, and quality of service. And a VLAN, remember, splits one switch into separate networks, so traffic between VLANs has to be routed."
- SHOW: «block» Building A's outline glows, term "distribution block:" + "one building's pair + its access switches";
  «under» its two access switches pulse; «Policy» shield glyphs grow on both distribution switches, term "policy:" +
  "rules for traffic"; «lists→acl» the definition adds a line "ACLs"; «VLANs→ivr» "· inter-VLAN routing"; «quality» "·
  QoS"; «VLAN» two small PCs appear under Building A's second access switch (desktop (296, 430) and (352, 430), s 0.5,
  tags "staff" and "guest" 19 at y 466; phone: the nurse's PC is tagged "staff" and one "guest" PC is added at
  (270, 470), under the second access switch), term "VLAN:" + "separate networks on
  one switch"; «separate» a gap opens between the two PCs' dashed group outlines; «routed» an arrow runs staff PC → access
  → distribution (shield) → access → guest PC, tag "routed at distribution".

b3 SAY: "Now the three tiers. Access is where end devices plug in: the switches in every closet, with power over Ethernet for phones and access points, VLAN assignment, and port security."
- SHOW: «tiers» the term lines fade and the three bands pulse in turn; «Access» the access band lights (its label bold,
  the other two at 60%); «plug» the PC and the server pulse at their plugs; «closet» all four access switches glow;
  «power» right-lane access notes: "devices plug in" (y 332), "PoE" (y 356); «assignment» line 2 becomes "PoE · VLANs";
  «security» line 3 "port security" (y 380). Phone: the bottom lane "Access: devices plug in" / "PoE · VLANs · port
  security".

b4 SAY: "Distribution gathers the access switches and applies the policy. It's a pair of multilayer switches, switches that can also route: they route between VLANs, enforce access lists, and give every access switch two uplinks."
- SHOW: «Distribution» the distribution band lights; «gathers» the eight uplinks pulse; «policy→pol4» the four shields flash;
  right-lane notes (y 212 / 236 / 260): «multilayer» "multilayer (L3) switches"; «VLANs» "routes between VLANs";
  «lists→acl4» "ACLs"; «two» every access switch's two uplinks glow and line 3 becomes "ACLs · 2 uplinks each". Phone:
  "Distribution: policy" / "routing between VLANs · ACLs".

b5 SAY: "And the core moves traffic between distribution blocks as fast as possible: two or more very fast switches, carrying as little policy as possible, so nothing slows the traffic down."
- SHOW: «core» the core band lights; «between» a packet zips from Building A's distribution pair over the core to
  Building C's; «fast» note "fast transport" (y 92); «two→pair5» the core pair glows; «little» note "minimal policy" (y
  116); «slows» the packet zips again, faster. Phone: "Core: fast transport" / "minimal policy".

b6 SAY: "Picture roads. Access is the local streets in front of each house. Distribution is each town's main road, with the traffic lights and the rules. And the core is the motorway between towns: no lights, no driveways, just fast travel."
- SHOW: «roads» the right-lane notes fade; «streets» a street-with-houses glyph in the right lane at the access band
  (x 704, y 352) with "local streets" (x 724); «house» the glyph's houses light; «main» a main-road glyph at the
  distribution band with "main road"; «lights» a traffic-light glyph beside it lights, the text becomes "main road +
  lights"; «rules» the shields pulse; «motorway» a motorway glyph (two lanes and a sign) at the core band with
  "motorway"; «driveways» a small driveway with a neutral ✕ beside it; «travel» a car glyph zooms along the core link.
- Phone: the three road glyphs sit in the bottom lane in a row (x 90 / 270 / 450, y 604) with one word under each
  ("streets", "main road", "motorway", 19), each appearing on its cue; the core's car rides the C1–C2 link.

b7 SAY: "Here's where the picture breaks: roads mostly just branch. A network deliberately doubles its main roads and its motorway, two distribution switches and two core switches, so one closure never blocks a route."
- SHOW: «breaks» an amber tag "≠ roads" (desktop right lane (690, 440); phone (270, 590), the road glyphs moving up to
  y 560 out of its way); «doubles» each pair pulses (DA2, DC2, C2 glow); «two→dist2» the distribution pairs ring;
  «two#2→core2» the core pair rings; «closure» the first distribution switch in Building A gets a neutral ✕ "closed";
  «route» the path from the nurse's access switch through the second distribution switch glows ✓.

b8 PIN exam SAY: "On the exam: end devices, PoE, or port security point to access. Aggregation, routing between VLANs, or where access lists are applied point to distribution. A high-speed backbone with minimal processing points to core."

### 14 · tier-walk — Follow one packet, then break it (`tier-walk`, new; TierStack)
Set from frame 1: TierStack at full with band labels; no notes.

b0 SAY: "Let's follow one packet. A nurse in Building A opens a file on a server in Building C. Her PC's frame enters the access switch in her closet."
- SHOW: «packet» a packet (KIT `Pkt`) appears at the nurse's PC; «nurse» the PC glows with its label "nurse"; «file»
  the server glows; «frame» the packet moves to Building A's first access switch; «closet» that switch glows.

b1 SAY: "The access switch sends it up one of its two uplinks to Building A's distribution pair, which routes it out of her VLAN and checks it against policy. Distribution then hands it to the core, which carries it across the campus at full speed."
- SHOW: «up» the packet climbs the first uplink to the first distribution switch; «routes» it gets a small chip "routed";
  «policy» that switch's shield flashes and a ✓ pops; «core» the packet moves to the first core switch; «across» it
  crosses to Building C's first distribution switch; «speed» a motion streak behind it.

b2 SAY: "Building C's distribution pair passes it down to the access switch the server hangs off. Count the switches: access, distribution, core, distribution, access. Five, on every trip between buildings, so the delay is predictable."
- SHOW: «passes» the packet pauses at Building C's distribution switch; «down» it moves to Building C's first access switch
  and on to the server ✓; «Count» numbers 1–5 pop on the five switches of the path, 0.5 s apart (they land as the list is
  spoken); «core→core3» the "3" on the core switch pulses; «Five» a pill "5 switches" (desktop right lane (690, 300); phone
  bottom lane); «predictable» the pill becomes "5 switches, every trip between buildings" (phone: "5 switches · every trip") ✓.

b3 SAY: "Now break something. One of Building A's two distribution switches dies. What happens to the nurse's file? Think about what every access switch has two of."
- SHOW: «break» the numbers and the pill fade; «dies» Building A's first distribution switch goes `dead` (red ✕) and its
  links turn grey; «nurse's» the PC pulses with a "?"; «Think» the nurse's access switch's two uplinks pulse (one grey,
  one live).

b4 SAY: "Nothing she'd notice. Her access switch still has its second uplink, to the surviving distribution switch, so her traffic simply takes that path. If you went straight to the two uplinks, that's the habit: look for the spare path before you predict an outage."
- SHOW: «Nothing» a ✓ on the PC; «second» the access switch's second uplink glows; «surviving» the second distribution
  switch glows; «path» the packet runs PC → access → second distribution → core → Building C → server ✓; «uplinks» both
  uplinks ring briefly; «habit» a ✓ burst on the live uplink; «spare» the live path pulses once.

b5 SAY: "Same idea one layer up. If a core switch fails, every distribution switch still has a link to the other core switch. That's why distribution and core come in pairs: no single distribution or core switch can cut anything off."
- SHOW: «layer» the dead distribution switch recovers (✕ clears); «fails» the first core switch goes `dead` (red ✕) and
  its four links turn grey; «other» the second core switch glows and every distribution switch's link to it lights;
  «pairs» the three pairs pulse (two distribution, one core); «single» a note "no single failure cuts anything off"
  (desktop right lane, two lines at y 212 / 236; phone bottom lane).

b6 SAY: "The one exception is the access switch itself. It's still a single point of failure for the devices plugged into it, which is why important devices sometimes get two connections."
- SHOW: «exception» the core switch recovers; the nurse's access switch rings amber; «single→spof6» an amber tag "SPOF for its
  own devices" (desktop right lane y 332; phone bottom lane); «devices» the PC pulses; «important» the server glows;
  «two» a second, dashed cable draws from the server to Building C's second access switch ✓.

b7 SAY: "And why does policy sit at distribution, not the core? Checking traffic against rules adds work to every packet. At distribution, each pair checks only its own building's traffic. At the core, every packet on the whole campus would pay that cost. So the rules go where traffic enters or leaves a building, and the core just carries it."
- SHOW: «policy→pol7» the four shields pulse; «work» a packet gets a small stopwatch "+ check"; «own» Building A's packets
  pass through Building A's shields only; «whole» ghost shields (dashed, amber) appear on the core pair and every
  packet crossing the campus slows; «cost» an amber tag "slows every packet" (desktop right lane y 92; phone bottom
  lane); «enters» the ghost shields fade and the shields at the building edges glow; «carries» core packets zip ✓.

b8 SAY: "That layered pattern pays off three more ways. Adding a building means adding one distribution block. A problem in one building's access layer stays in that building. And it tells you where to look: one floor down points at that floor's access switch, a whole building down at its distribution pair, everything slow at the core."
- SHOW: «three» a "3 payoffs" counter (desktop right lane (690, 300); phone bottom lane); «Adding» a dashed ghost block
  draws in the right lane (desktop x 700–900, y 172–400: a "Building D" outline with a ghost distribution pair whose
  uplinks reach the core pair; phone: the counter line becomes "+1 block", no ghost drawing); «block» the ghost pulses
  and fades; «stays» Building A's second access switch gets a red ✕ (a fault) and a dashed ring around Building A
  contains it; «look» the FourQs chip "How to troubleshoot?"; «floor» that access switch rings; «whole→bldg» Building
  A's outline rings; «slow» the core pair rings.

### 15 · collapsed — Collapsed core (`collapsed-core`, new; TierStack)
Set from frame 1: TierStack at full (both buildings, band labels).
The collapsed variant: the core pair slides down onto the distribution row (desktop the merged pair at (230, 220) and
(330, 220); phone (190, 250) and (270, 250)); the band labels merge into one, "Core + distribution", at the
distribution row's y (desktop (40, 227), ≤ 210 units on two lines "Core +" / "distribution" at y 215 / 239; phone
(24, 214) "Core + distribution", 24–214). The `floors` variant: three access switches labelled "Floor 1 / 2 / 3"
(desktop y 340 at x 200, 280, 360 s 0.6; phone y 380 at x 170, 230, 290 s 0.45) with labels below (19), R1 and Records
attached to the pair on its right (desktop R1 (430, 160), Records (440, 300); phone R1 (330, 170), Records (340, 320)),
the building tag "Brightwater". The growth picture (b4): each building is one "pair" glyph (two small switches side by
side in a rounded box, 90 × 44 desktop / 70 × 36 phone) labelled "Building 1 … 4".

b0 SAY: "A core exists to join distribution blocks together. A campus with forty buildings has forty blocks, so it needs one. But a single office building has just one block. A separate core would have nothing to join: expensive switches connecting one block to itself."
- SHOW: «join» the core's links to both blocks pulse; «forty» a tag "40 buildings → 40 blocks" (desktop right lane (690,
  110); phone bottom lane); «needs» a ✓ beside the core; «single» Building C fades out; «block» Building A glows; «nothing»
  the core's links now reach only Building A, tag "core: nothing to join" (amber); «itself» the core pair pulses once,
  dim.

b1 SAY: "So small sites collapse it. The core and distribution layers merge into one layer, usually a redundant pair of multilayer switches. Access switches connect up to that pair, and so do the routers, firewalls, and servers. That's a two-tier design, called a collapsed core."
- SHOW: «collapse» the core pair slides down onto the distribution pair; «merge» they become one pair and the band labels
  merge into "Core + distribution"; «redundant» the pair glows; «Access» the access switches' uplinks redraw to the
  merged pair; «routers» a router and a firewall attach to the pair (desktop right of it at (430, 160) and (430, 280);
  phone (330, 170) and (330, 300)); «servers» a server attaches; «two-tier» a tag "two tiers" (desktop right lane (690,
  220); phone bottom lane); «collapsed» it becomes "collapsed core = two tiers".

b2 SAY: "Take Brightwater. If the main clinic grew to three floors with a switch on each, Dana wouldn't buy a separate core. She'd put two multilayer switches in the main closet. Each floor's switch gets one uplink to each of them, and R1 and the records server connect to the pair too."
- SHOW: «Brightwater» the building tag becomes "Brightwater" and the router / firewall / server fade; «three» the access
  row becomes three switches; «floors» their labels "Floor 1", "Floor 2", "Floor 3" type; «core» a ghost core pair above
  (dashed) with a neutral ✕ and "no separate core"; «two» the merged pair glows, tag "main closet"; «closet» the tag
  settles; «uplink» each floor's two uplinks draw (six links); «R1» R1 attaches to the pair; «records» Records attaches; «pair→pair2» the pair glows with all its links.

b3 SAY: "Either switch of the pair can fail, and every floor stays online. And today, the clinic is even simpler: SW1 is its only access switch, and R1 does the routing a distribution layer would do."
- SHOW: «fail» one switch of the pair goes `dead` (red ✕); «online» a ✓ on each floor (each still has its second uplink);
  «today» the drawing fades to today's clinic: R1 above SW1 with its four desk devices (a small star, desktop centred x
  480, y 150–450; phone centred x 270), tag "today"; «SW1» SW1 glows, tag "only access switch"; «routing» R1 glows, tag
  "does the routing"; «do» both tags settle.

b4 SAY: "When do you outgrow it? With a second building, two collapsed-core pairs can simply be linked to each other. By three or more buildings, linking every pair to every other starts to look like a full mesh, and a separate core makes the paths predictable again."
- SHOW: «outgrow» the clinic fades; one pair glyph "Building 1" (desktop (300, 300); phone (150, 300)); «second» a second
  pair "Building 2" (desktop (660, 300); phone (390, 300)); «linked» a link between them; «three→three4» two more pairs join
  (desktop four pairs on a diamond: (300, 300), (660, 300), (480, 170), (480, 430); phone (150, 300), (390, 300),
  (270, 190), (270, 410)); «pair» every pair links to every other (six links); «mesh» an amber tag "starting to look like
  a full mesh" (desktop (480, 506); phone (270, 600)); «core→core4» a core pair appears in the middle, the six links fade and
  each building gets two links to the core; «predictable» a ✓ and the tag "→ three tiers".

### 16 · spine-leaf — Spine and leaf (`fabric`, new; TierStack → Fabric)
Set from frame 1: TierStack at full with the `servers` variant (Building A's PC is "server 1", "server 2" sits under the
same access switch at desktop (290, 430) / phone (230, 470); the server under Building C is "server 3"); building tags
read "Block A" and "Block C". The Fabric (2 spines, 4 leaves on racks, cables not drawn) is ready underneath at 0.

b0 SAY: "Inside a data center, traffic looks different. Most of it isn't users reaching servers; it's servers talking to other servers. And the three-tier model handles that poorly."
- SHOW: «data» a tag "data center" (desktop right lane (690, 92); phone (270, 48)); «users» a down arrow from the top
  edge to server 1, tag "users"; «talking» sideways dashed arrows between server 1, server 2 and server 3; «poorly» an
  amber tag "three-tier: uneven paths" (desktop right lane y 116; phone bottom lane).

b1 SAY: "Two servers on the same access switch are one switch apart. Two in different blocks are five apart: access, distribution, core, distribution, access. So the delay between two servers depends on where each one happens to sit."
- SHOW: «same» server 1 → server 2 through their access switch highlights, pill "1 switch"; «different» server 1 and
  server 3 glow; «five» the five-switch path highlights, pill "5 switches"; «core» the core switch on the path pulses;
  «depends» the two pills sit side by side, amber "1 vs 5" (desktop right lane y 300; phone bottom lane).

b2 SAY: "Spine and leaf is built for server-to-server traffic, and it has just two layers. Leaf switches connect the servers, usually one or two at the top of each rack, so they're also called top-of-rack switches. Spine switches connect the leaves together."
- SHOW: «Spine» the TierStack dissolves into the Fabric (racks and their servers, leaves and spines at 35%); «two» the
  band labels "Spine" and "Leaf (ToR)" type; «Leaf#2→leafsw» the four leaves light; «top» each leaf settles on its
  rack's top, the racks glow; «top-of-rack» a tag "ToR = top-of-rack" (desktop centred (480, 500), under the racks;
  phone (270, 470)); «Spine#2→spinesw» the
  two spines light; «leaves» a faint pulse runs from the spines down toward the leaves (no cables yet).

b3 SAY: "Two strict rules. Every leaf connects to every spine. And leaves never connect to other leaves, and spines never connect to other spines."
- SHOW: «rules» a "2 rules" pill (desktop end-anchored (920, 48); phone top lane); «connects» the eight cables draw leaf by
  leaf (leaf 1 to both spines, then leaf 2, …); «never» a dashed leaf 1–leaf 2 line with a neutral ✕; «spines» a dashed
  spine–spine line with a neutral ✕.

b4 SAY: "Follow what those rules give you. A server on one leaf reaches a server on any other leaf the same way: up to a spine, then down to its leaf. Always leaf, spine, leaf: three switches, so every path is the same length, and the delay is predictable."
- SHOW: «Follow» the dashed ✕ lines and the rules pill fade; «server» a server in rack 1 glows; «other» a server in rack 4 glows;
  «up» a packet climbs leaf 1 → spine 1; «down» it drops to leaf 4 and its server ✓; «Always» the path stays
  highlighted; «three» numbers 1–3 on its three switches and a pill "3 switches"; «path» a second path, rack 2 → rack 3,
  highlights with its own "3 switches" pill; «predictable» both pills glow ✓.

b5 SAY: "The whole set of leaves and spines is called a fabric: it behaves like one big network. Routers give every path a cost, based on its hops or its link speeds. Here, every path between two leaves crosses exactly one spine, so every path costs the same."
- SHOW: «fabric» a dashed hull around spines and leaves, tag "fabric" (desktop end-anchored (920, 48); phone top lane);
  «network» the hull pulses; «cost» rack 1 → rack 4's path through spine 1 gets a "cost" tag; «hops» the tag reads
  "cost: hops"; «speeds» it reads "cost: hops or speed"; «exactly» the same pair's path through spine 2 highlights too
  (dashed style); «costs» both paths get "= cost" tags (desktop at the spines' tops, y 92; phone y 104).

b6 SAY: "Normally, a router picks the single cheapest path. Here there's a tie, so the switches use all the equal paths at once. That's ECMP: equal-cost multipath. Different conversations spread across different spines, and no link sits idle."
- SHOW: «cheapest» one path glows and the other dims; «tie» both glow, a "tie" tag between the cost tags; «once» packet
  trains run on both paths; «ECMP» a tag "ECMP" (replacing "fabric" in the tag lane); «multipath» it reads "ECMP:
  equal-cost multipath" (phone: the top lane keeps "ECMP" and the long form sits at (270, 470), under the racks); «spread» more conversations start between other racks, alternating spines; «idle» all
  eight cables carry moving dashes ✓.

b7 SAY: "And losing a spine just removes one of the paths. Power off a spine, and the traffic carries on through the other one."
- SHOW: «losing» spine 1 pulses; «removes» spine 1 goes `dead` (red ✕) and its four cables turn grey; «Power» the packet
  trains on spine 1's cables vanish; «carries» every train now runs through spine 2 ✓.

b8 PIN exam SAY: "On the exam: every leaf connects to every spine; leaves never connect to leaves, and spines never connect to spines. Server to server is always leaf, spine, leaf."

### 17 · loops — Why fabrics route (`loop-storm`, new; LoopTri, Fabric)
Set from frame 1: LoopTri, both triangles at 35%, titles hidden.

b0 SAY: "Why do these fabrics route at layer three, between leaves and spines, instead of switching one big layer two network? Remember TTL from chapter one point two: every IP packet carries a counter, and each router lowers it by one, so a packet caught in a loop eventually dies."
- SHOW: «route» the router triangle brightens, title "routers (layer 3)"; «switching» the switch triangle brightens, title
  "switches (layer 2)"; «TTL» a packet chip "TTL 64" enters the router triangle; «counter» the chip's number pulses;
  «lowers» the packet circles the triangle, its TTL counting 64, 63, 62 (one per router); «loop» it speeds up: "… 3, 2,
  1"; «dies» "0": the chip fades with a "dropped: the loop dies" tag (desktop (710, 430); phone (270, 512)) and a ✓.

b1 SAY: "Ethernet frames have no TTL. Cable three switches in a triangle, and one broadcast frame can circle forever. Each switch floods copies out of its other ports, the copies multiply, and within seconds the network is flooded. That's a broadcast storm."
- SHOW: «frames» a frame chip "no TTL" on the switch side; «triangle» the switch triangle's links pulse; «broadcast» the
  chip becomes "broadcast" and enters switch A; «circle» it circles the triangle; «copies» a second copy splits off;
  «multiply» the counter "copies: 2 → 4 → 8" (desktop (250, 430); phone (270, 210)); «seconds» "copies: 10,000+" and the
  links turn red (a fault); «storm» a red tag "broadcast storm".

b2 SAY: "The layer two protocol that prevents this is Spanning Tree, which you'll meet in domain two. It works by switching off links until no loop remains."
- SHOW: «prevents» the storm freezes; «Spanning→stp» a tag "Spanning Tree (domain 2)" under the switch triangle's title;
  «switching→block» the B–C link gets a neutral ✕ and "blocked"; «remains» the copies vanish and the links return to normal ✓.

b3 SAY: "So picture a leaf with four uplinks, one to each of four spines, running plain layer two with Spanning Tree. How many of those four uplinks actually carry traffic?"
- SHOW: «leaf» both triangles fade and one leaf draws at the bottom (desktop (480, 400); phone (270, 500)); «four» its
  four uplinks draw to four spine slots; «spines» the four spines draw; «Spanning→stp3» a tag "plain layer 2 + Spanning
  Tree" (desktop (480, 470); phone (270, 580)); «How» a pill "? of 4 carry traffic" (desktop end-anchored (920, 48);
  phone top lane).

b4 SAY: "Just one. Spanning Tree blocks the other three to stop the loops, so you paid for four uplinks and use a quarter of them. If you spotted that blocking means unused links, you've found the reason fabrics route."
- SHOW: «one» one uplink lights; «blocks» the other three get neutral ✕ and "blocked"; «stop» small loop arrows between
  the spines vanish; «four→four4» the four uplinks ring; «quarter» the pill becomes amber "1 of 4 used"; «spotted» a ✓ burst on
  the pill.

b5 SAY: "Route instead, and every packet has a TTL, so nothing needs blocking: all four uplinks carry traffic. And when servers in different racks still need to share one layer two network, an overlay called VXLAN carries it across the routed fabric. That's objective one point eight."
- SHOW: «Route→routeall» the three ✕ become ✓ and the tag becomes "routed (layer 3)"; «TTL→ttl5» a small "TTL" chip
  rides each uplink; «four→four5» the pill becomes "4 of 4 used" ✓; «servers» a second leaf slides in (the first moves left; positions in the LoopTri section) with its own four
  uplinks, and a server under each leaf; «share» a tag "same layer 2 network" between the two servers; «overlay» a dashed
  tube (np-1-3 `Tube`, dashed) runs from one server up over the spines and down to the other; «VXLAN» the tube's tag
  "VXLAN overlay"; «eight» a small "objective 1.8" after it.

### 18 · fabric-math — Count the cables (`fabric-grow`, new; Fabric)
Set from frame 1: the Fabric with 2 spines and 4 leaves on racks, no cables, rack labels "rack 1 … 4". The cable counter
pill sits at desktop (900, 160) end-anchored (under the dock lane, right of the spines); phone end-anchored (516, 84).

b0 SAY: "Now Riverside, the animal hospital that will store our X-rays. Its data center has four racks, a leaf on top of each, and two spines. How many cables between them?"
- SHOW: «Riverside» card 4's dock chip "Riverside · why spine and leaf?"; «X-rays» a small X-ray film glyph on rack 1;
  «four» the four racks and their leaves brighten; «two» the two spines brighten; «cables» the counter pill "? cables".

b1 SAY: "Every leaf to every spine: four leaves times two spines, eight cables. Each leaf has two uplinks, and each spine has four downlinks. So the rule is simply leaves times spines."
- SHOW: «Every» the cables draw one at a time (0.3 s apart) and the counter counts 1 … 8; «eight» it reads "4 × 2 = 8";
  «uplinks» leaf 1's two cables glow; «downlinks» spine 1's four cables glow; «rule» the counter becomes "cables = leaves ×
  spines".

b2 SAY: "Growing it is just as tidy. A fifth rack adds one leaf and two cables, one to each spine, and nothing else is touched. Need more bandwidth between racks? Add a spine, cabled to every leaf."
- SHOW: «Growing» the FourQs chip "How does it grow?" (desktop end-anchored (920, 48), the dock chip at the left; phone
  top lane, swapping); «fifth» the layout widens to five racks and rack 5 with its leaf slides in; «two→plus2» its two cables
  draw, tag "+2"; «touched» small ✓ on the other four leaves; «bandwidth» the cables pulse; «Add» a third spine slides in
  (3-spine layout); «every→plus5» its five cables draw, tag "+5".

b3 SAY: "The exam loves this one. Six leaves and three spines need six times three: eighteen links."
- SHOW: «exam» the racks fade and the layout becomes 6 leaves × 3 spines with no cables; «Six» the six leaves pulse;
  «three» the three spines pulse; «eighteen» eighteen cables draw quickly and the counter reads "6 × 3 = 18".

b4 SAY: "So Dana's question has an answer. Riverside chose spine and leaf because its traffic is mostly servers talking to servers, and every one of those paths is equally short and spread across every spine."
- SHOW: «answer» the fabric returns to Riverside's 4 × 2 with its racks; «servers» packet trains run between racks;
  «paths» each path shows "3 switches"; «spread» the trains alternate between the two spines; «every#2→done» the dock
  chip becomes "Riverside ✓ · equal paths" (chime `done`).

b5 SAY: "In Lab nineteen, you'll build a small model of it: two spines and two leaves, played by routers, since Packet Tracer has no data-center switches. You'll trace leaf, spine, leaf, then power off a spine and watch the traffic keep flowing."
- SHOW: «nineteen» the LabStrip "Lab 19 · a two-spine, two-leaf fabric" (desktop y 456–520 with the racks fading so the
  strip has the band; phone y 570–640); «two→small» the fabric shrinks to 2 spines and 2 leaves (desktop leaves at x 380 and
  620; phone x 190 and 350); «routers» the strip's sub "new file · routers play the switches"; «trace» a path leaf →
  spine → leaf highlights; «power» one spine goes `dead` (red ✕); «flowing» the path moves to the other spine ✓.

### 19 · flows — North-south and east-west (`flow-compass`, new; FlowView)
Set from frame 1: FlowView with the data-center outline and the five servers (web, app, database, cache, login) at
35%; no compass, cloud, firewall or arrows yet.

b0 SAY: "Last idea: which way traffic flows. Network diagrams are traditionally drawn like a map, with the internet at the top, the north, and the servers side by side along the bottom, east and west."
- SHOW: «flows» the servers pulse once; «map» the compass draws (cross only); «internet» the cloud and the edge firewall
  draw at the top; «north» the compass's N lights; «servers» the server row brightens; «east» E lights; «west» W lights.

b1 SAY: "Traffic going in or out of the network runs up and down the page: that's north-south. Traffic between servers inside runs sideways: east-west."
- SHOW: «out» a solid vertical double arrow runs from the cloud through the firewall to the web server; «north-south» its
  tag "north-south" (desktop start-anchored (500, 300); phone (290, 300)); «between» dashed arcs run between neighbouring
  servers; «east-west» their tag "east-west" (desktop (640, 322), above the arcs; phone (350, 450)).

b2 SAY: "Where you draw the boundary matters. North-south means crossing the edge of whatever you're looking at. In a data center, users reaching a server are north-south, even if they work for the same company, because they're outside the data center."
- SHOW: «boundary» the data-center outline glows; «crossing» the point where the vertical arrow crosses the outline rings;
  «data» the outline's tag "data center" types; «users» two users appear top-left with an arrow down through the firewall
  to the web server; «north-south#2→ns2» that arrow is solid and tagged "north-south"; «company» a tag "same company" on
  the users; «outside» it becomes "same company, outside the data center".

b3 SAY: "Look at a whole office instead, and a staff PC reaching a server down the hall stays inside: east-west. The exam usually means the data-center view: user to server is north-south, server to server is east-west."
- SHOW: «office» the outline grows to include the users (tag "office"); «hall» the users' arrow becomes dashed and
  sideways-styled (it no longer crosses the outline); «inside» its tag becomes "east-west"; «exam» the outline shrinks
  back to the data center (tag "data center"); «user» the vertical arrow glows with "user → server: north-south";
  «east-west#2→ew2» the arcs glow with "server → server: east-west".

b4 SAY: "Why does it matter? Years ago, most data-center traffic was north-south: a user asked a server for something, and it answered. Today, one request can set off dozens of server-to-server calls: the web server asks an application server, which asks a database, a cache, and a login service."
- SHOW: «Years» the arcs fade; a "years ago" tag (desktop (96, 290); phone (36, 290)); one request arrow down to the web
  server; «asked» it pulses; «answered» a reply arrow goes up; «Today» the tag becomes "today"; a request arrives at web;
  «dozens» a call counter starts ticking (desktop end-anchored (850, 290); phone (500, 290) end) and keeps ticking to 24
  through the beat; «web» a dashed arc web → app; «database» app → database; «cache» → cache; «login» → login.

b5 SAY: "So in most modern data centers, east-west traffic far outweighs north-south. That's exactly the traffic spine and leaf is built for: short, equal paths between any two servers."
- SHOW: «outweighs» a balance glyph appears (desktop (480, 300); phone (270, 300)) and tips: the "east-west" pan down;
  «spine» a spine-leaf glyph grows under the server row's centre with the tag "spine and leaf"; «equal» a ✓ beside it.

### 20 · microseg — Microsegmentation (`microseg`, new; FlowView, BrightMap)
Set from frame 1: FlowView with the four microseg servers (booking web, database, Records, backups), the firewall and
the cloud; outline tag "inside the network".

b0 SAY: "It matters for security too. The firewall at the network's edge, from chapter one point two, is a north-south control: it sees traffic crossing the edge."
- SHOW: «security» a small lock glyph on the outline's tag; «firewall» the firewall glows; «north-south» packets run down
  the vertical arrow through the firewall; «crossing» each one gets an eye glyph and "inspected" as it passes ✓.

b1 SAY: "Now an attacker breaks into the booking web server through a software bug. Everything they do next, moving from server to server, is east-west, and the edge firewall normally never sees it."
- SHOW: «attacker» a person icon (np-1-3 `Person`) with the tag "attacker" appears beside the booking web server;
  «booking» the server pulses; «bug» it turns red: "compromised" (a fault); «next» red dashed arrows start sideways from
  it; «east-west» their tag "east-west"; «never» the firewall's eye gets a neutral tag "doesn't see it".

b2 SAY: "Without more rules, the web server can reach every other server, so the attacker moves on to the records server and the backups."
- SHOW: «Without» the arrows grow; «every» they reach every other server; «records» Records turns red; «backups» backups
  turns red.

b3 SAY: "With microsegmentation, rules around each group of servers say the web server may reach the database only on its database port, and nothing else. The attacker's attempts to reach the records server and the backups are dropped and logged."
- SHOW: «microsegmentation» time rewinds: Records and backups return to normal (the web server stays red) and dashed
  fences draw around each server, tag "microsegmentation" (desktop end-anchored (920, 48); phone (270, 48)); «rules» a small
  gate glyph on each fence; «group» the fences pulse; «database» a web → database arrow passes its fence with a ✓
  and a tag "database port only"; «nothing» the other arrows from the web server turn grey; «attempts» red dashed arrows
  try Records and backups; «dropped» they stop at the fences with neutral ✕; «logged» a small log line "denied · logged"
  appears under each ✕.

b4 SAY: "In the cloud, you've already seen this: the security groups from chapter one point three, one around the web servers and one around the database, each allowing only what's needed."
- SHOW: «cloud» the outline's tag becomes "cloud VPC"; «security→sg» badge readers (np-1-3 `BadgeReader`) on the web and
  database fences, tag "security groups (1.3)"; «web» the web fence glows; «database→dbfence» the database fence glows;
  «needed» a ✓.

b5 SAY: "And Brightwater's own traffic, by direction. The clinic reaching the internet, and customers reaching the booking site, are north-south. KennelPC opening a patient record, and R1 sending its logs to the records server, are east-west."
- SHOW: «Brightwater's» the FlowView dissolves into the BrightMap with a dashed boundary "inside the clinic network" (LAN
  + R1; desktop x 140–920, y 196–512; phone x 30–512, y 206–650); «internet» a solid arrow FrontDesk → SW1 → R1 → ISP,
  crossing the boundary; «customers» a customer icon above the Cloud with a solid arrow into it ("booking site");
  «north-south→ns5» both arrows tagged "north-south"; «KennelPC» a dashed arrow KennelPC → AnnexSW → ClinicFiber → SW1 →
  Records, inside the boundary; «logs» a dashed arrow R1 → SW1 → Records; «east-west→ew5» both tagged "east-west" (the
  boundary pulses: they never leave it).

b6 PIN exam SAY: "On the exam: north-south crosses the edge, and edge firewalls see it. East-west stays inside, and filtering it between servers is called microsegmentation."

### 21 · final — Dana's whiteboard, done (`shape-final`, new; Whiteboard, FourQs, Ladder)
Set from frame 1: the Whiteboard with its four cards (no ticks), as in the open; the right panel empty.

b0 SAY: "Let's close the loop on Dana's whiteboard. Saturday's outage: SW1 is the center of a star, a single point of failure, so it got a spare and a UPS."
- SHOW: «loop» the four cards pulse in turn; «outage» card 1 highlights; «star» its answer line 1 "star: SW1 = SPOF"
  types; «spare» line 2 "→ spare + UPS"; «UPS» card 1's red sub turns `--text-secondary` and its ✓ lands.

b1 SAY: "The contractor's map: two stars, point-to-point links, a hub and spoke around the provider, and a tunnel. A hybrid, with its single points of failure marked."
- SHOW: «map» card 2 highlights; «stars» answer line 1 starts "stars"; «point-to-point» it continues ", links"; «hub» it
  ends ", a hub" ("stars, links, a hub"); «hybrid» line 2 "hybrid, SPOFs found"; «marked» the photo fades and the ✓
  lands.

b2 SAY: "The merger: a full mesh of three links, so North and South never hairpin through HQ, and they survive HQ going down."
- SHOW: «merger» card 3 highlights; «three» answer line 1 "full mesh: 3 links"; «hairpin» a tiny hairpin glyph with a
  neutral ✕ beside the line; «survive» line 2 "survives HQ down" and the ✓ lands.

b3 SAY: "And Riverside: spine and leaf, because its traffic is east-west, and every path between racks is leaf, spine, leaf, spread across every spine."
- SHOW: «Riverside» card 4 highlights; «east-west» answer line 2 "built for east-west"; «path» line 1 "equal paths,
  ECMP"; «spread→done» the ✓ lands and all four cards pulse together (chime `done`).

b4 SAY: "The four questions held up the whole way. Now the chapter in one breath. One center: star. Branches through a hub: hub and spoke. Two ends: point to point. Every pair linked: full mesh. A mix of shapes: hybrid."
- SHOW: «questions» FourQs `fold`: "4 questions ✓" (desktop (780, 104); phone (270, 420)); «breath» the Ladder heading
  "The chapter in one breath" (desktop (628, 140); phone: the fold line gives way to the heading at (34, 418)); rows light
  with their glyphs on their words: «center» "star"; «Branches» "hub and spoke"; «ends» "point to point"; «pair» "full
  mesh"; «mix» "hybrid".

b5 SAY: "A big campus: three tiers. One building: collapsed core. Heavy server-to-server traffic: spine and leaf. Traffic crossing the edge: north-south. Staying inside: east-west."
- SHOW: «campus» "three-tier"; «building» "collapsed core"; «server-to-server» "spine and leaf"; «edge» "north-south";
  «inside» "east-west" (ten rows; phone: the second column).

b6 SAY: "And watch for two traps. Two leaves cabled straight to each other for capacity break the design: capacity comes from adding spines. And access lists on the core are the wrong layer: policy belongs at distribution, so the core stays fast."
- SHOW: «traps» the Ladder fades to 30% and two small sketches take the right panel (desktop trap 1 y 150–290, trap 2 y
  320–470; phone: the board fades to 30% and the sketches take its place, trap 1 y 100–240, trap 2 y 260–390);
  «leaves» trap 1: two leaves under two spines with a direct leaf–leaf link; «break» an amber ✕ on that link, tag "breaks
  spine and leaf"; «spines» the link fades and a third spine slides in, ✓ "add a spine"; «access» trap 2: a core switch
  wearing a policy shield; «wrong» an amber ✕ on the shield, tag "wrong layer"; «distribution» the shield slides down onto
  a distribution switch, ✓; «fast» the core switch gets a speed streak ✓.

### 22 · homework — Homework (`class-plan` homework)
rowCues: ['p', 'l17', 'l18', 'l19', 'quiz', 'next']; previewRows: true; pagesDesc: [['Day 1: pages 1–5', 'day1'],
['Day 2: pages 6–10', 'day2']]; lineCues: { l17: { desc: 'd17', opens: 'o17' }, l18: { desc: 'd18', opens: 'o18' },
l19: { desc: 'd19', opens: 'o19' } }; labDesc (homework only, so each lab row carries its day): {
'ch1-6-draw-the-map': 'Day 1 · Map it with CDP', 'ch1-6-three-clinics': 'Day 2 · Hub-and-spoke vs mesh',
'ch1-6-spine-and-leaf': 'Day 3 · Build a small fabric' }; descAppend: { l17: { d: ['(Lab 16 · Reading the Nameplates)',
'sixteen', 1] } } (desktop only: on phones "opens brightwater-1-5-survey.pkt" is 32 characters and adding "(Lab 16)"
would run past x 516); sub: { d: 'Before the next chapter · about 4 hours over 3 days', p: 'About 4 hours · 3 days' },
subCue: 'days'; rowDesc: { quiz: { d: 'Day 3 · covers every page', p: ['Day 3 · covers every page', '80% finishes the
chapter'] }, next: { d: 'IPv4 Addressing and Subnetting', p: 'IPv4 addressing and subnetting' } }; rowGlyphs: none.
Desktop lab rows read "Day 1 · Map it with CDP" on the left and "~40 min · opens brightwater-1-5-survey.pkt" on the
right; Labs 18 and 19 read "~55 min · new empty file" / "~60 min · new empty file". Phone lab rows: "~40 min · Day 1 ·
Map it with CDP" (31 characters) / "opens brightwater-1-5-survey.pkt"; "~55 min · Day 2 · Hub-and-spoke vs mesh" (38) /
"new empty file"; "~60 min · Day 3 · Build a small fabric" (37) / "new empty file". Six rows: desktop rh = 66; phone 6 ×
80 = 480 ≤ 522.
The homework is about four hours (Day 1 ≈ 40 min of reading + Lab 17's 40 = 80; Day 2 ≈ 40 min of reading + Lab 18's 55
= 95; Day 3 = Lab 19's 60 + the quiz ≈ 20 = 80; ≈ 255 min), so it is split into three days (the 1.4 panel lesson):
Day 1 = pages 1–5 (the shapes) then Lab 17; Day 2 = pages 6–10 then Lab 18; Day 3 = Lab 19 then the quiz. Lab 18 needs
pages 2–4 (read on Day 1) and Lab 19 needs pages 8–9 (read on Day 2), so every lab comes after its pages.

b0 SAY: "That's today's class. Your homework is about four hours, so spread it over three days. Day one: read pages one to five, the shapes, then do Lab seventeen, Draw the Map, about forty minutes."
- SHOW: «class» the rows' frame (all rows at 35%); «homework→p» the pages row lights; «three→days» the sub "about 4
  hours over 3 days" pulses; «five→day1» the pages description types "Day 1: pages 1–5"; «shapes» it pulses;
  «seventeen→l17» the Lab 17 row lights; «minutes→d17» its "~40 min · Day 1 · Map it with CDP" types (desktop: "Day 1 ·
  Map it with CDP" left and "~40 min" right).

b1 SAY: "It opens the file you saved at the end of Lab sixteen, Reading the Nameplates; if you don't have it, do that lab first. You'll let CDP draw the clinic's map, then name every shape on it. Every row in the homework list under this video opens its steps."
- SHOW: «opens→o17» its "opens brightwater-1-5-survey.pkt" types; «sixteen» (desktop) "(Lab 16" types after it;
  «Nameplates» "· Reading the Nameplates)" completes it; «first» the Lab 17 row pulses; «CDP» a small CDP ring glyph
  pulses on the row's right end; «shape» a star-topo glyph pops beside it; «row→hwrow» every row pulses once in turn;
  «steps→hwsteps» the Lab 17 row glows.

b2 SAY: "Day two: pages six to ten, then Lab eighteen, Three Clinics, about fifty-five minutes, in a new empty file: hub and spoke, then a full mesh."
- SHOW: «ten→day2» the pages description adds " · Day 2: pages 6–10"; «eighteen→l18» the Lab 18 row lights;
  «fifty-five→d18» "~55 min · Day 2 · Hub-and-spoke vs mesh" types; «empty→o18» "new empty file" types; «mesh» the row
  pulses.

b3 SAY: "Day three: Lab nineteen, Spine and Leaf, about an hour, in another new file, where you build Riverside's fabric. Then take the chapter quiz."
- SHOW: «nineteen→l19» the Lab 19 row lights; «hour→d19» "~60 min · Day 3 · Build a small fabric" types; «another→o19»
  "new empty file" types; «Riverside's» the row pulses; «quiz» the quiz row lights and its "Day 3 · covers every page"
  types.

b4 SAY: "Score eighty percent, and chapter one point six is done. Next class is chapter one point seven: what all those /30s in today's labs really mean. IPv4 addressing and subnetting. I'll see you there."
- SHOW: «eighty» the quiz row's "80% finishes the chapter" pulses; «Next→next» the "Next class: chapter 1.7" row;
  «/30s→30s» its description starts typing (desktop "IPv4 Addressing and Subnetting"; phone "IPv4 addressing and
  subnetting"); «subnetting» it finishes; «there» the row glows once.

---

## Class plan rows
Learning path: the default (one video → pages 1–10 → Labs 17, 18, 19 → quiz); no PATHS entry is needed. All rows come
from `classPlan()`.
- **Intro (plan):** today's video → Read pages 1–10 → Lab 17 "Draw the Map" → Lab 18 "Three Clinics" → Lab 19 "Spine
  and Leaf" → Chapter quiz. Desktop 6 × 54 = 324; phone lab rows 80 (6 × 80 = 480). labDesc: Lab 17 "Map the clinic
  with CDP" · Lab 18 "Hub and spoke, then mesh" · Lab 19 "Build a small fabric". Lab 17's opens line "opens
  brightwater-1-5-survey.pkt"; Labs 18 and 19 "new empty file" (from `classPlan()`: their lab entries have no
  `startFrom`). No chain arrows (labSlots without `chainCue`). The quiz row reads "Chapter quiz" until plan b1 says
  "eighty percent finishes the chapter" (`subCues`).
- **Homework:** pages 1–10 ("Day 1: pages 1–5 · Day 2: pages 6–10") → Lab 17 (~40 min, Day 1, opens
  brightwater-1-5-survey.pkt, the file Lab 16 "Reading the Nameplates" saved) → Lab 18 (~55 min, Day 2, new empty file)
  → Lab 19 (~60 min, Day 3, new empty file) → quiz (80%, "Day 3 · covers every page") → Next class: chapter 1.7 "IPv4
  Addressing and Subnetting". The sub reads "Before the next chapter · about 4 hours over 3 days" (phone "About 4 hours
  · 3 days"). Total ≈ 255 min, spoken as "about four hours".
- Lab pointers inside class (each one short; the lab explains its own output; all drawn with the shared two-line
  LabStrip): Lab 17 at cdp b5 (let CDP draw the map, then name every shape) and cdp b6 (spoken: "in that lab you'll
  switch it off there"); Lab 18 at clinics b5 (both designs, watch the trace change); Lab 19 at fabric-math b5 (two
  spines and two leaves played by routers; trace; power off a spine). One Packet Tracer caveat is spoken in class,
  because it stops the lab from contradicting the video: fabric-math b5 "played by routers, since Packet Tracer has no
  data-center switches" (Lab 19's briefing). Everything else (hostnames before CDP, holdtime and Fast Forward Time, the
  /30 address plan, static routes, saving before powering off) is left to the labs.

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** clinics b6 → b7: "A company wants a full mesh between six regional offices. How many links? Work it out before
  I do." → "Six times five is thirty, divided by two: fifteen. If you remembered to halve it, you dodged the trap answer,
  thirty." (chapter drill; quiz Q1 uses the same formula with 8 → 28)
- **G2** tier-walk b3 → b4: "One of Building A's two distribution switches dies. What happens to the nurse's file?
  Think about what every access switch has two of." → "Nothing she'd notice… If you went straight to the two uplinks,
  that's the habit: look for the spare path before you predict an outage." (quiz Q20)
- **G3** loops b3 → b4: "…a leaf with four uplinks… running plain layer two with Spanning Tree. How many of those four
  uplinks actually carry traffic?" → "Just one… If you spotted that blocking means unused links, you've found the reason
  fabrics route." (quiz Q9)
- The three praise lines are worded differently (the trap avoided, the habit named, the reason found).
- Check-ins before big steps: shape b0 ("two words you'll hear all day"), mesh b1 ("Let's count"), tiers b1 ("five words
  you'll meet everywhere"), tier-walk b0 ("Let's follow one packet"), tier-walk b3 ("Now break something"), spine-leaf b4
  ("Follow what those rules give you"). The half-time point is spoken in tiers b0 ("We're about halfway through today's
  class. The basic shapes are behind you"), at ≈ 50% of the words (script: see "Motion plan check").
- Teacher voice: first-person lines to one learner: map b0 ("I'll draw every shape, and then break it"), open b6 ("I'll
  ask them again"), clinics b6 ("Here's one for you… before I do"), mesh b3 ("To memorize it"), star b4 ("One word of
  caution"), cdp b6 ("One habit to take with you"), tier-walk b4 ("that's the habit"), homework b4 ("I'll see you there").
  The mix-up and the wrong instinct are named first: star b4 (the word "hub"), hub-spoke b5 and tiers b7 (where each
  analogy breaks), shape b4 (cabled vs travels), hybrid b6 (mix vs one clear shape), loops b0 (why not one big layer 2
  network), final b6 (the two traps).
- What to memorize, said with the number or rule: mesh b3 ("To memorize it: everyone times everyone else, then halve
  it") and the pin b7; fabric-math b1 ("the rule is simply leaves times spines"); the exam pins (shape b4, hub-spoke b6,
  tiers b8, spine-leaf b8, microseg b6). What can wait: the CDP timers are spoken once and never asked again; VXLAN is
  handed to objective 1.8 (loops b5); the subnet maths to chapter 1.7 (p2p b4).
- The four questions are called back where a shape answers one: star b1 (grow, troubleshoot), star b2 (breaks), hub-spoke
  b2 (cost, breaks), p2p b3 (troubleshoot), p2p b5 (breaks), mesh b1 (cost), tier-walk b8 (troubleshoot), fabric-math b2
  (grow); final b4 says "The four questions held up the whole way".
- The cold open's question is the story hook, not a think-moment: open b5 names the idea and star b2–b3 answers it on the
  diagram.
- Rhetorical questions answered in the same beat (not guesses): hub-spoke b3 ("Why does the long way matter… ?"), p2p b3
  ("Why use it?"), tier-walk b7 ("why does policy sit at distribution… ?"), collapsed b4 ("When do you outgrow it?"),
  loops b0 ("Why do these fabrics route… ?"), flows b4 ("Why does it matter?").

## Ready check (end screen, `readyCheck`, 5 questions)
1. A company wants a full mesh between seven sites. How many links? → 21 (rewatch: mesh).
2. Two branches both link only to head office. How does a file get from one branch to the other? → through head office
   (hairpinning) (rewatch: hub-spoke).
3. Which three-tier layer routes between VLANs and applies access lists? → distribution (rewatch: tiers).
4. A fabric has five leaves and four spines. How many leaf-to-spine cables? → 20 (rewatch: fabric-math).
5. A web server queries a database server in the same data center. Which flow is that? → east-west (rewatch: flows).

## Lessons from the 1.3, 1.4 and 1.5 reviews, applied up front
| Finding (docs/video-review-panel.md and the 1.3 / 1.4 / 1.5 plan Review logs) | How this plan handles it |
|---|---|
| Scenes that turned back into text slides (1.5 round 1: two compare beats built as text columns) | Every compare is a picture: physical vs logical is the same map with a path and a tunnel (shape b2), star vs hub-and-spoke is the same shape scaled up (hub-spoke b0), three-tier vs spine-and-leaf is "1 switch vs 5" drawn as paths on the TierStack (spine-leaf b1), L2 vs L3 is two triangles side by side (loops b0–b1), STP vs routed is one leaf's four uplinks blocked then lit (loops b4–b5). The only text-led beats are the six narrated exam pins |
| 16 s empty boxes / placeholders | Empty things appear only for a beat and are filled on the next cue: the four FourQs slots (open b5: filled within one sentence), the three dashed card outlines (open b3 → b4), the "? links" pill (clinics b6 → b7, the next beat), the "? cables" pill (fabric-math b0 → b1), the "? of 4" pill (loops b3 → b4), the dashed "no backup" slot (star b2 → b3) |
| A payoff delivered as a typed text card | Every payoff is applied on the drawing: the spare and the UPS beside SW1 and SW1's ✕ turning ✓ (star b3); the third link drawn between North and South, the trace changing in the card, HQ off and North still talking (clinics b3–b4); every shape named on the clinic's own map (hybrid b1–b3); Riverside's cables counted on the fabric (fabric-math b1); the fences stopping the attacker (microseg b3); the whiteboard answers are two short lines per card |
| A picture that contradicts the narration | Checked beat by beat: the star's devices go dark only when SW1 fails (never before "Saturday"); the dashed direct branch link in hub-spoke b5 runs Branch 1–Branch 2 along the top so it never crosses the hub; "five switches" are numbered on the five switches of the path; the hairpin is drawn only through HQ; the "east-west" Brightwater flows (KennelPC → Records, R1 → Records) are drawn INSIDE a boundary and styled dashed, so their downward direction on a north-up map doesn't contradict "sideways" (microseg b5); the full mesh of three in the pet chain is drawn among the head office and the two data centers only |
| Analogies as text tables | The airline analogy is drawn on the hub-and-spoke sites (airports, a plane changing at the hub, a snowstorm), and where it breaks is drawn too (a direct link added); the roads analogy is three glyphs on the tier bands (streets, main road with lights, motorway with a car), and where it breaks (doubled roads) is the pairs glowing |
| Labels on panel borders, chips over device labels, paths through labels | Every shared drawing has named label lanes and tag slots (BrightMap `left`, `wanL`, `wanM`, `isp`, `tun`, `fib`, `annexTag`, `top`, phone `pLeft`; TierStack's left band lane and right note lane; Fabric's band labels with the leaf link clearance checked; FlowView's label positions); the phone label positions were checked against every link crossing at their height (the numbers are in the slot definitions) |
| Success shown in red (1.5 round 2) | Red is listed exhaustively in Conventions (faults only); "the loop dies" in loops b0 is a ✓, not red; the dropped attacker attempts are neutral ✕; the SPOF tags on things that haven't failed are amber |
| Rulers out of proportion / "not to scale" | The mesh growth is drawn as real node counts (5, 10, 20 dots with their real link counts), not as bars; the 1-vs-5 switch comparison is drawn as two real paths |
| A ★ with no legend, or a symbol that later means something else | Two ★, each with its meaning in its own words ("★ draw it, then break it", map b0; "★ everyone × everyone else, ÷ 2", the memorize tag, mesh b3); ✓ always means "works / done", ✕ red = fault, ✕ neutral = blocked or wrong by design, amber = changes or a SPOF that hasn't failed |
| Text scaled below the floor | Never scale text (Conventions); the mesh ring and the fabric re-lay out instead of shrinking, and the 10- and 20-node rings carry no labels |
| No Brightwater example | Every idea has one: topology and SPOF (the Saturday outage), physical vs logical (the VPN tunnel), CDP (SW1 → R1 → ISP), star (SW1), point to point (R1–ISP, the annex fiber), mesh (the merger), hybrid (the clinic map), three-tier vs collapsed core (Brightwater's three floors, collapsed b2), spine and leaf (Riverside, where Brightwater's X-rays will live), flows (Brightwater's own flows, microseg b5); the three-tier walk uses the chapter's nurse in Building A and the hub-and-spoke uses generic branches, each with a Brightwater second example (clinics) |
| A term told two different ways (1.5: "lanes") | "Hub" is told once as "the device in the middle" and the layer 1 hub is shown only to set it aside (star b4); "core" is the core LAYER everywhere ("core routers" in mesh b4 = routers at the core of a big network, consistent); "path cost" is defined once (spine-leaf b5) and used once (b6); "link" always means a cable or circuit between two devices; "uplink" is defined in tiers b1 and used in tiers b4, tier-walk b1–b4, fabric-math b1, loops b3–b5 |
| A number written two ways on one screen (1.5: GEO delay) | Each number appears once per screen: "4 × 3 = 12 link ends" then "÷ 2 = 6 links"; "6 × 5 = 30 ÷ 2 = 15" with the trap "30" explained; "4 × 2 = 8" |
| Story chip that invites the wrong exam answer | Cards dock only in the scene that solves them (card 2 in cdp and hybrid, card 3 in clinics, card 4 in fabric-math, card 1 shown in star b2–b3); no card is on screen while a different answer is taught |
| Terms used before they're taught | Defined on first use: topology (open b5), LAN / WAN (shape b0), physical / logical topology (shape b1), VLAN (shape b3, again in tiers b2), CDP / LLDP (cdp b0), single point of failure / SPOF (star b2; shown without the term in the open), hub as "the device in the middle" (star b4), hub and spoke (hub-spoke b0), hairpinning (hub-spoke b1), point to point (p2p b0), leased line and wireless bridge (p2p b2), mesh / full mesh (mesh b0), partial mesh (named in hub-spoke b5 as "which you'll meet in a few minutes", taught in mesh b5), wireless mesh (mesh b6), hybrid (hybrid b0), three-tier (tiers b0), uplink, aggregation, distribution block, policy (tiers b1–b2), multilayer switch (tiers b4: "switches that can also route"), collapsed core and two-tier (collapsed b1), leaf, spine, top-of-rack (spine-leaf b2), fabric and path cost (spine-leaf b5), ECMP (spine-leaf b6), broadcast storm (loops b1), Spanning Tree (loops b2, placed in domain 2), VXLAN (loops b5, handed to 1.8), north-south / east-west (flows b1), microsegmentation (microseg b3). "Partial mesh" in hub-spoke b5 and "VXLAN" in loops b5 are the only forward names, each with where it is taught |
| Forward reference left hanging | hub-spoke b5 "a partial mesh, which you'll meet in a few minutes" → mesh b5; open b4 "something called spine and leaf" → spine-leaf b2; p2p b4 "Chapter one point seven shows the math" (not in this video, said as such); loops b2 "Spanning Tree, which you'll meet in domain two" and b5 "objective one point eight" (said as later chapters) |
| No praise after think-moments / no half-time point | G1–G3 each praise the method in different words; half-time in tiers b0 at 49% of the words |
| Lab detail delivered in class | One Packet Tracer caveat only (Lab 19's routers standing in for data-center switches, fabric-math b5); hostnames, Fast Forward Time, holdtime, the /30 plan, static routes and saving before power-off are left to the labs; the traceroute addresses are on screen but never spoken |
| A long homework not split into evenings | About four hours, spoken as three days; every row carries its day |
| A title card reusing a lab's name | Title "The Shape of a Network"; the labs are "Draw the Map", "Three Clinics", "Spine and Leaf" |
| Chain arrows between labs that don't chain | Lab 17 continues 1.5's file; Labs 18 and 19 are new files: no `chainCue`, and the narration says "starts a new file" for both |
| Spoken number split across subtitles | No addresses are spoken; numbers are short ("forty-five", "a hundred ninety", "fifty-five minutes") |
| Cue key reused in a scene; cue on the wrong occurrence | Checked by script (Motion plan check): 0 duplicate keys, every multi-occurrence cue verified to be the intended (first) occurrence |

## Motion plan check (counted, not estimated)
Method: scratchpad l16/plancheck.py (a copy of l15/plancheck.py with the half-time marker moved to `tiers`): for every
beat, every cue word's position in the SAY (first occurrence, or #n, using `normWord` and the `cueIndex` rule), whether
it is found at all, duplicate keys per scene, cue order, and the longest run of spoken words with no new event across
each scene (beat tails joined to the next beat's head; pins excluded; a scene's set counts as the first event).
Target: **≤ 11 spoken words between new on-screen events** (≈ 4.4 s at 150 wpm, ≈ 5 s with a sentence stop: under the
6 s stillness gate with margin). **v1 result: every cue word found, 0 duplicate keys, 0 out-of-order cues, longest run
≤ 11 words in every scene; 4,752 words, 134 beats; 2,312 words (49%) precede `tiers`.** Every multi-occurrence cue was
checked by hand against the script's list: each fires on the occurrence the SHOW line means.

| scene | longest run (words) | scene | longest run (words) |
|---|---|---|---|
| open | 10 | tiers | 10 |
| title | 6 (icons draw from frame 1) | tier-walk | 11 |
| map | 8 | collapsed | 10 |
| plan | 9 | spine-leaf | 11 |
| shape | 10 | loops | 11 |
| cdp | 10 | fabric-math | 10 |
| star | 9 | flows | 10 |
| hub-spoke | 10 | microseg | 11 |
| p2p | 11 | final | 10 |
| mesh | 9 | homework | 9 |
| clinics | 10 | | |
| hybrid | 10 | | |

Continuous motion that also covers runs (not counted by the script, so not relied on): the open's LEDs and the clock
chip, the timer ring in cdp b1, the hairpin packet in hub-spoke b1, the dense link drawing in mesh b4, the call counter
ticking through flows b4, the ECMP packet trains in spine-leaf b6–b7 and fabric-math b4, the broadcast copies in loops
b1. The class-plan's moving bar is not counted as motion; the homework's typed lines carry the events.
Other motion rules: one main mover per beat; each scene's set drawn from its first frame (the BrightMap, the TierStack,
the Fabric, the FlowView, the sites at 35%); in-scene stage changes fire on the beat's first cue word (shape b3's star,
p2p b2's pairs, hybrid b4's chain, spine-leaf b2's fabric, loops b3's leaf, microseg b5's map); every transition
dissolves; no camera moves. Colour as in Conventions; never a ✕ and a ✓ on one object at once (SW1's ✕ is REPLACED by
the ✓ in star b3; the hub's ✕ clears before the airports turn back in hub-spoke b5).

## Pronunciation watch-list (phonemize every one IN CONTEXT before recording; add SPOKEN fixes only after checking)
Proposed SPOKEN replacements (audio only; the subtitle keeps the on-screen form). Check each with `Tokenizer().phonemize`
in its sentence first; several may already read correctly (1.5 found "R1" reads correctly).
- Devices: "SW1" / "SW1's" → "S W one" / "S W one's"; "R1" / "R1's" (check); "ISP" / "ISP's" → "I S P" / "I S P's";
  "HQ" → "H Q"; "AnnexSW" → "annex S W"; "KennelPC" → "kennel P C"; "ClinicFiber" → "clinic fiber"; "PC's", "PCs" (check
  "P C's"); "2911" → "twenty-nine eleven".
- Ports: "Gig 0/1" → "gig zero slash one"; "Gig 0/0" → "gig zero slash zero"; "Fas 0/5" → "fast zero slash five" (the
  subtitle keeps Packet Tracer's abbreviations, as the CDP table prints them).
- Subnets: "/30" → "slash thirty"; "/31" → "slash thirty-one"; "/30s" → "slash thirties".
- Letters: "LAN" ("lan"), "WAN" ("wan"), "LANs"/"WANs" ("lans", "wans"), "VLAN" / "VLANs" (the existing "vee-lan" rule),
  "CDP" ("C D P"), "LLDP" ("L L D P"), "VPN", "SPOF" (→ "S P O F"; "spoff" is also heard; pick the spelled form so it
  matches "single point of failure" letter by letter), "UPS" ("U P S"; check it doesn't read "ups"), "ECMP" ("E C M P"),
  "TTL" ("T T L"), "IP", "VXLAN" (→ "vee ex lan"), "PoE" (existing), "QoS" not spoken (we say "quality of service"),
  "ToR" not spoken, "CompTIA" ("comp-TEE-uh"), "IPv4" (existing rule "I P version four"), "IOS" not spoken.
- Letter-A contexts (the existing rules may not cover them): "A, B, C, and D" (mesh b1: "A," must read "eh", not "uh"),
  "The A to B link", "counted once from A", "from B", "Building A", "Building A's" (→ "building eh", "building eh's").
  The 1.5 lesson: a bare "A" reads as the article.
- Words: "topology" / "topologies", "hairpinning", "hierarchical", "multilayer", "multipath", "microsegmentation",
  "north-south", "east-west", "top-of-rack", "equal-cost", "two-tier", "three-tier", "collapsed-core", "pet-supply",
  "data-center", "server-to-server", "branch-to-branch", "point-to-point", "head-office", "snowstorm", "motorway",
  "aggregation", "redundancy", "quadruples", "Riverside", "Brightwater", "Dana", "Nameplates".
- Numbers (check each reads as written): "forty-five", "a hundred ninety", "fifty-five", "ten past nine", "sixty
  seconds", "thirty", "eighteen", "fifteen", "one point six", "one point seven", "one point three", "one point two".

## Component changes (shared components; every chapter's frames that use them must be re-checked)
1. **Whiteboard `deck` prop** (np-1-5.js): `deck: [cards]` replaces `WB_CARDS` (today `cards` merges overrides over the
   1.5 cards by index, which would bring 1.5's car / calendar / cut-line icons along). Each card also takes an optional
   `photo` (the tilted polaroid at the top-right, 0..1, fading as `done` rises) and `film` (the X-ray film glyph) and
   `rack` (a tiny rack glyph) icons. With no `deck`, nothing changes; re-check the 1.5 open and final frames anyway.
2. **FourQs** (new in np-1-6.js, not a FiveQs option): FiveQs hard-codes five rows, its row pitch (the 86-unit gap after
   row 1 for its second note line), its icons (QIcon n 0–4) and the "5 questions" badge text. A four-row copy is cheaper
   and safer than parameterising a shipped component; if a third chapter needs a question column, merge them then.
3. **Glyph kinds** (np-1-2.js): new `hub-spoke` (a centre ring with four spokes, one highlighted), `p2p` (two dots and a
   line), `mesh` (four dots, six lines), `hybrid` (a small star + a line + a small star), `tiers` (three stacked bars),
   `collapsed` (two stacked bars), `ns` (a vertical double arrow), `ew` (a horizontal dashed double arrow), `photo` (a
   tilted polaroid), `xray` (film with ribs), `rack`, `airport` (tower + runway), `plane`, `ups` (a battery box),
   `street`, `mainroad` (a road with a traffic light), `motorway`, `car`, `balance`. Existing kinds reused: `star-topo`,
   `spine-leaf`, `wifi`, `modem`, `lock`, `eye`. Adding kinds doesn't change existing frames.
4. **class-plan**: intro uses `labSlots` WITHOUT `chainCue` (teach.js draws the chain arrows only when `chainCue` is
   set: no change), `lineCues` and `subCues`; homework uses `pagesDesc`, `lineCues`, `labDesc`, `previewRows`, `sub`
   `{ d, p }` + `subCue`, `rowDesc`, and `descAppend` with a desktop-only `{ d: [...] }` form (check on the first capture
   that an entry with only `d` draws nothing on phones; if it falls back to `d`, add an empty `p`). Labs 18 and 19 get
   the "new empty file" opens line with no change: the lesson page maps `file: l.startFrom?.file || null`, and
   `classPlan()` turns a null file into "new empty file".
5. **lessons.js**: register '1.6' as one lesson `{ ...LESSON_NP_1_6, audio: AUDIO_NP_1_6 }` with `draft: true` until it
   ships; no PATHS entry (the default path is right).
6. **part-map**: no change (single part, 9 items: phone card y 104–542; desktop two columns 5 + 4); the phone aside at
   pAt (270, 580) is checked in the first capture.
7. **LogLines**: used as a plain terminal card (entries with free text, no verdicts); confirm the desktop width 330
   holds 27 mono-20 characters (27 × 12 = 324) and the phone window holds "Success rate is 0 percent" (25 × 11.4 = 285).

## New components (build risk and what each reuses)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| BrightMap (shared) | open, shape, cdp, star, p2p, hybrid, microseg | **High** | np-1-3 `VpcMap` slot API (`brightSlots(P)`, per-node / per-link `o`, `hi`, `dark`, `q`, `dash`, `solid`, `flow`, `cut`, `stop`); hulls, boundary, tunnel (`Tube`), named tag slots; 14 nodes on a phone is the tightest layout in the course so far: lint every state with every label and every tag slot filled, desktop and phone |
| Whiteboard `deck` (shared, changed) | open, cdp, star, clinics, hybrid, fabric-math, final | Low | np-1-5 Whiteboard + dock chips; new card icons |
| FourQs (shared, new) | open, star, hub-spoke, p2p, mesh, tier-walk, fabric-math, final | Low | a four-row copy of FiveQs; `slots`, `compact`, `fold`, `chip` |
| SiteBox (shared) | hub-spoke, clinics, p2p, hybrid, collapsed | Low | building outline + name; `dead`, `snow`, `airport` |
| ShapeNet (shared) | shape b3, hub-spoke, p2p b2, hybrid b4–b6, clinics | Medium | node/link renderer with layout morphs, `Pkt` paths, hulls; port the geometry ideas of GuideDiagram.js `ShapePicker` (TOPOLOGY_MODES) so the video and the reading's topology-picker look alike |
| MeshRing (shared) | mesh, clinics b6–b7 | Medium | ring layout, link-end stubs that join, re-layout to 5 / 10 / 20 nodes and to the partial / wireless examples; `RowTable` growth table |
| TierStack (shared) | tiers, tier-walk, collapsed, spine-leaf b0–b1 | **Medium-high** | the two-block campus with every X uplink, shields, ghost shields, the collapsed and floors variants, the servers variant; port GuideDiagram.js `ARCH_MODES` 'three-tier' / 'collapsed' as the starting geometry; lint all variants with notes in the right lane |
| Fabric (shared) | spine-leaf, loops b3–b5, fabric-math | Medium-high | spines / leaves / racks in 2–4 × 4–6 layouts, ordered cable drawing with a counter, ECMP packet trains, a dead spine, stop links; port ARCH_MODES 'spine-leaf' |
| LoopTri (shared) | loops | Medium | two triangles, circling chips, multiplying copies with a counter, a TTL countdown, a blocked link |
| FlowView (shared) | flows, microseg | Medium | compass, cloud, KIT `Firewall`, data-center outline, two server rows, solid vs dashed arrows, fences with gates, `BadgeReader`, `Person` |
| Ladder (final) | final | Low | glyph + name rows on cues |
| `shape-open` | open | Medium | BrightMap outage → Whiteboard morph (as 1.5's media-open), FourQs |
| `shape-views` | shape | Medium | BrightMap LAN / WAN / tabs / tunnel, ShapeNet VLAN star |
| `cdp-walk` | cdp | Medium-high | BrightMap unknown → discovered links, announcement chips, RowTable in the bottom band (desks hidden under it), the walk marker, LabStrip |
| `star-spof` | star | Medium | BrightMap star hull, dark devices, UPS + spare, hub icon |
| `hub-spoke` | hub-spoke | Medium | SiteBox + ShapeNet, hairpin, airline morph |
| `p2p-links` | p2p | Medium | BrightMap, three pairs, the /30 address strip |
| `mesh-count` | mesh | **Medium-high** | MeshRing stubs → links, 4 → 5 → 10 → 20 re-layouts, partial and wireless layouts |
| `tri-clinics` | clinics | Medium | SiteBoxes, LogLines trace card, HQ dead, the six-office ring |
| `hybrid-names` | hybrid | Medium | BrightMap hulls + tags in every slot at once (the densest frame: lint it first), ShapeNet pet chain |
| `tier-stack` | tiers | Medium | TierStack, term lines, notes, road glyphs |
| `tier-walk` | tier-walk | Medium | packet along five switches, two failure walks, ghost shields, the Building D ghost |
| `collapsed-core` | collapsed | Medium | TierStack collapse morph, floors variant, the four-pair mesh → core |
| `fabric` | spine-leaf | Medium-high | TierStack → Fabric dissolve, paths, cost tags, ECMP trains |
| `loop-storm` | loops | Medium | LoopTri, then the one-leaf / four-spine picture |
| `fabric-grow` | fabric-math | Medium | Fabric re-layouts (4×2 → 5×3 → 6×3 → 4×2 → 2×2), counter, LabStrip |
| `flow-compass` | flows | Medium | FlowView boundary changes, call counter, balance |
| `microseg` | microseg | Medium | FlowView fences, attacker, rewind, then BrightMap flows |
| `shape-final` | final | Medium | Whiteboard ticks, FourQs fold, Ladder, two trap sketches |

Suggested build order: BrightMap, TierStack, Fabric, MeshRing, ShapeNet + SiteBox, FlowView, LoopTri, FourQs, the
Whiteboard `deck` (each linted alone) → open … p2p (np-1-6a.js) → mesh … hybrid (np-1-6b.js) → tiers … loops
(np-1-6c.js) → fabric-math … final (np-1-6d.js).

## Questions for the plan reviewers
1. **SPOF said in the open before it is defined?** The open shows the idea (one box, everything down) and says "One part
   failed, and the shape of the network carried that failure to every desk"; the term "single point of failure" is
   first said and defined in star b2. Teacher / beginner: is that the right order, or should the open say the term?
2. **"Gig 0/1" in the subtitles** (cdp b3) matches the CDP table but not the "G0/1" style the labs' text uses in commands
   (`interface GigabitEthernet0/1`). SME / phone: keep Packet Tracer's CDP abbreviations, or say "G zero slash one"?
3. **BrightMap on phones** is the densest phone drawing in the course (14 devices, 13 links). Phone / motion: is the
   layout (positions in Shared drawings) readable, or should the phone drop WebHost and BackupISP outside the scenes that
   need them (hybrid b2, p2p b5, shape b0)?
4. **The FourQs callbacks** appear as chips on the spoken word (no spoken "that's the first question"). Teacher: enough,
   or should two of them be spoken (as 1.5 did with "Dana's second question")?
5. **Length.** ≈ 29–31 min for a chapter the overview estimated at 22. Teacher: is any scene padded (tier-walk is the
   longest at 350 words), or is any idea still thin (wireless mesh, collapsed-core outgrowth)?
6. **Microseg b5's east-west arrows** run downward on a north-up map (R1 → Records). Motion / beginner: does the
   dashed style + the boundary make "east-west = inside" clear, or will a learner read "down = south"?

## Review log
**DRAFT v1 (2026-12-13).** Written from the chapter (ch-1-6.js, 10 pages), its practice file (5 pretest, 19 checks, 20
quiz), objective 1.6's 11 leaf bullets, Labs 17–19 and the 1.5 hand-off (Lab 16's debrief and the 1.5 homework's "Next
class" row). Static self-check against the build rules: plancheck clean (every cue found at its intended occurrence, 0
duplicate keys, 0 order problems, longest run ≤ 11 words in every scene; 4,752 words, 134 beats, 22 scenes); every quiz,
check and pretest item mapped to a beat; every leaf bullet taught. Not yet reviewed: next is stage 2, the five-reviewer
plan review (scripts/lesson-review/plan_briefs.py).
