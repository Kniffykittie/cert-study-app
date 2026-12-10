# Network+ (N10-009) video plan: one video or two per chapter

> **Updated 2026-12-10 (user):** one video per chapter up to about 40 minutes; teach thoroughly and take the time an idea
> needs. Split only beyond ~40 minutes. The two-part splits below (except 1.1, already built in two parts) are kept as a
> reference for scene order and content; the scene lists, cold opens and payoffs still apply to the single video. Every
> video now follows docs/video-build-standard.md.

Read-only planning pass over `src/data/guides/network-plus/` (chapter files, practice files, `objectives.js`). No repo files were changed.

## How the numbers were made

- **Words / pages** = every string inside each chapter's `sections[].blocks` (paragraphs, tables, examples, recaps, drills), counted by a script. These run ~10% above the "~N k words" figures in CLAUDE.md because tables and drills are included.
- **Leaves** = `leafBullets(N10_009[id].bullets).length`. **Quiz** = `QUIZ.length` from the practice file.
- **Major ideas** = things a learner must actually understand, with small related terms grouped (e.g. "RJ45/RJ11" folds into twisted pair). Each idea is weighted:
  - **L** light contrast or definition (1.5 min), **S** standard idea (2–2.5 min), **M** mechanism with internal structure (header fields, tables, elections, handshakes, calculations, ordered steps) (3 min, up to 4 for a two-example calculation).
- **Estimated minutes** = the sum of idea weights + 2.5 min per video (cold open, title, roadmap, closing recap, lab card). That is narration time at 170 wpm. Predict/pause beats add roughly 10–15% of wall-clock time on top.
- **Decision rule**: up to 22 min = one video. 22–24 = one video, tight (named trims). 24 and up = two videos. Chapters at 24–25 are marked **grey**: they're the first to merge back into one if a ~24-minute single video is acceptable.

## Summary table

| Ch | Title | Words | Pages | Leaves | Quiz | Major ideas (of which M) | Est. min (one video) | Decision |
|---|---|---|---|---|---|---|---|---|
| 1.1 | The OSI Reference Model | 10,784 | 16 | 7 | 21 | 16 (7) | ~45 | **Two** (already decided) |
| 1.2 | Networking Appliances, Applications, and Functions | 10,201 | 13 | 14 | 21 | 12 (4) | ~29 at full pattern; ~19–20 as decided | **One** (already decided, a few minutes added) |
| 1.3 | Cloud Concepts and Connectivity Options | 6,931 | 11 | 17 | 21 | 10 (3) | ~24 | **Two** (grey) |
| 1.4 | Ports, Protocols, Services, and Traffic Types | 9,247 | 13 | 31 | 21 | 12 (4) | ~29.5 | **Two** |
| 1.5 | Transmission Media and Transceivers | 6,824 | 12 | 21 | 21 | 11 (2) | ~24.5 | **Two** (grey) |
| 1.6 | Network Topologies, Architectures, and Types | 5,649 | 10 | 11 | 20 | 9 (3) | ~22 | **One** |
| 1.7 | IPv4 Addressing and Subnetting | 8,000 | 13 | 10 | 28 | 11 (7) + 10 worked patterns | ~31 + ~18 workout | **Two + a worked-examples video** |
| 1.8 | Modern Network Environments | 8,787 | 11 | 22 | 25 | 10 (4) | ~29.5 | **Two** |
| 2.1 | Routing Technologies | 6,194 | 11 | 12 | 22 | 10 (6) | ~28 | **Two** |
| 2.2 | Switching Technologies and Features | 6,110 | 12 | 10 | 22 | 11 (5) | ~29 | **Two** |
| 2.3 | Wireless Devices and Technologies | 6,944 | 12 | 19 | 23 | 11 (4) | ~27.5 | **Two** |
| 2.4 | Physical Installations | 6,044 | 11 | 14 | 22 | 10 (3) | ~24.5 | **Two** (grey) |
| 3.1 | Organizational Processes and Procedures | 6,263 | 12 | 23 | 24 | 11 (2) | ~26 | **Two** |
| 3.2 | Network Monitoring Technologies | 6,392 | 12 | 19 | 23 | 11 (4) | ~27 | **Two** |
| 3.3 | Disaster Recovery Concepts | 6,150 | 10 | 11 | 24 | 9 (4) | ~24.5 | **Two** (grey) |
| 3.4 | IPv4 and IPv6 Network Services | 7,013 | 12 | 25 | 22 | 11 (6) | ~30 | **Two** |
| 3.5 | Network Access and Management Methods | 5,105 | 10 | 9 | 20 | 9 (1) | ~22 | **One** |
| 4.1 | Basic Network Security Concepts | 7,205 | 12 | 30 | 22 | 11 (4) | ~27.5 | **Two** |
| 4.2 | Types of Attacks and Their Impact | 6,150 | 12 | 16 | 22 | 11 (3) | ~27.5 | **Two** |
| 4.3 | Network Security Features, Defense Techniques, and Solutions | 5,168 | 10 | 11 | 22 | 9 (3) | ~23 | **One** (tight) |
| 5.1 | The Troubleshooting Methodology | 5,993 | 11 | 15 | 25 | 11 (2) | ~26.5 | **Two** |
| 5.2 | Cabling and Physical Interface Issues | 6,104 | 11 | 19 | 28 | 10 (3) | ~27 | **Two** |
| 5.3 | Network Service Issues | 5,946 | 11 | 12 | 27 | 10 (5) | ~27 | **Two** |
| 5.4 | Performance Issues | 5,258 | 11 | 11 | 27 | 10 (2) | ~25 | **Two** (grey) |
| 5.5 | Troubleshooting Tools and Protocols | 6,550 | 12 | 24 | 27 | 11 (4) | ~28 | **Two** |

**Totals.** 4 one-video chapters (1.2, 1.6, 3.5, 4.3), 21 two-part chapters (including 1.1), and the 1.7 workout. That's **47 videos, about 12 hours of narration**. If the five grey chapters (1.3, 1.5, 2.4, 3.3, 5.4) become single ~24–25 minute videos, it's 42 videos.

**Why so many two-part chapters.** The current lessons cover a chapter in 11–17 minutes, roughly one minute per idea. The new pattern (steps → Brightwater example → second angle → mistake/exam twist → one-line recap) costs about twice that. Almost every chapter has 9–12 major ideas, so most land at 24–30 minutes. Chapters with fewer mechanisms (1.6, 3.5, 4.3) stay single.

**Note on 1.2.** At the full pattern it estimates ~29 minutes. To keep the decided single ~19–20 minute video, give the full five-step treatment only to the mechanisms: firewall rule order + implicit deny, stateful vs stateless replies, IDS (copy) vs IPS (inline), load-balancer health checks + the standby balancer, QoS only when congested, and IP TTL vs DNS TTL. Keep NAS/SAN, proxy kinds, CDN, and the AP/controller at "one example + one mistake".

---

## Two-part chapters

Each part lists: title and estimate, cold open + payoff (so each part stands alone), scenes (`section id`: idea — Brightwater example — second example/angle), the slow walkthroughs, and one predict pause per ~5 minutes.

### 1.1 The OSI Reference Model (already decided)

Part 1 = why layers, the seven layers, encapsulation. Part 2 = headers up close (Ethernet, IP, TCP/UDP fields) + troubleshooting + TCP/IP. Not re-planned here. The measurement agrees: 16 ideas, 7 of them mechanisms (`l2`, `mac`, `switch`, `arp`, `l3`, `tcp`, `encap`), ~45 minutes in total, so two parts of ~20–24.

---

### 1.3 Cloud Concepts and Connectivity Options — two parts (grey)

**Split:** "what cloud is" vs "building a network inside it". This pulls `scaling` and `multitenancy` forward into Part 1. They're properties of cloud, and the chapter's `compare` recap groups them that way too. Part 2 starts at `vpc`.

**Part 1: What the cloud really is** (~13 min)
- Cold open: vaccination season. Bookings triple for six weeks, so an on-prem booking server sized for the busiest week sits mostly idle the other 46 weeks.
- Payoff: Dana's autoscaling rule (over 70% for 5 min → add a server, under 30% for 15 min → remove one, 2–8 servers) grows the booking site for spring and shrinks it back, and the bill follows.
- Scenes:
  1. `cloud-why`: the five characteristics + shared responsibility — why Brightwater moved the booking site — angle: renting a car (the provider maintains it, you still lock it and decide who rides) mapped item by item. Mistake: "in the cloud, security is the provider's job."
  2. `service-models`: the responsibility stack row by row (hardware → hypervisor → OS → runtime → app → data) — "One booking site, three ways" — angle: clinic email as your own mail VM (IaaS) vs hosted email (SaaS). Twist: data and who can access it are always yours.
  3. `deployment`: public / private / hybrid — Brightwater goes hybrid (booking public, Records on-prem, joined by a secure link) — angle: a hospital group's private cloud for regulated data.
  4. `nfv`: functions as software (VNFs, chaining) — "A branch office without boxes" — angle: a cloud load balancer that exists in minutes, which sets up Part 2.
  5. `scaling`: up vs out, scalability vs elasticity — vaccination season with the autoscaling numbers — angle: Dana adds a server by hand every March (scalable, not elastic).
  6. `multitenancy`: shared hardware, isolated tenants; noisy neighbours — the booking VM on a host with strangers — angle: apartment building (walls = hypervisor, door locks = identity) and where the analogy breaks (data-location rules).
