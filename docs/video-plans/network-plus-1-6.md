# Network+ 1.6 Network Topologies, Architectures, and Types — video plan

Status: APPROVED 2026-12-13 — v3 (all five reviewers APPROVE WITH CHANGES in the confirmation round; every change they
listed, optional ones included, is applied, see "Review log") · Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-1-5.md (APPROVED v3, built and
shipped) and network-plus-1-4.md, with every lesson in their Review logs and in docs/video-review-panel.md (1.3, 1.4 and
1.5 sections) applied up front (see "Lessons from the 1.3, 1.4 and 1.5 reviews").

## Goals
- Make all **11 official leaf bullets** of objective 1.6 understood (src/data/guides/network-plus/objectives.js): mesh,
  hybrid, star/hub and spoke, spine and leaf, point to point, the three-tier hierarchical model (core, distribution,
  access), collapsed core, and traffic flows (north-south, east-west). **Every bullet is TAUGHT in the video**
  (Coverage below); none is handed only to the reading.
- Supporting ideas the quiz and checks use (all from the chapter's `supporting` list and pages): LAN vs WAN; topology =
  the network's shape; physical vs logical topology (the VPN tunnel and the VLAN examples); single point of failure
  (SPOF); the four things a shape decides (what breaks, cost, growth, troubleshooting); discovering a topology with CDP
  and LLDP (both expanded; `show cdp neighbors` read as a sentence, with the local vs remote port mix-up named; Gig and
  Fas explained; devices that don't run CDP here; switch it off toward both providers); "hub" in a topology name ≠ the
  layer 1 hub; hairpinning and why it matters; the airline analogy and where it breaks; leased line, wireless bridge
  (directional antennas), tunnels as logical point to point; /30 (four addresses, two reserved, two usable) and /31 on
  point-to-point links; the full-mesh formula n × (n − 1) ÷ 2 worked from link ends; growth (5 → 10, 10 → 45, 20 →
  190); partial mesh; wireless mesh (home mesh Wi-Fi kits) and its per-hop cost; naming the shapes of a real network
  and its SPOFs (Brightwater, the pet-supply chain) and the exam rule for hybrid; access (PoE, VLANs, port security,
  uplinks), distribution (multilayer switches, aggregation, distribution block, policy, inter-VLAN routing), core;
  following a packet through five switches; one distribution switch failing (the gateway moves with it), then one core
  switch; the access switch as the remaining SPOF; why policy sits at distribution; the three payoffs of a hierarchy;
  the roads analogy and where it breaks; why a single building collapses core and distribution; when a collapsed core is
  outgrown (the mesh count again); leaf (top-of-rack) and spine; the two strict rules; fabric; the switches route;
  path cost and ECMP; losing a spine; TTL vs frames without TTL, the broadcast storm and the Spanning Tree Protocol
  (STP) blocking links, so fabrics route at layer 3 (VXLAN named as a tunnel and handed to chapter 1.8); cables =
  leaves × spines (4 × 2 = 8, 6 × 3 = 18; the mesh-formula trap) and how a fabric grows; the map convention behind
  north/south/east/west; where the boundary is drawn; why east-west dominates; Brightwater's own flows by direction
  (direction = crossing the edge, not up or down); edge firewalls see north-south only; microsegmentation (and security
  groups from 1.3 as the cloud version); the "spot what's wrong" traps (leaf-to-leaf links, ACLs on the core).
- Reading-only extras (named in the video at most, detail left to the page): bus and ring (page 1's note: not on
  N10-009; not spoken), the CDP/LLDP holdtime (180 s, Lab 17 explains it), the leaf peer link inside one rack (page 8),
  the spine/leaf port limits in the growth table (page 8), RFC 3021 by name, the look-alike table (page 10). None is a
  leaf bullet.
- Quiz (20 items) + page checks (19, incl. one ordering and one matching) + pretest (5): every item is answerable from
  the video alone (checked item by item: "Quiz map" below; the blind beginner answered all 39 correctly from v1).
- Labs (network-plus-guide.js, chapter '1.6'; numbers 17–19). **Only Lab 17 continues the clinic file; Labs 18 and 19
  start new, empty files** (no `startFrom`), so the class plan draws NO chain arrows between the three labs:
  - **Lab 17 "Draw the Map: Discover and Classify the Clinic's Topology"** (40 min, beginner, opens
    **brightwater-1-5-survey.pkt** (Lab 16's save), saves **brightwater-1-6-map.pkt**, which chapter 1.7's Lab 20
    opens): set hostnames, `show cdp neighbors` on SW1 (R1 on Gig 0/1, ClinicFiber on Fas 0/5), `show cdp neighbors` /
    `detail` on R1 (SW1 on Gig 0/0, ISP on Gig 0/1), ISP (R1, CloudGW; WebHost found with `show ip interface brief`),
    a shape table (two stars, point to point links, hub and spoke around ISP, a logical point-to-point tunnel, hybrid
    overall), SPOFs (SW1, ClinicFiber and the fiber, R1, ISP: ISP because R1 has no route through BackupISP yet), flows
    (KennelPC → Records and R1 → Records syslog east-west; FrontDesk → WebHost and a customer → the booking site
    north-south), `no cdp enable` on R1 G0/1 and G0/2. Its last steps use page 7 (three floors) and page 9 (flows).
  - **Lab 18 "Three Clinics: Hub and Spoke, Then Mesh"** (55 min, intermediate, **new empty file**, saves
    **brightwater-1-6-branches.pkt**, which chapter 1.7's Lab 22 opens): HQ / North / South 2911s, links
    172.16.1.0/30 and 172.16.2.0/30, loopbacks 10.0.0.1, 10.1.0.1, 10.2.0.1 /24, static routes (spokes default to HQ),
    North → South traceroute = 2 hops via HQ, HQ powered off = SPOF, a North–South link 172.16.3.0/30 = full mesh,
    1 hop, survives HQ off; 10 sites → 45.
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
| Q3 least policy, fastest | core | tiers b4 ("as little policy as possible"), tier-walk b7, final b6 |
| Q4 the two spine-and-leaf rules | every leaf to every spine; no leaf-to-leaf | spine-leaf b3, b9 pin |
| Q5 250 staff, three floors | collapsed core | collapsed b0–b2 (Brightwater's three floors) |
| Q6 east-west | between devices inside | flows b1, b3, b6–b7 |
| Q7 one fiber run main building → annex | point to point | p2p b1; hybrid b1 |
| Q8 match the three layers to their jobs | access / distribution / core | tiers b1–b4, b7 pin |
| Q9 why fabrics route at layer 3 | loop prevention would block the extra links | loops b1–b5 (G3) |
| Q10 single point of failure | one part others depend on, no backup | open b2 ("with no backup"); star b2 (defined) |
| Q11 stars + fiber + hub-and-spoke VPNs | hybrid | hybrid b3, b6 |
| Q12 head-office router fails in hub and spoke | every branch loses every other site | hub-spoke b2, b4 ("strands everybody"); clinics b2 |
| Q13 3 spines, 6 leaves | 18 | fabric-math b1 (the rule), b3 (this exact item, with the mesh-formula trap) |
| Q14 the leaf is typically | the top-of-rack switch | spine-leaf b2 |
| Q15 full vs partial mesh | full links every pair; partial only where needed | mesh b0, b5 |
| Q16 PoE + VLAN per port | access | tiers b1, b7 pin |
| Q17 what ECMP lets a leaf do | use all its spine links at once | spine-leaf b7 |
| Q18 logical point to point that isn't one cable | a VPN tunnel | shape b2; p2p b1 |
| Q19 "most traffic goes between servers" | spine and leaf | flows b5; fabric-math b4 |
| Q20 why two uplinks per access switch | one distribution switch can fail safely | tiers b1 ("it usually has two"); tier-walk b3–b4 (G2) |
| Checks (19) | — | topology-why: physical vs logical → shape b1–b4; CDP → cdp b0–b2 · star: branch-to-branch path → hub-spoke b1; star weakness → star b2 · point-to-point: leased line → p2p b2; /30 → p2p b4 · mesh: growth → mesh b4; partial → mesh b5 · hybrid: overall topology → hybrid b3, b6; "most real networks" → hybrid b3 · three-tier: inter-VLAN routing + ACLs → tiers b3; ordering (access → distribution → core → distribution → access) → tier-walk b2 · collapsed-core: what it combines → collapsed b1; best fit → collapsed b0 · spine-leaf: path → spine-leaf b4; more bandwidth → fabric-math b2 · traffic-flows: edge firewall vs an attacker inside → microseg b1; customer loading the website → flows b1, b6 · compare (matching three-tier / collapsed / spine and leaf / hub and spoke) → final b5–b6 |
| Pretest (5) | — | star → star b0; 4 routers → mesh b1–b2; access → tiers b1; web → database east-west → flows b1, b4; what connects to a leaf → spine-leaf b2–b3 |

### Coverage (11 leaf bullets → scene)
Star/hub and spoke → star, hub-spoke · point to point → p2p · mesh → mesh, clinics · hybrid → hybrid · core,
distribution, access → tiers, tier-walk · collapsed core → collapsed · spine and leaf → spine-leaf, loops, fabric-math ·
north-south, east-west → flows, microseg. The final scene recalls all eleven in "the chapter in one breath".

## Length
Counted by script from the SAY lines below (6 narrated exam pins included; method in "Motion plan check"):
- **≈ 5,176 words**, 22 scenes, 138 beats → ≈ 34.5 min at the 150 wpm planning rate, **≈ 32–33 min recorded** (1.5
  recorded 6,203 words in 38.2 min, ≈ 162 wpm, which gives ≈ 32 min; 1.4 ran 155–160 wpm with its pins, ≈ 33 min).
  v3 adds 12 words to v2 (the gateway gloss, ISP in the SPOF list, the generic data center, the STP letters line).
  v2 adds ≈ 410 words to v1's 4,752: the four questions spoken, the tier terms taught where their tier needs them, the
  /30 reserved addresses, the CDP port mix-up, the SPOFs marked on the clinic map, Brightwater's flows with the
  "down ≠ south" trap named, the fabric's switches that route, the mesh-formula trap, and the saved-file hand-off.
- **One video.** It is under the ~40-minute ceiling, and the chapter's three mechanisms (the full-mesh formula, the
  failure walks through the hierarchy, and the routed fabric with ECMP and its cable count) each need two worked examples
  that build on the shapes before them. A split would also break the labs: Lab 17 needs pages 1–5, 7 and 9, Lab 18 pages
  2–4, Lab 19 pages 8–9, so a Part 1 would end with no complete lab and a Part 2 would hold all three. The user's rule is
  one video up to about 40 minutes.
- Why longer than the overview's "~22 min": that estimate (docs/network-plus-video-plan.md) was made before the
  build standard; this plan gives every idea the what → how → Brightwater example → second example → why pattern, two
  worked failure walks, three think-moments and six exam pins, like 1.5 (estimated 24.5, recorded 38). The teacher
  reviewer checked every scene for padding and found none.
- Head-room: up to ≈ 6,300 words (≈ 1,120 more than v3) this stays one video (≈ 40 min). Beyond that, split after
  `hybrid` (page 5): Part 1 "Shapes" (pages 1–5), Part 2 "Designs and directions" (pages 6–10, Labs 17–19).
- No spoken durations for the video (the map shows the recorded minutes on screen, on the word "class"); lab times are
  spoken in the homework only.

## Addresses and names (one source of truth: the chapter and the labs)
- **Brightwater Veterinary Clinic**; mentor **Dana**. Clinic LAN 192.168.10.0/24 (never spoken in this video).
- **The clinic map** (the BrightMap drawing; the file Lab 17 opens, brightwater-1-5-survey.pkt = BACKUP_TOPOLOGY):
  **R1** (2911), **SW1** (2960), **FrontDesk**, **ExamRoom**, **Records** (server), **ExamAP** (the exam-room access
  point; the chapter calls it "the exam-room access point"), **ClinicFiber** (switch with the fiber module), **AnnexSW**,
  **KennelPC** (in the kennel annex), **ISP** (the provider's router), **WebHost** (the hosting company's server from
  chapter 1.2's Lab 5, "WebHost – Brightwater Booking"; spoken once, in hybrid b2, as "WebHost from chapter one point
  two"), **Cloud** (the VPC behind CloudGW where the booking site lives since 1.3; drawn as one cloud labelled "Cloud",
  "booking site" in flows b6), **cable modem** (phone label "modem"), **BackupISP**. VetLaptop and CableCo are left off
  the drawing (not needed by the chapter's shapes). The chapter itself uses these lab names in its pages (hybrid table,
  CDP table), so the map shows them; narration says "SW1", "R1", "ISP", "AnnexSW", "KennelPC", "WebHost" with SPOKEN
  fixes (Pronunciation watch-list).
- Ports and CDP (chapter page 1 table = Lab 17 steps 1–2): SW1 sees **R1** on local **Gig 0/1**, R1's port **Gig 0/0**,
  capability R, platform 2911; **ClinicFiber** on local **Fas 0/5**, its port **Fas 0/1**, capability S, platform
  PT-Switch. R1 sees **SW1** on its Gig 0/0 (SW1's Gig 0/1, platform 2960) and **ISP** on its Gig 0/1 (ISP's Gig 0/0,
  2911). On screen and in subtitles the ports read as CDP prints them ("Gig 0/1", "Fas 0/5"); a command or config on
  screen uses the lab's G0/1 form ("no cdp enable" on G0/1 and G0/2). CDP announces every **60 s**, LLDP every **30 s**;
  LLDP = Link Layer Discovery Protocol, the vendor-neutral standard (IEEE 802.1AB, not spoken). In this file the PCs,
  the server and the AccessPoint-PT don't run CDP (Cisco access points and IP phones can; the video says "this simple
  access point… here"). CDP is turned off on R1's two internet-facing ports (Lab 17 step 6: G0/1 and G0/2).
- R1 ↔ ISP is **203.0.113.0/30** (R1 **.1**, ISP **.2**; Lab 5); the addresses appear on screen in p2p b4 only, never
  spoken. **/30** = four addresses: the first names the network, the last is the broadcast address, so exactly two are
  usable; **/31** = two addresses in total, both usable.
- **The backup line** (1.5's Lab 15): cabled through the cable modem to BackupISP, but R1 has no route through it yet
  (Lab 17 step 5; the floating static default comes in chapter 2.1's Lab 27), so ISP stays a single point of failure
  and the video never shows traffic on the backup line.
- **The Saturday outage** (chapter page 2 example): SW1's power supply failed one Saturday; every device on SW1 went
  offline at once, the annex too (it reaches the clinic through SW1 Fa0/5 and ClinicFiber; page 2 and Lab 17 step 5
  both say so). Only SW1 lost power: the end devices are drawn `offline`, not unpowered. Dana kept the star and reduced
  the impact: a **spare switch** on the shelf and SW1 on a **UPS** (an uninterruptible power supply, a battery backup:
  "a short power cut"). The time ("ten past nine") is the video's own detail.
- **The contractor** (Lab 17 briefing): a new IT contractor starts **next week**; the only diagram is a **photo of
  Dana's whiteboard from last year**.
- **The merger** (chapter page 4 example = Lab 18): Brightwater becomes **HQ**; the two other clinics are **North** and
  **South**. Hub and spoke = 2 links; full mesh = 3. North → South trace: hop 1 **172.16.1.1 (HQ)**, hop 2
  **172.16.2.2 (South)** (Lab 18 step 3 notes some Packet Tracer versions show 10.2.0.1; the card keeps 172.16.2.2);
  after the third link: one hop **172.16.3.2 (South)**; South's LAN **10.2.0.1** (all on screen only, in the traceroute
  card).
- **Riverside Animal Hospital** (Lab 19 briefing and chapter page 8): will store Brightwater's X-rays; **4 racks, a leaf
  on each, 2 spines → 8 cables**; a fifth rack = one leaf + 2 cables. Lab 19 builds a 2-spine, 2-leaf model with routers.
- Other chapter examples used: the nurse in **Building A** opening a file on a server in **Building C** (page 6);
  Brightwater growing to **three floors** (page 7, also Lab 17 step 6's document prompt); the **pet-supply chain**: 40
  stores, a head office, two data centers, the DC–DC fiber being one of the mesh's three links (page 5); the **web
  server** attack (page 9's booking web server, told in the video as a generic company data center's web server so it
  never seems to cross Brightwater's own edge).
- Numbers spoken (all from the chapter): n × (n − 1) ÷ 2 (spoken "n times one less than n, divided by two"); 4 × 3 = 12
  ends ÷ 2 = 6; 5 → 10, 10 → 45, 20 → 190; 6 → 15; 10 branches → 10 links (hub and spoke); 3 sites → 3 links; 4
  buildings → 6 links; 40 buildings → 40 blocks; five switches (access, distribution, core, distribution, access) vs
  three (leaf, spine, leaf); 4 leaves × 2 spines = 8; 6 × 3 = 18; one of four uplinks under Spanning Tree; /30 = four
  addresses, two reserved, two usable; CDP 60 s, LLDP 30 s.

## Chapter text alignment
The chapter pages were updated after the v1 review (commit ca11cb6, "Chapter 1.6 text: fixes from the video plan's SME
review"), so most v1 items are closed. What the chapter now says, and what still differs:
1. **Closed: the Saturday outage and the annex.** Page 2 now says the annex went dark too, "which reaches the clinic
   through SW1 and ClinicFiber", as the video and Lab 17 step 5 do.
2. **Closed: the UPS as the fix.** Page 2 now gives the spare switch first (it covers a dead power supply) and then the
   UPS ("uninterruptible power supply, a battery backup") "so a short power cut can't take it down either", the video's
   order and wording (star b3).
3. **Closed: Riverside's name.** Page 8 now names "Riverside, a regional animal hospital".
4. **Closed: AnnexSW is an access switch.** Page 7 now says "SW1 and the annex switch are its access switches" (the
   video's collapsed b3; v1 said "SW1 is its only access switch", which AnnexSW contradicted).
5. **Closed: why fabrics route.** Page 8 now says Spanning Tree blocks links to stop loops and that fabrics route so no
   links are wasted (routers don't flood; TTL is the safety net), as loops b2–b5 say.
6. **Closed: the DC–DC fiber.** Page 5 now says the link between the two data centers is "one of the mesh's three
   links", as hybrid b5 does.
7. **Closed: smaller fixes.** A hub repeats out "every other port" (page 2 note, star b4); "six PCs" in the VLAN example
   (page 1, shape b3); "Gig 0/1 … Gig 0/0" in page 1's read-it-as-a-sentence line, matching its own table and the video.
8. **Still differs (no change needed): Lab 19's trace has four hops, the chapter says "three switches".** tracert lists
   the destination host as its last line, so leaf → spine → leaf + DbServer = four lines; the path still crosses three
   switches. The video says "three switches" and the LabStrip says "trace leaf, spine, leaf"; the lab explains its own
   output.
9. **Still differs (later chapter): two "North" clinics.** Lab 18's North/South are a standalone model file; chapter
   3.5's NorthR (10.62.0.0/16 over a site-to-site VPN) is the real merged clinic. Not a conflict here (the video says
   only "two other clinics, North and South"); 3.5 may want one line saying the merger's WAN became site-to-site VPNs.
10. **Same: ten branches need ten links; doubling bandwidth.** Page 2 and hub-spoke b2 agree. Page 8's "doubling the
    bandwidth adds 2 spines" and fabric-math b2's "Add a spine, cabled to every leaf" are both right (2 → 4 spines
    doubles; one more adds a third).
11. **Same: CDP timers.** Page 1 and Lab 17 agree (CDP 60 s, LLDP 30 s, holdtime 180 s); the video speaks only the two
    intervals and says the command matters more.
12. **The CDP table is simplified.** Page 1 labels its table "simplified"; the video uses the same strings ("2911",
    "PT-Switch", single capability letters). Packet Tracer's real strings are copied at build time (see "For the
    build").
13. **Open (suggested chapter edit, SME N4): page 8's triangle storm still says "copies multiply"**, the mechanism the
    video corrected (loops b1). Suggested page 8 wording: "one broadcast frame can circle forever, both ways round, and
    every new broadcast adds more copies that never die, so within seconds the network is flooded". Not edited here
    (this round edits the plan only).
14. **The microsegmentation example is generic in the video.** Page 9 tells it as an attack on "the booking web
    server"; microseg b1 says "a company's data center… its web server" and the servers are "web", "file server",
    "database", "backups", because flows b6 has just put Brightwater's booking site in the cloud, outside the clinic's
    edge (beginner N1). Same mechanism, no contradiction; the page may keep its wording.
Otherwise the video uses the chapter's own examples (the Saturday outage, the clinic map, the merger, the three floors,
the pet-supply chain, the nurse's packet, the web-server attack, Riverside) and the labs' device names, ports and
addresses.

## Story
- **Cold open (problem):** the class picks up where 1.5 handed off ("Last class, you mapped every link… Today we step
  back and look at the shape"). Last Saturday at ten past nine, every desk at Brightwater went dark at once, including
  the kennel annex: one box, SW1's power supply, with no backup, and the shape of the network carried the failure
  everywhere. The outage goes on Dana's whiteboard beside three jobs: the contractor's map (starts next week; the only
  diagram is a year-old photo of the whiteboard), the merger with North and South (two links or three?), and
  Riverside's new data center ("why spine and leaf?"). One idea under all four: the network's shape, its topology, and
  the four things a shape decides (what breaks, what it costs, how it grows, how you troubleshoot it).
- **Thread:** the whiteboard's four cards, each solved where its idea is taught and docked as a full-size chip
  (Whiteboard `dock`) while a scene works on it: the outage in `star` b3 (keep the star; a spare + a UPS); the
  contractor's map across `cdp` (let the devices draw it) and `hybrid` (name every shape and mark its SPOFs: a hybrid);
  the merger in `clinics` (full mesh, three links, survives HQ going down); Riverside in `fabric-math` (equal, short
  paths, built for east-west). The four questions are SPOKEN where the first two shapes answer them (star b1–b2: grow,
  troubleshoot, breaks; hub-spoke b2: cost, breaks), then come back as small chips on the spoken word where later shapes
  answer one (p2p b3 and b5, mesh b1, tier-walk b8, fabric-math b2), and final b4 names all four with a tick each.
- **The clinic map (BrightMap)** is the running picture for the clinic's own network: it is the outage in the open,
  the physical vs logical views, the CDP walk, the star (morphed into a real star ring), the point-to-point links, the
  hybrid naming with its SPOFs, and Brightwater's flows (flows b6–b7). It is drawn north-up (the internet side at the
  top), so `flows` can reuse the map convention it teaches, and then name the trap that a downward arrow on it is not
  "south".
- **Payoff (final):** the whiteboard returns with all four cards ticked and two-line answers, the four questions tick
  off, "the chapter in one breath" ladder lights every shape and design on its spoken cue, and two traps are shown and
  fixed on small drawings beside the ladder.

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | Saturday, every desk dark | 250 | topology-why | `shape-open` (new; BrightMap, Whiteboard, FourQs) | — |
| 2 | title | The Shape of a Network | 11 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 77 | — | `part-map` (reused, single part) | — |
| 4 | plan | Class plan | 83 | — | `class-plan` intro (reused) | Labs 17–19 |
| 5 | shape | Physical and logical | 211 | topology-why | `shape-views` (new; BrightMap, ShapeNet) | exam pin |
| 6 | cdp | Let the devices draw the map | 279 | topology-why | `cdp-walk` (new; BrightMap, RowTable) | Lab 17 |
| 7 | star | The star and its weak point | 227 | star | `star-spof` (new; BrightMap star ring) | — |
| 8 | hub-spoke | Hub and spoke | 267 | star | `hub-spoke` (new; ShapeNet, SiteBox) | exam pin |
| 9 | p2p | Point to point | 273 | point-to-point | `p2p-links` (new; BrightMap, ShapeNet) | — |
| 10 | mesh | Full and partial mesh | 330 | mesh | `mesh-count` (new; MeshRing, RowTable) | exam pin |
| 11 | clinics | Two links or three? | 215 | mesh | `tri-clinics` (new; ShapeNet, SiteBox, LogLines) | Lab 18 |
| 12 | hybrid | What real networks look like | 261 | hybrid | `hybrid-names` (new; BrightMap, ShapeNet) | Lab 17 |
| 13 | tiers | Access, distribution, core | 358 | three-tier | `tier-stack` (new; TierStack) | exam pin |
| 14 | tier-walk | Follow one packet, then break it | 374 | three-tier | `tier-walk` (new; TierStack) | — |
| 15 | collapsed | Collapsed core | 237 | collapsed-core | `collapsed-core` (new; TierStack) | — |
| 16 | spine-leaf | Spine and leaf | 343 | spine-leaf | `fabric` (new; TierStack → Fabric) | exam pin |
| 17 | loops | Why fabrics route | 289 | spine-leaf | `loop-storm` (new; LoopTri, Fabric) | — |
| 18 | fabric-math | Count the cables | 206 | spine-leaf | `fabric-grow` (new; Fabric) | Lab 19 |
| 19 | flows | North-south and east-west | 287 | traffic-flows | `flow-compass` (new; FlowView → BrightMap) | Lab 17 |
| 20 | microseg | Microsegmentation | 187 | traffic-flows | `microseg` (new; FlowView) | exam pin |
| 21 | final | Dana's whiteboard, done | 216 | compare | `shape-final` (new; Whiteboard, FourQs, Ladder) | — |
| 22 | homework | Homework | 195 | — | `class-plan` homework (reused) | Labs 17–19 |
| | | **total** (138 beats) | **≈ 5,176** | ≈ 34.5 min at 150 wpm · **≈ 32–33 min recorded** | | |

(Word counts are counted by script from the SAY lines, pins included; see "Motion plan check".)

New scene components live in `src/components/guide/lessonAnims/np-1-6.js` (the shared drawings below and the
story-only glyphs) and one file per scene group so builders can work in parallel (the 1.3 / 1.4 / 1.5 tooling lesson):
`np-1-6a.js` (open … p2p), `np-1-6b.js` (mesh … hybrid), `np-1-6c.js` (tiers … loops), `np-1-6d.js` (fabric-math …
final).

### Conventions used in every scene below (same as 1.3, 1.4 and 1.5)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word as `normWord` sees it (lower case, everything but letters and digits removed), so
  hyphenated words and port names are one cue («north-south» = "northsouth", «top-of-rack», «0/1» = "01", «/30» =
  "30"). The cue KEY is the word itself (normalised) unless written «word→key»; keys are unique within a scene (checked
  by script). Cue words never appear with guillemets outside their own beat (layout notes name other beats' events in
  plain words).
- **Device and exam names are written in their on-screen form** in SAY ("SW1", "R1", "ISP", "Gig 0/1", "Local intf",
  "/30", "ECMP", "VXLAN", "SPOF", "STP"), so the subtitle matches the label and the lab; the audio gets a SPOKEN fix for
  each (Pronunciation watch-list). Plain quantities are spelled as spoken ("forty-five", "a hundred ninety"). No
  addresses are spoken.
- Sound effects point at cue keys. Chimes (payoffs only): star `impact`, clinics `between`, hybrid `room`,
  fabric-math `done`, final `done`.
- **Colour rule:** red only for a real fault (something that should work and doesn't): the dead SW1 and the offline
  devices in the open and star b2, the bad cable in star b1, the failed R1–ISP link in p2p b5, the failed link in mesh
  b0, HQ powered off and the failed ping in clinics, the snowstorm-closed hub in the airline picture, the dead
  distribution / core switch in tier-walk, the dead pair switch in collapsed b3, the dead spine in spine-leaf b8 and
  fabric-math b5, the broadcast storm's links in loops b1, the compromised web server and the reached servers in
  microseg b1–b2. A choice that is simply wrong or a rule doing its job gets the **neutral ✕** (XBadge `tone:
  'neutral'`): the absent leaf-to-leaf and spine-to-spine links, Spanning Tree's blocked links, the attempts stopped at
  the microsegmentation fences (drawn in `--text-primary`, not red), CDP stopped at R1's provider ports, "no separate
  core", a flooded broadcast stopped at a router. Amber = "this changes / trap / a SPOF that hasn't failed": the direct
  branch link being added, the North–South link being added, hub = SPOF, ISP = SPOF ("needs a route"), the SPOF tags on
  the hybrid map, "+ delay", the access-switch SPOF in tier-walk b6, the "≠ roads" tag and the road closure (tiers b6),
  "down ≠ south", the traps in final b7. **No layer colours.** North-south and east-west are told apart by arrow STYLE
  and their tags or legend (north-south solid, east-west dashed), never by colour alone.
- **Device states on the BrightMap:** `dark` = unpowered (icon 35%, LEDs off, red dot): SW1 alone in the outage;
  `offline` = powered but cut off (icon at full, screen grey, red dot): every device behind SW1.
- **Never scale text.** A drawing's `scale` (or a layout with smaller devices) scales SHAPES only; every label is drawn
  at full size (≥ 20 desktop / ≥ 19 phone units) in its own lane. No mini maps, no scaled-down cards: a waiting card is
  a Whiteboard `dock` chip; a picture that changes size (the mesh ring from 4 to 20 nodes, the fabric from 4 to 6
  leaves) re-lays out its nodes and keeps its labels full size or drops them (20 nodes carry no labels).
- **Content text is never faint.** Content tags use `--text-primary` or `--text-secondary`; only objects the narration
  sets aside are dimmed (to 25–35%), and nothing dimmed carries a mark or a label the narration needs.
- **Fixed lanes:** desktop right-lane notes are ≤ 21 characters a line (19 / 600), stacked at +24, and a new term
  REPLACES the previous one; every note fades on the next beat's first cue unless the SHOW line says it stays.
- "Phone:" lines give the 540×675 layout (labels ≥ 19 units, full text colour for content, nothing within 24 units of
  the edge). A beat without a Phone line uses the scene's phone set with the same events.
- **Phone top lane (y 30–62) holds one chip at a time.** When a scene shows a dock chip (end-anchored at x 506) and a
  FourQs callback chip or a lab chip is due, that chip takes the lane for 2.5 s (the dock chip fades out and back in); on
  desktop the dock chip is start-anchored at x 40 and the callback chip end-anchored at x 920 in the same lane, both
  visible.
- **Lab pointers over a finished map are never a strip over its devices:** desktop fades the band under a LabStrip
  first (cdp b6); hybrid b3 and flows b7 use a top-lane chip; phones use a top-lane chip wherever the strip would cover
  devices (cdp b6).
- Nothing is drawn before its word; each beat moves one main thing at a time, secondary events are small (a tag, a
  pulse). Each scene's set is drawn from its first frame; an in-scene stage change fires on the beat's first cue word.
  Sequences that must finish inside a beat have a duration: the 45- and 190-link webs (mesh b4) and the 18 cables
  (fabric-math b3) draw in ≤ 1.2 s.

### Shared drawings (np-1-6.js)
Every drawing is linted ALONE (desktop + phone, every state, every label on) before any scene uses it, as 1.4 did with
DoorBuilding and 1.5 with AnnexMap. Device icons are KIT `Device` / `DevShape` (pc, switch, router, server, cloud) and
the access point and cable modem are np-1-2 `Appl` boxes (`wifi`, `modem`), so 1.6 looks like 1.1–1.5. Device scale:
desktop 0.85, phone 0.7 unless a drawing says otherwise; labels are drawn by the drawing in named lanes (never KIT
Device's default label when the lane says otherwise). The BrightMap's coordinates and every tag slot below were checked
by script for text crossing links, icons and outlines and for the 24-unit margin, at 0.56 and 0.60 em per character
(scratchpad l16v2/desk.py, phone.py, ring.py; the phone reviewer's l16p/v2.py base layout).

**BrightMap** — the clinic's network, north-up, built like np-1-3.js `VpcMap`: one `brightSlots(P)` function returns
fixed slots for every node, link and tag lane on desktop and phone; each node and link takes `o`, `hi` (soft glow),
`dark` (unpowered: icon at 35%, LEDs off, a small red dot at its top-right, a fault), `offline` (powered but cut off:
icon at full, screen grey, red dot), `q` (a "?" pill on the node: unknown); links also take `dash` (unknown /
physical-only), `solid` (drawn by discovery), `flow` (moving dashes), `lane` (−12 / +12: a flow drawn beside the link,
so two flows on one link never share a line), `cut` (red ✕ at the midpoint, a fault) and `stop` (neutral ✕). Hulls
(`hull: 'sw1' | 'annex' | 'isp' | 'all'`) are dashed rounded outlines drawn behind the nodes with a region tag in a
fixed tag slot; `tunnel` draws np-1-3 `Tube` from R1's upper-right to the Cloud (the desktop ISP–WebHost link dims to
35% under it); `boundary` draws the T-shaped dashed outline (below) with a tag; `vpc` draws a dashed outline around the
Cloud; the annex outline goes to 0 whenever the boundary shows. One position morph: `layout: 'starRing'` (star b0–b2,
coordinates in the star scene), blended by `k` with labels cross-fading at their new spots (Component change 8).
- Desktop (960×540; nothing above y 70 except the dock lane y 24–64):
  - North row y 122: **BackupISP** router (150, 122), **ISP** router (480, 122), **Cloud** (820, 130, cloud 0.85); labels
    ABOVE the icons at y 84 ("BackupISP" 102–198, "ISP", "Cloud").
  - Middle row y 228: **cable modem** Appl `modem` (300, 228), label LEFT of it, end-anchored (262, 235) "cable modem"
    (so the band under the modem–R1 link is free for the `wanM` slot); **R1** router (480, 228), label right "R1"
    start-anchored (514, 242); **WebHost** server (660, 225), label right "WebHost" start-anchored (690, 232).
  - Switch row y 335: **SW1** (480, 335), label end-anchored (424, 318) "SW1"; **ClinicFiber** (680, 335) and
    **AnnexSW** (840, 335), labels ABOVE their icons at y 307 (ClinicFiber x 618–742, AnnexSW x 801–879), clear of the
    AnnexSW–KennelPC link.
  - Desk row y 445: **FrontDesk** (180, 445), **ExamRoom** (320, 445), **Records** server (480, 445), **ExamAP** Appl
    `wifi` (620, 445), **KennelPC** (840, 445); labels below at y 498.
  - Links: BackupISP–modem (diagonal), modem–R1 (y 228), R1–ISP (x 480), ISP–Cloud (y 122), ISP–WebHost (diagonal),
    R1–SW1 (x 480), SW1 → FrontDesk / ExamRoom / Records (vertical) / ExamAP, SW1–ClinicFiber (y 335, x 526–634),
    ClinicFiber–AnnexSW (the fiber, y 335, x 726–794), AnnexSW–KennelPC (x 840).
  - Annex outline dashed x 776–912, y 280–512, tag "kennel annex" centred (844, 270).
  - Tunnel (Tube, w 22): from R1's upper-right (498, 208) via (660, 160) to the Cloud's left (782, 138); it passes above
    WebHost (top at 196) and below the ISP–Cloud line (y 122).
  - Boundary (shape b0 "LAN", flows b6 "inside the clinic"): x 120–920, y 280–512 joined to a tab x 430–580, y 190–280
    around R1 (R1 on the edge; the modem, WebHost, ISP and the Cloud outside; the ISP–WebHost diagonal stays above the
    tab). VPC outline (flows b6): x 744–912, y 62–168, tag "cloud VPC" start-anchored (750, 192).
  - Tag slots (each used by one tag at a time): `left` (40–300, y 286–380, the free area left of SW1's links: lines at
    (40, 300) / (40, 324 or 344) / (40, 348 or 368), start-anchored); `wanL` "point to point" end-anchored (465, 175)
    left of R1–ISP; `wanM` two lines centred (386, 256) / (386, 278) ("point to" / "point", or "backup" / "line") under
    the modem–R1 link; `isp` "hub and spoke" centred (600, 104) above the ISP–Cloud line; `tun` two lines end-anchored
    (920, 184) / (920, 208) ("logical" / "point to point"), right of WebHost's label column and below the tube's end;
    `fib` two lines end-anchored (766, 378) / (766, 400) ("point to" / "point"; "fiber" and "SPOF" use the first line)
    with a 16-unit leader up to the fiber's midpoint, 10 units left of the annex outline; `annexTag` end-anchored (906,
    400) inside the annex outline; `edge` start-anchored (514, 266) under R1's label (shape b0 "edge", hybrid b3 R1's
    "SPOF", p2p b5 "needs a route (2.1)" at (514, 272)); `sw1Spof` end-anchored (424, 342) under the "SW1" label; ISP's
    "SPOF" start-anchored (508, 100); the star slot (x 528–652, y 256–288); `top` the dock lane's right part,
    end-anchored at (920, 48).
- Phone (540×675; nothing above y 72 except the top lane y 30–62). The phone reviewer's v2 layout, with the annex column
  widened so it also passes at 0.60:
  - North row y 120: **BackupISP** (78, 120), **WebHost** (176, 120) (moved into the north row: ISP–WebHost is a short
    horizontal link, y 120, x 193–250, so no diagonal cuts the tag slots), **ISP** (270, 120), **Cloud** (440, 120, cloud
    0.55); labels above at y 86 ("BackupISP" 32–124, "WebHost" 137–215).
  - Middle row y 236: **cable modem** (80, 236) label below "modem" (80, 280); **R1** (270, 236) label right "R1" (296,
    243).
  - **SW1** (250, 360) label end-anchored (206, 342) (6 units clear of the icon); **ClinicFiber** (420, 360) label above
    (420, 334); end devices: **FrontDesk** (80, 470), **ExamRoom** (200, 470), **Records** (326, 470), labels below at
    y 515; **ExamAP** (250, 590) label below (250, 637) — the SW1–ExamAP link runs straight down x 250, 4–7 units clear
    of the ExamRoom label; **AnnexSW** (424, 480) label start-anchored (430, 513), below-right of the icon beside its
    cable; **KennelPC** (424, 590) label below (424, 637); annex outline x 374–514, y 428–650, tag "annex" end-anchored
    (506, 452).
  - Tunnel: R1's upper-right (284, 218) → Cloud (408, 130).
  - Boundary: x 24–514, y 304–650 joined to a tab x 236–350, y 204–304 around R1. VPC outline (flows b6): x 364–514,
    y 66–152, tag "cloud VPC" centred (420, 172); the customer at (500, 200).
  - Tag slots: `top` lane y 30–62 centred (270, 48) (only when no dock chip is shown); `wanL` end-anchored (250, 172)
    "point to point" / "no cdp enable" (x 101–250); `wanM` two lines centred (178, 200) / (178, 224) above the modem–R1
    link; `isp` start-anchored (296, 174) "hub and spoke", right of the R1–ISP link, just under ISP (the ISP hull is a
    rounded rect x 150–494, y 66–152, so the tag sits below it, never on its edge); `tun` two lines centred (430, 214) /
    (430, 238) ("direct" / "neighbors", "logically" / "1 link", "logical" / "point to point"), the empty area below the
    tube's end; `fib` two lines end-anchored (404, 392) / (404, 416) ("point to" / "point"), left of the fiber, under
    ClinicFiber, above the annex outline; `annexTag`: the "annex" tag's text changes (to "star" in hybrid b1); `edge`
    start-anchored (296, 267) (shape b0 "edge", hybrid b3 R1's "SPOF"); ISP's "SPOF" start-anchored (294, 100); `pLeft`
    start-anchored at x 24 (x 36 inside the boundary), three 19-unit lines at y 326 / 352 / 378, each ≤ 12 characters
    (≤ 128 units, ending clear of "SW1" at x 174+); the star "no backup" box x 280–380, y 282–310; a hub icon fits
    centred at (90, 360). The bottom (y 596–650) is NOT free (devices), so phone captions use `top`, `pLeft` or a slot
    above.

**Whiteboard** (reused from np-1-5.js) with a new `deck` prop (Component change 1): the four 1.6 cards REPLACE
`WB_CARDS` instead of merging over them (the 1.5 icons, car / calendar / cut line, are off). Geometry unchanged
(desktop board x 40–600, y 70–480, cards 262 × 170 at (56,104), (322,104), (56,294), (322,294); phone board x 24–516,
y 70–390, cards 234 × 136). Cards (phone ≤ 19 characters per sub / answer line):
1. "Saturday outage" / "all desks went dark" (red until ticked) · dock "Saturday · all desks dark" (red part "all desks
   dark") → "Saturday outage ✓" · answer "star: SW1 = SPOF" / "→ spare + UPS".
2. "New contractor" on BOTH layouts (one name for the job across card, dock chip and tick; "Contractor’s map" would
   end where the phone card's ✓ lands) / sub "starts next week" (desktop) or "map by next week" (phone) · a small tilted photo (a polaroid frame with a faint
   scribble, 40 × 34) in the card's empty area (desktop x 540–578, y 150–184; phone centred (476, 200)) with an amber
   "last year" tag (desktop end-anchored (576, 206); phone end-anchored (448, 206)); both fade at the start of final b1,
   before any answer types · dock "New contractor · next week" → "New contractor ✓ · hybrid" · answer "stars, links,
   a hub" / "hybrid, SPOFs found".
3. "Merger" / "North + South" / "2 links or 3?" · the second sub line fades at the start of final b2 (per-line `subO`;
   it would sit under answer line 1) · dock "Merger · 2 links or 3?" → "Merger ✓ · full mesh" · answer "full mesh: 3
   links" / "survives HQ down".
4. "Riverside" / "why spine and leaf?" · the X-ray film and rack glyphs (bottom right) fade at the start of final b3 ·
   dock "Riverside · why spine and leaf?" → "Riverside ✓ · equal paths" · answer "equal paths, ECMP" / "built for
   east-west".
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
  (270, 630)), `chip: n` (one row alone as a callback chip, or the "4 questions" chip itself (star b1): desktop
  end-anchored at (920, 48); phone in the top lane, swapping with the dock chip as the Conventions say), `ticks` (final
  b4: the rows unfold and each gets a ✓ on its word), and `fold` ("4 questions ✓", desktop (780, 104) / phone (270,
  420), final b5).

**SiteBox** — a WAN site: a small building outline (desktop 48 × 40, phone 40 × 34; HQ 1.2× with a flag) with its name
in a lane the scene gives (below by default; HQ's labels sit to its right, clear of its spokes) and an optional sub;
`o`, `hi`, `dead` (red ✕ badge at the top-right, outline 35%, a fault), `snow` (a snow cloud over it, used with
`dead`), `kind: 'airport'` (the outline cross-fades into a control tower + runway glyph with a small plane; airline
analogy only), and a label swap (`label`) for "small city" / "stranded".

**ShapeNet** — generic nodes + links for the topology pictures that aren't the clinic: nodes `{ id, kind ('pc' |
'switch' | 'router' | 'server' | 'ap' | 'site'), at: [x, y], label, labelAt: [x, y, anchor] }`, links `{ a, b, o, p
(draw progress), hi, dash, cut, stop, flow, style ('solid' | 'dashed') }`, `hulls` (dashed region outlines with a tag
slot each) and `path: { nodes: [...], p }` (one KIT `Pkt` travelling along a node path). **Scope (motion S5):** fixed
named layouts with per-node opacity and a two-layout CROSS-FADE (the airports, the pet chain, the VLAN star); no
general position-blending engine. The only position morphs in the video are BrightMap's star ring and MeshRing's
re-layouts.

**MeshRing** — n nodes on a circle with links that draw one by one, link-end STUBS (a 26-unit line leaving a node toward
its partner, drawn before the link exists) that can join into links, and a node relabel. Routers (s 0.75) for n ≤ 6,
plain dots (r 8) for n = 10 and 20 (no labels). Desktop: centre (270, 300), r 160 (nodes from the top, clockwise; labels
A–D outside the ring at r + 44); the right panel x 520–920 holds the formula (28 / 800 at (540, 120)), the worked lines
(22 / 700 at (540, 168) and (540, 196)), the ★ tag (540, 236), and a growth `RowTable` (header y 250, rows y 290 /
330 / 370: devices x 560, links x 700, ports each x 880 end-anchored; the worked lines, sub and ★ tag fade first) with
the "kept for" lines at y 420 / 446 / 472. Phone: centre (270, 224), r 110, labels at r + 36 (A at y ≈ 85, below the
top lane; C at y ≈ 377); formula / "full mesh" (270, 420) 24; worked line (270, 456) 21 (one line on phones); ★ tag
(270, 488); growth rows (single-line, 21) at y 512 / 546 / 580; "kept for" tag (270, 624); the b3 sub (270, 520). The partial and wireless
examples are fixed layouts in the mesh scene (b5, b6), cross-faded in.

**TierStack** — the three-tier campus. Two distribution blocks (Building A, Building C), each a dashed outline with a
distribution pair and two access switches; a core pair above; the nurse's PC under Building A's first access switch and
the file server under Building C's first access switch. Links: every access switch to both distribution switches of its
block (an X), the distribution pair link, every distribution switch to both core switches, the core pair link, PC →
access, server → access. Props per node: `o`, `hi`, `dead` (red ✕, a fault), `shield` (a policy shield glyph on the
icon's top-right, 0..1), `ghost` (dashed outline, for "what if"), `badge` ("L3"); per link `o`, `hi`, `flow`, `grey`.
Variants: `collapsed` 0..1 (the core pair slides down onto the distribution row and the band labels merge; one building
only), `floors` (the collapsed variant widened for three access switches "Floor 1 / 2 / 3", R1 and Records outside the
outline on its right; coordinates in the collapsed scene), `servers` (the PC becomes "server 1", plus "server 2" under
the same access switch, for spine-leaf b0–b1), `vlan` (the nurse's PC relabelled "staff" and one "guest" PC under the
second access switch, tiers b3).
- Desktop: band labels start-anchored at x 32 (20 / 800, `--text-primary`): "Core" y 107, "Distribution" y 227,
  "Access" y 347 (≤ 134 units, x 32–166, 10 units from Building A's outline). Core C1 (360, 100), C2 (480, 100). Building
  A outline x 176–384, y 172–512: DA1 (230, 220), DA2 (330, 220), AA1 (230, 340), AA2 (330, 340), PC (230, 430) "nurse"
  below at (230, 477). Building C outline x 456–664, y 172–512: DC1 (510, 220), DC2 (610, 220), AC1 (510, 340), AC2
  (610, 340), server (510, 430) "server" below at (510, 486). Building tags end-anchored inside the outlines: "Building
  A" (378, 502), "Building C" (658, 502). `servers`: server 2 at (334, 430) (labels "server 1" 185–275, "server 2"
  289–379). `vlan`: guest PC (330, 430), "guest" (330, 477). Switches s 0.75 (81 wide). **Right lane x 690–920** for
  notes (the Conventions' fixed-lane rule) and for the roads analogy (a 24-unit glyph at x 704 + text at x 724).
- Phone: band labels start-anchored at x 24 (19 / 800), ABOVE each row in the free space left of the diagram: "Core"
  (24, 86), "Distribution" (24, 214) (24–152), "Access" (24, 344). Core C1 (290, 120), C2 (410, 120). Building A outline
  x 162–310, y 196–560: DA1 (194, 250), DA2 (270, 250), AA1 (194, 380), AA2 (270, 380), PC (194, 470) "nurse" (194,
  512). Building C outline x 340–512, y 196–560: DC1 (380, 250), DC2 (470, 250), AC1 (380, 380), AC2 (470, 380), server
  (380, 470) "server" (380, 520). Building tags centred (236, 548) and (426, 548). Switches s 0.5 (54 wide; DC2 443–497).
  `servers`: (196, 470) and (276, 470) with two-line labels "server" / "1" and "server" / "2" at y 508 / 530, Block tags
  at y 566, outlines to y 578. `vlan`: guest PC (270, 470), "guest" (270, 512). Notes: the bottom lane y 590–650, two
  lines centred at (270, 604 / 632), one band's note at a time.

**Fabric** — spine and leaf. Spines on a top row, leaves on a lower row each sitting on a rack outline with three server
slots; `cables` (an ordered list of leaf–spine pairs, each with `p` draw progress, so cables can draw one by one with a
counter), `paths` (`{ via: spine, from: leaf, to: leaf, style, p }`), `flows` (moving packet trains on paths), `dead`
spine, `stop` dashed links (leaf–leaf, spine–spine) with neutral ✕, `outline` (the "fabric" dashed hull), `badge`
("L3" on every leaf and spine), band labels. Fixed layouts per (spines × leaves) with a cross-fade (positions only;
labels never shrink):
- Desktop: band labels "Spine" (40, 127) and "Leaf (ToR)" (40, 307), 20 / 800. Spines y 120: 2 → x 380, 620; 3 → 300,
  500, 700; 4 → 260, 420, 580, 740. Leaves y 300 (s 0.75): 4 → x 230, 410, 590, 770; 5 → 220, 360, 500, 640, 780; 6 →
  220, 340, 460, 580, 700, 820 (s 0.6). Racks x ± 42, y 330–440 (4- and 5-leaf layouts only); rack labels "rack 1 … 4"
  19 / 600 at y 466. Counter: short forms end-anchored (900, 160) (fabric-math; under the dock lane, right of the
  spines); the long rule line and the growth tags end-anchored (920, 506), under the racks and out of the cable fan.
- Phone: band labels "Spine" (24, 84) and "Leaf (ToR)" (24, 262) (24–130; the first leaf's uplinks pass x ≥ 140 at that
  height); spines y 130: 2 → x 230, 390; 3 → 190, 310, 430; 4 → 170, 270, 370, 470. Leaves y 300 (s 0.55): 4 → x 140,
  250, 360, 470; 5 → 110, 205, 300, 395, 485 (s 0.45) and then "Leaf (ToR)" moves below the racks to (24, 470); 6 → 80,
  160, 240, 320, 400, 480 (s 0.4, no racks). Racks x ± 28, y 330–430, labelled "1"–"4" at y 446 inside the outlines. The
  counter and the rule line sit end-anchored at (516, 84), right of the "Spine" label and above the spines; growth tags
  and the ghost formula end-anchored (516, 108).

**LoopTri** — two triangles side by side: three switches (left) and three routers (right), each with a `frame` (a KIT
`Chip` "broadcast" or "TTL 64") that circles its triangle, `copies` (chips circling both ways and new chips joining,
with a counter; at most 12 chips drawn, the counter carries the rest), `blocked` (one link with a neutral ✕ and
"blocked", kept as dim dashes: cabled but unused), `ttl` (the chip's number counting down).
- Desktop: switches SA (130, 150), SB (370, 150), SC (250, 330) s 0.8, title "switches (layer 2)" (250, 84), STP tag
  (250, 108), counter and the "not the cable STP" line (250, 430 / 470); routers RA (590, 150), RB (830, 150), RC (710,
  330) s 0.9, title "routers (layer 3)" (710, 84), TTL note (710, 430). A thin divider at x 480 (y 70–470).
- Phone: switches SA (110, 140), SB (430, 140), SC (270, 280), title (270, 96), counter (270, 184) (where the triangle is
  228 wide); routers RA (90, 432), RB (450, 432), RC (270, 592), title (270, 396), TTL note on two lines (270, 478) /
  (270, 502); divider y 350; the STP tag in the top lane, its second line at (270, 326).
- The G3 picture (loops b3–b5): TWO leaves, each with four uplinks to four spines (desktop leaves (240, 400) and (720,
  400), spines y 170 at x 240, 400, 560, 720; phone leaves (130, 500) and (410, 500), spines y 240 at x 120, 220, 320,
  420); tags desktop (480, 470) / (480, 492) / (480, 500) and the VXLAN tag (480, 96); phone (270, 580) / (270, 612) /
  (270, 636) and (270, 170); servers under the leaves in b5.

**FlowView** — a data center seen the traditional way, north-up, with two named server sets.
- Desktop: compass (880, 82) (a small cross, r 26; letters 19 / 800 at N (880, 50), E (914, 88), S (880, 126), W (846,
  88)); internet cloud (480, 74) s 0.8, label right "internet" start-anchored (544, 81); users (two person icons) at
  (220, 84), label "users" (220, 128); edge firewall (KIT `Firewall`) (480, 176), label right "edge firewall" (520,
  183); data-center outline x 80–860, y 236–512, tag "data center" start-anchored (96, 262) (the tag text changes per
  scene). North-south = a solid vertical double arrow x 480 from the cloud through the firewall to the server UNDER it
  (web in both scenes); east-west = dashed arcs above the server row (y 290–350). Server sets: flows (5) y 390 at
  login 160, cache 320, web 480, app 640, database 800 (labels y 445); microseg (4, a generic company's data center) y 390 at
  backups 160, file server 320, web 480, database 660, each in a fence ± 70 (y 336–462, labels inside) with a small
  gate glyph on top.
- Phone: compass (470, 76) (letters at (470, 46), (502, 82), (470, 118), (438, 82)); cloud (270, 76) s 0.6, label left
  end-anchored "internet" (222, 83); users (90, 84) label (90, 126); firewall (270, 176) label right "edge firewall"
  (304, 183); outline x 24–516, y 230–650, tag (36, 256). Flows servers: web (270, 360), app (430, 360), login (110,
  530), cache (270, 530), database (430, 530), labels below (19); the empty (110, 360) column holds the left-side tags.
  Microseg servers: file server (100, 366), web (270, 366), database (440, 366), fences ± 62, y 318–446 (labels inside;
  "file" / "server" on two lines); backups (270, 550), fence y 498–622.

**Ladder** (final) — the chapter in one breath: rows of a small glyph + the design's name (20 / 800). Desktop right
panel x 628–920: heading "The chapter in one breath" (628, 140) 20 / 800; rows at y 176 + 34 n (n = 0 … 9; last 482),
glyph at x 644 (24 units), text at x 668. Phone: under the board, heading (34, 418) 21; two columns of five (x 40 and
x 290, rows y 452 + 40 n; last 612), glyph + text 19. Glyphs: star-topo, hub-spoke (a star with a "spoke"
highlighted), p2p (two dots and a line), mesh (four dots, six lines), hybrid (star + line + star), tiers (three stacked
bars), collapsed (two stacked bars), spine-leaf, ns (a vertical arrow), ew (a horizontal dashed arrow) (Component
change 3).

**Reused unchanged:** KIT `Pkt` (np-1-2), `Tube` and `BadgeReader` (np-1-3), `LogLines` (np-1-4; the traceroute card,
360 wide on desktop), `LabStrip` two-line variant (np-1-4; desktop y 456–520, phone y 570–640, at cdp b6 desktop,
clinics b5 and fabric-math b5; title "Lab N · what you'll do" typed on its cue, `sub` typed on its own cue),
`RowTable` (np-1-5; the CDP neighbor table and the mesh growth table), KIT `Firewall`, `Person` (np-1-3), `XBadge`
(neutral tone), `Check`, `Burst`, `Pill`, `Arrow`.

---

### 1 · open — Saturday, every desk dark (`shape-open`, new; BrightMap, Whiteboard, FourQs)
Set from frame 1: the BrightMap, complete and healthy (every link solid, LEDs blinking), no tags. The open continues
straight from 1.5's media map, so the first frame IS the clinic.
- Desktop: the clock chip x 40–300, y 30–64 (the dock lane; nothing else uses it in this scene before b3). Media tags
  (b0 only) sit beside their links: "Cat 6" centred (250, 400) on SW1–FrontDesk's midpoint lane, "fiber" end-anchored
  (766, 378) (the `fib` slot's first line), "coax" start-anchored (224, 160) right of BackupISP–modem, "1 Gbps"
  end-anchored (465, 290) left of R1–SW1, "802.11n" start-anchored (664, 452) right of ExamAP. (Checked by script.)
- Phone: clock chip start-anchored x 24–220, y 30–62; media tags (19): "Cat 6" (118, 404), "fiber" end-anchored
  (414, 394), "1 Gbps" end-anchored (250, 300), "coax" start-anchored (92, 196), "802.11n" centred (325, 590).

b0 SAY: "Last class, you mapped every link in the clinic: its cable, its speed, its standard. Today we step back and look at the shape all those links make together. Because last Saturday, that shape cost Brightwater a morning."
- SHOW: «mapped» every link lights in a quick sweep from R1 outward; «cable» the three cable tags pop ("Cat 6",
  "fiber", "coax"); «speed» "1 Gbps" pops; «standard» "802.11n" pops; «step» the five tags fade together; «shape» the
  links pulse once, all at once, as one figure; «together» a faint dashed outline traces the whole map's silhouette
  and fades; «Saturday» the clock chip "Saturday" slides in; «morning» SW1 pulses once (amber).

b1 SAY: "At ten past nine, the front desk is booking a patient when the screen freezes. Then the exam room's PC drops. Then the records server, the Wi-Fi, and even the kennel annex across the parking lot. Every desk, all at once."
- SHOW (end devices go `offline`: icon at full, screen grey, a small red dot; they lost the network, not their power):
  «nine» the clock chip becomes "Sat 9:10" (the minutes roll in); «booking» FrontDesk's screen glows (in use);
  «freezes» FrontDesk goes `offline`; «drops» ExamRoom `offline`; «records» Records `offline`; «Wi-Fi» ExamAP
  `offline`; «kennel» ClinicFiber, AnnexSW and KennelPC go `offline` together; «parking» the fiber link dims to grey;
  «once» the clock chip extends: "Sat 9:10 · every desk down" (the second half red; chip x 40–330 desktop, phone end at
  330).

b2 SAY: "Dana finds the cause in a minute: one box. SW1's power supply died, and every device that hangs off SW1 went down with it. Nothing else was broken. One part failed, with no backup, and the shape of the network carried that failure to every desk."
- SHOW: «cause» a magnifier glides from FrontDesk to SW1; «box» SW1 ringed; «supply» SW1 goes `dark` (the only
  unpowered device: icon 35%, LEDs off), a red ✕ badge on it and the red tag "power supply failed" (desktop the `left`
  slot, start-anchored (40, 300); phone in the top lane, replacing the clock chip: "SW1: power supply failed" centred
  (270, 48)); «hangs» SW1's five downstream links (FrontDesk, ExamRoom, Records, ExamAP, ClinicFiber; not R1–SW1) flash
  red one after another; «Nothing» small ✓ on R1, ISP and the Cloud (still up); «failed» SW1's ✕ pulses; «backup» a
  faint dashed empty slot beside SW1 blinks once (desktop x 528–652, y 256–288; phone x 280–380, y 282–310: the spot
  star b2 fills); «shape→hull» a dashed hull draws around SW1 and everything below it, annex included; «desk» the hull
  pulses once.

b3 SAY: "That outage goes on Dana's whiteboard, next to three more jobs this month. Next week a new contractor starts, and the only network diagram is a photo of this whiteboard from last year."
- SHOW: «whiteboard» as 1.5's media-open: every label, tag and the clock chip fade in the first 0.25 s, the map's
  shapes shrink toward card 1 and are at 0 by the time card 1's title types ("Saturday outage" / "all desks went
  dark", the sub red) while the board draws around it (no shrunken map stays in the card); «three» three dashed card
  outlines in slots 2–4; «contractor» card 2's title types ("New contractor", one title on both layouts);
  «starts» its sub (desktop "starts next week"; phone "map by next week"); «photo» a small tilted photo (a polaroid
  frame with a faint scribble of the old map) pins itself in card 2's empty area (desktop x 540–578, y 150–184, right
  of the sub; phone centred (476, 200), in the answer area); «year» an amber tag "last year" (desktop end-anchored
  (576, 206); phone end-anchored (448, 206)).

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

b1 SAY: "First the basics, physical and logical, then the shapes: star and hub and spoke, point to point, mesh, and hybrid. Then the designs built from them: the three tiers of a campus, the collapsed core, and spine and leaf. And last, which way the traffic flows."
- SHOW: «basics→out» the aside fades; items to full on their words: «logical→i1», «spoke→i2», «point→i3», «mesh→i4»,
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
The LAN boundary (b0) is the BrightMap `boundary` in its T shape (the same outline flows b6 uses): desktop a rectangle
x 120–920, y 280–512 joined to a tab x 430–580, y 190–280 around R1; phone x 24–514, y 304–650 joined to a tab x 236–350,
y 204–304. R1 sits in the tab: the LAN's edge, where the WAN links leave. The annex outline and its tag go to 0 while
the boundary shows (two dashed outlines must not run side by side).

b0 SAY: "First, two words you'll hear all day. A LAN, a local area network, covers one site you control: the clinic's switch, its PCs, its servers. A WAN, a wide area network, links sites that are far apart, usually over lines rented from a provider."
- SHOW: «two» two empty tag pills appear (desktop: in the dock lane, which is empty in this scene, start-anchored at
  (40, 48) and (500, 48), clear of the boundary drawn next; phone: the top lane, side by side at (150, 48) and (390, 48)); «LAN» the T boundary draws and the first pill reads "LAN"; «local» it reads
  "LAN: local area network" (phone "LAN: local area"); «switch» SW1 glows;
  «PCs» FrontDesk and ExamRoom glow; «servers» Records glows; «WAN» the links leaving the tab glow (modem–R1, R1–ISP)
  with the links beyond them (BackupISP–modem, ISP–Cloud, ISP–WebHost), the second pill reads "WAN", and a small tag
  "edge" appears right of R1 (desktop start-anchored (514, 266); phone start-anchored (296, 267)); «wide» "WAN: wide
  area network"; «apart» ISP, the Cloud and BackupISP pulse; «rented» a small "rented line" tag in the `wanL` slot
  beside R1–ISP.
- Phone: pill texts "LAN: local area" (≤ 15 characters, ≈ 160 units) and "WAN: wide area" in the top lane; the boundary
  and the glowing links carry "network".

b1 SAY: "A topology is the shape those links make, and every network has two of them. The physical topology is how the cables actually run: which port plugs into which. The logical topology is how the data actually flows."
- SHOW: «topology» the LAN/WAN pills, the "edge" tag and the boundary fade (the annex outline returns); every link
  pulses; «two→tabs» two tabs replace the pills (desktop `left` slot: "Physical" (40, 300), "Logical" (40, 344); phone
  top lane: "Physical" (190, 48), "Logical" (350, 48)); «physical→phys» the Physical tab lights; «cables» every link
  thickens into a cable (5 units, rounded); «port» small plug dots light at both ends of SW1's six links;
  «logical→logic» the Logical tab lights, the cables thin back; «flows» moving dashes run FrontDesk → SW1 → R1 → ISP →
  WebHost.

b2 SAY: "Here's where they differ. Physically, R1 reaches the cloud through ISP's router and the internet. But the VPN tunnel you built in chapter one point three makes R1 and the cloud's router direct neighbors. Logically, that's one link."
- SHOW: «differ» the Physical tab lights; «Physically» the path R1 → ISP → Cloud highlights (amber) with hop pills "1"
  and "2" on its two links (desktop at (494, 175) and (650, 108); phone (286, 180) and (350, 104)); «internet» the
  ISP–Cloud link pulses; «VPN» the tunnel `Tube` draws from R1's upper-right (desktop from (498, 208); phone from
  (284, 218)) to the Cloud, and ISP–WebHost dims to 35% while it shows (desktop; on the phone WebHost's link is in the
  north row, clear of the tube); «three» the `tun` slot shows "chapter 1.3" (desktop two lines end-anchored (920, 184) /
  (920, 208); phone two lines centred (430, 214) / (430, 238); this is line 2 alone); «neighbors» it becomes "direct" /
  "neighbors" and the tube glows; «Logically» the Logical tab lights, the physical path dims to grey and its hop pills
  fade; «link» the tag becomes "logically" / "1 link".

b3 SAY: "A second example, closer to home. Six PCs plugged into one switch are a physical star. Split them into a staff network and a guest network, called VLANs, and logically they become two networks that can only reach each other through a router. And not one cable moved. So when two VLANs can't talk, check the logical setup before the cables."
- SHOW: «second» the map and the tabs fade out (0.4 s) while a ShapeNet star draws in its place: a switch at desktop
  (480, 230) (phone (270, 260)) and six PCs (desktop on a row y 400 at x 180, 300, 420, 540, 660, 780; phone in two
  columns, staff x 100 and guest x 440, each at y 390 / 480 / 570, so no cable crosses a PC); «Six» the six PCs pop in
  one by one with their cables; «star» a dashed star hull and the tag "physical star" (desktop start-anchored (560,
  236), right of the switch; phone in the bottom lane, centred (270, 640)); «staff» the left three PCs get a dashed group
  outline tagged "staff" (phone: a vertical capsule x 60–140, y 364–596, its tag under it at (100, 626)); «guest» the
  right three "guest" (phone capsule x 400–480, tag (440, 626)); «VLANs» the tags become "staff VLAN" and "guest VLAN"
  (desktop centred under each group at (300, 470) and (660, 470)); «two→twonets» the two outlines pulse apart (a gap
  opens between them at the switch); «router» a router draws above the switch (desktop (480, 96); phone (270, 140))
  and an arrow runs staff PC → switch → router → switch → guest PC, tag "only through a router" (desktop
  start-anchored (520, 100); phone two lines start-anchored (300, 132) / (300, 156) "only through" / "a router");
  «cable» every cable flashes once, and "physical star" becomes "cables unchanged ✓"; «check» it becomes "→ check the
  logical setup" (desktop centred (480, 506); phone "check: logical setup" at (270, 640)).

b4 PIN exam SAY: "On the exam, read the scenario's verbs. If it describes how things are cabled, it's asking about the physical topology. If it describes how data travels, it's the logical one."

### 6 · cdp — Let the devices draw the map (`cdp-walk`, new; BrightMap, RowTable, LabStrip)
Set from frame 1: the BrightMap, healthy (the star from shape b3 dissolves back into the map).
The CDP table lives in the bottom band: desktop window x 40–920, y 400–512 (prompt line y 424 mono 20, header y 452
19 / 700 `--text-secondary`, rows y 478 and 504, 20 / 700); columns: Device ID x 64, Local intf x 250, Capability x 410,
Platform x 560, Port ID x 740; the desktop annex outline and its "kennel annex" tag are at 0 from b0's "guess" to b6's
"walking" (the window's Port ID column would sit on the outline). Phone window x 24–360, y 440–650 (the widest line,
"PT-Switch · their Fas 0/1", ends at x 321 even at 0.60), so the annex column, AnnexSW at 25% and its outline stay
visible to the right for the walk to find: prompt (36, 466) mono 19; a two-line header (36, 492)
"Device · my port · type" and (36, 514) "model · their port" (19, `--text-secondary`); two-line rows at y 542 / 566 and
600 / 624: line 1 "R1 · Gig 0/1 · R" (device, local port, capability), line 2 "2911 · their Gig 0/0" (platform, port
ID). While the table shows, the desk devices, their links and KennelPC (the band it covers) are at 0, which the
narration sets up in b0 ("no diagram": the end devices are unknown). The table's Platform and Capability strings are
the chapter's simplified ones; the build copies Packet Tracer's real strings (see "For the build").
BackupISP, the cable modem and WebHost sit at 25% (set aside, labels unread) from b0 to b5; they return in b6.

b0 SAY: "Now the contractor's problem: a network with no diagram. You don't have to guess. Cisco devices run CDP, the Cisco Discovery Protocol, and most vendors, Cisco included, also support a vendor-neutral standard that does the same job: LLDP, the Link Layer Discovery Protocol."
- SHOW: «contractor's» card 2's dock chip "New contractor · next week" slides into the dock lane; «diagram» every link
  fades to a faint dashed line and the end devices (FrontDesk, ExamRoom, Records, ExamAP, KennelPC) and AnnexSW fade to
  25% with a "?" pill each; «guess» the "?" pills pulse once and the end devices fade out with their links (AnnexSW
  stays at 25% with its "?": it is a switch, and the walk finds it in b6), and the desktop annex outline and its tag go
  to 0; «CDP» SW1, R1, ISP and ClinicFiber each send out two rings; a tag line "CDP" in the cleared bottom band (desktop
  centred (480, 440); phone start-anchored (36, 452), left of the annex column); «Discovery» it types ": Cisco Discovery
  Protocol"; «vendors» SW1's rings pulse again; «standard» a second line "standard:" (desktop centred (480, 470); phone
  start-anchored (36, 478)); «LLDP» it becomes "LLDP"; «Link» desktop "LLDP: Link Layer Discovery Protocol" (≈ 392
  units); phone "LLDP: Link Layer" with a third line "Discovery Protocol" at (36, 504) (all three end before x 367, clear
  of AnnexSW and the annex outline at x 374).

b1 SAY: "Every minute or so, each switch and router announces its name, its model, and the port it's using to whatever is plugged into it: CDP every sixty seconds, LLDP every thirty. Good to know, but the command matters more than the timers."
- SHOW: «minute» a small timer ring sweeps once beside SW1 (desktop (548, 300); phone (310, 330)) and the phone's third
  tag line fades; «announces» R1 sends
  an announcement chip (KIT `Chip`) down its link toward SW1; «name» the chip reads "R1"; «model» "R1 · 2911"; «port»
  "R1 · 2911 · Gig 0/0"; «plugged» the chip lands on SW1, which glows; «sixty» the first tag line changes to "CDP: every
  60 s"; «thirty» the second to "LLDP: every 30 s"; «command» both lines step back to 60% and a small prompt glyph ">_"
  pulses beside SW1.

b2 SAY: "So on SW1 you type show cdp neighbors, and it lists every directly connected device that runs CDP. Gig and Fas in the port names are short for Gigabit Ethernet and Fast Ethernet."
- SHOW: «SW1» SW1 glows and the tag lines clear; «type» the table window draws in the bottom band with the prompt
  "SW1# show cdp neighbors" typing; «lists» the header row types ("Device ID · Local intf · Capability · Platform · Port
  ID"; phone the two header lines); «directly» row 1 types: "R1 · Gig 0/1 · R · 2911 · Gig 0/0"; «runs» row 2:
  "ClinicFiber · Fas 0/5 · S · PT-Switch · Fas 0/1"; «Gig→gigfas» every "Gig" and "Fas" in the table glows; «Gigabit» a key
  "Gig = Gigabit Ethernet" types (desktop end-anchored (920, 48) in the dock lane's right part; phone in the top lane,
  swapping with the dock chip for 2.5 s, "Gig = Gigabit"); «Fast» it adds " · Fas = Fast Ethernet" (phone " · Fas =
  Fast").

b3 SAY: "Read each row as a sentence, with SW1 speaking. R1, a 2911 router, is plugged into my port Gig 0/1, on its own port Gig 0/0. ClinicFiber, a switch, is on my port Fas 0/5."
- SHOW: «sentence» the key fades and row 1 highlights; «speaking» SW1 gets a small speech glyph; «R1→r1row» row 1's
  Device cell rings and the R1–SW1 link draws solid on the map; «router» the Capability "R" and Platform "2911" cells
  ring; «0/1→my» the Local "Gig 0/1" cell rings and a port tag "Gig 0/1" appears at SW1's end of the link (desktop
  start-anchored (490, 306); phone start-anchored (268, 330)); «0/0→own» the Port ID cell rings and a tag "Gig 0/0" at
  R1's end (desktop start-anchored (490, 278), under R1's label; phone start-anchored (296, 276)); «ClinicFiber» row 2
  highlights and the SW1–ClinicFiber link draws solid; «switch» its "S" cell rings; «0/5→fa05» its Local cell rings and
  a tag "Fas 0/5" under that link near SW1 (desktop centred (580, 360); phone centred (335, 382)).

b4 SAY: "The part people mix up is whose port is whose. Local intf is mine. Port ID is the neighbor's."
- SHOW: «mix→mixup» the Capability and Platform columns (header and cells) fade to 0 for this beat, and the Local intf
  and Port ID headers ring in turn (phone: "my port" and "their port" in the header); «mine» an amber "mine" on the
  header line, start-anchored (372, 452), right after "Local intf", and the "Gig 0/1" map tag pulses (phone: "my port"
  glows); «neighbor's→theirs» an amber "theirs" start-anchored (828, 452), right after "Port ID", and the "Gig 0/0" map
  tag pulses (phone: "their port" glows). The two columns return with the table's next use in b6.

b5 SAY: "Notice who's missing: the PCs, the records server, and this simple access point. None of them runs CDP here, so you find them from the switch's MAC address table, from chapter one point one, or by following the cables."
- SHOW: «missing» the table and the port tags fade and the end devices return at 25% with their "?" pills; «PCs»
  FrontDesk's and ExamRoom's pills pulse; «access» Records' and ExamAP's pills pulse; «runs→nocdp» a tag "no CDP here"
  (desktop `left` slot (40, 344); phone `pLeft` line 1); «MAC» the four desk links draw solid one after another and the
  devices return to full, each "?" replaced by its name; «chapter→ch11» a small tag "MAC table · chapter 1.1" in the
  `left` slot under "no CDP here" (phone `pLeft` lines 2–3: "MAC table" / "chapter 1.1"); «cables» the AnnexSW–KennelPC
  link draws solid and KennelPC returns.

b6 SAY: "Then you hop to R1 and ask again, and keep walking, device by device, until the whole map is drawn. That's Lab seventeen."
- SHOW: «hop» the tags fade and a "you are here" marker (a small purple pin) moves from SW1 up to R1; «again» the table
  window returns with "R1# show cdp neighbors" and two rows ("SW1 · Gig 0/0 · S · 2960 · Gig 0/1", "ISP · Gig 0/1 · R ·
  2911 · Gig 0/0") while the R1–ISP link draws solid (the desks fade out again under the table); «walking» the marker
  hops to ISP (ISP–Cloud and ISP–WebHost draw solid), then to ClinicFiber (the fiber draws solid, the desktop annex outline and tag return, and
  AnnexSW's "?" becomes its name); «drawn» the table fades, every remaining link draws solid, all devices return to full: the map is
  complete; «seventeen» desktop: the desk row, the annex and their links fade to 0 over 0.4 s while the LabStrip
  (two-line) rises into the bottom band, "Lab 17 · let CDP draw the clinic’s map" with sub "then name every shape on it"
  (typed 0.6 s later); phone: no strip over the finished map, a top-lane chip "Lab 17 · CDP draws the map" instead (the
  dock chip fades for the beat and returns in b7).

b7 SAY: "One habit to take with you. CDP tells anyone on the link your model and software version. Inside the clinic that's handy. On the links to the internet providers, it's free information for an attacker, so in that lab you'll switch it off on both."
- SHOW: «habit» the LabStrip (or phone chip) fades, the desk row returns, and R1's two provider links (R1–ISP and
  modem–R1) highlight; «anyone» an announcement chip appears at R1 heading up toward ISP; «software» it reads "R1 · 2911
  · IOS 15"; «Inside» a twin chip goes down to SW1 with a ✓ and the tag "inside: handy" (desktop `left` slot (40, 300);
  phone `pLeft` line 1 "inside: OK ✓"); «providers» the up-chip reaches ISP, and a second one goes out through the modem
  and stops at the provider's side of that link (on a real cable network it never reaches a router beyond it); «attacker» a small person icon (np-1-3 `Person`) appears left of ISP (desktop (410, 130); phone (340, 168))
  with an eye glyph; «off» the tag "no cdp enable" (desktop `left` slot (40, 344) with "on G0/1 and G0/2" under it at
  (40, 368); phone `wanL` slot, end-anchored (250, 172), with `pLeft` lines 2–3 "on G0/1" / "and G0/2"), and the next
  up-chips stop at R1 with a neutral ✕ on both links.

### 7 · star — The star and its weak point (`star-spof`, new; BrightMap)
Set from frame 1: the BrightMap, complete; the dock lane empty.
- The star ring (b0–b1): BrightMap's one position morph (Component change 8). SW1 moves to the centre and its six
  neighbours glide onto a ring around it; links follow; labels cross-fade at their new spots (text never slides or
  scales). Desktop: SW1 (480, 290), R1 (480, 130), ClinicFiber (619, 210), ExamAP (619, 370), Records (480, 450),
  ExamRoom (341, 370), FrontDesk (341, 210); labels: R1 start-anchored (510, 137), ClinicFiber start (672, 217), ExamAP
  start (658, 377), Records centred (480, 505), ExamRoom end (307, 377), FrontDesk end (307, 217), "SW1" start (546,
  296). Phone (an ellipse, rx 170, ry 160): SW1 (270, 340), R1 (270, 180), ClinicFiber (417, 260), ExamAP (417, 420),
  Records (270, 500), ExamRoom (123, 420), FrontDesk (123, 260); labels: R1 start (296, 187), ClinicFiber centred
  (417, 234), ExamAP (417, 461), Records (270, 547), ExamRoom (123, 461), FrontDesk (123, 232), "SW1" start (320, 346).
  New PC (b1): desktop (400, 151), labels end-anchored "new PC" (366, 140) and "+1 cable" (366, 164); phone (200, 196),
  "new PC" (200, 168) and "+1 cable" (200, 144). Closet outline: desktop x 420–540, y 266–314; phone x 226–314,
  y 316–364. (Checked by script, desktop and phone.)
- On the map again (b2–b3): the "no backup" slot is a dashed box (desktop x 528–652, y 256–288, the text "no backup"
  inside it, centred (590, 279); phone x 280–380, y 282–310), the spot the open blinked. The spare (s 0.6) fills it in
  b3 with the tag "spare" above (desktop centred (590, 248); phone the box's text becomes "spare"). UPS box: desktop
  (390, 265), 50 × 36, a battery glyph inside, tag "UPS" start-anchored (422, 272); phone (150, 300), tag "UPS"
  end-anchored (118, 306).

b0 SAY: "Let's name the most common shape of all: the star. Every device connects to one central device, and to nothing else. Almost every wired office is a physical star: each PC, server, and access point has its own cable back to a switch in the network closet."
- SHOW: «shape» everything except SW1 and the six devices on its links fades to 0; «star» the ring morph (above), a
  dashed star hull around it and the tag "star" (desktop `top` slot, end-anchored (920, 48); phone top lane); «central»
  SW1 glows; «else» a dashed line between FrontDesk and ExamRoom with a neutral ✕ (no device-to-device links); «PC»
  FrontDesk and ExamRoom flash; «server» Records flashes; «access» ExamAP flashes; «cable» SW1's six links redraw one by
  one from each device to SW1; «closet» the closet outline and its tag "network closet" (desktop `left` slot (40, 300);
  phone top lane, replacing "star").

b1 SAY: "Now our four questions. How does a star grow? Easily: a new device is one more cable. How do you troubleshoot it? Easily too: a bad cable takes down only the device on it."
- SHOW: «questions» the "star" / "network closet" tag fades and a "4 questions" chip takes its place (desktop
  end-anchored (920, 48); phone top lane); «grow» the chip becomes "How does it grow?" and a new PC slides into the ring's
  free spot with its cable to SW1; «cable→pluscable» its label "new PC" and the tag "+1 cable"; «troubleshoot» the chip
  becomes "How to troubleshoot?"; «bad» the SW1–ExamRoom link gets a red ✕ and ExamRoom goes `offline` (a fault); «only»
  small ✓ on the other devices.

b2 SAY: "And what breaks? Its one weakness is the center. If SW1 fails, everything on it is cut off, which is exactly what happened last Saturday. A part that everything else depends on, with no backup, is called a single point of failure, or SPOF."
- SHOW: «breaks» the chip becomes "What breaks?"; the new PC fades, ExamRoom's link heals, and the ring glides back to
  the map positions (the rest of the map returns at 25%); «center» SW1 ringed; «fails» SW1 goes `dark` with a red ✕
  badge; «cut» every device on SW1 goes `offline` (the open's picture, quickly); «Saturday» card 1's dock chip "Saturday ·
  all desks dark" slides into the dock lane (red part "all desks dark"; on the phone the FourQs chip gives way to it);
  «depends» thin arrows run from each offline device to SW1; «backup» the dashed "no backup" slot beside SW1; «single»
  the tag "single point" / "of failure" (desktop `left` slot, (40, 300) / (40, 324); phone `pLeft` lines 1–2); «SPOF» it
  adds "(SPOF)" (desktop a third line at (40, 348); phone `pLeft` line 3).

b3 SAY: "So did Dana change the shape? No. A star is still the right design for desks. She kept a spare switch on the shelf, so a dead switch is a quick swap, and put SW1 on a UPS, an uninterruptible power supply, so a short power cut can't take it down either. Same shape, much smaller impact."
- SHOW: «shape→keep» the star hull pulses; «No» the hull gets a ✓ and the tag "keep the star" (desktop `top` slot,
  replacing the "What breaks?" chip; phone top lane, the dock chip stepping out for 2.5 s); «desks» the desks pulse; «spare» "no backup" cross-fades into a
  spare switch in the slot; «shelf» a shelf line draws under it, tag "spare"; «swap» the spare slides toward SW1 and back
  (one quick amber pulse: "this is how it changes"); «UPS» the UPS box draws beside SW1 with its tag; «uninterruptible»
  its battery fills; «cut→powercut» a jagged power line strikes the UPS and SW1 stays lit; «impact» SW1's ✕ is replaced by
  a ✓, every device relights, and the dock chip becomes "Saturday outage ✓" (chime `impact`).

b4 SAY: "One word of caution. In chapter one point one, a hub was an old device that repeats every signal out of every other port. In a topology name, hub just means the device in the middle. A modern star has a switch at its center."
- SHOW: «caution» the UPS, spare and tags fade; an amber tag "⚠ the word hub" (desktop end-anchored (920, 48); phone top
  lane); «hub» an old hub icon (KIT `Device` hub, s 0.8) draws in the `left` slot (desktop centred (110, 330); phone
  centred (90, 360), in the `pLeft` area) with four short port stubs; «repeats» a signal enters one stub and leaves out
  of the other three at once; «name» the hub icon fades, the amber tag becomes "hub = the device in the middle";
  «middle» SW1 ringed; «switch» a ✓ on SW1 and the tag "star: a switch at the center".

### 8 · hub-spoke — Hub and spoke (`hub-spoke`, new; ShapeNet, SiteBox)
Set from frame 1: five SiteBoxes at 35%, no links: HQ (desktop (480, 280); phone (270, 340)) labelled "Head office" to
its RIGHT, in the gap between the right-hand spokes (desktop start-anchored (522, 287); phone start-anchored (302,
347)), and Branch 1–4 (desktop (220, 140), (740, 140), (740, 420), (220, 420); phone (110, 170), (430, 170), (430, 510),
(110, 510)), each labelled below ("Branch 1" … ; phone 85 units wide). Branch 1 and Branch 2 are the TOP pair, so
Branch 1 → HQ → Branch 2 is a real V (a hairpin), never a straight line through the middle. The tag lane is the top
centre (desktop (480, 48); phone (270, 48)); a second lane is the bottom centre (desktop (480, 506); phone (270, 600) and
(270, 632)).

b0 SAY: "Now scale the star up to a whole company, and it gets a new name: hub and spoke. Head office is the hub. Each branch office is a spoke, with one link back to the hub, and nothing else."
- SHOW: «star» a small star glyph flashes at HQ (the shape being scaled up); «company» the five sites brighten to full;
  «hub» the top tag "hub and spoke" types; «Head» HQ glows, its label becomes "Head office = hub"; «branch» the four
  branches glow; «spoke#2→links» the four links draw from HQ to each branch, 0.3 s apart; «link» each link pulses once;
  «else» a dashed Branch 1–Branch 2 line along the top with a neutral ✕.

b1 SAY: "Each branch reaches head office directly. But when Branch 1 needs Branch 2, the traffic goes up to the hub and back out again. Network people call that hairpinning."
- SHOW: «directly» b0's dashed line and its ✕ fade, and a packet travels Branch 4 → HQ (✓); «1→b1» Branch 1 glows; «2→b2» Branch 2 glows; «up» a packet
  travels Branch 1 → HQ; «back» it continues HQ → Branch 2; «hairpinning» the path redraws as one highlighted hairpin
  (amber, a V through HQ) and the bottom tag "hairpinning" types.

b2 SAY: "What does it cost? Very little: ten branches need only ten links. And what breaks? The hub. It's a single point of failure for the whole company, and branch-to-branch traffic always takes the long way round."
- SHOW: «cost» the FourQs chip "What does it cost?" (desktop end-anchored (920, 48), the top tag moving left to (420,
  48); phone: the chip takes the top lane for 2.5 s); «ten» the bottom tag "10 branches → 10 links"; «breaks» the chip
  becomes "What breaks?"; «hub→hubspof» HQ rings and its label gains " · SPOF" in amber (desktop "Head office = hub · SPOF",
  x 522–791; phone an amber "SPOF" end-anchored (238, 347), left of HQ, clear of both left spokes); «company→co2» the four
  branches pulse; «branch-to-branch» the hairpin highlight pulses; «long» the bottom tag becomes "hairpin: 2 links, not 1".

b3 SAY: "Why does the long way matter on the job? A video call between two branches picks up extra delay. And the hub's links carry that call twice, once in and once out, using head-office bandwidth for traffic that isn't even for head office."
- SHOW: «matter» the bottom tag fades; «video» camera glyphs on Branch 1 and Branch 2; «delay» an amber "+ delay" tag
  rides along the hairpin; «twice» the two hub links each get a call chip; «in» the Branch 1 → HQ chip reads "in";
  «out» the HQ → Branch 2 chip reads "out"; «bandwidth» the tag types first, then a small bar left of HQ fills (amber; desktop x 375–385,
  y 262–306, the tightest spot in the scene) beside the tag "head office’s bandwidth" (desktop end-anchored (360, 280), in the wedge between the Branch 1 and
  Branch 4 spokes; phone the bottom lane, (270, 632)); «isn't» the tag adds ": not its traffic" (desktop a second line
  end-anchored (360, 304); phone the same line).

b4 SAY: "Airlines fly the same way. Small cities each have flights to one hub airport, so getting from one small city to another means changing planes at the hub. And a snowstorm at the hub strands everybody."
- SHOW: «Airlines» the SiteBoxes cross-fade into airports (`kind: 'airport'`) and the links become flight arcs; «cities»
  the branch labels become "small city"; «hub→hubair» HQ's label becomes "hub airport"; «changing» a plane flies Branch
  1 → HQ, waits while the top tag lane reads "change planes" (the "hub and spoke" tag gives way for this beat), then
  flies on to Branch 2; «snowstorm» a snow cloud over HQ and a red ✕ on it (the hub is closed: a fault); «strands» every
  flight arc turns grey and each city's label becomes "stranded".

b5 SAY: "Here's where the analogy breaks. A passenger can buy a direct flight. A branch can't, unless someone adds a link between two branches, and that turns the design into a partial mesh, which you'll meet in a few minutes."
- SHOW: «breaks→analogy» the airports turn back into sites, the snow and ✕ clear, the labels return, and "hub and spoke" is back
  in the top lane; «direct» a dashed line Branch 1 → Branch 2 along the top (the missing side of the V; it never crosses
  the hub); «can't» a neutral ✕ on it; «adds» it turns solid (amber, "this changes"); «turns» the top tag gains an arrow
  "→"; «partial» it becomes "hub and spoke → partial mesh"; «minutes» a small "(page 4)" after it.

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
- SHOW: «provider» R1–ISP glows (its tag stays); «fiber» the ClinicFiber–AnnexSW link glows with "point to" / "point"
  in the `fib` slot (desktop end-anchored (766, 378) / (766, 400) with a 16-unit leader up to the fiber; phone
  end-anchored (404, 392) / (404, 416)); «annex» the annex outline pulses; «tunnel» the tunnel `Tube` draws from R1 to the
  Cloud (desktop ISP–WebHost dims to 35% under it); «physically» the physical path R1 → ISP → Cloud shows dashed under
  it; «logically» the tube glows and the `tun` slot reads "logical" / "point to point"; «connected» the dashed path
  fades.

b2 SAY: "Out in the world, companies join two sites with a leased line: a private circuit rented from a carrier, and billed every month whether it's busy or idle. Routers inside a network are linked with point-to-point links too. And buildings that can see each other but can't easily be cabled are often joined by a wireless bridge: two directional antennas aimed precisely at each other."
- SHOW: «world» the map fades out; «leased» pair 1 draws (two SiteBoxes and the line between them); «carrier» its tag
  "leased line"; «month» a small calendar glyph with "$ / month" on the line; «idle» the line dims and pulses (busy or
  idle, the bill is the same); «Routers» pair 2: two routers and a line; «point-to-point» pair 2's tag "router to
  router"; «buildings» pair 3: two buildings with a road between them; «cabled» a neutral ✕ on a dashed cable across
  the road; «wireless» an antenna on each roof; «directional» each antenna turns to face the other; «antennas» a narrow
  beam draws between them and the tag "wireless bridge".

b3 SAY: "Why use it? There's nothing to share and no one else to choose: whatever one end sends goes to the other. It's also the easiest link to troubleshoot, because there are only two ends to check."
- SHOW: «share» a packet bounces between the two ends of pair 1 only; «choose» tag "one way out" under pair 1's left end;
  «other» the packet lands ✓; «troubleshoot» the FourQs chip "How to troubleshoot?"; «two→ends» two magnifiers settle on
  the two ends of pair 1.

b4 SAY: "A link with only two devices doesn't need a big subnet. That's why your ISP links used a /30: four addresses, two reserved, one to name the network and one for broadcasts, so exactly two are usable, one for each end. A /31 skips the reserved two: two addresses in total, both usable. Chapter one point seven shows the math."
- SHOW (on the beat's first cue the strip fades; desktop: the map returns at 25% with R1–ISP bright and the `wanL` tag
  OFF; phone: only R1, ISP and their link return, everything else stays at 0): «two→two4» R1 and ISP pulse; «subnet»
  an address strip of four empty boxes draws beside the link (desktop x 296–448, y 140–180, left of the link; phone x
  300–480, y 160–200, right of the link, "/30" tag start-anchored (300, 150)); «/30→30» the strip's tag "/30" and the
  boxes ".0 .1 .2 .3"; «four» the four boxes pulse; «reserved» .0 and .3 get a thin strike and one caption "2 reserved"
  (desktop centred (390, 198), between the strip and the modem; phone centred (390, 226), clear of R1 and its label); «network»
  .0 pulses; «broadcasts» .3 pulses; «usable» the caption becomes "2 usable" (both layouts; the leader lines show "one per end"); «each»
  ".1" connects to R1 ("R1 .1") and ".2" to ISP ("ISP .2") with thin leader lines; «/31→31» the strip becomes "/31": two
  boxes ".0 .1"; «skips» the strikes vanish; «both» both boxes light ✓; «math» a tag "chapter 1.7" (desktop
  start-anchored (300, 128), above the strip; phone centred (390, 252)).

b5 SAY: "And the weakness: if that one link fails, the two ends are cut off. The fix is a second, independent link, like the backup cable line you built last chapter. But R1 only learns to use it in chapter two point one, so for now, ISP is still a single point of failure."
- SHOW: «weakness» the strip fades, the map returns (phone: every device back); the FourQs chip "What breaks?";
  «fails» a red ✕ on the R1–ISP link (a fault); «cut» ISP and the Cloud dim; «second» the R1 → cable modem → BackupISP
  path brightens (no traffic on it, no ✓); «backup» its tag "backup" / "line" in the `wanM` slot (desktop centred (386,
  256) / (386, 278); phone (178, 200) / (178, 224)); «learns» an amber tag "needs a route" (desktop start-anchored
  (514, 272), under R1's label; phone `pLeft` lines 1–2 "needs a" / "route"); «chapter#2→ch21» it adds " (2.1)"; «single» an amber "SPOF" tag on ISP
  (a SPOF that hasn't failed; desktop start-anchored (508, 100); phone start-anchored (294, 100)).

### 10 · mesh — Full and partial mesh (`mesh-count`, new; MeshRing, RowTable)
Set from frame 1: four routers on the ring at 35% (no labels, no links); the right panel empty.

b0 SAY: "In a mesh, devices have more than one path to each other, so traffic can route around a failure. In a full mesh, every device has a direct link to every other one: the most redundancy you can get, and every pair is one hop apart."
- SHOW: «mesh» the four routers brighten and five links draw (the ring's four sides and one diagonal, A–C); «path» a
  packet from the left router to the right one shows two routes (both highlighted); «failure» one of them gets a red ✕
  on a link and the packet takes the other (✓); «full» the ✕ clears and the last diagonal draws: six links, tag "full
  mesh" (desktop (540, 120); phone (270, 420)); «direct» each link pulses in turn; «redundancy» the tag adds "· most
  redundant"; «hop» a "1 hop" pill on each link, briefly.

b1 SAY: "The catch is the number of links. Let's count with four routers: A, B, C, and D. Each one needs a link to the other three. Four times three is twelve link ends."
- SHOW: «catch» the FourQs chip "What does it cost?"; the tags fade; «count» the six links fade away; «routers» labels
  A, B, C, D type outside the ring; «D» D glows; «three» three stubs leave A, one toward each of the others; «twelve»
  every router grows its three stubs (twelve in all) and the worked line types "4 × 3 = 12 link ends" (desktop (540,
  168); phone (270, 456)).

b2 SAY: "But every link has two ends. The A to B link is counted once from A, and again from B. So twelve divided by two: six links."
- SHOW: «ends» the stubs between A and B face each other; «once» A's stub toward B glows; «again» B's stub toward A
  glows and the two join into one link; «divided» a second worked line "÷ 2" (desktop (540, 196); phone: appended to
  the one line, "4 × 3 = 12 link ends ÷ 2"); «six» all twelve stubs join pairwise into six links and the line ends
  "= 6 links".

b3 SAY: "That's the formula: n times one less than n, divided by two, where n is the number of devices. To memorize it: everyone times everyone else, then halve it, because each link has two ends."
- SHOW: «formula» "n × (n − 1) ÷ 2" types with its brackets drawn clearly (desktop (540, 120) 28 / 800; phone (270, 420)
  24); «less» "(n − 1)" glows; «two» "÷ 2" glows; «devices» a sub "n = number of devices" (19 / 600; desktop under the formula, phone centred (270, 520)); «memorize» a ★ tag
  "everyone × everyone else, ÷ 2" (desktop (540, 236); phone (270, 488)); «halve» the "÷ 2" pulses; «ends→ends3» the six
  links' ends pulse. (★ here = "to memorize", its words say so; it is the only ★ after the map's aside.)

b4 SAY: "And watch how fast it grows. Five devices need ten links. Ten devices need forty-five. Twenty need a hundred ninety. Going from ten sites to twenty more than quadruples the links, which is why full mesh is kept for a few very important devices, like the core routers of a big network."
- SHOW: «grows» the worked lines, the sub and the ★ tag fade (the formula stays) and the growth RowTable header types
  ("Devices · Links · Ports each"); «Five» a fifth router joins the ring and its four new links draw: ten; row "5 · 10 ·
  4"; «forty-five» the ring re-lays out to ten dots (no labels) and 45 links draw in ≤ 1.2 s; row "10 · 45 · 9";
  «hundred» twenty dots, 190 links (a dense web) drawn in ≤ 1.2 s; row "20 · 190 · 19"; «quadruples» an amber bracket from
  the 45 row to the 190 row "× 4+"; «kept» a tag "full mesh: kept for" under the table (desktop (540, 420)); «important»
  a second line "a few critical devices" (540, 446); «core» a third ": core routers" (540, 472).
- Phone: single-line rows at y 512 / 546 / 580 ("5 → 10 links · 4 each", "10 → 45 · 9 each", "20 → 190 · 19 each");
  the bracket at x 500; the tag on one line at (270, 624) ("kept for a few: core routers").

b5 SAY: "A partial mesh adds extra links only where they matter. A company might link its two data centers and its three biggest offices to each other, and give each small branch one link to the nearest big site. It's the compromise between full mesh's resilience and hub and spoke's low cost, and it's what most real WANs look like."
- SHOW: «partial» the table and the web fade; the ring re-lays out as the partial example: five big sites on an inner
  pentagon and three small branches outside it; «matter» tag "partial mesh:" / "links where they matter" (desktop
  (540, 120) / (540, 146)); «data» two of the inner sites labelled "data center"; «offices» the other three "office";
  «other» the ten inner links draw; «branch» the three outer branches each draw ONE link to the nearest big site;
  «compromise» a balance glyph (desktop (720, 330); phone (270, 580)) with "resilience" on one pan; «cost» "cost" on the other, level;
  «WANs» tag "most real WANs" (desktop (720, 430)).
- Geometry (checked by script, l16p/frames3.py and pm.py, at 0.56 and 0.60): desktop pentagon centre (320, 280) r 110,
  vertices top (320, 170), right (425, 246), lower-right (385, 369), lower-left (255, 369), left (215, 246); the two
  data centers are the right-hand vertices, labels start-anchored (459, 253) and (419, 376); the offices are the top
  (label above, (320, 140)), lower-left (label below, (255, 412)) and left (label end-anchored (185, 236)); branches at
  (150, 160), (112, 300), (160, 420), linked to the left, left and lower-left vertices, labelled "branch" end-anchored
  (124, 167), below (112, 345) and below (160, 465). Phone: pentagon centre (270, 230) r 90, vertices top (270, 140),
  right (356, 202), lower-right (323, 303), lower-left (217, 303), left (184, 202); data centers right and lower-right
  (labels start-anchored (380, 208) and centred below (323, 346)); offices top (label (270, 112)), left (end-anchored
  (160, 208)) and lower-left (end-anchored (196, 344)); branches lower-left (70, 330), bottom (270, 420) and lower-right
  (470, 330), linked to the lower-left, lower-left and lower-right vertices, each labelled below (+42); tags "partial
  mesh: where they matter" (270, 500) and "most real WANs" (270, 540).

b6 SAY: "The same idea works over radio: it's how home mesh Wi-Fi kits work. Access points relay traffic to each other, so only one or two need a cable. The trade-off: each relay hop usually sends the same data again over the same air, so speed drops with each hop away from the wired one."
- SHOW: «radio» the drawing re-lays out as four access points in a row (Appl `wifi`; desktop y 260 at x 200, 400, 600,
  800; phone y 300 at x 90, 210, 330, 450); «home» radio arcs between neighbours; «relay» a packet hops AP to AP;
  «only» the first AP glows; «cable» it gets a cable down to a switch (desktop (200, 400); phone (90, 420)), tag "wired"
  (desktop start-anchored (230, 404); phone start-anchored (134, 426)); «trade-off» a speed bar under each AP appears
  (desktop y 340–360; phone y 350–366); «again→resend» the bars split into shared slices; «drops» the bars step down from AP
  to AP (full, about half, less) with the tag "slower each hop" (desktop end-anchored (920, 396); phone centred (270,
  400)); «wired» the first AP's bar glows (the fastest).

b7 PIN exam SAY: "On the exam: full mesh needs n times one less than n, divided by two, links. Practice it with four, five, and six devices."

### 11 · clinics — Two links or three? (`tri-clinics`, new; ShapeNet, SiteBox, LogLines, LabStrip)
Set from frame 1: three SiteBoxes at 35%, no links: HQ (desktop (300, 130); phone (270, 120)) labelled "HQ
(Brightwater)" to its RIGHT (desktop start-anchored (340, 137); phone start-anchored (300, 127)), clear of both spokes,
North (desktop (130, 390); phone (110, 320)), South (desktop (470, 390); phone (430, 320)). A link counter pill:
desktop inside the triangle at (300, 300), TWO lines of ≤ 12 characters each (it replaces its text on each cue, never
appends); phone one line centred (270, 374), under the North–South line, between their labels. The traceroute card is a
`LogLines` window: desktop x 560–920, y 110–330 (360 wide; mono 20, ≤ 27 characters a line); phone x 24–516, y 410–600
(mono 19). Lines: "North# traceroute 10.2.0.1", "1  172.16.1.1  (HQ)", "2  172.16.2.2  (South)"; later "North# ping
10.2.0.1", "....." and "Success rate is 0 percent" (red: a fault); later "1  172.16.3.2  (South)". The "2 hops" /
"1 hop" tag: desktop end-anchored (920, 352), under the card; phone end-anchored (504, 470), right of the card's lines.

b0 SAY: "Now Dana's merger. Brightwater becomes head office, HQ, with the two other clinics, North and South. Hub and spoke needs two links: HQ to North, and HQ to South."
- SHOW: «merger» card 3's dock chip "Merger · 2 links or 3?"; «HQ» HQ brightens; «North» North brightens; «South» South
  brightens; «two#2→count» the counter pill "links: 2" pops; «North#2→ln» the HQ–North link draws; «South#2→ls» the
  HQ–South link draws.

b1 SAY: "Trace from North to South's network, and the path goes North, HQ, South: two hops, a hairpin through head office."
- SHOW: «Trace» the traceroute card draws with its command line typing; «path» a packet leaves North; «HQ→hop1» it
  reaches HQ and line 1 types "1  172.16.1.1  (HQ)"; «South→hop2» it reaches South and line 2 types "2  172.16.2.2
  (South)"; «hops» the "2 hops" tag; «hairpin» the path highlights as a hairpin through HQ (amber).

b2 SAY: "Now the storm hits the hub. Power off HQ, and North can't reach South at all. Head office is a single point of failure."
- SHOW: «storm» a snow cloud drifts over HQ (the airline callback); «Power» HQ goes `dead` (red ✕, a fault); «reach»
  the card clears to "North# ping 10.2.0.1" and "....." types dot by dot; «all» "Success rate is 0 percent" types in
  red; «single» an amber "SPOF" tag at HQ's top-left (desktop end-anchored (270, 104); phone end-anchored (246, 100)).

b3 SAY: "Full mesh adds one link: North straight to South. Three sites, three times two, divided by two: three links."
- SHOW: «Full» HQ recovers (✕ and snow clear; the card fades); «one» the counter becomes "+1 link"; «straight» the
  North–South link draws (amber while it draws, then normal); «sites» the three sites pulse; «divided» the counter
  becomes "3 × 2 ÷ 2"; «links» desktop "3 × 2 ÷ 2" / "= 3 links" (phone "3 × 2 ÷ 2 = 3 links").

b4 SAY: "Trace again, and North reaches South in one hop. Power off HQ again, and North and South keep talking over their own link. For one extra link, the hub stopped being a single point of failure between them."
- SHOW: «again» the card returns with the command and one line "1  172.16.3.2  (South)"; «hop» tag "1 hop";
  «Power→power2» HQ goes `dead` again (red ✕); «talking» packets run North ↔ South over the new link with a ✓; «extra» a
  "+1 link" tag on it; «between» the dock chip becomes "Merger ✓ · full mesh" (chime `between`).

b5 SAY: "You'll build both designs in Lab eighteen and watch the trace change. With three sites, one more link buys a lot. With twenty, a full mesh would cost a hundred ninety links, and a partial mesh would make far more sense."
- SHOW: HQ recovers on the first cue; «eighteen» the card fades and the LabStrip "Lab 18 · hub and spoke, then mesh"
  draws (desktop y 456–520; phone y 570–640), its sub "new file · trace it, power off HQ, add a link" typing 0.6 s
  later; «trace→trace5» the hairpin and the direct path flash in turn; «lot» the counter "3 sites:" / "3 links" glows;
  «twenty» it becomes "20 sites:"; «ninety» its second line "190 links" (amber; phone "20 sites: 190 links"); «partial»
  it becomes "20 sites →" / "partial mesh" (phone "20 → partial mesh", which clears the "North" and "South" labels at
  0.60).

b6 SAY: "Here's one for you. A company wants a full mesh between six regional offices. How many links? Work it out before I do."
- SHOW: «one→turn» the LabStrip and the triangle fade; a "your turn" pill (desktop end-anchored (920, 48) in the dock
  lane's right part; phone centred (270, 378)); «six» six SiteBoxes draw on a ring (desktop centre (300, 290) r 170; phone
  centre (270, 210) r 120), no links; «links→q» a pill "? links" in the ring's centre; «Work» a dashed formula slot
  "6 × ? ÷ 2" (desktop start-anchored (540, 290) 26 / 800; phone centred (270, 436)).

b7 SAY: "Six times five is thirty, divided by two: fifteen. If you remembered to halve it, you dodged the trap answer, thirty."
- SHOW: «five» the slot fills "6 × 5"; «thirty» "= 30"; «divided→div2» "÷ 2"; «fifteen» "= 15 links" and the fifteen links
  draw quickly on the ring (the centre pill becomes "15"); «halve» a ✓ burst on "÷ 2"; «trap» an amber "30 = every link
  counted twice" tag (desktop start-anchored (540, 340); phone centred (270, 478)).

### 12 · hybrid — What real networks look like (`hybrid-names`, new; BrightMap, ShapeNet)
Set from frame 1: the BrightMap at 35% (labels on).
The pet-supply chain (b4–b6) is a ShapeNet that replaces the map: head office (desktop (480, 330); phone (270, 330)),
two data centers (desktop (300, 150) and (660, 150); phone (130, 150) and (410, 150)), labels "head office" right
start-anchored (desktop (530, 337); phone (300, 337), between the data-center link and the store tunnels) and "data
center" above each (y 112); six store boxes in a row (desktop y 460 at x 120, 220, 320, 640, 740, 840; phone y 470 at
x 60, 150, 390, 480) with a "… 40 stores" tag in the gap (desktop (480, 506); phone (270, 520)); one store's star (a
star-topo glyph + "star") at the first store's top-right.

b0 SAY: "Real networks are rarely one pure shape. A hybrid topology combines two or more, each used where it fits best. So let's name the shapes in Brightwater's own map: the contractor's job."
- SHOW: «rarely» three small glyphs appear in a row in the tag lane (star, a line, a mesh) (desktop end-anchored at
  (920, 48); phone top lane); «hybrid» they join with "+" signs into "hybrid"; «combines» the glyph row pulses; «best»
  each glyph flashes once; «Brightwater's» the glyph row fades and the map brightens to full; «contractor's» card 2's
  dock chip "New contractor · next week" slides in.

b1 SAY: "The desks around SW1: a star. The annex around AnnexSW: a second, smaller star. And the fiber joining the two: point to point."
- SHOW: «desks» the SW1 hull draws (SW1 and its devices, not the annex; on the phone a polygon that stops at x 368 below
  y 400 and goes round ClinicFiber's left above it, so it never runs beside the annex outline), tag "star" in the `left`
  slot (phone `pLeft` line 1); «annex» the annex hull draws (AnnexSW and KennelPC), tag "star" in the `annexTag` slot
  (desktop end-anchored (906, 400); phone: the "annex" tag's text changes to "star" and back at the scene's end);
  «smaller» it pulses; «fiber» the fiber link glows, "point to" / "point" in the `fib` slot.

b2 SAY: "R1's links to the provider and to the cable modem: two more point-to-point links. The provider's router, ISP, linking the clinic, WebHost from chapter one point two, and the cloud: hub and spoke, with ISP as the hub. And the VPN tunnel: a logical point-to-point link."
- SHOW: «provider» the R1–ISP link glows, tag "point to point" in the `wanL` slot; «modem» the modem–R1 link glows,
  "point to" / "point" in the `wanM` slot; «ISP» ISP glows; «linking» its R1 spoke glows; «WebHost» its WebHost spoke
  glows; «cloud» its Cloud spoke glows; «hub» the ISP hull draws, tag "hub and spoke" in the `isp` slot (desktop centred
  (600, 104); phone start-anchored (296, 174)); «tunnel» the tunnel `Tube` draws (desktop ISP–WebHost dims to 35% under
  it), "logical" / "point to point" in the `tun` slot. Lint this frame first: every slot is filled (checked by script,
  desktop and phone).

b3 SAY: "So the whole thing is a hybrid, and that's normal for anything bigger than a single room. Now its weak spots: SW1, R1, ISP, and the annex fiber are each a single point of failure, and you'll find the rest in Lab seventeen."
- SHOW: «whole» an outer hull around the whole map, tag "hybrid" (desktop end-anchored (920, 48); phone: the dock chip
  text becomes "New contractor · hybrid"); «normal» every inner tag pulses once; «room» the dock chip becomes
  "New contractor ✓ · hybrid" (chime `room`); «weak» the inner shape tags fade (the hulls stay); «SW1→spof1» an amber
  "SPOF" tag by SW1 (desktop end-anchored (424, 342), under the "SW1" label; phone `pLeft` line 1 "SW1: SPOF"); «R1→spof2»
  one by R1 (desktop start-anchored (514, 266); phone start-anchored (296, 267)); «ISP→spofisp» an amber ring on ISP and a "SPOF" tag
  (the spot p2p b5 used: desktop start-anchored (508, 100); phone start-anchored (294, 100)); «fiber→spoffib» one on the fiber (the
  `fib` slot's first line, desktop end-anchored (766, 378); phone end-anchored (404, 392)); «single#2→spofs» the four SPOF tags
  pulse together; «seventeen» a chip "Lab 17 · mark every SPOF" (desktop: it replaces the "hybrid" tag at (920, 48);
  phone: it takes the top lane for 2.5 s, then the dock chip returns).

b4 SAY: "One more, from outside the clinic. A pet-supply chain has forty stores, a head office, and two data centers. In each store, the registers and PCs are cabled to one switch: a star. Each store has one VPN to head office, and nothing else: hub and spoke."
- SHOW: «outside» the map fades out and the dock chip folds away; «pet-supply» the head office and the six store boxes
  draw; «forty» the "… 40 stores" tag; «data» the two data centers draw; «store» the first store glows; «switch» its
  star glyph and the tag "star" (desktop at the store's top-right; phone under the store, glyph (40, 506) and "star"
  start-anchored (56, 512), because the store's own tunnel runs past its top-right); «VPN» dashed tunnels draw from every store up to the head office; «spoke» the tag
  "hub and spoke" (desktop start-anchored (530, 362), under "head office" and clear of the tunnels converging below
  it; phone centred (270, 560), under "… 40 stores", where the tunnels begin).

b5 SAY: "Head office and the two data centers each link to the other two: a full mesh of three. The link between the two data centers is a dedicated fiber line: point to point. And the whole company: hybrid."
- SHOW: «data→dc5» the two data centers pulse; «other» the three links among head office and the data centers draw;
  «mesh» tag "full mesh" in the triangle's centre (desktop (480, 230); phone (270, 230)); «link#2→dclink» the data
  center–data center link (one of the three just drawn) rings; «fiber→fiber5» it glows as fiber, tag "point to point"
  above it (desktop (480, 132); phone (270, 132)); «whole→whole5» a dashed hull around everything, tag "hybrid" (desktop
  end-anchored (920, 48); phone top lane); «hybrid→hyb5» it pulses.

b6 SAY: "So here's the exam rule. If a scenario mixes several shapes, the answer is hybrid. If it describes one clear shape, like every device cabled to one switch, name that shape instead."
- SHOW: «rule» the hybrid tag gains "exam rule:" before it; «mixes» the outer hull pulses with the tags inside it;
  «hybrid→hyb6» the tag becomes "mix → hybrid"; «clear» everything dims except the first store's star; «switch→one» its
  star glows, tag "one shape → name it" beside it (phone (270, 604), under everything); «instead» a ✓ on the store.

### 13 · tiers — Access, distribution, core (`tier-stack`, new; TierStack)
Set from frame 1: TierStack at 35%, band labels hidden, the right lane empty.
Right-lane rule (desktop x 690–920, 19 / 600, ≤ 21 characters a line, stacked at +24): each band's notes sit at that
band's y (core 92 / 116 / 140, distribution 212 / 236 / 260, access 332 / 356 / 380 / 404); a term's lines REPLACE the
previous term's lines in the same band; every note fades on the next beat's first cue unless the SHOW line says it
stays. Phone: the bottom lane y 590–650, two lines centred at (270, 604 / 632), one band's note at a time.

b0 SAY: "We're about halfway through today's class. The basic shapes are behind you; now come the designs built out of them. If the shapes felt like a lot, that's normal: the designs just reuse them. To cable a whole campus, with thousands of users in many buildings, engineers use the three-tier hierarchical model: three layers, each with one clear job."
- SHOW: «halfway» a "halfway" pill with a half-filled progress ring (desktop centred (480, 48); phone (270, 48));
  «shapes» five small shape glyphs tick on in a row under the pill (desktop y 48 at x 560–700; phone: the pill's text
  becomes "halfway · shapes ✓"); «designs» the TierStack brightens to 60%; «shapes#2→felt» the glyph row pulses once;
  «normal» the glyphs settle with a ✓; «campus» the building outlines brighten; «users» the PC and server pulse;
  «buildings» the "Building A" and "Building C" tags type; «three-tier» the three bands get thin band outlines; «layers»
  the band labels type ("Core", "Distribution", "Access"); «job» the drawing reaches full strength and the pill fades.

b1 SAY: "Start at the bottom. Access is where end devices plug in: the switches in every closet, with power over Ethernet, PoE, for phones and access points, VLAN assignment, and port security, which limits which devices may use a port. Each access switch connects up to the layer above over an uplink, and it usually has two."
- SHOW: «bottom» the access band lights (its label bold, the other two at 60%); «Access» the four access switches
  pulse; «plug» the PC and the server pulse at their plugs, access note line 1 "devices plug in"; «closet» all four access
  switches glow; «PoE» line 2 "PoE"; «assignment» line 2 becomes "PoE · VLANs"; «security» line 3 "port security";
  «limits» a small padlock on one port of Building A's first access switch; «port#2→locked» it clicks shut; «above» the
  distribution row's outlines pulse; «uplink» that switch's first uplink glows and a small arrow runs up it; «two» its
  second uplink glows too, both ring, and line 4 "2 uplinks each". Phone: "Access: devices plug in" / "PoE · VLANs ·
  port security", then on the word "two" line 2 becomes "2 uplinks each".

b2 SAY: "Distribution is the next layer up: a pair of multilayer switches in each building, switches that can also route. Every access switch's uplinks land on that pair, which is called aggregation: the building's traffic gathered in one place. One building's pair plus the access switches under it is a distribution block."
- SHOW: «Distribution» the distribution band lights; «pair» Building A's distribution pair glows; «multilayer»
  distribution note line 1 "L3 (multilayer)" (stays to the end of b3); «route» a small route arrow pops on each
  distribution switch; «uplinks» all four of Building A's uplinks glow; «aggregation» lines 2–3 "aggregation:" /
  "many uplinks → 1 pair"; «gathered» the four uplinks pulse into the pair; «under» Building A's two access switches
  pulse; «block» Building A's outline glows and lines 2–3 become "distribution block:" / "pair + its switches". Phone:
  "Distribution: L3 pair" / "aggregation · block".

b3 SAY: "Distribution is also where policy lives. Policy means the rules about which traffic may go where: access lists like the one you wrote on R1, quality of service, and routing between VLANs. Remember, a VLAN splits one switch into separate networks, so traffic between them has to be routed, and the distribution pair does it."
- SHOW: «policy» shield glyphs grow on all four distribution switches; «rules» lines 2–3 "policy:" / "rules for traffic";
  «lists→acl» line 3 becomes "ACLs"; «quality» "ACLs · QoS"; «VLANs→ivr» "ACLs · QoS · VLANs"; «VLAN→vlan» the nurse's
  PC's label cross-fades to "staff" and ONE guest PC appears under Building A's second access switch (desktop (330,
  430), "guest" below at (330, 477); phone (270, 470), "guest" (270, 512)); «separate» a dashed group outline around
  each, with a gap between them (phone: each outline encloses only its PC icon, staff x 174–214, guest x 250–290,
  y 452–490, labels below and outside, so the gap stays visible inside Building A); «routed» an arrow runs staff PC → its access switch → the first distribution switch
  (its shield flashes) → the second access switch → guest PC, and lines 2–3 become "routed at" / "distribution";
  «does» a ✓ on the shield. Phone: "Policy: ACLs · QoS" / "routing between VLANs".

b4 SAY: "And the core moves traffic between distribution blocks as fast as possible: two or more very fast switches, carrying as little policy as possible, so nothing slows the traffic down."
- SHOW: «core» the core band lights; the guest PC fades and the PC's label returns to "nurse"; «between» a packet zips
  from Building A's distribution pair over the core to Building C's; «fast» note "fast transport" (y 92); «two→pair5»
  the core pair glows; «little» note "minimal policy" (y 116); «slows» the packet zips again, faster. Phone: "Core: fast
  transport" / "minimal policy".

b5 SAY: "Picture roads. Access is the local streets in front of each house. Distribution is each town's main road, with the traffic lights and the rules. And the core is the highway between towns: no lights, no driveways, just fast travel."
- SHOW: «roads» the right-lane notes fade; «streets» a street-with-houses glyph in the right lane at the access band
  (x 704, y 352) with "local streets" (x 724); «house» the glyph's houses light; «main» a main-road glyph at the
  distribution band (y 224) with "main road"; «lights» a traffic-light glyph beside it lights, the text becomes "main road
  + lights"; «rules→rules5» the shields pulse; «highway» a highway glyph (two lanes and a sign) at the core band with "highway";
  «driveways» a small driveway with a neutral ✕ beside it; «travel» a car glyph zooms along the core link.
- Phone: the three road glyphs sit in the bottom lane in a row (x 90 / 270 / 450, y 604) with one word under each
  ("streets", "main road", "highway", 19), each appearing on its cue; the core's car rides the C1–C2 link.

b6 SAY: "Here's where the picture breaks: roads mostly just branch. A network deliberately doubles its main roads and its highway, two distribution switches and two core switches, so one closure never blocks a route."
- SHOW (the closure stays INSIDE the road picture: nothing on the TierStack fails here, so tier-walk b3's guess is not
  answered early): «breaks» an amber tag "≠ roads" (desktop right lane (690, 440); phone the top lane (270, 48), the
  road glyphs staying at y 604); «doubles» each pair pulses (DA2, DC2, C2 glow); «two→dist2» the distribution pairs
  ring; «two#2→core2» the core pair rings; «closure» the main-road glyph gets an amber ✕ "closed" (a road closure is
  "this changes", not a design choice) and a second main-road glyph under it lights (desktop y 260, text "second main
  road"; phone beside the first) with a small detour arrow; «route→detour» the detour arrow pulses ✓.

b7 PIN exam SAY: "On the exam: end devices, PoE, or port security point to access. Aggregation, routing between VLANs, or where access lists are applied point to distribution. A high-speed backbone with minimal processing points to core."

### 14 · tier-walk — Follow one packet, then break it (`tier-walk`, new; TierStack)
Set from frame 1: TierStack at full with band labels; no notes. Right-lane notes follow the tiers rule (≤ 21
characters a line, each fades on the next beat's first cue).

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
  spoken); «core→core3» the "3" on the core switch pulses; «Five» a pill "5 switches" (desktop right lane (690, 300);
  phone bottom lane); «predictable» it gains "every trip between" / "buildings" (desktop lines at y 324 / 348; phone
  "5 switches · every trip") ✓.

b3 SAY: "Now break something. One of Building A's two distribution switches dies. What happens to the nurse's file? Think about what every access switch has two of."
- SHOW: «break» the numbers and the pill fade; «dies» Building A's first distribution switch goes `dead` (red ✕) and its
  links turn grey; «nurse's» the PC pulses with a "?"; «Think» the nurse's access switch's two uplinks pulse (one grey,
  one live).

b4 SAY: "Barely a blip. Her access switch still has its second uplink, to the surviving distribution switch, which takes over her gateway address, the one her PC sends everything to, so her traffic simply takes that path. If you went straight to the two uplinks, that's the habit: look for the spare path before you predict an outage."
- SHOW: «Barely» a ✓ on the PC; «second» the access switch's second uplink glows; «surviving» the second distribution
  switch glows; «gateway» a small "gateway" chip hops from the dead switch to the surviving one; «sends» a dashed line runs from the PC
  to the chip; «path» the packet runs
  PC → access → second distribution → core → Building C → server ✓; «uplinks» both uplinks ring briefly; «habit» a ✓
  burst on the live uplink; «spare» the live path pulses once.

b5 SAY: "Same idea one layer up. If a core switch fails, every distribution switch still has a link to the other core switch. That's why distribution and core come in pairs: no single distribution or core switch can cut anything off."
- SHOW: «layer» the dead distribution switch recovers (✕ clears); «fails» the first core switch goes `dead` (red ✕) and
  its four links turn grey; «other» the second core switch glows and every distribution switch's link to it lights;
  «pairs» the three pairs pulse (two distribution, one core); «single» a note "no single failure" / "cuts anything off"
  (desktop right lane at y 212 / 236; phone bottom lane).

b6 SAY: "The one exception is the access switch itself. It's still a single point of failure for the devices plugged into it, which is why important devices sometimes get two connections."
- SHOW: «exception» the core switch recovers; the nurse's access switch rings amber; «single→spof6» an amber tag "SPOF
  for its" / "own devices" (desktop right lane y 332 / 356; phone bottom lane); «devices» the PC pulses; «important» the
  server glows; «two» a second, dashed cable draws from the server to Building C's second access switch ✓.

b7 SAY: "And why does policy sit at distribution, not the core? Checking traffic against rules adds work to every packet. At distribution, each pair checks only its own building's traffic. At the core, every packet on the whole campus would pay that cost. So the rules go where traffic enters or leaves a building, and the core just carries it."
- SHOW: «policy→pol7» the four shields pulse; «work» a packet gets a small stopwatch "+ check"; «own» Building A's packets
  pass through Building A's shields only; «whole» ghost shields (dashed, amber) appear on the core pair and every
  packet crossing the campus slows; «cost» an amber tag "slows every packet" (desktop right lane y 92; phone bottom
  lane); «enters» the ghost shields fade and the shields at the building edges glow; «carries» core packets zip ✓.

b8 SAY: "That layered pattern pays off three more ways. Adding a building means adding one distribution block. A problem in one building's access layer stays in that building. And it tells you where to look: one floor down points at that floor's access switch, a whole building down at its distribution pair, everything slow at the core."
- SHOW: «three» a "3 payoffs" counter (desktop (700, 440), under where the ghost block will draw; phone start-anchored
  (24, 620)); «Adding» a dashed ghost block draws in the right lane (desktop x 700–900, y 172–400: a "Building D" outline
  with a ghost distribution pair whose uplinks reach the core pair; phone a small dashed block outline with two 54-unit
  switches at the right of the bottom lane, x 400–510, y 592–648); «block» the ghost pulses and fades; «stays» Building
  A's second access switch gets a red ✕ (a fault) and a dashed ring around Building A contains it; «look» the FourQs chip
  "How to troubleshoot?"; «floor» that access switch rings; «whole→bldg» Building A's outline rings; «slow» the core pair
  rings.

### 15 · collapsed — Collapsed core (`collapsed-core`, new; TierStack)
Set from frame 1: TierStack at full (both buildings, band labels).
The collapsed variant: the core pair slides down onto the distribution row (desktop the merged pair at (230, 220) and
(330, 220); phone (190, 250) and (270, 250)); the band labels merge into one, "Core + distribution", on two lines
(desktop start-anchored (32, 215) / (32, 239) "Core +" / "distribution"; phone (24, 196) / (24, 220)). The `floors`
variant (Building C gone, so the outline widens): desktop Brightwater outline x 182–470 (clear of the two-line band
label at 0.60), merged pair (260, 220) and (380, 220), three access switches "Floor 1 / 2 / 3" at y 340, x 230 / 320 /
410 (s 0.6; labels below at y 378), R1 at (540, 160) (label start-anchored (570, 167)) and Records at (550, 300) (label
below (550, 350)) outside the outline on its right (b1's router, firewall and server use the same x), "main closet"
(320, 196), the ghost core pair at (260, 100) / (380, 100) with "no separate core" start-anchored (440, 107). Phone:
no building outline and no band labels in the floors variant (b2 names no tier, and no outline can hold the floors
with R1 and Records outside it); "Brightwater" in the top lane (270, 48); merged pair (200, 250) and (300, 250), floors
at (110, 390), (235, 390), (360, 390) s 0.45 with labels at y 425 (73–397), R1 (430, 170) label start-anchored (456,
177), Records (440, 290) label below (440, 336), "main closet" above the pair at (250, 222), the ghost core pair at
y 130 with "no separate core" at (250, 92). (Checked by script, l16p/frames3.py.) The growth picture (b4): each building is one
"pair" glyph (two small switches side by side in a rounded box, 90 × 44 desktop / 70 × 36 phone).

b0 SAY: "A core exists to join distribution blocks together. A campus with forty buildings has forty blocks, so it needs a core to join them. But a single office building has just one block. A separate core would have nothing to join: expensive switches connecting one block to itself."
- SHOW: «join» the core's links to both blocks pulse; «forty» a tag "40 buildings" / "→ 40 blocks" (desktop right lane
  (690, 110) / (690, 134); phone bottom lane); «needs» a ✓ beside the core; «single» Building C fades out; «block»
  Building A glows; «nothing» the core's links now reach only Building A, tag "core: nothing to join" (amber; desktop
  right lane (690, 170); phone bottom lane, replacing the "40 buildings" tag); «itself» the core pair pulses once, dim.

b1 SAY: "So small sites collapse it. The core and distribution layers merge into one layer, usually a redundant pair of multilayer switches. Access switches connect up to that pair, and so do the routers, firewalls, and servers. That's a two-tier design, called a collapsed core."
- SHOW: «collapse» the core pair slides down onto the distribution pair; «merge» they become one pair and the band labels
  merge into "Core +" / "distribution"; «redundant» the pair glows; «Access» the access switches' uplinks redraw to the
  merged pair; «routers» a router and a firewall attach to the pair (desktop (540, 160) and (540, 280); phone (430,
  170) and (430, 290)); «servers» a server attaches (desktop (540, 400); phone (430, 400), under the firewall); «two-tier» a tag "two tiers" (desktop right lane (690, 220); phone
  bottom lane); «collapsed» it becomes "collapsed core" / "= two tiers".

b2 SAY: "Take Brightwater. If the main clinic grew to three floors with a switch on each, Dana wouldn't buy a separate core. She'd put two multilayer switches in the main closet. Each floor's switch gets one uplink to each of them, and R1 and the records server connect to the pair too."
- SHOW: «Brightwater» the building tag becomes "Brightwater", the outline widens to the `floors` variant (phone: the outline and
  the band labels fade, "Brightwater" in the top lane) and the router / firewall / server fade; «three» the access row becomes three switches; «floors» their labels "Floor 1", "Floor 2",
  "Floor 3" type; «core» a ghost core pair above (dashed) with a neutral ✕ and "no separate core"; «two» the merged pair
  glows, tag "main closet"; «closet» the tag settles; «uplink» each floor's two uplinks draw (six links); «R1» R1
  attaches to the pair; «records» Records attaches; «pair→pair2» the pair glows with all its links.

b3 SAY: "Either switch of the pair can fail, and every floor stays online. And today, the clinic is even simpler: SW1 and the annex switch are its access switches, and R1 does the routing a distribution layer would do."
- SHOW: «fail» one switch of the pair goes `dead` (red ✕); «online» a ✓ on each floor (each still has its second uplink);
  «today» the drawing fades to today's clinic: R1 above SW1 with its four desk devices, and ClinicFiber → AnnexSW →
  KennelPC to the right (desktop R1 (360, 150), SW1 (360, 300), desks y 440 at x 180 / 290 / 400 / 510 without labels (the
  narration names none), ClinicFiber (600, 300), AnnexSW (760, 300), KennelPC (760, 440); labels: R1 end-anchored
  (326, 157), SW1 end-anchored (306, 306), ClinicFiber above (600, 272), AnnexSW ABOVE its icon (760, 272), never on its
  link to KennelPC, KennelPC below (760, 493); phone R1 (200, 150), SW1 (200, 290), desks y 440 at x 50 / 130 / 210 /
  290 without labels, ClinicFiber (360, 290), AnnexSW (470, 290) (the fiber runs level, so AnnexSW's label can sit
  above), KennelPC (470, 400); labels: R1 end-anchored (176, 157), SW1 end-anchored (156, 296), ClinicFiber above
  (360, 262), AnnexSW above (470, 262), KennelPC below (470, 440)), and the tag "today" (desktop start-anchored (40, 48);
  phone the top lane); «SW1→sw1acc» SW1 glows; «annex» AnnexSW glows and the tag "access switches" appears between them
  (desktop centred (560, 230); phone (330, 230)) (checked by script, l16p/frames3.py); «routing» R1 glows, tag "does the routing" (desktop start-anchored
  (400, 157); phone start (230, 157)); «do» both tags settle.

b4 SAY: "When do you outgrow it? With a second building, two collapsed-core pairs can simply be linked to each other. By four buildings, linking every pair to every other is a full mesh: six links, and the count climbs with every building. A separate core makes the paths predictable again: each building just links to the core."
- SHOW: «outgrow» the clinic fades; one pair glyph "Building 1" (desktop (300, 300); phone (150, 300)); «second» a second
  pair "Building 2" (desktop (660, 300); phone (390, 300)); «linked» a link between them; «four→four4» two more pairs
  join (desktop four pairs on a diamond: (300, 300), (660, 300), (480, 170), (480, 430); phone (150, 300), (390, 300),
  (270, 190), (270, 410)); the "Building" labels fade (the diamond's links would cross them); «mesh» every pair links to
  every other and an amber tag "a full mesh" (desktop (480, 506); phone (270, 600)); «six» the six links pulse and the
  tag becomes "a full mesh: 6 links" (the mesh count from earlier: 4 × 3 ÷ 2); «climbs» the tag adds " · and growing";
  «core→core4» a core pair appears in the middle, the six links fade and each building gets two links to the core;
  «predictable» a ✓ and the tag "→ three tiers".

### 16 · spine-leaf — Spine and leaf (`fabric`, new; TierStack → Fabric)
Set from frame 1: TierStack at full with the `servers` variant (Building A's PC is "server 1", "server 2" sits under the
same access switch at desktop (334, 430) / phone (276, 470), the server under Building C is "server 3"; phone labels
two lines "server" / "1" at y 508 / 530, Block tags lowered to y 566, block outlines to y 578); building tags read
"Block A" and "Block C". The Fabric (2 spines, 4 leaves on racks, cables not drawn) is ready underneath at 0.
Phone positions for b0–b1: the users' arrow comes down a lane at x 140, left of Building A's outline, and turns into
server 1, tag "users" start-anchored (24, 300); the tiny "web" / "database" tags replace the second label line under
servers 1 and 3 ("server" / "web", "server" / "database"); the "1 switch" / "5 switches" pills and "1 vs 5" use the
bottom lane (270, 604 / 632). Lint these in the first capture (the phone reviewer's CHECK).

b0 SAY: "Inside a data center, traffic looks different. Most of it isn't users reaching servers; it's servers talking to other servers, like a web server asking a database. I'll show you why near the end of class. And the three-tier model handles that poorly."
- SHOW: «data» a tag "data center" (desktop right lane (690, 92); phone (270, 48)); «users» a down arrow from the top
  edge to server 1, tag "users"; «talking» sideways dashed arrows between server 1, server 2 and server 3; «web» server
  1 gets a tiny "web" tag and server 3 "database", and a dashed call runs between them; «end» a small "→ later" chip on
  the tag; «poorly» an amber tag "three-tier:" / "uneven paths" (desktop right lane y 116 / 140; phone bottom lane).

b1 SAY: "Two servers on the same access switch are one switch apart. Two in different blocks are five apart: access, distribution, core, distribution, access. So the delay between two servers depends on where each one happens to sit."
- SHOW: «same» the tags fade; server 1 → server 2 through their access switch highlights, pill "1 switch"; «different»
  server 1 and server 3 glow; «five» the five-switch path highlights, pill "5 switches"; «core» the core switch on the
  path pulses; «depends» the two pills sit side by side, amber "1 vs 5" (desktop right lane y 300; phone bottom lane).

b2 SAY: "Spine and leaf is built for server-to-server traffic, and it has just two layers. Leaf switches connect the servers, usually one or two at the top of each rack, so they're also called top-of-rack switches. Spine switches connect the leaves together."
- SHOW: «Spine» the TierStack dissolves into the Fabric (racks and their servers, leaves and spines at 35%); «two» the
  band labels "Spine" and "Leaf (ToR)" type; «Leaf#2→leafsw» the four leaves light; «top» each leaf settles on its
  rack's top, the racks glow; «top-of-rack» a tag "ToR = top-of-rack" (desktop centred (480, 500), under the racks;
  phone (270, 470)); «Spine#2→spinesw» the two spines light; «leaves» a faint pulse runs from the spines down toward the
  leaves (no cables yet).

b3 SAY: "Two strict rules. Every leaf connects to every spine. And leaves never connect to other leaves, and spines never connect to other spines."
- SHOW: «rules» the "ToR" tag fades and a "2 rules" pill appears (desktop end-anchored (920, 48); phone top lane);
  «connects» the eight cables draw leaf by leaf (leaf 1 to both spines, then leaf 2, …); «never» a dashed leaf 1–leaf 2
  line with a neutral ✕; «spines» a dashed spine–spine line with a neutral ✕.

b4 SAY: "Follow what those rules give you. A server on one leaf reaches a server on any other leaf the same way: up to a spine, then down to its leaf. Always leaf, spine, leaf: three switches, so every path is the same length, and the delay is predictable."
- SHOW: «Follow» the dashed ✕ lines and the rules pill fade; «server» a server in rack 1 glows; «other» a server in rack 4
  glows; «up» a packet climbs leaf 1 → spine 1; «down» it drops to leaf 4 and its server ✓; «Always» the path stays
  highlighted; «three» numbers 1–3 on its three switches and a pill "3 switches" (desktop above the path; phone one
  pill "3 switches · every path" at (270, 470)); «path» a second path, rack 2 → rack 3, highlights (desktop with its own
  "3 switches" pill); «predictable» the pills glow ✓. (The pills fade on b5's first cue, before b7 reuses the
  phone spot.)

b5 SAY: "The whole set of leaves and spines is called a fabric: it behaves like one big network. And these leaves and spines are switches that also route, like the multilayer switches in a campus."
- SHOW: «fabric» a dashed hull around spines and leaves, tag "fabric" (desktop end-anchored (920, 48); phone top lane);
  «network» the hull pulses; «route» a small "L3" badge pops on every leaf and spine; «multilayer» the badges pulse;
  «campus» a tiny distribution-pair glyph with a shield flashes beside the tag (the callback) and fades.

b6 SAY: "Routing gives every path a cost, based on its hops or its link speeds. Here, every path between two leaves crosses exactly one spine, so every path costs the same."
- SHOW: «cost» rack 1 → rack 4's path through spine 1 gets a "cost" tag; «hops» the tag reads "cost: hops"; «speeds» it
  reads "cost: hops or speed"; «exactly» the same pair's path through spine 2 highlights too (dashed style); «costs» both
  paths get "= cost" tags (desktop at the spines' tops, y 92; phone y 104).

b7 SAY: "Normally, routing picks the single cheapest path. Here there's a tie, so the switches use all the equal paths at once. That's ECMP: equal-cost multipath. Different conversations spread across different spines, and no link sits idle."
- SHOW: «cheapest» one path glows and the other dims; «tie» both glow, a "tie" tag between the cost tags; «once» packet
  trains run on both paths; «ECMP» a tag "ECMP" (replacing "fabric" in the tag lane); «multipath» it reads "ECMP:
  equal-cost multipath" (phone: the top lane keeps "ECMP" and the long form sits at (270, 470), under the racks);
  «spread» more conversations start between other racks, alternating spines; «idle» all eight cables carry moving
  dashes ✓.

b8 SAY: "And losing a spine just removes one of the paths. Power off a spine, and the traffic carries on through the other one."
- SHOW: «losing» spine 1 pulses; «removes» spine 1 goes `dead` (red ✕) and its four cables turn grey; «Power» the packet
  trains on spine 1's cables vanish; «carries» every train now runs through spine 2 ✓.

b9 PIN exam SAY: "On the exam: every leaf connects to every spine; leaves never connect to leaves, and spines never connect to spines. Server to server is always leaf, spine, leaf."

### 17 · loops — Why fabrics route (`loop-storm`, new; LoopTri, Fabric)
Set from frame 1: LoopTri, both triangles at 35%, titles hidden.
The G3 picture (b3–b5) has TWO leaves from its first frame, because one leaf on four spines has no loop at all:
desktop leaves (240, 400) and (720, 400), spines y 170 at x 240, 400, 560, 720; phone leaves (130, 500) and (410, 500),
spines y 240 at x 120, 220, 320, 420. Each leaf has four uplinks, one to every spine. The drawing is simplified with
the SME's ruling: under Spanning Tree each leaf's uplink to the root spine carries the leaf-to-leaf traffic; the other
six links are drawn blocked (in a real tree some of them forward to dead-end spines and still carry nothing useful).

b0 SAY: "Why do these fabrics route at layer three, between leaves and spines, instead of switching one big layer two network? Remember TTL from chapter one point two: every IP packet carries a counter, and each router lowers it by one, so a packet caught in a loop eventually dies."
- SHOW: «route» the router triangle brightens, title "routers (layer 3)"; «switching» the switch triangle brightens, title
  "switches (layer 2)"; «TTL» a packet chip "TTL 64" enters the router triangle; «counter» the chip's number pulses;
  «lowers» the packet circles the triangle, its TTL counting 64, 63, 62 (one per router); «loop» it speeds up: "… 3, 2,
  1"; «dies» "0": the chip fades with a "dropped: the loop dies" tag (desktop (710, 430); phone two lines (270, 478) /
  (270, 502) "dropped:" / "the loop dies", inside the router triangle where it is widest) and a ✓.

b1 SAY: "Ethernet frames have no TTL. Cable three switches in a triangle, and one broadcast frame can circle forever, both ways round. Every new broadcast adds more copies that never die, and within seconds the links are full. That's a broadcast storm."
- SHOW: «frames» a frame chip "no TTL" on the switch side; «triangle» the switch triangle's links pulse; «broadcast» the
  chip becomes "broadcast" and enters switch A; «circle» it circles the triangle; «both» it splits into two chips that
  circle in opposite directions and never stop; «new» new broadcast chips enter from each switch and join the loop, and
  the counter reads "frames: 2 → 6 → 20" (desktop (250, 430); phone (270, 184), where the triangle is 228 wide); «seconds»
  "frames: 10,000+" and the links turn red (a fault; at most 12 chips are drawn, the counter carries the rest);
  «storm» a red tag "broadcast storm".

b2 SAY: "The layer two protocol that prevents this is the Spanning Tree Protocol, STP. Same letters as shielded twisted pair from last chapter, but no relation. You'll meet it in chapter two point two. It works by blocking links, leaving them cabled but unused, until no loop remains."
- SHOW: «prevents» the storm freezes; «Spanning→stp» a tag "Spanning Tree Protocol (STP)" (desktop centred (250, 108),
  under the switch triangle's title; phone the top lane (270, 48)); «shielded» a second line "not the cable STP"
  (desktop (250, 470); phone (270, 326), between the two triangles); «relation» it pulses once; «chapter#2→ch22» it becomes "not the cable STP ·
  chapter 2.2"; «blocking→block» the B–C link gets a neutral ✕ and "blocked"; «cabled» that link stays drawn as dim
  dashes; «remains» the copies vanish and the links return to normal ✓.

b3 SAY: "So picture two leaves, each with four uplinks, one to each of the same four spines, running plain layer two with Spanning Tree. Leaf, spine, the other leaf, another spine, and back: that's a loop, many times over. How many of each leaf's four uplinks actually carry traffic?"
- SHOW: «leaves» both triangles fade and the two leaves draw at the bottom; «four» each leaf's four uplinks draw toward
  four spine slots; «spines» the four spines draw; «Spanning→stp3» a tag "plain layer 2 + Spanning Tree" (desktop
  (480, 470); phone (270, 580)); «Leaf→trace» an amber dashed highlight starts tracing leaf 1 → spine 1 → leaf 2 →
  spine 2 → back to leaf 1, timed to the spoken path; «loop→loop3» the traced loop glows once (amber: the loop Spanning Tree
  must break); «times» two more loop paths flash faintly and fade; «How» a pill "? of 4 carry traffic" (desktop
  end-anchored (920, 48); phone top lane).

b4 SAY: "Just one. Spanning Tree blocks the other three to stop the loops, so each leaf paid for four uplinks and uses a quarter of them. If you spotted that blocking means unused links, you've found the reason fabrics route."
- SHOW: «one» each leaf's uplink to spine 1 lights; «blocks» the other six uplinks get a neutral ✕ about 40 units down
  each link from its spine (no per-link words; on phones the two badges at each spine sit 31–37 units apart there) and one tag "3 blocked per leaf" (desktop (480, 500); phone (270, 612)); «stop» the traced loop
  flashes once and breaks at a blocked uplink; «four→four4» each leaf's four uplinks ring; «quarter» the pill becomes
  amber "1 of 4 used"; «spotted» a ✓ burst on the pill.

b5 SAY: "Route instead: routers don't flood broadcasts, they pick loop-free paths, and a TTL backs them up, so nothing needs blocking: all four uplinks carry traffic. And when servers in different racks still need to share one layer two network, a tunnel called VXLAN wraps that traffic and carries it across the routed fabric. For today, just know the name; chapter one point eight covers it."
- SHOW: «Route→routeall» the six ✕ become ✓, the "3 blocked per leaf" tag fades, and the Spanning Tree tag becomes
  "routed (layer 3)"; «flood» a broadcast
  chip stops at a leaf with a neutral ✕; «loop-free» each leaf's four paths highlight in turn; «TTL→ttl5» a small "TTL"
  chip rides each uplink; «four→four5» the pill becomes "4 of 4 used" ✓; «servers» the "routed" tag fades (the TTL chips
  carry it) and a server appears under each leaf (desktop at y 452; phone (130, 590) and (410, 590)); «share» a tag
  "same layer 2 network" between them (desktop (480, 492); phone (270, 636)); «tunnel» a dashed tube (np-1-3 `Tube`,
  dashed) runs from one server up over the spines and down to the other (phone apex at y ≥ 200, clear of its tag at
  y 170; the spines' tops are at y ≈ 226); «VXLAN» the tube's tag "VXLAN tunnel" (desktop
  (480, 96); phone (270, 170)); «fabric» a small packet rides the tube across; «name» the tag pulses; «eight» it adds
  " · chapter 1.8".

### 18 · fabric-math — Count the cables (`fabric-grow`, new; Fabric)
Set from frame 1: the Fabric with 2 spines and 4 leaves on racks, no cables, rack labels "rack 1 … 4" (phone: "1"–"4"
at y 446 inside the rack outlines). The cable counter holds only short forms ("? cables", "1 … 8", "4 × 2 = 8") at
desktop (900, 160) end-anchored (under the dock lane, right of the spines) and phone end-anchored (516, 84); the long
rule line "cables = leaves × spines" sits under the racks, desktop end-anchored (920, 506), out of the cable fan
(phone (516, 84), replacing the count). Growth tags "+2" / "+5" and the b3 ghost formula: desktop end-anchored
(920, 506) in turn; phone end-anchored (516, 108).

b0 SAY: "Now Riverside, the animal hospital that will store our X-rays. Its data center has four racks, a leaf on top of each, and two spines. How many cables between them?"
- SHOW: «Riverside» card 4's dock chip "Riverside · why spine and leaf?"; «X-rays» a small X-ray film glyph on rack 1;
  «four» the four racks and their leaves brighten; «two» the two spines brighten; «cables» the counter "? cables".

b1 SAY: "Every leaf to every spine: four leaves times two spines, eight cables. Each leaf has two uplinks, and each spine has four downlinks. So the rule is simply leaves times spines."
- SHOW: «Every» the cables draw one at a time (0.3 s apart) and the counter counts 1 … 8; «eight» it reads "4 × 2 = 8";
  «uplinks» leaf 1's two cables glow; «downlinks» spine 1's four cables glow; «rule» the rule line "cables = leaves ×
  spines" types (desktop under the racks; phone replacing the count).

b2 SAY: "Growing it is just as tidy. A fifth rack adds one leaf and two cables, one to each spine, and nothing else is touched. Need more bandwidth between racks? Add a spine, cabled to every leaf."
- SHOW: «Growing» the FourQs chip "How does it grow?" (desktop end-anchored (920, 48), the dock chip at the left; phone
  top lane, swapping); «fifth» the layout widens to five racks and rack 5 with its leaf slides in; «two→plus2» its two
  cables draw, tag "+2"; «touched» small ✓ on the other four leaves; «bandwidth» the cables pulse; «Add» a third spine
  slides in (3-spine layout); «every→plus5» its five cables draw, tag "+5".

b3 SAY: "The exam loves this one, and the trap is reaching for the mesh formula. Leaves never link to leaves, so it's just multiplication: six leaves and three spines need six times three, eighteen links."
- SHOW: «exam» the racks fade and the layout becomes 6 leaves × 3 spines with no cables; «trap» the rule line dims;
  «formula» a ghost "n × (n − 1) ÷ 2" with a neutral ✕ takes its place; «never» a dashed leaf–leaf line with a neutral ✕
  flashes; «multiplication» the ghost fades and the rule line returns; «six» the six leaves pulse; «three» the three
  spines pulse; «eighteen» eighteen cables draw in ≤ 1.2 s and the counter reads "6 × 3 = 18".

b4 SAY: "So Dana's question has an answer. Riverside chose spine and leaf because its traffic is mostly servers talking to servers, and every one of those paths is equally short and spread across every spine."
- SHOW: «answer» the fabric returns to Riverside's 4 × 2 with its racks; «servers» packet trains run between racks;
  «paths» each path shows "3 switches"; «spread» the trains alternate between the two spines; «every#2→done» the dock
  chip becomes "Riverside ✓ · equal paths" (chime `done`).

b5 SAY: "In Lab nineteen, you'll build a small model of it: two spines and two leaves, played by routers, since Packet Tracer has no data-center switches. You'll trace leaf, spine, leaf, then power off a spine and watch the traffic keep flowing."
- SHOW: «nineteen» the counter and the rule line fade and the LabStrip "Lab 19 · a two-spine, two-leaf fabric" draws
  (desktop y 456–520 with the racks fading so the strip has the band; phone y 570–640); «two→small» the fabric shrinks
  to 2 spines and 2 leaves (desktop leaves at x 380 and 620; phone x 190 and 350); «routers» the strip's sub "new file ·
  routers play the switches"; «trace» a path leaf → spine → leaf highlights; «power» one spine goes `dead` (red ✕);
  «flowing» the path moves to the other spine ✓.

### 19 · flows — North-south and east-west (`flow-compass`, new; FlowView, BrightMap)
Set from frame 1: FlowView with the data-center outline and the five servers at 35% (desktop y 390: login 160, cache
320, **web 480**, app 640, database 800, labels below at y 445; phone row 1 y 360: **web 270**, app 430; row 2 y 530:
login 110, cache 270, database 430), so the north-south arrow at x 480 (phone 270) lands ON the web server; no compass,
cloud, firewall or arrows yet.

b0 SAY: "Last idea: which way traffic flows. Network diagrams are traditionally drawn like a map, with the internet at the top, the north, and the servers side by side along the bottom, east and west."
- SHOW: «flows» the servers pulse once; «map» the compass draws (cross only); «internet» the cloud and the edge firewall
  draw at the top (desktop label "internet" start-anchored (544, 81), clear of the cloud's edge); «north» the compass's N
  lights; «servers» the server row brightens; «east» E lights; «west» W lights.

b1 SAY: "Traffic going in or out of the network runs up and down the page: that's north-south. Traffic between servers inside runs sideways: east-west."
- SHOW: «out» a solid vertical double arrow runs from the cloud through the firewall to the web server; «north-south» its
  tag "north-south" (desktop start-anchored (500, 300); phone (290, 300)); «between» dashed arcs run between neighbouring
  servers (desktop above the row, peaking at y ≥ 340; phone web ↔ app and along row 2); «east-west» their tag "east-west" (desktop (720,
  322), above the web → app → database arcs; phone start-anchored (36, 420)).

b2 SAY: "Where you draw the boundary matters. North-south means crossing the edge of whatever you're looking at. In a data center, users reaching a server are north-south, even if they work for the same company, because they're outside the data center."
- SHOW: «boundary» the data-center outline glows; «crossing» the point where the vertical arrow crosses the outline
  rings; «data» the outline's tag "data center" types; «users» two users appear top-left with an arrow down through the
  firewall to the web server; «north-south#2→ns2» that arrow is solid and tagged "north-south"; «company» a tag "same
  company" on the users (desktop two lines start-anchored (60, 168) / (60, 192), "same company," / "outside the data
  center", under the users' arrow and above the outline; phone: three lines start-anchored (36, 290 / 314 / 338), "same company," / "outside the" /
  "data center", built on this cue and the next); «outside» it becomes "same company, outside the data center".

b3 SAY: "Look at a whole office instead, and a staff PC reaching a server down the hall stays inside: east-west. The exam usually means the data-center view: user to server is north-south, server to server is east-west."
- SHOW: «office» the b2 tags fade and the outline grows to include the users (tag "office"); «hall» the users' arrow
  becomes dashed and sideways-styled (it no longer crosses the outline); «inside» its tag becomes "east-west"; «exam»
  the outline shrinks back to the data center (tag "data center"); «user» the vertical arrow glows with "user → server:
  north-south" (desktop start-anchored (500, 296); phone two lines start-anchored (290, 300) / (290, 324));
  «east-west#2→ew2» the arcs glow with "server → server: east-west" (desktop end-anchored (850, 326), inside the outline;
  phone two lines start-anchored (36, 420) / (36, 444)).

b4 SAY: "Why does it matter? Years ago, most data-center traffic was north-south: a user asked a server for something, and it answered. Today, one request can set off dozens of server-to-server calls: the web server asks an application server, which asks a database, a cache, and a login service."
- SHOW: «Years» the arcs, their tags and b3's two labels fade (b4's higher arcs pass over web); a "years ago" tag (desktop (96, 290); phone (36, 290)); one request arrow
  down to the web server; «asked» it pulses; «answered» a reply arrow goes up; «Today» the tag becomes "today"; a request
  arrives at web; «dozens» a call counter starts (desktop end-anchored (920, 270); phone end-anchored (500, 290)) and
  ticks with the arcs, reaching 24 on the last one; «web» a dashed arc web → app (its right neighbour); «database» app →
  database (desktop its right neighbour; phone straight down); «cache» app → cache (desktop a higher arc over web, y 310;
  phone a diagonal); «login» app → login (desktop the highest arc, y 290; phone a long diagonal above cache).

b5 SAY: "So in most modern data centers, east-west traffic far outweighs north-south. That's exactly the traffic spine and leaf is built for: short, equal paths between any two servers."
- SHOW: «outweighs» a balance glyph appears (desktop (240, 300), left of the arrow; phone (110, 420)) and tips: the
  "east-west" pan down; «spine» a spine-leaf glyph grows under the server row with the tag "spine and leaf" (desktop
  glyph (440, 485), tag start-anchored (470, 492); phone glyph (180, 622), tag start-anchored (204, 628)); «equal» a ✓
  beside it.

b6 SAY: "And Brightwater's own traffic. The clinic reaching the internet crosses the clinic's edge, and customers reaching the booking site cross the edge of its cloud network: both north-south. KennelPC opening a patient record, and R1 sending its logs to the records server, stay inside the clinic: east-west."
- SHOW: «Brightwater's» the FlowView dissolves into the BrightMap; BackupISP, the cable modem and their links are at 0
  (not part of these flows), the annex outline is at 0, WebHost stays at full; «clinic» the T boundary draws (the same
  shape as shape b0: desktop x 120–920, y 280–512 plus the R1 tab x 430–580, y 190–280; phone x 24–514, y 304–650 plus
  the tab x 236–350, y 204–304), tag "inside the clinic" (desktop start-anchored (128, 304); phone `pLeft` line 1 at
  x 36, "the clinic"); WebHost, ISP and the Cloud sit outside it; «internet→inet6» a solid arrow FrontDesk → SW1 → R1 →
  ISP → WebHost (Lab 17's "FrontDesk loading WebHost's site"), drawn in a lane 12 units LEFT of the R1–SW1 link, and
  «edge» the point where it crosses the boundary rings; «customers» a customer icon (np-1-3 `Person`; desktop (690, 60), label
  "customer" end-anchored (668, 66); phone (500, 200)); «booking» the Cloud's label becomes "booking site"; «cloud» the Cloud gets its own dashed outline
  (desktop x 744–912, y 62–168, tag "cloud VPC" start-anchored (750, 192); phone x 364–514, y 66–152, tag centred (420,
  172)): the edge of its cloud network; «network» a solid arrow from the customer into the cloud, ringed where it
  crosses the VPC outline (the customer flow never touches the clinic's boundary); «north-south→ns6» a legend row "—— north-south: crosses the edge" (desktop start-anchored (66, 110),
  with a solid sample line, in the free area BackupISP left; phone the top lane, "— north-south"); «KennelPC» the two
  north-south arrows dim to 40% and a dashed arrow runs KennelPC → AnnexSW → ClinicFiber → SW1 → Records; «logs» a
  dashed arrow R1 → SW1 → Records in a lane 12 units RIGHT of the R1–SW1 link (never on the north-south arrow's line);
  «inside→in6» the boundary pulses, with no ring (nothing crosses it); «east-west→ew6» a second legend row "- - east-west:
  stays inside" (desktop (66, 140); phone the top lane adds "- - east-west"). Checked by script, desktop and phone.

b7 SAY: "They run down the page here, but they never leave the clinic, and that's what counts: inside or outside, not up or down. You'll sort these same flows in Lab seventeen."
- SHOW: «page» the R1 → Records arrow pulses and an amber chip "↓ ≠ south" appears beside it (desktop start-anchored
  (502, 304), 10 units right of the east-west lane, under the boundary's top edge and above SW1; phone `pLeft` line 2); «leave» the boundary pulses; «counts» both legend rows
  glow; «outside→out7» the two north-south crossing rings flash; «down#2→updown» the east-west pair pulses once; «seventeen»
  a chip "Lab 17 · sort the clinic’s flows" (desktop start-anchored (40, 48), clear of the customer; phone: the legend
  steps out of the top lane for it).

### 20 · microseg — Microsegmentation (`microseg`, new; FlowView)
Set from frame 1: FlowView with the four microseg servers, the firewall and the cloud; outline tag "data center". This
is a generic company's data center, not Brightwater's (b1 says so), so nothing here crosses the clinic edge flows b6
just drew. Desktop servers y 390: backups 160, file server 320, **web 480**, database 660, each inside a fence ± 70
(90–230 / 250–390 / 410–550 / 590–730, y 336–462; fences hidden until b3) with its label inside at y 445 ("file
server" fits at 0.60). Phone: file server (100, 366), web (270, 366) under the arrow, database (440, 366), fences ± 62,
y 318–446, labels inside ("file" / "server" at y 410 / 434, "web" and "database" at y 422); backups (270, 550), fence
x 208–332, y 498–622, label (270, 602). (Checked by script, l16p/frames3.py.)

b0 SAY: "It matters for security too. The firewall at the network's edge, from chapter one point two, is a north-south control: it sees traffic crossing the edge."
- SHOW: «security» a small lock glyph on the outline's tag; «firewall» the firewall glows; «north-south» packets run down
  the vertical arrow through the firewall to the web server; «crossing» each one gets an eye glyph and
  "inspected" as it passes ✓.

b1 SAY: "Now picture a company's data center, and an attacker breaks into its web server through a software bug. Everything they do next, moving from server to server, is east-west, and the edge firewall normally never sees it."
- SHOW: «attacker» a person icon (np-1-3 `Person`) with the tag "attacker" slides DOWN the north-south arrow from beside
  the cloud; the firewall's label briefly reads "allowed: web request" (phone "allowed: web"; eye ✓: the break-in uses a
  door the edge allows); it perches at the web server (desktop (520, 318), tag start-anchored (544, 324); phone (300,
  290), tag start-anchored (318, 278), above the fences that draw in b3); «web→websrv» the server pulses; «bug» it turns red: "compromised" (a fault); «next» red dashed arrows start
  sideways from it; «east-west» their tag "east-west" (phone (270, 470), between the rows); «never» the firewall's eye gets a neutral tag
  "doesn't see it".

b2 SAY: "Without more rules, the web server can reach every other server: its own database, which it needs, but also the file server and the backups. So the attacker moves on to those."
- SHOW: «Without» the arrows grow; «every» they reach every other server; «database» the database pulses (neutral: the
  call the web server needs); «file» the file server turns red; «backups» backups turns red; «moves» the red arrows to the file
  server and backups thicken.

b3 SAY: "With microsegmentation, rules around each group of servers say the web server may reach the database only on its database port, and nothing else. The attacker's attempts to reach the file server and the backups are dropped and logged."
- SHOW: «microsegmentation» time rewinds: the file server and backups return to normal (the web server stays red), the
  b1 "east-west" tag fades, and dashed fences draw around each server, tag "microsegmentation" (desktop end-anchored (920, 48); phone (270, 48)); «rules» a
  small gate glyph on each fence; «group» the fences pulse; «database→dbport» a web → database arrow passes its fence with a ✓
  and a tag "database port only" (desktop centred (660, 492), under the database fence; phone end-anchored (502, 470)); «nothing» the other arrows from the web server turn grey; «attempts» new dashed arrows
  in `--text-primary` (not red: these are attempts the system is about to stop) try the file server and backups (desktop: the one to backups arcs over the file-server fence, peaking at y ≤ 320, and
  ends at the backups fence's top gate); «dropped» they stop at the fences with a neutral ✕; «logged» ONE shared line
  "denied · logged ×2" (desktop centred (240, 492), under the two fences; phone start-anchored (38, 470), between the
  rows).

b4 SAY: "In the cloud, you've already seen this: the security groups from chapter one point three, one around the web servers and one around the database, each allowing only what's needed."
- SHOW: «cloud» the outline's tag becomes "cloud VPC"; «security→sg» badge readers (np-1-3 `BadgeReader`) on the web and
  database fences, tag "security groups (1.3)" (desktop centred (480, 506); phone (270, 642), under the backups fence); «web» the web fence glows; «database→dbfence» the database fence glows;
  «needed» a ✓.

b5 PIN exam SAY: "On the exam: north-south crosses the edge, and edge firewalls see it. East-west stays inside, and filtering it between servers is called microsegmentation."

### 21 · final — Dana's whiteboard, done (`shape-final`, new; Whiteboard, FourQs, Ladder)
Set from frame 1: the Whiteboard with its four cards (no ticks), as in the open; the right panel empty.

b0 SAY: "Let's close the loop on Dana's whiteboard. Saturday's outage: SW1 is the center of a star, a single point of failure, so it got a spare and a UPS."
- SHOW: «loop» the four cards pulse in turn; «outage» card 1 highlights; «star» its answer line 1 "star: SW1 = SPOF"
  types; «spare» line 2 "→ spare + UPS"; «UPS» card 1's red sub turns `--text-secondary` and its ✓ lands.

b1 SAY: "The contractor's map: two stars, point-to-point links, a hub and spoke around the provider, and a tunnel. A hybrid, with its single points of failure marked."
- SHOW: «map» card 2 highlights and its photo and "last year" tag fade (before any answer types: answer line 1 runs
  where the photo sits on phones); «stars» answer line 1 starts "stars"; «point-to-point» it continues ", links";
  «hub» it ends ", a hub" ("stars, links, a hub"); «hybrid» line 2 "hybrid, SPOFs found"; «marked» the ✓ lands.

b2 SAY: "The merger: a full mesh of three links, so North and South no longer hairpin through HQ, and they survive HQ going down."
- SHOW: «merger» card 3 highlights and its second sub line "2 links or 3?" fades (the question is being answered; it
  would sit under answer line 1); «three» answer line 1 "full mesh: 3 links"; «hairpin» a tiny hairpin glyph with a
  neutral ✕ beside the line; «survive» line 2 "survives HQ down" and the ✓ lands.

b3 SAY: "And Riverside: spine and leaf, because its traffic is east-west, and every path between racks is leaf, spine, leaf, spread across every spine."
- SHOW: «Riverside» card 4 highlights and its X-ray film and rack glyphs fade (the answers type where they sit);
  «east-west» answer line 2 "built for east-west"; «path» line 1 "equal paths, ECMP"; «spread→done» the ✓ lands and all
  four cards pulse together (chime `done`).

b4 SAY: "Every shape answered the same four questions: what breaks, what it costs, how it grows, and how you troubleshoot it."
- SHOW: «questions» the FourQs rows unfold (desktop the right panel, rows y 170–368; phone under the board, rows y
  456–588); «breaks» row 1 gets a ✓; «costs» row 2 ✓; «grows» row 3 ✓; «troubleshoot» row 4 ✓.

b5 SAY: "Now the chapter in one breath. One center: star. Branches through a hub: hub and spoke. Two ends: point to point. Every pair linked: full mesh. A mix of shapes: hybrid."
- SHOW: «breath» FourQs `fold`: "4 questions ✓" (desktop (780, 104); phone (270, 420)) and the Ladder heading "The
  chapter in one breath" (desktop (628, 140); phone: the fold line gives way to the heading at (34, 418)); rows light with
  their glyphs on their words: «center» "star"; «Branches» "hub and spoke"; «ends» "point to point"; «pair» "full
  mesh"; «mix» "hybrid".

b6 SAY: "A big campus: three tiers. One building: collapsed core. Heavy server-to-server traffic: spine and leaf. Traffic crossing the edge: north-south. Staying inside: east-west."
- SHOW: «campus» "three-tier"; «building» "collapsed core"; «server-to-server» "spine and leaf"; «edge» "north-south";
  «inside» "east-west" (ten rows; phone: the second column).

b7 SAY: "And watch for two traps. Two leaves cabled straight to each other for capacity break the design: capacity comes from adding spines. And access lists on the core are the wrong layer: policy belongs at distribution, so the core stays fast."
- SHOW: «traps» the board, finished, fades to 0 and two small sketches take its place while the Ladder stays at full
  (the recap the learner is still reading): desktop trap 1 x 60–580, y 90–270, trap 2 x 60–580, y 290–480; phone trap 1
  y 100–240, trap 2 y 260–390 above the ladder; «leaves» trap 1: two leaves under two spines with a direct leaf–leaf
  link; «break» an amber ✕ on that link, tag "breaks spine and leaf"; «spines» the link fades and a third spine slides
  in, ✓ "add a spine"; «access» trap 2: a core switch wearing a policy shield; «wrong» an amber ✕ on the shield, tag
  "wrong layer"; «distribution» the shield slides down onto a distribution switch, ✓; «fast» the core switch gets a speed
  streak ✓.

### 22 · homework — Homework (`class-plan` homework)
rowCues: ['p', 'l17', 'l18', 'l19', 'quiz', 'next']; previewRows: true; pagesDesc: [['Day 1: pages 1–5', 'day1'],
['Day 2: pages 6–10', 'day2']]; lineCues: { l17: { desc: 'd17', opens: 'o17' }, l18: { desc: 'd18', opens: 'o18' },
l19: { desc: 'd19', opens: 'o19' } }; labDesc (homework only, so each lab row carries its day): {
'ch1-6-draw-the-map': 'Day 2 · Map it with CDP', 'ch1-6-three-clinics': 'Day 3 · Hub-and-spoke vs mesh',
'ch1-6-spine-and-leaf': 'Day 3 · Build a small fabric' }; descAppend (a LIST per row, Component change 4): { l17: { d:
[['(Lab 16 · Reading the Nameplates)', 'sixteen', 0], ['saves brightwater-1-6-map.pkt → 1.7', 'keepmap', 1]] }, l18: {
d: [['saves brightwater-1-6-branches.pkt → 1.7', 'branches', 1]], p: [['· keep the save', 'branches', 1]] } } (desktop
lab rows have one description line, so index 1 types right-aligned under the row's right-hand text; on phones Lab 17's
second line is "opens brightwater-1-5-survey.pkt", 32 characters, so it gets no append and the narration plus the row
pulse carry it); rowPulse: { keep: 'l17', today: 'l18' }; rowGlyphs: { l17: [['cdp-ring', 'cdp'], ['star-topo',
'shape'], ['ns', 'flows']] }; sub: { d: 'Before the next chapter · about 4 hours over 3 days', p: 'About 4 hours · 3 days' },
subCue: 'days'; rowDesc: { quiz: { d: 'Day 3 · covers every page', p: ['Day 3 · covers every page', '80% finishes the
chapter'] }, next: { d: 'IPv4 Addressing and Subnetting', p: 'IPv4 addressing and subnetting' } }.
Desktop lab rows read "Day 2 · Map it with CDP" on the left and "~40 min · opens brightwater-1-5-survey.pkt" on the
right; Labs 18 and 19 read "~55 min · new empty file" / "~60 min · new empty file". Phone lab rows: "~40 min · Day 2 ·
Map it with CDP" (31 characters) / "opens brightwater-1-5-survey.pkt"; "~55 min · Day 3 · Hub-and-spoke vs mesh" (38) /
"new empty file · keep the save"; "~60 min · Day 3 · Build a small fabric" (37) / "new empty file". Six rows: desktop
rh = 66; phone 6 × 80 = 480 ≤ 522.
The homework is about four hours, in three days, and every lab comes after the pages it needs: Day 1 = pages 1–5 (the
shapes, ≈ 40 min); Day 2 = pages 6–10 (≈ 40 min), then Lab 17 (40 min), whose last steps use page 7 (three floors) and
page 9 (traffic flows); Day 3 = Lab 18 (55 min, pages 2–4), Lab 19 (60 min, pages 8–9) and the quiz (≈ 20 min).
≈ 255 min in all.

b0 SAY: "That's today's class. Your homework is about four hours, so spread it over three days. Day one: read pages one to five, the shapes."
- SHOW: «class» the rows' frame (all rows at 35%); «homework→p» the pages row lights; «three→days» the sub "about 4
  hours over 3 days" pulses; «five→day1» the pages description types "Day 1: pages 1–5"; «shapes» it pulses.

b1 SAY: "Day two: read pages six to ten, then do Lab seventeen, Draw the Map, about forty minutes. It opens the file you saved at the end of Lab sixteen, Reading the Nameplates; if you don't have it, do that lab first."
- SHOW: «ten→day2» the pages description adds " · Day 2: pages 6–10"; «seventeen→l17» the Lab 17 row lights;
  «minutes→d17» its "~40 min · Day 2 · Map it with CDP" types (desktop: "Day 2 · Map it with CDP" left and "~40 min"
  right); «opens→o17» its "opens brightwater-1-5-survey.pkt" types; «sixteen» (desktop) "(Lab 16" types after it;
  «Nameplates» "· Reading the Nameplates)" completes it; «first» the Lab 17 row pulses.

b2 SAY: "You'll let CDP draw the clinic's map, name every shape on it, and sort its traffic flows. Day three: Lab eighteen, Three Clinics, about fifty-five minutes, in a new empty file: hub and spoke, then a full mesh."
- SHOW: «CDP» a small CDP ring glyph pops on the Lab 17 row's right end; «shape» a star-topo glyph beside it; «flows» a
  north-south arrow glyph beside that; «eighteen→l18» the Lab 18 row lights; «fifty-five→d18» "~55 min · Day 3 ·
  Hub-and-spoke vs mesh" types; «empty→o18» "new empty file" types; «mesh» the row pulses.

b3 SAY: "Then Lab nineteen, Spine and Leaf, about an hour, in another new file, where you build Riverside's fabric. Then take the chapter quiz."
- SHOW: «nineteen→l19» the Lab 19 row lights; «hour→d19» "~60 min · Day 3 · Build a small fabric" types; «another→o19»
  "new empty file" types; «Riverside's» the row pulses; «quiz» the quiz row lights and its "Day 3 · covers every page"
  types.

b4 SAY: "Keep the files these labs save: chapter one point seven's labs open the map from Lab seventeen and the branches from Lab eighteen. Every row in the homework list under this video opens its steps."
- SHOW: «Keep» the Lab 17 row pulses; «save→today» the Lab 18 row pulses; «map→keepmap» Lab 17's "saves
  brightwater-1-6-map.pkt → 1.7" types (desktop); «branches» Lab 18's "saves brightwater-1-6-branches.pkt → 1.7" types
  (phone: "· keep the save" after "new empty file"); «row→hwrow» every row pulses once in turn; «steps→hwsteps» the Lab 17
  row glows.

b5 SAY: "Score eighty percent, and chapter one point six is done. Next class is chapter one point seven: what all those /30s in today's labs really mean. IPv4 addressing and subnetting. I'll see you there."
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
- **Homework:** pages 1–10 ("Day 1: pages 1–5 · Day 2: pages 6–10") → Lab 17 (~40 min, Day 2, opens
  brightwater-1-5-survey.pkt, the file Lab 16 "Reading the Nameplates" saved; saves brightwater-1-6-map.pkt, which
  chapter 1.7's Lab 20 opens) → Lab 18 (~55 min, Day 3, new empty file; saves brightwater-1-6-branches.pkt, which Lab 22
  opens) → Lab 19 (~60 min, Day 3, new empty file) → quiz (80%, "Day 3 · covers every page") → Next class: chapter 1.7
  "IPv4 Addressing and Subnetting". The sub reads "Before the next chapter · about 4 hours over 3 days" (phone "About 4
  hours · 3 days"). Day 1 ≈ 40 min (pages 1–5), Day 2 ≈ 80 (pages 6–10 + Lab 17), Day 3 ≈ 135 (Labs 18 and 19 + the
  quiz); total ≈ 255 min, spoken as "about four hours". Same split as 1.5 (Day 2 = the second half of the pages, then
  the lab that needs them).
- Lab pointers inside class (each one short; the lab explains its own output): Lab 17 at cdp b6 (let CDP draw the map,
  then name every shape; desktop LabStrip with the desk row faded, phone top-lane chip), cdp b7 (spoken: "in that lab
  you'll switch it off on both"), hybrid b3 ("you'll find the rest in Lab seventeen": a top-lane chip "Lab 17 · mark
  every SPOF") and flows b7 ("You'll sort these same flows in Lab seventeen": a top-lane chip); Lab 18 at clinics b5
  (both designs, watch the trace change; LabStrip); Lab 19 at fabric-math b5 (two spines and two leaves played by
  routers; trace; power off a spine; LabStrip). One Packet Tracer caveat is spoken in class, because it stops the lab
  from contradicting the video: fabric-math b5 "played by routers, since Packet Tracer has no data-center switches"
  (Lab 19's briefing). Everything else (hostnames before CDP, holdtime and Fast Forward Time, the /30 address plan,
  static routes, saving before powering off) is left to the labs.

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** clinics b6 → b7: "A company wants a full mesh between six regional offices. How many links? Work it out before
  I do." → "Six times five is thirty, divided by two: fifteen. If you remembered to halve it, you dodged the trap answer,
  thirty." (chapter drill; quiz Q1 uses the same formula with 8 → 28)
- **G2** tier-walk b3 → b4: "One of Building A's two distribution switches dies. What happens to the nurse's file?
  Think about what every access switch has two of." → "Barely a blip… If you went straight to the two uplinks, that's
  the habit: look for the spare path before you predict an outage." (quiz Q20). Not spoiled: tiers b6's road closure
  stays in the road picture, and no distribution switch fails on the TierStack before tier-walk b3.
- **G3** loops b3 → b4: "So picture two leaves, each with four uplinks, one to each of the same four spines, running
  plain layer two with Spanning Tree… How many of each leaf's four uplinks actually carry traffic?" → "Just one… If you
  spotted that blocking means unused links, you've found the reason fabrics route." (quiz Q9). The loop is drawn and
  traced before the question (v1's one-leaf picture had no loop).
- The three praise lines are worded differently (the trap avoided, the habit named, the reason found).
- Check-ins before big steps: shape b0 ("two words you'll hear all day"), mesh b1 ("Let's count"), tiers b1 ("Start at
  the bottom"), tier-walk b0 ("Let's follow one packet"), tier-walk b3 ("Now break something"), spine-leaf b4 ("Follow
  what those rules give you"). The half-time point is spoken in tiers b0 ("We're about halfway through today's class.
  The basic shapes are behind you… If the shapes felt like a lot, that's normal: the designs just reuse them"), at ≈ 48%
  of the words (script: see "Motion plan check").
- Teacher voice: first-person lines to one learner: map b0 ("I'll draw every shape, and then break it"), open b6 ("I'll
  ask them again"), star b1 ("Now our four questions"), clinics b6 ("Here's one for you… before I do"), mesh b3 ("To
  memorize it"), star b4 ("One word of caution"), cdp b7 ("One habit to take with you"), spine-leaf b0 ("I'll show you
  why near the end of class"), tier-walk b4 ("that's the habit"), homework b5 ("I'll see you there"). The mix-up and the
  wrong instinct are named first: cdp b4 (whose port is whose), star b4 (the word "hub"), hub-spoke b5 and tiers b6
  (where each analogy breaks), shape b4 (cabled vs travels), hybrid b6 (mix vs one clear shape), loops b0 (why not one
  big layer 2 network), loops b2 (STP is not the shielded cable), fabric-math b3 (reaching for the mesh formula), flows
  b7 (down the page ≠ south), final b7 (the two traps).
- What to memorize, said with the number or rule: mesh b3 ("To memorize it: everyone times everyone else, then halve
  it") and the pin b7; fabric-math b1 ("the rule is simply leaves times spines"); the exam pins (shape b4, hub-spoke b6,
  tiers b7, spine-leaf b9, microseg b5). What can wait, said aloud: cdp b1 ("Good to know, but the command matters more
  than the timers"), loops b5 ("For today, just know the name; chapter one point eight covers it"), p2p b4 ("Chapter one
  point seven shows the math"), p2p b5 ("R1 only learns to use it in chapter two point one").
- The four questions are SPOKEN where the first two shapes answer them (star b1 grow + troubleshoot, star b2 breaks,
  hub-spoke b2 cost + breaks), then called back as chips where a shape answers one (p2p b3 troubleshoot, p2p b5 breaks,
  mesh b1 cost, tier-walk b8 troubleshoot, fabric-math b2 grow), and final b4 names all four, each ticking on its word.
- The cold open's question is the story hook, not a think-moment: open b5 names the idea and star b2–b3 answers it on the
  diagram.
- Rhetorical questions answered in the same beat (not guesses): star b1 ("How does a star grow? Easily"), star b2 ("And
  what breaks?"), hub-spoke b2 ("What does it cost? Very little"), hub-spoke b3 ("Why does the long way matter… ?"),
  p2p b3 ("Why use it?"), tier-walk b7 ("why does policy sit at distribution… ?"), collapsed b4 ("When do you outgrow
  it?"), loops b0 ("Why do these fabrics route… ?"), flows b4 ("Why does it matter?").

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
| Scenes that turned back into text slides (1.5 round 1: two compare beats built as text columns) | Every compare is a picture: physical vs logical is the same map with a path and a tunnel (shape b2), star vs hub-and-spoke is the same shape scaled up (hub-spoke b0), three-tier vs spine-and-leaf is "1 switch vs 5" drawn as paths on the TierStack (spine-leaf b1), L2 vs L3 is two triangles side by side (loops b0–b1), STP vs routed is two leaves' uplinks blocked then lit, with the loop traced on the drawing (loops b3–b5). The only text-led beats are the six narrated exam pins |
| 16 s empty boxes / placeholders | Empty things appear only for a beat and are filled on the next cue: the four FourQs slots (open b5: filled within one sentence), the three dashed card outlines (open b3 → b4), the "? links" pill (clinics b6 → b7, the next beat), the "? cables" pill (fabric-math b0 → b1), the "? of 4" pill (loops b3 → b4), the dashed "no backup" slot (star b2 → b3) |
| A payoff delivered as a typed text card | Every payoff is applied on the drawing: the spare and the UPS beside SW1 and SW1's ✕ turning ✓ (star b3); the third link drawn between North and South, the trace changing in the card, HQ off and North still talking (clinics b3–b4); every shape and its SPOFs named on the clinic's own map (hybrid b1–b3); Riverside's cables counted on the fabric (fabric-math b1); the fences stopping the attacker (microseg b3); the whiteboard answers are two short lines per card |
| A picture that contradicts the narration | Checked beat by beat: the star's devices go dark only when SW1 fails (never before "Saturday"); the hairpin is Branch 1 → HQ → Branch 2, a real V (v1's Branch 1 → Branch 3 was a straight line through HQ), and the dashed direct link along the top is the V's missing side; "five switches" are numbered on the five switches of the path; the north-south arrow lands on the web server (the servers were reordered); the "east-west" Brightwater flows (KennelPC → Records, R1 → Records) are drawn inside the boundary, dashed, in their own lane, and the narration names the trap ("They run down the page here, but they never leave the clinic", flows b7); the boundary keeps WebHost and the modem outside and the booking site gets its own cloud VPC outline; the backup line never shows traffic (R1 has no route through it until 2.1); the loop the STP guess is about is drawn (two leaves); the full mesh of three in the pet chain is drawn among the head office and the two data centers only, the DC–DC fiber being one of its links |
| Analogies as text tables | The airline analogy is drawn on the hub-and-spoke sites (airports, a plane changing at the hub, a snowstorm), and where it breaks is drawn too (a direct link added); the roads analogy is three glyphs on the tier bands (streets, main road with lights, highway with a car), and where it breaks (doubled roads) is the pairs glowing while a closed main road detours inside the road picture (so the tier-walk guess isn't answered early) |
| Labels on panel borders, chips over device labels, paths through labels | Every shared drawing has named label lanes and tag slots (BrightMap `left`, `wanL`, `wanM`, `isp`, `tun`, `fib`, `annexTag`, `edge`, `top`, phone `pLeft`; TierStack's band lane and right note lane with the ≤ 21-character rule; Fabric's band labels, counter and rule line out of the cable fan; FlowView's label positions); the BrightMap and the star ring were checked by script on both layouts (text against links, icons, outlines and the margin, at 0.56 and 0.60 em per character), and v2 applies every collision the motion and phone reviewers measured |
| Success shown in red (1.5 round 2) | Red is listed exhaustively in Conventions (faults only); "the loop dies" in loops b0 is a ✓, not red; the attempts stopped at the fences are drawn in `--text-primary` with a neutral ✕; the SPOF tags on things that haven't failed are amber; the road closure is amber, not neutral |
| Rulers out of proportion / "not to scale" | The mesh growth is drawn as real node counts (5, 10, 20 dots with their real link counts), not as bars; the 1-vs-5 switch comparison is drawn as two real paths |
| A ★ with no legend, or a symbol that later means something else | Two ★, each with its meaning in its own words ("★ draw it, then break it", map b0; "★ everyone × everyone else, ÷ 2", the memorize tag, mesh b3); ✓ always means "works / done", ✕ red = fault, ✕ neutral = blocked or wrong by design, amber = changes or a SPOF that hasn't failed |
| Text scaled below the floor | Never scale text (Conventions); the mesh ring and the fabric re-lay out instead of shrinking, and the 10- and 20-node rings carry no labels |
| No Brightwater example | Every idea has one: topology and SPOF (the Saturday outage), physical vs logical (the VPN tunnel), CDP (SW1 → R1 → ISP), star (SW1), point to point (R1–ISP, the annex fiber), mesh (the merger), hybrid (the clinic map), three-tier vs collapsed core (Brightwater's three floors, collapsed b2), spine and leaf (Riverside, where Brightwater's X-rays will live), flows (Brightwater's own flows, microseg b5); the three-tier walk uses the chapter's nurse in Building A and the hub-and-spoke uses generic branches, each with a Brightwater second example (clinics) |
| A term told two different ways (1.5: "lanes") | "Hub" is told once as "the device in the middle" and the layer 1 hub is shown only to set it aside (star b4); "core" is the core LAYER everywhere ("core routers" in mesh b4 = routers at the core of a big network, consistent); "path cost" is defined once (spine-leaf b6) after the leaves and spines are said to route (b5); "link" always means a cable or circuit between two devices; "uplink" is defined in tiers b1 and used in tiers b2, tier-walk b1–b4, fabric-math b1, loops b3–b5; "STP" is said once as the Spanning Tree Protocol with "no relation to the shielded cable from last chapter" (1.5's STP) |
| A number written two ways on one screen (1.5: GEO delay) | Each number appears once per screen: "4 × 3 = 12 link ends" then "÷ 2 = 6 links"; "6 × 5 = 30 ÷ 2 = 15" with the trap "30" explained; "4 × 2 = 8" |
| Story chip that invites the wrong exam answer | Cards dock only in the scene that solves them (card 2 in cdp and hybrid, card 3 in clinics, card 4 in fabric-math, card 1 shown in star b2–b3); no card is on screen while a different answer is taught. A guess is never answered on screen before it is asked: tiers b6's road closure stays inside the road picture, so tier-walk b3 is the first distribution switch to die |
| Terms used before they're taught | Defined on first use, each where its idea needs it: topology (open b5), LAN / WAN (shape b0), physical / logical topology (shape b1), VLAN (shape b3, again in tiers b3), CDP / LLDP both expanded (cdp b0), Gig / Fas (cdp b2), Local intf vs Port ID (cdp b4), single point of failure / SPOF (star b2; its two halves, one part and no backup, planted in open b2), UPS = uninterruptible power supply (star b3), hub as "the device in the middle" (star b4), hub and spoke (hub-spoke b0), hairpinning (hub-spoke b1), point to point (p2p b0), leased line and wireless bridge with directional antennas (p2p b2), reserved vs usable addresses (p2p b4), mesh / full mesh (mesh b0), partial mesh (named in hub-spoke b5 as "which you'll meet in a few minutes", taught in mesh b5), wireless mesh (mesh b6, as home mesh Wi-Fi kits), hybrid (hybrid b0), three-tier (tiers b0), access with PoE and port security (tiers b1, "which limits which devices may use a port"), uplink (tiers b1), distribution, multilayer switch, aggregation and distribution block (tiers b2, after access), policy (tiers b3), collapsed core and two-tier (collapsed b1), leaf, spine, top-of-rack (spine-leaf b2), fabric and "switches that also route" (spine-leaf b5), path cost (b6), ECMP (b7), broadcast storm (loops b1), the Spanning Tree Protocol / STP (loops b2, placed in chapter 2.2), VXLAN as a tunnel (loops b5, handed to chapter 1.8), north-south / east-west (flows b1), microsegmentation (microseg b3). "Partial mesh" in hub-spoke b5, "server-to-server" in spine-leaf b0 ("I'll show you why near the end of class") and "VXLAN" in loops b5 are the only forward names, each with where it is taught |
| Forward reference left hanging | hub-spoke b5 "a partial mesh, which you'll meet in a few minutes" → mesh b5; open b4 "something called spine and leaf" → spine-leaf b2; spine-leaf b0 "I'll show you why near the end of class" → flows b4; p2p b4 "Chapter one point seven shows the math" and p2p b5 "R1 only learns to use it in chapter two point one" (later chapters, said as such); loops b2 "you'll meet it in chapter two point two" and b5 "For today, just know the name; chapter one point eight covers it" (the class says "chapter" everywhere, never "domain" or "objective") |
| No praise after think-moments / no half-time point | G1–G3 each praise the method in different words; half-time in tiers b0 at 48% of the words, with one line that normalises struggle ("If the shapes felt like a lot, that's normal") |
| Lab detail delivered in class | One Packet Tracer caveat only (Lab 19's routers standing in for data-center switches, fabric-math b5); hostnames, Fast Forward Time, holdtime, the /30 plan, static routes and saving before power-off are left to the labs; the traceroute addresses are on screen but never spoken |
| A long homework not split into evenings | About four hours, spoken as three days; every lab comes after the pages it needs (Lab 17 on Day 2, after pages 6–10, because its last steps use pages 7 and 9); every row carries its day; the files chapter 1.7 opens are named ("Keep the files these labs save") |
| A title card reusing a lab's name | Title "The Shape of a Network"; the labs are "Draw the Map", "Three Clinics", "Spine and Leaf" |
| Chain arrows between labs that don't chain | Lab 17 continues 1.5's file; Labs 18 and 19 are new files: no `chainCue`, and the narration says "starts a new file" for both |
| Spoken number split across subtitles | No addresses are spoken; numbers are short ("forty-five", "a hundred ninety", "fifty-five minutes") |
| Cue key reused in a scene; cue on the wrong occurrence | Checked by script (Motion plan check): 0 duplicate keys, every multi-occurrence cue verified to be the intended (first) occurrence |
| Said but never shown, or promised and not kept (1.6 v1 review) | The four questions are asked ALOUD where the first shapes answer them (star b1–b2, hub-spoke b2) and ticked in final b4, so open b6's "I'll ask them again" is kept; final b1's "single points of failure marked" is marked on the map in hybrid b3; /30's "reserved" is said and shown |
| A downward arrow called east-west, a lab caveat that contradicts the picture | flows b7 names it ("They run down the page here, but they never leave the clinic"); p2p b5 shows the backup line cabled but not used ("needs a route (2.1)") as Lab 17 step 5 says |

## Motion plan check (counted, not estimated)
Method: scratchpad l16/plancheck.py (a copy of l15/plancheck.py with the half-time marker moved to `tiers`): for every
beat, every cue word's position in the SAY (first occurrence, or #n, using `normWord` and the `cueIndex` rule), whether
it is found at all, duplicate keys per scene, cue order, and the longest run of spoken words with no new event across
each scene (beat tails joined to the next beat's head; pins excluded; a scene's set counts as the first event).
Target: **≤ 11 spoken words between new on-screen events** (≈ 4.4 s at 150 wpm, ≈ 5 s with a sentence stop: under the
6 s stillness gate with margin). **v3 result: every cue word found, 0 duplicate keys, 0 out-of-order cues, longest run
≤ 11 words in every scene; 5,176 words, 138 beats; 2,484 words (48%) precede `tiers`.** Every multi-occurrence cue in
the script's list was checked by hand: each fires on the occurrence the SHOW line means (the later ones are marked #2:
p2p chapter#2, flows b6 clinic and edge (first occurrences, as meant), hybrid single#2 and link#2, tiers shapes#2, port#2 and two#2, loops chapter#2, flows down#2,
and the #2 cues kept from v1).
Layout: the BrightMap (every tag slot, desktop and phone), the star ring and the flows b6 boundary frame were checked by
script for text crossing links, icons and outlines and for the 24-unit margin, at 0.56 and 0.60 em per character:
0 problems (scratchpad l16p/desk.py, phone.py, ring.py). v3 adds every frame the confirmation round measured, at 0.56
and 0.60, 0 problems: l16p/frames3.py (the desktop and phone CDP table windows and b0 tag lines, cdp b4's "mine" /
"theirs", shape b0's dock-lane pills, flows b7's chips, both partial-mesh frames, both collapsed floors and "today"
frames, both microseg fence frames, the phone /30 captions, the phone clinics counter, the phone pet-chain star),
l16p/pm.py (partial-mesh geometry), and motion2/extra3.py + pextra3.py (motion's own checks re-run on the v3 choices;
their extra.py / pextra.py keep the v2 positions they flagged). Other scenes' coordinates are the motion and phone
reviewers' measured fixes.

| scene | longest run (words) | scene | longest run (words) |
|---|---|---|---|
| open | 10 | tiers | 10 |
| title | 6 (icons draw from frame 1) | tier-walk | 11 |
| map | 8 | collapsed | 10 |
| plan | 9 | spine-leaf | 11 |
| shape | 10 | loops | 11 |
| cdp | 10 | fabric-math | 10 |
| star | 10 | flows | 10 |
| hub-spoke | 10 | microseg | 11 |
| p2p | 11 | final | 9 |
| mesh | 9 | homework | 9 |
| clinics | 10 | | |
| hybrid | 10 | | |

Continuous motion that also covers runs (not counted by the script, so not relied on): the open's LEDs and the clock
chip, the timer ring in cdp b1, the hairpin packet in hub-spoke b1, the dense link drawing in mesh b4, the traced loop
in loops b3, the call counter ticking with the arcs in flows b4, the ECMP packet trains in spine-leaf b7–b8 and
fabric-math b4, the broadcast copies in loops b1. The class-plan's moving bar is not counted as motion; the homework's
typed lines carry the events.
Other motion rules: one main mover per beat; each scene's set drawn from its first frame (the BrightMap, the TierStack,
the Fabric, the FlowView, the sites at 35%); in-scene stage changes fire on the beat's first cue word (shape b3's star,
star b0's ring, p2p b2's pairs, hybrid b4's chain, spine-leaf b2's fabric, loops b3's leaves, flows b6's map); every
transition dissolves; no camera moves. Colour as in Conventions; never a ✕ and a ✓ on one object at once (SW1's ✕ is
REPLACED by the ✓ in star b3; the hub's ✕ clears before the airports turn back in hub-spoke b5; the six blocked ✕
become ✓ in loops b5).

## Pronunciation watch-list (phonemize every one IN CONTEXT before recording; add SPOKEN fixes only after checking)
Proposed SPOKEN replacements (audio only; the subtitle keeps the on-screen form). Check each with `Tokenizer().phonemize`
in its sentence first; several may already read correctly (1.5 found "R1" reads correctly).
- Devices: "SW1" / "SW1's" → "S W one" / "S W one's"; "R1" / "R1's" (check); "ISP" / "ISP's" → "I S P" / "I S P's";
  "HQ" → "H Q"; "AnnexSW" → "annex S W"; "KennelPC" → "kennel P C"; "ClinicFiber" → "clinic fiber"; "WebHost" → "web
  host"; "PC's", "PCs" (check "P C's"); "2911" → "twenty-nine eleven".
- Ports (on screen and in subtitles exactly as CDP prints them): "Gig 0/1" → "gig zero slash one"; "Gig 0/0" → "gig zero
  slash zero"; "Fas 0/5" → "fast ethernet zero slash five" (the interface name the learner will type is FastEthernet0/5);
  "Gig and Fas" (cdp b2) → "gig and fass"; "Local intf" → "local interface"; "Port ID" → "port I D".
- Subnets: "/30" → "slash thirty"; "/31" → "slash thirty-one"; "/30s" → "slash thirties".
- Letters: "LAN" ("lan"), "WAN" ("wan"), "LANs"/"WANs" ("lans", "wans"), "VLAN" / "VLANs" (the existing "vee-lan" rule),
  "CDP" ("C D P"), "LLDP" ("L L D P"), "VPN", "SPOF" (→ "S P O F"; pick the spelled form so it matches "single point of
  failure" letter by letter), "UPS" ("U P S"; check it doesn't read "ups"), "STP" ("S T P"), "PoE" (existing; it is now
  spoken in tiers b1 as "power over Ethernet, PoE"), "ECMP" ("E C M P"), "TTL" ("T T L"), "IP", "VXLAN" (→ "vee ex
  lan"), "QoS" not spoken (we say "quality of service"), "ToR" not spoken, "CompTIA" ("comp-TEE-uh"), "IPv4" (existing
  rule "I P version four"), "IOS" not spoken.
- Letter-A contexts (the existing rules may not cover them): "A, B, C, and D" (mesh b1: "A," must read "eh", not "uh"),
  "The A to B link", "counted once from A", "from B", "Building A", "Building A's" (→ "building eh", "building eh's").
  The 1.5 lesson: a bare "A" reads as the article.
- Words: "topology" / "topologies", "hairpinning", "hierarchical", "multilayer", "multipath", "microsegmentation",
  "north-south", "east-west", "top-of-rack", "equal-cost", "two-tier", "three-tier", "collapsed-core", "pet-supply",
  "data-center", "server-to-server", "branch-to-branch", "point-to-point", "head-office", "snowstorm", "highway",
  "registers", "aggregation", "redundancy", "quadruples", "uninterruptible", "directional", "vendor-neutral",
  "loop-free", "shielded twisted pair", "file server", "gateway address", "Riverside", "Brightwater", "Dana", "Nameplates".
- Numbers (check each reads as written): "forty-five", "a hundred ninety", "fifty-five", "ten past nine", "sixty
  seconds", "thirty", "eighteen", "fifteen", "one point six", "one point seven", "one point three", "one point two",
  "two point one", "two point two", "one point eight"; "n times one less than n" (mesh b3 and the pin: check "n" reads
  "en").

## Component changes (shared components; every chapter's frames that use them must be re-checked)
1. **Whiteboard `deck` prop** (np-1-5.js): `deck: [cards]` replaces `WB_CARDS` (today `cards` merges overrides over the
   1.5 cards by index, which would bring 1.5's car / calendar / cut-line icons along). Each card also takes an optional
   `photo` (the tilted polaroid, 0..1, with its own position), `film` (the X-ray film glyph) and `rack` (a tiny rack
   glyph), a per-line sub opacity `subO: [1, x]` (card 3's second sub line fades before its answer types), and phone
   text override `pSub` (card 2's phone sub "map by next week"). With no `deck`, nothing changes;
   re-check the 1.5 open and final frames anyway.
2. **FourQs** (new in np-1-6.js, not a FiveQs option): FiveQs hard-codes five rows, its row pitch (the 86-unit gap after
   row 1 for its second note line), its icons (QIcon n 0–4) and the "5 questions" badge text. A four-row copy is cheaper
   and safer than parameterising a shipped component; if a third chapter needs a question column, merge them then. It
   adds a `ticks` state (final b4) and a "4 questions" chip (star b1).
3. **Glyph kinds**, split by reuse (motion S6): the generic ones go into np-1-2.js `Glyph` — `hub-spoke` (a centre ring
   with four spokes, one highlighted), `p2p` (two dots and a line), `mesh` (four dots, six lines), `hybrid` (a small star
   + a line + a small star), `tiers` (three stacked bars), `collapsed` (two stacked bars), `ns` (a vertical double arrow),
   `ew` (a horizontal dashed double arrow), `balance`, `rack`, `cdp-ring`; the story-only art lives in np-1-6.js so the
   shared Glyph switch doesn't grow with one-off drawings — `photo` (a tilted polaroid), `xray` (film with ribs),
   `airport` (tower + runway), `plane`, `ups` (a battery box), `street`, `mainroad` (a road with a traffic light),
   `highway`, `car`, `padlock`, `camera`. Existing kinds reused: `star-topo`, `spine-leaf`, `wifi`, `modem`, `lock`,
   `eye`. Adding kinds doesn't change existing frames.
4. **class-plan**: intro uses `labSlots` WITHOUT `chainCue` (teach.js draws the chain arrows only when `chainCue` is
   set: no change), `lineCues` and `subCues`; homework uses `pagesDesc`, `lineCues`, `labDesc`, `previewRows`, `sub`
   `{ d, p }` + `subCue`, `rowDesc`, `rowPulse`, `rowGlyphs`, and `descAppend`. **One small change:** `descAppend` takes
   a LIST of entries for one row (`[[text, cue, lineIndex], …]`, each typing on its own cue), because Lab 17 needs both
   Lab 16's name (line 0) and its "saves … → 1.7" line (line 1); a single entry keeps working as today. The desktop-only
   `{ d: [...] }` form must draw nothing on phones (check on the first capture; if it falls back to `d`, add an empty
   `p`). Labs 18 and 19 get the "new empty file" opens line with no change: the lesson page maps `file:
   l.startFrom?.file || null`, and `classPlan()` turns a null file into "new empty file".
5. **lessons.js**: register '1.6' as one lesson `{ ...LESSON_NP_1_6, audio: AUDIO_NP_1_6 }` with `draft: true` until it
   ships; no PATHS entry (the default path is right).
6. **part-map**: no change (single part, 9 items: phone card y 104–542; desktop two columns 5 + 4); the phone aside at
   pAt (270, 580) is checked in the first capture.
7. **LogLines**: used as a plain terminal card (entries with free text, no verdicts), 360 wide on desktop (x 560–920):
   "North# traceroute 10.2.0.1" is 26 mono-20 characters (312 units) plus the card's padding, which a 330-wide card
   would not hold (motion S10); the phone window holds "Success rate is 0 percent" (25 × 11.4 = 285).
8. **BrightMap position morph** (np-1-6.js, new drawing, so no shipped frame changes): a second named layout
   `starRing` blended by `k` (node positions and links only; labels cross-fade at their new spots). It is the one
   position morph besides MeshRing's re-layouts; ShapeNet stays a fixed-layout cross-fade (motion S5).

## New components (build risk and what each reuses)
Risk ratings are the motion reviewer's (v2), which raise MeshRing and lower Fabric against v1.

| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| BrightMap (shared) | open, shape, cdp, star, p2p, hybrid, flows b6–b7 | **High** | np-1-3 `VpcMap` slot API (`brightSlots(P)`, per-node / per-link `o`, `hi`, `dark`, `offline`, `q`, `dash`, `solid`, `flow`, `lane`, `cut`, `stop`); hulls, the T boundary, the VPC outline, tunnel (`Tube`), named tag slots, the `starRing` morph. The slot table is script-checked; lint every state with every label and every tag slot filled, desktop and phone: hybrid b2 first (every slot), then shape b2 (tabs + tunnel + hop pills), cdp b3 (table + port tags), flows b6 (boundary + VPC + legend) |
| Whiteboard `deck` (shared, changed) | open, cdp, star, clinics, hybrid, fabric-math, final | Low | np-1-5 Whiteboard + dock chips; new card icons, `subO`, phone text overrides |
| FourQs (shared, new) | open, star, hub-spoke, p2p, mesh, tier-walk, fabric-math, final | Low | a four-row copy of FiveQs; `slots`, `compact`, `chip`, `ticks`, `fold` |
| SiteBox (shared) | hub-spoke, clinics, p2p, hybrid, collapsed | Low | building outline + name in a lane; `dead`, `snow`, `airport` (the only fiddly part), label swap |
| ShapeNet (shared) | shape b3, hub-spoke, p2p b2, hybrid b4–b6, clinics | Medium (scoped) | fixed node/link layouts with per-node opacity and a two-layout cross-fade, `Pkt` paths, hulls; no general position-blend engine; port the geometry ideas of GuideDiagram.js `ShapePicker` (TOPOLOGY_MODES) so the video and the reading's topology-picker look alike |
| MeshRing (shared) | mesh, clinics b6–b7 | **Medium-high** | really four drawings (the ring with stubs that join, the growth ring at 5 / 10 / 20, the partial pentagon, the wireless row); build the wireless row with ShapeNet + `Appl wifi`; `RowTable` growth table |
| TierStack (shared) | tiers, tier-walk, collapsed, spine-leaf b0–b1 | **Medium-high** | the two-block campus with every X uplink, shields, ghost shields, `L3` badges, and four variants (`collapsed`, `floors`, `servers`, `vlan`) that each change label lanes; port GuideDiagram.js `ARCH_MODES` 'three-tier' / 'collapsed' as the starting geometry; lint every variant with notes in the right lane |
| Fabric (shared) | spine-leaf, loops b3–b5, fabric-math | Medium | fixed layouts per (spines × leaves) with a cross-fade, an ordered cable list with a counter, ECMP packet trains, a dead spine, stop links; port ARCH_MODES 'spine-leaf' |
| LoopTri (shared) | loops | Medium | two triangles, chips circling both ways and new ones joining (draw ≤ 12, the counter carries the rest, so 10,000+ is no performance problem on phones), a TTL countdown, a blocked link kept as dim dashes |
| FlowView (shared) | flows, microseg | Medium | compass, cloud, KIT `Firewall`, data-center outline, two named server sets (flows / microseg), solid vs dashed arrows, fences with gates, `BadgeReader`, `Person` |
| Ladder (final) | final | Low | glyph + name rows on cues (could reuse part-map's row style) |
| `shape-open` | open | Medium | BrightMap outage (`dark` SW1, `offline` devices) → Whiteboard morph (as 1.5's media-open), FourQs |
| `shape-views` | shape | Medium | BrightMap T boundary / tabs / tunnel, ShapeNet VLAN star (phone in two columns) |
| `cdp-walk` | cdp | Medium-high | BrightMap unknown → discovered links, announcement chips, RowTable in the bottom band (desks hidden under it), the walk marker, LabStrip (desktop) / top-lane chip (phone) |
| `star-spof` | star | Medium | BrightMap `starRing` morph and back, offline devices, the "no backup" slot → spare, UPS, hub icon |
| `hub-spoke` | hub-spoke | Medium | SiteBox + ShapeNet, the V hairpin, airline cross-fade |
| `p2p-links` | p2p | Medium | BrightMap, three pairs, the /30 address strip with its one caption |
| `mesh-count` | mesh | **Medium-high** | MeshRing stubs → links, 4 → 5 → 10 → 20 re-layouts (≤ 1.2 s draws), partial and wireless layouts |
| `tri-clinics` | clinics | Medium | SiteBoxes, LogLines trace card (360 wide), HQ dead, the six-office ring |
| `hybrid-names` | hybrid | Medium | BrightMap hulls + tags in every slot at once (the densest frame: lint it first), SPOF tags, ShapeNet pet chain |
| `tier-stack` | tiers | Medium | TierStack, notes under the fixed-lane rule, the `vlan` variant, road glyphs |
| `tier-walk` | tier-walk | Medium | packet along five switches, two failure walks, the gateway chip, ghost shields, the Building D ghost (phone: a small dashed block) |
| `collapsed-core` | collapsed | Medium | TierStack collapse morph, the `floors` variant, today's clinic with the annex, the four-pair mesh → core |
| `fabric` | spine-leaf | Medium-high | TierStack → Fabric dissolve, paths, `L3` badges, cost tags, ECMP trains |
| `loop-storm` | loops | Medium | LoopTri, then the two-leaf / four-spine picture with a traced loop |
| `fabric-grow` | fabric-math | Medium | Fabric re-layouts (4×2 → 5×3 → 6×3 → 4×2 → 2×2), counter + rule line, the ghost formula, LabStrip |
| `flow-compass` | flows | Medium | FlowView boundary changes, call counter, balance, then the BrightMap with the T boundary, VPC outline, lanes and legend |
| `microseg` | microseg | Medium | FlowView fences, the attacker sliding down the north-south arrow, rewind |
| `shape-final` | final | Medium | Whiteboard ticks, FourQs ticks + fold, Ladder, two trap sketches on the board's side |

Suggested build order: BrightMap, TierStack, Fabric, MeshRing, ShapeNet + SiteBox, FlowView, LoopTri, FourQs, the
Whiteboard `deck` (each linted alone) → open … p2p (np-1-6a.js) → mesh … hybrid (np-1-6b.js) → tiers … loops
(np-1-6c.js) → fabric-math … final (np-1-6d.js).

## For the build (checks the plan can't settle)
1. **Packet Tracer's CDP strings** (cdp b2–b6; SME C1). The table uses the chapter's simplified "2911", "2960",
   "PT-Switch" and single capability letters. Real IOS prints "CISCO2911" and "R S I"; Packet Tracer prints its own
   model strings. Run `show cdp neighbors` on SW1 and R1 in brightwater-1-5-survey.pkt (PT 8.x) and copy them; if they
   differ, either use PT's strings or add a small "(simplified)" caption to the table header as the chapter does.
2. **The class-plan `descAppend` list** (Component change 4) and the desktop-only `{ d }` form on phones.
3. **The phone annex labels at a wide font**: at 0.60 em per character the annex column passes with the outline at
   x 374–514 (AnnexSW's label is 6 units from its link and 4 from the outline); lint it first in the BrightMap capture,
   and if the real font touches, move the outline's right edge to x 516 (motion N15).
5. **Phone positions to lint in the first capture:** spine-leaf b0–b1 (the users' lane at x 140, the "web" /
   "database" second label lines, the bottom-lane pills; the phone reviewer's CHECK), the loops b4 spine-end ✕ badges
   (about 40 units down each link), and the flows b6 frame.
4. **Settled by the files:** SME C2 (the 1.5 video's media map tags ExamAP "802.11n", np-1-5d.js, so the hand-off frame
   matches); SME C3 (the trace card keeps 172.16.2.2 for hop 2 and 172.16.3.2 for the one-hop line, as Lab 18 steps 3
   and 5); beginner "was Gig/Fas taught in 1.5?" (no: ch-1-5-lesson.js never says it, so cdp b2 explains them).

## Questions settled in the confirmation round
1. **American words:** "registers" and "highway" stay (the beginner confirmed them; nobody objected).
2. **Day 3 is the long day** (≈ 2 h 15 min): accepted by the teacher and the phone reviewer (every lab follows the pages
   it needs; 1.5 used the same split).
3. **The STP picture** (all six non-root uplinks drawn blocked): no caption (SME, teacher, motion, beginner and phone all
   agree; the simplification is recorded in the loops section for builders).
4. **"↓ ≠ south"** moved beside the R1 → Records arrow on desktop (motion's clear spot, (502, 304)); the phone keeps
   `pLeft` line 2.
5. **Card 2** is "New contractor" on both layouts, and its dock chips match ("New contractor · next week" → "New
   contractor ✓ · hybrid"); only the sub differs by width.

## Review log
**DRAFT v1 (2026-12-13).** Written from the chapter (ch-1-6.js, 10 pages), its practice file (5 pretest, 19 checks, 20
quiz), objective 1.6's 11 leaf bullets, Labs 17–19 and the 1.5 hand-off (Lab 16's debrief and the 1.5 homework's "Next
class" row). Static self-check against the build rules: plancheck clean (every cue found at its intended occurrence, 0
duplicate keys, 0 order problems, longest run ≤ 11 words in every scene; 4,752 words, 134 beats, 22 scenes); every quiz,
check and pretest item mapped to a beat; every leaf bullet taught.

**Plan review, stage 2 (2026-12-13): five reviewers, all five reviews passed grading** (/tmp/lesson-review/plan-1-6/:
SME 4 WRONG / 15 IMPRECISE / 3 CHECK in ≈ 345 spoken claims; master teacher 7 MUST / 9 SHOULD, "approve after fixes";
motion 27 MUST / 15 SHOULD; blind beginner 4 MUST / 11 SHOULD, 36/36 keyed quiz items right from the video; phone 15
MUST / 11 SHOULD, measured by script).

**v2 (2026-12-13): every MUST-FIX and SHOULD-FIX applied; NICE items applied where they cost a sentence or less.** The
chapter pages were fixed in the same round (commit ca11cb6; see "Chapter text alignment"). Overlapping findings were
merged into one change. Result: plancheck clean (0 problems, longest run ≤ 11 in every scene); 5,164 words, 138 beats,
22 scenes, ≈ 32–33 min recorded; the BrightMap slots, the star ring and the flows b6 frame pass the layout scripts on
desktop and phone at 0.56 and 0.60 em per character.
- **SME.** M1 loops: TWO leaves from b3, the loop leaf → spine → other leaf → another spine traced on the drawing, "each
  leaf's" uplinks, no loop arrows between spines, b5 adds only the servers. M2 p2p b5: no "backup line ✓"; the backup
  line is cabled, carries nothing, amber "needs a route (2.1)", "R1 only learns to use it in chapter two point one, so
  for now, ISP is still a single point of failure" (amber SPOF on ISP). M3 cdp: "this simple access point… None of them
  runs CDP here". M4 collapsed b3: "SW1 and the annex switch are its access switches", today's clinic drawn with the
  annex. M5 loops b1: the frame circles both ways and new broadcasts add copies (the counter no longer doubles per lap).
  S1 LLDP expanded. S2 "blocking links, leaving them cabled but unused"; tag "Spanning Tree Protocol (STP)"; "chapter
  two point two"; plus "no relation to the shielded cable from last chapter" (the acronym clash the SME flagged). S3
  "routers don't flood broadcasts, they pick loop-free paths, and a TTL backs them up". S4 the DC–DC fiber is one of the
  mesh's three links (hybrid b5, cue on its second "link"). S5 tier-walk b4 "Barely a blip… which takes over her gateway
  address" (+ a gateway chip). S6 "an uninterruptible power supply… a short power cut". S7 the booking site's own
  dashed "cloud VPC" outline that the customer arrow crosses (flows b6). S8 CDP off on both provider links. S9 `offline`
  vs `dark` device states (only SW1 unpowered). S10 "directional antennas". S11 "every other port". S12 "no longer
  hairpin". S13 the LAN boundary is a T that takes R1 in, with an "edge" tag (same outline as flows b6). S14 six PCs
  (chapter changed). S15 map b1 "First the basics, physical and logical, then the shapes". Q1: open b2 plants "with no
  backup". Q2: "Gig 0/1" / "Fas 0/5" kept on screen and in subtitles; audio "fast ethernet zero slash five"; commands in
  G0/1 form. C2 and C3 settled by the files; C1 (Packet Tracer's CDP strings) moved to "For the build". Not applied: the
  optional "(chapter two point one)" after the gateway takeover (one more forward reference in the densest scene).
- **Master teacher.** M1: superseded by the owner's decision (Lab 17 moved to Day 2 after pages 6–10; the plan's
  "every lab comes after its pages" is now true; same split as 1.5). M2: tiers b1–b3 rewritten as the teacher's three
  beats (access + uplink, then distribution + aggregation + block, then policy + VLAN routing); the "5 words" counter is
  gone; core / roads / breaks / pin renumbered b4–b7. M3: tiers b6's closure stays inside the road picture (an amber ✕
  on the main road and a detour), so G2 is not answered early. M4: the four questions are spoken in star b1–b2 and
  hub-spoke b2 and ticked in a new final b4 ("Every shape answered the same four questions…"; the ladder moved to b5–b6,
  the traps to b7). M5: hybrid b3 marks SW1, R1 and the annex fiber with amber SPOF tags and points to Lab 17 for the
  rest. M6: flows b7 "They run down the page here, but they never leave the clinic… inside or outside, not up or down.
  You'll sort these same flows in Lab seventeen." M7: p2p b4 "four addresses, two reserved, one to name the network and
  one for broadcasts, so exactly two are usable". S1 cdp b4 (new beat) "whose port is whose: Local intf is mine. Port ID
  is the neighbor's." S2 spine-leaf b5 "these leaves and spines are switches that also route" and b7 "routing picks"
  (b5 split into b5–b6). S3 fabric-math b3 names the mesh-formula trap (a ghost formula with a neutral ✕). S4 spine-leaf
  b0 "I'll show you why near the end of class". S5 mesh b6 "home mesh Wi-Fi kits… send the same data again over the same
  air" ("airtime" gone). S6 collapsed b4 "By four buildings… a full mesh: six links". S7 cdp b1 "the command matters more
  than the timers"; loops b5 "For today, just know the name; chapter one point eight covers it". S8 Brightwater's flows
  moved from microseg into flows (b6–b7); microseg now ends on security groups and its pin. NICE, all applied: the
  struggle-normalising line at half-time (tiers b0), the job reason in shape b3 ("check the logical setup first, not the
  cables"), p2p b3 "no one else to choose". Q1 (SPOF order) kept; Q5 (length) confirmed.
- **Motion.** M1 the hairpin is Branch 1 → HQ → Branch 2 (a V); the ✓ packet comes from Branch 4. M2 servers reordered so
  the north-south arrow lands on web (flows) and booking web (microseg), with the attacker sliding down that arrow (the
  bonus beat). M3 the boundary keeps WebHost and the modem outside (a T shape), the annex outline hides under it, and the
  two flow directions run in offset lanes with the north-south pair dimmed while east-west draws. M4–M7 BrightMap desktop:
  ClinicFiber and AnnexSW labels above their icons, `annexTag` (906, 400), `fib` on two lines with a leader, the tube
  starting at R1's upper-right and R1's label lowered (the cdp port tags moved with it), `wanM` on two lines under the
  modem–R1 link (the "cable modem" label moved left of the modem to make room; checked by script). M8 cdp b6 fades the
  desk row under the LabStrip. M9 every right-lane note ≤ 21 characters a line, terms replace each other, notes fade on
  the next beat. M10 hub-spoke labels right of HQ, SPOF appended, the bandwidth tag in the wedge left of HQ (moved further
  left than the reviewer's coordinates, which still met the Branch 4 spoke on line 2). M11 mesh worked line on two lines;
  the partial pentagon left of the panel. M12 clinics HQ label right of HQ, SPOF top-left, a two-line counter, phone
  "your turn" off the ring. M13 the trap sketches replace the finished board; the ladder stays. M14 fences ± 64 and the
  stopped attempts in `--text-primary`. M15 the "physical star" tag right of the switch; the phone VLAN PCs in two
  columns. M16 the `floors` variant widened. M17 server 2 moved. M18 the nurse's PC becomes the staff PC, one guest PC.
  M19 the /30 strip with strikes and one caption. M20 one "3 blocked per leaf" tag, phone texts split, b5 tags in turn.
  M21 the rule line under the racks. M22 the payoff counter below the ghost block. M23 the desktop UPS tag right of its
  box; the "star" tag fades for the chip. M24 the photo in card 2's empty area. M25 "coax", "802.11n" and "internet"
  moved. M26 solved by the phone layout (WebHost in the north row). M27 the phone pet-chain labels (the phone reviewer's
  positions). S1 star b0 morphs SW1's neighbours into a real star ring and back (coordinates script-checked). S2 "no
  backup" cross-fades into the spare. S3 the road closure is amber. S4 the desk links fade with their devices; AnnexSW
  stays at 25% with its "?" and is found from ClinicFiber in the walk (it runs CDP). S5 ShapeNet = fixed layouts with a
  cross-fade. S6 story-only glyphs in np-1-6.js. S7 the ToR tag fades on "rules". S8 the open's map → card follows 1.5's
  media-open (no mini map). S9 the hop tags placed. S10 the trace card 360 wide. S11 the phone Building D block. S12 the
  wireless-mesh labels placed. S13 the call counter follows the arcs. S14 desktop band labels at x 32, the phone Building
  A outline from x 162. Q6: all three remedies (rings on the north-south crossings only, offset lanes with dimming, and
  the trap named aloud with an amber "down ≠ south" chip). Not applied as written: M3's "WebHost to 0" (WebHost stays,
  outside the boundary, as the end of Lab 17's FrontDesk → WebHost flow, per the owner's decision) and Q3's "WebHost to
  0 on phones" (the phone reviewer's north-row layout was adopted instead); the "≠ south" chip is not beside the arrow on
  desktop (no clear spot among SW1's links; open question 4).
- **Blind beginner.** M1 two leaves and a traced loop (with the SME). M2 flows b6 "with the whole clinic as the edge…
  cross that edge… stay inside it" (with the boundary drawing on "edge"). M3 resolved by the teacher's tiers rewrite
  (each term taught when its tier needs it), so b0 was not changed to name the layers. M4 /30 reserved vs usable. S5
  merged with the teacher's S2. S6 microseg b2 "its own database, which it needs, but also the records server and the
  backups"; WebHost is introduced aloud ("WebHost from chapter one point two") and the booking site is "the booking site
  in the cloud" in flows b6 (microseg's booking web server is the chapter's generic data-center example). S7 the SPOFs
  are marked (with the teacher's M5). S8 "power over Ethernet, PoE" and "port security, which limits which devices may use
  a port". S9 LLDP expanded, "with SW1 speaking", Gig / Fas explained (1.5 never taught them). S10 "chapter", never
  "domain" or "objective". S11 "a tunnel called VXLAN wraps that traffic". S12 "registers" and "highway" (open question
  1). S13 "n times one less than n, divided by two" (spoken; the brackets drawn). S14 "it needs a core to join them". S15
  merged with the teacher's S4 ("like a web server asking a database").
- **Phone learner.** MF1 the phone BrightMap is the reviewer's v2 layout (WebHost in the north row, the reworked annex
  column, the new `isp`, `tun`, `fib`, `wanM` slots, `pLeft` ≤ 12 characters), with the annex outline widened to x 374–514
  and AnnexSW's label at x 430 so it also passes at 0.60; BackupISP, the modem and WebHost at 25% in cdp b0–b5 and at 0 /
  outside in flows b6. MF2 the boundary no longer contains WebHost; the phone flows legend is in the top lane (the
  reviewer's `pLeft` legend touched "SW1" at 0.60). MF3 card 2's phone title and photo positions; the photo fades before
  the answers. MF4 card 3's second sub line and card 4's glyphs fade before the answers (`subO`). MF5 the clinics counter
  and ring. MF6 hub-spoke phone labels, the bandwidth tag in the bottom lane, "stranded" as a label swap, "change planes"
  in the top lane. MF7 the mesh ring and the partial example. MF8 the pet-chain labels. MF9 LoopTri phone positions. MF10
  one "3 blocked" tag and the b5 positions (adjusted for the two-leaf picture). MF11 flows phone servers and the two- and
  three-line tags. MF12 tiers phone: the counter is gone (teacher's M2) and "≠ roads" is in the top lane. MF13 collapsed
  phone labels. MF14 the phone /30 strip right of the link. MF15 the phone VLAN groups (motion's two-column layout, which
  meets both reviewers). S1 homework b4 "Keep the files you save today: chapter one point seven's labs open the map from
  Lab seventeen and the branches from Lab eighteen" (+ row notes). S2 superseded by the Day 2 move. S3 merged with the
  SME's M2. S4 the phone Lab 17 pointer in cdp b6 is a top-lane chip. S5 the two-line phone table header. S6 the "no
  backup" box beside SW1. S7 booking web under the arrow (with motion's M2). S8 the board fades to 0 for the traps. S9
  the ToR tag fades on "rules"; phone rack labels "1"–"4". S10 open b2 flashes only the five links below SW1. S11 the
  phone SW1 hull is a polygon clear of the annex outline. Q2 and Q3 answered as above.
- Status: IN REVIEW — v2. Next: the confirmation round (the five reviewers check that their findings are fixed), then
  the build.

**Confirmation round (2026-12-13): all five reviewers APPROVE WITH CHANGES** (/tmp/lesson-review/plan-1-6/confirm-*.md).
Every round-1 MUST-FIX and SHOULD-FIX was confirmed fixed or properly superseded; no reviewer asked for another round.

**v3 = APPROVED (2026-12-13): every change the five reviewers listed is applied, the optional ones included.** Result:
plancheck clean (0 problems, longest run ≤ 11 in every scene); 5,176 words, 138 beats, 22 scenes, ≈ 32–33 min recorded;
every layout script passes at 0.56 and 0.60 em per character (l16p/phone.py, desk.py, ring.py, frames3.py, pm.py, the
phone reviewer's v2.py; motion2/extra3.py, pextra3.py). Where motion and phone gave different coordinates for the same
item, v3 uses one that satisfies both and passes both reviewers' scripts.
- **SME.** N1 flows b6 rewritten: "The clinic reaching the internet crosses the clinic's edge, and customers reaching the
  booking site cross the edge of its cloud network: both north-south… stay inside the clinic: east-west"; cues moved
  (the T boundary on "clinic", the crossing ring on "edge", the VPC outline on "cloud", the customer's crossing on
  "network"). N2 mesh b6 "usually sends the same data again". N3 cdp b7's second chip stops at the provider's side of the
  modem link. N5 shape b3 "check the logical setup before the cables". N4 (chapter page 8 "copies multiply") is recorded
  as a suggested chapter edit in Chapter text alignment 13 (this round edits only the plan). Open questions: no STP
  caption; chip placement and card title per motion.
- **Master teacher.** N1 homework b4 "Keep the files these labs save: …", the `today` key re-pointed to the word "save".
  N2 the gateway gloss in tier-walk b4 ("…her gateway address, the one her PC sends everything to, so…"), with a new
  "sends" event so the run stays ≤ 11 words. Open questions: no STP caption; one card-2 title (applied as "New
  contractor", the phone-safe name the owner chose).
- **Motion.** N1 the desktop annex outline and tag at 0 while the CDP table shows (b0 "guess" to b6 "walking"); the phone
  window x 24–360 (motion's 24–366 narrowed by 6 so the window stays 14 units from the annex outline) with AnnexSW and
  the annex column visible; the phone b0 tag lines start-anchored at x 36 on three lines (the phone reviewer's y 452 /
  478 / 504). N2 the desktop LAN/WAN pills in the dock lane. N3 "mine" / "theirs" on the header line ((372, 452) and
  (828, 452), 6 units further right than proposed so they clear "Local intf" and "Port ID" at 0.60), with Capability and
  Platform faded to 0 for the beat (30% would still overlap). N4 the flows b7 lab chip start-anchored (40, 48). N5 flows
  b2 two-line company tag (60, 168 / 192), b3 tags (500, 296) / (850, 326), neighbour arcs peaking at y ≥ 340, b4 fades
  b3's labels. N6 "3 blocked per leaf" fades on "Route". N7 the 3-switch pills fade on spine-leaf b5's first cue. N8 the
  phone /30 captions "2 reserved" → "2 usable" (the phone reviewer's position (390, 226) and wording; motion's
  "(.0, .3 reserved)" at (395, 218) also passes, but the shorter caption matches desktop). N9 the partial-mesh positions
  re-solved by script on both layouts (motion's branch label (90, 287) ran off the desktop's left margin and the phone
  lower-vertex labels sat on their vertices, so the branches and labels moved; geometry in mesh b5). N10 phone fence
  labels on two lines ("file" / "server"), the phone attacker (300, 290) with its tag at (318, 278) (the phone
  reviewer's tag spot, further from the fences), one shared "denied · logged ×2", "database port only" placed (desktop
  (660, 492), under the database fence: motion's (548, 360) would cross the database fence), the attempt to backups
  arcing over the file-server fence. N11 the phone floors variant without an outline or band labels, floors at x 110 /
  235 / 360, "Brightwater" in the top lane (motion's outline x 56–410 and the phone reviewer's "outline fades" merged
  into the version both scripts pass). N12 phone "20 → partial mesh". N13 collapsed b3 labels placed (AnnexSW above its
  icon on both layouts; on phones the fiber runs level so the label can sit above), "today" in the dock lane / top lane.
  N14 the bandwidth bar draws after its tag types. N15 noted in "For the build" 3. (b) "↓ ≠ south" at (502, 304). (c) one
  card-2 title, "New contractor", with matching dock chips. Desktop fences widened to ± 70 so "file server" fits at 0.60.
- **Blind beginner.** N1 microseg is a generic company's data center: b1 "Now picture a company's data center, and an
  attacker breaks into its web server…", the server labels "web" and "file server", "the file server" in b2–b3, the
  outline tag "data center". N2 ISP added to hybrid b3's SPOF list with an amber ring and "SPOF" tag (the "SPOF" tags
  now pulse as four). N3 loops b2 "Same letters as shielded twisted pair from last chapter, but no relation." with a
  "relation" pulse.
- **Phone learner.** N1–N2 the CDP table window and b0 tag lines (with motion's N1). N3 the /30 captions. N4 the counter.
  N5 the mesh b3 sub at (270, 520). N6 the pet-chain store's star under the store ((40, 506) / (56, 512)) and "one shape
  → name it" at (270, 604). N7 the floors variant (with motion's N11); b1's server at (430, 400). N8 collapsed b0's
  second tag replaces the first. N9 the tag fade (with motion's N6) and the VXLAN tube's phone apex at y ≥ 200. N10 the
  microseg fences (y 318–446 and 498–622), perch, "allowed: web", the shared denied line (38, 470), "database port only"
  (502, 470), "security groups (1.3)" (270, 642). N11 = teacher N1. N12 = motion N7. N13 the tiers b3 group outlines
  around the PC icons only. The spine-leaf CHECK: phone positions for b0–b1 written into the scene and listed in "For the
  build" 5. Card 2: one title, as decided.
- Not applied: nothing. Adjusted from a reviewer's exact coordinates (and why) only where a script failed or the two
  reviewers differed, as noted above (motion N1 window width, N3 tag x, N8 caption choice, N9 geometry, N10 "database
  port only" and the desktop fence width, N11 merged layout).
