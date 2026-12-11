# Network+ 1.4 Ports, Protocols, Services, and Traffic Types — video plan

Status: DRAFT v1 — 2026-12-11 (stage 1; waiting for the five-agent plan review) · Standard: docs/video-build-standard.md ·
Model: docs/video-plans/network-plus-1-3.md (same conventions, same Review-log lessons applied up front).

## Goals
- Make all **31 official leaf bullets** of objective 1.4 understood (src/data/guides/network-plus/objectives.js):
  the 20 port entries (FTP 20/21, SFTP 22, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, TFTP 69, HTTP 80, NTP 123,
  SNMP 161/162, LDAP 389, HTTPS 443, SMB 445, Syslog 514, SMTPS 587, LDAPS 636, SQL Server 1433, RDP 3389,
  SIP 5060/5061), the IP types (ICMP, TCP, UDP, GRE, AH, ESP, IKE) and the four traffic types (unicast, multicast,
  anycast, broadcast). Every bullet is TAUGHT in the video (scene listed in the Coverage table below); nothing is handed
  only to the reading.
- Supporting ideas the quiz uses: service vs protocol vs port; "always write the transport"; the request/reply port
  swap and "rules are written against the server's port"; why each service picks TCP or UDP and the UDP set; only TCP
  and UDP have ports; ICMP messages and "a failed ping proves less than you think"; SFTP ≠ FTPS; FTP active/passive;
  TLS + certificate steps; 80 → 443 redirect; 25 vs 587 (with the SMTPS-name caveat); DNS UDP vs TCP; DORA with its
  addresses and ports; NTP strata and why time breaks HTTPS; SNMP agent/manager/MIB/OID, polls vs traps, community
  strings vs v3; syslog severities 0–7; LDAP/LDAPS pattern; "only the app server reaches the database"; SIP vs RTP;
  GRE no encryption; IKE → ESP/AH; AH vs ESP and NAT traversal; tunnel vs transport mode; the four traffic types with
  their key facts; the secure pairs and their three exceptions; closing unused doors.
- Reading-only extras (named in the video, detail left to the page): SCTP (page 2), VNC 5900, FTPS's 990, NetBIOS
  137–139, PPTP's 1723, IMAP/POP3, QUIC/HTTP/3, the 465 SMTPS story (one sentence in class), DHCP relay detail, IGMP's
  IPv6 twin MLD. None is an objective bullet.
- Quiz (21 items) + page checks (25 incl. one matching) + pretest (5): every item is answerable from the video alone
  (checked item by item: see "Quiz map" at the end of this section).
- Labs (network-plus-guide.js, chapter '1.4'; numbers 11–13):
  - **Lab 11 "Every Door Has a Number: Ports on the Wire"** (45 min, intermediate, opens **brightwater-1-3-vpn.pkt**
    (Lab 10's save), saves brightwater-1-4-ports.pkt): Records' services → port map (HTTP 80, HTTPS 443, DHCP 67/68,
    DNS 53, FTP 20/21, TFTP 69, syslog 514, NTP 123, SMTP 25); HTTPS/HTTP SYN in Simulation (dest 443/80, a low
    Packet Tracer client port such as 1025, PRO 0x06); FTP login cisco/cisco on 21; TFTP backup of R1 on UDP 69 (the
    backup contains the VPN key in plain text); ARP broadcast (FFFF.FFFF.FFFF) next to a unicast ping with no Layer 4
    section (PRO 0x01); port-map table.
  - **Lab 12 "Doors Only Where Needed: Close Ports, Replace Telnet"** (55 min, opens **brightwater-1-4-ports.pkt**,
    saves brightwater-1-4-locked.pkt): FTP answers on BookingWeb 10.20.1.10 with a default login; services off; named
    ACL PUBLIC-SUBNET on CloudGW G0/1 out (permit tcp eq 443, eq 80, icmp echo-reply); defense in depth test; Telnet on
    R1 (port 23) then SSH (port 22) with `transport input ssh`; `access-class 10` so only 192.168.10.0/24 may log in.
  - **Lab 13 "Keeping Watch: Time, Logs, and SNMP"** (50 min, opens **brightwater-1-4-locked.pkt**, saves
    brightwater-1-4-watch.pkt): Records as NTP server, R1 → stratum 2; syslog to Records (`logging 192.168.10.10`),
    loopback shut/no shut → %LINK-5 / %LINEPROTO-5 messages; SNMP read-only community, MIB Browser Get sysName = R1 on
    UDP 161; UDP 123 / 514 / 161 in Simulation; trap would go to 162.

### Quiz map (every item → where the video teaches it)
| Item | Answer | Taught in |
|---|---|---|
| Q1 http → https redirect | 80 then 443 | P1 web-email b2 |
| Q2 SNMP polls go to | UDP 161 | P2 snmp b3, b6, pin |
| Q3 config copy, no login | TFTP UDP 69 | P1 file-transfer b5 |
| Q4 plain-text passwords (two) | Telnet, FTP | P1 remote-access b1, file-transfer b3 |
| Q5 server-to-server mail | TCP 25 | P1 web-email b5–b6 |
| Q6 HTTPS fails on one PC | check the clock / NTP | P1 ntp b3–b4 |
| Q7 IP types → numbers | 1/6/47/50 | P1 proto-field b1; P2 gre b1, ipsec b2, port-list b6 |
| Q8 why AH fails with NAT | integrity check covers outer addresses | P2 ipsec b6 |
| Q9 flooded, router doesn't pass | broadcast | P2 traffic-types b2–b3 |
| Q10 DHCP ports | server 67, client 68 | P1 dns-dhcp b2; P2 port-list b2 |
| Q11 shell + uploads, one port | TCP 22 | P1 remote-access b4, file-transfer b3b |
| Q12 central messages + severity | syslog UDP 514 | P2 syslog b0–b1 |
| Q13 commonly confused | 443 HTTPS, 445 SMB | P1 file-transfer b8; P2 port-list b5 |
| Q14 same port on UDP and TCP | DNS | P1 ports-map b2, dns-dhcp b1 |
| Q15 one send, only those who asked | multicast | P2 traffic-types b4 |
| Q16 SIP with TLS | 5061 | P2 voice b2 |
| Q17 IKE's job | handshake: identities + keys | P2 ipsec b1 |
| Q18 encrypted directory lookups | LDAPS 636 | P2 directory b2–b3 |
| Q19 why DHCP uses UDP | no address / no known partner, broadcast | P1 tcp-udp b3 |
| Q20 rule for a secure site | allow TCP to dest 443 | P1 port-pair b3, ticket b2–b3 |
| Q21 RDP + file share in a VPN | 3389 + 445 | P1 remote-access b5, file-transfer b7 |
| Checks (25) | — | ports-map → P1 port-pair/ticket; ip-types → P1 proto-field/tcp-udp; remote-access, file-transfer, web-email, core-services → P1; monitoring, directory-db, voice, tunnels, traffic-types, secure-pairs, compare (matching 23/123/445/514) → P2 |

### Coverage (31 leaf bullets → scene)
FTP, SFTP, TFTP, SMB → P1 file-transfer · SSH, Telnet, RDP → P1 remote-access · SMTP, SMTPS, HTTP, HTTPS → P1 web-email ·
DNS, DHCP → P1 dns-dhcp · NTP → P1 ntp · SNMP, Syslog → P2 snmp, syslog · LDAP, LDAPS, SQL Server → P2 directory ·
SIP → P2 voice · TCP, UDP, ICMP → P1 proto-field, tcp-udp, ping-fail · GRE → P2 gre · IKE, AH, ESP → P2 ipsec ·
unicast, broadcast → P1 dns-dhcp b5 (named) + P2 traffic-types · multicast, anycast → P2 traffic-types. All 20 ports
again in P2 port-list.

## Length
Counted by script from the SAY lines below (pins included, they are narrated; 7 exam pins in all):
- **Part 1 = 4,064 words**, 18 scenes, 93 beats → ≈ 27.1 min at the 150 wpm planning rate, **≈ 22.5–24 min
  recorded** (the Heart voice runs 170–180 wpm, measured on 1.1–1.3).
- **Part 2 = 3,683 words**, 16 scenes, 82 beats → ≈ 24.6 min planning, **≈ 20.5–21.5 min recorded**.
- Together **7,747 words ≈ 43–45 minutes recorded**. That is over the ~40-minute ceiling for one video, so the chapter
  is **two parts**, as the standard says ("split into parts only beyond ~40 min").

Why not squeeze it into one 40-minute video: the chapter has 13 reading pages (1.3 had 11) and 31 leaf bullets (1.3 had
17), and 20 of them are numbers that have to be *attached* to something to stick (a story, a picture, a group). Getting
under 40 minutes would mean cutting ~700–1,000 words, and the cuttable words are exactly the ones that make numbers
memorable (the reply swap worked field by field, the TFTP and NTP think-moments, the overnight-ward and restaurant
pictures, the two tickets). Port memorization also benefits from spacing: Part 1 → Lab 11 on the wire → Part 2 is
better practice than one 45-minute session.

The split follows the chapter's own seam and the labs:
- **Part 1 "Doors and everyday services"** = pages 1–6 (ports-map, ip-types, remote-access, file-transfer, web-email,
  core-services). Homework: pages 1–6 + **Lab 11** (everything Lab 11 captures is taught in Part 1; its step 1 also asks
  for syslog's port, so homework b1 points to the full table on page 13).
- **Part 2 "Watching, tunnels, and who gets the packet"** = pages 7–13 (monitoring, directory-db, voice, tunnels,
  traffic-types, secure-pairs, compare). Homework: pages 7–13 + **Lab 12** (needs secure pairs, closing doors,
  Telnet → SSH; Telnet/SSH are Part 1, the rest is Part 2) + **Lab 13** (NTP from Part 1, syslog + SNMP from Part 2) +
  the quiz.
- This needs a custom learning path (component change 1): video 1 → pages 1–6 → Lab 11 → video 2 → pages 7–13 →
  Labs 12, 13 → quiz. It is the same shape as chapter 1.1's.

Each part has its own cold open, title, map (`part-map`, two parts), class-plan intro, a mid-part "halfway" line, a
closing map (doneCues / moveCue) and class-plan homework, as in chapter 1.1's two parts. No spoken durations anywhere
(the map shows the recorded minutes on screen).

## Addresses and names (one source of truth: the labs and the chapter)
- Clinic LAN 192.168.10.0/24. **R1** 192.168.10.1 (public **203.0.113.1**); **Records** 192.168.10.10
  (records.clinic.local; Lab 11–13's server for every service); **FrontDesk** 192.168.10.11; **ExamRoom** 192.168.10.12.
- Cloud (chapter 1.3 / Labs 8–10): **BookingWeb 10.20.1.10** ("the booking server"); BookingDB 10.20.2.10 (named only in
  the 1.3 callback); **CloudGW** 203.0.113.6 (the cloud end of the Lab 10 VPN and where Lab 12's access list lives);
  **WebHost** 198.51.100.10 (on the internet).
- The VPN of ticket two runs R1 203.0.113.1 ↔ CloudGW 203.0.113.6 (chapter tunnels page example), no NAT between them.
- FrontDesk's temporary port in the story: **51544** (chapter ports-map example; also chapter 1.1's lesson). Lab 11's
  Packet Tracer shows low client ports such as 1025; the lab explains that itself, the video doesn't.
- Cold-open log line (chapter example, verbatim): `DENY TCP 192.168.10.11:51544 → 10.20.1.10:443`.
- Part 1 final log lines (on screen only; never spoken in full):
  `DENY TCP 198.51.100.77:50211 → 203.0.113.1:3389` · `DENY TCP 198.51.100.77:50290 → 203.0.113.1:445` ·
  `ALLOW UDP 192.168.10.10:50877 → 1.1.1.1:53` · `DENY TCP 192.168.10.12:50133 → 198.51.100.10:23`.
  198.51.100.77 is not a lab address (the labs use .1–.30); 1.1.1.1 is the chapter's anycast example and returns in
  Part 2 traffic-types b6.
- The contractor's bad rule: `Allow TCP source port 443` (on screen and spoken once); the fix:
  `Allow TCP to 10.20.1.10 port 443`.
- DHCP example: a new exam-room PC gets **192.168.10.100** (chapter DORA steps; Lab 20 later uses .100–.149 for Records'
  pool, compatible).
- Email: Dana's phone → the clinic's mail server (TCP 587) → the owner's provider (TCP 25). Message text "Max is due for
  his rabies shot" (chapter).
- Website name in the TLS steps: booking.brightwater.example (chapter web-email page).
- Directory: a nurse, group "Nurses", the practice-management app, LDAPS 636 (chapter directory-db example).
- SNMP: Records is NOT the manager in the class; the manager is drawn as a generic "Monitoring server (NMS)". Lab 13's
  MIB Browser on FrontDesk plays the manager, named only in the Lab 13 pointer. The community-string example uses the
  chapter's defaults "public" / "private" (never the lab's BrightRO).
- Syslog: the chapter's 2:14 a.m. failure (exam-room access point cable, switch message timestamped 02:14:07) and the
  message `%LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down` (chapter monitoring page).
- Multicast example group 224.0.0.5 (on screen only); range 224.0.0.0–239.255.255.255.
- Story devices that the labs don't have: the clinic's **edge firewall** (a story device; Lab 12 says so and uses an
  access list on CloudGW instead, which secure-pairs b7 states in one clause), the phone provider, the monitoring
  server. Nothing in the video says the labs contain them.

## Chapter text alignment (none needed)
- The video uses the chapter's own examples and addresses (log line, booking server 10.20.1.10, VPN 203.0.113.1 ↔
  203.0.113.6, 192.168.10.100, 2:14 a.m., the reminder email, the nurse login). No chapter edits are required.
- One thing for the SME to confirm: the chapter's syslog example names "FastEthernet0/4" in one paragraph and the
  `%LINK-3-UPDOWN … GigabitEthernet0/1` format line in another. The video uses the format line (it shows the facility,
  severity and mnemonic); the 2:14 a.m. story's interface name is never spoken.

## Story
- **Part 1 cold open (problem):** Monday morning, the clinic has a brand-new edge firewall and Dana is writing its first
  real policy. Ticket at 9:05: "Front desk can't load the booking site." The log shows
  `DENY TCP 192.168.10.11:51544 → 10.20.1.10:443`, and the one rule the old contractor left reads `Allow TCP source
  port 443`. Three questions on screen: who is asking, for what, why refused?
- **Part 1 thread:** "every service is a door with a number; a firewall is a list of which doors are open, and to
  whom." Records and the booking server are drawn as buildings of doors (DoorBuilding). Every service adds its door.
- **Part 1 payoffs:** ticket scene (the rule matches only replies; the fix is "to port 443, not from it", ticket closed
  in about ten seconds) and log-final ("Reading Dana's log": four more lines decoded with today's ports: an RDP probe, an
  SMB probe (padlock or folder?), a DNS lookup to 1.1.1.1, a Telnet attempt).
- **Part 2 cold open (problem):** the policy went live; two tickets: (1) the new internet phones ring and connect but
  nobody hears anything; (2) the VPN to the cloud says it's up, keys agreed, but nothing passes. Clue: "Dana's policy
  opened the door everyone knows about. Both services need a second door."
- **Part 2 thread:** "how many doors does this service need?" (FTP's two connections and DHCP's two ports from Part 1
  are called back).
- **Part 2 payoffs:** voice b4–b5 (RTP's high UDP ports, ticket one closed), ipsec b4–b5 (ESP is protocol 50 with no
  port, ticket two closed), final2 (both tickets + "how many doors?" habit) and the closing map.

## Scenes

### Part 1 — "Doors and everyday services" (pages 1–6)

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | The line in the log | 158 | ports-map | `log-open` (new; LogLines, DoorBuilding) | — |
| 2 | title | Every Door Has a Number | 14 | — | `title-icons` (reused `title-cloud`, renamed) | — |
| 3 | map | The chapter map | 105 | — | `part-map` (reused; two parts; `peekCues` new) | — |
| 4 | plan | Class plan | 75 | — | `class-plan` intro (reused; compact other-part rows) | Lab 11 |
| 5 | ports-map | Service, protocol, port | 297 | ports-map | `port-doors` (new; DoorBuilding) | — |
| 6 | port-pair | The reply swaps the ports | 256 | ports-map | `header-fields` (reused, `swap`) + rule card | exam pin |
| 7 | ticket | Ten seconds | 206 | ports-map | `log-read` (new; LogLines) | — |
| 8 | proto-field | Under the ports | 161 | ip-types | `proto-field` (new; PacketBar) | — |
| 9 | tcp-udp | Why TCP or UDP? | 279 | ip-types | `tcp-udp-pick` (new) | exam pin |
| 10 | ping-fail | ICMP, and the ping that lies | 207 | ip-types | `ping-fail` (new) | Lab 11 |
| 11 | remote-access | Remote access: 22, 23, 3389 | 397 | remote-access | `remote-doors` (new) | Lab 12 |
| 12 | file-transfer | Moving files: 20/21, 22, 69, 445 | 572 | file-transfer | `file-movers` (new; MsgLadder) | exam pin, Lab 11 |
| 13 | web-email | Web and email: 80, 443, 25, 587 | 381 | web-email | `web-mail` (new; MsgLadder) | — |
| 14 | dns-dhcp | Names and addresses: 53, 67/68 | 336 | core-services | `dora-ladder` (new; MsgLadder) | exam pin |
| 15 | ntp | Time: NTP 123 | 251 | core-services | `ntp-time` (new) | Lab 13 |
| 16 | log-final | Reading Dana's log | 192 | — | `log-read` (reused from ticket) | — |
| 17 | next1 | Part one, done | 57 | — | `part-map` closing (reused) | — |
| 18 | homework1 | Homework | 120 | — | `class-plan` homework (reused) | Lab 11 |
| | | **Part 1 total** (93 beats) | **4,064** | ≈ 27.1 min at 150 wpm · **≈ 22.5–24 min recorded** | | |

### Part 2 — "Watching, tunnels, and who gets the packet" (pages 7–13)

| # | id | title | words | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open2 | Two tickets | 114 | voice / tunnels | `two-tickets` (new) | — |
| 2 | title2 | Watching, Tunnels, and Who Gets the Packet | 8 | — | `title-icons` (reused) | — |
| 3 | map2 | The chapter map | 42 | — | `part-map` (current 1) | — |
| 4 | plan2 | Class plan | 62 | — | `class-plan` intro | Labs 12, 13 |
| 5 | snmp | Watching: SNMP 161 and 162 | 409 | monitoring | `snmp-ward` (new; MsgLadder) | exam pin, Lab 13 |
| 6 | syslog | Syslog 514 and its severities | 290 | monitoring | `syslog-sev` (new) | Lab 13 |
| 7 | directory | Directories and databases | 264 | directory-db | `ldap-sql` (new) | — |
| 8 | voice | Voice: SIP 5060 and 5061 | 311 | voice | `sip-rtp` (new; MsgLadder) | — |
| 9 | gre | Protocols with no ports: GRE | 190 | tunnels | `gre-wrap` (new; PacketBar) | — |
| 10 | ipsec | IPsec: IKE, AH, ESP | 511 | tunnels | `ipsec-parts` (new; RuleRows, PacketBar) | exam pin |
| 11 | traffic-types | Who gets the packet | 477 | traffic-types | `cast-types` (new) | — |
| 12 | secure-pairs | The secure version of everything | 403 | secure-pairs | `secure-pairs` (new; DoorBuilding) | Lab 12 |
| 13 | port-list | The whole list in one place | 343 | compare | `port-memory` (new) | exam pin |
| 14 | final2 | Two tickets, closed | 98 | — | `two-tickets` closing mode | — |
| 15 | next2 | The map, complete | 25 | — | `part-map` closing (reused) | — |
| 16 | homework2 | Homework | 136 | — | `class-plan` homework (reused) | Labs 12, 13 |
| | | **Part 2 total** (82 beats) | **3,683** | ≈ 24.6 min at 150 wpm · **≈ 20.5–21.5 min recorded** | | |

(Word counts per scene are counted by script from the SAY lines, pins included; see "Motion plan check".)

New scene components live in `src/components/guide/lessonAnims/np-1-4.js` (shared drawings: DoorBuilding, LogLines,
MsgLadder, PacketBar, TicketCard) and `np-1-4a.js` (P1 open … ping-fail), `np-1-4b.js` (P1 remote-access … log-final),
`np-1-4c.js` (P2 open2 … voice), `np-1-4d.js` (P2 gre … final2), one file per scene group so fix agents can work in
parallel (the 1.3 tooling lesson).

### Conventions used in every scene below (same as 1.3)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word (hyphenated number words such as «forty-three» count as one word, exactly as
  `normWord` sees them). The cue KEY is the word itself (lower case, punctuation removed) unless written «word→key»; keys
  are unique within a scene (checked by script; see Motion plan check).
- Sound effects point at cue keys. Chimes: ticket `closed`, ntp `works`, log-final `name`, voice `closed`, ipsec
  `closed`, final2 `fixed`.
- **Colour rule:** red only for a real fault (something that should work and fails: the front desk's denied request,
  a readable password, a broken page, silent phones, the empty tunnel, a dropped AH packet, the failed anycast site).
  A probe or attack stopped by a rule that is doing its job gets the **neutral ✕** (XBadge `tone: 'neutral'`,
  `--text-primary`) with a full-colour "blocked" tag. Amber = "this changes / trap / mix-up". **No layer colours**
  anywhere: TCP/UDP/ICMP are told apart by labels and by shape (TCP chips have a square left edge, UDP chips a rounded
  one, ICMP chips a dashed outline), never by `layerColor`.
- **Port numbers on screen always carry their transport** ("TCP 443", "UDP 53"), except in the port-list number line
  where the transport is a small badge under each number. The narration may say just "four forty-three" once the
  transport has been said in that beat or the one before.
- "Phone:" lines give the 540×675 layout (labels ≥ 19 units, full text colour for content, nothing within 24 units of
  the edge). A beat without a Phone line uses the scene's phone set with the same events.
- Nothing is drawn before its word. Each beat moves one main thing at a time; secondary events are small (a tag, a chip,
  a pulse). The set of each scene is drawn from its first frame.
- **Spoken numbers stay short:** ports are said the way techs say them ("four forty-three", "thirty-three eighty-nine",
  "fifty sixty-one", "fourteen thirty-three", "one sixty-one"); temporary port 51544 is "five one five four four" (as in
  1.1 and 1.3); IP addresses are never read in full except "one dot one dot one dot one" (7 words, one number run that
  `phraseChunks` keeps together) and "dot one hundred". The everyone address is spoken as "all two fifty-fives".

### Shared drawings (np-1-4.js)
**DoorBuilding** — a server drawn as a building: roof plate (name + address), a column of doors. Each door
`{ id, port, tr: 'TCP'|'UDP', name, state: 'none' | 'shut' | 'open' | 'lit', o }`: the door glyph (KIT door, 40 wide),
a number plate "TCP 443" (mono 22 / phone 20) and the service name (20 / 19). `state: 'none'` draws plain wall (no
service, no door); `shut` = closed door; `open` = door ajar; `lit` = warm fill behind the door (never a ring through the
label). Desktop: building x 600–880, y 80–480, up to 6 doors at 62-unit pitch from y 140; plate at door x + 36, name at
x + 150 (≤ 12 chars) on the same baseline. Phone: building x 296–516, y 300–650, up to 6 doors at 56-unit pitch from
y 352; plate on line 1 (x + 30), name on line 2 (19 units) inside the same 56 units; the roof plate is two lines
(name / address). Packets entering a door shrink into it and vanish (the 1.1 `ports-tcp` rule: the chip never covers the
plate).

**LogLines** — a log window (desktop x 40–920, y 120+, 44 units per entry; phone x 24–516, two lines per entry,
88 units: line 1 `DENY  TCP  192.168.10.11:51544`, line 2 `→ 10.20.1.10:443`, mono 19, 2-space indent). Each part of an
entry is a separate span so a **bracket** (a thin underline + a short label under it, 19 units, full text colour) can
attach to it: action, transport, source socket, destination socket. Desktop brackets sit in a 60-unit band under the
entry; phone brackets sit to the right of line 2 only when they fit, otherwise in a decode band at the bottom (y 560–650)
with a leader line to the span. A decoded entry gets a one-line verdict at the right (desktop) / bottom band (phone).

**MsgLadder** — two or three actors with lifelines; messages are arrows with a label above (≤ 26 chars on phone, 19
units) and a small port tag at each end ("TCP 21", "UDP 68"). Desktop actors at x 170 / 790 (two) or 150 / 480 / 810
(three); first message at y 170, pitch 54. Phone actors at x 90 / 450, first message y 180, pitch 58, at most 7 rows.
Broadcast arrows draw as a ripple from the sender plus a dashed arrow.

**PacketBar** — a packet as labelled blocks `[label, width, kind: 'hdr'|'data'|'enc'|'new']`; `enc` blocks are dashed
and their text scrambles; `new` blocks enter with a NEW tag (text-primary outline, the 1.1 rule). A field call-out
("Protocol: 6") hangs under a header block. Desktop horizontal, up to 800 wide; **phone vertical** (outer header on top,
blocks 76 units tall, 440 wide), so no label shrinks.

**TicketCard** — the 1.1 Ticket look with a one-line title, a status chip and a CLOSED stamp that lands across its
bottom edge (text stays readable).

---

## Part 1

### P1-1 · open — The line in the log (`log-open`, new)

Set from frame 1: a small clinic outline at the left (desktop x 40–250, y 220–420, FrontDesk PC inside), an internet
cloud at the right (x 700–920), the edge slot between them empty. Phone set: clinic at the bottom (y 470–640), cloud at
the top (y 60–170), the edge slot in the middle (y 300).

b0 SAY: "Monday morning at Brightwater. The clinic has a brand-new firewall at its edge, and Dana's job this week is to write its first real policy. Here's a secret about firewall policies: in the end, they're mostly lists of port numbers."
- SHOW: «Monday» a clock chip "Mon 9:00" top-left; «brand-new» a KIT Firewall drops into the edge slot with a NEW tag;
  «Dana's» Dana bubble "First real policy"; «policy» an empty card "Firewall policy v1" slides in at the top right
  (desktop x 560–920, y 60–200; phone y 190–290 between cloud and firewall); «secret» a small "psst" tag on the card;
  «lists» three empty rows draw in the card; «numbers» each row gets a dashed number slot "___".

b1 SAY: "At five past nine, the first ticket arrives. Front desk can't load the booking site. Dana opens the firewall's log, and finds this line."
- SHOW: «nine» clock → "Mon 9:05"; «ticket» a TicketCard "Front desk can't load the booking site" types (desktop
  bottom-left; phone over the clinic); «load» FrontDesk's screen shows a spinner, then a small red ✕ (a real fault);
  «log» the map dims to 25% and the LogLines window opens across the middle (desktop y 230–300; phone y 320–420); «line»
  the entry types `DENY  TCP  192.168.10.11:51544 → 10.20.1.10:443` over ~2 s.

b2 SAY: "Right now, that might look like noise. By the end of today's class, you'll read it in about ten seconds: who is asking, what they're asking for, and why the firewall said no. You'll also spot the mistake in the one rule the old contractor left behind: allow TCP from source port four forty-three."
- SHOW: «noise» the entry's characters flicker once; «ten» a stopwatch "10 s" beside the window; «who» a bracket under
  the source socket with "Who?"; «what» a bracket under the destination socket with "What?"; «no» a bracket under DENY
  with "Why?"; «mistake» the policy card's row 1 outlines with an amber "?" (no explanation
  yet); «contractor» a small tag "left by the old contractor" on the row; «allow» the row types `Allow TCP source port
  443`; «forty-three» the "443" in that row glows.
