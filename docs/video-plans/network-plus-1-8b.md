# Network+ 1.8 Modern Network Environments, Part 2 "New wrappers, new addresses" — video plan

Status: APPROVED 2026-12-18 — v3 (all five reviewers APPROVE WITH CHANGES in the confirmation round; every required change applied, see Review log) · Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-1-7.md and
docs/video-plans/network-plus-1-7b.md (APPROVED v3, the newest multi-part plans) for format and depth,
docs/video-plans/network-plus-1-6.md (single video) and docs/video-plans/network-plus-1-4.md (two parts sharing one map
and one class plan). **Sibling plan written at the same time:** docs/video-plans/network-plus-1-8.md (Part 1 "Networks
run by software", pages 1–3 and 5–8), which OWNS the shared sections: the two-part chapter map (`CHAPTER_1_8_MAP`), the
full learning path (lessons.js `PATHS['network-plus']['1.8']`), the props spec of every shared drawing in np-1-8.js, and
the chapter's pronunciation watch-list. This file references those by name. **Reconciled with Part 1 in v1.1**
(Part 1's "Reconciliation decisions" 1–9; what changed here is in the Review log): every shared drawing, the map, the
learning path, the component changes, the hex pronunciation rule and the one chapter-and-lab alignment list are
specified ONCE in Part 1's file, and every request this draft made is settled ("Shared requests to Part 1"; v2's new
requests R1–R7 are listed there too, written to Part 1's editor as scratchpad l18/shared-requests-p2.md). Every lesson in
docs/video-review-panel.md (through "Chapter 1.7 (Phase 226)") is applied up front (see "Lessons applied").

## Goals
- Objective 1.8 ("Summarize evolving use cases for modern network environments", src/data/guides/network-plus/objectives.js)
  has 22 leaf bullets. **Six live on this part's pages and are all TAUGHT here** (Coverage below): VXLAN's **Data center
  interconnect (DCI)** and **Layer 2 encapsulation**; IPv6 addressing's **Mitigating address exhaustion**; and the
  compatibility requirements **Tunneling**, **Dual stack**, **NAT64**. The other sixteen (SDN/SD-WAN's four, zero
  trust's three, SASE/SSE, IaC's eight) are Part 1's.
- Supporting ideas the quiz, checks and labs use (pages 4, 9, 10, 11):
  - VXLAN: the two problems (VM mobility needs one subnet across a routed spine-and-leaf fabric; the 12-bit VLAN ID's
    4,094 limit for a cloud provider); overlay vs underlay; the whole Ethernet frame wrapped in UDP/IP, UDP **4789**;
    VTEP (leaf switch or hypervisor vswitch, an underlay IP each); 24-bit VNI (2^24 = 16,777,216, "about 16 million");
    the five-step frame walk (VM-A behind Leaf1 → VM-B, the VM that moved from rack 1, behind Leaf4, VNI 5010, VTEPs
    10.255.0.1 → 10.255.0.4, ECMP over both spines); the wrapper field by field (outer Ethernet 14, outer IP 20, UDP 8, VXLAN 8 = **about 50 bytes**) and
    the MTU cost (raise to 9000 jumbo or at least 1600); two customers on 10.0.0.0/24 kept apart by VNIs 10001 / 10002;
    DCI, stretching only what's needed, BGP EVPN named only; VLAN vs VXLAN; the shipping-container analogy and where it
    breaks.
  - IPv6: 4.3 billion IPv4 addresses, the central pool empty in 2011, NAT / CGNAT costs; 128 bits ≈ 3.4 × 10^38; hex
    (0–9, a–f, one digit = 4 bits, the 16-row table), eight groups of four digits; hex 11 = 17; 2000::/3 → 2 or 3;
    shortening (leading zeros only; one :: for one run; the longer run, or the first if equal; a single zero group stays
    0); expanding (count the written groups, 8 − n zero groups); invalid addresses (two ::, five digits, g, nine groups)
    and valid ::1 / fe80::1; /64 = network prefix + interface ID; the prefix length is decimal; /48 → 2^16 = 65,536
    /64s, 2^(64 − prefix), /56 → 256, /60 → 16; Brightwater's plan (2001:db8:10::/48; :1: clinic LAN, :2: guest, :11:
    North = hex, Records 2001:db8:10:1::10); types (global 2000::/3, link-local fe80::/10, unique local fc00::/7 / fd,
    multicast ff00::/8 with ff02::1 / ff02::2, loopback ::1, unspecified ::, anycast from unicast); no broadcast; NDP on
    ICMPv6 (Neighbor Solicitation to ff02::1:ff…, Neighbor Advertisement unicast, RS / RA, the duplicate-address check);
    static / DHCPv6 / SLAAC; /64 because SLAAC needs 64 bits; random vs EUI-64 interface IDs; the link-local gateway;
    EUI-64 worked on 00:1b:63:84:45:e6 and 3c:52:82:1a:9f:07, the flip both ways (a6 → a4).
  - Compatibility: dual stack (A vs AAAA records, IPv6 tried first, two of everything, still needs IPv4); tunneling
    (6in4 = protocol 41, GRE 47 (what Lab 24 shows if the learner has to use GRE because Packet Tracer won't accept `tunnel mode ipv6ip`, v3), the retired automatic types,
    MTU 1480 / 1476, a firewall that checks only IPv4 rules lets the IPv6 inside slip past); NAT64 + DNS64
    (64:ff9b::/96, 198.51.100.10 → c633:640a digit by digit, the gateway's shared IPv4 address by port, the reply path,
    decoding); "which tool fits?" including "not enough IPv4 → IPv6 + NAT64, not dual stack".
- Reading-only extras (named at most): the full prefix line 2001:db8:10:ab00::/56 → ab00–abff is SPOKEN (prefixes b4)
  but not drilled; /127 router links (page 9); fe80::/64 in practice and the fd half of fc00::/7 named once; the Teredo
  and ISATAP names only (tunnel b3; 6to4 is left to page 10 so "six to four" is never heard beside "six-in-four"); BGP
  EVPN by name only (dci b4, the name promised in vxlan-walk b1).
- Labs (src/data/labs/network-plus-guide.js, chapter '1.8'; all three are this part's homework, see "Class plan rows"):
  - **Lab 23 `ch1-8-two-stacks` "Two Stacks: Adding IPv6 to the Clinic"** (45 min, beginner, opens
    **brightwater-1-7-addresses.pkt** (Lab 20's save), saves **brightwater-1-8-dualstack.pkt**, which chapter 2.1's Lab
    27 opens): `ipv6 unicast-routing` + 2001:db8:10:1::1/64 on R1 G0/0 (an FE80:: address appears by itself), the PCs on
    Automatic = SLAAC (Packet Tracer uses EUI-64) with R1's FE80:: as gateway, Records static 2001:db8:10:1::10, IPv6
    and IPv4 pings = dual stack, C /64 + L /128 routes, NDP Neighbor Solicitation to FF02::1:FF… in Simulation, a /64
    plan from the /48 + one shortening and one expansion. Uses pages 9 and 10.
  - **Lab 24 `ch1-8-across-the-ipv4-sea` "Across the IPv4 Sea: An IPv6 Tunnel Between Clinics"** (50 min,
    intermediate, opens **brightwater-1-7-summary.pkt** (Lab 22's save), saves **brightwater-1-8-tunnel.pkt**, which
    Lab 25 opens): HQ lo6 2001:db8:10:100::1/64 and South lo6 2001:db8:10:120::1/64 can't reach each other, Tunnel0
    (2001:db8:10:ffff::1 / ::2, source G0/1, destination 172.16.2.2, `tunnel mode ipv6ip`, the GRE option if PT rejects it), IPv6 static
    routes via the far tunnel end, protocol 41 (or 47) in the PDU, tunnel MTU 1480 / 1476, DNS64 addresses on paper
    (198.51.100.10 → 64:ff9b::c633:640a, 203.0.113.6 → 64:ff9b::cb00:7106, c000:201 → 192.0.2.1). Uses page 10.
  - **Lab 25 `ch1-8-golden-config` "The Golden Config: Backups, Drift, and Versions"** (50 min, intermediate, opens
    **brightwater-1-8-tunnel.pkt** (Lab 24's save, so it can only come after Lab 24), saves
    **brightwater-1-8-golden.pkt**, which chapter 2.1's Lab 26 opens): Part 1's IaC and source-control habits by hand
    (ConfigServer 192.168.50.10 TFTP, v1 / v2 files, drift, the merge surprise, a banner template, an upgrade runbook).
    This video only names it in the class plan and the homework; Part 1 teaches its ideas.

### Quiz map (every quiz item, page check and pretest item on this part's pages → the beat that teaches it)
Quiz numbers are the QUIZ order in ch-1-8-practice.js. Items on Part 1's pages are listed at the end.

| Item | Answer | Taught in |
|---|---|---|
| Pretest 4: how long is an IPv6 address? | 128 bits | ipv6-why b3 ("a hundred twenty-eight bits"); hex b3 (8 × 16 = 128) |
| Check vxlan 1: what VXLAN puts inside its UDP/IP packets | an entire Ethernet frame | vxlan-wrap b2 ("takes an entire Ethernet frame, header and all"); headers b2 |
| Check vxlan 2: why raise the underlay MTU | the wrapping adds about 50 bytes per frame | headers b3–b5 |
| Quiz Q7: VNI segments vs 802.1Q | about 16 million vs 4,094 | vxlan-why b5 (4,094); vxlan-wrap b5 ("over sixteen million"); tenants b3–b4; dci b8 pin |
| Quiz Q8: VM moves to the backup data center, keeps its IP | a layer 2 segment stretched over the DCI | dci b0–b2 |
| Quiz Q9: VXLAN's UDP port | 4789 | vxlan-wrap b3; headers b1; dci b8 pin |
| Check ipv6 1: EUI-64 of 3c:52:82:1a:9f:07 | 3e52:82ff:fe1a:9f07 | eui64 b6–b7 (worked in full; the wrong options = no flip, ff/fe swapped, ff:fe at the end) |
| Check ipv6 2: which is valid | 2001:db8:0:0:1::1 | expand b4–b5 (the three invalid patterns: two ::, five digits, g); shorten b5 (a single :: with zero groups left written out is still valid, just not shortest) |
| Check ipv6 3: /64s in 2001:db8:44:ab00::/56 | 256 | prefixes b4 (a /56 → 2^8 = 256, ab00 → abff) |
| Check ipv6 4: shortest form of 2001:0db8:0…0:0010 | 2001:db8::10 | shorten b6 (worked: "not double colon one") |
| Check ipv6 5: a PC shows fe80:: | the normal link-local address | types b1–b2 (link-local ≠ APIPA) |
| Check ipv6-transition 1: two IPv6 sites over IPv4-only WAN | tunneling | tunnel b0–b1; which-tool b0 |
| Check ipv6-transition 2: 64:ff9b::c633:640a → IPv4 | 198.51.100.10 | nat64 b9 (decoded pair by pair) |
| Check compare 1 (matching): VXLAN ↔ "a layer 2 segment needed across a routed fabric"; NAT64 ↔ "IPv6-only clients to IPv4-only servers" | — | vxlan-why b4; nat64 b0, which-tool b0. SD-WAN and Source control rows: Part 1 |
| Quiz Q20: replaces broadcast for "everyone on this link" | multicast ff02::1 | no-broadcast b0; types b4 |
| Quiz Q21 (matching): fe80::/10, fc00::/7, ff00::/8, 2000::/3 | link-local, unique local, multicast, global unicast | types b0–b4, b7 pin |
| Quiz Q22: IPv6 everywhere, IPv4 still on every device | dual stack | dual-stack b1–b2 |
| Quiz Q23: expand 2001:db8::a:0:5 | 2001:0db8:0000:0000:0000:000a:0000:0005 | expand b0–b3 (G2; "the A lands in the sixth group") |
| Quiz Q24: delivery method NOT in IPv6 | broadcast | no-broadcast b0 |
| Quiz Q25: which is link-local (fe80::5a1:… vs 2001:db8:0:fe80::1:abcd) | fe80::5a1:2bff:fe3c:1 | types b6 ("the type comes from the START of the address"); eui64 b8 (ff:fe in the middle = built from a MAC) |
| Drill "Shorten the address" (compare page) | 2001:db8::1:0:0:1 | shorten b3–b4 (equal runs → the first) |
| Drill "Pick the technology" (compare page) | SD-WAN | Part 1 |
| Part 1 items | — | Pretest 1, 2, 3, 5; checks why-modern, sdn, sd-wan, zero-trust, sase-sse, iac, source-control, compare 2 (SSE); quiz Q1–Q6, Q10–Q19 |

Nothing on this part's pages is answerable only from the reading.

### Coverage (6 leaf bullets → scenes)
Layer 2 encapsulation → vxlan-wrap (b2 names it), vxlan-walk, headers, tenants (VLAN vs VXLAN) · Data center
interconnect (DCI) → dci (and tenants b4's lead-in) · Mitigating address exhaustion → ipv6-why (b3 names it), prefixes
(65,536 networks per clinic) · Dual stack → dual-stack, which-tool · Tunneling → tunnel, which-tool (and the
VXLAN callback "every wrapper costs space") · NAT64 → nat64, which-tool. The final scene names all six again in its
look-alikes and its whiteboard answers.

## Length
Counted by script from the SAY lines below (3 narrated exam pins included; method in "Motion plan check"):
- **v3: 5,772 words, 26 scenes, 149 beats → ≈ 33 min** at the Heart voice's ≈ 175 wpm (≈ 35.6 min at 1.6's recorded 162
  wpm), under the ~40-minute ceiling. The plan review added 177 words net (v1: 5,595): the moved VM closed on screen
  (vxlan-walk b7), the "how it learned that" promise (vxlan-walk b1 → dci b4), the solicited-node group explained
  (no-broadcast b2), the /56 tied to its two hex digits (prefixes b4), why /96 (nat64 b2), the GRE fallback (tunnel b3–b4,
  homework b2), the MTU defined in place (headers b4) and five glosses (hypervisor, clusters, global addresses, Riverside,
  compatibility requirements); ipv6-why b0–b1 lost their repeat of the open. v2: 5,772; the v3 confirmation round
  netted 0 (open b7 "jobs" +1, vxlan-why b0's trimmed gloss −2, eui64 b2's universal/local line +3, tunnel b3's GRE
  line 0, homework b2's GRE line −2).
- **Why this length:** this part carries the chapter's three slowest topics, and the brief asks for them digit by digit:
  the VXLAN wrapper field by field (with its five-step walk and the 50-byte MTU cost), every IPv6 shortening and
  expansion step (three shortenings and one expansion worked group by group, five invalid patterns), EUI-64 twice bit by
  bit, the /48 → /64 counts, and DNS64's decimal → hex conversion octet by octet with the decode. Each of the six leaf
  bullets gets what → how → a Brightwater example → a second angle → why. Nothing was padded: VXLAN has Riverside's racks
  and then the two customers; IPv6 has the clinic's address, then the exam's equal-runs case; EUI-64 has Part 1's infected laptop's MAC
  and then 3c:52:82:1a:9f:07; NAT64 is worked forward and backward. The series plan's "~14–15 min" predates the build
  standard.
- **Split check:** Part 2 can't split further without separating Labs 23–24 from the pages they need (9 and 10).
- No spoken video durations; lab times are spoken in the class plan and the homework only. The half-time line
  ("We're about halfway through today's class") opens `prefixes` b0 at 52% of the words (2,995 of 5,772, v3).

## Addresses and names (one source of truth: the chapter pages and the three labs; every number checked by script)
- **Brightwater Veterinary Clinic**, mentor **Dana**, the learner = the junior tech. Clinic LAN 192.168.10.0/24: **R1**
  G0/0 **192.168.10.1** and (Lab 23) **2001:db8:10:1::1/64**; **Records 192.168.10.10** and (Lab 23) **2001:db8:10:1::10**;
  **FrontDesk 192.168.10.11**; ExamRoom (no address spoken). **WebHost 198.51.100.10** (the internet web server from
  chapter 1.2's labs; page 1 names it; page 10 calls the same address "legacy.example", which alignment item 7 changes to
  WebHost, so nat64 shows and says only "WebHost").
- **Riverside Animal Hospital** (chapter 1.6's video and Lab 23's briefing: it stores Brightwater's X-rays): its data
  center = the 1.6 fabric (four racks, a leaf on each, two spines). The chapter's VXLAN example is placed there (video-only
  choice V6, in Part 1's alignment list): **VM-B** is the VM that moves (vxlan-why b2: rack 1 → rack 4, keeping its IP;
  teacher M4, V9) and sits behind **Leaf4**; **VM-A** stays in rack 1 behind **Leaf1** (named first in vxlan-walk b0);
  **VNI 5010**, VTEPs **10.255.0.1** and **10.255.0.4** (page 4 and GuideDiagram `vxlan-packet`); vxlan-walk b7 closes the
  move ("VM-B still answers at its old address"). dci's moving VM is "the X-ray archive" (no VM-A/B name; the X-ray
  glyph from vxlan-why b0). Riverside's **backup data center** (dci; quiz Q8's "main data center to its backup").
- **The cloud provider's two customers** (page 4): both **10.0.0.0/24**, customer A in **VNI 10001**, customer B in
  **VNI 10002**. No server addresses inside 10.0.0.0/24 are spoken or shown (the chapter gives none).
- **IPv4 numbers:** 2^32 = **4,294,967,296 ≈ 4.3 billion**; the central pool empty in **2011**; IPv4 designed in the early
  1980s (RFC 791, 1981); carrier-grade NAT named (its 100.64.0.0/10 range is not shown).
- **IPv6 numbers:** 2^128 ≈ **3.4 × 10^38**; the VLAN ID 2^12 = 4,096 − 2 = **4,094**; the VNI 2^24 = **16,777,216**
  ("over sixteen million", "about sixteen million" in the pin, as quiz Q7 says).
- **The clinic's IPv6** (page 9 + Lab 23): provider block **2001:db8:10::/48** (2001:db8::/32 = documentation); the
  full example **2001:0db8:0010:0001:0000:0000:0000:0011** → **2001:db8:10:1::11** (page 9); clinic LAN
  **2001:db8:10:1::/64**, guest Wi-Fi **2001:db8:10:2::/64**, North **2001:db8:10:11::/64** (hex 11 = 17); Records
  **2001:db8:10:1::10** = 2001:0db8:0010:0001:0000:0000:0000:0010. /48 → 2^16 = **65,536** /64s; /56 → **256**
  (2001:db8:10:ab00::/56 → ab00 … abff, page 9); /60 → **16**.
- **Shortening / expansion examples:** equal runs 2001:0db8:0000:0000:0001:0000:0000:0001 → **2001:db8::1:0:0:1** (the
  compare page's drill; 2001:db8:0:0:1::1 is the same address, valid but not shortest = check ipv6 2's answer);
  2001:0db8:0000:0000:0000:0000:0000:0010 → **2001:db8::10** (check ipv6 4); 2001:db8::a:0:5 →
  **2001:0db8:0000:0000:0000:000a:0000:0005** (quiz Q23; 5 written groups, 3 hidden); invalid: 2001:db8::1::5,
  2001:db8:12345::1, fe80::g1, 1:2:3:4:5:6:7:8:9; valid ::1, fe80::1 (page 9).
- **EUI-64** (page 9): MAC **00:1b:63:84:45:e6** → insert ff:fe → flip the bit worth 2 (00000000 → 00000010) →
  **021b:63ff:fe84:45e6** → **2001:db8:10:1:21b:63ff:fe84:45e6** (the infected laptop's MAC from Part 1's open,
  called back by name in eui64 b0, "Say it's been cleaned up and plugged into the clinic LAN"; "yours in Packet Tracer
  will be different": video-only choice V7); MAC **3c:52:82:1a:9f:07** → 3c = 00111100 →
  00111110 = 3e → **3e52:82ff:fe1a:9f07** (check ipv6 1); **a6 → a4**.
- **Types** (page 9): 2000::/3 (2000–3fff), fe80::/10 (fe80–febf), fc00::/7 (fc00–fdff; fd in practice), ff00::/8,
  ff02::1 all nodes, ff02::2 all routers, ::1 loopback, :: unspecified; Records' solicited-node group **ff02::1:ff00:10**
  (page 9 says "it starts ff02::1:ff"; Lab 23 step 5 shows FF02::1:FF…); quiz Q25's fe80::5a1:2bff:fe3c:1 (link-local)
  vs 2001:db8:0:fe80::1:abcd (not).
- **Tunnel** (page 10 + Lab 24): HQ lo6 **2001:db8:10:100::/64**, South lo6 **2001:db8:10:120::/64**, HQ–South link
  **172.16.2.0/30** (HQ G0/1 **172.16.2.1**, South G0/0 **172.16.2.2**), Tunnel0 **2001:db8:10:ffff::1 / ::2**; 6in4 =
  protocol **41**, GRE = **47**; tunnel MTU **1500 − 20 = 1480**, GRE **1476**.
- **NAT64 / DNS64** (page 10 + Lab 24 step 6): prefix **64:ff9b::/96**; 198 = 12 × 16 + 6 = **c6**, 51 = 3 × 16 + 3 =
  **33**, 100 = 6 × 16 + 4 = **64**, 10 = 0 × 16 + 10 = **0a** → **64:ff9b::c633:640a** = 64:ff9b::198.51.100.10.
- **VXLAN sizes:** outer Ethernet 14 + outer IP 20 + UDP 8 + VXLAN 8 = **50**; a 1500-byte VM packet → a **1550**-byte
  outer IP packet; underlay MTU **9000** (jumbo) or **≥ 1600**; UDP **4789**.
- **Labs:** Lab 23 "Two Stacks" (45 min, opens brightwater-1-7-addresses.pkt, saves brightwater-1-8-dualstack.pkt →
  chapter 2.1's Lab 27); Lab 24 "Across the IPv4 Sea" (50 min, opens brightwater-1-7-summary.pkt, saves
  brightwater-1-8-tunnel.pkt → Lab 25); Lab 25 "The Golden Config" (50 min, opens brightwater-1-8-tunnel.pkt, saves
  brightwater-1-8-golden.pkt → chapter 2.1's Lab 26). Lab 19 "Spine and Leaf" is called back once (vxlan-walk b5).
- **Checks run** (scratchpad l18/p2/checks.py, Python `ipaddress`, **81 PASS, 0 FAIL**): the page-9 shortening and the
  leading-zero-only intermediate; Q23's expansion and its count of written groups; check ipv6 4's shortest form; the
  equal-runs drill; check ipv6 2 (2001:db8:0:0:1::1 == 2001:db8::1:0:0:1); the four invalid strings rejected and ::1 /
  fe80::1 accepted; /48 /56 /60 counts; the /56's first and last /64 (ab00, abff) and check ipv6 3's 256; every plan /64
  (:1:, :2:, :11:, :12:, :100:, :120:, :ffff:) inside 2001:db8:10::/48; hex 11 = 17; Records' exploded form; both
  EUI-64 results, the a6 flip and the bit patterns of 00, 02, 3c, 3e; the full EUI-64 address; the three NAT64 results
  from Lab 24 step 6 (c633:640a, cb00:7106, c000:201 → 192.0.2.1) and the decode; the 16q + r of 198, 51, 100, 10;
  64:ff9b::198.51.100.10 == 64:ff9b::c633:640a; 2^128, 2^32, 2^24, 2^12 − 2; 14 + 20 + 8 + 8; 1480 / 1476; the ranges of
  fe80::/10, fc00::/7, 2000::/3; quiz Q25's two addresses; fd12:3456::1 in fc00::/7; ff05::2 and ff02::1 multicast;
  Records' solicited-node address; Lab 23 step 6's shortening and expansion. Plus the ready check's new items
  (2001:db8:0:10::1; 0a → 08). **v2:** l18/ed2/checks_v2.py = the same 81 plus 12 for the v2 changes (**93 PASS, 0
  FAIL**): the laptop's link-local fe80::21b:63ff:fe84:45e6 (eui64 b8, desktop), the types ruler's segment positions
  (global = one eighth: desktop x 165–270, phone 97.5–155; the inset's fe80–febf, fc00–fdff and ff00–ffff), 2001:db8::/32
  not globally routable (types b0), 96 + 32 = 128 (nat64 b2), two hex digits = 8 bits (prefixes b4), Records'
  solicited-node group (no-broadcast b2).

## Chapter text alignment
Moved at reconciliation (v1.1) into Part 1's ONE list, "Chapter and lab alignment (both parts)" in
docs/video-plans/network-plus-1-8.md, with file, line, problem and the exact old → new text: this draft's **C1**
(legacy.example → WebHost) is item **7**, **C2** (North's "clinic number") item **8**, **C3** (South's /64: Lab 23's plan
vs Lab 24's loopback) item **9**, now the smallest edit that makes the chapter and both labs agree (one string in Lab 23
step 6's verify text: South 2001:db8:10:120::/64, the prefix Lab 24 uses), **C4** item **10** and **C5** item **11** (both
no edit). This part's video-only choices are **V6–V10** there: V6 the chapter's VXLAN example happens in Riverside's data
center; V7 the EUI-64 MAC is Part 1's infected laptop (the chapter uses the same MAC on pages 2 and 9); V8 the IPv6-only
phone is Dana's; V9 the moved VM is VM-B (v2) and dci's VM is "the X-ray archive"; V10 scene order = page order (4, 9, 10, 11). Every number matches
pages 4, 9, 10 and 11 and Labs 23–24 (checked by script).

## Story
- **Cold open (problem):** two kinds of address trouble. A cloud provider's two customers both built on 10.0.0.0/24 in
  one data center (clashing addresses, with thousands of customers behind them), and IPv4 itself has run out (32 bits,
  4.3 billion, the pool empty in 2011), so Brightwater's provider has handed the clinic a block that looks like
  2001:db8:10::/48. Then IPv6's own puzzle: Dana's phone gets only IPv6, and WebHost has only IPv4. The four jobs go on
  Dana's whiteboard: **1 Two customers** (both 10.0.0.0/24), **2 Riverside** (servers move between racks, and even
  between buildings, and keep their IPs), **3 New
  block** (2001:db8:10::/48), **4 Dana's phone** (IPv6-only → WebHost). "New wrappers and new addresses" solve all four.
- **Thread:** one dock chip at a time: card 2 through vxlan-why, vxlan-wrap and vxlan-walk (Riverside's racks: VM-B
  moves in vxlan-why b2 and answers again in vxlan-walk b7), card 1 in tenants (ticked b2, "job one, done"), card 2
  again in dci (between buildings; ticked b2, "job two, done"), card 3 from ipv6-why through
  prefixes (ticked prefixes b6, "job three, done"), card 4 in nat64 (ticked b8, "job four, done"). No dock chip from
  headers or from types to tunnel, so no ticket sits beside an answer it could be confused with (the 1.4 lesson).
  "Every wrapper costs space" is set up in headers b5 and paid off in tunnel b4 (the tunnel MTU).
- **Payoff:** the IPv6-only phone reaches WebHost: DNS64's address built pair by pair (c6 33 64 0a), the NAT64 gateway
  translating and the reply coming back as IPv6 (nat64 b6–b8, chime); then the board closed with all four answers and
  the four look-alikes (final).

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | Clashing addresses, missing addresses | 292 | vxlan | `wrap-open` (new; TenantBox, AddrGrid, Whiteboard) | — |
| 2 | title | New Wrappers, New Addresses | 8 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 72 | — | `part-map` (reused, two parts, current 1) | — |
| 4 | plan | Class plan | 114 | — | `class-plan` intro (reused + doneSummary) | Labs 23–25 |
| 5 | vxlan-why | One subnet across racks | 253 | vxlan | `vxlan-why` (new; Fabric, VmChip, AddrGrid) | — |
| 6 | vxlan-wrap | Wrap the whole frame | 238 | vxlan | `vxlan-wrap` (new; Fabric, WrapBar, KIT Chip, AddrGrid) | — |
| 7 | vxlan-walk | Follow one frame | 312 | vxlan | `vxlan-walk` (new; Fabric, VmChip, WrapBar, KIT Chip) | Lab 19 callback |
| 8 | headers | The wrapper up close | 194 | vxlan | `header-fields` (reused + ruler, CC9) → MtuBar (on PlanBar) | — |
| 9 | tenants | Two customers, one fabric | 178 | vxlan | `vxlan-tenants` (new; Fabric, TenantBox, RowTable) | — |
| 10 | dci | Between data centers | 297 | vxlan | `dci` (new; SiteBox, mini Fabric, ShipBox) | exam pin |
| 11 | ipv6-why | Why IPv6 | 192 | ipv6 | `ipv6-why` (new; AddrGrid) | — |
| 12 | hex | Hexadecimal, four bits a digit | 285 | ipv6 | `hex-digits` (new; HexTable, HexTiles) | — |
| 13 | shorten | Two shortening rules | 313 | ipv6 | `hex-shorten` (new; HexTiles) | — |
| 14 | expand | Expanding, and addresses that can't exist | 247 | ipv6 | `hex-expand` (new; HexTiles) | page 9 tool |
| 15 | prefixes | /64s and Brightwater's /48 | 315 | ipv6 | `ipv6-prefix` (new; HexTiles) | — |
| 16 | types | Address types | 335 | ipv6 | `ipv6-types` (new; PrefixRuler = PlanBar + CC4 tickFmt) | exam pin, Lab 23 |
| 17 | no-broadcast | No broadcast: NDP | 188 | ipv6 | `ipv6-ndp` (new; LanMap mini, MsgLadder) | Lab 23 |
| 18 | slaac | Addresses that build themselves | 184 | ipv6 | `ipv6-slaac` (new; LanMap mini, HexTiles, AddressCard) | Lab 23 |
| 19 | eui64 | EUI-64, step by step | 401 | ipv6 | `eui64` (new; Laptop, HexTiles byte tiles, BitCells) | Part 1 callback |
| 20 | dual-stack | Run both | 218 | ipv6-transition | `dual-stack` (new; LanMap + CC10, WrapBar, FeatureTracker) | Lab 23 |
| 21 | tunnel | Carry IPv6 across IPv4 | 247 | ipv6-transition | `ipv6-tunnel` (new; ClinicWan, WrapBar, MtuBar, FeatureTracker) | Lab 24 |
| 22 | nat64 | An IPv6-only phone meets an IPv4-only server | 446 | ipv6-transition | `nat64` (new; MsgLadder, HexConv, HexTiles, FeatureTracker) | Lab 24 |
| 23 | which-tool | Which tool fits? | 103 | ipv6-transition | `which-tool` (new; FeatureTracker, RowTable) | exam pin |
| 24 | final | Dana's whiteboard, done | 95 | compare | `wrap-final` (new; Whiteboard, LookAlikes) | — |
| 25 | next | The map, complete | 29 | — | `part-map` closing (reused) | — |
| 26 | homework | Homework | 216 | — | `class-plan` homework (reused) | Labs 23–25 |
| | | **total** (149 beats) | **5,772** | ≈ 33 min at 175 wpm · ≈ 35.6 min at 162 wpm | | |

Scene files (settled v1.1, reconciliation decision 1; roughly equal thirds): **np-1-8c.js** = open, vxlan-why,
vxlan-wrap, vxlan-walk, headers' `headers-mtu` builder, tenants, dci (≈ 1,765 words); **np-1-8d.js** = ipv6-why, hex,
shorten, expand, prefixes, types, no-broadcast (≈ 1,875 words); **np-1-8e.js** = slaac, eui64, dual-stack, tunnel, nat64,
which-tool, final (≈ 1,690 words). Part 1 holds np-1-8a/b. Which drawing lives where: "Part-2-only drawings". headers uses
`header-fields` (np-1-1) for b0–b3 and the `headers-mtu` builder for b4–b5; title, map, plan, next and homework use
teach.js.

## Conventions used in every scene below (as 1.7; the IPv6 additions are new)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#n» = its n-th
  occurrence. Every cue is one word as `normWord` sees it (lower case, letters and digits only: «forty-seven» =
  "fortyseven", «VM-A» = "vma", «VTEPs'» = "vteps", «A» = "a"). **Default cue key = the normalised word + the beat
  number (+ `k<n>` for «word#n»)** — the chapter's convention for both parts (Part 1's Conventions, reconciliation
  decision 5), chosen because this part cues the same hex digits and numbers beat after beat; «word→key» names a key
  explicitly; the lesson file writes every key explicitly. Checked by script: 0 duplicate keys in any scene.
- Option lists in a scene's visual (rowCues, pagesDesc, subCue, rowPulse, itemCues, doneCues, recap chips …) name cue
  KEYS: the default `<word><beat>` key or an explicit «word→key».
- Each beat's SHOW list is its said → shown table (one entry per claim, number or term: the cue word, what appears,
  where the phone differs). "Phone:" lines give the 540×675 difference.
- **Numbers in SAY are words, numbers on screen are digits** (the 1.3 convention), so the subtitle reads what the
  narrator says. **IPv6 in SAY (the chapter's hex rule, in Part 1's pronunciation watch-list):** hex is spoken ONE
  DIGIT AT A TIME, digits as words and letters as capital letters ("two zero zero one", "zero D B eight", "F E eight
  zero", "C six three three"); a group is never read as a decimal number ("one zero", never "ten"; "one one", never
  "eleven", which hex b5 makes a rule); groups are separated by commas in SAY (a pause), "colon" is spoken only where the
  written form is being built (shorten, expand, the NAT64 address), and "::" is "double colon" (or "colon colon" inside
  ::1 and ff02::1, where the screen shows it so). **Prefix lengths stay decimal words** ("slash forty-eight"), and
  prefixes start "slash" (prefixes b0 teaches that the prefix length is decimal). Whole addresses are spoken at most once
  per scene; after that only the changing group ("colon colon one zero"). 2001:db8 is never read as "two thousand one".
  On screen every IPv6 address is lower-case hex in mono (Lab output in capitals is shown only inside a LabStrip quote).
- **IPv4 numbers** as in 1.7 ("one ninety-eight dot fifty-one dot one hundred dot ten"); ports as "forty-seven
  eighty-nine", protocols as "protocol forty-one"; VNIs as "fifty ten" / "ten thousand one".
- **Bits:** a byte (EUI-64) is named by runs ("six zeros, then a one, then a zero"); 4-bit hex patterns are labels with
  commas ("zero, zero, one, zero"), 1.7's decision 11. Never more than 16 cells in a phone row.
- **Colour rule:** red only for a real fault: the moved VM nobody can reach (vxlan-why b3), full-size frames dropped
  by a 1500 MTU (headers b4), "DHCP failed" on the APIPA chip (types b2). **Amber = this changes / trap / the
  wrapper's cost**: the 4,094 overflow, the "≠ VNI" tag, restored leading zeros, the inserted ff:fe, the flipped bit,
  "≠ fixes the shortage", the tunnel's MTU room, "+ 50", the IPv6 block a firewall doesn't check. **Neutral ✕** (XBadge `tone: 'neutral'`) for wrong-by-design:
  the invalid addresses, ghost wrong answers (2001:db8::1, misplaced A, /120), "no direct talk", dual stack for job 4.
  No layer colours. Network part = filled tiles (network tint), interface ID = open tiles, dashed = an empty slot.
- **Never scale text** (v2: no group that holds text is shrunk or enlarged anywhere in this plan — the fabric, the
  board, the ladder and the map fade in place instead; a travelling packet is drawn at its own size, never grown into a
  bar); labels ≥ 20 desktop / ≥ 19 phone units; hex digits mono ≥ 22 desktop / ≥ 22 phone in tiles. Content text is never
  faint; only objects the narration sets aside dim (30–40%), and nothing dimmed carries a label the narration needs.
- **Nothing new is drawn over a half-dimmed picture** (motion S6, the 1.3 lesson): what is set aside fades to 0 (or
  ≤ 15%), or the new content sits on an opaque `--surface` card. **Fabric-area rule** (motion M11): any text block in the
  fabric's area (desktop x 150–850, y 96–446; phone x 24–516, y 96–446) is on an opaque card, or the fabric is at ≤ 15%
  first.
- **Phone layout for IPv6 (designed first):** a full address (39 characters) never sits on one phone line. HexTiles on
  phones = two rows of four tiles (104 × 54, mono 26, colon gaps 14: x 41–499, row pitch 70, row 1 ending in ":"); a
  shortened form ≤ 22 characters may re-lay to one row; a short form of 23–32 characters is typed as one mono line at 22
  units (≤ 422 units); the network prefix / interface ID split is the ROW BREAK on phones (row 1 = prefix, row 2 = ID).
  VXLAN's outer headers stack VERTICALLY on phones (WrapBar `vertical`, outer header on top). When a phone row of
  HexTiles carries a bracket label above it, the row pitch opens to 84 (shared request R3).
- **Fixed lanes:** dock lane desktop y 24–64 (chip start-anchored at x 40; callback chips end-anchored at x 920 — except
  in dual-stack, tunnel and nat64, where the FeatureTracker's one-line desktop home holds the right half of the top lane
  (shared request R1) and callback chips and tags start-anchor at (40, 46) instead), phone top lane y 30–62 (one chip at
  a time, end-anchored at x 506; a callback chip takes the lane for 2.5 s and the dock chip fades out and back, the 1.6
  rule). **LabStrips** (motion M3, the np-1-4 code default): desktop band y 452 (h 60, or 64 with a sub → ends ≤ 516),
  phone y 576 (h 50, or 70 with a sub → ends ≤ 646). Per-scene exceptions, each written into its beat: vxlan-walk b5
  (the Fabric's rack labels off while the strip shows), types b1 (a TOP band: desktop y 84–144, phone y 150–200), dual-stack
  b2 (desktop in the card lane x 470–920, y 330–390; phone y 540), tunnel b2 (desktop x 300–660), nat64 b9 (phone y 570, two
  lines). On phones the FeatureTracker row (y 640) fades while a strip holds the bottom band.
- **No teacher marks are planned.** Every sentence has its own animated event (Motion plan check: ≤ 11 spoken words
  between events in every scene); marks are added only if the stillness scan finds a gap, under the 3-mark rule.
- Sound effects point at cue keys: `pop` for card titles and table rows, `whoosh` for the VM's move and the travelling
  chips, `tick` for counters (hex b0, prefixes b3), `buzz` for the three red faults, `chime` for payoffs only (tenants
  `job2`, dci `job2`, prefixes `job6`, nat64 `job8`, final `done1`, next `ch`).
- Nothing is drawn before its word; one main mover per beat; each scene's set is drawn from its first frame; an in-scene
  stage change fires on the beat's first cue word; sequences that must finish inside their beat carry a duration (the
  VM's arc 1.2 s, travelling chips ≤ 1.4 s, tile retypes ≤ 0.6 s, counters ≤ 2.5 s), started ≥ 0.6 s before the beat
  ends (the 1.7 round-2 lesson).

## Shared components (np-1-8.js; ONE props spec each, in Part 1's file)
Specified once in Part 1's "Shared components (np-1-8.js) — reconciled" (reconciliation decision 2); this part uses them
by name, with the props listed there. **v2:** what the plan review needed from them is filed as shared requests R1–R7
(section "Shared requests to Part 1" below; Part 1's editor merges them into its spec):
- **HexTiles** — hex, shorten, expand, prefixes, slaac, eui64 (two-digit byte tiles `n: 6 | 8`, then `n: 4`), nat64
  (`n: 2`). Part 1's spec is this draft's proposal plus every prop this part's beats use (`colonO`, `fill`, `digitMarks`,
  `sweep`, a two-line `short`). **v2, shared request R3:** the phone row pitch 84 under a bracket label (prefixes,
  slaac), and for eui64 (MacTiles dropped, motion S12) byte tiles (desktop 72 × 56 / phone 46 × 52, mono 26 / 22),
  `grow[i]`, `newTag[i]` and `pair`.
- **WrapBar** (on np-1-4 `PacketBar`) — every wrap in this part: vxlan-wrap b2, vxlan-walk b0–b2 / b6 (the wrapper that
  builds and peels; WrapChip is dropped, motion S12), dual-stack b0, tunnel b1 / b3 / b5 (`kind: 'payload'` = the frame
  or packet inside, a block entering on its own cue = its `p` + the `fresh` NEW tag, `peel`, `lid`, `bracket.text`, `h`,
  `bw`, `vertical`, `along`). **v2, shared request R6:** the vertical form honours `h` (vxlan-walk's phone stack of
  30-tall rows). The small travelling packet in vxlan-wrap, vxlan-walk, tenants and dci is a KIT `Chip`.
- **FeatureTracker** — the objective's three compatibility tools from dual-stack b1 to which-tool: `n: 3`, slots 'Dual
  stack' / 'Tunneling' / 'NAT64', `numbered`, `pulse` (dual-stack b1), `cross` (nat64 b0), `layout: 'header'` +
  `pLayout: 'stack'` (which-tool). **v2, shared request R1** (motion M2: the old desktop bottom-lane row sat on LanMap's
  names and on nat64's tiles): desktop = Part 1's one top-lane home, here with `line: true` (all three numbered pills on
  one line, end-anchored at (920, 46)); phone `pLayout: 'row'` at `pY: 640`, fading while a LabStrip holds the band.
- **ClinicWan** (`wan` layout) — tunnel: the three clinics in the same places as Part 1's SD-WAN scenes, the three `p2p`
  links and one `tunnels` entry with `route: 'link'`, `enc: false`. **v2, shared request R2** (motion M14, phone S16):
  the site `tag`, site `ring`, `tunnels[].ends` and `tunnels[].label` props are dropped from the shared spec (this scene
  draws its islands, tags, end addresses and labels itself from `clinicGeo`), and a p2p link gets `labelAt`.
- **Laptop** — eui64 b0: Part 1's infected laptop, cleaned (`infected: 0`).
- From earlier chapters, reused: np-1-6 `Fabric` (2 spines, 4 leaves; `badge`, `flows`, `racks`, `rackLabels`),
  `SiteBox`, `Hull`, `StoryGlyph` (`xray`, `car`, `calendar`, `camera`, `prompt`, `loop`), `Dev`, `Link`, `Lt`; np-1-7
  `AddrGrid` (`kind: 'cell'`), `BitCells` (`big8`, `state.flip`, `sum`), `LanMap` ('mini' in no-broadcast and slaac;
  'full' with cloud / WebHost / newPC off in dual-stack, + **CC10 `addr2`**, shared request R5), `AddressCard`
  (compact), `LookAlikes` (`layout: 'lines'` desktop, `'cards'` phone), `PlanBar` (+ CC4 `tickFmt`; also under MtuBar);
  np-1-4 `MsgLadder`, `LabStrip` (`PacketBar` only under WrapBar); np-1-3 `Tube`; np-1-5 `Whiteboard`, `DockChip`,
  `RowTable`; np-1-1 `header-fields` (+ its `ruler` with **CC9**, shared request R4); np-1-2 `Glyph` (`vm`, `globe`,
  `tablet`, `swap`, `folder`, `rack`, `nat`), `Pkt`, `Appl`; KIT `Chip`, `Pill`, `Arrow`, `Check`, `XBadge` (neutral),
  `Burst`, `Firewall`; teach.js `part-map`, `class-plan`, `title-icons`. (np-1-6 StoryGlyph has no `film`: the X-ray
  glyph is `xray`, shared request R7.)

## Part-2-only drawings (np-1-8c/d/e.js)
**Where each lives** (reconciliation decision 1: a drawing only Part 2 uses lives in Part 2's scene files; when two of
them use it, it lives in the earlier file and is exported to the later one):

| File | Scenes | Drawings | Exports to |
|---|---|---|---|
| np-1-8c.js | open, vxlan-why, vxlan-wrap, vxlan-walk, headers (b4–b5 builder), tenants, dci | TenantBox, VmChip, MtuBar, ShipBox, WB_DECK_18B | np-1-8e.js: MtuBar (tunnel b4), WB_DECK_18B (final) |
| np-1-8d.js | ipv6-why, hex, shorten, expand, prefixes, types, no-broadcast | HexTable, PrefixRuler wiring | np-1-8e.js: HexTable (nat64 b3's one-cell chip) |
| np-1-8e.js | slaac, eui64, dual-stack, tunnel, nat64, which-tool, final | HexConv | — |

- **HexTable** (hex; nat64 b3's chip) — the 16 hex digits with their 4 bits (and decimal for a–f). `HexTable({ P, x, y,
  layout: 'row' | 'grid' | 'strip' | 'chip', typeP = { hex, bits, dec }, hi = [], bracket = { cols, bits: [from, to],
  text }, fold = 0, digit, o })`. `typeP` values are 0…1 sweeps across the 16 columns, or arrays of 16 per-column values
  (hex b1 types the decimals 10–15 one per spoken word); `fold` 0…1 re-lays the phone 4 × 4 grid as the 2 × 8 strip
  (hex b3, when the tiles arrive); `layout: 'chip'` + `digit` draws one column as a small chip ("12 = c", nat64 b3).
  Desktop one row of 16 columns 55 wide (x 40–920): hex 24 mono at +30, bits 19 mono at +62, decimal 19 at +90; phone a
  4 × 4 grid (cells 118 × 70: "a · 10" on line 1 at 24, bits on line 2 at 19 mono) or a 2 × 8 strip (cells 58 × 56).
  (Part 1 doesn't use it, so it stays Part 2's: reconciliation decision 2.)
- **WrapChip and MacTiles are dropped in v2** (motion S12, "reuse over new code"): the wrapper that builds and peels is
  the shared WrapBar (with `p`, `fresh`, `peel`, `lid`, `along`, `vertical`), the small travelling packet is a KIT
  `Chip`, and the EUI-64 byte tiles are HexTiles with two-digit groups (shared request R3).
- **Whiteboard deck WB_DECK_18B** (np-1-5 `Whiteboard` with `deck`, reused): four cards (below), exported from np-1-8c.js for `final`.

**WB_DECK_18B** (np-1-5 geometry: desktop board x 40–600, y 70–480, cards 262 × 170; phone x 24–516, y 70–390, cards
234 × 136; phone ≤ 19 characters per sub or answer line):
1. "Two customers" / "both 10.0.0.0/24" · dock "Two customers · both 10.0.0.0/24" → "Two customers ✓ · VNIs" · answer
   "VNI 10001 / 10002" / "same range, apart".
2. "Riverside" / "VM moves, keeps IP" (rack glyph; open b6 adds the X-ray glyph and a second rack glyph: "between
   racks, and even between buildings") · dock "Riverside · VM moves, keeps IP" → "Riverside ✓ · VTEPs + DCI"
   · answer "segment stretched" / "VTEPs + DCI".
3. "New block" / "2001:db8:10::/48" · dock "New block · 2001:db8:10::/48" → "New block ✓ · /64 plan" · answer "65,536
   /64s" / "/64 per LAN".
4. "Dana's phone" / "IPv6-only → WebHost" (tablet glyph) · dock "Dana's phone · IPv6-only → WebHost" → "Dana's phone ✓ ·
   NAT64" · answer "DNS64 + NAT64" / "64:ff9b::c633:640a".
The longest dock chip, "Dana's phone · IPv6-only → WebHost" (34 characters), is ≈ 381 units at 20 desktop (x 40–421)
and ≈ 362 at 19 on phones (x 144–506).

- **TenantBox** (open, tenants) — an outlined box with a title ("Customer A"), an address line (mono 22) and up to three
  server glyphs; `pulse`, `hi`, `docked` (shrinks to a one-line chip in the dock lane: "Customer A · 10.0.0.0/24").
- **VmChip** (vxlan-why, vxlan-walk, dci) — a rounded rect (desktop 30 tall, phone 28) with KIT Glyph `vm` and a
  name, its width = the text + 44 (76 for "VM-B", ≈ 175 for "X-ray archive": motion S15), optional sub-line ("VNI 5010")
  and a tag under it ("IP kept"); travels along an arc (`along`).
- **MtuBar** (headers b4–b5, tunnel b4, dci b7 in miniature) — a thin wrapper on np-1-7 `PlanBar` (motion S12: range [0,
  1600], `segs` for the packet fill ('used') and the amber overflow ('out', a red ✕ on it = a fault), a `marker` for the
  limit line and its label, and for the tunnel an inner "room" band with the header blocks at its left). Its only new
  piece is the scale break: on `raise` 0…1 a break glyph opens between 1600 and the bar's end and the limit marker
  slides to the end, relabelled "9000 (jumbo)". No text inside it is ever scaled.
- **ShipBox** (dci b5–b7) — car (StoryGlyph `car`), container outline with a painted number, truck and ship outlines, two
  port cranes, and three mapped tags; the "+ 50" bar for where it breaks.
- **HexConv** (nat64 b2–b5) — four rows "<octet> ÷ 16 = q r … → hex pair", each column typing on its cue, a HexTable
  chip for "12 = c" and "10 = a", the result in mono 30; phone rows "198 ÷ 16 = 12 r 6 → c6".
- **PrefixRuler** (types) — not new code: a PlanBar with range [0, 0x10000], CC4 `tickFmt` (hex labels), `segs` for the
  four ranges (each segment's x computed from its hex range, never hand-typed: SME M5) and `markers` at 0 for ::1 and ::
  on desktop, plus a second PlanBar with `window: [0xfc00, 0x10000]` as the zoom inset joined to the ruler's last sliver
  by one dashed leader. Its labels and the example tick sit in the lanes types' Set names.

---
### 1 · open — Clashing addresses, missing addresses (`wrap-open`, new; TenantBox, AddrGrid, Whiteboard)
Set from frame 1: a data-center outline at 35% (desktop rounded rect x 300–660, y 120–300 with a fabric slab drawn as a
thin strip of 6 small switch glyphs at y 268; phone x 120–420, y 130–290), no tenants yet. Lanes: desktop tenant boxes
left (x 60–280, y 140–280) and right (x 680–900, y 140–280); phone stacked under the outline (x 34–506, y 316–386 and
y 400–470). A top lane y 24–64 stays free for the dock chip from b6 on.

b0 SAY: "Last class was about networks run by software. Today is about what those networks carry: the packets, and the addresses on them. And it starts with two kinds of trouble. The first is addresses that clash."
- SHOW: «software» a small callback chip "Part 1: software" in the top lane (it fades on the next cue); «packets» the outline
  brightens and a frame chip (KIT Chip, two parts "hdr | data") slides along the fabric strip; «addresses» a dashed
  address tag pops on the chip; «trouble» the chip parks centre-bottom (desktop (480, 330), phone (270, 300)); «clash»
  two empty tags slide toward each other over the outline and bump (a small shake), "≠?" in amber between them.

b1 SAY: "A cloud provider hosts two customers, A and B. Each one built its servers on the same private range, ten dot zero dot zero dot zero, slash twenty-four, in the same data center."
- SHOW: «cloud» a small cloud glyph tops the outline with the tag "cloud provider" (desktop (480, 104), phone (270, 112));
  «customers» two TenantBox outlines draw (left / right; phone stacked), titles «A#2→ta» "Customer A", «B» "Customer B";
  «servers» three small server glyphs inside each box; «range» both boxes type "10.0.0.0/24" (mono 22) together;
  «same#2→same2» both address tags pulse amber; «data» thin dashed leaders join both boxes to the one fabric strip.
- Phone: the boxes are 472 × 70, servers at their right end, the address at x 50; leaders run up to the outline.

b2 SAY: "So the very same server addresses exist twice. When a frame heads for one of them, which customer's server should get it? The provider has to keep them apart, and it has thousands of customers, not two."
- SHOW: «twice» the matching server glyphs in both boxes pair-glow; «frame» the parked chip rises into the fabric strip;
  «which» it stops between the two leaders with a "?" pill; «apart» a dashed wall drops between the boxes (unlabelled,
  "?" on it: the answer is VXLAN, named later) — desktop a vertical dashed line at x 480 from y 126 to y 244, ABOVE the
  fabric strip, so it never crosses the chip and its "?" pill on the strip (y 268); phone a horizontal dashed line at
  y 393 in the 14-unit gap between the two stacked boxes, its "?" at its right end (x 500); «thousands» a grid of 48
  tiny tenant boxes fades in behind at 30% (desktop rows at y 330–470, phone y 486–560), each with a dot; «two» the two
  real boxes glow over the grid.

b3 SAY: "The second kind of trouble is addresses that run out. An IPv4 address has thirty-two bits, about four point three billion addresses. There are far more devices than that, and the central pool of IPv4 addresses ran dry in twenty eleven."
- SHOW: «second» the cloud picture fades out in place (0.5 s; nothing in it is scaled) while the fresh stage's lanes
  are already empty; «out» a small fuel-gauge glyph with "running out" in the top lane;
  «thirty-two» AddrGrid (np-1-7, `kind: 'cell'`, n 32, desktop one row of 32 cells 22 × 30 at x 128–832, y 150; phone
  two rows of 16, cells 26 × 30, x 62–478, y 150 / 188) fills left to right in 0.8 s; «four» a counter pill "≈ 4.3
  billion" under it (desktop (480, 222), phone (270, 252)); «devices» small device glyphs (np-1-2 Glyph `tablet`, np-1-6
  Dev `pc` and `server` at s 0.5) stream in from the right in a row and pile past the counter (desktop y 300, phone
  y 320); «pool» an empty-bucket tag "IPv4 pool"; «twenty» it gets "2011: empty" (amber).

b4 SAY: "So Brightwater's provider has given the clinic a new kind of address block, this one. Letters, colons, a double colon. Those letters aren't a typo. It's IPv6, and by the end of today you'll read it as easily as an IPv4 address."
- SHOW: «Brightwater's» a small clinic glyph (np-1-6 SiteBox, `hq`) with "Brightwater" (desktop (160, 420), phone (90,
  430)); «block» the short form "2001:db8:10::/48" types in mono 30 beside it (desktop start x 260, y 430; phone
  centred (300, 500) at 26, under the clinic); «Letters» "db8" glows; «colons» the single colons glow; «double» the
  "::" glows; «typo» a small "✓ not a typo" tag under the block; «IPv6» the tag "IPv6" pops over it; «read» the block
  flips to a calm full-strength state (the glows clear); «easily» an IPv4 chip "192.168.10.11" appears beside it for
  comparison (desktop (700, 430), phone (270, 560)).

b5 SAY: "And IPv6 brings its own puzzle. Dana's phone is on a mobile network that hands out only IPv6 addresses. The web server she needs, WebHost, has only an IPv4 address. How can they talk at all?"
- SHOW: «puzzle» everything above the block (the 32 cells, the counter, the device pile, the gauge and the bucket tag)
  fades to 0, so the two devices arrive on a clean field (motion S6: nothing new is drawn over a half-dimmed picture);
  the block, the clinic and the IPv4 chip stay; «phone» a tablet glyph "Dana's phone" (desktop left (180, 250), phone
  (110, 230)); «IPv6#2→v6only» its tag "IPv6 only"; «WebHost» a server glyph "WebHost" (desktop right (780, 250), phone
  (430, 230)) with «IPv4» the tag "IPv4 only" (its address is shown only when it is spoken, in nat64); «talk» a dashed
  line from the phone toward WebHost stops halfway with a "?" (not red: nothing is broken yet, it simply can't be done
  without a tool).

b6 SAY: "Those are the four questions on Dana's whiteboard today. Two customers on one range. Riverside, the animal hospital that stores Brightwater's X-rays, whose servers must move between racks, and even between buildings, and keep their addresses. The clinic's new block to plan. And her phone, which has to reach WebHost."
- SHOW: «questions» (the 1.5/1.6 media-open) the phone/WebHost line, the address block and the clinic fade in the first
  0.25 s while the board (np-1-5 Whiteboard, deck WB_DECK_18B, four card slots) draws (v3, beginner NEW-2: each card carries a small number "1"–"4" (19 / 800) in its
  top-left corner from the moment it draws, the glyphs sitting in its top-right, so the later "job one … job four"
  points at a card, and b7 calls them "jobs"); «customers» card 1 "Two customers"
  / "both 10.0.0.0/24"; «Riverside» card 2 title "Riverside" with a small rack glyph (np-1-2 Glyph `rack`) in its
  corner; «X-rays→xrays6» a small X-ray glyph (np-1-6 StoryGlyph `xray`) joins the rack glyph; «move» its sub "VM
  moves, keeps IP"; «buildings» a second rack glyph pops beside the first (two places, not one); «block» card 3 "New
  block" / "2001:db8:10::/48"; «phone» card 4 title "Dana's phone" with a tablet glyph in its corner; «WebHost» its sub
  "IPv6-only → WebHost".

b7 SAY: "Two big ideas solve all four jobs: new wrappers, and new addresses. We'll start with the wrappers."
- SHOW: «wrappers» desktop: the right panel line 1 "new wrappers" (628, 160) 22 / 800 with a thin leader to cards 1 and
  2, which glow; «addresses» line 2 "new addresses" (628, 196), cards 3 and 4 glow; «start» line 1 pulses. Phone: the
  two words under the board (centred (270, 432) / (270, 466)), the same glows.

Motion: one main mover per beat (the chip and tags → the tenants → the frame and wall → the 32 cells → the block → the
two devices → the board). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the tenants stacked under the outline; the 32 cells as two rows of 16; the block "2001:db8:10::/48" at 26
units (16 characters ≈ 250 units); the phone/WebHost pair at y 230 with two-line tags; the board in its 1.6 phone
geometry (x 24–516, y 70–390) with the two words under it.
### 2 · title — New Wrappers, New Addresses (`title-icons`)
visual: `{ kicker: 'Network+ · Chapter 1.8 · Part 2', title: 'New Wrappers, New Addresses', sub: 'VXLAN, IPv6
addressing, and getting from IPv4 to IPv6.', icons: ['switch', 'server', 'vm', 'router', 'tablet', 'globe'], pill: {
text: 'Part 2 of 2', cue: 'part' } }`. Desktop two lines at 64 ("New Wrappers," / "New Addresses"); phone two lines at 50
(13 characters each). The title names none of the labs ("Two Stacks", "Across the IPv4 Sea", "The Golden Config").

b0 SAY: "This is chapter one point eight, part two."
- SHOW: icons, kicker, title AND the sub from frame 1 (motion S5: a sub fading in on the beat's last word would be on
  screen under 0.5 s before the dissolve); «part» the "Part 2 of 2" pill.

Motion: one main mover per beat. Longest run with nothing new: 5 spoken words ≈ 1.7 s at 175 wpm (2.0 s at 150), under the 6 s gate.
Phone: two title lines at 50; the sub on two lines (≤ 32 characters each); the pill under it.
### 3 · map — The chapter map (`part-map`, two parts, current 1)
visual: Part 1's `CHAPTER_1_8_MAP` (Part 2's items in teaching order: 'VXLAN', 'Reading IPv6 addresses', 'Prefixes,
types and EUI-64', 'Getting from IPv4 to IPv6'; reconciliation decision 3),
current: 1, minutesCue 'mins' (no `wrapItems`: two cards, as Part 1 decided), previewCue 'mins' (round 1, shared S3: on 'today' Part 2's card sat empty ~15 s), doneParts: true, donePop: 'last', recap: { part:
0, chips: [['one controller', 'controller0'], ['files + Git', 'git0'], ['SASE: SD-WAN + SSE', 'sase0']] } (round 1, shared S4: the shorter chip text, since 'SASE = SD-WAN + SSE' ran past its pill; Part 1's
suggested chips, settled v1.1), itemCues: ['i1',
'i2', 'i3', 'i4'].
Two cards on desktop: each (960 − 80 − 24) / 2 = 428 units wide (≈ 37 characters a line at 20 units); Part 2's longest
item "Prefixes, types and EUI-64" (26 characters) fits one line. Part 1's card: its six items + three chips = 70 + 28 +
18 + 9 × 27 = 359 ≤ 372 (CC4's fold to "✓ 6 topics" is not needed; Part 1's six items are final). Phone:
Part 2's card open on top with its four items; Part 1's compact card shows ✓ and its line is replaced by each chip in
turn (the 1.7 behaviour), ending on the third.

b0 SAY: "Here's the map: class two of two, the last one for this chapter. Last class, software took over the network. One controller decides for many devices, configurations live as files in Git, and SASE puts SD-WAN and cloud security together."
- SHOW: «Here's→here» "You are here" on Part 2; «class→mins» "about N min" on each card; «last#2→last» Part 1's ✓ pops
  (donePop); «software» Part 1's card glows; «controller» chip 1 "one controller"; «Git» chip 2 "files + Git"; «SASE» chip
  3 "SASE: SD-WAN + SSE" (round 1).

b1 SAY: "Today: VXLAN, the wrapper that stretches a network across a data center. Then reading IPv6 addresses. Then prefixes, address types and EUI-64. And finally, getting from IPv4 to IPv6 without breaking anything."
- SHOW: «Today→today» (round 1: the 35% preview now starts on b0's "class" cue, `mins`); items to full on their words: «VXLAN→i1»,
  «reading→i2», «prefixes→i3», «getting→i4»; «breaking» Part 2's card glows once.

Motion: one main mover per beat (the ✓ and chips in Part 1's card, then Part 2's items). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: Part 2's card open on top (four items at 36 pitch), Part 1 compact below it with the chips replacing its line.

### 4 · plan — Class plan (`class-plan` intro)
Rows from `classPlan()` with Part 1's PATHS block (copied in "Class plan rows"). `doneSummary: { label: '✓ Part 1 ·
pages 1–3 + 5–8', ticks: ['prev1', 'prev2'] }` (one line on both layouts: ≈ 27 characters ≈ 273 units); no
`laterSummary` (the quiz is inside this part's block: there is no next video). rowCues: ['prev1', 'today', 'p', 'l23',
'l24', 'l25', 'quiz']; labSlots { cue: 'labs' } (no chainCue: Lab 23 doesn't chain into Lab 24; only 24 → 25 does, and
the narration says so); labDesc (≤ 30 characters): { 'ch1-8-two-stacks': 'Add IPv6 next to IPv4',
'ch1-8-across-the-ipv4-sea': 'Tunnel IPv6 over IPv4', 'ch1-8-golden-config': 'Backups, drift, versions' }; lineCues
{ l23: { desc: 'd23', opens: 'o23' }, l24: { desc: 'd24', opens: 'o24' }, l25: { desc: 'd25', opens: 'o25' } };
rowDesc { p: { d: 'VXLAN, then IPv6 + the quick reference', p: ['p4 VXLAN', 'p9–11 IPv6 + quick reference'] } };
subCues { quiz: 'eighty' }. The pages row label is "Read pages 4 + 9–11" (Part 1's CC1 = this draft's CC-A). Heights: desktop 40 + 54 + 54 + 54 × 3 + 54 = 364 ≤ 396; phone 52 + 64 + 64 + 80 × 3 + 64 = 484 ≤ 522.

b0 SAY: "You've done part one and its pages. This video is today's class. Then your homework: page four on VXLAN, and pages nine to eleven: IPv6, then the chapter's quick reference."
- R1 (round 1): (teacher: page 11 is the quick reference, not "IPv6") cues unchanged.
- SHOW: «one→prev1» the summary row appears and "✓ Part 1" ticks; «pages→prev2» "pages 1–3 + 5–8" ticks; «video→today»
  today's row highlighted ("Class: video part 2"); «four→p» the pages row "Read pages 4 + 9–11"; «VXLAN» its
  description types "VXLAN, then IPv6…" (phone line 1 "p4 VXLAN"); «eleven» the description finishes (phone line 2).

b1 SAY: "Then all three of the chapter's labs. Lab twenty-three, Two Stacks, opens your address file from chapter one point seven and adds IPv6 to the clinic, right next to IPv4."
- SHOW: «labs→labs» three dashed lab-row outlines; «twenty-three→l23» the Lab 23 row "Lab 23: Two Stacks"; «opens→o23»
  "opens brightwater-1-7-addresses.pkt" types; «adds→d23» "~45 min · Add IPv6 next to IPv4" types (2 s).

b2 SAY: "Lab twenty-four, Across the IPv4 Sea, opens your three-clinic summary file and tunnels IPv6 between two clinics. Lab twenty-five, The Golden Config, opens the file Lab twenty-four saves, so do them in order. It practices last class's habits by hand."
- SHOW: «twenty-four→l24» the Lab 24 row; «opens→o24» "opens brightwater-1-7-summary.pkt"; «tunnels→d24» "~50 min ·
  Tunnel IPv6 over IPv4"; «twenty-five→l25» the Lab 25 row; «saves» "opens brightwater-1-8-tunnel.pkt" types (key o25
  is «saves→o25»); «order» the Lab 24 and Lab 25 rows pulse together (rowPulse); «habits→d25» "~50 min · Backups,
  drift, versions".

b3 SAY: "Then the chapter quiz. Eighty percent finishes chapter one point eight, and with it, all of domain one."
- SHOW: «quiz→quiz» the quiz row "Chapter quiz"; «eighty→eighty» its sub "80% finishes the chapter" types (subCues); «domain» the
  row glows once.
- Phone: lab rows 80 tall, two lines ("~45 min · Add IPv6 next to IPv4" 31 characters ≈ 330 units / "opens
  brightwater-1-7-addresses.pkt" 35 characters ≈ 373 units; both fit the 492-unit row).

Motion: one row or line at a time. Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: heights 52 / 64 / 64 / 80 × 3 / 64 = 484 of 522; nothing within 24 units of the edge.

### 5 · vxlan-why — One subnet across racks (`vxlan-why`, new; Fabric, VmChip, AddrGrid)
Set from frame 1: np-1-6 `Fabric` (2 spines, 4 leaves, racks on, rack labels on, bands on) at 35%: desktop spines
(380, 120) / (620, 120), leaves x 230 / 410 / 590 / 770 at y 300, racks y 330–440, rack labels y 466; phone spines
(230, 130) / (390, 130), leaves x 140 / 250 / 360 / 470 at y 300, racks y 330–430, labels "1"…"4" at y 446. The dock
lane holds nothing yet. A note lane: desktop under the racks y 494 (centred text), phone y 470–520 (one line at a time)
and the top lane y 30–62. **Fabric-area rule (motion M11, this and every VXLAN scene):** any text block placed in the
fabric's area (desktop x 150–850, y 96–446; phone x 24–516, y 96–446) sits on an opaque `--surface` card, or the fabric
is at ≤ 15% (here: 0) first.

b0 SAY: "Start with Riverside, the hospital with our X-rays. Remember its data center from chapter one point six: four racks, a leaf switch on top of each, and two spines. Between the leaves, everything is routed."
- SHOW: (v3, teacher N4: open b6 glossed Riverside two minutes earlier, so this line is trimmed; the X-rays cue is
  kept) «Riverside» the dock chip "Riverside · VM moves, keeps IP" (desktop start-anchored x 40, y 30–64; phone
  end-anchored x 506, y 30–62); «X-rays→xrays» a small X-ray glyph (np-1-6 StoryGlyph `xray`) on rack 1's top server
  slot; «four» the Fabric brightens to full, racks first (0.6 s); «leaf» the four leaves pulse in turn; «spines» the
  two spines pulse; «routed» L3 badges pop on every leaf and spine (Fabric `badge`).

b1 SAY: "That means each rack is its own subnet. Routing keeps the fabric free of loops, so spanning tree never has to block a link. That's exactly why spine and leaf is built that way."
- SHOW: «subnet» each rack outline gets a tag above its label lane "subnet 1" … "subnet 4" (desktop y 494 replacing the
  rack labels; phone the labels become "net 1" … "net 4" at y 446); «loops» a looping arrow (StoryGlyph `loop`) drawn
  across two leaves and a spine fades with a neutral ✕ (desktop near (500, 210), phone (310, 215)); «block» every
  leaf–spine cable flashes once, all solid ✓ (none blocked); «way» the L3 badges glow.

b2 SAY: "Now the problem. Riverside's virtualization software moves a running virtual machine, VM-B, from a server in rack one to a server in rack four, to balance the load. The VM keeps running, and it keeps its IP address."
- SHOW: «problem» the badges settle; «virtual» a VmChip (a rounded rect "VM-B", 76 × 30 desktop / 70 × 28 phone, KIT
  Glyph `vm` inside; width = text + 44) appears on rack 1's middle slot; «VM-B→vmb» it glows; «one» rack 1 pulses;
  «four» the chip lifts and travels in a dashed arc OVER the spines to rack 4's middle slot (1.2 s; the arc clears the
  spine labels: desktop apex y 70, phone apex y 84 under the dock lane); «running#2→running» a small "running" pulse ring
  on the chip; «address» an address tag rides under the chip "IP kept" (19 / 700).

b3 SAY: "But in chapter one point seven you learned that an IP address only works on its own subnet. Rack four is a different subnet, so the moved VM's address still points at rack one. Nobody can reach it."
- SHOW: «seven» a callback chip in the top lane, desktop "1.7: an address works only on its own subnet" end-anchored at
  x 920; phone ONE line "1.7: an IP works only in its subnet" (34 characters ≈ 343 units) replacing the dock chip for
  2.5 s; «subnet» rack 1's "subnet 1" tag glows; the chip's tag retypes "IP of subnet 1" (phone end-anchored at x 506,
  so it stays inside the frame); «different» rack 4's tag "subnet 4" turns amber (this changes); «points» a dashed arrow
  from the chip's tag back toward rack 1's empty slot; «Nobody» a packet (np-1-2 Pkt) runs from Spine 1 down to Leaf 1
  and finds the slot empty: a red ✕ on the empty slot (a real fault: traffic for the VM goes nowhere).

b4 SAY: "So rack four has to be in the same subnet as rack one. A moving VM needs one layer two segment, one subnet, stretched across racks, across a routed fabric. So do server clusters that find each other by broadcast, and many older applications."
- SHOW: «same» the red ✕ clears; the "subnet 2" / "subnet 3" tags fade (motion S16: their lane is needed); a dashed hull
  (np-1-6 `Hull`) wraps racks 1 and 4 under the fabric with a gap over racks 2–3 drawn as a dashed bridge; «segment»
  the hull's tag "one layer 2 segment?" centred at (500, 494) between the "subnet 1" and "subnet 4" tags (≈ 210 units:
  x 395–605; phone (270, 520)); «routed» the L3 badges pulse amber once (the contradiction: a layer 2 segment across a
  layer 3 fabric); «clusters» two server slots in racks 2 and 3 get small "cluster" dots that join the hull;
  «broadcast→bcast» a tiny broadcast ring pulses between the two dots; «applications» a small app glyph (np-1-2 Glyph
  `folder`) on rack 2's top slot joins the hull too.

b5 SAY: "And there's a second problem, a counting problem. A VLAN ID is twelve bits. Two to the twelfth is four thousand ninety-six, and two of those are reserved, which leaves four thousand ninety-four VLANs."
- SHOW: «second» the fabric, the hull, the VM chip and the subnet tags fade to 0 (motion M11, phone S9: a clean counting
  stage for b5–b6; the dock chip stays); «VLAN» an 802.1Q tag chip "VLAN tag" (desktop (480, 150), phone (270, 160));
  «twelve» an AddrGrid strip of 12 cells (desktop x 316–644, y 196, cells 26; phone x 114–426, y 200) fills; «Two»
  "2¹²" types under it; «ninety-six» "= 4,096"; «reserved» "− 2 (IDs 0 and 4095)"; «leaves» "= 4,094 VLANs" (amber),
  each on its own line at a 28 pitch (desktop y 262 / 290 / 318; phone y 266 / 294 / 322).

b6 SAY: "For one company, that's plenty. For a cloud provider with thousands of customers, each wanting several separate networks, it runs out fast. Remember the two customers on the same range."
- SHOW: «plenty» a single company box with three VLAN chips ✓ (desktop left (180, 420), phone (130, 430)); «thousands»
  the tenant grid from the open (48 tiny boxes) fades in on the right (desktop x 560–900, y 380–500; phone x 260–510,
  y 380–470); «separate» each tiny box gets three dots; «fast» a fill bar under the grid "4,094" fills and overflows
  amber at its end (0.9 s); «Remember» the dock chip swaps to "Two customers · both 10.0.0.0/24" for 2.5 s, then back to
  Riverside's (the 1.6 rule: one chip at a time in the lane).

Motion: one main mover per beat (the fabric → the subnets → the VM's move → the failed packet → the hull → the 12
cells → the overflow bar). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the Fabric in its 1.6 phone geometry (four leaves 110 apart; the VM chip 70 wide fits a rack's 56-unit outline
by overhanging it evenly, its text 19 units); tags in the y 446 lane; the VLAN arithmetic at x 114–426 on the cleared
stage; nothing above y 84 except the dock chip.
### 6 · vxlan-wrap — Wrap the whole frame (`vxlan-wrap`, new; Fabric, WrapBar, AddrGrid)
Set from frame 1, drawn fresh (motion M11; the dissolve from vxlan-why's cleared counting stage covers the change): the
Fabric at 60% with its rack labels ("rack 1" … "rack 4"; no subnet tags), the dashed hull over racks 1 and 4, VM-B's
chip on rack 4's middle slot with its "IP kept" tag, and the dock chip "Riverside · VM moves, keeps IP". A wrap stage
waits above the fabric: desktop y 150–230 between x 120 and 840 (WrapBar horizontal, `h: 56`); phone y 130–300 (WrapBar
`vertical`, `bw: 200`, at x 170–370).

b0 SAY: "Both problems have one answer: VXLAN, the Virtual Extensible LAN. Here's the idea before the details. Leave the routed fabric exactly as it is, and build the layer two segment on top of it, as a virtual network."
- SHOW: «VXLAN» a title pill "VXLAN" in the top lane (desktop end-anchored at x 920; phone: it replaces the dock chip for
  3 s, then the chip returns); «Extensible» the pill types "= Virtual Extensible LAN"; «routed» the fabric brightens to
  full; «exactly» the L3 badges pulse with "unchanged"; «top» a translucent plane (a parallelogram outline, 10% fill)
  floats up above the spines (desktop y 60–110, phone y 70–110) and the hull's dashed outline lifts onto it;
  «virtual#2→virt» the plane's outline turns solid.

b1 SAY: "The real network of links and switches is called the underlay. The virtual network riding on top of it is the overlay. You met the word overlay last class, with SD-WAN."
- SHOW: «links» the fabric's cables glow once (the real network); «underlay» the tag "underlay" at the fabric's left (desktop start-anchored (40, 214), clear of the Fabric's
  "leaf" band label at (40, 307) (motion M11); phone under the racks centred (270, 470)); «overlay» the tag "overlay" on
  the plane (desktop (40, 90), phone (270, 100) inside the plane); «SD-WAN» a small callback chip "SD-WAN: an overlay
  too" beside the overlay tag (desktop (130, 90) start-anchored; phone it replaces the overlay tag's line for 2.5 s).

b2 SAY: "So how does the overlay cross a routed network? It wraps. VXLAN takes an entire Ethernet frame, header and all, and puts it inside a UDP header and an IP header. That's layer two encapsulation: a whole frame carried inside a packet."
- SHOW: «cross» the plane fades to 0 and the fabric fades to 15% IN PLACE on both layouts (phone M6: nothing is scaled;
  motion M11: the bar is drawn over a near-empty field); «wraps» a WrapBar appears with one block "Ethernet frame" (kind
  'payload', desktop x 360–600, y 150–206; phone vertical at x 170–370, y 220–276); «entire» the frame block glows (hi);
  «header» its sub "header + data"; «UDP» a block "UDP" enters on its left (kind 'outer' with its own `p` and the `fresh`
  NEW tag; phone: above it); «IP» a block "IP" enters on the left of that (phone: on top); «encapsulation» the bracket
  over all three, `bracket.text` "layer 2 encapsulation" (desktop above the bar at y 132; phone a tag under the stack at
  y 336); «packet» the bar outline glows once.

b3 SAY: "To the routers in the middle, it's just another IP packet, so it crosses any routed network. On the far side, the wrapper comes off, and the frame carries on as if it had never left its switch. The UDP port is forty-seven eighty-nine."
- SHOW: «routers» the fabric returns to full and the WrapBar fades out while a travelling KIT `Chip` (three parts "IP |
  UDP | frame", 19 units) appears at Leaf 1 (no scaling: the chip is drawn at its own size); «crosses» it travels Leaf
  1 → Spine 1 → Leaf 4 (1.4 s); «comes» at Leaf 4 the "IP | UDP" parts peel off upward and fade; «carries» the bare
  "frame" part drops into rack 4's VM slot; «switch» a ghost single-switch outline flashes around the slot (0.8 s);
  «forty-seven» the tag "UDP 4789" (mono 22) pops (desktop end-anchored at (920, 96), under the "VXLAN" pill; phone in
  the top lane, centred (270, 46), where it replaces the dock chip for the rest of the scene — phone S8: (270, 96) was on
  the "overlay" tag).

b4 SAY: "Two names go with it. The device that wraps and unwraps is a VTEP, a VXLAN tunnel endpoint. It's usually the leaf switch, or the virtual switch inside a hypervisor, the software that runs the VMs. Each VTEP has its own IP address on the underlay."
- SHOW: «names» the fabric settles; «VTEP» Leaf 1 and Leaf 4 glow and each gets a "VTEP" pill (desktop to the leaf's
  outer side: start-anchored (112, 300) for Leaf 1; START-anchored (806, 300) for Leaf 4, right of its glyph (motion
  M11: end-anchored at 848 covered the leaf); phone in the label lane under rack 1 and rack 4, y 456, where the labels "rack 1" / "rack 4" give way to the pills
  (v3, phone N17, as vxlan-walk does; the pills hold that lane to the scene's end)); «leaf» the two
  leaves pulse; «hypervisor» a small vswitch glyph (KIT Glyph `vm` + a tiny switch DevShape) appears inside rack 2's
  middle slot, and rack 2's label "rack 2" is replaced by "vswitch in a hypervisor" (19 / 600, desktop (410, 466) ≈
  230 units, x 295–525, clear of "rack 1" and "rack 3"; it turns back into "rack 2" on b5's first cue; phone dropped);
  «VMs» the vswitch glyph's VM pulses; «address» "10.255.0.1" types under Leaf 1's pill (desktop start-anchored (112,
  324)) and "10.255.0.4" under Leaf 4's (desktop start-anchored (806, 324)); phone y 480 under each rack, Leaf 4's
  end-anchored at x 506.

b5 SAY: "And the segment number is the VNI, the VXLAN network identifier. It's VXLAN's version of a VLAN ID, but it's twenty-four bits long. Two to the twenty-fourth is over sixteen million segments, instead of four thousand ninety-four."
- SHOW: «VNI» the hull over racks 1 and 4 gets a tag "VNI" (desktop (500, 494), phone (270, 520)); «VLAN» an opaque
  card draws over the top of the fabric (motion M11 + phone S8: desktop x 150–810, y 70–230; phone x 24–516, y 120–316;
  the "VXLAN" pill and "UDP 4789" tag stay above it) and the 12-cell strip from vxlan-why returns inside it (desktop x
  316–644, y 112–138, cells 26, label "VLAN ID: 12 bits" at y 98; phone x 114–426, y 160, label at y 146); «twenty-four»
  it grows to 24 cells (desktop x 168–792; phone two rows of 12 at y 160 / 192, cells 26 × 26) and its label retypes
  "VNI: 24 bits"; «Two» "2²⁴ = 16,777,216" types under it (desktop y 172, phone y 240); «sixteen» "≈ 16 million
  segments" (desktop y 202, phone y 268); «ninety-four» "vs 4,094" (amber) beside it (desktop start-anchored at x 620,
  y 202; phone the next line, y 296).

Motion: one main mover per beat (the plane → the tags → the wrap blocks → the travelling chip → the VTEP pills → the
growing strip). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the wrap stack vertical at x 170–370 over the fabric faded to 15% in place (b2), then the fabric full again
(b3–b5); VTEP pills (in place of the "rack 1" / "rack 4" labels, v3) and addresses in the label lane under racks 1 and 4 (19 units, "10.255.0.4" end-anchored at 506);
the 24-cell strip in two rows of 12 on the opaque card (y 120–316).
### 7 · vxlan-walk — Follow one frame (`vxlan-walk`, new; Fabric, VmChip, WrapBar, KIT Chip, step lane)
Set from frame 1: the Fabric at full with VTEP pills and their addresses (as vxlan-wrap ended; its opaque card leaves in
the dissolve, so the fabric under it is unchanged), and VM-B on rack 4's middle slot (VmChip, already named: it is the
VM that moved in vxlan-why). **VM-A is not drawn until its word** (motion S4). The five steps are a ONE-LINE step lane
at the top (the fabric spans x 150–850, so a side StepList has no room): desktop centred (480, 40) "Step 1 of 5 · …" 22 /
800; phone end-anchored x 506, y 46, "1/5 · …" ≤ 24 characters; each step replaces the last (the 1.6 one-line lane). The
dock chip is off in this scene. The wrapper is a WrapBar (motion S12: WrapChip is dropped) whose blocks have an opaque
`--surface` fill (the fabric-area rule); the small travelling packet is a KIT `Chip`.

b0 SAY: "Let's follow one frame. VM-A sits in rack one, behind Leaf1. VM-B, the VM that moved, now sits in rack four, behind Leaf4. Both are in VNI fifty ten, and VM-A sends a frame to VM-B's MAC address."
- SHOW: «follow» the step lane "Follow one frame"; «VM-A→vma» VM-A's chip draws on rack 1's middle slot and glows;
  «Leaf1» Leaf 1 pulses with its name tag "Leaf1" (desktop above the leaf at (230, 262) between cables: the 19-unit tag
  on a halo; phone see Phone); «VM-B→vmb» VM-B glows; «moved» its "IP kept" tag pulses; «Leaf4» Leaf 4 pulses with its
  tag; «fifty» both chips get "VNI 5010" sub-tags (desktop under each chip; phone inside the chip's second line);
  «frame#2→frame» a one-block WrapBar "to VM-B's MAC" (kind 'payload', 150 × 34 desktop / 130 × 32 phone) pops beside
  VM-A.

b1 SAY: "Step one. Leaf1 knows the frame belongs to fifty ten, because VM-A's port is configured into that segment. It looks up VM-B's MAC in that segment and finds it behind the VTEP at ten dot two fifty-five dot zero dot four: Leaf4. How it learned that, I'll show you in a few minutes."
- SHOW: «one» the step lane "Step 1 of 5 · Leaf1 looks it up" (phone "1/5 · look it up"); «Leaf1» the frame slides into
  Leaf 1; «port» VM-A's port pulses; «looks» a small lookup card pops (an opaque card; desktop (230, 200) above the leaf,
  280 × 64: line 1 "VNI 5010 · VM-B's MAC", line 2 (typed later) "→ VTEP 10.255.0.4"; phone centred (270, 210), 300 ×
  64); «finds» the card's second line types; «VTEP» Leaf 4's VTEP pill glows; «Leaf4→found» the card gets a ✓ and Leaf
  4's tag pulses; «learned» a small dashed tag "how it knew: later" hangs under the card (teacher S10; paid off in dci
  b4).

b2 SAY: "Step two, the wrapping. Leaf1 adds a VXLAN header with the VNI, a UDP header to port forty-seven eighty-nine, an outer IP header from its own address to Leaf4's, and a new outer Ethernet header for the first hop."
- SHOW: «two» the lane "Step 2 of 5 · wrap it" and the lookup card fades; «VXLAN» the WrapBar gains a block "VNI 5010" on
  its left (`p` + `fresh`); «UDP» a block "UDP 4789"; «outer» a block "IP .0.1 →"; «Leaf4's→ip4» it completes "IP .0.1 →
  .0.4"; «Ethernet» a block "Eth"; the bar now reads "Eth | IP .0.1 → .0.4 | UDP 4789 | VNI 5010 | frame" (desktop ≈ 560
  wide at 19 units, START-anchored at x 120 (x 120–680), the bar y 168–214 (h 46, its BOTTOM at 214; v3, motion N13:
  clear of the "Leaf1" / "Leaf4" tags at y 262 and the spines' labels) (motion M11: centred on Leaf 1 it began at x −50); phone a
  VERTICAL stack in the lower band, x 150–390, y 496–646, five blocks 30 tall, outer on top (phone S10: at x 300–500 it
  covered Leaf 3 and Leaf 4; per shared request R6)).

b3 SAY: "Here's a guess for you. The wrapped packet now crosses a spine. Which addresses does the spine actually look at to route it? Think about which header is on the outside."
- SHOW: «guess» the lane "Your guess"; «crosses» the WrapBar fades and a KIT Chip (two parts "IP | frame") leaves Leaf 1
  and moves to Spine 1, stopping there; «addresses» a "?" pill over Spine 1; «Think» the chip's parts separate slightly
  (outer vs inside); «outside» the chip's outer part glows. (G1; the answer is spoken in b4; no pause unless the viewer
  turned pauses on.)

b4 SAY: "The VTEPs' addresses: ten dot two fifty-five dot zero dot one, to dot four. The spine never looks inside the wrapper, at VM-A or VM-B. If you went to the outside first, that's exactly how a router reads a packet."
- SHOW: «VTEPs'→vteps» the "?" becomes "10.255.0.1" over Spine 1 (desktop (500, 70); phone two lines "10.255.0.1 →" at
  y 74 and "10.255.0.4" at y 98, clear of Spine 1's top (phone S10)); «four» it completes "10.255.0.1 → 10.255.0.4" with
  a ✓; «never» the chip's "frame" part gets a closed-lid outline (dashed, 50%): sealed; «inside» VM-A's and VM-B's names
  dim to 50% for a moment; «outside→praise» a small Burst on the ✓; «router» a tiny router glyph beside the spine with
  "reads the outside first".

b5 SAY: "And because there are two spines, the fabric spreads different flows across both of them, just like your spine and leaf lab, Lab nineteen. Step three is simply routing."
- SHOW: «spines» Fabric `flows` animate Leaf 1 → Spine 1 → Leaf 4 and Leaf 1 → Spine 2 → Leaf 4 (two trains, phase
  offset); «both» Spine 2 pulses; «nineteen» a LabStrip callback "Lab 19 · two equal paths" (np-1-4 LabStrip, short;
  desktop the band y 452, x 300–660, with the Fabric's `rackLabels: 0` for this beat because the rack labels sit at
  y 466; phone y 576); «Step» the lane "Step 3 of 5 · route it".

b6 SAY: "Step four. Leaf4 receives a packet addressed to itself on UDP forty-seven eighty-nine. It strips the outer headers, reads the VNI, fifty ten, and delivers the original frame to VM-B."
- SHOW: «four» the lane "Step 4 of 5 · unwrap it"; the LabStrip fades, the rack labels return; flows stop, the
  travelling chip arrives at Leaf 4; «itself» Leaf 4's pill glows; «strips» the chip fades and the full WrapBar reappears
  above Leaf 4 (desktop END-anchored at x 900, x 340–900, y 168–214, v3 motion N13; phone the vertical stack in the lower band) and its
  outer blocks peel off (`peel`) right to left (Eth, IP, UDP) with a small upward drift; «reads» the "VNI 5010" block
  glows, then peels; «delivers» the bare frame drops into VM-B's slot.

b7 SAY: "Step five. VM-B sees a normal frame from VM-A, as if the two were plugged into the same switch. Neither VM ever knows the wrapper existed. That's the overlay doing its job. And that's Riverside's moved VM: rack four is in rack one's segment now, so VM-B still answers at its old address."
- SHOW: «five» the lane "Step 5 of 5 · delivered"; «normal» VM-B's frame glows; «plugged» it shows "from VM-A ✓";
  «switch» a ghost single switch with both VMs hanging off it pops above the fabric (desktop (480, 90), phone (270, 92);
  1.5 s, then fades); «wrapper» the dashed hull outline flashes once; «job» the hull over racks 1 and 4 glows: one
  segment; «moved» VM-B's tag retypes "IP kept ✓" (teacher M4); «segment→seg7» racks 1 and 4 pulse together inside the hull; «answers» a small Pkt runs from Spine 1 down to Leaf 4
  and into VM-B's slot with a ✓ — vxlan-why b3's failed packet, now succeeding.

Motion: one main mover per beat (the lookup → the wrapping blocks → the move to the spine → the reveal → the flows → the
unwrap → the ghost switch → the packet that now arrives). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the wrap stack is vertical in the lower band (x 150–390, y 496–646, five 30-unit blocks, labels ≤ 14 characters:
"Eth", "IP .0.1 → .0.4", "UDP 4789", "VNI 5010", "frame"); the leaves keep the Fabric's own band label lane, and in this
scene the rack-number labels under racks 1 and 4 are dropped so "Leaf1 · VTEP" / "Leaf4 · VTEP" sit at y 456 in their
place (VM-A's and VM-B's chips already mark the racks), their addresses at y 480; the step lane is one end-anchored line
at y 46.
### 8 · headers — The wrapper up close (`header-fields`, reused + `ruler` with CC9; MtuBar on PlanBar)
`header-fields` (np-1-1, reused): caption "VXLAN on the wire: outside in", fields (cue each on its word): [{ k: 'eth',
label: 'Outer Ethernet', size: '14 bytes', cue: 'eth' }, { k: 'ip', label: 'Outer IP', size: '20 bytes', cue: 'ip' }, {
k: 'udp', label: 'UDP', size: '8 bytes', cue: 'udp' }, { k: 'vx', label: 'VXLAN header', size: '8 bytes', cue: 'vx' }, {
k: 'orig', label: 'Original frame', cue: 'orig', dim: false }], cols: [{ name: 'Leaf1 → Leaf4', vals: { eth: 'to the
next hop (a spine)', ip: '10.255.0.1 → 10.255.0.4', udp: 'dst port 4789', vx: 'VNI 5010 (24 bits)', orig: 'VM-A →
VM-B, untouched' } }], ruler: { cue: 'add', out: 'cost', rows: [{ label: 'Wrap', cue: 'add', groupCues: ['fourteen3',
'twenty3', 'eight3', 'eight3k2'], pWrap: 25, total: { text: '= 50 bytes', cue: 'fifty3' }, groups: [['Eth', 14], ['IP',
20], ['UDP', 8], ['VXLAN', 8]] }] } — `groupCues`, `pWrap` and `total` are **CC9** (per shared request R4; the ruler as
it stands fills a row on one cue, never wraps on phones, and its long label would start off-frame: motion M4). One
column (no second example): the table's job is the field order and the sizes. Phone: label ≤ 17 characters ("Original
frame" 14), values ≤ 24 characters ("10.255.0.1 → 10.255.0.4" 23 at 19 mono ≈ 262 units in the 290-unit value column:
CHECK at build, else "10.255.0.1 → .0.4"). Then an **MtuBar** (Part-2-only, b4–b5; a thin wrapper on np-1-7 `PlanBar`,
motion S12: see "Part-2-only drawings") replaces the table.

b0 SAY: "Now the wrapper up close, from the outside in. On the wire, the outer Ethernet header comes first. That's fourteen bytes, addressed to the next hop, a spine."
- SHOW: «wrapper» the caption types; «outside» an arrow "outside → in" under the caption (desktop (700, 70), phone (270,
  108)); «Ethernet→eth» row 1 "Outer Ethernet · 14 bytes" slides in with "to the next hop (a spine)"; «fourteen» its
  size line glows; «spine» a tiny spine glyph pops at the row's right end (desktop only).

b1 SAY: "Then the outer IP header, twenty bytes, from VTEP to VTEP. Then the UDP header, eight bytes, with destination port forty-seven eighty-nine. That port is how Leaf4 knows the packet carries VXLAN."
- SHOW: «IP→ip» row 2 "Outer IP · 20 bytes" with "10.255.0.1 → 10.255.0.4"; «VTEP» the value glows; «UDP→udp» row 3
  "UDP · 8 bytes" with "dst port 4789"; «forty-seven» "4789" glows; «knows» the row glows once.

b2 SAY: "Then the VXLAN header itself, eight more bytes, holding the twenty-four-bit VNI. And then the original frame, untouched: VM-A's own Ethernet header, its IP packet, and its data."
- SHOW: «VXLAN→vx» row 4 "VXLAN header · 8 bytes" with "VNI 5010 (24 bits)"; «twenty-four-bit→bits24» "(24 bits)"
  glows; «original→orig» row 5 "Original frame" with "VM-A → VM-B, untouched"; «untouched» a dashed outline (the
  "sealed" lid from vxlan-walk) around row 5's value; «data» it glows.

b3 SAY: "Add up the wrapper: fourteen, plus twenty, plus eight, plus eight. That's fifty bytes, on every single frame. And that has a cost."
- SHOW: «Add→add» the ruler's frame and its row label "Wrap" over the dimmed table (one box per byte, 50 boxes in four
  groups: desktop boxes 13.6 units, x 170–850, y 250, the label end-anchored at x 156; phone two rows of 25 boxes, 17
  units, x 40–490, y 260 / 324 with the group labels under each row and "Wrap" above row 1 at (40, 238)); each group
  fills on its number: «fourteen» the Eth group, «twenty» IP, «eight» UDP, «eight#2» VXLAN (key `eight3k2`, as
  in the ruler's groupCues); «fifty» the ruler's own total at the row end types "= 50 bytes" (CC9 `total`; there is no
  second total line); «cost» the ruler fades (out).

b4 SAY: "Most links take packets of up to fifteen hundred bytes: that's the MTU, the maximum transmission unit, the biggest packet a link will carry. A VM sends a full fifteen hundred byte packet, the wrapper adds fifty, and fifteen fifty no longer fits. It's dropped, or chopped into fragments."
- SHOW: «links» the MtuBar (desktop x 80–880, y 250–300, scale 0–1600 with a tick every 250; phone x 40–500, y 300–344,
  tick labels 0 / 1000 / 1500 only, under the bar at y 368) draws with its limit line at 1500; «hundred» the limit line
  glows; «MTU» its label "MTU 1500" types (desktop above the line; phone above the bar END-anchored at the limit line − 4,
  y 290); «maximum» a sub "maximum transmission unit" under the label (desktop (720, 230) end-anchored; phone dropped,
  the subtitle carries it); «carry» the limit line pulses once; «full» a packet bar fills 0 → 1500 (0.8 s) "VM's packet 1500"; «adds» an amber 50-unit
  extension grows past the line "+ 50" (phone: under the bar START-anchored at the limit line + 4, y 368, where the 1500
  tick label is dropped); «fits» "1550 > 1500" (amber; phone its own line at (270, 400)); «dropped» a red ✕ on the
  extension (a real fault: full-size frames are lost); «chopped» the extension splits into two small pieces (the
  fragments), then they fade.

b5 SAY: "So VXLAN networks raise the MTU on the underlay, usually to nine thousand byte jumbo frames, or at least sixteen hundred, so the wrapped frames fit. Remember that later today: every wrapper costs space."
- SHOW: «raise» the red ✕ clears; the scale squeezes (a break mark ≈ between 1600 and 9000) and the limit line slides
  to "9000 (jumbo)"; «jumbo» the 9000 line's tag "jumbo frames"; «sixteen» a second dashed limit "≥ 1600" appears at
  1600 (phone: the line "or at least ≥ 1600" at (270, 430)); «fit» the 1550 packet turns neutral with a ✓; «space» a tag
  "every wrapper costs space" pops under the bar (desktop (480, 360), phone (270, 470)) and stays (it returns in tunnel
  b4).

Motion: one main mover per beat (one row at a time → the ruler's groups → the packet bar and its overflow → the limit
moving). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: the table one column (hfLayout P: rows 70 tall from y 150); the ruler two rows of 25 boxes (CC9); the MtuBar 460
wide with three tick labels and its lines one per row (phone S11: 1500 and 1600 are only 29 units apart at this
scale, so nothing else sits beside the limit line).
### 9 · tenants — Two customers, one fabric (`vxlan-tenants`, new; Fabric, TenantBox, RowTable)
Set from frame 1: the Fabric at 60% (desktop scaled 0.85 and centred at x 480, y 190–440; phone the 1.6 geometry) with
VTEP pills on all four leaves (no addresses: not needed here); two TenantBoxes from the open docked at the top (desktop
"Customer A · 10.0.0.0/24" at (40–300, 70–118), "Customer B · 10.0.0.0/24" at (660–920, 70–118); phone ONE row, "A ·
10.0.0.0/24" x 24–264 and "B · 10.0.0.0/24" x 276–516, y 66–100 (15 characters ≈ 152 units in each 240-wide box; phone
M14: stacked boxes sat on the spines)) — the dock lane is used by the boxes, so no dock chip until b2. Under-rack lanes
(motion CHECK settled): desktop the VNI tags under the scaled racks at y 462, the tenant grid band y 478–516; phone the
VNI tags at y 446, the grid band y 470–520.

b0 SAY: "Now the cloud provider's two customers. Both chose ten dot zero dot zero dot zero, slash twenty-four. The provider puts customer A's servers in VNI ten thousand one, and customer B's in VNI ten thousand two."
- SHOW: «provider's» the fabric brightens; «Both» both boxes' "10.0.0.0/24" pulse amber (the clash); «twenty-four» the
  two "/24"s glow; «A's→as» customer A's three server glyphs appear on rack 1 and rack 3's slots, each with a small "A"
  badge; «one» they get "VNI 10001" (one tag per rack, under the rack); «B's→bs» customer B's servers on racks 2 and 4
  with "B" badges; «two#2→two» "VNI 10002".

b1 SAY: "Each VTEP delivers a frame only to ports in the same VNI. A frame from customer A carries ten thousand one in its wrapper, so it can only reach customer A's servers, even though customer B uses the very same addresses."
- SHOW: «VTEP» the four VTEP pills glow; «same» two short colour-free fences: A's slots outlined solid, B's dashed (the
  pattern, not a colour, tells them apart); «frame#2→frame» a KIT Chip "VNI 10001 | frame" (two parts, 19 units) leaves
  A's server on rack 1; «carries» its VNI part glows; «reach» it travels Leaf 1 → Spine 1 → Leaf 3 and drops into A's
  rack-3 server ✓ (1.2 s); «very» B's servers on racks 2 and 4 stay untouched; a faint "VNI 10002 ≠" tag over them
  (amber, the mismatch).

b2 SAY: "So the two identical subnets never see each other's traffic. It's the way separate VLANs keep traffic apart, but with room for millions of customers instead of four thousand ninety-four. That's job one, done."
- SHOW: «identical» both boxes' addresses glow (neutral now); «never» a ✓ between the boxes; «VLANs» a small "like
  VLANs" tag; «millions» the 48-box tenant grid fills its band under the fabric at 25% (desktop y 478–516, phone
  y 470–520) with "VNI: ≈ 16 million"; «job» the dock lane: card 1's chip "Two customers ✓ · VNIs" (chime on `job2`).

b3 SAY: "Now the mix-up the exam loves: VLAN versus VXLAN. A VLAN is a twelve-bit ID in a tag inside the frame, and it stays inside one layer two network, a single switched campus."
- R1 (round 1): (SME: the 802.1Q tag is 4 bytes; the 12-bit field inside it is the VLAN ID) cues unchanged; row 1 already says "ID size".
- SHOW: «mix-up→mixup» the fabric fades to 0 and a two-column RowTable (np-1-5) draws its frame: headers «VLAN» "VLAN
  (802.1Q)" and «VXLAN» "VXLAN" (desktop columns x 300 / 620, rows from y 130 at a 66 pitch; phone, v3 phone N19 (`pcols`: 21-unit cells
  from x 176 / 376 overran their columns): headers "VLAN (802.1Q)" / "VXLAN" at x 24 / 276, rows from y 130 at 80, each
  row's label on line 0 at x 24 (19 / 800), its two cells on line 1 at x 24 and x 276 (19 / 600, ≤ 22 characters), a
  third line at lineGap 26 when needed); «twelve-bit→bits12» row 1 "ID size": "12 bits · 4,094";
  «tag» row 2 "How it travels": "a tag inside the frame"; «network» row 3's label "Reach"; «campus» its cell "one
  switched network".

b4 SAY: "VXLAN is a twenty-four-bit VNI with the whole frame wrapped in UDP and IP, so it crosses any routed network, even the link between two data centers. A VLAN tag adds four bytes. VXLAN adds about fifty."
- SHOW: «twenty-four-bit→bits24» row 1's VXLAN cell "24 bits · ≈ 16 million"; «wrapped» row 2's "whole frame in UDP/IP";
  «routed» row 3's "any routed network"; «centers» "+ between data centers" (desktop the same cell, second line; phone
  the cell's second line); «four» row 4 "Extra size": "4 bytes"; «fifty» "≈ 50 bytes" with a small "raise the MTU"
  note under it.
- Phone (v3, phone N19): each cell ONE line ≤ 22 characters on line 1 ("12 bits · 4,094" | "24 bits · ≈ 16 million";
  "a tag inside the frame" | "whole frame in UDP/IP"; "one switched network" | "any routed network"; "4 bytes" |
  "≈ 50 bytes"); "+ data center links" and "raise the MTU" go on line 2 of their rows under the VXLAN cell (lineGap 26,
  inside the 80 pitch).

Motion: one main mover per beat (the tenants' servers → the frame → the grid → the table rows). Longest run with nothing
new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: the boxes in one row in the top lane, the fabric in its phone geometry, the table 2 columns × 4 rows (80 pitch;
label on line 0, cells on line 1 at x 24 / 276).
### 10 · dci — Between data centers (`dci`, new; SiteBox ×2, Fabric mini, Tube, ShipBox)
Set from frame 1: two data-center outlines (np-1-6 `SiteBox` style, no name yet): desktop "Main" x 60–400, y 150–420
with a mini Fabric (2 spines, 2 leaves, 0.6 scale) inside, "Backup" x 560–900, y 150–420 likewise; phone stacked: Main
x 24–516, y 90–280, Backup x 24–516, y 380–570; between them a dashed link (desktop x 400–560 at y 285; phone x 270,
y 280–380), all at 35%. The dock chip "Riverside · VM moves, keeps IP" is back in the lane.

b0 SAY: "Riverside has a second building too: a backup data center, ready to take over if the main one fails. The links that join data centers are called a data center interconnect, a DCI."
- SHOW: «second» the Backup outline brightens with "Backup data center"; «backup» its tag pulses; «main» the Main outline
  brightens with "Main data center"; «fails» a dashed "if it fails" tag on Main (neutral); «links» the link between
  them turns solid and thick; «interconnect» its tag "data center interconnect"; «DCI» its tag "DCI"
  (desktop (480, 262), phone (330, 330) beside the link).

b1 SAY: "Data centers use the DCI to copy data to each other, share work, and take over for each other. Now say Riverside's X-ray archive has to move to the backup site and keep its IP address. It's the rack problem again, only farther."
- SHOW: «copy» a stream of small data chips flows Main → Backup along the link; «share» two chips go the other way;
  «take» the Backup's outline glows; «archive» a VmChip "X-ray archive" appears in Main's rack (the X-ray glyph on it;
  the chip's width follows its text: 13 characters + 44 ≈ 175 units desktop, 160 phone — motion S15); «move» a dashed
  arc from Main to Backup (not yet travelled); «address» its tag "IP kept?" (amber "?"); «farther» the arc pulses.

b2 SAY: "Same answer. The VTEPs in each data center wrap the frames, and the routed DCI carries them across. The segment stretches between the two sites, so the archive moves without changing its address. Job two, done."
- SHOW: «VTEPs» "VTEP" pills on one leaf in each site; «wrap» a KIT Chip "VNI | frame" (two parts) forms at Main's VTEP;
  «carries» it travels along the DCI to the Backup's VTEP (1.0 s); «segment» a dashed hull spans both sites' racks "one
  segment"; «moves» the VM chip (the archive's VM; v3, SME N2: b1 moves "Riverside's X-ray archive", so the SAY now says "the
  archive moves") travels the arc into the Backup's rack (1.0 s); «changing» its tag "IP kept ✓"; «job» the
  dock chip becomes "Riverside ✓ · VTEPs + DCI" (chime on `job2`).

b3 SAY: "One caution. Stretching layer two also stretches its problems. A broadcast or a loop in one site can now hit both. So good designs stretch only the segments that really need it."
- SHOW: «caution» an amber caution tag over the link; «broadcast» a broadcast ring starts in Main and crosses the DCI into
  the Backup (1.2 s); «loop» a loop arrow (StoryGlyph `loop`) in the Backup (amber); «hit» both sites flash amber once;
  «designs» the hull shrinks to cover only the archive's rack in each site (other racks outside; the hull is an outline
  with no text inside, so nothing is scaled); «need» its tag "stretch only what needs it".

b4 SAY: "Here's the answer I promised. On its own, a VTEP can learn like any switch: when it unwraps a frame, it notes which VTEP that source MAC came from."
- R1 (round 1): «unwraps» Leaf4's VTEP drops a frame chip; «notes» the learning-table card types the row "VM-A's MAC → 10.255.0.1" (teacher MUST + beginner SHOULD: the promise is answered; the card moves out of the backup-site box, fix-c C9).
- SHOW: «promised» a callback chip "from step one: how Leaf1 knew" (desktop end-anchored at (920, 46); phone it takes
  the top lane for 2.5 s, the dock chip fades out and back); «learn» a small table card at the Backup's VTEP "MAC → VTEP"
  with two rows typing.

b5 SAY: "Real networks usually add a control protocol called BGP EVPN, so the VTEPs share that list instead of flooding to find out. Recognize the name; its details aren't on this exam."
- SHOW: (round 1: split from b4) «BGP→bgp4» the card's title "via BGP EVPN"; «share→share4» the table copies to the
  other VTEP; «flooding→flooding4» a crossed "flood to find out" chip (neutral); «details→details4» a "name only" tag
  (19 / 600) beside it (desktop (720, 470), phone (270, 600)).

b6 SAY: "Here's a picture to hold it all together: a shipping container. The car is the original frame. The container, with its customer number painted on, is the VXLAN header and its VNI."
- SHOW: «picture→picture5» the two sites fade to 0 (motion S6: the ShipBox is never drawn over a half-dimmed picture; the dock
  chip stays) and a ShipBox drawing builds (new, Part-2-only, desktop centred y 200–380; phone y 160–360): «car→car5» a car
  glyph (np-1-6 StoryGlyph `car`) with the mapped tag "= the original frame"; «container#2→box» a container outline
  closes around the car; «number→number5» "5010" painted on its side with the tag "= VXLAN header + VNI".

b7 SAY: "Trucks, trains and ships are the routed underlay: they only need the container's destination. And the ports where it's loaded and unloaded are the VTEPs."
- SHOW: «Trucks→trucks6» the container slides onto a truck outline, then a ship outline (1.2 s); «underlay→underlay6» the tag "= the routed
  underlay"; «destination→destination6» a destination label on the container's end glows; «ports→ports6» two port cranes at the ends;
  «VTEPs→vteps6» their tag "= the VTEPs".

b8 SAY: "And where the picture breaks: a container doesn't make the car any bigger. VXLAN makes every frame fifty bytes bigger, which is why the underlay needs a higher MTU."
- SHOW: «breaks→breaks7» an amber "where it breaks" tag; «bigger→bigger7» the car stays the same size ✓ (container analogy); «VXLAN→vxlan7» a
  frame bar appears beside it; «fifty→fifty7» it grows by an amber "+ 50" end (the MtuBar look from headers); «MTU→mtu7» the tag "→
  raise the MTU".
- Phone: the three mapped tags one under another at y 400 / 430 / 460 (≤ 24 characters each); the "where it breaks"
  tag replaces them in b7.

b9 PIN exam SAY: "On the exam: VXLAN is layer two encapsulation in UDP, port forty-seven eighty-nine. VTEPs wrap and unwrap, a twenty-four-bit VNI gives about sixteen million segments, and it stretches segments across a data center interconnect."

Motion: one main mover per beat (the link → the data chips → the wrap across the DCI → the broadcast ring → the table
card → the container → the truck and ship → the growing frame). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: the two sites stacked with the DCI as a vertical link at x 270; the ShipBox centred; mapped tags in a column.
### 11 · ipv6-why — Why IPv6 (`ipv6-why`, new; AddrGrid, Timeline pills)
Set from frame 1: the open's 32-cell AddrGrid (desktop one row x 128–832, y 150; phone two rows of 16 at y 150 / 188)
at 35% with no counter, and the dock chip "New block · 2001:db8:10::/48" (card 3). A lane under the grid: desktop y
210–330, phone y 236–360.

b0 SAY: "Now the new addresses. You heard the headline in the open: thirty-two bits, gone by twenty eleven. Here's why that number is what it is. Every bit doubles the count, so thirty-two bits give two to the thirty-second: about four point three billion."
- SHOW: «addresses» the dock chip pulses; «headline» the 32 cells brighten to 60%; «thirty-two» they fill left to right
  (0.8 s); «twenty» a pill "2011: gone" under the grid's right end (desktop end-anchored (832, 196), phone (478, 226));
  «why» a "?" pops over the first cell; «doubles» a "×2" tick hops along the first five cells (2, 4, 8, 16, 32 typed above
  them, 0.25 s each); «Two» "2³²" types under the grid; «four» "= 4,294,967,296 ≈ 4.3 billion" (phone two lines).

b1 SAY: "That sounded endless when IPv4 was designed, in the early nineteen eighties. Today there are phones, laptops, cameras and sensors by the billions, and after the central pool emptied, most of the regional registries ran out too."
- R1 (round 1): (SME: AFRINIC kept allocating for years; "most of" matches page 9) cues unchanged.
- SHOW: «designed» a timeline line (desktop x 80–880, y 400; phone x 40–500, y 460) with a pill "1981: IPv4"; «eighties»
  the pill glows; «phones» device glyphs pile onto the line's right half one by one (np-1-2 Glyph `tablet`, np-1-6 Dev
  `pc`, StoryGlyph `camera`, a small sensor dot); «billions» the pile reaches the line's end with "billions"; «central»
  the "2011: gone" pill flies down onto the line and retypes "2011: central pool empty" (amber); «registries» a second
  pill "then: the regional pools" (amber) beside it (phone on the next line).

b2 SAY: "You've already seen how networks stretched IPv4: private addresses behind NAT, and carrier-grade NAT on top of that. They work, but they add translation steps, they break some applications, and they hide whole networks behind one shared address."
- SHOW: «stretched» the "≈ 4.3 billion" pill gets a "stretched" tag (amber); «private» a tiny clinic box "10.x /
  192.168.x" with an arrow into a NAT box (np-1-2 Appl with Glyph `nat`) "NAT"; «carrier-grade» a second box
  "carrier-grade NAT" stacked after it (desktop the row at y 260, x 120–840; phone two rows at y 260 / 320);
  «translation» the arrows pulse; «applications» a small neutral ✕ on an app glyph; «shared» both boxes collapse into
  one address chip "one shared address" (amber).

b3 SAY: "IPv6 is the long-term fix. The objective calls it mitigating address exhaustion. An IPv6 address has a hundred twenty-eight bits: four times as many bits, which means ninety-six more doublings."
- SHOW: «IPv6» the timeline and NAT boxes fade; «mitigating» the objective tag "Mitigating address exhaustion" (the
  official wording, desktop (480, 100), phone (270, 104) on two lines); «hundred» the 32 cells copy down into four rows
  of 32 (desktop rows at y 150 / 186 / 222 / 258, x 128–832, cells 22 × 30; phone 8 rows of 16, cells 26 × 26, y
  150–346, x 62–478) = 128 cells, row by row (1.2 s); «four» a bracket "4 × 32"; «ninety-six» the 96 new cells pulse
  once.

b4 SAY: "That's about three point four times ten to the thirty-eighth addresses. Enough for every device on earth to have its own globally unique address, many times over, with no NAT needed. And all of those bits have to be written down, which is our next job."
- SHOW: «three» "2¹²⁸ ≈ 3.4" types under the cells (desktop (480, 330), phone (270, 392)); «thirty-eighth» "× 10³⁸"
  completes it; «earth» a small globe glyph (np-1-2 Glyph `globe`) with device dots (desktop (480, 410), phone (270,
  444)); «unique» one cell of row 1 glows and a leader runs to a tag "one per device" (desktop start-anchored (560, 416),
  phone (270, 488)); «NAT» a NAT chip with a neutral ✕ "not needed" (desktop end-anchored (400, 416), phone (270, 524));
  «written» the number, globe, tag and NAT chip fade and the 128 cells regroup into eight groups of 16 (gaps open between
  groups: the HexTiles geometry of the next scene; phone 2 rows of 4 groups).

Motion: one main mover per beat (the 32 cells and doublings → the timeline → the NAT boxes → the 128 cells → the
regroup). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: 16 cells per row at most; the big numbers on two lines; the timeline 460 wide with pills ≤ 24 characters.
### 12 · hex — Hexadecimal, four bits a digit (`hex-digits`, new; HexTable, HexTiles)
`visual.enter: 'match'` (motion S7): the set's first frame IS ipv6-why's last frame — the eight groups of 16 cells at
full (desktop one row; phone two rows of four); they dim to 35% on b0's first cue. The HexTable (Part-2-only,
np-1-8d.js) waits below: desktop 16 columns x 40–920 (55 each), y 230–340; phone a 4 × 4 grid x 24–516, y 260–560
(cells 118 × 70, pitch 76).

