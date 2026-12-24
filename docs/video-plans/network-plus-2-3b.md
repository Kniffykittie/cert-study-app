# Network+ 2.3 Wireless Devices and Technologies, Part 2 "Locking and running Wi-Fi" — video plan

Status: DRAFT v1.1 (2026-12-24) — reconciled with Part 1's DRAFT v1; written for plan review (stage 2 of
docs/video-build-standard.md); not yet reviewed

Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-2-2b.md (APPROVED v2.2, the newest Part 2:
format, depth, class framing, conventions) and docs/video-plans/network-plus-2-2.md / -2-1.md (how a Part 1 file owns the
shared sections). **Sibling plan written at the same time:** docs/video-plans/network-plus-2-3.md (Part 1 "The air:
bands, channels, and names", pages 1–7), which OWNS the shared sections: `CHAPTER_2_3_MAP`, the learning path
(`PATHS['network-plus']['2.3']`), both parts' class-plan rows, `LAB_DESC_2_3`, the conventions, the chapter pronunciation
watch-list, the shared drawings in np-2-3.js (with Part 2's extension points marked [P2]) and the one chapter / lab
alignment list. v1 was written before that file existed; **v1.1 reconciles this file with Part 1's DRAFT v1** ("Matching
Part 1's shared sections"): Part 1 adopted R1–R3 and R5–R8, kept its own lab descriptions instead of R4, and this part
asks one more default-off option (R9). Every lesson in docs/video-review-panel.md, through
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
    Open**; the Brightwater upgrade plan (transition mode now; the card reader on its own WPA2 network with a long
    passphrase on a restricted VLAN; WPA3-only once it's replaced); **turn off WPS** (PIN checked in two halves → hours →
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
    interface (VLAN 10, 10.61.10.2) + the Brightwater-Staff WLAN (WPA2, AES, PSK Clinic2026!) pushed to both APs;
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
  - **Lab 32** (Part 1's homework, done before this class) is called back four times: its passphrase on both APs (open
    b1), its two hand-configured autonomous APs (autonomous b1, b3) and its roaming laptop (lookalikes b2).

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
`phraseChunks` and `keepNumbersTogether`; the 4 narrated pins included): **4,756 words, 141 beats, 25 scenes → ≈ 31.3 min
at 152 wpm** (the 2.1 / 2.2 planning rate), ≈ 29.4 min at 162 wpm (2.2 as recorded). Under the ~40-minute ceiling.
- **Why this length:** this part carries five of the brief's "slow is right" topics and takes each slowly: the 4-way
  handshake message by message (wpa2 b2–b4) and why it allows offline guessing (offline, five beats, with the guessing
  loop drawn), SAE as a live exchange (wpa3 b0–b1), the three 802.1X roles one per beat plus why the door stays shut
  (roles), the login in four steps over ten beats (login), the captive portal's five steps (portal b1–b3) and split MAC
  with the AP's join in five steps (lightweight, join). Each leaf bullet gets what → how → a Brightwater example → a
  second angle → why: WPA2 (the handshake → the parking-lot attacker → the vet who could decrypt), WPA3 (SAE → forward
  secrecy → PMF → the café's OWE → the clinic's migration), PSK vs Enterprise (the problems → the roles → the login → the vet
  locked out → Lab 34's vet1 → Lab 33's leaked passphrase, join b8), captive portals (the sequence → the predict on reading
  traffic → the HTTPS limit → Brightwater-Guest), autonomous vs lightweight (Lab 32's two APs → thirty APs → the chain
  store → LAP1's join → local mode's detour → a branch on FlexConnect → the table).
- **Split check:** this part matches its homework exactly (pages 8–12, Labs 33–34, the quiz). It is shorter than Part 1
  (≈ 53 min of reading there, ≈ 42 here) and needs no split.
- No spoken video durations; lab times are spoken only in the class plan and the homework. **Half-time line:** guest b0
  ("We're about halfway through today's class, and you've just done the two hardest pages"), at the authentication →
  guest boundary (49% of the words, counted by script).

## Addresses and names (one source of truth: the chapter pages and the labs; every number checked by script)
- **Brightwater Veterinary Clinic**, mentor **Dana**, the learner = the junior tech. Two worlds, never drawn together:
  1. **The main clinic** (Lab 32, Part 1's homework; Part 1's drawing): **SW1**, **ExamAP** (AccessPoint-PT, SW1 Fa0/4) and
     **WaitingAP** (SW1 Fa0/7), both autonomous, both broadcasting **Brightwater-Staff** with WPA2-PSK, AES and the
     passphrase **Clinic2026!** (Lab 32 step 2; shown on screen in open b1 and psk b3, never spoken); **VetLaptop** (WPC300N).
     The cold open's five staff devices (two tablets, VetLaptop, a printer, the card reader) are the chapter's own list
     ("every tablet, laptop, and printer"; the card reader from page 8's worked example); only VetLaptop has a lab name,
     the others are drawn generically. **The vet's phone** is a personal device with no lab name; **ExamAP's channel 1 and
     WaitingAP's channel 6** are what Lab 32 steps 1–2 now set (the lead's edit, Part 1's alignment 2), used on autonomous
     b0–b1's config cards.
  2. **Headquarters** (Labs 31, 33, 34; HqAir): **CoreSW** (3560-24PS, layer 3, PoE, `ip routing`) with **StaffPC2
     10.61.10.10** (Fa0/1, VLAN 10); **VLAN 60 WLAN-Mgmt 10.61.60.0/24** (SVI 10.61.60.1, pool APS, .1–.20 excluded → APs
     from **10.61.60.21** up); **WLC1** (WLC-2504) **10.61.60.2** on **Gi0/1**, a trunk with **native VLAN 60** and allowed
     **10,60** (+30 in Lab 34); **LAP1** (3702i) on **Fa0/5**, **LAP2** on **Fa0/6** (VLAN 60, PoE, PortFast); the staff
     dynamic interface **10.61.10.2** (VLAN 10); **StaffLaptop** (Laptop-PT, WPC300N, 10.61.10.21+); **AuthServer**
     (Server-PT, **Fa0/7**, VLAN 10, **10.61.10.5**, RADIUS, client WLC1, users **dana** and **vet1**); **VLAN 30 Guest
     10.61.30.0/24** (SVI 10.61.30.1, pool GUEST from .21; the controller's guest interface 10.61.30.2); **Brightwater-Guest**;
     **GuestPhone** (Smartphone-PT, 10.61.30.21 shown as its first lease in portal b1); **GUEST-IN** inbound on interface
     vlan 30. Channel tags "ch 1" / "ch 6" on LAP1 / LAP2 in join b6 illustrate the controller's choice (the lab never
     sets them; tagged "example" on screen).
- **The leaver** is "the vet who left" (the chapter's worked example) and, in Lab 34, the account **vet1** ("vet1 has left
  the practice"). Spoken "vet one"; no pronoun is used for the vet anywhere (the chapter uses none).
- **Generic, tagged examples** (never mixed with the story): the parking-lot attacker and the café (what-ifs, amber); the
  chapter's school (design b1–b3); the branch office (local b4–b6; the chapter's own "a branch office", NOT the North clinic,
  so no new story fact is invented); the example MACs in the client log; the guesses "sunshine1", "clinic2025",
  "password1" (offline b2) and the found "Clinic2026!" (offline b3, the clinic's real Lab 32 passphrase, chosen on purpose:
  word + year falls quickly); the doctor / reception VLAN example (login b6, Lab 34's real-world tip).
- **Ports and numbers:** RADIUS **UDP 1812** (1813 accounting); CAPWAP **UDP 5246 control, 5247 data**; DHCP options
  **3** (gateway), **6** (DNS), **43** (vendor-specific: the controller's address); WEP **1999**, WPA2 **2004**, WPA3
  **2018**; WPS **8-digit** PIN in **two halves**; the private ranges **10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16** with
  Lab 34's wildcards **0.255.255.255, 0.15.255.255, 0.0.255.255**; portal approval **4 hours**, **5 Mbps** per device
  (page 10's worked example).
- **Checks run** (scratchpad l23/p2/checks.py, plain Python + `ipaddress`; 31 PASS, 0 FAIL): the three wildcards; the guest
  subnet inside 10/8 (so the deny would catch guests: the "twist", guest b5); the gateway and the WLC's guest interface
  inside the guest subnet; both pools' first lease = .21; every headquarters address in its VLAN's subnet; Lab 34's
  GUEST-IN evaluated first-match for six packets (DHCP permit, gateway ping permit, StaffPC2 deny, AuthServer deny, an
  outside address permit, the main clinic's Records 192.168.10.10 deny); 5246 + 1 = 5247, 1812 + 1 = 1813; channels 1 and 6
  five apart (2412 vs 2437 MHz centres, 25 MHz ≥ 20); 4 + 4 = 8 WPS digits; the 6 × 5 = 30 AP grid; the open's 5 + 1 = 6
  clients; reading minutes per evening (78 / 76 / 28 = 182 min) and the page total 3,051 words.

## Matching Part 1's shared sections (v1.1: reconciled with docs/video-plans/network-plus-2-3.md, DRAFT v1)
Part 1's "Notes for Part 2" answered this file's R1–R8; this part now follows Part 1's shared sections as written.
- **Page split, learning path, `CHAPTER_2_3_MAP`:** adopted as Part 1 wrote them (Part 2's four items in page order, which is
  this part's teaching order: no reorder). Part 1's map b0 / next b1 light them on «encryption», «logins», «guest»,
  «controllers»; this part's map b1 and next b0 light / tick them on the same words. **R1 adopted:** the recap chips on Part
  1's card ('1 · 6 · 11', 'DFS: radar', 'ESSID ≠ BSSID'), folding Part 1's last lines in turn.
- **Class-plan intro:** 8 rows, `previewRows`, Part 1's `LAB_DESC_2_3` — **R4 NOT adopted; Part 1's texts win and this
  file's rows now read them:** Lab 32 'Two APs, one name, roaming', Lab 33 'Controller + lightweight APs', Lab 34 'Staff
  logins + guest VLAN'. **R2 adopted** (2.2 Part 2's heights), **R3 adopted** (`labLabel` 'Lab 34: Logins for Staff', both
  intros and this homework). Part 1 adds no `labSlots` to ITS intro; this part keeps its own `labSlots { chainCue }` (an
  existing teach.js option, this part's own scene).
- **The hand-off (Part 1's ask):** Lab 33 does NOT open Lab 32's file: Lab 33 opens **brightwater-2-2-core.pkt**, the file
  chapter 2.2's Lab 31 saved; Lab 32's save (brightwater-2-3-waiting.pkt) is opened by no later lab. Said in plan b1 ("…Lab
  thirty-one, not your Lab thirty-two file") with Lab 32's row dimming "not this file", and again in homework b1.
- **Homework:** Part 1's summary of this part's three evenings (pages 8 + 11 + Lab 33; pages 9 + 10 + Lab 34; page 12 + quiz)
  and footNote ("Keep brightwater-2-3-secure.pkt: chapter 2.4's Lab 35 opens it") match the homework scene.
- **Conventions and spoken numbers:** Part 1's lists, which are 2.2's plus this part's R5 forms (adopted). **Spelling:**
  Part 1's alignment 10 uses the American forms every earlier video uses, so v1.1 changed this part's narration and
  labels from "car park / neighbours / metres / organisations / favourite" to "parking lot / neighbors / meters /
  organizations / favorite" (the chapter keeps its British spelling; no cue depends on it except air b0's, now «parking»).
- **Shared drawings:** Part 1's names and props are used everywhere ("Shared drawings: what Part 2 uses"): **ApCell** and
  **Client** with the [P2] options Part 1 adopted (R6), **ClinicAir** (the main clinic, now under this part's open, air,
  psk and leaver: ParkingLot and AirScene are thin wrappers over it), **Spectrum** and **ScanTable** (not used), and
  **FeatureTracker** with `noun` (not used: this part's thread is Dana's board). One new default-off request: **R9**
  (ClinicAir `overrides.at` + a `rooms` frame option).
- **Scenes → files (R7 adopted):** Part 2 = np-2-3d / e / f; HqAir is this part's own drawing (Part 1's item 7).
- **Alignment (R8 adopted):** this part's A1–A7 are Part 1's items 11–17; the lead's edits after v1 fixed A2 and A3
  ("Chapter and lab alignment").
- **Promises Part 1 makes that this part keeps:** multi b2's "each SSID can map to its own VLAN… You'll build exactly that
  next class" is called back in guest b2 («promised»); bands b5's "WPA3… which is next class" is wpa3 / migrate (and Enhanced
  Open, now also in page 2's row); ssid b3's "autonomous… next class shows the alternative" is autonomous / lightweight;
  roaming (Part 1's ssid scene) is built on in ap-compare b1 and lookalikes b2.

## Story
- **Cold open (problem): "The vet who left."** A vet left Brightwater last week on bad terms. This morning the vet's car is
  back in the parking lot and the staff Wi-Fi shows one more device than the clinic owns: the vet's phone still joins,
  because Brightwater-Staff uses one passphrase for everyone (the one the learner typed into ExamAP and WaitingAP in Lab
  32). The AP's log can't even say which device it is (six MAC addresses, each "knows the passphrase"). The wrong
  instinct (change the passphrase) is named and COSTED on screen, not dismissed: it works, but every tablet, laptop,
  printer and the card reader needs the new one and is offline until updated, and the next leaver repeats it. The promise
  is drawn as three chips: "1 change · 1 person out · 0 others touched". Then Dana's whiteboard (Board21B, WB_DECK_23B)
  holds four jobs: **1 Vet who left** (Lab 34), **2 New tablets** ("tablets: WPA3" / "reader: WPA2 only"; the chapter's
  page-8 example, no lab), **3 Waiting room** ("internet only" / "terms first"; headquarters, Lab 34), **4 A dozen APs**
  ("log into each one?" / "every change"; headquarters, Lab 33; Dana's line from Lab 33's briefing).
- **Thread:** card 2 is answered first (migrate b4 "Job two, done", chime), because encryption comes before logins in the
  chapter and job one's fix needs both; card 1 at leaver b3 ("Job one, done" with the promise row ticking), card 3 at
  portal b8, card 4 at ap-compare b3. Each job's DockChip owns the top lane in its scenes (2.2 Part 2's pattern); none
  while the login rail owns the top lane (login) or in design / lookalikes / final.
- **Payoff:** leaver b2–b4: with Enterprise the manager disables the vet's account in the directory and the next attempt
  is rejected, nobody else is touched, and the cold open's promise chips tick ✓; Lab 34 does exactly this with vet1
  ("only that login fails. Logging in as dana still works"). The board closes with all four answers (final).
- **Second-angle examples** (each tagged so it never mixes with the story): the parking-lot attacker (offline), the vet who
  could decrypt a recording (offline b4, wpa3 b2), the café's open network (wpa3 b6), Lab 33's leaked passphrase (join b8, once controllers are taught),
  doctors and reception on one SSID (login b6), the guest phone's detour through WLC1 (local b3), the branch office
  (local b4–b6), the school drill (design).

## Scenes

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | The vet who left | 273 | — | `wifi-open` (new; ParkingLot + `ApCell` / `Client`, ClientList, PromiseRow, Board21B WB_DECK_23B) | Lab 32 callback |
| 2 | title | Locking and Running Wi-Fi | 8 | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | 62 | — | `part-map` (reused, two parts, current 1) | — |
| 4 | plan | Class plan | 119 | — | `class-plan` intro (reused) | Labs 33–34 |
| 5 | air | Anyone in range | 159 | encryption | `air-range` (new; AirScene, PacketBar, GenGrid) | — |
| 6 | wpa2 | WPA2 and the four-way handshake | 197 | encryption | `wpa2-handshake` (new; np-1-4 MsgLadder, PacketBar) | — |
| 7 | offline | Guessing at home | 156 | encryption | `offline-guess` (new; MsgLadder mini, RecordingFile, GuessBox) | — |
| 8 | wpa3 | What WPA3 changes | 223 | encryption | `wpa3-changes` (new; MsgLadder, np-1-7 StepList, GuessBox) | — |
| 9 | migrate | Tablets and a card reader | 210 | encryption | `wpa-migrate` (new; `ApCell`, `Client`, StepList, WpsCard) | exam pin |
| 10 | psk | One passphrase for everyone | 111 | authentication | `psk-problems` (new; ParkingLot callback, ClientList) | — |
| 11 | roles | Three roles | 248 | authentication | `dot1x-roles` (new; RoleRow, LabStrip) | Lab 34 |
| 12 | login | One login, step by step | 317 | authentication | `dot1x-steps` (new; Ladder3, LoginRail, CertCard) | — |
| 13 | leaver | The vet, locked out | 259 | authentication | `dot1x-leaver` (new; VsRows, ParkingLot callback, PromiseRow, LabStrip) | exam pin · Lab 34 |
| 14 | guest | A network for visitors | 287 | guest | `guest-layers` (new; HqAir `guest`, StepList, np-2-1a CmdCard) | Lab 34 |
| 15 | portal | The captive portal | 354 | guest | `captive-portal` (new; MsgLadder, PhoneScreen, HqAir `guest`, LabStrip) | exam pin · Lab 34 |
| 16 | autonomous | Access points that stand alone | 144 | ap-types | `ap-autonomous` (new; `ApCell`, ConfigCard, ApGrid30) | Lab 32 callback |
| 17 | lightweight | Split MAC | 200 | ap-types | `ap-split` (new; SplitCard, ChainStore) | — |
| 18 | join | How a lightweight access point joins | 311 | ap-types | `ap-join` (new; HqAir `join`, StepList, LabStrip) | Lab 33 |
| 19 | local | Where the data goes | 279 | ap-types | `ap-local` (new; HqAir `local` + `branch`, LabStrip) | Lab 33 |
| 20 | ap-compare | Autonomous vs lightweight | 187 | ap-types | `ap-compare` (new; VsRows) | exam pin |
| 21 | design | Designing for a site | 208 | compare | `wifi-design` (new; DesignRail, VsRows `need`, OptionCards) | — |
| 22 | lookalikes | The look-alikes | 121 | compare | `wifi-lookalikes` (new; np-1-7 LookAlikes `cards`) | — |
| 23 | final | Dana's whiteboard, done | 93 | compare | `wifi-final` (new; Board21B WB_DECK_23B) | — |
| 24 | next | The map, complete | 32 | — | `part-map` closing (reused) | — |
| 25 | homework | Homework | 198 | — | `class-plan` homework (reused) | Labs 33–34 |
| | | **total** | **4,756** | ≈ 31.3 min at 152 wpm · ≈ 29.4 at 162 | | |

Scene files (R7): **np-2-3d.js** = open, air, wpa2, offline, wpa3, migrate (owns ParkingLot, ClientList, PromiseRow, AirScene,
GenGrid, RecordingFile, GuessBox, WpsCard and WB_DECK_23B, exported to f); **np-2-3e.js** = psk, roles, login, leaver,
guest, portal (owns RoleRow, Ladder3, LoginRail, CertCard, VsRows (exported to f), PhoneScreen, and **HqAir** + `hqGeo`,
exported to f); **np-2-3f.js** = autonomous, lightweight, join, local, ap-compare, design, lookalikes, final (owns
ConfigCard, ApGrid30, SplitCard, ChainStore, DesignRail, OptionCards). title, map, plan, next and homework use teach.js.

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
- **A3 · Red.** Only for real faults the narration names: the vet's phone still joining ("still joins", open b1, psk b3,
  leaver b2), a tampered frame dropped (wpa2 b0), the passphrase found (offline b3) and the recorded session decrypted
  (offline b4), a device kicked off by a fake disconnect (wpa3 b3: the link's break mark; the Client's own `dropped` tag stays amber, as Part 1's spec says), WEP / TKIP broken (air b2), the WPS PIN giving up the
  passphrase (migrate b4), the guest reaching StaffPC2 (guest b3), the ghost "stranger inside" for 1 s (roles b3), readable
  frames on an open SSID (portal b5), clients dropped when the controller goes (lightweight b4: the break marks; ApCell `clients.dim` + amber tags).
- **A4 · Frames on air links.** Frames between a device and an AP travel as small arcs (not along a line), so a wired link
  (a straight line) and the air (arcs) never look alike; desktop arcs are KIT Chips at `s: 0.75` with ≤ 8-character text,
  phones show dots with a one-time legend.
- **A5 · Device names on phones.** Every device carries its name on phones (HqAir, ParkingLot, RoleRow, Ladder3 heads);
  two-word names wrap to two lines rather than shrink ("card" / "reader", "Auth" / "Server" is NOT split: "AuthServer"
  is one word, 10 characters).
- **A6 · One tag per lane spot** (2.2 Part 2's A6): a new tag in a centre-lane spot replaces the tag before it (the old one
  fades in the new one's first 0.3 s) unless its row says otherwise.
- **A7 · The DockChip** reads "N · title" while a job is open and "✓ N · answer" once the narration says "done"; it never
  changes before the word.

## Shared drawings: what Part 2 uses from Part 1's np-2-3.js (v1.1: Part 1's names and props)
Reused from earlier chapters AS THEY ARE (no option added): **MsgLadder**, **PacketBar**, **LabStrip**, **LogLines** (np-1-4);
**DockChip** (np-1-5); **StepList**, **LookAlikes** (np-1-7); **Board21B** (np-2-1c, with this part's deck); **CmdCard**,
**TagPill**, **TopChip** (np-2-1a); **Dev** (type `ap` = np-1-2's Appl with the `wifi` glyph), **Link**, **Hull**,
**L3Badge**, **StoryGlyph** (np-1-6: `car`, `house`, `paper`, `person2`, `padlock`, `building`, `dashboard`, `gear`,
`stopwatch`, `coin`); **Glyph** (np-1-2: `phone`, `tablet`, `cardreader`, `printer`, `wifi`, `lock`, `globe`, `fingerprint`);
**Laptop** (np-1-8); KIT (Txt, Pill, Check, XBadge, Arrow, Burst, Chip, Ring, DanaBubble).
- **ApCell** (Part 1's spec 1) — this part uses: `x, y, s, o, hi, name, nameAt, nameO`; `ch { text, o, hi, warn }` (autonomous
  b0's "ch 1", join b6's "ch 1" / "ch 6"); `ssid { text, o, p, at }` (the SSID tag ABOVE the icon = `at: [x, y − 40]`, open
  b0, migrate, guest b2); `cell { rx, ry, o, p, hi, warn }` (the dashed coverage ellipse: this file's "cell at 35%" = `cell.o
  0.35`, "the cell glows" = `cell.hi`); `arcs` (0..1: the radio waves; lightweight b4's "the controller goes dark" sets the
  LAP's `arcs` 0 — v1's `radio` prop is this); `off` is not used; `ghost` / `whatIf` for the amber what-if APs (lightweight
  b4's second controller is a Dev, not an ApCell; join b6's rogue AP and evil twin = `whatIf`). [P2] options (adopted by
  Part 1): `kind: 'lap'` (every headquarters AP: LAP1, LAP2, the branch AP, SplitCard's AP), `sub` (ap-autonomous's
  "autonomous", local's "local mode" / "FlexConnect" tags), `gate { o, text }` (roles b2–b3 the 802.1X door, guest b6
  client isolation), `clients { n, o, dim }` (lightweight b4 "stops serving clients": `dim` 1 when the controller goes).
- **Client** (Part 1's spec 2) — this part uses: `kind` 'laptop' (StaffLaptop, VetLaptop, the what-if attackers) | 'phone'
  (the vet's phone, GuestPhone, the café phones) | 'tablet' | 'reader' (the card reader) | 'printer' ([P2]); `x, y, s, o,
  hi, ghost` (the amber dashed what-if, A1); `name, nameAt, nameO`; `to [x, y]`, `linkO`, `linkP`, `flow`, `dir` (the air
  links and frame dots of A4: v1's "arcs between AP and client" are `to` + `flow` on desktop and phone alike, with a
  one-time legend; the KIT Chip arcs of A4 are only for the labelled frames in air / wpa2); `dropped` (wpa3 b3's kicked-off
  laptop and lightweight b4's dropped clients: an amber "no Wi-Fi" tag, so the RED of A3 for those two beats moves to the
  link's break mark only); `tag { text, o, warn }` ("WPA2 only", "WPA3", "vet1"); [P2] `key { text, o, grey }` (A2's key
  chips, every "key chip" in this file) and `badge { mark, tone }` (✓ / ✕ / ? on a device). The leaver b5 **sensor** is not
  a Client kind: it is drawn as a small local glyph in np-2-3e (no shared option needed).
- **ClinicAir** + `clinicAirGeo(P, layout, overrides)` (Part 1's spec 3) — the main clinic. **ParkingLot** (open, psk,
  leaver) = ClinicAir `lab32` with Records and ExamAP5 at 0, VetLaptop at its exam spot, both APs through `aps { ExamAP,
  WaitingAP }` (ApCell props), the rooms' frames off, and `overrides.at` moving SW1 / the APs / VetLaptop left so the right
  side (desktop x 630–920; phone the band y 440–560) is free for the parking lot (R9); the other four staff devices, the
  vet's phone, the car and the client counter are `children`. **AirScene** (air b0–b1) = ClinicAir `exam` (SW1, Records,
  ExamAP, VetLaptop; the waiting room at 0 leaves desktop x 490–900 / phone y 490–640 free) with the wired inset, the range
  circle, the attacker and its counter as `children`. Every coordinate this file gives for those two (open, air, psk,
  leaver) is a target for `overrides.at`, checked against ClinicAir's real geometry in the build (For the build 2).
- **Spectrum, ScanTable** (Part 1's specs 4–5): **not used** in this part (the "scan" of the open is ClientList, a client
  log with no channel or BSSID columns, so ScanTable's columns don't fit; Part 1 marked both optional for Part 2).
- **FeatureTracker** with `noun` (np-1-8 + Part 1's C1): **not used.** This part's thread is Dana's whiteboard (four jobs),
  which already maps one-to-one onto the page-1 table's last four rows Part 1 suggested for a tracker (How traffic is
  protected = job 2, How people log in = job 1, What visitors get = job 3, How APs are managed = job 4); final b2 names
  them in that order ("protect the frames, know who's logging in, keep visitors apart, and manage the access points from
  one place"). Running both would put two threads in the top lane.
- **HqAir** is this part's own (Part 1's item 7; specified below).

## Part-2-only drawings (np-2-3d / e / f)
Each is linted ALONE (desktop + phone, every state, the longest text this part gives it) before the scene files use it.
Coordinates are defaults; a scene passes its own.
- **ParkingLot** (d) — a thin wrapper over **ClinicAir** `lab32` (see above) for the open, psk and leaver. Target layout:
  the clinic's devices inside an outline "Brightwater clinic" (desktop x 40–600, y 90–440; phone x 24–516, y 80–420): SW1 at
  the top centre (desktop (320, 130); phone (270, 120)), ExamAP / WaitingAP (desktop (180, 240) / (460, 240), `cell` rx 120 ry
  80; phone (150, 220) / (390, 220), rx 100 ry 70), five staff `Client`s on the bottom row (desktop y 380 at x 110 / 210 / 320
  / 430 / 530 — VetLaptop is ClinicAir's own node, the other four are `children` — names at y 420; phone y 350 at x 70 / 170 /
  270 / 370 / 470, one-word names at y 388), the parking lot (desktop x 630–920, y 90–440, bay at (840, 400); phone y 440–560,
  bay at (430, 530)) with the vet's phone slot (desktop (700, 330); phone (120, 520)). Its own props (passed on to ClinicAir /
  its children): `{ P, o, devices: { i: { o, key, update (0..1 amber tag), off (0..1 dashed line), login (text) } }, phone: {
  o, link (0..1), solid, badge, tag }, car (0..1 slide), counter ({ text, p }), ssid ({ p }), apNames (0..1), dim (0..1) }`.
- **ClientList** (d) — a "Client log" card: header + count badge + six rows (example MACs "…a1:4c", "…07:9e", "…3b:12",
  "…c4:55", "…8f:20", "…e2:71", tagged "example") with a second column typed per row ("knows the passphrase ✓"). Desktop
  x 640–920, y 90–276 (rows at a 26 pitch); phone an opaque card x 24–516, y 96–380 (rows at 40).
- **PromiseRow** (d, used in e) — three chips in a dashed band frame: "1 change", "1 person out" (person glyph + neutral ✕),
  "0 others touched ✓"; each chip has `p` and `tick` (0..1, a ✓ pop). Desktop x 120–840, y 456–512; phone three rows in y
  560–640.
- **AirScene** (d) — a thin wrapper over **ClinicAir** `exam` for air b0–b1: ClinicAir's exam room (its dashed room rect
  is "the clinic wall" of the narration), ExamAP + VetLaptop (labelled frames as KIT Chip arcs, A4), plus `children`: the
  wired inset (switch + PC + cable, desktop x 520–760, y 110–170 in the free waiting-room half; phone x 40–260, y 96–160 above
  the room after `overrides.at` drops the room to y 190), the range circle (0..1 growth from ExamAP), the what-if attacker
  + its counter outside the room (desktop (780, 300) / (780, 360); phone (270, 560) / (270, 600)). Props: `{ P, o, inset,
  ghostHand, range, attacker, counter: { n, scrambled }, arcs (0..1), scramble (0..1) }`.
- **GenGrid** (d) — the 2 × 2 "generation × form" grid: row heads WPA2 / WPA3, column heads Personal / Enterprise with subs,
  four cells, two brackets and two side tags. Desktop x 280–900, y 150–420; phone x 24–516, y 120–480 (cells 2 lines, ≤ 16
  characters a line).
- **RecordingFile** (d) — a file chip "recorded join" that can open to show "msg 2 · number 1 · number 2 · proof", carry a
  passphrase chip, and show its frames scrambled or decrypted (red tags "readable"). Desktop ≈ 200 × 120; phone ≈ 220 × 110.
- **GuessBox** (d) — the offline guessing loop: a "guess:" line (retypes), "f(guess, numbers) →" with a result chip, a
  compare slot (≠ neutral ✕ / = red "found"), a counter (a spinning "millions / second", or the slow "1 guess per exchange"
  mode for wpa3 b1). Desktop x 520–920, y 320–440; phone x 24–516, y 470–600.
- **WpsCard** (d) — "WPS: Wi-Fi Protected Setup": a button glyph that presses, eight digit boxes that split 4 | 4 with
  "checked separately", a clock tag, a passphrase chip that pops out, an "off" switch. Desktop x 240–720, y 150–420; phone x
  24–516, y 200–480.
- **WB_DECK_23B** (d, exported to f) — np-2-1c `Board21B` with this part's deck (each card's number top-left): 1 "Vet who left"
  / ["one passphrase", "phone still joins"] (line 2 `fault`: red, A3) / glyph `phone` / answer ["802.1X: disable", "one
  account"]; 2 "New tablets" / ["tablets: WPA3", "reader: WPA2 only"] / glyph `tablet` (glyph2 `cardreader`) / answer
  ["transition mode", "now, WPA3 later"]; 3 "Waiting room" / ["internet only", "terms first"] / glyph `globe` / answer
  ["guest VLAN + ACL", "+ captive portal"]; 4 "A dozen APs" / ["log into each one?", "every change"] / glyph `wifi` / answer
  ["controller +", "lightweight APs"]. Every title ≤ 12 characters (fits the phone card beside its glyph); every phone line
  ≤ 19 characters. The two file tags of the open sit in the free column right of the board (desktop start x 620, y 150 /
  174 and 230 / 254) and under the WB21_PHONE board on phones (start (24, 556) / (24, 582), ≤ 36 characters).
- **RoleRow** (e) — three device slots on one line (desktop x 160 / 480 / 800, y 220; phone x 90 / 270 / 450, y 220) with an
  air link (arcs, A4) and a wired link, a title, three name slots (y 300; phone two lines when > 14 characters), subs, a
  gate on the AP (A2), reply chips, and a relabel state (headquarters names: StaffLaptop / LAP1 + WLC1 / AuthServer with
  "10.61.10.5").
- **Ladder3** (e) — a three-actor message ladder (MsgLadder's look, three lifelines): heads with role subs (desktop x 140 /
  480 / 820, heads y 100, rows from y 170 at a 44 pitch, ≤ 7 rows; phone x 70 / 270 / 470, heads y 96, rows from y 170 at a 50
  pitch). Rows: `{ from, to (0..2), label, p, o, relay (0..1: a dot on the middle lifeline when an arrow passes it), lock
  (0..1 on the span), blocked }`; span labels above the two spans; a gate on the middle lifeline; a tube (0..1) from actor 0
  to actor 2 through the middle (the TLS channel); a certificate slot per head. Row labels between adjacent actors ≤ 30
  characters desktop / ≤ 14 phone; across all three ≤ 60 / ≤ 30.
- **LoginRail** (e) — four step chips "1 join · 2 EAP · 3 accept · 4 keys" in the top lane (desktop start (40, 46); phone
  only the current chip, end-anchored (516, 46)), and its b9 form (the chips slide to the centre as a row, a column on
  phones).
- **CertCard** (e) — a small card with a seal ("digital ID card", "signed by a trusted authority"), a padlock "https" tag, and
  a neutral ✕ state. ≈ 170 × 90 desktop, 150 × 90 phone.
- **VsRows** (e, exported to f) — a two-column comparison: desktop label column start x 60, two value columns centred x 430 /
  760 under heads at y 110, rows from y 160–170 at a 50–56 pitch (≤ 6 rows), each cell ≤ 30 characters (two lines allowed);
  phone = one stacked card per row (x 24–516, from y 96 at an 86 pitch, ≤ 6 cards): the row label (19 / 800) and two lines
  "A: …" / "B: …" with short column names ("PSK" / "Ent.", "Auto" / "Light"; ≤ 38 characters a line). Mode `need`: two
  columns "Need" / "Choice", phone cards "need" + "→ choice".
- **PhoneScreen** (e) — a phone outline whose screen shows a page ("Welcome · accept the terms"), a pop-up window
  ("Brightwater-Guest · Accept the terms" + "code: ____"), a gear glyph, a warning triangle "certificate warning". Desktop x
  700–900, y 110–420; phone x 190–350, y 500–650.
- **HqAir** + `hqGeo(P, layout)` (e, exported to f) — the headquarters wireless map (Labs 31–34): CoreSW at the top centre,
  WLC1 left on a horizontal Gi0/1 link, a RIGHT slot that holds AuthServer (Fa0/7) or StaffPC2 (Fa0/1), LAP1 / LAP2 below
  on Fa0/5 / Fa0/6 with `ApCell` cells, StaffLaptop in LAP1's cell, GuestPhone in LAP2's. Desktop: CoreSW (480, 140) name
  above (480, 104); WLC1 (150, 140), name / address under it (150, 186 / 210); right slot (820, 140), name / address (820,
  192 / 216); LAP1 (330, 300), LAP2 (630, 300), names (y 342), cells rx 140 ry 90 (x 190–470 / 490–770, y 210–390); StaffLaptop
  (250, 390), GuestPhone (700, 390), names at y 430; port tags 30% along each CoreSW link ("Fa0/5", "Fa0/6", "Gi0/1",
  "Fa0/7" / "Fa0/1"); the band y 452–516 stays free. Phone: CoreSW (270, 150) name above (270, 112); WLC1 (90, 150) name /
  address (90, 196 / 220, "…60.2"); right slot (450, 150), (450, 196 / 220); LAP1 (150, 330), LAP2 (390, 330), cells rx 110
  ry 80 (y 250–410); StaffLaptop (120, 400), GuestPhone (420, 400), names y 440; the band y 470–640 free. Layouts:
  `guest` (CoreSW, LAP2 + cell, GuestPhone,
  the right slot = StaffPC2 with AuthServer at 40% beside it on desktop and hidden on phones; WLC1 and LAP1 NOT drawn,
  local b3 explains why), `join` (CoreSW, WLC1, LAP1, LAP2), `local` (join + StaffLaptop + StaffPC2 in the right slot,
  GuestPhone on b3), `branch` (the whole map shrunk into a "Headquarters" box, desktop x 40–360 / phone y 80–260, plus a
  "branch office" box with an AP, a switch and a printer, desktop x 560–920 / phone y 360–600, and a WAN link between).
  Props: `{ P, t, reduced, layout, o, nodes: { id: { o, hi, nameO } }, links: { id: { o, hi, dash, label } }, hulls: { v60,
  v30, v10 }, tubes: { lap1, lap2: { p, o, labels: [text, text] } }, gates: { guestIn: { o, text } }, chips: [{ path, p,
  text, tag }], fence (0..1), cloud ({ o, dashed }), l3 (0..1) }`. Tubes (CAPWAP) are drawn as two parallel lines 10 apart
  along LAP → CoreSW → WLC1 (they pass through CoreSW, which forwards them), labelled on the WLC1 – CoreSW span (desktop
  (300, 118) / (300, 140); phone two lines (180, 118) / (180, 140)).
- **ConfigCard** (f) — an AP's own configuration: title + rows "SSID", "security", "channel", "power". Desktop x 600–900, y
  120–330; phone y 330–520 (rows ≤ 26 characters).
- **ApGrid30** (f) — 30 small AP icons (desktop 6 × 5, x 300–900, y 110–420; phone 5 × 6, x 60–480, y 110–470), each with a
  channel number under it (19 units), a visiting cursor with a "1 … 30" counter, per-icon amber / dim / lit states.
- **SplitCard** (f) — an AP (left) and a controller box (right) with duty lists under each, a divider titled "split MAC", a
  second controller box for "a pair", dark / client-drop states.
- **ChainStore** (f) — three shop fronts on a street (StoryGlyph `building`, a sign each: "own prices" / "branch"), a till
  glyph (StoryGlyph `coin`) per branch, a head-office building above with arrows to all three, a "closed" sign, and mapping
  tags.
- **DesignRail** (f) — nine chips in two rows (desktop row 1 y 100 six chips "band · channels · rules · names · layout ·
  antennas" tagged "last class", row 2 y 146 "security · guests · management" tagged "today"; phone three rows of three at y
  96 / 134 / 172, ≤ 10 characters a chip).
- **OptionCards** (f) — three cards in the band (desktop x 60–920, y 456–512; phone three rows y 500 / 546 / 592), each an
  option title that can take a neutral strike and a reason.

### 1 · open — The vet who left (`wifi-open`, new; ParkingLot, Part 1's `ApCell` + `Client`, ClientList, PromiseRow, Board21B WB_DECK_23B)
Set from frame 1 (nothing named yet): ParkingLot's dashed clinic outline (desktop x 40–600, y 90–440; phone x 24–516, y
80–420) with SW1 at the top and two AP icons with their coverage cells at 35% (no names, no SSID); the five staff-device
slots on the bottom row empty; the parking lot to the right (desktop x 630–920) / below (phone y 440–560) with an empty
parking bay outline. The top lane is free.

b0 SAY: "A vet left Brightwater last week, on bad terms. This morning the vet's car is back in the parking lot, and the clinic's staff Wi-Fi has one more phone on it than it should."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «vet» | a vet left | a tag "a vet left last week" in the parking lot (start (650, 120)) | (270, 470) middle |
| «terms» | on bad terms | the tag's second line "on bad terms" (650, 144) | (270, 494) |
| «car» | the vet's car | the car (StoryGlyph `car`) slides into the bay (840, 400), 0.6 s | car (430, 530) |
| «Wi-Fi» | the clinic's staff Wi-Fi | both cells brighten to full; the SSID tag "Brightwater-Staff" types between the APs (320, 200) | (270, 190) |
| «phone» | one more phone | a phone (`Client` phone) appears beside the car (700, 330) | (120, 520) |
| «should» | than it should | a dashed wireless line from the phone to WaitingAP draws (0.5 s) and the counter "on Brightwater-Staff: 6 · staff devices: 5" types at the clinic's top-right (590, 116, end) | counter (510, 104, end) "devices: 6 · staff: 5" |
Also on the words: «morning» the five staff devices fade in on the bottom row (tablet, tablet, laptop, printer, card
reader; 0.15 s apart, names under them: "tablet", "tablet", "VetLaptop", "printer", "card reader"; phone names "tablet",
"tablet", "laptop", "printer", "reader").

b1 SAY: "Why does that phone still get in? Brightwater-Staff uses one passphrase for everyone, the same one you typed into both access points in Lab thirty-two. The vet's phone saved it, so it still works."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Why» | why does it get in | a "?" pill over the phone's line (680, 290) | (180, 470) |
| «passphrase» | one passphrase | a key chip "one passphrase" at the clinic's centre (320, 300) | (270, 290) |
| «everyone» | for everyone | five copies of the key chip fly to the five staff devices (0.15 s apart, 1.0 s) and a sixth to the phone | = |
| «typed» | you typed it | the AP names type: "ExamAP" (180, 290), "WaitingAP" (460, 290) | (150, 262) / (390, 262) |
| «thirty-two» | in Lab thirty-two | a small tag "Lab 32" under the AP names (320, 320) | (270, 300) |
| «saved» | the phone saved it | the phone's key chip glows | = |
| «works» | it still works | the phone's line goes solid; a red tag "still joins" (a real fault, A3) beside it (700, 270) | (190, 500) |

b2 SAY: "And the access point can't even tell us which device is the vet's. Every device proved the same thing: it knows the passphrase. The log shows six MAC addresses, and nothing else."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «tell» | can't tell which | ClientList slides in over the parking lot's top (x 640–920, y 90–276): header "Client log", six rows of example MACs ("…a1:4c" style, tagged "example") | the clinic dims to 40%; ClientList on an opaque card x 24–516, y 96–380, rows at a 40 pitch |
| «Every» | every device | each row's second column types "knows the passphrase ✓" (0.15 s apart, ≤ 1.2 s) | = |
| «same» | the same thing | the six ✓ glow together | = |
| «log» | the log | the header "Client log" glows | = |
| «six» | six MAC addresses | a count badge "6" beside the header | = |
| «else» | nothing else | a "?" tag under the list "which one is the vet?" (780, 304) (last word: pops whole) | (270, 412) |

b3 SAY: "Most people's first fix is to change the passphrase. That does lock the vet out, but count the cost: every tablet, laptop, printer and card reader needs the new one, and until each is updated, it's off the network. And when the next person leaves, you do it all again."
- The wrong instinct named first (the 1.3 / 2.2 teacher rule) and costed on screen, not dismissed.

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fix» | the first fix | ClientList fades (0.4 s); an amber ghost tag "change the passphrase?" at the clinic's centre (320, 260) | the clinic back to full; tag (270, 250) |
| «lock» | locks the vet out | the phone's line dashes with a neutral ✕ (the vet is out) and the "still joins" tag fades | = |
| «tablet» | every tablet | the two tablets' key chips grey and an amber "update" tag lands on each (0.2 s apart) | = |
| «laptop» | laptop | VetLaptop's chip greys + "update" | = |
| «printer» | printer | the printer's | = |
| «card» | card reader | the reader's | = |
| «off» | off the network | all five devices' AP lines dash amber (offline until updated) | = |
| «again» | do it all again | an amber loop arrow around the five with "next leaver: again" (320, 470 → band y 470) | (270, 600) |
Also on the words: «cost» a counter "devices to update: 5" types under the ghost tag (320, 286) (phone (270, 276));
«person» an amber ghost person glyph walks out of the clinic's door (60, 400) (phone (40, 400)).

b4 SAY: "By the end of today's class, you'll have a better way: one change, one person locked out, and nobody else touched."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «better» | a better way | the clinic picture dims to 40% (the amber tags fade); PromiseRow's dashed frame draws in the band (x 120–840, y 456–512) | band y 560–640, three rows |
| «change» | one change | chip 1 "1 change" | row 1 |
| «person» | one person locked out | chip 2 "1 person out" with a neutral ✕ person glyph | row 2 |
| «touched» | nobody else touched | chip 3 "0 others touched ✓" (last word: pops whole) | row 3 |

b5 SAY: "That's the first job on Dana's whiteboard. Here are the other three."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «first» | the first job | the clinic and PromiseRow fade to 0 (0.4 s) while Board21B draws with card 1 solid: "Vet who left", subs "one passphrase" / "phone still joins" (fault: red text), glyph `phone` | WB21_PHONE board (x 24–516, y 70–530) |
| «three» | the other three | cards 2–4 as dashed outlines with their numbers only (last word: whole) | = |

b6 SAY: "Two: the clinic's new tablets can use WPA3, the newest Wi-Fi security, but its card reader only knows the older WPA2. Can they share one network?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Two» | job two | card 2 solid "New tablets", glyph `tablet` | = |
| «WPA3» | the tablets: WPA3 | sub 1 "tablets: WPA3" | = |
| «reader» | the card reader | card 2's second glyph `cardreader` (glyph2O) | = |
| «WPA2» | only WPA2 | sub 2 "reader: WPA2 only" | = |
| «share» | share one network? | card 2 glows | = |

b7 SAY: "Three: at headquarters, the waiting room wants Wi-Fi for visitors. They get the internet, and nothing of ours, after they accept our terms."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Three» | job three | card 3 solid "Waiting room", glyph `globe` | = |
| «headquarters» | at headquarters | file tag 1 types beside the board: "Headquarters · Lab 34" (620, 150) / "(cards 1 and 3)" (620, 174) | under the board (24, 556): "Headquarters · Lab 34 (cards 1, 3)" |
| «internet» | the internet | sub 1 "internet only" | = |
| «ours» | nothing of ours | sub 1 glows | = |
| «terms» | accept our terms | sub 2 "terms first" | = |

b8 SAY: "And four: headquarters will end up with a dozen access points. In Dana's words: I'm not logging into a dozen access points every time a password changes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | job four | card 4 solid "A dozen APs", glyph `wifi` | = |
| «headquarters» | at headquarters | card 4's title glows; file tag 2: "Headquarters · Lab 33" (620, 230) / "(card 4)" (620, 254) | (24, 582): "Headquarters · Lab 33 (card 4)" |
| «Dana's→danas8» | in Dana's words | a small DanaBubble (np-1-2 KIT) by card 4 with "not a dozen logins!" (780, 330) | omitted (the card glows) |
| «logging» | logging into each | sub 1 "log into each one?" | = |
| «changes» | every time a password changes | sub 2 "every change" (last word: whole) | = |

b9 SAY: "Locking the air, logging people in, visitors, and many access points. That's today's class."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Locking» | locking the air | card 2 glows (encryption comes first today) | = |
| «logging» | logging people in | card 1 glows | = |
| «visitors» | visitors | card 3 glows | = |
| «many» | many access points | card 4 glows | = |
| «class» | today's class | the two file tags fade (0.4 s); the board stays | = |

Motion: one main mover per beat (the car and the extra phone → the shared key flying out → the client log → the cost of
the wrong fix → the promise row → the board → one card per beat). Longest run with nothing new: ≤ 12 words ("Motion plan
check").
Phone: ParkingLot's phone geometry (clinic x 24–516, y 80–420; APs (150, 220) / (390, 220); devices on y 350 at x 70 / 170 /
270 / 370 / 470 with one-word names at y 388; parking lot y 440–560 with the phone (120, 520) and the car (430, 530)); the
ClientList as an opaque card over the dimmed clinic; PromiseRow as three rows in the band (y 560–640); the board in
WB21_PHONE with the two file tags under it (≤ 36 characters each).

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
Rows from `classPlan()` with Part 1's PATHS block (copied in "Class plan rows"): 8 rows, `previewRows: true`, labDesc
`LAB_DESC_2_3` (Part 1's; this file's suggested texts in "Class plan rows"), no `doneSummary`; rows 1–3 tick on this part's
own cues. rowCues ['prev1', 'prev2', 'prev3', 'today', 'p', 'l33', 'l34', 'quiz']; labSlots { cue: 'labs', chainCue:
'chain2' } (the chain arrow from Lab 33 to Lab 34: Lab 34 opens Lab 33's save); lineCues { p: { desc: 'enc0' }, l33: { desc:
'd33', opens: 'o33' }, l34: { desc: 'd34', opens: 'o34' } }; rowDesc { p: { d: 'encryption · logins · guests · AP types ·
design', p: 'p8 WPA · p9 logins · p10 guests · p11–12' } } (phone one line, 39 characters); subCues { quiz: 'eighty3' };
videoShort { 2: 'Locking and running Wi-Fi' }; labLabel { 'ch2-3-logins-and-guests': 'Lab 34: Logins for Staff' } (its title has no
colon, so teach.js's short name would be the whole 37-character title; 2.2's `labLabel` option, already built); rowPulse {
design0: 'p', saved1: 'l33', thirtyone1: 'l33', lightweight1: 'l33', both1: 'l33', themselves2: 'l34', visitors2: 'l34', finishes3: 'quiz' }. Heights: 2.2
Part 2's as built (`{ d: [38, 38, 38, 49.5, 66, 58, 58, 49.5], p: [54, 54, 76, 58, 62, 84, 84, 50] }`; two lit lab rows
with two lines each) unless Part 1 sets them differently for both intros.

b0 SAY: "You've done part one, pages one to seven, and Lab thirty-two. This video is today's class. Then your homework: pages eight to twelve, on encryption, logins, guest networks, and access point types, and the chapter's design page."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «one→prev1» | part one done | row 1 "Class: video part 1" lights and ticks ✓ | = |
| «seven→prev2» | pages one to seven | row 2 "Read pages 1–7" ticks | = |
| «thirty-two→prev3» | Lab thirty-two | row 3 (Lab 32) ticks | = |
| «video→today» | today's class | row 4 "Class: video part 2" highlighted | sub "Locking and running Wi-Fi" |
| «eight→p» | pages eight to twelve | row 5 "Read pages 8–12" | = |
| «encryption→enc0» | the topics | its description types (≈ 48 characters, 1.4 s) | "p8 WPA · p9 logins · p10 guests · p11–12" |
| «design→design0» | the design page | the pages row glows (last word but one: pulse only) | = |

b1 SAY: "Then two labs. Lab thirty-three, A Controller Takes Over, opens the core switch file you saved in chapter two point two's Lab thirty-one, not your Lab thirty-two file. You'll add a controller and two lightweight access points, and push one network to both."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «labs→labs» | two labs | two dashed lab-row outlines | = |
| «thirty-three→l33» | Lab thirty-three | row "Lab 33: A Controller Takes Over" | = |
| «opens→o33» | opens the core switch file | "opens brightwater-2-2-core.pkt" types (1.0 s) | line 3 (31 characters) |
| «saved→saved1» | the file you saved | the row pulses (rowPulse) | = |
| «thirty-one→thirtyone1» | from Lab thirty-one | the row pulses (rowPulse) | = |
| «thirty-two→thirtytwo1» | not your Lab 32 file | Lab 32's row (row 3) dims back with a small neutral tag "not this file" beside it (1.5 s) | = |
| «controller→d33» | what you'll do | "~60 min · Controller + lightweight APs" types (LAB_DESC_2_3) | line 2 |
| «lightweight→lightweight1» | two lightweight APs | the row pulses | = |
| «both→both1» | push one network to both | the row glows (last word: pulse only) | = |

b2 SAY: "Lab thirty-four, Logins for Staff, a Lobby for Guests, continues Lab thirty-three's file. Staff log in as themselves through a RADIUS server, and visitors get their own network."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-four→l34» | Lab thirty-four | row "Lab 34: Logins for Staff" (`labLabel`) | = |
| «continues→chain2» | continues Lab 33's file | the chain arrow from the Lab 33 row to the Lab 34 row draws (labSlots chainCue) | = |
| «file→o34» | Lab 33's file | "opens brightwater-2-3-wlc.pkt" types | line 3 (30 characters) |
| «themselves→themselves2» | staff log in as themselves | the row pulses | = |
| «RADIUS→d34» | through RADIUS | "~60 min · Staff logins + guest VLAN" types | line 2 |
| «visitors→visitors2» | visitors | the row glows | = |

b3 SAY: "Then the chapter quiz. Eighty percent finishes chapter two point three."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «quiz→quiz» | the chapter quiz | row 8 "Chapter quiz" | = |
| «Eighty→eighty3» | eighty percent | its sub "80% finishes the chapter" types (subCues) | = |
| «finishes→finishes3» | finishes the chapter | the row glows | = |

Motion: one row or line at a time. Longest run with nothing new: ≤ 12 words.
Phone: 2.2 Part 2's heights (522); Lab 33's row = label + "~60 min · Controller + lightweight APs" (38) / "opens
brightwater-2-2-core.pkt" (31); Lab 34's row = "Lab 34: Logins for Staff" + "~60 min · Staff logins + guest VLAN" (35) /
"opens brightwater-2-3-wlc.pkt" (30);
nothing within 24 units of an edge.

### 5 · air — Anyone in range (`air-range`, new; AirScene, PacketBar, GenGrid, DockChip)
Set from frame 1: AirScene (ClinicAir `exam`): the exam room's outline is "the clinic wall" (desktop x 60–470, y 214–500;
phone x 24–262 → moved by `overrides.at` to x 24–516, y 190–480), with SW1, Records, ExamAP (ApCell, `cell.o` 0.35) and
VetLaptop (Client laptop) inside, all named; the parking lot outside (desktop x 640–920, the free waiting-room half; phone
y 500–640) empty. A small wired inset (desktop x 520–760, y 110–170; phone x 40–260, y 96–160: a switch and a PC with a
cable) at 0, arriving on its word.

b0 SAY: "Let's start with what protects every frame in the air, because job two depends on it. On a cable, an eavesdropper needs to get to the cable. On Wi-Fi, anyone within range, in the parking lot or the next office, can record every frame."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «protects» | what protects every frame | DockChip "2 · New tablets" in the top lane (start (40, 46)) | end-anchored (516, 46) |
| «job» | job two depends on it | the dock chip pulses | = |
| «cable» | on a cable | the wired inset fades in; a frame chip runs inside its cable (0.8 s) | = |
| «eavesdropper» | an eavesdropper must reach it | an amber ghost hand touches the cable (what-if) with a tag "must reach the cable" | tag under the inset (150, 182) |
| «Wi-Fi» | on Wi-Fi | ExamAP's cell brightens; frame chips travel as arcs between ExamAP and VetLaptop (looping, 1.2 s each) | = |
| «range» | anyone within range | a dashed range circle grows from ExamAP until it crosses the wall into the parking lot (0.8 s) | the circle reaches below the wall |
| «parking» | the parking lot | an amber what-if attacker (`Client` laptop, ghost) in the parking lot (780, 300), tag "anyone in range" | (270, 560) |
| «office» | the next office | a second ghost tag "next office" outside the wall's left side (60, 456) | omitted (spoken) |
| «record» | can record every frame | a counter "recorded: 0" under the attacker starts counting with each arc (≥ 1 per second) | (270, 600) |

b1 SAY: "Encryption scrambles each frame, so only devices with the right key can read it. Everyone nearby still records the frames, but they record nonsense."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «scrambles» | encryption scrambles each frame | a PacketBar frame in the band (desktop x 200–760, y 456–512: "header" `hdr` + "data" `enc`) whose data text scrambles | vertical-free one-row bar x 24–516, y 440–490 (the wall shortens to y 190–420) |
| «key» | the right key | key chips land on ExamAP and VetLaptop | = |
| «read» | only they can read it | the laptop's arriving arc unscrambles with a ✓ | = |
| «records» | everyone still records | the attacker's counter keeps rising | = |
| «nonsense» | they record nonsense | the attacker's copy shows the scrambled text (a small copy of the bar under the counter) | the counter retypes "recorded: scrambled" |

b2 SAY: "The history fits in one line. WEP, from nineteen ninety-nine, and the stopgap WPA with TKIP were both broken, and they're obsolete. If you see them, replace them."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «history» | the history | AirScene fades to 0 (0.4 s); a timeline axis draws at y 300 (x 80–880) | axis vertical-free: y 300, x 40–500 |
| «WEP» | WEP, 1999 | chip "WEP · 1999" at the axis start (160, 300) | (110, 300) |
| «TKIP» | WPA with TKIP | chip "WPA (TKIP)" (360, 300) | (290, 300) |
| «broken» | both broken | a red ✕ on each (a real flaw) | = |
| «obsolete» | obsolete | both chips dim to 50% with a tag "obsolete" under them (260, 344) | (200, 344) |
| «replace» | replace them | an arrow from the two to an empty dashed slot further along (620, 300) (last word but two: draws 0.4 s) | slot (450, 300) |

b3 SAY: "Today the choices are WPA2, from two thousand four, and WPA3, from two thousand eighteen. Each comes in two forms: Personal, with one shared password, and Enterprise, with a login for each person."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «WPA2» | WPA2, 2004 | the slot fills "WPA2 · 2004" (620, 300) | (450, 300) — the phone axis then folds: both old chips slide off left |
| «WPA3» | WPA3, 2018 | chip "WPA3 · 2018" (800, 300) | (450, 344) |
| «forms» | two forms | the timeline fades; GenGrid draws (desktop x 280–900, y 150–420: two row heads "WPA2" / "WPA3" at x 280, two empty column slots) | x 24–516, y 120–480; row heads at x 24 |
| «Personal» | Personal | column 1 head "Personal" | = |
| «shared» | one shared password | its sub "one shared password" | = |
| «Enterprise» | Enterprise | column 2 head "Enterprise" | = |
| «person» | a login for each person | its sub "a login per person"; the four cells fill "WPA2-Personal", "WPA2-Enterprise", "WPA3-Personal", "WPA3-Enterprise" (0.15 s apart) | cells two lines each ("WPA3-" / "Enterprise") |

b4 SAY: "Two separate choices. The generation, WPA2 or WPA3, decides how well the frames are protected. Personal or Enterprise decides who gets in, and that's the next part of today's class."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «separate» | two separate choices | a bracket under the row heads and another over the column heads | = |
| «generation» | the generation | the row heads glow; a tag beside them "how well frames are protected" (left of the grid, 270, 440, end) | (24, 512) start |
| «protected» | protected | the tag's ✓ lock glyph | = |
| «Personal» | Personal or Enterprise | the column heads glow; a tag above them "who gets in" (590, 130) | (270, 104) |
| «next» | the next part of class | the Enterprise column dims to 40% with a small tag "next: logins" (last words) | = |

Motion: one main mover per beat (the cable and the air → the scramble → the history → the grid → the two brackets).
Longest run with nothing new: ≤ 12 words.
Phone: AirScene phone geometry (inset y 96–160, wall y 190–480 shortening to y 190–420 in b1, attacker (270, 560), counter
(270, 600)); the timeline at y 300 with the old chips sliding off before WPA3 lands; GenGrid's cells two lines each (≤ 16
characters a line).

### 6 · wpa2 — WPA2 and the four-way handshake (`wpa2-handshake`, new; np-1-4 MsgLadder, PacketBar, key chips per A2)
Set from frame 1: the dock chip; two empty actor heads for MsgLadder (desktop xs [170, 790], first row y 200, pitch 54;
phone xs [90, 450], first row y 210, pitch 58) without names; the band empty.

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
| «changed» | changed on the way | one data cell flips amber, the check block shows a red ✕ "changed → dropped" (a real fault) | = |

b1 SAY: "Next, the passphrase is not the key. A key is the secret number the encryption actually uses. The passphrase is only the starting point that keys are worked out from."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «passphrase» | the passphrase | the band clears (0.4 s); a chip "passphrase" (300, 140) | (140, 160) |
| «key» | not the key | a chip "key" (660, 140) with a "≠" between | (400, 160) |
| «number» | a secret number | the key chip shows "1011 0010 …" (a bit string) under its label | = |
| «starting» | the starting point | the passphrase chip glows | = |
| «worked» | keys are worked out from it | an arrow passphrase → key draws over the "≠" (which fades), labelled "worked out" | = |

b2 SAY: "When a device joins, it and the access point run a four-way handshake: four messages that prove both sides know the shared secret, and create fresh keys for this one session, without ever sending the secret itself."
- "Handshake" is defined in the sentence that first uses it (the 2.2 Part 2 lesson: a term used before it's explained).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «joins» | when a device joins | the chips fade; MsgLadder's heads type "VetLaptop" / "ExamAP" with their lifelines | = |
| «four-way→fourway2» | a four-way handshake | a title "4-way handshake" above the heads (480, 104) | (270, 112) |
| «four→four2» | four messages | four dashed row slots with numbers 1–4 at the left lifeline (0.1 s apart) | = |
| «prove» | prove both know the secret | a tag "proves: both know it" (480, 444) | (270, 470) |
| «fresh» | create fresh keys | a key chip "session key" fades in under each head (dashed until b4) | = |
| «itself» | never sends the secret | a "passphrase" chip in the middle lane (480, 410) gets a neutral ✕ "never sent" (last word: whole) | (270, 440) |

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
| «encrypted» | every frame encrypted | the formula fades; scrambled frame chips start looping between the heads under the rows | = |

b5 SAY: "WPA2 with AES is still widely used, and still acceptable. Its weakness is in WPA2-Personal, and it's hiding in message two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «acceptable» | still acceptable | a ✓ tag "WPA2 + AES: acceptable" (480, 444) | (270, 470) |
| «weakness» | its weakness | an amber tag "weakness:" beside it | the ✓ tag retypes "weakness:" (amber) |
| «WPA2-Personal→personal5» | in WPA2-Personal | the tag continues "WPA2-Personal" | = |
| «two» | hiding in message two | row 2 glows amber (last word: whole) | = |

Motion: one main mover per beat (the frame bar → passphrase vs key → the ladder's slots → rows 1–2 → rows 3–4 → row 2
glowing). Longest run with nothing new: ≤ 12 words.
Phone: MsgLadder phone geometry (xs 90 / 450, rows y 210 / 268 / 326 / 384, labels ≤ 16 characters); the formula and
tags at y 470–494; the frame bar in the LabStrip band (y 576–626).

### 7 · offline — Guessing at home (`offline-guess`, new; MsgLadder mini, RecordingFile, GuessBox, StoryGlyph `house`)
Set from frame 1: the ladder from wpa2 shrinks to a mini ladder (desktop x 60–420, y 120–330; phone x 24–516, y 90–300) with
all four rows; the dock chip; the right side (desktop x 480–920) / bottom (phone y 330–640) empty.

b0 SAY: "Picture an attacker in the parking lot who records one device joining. Message two is in the recording: two random numbers, and a proof made from the passphrase."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «attacker» | an attacker in the parking lot | the amber what-if attacker (`Client` laptop, ghost) (600, 200) with "in the parking lot" | (120, 380) |
| «records» | records one join | a copy of the four rows flies from the ladder into a RecordingFile chip "recorded join" beside the attacker (760, 200) (0.8 s) | file (380, 380) |
| «two» | message two | the file opens: "msg 2" highlighted inside it | = |
| «numbers» | two random numbers | inside the file: "number 1", "number 2" | = |
| «proof» | a proof | inside the file: "proof" (last word but four: types 0.6 s) | = |

b1 SAY: "Here's my question. The attacker drives home. What can they do with that recording, with no further contact with your network?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | a "?" pill over the file | = |
| «home» | drives home | the attacker and the file slide right to a house (StoryGlyph `house`, (800, 260)); the ladder dims to 40% | house (400, 420) |
| «contact» | no further contact | a dashed line from the house back toward the clinic with a neutral ✕ "no contact" | = |
| «network» | your network | the "?" pulses (last word) | = |
- Predict G1 (`predict: { id: 'g1-offline', … }`, "Predicts"); with pauses off the next beat answers aloud.

b2 SAY: "Guess passwords. For each guess, the attacker runs the same calculation, with the two recorded numbers, and compares the result with the recorded proof. No match, next guess, millions of times a second."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Guess» | guess passwords | GuessBox draws under the house (desktop x 520–920, y 320–440): a "guess:" line typing "sunshine1" | x 24–516, y 470–600 |
| «calculation» | the same calculation | a line "f(guess, numbers) →" with a result chip "proof?" | = |
| «compares» | compares with the recorded proof | the result chip slides beside the file's "proof"; "≠" with a neutral ✕ | = |
| «next» | next guess | the guess line retypes "clinic2025" (✕) then "password1" (✕), 0.4 s each | = |
| «millions» | millions a second | a counter "millions / second" spins under the box | = |

b3 SAY: "When a guess produces the same proof, that's the passphrase. A short or common one falls quickly, which is why the card reader's own network, later today, gets a long passphrase. If you said guess passwords offline, you spotted exactly what WPA3 was built to fix."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «same» | the same proof | the guess retypes "Clinic2026!" and the result equals the proof: "=" with a red "found" tag (a real fault: the clinic's passphrase falls) | = |
| «passphrase» | that's the passphrase | the found guess glows | = |
| «short» | short or common falls fast | a tag "short or common → falls fast" under the counter | = |
| «card» | the card reader's network | a small card-reader glyph by the tag | = |
| «long» | the reader gets a long one | the tag adds "→ use a long one" | = |
| «offline» | guessing offline | the "?" from b1 becomes a ✓ (praise) | = |
| «WPA3» | what WPA3 fixes | a small chip "WPA3 →" in the top lane's right end (last words: whole) | replaces nothing (the dock chip stays; the chip sits (270, 82)) |

b4 SAY: "And there's a second cost. Anyone who later learns the passphrase, like a vet who left, and who recorded a join, can decrypt that whole session with WPA2-Personal."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «second» | a second cost | GuessBox fades; a tag "cost 2" (720, 330) | (270, 470) |
| «learns» | later learns the passphrase | a passphrase chip slides into the recorded file | = |
| «vet» | like a vet who left | a small callback tag "Vet who left" beside it (card 1's title) | = |
| «decrypt» | decrypt the whole session | the file's recorded frames unscramble one by one (red tags "readable": a real fault) | = |
| «WPA2-Personal→personal4» | with WPA2-Personal | a tag "WPA2-Personal" on the file (last word: whole) | = |

Motion: one main mover per beat (the copy into the file → the drive home → the guessing loop → the match → the decrypt).
Longest run with nothing new: ≤ 12 words; the guess counter spins through b2–b3 as well (not counted).
Phone: the mini ladder on top (y 90–300), the attacker / file / house row at y 380–420, GuessBox y 470–600; every label
≤ 20 characters.

### 8 · wpa3 — What WPA3 changes (`wpa3-changes`, new; MsgLadder, np-1-7 StepList, GuessBox, `Client`)
Set from frame 1: the full ladder (wpa2's geometry) with the four rows; the dock chip; a StepList card "What WPA3 changes"
on the right with five empty numbered slots (desktop x 600–920, title (620, 120), rows y 160 + 56 n; phone: the list
replaces the ladder in b2, see Phone). On desktop the ladder narrows to xs [120, 520] so the list fits.

b0 SAY: "WPA3, from two thousand eighteen, fixes both. First, SAE, simultaneous authentication of equals. It replaces WPA2-Personal's password-based key setup. The four-way handshake still follows, to make the session keys."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fixes» | WPA3 fixes both | the list's title "What WPA3 changes" types | top lane (270, 46) "What WPA3 changes" (the dock chip yields the lane until b6) |
| «SAE» | SAE | list row 1 "SAE" | = |
| «equals» | simultaneous authentication of equals | row 1's sub "simultaneous authentication of equals" (two lines) | = |
| «replaces» | replaces the key setup | the four ladder rows slide down one pitch (0.5 s) and a new two-way row at the top types "SAE exchange" | = |
| «four-way→fourway0» | the 4-way handshake still follows | the four rows glow with a bracket "4-way handshake" | = |
| «keys» | to make the session keys | the session-key chips glow (last word: whole) | = |

b1 SAY: "With SAE, every password guess needs a live exchange with the access point. So an attacker gets one guess per conversation, far too slow to crack a decent password, and a recording is useless for guessing."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «live» | a live exchange | an amber attacker in range sends a guess into the SAE row; the AP answers ✕ (neutral) | = |
| «one» | one guess per conversation | a counter "1 guess per exchange" beside the attacker | = |
| «slow» | far too slow | the counter ticks "1 … 2 … 3" slowly | = |
| «decent» | a decent password | a tag "decent password: safe ✓" | = |
| «useless» | a recording is useless | a RecordingFile chip with a neutral ✕ "no offline guessing" (last word: whole) | = |

b2 SAY: "Second, forward secrecy. Each session's keys can't be worked out later, even by someone who learns the password. Old recorded traffic stays private, even from someone like the vet who left."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Second» | second | the ladder fades to 0; list row 2 "Forward secrecy" | the StepList takes the frame (x 24–516, title (24, 110), rows y 160 + 76 n) |
| «later» | can't be worked out later | a recorded-file chip (700, 470 band) with a passphrase chip sliding toward it | band y 576–640 |
| «learns» | someone learns the password | the passphrase reaches the file | = |
| «private» | stays private | the file's frames stay scrambled; a neutral ✕ on "decrypt" | = |
| «vet» | the vet who left | the "Vet who left" callback tag (card 1) beside the file (last words) | = |

b3 SAY: "Third, protected management frames, and WPA3 requires them. Management frames are Wi-Fi's housekeeping messages: beacons, probes, and disconnect. In WPA2 they're usually unprotected, so anyone can fake a disconnect and kick a device off."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Third» | third | the file fades; list row 3 "Protected management frames" with "required" | = |
| «housekeeping» | housekeeping messages | three chips in the band "beacon" · "probe" · "disconnect" (0.2 s apart) | = |
| «unprotected» | usually unprotected | an amber tag "WPA2: unprotected" | = |
| «fake» | fake a disconnect | an amber attacker sends a fake "disconnect" chip to a laptop (`Client`) in the band (1.0 s) | = |
| «off» | kick a device off | the laptop's link breaks (red: a real fault) (last word: whole) | = |

b4 SAY: "With WPA3, the important ones, like disconnect, are protected, and the fake one is ignored."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «important» | the important ones | the "disconnect" chip gets a small lock | = |
| «protected» | are protected | the laptop's link redraws | = |
| «ignored» | the fake one is ignored | a second fake chip hits a neutral ✕ at the laptop; the laptop keeps its ✓ (last word: whole) | = |

b5 SAY: "Two more, and these can wait until you've got the first three: a stronger, one hundred ninety-two bit mode for Enterprise, for high-security organizations, and Enhanced Open, called OWE, which encrypts open networks that have no password at all."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «wait» | these can wait | the band clears; list rows 4–5 as dashed slots with a tag "can wait" | = |
| «ninety-two→bit192» | a 192-bit mode | row 4 "192-bit mode (Enterprise)" | two lines |
| «organizations» | high-security organizations | row 4's sub "government, finance" | = |
| «Enhanced» | Enhanced Open | row 5 "Enhanced Open (OWE)" | = |
| «password» | open networks, no password | row 5's sub "encrypts open networks" (last words) | = |

b6 SAY: "Picture a café's open network. Without OWE, anyone at the next table can read your frames. With OWE, each phone gets its own key, so guests can't read each other's traffic. It's a separate certification, often used alongside WPA3."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Picture→picture6» | a café's open network | the band: an AP with the tag "café · open, no password" and two phones (`Client`) | band y 540–640; the dock chip returns to the top lane |
| «table» | anyone at the next table | the second phone reads the first phone's frames (amber what-if: readable) | = |
| «own» | each phone its own key | two different key chips, one per phone; the frames scramble | = |
| «other's→others6» | can't read each other's | a neutral ✕ between the phones | = |
| «certification» | a separate certification | row 5 gets the tag "separate certification" (last words) | = |

Motion: one main mover per beat (the SAE row sliding in → the live-guess counter → the file that stays scrambled → the
fake disconnect → the ignored fake → the two dashed rows → the café). Longest run with nothing new: ≤ 12 words.
Phone: b0–b1 the ladder (phone geometry) with the list title in the top lane; from b2 the StepList fills the frame (rows y
160 / 236 / 312 / 388 / 464, each row's sub on the next line), the band (y 540–640) holds the file, the housekeeping chips +
laptop, or the café; every sub ≤ 36 characters.

### 9 · migrate — Tablets and a card reader (`wpa-migrate`, new; `ApCell`, `Client`, np-1-7 StepList, DockChip)
Set from frame 1: one AP (`ApCell`, "ExamAP", SSID tag "Brightwater-Staff") centred (desktop (480, 200); phone (270, 190)),
the dock chip "2 · New tablets"; the device row empty.

b0 SAY: "Back to job two. Older devices can't do WPA3, like the clinic's card reader. Transition mode lets one network name accept WPA3 from new devices and WPA2 from old ones while you migrate."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «job» | job two | the dock chip pulses | = |
| «Older» | older devices | the card reader (`Client` reader) (720, 360), tag "WPA2 only" | (420, 380) |
| «Transition» | transition mode | the AP's tag "transition mode" (480, 120) | (270, 110) |
| «WPA3#2→wpa3new» | WPA3 from new devices | two tablets (240, 360) / (360, 360) connect with lines labelled "WPA3" | (90, 380) / (210, 380), one label "WPA3" |
| «WPA2» | WPA2 from old ones | the reader connects with a line labelled "WPA2" | = |
| «migrate» | while you migrate | a tag "while you migrate" under the AP (480, 250) (last word: whole) | (270, 240) |

b1 SAY: "But transition mode is less strict than WPA3 only. An attacker can trick a device into using the weaker WPA2 option, and protected management frames become optional. So it's a step, not the destination."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «strict» | less strict | an amber tag "less strict" beside "transition mode" | = |
| «trick» | trick a device | an amber attacker (840, 200) sends a "use WPA2" chip to tablet 2 (0.8 s) | attacker (480, 260) |
| «weaker» | into the weaker WPA2 | tablet 2's line relabels "WPA2" (amber) | = |
| «optional» | PMF optional | an amber tag "PMF: optional" under the AP | = |
| «step» | a step | a three-step path in the band (desktop x 160–800, y 470): "WPA2" → "transition" → "WPA3 only", the middle one glowing | band y 560–620, three chips |
| «destination» | not the destination | "WPA3 only" glows (last word: whole) | = |

b2 SAY: "And remember this one: six gigahertz requires WPA3, or Enhanced Open. WPA2 isn't allowed there at all."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «six» | six gigahertz | the path fades; a band chip "6 GHz" in the band (480, 470) | (270, 590) |
| «WPA3» | requires WPA3 | "WPA3 or OWE ✓" beside it | second line |
| «WPA2» | WPA2 not allowed | "WPA2 ✕" (neutral) | = |
| «all» | at all | the 6 GHz chip glows (last words) | = |

b3 SAY: "So here's Dana's plan for the clinic. For now, transition mode on Brightwater-Staff. The card reader moves to its own WPA2 network, with a long passphrase, on a restricted VLAN. Once the reader is replaced, Staff switches to WPA3 only."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «plan» | Dana's plan | the attacker and the 6 GHz chips fade; StepList "Dana's plan" on the right (desktop x 560–920, rows y 170 / 250 / 330); the AP and devices shift left (x 80–500) | the AP + devices shrink to y 90–300; StepList y 330–560 |
| «now» | for now | step 1 "now: transition mode" | = |
| «reader» | the reader moves | the reader's line moves to a second small AP icon (440, 300) tagged "own WPA2 network" | = |
| «passphrase» | a long passphrase | step 2 "reader: own WPA2 network, long passphrase" (two lines) | = |
| «restricted» | a restricted VLAN | a dashed hull around the reader "restricted VLAN"; step 2's line 3 "restricted VLAN" | = |
| «replaced» | once it's replaced | step 3 "reader replaced → WPA3 only" | = |
| «only» | WPA3 only | step 3 glows (last word) | = |

b4 SAY: "Job two, done. One more on this page: turn off WPS, Wi-Fi Protected Setup. It lets a device join with a button or an eight-digit PIN, but the PIN is checked in two halves, so it can be guessed in hours, and then the attacker learns the real passphrase. Turn it off on every access point and home router you manage."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «done» | job two, done | the dock chip retypes "✓ 2 · transition mode" (mark `done`; sfx chime on `done4`) | = |
| «WPS» | WPS | StepList and the drawing fade; a WPS card in the centre: a button glyph + "WPS: Wi-Fi Protected Setup" | = |
| «button» | a button | the card's button glyph presses in (0.3 s) | = |
| «eight-digit→eightdigit4» | an eight-digit PIN | eight digit boxes under it | = |
| «halves» | checked in two halves | the boxes split 4 | 4 with a gap and "checked separately" | = |
| «hours» | guessed in hours | a clock tag "hours" (amber) | = |
| «passphrase» | the real passphrase | a passphrase chip pops out of the card (red: a real fault) | = |
| «off» | turn it off | the WPS card gets a neutral "off" switch | = |
| «router» | every AP and home router | a tag "every AP and home router" (last words) | = |

b5 SAY: "On the exam: WPA2 encrypts with AES-CCMP. WPA3 adds SAE, which stops offline guessing, forward secrecy, and required protected management frames. Six gigahertz needs WPA3."
- PIN (exam; a narrated static card, the player's `pinCard`: the card text = the SAY minus "On the exam:"). Phone: the
  player's pin width.

Motion: one main mover per beat (the three devices connecting → the downgrade trick + the path → the 6 GHz chip → the plan
steps → the WPS card). Longest run with nothing new: ≤ 12 words.
Phone: the AP (270, 190) with the devices on y 380; the path / 6 GHz chips in the band y 560–640; b3 StepList y 330–560
with the drawing shrunk above; the WPS card y 200–480.

### 10 · psk — One passphrase for everyone (`psk-problems`, new; ParkingLot callback, VsRows head, ClientList)
Set from frame 1: ParkingLot as the open left it at b1 (both APs named, the five staff devices and the vet's phone each with a
key chip, the phone's line solid), at full strength; the dock chip "1 · Vet who left" in the top lane.

b0 SAY: "Now job one. Encryption protects the frames. Authentication decides who may join. There are two models, and the exam's favorite question is which one fits a scenario."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «job» | job one | the dock chip pulses | = |
| «Encryption» | encryption protects the frames | a chip "encryption: protects frames" (lock glyph) top-right of the clinic (590, 116, end) | (510, 104, end) |
| «Authentication» | authentication: who may join | under it a chip "authentication: who joins" (door glyph) (590, 146) | (510, 130) |
| «two» | two models | the parking lot area fades; two column heads "PSK" (720, 120) and "Enterprise" (860, 120) draw (VsRows head, desktop only) | the clinic dims to 40%; two heads in the band (150, 590) / (390, 590) |
| «scenario» | which fits a scenario | both heads glow (last word: whole) | = |

b1 SAY: "First, the pre-shared key, PSK, also called Personal. Everyone types the same passphrase. It's simple, and it needs nothing but the access point."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «pre-shared→preshared1» | the pre-shared key | the "PSK" head glows; the Enterprise head dims to 40% | = |
| «Personal» | also called Personal | its sub "= Personal" | = |
| «same» | the same passphrase | the six key chips (devices + the vet's phone) glow together | = |
| «simple» | simple | a ✓ "simple" under the head | = |
| «nothing» | needs nothing but the AP | a ✓ "needs: just the AP" (last words) | = |

b2 SAY: "The problems grow with the number of people. One: you can't tell who is who. Every device proves only that it knows the shared password."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «problems» | the problems | a "Problems" list title under the PSK head (650, 220, start) | the heads fade; the list title (24, 470) |
| «people» | the number of people | four more ghost device icons fade in along the clinic's bottom row (amber what-if "more people") | omitted (spoken) |
| «One» | one | problem 1 "can't tell who is who" | (24, 500) |
| «Every» | every device proves only | ClientList (callback, small) beside the clinic: six rows "knows the passphrase ✓" | omitted: the six key chips glow instead |
| «password» | the shared password | the six rows glow (last word: whole) | = |

b3 SAY: "Two: when someone leaves, the only way to lock them out is to change the passphrase on every device. Three: the passphrase spreads. It gets written down, shared, and typed into personal phones, like the vet's."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Two» | two | ClientList and the ghosts fade; problem 2 "someone leaves → change it everywhere" | (24, 530) |
| «leaves» | when someone leaves | an amber ghost person walks out of the clinic's door | = |
| «change» | change the passphrase | a small amber "change it" tag on the key chip | = |
| «every» | on every device | the open b3 "update" tags flash on the five devices (0.1 s apart) | = |
| «Three» | three | problem 3 "it spreads" | (24, 560) |
| «written» | written down | a sticky note (StoryGlyph `paper`) on the wall with "Clinic2026!" | = |
| «shared» | shared | an arrow from the note to a person glyph | omitted |
| «phones» | personal phones | the vet's phone's key chip glows | = |
| «vet's→vets3» | like the vet's | the phone's tag "still joins" (red) returns (last word: whole) | = |

Motion: one main mover per beat (the two chips and heads → the PSK column → the problems typing one per beat). Longest run
with nothing new: ≤ 12 words.
Phone: the clinic (dimmed 40% from b0) on top, the heads and then the problems list in the lower half (x 24, y 470–560,
≤ 38 characters a line).

### 11 · roles — Three roles (`dot1x-roles`, new; RoleRow with its headquarters relabel in b6, LabStrip)
Set from frame 1: RoleRow's three empty device slots on one line (desktop x 160 / 480 / 800, y 220; phone x 90 / 270 /
450, y 220) with two dashed links between them (laptop – AP over the air, AP – server wired); the dock chip; title lane empty.

b0 SAY: "Enterprise uses eight oh two dot one X. Each person, or device, logs in with their own credentials, and a central server checks them. That server usually checks a directory, the organization's central list of user accounts. Microsoft's Active Directory is the most common."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «eight→dot1x0» | Enterprise = 802.1X | title "Enterprise = 802.1X" (480, 110) | (270, 110) |
| «person» | each person | a laptop (`Client` laptop) in slot 1 with a chip "user: dana" | = |
| «credentials» | their own credentials | the chip adds "+ password" | = |
| «server» | a central server | a server icon (Dev `server`) in slot 3 | = |
| «directory» | a directory | a list glyph beside the server "directory" (860, 300) | (450, 300) |
| «Active» | Active Directory | its sub "e.g. Active Directory" (last words) | two lines |
Also on the words: «checks» the AP icon (`ApCell`, no cell) fills slot 2.

b1 SAY: "Eight oh two dot one X has three roles, and their names are the part people mix up. The supplicant is the laptop or phone. It supplies the login: a username and password, or a certificate."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Eight→eight1» | 802.1X | the title glows | = |
| «three» | three roles | three dashed name slots under the devices (y 300) | = |
| «mix» | people mix them up | a small amber tag "names get mixed up" (480, 380) | (270, 400) |
| «supplicant» | the supplicant | slot 1's name "Supplicant" | = |
| «phone» | the laptop or phone | a small phone glyph beside the laptop | = |
| «supplies» | supplies the login | slot 1's sub "supplies the login" | sub two lines |
| «certificate» | user + password, or a certificate | the laptop's chip retypes "user + password, or a certificate" (two lines) | = |

b2 SAY: "The authenticator is the access point, or, with lightweight access points, the controller behind them, which you'll meet at the end of today's class. It lets nothing through except the login conversation, until the server says yes."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «authenticator» | the authenticator | the amber tag fades; slot 2's name "Authenticator" | = |
| «controller» | or the controller behind them | slot 2's sub "(or the controller)" | = |
| «meet» | you'll meet it later | a small tag "later today" by the sub | omitted |
| «nothing» | lets nothing through | a gate draws at the AP; a "data" chip from the laptop bounces off it (neutral ✕) | = |
| «login» | except the login conversation | a "login" chip passes the gate toward the server | = |
| «yes» | until the server says yes | a gate tag "until: yes" (last word: whole) | = |

b3 SAY: "Why lock everything until the server says yes? Until then, the laptop is a stranger. If the access point let it ask for an address, or reach a server first, a stranger would already be on your network."
- The consequence said AND drawn (the 2.2 lesson: a late "that matters because…" needs its consequence shown).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Why» | why lock everything | the gate glows | = |
| «stranger» | the laptop is a stranger | a "?" badge on the laptop: "not checked yet" | = |
| «address» | ask for an address | a ghost what-if: a "DHCP" chip slips past the gate (amber dashed) | = |
| «server» | or reach a server | the ghost chip reaches the server's side | = |
| «stranger#2→stranger3k2» | a stranger would already be | the ghost chip glows | = |
| «network» | already on your network | the ghost path turns red "a stranger inside" for 1 s, then fades as the gate closes again (last word: whole) | = |

b4 SAY: "The authentication server is a RADIUS server, on UDP port eighteen twelve, often checking Active Directory. It checks the credentials and replies: accept, or reject."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «authentication» | the authentication server | slot 3's name "Authentication server" (two lines) | = |
| «RADIUS» | a RADIUS server | the server's label "RADIUS" | = |
| «eighteen» | UDP 1812 | a tag "UDP 1812" on the AP – server link | = |
| «Directory» | checking Active Directory | the directory glyph glows | = |
| «accept» | accept | a reply chip "accept ✓" server → AP | = |
| «reject» | or reject | a second chip "reject" (neutral) under it (last word: whole) | = |

b5 SAY: "Here's the memory aid. The supplicant supplies, the authenticator guards the door, and the server decides. And RADIUS: eighteen twelve to log in, eighteen thirteen to keep the records, called accounting."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «aid» | the memory aid | an aid card in the band (x 120–840, y 456–512), empty three parts | band y 560–640, three lines |
| «supplies» | the supplicant supplies | part 1 "supplicant: supplies"; slot 1 glows | line 1 |
| «door» | guards the door | part 2 "authenticator: the door"; slot 2 glows | line 2 |
| «decides» | the server decides | part 3 "server: decides"; slot 3 glows | line 3 |
| «eighteen» | 1812 to log in | the aid card retypes "1812 = log in" | = |
| «thirteen» | 1813 | "· 1813 = accounting" | second line |
| «accounting» | called accounting | the tag glows (last word: whole) | = |

b6 SAY: "At headquarters, that's StaffLaptop as the supplicant, the controller WLC1 as the authenticator, behind access point LAP1, and AuthServer, at ten dot sixty-one dot ten dot five, as the RADIUS server. You'll build it in Lab thirty-four."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | at headquarters | the aid card fades; a tag "Headquarters" above the row (480, 150) | (270, 150) |
| «StaffLaptop» | StaffLaptop | slot 1 relabels "StaffLaptop" (the role name moves under it, smaller is NOT used: the role stays at full size on its own line) | = |
| «WLC1» | the controller WLC1 | slot 2's icon gains a controller box "WLC1" behind the AP, the AP labelled "LAP1" | = |
| «LAP1» | behind LAP1 | the AP's name "LAP1" glows | = |
| «AuthServer» | AuthServer | slot 3 relabels "AuthServer" | = |
| «five» | 10.61.10.5 | its address "10.61.10.5" | "…10.5" |
| «thirty-four» | Lab thirty-four | LabStrip "Lab 34 · RADIUS logins for staff" in the band (last words: whole) | LabStrip band y 576 |

Motion: one main mover per beat (the three devices → the role names, one per beat → the gate → the RADIUS reply → the aid →
the headquarters names). Longest run with nothing new: ≤ 12 words.
Phone: RoleRow phone geometry (x 90 / 270 / 450, y 220; names y 300, subs y 324 / 348, two lines where longer than 14
characters); the aid card in the band y 560–640; the headquarters names replace the device labels at y 270.

### 12 · login — One login, step by step (`dot1x-steps`, new; Ladder3, LoginRail)
Set from frame 1: Ladder3 with three heads "Laptop" / "Access point" / "RADIUS server" and their role subs "supplicant" /
"authenticator" / "auth server" (desktop x 140 / 480 / 820, heads y 100, rows from y 170 at a 44 pitch; phone x 70 / 270 /
470, heads y 96, rows from y 170 at a 50 pitch); LoginRail's four dashed step chips in the top lane (desktop "1 join · 2 EAP
· 3 accept · 4 keys" start (40, 46); phone: the current chip only, end-anchored (516, 46)). No dock chip (the rail owns the
top lane, the 2.2 Part 2 rule).

b0 SAY: "Let's walk one login, step by step. Step one: the laptop joins the access point, and the access point allows only login messages for now."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «walk» | let's walk one login | the heads glow left to right (0.3 s apart) | = |
| «one» | step one | rail chip 1 "1 join" solid | = |
| «joins» | the laptop joins | row 1 laptop → AP "join" (0.5 s) | = |
| «only» | only login messages | a gate on the AP's lifeline; a "data" chip bounces (neutral ✕), a "login" chip passes (last words) | = |

b1 SAY: "Those login messages use EAP, the Extensible Authentication Protocol, a set of message formats for logging in. Extensible means it comes in different methods."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «EAP» | EAP | the "login" chip relabels "EAP" | = |
| «Extensible» | Extensible Authentication Protocol | a tag "EAP = Extensible Authentication Protocol" under the heads (480, 140) | two lines (270, 140 / 162) |
| «formats» | message formats | three small EAP message cards stack beside the tag | omitted (the tag glows) |
| «methods» | different methods | three blank method chips with "?" (methods are named in b4–b5) (last word: whole) | = |

b2 SAY: "Between the laptop and the access point, EAP travels as EAP over LAN, or EAPoL. Between the access point and the RADIUS server, the same EAP messages ride inside RADIUS."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «laptop» | between laptop and AP | the laptop–AP span glows | = |
| «LAN» | EAP over LAN | a span label "EAPoL" over the left half (310, 156) | (170, 156) |
| «EAPoL» | EAPoL | the label glows | = |
| «RADIUS» | AP to RADIUS server | the right span glows; label "EAP inside RADIUS" (650, 156) | "inside RADIUS" (370, 156) |
| «inside→inside2» | ride inside RADIUS | an EAP chip wrapped in a RADIUS envelope runs AP → server (0.7 s) (last words) | = |

b3 SAY: "Step two: the laptop and the RADIUS server hold an EAP conversation, and the access point just relays it. The two common methods use certificates. A certificate is a digital ID card, signed by an authority both sides trust: the same idea that lets your browser trust an HTTPS site."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «two» | step two | rail chip 2 "2 EAP" solid | = |
| «conversation» | an EAP conversation | rows 2–3: laptop → server and back, each arrow passing a relay dot on the AP's lifeline (0.8 s each) | = |
| «relays» | the AP relays | the relay dots pulse | = |
| «certificates» | methods use certificates | the method chips fade; a certificate card (a card with a seal) beside the server (900, 260, end) | (470, 400) |
| «ID» | a digital ID card | the card's text "digital ID card" | = |
| «authority» | signed by a trusted authority | the seal glows with "signed by a trusted authority" | two lines |
| «browser» | your browser | a small browser glyph beside the card | = |
| «HTTPS» | like an HTTPS site | a small padlock "https" tag beside the card (last words) | = |

b4 SAY: "With PEAP, only the server has a certificate. The laptop checks it, builds an encrypted channel to the server with TLS, and the password login runs inside that channel, so nobody in range can read it."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «PEAP» | PEAP | method label "PEAP" over the rows (480, 340) | = |
| «server» | only the server has one | the certificate moves onto the server's head | = |
| «checks» | the laptop checks it | a ✓ at the laptop end of a check arrow | = |
| «TLS» | an encrypted channel with TLS | a tube draws laptop → server through the AP (0.8 s), labelled "TLS channel" | = |
| «inside» | the login runs inside | a "user + password" chip travels inside the tube | = |
| «read» | nobody in range can read it | an amber ghost attacker under the laptop sees scrambled text (neutral ✕) (last words) | = |

b5 SAY: "With EAP-TLS, both the laptop and the server have certificates, and no password is used at all."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «EAP-TLS→eaptls5» | EAP-TLS | the method label retypes "EAP-TLS" | = |
| «both» | both have certificates | a second certificate lands on the laptop's head | = |
| «password» | no password | the "user + password" chip gets a neutral ✕ and fades (last words) | = |

b6 SAY: "Step three: the server checks the user against its directory, and decides: accept. It can even say which VLAN that user belongs in, so doctors and reception staff can share one network name and still land in different VLANs."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | step three | the tube and method label fade; rail chip 3 "3 accept" solid | = |
| «directory» | checks the directory | the directory glyph by the server ticks a row "dana ✓" | = |
| «accept» | decides: accept | an "accept" tag at the server's lifeline | = |
| «VLAN» | which VLAN | the tag adds "+ VLAN 10" | = |
| «doctors» | doctors | a small person glyph under the server, tagged "doctor → VLAN 10" | = |
| «reception» | and reception staff | a second person glyph "reception → another VLAN" | = |
| «different» | different VLANs | both tags glow (last words) | = |

b7 SAY: "Step four. The server and the laptop now share a key that's unique to this user and this session. The server sends accept to the access point, along with that key, over their own protected link, so the key never crosses the air."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | step four | rail chip 4 "4 keys" solid | = |
| «unique» | a key unique to this user and session | key chips appear at the laptop and the server, tagged "this user · this session" | = |
| «sends» | sends accept | row: server → AP "accept" (0.7 s) | = |
| «along» | along with that key | the server's key chip joins the accept chip on the row ("accept + key") | = |
| «link» | their own protected link | a lock on the AP – server span "protected link" | = |
| «air» | never crosses the air | the laptop–AP span gets a neutral ✕ "key not sent here" (last word: whole) | = |

b8 SAY: "The access point uses that key to run the same four-way handshake you saw earlier, and the laptop is on the network, with keys no other user has."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four-way→fourway8» | the same 4-way handshake | four short rows laptop ↔ AP (0.15 s each), bracket "4-way handshake" | = |
| «network» | on the network | the gate on the AP opens; the "data" chip from b0 passes ✓ | = |
| «user» | keys no other user has | the laptop's key chip glows "unique" (last words) | = |

b9 SAY: "If that felt like a lot, that's normal. The order is what matters: join, the EAP conversation, accept with a key, then the four-way handshake."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «normal» | that's normal | the ladder dims to 40% | = |
| «order» | the order | the rail's four chips slide down into the centre as a large row (desktop y 280; phone a column y 220–460) | = |
| «join» | join | chip 1 glows | = |
| «conversation» | the EAP conversation | chip 2 | = |
| «key» | accept with a key | chip 3 | = |
| «four-way→fourway9» | then the 4-way handshake | chip 4 (last words: whole) | = |

Motion: one main mover per beat (the join and the gate → the EAP tag → the two spans → the relayed rows → the TLS tube →
the second certificate → the accept → the key's path → the handshake → the order). Longest run with nothing new: ≤ 12
words.
Phone: Ladder3 phone geometry (x 70 / 270 / 470; heads in two lines "Laptop" / "supplicant"; span labels ≤ 14 characters
above the rows; row labels ≤ 14 characters between two adjacent heads, ≤ 30 across all three); the certificate card at
(470, 400) end-anchored; b9's chips as a column.

### 13 · leaver — The vet, locked out (`dot1x-leaver`, new; VsRows, ParkingLot callback, PromiseRow, LabStrip)
Set from frame 1: VsRows with its two heads "PSK (Personal)" / "Enterprise (802.1X)" and five empty row slots (desktop label
x 60, columns centred x 430 / 760, rows from y 170 at a 56 pitch; phone: five stacked cards x 24–516 from y 96 at an 86
pitch); the dock chip "1 · Vet who left".

b0 SAY: "Now put the two models side by side. Credentials: one shared passphrase, against one per user or device. Needs: just the access point, against a RADIUS server, and usually a directory."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «side» | side by side | the heads glow | = |
| «Credentials» | credentials | row 1 label "Credentials" | card 1 title |
| «shared» | one shared passphrase | PSK cell "one shared passphrase" | card 1 line "PSK: one shared passphrase" |
| «user» | one per user | Enterprise cell "one per user or device" | line "Ent.: one per user or device" |
| «Needs» | needs | row 2 label "Needs" | card 2 title |
| «access» | just the AP | PSK cell "just the AP" | = |
| «RADIUS» | a RADIUS server | Enterprise cell "RADIUS server (+ directory)" | = |
Also on the words: «directory» row 2's Enterprise cell glows (last word).

b1 SAY: "Removing one person: change the passphrase everywhere, against disable that one account. The logs: device MAC addresses only, against who connected and when. And the best fit: homes, tiny offices and single-purpose devices, against businesses, schools and hospitals."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Removing» | removing one person | row 3 label "Removing one person" | card 3 |
| «everywhere» | change it everywhere | PSK cell "change it everywhere" | = |
| «account» | disable one account | Enterprise cell "disable one account" (✓) | = |
| «logs» | the logs | row 4 label "Logs show" | card 4 |
| «only» | MAC addresses only | PSK cell "device MACs only" | = |
| «when» | who and when | Enterprise cell "who connected, and when" | = |
| «best» | the best fit | row 5 label "Best for" | card 5 |
| «single-purpose→singlepurpose1» | homes, tiny offices, single-purpose devices | PSK cell "homes, tiny offices, devices" | two lines |
| «hospitals» | businesses, schools, hospitals | Enterprise cell "businesses, schools, hospitals" (last word: whole) | = |

b2 SAY: "So, the vet who left. With PSK, every tablet, laptop and printer needs the new passphrase, and until then the vet's phone still connects. With Enterprise, the manager disables the vet's account in the directory, and the vet's next connection attempt is rejected."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «vet» | the vet who left | VsRows fades (0.4 s) while the ParkingLot callback draws (the clinic, five devices, the vet's phone joined) | = |
| «PSK» | with PSK | an amber tag "PSK:" | = |
| «tablet» | every tablet | the "update" tags land on the two tablets | = |
| «printer» | laptop and printer | … and on VetLaptop and the printer | = |
| «connects» | the phone still connects | the phone's line solid with the red "still joins" tag | = |
| «Enterprise» | with Enterprise | the amber tags clear; each device's key chip retypes to its own login chip ("tablet 1", "tablet 2", "VetLaptop", …; desktop only) | the key chips become person glyphs |
| «directory» | in the directory | a directory panel opens over the parking lot's top (x 640–920, y 90–230): rows "dana", "vet1", "…" | directory card y 96–220 over the dimmed clinic |
| «disables» | disables the account | the "vet1" row gets a neutral strike "disabled" | = |
| «attempt» | the next attempt | the phone's dashed line starts toward WaitingAP | = |
| «rejected» | the next attempt is rejected | the phone's line re-draws, reaches WaitingAP and stops at a neutral ✕ "reject" (last word: whole) | = |

b3 SAY: "And nobody else is touched. No passphrase changes, no visits to every device. One change, one person out. That's the promise from the start of class. Job one, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «nobody» | nobody else touched | the five devices' lines glow solid ✓ | = |
| «passphrase» | no passphrase changes | a tag "passphrase changes: 0" | = |
| «One» | one change, one person out | PromiseRow returns in the band with the open's three chips | band y 560–640 |
| «promise» | the promise | the three chips tick ✓ in turn (0.3 s apart) | = |
| «done» | job one, done | the dock chip retypes "✓ 1 · 802.1X" (mark `done`; sfx chime on `done3`) | = |

b4 SAY: "You'll do exactly this in Lab thirty-four. AuthServer gets two accounts, dana and vet one. The laptop logs in as vet one. Then you delete vet one, and only that login fails. Logging in as dana still works."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-four» | Lab thirty-four | PromiseRow fades; LabStrip "Lab 34 · delete vet1: only vet1 is locked out" | LabStrip band y 576 |
| «AuthServer» | AuthServer | the directory panel's title retypes "AuthServer · users" | = |
| «dana» | dana | row "dana" ✓ | = |
| «vet» | and vet one | row "vet1" | = |
| «laptop» | the laptop logs in as vet1 | StaffLaptop (`Client`) under the panel joins as "vet1" ✓ | omitted (the row glows) |
| «delete» | you delete vet1 | the vet1 row strikes out | = |
| «fails» | only that login fails | StaffLaptop's "vet1" login → neutral ✕ | = |
| «works» | dana still works | StaffLaptop retypes "dana" ✓ (last word: whole) | = |

b5 SAY: "One more thing. Devices that can't log in as a user, like printers, card readers and sensors, often get a separate PSK network on a restricted VLAN, or a unique passphrase each if the access point supports it. Don't weaken the staff network for them."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thing» | one more thing | the LabStrip and directory fade | = |
| «user» | can't log in as a user | the device row glows | = |
| «printers» | printers | the printer and card reader glow | = |
| «sensors» | sensors | a sensor glyph joins them | = |
| «separate» | a separate PSK network | a dashed hull "PSK · restricted VLAN" around the three | = |
| «unique» | a unique passphrase each | three different key chips, one per device | = |
| «weaken» | don't weaken staff Wi-Fi | the staff devices' tag "802.1X stays" ✓ | = |
| «them» | for them | the hull glows (last word) | = |

b6 SAY: "On the exam: PSK means one shared passphrase. Enterprise means eight oh two dot one X, with a supplicant, an authenticator, and a RADIUS server on UDP eighteen twelve. To remove one person, use Enterprise."
- PIN (exam, narrated static card). Phone: the player's pin width.

Motion: one main mover per beat (the rows filling → the clinic switching from PSK to logins → the promise ticking → the
lab's two accounts → the device hull). Longest run with nothing new: ≤ 12 words.
Phone: VsRows as five stacked cards (title 19 / 800 + "PSK: …" + "Ent.: …" lines ≤ 38 characters); the clinic callback with
the directory card over it (y 96–220); PromiseRow / LabStrip in the band.

### 14 · guest — A network for visitors (`guest-layers`, new; HqAir `guest`, np-1-7 StepList, CmdCard, DockChip)
Set from frame 1: HqAir in its `guest` layout (CoreSW, LAP2 with its cell, StaffPC2 at the right slot on Fa0/1 with
"10.61.10.10", AuthServer beside it at 40%, WLC1 and LAP1 NOT drawn: controllers come later, so the guest path is drawn AP →
CoreSW; see local b3), every node named; the layer list's title "Guest isolation" and five empty numbered slots (desktop
StepList x 640–920, rows y 170 + 52 n; phone y 470–640, rows at a 34 pitch); the top lane free.

b0 SAY: "We're about halfway through today's class, and you've just done the two hardest pages. Now job three. A guest network is a separate wireless network for visitors that reaches the internet, and nothing else."
- The half-time line, with praise (the 1.3 lesson), at ≈ 50% of the words (counted by script, "Motion plan check").

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «halfway» | halfway | a chip "halfway ✓ pages 8–9" in the top lane (2.5 s) | = |
| «hardest» | the two hardest pages | the chip pulses | = |
| «job» | job three | the chip gives way to DockChip "3 · Waiting room" | = |
| «separate» | a separate network | LAP2's cell glows; a guest phone (`Client`, "GuestPhone") appears in it | = |
| «internet» | reaches the internet | a dashed cloud "internet" top-right (880, 90) with a dashed path from CoreSW | cloud (470, 70) |
| «else» | nothing else | StaffPC2 and AuthServer get a dashed fence (last word: whole) | = |

b1 SAY: "Headquarters' waiting room is full of phones the clinic doesn't own or control. None of them should reach a staff computer or one of our servers. So guest isolation is built in layers."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «phones» | full of phones | two more phones fade into LAP2's cell | = |
| «control» | not ours | a tag "not ours" over the phones | = |
| «computer» | a staff computer | StaffPC2 glows inside the fence | = |
| «servers» | our servers | AuthServer glows | = |
| «layers» | built in layers | the layer list's title "Guest isolation" types and its five slots pulse (last word: whole) | = |

b2 SAY: "One: a separate SSID, Brightwater-Guest, so guests never join the staff network. Two: its own VLAN and subnet on the wired side. That's the SSID-to-VLAN mapping I promised you last class, and at headquarters it's VLAN thirty, ten dot sixty-one dot thirty dot zero, slash twenty-four."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «One» | one | list row 1 "separate SSID" | = |
| «Brightwater-Guest→guestssid» | Brightwater-Guest | LAP2's SSID tag "Brightwater-Guest" | = |
| «staff» | never the staff network | a small "≠ Brightwater-Staff" under it | = |
| «Two» | two | list row 2 "own VLAN + subnet" | = |
| «wired» | on the wired side | LAP2's link to CoreSW glows | = |
| «promised» | the mapping promised last class | a callback chip in the top lane "Part 1: each SSID → its own VLAN" (2.5 s; the DockChip steps aside, A7) (Part 1 multi b2: "You'll build exactly that next class") | = |
| «headquarters→hq2» | at headquarters | a small "headquarters" tag by CoreSW | = |
| «thirty» | VLAN thirty | a dashed hull "VLAN 30" around LAP2's cell and its link | = |
| «twenty-four» | 10.61.30.0/24 | the hull label adds "10.61.30.0/24" (last words) | "…30.0/24" |

b3 SAY: "Here's the catch Lab thirty-four shows you. With just a separate SSID and VLAN, the guest phone can still reach StaffPC2, because CoreSW routes between all its VLANs, as you saw in chapter two point two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «catch» | the catch | an amber tag "the catch" (480, 470) | (270, 450) |
| «thirty-four» | Lab thirty-four shows it | a small tag "Lab 34 step 5" beside it | = |
| «separate→separate3» | just an SSID and a VLAN | the SSID tag and the VLAN 30 hull glow | = |
| «reach» | can still reach StaffPC2 | a ping chip GuestPhone → LAP2 → CoreSW → StaffPC2 (1.6 s); StaffPC2 replies ✓ (red: the guest reached staff, a real fault) | = |
| «routes» | CoreSW routes between VLANs | CoreSW's L3 badge (np-1-6) glows | = |
| «two#2→two3» | as in chapter 2.2 | a callback tag "2.2: a layer 3 switch" by CoreSW (last words) | = |

b4 SAY: "So, three: an ACL on the guest VLAN that lets guests out to the internet, but blocks every internal range: all the private address ranges from chapter one point seven."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | three | list row 3 "ACL: out yes, in no" | = |
| «ACL» | an ACL on the guest VLAN | a gate on CoreSW's VLAN 30 side, tag "GUEST-IN" | = |
| «internet» | out to the internet | a chip GuestPhone → CoreSW → the cloud passes the gate ✓ | = |
| «blocks» | blocks every internal range | a second ping to StaffPC2 stops at the gate (neutral ✕) | = |
| «private» | the private ranges | three range chips under the gate: "10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16" (0.2 s apart) | one line each (y 470 / 494 / 518), the list folds to its title |

b5 SAY: "There's one twist. The guest subnet is private itself, inside ten dot zero dot zero dot zero, so the ACL starts with what guests need: DHCP for an address, and their own gateway. On a network that gives guests their own DNS server, as the chapter's example does, a line for DNS goes first too. Then it denies the private ranges, and permits everything else."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twist» | one twist | the list fades; the "10/8" chip glows | = |
| «itself» | the guest subnet is private itself | a tag "10.61.30.0/24 is private too" | = |
| «inside» | inside 10.0.0.0/8 | a bracket shows "10.61.30.0/24" inside "10.0.0.0/8" (amber: the deny would catch guests too) | = |
| «zero#3→zero5k3» | 10.0.0.0 | the "10.0.0.0/8" chip glows | = |
| «need» | what guests need | CmdCard's frame and header "ip access-list extended GUEST-IN" draw (desktop x 500–925, y 84–300) | CmdCard x 24–516, y 440–640 (the map shrinks to y 80–420) |
| «DHCP» | DHCP for an address | line 1 "permit udp any any eq bootps" | = |
| «gateway» | their own gateway | line 2 "permit icmp any host 10.61.30.1" | = |
| «network» | on a network that gives guests DNS | the gateway line glows; a dashed gap opens under it | = |
| «example» | as the chapter's example does | a small tag "page 10 example" by the CmdCard's header | = |
| «DNS#2→dns5k2» | a line for DNS | a dashed ghost line "(permit DNS to the guest DNS server)" between lines 2 and 3 (Lab 34's guests have none yet) | ghost line "(+ DNS to guests' server)" |
| «denies» | denies the private ranges | lines 3–5 "deny ip any 10.0.0.0 0.255.255.255" / "… 172.16.0.0 0.15.255.255" / "… 192.168.0.0 0.0.255.255" (0.3 s each) | phone forms "deny ip any 10.0.0.0 0.255.255.255" (35) fit at mono 19 |
| «everything» | permits everything else | line 6 "permit ip any any" (last words) | = |

b6 SAY: "Four: client isolation on the access point. It refuses to pass frames from one wireless guest straight to another, so guests can't reach each other's phones either."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Four» | four | CmdCard fades; the list returns with row 4 "client isolation" | = |
| «refuses» | refuses to pass frames | a chip leaves one guest phone toward another | = |
| «straight» | straight to another | it stops at LAP2 (neutral ✕) | = |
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
the gate → the ACL lines → the isolation bounce → the limits). Longest run with nothing new: ≤ 12 words.
Phone: HqAir `guest` phone geometry (CoreSW (270, 150), LAP2 (390, 330) with its cell, StaffPC2 at the right slot (450,
150) with AuthServer hidden, GuestPhone (420, 400)); the layer list y 470–640 (five rows at 34); in b5 the map shrinks to
y 80–420 and the CmdCard takes y 440–640.

### 15 · portal — The captive portal (`captive-portal`, new; MsgLadder, PhoneScreen, HqAir `guest` callback, LabStrip)
Set from frame 1: MsgLadder heads "GuestPhone" / "guest network" (desktop xs [170, 600], first row y 170, pitch 48; phone xs
[90, 450], first row y 180, pitch 54), the dock chip; PhoneScreen (a phone outline with a blank screen) on the right
(desktop x 700–900, y 110–420; phone x 190–350, y 500–650) at 35%.

b0 SAY: "Now the page you meet in hotels and airports before you're allowed online. That's a captive portal, and here's its sequence."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «hotels» | hotels and airports | PhoneScreen brightens with a page "Welcome · accept the terms" | = |
| «captive» | a captive portal | a title "Captive portal" (480, 110) | (270, 110) |
| «sequence» | its sequence | five dashed numbered row slots on the ladder (last word: whole) | = |

b1 SAY: "One: the phone joins the guest SSID, often open, with no password, and gets an IP address by DHCP. Two: until it's approved, the network blocks everything except DNS, DHCP and the portal itself."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «One» | one | row 1 phone → network "join Brightwater-Guest" | "join guest SSID" |
| «open» | often open | a small tag "often open" | = |
| «DHCP» | an address by DHCP | row 1's reply "address 10.61.30.21" | "10.61.30.21" |
| «Two» | two | a gate on the network's lifeline with "until approved:" | = |
| «everything» | blocks everything | a chip "news site" bounces off the gate (neutral ✕) | = |
| «portal» | except DNS, DHCP, the portal | the gate's tag "only DNS · DHCP · portal" (last words) | two lines |

b2 SAY: "Three: phones and laptops automatically try a known test web address when they join. The network intercepts that request and redirects it to the portal, so the phone pops up a login window."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Three» | three | row 2's slot brightens | = |
| «automatically» | automatically | a small gear glyph on PhoneScreen | = |
| «test» | a known test web address | row 2 phone → network "test web address (http)" | "test address" |
| «intercepts» | the network intercepts it | the arrow's head is caught at the gate with a small hook | = |
| «redirects» | redirects it | row 3 network → phone "go to the portal" | = |
| «window» | a login window | PhoneScreen pops the window "Brightwater-Guest · Accept the terms" (last words) | = |

b3 SAY: "Four: the guest accepts the terms, types a code from reception, or signs in. Five: the portal tells the network to let that device's MAC address through, usually for a set time."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Four» | four | row 4 phone → network "accept" | = |
| «code» | a code from reception | PhoneScreen shows a second option "code: ____" | = |
| «Five» | five | row 5 at the network's lifeline "allow this MAC" | = |
| «MAC» | that device's MAC | the gate's tag retypes "allowed: GuestPhone's MAC" | "allowed: this MAC" |
| «time» | for a set time | a timer glyph on the gate "set time" (last word: whole) | = |

b4 SAY: "Here's my question. Guests have joined an open SSID, behind this portal. Can someone sitting nearby read their traffic?"

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | the ladder dims to 40%; a "?" over PhoneScreen | = |
| «open» | an open SSID | a tag "open SSID · no password" | = |
| «nearby» | someone nearby | an amber what-if laptop beside PhoneScreen | = |
| «traffic» | their traffic | frames travel between PhoneScreen and an AP glyph (last word: whole) | = |
- Predict G2 (`predict: { id: 'g2-portal', … }`).

b5 SAY: "Yes, they can. The portal controls who gets in, not who can read the traffic. On an open SSID, frames travel over the air unencrypted. If you said yes, you've separated admission from encryption, and that's a classic exam trap."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Yes» | yes, they can | the what-if laptop reads the frames (red tag "readable": a real fault) | = |
| «gets» | who gets in | a tag "portal = who gets in" | = |
| «read» | not who can read | a tag "≠ who can read" (lock glyph with a neutral ✕) | = |
| «unencrypted» | frames unencrypted | the frames show plain text | = |
| «admission» | admission vs encryption | the "?" becomes a ✓ (praise) | = |
| «trap» | a classic exam trap | an amber tag "exam trap" (last word: whole) | = |

b6 SAY: "So pair the portal with Enhanced Open, where devices support it, or a simple passphrase shown in the waiting room."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Enhanced» | Enhanced Open | the frames scramble; tag "Enhanced Open (OWE)" | = |
| «passphrase» | or a simple passphrase | an alternative tag "or: a passphrase on the wall" | = |
| «room» | shown in the waiting room | a small sign glyph "Wi-Fi: …" (last word) | = |

b7 SAY: "One more limit. Portals only redirect plain web requests. If a browser goes straight to an HTTPS site, the network can't redirect it without a certificate warning, because it can't show that site's certificate. That's why devices rely on that automatic test address."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «limit» | one more limit | the café-free frame clears to the ladder (back to full) | = |
| «plain» | plain web requests | row 2's "http" tag glows ✓ | = |
| «HTTPS» | an HTTPS site | a ghost row "https://…" phone → network, caught at the gate | = |
| «warning» | a certificate warning | a warning triangle on PhoneScreen "certificate warning" | = |
| «certificate#2→cert7» | can't show that site's certificate | a certificate card with a neutral ✕ beside the gate | = |
| «rely» | rely on the test address | row 2 glows again (last words) | = |

b8 SAY: "So here's Brightwater-Guest at headquarters: VLAN thirty, client isolation on, the guest ACL, and a portal showing the clinic's terms, approving each device for four hours, at up to five megabits per second each. Enhanced Open where phones support it. Job three, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «headquarters» | Brightwater-Guest at headquarters | the ladder and PhoneScreen fade; the HqAir `guest` callback (left, x 40–480) with a summary card on the right (x 520–920, y 110–420) titled "Brightwater-Guest" | the map y 80–330; the card y 350–640 |
| «thirty» | VLAN thirty | card line "VLAN 30 · 10.61.30.0/24" | = |
| «isolation» | client isolation | "client isolation: on" | = |
| «ACL» | the guest ACL | "ACL: internal ranges blocked" | = |
| «terms» | the clinic's terms | "portal: terms of use" | = |
| «hours» | four hours | "4 hours per device" | = |
| «megabits» | five megabits each | "5 Mbps per device" | = |
| «Enhanced» | Enhanced Open | "Enhanced Open where supported" | = |
| «done» | job three, done | the dock chip retypes "✓ 3 · guest network" (sfx chime on `done8`) | = |

b9 SAY: "In Lab thirty-four you'll build the network, the VLAN and the ACL, and watch the guest phone lose its way to StaffPC2. Packet Tracer doesn't model captive portals, so the portal is a plan you write down."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-four» | Lab thirty-four | LabStrip "Lab 34 · Brightwater-Guest, VLAN 30, GUEST-IN" in the band | band y 576 |
| «VLAN» | the VLAN and the ACL | the summary card's VLAN and ACL lines glow | = |
| «watch» | watch the guest phone | GuestPhone glows | = |
| «StaffPC2» | lose its way to StaffPC2 | on the map a ping GuestPhone → StaffPC2 stops at the gate (neutral ✕) | = |
| «portals» | PT doesn't model portals | the LabStrip's sub "portal: a written plan" | = |
| «down» | a plan you write down | the summary card's "portal" line gets a small paper glyph (last word) | = |

b10 SAY: "On the exam: a guest network is a separate SSID and VLAN, an ACL that blocks internal ranges, and client isolation. A captive portal decides who gets in. It doesn't encrypt anything."
- PIN (exam, narrated static card). Phone: the player's pin width.

Motion: one main mover per beat (the page → each numbered row → the question → the readable frames → OWE → the HTTPS
row → the summary card → the lab strip). Longest run with nothing new: ≤ 12 words.
Phone: MsgLadder phone geometry (rows y 180 / 234 / 288 / 342 / 396, labels ≤ 16 characters), PhoneScreen y 500–650 under
the ladder (the gate tags at x 300–516 between rows), the summary card y 350–640 in b8.

### 16 · autonomous — Access points that stand alone (`ap-autonomous`, new; `ApCell`, ConfigCard, ApGrid30, DockChip)
Set from frame 1: ExamAP and WaitingAP (Part 1's `ApCell`, named, cells at 35%) on the left half (desktop (180, 260) /
(400, 260); phone (150, 220) / (390, 220)) with their SW1 uplinks; the right half empty; the top lane free.

b0 SAY: "Last, job four: how all those access points are managed. An autonomous access point is complete on its own. It holds its own configuration, its SSIDs, security, channel and power, and it makes its own decisions."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «job» | job four | DockChip "4 · A dozen APs" | = |
| «autonomous» | an autonomous AP | ExamAP glows; a tag "autonomous" under it | = |
| «configuration» | its own configuration | a ConfigCard beside ExamAP (desktop x 600–900, y 120–330; phone y 330–520) titled "ExamAP's own config" | = |
| «SSIDs» | SSIDs | card row "SSID: Brightwater-Staff" | = |
| «security» | security | "security: WPA2-PSK" | = |
| «channel» | channel | "channel: 1" | = |
| «power» | power | "power: set by hand" | = |
| «decisions» | its own decisions | the card glows (last words) | = |

b1 SAY: "You configure it through its own web page or command line. That's ideal for a home, or a small office with one or two access points, like the two you set up by hand in Lab thirty-two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «web» | its own web page | a browser glyph points at ExamAP | = |
| «command» | or command line | a prompt glyph beside it | = |
| «ideal» | ideal for a home | a ✓ tag "1 or 2 APs: ideal" | = |
| «office» | or a small office | the tag glows | = |
| «two#2→two1» | like the two | WaitingAP gets its own smaller ConfigCard outline ("WaitingAP's own config", channel 6) stacked behind | = |
| «thirty-two» | Lab thirty-two | a tag "Lab 32: each set up by hand" (last words) | = |

b2 SAY: "Now picture thirty. Change the passphrase, and you log into thirty separate devices. And each access point picks its channel without knowing what its neighbors chose."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty» | picture thirty | the two APs and cards fade; ApGrid30 draws (6 × 5 small AP icons, desktop x 300–900, y 110–420; phone 5 × 6, x 60–480, y 110–470), 0.6 s | = |
| «passphrase» | change the passphrase | a key chip at the grid's left | = |
| «log» | log into thirty devices | a cursor visits the APs one by one with a counter "1 … 30" (1.5 s) | = |
| «channel» | picks its own channel | channel numbers type onto the APs ("1", "6", "6", "11", "1" …) | = |
| «neighbors» | without knowing its neighbors | two neighboring APs with the same "6" flash amber, tag "same channel" (last word: whole) | = |

b3 SAY: "To be fair, autonomous access points aren't wrong. Lab thirty-two's own debrief puts it well: every setting lived on each access point separately, which is fine for three access points and painful for thirty. Headquarters is heading for a dozen, so Dana wants a controller."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «fair» | to be fair | the grid's amber clash fades | = |
| «debrief» | Lab 32's debrief | a quote card in the band "Lab 32 debrief" (x 120–840, y 456–512) | band y 560–640 |
| «separately» | each setting on each AP | the card types "every setting on each AP" | = |
| «three» | fine for three | the grid dims all but three APs ✓ "3: fine" | = |
| «thirty→thirty3» | painful for thirty | all thirty light amber "30: painful" | = |
| «dozen» | headquarters: a dozen | twelve of the thirty stay lit with a tag "headquarters: a dozen" | = |
| «controller» | Dana wants a controller | the dock chip pulses (last word: whole) | = |

Motion: one main mover per beat (the config card's rows → the second card → the grid and the visiting cursor → the
three / thirty / dozen counts). Longest
run with nothing new: ≤ 12 words.
Phone: the APs on top (y 220), ConfigCard y 330–520 (rows ≤ 26 characters); ApGrid30 5 columns × 6 rows (icons 44 units,
channel numbers 19 under each).

### 17 · lightweight — Split MAC (`ap-split`, new; SplitCard, ChainStore)
Set from frame 1: SplitCard: an AP icon (`ApCell`, "lightweight AP") left (desktop (220, 220); phone (130, 200)) and a
controller box (Dev `server` styled "WLC") right (desktop (740, 220); phone (410, 200)), a dashed line between; the duty
lists under each empty; the dock chip.

b0 SAY: "Lightweight access points split the work with a wireless LAN controller, a WLC. The access point keeps the time-critical radio work: sending beacons, and encrypting and acknowledging frames. The controller does the thinking."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Lightweight» | lightweight APs | the AP's label "lightweight AP" types | = |
| «controller» | a wireless LAN controller | the controller's label "wireless LAN controller (WLC)" | two lines |
| «radio» | the radio work | the AP's list title "radio work" (220, 300) | (130, 290) |
| «beacons» | sending beacons | row "send beacons" | = |
| «encrypting» | encrypting | row "encrypt frames" | = |
| «acknowledging» | acknowledging frames | row "acknowledge frames" | = |
| «thinking» | the controller thinks | the controller's list title "the thinking" (740, 300) (last word) | (410, 290) |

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
| «owner» | corner shop owner | a small ghost corner shop at the left edge relabels "= autonomous AP" | the tag under the street (24, 470) |
| «staff» | branch staff | the branch tills relabel "= lightweight AP · radio" | (24, 500) |
| «radio» | doing the radio work | the tills glow | = |
| «controller» | head office = controller | head office relabels "= WLC" | = |
| «pushes» | the configuration it pushes | the arrows relabel "= configuration, pushed" (last word) | = |

b4 SAY: "And where it breaks. A branch can keep trading if head office closes for the day. But in the usual mode, called local mode, which you'll see in a minute, a lightweight access point stops serving clients when it loses its controller. That's why controllers usually come in pairs."
- The chapter's "where it breaks" row, said and drawn (the 1.4 lesson: analogies as pictures, mapped, with their limit).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «breaks» | where it breaks | an amber tag "where it breaks" | = |
| «trading» | a branch keeps trading | head office dims (closed); the branches stay lit ✓ | = |
| «day» | closed for the day | a "closed" sign on head office | = |
| «local» | local mode | the street fades; SplitCard returns, a tag "local mode" on the AP | = |
| «minute» | you'll see it in a minute | a small tag "next scenes" by "local mode" | omitted |
| «serving» | stops serving clients | the AP's client icons dim | = |
| «loses» | loses its controller | the controller goes dark; the AP's clients drop (red: a real fault) | = |
| «pairs» | controllers in pairs | a second controller box appears beside the first, tag "a pair" (last word: whole) | = |

Motion: one main mover per beat (the two duty lists → the divider → the shops → the mapping tags → the dark controller and
its pair). Longest run with nothing new: ≤ 12 words.
Phone: SplitCard's two columns at x 130 / 410 (lists ≤ 18 characters a row, rows at a 26 pitch from y 290); ChainStore's
street at y 380 with head office at (270, 160); mapping tags in the lower band (x 24, y 470–560).

### 18 · join — How a lightweight access point joins (`ap-join`, new; HqAir `join`, np-1-7 StepList, LabStrip)
Set from frame 1: HqAir in its `join` layout: CoreSW (named), WLC1 on Gi0/1 (named, "10.61.60.2" not yet), LAP1 on Fa0/5 and
LAP2 on Fa0/6 (icons at 35%, no cells yet); the step list "How a lightweight AP joins" with five empty slots (desktop
x 600–920 on the right, the map in x 40–560; phone: the list y 470–640, the map y 80–440); the dock chip.

b0 SAY: "So how does a lightweight access point join? Take LAP1 at headquarters, plugged into CoreSW's port five, which also powers it, over PoE. Step one: it boots, and gets an IP address by DHCP, in the access points' own VLAN, VLAN sixty. Out of the box, it has no useful configuration of its own."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «LAP1» | take LAP1 | LAP1 to full, named "LAP1" | = |
| «five» | CoreSW's port five | the port tag "Fa0/5" on its link | = |
| «PoE» | over PoE | a small power bolt runs down the link (0.6 s) | = |
| «one» | step one | list row 1 "DHCP: an address" | = |
| «DHCP» | gets an address by DHCP | an address chip "10.61.60.21" from CoreSW to LAP1 (0.8 s) | "…60.21" |
| «sixty» | VLAN sixty | a dashed hull "VLAN 60" around CoreSW's AP ports, LAP1 and WLC1's link | = |
| «configuration» | no configuration of its own | an empty config card on LAP1 "(empty)" (last words: whole) | = |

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
| «numbered» | an extra numbered setting | a DHCP offer card in the band (desktop x 120–840, y 450–516): "address 10.61.60.21" and three empty option rows | card y 470–640 over the list (the list fades) |
| «three» | option 3 | "option 3 · default gateway" | = |
| «six» | option 6 | "option 6 · DNS" | = |
| «forty-three» | option 43 | "option 43 · vendor-specific" | = |
| «address#2→ctrladdr» | the controller's address | option 43's value "→ controller's address" glows (last word) | = |

b3 SAY: "At headquarters, LAP1 and WLC1 share VLAN sixty, so a broadcast finds it, which is exactly what you'll watch in Lab thirty-three."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «share» | they share VLAN 60 | the offer card fades; the list returns; the VLAN 60 hull glows; WLC1's address "10.61.60.2" types | = |
| «broadcast» | a broadcast finds it | ripples from LAP1 reach WLC1, which answers with a ✓ chip "here: 10.61.60.2" | = |
| «thirty-three» | Lab thirty-three | LabStrip "Lab 33 · LAP1 and LAP2 find WLC1 by broadcast" (last words) | band y 576 (the list folds to its title) |

b4 SAY: "Step three: it builds a CAPWAP tunnel to the controller. UDP fifty-two forty-six carries control messages, and UDP fifty-two forty-seven carries data. Control first, then data: forty-six, forty-seven."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «three» | step three | the LabStrip fades; list row 3 "CAPWAP tunnel" | = |
| «CAPWAP» | a CAPWAP tunnel | a tube draws LAP1 → CoreSW → WLC1 (1.0 s), labelled "CAPWAP" | = |
| «forty-six» | UDP 5246, control | the tube's first lane "UDP 5246 · control" | = |
| «forty-seven» | UDP 5247, data | the second lane "UDP 5247 · data" | = |
| «Control#2→ctl4» | control first, then data | an aid tag "control 46 → data 47" (480, 470) (the band) | (270, 600) |
| «forty-seven#2→fortyseven4k2» | forty-six, forty-seven | the aid tag glows (last word) | = |

b5 SAY: "Step four: the controller downloads its configuration: the SSIDs, the security, and which VLAN each SSID maps to. It may update the access point's software too."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «four» | step four | list row 4 "download config" | = |
| «downloads» | downloads its configuration | the aid tag fades; config chips travel WLC1 → tube → LAP1 (0.8 s each) | = |
| «SSIDs» | the SSIDs | chip "SSID: Brightwater-Staff" lands in LAP1's empty card | = |
| «security» | the security | chip "WPA2 · AES" | = |
| «maps» | which VLAN it maps to | chip "→ VLAN 10" | = |
| «software» | its software | a small "software" chip with a circular arrow (last words) | = |

b6 SAY: "Step five: it keeps managing it. It chooses channels and power across all the access points, coordinates roaming, and spots rogue access points, plugged in without permission, and evil twins nearby that copy the clinic's SSID to lure clients. Those two are chapter four point two's."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «five» | step five | list row 5 "keep managing"; LAP2 joins with its own tube (0.6 s) and both cells draw | = |
| «channels» | chooses channels | channel tags type "ch 1" on LAP1, "ch 6" on LAP2 | = |
| «power» | and power | small power bars under both | = |
| «roaming» | coordinates roaming | StaffLaptop slides from LAP1's cell to LAP2's | = |
| «rogue» | rogue access points | an amber AP icon on a spare CoreSW port with a flag "rogue" | = |
| «twins» | evil twins | an amber AP outside the map's edge with "Brightwater-Staff" and a flag "evil twin" | = |
| «lure» | to lure clients | a dashed line from a client toward the evil twin (amber) | = |
| «four» | chapter 4.2 | a tag "ch 4.2" by the two flags (last words) | = |

b7 SAY: "And this is the payoff. Set up one network on the controller, and every joined access point broadcasts it. Change the passphrase once, and both access points pick it up."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «payoff» | the payoff | the amber APs and flags fade; WLC1 glows | = |
| «one» | one network | a WLAN card on WLC1 "Brightwater-Staff" | = |
| «every» | every joined AP broadcasts it | the SSID tag types on both LAPs at once | = |
| «once» | change it once | a passphrase chip on WLC1 retypes "new passphrase" | = |
| «both» | both pick it up | the change runs down both tubes; both LAPs tick ✓ (last words; sfx chime on `both7`); StaffLaptop appears in LAP1's cell for b8 | = |

b8 SAY: "But notice what didn't change. When a passphrase leaks and you change it on WLC1, every staff laptop still needs the new one typed in by hand, as you'll do with StaffLaptop in Lab thirty-three. A controller fixes the access point side, not PSK's cost. Lab thirty-four's logins fix that."
- Lab 33 step 5 ("A passphrase leaked… Then update the passphrase on StaffLaptop"): the second angle on PSK, placed after
  controllers are taught (the 1.6 lesson: a fix that stops short of the claim is said out loud).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «notice» | what didn't change | StaffLaptop (in LAP1's cell) glows | = |
| «leaks» | a passphrase leaks | an amber "leaked" tag on the old passphrase chip by WLC1 | = |
| «laptop» | every staff laptop | StaffLaptop's link drops (amber dashed) | = |
| «hand» | typed in by hand | an "update by hand" tag on StaffLaptop | = |
| «thirty-three» | Lab thirty-three | LabStrip "Lab 33 step 5 · one change on WLC1, laptops by hand" | band y 576 |
| «side» | the access point side | the two LAPs' ✓ glow | = |
| «cost» | not PSK's cost | an amber tag "PSK: every laptop, by hand" | = |
| «thirty-four's→l34fix» | Lab 34's logins fix it | the tag adds "→ Lab 34: logins" (last words) | = |

Motion: one main mover per beat (the DHCP address → the three ways → the option card → the broadcast answer → the tunnel →
the config chips → LAP2 and the managing → the one change → the laptop that still needs it). Longest run with nothing new: ≤ 12 words.
Phone: HqAir `join` phone geometry (CoreSW (270, 150), WLC1 (90, 150), LAP1 (150, 330), LAP2 (390, 330)); the step list
y 470–640 (rows at 34), folding to its title when a card or LabStrip takes the band; tube labels on two lines ("UDP 5246" /
"control") beside the WLC1 – CoreSW span.

### 19 · local — Where the data goes (`ap-local`, new; HqAir `local` + `branch`, LabStrip)
Set from frame 1: HqAir in its `local` layout: CoreSW, WLC1 on Gi0/1, LAP1 and LAP2 with cells and tubes, StaffLaptop in
LAP1's cell, StaffPC2 at the right slot on Fa0/1 ("10.61.10.10"); the dock chip.

b0 SAY: "Here's my question. StaffLaptop, connected through LAP1, pings StaffPC2, a few meters away on the same switch. Where does the ping go after it reaches the access point? Most people say straight across CoreSW."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «question» | my question | a "?" pill in the top lane | = |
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
| «thinking» | thinking like the controller | the "?" pill becomes ✓ (praise) (last words) | = |

b2 SAY: "That central path makes VLAN mapping and roaming simple: every access point's traffic appears in one place. It's also why the controller's switch port is a trunk. It carries VLAN sixty untagged, as the native VLAN, for the tunnels, and VLAN ten tagged, for staff traffic."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «central» | the central path | WLC1 glows, tag "one place" | = |
| «roaming» | roaming is simple | StaffLaptop roams to LAP2's cell; its traffic still arrives at WLC1 | = |
| «place» | one place | WLC1's "one place" tag glows | = |
| «port» | the controller's switch port | CoreSW's Gi0/1 port glows | = |
| «trunk» | the controller's port is a trunk | the Gi0/1 link tag "Gi0/1 · trunk" | = |
| «untagged» | VLAN 60 untagged, native | a link label "VLAN 60 · native (untagged)" | "60 native" |
| «tunnels» | for the tunnels | the tubes glow | = |
| «tagged→tagged2» | VLAN 10 tagged | a second label "VLAN 10 · tagged" (last words) | "10 tagged" |
Also on the words: «staff» the VLAN 10 label glows.

b3 SAY: "Lab thirty-three's first step builds that trunk. And earlier, I drew the guest phone's traffic going straight from the access point to CoreSW. At headquarters it takes this same detour through WLC1, and leaves on VLAN thirty. The guest ACL still stops it at the VLAN thirty gateway."
- The guest scene drew AP → CoreSW before controllers were taught; this beat corrects the picture out loud (the 2.1 lesson:
  the picture must not lag the narration, and a simplification is named when it's lifted).

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-three's→l33first» | Lab 33's first step | LabStrip "Lab 33 step 1 · Gi0/1: native 60, VLANs 10 + 60" | band y 576 |
| «earlier» | earlier I drew | the LabStrip fades; a ghost of the guest scene's straight path LAP2 → CoreSW (dashed) | = |
| «straight» | straight to CoreSW | the ghost path glows | = |
| «headquarters» | at headquarters | the ghost fades | = |
| «detour» | this same detour | GuestPhone in LAP2's cell; a chip rides LAP2's tube to WLC1 (1.0 s) | = |
| «thirty» | leaves on VLAN 30 | the chip, tagged "VLAN 30", runs WLC1 → CoreSW | = |
| «stops» | the ACL still stops it | the chip stops at the "GUEST-IN" gate on CoreSW (neutral ✕) | = |
| «gateway» | at the VLAN 30 gateway | the gate glows (last word) | = |

b4 SAY: "Now a branch office, with lightweight access points and a controller back at headquarters. In local mode, every frame crosses the WAN link and back, even to reach a printer down the hall. That wastes the link."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «branch» | a branch office | HqAir shrinks into a box "Headquarters" (desktop x 40–360, y 120–420; phone y 80–260); a "branch office" box draws (desktop x 560–920; phone y 360–600) with an AP, a switch and a printer | = |
| «controller» | a controller at headquarters | WLC1 glows inside the headquarters box | = |
| «WAN» | the WAN link | a long link between the boxes "WAN link" | = |
| «printer» | to reach a printer | a frame chip runs AP → WAN → WLC1 → WAN → printer (1.6 s) | = |
| «wastes» | wastes the link | the WAN link turns amber "busy" (last word: whole) | = |

b5 SAY: "So access points there can run in FlexConnect mode, also called local switching. The controller still manages them, but client traffic goes straight onto the local switch."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «FlexConnect» | FlexConnect | the branch AP's tag "FlexConnect" | = |
| «switching» | local switching | sub "(local switching)" | = |
| «manages» | the controller still manages them | a thin dashed line AP ↔ WLC1 "management" across the WAN | = |
| «straight» | straight onto the local switch | a frame chip AP → switch → printer (0.6 s) ✓; the WAN link back to normal (last words) | = |

b6 SAY: "And a third model: cloud-managed access points. The controller's job moves to a vendor's cloud dashboard. The access points forward traffic locally, and only management goes to the cloud. Exam questions on this mostly ask about the first two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «cloud-managed→cloudmanaged6» | cloud-managed APs | a cloud with a dashboard glyph above the branch box (740, 90) | (270, 320) |
| «dashboard» | a vendor's dashboard | the dashboard's label "vendor's cloud dashboard" | = |
| «locally» | forward traffic locally | the local frame chip runs again ✓ | = |
| «management» | only management goes to the cloud | a dashed "management" line AP ↔ cloud | = |
| «Exam» | exam questions | a tag "exam:" | = |
| «two» | the first two | the tag completes "exam: autonomous vs lightweight" (last words) | = |

Motion: one main mover per beat (the ping stopping → the tunnel trip → the roam + trunk labels → the guest detour → the
WAN round trip → the local shortcut → the cloud). Longest run with nothing new: ≤ 12 words.
Phone: HqAir `local` phone geometry (as `join` + StaffLaptop (120, 400), StaffPC2 at the right slot (450, 150)); in b4–b6
the headquarters box y 80–260 and the branch box y 360–600, the WAN link vertical between them.

### 20 · ap-compare — Autonomous vs lightweight (`ap-compare`, new; VsRows)
Set from frame 1: VsRows with heads "Autonomous" / "Lightweight" and six empty row slots (desktop rows from y 160 at a 50
pitch; phone six stacked cards from y 96 at an 86 pitch, each two lines + title); the dock chip.

b0 SAY: "Side by side. Configuration: on each access point, against once, on the controller. Needs: nothing else, against a controller, which can be hardware, virtual, or in the cloud."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Side» | side by side | the heads glow | = |
| «Configuration» | configuration | row 1 label | card 1 |
| «each» | on each AP | Autonomous cell "on each AP" | "Auto: on each AP" |
| «once» | once, on the controller | Lightweight cell "once, on the controller" | "Light: once, on the WLC" |
| «Needs» | needs | row 2 label | card 2 |
| «else» | nothing else | Autonomous cell "nothing else" | = |
| «hardware» | hardware, virtual, cloud | Lightweight cell "a controller: hardware, virtual, cloud" (two lines) | = |

b1 SAY: "Channel and power planning: manual, per access point, against automatic across all of them. Roaming: each autonomous access point acts alone, and the client simply rejoins. With a controller it's faster, because the controller already holds the client's login and keys, so the new access point doesn't repeat the full login."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Channel» | channel and power | row 3 label "Channels + power" | card 3 |
| «manual» | manual, per AP | Autonomous "manual, per AP" | = |
| «automatic» | automatic across all | Lightweight "automatic, across all" | = |
| «Roaming» | roaming | row 4 label | card 4 |
| «rejoins» | the client rejoins | Autonomous "each AP alone; client rejoins" | = |
| «faster» | faster with a controller | Lightweight "coordinated, faster" | = |
| «keys» | already holds login and keys | its sub "WLC holds the login + keys" | = |
| «repeat» | no full login again | the cell glows (last words) | = |

b2 SAY: "Typical site: a home or small office, against a campus, a hospital or a school. And the exam clues: configure each access point individually, against central management, a controller, CAPWAP, or LWAP."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Typical» | typical site | row 5 label | card 5 |
| «office» | home or small office | Autonomous "home, small office" | = |
| «school» | campus, hospital, school | Lightweight "campus, hospital, school" | = |
| «clues» | the exam clues | row 6 label "Exam clue" | card 6 |
| «individually» | configure each individually | Autonomous "\"each AP individually\"" | = |
| «LWAP» | central management, controller, CAPWAP, LWAP | Lightweight "\"controller\" · \"CAPWAP\" · \"LWAP\"" (last word: whole) | two lines |
Also on the words: «central» the Lightweight clue cell starts typing "\"central management\"" (two lines on desktop).

b3 SAY: "So a small office with one access point and no IT staff? An autonomous access point, set up through its web page. A dozen access points at headquarters? A controller with lightweight access points. Job four, done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «small» | a small office | the Autonomous column glows | the cards fold to one line each |
| «autonomous» | an autonomous AP | a ✓ tag "1 AP, no IT → autonomous" (band) | band y 560 |
| «dozen» | a dozen APs | the Lightweight column glows | = |
| «controller» | a controller | a ✓ tag "a dozen → controller + LAPs" | band y 600 |
| «done» | job four, done | the dock chip retypes "✓ 4 · controller" (sfx chime on `done3`) | = |

b4 SAY: "On the exam: lightweight access points get their configuration from a controller over CAPWAP, UDP fifty-two forty-six for control and fifty-two forty-seven for data. Local mode tunnels client traffic to the controller. FlexConnect switches it locally at a branch."
- PIN (exam, narrated static card). Phone: the player's pin width.

Motion: one row or cell per cue. Longest run with nothing new: ≤ 12 words.
Phone: six stacked cards (title + "Auto: …" + "Light: …", ≤ 38 characters a line); in b3 the cards fold to their titles and
the two ✓ tags take the band.

### 21 · design — Designing for a site (`wifi-design`, new; DesignRail, VsRows `need`, OptionCards)
Set from frame 1: DesignRail's nine dashed chips in two rows (desktop row 1 y 100 "last class" six chips x 60–700, row 2
y 146 "today" three chips; phone three rows of three, y 96 / 134 / 172), no text yet; the centre empty. No dock chip.

b0 SAY: "Last page: putting it together. A scenario question gives you a site and asks for a choice. Work through it in the chapter's order: band, channels and width, the rules, names, layout, antennas, then security, guests, and management."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «together» | putting it together | the rail's frame glows | = |
| «site» | a site | a site card in the centre "a site → a choice" (480, 300) | (270, 320) |
| «order» | the chapter's order | the site card moves under the rail; the rail's chips brighten to 35% | = |
| «band» | band | chip 1 "band" | = |
| «channels» | channels and width | chip 2 "channels" | = |
| «rules» | the rules | chip 3 "rules" | = |
| «names» | names | chip 4 "names" | = |
| «layout» | layout | chip 5 "layout" | = |
| «antennas» | antennas | chip 6 "antennas"; row 1's tag "last class" | = |
| «security» | security | chip 7 "security" | = |
| «guests» | guests | chip 8 "guests" | = |
| «management» | management | chip 9 "management"; row 2's tag "today" (last word) | = |

b1 SAY: "Try it on the chapter's own drill. A school has forty access points. Staff passwords change every term, The IT team wants to remove a departing teacher's Wi-Fi access, and touch nobody else's devices."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «drill» | the chapter's drill | the site card retypes "School" (480, 260) | (270, 260) |
| «forty» | forty APs | line "40 APs" | = |
| «term» | passwords change every term | line "passwords change each term" | = |
| «teacher's→teachers1» | remove one teacher | line "remove one teacher's access" | = |
| «nobody» | touch nobody else's | line "no one else touched" (last words) | = |

b2 SAY: "Forty access points is a management question, and that points to lightweight access points with a controller. Removing one person is a login question, and that points to Enterprise, with RADIUS. And WPA3 is the protection on top. So: lightweight access points, with WPA3-Enterprise and RADIUS."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «management» | a management question | chip 9 glows; an arrow from "40 APs" | = |
| «lightweight» | lightweight + controller | the arrow's tag types "→ lightweight + controller" | = |
| «Removing» | removing one person | "remove one teacher" glows | = |
| «login» | a login question | chip 7 glows; an arrow from "remove one teacher" | = |
| «Enterprise» | Enterprise | the arrow's tag "→ Enterprise + RADIUS" | = |
| «protection» | WPA3 on top | a tag "→ WPA3" | = |
| «So» | so | an answer card "Lightweight APs · WPA3-Enterprise · RADIUS" ✓ (480, 420) | two lines (270, 440 / 466) |
| «RADIUS#2→radius2k2» | and RADIUS | the answer card glows (last word) | = |

b3 SAY: "And the wrong answers are wrong for reasons you know now. Autonomous with WPA2-Personal means forty separate configurations and one shared passphrase. A hidden SSID adds no security. And an open SSID with a portal suits guests, not staff."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «wrong» | the wrong answers | three OptionCards in the band (desktop x 60–920, y 456–512, three cards) | three rows y 500 / 546 / 592 |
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
| «portal» | a captive portal | "captive portal" (last words) | = |

Motion: one main mover per beat (the nine chips → the school's lines → the arrows to the answer → the struck options → the
need table). Longest run with nothing new: ≤ 12 words.
Phone: DesignRail as three rows of three chips (≤ 10 characters each) at y 96–172; the site card y 220–420; OptionCards as
three rows; the need table as four stacked cards (title "Need" line + "→ choice" line).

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
| «CAPWAP» | each AP vs a controller | card 3's sub "each AP vs a controller (CAPWAP)" (last word) | = |

b2 SAY: "And from last class: band steering against roaming. Band steering chooses a band on one access point. Roaming is moving from one access point to another on the same ESSID, as your laptop did in Lab thirty-two."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «steering» | band steering | card 4's a "Band steering" | = |
| «roaming» | vs roaming | card 4's b "Roaming" | = |
| «band#3→bandk3» | a band on one AP | card 4's sub "a band on one AP" | = |
| «moving» | moving AP to AP | an arrow glyph on card 4 | = |
| «ESSID» | AP to AP, same ESSID | the sub continues "vs AP to AP, same ESSID" | sub two lines |
| «thirty-two» | Lab thirty-two | card 4 glows (last words) | = |

b3 SAY: "Two more from last class, in a line each. The SSID is the name, and a BSSID is one access point radio. And overlapping channels are worse than sharing one channel."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Two» | two more | (phone: `page` turns to [4, 6)) | cards 5–6 |
| «SSID» | SSID | card 5's a "SSID" | = |
| «BSSID» | vs BSSID | card 5's b "BSSID"; sub "the name vs one AP radio" | = |
| «overlapping» | overlapping channels | card 6's a "Overlapping channels" | = |
| «sharing» | vs sharing one | card 6's b "One shared channel"; sub "overlap is worse" (last words) | = |

Motion: one card's line per cue. Longest run with nothing new: ≤ 12 words.
Phone: LookAlikes `cards` phone layout (cards 492 × 96, four at once; subs ≤ 40 characters, else two lines inside the
card); the page turn on b3 «Two».

### 23 · final — Dana's whiteboard, done (`wifi-final`, new; Board21B WB_DECK_23B)
Set from frame 1: Board21B with all four cards solid (subs as at the end of the open), no answers yet.

b0 SAY: "Here's Dana's whiteboard again, with every answer. The vet who left: eight oh two dot one X, so one disabled account locks out one person. New tablets and an old card reader: transition mode for now, WPA3 only later."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «whiteboard» | the whiteboard | the board glows | = |
| «vet» | the vet who left | card 1's subs fade to 40% and its answer types "802.1X: disable" | = |
| «disabled» | one disabled account | answer line 2 "one account"; ✓ | = |
| «tablets» | new tablets | card 2's subs fade to 40% | = |
| «transition» | transition mode for now | answer "transition mode" | = |
| «later» | WPA3 only later | answer line 2 "now, WPA3 later"; ✓ (last word) | = |

b1 SAY: "The waiting room: a guest SSID on its own VLAN, an ACL, and a captive portal. And a dozen access points: lightweight ones, run by a controller."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «waiting» | the waiting room | card 3's subs fade to 40% | = |
| «ACL» | a VLAN and an ACL | answer "guest VLAN + ACL" | = |
| «portal» | a captive portal | answer line 2 "+ captive portal"; ✓ | = |
| «dozen» | a dozen APs | card 4's answer "controller +" / "lightweight APs"; ✓ | = |
| «controller» | run by a controller | the board glows (last word) | = |

b2 SAY: "Four jobs, and one idea under all of them: protect the frames, know who's logging in, keep visitors apart, and manage the access points from one place."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «idea» | one idea | the four ✓ pulse together | = |
| «frames» | protect the frames | card 2 glows | = |
| «logging» | know who's logging in | card 1 glows | = |
| «apart» | keep visitors apart | card 3 glows | = |
| «place» | manage from one place | card 4 glows (last word: whole) | = |

Motion: one card per cue. Longest run with nothing new: ≤ 12 words.
Phone: WB21_PHONE (cards 234 × 204, answers on their own lines at card y 132 / 158, each ≤ 19 characters).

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
rowCues ['p', 'l33', 'l34', 'quiz', 'next']; previewRows: true; pagesDesc [['Evening 1 · p8, 11', 'p'], ['Evening 2 · p9,
10', 'nine2'], ['Evening 3 · p12', 'twelve3']] (desktop one line ≈ 52 characters; phone wraps at 40: "Evening 1 · p8, 11 ·
Evening 2 · p9, 10 ·" / "Evening 3 · p12"); labLabel { 'ch2-3-logins-and-guests': 'Lab 34: Logins for Staff' }; lineCues { l33:
{ desc: 'd33', opens: 'o33' }, l34: { desc: 'd34', opens: 'o34' }, next: { desc: 'physical4' } }; labDesc (this scene's own,
≤ 30 characters): { 'ch2-3-controller-takes-over': 'Evening 1 · controller + LAPs', 'ch2-3-logins-and-guests': 'Evening 2 · logins + guests' };
rowDesc { l33: { d: 'Evening 1 · controller + LAPs · saves brightwater-2-3-wlc.pkt' }, l34: { d: 'Evening 2 · logins + guests ·
saves brightwater-2-3-secure.pkt' }, quiz: { d: 'Evening 3 · on the chapter\'s last page', p: ['Evening 3 · last page of the
chapter', '80% finishes the chapter'] }, next: { d: 'Physical Installations', p: 'Physical installations' } }; sub { d: 'Before
the next chapter · about 3 hours, 3 evenings', p: 'About 3 hours · 3 evenings' }, subCue 'evenings0'; footNote { d: 'Keep
brightwater-2-3-secure.pkt: chapter 2.4\'s Lab 35 opens it', p: ['Lab 33 saves brightwater-2-3-wlc.pkt', 'Keep
brightwater-2-3-secure.pkt:', 'chapter 2.4\'s Lab 35 opens it'], cue: 'keep', pCues: ['wlc1', 'keep', 'keep'], glowCue: 'opens4' }
(2.2's `pCues`, already built); rowPulse { encryption0: 'p', pings1: 'l33', wlc1: 'l33', vet2: 'l34', guests2: 'l34',
twelve3: 'p', eighty3: 'quiz', done3: 'quiz', there4: 'next' }. Five rows: desktop rh 72 (y 116–476) + footNote y 500;
phone 5 × 80 (y 118–518) + footNote y 552 / 578 / 604.
Evenings (lab-number order; each reading on the evening of the lab that uses it, the 1.8 rule; reading minutes = the page's
words ÷ the chapter's 6,944 × 95): evening 1 = pages 8 and 11 (691 + 650 words ≈ 18 min: Lab 33 configures WPA2 + AES and a
controller) + Lab 33 (60) ≈ 78 min; evening 2 = pages 9 and 10 (651 + 505 ≈ 16 min: Lab 34's logins and guests) + Lab 34
(60) ≈ 76 min; evening 3 = page 12 (554 ≈ 8 min) + the quiz (≈ 20) ≈ 28 min; total ≈ 182 min = "about three hours" (checks.py).

b0 SAY: "That's today's class. Your homework is about three hours, so spread it over three evenings. Evening one: read pages eight and eleven, on encryption and access point types."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows' frame (all at 35%) | = |
| «homework→homework0» | the homework | the header sub pulses | = |
| «evenings→evenings0» | three evenings | the sub "about 3 hours, 3 evenings" | "About 3 hours · 3 evenings" |
| «eight→p» | pages eight and eleven | the pages row lights, "Evening 1 · p8, 11" | = |
| «encryption→encryption0» | on encryption | the pages row pulses (rowPulse) | = |
| «types» | AP types | the pages row glows (last word: pulse only) | = |

b1 SAY: "Then Lab thirty-three, A Controller Takes Over, about sixty minutes, the same evening. It opens the core switch file you saved in chapter two point two's Lab thirty-one, not your Lab thirty-two file, and saves brightwater two three WLC. You'll add VLAN sixty, the controller and two lightweight access points, then follow a laptop's pings through the CAPWAP tunnel."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «thirty-three→l33» | Lab thirty-three | the Lab 33 row | = |
| «sixty→d33» | about sixty minutes | "~60 min · Evening 1 · controller + LAPs · saves brightwater-2-3-wlc.pkt" | "~60 min · Evening 1 · controller + LAPs" |
| «opens→o33» | opens the core file | "opens brightwater-2-2-core.pkt" | = |
| «saved→saved1» | the file you saved | the row pulses | = |
| «thirty-one→thirtyone1» | from 2.2's Lab 31 | the row pulses | = |
| «thirty-two→thirtytwo1» | not your Lab 32 file | a small tag "not Lab 32's file" on the row's right (desktop) | the row pulses |
| «WLC→wlc1» | saves brightwater 2-3 WLC | the row's "saves …wlc.pkt" glows | the footNote's FIRST phone line "Lab 33 saves brightwater-2-3-wlc.pkt" types (`pCues`) |
| «pings→pings1» | follow the pings | the row glows | = |
Also on the words: «sixty#2→sixty1k2» (VLAN sixty) the Lab 33 row pulses.

b2 SAY: "Evening two: pages nine and ten, on logins and guest networks. Then Lab thirty-four, Logins for Staff, a Lobby for Guests, about sixty minutes, in Lab thirty-three's file. You'll add AuthServer, switch staff to eight oh two dot one X, remove vet one, and fence off the guests."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «nine→nine2» | pages nine and ten | "· Evening 2 · p9, 10" types; the pages row pulses | = |
| «thirty-four→l34» | Lab thirty-four | the Lab 34 row, "Lab 34: Logins for Staff" (`labLabel`) | = |
| «sixty→d34» | about sixty minutes | "~60 min · Evening 2 · logins + guests · saves brightwater-2-3-secure.pkt" | "~60 min · Evening 2 · logins + guests" |
| «file→o34» | in Lab 33's file | "opens brightwater-2-3-wlc.pkt" | = |
| «vet→vet2» | remove vet1 | the row pulses | = |
| «guests#2→guests2» | fence off the guests | the row glows (last word) | = |
Also on the words: «AuthServer» the Lab 34 row pulses.

b3 SAY: "Evening three: page twelve, the design page and look-alikes, then the chapter quiz. Score eighty percent, and chapter two point three is done."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «twelve→twelve3» | page twelve | "· Evening 3 · p12" types and the pages row pulses | = |
| «quiz→quiz» | the chapter quiz | the quiz row lights "Evening 3 · on the chapter's last page" | two lines |
| «eighty→eighty3» | eighty percent | "80% finishes the chapter" pulses | = |
| «done→done3» | the chapter is done | the quiz row glows | = |

b4 SAY: "Keep the file Lab thirty-four saves, brightwater two three secure: chapter two point four's first lab opens it. Next class is chapter two point four: physical installations, from wiring closets and racks to power and cooling. I'll see you there."

| cue | said | shown (desktop) | phone |
|---|---|---|---|
| «Keep→keep» | keep the file | the footNote types | lines 2–3 |
| «secure» | brightwater 2-3 secure | the footNote's file name glows | = |
| «opens→opens4» | chapter 2.4's first lab opens it | the footNote glows | = |
| «Next→next» | next class: 2.4 | the "Next class: chapter 2.4" row | = |
| «physical→physical4» | physical installations | its description "Physical Installations" types | "Physical installations" |
| «closets» | wiring closets and racks | the row's description glows | = |
| «cooling» | power and cooling | the row pulses | = |
| «there→there4» | see you there | the row glows once | = |

Motion: one row and its lines at a time. Longest run with nothing new: ≤ 12 words.
Phone: rows 80 tall; each lab row is its label + two lines (Lab 33 "~60 min · Evening 1 · controller + LAPs" 39 characters /
"opens brightwater-2-2-core.pkt" 31; Lab 34 "Lab 34: Logins for Staff" / "~60 min · Evening 2 · logins + guests" 37 / "opens
brightwater-2-3-wlc.pkt" 30); the pages description two lines (≤ 40 each); the footNote's three lines under the last row
(y 552 / 578 / 604).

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

- **Intro (plan):** the 8 rows with `previewRows` and `LAB_DESC_2_3` (Part 1's texts: 'Two APs, one name, roaming' · 'Controller + lightweight APs' · 'Staff logins + guest VLAN'): "Class: video part 1" ✓ → "Read
  pages 1–7" ✓ → Lab 32 ✓ (rows 1–3 tick on «one», «seven», «thirty-two») → today's video "Class: video part 2" (phone sub
  `videoShort` "Locking and running Wi-Fi") → "Read pages 8–12" (description "encryption · logins · guests · AP types · design",
  phone "p8 WPA · p9 logins · p10 guests · p11–12") → Lab 33 ("~60 min · Controller + lightweight APs" + "opens
  brightwater-2-2-core.pkt"; spoken "opens the core switch file you saved in chapter two point two's Lab thirty-one", the
  brief's "Lab 33's file comes from 2.2's Lab 31: say so") → Lab 34 (label "Lab 34: Logins for Staff" via `labLabel`,
  "~60 min · Staff logins + guest VLAN" + "opens brightwater-2-3-wlc.pkt", with the `labSlots` chain arrow from Lab 33 drawn on
  «continues») → "Chapter quiz" ("80% finishes the chapter").
- **Homework (homework):** pages 8–12 (pagesDesc "Evening 1 · p8, 11 · Evening 2 · p9, 10 · Evening 3 · p12") → **Lab 33**
  (~60 min, **evening 1**, opens **brightwater-2-2-core.pkt** (chapter 2.2's Lab 31), saves **brightwater-2-3-wlc.pkt**; the
  save is SPOKEN, "saves brightwater two three WLC", and shown on the desktop row and the phone footNote's first line) →
  **Lab 34** (~60 min, **evening 2**, opens **brightwater-2-3-wlc.pkt** (Lab 33's), saves **brightwater-2-3-secure.pkt**) →
  quiz (**evening 3**, "on the chapter's last page", 80%) → **Next class: chapter 2.4 "Physical Installations"**. Sub
  "Before the next chapter · about 3 hours, 3 evenings" (phone "About 3 hours · 3 evenings"). Evening 1 ≈ 78 min, evening 2
  ≈ 76 min, evening 3 ≈ 28 min; total ≈ 182 min (checks.py). Lab-number order; every lab after the pages it needs (Lab 33
  uses page 11 and page 8's WPA2 + AES settings; Lab 34 uses pages 9–10); each reading on the evening of the lab that uses
  it (the 1.8 rule). footNote desktop "Keep brightwater-2-3-secure.pkt: chapter 2.4's Lab 35 opens it"; phone three lines:
  "Lab 33 saves brightwater-2-3-wlc.pkt" (36) / "Keep brightwater-2-3-secure.pkt:" (32) / "chapter 2.4's Lab 35 opens it" (29).
- **Lab pointers inside class** (short; the lab explains its own output; only what the quiz or a lab readback needs):
  Lab 32 at open b1, autonomous b1 and b3, lookalikes b2 (callbacks); Lab 33 at join b3 (step 3: the broadcast), join b7–b8 (steps 4–5: one WLAN, one change, laptops still by hand), local b3 (step 1: the trunk, native
  60) and local b1 (step 6's CAPWAP trip, shown, not named as a step); Lab 34 at roles b6 (steps 1–3: AuthServer, the
  controller as RADIUS client, 802.1X), leaver b4 (step 4: delete vet1), guest b3 (step 5: the guest phone still reaches
  StaffPC2), guest b5 (step 6: GUEST-IN's lines on a CmdCard) and portal b9 (step 6: the portal on paper).
- labDesc (plan): Part 1's `LAB_DESC_2_3` ('Controller + lightweight APs', 'Staff logins + guest VLAN'; R4 not adopted);
  homework's own (per evening): Lab 33 'Evening 1 · controller + LAPs' (29) · Lab 34 'Evening 2 · logins + guests' (27).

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
  b0 ("Let's walk one login, step by step"), login b9 ("If that felt like a lot, that's normal. The order is what
  matters"), lightweight b2 ("Here's a picture for it"), join b0 ("So how does a lightweight access point join?"), design b0
  ("putting it together"). Half-time line, with praise: guest b0 (49% of the words). Advance organizer: the open's board +
  b9 ("Locking the air, logging people in, visitors, and many access points").
- Teacher voice, first person to one learner: open b3 ("Most people's first fix…"), offline b1 / portal b4 / local b0
  ("Here's my question"), autonomous b3 ("To be fair"), local b3 ("Earlier, I drew…": the teacher corrects their own
  simplification out loud), homework b4 ("I'll see you there"). Mix-ups and wrong instincts named FIRST: open b3 (change
  the passphrase), wpa2 b1 (the passphrase is not the key), air b4 (two separate choices), roles b1 (the role names), lightweight b1
  (MAC ≠ a MAC address), local b0 ("straight across CoreSW"), portal b5 (portal ≠ encryption), migrate b1 (transition mode
  is a step), lookalikes (six pairs).
- What to memorize, with an aid: the roles ("the supplicant supplies, the authenticator guards the door, and the server
  decides", roles b5), RADIUS ("eighteen twelve to log in, eighteen thirteen… accounting", roles b5), CAPWAP ("Control
  first, then data: forty-six, forty-seven", join b4), the login order (login b9), the five guest layers (the StepList),
  the five join steps (the StepList), WPA3's first three features (wpa3 b5: "these can wait until you've got the first
  three"). What can wait, said aloud: the 192-bit mode and OWE's details (wpa3 b5), the cloud-managed model (local b6: "Exam
  questions on this mostly ask about the first two").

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
| **2.1: story clashes with the labs** | Every Brightwater fact is a lab's: Lab 32's Brightwater-Staff + Clinic2026! on ExamAP and WaitingAP; Lab 33's VLAN 60, WLC1 10.61.60.2 on a native-60 trunk, LAP1 / LAP2 on Fa0/5–6, broadcast discovery, the one-change payoff, the CAPWAP trip; Lab 34's AuthServer 10.61.10.5 with dana / vet1, the controller as the RADIUS client, VLAN 30 10.61.30.0/24, GUEST-IN's exact lines, the guest phone reaching StaffPC2 before the ACL, the portal on paper. The chapter / lab disagreements found are filed (A1–A7), and the video says the version both can live with |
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
at 152 wpm, under the 6 s stillness gate). **Result (v1.1, re-run after the reconcile): every cue word found, 0 duplicate keys, longest run ≤ 12 in every
scene, 0 phone blocks over 38 characters (longest phone phrase 71 characters), 4,756 words, 141 beats, 25 scenes, 4
narrated pins, half-time at guest b0 = 49%.** The first count found 5 cue errors (a hyphenated word counted twice that
is one token: «four#2» where "four-way" is "fourway"; «café» normalising to "caf"; three «word#n» on a single occurrence)
and 45 runs of 13–21 words; each got its own event ("Also on the words" lines and extra table rows). Numbers:
scratchpad l23/p2/checks.py, 31 PASS.

| scene | words | longest run | scene | words | longest run |
|---|---|---|---|---|---|
| open | 273 | 12 | guest | 287 | 12 |
| title | 8 | 6 | portal | 354 | 12 |
| map | 62 | 9 | autonomous | 144 | 12 |
| plan | 119 | 11 | lightweight | 200 | 11 |
| air | 159 | 10 | join | 311 | 11 |
| wpa2 | 197 | 12 | local | 279 | 11 |
| offline | 156 | 11 | ap-compare | 187 | 11 |
| wpa3 | 223 | 12 | design | 208 | 12 |
| migrate | 210 | 11 | lookalikes | 121 | 12 |
| psk | 111 | 12 | final | 93 | 11 |
| roles | 248 | 11 | next | 32 | 7 |
| login | 317 | 11 | homework | 198 | 12 |
| leaver | 259 | 12 | **total** | **4,756** | |

Continuous motion that also covers runs (not counted, not relied on): the frame arcs between AP and client (air, wpa2),
the guess counter (offline b2–b3), the scrambling data block (air b1, wpa2 b0), the ripples (join b1, b3), the class-plan
moving bar. One main mover per beat; every transition dissolves; no camera moves; no teacher marks.

## Pronunciation watch-list (this part's words, in context; Part 1's file holds the chapter list)
Phonemize every entry IN ITS SENTENCE before recording (generate.py's Tokenizer); add SPOKEN fixes only where the reading
is wrong. Proposed fixes (audio only; subtitles keep the SAY form):
- **WPA2 / WPA3** → "W P A two" / "W P A three" (check it isn't "wuh-pa"); the hyphenated **WPA2-Personal**, **WPA3-Enterprise**,
  **WPA2/WPA3** forms (the SAY never writes the slash form; check the hyphen reads as a pause, not "minus"); **AES** → "A E S";
  **CCMP** → "C C M P"; **AES-CCMP** (migrate b5) → "A E S, C C M P"; **TKIP** → "T K I P" (or "tee-kip"; pick one and keep it);
  **WEP** → "wep" (check it isn't "W E P" in one place and "wep" in another); **SAE** → "S A E" (must not read "say");
  **OWE** → "O W E" (must not read "owe"); **WPS** → "W P S"; **PIN** → "pin"; **PMF** is never spoken.
- **802.1X** is always SAY "eight oh two dot one X" (check the final "X" reads "ex", not "times" or "ten").
- **EAP** → "E A P" (must not read "eep" in one beat and "E A P" in another); **EAPoL** → "E A P over LAN" is already said
  in full before it, so SPOKEN "E A P O L"; **PEAP** → "P E A P"; **EAP-TLS** → "E A P, T L S"; **TLS** → "T L S"; **HTTPS** →
  "H T T P S"; **RADIUS** → check "ray-dee-us"; **UDP** → "U D P"; **ACL** → "A C L"; **SSID / ESSID / BSSID / BSSIDs** →
  "S S I D", "E S S I D", "B S S I D's"; **DFS** → "D F S" (map b0); **LAN / WAN** → "lan" / "wan" (check "WAN" isn't "W A N");
  **IT** → "I T" (ap-compare b3, design b1: must not read "it"); **PoE** (existing).
- **Names:** **WLC / WLC1** → "W L C" / "W L C one"; **LAP1** → "lap one" (check it isn't "L A P one" in one beat and "lap"
  in another); **LWAP** → "L W A P"; **CAPWAP** → "cap-wap" (check); **FlexConnect** → "flex connect"; **AuthServer** → "auth
  server"; **StaffLaptop** → "staff laptop"; **GuestPhone** → "guest phone"; **VetLaptop** (not spoken); **StaffPC2**,
  **CoreSW** (2.2's fixes); **Brightwater-Staff / Brightwater-Guest** → "Brightwater staff" / "Brightwater guest" (one
  token each; check the hyphen); **ExamAP / WaitingAP** (not spoken in this part); **vet one** (SAY already words; the
  account is "vet1" only on screen); **dana** (the account, lower case in SAY: check it reads as the name).
- **Words:** "café" (wpa3 b6: check the accent is read "ca-fay"); "organizations", "favorite", "neighbors", "meters",
  "parking lot" (v1.1: the American forms every video uses, Part 1's alignment 10, not the chapter's British ones); "favorite question" (psk b0); "supplicant" (check the stress);
  "authenticator"; "Extensible"; "simultaneous authentication of equals"; "acknowledging"; "evil twins"; "debrief".
- **Numbers:** "eighteen twelve", "eighteen thirteen", "fifty-two forty-six", "fifty-two forty-seven", "forty-six,
  forty-seven" (join b4's aid), "one hundred ninety-two bit", "nineteen ninety-nine", "two thousand four", "two thousand
  eighteen", "option forty-three", "eight-digit", "ten dot sixty-one dot thirty dot zero, slash twenty-four", "ten dot zero
  dot zero dot zero", "ten dot sixty-one dot ten dot five", "brightwater two three WLC" (homework b1: the file name; check
  "WLC" takes its fix inside it), "brightwater two three secure", "VLAN sixty", "VLAN thirty", "Lab thirty-three's".

## Component changes (shared code)
- **None to shipped shared code.** Every teach.js option this part uses already exists (`previewRows`, `labSlots` with
  `chainCue`, `lineCues`, `rowDesc`, `subCues`, `videoShort`, `labLabel`, `rowPulse`, `pagesDesc`, `footNote` with `pCues`,
  part-map `recap` / `doneCues` / `chapterPill`), so no shipped video's frames can change.
- **Part 1's np-2-3.js** (not yet built or shipped): the [P2] options Part 1 adopted (ApCell `kind: 'lap'`, `sub`, `gate`,
  `clients`; Client `kind: 'printer'`, `key`, `badge`) and R9's ClinicAir `overrides.at` + `roomsFrame` (all default-off).
  Lint each drawing alone with and without the options.

## New components (build risk and what each reuses)
| Component | File | Reuses | Risk / lint focus |
|---|---|---|---|
| ParkingLot | d | `ApCell`, `Client`, StoryGlyph `car`, Hull | five devices + names on the phone's 100-unit pitch; the phone line to WaitingAP crossing the wall |
| ClientList | d | KIT Txt, Pill | six rows on desktop in 186 units; the phone's opaque card over the dimmed clinic |
| PromiseRow | d | KIT Chip, XBadge, Check | three chips in 720 units; phone three rows in 80 units |
| AirScene | d | `ApCell`, `Client`, Dev, PacketBar | arcs vs the range circle vs the wall; the attacker's counter below the phone wall |
| GenGrid | d | KIT Txt, brackets | four two-line cells on phones (≤ 16 characters a line) |
| RecordingFile + GuessBox | d | KIT Chip, XBadge | the retyping guess line inside 400 units; the open file's four lines |
| WpsCard | d | KIT | eight digit boxes splitting 4 / 4 on phones (each ≥ 40 units) |
| WB_DECK_23B | d | np-2-1c Board21B | "Vet who left" beside its glyph on the phone card; the answers' two lines |
| RoleRow | e | `ApCell`, `Client`, Dev `server` | "Authentication server" on two lines under slot 3; the headquarters relabel |
| Ladder3 | e | np-1-4 MsgLadder's drawing code (copied, not changed) | three lifelines on 540 units; span labels vs row labels; the TLS tube through the middle lifeline |
| LoginRail | e | KIT Pill | four chips in the desktop top lane (≤ 520 units); the phone's single chip |
| CertCard, PhoneScreen | e | KIT | the pop-up window's two lines on the 160-wide phone screen |
| VsRows | e | KIT Txt | five / six stacked phone cards (≤ 38 characters a line); two-line desktop cells |
| HqAir + hqGeo | e | np-2-2 coreGeo's node / link conventions (not its code), `ApCell`, `Client`, Dev, Link, Hull, L3Badge | the tube labels on the WLC1–CoreSW span; the right slot's name vs CoreSW's Fa0/7 tag; the branch layout's two boxes on phones |
| ConfigCard, ApGrid30 | f | `ApCell` (mini) | 30 icons + channel numbers at 19 units on phones (5 × 6) |
| SplitCard, ChainStore | f | Dev, StoryGlyph | the shop signs at 19 units; the mapping tags in the phone band |
| DesignRail, OptionCards | f | KIT Pill | nine chips in two desktop rows; three phone rows of three |

## Shared requests to Part 1 (v1.1: R1–R8 answered in Part 1's "Notes for Part 2"; R9 new)
- **R1** map recap chips — **adopted**. **R2** intro heights — **adopted**. **R3** `labLabel` 'Lab 34: Logins for Staff' —
  **adopted**. **R4** LAB_DESC texts — **not adopted**: Part 1's 'Two APs, one name, roaming', 'Controller + lightweight
  APs', 'Staff logins + guest VLAN' win; this file's plan rows retyped to them (v1.1). **R5** spoken forms — **adopted**.
  **R6** ApCell / Client [P2] options — **adopted** (`kind: 'lap'`, `sub`, `gate`, `clients`; `radio` = ApCell's `arcs`;
  Client `kind: 'printer'`, `key`, `badge`; `ghost` existed); this file now uses those names. **R7** files d / e / f —
  **adopted**. **R8** alignment A1–A7 as Part 1's items 11–17 — **adopted**.
- **R9 (new, default-off) · ClinicAir placement for Part 2's wrappers:** (a) `overrides.at { id: [x, y, s?] }` moves SW1,
  ExamAP, WaitingAP and VetLaptop (2.2's coreGeo convention), and the cables follow the moved nodes; (b) `roomsFrame: false`
  hides both room rects and labels (ParkingLot draws its own one-room outline, "Brightwater clinic") while `rooms.exam`
  still draws the exam rect for AirScene. With neither passed, Part 1's frames are unchanged. If Part 1 prefers, the same
  can be a third layout `carpark` with the coordinates in "Part-2-only drawings" (ParkingLot), Part 1's choice.
- No other option is needed: the leaver b5 sensor is a local glyph; Spectrum, ScanTable and FeatureTracker are not used.

## Chapter and lab alignment (Part 2's items = Part 1's ONE list, items 11–17)
Found while writing v1; none was fixed by this file. **v1.1:** the lead applied page 10's layer-3 wording (A2 fixed) and Lab
33's passphrase (A3 fixed) after v1; A1 is unchanged, so the video keeps its DNS wording. Also applied by the lead and
checked against this narration: page 2's 6 GHz row now says "must use WPA3 (or Enhanced Open on an open network)", which is
what migrate b2 says; Lab 32 steps 1–2 now set ExamAP to 1 and WaitingAP to 6, the channels autonomous b0–b1 show; page 1's
CSMA/CA line now mentions acknowledgments (Part 1's topic; nothing here depends on it).
- **A1 · The guest ACL's DNS line.** ch-2-3.js line 315 (Brightwater-Guest worked example: "permit DNS to the guest DHCP/DNS
  server; deny 10.0.0.0/8…") vs Lab 34 step 6 (network-plus-guide.js lines 5514–5521: GUEST-IN permits bootps and ICMP to
  10.61.30.1, no DNS line; CoreSW's GUEST pool at line 5490–5492 hands out no DNS server). Not wrong (the lab's guests have
  no DNS server yet), but a learner comparing the two sees different lines. **Video (v1.1):** shows Lab 34's six lines and says
  "On a network that gives guests their own DNS server, as the chapter's example does, a line for DNS goes first too"
  (guest b5, with a dashed ghost line between the gateway line and the denies). **Suggest:** the
  chapter example says "permit DHCP and DNS to the guest's server" and Lab 34's step 6 notes in one line that a real guest
  network adds DNS.
- **A2 · DHCP missing from the chapter's layer 3 — FIXED by the lead (v1.1).** Page 10's step now reads "…except what guests
  need: DHCP for an address, and the guest subnet's own DNS server and gateway". **Video:** guest b5 says "what guests need:
  DHCP for an address, and their own gateway", then the DNS line for networks that give guests a DNS server (A1), so the
  narration follows the new page text and still matches Lab 34's lines.
- **A3 · Lab 33's second passphrase — FIXED by the lead (v1.1):** now "Headquarters2026!" (was a North-clinic-sounding name).
  The video still never shows it (join b7 shows "new passphrase"; join b8 says "the new one").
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
1. **Lessons file:** `LESSONS['network-plus']['2.3'] = [{ …LESSON_NP_2_3, audio }, { …LESSON_NP_2_3B, audio }]` (Part 1
   adds the key); ch-2-3b-lesson.js imports `CHAPTER_2_3_MAP` and `LAB_DESC_2_3` from ch-2-3-lesson.js; the lesson file is
   GENERATED from this plan (every SAY word for word; every cue from the tables and "Also on the words" lines; default key
   = word + beat number; the three `predict` objects G1–G3; the four pins).
2. **Shared drawings first (Part 1's np-2-3.js, frozen before any scene file):** ApCell / Client with their [P2] options and
   ClinicAir with R9; lint them alone in every state this part uses (lap badge, gate, client dots dimmed, arcs off; ghost,
   key chip grey / amber "update", badges, `dropped`); then build ParkingLot and AirScene on ClinicAir and check every
   coordinate this file gives them against ClinicAir's real geometry (adjust the targets, not ClinicAir's defaults).
3. **HqAir first:** build `hqGeo` with all five layouts and lint it alone on both layouts with the longest labels at once
   (WLC1 + "10.61.60.2", AuthServer + "10.61.10.5", "Gi0/1 · trunk", both VLAN labels, both tubes with their two labels, the
   GUEST-IN gate, GuestPhone and StaffLaptop names), and the `branch` layout's two boxes with the WAN link and the cloud.
4. **Packet Tracer checks (one pass, Labs 33 and 34's files):** that LAP1 and LAP2 really get .21 / .22 (the plan shows
   "10.61.60.21" on LAP1 with a "from .21 up" sub, so the order doesn't matter on screen); the name PT shows for the WLC's
   WLAN pages is not shown in class (no change); GUEST-IN's line text as `show access-lists` prints it (the CmdCard shows
   the configured lines, which is what the learner types).
5. **Unit-check the ACL picture** against checks.py's first-match evaluation (guest b4–b5, local b3, portal b9): DHCP and
   the gateway ping pass, StaffPC2 and AuthServer stop, an outside address passes. The video never draws a packet the ACL
   would treat differently.
6. **Reset table (stale state, the 1.7 lesson):** open b3 «fix» fades ClientList; b4 «better» dims the clinic and clears the
   amber tags; b5 «first» fades the clinic and PromiseRow before the board; b9 «class» fades the file tags. air b2 «history»
   fades AirScene; b3 «forms» fades the timeline. wpa2 b1 «passphrase» clears the frame bar; b2 «joins» fades the chips; b3
   «four» fades "never sent" and the tag; b4 «encrypted» fades the formula. offline Set shrinks the ladder; b4 «second» fades
   GuessBox. wpa3 Set restores the full ladder; b2 «Second» fades the ladder; b3 «Third» fades the file; b5 «wait» clears the
   band. migrate b2 «six» fades the path; b3 «plan» fades the attacker and the 6 GHz chips; b4 «WPS» fades the plan and the
   drawing. psk b2 «problems» (phone) fades the heads; b3 «Two» fades ClientList and the ghosts.
   roles b2 «authenticator» fades the amber tag; b6 «headquarters» fades the aid card. login b3 «certificates» fades the
   method chips; b6 «three» fades the tube and the method label; b9 «normal» dims the ladder. leaver b2 «vet» fades VsRows;
   b4 «thirty-four» fades PromiseRow; b5 «thing» fades the LabStrip and the directory. guest b5 «twist» fades the list; b6
   «Four» fades the CmdCard. portal b4 «question» dims the ladder; b7 «limit» restores it; b8 «headquarters» fades the
   ladder and PhoneScreen. autonomous b2 «thirty» fades the two APs and cards; b3 «fair» fades the amber clash. lightweight b2
   «picture» fades SplitCard; b4 «local» fades the street. join b2 «numbered» folds the list (phone); b3 «share» fades the
   offer card; b4 «three» fades the LabStrip; b5 «downloads» fades the aid tag; b7 «payoff» fades the rogue / twin flags; b8 «thirty-three» uses the band (the step list folds on phones).
   local b1 «local» fades the ghost path; b3 «earlier» fades the LabStrip; b4 «branch» shrinks the map. ap-compare b3 «small»
   (phone) folds the cards. design b3 «wrong» uses the band; b4 «table» fades all but the rail. final b0 each «answer»
   dims its card's subs first.
7. **Lint targets** (the capture lint's known weak spots, both layouts): ParkingLot's five device names on the phone pitch with
   the key chips and "update" tags at once; the open's ClientList card over the dimmed clinic; Ladder3's span labels with
   the tube and the relay dots; RoleRow's "Authentication server" two lines under slot 3 with the "UDP 1812" link tag; HqAir
   with tubes + VLAN labels + the GUEST-IN gate; VsRows' six phone cards; ApGrid30's channel numbers; the WB_DECK_23B answers
   on the phone cards; LookAlikes' four phone cards with two-line subs.
8. **Run every SAY through `scripts/lesson-qa/static.mjs --draft`** once the lesson file exists (the plan's own check used
   the same functions); then phonemize the watch-list in context before recording.

## Self-check against the build rules (docs/video-build-standard.md; v1)
| Rule | Status |
|---|---|
| What → how → Brightwater example → second angle → why, for every major idea | ✓ (Length "Why this length" lists the five chains) |
| Teacher voice: first person, mix-ups first, memorize + aid, what can wait, check-ins, ≤ 3 guesses answered next line | ✓ (Predicts section); 3 guesses, each answered and praised |
| Class framing: map, plan intro, homework with every lab's number, name, start file, time, save, next | ✓ (map, plan, homework; Lab 33's file from 2.2's Lab 31 said in plan b1 and homework b1) |
| Facts match the chapter and the labs | ✓ every number from the pages / labs (Addresses and names, checks.py); disagreements filed A1–A7 |
| Everything said is drawn; nothing before its word; promised payoffs shown | ✓ every SAY claim has a table row; the open's promise drawn and ticked (leaver b3) |
| Sequences finish inside their beat | ✓ durations given; no typing on a last word |
| One main mover; set from frame 1; no ≥ 6 s still | ✓ longest run ≤ 12 words in every scene (Motion plan check) |
| Red only for faults; amber = change / what-if; neutral ✕ = blocked | ✓ A1–A3 |
| Transitions dissolve; no empty frame | ✓ every full-frame change fades the old drawing as the new one draws on the same cue |
| Phone: ≥ 19 units, full text colour, no half-empty screens, nothing off the edge, no text on borders | ✓ planned per beat; to verify in the build's capture lint (For the build 7) |
| Marks: none planned | ✓ |
| Cue keys scene-scoped; sfx on keys; predict answers spoken | ✓ checker: 0 duplicate keys; sfx on `done4`, `done3`, `done8`, `both7`, `ch`; G1–G3 answered in the next beat |
| Homework: lab time + start file on every row; "Open Lab N ▸" buttons; lab pointed to where its idea is taught | ✓ rows; the player's end screen lists the homework rows with their buttons; pointers in "Class plan rows" |

## Review log
- **v1.1 (2026-12-24, DRAFT, reconciled with Part 1's DRAFT v1 and the lead's chapter / lab edits):** class-plan rows
  retyped to Part 1's `LAB_DESC_2_3` (R4 not adopted); plan b1 and homework b1 say Lab 33 opens 2.2 Lab 31's core file,
  "not your Lab thirty-two file"; guest b2 calls back Part 1's multi b2 promise («promised»); guest b5 follows page 10's
  new layer-3 wording; A2 / A3 marked fixed; every shared drawing uses Part 1's names and props (ApCell `arcs` for v1's
  `radio`, Client `to` / `flow`, `dropped` kept amber; ParkingLot and AirScene are wrappers over ClinicAir; Spectrum,
  ScanTable, FeatureTracker not used, with reasons); R9 added (ClinicAir `overrides.at` + `roomsFrame`); the narration's
  British spellings changed to Part 1's American forms (CarPark renamed ParkingLot, AirRoom renamed AirScene). Checker and
  number checks re-run (Motion plan check).
- **v1 (2026-12-24, DRAFT):** written by the Part 2 planner from the brief (scratchpad l23/PLANNER_BRIEF.md), without Part
  1's file (which was being written at the same time). Checked by script (pc2.mjs: cues, keys, runs, subtitles; checks.py:
  31 numbers). Next: plan review round 1 (SME, master teacher, motion designer, blind beginner, phone learner) after the
  reconcile with Part 1's v1 (R1–R8).