- Phone: the three "Who? / What? / Why?" labels sit under line 2 of the entry, side by side (x 60 / 250 / 440).

b3 SAY: "Here's the big idea for the whole chapter. Every service on a network listens behind a door with a number on it. A firewall is a list of which doors are open, and to whom. So let's learn the doors."
- SHOW: «idea» the log window shrinks to a strip at the top (desktop y 60–100; phone y 40–110 two lines); «service» a
  DoorBuilding "Booking server / 10.20.1.10" builds at the right with three shut doors; «door» door 1 swings open;
  «number» the three plates show "?" (no numbers yet); «firewall» the firewall glows; «open» door 2 opens, door 3 stays
  shut; «whom» a dotted arrow from the clinic to door 1; «doors#2→learn» the three "?" plates pulse once.
- Phone: the building at its phone slot (x 296–516), the firewall and clinic at left (x 24–260).

### P1-2 · title — Every Door Has a Number (`title-icons`)
visual: `{ kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 1.4 · Part 1', title: 'Every Door Has a Number', sub: 'Ports, protocols, services, and traffic types: how ports work, and the services everyone uses.', icons: ['door', 'server', 'lock', 'pc', 'globe', 'router'] }`, cues `{ almost: 'types' }`.

b0 SAY: "This is chapter one point four: ports, protocols, services, and traffic types. Part one."
- SHOW: icons, kicker and title draw from frame 1; «types→almost» the sub fades in; «one#2→p1» a small "Part 1 of 2" pill
  under the sub.
- Phone: title wraps to "Every Door" / "Has a Number" at 50 units; sub ≤ 3 lines of ≤ 32 chars.