b0 SAY: "Writing a hundred twenty-eight ones and zeros would take forever, so IPv6 uses hexadecimal. Here's the part people mix up: hex isn't a strange new kind of number. It's just counting in sixteens instead of tens."
- SHOW: «hundred» the 128 cells dim to 35%; «forever» they flicker with 0 / 1 digits (too many to read) for 1 s, the
  digits clear, and the bare cells (no text in them any more) shrink upward to a thin strip (desktop y 96, phone y 96);
  «hexadecimal» the title "hexadecimal (hex)" (desktop (480, 160), phone (270, 160)); «mix» the title glows amber for a
  moment; «number» a small "not new" tag; «sixteens» a counter beside it counts 0 1 2 … 9 a b … f, then "10" (the next
  place), 0.15 s per digit (2.5 s).

b1 SAY: "Hex has sixteen digits. Zero to nine work as usual, and then the letters A to F carry on. A is ten, B is eleven, C twelve, D thirteen, E fourteen, and F fifteen."
- SHOW: «sixteen» the HexTable's 16 columns draw (outlines only); «nine» the digits 0–9 type into the first ten columns
  (0.6 s); «letters» "a"–"f" type into the last six; «ten» under "a" its decimal "10"; then on their words: «eleven»
  "11", «twelve» "12", «thirteen» "13", «fourteen» "14", «fifteen» "15" (desktop under the bits row at y 330; phone
  "a · 10" etc. on line 1 of each cell).

