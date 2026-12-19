# Network+ 1.8 Modern Network Environments — Part 1 "Networks run by software" — video plan

Status: APPROVED 2026-12-18 — v3 (all five reviewers APPROVE WITH CHANGES in the confirmation round; every required change applied, see Review log) · Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-1-7.md
(APPROVED v3, the newest multi-part plan: format, depth, shared sections), docs/video-plans/network-plus-1-6.md (single
video: story maps, analogy scenes), docs/video-plans/network-plus-1-4.md (the other two-part chapter: how two parts share
a map and a class plan). Every lesson in docs/video-review-panel.md, including "Chapter 1.7 (Phase 226)", is applied up
front ("Lessons applied").

Chapter 1.8 is **two videos** (shared decision, PLANNER_BRIEF): Part 1 "Networks run by software" (this file, pages 1,
2, 3, 5, 6, 7, 8: why-modern, sdn, sd-wan, zero-trust, sase-sse, iac, source-control) and Part 2 "New wrappers, new
addresses" (docs/video-plans/network-plus-1-8b.md, pages 4, 9, 10, 11: vxlan, ipv6, ipv6-transition, compare). **This
file also holds the sections both parts share:** the two-part chapter map (`CHAPTER_1_8_MAP`), the full learning path
(lessons.js `PATHS['1.8']`), the class-plan intro layout both parts use, the chapter's pronunciation watch-list, the
spoken-number and cue-key conventions, the ONE props spec of every drawing both parts use (`np-1-8.js`), the component
changes, and the one list of proposed chapter and lab edits ("Shared sections for both parts", "Shared components
(np-1-8.js) — reconciled", "Component changes", "Chapter and lab alignment (both parts)"). The two drafts were written
at the same time and **reconciled into one game plan in v1.1** ("Shared sections → Reconciliation decisions"; what
changed is in the Review log): Part 2 refers to every shared item here by name.

## Goals
- Objective 1.8 ("Summarize evolving use cases for modern network environments") has **22 official leaf bullets**
  (src/data/guides/network-plus/objectives.js). **Part 1 teaches 16 of them**, every one of them TAUGHT in this video
  (Coverage below), none left to the reading:
  - SDN and SD-WAN (ONE official bullet holding all four features; quarantine b5 says so once, v2): **Application
    aware**, **Zero-touch provisioning**, **Transport agnostic**, **Central policy management** (sdn, quarantine,
    sdn-nav, sd-wan, tuesday);
  - Zero trust architecture: **Policy-based authentication**, **Authorization**, **Least privilege access** (zero-trust,
    patel);
  - **Secure Access Secure Edge (SASE) / Security Service Edge (SSE)** (sase, one-policy), with the objective's spelling
    said and shown next to the industry name;
  - Infrastructure as code → Automation: **Playbooks/templates/reusable tasks**, **Configuration drift/compliance**,
    **Upgrades**, **Dynamic inventories** (iac, playbook, drift, upgrades);
  - Infrastructure as code → Source control: **Version control**, **Central repository**, **Conflict identification**,
    **Branching** (git, conflict).
  - Part 2 owns the other six: Data center interconnect (DCI), Layer 2 encapsulation (VXLAN), Mitigating address
    exhaustion, Tunneling, Dual stack, NAT64 (IPv6).
- The chapter's `supporting` topics on Part 1's pages, all taught: **data, control and management planes; APIs**
  (planes, city, apis: REST, JSON, GET/POST/PUT) and **SDN layers and northbound/southbound APIs** (sdn).
- What Part 1 must make understood (pages 1–3 and 5–8; each idea = what it is → how it works → a Brightwater example →
  a second example or angle → why it matters):
  - why hand configuration doesn't scale (slow, typos, devices drifting apart) — the cold open's laptop hunt, the
    300-clinic thought experiment;
  - the three planes (data forwards, control decides and builds the tables, management is how people and tools reach
    the device) on one change to R1 (`ip route 0.0.0.0 0.0.0.0 203.0.113.2`, FrontDesk → WebHost out G0/1); the city
    mapped and where it breaks (devices each decide alone); the second angle: locked out of SSH while the data plane
    keeps forwarding;
  - APIs for programs vs the CLI for people; REST (a web address per thing, HTTPS GET / POST / PUT); JSON
    (`{"hostname": "R1", "ntp_server": "192.168.10.10"}`);
  - SDN: control separated from data and centralized in a controller (often a cluster); the three layers; northbound
    (applications ↔ controller, usually REST/HTTPS) vs southbound (controller ↔ devices: OpenFlow, NETCONF, vendor
    protocols); "north/south" ≠ north-south traffic (1.6); the five-step policy change; **central policy management**
    ("guests may not reach Records"); the cold open solved (one quarantine action that follows the laptop);
    **application aware** (by application, not address and port); the navigation app mapped and where it breaks
    (controller down → forwarding continues, change stops → redundant clusters); SDN vs NFV (1.3);
  - IaC: files as the record of intended state; imperative vs declarative; **idempotent**; Ansible (SSH/APIs, no
    agent) and Terraform named, "the exam asks the ideas"; a playbook line by line (inventory and groups, variables
    file, YAML, `hosts`, `tasks`, `ios_config` / `ios_banner` modules, `{{ ntp_server }}`); templates; reusable tasks
    (roles); NTP on 300 routers (25 hours by hand vs one variable: 298 changed, 2 unreachable); **drift** (South's
    logging line removed at 2 a.m.); **compliance** (SSH only, NTP set, logging on, banner present); remediate or flag;
    **upgrades** (pre-checks, backup, copy, checksum, reload in the window, post-checks, roll back; staged); **dynamic
    vs static inventories** (sources of truth); mistakes scale too → review + source control;
  - source control: commit, diff, who/when/why, compare and roll back (**version control**); the **central
    repository**, pull/push, single source of truth; **branching**, main = production, merge (pull) request; **conflict
    identification** (same lines changed differently → a person decides; different parts merge automatically); the
    North VLAN 40 "Imaging" vs Sam's "X-ray" example; the shared document mapped and where it breaks;
  - SD-WAN: the old MPLS hub-and-spoke and the cloud hairpin; edges, encrypted IPsec overlay, orchestrator; the four
    features (**transport agnostic** ≠ TCP/UDP; **application aware** with latency/jitter/loss; **zero-touch
    provisioning** with serial number + certificate; **central policy management**); local breakout; Brightwater's three
    policies and Tuesday at North (4% loss → calls to 5G, X-ray uploads stay because TCP resends; 10:40 back; a fourth
    clinic by ZTP); the exam phrases → feature;
  - zero trust: castle and moat and its three weak spots; never trust, always verify; a design approach (NIST SP
    800-207), not a product; **policy-based authentication** (identity + MFA, device health, location, time, risk);
    **authorization** (who vs what; per resource, per request, re-checked); policy decision point vs policy
    enforcement point; **least privilege** (specific apps; admin rights for a window); Dr. Patel from home, including
    the mid-session revocation; VPN vs ZTNA; microsegmentation (1.6); the hotel key card mapped and where it breaks;
  - SASE and SSE: security stuck at HQ; PoPs; SASE = SD-WAN + cloud security; the objective's "Secure Access Secure
    Edge" vs "Secure Access Service Edge"; SSE = the security half alone; SWG, CASB, ZTNA, FWaaS with the chapter's
    examples; one request step by step; Brightwater "one policy, everywhere" (15 ms vs 60 ms; Dana's one block); why it
    matters and the trade-off (one provider for both).
- Reading-only on Part 1's pages (named in the video at most, detail left to the page): the "What the exam expects"
  paragraph (said in map b2 in one line), Ansible's "role" term (page 7; the video says "reusable task"), BGP EVPN (page
  4, Part 2), the "Exam phrases" table's exact wording (tuesday b8 says the four phrases, the page has the table).
- Labs (network-plus-guide.js, chapter '1.8'): **no lab follows Part 1** (the shared learning path puts all three after
  video 2: the labs are IPv6 work or build on the IPv6 tunnel file). Part 1 points at the one lab that practises its
  ideas, so the lab feels familiar when it comes:
  - **Lab 25 "The Golden Config: Backups, Drift, and Versions"** (50 min, intermediate, opens
    **brightwater-1-8-tunnel.pkt** (Lab 24's save), saves **brightwater-1-8-golden.pkt**): ConfigServer 192.168.50.10 as
    the central store (step 2's checkpoint: "the central repository"), an unrecorded route on South caught by comparing
    with south-v1.cfg (step 3: "configuration drift"), copying v1 back merges instead of replacing (step 4), one banner
    on all three routers saved as v2 with a change log (step 5: version control), an upgrade plan (step 6). Pointers:
    drift b6 (spoken + LabStrip), upgrades b3 (spoken + top-lane chip: step 6's upgrade runbook, v2), conflict b9
    (spoken + LabStrip), homework1 b2 (spoken).
  - Labs 23 and 24 (dual stack, the IPv6 tunnel) are named only in the class-plan scenes, by what they do.

### Quiz map (every item → where this video teaches it)
Item numbers are positions in src/data/guides/network-plus/ch-1-8-practice.js (QUIZ 1–25, CHECKS by page, PRETEST
1–5), checked against the file 2026-12-18.

| Item | Answer | Taught in |
|---|---|---|
| PRETEST 1 what the control plane does | decides where traffic goes, builds the tables | planes b2, b5, b6 pin |
| PRETEST 2 broadband + 5G, voice moved to the better link | SD-WAN | sd-wan b3–b4, tuesday b1–b4 |
| PRETEST 3 which statement describes zero trust | no trust from location; verify every request | zero-trust b3; patel b3 (re-checked, not once at login: the A distractor) |
| PRETEST 5 configuration drift | real configs differing from intended ones | drift b3, b7 pin |
| CHECK why-modern 1 R1 looks up and sends out G0/1 | data plane | planes b5 (this exact example) |
| CHECK why-modern 2 why APIs, not the CLI | structured replies programs can parse | apis b2–b3 |
| CHECK sdn 1 what uses the northbound API | applications and dashboards | sdn b3–b4, b6 pin |
| CHECK sdn 2 what SDN separates | control plane from data plane | sdn b1, sdn-nav b7 pin |
| CHECK sd-wan 1 receptionist plugs it in, it downloads its config | zero-touch provisioning | sd-wan b5, tuesday b6 |
| CHECK sd-wan 2 "transport agnostic" | works over any mix of WAN link types | sd-wan b3 (incl. "not TCP and UDP", the B distractor) |
| CHECK zero-trust 1 which component allows or blocks | policy enforcement point | zero-trust b8, b10 pin; patel b7 (the lock on each door) |
| CHECK zero-trust 2 admin rights for a one-hour window | least privilege access | zero-trust b9 (this exact example: "admin rights for a change window") |
| CHECK sase-sse 1 SASE vs SSE | SASE includes SD-WAN; SSE is only the security part | sase b2–b3, one-policy b6 pin |
| CHECK sase-sse 2 block uploading patient records to a personal account | CASB | sase b5 (this exact example) |
| CHECK iac 1 second run changes nothing | idempotent | iac b3–b4 (G2) |
| CHECK iac 2 autoscaling adds three web servers overnight | dynamic inventory | upgrades b5 (this exact example) |
| CHECK source-control 1 same line changed differently on two branches | Git flags a merge conflict | conflict b3–b4 |
| CHECK source-control 2 ordering: pull → branch → edit + commit → merge request → merge | that order | conflict b0–b5 (the five steps in that order) |
| QUIZ 1 SSH, SNMP, syslog | management plane | planes b3, b6 pin |
| QUIZ 2 controller programs a switch's forwarding rules | southbound API | sdn b4, b6 pin |
| QUIZ 3 "guests may not reach Records" once, every switch enforces it | central policy management | sdn b0 (the policy), quarantine b0–b2 |
| QUIZ 4 edge measures jitter, moves video calls | application aware | sd-wan b4, tuesday b1–b4 |
| QUIZ 5 TWO SD-WAN features | transport agnostic, zero-touch provisioning | sd-wan b3, b5, b7 (the memory aid), tuesday b8 (v2: "broadband, LTE, which is 4G, and MPLS") (the distractors: least privilege = zero-trust b9; layer 2 encapsulation = VXLAN, next1 b1 "wraps whole frames") |
| QUIZ 6 why branch cloud traffic performed poorly | hairpinned through HQ | old-wan b2–b3 |
| QUIZ 10 MFA passed, denied because the disk isn't encrypted | policy-based authentication | zero-trust b5–b6, patel b1 (v2: "All three together are policy-based authentication", said AFTER the identity, device and context checks, with a bracket over all three rows) |
| QUIZ 11 authentication vs authorization | proves who vs decides access | zero-trust b7, b10 pin |
| QUIZ 12 why a VPN fits zero trust poorly | it places the user on the whole network | patel b4, sase b6 |
| QUIZ 13 has an SD-WAN, wants web filtering + CASB + ZTNA | SSE | sase b3 (this exact situation: "already has an SD-WAN it likes") |
| QUIZ 14 why SASE improves remote performance | security at a nearby PoP, not HQ | sase b1, one-policy b3, b5 |
| QUIZ 15 12 routers still allow Telnet, against the standard | a compliance check | drift b4 ("SSH only" is the standard's first line) |
| QUIZ 16 a template | a configuration with blanks filled per device | playbook b3, b5 (the form-letter picture, v2) |
| QUIZ 17 why an automated upgrade is safer | same checks and it can roll back | upgrades b0–b3 (incl. "staged", the B distractor; "maintenance window", the A distractor) |
| QUIZ 18 where automation reads approved templates | the central repository | git b3 ("the automation reads from it too") |
| QUIZ 19 why a branch, not main | main stays stable until reviewed | git b4–b5 |
| CHECK compare 1 (matching; page: compare) | SD-WAN ↔ hairpin over costly links; source control ↔ no history, review or rollback | old-wan b3 + tuesday b7; git b0–b2. VXLAN and NAT64 rows: Part 2 |
| CHECK compare 2 which pair is correctly matched (page: compare) | SSE: SWG, CASB, ZTNA, no SD-WAN | sase b3–b8; the distractors: SDN vs NFV (sdn-nav b5), ZTNA vs VPN (patel b4). Part 2 owns the page; Part 1 teaches every option |

Every other item (PRETEST 4; CHECKS vxlan, ipv6, ipv6-transition; QUIZ 7–9, 20–25) belongs to Part 2's pages. Nothing
on Part 1's pages is answerable only from the reading.

### Coverage (16 leaf bullets + 2 supporting topics → scenes)
why-modern → planes, city, apis (+ open b0–b4: the scaling problem) · sdn → sdn, quarantine, sdn-nav · iac → iac,
playbook, drift, upgrades · source-control → git, conflict · sd-wan → old-wan, sd-wan, tuesday · zero-trust →
zero-trust, patel · sase-sse → sase, one-policy · all → final. Application aware: quarantine b5, sd-wan b4, tuesday
b1–b4 · Zero-touch provisioning: sd-wan b5, tuesday b6 · Transport agnostic: sd-wan b3 · Central policy management:
quarantine b2, sd-wan b6, one-policy b4 · Policy-based authentication: zero-trust b5–b6, patel b1 · Authorization:
zero-trust b7–b8, patel b2 · Least privilege: zero-trust b9, patel b2 · SASE/SSE: sase b1–b8, one-policy · Playbooks /
templates / reusable tasks: playbook b0–b5 · Drift / compliance: drift b3–b7 · Upgrades: upgrades b0–b3 · Dynamic
inventories: upgrades b4–b5 · Version control: git b1–b2 · Central repository: git b3 · Branching: git b4–b5, conflict
b0–b2 · Conflict identification: conflict b3–b6.

## Length
Counted by script from the SAY lines below (scratchpad l18/p1/plancheck.py, the 1.7 checker, pins included):
- **v3: 5,789 words, 26 scenes, 164 beats** (8 narrated exam pins included; "Motion plan check" has the per-scene table)
  → ≈ 33 min at the Heart voice's ~175 wpm, **≈ 36 min recorded** at the ~162 wpm 1.6 and 1.7 actually recorded (v1.1:
  5,562 words ≈ 34 min; the five reviews' fixes added 224 words: the spoken look-alike contrasts, glosses, the Lab 25
  runbook pointer, "the second feature", the declarative line, the hotel's checkout and house key; v2: 5,786; the v3
  confirmation round added 3: plan b1's drift gloss "a device that no longer matches its saved configuration"). Under
  the 40-minute ceiling.
- **Why this length for seven pages:** 16 leaf bullets, each taught as what → how → example → second angle → why, plus
  two supporting topics (planes, APIs) the exam asks directly (QUIZ 1, CHECK why-modern 1–2). The series plan's ~19 min
  predates the build standard and the depth rule; at that pace each feature would get two sentences. Part 1's pages are
  59% of the chapter's words (4,874 of 8,311), so a longer Part 1 and a shorter Part 2 is the natural split.
- No durations are spoken for the video itself (the map shows the recorded minutes on its `minutesCue`); the homework's
  "about fifty minutes" for pages 1–3 and 5–8 is spoken once (4,874 of the chapter's 8,311 words × its 90 minutes ≈ 53
  min).

## Addresses and names (one source of truth: the chapter and the labs)
Every address below was checked with Python's `ipaddress` module (scratchpad l18/p1/checks.py; output quoted in
"Motion plan check → Number checks"). **Part 1 has no IPv6 address in any beat** (Part 2 owns every IPv6 number; the
next1 and homework scenes name IPv6 only as a topic).
- **Brightwater Veterinary Clinic**; mentor **Dana**; the learner is the junior tech; **Dr. Patel** (a vet, zero trust
  example); **Sam** (a teammate, source-control example). No other people.
- **The clinic (Labs 1–17, 20):** **R1** (G0/0 192.168.10.1 to the LAN, **G0/1 203.0.113.1** to the ISP),
  **FrontDesk** 192.168.10.11, **Records** 192.168.10.10 (also the clinic's **NTP** server since Lab 13: `ntp server
  192.168.10.10`, and the playbook's `ntp_server` value), **WebHost** 198.51.100.10 behind the **ISP** router (G0/0
  203.0.113.2). R1's default route (Lab 5): `ip route 0.0.0.0 0.0.0.0 203.0.113.2`. R1 is reached by **SSH** (Lab 12).
- **The three clinics (Labs 18, 22, 24, 25):** **HQ**, **North**, **South** routers. Part 1 never shows their WAN
  addresses (no beat needs them). Lab 25 adds **ConfigServer 192.168.50.10** (TFTP, on HQ G0/2, 192.168.50.0/24) and
  the files **hq-v1.cfg … south-v2.cfg**; drift b6 and conflict b9 show "ConfigServer" and "hq-v1.cfg / hq-v2.cfg" only.
- **The infected laptop (chapter page 2):** MAC **00:1b:63:84:45:e6** (shown in the chapter's colon form, never spoken in
  Part 1; Part 2's EUI-64 example uses the SAME MAC, as page 9 does, and names the scene it comes from: Part 2 eui64 b0
  "the infected laptop from the start of last class", with the same Laptop drawing). The laptop has no
  name or IP in any beat. Its switches are drawn generically ("HQ switch 1" … "South switch 2" in the hunt log), with
  no hostnames, port numbers or MAC tables invented: the log says only "not here" / "found".
- **SD-WAN (chapter page 3):** each clinic gets an **SD-WAN edge** with **cable broadband** and a **5G backup**; three
  policies: phone calls (lowest jitter; move if jitter > **30 ms** or loss > **1%**), X-ray uploads (either link,
  cheapest first), practice-management cloud app (local breakout). Tuesday **10:00** North's broadband loses **4%**;
  **10:40** fixed; "next month a fourth clinic".
- **Zero trust (page 5):** Dr. Patel, **Records app**, password + push prompt, company-managed / disk encrypted /
  patched this week, usual city / normal hours; an hour later antivirus reports a problem; the hotel's **room 412**.
- **SASE (page 6):** PoP **15 ms** away vs **60 ms** to HQ; Dana blocks a risky file-sharing site once.
- **IaC (page 7):** inventory group **clinic_routers** (the video's members: HQ, North, South, as in Lab 25 step 5's
  document prompt); variables file line **ntp_server: 192.168.10.10**; the chapter's playbook exactly ("Clinic router
  baseline", "Set the NTP server", "Set the login banner", `ios_banner` text "Brightwater Veterinary network. Authorized
  staff only." since alignment item 1 was applied (v3), shown in YAML block style so it fits); **300 routers × 5
  min = 1,500 min = 25 h**; report **298 changed, 2 unreachable**; South's logging line removed at **2 a.m.**; the
  compliance standard: SSH only (no Telnet), NTP set, logging to the syslog server, banner present.
- **Source control (page 8):** branch **add-north-imaging-vlan**; **VLAN 40 "Imaging"** at North; commit message "Add
  imaging VLAN 40 at North for the new X-ray room"; Dana reviews: **3 lines added, nothing removed** (v2, the SME's
  version: north_vars.yml gains three YAML lines, `- vlan: 40` / `name: Imaging` / `room: 4` (v3, beginner NEW-1: the
  third line no longer says "X-ray", so "X-ray" is only ever Sam's name), so "three lines" is true on screen); **Sam**
  ("another tech on the team", introduced in conflict b3) merged a branch an hour earlier that added the SAME three
  lines except **`name: X-ray`** (spelled as the subtitle spells it, on every card): with Git's default merge the two
  sides differ only on the `name:` line, so the conflict is that line alone (v3, SME N1).
- **Spoken numbers** (SAY carries them as words so subtitles never split a number, the 1.3 convention phraseChunks
  protects): "twenty-two labs", "three hundred", "five minutes", "twenty-five hours", "two hundred ninety-eight",
  "thirty milliseconds", "one percent", "four percent", "ten o'clock", "ten forty", "fifteen milliseconds", "sixty",
  "VLAN forty", "room four twelve", "Lab twenty-five", "chapter one point six". Device and interface names are in their
  on-screen form in SAY ("R1", "G0/1", "FrontDesk", "WebHost") with SPOKEN fixes (Pronunciation). The command `ip route
  0.0.0.0 0.0.0.0 203.0.113.2`, the MAC, the YAML and the JSON are on screen only, never read out; the narration names
  what they do.
- Labs named in narration: **Lab twenty-five** only (drift b6, upgrades b3 (v2), conflict b9, homework1 b2). The plan scene describes
  Labs 23–25 by what they do.

## Chapter and lab alignment (both parts)
ONE list for the whole chapter (v1.1: Part 1's A1–A6 and Part 2's C1–C5, renumbered 1–11; reconciliation; v2 adds item
12 from the SME review): every chapter or lab edit either plan proposes, with file, line, the problem and the exact old →
new text for a find/replace. Lines re-checked 2026-12-18 at reconciliation and again at v2. **Status at v3: items 1, 7,
8, 9 and 12 are APPLIED in the repo** (working tree, commit cc9f7ca; the SME and teacher confirmed each one's exact new
text: ch-1-8.js lines 114, 269, 357, 404; network-plus-guide.js line 3771), and both plans now show the new text. **No
edit:** items 2–6, 10 and 11 (listed so reviewers don't flag them).
**SME verdicts (plan review, v2):** the SME checked items 1–11 against the files and agrees with every one; item 9 is a
real inconsistency and the one-string edit is right (2001:db8:10:120::/64 is inside 2001:db8:10::/48 and overlaps
nothing: re-checked with `ipaddress` at v2); item 8's "clinic number" is a real dangling reason. The SME added item 12.

1. **Page 7's playbook banner text vs Lab 25** (optional; was A1; **APPLIED**, v3: ch-1-8.js line 269 now has the new
   text, and Part 1's YamlCard and playbook b4's banner strip show it in block style; see the playbook Set) — src/data/guides/network-plus/ch-1-8.js line 269
   (iac, "A short playbook, line by line"). Problem (before the edit): the chapter's `ios_banner` text was "Authorized use only"; Lab 25 step
   5 (src/data/labs/network-plus-guide.js line 4052) applies `banner motd #Brightwater Veterinary network. Authorized
   staff only.#`, and its document prompt (line 4063) asks for "the three lines of a playbook task that would apply this
   banner to a group called clinic_routers", so a learner copying the page's task gets a different banner from the
   lab's. Old: `ios_banner: { banner: motd, text: "Authorized use only" }` → new: `ios_banner: { banner: motd, text:
   "Brightwater Veterinary network. Authorized staff only." }`. (v3: the line is 98 characters, so the YamlCard writes the
   task in YAML block style: desktop `ios_banner:` / `banner: motd` / `text: "Brightwater Veterinary network.` /
   `Authorized staff only."`, phone the same with the text split after "Veterinary"; git b1's invented diff line
   "+ banner motd #Authorized use only#" is a different commit, not page 7, and stays.)
2. **Page 2's "spine-and-leaf fabrics … often run by a controller"** (no edit; was A2) — ch-1-8.js line 84. Hedged
   correctly ("often"); the video says the same.
3. **Page 3's ZTP "proves its identity (its serial number and a built-in certificate)"** (no edit; was A3) — ch-1-8.js
   line 102. Part 1 sd-wan b5 says the same.
4. **Page 6's CASB example vs CHECK sase-sse 2** (no edit; was A4) — ch-1-8.js line 232 ("patient records … personal
   file-sharing account") vs ch-1-8-practice.js CHECK sase-sse 2 ("personal cloud storage account"). Same meaning; Part 1
   sase b5 says "a personal file-sharing account", as the page does.
5. **Page 1's "Across 22 labs"** (no edit; was A5) — ch-1-8.js line 16. Verified: Labs 1–22 precede chapter 1.8 (Lab 22
   is chapter 1.7's last). Part 1 open b0 says "twenty-two labs". If a lab is ever added before 1.8, both change together.
6. **Lab 25's drift story vs page 7's** (no edit; was A6) — page 7 (ch-1-8.js line 270): "South's logging line removed
   at 2 a.m."; Lab 25's briefing (network-plus-guide.js line 3949) and step 3 (line 4004): "an unrecorded static route
   on South". Both are South and both are unrecorded changes; Part 1 drift b3 tells the chapter's story and drift b6
   names the lab's in one sentence, so neither surprises the learner.
7. **Page 10's "legacy.example" is WebHost** (SHOULD; was C1; **APPLIED**, v3; v2 decision: the chapter drops "legacy.example") —
   ch-1-8.js line 404 (ipv6-transition, the worked example). Problem: page 1 (line 27) and Lab 24 step 6
   (network-plus-guide.js line 3923) call 198.51.100.10 **WebHost** (the server chapter 1.2's Lab 5 adds, line 1089);
   page 10 gives the same address the name "legacy.example" without saying they are one server. Old: `The phone looks
   up legacy.example. The name has only an IPv4 address: 198.51.100.10.` → new: `The phone looks up WebHost's name
   (WebHost is the IPv4-only web server from chapter 1.2's labs). The name has only an IPv4 address: 198.51.100.10.`
   (v2: Part 2's nat64 names the server **WebHost on screen and in narration** on both layouts, so the desktop/phone
   mismatch the teacher and phone reviewers found ("AAAA? legacy.example" vs "AAAA? WebHost") goes away; "legacy.example"
   appears nowhere in either video. `grep legacy.example` finds only line 404 in the chapter, practice file and labs.)
8. **Page 9's "chosen to echo North's clinic number"** (SHOULD; was C2; **APPLIED**, v3) — ch-1-8.js line 357 (ipv6, the /48 plan).
   Problem: North has no clinic number anywhere in the chapter or the labs (Lab 18's HQ, North and South use 10.0, 10.1
   and 10.2), so the reason given can't be followed. Old: `so 11 here is hex (17 in decimal), chosen to echo North's
   clinic number.` → new: `so 11 here is hex (17 in decimal); any unused value would do.` (Part 2 prefixes b5 says only
   "and remember, that's hex: seventeen".)
9. **South's IPv6 LAN: Lab 23's plan vs Lab 24's loopback** (SHOULD; was C3; **APPLIED**, v3) — src/data/labs/network-plus-guide.js
   line 3771 (Lab 23 "Two Stacks" step 6, `verify`). Problem: Lab 23's example plan gives South
   2001:db8:10:12::/64; Lab 24 gives South's IPv6 LAN the loopback 2001:db8:10:120::1/64 (step 1's hint, line 3823;
   steps 3–4, lines 3870–3891; its topology label, line 170; HQ gets :100:) and its briefing says the loopbacks "stand in
   for the clinics' IPv6 LANs", so a learner who kept Lab 23's plan sees South get a second /64. **Smallest edit that
   makes the chapter and both labs agree:** one string in Lab 23's verify text. Lab 24 (commands, hints, verify text,
   checkpoints, topology) and the chapter stay as they are; Lab 23 step 6's checkpoint (why guest Wi-Fi gets a full /64)
   is unaffected; page 9 plans only the clinic LAN :1:, guest :2: and North :11:, so it doesn't name South at all. Old:
   `South 2001:db8:10:12::/64 (any unused fourth-group values work)` → new: `South 2001:db8:10:120::/64 (any unused
   fourth-group values work; Lab 24 uses :120: for South's LAN)`. Checked with Python `ipaddress`: 2001:db8:10:120::/64
   lies inside 2001:db8:10::/48 and overlaps none of the plan's other /64s (:1:, :2:, :3:, :11:) nor Lab 24's HQ :100:
   or tunnel :ffff:. The video already agrees with both labs after the edit: Part 2 prefixes b5 uses :1:, :2:, :11:;
   tunnel b0 uses :100: and :120:.
10. **Page 4's "exactly like Lab 19"** (no edit; was C4) — ch-1-8.js line 148. Lab 19's fabric has two leaves and the
    example four, but the ECMP behaviour is the same, so it's fine as written. Part 2 vxlan-walk b5 says "just like your
    spine and leaf lab, Lab nineteen".
11. **Page 9's "By convention, a single zero group is just written 0, not ::."** (no edit; was C5) — ch-1-8.js line
    339. RFC 5952 makes it a MUST for the canonical (shortest) form, but an address that uses :: for one zero group is
    still valid, which "convention" allows. Part 2 shorten b5 keeps the page's "by convention" and adds that an
    unshortened address is still valid. (If an edit is ever wanted: old `By convention, a single zero group is just
    written 0, not ::.` → new `By convention, and in the standard shortest form, a single zero group is just written 0,
    not ::.`)

12. **Page 3's "just a little slower"** (SHOULD; new at v2, SME S1; **APPLIED**, v3) — src/data/guides/network-plus/ch-1-8.js line 114
    (sd-wan, the Tuesday story). Problem: 4% packet loss is severe for TCP (congestion control cuts the window on every
    loss, and throughput falls several times over), so "a little slower" will mislead a learner who later troubleshoots
    loss in chapter 5.4. Old: `so the upload still finishes, just a little slower.` → new: `so the upload still
    finishes, only slower.` Lands with Part 1's video (tuesday b4 now says "just slower"; the screen's "the flow's speed
    drops" loses "a little").

**Video-only choices (no chapter edit; listed so reviewers don't flag them; V1–V5 Part 1, V6–V10 Part 2):**
- **V1** Scene order follows the series plan, not page order: planes → SDN → IaC → source control → SD-WAN → zero trust
  → SASE (pages 1, 2, 7, 8, 3, 5, 6). Why: (1) SDN, IaC and source control are the three ways software configures
  devices (a controller pushes rules over APIs → playbooks push configuration over the same APIs → the playbook files
  need history and review), each scene building on the last; (2) SASE = SD-WAN + SSE and SSE contains ZTNA, so SASE
  must come after SD-WAN and zero trust, and it is the natural last idea (it pulls the second half together); (3) the
  SDN features central policy management and application aware come back in SD-WAN nine minutes later as a spaced
  callback, and zero-touch provisioning lands right after IaC ("automation for one box"); (4) the chapter map's items
  (shared decision) are in this order. The player's page chip shows each scene's real page.
- **V2** The cold open's hunt is drawn on three clinics (HQ, North, South) with two generic switches each; the chapter
  says "check MAC tables switch by switch" without a count. The "four switches" checked is a property of the drawing.
- **V3** "Seconds" for the controller's quarantine (open b4) is the series plan's word for the chapter's "programs the
  right switch at once".
- **V4** The planes scene's "locked out of SSH while the data plane keeps forwarding" angle is the series plan's; the
  chapter doesn't have it. It is true of every device the labs use (a bad `access-class` or vty change cuts SSH; the
  forwarding tables don't change).
- **V5** "Here's how I remember the four" (SD-WAN: any link, knows the app, plugs itself in, one rulebook) and the SSE
  aid (the web, cloud apps, your private apps, everything else) are the video's memory aids; the pages have the
  features and the services table.
- **V6** (Part 2) the chapter's VXLAN example happens in Riverside's data center (1.6's four-rack fabric; Lab 23's
  briefing names Riverside's IPv6 archive).
- **V7** (Part 2) page 9's EUI-64 MAC is the infected laptop's from page 2 (the chapter uses 00:1b:63:84:45:e6 on both
  pages without linking them): Part 2 eui64 b0 says "the infected laptop from the start of last class. Say it's been
  cleaned up and plugged into the clinic LAN", so page 9's clinic prefix (2001:db8:10:1::/64) still applies; "yours in
  Packet Tracer will be different".
- **V8** (Part 2) the IPv6-only phone is Dana's.
- **V9** (Part 2) the moved VM is **VM-B** (v2, teacher M4: vxlan-why moves VM-B from rack one to rack four and
  vxlan-walk ends "VM-B still answers at its old address"); VM-A stays in rack one; dci's VM is "the X-ray archive"
  (Part 2's choice).
- **V10** (Part 2) Part 2's scene order = page order (4, 9, 10, 11), because shortening must come before any prefix is
  read and the types table reads prefixes; page 9's sub-order is kept except that the address types follow the /48 plan,
  as on the page.

## Story
- **Cold open (problem):** class picks up after the 1.7 workout ("Across twenty-two labs, you've typed every command
  by hand"). Brightwater now runs three clinics, HQ, North and South. A security alert names an infected laptop by its
  MAC address only. By hand: log into each switch, read its MAC table, "not here", next switch… found on North's
  second switch after four switches, shut the port. Then the vet carries the laptop to another room and the hunt starts
  again. "Now picture three hundred clinics." Promise: by the end of class the same job takes one action, in one place,
  in seconds.
- **Thread:** the alert card docks as a chip ("Alert · MAC …84:45:e6", top lane, v2: the hunted address stays visible) at the end of the open and leaves
  as the planes scene starts (a dock chip over five teaching scenes would crowd the top lane); it returns in
  **quarantine** (the payoff: one controller action, the rule follows the laptop to its new port, the alert is stamped
  CLOSED ✓ and the hunt log from the open is struck through). It is **hidden** from sdn-nav on (1.4 lesson: a story chip
  never sits on screen while a different answer is taught). The second half's thread is Brightwater's three clinics:
  the SD-WAN edges (sd-wan, tuesday), Dr. Patel at home (patel), the PoPs (sase, one-policy).
- **Payoff (final):** "a modern Brightwater" drawn on one ClinicWan: the controller quarantines the laptop wherever it
  plugs in; the switches keep forwarding on their own data planes; every change is a file in the central repository,
  reviewed on a branch and applied by a playbook, with a nightly drift check; the WAN is an SD-WAN steered by
  application from one orchestrator; every user goes through a nearby PoP that checks every request. One theme: decide
  once, centrally, let software apply it everywhere, with a record of who changed what. Then the look-alikes that cost
  points.

## Scenes

| # | id | title | page | hero animation | pins / labs |
|---|---|---|---|---|---|
| 1 | open | The infected laptop | sdn ("Quarantine a laptop: two ways") + why-modern | `laptop-hunt` (new; ClinicWan `rooms`, AlertCard, HuntLog) | — |
| 2 | title | Networks Run by Software | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | — | `part-map` (reused, two parts) | — |
| 4 | plan | Class plan | — | `class-plan` intro (reused + CC1) | Labs 23–25 (by what they do) |
| 5 | planes | Three jobs, three planes | why-modern | `plane-stack` (new; PlaneStack, Dev, LogLines) | exam pin |
| 6 | city | A city, and a locked door | why-modern | `plane-city` (new; CityGrid, PlaneStack mini) | — |
| 7 | apis | Why typing doesn't scale | why-modern | `api-call` (new; MsgLadder, LogLines) | — |
| 8 | sdn | Software-defined networking | sdn | `sdn-layers` (new; CtrlMap, PlaneStack) | exam pin |
| 9 | quarantine | One policy, every switch | sdn | `sdn-quarantine` (new; ClinicWan `rooms`, CtrlMap, PolicyCard, AlertCard) | — |
| 10 | sdn-nav | A navigation app | sdn | `sdn-nav` (new; NavApp, CtrlMap) | G1, exam pin |
| 11 | iac | Infrastructure as code | iac | `iac-files` (new; FileCard, Dev) | G2 |
| 12 | playbook | A playbook, line by line | iac | `playbook-read` (new; YamlCard, FeatureTracker) | — |
| 13 | drift | Three hundred routers | iac | `drift-fleet` (new; Fleet, ReportCard, FeatureTracker, LabStrip) | Lab 25, exam pin |
| 14 | upgrades | Upgrades and inventories | iac | `upgrade-steps` (new; StepList, Fleet, FeatureTracker) | Lab 25 (spoken + chip), exam pin |
| 15 | git | Source control | source-control | `git-graph` (new; CommitGraph, DiffCard, FeatureTracker) | — |
| 16 | conflict | A VLAN at North | source-control | `git-conflict` (new; CommitGraph, DiffCard, DocCard, LabStrip) | Lab 25, exam pin |
| 17 | old-wan | The old branch WAN | sd-wan | `wan-hairpin` (new; ClinicWan `wan`) | — |
| 18 | sd-wan | SD-WAN | sd-wan | `sd-wan-overlay` (new; ClinicWan, WrapBar, FeatureTracker) | — |
| 19 | tuesday | Tuesday at North | sd-wan | `sd-wan-tuesday` (new; ClinicWan, PolicyCard rows, MeterChip) | G3 |
| 20 | zero-trust | Zero trust | zero-trust | `zero-trust` (new; Castle, CheckGate, FeatureTracker) | exam pin |
| 21 | patel | Dr. Patel, from home | zero-trust | `zt-patel` (new; CheckGate, HotelKey) | — |
| 22 | sase | SASE and SSE | sase-sse | `sase-pops` (new; ClinicWan `wan` + PoPs, SseStack) | — |
| 23 | one-policy | One policy, everywhere | sase-sse | `sase-everywhere` (new; ClinicWan + PoPs, WrapBar) | exam pin |
| 24 | final | A modern Brightwater | all | `final-1-8` (new; ClinicWan, CtrlMap mini, LookAlikes) | — |
| 25 | next1 | Part one, done | — | `part-map` closing (reused) | — |
| 26 | homework1 | Homework | — | `class-plan` homework + practice panel (`labPanel`, no lab) | Lab 25 (spoken) |

Words and beats per scene: "Motion plan check".

**Files (decided at reconciliation, decision 1; both parts).** title, map, plan, next1 and homework1 (and Part 2's
title, map, plan, next and homework) use teach.js (`title-icons`, `part-map`, `class-plan`) and need no scene file.
**np-1-8.js holds every drawing BOTH parts use**, each with ONE spec in this file ("Shared components (np-1-8.js) —
reconciled"). A drawing only one part uses lives in that part's scene files; when two of a part's scene files use it, it
lives in the earlier file and is exported to the later one (the same rule in both parts). Scene files are split into
roughly equal halves (Part 1) and thirds (Part 2) so builders can work in parallel; v1.1 moved `upgrades` from
np-1-8b.js to np-1-8a.js to even Part 1's halves (it uses only Fleet, FeatureTracker and np-1-7 StepList).

| File | Part | Scenes | ≈ words | Drawings that live in it |
|---|---|---|---|---|
| np-1-8.js | both | — | — | ClinicWan (+ `clinicGeo`), Laptop, FeatureTracker, WrapBar (on np-1-4 PacketBar), HexTiles |
| np-1-8a.js | 1 | open, planes, city, apis, sdn, quarantine, sdn-nav, iac, playbook, drift, upgrades | 2,406 | HuntLog (on np-1-4 LogLines), CityGrid, NavApp, FileCard, YamlCard, ReportCard, Fleet; AlertCard, PlaneStack, CtrlMap, PolicyCard (exported to np-1-8b.js) |
| np-1-8b.js | 1 | git, conflict, old-wan, sd-wan, tuesday, zero-trust, patel, sase, one-policy, final | 2,755 | CommitGraph, DiffCard (on LogLines), DocCard, MeterChip, Castle, CheckGate, HotelKey, SseStack (imports AlertCard, PlaneStack, CtrlMap, PolicyCard from np-1-8a.js) |
| np-1-8c.js | 2 | open, vxlan-why, vxlan-wrap, vxlan-walk, headers (its b4–b5 builder), tenants, dci | 1,690 | TenantBox, VmChip, MtuBar (on np-1-7 PlanBar), ShipBox, WB_DECK_18B (MtuBar and WB_DECK_18B exported to np-1-8e.js) |
| np-1-8d.js | 2 | ipv6-why, hex, shorten, expand, prefixes, types, no-broadcast | 1,830 | HexTable (exported to np-1-8e.js), PrefixRuler wiring |
| np-1-8e.js | 2 | slaac, eui64, dual-stack, tunnel, nat64, which-tool, final | 1,640 | HexConv |

v2 (motion review S12, decided): **WrapChip and MacTiles are dropped** (WrapBar's `along` / `peel` / `fresh` / `lid` /
vertical `h` plus a KIT `Chip`, and HexTiles' byte tiles, cover them, specified in "Shared components"), and **MtuBar
is built on np-1-7 PlanBar**. Word counts
in this table are v1.1's; the per-scene v2 counts are in "Motion plan check".

LessonPlayer.js imports np-1-8a … e (np-1-8.js comes with them). np-1-8.js is built, linted alone and frozen first.

### Conventions used in every scene below (both parts; same as 1.3–1.7)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word as `normWord` sees it (lower case, letters and digits only), so hyphenated words
  are one cue («SD-WAN» = "sdwan", «twenty-five» = "twentyfive", «X-ray» = "xray"). **The cue KEY (both parts,
  reconciliation decision 5) is the normalised word + the beat number** (+ `k<n>` for «word#n»: «planes» in b1 =
  `planes1`, «zero#3» in b2 = `zero2k3`) unless written «word→key». **Keys are scene-scoped: a new key per beat within a
  scene** (scripts/lesson-qa static fails duplicates; a reused key silently takes the later beat's time). The lesson file
  writes every key explicitly (`cues: { key: 'word#n' }`). Every key an option list or an sfx names (rowCues, itemCues,
  brightenCues, rowPulse, pagesDesc, labPanel cues, chimes) is written explicitly in its beat («word→key»). Checked by
  script on both files (scratchpad l18/p2/p2check.py, word + beat): 0 duplicate keys in any scene.
- **Each beat's SHOW list is its said → shown table**: one entry per spoken claim, number or term (the cue word, what
  appears, and where the phone differs).
- **Numbers on screen are digits; numbers in SAY are words** ("Addresses and names → Spoken numbers"). Commands, MACs,
  YAML and JSON are on screen only; the narration says what they do.
- Sound effects point at cue keys: `pop` cards and chips, `tick` the hunt's hops and counters, `whoosh` a rule or
  packet sent to many devices, `chime` payoffs only (quarantine `hunt`, tuesday `row`, final `record`, next1 `done`),
  `thud` the CLOSED stamp (quarantine b4), `buzz` a real failure only (city b3's SSH timeout, tuesday b2's loss).
- **Colour rule (both parts):** red ONLY for a fault the narration names: the infected laptop's marker (open b1 on,
  quarantine), the SSH lockout (city b3), "a possible outage" stays AMBER (a what-if), the controller offline (sdn-nav
  b2), "Friday's change broke something" (git b2), North's 4% loss (tuesday b2), the attacker's east-west moves and the
  phishing envelope (zero-trust b2), Dr. Patel's antivirus alert (patel b3), the compromised server (patel b5, v2:
  missing from v1's list, motion S20). **Amber = "this changes / a trap / a
  look-alike"**: drift (the two stale routers, the differing line), a typo, the merge conflict's two lines, the
  hairpin path, "≠ TCP/UDP", "≠ north-south traffic", the objective's spelling of SASE. **Neutral ✕** (XBadge `tone:
  'neutral'`): blocked or refused BY DESIGN (the quarantined port, a policy refusing a request, the gate closing, the
  crossed-out VPN, "no engineer travels"). ✓ = `--success`. **Never a layer colour**: the three planes and SDN's three
  layers are NOT OSI layers, so their bands are neutral (`--surface` fill, `--text-secondary` outline) and told apart
  by their labels and small glyphs (data = arrows, control = a `gear`, management = a `prompt`). Part 2 uses the same
  rule (reconciliation decision 9); its three red events (the moved VM nobody can reach, the full-size frame dropped by a
  1500 MTU, "DHCP failed" on the APIPA chip) and its amber and neutral uses are listed in its Conventions.
- **Never scale text.** Labels ≥ 20 desktop / ≥ 19 phone units, full text colour for anything to be read; only things
  the narration sets aside are dimmed (30–40%), and nothing dimmed carries a mark. **v2 (phone M6): no group that holds
  text ever shrinks** (open b4's rooms fade in place; one-policy's SSE services are a fresh card at full size, never the
  sase box shrunk; nothing is drawn "at 0.7 scale"). A travelling packet keeps its 19-unit text: it is a compact KIT
  `Chip`, never a scaled bar.
- **v2 (motion S6, M11): text over a drawing.** New text that lands on a drawing the narration has set aside sits on an
  opaque `--surface` card, or the drawing goes to ≤ 15% (0 for a full-frame card) first; each beat that does this says
  which. Nothing is drawn on a half-dimmed (30–50%) drawing that still has readable labels.
- **v2 (motion S8, phone S26): every scene says what leaves.** When a lane is reused, the beat that reuses it names what
  fades on that cue ("the X fades"); the Set says what carries over from the previous scene.
- **No teacher marks are planned.** Every sentence has its own animated event (Motion plan check); marks are added
  only if the stillness scan finds a gap, under the 3-mark rule.
- Nothing is drawn before its word; one main mover per beat; each scene's set is drawn from its first frame; an
  in-scene stage change fires on the beat's first cue word; a sequence that must finish inside its beat carries a
  duration (typed lines ≤ 1.2 s, Pkt runs 1.2 s, the hunt's hops 0.6 s, the fleet sweeps ≤ 1.6 s). **Text typed on a cue
  needs ≥ 0.6 s of narration left in its beat** (1.7 round 2); where a cue is a beat's last word, the text appears
  whole, not typed.
- "Phone:" lines give the 540×675 layout (labels ≥ 19 units, nothing within 24 units of an edge, nothing below a text
  baseline of 640). **The phone top lane (y 30–62) holds one chip at a time**; the alert dock chip owns it from the end
  of the open (phone: from open b2) until planes b0, and again in quarantine until its CLOSED stamp; another top-lane
  chip takes the lane for its stated time (default 2.5 s) while the dock chip
  fades out and back (the 1.7 dock-chip convention). **Desktop top lane (v2, motion M2):** its RIGHT half (x 460–920)
  belongs to the FeatureTracker line in a tracker scene; dock, callback, title and "your turn" chips go in its LEFT half,
  start-anchored at (40, 46), unless the scene has no tracker.
- **LabStrip band (v2, motion M3; both parts):** the np-1-4 LabStrip's own geometry: desktop y 452, h 60 (64 with a
  `sub`) → bottom ≤ 516; phone y 576, h 70 with a sub → bottom 646 (sub baseline ≤ 640). Each beat that shows one says
  what leaves the band. Phone strings are given as `{ d, p }` when the desktop text is wider than ≈ 426 units (the strip's
  text starts at x + 54).
- **Match cuts (v2, motion S7):** city → sdn (the lifted control box), git → conflict (the commit line), old-wan → sd-wan
  (the map; the cloud slides on sd-wan b0's "wide", never during the dissolve) declare `visual.enter: 'match'`; every
  other scene dissolves.
- **FeatureTracker convention (both parts; v2, motion M2 + phone S1):** whenever the narration says "the exam lists N
  features", the tracker's N empty slots draw on that word, and each slot fills (✓, the official wording) on the word
  that names it, and ONLY then (a slot never fills without its spoken word: drift b3 now says "the second feature").
  **One desktop home in every scene:** the top lane's right half, one line: N numbered dots + the current slot's pill,
  the pill end-anchored at (920, 46), the dots to its left 26 apart (`layout: 'line'`). The full list is drawn only where
  the narration lists the items: sd-wan b7 (an opaque card, `layout: 'card'`), Part 2's which-tool (`layout: 'header'`);
  the pins' exam cards carry the list as text. **Phone:** N dots in the top lane; the slot's pill shows under them at
  (270, 86) for 2.5 s after it fills, then only the dots remain; nothing else in a tracker scene starts above y 108
  (YamlCard, StepList and the decision box start at y 110+). **Exception (v3, motion N5):** in sd-wan (ClinicWan, HQ's
  house at y 100–140 under the lane) the pill REPLACES the dots in the top lane for its 2.5 s (`pPill: 'lane'`). Part 2's tools row adds `pLayout: 'row'` / `'stack'`.

## Shared sections for both parts (Part 2 references these)

### Reconciliation decisions (v1.1; both plans cite these by number)
1. **Files:** np-1-8.js holds every drawing both parts use (ClinicWan, Laptop, FeatureTracker, WrapBar, HexTiles);
   scene files Part 1 np-1-8a/b, Part 2 np-1-8c/d/e; a drawing only one part uses lives in that part's scene files (the
   earlier file, exported to the later one when two of them use it). Scenes → Files.
2. **One spec per shared component**, in this file ("Shared components (np-1-8.js) — reconciled"): Part 2's HexTiles
   spec replaces v1's provisional one; ClinicWan, FeatureTracker and WrapBar keep this file's spec plus every prop
   Part 2's beats use, with defaults; HexTable stays Part 2's (Part 1 doesn't use it). Part 2 refers to them by name.
   Part 2's tunnel now draws its three clinics with ClinicWan, its tools row is the FeatureTracker, and its eui64 b0
   draws the Laptop.
3. **Chapter map:** label "Chapter 1.8 · Modern networks"; Part 2's items in its TEACHING order: 'VXLAN', 'Reading IPv6
   addresses', 'Prefixes, types and EUI-64', 'Getting from IPv4 to IPv6'; Part 1's next1 b1 names them in that order;
   both map scenes use the same items and the same cue mechanics.
4. **Learning path:** one PATHS block, identical in both files, with `[from, to]` pairs (CC1, which also collapses
   `also` pages into ranges: "Read pages 1–3 + 5–8", "Read pages 4 + 9–11"): video 1 → pages 1–3 + 5–8 → video 2 →
   pages 4 + 9–11 → Labs 23, 24, 25 → quiz. Every class-plan and homework row in both files follows it; Part 2's
   homework says Lab 25 opens Lab 24's file and recalls Part 1's drift and versions in one line (homework b3).
5. **Cue keys:** explicit in the lesson file; in the plans the default key is the normalised word + the beat number; a
   new key per beat within a scene; every key an option list names is written explicitly (Conventions).
6. **Hex pronunciation:** hex spoken digit by digit ("two zero zero one", "D B eight"; never "eleven" for hex 11),
   prefix lengths decimal, the letter A → "eh" SPOKEN (watch-list). CC5 (subtitles keep spoken hex groups together) is
   accepted as a shared change, diffed against every existing video's subtitles at build.
7. **CC6** (the homework footNote moves under the last row on phones when there are six rows) is accepted.
8. **Terms and order:** Part 1 defines overlay (sd-wan b1); Part 2 defines underlay, VTEP, VNI, MTU (recalled from
   1.1), hex, group, prefix, link-local, NDP, SLAAC, EUI-64, dual stack, tunneling, NAT64 / DNS64; no beat uses a term
   before its defining beat and every cross-reference points at a beat that exists (vocabulary conventions, Notes for
   Part 2). The infected laptop's MAC is Part 2's EUI-64 MAC, and Part 2's eui64 b0 names the scene it came from.
9. **Colour:** red only for a fault the narration names; amber = changes / trap / look-alike; neutral ✕ = blocked by
   design (Conventions, both parts).

**v2 decisions (the five plan reviews; both plans cite these as "v2 decision N"):**
10. **One fixed ClinicWan map.** Sites, edges, towers and PoP slots never move between scenes (tuesday's v1 map shift is
    gone); the only move is old-wan → sd-wan's match cut (the cloud slides on sd-wan b0's "wide", after the match fade). PoP-C (under the
    cloud) is replaced by **PoP-H beside HQ**; HQ's name sits BESIDE its house, never under its edge (motion M1, phone M3).
11. **FeatureTracker: one desktop home**, the top lane's right half (Conventions); full lists only where the narration
    lists the items (motion M2; phone S1).
12. **LabStrip band** = the np-1-4 code default (desktop y 452, phone y 576; motion M3).
13. **Reuse over new code:** WrapChip → WrapBar (`along`, `peel`, `fresh`, vertical `h`) + a KIT `Chip` for the small
    travelling packet; MacTiles → HexTiles byte tiles (`grow`, `newTag`, `pair`; shared request R3); MtuBar on np-1-7 PlanBar; existing Glyph / StoryGlyph kinds or a named substitute for every
    icon, and CC3 lists the few new kinds (motion S2, S12).
14. **CC9** (header-fields ruler per-group cues, phone two rows, a short on-frame label) and **CC10** (LanMap `addr2`
    second address line on the nodes that pass one, used with `mini` or with cloud / WebHost / newPC off) are accepted.
15. **Never shrink text** (phone M6): reworked in Part 1 open b4 (rooms fade in place) and one-policy (a fresh services
    card); Part 2 reworks its final whiteboard and vxlan-wrap's fabric.
16. **Conflict (Part 1):** the SME's three-line YAML diff ("three lines added" stays true; the conflict is on the
    `name:` line); the beginner's one-line alternative is declined (Review log).
17. **Terms before use:** every term the beginner review lists is glossed where first said (Part 1: routing protocols,
    play, login banner, image, MPLS, jitter, LTE, agent, ZTNA, Sam, drift in the class plan).


### The chapter map (`CHAPTER_1_8_MAP`, exported from ch-1-8-lesson.js, imported by ch-1-8b-lesson.js)
```
export const CHAPTER_1_8_MAP = {
  chapter: 'Chapter 1.8 · Modern networks',
  parts: [
    { title: 'Networks run by software', short: 'Networks run by software', minutes: <recorded>,
      items: ['Three planes', 'SDN', 'Automation and code', 'SD-WAN', 'Zero trust', 'SASE and SSE'] },
    { title: 'New wrappers, new addresses', short: 'New wrappers, new addresses', minutes: <recorded>,
      items: ['VXLAN', 'Reading IPv6 addresses', 'Prefixes, types and EUI-64', 'Getting from IPv4 to IPv6'] },
  ],
}
```
Part 1's items are the brief's wording in Part 1's TEACHING order (V1); Part 2's are in Part 2's teaching order
(reconciliation decision 3: shortening is taught before prefixes and the address types, EUI-64 last), so both cards light
top to bottom. The `chapter` label is
29 characters (the full "Modern network environments" label, 41 characters, runs past the phone's margin at 22 units,
the 1.7 finding). Two cards on desktop, as 1.4: each ≈ 428 units wide, so every item fits one line ("• Getting from IPv4
to IPv6" = 27 characters ≈ 302 units at 20; "• Prefixes, types and EUI-64" = 28); Part 1's card holds 6 items: 70 + 28 + 18 + 6 × 36 = 332 < 372. No
`wrapItems` (CC4 of 1.7 stays off: two cards). Phone: Part 1's card open (y 104–484), Part 2 as a one-line card under it
("Part 2: New wrappers, new addresses", 35 characters ≈ 372 units, fits 484). Part 2 uses the same object with
`current: 1`, `doneParts`, and a `recap` with three chips, 'one controller', 'files + Git', 'SASE = SD-WAN + SSE' (settled
v1.1, on Part 2's map b0 words «controller», «Git», «SASE»).

**Phone (v2, phone S20):** the aside reads "exam: what · which problem · features" (37 characters ≈ 374 in the ≈ 460-unit
card; the same text on desktop). Part 2's one-line phone card ("Part 2: New wrappers, new addresses", ≈ 354 of 468 units)
has no room for "· about N min" on the same line (≈ 495): CHECK at build how teach.js draws `minutesCue` on a folded
phone card; if it appends to the title line, that card shows no minutes on phones (Part 1's open card shows its own, and
Part 2's map shows Part 2's), so no code change is made for it. Desktop unchanged.

**The same map mechanics in both parts:** `here` on the opening word, `minutesCue`, `previewCue` (this part's items at
35%), `itemCues` in ITEM order, `peekCues` / `brightenCues` for the other part; closing scenes use `doneCues` (item
order), `moveCue`, `nextItemCues` (item order). Part 2's items light on Part 1's next1 b1 «VXLAN», «read», «prefixes»,
«along» and on Part 2's map b1 «VXLAN», «reading», «prefixes», «getting» (the same four, in the same order).

### The learning path (lessons.js `PATHS['network-plus']['1.8']`; the same block in both files)
Shared decision: video 1 → pages 1–3 and 5–8 → video 2 → pages 4 and 9–11 → Labs 23, 24, 25 → quiz. Part 1's pages
skip page 4 (vxlan, Part 2's), so each "read" step is two ranges. **CC1** lets an `also` entry be a `[from, to]` pair (and collapses consecutive single pages into a range):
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
`classPlan()` turns them into rows: "Class: video part 1" · "Read pages 1–3 + 5–8" · "Class: video part 2" · "Read pages
4 + 9–11" · Lab 23 · Lab 24 · Lab 25 · "Chapter quiz" (8 rows). Lab rows (from network-plus-guide.js): **Lab 23 "Two
Stacks"** (~45 min, opens brightwater-1-7-addresses.pkt, saves brightwater-1-8-dualstack.pkt), **Lab 24 "Across the
IPv4 Sea"** (~50 min, opens brightwater-1-7-summary.pkt, saves brightwater-1-8-tunnel.pkt), **Lab 25 "The Golden
Config"** (~50 min, opens brightwater-1-8-tunnel.pkt, so it must follow Lab 24; saves brightwater-1-8-golden.pkt, which
chapter 2.1's Lab 26 opens). Homework per part: Part 1 = "Read pages 1–3 + 5–8" (≈ 50 min, reading only, no Packet
Tracer); Part 2 = "Read pages 4 + 9–11", Labs 23, 24, 25 in number order, the quiz (80%). `next`: Part 1 → "Next class:
video part 2"; Part 2 → "Next class: chapter 2.1". The LearningPath checklist on chapter page 1 shows the same steps
(CC1 teaches LearningPath.js the pairs). **This PATHS block is identical in Part 2's file** (v1.1: both use the pair
form; reconciliation decision 4).

### The class-plan intro (both parts)
Each intro shows the whole path with this part's block as full rows; rows before it fold into ONE `doneSummary` row
and rows after it into ONE `laterSummary` row (1.7's CC2, already in teach.js). No explicit heights; under 70% of the
band → centred.

| Part | Rows (desktop / phone height) | Desktop | Phone |
|---|---|---|---|
| 1 | today 54 / 64 · "Read pages 1–3 + 5–8" 54 / 64 · laterSummary (v2) "Then: video 2 · pages 4 + 9–11 · Lab 23: add IPv6 [fork] · Lab 24: IPv6 over IPv4 [swap] · Lab 25: backups, drift, versions [folder] · quiz" (desktop 2 lines = 66; phone 5 lines = 148) | 174 ≤ 396, centred | 276 ≤ 522, centred |
| 2 | doneSummary "✓ Part 1 · pages 1–3 + 5–8" 40 / 52 · today 54 / 64 · "Read pages 4 + 9–11" 54 / 64 · Lab 23, 24, 25 54 / 80 each · quiz 54 / 64 | 364 ≤ 396 | 484 ≤ 522 |

Part 1's summary (v2, motion S1: each lab now gets its spoken purpose as its own part, so the 23 spoken words about the
labs are drawn as words, not three wordless glyphs; no code change: laterSummary already splits on " · " and wraps
greedily, teach.js `summaryLines`, 19 × 0.55 = 10.45 units a character + 50 between parts + 41 per glyph): parts "Then:
video 2" (136) · "pages 4 + 9–11" (146) · "Lab 23: add IPv6" (167 + 41) · "Lab 24: IPv6 over IPv4" (230 + 41) · "Lab 25:
backups, drift, versions" (334 + 41) · "quiz" (42). Desktop (max ≈ 806): line 1 "Then: video 2 · pages 4 + 9–11 · Lab 23:
add IPv6 [fork]" (590), line 2 "Lab 24: IPv6 over IPv4 [swap] · Lab 25: backups, drift, versions [folder] · quiz" (788)
→ 40 + 26 = 66. Phone (max ≈ 418): "Then: video 2 · pages 4 + 9–11" (332) / "Lab 23: add IPv6 [fork]" / "Lab 24: IPv6 over IPv4
[swap]" / "Lab 25: backups, drift, versions [folder]" (375) / "quiz" → 52 + 4 × 24 = 148. CHECK the wrap at build with the
real `summaryLines`. Part 2's plan scene uses its own rows (unchanged).

### Spoken-number and vocabulary conventions (both parts)
- Numbers, counts and times are WORDS in SAY ("three hundred", "two hundred ninety-eight", "thirty milliseconds",
  "ten forty", "VLAN forty", "room four twelve"). Part 2's addresses and hex follow the chapter's hex rule (pronunciation
  watch-list: hex digit by digit, prefix lengths decimal, "::" said "double colon", the letter-A rule).
- Terms Part 1 DEFINES that Part 2 uses without re-teaching: **plane** (data / control / management), **API**, **REST**,
  **JSON**, **controller**, **northbound / southbound**, **overlay** (sd-wan b1: "a virtual network running on top of
  the real links"; Part 2's VXLAN reuses it), **underlay** is NOT defined in Part 1 (Part 2 defines it with VXLAN),
  **edge**, **orchestrator**, **local breakout**, **policy decision / enforcement point**, **least privilege**, **PoP**,
  **playbook**, **inventory**, **idempotent**, **drift**, **compliance**, **commit**, **branch**, **merge request**,
  **central repository**. Part 1 says "tunnel" only for IPsec (sd-wan b1, from 1.4) and the SASE agent's tunnel; Part 2
  owns VXLAN's and 6in4's wrapping.
- Terms Part 2 DEFINES (Part 1 never uses them): **underlay** (vxlan-wrap b1), **layer 2 encapsulation** (vxlan-wrap
  b2), **VTEP** (b4), **VNI** (b5), **DCI** (dci b0), **MTU** in this chapter (headers b4, recalled from 1.1), **hex**
  (hex b0), **group** (16 bits; neither the chapter nor the video says "hextet"), **network prefix / interface ID /
  prefix length** (prefixes b0–b1), **link-local** (types b1), **NDP** (no-broadcast b1), **SLAAC** (slaac b0), **EUI-64**
  (named slaac b3, worked in eui64), **dual stack** (dual-stack b1), **tunneling / 6in4** (tunnel b0, b3), **NAT64 /
  DNS64** (nat64 b0–b1). Part 2 reuses Part 1's **overlay** (vxlan-wrap b1 "You met the word overlay last class, with
  SD-WAN" → sd-wan b1), **controller** (its map b0) and the infected laptop (eui64 b0 → open). Checked v1.1: no beat in
  either file uses a term before its defining beat (the map items and next1 b1 name topics only), and every "last
  class" / "next class" points at a beat that exists (Notes for Part 2).
- No red in either part except a real fault the narration names (Conventions → colour rule).

### Chapter pronunciation watch-list (shared; phonemize every entry IN CONTEXT before recording)
Proposed SPOKEN replacements (audio only; subtitles keep the SAY form). Check each with `Tokenizer().phonemize` in its
sentence first; add a fix only where the reading is wrong. Existing fixes stay (IPv4/IPv6 → "I P version four/six",
MAC → "mack", QoS → "Q O S", VoIP → "voyp", ESP, IKE, GRE, VLAN → "vee-lan", "the letter A" → "eh").
- **Part 1 acronyms:** SDN → "S D N"; SD-WAN → "S D wan" (check the hyphen isn't read as "dash"); ZTP → "Z T P"; ZTA →
  "Z T A"; SASE → "sassy" (the chapter's own reading); SSE → "S S E"; SWG → "S W G" (the video says "secure web
  gateway" in full, shows SWG); CASB → "kaz-bee" (said in full the first time: "cloud access security broker"); ZTNA →
  "Z T N A"; FWaaS → "F W double-A S" (said in full: "firewall as a service"; the short form appears on screen only);
  IaC → "I A C" (said "infrastructure as code" in every beat, shown "IaC"); YAML → "yammel"; JSON → "jay-son"; REST →
  "rest"; API / APIs → "A P I" / "A P I's"; HTTPS → "H T T P S"; GET / POST / PUT (capitals must not be spelled out: GET
  → "get", POST → "post", PUT → "put"); MPLS → "M P L S"; PoP / PoPs → "pop" / "pops"; NFV → "N F V"; NIST → "nist";
  OpenFlow → "open flow"; NETCONF → "net conf"; ARP → "arp" (existing); SSH, SNMP (check "S N M P"); syslog; IPsec →
  "I P sec"; 5G → "five G"; 4G → "four G"; MFA not spoken (the video says "multifactor").
- **Part 1 names and words:** R1 ("R one"); G0/1 → "G zero slash one"; FrontDesk → "front desk"; WebHost → "web host";
  ISP → "I S P"; HQ → "H Q"; Dr. Patel ("doctor Patel"); Sam; Dana; Ansible; Terraform; Git → "git" (hard g); GitHub /
  GitLab are not spoken; "ios config" / "ios banner" → "I O S config" / "I O S banner"; "clinic routers"; "add north
  imaging VLAN" (the branch name, said as words); X-ray; "practice-management"; "turn-by-turn"; "zero-touch";
  "idempotent" (eye-dem-POH-tent); "remediate"; "agnostic"; "orchestrator"; "microsegmentation"; "multifactor";
  "authentication" / "authorization" (they must sound different: check the stress in "authorization versus
  authentication").
- **The hex rule (both parts; reconciliation decision 6; Part 2 speaks every hex number):** hex is spoken ONE DIGIT AT A
  TIME, digits as words and letters as capital letters in SAY ("two zero zero one", "zero D B eight", "F E eight zero",
  "C six three three"); a group is never read as a decimal number ("one zero", never "ten"; "one one", never "eleven";
  2001 never "two thousand one"); groups are separated by commas in SAY; "::" is "double colon" ("colon colon" inside
  ::1 and ff02::1, where the screen shows it so); **prefix lengths stay decimal words** ("slash forty-eight", "slash
  sixty-four", "slash ninety-six"). **SPOKEN fixes for hex letters** (audio only; the subtitle keeps the capital
  letter): a bare **A** as a digit ("A, colon zero", "zero zero zero A", "A six", "A B zero zero") → **"eh"** (the 1.5
  letter-A rule: a bare A reads as the article "uh"); B → "bee"; C → "see" (check "C six" isn't read "sixes"); D → "dee"
  ("D B eight" must not become "deb eight"); E → "ee"; F → "eff" ("F F" must not become "double F"). Proposed rule:
  `\b([A-F])\b` (case-sensitive) inside a run of number words and letters → its letter name, checked sentence by
  sentence with `Tokenizer().phonemize`. Letters used as names follow the A rule too: "VM-A" → "V M eh", "customer A" →
  "customer eh", "A and B" → "eh and bee", "an A record" → "an eh record", "quad-A" → "quad eh". CC5 keeps a spoken hex
  group on one subtitle line.
- **Part 2's acronyms and words** (its watch-list has each in context): VXLAN → "V X lan"; VTEP(s) → "vee-tep(s)"; VNI
  → "V N I"; DCI → "D C I"; ECMP → "E C M P"; BGP EVPN → "B G P, E V P N"; MTU → "M T U"; UDP; EUI-64 → "E U I
  sixty-four"; SLAAC → "slack"; NDP → "N D P"; ICMPv6 → "I C M P version six" (the IPv6 fix must not make it "I C M P I
  P…"); DHCPv6 → "D H C P version six"; NAT64 → "nat sixty-four"; DNS64 → "D N S sixty-four" (the 64 in a NAME is
  decimal); 6in4 → "six in four" and "six to four" (not a score or a time); Teredo, ISATAP; AAAA → "quad A"; the NAT64
  prefix is said digit by digit, "six four, F F nine B".
- **Run every SAY through the real phraseChunks** (desktop 9 words / 90 characters, phone 8 / 72) before recording
  (For the build 1).

## Shared components (np-1-8.js) — reconciled
**One file, one spec per job.** `src/components/guide/lessonAnims/np-1-8.js` holds every drawing BOTH parts use:
**ClinicWan** (+ `clinicGeo`), **Laptop**, **FeatureTracker**, **WrapBar** and **HexTiles** (reconciliation decisions 1–2:
Part 2's HexTiles spec replaces v1's provisional one; ClinicWan, FeatureTracker and WrapBar keep this file's spec plus
every prop Part 2's beats use, with defaults that leave Part 1's frames unchanged). The other specs here are Part 1's
cross-file drawings, kept here so Part 1 has one spec per job too: AlertCard, PlaneStack, CtrlMap and PolicyCard live in
np-1-8a.js and are exported to np-1-8b.js; Fleet lives in np-1-8a.js. Part 2's own drawings (HexTable, MtuBar on np-1-7
PlanBar, TenantBox, VmChip, ShipBox, HexConv) are specified in Part 2's file; **v2 decision 13: WrapChip and MacTiles
are dropped** (WrapBar and HexTiles below cover them). Each is linted ALONE (desktop + phone,
every state, every label on, the longest text any scene gives it) and its props frozen before the scene files are built. Coordinates are defaults; a
scene passes its own (each scene's Set says which). What a scene draws AROUND a component (pills, tags, arrows, chips)
is scene-level, drawn with KIT pieces (`Txt`, `Pill`, `Check`, `XBadge`, `Arrow`, `Chip`, `Burst`, `Ring`) and np-1-6
`Lt`, placed with the exported geometry helpers.

Common to all: `P` (phone layout), `t`, `reduced`, `o` (opacity, default 1). Colours by the Conventions' colour rule.
Reused, not rebuilt: np-1-6 `Dev` (types pc, switch, router, server, cloud, ap, modem, firewall, db), `Link`, `Hull`,
`SiteBox`, `StoryGlyph`, `Lt`; np-1-2 `Glyph`, `Appl`, `Pkt`, `Lbl`; np-1-3 `Tube`, `Person`, `LockBadge`, `MapPin`,
`partial`; np-1-4 `LogLines`, `MsgLadder`, `PacketBar`, `LabStrip`; np-1-7 `StepList`, `LookAlikes`, `tw`,
`typ`, `NET`, `WARN`; KIT `Device`, `Parcel`, `DanaBubble`, `TicketCard`.

**clinicGeo(P, layout)** → `{ sites: { HQ, North, South, X? }: [x, y], edges: {…}: [x, y], cloud: [x, y], pops: {…}:
[x, y], rooms: {…}: [x0, y0, x1, y1], sw: { 'HQ1' … 'South2' }: [x, y], ports: {…}: [x, y] }`. Layouts:
- `rooms` (open, quarantine, final b0): the three clinics as three stacked rooms (rounded `Hull` rects, label inside
  top-left at 20 / 800), each with two switches (Dev `switch` s 0.62) and three small PCs (Dev `pc` s 0.45) under each.
  Desktop x 40–420: HQ y 76–196, North y 214–334, South y 352–472; switches at x 190 and 330 (y top + 44); PCs under
  each switch at ±42 (y top + 96); the room label at (56, top + 26). The right column x 452–920 is free for cards.
  Phone full width x 24–516: HQ y 76–196, North y 208–328, South y 340–460; switches at x 210 and 400; label at (40,
  top + 26); the lower band y 476–640 is free for cards. `sw` names the six switches ('HQ1', 'HQ2', 'North1', 'North2',
  'South1', 'South2'); `ports` gives each switch's laptop port (the switch's lower-right socket) and `laptopAt` the spot
  0 → 1 where a Laptop docks under it.
- `wan` (old-wan … one-policy, final; Part 2's tunnel) — **ONE fixed map (v2 decision 10, motion M1, phone M3/M8):** no
  scene moves a site, an edge, a tower or a PoP slot (v1's tuesday map shift is gone; a dissolve between two different
  maps showed every site twice). The only move in either part is old-wan → sd-wan's match cut: old-wan draws the cloud
  "apart" at desktop (820, 140) / phone (450, 220), and it slides to its slot on sd-wan b0's "wide" (0.8 s, after the match fade), never
  during the dissolve. Desktop: HQ SiteBox `hq` at (480, 130) with its **name BESIDE it**, `nameAt` [516, 138, 'start']
  (never under it: HQ's edge sits under the house); North (200, 420), South (760, 420), names under them; the internet
  cloud (Dev `cloud` s 1.1) at (480, 300); edges (SD-WAN boxes, `Appl` kind `fork`, s 0.8) on each site's cloud side: HQ
  (480, 192), North (262, 380), South (698, 380); a 5G tower (Glyph `tower`, s 0.9) beside each edge: HQ (548, 214), North
  (230, 330), South (730, 330); PoP slots (`pops`, small clouds with "PoP" inside, s 0.6): PoP-N (140, 270), **PoP-H
  (300, 96)** beside HQ (v2: replaces v1's PoP-C under the cloud, whose HQ line ran THROUGH the internet cloud to the far
  edge, the opposite of "nearest"), PoP-S (820, 270); the `fw` slot (548, 96) = HQ's security-stack chip (old-wan b2's
  firewall sits ON the HQ → cloud link instead, at (620, 146): v3, motion N2, that link leaves HQ's house at its
lower-right corner (509, 150), so it passes UNDER "HQ" (y ≈ 149 at x 516–546), never through it); the `app` slot (480, 250); the `X` slot (480, 470). Phone:
  HQ (270, 120) with `nameAt` [234, 128, 'end'] (left of the house), North (100, 440), South (440, 440) (names anchored
  outward at y + 44), cloud (270, 290); edges HQ (270, 180), North (150, 396), South (390, 396); towers HQ (340, 196),
  **North (84, 350), South (456, 350)** (v2: v1's (110, 360) / (430, 360) overlapped the edge boxes by ≈ 10 units); PoPs
  PoP-N (70, 250), **PoP-H (120, 110)**, PoP-S (470, 250); `fw` (340, 86); `app` (270, 246); `X` (270, 590) with `nameAt`
  [300, 596, 'start']. Checked: PoP-H clears HQ's house, name, tower and the top lane on both layouts (desktop x 265–335,
  y 78–114; phone x 85–155, y 92–128 vs "HQ" at x 213–234). **Free bands:** desktop y 452–516 between North's and South's
  names (x 300–660) and the right strip x 590–920, y 84–250 (clear of HQ's tower and fw slot; PoP-S starts at y 252); phone y 540–640 (centre) and x 430–516,
  y 100–200 (the farm / road-laptop corner, sase and one-policy). Site names: desktop 20, phone 19.
- `link(a, b)` → `{ a: [x, y], b: [x, y], mid: [x, y], angle }`: the two SiteBox edge points facing each other along a
  `p2p` link and its midpoint (Part 2's tunnel places its travelling packet, its "IPv4" sea and its firewall with it).

**ClinicWan({ P, t, reduced, layout = 'wan', sites = {}, links = {}, edges = 0, towers = 0, cloud = 1, pops = {}, rooms
= {}, switches = {}, laptop, tunnels = [], paths = [], o = 1, children })** — the one drawing of Brightwater's three
clinics. Part 1: open, quarantine, old-wan, sd-wan, tuesday, sase, one-policy, final. **Part 2:** tunnel (Lab 24's
HQ ↔ South IPv6 tunnel over the IPv4-only link): `cloud: 0`, `edges: 0`, `towers: 0`, the summary file's three `p2p`
links (HQ–South with `labelAt`), and one `tunnels` entry with `route: 'link'`, `enc: false` (v2, shared request R2:
Part 2 draws its "IPv6" island discs, site tags, tunnel end labels and the Tunnel0 label scene-level in np-1-8e.js with
the exported `clinicGeo(P, 'wan')` and `.link('HQ', 'South')`, so v1.1's site `tag` / `ring` and `tunnels[].ends` /
`label` are dropped from this spec).
- `sites: { HQ | North | South | X: { o, hi, dead, name, nameAt, sub, warn } }` (SiteBox props; `nameAt` overrides the
  layout's name position; `X` = the "fourth clinic" slot: desktop (480, 470) under the cloud, phone (270, 590) with its
  name start-anchored beside it at (300, 596) so the name never falls below y 640, drawn as a dashed `ghost` until its
  `o` passes 0.5). HQ's name stays at `nameAt` desktop [516, 138, 'start'], phone [234, 128, 'end'] in every scene,
  Part 2's tunnel included (confirmed for R2: Part 2's soft filled HQ disc, desktop r 76 / phone r 66, contains it; v3,
  phone N18: r 66 everywhere on phones, which holds "HQ" at x 213–234, 57 units from the centre, and keeps the disc out
  of the top lane).
- `links: { 'HQ-North' | 'HQ-South' | 'North-South': { kind: 'mpls' | 'p2p', o, p, hi, label, labelO }, 'North-net' |
  'HQ-net' | 'South-net': { kind: 'bb' | '5g', o, p, loss, lossO } }`: `mpls` = a thick solid line (5 units) with an
  "MPLS" label at its middle (19 / 700), `bb` = edge → cloud solid line labelled "broadband" (desktop only; phone tags
  it once in a legend chip), `5g` = edge → tower → cloud dashed. `loss` = a text pill on the link ("loss 4%") whose tone
  follows the meter (red = fault). `p2p` = a 3-unit solid line between two SiteBoxes with an optional `label`, at its
  middle by default, or at `labelAt = { d: [x, y, anchor], p: [x, y, anchor] }` (v2, shared request R2; Part 2: HQ–North,
  HQ–South and North–South at 35%, HQ–South labelled "IPv4 only · 172.16.2.0/30", desktop start-anchored right of the
  line at (650, 296), phone end-anchored left of it at (338, 285)).
- `edges` 0…1 draws the three SD-WAN edges (per-site `{ HQ: o, … }` allowed); `towers` likewise.
- `pops: { N | H | S: { o, hi, rule } }`: PoP clouds (v2: `H` beside HQ replaces v1's `C`); `rule` 0…1 = a small
  shield (StoryGlyph `shield`) inside. Nothing else is ever drawn INSIDE a PoP cloud (70 × 36 at s 0.6): services cards
  sit beside it with a 1-unit leader (one-policy).
- `tunnels: [{ from, to, p, o, enc = true, route = 'cloud' }]`: np-1-3 `Tube` between two edges (or a laptop and a
  PoP), routed through the cloud's edge; `enc` adds a `LockBadge` at its midpoint (Part 2 passes `enc: false`: 6in4 isn't
  encrypted). `route: 'link'` runs the tube along the direct `p2p` link between two SITES instead (Part 2's HQ ↔ South
  tunnel; its end and midpoint labels are scene-level, R2). `paths: [{ pts | via: [ids], p, tone: 'neutral' | 'warn' |
  'ok' | 'fault', label, dash }]`: a Pkt run along named points (`HQ`, `North`, `South`, `cloud`, `PoP-N`, `PoP-H`,
  `PoP-S`, `fw` (HQ's security slot: desktop (548, 96), phone (340, 86)), `fwLink` (old-wan's firewall on the HQ → cloud
  link: desktop (620, 146), v3, phone (360, 170)), `app` (the cloud app slot: desktop (480, 250), phone (270, 246))); `warn`
  = the amber hairpin. `cloudAt` [x, y] + `cloudMove` 0…1 (v2): old-wan's "apart" cloud position and sd-wan b0's slide
  to the slot; every line to the cloud is recomputed from its live position.
- `rooms` / `switches` / `laptop` (layout `rooms`): `rooms: { HQ: { o, hi, label } }`; `switches: { HQ1: { o, hi, scan
  (a magnifier StoryGlyph over it 0…1), port: { o, tone: 'fault' | 'neutral' | 'warn', x (neutral ✕) } } }`; `laptop:
  { at: switchId, toAt, move 0…1, o, infected 0…1 (red dot), quarantined 0…1 (neutral ✕ on its port) }`.
- Phone: every label ≥ 19; site names never under a link (North/South names start-/end-anchored outward at y + 44; HQ's
  beside its house). Lint ClinicWan with every option on at once in one-policy b3's state (edges, towers, tunnels, the
  three PoPs, the road laptop, the services card beside PoP-S, the 15 ms / 60 ms chips) and tunnel b2's (Part 2) on
  both layouts before freezing.

**AlertCard({ P, x, y, w, title = 'Security alert', lines = [], lineO = [], stamp, stampO = 0, dock = 0, dockText, o })**
— a TicketCard-style card (KIT `TicketCard` look: header bar, 2 lines) for the infected-laptop alert. Desktop x
460–900, y 84–196 (title 22 / 800, lines 20, the MAC line mono 20: "MAC 00:1b:63:84:45:e6" = 21 characters ≈ 254
units); phone x 40–500, y 486–590. `stamp: 'CLOSED ✓'` lands across its bottom edge (KIT TicketCard's stamp, `thud`).
`dock` 0 → 1 turns it into the top-lane chip `dockText` (v2, phone S2: "Alert · MAC …84:45:e6", the MAC part mono, so
the address being hunted stays on screen; 21 characters ≈ 230 units; v2, motion M7: desktop start-anchored (40, 46), the
top lane's left half, as on phones; phone centred (270, 46)). The card's text is never scaled down: the card fades as the
chip types in its place (0.5 s), so no text shrinks (Conventions, v2). Used by open, quarantine and final, all Part 1: it lives in np-1-8a.js and np-1-8b.js imports it.

**Laptop({ x, y, s = 1, o, infected = 0, hi = 0 })** — a small laptop (screen 44 × 28 + base trapezoid 56 × 6 at s 1),
`--text-secondary` outline; `infected` = a red dot at the screen's top-right (a fault). Used by open, quarantine,
patel, sase, one-policy, final and **Part 2's eui64 b0** (the callback: `infected: 0`; the scene adds a small ✓ "cleaned"
on its screen), so it lives in np-1-8.js. (np-1-6 `Dev` has no laptop; this is the only new device drawing.)

**PlaneStack({ P, x, y, w = 300, h = 48, gap = 10, rows = { mgmt, ctrl, data }, glyphs = 1, labelSide = 'in', split =
0, lift = 0, mini = 0, o })** — the three planes as three stacked bands, top to bottom **management, control, data**
(the page's reading order is data, control, management; the drawing stacks them the way traffic and people reach a
device: people at the top, packets at the bottom). Each row `{ o, label ('Management plane' | 'Control plane' | 'Data
plane'), labelP (typing 0…1), hi, x (fault: a red ✕ at the band's right end), ok (✓), chips: [[text, o]…] (19-unit
chips inside the band, right of the label) }`. Glyph at the band's left (`prompt` / `gear` / arrows). `split` 0…1
opens the gaps (10 → 28 units: "they fail separately"); `lift` 0…1 lifts the control band up and off (SDN, city b4),
leaving a dashed outline where it was. `mini: 1` = a 120 × 54 three-line version (no labels, glyphs only) for device
badges (city b2, sdn b0; v2: final no longer uses minis). **v2 defaults (motion M6, phone M5):** desktop x 440–900,
y 110–290 (h 50, gap 14); each band carries only its label, glyph and ≤ 2 chips on ONE line (the data band's mini
table sits UNDER the band, `tableAt`, desktop x 740–900, y 300–360). Phone x 24–516, y 100–340 (h 72, gap 12): line 1 =
glyph + label at band top + 26, line 2 = chips at band top + 56 (≤ 4 chips of ≤ 6 characters, or one mono row of ≤ 28
characters: "S* 0.0.0.0/0 via 203.0.113.2"); the phone mini table (120 × 56) sits at the data band's right end, x 380–500.
`tableAt`, `chipsAt` override per scene. Bands are neutral, never layer colours. Part 1 only (planes, city, sdn):
np-1-8a.js, exported to np-1-8b.js.

**CtrlMap({ P, x, y, devices = 4, ctrl = 0, cluster = 0, layers = 0, north = 0, south = 0, apps = [], rules = [],
dark = 0, o, children })** — SDN's picture: a row of devices (Dev `switch` / `router` alternating, s 0.7) at the bottom,
the controller (a box 200 × 60 labelled "controller", or with `cluster` 0…1 three stacked server glyphs inside it) in the
middle, application icons on top (`apps: [{ glyph ('shield' | 'chart' | 'app'), label, o }]`, StoryGlyph / Glyph).
`layers` 0…1 draws the three bands behind them with their names at the left ("application layer" / "control layer" /
"infrastructure layer", 19 / 700). `north` / `south` 0…1 draw the API arrows (double-headed, labelled "northbound API"
/ "southbound API", subs "REST / HTTPS" / "OpenFlow · NETCONF" typed by `northSub` / `southSub` 0…1). `rules: [{ dev, p,
text }]`: small rule chips falling from the controller to a device. `dark` 0…1 = the controller offline (dim + red dot,
a fault). **v2 geometry (motion M17, phone S4):** desktop devices y 430 at x 340, 480, 620, 760 (mini badges above at y
360, so badge 1 starts at x 280 and the layer names never touch it), controller (550, 270), apps y 130 at x 450 / 650;
layer bands x 60–900 with names start-anchored at (72, band top + 22); southbound arrows end at each BADGE's top, not
the device under it. Phone: devices y 560 at x 90, 210, 330, 450, mini badges 100 × 46 (not 120: four at 120 touch and
read as one bar) at y 490, controller box (270, 326) (y 296–356), apps y 196; bands app y 166–226, control y 292–366,
infrastructure y 462–596, names start-anchored at x 32 six units above each band's top (lanes between bands ≥ 60); ONE
southbound arrow from the controller to a bracket over the badge row (y 460), its label start-anchored at x 300 (y 392,
subs y 414 / 436); the northbound label at x 300 (y 262 / 284). `mini: 1` = controller + four devices in a 280 × 120
box (sdn-nav, final). Used by sdn, quarantine, sdn-nav (a) and final (b): Part 1 only, so it lives in np-1-8a.js and is
exported to np-1-8b.js.

**PolicyCard({ P, x, y, w, title = 'Policy', rows = [], rowO = [], hi = [], stamp, o })** — a policy written once: a
card with a header ("Controller policy" / "Orchestrator policies" / "SASE console") and rows of mono 19 text, each row
typing by `rowO[i]` (0…1). `hi` rows glow. Used by quarantine (a), tuesday and one-policy (b): Part 1 only,
np-1-8a.js, exported to np-1-8b.js. Desktop default width
420 (≤ 38 characters a row at mono 19); phone 460 (≤ 40) — any row longer than that is given as `{ d, p }` texts.

**FeatureTracker({ P, n, slots = [], fill = [], layout = 'line' | 'card' | 'header', box, numbered = false, pulse = [],
cross = [], aids = [], pLayout = 'dots', pY, o })** — the "N features on the exam" checklist (Conventions →
FeatureTracker; **v2 decision 11, motion M2, phone S1: ONE desktop home**). `slots[i]` = the official wording
("Transport agnostic", "Zero-touch provisioning", "Playbooks · templates · tasks", "Configuration drift · compliance",
…); `fill[i]` 0…1 types it in and pops its ✓ (`pop`). Layouts:
- `'line'` (default, every tracker scene): the top lane's right half: N numbered dots (r 9, 26 apart, a filled dot = ✓)
  and the CURRENT slot's pill (19 / 700) end-anchored at (920, 46), the dots ending 14 units left of the pill. The longest
  pill, "Configuration drift · compliance" (32 characters ≈ 334 units + 24 padding), spans x ≈ 562–920 and its four dots
  x ≈ 466–544, so the line never passes x 460; the top lane's left half (x 40–420) stays free for dock, callback, title
  and "your turn" chips. Between fills the pill shows the LAST filled slot, or "N features" before any.
- `'card'` (sd-wan b7 only): an opaque `--surface` card at `box` (desktop x 200–760, y 150–390) listing the N slots with
  their `aids[i]` (19 / 600) typing beside each; the line stays above it.
- `'header'` (Part 2 which-tool): the filled slots as pills across the top, desktop y 110 at x 200 / 480 / 760.
- Phone (`pLayout`): `'dots'` (default): the N dots centred in the top lane; the slot's pill shows under them at (270, 86)
  (≤ 30 characters) for 2.5 s after it fills, then only the dots remain; nothing else in a tracker scene starts above
  y 108. While another top-lane chip holds the lane (2.5 s) the dots fade out and back. `pPill: 'lane'` (v3, motion
  N5; sd-wan only): the pill takes the dots' place IN the top lane (centred (270, 46)) for its 2.5 s instead of
  showing under them. `'row'` (one line of N numbered
  pills at `pY`; Part 2: y 640) | `'stack'` (stacked at y 90 / 120 / 150: which-tool).
- Part 1: playbook, drift (v2: slot 2 fills on drift b3 «second»), upgrades (4 automation features); git, conflict (4
  source-control features); sd-wan (4); zero-trust (3). **Not** sase (v2: SseStack's four slots ARE the list; two lists
  of the same four were wrong, motion M2 / phone S22). **Part 2:** the objective's three compatibility tools,
  dual-stack b1 → tunnel → nat64 → which-tool: `n: 3`, slots 'Dual stack' / 'Tunneling' / 'NAT64', in the same
  desktop home with **`line: true`** (v2, shared request R1; default false): instead of dots + one pill, ALL `n` slots
  as one line of numbered pills, "1 Dual stack · 2 Tunneling · 3 NAT64" end-anchored at (920, 46), 20 / 700, ≈ 380 units
  (x 540–920); empty slots draw "2 ·" / "3 ·" at 45% (with `numbered`), a slot types in and pops ✓ on `fill[i]`. Other
  options Part 2 uses (each defaults off): `numbered`, `pulse[i]` 0…1 (a slot glows: dual-stack b1 «situation»),
  `cross[i]` 0…1 (a neutral ✕ just after a filled slot's text, "doesn't fit this case": nat64 b0). Phone: Part 2 keeps
  `pLayout: 'row'` at `pY: 640` (one line, 36 characters ≈ 364 units at 19, centred), because its phone top lane holds
  callback chips and the nat64 dock chip; the row fades (`o`) while a LabStrip holds the phone bottom band (tunnel b2 →
  its end, nat64 b9; dual-stack b2 puts its strip at y 540 so the row stays). Part 2's desktop callback chips in those
  scenes start-anchor at (40, 46) / (40, 96).
- Lint alone with the longest pill on both layouts, then with a top-lane chip taking the lane (phone).

**WrapBar({ P, x, y, blocks = [], wrap = 0, unwrap = 0, enc = [], vertical, bytes, bracket, h = 46, bw, along, o,
children })** (shared; on np-1-4
`PacketBar`) — a packet drawn as a bar of header blocks with the payload on the right. `blocks: [{ key, text, sub, w,
kind: 'outer' | 'inner' | 'payload', o, hi, p, fresh, peel, lid, lidText }]`; `wrap` 0…1 slides the `outer` blocks on from the left one after another
(each 0.4 s) and a bracket "wrapped" draws over them; `unwrap` reverses it; `enc: [keys]` draws those blocks dashed with
a `LockBadge` (encrypted: Part 1's IPsec voice packet in sd-wan b1, the SASE agent's tunnel in one-policy b0).
`vertical` (phones, or desktop when asked): blocks become stacked rows 46 tall, outer on top, the payload at the
bottom, x 40–500. `bytes` = an optional size note per block ("+50 bytes" style, Part 2). Text 19–20 units; a block's
text never runs past its edge (each block's `w` ≥ its text + 24). **Part 2:** vxlan-wrap b2 (a
'payload' block "Ethernet frame", then "UDP" and "IP" entering on their own cues, `bracket.text` "layer 2
encapsulation"), dual-stack b0 (two small bars, each header block's `w` ∝ its bytes: "IPv4 hdr 20 B" / "IPv6 hdr 40 B"),
tunnel b1 / b3 / b5 (an "IPv6 packet" payload gaining an "IPv4 hdr", travelling inside the tunnel and peeling at South;
the 6in4 and GRE rows; the inner block's lid "hidden"); vertical on phones (the brief's phone rule). Options Part 2 uses
(defaults keep Part 1's frames unchanged): a block's own `p` 0…1 (it slides on from the left on its own cue instead of
with `wrap`); `fresh` 0…1 (amber outline + a NEW tag above it: "just added", Part 2's v1 "kind 'new'"); `peel` 0…1 (it
lifts and fades); `lid` 0…1 + `lidText` (a dashed closed-lid outline over it: sealed / hidden); `bracket = { text =
'wrapped', o, side = 'above' }` (on phones its text becomes a tag under the bar); `h` (block height; Part 2's desktop bar
uses 56); `bw` (the vertical form's block width; Part 2 uses 200 at x 296–496); `along = { pts, p }` (the whole bar
travels along a path at its own size: ClinicWan's tunnel, the VXLAN frame between leaves). Part 2's v1 `kind 'data'` =
`'payload'`.
**v2 (decision 13, motion S12): WrapBar replaces Part 2's WrapChip** for every wrapper that builds and peels; the small
travelling packet in vxlan-walk, tenants and dci is a KIT `Chip` (shared request R6), so no `fold` option is needed.
**Text is never scaled** (Conventions, v2): v1's `along.s` is gone. `x`, `y` are the bar's start (left end) unless
`anchor: 'middle'`; every scene gives a start x so the bar never begins off frame (vxlan-walk b2: start-anchored at x
120). In the `vertical` form (R6), `h` sets the stacked row height (default 46, as now) and `x`, `y` place the stack's
top-left (vxlan-walk b2 on phones: five 30-tall rows at x 150–390, y 496–646, `bw: 240`). Blocks' widths follow their
text (text + 24, min 44).

**HexTiles** (Part 2's spec, reconciled: decision 2; Part 1 doesn't use it) — an IPv6 address, or an n-group part of
one, as hextet tiles. `HexTiles({ P, x, y, n = 8, groups = [], tileO = [], hi = [], amber = [], dashed = [], fill = [],
dimZeros = [], strike = {}, run, brackets = [], prefix, split, colonO = 1, digitMarks = [], sweep = 0, short, layout =
'auto', o })`.
- `groups[i]`: the tile's text (hex digits, or "?" for an unknown run); `null` = an empty dashed tile. `tileO[i]` fades
  a tile in (tiles fill as spoken); `hi[i]` glows; `amber[i]` = amber outline (a trap or a change); `dashed[i]` = dashed
  outline (an empty or set-aside slot); `fill[i]` 0…1 = the network tint (filled = network part, open = interface ID,
  the 1.7 cell convention: prefixes b1, slaac b1).
- `dimZeros[i]` 0…1: that tile's leading zeros draw at 30%; `strike = { i: p }`: its leading zeros strike through and the
  tile retypes without them (0…1); a tile's width follows its text after a strike (min 44).
- `run = { from, to, p }`: tiles from..to slide together into one "::" badge.
- `brackets = [{ from, to, text, side: 'above' | 'below' | 'left', o }]`; a one-tile bracket is a tag on that tile
  ("6th group"); on phones `left` becomes a 19-unit label above its row.
- `prefix = { text, sub, o }`: a pill after the last tile (desktop: the row shifts left to x 40–858; phone: under row 2,
  right-aligned at x 499).
- `split = { at, o }`: a divider before tile `at` (desktop a vertical line; on phones the split is the row break, so row
  1 = network prefix and row 2 = interface ID).
- `colonO` 0…1: the colons between tiles (hex b3 draws the tiles, then the colons on «colons»).
- `digitMarks = [{ tile, from, to = from, kind: 'glow' | 'amber' | 'underline' | 'split', text, o }]`: marks on digits
  inside one tile: hex b6 the "2" of tile 1 (glow); shorten b1 the "0" of "10" (underline, "part of the value") and
  shorten b6 the same "0" (glow); expand b2 the restored "0" of "0db8" (amber); prefixes b4 the /56 boundary inside
  "ab00" (split after digit 2, then "ab" glows).
- `sweep` 0…1: a reading pulse along the tiles' first digits, left to right (hex b4).
- `short = { text, p, hi, tag, y }` or `[line1, line2]`: the shortened form typed as one mono line in the scene's result
  lane (`y`; desktop mono 30, phone mono 26); a second line sits 40 under the first (shorten b5: "2001:db8::1:0:0:1"
  "shortest" over "2001:db8:0:0:1::1" "valid ✓").
- `layout: 'auto' | 'row' | 'two'`: 'auto' = one row on desktop; on phones two rows of four, or one row once the
  shortened tiles' text fits (≤ 22 characters at mono 26 ≈ 343 units: shorten b2 / b4).
- Geometry: desktop one row, tiles 92 × 56 (90 with a prefix pill) with 14-unit colon gaps, x 63–897 centred (x 40–858
  with a prefix), mono 26; phone two rows of four, tiles 104 × 54, mono 26, x 41–499, row pitch 70, row 1 ending in ":".
  `n: 4` (eui64's interface ID: desktop x 177–783, phone one row of four x 41–499) and `n: 2` (nat64's "c633" "640a")
  use the same tiles.
- **v2, phone M16: bracket labels between phone rows.** When a row carries a `side: 'left'` bracket (its label above the
  row on phones), the phone row pitch opens from 70 to 84: rows y 150–204 and 234–288, label baselines 142 and 226. A
  phone label longer than ≈ 22 characters is cut to its key words and the rest goes on the tiles as a 19-unit sub
  ("interface ID · 64 bits" + "the host's own" on the "?" tiles).
- **v2 byte tiles (decision 13, motion S12, phone M21; shared request R3; replaces Part 2's MacTiles):** `n: 6 | 8` with
  two-hex-digit `groups` draws byte tiles with ":" gaps: desktop 72 × 56, mono 26, colon gap 16; **phone 46 × 52, mono
  22, colon gap 12: 8 tiles + 7 gaps + a 20-unit insert gap = 472 units, x 34–506**. A tile's width follows its text as
  for every tile. `grow[i]` 0…1 (default 1): a tile's width grows from 0 to full while the tiles around it slide apart
  (eui64 b1: `n: 8` with tiles 3–4 at grow 0 reads as the six-byte MAC; `split` parts the halves; tiles 3–4 grow in as
  "ff" "fe"), used with `amber[i]` and **`newTag[i]`** 0…1 (a small NEW tag above the tile, WrapBar `fresh`'s look).
  **`pair`** 0…1 (default 0): eight byte tiles become four groups: tiles 2k and 2k+1 slide together, the colon between
  them fades, and each pair ends as one 4-digit tile at the `n: 4` geometry (desktop x 177–783; phone one row of four x
  41–499; eui64 b4 and b7). Lint: `n: 8` byte tiles with grow 0 / 1 on the phone (x 34–506) and `pair` at 0.5 on both
  layouts.
- Used by Part 2's hex, shorten, expand, prefixes, slaac, eui64, nat64. Lint every state on both layouts before any scene
  uses it (Part 2's New components: the full address, the three shortenings, the expansion, the /48 and interface-ID
  brackets with the phone pitch 84, `n` 4 and 2, byte tiles 6 → 8 with `grow` and `pair`).

**Fleet({ P, n = 300, cols, at, cell = 'auto', kind = 'router' | 'site', states = {}, sweep, o })** — many devices at
once, each a tiny glyph with its own state (np-1-7's AddrGrid draws dots, cells and PC slots, but no per-cell states, so
this is new). `kind: 'router'` = a 14-unit circle with a cross (a router at small scale), `'site'` = a 12-unit house
outline. `states: { [i]: 'ok' | 'warn' | 'off' | 'flag' | 'typo' }`: ✓ fill (`--success` tint) / amber outline / dashed
grey (offline, never red) / a small flag / an amber flash; `sweep: { p, from = 0, to = n, tone, skip: [i…] }` applies a
state left to right, row by row (the playbook run; ≤ 1.6 s for 300), skipping the listed cells. Desktop default 20 × 15
in x 60–520, y 96–440 (cell 23); phone 15 × 20 in x 40–340, y 96–496 (cell 20). No labels inside (counts are scene
chips). Used by open b4 (`site`), drift and upgrades (`router`), all in np-1-8a.js, so it lives there.

**Reuse and new code, at a glance:** np-1-8.js = ClinicWan (on SiteBox, Dev, Link, Tube, Hull), Laptop,
FeatureTracker, WrapBar (on PacketBar), HexTiles; Part 1's np-1-8a.js adds AlertCard (on the TicketCard look),
PlaneStack, CtrlMap, PolicyCard (all four exported to np-1-8b.js) and Fleet; Part 2's own drawings are in its file.

---

### 1 · open — The infected laptop (`laptop-hunt`, new; ClinicWan `rooms`, AlertCard, HuntLog)
Set from frame 1: ClinicWan `rooms` at 35% (three rooms, six switches, eighteen small PCs), the right column empty.
HuntLog (np-1-4 `LogLines`, scene-only): desktop x 460–900, y 230–420 (mono 20, ≤ 34 characters a line, 6 lines at a
30 pitch); phone x 24–516, y 476–640 (mono 19, 5 lines at 30; the AlertCard docks before the log opens, so they never
share the lower band). The open's "CLI lines" (b0) use the same LogLines slot.

b0 SAY: "Across twenty-two labs, you've typed every command on every device by hand: hostnames, addresses, routes, access lists. With a few routers, that's fine. Today's question is what happens when it isn't."
- SHOW: «twenty-two» a chip "22 labs · every command by hand" (desktop start-anchored (460, 46); phone the top lane
  (270, 46)); the log slot types one line per word: «hostnames» "hostname R1", «addresses» "ip address 192.168.10.1 …",
  «routes» "ip route 0.0.0.0 0.0.0.0 …", «lists» "access-list 10 permit …" (each ≤ 0.6 s); «few» the three rooms rise
  to 70%; «isn't» the four lines slide down and stack into a pile (scaled by layout, not text: they fade to 40% as the
  pile lands).

b1 SAY: "Brightwater now runs three clinics: HQ, North and South, each with its own switches. This morning, a security alert names a laptop that's infected. All it gives you is the laptop's MAC address."
- SHOW: «three» the rooms to full and the chip and the pile fade; «HQ», «North», «South» each room's label pulses in
  turn; «switches» the six switches' LEDs blink once, left to right; «alert» the AlertCard slides into the right column
  (desktop x 460–900, y 84–196; phone x 40–500, y 486–590) with `pop`, title "Security alert", line 1 "Infected laptop";
  «infected» line 1 gets a small red dot (the fault); «MAC» line 2 types "MAC 00:1b:63:84:45:e6" (≤ 1 s).

b2 SAY: "By hand, the first job is finding it. You log into a switch, read its MAC address table, and look for that address. Not here. Next switch. Not here either."
- SHOW: «hand» desktop: the AlertCard stays; phone: the AlertCard docks into the top-lane chip "Alert · MAC …84:45:e6"
  (v2, phone S2: the address being hunted stays visible; the log needs the lower band); «log» the HuntLog draws (desktop y 230–420; phone y 476–640) and line 1 types "HQ
  switch 1:"; a magnifier (StoryGlyph `magnifier`) drops onto HQ1 (`tick`); «table» three dashed rows draw beside the
  magnifier (a tiny MAC table, no text); «look» the rows sweep once; «here» line 1 ends "not here" with a neutral ✕;
  «Next» the magnifier hops to HQ2 (0.6 s, `tick`) and line 2 types "HQ switch 2:"; «either» it ends "not here" ✕.

b3 SAY: "North's first switch: no. North's second switch: there it is, on one port. Now you log into that switch and shut that port down. That took four switches, and this clinic network is small."
- SHOW: «first» the magnifier hops to North1, line 3 "North switch 1: not here" ✕; «second» it hops to North2, line 4
  "North switch 2:"; «there» line 4 ends "found" and the Laptop draws at North2's port with its red dot; «port» the port
  socket glows (warn outline); «shut» line 5 types "shutdown" and the port gets a neutral ✕ (closed by design); «four» a
  counter pill "switches checked: 4" (desktop centred (680, 446); phone the top lane for 2.5 s); «small» the pill
  pulses.

b4 SAY: "Then the vet carries the laptop to another room, plugs it in, and you start the whole hunt again. Now picture three hundred clinics. By the end of today's class, the same job takes one action, in one place, in seconds."
- SHOW: «carries» the Laptop slides from North2 to North1's spot (1 s); «plugs» North1's port glows (warn) and the red
  dot stays: it's live again; «again» the HuntLog clears, line 1 retypes "HQ switch 1:" and the magnifier returns to
  HQ1; «picture→pic4» (v2, motion M10, phone S17: one move that clears the right column) the HuntLog fades out and, on
  desktop, the AlertCard docks to the top-lane chip (start-anchored (40, 46); phone: already docked); «three→three4»
  the rooms fade to 0 IN PLACE (v2, phone M6: no shrinking, the room labels are text); «hundred» a Fleet of 300 site
  dots (Fleet, `kind: 'site'`, desktop 20 × 15 in x 40–420, y 76–472; phone 20 × 15 in x 24–516, y 76–460) fills ALONE in
  ≤ 1.6 s (the only mover); «one» a chip "1 action · 1 place · seconds" in the now-empty column (desktop centred (680,
  300); phone centred (270, 560), the lower band the log left); «seconds» the chip pulses.
- Motion: b0 the lines then the pile; b1 the rooms then the card; b2–b3 the magnifier hops with each log line; b4 the
  laptop move, the restart, the grid, the promise. Longest quiet ≤ 10 words (b4 "and you start the whole hunt" is the
  log clearing).
- Phone: rooms y 76–460 full width; the AlertCard in the lower band only in b1, then docked ("Alert · MAC …84:45:e6");
  the HuntLog owns the lower band b2 – b4 "picture", then the promise chip takes it; the counter takes the top lane for
  2.5 s. Labels ≥ 19; the MAC mono 19 on phones (21 characters ≈ 224 units). CHECK at build: the Laptop's dock spot
  (`laptopAt`, under a switch's lower-right socket) against the PC row at room top + 96 (phone S17).
- v2 NICE skipped (SME open b2–b3, uplink realism): drawing a router in each 120-tall room would crowd the room label
  and the switches; the log's "not here" means "not on one of this switch's desk ports", which is what the drawing
  shows.

### 2 · title — Networks Run by Software (`title-icons`)
visual: `{ kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 1.8 · Part 1', title: 'Networks Run by
Software', sub: 'The three planes, SDN, automation and code, SD-WAN, zero trust, SASE and SSE.', icons: ['router',
'switch', 'server', 'cloud', 'pc'], pill: { text: 'Part 1 of 2', cue: 'p1' } }`. The title reuses no lab name ("Two
Stacks", "Across the IPv4 Sea", "The Golden Config"). Desktop: 24 characters → two lines at 64 ("Networks Run" /
"by Software"). Phone: the same two lines at 50; sub ≤ 3 lines of ≤ 32.

b0 SAY: "This is chapter one point eight: modern network environments. Part one: networks run by software."
- SHOW: icons, kicker and title from frame 1; «environments→almost» the sub fades in; «one#2→p1» the pill "Part 1 of 2".
- Motion: the sub on "environments", the pill on "one" (16 words ≈ 5.5 s; the icons' idle motion runs throughout).
- Phone: two-line title at 50; the pill under the sub.

### 3 · map — The chapter map (`part-map`, two parts)
visual: `CHAPTER_1_8_MAP` (Shared sections), current 0, previewCue 'preview', minutesCue 'mins', itemCues ['i1' …
'i6'], peekCues { peek2: 1 }, brightenCues { central: 0, ipv6: 1, start: 0 }, tags (round 1, shared S3: v3's one end-anchored aside straddled Part 2's
card border and was the scene's one 6 s still stretch) [{ text: 'exam: what', cue: 'aside', out: 'bye', at: [108, 512],
pAt: [270, 452] }, { text: 'which problem', cue: 'problem2', out: 'bye', at: [266, 512], pAt: [270, 486] }, { text:
'features', cue: 'features2', out: 'bye', at: [411, 512], pAt: [270, 520] }] (desktop under PART 1's card, x 40–468,
below the cards' bottom at 484; phone stacked inside Part 1's card under its items). Desktop: two cards side by side
(≈ 428 wide); phone: Part 1's card open (y 104–484, items to y ≈ 330), Part 2 one line (y 500–562).

b0 SAY: "Here's the map. This chapter is two classes. Today is about networks run by software: devices configured, checked and secured from one central place, instead of one at a time. Next class: new ways to wrap traffic, and IPv6, the new addresses."
- SHOW: «map→here» both cards + "You are here" on Part 1; «classes→mins» "about N min" on each card; «software→preview»
  Part 1's six items fade in at 35%, 0.5 s apart; «central→central» Part 1's card glows once; «Next→peek2» Part 2's card rings
  (desktop: its four items brighten 35% → 70% one by one; phone: its one-line card glows); «IPv6→ipv6» Part 2's card
  brightens once more.

b1 SAY: "Today has six stops. The three planes every device has. Software-defined networking. Automation, and keeping configuration as code. SD-WAN, for the links between sites. Zero trust. And SASE and SSE: security delivered from the cloud."
- SHOW: items to full on their words: «planes→i1», «networking→i2», «code→i3», «sites→i4», «Zero→i5», «cloud→i6».

b2 SAY: "None of these are things you'll configure on the exam. You need to know what each one is, which problem it solves, and its key features. So for each one, I'll start with the problem."
- SHOW: «exam→aside» the tag "exam: what" types under Part 1's card; «problem» "which problem" types beside it;
  «features» "features" beside that; «start→start» Part 1's card glows once (brightenCues `start`); «problem#2→bye» the
  three tags leave (round 1, shared S3).
- Motion: cards + "You are here", previews, the ring, each item on its word, the aside. Longest quiet ≤ 11 words.
- Phone: Part 1's card open, the three tags stacked inside it under the six items; Part 2 glows when named.

### 4 · plan — Class plan (`class-plan` intro)
(Round 1, shared S1 + motion MUST 2: v2's one-row `laterSummary` crammed the whole second class into ~9 px text and
left the lower ~55% of the frame empty for 24 s; the real rows replace it, the fix chapter 1.7's round 1 made.)
rowCues: ['today', 'p', 'v2', 'p2', 'g1', 'g2', 'g3', 'quiz']; previewRows: true; labDesc `LAB_DESC_1_8` (exported from
ch-1-8-lesson.js: 'Add IPv6 next to IPv4', 'Carry IPv6 over IPv4', 'Backups, versions, drift', each ≤ 30 characters);
rowPulse { eight: 'p', td2: 'today', g3b: 'g3', g3c: 'g3' }; rowPulseMore { labs: ['g1', 'g2', 'g3'] } (only the rows
being named pulse). Rows (from `classPlan()` with the 1.8 PATHS): "Class: video part 1" (today) · "Read pages 1–3 + 5–8"
(CC1) · "Class: video part 2" · "Read pages 4 + 9–11" · Lab 23 · Lab 24 · Lab 25 · the chapter quiz (8 rows; 1.7 fits
10).

b0 SAY: "Here's how it works. This video is today's class. Your homework afterwards is reading only: pages one to three, and five to eight, the pages for everything we cover today."
- SHOW: «video→today» today's row highlighted; «reading→p» the pages row "Read pages 1–3 + 5–8" lights; «eight→eight» it
  pulses (rowPulse); «cover→td2» today's row pulses once more.

b1 SAY: "Then the second class, with its pages and all three labs. You'll add IPv6 next to IPv4 in the clinic, carry IPv6 across a link that only speaks IPv4, and practice today's automation habits by hand: backups, versions, and catching drift, a device that no longer matches its intended configuration. Then the chapter quiz."
- SHOW: «second→v2» the "Class: video part 2" row lights; «pages→p2» "Read pages 4 + 9–11" lights; «labs→labs» the
  three lab rows pulse together (rowPulseMore); «add→g1» Lab 23's row lights ("Add IPv6 next to IPv4"); «carry→g2» Lab
  24's row ("Carry IPv6 over IPv4"); «practice→g3» Lab 25's row ("Backups, versions, drift"); «drift→g3b» Lab 25's row
  pulses; «intended→g3c» it pulses again (round 1, SME + teacher MUST: the spoken list is now "backups, versions, and
  catching drift", the order the row shows, and drift is glossed against the INTENDED configuration, as the drift pin
  says; "saved configuration" meant startup-config in Cisco terms); «quiz→quiz» the quiz row lights.
- Motion: each part lights on its word; the class-plan's moving bar is not counted. Longest quiet ≤ 11 words.
- Phone: the eight rows as in chapter 1.7's plan scene (lab rows "~time · purpose" then "opens <file>"), all at 35% from
  the first frame (`previewRows`) until they light.

### 5 · planes — Three jobs, three planes (`plane-stack`, new; PlaneStack, Dev, LogLines)
Set from frame 1 (v2, motion M6 + phone M5: R1 now sits ON its own packet lane, so a packet through R1 and "out G0/1"
are one straight line): **desktop** the packet lane y 440: FrontDesk (Dev `pc` s 0.6) at (110, 440), **R1** (Dev
`router` s 1.1) at (300, 440), the ISP (Dev `router` s 0.7) at (760, 440) at 0% until b4, names CENTRED UNDER each
device (v3, motion N1: beside them they sat on the packet lane the Pkt chips run along): FrontDesk (110, 482), R1 (300,
498), ISP (760, 486) (the devices' bottoms are 456 / 471 / 460; every baseline ≤ 516), all ≥ 40 units from the edges;
the PlaneStack outline (three empty dashed bands, no labels; x 440–900, y 110–290, bands 50 tall, gap 14); a dashed
bracket from R1's top up to the stack (v3, motion N11: its path is vertical at x 300 from R1's top (y ≈ 409) to y 300,
then right to the stack's bottom-left corner (440, 290), so it never runs through b3's Person at (420, 230)) labelled
"R1's three jobs" (19 / 700, start-anchored at (318, 400)); the CLI card slot x 40–410,
y 110–190 (mono 19, two lines ≤ 30 characters) beside the management band; the data band's mini table slot UNDER the
data band (x 740–900, y 300–360). **Phone:** the heading "R1's three jobs" (19 / 700) at (270, 86) instead of the
bracket; the PlaneStack full width x 24–516, y 100–340 (bands 72, gap 12: label line at band top + 26, chips line at
+ 56; the mini table 120 × 56 at the data band's right end x 380–500); the CLI card x 24–516, y 352–416 (two mono-19
lines; v3, phone N3: line 1 is ≈ 319 units, so no gap can be left for the R1 link: the card is OPAQUE and covers that
stretch of the dashed line, which stays visible above and below it); the packet lane y 540: FrontDesk (60, 540), **R1 (270, 540)
s 1.0** with "R1" under it at y 588, the ISP (470, 540) with "ISP" under it; a dashed line from R1's top (y 515) up to
the stack's bottom edge (y 340) at x 270, passing behind the opaque CLI card.

b0 SAY: "Every technology today builds on one idea. A network device does three different jobs at once, and each job is called a plane."
- SHOW: the alert dock chip leaves the top lane (it returns in quarantine); «idea» R1 glows; «three» the three dashed
  bands pulse top to bottom; «jobs» each gets a number 3, 2, 1 at its left (top = 3); «plane» a tag "plane = one job"
  (desktop start-anchored (40, 46); phone the top lane).

b1 SAY: "The data plane, also called the forwarding plane, moves traffic. For every packet, it looks up the destination in a table and sends it out the right port, millions of times a second, usually in dedicated hardware."
- R1 (round 1): «forwarding→fwd1» a small sub-label "= forwarding plane" under "Data plane" (SME: the objective's other name for it).
- SHOW: «data» the bottom band fills (neutral) and types "Data plane" with its arrows glyph; «moves» Pkt chips stream
  FrontDesk → R1 → right along the packet lane (straight through R1); «table» the three-row mini table draws in its slot
  (desktop under the data band with a short leader up to it; phone inside the band's right end); «port» one row glows
  and R1's right-side port pulses; «millions» the stream speeds up (dashes) and the band's first chip "millions / sec"
  types; «hardware» a second chip "hardware" (both 19 units, on the band's one line on desktop; the phone chips line).

b2 SAY: "The control plane decides what goes in that table. Routing protocols, which let routers share paths, plus spanning tree, which stops loops, and ARP, which finds hardware addresses, all run here. It's the thinking part, and it only changes the table when something in the network changes."
- R1 (round 1): «loops→loops2» the "spanning tree" chip gets its sub "stops loops"; «hardware→mac2» the "ARP" chip gets "finds MACs" (beginner SHOULD: each control-plane job glossed where it is named).
- SHOW: «control» the middle band fills and types "Control plane" with its `gear` glyph; «decides» an arrow from the
  control band down into the mini table; «Routing» a chip "routing" in the band (desktop) / its chips line (phone);
  «share» (v2, beginner S9: "routing protocols" glossed where first said) two tiny routers beside the chip trade one
  route chip (0.6 s); «tree» "spanning tree"; «ARP» "ARP" (phone: the three chips on the chips line, ≤ 14 characters
  each); «thinking» the gear turns once; «something» a link stub on R1 itself flickers (a neighbour change; v3,
  motion N11: desktop a short stub down-left from R1's port (282, 466) to (250, 500) with a tiny neighbour router at
  its end, so it reads as R1's link, not FrontDesk's; phone (24, 500)); «changes#2→chg» one table row rewrites (amber for 0.6 s, then normal).

b3 SAY: "And the management plane is how people and tools reach the device to configure and watch it: the command line over SSH, SNMP, syslog, and web pages."
- SHOW: «management» the top band fills and types "Management plane" with its `prompt` glyph; «people» a Person (np-1-3)
  draws between the CLI card slot and the stack (desktop (420, 230); phone a small person glyph in the top lane at the
  right, (470, 46)); «tools» a `gear` StoryGlyph beside it; «configure» the band's `prompt` glyph blinks a cursor; «SSH»
  chip "SSH"; «SNMP» "SNMP"; «syslog» "syslog"; «pages» "web" (desktop: two chips on the band's line, then the next two
  REPLACE them, 0.3 s cross-fade, so the band never holds more than two; phone: all four on the chips line, "SSH · SNMP ·
  syslog · web", 26 characters).

b4 SAY: "Watch all three in one change on R1. You SSH in and type a default route toward the ISP. That's the management plane: how your instruction got in."
- SHOW: «Watch» the stack's three bands dim to 60%; «SSH→ssh4» the Person's arrow reaches the management band; «type»
  the CLI card types "R1(config)# ip route 0.0.0.0" / "0.0.0.0 203.0.113.2" (two lines, ≤ 1.2 s); «ISP» the ISP router
  fades in on the packet lane right of R1 with a short stub beyond it (the internet); «management→m4» the management
  band returns to full and glows; «in#3→gotin» an arrow from the CLI card into the management band (desktop: straight
  right from the card's end at x 410; phone (v3, phone N1): no second arrow, since one up from the card would cross the
  data and control bands; the CLI card's border pulses with the Person's arrow from the "SSH" cue, which already enters the
  management band from the top lane).

b5 SAY: "R1 checks the route is valid and adds it to its routing table: that's the control plane, deciding the path. Then FrontDesk sends a packet to WebHost. R1 matches the default route and sends it out G0/1. That's the data plane, and it repeats for every packet without you doing anything."
- SHOW: «checks» the control band glows; «adds» the mini table's top row types "S* 0.0.0.0/0 via 203.0.113.2"
  (desktop: the mini table widens to x 560–900 under the data band, mono 19; phone: b1's two chips "millions / sec" and
  "hardware" fade (0.3 s, v3 phone N2) and the row types in their place on the data band's chips line, x 40–370, the full
  28-character row, so v1's shortened "→ .2" is gone; the CLI card fades first on "checks");
  «control→c5» an arrow control → table pulses; «FrontDesk» FrontDesk sends a Pkt "to WebHost" into R1; «matches» the
  S* row glows; «G0/1» the Pkt leaves R1's right side straight along the lane toward the ISP, and the label "G0/1"
  types above that segment (desktop (520, 424); phone (370, 520)); «data→d5» the data band glows; «every» three more Pkt
  chips follow by themselves.

b6 PIN exam SAY: "On the exam: the data plane forwards, the control plane decides and builds the tables, and the management plane is how you configure and monitor, with SSH, SNMP and syslog."
- SHOW: the exam card (pin `at: 'top'`); the three bands stay visible under the scrim.
- Motion: one band per beat, each with its chips on their words; b4–b5 one change through the three bands, and the
  packet runs in one straight line FrontDesk → R1 → G0/1 → ISP. Longest quiet ≤ 11 words (b5 "and it repeats for every
  packet" is covered by the follow-on Pkt chips).
- Phone: the stack full width at the top, the CLI card under it, the packet lane at y 540 (Set); every chip on its band's
  second line; nothing below y 640.

### 6 · city — A city, and a locked door (`plane-city`, new; CityGrid, PlaneStack mini)
Set from frame 1: CityGrid (scene-only, np-1-8a): a four-way intersection drawn as two crossing roads (desktop centre
(330, 300), roads 70 wide, x 60–600 and y 100–500; phone centre (270, 250), roads 60 wide, x 24–516 and y 80–420), a
traffic light (StoryGlyph `trafficlight`) at its corner; no cars yet. The right column desktop x 640–920 holds three
tag slots (y 160 / 260 / 360, 19 / 700); phone tags in the lower band y 470–640 (three slots at 480 / 530 / 580).

b0 SAY: "A city's roads do the same three jobs. Cars driving through intersections are the moving traffic: that's the data plane."
- SHOW: «roads» the roads' centre lines dash; «jobs» three empty tag slots outline; «Cars» three cars (StoryGlyph
  `car`) drive through the intersection, looping; «traffic» they speed up; «data» slot 3 types "cars = data plane".

b1 SAY: "The traffic engineers who plan signal timings and detours make the decisions: the control plane. And the city office where you ask for a new stop sign is how changes get made: the management plane."
- SHOW: «engineers» an engineer (StoryGlyph `person2` + `paper`) at the top-left corner (desktop (110, 140); phone (60,
  110)); «timings» the traffic light cycles; «detours» a dashed detour arrow bends one car's route; «control» slot 2
  "engineers = control plane"; «office» an office building at the bottom-right corner (v2, motion S2: StoryGlyph has no
  `building` kind, so it is an np-1-6 SiteBox outline with no name, s 1.2; desktop (560, 460); phone (470, 400)); «sign»
  a stop sign (np-1-2 Glyph `stop`) pops at the far corner; «management» slot 1 "office = management plane" (v2, motion
  S15: 25 characters ≈ 253 units fits the 280-wide column; v1's "city office = …" was ≈ 310).

b2 SAY: "Here's where the picture breaks, and it's the key to the next scene. A city's engineers already work centrally, for the whole city. In a traditional network, every device has its own control plane and decides on its own."
- SHOW: «breaks» an amber "≠" between the city and the right column; «key» a forward chip "→ SDN" (desktop (780, 470);
  phone (270, 640 − 16)); «centrally» a second and third intersection draw small at the edges, all three joined to the
  one engineer by thin lines; «traditional» (v2, motion M15 + phone M18) the city fades to 0 and three routers draw in
  a row (desktop y 320 at x 160, 330, 500; phone y 320 at x 110, 270, 430), each with a PlaneStack `mini` badge centred
  ABOVE it (desktop y 220–274; phone x 50–170 / 210–330 / 370–490, y 220–274, 40-unit gaps), so no mini touches the next
  router; «own» each mini's control line pulses in turn (three separate "thinkers"); «decides» the three control lines
  pulse together, out of step.

b3 SAY: "One more angle, from a real outage. Say a bad change locks you out of a switch: SSH stops answering. The PCs plugged into it keep working. Your management plane is broken, but the data plane never noticed."
- SHOW: «angle» the routers, the minis AND the three mapping tags fade (v2, motion M15 / phone S26: no stale tags under
  the new stack); «outage» a chip "real outage" (desktop start-anchored (40, 46); phone the top lane); a switch (Dev
  `switch` s 1.2; desktop (300, 260); phone (90, 215)) with three PCs under it (desktop y 380 at x 220 / 300 / 380; phone
  y 340 at x 50 / 95 / 140) and a full PlaneStack beside it (desktop x 520–860, y 170–350, h 50, gap 14; phone x
  160–516, y 130–300, h 50, gap 10, chips on the label line); «locks» a CLI chip "ssh
  SW → …" runs toward the management band; «answering» it stops at the band with a red ✕ (`buzz`: a real failure) and
  the band's ✕; «PCs» three PCs under the switch ping each other through it (Pkt chips, ✓); «broken» the management
  band's ✕ pulses; «noticed» the data band gets a ✓.

b4 SAY: "That's why the planes matter: they can fail separately, and as you'll see next, they can even live in separate boxes."
- SHOW: «planes» the stack's three bands pulse; «fail» `split` 0 → 1 (the gaps open); «live» (v2, motion M15: cued
  early enough that ≈ 0.9 s of narration is left for the 0.8 s move) `lift` 0 → 1: the control band rises off the stack
  and ends EXACTLY at sdn's box position, desktop (480, 90) / phone (270, 90), as a dashed box labelled "control"; sdn
  declares `visual.enter: 'match'` and draws that box there from its first frame.
- Motion: cars loop in b0–b1 (continuous), then the engineer, light, detour, office, sign on their words; b2 the
  routers; b3 the lockout and the pings; b4 the split and lift. Longest quiet ≤ 10 words.
- Phone: the intersection fills y 80–420; tags stack in the lower band (gone from b3 on); b2's routers at y 320 with
  their minis above; b3's stack sits right of the switch; nothing under y 640.

### 7 · apis — Why typing doesn't scale (`api-call`, new; MsgLadder, LogLines)
Set from frame 1: a single clinic tile (desktop centred (250, 170): a router, two switches, a firewall in a rounded box
220 × 110; phone (270, 150)) at 35%. Lanes: desktop left x 60–440 (scale pictures), right x 480–920 (the API ladder);
phone top y 80–300 (scale pictures), bottom y 320–640 (the ladder).

b0 SAY: "Now back to scale. Picture three hundred clinics, each with a router, two switches and a firewall, plus thousands of cloud servers that appear and disappear every hour."
- SHOW: «scale» the tile to full; «hundred» a "× 300" badge at its top-right (`pop`); «router», «switches», «firewall»
  each part of the tile pulses on its word; «thousands» a cloud (Dev `cloud`, desktop (250, 380); phone (400, 260))
  with six small server glyphs inside; «disappear» they blink on and off at random; «hour» a clock chip "every hour".

b1 SAY: "Typing doesn't scale. It's slow. Every typo is a possible outage. And devices that should be identical slowly stop being identical."
- SHOW: «Typing» the right lane shows a CLI line typing (LogLines, "ntp server 192.168.10.10"); «slow» a stopwatch
  (StoryGlyph `stopwatch`) ticks beside it; «typo» the line retypes as "ntp server 192.168.10.100" with the extra "0"
  amber; «outage» an amber "possible outage" tag (a what-if, not red); «identical» the CLI line and stopwatch fade and two
  config cards draw side by side in the right lane (6 short lines each, ≤ 18 characters so they fit the phone's 236-wide
  cards: "hostname R1", "ntp server .10", "logging host .10", "banner motd", "ip ssh version 2", "line vty 0 4"); «stop»
  the right card's "logging host .10" line goes amber and is struck ("logging" line missing).

b2 SAY: "To let software do the work, devices need a way for programs to talk to them. The command line is built for people: it prints text for a human to read. A program needs structured answers."
- SHOW: «software» BOTH lanes clear (v2, motion M19: the scale pictures AND b1's CLI line / config cards); a `gear`
  StoryGlyph (the program) at the ladder's left actor slot; «talk» a router at the right actor slot; «people» a Person
  beside a text block in the left lane (LogLines, 4 lines of `show version`-style prose: "Cisco IOS Software, …", "R1
  uptime is 3 weeks…"); «human» the Person pulses; «structured» the prose fades to 0 and a neat field grid (two columns
  "hostname | R1", "uptime | 3 weeks") draws IN ITS PLACE (never text over dimmed text).

b3 SAY: "That's an API, an application programming interface: a defined way for one program to ask another for information or make a change, with structured requests and replies."
- SHOW: «API» a tag "API" between the actors (np-1-4 MsgLadder, actors "program" / "R1", lifelines desktop x 560 / 860
  from y 140; phone x 80 / 460 from y 340); «ask» row 1 arrow program → R1 "request"; «change» the row's label adds "or
  change"; «replies» row 2 R1 → program "reply".

b4 SAY: "Most network APIs today are REST APIs. Each thing, a device, an interface or a policy, has its own web address, and programs use ordinary HTTPS requests: GET to read it, POST or PUT to create or change it."
- SHOW: «REST» the tag becomes "REST API"; «device→dev4» a router chip; «policy→pol4» a policy chip; «address» a URL
  chip "https://…/devices/R1" (desktop centred (710, 96), above the actor heads at y ≈ 140; phone the top lane); «HTTPS» a `LockBadge` on the chip; «GET»
  row 3 "GET /devices/R1" → ; «read» its reply "200 · data"; «POST» row 4 "PUT /devices/R1/ntp" (the chip reads "POST or
  PUT"); «change→chg4» its reply "200 · changed".

b5 SAY: "The data travels as JSON: labelled name and value pairs that people and programs can both read. Here's R1's hostname and NTP server. When software talks to a router, whether it's an SDN controller, which you'll meet in a moment, or an automation tool, this is how."
- SHOW: «JSON» (v2, motion M19 + phone M24) the reply to row 3 opens into a JSON card with an arrow from that reply:
  desktop in the LEFT lane (x 60–440, y 300–390), clear of ladder rows 4–6; phone: ladder rows 1–2 fade and the card
  takes x 40–500, y 330–410; mono 19: `{"hostname": "R1",` / `"ntp_server": "192.168.10.10"}` (two lines on both
  layouts, ≈ 342 units); «pairs» each name outlines; «hostname» "hostname" glows; «NTP» "ntp_server" glows; «controller»
  a chip "controller" joins the program actor (desktop under the actor head; phone start-anchored at (24, 600) with an
  arrow up to the actor); «automation» a chip "automation tool" stacks under it (phone (24, 630)); «how» both chips
  pulse with an arrow into row 3.
- Motion: one mover per beat (badge + cloud, the typo + configs, the field grid, the ladder rows, the JSON). Longest
  quiet ≤ 10 words.
- Phone: the scale pictures y 80–300, the ladder below them (actors at x 80 / 460; rows 40 apart: 360 request, 400
  reply, 440 GET, 480 "200 · data", 520 PUT, 560 "200 · changed"; labels ≤ 24 characters at 19); the JSON card where
  rows 1–2 were in b5 (phone M24: v1 placed it on rows 5–6 and its chips off the left edge).

### 8 · sdn — Software-defined networking (`sdn-layers`, new; CtrlMap, PlaneStack)
`visual.enter: 'match'` (v2, motion M15 / S7). Set from frame 1: CtrlMap's device row in its v2 geometry (Shared
components: desktop devices y 430 at x 340 / 480 / 620 / 760 with `mini` badges at y 360; phone devices y 560, badges
100 × 46 at y 490), no controller, no layers. The city scene's lifted "control" box sits exactly where city b4 left it
(desktop (480, 90); phone (270, 90)) at 40%.

b0 SAY: "So far, every router and switch you've built has its own control plane. To change a policy, say, the guest network may not reach the Records server, you log into every device it affects and type it there."
- SHOW: «own» each badge's control line glows in turn; «policy» a chip "guests ✕ Records" (desktop centred (480, 200);
  phone (270, 200)); «Records» the chip's "Records" pulses; «every#2→hop» a Person hops device to device (0.5 s a hop),
  a dotted CLI line flickering over each.

b1 SAY: "Software-defined networking, SDN, separates the control plane from the data plane, and moves the decisions into one central controller: software, often on a cluster of servers, that sees the whole network at once."
- SHOW: «separates» the b0 policy chip fades (it returns as quarantine's PolicyCard row; motion M17: it sat in the lift
  path) and the four badges' control lines lift off (PlaneStack `lift`) and float up; «decisions» the four lifted lines
  glow; «central» they merge into the controller box (desktop (550, 270), 200 × 60; phone (270, 326)),
  which absorbs the faint "control" box from the city scene; «controller» its label types "controller"; «cluster»
  `cluster` 0 → 1: three stacked server glyphs inside it; «whole» thin lines draw from the controller to all four
  devices.

b2 SAY: "The switches and routers keep their data planes, and they keep forwarding traffic. But they follow the forwarding rules the controller gives them."
- SHOW: «data» each badge's remaining data line glows; «forwarding» Pkt chips run device to device along the row;
  «rules» rule chips (small cards with three dashes) fall from the controller to each device (0.3 s apart, `whoosh`).

b3 SAY: "SDN is drawn as three layers. At the bottom, the infrastructure layer: the devices, forwarding. In the middle, the control layer: the controller. On top, the application layer: programs that ask for network behavior, like a security tool or a dashboard."
- SHOW: «three» `layers` 0 → 1: three neutral bands draw behind the devices, the controller and the (empty) top row;
  «infrastructure» the bottom band's name types "infrastructure layer" (start-anchored at (72, band top + 22), left of
  badge 1 at x 280: motion M17); «control» "control layer"; «application» "application layer"; «security» an app icon
  (StoryGlyph `shield`, label "security tool") pops in the top band (desktop x 450); «dashboard» a second app icon
  (StoryGlyph `dashboard`, CC3; label "dashboard"; desktop x 650).

b4 SAY: "Between the layers are two kinds of API. Applications talk to the controller through the northbound API, usually REST over HTTPS. The controller talks to the devices through the southbound API: for example OpenFlow, NETCONF, or the vendor's own protocol. Recognize those names; you won't need to know how they work."
- R1 (round 1): «recognize→recog4» a small "recognize only" tag under the southbound sub (teacher MUST 7: say what can wait).
- SHOW: «two» two arrow slots outline (top gap, bottom gap); «northbound» the double-headed arrow apps ↔ controller with
  its label "northbound API"; «REST» its sub "REST / HTTPS"; «southbound» arrows controller ↔ each BADGE (desktop; they
  end at the badge tops, not through them), label "southbound API" (phone: ONE arrow to a bracket over the badge row,
  label start-anchored at x 300, y 392); «OpenFlow» its sub types "OpenFlow · NETCONF" (phone y 414); «vendor's» it adds
  " · vendor's own" (phone a third line "vendor's own", y 436).

b5 SAY: "A word of warning. North and south here just describe the drawing: applications above, devices below. They have nothing to do with north-south traffic from chapter one point six."
- SHOW: «warning» an amber "!" chip (desktop start-anchored (40, 46); phone the top lane); «drawing» the two arrows
  pulse; «above» the apps glow; «below» the devices glow; «north-south» a callback chip "1.6: north-south traffic"
  (v2, motion S2: FlowView's compass is part of FlowView's fixed geometry, not a mini; desktop end-anchored (920, 500);
  phone the top lane, replacing the "!" chip) with an amber "≠" between it and the arrows.

b6 PIN exam SAY: "On the exam: the northbound API sits between applications and the controller. The southbound API sits between the controller and the devices."
- SHOW: the exam card (pin `at: 'top'`); the CtrlMap stays under the scrim.
- Motion: b0 the hops; b1 the lift and merge; b2 rules falling; b3 the bands; b4 the arrows; b5 the compass. Longest
  quiet ≤ 11 words.
- Phone (v2, phone S4 + motion S13: one set of numbers, CtrlMap's): devices y 560, badges 100 × 46 at y 490, controller
  (270, 326), apps y 196, layer names start-anchored at x 32 above each band (lanes ≥ 60 between bands); the northbound
  label at x 300 (y 262 / 284), the southbound label and its two sub-lines at x 300 (y 392 / 414 / 436).

### 9 · quarantine — One policy, every switch (`sdn-quarantine`, new; ClinicWan `rooms`, CtrlMap, PolicyCard, AlertCard)
Set from frame 1 (v2, motion M7 + phone M10: the right column is no longer booked three times): ClinicWan `rooms` (as
in open, full strength) and the controller (CtrlMap controller only, `cluster` 1; desktop (680, 110); phone (270, 520)).
Desktop: faint southbound lines to all six switches (every line is above y 320 wherever x ≥ 470, checked: the line to
South2 crosses x 470 at y ≈ 282); the PolicyCard slot **x 470–920, y 330–420** ("Controller policy", under every line).
Phone: NO permanent web of lines (they would cross North's PC glyphs): a southbound line draws only while a rule chip
travels it; the PolicyCard x 24–516, y 560–640 (one row visible at a time). The top lane is empty until b2.

b0 SAY: "Here's how a policy change happens in SDN. An admin defines it once in the controller, or an application asks for it through the northbound API."
- SHOW: «policy» the PolicyCard draws (empty); «once» row 1 types "guests ✕ Records" (`pop`); «application» an app icon
  sends a request into the controller (desktop from (680, 40) straight down; phone from (100, 520), sideways into the
  controller, not down through the three rooms); «northbound» the request's line gets its label "northbound" (phone start-anchored at (40, 482), above the app icon,
  v3 phone N5: on the 70-unit line it ran into the controller box).

b1 SAY: "The controller works out which devices are affected, pushes the right rules to each one through the southbound API, and the devices report back. When something changes, it recalculates and pushes again."
- SHOW: «works» the controller's servers blink; «affected» the four switches with guest ports glow (HQ1, HQ2, North1,
  South1); «pushes» rule chips run down the southbound lines to them (`whoosh`; phone: each line draws under its chip
  and fades after); «southbound» the lines' label "southbound" types (desktop beside the controller at (800, 150);
  phone start-anchored at (384, 512), x ≈ 384–485, right of the controller box x 170–370, v3 phone N5); «back» small ✓ ticks run back up; «changes» one of North2's links flickers;
  «again» a rule chip runs to North2 too.

b2 SAY: "That's central policy management, one of the features on the exam's list: describe what you want once, in one place, and it's applied everywhere, the same way."
- SHOW: «central» a tag "central policy management" (top lane: desktop end-anchored (920, 46), phone (270, 46), for 2.5 s);
  «describe» the PolicyCard's title glows; «once→once2» the PolicyCard row pulses; «place» the controller glows;
  «everywhere» all six switches get a ✓ together; «same» the ✓s pulse.

b3 SAY: "Now the infected laptop. With a controller, it's one action: quarantine this MAC address. The controller already knows where it is, because every switch reports what it sees, and programs that switch at once."
- SHOW: «laptop» the alert returns as the top-lane dock chip "Alert · MAC …84:45:e6" on BOTH layouts (desktop
  start-anchored (40, 46); phone (270, 46)), so the right column keeps only the PolicyCard; the Laptop draws at North2's
  port with its red dot; «quarantine» PolicyCard row 2 types "quarantine 00:1b:63:84:45:e6" (desktop mono 19 = 32
  characters ≈ 365 in the 450-wide card; phone "quarantine …45:e6"); «knows» a thin line from the controller finds North2
  (a sweep ring); «reports» (v2, teacher NICE) small ✓ ticks run up from the six switches once, the way b1's did;
  «programs» one rule chip drops to North2 and its port gets a neutral ✕ "quarantined".

b4 SAY: "And when the vet plugs it in somewhere else, the controller applies the rule there too. No hunt."
- SHOW: «plugs» the Laptop slides to North1's port (1 s); «else» North1's port glows; «applies» a rule chip drops to
  North1 and its port gets the neutral ✕; «there» North2's port reopens (✕ fades); «hunt→hunt» the dock chip is stamped
  "CLOSED ✓" across its CENTRE (`thud`; phone S28: a stamp across a 32-tall chip's bottom edge would spill onto HQ's room
  at y 76) and ONE struck line appears, "hunt log: 4 switches checked" (mono 19; desktop start-anchored (470, 470), under
  the PolicyCard; phone over the HQ room, which dims to 20% for it, centred (270, 140)), struck through (neutral),
  `chime`.

b5 SAY: "Before we leave SDN, back to that exam list. SDN and SD-WAN share one list of four features, and you've just met the first: central policy management. Here's the second: application aware."
- R1 (round 1): «share→share5» the list chip's "SDN + SD-WAN" part glows; «first→first5» a chip "feature 1 ✓ central policy" types; «central→central5» it pulses (fix-a A5).
- SHOW: «four» (v2, SME S2: N10-009 lists the four under ONE "SDN and SD-WAN" bullet, said once here) the dock chip and
  the struck line fade out for good (not on screen again until final) and a neutral chip "1 list: SDN + SD-WAN · 4
  features" (desktop start-anchored (40, 46); phone the top lane for 2.5 s); «second» a small "feature 2" tick pops on the chip (central policy management, b2, was the first);
  «aware» the PolicyCard fades and a tag
  "application aware" takes its place (desktop centred (695, 370) on an opaque chip; phone the top lane, replacing the list chip).

b6 SAY: "The controller can see traffic flows across the whole network, and it has APIs for applications. So the network can treat traffic by the application it belongs to, not just by address and port. Video calls get priority, and backups take a less busy path. You'll see this in full with SD-WAN."
- SHOW: (round 1: split from b5, teacher + beginner MUST; "sees every traffic flow" overstated what a controller sees)
  «flows→flow6» (v2, motion S21 + phone M10: the rooms layout has no links, so the flows get their own drawing)
  the rooms dim to 25% and two flows run from HQ's room to South's: a straight arrow desktop at x 270 from (270, 196) to (270,
  352) (v3, motion N15: at x 300 it brushed North2's dimmed switch) / phone at x 300 from (300, 190) to (300, 345), with
  a camera glyph (StoryGlyph `camera`), and a dashed arc from (240,
  196) bulging left to x 60 and back to (240, 352) (phone (240, 190) → (240, 345)) with a `disks` Glyph; «APIs→apis6»
  two app icons pop above the controller (desktop y 52 at x 600 / 760; phone y 466 at x 210 / 330); «treat» each flow
  gets its app label (desktop, v3 motion N15: in the gap right of the rooms, "video" start-anchored at (430, 260) and
  "backup" at (430, 300), each with a thin leader to its flow; phone "video" start-anchored at (312, 274), "backup" at
  (76, 274)); «address» a crossed chip "address +
  port only" (neutral; desktop centred (695, 410); phone the lower band at (270, 610)); «priority» the straight video
  arrow glows; «backups» the backup arc's dashes run (the longer, less busy way); «SD-WAN→sdwan6» a forward chip "more
  in SD-WAN" (desktop centred (695, 470); phone the top lane).
- Motion: one mover per beat (the card row, the rule chips, the ✓s, the quarantine, the move, the flows). Longest quiet
  ≤ 11 words.
- Phone: rooms y 76–460, controller (270, 520), lines only under travelling chips, PolicyCard rows at y 560–640 one at a
  time, the alert as the top-lane chip (its CLOSED stamp across the chip's centre), tags in the top lane in turn.

### 10 · sdn-nav — A navigation app (`sdn-nav`, new; NavApp, CtrlMap)
Set from frame 1: NavApp (scene-only, np-1-8a): a road grid (desktop x 60–600, y 90–500, 3 × 3 blocks; phone x 24–516,
y 80–420) with three cars (StoryGlyph `car`) parked at its edges; right lane desktop x 640–920 for the app panel (v2,
motion M9: a phone outline 200 × 240 at (780, 220), y 100–340, so the CtrlMap mini fits under it at y 370–500); phone
lower band y 440–640.

b0 SAY: "Here's a picture for SDN. Traditional devices are like drivers with paper maps: each one plans its own route from what it can see."
- SHOW: «picture» the cars start; «drivers» each car gets a small `paper` glyph; «own» each draws its own dashed route
  (three different routes); «see» each car's small view circle (radius 60) outlines.

b1 SAY: "SDN is the navigation app. One service sees every road and every traffic jam, and gives each car turn-by-turn directions. The app where you type a destination is an application, using the northbound API."
- SHOW: «navigation» the app panel draws (desktop the phone outline at (780, 220); phone a horizontal phone outline x
  120–420, y 440–560, phone S5) and the paper glyphs fade; «road» the whole grid lights in the panel's map; «jam» one road
  segment turns amber with a queue of dots; «directions» turn arrows drop to each car and the routes re-draw avoiding the
  jam; «destination» the panel types "To: Records"; «northbound» a tag "app = application · northbound API" (desktop
  centred (780, 370) under the panel; phone the top lane); it fades on b2's "question" (motion M9).

b2 SAY: "So here's my question for you. The controller goes offline. Does the traffic stop?"
- SHOW: «question» a "your turn" pill (desktop end-anchored (920, 48); phone centred (270, 46)) and b1's tag fades;
  «controller» a CtrlMap mini (controller + four devices, desktop x 640–920, y 370–500 under the panel; phone: the app
  panel fades and the mini takes x 40–500, y 440–620) cross-fades in; «offline» the controller goes `dark` (dim + red dot:
  a fault); «stop» a "?" over the devices.
- predict: `{ id: 'ctrl-down', q: 'The SDN controller goes offline. Does the traffic stop?', options: ['Yes: nothing
  can forward', 'No: devices keep forwarding with the rules they have', 'Only the northbound API stops'], answer: 1,
  reveal: 'Forwarding is the data plane, on the devices. What stops is change.' }`.

b3 SAY: "No. Most people guess yes, because the controller sounds like the brain. But in most SDN designs, the devices keep forwarding with the rules they already have. What stops is change: no new policy and no reroute until the controller is back. If you split it by plane, forwarding versus deciding, that's exactly the right way to think about it."
- R1 (round 1): «brain→brain3» a dim "brain?" bubble on the controller, struck 0.6 s after «No→no3» … «brain» (teacher MUST 3: the wrong instinct named; fix-a A14).
- SHOW: «No» the "?" becomes a ✓ and Pkt chips keep running between the devices; «rules» their rule chips glow; «change»
  a new policy card falls toward the controller and stops with a neutral ✕; «reroute» a dashed reroute arrow appears and
  fades (not taken); «back» (v2, motion M9: the controller STAYS dark, b4 needs it dark) a dashed tag "when it's back:
  changes resume" beside the controller (desktop end-anchored (920, 356) above the mini; phone the top lane); «plane» the
  devices' data lines glow and the controller's control band glows; «deciding» the control band pulses;
  «right→right3» praise: a small burst on the data lines.

b4 SAY: "And that's where the picture breaks. Without the app, a driver can still read road signs and decide. In a pure SDN design, a device without its controller can't decide anything new. That's why controllers run as redundant clusters, not one box."
- SHOW: «breaks» an amber "≠" between the road grid and the CtrlMap mini; «signs» a road sign (Glyph `stop`) at a corner
  and one car turns by itself; «can't» a device under the dark controller gets a neutral "no new decisions" tag (the
  b3 dashed tag fades); «clusters» the dark controller becomes three boxes linked (`cluster`): one stays dark, the other
  two light ✓.

b5 SAY: "One look-alike before we move on. SDN is not NFV, from chapter one point three. NFV runs network functions, like firewalls and routers, as software on ordinary servers. SDN centralizes the decisions about how traffic flows. The two are often used together."
- SHOW: «look-alike» the road grid, the app panel and the CtrlMap mini fade (v2, motion M9 / phone S5: the card has
  the frame to itself); a two-column card (desktop x 140–820, y 120–420; phone x 24–516, y 100–430)
  headed "SDN" | "NFV" with an amber "≠" between the headings; «NFV» the NFV column outlines; «functions» a server with
  two VM boxes (np-1-2 Glyph `vm`) labelled "firewall" / "router"; «software» the label "as software"; «centralizes» the
  SDN column shows the controller over three devices, label "central decisions"; «together» the columns join at the
  bottom with a "+" chip "often together".

b6 SAY: "On the job, SDN turns a day of logging into devices into one change, keeps every device consistent, and gives you one place to see the network. You'll meet it in data centers, in campus networks, and in the cloud, which is SDN under the hood."
- SHOW: «day» the b5 card fades except its SDN column's picture (the controller over three devices), which moves to
  the frame's centre as the scene's last picture (v2, motion M9 / phone S5); a calendar chip "1 day of logins" crossed
  (neutral) → "1 change"; «consistent» that picture's three devices all get the same rule chip; «place» its controller
  glows; «data» a chip "data centers"; «campus» "campus"; «cloud» "cloud (SDN under the hood)" (chips in a row; desktop
  y 470; phone stacked at y 470 / 520 / 570).

b7 PIN exam SAY: "On the exam: SDN separates the control plane from the data plane and centralizes control in a controller. Its features share one list with SD-WAN; here you've met central policy management and application aware."
- SHOW: the exam card (pin `at: 'top'`).
- Motion: the cars loop in b0–b1; b2 the dark controller; b3 the packets keep running; b4 the sign and the cluster; b5
  the card columns; b6 the chips. Longest quiet ≤ 11 words.
- Phone: the road grid y 80–420; the app panel (b1) and then the CtrlMap mini (b2 on) take the lower band in turn; the
  card in b5 full frame; b6's chips stacked under its SDN picture.

### 11 · iac — Infrastructure as code (`iac-files`, new; FileCard, Dev)
Set from frame 1 (v2, motion M21 + phone S18): three routers in a column at the right (desktop x 860, y 150 / 270 /
390, names UNDER each at y + 40, so nothing ends past the margin; phone in a ROW at y 470, x 110 / 270 / 430, names
under at y 510) at 40%. FileCard slot (scene-only: a page outline with a folded corner, mono 19 lines, ≤ 32
characters): desktop x 100–480, y 110–330; phone x 24–516, y 90–330 (full width, so 32 characters ≈ 365 fit). The gear
(the tool): desktop (640, 270) in b0–b1, then (760, 270) from b2 «two»; phone (270, 390), so the flow runs straight
down: file → gear → routers. Lanes: desktop the two-card compare y 120–420 across x 60–700 (b2); the run counter lane
y 460–512; phone the run counter at (270, 600) and the b6 chips at y 560 / 600.

b0 SAY: "Quick check before we move on: if you can say what the controller does, and what keeps working when it's gone, you're on track. SDN is one way to stop typing. The second is infrastructure as code, or IaC. You describe your network, the devices and their settings, in text files, and a tool reads the files and applies them for you."
- R1 (round 1): (teacher MUST 6: a check-in before the next idea; SME: say IaC) «check→check0» a check-in chip "✓ controller · ✓ what keeps working" types top-left (desktop start-anchored (40, 46); phone the top lane); «controller→ctl0» its first half lights; «working→working0» its second half; «IaC→iac0» the "infrastructure as code (IaC)" tag's "(IaC)" glows (fix-a A8).
- SHOW: «typing» a small crossed CLI glyph (neutral) top-left; «infrastructure» a tag "infrastructure as code (IaC)"
  (desktop centred (290, 70); phone the top lane); «describe» a pencil glyph writes; «text» the FileCard draws with
  three lines ("router: HQ", "ntp: 192.168.10.10", "banner: …"); «tool» a `gear` StoryGlyph between the file and the
  routers (desktop (640, 270); phone (270, 390)); «applies» three arrows gear → each router; the routers to full.

b1 SAY: "The files become the record of how things should be. To change the network, you change a file and run the tool, instead of logging into devices."
- SHOW: «record» the FileCard's header types "intended state"; «change#2→chg» line 2's value retypes (amber while it
  changes); «run» a ▶ button on the gear pulses and the three arrows run again; «instead» a Person-and-prompt glyph
  beside the routers is crossed (neutral).

b2 SAY: "Files come in two styles. An imperative file lists the steps: log in, enter configuration mode, type vlan twenty. A declarative file describes the end state: VLAN twenty, for the exam rooms, exists on these switches, and the tool works out the steps."
- SHOW: «two» the FileCard splits into two cards side by side (v2, motion M21: desktop x 60–360 and 390–700, clear of
  the gear, which moves to (760, 270); phone stacked x 24–516, y 90–220 and 236–366, the gear at (270, 390) under them);
  «imperative» the left card's title "imperative"; «steps» its lines type "1 log in" / «mode» "2 configure terminal" /
  «twenty» "3 vlan 20"; «declarative» the right card's title "declarative"; «state» its first line types "VLAN 20
  'Exam'"; «switches» its second line "exists on: SW1, SW2" (≤ 19 characters each; v1's one line was wider than the card); «works» the gear spins
  between the right card and the routers. (v2, teacher NICE: the SAY says "for the exam rooms", so "named Exam" is never
  heard as "the exam"; the screen keeps the VLAN's name 'Exam'.)

b3 SAY: "Most tools lean declarative, and that gives them a useful property. Here's a question for you. You run a playbook, a file of tasks for the tool, that sets the NTP server on every router. Right after it finishes, you run the same playbook again. What changes on the routers the second time?"
- SHOW: «lean» the imperative card dims; «property» the declarative card glows; «question» a "your turn" pill (desktop
  end-anchored (920, 48); phone (270, 46)); «playbook» the cards clear and one file draws; «tasks» its one task line
  types "set NTP server"; «router» the three routers pulse; «finishes» a run counter "run 1 ✓" (desktop centred (440,
  486); phone (270, 600)) and the routers each get a ✓; «again» the counter becomes "run 2 …"; «second» a "?" on each
  router.
- predict: `{ id: 'idempotent', q: 'You run the same playbook a second time, right after the first. What changes?',
  options: ['Every router gets the line added again', 'Nothing: every router already matches', 'The routers reload'],
  answer: 1, reveal: 'Declarative tools only change what differs: idempotent.' }`.

b4 SAY: "Nothing. If you pictured the line being added a second time, that's the keystroke way of thinking. Each task describes a state, not keystrokes, and every router already matches, so the tool changes nothing, and says so."
- R1 (round 1): «pictured→pictured4» ghost lines "ntp server … (again)" appear on the routers, then are struck on «state» (teacher MUST 3: the keystroke instinct named; fix-a A9).
- SHOW: «Nothing» the "?"s become "ok" ticks; «state» (v2, SME S3: a task names a STATE, which is why an ordered task
  list can still be declarative) the file's task line gets a tag "a state, not keystrokes" (desktop beside the file;
  phone the top lane); «matches» each router's line glows; «says» the counter reads "run 2 ·
  changed: 0".

b5 SAY: "That's called idempotent: run it once or ten times, and you get the same result, with no duplicates and no needless changes. If you reasoned from the end state instead of the steps, that's the right instinct."
- SHOW: (round 1: split from b4, which ran 25 s) «idempotent» a tag "idempotent" (`pop`); «ten» the counter flips quickly run 3 … run 10, "changed: 0"
  each time; «duplicates» a ghost duplicate line "ntp server … (again)" appears on a router and is crossed (neutral; desktop beside
  router 3; phone (v3, phone N12: ≈ 228 units at mono 19 would run past x 516 from router 3) centred (270, 548), between
  the router names (510) and the counter (600), with a thin leader to router 3); «needless» a second ghost line fades;
  «end» the tag "a state, not keystrokes" glows (v3, teacher N3: the declarative card cleared on b3's "playbook" cue; phone
  the tag stays in the top lane through b4 for this); «instinct» a small burst on it.

b6 SAY: "You'll hear two tool names: Ansible, popular for network devices because it connects over SSH or APIs and needs no software on the device, and Terraform, popular for cloud resources. The exam asks about the ideas, not a particular tool."
- SHOW: «Ansible» the run counter and the ghost lines fade; a chip "Ansible: SSH / APIs · nothing installed" (desktop
  centred (290, 380); phone (270, 560)); «SSH» a thin line chip → router labelled "SSH"; «Terraform» a second chip
  "Terraform: cloud resources" under it (desktop (290, 420); phone (270, 600)); «ideas» both chips settle to 60% and a
  tag "ideas, not tools" draws BESIDE them, not over them (desktop centred (290, 470); phone the top lane; v2
  Conventions: no text on dimmed text).
- Motion: b0 file → gear → routers; b1 the edit and run; b2 the two cards typing; b3 the run counter; b4 the ghost
  lines; b5 the counter flipping; b6 the chips. Longest quiet ≤ 11 words.
- Phone: FileCard / cards y 90–366 full width, the gear at (270, 390), the routers in a row at y 470 (names y 510), the
  run counter at (270, 600), b6's chips at y 560 / 600 (the counter fades first).

### 12 · playbook — A playbook, line by line (`playbook-read`, new; YamlCard, FeatureTracker)
Set from frame 1: the YamlCard (scene-only, np-1-8a: a code panel with line numbers and indent guides) empty. Desktop
x 40–920, y 84–372, mono 20 (12 units a character → ≤ 70 characters a line after the 24-unit line-number gutter), **10
lines at a 28 pitch** (v3, SME P1 + teacher N1: page 7's banner is now "Brightwater Veterinary network. Authorized staff
only." (alignment item 1, applied), so the page's one-line `ios_banner` task is 98 characters; the card writes that task
in YAML block style, the same YAML, so every line fits): `- name: Clinic router baseline` / `  hosts: clinic_routers` /
`  tasks:` / `    - name: Set the NTP server` / `      ios_config: { lines: ["ntp server {{ ntp_server }}"] }` (58
characters, the longest) / `    - name: Set the login banner` / `      ios_banner:` / `        banner: motd` / `        text:
"Brightwater Veterinary network.` (41) / `          Authorized staff only."` (33; a valid multi-line quoted scalar), line
baselines y 112 + 28 per line (line 5 at 224, line 7 at 280, lines 9–10 at 336 / 364). **Phone (v2, phone S3 + S1;
v3 SME P1):** x 24–516, **y 110–460** (starts under the tracker's pill lane), mono 19, NO line-number gutter (≤ 41
characters), and the long lines split into INDENTED continuation lines so the indentation the narration teaches is never
broken (the indent guides run through every continuation line; a "↳" sits in the guide gutter, not in the text): **12
lines at a 30 pitch, y 120–450**: `- name: Clinic router baseline` / `  hosts: clinic_routers` / `  tasks:` / `    - name: Set
the NTP server` / `      ios_config:` / `        lines: ["ntp server` / `          {{ ntp_server }}"]` / `    - name: Set the
login banner` / `      ios_banner:` / `        banner: motd` / `        text: "Brightwater Veterinary` (37) / `         network.
Authorized staff only."` (9 spaces, 40 characters ≈ 456 units, the longest). CHECK at build that the phone card reads as
YAML (guides continuous) and re-run the card's fit check on both layouts (the card grew a line on desktop and to 12 on
phones). The two side cards sit UNDER the YamlCard on desktop (inventory x 40–470, variables x 490–920, y 392–512) and in
the phone's lower band (**y 470–640**, below the grown card, one at a time). The FeatureTracker in its one home (v2 decision 11): desktop the top lane's right-half line (four dots + the
current pill, x ≈ 466–920); phone the top-lane dots + the 2.5-s pill.

b0 SAY: "The exam groups the automation side of infrastructure as code into four features. First: playbooks, templates and reusable tasks."
- SHOW: «four» the tracker's four empty dots draw with the pill "4 features"; «playbooks» slot 1's pill types "Playbooks ·
  templates · tasks" (its dot fills and its ✓ comes in b5; phone: the pill under the dots for 2.5 s).

b1 SAY: "A playbook is a file listing tasks to run, in order, against a group of devices. Three things first. The inventory is the list of devices, sorted into groups. Variables live in their own file, one line each. And playbooks are written in YAML, plain text where indentation shows what belongs to what."
- SHOW: «file» the YamlCard's frame titles "baseline.yml"; «order» three empty numbered task slots outline inside it;
  «inventory» side card 1 "inventory" types "clinic_routers:" / "  HQ · North · South"; «groups» "clinic_routers"
  outlines; «Variables» side card 2 "variables" draws (phone: it replaces card 1 in the lower band); «line→line1» it
  types "ntp_server: 192.168.10.10"; «YAML» a tag "YAML" on the YamlCard's corner; «indentation» the indent guides draw
  (vertical lines at each indent).

b2 SAY: "Here's a short one. You won't write YAML on the exam; you only need to read it, and if it looks strange, that's normal. The first line names the play, this set of tasks. Hosts says which devices: every router in the group clinic routers. And tasks starts the list of steps, run in order on each device."
- R1 (round 1): «read→read2» line 1 slides in (teacher MUST 7: "you won't write YAML", the struggle normalised; fix-a A12).
- SHOW: «first» line 1 types "- name: Clinic router baseline"; «play» (v2, beginner S10: "play" ≠ "playbook", glossed
  in the same breath) a bracket "play" spans lines 1–3 at the card's right edge; «Hosts» line 2 "  hosts:
  clinic_routers"; «group» an arrow from "clinic_routers" in line 2 to the inventory card's group (phone: card 1 returns
  to the lower band for it); «tasks#2→tasks2» line 3 "  tasks:"; «order→order2» numbers 1, 2 appear at the task slots.

b3 SAY: "Task one sets the NTP server. Its line says: make sure this command is in the configuration. That's the declarative idea: each task names a result, not keystrokes, even though the tasks run in order. The part in double curly braces is a blank, filled in from the variable file for each device."
- SHOW: «one» lines 4–5 type "    - name: Set the NTP server" / "      ios_config: { lines: [\"ntp server {{ ntp_server
  }}\"] }" (desktop one line, 58 characters; phone the three indented lines of the Set); «sure» line 5 glows;
  «declarative» (v2, teacher M3: a playbook's ordered task list must not read as the imperative style just taught) a
  neutral tag "a result" beside line 5, completing ", not keystrokes" on «keystrokes» (desktop end-anchored inside the YamlCard at (900, 230); phone the
  lower band for 2.5 s, replacing the side card); «order→order3» the task numbers 1, 2 pulse once (they still run in
  order); «braces» the tag fades and "{{ ntp_server }}" gets an amber outline; «filled» "192.168.10.10" flies from the
  variables card into the blank (the blank shows the value for 1.5 s, then returns to the braces).

b4 SAY: "Task two sets the login banner, the warning people see when they log in, and changes nothing if the banner's already there. Those two modules, ios config and ios banner, are ready-made building blocks that check and edit a Cisco configuration."
- SHOW: «two» lines 6–10 type "    - name: Set the login banner" / "      ios_banner:" / "        banner: motd" /
  "        text: \"Brightwater Veterinary network." / "          Authorized staff only.\"" (v3, SME P1: page 7's text in
  block style, desktop five lines; phone the five lines of the Set); «warning» (v2, beginner S10: the login banner
  glossed) a small banner strip on two lines, "Brightwater Veterinary network." / "Authorized staff only." (31 / 22
  characters; v3, SME P1), slides in over a login prompt glyph (StoryGlyph `prompt`; desktop end-anchored at (900,
  300), right of lines 7–8, which end by x ≈ 300; phone the lower band, y 490–540) and fades as the tag arrives; «nothing» a tag "already
  there → no change" (v2, motion: desktop end-anchored (900, 356), inside the card's frame, not on its border, right of
  lines 9–10, which end by x ≈ 556; phone the lower band); «modules» "ios_config" and "ios_banner" outline; «blocks» each gets a small "module" tag (v2, motion S2:
  no building-block icon; existing pieces only).

b5 SAY: "That blank-filling is a template: one configuration with blanks, filled in per device from variables, like a form letter with each person's name dropped in. And a reusable task, such as set the clinic's NTP and syslog servers, is written once and used in many playbooks."
- SHOW: «template» the YamlCard dims to 10% (v2, motion S6: nothing is drawn over a half-dimmed card), the two side
  cards (desktop y 392–512) and b4's "already there → no change" tag fade (v3, motion N7 + phone N6: b5's task block and
  playbook outlines land where they were), and a template card
  draws on an opaque `--surface` card with two lines "hostname {{ hostname }}" / "ntp server {{ ntp_server }}" (desktop
  x 220–580, y 104–184; phone (270, 150), y 110–190); «device» three copies come out of it, one per router, the hostname
  blank filled differently in each and the NTP blank the same: desktop three two-line cards across x 40–320 / 330–610 /
  620–900, y 220–290 ("hostname HQ" / "ntp server 192.168.10.10", …); phone (phone M19) three one-line copies stacked at
  y 236 / 276 / 316, "HQ · ntp 192.168.10.10", "North · ntp 192.168.10.10", "South · ntp 192.168.10.10" (≤ 26 characters
  ≈ 296 units), the hostname part bold; «letter» (v2, decision: the form letter replaces v1's "this app's question
  templates", which a learner never sees) a small letter card "Dear {{ name }}," (desktop x 640–920, y 104–184; phone
  (270, 380), x 120–420) whose blank flashes "Dana" / "Sam" / "Dr. Patel" (≤ 1.2 s, 0.4 s each); «reusable» the letter
  card fades and a task block "NTP + syslog" draws (desktop centred (480, 380); phone (270, 400)); «syslog» its second
  line types; «once» it copies into two playbook outlines (desktop at (240, 470) and (720, 470), 200 × 50; phone y
  470–540 at x 140 / 400); «playbooks→pb5» slot 1's dot gets its ✓ (`pop`; phone the pill shows for 2.5 s).
- Motion: one line or card per cue; the value flying into the blank; the copies; the letter's blank. Longest quiet ≤ 11
  words.
- Phone: YamlCard y 110–460 (the 12 indented lines, v3), the side cards in the lower band y 470–640 one at a time (inventory in b1–b2,
  variables in b1 and b3), b3's tag and b4's banner strip in the lower band, b5's template card, copies, letter and
  task block in the order above (the YamlCard at 10% behind them); the tracker as top-lane dots + the 2.5-s pill.

### 13 · drift — Three hundred routers (`drift-fleet`, new; Fleet, ReportCard, FeatureTracker, LabStrip)
Set from frame 1: the fleet: Fleet (np-1-8a.js, `kind: 'router'`) with 300 tiny router circles (desktop 20 × 15 in x
60–520, y 96–440; phone 15 × 20 with 19-unit cells in x 40–325, y 108–488 (v3, motion N6a: below the tracker rule's
y 108, so the slot-2 pill never covers the top row)), all neutral; the FeatureTracker as playbook left it (v2, teacher
M1 + motion M2: slot 1 ✓, slots 2–4 empty; desktop the top-right line; phone the top-lane dots). Right lane desktop x
560–920 (v2, motion S8: its rows and what clears them): count tag y 110 · timer chip y 170 + the four-step strip y 204
(cleared on b2 «variable», when the variables chip takes y 170) · the b1 legend chip, then the ReportCard y 230–310
(cleared on b4 «differences», when the two difference chips take y 252 / 286) · the "configuration drift" tag
end-anchored (920, 340) with b3's "2 a.m. fix" chip start-anchored (560, 340) beside it (v3, motion N6c) ·
the compare card y 360–500 (b3) · the standard checklist y 96–220 (b4 «standard», after the count tag and variables
chip clear on «compliance»). Phone (v2, phone M20): the right strip x 360–516 (chips ≤ 13 characters at 19, rows y 120
/ 156 / 186 / 216, the step words y 260–356, b3's chips y 380 / 440) and the lower band y 500–640 (one card at a time).

b0 SAY: "Let's run it at scale. The NTP server is changing on all three hundred routers. By hand, that's about five minutes each: log in, configure, check, save. That's twenty-five hours of work, with three hundred chances to mistype the address."
- SHOW: «scale» the fleet pulses once; «hundred» a count tag "300 routers" (desktop (740, 110); phone the right strip
  y 120); «five» a timer chip "5 min × 300" (desktop (740, 170); phone y 156); (v2, motion S9: the four steps are drawn)
  a four-step strip under the timer types one word per cue: «log» "log in", «configure» "→ configure" (the first cells
  start filling one by one, slowly: a by-hand sweep that only reaches ~20 cells in this beat), «check» "→ check", «save»
  "→ save" (desktop one line at y 204; phone four lines y 260 / 284 / 308 / 332); «twenty-five» the timer completes "=
  1,500 min = 25 h" (phone: "= 1,500 min" y 186 and "= 25 h" y 216 as their own lines, so the count is worked out on the
  phone too); «mistype» three filled cells flash amber (typos).

b1 SAY: "And on the day, two routers are offline for repairs. Nobody remembers them, so they keep the old setting."
- SHOW: «two» two cells (row 4 col 17, row 11 col 6) turn dashed grey (offline; not red: no fault is named);
  «remembers» the by-hand sweep stops; «old» (v2, motion S10: a 19-unit tag on a 23-unit cell covered its neighbours) a
  legend chip "dashed = offline · old setting" with thin leaders to the two cells (desktop (740, 250); phone the lower
  band at (270, 530)).

b2 SAY: "With infrastructure as code, you change one variable, NTP server, in one file, and run the playbook. A few minutes later, the report says: two hundred ninety-eight changed, and two unreachable."
- SHOW: «variable» the fleet resets to neutral; the timer chip and step strip fade and a variables chip "ntp_server:
  new" takes y 170 (desktop (740, 170); phone the right strip y 260, "ntp: new") with the old value crossed (neutral);
  «run» a ▶ chip pulses; «minutes» the whole fleet sweeps left to right in ≤ 1.6 s, each cell ✓ (`whoosh`), skipping the
  two dashed ones; «report» the legend chip fades and the ReportCard (scene-only: a two-row card; desktop x 560–920, y
  230–310; phone x 24–516, y 520–580) draws; «ninety-eight» row 1 "298 changed" ✓; «unreachable» row 2 "2 unreachable"
  and the two dashed cells pulse.

b3 SAY: "Those two are configuration drift, the second feature on the exam's list: the gap between what a device's configuration should be and what it really is. Drift usually comes from changes nobody wrote down, like an emergency fix at two a.m. on South that removed its logging line and was never put back."
- SHOW: «drift» a tag "configuration drift" (desktop end-anchored (920, 340), x ≈ 725–920; phone the top lane for 2.5 s); «second» (v2, teacher
  M1 + beginner M2 + motion M2: feature two is spoken and shown) the tracker's slot 2 pill types "Configuration drift ·
  compliance" (its ✓ comes on b4's "compliance"; phone: the pill under the dots once the tag's 2.5 s are up); «gap» a
  compare card (desktop x 560–920, y 360–500; phone y 500–640 replacing the report) with two columns "should be" |
  "really is" and three lines each (≤ 17 characters, so they fit the phone's ≈ 230-wide columns: "ntp server NEW" |
  "ntp server NEW", "logging host on" | "logging host on", "banner present" | "banner present") and (v2, SME M3) a title
  "offline router (dashed)"; «really» the "really is" column's NTP line retypes "ntp server OLD" in amber (an offline
  router's problem); «emergency» a chip "2 a.m. fix" with a `stopwatch` glyph (v3, motion N6c: the card's title row has no room for it;
  desktop in the lane above the card, start-anchored (560, 340), x ≈ 560–695, left of the drift tag; phone the right
  strip y 380); «South» the card's title retypes "South", its NTP line returns to "ntp server NEW" (South WAS reachable
  and got the change), a South SiteBox mini appears (v3, motion N6c: desktop INSIDE the card's title row at its right
  end, ≈ (890, 380); phone the right strip y 440) and (motion M8) a thin leader runs to ONE fleet cell (row 9, col 12),
  which gets an amber ring (desktop: the leader leaves from the title row's left end (560, 380), under the chip); «logging»
  the "really is" column's "logging host on" line is struck (amber); «back» the struck line pulses.

b4 SAY: "A tool compares every device's real configuration with the intended one, and reports the differences. A compliance check goes further: it tests each device against a standard, SSH only, NTP set, logging on, banner present, and lists every device that fails."
- SHOW: «compares→compare» the compare card's struck line gets "≠"; «differences» (v2 decision, SME M3, teacher M2,
  motion M8: a tool can't read a device it can't reach) the ReportCard fades and two chips take its place: "differences:
  South" and, neutral, "2 unreachable: not checked" (desktop (740, 252) / (740, 286); phone (v3, phone N25: shown while
  they are said) the count tag and the "= 1,500 min" / "= 25 h" lines clear on this cue and the right strip shows
  "diffs: South" y 120 / "2 unchecked" y 156); the two dashed cells get a small grey "?" (not a flag);
  «compliance» a tag "compliance" (`pop`) and the tracker's slot 2 gets its ✓ (`pop`); the desktop count tag and variables chip
  clear; «standard» a checklist card titled "standard" (desktop x 560–920, y 96–220;
  phone the lower band, replacing the compare card, two columns) whose rows type on their words: «SSH» "SSH only (no
  Telnet)", «NTP→ntp4» "NTP set", «logging→log4» "logging on", «banner» "banner present"; «fails» ONLY South's cell gets
  a small flag, and the chips become "fails: 1 · not checked: 2" (desktop one chip at (740, 252), the "not checked" part
  neutral grey; phone "fails: 1" y 120 / "2 unchecked" y 156).

b5 SAY: "Then the tool can remediate, putting the intended configuration back, or flag the difference for a person to review. Next week, when the two routers come back online, the check flags them, and the same playbook fixes them."
- SHOW: «remediate» an arrow from "should be" to "really is" and South's struck line rewrites (its logging line
  returns; desktop: the compare card returns to y 360–500 under the checklist; phone: the compare card replaces the
  checklist in the lower band for this beat); «flag» a flag glyph on the "fails" chip; «week» a calendar chip "next
  week" (v3, motion N6b: desktop (740, 290), free since b4's "fails" cue merged the two chips into one at y 252, clear of the
  drift tag at y 340; phone the top lane); «online» the two dashed cells turn solid (their "?" fade); «flags»
  they get flags, and the chip reads "fails: 2"; «fixes» they turn ✓ (`pop`) and the fleet reads 300 ✓.

b6 SAY: "You'll catch drift by hand in Lab twenty-five, after next class. You'll play the night-shift engineer who adds a route on South and writes nothing down, then catch it by comparing South with its saved version."
- SHOW: «twenty-five→lab25» the right lane's cards fade (the fleet dims to 15%) and a LabStrip (np-1-4) in the band
  (v2, motion M3 + phone M12: desktop y 452, x 40–920, "Lab 25 · catch drift on South", `sub` "after class 2 · opens
  brightwater-1-8-tunnel.pkt" typing 0.6 s later; phone y 576, `{ d, p }` title "Lab 25 · catch drift, after class 2"
  (35 characters ≈ 368 bold) and sub "opens brightwater-1-8-tunnel.pkt" (32 ≈ 323)); «night-shift» a chip "night shift"
  with a `moon` glyph (CC3; desktop (740, 140); phone over the faded fleet at (190, 180)); «route» a route line types "+
  ip route … (no record)" (desktop (740, 200); phone (190, 230)); «South→south6» a South SiteBox mini gets a "+ route"
  amber chip (desktop (740, 280); phone (190, 300)); «comparing» a small "south-v1.cfg ≠ running" chip (mono 19; desktop
  (740, 360); phone (190, 370), 22 characters ≈ 251).

b7 PIN exam SAY: "On the exam: drift means a device's real configuration differs from the intended one. Compliance means testing configurations against a standard."
- SHOW: the exam card (pin `at: 'top'`).
- Motion: the slow sweep vs the fast sweep is the scene's picture; one mover per beat. Longest quiet ≤ 11 words.
- Phone: the fleet 15 × 20 at the left (x 40–325, y 108–488), chips in the right strip x 360–516 (≤ 13 characters at 19: "300
  routers", "5 min × 300", "= 1,500 min", "= 25 h" on separate lines; later "diffs: South", "2 unchecked", "fails: 1"),
  the cards in the lower band one at a time; the tracker as top-lane dots + the 2.5-s pill (the "configuration drift"
  tag takes the lane first).

### 14 · upgrades — Upgrades and inventories (`upgrade-steps`, new; StepList, Fleet, FeatureTracker)
Set from frame 1: the FeatureTracker as drift left it (slots 1–2 ✓, "Playbooks · templates · tasks" and "Configuration
drift · compliance", both filled on their spoken words in playbook b5 and drift b3–b4; slots 3–4 empty; desktop the
top-right line, so b6's chips in the right lane no longer collide with a tracker column, motion M2; phone the top-lane
dots); a StepList slot (np-1-7 StepList, 7 numbered steps, desktop x 60–660, y 96–420, pitch 44, 20 units; phone x
24–516, y 110–430 (v2, phone S1: under the pill lane), pitch 46, 19 units, ≤ 34 characters a step) empty.

b0 SAY: "Feature three: upgrades. Upgrading the operating system on hundreds of devices by hand takes weeks, and invites mistakes. An automated upgrade follows the same careful steps on every device."
- SHOW: «three» slot 3 types "Upgrades"; «hundreds» a small fleet strip (Fleet, 60 cells in one band, desktop y
  440–500 x 60–660; phone y 450–520) pulses; «weeks» a calendar chip "weeks"; «mistakes» two strip cells flash amber;
  «careful» the StepList's seven numbered slots outline.

b1 SAY: "Check the current version and the free space. Back up the configuration. Copy the new software image, the operating system file, and verify its checksum: a fingerprint of the file, so a copy with even one changed bit is caught."
- SHOW: steps type on their words: «Check» "1 Check version + free space"; «Back» "2 Back up the configuration"; «Copy»
  "3 Copy the new image"; «system» (v2, beginner S3: "image" glossed) a tag "image = the OS file" beside step 3
  (desktop start-anchored (420, 184); phone under step 3 at 19 units for 2.5 s); «checksum» "4 Verify its checksum"; «fingerprint» a fingerprint Glyph beside step 4; «bit» a
  file icon with one bit flipped (amber) gets a neutral ✕ "caught".

b2 SAY: "Set the new image as the one the device boots from, and reload in the maintenance window. Then confirm that interfaces, neighbors and routes came back, and roll back to the old image if they didn't."
- R1 (round 1): «boots→boot2» step 5 relabels "5 Set boot image, reload in the window" (SME MUST 4: Lab 25 step 6 expects the boot-image step; fix-a A13).
- SHOW: «Reload» "5 Reload in the maintenance window" with a `moon` chip (CC3); «confirm» "6 Confirm interfaces,
  neighbors, routes" (phone, v2 phone M23: "6 Confirm links, neighbors, routes", 34 characters, so the word "neighbors" the
  narration says stays); «roll» "7 Roll back if not" with a curved back-arrow from 7 to 3 drawn on the RIGHT of the
  step texts (x ≈ 640 desktop, 500 phone; motion CHECK: at the badges' left it would run inside the edge margin).

b3 SAY: "And it's staged: a few devices first, then the rest, once those look healthy. Say tonight's upgrade goes to ten routers first. One doesn't get its routes back, so it rolls back to the old image, and the other two hundred ninety wait until you know why."
- R1 (round 1): «ten→ten3» the fleet strip's first ten cells run the steps; «routes→routes3» one of them turns amber; «rolls→rolls3» it rolls back (a back-arrow, neutral); «ninety→ninety3» the other 290 cells wait (dim, "waiting"); «why→why3» a "?" over the amber cell (teacher MUST 9: a concrete staged case; fix-a A2). The staged sweep of the whole fleet is gone.
- SHOW: «staged» the fleet strip's first five cells run the steps (fill + ✓); «rest» the rest outline (they wait);
  «healthy» the ten glow.

b4 SAY: "In Lab twenty-five, you'll write these steps as a runbook, a step-by-step plan, for Brightwater's three routers."
- SHOW: (round 1: split from b3) «twenty-five→lab4» (v2, teacher S6: Lab 25 step 6 is pointed to where its idea is taught; the
  fleet strip owns the lower band, so no LabStrip) a top-lane chip "Lab 25 · write the upgrade runbook" (34 characters ≈
  343 units; desktop start-anchored (40, 46), the top lane's left half; phone the top lane for 2.5 s while the dots
  fade); «steps→steps4» the StepList's seven steps pulse top to bottom (0.1 s apart); «routers» three strip cells glow,
  labelled "HQ", "North", "South" for 1.5 s (19 units; v3, motion N12: desktop ABOVE the three cells at y 432, since
  the strip ends at y 500 and labels under it would pass 516; the StepList ends at 420; phone under the strip, y 545).

b5 SAY: "Feature four: dynamic inventories. Remember, the inventory is the list of devices a playbook acts on. A static inventory is a file someone keeps by hand, and it goes stale."
- SHOW: «four» slot 4 types "Dynamic inventories" (slot 3 gets its ✓ now); «inventory» the StepList clears; an inventory
  card (desktop x 60–380, y 120–360; phone x 24–260, y 110–360, v3 phone N4: under the tracker pill) lists "HQ · North · South · …"; «static» its title
  "static (by hand)"; «stale» one entry greys and is struck (a retired router still listed), and a new router glyph
  outside the card has no entry.

b6 SAY: "A dynamic inventory is built at the moment the automation runs, by asking a source of truth: a cloud provider's API, an IP address management system, an SDN controller, or an asset database. So when cloud autoscaling, the cloud growing by itself when it's busy, adds three web servers overnight, tonight's playbook includes them, and retired devices just disappear."
- R1 (round 1): «autoscaling→auto6» a tag "autoscaling = the cloud grows itself" (beginner NICE: quiz Q28 uses the word; it also fills the ~6 s before «servers»).
- SHOW: «dynamic» a second card titled "dynamic (built at run time)" (desktop x 420–660; phone x 280–516 with the title
  on two lines, "dynamic" / "(built at run time)", phone M23); «moment» a
  clock chip "at run time"; source chips type around it on their words: «cloud» "cloud API", «address» "IPAM",
  «controller» "SDN controller", «database» "asset database", each with an arrow into the card; «servers» three server
  rows appear in the dynamic card (`pop` ×3); «disappear» the retired entry is simply absent (the static card's struck
  line pulses beside it).

b7 SAY: "One catch: mistakes scale too. A typo in a playbook reaches three hundred routers as fast as a correct change does. That's why infrastructure as code files are tested, reviewed by a second person, and kept under source control, which is next."
- SHOW: «mistakes→mist7» the cards fade; a playbook line with an amber typo; «hundred» the 300-cell fleet returns small
  (desktop x 60–520, y 220–440; phone y 180–440) and floods amber left to right (≤ 1.2 s); «correct» a correct line ✓
  floods the same cells as fast; «why» the flood stops; «tested» a chip "tested"; «reviewed» "reviewed"; «source»
  "source control →" (all three desktop x 560–900 stacked; phone the lower band in a row); «next» slot 4 gets its ✓.

b8 PIN exam SAY: "On the exam, the four automation features are playbooks, templates and reusable tasks; configuration drift and compliance; upgrades; and dynamic inventories."
- SHOW: the exam card (pin `at: 'top'`); the tracker (phone: the four pills as one list in the card's place under the
  scrim) stays visible.
- Motion: one step per cue; the staged sweep; the two inventory cards; the amber flood. Longest quiet ≤ 11 words.
- Phone: StepList y 110–430 (step texts ≤ 34 characters: step 6 is "6 Confirm links, neighbors, routes" on phones), the
  fleet strip y 450–520, inventory cards side by side y 110–360, source chips under them.

### 15 · git — Source control (`git-graph`, new; CommitGraph, DiffCard, FeatureTracker)
Set from frame 1: CommitGraph (scene-only, np-1-8b): a horizontal "main" line (desktop x 80–880, y 300; phone x
40–500, y 260) with three commit dots, no labels; the FeatureTracker (v2 decision 11: desktop the top-right line, four
dots; phone top-lane dots). Card lane: desktop above the line y 96–250, x 470–920 (v2, motion S15: wide enough for "+
banner motd #Authorized use only#", 35 characters ≈ 400 at mono 19); phone below it y 300–460.

b0 SAY: "If the configuration lives in files, those files need the same care that programmers give their code. That's source control, and Git is by far the most common system. Careful with one name: some people call the whole thing version control, but on the exam, version control is just the first of source control's four features."
- SHOW: «files» three file glyphs drop onto the commit dots; «care» the line glows; «source» a tag "source control"
  (desktop start-anchored (40, 46); phone the top lane for 2.5 s); «Git» a chip "Git" beside it; «Careful» (v2, teacher
  S3 + SME NICE: the system and its first feature share a name, so the trap is named) an amber chip outline opens
  (desktop start-anchored (40, 84); phone the top lane for 2.5 s, replacing the tag); «version» it types "version control
  ="; «four» the tracker's four empty dots draw with the pill "4 features"; «features→feature0» the amber chip completes
  "also feature 1" and the first dot is labelled "version control" (round 1, beginner SHOULD: the naming sentence
  reworded; fix-b B7).

b1 SAY: "First, version control. Every commit is a saved snapshot of the files, with who changed them, when, and a message saying why. The lines that changed between two commits are called the diff."
- R1 (round 1): the diff is now spoken LAST ("The lines that changed between two commits are called the diff"; SME: a commit stores a snapshot, the diff is computed between commits), so the commit card types author / time / message first and the DiffCard last (fix-b B7).
- SHOW: «version» slot 1 types "Version control" (the amber chip fades); «commit» a fourth dot pops on main (`pop`) and
  a commit card opens above it (desktop x 470–920, y 96–250; phone x 24–516, y 300–460); «diff» the card's DiffCard (np-1-4 LogLines, mono
  19) shows two lines: "  hostname HQ" (context, plain) and "+ banner motd #Authorized use only#" (added: a "+" and a
  soft NET-tint fill; never red or green: added ≠ success, and red is for faults); «who» "author: you"; «when» "Tue
  14:05"; «why» "message: add login banner".

b2 SAY: "So you can compare any two versions, or go back to any earlier one. If Friday's change broke something, you see exactly what it was, and undo it in one step."
- SHOW: «compare» the commit card closes (motion S8) and two dots ring together with a small "≠ 3 lines" chip between
  them; «back» an arrow curves back to the
  first dot; «Friday's» a dot labelled "Fri" turns red (a fault: "broke something"); «exactly» its diff opens (one line
  outlined red); «undo» a new dot "revert" pops after it (✓) and the Fri dot's red fades.

b3 SAY: "Second, the central repository. The repository, or repo, is the project's full set of files and their history. A central copy on a server is the shared, authoritative one. Everyone pulls the latest work from it, pushes their changes to it, and the automation reads from it too. It's the single source of truth for what the network should look like."
- SHOW: «central» slot 2 types "Central repository"; «repository#2→repo» the main line lifts into a server icon "repo"
  (desktop centred (480, 160); phone (270, 140)) with the dots inside a box; «history» the dots inside glow; «server»
  the server icon draws; «pulls» an arrow down to a laptop (desktop (240, 330); phone (110, 330)) "pull"; «pushes» an
  arrow up from it "push"; «automation» a `gear` (desktop (720, 330); phone (430, 330)) with an arrow from the repo
  "reads"; «truth» a tag "single source of truth".

b4 SAY: "Third, branching. A branch is a separate line of changes that starts from the main version. You make and test your change on the branch, while main, what's running in production, stays untouched."
- SHOW: «branching» slot 3 types "Branching"; the laptop, the gear and their arrows fade (motion S8: they sat ON the main
  line at y 300) and the repo box returns to the line view; «branch» a second line splits up
  from main's last dot (desktop to y 200; phone to y 190) labelled "your branch"; «starts» the branch's root dot rings;
  «test» two dots pop on it with a small "test ✓"; «main#2→main4» the main line glows and gets the tag "main =
  production"; «untouched» a lock-free "no change" chip on main (neutral).

b5 SAY: "When it's ready, you open a merge request, also called a pull request. A teammate reviews the diff, automated tests run, and only then is the branch merged into main."
- SHOW: «merge» a "merge request" card at the branch's end; «reviews» a reviewer Person with ✓; «tests» a ✓ "tests";
  «merged» the branch line curves back down into main and a merge dot pops (`pop`).
- Motion: one dot, card or arrow per cue. Longest quiet ≤ 11 words.
- Phone: the line at y 260, cards in y 300–460, the repo view in b3 at the top half; the tracker as top-lane dots +
  pill.

### 16 · conflict — A VLAN at North (`git-conflict`, new; CommitGraph, DiffCard, DocCard, LabStrip)
`visual.enter: 'match'` (v2, motion M18 / S7): the first frame is git's last frame (the main line with every dot git
drew, the branch from git b4–b5 faded), so nothing is re-counted. Then the scene's own layout (v2, motion M18 + phone
M13: nothing sits in the card lane): **desktop** main line y 300 (x 80–880), the repo box faint at its left end (110,
300), the laptop at (110, 420); the card lane x 470–850, y 96–250 (DiffCard, merge request, conflict card, history card
and Lab 25's chips in turn); North's SiteBox mini at (900, 160), name under it; "your branch" rises from main's dot at
x 200 to y 220 and runs to x 440 (its label start-anchored at (200, 202), ending x ≈ 434, left of the card lane); Sam's
branch runs below main at y 380, x 200–440. **Phone:** main line y 230 (repo box (60, 230)), the laptop at (60, 140)
above the repo box (v3, phone N27: git's (110, 330) is in this scene's card lane), your branch y 170 (label above it,
baseline 152, centred at x 260), North's mini at (470, 110), Sam's branch y 290, x 60–300 (v3, phone N11), the card
lane y 330–490, the conflict card (b4) y 500–610, the LabStrip (b9) y 576. The FeatureTracker: slots 1–3 ✓, slot 4 empty (desktop the
top-right line; phone the dots).

b0 SAY: "Let's add a VLAN at North the proper way. You pull the latest version from the central server, then create a branch called add north imaging VLAN."
- SHOW: «VLAN» North's SiteBox mini draws; «pull» an arrow repo → laptop "pull"; «branch» your branch splits from main,
  labelled "add-north-imaging-vlan" (22 characters at 19 ≈ 234 units, both layouts).

b1 SAY: "You edit North's variables file to add VLAN forty, named Imaging, and commit with a message: add imaging VLAN forty at North, for the new X-ray room."
- SHOW: «edit» a DiffCard opens in the card lane "north_vars.yml"; «forty» (v2, SME M4: "three lines added" must be
  three visible lines) three added lines type (≤ 1.2 s, mono 19, ≤ 18 characters each, NET tint, never green): "+ -
  vlan: 40" / "+   name: Imaging" / "+   room: 4" (v3, beginner NEW-1); «commit» a dot pops on your branch; «message» the message types "Add
  imaging VLAN 40 at North for the new X-ray room" (52 characters ≈ 553 units: two lines on both layouts, under the
  diff lines); «room» North's mini pulses.

b2 SAY: "You push the branch and open a merge request. Dana reviews the diff: three lines added, nothing removed."
- SHOW: «push» an arrow up from the laptop "push"; «request» a "merge request" card replaces the DiffCard in the card
  lane (the diff's three lines shown in it); «Dana» a DanaBubble "Reviewing…" (desktop at the card's left, x ≈ 400;
  phone the top lane); «three» a diff summary chip "+3 −0" (mono 20) and the three added lines glow one by one (the
  count worked out on screen).

b3 SAY: "But an hour earlier, Sam, another tech on the team, merged a branch that also added VLAN forty, but named it X-ray. When you merge, Git sees that you both changed the same line, in different ways."
- SHOW: «earlier» Sam's branch draws below main (desktop y 380; phone y 290); «Sam» (v2, beginner S11: Sam introduced
  as a teammate) its label "Sam · another tech"; «merged» Sam's branch merges into main first (a dot on main);
  «named» Sam's diff chip, the same three lines but one (v3, beginner NEW-1 + SME N1): "+ - vlan: 40" / "+   name:
  X-ray" / "+   room: 4" (mono 19, ≤ 15 characters; desktop under his branch, start-anchored (200, 404 / 428 / 452);
  phone start-anchored at the branch's right end, (316, 266 / 290 / 314), x 316–487, between main (230) and the card
  lane (330), phone N11); «merge» your branch's arrow starts down toward main; «same» your "name: Imaging" line (in the
  card) and Sam's "name: X-ray" line slide together and both get amber outlines; their "vlan: 40" and "room: 4" lines
  stay plain (they match on both sides, so only the differing line conflicts, as real Git reports it).

b4 SAY: "It doesn't guess, and it doesn't silently overwrite either. It reports a merge conflict, shows both versions side by side, and a person decides. That's the fourth feature: conflict identification."
- SHOW: «guess» a "?" chip is crossed (neutral); «overwrite» an overwrite arrow (Sam's line → yours) is crossed
  (neutral); «conflict» a conflict card replaces the merge-request card in the card lane (desktop x 470–850, y 96–250;
  phone y 500–610, under Sam's branch, v2 motion M18 + phone M13: no longer drawn on Sam's branch) with two columns
  "yours: name: Imaging" | "main: name: X-ray" in amber; «decides» a Person stands between them; «identification» slot
  4 types "Conflict identification" ✓.

b5 SAY: "You and Sam agree on Imaging, fix the line, and the merge completes. The automation runs the playbook against North, and the history now shows who added VLAN forty, when, why, and who approved it."
- SHOW: «agree» "Imaging" gets a ✓ and "X-ray" dims; «fix» the conflict card collapses into one line "name: Imaging";
  «completes» the merge dot pops on main (`pop`) and Sam's diff chip fades (v3: it would sit under b9's LabStrip); «runs» a `gear` sends an arrow to North's mini (✓); «history» a
  history card (the card lane; phone y 330–490, the conflict card gone) types four lines on their words: «who» "who:
  you", «when» "when: Tue", «why» "why: X-ray room", «approved» "approved: Dana".

b6 SAY: "And if two people change different parts of a file, Git combines them by itself. A conflict appears only when the same lines, or lines right next to each other, change in different ways."
- SHOW: «different» the history card fades; two diff hunks in different places of one file (the card lane) merge
  cleanly (✓, no amber); «itself» an "auto-merged" chip; «same→same6» the earlier amber pair flashes once as the
  contrast; «next» (v2, SME S4: adjacent lines conflict too, as page 8 says) two hunks one line apart slide together and
  flash amber.

b7 SAY: "Picture a shared document with version history and suggested edits. The history is version control. The shared folder is the central repository. A suggestion waiting for approval is a branch with a merge request. Two people rewriting the same sentence is a conflict."
- SHOW: «document» the graph dims to 10%; the DocCard (scene-only: a document page with a history panel and its own two
  cursors, I-beams with a name tag; desktop x 80–600, y 96–440; phone x 24–516, y 96–420) draws; mapping chips (desktop
  right column x 640–920; phone the lower band, a rolling list of the last two) type on their words: «history→hist7» the
  history panel lights + chip "history = version control"; «folder» a folder glyph (Glyph `folder`) + "shared folder =
  central repo"; «suggestion» a suggestion bubble (StoryGlyph `speech`, v2 motion S2) + "suggestion = branch +" / "merge
  request" (two lines, motion S15: one line was ≈ 350 in a 280-wide column); «merge→mr7» the bubble gets a ✓ button;
  «Two→two7» the two cursors appear; «sentence» both cursors on one sentence (amber) + "same sentence = conflict".

b8 SAY: "Where it breaks: a shared document merges everyone's typing live. Git branches are separate copies, combined only when someone merges them, and conflicts appear only at that moment."
- SHOW: «breaks» an amber "≠"; «live» the doc's two cursors type at once (live); «separate» the doc splits into two
  copies side by side; «merges#2→merges8» they join into one; «conflicts» a conflict marker sparks at the join; «moment»
  the conflict card flashes at the join.

b9 SAY: "You'll practice these habits by hand in Lab twenty-five, after next class: one central store for every router's configuration, versions kept side by side, and a change log that reads like a commit message."
- SHOW: «twenty-five» the DocCard and its chips fade (phone S26) and the graph returns to full; a LabStrip in the band
  (v2, motion M3 + phone M12: desktop y 452, x 40–920, "Lab 25 · the golden config", sub "after class 2 · saves
  brightwater-1-8-golden.pkt" typing 0.6 s later; phone y 576, `{ d, p }` title "Lab 25 · golden config, after class 2"
  and sub "saves brightwater-1-8-golden.pkt"); «store» a server glyph "ConfigServer 192.168.50.10" (the card lane);
  «versions» two file chips "hq-v1.cfg" / "hq-v2.cfg" under it; «log» a chip "change log = commit message".

b10 PIN exam SAY: "On the exam, source control's four features are version control, the central repository, branching, and conflict identification."
- SHOW: the exam card (pin `at: 'top'`); the tracker line stays.
- Motion: one dot, card or chip per cue. Longest quiet ≤ 11 words.
- Phone: main line y 230, your branch y 170, Sam's y 290, cards in y 330–490 (the conflict card y 500–610), one at a
  time; the doc in b7–b8 full width with the mapping chips in the lower band; the LabStrip y 576.

### 17 · old-wan — The old branch WAN (`wan-hairpin`, new; ClinicWan `wan`)
Set from frame 1: the three SiteBoxes of ClinicWan `wan` at 35% (no links, no cloud). A half-time strip (the 1.7
convention): desktop a thin progress bar at the top lane's left (x 40–300, y 40) filling to 50%; phone the top lane.

b0 SAY: "We're a little past halfway through today's class, and that's a good place to take a breath. So far, software has been running the devices. Now it runs the links between sites."
- SHOW: «halfway» the half-time bar fills to just past half (57%, `pop`); «breath» it settles; «devices» three small
  chips "SDN ✓", "IaC ✓", "Git ✓" line up under the bar (desktop (60–300, 74); phone the top lane replaces the bar) and
  fade; «links» the three sites to full.

b1 SAY: "Here's the old way. Companies linked branches to headquarters with MPLS circuits, multiprotocol label switching: the carrier carries your traffic across its own private network, kept apart from the internet. Performance is guaranteed, and the monthly bill matches."
- SHOW: «old» a chip "the old way" (desktop start-anchored (40, 96) under the half-time bar; phone the top lane);
  «MPLS» the HQ–North and HQ–South `mpls` links draw (thick, each labelled "MPLS" at 65% along it from HQ, v2 motion
  S14: desktop HQ–South's label ≈ (662, 318), clear of old-wan b3's dashed North → cloud line); «multiprotocol» (v2, SME
  S10: MPLS is on CompTIA's acronym list) a one-time sub "Multiprotocol Label Switching" (19 / 600; desktop under the HQ–North
  label; phone, v3 phone N7, in the lower band at (270, 580), where it can't run off the left edge), fading on "carrier"; «carrier» a soft band along both links (two wide strokes under them, motion CHECK) with
  its label "carrier's private network" (19 / 700) at the HQ–North link's 60% point (desktop ≈ (312, 304); phone, v3 phone N7, centred (270, 400)
  inside the V, where the links are at x ≈ 118 / 422 and the MPLS labels at y 328); «private» the band's label glows; «internet» the internet cloud draws apart from it (desktop
  (820, 140); phone (450, 220): ClinicWan `cloudAt`, its only off-slot position); «guaranteed» a ✓ chip "guaranteed";
  «bill» three coin glyphs (StoryGlyph `coin`) stack beside HQ (desktop left of the house at (420, 130); phone (200,
  150)).

b2 SAY: "The design was usually hub and spoke, from chapter one point six. Every branch connected to the data center at HQ, and all branch traffic went there first, even internet traffic, which passed through HQ's firewall on the way out."
- SHOW: «hub» the two links pulse spoke by spoke; «branch» North's spoke glows; «data» a rack glyph (np-1-2 Glyph
  `rack`) inside HQ; «first» a Pkt from North travels to HQ; «internet→inet2» a link HQ → internet cloud draws (v3, motion N2: desktop it leaves the house's
  lower-right corner (509, 150), so it passes under "HQ", not through it);
  «firewall» a firewall (np-1-6 Dev `firewall`, s 0.7) ON that link (v2, motion M1: the `fwLink` point, desktop (620,
  146) (v3), phone (360, 170); v1's `fw` slot sat 40 units above the line, off the path the hairpin packet travels).

b3 SAY: "That worked while every application lived at HQ. Now most live in the cloud: email, the practice-management system, video calls. So a branch's cloud traffic goes to HQ, then out to the internet."
- SHOW: «worked» the rack pulses; «cloud» a bracket opens beside the internet cloud and three app chips stack in it on
  their words (v2, motion S14 + phone M17: three lines can't fit inside a 128 × 66 cloud): «email» "email",
  «practice-management» "practice mgmt", «video» "video calls" (v3, motion N2: desktop centred x 820, y 196 / 222 / 248,
  UNDER the cloud, off the HQ → cloud link and its firewall; phone end-anchored at x 506, y 278 / 304 / 330, under it); «HQ#2→hq3» a Pkt from North runs North → HQ;
  «internet→inet3» → firewall → cloud.

b4 SAY: "It's the hairpin idea from chapter one point six, on a bigger scale, and it has a name: backhauling. It costs extra delay, and expensive MPLS bandwidth spent on traffic that never needed to go there."
- SHOW: (round 1: split from b3; SME: name backhauling, Ready Check Q3 uses it) «hairpin» the whole path turns amber (the
  hairpin); «name→name4» a tag "backhauling" outlines (desktop under the cloud; phone the lower band); «backhauling→backhaul4»
  it types; «delay» a chip "+ delay";
  «expensive» a coin pulses on the North–HQ MPLS link; «never» a dashed direct line North → cloud appears (what it could
  have been).

b5 SAY: "Meanwhile, ordinary business broadband and 5G have become fast and cheap, but they come with no guarantees. So how do you use cheap links and still keep the calls clear?"
- SHOW: «broadband» (v3, motion N2 + phone N7) b3's three app chips and (phone) b1's carrier label fade, since the new
  lines would cross them; North and South each get a `bb` line to the internet cloud, and HQ's existing internet link
  pulses instead of a second, identical HQ → cloud line; «5G» a tower beside each site (`towers`); «cheap»
  a "cheap" chip; «guarantees» a "?" on each new line; «calls» a deskphone glyph (Glyph `deskphone`) at North with a
  "?".
- Motion: one link or chip per cue; the hairpin Pkt run. Longest quiet ≤ 11 words.
- Phone: HQ (270, 120) with its name left of the house, North (100, 440), South (440, 440), the cloud apart at (450, 220)
  in this scene only (no edges yet; sd-wan slides it to its slot on its first cue), the firewall on the HQ → cloud link
  at (360, 170); the app chips under the cloud; other chips in the lower band y 560–640.

### 18 · sd-wan — SD-WAN (`sd-wan-overlay`, new; ClinicWan, WrapBar, FeatureTracker)
`visual.enter: 'match'` (v2, decision 10, motion M1 #3). Set from frame 1: ClinicWan `wan` EXACTLY as old-wan ended
(sites, MPLS links at 40%, broadband + towers, the cloud still apart at desktop (820, 140) / phone (450, 220)), no
edges; the cloud slides to its slot (480, 300) / (270, 290) on b0 «wide» (0.8 s, after the match fade; the broadband and
5G lines follow its live position), the only map move in the chapter. The FeatureTracker in its one home (v2 decision
11: desktop the top-right line; phone the dots); the left half of the top lane holds the "SD-WAN" tag. The orchestrator
(v2, motion M16) is a PANEL, not a 40-unit glyph: a card titled "orchestrator" with the `dashboard` StoryGlyph (CC3) in
its title bar, desktop x 620–860, y 84–184 (three mono-19 rows fit), phone x 380–516, y 112–172 (title + one line).

b0 SAY: "SD-WAN, software-defined wide area networking, applies SDN's ideas to the links between sites. Each site gets an SD-WAN edge device."
- SHOW: «SD-WAN» a tag "SD-WAN" (desktop start-anchored (40, 46); phone the top lane for 2.5 s); «wide» the cloud slides
  to its slot (Set), and old-wan's HQ → cloud link and its firewall fade as it moves (v3, motion N2: they are the old
  design; HQ's broadband line is recomputed from the cloud's live position); «ideas» a tiny controller glyph beside the tag; «edge» the three edges pop at their slots (`pop`
  ×3).

b1 SAY: "The edges build encrypted tunnels to each other, IPsec from chapter one point four, over whatever links each site has. Together the tunnels form an overlay: a virtual network running on top of the real links."
- SHOW: «tunnels» three `tunnels` (np-1-3 Tube) draw edge to edge through the cloud's rim (`whoosh`); «IPsec» a WrapBar
  (desktop x 600–920, y 120–166, blocks "IPsec · encrypted" (dashed, LockBadge) + "voice packet"; phone horizontal in the free band, x 90–450,
  y 560–606 (v3, phone N15: the vertical bar covered HQ's tower and touched HQ's edge)) wraps a voice packet (`wrap` 0 → 1); «whatever» the broadband and 5G lines pulse under the tubes;
  «Together» the tubes glow as one; «overlay» a tag "overlay" on the tubes; «real» the broadband and 5G lines under the
  tubes glow once.

b2 SAY: "A central orchestrator, usually a cloud dashboard, holds the policies and the configuration for every edge. The exam lists four features. They're the same shared list as SDN's, so two will sound familiar. Let's take them one at a time."
- R1 (round 1): «shared→shared2» a small chip "same list as SDN · 2 met" beside the four dots (fix-b NICE).
- SHOW: «central» (v2, motion M16: the bar sat under the panel and its lines) the WrapBar fades; «orchestrator» the
  orchestrator panel draws (Set) with ONE thin line to HQ's edge and a short tag "→ all edges" beside the panel (v3,
  motion N16: a line to North's edge crossed HQ's tower); «policies» three dashes inside the panel (phone:
  "3 policies"); «four» the tracker's four dots draw with the pill "4 features"; «time» the dots pulse once.

b3 SAY: "Transport agnostic. The overlay doesn't care what the links underneath are: MPLS, cable broadband, fiber, 4G or 5G, or satellite all work, and an edge can use several at once. Careful: transport here means the WAN link, not TCP and UDP. Agnostic means it doesn't depend on any one kind."
- SHOW: «agnostic» slot 1 types "Transport agnostic" and (v2, motion M16: a ring of radius 70 around North's edge landed
  on North's SiteBox and tower) a callout bubble opens with a leader to North's edge: desktop a circle r 80 at (110,
  200), phone r 66 at (130, 230), with a copy of the edge icon at its centre; link-type glyphs pop on its rim on their
  words: «MPLS» an "MPLS" chip, «cable» Glyph `coax`, «fiber» Glyph `fiber`, «5G» Glyph `tower`, «satellite» Glyph
  `dish`; «several» three of them connect to the centre edge at once; «Careful» an amber chip "≠ TCP / UDP" (desktop
  end-anchored (920, 222), the right strip under the panel; phone the lower band (270, 600)); «TCP» the chip's "TCP /
  UDP" pulses; «depend» the glyphs pulse together. The bubble fades on b4's "aware".

b4 SAY: "Application aware. The edge recognizes which application each flow belongs to, and keeps measuring every path's latency, jitter, which is how much the delay varies, and packet loss, the QoS terms from chapter one point two. Policies then say which application gets which path."
- SHOW: «aware» slot 2 types "Application aware"; «recognizes» three flows leave North's edge with glyphs (deskphone,
  StoryGlyph `xray`, a cloud-app chip); «latency» a MeterChip (scene-only: a 3-row meter "latency · jitter · loss" with
  small values) on North's broadband line; «jitter» its jitter row glows; «varies» (v2, teacher S4: jitter is taught in
  the 1.2 chapter but never in a video) the row's sub "delay varies" types (desktop only; phone the one-line chip reads
  "jitter = delay varies" for 2 s); «loss» its loss row glows; «Policies→pol4» three policy rows type in the
  orchestrator panel (phone: the panel's "3 policies" pulses).

b5 SAY: "Zero-touch provisioning. A new edge is shipped to the site, someone with no network training plugs it in, and it contacts the vendor's cloud, proves its identity with its serial number and a built-in certificate, finds its orchestrator, and downloads its configuration. No engineer travels."
- SHOW: «Zero-touch» slot 3 types "Zero-touch provisioning"; «shipped» a KIT Parcel slides to South's edge slot (South's
  edge hides for this beat); «plugs» a power bolt (StoryGlyph `power`, motion S2: no plug kind exists) flashes on it;
  «contacts» an arrow from the box to a small "vendor cloud" (desktop (880, 300); phone (466, 300), inside the margin); «identity» a badge "serial + certificate" on the arrow; «orchestrator→orch5» the arrow
  continues to the dashboard; «downloads» a config file drops from the dashboard into the box, which becomes South's
  edge (✓); «travels» an engineer's car (StoryGlyph `car`) at the frame's edge is crossed (neutral).

b6 SAY: "And central policy management, the same feature as in SDN: policies are defined once in the orchestrator, like voice gets the best path everywhere, and pushed to every edge. So three hundred sites follow the same rules, and a change takes minutes."
- SHOW: «central» slot 4 types "Central policy management"; «SDN» a callback chip "as in SDN" (desktop start-anchored
  (40, 84) under the tag; phone the top lane); «once» the orchestrator panel's row 1 retypes "voice → best path"; «pushed» three rule chips run to the edges (`whoosh`); «hundred» a "× 300" badge on
  the dashboard; «minutes» a clock chip "minutes".

b7 SAY: "Here's how I remember the four: any link, knows the app, plugs itself in, one rulebook."
- SHOW: «remember» (v2, motion M2: the full list is drawn where the narration lists it) the map dims to 20% and the
  tracker's opaque card opens (`layout: 'card'`, desktop x 200–760, y 150–390; phone the lower band y 440–640) listing
  the four slots, each aid typing beside its slot (19 / 600): «link» "any link", «app» "knows the app", «plugs→plug7»
  "plugs itself in", «rulebook» "one rulebook" (`pop` each).

- Motion: one mover per beat (edges, tubes + wrap, dashboard, link glyphs, flows + meter, the box, the rules, the aids).
  Longest quiet ≤ 11 words.
- Phone: map as ClinicWan `wan` phone (HQ's name left of its house); the WrapBar horizontal in the free band (x 90–450,
  y 560–606, b1 only); the tracker's slot pill REPLACES the dots in the top lane for its 2.5 s (the dots fade out and
  back, as for any top-lane chip; v3, motion N5: under the dots at (270, 86) it covered HQ's roof and flag at (270,
  120)); the link-type bubble r 66 at (130, 230) (glyphs 26 units); the orchestrator panel x 380–516, y 112–172; the
  meter as a one-line chip "latency · jitter · loss" in the lower band; b7's card in the lower band.

### 19 · tuesday — Tuesday at North (`sd-wan-tuesday`, new; ClinicWan, PolicyCard rows, MeterChip)
Set from frame 1: ClinicWan `wan` with edges, broadband, towers and tunnels at full; MPLS gone (the scene is the new
design); the orchestrator panel as sd-wan left it. **No map shift (v2 decision 10, motion M1 #2):** the PolicyCard
("Orchestrator policies", mono 19) goes in the desktop right strip **x 590–920, y 84–300** (clear of HQ ≤ 509, HQ's
tower x 528–568, South's tower top ≈ 312 and the cloud ≤ 544; it replaces the orchestrator panel there, which shrinks
to its title chip "orchestrator" at (740, 72)), rows wrapped to ≤ 22 characters a line, 8 lines at a 22 pitch under a
24-unit title: "Calls: lowest jitter" / "move: jitter > 30 ms" / "or loss > 1%" · "X-ray uploads:" / "either link," /
"cheapest first" · "Practice app:" / "local breakout". Phone: the lower band y 520–640, one row at a time as `{ d, p }`
texts (phone S21: a row the narration is about is brought back into the band on its cue). **North close-up (v2, motion
S11: six scenes in a row share the triangle map, so the incident gets its own look; desktop only):** on b2 «Tuesday»
the map dims to 50% and an opaque inset card opens over North's corner, x 40–440, y 250–512: North's edge large at
(90, 380), two thick lanes running right to a "→ internet" stub at x 420, broadband (y 340, labelled) and 5G (y 440,
labelled, with the tower glyph), the MeterChip full size at the inset's top (x 60–420, y 262–300: "latency · jitter ·
loss"); the calls and X-ray flows ride these lanes in b3–b5; the inset closes on b6 «fourth». Phone (phone S21): no
inset; the MeterChip is one line "jitter · loss 4%" start-anchored at (24, 300) (PoP-N's slot, unused here), the loss
pill is dropped (the meter carries the red value), and the call and X-ray glyphs sit at ⅓ and ⅔ along North's
broadband line.

b0 SAY: "Now Brightwater on SD-WAN. Each clinic, HQ, North and South, gets an edge with two links: cable broadband, and a 5G backup. The orchestrator holds three policies."
- SHOW: «Brightwater» the sites' names pulse; «edge» the edges pulse; «broadband» the `bb` lines glow; «5G» the tower
  lines glow; «three» the PolicyCard draws with three empty rows.

b1 SAY: "Phone calls take the path with the lowest jitter, and move if jitter goes over thirty milliseconds or loss goes over one percent. X-ray uploads take either link, cheapest first. And the practice-management cloud app goes straight out to the internet at each clinic, which is called local breakout, or direct internet access."
- SHOW: «Phone» row 1 types "Calls:" / «lowest» it completes "Calls: lowest jitter" / «thirty» "move: jitter > 30 ms" / «percent» "or loss > 1%"
  (phone: "Calls: lowest jitter" / "move if > 30 ms or > 1% loss"); «X-ray» row 2 "X-ray uploads:" / «cheapest» "either
  link," / "cheapest first"; «practice-management» row 3 "Practice app:"; «straight» a Pkt runs North's edge → cloud
  directly with a ✓; «breakout» row 3 ends "local breakout" and the Pkt's path gets the tag "local breakout"; «direct»
  (v2, SME NICE: the chapter's other name, a common exam phrasing) the tag adds a second line "= direct internet
  access".

b2 SAY: "Tuesday, ten o'clock. North's broadband starts losing four percent of its packets. The edge's measurements show it within seconds."
- SHOW: «Tuesday» a clock chip "Tue 10:00" (desktop start-anchored (40, 48), the top lane's left end; phone the top
  lane) and (desktop) the North close-up opens (Set); «four» a red loss pill "loss 4%" on the broadband lane (desktop
  inset; phone: no pill, the meter carries it) (a fault; `buzz`); «measurements» the MeterChip (desktop the inset's
  top; phone the one-line chip at (24, 300)), its loss row red "loss 4%"; «seconds» it pulses.

b3 SAY: "Your turn. Policy says calls move when loss goes over one percent. Which traffic moves to the 5G link: the calls, the X-ray uploads, or both?"
- SHOW: «turn» a "your turn" pill (desktop end-anchored (920, 48); phone (270, 46) replacing the clock chip for 2.5 s);
  «Policy» row 1 glows (phone: row 1 returns to the band); «percent→pct3» its "> 1%" outlines; «5G→fiveg3» the 5G lane
  pulses; «calls#2→calls3» a call flow (deskphone glyph) sits on the broadband lane (phone: ⅓ along North's line);
  «uploads» an X-ray flow (StoryGlyph `xray`) beside it (phone: ⅔ along); «both» a "?" between them.
- predict: `{ id: 'which-moves', q: 'North’s broadband is losing 4% of its packets. Which traffic moves to 5G?',
  options: ['The calls', 'The X-ray uploads', 'Both'], answer: 0, reveal: 'Only the calls: the uploads use TCP, which
  resends what was lost.' }`.

b4 SAY: "Only the calls. Moving everything is tempting, but it isn't needed. The calls move to 5G automatically, and staff notice nothing. The X-ray uploads stay on broadband: TCP resends the lost pieces, so the upload still finishes, just slower. A live call can't wait for resends, so it moves. If you checked each policy row against the problem, that's the right method, and it's application aware in action."
- R1 (round 1): «move→move4» the call flow's glide to 5G starts here (the pill stays highlighted from «calls→c4»); the row praise now names the method (teacher MUST 3).
- SHOW: «calls→c4» the call flow glides from the broadband lane to the 5G lane (1 s, ✓); «nothing» a ✓ chip "staff
  notice nothing"; «uploads→up4» the X-ray flow stays; «resends» two lost pieces loop back and resend along the
  broadband lane; «slower» (v2, SME S1: 4% loss is severe for TCP, so not "a little"; alignment item 12) the flow's speed
  drops; «live» the call flow pulses on 5G; «moves→mv4» it glides a little further along 5G; «row→row» praise: rows 1
  and 2 glow in turn (phone: row 1 then row 2 in the band, 1 s each) and a small burst (`chime`).

b5 SAY: "Ten forty: the provider fixes the cable line, the measurements recover, and the calls move back."
- SHOW: «forty» the clock chip "10:40"; «fixes» the loss pill (desktop) turns neutral and fades; «recover» the meter's
  loss row ✓; «back» the call flow glides back to broadband.

b6 SAY: "Next month, a fourth clinic opens. The edge is shipped, the receptionist plugs it in, and zero-touch provisioning brings it online with the same three policies."
- SHOW: «fourth» the clock chip fades, the desktop inset closes (the map returns to full) and the `X` site draws as a
  dashed ghost (desktop (480, 470) under the cloud, its name under it; phone (270, 590) with "new clinic"
  start-anchored at (300, 596), v2 phone M8: v1's (270, 600) put the name below y 640) labelled "new clinic"; phone: the
  PolicyCard collapses into a top-lane chip "Orchestrator · 3 policies"; «shipped» a Parcel slides to it; «plugs» a power
  bolt (StoryGlyph `power`); «zero-touch» the ghost turns solid with its edge and tunnels to the others (`whoosh`);
  «same» three rule chips copy from the PolicyCard (phone: the top-lane chip) to it.

b7 SAY: "And that's the answer to the old hairpin. Cloud traffic leaves each clinic directly, which is local breakout, chosen by the edge because it's application aware. Cheap links carry the load, and the orchestrator keeps every site on one set of rules."
- R1 (round 1): «breakout→breakout7» each site's direct Pkt gets the label "local breakout"; «aware→aware7» the "application aware" tracker slot pulses (SME MUST 2 + Ready Check Q3; fix-b B9).
- SHOW: «hairpin» the old amber hairpin (North → HQ → cloud) ghosts in and is crossed (neutral); «directly» each site's
  local-breakout Pkt runs straight to the cloud (✓); «cheap» the broadband lines glow; «orchestrator→orch7» the
  "orchestrator" chip pulses; «rules» the PolicyCard pulses with four lines to four edges.

b8 SAY: "On the exam, listen for the phrase. Use broadband, LTE, which is 4G, and MPLS together: transport agnostic. Voice on the link with the lowest jitter: application aware. Cloud apps straight out at the branch: local breakout, also application aware. Plugged in and configures itself: zero-touch. One place for every site's rules: central policy."
- R1 (round 1): the phrase table gets a FIFTH row: «cloud→cloud8» "cloud apps straight out at the branch" / «breakout→breakout8» "→ local breakout (application aware)" (the card must be re-sized for five rows; fix-b B2).
- SHOW: the map dims to 10% (v2, motion S6: the table is never drawn over a 40% map with readable labels); a four-row
  phrase table on an opaque card (desktop x 140–820, y 120–420; phone x 24–516, y 120–560, each row two lines) types row
  by row on its words: «LTE» "broadband + LTE (4G) + MPLS" (v2, teacher S5 + beginner S4: LTE glossed) / «agnostic→ag8»
  "→ transport agnostic",
  «Voice» "voice on the lowest-jitter link" / «aware→aw8» "→ application aware", «configures» "plugged in, configures
  itself" / «zero-touch→zt8» "→ zero-touch", «place» "one place for every site's rules" / «policy→cp8» "→ central
  policy".
- Motion: the flows and meters carry b2–b5; one row per cue in b1 and b8. Longest quiet ≤ 11 words.
- Phone: map as `wan` phone (no inset), the PolicyCard one row at a time in the lower band (row 1 brought back on b3
  "Policy", rows 1 then 2 on b4's "row"), the clock / "your turn" chip in the top lane, the MeterChip one line at (24,
  300), the X site at (270, 590) in b6 with the card collapsed to a top-lane chip, the phrase table full frame in b8.

### 20 · zero-trust — Zero trust (`zero-trust`, new; Castle, CheckGate, FeatureTracker)
Set from frame 1 (v2, motion M5 + phone M7: v1's LanMap `full` put WebHost, an internet server, inside the castle, the
wall's bottom through the device names and the gate's firewall off the phone frame): **desktop** the clinic LAN as np-1-7
LanMap `mini` (R1, SW1, FrontDesk, ExamRoom, Records; `shift: [20, 40]` → ≈ x 64–404, y 136–312) at 40%; no wall yet.
Castle (scene-only: a rounded wall `Hull` with crenellations every 40 units) desktop wall x 40–440, y 90–360 with its
gate on the right side at (440, 230); the outside world x 470–660 (the cloud app at (560, 150), the home + laptop at
(560, 320), the decision point at (565, 235) in b8); the right column x 690–920 for the three weak-spot slots (y 110 /
160 / 210) and b4's blueprint (y 250–330); the bottom band y 400–512 for b5's context strip, replaced on b7 «authn» by
the two authentication / authorization cards. The FeatureTracker (from b4) in its one home (top-right line), the left
half of the top lane for b3's tag. **Phone:** LanMap `full` with `nodes: { cloud: { o: 0 }, WebHost: { o: 0 }, newPC: {
o: 0 } }` (it then spans y 172–394); the wall x 36–504, y 100–420 with its gate at the BOTTOM, (270, 420); the home
(house + Laptop) at (470, 500) and the cloud app at (80, 500), outside the wall below it; the weak-spot slots at y 560 /
590 / 620 (start-anchored at x 24, ≤ 22 characters); the decision box at (270, 142) (v3, motion N14 + phone
N14: inside the wall's top band, box y 120–164, clear of the wall's top edge at y 100 and of the LAN from y 172).

b0 SAY: "So far, software runs the devices and the links. The last two stops are about who gets to use them: security. The old model was a castle and a moat: a strong firewall at the edge, and everything inside treated as trusted. Being on the clinic LAN was, in effect, a pass to everything on it."
- R1 (round 1): «devices→devices0» the open's device icons glow; «links→links0» the WAN links glow; «who→who0» a Person glyph; «security→security0» a tag "security" (top lane) before the castle draws (teacher MUST 6; fix-b B10).
- SHOW: «castle» the wall draws around the LAN; «moat» a soft band outside it; «firewall» a firewall at the gate (np-1-6
  Dev `firewall`, s 0.7; phone at (270, 420), inside the frame); «inside» the LAN to full with a faint "trusted" tint;
  «LAN» the LAN's devices pulse; «pass» a pass badge on FrontDesk with arrows to every other device.

b1 SAY: "That model has three weak spots today. The inside isn't one place anymore: staff work from home, apps run in the cloud, and laptops move between networks."
- SHOW: «three» three numbered slots outline (desktop the right column y 110 / 160 / 210; phone y 560 / 590 / 620); «one»
  slot 1 types "inside ≠ one place"; «home» the house with a Laptop outside the wall (desktop (560, 320); phone (470,
  500)); «cloud» a cloud app outside the wall (desktop (560, 150); phone (80, 500)); «laptops» a Laptop slides out
  through the gate and back.

b2 SAY: "Attackers get inside: one phishing email or one stolen password puts them on the trusted side, and from there they move east-west, machine to machine inside the network, to everything else. And insiders make mistakes, and a trusted network gives a mistake a wide reach."
- SHOW: «Attackers» slot 2 types "attackers get in"; «phishing» an envelope (StoryGlyph `envelope`, CC3; red: the attack)
  passes the gate; «password» an opened padlock (StoryGlyph `padlock-open`, v2 motion S2: no key kind exists) passes with
  it; «trusted» a Person "attacker" stands inside by FrontDesk; «east-west» red dashed arrows run sideways to Records and
  ExamRoom (fault); «mistakes» slot 3 types "mistakes spread"; «reach» an amber circle grows around one device to cover
  the whole LAN.

b3 SAY: "Zero trust architecture removes automatic trust based on where you are on the network. Never trust, always verify. Every request to every resource is checked against policy, whether it comes from the internet or from the desk next to the server."
- SHOW: «removes» (v2, SME S8: zero trust removes implicit trust, not perimeter firewalls) the inside's "trusted" tint
  fades and the wall goes dashed but STAYS at 40%, its gate firewall still there; the attacker, the arrows and the amber
  circle fade (the scene moves on to the design); «Never» a tag "never trust, always verify" (desktop start-anchored
  (40, 46); phone the top lane); «request» a small gate (CheckGate mini: a gate glyph) appears in front of Records, R1
  and ExamRoom; «policy» each gate gets a tiny checklist; «internet» a request from the home laptop stops at Records'
  gate and is checked (✓); «desk» a request from FrontDesk also stops at Records' gate and is checked (✓).

b4 SAY: "It isn't a single product. It's a design approach, and the US standards body, NIST, publishes a reference for it. It's built from three ideas on the exam's list."
- SHOW: «product» a product box (KIT `Parcel`) crossed (neutral; desktop (805, 290); phone the top lane); «design» a
  blueprint card (scene-level: a rectangle with a faint grid; desktop the right column x 690–920, y 250–330; phone
  (270, 470) on the lower band) replaces the box; «NIST» a chip "NIST SP 800-207" on the blueprint; «three→three4» the
  weak-spot slots and the blueprint fade and the FeatureTracker's three dots draw (desktop the top-right line; phone the
  top-lane dots, the b3 tag having left).

b5 SAY: "First, policy-based authentication. Authentication proves who, or what, is asking. In zero trust, a policy decides how much proof is needed, from the context of each request: who the user is, usually with multifactor authentication, the device's health, the location, the time, and how risky the request looks."
- SHOW: «policy-based» slot 1 types "Policy-based authentication"; «proves» an ID card (Glyph `cardreader`, motion S2) at
  the home laptop; «policy→pol5» a policy chip lands on Records' gate; «proof» a proof meter (scene-level: a three-step
  bar) under the ID card fills; «context» the context strip (desktop one row in the bottom band, x 40–920, y 440; phone
  two rows of three at y 560 / 600, x 24–420, so the home at (470, 500) stays clear: phone S6) whose chips type on their
  words: «user» "user", «multifactor» "MFA" with a small tablet glyph and a "push" pill (Glyph `tablet`), «health»
  "device health" (shield), «location» "location" (MapPin), «time» "time" (`stopwatch`), «risky» "risk" (a small
  scene-level meter).

b6 SAY: "So a managed laptop in the clinic might need a password and a phone prompt, and an unknown tablet from another country might be refused outright."
- SHOW: «managed» a Laptop at FrontDesk's side with two factor chips ✓✓ passes Records' gate; «prompt» a tablet glyph
  with a "push ✓" pill pings beside it; «unknown» a tablet (Glyph `tablet`) slides in from outside the wall (desktop from
  the right edge to the gate; phone from the bottom); «refused» it stops at the gate with a neutral ✕.

b7 SAY: "Second, authorization. Authentication asks, who are you? Authorization asks, what are you allowed to do? Zero trust decides it per resource and per request, and it keeps checking during the session."
- SHOW: «authorization» slot 2 types "Authorization"; «Authentication→authn» the context strip fades (motion S8) and a
  card "authentication: who are you?" draws (desktop the bottom band x 40–460, y 450–500; phone (270, 480)); «allowed»
  a second card "authorization: what may you do?" BESIDE it (desktop x 480–920; phone stacked under it at (270, 520):
  v2, phone S6: QUIZ 11 asks exactly this contrast, so both stay on screen); «resource» each gate pulses separately;
  «session» a session bar under the home laptop (desktop (560, 372); phone (270, 600)) with tick marks that light one by
  one (re-checks).

b8 SAY: "Two parts do the work. The policy decision point is the policy engine that decides yes or no. The policy enforcement point is a gateway, a proxy, or an agent, a small program on the device. It sits in the path and actually allows or blocks the connection."
- SHOW: «decision» a "decision point" box (Glyph `balance`) in the outside column (desktop (565, 235); phone (270, 142), v3);
  «yes» a "yes / no" chip in it (v3, beginner NICE 2: the enforcement point's sentence is now two sentences, "… is
  a gateway, a proxy, or an agent, a small program on the device. It sits in the path …", so the listener never holds
  four commas before the verb; cues unchanged); «enforcement» Records' gate grows and gets the label "enforcement point"; «gateway» its sub types "gateway · proxy ·
  agent"; «program» (v2,
  teacher S9 + beginner S8: "agent" glossed here, so one-policy b0 can use it) a small "agent" badge on the home laptop;
  «path» the request line runs through the gate; «blocks» the gate closes on a second request (neutral ✕) and opens on
  the first (✓).

b9 SAY: "Third, least privilege access. Each user and device gets only the access its job needs, for only as long as it needs it: specific applications rather than whole networks, and admin rights for a change window, rather than for good."
- SHOW: «least» slot 3 types "Least privilege access"; «only» the laptop's access cone narrows from the whole LAN to the
  Records app only; «long» a timer ring on the access; «applications» a "Records app" tile ✓ and a "whole network" tile
  ✕ (neutral) (desktop the bottom band, replacing the two cards; phone, v3 phone N13: the two cards and b7's session
  bar fade on this cue and the tiles take y 480 / 520); «admin» an admin badge with a
  one-hour timer that runs out (badge greys) on «good».

b10 PIN exam SAY: "On the exam: authentication proves who you are, and authorization decides what you may do. The decision point decides, and the enforcement point allows or blocks."
- SHOW: the exam card (pin `at: 'top'`).
- Motion: the wall and its weak spots; then the gates and their checks; one mover per beat. Longest quiet ≤ 11 words.
- Phone: LAN y 172–394 inside the wall (gate at the bottom), the home and cloud app below the wall, the weak-spot slots
  then the context chips then the two cards in the lower band, the tracker as top-lane dots + the 2.5-s pill (b3's tag
  takes the lane for 2.5 s), the decision box at (270, 142).

### 21 · patel — Dr. Patel, from home (`zt-patel`, new; CheckGate, HotelKey)
Set from frame 1: CheckGate (scene-only, np-1-8b): Dr. Patel's laptop at home (house + Laptop; desktop (110, 260);
phone (80, 200)), the enforcement-point gate in the middle (desktop (480, 260); phone (270, 200)), the decision point
above it (desktop (480, 110); phone (270, 96)), resources at the right (v2, motion M12: the check list no longer covers
Records and no label sits on its glyph): Records app (server, desktop (840, 260)), routers (840, 350), file shares
(840, 440), each label centred UNDER its glyph at y + 32 (phone: three resources in a row at y 340: x 110 / 270 / 430,
labels under). The check list (three rows "identity" / "device" / "context") beside the decision point (desktop x
540–920, y 70–210, the device row on two lines "device: managed ·" / "encrypted · patched" so no row passes 38
characters; phone the lower band y 420–560).

b0 SAY: "Let's watch it work. Dr. Patel opens the Records app from home. Her laptop's request goes to a policy enforcement point, not straight to the Records server."
- SHOW: «work» the scene to full; «Patel» her laptop glows with a tag "Dr. Patel"; «Records» the Records app tile glows;
  «enforcement» a request Pkt runs laptop → gate and stops; «straight» a dashed direct line laptop → Records with a
  neutral ✕.

b1 SAY: "The decision point checks her identity: her password, plus a push prompt on her phone. Then the device: company-managed, disk encrypted, patched this week. Then the context: her usual city, at normal working hours. All three together are policy-based authentication."
- SHOW: «identity» row 1 types "identity: password + push" (a tablet glyph with a "push" pill pings); «device» row 2
  types "device: managed ·" / "encrypted · patched" with three small ✓ on «company-managed→managed», «encrypted»,
  «patched»; «context» row 3 "context: usual city · work hours" ✓; «All→all1» (v2, SME M2: device health and context ARE
  part of policy-based authentication, QUIZ 10's point, so the label comes after all three) a bracket spans all three
  check rows (desktop along the list's left edge, x 530, y 80–200; phone along the band's left edge); «policy-based» the
  tag "policy-based authentication" draws with a thin leader from the bracket's foot (desktop under the gate, centred
  (480, 340), x ≈ 345–615, motion M12; v3, SME P3: the leader runs straight DOWN from the bracket's foot (530, 200) to
  the tag's top (530, 324), right of the gate glyph (x ≈ 455–505), never across it; phone the top lane).

b2 SAY: "Policy says vets may use the Records app. So she's authorized for that one application, and nothing else: not the routers, not the file shares, not the rest of the network. That's least privilege."
- SHOW: «vets» a policy chip "vets → Records app" (desktop centred (480, 380) under b1's tag; phone the top lane);
  «authorized» the gate opens and the request runs to Records (✓);
  «nothing» the other tiles dim; «routers» the routers tile gets a neutral ✕ gate; «shares» the
  file-shares tile gets one; «least» a tag "least privilege" (`pop`).

b3 SAY: "An hour later, her laptop's antivirus reports a problem. The device no longer meets policy, so the decision point says no, and the enforcement point ends the session until it's fixed. She was checked at sign-in, and she keeps being checked."
- R1 (round 1): «decision→decision3» the decision point's verdict flips to "no" (neutral ✕) BEFORE the gate closes on «ends» (SME MUST 1: the decision point decides, the enforcement point enforces; fix-b B12).
- SHOW: «hour» a clock chip "+1 hour"; «antivirus» a red alert dot on her laptop (a fault) and row 2's device check
  turns red ✕; «policy» the decision point re-checks (its rows sweep); «ends» the gate closes and the session line to
  Records cuts (neutral ✕: the policy doing its job); «fixed» a chip "until fixed"; «keeps» the session bar's re-check
  ticks pulse.

b4 SAY: "Compare a traditional VPN. Once connected, her laptop would be on the clinic network, able to reach anything the firewall allowed, for as long as the VPN stayed up. That's the difference between a VPN and zero trust network access, or ZTNA: zero trust for remote access, one app at a time."
- SHOW: «VPN» (v3, motion N4) b1's "policy-based authentication" tag, b2's "vets → Records app" chip and b3's "until
  fixed" chip fade, since the new panel would land on their left ends; the scene splits: a second panel on the LEFT (v2, motion M12: v1's right-hand panel covered the routers and
  file shares; desktop x 40–440, y 300–500, with its own mini laptop; phone the lower band, replacing the check list)
  draws a tunnel from the laptop into a dashed "clinic network" box; «network» the box lights tiny copies of all three
  resources (the right column stays where it is and lights too); «anything» each gets a thin line from the laptop;
  «long» a timer "while the VPN is up"; «difference» the two panels pulse; «access» a two-chip compare starts, "VPN: the
  network" (v3, motion N4: desktop stacked under the gate, centred (560, 440), x ≈ 475–645, clear of the left panel
  (≤ 440) and the resource column (≥ 785); phone the top lane); «ZTNA» (v2, beginner S5: ZTNA named and explained
  here, not only in sase b6) "≠ ZTNA: one app" types under it (amber ≠; desktop centred (560, 476), where v2's "beside
  it" ran past x 936; phone the top lane, replacing the first chip); «app→app4» the gate's single line to
  Records pulses.

b5 SAY: "Inside the network, zero trust shows up as microsegmentation, from chapter one point six: rules between individual servers, so a compromised server can't reach its neighbors just because they share a subnet."
- SHOW: «microsegmentation» EVERYTHING fades (v3, motion N4: the panels, the compare chips, the resource column, and
  also the gate, the decision point, the check list, the laptop and the request lines, since the middle server lands on
  the gate's position); three servers in a row (desktop y 300 at x 300 / 480 / 660; phone y 300 at
  x 110 / 270 / 430) each get a dashed fence (the 1.6 microseg callback); «rules» small gates on the fences;
  «compromised» the middle server turns red (a fault); «neighbors» its dashed arrows to the others stop at the fences
  (neutral ✕); «subnet» a dashed "same subnet" outline around all three pulses.

b6 SAY: "Here's a picture to keep. A house key opens the front door, and then every room is open to you. A hotel key card is issued only after the front desk checks your ID, opens only your room, stops working at checkout, and is checked by every door you try."
- SHOW: «house» the servers fade; a house with a key (HotelKey, scene-only: desktop left x 60–400, y 80–360; phone top y
  80–300) opens its front door; «room» all its rooms light; «hotel» a hotel corridor (desktop right x 460–920, y 80–360;
  phone y 320–520)
  with doors 410 / 411 / 412; «ID» a front-desk glyph with an ID card; «only#2→only6» door 412 opens with a key card
  (StoryGlyph `keycard`, CC3) ✓; «checkout» a clock chip "checkout"; «door#2→door6» doors 410 and 411 refuse the card
  (neutral ✕).

b7 SAY: "Front desk checking your ID: policy-based authentication. Room four twelve: authorization. Only your room, only until checkout: least privilege. The lock on each door is the enforcement point, and the hotel's key system is the decision point. And the house key? That's the old castle and moat."
- SHOW: mapping chips (v2: desktop the bottom band under the hotel, two columns x 40–470 / 490–920 at y 400 / 440 /
  480, since v1's right column sat on the corridor; phone the lower band, a rolling list of the LAST THREE at y 560 / 590
  / 620, phone S7) type on their words: «ID→id7» "front desk = policy-based authentication" (40 characters ≈ 404), «twelve»
  "room 412 = authorization", «checkout» (v2, teacher S2: the time half of least privilege, CHECK zero-trust 2) "only
  until checkout = least privilege", «lock» "each lock = enforcement point", «system» "key system = decision point";
  «castle» a chip "house key = castle and moat" beside the house half (desktop (230, 372); phone the top lane).

b8 SAY: "Where it breaks: a hotel checks you once, at the desk. Zero trust keeps checking all through the session, and can take access away mid-stay, just as it did with Dr. Patel's laptop."
- SHOW: «breaks» an amber "≠"; «once» the front desk glyph pulses once; «keeps→keeps8» the key card gets the session
  bar's tick marks lighting one by one; «mid-stay» the card's light goes out at door 412; «laptop» a mini of her laptop
  with the red dot beside the card.
- Motion: one check row or chip per cue; the request runs; the panels. Longest quiet ≤ 11 words.
- Phone: laptop (80, 200), gate (270, 200), resources at y 340, the check list in the lower band (b4's VPN panel replaces
  it there); the hotel in two stacked halves; mapping chips as a rolling list of three in the lower band.

### 22 · sase — SASE and SSE (`sase-pops`, new; ClinicWan `wan` + PoPs, SseStack)
Set from frame 1: ClinicWan `wan` (sites, edges, broadband, the cloud with an "apps" chip) at 50%; HQ carries a small
security stack chip (three glyphs: firewall, web filter (Glyph `eye`), VPN (Glyph `lock`)) at its `fw` slot. The farm
is NOT in the Set (v2, motion S4: it draws on its word, b0 «farm»); its slot: a house (StoryGlyph `house`) with a Laptop
on 5G, desktop (880, 460), phone **(470, 150)** with "farm" start-anchored at (430, 108) (v2, phone M1: from v1's phone
(470, 560) the "nearest" PoP was visibly the far one; from (470, 150) PoP-S (470, 250) is 100 units away and every
other PoP ≥ 350). The PoP slots are ClinicWan's N, H, S (v2 decision 10: PoP-H beside HQ). No FeatureTracker here
(v2: SseStack's four slots are the list).

b0 SAY: "One more problem. Security used to sit in one place: the firewall, web filter and VPN concentrator at headquarters. Now a vet might work from a farm on 5G, using cloud apps that never touch HQ. Sending that traffic back through HQ just to be checked adds delay, and a security stack in one building doesn't follow anyone."
- R1 (round 1): the HQ stack's third glyph is labelled "VPN concentrator" if drawn (SME: the exam term; fix-b B13/B16).
- SHOW: «place» the security stack chip at HQ glows; «firewall», «filter», «VPN» its three glyphs pulse in turn; «farm»
  the farm and Laptop draw; «5G» a tower line from the farm; «cloud» the cloud's "apps" chip glows; «back» a Pkt runs
  farm → HQ → cloud along an amber hairpin; «delay» a "+ delay" chip; «follow» the stack chip stays at HQ while the
  Laptop moves a little (the stack doesn't follow).

b1 SAY: "SASE, pronounced sassy, moves security out to the cloud, close to wherever users are. A SASE provider runs points of presence, called PoPs: data centers in many cities. Users and sites connect to the nearest PoP, which applies the organization's policy, then sends the traffic on."
- SHOW: «SASE» a tag "SASE (sassy)" (desktop start-anchored (40, 46); phone the top lane); «security» the HQ stack chip
  lifts and fades upward; «wherever» users' laptops at the farm and at the sites pulse; «points» the three PoP clouds pop
  at their slots PoP-N, PoP-H, PoP-S (`pop` ×3, each labelled "PoP"); «cities» the PoPs pulse; «Users#2→users2» the sites' edges and the farm
  Laptop pulse; «nearest» the farm Laptop's line runs to the nearest PoP (PoP-S); «policy» a shield appears inside it
  (`rule`); «on» the Pkt continues PoP → cloud apps (✓, no amber).

b2 SAY: "SASE is two halves in one cloud service: SD-WAN networking, from a few scenes ago, plus a set of cloud security services. Its full name is Secure Access Service Edge, but the exam objective spells it Secure Access Secure Edge. Recognize both."
- SHOW: «halves» an equation card (desktop x 300–660, y 456–510, the free lower band now that PoP-C is gone; phone y
  572–626, phone M9) "SASE = ___ + ___"; «SD-WAN» the first blank fills "SD-WAN" and the edges glow; «security→sec2» the
  second fills "security" and the PoP shields glow; «Service#2→svc» a name line types "Secure Access Service Edge"
  (desktop centred (480, 418) above the card; phone (270, 530)); «spells» a second line "objective: Secure Access Secure
  Edge" with an amber outline on its second "Secure" (desktop (480, 444), x ≈ 298–662; phone (270, 556), 36 characters ≈
  364); «both» both lines get ✓.

b3 SAY: "SSE, Security Service Edge, is that security half on its own, without SD-WAN. A company that already has an SD-WAN it likes can add SSE from a different provider. So, SASE equals SD-WAN plus SSE."
- SHOW: «SSE» the map dims to 15% and an SSE box draws on it (SseStack, scene-only: an OPAQUE rounded card with four
  empty slots; desktop x 560–920, y 96–360; phone x 24–516, y 96–316 with slots 42 tall, phone S22: title ≈ 34 + 4 × 42
  + gaps fits 220) titled "SSE · Security Service Edge"; «without» an "SD-WAN" chip outside the
  box crossed (neutral); «likes» the edges glow ("keeps its SD-WAN"); «provider» a second-provider tag on the box;
  «equals» the equation card rewrites "SASE = SD-WAN + SSE" (stays to the scene's end).

b4 SAY: "Inside SSE are usually four services. A secure web gateway, or SWG, filters web traffic: it blocks malicious and banned sites, and scans downloads. So a phishing link in an email is blocked before the page loads."
- R1 (round 1): slot 1 already reads "SWG · secure web gateway"; the "SWG" part glows on «gateway».
- SHOW: «four» the four slots pulse; «gateway» slot 1 types "SWG · secure web gateway" (`pop`); «blocks» a web page
  glyph is stopped with a neutral ✕; «scans» a download arrow passes a scanner line ✓; «phishing» an envelope's link
  chip "link" is stopped (neutral ✕); «loads» the page glyph behind it stays blank.

b5 SAY: "A cloud access security broker, or CASB, sees and controls how cloud apps are used, especially data going into them. Uploading patient records to a personal file-sharing account is blocked."
- R1 (round 1): «CASB→casb5» slot 2's "CASB" part glows (the pin and quiz Q26 use "CASB").
- SHOW: «broker» slot 2 types "CASB · cloud access security broker"; «controls» a cloud-app chip inside a ring; «data»
  an upload arrow with a file "patient records"; «Uploading» it heads for a "personal account" chip; «blocked» it stops
  (neutral ✕).

b6 SAY: "Zero trust network access gives access to specific applications after checking identity, device and context. It's zero trust for remote access, replacing broad VPN access. A vet at home reaches the Records app, and nothing else."
- SHOW: «network» slot 3 types "ZTNA · zero trust network access"; «specific» a single app tile "Records app";
  «identity» the three check rows from patel (mini) ✓✓✓; «VPN→vpn6» a "VPN" chip crossed (neutral); «home» a Laptop at a
  house reaches the Records tile (✓); «else» two other tiles with neutral ✕.

b7 SAY: "And firewall as a service, or FWaaS, is a firewall run by the provider in its PoPs, so a branch's non-web traffic is filtered without a firewall box at the branch."
- R1 (round 1): slot 4's "FWaaS" part glows on «firewall→fw7».
- SHOW: «firewall→fw7» slot 4 types "FWaaS · firewall as a service"; «provider→prov7» a provider tag; «PoPs» a firewall
  glyph inside a PoP cloud mini; «branch's» a non-web Pkt from South passes through it ✓; «box» a firewall box at South
  crossed (neutral).

b8 SAY: "To remember the four: the web, cloud apps, your own private apps, and everything else. Gateway, broker, zero trust access, firewall."
- SHOW: each slot gains its aid chip (19 / 600) on its word: «web» "the web", «cloud→cloud8» "cloud apps", «private»
  "your private apps", «everything» "everything else" (desktop beside the slot's full name; phone, v3 phone N8: the
  full name plus its aid is wider than the card, so the aid REPLACES the expansion on its word, which was spoken and
  shown in b4–b7: "SWG · the web", "CASB · cloud apps", "ZTNA · your private apps", "FWaaS · everything else"); then «Gateway→gw8», «broker→br8», «zero», «firewall→fw8» each
  slot pulses in turn.
- Motion: one mover per beat (the hairpin, the PoPs, the equation, the SSE box, one slot per service). Longest quiet ≤
  11 words.
- Phone: map `wan` phone with PoPs N / H / S, the farm at (470, 150) by PoP-S; the SSE box y 96–316 over the 15% map,
  its slots 42 tall (text ≤ 32 characters: "CASB · cloud access security broker" is 35 → phone "CASB · cloud access
  broker"); the name lines at y 530 / 556 and the equation card y 572–626.

### 23 · one-policy — One policy, everywhere (`sase-everywhere`, new; ClinicWan + PoPs, WrapBar)
Set from frame 1 (v2, phone M1 / M2 / M6 + motion M1 / M20): ClinicWan `wan` with edges and the three PoPs N, H, S
(shields on), the cloud with "apps"; a vet's Laptop on the road with a `car` glyph beside it (desktop (900, 470); phone
Laptop (482, 170) s 0.85 with the car at (428, 172) (v3, phone N9: at (490, 170) the laptop's 56-unit base passed the
margin and overlapped the car): PoP-S at (470, 250) is then ≈ 81 units away, every other PoP ≥ 360). **The SSE
services are a fresh card, never the sase box shrunk and never inside a 70 × 36 PoP cloud:** desktop an opaque card
beside PoP-S, x 640–920, y 196–236, one line "SWG · CASB · ZTNA · FWaaS" (25 characters ≈ 253 at 19 / 700), with a
1-unit leader down to PoP-S (y 252); phone: see the composed row below, then a 2 × 2 chip card in the lower band (b3).
**Phone b0–b2 (the request's journey gets its own composed row, phone M2):** on b0's first cue the map dims to 15%
(v3, phone N9: the Conventions' limit under text); a
Laptop at (70, 330) with an agent badge; a Tube with a LockBadge to a big PoP card x 170–370, y 250–430 (title "PoP" 22
/ 800 at y 278; four 19-unit chips in a 2 × 2 grid, "SWG" "CASB" at y 330 and "ZTNA" "FWaaS" at y 380, each 86 × 34);
the cloud apps (Dev `cloud` s 0.8) at (455, 330) with "apps" under it at y 376; the WrapBar above the tube at y 200–230
(two blocks "tunnel · encrypted" | "request", 19 units); the check chips in the lower band (y 480 / 520). b3 «clinics»
cross-fades back to the map.

b0 SAY: "Follow one request. A vet's laptop opens a cloud app. The provider's agent on the laptop sends the request through an encrypted tunnel to the nearest PoP."
- SHOW: «request» a Pkt appears at the Laptop (phone: the composed row draws, the map at 15%); «app» the cloud's "apps"
  glows; «agent» a small agent badge on the Laptop (the term was glossed in zero-trust b8); «tunnel» a Tube laptop →
  PoP-S with a LockBadge (`whoosh`), and a small WrapBar (desktop x 600–900, y 96–142: "tunnel · encrypted" +
  "request"; phone above the tube) wraps the request; «nearest» PoP-S glows (phone: the PoP card).

b1 SAY: "At the PoP, the secure web gateway checks the destination and scans the content, the broker checks what's being uploaded, and if the app is a private one, zero trust access checks identity and device."
- SHOW: «gateway» the services card's SWG ✓; «destination» a chip "destination ✓" (no site name is invented; desktop
  start-anchored (600, 162) under the WrapBar; phone the lower band y 480); «scans» a scan line
  sweeps the Pkt; «broker» the CASB chip ✓; «uploaded» an upload chip "no records ✓" (desktop (600, 186) under it; phone
  y 520); «private» the ZTNA chip outlines dashed (only for private apps) and ✓.

b2 SAY: "If policy allows it, the PoP forwards the request to the app. The reply comes back the same way, and it's scanned too."
- SHOW: «allows» the WrapBar unwraps (`unwrap` 0 → 1) and the two check chips fade; «forwards» the WrapBar fades (motion
  S8) and the Pkt runs PoP-S → cloud apps (✓); «reply» a reply Pkt runs back to the PoP; «scanned» the scan line sweeps
  it, then it runs through the tunnel to the Laptop.

b3 SAY: "Now Brightwater. At the clinics, each SD-WAN edge sends internet and cloud traffic to the nearest PoP instead of to HQ. On the road, a vet's laptop connects to a PoP fifteen milliseconds away, instead of sixty to HQ. The same web filtering, the same broker rules, and zero trust access to Records all apply."
- SHOW: «clinics» (phone: the composed row cross-fades back to the map, and the services become a 2 × 2 chip card in the
  lower band, x 160–380, y 560–640, titled "at every PoP" with NO leader (v3, phone N9: the leader up to PoP-S crossed
  South's tower, and the title is the truer statement)) each edge's line to its nearest PoP draws: North →
  PoP-N, South → PoP-S, **HQ → PoP-H** (v2, motion M1: three short lines, none crossing the cloud); «nearest→near3» the
  three PoPs pulse; «HQ→hq3» a ghost hairpin toward HQ is crossed (neutral); «road» the road Laptop pulses; «fifteen» a
  chip "15 ms" on its tunnel to PoP-S; «sixty» a ghost line to HQ with "60 ms" (dashed, dim); «filtering» the SWG chip
  glows; «broker→br3» CASB glows; «Records» ZTNA glows.

b4 SAY: "And when Dana blocks a risky file-sharing site, she does it once, in the SASE console. It takes effect for every clinic and every remote user at the same time."
- SHOW: «Dana» a console card (PolicyCard "SASE console"; desktop x 300–660, y 456–512, the free lower band; phone the
  lower band, replacing the services card) with Dana's initial badge (KIT DanaBubble small: "Block it once."); «blocks»
  row 1 types "block: risky file-sharing site"; «once» the row pulses; «every» rule chips run to all three PoPs at once
  (`whoosh`) and each shield pulses; «remote» the road Laptop's PoP shield pulses again; «same» all shields ✓ together.

b5 SAY: "Why it matters: the same security wherever users are, better performance because there's no hairpin through HQ, and fewer boxes to buy and maintain at each site. The trade-off is depending on one provider for both connectivity and security."
- SHOW: «security» the services card fades and ✓ chips stack in the right strip (v2, motion M20: v1's chips at y 360–440
  covered South's site, name, tower and the road laptop; desktop x 640–920 at y 96 / 136 / 176, the WrapBar long gone;
  phone the lower band in turn, replacing the console): "same security everywhere"; «performance» "no hairpin";
  «boxes» "fewer boxes"; «trade-off» an amber balance glyph (Glyph `balance`) "one provider for both" (desktop y 216;
  amber: the trade-off).

b6 PIN exam SAY: "On the exam: SASE equals SD-WAN plus SSE. SSE is the security services alone: a secure web gateway, a CASB, zero trust network access, and usually firewall as a service."
- SHOW: the exam card (pin `at: 'top'`).
- Motion: the request's journey (tunnel, three checks, forward, reply); then the clinics' lines, the console's push.
  Longest quiet ≤ 11 words.
- Phone: b0–b2 the composed row over the 15% map; b3 on the `wan` phone map with PoPs N / H / S, the road laptop by
  PoP-S and the services chip card in the lower band; the console and why-chips in the lower band one at a time.

### 24 · final — A modern Brightwater (`final-1-8`, new; ClinicWan, CtrlMap mini, LookAlikes)
Set from frame 1: ClinicWan `rooms` at 35% (the open's picture) with the open's AlertCard ghost (desktop x 460–900, y
84–196; phone the top lane chip) and the hunt magnifier at HQ1 (dim).

b0 SAY: "Let's go back to where we started: the infected laptop, and three clinics to search. Here's how a modern Brightwater handles it."
- SHOW: «started» the rooms rise to 70%; «laptop» the Laptop draws at North2 with its red dot; «search» the magnifier
  hops once (HQ1 → HQ2), then fades; «modern» the room view and (desktop) the AlertCard ghost cross-fade out (v3, motion N10a: the ghost
  would sit on HQ, its name and tower) into ClinicWan `wan` (the three sites) with the controller (CtrlMap controller
  mini; v3, motion N10b: desktop (300, 180), clear of PoP-H, the repo and the HQ → PoP-H and North → PoP-N lines;
  phone (150, 180)).

b1 SAY: "The controller quarantines it with one policy, wherever it plugs in, and the switches keep forwarding on their own data planes. Every change to the network is a file in the central repository, reviewed on a branch and applied by a playbook, and a nightly check catches any router that drifts."
- SHOW: «quarantines» a rule chip drops from the controller to North and a small "quarantined" neutral ✕ chip appears at
  North with the Laptop mini; «plugs» the Laptop mini hops to South and the ✕ follows; «forwarding» Pkt chips run
  between the sites (v2, motion CHECK: no mini PlaneStacks here; the packets carry "keep forwarding"); «change→chg1» a
  file glyph appears; «file» a repo icon (desktop (120, 120); phone (60, 110)) with a file dropping in; «branch» a tiny
  branch line pops on the repo; «playbook» a `gear` sends three arrows to the sites; «nightly» a chip "nightly check"
  with a `moon` glyph (CC3; desktop end-anchored (920, 96); phone the top lane; on both layouts it leaves after 2.5 s,
  v3 motion N10c, before b2's orchestrator panel takes x 620–860, y 84–184); «drifts» one site flashes
  amber and back to ✓.

b2 SAY: "The links between clinics are an SD-WAN, steered by application from one orchestrator. And every user, in a clinic or on the road, goes through a nearby PoP that checks every request: zero trust, delivered as SASE."
- SHOW: «SD-WAN» the edges and tunnels draw; «application» a call flow and an upload flow take different paths;
  «orchestrator» the orchestrator panel (sd-wan's: desktop x 620–860, y 84–184; phone x 380–516, y 112–172) draws and
  pulses with lines to the edges; «user» a Laptop on the road (desktop
  (900, 470), one-policy's slot; phone (452, 202) s 0.85, v3 phone N10: one-policy's phone slot is under the
  orchestrator panel); «PoP» the PoPs draw (phone: the repo fades as they do, v3 motion N10d + phone N10, since it
  touches PoP-H);
  «request» a Pkt stops at a PoP's gate and passes ✓; «SASE» the tag "SASE = SD-WAN + SSE" (desktop centred (480, 510);
  phone (270, 630)).

b3 SAY: "Six ideas, one theme: decide once, centrally, and let software apply it everywhere, the same way, with a record of who changed what."
- SHOW: «Six» the repo, the orchestrator panel and the SASE tag fade (phone S19) and six chips (the map's items) line up
  (desktop across the top, y 60, x 60–900; phone in the lower band, three per row at y 560 / 600);
  «once» they flow toward one centre point; «everywhere» rays to every site; «record→record» a history card "who · what · when
  · why" ✓ (`chime`).

b4 SAY: "Before we stop, the look-alikes that cost points. First, the network ones. SDN centralizes decisions; NFV runs functions as software. And SD-WAN is SDN's idea applied to the WAN."
- R1 (round 1): «centralizes→sdn4» the first card's title starts "SDN ↔"; «SD-WAN→sdwan4» the "SDN ↔ SD-WAN" card outlines (round 1, teacher MUST 2 + motion MF5: the 36 s beat split by family, cards lit term by term; fix-b B5).
- SHOW: «look-alikes» the map dims to 10% (v2 Conventions: cards never over a readable half-dimmed map); np-1-7
  LookAlikes `layout: 'cards'` (its existing Part 3 layout: desktop
  2 columns × 4 rows of 420 × 60 cards at x 60 / 500 from y 110, a title "a ↔ b" at 20 / 800 and a sub at 19 / 700;
  phone one column of 492 × 96 cards, four at a time via `page`, sub ≤ 40 characters). (v2, teacher S1: every contrast
  is SPOKEN, not only carded; a card's title types on its pair's first word and its sub on the word that finishes the
  contrast:) «NFV» "SDN ↔ NFV", «software» its sub "central control vs functions as software" (40); «WAN» "SDN ↔
  SD-WAN" / "the idea vs applied to WAN links".

b5 SAY: "Security next. Authentication is who you are; authorization is what you may do. ZTNA reaches one app; a VPN reaches the network. And SSE is SASE without the SD-WAN."
- SHOW: «Authentication→authn5» the "authentication ↔ authorization" card outlines; «SASE→sase5» the "SASE ↔ SSE" card
  outlines; «authorization» "authentication ↔ authorization" / "who you are vs what
  you may do"; «ZTNA» "ZTNA ↔ VPN", «network» its sub "one app vs the whole network"; «SD-WAN→sse5» "SASE ↔ SSE" /
  "SSE is the security half, no SD-WAN" (phone: `page` switches from [0, 4) to [4, 7) here).

b6 SAY: "And automation. Drift is a difference from the intended configuration; compliance is a test against a standard. A static inventory is kept by hand; a dynamic one is built at run time. If you can say these, you're ready for part two."
- SHOW: «Drift» "drift ↔
  compliance", «compliance→comp6» its sub starts "differs vs", «standard» it completes "tested to a standard"; «static»
  "static ↔ dynamic inventory", «hand» its sub starts "by hand vs", «time» it completes "built at run time"; «ready» a ✓ burst over the cards.
- Motion: b0 the room → map cross-fade; b1–b2 each piece of the modern picture on its word; b3 the chips; b4–b6 one card per
  pair, one family per beat. Longest quiet ≤ 11 words.
- Phone: `wan` phone; the repo top-left (60, 110) until b2's "PoP" cue, the controller (150, 180), the orchestrator panel top-right (x 380–516, y 112–172); b3's chips
  in the lower band; LookAlikes cards four at a time (y 100 / 228 / 356 / 484), the second page from "SSE is SASE
  without the SD-WAN".

### 25 · next1 — Part one, done (`part-map` closing)
visual: `CHAPTER_1_8_MAP`, current 0, doneCues ['d1' … 'd6'], moveCue 'move', nextItemCues ['n1' … 'n4'], brightenCues {
v6: 1, builds: 1 } (v1.1: the keys the SHOW names, listed in the visual).

b0 SAY: "Here's the map again. Today: the three planes, SDN, automation and configuration as code, SD-WAN, zero trust, and SASE and SSE. All done."
- SHOW: «map→here» the cards; done ticks on «planes→d1», «SDN→d2», «code→d3», «SD-WAN→d4», «trust→d5», «SSE→d6»;
  «done→done» `chime`.

b1 SAY: "Next class: new wrappers and new addresses. VXLAN wraps whole frames to stretch networks across data centers. Then IPv6: how to read and shorten its addresses, its prefixes and address types, how a device builds its own address, and how IPv4 and IPv6 get along."
- SHOW: «Next→move» "You are here" moves to Part 2 (phone: Part 1 folds, Part 2 opens); its topics light on «VXLAN→n1»
  ("VXLAN"); (v2, motion S3: v1's «stretch» glyph pair needed a part-map change CC8 rules out, so it is dropped; the item
  lighting on "VXLAN" carries the beat) «IPv6→v6» Part 2's card brightens
  (brightenCues `v6`); «read→n2» "Reading IPv6 addresses"; «prefixes→n3» "Prefixes, types and EUI-64"; «builds→builds»
  item 3 glows again (brightenCues `builds`: EUI-64 is how a device builds its own); «IPv4→n4» "Getting from IPv4 to
  IPv6" (round 1, shared S4: "along" was the beat's last word, so the item never lit) (the four lit in item order, reconciliation decision 3).
- Motion: a tick per topic, the move, a light per next topic. Longest quiet ≤ 9 words.
- Phone: Part 1's card folds and Part 2's opens on "Next"; its four topics fit one per line.

### 26 · homework1 — Homework (`class-plan` homework + practice panel)
rowCues: ['p', 'next']; previewRows: true; pagesDesc: [['About 50 min', 'fifty'], ['4: next class', 'p4'], ['1–3:
planes, SDN, SD-WAN', 'pa'], ['5–6: zero trust, SASE', 'pb'], ['7–8: IaC, Git', 'pc']] (round 1: + "4: next class",
beginner handoff gap; 95 characters with the joins: two desktop lines, three phone lines; check the frame);
`afterRows` (round 1, shared S2, NEEDS a teach.js change: the three labs as dashed rows under "Next class", 35%, desktop
44 / phone 56 tall, sub "after class 2", a chain arrow Lab 24 → Lab 25 on `file`, Lab 25 raised on `twenty` with
"backups · versions · drift"; the labPanel moves under the last row; when it lands, the note and the `file` /
`twenty` pulses go);
rowPulse { tracer: 'p', v6h: 'next', file: 'next', twenty: 'next', there: 'next' }; rowGlyphs { next: [['swap', 'wrap']] }; `labPanel` with no
`lab` (1.7's CC3) { title: 'Tonight: reading only', outlineCue: 'read', items: [["Page 3: SD-WAN's four features",
'four'], ["Page 6: what's inside SSE", 'inside'], ['Page 7: the playbook line by line', 'line'], ['The check at the end
of each page', 'check'], ['No Packet Tracer tonight', 'tracer']], notes: [['Labs 23–25 come after class 2', 'after']]
}. Every item ≤ 33 characters (phone column ≈ 350 units). Rows: "Read pages 1–3 + 5–8" and "Next class: video part 2"
("New wrappers, new addresses"). Geometry (the existing class-plan + labPanel geometry, no heights set): desktop rows y
116–260, panel y 338–512 (title y 362, items in two columns at a 36 pitch from y 388, the note as the footer at y 496);
phone rows y 118–278, panel y 356–646 (title y 384, five items at a 31 pitch from y 416, the note at y 571).

b0 SAY: "That's today's class. Your homework is reading only: pages one to three and five to eight, about fifty minutes. Page four waits for next class. Pages one to three are the planes, SDN and SD-WAN. Five to eight are zero trust, SASE, infrastructure as code, and source control."
- R1 (round 1): «waits→p4» the pages row's "4: next class" part types (pagesDesc).
- SHOW: (both rows at 35% from frame 1, `previewRows`); «reading→p» the pages row lights; «fifty→fifty» its description types
  "About 50 min"; «SD-WAN→pa» "· 1–3: planes, SDN, SD-WAN"; «SASE→pb» "· 5–6: zero trust, SASE"; «control→pc» "· 7–8:
  IaC, Git".

b1 SAY: "While you read, say SD-WAN's four features out loud, list what's inside SSE, and read the playbook on page seven line by line. Then answer the check at the end of each page."
- SHOW: «read→read» the panel's outline draws and its title types "Tonight: reading only"; «four→four» item 1 types;
  «inside→inside» item 2; «line→line» item 3; «check→check» item 4.

b2 SAY: "No Packet Tracer tonight. All three of this chapter's labs come after next class: two are IPv6 work, and the third continues in the file the second one saves. That last one, Lab twenty-five, is where you'll practice today's backups, drift and versions by hand."
- R1 (round 1): (teacher SHOULD + motion MF3: "opens the second one's file" was opaque) with `afterRows`, "file" (key `file`) draws the Lab 24 → Lab 25 chain arrow and "twenty-five" (key `twenty`) raises Lab 25's row.
- SHOW: «Tracer→tracer» item 5 types "No Packet Tracer tonight" and the pages row pulses (rowPulse `tracer`); «after→after» the note
  "Labs 23–25 come after class 2" types; «IPv6→v6h» the "Next class" row pulses (it holds the IPv6 class); «file→file» it
  pulses again; «twenty-five→twenty» the "Next class" row pulses (rowPulse).

b3 SAY: "Next class, we wrap whole frames inside packets, and meet IPv6. I'll see you there."
- SHOW: «Next→next» the "Next class: video part 2" row lights; «wrap» a `swap` Glyph pops at its right end (rowGlyphs);
  «IPv6» the row pulses; «there→there» it pulses again.
- Motion: the rows light, the pages description types in three parts, the panel's items type on their words. Longest
  quiet ≤ 11 words.
- Phone: rows y 118–278, the panel y 356–646 (title y 384, five items from y 416 at 31, the note at y 571).

---

## Class plan rows
Learning path: the 1.8 `PATHS` entry in "Shared sections" (video 1 → pages 1–3 + 5–8 → video 2 → pages 4 + 9–11 → Labs
23, 24, 25 → quiz). All rows come from `classPlan()`.
- **Intro (plan scene, round 1):** all eight rows ("Class: video part 1" (today, highlighted) · "Read pages 1–3 + 5–8"
  (CC1) · "Class: video part 2" · "Read pages 4 + 9–11" · Lab 23 · Lab 24 · Lab 25 · quiz), each lit on the word that
  says it, labs described by `LAB_DESC_1_8`. (v2's one later-summary row was replaced in round 1: ~9 px text, an empty
  lower half.) The labs are named by what they do in narration (their numbers are on
  screen; names, start files and times are spoken in Part 2's class plan and homework, where they are homework). No
  chain arrows in the intro.
- **Homework (homework1):** "Read pages 1–3 + 5–8" (pagesDesc "About 50 min · 1–3: planes, SDN, SD-WAN · 5–6: zero
  trust, SASE · 7–8: IaC, Git") → "Next class: video part 2" (New wrappers, new addresses). Two rows only, so the practice
  panel (the existing `labPanel` without a lab) fills the lower half: five items and a note, each typed on its word:
  SD-WAN's four features (page 3), what's inside SSE (page 6), the playbook line by line (page 7), the check at the end
  of each page, "No Packet Tracer tonight"; note "Labs 23–25 come after class 2" (the 1.7 lesson: the homework says
  plainly when there's no Packet Tracer). No lab rows (none follows video 1), so no start files are owed here; Part 2's
  homework names Labs 23–25 with their start files (brightwater-1-7-addresses.pkt, brightwater-1-7-summary.pkt,
  brightwater-1-8-tunnel.pkt) and times (45, 50, 50 min), and that Lab 25 must follow Lab 24.
- **Lab pointers inside class** (short; the labs explain their own steps): Lab 25 at drift b6 (spoken: "You'll catch drift
  by hand in Lab twenty-five, after next class…"; LabStrip "Lab 25 · catch drift on South", sub "after class 2 · opens
  brightwater-1-8-tunnel.pkt"; phone "Lab 25 · catch drift, after class 2" / "opens brightwater-1-8-tunnel.pkt"), upgrades
  b3 (v2, teacher S6: "In Lab twenty-five, you'll write these steps as a runbook…"; top-lane chip "Lab 25 · write the
  upgrade runbook" = Lab 25 step 6) and conflict b9 (spoken: "one central store… versions kept side by side, and a change log
  that reads like a commit message"; LabStrip "Lab 25 · the golden config", sub "after class 2 · saves
  brightwater-1-8-golden.pkt"; phone "Lab 25 · golden config, after class 2" / "saves brightwater-1-8-golden.pkt");
  homework1 b2 (spoken). All LabStrips sit in the code-default band (desktop y 452, phone y 576; v2 decision 12). No Packet Tracer caveat is spoken in Part 1 (Lab 25's "copying a
  file back merges instead of replacing" is the lab's own discovery, step 4).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** sdn-nav b2 → b3 (≈ 8 min): "The controller goes offline. Does the traffic stop?" → "No. In most SDN designs, the
  devices keep forwarding with the rules they already have. What stops is change… If you split it by plane, forwarding
  versus deciding, that's exactly the right way to think about it." (the series plan's G1; it ties the planes scene to
  SDN and pre-empts the "SDN = single point of failure for traffic" wrong instinct.)
- **G2** iac b3 → b4 (≈ 12 min): "You run the same playbook again. What changes on the routers the second time?" →
  "Nothing… That's called idempotent… If you reasoned from the end state instead of the steps, that's the right
  instinct." (CHECK iac 1 asks exactly this.)
- **G3** tuesday b3 → b4 (≈ 21 min): "Which traffic moves to the 5G link: the calls, the X-ray uploads, or both?" → "Only the
  calls… TCP resends the lost pieces, so the upload still finishes, just slower… If you checked each policy row against the problem, that's application aware in
  action." (QUIZ 4's idea; PRETEST 2's scenario.)
- The three praise lines are worded differently (the way to think, the instinct, the method in action). Every predict
  beat carries a `predict` object (in its SHOW); with pauses off the next beat answers it, so scripts/lesson-qa static's
  predict list shows each answered. The series plan's third predict ("What does the enforcement point check before Dr.
  Patel's request reaches Records?") is NOT a predict here (three is the cap): patel b1 walks the three checks instead,
  and b3's mid-session revocation is narrated, not asked.
- **Rhetorical questions answered in the same beat** (not guesses): open b0 ("what happens when it isn't"), old-wan b4
  ("So how do you use cheap links and still keep the calls clear?" → sd-wan), zero-trust b7 ("who are you? / what are
  you allowed to do?").
- **Check-ins before big steps:** map b2 ("for each one, I'll start with the problem"), old-wan b0 (the spoken half-time
  point at 57% of the words: "We're a little past halfway through today's class, and that's a good place to take a
  breath"), sd-wan b2 ("Let's take them one at a time"), patel b0 ("Let's watch it work").
- **Teacher voice, first person:** map b2, sdn-nav b2 ("here's my question for you"), iac b3, sd-wan b7 ("Here's how I
  remember the four"), patel b6 ("Here's a picture to keep"), homework1 b3 ("I'll see you there").
- **The mix-up or wrong instinct named first:** sdn b5 (north/south ≠ north-south traffic: "A word of warning"),
  sdn-nav b5 (SDN ≠ NFV), sdn-nav b3 (the controller isn't in the forwarding path), sd-wan b3 ("Careful: transport here
  means the WAN link, not TCP and UDP"), upgrades b6 ("mistakes scale too"), drift b4 (drift vs compliance: "goes
  further"), conflict b4 ("It doesn't guess, and it doesn't silently overwrite"), zero-trust b7 (authentication vs
  authorization), patel b4 (VPN vs ZTNA), sase b2 (the objective's spelling), sase b3 (SASE vs SSE), final b4 (seven
  look-alikes, each contrast spoken, v2); v2 adds: iac b4 + playbook b3 (an ordered task list is still declarative:
  "each task names a result, not keystrokes"), git b0 ("Careful: people also call the whole thing version control, and
  the exam uses that name for its first feature"), quarantine b5 (the four SDN / SD-WAN features are one exam list).
- **What to memorize, said with an aid:** the three planes (planes b6 pin), SD-WAN's four (sd-wan b7: "any link, knows
  the app, plugs itself in, one rulebook"), SSE's four (sase b8: "the web, cloud apps, your own private apps, and
  everything else"), SASE = SD-WAN + SSE (sase b3, one-policy b6 pin), the four automation and four source-control
  features (upgrades b7, conflict b10 pins; the FeatureTracker builds each list on its words). **What can wait, said
  aloud:** iac b5 ("The exam asks about the ideas, not a particular tool"), map b2 ("None of these are things you'll
  configure on the exam").

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz or the page checks)
1. A routing protocol such as OSPF learns a new route. Which plane did that work? → control plane (rewatch: planes).
2. An SDN controller loses contact with its switches for ten minutes. What happens to traffic, and what can't happen? →
   traffic keeps flowing on the existing rules; no policy changes or reroutes until it's back (rewatch: sdn-nav).
3. A branch's SD-WAN edge sends cloud email straight to the internet instead of through HQ. What is that called, and
   which SD-WAN feature decides it? → local breakout; application aware (rewatch: tuesday).
4. A playbook pushed a change to 40 switches, but one was powered off. What finds that switch later? → a drift /
   compliance check comparing real and intended configurations (rewatch: drift).
5. A vet at home can open the Records app but not the file shares, and loses access when her laptop fails a health
   check. Which SSE service and which two zero trust ideas are at work? → ZTNA; least privilege and continuous
   policy-based authentication (also accept "least privilege + authorization re-checked during the session": the
   chapter files mid-session re-checking under authorization, SME NICE v2) (rewatch: patel, sase).

## Lessons applied (docs/video-review-panel.md and the 1.3–1.7 Review logs, up front)
| Finding | How this plan handles it |
|---|---|
| Scenes that turned back into text slides / a payoff as a typed card (1.4, 1.5) | Every concept has a picture that moves: the planes are bands a change travels through (planes b4–b5), SDN's control bands lift off the devices and merge into the controller (sdn b1), the quarantine is a rule chip that follows the laptop (quarantine b3–b4), drift is a 300-router fleet swept by hand vs by a playbook with two stale cells (drift), Git is a commit graph with a branch, a merge and a conflict (git, conflict), SD-WAN's features are ON the map (link types around an edge, a flow gliding to 5G, a parcel becoming an edge), zero trust is a wall that dissolves into per-resource gates (zero-trust b3), SSE's services act on things (a link stopped, an upload stopped, one app reached). Text-led beats are only the eight narrated exam pins and tuesday b8's phrase table |
| Analogies as text tables (1.4) | The city (cars, an engineer with a signal plan, an office, a stop sign), the navigation app (paper-map cars vs turn-by-turn arrows, the jam), the shared document (history panel, folder, suggestion bubble, two cursors) and the hotel (house key vs a corridor of doors, the card opening 412 only) are DRAWN, each mapped part chip on its word, and each "where it breaks" is drawn (≠ + a picture: three separate thinkers, the sign-reading driver, two live cursors vs two copies, the card going dark mid-stay) |
| A picture that contradicts the narration (1.4) | The quarantine's ✕ is NEUTRAL (closed by design) while the laptop's infection is red; the offline routers in drift are dashed grey, not red ("offline for repairs" is not named a fault); the X-ray uploads visibly stay on broadband while the calls move (tuesday b4); "nothing else" in patel b2 shows the other tiles gated; the VPN panel shows the laptop reaching all three resources (patel b4) |
| A story chip that invites the wrong answer (1.4) | The alert dock chip lives only at the end of the open and in quarantine (closed there with its CLOSED stamp) and is NOT on screen from sdn-nav onwards, so it never sits beside zero trust's own device-health story (Dr. Patel's antivirus) |
| Labels on panel borders, chips over device labels (1.3–1.7) | Every scene's Set names its lanes (right column / lower band / top lane), the top lane holds one chip at a time, the YamlCard and the phone layouts were sized from character counts (playbook Set), site names are anchored outward, the FeatureTracker has one fixed home per layout |
| Red for success, colours meaning two things (1.5) | Red only for the faults listed in Conventions; Git's added diff lines use the NET tint, never green ("added" ≠ "success") or red; amber only for change / trap / look-alike; no layer colours on planes or SDN layers (they are not OSI layers) |
| Terms used before they're taught (1.3, 1.7) | Defined on first use: plane (planes b0), API (apis b3), REST / JSON (apis b4–b5), SDN / controller (sdn b1), northbound / southbound (sdn b4), central policy management (quarantine b2), application aware (quarantine b5), IaC (iac b0), imperative / declarative (iac b2), idempotent (iac b4), playbook / inventory / variables / YAML (playbook b1), template / reusable task (playbook b5), drift (drift b3), compliance (drift b4), checksum (upgrades b1), static / dynamic inventory (upgrades b4–b5), commit / diff (git b1), repository / pull / push (git b3), branch / main (git b4), merge request (git b5), merge conflict (conflict b4), MPLS (old-wan b1), SD-WAN / edge (sd-wan b0), overlay (sd-wan b1), orchestrator (sd-wan b2), the four SD-WAN features (sd-wan b3–b6), local breakout (tuesday b1), ZTA / never trust (zero-trust b3), policy-based authentication (b5), authorization (b7), decision / enforcement point (b8), least privilege (b9), ZTNA (patel b4), microsegmentation (patel b5, from 1.6), SASE / PoP (sase b1), SSE (sase b3), SWG / CASB / ZTNA / FWaaS (sase b4–b7). Callbacks name their chapter (hub and spoke and the hairpin 1.6, IPsec 1.4, QoS terms 1.2, NFV 1.3, north-south 1.6) |
| Forward reference left hanging (1.3) | quarantine b5 "You'll see this in full with SD-WAN" → sd-wan b4 + tuesday (the same feature on a map); city b2 "the key to the next scene" → sdn b1; upgrades b6 "source control, which is next" → git b0; drift b6 / conflict b9 → Lab 25 "after next class" (the homework says so again) |
| No praise after think-moments / no half-time point (1.3) | G1–G3 praise the method in three different wordings; the half-time point is spoken at old-wan b0 (57% of the words, honestly "a little past halfway", at the natural turn from devices to links) |
| Lab detail delivered in class (1.3) | Lab 25 is named in one sentence each time; its step-4 surprise (copy merges) is left to the lab |
| A homework that's thin or untrue; "no Packet Tracer tonight" never said (1.4, 1.7) | Reading only, about fifty minutes, the pages split by topic, three concrete things to do while reading, the page checks, and "No Packet Tracer tonight. All three of this chapter's labs come after next class" spoken and shown |
| A title card reusing a lab's name (1.4) | "Networks Run by Software"; the labs are "Two Stacks", "Across the IPv4 Sea", "The Golden Config" |
| A count never worked out on screen (1.6) | "Twenty-five hours" is built as "5 min × 300 = 1,500 min = 25 h" (drift b0); "298 changed, 2 unreachable" is the fleet's own cells (drift b2); "four switches" is the hunt log's four lines (open b3) |
| A fix that stops short of the claim (1.6) | The quarantine follows the laptop to its new port (quarantine b4, the cold open's second complaint); the drift story ends with the two routers fixed next week, not only flagged (drift b5); the trade-off of SASE is stated (one-policy b5) |
| Exam traps worded loosely (1.7) | "transport agnostic" is defined against the TCP/UDP misreading; "authentication proves who, authorization decides what"; "SSE has no SD-WAN"; "In most SDN designs" (the chapter's hedge) on the controller-down behaviour; "usually" for SSE's four services and FWaaS; SASE's two spellings both shown |
| Stale state between examples (1.7) | Each scene's Set says what carries over (the alert chip, the FeatureTracker's filled slots, the ClinicWan pieces); per-beat removals are explicit ("the cards clear", "the fleet resets to neutral", "the panels fade") |
| A placeholder added to fill a still frame that appeared before its words; text typed on a beat's last word (1.7 round 2) | Conventions: nothing before its word, ≥ 0.6 s of narration after a typing cue or the text appears whole; every set piece is drawn from frame 1 and named in the Set |
| Spoken numbers split across subtitles (1.3, 1.7) | Numbers are words in SAY; the real phraseChunks (extracted unchanged from LessonAnims.js, keepNumbersTogether era) over every SAY: 0 phone chunks over 72 characters, 0 numbers split (Motion plan check) |
| Cue key reused in a scene (1.1 round 2) | Checked by script: 0 duplicate keys, 0 missing cues in 164 beats (every repeat carries →key; every #n checked) |
| v2 · shared homes that collide (this plan's own review, motion M1–M3) | ONE fixed ClinicWan map, ONE FeatureTracker home (the top-right line), the LabStrip at the code's band; every scene's Set names its lanes and what clears them |
| v2 · a picture that contradicts the next beat (motion M8 / M9, SME M3) | drift's offline routers are "not checked", never "failed"; sdn-nav's controller stays dark until the cluster; the conflict's "three lines" are three lines |
| v2 · text that shrinks (phone M6) | No group holding text scales: rooms fade in place, the SSE services are a fresh card, a travelling packet is a compact KIT Chip, never a scaled bar |

## Motion plan check (counted, not estimated)
Method: scratchpad l18/p1/plancheck.py (the 1.7 checker; half-time marker on `old-wan`): every cue word's position in
its SAY (first occurrence, or #n, using `normWord`), whether it is found, duplicate keys per scene, cue order, and the
longest run of spoken words with no new event across each scene (beat tails joined to the next beat's head; pins
excluded; a scene's set counts as the first event). Target: **≤ 11 spoken words between new on-screen events** (≈ 3.8 s
at 175 wpm, ≈ 4.1 s at 162; under the 6 s stillness gate with margin). **v1 result: every cue word found, 0 duplicate
keys, 0 problems, longest run ≤ 11 words in every scene; 5,562 words, 164 beats (8 narrated exam pins), 26 scenes;
3,149 words (57%) precede `old-wan`. v1.1 re-run after next1 b1's change and the explicit keys: the same, plus 0 duplicate
keys under the chapter's word + beat convention (l18/p2/p2check.py). v2 re-run after every review fix
(l18/p2/p2check.py, word + beat keys): 0 problems, every cue word found in its own beat, 0 duplicate keys, 0
out-of-order cues, longest run ≤ 11 words in every scene; 5,786 words, 164 beats, 26 scenes; 3,277 words (57%) precede
`old-wan`, so the spoken half-time point is still honest. (l18/p1/plancheck.py's plain-word keys flag five
same-word-different-beat keys, e.g. «central» in sd-wan b2 and b6; under the chapter's word + beat convention they are
distinct, and every explicit →key is unique.) v3 re-run (confirmation round): 0 problems, 0 duplicate keys, 0
out-of-order cues, longest run ≤ 11 words in every scene (plan b1's longer drift gloss got its own cue, «saved→g3c»);
5,789 words, 164 beats, 26 scenes; 3,280 words (57%) precede `old-wan`.** Subtitles: the real `phraseChunks` (extracted unchanged from LessonAnims.js lines
94–163 into l18/p1/pc.mjs; checked with l18/p1/chunks.mjs) on every SAY at phone 8 / 72 and desktop 9 / 90: **0 chunks
over budget, longest phone chunk 72 characters, 0 spoken numbers split** (drift b4 was reworded once to get there: "A
tool compares every device's real configuration…"). **v2: re-run on every SAY (all 25 changed beats included): 0 over
budget, longest phone chunk 72, 0 splits. v3: re-run on every SAY: the same (0 over budget, longest phone chunk 72, 0
splits).**

| scene | beats | words | longest run | scene | beats | words | longest run |
|---|---|---|---|---|---|---|---|
| open | 5 | 169 | 11 | git | 6 | 237 | 11 |
| title | 1 | 15 | 7 | conflict | 11 | 330 | 10 |
| map | 3 | 112 | 9 | old-wan | 5 | 200 | 11 |
| plan | 2 | 83 | 9 | sd-wan | 8 | 281 | 11 |
| planes | 7 | 231 | 11 | tuesday | 9 | 293 | 11 |
| city | 5 | 153 | 9 | zero-trust | 11 | 392 | 11 |
| apis | 6 | 188 | 11 | patel | 9 | 350 | 11 |
| sdn | 7 | 226 | 10 | sase | 9 | 330 | 11 |
| quarantine | 6 | 203 | 11 | one-policy | 7 | 239 | 10 |
| sdn-nav | 8 | 279 | 11 | final | 5 | 224 | 11 |
| iac | 6 | 257 | 10 | next1 | 2 | 68 | 9 |
| playbook | 6 | 250 | 11 | homework1 | 4 | 132 | 11 |
| drift | 8 | 279 | 11 | | | | |
| upgrades | 8 | 268 | 11 | **total** | **164** | **5,789** | ≈ 33 min at 175 wpm, **≈ 36 min recorded** at 162 |

Continuous motion that also covers runs (not counted by the script, so not relied on): the cars in city and sdn-nav,
the Pkt streams (planes b1, b5; sdn b2; sdn-nav b3), the fleet sweeps (drift, upgrades), the tubes' flowing dashes
(sd-wan onward), the session bar's re-check ticks (zero-trust b7, patel b3), the class-plan's moving bar. Other motion
rules: one main mover per beat; each scene's set drawn from its first frame (rooms, the stack outline, the intersection,
the device row, the fleet, the commit line, the WAN sites, the LAN, the CheckGate); in-scene stage changes fire on the
beat's first cue word (city b2 / b3, apis b2, iac b2, playbook b5, conflict b7, patel b5–b6, sase b3, final b0); every
transition dissolves; no camera moves; never a ✕ and a ✓ on one object at once (the quarantined port's ✕ clears before
the port is reused; the device check in patel b3 turns from ✓ to red ✕ as the event itself, with the ✓ removed first).

**Number checks (Python `ipaddress` and arithmetic, scratchpad l18/p1/checks.py; every address, count and time in a
beat, the ready check and the quiz map):** 192.168.10.1 / .10 / .11 in 192.168.10.0/24 ✓ · 203.0.113.0/30 usable = .1
(R1 G0/1) and .2 (ISP) ✓ · 198.51.100.10 in neither R1 network → matches 0.0.0.0/0 (the default route) ✓ ·
192.168.50.10 in 192.168.50.0/24 (ConfigServer, gateway .1) ✓ · MAC 00:1b:63:84:45:e6 = 6 bytes; "MAC
00:1b:63:84:45:e6" = 21 characters ✓ · 300 × 5 min = 1,500 min = 25 h ✓ · 298 + 2 = 300 ✓ · 10:00 → 10:40 ✓ · 4% > 1% →
calls move ✓ · 15 ms < 60 ms ✓ · Part 1's pages 4,874 of 8,311 words = 59% × 90 min ≈ 53 min ("about fifty minutes") ✓.
**v2 checks (scratchpad l18/ed1/checks_v2.py, all ✓):** alignment item 9's 2001:db8:10:120::/64 is inside
2001:db8:10::/48 and overlaps none of :1: :2: :3: :11: :100: :ffff: (`ipaddress`) · conflict's three YAML lines ≤ 18
characters · the FeatureTracker's longest pill fits x 562–920 · the phone LabStrip strings fit ≈ 426 units · the dock chip
21 characters · the map aside 37 characters · HexTiles byte tiles on phones 8 × 46 + 7 × 12 + 20 = 472 (x 34–506, R3) · quarantine's
southbound lines are above y 330 wherever x ≥ 470 · tuesday's 8-row PolicyCard fits y 84–300 · the plan scene's
summary lines and heights (174 / 276) · 5,789 words ≈ 35.7 min at 162 wpm (v3); v3's own number and fit checks (37, all
PASS: the YamlCard lines, the banner text, the conflict diffs, tenants/sase phone strings, the moved coordinates) are in
scratchpad l18/v3/checks_v3.py.
**No IPv6 number appears in Part 1** (the brief's IPv6 checks are Part 2's; Part 2's file lists them).

## Pronunciation watch-list (Part 1, in context; the chapter list is in "Shared sections")
Phonemize every entry IN CONTEXT (its whole sentence) before recording; add SPOKEN fixes only where the reading is wrong.
- **Acronyms in this part's sentences:** "SDN, separates" (sdn b1: "S D N"), "SD-WAN, software-defined wide area
  networking" (sd-wan b0: the hyphen), "SASE, pronounced sassy" (sase b1: the SPOKEN fix for SASE must NOT also turn the
  word "sassy" into something else; the subtitle keeps "SASE, pronounced sassy"), "SSE, Security Service Edge", "the
  CASB" (one-policy b6: "kaz-bee"), "ZTNA versus a VPN" (final b4), "IaC" never spoken (shown only), "YAML" (playbook
  b1), "JSON" (apis b5), "REST APIs" (apis b4), "HTTPS requests: GET to read it, POST or PUT" (apis b4: the three verbs
  must be words, not spelled), "MPLS circuits", "PoPs" (sase b1: "pops"), "NFV", "NIST", "OpenFlow, NETCONF", "IPsec",
  "QoS" (existing "Q O S"), "5G" / "4G" ("five G" / "four G"), "LTE" (tuesday b8: "L T E"), "TCP and UDP", "ARP"
  (existing "arp"), "ISP", "HQ" (check "H Q", not "hq"), "R1", "G0/1" (planes b5: "G zero slash one"), "X-ray",
  "VoIP" not spoken (the video says "phone calls").
- **Names and words:** "FrontDesk", "WebHost", "Dr. Patel" ("doctor Patel"), "Dana", "Sam's", "Ansible", "Terraform",
  "Git" (hard g), "ios config" / "ios banner" (playbook b4: "I O S config"), "clinic routers", "add north imaging
  VLAN" (conflict b0), "idempotent", "orchestrator", "agnostic", "remediate", "microsegmentation", "multifactor",
  "authentication" vs "authorization" (zero-trust b7, final b4: the two must sound distinct; check the stress), "turn-by-
  turn", "zero-touch", "practice-management", "night-shift", "mid-stay", "two a.m." (drift b3: "two A M"), "ten
  o'clock", "ten forty", "four twelve" (patel b7), "VLAN forty".
- **Short cue words that must be spoken clearly** (they drive events): "No." (sdn-nav b3), "Nothing." (iac b4), "once"
  (quarantine b2), "five" (drift b0), "two" (drift b1), "SSE" (several), "link" / "app" (sd-wan b7's aid).
- **v2 additions (new words in changed SAYs; phonemize in context):** "multiprotocol label switching" (old-wan b1), "LTE,
  which is 4G" (tuesday b8: "L T E", "four G"), "or ZTNA" (patel b4: "Z T N A"), "runbook" and "step-by-step"
  (upgrades b3), "software image" (upgrades b1), "Sam, another tech" (conflict b3), "Z T N A" must not be read as a word,
  "the play" (playbook b2), "login banner" (playbook b4), "direct internet access" (tuesday b1), "SDN and SD-WAN
  together" (quarantine b5), "NFV runs functions as software" / "SDN's idea applied to the WAN" (final b4: "WAN" alone →
  "wan"), "Z T N A reaches one app" (final b4).

## Component changes (shared code, both parts; every chapter's frames that use them must be re-checked)
Numbered CC1–CC8 for both parts at reconciliation (v1.1: v1's CC1-8 … CC3-8 here and Part 2's CC-A … CC-E); **CC9 and
CC10 added at v2** (the motion review), and CC3 corrected. Part 2's file points here; its letters stay as aliases in its
scenes.
1. **CC1 · lessons.js PATHS `also` ranges and range labels** (v1's CC1-8 merged with Part 2's CC-A; reconciliation
   decision 4; Shared sections → learning path; the same block in both files): an `also` entry may be a number (as 1.7)
   or a `[from, to]` pair. `pagesStepLabel` prints a pair as "from–to" and also collapses consecutive single pages into a
   range, so both forms read "Read pages 1–3 + 5–8" and "Read pages 4 + 9–11" (1.7's "Read pages 5–10 + 12" and "11 +
   13" are unchanged: single extra pages); `pagesStepLast` takes the highest page of every entry (8 and 11);
   `classPlan()`'s `desc` lists each piece's headings ("A → B" for a pair); LearningPath.js marks the step done only when
   every page in every entry has been reached. With numbers only and no consecutive run, nothing changes (re-check 1.7's
   chapter page 1 checklist and class plans).
2. **CC2 · lessons.js registration:** `'1.8': [{ ...LESSON_NP_1_8, audio: AUDIO_NP_1_8, draft: true }, {
   ...LESSON_NP_1_8B, audio: AUDIO_NP_1_8B, draft: true }]`, `partTitle`s "Networks run by software" and "New wrappers,
   new addresses"; `CHAPTER_1_8_MAP` exported from ch-1-8-lesson.js; LessonPlayer.js imports np-1-8a.js … np-1-8e.js
   (they import np-1-8.js). `lessonIndex()` picks them up for scripts/lesson-qa.
3. **CC3 · StoryGlyph kinds** (np-1-6 StoryGlyph; adding kinds changes no existing frame; v2, motion S2: every icon the
   plans draw is now either an existing kind, a named substitute or one of these five): `gear` (a six-tooth gear:
   automation tools, the control plane's band glyph), `keycard` (patel b6), `dashboard` (a small panel with a chart line:
   the orchestrator panel's title-bar glyph, sdn b3's dashboard app), `moon` (a crescent: drift b6's night shift,
   upgrades b2's maintenance window, final b1's nightly check), `envelope` (zero-trust b2's phishing email, sase b4).
   **v1's list was wrong about `building`:** StoryGlyph has no `building` kind (it is a BrightMap / SiteBox node kind;
   StoryGlyph's fallback draws nothing), so city b1's office is an np-1-6 SiteBox outline with no name. **Substitutes
   (no new art):** a plug → StoryGlyph `power` (sd-wan b5, tuesday b6); a key / stolen password → StoryGlyph
   `padlock-open` (zero-trust b2); an ID card → np-1-2 Glyph `cardreader` (zero-trust b5); the phone push prompt → Glyph
   `tablet` + a "push" pill (zero-trust b5–b6, patel b1); a clock → StoryGlyph `stopwatch`; a product box → KIT
   `Parcel` (zero-trust b4); the suggestion bubble → StoryGlyph `speech` (conflict b7); the proof meter, the blueprint
   card, the risk meter and the DocCard's two cursors are scene-level shapes (rects and lines, no icon); the building
   block (playbook b4) and FlowView's compass (sdn b5) are dropped for text tags. Reused, no change: `magnifier`, `car`,
   `trafficlight`, `person2`, `paper`, `pencil`, `house`, `stopwatch`, `calendar`, `camera`, `coin`, `shield`,
   `prompt`, `xray`, `power`, `padlock-open`, `speech`; np-1-2 Glyph `stop`, `tower`, `coax`, `fiber`, `dish`,
   `deskphone`, `rack`, `fingerprint`, `balance`, `eye`, `lock`, `vm`, `tablet`, `disks`, `fork`, `swap`, `folder`,
   `globe`, `cardreader`. Part 2 needs no new kind (shared request R7: its StoryGlyph `xray` (v1.1 called it
   "film": StoryGlyph has no `film`), `prompt`, `loop`, `calendar`, `car` and Glyph `globe`, `vm`, `nat`, `tablet`,
   `swap`, `folder`, `rack` all exist; the open's fuel gauge and empty bucket are scene-level shapes in np-1-8c.js; if a
   later scene reuses one, it becomes a kind here).
4. **CC4 · np-1-7 `BlockLine` `tickFmt`** (Part 2's CC-B): an optional prop `v => string`, default `fmtV`, also used for
   `markers`' value labels, so Part 2's PrefixRuler (types) labels its ticks in hex ("2000", "fe80"). Nothing else
   changes; no 1.7 frame is affected.
5. **CC5 · subtitles keep spoken hex groups together** (Part 2's CC-C; accepted, reconciliation decision 6) — LessonAnims
   `NUM_WORD` / `keepNumbersTogether` / `phraseChunks`, all videos: a single capital letter A–F (case-sensitive) standing
   next to a number word counts as part of the spoken number, and "colon" joins number words the way "dot" does, so "two
   zero zero one, D B eight" or "C six three three, colon, six four zero A" never breaks across two subtitle phrases.
   Both 1.8 plans already pass with 0 hex splits on today's function (scratchpad l18/p2/chunks.mjs), so CC5 is a safety
   net for later edits. **Before it lands:** run the old and the new `phraseChunks` over the narration of every recorded
   video (1.1–1.7) and both 1.8 parts, desktop 9 / 90 and phone 8 / 72, and diff the phrases (the 1.5 lesson); accept it
   only if no existing phrase changes for the worse (over budget, a new 1–3-word orphan, a number split differently). If
   one does, the letter rule applies only to lessons that opt in (`lesson.hexSubtitles: true`).
6. **CC6 · class-plan homework `footNote` with six rows** (Part 2's CC-D; accepted, reconciliation decision 7): the 1.7
   footNote sits at phone y 552 / 578, which six 80-unit rows (y 118–598) cover. On phones it takes 1.7's CC3 labPanel
   auto-top rule: top = max(default, last row's bottom + 14), here baselines y 616 / 640 (nothing below 640). Part 2's
   homework is the first with six rows. Desktop: with rh 66 the rows end at y 512 and the note's baseline would be about
   y 530, inside the 24-unit edge margin: CHECK at build and, if so, use rh 62 (rows y 116–488, note baseline y 512).
   Five rows or fewer: unchanged (no 1.7 frame is affected).
7. **CC7 · (optional) np-1-2 `Glyph` kind `phone`** (Part 2's CC-E): a narrower rounded rect with a speaker slot for
   Dana's phone (Part 2 uses `tablet` until then). Adding a kind changes no frame.
8. **No change** to part-map (two cards, as 1.4; `wrapItems` off; `recap`, `doneCues`, `chapterPill`, `aside` exist; v2:
   the aside text is one string on both layouts, so no `{ d, p }` support is needed), class-plan (`doneSummary`,
   `laterSummary` (it already splits parts on " · " and wraps, so plan b1's per-lab parts need no change), `labPanel`,
   `pagesDesc`, `rowPulse`, `rowGlyphs`, `previewRows`, `lineCues`, `labDesc`, `rowDesc`, `subCues`, `descAppend` all
   exist), title-icons, TicketCard, DanaBubble, LogLines, MsgLadder, PacketBar, LabStrip, StepList, LookAlikes, Fabric,
   AddressCard, AddrGrid, BitCells, PlanBar (Part 2's MtuBar wraps it), Whiteboard (`deck`). np-1-8.js wraps them; it
   does not edit them. (v2: header-fields and LanMap DO change, CC9 and CC10.)
9. **CC9 · header-fields `ruler`: per-group cues, phone rows, a short label, a total** (v2 decision 14, motion M4,
   shared request R4; Part 2 headers b3; np-1-1.js). Today the ruler fills each row on ONE cue (`A.p(r.cue, 0.9)`),
   always on one row, with the row label end-anchored at x0 − 14 (desktop x0 170, phone x0 92) and the plain box count
   at the row's end. Add, all optional (none set → today's behaviour, so 1.1's frames don't change):
   `rows[].groupCues: [cue, …]` (one per group: each group's boxes fill left to right in 0.4 s on its own cue, the
   group's label + underline drawing with it); `rows[].pWrap: 25` (phones: the row wraps after box 25 into two rows of
   25, boxes 17 units wide at x 40–490, row pitch 64, each row's group labels under it, and the row label moves ABOVE
   row 1, start-anchored at (40, row 1 top − 12), 19 / 900); `rows[].total = { text, cue }` (the count at the row's end
   is replaced by `text`, typed on `cue`: desktop at x0 + n · bw + 10, phone end-anchored at (500, row 2 + 46)). The
   desktop row label must fit its lane: ≤ 4 characters at 24 ("Wrap" ≈ 55 units → x 101–156; v1's "VXLAN wrapper"
   started off frame). Part 2's headers b3: `groupCues: ['fourteen3', 'twenty3', 'eight3', 'eight3k2']`, `pWrap: 25`,
   `label: 'Wrap'`, `total: { text: '= 50 bytes', cue: 'fifty3' }`. Re-check chapter 1.1's ruler frames (tcp-fields /
   ip-fields) after the change.
10. **CC10 · LanMap `addr2`: a second address line** (v2 decision 14, motion M5, shared request R5; Part 2 dual-stack;
    np-1-7.js). Today LanMap has one address line (`addr` at `addrY`). Add `nodes[id].addr2` (text) + `addr2O` 0…1 +
    `addr2Hi`: a second mono-19 line under the node's address tag, at addrY + 24 desktop / addrY + 22 phone, centred like
    `addr` (R1: start-anchored at r1Lbl + [0, 24]), drawn ONLY for nodes that pass an `addr2`, so WebHost (IPv4-only in
    Part 2's story) never gets an IPv6 line and every 1.7 frame is unchanged. Part 2's dual-stack b1–b4: layout `'full'`
    with `nodes: { cloud: { o: 0 }, WebHost: { o: 0 }, newPC: { o: 0 } }`, every device's addr2 "+ IPv6" on «IPv6», R1
    "…:1::1" and Records "…:1::10" on b2's words (desktop full: addrY 468 → addr2 492 ≤ 516; phone 394 → 416); full
    addresses typed in a card lane. no-broadcast and slaac use layout `'mini'` (no change needed).

## Shared requests from Part 2 (v2; scratchpad l18/shared-requests-p2.md, R1–R7) — all merged
Part 2's editor filed seven requests while applying the reviews; each is merged into the spec above (Part 2's file cites
them as "per shared request R<n>"):
- **R1 · FeatureTracker `line: true`** — merged (FeatureTracker spec): in the one desktop home, all `n` slots as one line
  of numbered pills (Part 2's three tools); phone `pLayout: 'row'` at `pY: 640` kept; Part 2's callback chips
  start-anchor in the top lane's left half. Default false, so Part 1's dots + pill are unchanged.
- **R2 · ClinicWan, fewer Part 2 props** — merged: site `tag` / `ring` and `tunnels[].ends` / `label` dropped from the
  shared spec (Part 2 draws them scene-level with `clinicGeo` and `.link`); `tunnels[].route: 'link'`, `enc: false` and
  the three `p2p` links kept; p2p `labelAt { d, p }` added. HQ's name position confirmed: desktop [516, 138, 'start'],
  phone [234, 128, 'end'].
- **R3 · HexTiles** — merged: the phone pitch 84 under `side: 'left'` brackets (matches phone M16, already in v2), byte
  tiles at R3's geometry (phone 46 × 52, x 34–506; R3's 472-unit row replaces this file's first draft of 460, since it
  keeps all seven colon gaps inside the margin), `grow[i]`, `newTag[i]`, `pair`.
- **R4 · CC9** — merged under Part 2's names (`groupCues`, `pWrap: 25`, `total { text, cue }`, the "Wrap" label; this
  file's first draft said `pRows`).
- **R5 · CC10** — merged (`addr2`, `addr2O`, `addr2Hi`; + 24 desktop / + 22 phone; R1 start-anchored).
- **R6 · WrapBar vertical `h` + KIT Chip for the travelling packet** — merged; consequently this file's draft `fold`
  option is withdrawn (no scene needs it) and every mention of it removed.
- **R7 · CC3 wording** — merged ("film" is StoryGlyph `xray`; Part 2's kinds all exist).
None declined.

## New components (build risk and what each reuses)
| Component | Scene(s) | Risk | Reuses / notes |
|---|---|---|---|
| ClinicWan + clinicGeo (shared) | open, quarantine, old-wan, sd-wan, tuesday, sase, one-policy, final (+ Part 2's tunnel) | **High** (motion review) | two layouts (`rooms`, `wan`) on SiteBox, Dev, Link, Hull, Tube; v2: ONE fixed `wan` map (PoP-H beside HQ, HQ's name beside its house, the `cloudAt` / `cloudMove` match cut, `fwLink`, the X slot's `nameAt`); the most-used drawing: build and lint first, desktop + phone, every option on at once (one-policy b3's state and Part 2's tunnel b2) |
| Laptop (shared), AlertCard (np-1-8a, exported) | open, quarantine, final; patel, sase, one-policy; Part 2's eui64 b0 | Low | the TicketCard look with a dock-to-chip; a small laptop outline |
| PlaneStack (np-1-8a, exported) | planes, city, sdn | Medium | three bands with label typing, chips, split and lift; the `mini` badge; v2 phone bands 72 tall with a label line and a chips line, `tableAt` |
| CtrlMap (np-1-8a, exported) | sdn, quarantine, sdn-nav, final | **Medium-high** | device row + controller (+ cluster) + app row + layer bands + two API arrows + falling rule chips; v2 geometry (devices from x 340, phone one southbound arrow to a bracket) |
| PolicyCard (np-1-8a, exported) | quarantine, tuesday, one-policy | Low | typed rows; `{ d, p }` rows |
| FeatureTracker (shared) | playbook, drift, upgrades, git, conflict, sd-wan, zero-trust; Part 2's dual-stack … which-tool | Medium | v2: one desktop home (the top-right line) + the `card` list (sd-wan b7) + `header` (Part 2); phone dots + the 2.5-s pill; lint with the 32-character pill |
| Fleet (np-1-8a) | open b4, drift, upgrades | Low–medium | 300 tiny glyphs with per-cell states and a row-by-row sweep; lint the phone 15 × 20 grid at cell 20 |
| WrapBar (shared, on PacketBar) | sd-wan b1, one-policy b0 (+ Part 2's VXLAN and 6in4) | Medium | wrap/unwrap animation and the vertical phone form (`h` honoured, R6); v2: absorbs WrapChip's building and peeling (`along` at full size); Part 2 is its main user: lint Part 2's states too, then freeze |
| HexTiles (shared) | Part 2: hex, shorten, expand, prefixes, slaac, eui64, nat64 | **High** | spec reconciled here (Part 2's); v2: byte tiles with `grow` / `newTag` / `pair` (absorbs MacTiles, R3) and the phone pitch 84 for bracket labels; Part 2's New components lists every state to lint first |
| CC9 header-fields ruler, CC10 LanMap `addr2` | Part 2's headers, dual-stack | Low–medium | optional props; re-check 1.1's ruler frames and every LanMap scene of 1.7 (no `addr2` → unchanged) |
| HuntLog, CityGrid, NavApp, FileCard, YamlCard, ReportCard (np-1-8a) | open, city, sdn-nav, iac, playbook, drift | Low–medium | LogLines-based logs and code panels (YamlCard: indent guides + "↳" wraps on phones); an intersection with looping cars; a road grid with routes |
| CommitGraph, DiffCard, DocCard (np-1-8b) | git, conflict | Medium | a main line with dots, a branch that splits and merges, two-branch conflict; diff lines without red/green |
| MeterChip, Castle, CheckGate, HotelKey, SseStack (np-1-8b) | sd-wan, tuesday, zero-trust, patel, sase | Low–medium | a three-row meter; a crenellated Hull wall (v2: around LanMap `mini` on desktop, the gate at the bottom on phones); a gate with a three-row check list, a bracket and a session bar; a corridor of doors; an opaque four-slot card |
| tuesday's North close-up inset (np-1-8b, scene-level) | tuesday b2–b5 (desktop) | Low | an opaque card with North's edge large and two labelled lanes (v2, motion S11) |
| `laptop-hunt` … `final-1-8` (scene builders) | all | Medium | each scene's Set + per-beat SHOW from this plan |

Suggested build order: np-1-8.js first (clinicGeo + ClinicWan, Laptop, FeatureTracker, WrapBar, HexTiles: each
linted alone, desktop + phone, with every option either part uses and the longest text any scene gives it, then frozen)
→ CC1, CC3, CC4, CC9, CC10 (CC5 only after its subtitle diff; CC6 before Part 2's homework) → Part 1's cross-file drawings in
np-1-8a.js (PlaneStack, CtrlMap, AlertCard, PolicyCard) → the five scene files in parallel, one builder each (np-1-8b
needs np-1-8a's exports; np-1-8e needs np-1-8c's MtuBar and WB_DECK_18B and np-1-8d's HexTable).

## For the build (checks the plan can't settle)
1. **phraseChunks on every SAY** (desktop 9 / 90, phone 8 / 72): done in v1 with the real function (0 over, longest 72,
   0 splits). Re-run on any SAY changed after this plan; reword rather than add commas.
2. **First preview capture, lint these first:** ClinicWan `rooms` on the phone (three rooms y 76–460, the AlertCard /
   HuntLog lower band, the top-lane dock chip "Alert · MAC …84:45:e6") and `wan` with edges + towers + PoP-N / PoP-H /
   PoP-S + tunnels + the road laptop + the services card all on (one-policy b3, both layouts), HQ's name beside its
   house; the YamlCard on desktop with lines 5 and 7 at full length (58 / 61 characters at mono 20 inside x 40–920) and
   on the phone with the 11 indented lines (guides continuous); the sd-wan b3 link-type bubble (desktop r 80 at (110,
   200), phone r 66 at (130, 230), five glyphs on the rim); the zero-trust b5 context strip (phone two rows of three)
   and the phone castle with its gate at the bottom; final b4's LookAlikes `cards` (7 cards; phone two pages, 4 + 3);
   the FeatureTracker line with its longest pill (desktop x ≈ 466–920) and the phone dots + pill under a top-lane tag;
   patel's CheckGate desktop (resources at (840, 260 / 350 / 440) with labels under them); the planes packet lane (R1 on
   it at desktop (300, 440) / phone (270, 540)); tuesday's North inset and the 8-line PolicyCard at x 590–920.
3. **Class plan and path changes:** verify `classPlan()` with the 1.8 PATHS gives the 8 rows, the intro draws the
   summary at 148 / 204 centred, and Lab 25's short name is "The Golden Config" (title before its colon).
4. **The `predict` objects** for G1–G3 are in their beats' SHOW lists; check with scripts/lesson-qa static that each is
   answered in the next beat.
5. **Pins:** eight narrated exam pins (planes b6, sdn b6, sdn-nav b7, drift b7, upgrades b7, conflict b10, zero-trust
   b10, one-policy b6), all `at: 'top'`; check each card's text (derived from `say` minus "On the exam:") fits the card
   on the phone (the longest, upgrades b7, is 143 characters ≈ 5 lines at 19; sdn-nav b7 grew at v2 to ≈ 150). Motion
   CHECK (v2): confirm stillscan treats a narrated pin as moving (its subtitle advances). If it doesn't, the longest
   pins (upgrades b7, sdn-nav b7, zero-trust b10) type their card text in on the narration.
6. **Alignment:** item 1 is optional; items 7–9 are SHOULD and land with Part 2's video (item 7's text is what
   nat64 b1 shows); none is MUST for Part 1 (Chapter and lab alignment).
7. **Code the plan assumes exists (checked in teach.js and the kit, 2026-12-18):** part-map `aside`, `brightenCues`,
   `peekCues`, `doneCues`, `moveCue`, `nextItemCues`; class-plan `laterSummary` (+ glyphs), `pagesDesc`, `rowPulse`,
   `rowGlyphs`, `previewRows`, `labPanel` (no `lab` read); np-1-6 StoryGlyph `magnifier`, `car`, `trafficlight`,
   `person2`, `paper`, `building`, `house`, `stopwatch`, `calendar`, `camera`, `coin`, `shield`, `prompt`, `xray`;
   np-1-2 Glyph kinds listed in CC3; np-1-3 `Tube`, `Person`, `LockBadge`, `MapPin`; np-1-4 `LogLines`, `MsgLadder`,
   `PacketBar`, `LabStrip`; np-1-7 `StepList`, `LookAlikes`, `LanMap` (`mini`, node opacity), `PlanBar`; np-1-6 StoryGlyph
   `power`, `padlock-open`, `speech`, SiteBox (as the city office); np-1-2 Glyph `cardreader`; KIT `Parcel`,
   `DanaBubble`, `TicketCard`. (v2: StoryGlyph `building` does NOT exist, contrary to v1.) New code: CC1, CC2, CC3's five
   kinds, np-1-8.js, np-1-8a.js, np-1-8b.js (Part 2: CC4–CC7, CC9, CC10 and np-1-8c/d/e.js).
8. **After any SAY change in either file,** re-run both planners' checks on both files: scratchpad l18/p2/p2check.py
   (word + beat keys, the chapter convention), l18/p1/plancheck.py, and the real `phraseChunks` (l18/p1/chunks.mjs,
   l18/p2/chunks.mjs).

## Notes for Part 2 (decisions made here; updated at reconciliation, v1.1)
- Part 1 DEFINES (Part 2 uses, never re-teaches): plane, API, REST, JSON, controller, northbound / southbound, overlay
  (sd-wan b1), edge, orchestrator, local breakout, policy decision / enforcement point, least privilege, PoP, playbook,
  inventory, idempotent, drift, compliance, commit, branch, merge request, central repository. Part 1 does NOT define
  underlay, encapsulation of frames, VNI/VTEP, MTU overhead, hex, IPv6 or anything about the IPv4/IPv6 tools; Part 2's
  defining beats are listed in "Spoken-number and vocabulary conventions".
- **Callbacks between the parts (each checked v1.1 against a real beat):** the infected laptop's MAC
  **00:1b:63:84:45:e6** is page 9's EUI-64 MAC, and Part 2's eui64 b0 names the scene ("the infected laptop from the
  start of last class" → open) and draws the same Laptop; SD-WAN's overlay (sd-wan b1) → Part 2 vxlan-wrap b1 ("You met
  the word overlay last class, with SD-WAN"); ClinicWan `wan` → Part 2's tunnel (the same three clinics in the same
  places); Part 2's map b0 recalls "one controller" (sdn, quarantine), "configurations live as files in Git" (git,
  conflict) and "SASE puts SD-WAN and cloud security together" (sase b2–b3); next1 b1 names Part 2's four map items in their
  order ("VXLAN … how to read and shorten its addresses, its prefixes and address types, how a device builds its own
  address, and how IPv4 and IPv6 get along"), and Part 2's map b1 lights the same four in the same order.
- **Part 1's homework says** pages 1–3 + 5–8 ≈ 50 min, no Packet Tracer, "Labs 23–25 come after class 2", and that Lab
  25 practises Part 1's backups / drift / versions by hand. Part 2's homework b3 says Lab 25 opens the file Lab 24 saves
  ("so keep them in order") and recalls Part 1 in one line ("It's last class's drift checks and saved versions, done by
  hand"); its plan b2 says "It practices last class's habits by hand". Part 2's pages ≈ 3,437 of 8,311 words ≈ 37 min.
- The map, the learning path, the class-plan intro, the cue-key and colour conventions, the pronunciation list (with the
  hex rule), the shared components and the component changes are in this file and apply to both parts (reconciled v1.1).
- **v2 (the five plan reviews), what Part 2 inherits:** ClinicWan's `wan` map is fixed (tunnel uses the same positions;
  HQ's name beside its house; PoP slots N / H / S, none used by Part 2); the FeatureTracker's desktop home is the
  top-right line in every scene (Part 2's tools row included; `pLayout: 'row'` / `'stack'` on phones, `header` for
  which-tool); WrapChip and MacTiles are dropped (WrapBar `along` / `peel` / `fresh` / `lid` / vertical `h` + a KIT
  `Chip`; HexTiles byte tiles with `grow` / `newTag` / `pair`); text never scales; the LabStrip band is desktop y 452 / phone y 576; CC9
  (header-fields ruler `groupCues`, `pWrap`, `total`, a ≤ 4-character label) and CC10 (LanMap `addr2`) are specified;
  HexTiles' phone row pitch opens to 84 under bracket labels; alignment item 7 now drops "legacy.example" from the
  chapter, so nat64 shows WebHost on both layouts; "Shared requests from Part 2" (below) answers every request Part 2
  filed.

## Self-check against the build rules (docs/video-build-standard.md)
**Teaching**
- [x] Every major idea: what → how step by step → a Brightwater example → a second example or angle → why it matters.
  Planes (three bands → one change on R1 → the city + where it breaks → the SSH lockout → "they can fail separately");
  APIs (CLI for people → request/reply → REST verbs → R1's JSON → "this is how controllers talk"); SDN (separation →
  layers + APIs → the five-step policy change → the quarantine → the navigation app + controller-down → NFV → on the
  job); IaC (files → imperative/declarative → idempotent G2 → tools); playbook (line by line → templates → reusable
  tasks); drift (300 routers by hand vs by playbook → drift → compliance → remediate → Lab 25); upgrades (seven steps →
  staged); inventories (static vs dynamic → autoscaling); source control (commit → repo → branch → merge request → the
  North VLAN with Sam's conflict → automatic merges → the shared document + where it breaks → Lab 25); SD-WAN (the old
  hairpin → edges/overlay/orchestrator → four features → Tuesday at North G3 → a fourth clinic → exam phrases); zero
  trust (castle → never trust → three ideas → PDP/PEP → Dr. Patel incl. revocation → VPN vs ZTNA → microsegmentation →
  the hotel + where it breaks); SASE/SSE (security stuck at HQ → PoPs → SASE = SD-WAN + SSE → four services with
  examples → one request → Brightwater → trade-off). Why it matters: the job lines (sdn-nav b6, upgrades b6, one-policy
  b5) and eight exam pins.
- [x] Teacher voice: first person, mix-ups named first, memorize-with-an-aid and what-can-wait said, check-ins, a
  spoken half-time point, three spoken guesses answered in the next beat with praise (Predicts).
- [x] Class framing: part-map (two parts), class-plan intro, homework with every row; Part 1 has no lab rows, and the
  homework says so and why.
- [x] Facts match the chapter and labs (Addresses and names; alignment items 1–11, none MUST for Part 1).
**Said → shown**
- [x] Every number, term, step and comparison has a cue and a picture (SHOW lists); "one action, in one place, in
  seconds" is paid off on screen (quarantine b3–b4: one PolicyCard row, one rule chip, the rule following the laptop, the
  struck-through hunt log); the predicts' answers are drawn (G1 packets keep flowing; G2 "changed: 0"; G3 the call
  gliding to 5G while the upload stays).
- [x] Nothing appears before its word; sequences have durations (typed lines ≤ 1.2 s, Pkt runs 1.2 s, hops 0.6 s,
  sweeps ≤ 1.6 s).
**Motion**
- [x] One main mover per beat; sets drawn from frame 1; ≤ 11 words between events in every scene (script); red faults
  only, amber for change/trap, no layer colours; dissolves; no camera.
**Phone**
- [x] Designed first: every scene's Phone line; the top lane one chip at a time; ClinicWan's phone geometry (v2: PoP-H,
  HQ's name beside its house, the farm and road laptop by PoP-S, towers clear of the edges); the YamlCard's 11 indented
  lines (≤ 41 characters, no gutter, guides continuous); FeatureTracker dots + the 2.5-s pill with nothing above y 108;
  label floors ≥ 19; no text ever shrinks (v2); every phone subtitle chunk ≤ 72 characters (real phraseChunks). No half-empty frames: the plan scene's rows are centred, the homework's practice panel
  fills the lower half.
**Marks**
- [x] None planned; if the stillness scan finds a gap, marks follow the 3-mark rule.
**Cues and timing**
- [x] Scene-scoped keys, 0 duplicates, 0 missing (script); sfx point at cue keys; every predict answered aloud in the
  next beat.
**Homework hand-off**
- [x] The pages row and the practice panel say what to read, for how long, and what to do while reading; "No Packet
  Tracer tonight" is said and shown; Lab 25 is pointed to where its ideas are taught (drift b6, conflict b9), with the
  file it opens / saves on its LabStrip; Part 2's homework owes every lab's number, name, start file and time.
- Fixed during the self-check: the first run's 40 duplicate or missing cue keys (renamed with →key, #n corrected), more
  than sixty runs of 12–21 words without an event (each now has a named event on a spoken term), one phone subtitle chunk of 81 characters (drift b4
  reworded), the playbook's code lines (58 / 61 characters) that didn't fit the first YamlCard (now full width on desktop,
  wrapped per key on phones), sd-wan's ninth pin dropped (the memory aid and tuesday b8 already teach the four features).

## Review log
**DRAFT v1 (2026-12-18).** Written from pages 1–3 and 5–8 of src/data/guides/network-plus/ch-1-8.js,
ch-1-8-practice.js (pretest, page checks and quiz items mapped above), objectives.js (1.8's 22 leaf bullets), Labs 23–25
in network-plus-guide.js (Lab 25 in detail: lines 3940–4089), the 1.8 section of docs/network-plus-video-plan.md,
docs/video-build-standard.md, docs/video-review-panel.md (through Chapter 1.7), and the 1.7 / 1.6 / 1.4 plans as
models. Holds the shared sections for Part 2 (map, path, class-plan intro, conventions, pronunciation, np-1-8.js specs,
component changes, alignment list). Every number checked (l18/p1/checks.py); cues, keys and stillness runs checked
(l18/p1/plancheck.py: 0 problems); every SAY through the real phraseChunks (l18/p1/chunks.mjs: 0 over budget). Awaiting
reconciliation with Part 2's draft (v1.1), then the five-reviewer plan review (stage 2).

**Reconciliation (v1.1, 2026-12-18).** The two DRAFT v1 plans made into one game plan (Shared sections →
"Reconciliation decisions" 1–9; scratchpad l18/RECONCILE_BRIEF.md). In this file: status DRAFT v1.1 (reconciled); the
intro and a new **"Reconciliation decisions"** block; **"Chapter and lab alignment (both parts)"** is ONE numbered list
of 11 items (A1–A6 → 1–6, Part 2's C1–C5 → 7–11) with file, line, problem and the exact old → new text (item 9, South's
/64, re-solved as the smallest edit: one string in Lab 23 step 6's verify text, so the chapter and both labs agree;
checked with `ipaddress`), plus V6–V10 (Part 2's video-only choices) after V1–V5; the **Files** block lists all five
scene files with their scenes, ≈ words and drawings (np-1-8.js = ClinicWan, Laptop, FeatureTracker, WrapBar, HexTiles;
Part 1's cross-file drawings AlertCard, PlaneStack, CtrlMap, PolicyCard live in np-1-8a.js and are exported to
np-1-8b.js; `upgrades` moved from np-1-8b to np-1-8a to even the halves: 2,406 / 2,755 words); the **cue-key
convention** is now word + beat number for both parts, and every key an option list or chime names is written
explicitly; the colour rule names Part 2's red events; the **map** carries Part 2's items in its teaching order
('VXLAN', 'Reading IPv6 addresses', 'Prefixes, types and EUI-64', 'Getting from IPv4 to IPv6'), the recap chips are
settled, and both parts' item cues are listed; the **learning path** says the PATHS block is identical in both files
(pair form) and CC1 collapses ranges; the class-plan intro's Part 2 rows are confirmed; the vocabulary conventions list
every term Part 2 defines and where; the **pronunciation watch-list** has the chapter's hex rule (digit by digit, prefix
lengths decimal, never "eleven" for hex 11, the letter A → "eh" and the other hex-letter SPOKEN fixes) replacing v1's
"two thousand one" / "F E eighty" readings; **"Shared components (np-1-8.js) — reconciled"**: Part 2's HexTiles spec
replaces the provisional one (plus `colonO`, `fill`, `digitMarks`, `sweep`, a two-line `short`), ClinicWan gains
`clinicGeo().link`, site `tag` / `ring`, `p2p` labels and `tunnels[].route: 'link'` / `ends` / `label` (Part 2's tunnel
now uses it), FeatureTracker gains `layout: 'header'`, `numbered`, `pulse`, `cross`, `pLayout` / `pY` (Part 2's tools
row now uses it), WrapBar gains per-block `p` / `fresh` / `peel` / `lid`, `bracket.text`, `h`, `bw`, `along`, and the
Laptop is shared (Part 2's eui64 b0); **Component changes** renumbered CC1–CC8 for both parts (CC1 = v1's CC1-8 + Part
2's CC-A; CC4 BlockLine `tickFmt`; CC5 hex subtitles, accepted with the subtitle diff before it lands; CC6 the six-row
homework footNote; CC7 optional `phone` Glyph); New components, the build order, For the build 6–8 and Notes for Part 2
updated (every callback checked against a real beat). **Narration touched (SAY): next1 b1 only** ("Then IPv6: how to
read and shorten its addresses, its prefixes and address types, how a device builds its own address, and how IPv4 and
IPv6 get along", so Part 2's four items are named in item order; cues «read→n2», «prefixes→n3», «builds→builds»,
«along→n4»; 64 → 68 words, longest quiet 9 words). SHOW-only (explicit keys, no new events): map b0 / b2, plan b0 / b1,
quarantine b4, tuesday b4, final b3, next1 b0, homework1 b0–b3; next1's visual lists its brightenCues. Re-checked:
l18/p2/p2check.py (word + beat) and l18/p1/plancheck.py both 0 problems (5,562 words, 164 beats, longest run ≤ 11 in
every scene); the real `phraseChunks` (l18/p1/chunks.mjs, l18/p2/chunks.mjs): 0 over budget, 0 splits, longest phone
chunk 72. No number in a Part 1 beat changed.

**v2 (2026-12-18): all five plan reviews applied** (/tmp/lesson-review/plan-1-8/review-{sme,teacher,beginner,motion,
phone}.md; scratchpad l18/EDITOR_BRIEF.md). Part 1's editor also rewrote the shared spec and the CC list from every
component finding in all five reviews and merged Part 2's requests (l18/shared-requests-p2.md). Narration changed in 25
beats (5,562 → 5,786 words, still 164 beats and 26 scenes); every changed SAY went through the real phraseChunks (0 over
budget, longest phone chunk 72, 0 splits) and l18/p2/p2check.py (0 problems, longest run ≤ 11 in every scene). Every
number touched was re-checked (l18/ed1/checks_v2.py, `ipaddress` for alignment item 9).

*MUST-FIX, by reviewer → what changed:*
- **SME M2** (policy-based authentication pinned to identity only) → patel b1 SAY: "All three together are
  policy-based authentication" after identity, device and context; a bracket over the three check rows carries the tag.
- **SME M3 / teacher M2 / motion M8** (offline routers shown as compared and failed) → drift b3: the compare card has a
  title ("offline router (dashed)" → "South"), South's NTP line returns to NEW; drift b4: "differences: South" + neutral
  "2 unreachable: not checked", the dashed cells get "?", «fails» flags South only, "fails: 1 · not checked: 2"; b5 flags
  the two once online; a leader ties "South" to one fleet cell.
- **SME M4** (one diff line vs "three lines added"; decided: SME's version) → conflict b1 types three YAML lines (`- vlan:
  40` / `name: Imaging` / `room: X-ray`), b2's "+3 −0" with the three lines glowing, b3 Sam's `name: Xray`, the conflict on
  the `name:` line only, b4–b5 "name: Imaging" / "name: Xray". **Beginner M1** (say "one line") is declined by that
  decision: three visible lines make the SAY true and show that matching lines (vlan: 40) don't conflict.
- **Teacher M1 / beginner M2 / motion M2** (feature two never said or shown) → drift b3 SAY "the second feature on the
  exam's list"; the FeatureTracker is in drift's Set, slot 2 types on «second» and ✓ on b4 «compliance»; upgrades' Set
  is now true as written.
- **Teacher M3** (ordered tasks sound imperative) → playbook b3 SAY adds "That's the declarative idea: each task names a
  result, not keystrokes, even though the tasks run in order" with its tag; SME S3's iac b4 line ("Each task describes a
  state, not keystrokes") set it up.
- **Beginner M3** (this app's question templates) → playbook b5 SAY: "like a form letter with each person's name dropped
  in", drawn as a "Dear {{ name }}," card whose blank flashes three names.
- **Motion M1 / phone M3 / phone M1 / phone M9** (ClinicWan) → one fixed `wan` map (v2 decision 10: tuesday's shift
  gone, old-wan → sd-wan is a declared match cut with the cloud sliding on sd-wan b0 «wide»), PoP-C replaced by PoP-H
  beside HQ (one-policy b3: HQ → PoP-H), HQ's name beside its house, old-wan's firewall ON the link (`fwLink`), the farm
  and the road laptop placed by PoP-S on phones, phone towers moved off the edges, sase b2's lines and card in the freed
  lower band.
- **Motion M2 / phone S1** (FeatureTracker homes) → one desktop home, the top-right line (decision 11; spec rewritten:
  `line` / `card` / `header`, phone dots + a 2.5-s pill, nothing above y 108); every tracker scene's Set says so; sase
  no longer lists a tracker; sd-wan b7's full list is an opaque card on «remember».
- **Motion M3 / phone M12** (LabStrip band) → the code default (decision 12) in drift b6 and conflict b9, full width with
  the cards faded; phone `{ d, p }` strings that fit.
- **Motion M4** → CC9 (header-fields ruler) specified; **motion M5** → zero-trust on LanMap `mini` (desktop) / `full`
  with cloud, WebHost and newPC off (phone), and CC10 (LanMap `addr2`) specified for Part 2.
- **Motion M6 / phone M5** (planes) → a new Set: R1 on its packet lane (desktop (300, 440), phone (270, 540)), the stack
  full width on phones with 72-tall bands (label line + chips line), the mini table under the data band, the full S* row
  on phones, "R1's three jobs" as a heading on phones; PlaneStack defaults updated.
- **Motion M7 / phone M10 / phone S28** (quarantine) → controller (680, 110), PolicyCard x 470–920 y 330–420 under every
  southbound line, the alert as the top-lane dock chip on both layouts, the CLOSED stamp across the chip's centre, the
  hunt-log ghost as ONE struck line, phone lines only under travelling chips, the b5 flows drawn over the dimmed rooms
  (straight video arrow, dashed backup arc).
- **Motion M9** (sdn-nav) → the controller stays dark after b3 (a "when it's back: changes resume" tag), panel 200 × 240,
  b1's tag fades on b2, b5 clears the panel and mini, b6 uses the card's SDN picture.
- **Motion M10 / phone M6 / phone S17** (open b4) → new «picture→pic4» clears the log and docks the card; the rooms fade
  to 0 in place (no shrink); the Fleet fills alone; the promise chip in the empty column.
- **Motion M12** (patel) → resources at (840, 260 / 350 / 440) with labels under, the check list x 540–920 y 70–210 with
  the device row on two lines, b1's tag under the gate, b4's VPN panel on the LEFT.
- **Motion M15 / phone M18** (city) → b2 minis above the routers; b3 fades the tags and places the switch and PCs; b4's
  lift on «live» ends at sdn's box (sdn `enter: 'match'`).
- **Motion M16** (sd-wan) → the orchestrator is a panel (desktop x 620–860 y 84–184; phone x 380–516 y 112–172); b3's
  link types on a callout bubble with a leader to North's edge; the WrapBar fades on b2 «central».
- **Motion M17** (sdn layers) → CtrlMap devices from x 340, controller (550, 270), names left of badge 1, arrows end at
  the badges, the b0 chip fades on «separates»; phone one southbound arrow to a bracket (spec updated).
- **Motion M18 / phone M13** (conflict) → `enter: 'match'` from git's last frame; desktop card lane x 470–850 with North at
  (900, 160) and the branches kept left of it; the conflict card in the card lane (phone y 500–610); phone branches at y
  170 / 230 / 290.
- **Motion M19 / phone M24** (apis) → b2 clears both lanes, the grid replaces the prose, the URL chip at (710, 96), the
  JSON card in the left lane (phone where rows 1–2 were), phone rows 40 apart, the chips inside the frame, config lines
  ≤ 18 characters.
- **Motion M20** (one-policy why-chips) → the right strip y 96–216 after the WrapBar and services card fade.
- **Motion M21 / phone S18** (iac) → cards x 60–360 / 390–700, the gear to (760, 270), router names under, the declarative
  line on two lines; phone file → gear → routers flows straight down.
- **Phone M2 / M6** (one-policy's shrunk strip inside a PoP) → a fresh services card beside PoP-S (desktop) / a 2 × 2 card
  (phone b3), and a composed request row on phones for b0–b2.
- **Phone M7** (castle gate off the phone frame) → the gate and its firewall at the wall's bottom (270, 420); home, cloud
  app and slots below the wall.
- **Phone M8** (tuesday's fourth clinic below y 640) → X at (270, 590) with its name beside it; the PolicyCard collapses to
  a top-lane chip.
- **Phone M16 / M21** (HexTiles on phones) → the shared spec's phone pitch 84 for bracket rows and the byte mode's phone
  geometry (merged with Part 2's R3).
- **Phone M17 / motion S14** (old-wan's app chips) → beside / under the cloud, never inside; MPLS labels at 65% along the
  links.
- **Phone M19** (playbook b5 copies) → three stacked one-line copies on phones.
- **Phone M20** (drift's compare card) → lines ≤ 17 characters, the card y 500–640, b3's chips in the right strip.
- **Phone M23** (upgrades) → step 6 "6 Confirm links, neighbors, routes" (keeps the spoken "neighbors"), the dynamic card's
  title on two lines.
- Part 2's MUST-FIXes (SME M1, M5; teacher M4; motion M11, M13, M14, M22–M25; phone M4, M11, M14–M16, M21, M22) are
  Part 2's file's; the shared parts they need are merged here (Shared requests from Part 2).

*SHOULD-FIX applied (Part 1 and shared):* SME S1 (tuesday b4 "just slower" + alignment item 12), S2 (quarantine b5 "The
exam lists four features for SDN and SD-WAN together", sdn-nav b7 pin), S3 (iac b4), S4 (conflict b6 adjacent lines),
S8 (zero-trust b3: the wall stays at 40%, the firewall stays), S10 (old-wan b1 MPLS expanded); teacher S1 (final b4 speaks
each contrast; cards cued on the contrast words), S2 (patel b7 "only until checkout: least privilege" + the house key),
S3 (git b0 version-control trap named), S4 (sd-wan b4 jitter glossed), S5 (tuesday b8 LTE), S6 (upgrades b3 Lab 25
runbook pointer), S9 (zero-trust b8 agent glossed), S11 (= beginner M3); beginner S3 (image), S4 (LTE), S5 (ZTNA
explained in patel b4), S8 (agent), S9 (routing protocols), S10 (play, login banner), S11 (Sam), S15 (drift glossed in
the class plan); motion S1 (the class plan's lab parts as words), S2 (art: CC3 corrected; substitutes named), S3 (next1's
glyph pair dropped), S4 (sase's farm drawn on its word), S6 (playbook b5, tuesday b8, iac b5, final b4 overlays),
S7 (match cuts declared), S8 (stale pieces cleared), S9 (drift b0's four steps drawn), S10 (drift b1 legend chip), S11
(tuesday's desktop North close-up), S12 (WrapChip / MacTiles dropped, MtuBar on PlanBar), S13 (one phone CtrlMap
geometry), S14, S15, S20 (colour list), S21 (quarantine b5 flows); motion CHECKs settled: narrated pins (For the build 5),
sdn b3 phone lanes, upgrades b2's arrow on the right, old-wan b1's carrier label at the link's 60% point, final b1's mini
PlaneStacks dropped, map b2's aside baseline 500; phone S1–S7, S17–S22, S26, S28. NICE applied: teacher iac b2 ("for the
exam rooms"), quarantine b3 ("because every switch reports what it sees"); SME tuesday b1 ("or direct internet access"),
git b0, the ready check #5's second accepted answer.

*SHOULD / NICE skipped (why):* SME NICE open b2–b3 (uplink realism): a router in each 120-tall room would crowd its
label and switches, and the log's "not here" reads as "not on this switch's desk ports". SME NICE upgrades (Lab 25's
"set it as the boot image"): the chapter's seven steps don't have it either, so the video follows the page. Beginner S14
and the other Part 2 items: Part 2's file. No Part 1 SHOULD was skipped.

*Where reviewers disagreed (and why):* conflict "three lines" (SME) vs "one line" (beginner) → the SME's (decided; it
also teaches that matching lines don't conflict). The hunt-log ghost: motion (one struck line) vs phone (four lines over
the HQ room) → one struck line on both layouts (less text on a phone, and the count "4 switches" stays). The phone
LabStrip y: motion's 576 (the code default) vs phone M12's "580" → 576 (decision 12). HexTiles' phone byte tiles: v2's
460-unit row vs Part 2's R3 472 → R3's (x 34–506 is inside the margin and keeps all seven colon gaps). WrapBar `fold`
(motion S12) vs Part 2's R6 (a KIT Chip for the small travelling packet) → R6's: no scene needs `fold`, so it is not
specified.

*Part 2's requests and the name check (read-only):* Part 2's editor filed R1–R7 and finished (l18/shared-requests-p2.md
ends `DONE`); all seven are merged ("Shared requests from Part 2", none declined). Part 2's v2 file was then read for
every shared name and agrees with this spec: FeatureTracker `line: true` / `numbered` / `pulse` / `cross` / `layout:
'header'` / `pLayout: 'row'` (pY 640) / `'stack'`; ClinicWan `wan` with `tunnels[].route: 'link'`, `enc: false`, p2p
`labelAt`, `clinicGeo(P, 'wan')` and `.link('HQ', 'South')`, and no `tag` / `ring` / `ends` / `label` props; HexTiles
byte tiles (phone 46 × 52), `grow`, `newTag`, `pair`, the phone pitch 84; WrapBar `along` / `peel` / `fresh` / `lid` /
vertical `h` + a KIT `Chip` (no WrapChip, no MacTiles, no `fold`); CC9 `groupCues` / `pWrap` / `total` / "Wrap"; CC10
`addr2` / `addr2O` / `addr2Hi`; the LabStrip band y 452 / 576; no PoP is used in Part 2; alignment item 7 ("AAAA?
WebHost" on both layouts); the map's items and recap chips; CC1–CC10 numbering. No mismatch found.

Next: stage 2's gate: both plans marked APPROVED once each file's MUST-FIXes are confirmed resolved.

**v3 (confirmation round), 2026-12-18 — APPROVED.** All five reviewers returned APPROVE WITH CHANGES on DRAFT v2
(/tmp/lesson-review/plan-1-8/confirm-{sme,teacher,beginner,motion,phone}.md); every required change and every cheap
recommended / optional item is applied below. This entry covers Part 1 and the shared sections; Part 2's items are in
its own v3 entry. Narration touched (SAY): plan b1, zero-trust b8 (Part 2: open b7, vxlan-why b0, dci b2, eui64 b2,
tunnel b3, plan b2, homework b2).

*Required:*
- **SME P1 + teacher N1** (one change for both) → playbook Set: the YamlCard shows page 7's applied banner, "Brightwater
  Veterinary network. Authorized staff only.", with the `ios_banner` task in YAML block style (the page's one-line form
  is 98 characters): desktop 10 lines at a 28 pitch (longest 58), phone 12 lines ≤ 41 characters at a 30 pitch, card
  y 110–460, the side cards' phone band moved to y 470–640; b4 types the five banner lines and its banner strip shows
  the text on two lines (31 / 22 characters); "Addresses and names" updated; alignment item 1 marked APPLIED (and items 7,
  8, 9, 12, which the SME and teacher confirmed in ch-1-8.js lines 114, 357, 404 and network-plus-guide.js line 3771);
  the list's header now says which items are applied. Block style was chosen over the "↳" continuation wrap because it
  is the same YAML and needs no marker inside the text.
- **Beginner NEW-1 + SME N1** (one change) → conflict b1 / b3 / b4 / b5 and "Addresses and names": your third line is
  "+   room: 4"; Sam's chip shows the SAME three lines except "+   name: X-ray", so with Git's default merge only the
  name line conflicts and the "room" line can't land inside the hunk; Sam's value is spelled "X-ray" on every card
  (chip, conflict card, b5's dimmed value), matching the subtitle; Goals' line updated.
- **Motion N1** → planes Set: device names centred under each device (FrontDesk (110, 482), R1 (300, 498), ISP (760, 486)).
- **Motion N2** → old-wan b2 (the HQ → cloud link leaves the house's lower-right corner, under "HQ"; `fwLink` desktop
  (620, 146), also in the ClinicWan spec), b3 (app chips centred under the cloud, x 820, y 196 / 222 / 248), b4
  («broadband» fades the chips; HQ's existing link pulses instead of a second line), sd-wan b0 («wide» fades the old
  HQ → cloud link and firewall).
- **Motion N4** → patel b4 («VPN» fades b1's tag, b2's chip and b3's "until fixed"; the compare chips stack under the
  gate at (560, 440) / (560, 476)), b5 («microsegmentation» clears everything, gate included).
- **Phone N7** → old-wan b1 (carrier label centred (270, 400) inside the V; the acronym sub at (270, 580)), b4 (carrier
  label and app chips fade on «broadband»).
- **Phone N2** → planes b5 (phone: b1's two chips fade and the S* row types in their place).
- **Phone N5** → quarantine b0 ("northbound" phone (40, 482)), b1 ("southbound" phone (384, 512)).
- **Phone N13** → zero-trust b9 (phone: b7's cards and session bar fade; the tiles take y 480 / 520).
- **Phone N8** → sase b8 (phone: the aid replaces the slot's expansion: "SWG · the web" … "FWaaS · everything else").
- **Phone N11** → conflict Set + b3 (Sam's branch x 60–300; his three-line chip at (316, 266 / 290 / 314)).
- (Part 2's required items, motion N3 / phone N16, phone N17, N19, N20, SME P2, teacher N2 and beginner NEW-2: Part 2's
  v3 entry.)

*Recommended / optional, applied:* motion N5 (sd-wan phone: the tracker pill replaces the dots in the top lane, new
FeatureTracker `pPill: 'lane'`, spec + Conventions), N6 (drift: phone Fleet x 40–325, y 108–488; b3's "2 a.m. fix" chip
start-anchored (560, 340) with the drift tag end-anchored (920, 340), the South mini inside the card's title row with
its leader from (560, 380); b5's calendar chip at (740, 290)), N7 (playbook b5 fades the side cards), N10 (final b0: the
AlertCard ghost fades, the controller at desktop (300, 180) / phone (150, 180); b1's nightly chip leaves after 2.5 s on
both layouts; b2 phone: the repo fades on «PoP»), N11 (planes: the neighbour stub on R1 itself; the bracket's path
written), N12 (upgrades b3: desktop cell labels above the cells at y 432), N14 (zero-trust decision box phone (270,
142)), N15 (quarantine b5: desktop arrow at x 270, flow labels at (430, 260 / 300) with leaders), N16 (sd-wan b2: one
line to HQ's edge + "→ all edges"); phone N1 (planes b4: no second arrow, the CLI card pulses), N3 (CLI card opaque),
N4 (upgrades b4 inventory y 110–360), N6 (with motion N7), N9 (one-policy: laptop (482, 170) s 0.85, car (428, 172), the
map at 15%, the services card titled "at every PoP" with no leader), N10 (final b2 phone road laptop (452, 202)), N12
(iac b4 ghost line phone (270, 548)), N14 (with motion N14), N15 (sd-wan b1 WrapBar horizontal, phone x 90–450, y
560–606), N18 (HQ disc phone r 66 in the ClinicWan spec), N25 (drift b4: phone count lines clear on «differences»), N27
(conflict laptop phone (60, 140)); SME P3 (patel b1's leader runs straight down from (530, 200) to (530, 324), right of
the gate); teacher N3 (iac b4 «end» glows the "a state, not keystrokes" tag), N5 (plan b1's drift gloss → "a device
that no longer matches its saved configuration", +3 words, new cue «saved→g3c» so the run stays ≤ 11); beginner NICE 2
(zero-trust b8 split into two sentences; cues unchanged); Sam's chip fades on conflict b5 «completes» (it would sit
under b9's LabStrip).

*Skipped (why):* SME P1's NICE (git b1's diff line → "+ banner motd #Authorized staff only.#"): 38 characters ≈ 433
units at mono 19 plus padding overflows the 450-wide desktop card, and git b1's commit is an invented example, not
page 7. Phone N10's repo move to (60, 186): replaced by motion N10d (the repo fades on b2 «PoP»), since (60, 186) would
sit beside the controller's new phone slot (150, 180); both reviewers' problem (the repo touching PoP-H) is gone. Phone
N15's "pill at y 82": replaced by motion N5's in-lane pill, which clears HQ entirely. Motion N6c's "drift tag up to
(740, 300)": the ReportCard (y 230–310) is still on screen in b3, so the tag is end-anchored at (920, 340) instead, on
the chip's row. Teacher N5's "Don't worry about the details" (Part 2 eui64 b2): the brief's SME line was used, and it
gives no "why" after "don't worry about why".

*Checks (v3):* l18/p2/p2check.py on both files: 0 problems (every cue word found, 0 duplicate keys, longest run ≤ 11
words, the same out-of-order notes as v2 only); the real phraseChunks (l18/p1/chunks.mjs, l18/p2/chunks.mjs): 0 over
budget, 0 splits, longest phone chunk 72 on both files; number checks l18/p1/checks.py and l18/ed1/checks_v2.py all ✓,
l18/p2/checks.py 81 PASS, l18/ed2/checks_v2.py 93 PASS, and v3's own l18/v3/checks_v3.py 37 PASS (YamlCard lines and
banner text, the conflict diffs, the phone strings, the moved coordinates). Part 1: 5,789 words, 26 scenes, 164 beats,
≈ 33 min at 175 wpm, ≈ 36 min recorded. Length, the Motion plan check table and its number line are updated; the quiz
map and Scenes table need no change (no quiz-taught line moved).

Next: stage 3, the build (docs/video-build-standard.md), from this APPROVED v3 plan and Part 2's.

**Round 1 (video panel, 2026-12-19).** The full five-reviewer panel on the recorded draft (scratchpad l18/r1: every
finding checked against the transcript, the lesson data, the chapter text, Lab 25 and the frames). Narration (31 changes
in 26 beats, l18/r1/p1/narration.md), applied here and in ch-1-8-lesson.js: plan b1 ("backups, versions, and catching
drift … its intended configuration"), planes b1 (forwarding plane) and b2 (what spanning tree and ARP do), apis b5
("SDN controller, which you'll meet in a moment"), sdn b4 ("recognize those names"), **quarantine b5 split** (the shared
four-feature list, central policy named as feature 1) / b6 ("can see traffic flows", not "sees every flow"), sdn-nav b3
(the wrong instinct named) and b4 ("in a pure SDN design"), iac b0 (a check-in; "IaC" said), **iac b4 split** (the
keystroke instinct named) / b5 (idempotent), playbook b2 ("you won't write YAML"), upgrades b2 (**the boot-image step**,
Lab 25 step 6), **upgrades b3 split** (a staged case: ten routers, one rolls back, 290 wait) / b4 (the Lab 25 runbook),
upgrades b6 (autoscaling glossed), git b0 (the naming sentence) and b1 (a commit is a snapshot, the diff is between
commits), **old-wan b3 split** / b4 (**backhauling** named), sd-wan b2 (the same shared list), tuesday b4 (the wrong
instinct, the method praised), b7 and b8 (**local breakout ↔ application aware**, Ready Check Q3), zero-trust b0 (a
bridge into security) and b2 (east-west glossed), patel b3 (**the decision point says no before the enforcement point
ends the session**), sase b0 (VPN concentrator), b4 (SWG), b5 (CASB), b7 (FWaaS), **final b4 split into three**
(network / security / automation look-alikes), homework1 b0 ("Page four waits for next class") and b2 ("continues in
the file the second one saves"). Lesson data (shared.md): the plan scene shows **all eight rows** (`laterSummary`
removed; `LAB_DESC_1_8`, rowPulseMore on «labs»); map b2's aside became three tags under Part 1's card; next1's `n4`
moved to «IPv4»; homework1's pagesDesc gained "4: next class" (`p4`) and the `afterRows` data (inert until teach.js
draws it). Chapter text (ch-1-8.js): page 3 "usually called backhauling", page 5's decision point, page 7's boot-image
step. Split beats renumber their scenes (iac b5 → b6; upgrades b4–b7 → b5–b8; old-wan b4 → b5; quarantine, final add
beats at the end) and the shifted beats' keys follow the beat number (four5, dynamic6, mist7, broadband5, ansible6 …);
the old → new map is l18/r1/beatmap.md. New cue keys: fwd1, loops2, mac2, recog4, share5, first5, central5, flow6 …
sdwan6, brain3, check0, ctl0, working0, iac0, pictured4, read2, boot2, ten3, routes3, rolls3, ninety3, why3, auto6,
shared2, move4, breakout7, aware7, cloud8, breakout8, devices0, links0, who0, security0, decision3, casb5, sdn4,
sdwan4, authn5, sase5, sse5, p4; changed: g3c → "intended", feature0 → "features", n4 → "ipv4". **170 beats, 6,094
words** (164 / 5,789 before, +305 words ≈ +1.9 min → ≈ 38.5 min recorded). Pronunciation to check before recording:
IaC, SWG, FWaaS (new), CASB, backhauling, concentrator, autoscaling, forwarding plane. Checks: static.mjs 0 cue
failures (only "narration changed" / "not recorded"); the real phraseChunks on every SAY: 0 over budget, longest phone
chunk 72; the plan's cues match the lesson file (parse_plan.py vs the lesson: only the known pre-round differences).
Still needed (code, not data): teach.js `afterRows` for homework1 (S2), and the builders' scene fixes (fix-a, fix-b).