### P1-3 · map — The chapter map (`part-map`, two parts)
visual: chapter "Chapter 1.4 · Ports and protocols", parts: [{ title: 'Doors and everyday services', minutes: <recorded>,
items: ['Service, protocol, port', 'The reply swaps the ports', 'IP types: TCP, UDP, ICMP', 'Remote access', 'Moving
files', 'Web and email', 'DNS, DHCP and NTP'] }, { title: 'Watching, tunnels, and who gets the packet', minutes:
<recorded>, items: ['SNMP and syslog', 'Directories and databases', 'Voice calls: SIP', 'Tunnels: GRE and IPsec', 'Four
traffic types', 'The secure pairs', 'The whole port list'] }], current: 0, previewCue: 'preview', minutesCue: 'mins',
itemCues: ['i1' … 'i7'], peekCues: { peek: 1 } (component change 3).

b0 SAY: "Here's the map. This chapter has more to memorize than any other in the course: twenty port entries, the protocols that have no ports at all, and four traffic types. So it's two classes, with a lab in between."
- SHOW: «map→here» both part cards + "You are here" on part 1; «twenty→preview~4s» part 1's seven items fade in at 35%,
  0.5 s apart; «ports» part 2's card brightens briefly (its items stay hidden on phone); «classes→mins» "about N min"
  fades in on each card; «lab» a small "Lab 11" chip draws between the two cards (desktop: in the 24-unit gap, as a
  vertical pill; phone: right edge of part 1's card).

b1 SAY: "Today, part one: what a port really is, and why a reply swaps the numbers. The IP types underneath, TCP, UDP and ICMP. Then the services everyone touches: remote access, moving files, web and email. And the three quiet services every network runs, for names, addresses and time."
- SHOW: items to full on their words: «port→i1», «swaps→i2», «underneath→i3», «remote→i4», «files→i5», «email→i6»,
  «quiet→i7».

b2 SAY: "Part two is monitoring, directories, voice calls, tunnels, the four traffic types, and the secure version of everything."
- SHOW: «two→peek» part 2's card rings (desktop: its items brighten 35% → 70% one by one over 3 s; phone: its one-line
  card glows and its title types "Watching, tunnels…"); «secure» the ring settles.

### P1-4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l11', 'v2', 'p2', 'l12', 'l13', 'quiz']; `compactOther: true` (component change 2): this part's
rows (today, pages 1–6, Lab 11) are full rows; the later rows are 52-unit one-line rows at 45% until named.
labDesc: { 'ch1-4-every-door-has-a-number': 'Ports on the wire', 'ch1-4-doors-only-where-needed': 'Close doors, SSH
not Telnet', 'ch1-4-keeping-watch': 'Time, logs and SNMP' }; lineCues in intro (component change 2):
{ l11: { desc: 'wire', opens: 'opens' } }.

b0 SAY: "And here's how it works. This video is today's class. Afterwards, your homework is the first six pages of the chapter, and then Lab eleven, Every Door Has a Number. You'll catch today's ports on the wire in Packet Tracer, and it opens the file Lab ten saved."
- SHOW: «video→today» today's row highlighted; «six→p» the pages row "Read pages 1–6"; «eleven→l11» the Lab 11 row;
  «wire» its "~45 min · Ports on the wire" line types; «opens» its "opens brightwater-1-3-vpn.pkt" line types.

b1 SAY: "Then part two of the video, its pages, and two more labs: Lab twelve, Doors Only Where Needed, and Lab thirteen, Keeping Watch. Then the chapter quiz."
- SHOW: «two→v2» the "Class: video part 2" row brightens; «pages→p2» "Read pages 7–13"; «twelve→l12»; «thirteen→l13»;
  «quiz».
- Phone: 3 full rows × 80 + 5 compact rows × 52 = 500 ≤ 522 (component change 2).

### P1-5 · ports-map — Service, protocol, port (`port-doors`, new; DoorBuilding)

Set: FrontDesk PC at the left (desktop (120,300); phone (90,560)); the DoorBuilding "Records / 192.168.10.10" at its
slot with three empty door outlines (no plates). Desktop free area x 220–580 for word cards; phone top band y 40–290.

b0 SAY: "You met port numbers in chapter one point one: the number that gets data to the right program on a computer, like an apartment number on a letter. Today we learn the actual numbers. But first, three words that get mixed up all the time: service, protocol, and port."
- SHOW: «one→ch11» a "1.1" tag by FrontDesk; «program» three rooms light inside Records (web, files, time icons);
  «apartment» a letter chip "Apt ?" leaves FrontDesk; «letter» it slides into door 1 and vanishes; «numbers#2» the three
  doors get blank number plates; «mixed» an amber "mix-up" tag in the free area; «service→w1», «protocol→w2»,
  «port#2→w3» three word cards stack in the free area (titles only).
- Phone: the word cards are three 60-unit rows in the top band.

b1 SAY: "A service is the job a server does for you, like serving web pages. A protocol is the agreed set of rules for doing that job: what to send, in what order, and what the replies mean. For the web, that's HTTP: the browser asks for a page, and the server answers OK and sends it. And the port is the number of the door where the server listens for that protocol. For HTTP, that's TCP port eighty."
- SHOW: «job» card 1's line "the job"; «serving» it completes "… serving web pages" and room 1's web icon lights;
  «protocol» card 2 outlines; «rules» card 2's line "the rules"; «order» it adds "what to send, in what order"; «replies»
  a small reply-arrow icon joins it; «HTTP» card 2 adds "e.g. HTTP"; «asks» a chip "GET /page" travels FrontDesk → door 1; «answers» a chip "200
  OK" travels back; «door» card 3's line "the door number"; «listens» door 1 lit; «eighty» door 1's plate types "TCP 80".
- Phone: each card's line replaces its title row's right half ("Service · the job").

b2 SAY: "So say it as one sentence: the web service uses the HTTP protocol, on TCP port eighty. Notice the TCP. Every port belongs to a transport protocol. TCP port fifty-three and UDP port fifty-three are two different doors, even though DNS happens to use both. So when you write a port down, always write the transport with it."
- SHOW: «sentence» the three cards merge into one line "web service · HTTP · TCP 80"; «TCP#2→tcp2» "TCP" in that line
  rings; «transport» door 1's plate gets its badge outline around "TCP"; «fifty-three» door 2's plate "TCP 53"; «UDP»
  door 3's plate "UDP 53"; «different» an amber "≠" between doors 2 and 3; «DNS» both doors' names "DNS"; «always» pill
  "Always: transport + number".

b3 SAY: "Who decides the numbers? An organization called IANA keeps the official list, in three ranges. Well-known ports, zero to ten twenty-three, are for standard services, which is why most of today's ports are small. Registered ports run from ten twenty-four to forty-nine one fifty-one, and a few of ours live there, like thirty-three eighty-nine. And dynamic ports, from forty-nine one fifty-two up, are the temporary ones a client picks for its own side of a conversation."
- SHOW: «IANA» chip "IANA: Internet Assigned Numbers Authority"; «three» a number strip "0 … 65535" with three empty
  segments and a small "not to scale" tag (desktop x 60–900, y 430–500, over the dimmed bottom; phone y 520–650, the
  building fades to 30%); «Well-known» segment 1 fills "well-known"; «twenty-three» its edge label "0–1023" types; «standard» a
  tag "standard services"; «small» three dots "22 · 25 · 80" drop in
  it; «Registered» segment 2 "registered"; «fifty-one» its edge label "1024–49151"
  types; «thirty-three» a dot "3389" in it; «dynamic» segment 3
  "49152–65535 · dynamic"; «temporary» a dot "51544" in it, tag "a client's temporary port"; «conversation» a
  two-ended arrow links the 51544 dot to the "443" door.
- Phone: segment labels two lines each under the strip ("0–1023" / "well-known").

b4 SAY: "Don't memorize those edges today; the chapter's first page has them. What matters is the pattern. The server waits on a fixed, famous number. The client comes from a temporary one it picked a moment ago."
- SHOW: «edges» the segment edges dim with a "page 1" tag; «pattern» the strip slides down and shrinks; «server→srv4»
  Records lit, a star badge "fixed, famous" on door 1; «client» FrontDesk glows with a chip ":51544"; «picked» a small
  dice icon spins once on the chip.

### P1-6 · port-pair — The reply swaps the ports (`header-fields`, reused)
visual: `{ kind: 'anim', name: 'header-fields', caption: 'One HTTPS request and its reply', preview: { cue: 'field', n: 5 },
fields: [{ k: 'sa', label: 'Source address', cue: 'from' }, { k: 'sp', label: 'Source port', cue: 'temporary' },
{ k: 'da', label: 'Destination address', cue: 'to' }, { k: 'dp', label: 'Destination port', cue: 'well-known' },
{ k: 'tr', label: 'Transport', cue: 'tcp' }], cols: [{ name: 'Request: FrontDesk → booking server', vals: { sa:
'192.168.10.11', sp: '51544', da: '10.20.1.10', dp: '443', tr: 'TCP' } }, { name: 'Reply', cue: 'answers', mark:
['sp', 'dp'], swap: { cue: 'swaps', from: { sa: 'da', da: 'sa', sp: 'dp', dp: 'sp' } }, was: { sp: 'was 51544', dp:
'was 443' }, vals: { sa: '10.20.1.10', sp: '443', da: '192.168.10.11', dp: '51544', tr: 'TCP' } }], notes: [...] }`.
The rule card in b3–b4 is a `notes` replacement drawn by a small overlay (`ruleCard`, component change 5) under the
dimmed table.

b0 SAY: "Let's watch one conversation, field by field. FrontDesk opens the booking site over HTTPS. Its request carries four numbers, plus the transport. From: FrontDesk's address, and a temporary port it just picked, five one five four four. To: the booking server's address, and the well-known port for HTTPS, four forty-three. All of it rides in TCP."
- SHOW: «field» five empty row slots (preview); «HTTPS» caption types; «From→from» row "Source address
  192.168.10.11"; «temporary» "Source port 51544"; «To→to» "Destination address 10.20.1.10"; «well-known» "Destination
  port 443"; «TCP» "Transport TCP".
- Phone: one column at a time (header-fields default); row labels "Source addr", "Source port", "Dest addr", "Dest port",
  "Transport" (≤ 12 chars).

b1 SAY: "An address and a port together make a socket, and these two sockets name this one conversation. Now the booking server answers. Before I show you, think: in the reply, what's the source port, and what's the destination port?"
- SHOW: «socket» a bracket joins rows 1–2 "socket"; «sockets» a second bracket joins rows 3–4; «answers» column 2's
  header "Reply" appears with empty cells; «think» a thinking icon beside the header; «source→qs» "?" in its source
  port cell; «destination→qd» "?" in its destination port cell.
- (Spoken guess G1. The answer is the next beat.)
- Phone: on `answers` the phone view crossfades to column 2 (empty), with "?" in the port rows.

b2 SAY: "The reply simply swaps them. It comes from four forty-three, back to five one five four four, the exact door FrontDesk is waiting at. If you worked it out from who's answering whom, that's exactly the right way to think about it."
- SHOW: «swaps» column 1's values fly into column 2's rows (`swap`); «forty-three» source port "443" lands with a pop;
  «back» destination port "51544" lands; «waiting» the "was …" notes appear inside the two cells; «worked» a chip
  "who answers whom?" under the table; «whom» it gains a ✓; «right» a small burst on the ✓.

b3 SAY: "And that swap explains how firewall rules are written. The only number you know in advance is the server's port. The client's port is random. So a rule that lets the clinic reach the booking site says: allow TCP to port four forty-three. Not from it. To it."
- SHOW: «firewall» the table dims to 40% and the rule card rises under it; «advance» the 443 cell rings (text-primary
  ring: "the same"); «random» the 51544 cell gets the dice + amber; «allow» the rule types "Allow TCP to 10.20.1.10 port
  443"; «Not» a struck variant "from port 443" (amber strike) under it; «To#2→to3» "to" in the rule glows.

b4 SAY: "What about the replies coming back from four forty-three? A stateful firewall, from chapter one point two, remembers the request and lets its reply back in automatically. A stateless list, from chapter one point three, needs a second rule for the replies."
- SHOW: «replies» a reply chip "from :443" approaches the rule card; «stateful» a "stateful (1.2)" tag on the card; «remembers» a memory chip appears;
  «reply» the chip passes ✓; «automatically» ✓ burst; «stateless» the chip replays against a "stateless list (1.3)" tag and stops
  (neutral pause, no ✕); «second» a second rule types "Allow TCP from port 443 (replies)".

b5 PIN exam SAY: "On the exam: a request goes from a temporary port to the server's well-known port, and the reply swaps them. Firewall rules name the server's port, as the destination."

### P1-7 · ticket — Ten seconds (`log-read`, new; LogLines)
Set from frame 1: the cold-open log entry (LogLines, desktop y 120–170; phone y 60–150 two lines) and the policy card
under it with `Allow TCP source port 443` and its amber "?" (desktop x 560–920, y 300–420; phone y 400–510), and the
ticket at the bottom-left (phone: y 540–620).

b0 SAY: "Now back to Dana's log line. Read it the way a tech does. Each address is followed by a colon and a port. So FrontDesk, from port five one five four four, a temporary port, means FrontDesk is the client."
- SHOW: «log» the entry glows; «tech» a magnifier settles over the entry; «colon» both colons ring once; «FrontDesk» a bracket under the source socket "FrontDesk";
  «temporary→tmp» tag "temporary" on 51544; «client» the bracket label completes "FrontDesk = the client" and a "Who ✓"
  chip lands in the decode slot.

b1 SAY: "To the booking server, on TCP four forty-three. That's HTTPS, the secure web. And the action is deny: the firewall dropped it."
- SHOW: «booking» a bracket under the destination socket "booking server"; «forty-three» it adds "443 = HTTPS"; «secure»
  a padlock on it; «deny» DENY rings; «dropped» "Why: a rule said no?" lands in the decode slot.

b2 SAY: "Now the rule: allow TCP from source port four forty-three. Who sends from four forty-three? Only the server, in its replies. The request comes from five one five four four, so the rule doesn't match it. It falls through to the implicit deny, the invisible last line from chapter one point two that drops everything not allowed."
- SHOW: «rule» the policy row glows; «source» "source port 443" gets an amber outline; «replies» a small reply chip
  "from :443" passes the rule ✓ (it matches replies); «request» a request chip "from :51544" slides along the rule;
  «match» dashed "no match" outline on the row; «implicit» a dashed last row "* Deny everything else" appears; «drops» the
  request chip drops with a **red** ✕ (a real fault: it should have been allowed).

b3 SAY: "The fix is a single word. The rule should say to port four forty-three, not from it: allow TCP to the booking server, port four forty-three. Ticket closed, in about ten seconds."
- SHOW: «fix» the row outlines; «single» "from source port" strikes (amber); «allow» the row retypes "Allow TCP to
  10.20.1.10 port 443"; «closed» the ticket's CLOSED stamp lands + chime (sfx `chime` on `closed`); «ten» the stopwatch
  "10 s" ✓.

b4 SAY: "One more thing about port numbers: they're a convention, not a law. Port eighty means web only because servers agree to listen there. An admin can run a web server on eighty-eighty, and it works exactly the same. That's why next-generation firewalls look at the traffic itself. For the exam, always assume the standard ports."
- SHOW: the log and card slide up and dim; «convention» a tag "convention, not law"; «eighty» a DoorBuilding door "TCP
  80 · web"; «agree» a small "agreed" handshake icon on its plate; «admin» an admin icon beside the building; «eighty-eighty» a second door "TCP 8080 · web" lights in the same building; «same» ✓ on both; «next-generation»
  chip "NGFW (1.2): inspects the traffic"; «standard» pill "Exam: assume standard ports".
- Phone: the two doors side by side at y 330–430 (no building), chips below.

### P1-8 · proto-field — Under the ports (`proto-field`, new; PacketBar)
Set: a PacketBar "IP header | payload" (desktop y 160–240; phone vertical x 50–490, y 120–420) with the IP header's small
fields "…", "Protocol", "Source", "Destination" and an empty dashed payload. A table frame "IP types" (empty) at the
bottom (desktop y 300–500; phone y 440–650).

b0 SAY: "Ports live inside TCP and UDP headers. But TCP and UDP are only two of the things an IP packet can carry. So how does the receiver know what's inside? Every IP header has a protocol field: a number that names the cargo."
- SHOW: «Ports» a TCP header block with two port fields fills the payload; «UDP» it swaps to a UDP header with two port
  fields; «things» the payload empties to a "?"; «receiver» a server icon at the right edge with "?"; «field» the
  Protocol field glows; «cargo» a "?" types in it.

b1 SAY: "Six means TCP. Seventeen means UDP. One means ICMP, the network's own message service. Network Plus calls these the IP types. In part two, you'll meet three more that build tunnels: forty-seven, fifty, and fifty-one."
- SHOW: «Six» the field shows 6, payload = TCP header with ports; table row "6 · TCP"; «Seventeen» 17, UDP header with
  ports, row "17 · UDP"; «One» 1, an ICMP block (dashed outline, no port fields), row "1 · ICMP"; «types» the table title
  "IP types"; «tunnels» three dim rows "part 2"; «forty-seven», «fifty», «fifty-one» light their numbers in turn (names
  stay hidden until part 2: "47 · ?", "50 · ?", "51 · ?").

b2 SAY: "Here's the part people get wrong. Only TCP and UDP have ports. ICMP has no port field at all, so there's no port for ping. A firewall rule for ping names the protocol itself: permit ICMP. If you ever catch yourself looking for the ping port, stop. There isn't one."
- SHOW: «wrong» an amber "mix-up" tag; «Only» a "Has ports?" column fills "Yes" on the TCP and UDP rows; «ICMP→icmp2»
  "No" on ICMP and on the three part-2 rows; «ping» a chip "ping → port ?" with the "port ?" struck (amber); «permit» a
  rule chip "permit icmp"; «stop» the struck chip pops away.

b3 SAY: "The table on the chapter's second page also lists a rarer one, SCTP, that you may see as a wrong answer. And in Lab eleven, you'll read this protocol field on real packets."
- SHOW: «table» the IP types table glows; «SCTP» a grey row "132 · SCTP (page 2)" joins the table, dim; «answer» it gets a small "distractor" tag;
  «eleven» a lab strip "Lab 11 · read the protocol field"; «packets» the PacketBar's protocol field flashes 6 → 17 → 1.

### P1-9 · tcp-udp — Why TCP or UDP? (`tcp-udp-pick`, new)
Set: two bins, "TCP" (desktop x 80–440) and "UDP" (x 520–880), y 300–500, titles only; four reason slots across the top
(desktop y 70–250, four cards 205 wide). Phone: reason cards are one full-width card at a time (y 60–230, the newest
replacing the last, with a "1 2 3 4" step row above), bins side by side y 270–650 (each 236 wide).

b0 SAY: "Chapter one point one compared the two. TCP is reliable: a handshake, acknowledgments, and resending anything lost. UDP just sends. So why does each service pick the one it does? There are four reasons, and they explain most of today's ports."
- SHOW: «compared» the bin titles light; «handshake» a mini three-arrow handshake on the TCP bin; «resending» a lost
  piece re-sent mini; «sends» a single arrow on the UDP bin; «four» four empty reason slots (phone: the step row).

b1 SAY: "Reason one: when every byte must arrive, in order, use TCP. A web page, an email, a file, a remote login. One missing piece and the result is broken."
- SHOW: «every» reason card 1 "Every byte must arrive → TCP"; chips drop into the TCP bin on «web», «email», «file»,
  «login»; «broken» a half-file icon with a gap flashes on a struck path into the UDP bin.

b2 SAY: "Reason two: when the exchange is tiny, or late is as bad as lost, use UDP. A DNS lookup is one question and one answer, and if it's lost, the client just asks again. A live voice call can't wait for a resend either."
- SHOW: «tiny» reason card 2 "Tiny, or late = lost → UDP"; «DNS» a DNS chip drops into the UDP bin; «question» a "Q" chip and an "A"
  chip blink on it; «lost#2→lost» the "A" chip fades; «again» a retry arrow loops on it; «voice» a phone chip "voice" drops into UDP; «resend» a struck clock on it.

b3 SAY: "Reason three: when there's nobody to shake hands with yet. A device asking for an address with DHCP doesn't know who the server is, so it calls out to everyone. TCP needs one known partner, so it can't work that way."
- SHOW: «nobody» reason card 3 "No partner yet → UDP"; «DHCP» a DHCP chip drops into UDP; «everyone» a ripple from a
  PC icon on the chip; «partner» the TCP bin's handshake mini shows "?" at the far end with an amber ✕.

b4 SAY: "Reason four: simple devices sending lots of small updates, where losing one isn't a disaster: time sync, which is NTP; monitoring, which is SNMP; and log messages, which is syslog. That gives you the set to learn. DNS, DHCP, TFTP, NTP, SNMP and syslog run over UDP. TFTP is a tiny file mover you'll meet in a few minutes. SIP, for phone calls, can use either. Almost everything else is TCP."
- SHOW: «simple» reason card 4 "Small, constant updates → UDP"; «time» NTP chip → UDP; «monitoring» SNMP chip →
  UDP; «log» syslog chip → UDP; «set» the UDP bin glows; the six chips light in order on «DNS→s1», «TFTP→s3» (a TFTP
  chip drops in now), «SNMP#2→s5», «syslog#2→s6»; «tiny→tiny4» the TFTP chip gets a tag "file mover, soon"; «SIP» a SIP
  chip "SIP: phone calls" straddles both bins; «TCP→tcp4» the
  TCP bin glows "everything else".

b5 SAY: "A memory aid: UDP is for the quick, the constant, and the clueless. Quick lookups, constant small updates, and clueless new devices that don't have an address yet."
- SHOW: «aid» an empty pill outline under the bins; «quick#2→quick» the DNS chip pulses; «constant#2→constant» NTP,
  SNMP and syslog pulse; «clueless#2→clueless» DHCP pulses; «address» pill
  "UDP: quick · constant · clueless" under the bins.

b6 PIN exam SAY: "On the exam: DNS, DHCP, TFTP, NTP, SNMP and syslog use UDP. Almost everything else on the list uses TCP, and SIP can use either."

### P1-10 · ping-fail — ICMP, and the ping that lies (`ping-fail`, new)
Set: a tech's laptop at the left, an internet cloud, a company firewall (KIT Firewall), a web server at the right
(desktop y 250 row; phone a vertical column: laptop y 600, cloud y 470, firewall y 340, server y 200). Three empty
message cards in the top band (desktop y 60–150, 3 × 280; phone they replace each other in y 40–150).

b0 SAY: "Now ICMP. It doesn't carry your data. It carries reports about the network itself, riding straight inside IP, with no TCP, no UDP, and no ports. You already know its most famous messages."
- SHOW: «ICMP» a dashed-outline ICMP chip at the laptop; «data» a data chip next to it is struck; «reports» the ICMP chip
  gets an envelope icon "report"; «IP» it nests inside an IP bar with an empty Layer-4 slot; «ports» the slot shows
  "no ports"; «messages» the three message cards outline.

b1 SAY: "Echo request and echo reply: that's ping, asking are you there, and getting yes back. Time exceeded: a router dropped a packet whose time to live ran out, which is how traceroute maps a path. And destination unreachable: a router has no route to that network, or can't deliver to the host."
- SHOW: «Echo» card 1 "Echo request / reply → ping"; «are» an echo chip travels laptop → server (no firewall rule yet:
  the firewall is drawn open); «yes» a reply chip returns ✓; «Time» card 2 "Time exceeded → traceroute"; «dropped» a packet falls off a mini three-hop path; «traceroute» a
  mini path of three hops with a TTL counter 3 → 2 → 1 → 0 under the top band; «destination» card 3 "Destination
  unreachable"; «route» a router glyph on the mini path shows "no route" with an amber ✕; «host» a host icon beside it gets
  "can't deliver".

b2 SAY: "Here's a puzzle that fools new techs. You ping a company's web server, and every ping times out. Yet the website loads perfectly in your browser. Is the server down? No."
- SHOW: «puzzle» the mini path fades, a puzzle-piece tag appears, the firewall closes; «ping» echo chips leave the laptop; «times» they stop at the firewall
  (neutral ✕ ×3) and a terminal box types "Request timed out." ×3; «website» a browser box beside the laptop loads the
  page ✓; «down» a "?" over the server; «No» the server's power LED blinks green with ✓.

b3 SAY: "The browser uses TCP four forty-three, which the company's firewall allows. Ping uses ICMP, protocol one, and many companies block it at the edge, so outsiders can't easily map which addresses are alive. A failed ping proves less than people think. It tells you ICMP didn't get through. Nothing more."
- SHOW: «browser» a TCP chip "TCP 443" passes the firewall ✓ (rule chip "allow TCP 443"); «ICMP→icmp3» an ICMP chip
  "protocol 1" leaves the laptop; «block» it stops at a rule chip "deny ICMP from the internet" (neutral ✕); «map» a magnifier sweeps a grid of
  address dots; «failed» pill "A failed ping = ICMP didn't get through"; «Nothing» tag "nothing more".

b4 SAY: "In Lab eleven, you'll open a ping in Packet Tracer and see it for yourself: an IP header, protocol one, and no port section at all. That's the foundations done. From here, it's the services themselves, one job at a time."
- SHOW: «eleven» lab strip "Lab 11 · open a ping"; «ping→ping4» a PDU icon opens on the strip; «header» a mini PacketBar "IP header"; «one→p1b» its field "Protocol:
  1"; «port» a dashed empty block "Layer 4: none"; «foundations» the strip fades; «services» a small "services" heading; «job» three service icons (terminal, folder, envelope) slide in as a preview row.

### P1-11 · remote-access — Remote access: 22, 23, 3389 (`remote-doors`, new)
Set: Dana's desk PC at the left (desktop (110,300)); R1 in a "closet" outline at the right (desktop x 700–900, y
200–400) drawn as a DoorBuilding variant with a door column (empty); a switch midpoint (430,300) on the path. Phone:
Dana's PC (90,580), switch (270,470), R1 closet (296–516, 120–400) with its door column; top band y 40–110 for tags.

b0 SAY: "First job: managing devices from your desk. Routers and servers live in closets, and you reach them over the network. Either as a command line, where you type and it prints text, or as a whole graphical desktop."
- SHOW: «desk» Dana's PC glows; «closets» the closet outline draws; «network» the path draws PC → switch → R1;
  «command» a terminal window "R1>" over the PC; «prints» a line of text types in it; «desktop» a small desktop window
  thumbnail beside it.

b1 SAY: "The original command-line tool is Telnet, on TCP twenty-three. It comes from a time when networks were trusted, so it sends everything as plain text: every command, and your username and password. Anyone capturing traffic on the path reads the password straight off the screen."
- SHOW: «Telnet» door 1 on R1 "TCP 23 · Telnet"; «twenty-three» its plate types; «trusted» a faded "1969" tag on the
  door; «plain» a chip leaves the PC showing readable text "Password: Spring2026"; «password» the chip's text sharpens;
  «capturing» an eavesdropper icon with a capture window appears at the switch; «screen» the capture window shows
  "Password: Spring2026" in **red** (a real fault: an exposed password).

b2 SAY: "Think of Telnet as a postcard: everyone who handles it can read it. The replacement is SSH, Secure Shell, on TCP twenty-two, and it's a sealed letter. Before anything else, the two ends set up an encrypted session, and only then do you log in. So your password crosses the network encrypted, and so does everything after it."
- SHOW: «postcard» the chip morphs into a postcard icon; «read» the eavesdropper's eye pulses; «SSH» door 2 "TCP 22 ·
  SSH"; «twenty-two» its plate types; «sealed» an envelope icon with a seal; «encrypted» a lock tube forms PC ↔ R1;
  «log» a login chip travels inside the tube; «everything» the capture window shows scrambled text (neutral).

b3 SAY: "SSH also checks who you're talking to. Every SSH server has a key pair. The first time you connect, you're shown a short summary of its public key, called a fingerprint, and your computer remembers it. If a different machine ever pretends to be that server, you get a warning. That's checking the seal before you open the letter."
- SHOW: «checks» R1 glows; «key» a key-pair icon on R1; «connect» an arrow PC → R1 draws; «summary» a short hash chip
  leaves R1; «fingerprint» a fingerprint card "SHA256:4f…c1" on Dana's
  screen; «remembers» a saved list "R1 ✓"; «pretends» an impostor router slides into R1's place; «warning» an amber
  warning on Dana's screen "fingerprint changed!"; «seal» the impostor slides out and the envelope's seal glints.

b4 SAY: "File one more thing away: SSH's port also carries file transfers. SFTP runs inside SSH, so it's twenty-two as well. Hold that thought; it comes back in the next scene."
- SHOW: «File→file0» a file chip appears at the PC; «file#2→file» it enters the SSH tube; «SFTP» a label "SFTP = file transfer inside SSH"; «twenty-two→tt4» door 2's
  name adds "+ SFTP"; «next» a "→ next scene" tag.

b5 SAY: "Now the graphical one. RDP, the Remote Desktop Protocol, is built into Windows and runs on TCP thirty-three eighty-nine. You see the other computer's whole desktop, and help desks live on it. It's encrypted, but it's one of the most attacked services on the internet. Attackers scan for thirty-three eighty-nine all day and guess passwords. So the rule is simple: never leave it open to the internet. Reach it over a VPN."
- SHOW: the closet swaps to a Windows server "Records" with door 3 "TCP 3389 · RDP"; «RDP» door 3; «thirty-three» its
  plate types; «desktop#2→desk5» the desktop thumbnail on Dana's PC mirrors Records' screen; «help» a headset icon;
  «encrypted→enc5» a small lock on the door; «attacked» an internet cloud appears at the far side with scanner dots; «Attackers» the dots
  move toward 3389; «guess» "***" password chips bounce; «never» a firewall rule chip "deny TCP 3389 from the internet"
  stops them (neutral ✕); «VPN» a laptop at "home" connects through a VPN tube, its RDP chip passes ✓.
- Phone: the internet cloud takes the top band; the firewall chip sits between it and the server.

b6 SAY: "You may also see VNC, on fifty-nine hundred: a remote desktop that works on any operating system. Its built-in protection is weak, so it's normally reached through SSH or a VPN, too."
- SHOW: «VNC» a grey door "TCP 5900 · VNC (page 3)"; «any» three OS icons; «weak» an amber "weak" tag; «SSH→ssh6» a small
  tube wraps the VNC chip.

b7 SAY: "Put together, that's Dana's management policy. Switches and routers: SSH only, with Telnet turned off. Windows machines: RDP only from inside the clinic, or over the VPN. And at the edge, no inbound twenty-two, twenty-three or thirty-three eighty-nine from the internet at all. In Lab twelve, you'll set up Telnet on R1 first, see what it exposes, and then switch it to SSH."
- SHOW: the scene clears to a policy card "Dana's management policy" (desktop x 120–840; phone full width y 120–520);
  «policy» card title; «only» row 1 "Switches, routers: SSH only, Telnet off"; «Windows» row 2 "Windows: RDP from the
  clinic"; «VPN→vpn7» it adds "or VPN only"; «edge» row 3 "Edge: no inbound …"; three crossed doors type into it on
  «twenty-two→n22», «twenty-three→n23», «thirty-three→n3389»; «twelve» a lab strip "Lab 12 · Doors Only Where
  Needed" under the card; «Telnet#2→tel7» a Telnet door icon on the strip; «SSH#2→ssh7» it swaps to an SSH door.

### P1-12 · file-transfer — Moving files: 20/21, 22, 69, 445 (`file-movers`, new; MsgLadder)
Set: the comparison card outline "Four file movers" with four empty column headers and row labels (desktop x 60–900,
y 330–510; phone: four protocol rows, y 420–650, each two lines). The ladder area above it (desktop y 60–320, client
x 170, FTP server x 790; phone y 40–400, actors x 90 / 450).

b0 SAY: "We're about halfway through today. Next job: moving files. Four protocols on the list do it, and for each one you should be able to say three things. Does it need a login? Is it encrypted? And is it TCP or UDP?"
- SHOW: «halfway» a small progress ring fills to half; «files» card title; «Four» the four headers appear as blanks "1 2 3 4"; «list→list0» four small door icons
  above them; «three» three empty row-label slots; «login» row label "Login?"; «encrypted»
  row label "Encrypted?"; «UDP» row label "Transport".
- Phone: the three questions as a header line "Login? · Encrypted? · TCP or UDP?" over the four rows.

b1 SAY: "FTP, the File Transfer Protocol, is old and still everywhere, and it's odd: it uses two connections. The control connection goes to TCP twenty-one. You log in there, and send commands: list this folder, get this file. That connection stays open for the whole session."
- SHOW: «FTP» header 1 "FTP"; «old» a dusty "old" tag on it; «odd» an amber "odd" tag; «two» two empty lanes on the ladder "control" / "data"; «control» arrow client → server
  "TCP 21 · control"; «log» a "USER / PASS" chip rides it; «list» "LIST" chip; «get→get1» "RETR file" chip; «open» lane 1
  stays lit; «session» a session bar runs along lane 1.

b2 SAY: "Every file, and even every folder listing, then travels on a separate data connection. In the original active mode, the server opens it, from its port twenty, back to the client. Client firewalls hate that, so almost everyone uses passive mode: the server names a high port, and the client connects to it."
- SHOW: «file» a file icon at the server; «separate» lane 2 lights; «active» label "Active mode"; «twenty» a dashed arrow server ":20" → client; «hate» it
  stops at a small client-side firewall (neutral ✕); «passive» label "Passive mode"; «names» a chip from the server "use
  a high port"; «connects» an arrow client → server high port ✓.

b3 SAY: "And the big weakness: FTP sends the login and the files as plain text, just like Telnet. Its secure cousins have confusing names, so slow down here. SFTP is not FTP with security bolted on. It's a different protocol that runs inside SSH, which is why it's twenty-two, with no second connection. FTPS is the other one: ordinary FTP wrapped in TLS, the same encryption that secures web pages, coming up in a few minutes. It isn't on this objective's port list."
- SHOW: «weakness» the "USER / PASS" chip shows "PASS cisco" in **red** (an exposed password); «Telnet» a small postcard icon (the Telnet callback) on the chip;
  «cousins» two name cards "SFTP" and "FTPS" side by side above the card; «SFTP→sftp» card 1 outlines; «bolted» a struck
  "FTP + lock" icon beside it; «runs» card 1 fills "inside SSH"; «SSH» an SSH tube under it "TCP 22"; «second» tag "no data connection"; «FTPS→ftps» card 2 outlines; «TLS» it fills "FTP + TLS"; «web» a small "TLS: see web, next" tag; «objective's» tag "not on the list".
- Phone: the two name cards replace the ladder area (y 120–380), stacked.

b3b SAY: "If you remember one line, make it this one: SFTP, SSH, twenty-two. Same door."
- SHOW: «line» pill "SFTP = SSH = 22"; «twenty-two» header 2 "SFTP" fills with "TCP 22"; «door» a door icon "22" rings.

b4 SAY: "Here's a quick one before the next protocol. A brand-new IP phone powers on, and it has to download its settings file from a server before it can do anything. It has no account anywhere. Which file protocol could it use?"
- SHOW: the name cards fade; «phone» an IP phone icon with a spinner (ladder client side); «settings» a file icon
  "phone.cfg" at the server; «account» tag "no account" on the phone; «protocol#2→fp» the four headers pulse in turn
  (three named, one blank).
- (Spoken guess G2. The answer is the next beat.)

b5 SAY: "TFTP, the Trivial File Transfer Protocol, on UDP sixty-nine. Nice work if you got there by ruling out everything that needs a login. TFTP has no login at all, no folder listings, and no encryption. You can only get a file by its exact name, or put one. That's exactly why booting devices use it: a phone fetching its settings, a switch loading firmware, a computer starting up from the network. And admins use it to back up router configurations."
- SHOW: «TFTP» header 3 "TFTP"; «sixty-nine» "UDP 69"; «ruling» FTP and SFTP headers get small "login" tags and dim;
  «login#2→nologin» TFTP's Login cell "No"; «listings» a struck "LIST" chip; «encryption» Encrypted cell "No"; «get→get5»
  a "get phone.cfg" chip travels to the phone ✓; «put» a "put" arrow the other way; «booting» a boot icon on
  the phone; «settings→set5» its spinner stops ✓; «firmware» a switch icon gets a file; «network» a PC icon "boot from
  the network"; «configurations» a router icon with a backup file "R1-confg".

b6 SAY: "Because anyone who knows a file's name can fetch it, TFTP belongs only on trusted internal networks. In Lab eleven, you'll back up R1 with TFTP, then open the backup and find something in it that should worry you."
- SHOW: «anyone» a stranger icon fetches "R1-confg" (amber); «trusted» a dashed "inside only" zone around the server;
  «eleven» lab strip "Lab 11 · back up R1 with TFTP"; «backup» a file icon "R1-confg" on the strip; «worry» the backup file gets an amber "!".

b7 SAY: "Last file mover: SMB, Server Message Block, on TCP four forty-five. It's Windows file sharing: every mapped drive and shared folder, and most NAS boxes. You open and edit a file right where it sits, and it locks the file so two people can't save over each other. Never let four forty-five reach the internet. In twenty seventeen, the WannaCry ransomware spread worldwide through exactly that door."
- SHOW: «SMB» header 4 "SMB"; «forty-five» "TCP 445"; «Windows» a folder icon "S: shared drive"; «NAS» a NAS glyph
  (Glyph 'disks'); «edit» a document opens in place; «locks» a lock badge on it, a second user sees "read-only";
  «Never» a rule chip "deny TCP 445 from the internet"; «WannaCry» a world strip where a worm hops between exposed PCs in
  **red** (a real fault: infected machines).

b8 SAY: "And watch this pair, because it costs more exam points than any other: four forty-three and four forty-five. Four forty-three is the padlock, the secure web. Four forty-five is the folder, shared drives. Padlock, folder. Say it out loud once."
- SHOW: «pair» two empty door outlines; «points» an exam tag "− points"; «forty-three→d443» door "TCP 443";
  «forty-five→d445» door "TCP 445" and an amber "≠"; «padlock» a padlock icon on 443; «folder»
  a folder icon on 445; «padlock#2→pad2» 443 pulses; «folder#2→fold2» 445 pulses; «loud» pill "443 padlock · 445 folder".

b9 SAY: "Here are all four side by side. FTP: twenty and twenty-one, TCP, a login, not encrypted. SFTP: twenty-two, TCP, a login, encrypted. TFTP: sixty-nine, UDP, no login, not encrypted. And SMB: four forty-five, TCP, a login, and it can be encrypted."
- SHOW: the ladder fades and the card fills the frame; each column's cells type with it: «FTP→c1», «SFTP→c2»,
  «TFTP→c3», «SMB→c4» (cells 0.3 s apart).
- Phone: four two-line rows: "FTP · TCP 20/21" / "Login: yes · Encrypted: no"; "SFTP · TCP 22" / "Login: yes ·
  Encrypted: yes"; "TFTP · UDP 69" / "Login: no · Encrypted: no"; "SMB · TCP 445" / "Login: yes · Encrypted: can be"
  (words, never ✓/✗ only).

b10 PIN exam SAY: "On the exam: SFTP runs inside SSH on twenty-two. FTPS is FTP over TLS. TFTP is UDP sixty-nine, with no login. And four forty-five is SMB, not HTTPS."

### P1-13 · web-email — Web and email: 80, 443, 25, 587 (`web-mail`, new; MsgLadder)
Set: a browser (left, x 170) and the booking server (right, x 790) as MsgLadder actors, the server as a two-door
DoorBuilding (doors empty). Phone: actors x 90 / 450, ladder y 160–470, the doors as two plates under the server actor.

b0 SAY: "Next, the web. HTTP, on TCP eighty, is how a browser asks for pages and a server sends them back. On its own it's plain text: anyone in the path can read the page, or even change it. HTTPS is the same HTTP, carried inside an encrypted TLS session, on TCP four forty-three. Here's what happens when you connect."
- SHOW: «HTTP» door 1 "TCP 80 · HTTP"; «asks» a "GET /" chip browser → server; «back» a page chip returns; «plain» the
  page chip's text is readable; «change» a small hand edits it (amber); «HTTPS» door 2 "TCP 443 · HTTPS"; «TLS» an empty
  tube outline between the actors; «connect» the ladder's lifelines draw.

b1 SAY: "One: the browser connects to four forty-three. Two: the server sends its certificate, a digital ID card that proves it really is the booking site, and the browser checks that a trusted authority issued it and that it hasn't expired. Three: the two sides agree on encryption keys. Four: only now does ordinary HTTP happen, inside the encrypted session. The padlock in the address bar means all of that worked."
- SHOW: «One→s1» arrow 1 "connect → TCP 443"; «Two→s2» arrow 2 "certificate" starts; «certificate» a certificate card slides from the server;
  «ID» an ID-card icon on it; «booking» it types "booking.brightwater.example";
  «authority» a CA badge on it ✓; «expired» a date chip "valid until 2027" ✓; «Three→s3» arrow 3 "keys"; «agree» key icons meet in the
  middle; «Four#2→s4» the tube fills in; «ordinary» a "GET /book" chip inside the tube; «padlock» an address bar above
  the browser shows a padlock; «worked» a ✓ burst on it.
- Phone: the certificate card shows two lines ("Certificate:" / "booking.brightwater…" clipped with an ellipsis is NOT
  allowed: use "booking site" on phone).

b2 SAY: "Today almost every site uses HTTPS. Port eighty usually stays open for one job only: to tell the visitor, use HTTPS instead, and send them on to four forty-three. So a customer who types the address without the S touches port eighty first, then four forty-three."
- SHOW: «HTTPS→https2» door 2 glows; «eighty» door 1 outlines; «visitor» a visitor icon at the browser; «instead»
  door 1 shows a sign "→ use HTTPS"; «send» a redirect arrow 80 → 443; «types» the
  address bar types "http://booking…" (no S); «first» a chip hits door 1; «then» it moves to door 2 ✓.

b3 SAY: "Now email. Sending mail and reading your inbox are different protocols, and this objective is about sending. Follow one reminder email. Dana types, Max is due for his rabies shot, and taps Send."
- SHOW: «email» the scene swaps (0.5 s dissolve) to a mail map: Dana's phone (left), the clinic's mail server, the owner's
  provider's mail server, the owner's inbox (right) (desktop row at y 300; phone a vertical column y 120 / 280 / 440 /
  590); «Sending» an arrow label "send"; «reading» a dim label "read (not on this list)" by the inbox; «reminder» an
  email chip at the phone; «Max» it types "Max is due for his rabies shot"; «Send→sendit» the chip lifts off the phone.

b4 SAY: "Her phone hands it to the clinic's own mail server, on TCP five eighty-seven. That's called submission: she has to log in, and the connection is encrypted. Network Plus calls it SMTPS."
- SHOW: «hands» the chip travels phone → clinic server; «eighty-seven» a door on the clinic server "TCP 587"; «log» a
  login chip; «encrypted» a lock tube around that hop; «SMTPS» label "SMTPS 587" on the hop.

b5 SAY: "Then the clinic's server looks up the owner's mail server in DNS, and hands the message over on TCP twenty-five. That's SMTP, the Simple Mail Transfer Protocol: mail servers talking to each other."
- SHOW: «DNS» a small DNS chip "where's their mail server?" and its answer; «over» the email chip travels clinic server
  → provider server; «twenty-five» a door "TCP 25" on the provider's server; «SMTP» label "SMTP 25" on the hop; «talking»
  tag "server ↔ server".

b6 SAY: "Why doesn't her phone just use twenty-five? Because many internet providers block twenty-five from homes and phones, to stop infected computers sending spam. Five eighty-seven, with a login, means only real customers can send. So: twenty-five, server to server. Five eighty-seven, your device to your own server."
- SHOW: «phone» a dashed path phone → "TCP 25"; «block» an ISP block on it (neutral ✕); «spam» a spam-bot icon with a
  neutral ✕; «login» the 587 hop's login chip pulses; «So» a summary card types "25: server ↔ server"; «eighty-seven#2→e87»
  "587: your device → your server".

b7 SAY: "A heads-up on that name. In the real world, five eighty-seven starts plain and then switches on encryption, and the name SMTPS more strictly belongs to port four sixty-five. But the exam pairs SMTPS with five eighty-seven, so that's your answer. And the owner reads the email later with a different protocol, IMAP or POP three, which aren't on this list."
- SHOW: «heads-up» an amber tag; «plain→plain7» chip "587: starts plain"; «switches» it adds "then STARTTLS";
  «SMTPS→smtps7» a "name" tag; «sixty-five» a grey chip "465: also
  called SMTPS"; «exam» pill "Exam: SMTPS = 587"; «reads» the inbox opens; «IMAP» a grey chip "IMAP · POP3: reading mail
  (not on the list)".

### P1-14 · dns-dhcp — Names and addresses: 53, 67/68 (`dora-ladder`, new; MsgLadder)
Set: a strip of three quiet-service icons at the top (DNS, DHCP, NTP; desktop y 50–110; phone y 40–100).

b0 SAY: "Now the three quiet services every network runs. Users never think about them, until one breaks and everything seems to break at once. First, DNS, on port fifty-three: it turns names, like records dot clinic dot local, into addresses."
- SHOW: «three» the three icons light; «breaks» all three flicker; «DNS» the DNS icon enlarges into the stage;
  «fifty-three» a "53" plate; «names» a chip "records.clinic.local"; «addresses» it resolves to "192.168.10.10".

b1 SAY: "What's new today is that DNS uses both transports. Ordinary lookups use UDP fifty-three: one small question, one small answer, and if it's lost, the client asks again. Zone transfers use TCP fifty-three. A zone transfer copies a whole set of DNS records from a main server to a backup one, and that has to arrive complete. TCP is also used when an answer is too big for one UDP message."
- SHOW: «both» two doors "UDP 53" / "TCP 53" on a DNS server (the ports-map pair, called back); «lookups» the UDP door
  glows; «question» a Q chip through it; «answer» an A chip back; «again» a retry arrow; «Zone» a "zone transfer" label; «copies» a stack of record cards
  appears; «main» a main server under it; «backup» it flows to a backup server through the TCP door; «complete» ✓; «big» an oversized answer chip switches to the TCP door.

b2 SAY: "Second, DHCP, the Dynamic Host Configuration Protocol. It hands each device its address, mask, default gateway and DNS server. And unusually, it fixes the port at both ends. The server listens on UDP sixty-seven. The client listens on UDP sixty-eight."
- SHOW: the DNS stage shrinks to its icon; «DHCP» the ladder draws: "New exam PC" (left) and "DHCP server" (right);
  «address» four dim chips on the server "IP · mask · gateway · DNS"; «both→both2» both lifeline heads get empty port tags;
  «sixty-seven» the server's tag "UDP 67 · server"; «sixty-eight» the PC's tag "UDP 68 · client".

b3 SAY: "Watch a new exam-room PC join. It has no address yet, so it starts with a broadcast: a message to every device on the local network. That's Discover. It goes from address all zeros, port sixty-eight, to the everyone address, all two fifty-fives, port sixty-seven. Is there a DHCP server here?"
- SHOW: «exam-room» the PC glows; «broadcast» a ripple from it; «every» two other PCs at the left edge flash as it
  reaches them; «Discover» arrow 1 "Discover" (broadcast style); «zeros» a field chip "From 0.0.0.0 :68"; «fifty-fives»
  "To 255.255.255.255 :67"; «here» a "?" bubble on the arrow.
- Phone: the two field chips stack under arrow 1, each one line (19 units, mono).

b4 SAY: "Offer: a server answers, on port sixty-eight: you can have dot one hundred. Request: the PC broadcasts, I'll take it, so any other server that made an offer knows it wasn't chosen. And Acknowledge: the server confirms, and the PC starts using the address. Discover, Offer, Request, Acknowledge: DORA."
- SHOW: «Offer» arrow 2 "Offer: 192.168.10.100" to ":68"; «Request» arrow 3 "Request: I'll take it"; «broadcasts» a
  broadcast ripple on it; «other» a ghost second server fades in at the far right;
  «chosen» the ghost server gets "not chosen"; «Acknowledge» arrow 4 "Acknowledge"; «using» the PC's
  label "192.168.10.100" ✓; «DORA» the four arrows' initials glow and a pill "D · O · R · A".

b5 SAY: "Keep one word from that: broadcast. Ordinary one-to-one traffic, like a web request, is called unicast. A broadcast goes to every device on the local network, and routers don't pass it on. That's why a DHCP server on another network needs a router set up as a DHCP relay. Part two covers all four traffic types."
- SHOW: «broadcast→bc5» a word card "broadcast"; «unicast» a single arrow PC → server with a card "unicast"; «routers»
  a ripple stops at a router wall (neutral); «another» a second network outline with a DHCP server beyond the router; «relay» the router gets a "DHCP relay" tag and forwards one unicast arrow to
  a remote DHCP server; «four» a chip "four traffic types: part 2".

b6 PIN exam SAY: "On the exam: DNS is fifty-three, UDP for lookups and TCP for zone transfers. DHCP is UDP sixty-seven for the server and sixty-eight for the client: Discover, Offer, Request, Acknowledge."

### P1-15 · ntp — Time: NTP 123 (`ntp-time`, new)
Set: the quiet-service strip with DNS and DHCP ticked; four device clocks showing different times (desktop y 200–300;
phone 2×2 grid y 160–360).

b0 SAY: "Third quiet service: time. NTP, the Network Time Protocol, on UDP one twenty-three, keeps every clock in sync, usually to within a few milliseconds. Memory aid: one, two, three, keep time."
- SHOW: «time» the NTP icon lights; «NTP» a door "UDP 123 · NTP"; «sync» the four clocks snap to the same time;
  «milliseconds» a tag "≈ ms"; «Memory» pill "1 · 2 · 3, keep time".

b1 SAY: "It works as a ladder of strata. Stratum zero is a reference clock, an atomic clock or a GPS receiver. A stratum one server is wired directly to one. A stratum two server learns its time from stratum one, and so on down. In Lab thirteen, Records becomes the clinic's time server, and R1 ends up at stratum two."
- SHOW: «strata» a four-level pyramid outline (clocks fade); «zero» level 0 "atomic clock / GPS"; «one→st1» level 1 "a
  server wired to it"; «two→st2» level 2 "learns from 1"; «down» level 3 dots; «thirteen» lab chip "Lab 13"; «Records» a Records icon
  takes the level-1 slot (Packet Tracer's server acts as stratum 1); «R1» an R1 icon at level 2.

b2 SAY: "Why should a network tech care about a few seconds? Three reasons. Logs: when an incident spans a firewall, a switch and a server, you line their logs up by time, and wrong clocks scramble the story. Logins: Windows domain logins fail if a computer's clock is more than five minutes off. And certificates, which brings me to a puzzle."
- SHOW: «care» the pyramid shrinks left; «three» three slots; «Logs» card 1; «incident» three log strips (firewall, switch, server) appear; «line» they slide to align;
  «scramble» they
  misalign (amber); «Logins» card 2; «five» a "± 5 min" badge; «certificates» card 3 outlined, empty; «puzzle» a "?".
- Phone: one card at a time in y 120–380, the strips under it.

b3 SAY: "A vet's laptop comes back from repair, and suddenly every secure website says your connection is not private. Plain HTTP pages load fine. Other PCs are fine. DNS works. So which of today's services is broken on that laptop?"
- SHOW: «repair» a laptop with a wrench badge; «private» its browser shows a warning page in **red** (a real fault);
  «Plain» an HTTP page ✓ beside it; «Other» two other PCs ✓; «DNS» the DNS icon ✓; «broken» a "?" over the strip.
- (Spoken guess G3. The answer is the next beat.)

b4 SAY: "Time. The repair shop replaced the motherboard battery, and the clock now says January, two thousand one. HTTPS checks every certificate's dates against the local clock, so every certificate looks not yet valid. Turn on automatic time, let NTP sync, and every site works again. If you spotted that only HTTPS failed and asked what all HTTPS sites share, that's real troubleshooting."
- SHOW: «Time→time4» the NTP icon glows; «battery» a battery icon on the laptop; «January» the laptop clock "Jan 2001";
  «dates» card 3 fills: a certificate "valid from 2025" vs the clock "2001" with an amber ≠; «valid» "not yet valid"
  in red; «sync→sync4» the clock snaps to today ✓; «works» the browser shows the padlock ✓ (chime on `works`); «spotted» a
  list "HTTPS: ✗ · HTTP: ✓"; «share» a chip "what do they share?"; «troubleshooting» it gets a ✓.

### P1-16 · log-final — Reading Dana's log (`log-read`, reused)
Set from frame 1: the LogLines window with the first entry (the fixed booking line, now `ALLOW` with ✓) and four empty
entry rows. Desktop entries 60 units apart (y 120 / 180 / 240 / 300 / 360) with a decode band at y 420–500 for the active
entry; phone: two lines per entry, five entries would not fit, so the phone shows the ACTIVE entry large (y 130–220) with
the earlier ones as one-line summaries above it ("3389 · RDP probe · denied ✓") and the decode band at y 560–650.

b0 SAY: "Let's finish where we started, with Dana's firewall log, because by now you can read all of it. Here are four more lines from Monday."
- SHOW: «finish» the first entry glows ("ALLOW … :443" ✓); «read» it settles; «four» the four entries type quickly
  (0.4 s apart), each with an empty decode slot.

b1 SAY: "Line one. From a stranger on the internet, to the clinic's public address, on TCP thirty-three eighty-nine. That's someone knocking on Remote Desktop, hoping it's open. Denied, and it should stay denied."
- SHOW: «one→l1» entry 1 becomes active; «stranger» a bracket under the source "internet stranger"; «public» a bracket
  under the destination "clinic (R1)"; «thirty-three» it adds "3389 = RDP"; «knocking» a knock icon; «Denied» a neutral
  ✕ in the decode slot + "keep it" ✓.

b2 SAY: "Line two. The same stranger, now trying TCP four forty-five. Padlock or folder? Folder: Windows file sharing, the WannaCry door. Denied. Good."
- SHOW: «two→l2» entry 2 active; «forty-five» bracket "445"; «Padlock» a padlock and a folder icon flash side by side;
  «folder#2→fold2» the folder wins "445 = SMB"; «WannaCry» a tiny worm icon; «Good» neutral ✕ + ✓.

b3 SAY: "Line three. Records, from a temporary port, to an outside address on UDP fifty-three. That's a DNS lookup going out, and it's allowed. That address, one dot one dot one dot one, is a special one. We'll meet it again in part two."
- SHOW: «three→l3» entry 3 active; «temporary» bracket ":50877 temporary"; «fifty-three» bracket "UDP 53 = DNS";
  «allowed» ✓; «special» "1.1.1.1" gets a small star; «two→pt2» tag "part 2".

b4 SAY: "Line four. ExamRoom, trying to reach a server on the internet, on TCP twenty-three. That's Telnet: a plain-text login leaving the building. Dana's policy blocks it, and she'll go and find out who's using Telnet, and move them to SSH."
- SHOW: «four→l4» entry 4 active; «ExamRoom» bracket "ExamRoom"; «twenty-three» "23 = Telnet"; «plain-text» a postcard
  icon; «blocks» neutral ✕; «find» a magnifier over ExamRoom; «SSH» a chip "→ SSH 22".

b5 SAY: "Look at what you can do now. Read any log line, write a rule against the right port, and name the service behind most of the numbers on the list."
- SHOW: «Look» all decode slots fill at once; «log» the entries glow in turn; «rule» the fixed rule chip "Allow TCP to
  … port 443" glows; «name» number chips 20 · 21 · 22 · 23 · 25 · 53 · 67 · 68 · 69 · 80 · 123 · 443 · 445 · 587 ·
  3389 rain into a tray "learned today" (chime on `name`).

### P1-17 · next1 — Part one, done (`part-map` closing)
visual: as P1-3 (same parts), current 0, doneCues ['d1' … 'd7'], moveCue 'move', nextItemCues ['n1' … 'n7'].

b0 SAY: "Here's the map again. Today: ports and the reply swap, the IP types, remote access, moving files, web and email, and the three quiet services. All done."
- SHOW: «map→here» the card; done ticks on «ports→d1», «swap→d2», «types→d3», «remote→d4», «files→d5», «email→d6»,
  «quiet→d7»; «done» chime.

b1 SAY: "Next class, part two: monitoring with SNMP and syslog, directories and databases, voice calls, tunnels, the four traffic types, the secure pairs, and the whole port list in one place."
- SHOW: «Next→move» "You are here" moves to part 2 (phone: part 1 folds, part 2 opens); its topics light on
  «monitoring→n1», «directories→n2», «voice→n3», «tunnels→n4», «four→n5», «secure→n6», «list→n7».

### P1-18 · homework1 — Homework (`class-plan` homework)
rowCues: ['p', 'l11', 'next']; pagesDesc: [['Port pair p1', 'pair'], ['TCP or UDP p2', 'table'], ['DORA p6', 'dhcp']];
lineCues: { l11: { desc: 'd11', opens: 'o11' } }; previewRows: true; labDesc as in the plan scene.

b0 SAY: "That's today's class. Your homework: read the first six pages of the chapter. The port pair, the TCP or UDP table on page two, and the DHCP steps are all there to study slowly."
- SHOW: «six→p» the pages row; its description types part by part on «pair», «table», «DHCP→dhcp».

b1 SAY: "Then Lab eleven, Every Door Has a Number, about forty-five minutes. You'll take an inventory of the Records server's services, then catch HTTPS, FTP, TFTP, a ping and a broadcast on the wire, and read the ports in each. It opens the file Lab ten saved. Its first step also asks for a couple of ports from part two, like syslog's: they're in the full table on page thirteen."
- SHOW: «eleven→l11» the Lab 11 row; «inventory→d11» its "~45 min · Ports on the wire" line types; «HTTPS» the row's moving bar restarts; «broadcast» a
  small "HTTPS · FTP · TFTP · ping · broadcast" tag types after the row's label (desktop right side; phone under the
  label in place of the bar caption); «opens→o11» its "opens brightwater-1-3-vpn.pkt" line types; «ten» a small chain icon "from Lab 10" on the row; «step» a tag outline appears on the row; «syslog's→syslog» a small tag on the row "syslog etc.: table on p13"; «thirteen»
  the tag pulses.

b2 SAY: "Then come back for part two: monitoring, tunnels, and who gets the packet. I'll see you there."
- SHOW: «two→next» the "Next class: video part 2" row; «packet» its description glows.

---

## Part 2

### P2-1 · open2 — Two tickets (`two-tickets`, new; TicketCard)
Set from frame 1: Dana's desk strip at the top (desktop y 40–110; phone y 30–100) with the policy card "Firewall policy
v1"; two empty ticket slots (desktop side by side x 60–450 / 510–900, y 140–500; phone stacked y 120–380 / 400–650).

b0 SAY: "Welcome back. Dana's firewall policy went live last night, and this morning two tickets are waiting. Ticket one: the clinic's new internet phones ring, and the call connects, but nobody can hear anything. Not a word, in either direction."
- SHOW: «Welcome» the desk strip glows; «live» the policy card gets a "LIVE" chip; «two→t2» the two ticket outlines
  pulse; «one→t1» ticket 1's title types "Phones ring, no sound"; «phones» a desk-phone icon in it; «connects» a call
  timer "00:12" ✓; «nobody» the sound waves between two phones are struck in **red** (a real fault); «direction» both
  arrows struck.

b1 SAY: "Ticket two: the tunnel to the cloud. The VPN says it's up: the two ends found each other and agreed on keys. But the booking system still can't reach the records server. Nothing passes through the tunnel at all."
- SHOW: «tunnel» ticket 2's title types "VPN up, nothing passes"; «up» a tunnel tube with an "UP" badge; «keys» two
  key icons meet ✓; «booking» a chip "booking → Records" approaches the tube; «Nothing» it stops at the tube's mouth with
  a **red** ✕; «all» the tube stays empty (its dashes stop moving).

b2 SAY: "Here's a clue. In both cases, Dana's policy opened the door everyone knows about. But both services need a second door. By the end of this class, you'll know which ones, and you'll fix both tickets."
- SHOW: «clue» a magnifier on the policy card; «door» each ticket gets "door 1 ✓" (no numbers yet); «second» each gets
  "door 2 ?" in amber; «which» the two "?" pulse; «fix» two empty ✓ slots on the tickets.

### P2-2 · title2 — Watching, Tunnels, and Who Gets the Packet (`title-icons`)
visual: `{ kicker: 'Network+ · Chapter 1.4 · Part 2', title: 'Watching, Tunnels, and Who Gets the Packet', sub: 'Monitoring, directories, voice, tunnels, traffic types, and the secure version of everything.', icons: ['eye', 'lock', 'queue', 'globe', 'server', 'door'] }`, cues `{ almost: 'two' }`.

b0 SAY: "This is chapter one point four, part two."
- SHOW: icons, kicker and title from frame 1; «two→almost» the sub fades in.
- Phone: title wraps to three lines ≤ 16 chars ("Watching,", "Tunnels, and Who", "Gets the Packet") at 44 units.

### P2-3 · map2 — The chapter map (`part-map`, current 1)
visual: as P1-3, current: 1, previewCue 'preview', itemCues ['i1' … 'i7'].

b0 SAY: "Here's where we are. Part one is behind you. Today: watching the network with SNMP and syslog, directories and databases, voice calls, tunnels, the four traffic types, and finally the secure version of everything, with the whole port list in one place."
- SHOW: «Here's→here» "You are here" on part 2 (part 1's card shows a ✓ and dims); «behind» part 1's ✓ pops;
  «Today→preview~3s» part 2's items at 35%; items to full on «SNMP→i1», «directories→i2», «voice→i3», «tunnels→i4»,
  «four→i5», «secure→i6», «list→i7».

### P2-4 · plan2 — Class plan (`class-plan` intro)
rowCues: ['prev1', 'prev2', 'prev3', 'today', 'p', 'l12', 'l13', 'quiz']; compactOther: true (part 1's three rows are
compact and dimmed as done); labSlots: { cue: 'labs' }; labDesc as in P1-4.

b0 SAY: "You've done part one, its pages, and Lab eleven. This video is today's class. Then your homework: pages seven to thirteen, and two more labs."
- SHOW: «one→prev1», «pages→prev2», «eleven→prev3» part 1's rows tick in turn; «video→today» today's row highlighted;
  «seven→p» "Read pages 7–13"; «labs» two dashed lab-row outlines.

b1 SAY: "Lab twelve, Doors Only Where Needed: you'll close every door the booking server doesn't need, and move R1 from Telnet to SSH. Lab thirteen, Keeping Watch: time, logs and SNMP for the clinic. Then the chapter quiz."
- SHOW: «twelve→l12» the Lab 12 row; «close» its "~55 min · Close doors, SSH not Telnet" line types; «Telnet» its opens
  line "opens brightwater-1-4-ports.pkt" types; «thirteen→l13» the Lab 13 row ("~50 min · Time, logs and SNMP"); «SNMP» its opens
  line "opens brightwater-1-4-locked.pkt"; «quiz».
- Phone: 3 compact done rows × 52 + 5 rows × 70 = 506 ≤ 522 (component change 2).

### P2-5 · snmp — Watching: SNMP 161 and 162 (`snmp-ward`, new; MsgLadder)
Set: a monitoring server "Monitoring server" at the left (desktop (150,300); phone (100,140)); three managed devices at
the right: a switch, R1, and a UPS battery icon (desktop x 760, y 160 / 300 / 440; phone a row at y 560: x 120 / 270 /
420). Lines between them drawn faint.

b0 SAY: "A network you can't see is a network you can't fix. Two protocols let one central system watch everything. SNMP reports how each device is doing. Syslog collects what each device says happened. SNMP first."
- SHOW: «see» the devices dim to 30%; «fix» a wrench icon struck; «central» the monitoring server's screen lights;
  «everything» the devices come back to full; «SNMP» a label "SNMP: how is each device doing?"; «Syslog» a label
  "Syslog: what happened?"; «first» the SNMP label rings, the syslog label dims.

b1 SAY: "The Simple Network Management Protocol has two roles. An agent runs on each managed device: a switch, a router, a printer, even a battery backup. A manager, also called the network monitoring system, or NMS, collects from all of them."
- SHOW: «roles» two role tags "agent" / "manager" (empty); «agent» agent badges on «switch», «router», a printer icon
  joins on «printer», the UPS on «battery» (each badge pops on its word); «manager» the monitoring server's label
  becomes "Manager (NMS)"; «collects» faint lines from every device to it brighten.

b2 SAY: "Each agent keeps what it can report in a MIB, a management information base. It's a tree of values, like the device's name, its uptime, each interface's traffic counters, and its temperature. Each value has a numeric ID, called an OID."
- SHOW: «MIB» a small tree grows beside R1 (desktop x 520–720, y 220–420; phone y 300–520); «tree» its branches
  draw; leaves on «name» "sysName = R1", «uptime» "sysUpTime", «counters» "ifInOctets", «temperature» "temperature";
  «OID» "1.3.6.1.2.1.1.5" types under the sysName leaf.

b3 SAY: "SNMP's two ports match its two directions. Polling: the manager asks an agent, get me interface one's traffic counter, and the agent answers. The agent listens on UDP one sixty-one. The manager can also set a value, like an interface's description."
- SHOW: the tree folds into R1; «directions» two lanes between manager and R1; «Polling» lane 1 label "polling";
  «asks» arrow "GET ifInOctets.1" manager → R1; «answers» a value "88,214,331" returns; «sixty-one» R1's port tag
  "UDP 161 · agent listens"; «set» an arrow "SET ifAlias" manager → R1.

b4 SAY: "Think of a vet hospital's overnight ward. A nurse walks the ward every hour and checks each patient's chart. That's polling, on one sixty-one. But if a patient suddenly gets worse, an alarm goes off right away, without waiting for the next round."
- SHOW: «ward» the devices morph into three beds (a ward outline), the manager into a nurse's station; «nurse» a nurse
  icon walks bed to bed; «chart» a chart clipboard on bed 1 with a mapping tag "= the MIB"; «polling→poll4» tag "= polling,
  UDP 161"; «worse» bed 2's monitor line spikes; «alarm» a bell rings on bed 2; «round» the nurse's next-round clock
  "next round: 4:00".
- Phone: three beds in a row at y 560, the nurse walking above them; mapping tags in the top band one at a time.

b5 SAY: "So here's the question. A fan fails inside a switch at three in the morning. Who starts that message, and which port does it go to?"
- SHOW: the ward morphs back; «fan» a fan icon on the switch stops in **red** (a real fault); «three» a clock "3:00
  a.m."; «starts» a "?" between the switch and the manager; «port» a chip "UDP ?".
- (Spoken guess G1. The answer is the next beat.)

b6 SAY: "The agent starts it, on its own, and sends it to the manager on UDP one sixty-two. That's called a trap: the bedside alarm. If you thought, the nurse isn't coming for an hour, so the device has to speak up, you've got the idea. Polls go to the agent on one sixty-one. Traps go to the manager on one sixty-two."
- SHOW: «agent→ag6» the switch glows; «own» an "on its own" tag; «sixty-two» an arrow switch → manager "TRAP: fan failed → UDP 162"; «trap» a word card
  "trap"; «alarm→al6» a small bell on the arrow; «nurse→nu6» a nurse icon with "next round: 4:00" greys out; «speak» a
  speech bubble on the switch; «idea» a ✓ on it; «Polls» a summary
  row "Polls → agent · UDP 161"; «Traps» "Traps → manager · UDP 162".

b7 SAY: "Now security. SNMP versions one and two-c protect access with a community string: one shared word, like a password, sent in plain text with every message. Lots of devices shipped with the defaults, public and private, and attackers still try those first. SNMP version three adds real usernames, authentication and encryption. And notice: version three still uses one sixty-one and one sixty-two. The security is in the version, not the port."
- SHOW: «security» a lock tag; «community» a chip "community: public" rides a GET arrow; «plain» an eavesdropper at
  the midpoint reads it, text in **red**; «defaults» two chips "public = read", "private = read + write"; «attackers» an
  attacker's GET "community: public" gets an answer (red: a real exposure); «three→v3» a v3 card; «usernames» it lists
  "user"; «encryption» it adds "auth · encryption" and the GET arrow goes inside a tube; «notice» the two port tags 161 / 162 reappear; «still#2→still» they
  ring (text-primary: "the same"); «version#3→ver7» pill "Security = version, not port".

b8 SAY: "In Lab thirteen, you'll play the manager yourself with Packet Tracer's MIB Browser, and read R1's name over one sixty-one."
- SHOW: «thirteen» lab strip "Lab 13 · Keeping Watch"; «manager→mgr8» a MIB Browser window on the strip; «name→nm8» its result
  "sysName = R1"; «sixty-one→l161» "UDP 161".

b9 PIN exam SAY: "On the exam: the agent is polled on UDP one sixty-one, and it sends traps to the manager on UDP one sixty-two. SNMP version three adds security on the same ports."

### P2-6 · syslog — Syslog 514 and its severities (`syslog-sev`, new)
Set: three devices at the left (switch, R1, firewall) and a "Syslog server" (Records) at the right (desktop x 760;
phone: devices top row y 120, server y 300). The severity ladder frame (empty) is off-screen until b1.

b0 SAY: "Now syslog. Devices constantly say things: an interface went down, someone logged in, a rule blocked a packet. On many devices, those messages sit in a small memory buffer that's wiped on restart. Syslog sends each one across the network to a central syslog server, traditionally on UDP five fourteen, where they're stored and searched in one place."
- SHOW: «syslog» label; «interface» a bubble "interface down" from the switch; «logged» "admin logged in" from R1;
  «blocked» "packet blocked" from the firewall; «buffer» a small buffer box inside R1 fills; «wiped» a power icon
  blinks and the buffer empties; «central» the syslog server lights; «fourteen» its door "UDP 514"; «stored» the bubbles
  fly into it as table rows; «searched» a magnifier over the table.

b1 SAY: "Every message carries a severity, from zero to seven, and lower numbers are more serious. Zero is emergency: the device is unusable. Seven is debugging: detailed troubleshooting output that nobody reads unless they asked for it."
- SHOW: the devices shrink to a strip; «severity» an 8-row ladder 0–7 (desktop x 300–660, y 80–500; phone x 40–500,
  y 140–620, 56-unit rows); «seven» the numbers 0–7 type down the left; «lower» an arrow "more serious ↑"; «emergency»
  row 0 "Emergency"; «unusable» "device unusable" small under it; «debugging» row 7 "Debugging"; «asked» a small "only
  when asked" under it.

b2 SAY: "In order: emergency, alert, critical, error, warning, notification, informational, debugging. And here's a sentence to hang them on: Every Awesome Cisco Engineer Will Need Ice cream Daily."
- SHOW: rows 1–6 fill on «alert→r1», «critical→r2», «error→r3», «warning→r4», «notification→r5», «informational→r6»;
  «sentence» the mnemonic line outline appears under the ladder (phone: the top band); each word types and lights its
  row's first letter: «Every→m0», «Awesome», «Cisco», «Engineer», «Will», «Need», «Ice», «Daily».

b3 SAY: "Cisco devices print the severity inside each message. Look at this one, about an interface going down. The first word, LINK, is the part of the device reporting. The number, three, is the severity: error. UPDOWN is a short name for the event. Lower numbers wake people up at night. Higher numbers are for reading later."
- SHOW: «print» the ladder slides right/down and an empty message line outlines at the top; «Look» the message types:
  `%LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down` (phone: two lines, break after the colon);
  «down» "changed state to down" underlines; «LINK» a bracket "facility";
  «three» a bracket "severity 3 = error" and ladder row 3 glows; «UPDOWN» a bracket "event name"; «wake» rows 0–3 tint
  "page someone"; «later» rows 5–7 tint "read later".

b4 SAY: "Now both protocols on one failure. At two fourteen in the morning, the cable to the exam-room access point fails. With SNMP, the switch sends a trap to one sixty-two: the dashboard turns that port red, and Dana's phone buzzes. With syslog, the switch sends, interface changed state to down, to five fourteen, stamped two fourteen and seven seconds."
- SHOW: the ladder fades; a split stage "SNMP | syslog" (phone: top / bottom); «both» both halves outline; «morning» a clock "2:14 a.m."; «exam-room» an access
  point icon on a switch; «fails» the AP cable breaks in **red**; «trap» a trap arrow → manager ":162"; «red» the dashboard's port square turns red;
  «buzzes» a phone buzzes; «syslog→sl4» a message arrow → syslog server ":514"; «stamped» the timestamp "02:14:07"
  types.

b5 SAY: "And because every device gets its time from NTP, that stamp lines up exactly with the firewall's log and the access point's. SNMP answered, what's the state of the network? Syslog answered, what happened, and when? Most networks use both. In Lab thirteen, you'll send R1's messages to Records and read their severity numbers."
- SHOW: «NTP» three small clocks sync; «lines» three log strips align at "02:14:07"; «exactly» a ✓ on the line-up; «state» the SNMP half's caption
  "the state now"; «happened» the syslog half's caption "what happened, when"; «both→bt5» ✓ on both; «thirteen» lab
  chip "Lab 13 · syslog to Records"; «severity→sev5» a "%…-5-…" chip with the 5 ringed.

### P2-7 · directory — Directories and databases: 389, 636, 1433 (`ldap-sql`, new)
Set: six small PCs in a grid at the left, each with its own tiny user list (desktop x 60–380; phone top band y 60–220).

b0 SAY: "In any organization of real size, user accounts don't live on each computer. They live in one central directory: every user, group, computer and printer, and who belongs to what. The best known is Microsoft's Active Directory."
- SHOW: «accounts» the PCs' user lists flicker; «each» they are struck; «directory» a central directory server (book
  icon) draws at the centre (phone: y 300); «group» group chips pop around it; «printer» a printer chip; «belongs» thin
  lines from users to groups; «Active» its label "Active Directory".

b1 SAY: "LDAP, the Lightweight Directory Access Protocol, is how you ask a directory questions. Does this user exist? Is this her password? Is she in the nurses group? It uses TCP three eighty-nine, and plain LDAP isn't encrypted."
- SHOW: «LDAP» a door "TCP 389 · LDAP" on the directory; «ask» a question bubble at the door; «exist» question chip 1 travels in; «password» chip 2;
  «nurses» chip 3 "member of Nurses?"; «eighty-nine» the door's plate pulses; «encrypted» an eavesdropper reads chip 2
  in **red** (an exposed password).

b2 SAY: "LDAPS fixes that by wrapping the whole conversation in TLS, on TCP six thirty-six. It's the same pattern as HTTP and HTTPS: identical questions and answers, and a protected version on a different port."
- SHOW: «LDAPS» a second door "TCP 636 · LDAPS"; «TLS» a tube around the question chips; «thirty-six» the plate pulses;
  «pattern» a pattern card "plain → protected"; «HTTPS» row "HTTP 80 → HTTPS 443"; «port» row "LDAP 389 → LDAPS 636".

b3 SAY: "Brightwater's new practice-management app lets staff sign in with their normal clinic account. A nurse types her password into the app. The app asks the directory, on six thirty-six, to check it and to list her groups. The answer: valid, member of Nurses. Dana's rule: applications use LDAPS, never plain LDAP."
- SHOW: the pattern card fades; «practice-management» an app server icon between a nurse PC and the directory;
  «nurse» the nurse PC lights; «types» a password chip goes PC → app; «asks» an arrow app → directory ":636" inside the
  tube; «groups» a chip "groups?"; «valid» the reply "valid · Nurses" ✓; «rule» pill "Apps: LDAPS 636, never LDAP 389".

b4 SAY: "Now databases. Behind almost every business app sits a database server. The one on the Network Plus list is Microsoft SQL Server, on TCP fourteen thirty-three. Other products use other ports: the booking database in chapter one point three used five four three two."
- SHOW: «databases» a database cylinder under the app server; «business» the app server glows; «list» a "Network+ list" tag; «SQL» the cylinder's
  label "SQL Server"; «thirty-three» a door "TCP 1433"; «Other» a second cylinder "PostgreSQL"; «booking» it gets "booking DB (1.3)"; «five→p5432» "TCP 5432" types.

b5 SAY: "And here's the networking rule for databases: users never connect to them directly. The application server does, and only the application server should be allowed to. So the rule reads: allow TCP fourteen thirty-three from the app server to the database, and nothing from the internet. That's exactly how chapter one point three kept the booking database in a private subnet."
- SHOW: «users» a dashed path user PC → database with a neutral ✕; «application» the path app server → database ✓;
  «only» the app server rings; «allowed» a small "only this one" tag; «rule#2→rule5» a rule card outlines; «allow» it
  types "Allow TCP 1433"; «app» it adds "from the app server → DB"; «internet» an
  internet cloud → DB path with a neutral ✕; «private» a mini VpcMap thumbnail "1.3: private subnet" beside the DB.

### P2-8 · voice — Voice: SIP 5060 and 5061 (`sip-rtp`, new; MsgLadder)
Set: ticket 1 (small, top-left) and two VoIP phones as ladder actors (desktop x 170 / 790; phone x 90 / 450), two empty
lanes "Job 1" / "Job 2".

b0 SAY: "Now it's time for ticket one. Brightwater's new phones are VoIP phones, voice over IP: they plug into the same network as the computers. And a phone call over a network is really two separate jobs, done by two different protocols."
- SHOW: «time» ticket 1 slides in from the corner; «ticket» ticket 1 glows; «VoIP» the phones get a "VoIP" tag; «network»
  a phone plugs into a switch next to a PC; «call→call0» a call icon between the phones; «jobs» the two lane labels "Job 1" / "Job 2" pulse; «protocols» each gets a
  blank name slot.

b1 SAY: "Job one is signaling: setting the call up, and ending it. Dialing, ringing, answering, hold, transfer, hang up. That's SIP, the Session Initiation Protocol. Job two is media: the voices themselves. Once the call is set up, the sound travels in a separate stream called RTP, the Real-time Transport Protocol, over UDP, on high port numbers the two ends agree on during setup."
- SHOW: «signaling» lane 1 label "Signaling"; chips run along lane 1 on «Dialing», «ringing», «answering», «hang»;
  «SIP» lane 1's name "SIP"; «media» lane 2 label "Media"; «voices» a sound wave on lane 2; «stream» a stream of dots runs along lane 2; «RTP» lane 2's name "RTP";
  «UDP» "UDP"; «high» a chip "high ports, agreed in setup".

b2 SAY: "SIP has two ports on the list. Fifty sixty is SIP without encryption, over UDP or TCP. Fifty sixty-one is SIP inside TLS. That's the familiar pattern again: the same protocol, and one more for the protected version. But notice, fifty sixty-one only protects the signaling: who's calling whom. Encrypting the voices is a separate setting, called secure RTP."
- SHOW: «ports» two door slots on the right phone; «sixty» door "5060 · SIP (UDP or TCP)"; «sixty-one» door "5061 ·
  SIP + TLS"; «pattern» pill "+1 = TLS"; «protected» a lock on the 5061 door; «notice» the 5061 door rings; «signaling→sig2» lane 1 gets a lock; «whom» a "who calls whom" tag; «voices→vc2»
  lane 2 gets a dashed lock "SRTP: a separate setting".

b3 SAY: "Picture a restaurant. SIP is the host: greets you, finds your table, and later shows you out. RTP is the meal, which arrives separately once you're seated. A host who does a perfect job doesn't mean the food arrives. Which is exactly ticket one."
- SHOW: «restaurant» the ladder dims; a host icon and a table icon; «host» tag "= SIP"; «table» the host walks to the
  table; «meal» a plate icon with tag "= RTP"; «perfect» a ✓ on the host; «food» the plate is empty, in **red**;
  «ticket→tk3» ticket 1 pulses.

b4 SAY: "The phones ring and connect, so SIP on fifty sixty is getting through Dana's firewall. The silence means the RTP stream isn't. It uses different, high UDP ports, and a rule written for fifty sixty alone doesn't cover them. The fix: allow the RTP port range the phone system uses, or use a firewall that understands SIP and opens those ports for each call."
- SHOW: the stage swaps to: phone provider cloud ↔ Dana's firewall ↔ clinic phones (desktop row; phone column); «ring»
  a SIP chip "5060" passes the firewall ✓; «silence» RTP chips stop at the firewall with a **red** ✕; «high→high4» the chips'
  label "high UDP ports"; «alone» the firewall's rule card shows only "Allow SIP 5060"; «fix» a second rule outlines; «range» it types "Allow
  the RTP port range"; «understands» a "SIP-aware" badge on the firewall; «call» RTP chips flow ✓ and sound waves return.

b5 SAY: "Ticket one, closed. Remember the clue: Dana opened the door everyone knows about, and the call needed a second door. And because voice hates delay, these phones' packets are also marked for priority with QoS, from chapter one point two."
- SHOW: «closed» ticket 1's CLOSED stamp + chime; «clue» its lines "door 1: SIP 5060 ✓" / «second» "door 2: RTP ✓";
  «delay» a stopwatch; «QoS» a queue glyph "QoS (1.2)" lifts the voice chips to the front.

### P2-9 · gre — Protocols with no ports: GRE (`gre-wrap`, new; PacketBar)
Set: ticket 2 (small, top-left); two routers at the ends of the stage (desktop x 120 / 840, y 300; phone y 150 / 560).

b0 SAY: "Now ticket two, the tunnel. In chapter one point two, you learned what a tunnel is: a whole packet wrapped inside another packet, so it can cross a network that wouldn't carry it otherwise. Two IP types on the list exist to build tunnels: GRE, and the IPsec family. And like ICMP, they have no port numbers."
- SHOW: «ticket» ticket 2 glows; «tunnel→tun0» a tube between the routers; «learned» a "1.2" tag on the tube; «wrapped» an inner packet appears; «packet#2→inside0» it slides inside an
  outer packet; «network» a cloud under the tube; «types» the outer header's protocol field shows "?"; «GRE» a chip
  "GRE"; «IPsec» a chip "IPsec"; «ICMP» a callback chip "ICMP: protocol 1"; «port» a "no ports" tag on all three.

b1 SAY: "GRE, Generic Routing Encapsulation, is the simplest tunnel there is. It takes a packet, adds a small GRE header, and puts the result inside a new IP packet addressed to the far end. The outer header's protocol field says forty-seven. And that's all. GRE doesn't encrypt anything: anyone who strips off the outer header can read the original packet."
- SHOW: the routers dim; a PacketBar builds: «takes» "IP | TCP | data" (the original); «adds» a "GRE" block (NEW);
  «new» an outer "IP" block (NEW) with "to: far end"; «forty-seven» its protocol field "47"; «encrypt» a tag "no
  encryption"; «strips» an eavesdropper hand peels the outer block; «read» the original's text stays readable (amber).
- Phone: the PacketBar is vertical (outer header on top).

b2 SAY: "So why use it? Because GRE can carry things a basic IPsec tunnel handles poorly, like the routing updates routers send to groups of other routers. The common design is GRE inside IPsec: GRE does the carrying, and IPsec does the protecting."
- SHOW: «why» a "?"; «carry» a "routing update" chip enters GRE ✓; «groups» its address reads "to a group"; «poorly» a plain IPsec tube
  refuses it (amber ✕); «design» a "common design" tag; «inside» the GRE packet slides into an IPsec envelope (dashed = encrypted); «carrying» label
  "GRE: carries"; «protecting» label "IPsec: protects".

b3 SAY: "And one old tunnel to recognize: PPTP. It used GRE to carry its data, and its encryption is broken. If PPTP shows up in an answer, it's almost always the wrong one."
- SHOW: «PPTP» a grey chip "PPTP (TCP 1723 + GRE) · page 10"; «GRE→gre3» a GRE block inside it; «broken» a broken lock;
  «wrong» an "obsolete" tag.

### P2-10 · ipsec — IPsec: IKE, AH, ESP (`ipsec-parts`, new; RuleRows, PacketBar)
Set: R1 "R1 · 203.0.113.1" at the left, Dana's edge firewall in the middle, an internet cloud, CloudGW "CloudGW ·
203.0.113.6" at the right (desktop y 330 row; phone column: R1 y 600, firewall y 470, cloud y 330, CloudGW y 180).
Three empty piece cards in the top band (desktop y 50–150, 3 × 270; phone: one card at a time, y 30–120).

b0 SAY: "IPsec isn't one protocol. It's a framework of three, working together. You built an IPsec tunnel in Lab ten. Here are the names and numbers behind the commands you typed."
- SHOW: «protocol» a single box "IPsec" splits; «three» into three numbered empty cards; «together» lines join them;
  «ten» a "Lab 10" tag on the R1 ↔ CloudGW path; «names» the cards' title slots pulse; «typed» a small terminal chip
  "crypto isakmp …" by R1.

b1 SAY: "Piece one: IKE, the Internet Key Exchange. It's the handshake. The two VPN gateways talk on UDP five hundred. They prove who they are, with a shared key or certificates, and they agree on how to protect the data."
- SHOW: «IKE» card 1 "IKE · Internet Key Exchange"; «handshake» two arrows R1 ↔ CloudGW through the firewall; «five»
  their port tags "UDP 500"; «prove» ID badges on both ends ✓; «certificates» a small certificate icon; «agree» two key
  icons meet "agreed ✓".

b2 SAY: "Then the data flows, protected by one of two protocols, and neither one has ports. AH, the Authentication Header, is IP protocol fifty-one. It proves each packet came from the real peer and wasn't changed, but it doesn't hide anything: anyone can still read it. ESP, the Encapsulating Security Payload, is IP protocol fifty. It proves the same things, and it also encrypts the contents."
- SHOW: «data» data packets start along the path; «neither» a "no ports" tag; «AH» card 2 "AH · Authentication Header";
  «fifty-one» "protocol 51"; «changed» a tamper seal ✓ on an AH packet; «read» its inner text stays readable (amber);
  «ESP» card 3 "ESP · Encapsulating Security Payload"; «fifty→p50» "protocol 50"; «encrypts» an ESP packet's inner text
  scrambles, lock.
- Phone: the full names wrap to two lines on the one-card band.

b3 SAY: "So: AH authenticates. ESP authenticates and encrypts. That's why nearly every VPN today, including the one you built, uses ESP. If a question asks for confidentiality in IPsec, the answer is ESP."
- SHOW: «AH→ah3» a summary row "AH: authenticates"; «ESP→esp3» "ESP: authenticates + encrypts"; «built» the "Lab 10"
  tag gets "uses ESP ✓"; «confidentiality» pill "Confidentiality → ESP".

b4 SAY: "We're past the halfway point of today, so let's close ticket two. Dana's policy opened the VPN ports, UDP five hundred and UDP forty-five hundred. The handshake works. No data. Before I say why: what's missing from that rule list?"
- SHOW: «halfway» a small progress ring fills past half; «ticket» ticket 2 glows; «policy» a RuleRows card appears over the cloud (desktop x 330–630, y 170–310; phone
  the top band, one line per rule): "10 · Allow · UDP 500"; «forty-five» "20 · Allow · UDP 4500"; then the dashed last
  row "* · Deny · everything else"; «works» IKE arrows pass row 10 ✓; «data→data4» an ESP packet stops at the firewall; «missing»
  a blank row slot pulses between 20 and *.
- (Spoken guess G2. The answer is the next beat.)

b5 SAY: "ESP. The data travels as IP protocol fifty, with no port at all, so no port rule matches it, and it falls through to the final deny. The fix is one line that names the protocol: allow ESP, protocol fifty. Ticket two, closed. And if you reasoned, the data is ESP, and ESP has no port, that's exactly the chain the exam wants."
- SHOW: «ESP→esp5» the stopped packet glows; «port» its "no port" tag; «matches» rows 10 and 20 get dashed "no match"
  outlines; «deny» row * fills **red** (a real fault: it should pass); «fix» a new row slides in "15 · Allow · protocol 50
  (ESP)"; «protocol#2→pr5» it fills; packets pass ✓; «closed» ticket 2's CLOSED stamp + chime; «reasoned» a chip "data =
  ESP → no port"; «chain» ✓.

b6 SAY: "So what's forty-five hundred for? Network address translation, from chapter one point three. AH's integrity check covers the outer addresses, so when a NAT device rewrites an address, the check fails and the packet is thrown away. ESP's check leaves those addresses out. But NAT tells conversations apart by port, and ESP has none. So when IKE notices a NAT device in the path, both ends wrap each ESP packet in UDP, on forty-five hundred, which gives it ports NAT can track. That's called NAT traversal."
- SHOW: «forty-five→ff6» the "20 · UDP 4500" row glows; «translation» a NAT box "NAT (1.3)" appears in the path (story
  "what if"); «AH's→ah6» an AH packet whose seal covers its outer header; «rewrites» the NAT box rewrites the outer
  address (amber); «fails» the seal breaks and the packet drops (**red**: it should arrive); «leaves» an ESP packet whose
  seal covers only the inside passes the rewrite ✓; «port→port6» the NAT box shows a table "port?"; «none» the ESP packet
  "no port" (amber); «wrap» a "UDP :4500" header snaps around it; «gives» two port slots on it fill; «track» the NAT table row "4500 ↔ R1" ✓; «traversal»
  label "NAT traversal".

b7 SAY: "With no NAT between the two ends, like Dana's link, forty-five hundred isn't even used, which is why opening it changed nothing. The full list for an IPsec VPN through a firewall: UDP five hundred for IKE, UDP forty-five hundred in case of NAT, and protocol fifty for ESP."
- SHOW: «NAT» the NAT box fades with "no NAT here"; «used» row 20 dims "unused"; «nothing» a small "≈ 0" counter on it;
  «list» the rule card retitles "IPsec through a firewall"; «five→r1» row "UDP 500 · IKE" glows; «forty-five#2→r2» "UDP
  4500 · NAT traversal"; «fifty→r3» "Protocol 50 · ESP".

b8 SAY: "One more distinction you'll see on the exam: tunnel mode and transport mode. In tunnel mode, the whole original packet, its IP header included, is protected and wrapped in a new outer header between two gateways. That's what site-to-site VPNs use, because the gateways protect traffic for the devices behind them. In transport mode, only the payload is protected, and the original header stays where it is. That's for two hosts protecting their own conversation."
- SHOW: the stage clears to two PacketBar rows (phone: one at a time, crossfading); «distinction» two empty layout
  frames; «tunnel» frame 1 title "Tunnel mode"; «transport» frame 2 title "Transport mode"; «whole» frame 1 fills
  "IP | TCP | data" inside a dashed ESP box; «outer» a NEW outer "IP" block; «site-to-site» two gateways with LANs
  behind them under frame 1; «transport#2→tp2» frame 2 builds; «payload» only "TCP | data" inside the ESP box; «stays»
  the original "IP" block stays outside it; «hosts» two hosts linked directly under frame 2.

b9 PIN exam SAY: "On the exam: IKE is UDP five hundred, or forty-five hundred with NAT. ESP is protocol fifty and encrypts. AH is protocol fifty-one and only authenticates. GRE is forty-seven and encrypts nothing."

### P2-11 · traffic-types — Who gets the packet (`cast-types`, new)
Set: LAN A (a sender PC "S" + four PCs on a switch) at the left, a router, LAN B (three PCs on a switch) at the right
(desktop y 220–480; phone: LAN A top y 120–300, router y 350, LAN B y 400–560). Four mode tabs at the top (dim):
"Unicast · Broadcast · Multicast · Anycast" (phone: two rows of two tabs, y 30–100).

b0 SAY: "So far, this chapter has been about what a packet carries. The last item on the objective is about who it's for. Every packet's destination falls into one of four traffic types, and each one makes switches and routers behave differently."
- SHOW: «carries» a packet chip at S with a cargo label "HTTP"; «who» the label flips to "To: ?"; «destination» the
  "To:" pulses; «four» the four tabs appear dim; «switches» both switches pulse; «routers» the router pulses.

b1 SAY: "Unicast: one sender, one receiver. That's the normal case, and almost everything in this chapter: a web request, an SSH session, a file copy. Once a switch has learned where the receiver is, the frame goes out exactly one port."
- SHOW: «Unicast» tab 1 lights; «one→one1» S glows; «receiver» one PC in LAN A glows; «normal» a "normal case" tag;
  «web» three tiny chips "web · SSH · file" by the tab; «learned» the switch shows a MAC-table chip; «port» the frame
  leaves the switch by exactly one port to that PC.

b2 SAY: "Broadcast: one sender, everyone on the local network. A device uses it when it needs something but doesn't know who has it, like an ARP request, or a DHCP Discover. The broadcast MAC address is all Fs, and the IPv4 everyone address is all two fifty-fives."
- SHOW: «Broadcast» tab 2; «everyone» the frame floods every port of LAN A (all four PCs flash); «needs» S gets a "?"
  bubble; «ARP» a chip "ARP: who has .1?"; «Discover» a chip "DHCP Discover"; «MAC» "FF-FF-FF-FF-FF-FF"; «fifty-fives»
  "255.255.255.255".

b3 SAY: "Two facts to know cold. Routers don't forward broadcasts: that's what ends a broadcast domain, from chapter one point one. And IPv6 has no broadcast at all. It uses multicast for those jobs instead."
- SHOW: «Routers→rt3» the flood reaches the router and stops (neutral wall, LAN B stays dark); «domain» LAN A's outline
  "broadcast domain (1.1)"; «IPv6» a chip "IPv6: no broadcast" with a struck broadcast icon; «multicast→mc3» it adds "→ uses
  multicast".

b4 SAY: "Multicast: one sender, a group that asked for it. The address names a group, not a device. Devices that want the traffic join, and everyone else ignores it. The sender sends each packet once, and the network copies it only where there are members. Think of a training video shown in every exam room at once, or routers sharing routes with each other."
- SHOW: «Multicast» tab 3; «group» a "group" badge outline; «device» it lands on the address chip, not a PC; «join»
  two PCs in LAN A and one in LAN B get "joined" badges; «ignores» the others grey; «once» one packet leaves S; «copies»
  the router copies it once into LAN B and the switches deliver only to members; «training» a video icon on the members'
  screens; «routers→rt4» a router chip "OSPF updates → 224.0.0.5".

b5 SAY: "Multicast addresses have their own range: any IPv4 address whose first number is two twenty-four through two thirty-nine. Hosts tell their router which groups they want with a protocol called IGMP, and switches that do IGMP snooping listen in, so they send each group only to the ports with members."
- SHOW: «range» a range bar; «twenty-four» its left end "224.0.0.0"; «thirty-nine» its right end "239.255.255.255";
  «IGMP» a member PC sends "IGMP join" to the router; «snooping» the LAN A switch gets an ear icon "IGMP snooping"; «ports»
  only the member ports light.

b6 SAY: "Anycast is the odd one: one address, many places, and the nearest one answers. Several servers around the world share the same IP address. Routers simply deliver each packet along the shortest path, so it reaches whichever copy is closest in routing terms. Remember line three of Dana's log? One dot one dot one dot one is exactly that: a public DNS resolver, answering from hundreds of cities."
- SHOW: the LANs fade and a world strip appears (desktop y 160–460; phone y 140–520); «Anycast» tab 4; «places» three
  server pins all labelled "1.1.1.1"; «nearest» the clinic pin's path to the nearest one glows; «world» more pins faint;
  «shortest» route lines draw; «closest» ✓; «log» a callback chip "log line 3: → 1.1.1.1 :53"; «resolver» a tag "public
  DNS resolver, anycast"; «cities» many small dots light.

b7 SAY: "If one site fails, routing simply sends traffic to the next nearest, so anycast gives speed and resilience at once. The internet's DNS root servers, and many content delivery networks, work the same way."
- SHOW: «fails» the nearest server ✕ in **red**; «next» the path reroutes to the next ✓; «resilience» tag "speed +
  resilience"; «root» a chip "DNS root servers"; «content» a chip "CDNs (1.2)".

b8 SAY: "One picture for all four, in a vet hospital. Unicast is paging one person: Dr. Patel to exam room three. Broadcast is the fire alarm: everyone in the building hears it, but it stops at the building's walls. Multicast is a group text to the on-call surgical team: only the people who signed up get it. Anycast is the national emergency vet hotline: one number, and you're connected to the nearest clinic."
- SHOW: «picture» the stage clears and a 4-row table frame appears (desktop x 80–880; phone 4 two-line rows
  y 120–600); «hospital» a hospital icon in its corner; «paging» row 1 "Unicast · paging one
  person"; «alarm» row 2 "Broadcast · the fire alarm"; «walls» it adds "stops at the walls = the router"; «text» row 3
  "Multicast · a group text"; «signed» it adds "only those who joined"; «hotline» row 4 "Anycast · one hotline number";
  «nearest→near8» it adds "the nearest clinic answers".

b9 SAY: "Where that breaks: in a group text, the sender picks the recipients. In multicast, the receivers join on their own, and the sender doesn't even know who they are."
- SHOW: «breaks» a "Where it breaks" tag; «picks» a sender with a recipient list (struck); «join→join9» member icons
  join by themselves; «know» a "?" over the sender.

### P2-12 · secure-pairs — The secure version of everything (`secure-pairs`, new; DoorBuilding)
Set: a two-column table frame "Plain text → Secure" (desktop x 80–880, y 70–470, rows 44; phone: rows of two lines,
y 110–640, 52 per row).

b0 SAY: "You've probably spotted the pattern running through this chapter: an old protocol that sends everything in plain text, and a newer one that does the same job securely. Exam questions love it, and so does every security audit. Let's line them all up."
- SHOW: «pattern» the table frame glows; «old» the left header "Plain text"; «newer» the right header slot outlines; «securely» the right header "Secure";
  «Exam» an exam tag; «audit» a clipboard icon; «line» empty row slots slide in.

b1 SAY: "Telnet, twenty-three, becomes SSH, twenty-two. FTP becomes SFTP, also twenty-two. HTTP, eighty, becomes HTTPS, four forty-three. LDAP, three eighty-nine, becomes LDAPS, six thirty-six. SIP, fifty sixty, becomes SIP over TLS, fifty sixty-one. And mail submission becomes SMTPS, five eighty-seven."
- SHOW: rows type: «Telnet» "Telnet TCP 23 → SSH TCP 22"; «FTP» "FTP TCP 20/21 → SFTP TCP 22"; «HTTP» "HTTP TCP 80 →
  HTTPS TCP 443"; «LDAP» "LDAP TCP 389 → LDAPS TCP 636"; «SIP» "SIP 5060 → SIP over TLS 5061"; «submission» "Mail
  submission → SMTPS TCP 587".

b2 SAY: "Three pairs break the new-port pattern, and they're the traps. SFTP shares SSH's twenty-two. SNMP version three keeps one sixty-one and one sixty-two. And SMTP on twenty-five isn't replaced between mail servers: they keep using it, and can switch on encryption on the same port, but it's optional."
- SHOW: «traps» amber "trap" tags appear in a margin; «shares» row 2's "22" rings (text-primary: the same); «keeps» a new
  row "SNMPv1/v2c UDP 161/162 → SNMPv3 UDP 161/162" with both port cells ringed; «replaced» a new row "SMTP TCP 25
  (server ↔ server) → stays TCP 25" in amber; «encryption» a lock outline on its right cell; «optional» it adds "STARTTLS optional".

b3 SAY: "Plus one from today's tunnels: GRE alone becomes GRE inside IPsec. And TFTP, where a login is possible, becomes SFTP. Now a classic audit finding. The switches are managed with Telnet, and monitoring uses SNMP version two-c with the community string public. Which change fixes both?"
- SHOW: «GRE» a row "GRE (47) → GRE inside ESP (50)"; «TFTP» a row "TFTP UDP 69 → SFTP TCP 22 (if a login is
  possible)"; «finding» an audit card slides over the table (desktop right half; phone bottom band); «Telnet→tel3»
  its line 1 "Switches: Telnet"; «public» line 2 "SNMPv2c, community 'public'"; «both» a "?".
- (Spoken guess G3. The answer is the next beat.)

b4 SAY: "SSH and SNMP version three. Not new port numbers: moving Telnet to another port hides nothing, because the traffic is still plain text. Security comes from the protocol, never from the number. If you went straight to the pairs table, that's exactly how to answer it."
- SHOW: «SSH» line 1 → "SSH TCP 22" ✓; «three» line 2 → "SNMPv3" ✓; «port#2→port4» a struck option "Telnet on port 2323" (amber
  strike); «plain» a postcard icon; «number» pill "Security = protocol, not number"; «pairs» the table behind glows.