b2 SAY: "And here's why IPv6 uses it. Four bits hold exactly sixteen values, so each hex digit stands for exactly four bits. Zero is four zeros. One is zero, zero, zero, one. F is four ones."
- SHOW: «Four» a 4-cell nibble (BitCells-style, 4 cells 40 units) beside the table title (desktop start-anchored right
  of the title at (640, 140); phone UNDER the title, x 190–350, y 196–236: "beside" ran past x 516, phone S12);
  «sixteen» it counts 0000 → 1111 quickly (1.2 s); «stands» the table's bits row types "0000" … "1111" column by column
  (1.0 s); «Zero→zero2» column 0 glows; «One» column 1 glows; «F» column f glows.

b3 SAY: "You never convert a whole address at once, only one digit at a time. An IPv6 address is written as eight groups of four hex digits, separated by colons. Four digits times four bits is sixteen bits a group, and eight groups make a hundred twenty-eight."
- SHOW: «convert» a full address flashes in binary and is crossed out ("not all at once"); (phone, v3 phone N21) the
  nibble (y 196–236) fades, since the folded 2 × 8 strip (y 230–350) would overlap it; «digit» one column of the
  table pulses; «eight» the strip at the top turns into eight HexTiles (dashed empty tiles, desktop one row x 63–897,
  y 400–456; phone two rows of four, see Phone); «colons» the colons between tiles appear; «sixteen» a bracket under
  tile 1 "16 bits"; «hundred» "8 × 16 = 128" (desktop (480, 490); phone (270, 604), see Phone).