- Slow: the responsibility stack, one row per beat; the autoscaling rule's thresholds.
- Predicts: ~5 min "Dana patches the operating system every month. Which service model?" (IaaS). ~10 min "Servers average 75% for 5 minutes at 9 a.m., then 10% at 11 p.m. What does the rule do each time?"

**Part 2: Building Brightwater's VPC** (~13.5 min)
- Cold open: the booking database must download patches at 2 a.m., but nobody on the internet may ever reach it. How can both be true?
- Payoff: "One night's traffic at Brightwater's VPC" (`gateways`). A customer comes in through the internet gateway, the database's update goes out through the NAT gateway, and a stranger's probe dies at the security list and the security group.
- Scenes:
  1. `vpc`: VPC 10.20.0.0/16 with public 10.20.1.0/24 and private subnets. Route table field by field (destination, target, the local route, 0.0.0.0/0 → internet gateway). One route line is the whole difference between public and private. Angle: a management subnet with no internet route at all. Mistake: "public" belongs to the subnet's route, not to the server.
  2. `gateways`: internet gateway (two-way) vs NAT gateway (outbound only). Translation table step by step: 10.20.2.15:50123 → public address:port, then the reply mapped back ("One update request, translated"). Angle: an inbound connection to the database finds no mapping and is dropped. Twist: the NAT gateway itself sits in the public subnet.
  3. `sg-lists`: stateful group vs stateless numbered list. Follow one request and its reply through both. Brightwater: "Layering both for the booking database" (TCP 5432 only from the web-servers group). Angle: a list missing the return rule for ephemeral ports breaks replies (Lab 9's stateless-list lesson). Mistake: forgetting that stateless means "write the reply rule too".
  4. `connectivity`: site-to-site VPN vs Direct Connect — Brightwater chooses the VPN (Lab 10) — angle: if all records moved to the cloud, Direct Connect with the VPN as backup. Twist: Direct Connect isn't encrypted by default.
  5. `compare`: one night's traffic as the payoff.
- Slow: route-table rows, NAT table rows, rule evaluation in both directions.
- Predicts: ~5 min "The update server's reply reaches the NAT gateway's public port. Where does it go next?" ~10 min "The security list allows inbound 443 but has no outbound rule for high ports. Does the booking page load?" (no).

---

### 1.4 Ports, Protocols, Services, and Traffic Types — two parts

**Split:** after `core-services`. Part 1 = how ports work + the services every user touches. Part 2 = operations protocols, tunnels, traffic types, and the secure-pairs review.

**Part 1: Doors and everyday services** (~16.5 min)
- Cold open: a firewall log line, `DENY TCP 192.168.10.11:51544 → 10.20.1.10:443` (`ports-map` example). Who is asking, for what, and why was it refused?
- Payoff: read every field and write the fix against the server's port, not the client's.
- Scenes:
  1. `ports-map`: service vs protocol vs port; ephemeral → well-known; the reply swaps them (socket pair) — the ticket — angle: two browser tabs to one server use two client ports. Mistake: a rule written for the client's ephemeral port.
  2. `ip-types`: the IP protocol field (1/6/17/47/50/51), why each service picks TCP or UDP — "Why ping can fail when the web page works" — angle: a DNS lookup (tiny, UDP) vs an X-ray download (TCP). Twist: only TCP and UDP have ports.
  3. `remote-access`: Telnet 23 / SSH 22 / RDP 3389 (+VNC) — Dana's management rules — angle: a Telnet password readable in Simulation vs SSH (Lab 12).
  4. `file-transfer`: FTP 21 control + 20 data (active), SFTP 22, FTPS, TFTP 69, SMB 445 — Lab 11's TFTP backup exposes R1's VPN key — angle: a booting IP phone pulls its config with TFTP. Mistakes: SFTP vs FTPS, FTP vs TFTP.
  5. `web-email`: HTTP 80 / HTTPS 443; mail submission 587 → relay 25 — "One reminder email's journey" — angle: the booking page's certificate check. Twist: server-to-server mail stays on 25.
  6. `core-services`: DNS UDP/TCP 53, DHCP Discover-Offer-Request-Ack on 67/68, NTP 123 strata — "The laptop that broke every website" (clock wrong) — angle: DORA for a new exam-room PC.
- Slow: the socket pair, field by field; the four DORA messages with their source/destination addresses and ports (0.0.0.0:68 → 255.255.255.255:67).
- Predicts: ~5 min "What are the source and destination ports on the reply?" (443 → 51544). ~10 min "A booting phone has no account anywhere. Which file protocol?" (TFTP). ~15 min "Only HTTPS fails, on one laptop. Which service?" (time).

**Part 2: Watching, tunnelling, and who gets the packet** (~15.5 min)
- Cold open: the new phones ring and connect, but nobody hears anything (`voice`).
- Payoff: SIP on 5060 is allowed but RTP's high UDP ports aren't. The video closes on the full rule list for the booking server (`secure-pairs`).
- Scenes:
  1. `monitoring`: SNMP poll UDP 161 vs trap 162, MIB; syslog 514 severities 0–7 — "One switch port failing, seen two ways" — angle: the severity table read from 0 (emergency) to 7 (debugging) with one real message for each of three levels. Twist: SNMPv3 keeps 161/162.
  2. `directory-db`: LDAP 389 / LDAPS 636 / SQL Server 1433 — "One login, one directory" — angle: only the app server reaches 1433.
  3. `voice`: SIP 5060/5061 sets up the call, RTP carries the audio — the silent phones — angle: signalling vs media as two separate doors.
  4. `tunnels`: GRE 47, IPsec IKE UDP 500/4500, ESP 50, AH 51; tunnel vs transport mode. Packet layouts field by field (`tunnel-packets`). Brightwater: firewall rules for the Lab 10 VPN. Angle: AH breaks behind NAT, ESP survives inside UDP 4500. Mistake: "allow TCP 50".
  5. `traffic-types`: unicast / broadcast / multicast / anycast — ARP broadcast vs ping unicast in Simulation (Lab 11) — angle: an anycast DNS resolver answered by the nearest site. Twist: IPv6 has no broadcast.
  6. `secure-pairs` + `compare`: rules for the booking server — angle: the audit finding (Telnet + SNMPv2c "public" → SSH + SNMPv3).
- Slow: GRE/ESP/AH layouts; the IKE → ESP sequence.
- Predicts: ~5 min "A fan fails. Who starts the message, and on which port?" (agent, trap 162). ~10 min "The firewall allows UDP 500 only. Does the tunnel form? Does data flow?" ~15 min port → service lightning round.

---

### 1.5 Transmission Media and Transceivers — two parts (grey)

**Split:** after `fiber-connectors`. Cables and connectors, then the modules, ratings, and wireless links.

**Part 1: Copper and glass** (~15 min)
- Cold open: exam room 4's X-rays crawl, though the PC and the switch both do 1 Gbps. The port shows 100 Mbps (`twisted-pair`).
- Payoff: the wall jack's label says Cat 5. The cable caps the speed, and the port is what reveals it.
- Scenes:
  1. `twisted-pair` (opened by `choosing-media`'s five questions): why twists cancel noise, UTP vs shielded (grounding), the category ladder, RJ45 vs RJ11 — the slow exam room — angle: shielded cable in the kennel near motors, and why ungrounded shield is worse.
  2. `ethernet-standards`: decode speed + BASE + medium; 90 + 10 m; autonegotiation and duplex mismatch — reading SW1's a-full / a-100 (Lab 16) — angle: "10GBASE-LR, which cable?" Twist: hard-setting one end only.
  3. `coax`: RG-6/RG-59, F-type vs BNC, DOCSIS → modem → RJ45 — Brightwater's backup line — angle: a camera run on BNC.
  4. `fiber`: core and cladding; single-mode 9 µm vs multimode 50/62.5 µm; modal dispersion step by step; wavelengths — kennel annex at 250 m — angle: a 2 km campus link, single-mode only. Mistake: mixing fiber type and optic.
  5. `fiber-connectors`: SC / LC / ST / MPO, TX→RX polarity, UPC vs APC — "Patching the annex link" (dark until the LCs are swapped) — angle: an MPO trunk for 40/100G.
- Slow: modal dispersion (one path vs many bouncing paths); decoding three standard names.
- Predicts: ~5 min "A 120 m Cat 6a run. 10 Gbps?" (no, over the 100 m budget). ~10 min "Multimode reaches 250 m. Why might Dana still choose single-mode?" (future speed + expensive conduit).

**Part 2: Optics, ratings, and the air** (~13.5 min)
- Cold open: the contractor's quote uses cheaper CM-rated cable above the annex's drop ceiling (`plenum`).
- Payoff: the ceiling is a return-air plenum, so it must be CMP. The video ends with the annex link's full spec (OS2, LC, 10GBASE-LR SFP+, plenum-rated fiber).
- Scenes:
  1. `transceivers`: SFP/SFP+/SFP28/QSFP+/QSFP28; the matching rules (protocol, speed, wavelength, fiber type) — ordering optics for the annex — angle: a Fibre Channel SFP in an Ethernet switch.
  2. `dac`: twinax with built-in ends — the storage server 1 m below its switch — angle: a 15 m run → AOC or optics.
  3. `plenum`: CMP / CMR / CM; higher replaces lower — the annex ceiling — angle: a riser shaft between floors.
  4. `wifi`: 802.11 letters → bands → Wi-Fi numbers — faster exam-room Wi-Fi (40 MB X-rays) — angle: the old 802.11g card reader. Twist: listed speeds are shared and theoretical.
  5. `cellular-satellite`: 4G/5G; GEO vs LEO — the mobile vet van — angle: 5G as the clinic's backup line.
  6. `compare`: the 1.5 km 10 Gbps warehouse.
- Slow: GEO latency arithmetic (about 35,800 km up and down, twice for a round trip ≈ 0.5 s before processing, so ~600 ms).
- Predicts: ~5 min "An SR optic on single-mode cable. Link?" ~10 min "A video consult over a GEO dish. What will the vet notice?"

---

### 1.7 IPv4 Addressing and Subnetting — two parts + a worked-examples video

**Split:** after `network-broadcast`, which is the chapter's own seam. Pages 1–4 read one address; pages 5–10 carve and classify blocks. `patterns` (1,504 words, ten worked patterns) and `scenarios` are a natural **worked-examples video**: slower, no new concepts, a pause after every pattern.

**Part 1: Reading an IPv4 address** (~15–16 min)
- Cold open: `scenarios` Scenario 2. A PC at 192.168.10.70 with mask 255.255.255.192 and gateway 192.168.10.1 can't reach the internet or FrontDesk.
- Payoff: AND it out. Its network is .64, the gateway .1 lives in another block, so the mask is wrong.
- Scenes:
  1. `ipv4-anatomy`: 32 bits, four octets, network part vs host part, the mask — FrontDesk 192.168.10.11/24 — angle: a street | house card, and where that analogy breaks. Mistake: a wrong mask flips the local-or-remote decision.
  2. `binary`: place values 128…1, the subtraction method, the nine legal mask octets, powers of two — convert 77 and 192 — angle: 240 and 248 as masks.
  3. `masks-cidr-notation`: prefix ↔ mask, host count 2^h − 2, AND bit by bit — "Is ExamRoom local?" — angle: the same AND with /26 puts .11 and .70 in different networks.
  4. `network-broadcast`: block size = 256 − mask octet, count to the network, broadcast, usable — 192.168.10.77/27 (block 32 → .64–.95) — angle: 172.16.45.200/20 (block in the third octet). Then /30, /31, /32.
- Slow: everything here is slow. Each binary conversion and each AND is shown bit by bit.
- Predicts: ~5 min "Write 200 in binary" (11001000). ~10 min "/26: are .11 and .70 on the same network?" ~15 min solve the cold open before the reveal.

**Part 2: Carving, combining, and special addresses** (~18 min)
- Cold open: Dana gets one /24 (172.16.40.0/24) for a new building with three departments and a router link (`vlsm`). Can it all fit without waste?
- Payoff: the VLSM plan (/25, /26, /27 and a /30, largest first), and the leftover space that later takes a /28 for imaging.
- Scenes:
  1. `subnetting`: borrow b bits → 2^b subnets of 2^h − 2 hosts — 192.168.10.0/24 into four /26s — angles: "at least 50 hosts" (/26) and "5 subnets" (/27).
  2. `vlsm`: largest first, the boundary rule — the new building — angle: the parking-lot analogy mapped. Mistake: allocating small subnets first fragments the block.
  3. `classes`: the leading bits 0 / 10 / 110 / 1110 / 1111 — "Name the class" — sets up why CIDR replaced classes.
  4. `cidr`: summarization by shared bits — 10.1.0.0–10.1.3.0 → /22 — angle: 10.1.1–10.1.4 don't summarize cleanly. A /23 misses two; a /21 claims networks that aren't there.
  5. `private-public`: RFC1918, documentation ranges, CGNAT — classify the clinic's addresses.
  6. `apipa-loopback`: 169.254 = DHCP failed; 127/8; a router loopback interface is a different thing — "Three tickets, three addresses".
  7. `scenarios` 1, 3, 4: which printer address is usable, two hosts on a /23, the meeting room with APIPA.
- Slow: the VLSM table row by row with boundaries; the summary's shared-bit count in binary.
- Predicts: ~5 min "5 subnets from a /24: which prefix?" ~10 min "Allocate the /27 before the /25. What goes wrong?" ~15 min "Is 10.1.0.0/23 a valid summary for the four LANs?"

**Worked-examples video: Subnetting workout** (~18 min, flagged)
- Built from `patterns` 1–10. Each pattern runs ~1.5–2 min: the setup, the three numbers (h, b, block size), the answer, then "your turn" with a near-twin problem (pause, then reveal).
- Cold open: 10.20.37.5/21 asks four questions at once (Pattern 2). Payoff: every pattern reduces to h, b, and the block size.
- Pause roughly every 2 minutes. Here that's the point, so it's exempt from the 4–5 minute rule. The video can be watched one pattern at a time, so give each pattern a chapter marker.

---

### 1.8 Modern Network Environments — two parts

**Split:** by theme rather than strict page order. Part 1 = software-run networks and security architectures (`why-modern`, `sdn`, `iac`, `source-control`, `sd-wan`, `zero-trust`, `sase-sse`). Part 2 = new wrappers and new addresses (`vxlan`, `ipv6`, `ipv6-transition`). This moves `vxlan` next to the IPv6 tunnelling it resembles: both put a packet inside another, with field-by-field headers.

**Part 1: Networks run by software** (~19 min)
- Cold open: Brightwater has three clinics and hundreds of devices. A security alert names an infected laptop's MAC; by hand it's switch by switch (`sdn` "Quarantine a laptop: two ways").
- Payoff: one controller policy quarantines it in seconds. The close shows the three clinics run from an orchestrator, a repository, and one policy everywhere (`sase-sse`).
- Scenes:
  1. `why-modern`: data / control / management planes + APIs — "One change, three planes, on R1" — angle: a switch keeps forwarding while you're locked out of SSH.
  2. `sdn`: controller, northbound vs southbound — the quarantine — angle: a navigation app mapped (central map = controller, cars = data plane). Twist: SDN vs NFV.
  3. `iac`: declarative + idempotent; a playbook line by line; drift — NTP on 300 routers (25 hours by hand) — angle: drift detection finds the two routers that were offline. Mistake: automation repeats an error just as fast.
  4. `source-control`: commit, branch, merge request, conflict — adding a VLAN at North — angle: rolling back a bad change.
  5. `sd-wan`: overlay; transport agnostic, application aware, ZTP, central policy — the three clinics' policy table read field by field — angle: the old hairpin of cloud traffic through HQ.
  6. `zero-trust`: PDP / PEP, every request verified — Dr. Patel opens Records from home — angle: the hotel key-card analogy mapped. Twist: ZTNA vs VPN.
  7. `sase-sse`: PoPs; SWG, CASB, ZTNA, FWaaS; SASE = SD-WAN + SSE — one policy, everywhere.
- Predicts: ~5 min "The controller goes offline. Does traffic stop?" ~10 min "Run the playbook a second time. What changes?" (nothing: idempotent). ~15 min "What does the enforcement point check before Dr. Patel's request reaches Records?"

**Part 2: New wrappers, new addresses — VXLAN and IPv6** (~14–15 min)
- Cold open: two cloud customers both chose 10.0.0.0/24, and IPv4 itself has run out. How do networks cope with clashing and missing addresses?
- Payoff: VNIs 10001 and 10002 keep the customers apart; an IPv6-only phone reaches an IPv4-only server through NAT64.
- Scenes:
  1. `vxlan`: why (VM mobility, the 4,094-VLAN limit); VTEP; 24-bit VNI; the outer Ethernet / IP / UDP 4789 / VXLAN header / original frame, field by field; ~50 extra bytes → MTU — "Following one frame across the fabric" — angle: "two customers, one fabric". Mistake: VLAN vs VXLAN.
  2. `ipv6` (part 1): hex → bits, the shortening rules (leading zeros, one ::), expansion worked twice, an address that can't exist — angle: Brightwater's /48 → /64 plan with the count 2^(64 − 48).
  3. `ipv6` (part 2): types (global, link-local, unique local, multicast, anycast, no broadcast) + EUI-64 step by step on 00:1b:63:84:45:e6 — angle: the link-local fe80:: address every interface gets (Lab 23).
  4. `ipv6-transition`: dual stack, 6in4 (protocol 41) and the tunnel MTU, NAT64 + DNS64 with 198.51.100.10 → c633:640a worked hex digit by hex digit.
- Slow: VXLAN headers; IPv6 shortening/expansion; EUI-64; the DNS64 hex conversion.
- Predicts: ~5 min "VM-A and VM-B share VNI 5010 on different racks. Which addresses does a spine switch see?" (the VTEPs'). ~10 min "Expand 2001:db8::a:0:5."
- Flag: the IPv6 shortening + EUI-64 + /48 maths could also be a 5–6 minute worked-examples segment.

---

### 2.1 Routing Technologies — two parts

**Split:** after `bgp`. Part 1 = where routes come from. Part 2 opens with `route-selection` (which ties every protocol together through the AD table), then what the router does to and for traffic: NAT/PAT, FHRP, subinterfaces.

**Part 1: How routers learn routes** (~17.5 min)
- Cold open: the HQ–South link fails. With static routes South goes dark; with OSPF traffic reroutes through North.
- Payoff: HQ's route changes to [110/3] via North (Lab 26).
- Scenes:
  1. `routing-basics`: reading one line field by field, `O 10.2.0.0/24 [110/2] via 172.16.2.2, 00:04:11, Gi0/1` — angle: C and L lines on R1.
  2. `static-routing`: static, default, floating static (AD) — the backup ISP's floating default at AD 250 (Lab 27) — angle: R1's default to the ISP. Twist: a static route stays while its interface is up, even if the far end is dead.
  3. `dynamic-routing`: neighbours → exchange → calculate → keep checking; IGP/EGP; distance vector / link state / path vector — angle: road signs vs a full map.
  4. `ospf`: router ID, hellos, LSAs, SPF, cost = 100 Mbps ÷ bandwidth, areas — costs across the three clinics — angle: adding `ip ospf cost 10` steers the path.
  5. `eigrp`: topology table, successor, feasible successor + feasibility check — two paths to a branch (130,816 vs 156,160) — angle: a path that fails the check isn't a ready backup.
  6. `bgp`: AS, TCP 179, AS path, policy; eBGP 20 / iBGP 200 — when Brightwater would need BGP — angle: two providers chosen by policy, not speed.
- Slow: the route line; OSPF path-cost sums; the EIGRP feasibility check.
- Predicts: ~5 min "Read this route line: what's 110 and what's 2?" ~10 min "Shut HQ–South. What does HQ's route to South become?" ~15 min "Is the backup path a feasible successor?"

**Part 2: Choosing, translating, and sharing the gateway** (~13 min)
- Cold open: "Three routes, one packet" (`route-selection`). A packet for 10.1.2.5 matches a static /22 [1/0] and an OSPF /24. Which wins?
- Payoff: longest prefix wins. The close follows one packet end to end: it leaves through the HSRP virtual gateway, takes the longest-prefix route, and is translated by PAT on the backup line.
- Scenes:
  1. `route-selection`: longest prefix → AD → metric; the AD table — three routes, one packet — angle: S 10.20.0.0/16 vs O 10.20.30.0/24. Mistake: "AD beats prefix length".
  2. `nat-pat`: inside local / inside global; translation table field by field — two PCs, one public address (both from port 49200) — angle: port forwarding to an inside server. Twist: NAT isn't a firewall.
  3. `fhrp`: virtual IP + virtual MAC, priority, preemption, hold time; HSRP / VRRP / GLBP — NewBldg + BldgR2 sharing VIP 172.16.40.1 (Lab 28) — angle: a load balancer's VIP.
  4. `subinterfaces`: dot1Q subinterfaces, router on a stick — the new building on one cable (G0/0.10/.20/.30) — angle: where SVIs do better (chapter 2.2).
- Slow: the NAT table rows; the HSRP failover timeline.
- Predicts: ~5 min "Both PCs used source port 49200. What does R1 do?" ~10 min "The old active router comes back with preempt off. Who's active?"

---

### 2.2 Switching Technologies and Features — two parts

**Split:** at `link-aggregation`. VLAN plumbing first, then links and loops.

**Part 1: VLANs, trunks, and SVIs** (~16.5 min)
- Cold open: an IP phone and the PC behind it share one cable and one switch port, yet end up in different subnets. How?
- Payoff: the voice VLAN sequence (PoE → CDP/LLDP-MED → tagged voice with CoS 5 → each device gets DHCP from its own scope).
- Scenes:
  1. `switching-basics` → `vlans`: a VLAN = a broadcast domain; vlan.dat — three departments on one switch — angle: deleting VLAN 30 leaves its ports inactive (Lab 29).
  2. `trunking`: the 4-byte 802.1Q tag field by field (TPID 0x8100, 3-bit priority, 12-bit VLAN ID → 4,094) — angle: `allowed vlan 70` replaces the list (the 3.1 incident).
  3. `native-vlan`: untagged frames, mismatch, double tagging — angle: the CDP native VLAN mismatch message.
  4. `voice-vlan`: the four-step sequence — CoreSW + the 7960 phone (Lab 31) — angle: what the PC's untagged frames do.
  5. `svi`: interface vlan N; when an SVI is up — router on a stick vs SVIs (table) — angle: a single management SVI on a layer 2 switch.
- Slow: the tag fields; the SVI up/down conditions.
- Predicts: ~5 min "A VLAN 20 frame crosses the trunk. What's in the tag?" ~10 min "Native VLAN 1 at one end, 999 at the other. What happens to untagged traffic?" ~15 min "The last port in VLAN 50 goes down. SVI state?" (up/down).

**Part 2: Links and loops** (~15 min)
- Cold open: two cables join BldgSW and BldgSW2, yet one port blocks and the link is congested.
- Payoff: LACP Po1. Both cables carry traffic, and spanning tree sees one link (Lab 30).
- Scenes:
  1. `link-aggregation`: LACP active/passive vs on; per-conversation hashing; matching settings — two links become one — angle: a mismatched member is suspended.
  2. `speed-duplex`: autonegotiation; the mismatch signature — "reading the evidence" (CRC on one side, late collisions on the other).
  3. `spanning-tree`: no TTL → storms, MAC flapping — angle: a storm drawn frame by frame.
  4. `stp-election`: bridge ID field by field (priority + VLAN + MAC), root → root ports → designated → block — the triangle — angle: "a slower link changes the root port" (19 vs 4 + 4). Then RSTP, PortFast + BPDU guard.
  5. `mtu`: 1,500 / 1,518 / 1,522; jumbo 9,000; ping -f -l 8972 (9000 − 20 − 8) — planning jumbo frames for storage.
- Slow: the four election steps with costs; the MTU header arithmetic.
- Predicts: ~5 min "CRC on the switch, half duplex on the PC. Which side is misconfigured?" ~10 min "Who blocks?" (the `compare` drill). ~14 min "Jumbo frames set everywhere except one switch. What works?" (small pings work, big transfers fail).

---

### 2.3 Wireless Devices and Technologies — two parts

**Split:** at `encryption`. The RF and naming layer first, then security and management.

**Part 1: The air — bands, channels, and names** (~17.5 min)
- Cold open: twice a day, North clinic tablets drop off Wi-Fi. The AP log says "radar detected on channel 100, moving to channel 40" (`regulatory`).
- Payoff: that's DFS doing its job; choose a non-DFS channel near the airport.
- Scenes:
  1. `wireless-basics`: shared air, half duplex, CSMA/CA.
  2. `bands`: 2.4 / 5 / 6 GHz; band steering — the waiting room (802.11g card reader) — angle: 6 GHz is Wi-Fi 6E/7 only and needs WPA3.
  3. `channels`: 5 MHz spacing vs ~20 MHz width → only 1/6/11; co-channel vs adjacent-channel; channel width — a busy floor vs a single office — angle: the `channel-overlap` planner with 1/3/5.
  4. `regulatory`: regulatory domain; 802.11h = DFS + TPC — the AP that keeps moving.
  5. `ssid`: SSID / BSSID / ESSID; reading a scan table column by column — angle: Lab 32, two APs with one SSID = one ESSID, two BSSIDs. Twist: a hidden SSID protects nothing.
  6. `network-types`: infrastructure / ad hoc / point to point / mesh — the kennel yard — angle: a bridge to the rented office.
  7. `antennas`: dBi, omni vs patch/Yagi/dish, polarization — three placements.
- Slow: the 1/6/11 arithmetic; the scan table.
- Predicts: ~5 min "Three APs on 1, 3, 5. Better or worse than 6, 6, 6?" ~10 min "The scan shows Brightwater-Staff three times. How many APs?" ~15 min "A 40 m corridor with the AP at one end. Which antenna?"

**Part 2: Locking and running Wi-Fi** (~14 min with the design walkthrough)
- Cold open: "the vet who left" on bad terms, and her phone still connects.
- Payoff: with Enterprise, disabling one account locks out only her (Lab 34).
- Scenes:
  1. `encryption`: WPA2 AES-CCMP and the 4-way handshake → offline guessing; WPA3 SAE, PMF, forward secrecy, transition mode — upgrading Brightwater — angle: an open café network with OWE.
  2. `authentication`: PSK vs 802.1X (supplicant / authenticator / RADIUS), EAP types — the vet who left — angle: StaffLaptop's login through WLC1 + AuthServer.
  3. `guest`: SSID + VLAN + ACL + client isolation; the captive portal sequence — Brightwater-Guest on VLAN 30 — angle: a portal is admission, not encryption.
  4. `ap-types`: autonomous vs lightweight; CAPWAP 5246/5247; local mode vs FlexConnect — WLC1 + LAP1/LAP2 (Lab 33) — angle: a branch on FlexConnect.
  5. `compare`: the 40-AP school design walked in order.
- Predicts: ~5 min "An attacker captured a WPA2-Personal handshake. What can they do at home?" ~10 min "Guests join an open SSID behind a portal. Can a neighbour read their traffic?"

---

### 2.4 Physical Installations — two parts (grey)

**Split:** at `ups`. The space first, then power, climate, and fire. Part 2 holds three calculations, so it's a good **worked-examples** candidate.

**Part 1: The closet — cables, racks, and air** (~14.5 min)
- Cold open: North clinic's new second floor. The farthest room is ~120 m of cable route from the network room (`mdf-idf`).
- Payoff: an IDF on the floor, a fiber backbone, horizontal runs under 90 m.
- Scenes:
  1. `physical-basics`: desk → patch cord → jack → horizontal → patch panel → switch → backbone.
  2. `mdf-idf`: demarc, MDF vs IDF, the 90 m limit — North's second floor — angle: the post-office analogy mapped.
  3. `racks`: 19 in, 1U = 1.75 in; 2-post / 4-post / cabinet / wall — sizing IDF-2 (7U + growth → 12U) — angle: Lab 36's rack elevation.
  4. `airflow`: hot/cold aisle, blanking panels, port-side intake vs exhaust — the top-of-rack switch — angle: a missing blanking panel recirculates hot air.
  5. `cabling` + `lockable`: punch-down, patch panels, fiber panels and bend radius; locks — an IDF in a storeroom — angle: console password recovery is why the lock matters.
- Predicts: ~5 min "7U today plus growth. 12U or 24U?" ~10 min "The switch's ports face the hot aisle. Intake or exhaust model?"

**Part 2: Power, climate, and fire** (~12.5 min)
- Cold open: "Will this rack trip the breaker?" (`power`). 2,400 W on a 120 V, 20 A circuit.
- Payoff: 20 A is over the 16 A continuous limit; at 208 V it's ~11.5 A.
- Scenes:
  1. `ups`: sag / surge / blackout; standby vs line-interactive vs online; VA vs W; sizing — a UPS for IDF-2 (~420 W + headroom) — angle: Lab 36's 930 W → 1,500 VA / 1,350 W.
  2. `power`: PDU types; amps = W ÷ V; the 80% rule; 120/208/230 V; BTU/h = W × 3.412 — the breaker example — angle: why two circuits aren't A/B redundancy.
  3. `environment`: 18–27 °C at the intake, 40–60% RH — the summer closet (31 °C, 25% RH) — angle: condensation at the other extreme.
  4. `fire`: the fire triangle; wet / dry / pre-action / deluge; clean agents; Class C; EPO — choosing for the North clinic — angle: why deluge is wrong for IT.
- Slow: every calculation shown in full.
- Predicts: ~5 min "930 W on 120 V: how many amps, and what share of a 15 A circuit's 12 A limit?" (7.75 A, ~65%). ~10 min "Pre-action vs dry pipe for the MDF?"

---

### 3.1 Organizational Processes and Procedures — two parts

**Split:** at `lifecycle`. Knowing what exists vs changing it safely. The chapter's own intro (`why-processes`) draws this line.

**Part 1: Knowing what you have** (~17 min)
- Cold open: the 2 a.m. call. The on-call tech has never been inside the building, and the second floor is dark (`why-processes`).
- Payoff: with the documents, the fault is found in minutes ("one fault, four documents").
- Scenes:
  1. `diagrams`: physical / logical / rack / cable map — room 214's PC traced through four documents — angle: reading a rack diagram's U positions.
  2. `layer-diagrams`: L1 / L2 / L3 views and the commands that reveal each — the `layer-views` North clinic — angle: Lab 38's CDP-built diagram (PCs don't appear).
  3. `inventory`: hardware, software, licensing, warranty; RMA — the vulnerability announcement (3560 below 15.2(7)) — angle: perpetual vs subscription licences.
  4. `ipam`: the duplicate .40 label printer — angle: a subnet-full warning.
  5. `sla`: uptime arithmetic, exclusions, independent links — 99.9% vs 99.99% per 30-day month — angle: two providers in parallel.
  6. `survey`: predictive / passive / active; dBm; −67 dBm — room 218 at −78 dBm — angle: re-survey after building work.
- Slow: 0.001 × 30 × 24 × 60 = 43.2 min; the parallel-links product.
- Predicts: ~5 min "Which document tells you the patch-panel port?" (cable map). ~10 min "How much downtime does 99.95% allow per 30-day month?" ~15 min "A printer was typed in as .40 'because it looked free'. What would IPAM have shown?"

**Part 2: Changing it safely** (~13 min)
- Cold open: the trunk that broke the second floor, `switchport trunk allowed vlan 70` (`change-management`).
- Payoff: CR-1042's test plan catches it and the backout restores it (Lab 39).
- Scenes:
  1. `lifecycle`: EOL vs EOS; decommissioning (clear / purge / destroy) — retiring SW1 — angle: OldSW's write erase + delete vlan.dat (Lab 40).
  2. `software`: patch vs OS vs firmware; release notes → hash → lab test → stage → rollback image — angle: a CVSS score deciding urgency.
  3. `change-management`: request → assess → plan + backout → CAB → window → verify → document; standard / normal / emergency — the trunk incident — angle: an emergency change documented afterwards.
  4. `config-management`: production / backup / golden; drift; running vs startup — the golden access switch — angle: an unsaved description vanishing at reboot.
- Predicts: ~5 min "Past EOS but still on sale. Can you get patches?" ~10 min "Assigning a new hire's port to VLAN 10: which change type?" (standard).

---

### 3.2 Network Monitoring Technologies — two parts

**Split:** after `port-mirroring`. Collection methods vs turning data into alerts and views.

**Part 1: What the network can tell you** (~17 min)
- Cold open: every afternoon the 100 Mbps internet link hits 95% (`flow`). SNMP says it's full, but who is filling it?
- Payoff: flow data shows one back-office PC sending ~120 GB to a cloud backup service.
- Scenes:
  1. `why-monitor`: poll vs push.
  2. `snmp`: manager / agent / MIB, the OID tree, Get / GetNext / GetBulk / Set; utilisation = Δbytes × 8 ÷ (seconds × speed) — "how busy is the backbone?" (Gi0/2, 75,000,000 bytes in 300 s) — angle: a 32-bit counter wrap and why HC counters exist.
  3. `snmp-security`: traps / informs (162); v1 / v2c communities; v3 auth vs priv levels — "the same read-only access, two ways".
  4. `flow`: the key fields of a flow, export timers, NetFlow / IPFIX / sFlow — the slow afternoon — angle: a compromised printer beaconing.
  5. `packet-capture`: pcap, capture vs display filters — "the request nobody answers" (three SYNs, no SYN-ACK).
  6. `port-mirroring`: SPAN / RSPAN / ERSPAN, oversubscription (4 Gbps into 1 Gbps), taps — the failing X-ray uploads — angle: errored frames never reach a SPAN port.
- Slow: the utilisation formula with real numbers; the flow key fields.
- Predicts: ~5 min "Two readings 300 s apart. Utilisation?" ~10 min "Flow shows who and how much. Can it show the file name?" ~15 min "Mirror four busy 1 G ports to one 1 G port. What's lost?"

**Part 2: From data to warnings** (~12.5 min)
- Cold open: 3 a.m., backbone at 11%. A static 70% threshold stays silent. Should it?
- Payoff: the baseline (5 + 3 × 2 = 11%) flags it, and also 92% at 2 p.m. against 66 + 3 × 6 = 84%.
- Scenes:
  1. `baselines`: mean and SD; static vs dynamic; durations, severities, alert fatigue — "two hours, two limits".
  2. `logs`: syslog 514 / TLS 6514, SIEM collect → normalise → correlate → alert — "one timeline" (07:40 Gi0/2 down) — angle: the correlation rule on dana's failed then successful logins.
  3. `api`: polling an API, webhooks — "one alert, three systems" (VPN down 3 minutes).
  4. `discovery`: ping sweep / SNMP / CDP-LLDP / ARP-MAC / scans — the mystery device on Fa0/15 identified by its OUI.
  5. `solutions`: traffic / performance / availability / configuration; synthetic transactions — "one problem, four views" (jitter 45 ms at 2 p.m.).
- Predicts: ~5 min "Mean 66, SD 6, k = 3, reading 80%. Alert?" (no). ~10 min "Why is IDF2SW silent in the collector during the outage?"

---

### 3.3 Disaster Recovery Concepts — two parts (grey)

**Split:** at `high-availability`. Recovering after the fact vs not going down, then running and testing recovery.

**Part 1: How much can we afford to lose?** (~16 min)
- Cold open: ransomware hits two clinics on the same Friday. Clinic A's backups sit on a drive in the same server (`why-dr`).
- Payoff: 3-2-1 with an immutable copy, and Brightwater's records server meeting its RPO and RTO.
- Scenes:
  1. `why-dr`: disaster, DR vs BC vs backups vs HA.
  2. `rpo-rto`: RPO backwards, RTO forwards; BIA and MTD — the records server (RPO 1 h vs a nightly 1 a.m. backup; ~6 h restore vs an 8 h RTO) — angle: the booking system's 15 min / 4 h targets. Mistake: starting the RTO clock at "we noticed".
  3. `mttr-mtbf`: MTBF as a population average; MTTR's five parts; availability = MTBF ÷ (MTBF + MTTR) — a spare on the shelf (50,000 h with 30 h vs 1 h repair) — angle: two units in parallel, 1 − (1 − A)².
  4. `backups`: full / incremental / differential with growing GB; snapshots; sync vs async replication; replication copies ransomware; 3-2-1 + immutable — angle: switch configs and vlan.dat (Lab 45's surprise).
  5. `dr-sites`: cold / warm / hot from RTO and RPO; cloud DR — Brightwater's three systems.
- Slow: the RPO/RTO timeline (`rpo-rto-check`); the availability division; which backup sets a Thursday restore needs.
- Predicts: ~5 min "Nightly 1 a.m. backup, server dies at 11 p.m. How much data is lost?" ~10 min "Restore Thursday from incrementals vs differentials. Which sets?" ~15 min "RTO 4 h, RPO 15 min. Which site type?"

**Part 2: Staying up, getting back, proving it** (~12.5 min)
- Cold open: two edge routers share traffic, each at 60%. One fails (`active-modes`).
- Payoff: the survivor needs 120%, hence the "each under 50%" rule. The close is the restore test: 7 h 40 min against an 8 h RTO, too close.
- Scenes:
  1. `high-availability`: redundancy by layer, N+1, failover/failback — the SPOF hunt (CoreSW first) — angle: what HA can't protect against (ransomware, a bad change copied to both).
  2. `active-modes`: heartbeats, hold time, state sync, split brain, quorum — the capacity trap — angle: HSRP failover in ~10 s (Lab 46).
  3. `recovery`: declaring; dependency order power → core → DNS/DHCP/NTP → authentication → data → apps — "the order against the clock" (MDF floods at 6 a.m.) — angle: communicating without email.
  4. `testing`: tabletop with injects vs validation tests; after-action report — the Brightwater tabletop — angle: the restore test.
- Predicts: ~5 min "Each router at 60%, one fails. Then what?" ~10 min "Put these in recovery order: apps, DNS, power, core."

---

### 3.4 IPv4 and IPv6 Network Services — two parts

**Split:** at `dns-lookup`. Addresses (DHCP, SLAAC) vs names and time (DNS, hosts, NTP/PTP/NTS).

**Part 1: Handing out addresses** (~15.5 min)
- Cold open: after DHCP moves to CoreServices, laptops are fine but every new printer in VLAN 70 shows 169.254 (`dhcp-relay`).
- Payoff: `ip helper-address` on Vlan70; the giaddr picks the PRINTERS scope (Lab 47).
- Scenes:
  1. `services`: the three questions (address, name, time).
  2. `dhcp-scope`: range, mask, options, lease; exclusions; reservations — planning the printers scope — angle: a conflict from a missing exclusion.
  3. `dhcp-lease`: T1 at 50% (unicast), T2 at 87.5% (broadcast), expiry; the options table field by field (3, 6, 15, 42, 43, 51, 66, 150) — "two waiting rooms, two symptoms" — angle: 1-day vs 8-day defaults.
  4. `dhcp-relay`: relay step by step with giaddr; option 82 — APIPA in one VLAN only — angle: a server with no matching scope silently ignores the request.
  5. `slaac`: RS/RA, prefix + gateway, DAD; the M/O flags table; DHCPv6 has no gateway — the staff VLAN in IPv6 — angle: Android uses only SLAAC + RDNSS.
- Slow: the lease timers on an 8-day lease (renew day 4, rebind day 7); relay with giaddr; the M/O table.
- Predicts: ~5 min "An 8-hour lease. When does it renew, and to whom?" ~10 min "The helper is set but the server has no 10.61.70 scope. Result?" ~15 min "M = 0, O = 1. Where do the address, DNS, and gateway come from?"

**Part 2: Names and time** (~17 min)
- Cold open: a contractor moved the booking site on a Friday, and some customers reached the old server for a day (`dns-lookup`).
- Payoff: caching and TTL explained; lowering the TTL beforehand avoids the day-long overlap.
- Scenes:
  1. `dns-lookup`: recursive to the resolver, iterative root → TLD → authoritative; caching — the move that took a day (`dns-lookup` stepper) — angle: why a cached answer is "non-authoritative".
  2. `dns-records`: A / AAAA / CNAME / MX / TXT / NS / PTR / SOA; a zone-file line field by field (name, TTL, class, type, data) — email that never arrives (stale MX) — angle: a CNAME can't sit at the apex.
  3. `dns-zones`: forward vs reverse (10.61.10.7 → 7.10.61.10.in-addr.arpa), primary vs secondary, SOA serial — angle: a secondary that never updates because nobody raised the serial.
  4. `dns-security`: DNSSEC (integrity) vs DoT 853 vs DoH 443 (privacy) — "pick the protection".
  5. `hosts-file`: the reception PC goes to the old booking server — angle: nslookup and ping disagree.
  6. `time`: NTP strata, NTS, PTP — "which one?" — angle: IDF2SW's clock set to 2020 (Lab 49).
- Slow: the 8-step lookup; the zone-file fields; reversing the octets.
- Predicts: ~5 min "After the root server, who does the resolver ask?" ~10 min "Write the reverse name for 10.61.10.7." ~15 min "nslookup shows the new address, ping goes to the old one. Why?"

---

### 4.1 Basic Network Security Concepts — two parts

**Split:** after `certificates`. Protecting data, then identity and access.

**Part 1: Keeping data secret and genuine** (~13 min)
- Cold open: a TFTP backup of a router config sits on MonitorServer and contains the VPN key (`encryption` example). What went wrong, in transit and at rest?
- Payoff: SFTP/SCP, encrypted storage, and type 8/9 secrets instead of type 7.
- Scenes:
  1. `security-terms`: CIA; vulnerability / threat / exploit / risk; a 1–5 × 1–5 rating; the four responses — "one problem, four words".
  2. `encryption`: symmetric vs asymmetric; how TLS uses both, step by step; hashing; type 7 vs 5 vs 8/9 — the TFTP backup — angle: `include secret` on the lab devices (Lab 54).
  3. `certificates`: the fields inside a certificate (subject/SAN, issuer, validity, public key, signature); chain of trust; CRL/OCSP; public vs internal CA vs self-signed — the `cert-check` scenarios — angle: the passport analogy mapped. Twist: a valid certificate for the wrong name.
- Slow: certificate fields one by one; the chain check in four steps.
- Predicts: ~5 min "Is type 7 encryption or encoding?" ~10 min "Valid dates, good chain, but issued for a different name. Trusted?"

**Part 2: Identity, access, and fences** (~19 min)
- Cold open: Dana's password is phished (`authentication`). Does the attacker get in?
- Payoff: MFA blocks the login; least privilege and segmentation limit what any stolen account could reach.
- Scenes:
  1. `authentication`: AAA; factor types; TOTP; MFA fatigue — the phished password.
  2. `aaa-servers`: RADIUS (UDP 1812/1813, password only) vs TACACS+ (TCP 49, whole body, per-command) vs LDAP/LDAPS; local fallback — Lab 53's dana / Dana2026! on Wi-Fi, CoreSW, and EdgeR.
  3. `sso-saml`: IdP / SP, the signed assertion through the browser — angle: why the IdP needs MFA and high availability.
  4. `authorization`: least privilege, RBAC roles, privilege creep.
  5. `geofence-physical` + `deception`: location as a signal; locks/badges/cameras; honeypots — the login from abroad; the decoy file server.
  6. `compliance`: PCI DSS scope reduced by segmentation; GDPR 72 h; data locality — "does this apply to us?"
  7. `segmentation`: zones + enforced rules; IoT/OT/guest/BYOD — "the camera that phoned home" (Lab 55 IOT-IN) — angle: the `segment-rules` reach table.
- Predicts: ~5 min "Password + security question: is that MFA?" (no). ~10 min "Per-command authorization on CoreSW: RADIUS or TACACS+?" ~15 min "The camera tries SSH to CoreServices. Which rule decides?"

---

### 4.2 Types of Attacks and Their Impact — two parts

**Split:** at `dns-attacks`. Floods and layer 2 trust abuse first; then fake services, the on-path position they all lead to, people, and malware.

**Part 1: Floods and layer 2 tricks** (~14 min)
- Cold open: StaffPC2's ARP cache suddenly maps the gateway to the attacker's MAC (`arp-poison`).
- Payoff: with DAI on, the forged reply is dropped and the cache stays correct.
- Scenes:
  1. `attack-intro`: protocols trust by default; map each attack to CIA.
  2. `dos`: volumetric / protocol / application; SYN flood step by step; amplification with the `ddosLoad` arithmetic (bots × Mbps × factor vs the link) — the booking site goes dark — angle: DNS ×50 amplification. Defences are mostly upstream.
  3. `mac-flooding`: the table fills, the switch floods like a hub — the receptionist analogy mapped — angle: port security's MAC limit.
  4. `vlan-hopping`: switch spoofing via DTP; double tagging step by step (both conditions, one-way only) — LabRogue gets a trunk on Fa0/17 (Lab 56) — angle: an unused native VLAN defeats it.
  5. `arp-attacks`: unrequested replies; spoofing vs poisoning; DAI built on DHCP snooping.
- Slow: the SYN flood's half-open table; the amplification numbers; the two tags.
- Predicts: ~5 min "1,000 bots × 1 Mbps × 50 against a 1 Gbps link?" ~10 min "Native VLAN changed to 999. Does double tagging still work?"

**Part 2: Fakes, middlemen, people, and malware** (~16 min)
- Cold open: "the fake booking page". Customers land on a look-alike page from a normal-looking link.
- Payoff: a poisoned resolver cache; the defences that would have caught it (DNSSEC validation, the HTTPS certificate warning).
- Scenes:
  1. `dns-attacks`: spoofing vs poisoning (resolver cache vs hosts file) — the fake booking page — angle: one hosts file = one machine.
  2. `rogue-devices`: rogue DHCP (outage or on-path), DHCP snooping; rogue AP — HomeRouter wins the DHCP race (Lab 57) — angle: FreeWiFi bridging visitors into VLAN 10 (Lab 58).
  3. `evil-twin`: a copied SSID + deauthentication frames — angle: 802.1X certificate checks and PMF.
  4. `on-path`: read / modify / replay / downgrade / hijack; SSL stripping and HSTS — the café laptop.
  5. `social-engineering`: the pressures; phishing family; tailgating vs piggybacking — "one afternoon, three attempts".
  6. `malware`: types and network signs (scans, beacons) — containing a worm.
- Predicts: ~5 min "Hosts-file poisoning vs resolver poisoning: how many users each?" ~10 min "The rogue DHCP hands out the attacker as gateway. What can they see now?" ~15 min "The courier holds the door for you knowingly. Which term?"

---

### 5.1 The Troubleshooting Methodology — two parts

**Split:** between steps 3 and 4. Diagnosis (identify → theory → test) vs repair (plan → implement → verify → document). The two halves balance almost exactly.

**Part 1: Finding the cause** (~14.5 min)
- Cold open: Jess's ticket, "The internet is down" (`gather`).
- Payoff: the confirmed cause, a typo in the DHCP scope's DNS server, reached after a first theory failed (`test-theory`).
- Scenes:
  1. `method-intro`: the seven steps and their loops; the doctor analogy — the reboot-the-core story — angle: the `troubleshoot-flow` stepper.
  2. `gather`: existing data first; open then closed questions; symptoms vs cause; scope → where to look — Jess's problem statement.
  3. `changes`: what changed (%SYS-5-CONFIG_I), duplicate it, one problem per ticket — "three problems in one call" — angle: the microwave intermittent fault.
  4. `theory`: theories that fit every symptom, ranked; question the obvious; top-down / bottom-up / divide and conquer — Jess's ranked list — angle: `osi-approach` on the wrong-VLAN fault.
  5. `test-theory`: non-destructive tests; confirmed → next steps; not confirmed → new theory or escalate; the escalation package — "a theory that failed".
- Predicts: ~5 min "First question to the user: 'Did you restart?' or 'What were you doing when it stopped?'" ~10 min "Ping by IP works, the browser fails. Which approach?" ~14 min "Theory not confirmed and no ideas left. Next?"

**Part 2: Fixing it and closing the loop** (~14.5 min)
- Cold open: "Fixed isn't finished". The PC works again, but scan-to-folder is broken (`verify`).
- Payoff: verify the user's whole workflow; a DHCP reservation as the preventive measure.
- Scenes:
  1. `plan`: what / where / how / who / when / verify / backout; the potential-effects table (reload, STP, the allowed-vlan replace, ACL order) — planning the printer fix.
  2. `implement`: one change at a time, `reload in 10`, save only after verifying — "implement, or escalate".
  3. `verify`: full workflow + preventive measures vs fixes — the scan-to-folder case — angle: prevention finds two more PCs with the same fault.
  4. `document`: findings, actions, outcomes, lessons — two ticket notes for the same fault, weak vs useful.
  5. `walkthrough`: all seven steps on exam room 2.
  6. `compare`: "what comes NEXT?" exam patterns.
- Predicts: ~5 min "'Identify potential effects' belongs to which step?" ~10 min "The fix is in, but the user's app still fails. Back to which step?" ~14 min a three-question "what NEXT" round.

---

### 5.2 Cabling and Physical Interface Issues — two parts

**Split:** at `counters`, following the objective's families: cable issues vs interface + hardware issues.

**Part 1: Cable problems** (~14 min)
- Cold open: a new fiber link never comes up, dark at both ends (`tx-rx`).
- Payoff: TX and RX are transposed. Swap at one end only, check with the VFL, and never look into the fiber.
- Scenes:
  1. `layer1-first`: lights → `show interfaces status` → counters — "reading one line".
  2. `incorrect-cable`: SMF/MMF + optics, category → downshift, STP grounding, straight-through vs crossover — angle: TrainSW has no link with a straight-through cable until the crossover (Lab 65).
  3. `signal-degradation`: crosstalk (NEXT/FEXT/alien), EMI/RFI, attenuation — "errors at lunchtime" (the kennel door motor) — angle: 30 cm separation and right-angle crossings.
  4. `termination`: untwisting, T568A vs B pin table, split pair worked in colours, APC/UPC — angle: a split pair passes continuity but fails crosstalk.
  5. `tx-rx`: the payoff.
- Predicts: ~5 min "Cat 5 run, gigabit at both ends. What does the port show?" ~10 min "Errors only around noon. Which family?" ~13 min "Continuity passes. Can the cable still be bad?"

**Part 2: Interface and hardware problems** (~15.5 min)
- Cold open: the PTZ camera on CoreSW Fa0/18 is dead. Cable or power? (`walkthrough`)
- Payoff: `show power inline` reveals an incorrect standard (a bt device on an af port).
- Scenes:
  1. `counters`: `show interfaces` read twice, deltas; CRC / runts / giants / drops; the duplex-mismatch signature — the `counter-reader` scenarios.
  2. `port-status`: notconnect vs admin down vs err-disabled vs suspended — "three dark ports" — angle: Lab 66's trainee switch tripping BPDU guard.
  3. `poe`: af / at / bt watts at the port vs the device; budget exceeded vs incorrect standard — `poe-budget` with a 370 W switch.
  4. `transceivers`: mismatch; dBm vs dB; loss budget and margin — "will the North fiber work?" (8 km LR) — angle: Lab 67's 6 km link (−1 dBm, −14.4 dBm sensitivity, 5.7 dB loss → −6.7 dBm, 7.7 dB margin).
  5. `walkthrough`: the PTZ camera through the seven steps.
- Slow: counter deltas; PoE budget arithmetic; the loss budget.
- Predicts: ~5 min "CRC and runts rising on one side, late collisions on the other?" ~10 min "Err-disabled port: `no shutdown` first?" (remove the cause first). ~15 min loss-budget margin.

---

### 5.3 Network Service Issues — two parts

**Split:** at `acls`. Layer 2 services (spanning tree, VLANs) vs layer 3 (ACLs, routes, gateways, addressing, DHCP pools).

**Part 1: Loops, roots, and VLANs** (~15 min)
- Cold open: the training-room storm. Every light flickers and the log fills with MACFLAP messages (`stp-loops`).
- Payoff: follow the two ports the message names, unplug one, then prevent it with BPDU guard.
- Scenes:
  1. `services-intro`: link up but still broken; what works → where to look.
  2. `stp-loops`: storm, MAC flapping, the %SW_MATM-4-MACFLAP_NOTIF line read field by field — the training-room storm.
  3. `stp-root`: the bridge ID (priority + extended system ID + MAC); the oldest switch wins; priority 4096 + root guard — "who is Brightwater's root?" (Lab 68).
  4. `stp-roles-states`: roles; 802.1D timers vs RSTP; APIPA after boot → PortFast.
  5. `vlan-assignment`: wrong access VLAN, VLAN missing, trunk allowed lists on both ends — the new exam-room PC — angle: Lab 68's VLAN 30 auto-created but not on the trunk → APIPA.
- Predicts: ~5 min "The MACFLAP log names two ports. What do you do first?" ~10 min "Priorities are equal. Which switch becomes root?" ~14 min "A PC gets APIPA right after boot, then works. Why?"

**Part 2: Rules, routes, and addresses** (~14.5 min)
- Cold open: Saturday adoption day. New phones get APIPA while existing devices work (`pool-exhaustion`).
- Payoff: `show ip dhcp pool` shows the scope full; shorter guest leases fix it.
- Scenes:
  1. `acls`: order, implicit deny, direction, interface, wildcards, return traffic; counters — "a rule on the wrong VLAN" (IOT-IN on Vlan10, Lab 70).
  2. `routing-table`: longest prefix → AD → metric; missing route vs loop — "a loop from one extra line" (/25 via EdgeR2, tracert alternates).
  3. `default-routes`: 0.0.0.0/0, gateway of last resort, the host default gateway — "'the internet is down' for one PC".
  4. `ip-mask`: wrong IP, duplicate IP (ARP flipping), mask too big vs too small — `host-config-check` presets — angle: the /16 mask with proxy ARP off (Lab 69).
  5. `pool-exhaustion`: the payoff; how it differs from an unreachable DHCP server.
- Predicts: ~5 min "Deny counter rising on a line you didn't expect. What does it tell you?" ~10 min "tracert alternates between two routers. Cause?" ~14 min "Mask /16 on a /24 network. Which destinations fail?"

---

### 5.4 Performance Issues — two parts (grey)

**Split:** at `wifi-interference`, by the chapter's own `compare`: wired vs wireless.

**Part 1: Wired performance — numbers for "slow"** (~14.5 min)
- Cold open: "choppy at 2 p.m.". Video calls break up every afternoon (`loss-jitter`).
- Payoff: the backup queues ahead of voice; QoS marking plus a priority queue (Lab 73).
- Scenes:
  1. `perf-intro`: the five numbers; the road analogy mapped.
  2. `throughput`: bandwidth vs throughput; overhead, the TCP window over distance — "We pay for 500 Mbps!" — angle: Wi-Fi airtime.
  3. `congestion`: congestion vs contention; oversubscription; finding the bottleneck — `bottleneck-path` — angle: Lab 71's counters (Δ3.6 GB in 300 s ≈ 96% of 100 Mbps).
  4. `latency`: propagation / serialization / processing / queuing with the serialization arithmetic — "slow only through the VPN" — angle: latency that rises with load = queuing.
  5. `loss-jitter`: TCP slows, real-time breaks; jitter buffers; voice targets 150 ms / 30 ms / 1% — the payoff.
- Predicts: ~5 min "Speed test says 400 on a 500 line. Is something broken?" ~10 min "Latency 2 ms at night, 45 ms at 2 p.m. Distance or queuing?"

**Part 2: Wireless performance** (~13 min)
- Cold open: calls drop in the corridor (`wifi-roaming`).
- Payoff: APs with mismatched settings and no fast roaming; configure them the same and enable 802.11r/k/v.
- Scenes:
  1. `wifi-interference`: co- vs adjacent-channel, 1/6/11, non-Wi-Fi sources — "the lunchtime Wi-Fi".
  2. `wifi-signal`: RSSI (dBm), SNR math, absorption — "the reception tablet".
  3. `wifi-coverage`: heat maps, more APs at moderate power — "the kennel dead spot".
  4. `wifi-disassoc`: reason codes; deauthentication — "every tablet at 9:15".
  5. `wifi-roaming`: sticky clients, 802.11k/v/r, 802.1X roam time — the payoff; angle: Lab 72's TrainAP with the right SSID but WPA2-PSK.
- Predicts: ~5 min "Signal −60 dBm, noise −75 dBm. SNR? Good for voice?" ~10 min "Every tablet disconnects at 9:15. What do you check first?"

---

### 5.5 Troubleshooting Tools and Protocols — two parts

**Split:** at `capture`. Host commands vs software analysers, hardware, and device show commands (the objective's own groups).

**Part 1: Commands on the computer** (~14.5 min)
- Cold open: LobbyPC "can't reach anything". Names fail, addresses work (Lab 74).
- Payoff: nslookup times out against the hand-typed 10.61.10.70; against 10.61.10.7 it answers. Back to DHCP.
- Scenes:
  1. `tools-intro`: start from the question — `tool-picker`.
  2. `ping-trace`: decoding each failure message (timed out, host unreachable from your own address, TTL expired); traceroute's TTL probes; stars mid-path vs to the end; pathping/mtr — `output-decoder`.
  3. `host-config`: ipconfig /all field by field, ip addr/route, arp -a — "'Nothing works' on one laptop" (APIPA).
  4. `dns-tools`: nslookup vs dig; reading status, flags, TTL, and server — "two answers for one name".
  5. `netstat`: LISTENING on 0.0.0.0 vs 127.0.0.1, ESTABLISHED, SYN_SENT, TIME_WAIT; ss -tlnp — "the reporting site nobody can reach".
- Predicts: ~5 min "'Destination host unreachable' from your own address. What failed?" (ARP). ~10 min "dig says NXDOMAIN vs a timeout. Which points at the server?" ~14 min "LISTENING 127.0.0.1:8080. Can others reach it?"

**Part 2: Analysers, scanners, and the technician's bag** (~16 min)
- Cold open: which switch port is Floor2PC plugged into? Nobody wrote it down (Lab 75).
- Payoff: `show ip arp` → `show mac address-table` → CDP to IDF2SW → the access port.
- Scenes:
  1. `capture`: Wireshark vs tcpdump; capture vs display filters; host vs SPAN vs tap.
  2. `nmap`: -sn, -p, -sV, -O; open / closed / filtered — "closed or filtered?" (BookingDMZ vs TO-DMZ). Twist: written permission.
  3. `discovery-speed`: CDP vs LLDP; speed tests vs iPerf — "map a closet with CDP".
  4. `copper-tools`: toner and probe; tester faults (open, short, reversed vs crossed, split pair, TDR length); certifier.
  5. `fiber-wifi-tools`: VFL vs power meter vs OTDR; Wi-Fi vs spectrum analyser — "the dark fiber to the kennel".
  6. `device-commands`: the show-command table; the find-a-device walk (payoff).
- Predicts: ~5 min "Nmap says filtered. Is the service down?" ~10 min "Which tool for a break 3 km down the fiber?" (OTDR). ~15 min order the four commands of the find-a-device walk.

---

## One-video chapters: ideas that most need a second example

- **1.2 Appliances** (decided, one video): firewall rule order + implicit deny (add a second packet that scans every row); stateful vs stateless replies; IDS on a copy vs IPS inline; the load balancer's health check + the standby balancer; QoS only bites when the line is full; IP TTL vs DNS TTL (two "TTLs", two examples). Keep NAS/SAN, proxy, CDN, and AP/controller to one example each to hold ~19–20 min.
- **1.6 Topologies** (~22 min): `three-tier` (walk one distribution switch failing, then one core switch); `spine-leaf` (cables = leaves × spines, plus why layer 2 loops force a routed fabric); `mesh` (n(n−1)/2 for 3 clinics, then for 6 sites = 15 links); `star` hub-and-spoke hairpin (North → HQ → South, then the full-mesh fix from Lab 18); `traffic-flows` north-south vs east-west (Brightwater's traffic by direction, then microsegmentation).
- **3.5 Access and management** (~22 min): `split-tunnel` (slow video calls at home, then the DNS-through-the-tunnel trap); `site-to-site` (NorthR ↔ EdgeR, then why overlapping ranges break it); `in-band-oob` (the 2 a.m. SVI mistake, then a console server over cellular); `jump-box` + access-class (phishing email, then an attacker on VLAN 80 refused by access-class 15); `ssh-console` (9600 8N1 first setup, then password recovery).
- **4.3 Defences** (~23 min, tight; trim `key-management` and `mac-filtering` to one example each): `acls` (three packets against one ACL, then the same ACL with the anti-spoof line moved down: `acl-eval`); `port-security` (protect vs restrict vs shutdown on one port, then a copied MAC getting through); `dot1x` (staff laptop authenticated, then a printer via MAB); `zones` (the screened subnet for BookingDMZ, then why the DMZ isn't the guest network); `url-content` (staff vs guest policies, then what TLS inspection can and can't see).

## Worked-examples candidates (math-heavy)

- **1.7 Subnetting workout** — recommended as its own video (planned above).
- **1.8 IPv6** — shortening/expansion, EUI-64, and /48 → /64 counts as an optional 5–6 minute worked-examples segment or bonus.
- **Optional cross-chapter "Network math" bonus video** (~15 min). It would give the formulas a second, slower pass in one place: SLA downtime (3.1 `sla`), availability and parallel units (3.3 `mttr-mtbf`), SNMP utilisation and counter wrap (3.2 `snmp`), amps / 80% rule / BTU (2.4 `power`), UPS VA vs W (2.4 `ups`), PoE budget and optical loss budget (5.2 `poe`, `transceivers`), serialization delay and oversubscription (5.4), DDoS amplification (4.2 `dos`). Each chapter's video keeps its own worked example.