b5 SAY: "The other half of security is closing the doors you don't need. Every listening port is a door an attacker can knock on. Two habits. First, turn off services nobody uses: a service that isn't running has no open port at all. Second, in the firewall, allow only the ports that are needed, from only the sources that need them, and let the implicit deny drop the rest."
- SHOW: the table fades; a DoorBuilding "Booking server / 10.20.1.10" with six doors: TCP 80 · HTTP, TCP 443 · HTTPS,
  TCP 21 · FTP, UDP 69 · TFTP, UDP 53 · DNS, TCP 22 · SSH; «closing» title "Close the doors you don't need"; «listening»
  every door lights; «knock» knock icons hit every door; «First» a "1" chip; «off» the FTP, TFTP and DNS doors turn to plain wall; «running» tag
  "no service = no door"; «Second» a "2" chip; «firewall→fw5» a firewall in front of the building; «needed» an allow
  list starts; «sources» its "from" column outlines; «deny→dn5» its last row "* deny everything else".

b6 SAY: "Here's Dana's list for the booking server. Customers on the internet: TCP four forty-three, and eighty only to redirect them, from anywhere. The clinic's IT staff: TCP twenty-two, from the clinic's network only. Everyone else, for anything else: nothing. No Telnet, no FTP, no SMB, no Remote Desktop."
- SHOW: «list» the allow list titles "Booking server rules"; «Customers» row 1 "Customers · TCP 443 · anywhere";
  «redirect» row 1 adds "+ TCP 80 (redirect)" and door 80 shows "→ 443"; «staff» row 2 "IT staff · TCP 22 · clinic
  only"; «Everyone» row 3 "Everyone else · nothing (implicit deny)"; crossed door icons pop on «Telnet→t6», «FTP→f6»,
  «SMB», «Remote».