- Phone: the HexTable folds to a compact 2 × 8 strip (hex over bits, cells 58 × 56, x 32–508, y 230–350) when the tiles
  arrive, so the tiles sit at y 420–474 and 490–544 with the bracket and "8 × 16 = 128" under them (y 576 / 604).

b4 SAY: "Here's one from the clinic, written out in full. Two zero zero one. Zero D B eight. Zero zero one zero, then zero zero zero one. Then three groups of zeros, and zero zero one one at the end. One digit at a time, it's not scary."
- SHOW: «clinic» the tiles fill as spoken (mono 26): «Two» "2001"; «D» "0db8"; «zero#4→g3» "0010"; «then» "0001";
  «three» tiles 5–7 "0000" ×3, then «end» tile 8 "0011"; «scary» each tile's first digit pulses left to right (a
  reading sweep, 1 s).
- Phone: two rows "2001 : 0db8 : 0010 : 0001 :" / "0000 : 0000 : 0000 : 0011" (tiles 104 × 54, mono 26).

b5 SAY: "Two quick reads you'll use later. A two-digit hex number is sixteen times the first digit, plus the second. Hex one one is sixteen plus one, seventeen. So never read one one in an address as eleven."
- SHOW: «reads» the title group (the title, its "not new" tag and the counter) fades (motion M25: the line went on the
  title), the HexTiles dim to 50%, and a worked line appears in the lane between the table and the tiles (desktop (480,
  372); phone two lines at y 576 / 604, replacing "16 bits" and "8 × 16 = 128" in the lane under the tiles):
  «sixteen→s16» "16 × first + second"; «one» "11 (hex)"; «seventeen» "= 16 + 1 = 17"; «eleven» "not eleven" with a
  neutral ✕.

b6 SAY: "And the first digit tells you a lot. Hex two is zero, zero, one, zero. Hex three is zero, zero, one, one. Both start with zero, zero, one."
- SHOW: «first» the worked line fades and tile 1's first digit "2" glows (HexTiles back to full); «two» the table's
  column 2 glows ("0010"); «three» column 3 glows ("0011"); «Both» the first three bits of both columns get one bracket
  "001".

b7 SAY: "Global addresses, the public ones you'll meet in a few minutes, are defined by those first three bits: zero, zero, one. Only hex two and hex three start that way, so a global address always starts with a two or a three."
- SHOW: (round 1, beginner MUST: v3's "that's why" was circular; split from b6) «bits→bits6» the bracket over the shared
  001 in both rows gets the label "global = starts 001"; «Only→only6» the "2" and the "3" are ringed; «global→global6» the tag "global" beside tile 1 (desktop (120, 380) above it, phone (120, 406)); «public→public6» the tag gets a sub
  "the public ones · coming up" (19 / 600); «always→always6» the tag continues "= 2"; «three#3→three6b» it completes "= 2 or 3".

Motion: one main mover per beat (the counter → the table filling → the nibble → the tiles → the worked line → the two
columns). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: the HexTable 4 × 4 (hex + decimal on line 1, bits mono 19 on line 2), folding to a 2 × 8 strip before the tiles
arrive; tiles two rows of four; no row wider than 458 units.
### 13 · shorten — Two shortening rules (`hex-shorten`, new; HexTiles)
Set from frame 1: the full address 2001:0db8:0010:0001:0000:0000:0000:0011 in HexTiles (desktop one row at y 160–216;
phone two rows at y 150–204 / 220–274) at full; a rule lane under it (desktop y 260–300 centred, phone y 300–340), a
bars lane (desktop y 320–356, phone y 480–520) and a result lane (desktop y 380–440, phone y 400–460): the short form
typed in mono 30 / 26. **The rule lane holds one thing at a time** (motion S18): each item below replaces the previous
one on its own cue (a 0.3 s cross-fade), in this order: "Rule 1" → the trap ghosts (desktop both at once, side by side;
phone one at a time) → "like 110 ≠ 11" → "Rule 2" → the "::" glyph → the ghost "2001:db8::1::5" + its tag → the
convention tag → its ghost ":: for one group".

b0 SAY: "Nobody types thirty-two hex digits, so there are two rules for shortening. Rule one: drop the leading zeros in any group. Zero D B eight becomes D B eight. Zero zero one zero becomes one zero. Zero zero zero one becomes just one, and four zeros become a single zero."
- SHOW: «rules» the rule lane "Rule 1 · drop leading zeros"; «leading» every leading zero in the tiles dims to 30% (0.5
  s); «D» tile 2's "0" strikes and the tile retypes "db8"; «zero#2→t3» tile 3's "00" strikes → "10"; «just» tile 4 →
  "1"; «single» tiles 5–7 → "0" each (0.3 s apart); the tiles narrow to fit their text (the text itself never scales).

b1 SAY: "Here's the trap: only leading zeros. Zero zero one zero can become one zero, but never just one, and never zero zero one. The zeros after the one are part of the value, just like the zero in one hundred ten."
- SHOW: «trap» tile 3 "10" glows amber; «leading» its struck leading zeros flash once; «never» in the rule lane a ghost
  "1" with a neutral ✕; «zero#5→t001» a ghost "001" with a neutral ✕ (desktop beside the first; phone it replaces the
  first); «value» the "0" in "10" gets a small underline bracket "part of the value"; «hundred» the rule lane: "like
  110 ≠ 11" (19 / 700).

b2 SAY: "Rule two: replace one run of all-zero groups with a double colon. Our address has three zero groups in a row, so they collapse into one double colon. Two zero zero one, D B eight, one zero, one, double colon, one one."
- SHOW: «Rule» the rule lane "Rule 2 · one run of zero groups → ::"; «run» the word "run" in the rule glows; «double» a
  "::" glyph replaces the rule text; «three» tiles 5–7 get one bracket "3 zero groups in a row"; «collapse» they slide
  together into one "::" badge (0.7 s; the badge's text is drawn at full size); «Two#2→res» the result lane types
  "2001:db8:10:1::11" in step with the spoken groups (one group per spoken group, ≈ 2 s); «double#3→dc» its "::" glows;
  «one#7→done» the result glows.

b3 SAY: "Why only once? If an address had two double colons, nobody could tell how many zero groups each one hides. So when there are two runs of zeros, you shorten the longer run. If they're the same length, you shorten the first one."
- SHOW: «once» a "once" stamp beside the "::" badge; «two» the rule lane: a ghost address "2001:db8::1::5" with a
  neutral ✕; «hides» its tag "how many zeros each?"; «runs» in the bars lane a schematic pair of runs appears (two bars,
  "3 groups" vs "2 groups"); «longer» the longer bar glows; «same» the bars retype as two equal bars ("2 = 2"); «first»
  the first equal bar glows.

b4 SAY: "For example: two zero zero one, D B eight, then two zero groups, then one, then two more zero groups, then one. Both runs are two groups long, so the first run gets the double colon, and the second stays as zero, zero."
- SHOW: «example» the bars lane and the result lane clear (the 1.7 stale-state rule) and the tiles retype to
  2001:0db8:0000:0000:0001:0000:0000:0001 (leading zeros already dim) as spoken: «groups» tiles 3–4 "0000" ×2 get bracket
  "run 1"; «then#2→then» tile 5 "0001"; «more» tiles 6–7 bracket "run 2"; «Both» both brackets pulse; «first» run 1
  collapses into "::"; «second» run 2's tiles retype "0", "0"; the result lane types "2001:db8::1:0:0:1".

b5 SAY: "And by convention, a single zero group stays a zero. The double colon is for a run. An address with zeros left written out isn't wrong, by the way. It's valid, just not the shortest form."
- SHOW: «convention» the rule lane: the convention tag "a single 0 group stays 0"; «single» a single "0" tile pulses
  with "stays 0", and the rule lane's ghost ":: for one group" gets a neutral ✕; «run» the "::" badge pulses; «written»
  the result lane's second line types "2001:db8:0:0:1::1" (valid); «valid» "valid ✓" after it; «shortest» the first
  line "2001:db8::1:0:0:1" glows with "shortest".

b6 SAY: "Let's do one together, the way the exam asks. Two zero zero one, zero D B eight, then five groups of zeros, then zero zero one zero. Drop the leading zeros, and collapse the five zero groups. Two zero zero one, D B eight, double colon, one zero. Not double colon one: that zero belongs to the value."
- R1 (round 1): (SME MUST: 2001:0db8:0000:0000:0000:0000:0000:0010 has FIVE zero groups; the frame already draws five; quiz Q15 uses it) the cue `six6` became «five→five6».
- SHOW: «together» the tiles, the rule lane and the result lane clear and the tiles retype
  2001:0db8:0000:0000:0000:0000:0000:0010 on «Two» … «five» (tiles 3–7 typed together) … «then#2→last» tile 8 "0010";
  «Drop» leading zeros dim and strike (0.5 s); «collapse» tiles 3–7's "0"s slide into "::"; «Two#2→res6» the result lane
  types "2001:db8::10"; «Not» a ghost "2001:db8::1" with a neutral ✕; «belongs» the "0" of "10" glows.

Motion: one main mover per beat (the zeros striking → the trap ghosts → the run collapsing → the two-runs bars → the
equal-runs example → the valid line → the worked exam item). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the full address as two rows of four tiles; once shortened, the tiles re-lay out on ONE row when the short form
fits (≤ 22 characters at mono 26 ≈ 343 units), else stay two rows; the bars lane at y 480–520 (phone S13), cleared on
b4's example cue; the result lane at mono 26 (the longest, "2001:db8::1:0:0:1", 17 characters ≈ 265 units).
### 14 · expand — Expanding, and addresses that can't exist (`hex-expand`, new; HexTiles)
Set from frame 1: an empty HexTiles row of eight dashed tiles (desktop y 250–306; phone two rows y 300–354 / 370–424) at
35%, the result lane cleared, the short form lane at the top (desktop y 150, phone y 170).

b0 SAY: "Expanding goes the other way. Here's a short one: two zero zero one, D B eight, double colon, A, colon zero, colon five. Your turn for a guess. How many zero groups is that double colon hiding? Count what's written first."
- SHOW: «Expanding» the dashed tiles brighten; «short» the short form lane starts typing as spoken (mono 30 / 26):
  "2001:"; «D» "db8"; «double» "::"; «five» "a:0:5"; «guess» the "::" glows amber with "?"; «Count» the written groups
  get faint numbered dots 1–5 (none counted yet). (G2; answered in b1.)

b1 SAY: "Three. Count the groups that are written: two zero zero one, D B eight, A, zero, five. That's five. An address always has eight, so the double colon stands for eight minus five, three groups. If you counted first, that's the whole trick."
- SHOW: «Three» "3" pops on the "?"; «Count» the numbered dots light 1 → 5 on «two», «D», «A», «zero#3→c4», «five»
  (keys c1–c5); «five#2→fivew» "5 written"; «eight#2→has8» "8 always"; «minus» "8 − 5 = 3" beside the "::" (desktop the
  three lines start-anchored right of the short form at x 640, y 130 / 156 / 182; phone under the short form at y 210 /
  236, "5 written · 8 always" on one line and "8 − 5 = 3" on the next (phone S14)); «trick» a small Burst on the 3.

b2 SAY: "Now put them in, and give every group its four digits back. Two zero zero one. Zero D B eight. Three groups of four zeros. Then zero zero zero A, zero zero zero zero, and zero zero zero five."
- SHOW: «put» the short form's groups drop into the tiles: "2001" into tile 1, "db8" into tile 2, three dashed tiles 3–5
  highlighted; «Two» tile 1 "2001"; «D» tile 2 "0db8" (the restored "0" in amber); «Three» tiles 3–5 "0000" ×3;
  «A→ga» tile 6 "000a"; «zero#7→g7» tile 7 "0000"; «five» tile 8 "0005".
- (Phone: the tiles' two rows split after tile 4, so tile 6 = "000a" sits second on row 2.)

b3 SAY: "Watch where the A lands: in the sixth group, after the hidden zeros, not before them. That's exactly where the wrong exam answers put it."
- SHOW: «A» tile 6 glows with "6th group"; «after» the three restored tiles get a bracket "the hidden zeros";
  «wrong» two ghost rows under the tiles show the misplaced A (in group 4, in group 5) with neutral ✕ (desktop y 340 /
  372 at mono 20; phone one ghost at a time at y 450).

b4 SAY: "Counting also catches addresses that can't exist. Two double colons: invalid, because nobody can tell how many zeros each one hides. A group with five digits: invalid, because a group holds at most four."
- SHOW: «Counting» the tiles, the short form and the ghost rows fade to 0 (on both layouts: the check list takes their
  place, never drawn over them; phone S14, the 1.7 stale-state rule) and a check list builds (desktop rows at y 300 /
  336 / 372 / 408 / 444, mono 22, address left at x 160, verdict end-anchored at x 600; phone rows at y 300 / 350 / 400 / 450 /
  500, address at x 40, verdict end-anchored at x 500): «Two» "2001:db8::1::5" → «invalid» "✕" (neutral) → «hides» "two
  ::"; «five» "2001:db8:12345::1" → «four» "✕ 5 digits".

b5 SAY: "A letter G: invalid, hex stops at F. Nine groups: invalid, there are only eight. But colon colon one, the loopback, is valid. So is F E eight zero, colon colon one. A double colon can even come first."
- SHOW: «G» "fe80::g1" → «F» "✕ not hex"; «Nine» "1:2:3:4:5:6:7:8:9" → «eight» "✕ 9 groups"; «loopback» "::1" →
  «valid» "✓ valid"; «E» "fe80::1" → "✓ valid"; «first» the leading "::" of "::1" glows. (Six rows on desktop: the
  sixth at y 480, so the list runs y 300–480; phone the sixth at y 550.)

b6 SAY: "Page nine has a tool that shortens and expands any address you type. After class, try your own, and check each step against these two rules."
- SHOW: «tool» a small card "Page 9 · IPv6 tool" (desktop RIGHT of the list's last rows, x 620–920, y 456–512 —
  the list's verdicts are end-anchored at x 600 from b4 on, so the two never meet, and nothing passes y 516 (motion
  S17); phone y 590–640 (phone S14)); «expands» its sub "shorten · expand"; «try» a button look "Try it ▸"
  pulses; «rules» the rule pills "1 · leading zeros" and "2 · one ::" pop (desktop above the card at y 440; phone, v3 phone N23,
  in the empty short-form lane above the list, centred (270, 230), since at y 576 they sat 3–4 units from both the sixth
  check row (550) and the card (590)).

Motion: one main mover per beat (the short form → the count dots → the tiles filling → the misplaced ghosts → the check
list rows). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the check list's addresses are ≤ 17 characters at mono 20 (≈ 204 units) with the verdicts end-anchored, so no row
runs past x 500.
### 15 · prefixes — /64s and Brightwater's /48 (`ipv6-prefix`, new; HexTiles with brackets)
Set from frame 1: HexTiles 2001:0db8:0010:0001:0000:0000:0000:0010 (Records; desktop one row y 170–226; phone two rows
with the bracket-row pitch of shared request R3, y 150–204 / 234–288) at 35%, with no brackets. A bracket lane
above/below the tiles; a count lane (desktop y 330–470, phone y 330–600).

b0 SAY: "We're about halfway through today's class. Now prefixes. IPv6 uses the same slash notation as IPv4, with one difference to say out loud: the prefix length is an ordinary decimal number. Slash sixty-four means sixty-four bits, even though the address itself is written in hex."
- SHOW: «halfway» a small "halfway" pill in the top lane (2 s; desktop end-anchored at x 920, phone it takes the lane
  from the dock chip); «prefixes» the tiles brighten; «slash» the "/" of a prefix pill "/64" appears after the tiles
  (desktop the row shifts left to x 40–858 and the pill is start-anchored at x 866 (motion M23); phone right-aligned under
  row 2 at (499, 314)); «difference» a tag "one difference" in the top lane; «decimal» the pill gets a sub "decimal"
  (desktop centred at x 886 under the pill, y 250); «sixty-four#2→bits» "= 64 bits" (desktop centred at x 886, y 274 ≈
  x 841–931; phone under the pill at y 338); «hex» the tiles' digits pulse with the sub "hex".

b1 SAY: "A typical address splits exactly in half. The first sixty-four bits, the first four groups, are the network prefix: which network. The last sixty-four bits, the last four groups, are the interface ID: which device."
- SHOW: «half» a vertical divider drops between tile 4 and tile 5 (phone: the row break is the split); «first» tiles 1–4
  bracket (above on desktop; on phone the 19-unit label above row 1 at (41, 142)) "network prefix · 64"; «network»
  tiles 1–4 fill (network tint); «last» tiles 5–8 bracket "interface ID · 64" (phone the label above row 2 at (41,
  226)); «device» tiles 5–8 outline glows.

b2 SAY: "Brightwater's provider gave the clinic two zero zero one, D B eight, one zero, double colon, slash forty-eight. That's the documentation range, used in every example. Forty-eight bits is three groups, so the fourth group is left for the clinic."
- SHOW: «Brightwater's» the dock chip "New block · 2001:db8:10::/48" pulses; «gave» tiles 4–8 fade to dashed; «D» tiles
  1–3 retype bright "2001 0db8 0010"; «forty-eight» the bracket over tiles 1–3 "/48 from the provider"; «documentation»
  a small tag "2001:db8::/32 = documentation" under tiles 1–2 (19 / 600); «three» tiles 1–3 pulse; «fourth» tile 4 glows
  amber with the bracket "the clinic's".

b3 SAY: "How many networks fit in that one group? It holds sixteen bits, and two to the sixteenth is sixty-five thousand, five hundred thirty-six slash sixty-fours, for one clinic. The general rule: sixty-four minus the prefix, and two to that power."
- SHOW: «networks» tile 4 cycles quickly "0000 → 0001 → 0002 … ffff" (1.2 s); «sixteen» "16 bits"; «two» the count lane
  "2¹⁶"; «sixty-five» "= 65,536 /64s"; «clinic» a tiny clinic glyph beside it; «general» the rule line types "/64s in a
  prefix = 2 to the (64 − prefix)" (desktop (480, 400) at 20 units; phone two lines at (270, 430 / 458); a superscript
  "2⁽⁶⁴ ⁻ ᵖʳᵉᶠⁱˣ⁾" would be unreadable, so the exponent is written out); «minus» its "− prefix" part glows.

b4 SAY: "So a slash fifty-six, common for homes and small sites, gives two to the eighth: two hundred fifty-six networks. A slash sixty gives two to the fourth: sixteen."
- R1 (round 1): «fourth» "/60 → 2⁴ = 16" (teacher + beginner MUST: the 56 − 48 = 8 step is now said, in b5).
- SHOW: «fifty-six» the "2¹⁶ = 65,536" lines fade (the rule line stays) and a row "/56 →" starts (desktop under the rule
  at y 440; phone y 500); «eighth» "2⁸"; «networks» "= 256"; «sixty» "/60 →" beside it (phone the next line,
  y 526).

b5 SAY: "Where does a slash fifty-six end? Forty-eight bits is three groups, and fifty-six is eight bits more: halfway into the fourth group. Say a site gets one whose fourth group starts A B. Then the last two hex digits, those eight bits, are the site's: A B zero zero to A B F F."
- SHOW: (round 1: split from b4; the order is now end → three → eight → halfway → site → starts → those → F, fix-d D2)
  «end→end4» a vertical marker moves along the four tiles; «three→three4b» the "/48" bracket over groups 1–3 glows;
  «eight→bits8» "+8 bits" lands on the left half of tile 4; «halfway→halfway4» the marker stops mid-tile 4;
  «site→site4» tile 4 retypes "ab··" (the "ab" filled, the last two digits dashed) with the tag "a /56" (the right-hand chip turns /56); «starts→starts4» "ab"
  glows (the fixed part); «those→those4» a bracket
  under the two dashed digits "8 bits = 2⁸ = 256" (it ties the count above to the digits; v3, phone N20: on phones tile
  4 is row 1's last tile (x 395–499), so the bracket's text is END-anchored at (499, 226), in the gap above row 2, whose
  label sits at x 41–214); «F→f4» the last two digits cycle
  "00 → ff" with "ab00 … abff" (desktop typed under tile 4; phone in the count lane at (270, 560) with a leader up to
  tile 4, which on phones is row 1's last tile (phone M16)).

b6 SAY: "Here's Dana's plan. The clinic LAN gets one in the fourth group. Guest Wi-Fi gets two. North clinic gets one one, and remember, that's hex: seventeen. And Records sits on the clinic LAN at two zero zero one, D B eight, one zero, one, double colon, one zero."
- SHOW: «plan→plan5» the count lane clears; a three-row plan list (desktop x 160–800 at y 330 / 368 / 406, mono 22; phone x 40
  at y 330 / 370 / 410, mono 20): «LAN→lan5» "2001:db8:10:1::/64 · clinic LAN"; «two→two5» "2001:db8:10:2::/64 · guest Wi-Fi";
  «North→north5» "2001:db8:10:11::/64 · North"; «seventeen→seventeen5» "(hex 11 = 17)" beside the North row (desktop; phone its own line at
  y 436, phone S15); «Records→records5» the tiles retype 2001:0db8:0010:0001 | 0000:0000:0000:0010; «D→d5» tiles 1–3 glow ("/48");
  «double→double5» tile 4 "0001" glows ("network 1"); «one#7→rec» (the last "one zero") tile 8 glows and "Records
  2001:db8:10:1::10" types in the result lane (desktop y 470; phone y 470).

b7 SAY: "Every LAN with hosts gets a full slash sixty-four. Nobody shrinks an IPv6 LAN to save addresses: with sixty-five thousand networks to spend, there's nothing to save. And you'll see in a moment that hosts need all sixty-four bits. That's job three, done."
- SHOW: «full→full6» each plan row's "/64" glows; «shrinks→shrinks6» a ghost "/120" with a neutral ✕ (desktop beside the LAN row; phone
  in the top lane); «spend→spend6» a chip "65,536 /64s to spend" pops (motion M23: the count lane was cleared in b5, so there
  was no 65,536 to glow) — desktop end-anchored at (920, 370), right of the plan rows; phone the lower band (270, 560);
  «nothing→nothing6» the ghost's ✕ pulses; «hosts#2→hosts» a small host glyph beside tiles 5–8; «bits→bits6» tiles 5–8 pulse (the
  interface ID); «job→job6» the dock chip "New block ✓ · /64 plan" (chime on `job6`).

Motion: one main mover per beat (the prefix pill → the halves → the /48 bracket → the cycling group → the /56 split →
the plan rows → the ghost). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the tiles in two rows with the halves divided by the row break (row 1 = network prefix, row 2 = interface ID);
the bracket labels above each row (baselines 142 and 226) need the 84-unit row pitch of shared request R3 (at 70 the
second label sat on row 1's tiles: phone M16); plan rows ≤ 30 characters ("2001:db8:10:11::/64 · North" 27 characters
at mono 20 ≈ 324 units).
### 16 · types — Address types (`ipv6-types`, new; PrefixRuler = PlanBar + CC4 `tickFmt`)
Set from frame 1: a PrefixRuler at 35%: a PlanBar of the FIRST GROUP's values, range [0, 0x10000], desktop at { x0: 60,
x1: 900, y: 300 } (840 units; strip y 254–300), thick 46, ticks every 0x2000 labelled in hex "0000 2000 4000 … e000
ffff" (CC4 `tickFmt`; 9 labels 105 units apart, mono 19, at y 332); phone { x0: 40, x1: 500, y: 330 } (460 units; strip
y 290–330), ticks 0000 / 4000 / 8000 / c000 / ffff (115 apart, at y 360). A heading "first group of the address" above
it (desktop (480, 180), phone (270, 250)). **Every segment's x is computed from its hex range in code, never typed by
hand** (SME M5): desktop x = 60 + v × 840 / 65,536, phone x = 40 + v × 460 / 65,536. Lanes: above the main strip
(desktop y 240 and the BlockLine marker lanes y 224 / 200 from x 60; phone y 280); below it (desktop y 362, phone y 386
/ 410); a zoom inset (desktop strip y 384–430, phone y 430–470) with its label lane under it (desktop y 462, phone
y 500).

