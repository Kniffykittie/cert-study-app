# Network+ 2.3 Wireless Devices and Technologies, Part 2 "Locking and running Wi-Fi" — video plan

> **As shipped (2026-12-25):** the review panel reworded some beats after this plan was approved. The lesson file is the source of truth for the narration; this plan records the design.

Status: APPROVED 2026-12-24 (v2.1) — plan review panel, two rounds (round 1 → v2; confirmation round → v2.1: coordinate
fixes, two wording notes; see the Review log)

Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-2-2b.md (APPROVED v2.2, the newest Part 2:
format, depth, class framing, conventions) and docs/video-plans/network-plus-2-2.md / -2-1.md (how a Part 1 file owns the
shared sections). **Sibling plan written at the same time:** docs/video-plans/network-plus-2-3.md (Part 1 "The air:
bands, channels, and names", pages 1–7), which OWNS the shared sections: `CHAPTER_2_3_MAP`, the learning path
(`PATHS['network-plus']['2.3']`), both parts' class-plan rows, `LAB_DESC_2_3`, the conventions, the chapter pronunciation
watch-list, the shared drawings in np-2-3.js (with Part 2's extension points marked [P2]) and the one chapter / lab
alignment list. v1 was written before that file existed; **v1.1 reconciles this file with Part 1's DRAFT v1** ("Matching
Part 1's shared sections"): Part 1 adopted R1–R3 and R5–R8 and kept its own lab descriptions instead of R4. **v2** applies
plan review round 1 and the lead's decisions: the whole story now happens at HEADQUARTERS (the cold open and the leaver
scene use HqAir and headquarters devices only), every shared drawing keeps Part 1's names and props with no new shared
option (v1.1's R9 is withdrawn), the class plan uses only existing teach.js options, and no map is ever shrunk (each view
is a dedicated full-size layout). Every lesson in docs/video-review-panel.md, through
"Chapter 2.2 (Phase 229)", is applied up front ("Lessons applied").

Chapter 2.3 has no legacy pilot lesson: both parts are new (lessons.js gains `'2.3': [ … two lessons … ]`, Part 1's job).

## Goals
- Objective 2.3 ("Given a scenario, select and configure wireless devices and technologies", objectives.js) has 19 leaf
  bullets. **Five live on this part's pages (8–12) and are all TAUGHT here:** **Wi-Fi Protected Access 2 (WPA2)** and
  **WPA3** (Encryption), **Captive portals** (Guest networks), **Pre-shared key (PSK) vs. Enterprise** (Authentication)
  and **Autonomous vs. lightweight AP**. A sixth, **6GHz**, is shared with Part 1 (chapter objectives map: pages bands +
  encryption): this part teaches its security half ("6 GHz requires WPA3 or Enhanced Open", migrate b2). The other 13 are
  Part 1's; this part recalls point to point and mesh (design b4), band steering vs roaming, SSID / BSSID / ESSID and
  co- vs adjacent-channel interference (lookalikes b2–b3) without re-teaching them.
- Supporting ideas the quiz, checks and labs use (pages 8–12), each taught in a beat:
  - **Encryption (page 8):** why encryption matters more on Wi-Fi (anyone in range records every frame, the parking lot or the
    next office); the history in one line (WEP 1999 and WPA with TKIP broken, obsolete; replace them); WPA2 (2004, IEEE
    802.11i — the standard number is on screen only) and WPA3 (2018), each Personal or Enterprise, two separate choices;
    **AES-CCMP** (AES = the cipher; CCMP = how WPA2 applies AES to each frame + a check that the frame wasn't changed); a
    key ≠ the passphrase (keys are worked out from it); the **4-way handshake** (four messages that prove both sides know
    the secret and make fresh session keys without sending it), message by message; WPA2-Personal's weakness: record one
    join, take it home, guess **offline** (the proof in message 2 is calculated from the passphrase), millions per second;
    a second cost (anyone who later learns the passphrase and recorded a join can decrypt that session); **WPA3**: **SAE**
    (replaces the password-based key setup, the 4-way handshake still follows; one guess per live exchange), **forward
    secrecy**, **protected management frames** (required; management frames defined: beacons, probes, disconnect; the
    forced-disconnect attack and its fix), **192-bit mode** (Enterprise), **Enhanced Open / OWE** (a separate certification
    often used with WPA3; open networks encrypted; the café); **transition mode** (one name, WPA3 for new devices and WPA2
    for old; less strict: downgrade + PMF optional; a step, not the destination); **6 GHz requires WPA3 or Enhanced
    Open**; the Brightwater upgrade plan (page 8's v2 example: new tablets, two older staff laptops and a card reader; the
    reader, which will never get WPA3, on its own WPA2 network with a long passphrase on a restricted VLAN; transition mode
    on Staff while the two old laptops are replaced, because it holds the network at the weaker level; then WPA3-only); **turn off WPS** (PIN checked in two halves → hours →
    the real passphrase).
  - **Authentication (page 9):** encryption protects the frames, authentication decides who may join; **PSK / Personal**
    and its three problems (no identity, leaving = change it everywhere, it spreads); **Enterprise = 802.1X** with a
    **directory** (Active Directory); the three roles (**supplicant**, **authenticator** = the AP or the controller behind
    lightweight APs, **authentication server** = RADIUS, **UDP 1812**, 1813 accounting); why the authenticator lets nothing
    but the login through; the login in four steps (EAP defined, **EAPoL** laptop–AP and EAP inside RADIUS AP–server;
    the EAP conversation relayed; **certificate** and **TLS** defined; **PEAP** (server certificate, password inside the
    TLS channel) vs **EAP-TLS** (certificates on both sides, no password); accept + optional VLAN; the per-user, per-session
    key sent to the AP over their protected link, never over the air; the 4-way handshake); the PSK vs Enterprise table
    (credentials, needs, removing one person, logs, best for); the vet who left (Brightwater's worked example and Lab 34's
    vet1); devices that can't log in (a separate PSK network on a restricted VLAN, or a unique passphrase per device).
  - **Guest networks (page 10):** the five layers (separate SSID, own VLAN + subnet, an ACL that allows the internet but
    blocks every internal range (RFC 1918, recalled from 1.7) except what guests need, **client isolation**, optional
    limits); Lab 34's catch (a separate SSID + VLAN still routes through CoreSW until the ACL); the twist that the guest
    subnet is itself private (so the permits come first); **captive portal** in five steps (join + DHCP; only DNS, DHCP
    and the portal until approved; the automatic test address intercepted and redirected; accept / code / sign in; the
    portal allows the device's MAC for a set time); what a portal doesn't do (admission ≠ encryption; pair it with
    Enhanced Open or a displayed passphrase); the HTTPS limit (only plain web requests can be redirected, without a
    certificate warning); Brightwater-Guest (VLAN 30, 10.61.30.0/24, isolation, the ACL, terms, 4 hours, 5 Mbps,
    Enhanced Open where supported).
  - **AP types (page 11):** **autonomous** (complete on its own, its own SSIDs / security / channel / power, web page or
    CLI, ideal for one or two APs, thirty separate jobs at scale, channels chosen blind); **lightweight** + **WLC**: the
    AP keeps the time-critical radio work (beacons, encrypting and acknowledging frames), the controller thinks; **split
    MAC** ("MAC" = Wi-Fi's layer 2 duties, not a MAC address); the chain-store analogy mapped, and where it breaks (local
    mode APs stop serving clients without their controller → controllers in pairs); the join in five steps (DHCP; find a
    controller by broadcast, DHCP option 43 or DNS — options 3, 6, 43 defined; a **CAPWAP** tunnel, **UDP 5246 control,
    5247 data**; download the configuration and maybe software; keep managing: channels and power, roaming, rogue APs and
    evil twins named for 4.2); **local mode** (client frames tunnelled to the controller, which puts them on their VLAN;
    why the controller's port is a trunk: VLAN 60 native for the tunnels, VLAN 10 tagged); **FlexConnect** (local
    switching at a branch); **cloud-managed** APs; the autonomous vs lightweight table (configuration, needs, channel and
    power, roaming and why a controller makes it faster, typical site, exam clues).
  - **The design page (page 12):** work a scenario in the chapter's order (band → channels and width → rules → names →
    layout → antennas → security → guests → management); the "Pick the design" drill (40 APs, per-teacher removal →
    lightweight + WPA3-Enterprise + RADIUS, and why each wrong option is wrong); four need → choice rows (quiz Q20); the
    look-alikes (WPA3 vs Enterprise, portal vs encryption, autonomous vs lightweight, band steering vs roaming, SSID vs
    BSSID, overlapping channels vs one shared channel).
- Reading-only extras (named at most, with the reason): IEEE 802.11i as WPA2's base standard (on screen in the history
  beat's chip sub only, never spoken: no item asks it); the 192-bit mode's suite (named once, "can wait"); EAP methods
  beyond PEAP and EAP-TLS (none on the page); the cloud-managed model's details (the chapter: "exam questions… mostly ask
  about the first two"); Lab 34's PT caveats (RADIUS port 1645, the "WPA2" Enterprise label) are the lab's own hints and
  stay out of class (the 1.3 "lab detail delivered in class" lesson).
- Labs (src/data/labs/network-plus-guide.js, chapter '2.3'; Part 2's homework is Labs 33 and 34):
  - **Lab 33 `ch2-3-controller-takes-over` "A Controller Takes Over"** (60 min, advanced; opens **brightwater-2-2-core.pkt**,
    the file chapter 2.2's **Lab 31** saved; step 1 saves a copy as **brightwater-2-3-wlc.pkt**): VLAN 60 WLAN-Mgmt
    10.61.60.0/24 (SVI .1, APS pool, .1–.20 excluded), Fa0/5–6 access ports in VLAN 60 with PortFast, Gi0/1 a trunk with
    native VLAN 60 and allowed 10,60; WLC1 (WLC-2504) 10.61.60.2, gateway 10.61.60.1, reached from StaffPC2's browser;
    LAP1 / LAP2 (3702i) on Fa0/5 / Fa0/6, PoE, DHCP from .21 up, find WLC1 by broadcast and join; a staff dynamic
    interface (VLAN 10, 10.61.10.2) + the Brightwater-Staff WLAN (WPA2, AES, one shared passphrase) pushed to both APs;
    StaffLaptop (WPC300N) gets 10.61.10.21+; the passphrase changed once on the controller (Headquarters2026!) reaches both
    APs while StaffLaptop must be updated by hand; Simulation shows the ping tunnelled in CAPWAP to WLC1 and back out on
    VLAN 10.
  - **Lab 34 `ch2-3-logins-and-guests` "Logins for Staff, a Lobby for Guests"** (60 min, advanced; opens
    **brightwater-2-3-wlc.pkt**, Lab 33's save; step 1 saves **brightwater-2-3-secure.pkt**, which chapter 2.4's **Lab 35**
    opens): AuthServer (Server-PT, CoreSW Fa0/7, VLAN 10, 10.61.10.5) with AAA client WLC1 10.61.60.2 and users dana /
    vet1; the controller's RADIUS entry (10.61.10.5, port 1812); the staff WLAN switched to 802.1X; StaffLaptop logs in as
    vet1; vet1 removed → only vet1 locked out, dana still joins; VLAN 30 Guest (10.61.30.0/24, SVI .1, GUEST pool from
    .21), the trunk's allowed list + 30, a guest interface (10.61.30.2) and Brightwater-Guest (WPA2-PSK); GuestPhone can
    still ping StaffPC2 until GUEST-IN (permit bootps, permit icmp to 10.61.30.1, deny the three private ranges, permit any)
    goes inbound on interface vlan 30; the captive portal planned on paper.
  - **Lab 32** (Part 1's homework, done before this class) is called back on the main clinic's own pictures only: its two
    hand-configured autonomous APs (autonomous b1, b3: ExamAP from Lab 6 and WaitingAP from Lab 32, "each set up by hand",
    no single lab claimed) and its roaming laptop (lookalikes b2). Lab 33 does NOT open Lab 32's file (plan b1, homework
    b1).

### Quiz map (every pretest item, page check and quiz item on this part's pages → the beat that teaches it)
Quiz numbers are the QUIZ order in ch-2-3-practice.js (Q1–Q23). Items on Part 1's pages are listed at the end.

| Item | Answer | Taught in |
|---|---|---|
| Pretest 3: each employee logs in with their own username and password | Enterprise with 802.1X and RADIUS | roles b0–b4; leaver b0–b1 |
| Pretest 5: what a WLC does for lightweight APs | configures and manages them centrally | lightweight b0; join b5–b7; ap-compare b0 |
| Check encryption 1: what WPA2-Personal weakness SAE fixes | offline guessing from a captured handshake | offline b0–b3; wpa3 b0–b1 |
| Check encryption 2: a WPA2-only card reader + WPA3 tablets on one name | WPA2/WPA3 transition mode | migrate b0, b3 |
| Check authentication 1 (matching): the three 802.1X roles | laptop / AP or controller / RADIUS | roles b1–b2, b4–b5; pin leaver b6 |
| Check authentication 2: remove only one person's access | WPA2-Enterprise with 802.1X | leaver b1–b3; pin leaver b6 |
| Check guest 1: keep waiting-room guests from the records server | a guest VLAN with an ACL blocking internal addresses | guest b2–b5; pin portal b10 |
| Check guest 2: what a captive portal does NOT provide | encryption of the guests' traffic | portal b4–b6; pin portal b10 |
| Check ap-types 1: CAPWAP's ports | UDP 5246 and 5247 | join b4; pin ap-compare b4 (wrong option 1812/1813 = roles b4–b5) |
| Check ap-types 2 (ordering): a lightweight AP's start-up | DHCP → find a controller → CAPWAP → download config | join b0–b5 |
| Check compare 1: WPA3-Enterprise combines which two choices | security generation and login method | air b3–b4; lookalikes b0 |
| Check compare 2: which describes roaming | moving between APs on the same ESSID | lookalikes b2 (band steering, the wrong option, too) |
| Q12 (multi): two WPA3 features | SAE; required protected management frames | wpa3 b0–b4 (wrong options: TKIP obsolete, air b2; a hidden SSID is no security, design b3) |
| Q13: WPA2's encryption | AES with CCMP | wpa2 b0; pin migrate b5 (wrong options: WEP/RC4 and TKIP, air b2 — RC4 is not named: the option is wrong because WEP is broken) |
| Q14: what the AP does during an 802.1X login | passes only login messages until the server approves | roles b2–b3; login b0 |
| Q15: RADIUS's authentication port | UDP 1812 | roles b4–b5; pin leaver b6 (wrong options: 5246 join b4; 161 / 514 are 1.4's) |
| Q16: guests accept terms before browsing | a captive portal | portal b0–b3 |
| Q17: stop guests reaching each other's phones | client isolation | guest b6 |
| Q18: a branch's traffic all crosses the WAN to headquarters | local switching (FlexConnect) | local b4–b5 (local mode = the cause, local b1) |
| Q19: one AP, no IT staff | an autonomous AP | autonomous b1; ap-compare b3 |
| Q20 (matching): link buildings / yard / per-user logins / visitors accept terms | P2P bridge / mesh / 802.1X + RADIUS / captive portal | design b4 (P2P and mesh recalled from Part 1) |
| Q21 (ordering): the captive portal sequence | join + address → redirect → accept → allow the MAC | portal b1–b3 |
| Drill "Pick the design" (compare page) | lightweight APs with WPA3-Enterprise and RADIUS | design b1–b3 |
| Drill "Plan the channels" (compare page) | 1, 6, 11 | Part 1 (lookalikes b3 recalls "overlapping channels are worse") |
| Part 1 items | — | Pretest 1, 2, 4; every check on wireless-basics, bands, channels, regulatory, ssid, network-types, antennas; Q1–Q11, Q22, Q23 |

Nothing on this part's pages is answerable only from the reading.

### Coverage (5 leaf bullets + 6 GHz's security half → scenes)
WPA2 → air b2–b4, wpa2, offline, migrate, final · WPA3 → air b3–b4, wpa3, migrate (transition mode, 6 GHz), lookalikes b0,
design b2 · Captive portals → portal (sequence, admission ≠ encryption, HTTPS limit, Brightwater-Guest), design b4,
lookalikes b1, final · PSK vs Enterprise → psk, roles, login, leaver, design b2, final · Autonomous vs lightweight AP →
autonomous, lightweight, join, local, ap-compare, design b2, lookalikes b1, final · 6GHz (security) → migrate b2, pin b5.
The final scene names all four job answers again.

## Length
Counted by script from the SAY lines below (scratchpad l23/p2/pc2.mjs, which runs the app's own `normWord`,
`phraseChunks` and `keepNumbersTogether`; the 4 narrated pins included): **5,063 words, 141 beats, 25 scenes → ≈ 33.3 min
at 152 wpm** (the 2.1 / 2.2 planning rate), ≈ 31.3 min at 162 wpm (2.2 as recorded). Under the ~40-minute ceiling. v2 is
+300 words over v1.1, every one a sentence a reviewer asked for (the reasons in migrate b3, the struck wrong instinct in
roles b1, the controller's three jobs, the ACL's first-match reason, why the recording opens old sessions, SAE's plain-words
replacement, the login check-in and key origin, LAP / LWAP / RADIUS / ACL glossed, Lab 34's guest passphrase).
- **Why this length:** this part carries five of the brief's "slow is right" topics and takes each slowly: the 4-way
  handshake message by message (wpa2 b2–b4) and why it allows offline guessing (offline, five beats, with the guessing
  loop drawn), SAE as a live exchange (wpa3 b0–b1), the three 802.1X roles one per beat plus why the door stays shut
  (roles), the login in four steps over ten beats (login), the captive portal's five steps (portal b1–b3) and split MAC
  with the AP's join in five steps (lightweight, join). Each leaf bullet gets what → how → a Brightwater example → a
  second angle → why: WPA2 (the handshake → the parking-lot attacker → the vet who could decrypt), WPA3 (SAE → forward
  secrecy → PMF → the café's OWE → the tablets / laptops / reader migration), PSK vs Enterprise (headquarters' shared
  passphrase → the roles → the login → the vet locked out → Lab 34's vet1 → Lab 33's leaked passphrase, join b8), captive
  portals (the sequence → the predict on reading traffic → the HTTPS limit → Brightwater-Guest), autonomous vs lightweight
  (the main clinic's two APs → thirty APs → the chain store → LAP1's join → local mode's detour → a branch on FlexConnect →
  the table).
- **Split check:** this part matches its homework exactly (pages 8–12, Labs 33–34, the quiz). It is shorter than Part 1
  (≈ 53 min of reading there, ≈ 42 here) and needs no split.
- No spoken video durations; lab times are spoken only in the class plan and the homework. **Half-time line:** guest b0
  ("We're about halfway through today's class, and you've just done the two hardest pages"), at the authentication →
  guest boundary (50% of the words, counted by script).

## Addresses and names (one source of truth: the chapter pages and the labs; every number checked by script)
- **Brightwater Veterinary Clinic**, mentor **Dana**, the learner = the junior tech. **The story is at HEADQUARTERS** (lead
  decision 1, v2): the vet who left, the staff Wi-Fi with one shared passphrase, the waiting room and the dozen access points
  are all headquarters', where Labs 33 and 34 build them. Two worlds, NEVER drawn on the same picture:
  1. **Headquarters** (Labs 31, 33, 34; HqAir, every layout): **CoreSW** (3560-24PS, layer 3, PoE, `ip routing`) with
     **StaffPC2 10.61.10.10** (Fa0/1, VLAN 10); **VLAN 60 WLAN-Mgmt 10.61.60.0/24** (SVI 10.61.60.1, pool APS, .1–.20
     excluded → APs from **10.61.60.21** up); **WLC1** (WLC-2504) **10.61.60.2** on **Gi0/1**, a trunk with **native VLAN
     60** and allowed **10,60** (+30 in Lab 34); **LAP1** (3702i) on **Fa0/5**, **LAP2** on **Fa0/6** (VLAN 60, PoE,
     PortFast) — in the open and psk they are just "access points" (unnamed, ApCell `kind: 'ap'`), named LAP1 / LAP2 from
     roles b6 / join; **Brightwater-Staff** at headquarters = Lab 33's controller-run WLAN (WPA2, AES, one shared passphrase,
     NEVER shown or spoken: lead decision 1), later switched to 802.1X in Lab 34; the staff dynamic interface **10.61.10.2**
     (VLAN 10); **StaffLaptop** (Laptop-PT, WPC300N, 10.61.10.21+); **AuthServer** (Server-PT, **Fa0/7**, VLAN 10,
     **10.61.10.5**, RADIUS, client WLC1, users **dana** and **vet1**); **VLAN 30 Guest 10.61.30.0/24** (SVI 10.61.30.1, pool
     GUEST from .21; the controller's guest interface 10.61.30.2); **Brightwater-Guest** (WPA2-PSK in Lab 34, said in portal
     b9); **GuestPhone** (Smartphone-PT, 10.61.30.21 shown as its first lease in portal b1); **GUEST-IN** inbound on
     interface vlan 30. The open's five staff Wi-Fi devices are StaffLaptop plus four generic ones (two tablets, a laptop,
     a printer: the chapter's "every tablet, laptop, and printer"); **the vet's phone** has no lab name. Channel tags "ch 1"
     / "ch 6" on LAP1 / LAP2 in join b6 illustrate the controller's choice (tagged "example": the lab never sets them).
  2. **The main clinic** (Part 1's world; Part 1's ClinicAir): only on its own pictures — the air scene (ClinicAir `exam`:
     SW1, Records, ExamAP, VetLaptop) and the autonomous scene (SW1, ExamAP and WaitingAP, configured by hand: ExamAP since
     Lab 6, WaitingAP in Lab 32; **channel 1 and channel 6**, which Lab 32 steps 1–2 now set). Its passphrase is never shown
     or spoken (lead decision 1).
  3. **Generic** (no site): job two's upgrade (page 8's example: new tablets, two older staff laptops and a card reader on
     "Brightwater-Staff"; one unnamed AP, migrate), the café, the school drill, the branch office.
- **The leaver** is "the vet who left" (the chapter's worked example) and, in Lab 34, the account **vet1** ("vet1 has left
  the practice"): the same person, because the story is at headquarters. Spoken "vet one"; no pronoun is used for the vet.
- **Generic, tagged examples** (never mixed with the story): the parking-lot attacker and the café (what-ifs, amber); the
  chapter's school (design b1–b3); the branch office (local b4–b6, the chapter's own "a branch office", NOT the North
  clinic); the example MACs and times in the client log; the guesses "sunshine1", "clinic2025", "password1" and the found
  "Brightwater1" (offline b2–b3; an example, no lab's passphrase); the doctor / reception VLAN example (login b6, Lab 34's
  real-world tip); the DHCP offer card (join b2, titled "a DHCP offer (example)": headquarters' APS pool carries no option
  43, Lab 33 step 3).
- **Ports and numbers:** RADIUS **UDP 1812** (1813 accounting); CAPWAP **UDP 5246 control, 5247 data**; DHCP options
  **3** (gateway), **6** (DNS), **43** (vendor-specific: the controller's address, when it's on another subnet); WEP
  **1999**, WPA2 **2004**, WPA3 **2018**; WPS **8-digit** PIN in **two halves**; the private ranges **10.0.0.0/8,
  172.16.0.0/12, 192.168.0.0/16** with Lab 34's wildcards **0.255.255.255, 0.15.255.255, 0.0.255.255**; the guest gateway
  **10.61.30.1** inside 10/8; portal approval **4 hours**, **5 Mbps** per device (page 10's worked example).
- **Checks run** (scratchpad l23/p2/checks.py, plain Python + `ipaddress`; see "Motion plan check" for the count): the three
  wildcards; the guest subnet AND its gateway inside 10/8 (guest b5's twist) and the ACL's first-match order (the gateway ping
  passes only because its permit comes before "deny 10/8"); the WLC's guest interface inside the guest subnet; both pools'
  first lease = .21; every headquarters address in its VLAN's subnet; Lab 34's GUEST-IN evaluated first-match for six
  packets; 5246 + 1 = 5247, 1812 + 1 = 1813; channels 1 and 6 five apart; 4 + 4 = 8 WPS digits; the 6 × 5 = 30 AP grid; the
  open's 5 + 1 = 6 clients and the leaver's 5 · 5 counter; the plan intro's phone heights (2.2's as built) = 520; every phone
  text this file gives a character budget for; reading minutes per evening (78 / 76 / 28 = 182 min) and the page total
  3,051 words.

## Matching Part 1's shared sections (v2: reconciled with docs/video-plans/network-plus-2-3.md, DRAFT v1)
Part 1's "Notes for Part 2" answered this file's R1–R8; this part follows Part 1's shared sections as written.
- **Page split, learning path, `CHAPTER_2_3_MAP`:** adopted (Part 2's four items in page order = this part's teaching
  order). Part 1's map b0 / next b1 light them on «encryption», «logins», «guest», «controllers»; this part's map b1 and next
  b0 do the same. **R1 adopted:** the recap chips on Part 1's card.
- **Class-plan intro:** 8 rows, `previewRows`, Part 1's `LAB_DESC_2_3` (R4 NOT adopted: 'Two APs, one name, roaming',
  'Controller + lightweight APs', 'Staff logins + guest VLAN'), **R2** heights = 2.2 Part 2 AS BUILT (ch-2-2b-lesson.js line
  257: `p: [48, 48, 62, 58, 80, 80, 80, 64]`, v2, motion M18), **R3** `labLabel`. v2 uses only existing teach.js options
  (lead decision 3): `labSlots { cue }` with NO `chainCue` (motion M1a), `descAppend` for "not this file", rowPulse for the Lab
  33 → 34 chain, and in the homework `phoneLabExtra` + an empty phone footNote (2.2 Part 2's round-2 form).
- **The hand-off (Part 1's ask):** Lab 33 does NOT open Lab 32's file: it opens **brightwater-2-2-core.pkt**, chapter 2.2's
  Lab 31 save; Lab 32's save is opened by no later lab. Said in plan b1 and homework b1 ("…not your Lab thirty-two file").
- **Homework:** three evenings (pages 8 + 11 + Lab 33; pages 9 + 10 + Lab 34; page 12 + quiz), as Part 1 summarised.
- **Conventions and spoken numbers:** Part 1's lists (2.2's plus this part's R5 forms). **Spelling:** the American forms
  every video uses (Part 1's alignment 10).
- **Shared drawings:** Part 1's names and props only ("Shared drawings: what Part 2 uses"): **ApCell** and **Client** with
  the [P2] options Part 1 adopted (R6), **ClinicAir** `exam` AS IS for the air scene (v2: no overrides; v1.1's R9 is
  WITHDRAWN, because the cold open moved to headquarters and the air scene uses the free waiting-room half), **Spectrum**,
  **ScanTable** and **FeatureTracker** (`noun`) not used (reasons below). One clarification asked of Part 1 (not a new
  option): **R10**, Client `key { text: '' }` draws the key glyph alone.
- **Scenes → files (R7 adopted):** np-2-3d / e / f; HqAir is this part's own (Part 1's item 7).
- **Alignment (R8 adopted):** A1–A7 = Part 1's items 11–17; v2 adds A8 (page 11's join wording, fixed by the lead).
- **Promises Part 1 makes that this part keeps:** multi b2's "each SSID can map to its own VLAN… You'll build exactly that
  next class" → guest b2 «promised»; bands b5's "WPA3… next class" → wpa3 / migrate b2 (and Enhanced Open); ssid b3's
  "autonomous… next class shows the alternative" → autonomous / lightweight; roaming (Part 1's ssid scene) → ap-compare b1,
  lookalikes b2.

## Story
- **Cold open (problem): "The vet who left" — at headquarters** (lead decision 1). A vet left Brightwater's headquarters
  last week on bad terms. This morning the vet's car is back in the parking lot and headquarters' staff Wi-Fi shows one
  more device than it should: the vet's phone still joins, because Brightwater-Staff uses one passphrase for everyone,
  typed into every staff device ("You'll build this exact network, passphrase and all, in Lab thirty-three"). The log can't
  say which device it is (six MAC addresses, each "knows the passphrase"). The wrong instinct (change the passphrase) is
  named and COSTED: it works, but every tablet, laptop and printer needs the new one and is offline until updated, and the
  next leaver repeats it. The promise is drawn: "1 change · 1 person out · 0 others touched". Then Dana's whiteboard
  (Board21B, WB_DECK_23B) holds four jobs: **1 Vet who left** (headquarters, Lab 34), **2 New tablets** ("tablets: WPA3" /
  "2 old laptops +" / "reader: WPA2 only"; page 8's generic example, no lab), **3 Waiting room** ("internet only" / "terms
  first"; headquarters, Lab 34), **4 A dozen APs** ("log into each one?" / "every change"; headquarters, Lab 33).
- **Thread:** card 2 is answered first (migrate b4 "Job two, done"), because encryption comes before logins in the chapter;
  card 1 at leaver b3 (the open's counter returns "5 · 5 ✓", the log's "which one is the vet?" is answered with "vet1", the
  promise chips tick), card 3 at portal b8, card 4 at ap-compare b3. Each job's DockChip owns the top lane in its scenes;
  none while the login rail owns the top lane or in design / lookalikes / final.
- **Payoff:** leaver b1–b4: the log now names people; with Enterprise the manager disables vet1 in the directory and the
  vet's next attempt stops at a neutral ✕; nobody else is touched; Lab 34 does exactly this ("only that login fails.
  Logging in as dana still works"). The board closes with all four answers and "one idea" (final).
- **Second-angle examples** (each tagged): the parking-lot attacker (offline), the vet who could decrypt a recording (offline
  b4, wpa3 b2, login b8), the café's open network (wpa3 b6), Lab 33's leaked passphrase (join b8), doctors and reception on one
  SSID (login b6), the guest phone's detour through WLC1 (local b3), the branch office (local b4–b6), the school drill (design).

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | The vet who left | 284 | — | `wifi-open` (new; HqAir `lot`, ApCell / Client, ClientList = LogLines, PromiseRow = TagPills, Board21B WB_DECK_23B) | Lab 33 |
| 2 | title | Locking and Running Wi-Fi | 8 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 62 | — | `part-map` (reused, two parts, current 1) | — |
| 4 | plan | Class plan | 124 | — | `class-plan` intro (reused) | Labs 33–34 |
| 5 | air | Anyone in range | 168 | encryption | `air-range` (new; AirScene = ClinicAir `exam`, PacketBar, GenGrid) | — |
| 6 | wpa2 | WPA2 and the four-way handshake | 196 | encryption | `wpa2-handshake` (new; np-1-4 MsgLadder, PacketBar) | — |
| 7 | offline | Guessing at home | 175 | encryption | `offline-guess` (new; MsgLadder mini, RecordingFile, GuessBox) | — |
| 8 | wpa3 | What WPA3 changes | 257 | encryption | `wpa3-changes` (new; MsgLadder, np-1-7 StepList, GuessBox) | — |
| 9 | migrate | Tablets, old laptops and a card reader | 246 | encryption | `wpa-migrate` (new; ApCell, Client, StepList, WpsCard) | exam pin |
| 10 | psk | One passphrase for everyone | 131 | authentication | `psk-problems` (new; HqAir `lot` callback, Client badges) | — |
| 11 | roles | Three roles | 271 | authentication | `dot1x-roles` (new; RoleRow, LabStrip) | Lab 34 |
| 12 | login | One login, step by step | 363 | authentication | `dot1x-steps` (new; Ladder3, the shared Rail, CertCard) | — |
| 13 | leaver | The vet, locked out | 248 | authentication | `dot1x-leaver` (new; VsRows, HqAir `lot` callback, LogLines, PromiseRow, LabStrip) | exam pin · Lab 34 |
| 14 | guest | A network for visitors | 304 | guest | `guest-layers` (new; HqAir `guest`, StepList, np-2-1a CmdCard) | Lab 34 |
| 15 | portal | The captive portal | 365 | guest | `captive-portal` (new; MsgLadder, PhoneScreen, the shared Rail's badges, HqAir `summary`, LabStrip) | exam pin · Lab 34 |
| 16 | autonomous | Access points that stand alone | 150 | ap-types | `ap-autonomous` (new; ApCell, ConfigCard = StepList, ApGrid30) | — |
| 17 | lightweight | Split MAC | 214 | ap-types | `ap-split` (new; SplitCard, ChainStore) | — |
| 18 | join | How a lightweight access point joins | 326 | ap-types | `ap-join` (new; HqAir `join` compact, StepList, LabStrip) | Lab 33 |
| 19 | local | Where the data goes | 303 | ap-types | `ap-local` (new; HqAir `local` + `branch`, LabStrip) | Lab 33 |
| 20 | ap-compare | Autonomous vs lightweight | 192 | ap-types | `ap-compare` (new; VsRows) | exam pin |
| 21 | design | Designing for a site | 214 | compare | `wifi-design` (new; the shared Rail, VsRows `need`, OptionCards) | — |
| 22 | lookalikes | The look-alikes | 123 | compare | `wifi-lookalikes` (new; np-1-7 LookAlikes `cards`) | — |
| 23 | final | Dana's whiteboard, done | 100 | compare | `wifi-final` (new; Board21B WB_DECK_23B) | — |
| 24 | next | The map, complete | 32 | — | `part-map` closing (reused) | — |
| 25 | homework | Homework | 207 | — | `class-plan` homework (reused) | Labs 33–34 |
| | | **total** | **5,063** | ≈ 33.3 min at 152 wpm · ≈ 31.3 at 162 | | |

Scene files (R7): **np-2-3d.js** = open, air, wpa2, offline, wpa3, migrate (owns AirScene, PromiseRow, GenGrid,
RecordingFile, GuessBox, WpsCard and WB_DECK_23B, exported to f); **np-2-3e.js** = psk, roles, login, leaver, guest, portal
(owns RoleRow, Ladder3, CertCard, VsRows (exported to f), PhoneScreen, the shared **Rail** (exported to f), and **HqAir** +
`hqGeo` with all its layouts, exported to d and f); **np-2-3f.js** = autonomous, lightweight, join, local, ap-compare, design,
lookalikes, final (owns ApGrid30, SplitCard, ChainStore, OptionCards). title, map, plan, next and homework use teach.js.
(v2: np-2-3e owns HqAir and exports it to d for the open; build HqAir first, For the build 3.)

## Conventions (Part 2 additions to Part 1's list, which is assumed to be 2.2's unchanged)
2.2's conventions apply: «word» cues on the FIRST occurrence in the beat's SAY, «word#n» the n-th, keys = the normalised
word + the beat number unless «word→key»; each beat's table is its said → shown table; numbers on screen are digits, in
SAY words; never scale text (≥ 20 desktop / ≥ 19 phone); a new full-frame drawing only after the old one has gone to 0;
glows are ≥ 0.4 s soft fills + a 2–4% halo pop; lower bands hold at most two things; the phone top lane one chip at a
time, the desktop top lane start-anchored at (40, 46); every scene says what leaves; no teacher marks planned; text typed
on a cue needs ≥ 0.6 s of narration left in its beat (else it appears whole, marked "last word: whole"); CLI lines ≤ 40
characters on phones; exam pins are static narrated cards; sounds on cue keys.
- **A1 · What-ifs and attackers.** Every attacker, eavesdropper and "what most people think" path is an amber, dashed
  ghost (the color rule's "what-if"), tagged "what-if" the first time in a scene; it never shares a lane with a real
  device's name. The vet's phone is NOT a what-if: it is a real device in the story (drawn solid).
- **A2 · Locks, keys, gates.** A key chip = a secret the device holds (passphrase or session key, labelled); a padlock on a
  link = that link is protected; a gate on a lifeline or a VLAN edge = traffic is filtered there (an ACL, the
  authenticator's door, the portal). A chip stopped by a gate shows a **neutral ✕** (blocked by design).
- **A3 · Red.** Only for real faults the narration names: the vet's phone still joining ("still joins", open b1, psk b3),
  the passphrase found (offline b3) and the recorded session decrypted (offline b4), a device kicked off by a fake
  disconnect (wpa3 b3: the link's break mark; the Client's own `dropped` tag stays amber, as Part 1's spec says), WEP / TKIP
  broken (air b2), the WPS PIN giving up the passphrase (migrate b4), the guest reaching StaffPC2 (guest b3: a red tag, never a
  ✓), readable frames on an open SSID (portal b5), clients dropped when the controller goes (lightweight b4: break marks).
  **v2 (motion S4):** a tampered frame being dropped is the protection WORKING (amber flipped cell + neutral ✕, wpa2 b0), and
  roles b3's "stranger inside" is a what-if (amber).
- **A4 · Frames on air links.** Frames between a device and an AP travel as small arcs (not along a line), so a wired link
  (a straight line) and the air (arcs) never look alike; desktop arcs are KIT Chips at `s: 0.75` with ≤ 8-character text,
  phones show dots with a one-time legend.
- **A5 · Device names on phones.** Every device carries its name on phones (HqAir, RoleRow, Ladder3 heads);
  two-word names wrap to two lines rather than shrink ("card" / "reader", "Auth" / "Server" is NOT split: "AuthServer"
  is one word, 10 characters).
- **A6 · One tag per lane spot** (2.2 Part 2's A6): a new tag in a centre-lane spot replaces the tag before it (the old one
  fades in the new one's first 0.3 s) unless its row says otherwise.
- **A7 · The DockChip** reads "N · title" while a job is open and "✓ N · answer" once the narration says "done"; it never
  changes before the word, and it steps aside for a one-off callback chip (guest b2) or a question pill (local b0, phone).
- **A8 · Full-size views, never shrunk (v2, lead decision 4).** Every change of map size is a dedicated `hqGeo` layout with
  labels at full size (`lot`, `guest`, `summary`, `join` compact, `local`, `branch`) or a crop; a scene that changes layout
  mid-way either fades one to 0 first or uses `visual.enter: 'match'` (nodes glide, text stays the same size).
- **A9 · One shared Rail (v2, motion reuse).** login's four step chips, design's nine chips and portal's numbered step badges
  are ONE np-2-3e component (`Rail`: chips with p / o / hi / done, a row or column form, a single end-anchored phone chip via
  np-2-1a TopChip). ClientList = np-1-4 **LogLines** + a count Pill; PromiseRow = three np-2-1a **TagPills** in a dashed band;
  ConfigCard = np-1-7 **StepList** (`numStyle: 'none'`).

## Shared drawings: what Part 2 uses from Part 1's np-2-3.js (v2: Part 1's names and props; no new shared option)
Reused from earlier chapters AS THEY ARE (no option added): **MsgLadder**, **PacketBar**, **LabStrip**, **LogLines** (np-1-4);
**DockChip** (np-1-5); **StepList**, **LookAlikes** (np-1-7); **Board21B** (np-2-1c, with this part's deck; no `glyph2`, motion
M17); **CmdCard**, **TagPill**, **TopChip** (np-2-1a); **Dev** (type `ap` = np-1-2's Appl with the `wifi` glyph), **Link**,
**Hull**, **L3Badge**, **StoryGlyph** (np-1-6: `car`, `house`, `paper`, `person2`, `padlock`, `building`, `dashboard`, `gear`,
`stopwatch`, `coin`); **Glyph** (np-1-2: `phone`, `tablet`, `cardreader`, `printer`, `wifi`, `lock`, `globe`, `fingerprint`);
**Laptop** (np-1-8); KIT (Txt, Pill, Check, XBadge, Arrow, Burst, Chip, Ring, DanaBubble).
- **ApCell** (Part 1's spec 1) — this part uses: `x, y, s, o, hi, name, nameAt, nameO`; `ch { text, o, hi, warn }` (autonomous
  b0's "ch 1", join b6's "ch 1" / "ch 6"); `ssid { text, o, p, at }` (above the icon with `at: [x, y − 40]`, or in a gap
  where tubes or cells would cross it: open b0 under the cells, join b7 under the LAPs on phones); `cell { rx, ry, o, p, hi,
  warn }` ("cell at 35%" = `cell.o 0.35`); `arcs` (lightweight b4: 0 when the controller goes dark); `whatIf` (join b6's rogue
  AP and evil twin); [P2] options adopted by Part 1: `kind: 'lap'` (LAP1, LAP2, the branch AP, SplitCard's AP; the open's
  and psk's APs use `kind: 'ap'`), `sub`, `gate { o, text }` (roles b2–b3, guest b6), `clients { n, o, dim }` (lightweight b4).
- **Client** (Part 1's spec 2) — this part uses: `kind` 'laptop' | 'phone' | 'tablet' | 'reader' | 'printer' ([P2]); `x, y, s,
  o, hi, ghost` (the amber what-if, A1); `name, nameAt, nameO`; `to`, `linkO`, `linkP`, `flow`, `dir` (air links + frame dots,
  A4); `dropped` (amber "no Wi-Fi", never red); `tag { text, o, warn }`; [P2] `key { text, o, grey }` — v2 uses `text: ''` for
  the open's per-device key GLYPHS (motion M8c; **R10**, adopted in Part 1's v2: an empty text draws the glyph alone) — and `badge { mark, tone
  }` (psk b2's "?" on every device). The leaver b5 sensor is a local glyph in np-2-3e.
- **ClinicAir** (Part 1's spec 3, **v2 geometry**) — used ONLY for AirScene, layout `exam` AT ITS OWN COORDINATES (no
  `overrides`; R9 withdrawn): SW1 (480, 100) with Records RIGHT of it (760, 100), the exam room x 60–470, y 200–446, ExamAP
  (360, 280), VetLaptop (240, 396); phone SW1 (300, 116), Records (460, 116), room y 196–500, ExamAP (150, 262), VetLaptop
  (175, 432). Part 2's free area: desktop x 490–920 BELOW y 150, phone x 278–516 below y 180 (the attacker, the inset, the
  frame bar; checked by the layout script). No SSID text is drawn here (inside ClinicAir it would go on the room `cards`).
  ApCell's `radios` tabs (now beside the icon) are not used by this part.
- **Spectrum, ScanTable** (Part 1's specs 4–5): **not used** (no channel or BSSID columns in this part; Part 1 marked both
  optional for Part 2).
- **FeatureTracker** with `noun` (np-1-8 + Part 1's C1): **not used.** This part's thread is Dana's whiteboard, whose four jobs
  map one-to-one onto the page-1 table's last four rows (How traffic is protected = job 2, How people log in = job 1, What
  visitors get = job 3, How APs are managed = job 4); final b2 names them in that order. Two threads would compete for the
  top lane.
- **HqAir** is this part's own (Part 1's item 7; specified below).

## Part-2-only drawings (np-2-3d / e / f)
Each is linted ALONE (desktop + phone, every state, the longest text this part gives it) before the scene files use it.
Coordinates are defaults; a scene passes its own. No drawing is ever scaled (A8).
- **HqAir** + `hqGeo(P, layout)` (e, exported to d and f) — the headquarters map (Labs 31–34), SIX full-size layouts (v2,
  lead decision 4 / motion M2, M3, M11 / phone M4, M18):
  - `lot` (open, psk, leaver): a dashed outline "Headquarters" (desktop x 40–600, y 90–440; phone x 24–516, y 80–420); CoreSW
    (320, 126) / phone (270, 120) with elbow links to two unnamed APs (180, 240) / (460, 240), cells rx 120 ry 80 (phone (150,
    220) / (390, 220), rx 100 ry 70); five staff-device slots (desktop y 380 at x 110 / 210 / 320 / 430 / 530, names y 420;
    phone y 350 at x 62 / 145 / 230 / 400 / 474, names y 388, the corridor x 262–363 kept free for the vet's phone's link,
    phone N6); the SSID tag in the gap under the cells (320, 340) / (270, 300; it stays "Brightwater-Staff" on phones, where
    a longer form would cross the vet's link; "built in Lab 33" goes start (40, 128) instead); every Client named with
    `nameO: 1` (Part 1's v2 default for unnamed extras is 0); the parking lot (desktop x 630–920, bay (840, 400), the
    vet's phone (700, 330); phone y 440–560, bay (440, 530), phone (300, 520)); `children` for the ClientList, the counter,
    PromiseRow and the directory panel.
  - `guest` (guest): CoreSW (480, 140); LAP2 (630, 300), cell x 490–770; StaffPC2 at the right slot (820, 140); AuthServer
    (860, 300), name (860, 342); GuestPhone (680, 350); the dashed cloud (680, 84); WLC1 and LAP1 not drawn; the LEFT column
    (x 24–440) free for the StepList / CmdCard. Phone: CoreSW (270, 150), LAP2 (390, 330), StaffPC2 (450, 150), AuthServer
    hidden (fence tag "staff PCs + servers"), GuestPhone (410, 370), cloud (90, 290).
  - `summary` (portal b8–b9): CoreSW (240, 150), StaffPC2 (420, 150), LAP2 (240, 300) cell rx 110 ry 70, GuestPhone (290,
    350), the GUEST-IN gate on CoreSW's VLAN 30 side; the right half free for the summary card. Phone: CoreSW (270, 120),
    StaffPC2 (450, 120), LAP2 (330, 236) no cell, name right (360, 243), GuestPhone (150, 270), gate (300, 170).
  - `join` COMPACT (join): WLC1 (110, 140), CoreSW (340, 140), LAP1 (210, 300), LAP2 (460, 300), cells rx 110 ry 80 (x
    100–570), StaffLaptop slot in a cell; the right side (x 600–920) free for the step list; the band under the map (x 40–570)
    for the offer card / aid / LabStrip. Phone: WLC1 (90, 150), CoreSW (270, 150), LAP1 (150, 330), LAP2 (390, 330), LAP names
    right of the icons (180, 337) / (420, 337), names / addresses in full ("10.61.60.2" ≈ 105 wide).
  - `local` (local b0–b3): CoreSW (480, 140), WLC1 (150, 140) on Gi0/1, StaffPC2 at the right slot (820, 140), LAP1 (330,
    300), LAP2 (630, 300), StaffLaptop (290, 350), GuestPhone (680, 350) (clients inside their cells, motion S12), names 36
    under. Phone: as `join` + StaffLaptop (140, 370), GuestPhone (410, 370), StaffPC2 (450, 150). Entered with `visual.enter:
    'match'` from `join` (nodes glide 0.6 s).
  - `branch` (local b4–b6): a box "Headquarters" (x 40–360, y 120–420) with ONLY WLC1 (110, 220) and CoreSW (280, 220); a box
    "branch office" (x 560–920, y 120–420) with an AP (630, 300), a switch (760, 300), a printer (870, 300); the WAN link at y
    270; the cloud (740, 84). Phone: HQ box y 80–250 (WLC1 (130, 170), CoreSW (390, 170)), WAN link x 270, y 250–360,
    branch box y 360–600 (AP (110, 450), switch (270, 450), printer (430, 450)), cloud (440, 296).
  - Props: `{ P, t, reduced, layout, o, nodes: { id: { o, hi, nameO } }, links: { id: { o, hi, dash, label } }, hulls: { v60,
    v30, v10 }, tubes: { lap1, lap2: { p, o, lock, labels: [above, below] } }, gates: { guestIn: { o, text, sub } }, chips:
    [{ path, p, text, tag }], fence (0..1, tag), cloud ({ o, dashed, label }), l3 (0..1), portTagAt: { gi01: 0.3 | 0.85 } }`.
    Tubes (CAPWAP) are two parallel lines 10 apart along LAP → CoreSW → WLC1; their labels sit ABOVE (y − 26) and BELOW (y +
    32) the WLC1–CoreSW span, never on it, and the Gi0/1 port tag moves to 85% along the link while tubes show (motion M16);
    on phones only "CAPWAP" sits on the span and the ports go in a band legend (phone M15 / M17).
- **AirScene** (d) — ClinicAir `exam` (AS IS, v2 geometry) + `children`: the "main clinic · Part 1" tag (desktop (60, 186),
  phone (24, 182)), the wired inset (desktop x 600–880, y 170–230; phone the band y 520–580; b0 only, fading at «Wi-Fi»), the
  range circle (desktop r 420 from ExamAP (360, 280); phone r 390 from (150, 262)), the what-if attacker + tag + counter
  outside the wall (desktop (640, 320 / 372 / 400); phone (400, 330 / 372 / 400)), the frame bar (desktop x 520–900, y
  220–276; phone band y 520–570). Props: `{ P, o, inset, ghostHand, range, attacker, counter: { n,
  scrambled }, arcs (0..1), scramble (0..1) }`.
- **ClientList** (d) — np-1-4 **LogLines** (title "Client log" + six example entries "…a1:4c · knows the passphrase ✓", tagged
  "example") + a count Pill; a retype state (leaver b1: "dana · 08:02", "tablet-1 · 08:05", "vet1 · 08:15"). Desktop x 640–920,
  y 90–276 (open) / y 456–540, three entries visible (leaver); phone an opaque card x 24–516, y 96–380.
- **PromiseRow** (d, used in e) — three np-2-1a **TagPills** in a dashed band: "1 change", "1 person out" (+ a neutral ✕ person
  glyph), "0 others touched ✓"; each with `p` and `tick`. Desktop x 120–840, y 456–512; phone TWO rows: pills 1 + 2 centred
  on y 578, pill 3 on y 622 (phone M8).
- **GenGrid** (d) — the 2 × 2 "generation × form" grid with two brackets and two side tags. Desktop x 280–900, y 150–420 (the
  left tag two lines end-anchored (266, 286 / 310), the top tag (590, 108)); phone x 24–516, y 120–480 (cells and subs two
  lines, ≤ 16 characters a line).
- **RecordingFile** (d) — a file chip "recorded join" that opens to two lines "msg 1: number 1" / "msg 2: number 2 + proof"
  (phone "msg 1: no. 1" / "msg 2: no. 2 + proof") (SME M2), can take a passphrase chip, show its frames scrambled or decrypted
  (red "readable"), or a neutral ✕ on its proof line. Desktop ≈ 200 × 120; phone ≈ 220 × 110.
- **GuessBox** (d) — the guessing loop: title "offline, at home", a "guess:" line (retypes), "f(guess, numbers) →" + a result
  chip, a compare slot (≠ neutral ✕ / = red "found"), a counter ("millions / second" or wpa3 b1's slow "1 guess per
  exchange"). Desktop x 520–920, y 320–440; phone x 24–516, y 450–570.
- **WpsCard** (d) — "WPS: Wi-Fi Protected Setup": a button that presses, eight digit boxes splitting 4 | 4 ("checked
  separately") and filling half by half, a clock tag, a passphrase chip that pops out, an "off" switch. Desktop x 240–720, y
  150–420; phone x 24–516, y 200–480.
- **WB_DECK_23B** (d, exported to f) — np-2-1c `Board21B` deck: 1 "Vet who left" / ["one passphrase", "phone still joins"] (line
  2 `fault`) / glyph `phone` / answer ["802.1X: disable", "one account"]; 2 "New tablets" / ["tablets: WPA3", "2 old laptops +",
  "reader: WPA2 only"] (three lines, as WB_DECK_21B card 4; no glyph2) / glyph `tablet` / answer ["reader: own network",
  "Staff: transition"]; 3 "Waiting room" / ["internet only", "terms first"] / glyph `globe` / answer ["guest VLAN + ACL", "+
  captive portal"]; 4 "A dozen APs" / ["log into each one?", "every change"] / glyph `wifi` / answer ["controller +",
  "lightweight APs"]. Titles ≤ 12 characters, phone lines ≤ 19. Final b2 adds one tag per card at card y 184 ("know who logs
  in", "protect the frames", "keep visitors apart", "one place for APs") and a dashed frame "one idea" (motion M12). The open's
  two file tags: desktop start x 620, y 150 / 174 and 230 / 254; phone under WB21_PHONE (24, 556 / 582).
- **RoleRow** (e) — three device slots (desktop x 160 / 480 / 800, y 220; phone x 100 / 270 / 430) with an air link and a
  wired link, a title, three name slots (y 300 / phone y 296, slot 3 "Authentication" / "server" end-anchored at 516 on
  phones), subs, a ghost label slot (roles b1), the AP's gate, reply chips, the desktop directory card (x 700–920, y 96–150)
  or the phone band directory (y 584–610), and the headquarters relabel (device names on their own line above the role
  names; WLC1's controller box; "10.61.10.5" in full).
- **Ladder3** (e) — a three-actor message ladder (MsgLadder's look): heads with role subs (desktop x 140 / 480 / 820, heads y
  100; phone x 90 / 270 / 450, the left head start-anchored at 26, the right end-anchored at 512, name lines y 88 / 110, role y
  132); span labels at y 160 / 166; FIVE row slots (desktop y 214 / 258 / 302 / 346 + a compact four-arrow handshake block y
  390–440 at a 16 pitch; phone y 200–338 + the block y 352–400) (motion M4 / phone M11); rows `{ from, to, label, p, o, relay,
  lock, blocked }`, reusable slots; a gate on the middle lifeline; a TLS tube actor 0 → 2; a seal slot per head.
- **Rail** (e, exported to f) — ONE chip-rail component (A9): login's four step chips (top lane; the b9 form slides them to the
  centre at 24 / 800), design's nine chips (two desktop rows; phone 3 × 3 with "last class" / "today" end-anchored at the rows'
  right ends) and portal's step badges ("1"–"5" at desktop x 120 / phone x 24, one per spoken step); the phone single-chip form
  via np-2-1a TopChip.
- **CertCard** (e) — a card with a seal ("digital ID card", "signed by a trusted authority"), a padlock "https" tag, a 40-unit
  seal form, a neutral ✕ state. Desktop ≈ 170 × 62 in the band; phone 150 × 90 centred (270, 560).
- **VsRows** (e, exported to f) — the two-column comparison (desktop label x 60, columns centred x 430 / 760, rows at a 56
  pitch, two-line cells allowed; phone one stacked card per row from y 96 at an 86 pitch, the last card 110 tall when it needs
  three lines, short column names "PSK" / "Ent.", "Auto" / "Light", ≤ 38 characters a line). Mode `need`: "Need" / "Choice".
- **PhoneScreen** (e) — a phone outline (desktop x 690–910, y 110–420; phone x 150–390, y 462–650) whose screen shows two-line
  texts ≤ 17 characters ("Welcome" / "accept the terms", "Brightwater-Guest" / "Accept the terms", "code: ____", "certificate" /
  "warning" with a triangle, a gear glyph).
- **ApGrid30** (f) — 30 small AP icons (desktop 6 × 5, x 300–900, y 110–420; phone 5 × 6, x 60–480, y 110–470), channel
  numbers at 19 under each, a visiting cursor over 3.5 s with a "1 … 30" counter, per-icon dim / lit / amber states.
- **SplitCard** (f) — an AP (left; with its cell and `clients` for lightweight b4) and a controller box (right) with duty lists
  (the AP's three rows; the controller's three rows "configuration", "channels + power", "roaming"), a divider "split MAC", a
  second controller box for "a pair" (desktop beside it (860, 220); phone below it (410, 300)).
- **ChainStore** (f) — three shop fronts (StoryGlyph `building`), a till (StoryGlyph `coin`) per branch with ONE label on the
  middle till and a bracket under all three, a head office above with arrows, a "closed" sign, a ghost corner shop (90, 200)
  with its tag start (40, 250), mapping tags (phone in the band).
- **OptionCards** (f) — three lettered cards A / C / D in the band (desktop x 60–920, y 456–512; phone three two-line rows y
  490–634), each a title that can take a neutral strike and a reason; the answer card above reads "B ✓".
### 1 · open — The vet who left (`wifi-open`, new; HqAir `lot`, ApCell + Client, ClientList (np-1-4 LogLines), PromiseRow, Board21B WB_DECK_23B)
- v2 (lead decision 1): the whole story happens at HEADQUARTERS, where Labs 33 and 34 build it; no main-clinic device and no
  main-clinic passphrase on this picture (SME M1 / phone M1 / beginner M3 resolved by the story change).

Set from frame 1 (nothing named yet): HqAir `lot`: the dashed outline "Headquarters" (desktop x 40–600, y 90–440; phone x
24–516, y 80–420), CoreSW at the top (desktop (320, 126); phone (270, 120)) and two access points (ApCell `kind: 'ap'`, no
names: they become LAP1 / LAP2 only in roles b6 and join) with their cells at 35% (desktop (180, 240) / (460, 240), rx 120
ry 80; phone (150, 220) / (390, 220), rx 100 ry 70); the five staff-device slots on the bottom row empty (desktop y 380 at x
110 / 210 / 320 / 430 / 530; phone y 350 at x 62 / 145 / 230 / 400 / 474, leaving a corridor at x 262–363 for the vet's
phone's air link, phone M27e / N6 / motion M8d); the parking lot to the right (desktop x 630–920, bay (840, 400)) / below (phone
y 440–560, bay (440, 530)) empty. The top lane is free.

b0 SAY: "A vet left Brightwater's headquarters last week, on bad terms. This morning the vet's car is back in the parking lot, and the staff Wi-Fi here has one more phone on it than it should."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «vet» | a vet left | a tag "a vet left last week" in the parking lot, start (650, 120) | start (24, 470) |
| «headquarters» | at headquarters | the outline's label "Headquarters" types (56, 112) | (40, 102) |
| «terms» | on bad terms | the tag's second line "on bad terms" (650, 144) | (24, 494) |
| «car» | the vet's car | the car (StoryGlyph `car`) slides into the bay (0.6 s) | = |
| «morning» | this morning | the five staff devices fade in (0.15 s apart; names "tablet", "tablet", "StaffLaptop", "laptop", "printer" at y 420; phone one word each at y 388, "laptop" for StaffLaptop) | = |
| «Wi-Fi» | the staff Wi-Fi | both cells to full; the SSID tag "Brightwater-Staff" types in the gap UNDER the cells (320, 340) (motion S6) | (270, 300) |
| «phone» | one more phone | the vet's phone (Client `phone`) beside the car, desktop (700, 330) | (300, 520) |
| «should» | than it should | the phone's dashed air link to the right AP draws (0.5 s); the counter in the parking-lot column, two lines start (640, 196) / (640, 220): "on Brightwater-Staff: 6" / "staff devices: 5" (last word: whole) | two lines end-anchored (510, 104) / (510, 128): "on Wi-Fi: 6" / "staff: 5" (phone M27a) |

b1 SAY: "Why does that phone still get in? The staff Wi-Fi uses one passphrase for everyone, typed into every staff device. The vet's phone saved it too, so it still works. You'll build this exact network, passphrase and all, in Lab thirty-three."
- v2: no lab history is claimed for the passphrase (SME M1, lead decision 1); Lab 33 is where the learner builds this PSK WLAN.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Why» | why does it get in | a "?" pill on the phone's link (680, 290); the b0 tags fade (phone) | the b0 tags fade; "?" ON the link (316, 466) (phone N1) |
| «passphrase» | one passphrase | a key chip "one passphrase" at the outline's centre (320, 300) | start (24, 446), left of the vet's link (phone N3) |
| «everyone» | for everyone | text-free key GLYPHS (Client `key { text: '' }`) fly to the five devices (0.15 s apart, 1.0 s) (motion M8c) | glyphs at y 322 above each device (phone M27e) |
| «typed» | typed into every device | the five glyphs glow in turn | = |
| «saved» | the phone saved it | a sixth glyph lands on the vet's phone and glows | = |
| «works» | it still works | the "?" fades; the phone's link goes solid; a red tag "still joins" (a real fault, A3) start (650, 380) (last word: whole) | end-anchored (276, 506), left of the phone (phone N2 / motion N2) |
| «thirty-three» | Lab thirty-three | the SSID tag's line extends to "Brightwater-Staff · Lab 33" (320, 340) (motion N1) (last words: whole) | the SSID tag stays short (its longer form would cross the vet's link); a line "built in Lab 33" start (40, 128), under "Headquarters" (phone N3) |

b2 SAY: "And the Wi-Fi can't even tell us which device is the vet's. Every device proved the same thing: it knows the passphrase. The log shows six MAC addresses, and nothing else."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «tell» | can't tell which | the counter and the b0 tags fade; ClientList (np-1-4 LogLines, title "Client log" + a count Pill) slides in over the parking lot's top (x 640–920, y 90–276): six example MAC entries ("…a1:4c" style, tagged "example") | the outline dims to 40%; ClientList on an opaque card x 24–516, y 96–380, entries at a 40 pitch |
| «Every» | every device | each entry's second part types "knows the passphrase ✓" (0.15 s apart, ≤ 1.2 s) | = |
| «same» | the same thing | the six ✓ glow together | = |
| «log» | the log | the title glows | = |
| «six» | six MAC addresses | the count Pill "6" | = |
| «else» | nothing else | a "?" tag under the list "which one is the vet?" (780, 304) (last word: whole) | (270, 412) |

b3 SAY: "Most people's first fix is to change the passphrase. That does lock the vet out, but count the cost: every tablet, laptop and printer needs the new one, and until each is updated, it's off the network. And when the next person leaves, you do it all again."
- v2: "card reader" removed from this list (the reader is job two's device, not a headquarters staff device).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fix» | the first fix | ClientList fades (0.4 s); an amber ghost tag "change the passphrase?" in the parking-lot column, start (650, 140) (motion M8e) | outline to full; tag end-anchored (292, 462), left of the vet's link (phone N4) |
| «lock» | locks the vet out | the phone's link dashes with a neutral ✕; "still joins" fades | = |
| «cost» | count the cost | under the ghost tag "devices to update: 5" (650, 166) | end-anchored (292, 488) |
| «tablet» | every tablet | the two tablets' key glyphs grey and an amber "update" tag replaces each (0.2 s apart) | "update" at y 322 (6 ch, fits the 90 pitch) |
| «laptop» | laptop | StaffLaptop's and the laptop's | = |
| «printer» | printer | the printer's | = |
| «off» | off the network | the five devices' air links dash amber | = |
| «person» | the next person leaves | an amber ghost person glyph walks out of the outline's left edge (60, 400) | (40, 400) |
| «again» | do it all again | an amber loop arrow round the device row, tag "next leaver: again" (320, 470) (last words: whole) | (270, 600) |

b4 SAY: "By the end of today's class, you'll have a better way: one change, one person locked out, and nobody else touched."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «better» | a better way | the picture dims to 40% (amber tags fade); PromiseRow's dashed band frame (x 120–840, y 456–512) | two rows in y 560–640 (phone M8) |
| «change» | one change | TagPill 1 "1 change" | row 1 left |
| «person» | one person locked out | TagPill 2 "1 person out" + a neutral ✕ person glyph | row 1 right |
| «touched» | nobody else touched | TagPill 3 "0 others touched ✓" (last word: whole) | row 2, centred y 622 |

b5 SAY: "That's the first job on Dana's whiteboard. Here are the other three."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «first» | the first job | the picture and PromiseRow fade to 0 (0.4 s) while Board21B draws, card 1 solid: "Vet who left", lines "one passphrase" / "phone still joins" (fault: red text), glyph `phone` | WB21_PHONE board (x 24–516, y 70–530) |
| «three» | the other three | cards 2–4 as dashed outlines with their numbers only (last word: whole) | = |

b6 SAY: "Two: Brightwater's new tablets can use WPA3, the newest Wi-Fi security, but two older staff laptops and the card reader only know the older WPA2. Can they all share one network?"
- v2 (lead decision 2: page 8's new worked example). No location is named: job two is the chapter's generic upgrade.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Two» | job two | card 2 solid "New tablets", glyph `tablet` | = |
| «WPA3» | tablets: WPA3 | line 1 "tablets: WPA3" | = |
| «laptops» | two older laptops | line 2 "2 old laptops +" | = |
| «reader» | and the card reader | line 3 "reader: WPA2 only" (Board21B's three-line card form, as WB_DECK_21B card 4; no glyph2, motion M17) | = |
| «WPA2» | only the older WPA2 | lines 2–3 glow | = |
| «share» | share one network? | card 2 glows | = |

b7 SAY: "Three: here at headquarters, the waiting room wants Wi-Fi for visitors. They get the internet, and nothing of ours, after they accept our terms."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Three» | job three | card 3 solid "Waiting room", glyph `globe` | = |
| «headquarters» | here at headquarters | file tag 1 beside the board: "Headquarters · Lab 34" (620, 150) / "(cards 1 and 3)" (620, 174) | under the board (24, 556): "Headquarters · Lab 34 (cards 1, 3)" |
| «internet» | the internet | line 1 "internet only" | = |
| «ours» | nothing of ours | line 1 glows | = |
| «terms» | accept our terms | line 2 "terms first" (last word: whole) | = |

b8 SAY: "And four: headquarters will end up with a dozen access points. In Dana's words: I'm not logging into a dozen access points every time a password changes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | job four | card 4 solid "A dozen APs", glyph `wifi` | = |
| «headquarters» | headquarters | card 4's title glows; file tag 2 "Headquarters · Lab 33" (620, 230) / "(card 4)" (620, 254) | (24, 582) "Headquarters · Lab 33 (card 4)" |
| «Dana's→danas8» | in Dana's words | a DanaBubble by card 4 "not a dozen logins!" (780, 330) | omitted (the card glows) |
| «logging» | logging into each | line 1 "log into each one?" | = |
| «changes» | every time it changes | line 2 "every change" (last word: whole) | = |

b9 SAY: "Locking the air, logging people in, visitors, and many access points. That's today's class."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Locking» | locking the air | card 2 glows (encryption comes first today) | = |
| «logging» | logging people in | card 1 glows | = |
| «visitors» | visitors | card 3 glows | = |
| «many» | many access points | card 4 glows | = |
| «class» | today's class | the two file tags fade (0.4 s); the board stays | = |

Motion: one main mover per beat (the car and the extra phone → the key glyphs flying out → the client log → the cost of
the wrong fix → the promise row → the board → one card per beat). Longest run with nothing new: ≤ 12 words ("Motion plan
check").
Phone: HqAir `lot` phone geometry (above); the ClientList as an opaque card over the dimmed outline; PromiseRow as two rows
in y 560–640; the board in WB21_PHONE with the two file tags under it (≤ 36 characters each).

### 2 · title — Locking and Running Wi-Fi (`title-icons`)
visual: `{ kicker: 'Network+ · Chapter 2.3 · Part 2', title: 'Locking and Running Wi-Fi', sub: 'WPA2 and WPA3, PSK and
802.1X logins, guest networks, and controllers.', icons: ['lock', 'fingerprint', 'globe', 'wifi'], pill: { text: 'Part 2
of 2', cue: 'part0' } }`. The title is 25 characters, so it wraps on both layouts (desktop two lines at 72: "Locking and" /
"Running Wi-Fi"; phone two lines at 54), as long titles already do (Phase 222). It names neither lab ("A Controller Takes
Over", "Logins for Staff, a Lobby for Guests").

b0 SAY: "This is chapter two point three, part two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| (set) | — | icons, kicker, title and the sub from frame 1 | sub on three lines (≤ 32 characters each) |
| «part» | part two | the "Part 2 of 2" pill | under the sub |

Motion: one mover. Longest run with nothing new: 6 words.

### 3 · map — The chapter map (`part-map`, two parts, current 1)
visual: Part 1's `CHAPTER_2_3_MAP` (Part 2's items in teaching order = page order: 'Encryption: WPA2 and WPA3', 'Logins:
PSK and 802.1X', 'Guest networks', 'Controllers and lightweight APs'), current: 1, previewCue 'mins', minutesCue 'mins',
doneParts: true, donePop: 'last', recap: { part: 0, chips: [['1 · 6 · 11', 'ch0'], ['DFS: radar', 'dfs0'], ['ESSID ≠
BSSID', 'bss0']] } (suggested to Part 1: on their words below), itemCues ['i1', 'i2', 'i3', 'i4'], brightenCues { today: 1 }.
Desktop: two cards (≈ 428 units each); the longest Part 2 item "• Controllers and lightweight APs" (33 characters ≈ 362 units
at 20 / 700) fits one line. Part 1's card holds seven items + three chips: 70 + 28 + 18 + 10 × 27 = 386 > 372, so the
chips REPLACE Part 1's last three item lines in turn (the phone's chip behaviour, on desktop too) — **for Part 1 to
confirm** (it owns the card's geometry). Phone: Part 2's card open (four items at a 34 pitch), Part 1 compact under it with
each chip replacing its one line in turn.

b0 SAY: "Here's the map: class two of two. Last class was the air itself: bands and channels, with one, six and eleven; DFS, which steps aside for radar; and names, where one ESSID can cover many BSSIDs."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Here's→here» | here's the map | "You are here" on Part 2 | = |
| «class→mins» | class two of two | "about N min" on both cards; Part 2's four items at 35% | = |
| «Last→last» | last class | Part 1's ✓ pops (donePop) | = |
| «eleven→ch0» | one, six and eleven | chip 1 "1 · 6 · 11" | replaces Part 1's compact line |
| «radar→dfs0» | DFS steps aside for radar | chip 2 "DFS: radar" | replaces chip 1 |
| «BSSIDs→bss0» | one ESSID, many BSSIDs | chip 3 "ESSID ≠ BSSID" (last word: pops whole) | replaces chip 2 |
Also on the words: «channels» Part 1's card glows once.

b1 SAY: "Today: encryption with WPA2 and WPA3, logins with a passphrase or with eight oh two dot one X, guest networks, and controllers with lightweight access points."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Today→today» | today | Part 2's card glows | = |
| «encryption→i1» | encryption | item 1 to full | = |
| «logins→i2» | logins | item 2 | = |
| «guest→i3» | guest networks | item 3 | = |
| «controllers→i4» | controllers | item 4 | = |
| «lightweight» | lightweight APs | item 4 glows (last word but one) | = |
Also on the words: «passphrase» item 2 glows.

Motion: one card, chip or line per cue. Longest run with nothing new: ≤ 12 words.

### 4 · plan — Class plan (`class-plan` intro)
Rows from `classPlan()` with Part 1's PATHS block: 8 rows, `previewRows: true`, labDesc = Part 1's `LAB_DESC_2_3` ('Two APs,
one name, roaming' · 'Controller + lightweight APs' · 'Staff logins + guest VLAN'), `doneO: 0.8` (2.2 Part 2's), no
`doneSummary`. rowCues ['prev1', 'prev2', 'prev3', 'today', 'p', 'l33', 'l34', 'quiz']; **labSlots { cue: 'labs' }** (v2,
motion M1a: no `chainCue`, which teach.js can never show once Lab 33's row has lit; 2.2 Part 2 shipped the same); lineCues {
p: { desc: 'enc0' }, l33: { desc: 'd33', opens: 'o33' }, l34: { desc: 'd34', opens: 'o34' } }; rowDesc { p: { d: 'encryption ·
logins · guests · AP types · design', p: ['p8 WPA · p9 logins', 'p10 guests · p11 APs · p12 design'] }, quiz: { p: '80% finishes
the chapter' } } (2.2's two-line phone pages row; phone S3: the design page named); subCues { quiz: 'eighty3' }; videoShort {
2: 'Locking and running Wi-Fi' }; labLabel { 'ch2-3-logins-and-guests': 'Lab 34: Logins for Staff' }; **descAppend { prev3: { d:
[' · not this file', 'thirtytwo1'] } }** (v2, motion M1b: an existing option; desktop only, phone M23: the phone row has no
room, so the phone shows Lab 33's "opens" line glowing instead); rowPulse { design0: 'p', saved1: 'l33', thirtyone1: 'l33',
thirtytwo1: 'l33', lightweight1: 'l33', thirtythree2: 'l34', themselves2: 'l34', visitors2: 'l34', finishes3: 'quiz' }.
**Heights (v2, motion M18 / lead decision 3): 2.2 Part 2 as BUILT (ch-2-2b-lesson.js line 257): `{ d: [38, 38, 38, 49.5, 66,
58, 58, 49.5], p: [48, 48, 62, 58, 80, 80, 80, 64] }`** (the phone quiz row at 64 draws its second line).

b0 SAY: "You've done part one, pages one to seven, and Lab thirty-two. This video is today's class. Then your homework: pages eight to twelve, on encryption, logins, guest networks, and access point types, and the chapter's design page."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one→prev1» | part one done | row 1 "Class: video part 1" lights and ticks ✓ | = |
| «seven→prev2» | pages one to seven | row 2 "Read pages 1–7" ticks | = |
| «thirty-two→prev3» | Lab thirty-two | row 3 (Lab 32) ticks | = |
| «video→today» | today's class | row 4 "Class: video part 2" highlighted | sub "Locking and running Wi-Fi" |
| «eight→p» | pages eight to twelve | row 5 "Read pages 8–12" | = |
| «encryption→enc0» | the topics | its description types (≈ 48 characters, 1.4 s) | two lines "p8 WPA · p9 logins" / "p10 guests · p11 APs · p12 design" |
| «design→design0» | the design page | the pages row glows (pulse only) | = |

b1 SAY: "Then two labs. Lab thirty-three, A Controller Takes Over, opens the core switch file you saved in chapter two point two's Lab thirty-one, not your Lab thirty-two file. You'll add a controller and two lightweight access points, and push one network to both."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «labs→labs» | two labs | two dashed lab-row outlines | = |
| «thirty-three→l33» | Lab thirty-three | row "Lab 33: A Controller Takes Over" | = |
| «opens→o33» | opens the core switch file | "opens brightwater-2-2-core.pkt" types (1.0 s) | line 3 (31 characters) |
| «saved→saved1» | the file you saved | the row pulses | = |
| «thirty-one→thirtyone1» | from Lab thirty-one | the row pulses | = |
| «thirty-two→thirtytwo1» | not your Lab 32 file | Lab 32's row (already done, at 80%) gets " · not this file" typed onto its description (descAppend) and Lab 33's row pulses | Lab 33's "opens brightwater-2-2-core.pkt" line glows (rowPulse); the words are in the subtitle (phone M23) |
| «controller→d33» | what you'll do | "~60 min · Controller + lightweight APs" types | line 2 (38 characters) |
| «lightweight→lightweight1» | two lightweight APs | the row pulses | = |
| «both→both1» | one network to both | the row glows (pulse only) | = |

b2 SAY: "Lab thirty-four, Logins for Staff, a Lobby for Guests, continues Lab thirty-three's file. Staff log in as themselves through a RADIUS server, the server that checks logins, and visitors get their own network."
- v2 (beginner S3): "RADIUS server" glossed on first use.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-four→l34» | Lab thirty-four | row "Lab 34: Logins for Staff" (`labLabel`) | = |
| «thirty-three's→thirtythree2» | continues Lab 33's file | the Lab 34 row pulses right after Lab 33's (motion M1: rowPulse instead of the chain arrow) | = |
| «file→o34» | Lab 33's file | "opens brightwater-2-3-wlc.pkt" types | line 3 (30 characters) |
| «themselves→themselves2» | staff log in as themselves | the row pulses | = |
| «RADIUS→d34» | through RADIUS | "~60 min · Staff logins + guest VLAN" types | line 2 (35 characters) |
| «visitors→visitors2» | visitors | the row glows | = |

b3 SAY: "Then the chapter quiz. Eighty percent finishes chapter two point three."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «quiz→quiz» | the chapter quiz | row 8 "Chapter quiz" | = |
| «Eighty→eighty3» | eighty percent | its sub "80% finishes the chapter" types (subCues) | the 64-unit row shows it |
| «finishes→finishes3» | finishes the chapter | the row glows | = |

Motion: one row or line at a time. Longest run with nothing new: ≤ 12 words.
Phone: 2.2 Part 2's shipped heights (478); Lab 33's row = "Lab 33: A Controller Takes Over" + "~60 min · Controller +
lightweight APs" (38) / "opens brightwater-2-2-core.pkt" (31); Lab 34's row = "Lab 34: Logins for Staff" + "~60 min ·
Staff logins + guest VLAN" (35) / "opens brightwater-2-3-wlc.pkt" (30); nothing within 24 units of an edge.

### 5 · air — Anyone in range (`air-range`, new; AirScene = ClinicAir `exam`, PacketBar, GenGrid, DockChip)
Set from frame 1: AirScene = Part 1's ClinicAir `exam` at its own coordinates, **Part 1's v2 geometry** (no overrides, no
shared option): SW1 (480, 100) and Records RIGHT of it (760, 100) with the `rec` link above y 150; the exam room's dashed
outline is "the wall" (desktop x 60–470, y 200–446; phone x 24–262, y 196–500) with ExamAP (ApCell, `cell.o` 0.35; desktop
(360, 280), phone (150, 262)) and VetLaptop (Client laptop, named with `nameO: 1`; desktop (240, 396), phone (175, 432)), all
named; no SSID text (inside ClinicAir that would go on the room `cards`, unused here); the waiting room at 0, so the outside
is Part 1's free area: desktop x 490–920 BELOW y 150, phone x 278–516 below y 180. A wired inset (desktop x 600–880, y
170–230; phone in the band y 520–580, x 40–300: a switch and a PC with a cable) at 0, arriving on its word and fading at
«Wi-Fi» on both layouts (motion M7a–b). This scene is the main clinic on its own picture, and the narration says so
(teacher N1).

b0 SAY: "Take the main clinic's exam room, from last class. Let's start with what protects every frame in the air, because job two depends on it. On a cable, an eavesdropper needs to get to the cable. On Wi-Fi, anyone within range, in the parking lot or the next office, can record every frame."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «clinic's→clinic0» | the main clinic's exam room | a tag "main clinic · Part 1" above the room's outline, start (60, 186); it fades at b2 «history» | start (24, 182) |
| «protects» | what protects every frame | ExamAP's cell brightens to 60% | = |
| «job» | job two depends on it | DockChip "2 · New tablets" arrives in the top lane, start (40, 46) (motion S3: on its word) | end-anchored (516, 46) |
| «cable» | on a cable | the wired inset fades in; a frame chip runs inside its cable (0.8 s) | = (band y 520–580) |
| «eavesdropper» | must reach the cable | an amber ghost hand touches the inset's cable, tag "must reach the cable" under the inset (740, 250) | tag start (40, 604) |
| «Wi-Fi» | on Wi-Fi | the inset fades (both layouts); labelled frame Chips arc between ExamAP and VetLaptop (A4, looping 1.2 s) | the inset fades; frame dots on VetLaptop's air link |
| «range» | anyone within range | a dashed range circle grows from ExamAP (360, 280) to r 420 (0.8 s): the attacker, its tag and counter all sit inside it (checked) | from ExamAP (150, 262) to r 390, so the tag and counter sit inside it (motion N7, checked) |
| «parking» | the parking lot | an amber what-if attacker (Client laptop, ghost) outside the wall (640, 320), tag "anyone in range" (640, 372) | (400, 330), tag (400, 372) |
| «office» | the next office | a ghost tag "next office →" start (500, 474), under the room | omitted (spoken) |
| «record» | can record every frame | a counter "recorded: 0" under the attacker (640, 400) counts with each arc (≥ 1 per second) | (400, 400) |

b1 SAY: "Encryption scrambles each frame, so only devices with the right key can read it. Everyone nearby still records the frames, but they record nonsense."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «scrambles» | encryption scrambles each frame | a PacketBar in the free right half (x 520–900, y 220–276): "header" `hdr` + "data" `enc`, its data scrambling (motion M7c) | one-row bar x 24–516, y 520–570 (the band, now free) |
| «key» | the right key | key chips (Client `key`) on ExamAP and VetLaptop | = |
| «read» | only they can read it | VetLaptop's arriving frame unscrambles with a ✓ | = |
| «records» | everyone still records | the counter keeps rising | = |
| «nonsense» | they record nonsense | the counter retypes "recorded: scrambled" (last word: whole) | = |

b2 SAY: "The history fits in one line. WEP, from nineteen ninety-nine, and the stopgap WPA with TKIP were both broken, and they're obsolete. If you see them, replace them."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «history» | the history | AirScene fades to 0 (0.4 s); a timeline axis draws at y 300 (x 80–880) | axis y 300, x 40–500 |
| «WEP» | WEP, 1999 | chip "WEP · 1999" (160, 300) | (110, 300) |
| «TKIP» | WPA with TKIP | chip "WPA (TKIP)" (360, 300) | (270, 300) |
| «broken» | both broken | a red ✕ on each (a real flaw) | = |
| «obsolete» | obsolete | both dim to 50%, tag "obsolete" under them (260, 344) | (190, 344) |
| «replace» | replace them | an arrow to an empty dashed slot (620, 300) (0.4 s) | slot (430, 300) (phone S7) |

b3 SAY: "Today the choices are WPA2, from two thousand four, and WPA3, from two thousand eighteen. Each comes in two forms: Personal, with one shared passphrase, and Enterprise, with a login for each person."
- v2 (beginner M1): "passphrase", one word for the Personal secret everywhere.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «WPA2» | WPA2, 2004 | the slot fills "WPA2 · 2004" (620, 300); chip sub "IEEE 802.11i" (620, 326) | the old chips and "obsolete" slide off left; the axis re-centres: "WPA2 · 2004" (170, 300) |
| «WPA3» | WPA3, 2018 | chip "WPA3 · 2018" (800, 300) | (370, 300) |
| «forms» | two forms | the timeline fades; GenGrid draws (x 280–900, y 150–420): row heads "WPA2" / "WPA3", two empty column slots | x 24–516, y 120–480 |
| «Personal» | Personal | column 1 head "Personal" | = |
| «shared» | one shared passphrase | its sub "one shared passphrase" | two lines "one shared" / "passphrase" |
| «Enterprise» | Enterprise | column 2 head "Enterprise" | = |
| «person» | a login per person | its sub "a login per person" (last word: whole) | two lines "a login" / "per person" |

b4 SAY: "Two separate choices. The generation, WPA2 or WPA3, decides how well the frames are protected. Personal or Enterprise decides who gets in, and that's the next part of today's class."
- v2 (motion S2): the four cells land on «separate», so "two separate choices" arrives with all four combinations drawn.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «separate» | two separate choices | the four cells type "WPA2-Personal", "WPA2-Enterprise", "WPA3-Personal", "WPA3-Enterprise" (0.15 s apart); a bracket under the row heads and another over the column heads | cells two lines each ("WPA3-" / "Enterprise") |
| «generation» | the generation | the row heads glow; a two-line tag end-anchored (266, 286 / 310): "how well frames" / "are protected" (motion M7f) | start (24, 512 / 536) |
| «protected» | protected | a ✓ lock glyph on the tag | = |
| «Personal» | Personal or Enterprise | the column heads glow; tag "who gets in" (590, 108) | (270, 104) |
| «next» | the next part of class | the Enterprise column dims to 40% with "next: logins" | = |

Motion: one main mover per beat (the cable and the air → the scramble → the history → the grid → the brackets). Longest
run with nothing new: ≤ 12 words.
Phone: ClinicAir `exam`'s v2 phone geometry (SW1 (300, 116), Records (460, 116), room x 24–262 y 196–500, ExamAP (150, 262),
VetLaptop (175, 432)); the outside is x 278–516 below y 180 (attacker (400, 330), its tag and counter under it); the band y 520–580 holds the inset (b0) then the frame bar (b1);
the timeline re-centres on b3; GenGrid cells and subs ≤ 16 characters a line.

### 6 · wpa2 — WPA2 and the four-way handshake (`wpa2-handshake`, new; np-1-4 MsgLadder, PacketBar, key chips per A2)
Set from frame 1: the dock chip; the MsgLadder geometry reserved (desktop xs [170, 790], first row y 200, pitch 54; phone xs
[90, 450], first row y 210, pitch 58), heads and lifelines NOT drawn until b2 «joins» (motion S21: on phones b1's chips sit
where the lifelines start); the band empty.

b0 SAY: "WPA2 encrypts with AES, in a mode called CCMP. AES is the cipher, a strong, widely trusted way to scramble data. CCMP is how WPA2 applies AES to each frame, and it adds a check that shows whether the frame was changed on the way."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «AES» | AES | chip "AES" (start (40, 110)) | (24, 104) |
| «CCMP» | in a mode called CCMP | chip "CCMP" beside it (a "+" between) | (150, 104) |
| «cipher» | AES is the cipher | AES's sub "the cipher" types | sub on the next line (24, 128) |
| «scramble» | a trusted way to scramble data | the sub continues "· strong, widely trusted" | second sub line (24, 152) |
| «applies» | CCMP applies AES | the CCMP chip glows | = |
| «frame» | CCMP applies AES to each frame | a PacketBar in the band (x 160–800, y 456–512): "header" + "data" (`enc`, scrambling) | x 24–516, y 576–626 |
| «check» | adds a check | a third block "check" (`new`, enters with its tag) on the bar | = |
| «changed» | changed on the way | one data cell flips amber (the change), and the check block shows a neutral ✕ "changed → dropped": the protection working (motion S4) | = |

b1 SAY: "Next, the passphrase is not the key. A key is the secret number the encryption actually uses. The passphrase is only the starting point that keys are worked out from."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «passphrase» | the passphrase | the band clears (0.4 s); a chip "passphrase" (300, 140) | (140, 160) |
| «key» | not the key | a chip "key" (660, 140) with a "≠" between | (400, 160) |
| «number» | a secret number | the key chip shows "1011 0010 …" (a bit string) under its label | = |
| «starting» | the starting point | the passphrase chip glows | = |
| «worked» | keys are worked out from it | an arrow passphrase → key draws over the "≠" (which fades), labelled "worked out" | = |

b2 SAY: "When a device joins, it and the access point run a four-way handshake: four messages that prove both sides know the passphrase, and create fresh keys for this one session, without ever sending the passphrase itself."
- v2 (beginner M1): "the passphrase", never "the secret", so the learner never wonders whether it means the key.
- "Handshake" is defined in the sentence that first uses it (the 2.2 Part 2 lesson: a term used before it's explained).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «joins» | when a device joins | the chips fade; MsgLadder's heads type "VetLaptop" / "ExamAP" and their lifelines draw (0.5 s) | = |
| «four-way→fourway2» | a four-way handshake | a title "4-way handshake" above the heads (480, 104) | (270, 112) |
| «four→four2» | four messages | four dashed row slots with numbers 1–4 at the left lifeline (0.1 s apart) | = |
| «prove» | prove both know the passphrase | a tag "proves: both know it" (480, 444) | (270, 476) |
| «fresh» | create fresh keys | a key chip "session key" fades in at each lifeline's bottom end (dashed until b4) | (90, 432) / (450, 432) (phone S5) |
| «itself» | never sends the passphrase | a "passphrase" chip in the middle lane (480, 410) gets a neutral ✕ "never sent" (last word: whole) | (270, 432) |

b3 SAY: "Here are the four. One: the access point sends a random number. Two: the laptop sends its own random number, plus a proof, a value calculated from the passphrase and both random numbers."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | here are the four | the "never sent" chip and the tag fade; slot 1 brightens | = |
| «One» | one | row 1 draws ExamAP → VetLaptop "random number" (0.6 s) | label "random no." |
| «Two» | two | row 2 draws VetLaptop → ExamAP "random number + proof" | "number + proof" |
| «proof» | a proof | the row's "proof" glows | = |
| «calculated» | calculated from the passphrase and both numbers | a formula under the rows "proof = f(passphrase, both numbers)" (480, 444) | two lines (270, 470 / 494): "proof = made from" / "passphrase + numbers" |

b4 SAY: "Three: the access point checks that proof, and answers with its own. Four: the laptop confirms. Now both sides hold the same fresh keys, and every frame is encrypted with them."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Three» | three | row 3 draws ExamAP → VetLaptop "its own proof" | = |
| «checks» | checks that proof | a ✓ at row 2's head (ExamAP's end) | = |
| «Four» | four | row 4 draws VetLaptop → ExamAP "confirmed" | = |
| «same» | the same fresh keys | both session-key chips go solid and glow | = |
| «encrypted» | every frame encrypted | the formula fades; scrambled frame chips loop between the lifelines at y 410 (the tags stay at 444–470, motion table) | loop at y 408 |

b5 SAY: "WPA2 with AES is still widely used, and still acceptable. Its weakness is in WPA2-Personal, and it's hiding in message two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «acceptable» | still acceptable | a ✓ tag "WPA2 + AES: acceptable" (480, 444) | (270, 470) |
| «weakness» | its weakness | an amber tag "weakness:" beside it | the ✓ tag retypes "weakness:" (amber) |
| «WPA2-Personal→personal5» | in WPA2-Personal | the tag continues "WPA2-Personal" | = |
| «two» | hiding in message two | row 2 glows amber (last word: whole) | = |

Motion: one main mover per beat (the frame bar → passphrase vs key → the ladder's slots → rows 1–2 → rows 3–4 → row 2
glowing). Longest run with nothing new: ≤ 12 words.
Phone: MsgLadder phone geometry (xs 90 / 450, rows y 210 / 268 / 326 / 384, labels ≤ 16 characters); the session keys at
the lifelines' ends (90 / 450, 432), "never sent" between them (270, 432), the formula and tags at y 470–494; the frame bar
in the LabStrip band (y 576–626).

### 7 · offline — Guessing at home (`offline-guess`, new; MsgLadder mini, RecordingFile, GuessBox, StoryGlyph `house`)
Set: `visual.enter: 'match'` (motion S10): wpa2's ladder is drawn where it ended and shrinks to the mini ladder over the
first 0.6 s (desktop x 60–420, y 120–330; phone x 24–516, y 90–300) with all four rows; the dock chip; the right side
(desktop x 480–920) / bottom (phone y 330–640) empty.

b0 SAY: "Picture an attacker in the parking lot who records one device joining. The recording holds both random numbers, from messages one and two, and message two's proof, made from the passphrase."
- v2 (SME M2): message two carries only the laptop's number and the proof; the AP's number is in message one.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «attacker» | an attacker in the parking lot | the amber what-if attacker (Client laptop, ghost) (560, 200), tag "in the parking lot" | (110, 370), tag start (24, 414) |
| «records» | records one join | a copy of the four rows flies from the ladder into a RecordingFile "recorded join" (790, 220) (0.8 s) | file (380, 380) |
| «numbers» | both random numbers | the file opens: line 1 "msg 1: number 1" | "msg 1: no. 1" |
| «two→two0» | messages one and two | line 2 "msg 2: number 2 + proof" | "msg 2: no. 2 + proof" |
| «proof» | message two's proof | the file's "proof" glows | = |
| «passphrase» | made from the passphrase | a small tag under the file "proof ← passphrase" (last word: whole) | = |

b1 SAY: "Here's my question. The attacker drives home. What can they do with that recording, with no further contact with your network?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | a "?" pill over the file | = |
| «home» | drives home | a house (StoryGlyph `house`) draws at (560, 240) and the attacker slides into it (motion M9); the file stays open at (790, 220); the ladder dims to 40% | the house draws around the attacker's spot (110, 380) (phone M21a) |
| «contact» | no further contact | a dashed line from the house left toward the dimmed ladder with a neutral ✕ "no contact" | dashed line up to the ladder (110, 300) |
| «network» | your network | the "?" pulses (last word) | = |
- Predict G1 (`predict: { id: 'g1-offline', … }`, "Predicts"); with pauses off the next beat answers aloud.

b2 SAY: "Guess passwords, offline. For each guess, the attacker runs the same calculation, with the two recorded numbers, and compares the result with the recorded proof. No match, next guess, millions of times a second."
- v2 (beginner S7): "offline" is said in the answer itself, before the praise line uses it.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Guess» | guess passwords | GuessBox draws under the house and file (x 520–920, y 320–440): "guess:" types "sunshine1" | x 24–516, y 450–570 |
| «offline» | offline | the box's title "offline, at home" | = |
| «calculation» | the same calculation | "f(guess, numbers) →" with a result chip "proof?" | = |
| «compares» | compares with the recorded proof | the result chip slides up to the file's "proof" line; "≠" with a neutral ✕ | = |
| «next» | next guess | the guess retypes "clinic2025" (✕) then "password1" (✕), 0.4 s each | = |
| «millions» | millions a second | a counter "millions / second" spins under the box | (270, 596) |

b3 SAY: "When a guess produces the same proof, that's the passphrase. A short or common one falls quickly, which is why the card reader's own network, later today, gets a long passphrase. If you said guess passwords offline, you spotted exactly what WPA3 was built to fix."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «same» | the same proof | the guess retypes "Brightwater1" and the result equals the proof: "=" with a red "found" tag (a real fault) (v2: an example passphrase, no lab's) | = |
| «passphrase» | that's the passphrase | the found guess glows | = |
| «short» | short or common falls fast | the counter's line retypes "short or common → falls fast" | (270, 596) |
| «card» | the card reader's network | a small card-reader glyph by the tag | (100, 622) |
| «long» | it gets a long one | the tag adds "→ use a long one" | second line (270, 622) |
| «offline» | guessing offline | the "?" from b1 becomes a ✓ (praise) | = |
| «WPA3» | what WPA3 fixes | a chip "WPA3 →" in the top lane's right end (last words: whole) | start-anchored at the top lane's LEFT end (24, 46), clear of the end-anchored dock chip (phone M21c) |

b4 SAY: "And there's a second cost. The passphrase plus those two recorded numbers are everything needed to work out that session's keys. So anyone who knows the passphrase, even a vet who left, and recorded a join, can decrypt that whole session with WPA2-Personal."
- v2 (beginner M5, teacher S17, SME S11): the WHY is said and drawn, so wpa3 b2's forward secrecy has something to fix.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «second» | a second cost | GuessBox fades; a tag "cost 2" (720, 330) | (110, 470) under the house |
| «everything» | everything needed for the keys | a formula tag beside the file "passphrase + 2 numbers → session keys" (790, 300) (two lines on phones) | (380, 470 / 494) |
| «knows» | anyone who knows the passphrase | a passphrase chip slides into the file | = |
| «vet» | even a vet who left | a small callback tag "Vet who left" (card 1's title) beside it | (380, 520) |
| «decrypt» | decrypt the whole session | the file's recorded frames unscramble one by one (red tags "readable": a real fault) | = |
| «WPA2-Personal→personal4» | with WPA2-Personal | a tag "WPA2-Personal" on the file (last word: whole) | (380, 546) |

Motion: one main mover per beat (the copy into the file → the drive home → the guessing loop → the match → the keys
formula and the decrypt). Longest run with nothing new: ≤ 12 words; the guess counter spins through b2–b3 (not counted).
Phone: the mini ladder on top (y 90–300), attacker / house at (110, 370–380) and the file at (380, 380), GuessBox y 450–570,
the counter / tag lines at y 596 / 622 (≤ 30 characters each, inside the 651 line); every label ≤ 20 characters.

### 8 · wpa3 — What WPA3 changes (`wpa3-changes`, new; MsgLadder, np-1-7 StepList, GuessBox, RecordingFile, Client)
Set: `visual.enter: 'match'` from offline's mini ladder, which grows back to a narrowed full ladder over 0.6 s (desktop xs
[120, 520], rows from y 200 at a 54 pitch; phone xs [90, 450], heads at y ≥ 136, rows from y 210 at 58) with the four rows;
the dock chip; a StepList card "What WPA3 changes" with five empty numbered slots on the right (desktop x 600–920, title
(620, 120), rows y 160 + 56 n; phone: titles only from b2, see Phone).

b0 SAY: "WPA3, from two thousand eighteen, fixes both. First, SAE, simultaneous authentication of equals. In WPA2-Personal, the keys come straight out of the passphrase, so a recording can test guesses. SAE replaces that step: both sides agree a starting key in a live exchange first. The four-way handshake still follows, to make the session keys from it."
- v2 (beginner M2): what SAE replaces is said in plain words (the passphrase-derived starting key), so "the four-way
  handshake still follows" no longer contradicts wpa2.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fixes» | WPA3 fixes both | the list's title "What WPA3 changes" types | top lane (270, 46) "What WPA3 changes" (the dock chip yields the lane until b6) |
| «SAE» | SAE | list row 1 "SAE" | a two-line caption under the title (270, 86) / (270, 110): "1 · SAE: simultaneous" / "authentication of equals" (phone M19) |
| «equals» | simultaneous authentication of equals | row 1's sub "simultaneous authentication of equals" (two lines) | (the caption) |
| «straight» | keys straight out of the passphrase | a small tag on the ladder's row 2 "proof ← passphrase" (amber: the weak point) | = |
| «replaces» | SAE replaces that step | the four rows slide down one pitch (0.5 s) | = |
| «live» | a live exchange | two "SAE commit" arrows start TOGETHER from both lifelines and cross mid-span ("both at once", motion S9), labelled "SAE: live exchange" | = |
| «four-way→fourway0» | the 4-way handshake still follows | the four rows glow with a bracket label "4-way handshake" under the ladder (320, 470) (motion M6) | (270, 470) |
| «keys#2→keys0k2» | the session keys from it | the session-key chips glow; row 2's tag retypes "proof ← SAE key" (last words: whole) | = |

b1 SAY: "So every password guess needs a live exchange with the access point. The recording no longer holds a proof that a guess can be tested against at home. An attacker gets one guess per conversation, far too slow to crack a decent passphrase."
- v2 (teacher S15): the step that makes the recording useless is said.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «live» | a live exchange per guess | b0's bracket label fades; an amber attacker in range (200, 486) sends a guess into the SAE arrows; the AP answers ✕ (neutral) | attacker (110, 540) under the ladder |
| «recording» | the recording | a RecordingFile in its CLOSED one-line chip form (≈ 200 × 44) at (700, 486), under the StepList (motion M6) | (380, 540) |
| «proof» | no proof to test against | its "proof" line gets a neutral ✕ "nothing to test against" | = |
| «home» | tested at home | a small house glyph inside the chip's left end, with a neutral ✕ | = |
| «one» | one guess per conversation | the attacker's tag line retypes into a counter, start (240, 500): "1 guess per exchange" | (270, 600) |
| «slow» | far too slow | the counter ticks "1 … 2 … 3" slowly | = |
| «passphrase» | a decent passphrase | "decent passphrase: holds ✓" replaces the counter in place (A6) (last word: whole) | (270, 626) |

b2 SAY: "Second, forward secrecy. Each session's keys can't be worked out later, even by someone who learns the passphrase. Old recorded traffic stays private, even from someone like the vet who left."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Second» | second | the ladder and b1's items fade to 0; list row 2 "Forward secrecy" | the StepList takes the top half, titles only (24, 104 title; rows y 140 / 180 / 220 / 260 / 300; the current row's sub at (24, 334)) (phone M20) |
| «later» | can't be worked out later | in the freed left half: a recorded file (300, 250) and a passphrase chip at (120, 250) (motion M6) | file chip (130, 420), passphrase chip (420, 420) |
| «learns» | someone learns the passphrase | the passphrase slides into the file | = |
| «private» | stays private | the frames stay scrambled; a neutral ✕ "can't decrypt" under the file | (130, 466) |
| «vet» | the vet who left | the "Vet who left" callback tag (card 1) beside the file (last words) | (400, 466) |

b3 SAY: "Third, protected management frames, PMF, and WPA3 requires them. Management frames are Wi-Fi's housekeeping messages: beacons, probes, and disconnect. In WPA2 they're usually unprotected, so anyone can fake a disconnect and kick a device off."
- v2 (teacher S12): "PMF" said where the idea is taught; (SME S7) the disconnect chip carries the exam's word "deauth".

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Third» | third | the file fades; list row 3 "Protected management frames (PMF)" with "required" | = |
| «PMF» | PMF | the row title's "(PMF)" glows | = |
| «housekeeping» | housekeeping messages | three chips in a row at y 160 (x 120–480): "beacon" · "probe" · "disconnect (deauth)" (0.2 s apart) | (270, 400): "beacon · probe · disconnect"; "deauth" under the third (270, 424) |
| «unprotected» | usually unprotected | an amber tag "WPA2: usually unprotected" (300, 410) | (270, 448) |
| «fake» | fake a disconnect | an amber attacker (120, 330) sends a fake "disconnect" chip to a laptop (Client) at (420, 330) (1.0 s) | attacker (80, 540), laptop (450, 540) with its air link to an AP glyph (270, 540) |
| «off» | kick a device off | the laptop's link breaks (a red break mark: a real fault) and its `dropped` tag shows (amber, as Part 1's Client spec) (last words: whole) | = |

b4 SAY: "With WPA3, the important ones, like disconnect, are protected, and the fake one is ignored."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «important» | the important ones | the "disconnect" chip gets a small lock | = |
| «protected» | are protected | the laptop's link redraws | = |
| «ignored» | the fake one is ignored | a second fake chip hits a neutral ✕ at the laptop; the laptop keeps its ✓ (last word: whole) | = |

b5 SAY: "Two more. The first can wait: a stronger, one hundred ninety-two bit mode for Enterprise, for high-security organizations. The second you'll need again today: Enhanced Open, called OWE, which encrypts open networks that have no password at all."
- v2 (teacher M6): only the 192-bit mode can wait; OWE comes back in migrate b2, portal b6 / b8 and the ready check.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «wait» | the first can wait | the left half clears; list row 4 as a dashed slot with a tag "can wait" | = |
| «ninety-two→bit192» | a 192-bit mode | row 4 "192-bit mode (Enterprise)" | = |
| «organizations» | high-security organizations | row 4's sub "government, finance" | sub line (24, 334) |
| «again» | you'll need it again today | row 5 slot glows, tag "needed again today" | = |
| «Enhanced» | Enhanced Open | row 5 "Enhanced Open (OWE)" | = |
| «password» | open networks, no password | row 5's sub "encrypts open networks" (last words: whole) | sub line (24, 334) |

b6 SAY: "Picture a café's open network. Without OWE, anyone at the next table can read your frames. With OWE, each phone gets its own key, so guests can't read each other's traffic. It's a separate certification, often used alongside WPA3."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Picture→picture6» | a café's open network | in the left half: an AP (300, 180) with the tag "café · open, no password" above it (300, 130) and two phones (Client) (200, 340) / (400, 340) | AP (90, 480), tag (270, 410), phones (300, 560) / (450, 560); the dock chip returns to the top lane |
| «table» | anyone at the next table | the second phone reads the first phone's frames (amber what-if: readable) | = |
| «own» | each phone its own key | two different key chips, one per phone (300 / 400, 290); the frames scramble | key chips (300 / 450, 516) |
| «other's→others6» | can't read each other's | a neutral ✕ between the phones | (375, 600) |
| «certification» | a separate certification | row 5 gets the tag "separate certification" (last words: whole) | end-anchored on row 5's line (516, 300) |

Motion: one main mover per beat (the crossing SAE arrows → the useless recording → the file that stays scrambled → the
fake disconnect → the ignored fake → the two rows → the café). Longest run with nothing new: ≤ 12 words. The band stays
empty from b2 (motion M6: the freed left half is the stage).
Phone: b0–b1 the ladder (heads y ≥ 136) with the SAE caption at y 86 / 110; from b2 the titles-only StepList in y 104–334,
and y 360–640 holds one picture per beat (phone M20).

### 9 · migrate — Tablets, old laptops and a card reader (`wpa-migrate`, new; ApCell, Client, np-1-7 StepList, WpsCard, DockChip)
Set from frame 1: one generic access point (ApCell, no name, SSID tag "Brightwater-Staff" above it at (480, 160); phone (270,
150)) centred (desktop (480, 220); phone (270, 190)) — v2: generic, not a lab AP (job two is page 8's example; two worlds
stay apart) —; the dock chip "2 · New tablets"; the device row empty (desktop y 380; phone y 380).

b0 SAY: "Back to job two. Older devices can't do WPA3, like two staff laptops and the card reader. Transition mode lets one network name accept WPA3 from new devices and WPA2 from old ones while you migrate."
- v2 (lead decision 2: page 8's new example).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «job» | job two | the dock chip pulses | = |
| «Older» | older devices | two old laptops (Client laptop) (600, 380) / (700, 380), tag "WPA2 only" | (270, 380) / (360, 380) (phone N9) |
| «reader» | and the card reader | the card reader (Client `reader`) (800, 380), the tag widens over all three | (455, 380) → tag over the three (362, 444) |
| «Transition» | transition mode | tag "transition mode" (480, 96) (motion M15) | (270, 96) |
| «WPA3#2→wpa3new» | WPA3 from new devices | two tablets (240, 380) / (360, 380) connect; ONE line label "WPA3" between their links (300, 300) | (70, 380) / (160, 380), one "WPA3" |
| «WPA2» | WPA2 from old ones | the old laptops and the reader connect, one label "WPA2" (700, 300) | = |
| «migrate» | while you migrate | tag "while you migrate" (480, 122) (last word: whole) | (270, 120) |

b1 SAY: "But transition mode is less strict than WPA3 only. An attacker can trick a device into using the weaker WPA2 option, and protected management frames become optional. So it's a step, not the destination."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «strict» | less strict | an amber tag "less strict" start (580, 96) | "while you migrate" retypes amber "less strict" in place (A6) |
| «trick» | trick a device | an amber attacker (860, 220) sends a "use WPA2" chip to tablet 2 (0.8 s) | attacker (456, 260), "what-if" ends inside 516 (phone M22) |
| «weaker» | the weaker WPA2 | tablet 2's line relabels "WPA2" (amber) | = |
| «optional» | PMF optional | an amber tag "PMF: optional" start (580, 122) | the tag retypes "PMF: optional" (270, 120) |
| «step» | a step | a three-step path in the band (x 160–800, y 470): "WPA2" → "transition" → "WPA3 only", the middle one glowing | band y 560–620 |
| «destination» | not the destination | "WPA3 only" glows (last word: whole) | = |

b2 SAY: "And remember this one: six gigahertz requires WPA3, or Enhanced Open. WPA2 isn't allowed there at all."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «six» | six gigahertz | the path fades; a band chip "6 GHz" in the band (480, 470) | (270, 590) |
| «WPA3» | requires WPA3 | "WPA3 or OWE ✓" beside it | second line (270, 616) |
| «WPA2» | WPA2 not allowed | "WPA2 ✕" (neutral) | = |
| «all» | at all | the chip glows (last words) | = |

b3 SAY: "So here's Dana's plan. Can they all share one network? The card reader will never get WPA3, so it moves to its own WPA2 network, with a long passphrase, on a restricted VLAN. Transition mode then runs on Brightwater-Staff, but only while the two old laptops last, because it leaves every device open to a downgrade to WPA2. Once they're replaced, Staff switches to WPA3 only."
- v2.1 (teacher N2: "only" can't be heard as "only on Staff"; SME note 2: transition mode exposes every device to a
  downgrade, it doesn't hold the whole network at WPA2).
- v2 (teacher M1, lead decision 2): each step carries its reason, in page 8's new order.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «plan» | Dana's plan | the attacker and the 6 GHz chip fade; StepList "Dana's plan" on the right (x 560–920, rows y 170 / 250 / 330); the drawing re-places at FULL size (motion S7): AP (240, 200), tablets (100, 360) / (190, 360), old laptops (280, 360) / (370, 360) (motion N4) | re-placed at full size (phone M22): AP (200, 132), tablets (80, 252) / (190, 252), old laptops (300, 252) / (300, 300) hidden names; StepList y 344–560 |
| «share» | share one network? | a small callback tag "share one network?" (card 2) above the AP (240, 150) | (200, 96) |
| «reader» | the reader will never get WPA3 | the reader (Client) (480, 390) | (420, 252) |
| «moves» | it moves to its own network | the reader's link moves to a second AP (480, 250), its name on two lines "own WPA2" / "network" (480, 298 / 320), clear of the StepList at x 560; step 1 "reader: own WPA2 network" | second AP (420, 132) |
| «passphrase» | a long passphrase | step 1's line 2 "long passphrase" | = |
| «restricted» | a restricted VLAN | a dashed hull around the reader (420–540, 350–440), label "restricted VLAN" (480, 462); step 1's line 3 "restricted VLAN" | hull x 340–510, y 100–300, label (425, 320) |
| «Transition» | transition mode, meanwhile | step 2 "Staff: transition mode" | = |
| «only» | but only while | step 2's line 2 "only while the old laptops last" types | = |
| «last» | while the old laptops last | the two old laptops glow | = |
| «downgrade» | open to a downgrade to WPA2 | the amber "less strict" tag (b1) returns on the AP for 1.5 s, sub "downgrade → WPA2" | = |
| «replaced» | once they're replaced | the old laptops fade; step 3 "then: WPA3 only" | = |
| «only#2→only3» | WPA3 only | step 3 glows (last word) | = |

b4 SAY: "Job two, done. One more on this page: turn off WPS, Wi-Fi Protected Setup. It lets a device join with a button or an eight-digit PIN, but the PIN is checked in two halves, so the attacker guesses each half separately, and it falls in hours. Then the attacker learns the real passphrase. Turn it off on every access point and home router you manage."
- v2 (beginner S8): why two halves make it fast, kept within the chapter's "checked in two halves… guessed in hours".

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «done» | job two, done | the dock chip retypes "✓ 2 · reader apart + transition" (mark `done`; sfx chime on `done4`) | "✓ 2 · transition" |
| «WPS» | WPS | StepList and the drawing fade; WpsCard (x 240–720, y 150–420): a button glyph + "WPS: Wi-Fi Protected Setup" | x 24–516, y 200–480 |
| «button» | a button | the button presses in (0.3 s) | = |
| «eight-digit→eightdigit4» | an eight-digit PIN | eight digit boxes | = |
| «halves» | checked in two halves | the boxes split 4 | 4, tag "checked separately" | = |
| «separately» | each half separately | the left half's boxes fill and tick, then the right half's (0.8 s) | = |
| «hours» | falls in hours | a clock tag "hours" (amber) | = |
| «passphrase» | the real passphrase | a passphrase chip pops out of the card (red: a real fault) | = |
| «off» | turn it off | a neutral "off" switch on the card | = |
| «router» | every AP and home router | tag "every AP and home router" (last words: whole) | = |

b5 SAY: "On the exam: WPA2 encrypts with AES-CCMP. WPA3 adds SAE, which stops offline guessing, forward secrecy, and required protected management frames. Six gigahertz needs WPA3, or Enhanced Open."
- PIN (exam; a narrated static card, the player's `pinCard`: the card text = the SAY minus "On the exam:"). v2 (SME S8):
  "or Enhanced Open". Phone: the player's pin width.

Motion: one main mover per beat (the devices connecting → the downgrade trick + path → the 6 GHz chip → the plan's three
steps, each with its device moving → the WPS halves filling). Longest run with nothing new: ≤ 12 words.
Phone: the AP (270, 190) with the devices on y 380; the path / 6 GHz chips in the band y 560–640; b3 re-placed at full size
with the StepList y 344–560; the WPS card y 200–480.

### 10 · psk — One passphrase for everyone (`psk-problems`, new; HqAir `lot` callback, Client badges)
Set from frame 1: HqAir `lot` as the open left it at b1 (headquarters' two access points, the five staff devices and the vet's
phone each with a key glyph, the phone's link solid), at full strength; the dock chip "1 · Vet who left" in the top lane.

b0 SAY: "Now job one. Encryption protects the frames. Authentication decides who may join. There are two models, PSK and Enterprise, and the exam's favorite question is which one fits a scenario."
- v2 (motion S3): the heads land on their own words.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «job» | job one | the dock chip pulses | = |
| «Encryption» | encryption protects the frames | chip "encryption: the frames" (lock glyph) start (640, 110) (motion M13) | the car fades; chip end-anchored (292, 458), left of the vet's link (phone N5) |
| «Authentication» | authentication: who may join | chip "authentication: who joins" (door glyph) start (640, 136) | end-anchored (292, 488) |
| «PSK» | PSK | head "PSK" (700, 196) | the outline dims to 40%; head (150, 590) |
| «Enterprise» | Enterprise | head "Enterprise" (850, 196) | head (390, 590) |
| «scenario» | which fits a scenario | both heads glow (last word: whole) | = |

b1 SAY: "First, the pre-shared key, PSK, also called Personal. Everyone types the same passphrase: the name says key, but it means that passphrase. It's simple, and it needs nothing but the access point."
- v2 (beginner M1): the "key" in the name is the passphrase, said right after wpa2 b1's "the passphrase is not the key".

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «pre-shared→preshared1» | the pre-shared key | the "PSK" head glows; the Enterprise head dims to 40% | = |
| «Personal» | also called Personal | its sub "= Personal" | = |
| «same» | the same passphrase | the six key glyphs glow together; the head's sub adds "= the passphrase" | one line (270, 616) "= Personal · = the passphrase" (phone N12) |
| «simple» | simple | a ✓ "simple" under the head (700, 222) | second line (270, 640) types "✓ simple" |
| «nothing» | needs nothing but the AP | a ✓ "needs: just the AP" (700, 246) (last words) | the line continues " · ✓ needs just the AP" |

b2 SAY: "The problems grow with the number of people, and you met two of them this morning. One: you can't tell who is who. Every device proves only that it knows the shared passphrase."
- v2 (teacher S5): the callback is said; (motion M13d) per-device "?" badges instead of a second ClientList.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «problems» | the problems | the two chips fade; the car fades and the vet's phone slides to (880, 440) (motion M13); its link fades (kept, it would cross problem 2's lines: checked) and a red Client `badge` ✓ "joined" stays on it; a "Problems" list title start (640, 240) | the chips fade; the vet's phone slides to (470, 520), its link fades and a red Client `badge` ✓ "joined" stays on it (the moved link would cross the laptop at x 400); title (24, 470) (phone M6) |
| «people» | more people | four amber ghost devices in the band at y 486 (x 160 / 260 / 360 / 460), tag "more people" | omitted (spoken) |
| «morning» | you met two this morning | the ghosts fade; a small tag "this morning" by the list title | = |
| «One» | one | problem 1 "can't tell who is who" (640, 276) | "1 · can't tell who is who" (24, 500) |
| «Every» | every device proves only | each of the six devices gets a Client `badge { mark: '?' }` (0.1 s apart) | = |
| «passphrase» | the shared passphrase | the six "?" glow (last word: whole) | = |

b3 SAY: "Two: when someone leaves, the only way to lock them out is to change the passphrase on every device. Three: the passphrase spreads. It gets written down, shared, and typed into personal phones, like the vet's."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Two» | two | problem 2, two lines "someone leaves →" / "change it everywhere" (640, 328 / 352) | "2 · leaver → change everywhere" (24, 530) |
| «leaves» | when someone leaves | an amber ghost person walks out of the outline's door | = |
| «change» | change the passphrase | a small amber "change it" tag on the centre key chip | = |
| «every» | on every device | the open b3 "update" tags flash on the five devices (0.1 s apart) | = |
| «Three» | three | problem 3 "it spreads" (640, 404) | "3 · it spreads" (24, 560) |
| «written» | written down | a sticky note (StoryGlyph `paper`) on the outline's left wall (60, 300) | = |
| «shared» | shared | an arrow from the note to a person glyph (100, 250) | omitted |
| «phones» | personal phones | the vet's phone's key glyph glows | = |
| «vet's→vets3» | like the vet's | the red "still joins" tag returns, end-anchored (918, 398) above the moved phone (motion M13) (last word: whole) | end-anchored (516, 568) under the moved phone, above the heads at y 590 |

Motion: one main mover per beat (the two chips and heads → the PSK column → the "?" badges → the problems typing one per
beat). Longest run with nothing new: ≤ 12 words.
Phone: the outline dimmed 40% from b0's «PSK», the heads (b0–b1) then the problems list in the band (x 24, y 470–560, ≤ 30
characters a line), the vet's phone moved right (470, 520) so the list never covers it.

### 11 · roles — Three roles (`dot1x-roles`, new; RoleRow with its headquarters relabel in b6, LabStrip)
Set from frame 1: RoleRow's three empty device slots on one line (desktop x 160 / 480 / 800, y 220; phone x 100 / 270 / 430, y
220, phone M9) with an air link (dots, A4) and a wired link between them; the dock chip; slot 3's texts end-anchored at 516 on
phones (motion M14 / S14).

b0 SAY: "Enterprise uses eight oh two dot one X. Each person, or device, logs in with their own credentials, and a central server checks them. That server usually checks a directory, the organization's central list of user accounts. Microsoft's Active Directory is the most common."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eight→dot1x0» | Enterprise = 802.1X | title "Enterprise = 802.1X" (480, 110) | start (24, 104) |
| «person» | each person | a laptop (Client laptop) in slot 1 with a chip "user: dana" | chip start (24, 150) |
| «credentials» | their own credentials | the chip adds "+ password" | second line (24, 172) |
| «checks» | a central server checks | the AP (ApCell, no cell) fills slot 2 | = |
| «server» | a central server | a server (Dev `server`) in slot 3 | = |
| «directory» | a directory | a small directory card top-right (x 700–920, y 96–150): "directory" with a short connector down to the server (motion M14) | in the band: glyph (60, 590), "directory: the list of accounts" (96, 584, start) with a dashed line up to the server (phone M9) |
| «Active» | Active Directory | the card's second line "e.g. Active Directory", end-anchored at 920 (last words) | (96, 610) |

b1 SAY: "Eight oh two dot one X has three roles, and their names are the part people mix up. Most people guess the authenticator is the server that checks your password. It isn't. Start with the supplicant: the laptop or phone. It supplies the login: a username and password, or a certificate, a digital ID I'll explain in a minute."
- v2 (teacher M3): the wrong instinct is said and struck BEFORE the definitions; (beginner S2) "certificate" glossed.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Eight→eight1» | 802.1X | the title glows | = |
| «three» | three roles | three dashed name slots under the devices (y 300) | (y 296) |
| «mix» | people mix them up | a small amber tag "names get mixed up" (480, 380) | (270, 400) |
| «guess→guess1» | most people guess | an amber ghost label "authenticator?" points at slot 3 (the server) (800, 270) (what-if, A1) | (430, 270) end-anchored at 516 |
| «isn't→isnt1» | it isn't | the ghost label gets a neutral ✕ and fades; the amber tag fades | = |
| «supplicant» | the supplicant | slot 1's name "Supplicant" | = |
| «phone» | the laptop or phone | a small phone glyph beside the laptop | = |
| «supplies» | supplies the login | slot 1's sub "supplies the login" | two lines |
| «certificate» | or a certificate | the laptop's chip retypes "user + password, or a certificate" (two lines) | (24, 150 / 172) |
| «minute» | I'll explain in a minute | a small tag "cert: soon" by the chip (last word: whole) | omitted |

b2 SAY: "The authenticator is the access point, or, with lightweight access points, the controller behind them, which you'll meet at the end of today's class. It lets nothing through except the login conversation, until the server says yes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «authenticator» | the authenticator | slot 2's name "Authenticator" (where the ghost pointed from) | = |
| «controller» | or the controller behind them | slot 2's sub "(or the controller)" | = |
| «meet» | you'll meet it later | a small tag "later today" by the sub | omitted |
| «nothing» | lets nothing through | ApCell `gate` on the AP; a "data" chip from the laptop bounces off it (neutral ✕) | = |
| «login» | except the login conversation | a "login" chip passes the gate toward the server | = |
| «yes» | until the server says yes | the gate's text "until: yes" (last word: whole) | = |

b3 SAY: "Why lock everything until the server says yes? Until then, the laptop is a stranger. If the access point let it ask for an address, or reach a server first, a stranger would already be on your network."
- The consequence said AND drawn (the 2.2 lesson); v2 (motion S4): the what-if stays AMBER, never red.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Why» | why lock everything | the gate glows | = |
| «stranger» | the laptop is a stranger | a "?" badge on the laptop "not checked yet" | = |
| «address» | ask for an address | a ghost what-if: a "DHCP" chip slips past the gate (amber dashed) | = |
| «server» | or reach a server | the ghost chip reaches the server's side | = |
| «stranger#2→stranger3k2» | a stranger would be in | the ghost chip glows | = |
| «network» | already on your network | the ghost path's tag "a stranger inside" (amber what-if) for 1 s, then it fades as the gate closes again (last word: whole) | = |

b4 SAY: "The authentication server is a RADIUS server, on UDP port eighteen twelve, often checking Active Directory. It checks the credentials and replies: accept, or reject."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «authentication» | the authentication server | slot 3's name "Authentication" / "server" (two lines) | end-anchored at 516 (y 296 / 320) |
| «RADIUS» | a RADIUS server | the server's label "RADIUS" | = |
| «eighteen» | UDP 1812 | a tag "UDP 1812" on the AP – server link | = |
| «Directory» | checking Active Directory | the directory card glows | the band's directory glows |
| «accept» | accept | a reply chip "accept ✓" server → AP | = |
| «reject» | or reject | a second chip "reject" (neutral) (last word: whole) | = |

b5 SAY: "Here's the memory aid. The supplicant supplies, the authenticator guards the door, and the server decides. And RADIUS: eighteen twelve to log in, eighteen thirteen to keep the records, called accounting."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «aid» | the memory aid | an aid card in the band (x 120–840, y 456–512), empty three parts | the directory shrinks to a glyph right of the server (494, 196); the aid card y 560–640, three lines |
| «supplies» | the supplicant supplies | part 1 "supplicant: supplies"; slot 1 glows | line 1 |
| «door» | guards the door | part 2 "authenticator: the door"; slot 2 glows | line 2 |
| «decides» | the server decides | part 3 "server: decides"; slot 3 glows | line 3 |
| «eighteen» | 1812 to log in | the card retypes "1812 = log in" | = |
| «thirteen» | 1813 | "· 1813 = accounting" | second line |
| «accounting» | called accounting | the tag glows (last word: whole) | = |

b6 SAY: "At headquarters, that's StaffLaptop as the supplicant, the controller WLC1 as the authenticator, behind access point LAP1, and AuthServer, at ten dot sixty-one dot ten dot five, as the RADIUS server. You'll build it in Lab thirty-four."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | at headquarters | the aid card fades; a tag "Headquarters" above the row (480, 150) | (270, 150) |
| «StaffLaptop» | StaffLaptop | slot 1's device name "StaffLaptop" on its own line above the role name | device names y 270, role names y 296 (phone M9) |
| «WLC1» | the controller WLC1 | a controller box "WLC1" behind slot 2 | label above slot 2 (270, 184) |
| «LAP1» | behind LAP1 | the AP's name "LAP1" | = |
| «AuthServer» | AuthServer | slot 3's device name "AuthServer" | end-anchored at 516 |
| «five» | 10.61.10.5 | its address in full "10.61.10.5" | above the server icon (430, 184), in full (motion S13) |
| «thirty-four» | Lab thirty-four | LabStrip "Lab 34 · RADIUS logins for staff" in the band (last words: whole) | LabStrip y 576 |

Motion: one main mover per beat (the three devices → the struck wrong guess → the role names, one per beat → the gate →
the RADIUS reply → the aid → the headquarters names). Longest run with nothing new: ≤ 12 words.
Phone: RoleRow phone geometry (x 100 / 270 / 430; "Authentication" / "server" end-anchored at 516; device names y 270, role
names y 296 / 320); the directory in the band (b0–b4), the aid card in the band (b5), the LabStrip (b6).

### 12 · login — One login, step by step (`dot1x-steps`, new; Ladder3, the shared Rail, CertCard)
Set from frame 1: Ladder3 with three heads "Laptop" / "Access point" / "RADIUS server" and their role subs "supplicant" /
"authenticator" / "auth server" (desktop x 140 / 480 / 820, heads y 100; phone x 90 / 270 / 450, name lines y 88 / 110 ("Access"
/ "point", "RADIUS" / "server"), role sub y 132, the left head start-anchored at 26 and the right end-anchored at 512, phone
M10 / motion S14); span labels' lane y 160 (desktop) / 166 (phone); FIVE row slots (v2, motion M4 / phone M11): desktop y 214
/ 258 / 302 / 346 + the handshake block (y 390–440); phone y 200 / 246 / 292 / 338 + the block (y 352–400); the shared Rail's
four dashed step chips in the top lane "1 join · 2 EAP · 3 accept · 4 keys" (desktop start (40, 46); phone only the current
chip, end-anchored (516, 46)). No dock chip (the rail owns the top lane).

b0 SAY: "This next part is the densest of today, so I'll go one step at a time, and all you need to keep is the order. Step one: the laptop connects to the access point's radio, but it isn't on the network yet. The access point allows only login messages for now."
- v2 (teacher S1): a real check-in before the densest scene; (beginner S4) "connects… isn't on the network yet", so "joins"
  keeps wpa2's meaning.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «densest» | the densest part | the heads glow left to right (0.3 s apart) | = |
| «time→time0» | one step at a time | the rail's four dashed chips type their text in turn ("1 join", "2 EAP", "3 accept", "4 keys", 0.2 s apart) at 35% (motion N8) | the phone's single chip types "1 join" |
| «order» | keep the order | the rail's four chips pulse once, left to right | = |
| «one#2→one0k2» | step one | rail chip 1 "1 join" solid | = |
| «connects» | connects to the radio | row slot 1: laptop → AP "connect" (0.5 s) | = |
| «yet» | not on the network yet | a tag "not on the network yet" by the laptop's lifeline | = |
| «only» | only login messages | a gate on the AP's lifeline; a "data" chip bounces (neutral ✕), a "login" chip passes (last words) | = |

b1 SAY: "Those login messages use EAP, the Extensible Authentication Protocol, a set of message formats for logging in. Extensible means it comes in different methods."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «EAP» | EAP | the "login" chip relabels "EAP" | = |
| «Extensible» | Extensible Authentication Protocol | a tag "EAP = Extensible Authentication Protocol" in the band (480, 486) | band two lines (270, 598 / 622) (phone M10) |
| «formats» | message formats | three small EAP message cards stack beside the tag | omitted (the tag glows) |
| «methods» | different methods | three blank method chips with "?" (named in b4–b5) (last word: whole) | = |

b2 SAY: "Between the laptop and the access point, EAP travels as EAP over LAN, or EAPoL. Between the access point and the RADIUS server, the same EAP messages ride inside RADIUS."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «laptop» | between laptop and AP | the band's tag and chips fade; the laptop–AP span glows | = |
| «LAN» | EAP over LAN | span label "EAPoL" over the left span (310, 160) | (180, 166) |
| «EAPoL» | EAPoL | the label glows | = |
| «RADIUS» | AP to RADIUS server | the right span glows; label "EAP inside RADIUS" (650, 160) | "inside RADIUS" (360, 166) |
| «inside→inside2» | ride inside RADIUS | an EAP chip in a RADIUS envelope runs AP → server (0.7 s) (last words) | = |

b3 SAY: "Step two: the laptop and the RADIUS server hold an EAP conversation, and the access point just relays it. The two common methods use certificates. A certificate is a digital ID card, signed by an authority both sides trust: the same idea that lets your browser trust an HTTPS site."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | step two | rail chip 2 "2 EAP" solid | = |
| «conversation» | an EAP conversation | slots 2–3: laptop → server and back, each arrow passing a relay dot on the AP's lifeline (0.8 s each) | = |
| «relays» | the AP relays | the relay dots pulse | = |
| «certificates» | methods use certificates | the method chips fade; CertCard pops in the band (x 560–730, y 450–512) (motion M4c) | CertCard centred (270, 560), x 195–345, y 515–605 |
| «ID» | a digital ID card | its text "digital ID card" | inside the card |
| «authority» | signed by a trusted authority | the seal glows with "signed by a trusted authority" | "signed by a trusted" / "authority" |
| «browser» | your browser | a browser glyph beside the card (760, 480) — one item with the next | (420, 560) |
| «HTTPS» | like an HTTPS site | its "https" padlock tag (last words) | = |

b4 SAY: "With PEAP, only the server has a certificate. The laptop checks it, builds an encrypted channel to the server with TLS, and the password login runs inside that channel, so nobody in range can read it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «PEAP» | PEAP | method label "PEAP" (480, 450) | (270, 486) |
| «server» | only the server has one | CertCard shrinks into a 40-unit seal on the server's head | = |
| «checks» | the laptop checks it | a ✓ at the laptop end of a check arrow | = |
| «TLS» | an encrypted channel with TLS | a tube draws laptop → server through the AP (0.8 s), labelled "TLS channel" | = |
| «inside» | the login runs inside | a "user + password" chip travels inside the tube | = |
| «read» | nobody in range can read it | an amber ghost attacker under the laptop lifeline sees scrambled text (neutral ✕) (last words) | (90, 486), "what-if" (90, 520) |

b5 SAY: "With EAP-TLS, both the laptop and the server have certificates, and no password is used at all."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «EAP-TLS→eaptls5» | EAP-TLS | the method label retypes "EAP-TLS" | = |
| «both» | both have certificates | a second seal lands on the laptop's head | = |
| «password» | no password | the "user + password" chip gets a neutral ✕ and fades (last words) | = |

b6 SAY: "Step three: the server checks the user against its directory, and decides: accept. It can even say which VLAN that user belongs in, so doctors and reception staff can share one network name and still land in different VLANs."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | step three | the tube, the method label, the ghost attacker AND slots 2–3's conversation rows + the check arrow fade (the EAP conversation is over, motion M4a); rail chip 3 "3 accept" solid | = |
| «directory» | checks the directory | a small directory glyph by the server ticks "dana ✓" | = |
| «accept» | decides: accept | an "accept" tag on the server's lifeline | = |
| «VLAN» | which VLAN | the tag adds "+ VLAN 10" | = |
| «doctors» | doctors | in the band: "doctor → VLAN 10" start (440, 486) | (48, 588) person glyph + text (72, 594, start) |
| «reception» | and reception staff | "reception → another VLAN" start (640, 486) | (72, 632, start) |
| «different» | different VLANs | both tags glow (last words) | = |

b7 SAY: "Step four. That EAP conversation also left the server and the laptop sharing a key that's unique to this user and this session. The server sends accept to the access point, along with that key, over their own protected link, so the key never crosses the air."
- v2 (teacher S2): where the key comes from is said.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | step four | the band's tags fade; rail chip 4 "4 keys" solid | = |
| «conversation» | the EAP conversation left a key | key chips rise at the laptop's and the server's heads where the tube ended | = |
| «unique» | unique to this user and session | the chips tagged "this user · this session" | = |
| «sends» | sends accept | row slot 2 (reused): server → AP "accept" (0.7 s) | = |
| «along» | along with that key | the server's key chip joins the accept chip ("accept + key") | = |
| «link» | their own protected link | a lock on the AP – server span "protected link" | = |
| «air» | never crosses the air | the laptop–AP span gets a neutral ✕ "key not sent here" (last word: whole) | = |

b8 SAY: "The access point uses that key to run the same four-way handshake you saw earlier, and the laptop is on the network, with keys built from its own login. So, unlike a shared passphrase, a colleague who recorded the join can't work them out."
- v2 (SME S2, teacher S3): what Enterprise adds (keys from the person's own login) closes offline b4's "second cost".

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four-way→fourway8» | the same 4-way handshake | the handshake block: four 0.15 s arrows laptop ↔ AP at a 16 pitch inside a bracket, label "4-way handshake" start (500, 420) (motion M4a / phone M11) | block y 352–400, label (270, 420) |
| «network» | on the network | the gate on the AP opens; the "data" chip from b0 passes ✓ | = |
| «login» | keys from its own login | the laptop's key chip glows "from this login" | = |
| «colleague» | a colleague who recorded it | the "Vet who left" callback tag by the laptop with a neutral ✕ "can't work them out" | = |
| «out» | can't work them out | the tag glows (last word: whole) | = |

b9 SAY: "If that felt like a lot, that's normal. The order is what matters: join, the EAP conversation, accept with a key, then the four-way handshake."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «normal» | that's normal | the ladder dims to 40% (phone 15%, phone S13) | = |
| «order» | the order | the rail's four chips slide down into the centre as a row of chips at 24 / 800 (desktop y 280; phone a column y 220–460) | = |
| «join» | join | chip 1 glows | = |
| «conversation» | the EAP conversation | chip 2 | = |
| «key» | accept with a key | chip 3 | = |
| «four-way→fourway9» | then the 4-way handshake | chip 4 (last words: whole) | = |

Motion: one main mover per beat (the connect and the gate → the EAP tag → the two spans → the relayed rows → the TLS tube →
the second seal → the accept → the key's path → the handshake block → the order). Longest run with nothing new: ≤ 12 words.
Phone: Ladder3 phone geometry (heads 90 / 270 / 450 with the edge anchors, five row slots y 200–400), the band (y 486–640)
holds one thing per beat (the EAP tag, CertCard, the method / attacker, the VLAN tags).

### 13 · leaver — The vet, locked out (`dot1x-leaver`, new; VsRows, HqAir `lot` callback, ClientList (LogLines), PromiseRow, LabStrip)
Set from frame 1: VsRows with its two heads "PSK (Personal)" / "Enterprise (802.1X)" and five empty row slots (desktop label
x 60, columns centred x 430 / 760, rows from y 170 at a 56 pitch; phone: five stacked cards x 24–516 from y 96 at an 86 pitch);
the dock chip "1 · Vet who left".

b0 SAY: "Now put the two models side by side. Credentials: one shared passphrase, against one per user or device. Needs: just the access point, against a RADIUS server, and usually a directory."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «side» | side by side | the heads glow | = |
| «Credentials» | credentials | row 1 label "Credentials" | card 1 title |
| «shared» | one shared passphrase | PSK cell "one shared passphrase" | "PSK: one shared passphrase" |
| «user» | one per user | Enterprise cell "one per user or device" | "Ent.: one per user or device" |
| «Needs» | needs | row 2 label "Needs" | card 2 title |
| «access» | just the AP | PSK cell "just the AP" | = |
| «RADIUS» | a RADIUS server | Enterprise cell "RADIUS server (+ directory)" | = |
Also on the words: «directory» row 2's Enterprise cell glows (last word).

b1 SAY: "Removing one person: change the passphrase everywhere, against disable that one account. The logs: device MAC addresses only, against who connected and when. And the best fit: homes, tiny offices and single-purpose devices, against businesses, schools and hospitals."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Removing» | removing one person | row 3 label "Removing one person" | card 3 |
| «everywhere» | change it everywhere | PSK cell "change it everywhere" | = |
| «account» | disable one account | Enterprise cell "disable one account" ✓ | = |
| «logs» | the logs | row 4 label "Logs show"; the open's ClientList returns small in the free band (x 640–920, y 440–516, three entries visible, motion N6) with its "…a1:4c · knows the passphrase" rows (teacher M2) | card 4's second line "(the open's log)" |
| «only» | MAC addresses only | PSK cell "device MACs only" | = |
| «when» | who and when | Enterprise cell "who connected, and when"; the ClientList's entries retype to user names "dana · 08:02", "tablet-1 · 08:05", "vet1 · 08:15" (example times, tagged "example") and its "which one is the vet?" tag gets a ✓ with "vet1" glowing | card 4 line "Ent.: vet1 · 08:15 ✓" |
| «best» | the best fit | ClientList fades; row 5 label "Best for" | card 5 |
| «single-purpose→singlepurpose1» | homes, tiny offices, single-purpose devices | PSK cell "homes, tiny offices," / "single-purpose devices" (SME S13) | card 5 is the last card, so it may be 110 tall (y 440–550): "PSK: homes, tiny offices," / "single-purpose devices" (25 / 22) |
| «hospitals» | businesses, schools, hospitals | Enterprise cell "businesses, schools, hospitals" (last word: whole) | = |

b2 SAY: "So, the vet who left. You've seen what PSK costs. With Enterprise, the manager disables the vet's account in the directory, and the vet's next connection attempt is rejected."
- v2 (teacher S4): the PSK cost is not listed a fourth time.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «vet» | the vet who left | VsRows fades (0.4 s) while the HqAir `lot` callback draws (headquarters, five devices, the vet's phone joined) | = |
| «costs» | what PSK costs | the five "update" tags flash once (0.4 s) and clear | = |
| «Enterprise» | with Enterprise | each staff device's key glyph becomes a person glyph (its own login), except the printer, which keeps its key glyph (it can't log in as a user, b5); desktop login names type under four of them ("tablet 1", "tablet 2", "StaffLaptop", "laptop") | person glyphs only |
| «directory» | in the directory | the car fades; a directory panel in the parking lot's top (x 640–920, y 90–230): title "directory", rows "dana", "vet1", "…" | the car fades; the panel on the LEFT of the parking lot, x 24–250, y 440–556: title (40, 464), "dana" (40, 494), "vet1" (40, 522) + "disabled", clear of the vet's phone (300, 520) and its link (phone N7) |
| «disables» | disables the account | the "vet1" row gets a neutral strike "disabled" | = |
| «attempt» | the next attempt | the phone's dashed link starts toward the right AP | = |
| «rejected» | is rejected | it reaches the AP and stops at a neutral ✕ "reject" (last word: whole) | = (the link passes x ≈ 192 at y 440, clear of the panel) |

b3 SAY: "And nobody else is touched. No passphrase changes, no visits to every device. One change, one person out. That's the promise from the start of class. Job one, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «nobody» | nobody else touched | the directory panel fades (its spot is the counter's, motion N6); the five devices' links glow solid ✓; the open's counter returns in the parking-lot column and retypes "on Brightwater-Staff: 5" / "staff devices: 5 ✓" (teacher M2) | (510, 104 / 128) "on Wi-Fi: 5" / "staff: 5 ✓" |
| «passphrase» | no passphrase changes | a tag "passphrase changes: 0" under the counter (640, 250) | omitted (spoken; the counter carries it) |
| «One» | one change, one person out | PromiseRow returns in the band with the open's three TagPills | two rows in y 560–640 (phone M8) |
| «promise» | the promise | the three pills tick ✓ in turn (0.3 s apart) | = |
| «done» | job one, done | the dock chip retypes "✓ 1 · 802.1X" (mark `done`; sfx chime on `done3`) (last word: whole) | = |

b4 SAY: "You'll do exactly this in Lab thirty-four, on headquarters' network. AuthServer gets two accounts, dana and vet one. The laptop logs in as vet one. Then you delete vet one, and only that login fails. Logging in as dana still works."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-four» | Lab thirty-four | PromiseRow fades; LabStrip "Lab 34 · delete vet1: only vet1 is locked out" | LabStrip y 576 |
| «AuthServer» | AuthServer | the directory panel returns, retitled "AuthServer · users" (motion N6) | returns on the left (x 24–250), retitled |
| «dana» | dana | the "dana" row ✓ | = |
| «vet» | and vet one | the "vet1" row un-strikes (a fresh start for the lab) | = |
| «laptop» | the laptop logs in as vet1 | StaffLaptop (in the device row) gets a chip "vet1" ✓ | the vet1 row glows |
| «delete» | you delete vet1 | the vet1 row strikes out | = |
| «fails» | only that login fails | StaffLaptop's "vet1" chip → neutral ✕ | = |
| «works» | dana still works | StaffLaptop's chip retypes "dana" ✓ (last word: whole) | = |

b5 SAY: "One more thing. Devices that can't log in as a user, like printers, card readers and sensors, often get a separate PSK network on a restricted VLAN, or a unique passphrase each if the access point supports it. Don't weaken the staff network for them."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thing» | one more thing | the LabStrip and the directory panel fade | = |
| «user» | can't log in as a user | the printer (still with its key glyph) glows | = |
| «printers» | printers | the printer slides down into the band (380, 490) (motion S8) | stays (474, 350) |
| «readers» | card readers | a card reader appears (480, 490) | (474, 470) in the parking lot (phone S15) |
| «sensors» | sensors | a small sensor glyph (local, np-2-3e) (580, 490) | (400, 470) |
| «separate» | a separate PSK network | a dashed hull around the three (330–630, 450–530), "PSK · restricted VLAN" | hull x 320–516, y 318–500, label end-anchored (516, 524) |
| «unique» | a unique passphrase each | three different key chips, one per device | = |
| «weaken» | don't weaken staff Wi-Fi | the staff devices' tag "802.1X stays ✓" (320, 330) | start (24, 452), under the device row |
| «them» | for them | the hull glows (last word) | = |

b6 SAY: "On the exam: PSK means one shared passphrase. Enterprise means eight oh two dot one X, with a supplicant, an authenticator, and a RADIUS server on UDP eighteen twelve. To remove one person, use Enterprise."
- PIN (exam, narrated static card). Phone: the player's pin width.

Motion: one main mover per beat (the rows filling, with the log answering "which one?" → the reject → the counter and the
promise ticking → the lab's two accounts → the device hull). Longest run with nothing new: ≤ 12 words.
Phone: VsRows as five stacked cards (title + "PSK: …" + "Ent.: …", ≤ 38 characters a line); the HqAir `lot` callback with the
directory panel in the parking lot's right part (y 440–556); PromiseRow / LabStrip in the band.

### 14 · guest — A network for visitors (`guest-layers`, new; HqAir `guest`, np-1-7 StepList, CmdCard, DockChip)
Set from frame 1: HqAir `guest` (CoreSW (480, 140); LAP2 (630, 300) with its cell x 490–770; StaffPC2 at the right slot (820,
140) with "10.61.10.10"; AuthServer at its own spot (860, 300), name (860, 342) (motion M2); GuestPhone slot (680, 350); WLC1
and LAP1 NOT drawn: controllers come later, so the guest path is drawn AP → CoreSW, corrected aloud in local b3), every node
named; the layer list's five EMPTY numbered slots on the LEFT (desktop StepList x 40–330, rows y 176 + 52 n; phone y 494–622 at
a 32 pitch under a title slot at y 462) (motion M2, phone S14; the title types on b1 «layers», motion S3). Phone: CoreSW (270,
150), LAP2 (390, 330) with its cell, StaffPC2 (450, 150) with AuthServer hidden (its role carried by a fence tag, phone S9),
GuestPhone (440, 390), its name (440, 430) (motion S12 / phone N8).

b0 SAY: "We're about halfway through today's class, and you've just done the two hardest pages. Now job three. A guest network is a separate wireless network for visitors that reaches the internet, and nothing else."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «halfway» | halfway | a chip "halfway ✓ pages 8–9" in the top lane (2.5 s) | = |
| «hardest» | the two hardest pages | the chip pulses | = |
| «job» | job three | the chip gives way to DockChip "3 · Waiting room" | = |
| «separate» | a separate network | LAP2's cell glows; GuestPhone (Client phone) appears in it | (440, 390) |
| «internet» | reaches the internet | a dashed cloud "internet (planned)" (680, 84) with a dashed path from CoreSW (SME note: Lab 34 has no internet link yet) | cloud (90, 290), "internet (planned)" start (24, 334) (phone M12) |
| «else» | nothing else | StaffPC2 and AuthServer get a dashed fence (last word: whole) | fence round StaffPC2 with the tag "staff PCs + servers" (450, 236) |

b1 SAY: "Headquarters' waiting room is full of phones Brightwater doesn't own or control. None of them should reach a staff computer or one of our servers. So guest isolation is built in layers."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «phones» | full of phones | two more phones fade into LAP2's cell (600, 330) / (740, 330) | (320, 390) / (500, 390), no names (phone N8) |
| «control» | not ours | a tag "not ours" over the phones (670, 270) | (330, 444) under the second phone |
| «computer» | a staff computer | StaffPC2 glows inside the fence | = |
| «servers» | our servers | AuthServer glows | the fence tag glows |
| «layers» | built in layers | the list's title "Guest isolation" types (40, 130) and its five slots pulse (last word: whole) | title (24, 462) |

b2 SAY: "One: a separate SSID, Brightwater-Guest, so guests never join the staff network. Two: its own VLAN and subnet on the wired side. That's the SSID-to-VLAN mapping I promised you last class, and at headquarters it's VLAN thirty, ten dot sixty-one dot thirty dot zero, slash twenty-four."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «One» | one | list row 1 "separate SSID" | = |
| «Brightwater-Guest→guestssid» | Brightwater-Guest | LAP2's SSID tag "Brightwater-Guest" (ApCell `ssid`, at: [630, 260]) | (390, 290) |
| «staff» | never the staff network | a small "≠ Brightwater-Staff" under it | omitted |
| «Two» | two | list row 2 "own VLAN + subnet" | = |
| «wired» | on the wired side | LAP2's link to CoreSW glows | = |
| «promised» | the mapping promised last class | a callback chip in the top lane "Part 1: each SSID → its own VLAN" (2.5 s; the DockChip steps aside, A7) | = |
| «headquarters→hq2» | at headquarters | a small "headquarters" tag above CoreSW's name (480, 78) | (270, 86) |
| «thirty» | VLAN thirty | a dashed hull round LAP2's cell and link, label "VLAN 30" | = |
| «twenty-four» | 10.61.30.0/24 | the hull label adds "10.61.30.0/24" in full (last words: whole) | OUTSIDE the hull, start (24, 400) / (24, 424): "VLAN 30" / "10.61.30.0/24" with a short leader to the hull (phone N8) |

b3 SAY: "Here's the catch Lab thirty-four shows you. With just a separate SSID and VLAN, the guest phone can still reach StaffPC2, because CoreSW routes between all its VLANs, as you saw in chapter two point two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «catch» | the catch | an amber tag "the catch · Lab 34 step 5" in the band, start (360, 486) | start (24, 456) "Lab 34 step 5 · the catch" (phone M25) |
| «separate→separate3» | just an SSID and a VLAN | the SSID tag and the VLAN 30 hull glow | = |
| «reach» | can still reach StaffPC2 | a ping chip GuestPhone → LAP2 → CoreSW → StaffPC2 (1.6 s) and its reply back to GuestPhone; a red tag "guest reached staff" by StaffPC2 (a real fault; no ✓, motion S4) | = |
| «routes» | CoreSW routes between VLANs | CoreSW's L3 badge (np-1-6) glows | = |
| «two#2→two3» | as in chapter 2.2 | a callback tag "2.2: a layer 3 switch" (480, 78) (last words: whole) | (270, 86) |

b4 SAY: "So, three: an ACL, a list of permit and deny rules, on the guest VLAN. It lets guests out to the internet, but blocks every internal range: all the private address ranges from chapter one point seven."
- v2 (teacher S13): ACL glossed in one phrase.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | three | "the catch" fades; list row 3 "ACL: internet yes, internal no" (SME S4) | two lines "ACL: internet yes," / "internal no" |
| «ACL» | an ACL | a gate on CoreSW's VLAN 30 side, tag "GUEST-IN" | = |
| «rules» | permit and deny rules | the gate's sub "permit / deny rules" | = |
| «internet» | out to the internet | a chip GuestPhone → CoreSW → the cloud passes the gate ✓ | = |
| «blocks» | blocks every internal range | a second ping to StaffPC2 stops at the gate (neutral ✕) | = |
| «private» | the private ranges | one row in the band, centred (600, 484): "10.0.0.0/8 · 172.16.0.0/12 · 192.168.0.0/16" (0.2 s per range) (motion M2) | three lines (270, 500 / 528 / 556) under the folded list title (phone M25) |

b5 SAY: "There's one twist. The guests' own gateway, ten dot sixty-one dot thirty dot one, is a private address too, inside ten dot zero dot zero dot zero. An ACL stops at the first line that matches, so the lines guests need come first: DHCP for an address, a ping to their own gateway so you can test, and DNS if you run a server for them. Then it denies the private ranges, and permits everything else."
- v2 (teacher M5, SME S3): the two steps of the reason are said (the gateway is private; first match wins), the gateway line
  is "a ping … so you can test", and the DNS condition is one short clause (alignment A1; Lab 34's guests have no DNS server).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twist» | one twist | the list fades; the "10.0.0.0/8" range glows | the list AND the map fade (they return at b6 «Four», phone M13) |
| «gateway» | the guests' own gateway | a tag "gateway 10.61.30.1" by CoreSW's VLAN 30 side | a box "10.0.0.0/8" (270, 120) |
| «inside» | inside 10.0.0.0 | an amber bracket "inside 10.0.0.0/8" around the tag (the deny would catch it) | an amber "10.61.30.1" inside the box (270, 176) |
| «zero#3→zero5k3» | 10.0.0.0 | the "10.0.0.0/8" range glows again | = |
| «private» | a private address too | the bracket glows | tag "the guest gateway is private too" (270, 236) |
| «first» | stops at the first match | CmdCard's frame + header "ip access-list extended GUEST-IN" in the LEFT column (x 24–440, y 84–330) with a small "top → down, first match wins" arrow beside it | CmdCard x 24–516, y 290–560 (header y 318, lines y 350–530 at a 30 pitch, mono 19) |
| «DHCP» | DHCP for an address | line 1 "permit udp any any eq bootps" | = |
| «gateway#2→gw5k2» | a ping to their gateway | line 2 "permit icmp any host 10.61.30.1" | = |
| «DNS» | DNS if you run a server | a dashed ghost line "(permit DNS to your guest DNS server)" between lines 2 and 3, tag "if you run one" | "(+ DNS if you run one)" |
| «denies» | denies the private ranges | lines 3–5 "deny ip any 10.0.0.0 0.255.255.255" / "deny ip any 172.16.0.0 0.15.255.255" / "deny ip any 192.168.0.0 0.0.255.255" (0.3 s each) | = (each ≤ 35 characters) |
| «everything» | permits everything else | line 6 "permit ip any any" (last words: whole) | = |

b6 SAY: "Four: client isolation on the access point. It refuses to pass frames from one wireless guest straight to another, so guests can't reach each other's phones either."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Four» | four | CmdCard fades; the list returns with row 4 "client isolation" | the map and the list return |
| «refuses» | refuses to pass frames | a chip leaves one guest phone toward another | = |
| «straight» | straight to another | it stops at LAP2 (ApCell `gate`, neutral ✕) | = |
| «phones» | each other's phones | the three phones glow | = |
| «either» | can't reach each other either | each phone gets its own small ✕ link (last word) | = |

b7 SAY: "And five, which is optional: limits on bandwidth per device, time limits, and blocked content categories."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «five» | five | list row 5 "limits (optional)" | = |
| «bandwidth» | bandwidth per device | a speed tag "speed / device" on a phone | = |
| «time» | time limits | a clock tag "time" | = |
| «categories» | content categories | a tag "blocked categories" (last word: whole) | = |

Motion: one main mover per beat (the guest phone and fence → the other phones → SSID + VLAN hull → the forbidden ping →
the gate → the ACL lines in the left column with the map still visible → the isolation bounce → the limits). Longest run
with nothing new: ≤ 12 words.
Phone: HqAir `guest` phone geometry (above); the layer list title y 462, rows y 494–622; b5 replaces map and list with the
10/8 box (y 90–270) and the CmdCard (y 290–560), both returning on b6.

### 15 · portal — The captive portal (`captive-portal`, new; MsgLadder, PhoneScreen, the shared Rail's step badges, HqAir `summary`, LabStrip)
Set from frame 1: MsgLadder heads "GuestPhone" / "guest network" (desktop xs [170, 600], first row y 170, pitch 48; phone xs
[100, 430], rows y 180–396, phone M3), no numbers on the row slots (v2, motion M5a: steps are numbered by BADGES, one per
spoken step, at desktop x 120 / phone x 24); the dock chip; PhoneScreen (desktop x 690–910, y 110–420; phone x 150–390, y
462–650; every screen text on two lines ≤ 17 characters, motion M5b / phone M2) at 35%.

b0 SAY: "Now the page you meet in hotels and airports before you're allowed online. That's a captive portal, and here's its sequence."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «hotels» | hotels and airports | PhoneScreen brightens: "Welcome" / "accept the terms" | = |
| «captive» | a captive portal | the title "Captive portal" (385, 74) (motion M5d) | (270, 110) |
| «sequence» | its sequence | the ladder's lifelines draw (last word: whole) | = |

b1 SAY: "One: the phone joins the guest SSID, often open, with no password, and gets an IP address by DHCP. Two: until it's approved, the network blocks everything except DNS, DHCP and the portal itself."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «One» | step one | badge "1" pops at row 1; row 1 phone → network "join Brightwater-Guest" | "join guest SSID" |
| «open» | often open | a small tag "often open" | = |
| «DHCP» | an address by DHCP | row 1's reply "address 10.61.30.21" | = |
| «Two» | step two | badge "2" on a gate on the network's lifeline; the gate's ONE status line under the ladder (385, 446) types "until approved:" | (270, 430) |
| «everything» | blocks everything | a chip "news site" bounces off the gate (neutral ✕) | = |
| «portal» | except DNS, DHCP, the portal | the status line continues "only DNS · DHCP · portal" (last words) | (270, 452) |

b2 SAY: "Three: phones and laptops automatically try a known test web address when they join. The network intercepts that request and redirects it to the portal, so the phone pops up a login window."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Three» | step three | badge "3" bracketing rows 2–3 | = |
| «automatically» | automatically | a small gear glyph on PhoneScreen | = |
| «test» | a known test web address | row 2 phone → network "test web address (http)" | "test address" |
| «intercepts» | intercepts it | the arrow's head is caught at the gate with a small hook | = |
| «redirects» | redirects it | row 3 network → phone "go to the portal" | = |
| «window» | a login window | PhoneScreen pops "Brightwater-Guest" / "Accept the terms" (last words: whole) | = |

b3 SAY: "Four: the guest accepts the terms, types a code from reception, or signs in. Five: the portal tells the network to let that device's MAC address through, usually for a set time."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Four» | step four | badge "4"; row 4 phone → network "accept" | = |
| «code» | a code from reception | PhoneScreen's second option "code: ____" | = |
| «Five» | step five | badge "5" on a note at the network's lifeline "allow this MAC" | = |
| «MAC» | that device's MAC | the status line retypes "allowed: GuestPhone's MAC" | "allowed: this MAC" |
| «time» | for a set time | the status line adds "· set time" with a timer glyph (last word: whole) | "⏱ set time" (270, 452) |

b4 SAY: "Here's my question. Guests have joined an open SSID, behind this portal. Can someone sitting nearby read their traffic?"
- Predict G2 (`predict: { id: 'g2-portal', … }`).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | the ladder dims to 15% on both layouts (motion N5: no row label peeks through the what-if picture); the gate's status line fades (phone N11); a "?" over PhoneScreen | the status pill (270, 430 / 452) fades |
| «open» | an open SSID | a tag "open SSID · no password" (385, 446) (the status line's spot, now free) | (270, 230) |
| «nearby» | someone nearby | an amber what-if laptop (Client ghost) (400, 300), "what-if" under it | (440, 300) / (440, 344) |
| «traffic» | their traffic | frame dots arc between PhoneScreen and an AP glyph (300, 300) (last word: whole) | AP glyph (100, 300); dots arc to PhoneScreen's top (270, 462) |

b5 SAY: "Yes, they can. The portal controls who gets in, not who can read the traffic. On an open SSID, frames travel over the air unencrypted. If you said yes, you've separated admission from encryption, and that's a classic exam trap."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Yes» | yes, they can | the what-if laptop reads the frames (red tag "readable": a real fault) | (440, 370) |
| «gets» | who gets in | a tag "portal = who gets in" (300, 380) | (270, 360) |
| «read» | not who can read | a tag "≠ who can read" with a lock glyph and a neutral ✕ (300, 406) | (270, 386) |
| «unencrypted» | frames unencrypted | the frames show plain text | = |
| «admission» | admission vs encryption | the "?" becomes a ✓ (praise) | = |
| «trap» | a classic exam trap | an amber tag "exam trap" (300, 432) (last word: whole) | (270, 412) |

b6 SAY: "So pair the portal with Enhanced Open, where devices support it, or a simple passphrase shown in the waiting room."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Enhanced» | Enhanced Open | the frames scramble; the open-SSID tag retypes "Enhanced Open (OWE)" (A6) | = |
| «passphrase» | or a simple passphrase | an alternative tag "or: a passphrase on the wall" (385, 472) | (270, 256) |
| «room» | in the waiting room | a small sign glyph "Wi-Fi: …" by the AP glyph (last word: whole) | (100, 344) |

b7 SAY: "One more limit. Portals can only redirect plain HTTP requests. If a browser goes straight to an HTTPS site, the network can't redirect it without a certificate warning, because it can't show that site's certificate, its digital ID card. That's why devices rely on that automatic test address."
- v2 (beginner S9): "plain HTTP"; (teacher S18) the certificate called back as login b3's "digital ID card".

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «limit» | one more limit | b4–b6's what-if items fade; the ladder back to full | = |
| «HTTP» | plain HTTP requests | row 2's "http" tag glows ✓ | = |
| «HTTPS» | an HTTPS site | a ghost row "https://…" phone → network, caught at the gate; the status line "https: caught" | (270, 452) |
| «warning» | a certificate warning | PhoneScreen shows "certificate" / "warning" with a warning triangle | = |
| «ID» | the site's digital ID card | a small CertCard (login b3's look) with a neutral ✕ beside the gate | = |
| «rely» | rely on the test address | row 2 glows again (last words) | = |

b8 SAY: "So here's Brightwater-Guest at headquarters: VLAN thirty, client isolation on, the guest ACL, and a portal showing Brightwater's terms, approving each device for four hours, at up to five megabits per second each. Enhanced Open where phones support it. Job three, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | Brightwater-Guest at headquarters | the ladder and PhoneScreen fade; HqAir `summary` at FULL label size on the left (CoreSW (240, 150), StaffPC2 (420, 150), LAP2 (240, 300) cell rx 110 ry 70, GuestPhone (290, 350), the GUEST-IN gate) (motion M11) and a summary card on the right (x 520–920, y 110–420) titled "Brightwater-Guest" | `summary` phone geometry (CoreSW (270, 120), StaffPC2 (450, 120), LAP2 (330, 236) no cell, GuestPhone (150, 270), gate (300, 170)); card x 24–516, y 336–560 (phone M4) |
| «thirty» | VLAN thirty | card line "VLAN 30 · 10.61.30.0/24" | = |
| «isolation» | client isolation | "client isolation: on" | = |
| «ACL» | the guest ACL | "ACL: internal ranges blocked" | = |
| «terms» | Brightwater's terms | "portal: terms of use" | = |
| «hours» | four hours | "4 hours per device" | = |
| «megabits» | five megabits each | "5 Mbps per device" | = |
| «Enhanced» | Enhanced Open | "Enhanced Open where supported" | = |
| «done» | job three, done | the dock chip retypes "✓ 3 · guest network" (sfx chime on `done8`) (last word: whole) | = |

b9 SAY: "In Lab thirty-four you'll build it with a simple passphrase, the waiting-room option, plus the VLAN and the ACL, and watch the guest phone lose its way to StaffPC2. Packet Tracer doesn't model captive portals, so the portal is a plan you write down."
- v2 (teacher S6 / beginner S6): Lab 34's Brightwater-Guest uses a passphrase (WPA2-PSK), said in class.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-four» | Lab thirty-four | LabStrip "Lab 34 · Brightwater-Guest, VLAN 30, GUEST-IN" in the band | LabStrip y 576–640 (below the card) |
| «passphrase» | with a simple passphrase | the card's "Enhanced Open where supported" line gains "(lab: passphrase)" | = |
| «VLAN» | the VLAN and the ACL | the card's VLAN and ACL lines glow | = |
| «watch» | watch the guest phone | GuestPhone glows | = |
| «StaffPC2» | lose its way to StaffPC2 | a ping GuestPhone → StaffPC2 stops at the gate (neutral ✕) | = |
| «portals» | PT doesn't model portals | the LabStrip's sub "portal: a written plan" | = |
| «down» | a plan you write down | the card's "portal" line gets a small paper glyph (last word) | = |

b10 SAY: "On the exam: a guest network is a separate SSID and VLAN, an ACL that blocks internal ranges, and client isolation. A captive portal decides who gets in. It doesn't encrypt anything."
- PIN (exam, narrated static card). Phone: the player's pin width.

Motion: one main mover per beat (the page → each numbered step → the question → the readable frames → OWE → the HTTPS
row → the summary card → the lab strip). Longest run with nothing new: ≤ 12 words.
Phone: MsgLadder phone geometry (heads 100 / 430, rows y 180–396, labels ≤ 16 characters), the gate status as one pill at
(270, 430 / 452), PhoneScreen y 462–650 under the ladder; b4–b6's what-if picture placed above (phone M3); b8–b9 the
`summary` map, the card (y 336–560) and the LabStrip (y 576–640).

### 16 · autonomous — Access points that stand alone (`ap-autonomous`, new; `ApCell`, ConfigCard, ApGrid30, DockChip)
Set from frame 1: the main clinic on its own picture (two worlds apart): SW1 (desktop (290, 130); phone (270, 116)) and
ExamAP / WaitingAP (ApCell, named, cells at 35%) on the left half (desktop (180, 260) / (400, 260); phone (150, 220) / (390,
220)) with their SW1 uplinks (motion S18); the right half empty; the top lane free.

b0 SAY: "Last, job four: how all those access points are managed. An autonomous access point is complete on its own. It holds its own configuration, its SSIDs, security, channel and power, and it makes its own decisions."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «job» | job four | DockChip "4 · A dozen APs" | = |
| «autonomous» | an autonomous AP | ExamAP glows; a tag "autonomous" under it | = |
| «configuration» | its own configuration | ConfigCard = np-1-7 StepList (`numStyle: 'none'`, motion reuse) beside ExamAP (x 600–900, y 120–330) titled "ExamAP's own config" | y 330–520 |
| «SSIDs» | SSIDs | card row "SSID: Brightwater-Staff" | = |
| «security» | security | "security: WPA2-PSK" | = |
| «channel» | channel | "channel: 1" | = |
| «power» | power | "power: set by hand" | = |
| «decisions» | its own decisions | the card glows (last words) | = |

b1 SAY: "You configure it through its own web page or command line. That's ideal for a home, or a small office with one or two access points, like ExamAP and WaitingAP at the main clinic, each set up by hand, one at a time."
- v2 (SME S10, phone S16): ExamAP was set up in Lab 6 and WaitingAP in Lab 32, so no single lab is claimed.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «web» | its own web page | a browser glyph points at ExamAP | (60, 220) |
| «command» | or command line | a prompt glyph beside it | (60, 256) |
| «ideal» | ideal for a home | a ✓ tag "1 or 2 APs: ideal" | (270, 548) |
| «office» | or a small office | the tag glows | = |
| «WaitingAP» | like ExamAP and WaitingAP | WaitingAP gets its own ConfigCard outline ("WaitingAP's own config", channel 6) stacked behind | = |
| «hand» | each set up by hand | a tag "each set up by hand · Labs 6, 32" | (270, 576) |
| «time» | one at a time | the two cards glow in turn (last words) | = |

b2 SAY: "Now picture thirty. Change the passphrase, and you log into thirty separate devices. And each access point picks its channel without knowing what its neighbors chose."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty» | picture thirty | the two APs and cards fade; ApGrid30 draws (6 × 5 small AP icons, desktop x 300–900, y 110–420; phone 5 × 6, x 60–480, y 110–470), 0.6 s | = |
| «passphrase» | change the passphrase | a key chip at the grid's left (240, 260) | (270, 500) under the grid |
| «log» | log into thirty devices | a cursor visits the APs one by one with a counter "1 … 30" (3.5 s, so the tedium is felt; motion S18) | counter (270, 530) |
| «channel» | picks its own channel | channel numbers type onto the APs ("1", "6", "6", "11", "1" …) | = |
| «neighbors» | without knowing its neighbors | two neighboring APs with the same "6" flash amber, tag "same channel" (last word: whole) | = |

b3 SAY: "To be fair, autonomous access points aren't wrong. Lab thirty-two's own debrief puts it well: every setting lived on each access point separately, which is fine for three access points and painful for thirty. Headquarters is heading for a dozen, so Dana wants a controller."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fair» | to be fair | the grid's amber clash fades | = |
| «debrief» | Lab 32's debrief | a quote card in the band "Lab 32 debrief" (x 120–840, y 456–512) | band y 560–640 |
| «separately» | each setting on each AP | the card types "every setting on each AP" | = |
| «three» | fine for three | the grid dims all but three APs ✓ "3: fine" (Lab 32 has three: ExamAP, WaitingAP, ExamAP5) | (270, 500), each tag replacing the last (A6) |
| «thirty→thirty3» | painful for thirty | all thirty relight with a neutral tag "30: painful" (not amber: nothing changes, motion table) | = |
| «dozen» | headquarters: a dozen | twelve of the thirty stay lit with a tag "headquarters: a dozen" | = |
| «controller» | Dana wants a controller | the dock chip pulses (last word: whole) | = |

Motion: one main mover per beat (the config card's rows → the second card → the grid and the visiting cursor → the
few / thirty / dozen counts). Longest run with nothing new: ≤ 12 words.
Phone: the APs on top (y 220), ConfigCard y 330–520 (rows ≤ 26 characters); ApGrid30 5 columns × 6 rows (icons 44 units,
channel numbers 19 under each).

### 17 · lightweight — Split MAC (`ap-split`, new; SplitCard, ChainStore)
Set from frame 1: SplitCard: an AP icon (`ApCell`, "lightweight AP") left (desktop (220, 220); phone (130, 200)) and a
controller box (Dev `server` styled "WLC") right (desktop (740, 220); phone (410, 200)), a dashed line between; the duty
lists under each empty; the dock chip.

b0 SAY: "Lightweight access points split the work with a wireless LAN controller, a WLC. The access point keeps the time-critical radio work: sending beacons, and encrypting and acknowledging frames. The controller does the thinking: it holds the configuration, picks each access point's channel and power, and coordinates roaming."
- v2 (teacher M4): the controller's half of the split is named and drawn, not left as "the thinking".

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Lightweight» | lightweight APs | the AP's label "lightweight AP" types | = |
| «controller» | a wireless LAN controller | the controller's label "wireless LAN controller (WLC)" | two lines |
| «radio» | the radio work | the AP's list title "radio work" (220, 300) | (130, 290) |
| «beacons» | sending beacons | row "send beacons" | = |
| «encrypting» | encrypting | row "encrypt frames" | = |
| «acknowledging» | acknowledging frames | row "acknowledge frames" | = |
| «thinking» | the controller thinks | the controller's list title "the thinking" (740, 300) | (410, 290) |
| «configuration→config0» | holds the configuration | row "configuration" | = |
| «channel→channels0» | channel and power | row "channels + power" | = |
| «roaming→roaming0» | coordinates roaming | row "roaming" (last word: whole) | = |

b1 SAY: "That's called split MAC. And careful: MAC here means Wi-Fi's layer two duties, not a MAC address. Those duties are split between the access point and the controller."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «split» | split MAC | a vertical divider between the lists with the title "split MAC" (480, 130) | (270, 130) |
| «careful» | careful | an amber tag "careful" | = |
| «duties» | layer 2 duties | a tag "MAC = Wi-Fi's layer 2 duties" (480, 430) | two lines (270, 430 / 454) |
| «address» | not a MAC address | a struck chip "≠ a MAC address" (neutral) | = |
| «controller» | split between AP and controller | both lists glow (last word) | = |

b2 SAY: "Here's a picture for it. Autonomous access points are like independent corner shops: each owner sets prices and stock alone. Lightweight access points are like branches of a chain: the staff run the till, but head office sets prices, stock and opening hours for every branch at once."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «picture» | a picture | SplitCard fades; ChainStore draws three shop fronts on one street (desktop y 330, x 200 / 480 / 760; phone y 380, x 100 / 270 / 440) | = |
| «corner» | corner shops | each shop gets a tag "own prices" | = |
| «alone» | each owner alone | the three tags glow | = |
| «chain» | branches of a chain | the three signs retype "branch", and a dashed line joins the shops into one chain | = |
| «till» | staff run the till | a till glyph in each branch | = |
| «office» | head office | a head-office building above (desktop (480, 140); phone (270, 160)) | = |
| «once» | every branch at once | arrows from head office to all three branches at once (last word: whole) | = |

b3 SAY: "Map it. The corner shop owner is an autonomous access point. The branch staff at the till are the lightweight access point, doing the radio work. Head office is the controller, and its instructions to each branch are the configuration it pushes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «autonomous» | = an autonomous AP | the shop's tag glows | = |
| «owner» | corner shop owner | a ghost corner shop at (90, 200), tag start (40, 250) "= autonomous AP" (motion S15) | the tag under the street (24, 470) |
| «staff» | branch staff | ONLY the middle till is labelled "= lightweight AP · radio", with a bracket under all three branches (motion S15) | (24, 500) |
| «radio» | doing the radio work | the tills glow | = |
| «controller» | head office = controller | head office relabels "= WLC" | = |
| «pushes» | the configuration it pushes | the arrows' label "= configuration, pushed" beside the right-hand arrow (last word: whole) | in the band (270, 562) (phone M26) |

b4 SAY: "And where it breaks. A branch can keep trading if head office closes for the day. But in the usual mode, called local mode, which you'll see in a minute, a lightweight access point stops serving clients when it loses its controller. That's why controllers usually come in pairs."
- The chapter's "where it breaks" row, said and drawn (the 1.4 lesson: analogies as pictures, mapped, with their limit).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «breaks» | where it breaks | an amber tag "where it breaks" | = |
| «trading» | a branch keeps trading | head office dims (closed); the branches stay lit ✓ | = |
| «day» | closed for the day | a "closed" sign on head office | = |
| «local» | local mode | the street fades; SplitCard returns (icons only, the duty lists faded) with the AP's cell and ApCell `clients { n: 3 }`, a tag "local mode" on the AP (motion S15) | = |
| «minute» | you'll see it in a minute | a small tag "next scenes" by "local mode" | omitted |
| «serving» | stops serving clients | the AP's client dots pulse | = |
| «loses» | loses its controller | the controller goes dark; the AP's `arcs` stop and `clients.dim` → 1 with small red break marks (a real fault) | = |
| «pairs» | controllers in pairs | a second controller box appears beside the first (860, 220), tag "a pair" (last word: whole) | BELOW the first (410, 300), "a pair" (410, 352) (phone M26) |

Motion: one main mover per beat (the two duty lists → the divider → the shops → the mapping tags → the dark controller and
its pair). Longest run with nothing new: ≤ 12 words.
Phone: SplitCard's two columns at x 130 / 410 (lists ≤ 18 characters a row, rows at a 26 pitch from y 290); ChainStore's
street at y 380 with head office at (270, 160); mapping tags in the lower band (x 24, y 470–560).

### 18 · join — How a lightweight access point joins (`ap-join`, new; HqAir `join` (compact), np-1-7 StepList, LabStrip)
Set from frame 1: HqAir in its COMPACT `join` layout at full label size (v2, motion M3): WLC1 (110, 140), CoreSW (340, 140),
LAP1 (210, 300), LAP2 (460, 300), cells rx 110 ry 80 (x 100–570, drawn from b6); WLC1 named, "10.61.60.2" not yet; LAP1 /
LAP2 at 35%; the step list "How a lightweight AP joins" with five empty slots on the right (x 600–920); the dock chip. Phone:
WLC1 (90, 150), CoreSW (270, 150), LAP1 (150, 330), LAP2 (390, 330), LAP names right of the icons (180, 337) / (420, 337)
(phone S9); the step list title (24, 462), rows y 494–622 at a 32 pitch (phone S14).

b0 SAY: "So how does a lightweight access point join? Take LAP1 at headquarters. LAP stands for lightweight access point. It's plugged into CoreSW's port five, which also powers it, over PoE. Step one: it boots, and gets an IP address by DHCP, in the access points' own VLAN, VLAN sixty. Out of the box, it has no useful configuration of its own."
- v2 (teacher S11): "LAP" explained where the name first appears (spoken as the word, not spelled: no bare letter "A").

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «LAP1» | take LAP1 | LAP1 to full, named "LAP1" (ApCell `kind: 'lap'`, its "L" badge) | = |
| «stands» | LAP = lightweight AP | a small tag "LAP = lightweight AP" under the name | (180, 361) |
| «five» | CoreSW's port five | the port tag "Fa0/5" on its link | = |
| «PoE» | over PoE | a small power bolt runs down the link (0.6 s) | = |
| «one→one0» | step one | list row 1 "DHCP: an address" | = |
| «DHCP» | an address by DHCP | an address chip "10.61.60.21" from CoreSW to LAP1 (0.8 s), sub "from .21 up" | "10.61.60.21" in full (phone S4) |
| «sixty» | VLAN sixty | a dashed hull "VLAN 60" around CoreSW's AP ports, LAP1 and WLC1's link | = |
| «configuration» | no configuration of its own | a chip "(empty)" left of LAP1 (100, 300) (last words: whole) | (66, 330) (phone M14) |

b1 SAY: "Step two: it finds a controller. There are three ways: broadcasting on its own subnet, a DHCP option, or DNS."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | step two | list row 2 "find a controller" | = |
| «finds» | finds a controller | a "?" over LAP1 | = |
| «broadcasting» | by broadcast | ripples from LAP1 across the VLAN 60 hull | = |
| «option» | a DHCP option | a chip "DHCP option" under row 2 | = |
| «DNS» | or DNS | a chip "DNS" beside it (last word: whole) | = |

b2 SAY: "A DHCP option is an extra numbered setting DHCP can hand out besides the address. Option three is the default gateway, option six is DNS, and option forty-three carries vendor-specific information: here, the controller's address."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «numbered» | an extra numbered setting | a DHCP offer card under the compact map (x 40–570, y 452–516): title "a DHCP offer (example)" and three empty option rows (v2, SME M3: no lab address on it) | the step list folds to its title; card y 494–640 |
| «three» | option 3 | "option 3 · default gateway" | = |
| «six» | option 6 | "option 6 · DNS" | = |
| «forty-three» | option 43 | "option 43 · vendor-specific" | = |
| «address#2→ctrladdr» | the controller's address | option 43's value "→ controller's address (when it's on another subnet)" (two lines) (last word: whole) | "→ controller (other subnet)" |

b3 SAY: "At headquarters, LAP1 and WLC1 share VLAN sixty, so a broadcast finds it, which is exactly what you'll watch in Lab thirty-three."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «share» | they share VLAN 60 | the offer card fades; the list returns; the VLAN 60 hull glows; WLC1's address "10.61.60.2" types | in full (phone S4) |
| «broadcast» | a broadcast finds it | ripples from LAP1 reach WLC1, which answers with a ✓ chip "here: 10.61.60.2" | = |
| «thirty-three» | Lab thirty-three | LabStrip "Lab 33 · LAP1 and LAP2 find WLC1 by broadcast" (last words: whole) | band y 576 (the list folds to its title) |

b4 SAY: "Step three: it builds a secured CAPWAP tunnel to the controller. UDP fifty-two forty-six carries control messages, and UDP fifty-two forty-seven carries data. Control first, then data: forty-six, forty-seven."
- v2 (SME S6): "secured", as the quiz's ordering item says (the control channel is always encrypted; DTLS can wait).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | step three | the LabStrip fades; list row 3 "secured CAPWAP tunnel" | = |
| «secured» | a secured tunnel | the tube's lock glyph | = |
| «CAPWAP» | a CAPWAP tunnel | a tube draws LAP1 → CoreSW → WLC1 (1.0 s), label "CAPWAP (secured)"; the Gi0/1 port tag HIDES while the tubes show (`portTagAt` o 0; on the compact span y 128 would sit on the tube, motion N3) and returns on local b2 «port» | "CAPWAP" alone above the span (180, 132) |
| «forty-six» | UDP 5246, control | "UDP 5246 · control" ABOVE the tube (220, 114) | the list folds; legend in the band "UDP 5246 = control" (270, 548) (phone M15) |
| «forty-seven» | UDP 5247, data | "UDP 5247 · data" BELOW it (220, 172) | "UDP 5247 = data" (270, 574) |
| «Control#2→ctl4» | control first, then data | an aid tag "control 46 → data 47" in the band (300, 486) | (270, 604) |
| «forty-seven#2→fortyseven4k2» | forty-six, forty-seven | the aid tag glows (last word) | = |

b5 SAY: "Step four: the access point downloads its configuration, from the controller: the SSIDs, the security, and which VLAN each SSID maps to. The controller may also update the access point's software."
- v2 (beginner M4, SME S1, lead decision 2: page 11's new wording): the AP downloads FROM the controller.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | step four | the aid tag fades; list row 4 "download config" | the legend fades; the list returns |
| «downloads» | the AP downloads it | config chips travel WLC1 → tube → LAP1 (0.8 s each); the "(empty)" chip opens into a small card under LAP1 | the list folds; the card opens in the band x 24–516, y 494–640, "LAP1's config" (40, 518) (phone M14) |
| «SSIDs» | the SSIDs | chip "SSID: Brightwater-Staff" lands in it | row (40, 546) |
| «security» | the security | chip "WPA2 · AES" | (40, 572) |
| «maps» | which VLAN it maps to | chip "→ VLAN 10" | (40, 598) |
| «software» | its software | a small "software" chip with a circular arrow (last word: whole) | (40, 624) |

b6 SAY: "Step five: the controller keeps managing the access point. It chooses channels and power across all the access points, coordinates roaming, and spots rogue access points, plugged in without permission, and evil twins nearby that copy Brightwater's SSID to lure clients. Those two are chapter four point two's."
- v2 (beginner M4): one "it" per device; these are the three jobs lightweight b0 listed.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «five» | step five | list row 5 "keep managing"; LAP2 joins with its own tube (0.6 s) and both cells draw | the card folds to a chip "config ✓" (66, 330) and the list returns with row 5 |
| «channels» | chooses channels | channel tags "ch 1" on LAP1, "ch 6" on LAP2 (ApCell `ch`, tagged "example") | = |
| «power» | and power | small power bars under both | = |
| «roaming» | coordinates roaming | StaffLaptop appears in LAP2's cell and slides into LAP1's (motion S11: the later beats inherit it in LAP1's) | = |
| «rogue» | rogue access points | an amber AP icon (ApCell `whatIf`) on a spare CoreSW port (420, 210) with a flag "rogue" | at the empty right slot (450, 150), flag (450, 196) (phone M16) |
| «twins» | evil twins | an amber what-if AP in the frame (860, 380) with "Brightwater-Staff" end-anchored at 920 and a flag "evil twin" | the list folds; the twin in the band (400, 556), "Brightwater-Staff" (400, 598), flag (400, 514) |
| «lure» | to lure clients | a dashed line from StaffLaptop toward the evil twin (amber) | = |
| «four» | chapter 4.2 | a tag "ch 4.2" by the two flags (last words) | (150, 556) |

b7 SAY: "And this is the payoff. Set up one network on the controller, and every joined access point broadcasts it. Change the passphrase once, and both access points pick it up."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «payoff» | the payoff | the amber APs, flags and lure line fade; WLC1 glows | the list returns |
| «one» | one network | a WLAN card on WLC1 "Brightwater-Staff" | = |
| «every» | every joined AP broadcasts it | the SSID tag types on both LAPs at once (ApCell `ssid`, at: [x, y − 40]) | UNDER the LAPs (150, 384) / (390, 384), clear of the tubes (phone M15b) |
| «once» | change it once | a passphrase chip on WLC1 retypes "new passphrase" | = |
| «both» | both pick it up | the change runs down both tubes; both LAPs tick ✓ (last words; sfx chime on `both7`) | = |

b8 SAY: "But notice what didn't change. When a passphrase leaks and you change it on WLC1, every staff laptop still needs the new one typed in by hand, as you'll do with StaffLaptop in Lab thirty-three. A controller fixes the access point side, not PSK's cost. Lab thirty-four's logins fix that."
- Lab 33 step 5: the second angle on PSK, placed after controllers are taught (the 1.6 lesson).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «notice» | what didn't change | StaffLaptop (in LAP1's cell) glows | the two SSID tags fade; StaffLaptop (120, 400) |
| «leaks» | a passphrase leaks | an amber "leaked" tag on the old passphrase chip by WLC1 | = |
| «laptop» | every staff laptop | StaffLaptop's link drops (amber dashed) | = |
| «hand» | typed in by hand | two lines under StaffLaptop's name: "PSK: every laptop," / "by hand → Lab 34" (motion S19) | = |
| «thirty-three» | Lab thirty-three | LabStrip "Lab 33 step 5 · laptops by hand" in the band | band y 576 (the list folds) |
| «side» | the access point side | the two LAPs' ✓ glow | = |
| «cost» | not PSK's cost | the StaffLaptop tag glows | = |
| «thirty-four's→l34fix» | Lab 34's logins fix it | the tag's "→ Lab 34" glows (last words) | = |

Motion: one main mover per beat (the DHCP address → the three ways → the option card → the broadcast answer → the tunnel →
the config chips → LAP2 and the managing → the one change → the laptop that still needs it). Longest run with nothing new:
≤ 12 words.
Phone: HqAir `join` phone geometry (above); the step list y 462–622, folding to its title whenever the band holds a card,
the legend, the evil twin or a LabStrip; tube labels only "CAPWAP" on the span, the ports in the band legend.

### 19 · local — Where the data goes (`ap-local`, new; HqAir `local` + `branch`, LabStrip)
Set: `visual.enter: 'match'` (motion M3): the nodes glide from join's compact positions to `local`'s full ones over the
first 0.6 s while the step list fades (one mover, no cross-dissolve of two maps): CoreSW (480, 140), WLC1 (150, 140) on Gi0/1,
LAP1 (330, 300) and LAP2 (630, 300) with cells and tubes, StaffLaptop in LAP1's cell (290, 350) (motion S12), StaffPC2 at the
right slot on Fa0/1 (820, 140) with "10.61.10.10"; the dock chip. Phone: as `join` + StaffLaptop (140, 370), StaffPC2 at the
right slot (450, 150).

b0 SAY: "Here's my question. StaffLaptop, connected through LAP1, pings StaffPC2, a few meters away on the same switch. Where does the ping go after it reaches the access point? Most people say straight across CoreSW."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | a "?" pill in the top lane | the "?" REPLACES the dock chip until b1 «thinking» (phone S8) |
| «StaffLaptop» | StaffLaptop | StaffLaptop glows | = |
| «pings» | pings StaffPC2 | a ping chip leaves StaffLaptop and stops at LAP1 (0.5 s) | = |
| «meters» | a few meters away | StaffPC2 glows, tag "same switch" | = |
| «Where» | where does it go? | the ping chip at LAP1 pulses "?" | = |
| «Most» | most people say | a small amber ghost tag "most say:" | = |
| «straight» | straight across CoreSW | an amber dashed ghost path LAP1 → CoreSW → StaffPC2 with "?" (last words) | = |
- Predict G3 (`predict: { id: 'g3-local', … }`).

b1 SAY: "In the usual mode, local mode, it goes inside the CAPWAP tunnel, all the way to the controller. The controller unwraps it and puts it on the right VLAN, VLAN ten, back through CoreSW to StaffPC2. If you thought of the tunnel, you're already thinking like the controller."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «local» | local mode | the ghost path fades; a tag "local mode" on LAP1 | = |
| «tunnel» | inside the CAPWAP tunnel | the ping chip rides the tube LAP1 → CoreSW → WLC1 (1.0 s) | = |
| «unwraps» | the controller unwraps it | the chip's outer wrapper opens at WLC1 | = |
| «ten» | VLAN ten | the chip, tagged "VLAN 10", runs WLC1 → CoreSW → StaffPC2 (1.0 s) | = |
| «StaffPC2» | to StaffPC2 | StaffPC2 ticks ✓ | = |
| «thinking» | thinking like the controller | the "?" pill becomes ✓ (praise) (last words) | the ✓, then the dock chip returns |

b2 SAY: "That central path makes VLAN mapping and roaming simple: every access point's traffic appears in one place. It's also why the controller's switch port is a trunk. It carries VLAN sixty untagged, as the native VLAN, for the tunnels, and VLAN ten tagged, for staff traffic."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «central» | the central path | WLC1 glows, tag "one place" | = |
| «roaming» | roaming is simple | StaffLaptop roams to LAP2's cell; its traffic still arrives at WLC1 | = |
| «place» | one place | WLC1's "one place" tag glows | = |
| «port» | the controller's switch port | both tube labels fade (the tubes stay); the Gi0/1 port tag returns and glows (motion M16 / N3) | the tube label fades; "Gi0/1" stays as the port tag (phone M17) |
| «trunk» | the controller's port is a trunk | "Gi0/1 · trunk" above the link (300, 114) | a band legend with a dashed leader up to Gi0/1: "Gi0/1 to WLC1: a trunk" (24, 500) |
| «untagged» | VLAN 60 untagged, native | "VLAN 60 · untagged (native)" below the link, start (180, 172), clear of WLC1's name (150, 186) (motion N3) | "VLAN 60 · native (untagged) · tunnels" (24, 528) |
| «tunnels» | for the tunnels | the tubes glow | = |
| «tagged→tagged2» | VLAN 10 tagged | "VLAN 10 · tagged" start (180, 196) (last words: whole) | "VLAN 10 · tagged · staff" (24, 556) |
Also on the words: «staff» the VLAN 10 label glows.

b3 SAY: "Lab thirty-three builds that trunk in its first step, and in its last you follow this exact ping through the tunnel. And earlier, I drew the guest phone's traffic going straight from the access point to CoreSW. At headquarters it takes this same detour through WLC1, and leaves on VLAN thirty. The guest ACL still stops it at the VLAN thirty gateway."
- The guest scene drew AP → CoreSW before controllers were taught; this beat corrects the picture out loud (the 2.1 lesson:
  the picture must not lag the narration, and a simplification is named when it's lifted).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-three→l33first» | Lab 33 builds it | the legend fades; LabStrip "Lab 33 · step 1 the trunk · step 6 this ping in Simulation" (teacher S7) | band y 576 |
| «trunk→trunk3» | builds that trunk | the Gi0/1 link glows | = |
| «first» | in its first step | the LabStrip's "step 1" glows | = |
| «ping» | this exact ping | the LabStrip's "step 6" glows | = |
| «earlier» | earlier I drew | the LabStrip fades; a ghost of the guest scene's straight path LAP2 → CoreSW (dashed) | = |
| «straight» | straight to CoreSW | the ghost path glows | = |
| «headquarters» | at headquarters | the ghost fades | = |
| «detour» | this same detour | GuestPhone in LAP2's cell (680, 350); a ping chip tagged "→ StaffPC2" rides LAP2's tube to WLC1 (1.0 s) (motion S20) | = |
| «thirty» | leaves on VLAN 30 | the chip, tagged "VLAN 30", runs WLC1 → CoreSW | = |
| «stops» | the ACL still stops it | the chip stops at the "GUEST-IN" gate on CoreSW (neutral ✕) | = |
| «gateway» | at the VLAN 30 gateway | the gate glows (last word) | = |

b4 SAY: "Now a branch office, with lightweight access points and a controller back at headquarters. In local mode, every frame crosses the WAN link and back, even to reach a printer down the hall. That wastes the link."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «branch» | a branch office | the map fades to 0 while HqAir `branch` draws at FULL label size (motion M11): a box "Headquarters" (x 40–360, y 120–420) holding only WLC1 (110, 220) and CoreSW (280, 220) with names; a "branch office" box (x 560–920, y 120–420) with an AP (630, 300), a switch (760, 300) and a printer (870, 300) | phone (phone M18): HQ box y 80–250, title (40, 104), WLC1 (130, 170), CoreSW (390, 170), names y 212; branch box y 360–600, title (40, 384), AP (110, 450), switch (270, 450), printer (430, 450), names y 492 |
| «controller» | a controller at headquarters | WLC1 glows inside the headquarters box | = |
| «WAN» | the WAN link | a link between the boxes at y 270, "WAN link" | vertical link x 270, y 250–360, label (282, 300, start) |
| «printer» | to reach a printer | a frame chip runs AP → WAN → WLC1 → WAN → printer (1.6 s) | = |
| «wastes» | wastes the link | the WAN link turns amber "busy" (last word: whole) | "busy" (282, 326) |

b5 SAY: "So access points there can run in FlexConnect mode, with local switching. The controller still manages them, but client traffic goes straight onto the local switch, and if the WAN link drops, those clients can keep working."
- v2 (SME S5): local switching is what a FlexConnect AP does, not a second name for it; (teacher S8) lightweight b4's
  "where it breaks" is paid off, within the chapter's "FlexConnect APs can keep going".

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «FlexConnect» | FlexConnect | the branch AP's tag "FlexConnect" | (40, 528, start) |
| «switching» | local switching | sub "(local switching)" | (40, 552) |
| «manages» | the controller still manages them | a thin dashed line AP ↔ WLC1 "management" across the WAN | = |
| «straight» | straight onto the local switch | a frame chip AP → switch → printer (0.6 s) ✓; the WAN link back to normal | = |
| «drops» | if the WAN link drops | the WAN link dashes (amber) | = |
| «working» | the clients keep working | the branch chip AP → printer still passes ✓ (last word: whole) | = |

b6 SAY: "And a third model: cloud-managed access points. The controller's job moves to a vendor's cloud dashboard. The access points forward traffic locally, and only management goes to the cloud. Exam questions on this mostly ask about the first two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «cloud-managed→cloudmanaged6» | cloud-managed APs | the WAN link back to solid; a cloud with a dashboard glyph above the branch box (740, 84) | (440, 296), labels end-anchored left of it (390, 288 / 312) (phone M18) |
| «dashboard» | a vendor's dashboard | the dashboard's label "vendor's cloud dashboard" | = |
| «locally» | forward traffic locally | the local frame chip runs again ✓ | = |
| «management» | only management goes to the cloud | a dashed "management" line AP ↔ cloud | = |
| «Exam» | exam questions | a tag "exam:" | = |
| «two» | the first two | the tag completes "exam: autonomous vs lightweight" (last words: whole) | (270, 630) |

Motion: one main mover per beat (the ping stopping → the tunnel trip → the roam + trunk labels → the guest detour → the
WAN round trip → the local shortcut → the cloud). Longest run with nothing new: ≤ 12 words.
Phone: HqAir `local` phone geometry (as `join` + StaffLaptop (140, 370), StaffPC2 at the right slot (450, 150)); the b2 legend
in the band (y 500–556); in b4–b6 the `branch` phone layout at full size (above).

### 20 · ap-compare — Autonomous vs lightweight (`ap-compare`, new; VsRows)
Set from frame 1: VsRows with heads "Autonomous" / "Lightweight" and six empty row slots (desktop rows from y 160 at a 56
pitch, rows 160–440, two-line cells allowed, motion S17; phone six stacked cards from y 96 at an 86 pitch, the last card
110 tall (y 526–636), phone M24); the dock chip.

b0 SAY: "Side by side. Configuration: on each access point, against once, on the controller. Needs: nothing else, against a controller, which can be hardware, virtual, or in the cloud."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Side» | side by side | the heads glow | = |
| «Configuration» | configuration | row 1 label | card 1 |
| «each» | on each AP | Autonomous cell "on each AP" | "Auto: on each AP" |
| «once» | once, on the controller | Lightweight cell "once, on the controller" | "Light: once, on the WLC" |
| «Needs» | needs | row 2 label | card 2 |
| «else» | nothing else | Autonomous cell "nothing else" | = |
| «hardware» | hardware, virtual, cloud | Lightweight cell "a controller: hardware," / "virtual, cloud" | "Light: WLC: hardware, virtual or cloud" (38) |

b1 SAY: "Channel and power planning: manual, per access point, against automatic across all of them. Roaming: each autonomous access point acts alone, and the client simply rejoins. With a controller it's faster, because the controller already holds the client's login and keys, so the new access point doesn't repeat the full login."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Channel» | channel and power | row 3 label "Channels + power" | card 3 |
| «manual» | manual, per AP | Autonomous "manual, per AP" | = |
| «automatic» | automatic across all | Lightweight "automatic, across all" | = |
| «Roaming» | roaming | row 4 label | card 4 |
| «rejoins» | the client rejoins | Autonomous "each AP alone; client rejoins" | = |
| «faster» | faster with a controller | Lightweight "coordinated, faster" | = |
| «keys» | already holds login and keys | its sub "WLC holds the login + keys"; a mini roam inset in the band (StaffLaptop sliding from LAP1's cell to LAP2's) with a "no new login" ✓ tag, gone at «Typical» (teacher S16) | card 4 line "Light: faster: WLC holds login + keys" (37; the sub merged), no inset |
| «repeat» | no full login again | the cell glows (last words) | = |

b2 SAY: "Typical site: a home or small office, against a campus, a hospital or a school. And the exam clues: configure each access point individually, against central management, a controller, CAPWAP, or LWAP, short for lightweight access point."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Typical» | typical site | row 5 label | card 5 |
| «office» | home or small office | Autonomous "home, small office" | = |
| «school» | campus, hospital, school | Lightweight "campus, hospital, school" | = |
| «clues» | the exam clues | row 6 label "Exam clue" | card 6 |
| «individually» | configure each individually | Autonomous "\"each AP individually\"" | = |
| «LWAP» | … CAPWAP, LWAP | the Lightweight clue's second line "\"CAPWAP\" · \"LWAP\"" | card 6 (last card, 110 tall): "Light: \"central management\" ·" (40, 600) / "\"controller\" · \"CAPWAP\" · \"LWAP\"" (40, 624) |
| «point» | LWAP = lightweight AP | a small tag "LWAP = lightweight AP" under the cell (last word: whole) | omitted (spoken) |
Also on the words: «central» the Lightweight clue cell types its first line "\"central management\" · \"controller\"" (row 6 capped at two lines, motion S17).

b3 SAY: "So a small office with one access point and no IT staff? An autonomous access point, set up through its web page. A dozen access points at headquarters? A controller with lightweight access points. Job four, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «small» | a small office | the Autonomous column glows | the cards fold to one line each |
| «autonomous» | an autonomous AP | a ✓ tag "1 AP, no IT → autonomous" (band) | band y 560 |
| «dozen» | a dozen APs | the Lightweight column glows | = |
| «controller» | a controller | a ✓ tag "a dozen → controller + LAPs" | band y 600 |
| «done» | job four, done | the dock chip retypes "✓ 4 · controller" (sfx chime on `done3`) (last word: whole) | = |

b4 SAY: "On the exam: lightweight access points get their configuration from a controller over CAPWAP, UDP fifty-two forty-six for control and fifty-two forty-seven for data. Local mode tunnels client traffic to the controller. FlexConnect switches it locally at a branch."
- PIN (exam, narrated static card). Phone: the player's pin width.

Motion: one row or cell per cue. Longest run with nothing new: ≤ 12 words.
Phone: six stacked cards (title + "Auto: …" + "Light: …", ≤ 38 characters a line); in b3 the cards fold to their titles and
the two ✓ tags take the band.

### 21 · design — Designing for a site (`wifi-design`, new; the shared Rail, VsRows `need`, OptionCards)
Set from frame 1: the shared Rail's nine dashed chips (A9) in two rows (desktop row 1 y 100 "last class" six chips x 60–700, row 2
y 146 "today" three chips; phone three rows of three, y 96 / 134 / 172), no text yet; the centre empty. No dock chip.

b0 SAY: "Last page: putting it together. A scenario question gives you a site and asks for a choice. Work through it in the chapter's order: band, channels and width, the country's rules, names, layout, antennas, then security, guests, and management."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «together» | putting it together | the rail's frame glows | = |
| «site» | a site | a site card in the centre "a site → a choice" (480, 300) | (270, 320) |
| «order» | the chapter's order | the site card moves under the rail; the rail's chips brighten to 35% | = |
| «band» | band | chip 1 "band" | = |
| «channels» | channels and width | chip 2 "channels" | = |
| «rules» | the country's rules | chip 3 "rules" with a small flag glyph (teacher S10) | = |
| «names» | names | chip 4 "names" | = |
| «layout» | layout | chip 5 "layout" | = |
| «antennas» | antennas | chip 6 "antennas"; row 1's tag "last class" | = |
| «security» | security | chip 7 "security" | = |
| «guests» | guests | chip 8 "guests" | = |
| «management» | management | chip 9 "management"; row 2's tag "today" (last word) | = |

b1 SAY: "Try it on the chapter's own drill. A school has forty access points. Staff passwords change every term. The IT team wants to remove a departing teacher's Wi-Fi access, and touch nobody else's devices."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «drill» | the chapter's drill | the site card retypes "School" (480, 260) | (270, 260) |
| «forty» | forty APs | line "40 APs" | = |
| «term» | passwords change every term | line "passwords change each term" | = |
| «teacher's→teachers1» | remove one teacher | line "remove one teacher's access" | = |
| «nobody» | touch nobody else's | line "no one else touched" (last words) | = |

b2 SAY: "Forty access points is a management question, and that points to lightweight access points with a controller. Removing one person, and passwords that change every term, are login questions, and they point to Enterprise, with RADIUS. And WPA3 is the protection on top. So: lightweight access points, with WPA3-Enterprise and RADIUS."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «management» | a management question | chip 9 glows; an arrow from "40 APs" | = |
| «lightweight» | lightweight + controller | the arrow's tag types "→ lightweight + controller", start (660, 210) right of the site card (motion S16) | two lines at the card's right, start x 320: "→ lightweight" / "+ controller" (phone S11) |
| «Removing» | removing one person | "remove one teacher" glows | = |
| «term» | passwords that change every term | "passwords change each term" glows with "remove one teacher" (teacher S9) | = |
| «login» | login questions | chip 7 glows; an arrow from both lines | = |
| «Enterprise» | Enterprise | the arrow's tag "→ Enterprise + RADIUS" start (660, 290) | "→ Enterprise" / "+ RADIUS" (320, …) |
| «protection» | WPA3 on top | a tag "→ WPA3" start (660, 340) | = |
| «So» | so | an answer card "B ✓ Lightweight APs · WPA3-Enterprise · RADIUS" (480, 420) (motion S16: the drill's letter) | two lines (270, 440 / 466) |
| «RADIUS#2→radius2k2» | and RADIUS | the answer card glows (last word) | = |

b3 SAY: "And the wrong answers are wrong for reasons you know now. Autonomous with WPA2-Personal means forty separate configurations and one shared passphrase. A hidden SSID adds no security. And an open SSID with a portal suits guests, not staff."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «wrong» | the wrong answers | three OptionCards in the band (x 60–920, y 456–512), lettered A / C / D | three rows y 490–534 / 540–584 / 590–634, each a title line + a reason line (phone S11) |
| «Autonomous» | autonomous + WPA2-Personal | card A "Autonomous + WPA2-Personal" | = |
| «passphrase» | 40 configs + one passphrase | card A gets a neutral strike and "40 configs, 1 passphrase" | = |
| «hidden» | a hidden SSID | card C "Hidden SSID" struck "no security" | = |
| «portal» | an open SSID with a portal | card D "Open SSID + portal" | = |
| «staff» | guests, not staff | card D struck "guests, not staff" (last word: whole) | = |

b4 SAY: "The chapter's table pairs needs with choices, and four of them come up a lot. Linking two buildings: a point-to-point bridge, from last class. Covering a yard with no cabling: mesh access points. Per-user staff logins: eight oh two dot one X with RADIUS. Visitors accepting terms first: a captive portal."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «table» | needs with choices | everything fades but the rail; VsRows `need` (two columns "Need" / "Choice", four slots, rows from y 230 at a 56 pitch) | four stacked cards y 220–600 |
| «four» | four come up a lot | four row slots pulse | = |
| «buildings» | linking two buildings | row 1 "link two buildings" | = |
| «point-to-point→p2p4» | a point-to-point bridge | "point-to-point bridge" (chip 5's "layout" glows: last class) | = |
| «yard» | a yard with no cabling | row 2 "a yard, no cabling" | = |
| «mesh» | mesh APs | "mesh APs" | = |
| «logins» | per-user logins | row 3 "per-user staff logins" | = |
| «RADIUS» | 802.1X + RADIUS | "802.1X + RADIUS" | = |
| «Visitors» | visitors accept terms | row 4 "visitors accept terms first" | = |
| «portal» | a captive portal | "captive portal" (last words: whole) | = |

Motion: one main mover per beat (the nine chips → the school's lines → the arrows to the answer → the struck options → the
need table). Longest run with nothing new: ≤ 12 words.
Phone: the Rail as three rows of three chips (≤ 10 characters each) at y 96–172, "last class" / "today" end-anchored at
the rows' right ends (504, 134 / 172); the site card y 220–420 (lines x 24–300, the arrow tags at x 320); OptionCards as
three two-line rows (y 490–634); the need table as four stacked cards (title "Need" line + "→ choice" line).

### 22 · lookalikes — The look-alikes (`wifi-lookalikes`, new; np-1-7 LookAlikes `cards`)
Set from frame 1: LookAlikes `cards` with six dashed card slots (desktop 2 columns × 3 rows; phone four at once, `page`
[0, 4) then [4, 6)), heading "Look-alikes" at 35%.

b0 SAY: "Now the look-alikes. WPA3 against Enterprise: one is an encryption generation, the other a login method, and you can have both at once, as WPA3-Enterprise."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «look-alikes→lookalikes0» | the look-alikes | the heading to full | = |
| «WPA3» | WPA3 | card 1's a "WPA3" | = |
| «Enterprise» | vs Enterprise | card 1's b "Enterprise" | = |
| «generation» | an encryption generation | card 1's sub "generation vs login method" types | = |
| «both» | both at once | the sub continues "· WPA3-Enterprise ✓" (last words) | sub two lines |

b1 SAY: "Captive portal against encryption: who gets in, against who can read the frames. Autonomous against lightweight: configured on each access point, against managed by a controller over CAPWAP."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Captive» | captive portal | card 2's a "Captive portal" | = |
| «encryption» | vs encryption | card 2's b "Encryption" | = |
| «frames» | who gets in vs who reads | card 2's sub "who gets in vs who can read" | = |
| «Autonomous» | autonomous | card 3's a "Autonomous AP" | = |
| «lightweight» | vs lightweight | card 3's b "Lightweight AP" | = |
| «CAPWAP» | each AP vs a controller | card 3's sub "each AP vs a controller (CAPWAP)" (last word: whole) | = |

b2 SAY: "And from last class: band steering against roaming. Band steering chooses a band on one access point. Roaming is moving from one access point to another on the same ESSID, as your laptop did in Lab thirty-two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «steering» | band steering | card 4's a "Band steering" | = |
| «roaming» | vs roaming | card 4's b "Roaming" | = |
| «band#3→bandk3» | a band on one AP | card 4's sub "a band on one AP" | = |
| «moving» | moving AP to AP | an arrow glyph on card 4 | = |
| «ESSID» | AP to AP, same ESSID | the sub continues "vs AP to AP, same ESSID" | sub two lines |
| «thirty-two» | Lab thirty-two | card 4 glows (last words) | = |

b3 SAY: "Two more from last class, in a line each. The SSID is the name, and a BSSID is one radio's address for that name. And overlapping channels are worse than sharing one channel."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Two» | two more | — | `page` turns to [2, 6): cards 3–4 move up to the top slots and 5–6 fill the lower two, so the screen stays full (phone S12) |
| «SSID» | SSID | card 5's a "SSID" | = |
| «BSSID» | vs BSSID | card 5's b "BSSID"; sub "the name vs one radio's address" (SME S9) | = |
| «overlapping» | overlapping channels | card 6's a "Overlapping channels" | = |
| «sharing» | vs sharing one | card 6's b "One shared channel"; sub "overlap is worse" (last words: whole) | = |

Motion: one card's line per cue. Longest run with nothing new: ≤ 12 words.
Phone: LookAlikes `cards` phone layout (cards 492 × 96, four at once; subs ≤ 40 characters, else two lines inside the
card); the page turn on b3 «Two».

### 23 · final — Dana's whiteboard, done (`wifi-final`, new; Board21B WB_DECK_23B)
Set from frame 1: Board21B with all four cards solid (lines as at the end of the open), no answers yet.

b0 SAY: "Here's Dana's whiteboard again, with every answer. The vet who left: eight oh two dot one X, so one disabled account locks out one person. The new tablets: the card reader gets its own network, and Staff runs transition mode until the old laptops are gone."
- v2 (lead decision 2): job two's answer follows page 8's new example.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «whiteboard» | the whiteboard | the board glows | = |
| «vet» | the vet who left | card 1's lines fade to 40% and its answer types "802.1X: disable" | = |
| «disabled» | one disabled account | answer line 2 "one account"; ✓ | = |
| «tablets» | the new tablets | card 2's lines fade to 40% | = |
| «network» | the reader's own network | answer "reader: own network" | = |
| «transition» | transition mode | answer line 2 "Staff: transition" | = |
| «gone» | until the old laptops are gone | card 2's ✓ (last word: whole) | = |

b1 SAY: "The waiting room: a guest SSID on its own VLAN, an ACL, and a captive portal. And a dozen access points: lightweight ones, run by a controller."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «waiting» | the waiting room | card 3's lines fade to 40% | = |
| «ACL» | a VLAN and an ACL | answer "guest VLAN + ACL" | = |
| «portal» | a captive portal | answer line 2 "+ captive portal"; ✓ | = |
| «dozen» | a dozen APs | card 4's answer "controller +" / "lightweight APs"; ✓ | = |
| «controller» | run by a controller | the board glows (last word) | = |

b2 SAY: "Four jobs, and one idea under all of them: protect the frames, know who's logging in, keep visitors apart, and manage the access points from one place."
- v2 (motion M12): each phrase types a one-line tag under its card instead of a glow, and the four are framed as one idea.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «idea» | one idea | a dashed frame draws round all four cards, header "one idea" on the board's tab line | = |
| «frames» | protect the frames | under card 2: "protect the frames" | under card 2's answers (card y 184) |
| «logging» | know who's logging in | under card 1: "know who logs in" | = |
| «apart» | keep visitors apart | under card 3: "keep visitors apart" | = |
| «place» | manage from one place | under card 4: "manage from one place" (last word: whole) | "one place for APs" (≤ 19) |

Motion: one card per cue, then one tag per phrase. Longest run with nothing new: ≤ 12 words.
Phone: WB21_PHONE (cards 234 × 204, answers at card y 132 / 158, the b2 tags at card y 184, each ≤ 19 characters).

### 24 · next — The map, complete (`part-map` closing)
visual: as `map`, current 1, doneCues ['d1', 'd2', 'd3', 'd4'] (item order), brightenCues { last0: 0 }, chapterPill { text:
'Both classes ✓', cue: 'ch', at: [690, 420], pAt: [270, 596] }, tags [{ text: 'quiz → chapter done', cue: 'quiz0', at:
[690, 456], pAt: [270, 632] }] (2.2 Part 2's as built).

b0 SAY: "Here's the map, complete. Last class: the air, its bands, channels and names. Today: encryption, logins, guest networks, and controllers. That's both classes of chapter two point three. The quiz finishes it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «map→here» | the map, complete | the cards | = |
| «Last→last0» | last class | Part 1's card brightens | = |
| «encryption→d1» | encryption | item 1 ticks | = |
| «logins→d2» | logins | item 2 ticks | = |
| «guest→d3» | guest networks | item 3 ticks | = |
| «controllers→d4» | controllers | item 4 ticks | = |
| «classes→ch» | both classes | the "Both classes ✓" pill (sfx chime on `ch`) | (270, 596) |
| «quiz→quiz0» | the quiz finishes it | the tag "quiz → chapter done" | (270, 632) |
Also on the words: «channels» Part 1's card glows once.

Motion: one tick per cue. Longest run with nothing new: ≤ 12 words.

### 25 · homework — Homework (`class-plan` homework)
rowCues ['p', 'l33', 'l34', 'quiz', 'next']; previewRows: true; pagesDesc [['Evening 1: p8, 11', 'p'], ['Evening 2: p9, 10',
'nine2'], ['Evening 3: p12', 'twelve3']] (v2, phone S2: colons, so the phone's 40-character wrap gives "Evening 1: p8, 11 ·
Evening 2: p9, 10 ·" / "Evening 3: p12", never a line starting with "·"); labLabel { 'ch2-3-logins-and-guests': 'Lab 34:
Logins for Staff' }; lineCues { l33: { desc: 'd33', opens: 'o33' }, l34: { desc: 'd34', opens: 'o34' }, next: { desc:
'physical4' } }; labDesc (this scene's own, ≤ 30 characters): { 'ch2-3-controller-takes-over': 'Evening 1 · controller + LAPs',
'ch2-3-logins-and-guests': 'Evening 2 · logins + guests' }; rowDesc (desktop only; a phone lab row keeps its two lines) { l33: {
d: 'Evening 1 · WLC + LAPs · saves brightwater-2-3-wlc.pkt' }, l34: { d: 'Evening 2 · logins · saves brightwater-2-3-secure.pkt'
}, quiz: { d: 'Evening 3 · on the chapter\'s last page', p: ['Evening 3 · last page of the chapter', '80% finishes the chapter']
}, next: { d: 'Physical Installations', p: 'Physical installations' } } (v2, motion S1: ≤ 52 characters, 2.2's length; lint
against the row labels); **descAppend { l33: { d: [' · not Lab 32\'s file', 'thirtytwo1', 1] } }** (v2, motion M1b: an existing
option, typed onto the row's "opens" line on desktop; CHECK the line index in the build; phone: the row pulses, the words are
in the subtitle); **phoneLabExtra { l33: ['saves brightwater-2-3-wlc.pkt', 'wlc1'], l34: ['saves brightwater-2-3-secure.pkt', 'keep']
}** (v2, motion S1 / phone S1: 2.2 Part 2's round-2 form, a third line on each phone lab row, so the phone footNote is empty);
sub { d: 'Before the next chapter · about 3 hours, 3 evenings', p: 'About 3 hours · 3 evenings' }, subCue 'evenings0'; footNote
{ d: 'Keep brightwater-2-3-secure.pkt: chapter 2.4\'s Lab 35 opens it', p: ['Keep it: chapter 2.4\'s Lab 35 opens it'], cue: 'keep', glowCue: 'opens4' } (v2.1, phone N10: one phone line at y 592, under the rows that end at y 560, so the hand-off is on screen) (no labPanel in
this scene, so the footNote draws; a footNote never draws under a labPanel); rowPulse { encryption0: 'p', purpose0: 'p',
saved1: 'l33', thirtyone1: 'l33', thirtytwo1: 'l33', pings1: 'l33', wlc1: 'l33', vet2: 'l34', guests2: 'l34', twelve3: 'p',
eighty3: 'quiz', done3: 'quiz', there4: 'next' }. Five rows: desktop rh 72 (y 116–476) + footNote y 500; phone rows 80 tall,
the two lab rows 101 (80 + phoneLabExtra's 21), y 118–560.
Evenings (lab-number order; each reading on the evening of the lab that uses it, the 1.8 rule; reading minutes = the page's
words ÷ the chapter's 6,944 × 95): evening 1 = pages 8 and 11 (691 + 650 words ≈ 18 min: Lab 33 configures WPA2 + AES and a
controller) + Lab 33 (60) ≈ 78 min; evening 2 = pages 9 and 10 (651 + 505 ≈ 16 min: Lab 34's logins and guests) + Lab 34
(60) ≈ 76 min; evening 3 = page 12 (554 ≈ 8 min) + the quiz (≈ 20) ≈ 28 min; total ≈ 182 min = "about three hours" (checks.py).

b0 SAY: "That's today's class. Your homework is about three hours, so spread it over three evenings. Evening one: read pages eight and eleven, out of order on purpose, because Lab thirty-three uses them: encryption and access point types."
- v2 (teacher S14 / beginner S12): why the reading is out of page order.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows' frame (all at 35%) | = |
| «homework→homework0» | the homework | the header sub pulses | = |
| «evenings→evenings0» | three evenings | the sub "about 3 hours, 3 evenings" | "About 3 hours · 3 evenings" |
| «eight→p» | pages eight and eleven | the pages row lights, "Evening 1: p8, 11" | = |
| «encryption→encryption0» | on encryption | the pages row pulses (rowPulse) | = |
| «purpose→purpose0» | out of order on purpose | the pages row's "Evening 1: p8, 11" glows | = |
| «types» | AP types | the pages row glows (last word: pulse only) | = |

b1 SAY: "Then Lab thirty-three, A Controller Takes Over, about sixty minutes, the same evening. It opens the core switch file you saved in chapter two point two's Lab thirty-one, not your Lab thirty-two file, and saves brightwater two three WLC. You'll add VLAN sixty, the controller and two lightweight access points, then follow a laptop's pings through the CAPWAP tunnel."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-three→l33» | Lab thirty-three | the Lab 33 row | = |
| «sixty→d33» | about sixty minutes | "~60 min · Evening 1 · WLC + LAPs · saves brightwater-2-3-wlc.pkt" | "~60 min · Evening 1 · controller + LAPs" |
| «opens→o33» | opens the core file | "opens brightwater-2-2-core.pkt" | = |
| «saved→saved1» | the file you saved | the row pulses | = |
| «thirty-one→thirtyone1» | from 2.2's Lab 31 | the row pulses | = |
| «thirty-two→thirtytwo1» | not your Lab 32 file | " · not Lab 32's file" types onto the row's "opens" line (descAppend) | the row pulses |
| «WLC→wlc1» | saves brightwater 2-3 WLC | the row's "saves …wlc.pkt" glows | the row's third line "saves brightwater-2-3-wlc.pkt" types (phoneLabExtra) |
| «pings→pings1» | follow the pings | the row glows | = |
Also on the words: «sixty#2→sixty1k2» (VLAN sixty) the Lab 33 row pulses.

b2 SAY: "Evening two: pages nine and ten, on logins and guest networks. Then Lab thirty-four, Logins for Staff, a Lobby for Guests, about sixty minutes, in Lab thirty-three's file. You'll add AuthServer, switch staff to eight oh two dot one X, remove vet one, and fence off the guests."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «nine→nine2» | pages nine and ten | "· Evening 2: p9, 10" types; the pages row pulses | = |
| «thirty-four→l34» | Lab thirty-four | the Lab 34 row, "Lab 34: Logins for Staff" (`labLabel`) | = |
| «sixty→d34» | about sixty minutes | "~60 min · Evening 2 · logins · saves brightwater-2-3-secure.pkt" | "~60 min · Evening 2 · logins + guests" |
| «file→o34» | in Lab 33's file | "opens brightwater-2-3-wlc.pkt" | = |
| «vet→vet2» | remove vet1 | the row pulses | = |
| «guests#2→guests2» | fence off the guests | the row glows (last word) | = |
Also on the words: «AuthServer» the Lab 34 row pulses.

b3 SAY: "Evening three: page twelve, the design page and look-alikes, then the chapter quiz. Score eighty percent, and chapter two point three is done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twelve→twelve3» | page twelve | "· Evening 3: p12" types and the pages row pulses | = |
| «quiz→quiz» | the chapter quiz | the quiz row lights "Evening 3 · on the chapter's last page" | two lines |
| «eighty→eighty3» | eighty percent | "80% finishes the chapter" pulses | = |
| «done→done3» | the chapter is done | the quiz row glows | = |

b4 SAY: "Keep the file Lab thirty-four saves, brightwater two three secure: chapter two point four's first lab opens it. Next class is chapter two point four: physical installations, from wiring closets and racks to power and cooling. I'll see you there."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Keep→keep» | keep the file | the footNote types | Lab 34's third line "saves brightwater-2-3-secure.pkt" types (phoneLabExtra) and the footNote line "Keep it: chapter 2.4's Lab 35 opens it" (y 592) |
| «secure» | brightwater 2-3 secure | the footNote's file name glows | = |
| «opens→opens4» | chapter 2.4's first lab opens it | the footNote glows | the Lab 34 row glows |
| «Next→next» | next class: 2.4 | the "Next class: chapter 2.4" row | = |
| «physical→physical4» | physical installations | its description "Physical Installations" types | "Physical installations" |
| «closets» | wiring closets and racks | the row's description glows | = |
| «cooling» | power and cooling | the row pulses | = |
| «there→there4» | see you there | the row glows once | = |

Motion: one row and its lines at a time. Longest run with nothing new: ≤ 12 words.
Phone: rows 80 tall; each lab row is its label + three lines (Lab 33 "~60 min · Evening 1 · controller + LAPs" 39 characters /
"opens brightwater-2-2-core.pkt" 31 / "saves brightwater-2-3-wlc.pkt" 29; Lab 34 "Lab 34: Logins for Staff" / "~60 min · Evening 2 ·
logins + guests" 37 / "opens brightwater-2-3-wlc.pkt" 30 / "saves brightwater-2-3-secure.pkt" 32); the pages description two
lines (≤ 40 each); the one-line phone footNote at y 592.

---

## Class plan rows
Learning path (the brief's shared decision; Part 1's file holds the one PATHS block, both files use it as is): video 1 →
pages 1–7 → Lab 32 → **video 2** → pages 8–12 → Lab 33 → Lab 34 → quiz. 2.1 / 2.2's shape, already supported by
`classPlan()`:
```
'2.3': [
  { kind: 'video', part: 1 },
  { kind: 'pages', from: 1, to: 7 },
  { kind: 'labs', ids: ['ch2-3-two-aps-one-network'] },
  { kind: 'video', part: 2 },
  { kind: 'pages', from: 8, to: 12 },
  { kind: 'labs', ids: ['ch2-3-controller-takes-over', 'ch2-3-logins-and-guests'] },
  { kind: 'quiz' },
],
```
**The labs (network-plus-guide.js lines 5123–5550; verified against the file, which wins over the brief):**
| Row | Lab | Time | Opens (made by) | Saves | Who opens the save later |
|---|---|---|---|---|---|
| Part 1 homework | **Lab 32 "Two Access Points, One Network"** (`ch2-3-two-aps-one-network`, intermediate) | 40 min | brightwater-2-1-backup.pkt (**Lab 27**, chapter 2.1) | brightwater-2-3-waiting.pkt | nobody |
| Part 2 homework | **Lab 33 "A Controller Takes Over"** (`ch2-3-controller-takes-over`, advanced) | 60 min | **brightwater-2-2-core.pkt (Lab 31, chapter 2.2)** | brightwater-2-3-wlc.pkt | **Lab 34** |
| Part 2 homework | **Lab 34 "Logins for Staff, a Lobby for Guests"** (`ch2-3-logins-and-guests`, advanced) | 60 min | brightwater-2-3-wlc.pkt (**Lab 33**) | brightwater-2-3-secure.pkt | **Lab 35** (chapter 2.4) |

- **Intro (plan):** the 8 rows with `previewRows`, `doneO: 0.8` and Part 1's `LAB_DESC_2_3`: "Class: video part 1" ✓ → "Read
  pages 1–7" ✓ → Lab 32 ✓ (rows 1–3 tick on «one», «seven», «thirty-two») → today's video "Class: video part 2" (phone sub
  "Locking and running Wi-Fi") → "Read pages 8–12" ("encryption · logins · guests · AP types · design"; phone two lines "p8
  WPA · p9 logins" / "p10 guests · p11 APs · p12 design") → Lab 33 ("~60 min · Controller + lightweight APs" + "opens
  brightwater-2-2-core.pkt"; spoken "opens the core switch file you saved in chapter two point two's Lab thirty-one, not your
  Lab thirty-two file", with `descAppend` typing " · not this file" onto Lab 32's done row on desktop) → Lab 34 ("Lab 34:
  Logins for Staff" via `labLabel`, "~60 min · Staff logins + guest VLAN" + "opens brightwater-2-3-wlc.pkt"; the chain to Lab
  33 shown by a rowPulse on «thirty-three's», no `chainCue`) → "Chapter quiz" ("80% finishes the chapter"). Heights = 2.2
  Part 2 as built (`p: [48, 48, 62, 58, 80, 80, 80, 64]`).
- **Homework (homework):** pages 8–12 (pagesDesc "Evening 1: p8, 11 · Evening 2: p9, 10 · Evening 3: p12"; the out-of-order
  reading explained aloud in b0) → **Lab 33** (~60 min, **evening 1**, opens **brightwater-2-2-core.pkt** (chapter 2.2's Lab
  31; "not your Lab thirty-two file", descAppend on desktop), saves **brightwater-2-3-wlc.pkt**: spoken, shown on the desktop
  row and as the phone row's third line via `phoneLabExtra`) → **Lab 34** (~60 min, **evening 2**, opens
  **brightwater-2-3-wlc.pkt**, saves **brightwater-2-3-secure.pkt**: its phone third line) → quiz (**evening 3**, 80%) →
  **Next class: chapter 2.4 "Physical Installations"**. Sub "about 3 hours, 3 evenings". Evening 1 ≈ 78 min, evening 2 ≈ 76,
  evening 3 ≈ 28; total ≈ 182 (checks.py). footNote desktop only ("Keep brightwater-2-3-secure.pkt: chapter 2.4's Lab 35
  opens it"); phone `footNote.p: []` (2.2 Part 2's round-2 form). No labPanel in this scene (a footNote never draws under one).
- **Lab pointers inside class** (short; the lab explains its own output): Lab 32 only as a callback on the main clinic's own
  pictures (autonomous b1, b3; lookalikes b2); Lab 33 at open b1 (the PSK network it builds), join b3 (step 3: the broadcast),
  join b7–b8 (steps 4–5), local b3 (step 1 the trunk, step 6 the ping in Simulation); Lab 34 at roles b6 (steps 1–3), leaver
  b4 (step 4: delete vet1), guest b3 (step 5), guest b5 (step 6: GUEST-IN), portal b9 (steps 5–6: the passphrase, the ACL, the
  portal on paper).
- labDesc (plan): Part 1's `LAB_DESC_2_3` (R4 not adopted); homework's own (per evening): Lab 33 'Evening 1 · controller +
  LAPs' (29) · Lab 34 'Evening 2 · logins + guests' (27); desktop rowDesc ≤ 52 characters (2.2's length).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
Each carries a `predict` object in the lesson file (the 2.1 / 2.2 lessons' pattern), used only when the learner turns
pauses on.
- **G1** offline b1 → b2 (≈ 6 min): "The attacker drives home. What can they do with that recording, with no further
  contact with your network?" → "Guess passwords… If you said guess passwords offline, you spotted exactly what WPA3 was
  built to fix." `predict: { id: 'g1-offline', q: 'An attacker recorded one device joining a WPA2-Personal network, then
  went home. What can they do?', options: ['Nothing: the frames are encrypted', 'Guess passwords offline against the
  recorded proof', 'Read the passphrase straight out of the recording'], answer: 1, reveal: 'Message two holds a proof
  calculated from the passphrase, so every guess can be checked at home, millions a second.' }` (the series plan's ~5 min
  predict; check encryption 1; option 3 is the wrong instinct the handshake rules out: "without ever sending the secret").
- **G2** portal b4 → b5 (≈ 18 min): "Guests have joined an open SSID, behind this portal. Can someone sitting nearby read
  their traffic?" → "Yes, they can… If you said yes, you've separated admission from encryption." `predict: { id:
  'g2-portal', q: 'Guests join an open SSID behind a captive portal. Can someone nearby read their traffic?', options:
  ['No: the portal encrypts it', 'Yes: the portal only decides who gets in', 'Only before the guest accepts the terms'],
  answer: 1, reveal: 'A portal is admission control. On an open SSID the frames travel unencrypted; add Enhanced Open or a
  passphrase.' }` (the series plan's ~10 min predict; check guest 2).
- **G3** local b0 → b1 (≈ 24 min): "StaffLaptop… pings StaffPC2, a few meters away on the same switch. Where does the ping go
  after it reaches the access point?" → "In… local mode, it goes inside the CAPWAP tunnel, all the way to the controller… If
  you thought of the tunnel, you're already thinking like the controller." `predict: { id: 'g3-local', q: 'In local mode,
  StaffLaptop (on LAP1) pings StaffPC2 on the same switch. Where does the ping go after LAP1?', options: ['Straight across
  CoreSW to StaffPC2', 'Inside CAPWAP to WLC1, then out on VLAN 10', 'Over the air to LAP2'], answer: 1, reveal: 'In local
  mode every client frame is tunnelled to the controller, which puts it on the right VLAN.' }` (Lab 33 step 6's checkpoint,
  asked BEFORE the answer so the wrong instinct, named in the question, is the learner's own).
- No fourth guess: the cold open's "you'll have a better way" is the HOOK, paid off at leaver b3 (≈ 14 min later) with the
  promise chips ticking; the roles b2 "they mix up the names" is a stated trap, not a guess; login b9's "if that felt like
  a lot, that's normal" is the normalising line.
- Three praise lines, each naming a different method (the recorded proof → offline guessing; separating admission from
  encryption; thinking like the controller).
- Check-ins before big steps: air b0 ("Let's start with what protects every frame"), wpa2 b3 ("Here are the four"), login
  b0 ("This next part is the densest of today, so I'll go one step at a time, and all you need to keep is the order",
  teacher S1), login b9 ("If that felt like a lot, that's normal. The order is what matters"), lightweight b2 ("Here's a picture for it"), join b0 ("So how does a lightweight access point join?"), design b0
  ("putting it together"). Half-time line, with praise: guest b0 (49% of the words). Advance organizer: the open's board +
  b9 ("Locking the air, logging people in, visitors, and many access points").
- Teacher voice, first person to one learner: open b3 ("Most people's first fix…"), offline b1 / portal b4 / local b0
  ("Here's my question"), autonomous b3 ("To be fair"), local b3 ("Earlier, I drew…": the teacher corrects their own
  simplification out loud), homework b4 ("I'll see you there"). Mix-ups and wrong instincts named FIRST: open b3 (change
  the passphrase), wpa2 b1 (the passphrase is not the key) and psk b1 ("the name says key, but it means that passphrase"),
  air b4 (two separate choices), roles b1 ("Most people guess the authenticator is the server that checks your password.
  It isn't"), lightweight b1
  (MAC ≠ a MAC address), local b0 ("straight across CoreSW"), portal b5 (portal ≠ encryption), migrate b1 (transition mode
  is a step), lookalikes (six pairs).
- What to memorize, with an aid: the roles ("the supplicant supplies, the authenticator guards the door, and the server
  decides", roles b5, after the wrong guess is struck in b1), RADIUS ("eighteen twelve to log in, eighteen thirteen…
  accounting", roles b5), CAPWAP ("Control first, then data: forty-six, forty-seven", join b4), the login order (announced
  in login b0, repeated in b9), the five guest layers and the five join steps (StepLists), the ACL rule "first match wins"
  (guest b5). What can wait, said aloud: the 192-bit mode only (wpa3 b5: "The first can wait"; OWE is "you'll need again
  today", teacher M6), the cloud-managed model (local b6).

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz, the page checks or the labs' checkpoints)
Answer letters spread over A–D (C, D, C, A, B).
1. "A café wants its open, no-password Wi-Fi to stop customers reading each other's traffic. Which feature fits?" A: a
   captive portal · B: a hidden SSID · **C: Enhanced Open (OWE)** · D: WPS. (rewatch: wpa3)
2. "At headquarters, StaffLaptop logs in through LAP1 and WLC1. Which device checks dana's password?" A: StaffLaptop · B:
   LAP1 · C: WLC1 · **D: AuthServer** (the RADIUS server; WLC1 is the authenticator that relays). (rewatch: roles)
3. "Why can't an attacker guess a WPA3-Personal password offline from a recording?" A: WPA3 hides the SSID · B: WPA3 uses
   TKIP · **C: SAE makes every guess need a live exchange with the AP** · D: WPA3 removes the 4-way handshake (it still
   follows SAE). (rewatch: wpa3)
4. "A lightweight AP sits on a different subnet from its controller, so its broadcast can't reach it. How can it still find
   the controller?" **A: DHCP option 43, or DNS** · B: CDP from the switch · C: the WPA2 passphrase · D: DHCP option 3.
   (rewatch: join)
5. "Guests on Brightwater-Guest, its own SSID and VLAN, can still reach StaffPC2. What's missing?" A: Enhanced Open · **B: an
   ACL on the guest VLAN that blocks internal ranges** · C: a second portal page · D: band steering. (rewatch: guest)

## Lessons applied (docs/video-review-panel.md through "Chapter 2.2 (Phase 229)", up front)
| Finding | How this plan handles it |
|---|---|
| **2.2: a count shown and a count spoken in two number systems** | Every count is spoken and drawn the same way: six clients (5 staff devices + the phone, drawn and counted, "6"), four messages (four rows numbered 1–4), three roles (three slots), four login steps (rail chips 1–4), five guest layers (list 1–5), five join steps (list 1–5), thirty APs (a 6 × 5 grid), "a dozen" (shown as "a dozen", never "12" beside it), forty APs ("40 APs"), four hours / five megabits ("4 hours", "5 Mbps"). The DHCP options are spoken "option three / six / forty-three" and shown "option 3 / 6 / 43". |
| **2.2: a late "that matters because…" named but not said and drawn** | Each consequence is a beat of its own with its picture: why the door stays shut (roles b3: a stranger's DHCP slips in, a red "stranger inside"), why the guest subnet's permits come first (guest b5: the bracket showing 10.61.30.0/24 inside 10/8), why the controller's port is a trunk (local b2: both VLAN labels on Gi0/1), why controllers come in pairs (lightweight b4: the dark controller, clients dropping, a second box), why a controller makes roaming faster (ap-compare b1, said in full), why the HTTPS site can't be redirected (portal b7: the certificate the network can't show) |
| **2.2: a term used before it's explained** ("handshake", "VTP") | "Handshake" is defined in the sentence that first uses it (wpa2 b2: "four messages that prove…"); key (wpa2 b1), cipher (wpa2 b0), management frames (wpa3 b3), directory (roles b0), EAP / EAPoL (login b1–b2), certificate + TLS (login b3–b4), client isolation (guest b6), split MAC (lightweight b1), DHCP option (join b2), rogue AP + evil twin (join b6), local mode (named in lightweight b4 with "you'll see in a minute", taught local b1), FlexConnect (local b5); the controller is named in roles b2 with "which you'll meet at the end of today's class"; "transition mode" taught before job two's answer. WPA3 / WPA2 in the open are glossed ("the newest Wi-Fi security", "the older WPA2") |
| **2.2: a narrated sequence that starts too late** | Sequences carry durations and start on their FIRST word: the ping trips (local b1: 1.0 s + 1.0 s from «tunnel» / «ten», guest b3 1.6 s from «reach»), the CAPWAP tube (1.0 s from «CAPWAP»), the WAN round trip (1.6 s from «printer» with ≥ 2 s of narration left), the handshake rows (0.6 s each); no typed text on a beat's last word ("last word: whole") |
| **2.2: rules / orders stated loosely** (and 1.8's order of operations) | The 4-way handshake's four messages in order; SAE BEFORE the 4-way handshake ("the four-way handshake still follows"); 802.1X's order (join → EAP conversation → accept with the key → 4-way handshake), stated twice (login b0–b8, then b9's summary); the server decides BEFORE the AP opens (b6 then b7–b8); the portal's five steps in order (the quiz ordering item); the AP's join in order (DHCP → find → CAPWAP → config → manage, the check's ordering item); the ACL's lines in Lab 34's order with the permits first and why |
| **2.1: the picture lagging the narration** | Reset notes in every Set line (what carries over, what leaves) and "For the build 6": the open's board vs the clinic, the ladder shrinking into offline and growing back in wpa3, the clinic callback in psk / leaver, HqAir's guest layout WITHOUT the controller and local b3's spoken correction ("Earlier, I drew…"), the branch box replacing the map |
| **2.1: story clashes with the labs** | v2: the story is where the labs are — headquarters (lead decision 1): Lab 33's controller-run Brightwater-Staff with one shared passphrase (never shown), Lab 34's AuthServer 10.61.10.5 with dana / vet1 (the vet who left IS vet1), the controller as the RADIUS client, VLAN 30 10.61.30.0/24, GUEST-IN's exact lines, the guest phone reaching StaffPC2 before the ACL, Brightwater-Guest with a passphrase, the portal on paper; Lab 33's VLAN 60, WLC1 10.61.60.2 on a native-60 trunk, LAP1 / LAP2 on Fa0/5–6, broadcast discovery (no option 43 on its pool: the offer card is an example), the one-change payoff, the CAPWAP trip. The main clinic (ExamAP since Lab 6, WaitingAP from Lab 32) appears only on its own pictures. The chapter / lab disagreements are filed (A1–A8) |
| **2.1 / 1.8: phone notes for every beat; phone names** | Every beat has a phone column; every scene a Phone line; every device named on phones (A5); the wide layouts are planned as phone-first forms: VsRows as stacked cards, the scan-like ClientList as an opaque card, Ladder3 with ≤ 14-character labels, HqAir's own phone geometry, ApGrid30 5 × 6, DesignRail 3 × 3, LookAlikes four at a time |
| **1.5 / 1.4: pictures that turn back into text; a payoff as a typed card** | The payoff (leaver b2–b3) is the clinic picture itself switching from one key to individual logins, the phone's attempt stopping at a neutral ✕ and the promise chips ticking, not a card. The two comparison tables (PSK vs Enterprise, autonomous vs lightweight) are the chapter's own tables and come AFTER their ideas were drawn as pictures; the guest ACL is shown as Lab 34's real lines, after the gate and the blocked ping were drawn |
| **1.4: a story chip inviting the wrong answer** | Each job's DockChip only in its own scenes; no chip in login (the rail owns the lane) or in the design / look-alike scenes; the vet's callback tag in offline / wpa3 is card 1's title, never an answer |
| **1.4: labels on borders / chips over labels** | Every layout gives labels their own lane (HqAir's name / address rows, the tube labels on the WLC1–CoreSW span, Ladder3's span labels above the rows, the ClientList's opaque card, A6's one tag per spot) |
| **1.5: red for success; a word with two meanings** | A3 lists every red; the what-ifs are amber (A1); "MAC" has its two meanings separated out loud (lightweight b1); "key" always means a secret chip, never the keyboard or a table key; "local" appears as "local mode" (a tunnel to the controller!) and "local switching" (FlexConnect) and the video says both names (local b1, b5), the exam's own trap |
| **1.7: exam traps worded loosely** | "a portal controls who gets in, not who can read the traffic"; "WPA3 is an encryption generation; Enterprise is a login method; they combine"; "transition mode is a step, not the destination"; "six gigahertz requires WPA3, or Enhanced Open"; "MAC here means Wi-Fi's layer two duties, not a MAC address"; "the passphrase is not the key" |
| **1.3: lab detail delivered in class** | Only what the quiz or a lab readback needs: no WLC menu paths, no `switchport trunk encapsulation`, no PT 1645 caveat, no "WPA2 means Enterprise in PT" label quirk (Lab 34's own hints keep them) |
| **1.4: a long homework not split** | About three hours over three evenings, lab-number order |
| **1.4: a title card reusing a lab's name** | "Locking and Running Wi-Fi" (the labs are "A Controller Takes Over" and "Logins for Staff, a Lobby for Guests") |
| **1.7: a forward reference left hanging** | The open's promise pays off at leaver b3 (≈ 14 min); "the controller… you'll meet at the end of today's class" (roles b2) pays off at lightweight b0 (≈ 10 min later); "local mode, which you'll see in a minute" (lightweight b4) pays off at local b1 (≈ 2 min); "later today, gets a long passphrase" (offline b3) at migrate b3 (≈ 2.5 min) |
| **1.3: no spoken half-time point; no praise after a think-moment** | guest b0 (49%), with praise; every predict's answer praises a named method |
| **1.6: a fix that stops short of the claim** | join b8 says out loud that a controller does NOT fix PSK's client-side cost; transition mode is "less strict" with both reasons drawn; Enterprise's devices that can't log in get their own answer (leaver b5) rather than a claim that Enterprise covers everything |
| **2.2 / 2.1: subtitles** | Every SAY run through the real `phraseChunks(say, 8, 72, 40)` and `keepNumbersTogether`: 0 blocks over 38 characters, longest phone phrase 71 characters; labels keep their numbers ("VLAN sixty", "Lab thirty-four", "option forty-three", "port five") |

## Motion plan check (counted, not estimated)
Method: scratchpad l23/p2/pc2.mjs (2.2 Part 2's checker, pointed at this file) run under `node --import
./scripts/lesson-qa/register.mjs`, so it uses the app's own `normWord`, `phraseChunks` and `keepNumbersTogether`: every cue
word found in its beat's SAY at the stated occurrence; duplicate keys per scene (default key = word + beat); the longest
run of spoken words with no new event across each scene (beat tails joined to the next beat's head; a pin is its own still
card; a scene's set counts as its first event); phone subtitle blocks. Target **≤ 12 spoken words between events** (≈ 4.7 s
at 152 wpm, under the 6 s stillness gate). **Result (v2): every cue word found, 0 duplicate keys, longest run ≤ 12 in every
scene, 0 phone blocks over 38 characters (longest phone phrase 71 characters), 5,063 words, 141 beats, 25 scenes, 4 narrated
pins, half-time at guest b0 = 50%.** The v2 rewrite's first count found 3 cue errors («WPA2#2» and «two#2» on single
occurrences, «one#2» where "one" appears once), 6 runs of 13–19 words (each got its own event) and two phone phrases of 73 and
76 characters (join b0, join b5; reworded). **v2.1:** the confirmation round's coordinate fixes were checked by scratchpad l23/p2/v21/layout.py (text boxes ≈ characters ×
size × 0.56, icons, the vet's air link as a segment, the range circles): 22 frames (the phone and desktop `lot` frames of open
b0–b3, psk b0–b3, leaver b1–b5; guest b2; migrate b0 / b3; wpa3 b1; air b0–b1 on Part 1's ClinicAir v2), 0 overlaps, 0
edge or link hits. Numbers: scratchpad l23/p2/checks.py, **56 PASS, 0 FAIL** (v2 adds the gateway
inside 10/8, the first-match order with the deny moved up, the 5 · 5 counter, both intro height sums, and 19 phone /
board / screen text budgets).

| scene | words | longest run | scene | words | longest run |
|---|---|---|---|---|---|
| open | 284 | 12 | guest | 304 | 12 |
| title | 8 | 6 | portal | 365 | 12 |
| map | 62 | 9 | autonomous | 150 | 12 |
| plan | 124 | 11 | lightweight | 214 | 11 |
| air | 168 | 10 | join | 326 | 11 |
| wpa2 | 196 | 12 | local | 303 | 11 |
| offline | 175 | 11 | ap-compare | 192 | 11 |
| wpa3 | 257 | 12 | design | 214 | 12 |
| migrate | 246 | 12 | lookalikes | 123 | 12 |
| psk | 131 | 12 | final | 100 | 11 |
| roles | 271 | 11 | next | 32 | 7 |
| login | 363 | 12 | homework | 207 | 12 |
| leaver | 248 | 10 | **total** | **5,063** | |

Continuous motion that also covers runs (not counted, not relied on): the frame arcs (air, wpa2), the guess counter
(offline b2–b3), the scrambling data block, the ripples (join b1, b3), the class-plan moving bar. One main mover per beat;
every transition dissolves or match-cuts (offline, wpa3, local); no camera moves; no teacher marks.

## Pronunciation watch-list (this part's words, in context; Part 1's file holds the chapter list)
Phonemize every entry IN ITS SENTENCE before recording (generate.py's Tokenizer); add SPOKEN fixes only where the reading
is wrong. Proposed fixes (audio only; subtitles keep the SAY form):
- **WPA2 / WPA3** → "W P A two" / "W P A three" (check it isn't "wuh-pa"); the hyphenated **WPA2-Personal**, **WPA3-Enterprise**,
  **WPA2/WPA3** forms (the SAY never writes the slash form; check the hyphen reads as a pause, not "minus"); **AES** → "A E S";
  **CCMP** → "C C M P"; **AES-CCMP** (migrate b5) → "A E S, C C M P"; **TKIP** → "T K I P" (or "tee-kip"; pick one and keep it);
  **WEP** → "wep" (check it isn't "W E P" in one place and "wep" in another); **SAE** → "S A E" (must not read "say");
  **OWE** → "O W E" (must not read "owe"); **WPS** → "W P S"; **PIN** → "pin"; **PMF** → "P M F" (v2: spoken once, wpa3 b3);
  "deauth" is on screen only, never spoken.
- **802.1X** is always SAY "eight oh two dot one X" (check the final "X" reads "ex", not "times" or "ten").
- **EAP** → "E A P" (must not read "eep" in one beat and "E A P" in another); **EAPoL** → "E A P over LAN" is already said
  in full before it, so SPOKEN "E A P O L"; **PEAP** → "P E A P"; **EAP-TLS** → "E A P, T L S"; **TLS** → "T L S"; **HTTPS** →
  "H T T P S"; **RADIUS** → check "ray-dee-us"; **UDP** → "U D P"; **ACL** → "A C L"; **SSID / ESSID / BSSID / BSSIDs** →
  "S S I D", "E S S I D", "B S S I D's"; **DFS** → "D F S" (map b0); **LAN / WAN** → "lan" / "wan" (check "WAN" isn't "W A N");
  **IT** → "I T" (ap-compare b3, design b1: must not read "it"); **PoE** (existing).
- **Names:** **WLC / WLC1** → "W L C" / "W L C one"; **LAP1** → "lap one" (check it isn't "L A P one" in one beat and "lap"
  in another); **LWAP** → "L W A P" ("LWAP, short for lightweight access point", ap-compare b2); "LAP stands for lightweight access point"
  (join b0: "LAP" read as one word "lap", never spelled, so no bare letter "A"); **CAPWAP** → "cap-wap" (check); **FlexConnect** → "flex connect"; **AuthServer** → "auth
  server"; **StaffLaptop** → "staff laptop"; **GuestPhone** → "guest phone"; **VetLaptop** (not spoken); **StaffPC2**,
  **CoreSW** (2.2's fixes); **Brightwater-Staff / Brightwater-Guest** → "Brightwater staff" / "Brightwater guest" (one
  token each; check the hyphen); **ExamAP / WaitingAP** (not spoken in this part); **vet one** (SAY already words; the
  account is "vet1" only on screen); **dana** (the account, lower case in SAY: check it reads as the name).
- **Words:** "café" (wpa3 b6: check the accent is read "ca-fay"); "organizations", "favorite", "neighbors", "meters",
  "parking lot" (v1.1: the American forms every video uses, Part 1's alignment 10, not the chapter's British ones); "favorite question" (psk b0); "supplicant" (check the stress);
  "authenticator"; "Extensible"; "simultaneous authentication of equals"; "acknowledging"; "evil twins"; "debrief"; v2:
  "colleague" (login b8), "densest" (login b0), "SSID-to-VLAN" (guest b2: one hyphenated token, check it reads "S S I D to
  vee-lan"), "waiting-room option" (portal b9), "Brightwater's headquarters" (open b0).
- **Numbers:** "eighteen twelve", "eighteen thirteen", "fifty-two forty-six", "fifty-two forty-seven", "forty-six,
  forty-seven" (join b4's aid), "one hundred ninety-two bit", "nineteen ninety-nine", "two thousand four", "two thousand
  eighteen", "option forty-three", "eight-digit", "ten dot sixty-one dot thirty dot zero, slash twenty-four", "ten dot zero
  dot zero dot zero", "ten dot sixty-one dot thirty dot one" (guest b5), "ten dot sixty-one dot ten dot five", "brightwater two three WLC" (homework b1: the file name; check
  "WLC" takes its fix inside it), "brightwater two three secure", "VLAN sixty", "VLAN thirty", "Lab thirty-three's".

## Component changes (shared code)
- **None.** Every teach.js option this part uses already exists (lead decision 3): `previewRows`, `doneO`, `labSlots { cue }`
  (no `chainCue`), `lineCues`, `rowDesc` (desktop lab rows; phone pages / quiz rows), `descAppend` (incl. `{ d: […] }` and a line
  index), `subCues`, `videoShort`, `labLabel`, `rowPulse`, `pagesDesc`, `phoneLabExtra`, `footNote` with `p: []`, part-map
  `recap` / `doneCues` / `chapterPill`. No new default-off option is needed, so no shipped video's frames can change.
- **Board21B** is used as shipped (a three-line card, as WB_DECK_21B card 4; no `glyph2`, motion M17).
- **Part 1's np-2-3.js** (not yet built): only the [P2] options Part 1 already adopted (ApCell `kind: 'lap'`, `sub`, `gate`,
  `clients`; Client `kind: 'printer'`, `key`, `badge`) and R10's clarification (an empty `key.text` = the glyph alone).
  ClinicAir is used AS IS (v1.1's R9 withdrawn).

## New components (build risk and what each reuses)
| Component | File | Reuses | Risk / lint focus |
|---|---|---|---|
| **HqAir + hqGeo (six layouts)** | e | 2.2 coreGeo's node / link conventions (not its code), ApCell, Client, Dev, Link, Hull, L3Badge | **High**: six full-size layouts, each linted alone with all its labels on at once (tubes + both labels, VLAN labels, the GUEST-IN gate, the fence, the cloud, the right slot); `lot`'s phone corridor; `join` compact → `local` match-cut |
| AirScene | d | ClinicAir `exam` AS IS + children | the inset, frame bar, attacker and counter all in the free right half; the range circle reaching the attacker |
| ClientList | d | np-1-4 LogLines + Pill | six entries in 186 units; the retype state in leaver b1 |
| PromiseRow | d | np-2-1a TagPill ×3, KIT Check | phone two rows in 80 units |
| GenGrid | d | KIT Txt | four two-line phone cells (≤ 16 characters) |
| RecordingFile + GuessBox | d | KIT Chip, XBadge | the two-line open file; the retyping guess line inside 400 units |
| WpsCard | d | KIT | eight boxes splitting 4 / 4 and filling half by half on phones |
| WB_DECK_23B | d | np-2-1c Board21B | card 2's three lines on the phone card; final b2's tags at card y 184 |
| RoleRow | e | ApCell, Client, Dev `server` | slot 3 end-anchored at 516 on phones; the directory card vs slot 3's name; the relabel |
| Ladder3 | e | np-1-4 MsgLadder's drawing code (copied) | five row slots + the handshake block; head anchors; span labels vs row 1 |
| Rail | e | KIT Pill, np-2-1a TopChip | ONE component for login, design and portal (row, column, single-chip and badge forms) |
| CertCard, PhoneScreen | e | KIT | two-line screen texts ≤ 17 characters in 240 / 220 units |
| VsRows | e | KIT Txt | 56-pitch desktop rows with two-line cells; stacked phone cards, the last one 110 tall |
| ConfigCard | f | np-1-7 StepList (`numStyle: 'none'`) | rows ≤ 26 characters on phones |
| ApGrid30 | f | ApCell (mini) | 30 icons + channel numbers at 19 units (5 × 6 on phones) |
| SplitCard, ChainStore | f | Dev, StoryGlyph | the "pair" box below the first on phones; one till label + a bracket |
| OptionCards | f | KIT Pill | two-line phone rows |

## Shared requests to Part 1 (v2)
- **R1** map recap chips — adopted. **R2** intro heights — adopted (v2 uses 2.2 Part 2's AS BUILT numbers). **R3** `labLabel`
  — adopted. **R4** LAB_DESC texts — not adopted (Part 1's win; this file retyped). **R5** spoken forms — adopted. **R6**
  ApCell / Client [P2] options — adopted, and this file uses those names. **R7** files d / e / f — adopted. **R8** alignment
  A1–A7 as Part 1's items 11–17 — adopted.
- **R9 — WITHDRAWN in v2.** The cold open moved to headquarters (HqAir `lot`, Part 2's own) and the air scene fits
  ClinicAir `exam` at its own coordinates, so ClinicAir needs no `overrides.at` and no `roomsFrame`.
- **R10 (adopted in Part 1's v2):** Client `key { text: '' }` draws the key glyph alone, with no
  empty chip outline (the open's per-device key glyphs, motion M8c). **Adopted by Part 1 (v2).**
- **For Part 1's alignment list:** add A8 (page 11's join wording, fixed by the lead).

## Chapter and lab alignment (Part 2's items = Part 1's ONE list, items 11–17, + A8)
Found while writing v1; none was fixed by this file. **v2:** the lead also applied page 8's worked example (two older staff
laptops + the card reader; the reader on its own WPA2 network; transition mode until the laptops are replaced: migrate b3
follows it), page 11's join step (A8 below) and page 3's analogy (Part 1's). **v1.1:** the lead applied page 10's layer-3 wording (A2 fixed) and Lab
33's passphrase (A3 fixed) after v1; A1 is unchanged, so the video keeps its DNS wording. Also applied by the lead and
checked against this narration: page 2's 6 GHz row now says "must use WPA3 (or Enhanced Open on an open network)", which is
what migrate b2 says; Lab 32 steps 1–2 now set ExamAP to 1 and WaitingAP to 6, the channels autonomous b0–b1 show; page 1's
CSMA/CA line now mentions acknowledgments (Part 1's topic; nothing here depends on it).
- **A1 · The guest ACL's DNS line.** ch-2-3.js line 315 (Brightwater-Guest worked example: "permit DNS to the guest DHCP/DNS
  server; deny 10.0.0.0/8…") vs Lab 34 step 6 (network-plus-guide.js lines 5514–5521: GUEST-IN permits bootps and ICMP to
  10.61.30.1, no DNS line; CoreSW's GUEST pool at line 5490–5492 hands out no DNS server). Not wrong (the lab's guests have
  no DNS server yet), but a learner comparing the two sees different lines. **Video (v2, teacher M5):** shows Lab 34's six lines and says "the lines guests need come first: DHCP for an address, a ping
  to their own gateway so you can test, and DNS if you run a server for them" (guest b5, with a dashed ghost DNS line tagged
  "if you run one"). **Suggest:** the
  chapter example says "permit DHCP and DNS to the guest's server" and Lab 34's step 6 notes in one line that a real guest
  network adds DNS.
- **A2 · DHCP missing from the chapter's layer 3 — FIXED by the lead (v1.1).** Page 10's step now reads "…except what guests
  need: DHCP for an address, and the guest subnet's own DNS server and gateway". **Video:** guest b5 says "what guests need:
  DHCP for an address, and their own gateway", then the DNS line for networks that give guests a DNS server (A1), so the
  narration follows the new page text and still matches Lab 34's lines.
- **A3 · Lab 33's second passphrase — FIXED by the lead (v1.1):** now "Headquarters2026!" (was a North-clinic-sounding name).
  The video still never shows it (join b7 shows "new passphrase"; join b8 says "the new one").
- **A8 · Page 11's join step 4 — FIXED by the lead (v2).** It read "The controller downloads its configuration"; it now reads "The AP
  downloads its configuration (SSIDs, security, VLAN mapping) from the controller, which may also update the AP's software"
  (SME S1, beginner M4). **Video:** join b5 says the same.
- **Note (pack, not the chapter):** the review pack's chapter.txt predated the page-10 edit (SME); the next pack is rebuilt from
  ch-2-3.js.
- **A4 · The 802.1X authenticator's wording.** glossary.js line 1700 (dot1x: "authenticator (AP or switch)") vs the chapter's
  table (page 9: "The AP (or the controller behind lightweight APs)") and Lab 34 step 3 (WLC1). All true (802.1X on switches
  is chapter 4.3's), but the page-9 glossary card a learner taps says "switch". **Video:** "the access point, or… the
  controller behind them" (roles b2). **Suggest:** the glossary card adds "or the controller behind lightweight APs".
- **A5 · Brightwater-Guest's security.** The chapter's example (line 317) says "Enhanced Open for encryption where phones
  support it"; Lab 34 step 5 builds it with WPA2-PSK "Welcome2026" (PT has no OWE). Consistent with the chapter's own advice
  ("a simple WPA2/WPA3 passphrase displayed in the waiting room"). **Video:** portal b6 offers both and portal b8 says
  "Enhanced Open where phones support it". **Suggest:** Lab 34 step 5's story line says why it uses a passphrase ("PT has no
  Enhanced Open; a passphrase on the waiting-room wall does the same job").
- **A6 · RADIUS port 1645 in Packet Tracer.** Lab 34 step 2's hint handles it (enter whatever AuthServer shows). The video says
  1812 only (the chapter, the glossary, the quiz). No change; listed so the reviewers don't flag it.
- **A7 · The chapter's "Pick the design" drill option C** ("Autonomous APs with a hidden SSID") — design b3 calls it "A hidden
  SSID adds no security" (the option's real flaw; the autonomous half is already struck by option A's reason). No change.

## For the build (checks the plan can't settle)
1. **Lessons file:** `LESSONS['network-plus']['2.3'] = [{ …LESSON_NP_2_3, audio }, { …LESSON_NP_2_3B, audio }]` (Part 1 adds
   the key); ch-2-3b-lesson.js imports `CHAPTER_2_3_MAP` and `LAB_DESC_2_3` from ch-2-3-lesson.js; the lesson file is GENERATED
   from this plan (every SAY word for word; every cue from the tables and "Also on the words" lines; default key = word +
   beat number; the three `predict` objects G1–G3; the four pins).
2. **Shared drawings first (Part 1's np-2-3.js, frozen before any scene file):** ApCell / Client with the [P2] options Part 1
   adopted and R10's empty key text; ClinicAir `exam` AS IS. Then AirScene on ClinicAir, checking every coordinate this file
   gives its children against ClinicAir's real geometry (adjust the children, never ClinicAir).
3. **HqAir first among Part 2's drawings:** `hqGeo` with all six layouts (`lot`, `guest`, `summary`, `join`, `local`,
   `branch`), each linted alone on both layouts with all its labels on at once, and the `join` → `local` match-cut rendered at
   0 / 0.3 / 0.6 s. No layout may scale text (A8).
4. **teach.js checks (existing options):** render plan b1 at «thirty-two» + 0.6 s (the descAppend " · not this file" on Lab
   32's done row) and homework b1 at the same cue (on the "opens" line: CHECK the line index); render both intro and homework
   on phones with 2.2 Part 2's heights and the phoneLabExtra third lines (rows end ≤ 560).
5. **Packet Tracer checks (Labs 33 and 34's files):** LAP1 / LAP2 get .21 / .22 (the plan shows "10.61.60.21" + "from .21
   up", so the order doesn't matter on screen); GUEST-IN as `show access-lists` prints it; Brightwater-Guest's passphrase
   screen (portal b9 only says "a simple passphrase").
6. **Reset table (stale state, the 1.7 lesson):** open b2 «tell» fades the counter and the b0 tags; b3 «fix» fades ClientList;
   b4 «better» dims the picture; b5 «first» fades it and PromiseRow; b9 «class» fades the file tags. air b0 «Wi-Fi» fades
   the inset; b2 «history» fades AirScene; b3 «forms» fades the timeline. wpa2 b1 «passphrase» clears the frame bar; b2
   «joins» fades the chips; b3 «four» fades "never sent"; b4 «encrypted» fades the formula. offline Set match-cuts the
   ladder; b4 «second» fades GuessBox. wpa3 Set match-cuts it back; b2 «Second» fades the ladder and b1's items; b3 «Third»
   fades the file; b5 «wait» clears the left half. migrate b2 «six» fades the path; b3 «plan» re-places the drawing; b4 «WPS»
   fades the plan. psk b2 «problems» fades the chips; b2 «morning» fades the ghosts. roles b1 «isn't» fades the ghost label
   and the amber tag; b5 «aid» moves the phone directory; b6 «headquarters» fades the aid card. login b2 «laptop» fades the
   band's EAP tag; b6 «three» fades the tube, method label, attacker, conversation rows and check arrow; b7 «four» fades the
   VLAN tags; b9 «normal» dims the ladder. leaver b1 «best» fades ClientList; b2 «vet» fades VsRows; b4 «thirty-four» fades
   PromiseRow; b5 «thing» fades the LabStrip and the panel. guest b4 «three» fades "the catch"; b5 «twist» fades the list (and
   on phones the map); b6 «Four» fades the CmdCard. portal b4 «question» dims the ladder; b7 «limit» fades b4–b6's what-if
   items; b8 «headquarters» fades the ladder and PhoneScreen. autonomous b2 «thirty» fades the two APs and cards; b3 «fair»
   fades the clash. lightweight b2 «picture» fades SplitCard; b4 «local» fades the street. join b2 «numbered» folds the list
   (phone); b3 «share» fades the offer card; b4 «three» fades the LabStrip; b5 «four» fades the aid tag; b6 «five» folds the
   config card (phone); b7 «payoff» fades the rogue / twin flags; b8 «notice» fades the phone SSID tags. local Set match-cuts
   from join; b2 «port» fades the tube labels; b3 «thirty-three» fades the legend; b4 «branch» fades the map. ap-compare b2
   «Typical» fades the roam inset; b3 «small» folds the phone cards. design b4 «table» fades all but the rail. final b0–b1
   each answer dims its card's lines first.
7. **Lint targets** (both layouts): HqAir `lot` with the key glyphs, "update" tags, the counter, the ClientList and the vet's
   phone link through the phone corridor; RoleRow's slot 3 end anchors with the directory; Ladder3's five slots + the
   handshake block + the band items; HqAir `guest` with the left-column StepList / CmdCard and the right-half map; PhoneScreen's
   two-line texts; HqAir `join` compact with the step list, the tube labels above / below and the phone band legend; HqAir
   `local`'s Gi0/1 labels; VsRows' last-card 110-unit form; ApGrid30's channel numbers; the WB_DECK_23B three-line card 2.
8. **Run every SAY through `scripts/lesson-qa/static.mjs --draft`** once the lesson file exists; then phonemize the
   watch-list in context before recording.

## Self-check against the build rules (docs/video-build-standard.md; v2)
| Rule | Status |
|---|---|
| What → how → Brightwater example → second angle → why, for every major idea | ✓ (Length lists the five chains; v2 adds the reasons the teacher asked for: migrate b3, guest b5, offline b4, wpa3 b0–b1) |
| Teacher voice: first person, mix-ups first, memorize + aid, what can wait, check-ins, ≤ 3 guesses answered next line | ✓ (roles b1's struck wrong guess, login b0's check-in, only the 192-bit mode "can wait"); 3 guesses, each answered and praised |
| Class framing: map, plan intro, homework with every lab's number, name, start file, time, save, next | ✓ (Lab 33's file from 2.2's Lab 31 and "not your Lab thirty-two file" in plan b1 and homework b1; saves on the phone rows) |
| Facts match the chapter and the labs | ✓ the story is where the labs are (headquarters); the lead's page 8 / 10 / 11 edits followed; A1–A8 filed |
| Everything said is drawn; nothing before its word; promised payoffs shown | ✓ the open's counter and "which one?" are answered on screen (leaver b1, b3); heads, dock chip and list title on their words (motion S3) |
| Sequences finish inside their beat | ✓ durations given; scene-ending and beat-ending typing marked "whole" (motion S2) |
| One main mover; set from frame 1; no ≥ 6 s still | ✓ longest run ≤ 12 words in every scene; match-cuts for the ladder and the map size changes |
| Red only for faults; amber = change / what-if; neutral ✕ = blocked | ✓ A1–A3 (v2: wpa2 b0's drop is neutral, guest b3 has no red ✓, roles b3 amber) |
| No scaled text; dedicated layouts | ✓ A8: six HqAir layouts, AirScene at ClinicAir's own geometry, migrate b3 re-placed at full size |
| Phone: ≥ 19 units, full text colour, no half-empty screens, nothing off the edge, no text on borders | ✓ planned per beat from the phone review's coordinates; text budgets checked by checks.py; to verify in the capture lint |
| Marks: none planned | ✓ |
| Cue keys scene-scoped; sfx on keys; predict answers spoken | ✓ checker: 0 duplicate keys; sfx on `done4`, `done3`, `done8`, `both7`, `ch`; G1–G3 answered in the next beat |
| Homework: lab time + start file on every row; lab pointed to where its idea is taught | ✓ rows; Lab 33 step 6 pointed to at local b3 (teacher S7) |
| Shared code: existing options only | ✓ no new option (Component changes) |

## Review log
- **v2.1 — APPROVED 2026-12-24 (plan review panel, two rounds):** the confirmation round (the "## Confirmation round (v2)"
  sections of the five reviews in scratchpad l23/pp2/): beginner, SME, teacher and motion APPROVE WITH NOTES; phone NOT
  APPROVED on N1–N7, all caused by the vet's phone moving to (300, 520) in the new `lot` layout. Applied: **phone** N1 ("?" on
  the link), N2 ("still joins" end-anchored left of the phone), N3 (the key chip start (24, 446); "built in Lab 33" under
  "Headquarters"; the phone SSID tag kept short because "· Lab 33" would cross the link), N4–N5 (ghost / cost tags and psk's
  two chips end-anchored at x 292), N6 (device slots 62 / 145 / 230 / 400 / 474), N7 (leaver's directory panel on the left),
  N8 (guest phones, "not ours", the hull label outside the hull; the cloud label start-anchored), N9 (migrate's devices), N10
  (a one-line phone footNote for Lab 35), N11 (portal's status pill fades on «question»), N12 (psk b1's two phone lines),
  and the partly fixed M5 / M7 / M27 through those, plus psk b2's moved phone losing its link on both layouts (on phones it would cross the
  laptop at x 400, on desktop problem 2's lines; a red ✓ badge keeps "joined"); **motion** M6 (wpa3 b1's closed file chip at (700, 486), the bracket fading on «live»,
  the counter in the attacker's tag line), M13 (desktop: the vet's phone slides to (880, 440), "still joins" end-anchored (918,
  398)), N1 (the desktop SSID line "Brightwater-Staff · Lab 33"), N2, N3 (the Gi0/1 tag hides while tubes show; local b2's lower
  labels start at x 180), N4 (migrate b3 positions), N5 (portal ladder at 15%), N6 (leaver's log y 440–516; the panel fades on
  «nobody», returns on «AuthServer»), N7 (phone range circle r 390), and N8's polish (homework colon forms, login «time» typing
  the rail chips, ap-compare «done» whole); **teacher** N1 (air b0 "Take the main clinic's exam room, from last class", tag "main
  clinic · Part 1") and N2 + **SME** note 2 together (migrate b3 "…but only while the two old laptops last, because it leaves
  every device open to a downgrade to WPA2"); **SME** note 1 (autonomous b3 "fine for three access points", as Lab 32's
  debrief); **beginner** (join b6 "copy Brightwater's SSID"). Part 1's v2 shared-prop changes followed: ClinicAir v2 geometry
  in AirScene (Records right of SW1, the free area below y 150 / 180), ApCell radio tabs beside the icon and SSID text on room
  cards (neither used here), Client `nameO: 1` set for every named Client, R10 adopted, intro phone heights [48, 48, 62, 58, 80,
  80, 80, 64] (already used). Checks re-run: pc2.mjs PASS, checks.py 56 / 56, layout.py 22 frames / 0 hits.
- **v2 — IN REVIEW (confirmation round) (2026-12-24):** plan review round 1 (reviews in scratchpad l23/pp2/, all five graded
  GOOD) applied with the lead's decisions: (1) the story moved to HEADQUARTERS (open, psk and leaver on HqAir `lot`; no
  main-clinic device or passphrase on a headquarters picture; the main clinic only in air and autonomous); (2) the chapter's
  new page 8 / 10 / 11 wording followed; (3) existing teach.js options only, 2.2 Part 2's shipped phone heights; (4) no shrunk
  maps (six HqAir layouts); (5) motion's reuse (LogLines, StepList, TagPill, one Rail); (6) pin cards keep the spoken form
  (the digits-vs-words card is a player backlog item). 4,756 → 5,063 words, 31.3 → 33.3 min.
  - **SME (3 MUST, 14 SHOULD):** MUST 1 (open b1's lab history) resolved by the story move — no lab is claimed for the passphrase;
    MUST 2 (offline b0: both numbers from messages one and two; RecordingFile's two lines); MUST 3 (join b2: "a DHCP offer
    (example)", option 43 "when it's on another subnet"). SHOULD 1–14 all applied (join b5 direction, login b8 "keys built from
    its own login", guest b5 "a ping to their own gateway", "ACL: internet yes, internal no", FlexConnect "with local
    switching", "secured CAPWAP", "disconnect (deauth)" + "usually unprotected", the pin's "or Enhanced Open", "one radio's
    address for that name", "each set up by hand" with no single lab, offline b4's "knows", leaver's names now all
    headquarters', the full "single-purpose devices", design b1's full stop). Notes taken: "decent passphrase: holds",
    "internet (planned)". Skipped: the network name in the proof formula (the SME's optional note; kept at "passphrase + both
    numbers").
  - **Teacher (6 MUST, 18 SHOULD):** M1 migrate b3's reasons (with page 8's new order); M2 the open's counter and log paid off
    on screen (leaver b1, b3); M3 the struck wrong guess in roles b1; M4 the controller's three jobs in lightweight b0; M5 the
    ACL's first-match reason, the DNS clause shortened; M6 only the 192-bit mode "can wait". SHOULD S1–S18 applied except S16's
    inset on phones (desktop only: the phone card has no room; the merged line carries it) and S10's flag glyph is decorative
    only. S5's ClientList callback became per-device "?" badges (motion M13d's cut, same callback said aloud).
  - **Motion (18 MUST, 21 SHOULD):** M1 (no chainCue; descAppend + rowPulse), M2 (guest list on the left, CmdCard in the left
    column), M3 (compact `join` + match-cut to `local`), M4 (five slots + a handshake block; CertCard in the band; VLAN tags in the
    band), M5 (step badges, wider PhoneScreen, one gate status line, title moved), M6 (wpa3's left half as the stage), M7
    (AirScene's children in the free half), M8 (open's counter, tags, key glyphs, phone corridor), M9 (the house never on the
    file), M10 (moot: leaver is headquarters now), M11 (`summary` and `branch` layouts at full size), M12 (final b2 tags + "one
    idea" frame), M13 (psk's right column, ghosts in the band, "?" badges), M14 (the directory card), M15 (migrate tags above),
    M16 (tube labels above / below; Gi0/1 labels spread), M17 (no glyph2), M18 (2.2's built heights) — all applied. SHOULD
    S1–S21 applied (S9's crossing SAE arrows, S10 match-cut, S11 roam LAP2 → LAP1, S18 the slower cursor).
  - **Beginner (5 MUST, 13 SHOULD):** M1 one word, "passphrase" (wpa2 b2, psk b1, air b3, wpa3 b1–b2); M2 SAE's replacement said in
    plain words; M3 resolved by the headquarters story (+ "Brightwater doesn't own", "on headquarters' network"); M4 join b5 /
    b6 direction and pronouns; M5 why a recording opens an old session. SHOULD S1–S13 applied (LWAP and LAP glossed,
    certificate "I'll explain in a minute", RADIUS glossed in plan b2, "connects… isn't on the network yet", Lab 34's guest
    passphrase, "offline" said in the answer, WPS halves, "plain HTTP", design's full stop, "a handful of access points", why
    pages 8 + 11 go first).
  - **Phone (27 MUST, 17 SHOULD):** M1 resolved by the story move; M2–M27 applied with the reviewer's coordinates (PhoneScreen
    240 wide with two-line texts; the portal's what-if picture placed; the `summary` layout + card + LabStrip; psk's chips and
    list in the band with the vet's phone moved; leaver's directory in the parking lot; PromiseRow in two rows; RoleRow and
    Ladder3 anchors; the login band; the guest cloud, CmdCard and 10/8 box; join's config card, legend, rogue / twin; local's
    legend and `branch`; wpa3's SAE caption and titles-only list; offline's house; migrate re-placed at full size; the plan's
    ✕-free phone row; ap-compare's three-line last card; the open's five collisions). SHOULD S1–S16 applied; **S17 (pin cards
    show numbers as words) not applied: lead decision 6, a player backlog item**.
- **v1.1 (2026-12-24, DRAFT, reconciled with Part 1's DRAFT v1 and the lead's chapter / lab edits):** class-plan rows
  retyped to Part 1's `LAB_DESC_2_3`; "not your Lab thirty-two file"; guest b2's callback; A2 / A3 fixed; Part 1's drawing
  names; American spellings.
- **v1 (2026-12-24, DRAFT):** written by the Part 2 planner from the brief (scratchpad l23/PLANNER_BRIEF.md), without Part
  1's file. Checked by script (pc2.mjs; checks.py, 31 numbers).