b7 SAY: "In Lab twelve, you'll do exactly this. You'll find that Packet Tracer's booking server answers FTP with a default login, switch off what isn't needed, and then add an access list on CloudGW that allows only the web ports. The lab has no separate firewall, so that access list plays its part. Then you'll prove the second layer holds even when the first one fails."
- SHOW: «twelve» a lab strip "Lab 12 · Doors Only Where Needed"; «Packet» a Packet Tracer icon on it; «default» the FTP door reappears with an amber "default
  login!"; «switch» it and the others turn to wall again; «CloudGW» a router icon with an ACL card "PUBLIC-SUBNET: 443 ·
  80"; «firewall» the firewall icon fades and a tag "the ACL plays the firewall" lands; «second→sec7» two layer icons
  "services off" / "ACL"; «fails» the FTP door comes back on (amber) and the ACL still stops a probe (neutral ✕) ✓.

### P2-13 · port-list — The whole list in one place (`port-memory`, new)
Set: a number line "Port numbers (not to scale)" (desktop x 40–920, y 260; phone: the line wraps into three rows:
20–80 at y 140, 123–636 at y 330, 1433–5061 at y 520) with empty slots; a "No ports" shelf (desktop y 440–500; phone it
replaces the line in b6).

b0 SAY: "Last scene: the whole list, with hooks to hang it on. On the exam, you'll go both ways: from a number to a service, and from a service to a number. Twenty entries cold is hard. Twenty entries in small groups is much easier."
- SHOW: «list» the line's slots pulse; «hooks» a hook icon; «both» an arrow "number → service"; «service#2→svc» a second arrow "service → number";
  «Twenty» twenty dots scatter over the line; «groups» they cluster into groups.