b0 SAY: "IPv6 addresses come in types, and the first digits give the type away. Global unicast is two zero zero zero, slash three. Slash three means only the first three bits are fixed: zero, zero, one. These are the public addresses, routable on the internet. Brightwater's example block sits in this range too, standing in for a real one."
- R1 (round 1): «fixed» a 3-cell bit strip "0 0 1 · · ·" over the 2000 tick and the global segment glows (beginner MUST: what "slash three" means; fix-d D8).
- SHOW: «types» the ruler brightens; «first» the heading glows; «Global» the segment 2000–3fff fills: exactly one eighth
  of the ruler, one tick interval (desktop x 165–270 = 105 units; phone x 97.5–155 = 57.5 units: SME M5 / phone M4 —
  v1 drew it twice as wide); its label "global" goes in the lane ABOVE the strip with a short leader to the segment
  (desktop start-anchored at (232, 240), so it clears the value-0 marker lanes that start at x 60; phone start-anchored
  at (115, 280)); «three» "· 2000::/3" types after it on the same line (desktop x ≈ 300–390; phone x ≈ 180–275);
  «internet» a small globe glyph (np-1-2 Glyph `globe`, s 0.6) inside the segment; «example» a tick drops at 0x2001
  (desktop x 165.0, phone x 97.5: 0x2001 is one value past the segment's start) with its label in the lane BELOW the tick labels: "2001:db8:10:: (example)" (desktop
  start-anchored (165, 362), mono 19 ≈ 262 units) / "2001:db8:: (example)" (phone start-anchored (100, 386), 20
  characters ≈ 228 units); «real» the label's "(example)" glows (SME M1: 2001:db8::/32 is the documentation range,
  never routed on the internet, as prefixes b2 said).

b1 SAY: "Link-local is F E eight zero, slash ten. Every IPv6 interface makes one by itself, the moment IPv6 is turned on. It only works on that one link, and routers use it as their next hop. In Lab twenty-three you'll watch one appear on R1 without typing it."
- SHOW: «Link-local→ll» the example tick and its label fade, and the ruler zooms: a `window` [0xfc00, 0x10000] inset opens
  below it (desktop x 60–900, strip y 384–430; phone x 40–500, strip y 430–470), joined to the ruler's last sliver
  (fc00–ffff: desktop x 887–900) by one dashed leader down the right side, the inset titled "fc00–ffff, zoomed" (19 /
  600, END-anchored at its right end just above the strip: desktop (900, 376), phone (500, 424), clear of the lower
  lanes' text on the left); «ten» the segment fe80–febf fills on the inset (desktop x
  585–637.5 = 52.5 units, phone x 327.5–356 = 28.75), labelled in the lane UNDER the inset with a leader: "link-local
  fe80::/10" (desktop centred on the segment at y 462; phone centred at y 500, ≈ 200 units); «itself» an interface glyph
  (a small port, np-1-6 Dev `switch` s 0.4 with one socket lit) pops a tag "fe80::…" by itself (desktop the glyph at
  (110, 176), the tag start-anchored at (140, 172); phone glyph (60, 110), tag (90, 106)); «turned» its link light turns
  on; «link» the tag gets a second line "this link only" (desktop (140, 196); phone (90, 130)); «hop» a tiny router
  glyph with "next hop" (desktop glyph (700, 176), text start-anchored (730, 182); phone glyph (330, 110), text (360,
  116)); «twenty-three» a LabStrip "Lab 23 · R1's FE80:: appears by itself" in a TOP band (motion M3: the inset and its
  lanes own the bottom): desktop x 40–920, y 84–144, between the top lane and the glyphs (y 156–200); phone y 150–200,
  under the glyphs (y 96–140) and above the heading (y 250).

b2 SAY: "Here's the mix-up: link-local is not APIPA. An IPv4 address starting one sixty-nine dot two fifty-four means DHCP failed. An F E eight zero address is normal, and it's always there, on every interface, alongside the others. Run ipconfig on your own computer tonight, and you'll probably see one."
- R1 (round 1): «ipconfig» a terminal line types "Link-local IPv6 Address . . : fe80::…" (desktop under the zoom bar, y ≈ 500; phone the empty band, y ≈ 560) (teacher MUST: an everyday reason, backing "always there").
- SHOW: «mix-up→mixup» the LabStrip, the interface glyph, the router glyph and their tags fade; a two-chip comparison
  (desktop (300, 100) and (660, 100), each chip with a sub-line; phone ONE line each, phone S15: y 96 and y 140):
  «APIPA» chip "169.254.x.x · APIPA" (phone "169.254.x.x · APIPA · DHCP failed", 33 characters, "DHCP failed" in red);
  «failed» its sub "DHCP failed" in red text (a real fault in IPv4; phone: the red part of the line); «normal» chip
  "fe80:: · link-local" with sub "normal ✓" (phone "fe80:: · link-local · normal ✓", 29 characters); «always» "always
  there".

b3 SAY: "Unique local is F C zero zero, slash seven. In practice it always starts F D, because the F C half is set aside for later. These are private addresses for use inside an organization, IPv6's version of RFC1918. Brightwater could give its internal printers F D addresses that never reach the internet."
- R1 (round 1): «half» the fc half of the unique local box dims to 40% with the tag "set aside" (neutral); «printers» a printer glyph "fd… · stays inside" (teacher MUST + beginner SHOULD: why fd; types b3–b4 regrouped into three beats, fix-d).
- SHOW: «Unique» b2's two chips fade (motion M24: b6 needs their lane) and the inset's fc00–fdff segment fills (desktop
  x 60–480 = 420 units, phone x 40–270 = 230) labelled inside "unique local"; «seven» its tag "fc00::/7" inside it after
  the label; «F#2→fd» its second half fd00–fdff (desktop x 270–480, phone x 155–270) gets "fd… in practice"; «RFC1918» a
  small "≈ RFC1918" tag.

b4 SAY: "Multicast is F F zero zero, slash eight: one-to-group delivery. Two groups are worth knowing. F F zero two, colon colon one reaches all nodes on the link: that's where a router announces itself. F F zero two, colon colon two reaches all routers: that's where a host asks for one."
- SHOW: (round 1: multicast and its two groups in one beat) «Multicast→multicast3» the ff00–ffff segment (desktop x 690–900 = 210, phone x 385–500 = 115) fills
  "multicast" with tag "ff00::/8"; «one-to-group→group» a tiny one-to-many arrow glyph on it; «worth» the multicast segment glows; «one→one4» chip "ff02::1"
  «nodes» "· all nodes" under the inset's multicast segment (as v3 b4); «announces» a router glyph sends to it;
  «two#4→routers» chip "ff02::2 · all routers" STACKS under it (round 1: kept, not replaced); «asks» a host glyph sends
  to it. **Phone (v3, phone N24:
  "fd… in practice" (≈ 152) is wider than its 115-unit half, and "multicast" + "ff00::/8" than its segment):** the
  inset's segments keep only their fill, and the label lane under the inset (y 500) shows ONE label at a time with a
  leader to its segment: "link-local fe80::/10" (b1) → on the "Unique" cue "unique local fc00::/7" → on the "fd" cue it completes
  "· fd… in practice" (39 characters ≈ 394) → on the "Multicast" cue "multicast ff00::/8".

b5 SAY: "Then loopback is colon colon one, like one twenty-seven dot zero dot zero dot one. And a plain double colon, the unspecified address, means no address yet. Memorize the five on the exam card coming up. The rest, just recognize."
- R1 (round 1): (round 1: loopback, unspecified, and what to memorise; the pin two beats later is "the exam card coming up") «memorize» the five exam types glow on the ruler and inset.
- SHOW: (the ff02 chips sit desktop END-anchored at x 900, y 500 — inside the margin (motion M24: y 520 was past it);
  phone (500, 540)) «loopback→loopback4» back on the main ruler, a marker at 0 "::1 ·
  loopback" (desktop the BlockLine marker lane 1, y 224 from x 60, ends ≈ x 210 — clear of "global" which starts at
  x 232; phone in the lower lane, start-anchored (24, 386)); «one#2→v4lo» its sub "= like 127.0.0.1" (v3, motion N8: desktop in the free lane below the tick
  labels, start-anchored (60, 362), with a thin leader up to the marker, since on the marker's line it ran into
  "global · 2000::/3"; it fades on b5's "Anycast" cue, whose tag takes that lane at x 300; phone after the label on the same
  line, 31 characters in all ≈ 300 units); «plain→plain4» a second marker
  drops at 0 ("::"; desktop lane 2, y 200; phone the next lower line, y 410); «unspecified→unspecified4» its label ":: ·
  unspecified"; «yet→yet4» its sub "no address yet".