b1 SAY: "Group one counts up: twenty, twenty-one, twenty-two, twenty-three. FTP data, FTP control, SSH, Telnet. Then twenty-five is mail, between servers."
- SHOW: «twenty→g20» "20"; «twenty-one» "21"; «twenty-two» "22"; «twenty-three» "23"; «FTP» labels under 20 and 21;
  «SSH» under 22; «Telnet» under 23; «twenty-five» "25 · SMTP"; «servers» a tiny "server ↔ server" tag.

b2 SAY: "Group two: fifty-three is DNS. Sixty-seven and sixty-eight are the DHCP pair, server then client. And sixty-nine, right after, is TFTP: the protocol a booting device often uses right after DHCP gives it an address."
- SHOW: «fifty-three» "53 · DNS"; «sixty-seven» "67"; «sixty-eight» "68" with "server / client" under the pair;
  «sixty-nine» "69 · TFTP"; «booting» an arrow from the DHCP pair to 69 "then".

b3 SAY: "Eighty is the web, and one twenty-three is one, two, three, keep time. One sixty-one and one sixty-two: the manager asks on the first, and the agent raises the alarm on the next one up."
- SHOW: «Eighty» "80 · HTTP"; «twenty-three→ntp» "123 · NTP"; «keep» a small clock; «sixty-one→s161» "161"; «sixty-two→s162»
  "162"; «asks» a "poll" arrow on 161; «alarm» a bell on 162.

b4 SAY: "Secure versions usually sit higher: three eighty-nine to six thirty-six for LDAP, eighty to four forty-three for the web, and fifty sixty to fifty sixty-one for SIP. The big exception is SSH: twenty-two, one below Telnet."
- SHOW: «higher» an "up" arrow tag; «eighty-nine» "389 · LDAP"; «thirty-six» "636 · LDAPS" with an arc from 389;
  «forty-three» "443 · HTTPS" with an arc from 80; «sixty→sip» "5060"; «sixty-one» "5061" with an arc; «exception» an
  amber arc from 23 DOWN to 22.

b5 SAY: "In the five hundreds: five fourteen is syslog, and five eighty-seven is your device sending mail. Four forty-three is the padlock, and four forty-five is the folder. And the big four-digit numbers are Microsoft and voice: fourteen thirty-three, SQL Server. Thirty-three eighty-nine, Remote Desktop. Fifty sixty and sixty-one, SIP."
- SHOW: «fourteen» "514 · syslog"; «eighty-seven» "587 · SMTPS"; «padlock» a padlock on 443; «folder» "445 · SMB"
  with a folder; «four-digit» a bracket over the right end; «Microsoft» a tag; «thirty-three→sql» "1433 · SQL Server";
  «Desktop» "3389 · RDP"; «SIP→sip5» the 5060/5061 pair glows.

b6 SAY: "And the ones with no port at all: ICMP is protocol one, GRE forty-seven, ESP fifty, and AH fifty-one. IKE is the tunnel piece that does have a port: UDP five hundred, or forty-five hundred with NAT."
- SHOW: «port» the shelf "No ports · IP protocol numbers" lights (phone: replaces the line); «ICMP» "ICMP 1"; «forty-seven»
  "GRE 47"; «fifty→e50» "ESP 50"; «fifty-one» "AH 51"; «IKE» a chip "IKE · UDP 500" on the line; «forty-five» it adds
  "/ 4500 with NAT".

b7 SAY: "Finally, the look-alikes that cost points. SFTP inside SSH, versus FTPS, FTP with TLS. FTP with a login, versus TFTP with none. One sixty-one for polls, versus one sixty-two for traps. Sixty-seven, server, versus sixty-eight, client. Twenty-five, server to server, versus five eighty-seven, your device. And AH, which only authenticates, versus ESP, which encrypts too."
- SHOW: a look-alike card (desktop x 140–820, y 80–480, six rows; phone six two-line rows) builds: «SFTP» row 1; «TFTP»
  row 2; «polls» row 3; «Sixty-seven→r4» row 4; «Twenty-five→r5» row 5; «AH» row 6; «encrypts» the card's ✓.

b8 PIN exam SAY: "On the exam: know every port both ways, with its transport. The UDP ones are DNS, DHCP, TFTP, NTP, SNMP and syslog. And four forty-three is HTTPS, while four forty-five is SMB."

### P2-14 · final2 — Two tickets, closed (`two-tickets`, closing mode)
Set: the open2 layout with both tickets CLOSED (stamps visible) from frame 1 (visual.enter: dissolve).

b0 SAY: "Let's close the loop. Two tickets this morning. The phones: SIP's door was open, but the voices travel on RTP, through a second door. The tunnel: IKE's door was open, but the data travels as ESP, which has no port at all. Both fixed with one line each."
- SHOW: «loop» both tickets slide to the centre; «phones» ticket 1 shows "door 1: SIP 5060 ✓"; «voices» "door 2: RTP
  port range ✓"; «tunnel» ticket 2 shows "door 1: IKE UDP 500 ✓"; «ESP» "door 2: protocol 50 ✓"; «port» a "no port"
  tag on it; «fixed» the two fix lines glow (chime on `fixed`).

b1 SAY: "And that's the habit to take away: for every service, ask how many doors it needs. FTP has two connections. DHCP has a port at each end. SNMP polls on one number and traps on the next. SIP and RTP, IKE and ESP. One door is rarely the whole story."
- SHOW: «habit» pill "How many doors?"; «FTP» chip "FTP: 21 + data"; «DHCP» "DHCP: 67 + 68"; «SNMP» "SNMP: 161 + 162";
  «RTP» "SIP + RTP"; «ESP→esp1» "IKE + ESP"; «rarely» the chips gather under the pill.

### P2-15 · next2 — The map, complete (`part-map` closing)
visual: as P2-3, current 1, doneCues ['d1' … 'd7'].

b0 SAY: "Here's the map one last time. Monitoring, directories, voice, tunnels, traffic types, the secure pairs, and the whole list. Done. That's chapter one point four."
- SHOW: «map→here» the card; ticks on «Monitoring→d1», «directories→d2», «voice→d3», «tunnels→d4», «traffic→d5»,
  «secure→d6», «list→d7»; «Done» chime; «four→ch» a "Chapter 1.4 ✓" pill.

### P2-16 · homework2 — Homework (`class-plan` homework)
rowCues: ['p', 'l12', 'l13', 'quiz', 'next']; pagesDesc: [['SNMP p7', 'snmp'], ['IPsec p10', 'ipsec'], ['Port table p13',
'table']]; lineCues: { l12: { desc: 'd12', opens: 'o12' }, l13: { desc: 'd13', opens: 'o13' } }; previewRows: true.

b0 SAY: "That's today's class. Your homework: read pages seven to thirteen. The SNMP ports, the syslog levels, the IPsec pieces, and the full port table are all there to review. Page thirteen's look-alike table is the one to read right before the quiz."
- SHOW: «seven→p» the pages row; its description types on «SNMP→snmp», «IPsec→ipsec», «table»; «Page→p13» the "p13"
  part pulses; «quiz→q0» the row's bar restarts.

b1 SAY: "Then the labs, in order. Lab twelve, Doors Only Where Needed, about fifty-five minutes: close the booking server's spare doors, and move R1 from Telnet to SSH. It opens the file Lab eleven saved. Lab thirteen, Keeping Watch, about fifty minutes: time, logs and SNMP for the clinic, all on UDP. It opens Lab twelve's file."
- SHOW: «twelve→l12» the Lab 12 row; «spare» its bar restarts; «Telnet→d12» its "~55 min · Close doors, SSH not Telnet" line types; «opens→o12»
  "opens brightwater-1-4-ports.pkt"; «thirteen→l13» the Lab 13 row; «logs» its bar restarts; «UDP→d13» its "~50 min · Time, logs and SNMP" line;
  «opens#2→o13» "opens brightwater-1-4-locked.pkt".

b2 SAY: "Then take the chapter quiz. Score eighty percent, and chapter one point four is done. Next class is chapter one point five: the cables, fiber and radio waves that all these packets travel on. I'll see you there."
- SHOW: «quiz» the quiz row; «eighty» its "80% finishes the chapter" pulses; «Next→next» the "Next class: chapter 1.5"
  row; «fiber» its description types.

---

## Class plan rows
Learning path (component change 1, the 1.1 shape): video part 1 → pages 1–6 → Lab 11 → video part 2 → pages 7–13 →
Lab 12 → Lab 13 → quiz. All rows come from `classPlan()`.
- **Part 1 intro (plan):** today's video → Read pages 1–6 → Lab 11 (~45 min · Ports on the wire · opens
  brightwater-1-3-vpn.pkt) → then compact rows: Class: video part 2 → Read pages 7–13 → Lab 12 → Lab 13 → Chapter quiz.