b6 SAY: "Anycast has no prefix of its own. It's an ordinary unicast address configured on several devices, and packets go to the nearest one, as you saw in chapter one point four."
- SHOW: «Anycast→anycast5» a tag "anycast · no prefix" appears (desktop start-anchored (300, 362) in the lane below the tick
  labels, free since b1; phone start-anchored (170, 282) above the strip, where "global · 2000::/3" fades out on this cue);
  «unicast→unicast5» it hops onto the global segment (a dot on the segment: it lives inside unicast); «several→several5» three tiny server
  glyphs with the same address (desktop BELOW the strip in the lane under the segment, x 180 / 217 / 254, y 366 — motion
  M24: above the ruler they met the value-0 markers; phone ABOVE the segment at x 104 / 126 / 148, y 270); «nearest→nearest5» an
  arrow picks the nearest one (1.4's anycast look).

b7 SAY: "And one trap from the quiz: the type comes from the start of the address. F E eight zero in the middle of an address means nothing. Only an address that begins with F E eight zero is link-local."
- SHOW: «trap→trap6» the ruler and inset dim to 40%; two address rows at the top (desktop y 100 / 140, mono 22; phone at a 56
  pitch, y 96 / 152, mono 20 — phone S15): «start→start6» "fe80::5a1:2bff:fe3c:1" with its first group bracketed; «middle→middle6»
  "2001:db8:0:fe80::1:abcd" with the "fe80" in its fourth group outlined amber and "✕ not link-local" (neutral); «begins→begins6»
  the first row gets "✓ link-local".

b8 PIN exam SAY: "On the exam: global unicast is two zero zero zero, slash three. Link-local is F E eight zero, slash ten. Unique local is F C zero zero, slash seven. Multicast is F F zero zero, slash eight. And loopback is colon colon one."

Motion: one main mover per beat (one segment filling at a time on the ruler or the inset; the chips; the markers).
Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the ruler 460 wide with five hex ticks; the global segment 57.5 units with its label in the lane above; the inset
460 wide (fe80–febf ≈ 29 units: label in the lane under the inset with a leader); chips ≤ 33 characters on one line;
the two trap rows at mono 20 ("2001:db8:0:fe80::1:abcd" 23 characters ≈ 276 units).
### 17 · no-broadcast — No broadcast: NDP (`ipv6-ndp`, new; LanMap mini, MsgLadder)
Set from frame 1: np-1-7 `LanMap` layout **'mini'** (R1, SW1, FrontDesk, ExamRoom, Records; motion M5: 'full' drew
WebHost and the cloud by default and was too tall) at 35%, addresses off: desktop R1 (230, 96), SW1 (230, 170), the PCs
at y 236 (x 84 / 194 / 298), names y 272 — the map fills x 40–420, y 76–300; phone R1 (270, 84), SW1 (270, 150), the
PCs at y 212 (x 72 / 202 / 332), names y 248. Nothing is scaled or slid in this scene (phone M6). A right lane on desktop
(x 470–920) and a lower lane on phones (y 300–640): an np-1-4 `MsgLadder` with actors ExamRoom / Records (desktop xs
560 / 840, heads y 110, rows from y 170 at 52; phone xs 120 / 420, heads y 316, rows from y 360 at 48) hidden until b2.

b0 SAY: "Notice what's missing from that list: broadcast. IPv6 delivers by unicast, multicast and anycast, and there is no broadcast at all. Every job that used to shout to everyone goes to a multicast group instead."
- SHOW: «missing» a "broadcast?" pill (desktop in the top lane, centred (480, 46); phone the top lane, end-anchored x
  506); «unicast» three chips (desktop one row in the right lane at y 120, x 480–920; phone stacked in the lower lane at
  y 330 / 360 / 390, x 24) "unicast ✓", «multicast» "multicast ✓", «anycast» "anycast ✓"; «broadcast#2→nobc» a fourth
  chip "broadcast" with a neutral ✕ (desktop the same row's end; phone y 420); «shout» the LanMap brightens and a
  broadcast ring from ExamRoom reaches every device, then is struck through; «group» a narrower multicast ring reaches
  only Records.

b1 SAY: "The biggest of those jobs is ARP. IPv6 replaces it with NDP, the Neighbor Discovery Protocol, which runs on ICMPv6, IPv6's version of the protocol ping uses."
- SHOW: «ARP» the four chips fade and a chip "ARP" appears (desktop the right lane (690, 170); phone (270, 330)); «NDP» it
  swaps for "NDP · Neighbor Discovery" (amber "this changes" for 1 s); «ICMPv6» its sub "runs on ICMPv6"; «ping» a small
  ping glyph (np-1-6 StoryGlyph `prompt`) beside it.

b2 SAY: "Say ExamRoom wants Records' MAC address. It sends a Neighbor Solicitation, not to everyone, but to a small multicast group built from the end of Records' own address. It starts F F zero two, colon colon one, colon F F, then the last six hex digits of Records' address. That's not the all-nodes group. Normally, only Records has to look at it."
- R1 (round 1): (teacher + beginner: say which digits; the last 24 bits of 2001:db8:10:1::10 are 00 0010, so ff02::1:ff00:10) cues unchanged.
- SHOW: «ExamRoom» the NDP chip moves to the top lane (desktop end-anchored (920, 46); phone end-anchored (506, 46),
  replacing the "broadcast?" pill) and the MsgLadder draws in its lane; «MAC» ExamRoom's actor head "ExamRoom: MAC of
  Records?"; «Solicitation» a ladder row "Neighbor Solicitation" arrow ExamRoom → Records; «multicast» the arrow gets a small
  "multicast" tag; «end» Records' map tag
  "…:1::10" types under its name (LanMap `addr` text) and glows (beginner M4: the address the group is built from is
  on screen); «starts» the row's sub types "to ff02::1:ff00:10"; «F#3→ff» its ":ff" glows; «digits» the "00:10" at its end glows and a thin leader
  joins it to Records' "…::10"; «all-nodes→allnodes» a ghost chip "ff02::1 · all nodes" with an amber "≠" (desktop right
  of the row, under it at (700, 232); phone in the top lane for 2.5 s); «only» on the map, only Records flashes; the
  other devices stay dark.

b3 SAY: "Records answers with a Neighbor Advertisement, sent straight back, unicast. With ARP, every device on the LAN had to read the question. You'll watch exactly this in Lab twenty-three, in simulation mode."
- SHOW: «answers» the ghost chip fades and a ladder row "Neighbor Advertisement" Records → ExamRoom; «unicast» its sub
  "unicast · here's my MAC"; «ARP» a ghost broadcast ring on the map reaches every device (35%); «question» each device
  on the map flashes a small "?"; «twenty-three» LabStrip "Lab 23 · step 5: NDP in Simulation" (desktop the band y 452,
  x 60–900 — the map's names end at y 272 and the ladder's two rows at y 222; phone y 576).

b4 SAY: "And NDP does more than ARP ever did. Routers announce themselves with router advertisements, hosts can ask for one with a router solicitation, and before using a new address, a host checks that nobody else has it."
- SHOW: «more» the LabStrip fades and a title "NDP does more" types under the ladder (desktop (480, 300) start-anchored;
  phone (24, 476)); three rows build under it, each with its action on the map (no third ladder actor: the map already
  has R1): «announce» row 1 "Router Advertisement · routers announce" (desktop y 336; phone y 506) while a multicast ring
  spreads from R1 on the map; «ask» row 2 starts "Router Solicitation" while a small arrow runs FrontDesk → R1 on the
  map; «solicitation» it completes "Router Solicitation · hosts ask" (desktop y 372; phone y 536); «checks» row 3
  "duplicate address check ✓" (desktop y 408; phone y 566) while a ✓ pops on ExamRoom. Desktop rows start-anchored at
  x 480 (≤ 40 characters ≈ 404 units, x 480–884); phone x 24 (≤ 40 characters).

Motion: one main mover per beat (the chips → the rings → the ladder rows → the NDP list). Longest run with nothing new:
9 spoken words ≈ 3.1 s at 175 wpm (3.6 s at 150), under the 6 s gate.
Phone: the mini map at the top (y 60–260), the ladder below with two actors 300 apart; row labels ≤ 24 characters
("Neighbor Solicitation", "to ff02::1:ff00:10", "Neighbor Advertisement"); the NDP list under the ladder at x 24.
### 18 · slaac — Addresses that build themselves (`ipv6-slaac`, new; LanMap mini, HexTiles, AddressCard)
Set from frame 1: the LanMap layout **'mini'** (R1, SW1, FrontDesk, ExamRoom, Records; motion M5: 'full' is 390 units tall
and could not fit) at 60%: desktop x 40–420, y 76–300 (as no-broadcast; nothing moves between the two scenes, so this is
a dissolve of the map's own picture); phone y 60–260. An empty HexTiles row dashed: desktop one row y 330–386 (x
63–897); phone two rows with the bracket-row pitch of shared request R3, y 330–384 / 414–468 (label baselines 322 /
406).

b0 SAY: "So how does a host get its IPv6 address? Three ways. Type it in by hand, which is static. Get it from a DHCPv6 server. Or build it itself, with SLAAC: stateless address autoconfiguration."
- SHOW: «host» FrontDesk glows; «Three» three chips in the top lane (desktop x 40–920; phone one line ≤ 34 characters,
  x 24–516); «static» chip 1 "static (by hand)"; «DHCPv6» chip 2 "DHCPv6 server"; «SLAAC» chip 3 "SLAAC" glows and the
  other two dim to 50%; «autoconfiguration» its sub "builds its own".

b1 SAY: "SLAAC works like this. R1 sends a router advertisement: here's the prefix, two zero zero one, D B eight, one zero, one, slash sixty-four. Each host takes that prefix and adds its own sixty-four-bit interface ID. No DHCP server is involved."
- SHOW: «R1» R1 glows; «advertisement» a multicast ring from R1 with the chip "RA: 2001:db8:10:1::/64" (desktop
  start-anchored (480, 110), right of the map; phone it takes the top lane, replacing the three chips); «prefix» the RA
  chip's prefix glows; «sixty-four» tiles 1–4 fill "2001 0db8 0010 0001" (network tint); «adds» tiles 5–8 stay dashed
  with "?" and the bracket "interface ID · 64 bits · the host's own" (desktop under the tiles; phone the label above row
  2, "interface ID · 64 bits" only, 22 characters (phone M16); the narration's "its own" is the "?" tiles); «involved» a
  DHCP server glyph with a neutral ✕ "not needed" (desktop (800, 240); phone in the mini map's empty fourth PC slot,
  (462, 200)).

b2 SAY: "And that's why LANs must be slash sixty-four: SLAAC needs all sixty-four bits for the interface ID. DHCPv6 is often still used alongside it, to hand out settings like DNS servers."
- SHOW: «LANs» the RA chip's "/64" pulses; «needs» tiles 5–8 glow (64 bits); «DHCPv6» the DHCPv6 chip returns at 100%
  (phone: the top lane shows it again for 2.5 s); «alongside» it gets a "+" joining it to the SLAAC chip (SME S5: not
  "just" settings; DHCPv6 can also hand out addresses, as b0 said); «DNS» its sub "DNS settings".

b3 SAY: "The host picks its interface ID in one of two ways: a random number, which is common today, for privacy, or a number built from its MAC address, with a method called EUI-64. Packet Tracer's PCs use EUI-64, so that's what you'll see in Lab twenty-three."
- SHOW: «picks» the RA chip fades and tiles 5–8 pulse "?"; «random» they flicker random hex (1 s); «privacy» the tag
  "random (privacy)"; «MAC» a MAC chip "MAC" on FrontDesk; «EUI-64→eui» the tag swaps to "EUI-64 (from the MAC)";
  «PCs» FrontDesk glows; «twenty-three» LabStrip "Lab 23 · PCs build EUI-64 addresses" (desktop the band y 452, x
  60–900, under the tiles; phone y 576).

b4 SAY: "And the gateway? FrontDesk's IPv6 default gateway is R1's link-local address, starting F E eight zero, because that's where the advertisement came from. One more reason every interface has a link-local address."
- SHOW: «gateway» the LabStrip fades and a gateway row "IPv6 gateway:" on FrontDesk's card (np-1-7 AddressCard compact,
  desktop (720, 150), right of the map; phone in the lower band, y 500–560, under the tiles, with NO leader (v3, phone N26: a leader up to FrontDesk
  (72, 212) crossed tiles 1 and 5), the card titled "FrontDesk · IPv6 gateway:" instead — motion CHECK settled: the
  mini map ends at y 260, but the tiles own y 330–468); «link-local→ll» it types
  "fe80::… (R1)"; «advertisement» the RA ring pulses from R1 once; «reason» the "fe80::" glows.

Motion: one main mover per beat. Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the mini map at the top, tiles two rows at the 84 pitch; chips ≤ 20 characters each in the top lane; the
AddressCard in the lower band.
### 19 · eui64 — EUI-64, step by step (`eui64`, new; Laptop, HexTiles byte tiles, BitCells big8)
Set from frame 1: HexTiles with two-digit byte tiles (motion S12: MacTiles is dropped; `n: 8`, tiles 3–4 at `grow` 0 so
six tiles show; per shared request R3) — six EMPTY dashed byte tiles at 35% (motion S4: the MAC's digits are not shown
before they are read): desktop tiles 72 × 56, mono 26, colon gap 16, x 224–736, y 150–206; phone 46 × 52, mono 22,
colon gap 12, x 102–438, y 150–202 (≈ 336 units, centred); a step lane (desktop (480, 100), phone end-anchored (506,
46)); a work area below (desktop y 260–460, phone y 260–560); a laptop slot left of the tiles (desktop (120, 172), its
tag lines under it at y 236 / 262; phone (60, 104) at s 0.8, its tag lines start-anchored at x 96, y 104 / 130), empty
until b0.

b0 SAY: "EUI-64, step by step, with a MAC address you've already met: the infected laptop from the start of last class. Say it's been cleaned up and plugged into the clinic LAN. Its MAC is zero zero, one B, six three, eight four, four five, E six. Yours in Packet Tracer will be different, but the steps are the same."
- SHOW: «EUI-64→eui» the step lane "EUI-64"; «met» the six empty tiles brighten to 60%; «laptop» the Laptop (np-1-8.js,
  `infected: 0`: Part 1's open, cleaned) draws in the laptop slot; «class» its tag types "Part 1's open"; «cleaned» a
  small ✓ on its screen; «LAN» its second tag line "clinic LAN"; then each byte tile TYPES its byte on its spoken pair:
  «zero→m1» "00", «B→m2» "1b", «three→m3» "63", «eight→m4» "84", «five→m5» "45", «E→m6» "e6"; «different» a small tag
  "yours will differ" (19 / 600) and the laptop group fades to 40%; (round 1, teacher: the 48-vs-64 sentence moved to b1, which shortens this 24 s beat). The laptop group fades out on
  b1's first cue.

b1 SAY: "A MAC is forty-eight bits, and the interface ID needs sixty-four. Step one: split the MAC in half, and put F F, F E in the middle. Zero zero, one B, six three, then F F, F E, then eight four, four five, E six. Those two bytes add the missing sixteen bits."
- R1 (round 1): «forty-eight→fortyeight0» a bracket under the bytes "48 bits"; «sixty-four→sixtyfour0» a dashed ghost bracket, wider, "64 needed" (the keys keep their b0 names).
- SHOW: «one» the lane "Step 1 · split, insert ff:fe"; «split» tiles 3–4 `grow` 0 → 1 as empty slots, so the halves part
  (0.5 s; desktop the row widens to x 136–824; phone the row re-lays to 8 tiles × 46 + 7 gaps × 12 + a 20-unit insert gap
  = 472 units, x 34–506 (phone M21: 8 × 52 plus colons did not fit)); «F» "ff" "fe" type into the two new tiles (amber
  outline + `newTag` NEW); «middle» the gap glows; «B» bytes 1–3 pulse; «then» "ff fe" pulse; «then#2→then2» bytes 4–6
  pulse; «bytes» the two NEW tiles glow; «sixteen» a bracket over the two new tiles "16 bits" and the full bracket "64
  bits".

b2 SAY: "Step two is the one people forget: flip the seventh bit from the left in the first byte. It's the bit worth two. Don't worry about why; it's called the universal, local bit, and the exam only asks you to flip it. Our first byte is zero zero, so all eight bits are zero."
- SHOW: «two» the lane "Step 2 · flip the bit worth 2"; «forget» the first tile "00" glows amber; «seventh» it drops into
  a BitCells `big8` row below (desktop x 196, y 300, cells 64; phone x 41, y 300, cells 52) with place values 128 … 1 (the
  first tile's slot shows a dashed outline while its byte is down); «worth» the "2" place value and its cell glow;
  «universal» a small tag on the "2" cell "universal/local bit" (19 / 600, 19 characters; v3, SME P2: the bit's
  value does not mark an ID as built from a MAC (b8's a6 → a4 clears it, and b8 names ff:fe as the real giveaway), so
  the line now names the bit and stops, with no "why" after "don't worry about why", teacher N5); «flip#2→flip2» the "2" cell's outline pulses once (v3: a cue for the new line); «byte#2→byte2» the first tile's dashed slot glows; «zero→zz» its "00" ghost glows; «zero#3→z8» the eight cells type "0" (0.6 s).

b3 SAY: "Flip the bit worth two, and the byte becomes six zeros, then a one, then a zero. That's two. So zero zero becomes zero two."
- SHOW: «Flip» the "2" cell flips 0 → 1 (BitCells `state.flip`); «six» the first six cells pulse; «one» the flipped cell;
  «zero#2→last0» the last cell; «two#2→eq2» "= 2" (BitCells `sum` at 'right' desktop, below on phone);
  «zero#4→become» the BitCells row rises back into the first tile's slot, which retypes "02" (amber outline: this
  changed).

b4 SAY: "Step three: group the result into four groups of four hex digits. Zero two one B, six three F F, F E eight four, four five E six. That's the interface ID."
- SHOW: «three» the lane "Step 3 · group into 4 groups"; «group» the lane pulses; «digits» the eight byte tiles pair up
  (HexTiles `pair` 0 → 1, shared request R3: each two tiles slide together, the colon between them fades) into four
  4-digit tiles (desktop x 177–783; phone one row of four x 41–499), then each group glows as spoken: «B» "021b", «F»
  "63ff", «eight» "fe84", «six#2→g45e6» "45e6"; «ID» the bracket "interface ID".

b5 SAY: "Put the clinic's prefix in front and drop the leading zeros. Two zero zero one, D B eight, one zero, one, then two one B, six three F F, F E eight four, four five E six. That's the laptop's whole address."
- SHOW: «prefix» four tiles "2001 0db8 0010 0001" slide in on the left (desktop: all eight tiles in one row y 330; phone
  row 1 above row 2); «leading» leading zeros dim and strike ("0db8" → "db8", "0010" → "10", "0001" → "1", "021b" →
  "21b"); «Two→full» the short form starts typing in the result lane "2001:db8:10:1"; «then» ":21b"; «F#3→fe84»
  ":63ff:fe84"; «six#2→e6end» ":45e6" (the whole line "2001:db8:10:1:21b:63ff:fe84:45e6": desktop mono 26 ≈ 499 units
  at (480, 440); phone mono 22 ≈ 422 units at (270, 520)); «address» it glows.

b6 SAY: "A second one, where the flip changes more. The MAC three C, five two, eight two, one A, nine F, zero seven. The first byte is three C. In bits, one digit at a time: three is zero, zero, one, one, and C is one, one, zero, zero."
- R1 (round 1): «three#3→nib3» the left nibble 0011 types under the "3"; «C#3→nibC» the right nibble 1100 under the "c" (beginner MUST: one hex digit at a time).
- SHOW: «second» the stage clears (the tiles, the BitCells row and the result lane: the 1.7 stale-state rule) to six
  new empty byte tiles that type "3c 52 82 1a 9f 07" on «C», «two», «eight», «A#2→a1», «nine», «seven»; «first» "3c"
  glows; «bits» it drops into the BitCells row: "00111100".

b7 SAY: "Flip the bit worth two: two zeros, five ones, and a zero. Split it in fours. Zero, zero, one, one is three. And one, one, one, zero is E. That's three E."
- R1 (round 1): «fours» the eight cells split 4 | 4; «E→e7» "1110 = e" under the right nibble (round 1: the flip converted one digit at a time; split from b7).
- SHOW: «Flip» the "2" cell flips 0 → 1; «five» the five ones pulse; «three#2→three7» the byte rises back as "3e" (amber).

b8 SAY: "Insert F F, F E in the middle, group it, and the interface ID is three E five two, eight two F F, F E one A, nine F zero seven."
- SHOW: «Insert→insert7» "ff" "fe" grow in (as b1); «group→group7» `pair`: four tiles "3e52" «eight→g2» "82ff" «A→g3»
  "fe1a" «seven→g4» "9f07".

b9 SAY: "And the flip works both ways. If that bit is already a one, as in A six, it becomes a zero, and A six becomes A four. And the F F, F E in the middle is the giveaway: when you see it in an address, it was built from a MAC."
- SHOW: «ways→ways8» a small worked line (desktop (480, 470), phone (270, 600)): «six→six8» "a6 = 1010 0110" (mono 20); «zero→zero8»
  "→ 1010 0100"; «four→four8» "= a4"; «giveaway→giveaway8» the a6 line fades and the "ff:fe" in the last interface ID ("82ff:fe1a")
  glows; «see→see8» desktop only: the laptop's link-local address "fe80::21b:63ff:fe84:45e6" types at (480, 470) with its
  "ff:fe" highlighted (phone S27: the phone has no room beside the line, so it skips this); «MAC→mac8» the tag "ff:fe in the
  middle = built from a MAC" (desktop (480, 500); phone (270, 630)).

Motion: one main mover per beat (the bytes → the split and insert → the bit row → the flip → the grouping → the full
address → the second MAC → the giveaway). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: byte tiles 46 × 52 at mono 22 in one row (x 34–506 with the insert); BitCells `big8` cells 52; the interface ID
as one row of four HexTiles; the full short address at mono 22 on one line (32 characters ≈ 422 units); the a6 line at
mono 19.
### 20 · dual-stack — Run both (`dual-stack`, new; LanMap + CC10 `addr2`, WrapBar, FeatureTracker, RowTable)
Set from frame 1: LanMap 'full' with `nodes: { cloud: { o: 0 }, WebHost: { o: 0 }, newPC: { o: 0 } }` (motion M5: WebHost
is IPv4-only in this very story, so it is not on this map and can never get an IPv6 line) at full with its IPv4 address
tags on (".1", ".11", ".12", ".10"): desktop R1 (290, 170), SW1 (290, 268), FrontDesk / ExamRoom / Records at x 90 /
210 / 330, y 392, names y 444, address tags y 468 — the map fills x 40–390; phone R1 (270, 172), SW1 (270, 246), the PCs
at y 326, names y 370, tags y 394. A second address line per device is **CC10 · LanMap `addr2`** (per shared request
R5: desktop y 492, phone y 416). A card lane: desktop x 470–920, y 90–420; phone x 24–516, y 440–600. The
FeatureTracker (Part 1's spec; desktop its top-lane home as one numbered line, per shared request R1; phone `pLayout:
'row'` at y 640) is not drawn until b1.

b0 SAY: "Last big idea: living with both. IPv4 and IPv6 are different protocols, with different headers and different addresses. An IPv6-only device can't talk to an IPv4-only device directly, and the internet won't switch over in a day."
- SHOW: «both» two protocol pills "IPv4" and "IPv6" (desktop at y 110 in the card lane, x 580 / 820 — not the top lane,
  which the tracker line takes in b1; phone y 460, x 140 / 400); «headers» under each a mini header bar (WrapBar, header +
  data blocks, the header's `w` ∝ its bytes: "IPv4 hdr 20 B" / "IPv6 hdr 40 B"; desktop y 160, phone y 500) — the shapes
  differ; «addresses» under each an address chip "192.168.10.11" / "2001:db8:10:1::…" (desktop y 210, phone y 540);
  «directly» a dashed line between the two pills with a neutral ✕ "no direct talk"; «day» a small calendar glyph
  (StoryGlyph `calendar`) "not overnight" (desktop (700, 270), phone (270, 590)).

b1 SAY: "The objective lists three tools here, called compatibility requirements. Each one fits a different situation. The first, and the most common, is dual stack: run both, everywhere. Every device and interface gets an IPv4 address and an IPv6 address, and runs both protocols side by side."
- SHOW: «three» the b0 bars, chips, line and calendar fade, and the FeatureTracker's three empty slots draw (np-1-8.js,
  `n: 3`, `numbered`, `line: true`: desktop the top lane's right half, "1 · 2 · 3 ·" end-anchored at (920, 46), x ≈
  540–920; phone `pLayout: 'row'` at y 640), numbered only; «compatibility» a tag "compatibility requirements" (the
  objective's heading for these three bullets, SME S9) types (desktop start-anchored in the top lane's left half (40,
  46); phone the top lane, end-anchored x 506); «situation» the three slots pulse in turn (`pulse`); «dual» slot 1
  fills "Dual stack"; «everywhere» the two b0 pills join into one chip "IPv4 + IPv6" that settles above the map's R1
  label (desktop start-anchored (360, 130); phone (330, 130)); «device» every device gets an empty dashed second line
  (`addr2` frame); «IPv6→v6line» each second line types "+ IPv6"; «side» the two lines pulse together.

b2 SAY: "That's the clinic after Lab twenty-three. R1 keeps one ninety-two dot one sixty-eight dot ten dot one, and adds two zero zero one, D B eight, one zero, one, double colon, one. Records keeps dot ten, and adds colon colon one zero. Nothing that worked before stops working."
- SHOW: «twenty-three» LabStrip "Lab 23 · Two Stacks" (desktop in the card lane, x 470–920, y 330–390 (h 60): the map's
  names and tags own the bottom band; phone y 540–590 — phone M15: at y 576–626 it met the tracker row at 640);
  «keeps» R1's IPv4 tag glows; «adds» R1's second line starts "2001:db8:10:1"; «double» it completes "::1" (the full
  "2001:db8:10:1::1" typed once in the card lane, desktop (700, 200); the map's own line stays short, "…:1::1"); «Records»
  Records' second line types "…:1::10" (the full "2001:db8:10:1::10" in the card lane under R1's, desktop (700, 236));
  «Nothing» two ping arrows FrontDesk → Records, one per protocol, each ✓.

b3 SAY: "When FrontDesk looks up a name, DNS can return both: an A record holds an IPv4 address, and a quad-A record holds an IPv6 address, because the address is four times as long. The device usually tries IPv6 first, and falls back to IPv4 quickly."
- SHOW: «name» the LabStrip and the two full addresses fade and a DNS answer card draws in the card lane (desktop x
  620–920, y 120–300 — 300 wide so "AAAA → 2001:db8:10:1::10" (24 characters ≈ 274 units at mono 19) fits; phone x
  24–516, y 440–600): «A#2→arec» row "A → 192.168.10.10"; «quad-A→quad» row "AAAA → 2001:db8:10:1::10"; «four» "AAAA"
  glows with a small "4 × as long" tag; «first» the AAAA row ✓ "tried first"; «back» the A row "fallback".
- Phone: card rows "A → 192.168.10.10" (17 characters) and "AAAA → …:1::10" (14) at mono 20.

b4 SAY: "The cost is two of everything: two address plans, two sets of firewall rules and access lists, two protocols to troubleshoot. And here's the trap: dual stack still needs an IPv4 address on every device. It doesn't solve the shortage by itself."
- SHOW: «cost» the card lane clears; three ×2 chips build one per phrase (desktop x 620–920 at y 140 / 190 / 240; phone
  y 450 / 490 / 530): «plans» "address plans ×2", «rules» "firewall rules + ACLs ×2", «troubleshoot» "troubleshooting
  ×2"; «trap» an amber "trap" tag (desktop (620, 300); phone the top lane); «IPv4→still» every device's IPv4 tag glows
  amber "still needed"; «shortage» a "≠ fixes the shortage" tag (amber; desktop (620, 340), phone y 570).

Motion: one main mover per beat (the two protocols → the second address lines → the pings → the DNS rows → the cost
chips). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: the map at y 60–420 with two-line device tags (IPv6 lines "…:1::1" / "…:1::10" / "+ IPv6"), the DNS card and
cost chips below (y 440–600); the FeatureTracker row at y 640 ("1 Dual stack · 2 Tunneling · 3 NAT64", 36 characters
≈ 364 units at 19).
### 21 · tunnel — Carry IPv6 across IPv4 (`ipv6-tunnel`, new; ClinicWan, WrapBar, MtuBar, FeatureTracker)
Set from frame 1: ClinicWan (np-1-8.js, `layout: 'wan'`: the same three clinics in the same places as Part 1's SD-WAN
scenes; `cloud: 0`, `edges: 0`, `towers: 0`; desktop HQ (480, 130), North (200, 420), South (760, 420); phone HQ (270,
120), North (100, 440), South (440, 440)) at 35%, with the summary file's three `p2p` links (HQ–North, HQ–South,
North–South) and the site names where Part 1 puts them; the FeatureTracker (from dual-stack) with slot 1 filled (desktop
the top-lane line; phone the row at y 640). Per shared request R2, everything this scene adds around the map is
scene-level, placed with `clinicGeo(P, 'wan')` and `.link('HQ', 'South')`: the "IPv6" islands (soft filled discs, no
outline, so no text ever sits on a border: desktop r 76, phone r 66, the network tint at 12%, "IPv6" at the disc's top
inside it), the site tags, the tunnel's end addresses and its label, the "IPv4" sea, the travelling packet and the
firewall. **Desktop callback chips and tags in this scene go in the top lane's LEFT half** (start-anchored at (40, 46)):
the tracker line holds the right half (R1).

b0 SAY: "Second tool: tunneling. HQ and South clinic are both ready for IPv6, but the WAN link between them is an older IPv4-only service, and the provider won't upgrade it until next year. Two IPv6 islands, in an IPv4 sea."
- SHOW: «tunneling» slot 2 fills "Tunneling"; «HQ» HQ brightens with its IPv6 tag "lo6 …:100::/64" (mono 20; desktop
  start-anchored at (566, 118), right of HQ's island; phone "…:100::/64" start-anchored at (346, 112)); «South» South
  brightens with "lo6 …:120::/64" (desktop END-anchored at (920, 330), v3 motion N9: 936 touched the margin, above South's island and clear of the HQ–South line,
  which is at x ≈ 680 at that height; phone "…:120::/64" centred under South at (440, 528), under its name); «WAN» the
  HQ–South link brightens grey; «IPv4-only→v4only» its label (the p2p `labelAt`, R2) "IPv4 only · 172.16.2.0/30" (desktop
  start-anchored right of the line at (650, 296); phone two lines end-anchored LEFT of the line, "IPv4 only" at (338, 270)
  and "172.16.2.0/30" at (338, 294), clear of the HQ–North line — phone S16); «year» a small calendar tag "next year"
  (desktop start-anchored at (690, 322), v3 motion N9: at (650, 322) it sat on the HQ–South line, which is at x ≈
  652–665 there; phone (338, 318) end-anchored); «islands» the soft "IPv6" discs fade in around HQ
  and South; «sea» the area between them gets a faint wave pattern "IPv4" (decorative, 20%).

b1 SAY: "So the router at each end wraps every IPv6 packet inside an IPv4 packet, sends it across, and unwraps it on the other side. That's the tunnels from chapter one point four, and the same wrapping idea as VXLAN."
- SHOW: «wraps» a WrapBar at HQ: "IPv6 packet" (kind 'payload') gains a block "IPv4 hdr" on its left (kind 'outer',
  `fresh` NEW tag); «across» the HQ–South tunnel draws (ClinicWan `tunnels: [{ from: 'HQ', to: 'South', route: 'link',
  enc: false }]`: the link's own path, no lock) and a KIT `Chip` "IPv4 | IPv6" (two parts, 19 units, its own size:
  v3, motion N3 + phone N16, no scaled WrapBar, as the Conventions require) leaves the full-size WrapBar at HQ and
  travels inside the tube (1.2 s); «unwraps» at South the Chip's "IPv4" part peels off (`peel`); «tunnels» a callback chip "1.4: tunnels" (desktop start-anchored (40, 46);
  phone the top lane, end-anchored x 506); «VXLAN» a second chip "same idea as VXLAN" replaces it (2 s each, one at a
  time).

b2 SAY: "In Lab twenty-four you'll build it. HQ's end of the tunnel is its IPv4 address, one seventy-two dot sixteen dot two dot one, and South's end is dot two dot two. Inside, the tunnel gets its own IPv6 addresses."
- SHOW: «twenty-four» LabStrip "Lab 24 · Across the IPv4 Sea" (desktop the band y 452, x 300–660, between North's and
  South's names; phone y 576, where the tracker row fades and stays off to the scene's end; it is back in nat64's Set);
  «HQ's» HQ's end of the tube glows; «one» "172.16.2.1" types beside it (desktop start-anchored right of the line at
  (566, 196); phone start-anchored (306, 176)); «South's» South's end glows; «two#2→s2» "172.16.2.2" (desktop
  end-anchored left of the line at (706, 372); phone end-anchored (404, 404)); «Inside» the link label "IPv4 only ·
  172.16.2.0/30" and the calendar tag fade, and the tunnel's label types in their place: desktop "Tunnel0" at (650, 272)
  start-anchored; phone a legend line in the lower band, "Tunnel0 · 2001:db8:10:ffff::1 ↔ ::2" (34 characters ≈ 388
  units) at (270, 548), with a dashed leader up to the line; «addresses» desktop the second line "2001:db8:10:ffff::1 ↔
  ::2" at (650, 296) (25 characters ≈ 285 units, x 650–935); phone the legend's address part glows.

b3 SAY: "A manual tunnel like this is called six-in-four. The outer IPv4 header says protocol forty-one, which means IPv6 inside. That number is on the exam."
- R1 (round 1): «exam» "protocol 41" goes bright (teacher MUST: the number to keep; fix-e E5/E6).
- SHOW: «six-in-four→sixin» the map, its labels and the LabStrip dim to 20% and an opaque card opens over the lower half
  (motion M14: desktop x 120–840, y 290–470; phone x 24–516, y 290–500; the phone legend line fades); inside it a full-size
  WrapBar row "IPv4 hdr | IPv6 packet" with the tag "6in4" (desktop y 330, phone y 340; drawn at its own size, never
  enlarged from the travelling packet); «forty-one» the IPv4 block's sub "protocol 41"; «IPv6» the inner block glows.

b4 SAY: "A GRE tunnel, protocol forty-seven, carries IPv6 too. If your Packet Tracer won't accept the six-in-four command, GRE is what you'll use. Older automatic kinds, like Teredo and ISATAP, are mostly retired: just recognize the names."
- SHOW: (round 1: split from b3, which ran 24.7 s) «GRE→gre3» a second row "IPv4 | GRE | IPv6 packet" (desktop y 382; phone y 400); «forty-seven→fortyseven3» its sub "protocol 47";
  «Packet→pt3» a small tag "if PT refuses 6in4" types beside the GRE row (v3, teacher N2: Packet Tracer doesn't
  fall back by itself; Lab 24 step 3's hint has the learner leave out `tunnel mode ipv6ip` if PT rejects it, so the
  default GRE mode is used); «accept→accept3» it completes "· Lab 24" (desktop end-anchored at (830, 410); phone under it at
  (270, 436); "if PT refuses 6in4 · Lab 24" is 27 characters ≈ 272 units)); «use→use3» the GRE row glows; «automatic→automatic3» a grey line types "Teredo · ISATAP" (desktop y 446; phone y
  476); «retired→retired3» it gets "· mostly retired"; «names→names3» a "recognize only" tag. (Beginner S1 + the editor brief: "six to four" is not said at all, so it can't be heard as "six-in-four"
  (said twice in this beat since v3: the name, then "the six-in-four command"); the 6to4 name stays on page 10 only.)

b5 SAY: "And remember: every wrapper costs space. The outer IPv4 header takes twenty bytes, so the largest IPv6 packet that fits inside is fifteen hundred minus twenty: fourteen eighty. GRE adds four more, so fourteen seventy-six. In the lab you'll see fourteen eighty, or fourteen seventy-six with GRE."
- SHOW: «space→space4» the tag "every wrapper costs space" from headers returns (desktop start-anchored (40, 46); phone the top
  lane); «twenty→twenty4» the two packet rows give way to an MtuBar inside the same card (desktop x 160–800, y 340–380; phone x
  40–500, y 350–390): a 1500 link with the "IPv4 hdr 20" block at its left; «fifteen→fifteen4» "1500"; «eighty→eighty4» the room inside
  "1480" (bracket); «four→four4» a "GRE 4" block slides in, the room shrinks: «seventy-six→seventysix4» "1476"; «lab→lab4» a tag "Lab 24: 1480,
  or 1476 with GRE" types under the bar (desktop (480, 430); phone (270, 450)) (SME S7: the lab shows ONE of the two,
  depending on the tunnel mode); «eighty#2→e80b» its "1480" glows; «seventy-six#2→s76b» its "1476" glows.

b6 SAY: "One more cost. A firewall in the middle sees only IPv4 traffic between two routers. A firewall that checks only IPv4 rules lets the IPv6 inside slip past, and that matters for security."
- SHOW: «firewall→firewall5» the card fades, the map returns to 60% with the LabStrip, and a firewall glyph (KIT `Firewall`) sits on
  the link (desktop at 35% of the way from HQ, (578, 231) — motion M14: the midpoint carried the Tunnel0 label; phone
  the link's midpoint (355, 280), free since the phone label moved to the legend); «sees→sees5» its tag "sees: 172.16.2.1 →
  .2.2" (desktop start-anchored right of it at (612, 236) — the Tunnel0 label at (650, 272) is 36 units below; phone in
  the lower-band legend line, which retypes "firewall sees: 172.16.2.1 → .2.2" (32 characters) at (270, 548)); «checks→checks5»
  a KIT `Chip` "IPv4 | IPv6" (19 units, its own size; v3, motion N3 + phone N16) parks on the link just past the
  firewall; «slip→slip5» its "IPv6" part gets an amber outline and "not checked" (SME NICE: the payload isn't encrypted; a firewall that applies only IPv4 rules doesn't
  inspect it); «security→security5» the firewall's tag glows amber.

Motion: one main mover per beat (the islands → the wrap and travel → the addresses → the packet rows → the MTU room →
the firewall). Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: the triangle in its phone geometry with North at 35% throughout (not part of this story); site tags shortened to
the changing part ("…:100::/64"); the tunnel's label as a lower-band legend line; the packet rows and the MtuBar at 19
units inside the opaque card.
### 22 · nat64 — An IPv6-only phone meets an IPv4-only server (`nat64`, new; MsgLadder, HexConv, HexTiles n 2, FeatureTracker)
Set from frame 1: a MsgLadder (np-1-4) with four actors (desktop xs 110 / 360 / 610 / 850, heads y 100, rows from y 170 at
a 50 pitch; phone xs 64 / 200 / 336 / 470, heads on two lines, rows from y 160 at 56): "Dana's phone · IPv6 only"
(phone "Phone" / "IPv6"), "WebHost · IPv4 only" (phone "WebHost" / "IPv4"), and the two middle heads as EMPTY dashed
boxes with a "?" (motion M13: "DNS64" types on b1's «DNS64» and "NAT64 gateway" on b7's «NAT64», not from frame 1);
lifelines at 35%; the FeatureTracker with slots 1–2 filled (desktop the top-lane line, right half; phone the row at
y 640). The dock chip "Dana's phone · IPv6-only → WebHost" (card 4) in the top lane's left half (desktop start-anchored
(40, 46)); on phones the dock chip shows only in b0 and b8 (the ladder heads need the top). Lanes: desktop the lane
under the ladder y 440–510; phone the lane under the ladder y 490–600 (phone M11: rows 3–6 sit at y 272–440).

b0 SAY: "Third tool, for job four. Dana's phone is on a mobile network that gives out only IPv6, and several big carriers work this way. WebHost, at one ninety-eight dot fifty-one dot one hundred dot ten, has only IPv4. Dual stack and tunnels can't help: the phone has no IPv4 at all."
- SHOW: «Third» slot 3 fills "NAT64"; «job» the dock chip pulses; «phone» the phone actor's head brightens; «only» the
  phone's "IPv6 only" pulses; «carriers» a small tag "IPv6-only carriers" under it; «WebHost» the WebHost actor
  brightens; «ninety-eight» its address "198.51.100.10" types (desktop under its head; phone the head's third line at
  mono 19, END-anchored at x 506 so it stays inside the frame — phone M11); «IPv4» its "IPv4 only" glows; «help» slots 1
  and 2 get a neutral ✕ for this case (FeatureTracker `cross`); «all» the phone's head glows.

b1 SAY: "So two helpers work together. The first is DNS64. The phone looks up WebHost's name. The name has only an IPv4 address, so DNS64 makes up an IPv6 address, by putting that IPv4 address inside a special prefix, usually six four, F F nine B, double colon, slash ninety-six."
- SHOW: «helpers» the two dashed middle heads brighten; «DNS64» the first one types "DNS64" and glows; «looks» row 1
  phone → DNS64 "AAAA? WebHost" (both layouts: the brief's decision — alignment item 7 changes the chapter's
  "legacy.example" to WebHost, so the screen and the narration say the same name); «IPv4» a side note at DNS64 "only A:
  198.51.100.10" (desktop right of the lifeline at (380, 226); phone the lane under the ladder, y 506); «makes» row 2's
  arrow starts back toward the phone (no label yet); «putting» a small IPv4 chip "198.51.100.10" slides from DNS64
  toward the lane; «prefix» the lane types "64:ff9b::" + the IPv4 chip (desktop (480, 300) — rows 3–6 don't exist yet;
  phone (270, 540)); «usually» a small "usually" tag above "64:ff9b::" (SME NICE: network-specific prefixes exist);
  «ninety-six» "/96" glows.

b2 SAY: "The last thirty-two bits hold the IPv4 address, written in hex. That's why the prefix is slash ninety-six: ninety-six plus thirty-two makes the full hundred twenty-eight. So let's convert it, one octet at a time. Divide by sixteen: the answer is the first hex digit, and the remainder is the second."
- SHOW: «thirty-two» the ladder fades to 0 on both layouts (phone M6: nothing is scaled; it returns in b7) and a
  128-bit bar draws in its place (desktop x 160–800, y 120–160; phone x 24–516, y 110–150): a block "64:ff9b:: · 96 bits"
  (desktop 480 units, phone 369) and a block "IPv4 · 32 bits" (160 / 123 units) — the prefix and the IPv4 chip from b1
  slide into the two blocks; «hex» the IPv4 block's sub "in hex"; «ninety-six→n96» the prefix block glows; «hundred»
  a bracket over the whole bar "96 + 32 = 128" (the beginner's "why /96", shown); «convert» a HexConv panel (new,
  Part-2-only) draws its frame with four empty rows (desktop x 120–840, rows at y 250 / 304 / 358 / 412; phone x 24–516,
  rows at y 230 / 300 / 370 / 440): each row "<octet> ÷ 16 = q r … → hex"; «octet» the four octets "198 · 51 · 100 · 10"
  type into the rows' first column; «sixteen» every row's "÷ 16" appears; «remainder» the last two columns' headers "1st
  digit · 2nd digit".

b3 SAY: "One ninety-eight divided by sixteen is twelve, remainder six. Twelve is C in hex. So one ninety-eight is C six."
- SHOW: «twelve» row 1 types "= 12"; «six» "r 6"; «C» a small HexTable chip "12 = c" (the column from the hex scene);
  «six#2→res198» the row's result "c6" (mono 30) with a Burst.

b4 SAY: "Your turn: fifty-one in hex. How many sixteens fit in it, and what's left over?"
- R1 (round 1): (teacher: no "before I do" promise when pauses are off; decision: no silent hold) «hex» now comes before «sixteens».
- SHOW: «fifty-one→fiftyone» row 2 glows; «sixteens» its "= ?" and "r ?" pulse; «hex» its result shows "??" (amber).
  (G3; answered in b5.)

b5 SAY: "Three sixteens make forty-eight, and three are left over: three three. If you went for the sixteens first and then the remainder, that's the method. One hundred is six sixteens, ninety-six, plus four: six four. And ten is no sixteens, plus ten, which is A: zero A."
- SHOW: «forty-eight» row 2 "= 3" with "3 × 16 = 48" (19 / 600 sub); «left» "r 3"; «three#4→r33» "33" (mono 30) ✓;
  «remainder» "r 3" glows; «method» a small Burst on "33"; «hundred» row 3 "= 6", «four» "r 4" → "64"; «ten» row 4 "= 0"
  and «A» "r 10 = a" → «zero→r0a» "0a".

b6 SAY: "Put the four pairs together as two groups of four digits: C six three three, six four zero A. So DNS64 hands the phone six four, F F nine B, double colon, C six three three, colon, six four zero A. It can also be written with the IPv4 address on the end, in dotted decimal."
- SHOW: «pairs» the four results slide together into two HexTiles "c633" "640a" (`n: 2`; desktop (480, 470); phone (270,
  520)); «C» "c633" glows; «six#2→g640a» "640a" glows; «hands» the 128-bit bar fades and the full address starts typing
  in its place "64:ff9b::" (desktop mono 28 at (480, 150); phone mono 24 at (270, 134) — motion M13: v1 put it over the
  ladder heads); «C#2→cpart» "c633"; «A#2→apart» ":640a"; «IPv4» a second line starts "= 64:ff9b::" (desktop (480, 190),
  phone (270, 166), mono 19); «dotted» it completes "198.51.100.10".

b7 SAY: "Now the second helper, NAT64. The phone sends an ordinary IPv6 packet to that address. Its route for the six four, F F nine B prefix leads to the NAT64 gateway, which takes the IPv4 address back out and translates the whole packet from IPv6 to IPv4."
- SHOW: «NAT64» the HexConv panel, the tiles and the two address lines fade, the ladder returns to full, and the second
  dashed head types "NAT64 gateway" (phone "NAT64"); its row 2 is now labelled "AAAA 64:ff9b::c633:640a" (phone the
  label "AAAA" on the arrow and "64:ff9b::c633:640a" in the lane under the ladder, y 506); «packet» row 3 phone → NAT64
  "IPv6 → 64:ff9b::c633:640a" (phone "IPv6 packet"); «route» the arrow pulses; «prefix» "64:ff9b::/96" glows on the
  arrow; «gateway» the gateway head glows; «takes» at the gateway a small tag "→ 198.51.100.10"; «translates» row 4
  NAT64 → WebHost "IPv4 → 198.51.100.10" (phone "IPv4 packet") with an amber "translated" tag between rows 3 and 4.

b8 SAY: "The gateway sends it from its own IPv4 address and keeps a translation entry. Many phones share that one address, told apart by port numbers, the same idea as the NAT gateway in chapter one point three. WebHost's reply comes back as IPv4, and the gateway sends it on to the phone as IPv6. That's job four, done."
- SHOW: «sends» row 4's arrow travels; «own» its sub "from the gateway's IPv4"; «entry» a small table card "phone ↔ port"
  (two rows) at the gateway (motion M13: desktop x 640–900, y 440–500, right of the NAT64 lifeline (x 610) and under row
  6; phone x 300–506, y 520–600, with a leader up to the gateway's lifeline; v3, phone N22: the y-506 lane line
  ("64:ff9b::c633:640a") fades on this cue, since the leader would cross it; b9 already fades it); «port» a second
  phone glyph joins the table with a different port (19 units); «NAT» the card's title types "same idea as 1.3's NAT
  gateway" (no separate callback chip: the top lane is full on desktop); «reply» row 5 WebHost → NAT64 "IPv4 reply";
  «gateway#3→gw3» the entry card's row glows (the lookup); «IPv6→back6» row 6 NAT64 → phone "IPv6 reply" ✓; «job» the
  dock chip "Dana's phone ✓ · NAT64" (phone: it shows in the top lane for this beat) (chime on `job8`).

b9 SAY: "Decoding works the same way, backwards. C six is twelve times sixteen, plus six: one ninety-eight. Three three is fifty-one, six four is a hundred, and zero A is ten. In Lab twenty-four you'll do a few of these on paper, because Packet Tracer can't run NAT64."
- SHOW: «Decoding» the ladder dims to 20%, the entry card and the phone lane line fade; an opaque card opens (desktop x 160–800, y 290–420;
  phone the lane under the ladder, no card needed: lines at y 470 / 500 / 530, below row 6 at y 440 — phone M11) and the
  decode types in three lines (mono 19): «C» "c6 = 12 × 16 + 6"; «ninety-eight» "= 198" (line 1: desktop y 326);
  «fifty-one→d51» line 2 "33 = 51"; «hundred» "· 64 = 100"; «ten» "· 0a = 10" (desktop y 358), then line 3 "→
  198.51.100.10 ✓" (desktop y 390); «twenty-four» a two-line LabStrip "Lab 24 · NAT64 on paper" (desktop the band y 452,
  x 60–900, h 64; phone y 570, h 70, where the tracker row fades); «paper» its title ends "on paper"; «NAT64» its sub
  "Packet Tracer can't run NAT64".

Motion: one main mover per beat (the actors → the DNS rows → the 128-bit bar → the conversion rows → the pairs → the NAT
rows → the decode lines). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s gate.
Phone: four actors 136 apart with 19-unit two-line heads; ladder labels ≤ 13 characters on the arrows, longer text in
the lane under the ladder (y 490–600); HexConv rows "198 ÷ 16 = 12 r 6 → c6" (22 characters at 21 ≈ 259 units) with the
result at mono 28 end-anchored at x 500.
### 23 · which-tool — Which tool fits? (`which-tool`, new; FeatureTracker, RowTable)
Set from frame 1: the FeatureTracker's three filled slots (Dual stack · Tunneling · NAT64) moved down from the top lane
into a header row (`layout: 'header'`: desktop y 110, three pills at x 200 / 480 / 760; phone `pLayout: 'stack'` at y 90
/ 120 / 150), and a situation list area below (desktop rows at y 190 / 260 / 330 / 400, situation text x 60–600 left,
the answer pill at x 760; phone rows at y 210 / 300 / 390 / 480, the situation on two lines and the answer pill under it
right-aligned at x 500).

b0 SAY: "So which tool fits? A network adding IPv6 while everything keeps working over IPv4: dual stack. Two IPv6 sites joined by an IPv4-only link: tunneling. IPv6-only clients that must reach IPv4-only servers: NAT64, with DNS64."
- SHOW: «fits» the header pills brighten; «adding» row 1 types "adding IPv6, IPv4 keeps working"; «dual» the "dual stack"
  pill copies down into row 1's answer slot; «sites» row 2 "two IPv6 sites, IPv4-only link"; «tunneling» answer
  "tunneling"; «clients» row 3 "IPv6-only clients → IPv4-only servers"; «NAT64» answer "NAT64 + DNS64".

b1 SAY: "And if the real problem is not enough IPv4 addresses for every device? Then IPv6, with NAT64 for the places that are still IPv4-only. Dual stack can't be the answer there, because it still needs IPv4 everywhere."
- SHOW: «enough» row 4 "not enough IPv4 addresses"; «IPv6» answer "IPv6 + NAT64"; «Dual» a ghost "dual stack" slides
  toward row 4 and gets a neutral ✕; «everywhere» its tag "still needs IPv4".

b2 PIN exam SAY: "On the exam: dual stack runs both. Tunneling carries IPv6 inside IPv4, and six-in-four is protocol forty-one. And NAT64 with DNS64 translates, using the six four, F F nine B prefix."

Motion: one row at a time. Longest run with nothing new: 11 spoken words ≈ 3.8 s at 175 wpm (4.4 s at 150), under the 6 s gate.
Phone: situations ≤ 2 lines of ≤ 24 characters; answers as pills (19 units).
### 24 · final — Dana's whiteboard, done (`wrap-final`, new; Whiteboard WB_DECK_18B, LookAlikes)
Set from frame 1: the Whiteboard (np-1-5, deck WB_DECK_18B) with four cards, each showing its job (no answers yet).

b0 SAY: "Back to Dana's whiteboard. Two customers on one range: separate VNIs. Riverside's moving servers: one layer two segment, stretched by the VTEPs, across racks and across the DCI."
- SHOW: «whiteboard» the board brightens; «VNIs» card 1 answer "VNI 10001 / 10002" / "same range, apart" types, ✓;
  «segment» card 2 answer "segment stretched"; «DCI» "VTEPs + DCI" ✓.

b1 SAY: "The clinic's new block: two zero zero one, D B eight, one zero, double colon, slash forty-eight. You can read it now: three groups from the provider, and the fourth group is the clinic's, sixty-five thousand slash sixty-fours to plan. And the phone: DNS64 builds the address, and NAT64 translates. All four, done."
- R1 (round 1): «forty-eight→fortyeight1» the block's "/48" types; «read» the block "2001:db8:10::/48" types on card 3; «fourth» its fourth group is bracketed "the clinic's" (teacher MUST: the open's "you'll read it" promise paid off; fix-e E14).
- SHOW: «block» card 3 glows; «sixty-five» its answer "65,536 /64s" / "/64 per LAN" ✓; «phone» card 4 answer "DNS64 +
  NAT64" / "64:ff9b::c633:640a" ✓; «done» all four ✓ pulse (chime on `done1`).

b2 SAY: "Four look-alikes to keep apart. VLAN, a twelve-bit ID inside one network, versus VXLAN, a twenty-four-bit ID across routed ones. Link-local, always there, versus APIPA, a failure. One double colon, never two. And dual stack runs both, tunneling wraps, and NAT64 translates."
- SHOW: «look-alikes→la» the board fades to 0 IN PLACE on both layouts (phone M6 and the editor brief: v1 shrank the
  board, and with it every card's text; its job is done, all four ✓ in b1) and np-1-7 LookAlikes draws on the cleared
  frame (motion M22: v1's `lines` at x 640 ran past the right edge and had a three-term "pair"):
  - Desktop `layout: 'lines'`, `x: 160`, `y: 110` (heading "Four look-alikes" at (160, 110), 20 / 900), `pitch: 92`:
    rows at y 150 / 242 / 334 / 426, term a at x 196, "↔ b" at x 230 on the line under it (≤ 60 characters ≈ 640 units
    from x 230 → ≤ 870). Pairs: a "VLAN · 12 bits, inside one network" | b "VXLAN · 24 bits, across routed networks";
    a "Link-local fe80:: · always there" | b "APIPA 169.254 · DHCP failed"; a "One :: per address" | b "never two"; a "Dual
    stack runs both" | b "tunneling wraps · NAT64 translates" (pair 4's b types in two halves: the first on "wraps", the
    rest on "translates").
  - Phone `layout: 'cards'` (four cards 492 × 96 at x 24, y 100 / 228 / 356 / 484; title "a ↔ b" 19 / 800, sub ≤ 40
    characters): "VLAN 12 bits ↔ VXLAN 24 bits" / "one network · across routed ones"; "fe80:: always there ↔ 169.254
    APIPA" / "link-local is normal · APIPA = failed"; "one :: ↔ never two" / "one run of zero groups per address"; "dual
    stack ↔ tunnel · NAT64" / "runs both · wraps · translates".
  - Cues (both layouts): «VLAN» pair 1 a; «VXLAN» pair 1 b; «Link-local→ll» pair 2 a; «APIPA» pair 2 b; «double» pair 3
    a; «two» pair 3 b; «dual» pair 4 a; «wraps» pair 4 b (first half; phone "tunnel"); «translates» pair 4 b completes
    (phone "· NAT64" and the sub).

Motion: one main mover per beat (each card's answer, then each pair). Longest run with nothing new: 9 spoken words ≈ 3.1 s at 175 wpm (3.6 s at 150), under the 6 s
gate.
Phone: the board in its 1.6 phone geometry (cards 234 × 136, answer lines ≤ 19 characters) for b0–b1; in b2 it fades
and the four look-alike cards fill the frame (y 100–580) at full size.
### 25 · next — The map, complete (`part-map` closing)
visual: as `map`, current 1, doneCues ['d1', 'd2', 'd3', 'd4'] (item order), brightenCues { software0: 0 }, chapterPill {
text: 'Both classes ✓' (round 1, shared S1: v3's 'Chapter 1.8 ✓' declared the chapter done before the quiz), cue: 'ch', at: [690,
420], pAt: [270, 420] } (inside Part 2's card under its four items) and tags [{ text: 'quiz → chapter done', cue:
'quiz0', at: [690, 456], pAt: [270, 456] }].

b0 SAY: "Here's the map one last time. Software running the network. And today: VXLAN, reading IPv6, prefixes and types, and getting from IPv4 to IPv6. That's both classes of chapter one point eight. The quiz finishes it."
- R1 (round 1): «quiz» a tag "quiz → chapter done" types under the pill (teacher MUST: the chapter isn't done before the quiz).
- SHOW: «map→here» the cards; «Software» Part 1's card brightens; ticks on «VXLAN→d1», «reading→d2», «prefixes→d3»,
  «getting→d4»; «eight→ch» the "Both classes ✓" pill (round 1, shared S1; sfx chime on `ch`).

Motion: one card or tick per cue. Longest run with nothing new: 8 spoken words ≈ 2.7 s at 175 wpm (3.2 s at 150), under the 6 s gate.
Phone: Part 2's card on top with its four ticks; Part 1's compact card brightens; the pill at (270, 520).

### 26 · homework — Homework (`class-plan` homework)
rowCues: ['p', 'l23', 'l24', 'l25', 'quiz', 'next']; previewRows: true; pagesDesc (round 1, shared S2: each reading on the
evening whose lab uses it) [['Evening 1 · p4 VXLAN · p9 IPv6', 'p'], ['try the p9 tool', 'tool0'], ['Evening 2 · p10',
'ten2'], ['Evening 3 · p11 reference', 'eleven3']] (one part per spoken evening; phone: each part should start its own
line, a teach.js change, see Review log); lineCues { l23: { desc: 'd23', opens: 'o23' }, l24: { desc:
'd24', opens: 'o24' }, l25: { desc: 'd25', opens: 'o25' } }; labDesc (this scene's own, ≤ 30 characters, phone S23):
{ 'ch1-8-two-stacks': 'Evening 1 · IPv6 next to IPv4', 'ch1-8-across-the-ipv4-sea': 'Evening 2 · tunnel IPv6',
'ch1-8-golden-config': 'Evening 3 · backups, drift' }; sub: { d: 'Before the next chapter · about 3½ hours over 3
evenings', p: 'About 3½ hours · 3 evenings' }, subCue 'evenings0'; descAppend { l24: { d: [['saves
brightwater-1-8-tunnel.pkt → Lab 25', 'saves3', 1]], p: [] } }; rowPulse { order3: 'l25', ten2: 'p', eleven3: 'p', golden3: 'l25' }; rowGlyphs { l23: [['router',
'r11']], l24: [['swap', 'tunnel2']], l25: [['folder', 'drift3']] } (teach.js keeps a desktop lab row's glyphs LEFT of its
right-hand "opens …" text since chapter 1.6 — motion S19's CHECK, settled from the code); rowDesc { quiz: { d: "Evening 3
· on the chapter's last page", p: ['Evening 3 · last page of the chapter', '80% finishes the chapter'] }, next: { d: 'Routing
Technologies', p: 'Routing technologies' } }; footNote { d: 'Keep …1-8-dualstack.pkt and …1-8-golden.pkt: chapter 2.1's
labs open them', p: ['Keep …1-8-dualstack.pkt and …1-8-golden.pkt:', 'chapter 2.1's labs open them'], cue: 'keep',
glowCue: 'opens' } (phone S23: whole file names a learner recognises; 44 characters ≈ 444 units on the phone's first
line). Six rows: desktop rh 66 (y 116–512); phone 6 × 80 = 480 (y 118–598); the phone footNote at y 616 / 640 under the
last row (CC6, 1.7's labPanel auto-top rule); desktop CC6's rh 62 fallback if the note's baseline lands inside the
margin (CHECK at build).
Evenings (round 1, rebalanced: teacher MUST + beginner + phone): evening 1 = pages 4 + 9 (≈ 25 min) + Lab 23 (45) ≈ 70
min; evening 2 = page 10 (≈ 10) + Lab 24 (50) ≈ 60; evening 3 = page 11 (≈ 10) + Lab 25 (50) + the quiz (≈ 20) ≈ 80;
total ≈ 210 min = "about three and a half hours". Each reading comes on the evening of the lab that uses it.

b0 SAY: "That's today's class. Your homework is about three and a half hours, so spread it over three evenings. Evening one: read page four, on VXLAN, and page nine, on IPv6 addresses. Packet Tracer can't build VXLAN, so page four is your practice for it. Try the address tool on page nine."
- R1 (round 1): «practice» the pages row glows (Packet Tracer can't build VXLAN, so page 4 is the practice).
- SHOW: «class» the rows' frame (all rows at 35%); «homework» the sub pulses; «hours» it types "about 3½ hours";
  «evenings» the sub "about 3½ hours over 3 evenings" (subCue); «four→p» the pages row lights, its description
  "Evening 1 · p4 VXLAN · p9 IPv6"; «nine» the row glows; «tool» "· try the p9 tool".

b1 SAY: "Then Lab twenty-three, Two Stacks, about forty-five minutes, the same evening. It opens the address file Lab twenty saved. You'll turn on IPv6 on R1, watch the PCs build their own addresses with SLAAC, and see NDP doing ARP's job."
- SHOW: «twenty-three→l23» the Lab 23 row; «forty-five→d23» "~45 min · Evening 1 · IPv6 next to IPv4"; «opens→o23»
  "opens brightwater-1-7-addresses.pkt"; «twenty» the row pulses; «R1» a router glyph pops on the row (rowGlyphs, key
  `r11`); «SLAAC» the row's description glows; «NDP» the row pulses.

b2 SAY: "Evening two: first read page ten, on getting from IPv4 to IPv6. Then Lab twenty-four, Across the IPv4 Sea, about fifty minutes. It opens the summary file from Lab twenty-two. You'll build the tunnel between HQ and South, find protocol forty-one inside it, or forty-seven if you had to use GRE, and work out NAT64 addresses on paper."
- R1 (round 1): «ten» "· Evening 2 · p10" types on the pages row, and it pulses.
- SHOW: «twenty-four→l24» the Lab 24 row; «fifty→d24» "~50 min · Evening 2 · tunnel IPv6"; «opens→o24» "opens
  brightwater-1-7-summary.pkt"; «twenty-two» the row pulses; «tunnel» a swap glyph pops on the row (rowGlyphs, key
  `tunnel2`); «forty-one» the row pulses; «forty-seven» the row pulses again (SME S7 / phone S24: the lab's GRE
  option; v3, teacher N2: "if you had to use GRE", since Packet Tracer doesn't fall back by itself); «GRE» the row's "~50 min" text glows; «paper» the row's description glows.

b3 SAY: "Evening three: page eleven, the chapter's quick reference, then Lab twenty-five, The Golden Config, about fifty minutes. It opens the tunnel file that Lab twenty-four saves, so keep them in order."
- R1 (round 1): «eleven» "· Evening 3 · p11 reference" types on the pages row, and it pulses.
- SHOW: «twenty-five→l25» the Lab 25 row; «fifty→d25» "~50 min · Evening 3 · backups, drift"; «opens→o25» "opens
  brightwater-1-8-tunnel.pkt"; «saves→saves3» (desktop) under Lab 24's right-hand text "saves
  brightwater-1-8-tunnel.pkt → Lab 25" types (descAppend line 1); «order» the Lab 25 row pulses (rowPulse).

b4 SAY: "It's last class's drift checks and saved versions, done by hand, and it saves the golden file that chapter two point one starts from. Then take the chapter quiz, on the chapter's last page."
- SHOW: (round 1: split from b3; Lab 25's golden file is what chapter 2.1 starts from, and the quiz is on the last page)
  «golden→golden3» the Lab 25 row pulses; «drift→drift3» a
  `folder` glyph pops on the row (rowGlyphs, key `drift3`: the glyph Part 1's plan scene gave Lab 25); «versions→versions3» the
  row's description glows; «hand→hand3» the row glows; «quiz→quiz» the quiz row lights with "Evening 3 · on the chapter's last
  page".

b5 SAY: "Keep the files these labs save: chapter two point one's labs open two of them. Score eighty percent, and chapter one point eight is done, and with it, all of domain one. Next class is chapter two point one: routing technologies. I'll see you there."
- SHOW: «Keep→keep» the footNote types; «open→opens» it glows; «eighty→eighty4» the quiz row's "80% finishes the chapter" pulses;
  «done→done4» the quiz row's ✓ slot pulses; «domain→domain4» the quiz row glows; «Next→next» the "Next class: chapter 2.1" row;
  «routing→routing4» its description types "Routing Technologies"; «there→there4» the row glows once.

Motion: one main mover per beat (one row and its lines at a time). Longest run with nothing new: 10 spoken words ≈ 3.4 s at 175 wpm (4.0 s at 150), under the 6 s
gate.
Phone: rows 80 tall (y 118–598); lab rows two lines ("~45 min · Evening 1 · IPv6 next to IPv4" 39 characters ≈ 394 units
/ "opens brightwater-1-7-addresses.pkt", ≤ 35 characters ≈ 373 units); the pages description on two lines; the footNote
under the last row (CC6).
---

## Class plan rows
Learning path (shared decision; identical to the block in Part 1's file, reconciliation decision 4; both files use the
`[from, to]` pair form): video 1 → pages 1–3 + 5–8 (reading only, no lab) → **video 2** → pages 4 + 9–11 → Labs 23, 24, 25 (number order)
→ quiz. All rows come from `classPlan()`.
```
'1.8': [
  { kind: 'video', part: 1 },
  { kind: 'pages', from: 1, to: 3, also: [[5, 8]] },
  { kind: 'video', part: 2 },
  { kind: 'pages', from: 4, to: 4, also: [[9, 11]] },
  { kind: 'labs', ids: ['ch1-8-two-stacks', 'ch1-8-across-the-ipv4-sea', 'ch1-8-golden-config'] },
  { kind: 'quiz' },
],
```
Part 1's **CC1** (this draft's CC-A merged with Part 1's pairs) prints a pair as a range and collapses consecutive
single pages too: "Read pages 1–3 + 5–8" and "Read pages 4 + 9–11". `pagesStepLast` stays the highest page (8 and 11).
- **Intro (plan):** one done-summary row "✓ Part 1 · pages 1–3 + 5–8" (40 / phone 52) → today's video "Class: video part
  2" (54 / 64) → "Read pages 4 + 9–11" (54 / 64; description "VXLAN, then IPv6 + the quick reference", phone two lines
  "p4 VXLAN" / "p9–11 IPv6 + quick reference") → Lab 23 → Lab 24 → Lab 25 (54 / 80 each: "~45 min · Add IPv6 next to
  IPv4" + "opens brightwater-1-7-addresses.pkt"; "~50 min · Tunnel IPv6 over IPv4" + "opens brightwater-1-7-summary.pkt";
  "~50 min · Backups, drift, versions" + "opens brightwater-1-8-tunnel.pkt") → "Chapter quiz" (54 / 64; "80% finishes the
  chapter" on «eighty»). No laterSummary (nothing comes after this part's block). Desktop 364 ≤ 396; phone 484 ≤ 522.
  No chain arrows (Lab 23 → 24 is not a file chain; only 24 → 25 is, and plan b2 says "so do them in order").
- **Homework (homework):** pages 4 + 9–11 (pagesDesc "Evening 1 · p4 VXLAN · p9–10 IPv6 · p11 reference · try the p9
  tool"; **evening 1**, ≈ 45 min, plus the page-9 tool) → Lab 23 (~45 min, evening 1, opens brightwater-1-7-addresses.pkt,
  saves brightwater-1-8-dualstack.pkt, which chapter 2.1's Lab 27 opens) → Lab 24 (~50 min, **evening 2**, opens
  brightwater-1-7-summary.pkt, saves brightwater-1-8-tunnel.pkt, which Lab 25 opens) → Lab 25 (~50 min, **evening 3**,
  opens brightwater-1-8-tunnel.pkt, saves brightwater-1-8-golden.pkt, which chapter 2.1's Lab 26 opens) → quiz
  ("Evening 3 · covers every page", 80%) → **Next class: chapter 2.1 "Routing Technologies"**. Sub "Before the next
  chapter · about 3½ hours over 3 evenings" (phone "About 3½ hours · 3 evenings"). Evening 1 ≈ 90 min, evening 2 ≈ 50,
  evening 3 ≈ 70; total ≈ 210 min. Lab-number order; every lab after the pages it needs (all pages on evening 1). v2
  (phone S23): the homework scene's own labDesc puts each lab's evening on its row ("Evening 1 · IPv6 next to IPv4",
  "Evening 2 · tunnel IPv6", "Evening 3 · backups, drift"); the footNote names the whole files ("Keep
  …1-8-dualstack.pkt and …1-8-golden.pkt: chapter 2.1's labs open them"); homework b2 says Lab 24 may show protocol
  forty-seven ("if you had to use GRE", v3).
- **Lab pointers inside class** (short; the lab explains its own output): Lab 19 at vxlan-walk b5 (ECMP callback); Lab 23
  at types b1 (R1's FE80:: appears by itself), no-broadcast b3 (step 5, NDP in Simulation), slaac b3 (PCs build EUI-64
  addresses), dual-stack b2 (the clinic after the lab); Lab 24 at tunnel b2 (building the tunnel), b3 (the GRE option if PT won't accept six-in-four, v3) and b4 (the MTU numbers: "fourteen eighty, or fourteen seventy-six with GRE"), nat64 b9 (NAT64 on paper). Lab 25 is named only in the plan and the homework (its ideas are Part 1's).
- labDesc (≤ 30 characters): Lab 23 "Add IPv6 next to IPv4" · Lab 24 "Tunnel IPv6 over IPv4" · Lab 25 "Backups, drift,
  versions".

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** vxlan-walk b3 → b4: "Which addresses does the spine actually look at to route it? Think about which header is
  on the outside." → "The VTEPs' addresses… If you went to the outside first, that's exactly how a router reads a
  packet." (check vxlan 1's idea; the series plan's predict; unchanged in v2)
- **G2** expand b0 → b1: "How many zero groups is that double colon hiding? Count what's written first." → "Three… If you
  counted first, that's the whole trick." (quiz Q23)
- **G3** nat64 b4 → b5: "Your turn: fifty-one. How many sixteens fit in it, and what's left over? Say it in hex before I
  do." → "Three sixteens make forty-eight, and three are left over: three three. If you went for the sixteens first and
  then the remainder, that's the method." (check ipv6-transition 2; Lab 24 step 6)
- Three praise lines, each naming a different method (outside-first, count-first, sixteens-then-remainder).
- Check-ins before big steps: vxlan-wrap b0 ("Here's the idea before the details"), vxlan-walk b0 ("Let's follow one
  frame"), headers b0 ("from the outside in"), shorten b6 ("Let's do one together, the way the exam asks"), eui64 b0
  ("step by step"), nat64 b2 ("So let's convert it, one octet at a time"). Half-time line: prefixes b0 (52%).
- Teacher voice, first person to one learner: open b4 ("you'll read it as easily as an IPv4 address"), hex b0 ("Here's
  the part people mix up"), shorten b1 ("Here's the trap"), eui64 b2 ("the one people forget"), homework b4 ("I'll see
  you there"). Mix-ups and wrong instincts named FIRST: hex b0 (hex is not a new kind of number), hex b5 (never read
  "11" as eleven), shorten b1 (only LEADING zeros), shorten b3 (only one ::), expand b3 (where the A lands), prefixes b0
  (the prefix length is decimal), types b2 (link-local is not APIPA), types b6 (the type comes from the START),
  no-broadcast b2 (the solicited-node group is NOT the all-nodes group, v2), tunnel b3 (six-in-four vs GRE), tenants
  b3 (VLAN vs VXLAN), dual-stack b4 (dual stack doesn't fix the shortage), which-tool b1 (not enough IPv4 → not dual
  stack), eui64 b2 (the forgotten flip).
- What to memorize, with an aid: the three exam pins (dci b8, types b7, which-tool b2), "four bits a digit" (hex b2),
  the counting trick for :: (expand b1), "ff:fe in the middle is the giveaway" (eui64 b8), "every wrapper costs space"
  (headers b5 → tunnel b4). What can wait, said aloud: BGP EVPN ("Here's that name I promised… Recognize the name; its
  details aren't on this exam", dci b4, promised in vxlan-walk b1), the retired automatic tunnels ("mostly retired",
  tunnel b3), the exact 16,777,216 ("over sixteen million"), why EUI-64 flips its bit ("Don't worry about why", eui64
  b2).
- Rhetorical questions answered in the same beat (not guesses): open b5 ("How can they talk at all?" → answered by the
  plan of the video), vxlan-wrap b2 ("So how does the overlay cross a routed network? It wraps."), shorten b3 ("Why only
  once?"), slaac b0, slaac b4 ("And the gateway?"), which-tool b0–b1.

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz; numbers checked with ipaddress)
1. What does VXLAN carry inside its UDP packets, and on which port? → a whole Ethernet frame, UDP 4789 (rewatch:
   vxlan-wrap).
2. Shorten 2001:0db8:0000:0010:0000:0000:0000:0001. → 2001:db8:0:10::1 (rewatch: shorten).
3. How many /64 networks fit in a /60? → 16 (rewatch: prefixes).
4. A MAC address starts with 0a. With EUI-64, what does that first byte become? → 08 (rewatch: eui64).
5. Your phones get only IPv6, and a partner's server has only IPv4. Which tools let them talk? → DNS64 with NAT64
   (rewatch: nat64).

## Lessons applied (docs/video-review-panel.md through Chapter 1.7, and the 1.3–1.7 plan Review logs)
| Finding | How this plan handles it |
|---|---|
| A count never worked out on screen (1.6 blocked links) | Every number is built on its words: 2¹² = 4,096 − 2 = 4,094; 2²⁴ = 16,777,216; 14 + 20 + 8 + 8 = 50 as a byte ruler; 1500 + 50 = 1550 against the limit; 2³² and the five doublings; 8 − 5 = 3; 2¹⁶ = 65,536; /56 → 2⁸ = 256; 198 = 12 × 16 + 6 row by row; 1500 − 20 = 1480, − 4 = 1476 |
| Pictures that turned back into text (1.5) | Every comparison is a picture: VLAN tag vs VNI as 12 cells growing to 24; the wrapper as blocks that enter and peel; the MTU as a bar with an overflow; types as ranges on a to-scale ruler of the first group, with a zoom inset; NDP as a narrow ring vs a broadcast ring; the shipping container drawn; NAT64 as a message ladder |
| A payoff delivered as a typed card (1.4) | Job 4's payoff is the ladder completing round trip (rows 3–6) with the address the learner just built; jobs 1–3 tick on the drawings that solve them (VNI frames delivered only to A, the VM crossing the DCI, the plan rows) |
| A picture that contradicts the narration (1.4) | The spine's view (vxlan-walk b4) shows only the outer addresses; the 6in4 row shows IPv4 OUTSIDE IPv6 (never parallel tubes); the hidden-zeros bracket sits AFTER the A's group only when the A is placed; North stays dimmed in the tunnel scene (not part of the HQ–South tunnel) |
| A story chip that invites the wrong answer (1.4) | One dock chip at a time and none from headers or types to tunnel; card 4 (NAT64) appears only in nat64, after dual stack and tunneling are shown not to fit it |
| Analogies as text tables | The container analogy is drawn on its words (car, container with its number, truck/ship, cranes) and where it breaks is drawn (the frame bar growing by 50) |
| Labels on borders, chips over labels | Named lanes per scene (dock lane, step lane, LabStrip band, the fabric's label lane under the racks, the ruler's lane with leaders for fe80::/10's 29-unit phone segment) |
| Red for success (1.5) | Red is listed exhaustively (three faults); success is ✓, change is amber, wrong-by-design is the neutral ✕ |
| A number written two ways on one screen (1.5) | 16,777,216 shown once with "≈ 16 million"; the NAT64 address in hex with the dotted form as ONE second line, said as "also written"; 4,094 never shown beside 4,096 without the "− 2" between them |
| A word with two meanings (1.5 "lanes") | "Wrapper" = the added headers (VXLAN, 6in4); "tunnel" = 6in4/GRE only (a VTEP is named "tunnel endpoint" once, as its acronym says); "overlay"/"underlay" defined once (vxlan-wrap b1); "group" always = a 16-bit hextet (multicast "group" is always "multicast group") |
| Terms used before they're taught (1.3) | VTEP (vxlan-wrap b4), VNI (b5), DCI (dci b0), hex (hex b0), link-local (types b1), NDP (no-broadcast b1), SLAAC (slaac b0), EUI-64 (slaac b3, worked in eui64), dual stack / tunneling / NAT64 (each in its scene); "layer 2 encapsulation" named on its picture (vxlan-wrap b2) |
| Forward reference left hanging | open b6's four jobs tick in their scenes and again in final; "every wrapper costs space" (headers b5) is paid off in tunnel b4; "you'll see in a moment that hosts need all sixty-four bits" (prefixes b6) is paid off two scenes later (slaac b2) |
| No praise after think-moments / no half-time point (1.3) | G1–G3 each praise a different method; half-time at prefixes b0 (52%) |
| Lab detail delivered in class (1.3) | Only what the idea needs: R1's FE80:: appearing, PT's EUI-64, NDP in Simulation, the tunnel's IPv4 ends, the MTU numbers, NAT64 on paper. Not taught: `ipv6 unicast-routing`, `tunnel mode ipv6ip`, the GRE fallback mechanics, PT's capital letters |
| A long homework not split into evenings (1.4) | About 3½ hours over three evenings, lab-number order, each lab after the pages it needs |
| Title card reusing a lab's name (1.4) | "New Wrappers, New Addresses"; labs are "Two Stacks", "Across the IPv4 Sea", "The Golden Config" |
| Stale state between examples (1.7 Part 3's main bug) | Reset table in For the build 6: every reused HexTiles (incl. eui64's byte tiles) / BitCells / result lane clears on the cue that starts the next example (shorten b4 «example», b6 «together»; expand b4 «Counting»; eui64 b6 «second»; nat64 b7 «NAT64») |
| Exam traps worded loosely (1.7) | "only leading zeros" (with "never just one, never zero zero one"); "only once" with the longer / first rule; "the type comes from the START of the address"; "dual stack still needs an IPv4 address on every device"; "over sixteen million" vs the quiz's "about 16 million"; "a 1500-byte packet plus 50 = 1550" (the outer IP packet, exact) |
| Phone: spoken number split across subtitles; superscripts at half size (1.7) | The real `phraseChunks` run on every SAY (v2 re-run): 0 chunks over budget (longest phone 72), 0 powers / addresses / hex runs split; the one rule that needed a superscript exponent ("2 to the (64 − prefix)") is written out, not superscripted; 2³², 2¹², 2²⁴, 2¹⁶, 2⁸, 10³⁸ use the shared `supSpans` |
| Class framing (1.7: recap chips, the real rows) | The map recalls Part 1 with three chips; the intro shows the real seven rows; the homework names each lab's number, name, time, file and the file it saves |
| A fix that fills a blank frame must still follow "nothing before its word" (1.7 round 2) | Sets that show empty slots (dashed tiles, dashed lab rows) are the scene's set from frame 1 and say nothing; no placeholder carries text before its word |
| Text typed on a beat's last word never finishes (1.7 round 2) | Convention: an event on a beat's last spoken word shows its text whole (a pop, no typing). 68 cues fall on a last word (listed by scratchpad l18/p2/lastword.py; e.g. slaac b0 «autoconfiguration», eui64 b8 «MAC», nat64 b9 «NAT64»); every one of them pops whole (v2: 63 after the rewrites, re-listed by the same script) |
| Text shrunk to fit a phone (1.8 plan review, phone M6) | Nothing that holds text is scaled: vxlan-wrap's fabric fades in place under the wrap stack, final's board fades before the look-alike cards, no-broadcast uses the small 'mini' map instead of sliding a big one, nat64's ladder fades to 0 under HexConv, tunnel's packet rows are drawn full-size in a card |
| Shared homes that collide (1.8 plan review, motion M2–M5) | The FeatureTracker moved to the desktop top lane (R1); LabStrips use the code's band (y 452 / 576) with every exception written into its beat; LanMap is 'mini' where 'full' didn't fit and loses WebHost where WebHost would have been wrong; the header-fields ruler gets per-group cues (CC9) |
| A promise or a move left hanging (1.8 plan review, teacher M4 / S10) | The VM that moves in vxlan-why (VM-B) is the one vxlan-walk delivers to and closes ("still answers at its old address"); "How it learned that, I'll name in a few minutes" (vxlan-walk b1) is paid in dci b4 ("Here's that name I promised") |

## Motion plan check (counted, not estimated)
Method: scratchpad l18/p2/p2check.py (the 1.6 plancheck.py with this part's default cue key, word + beat) run on this
file: every cue word found in its beat's SAY at the stated occurrence, duplicate keys per scene, cue order, and the
longest run of spoken words with no new event across each scene (beat tails joined to the next beat's head, pins
excluded, a scene's set counting as its first event). Target: **≤ 11 spoken words between new on-screen events**
(≈ 3.8 s at 175 wpm, ≈ 4.4 s at 150; under the 6 s stillness gate). **Result (v2): every cue word found, 0 duplicate
keys, 0 out-of-order cues, longest run ≤ 11 words in every scene; 5,772 words, 149 beats, 26 scenes. v3 re-run
(confirmation round): the same, 5,772 words (the changed lines net to 0); eui64 b2's new line got its own cue («flip#2→flip2»), and the
real phraseChunks still gives 0 over budget, 0 splits, longest phone chunk 72.** (The v2 rewrite
first left seven runs of 12–16 words — vxlan-wrap b0→b1, vxlan-walk b7, headers b4, hex b6, no-broadcast b2, tunnel
b3 / b4→b5, homework b2 — each now has its own event: «links», «segment→seg7», «carry», «always», «multicast» / «F#3→ff»,
«Packet→pt3» / «eighty#2→e80b», «GRE».) Every cue whose word occurs more than once in its beat (103 listed by the script)
was checked by hand against the SHOW line's meaning (v2 re-checked every changed beat: e.g. vxlan-wrap b0 «virtual#2» =
"as a virtual network", not "Virtual Extensible"; eui64 b2 «byte#2» = "Our first byte"; nat64 b2 «ninety-six» = "slash
ninety-six"; prefixes b4 «F» = "A B F F"); in v1 about twenty were moved to the right occurrence (e.g. open b1 «A#2» = "A and B", not the article; map b0 «last#2» =
"Last class"; vxlan-walk b0 / tenants b1 «frame#2»; prefixes b4 «A#4» = "A B zero zero"; types b4 «one#3» = "one
twenty-seven"; eui64 b4 «six#2» = "E six"; nat64 b6 «C#2» / «A#2» = the second reading).

| scene | longest run (words) | scene | longest run (words) |
|---|---|---|---|
| open | 11 | prefixes | 11 |
| title | 5 | types | 11 |
| map | 11 | no-broadcast | 9 |
| plan | 11 | slaac | 11 |
| vxlan-why | 11 | eui64 | 11 |
| vxlan-wrap | 11 | dual-stack | 10 |
| vxlan-walk | 11 | tunnel | 11 |
| headers | 10 | nat64 | 10 |
| tenants | 10 | which-tool | 11 |
| dci | 10 | final | 9 |
| ipv6-why | 10 | next | 8 |
| hex | 10 | homework | 10 |
| shorten | 11 | | |
| expand | 11 | | |

Continuous motion that also covers runs (not counted, not relied on): the Fabric's flow trains (vxlan-walk b5), the
hex counter (hex b0), the 0/1 flicker (hex b0), the cycling fourth group (prefixes b3), the random interface ID flicker
(slaac b3), the travelling chips, the class-plan moving bar. One main mover per beat; every transition dissolves; no
camera moves.

## Pronunciation watch-list (this part's words in context; the chapter list and the hex rule are in Part 1's file)
Phonemize every entry IN ITS SENTENCE before recording (generate.py's Tokenizer); add SPOKEN fixes only where the
reading is wrong. Subtitles keep the SAY form.
- **Hex letters (new, the biggest risk):** a capital letter A–F inside a hex run. "A" as a digit ("A, colon zero",
  "zero zero zero A", "one A", "A six", "A four", "A B zero zero", "which is A: zero A") → SPOKEN "eh" (the 1.5 rule:
  a bare A reads as the article "uh"); "B" → "bee"; "C" → "see" (check "C six" isn't "sixes"); "D B eight" → "dee bee
  eight" (check it isn't "deb eight"); "E" → "ee" ("E six", "three E"); "F" → "eff"; "F F" (check it isn't "double F"
  or "ff"); "F E eight zero"; "six four, F F nine B". Rule proposal: `\b([A-F])\b` (case-sensitive) inside a run of
  number words/letters → its letter name, checked per sentence.
- **Hex numbers read digit by digit:** "two zero zero one" (check it isn't "two thousand one"), "zero zero one zero", "one
  one" (never "eleven"), "colon colon one", "double colon", "slash ninety-six", "six four zero A".
- **Acronyms:** VXLAN → "V X lan" (check; the common reading), VTEP / VTEPs / VTEPs' → "vee-tep(s)", VNI → "V N I", DCI
  → "D C I", BGP EVPN → "B G P, E V P N", UDP → "U D P", MTU → "M T U", ICMPv6 → "I C M P version six" (the existing
  IPv6 rule "I P version six" must not turn it into "I C M P I P…"), NDP → "N D P", SLAAC → "slack", DHCPv6 → "D H C P
  version six", EUI-64 → "E U I sixty-four", NAT64 → "nat sixty-four", DNS64 → "D N S sixty-four", GRE (existing), WAN
  → "wan", HQ → "H Q" (1.6), ISATAP → "eye-sa-tap", Teredo → "teh-ray-doh", RFC1918 (existing), CGNAT not spoken
  ("carrier-grade NAT"), ACL not spoken ("access lists"), "VMs" (vxlan-wrap b4, v2) → "V M's".
- **Letter names:** "VM-A" / "VM-A's" → "V M eh"; "VM-B" / "VM-B's" → "V M bee"; "VM's" → "V M's"; "customer A" /
  "customer A's" / "Customer A" → "customer eh"; "A and B" (open b1) → "eh and bee"; "an A record" → "an eh record";
  "quad-A" → "quad eh".
- **Names:** Leaf1 / Leaf4 → "leaf one" / "leaf four"; Riverside, WebHost → "web host", FrontDesk → "front desk",
  ExamRoom → "exam room", Records', R1, R1's, Dana, Dana's, Brightwater's.
- **Numbers:** "fifty ten" (VNI 5010), "ten thousand one / two", "forty-seven eighty-nine", "four thousand ninety-four /
  ninety-six", "two to the twelfth / twenty-fourth / thirty-second / sixteenth / eighth", "three point four times ten
  to the thirty-eighth", "four point three billion", "nineteen eighties", "twenty eleven", "fifteen fifty", "fourteen
  eighty", "fourteen seventy-six", "one ninety-eight dot fifty-one dot one hundred dot ten", "ten dot two fifty-five
  dot zero dot four", "one seventy-two dot sixteen dot two dot one", "sixty-five thousand, five hundred thirty-six",
  "protocol forty-one / forty-seven", "three and a half hours".
- **Words:** Extensible, encapsulation, hypervisor, virtualization, interconnect, unicast, multicast, anycast,
  hexadecimal, autoconfiguration, stateless, solicitation, advertisement, Neighbor, "maximum transmission unit"
  (headers b4, v2), "all-nodes" (no-broadcast b2, v2), "compatibility requirements" (dual-stack b1, v2), "the universal, local bit" (eui64 b2, v3: check it reads as two
  words with a short pause, never "U L" or "U slash L"), "six-in-four"
  (tunnel b3 and the which-tool pin; v2 writes it hyphenated; v3 says it twice in tunnel b3, "the six-in-four command"; "six to four" is no longer
  said anywhere, beginner S1: the two sounded alike — check the hyphenated form isn't read as "six, in, four" with long
  pauses or as a score), IPv4-only, IPv6-only, link-local, one-to-group, look-alikes, quad-A.

## Component changes (specified once in Part 1's "Component changes", CC1–CC8 for both parts; v2 adds CC9–CC10)
This draft's letters stay as aliases; the specs live in Part 1's file only. v2's two new code changes were filed as
shared requests (below) for Part 1 to spec as CC9 and CC10:
- **CC9** · np-1-1 `header-fields` ruler: per-group cues (`groupCues`), the phone two-row wrap (`pWrap`), a short label
  and a `total` text (headers b3; shared request R4; defaults leave 1.1's frames unchanged).
- **CC10** · np-1-7 `LanMap` `addr2`: a second address line per node (dual-stack b1–b4; shared request R5; drawn only
  when given, so 1.7's frames are unchanged).
- **CC-A → CC1** · PATHS `also` pairs + `pagesStepLabel` collapsing consecutive pages ("Read pages 4 + 9–11").
- **CC-B → CC4** · np-1-7 `BlockLine` `tickFmt` (PrefixRuler's hex tick labels; no 1.7 frame changes).
- **CC-C → CC5** · subtitles keep spoken hex groups together (accepted; diffed against every recorded video's subtitles
  at build before it lands).
- **CC-D → CC6** · class-plan homework `footNote` moves under the last row on phones when there are six rows (this
  part's homework).
- **CC-E → CC7** · (optional) np-1-2 `Glyph` kind `phone` for Dana's phone.
- Reused without change: `part-map` (two parts, `recap`, `doneCues`, `chapterPill`), `class-plan` (doneSummary,
  lineCues, labDesc, rowDesc, rowPulse, rowGlyphs, subCues, descAppend, pagesDesc, footNote), Fabric, MsgLadder,
  PacketBar, LabStrip, AddressCard, AddrGrid, BitCells, LookAlikes (`lines` with x / y / pitch, `cards`), Whiteboard
  (`deck`), PlanBar (under MtuBar).

## New components (build risk and what each reuses)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| HexTiles (shared; spec in Part 1's file) | hex, shorten, expand, prefixes, slaac, eui64, nat64 | **High** | the workhorse (v2 adds the byte tiles, `grow`, `newTag`, `pair` and the phone 84 pitch, shared request R3): one row / two rows, leading-zero dim + strike + retype with tile width following the text, the run → "::" collapse, brackets on both layouts (phone: brackets as labels above each row), prefix pill, the row-break split; lint every state on both layouts (the full address, the three shortenings, the expansion, the /48 / interface-ID brackets, n 4 and n 2) before any scene uses it |
| HexTable (Part 2 only, np-1-8d.js) | hex | Medium | 16 columns (desktop) / 4 × 4 grid / 2 × 8 strip (phone), typing per row, column glows, a bracket over the first three bits of two columns |
| VmChip, TenantBox | vxlan-why, vxlan-walk, tenants, dci, open | Low | outlined boxes with Glyph `vm` / server glyphs; an arc travel; a dock form |
| MtuBar | headers, tunnel, dci | Low–medium | a thin wrapper on np-1-7 PlanBar (segs, a limit marker, an inner "room" band); its only new piece is the scale break that slides the limit to 9000 |
| ShipBox | dci | Low–medium | car (StoryGlyph), container, truck, ship, cranes: small new outline art |
| HexConv | nat64 | Low–medium | four rows typing column by column; a one-cell HexTable chip |
| PrefixRuler (PlanBar + CC4) | types | Medium | a 0–ffff ruler with hex ticks, the global segment (105 / 57.5 units: one eighth, computed in code), markers at 0, a zoom inset (`window`) joined by one leader, fe80::/10's 52.5 / 28.75-unit segment labelled in a lane under the inset |
| `wrap-open` | open | Medium | tenants → wall → 32 cells → the block → phone/WebHost → the Whiteboard media-open (as 1.5–1.7) |
| `vxlan-why` / `vxlan-wrap` / `vxlan-walk` | 5–7 | Medium | the Fabric at 2 × 4 with VM chips on rack slots, a hull, an overlay plane, the step lane, VTEP pills in the label lane on phones |
| `vxlan-tenants`, `dci` | 9–10 | Medium | servers on rack slots by tenant (solid vs dashed outlines, never colour alone), RowTable; two sites stacked on phones |
| `ipv6-why`, `hex-digits`, `hex-shorten`, `hex-expand`, `ipv6-prefix` | 11–15 | Medium | AddrGrid 32 → 128; HexTable; HexTiles states; check lists |
| `ipv6-types`, `ipv6-ndp`, `ipv6-slaac` | 16–18 | Medium | PrefixRuler; LanMap 'mini' + MsgLadder (two actors) + the NDP list; LanMap 'mini' + HexTiles + AddressCard compact |
| `eui64` | 19 | **Medium-high** | the slowest scene: byte HexTiles (grow, pair) → BitCells flip → 4-digit HexTiles → the full address, twice, then the a6 line |
| `dual-stack`, `ipv6-tunnel`, `nat64`, `which-tool`, `wrap-final` | 20–24 | Medium | LanMap with `addr2` (CC10); ClinicWan `wan` with a `route: 'link'` tunnel + scene-level islands / tags / labels + WrapBar + MtuBar in an opaque card + FeatureTracker; MsgLadder (4 actors, two heads named on their words) + a 128-bit bar + HexConv; RowTable; Whiteboard, then LookAlikes (`lines` desktop / `cards` phone) |

Suggested build order: CC4, CC9, CC10, then HexTiles and HexTable (frozen after linting every state on both layouts, from
the reconciled spec in Part 1's file, with shared request R3's byte tiles) and MtuBar → np-1-8c.js (open, VXLAN) → np-1-8d.js (ipv6-why … no-broadcast)
→ np-1-8e.js (slaac … final).

## Shared requests to Part 1
**v2 (written to Part 1's editor in scratchpad l18/shared-requests-p2.md; cited in the scenes as "shared request
R<n>"):**
- **R1 · FeatureTracker** — `line: true`: in Part 1's one desktop top-lane home, all three numbered slots on one line,
  end-anchored at (920, 46) (dual-stack b1, tunnel, nat64); phone keeps `pLayout: 'row'` at y 640 and fades under a
  LabStrip (motion M2).
- **R2 · ClinicWan** — drop the site `tag` / `ring` and `tunnels[].ends` / `label` props (tunnel draws them
  scene-level from `clinicGeo`); keep `route: 'link'`, `enc: false`; add a p2p link's `labelAt` (motion M14, phone S16).
- **R3 · HexTiles** — phone row pitch 84 under a bracket label (phone M16); two-digit byte tiles with `grow`, `newTag`
  and `pair` for eui64, replacing MacTiles (phone M21, motion S12).
- **R4 · CC9 header-fields ruler** — `groupCues`, `pWrap`, `total`, the short label "Wrap" (motion M4).
- **R5 · CC10 LanMap `addr2`** (motion M5).
- **R6 · WrapBar** — the vertical form honours `h` and `x` / `y` (vxlan-walk's phone stack; WrapChip dropped).
- **R7 · CC3 wording** — "film" → StoryGlyph `xray` (no code).

**v1.1 (all settled at reconciliation; called R1–R11 in v1.1, renamed Q1–Q11 here so v2's R1–R7 are unambiguous):**
- **Q1 · map items** — adopted: Part 2's items are 'VXLAN', 'Reading IPv6 addresses', 'Prefixes, types and EUI-64',
  'Getting from IPv4 to IPv6' (teaching order) in `CHAPTER_1_8_MAP`; Part 1's next1 b1 now names them in that order.
- **Q2 · recap chips** — settled: 'one controller', 'files + Git', 'SASE = SD-WAN + SSE' on map b0's «controller» /
  «Git» / «SASE».
- **Q3 · HexTiles / HexTable** — HexTiles is in np-1-8.js with this draft's spec plus the props the beats use (Part 1's
  file); HexTable stays Part 2's (Part 1 doesn't use it): "Part-2-only drawings".
- **Q4 · the wrapper bar** — Part 1's `WrapBar` with this part's props added (`payload`, `fresh`, per-block `p` / `peel`
  / `lid`, `bracket.text`, `h`, `bw`, `along`); every PacketBar wrap in this file now names WrapBar. WrapChip stayed Part 2's (dropped in v2).
- **Q5 · hex spoken convention** — in Part 1's chapter watch-list (digit by digit, prefix lengths decimal, never
  "eleven" for hex 11, letter A → "eh").
- **Q6 · scene files** — np-1-8c/d/e.js for Part 2 ("Scenes").
- **Q7 · PATHS + CC-A** — one PATHS block in both files (pair form); CC-A merged into Part 1's CC1.
- **Q8 · alignment C1–C5** — items 7–11 of Part 1's one list ("Chapter text alignment" above).
- **Q9 · "overlay"** — Part 1's sd-wan b1 defines it ("a virtual network running on top of the real links"), so
  vxlan-wrap b1's "You met the word overlay last class, with SD-WAN" holds.
- **Q10 · Lab 25 hand-off** — consistent: Part 1 says "after next class"; this part's plan b2 says "last class's habits
  by hand" and homework b3 now names them ("last class's drift checks and saved versions, done by hand").
- **Q11 · Part 1's "Next class" row** — "Next class: video part 2" with "New wrappers, new addresses" (Part 1
  homework1).
- **New at reconciliation:** the tools slot row is Part 1's FeatureTracker (dual-stack → which-tool); the tunnel scene
  draws its three clinics with ClinicWan; eui64 b0 calls back Part 1's infected laptop by name (its MAC is the same).

## For the build (checks the plan can't settle)
1. **Phone geometry to lint first:** HexTiles' two rows at the 84 pitch with the bracket labels above each row
  (prefixes, slaac; R3) and the strike re-layout (shorten b0); the one-row re-layout threshold (≤ 22 characters, shorten
  b2 / b4); eui64's 8 byte tiles × 46 with the insert gap (x 34–506) and `pair` mid-way (R3), and the full address at
  mono 22 (≈ 422 units); the nat64 ladder's four 136-apart actors with two-line heads and labels ≤ 13 characters, the
  WebHost address end-anchored at 506, and the y 490–600 lane; types' global segment (57.5 units) with its label above
  and the inset (fe80::/10 ≈ 29 units, label under the inset); headers' value "10.255.0.1 → 10.255.0.4" in the 290-unit
  phone value column (≈ 262 at 19 mono, else "10.255.0.1 → .0.4") and the ruler's two rows of 25 (CC9); the homework
  footNote with six rows (CC6); the Fabric's VM chips (70 wide) on 56-wide phone racks; the "Leaf1 · VTEP" + address lines
  under racks 1 and 4 (y 456 / 480, Leaf 4's end-anchored at x 506) with the rack-number labels dropped there
  (vxlan-walk); the tunnel's phone labels beside the HQ–South line and its lower-band legend line; final's four
  look-alike cards; the dual-stack LanMap with `addr2` (CC10).
2. **Subtitle chunks** (checked on the plan, v2): the real `phraseChunks` (scratchpad l17b/pc.mjs, run by
  l18/p2/chunks.mjs, which also flags "two | to the", a phrase ending on "dot" / "colon", and a hex run split between two
  phrases): 0 phrases over budget, longest phone phrase 72 characters, 0 splits. Re-run after any narration change.
3. **Cue check** (l18/p2/p2check.py, default key = word + beat): 0 missing, 0 duplicate keys, 0 out-of-order, ≤ 11 words
  between events (v2 re-run). The lesson file writes every key explicitly.
4. **Desktop Fabric labels:** the VTEP pills beside Leaf 1 (start-anchored x 112) and Leaf 4 (now START-anchored x 806,
  right of its glyph: motion M11) must clear the leaf–spine cables at Fabric's `lS` 0.75; CHECK in the preview tool and
  fall back to the y 494 lane under the racks (as on phones).
5. **Hex letter subtitles vs audio:** SAY writes "D B eight"; the SPOKEN fix may need "dee bee eight". Phonemize "D B
  eight", "F E eight zero", "A B zero zero", "C six", "zero A", "six-in-four" in context first (watch-list).
6. **Reset table (the 1.7 stale-state lesson):** shorten b4 «example» clears the bars and result lanes and retypes all
  eight tiles; shorten b6 «together» clears the tiles, rule and result lanes; expand b4 «Counting» fades the tiles, short
  form and ghosts to 0 before the check list; eui64 b6 «second» clears the byte tiles, BitCells and the result lane;
  nat64 b2 «thirty-two» fades the ladder to 0, b6 «hands» replaces the 128-bit bar, b7 «NAT64» clears HexConv, the tiles
  and the address lines, b9 «Decoding» clears the entry card and the phone lane; tenants b3 «mix-up» fades the fabric
  before the table; dci b5 «picture» fades the sites to 0 before the ShipBox; vxlan-why b5 «second» fades the fabric,
  hull, chip and tags to 0 before the counting. Each new example's first frame shows no value from the last one.
7. **Lab facts the video relies on** (re-check at build time): Lab 23 step 1's FE80:: address appearing by itself, step 2
  "PCs in Packet Tracer use the EUI-64 method" and the FE80:: gateway, step 5's FF02::1:FF… solicitation; Lab 24 step 2's
  tunnel addresses (172.16.2.1 / .2, ffff::1 / ::2) and its GRE hint (step 3: leave out `tunnel mode ipv6ip` if PT
  rejects it), step 4's protocol 41 / 47, step 5's 1480 / 1476, step 6's NAT64 results. v2 says the GRE option aloud in
  tunnel b3–b4 and homework b2 (SME S7); v3 words it as the learner's choice, not an automatic fallback (teacher N2).
8. **Alignment item 7 (was C1: WebHost vs legacy.example) must land with this video:** v2 shows and says only "WebHost"
  in nat64 (b1 "AAAA? WebHost" on both layouts), so the chapter's page 10 has to say WebHost too.
9. **The two-part map on phones:** Part 2's card open on top with four items (70 + 28 + 4 × 36 = 242) and Part 1's
  compact card below cycling three recap chips; the "Chapter 1.8 ✓" pill at (270, 520) inside Part 2's card (next b0).
10. **Narrated pins held still** (motion CHECK): dci b8 (37 words ≈ 13 s), types b7 (37 words) and which-tool b2 (30
  words) are pins whose card text is the narration. Confirm stillscan treats a narrated pin as moving (the subtitle
  strip changes phrase every few seconds); if it doesn't, the card types its text in step with the narration.
11. **Shared requests R1–R7** must be in Part 1's spec (np-1-8.js and CC9 / CC10) before np-1-8c/d/e.js are built; the
  editor's final check compares Part 1's spec with every name this file uses.

## Self-check against the build rules (docs/video-build-standard.md; DRAFT v2, still true at v3 APPROVED)
| Rule | Result |
|---|---|
| Every major idea: what → how → Brightwater example → second example → why | PASS: VXLAN (two problems → wrap/VTEP/VNI → Riverside's racks walked, the moved VM-B closed on screen → the two customers → DCI → why: VM mobility, scale, MTU, exam pin); IPv6 (exhaustion → hex → shortening on the clinic's address → the exam's equal runs → expansion + invalids → /48 plan → types → NDP → SLAAC → EUI-64 on Part 1's laptop's MAC, then on 3c:52:…); compatibility (dual stack on the clinic, tunnel HQ–South, NAT64 for Dana's phone, which-tool) |
| Teacher voice: first person, mix-ups first, memorize vs can wait, check-ins, ≤ 3 guesses answered next beat | PASS (Predicts): 3 guesses, 3 praise lines; 14 mix-ups named; 3 pins + 4 aids; 5 "can wait" lines; 6 check-ins; half-time line (52%); one forward promise paid ("How it learned that, I'll name in a few minutes" → dci b4) |
| Class framing: part-map, class-plan intro, homework with lab number / name / file / time and what's next | PASS: map (current 1, Part 1 ✓ with recap chips), plan (done summary, three labs with files and times, quiz), next (map closing + "Chapter 1.8 ✓"), homework (three evenings, now on the rows; files opened and saved; the GRE fallback; next chapter) |
| Facts match the chapter and labs; Brightwater addresses from the labs | PASS: every number checked by script (93 checks in v2); the documentation block is never called routable (SME M1); deliberate choices V6–V10 and chapter / lab edits 7–11 in Part 1's alignment list |
| Everything said is drawn; nothing before its word; payoffs shown | PASS by construction (every claim has a SHOW event on its word; v2 removed the last early labels: VM-A, the MAC digits, the DNS64 / NAT64 heads, the title's sub on its last word); the four jobs tick on screen; job 2's rack move is closed on screen (vxlan-walk b7); the NAT64 payoff is the completed ladder |
| Sequences finish inside their beat | PASS: arcs ≤ 1.2 s, chips ≤ 1.4 s, retypes ≤ 0.6 s, counters ≤ 2.5 s, all on early words; last-word events pop whole |
| One mover at a time; set from frame 1; no 6 s stillness | PASS: ≤ 11 words between events in every scene (script, v2) |
| Red = fault only; amber = changes; no layer colours | PASS (Conventions list the three red events) |
| Phone first: labels ≥ 19, no 39-character address on one line, no empty half-screens, nothing off the edge, never shrink text | PASS on paper (v2): HexTiles two rows at the 84 pitch under labels; VXLAN headers vertical in the lower band; nothing that holds text is scaled; ladder labels ≤ 13 characters with the long text in a lane; the strings the phone review measured are fixed (nat64's WebHost address, vxlan-why's callback, types' chips, the look-alikes); lint list in For the build 1 |
| Marks ≤ 3, never on animating lists | PASS: no teacher marks planned |
| Cue keys unique per scene; sfx on keys; predicts answered aloud | PASS (script: 0 duplicates; chimes listed by key; G1–G3 answered in the next beat) |
| Homework hand-off: lab rows with time + file, buttons, pointers when the idea is taught | PASS: rows from `classPlan()`; pointers at vxlan-walk b5, types b1, no-broadcast b3, slaac b3, dual-stack b2, tunnel b2 / b3 / b4, nat64 b9; each lab described as it is (Lab 25 = Part 1's habits by hand; Lab 24 may show protocol 47 / MTU 1476) |

## Review log
**DRAFT v1 (2026-12-18).** Written from the chapter (ch-1-8.js pages 4, 9, 10, 11 plus page 1 for WebHost), its practice
file (pretest 5, checks 25, quiz 25; this part's items in the Quiz map), objective 1.8's 22 leaf bullets (six here),
Labs 23–25 (titles, times, start and save files, steps), the series plan's 1.8 section, docs/video-build-standard.md,
docs/video-review-panel.md through Phase 226, and the 1.7 / 1.7b / 1.6 / 1.4 plans for format. Every number checked
with Python `ipaddress` (scratchpad l18/p2/checks.py, 81 PASS). Cue words, keys, order and stillness checked with
l18/p2/p2check.py; subtitle phrases with the real `phraseChunks` (l18/p2/chunks.mjs). Written at the same time as Part
1's plan without contact; the shared items it needs are listed once in "Shared requests to Part 1" (R1–R11). Next:
reconciliation with Part 1, then the five-reviewer plan review (scripts/lesson-review/plan_briefs.py).

**Reconciliation (v1.1, 2026-12-18).** Made one game plan with Part 1 (Part 1's "Reconciliation decisions" 1–9). In this
file: status DRAFT v1.1 (reconciled); the intro says every shared item lives in Part 1's file; **"Chapter text
alignment"** now points at Part 1's ONE list (C1–C5 → items 7–11; C3 re-solved there as one string in Lab 23 step 6's
verify text) and this part's video-only choices are V6–V10 there (V7 is new: the EUI-64 MAC is Part 1's laptop);
**Scenes**: the file split settled (np-1-8c/d/e, ≈ 1,690 / 1,830 / 1,640 words) and the hero-animation column names
the shared components; the **cue-key convention** is cited as the chapter's; the IPv6 SAY rule points at Part 1's hex
rule; **"Shared components"** lists HexTiles, WrapBar, FeatureTracker, ClinicWan and Laptop by name (specs in Part 1's
file) and **"Part-2-only drawings"** gains a file-placement table (MtuBar and WB_DECK_18B exported from np-1-8c to
np-1-8e; HexTable from np-1-8d to np-1-8e), HexTable's spec (moved here; `typeP` arrays, `fold`, `layout: 'chip'`) and
WrapChip's; the map's items and recap chips are settled; every PacketBar wrap is now **WrapBar** (vxlan-wrap Set + b2,
dual-stack b0, tunnel b1 / b3 / b5: `payload`, `fresh`, `peel`, `lid`, `bracket.text`, `bw`, `along`); the tools slot
row is Part 1's **FeatureTracker** (dual-stack b1 + Phone, tunnel Set / b0 / b2, nat64 Set / b0 `cross`, which-tool Set
`layout: 'header'`); **tunnel** draws its three clinics with **ClinicWan** `wan` (Part 1's SD-WAN positions instead of
v1's SiteBox triangle; `route: 'link'`, `enc: false`, site `tag` / `ring`, the link's label); the PATHS block uses the
pair form, identical to Part 1's (CC-A = Part 1's CC1); **Component changes** point at Part 1's CC1, CC4–CC7; New
components rows for HexTiles / HexTable / tunnel updated; **"Shared requests to Part 1"** records how R1–R11 were
settled. **Narration touched (SAY):** eui64 b0 (the callback, reconciliation decision 8: "EUI-64, step by step, with a
MAC address you've already met: the infected laptop from the start of last class. Say it's been cleaned up and plugged
into the clinic LAN. Its MAC is …"; new cues «met», «laptop», «class», «cleaned», «LAN», and the six byte cues now
written «zero→m1» … «E→m6»; a laptop slot added to the Set, using the shared Laptop), eui64 b5 ("That's the laptop's
whole address", was FrontDesk's), homework b3 ("It's last class's drift checks and saved versions, done by hand", was
"infrastructure as code", reconciliation decision 4; new cues «drift» (a `folder` row glyph) and «versions»). The EUI-64
numbers are unchanged (00:1b:63:84:45:e6 → 021b:63ff:fe84:45e6 → 2001:db8:10:1:21b:63ff:fe84:45e6, re-checked with
l18/p2/checks.py: 81 PASS). Re-checked: l18/p2/p2check.py 0 problems (5,595 words, 149 beats, longest run ≤ 11 in every
scene; eui64 382 words, homework 208); the real `phraseChunks` (l18/p2/chunks.mjs and l18/p1/chunks.mjs): 0 over budget,
0 hex / address / power splits, longest phone chunk 71. (l18/p1/plancheck.py, which assumes v1 Part 1's word-only key
default, reports 67 "duplicates" here; each is a word repeated in different beats, a distinct key under the chapter's
word + beat convention.)

Next: the five-reviewer plan review (scripts/lesson-review/plan_briefs.py) on both files.

**DRAFT v2 (2026-12-18): all five plan reviews applied** (/tmp/lesson-review/plan-1-8/review-{sme,teacher,beginner,
motion,phone}.md; the editor brief's decisions in scratchpad l18/EDITOR_BRIEF.md). Shared-component needs went to Part
1's editor as requests R1–R7 (scratchpad l18/shared-requests-p2.md; section "Shared requests to Part 1"). Re-checked:
p2check.py 0 problems (every cue found, 0 duplicate keys, 0 out-of-order, longest run ≤ 11 words in every scene),
chunks.mjs 0 over budget / 0 splits (longest phone phrase 72), checks_v2.py 93 PASS. **5,772 words, 26 scenes, 149
beats, ≈ 33 min at 175 wpm** (v1 5,595).

*MUST-FIX, by reviewer (every one that concerns Part 2):*
- **SME M1** (types b0, the documentation block called routable) → b0 SAY "…routable on the internet. Brightwater's
  example block sits in this range too, standing in for a real one."; the marker is a tick at 0x2001 labelled
  "2001:db8:10:: (example)" / phone "2001:db8:: (example)", its "(example)" glowing on «real».
- **SME M5** (global segment drawn twice too wide) → 105 units desktop / 57.5 phone (one eighth, one tick interval),
  every segment computed from its hex range in code; "global · 2000::/3" in the lane above with a leader.
- **Teacher M4** (VM-A in two places; the rack move never closed) → the moved VM is VM-B (vxlan-why b2); vxlan-walk b0
  "VM-B, the VM that moved, now sits in rack four"; b7 appends "And that's Riverside's moved VM: rack four is in rack
  one's segment now, so VM-B still answers at its old address." with vxlan-why b3's failed packet now arriving ✓; open b6
  widens job 2 to "between racks, and even between buildings".
- **Beginner M4** (no-broadcast b2: the solicited-node group sounded like all-nodes) → b2 SAY "…to a small multicast
  group built from the end of Records' own address. It starts F F zero two, colon colon one, colon F F, then Records' last
  digits. That's not the all-nodes group."; Records' "…:1::10" on screen, "00:10" led to it, a ghost "ff02::1 · all
  nodes" with an amber ≠.
- **Beginner M5** (prefixes b4: "A B" from nowhere) → b4 SAY "…Say a site gets a slash fifty-six whose fourth group
  starts A B. The prefix ends halfway through that group, so the last two hex digits, eight bits, are the site's: A B
  zero zero to A B F F."; tile 4 "ab··", a divider after "ab", the bracket "8 bits = 2⁸ = 256". Chosen over SME S6's
  wording (same fix) because it also ties two hex digits to eight bits, which makes the 256 make sense.
- **Motion M2** (FeatureTracker's desktop row on LanMap's names and nat64's tiles) → shared request R1: Part 1's one
  desktop top-lane home with `line: true`; dual-stack b0's pills at y 110 in the card lane; callback chips and tags in
  dual-stack / tunnel / nat64 start-anchored at (40, 46); nat64's "1.3" callback folded into the entry card's title.
- **Motion M3** (LabStrip band past the margin) → the code's band (desktop y 452, phone y 576) in Conventions, with each
  exception written into its beat (vxlan-walk b5 rack labels off; types b1 a top band; dual-stack b2 the card lane /
  phone y 540; tunnel b2 x 300–660; nat64 b9 phone y 570).
- **Motion M4** (header-fields' ruler can't do headers b3) → CC9 (shared request R4): `groupCues`, `pWrap: 25`, label
  "Wrap", `total` "= 50 bytes" (the separate total line is gone).
- **Motion M5** (LanMap 'full' wrong for the scenes) → no-broadcast and slaac use 'mini'; dual-stack uses 'full' with
  cloud / WebHost / newPC off plus CC10 `addr2` (shared request R5), the full addresses typed once in the card lane.
- **Motion M11** (text on the fabric) → vxlan-why b5 fades the fabric, hull, chip and tags to 0 (and b4's hull tag
  moves to y 494 between racks 1 and 4's tags); vxlan-wrap's Set is drawn fresh; b1 "underlay" at (40, 214); b2 the
  fabric fades to 15% in place; b4 Leaf 4's pill and address start-anchored at x 806 and "vswitch in a hypervisor"
  replaces rack 2's label; b5 the strip and its lines on an opaque card; vxlan-walk b2 the bar start-anchored at x 120;
  the fabric-area rule is in Conventions.
- **Motion M13** (nat64 labels before their words, items on the tracker row) → the two middle heads are dashed "?" boxes
  named on «DNS64» (b1) and «NAT64» (b7); the address in b6 replaces the 128-bit bar at the top; the entry card at desktop
  x 640–900, y 440–500 / phone x 300–506, y 520–600.
- **Motion M14** (tunnel: firewall on the Tunnel0 label, MTU bar on the map, GRE row past the margin, ring in the top
  lane) → b3–b4 rows and the MtuBar in one opaque card over the dimmed map; the firewall at 35% along the link on desktop
  (phone the midpoint); the rings became soft filled discs; tags, end addresses and labels placed beside the line, never on
  it (shared request R2 drops those props from ClinicWan).
- **Motion M22** (final's look-alike lines off the right edge, a three-term pair) → the board fades to 0 in place (no
  shrink: phone M6), LookAlikes `lines` at x 160 with pitch 92 on desktop, `cards` on phones; pair 4 = "Dual stack runs
  both" ↔ "tunneling wraps · NAT64 translates". Chosen over motion's "board shrinks to x 40–420" because shrinking scales
  the cards' text.
- **Motion M23** (prefixes) → the /64 pill start-anchored at x 866 with its subs centred at x 886; b6 «spend» pops a chip
  "65,536 /64s to spend" (desktop end-anchored (920, 370)) instead of glowing a cleared number.
- **Motion M24** (types) → widths (as SME M5); b4's chip at y 500; b5's anycast servers below the strip on desktop
  (above the segment on phones, where the global label fades first); b2's chips fade on b3 «Unique».
- **Motion M25** (hex b5's line on the title) → «reads» fades the title group; the line at desktop (480, 372), phone two
  lines at y 576 / 604; it fades on b6 «first».
- **Phone M4** (types) → as SME M5, with the label lanes it gives.
- **Phone M6** (text that shrinks) → final's board and vxlan-wrap's fabric fade in place; the CHECKs it raised are
  settled the same way (no-broadcast uses the small 'mini' map, nothing slides or scales; nat64's ladder fades to 0 on
  both layouts under HexConv; tunnel's packet rows are drawn full-size, never enlarged).
- **Phone M11** (nat64 strings) → WebHost's address end-anchored at 506; the phone lane under the ladder is y 490–600
  (b1 side note y 506, prefix y 540, b7 answer y 506); b8's card x 300–506, y 520–600; b9 decode as three lines at y 470 /
  500 / 530 and a two-line LabStrip at y 570.
- **Phone M14** (tenants' docked boxes on the spines) → one row, y 66–100.
- **Phone M15** (dual-stack b2 strip over the tracker row) → phone strip at y 540.
- **Phone M16** (no room for the bracket labels between HexTiles rows) → shared request R3 (pitch 84); slaac's phone
  label "interface ID · 64 bits"; prefixes b4's "ab00 … abff" in the count lane with a leader.
- **Phone M21** (eui64 byte tiles too wide) → byte tiles 46 × 52 at mono 22 with 12-unit colon gaps and a 20-unit insert
  gap (x 34–506; shared request R3).
- **Phone M22** (final's phone pairs too long) → four look-alike cards with titles ≤ 34 and subs ≤ 40 characters.

*SHOULD-FIX applied:* SME S5 (slaac b2 "alongside it"), S6 (via beginner M5), S7 (tunnel b3–b4 and homework b2 name
the GRE fallback: "it's what you'll see if your Packet Tracer falls back to GRE"; "In the lab you'll see fourteen eighty,
or fourteen seventy-six with GRE"; "find protocol forty-one inside it, or forty-seven if your Packet Tracer falls back to
GRE"), S9 (dual-stack b1 "called compatibility requirements"); SME NICE vxlan-wrap b0 ("as a virtual network"), tunnel
b5 ("A firewall that checks only IPv4 rules lets the IPv6 inside slip past"), nat64 b1 ("usually six four, F F nine
B"). Teacher S7 (ipv6-why b0–b1 no longer repeat the open: "You heard the headline in the open… Here's why that number is
what it is"), S8 (nat64's name: by the brief's decision, "AAAA? WebHost" on both layouts and in the narration; alignment
item 7 changes page 10), S10 (vxlan-walk b1 "How it learned that, I'll name in a few minutes." → dci b4 "Here's that name
I promised."), NICE open b6 ("the four questions on Dana's whiteboard"). Beginner S1 (by the brief's decision:
"six-in-four" said once, "six to four" no longer said; Teredo and ISATAP named), S2 (nat64 b2 "That's why the prefix is
slash ninety-six: ninety-six plus thirty-two makes the full hundred twenty-eight", with a 128-bit bar), S6 (hex b6 "the
public ones you'll meet in a few minutes"), S7 (open b6 "Riverside, the animal hospital that stores Brightwater's
X-rays"), S12 (vxlan-why b4: "workloads" cut, "server clusters that find each other by broadcast"), S13 (headers b4: the
1.1 callback dropped — no 1.1 video says MTU — and the MTU defined in place: "that's the MTU, the maximum transmission
unit, the biggest packet a link will carry"), S14 (eui64 b2 "Don't worry about why; that bit just marks an ID that was
built from a MAC."). Also glossed: "hypervisor, the software that runs the VMs" (vxlan-wrap b4); the Lab 19 strip says
"two equal paths", not the unspoken "ECMP". Motion S4 (VM-A drawn on its word; the MAC tiles start empty), S5 (title sub
from frame 1), S6 (open b5 and dci b5 fade to 0), S7 (ipv6-why → hex `enter: 'match'`), S12 (WrapChip and MacTiles
dropped; MtuBar on PlanBar), S15 (VmChip width follows its text), S16 (vxlan-why b4's hull tag), S17 (expand's card
right of the list), S18 (shorten's rule lane, one item at a time), S19 (homework's tool on the pages row; the rowGlyphs
CHECK settled from teach.js), S2 for Part 2 ("film" → StoryGlyph `xray`, shared request R7); its CHECKs settled: open
b2's wall above the strip, tenants' under-rack lanes, ipv6-why b4's positions, slaac b4's card in the phone lower band;
narrated pins → For the build 10. Phone S8 (vxlan-wrap), S9 (vxlan-why), S10 (vxlan-walk's phone stack, Leaf tags,
spine-clear addresses; shared request R6), S11 (headers' MtuBar labels), S12 (hex), S13 (shorten's bars lane), S14
(expand), S15 (types chips and trap rows, prefixes "(hex 11 = 17)"), S16 (tunnel phone geometry: applied with soft
discs instead of rings, so the coordinates differ), S23 (evenings on the homework rows, whole file names in the
footNote), S24 (as SME S7), S25 (as teacher S8), S27 (eui64 b8: the phone skips the second address).

*SHOULD-FIX skipped:* motion S7's `enter: 'match'` for vxlan-wrap → vxlan-walk — vxlan-wrap ends with its VNI card over
the fabric, so the two frames aren't identical (a 'match' needs that); the default dissolve shows only the card
leaving over an unchanged fabric, which reads the same.

*Where reviewers disagreed (and why this choice serves a beginner on a phone):* prefixes b4 SME S6 vs beginner M5 →
the beginner's (it explains the 256). final b2 motion M22 (shrink the board) vs phone M6 (never shrink) → the board fades
and the look-alikes fill the frame at full size. tunnel firewall: motion (35% from HQ) vs phone (midpoint) → each on its
own layout, since the label they avoid is in a different place on each. tunnel islands: motion r 70 / phone r 62 rings →
filled discs (no outline: nothing can sit on a border). vxlan-why b5: motion (fade to 0) vs phone (15%) → 0 on both.
nat64's name: three reviewers asked for "legacy.example" with a WebHost tag; the brief decided WebHost everywhere, which
also removes a name a phone learner has never met.

*Narration touched (SAY):* open b6; vxlan-why b2, b4; vxlan-wrap b0, b4; vxlan-walk b0, b1, b7; headers b4; dci b4;
ipv6-why b0, b1; hex b6; prefixes b4; types b0; no-broadcast b2; slaac b2; eui64 b2; dual-stack b1; tunnel b3, b4, b5;
nat64 b1, b2; which-tool b2 (pin: "six-in-four"); homework b2. Every changed SAY re-run through the real `phraseChunks`.
Next: the plan is ready for APPROVED once Part 1's editor confirms R1–R7 are merged into its spec.


**v3 (confirmation round), 2026-12-18 — APPROVED.** All five reviewers returned APPROVE WITH CHANGES on DRAFT v2
(/tmp/lesson-review/plan-1-8/confirm-{sme,teacher,beginner,motion,phone}.md). Part 2's items below; Part 1's and the
shared sections' are in Part 1's v3 entry (alignment items 1, 7, 8, 9 and 12 are now marked APPLIED there). Narration
touched (SAY): open b7, plan b2, vxlan-why b0, dci b2, eui64 b2, tunnel b3, homework b2.

*Required:*
- **SME P2** → eui64 b2: "that bit just marks an ID that was built from a MAC" → "it's called the universal, local
  bit, and the exam only asks you to flip it"; cue «marks» → «universal», tag "universal/local bit" (19 characters); a
  new cue «flip#2→flip2» (the "2" cell's outline pulses) keeps the run ≤ 11; b8 unchanged and now consistent (ff:fe is
  the giveaway, the bit is just flipped); pronunciation watch-list adds "the universal, local bit".
- **Teacher N2** (and beginner NICE 1) → tunnel b3: "A GRE tunnel, protocol forty-seven, carries IPv6 too: if your
  Packet Tracer won't accept the six-in-four command, it's what you'll use" (this order keeps "Packet Tracer" in one
  subtitle phrase; the brief's "…it's what you'll use if…" split it); the tag "if PT refuses 6in4 · Lab 24" (27 characters) on «Packet→pt3» / «accept» (was «falls»);
  homework b2: "…or forty-seven if you had to use GRE"; Goals, the class-plan notes and For the build 7 reworded the same way
  (Lab 24 step 3's hint: leave `tunnel mode ipv6ip` out if PT rejects it). The b3 note on "six-in-four" now says it is
  said twice in that beat.
- **Beginner NEW-2** → open b7: "Two big ideas solve all four jobs…"; the whiteboard's four cards carry small numbers
  1–4 in their top-left corners from the moment each draws (b6).
- **Motion N3 + phone N16** (one change) → tunnel b1: a KIT `Chip` "IPv4 | IPv6" at 19 units travels inside the tube
  (the full-size WrapBar stays at HQ) and its "IPv4" part peels at South; b5: the same Chip parks past the firewall, its
  "IPv6" part amber + "not checked"; no `s 0.6` left in the file.
- **Phone N17** → vxlan-wrap b4: on phones the VTEP pills take the place of the "rack 1" / "rack 4" labels (y 456), the
  addresses at y 480; the Phone line updated.
- **Phone N19** → tenants b3–b4: phone `pcols`, headers at x 24 / 276, each row's label on line 0, the two cells on
  line 1 (≤ 22 characters, one line each), "+ data center links" / "raise the MTU" on line 2.
- **Phone N20** → prefixes b4: the "8 bits = 2⁸ = 256" text end-anchored at (499, 226) on phones.

*Recommended / optional, applied:* motion N8 (types b4: "= like 127.0.0.1" in the free lane at (60, 362) with a
leader, fading on b5's "Anycast"), N9 (tunnel b0: "next year" start-anchored (690, 322); South's tag ends at 920), N13
(vxlan-walk b2 / b6: the WrapBar is y 168–214, bottom at 214); phone N21 (hex b3: the nibble fades), N22 (nat64 b8: the
y-506 lane line fades on «entry»), N23 (expand b6: rule pills at (270, 230)), N24 (types b3: one label at a time in the
lane under the inset, the segments fill only), N26 (slaac b4: no leader, the card titled "FrontDesk · IPv6 gateway:");
SME N2 (dci b2: "so the archive moves without changing its address"); teacher N4 (vxlan-why b0: "Start with Riverside, the
hospital with our X-rays", cue kept), N5 / beginner NICE 3 (plan b2 "practices"; Part 1's notes quote it the same way).
Phone N18 (HQ disc phone r 66) was already true here; Part 1's spec now agrees.

*Skipped (why):* teacher N5's "Don't worry about the details" in eui64 b2: the brief chose the SME's line, which names
the bit and stops, so "don't worry about why" is accurate. Beginner NICE 1's wording ("uses GRE instead"): superseded by
the teacher's, which matches Lab 24's hint. Phone S20 (Part 2's phone map minutes) stays the v2 build CHECK.

*Checks (v3):* l18/p2/p2check.py: 0 problems, 0 duplicate keys, longest run ≤ 11 words in every scene (only v2's three
known order notes); real phraseChunks (l18/p2/chunks.mjs): 149 SAYs, 0 over budget, 0 splits, longest phone chunk 72;
l18/p2/checks.py 81 PASS, l18/ed2/checks_v2.py 93 PASS, l18/v3/checks_v3.py 37 PASS. **5,772 words, 26 scenes, 149
beats, ≈ 33 min at 175 wpm, ≈ 35.6 min at 162**; Length, the Scenes table (open 292, vxlan-why 253, eui64 401,
homework 216; tunnel 247 unchanged) and the Motion plan check's result line updated; the half-time line now opens at 2,995 of 5,772
(52%). Quiz map unchanged (no quiz-taught line moved; eui64 b8, which Q25 cites, is unchanged).

Next: stage 3, the build (docs/video-build-standard.md), from this APPROVED v3 plan.

**Round 1 (video panel, 2026-12-19).** The full five-reviewer panel on the recorded draft (scratchpad l18/r1/p2: 1 of
256 claims wrong). Narration (19 changes, 7 splits or regroups, l18/r1/p2/narration.md), applied here and in
ch-1-8b-lesson.js: **shorten b6: FIVE zero groups** (cue six6 → five6), tenants b3 and final b2 ("a twelve-bit ID"),
ipv6-why b1 ("most of the regional registries"), vxlan-walk b1 ("I'll show you"), **dci b4 split** (flood-and-learn:
"when it unwraps a frame, it notes which VTEP that source MAC came from") / b5 (BGP EVPN shares that list), **hex b6
split** (global = first three bits 001; three6b → three#3), types b0 (what "slash three" means), b2 (ipconfig), **types
b3 + b4 regrouped into three beats** (unique local + why fd; multicast + where ff02::1 / ::2 are used; loopback,
unspecified, "memorize the five"; v4lo → one#2), **prefixes b4 split** (the 56 − 48 = 8 step; halfway and eight now
before site), no-broadcast b2 ("the last six hex digits"), eui64 b0 → b1 (the 48-vs-64 sentence moved; keys keep their
b0 names), eui64 b6 (one hex digit at a time: nib3, nibC; ones6 and z2 removed), **eui64 b7 split** (fours7, e7;
three7 → three#2; g3 → "a"), **tunnel b3 split** ("that number is on the exam" / GRE + "just recognize the names"),
nat64 b4 (no "before I do"; no silent hold added), final b1 (the block read aloud: read1, fourth1, fortyeight1), next b0
("both classes … the quiz finishes it", quiz0), plan b0 (page 11 = the quick reference), **homework b0, b2, b3 (split)**
(each reading on its lab's evening: page 10 on evening 2, page 11 on evening 3; "Packet Tracer can't build VXLAN";
the golden file chapter 2.1 starts from; the quiz on the chapter's last page). Editor's one punctuation change: eui64
b7's nibbles are their own sentences ("Split it in fours. Zero, zero, one, one is three. And one, one, one, zero is
E."), so no phone subtitle splits a 4-bit group. Lesson data (shared.md): map previewCue → 'mins', the recap chip
'SASE: SD-WAN + SSE', next's pill 'Both classes ✓' + a 'quiz → chapter done' tag, homework pagesDesc per evening,
rowPulse ten2 / eleven3 / golden3, the quiz row "Evening 3 · on the chapter's last page". Shifted beats KEEP their key
names (np-1-8c/d/e use them; the SHOW lines of shifted beats now give explicit «word→key»); np-1-8e's `A.b` checks in
eui64 and tunnel must shift (l18/r1/beatmap.md). **156 beats, 6,040 words** (149 / 5,772 before, +268 ≈ +1.7 min →
≈ 38.5 min recorded). Pronunciation to check before recording: ipconfig (new), the bare hex "E" in eui64 b7, "F C half"
/ "F D", and the re-recorded Teredo, ISATAP, EVPN, RFC1918. Checks: static.mjs 0 cue failures (only "narration
changed" / "not recorded"); the real phraseChunks: 0 over budget, longest phone chunk 72. Not done (code or
declined): per-part phone line breaks in the homework pages row (teach.js), recap-chip pill sizing from measured text
(teach.js, S4), the intro row progress bar under two-line right text (teach.js, S5), digit-only exam pin cards (owner
decision: the card keeps showing the spoken text, S6), full file names in the desktop footNote (≈ 96 characters ≈ 967
units at 19, wider than the row; S7 skipped), a silent hold after nat64 b4 (decided against, S8).