- **Part 1 homework (homework1):** pages 1–6 (pagesDesc "Port pair p1 · TCP or UDP p2 · DORA p6") → Lab 11 (~45 min,
  "Ports on the wire", opens brightwater-1-3-vpn.pkt) → Next class: video part 2 ("Watching, tunnels, and who gets the
  packet").
- **Part 2 intro (plan2):** compact done rows (video part 1, pages 1–6, Lab 11) → today's video → Read pages 7–13 →
  Lab 12 (~55 min · Close doors, SSH not Telnet · opens brightwater-1-4-ports.pkt) → Lab 13 (~50 min · Time, logs and
  SNMP · opens brightwater-1-4-locked.pkt) → Chapter quiz.
- **Part 2 homework (homework2):** pages 7–13 (pagesDesc "SNMP p7 · IPsec p10 · Port table p13") → Lab 12 → Lab 13 →
  quiz (80%) → Next class: chapter 1.5 "Transmission Media and Transceivers".
- Lab pointers inside class (each one short; the lab explains its own output): Lab 11 at proto-field b3 (protocol
  field), ping-fail b4 (a ping has no port section), file-transfer b6 (TFTP backup "should worry you"); Lab 12 at
  remote-access b7 (Telnet then SSH) and secure-pairs b7 (services off + the ACL plays the firewall); Lab 13 at ntp b1
  (stratum 2), snmp b8 (MIB Browser, UDP 161), syslog b5 (R1's messages to Records). Lab 10 callback at ipsec b0.
- labDesc (≤ 30 chars, for phone rows): Lab 11 "Ports on the wire" · Lab 12 "Close doors, SSH not Telnet" · Lab 13
  "Time, logs and SNMP".

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
Part 1:
- **G1** port-pair b1 → b2: "in the reply, what's the source port, and what's the destination port?" → "The reply
  simply swaps them. It comes from four forty-three, back to five one five four four… If you worked it out from who's
  answering whom, that's exactly the right way to think about it."
- **G2** file-transfer b4 → b5: "A brand-new IP phone… has no account anywhere. Which file protocol could it use?" →
  "TFTP… on UDP sixty-nine. Nice work if you got there by ruling out everything that needs a login."
- **G3** ntp b3 → b4: "So which of today's services is broken on that laptop?" → "Time… If you spotted that only HTTPS
  failed and asked what all HTTPS sites share, that's real troubleshooting."
Part 2:
- **G1** snmp b5 → b6: "A fan fails… Who starts that message, and which port does it go to?" → "The agent starts it…
  on UDP one sixty-two… If you thought, the nurse isn't coming for an hour, so the device has to speak up, you've got the
  idea."
- **G2** ipsec b4 → b5: "what's missing from that rule list?" → "ESP… protocol fifty, with no port at all… if you
  reasoned, the data is ESP, and ESP has no port, that's exactly the chain the exam wants."
- **G3** secure-pairs b3 → b4: "Which change fixes both?" → "SSH and SNMP version three… If you went straight to the
  pairs table, that's exactly how to answer it."
Rhetorical questions answered in the same beat (not guesses): ping-fail b2 ("Is the server down? No."), web-email b6,
gre b2, ipsec b6.

## Ready check (end screen, `readyCheck`, 5 per part)
Part 1:
1. FrontDesk sends an HTTPS request from port 51544. In the reply, what is the destination port? → 51544 (rewatch:
   port-pair).
2. Which firewall rule lets the clinic reach a secure website? → Allow TCP to destination port 443 (rewatch: ticket).
3. A booting IP phone with no account must download its settings. Which protocol and port? → TFTP, UDP 69 (rewatch:
   file-transfer).
4. A phone's email app sends mail to its own provider with a login and encryption. Which port does the exam expect? →
   587 (rewatch: web-email).
5. Every HTTPS site fails certificate checks on one laptop; HTTP pages load. What do you check first? → the clock / NTP
   (rewatch: ntp).
Part 2:
1. A switch reports a failed fan without being asked. What is the message called, and where does it go? → a trap, to
   the manager on UDP 162 (rewatch: snmp).
2. A firewall allows UDP 500 and 4500, the handshake works, no data flows. What's missing? → IP protocol 50, ESP
   (rewatch: ipsec).
3. Calls ring and connect but nobody hears anything. Most likely cause? → the RTP voice stream is blocked (rewatch:
   voice).
4. Which traffic type does IPv6 not have? → broadcast (rewatch: traffic-types).
5. Which secure replacement keeps the same port numbers as the protocol it replaces? → SNMPv3 (rewatch: secure-pairs).

## Lessons from the 1.3 reviews, applied up front
| 1.3 finding | How this plan handles it |
|---|---|
| Facts disagree between video, chapter and labs | One "Addresses and names" section built from the labs and the chapter; the chapter's own examples are reused verbatim (log line, 192.168.10.100, the 2:14 a.m. failure, the reminder email, the VPN ends); no chapter edits needed |
| Exam number rounded ("forty-nine thousand") | Ranges spoken exactly ("forty-nine one fifty-two"), every port spoken in full |
| Lab detail delivered in class | No Packet Tracer quirks in class (low client ports such as 1025, hex protocol values, FTP's cisco/cisco, 1993 clocks, the MIB tree path); Lab 12's lack of a firewall gets one clause (secure-pairs b7) because the class otherwise draws a firewall |
| Terms used before they're taught | socket defined before use (port-pair b1); unicast/broadcast named in Part 1 (dns-dhcp b5) before Lab 11; implicit deny re-explained (ticket b2); trap, MIB, OID, agent, manager, community string, zone transfer, submission, certificate all defined on first use; NAT expanded aloud (ipsec b6) |
| Forward reference left hanging | "Hold that thought" (SFTP) is paid off one scene later; "part two" teasers (IP types 47/50/51, 1.1.1.1, traffic types) are paid off in Part 2 by name (gre, ipsec, traffic-types b6) |
| No praise after think-moments | Every G answer beat praises the method (see Predicts) |
| No spoken half-time point | Part 1 file-transfer b0 ("about halfway"); Part 2 ipsec b4 ("past the halfway point"); both at the real midpoint by word count (53% and 51% of each part's words) |
| Key change happens away from its device | DoorBuilding doors open/close ON the building; the reply swap happens inside the header table; NAT traversal's UDP header snaps ON the ESP packet |
| Facts for two options piled up without labels | Every comparison is a labelled table built column by column (file movers, secure pairs, look-alikes) or a labelled split stage (SNMP / syslog) |
| Lab frames buried under overlays | Lab strips are one strip at the bottom with ≤ 2 small items; the stage behind stays readable |
| Phone cells without words | Phone comparison rows use words ("Login: yes · Encrypted: no"), never ✓/✗ alone |
| Spoken address split across subtitles | Only two addresses are spoken ("one dot one dot one dot one", "dot one hundred"); "all two fifty-fives" instead of 255.255.255.255 |
| Labels cut by an outline | DoorBuilding plates sit inside the building; chips vanish into doors instead of covering plates |
| Text shown before it's spoken | Every label is on its word; the cold open's bad rule is spoken in the same beat it appears |
| Cue on the wrong occurrence | Every cue whose word repeats in its beat was checked by script and given #n where needed |

## Motion plan check (counted, not estimated)
Method (same as 1.3; the script is in the session scratchpad, plancheck.py): it reads every SAY line, finds each cue
word's position (first occurrence or #n, the same rule as `cueIndex`), and measures the longest run of spoken words
with no new event across the whole scene, including the tail of one beat plus the head of the next and the scene's
first and last words. Pins are excluded (the stillness scan skips them). A cue written «word~Ns» counts as an event every
second for N seconds. It also confirms every cue word is spoken in its beat and that no cue key repeats in a scene.
**Result: all cue words found, no duplicate keys, longest run ≤ 14 words in every scene** (14 words ≈ 5.6 s at 150 wpm,
≈ 4.8 s at the Heart voice's 175 wpm).

| Part 1 scene | longest run (words) | Part 2 scene | longest run (words) |
|---|---|---|---|
| open | 12 | open2 | 10 |
| title | 11 (icons draw from frame 1) | title2 | 7 |
| map | 13 | map2 | 8 |
| plan | 12 | plan2 | 12 |
| ports-map | 14 | snmp | 14 |
| port-pair | 13 | syslog | 14 |
| ticket | 14 | directory | 14 |
| proto-field | 14 | voice | 14 |
| tcp-udp | 13 | gre | 14 |
| ping-fail | 14 | ipsec | 14 |
| remote-access | 13 | traffic-types | 14 |
| file-transfer | 13 | secure-pairs | 14 |
| web-email | 14 | port-list | 14 |
| dns-dhcp | 14 | final2 | 13 |
| ntp | 14 | next2 | 5 |
| log-final | 13 | homework2 | 14 (+ the row bar moves continuously) |
| next1 | 6 | | |
| homework1 | 12 (+ the row bar) | | |

Several scenes sit exactly at 14: the builder must not drop any listed event, and the stillness scan after recording is
the real gate. Other motion rules applied: one main mover per beat (secondary events are tags, pulses and chips); every
scene's set is drawn from its first frame (each scene lists its Set); every transition dissolves (no `enter: 'cut'` is
planned, because no two adjacent scenes end and start on an identical frame); no camera moves are planned.

## Pronunciation watch-list (phonemize every one IN CONTEXT before recording; add SPOKEN fixes only after checking)
Acronyms: IANA ("eye-ANN-uh"), TCP, UDP, ICMP, SCTP, SSH, SFTP, FTPS, FTP, TFTP, SMB, NAS, HTTP, HTTPS, TLS, SMTP, SMTPS
(target "S M T P S"), IMAP ("eye-map"), "POP three", DNS, DHCP, DORA ("DOR-uh", the name), NTP, GPS, SNMP, MIB ("mib"),
OID ("O I D"), NMS, LDAP ("ELL-dap"), LDAPS ("ELL-daps"), SQL (Microsoft says "sequel"; pick one and keep it: "sequel"),
RDP, VNC, VoIP ("voyp"), SIP ("sip"), RTP, QoS (existing fix), GRE ("G R E"), PPTP, IPsec ("I P sec"), IKE ("ike",
rhymes with bike), AH ("A H": watch the existing letter-A rule, it must not become "uh"), ESP, NAT ("nat"), IGMP, OSPF,
IPv4 / IPv6 (existing fix), CDNs ("C D N's"), VPN, TTL, ARP (existing fix), MAC (existing fix), OS, "two-c" ("two C").
Names: Telnet, Wireshark (not spoken), WannaCry ("wanna cry"), PostgreSQL ("post-gres"), FrontDesk ("front desk"),
ExamRoom ("exam room"), CloudGW ("cloud G W"), R1 ("R one"), Records, Dr. Patel, Active Directory, UPDOWN ("up down"),
LINK.
Numbers (check each reads as written): "five one five four four", "four forty-three", "four forty-five", "eighty-eighty",
"thirty-three eighty-nine", "fourteen thirty-three", "fifty sixty", "fifty sixty-one", "fifty-nine hundred", "forty-five
hundred", "five hundred", "one sixty-one", "one sixty-two", "one twenty-three", "five fourteen", "five eighty-seven", "four
sixty-five", "three eighty-nine", "six thirty-six", "sixty-seven", "sixty-eight", "sixty-nine", "ten twenty-three", "ten
twenty-four", "forty-nine one fifty-one", "forty-nine one fifty-two", "two twenty-four", "two thirty-nine", "all two
fifty-fives", "one dot one dot one dot one", "dot one hundred", "two fourteen and seven seconds", "twenty seventeen",
"January, two thousand one", "five four three two", "all Fs" ("all F's").

## Component changes (shared components; every chapter's frames that use them must be re-checked)
1. **lessons.js**: register '1.4' as an ARRAY of two lessons (each `{ ...LESSON, audio }`, `partTitle` "Doors and
   everyday services" / "Watching, tunnels, and who gets the packet"), and add `PATHS['network-plus']['1.4']`:
   video 1 → pages 1–6 → labs ['ch1-4-every-door-has-a-number'] → video 2 → pages 7–13 → labs
   ['ch1-4-doors-only-where-needed', 'ch1-4-keeping-watch'] → quiz. Mark both lessons `draft: true` until they ship.
2. **class-plan** (teach.js `ClassPlan`):
   - `compactOther: true` (intro): rows outside this part's block (this part's video + its homework rows) draw as
     one-line 52-unit rows (phone) / 44-unit rows (desktop) at 45% opacity, and done rows (earlier parts) get a ✓;
     this part's rows keep 80 (phone) / 64 (desktop). Budgets: P1 phone 3 × 80 + 5 × 52 = 500 ≤ 522; P2 phone
     3 × 52 + 5 × 70 = 506 ≤ 522 (P2's own rows drop to 70 because five of them are full rows); desktop P1
     3 × 64 + 5 × 44 = 412, P2 3 × 44 + 5 × 64 = 452: **verify against the desktop band** (top/bottom in teach.js) and
     fall back to 40-unit compact rows if needed. Without the flag nothing changes (re-check 1.1's plan frames: it has
     9 rows and doesn't set the flag).
   - `lineCues` in **intro** mode too (today only homework uses them): P1 plan b0 types Lab 11's desc and opens lines
     on «wire» / «opens».
   - `labSlots: { cue }` with no numCue/chainCue must work (P2 plan2 b0).
3. **part-map** (teach.js `PartMap`): `peekCues: { [cueKey]: partIndex }`: on the cue, ring a non-current part's card;
   desktop: its items brighten 35% → 70% one by one over 3 s; phone: its one-line card glows and its title types.
   Also `doneParts: true`: parts before `current` draw a ✓ on their title and tick their items (today `PartMap` only
   ticks items of the CURRENT part via doneCues); map2 b0 pops it on «behind».
4. **title-icons**: rename np-1-3a's `title-cloud` to a shared `title-icons` (keep 'title-cloud' as an alias so 1.3 is
   untouched), and let `icons` take every Glyph kind (door, lock, eye, queue, globe…) and DevShape type (server, pc,
   router). Title wrapping on phone: up to 3 lines at 44 units for the Part 2 title.
5. **header-fields** is reused unchanged; export `HeaderFields` from np-1-1.js so the new `pair-rule` wrapper (P1
   port-pair) can draw the rule card under the dimmed table in b3–b4 without changing the shared component. The visual
   name becomes `pair-rule` (it passes the header-fields visual through).
6. **RuleRows**: move from np-1-3d.js into np-1-3.js and export it (P2 ipsec b4–b7, P1 ticket's policy card if the
   builder prefers it to a plain card). Keep the 1.3 look: rule-number column, dashed scan = checked/no match, fill =
   match, red fill only for a real fault.
7. **Tunnel tube**: 1.3 built `Tube({ pts, p, o, dash, glow, w })` inside np-1-3d.js (1.2's `tun` is a local closure in
   `VpnTunnel`, not reusable). Move `Tube` into np-1-3.js and export it; it draws the SSH tube, the TLS tube, the VPN
   tube and the GRE/IPsec tunnels here.
8. **Glyph** (np-1-2.js): new kinds `folder`, `bell`, `deskphone`, `ear` (IGMP snooping), `fan`, `fingerprint`; check
   that `lock`, `eye`, `door`, `globe`, `queue` already cover the rest.
9. **KIT XBadge `tone: 'neutral'`**: exists (LessonAnims.js, added for 1.3); reuse it for every blocked probe.
10. **VpcMap thumbnail** (directory b5): a scaled VpcMap at ~0.35 on desktop only; on phone use a text chip "1.3:
    private subnet" (a scaled map would push labels under 19 units).

## New components (build risk and what each reuses)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| DoorBuilding (shared) | open, ports-map, ticket b4, remote-access, web-mail, secure-pairs | **Medium-high** | KIT Glyph 'door', Txt; build + capture-lint it ALONE first with 6 doors, every state, desktop + phone |
| LogLines (shared) | open, ticket, log-final | Medium | mono spans + brackets; phone two-line entries and the bottom decode band; lint alone first |
| MsgLadder (shared) | file-movers, web-mail, dora-ladder, snmp-ward, sip-rtp | Medium | Arrow, Chip, Pill; broadcast ripple; phone ≤ 7 rows |
| PacketBar (shared) | proto-field, gre-wrap, ipsec-parts, ping-fail b4 | Medium | horizontal desktop, **vertical phone**; NEW tag rule; dashed `enc` blocks |
| TicketCard (shared) | open, ticket, open2, voice, ipsec, final2 | Low | the 1.1 Ticket look + CLOSED stamp |
| `log-open` | P1 open | Medium | KIT Firewall, DanaBubble, LogLines, DoorBuilding |
| `pair-rule` | P1 port-pair | Low | HeaderFields (exported) + a rule card |
| `log-read` | P1 ticket, log-final | Medium | LogLines, DoorBuilding (ticket b4); phone "active entry" layout in log-final |
| `port-doors` | P1 ports-map | Medium | DoorBuilding, word cards, number strip (not to scale) |
| `proto-field` | P1 proto-field | Medium | PacketBar, a growing IP-types table |
| `tcp-udp-pick` | P1 tcp-udp | Medium | two bins, chips dropping, phone one-card-at-a-time reasons |
| `ping-fail` | P1 ping-fail | Medium | Firewall, Pkt, a terminal box, mini traceroute path |
| `remote-doors` | P1 remote-access | **Medium-high** | DoorBuilding (closet variant), `Tube`, eavesdropper, policy card; many props |
| `file-movers` | P1 file-transfer | **Medium-high** | MsgLadder, comparison card (desktop columns / phone two-line rows), world strip for WannaCry |
| `web-mail` | P1 web-email | Medium-high | MsgLadder for TLS, then a 4-stop mail map (two layouts) |
| `dora-ladder` | P1 dns-dhcp | Medium | MsgLadder with broadcast ripples, field chips |
| `ntp-time` | P1 ntp | Medium | clocks, strata pyramid, reason cards, laptop puzzle |
| `two-tickets` | P2 open2, final2 | Low-medium | TicketCard ×2, `Tube`, phones |
| `snmp-ward` | P2 snmp | Medium-high | MsgLadder, MIB tree, ward morph (devices ↔ beds) |
| `syslog-sev` | P2 syslog | Medium | severity ladder (8 rows), message brackets, split stage |
| `ldap-sql` | P2 directory | Medium | DoorBuilding doors, pattern card, cylinders, VpcMap thumbnail (desktop) |
| `sip-rtp` | P2 voice | Medium | MsgLadder lanes, restaurant icons, firewall stage |
| `gre-wrap` | P2 gre | Low-medium | PacketBar, `Tube` |
| `ipsec-parts` | P2 ipsec | **High** | RuleRows, PacketBar, NAT box + NAT-T wrap, two mode layouts; the longest scene: build b4–b7 first |
| `cast-types` | P2 traffic-types | **Medium-high** | small LAN map with four delivery modes, world strip for anycast, analogy table |
| `secure-pairs` | P2 secure-pairs | Medium | two-column table, audit card, DoorBuilding with allow list |
| `port-memory` | P2 port-list | Medium-high | number line (desktop one row, phone three rows), arcs, "no ports" shelf, look-alike card |

Suggested build order: DoorBuilding, LogLines, MsgLadder, PacketBar (each linted alone) → Part 1 scenes in order →
Part 2 scenes, starting with `ipsec-parts` and `cast-types` (the two hardest). Files: np-1-4.js (shared), np-1-4a.js
(P1 open … ping-fail), np-1-4b.js (P1 remote-access … log-final), np-1-4c.js (P2 open2 … voice), np-1-4d.js (P2 gre …
final2); LessonPlayer imports each once.

## Questions for the plan reviewers (things the editor was unsure about)
1. **Two parts vs one long video.** 43–45 recorded minutes is only a little over the ceiling. The plan splits; if the
   panel prefers one video, the cut list would be: port-list b0 + b7 (the look-alikes, kept in the reading's table),
   tcp-udp b5 (the memory aid), web-email b7 (the 465 caveat), gre b3 (PPTP), remote-access b6 (VNC), ports-map b4,
   directory b0's last sentence — about 650 words, leaving ~41 min. The editor's view: split, for spacing and the lab
   in between.
2. **The story firewall.** The clinic's edge firewall exists only in the story (the labs have none). Is the one clause
   in secure-pairs b7 enough, or should Lab 12's hand-off say more?
3. **Ticket two's network.** The class says the VPN crosses Dana's edge firewall with no NAT in between (the chapter's
   example). R1 is the clinic's router with the public address; the firewall is drawn between R1 and the internet. SME:
   is that placement fine for a Network+ learner, or should the firewall sit inside R1?
4. **"basic IPsec tunnel"** (gre b2) stands in for the chapter's "policy-based IPsec tunnel" to avoid a term the class
   hasn't taught. SME: acceptable?
5. **SQL pronunciation**: "sequel" (Microsoft) vs "S Q L". The plan picks "sequel".
6. **The UDP memory aid** "the quick, the constant, and the clueless" (tcp-udp b5): teacher, keep or cut?
7. **Exam pins**: 7 narrated pins (port-pair, tcp-udp, file-transfer, dns-dhcp, snmp, ipsec, port-list). Too many for
   two 22-minute parts?

## Review log
### Round 1 (v1 plan) — pending
Plan briefs to generate with `scripts/lesson-review/plan_briefs.py` (SME, master teacher, motion designer, blind
beginner with the chapter quiz + checks, phone learner). Not yet APPROVED.
