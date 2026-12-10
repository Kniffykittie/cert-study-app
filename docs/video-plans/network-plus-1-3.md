# Network+ 1.3 Cloud Concepts and Connectivity Options — video plan

Status: APPROVED v3 — 2026-12-10 (SME, teacher, motion, blind beginner, phone learner; changes applied, no further round
requested) · Standard: docs/video-build-standard.md · Round 1 reviews and round 2 confirmations:
/tmp/lesson-review/plan-1-3/ (review-*.md, confirm-*.md). v2 applied every round-1 MUST-FIX; v3 applies every change the
five confirmations requested (see the Review log at the end).

## Goals
- Make all 17 official leaf bullets understood (objective 1.3): NFV; VPC; network security groups; network security
  lists; internet gateway; NAT gateway ("Network address translation (NAT) gateway", expanded aloud); VPN; Direct
  Connect; public / private / hybrid; SaaS / IaaS / PaaS; scalability; elasticity; multitenancy. Plus the supporting
  ideas the quiz uses: the five cloud characteristics, on-premises, shared responsibility, private vs public addresses,
  public vs private subnets and route tables, stateful vs stateless filtering, "traffic must pass both the list and the
  group", scale up vs out, reasons to choose a private cloud, choosing between options.
- Quiz (21 items) + page checks (21): every item must be answerable from the video alone. The blind beginner scored
  42/42 on v1 but guessed Q5 (reasons for private cloud) and inferred Q13 (list denies, group allows); v2 states both.
- Labs to set up (titles, times and start files from network-plus-guide.js):
  - Lab 8 "A VPC of Our Own: Public and Private Subnets" (45 min, opens brightwater-1-2-firewall.pkt): public/private
    subnets, the internet side only routes to the public one; step 7 = "the private subnet's other problem" (no way
    back for replies).
  - Lab 9 "The NAT Gateway: Out, But Never In" (35 min, opens brightwater-1-3-cloud.pkt): PAT on CloudGW,
    `show ip nat translations` (Inside global 203.0.113.6 / Inside local 10.20.2.10, port often unchanged); bonus
    step 6 = a stateless "security list" on the public subnet.
  - Lab 10 "A Private Line to the Cloud: Site-to-Site VPN" (70 min, advanced, opens brightwater-1-3-nat.pkt):
    site-to-site IPsec R1 ↔ CloudGW; access list 150 picks 192.168.10.0/24 ↔ 10.20.2.0/24; tested Records → BookingDB.

## Length
About **5,720 words of narration** (counted by script from the SAY lines; the 5 exam pins are narrated, so they are
inside the count), 119 beats. At the planning rate of 150 words a minute that is ≈ 38 minutes; the Heart voice actually
runs at 170–180 words a minute (measured from the 1.1 and 1.2 recordings), so the **recording will be ≈ 32–34 minutes**. One video: under the ~40-minute ceiling, and the additions are all teaching (public vs
private addresses, three spoken guesses with answers, the business-park picture, the bus/road picture, the reasons to
choose private, the Lab 10 bridge). To stay under 38 minutes, v2 also cut repetition: availability zones (not on the
objective or in the quiz), the duplicated "lists allow the wider one", "type carefully", a longer check-in, and
shorter Lab 9 / Lab 10 heads-ups. The map narration speaks no duration at all ("one class, the longest so far"); the
part-map `minutes` label is set from the recorded audio and fades in on «longest».

Per-scene word counts and minutes are in the Scenes table (counted from the SAY lines below).

## Addresses and names (one source of truth: the labs)
- VPC 10.20.0.0/16; public subnet 10.20.1.0/24; private subnet 10.20.2.0/24.
- Booking web server **10.20.1.10** (Lab 8's BookingWeb), drawn as a stack of two with only the front one labelled;
  booking database **10.20.2.10** (Lab 8's BookingDB).
- NAT gateway's own public address in the real-cloud story: **203.0.113.9**. In Labs 8–10 one router, CloudGW, plays
  the cloud's whole edge, so learners see CloudGW's **203.0.113.6** as the "inside global" address (gateways b8).
- Ports: web server's temporary port 51544, database 5432, the database's temporary port 50123 → NAT port 61001 (rows
  61002/61003 for the two extra servers), attacker probe 4444, updates TCP 443, list reply range 1024–65535.
- Update server on the internet: Lab 9's WebHost **198.51.100.10**.
- Security list inbound rule 100 "known attackers": **198.51.100.128/25** (contains no lab address: every
  198.51.100.x the labs use is .1–.30); the attacker packet drawn in sg-lists b11 comes from **198.51.100.200**
  (on screen only, never spoken).
- Clinic LAN 192.168.10.0/24; R1 and the Records server on-prem.
- No per-tunnel bandwidth figure is spoken or shown (v3, SME N1): "the provider caps each tunnel's bandwidth, far below
  what a dedicated circuit can carry" stays true when AWS changes its quotas.
- The VPN gateway has a fixed slot on the VPC's left edge (VpcMap, below); BOTH subnet route tables get
  "192.168.10.0/24 → VPN gateway". Lab 10 instead selects the tunnel's traffic with access list 150 and tunnels only the
  private subnet; connectivity b7 says so.

## Chapter text alignment (the builder does these in the same build; nothing here is done by the plan editor)
1. ch-1-3.js page 6 and page 7 examples: 10.20.2.15 → **10.20.2.10** and 10.20.1.21 → **10.20.1.10** (lines ~206–209 and
   ~264–265), so the book, the video and the labs agree.
2. ch-1-3.js page 7 security list table, inbound rule 100: `Source 198.51.100.0/24 (a range known for attacks)` →
   `Source 198.51.100.128/25 (a range known for attacks)` (otherwise first-match blocks the update server's replies).
3. ch-1-3.js page 8: "the VPC's private subnet gets a line" → "each subnet that needs the clinic gets a line".
4. ch-1-3.js page 2 PaaS sentence: "the platform runs, patches, and scales them" → "the platform runs your application on
   servers it patches and scales" (the customer still owns the application).
5. ch-1-3-practice.js: no conflicting addresses (only 10.20.0.0/16 in Q7); no change.
6. Optional, same build: chapter page 8's "(about 1.25 Gbps for a standard tunnel in AWS)" may stay, but add "at the
   time of writing" if the page is touched (the video no longer quotes the figure).
7. Lab 8's briefing says "the booking site is moving to the cloud"; the video says it "runs in the cloud, and this week
   Dana is building its network there properly". Compatible; no lab change.

## Story
- **Cold open (problem):** two things Dana must solve. (1) Every spring, vaccination season triples bookings for six
  weeks; a server big enough for that week would sit mostly idle the other forty-six. (2) The booking database holds
  every customer's phone number and pet records: it must download security updates every night at 2 a.m., yet nobody
  on the internet may ever be able to reach it. "Out, but never in." (Lab 9's own subtitle.)
- **Thread:** the booking site already runs in the cloud; this week Dana builds its network there properly. She picks
  IaaS (service-models b7–b8), records stay in the clinic (hybrid), she builds a VPC with a public and a private subnet,
  two gateways, two kinds of rules, a VPN back to the clinic, and an autoscaling rule.
- **Payoffs:** problem 1 is shown solved in scaling b6 (the cold-open chart returns, its flat capacity line becomes a
  stepped line that hugs the bars, the idle band shrinks to a sliver). Problem 2 is shown in gateways b7 ("Out, but
  never in" banner) and final b4–b6 (2 a.m. updates out through the NAT gateway, 3 a.m. scan finds nothing, the same pill
  with ✓). Final scene "A day in Brightwater's cloud" ties every mechanism together.

## Scenes

| # | id | title | words | min | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|---|
| 1 | open | Two problems for Dana | 168 | 1.1 | cloud-why | `cloud-rush` (new) | — |
| 2 | title | The Cloud | 11 | 0.1 | — | `title-cloud` (new, small) | — |
| 3 | map | The chapter map | 104 | 0.7 | — | `part-map` (reused; single-part changes) | — |
| 4 | plan | Class plan | 68 | 0.5 | — | `class-plan` intro (reused; `opens` in intro) | — |
| 5 | cloud-why | What the cloud actually is | 237 | 1.6 | cloud-why | `cloud-what` (new) | — |
| 6 | shared | Whose job is it? | 166 | 1.1 | cloud-why | `shared-resp` (new) | — |
| 7 | service-models | IaaS, PaaS, SaaS | 490 | 3.3 | service-models | `resp-stack` (new) | exam pin |
| 8 | deployment | Public, private, hybrid | 413 | 2.8 | deployment | `deploy-models` (new) | — |
| 9 | nfv | Network functions as software | 296 | 2.0 | nfv | `nfv-boxes` (new) | — |
| 10 | vpc | Your own network in someone else's cloud | 670 | 4.5 | vpc | `vpc-build` (new; VpcMap) | exam pin, Lab 8 |
| 11 | gateways | Internet and NAT gateways | 650 | 4.3 | gateways | `nat-gw` (new; VpcMap) | Labs 8, 9 |
| 12 | sg-lists | Security groups and lists | 766 | 5.1 | sg-lists | `sg-list` (new; VpcMap) | Labs 7, 9 |
| 13 | connectivity | VPN or Direct Connect | 516 | 3.4 | connectivity | `vpn-dx` (new; VpcMap) | exam pin, Lab 10 |
| 14 | scaling | Scalability and elasticity | 384 | 2.6 | scaling | `autoscale` (new; MiniChart) | exam pin |
| 15 | multitenancy | Sharing the building | 309 | 2.1 | multitenancy | `tenants` (new) | — |
| 16 | final | A day in Brightwater's cloud | 291 | 1.9 | compare | `cloud-day` (new; VpcMap) | — |
| 17 | homework | Homework | 181 | 1.2 | — | `class-plan` homework (reused) | — |
| | | **total** | **≈ 5,720** | **≈ 38.1 at 150 wpm (≈ 32–34 recorded)** | | | |

New components live in `src/components/guide/lessonAnims/np-1-3.js` and `np-1-3b.js` (split at the VpcMap scenes:
np-1-3.js = open … nfv + scaling + multitenancy; np-1-3b.js = VpcMap + vpc … connectivity + final), reusing KIT
(Device, DevShape, Pill, Txt, Arrow, Chip, Check, XBadge, Burst, Firewall, Qmark, DanaBubble, tint, mix, along, typed,
wrapText, camera) and np-1-2.js's `Appl`, `Glyph`, `Pkt`, `Lbl`, plus np-1-2b's tunnel tube.

### Conventions used in every scene below
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word. The cue KEY is the word itself (lower case, punctuation removed) unless written
  «word→key»; keys are unique within a scene (checked by script before review; see Motion plan check).
- Sound effects point at cue keys (`sfx: [['pop', 'key']]`). Chimes: service-models `hers`, scaling `solved`,
  final `solved`.
- **Colour rule:** red only for a real fault (something that should work and fails: a reply with no way back, the
  timed-out query, a failed server, an open remote-login port). A blocked attacker or a rule doing its job gets a
  neutral ✕ drawn in `--text-primary` (XBadge `tone: 'neutral'`, component change 10) with a "blocked" tag at full text
  colour, never red and never faint grey (it must stay readable on a map dimmed to 40%). Amber = "this changes / trap". No layer colours
  anywhere in this chapter (nothing here is an OSI layer).
- "Phone:" lines give the 540×675 layout (labels ≥ 19 units, full text colour for content). A beat without a Phone
  line uses the scene's phone set with the same events.
- Nothing is drawn before its word. Each beat moves one main thing at a time; secondary events are small (a tag, a
  chip, a pulse).

### VpcMap — the one shared network drawing (vpc, gateways, sg-lists, connectivity, final)
Fixed slots (one merged table, below). Scenes differ only in which slots are visible, in overlays, and in one prop,
`shift`, because the engine's camera cannot pan at zoom 1 (`camView` returns HOME for z ≤ 1):
- `shift: { y, part: 'map' | 'vpc', cue }` translates either the whole map group (`'map'`) or only the VPC group
  (`'vpc'`) by `y` units, eased with `A.p(cue, 0.8, 0, easeInOut)`. Each scene starts at the previous VpcMap scene's
  shift and eases to its own on its first cue. Phone only: sg-lists `{ y: -160, part: 'map' }`; connectivity and final
  `{ y: +140, part: 'vpc' }` (the clinic inset and the internet cloud stay put). Desktop never shifts.
- Panels, bands and cards that must not move (sg-lists' lower rule panel, the phone bottom band, the desktop free-area
  cards) are drawn OUTSIDE the shifted group, in the scene root or `Comp.hud`.
- `Comp.cam` is used only for real zooms (none are planned in these scenes).
- Transitions: vpc → gateways is a true `enter: 'cut'` (vpc b9 fades its overlays so its last frame IS the gateways
  set). gateways → sg-lists and sg-lists → connectivity use the default **dissolve** (stated explicitly in each
  visual): the map geometry and shift are identical across the boundary, so only the overlays cross-fade, no double
  image. final follows multitenancy, so it dissolves too.

| Slot | Desktop 960×540 | Phone 540×675 |
|---|---|---|
| Clinic (R1, Records, "Clinic 192.168.10.0/24") | x 30–210; R1 (120,300); Records (120,400); label (120,250) | inset x 20–200, y 45–160; **Records (65,100), R1 (155,100)** (R1 next to the internet); visible only with the VPN |
| Internet cloud (+ "Update server / 198.51.100.10" inside) | centred (330,200), x 220–440, y 130–270 | x 290–500, y 45–165; update server (420,100) |
| Customer / attacker entry point | (90,110) / (90,190), only when the clinic is hidden | (80,90) / (80,150), only when the clinic is hidden |
| VPC box | x 460–930, y 70–500 | x 20–520, y 190–480 |
| VPC label "VPC 10.20.0.0/16" (one line) | (480,92) | centred (290,212), between the two edge glyphs |
| Internet gateway (IGW, Glyph 'door') | VPC left edge (460,160); label "Internet gateway" right-aligned at x 445, y 112 (in the gap above the cloud, left of the VPC label) | VPC top edge (410,190), glyph ±14; label two lines "Internet" / "gateway" left-aligned at x 428, baselines 186 / 206 |
| VPN gateway (VGW, Glyph 'lock'), fixed slot | VPC left edge (460,400); label "VPN gateway" right-aligned at x 420, y 382, with a 20-unit leader line (sits between the tunnel and the DX line; lint with both drawn) | VPC top edge (170,190), glyph ±14; label two lines "VPN" / "gateway" right-aligned at x 152, baselines 186 / 206 |
| Public subnet + title | x 490–910, y 105–268; title one line "Public subnet · 10.20.1.0/24" at (505,128) | x 36–504, y 222–340; title one line "Public subnet · 10.20.1.0/24" at (52,244) (ends x ≈ 340, left of the NAT) |
| Load balancer (Appl 'fork') | (555,178), scale 0.8; label "Load / balancer", baselines 228 / 250 | (110,282), scale 0.65; one-line label "Load balancer" at baseline 327 (x 40–180) |
| Web stack (two; front one labelled) | (700,178), 0.8; label "Booking web / 10.20.1.10", baselines 228 / 250 | (250,282); one-line "Booking web" at baseline 327 (x 188–312); address tag "10.20.1.10" to its right at x 280–390, y 287 |
| NAT gateway slot (Glyph 'nat') | (850,178), 0.8; label "NAT / gateway", baselines 228 / 250 | (420,282); one-line "NAT gateway" at baseline 327 (x 358–482) |
| Private subnet + title | x 490–910, y 300–485; title "Private subnet · 10.20.2.0/24" at the BOTTOM-left (505,472) | x 36–504, y 352–470; title one line at (52,374) |
| Booking DB (DevShape 'db') | (700,368), 0.8; label "Booking DB / 10.20.2.10", baselines 417 / 439 | (420,412); name "Booking DB" at baseline 457; address tag "10.20.2.10" to its LEFT at x 290–398, y 417 |
| Security list gate (private subnet's top border) | (700,300), drawn small (±14) | (300,352) |
| Security group door (badge reader on the DB) | (765,368) | (470,412) |
| gateways b7 extra servers (no labels) | (575,368), (845,368) | (150,412), (230,412) |
| Free area / bottom band | x 40–430, y 290–520 when the clinic is hidden: a "packet card" at y 290–330 (mono 20) linked to the moving packet by a thin leader, tables at y 350–500 | bottom band y 490–660 (170 units), outside the shifted group |

Packets: on desktop a travelling packet is a small dot; whenever it pauses at a device, its chip appears as the
**packet card** in the free area (linked by a leader line) and re-types there, so no ~280-unit chip ever sits at the
NAT slot (x 850) or over the subnet labels. In sg-lists (where the list card owns x 24–452) desktop chips ride to the
RIGHT of the web → gate → DB path in short form (":51544 → :5432", ≈ 170 wide, x 715–890). On phone chips are two lines
("From" / "203.0.113.9:61001") with their right edge at x 390, left of the vertical DB → NAT → IGW path (x 410–420),
clamped to x ∈ [24 + w/2, 516 − w/2].

After the phone shifts: sg-lists puts the subnets at y 62–310; connectivity / final put the VPC at y 330–620, leaving
a middle band y 170–325 between the clinic inset / cloud and the VPC (its IGW / VGW labels move with the VPC group).

How the two reviewers' coordinates were merged (round 2): desktop is the motion designer's table (the phone reviewer
proposed no desktop numbers). Phone takes the phone reviewer's vertical budget (subnets 222–340 / 352–470, one-line
device names, address tags beside the devices, DB name at 457, bottom band 490–660, extra servers at x 150 / 230) and
the motion designer's label placements for the VPC label and the IGW / VGW labels (centred VPC label; edge-glyph labels
beside the glyphs), because the phone reviewer's VPC label at (36,208) would sit under the VGW glyph at x 170 (motion
finding 6). The VPC top moves from 185 to 190 so the two-line edge labels clear the cloud (bottom 165) and the clinic
inset (bottom 160). The clinic inset swaps R1 and Records (phone N5).

---

### 1 · open — Two problems for Dana (`cloud-rush`, new)

Set from frame 1: an empty chart frame (desktop plot x 60–620, y 130–440) with a faint baseline.
Phone set: in b0–b1 the chart uses the full height (frame y 90–520, plot x 110–516; 52 bars ≈ 7.5 units each, month
initials fit); the left gutter x 24–100 is where b1's server and room sit, at peak height, so the capacity line starts at
the server. On «second» (b2) the chart (with the server) shrinks up to y 60–250 and problem 2 fills y 290–640.

b0 SAY: "Let me start with two problems Dana has to solve this week. The first one is a calendar problem. Every spring, vaccination season hits, and bookings on the clinic's website triple. For six weeks, the phones and the website are slammed. Then it calms right back down."
- SHOW: «two» two slim headers appear, "Problem 1" above the chart and "Problem 2" (greyed) above a dashed grey panel
  outline at the right (desktop x 660–920) holding a large faint "?" (so the right third reads "coming next", not empty);
  «calendar» the Jan–Dec axis ticks in left to right (1 s) while 52 low weekly bars rise to their normal height;
  «spring» six March–April bars grow to three times the others (1 s); «triple» a "×3" pill lands on the tallest;
  «six» a bracket "6 weeks" under those bars; «calms» the bars after them settle (small bounce).
- Phone: only "Problem 1" shows (the "Problem 2" header arrives with its panel on b2's "second"); month initials
  "J F M A M J J A S O N D" at 19 units.

b1 SAY: "If the booking site ran on a server in the back office, that server would have to be big enough for the busiest week of the year. Which means for the other forty-six weeks, it would mostly sit there idle. Paid for, powered on, and bored."
- SHOW: «server» a rack server icon appears above the chart's top-left (phone: in the left gutter at peak height);
  «office» a small back-office room outline draws around it; «busiest» a dashed capacity line draws left →
  right across the whole year at peak height (1 s); «year» a "peak" label at its right end; «forty-six» the gap between
  the low bars and the line fills with a hatched band, label "idle: 46 weeks" inside the band; «paid» a small $ meter
  ticks; «powered» the server's power LED blinks; «bored» "zzz" floats off the server.

b2 SAY: "The second problem is a security problem. The booking database holds every customer's phone number and every pet's records. It has to download security updates every single night at two in the morning. And yet nobody on the internet must ever be able to reach it. Out, but never in."
- SHOW: «second» "Problem 2" ungreys and the chart shrinks a little (desktop x 40–560); «database» a database icon with
  a lock appears in the right panel; «phone» two chips under it, "phone numbers" and "pet records"; «updates» an OUT
  arrow starts drawing from the database to a small cloud "Updates"; «two→am» a moon + "2:00 a.m." pill; «nobody» an
  IN arrow from the internet toward the database stops at a wall, neutral ✕ + "no way in" (neutral: the rule working);
  «out» the pill "Out, but never in" types under the database.
- Phone: the chart shrinks UP to y 60–250; the security panel fills y 290–640 (database centre, chips under it, the
  OUT arrow up-right to "Updates", the IN arrow from the left to the wall, the pill at the bottom).

b3 SAY: "How can both of those be true? By the end of today's class, you'll know exactly how Dana solves both, using the cloud. Let's go."
- SHOW: «both» two "?" badges pop on the two panels; «class» a small "Today's class" chip at the top; «Dana» a Dana
  bubble (KIT DanaBubble) between the panels; «cloud» a large soft cloud tint draws BEHIND both panels at 35% opacity,
  ≥ 24 units clear of any text.
- Phone: instead of the big cloud, a rounded-rect "cloud" badge in the top-right corner.

### 2 · title — The Cloud (`title-cloud`, new small component)
visual: `{ kind: 'anim', name: 'title-cloud', kicker: 'Network+ · Chapter 1.3', title: 'The Cloud', sub: 'Cloud concepts and connectivity options: where servers live and how you reach them.' }`, cues `{ almost: 'cloud' }`.

b0 SAY: "This is chapter one point three: cloud concepts and connectivity options."
- SHOW: from frame 1 a faint row of six chapter icons draws in left to right (cloud, server, Appl 'fork', door, Appl
  'lock', VM tile), the kicker and the title; «cloud→almost» the sub fades in. No OSI layer bars.
- Phone: icons at y 120 (scale 0.6), title "The Cloud" at 54 units (≈ 300 wide), sub wraps to three lines of ≤ 30.

### 3 · map — The chapter map (`part-map`, single part)
visual: chapter "Chapter 1.3 · Cloud concepts", parts: [{ title: 'Cloud concepts and connectivity', minutes: <from
recording>, items: ['What the cloud really is', 'IaaS, PaaS, and SaaS', 'Public, private, and hybrid', 'NFV',
'VPCs and subnets', 'Internet and NAT gateways', 'Security groups and lists', 'VPN and Direct Connect',
'Scaling and elasticity', 'Multitenancy'] }], current: 0, previewCue: 'preview', minutesCue: 'mins', itemCues: ['i1' … 'i10'].
Card header "Today's class" (single part).

b0 SAY: "Here's the map for today: one class, the longest so far, because the cloud brings a lot of new vocabulary, and I want you to really understand each piece."
- SHOW: «map→here» card + "You are here"; «longest→mins» "about N min" (the recorded figure) fades in (part-map
  `minutesCue`);
  «lot→preview~5s» the ten items fade in at 35% one by one, 0.5 s apart (5 s in all), a preview of how much is
  coming.
- Phone: card y 104–580 (single-part height), items one column at 34-unit spacing.

b1 SAY: "First the big ideas: what the cloud really is, the three service models, and the three deployment models. Then a short stop at network functions as software. Then the hands-on part: building Brightwater's own network inside the cloud, with its subnets, its two kinds of gateway, and its two kinds of security rules. Then how the clinic connects to it, how it grows and shrinks, and what it means to share a building with strangers."
- SHOW: each item lights to full on its word: «really→i1», «service→i2», «deployment→i3», «software→i4», «building→i5»,
  «gateway→i6», «rules→i7», «connects→i8», «grows→i9», «strangers→i10» (about 2 s apart).

### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l8', 'l9', 'l10', 'quiz']. Intro lab rows show their time and start file (component change:
`opens` in intro mode).

b0 SAY: "And here's how this chapter works, same as always. This video is today's class. Your homework afterwards: read all eleven pages of the chapter."
- SHOW: «video→today» today's video row highlighted; «eleven→p» pages row.

b1 SAY: "Then three labs in Packet Tracer, in order, each one opening the file the last one saved: Lab eight, A VPC of Our Own. Lab nine, The NAT Gateway. And Lab ten, A Private Line to the Cloud. Then the chapter quiz to finish."
- SHOW: «three» three empty dashed lab-row outlines appear; «order» they get small numbers 1–3; «saved» small chain arrows link them (each lab opens the
  last one's file); then «eight→l8», «nine→l9», «ten→l10» fill the rows and «quiz» adds the quiz row; each lab row shows
  "~45 min · opens brightwater-1-2-firewall.pkt" etc. on the right (desktop).
- Phone: lab rows are two lines, purpose first: "~45 min · Public and Private Subnets" / "opens
  brightwater-1-2-firewall.pkt" (same as the homework rows); intro rows are 80 tall on phone (6 × 80 = 480 ≤ 522).

### 5 · cloud-why — What the cloud actually is (`cloud-what`, new)

Set: a big centred cloud outline with a "?" (KIT Qmark).
Phone set: the same, centred at y 300.

b0 SAY: "So, what is the cloud? Strip away the marketing, and it's a plain idea. Instead of buying servers and putting them in your own building, you rent computing from a company that runs huge data centers, and you pay for what you use. That company is called a cloud provider. Amazon, Microsoft and Google are the biggest."
- SHOW: «marketing» three buzzword chips float in around the cloud ("infinite", "magic", "serverless"); «plain» they
  sweep off; «buying» the cloud slides right and shrinks while a back-office room draws on the left and a server drops
  into its rack; «rent» a data-center building replaces the cloud shape; «pay» a small "pay for what you use" tag;
  «provider» label "Cloud provider" on the building; «Amazon» three chips "AWS · Azure · Google Cloud".
- Phone: room on top (y 90–300), data center below (y 330–560); chips in a row under it.

b1 SAY: "The opposite is called on-premises, or on-prem: equipment you own, in a room you control. Brightwater's Records server in the back office is on-prem. The booking site from last chapter runs in the cloud, and this week Dana is building its network there properly, from scratch."
- SHOW: «on-premises» the room's title types "On-premises (on-prem)"; «control» a lock on the room's door; «Records» a
  "Records" server labelled inside; «booking» a "Booking site" server appears inside the data center; «week» a small
  calendar tag "this week"; «network» a dashed fence draws around the booking server, tag "Dana's network".

b2 SAY: "But what makes something cloud, rather than just somebody else's server? There are five characteristics, and the whole industry borrows them from a U.S. government definition, by NIST. Let's take them one at a time."
- SHOW: «somebody» a generic server with a "?" ("somebody else's server?") pops between the panels; desktop: both
  panels then shrink up into a 40% band; «five» five empty tile slots appear in a row, numbered, each
  ~160 wide; «NIST» a tag "NIST definition" under the row; «time» slot 1 outlines.
- Phone: the two panels collapse into a 90-unit strip at y 60–150 (two small icons "On-prem" and "Cloud"); the five
  slots are a vertical list y 170–520, 70 units per row (number disc, 48×48 glyph, one-line name).

b3 SAY: "One: on-demand self-service. You create servers and networks yourself, from a web page or a script, without phoning anyone. Two: broad network access. You reach and manage everything over the network."
- SHOW: «self-service» tile 1 names itself ("On-demand / self-service", two lines on desktop); «create» its glyph: a
  cursor clicks "Create server"; «yourself» a server pops out; «phoning» a phone icon greys out; «broad» tile 2
  ("Broad network / access"); «reach» a laptop → cloud line draws; «manage» a phone → cloud line too.

b4 SAY: "Three: resource pooling. The provider's hardware is shared by many customers. Your virtual machine might sit on the same physical server as a stranger's. Four: rapid elasticity. Capacity grows and shrinks quickly, often automatically. That's the answer to Dana's spring problem, and we'll build it later."
- SHOW: «pooling» tile 3: one host box with three VM slots, one marked "You"; «shared» the other two slots fill with
  grey badges; «machine» the "You" slot highlights; «stranger's» one is labelled "Stranger"; «elasticity» tile 4: three server icons appear then two vanish
  (once); «spring» a mini copy of the cold-open chart (shared MiniChart) appears beside tile 4; «later» it gets a small
  "→ later today" tag.
- Phone: the mini chart replaces row 4's second line.

b5 SAY: "And five: measured service. Usage is metered, so you pay per hour, per gigabyte, or per request, just like an electricity bill."
- SHOW: «measured» tile 5: a meter dial whose needle moves; «hour» "per hour · per GB · per request" types under it;
  «electricity» a small bill icon.
- Phone: "per hour · per GB · per request" is row 5's second line.

### 6 · shared — Whose job is it? (`shared-resp`, new; page cloud-why)
visual.enter: 'match' (the first frame draws cloud-why's five tiles exactly where they ended).
Set: the five tiles (desktop row / phone list).

b0 SAY: "That electricity comparison is worth holding on to. A hundred years ago, a factory ran its own generator. It bought it, fixed it, and had to size it for the busiest day of the year. Sound familiar? Today it plugs into the grid and pays for what it uses. Owning the generator is on-prem. The power company is the cloud provider. And the meter is measured service."
- SHOW (story first, mapping on the mapping words): «holding» the tiles shrink to a strip at the top; «factory» a
  factory with a generator draws at left; «generator» the table's left cell "Your own generator" appears; «bought» a
  price tag, «fixed» a wrench (0.5 s each); «busiest» the cold-open spike chart flashes beside the generator;
  «familiar» its ×3 peak pulses; «grid» the generator fades and a pylon + power line replaces it, left cell "The power
  company"; «pays» a meter on the factory wall, left cell "The meter"; then the RIGHT cells type on the mapping words:
  «on-prem» "On-prem servers", «provider» "The cloud provider", «measured» "Measured service".
- Phone: no factory art. A 120-unit band at the top swaps generator → pylon; the table is three two-line cards
  ("Your own generator" / "→ On-prem servers"; "The power company" / "→ The cloud provider"; "The meter" / "→ Measured
  service"), 3 × 78 units; the spike chart flashes in the empty space under the cards.

b1 SAY: "Here's where the analogy breaks, and it's important. Electricity is the same everywhere. Cloud services aren't. You still choose and configure what you rent, and a mistake in your settings is still your mistake."
- SHOW: «breaks» a fourth row header "Where it breaks"; «same» "Electricity: the same everywhere"; «choose» "Cloud: you
  choose + configure"; «mistake» "Your settings = your mistakes" with an amber outline.
- Phone: a fourth two-line card.

b2 SAY: "That's called the shared responsibility model. The provider secures the buildings, the hardware, and their own software. You secure what you build on top. If the data center's power fails, that's the provider's problem. If Dana leaves the booking server's remote-login port open to the whole internet, that one's hers."
- SHOW: «shared» the table fades and a two-band bar outline draws, title "Shared responsibility"; «secures» bottom band
  "Provider"; its examples type on «buildings», «hardware», «software»; «secure» top band "You: what you build and
  configure"; «power» a lightning icon drops into the provider band; «remote-login» a door icon "Remote-login port open
  to everyone" drops into the "You" band with a red ✕ (a real misconfiguration).
- Phone: bands full width, 76 units each; "Provider: buildings, hardware, their software" wraps to two lines inside its
  band; the examples stack under each band.

b3 SAY: "Exactly where that line falls depends on what you rent, which is our next topic."
- SHOW: «line» the boundary between the bands pulses and slides up, then down, once (foreshadows the stack).

### 7 · service-models — IaaS, PaaS, SaaS (`resp-stack`, new)

Set (desktop): a label column x 40–330 with five two-line row labels, bottom → top: "Building, servers, / storage,
network" · "Virtualization" · "Operating system / + runtime" · "Application" · "Your data + / who can access it"; four
empty columns at x 350 / 490 / 630 / 770 (126 wide each); rows y 150–410 (5 × 52). Headings appear on their words. The
"provider stops here" boundary is drawn per column as an amber staircase (its text once, at the left end of the IaaS
step). Example tags and chips live in a band below the grid (y 430–500), centred under their column, max 2 lines of
12 characters. The b9 arrow sits above the headings (y 100–125). **No `layerColor`:** You cells = purple tint,
Provider cells = grey with a light hatch.
Phone set: short row labels in a 156-unit column x 24–180 ("Facilities", "Virtualization", "OS + runtime",
"Application", "Data + access", 19 units); four 84-unit columns x 180–516 with headings "On-prem · IaaS · PaaS · SaaS";
NO words in the cells (You = purple-tint fill, Provider = grey hatch) and a legend at the top ("▮ You   ▨ Provider");
rows 5 × 58 from y 150. The legend stays on screen for the whole scene. Example tags, chips, small definitions and every
other text wider than a column ("provider stops here", "Brightwater: IaaS", the NaaS chip) appear one at a time in a
single full-width caption band (y 520–620), each replacing the one before.

b0 SAY: "Running any application takes a stack of layers. At the bottom, the building, the servers, the storage and the network. On top of that, virtualization: software called a hypervisor splits each server into virtual machines. Then the operating system and the runtime, the engine the app's code runs on, like Java or Python. Then the application. And on top, your data and who's allowed to see it."
- SHOW: rows draw bottom-up, each on its word: «building», «virtualization», «operating», «application#2→app», «data»;
  «hypervisor» a chip "hypervisor = runs the VMs" in the virtualization row for 2 s; «runtime» a chip "runtime = what
  the code runs on" under row 3 for 2 s.
- Phone: both chips in the caption band.

b1 SAY: "On-premises, every layer is yours. You buy it, you run it, you patch it."
- SHOW: «On-premises» heading "On-prem"; «every» five You cells fill bottom-up; «patch» a small wrench on the column.

b2 SAY: "Now the first model: IaaS, infrastructure as a service. The provider gives you raw building blocks: virtual machines, storage and networks. Everything from the operating system up is still yours to install and patch. Most control, most work."
- SHOW: «IaaS» heading "IaaS"; «provider→prov2» the bottom two cells "Provider"; «everything» the top three "You";
  «control» the amber step settles between virtualization and OS, text "provider stops here" (phone: in the caption
  band).

b3 SAY: "PaaS, platform as a service. The provider also runs the operating system and the runtime. You bring the application and your data. The platform runs your app on servers it patches itself, and can add capacity when it's busy. A managed database service is a good example: you create the tables, but you never log in to the server underneath."
- SHOW: «PaaS» heading; «also» three Provider cells; «bring» two You cells; «patches» the PaaS step sits one row higher
  (between runtime and application), drawn as the staircase rising; «database» example tag "e.g. managed / database";
  «tables» "you: the tables"; «underneath» "provider: the server".

b4 SAY: "And SaaS, software as a service. The provider runs the whole application. You just use it, usually in a browser, like web email. What's left for you? Only your data, and who has access to it."
- SHOW: «SaaS» heading; «whole» four Provider cells; «email» example tag "e.g. web email"; «only» the single You cell
  (top) glows; «access» the step reaches the top.

b5 SAY: "Notice the top row. In every single column, it says you. Your data and who can access it are always your responsibility, whatever you rent. That's a favorite exam trap."
- SHOW: «top» one long rounded ring across the four top-row You cells; «single» the four cells pulse in turn; «always»
  a pill "Always yours" at the row's right (phone: in the caption band); «trap» an amber "exam trap" tag.

b6 SAY: "So which one does Dana actually pick for Brightwater? She wants full control, so she rents virtual machines and patches their operating systems herself, including the database server's updates at two in the morning. Which model is that? Think about where the line falls."
- SHOW: «pick» a "Dana?" tag hovers over the four headings; «rents» a small VM icon joins it; «herself» a wrench joins the tag; «two» a small moon lands
  on the OS row; «line» the staircase steps blink once. (Played straight after b5, before the worked example, so nothing
  on screen or in the narration has answered it yet.)
- (Spoken guess G1. The answer is the next beat.)

b7 SAY: "The operating system is hers, so it's IaaS. That's the design we'll build for the rest of today's class."
- SHOW: «hers» a ✓ on the IaaS heading with a chime; «build» a tag "Brightwater: IaaS" settles under the IaaS column
  (phone: in the caption band, then a small ✓ stays on the IaaS heading).

b8 SAY: "Now let me make it concrete: one booking site, built three ways. With IaaS, Dana's pick, she rents a virtual machine and installs Linux, a web server and a database herself, and patches all three every month. With PaaS, she uploads the site's code and stores bookings in a managed database: the provider patches the operating systems. With SaaS, she just subscribes to ready-made veterinary booking software, sets the opening hours, and manages the staff logins."
- SHOW: «concrete» the chip band under the grid outlines; «site» a small booking-site icon with "×3" appears above it; «Dana's» a Dana icon at the IaaS
  column's foot, beside the "Brightwater: IaaS" tag; the chips type in parts under their columns: «installs»
  "Installs OS, / web, DB", «month» "+ patches monthly"; «uploads» "Uploads code", «managed» "+ managed DB";
  «subscribes» "Subscribes", «hours» "Sets hours", «logins» "+ staff logins".
- Phone: one chip line at a time in the caption band; the column it belongs to gets a thin outline while it shows.

b9 SAY: "To remember it: infrastructure, platform, software. As you go from I, to P, to S, you hand over more of the stack. Less control, but less work. On the job, this decides who patches what. When a new operating-system flaw is announced, an IaaS customer patches it that night; a PaaS or SaaS customer waits for the provider. Outside the objective list, you may also hear NaaS, network as a service: the same idea, applied to things like firewalls."
- SHOW: «remember» an arrow along the headings "I → P → S"; the headings glow in turn on «infrastructure», «platform»,
  «software»; «hand» the staircase steps light I → P → S; «less» "more control" under I and "less work" under S;
  «job» a tag "Who patches?"; «flaw» an amber badge "new OS flaw!" pops above the grid; «night» a moon + wrench on the IaaS OS cell; «waits» an hourglass on the PaaS and SaaS
  headings; «NaaS» a grey chip "NaaS: network as a service (not on the objective)" (phone: two lines in the caption band).
- Phone: the arrow runs along the headings; "more control" / "less work" under the end headings.

b10 PIN exam SAY: "On the exam: most control over the operating system means IaaS. Developers just deploying code means PaaS. Least management, a ready-made app in the browser, means SaaS."
- SHOW: narrated exam card.

### 8 · deployment — Public, private, hybrid (`deploy-models`, new)

Set: three empty panel outlines side by side (desktop); titles appear on their words.
Phone set: one panel at a time, full height (y 150–560), with the other two as 48-unit title tabs on top; the panels
crossfade on «public», «private», «hybrid».

b0 SAY: "Service models answer: how much do I rent? Deployment models answer a different question: whose cloud is it, and who else is using it?"
- SHOW: «rent» a small label "Service models: how much do I rent?" types; «deployment» it slides up and dims (not
  crossed out); «whose» "Deployment models: whose cloud is it? Who else uses it?" types under it.
- Phone: the two heading lines use y 40–125 and fade on b1's "public", before the panel tabs (y 102–150) appear.

b1 SAY: "A public cloud is run by a provider and shared by many customers over the internet. Each customer's things are kept separate, but they sit on the same pool of hardware. Huge scale, and you pay only for what you use."
- SHOW: «public» panel 1 "Public"; «many» one big building fills with tenant badges (A, B, Brightwater, C);
  «separate» thin walls between them; «pool» a shared floor slab under all of them; «pay» a meter.

b2 SAY: "A private cloud gives one organization the same self-service, elastic style of computing, but on infrastructure used only by that organization. It can be in its own data center, or hosted by a provider and dedicated to it. You pay for all of the capacity, whether you use it or not. So why choose it? Usually because strict rules control where and how the data is kept, or because the organization needs maximum control and isolation."
- SHOW: «private» panel 2 "Private"; «organization» a single "One org" badge lands; «self-service» two mini glyph
  tiles from cloud-why (self-service + elasticity) slide into the panel; «only» the badge pulses; «hosted» a second
  smaller building; «dedicated» its "dedicated" tag; «all» every floor of the building highlights, empty ones
  included; «why» a "Why choose it?" tag under the panel; «rules» it becomes "Why: strict data rules"; «kept» a small
  lock on a data icon; «maximum» the tag adds "· max control".

b3 SAY: "And a hybrid cloud combines the two, or a cloud and on-prem systems, connected so they work together."
- SHOW: «hybrid» panel 3 "Hybrid": a mini public cloud; «on-prem» a mini on-prem building beside it; «connected» a
  link line draws between them.

b4 SAY: "Think of it like a place to stay. Public cloud is a hotel: anyone can book a room, it's all maintained for you, and you pay per night. Private cloud is owning a house: it's all yours, and you pay for every room whether you use it or not. Hybrid is owning the house and booking hotel rooms for the relatives at the holidays. And the relatives walking over for dinner? That's the secure link between them."
- SHOW: «stay» a caption "Where to stay?" types above the panels; an icon and short captions in each panel's corner
  on their words: «hotel» hotel icon, «anyone» "anyone
  books", «maintained» "maintained for you", «night» "pay per night"; «house» house icon, «yours» "all yours",
  «every» "pay for every room"; «owning#2→own2» a house icon starts in panel 3; «holidays» a hotel joins it; «dinner» a dotted walking path between them labelled
  "the link".
- Phone: the «stay» caption goes on the tab row; the panels switch again in this beat on «hotel» (Public), «house»
  (Private) and «owning#2→own2» (Hybrid), each showing its icon at the top-right with its captions stacked under it.

b5 SAY: "Brightwater is going hybrid. The booking website runs in a public cloud, where customers can reach it from anywhere and it can grow in the spring. Patient records stay in the clinic, on-prem. And a secure link joins the two, so the booking system can check a pet's vaccinations in the records. Public cloud plus on-prem, connected: that makes Brightwater a hybrid cloud."
- SHOW: the three panels slide away; a Brightwater picture in the SAME orientation as VpcMap: the clinic (R1 + Records)
  at LEFT x≈110, the public cloud at RIGHT x≈780. «website» "Booking site" in the cloud; «anywhere» three small customer icons appear around the cloud; «spring» a small ×3 spike
  glyph beside it; «records» "Records" in the clinic; «link» a locked link draws horizontally at y≈330 (the height
  the VPN tunnel will use); «check» a packet "Vaccinated?" travels booking → records and "✓ Yes" travels back (2.5 s
  round trip); «connected→con5» the link pulses; «hybrid#2→hyb5» label "Hybrid cloud".
- Phone: cloud on top, clinic below, the link vertical; "Vaccinated?" travels down, "✓ Yes" up.

b6 SAY: "A common hybrid trick has a name: cloud bursting. Apps and their jobs, called workloads, normally run in the private cloud. When it runs out of room, the overflow bursts into the public cloud for a while."
- SHOW: the picture swaps (0.5 s) to a private-cloud box (left) and a public-cloud box (right); «bursting» title "Cloud
  bursting"; «workloads» blocks fill the private box; «room» the box outline turns amber (full); «overflow» extra
  blocks spill over an arrow into the public box; «while» they drain back once the rush passes.
- Phone: private box bottom, overflow arrow up into the public box on top.

b7 SAY: "Two traps to watch for. First, private is about who shares the hardware, not about security. A public cloud network can be locked down tightly, and a private cloud can be set up badly. Second, you may see community cloud as an answer: several organizations with the same needs sharing one cloud, like a group of hospitals with the same privacy rules. It's not on the objective list, but it's a real model and a common distractor."
- SHOW: «traps» two empty card outlines (amber); card 1 types in halves: «hardware» "Private = who shares the hardware", «security» "…not how
  secure"; «locked» a mini public cloud with a closed lock ✓; «badly» a mini private cloud with an open lock (amber).
  Card 2: «community» heading "Community cloud"; «several» three organization badges under one cloud; «hospitals» the badges turn into hospital icons; «objective» a tag
  "not on the objective list"; «distractor» a pill "common distractor".
- Phone: the two cards full width, stacked, two lines each.

### 9 · nfv — Network functions as software (`nfv-boxes`, new)

Set: only the title area (no empty rack).
Phone set: the same; the title wraps to "Network functions" / "virtualization (NFV)".

b0 SAY: "Before we build Brightwater's cloud network, one idea that makes it all possible. In chapter one point two, you met virtual appliances: a firewall or a router running as software instead of on its own box. Network functions virtualization, NFV for short, takes that idea from one box to a whole network."
- SHOW: «idea» a 1.2-style firewall appliance (KIT Firewall) drops in; «chapter» a "1.2" tag lands on it; «virtual» it
  morphs into a VM tile (Glyph 'vm') labelled "Firewall (software)"; «router» a router appliance does the same beside
  it; «box» ghost outlines of the two original boxes fade; «NFV» the title "Network functions
  virtualization (NFV)" types; «whole» three more appliances appear in a row and turn into VM tiles.

b1 SAY: "Picture a chain of clinics opening a new branch. The old way, each branch gets three boxes: a router, a firewall, and a WAN optimizer. A WAN, a wide area network, is the links between sites, and the optimizer compresses traffic over them to make slow links feel faster. Three boxes to ship, to rack, and to keep running."
- SHOW: «branch» the tiles clear and a branch-office outline with an empty rack draws; boxes drop into the rack:
  «router→rtr1», «firewall→fw1», «optimizer→opt1»; «sites» two small site dots joined by a line labelled "WAN";
  «compresses» a squeeze glyph on the optimizer; «ship» a truck "×3"; «rack» each box's power LED blinks; «running» a
  wrench.

b2 SAY: "With NFV, the branch gets one standard server. All three jobs run on it as software, each in its own virtual machine. Each one is called a virtual network function, a VNF. Here's the part people mix up. One virtual firewall on its own is just a virtual appliance. NFV is the whole system: a pool of standard servers, plus management software that starts, connects and scales these functions for you."
- SHOW: «one» the three boxes slide into one server outline; «jobs» they become three tiles labelled by JOB glyph
  (router, firewall, compress), not tenants; «machine» each tile gets a VM border; «VNF» a "VNF" pill on each; «mix» an amber "mix-up" tag; «appliance» one
  firewall tile alone at left, labelled "virtual appliance"; «system» a row of three servers labelled "pool";
  «management» a control-panel icon above the pool with lines to every tile; «scales» one tile clones.
- Phone: the tiles stack vertically inside a tall server (70 units per tile); the appliance and the pool stack under it.

b3 SAY: "Traffic is steered from one function to the next, router, then firewall, then optimizer, just as if the boxes were cabled together. That's called service chaining."
- SHOW: «steered» a packet enters the server; it visits the tiles in order on «router→rtr3», «firewall→fw3»,
  «optimizer→opt3»; «chaining» a curved arrow through all three labelled "service chaining".
- Phone: the packet runs top → bottom.

b4 SAY: "And here's why it matters. Need a second firewall? Start another copy, in minutes, not weeks. A firewall update? It's a software change, pushed from head office. Quiet month? Shut copies down."
- SHOW: «second» the firewall tile outlines; «copy» a second firewall tile clones beside it (pop); «minutes» a clock
  "minutes" beside a struck "weeks"; «update» a download arrow from "Head office" into the firewall tile; «pushed» a
  ✓; «shut» the extra copy fades out.
- Phone: the clone appears to the right of the firewall row.

b5 SAY: "This is also why cloud networking feels instant. When you create a gateway or a load balancer in a cloud console, nobody walks into a data center with a box. The provider's software starts it on shared servers. NFV is often paired with SDN, software-defined networking, which controls the network centrally. That's chapter one point eight."
- SHOW: «instant» a lightning tag; «create» a console window with a "Create gateway" button clicked; «nobody» a
  person-carrying-a-box icon greys out; «starts» a VM tile "Gateway" appears in a big shared rack; «SDN» a chip "SDN =
  central control (1.8)" next to "NFV = functions as software".
- Phone: the two chips as two full-width rows at the bottom.

### 10 · vpc — Your own network in someone else's cloud (`vpc-build`, new; VpcMap introduced)

Set: a large outline "Provider's public cloud" spanning the frame, with faint other-tenant blocks. The VPC is built
directly at its VpcMap slot (desktop x 460–930; phone x 20–520, y 200–470), so nothing has to slide into place later;
the left area (desktop x 30–440) / bottom band (phone y 490–660) is a **workbench**. Desktop workbench rows (they must
not collide with the internet cloud's slot, x 220–440, y 130–270, which b2b uses): checklist strip y 70–110; ruler
y 300–360; range + count y 380–440. On b5 «table» the ruler and range fade and the two route tables use y 120–400 (the
cloud has gone by then); b7's three conditions use y 410–512. The checklist strip stays until b8 «where».
Phone set: the provider outline and tenant blocks as a band at y 150–185; a two-line title "Virtual private cloud" /
"(VPC)" at x 24, y 72 / 98 (≤ 240 wide) with the "Azure: VNet" pill at (24,128); title and pill fade on b2 «range», when
the VPC label takes over, so the internet cloud's slot (x 290–500, y 45–165) is free for b2b. Phone workbench: one-row
checklist strip "1 Range · 2 Subnets · 3 Routes · 4 Rules" (≈ 380 units) at its top, the ruler block under it.

b0 SAY: "Now let's build. Brightwater's booking servers will sit on hardware shared with thousands of other customers. So how does Dana give them their own network, with her own addresses and her own rules, that nobody else can see? With a virtual private cloud: a VPC. Microsoft calls it a VNet."
- SHOW: «thousands» the tenant blocks pulse; «own» an empty fenced outline draws at the VPC slot; «addresses» a faint
  "10.20.?.?" tag inside; «rules» a small shield on the fence; «nobody» the tenant blocks dim further; «VPC» title
  "Virtual private cloud (VPC)"; «VNet» a pill "Azure: VNet".

b1 SAY: "A VPC is a private, isolated network that you define inside the provider's public cloud. Careful with that name: a virtual private cloud is not a private cloud. The hardware underneath is still shared. Your network is isolated by software."
- SHOW: «isolated» the fence thickens; «define» corner handles appear on the fence (you draw it); «Careful» an amber
  "!" beside the title; «not» an amber pill "VPC ≠ private cloud"; «shared» the tenant blocks flash
  under the fence; «software» the fence becomes a dashed "software wall".

b1b SAY: "Think of a business park. The provider owns the land; you lease a fenced plot and lay out your own roads. The VPC is your plot, the areas inside it will be your subnets, and the road signs will be your route tables. Where it breaks: a real fence is visible. A VPC's walls are software, and one wrong route or rule can quietly open a door."
- SHOW: «park» the provider outline gets a "business park" tag; «plot» a small "your plot" sign on the fence; «roads»
  faint road lines inside; «areas» two dashed area outlines ghost in (the future subnets); «signs» an arrow sign icon
  at the boundary between them; «breaks» a "Where it breaks" tag; «visible» a small solid fence icon "real fence"; «walls» the VPC's dashed
  wall glows; «quietly» a gap opens in the dashed wall (amber) and
  closes again.

b2 SAY: "Dana makes four decisions. First, an address range for the whole VPC: ten dot twenty dot zero dot zero, slash sixteen. That slash number says how much of the address is fixed. Slash sixteen fixes the first two numbers, ten and twenty, so the range runs from ten dot twenty dot zero dot zero all the way to ten dot twenty dot two fifty-five dot two fifty-five. That's sixty-five thousand five hundred and thirty-six addresses. Don't memorize that number: slash sixteen is simply the big range."
- SHOW: «four» a four-chip checklist strip in the workbench ("1 Range", "2 Subnets", "3 Routes", "4 Rules"), empty;
  «first» chip 1 highlights; «range» the VPC label "VPC 10.20.0.0/16" types; «slash» the "/16" highlights;
  «address#2→ruler» a four-box ruler `10 . 20 . x . x` draws, unlocked; «fixed» a caption "/n = how much is fixed"; «fixes» the
  first two boxes lock (shaded); «runs» "10.20.0.0" types; «way» "– 10.20.255.255" types; «sixty-five» "65,536
  addresses"; «memorize» that number dims with a "no need to memorize" tag; «big» a tag "/16 = the big range".
- Phone: the strip at the workbench top, the ruler (four 70-unit boxes) under it, the range and count under that
  (32 + 70 + 24 + 24 = 150 of 170 units).

b2b SAY: "Notice what kind of addresses these are. Ten dot anything is a private range. It's meant for inside networks, and routers on the internet won't carry it. To be reached from the internet, a machine needs a public address, one that's unique in the whole world. Chapter one point seven lists the private ranges. For today, remember: ten dot twenty is private."
- SHOW: «Notice» the VPC label glows; «anything» a "10.x.x.x" tag; «private» it becomes "private: inside networks
  only", attached to the VPC label; «carry» an internet cloud draws in
  its VpcMap slot and a "10.20.x.x" packet bounces off its edge (neutral ✕: the rule working); «public» a globe chip
  "public = unique worldwide" beside the internet cloud; «seven» a chip "private ranges + /n: chapter 1.7"; «remember»
  a pill "10.20 = private" on the VPC label.
- Phone: the private tag goes in the workbench (the public subnet box would cover it under the VPC label in b3); the
  internet cloud draws at its slot (the title has gone) and the globe chip sits beside it.

b3 SAY: "Second, split it into subnets. A public subnet, ten dot twenty dot one dot zero slash twenty-four. Slash twenty-four fixes three numbers, so that's two hundred and fifty-six addresses. And a private subnet, ten dot twenty dot two dot zero slash twenty-four."
- SHOW: the internet cloud fades (it returns in b8); «second» checklist chip 1 ✓, chip 2 highlights; «public→pub3» the
  public subnet box draws in its slot, label "Public subnet / 10.20.1.0/24"; «three» the ruler shows three locked
  boxes and "256"; «private→priv3» the private subnet box, "Private subnet / 10.20.2.0/24".
  (Availability zones were cut from the narration in v2: not on the objective, not in the quiz; the chapter page keeps
  them.)

b4 SAY: "Third decision: route tables. Fourth: security rules. We'll do the route tables right now, because they're the whole secret."
- SHOW: «third» checklist chip 2 ✓, chip 3 highlights; «fourth» chip 4 outlines; «secret» chip 3 pulses.
- Phone: the one-row checklist strip (no 2×2 grid); it fades on b5's "table".

b5 SAY: "Every subnet has a route table. Each line reads: traffic for this destination goes to this target. Here's the public subnet's table. Line one: ten dot twenty dot zero dot zero slash sixteen goes to local. Anything inside the VPC stays inside the VPC. That line always exists. Line two: zero dot zero dot zero dot zero slash zero, which means anything else, goes to the internet gateway, the VPC's door to the internet."
- SHOW: «table» an empty table frame "Public route table" in the workbench, tinted like the public subnet;
  «destination» header "Destination → Target"; «one» row 1 starts, «ten» "10.20.0.0/16" types, «local» "local";
  «stays» a dot packet bounces inside the public subnet and back off the VPC edge; «always» a pin icon on row 1;
  «two» row 2 starts, «zero#3» "0.0.0.0/0" types; «else» a small tag "= anything else"; «gateway» "→ Internet gateway" and
  the IGW door draws in its slot on the VPC edge; «door» the door opens and closes once.
- Phone: both tables stack in the workbench under one shared header (24 + 2 × (24 + 2 × 24) = 168 of 170 units); the
  IGW on the VPC top edge.

b6 SAY: "Now the private subnet's table. Line one, exactly the same: local. Line two: anything else goes to the NAT gateway, a second kind of door, one that only lets traffic out. More on it in the next scene. And that's it: that one line is the only difference between a public subnet and a private one."
- SHOW: «private→ptab» the "Private route table" frame under the public one; «same» row 1 (10.20.0.0/16 → local);
  «NAT» row 2 (0.0.0.0/0 → NAT gateway) and a dashed EMPTY slot outline pulses at the NAT slot in the public subnet,
  tag "NAT gateway"; «only» a one-way arrow glyph on the slot; «next» a "→ next scene" tag and the IGW and the NAT slot
  pulse together with "≠"; «difference» an amber ≠ outline on the two row-2 TARGET cells only (the destinations are
  identical).

b7 SAY: "This is the part people mix up. Being public isn't a setting on the server. It comes from the subnet's route. A server is reachable from the internet only if its subnet routes to the internet gateway, it has a public address, and the security rules allow it."
- SHOW: «mix» an amber "mix-up" tag; «server» a ghost server outline in the public subnet with a crossed-out toggle "Public: ON" (amber); «route»
  the public table's row 2 flashes; the three conditions type in the workbench: «routes» "Route to the internet
  gateway ✓", «address» "A public address ✓", «allow» "Rules allow it ✓".
- Phone: the three conditions as three full-width rows in the workbench.

b8 SAY: "So where does everything go? The load balancer and the booking web servers face customers, so they go in the public subnet. The booking database, ten dot twenty dot two dot ten, goes in the private one. It's never exposed to the internet."
- SHOW: «where» the provider outline, tenant blocks and the whole workbench fade, and the internet cloud returns in its
  slot (the frame now equals the gateways set minus the NAT box); «load» the load balancer drops into its slot; «web»
  the web stack of two ("Booking web / 10.20.1.10" on the front one); «database» "Booking DB / 10.20.2.10" with a lock
  in the private subnet; «never» the lock glints.

b9 SAY: "In Lab eight, you'll build a small model of this, with one router standing in for the cloud, and prove that the public subnet can be reached and the private one can't. The lab reaches the web server by its private address. That's a shortcut: the lab's 'internet' is just one more router you control, and the lab explains it."
- SHOW: «eight» a lab strip "Lab 8 · A VPC of Our Own" at the bottom-left; «router» a small router icon "CloudGW" on
  the strip; «reached» a ✓ on the public subnet; «can't» a neutral ✕ on the private subnet; «shortcut» a tag "model
  shortcut" on the strip; «control» a small router icon "ISP (you control it)". All of it fades on the beat's last word, so the scene ends on the gateways set.
- Phone: the lab strip full width in the bottom band.

b10 PIN exam SAY: "On the exam: a VPC is an isolated network inside a public cloud. Public subnets route to the internet gateway. Private subnets don't."

### 11 · gateways — Internet and NAT gateways (`nat-gw`, new; VpcMap)

Set: VpcMap: internet cloud with the update server, IGW, public subnet (LB + web stack), the EMPTY dashed NAT slot,
private subnet (DB). Customer entry point at (90,110). visual.enter: 'cut' (identical to vpc's last frame).
Phone set: VpcMap phone slots; the translation table and notes live in the bottom band (y 490–660); during b2–b6 the
LB and web stack dim to 40% so the vertical DB → NAT → IGW → internet path and its chips read cleanly. Desktop: packet
chips are packet cards in the free area (VpcMap "Packets").

b0 SAY: "A VPC on its own is sealed. Its servers can talk to each other, but nothing else. Gateways are the doors. The exam calls them cloud gateways, and names two."
- SHOW: «sealed» the VPC edge thickens; «talk» a packet bounces web ↔ DB; «doors» the IGW and the empty NAT slot pulse
  (no NAT label yet); «cloud» heading "Cloud gateways" (phone: in the bottom band, empty at b0); «two» the two door positions get small
  numbers 1 and 2.

b1 SAY: "The internet gateway connects the VPC to the internet, in both directions. Customers come in to the booking web server, and its replies go out."
- SHOW: «internet» the IGW gets its label "Internet gateway"; «both» ↔ arrows on it; «come» a customer packet travels
  customer → internet → IGW → "Booking web 10.20.1.10" (the LB stays still); «replies» the reply travels back out.

b1b SAY: "Inside the VPC, servers keep their private addresses. In Amazon's cloud, on the way out, the gateway swaps a server's private address for a public address the provider gave that server, one to one, and back again on the way in. Because the server has its own public address, the internet can find it."
- SHOW: «keep» the web server's address line becomes "private 10.20.1.10" (desktop label line 2; phone address tag);
  «swaps» a reply packet's chip flips "private address" → "public address" as it crosses the IGW; «one» a "1 : 1" label on the IGW; «back» the next inbound packet's chip flips
  "public address" → "private address" crossing in; «own» the web server's address line flips to "public address" and glows; «find» the customer → IGW path glows ✓.

b2 SAY: "But the database is different. It needs to reach out for updates, and nobody must reach in. So let me ask you: why can't it just send its request out through the internet gateway, like the web servers do? Think about what address the update server would reply to."
- SHOW: «database» the DB highlights; «updates» the update server pulses in the cloud; «nobody» a grey wall at the
  DB's subnet edge; «ask» a "?" pops between the DB and the IGW; «internet→trial» a dashed trial
  path DB → IGW → internet draws; «web» the web stack's "public address" line glows for contrast; «reply» a return arrow from "Update server
  198.51.100.10" starts back.
- (Spoken guess G2. The answer is the next beat.)

b2b SAY: "The internet gateway only works for servers that have their own public address, and the database deliberately doesn't have one. So there's no address the reply could come back to. You'll hit exactly this wall at the end of Lab eight. The fix is a NAT gateway, NAT for network address translation: it swaps addresses on packets as they pass. The private subnet's route sends anything bound for the internet to it."
- SHOW: «only» the IGW and the web server's public chip link with a thin line; «doesn't» a chip "no public address"
  on the DB; «back→noback» the return arrow stops in the internet cloud with
  a red ✕ (a real fault: the design as drawn doesn't work); «eight» a lab chip on two lines "Lab 8 · step 7:" / "the
  private subnet's other problem" (desktop: free area; phone: bottom band); «fix» the NAT gateway box drops into its
  slot with its label "NAT gateway"; «translation» "NAT = network address translation" on the free area's top line
  for 2 s (it doesn't fit beside the NAT slot); «route» the private route row "0.0.0.0/0 → NAT gateway"
  flashes in the free area; «sends» the path DB → NAT draws.
- Phone: both texts in the bottom band, two lines each ("Lab 8 · step 7:" / "the private subnet's other problem";
  "NAT = network" / "address translation").

b3 SAY: "Watch one update request, step by step. The database, ten dot twenty dot two dot ten, sends from a temporary port it picked, five oh one two three, the ephemeral port idea from chapter one point one. The NAT gateway rewrites the source to its own public address, two oh three dot zero dot one one three dot nine, port six one zero zero one, and it writes one line in its translation table."
- SHOW (desktop: the dot moves, its packet card re-types in the free area): «step» a packet chip "From 10.20.2.10"
  appears at the DB; «ten» the DB's address under it glows; «five» ":50123"
  types onto the chip; «ephemeral» a small "1.1" tag; «NAT» the packet moves to the NAT gateway and pauses; «rewrites»
  the old source strikes out and fades (amber); «address» "203.0.113.9" types digit by digit over ~2.5 s;
  «port#3→port» ":61001" types; «writes» the translation table appears in the free area (y 350–500, under the packet card), header
  "Public port | Belongs to"; «line» its first row types "61001 | 10.20.2.10:50123".
- Phone: two-line chip left of the path ("From" / "203.0.113.9:61001"); the table in the bottom band.

b4 SAY: "The full path out is: database, to the NAT gateway, to the internet gateway, to the internet. Whatever happens on the way, the update server only ever sees the NAT gateway's public address, never the database's. That's why, in Amazon's cloud, the NAT gateway lives in a public subnet: it needs that subnet's route to the internet gateway. That doesn't make the database public. It's still in the private subnet, with no public address."
- SHOW: «path» the packet continues NAT → IGW → internet → "Update server 198.51.100.10"; «internet#2→inet4» the packet reaches the update server; «sees» the packet card
  "From 203.0.113.9:61001" glows with a small tag "all it sees"; «never» the DB's "10.20.2.10" (faint, back at the DB)
  gets a neutral "hidden" tag; «lives» a ring on the NAT gateway's position in
  the public subnet; «needs» the public route row "0.0.0.0/0 → Internet gateway" flashes; «doesn't→notpub» the DB's
  lock glints with a "still private" tag; «still» the private subnet's outline glows.

b5 SAY: "The update server replies to two oh three dot zero dot one one three dot nine, port six one zero zero one. The NAT gateway looks up six one zero zero one in its table, finds the database, rewrites the destination back, and delivers it."
- SHOW: «replies→rep5» a reply chip "To 203.0.113.9" leaves the update server toward the NAT; «port→port5» ":61001"
  glows on it; «looks» the table row highlights; «finds» its right cell glows; «rewrites→rw5» the destination re-types
  "To 10.20.2.10:50123"; «delivers» the packet reaches the DB with a ✓.

b6 SAY: "Now an attacker sends a packet to the same public address, on a port that isn't in the table. No matching line. Dropped."
- SHOW: «attacker» an attacker packet "To 203.0.113.9:4444" travels from the attacker point to the NAT; «port→port6» its ":4444" glows amber; «table→scan6»
  the table scans its rows with a dashed outline; «no» "no match"; «dropped» a neutral ✕ (blocked, the gateway doing its
  job) and the packet falls away.

b7 SAY: "That's the whole trick. A NAT gateway only lets conversations that started inside get back in. It's the same remember-the-conversation idea as the stateful firewall from chapter one point two. And since many private servers share its one public address, told apart by port numbers, it's really a kind of NAT that uses ports, called port address translation, PAT. Chapter two point one covers that in depth."
- SHOW: «trick» the banner "Out, but never in" (the SAME pill component as the cold open); «started» a small row
  beside the NAT "started inside → back in ✓"; «stateful» a callback chip: the 1.2 Firewall drawing with a memory icon
  and a "1.2" tag; «share» two more servers draw in the private subnet (desktop (560,390) and (830,390); phone x 120 and
  x 250) and send through the NAT, rows "61002 | …" and "61003 | …" type; «numbers» the port column highlights; «PAT»
  a chip "PAT = port address translation (2.1)".
- Phone: the banner takes the bottom band's top line and the table shifts down one row (34 + 30 + 3 × 30 = 154 of
  175 units).

b8 SAY: "In Lab nine you'll set this up and watch the translation table yourself. One heads-up: in the lab, one router, CloudGW, plays the cloud's whole edge, so the public address you'll see is its own, two oh three dot zero dot one one three dot six. The router calls that the inside global address, and the database's own address the inside local. If the port number doesn't change, that's fine: the router keeps it when it's free."
- SHOW: «nine» a lab strip "Lab 9 · The NAT Gateway"; «watch» the table's rows pulse; «CloudGW» a router icon
  "CloudGW" on the strip; «plays» a note "In the lab: CloudGW plays the whole edge"; «address→addr8» "Public address:"
  starts under it; «two→ip8» "203.0.113.6" types digit by digit, finishing on «six»; «global» the table header "Public
  port" relabels "Inside global"; «local» "Belongs to" relabels "Inside local"; «change» a tag "the port may stay the
  same"; «free» the row's port cell pulses.
- Phone: the table hides; the bottom band shows four lines in turn: "In the lab: CloudGW = the edge" («plays»),
  "Public: 203.0.113.6" (typed from "two" to "six"), "Inside global = public" («global»), "Inside local = the DB" («local»); the
  port tag replaces the first line on «change».

b9 SAY: "Let's lock it in, side by side. Internet gateway: both directions, one to one, used by public subnets, for customers reaching a website. NAT gateway: outbound only, many to one, used by private subnets, for a database downloading updates. Can the internet start a connection? Through the internet gateway, yes, if the rules allow it. Through the NAT gateway, never."
- SHOW: the map fades to 15% and a comparison card builds COLUMN BY COLUMN: «lock→cols» the two column headings and the
  row labels (Direction / Translation / Used by / Typical use / Internet can start one?); Internet gateway cells on
  «both→ig1» "Both ways", «one→ig2» "1 to 1", «public→ig3» "Public subnets", «customers→ig4» "Websites"; NAT gateway
  cells on «outbound→na1» "Out only", «many→na2» "Many to 1", «private→na3» "Private subnets", «downloading→na4»
  "Updates"; last row: «start→q5» the row label highlights, «yes→ig5» "Yes (if rules allow)", «never→na5» "No".
- Phone: the card fills y 120–560: label column 150 wide, two value columns 171 wide, cells ≤ 15 characters ("Yes, if
  allowed" instead of "Yes (if rules allow)"), the last label on two lines ("Internet can" / "start one?"), rows 52
  tall.

### 12 · sg-lists — Security groups and lists (`sg-list`, new; VpcMap)

visual.enter: default dissolve (gateways ends on its comparison card over a dimmed map, so a cut would jump).
Set: VpcMap with the internet cloud and clinic hidden. A gate on the private subnet's top border (security list) and a
badge-reader door on the DB (security group), both unlabelled. Desktop: the list card lives at x 24–452, y 70–520;
every rule is TWO lines (line 1 "100 · Deny · known attackers" in full text colour with the rule number in a fixed
50-unit column; line 2 the exact match text, typed only when the rule is read), 52 units per rule; Inbound header +
4 rules on top, Outbound header + 3 rules under it (unfolds later). Row scans reuse 1.2's FwRules look (dashed outline
= checked, no match; fill = match), extracted as a shared `RuleRows` helper.
Phone set: VpcMap `shift: { y: -160, part: 'map', cue: first cue }` puts the subnets at y 62–310 (web server ~y 122,
gate ~y 192, DB ~y 252); the lower panel y 345–660 is drawn outside the shifted group and shows ONE direction at a
time: header "Inbound · read top down" or "Outbound · read top down"
with a dim tab for the other direction; rules two lines each, 56 units per rule (Inbound 34 + 4 × 56 = 258 units).
Packet chips ride to the LEFT of the vertical web → gate → DB path, clamped inside x 24–516. The gate and the door keep
only their glyphs on phone; their names are the lower panel's title ("Security group · on the server" in b1, "Security
list · on the subnet" above the Inbound header from b2). Desktop chips ride to the RIGHT of the path in short form
(":51544 → :5432", x 715–890).

b0 SAY: "There's no physical firewall in a VPC to point at. Instead, providers give you two kinds of software rule sets, and the exam wants you to tell them apart. Both match traffic by address, protocol and port, like the firewall rules in chapter one point two. They differ in two ways: where they apply, and whether they remember."
- SHOW: «physical» a ghost 1.2 Firewall outline appears in the free area and fades; «two» the gate and the door pulse
  (no labels yet); «apart» each gets a "?" outline; «address», «protocol», «port» three chips type under them ("address · protocol · port");
  «rules» a thumbnail of the 1.2 rule table, tagged "1.2", slides in and out; «where» a tag "Where?"; «remember» a tag
  "Memory?".

b0b SAY: "Back to the business park. The list is the guard at the gate of one area: everyone going in or out gets checked, and the guard has no memory. The group is the badge reader on one building's door: it knows its own rules, and it remembers who just stepped out."
- SHOW: «guard» a guard icon on the gate + label "List = gate guard, no memory"; «checked» an in-dot and an out-dot
  both stop at the gate for 0.4 s; «badge» the door's reader lights + label "Group = badge reader, remembers"; «knows» a tiny rule card on the door;
  «stepped» a dot walks out through the door and back in freely.
- Phone: the two labels in the lower panel, one per line.

b1 SAY: "A network security group is attached to individual resources, like one virtual machine. And it's stateful. If a connection is allowed in, the replies are allowed out automatically. You usually write only allow rules, and anything not allowed is denied. Dana's group on the database says just one thing: allow the database's port, five four three two, only from servers in the web-servers group."
- SHOW: «individual» the door's label "Security group (on the server)"; «stateful» a memory chip "Stateful: remembers";
  «in» an in-arrow passes the door ✓; «automatically» a reply arrow goes out by itself; «denied» "else: denied" as the
  rule card's last line; «five» the rule card types "Allow TCP 5432"; «web-servers» "from web-servers group".
- Phone: the lower panel's title "Security group · on the server" and the rule card ("Allow TCP 5432" / "from
  web-servers") sit in the lower panel for this beat.

b2 SAY: "A network security list, often called a network ACL, an access control list, applies to a whole subnet. It's just like the access list you built on R1 in Lab seven. Every packet entering or leaving the subnet is checked. In the most common design, it's stateless: each packet is judged on its own. Rules are numbered, read in order, and the first match wins."
- SHOW: «subnet» the gate's label "Security list (on the subnet)"; «access» a chip "ACL = access control list";
  «seven» a "Lab 7" tag on it; «entering» an in-dot and an out-dot both get checked at the gate; «stateless» a chip
  "Stateless: no memory"; «numbered» the inbound rules appear in PLAIN form only: "100 · Deny · known attackers",
  "200 · Allow · database queries from the public subnet", "300 · Allow · replies to the database's requests",
  "* · Deny · everything else"; «first» an arrow runs down the rule-number column, "first match wins".
- Phone: on «numbered» the security-group card shrinks to a chip beside the door ("SG: 5432 from web") and the lower
  panel shows "Inbound · read top down".

b3 SAY: "This is the trickiest part of the chapter, so let's go slowly. If it doesn't click the first time, that's normal: rewind it, and Lab nine will make it concrete. Let's follow one database query in, and its reply back out. The web server, ten dot twenty dot one dot ten, sends a query from its port five one five four four to the database on port five four three two."
- SHOW: the meta tags share ONE tag slot (desktop: above the list card, y 50), each replacing the last: «trickiest»
  an amber "trickiest part"; «slowly» "step by step" (no "½×", which looks like the player's speed badge); «normal»
  "normal to rewind ↺"; «nine» "Lab 9 makes it concrete"; «follow» the web server highlights; «query» a packet appears at the web server; «reply→rb3» a ghost reply arrow shows the way back out; «ten» "10.20.1.10" types on its
  chip; «five→src3» ":51544" types; «database#2→dst3» "→ :5432" types.
- Phone: one line under the four inbound rules (y 603–660) types "Trickiest part" on «trickiest», adds "· step by step"
  on «slowly», and becomes "Normal to rewind ↺" on «normal»; no Lab 9 chip on phone (b9 has the Lab 9 strip).

b4 SAY: "Entering the private subnet, the list is read top down. Rule one hundred blocks a range of addresses known for attacks. Our web server isn't in it, so no match. Rule two hundred: TCP five four three two from the public subnet. Match. Allowed."
- SHOW: «entering→ent4» the packet arrives at the gate; «top» the inbound card highlights; «blocks» row 100's exact
  text "from 198.51.100.128/25" types and glows; «web» the packet's source "10.20.1.10" glows beside it; «no» row 100 gets the dashed outline + "no match"; «two→r200» row 200's
  exact text "TCP 5432 from 10.20.1.0/24" types under its scan; «match#2→m200» row 200 fills; «allowed» ✓.

b5 SAY: "Then the security group on the database checks it: it's from a web server, so it's allowed, and the group remembers this conversation."
- SHOW: «checks» the packet moves to the door; «allowed→ok5» ✓; «remembers→rem5» a memory note "51544 ↔ 5432" on the
  group's chip.

b6 SAY: "Now the reply, from port five four three two back to port five one five four four. The security group lets it out automatically. It remembered. But the list has no memory. Leaving the subnet, it checks the reply like any other packet. Outbound rule one hundred: TCP to the public subnet on ports ten twenty-four to sixty-five thousand five hundred and thirty-five. Five one five four four is in that range, more on why that range in a moment. Allowed."
- SHOW: «reply» the reply chip "5432 →" appears at the DB; «back» "10.20.1.10:51544" types onto it; «automatically→auto6» it passes the door, the
  memory chip glowing; «memory→mem6» the gate's "Stateless: no memory" chip pulses; «leaving» the reply moves to the
  gate and the OUTBOUND rules unfold under the inbound ones in plain form ("100 · Allow · replies to the public subnet",
  "200 · Allow · HTTPS out", "* · Deny · everything else"); «outbound» the outbound card highlights; «hundred→o100» row
  100 gets its scan outline; its exact text types in two parts, «public→pub6» "TCP to 10.20.1.0/24," and
  «twenty-four» "ports 1024–65535"; «thirty-five» the "65535" end glows; «range» the port range highlights with
  "51544 ✓ in range"; «moment» a tag "why 1024? soon"; «allowed→ok6» ✓ and the reply reaches the web server.
- Phone: on «leaving» the lower panel switches to "Outbound · read top down".

b7 SAY: "Now let me break it. I delete that one outbound rule, rule one hundred, and the web server sends the same query again. Does it still work? Think about which packet the list checks on its way out."
- SHOW: «delete» out-100 is struck and fades; «web→web7» the web server highlights; «again» the query replays at 2× and passes inbound ✓ ✓ (phone: the panel
  shows Inbound briefly); «work» a "?" over the web server; «way» the outbound card highlights (phone: Outbound).
- (Spoken guess G3. The answer is the next beat.)

b8 SAY: "The query gets in fine. But the reply hits the final deny on its way out, and the web server just waits until it times out, even though every inbound rule was right. On the job, when a cloud app times out and the inbound rules look perfect, check the list's outbound rules first."
- SHOW: «fine» the two inbound ✓s re-glow; «deny» the reply hits row "*", which fills RED (a real fault); «times» an
  hourglass + "timed out" at the web server; «job» a pill "Timeout? Check the outbound rules"; «perfect» the inbound rows get small ✓ marks; «outbound→ob8» the
  outbound card glows.

b9 SAY: "The same is true the other way round. At two in the morning, when the database downloads its updates, outbound rule two hundred lets the HTTPS request out, and inbound rule three hundred has to let the replies back in. Stateless means: write the reply rule too. You'll trip over this yourself in the bonus step of Lab nine."
- SHOW: «same» out-100 is restored; «two→am2» a moon "2:00 a.m."; «downloads» an update request chip appears at the DB; «HTTPS» the update request leaves via out-200 (its
  exact text "TCP 443 to anywhere" types, ✓); «three» the reply enters: row 100 gets the dashed "no match" outline,
  then row 300 fills (exact text "TCP 1024–65535 from anywhere" types) ✓ — first match shown a second time; «write»
  a pill "Stateless = write the reply rule too"; «bonus» a lab chip "Lab 9 · bonus: a security list".
- Phone: Outbound on «HTTPS», Inbound on «three»; the lab chip as a full-width strip.

b10 SAY: "So why ports ten twenty-four and up? Different operating systems pick their temporary ports from different ranges, some starting at forty-nine thousand, some lower, so subnet lists usually allow the wider range. That wide range can wait; the one worth knowing is chapter one point one's, from forty-nine thousand up."
- SHOW: the card dims to 40%; «ports→nl» a number line 0–65535; «different» three small operating-system icons; «forty-nine» a narrow band 49152–65535 "some systems";
  «lower» a second band starting lower; «wider» a wide band 1024–65535 "lists allow this"; «wait» that wide band gets a "can wait" tag; «worth» the 49152
  band glows "know this (1.1)".
- Phone: the number line replaces the lower panel.

b11 SAY: "Using both is called defense in depth: two independent layers, so one mistake doesn't expose the server. And traffic has to pass both. A packet from that known-attacker range is stopped at the subnet's edge; the server's group never even sees it. Group on the server, stateful. List on the subnet, stateless."
- SHOW: «both→both11» the gate and the door light together; «defense» a tag "Defense in depth"; «mistake» the gate
  flickers off for 0.6 s while the door stays lit ✓; «pass» an arrow runs through the gate and then the door, tag
  "must pass both"; «range→atk» an attacker packet "from 198.51.100.200" reaches the
  gate, row 100 fills and the packet stops with a neutral ✕ (blocked: the rule doing its job); «sees» the door stays idle,
  tag "never reached"; «group#2→g11» summary line "Group: on the server · stateful"; «list» "List: on the subnet ·
  stateless".

b12 SAY: "One note, because the names vary. The objective's network security group is Microsoft's and Oracle's term; Amazon just says security group, and Microsoft's can attach to a subnet too, but it's still stateful. The stateless subnet list is Amazon's network ACL. For the exam, remember the contrast: groups, on resources, stateful. Lists, on subnets, typically stateless."
- SHOW: «names» three blank chip outlines and a "names vary" tag; «Microsoft's» a chip "Microsoft / Oracle: network security group" (Microsoft half lit); «Oracle's» the Oracle
  half lights; «Amazon» a chip "Amazon: security group"; «subnet→sub12» a small note "(Azure's can also go on a
  subnet)"; «still» it adds "· still stateful"; «ACL» a chip "Amazon: network ACL (the stateless list)"; «remember→rem12» the b11 summary lines re-glow.
- Phone: three two-line rows in the lower panel ("Microsoft, Oracle" / "network security group"; "Amazon" / "security
  group"; "Amazon" / "network ACL (the stateless list)").

### 13 · connectivity — VPN or Direct Connect (`vpn-dx`, new; VpcMap)

visual.enter: default dissolve (sg-lists ends with its rule card where the clinic and cloud now draw).
Set: VpcMap with the clinic (R1, Records, "Clinic 192.168.10.0/24") and the internet cloud; the VPN gateway slot is a
dashed, unlabelled outline. Desktop: the
Direct Connect path runs R1 → a carrier box at (300,450) → the VGW; route rows sit as small chips in each subnet's
bottom-right corner (public at y≈245, private at y≈465) and under R1 as two lines.
Phone set: VpcMap `shift: { y: +140, part: 'vpc', cue: first cue }` (from sg-lists' −160 map shift) moves only the VPC
group to y 330–620; the clinic inset (Records left, R1 right) and the internet cloud stay at the top, leaving a middle
band y 170–325. The VGW sits on the VPC top edge at (170,330). The VPN tunnel is two straight segments, R1 (155,100) →
the cloud's lower-left (300,150) → the VGW (170,330), crossing the middle band's centre. The left part (x 24–160) and
the right part (x 320–510) stay clear of it for chips; from b4 the Direct Connect path runs down the left part (clinic
→ carrier box (90,255) → VGW), after the route chips have faded.

b0 SAY: "A hybrid cloud only works if the clinic and the VPC can talk privately. The booking system needs to look things up in Records, without exposing either one to the internet. The objective names two ways to connect."
- SHOW: «hybrid» the clinic draws in; «privately» a dotted "?" line between the clinic and the VPC; «Records» Records
  highlights; «look» a "?" query packet waits at the web server; «two» two empty path slots appear (upper: "through the
  internet"; lower: "private").

b1 SAY: "Option one: a site-to-site VPN over the internet. You met site-to-site VPNs last chapter. Here one end is the clinic's router, and the other end is a VPN gateway that the provider runs for your VPC. Traffic between them is encrypted and tunneled across the ordinary internet. Single users can connect with a client-to-site VPN instead; chapter three point five covers both."
- SHOW: «site-to-site» the upper slot's label "Site-to-site VPN"; «last» a small "1.2" tag; «router» R1 rings;
  «gateway» the VPN gateway draws in its fixed slot with its label "VPN gateway"; «between» the tunnel tube (np-1-2b
  `tun()`) draws R1 → internet → VGW; «encrypted» a padlock on the tube; «tunneled» a locked packet travels through;
  «client-to-site» a chip with a laptop icon "client-to-site (3.5)".

b2 SAY: "Traffic finds the tunnel through the route tables. Each subnet's table gets a line: the clinic's network, one ninety-two dot one sixty-eight dot ten dot zero slash twenty-four, goes to the VPN gateway. And the clinic's router gets the matching line for ten dot twenty dot zero dot zero slash sixteen."
- SHOW: «finds» the waiting "?" packet moves to the VPC edge and stops; «tables» a "Route table" chip appears in BOTH
  subnets; «line» a new row starts in each; «one» "192.168.10.0/24"
  types in the public subnet's chip, then the private one's 0.3 s later; «goes» "→ VPN gateway" types in both;
  «matching» under R1: "10.20.0.0/16"; «sixteen» "→ tunnel" types under it.
- Phone: "R1:" / "10.20.0.0/16" / "→ tunnel" (three lines) in the left part under the clinic inset (x 24–160,
  y 185–250); "Both subnets:" / "192.168.10.0/24" / "→ VPN gateway" (three lines, ≈ 170 wide) in the right part
  (x 320–510, y 205–300). Neither crosses the tunnel; both fade on b4's "Option".

b3 SAY: "You can set it up in an afternoon, using the internet line you already pay for. The catch: the internet is shared, so speed and delay vary, and the provider caps each tunnel's bandwidth, far below what a dedicated circuit can carry."
- SHOW: «set» a small wrench "set up"; «afternoon» a clock "Hours"; «pay» a tag "$ already paid"; «shared» other traffic dots flow through the cloud
  beside the tunnel; «vary» a speed meter on the tunnel whose needle wobbles; «caps» the meter gets a ceiling line + tag
  "per-tunnel cap (set by the provider)"; «dedicated» a faint dashed outline of the lower path, "dedicated circuit
  (next)".
- Phone: the cap tag two-line under the cloud ("per-tunnel cap" / "(set by the provider)").

b4 SAY: "Option two: a dedicated private circuit, called Direct Connect in Amazon's cloud. Microsoft calls it ExpressRoute, and Google calls it Cloud Interconnect. It's a physical circuit from your network to the provider's, through a carrier, meaning a telecom company, or a shared data center, and it never touches the public internet."
- SHOW: «Option» (phone) the route chips fade; «circuit» a solid line starts from R1 along the lower slot; «Direct» the
  lower path's label "Direct Connect (AWS)"; «ExpressRoute» a smaller grey chip "Azure: ExpressRoute"; «Interconnect»
  "Google: Cloud Interconnect"; «physical» the line completes to the VGW; «carrier» the box "Carrier / shared data
  center" draws on the line; «telecom» its sublabel "telecom company"; «never» the internet cloud dims and a "no
  internet" tag sits on the line.

b5 SAY: "It's steady and fast, from about fifty megabits up to a hundred gigabits or more. Don't memorize those speeds; remember steady versus variable. But it costs more, it takes weeks to order and install, and here's the trap: it isn't encrypted by default. If you need encryption, you add it on top, for example by running a VPN across it."
- SHOW: «steady» a still meter on the lower path; «fifty» "50 Mbps – 100 Gbps+"; «memorize» the speed tags dim, "can
  wait"; «variable» both meters highlight side by side (still vs wobbling); «costs» "$$$"; «weeks» a calendar "Weeks";
  «encrypted→enc5» an open padlock with an amber "not by default" pill; «top→top5» a lock icon lands on top of the circuit line; «VPN» a small lock
  tunnel draws inside the circuit.

b5b SAY: "A picture to keep: a VPN is valuables in a locked case on a public bus: cheap and ready today, but sometimes stuck in traffic. Direct Connect is your own private road: slow and expensive to build, but always clear. Where it breaks: the road is private because it's separate, not because anything is locked."
- SHOW: «valuables» a locked case appears on the upper path; «bus» a bus picks it up; «traffic» other cars bunch
  around the bus; «road» the lower path widens into a road; «clear» a car speeds along it; «breaks» a "Where it breaks"
  tag; «separate» the road glows "separate"; «locked#2» the road shows no lock icon, tag "separate, not locked".

b6 SAY: "Brightwater's booking system makes a few hundred small lookups a day into Records. A VPN costs almost nothing extra and is ready by the afternoon, so Dana chooses the VPN. If the clinic ever moved all its records to the cloud and needed fast, constant access, Direct Connect would be worth it, and many companies keep a VPN as its backup."
- SHOW: «lookups» small packets trickle along the tunnel, tag "a few hundred / day"; «nothing» "$ ≈ 0 extra";
  «afternoon→aft6» the "Hours" clock re-glows; «chooses» the lower path dims, the upper tunnel glows, "Dana's choice ✓";
  «moved» ghost Records icons drift toward the cloud; «constant» a steady meter flashes; «worth» the lower path returns; «backup» the VPN redraws as a
  dashed line labelled "backup" beside it.

b7 SAY: "You'll build this tunnel in Lab ten, between the clinic's router and the cloud router. There, the routers pick the tunnel's traffic with an access list instead of a route, the tunnel covers the private subnet, and you'll test it from Records to the booking database. It's the hardest lab so far, but the exam only asks what each piece does, and the lab explains every piece in plain English."
- SHOW: «ten» a lab strip "Lab 10 · A Private Line to the Cloud"; «cloud→cr7» the VGW slot gets a tag "Lab: CloudGW";
  «access» R1's route chip morphs into an amber chip
  "Lab: access list 150"; «private» the private subnet glows as the tunnel's far end, tag "Lab: private subnet";
  «test» a ping packet Records → tunnel → Booking DB ✓; «hardest» a tag "advanced · ~70 min" on the strip; «exam» a
  faint CLI card with "exam: what each piece does"; «piece» its lines highlight one by one; «English» a ✓ "every piece explained".
- Phone: the bottom strip holds only "Lab 10 · A Private Line to the Cloud". The route chips faded at b4, so instead
  of R1's chip morphing, the DX path dims to 20% and the middle band's left part shows the lab notes one at a time:
  "Lab: access list 150" («access»), "Lab: private subnet" («private»), "advanced · ~70 min" («hardest»), then the
  "exam: what each piece does" CLI card («exam»).

b8 PIN exam SAY: "On the exam: a site-to-site VPN is quick, cheap and encrypted, over the internet. Direct Connect is private, consistent and costly, and not encrypted by default."

### 14 · scaling — Scalability and elasticity (`autoscale`, new)

Set: an empty stage with the faint dot grid. Desktop layouts: b0–b2 two panels side by side; from b3: chart x 40–520,
y 120–400; rule card x 560–920, y 120–260; server row x 560–920, y 300–420 with 8 slots (min 2 / max 8 visible as
outlines); clock pill at the chart's top-right.
Phone set: b0–b2 the two panels stacked (top / bottom); from b3: chart y 100–330 with the clock at its top-right, rule
card y 345–455, server row y 470–600 (8 slots at 58 units, scale 0.45); no "panels shrink to a strip".

b0 SAY: "These next two words appear together so often that people use them as if they mean the same thing. The exam doesn't. Scalability is a system's ability to handle more work by adding resources. There are two ways to add them."
- SHOW: «words» two word cards "Scalability" and "Elasticity"; «same» an "=" between them; «doesn't» the "=" turns into
  an amber "≠"; «scalability» the Scalability card rises to become the title; «two#2→ways» two empty panels.

b1 SAY: "Scale up, or vertical: make one server bigger, with more processor cores and more memory. Simple, but there's a ceiling, the biggest server you can buy, and resizing often needs a restart."
- SHOW: «up» left (phone: top) panel "Scale up (vertical)"; «bigger» one server grows taller; «cores» "+ cores";
  «memory» "+ memory"; «ceiling» a ceiling line; «restart» a ↻ icon.

b2 SAY: "Scale out, or horizontal: add more servers that share the work, behind a load balancer. Almost no ceiling, and one server failing doesn't take the service down. The opposite directions have names too: scale down makes a server smaller, and scale in removes servers."
- SHOW: «out» right (phone: bottom) panel "Scale out (horizontal)"; «more» servers multiply 2 → 4; «balancer» a load
  balancer draws above them; «failing» one server gets a red ✕ (a real failure) while traffic continues;
  «down#2→sdown» "↓ scale down" under the left panel; «in→sin» "← scale in" under the right.

b3 SAY: "Elasticity is something more. It's scaling that happens automatically, in both directions, following demand. The provider watches a measurement you choose, like how busy the servers are, adds servers when it rises past a threshold, and removes them when it falls. That's usually called autoscaling."
- SHOW: the panels clear; «elasticity» title "Elasticity = automatic, both directions" (phone: two lines);
  «automatically» an "auto" gear; «both» ↑↓ arrows; «watches» the chart's axes draw; «busy» y-axis label "how busy
  (CPU %)"; «threshold» the 70% line "add"; «falls» the 30% line "remove"; «autoscaling» a chip "autoscaling".

b4 SAY: "Here's Dana's rule for vaccination season. If the servers average over seventy percent busy for five minutes, add one. If they're under thirty percent for fifteen minutes, remove one. Never fewer than two, never more than eight. Why never fewer than two? If one server fails, the other keeps the site up, and since new servers take a minute or two to start, a spare is already running."
- SHOW: the rule card types line by line: «seventy» "> 70% for 5 min → add one", «thirty» "< 30% for 15 min → remove
  one", «fewer» "min 2" and the 8 slot outlines appear with 2 filled; «eight→max8» "· max 8"; «why» a "?" on the two filled
  slots; «fails» one of the two gets scaling b2's red ✕; «other→oth» the other glows, tag "site still up"; «new» an empty dashed slot outlines, "new server"; «start» an empty slot shows a loading
  spinner "1–2 min to start"; «spare» the second filled slot glows "spare".

b5 SAY: "Now, the first Monday of spring, eight in the morning. Bookings surge. Load climbs past seventy, and servers are added. By eight twenty, there are six. By early afternoon, the rush is over, and the group shrinks back to two."
- SHOW (the chart line is the ONE main mover; the servers and the clock are tied to it): «eight» clock "8:00 a.m.";
  «surge» the line starts climbing; «seventy→s70» it crosses 70%; «added» slots 3, 4, 5 fill exactly as the line
  holds above 70%, the clock stepping 8:05 → 8:10 → 8:15; «six» slot 6 fills, clock "8:20"; «afternoon» the line drops
  under 30% and slots empty one at a time, clock stepping to "1:00 p.m."; «shrinks» the last extra slot empties (2 left).

b6 SAY: "Remember the server sized for the busiest week, idle for forty-six? Now capacity follows the bookings: two servers most of the year, more on spring mornings, back to two every afternoon. Because billing is metered, removing servers matters as much as adding them: you stop paying almost the moment they're gone. That's Dana's first problem from the start of class, solved."
- SHOW: «remember» the cold-open year chart returns at full size (the same MiniChart, the same bars, the flat dashed
  capacity line and the hatched "idle: 46 weeks" band); «follows» the flat line morphs into a stepped line hugging the
  bars, and the hatched band shrinks to a thin sliver; «most» the long low steps glow; «spring» the spring steps glow; «metered» a bill meter beside the chart drops as the line steps
  down; «removing» a server icon slides out and the meter drops a notch; «paying» the needle swings low; «gone» a "$" tag fades; «solved» a ✓ and the chime.
- Phone: the chart full width (y 100–330), the meter under it.

b7 SAY: "One more way to see the difference. If Dana adds a server by hand every March, the site is scalable, but it isn't elastic. Every elastic system is scalable, but a scalable system isn't necessarily elastic."
- SHOW: «hand» a hand cursor drags a server in under "March"; «elastic» a tag "Scalable ✓ · Elastic —" (a plain dash,
  not a red ✕); «system» a nested diagram: an "Elastic" circle inside a "Scalable" circle.

b8 PIN exam SAY: "On the exam: elasticity means automatic scaling in both directions. Scalability alone just means it can grow."

### 15 · multitenancy — Sharing the building (`tenants`, new)

Set: the scene opens with a camera push into a redrawn copy of cloud-why's pooling tile (one host with VM slots),
growing to full frame over the first second (a deliberate callback, not a fourth new host picture). Desktop: a wide host
box with five VM slots. Badges everywhere use the same set as deployment b1: A, B, Brightwater, C, D.
Phone set: the host is drawn as five FLOORS from the start (full-width rows 50 units tall), so the "Brightwater" badge
fits and b4's apartment is a small morph.

b0 SAY: "Last idea, and it's the one that makes public cloud cheap. Multitenancy means many customers, called tenants, share the same physical infrastructure, while each sees only its own resources. It's the resource pooling from the start of class, seen from the customer's side."
- SHOW: «cheap» a "$" tag; «Multitenancy» label "Multitenancy"; «many» the slots fill with tenant badges; «only» each
  slot gets its own tint (each sees only its own); «pooling» a callback tile "Resource pooling" from cloud-why; «side» Brightwater's slot gets a "what you see"
  outline.

b1 SAY: "So how are tenants kept apart? Three layers. The hypervisor, the software that runs virtual machines on a physical server, keeps each customer's virtual machines separate. VPCs keep their networks separate, even when they use the same addresses: two customers can both use ten dot twenty dot zero dot zero slash sixteen and never see each other. And identity and access management, I A M, makes sure each customer's accounts can only touch that customer's things."
- SHOW: «apart» a "?" between two slots; «layers» three stacked bands outline (desktop y 110–220 / 240–360 / 380–480), the host shrinks into band 1;
  «hypervisor» a thin software layer under the slots, label "Hypervisor"; «physical→phys1» a physical server
  outline under that layer; «separate» walls drop between the slots;
  «VPCs» two fences draw in band 2; «same» a "?.?.?.?" placeholder in each; «ten» "10.20.0.0/16" types into both; «never» a dashed gap between the fences, "no route"; «identity» a key per tenant in band 3, label "IAM";
  «touch» each key opens only its own badge.
- Phone: band 1 y 100–270 (five floors at 34), band 2 y 285–445 (fences 230 wide side by side), band 3 y 460–600.

b2 SAY: "Sharing has trade-offs. A noisy neighbor: another tenant's heavy workload on the same hardware can slow yours a little, which is why some workloads pay for dedicated hosts. Isolation failures: a bug in the provider's isolation could, in theory, let one tenant see another's data. It's rare, but it's one reason some organizations with strict rules about their data keep it in a private cloud."
- SHOW: the bands fade back to the host; «noisy» tenant C's usage bar spikes; «slow» Brightwater's dips (phone: horizontal
  bars per floor); «dedicated» a tag "dedicated host" + a small host with one badge; «bug» a hairline crack (amber) on
  one wall; «see» a dashed peek arrow through the crack; «rare» a "rare" tag; «strict» a tag "strict rules"; «private» a small private-cloud building with a lock, tag "strict data rules".

b3 SAY: "And where your data lives. Providers run regions all over the world, and you choose where your data is stored. Some laws require it to stay in a particular country, which chapter four point one calls data locality."
- SHOW: «regions» a simple world strip with three region pins; «choose» Brightwater's data pin is chosen; «laws» a
  small gavel icon; «country» a country outline highlights around the pin; «locality» a chip "data locality (4.1)".

b4 SAY: "Think of an apartment building. Everyone shares the foundations, the plumbing and the elevator, which makes each apartment far cheaper than a house, while locked doors keep each home private. The analogy breaks here: apartment walls are physical. Cloud walls are software, so they're only as strong as the provider's code and your own settings."
- SHOW: «apartment» the host redraws as an apartment building (floors = VMs; phone: the floors gain windows and a
  roof); shared parts labelled on «foundations», «plumbing», «elevator»; «cheaper» a "$" vs a house "$$$"; «locked» a
  lock on each door; «breaks» a "Where it breaks" tag; «physical» the walls draw solid; «software» they turn dashed, tag "software
  walls"; «code» a code icon on the walls; «settings» a gear on Brightwater's door.

b5 SAY: "And it isn't only virtual machines. A SaaS booking app might serve two thousand clinics, each seeing only its own appointments. That's multitenancy too. A private cloud, by definition, has one tenant."
- SHOW: «SaaS» one app window; «two» "2,000 clinics" with many small clinic icons; «own→own5» each icon's mini
  calendar shows only its own dots; «private→prv5» a private-cloud building with a single badge "1 tenant".

### 16 · final — A day in Brightwater's cloud (`cloud-day`, new; VpcMap + clinic)

Set: the full design on VpcMap: clinic (R1, Records), internet cloud, VPC (IGW, LB, web stack, NAT gateway, DB, VGW)
with the VPN tunnel; both subnets carry the "192.168.10.0/24 → VPN gateway" route chip (dim). A clock pill at the top.
visual.enter: default dissolve (follows multitenancy).
Phone set: connectivity's layout (VpcMap `shift: { y: +140, part: 'vpc' }` from the first frame, clinic inset top-left,
cloud top-right); web servers as a 3×2 grid of small unlabelled icons with one count chip "Web ×2" / "Web ×6"; the clock
pill at (88,205) under the clinic inset (final draws no route chip or DX path there).

b0 SAY: "Let's put the whole thing together with one day in Brightwater's cloud. Here's the full design: the booking site in a VPC in the public cloud, the records in the clinic, and a VPN between them. That's a hybrid cloud."
- SHOW: «day» the clock appears; the design lights region by region: «VPC», «records», «VPN»; «hybrid» a tag "Hybrid
  cloud".

b1 SAY: "Eight in the morning, the first Monday of spring. The rush starts, and the web servers multiply from two to six. Elasticity."
- SHOW: «eight» clock "8:00 a.m."; «rush» a small bookings spike glyph; «multiply» the web stack fans into a 3 × 2 grid
  at scale 0.5 (desktop x 640–760; phone x 190–330) with one group label "Web ×6"; «Elasticity» tag "Elasticity".

b2 SAY: "Nine at night. A customer books an appointment. The request comes in through the internet gateway, to the load balancer, to a web server in the public subnet. The web server saves it to the database in the private subnet, and that traffic never leaves the VPC."
- SHOW: «nine» clock "9:00 p.m." and the web grid shrinks back to two ("Web ×2"); «books» a customer packet appears;
  it moves on «gateway» (→ IGW), «balancer» (→ LB), «server» (→ web); «database» web → DB; «never» a "stays inside"
  tag on that hop.

b3 SAY: "Before confirming, the booking system checks the pet's vaccination record. The public subnet's route table sends the clinic's network to the VPN gateway, so the lookup goes through the tunnel to the Records server in the clinic, and the answer comes back the same way."
- SHOW: «vaccination» a packet "Vaccinated?" appears at the web server; «route» the public subnet's route chip
  "192.168.10.0/24 → VPN gateway" flashes; «gateway→vgw3» the VGW glows; «tunnel» the packet travels web → VGW → tunnel → R1 → Records; «answer»
  "✓ Up to date" returns the same way.
- Phone: the route chip shows in the middle band's right part (x 320–500, y 200–320, clear of the tunnel) as three
  lines: "Public subnet:" / "192.168.10.0/24" / "→ VPN gateway".

b4 SAY: "Two in the morning. The database downloads its security updates. Out through the NAT gateway, with the gateway's public address, and the replies come back to it."
- SHOW: «two» clock "2:00 a.m."; «downloads» an update packet leaves the DB; «NAT» it reaches the NAT gateway;
  «public» its chip flips to "From 203.0.113.9" as it leaves, then IGW → internet "Updates"; «replies» the reply comes
  back and a one-row chip "61001 → DB" shows under the NAT for 1.5 s (phone: above the NAT, clamped in frame).

b5 SAY: "Three in the morning. An attacker scans the internet looking for databases. Brightwater's has no public address and no way in. It never even shows up."
- SHOW: «three» clock "3:00 a.m."; «scans» an attacker's scan sweeps across the VPC; «way» a probe toward the DB stops
  at the edge with a neutral ✕ (blocked, as designed); «never→nv5» a dashed "attacker's view" outline shows only the IGW
  and the load balancer; the DB stays dim inside it.

b6 SAY: "Out, but never in. That's Dana's second problem from the start of class, solved. Both problems, one design."
- SHOW: «Out» the "Out, but never in" pill (the same component as the cold open) lands with a ✓; «solved» the chime;
  «both» both cold-open thumbnails appear with ✓ (phone: stacked in the centre over the dimmed design).

b7 SAY: "On the exam, most questions in this objective are 'which one fits?'. So here's the habit: find the clue word in the question. An isolated network inside a public cloud? A VPC, not a private cloud. On-prem and public cloud working together? Hybrid. Private servers that must only reach out? NAT gateway. Stateless rules for a whole subnet? Security list. Capacity that follows demand automatically? Elasticity."
- SHOW: «exam» the design dims to 15% and "Which one fits?" types at the top; «habit» heading "Clue word → answer"; «clue» column headers "Clue" / "Answer"; each row
  types its clue on the clue word and its answer on the answer word: «isolated» / «VPC→a1» "A VPC (not a private
  cloud)"; «working» / «Hybrid→a2»; «reach» / «NAT→a3» "NAT gateway"; «Stateless» / «Security→a4» "Security list";
  «demand» / «Elasticity→a5».
- Phone: five two-line rows (56 units each), line 1 the shortened clue in full text colour ("Isolated network in a
  public cloud?", "On-prem + public cloud together?", "Private, only reaches out?", "Stateless, whole subnet?",
  "Follows demand automatically?"), line 2 the answer in bold ("→ VPC", "→ Hybrid", "→ NAT gateway", "→ Security
  list", "→ Elasticity").

### 17 · homework (`class-plan` homework)
rowCues: ['p', 'l8', 'l9', 'l10', 'quiz', 'next']. The pages row's description types in parts on cues
(`pagesDesc: [['Route tables p5', 'tables'], ['NAT steps p6', 'translated'], ['Security list p7', 'security'],
['Review p11', 'p11']]`, which wraps to exactly two phone lines: "Route tables p5 · NAT steps p6 ·" / "Security list
p7 · Review p11"); each lab row's two lines type on their own cues (`lineCues`, component
change 2).

b0 SAY: "That's today's class. Here's your homework. First, read all eleven pages of chapter one point three. The route tables, the update request translated step by step, and the security list's rules are all there to study slowly. Page eleven's 'which one fits' table is the one to review right before the quiz."
- SHOW: «eleven→p» the pages row appears; its description types part by part on «tables», «translated», «security»,
  «Page→p11»; «review» the row's bar restarts.

b1 SAY: "Then the labs, in order. Lab eight, A VPC of Our Own, about forty-five minutes: you build the two subnets and prove only the public one can be reached. It opens the file you saved at the end of Lab seven. Lab nine, The NAT Gateway, about thirty-five minutes: the database gets its way out. It opens the file Lab eight saved. And Lab ten, A Private Line to the Cloud, about seventy minutes: the tunnel back to the clinic. It opens Lab nine's file. That one is the longest, so give it a full sitting."
- SHOW: «eight→l8» the Lab 8 row; «subnets→d8» its "~45 min · Public and Private Subnets" line types; «opens→o8» its
  "opens brightwater-1-2-firewall.pkt" line types; «nine→l9», «out→d9», «opens#2→o9» the same for Lab 9; «ten→l10»,
  «seventy→d10», «opens#3→o10» for Lab 10 («clinic→g10» its subtitle glows); «longest» Lab 10's
  "~70 min" pulses. Desktop shows the opens text at the row's right and the subtitle under the label.
- Phone: each lab row is two lines in the narration's order, time + purpose first: "~45 min · Public and Private
  Subnets" / "opens brightwater-1-2-firewall.pkt"; "~35 min · Out, But Never In" / "opens brightwater-1-3-cloud.pkt";
  "~70 min · Site-to-Site VPN" / "opens brightwater-1-3-nat.pkt".

b2 SAY: "Then take the chapter quiz. Score eighty percent, and chapter one point three is done. Next class is chapter one point four: ports, protocols, and the services behind them. I'll see you there."
- SHOW: «quiz» the quiz row; «eighty» its "80% finishes the chapter" pulses; «next» the next row ("Next class:
  chapter 1.4"); «ports» its description types.

## Class plan rows
- Intro (plan scene): today's video → read pages 1–11 → Lab 8 → Lab 9 → Lab 10 → quiz. Lab rows show "~time · opens
  <file>" (desktop right) / "~time · <subtitle>" + "opens <file>" (phone two lines, 80-unit rows).
- Homework (last scene): pages 1–11 (desc override "Route tables p5 · NAT step by step p6 · security list p7 · review
  p11"), Lab 8 (45 min, opens brightwater-1-2-firewall.pkt, "Public and Private Subnets"), Lab 9 (35 min, opens
  brightwater-1-3-cloud.pkt, "Out, But Never In"), Lab 10 (70 min, opens brightwater-1-3-nat.pkt, "Site-to-Site VPN"),
  quiz (80%), next class 1.4. All rows come from `classPlan()`; the default learning path (videos → pages → labs → quiz)
  matches.
- Lab pointers inside the class: Lab 8 at vpc b9 and gateways b2b (step 7's wall), Lab 9 at gateways b8, sg-lists b3
  and b9 (bonus step), Lab 7 callback at sg-lists b2, Lab 10 at connectivity b7.

## Predicts (spoken guesses; pauses stay off, each answered aloud in the NEXT beat)
- **G1** service-models b6 → b7: "Which model is that?" → "The operating system is hers, so it's IaaS." It plays right
  after b5, BEFORE the worked "three ways" example (now b8), so neither the screen nor the narration has answered it.
  Also settles the story: Brightwater runs IaaS.
- **G2** gateways b2 → b2b: "Why can't it just send its request out through the internet gateway?" → "The internet
  gateway only works for servers that have their own public address… no address the reply could come back to."
- **G3** sg-lists b7 → b8: "I delete that one outbound rule… Does it still work?" → "The query gets in fine. But the
  reply hits the final deny on its way out… times out."

## Ready check (end screen)
1. A database must download updates but never be reachable from the internet. What does its subnet route to? →
   NAT gateway (rewatch: gateways).
2. Which model leaves the operating system and runtime to the provider, while you bring the application and data? →
   PaaS (rewatch: service-models).
3. A stateless subnet list allows TCP 5432 inbound but has no outbound rule for high ports. What happens to the query?
   → It times out; the reply is dropped on its way out (rewatch: sg-lists).
4. The list denies a range that the security group allows. Does that traffic reach the server? → No; it must pass both,
   and the list stops it at the subnet's edge (rewatch: sg-lists).
5. Which connection to the cloud is private but not encrypted by default? → Direct Connect (rewatch: connectivity).

## Motion plan check (counted, not estimated)
Method: a script reads every SAY line above, finds each cue word's position (first occurrence or #n, the same rule as
`cueIndex`), and measures the longest run of spoken words with no new event, across beat boundaries (the tail of one
beat plus the head of the next), at 2.5 words a second. Pins and the class-plan rows' moving bar are excluded (the
stillness scan skips pins; class-plan's bar moves continuously). A cue written «word~5s» starts an animation that keeps
changing for 5 s (the map's staggered preview), counted as an event every second. It also confirms every cue word is spoken in its beat
and that no cue key repeats within a scene. Result: all cue words found, no duplicate keys.

| Scene | Longest stretch in v3 (at 150 wpm; ×0.85 at the real voice rate) | Where (words between events) | v1 |
|---|---|---|---|
| open | 5.2 s (13 words) | b0 «two» → «calendar» | 10 s (b1) |
| title | 2.4 s | start → «cloud»; icons draw from frame 1 | — |
| map | 5.6 s | b1 «building» → «gateway» | 11 s (b0) |
| plan | 4.0 s | start → «video» (b1's «three» / «order» / «saved» lab-row outlines fill the old 23-word run) | 9.6 s |
| cloud-why | 5.6 s | b2 «five» → «NIST» | 10 s (b4) + empty half-frame (b0) |
| shared | 5.2 s | b2 «remote-login» → b3 «line» | 8.8 s |
| service-models | 5.6 s | b0 «runtime» → «application#2» (and four more 14-word runs) | 8 s (b6) |
| deployment | 5.2 s | b2 «hosted» → «dedicated» … | 18 s (b7) |
| nfv | 5.2 s | b1 «compresses» → «ship» | 8.8 s (b0) |
| vpc | 5.6 s | b3 «public→pub3» → «three» | 10 s (b5) |
| gateways | 5.6 s | b2b «only» → «doesn't» | 14 s (b7) |
| sg-lists | 5.6 s | b0 «two» → «apart» | 15 s (b0) |
| connectivity | 4.8 s | b0 «hybrid» → «privately» | 12 s (b6) |
| scaling | 5.6 s | b0 «words» → «same»; b4 now has «fails», «other», «new» | 14 s (b3) |
| multitenancy | 5.6 s | b1 «identity» → «touch» | 9 s (b1) |
| final | 5.2 s | b0 «day» → «VPC» | 9 s (b7) |
| homework | 5.2 s | b1 «eight» → «subnets» (rows, lines typing on cues, moving bar) | 19.6 s (b0) |

Every scene is under 6 s on paper. The seconds above use the planning rate of 150 words a minute; the Heart voice
actually runs at 170–180 words a minute (measured from the 1.1 and 1.2 recordings: a 14-word span takes 4.5–4.8 s at
the median, 5.5–5.7 s at the 90th percentile), so **14 words ≈ 4.8 s** and the recording will be ≈ 32–34 minutes. The
rule stays: at most 14 spoken words between events. The stillness scan after recording is the real gate. Other motion rules applied: one main
mover per beat (scaling b5 ties servers and clock to the chart line); the set is drawn from each scene's first frame
(open's chart frame, cloud-why's cloud + "?", nfv's title area, scaling's stage); every transition dissolves, VpcMap
scenes use `enter: 'cut'` from identical frames plus a camera move on the first cue.

## Pronunciation watch-list (phonemize every one in context before recording)
IaaS, PaaS, SaaS, NaaS (target "eye-as", "pass", "sass", "nass"; add SPOKEN fixes only after phonemizing), NIST
("nist"), VPC, VPCs ("V P C's"), VNet ("vee-net"), VNF, NFV, NAT ("nat"), PAT ("pat"), ACL ("A C L"), IAM (written
"I A M" in the narration), SDN, HTTPS, WAN ("wan"), ExpressRoute, Interconnect, CloudGW ("cloud G W"), Linux, Java,
Python, Oracle's, Microsoft's, telecom, ephemeral, hypervisor, multitenancy, on-prem, on-premises, site-to-site,
client-to-site, remote-login, web-servers, "megabits"/"gigabits" (written out; no Gbps/Mbps in the narration), the
spoken numbers ("five oh one two three", "six one zero zero one", "two oh three dot zero dot one one three dot nine").

## Component changes (shared components; every chapter's frames that use them must be re-checked)
1. **part-map** (teach.js `PartMap`):
   - `visual.previewCue`: on that cue the current part's items fade in to 35% opacity, staggered 0.5 s apart (5 s for
     ten items; the stillness count assumes 5 s); itemCues then take each one to full.
   - Single part (`parts.length === 1`): card header "Today's class" instead of "Part 1"; phone card height fits its
     items, h = 70 + 28 × titleLines + 18 + 34 × items + 24 (476 here, card y 104–580) instead of the fixed 380; desktop
     two columns at x c.x+24 and c.x+c.w/2+24, 44-unit row spacing.
   - `visual.minutesCue`: "about N min" fades in on that cue instead of drawing with the card (default unchanged).
   - Re-check 1.1 and 1.2's map frames (multi-part, unchanged path).
2. **class-plan** (teach.js `ClassPlan`):
   - Intro mode shows lab rows' `opens` too: desktop "~45 min · opens <file>" at the row's right (in place of "in
     Packet Tracer"); phone rows become two lines like homework.
   - Rows already carry `file` and `time` (lessons.js `classPlan()`), so the phone lab rows are built from those, in the
     narration's order: line 1 "~<time> · <desc>", line 2 "opens <file>" (never trimmed to a bare file name; "new empty
     file" when the lab starts fresh). The working-tree teach.js may already have this order: verify, don't redo.
   - Phone intro rows use rh = 80 when any lab row has a file (6 × 80 = 480 ≤ 522 available). Re-check 1.1 and 1.2's
     homework frames: line 2 at y+68 touches a 72-unit box; if the capture lint flags it, use label y+22 and lines y+43
     and y+63.
   - `visual.labSlots: { cue, chainCue }` (intro): three empty dashed lab-row outlines on `cue` and chain arrows between
     them on `chainCue`, before the rows fill on their own cues (plan b1 «three» / «saved»).
   - `visual.pagesDesc: [[text, cueKey], …]`: the pages row's description types part by part, each part on its cue
     (joined with " · "; phone wraps to two lines). Without it, phone shows the joined headings as "From: …" / "To: …"
     (phone NICE 16).
   - `visual.lineCues: { [rowCueKey]: { desc: cueKey, opens: cueKey } }`: a lab row's subtitle line and its opens line
     each type on their own cue (default: 0.5 s after the row's cue, as now), so the homework narration can describe
     each lab while its row fills in.
3. **Title**: a new small component `title-cloud` in np-1-3.js (not a change to TitleScene): generalises 1.2's
   `Title12` with `visual.icons` (here cloud, server, Appl 'fork', door, Appl 'lock', VM tile) and the sub fading on
   cue key `almost`. TitleScene is left alone (it draws OSI layer bars, which would break "layer colours mean layers
   only" here). Later chapters can reuse `title-cloud` with their own icons; rename to `title-icons` if one does.
4. **VpcMap** (new shared drawing in np-1-3b.js, used by five scenes): the merged slot table above (including the label
   slots), props `{ show: Set(slotIds), dim: {slot: opacity}, labels, chips, shift: { y, part, cue } }`. No camera pans
   (the engine can't pan at zoom 1): phone sg-lists shifts the whole map −160, phone connectivity / final shift only the
   VPC group +140; desktop never shifts; overlays that must stay put live outside the shifted group. Build and
   capture-lint it ALONE with every slot visible (desktop + phone, with the tunnel AND the DX line drawn) before any
   scene uses it.
5. **Generic pieces ALREADY BUILT** (made before approval as generic parts; check they match this plan, don't rebuild):
   `DevShape` 'db' (cylinder, LessonAnims.js) and Glyphs 'door' (internet gateway), 'nat' (two arrows merging into one;
   NOT 'swap', which is 1.2's proxy) and 'compress' (WAN optimizer). 'disks' stays NAS/SAN.
6. **np-1-2b.js**: export the tunnel tube `tun()` (or move it to KIT) for connectivity and final.
7. **np-1-2.js `FwRules`**: extract its row-scan look as a shared `RuleRows` helper (rule-number column, two-line rows,
   dashed scan = checked/no match, fill = match, red fill for a real fault, a `tone: 'neutral'` fill + text-primary ✕
   for a blocked attacker) for sg-lists.
8. **MiniChart** (new helper in np-1-3.js): the cold-open year chart (bars, capacity line, hatched band) at any size,
   with `mode: 'flat' | 'stepped'`; used by open, cloud-why b4, shared b0, scaling b6, final b6 so the callback is
   literally the same drawing.
9. **"Out, but never in" pill**: one component instance (np-1-3.js `OutPill`) used by open b2, gateways b7 and final b6.
10. **KIT `XBadge`**: add a `tone` prop. `tone: 'neutral'` draws the ✕ in `--text-primary` on a surface fill with a
    `--text-primary` outline, for "blocked, as designed" (open b2, vpc b2b and b9, gateways b6, sg-lists b11, final b5);
    the default stays red (`--error`) for real faults.

## New components (build risk and what each reuses)

| Component | Scene | Risk | Reuses / notes |
|---|---|---|---|
| VpcMap (shared) | vpc, gateways, sg-lists, connectivity, final | **High** | Appl 'fork' (LB), 'lock' (VGW), the already-built 'door', 'nat' and DevShape 'db'; Lbl; `shift` prop; build + lint alone first |
| `cloud-rush` | open | Medium | MiniChart, OutPill, DanaBubble, XBadge (grey) |
| `title-cloud` | title | Low | Title12 pattern, DevShape, Appl |
| `cloud-what` | cloud-why | Medium | Qmark, DevShape server/cloud, MiniChart; phone list layout |
| `shared-resp` | shared | Medium | split out of cloud-what so no component juggles four layouts; table cards + two bands |
| `resp-stack` | service-models | Medium-high | 4 × 5 grid with an amber staircase; phone legend layout; NO layerColor |
| `deploy-models` | deployment | Medium | three panels (phone one at a time) → hybrid picture → bursting → trap cards |
| `nfv-boxes` | nfv | Low-medium | KIT Firewall, Device router, Appl + the already-built 'compress' glyph, Glyph 'vm', Pkt |
| `vpc-build` | vpc | **High** | builds at the VpcMap slot (no slide); header-fields' cell + ≠ look for the route tables (extracted helper) |
| `nat-gw` | gateways | Medium-high | Pkt/Chip with re-typing fields, RuleRows-style scan for the attacker, OutPill, KIT Firewall callback; comparison card column by column |
| `sg-list` | sg-lists | **High** | RuleRows, VpcMap camera framing, phone one-direction panel, number line |
| `vpn-dx` | connectivity | Medium | `tun()`, Glyph 'lock', Pkt; new steady/wobbling meter; bus/road icons |
| `autoscale` | scaling | Medium | MiniChart (stepped mode), chart driven by cues, 8 server slots, clock steps |
| `tenants` | multitenancy | Medium | camera push into the pooling tile; phone floors; three bands; world strip; apartment morph |
| `cloud-day` | final | Medium (low once VpcMap exists) | VpcMap, packets, clock, OutPill, MiniChart thumbnails |

Suggested build order: VpcMap (alone, linted) → vpc-build → nat-gw → sg-list → vpn-dx → cloud-day, then the
stand-alone scenes.

## Review log

### Round 1 (v1 plan, 2026-12-10)
Verdicts: SME — technically strong, 4 WRONG + 17 IMPRECISE of 287 claims; master teacher — strong plan, needs fixes;
motion designer — about 35 still stretches ≥ 6 s, 8 bad cues, phone layouts missing; blind beginner — 42/42 but Q5
guessed and Q13 inferred, four vocabulary gaps; phone learner — 11 MUST-FIX layout and hand-off items.

### v2: every MUST-FIX and how it is resolved

| Reviewer | # | Finding | v2 resolution |
|---|---|---|---|
| SME | 1 | Inbound rule 100 (198.51.100.0/24) blocks the update server's replies | Rule 100 = 198.51.100.128/25 on screen; sg-lists b9 shows row 100 "no match" then row 300 fills; chapter page 7 in the alignment list (item 2) |
| SME | 2 | VPN route only on the private subnet, but final sends the lookup from the web server | connectivity b2: "Each subnet's table gets a line", the row types into BOTH tables; final b3 names the web server's route; b7 bridge (access list, private subnet, Records → DB test); chapter page 8 (item 3) |
| SME | 3 | "the platform runs it, patches it" | service-models b3: "The platform runs your app on servers it patches itself"; cue «patches»; chapter page 2 (item 4) |
| SME | 4 | Chip "10.20.1.10" on a packet to the load balancer | gateways b1: the packet goes IGW → "Booking web 10.20.1.10"; b1b chips read "private address" ↔ "public address" |
| SME | 5 | NAT never expanded | gateways b2b: "NAT for network address translation" + label on «translation» |
| SME | 6 | "the exam borrows them" | cloud-why b2: "the whole industry borrows them from a U.S. government definition, by NIST" + "NIST definition" tag |
| Teacher | 1 | Private / public addresses never explained | new vpc b2b (teacher's change A); gateways b2/b2b guess builds on it; final b5 now lands |
| Teacher | 2 | Only one real spoken guess, answered in the same breath | G1 service-models b7/b8, G2 gateways b2/b2b, G3 sg-lists b7/b8, each a question beat + an answer beat; Predicts section rewritten |
| Teacher | 3 | Cold-open problem 1 only ticked | scaling b6 brings back the full chart; the flat line becomes a stepped line, the idle band shrinks, meter drops, ✓ |
| Teacher | 4 | VPN path contradicts the route table | same fix as SME 2 (decision: both subnets; lookup stays at the web server) |
| Teacher | 5 | Wrong chip + overloaded gateways b1 | b1 split into b1 (directions, customer → Booking web) and b1b (private/public swap, Amazon-qualified) |
| Teacher | 6 | sg-lists shows more than it says | (a) b0b names the gate guard / badge reader; (b) b2 shows only plain inbound rows, exact text types when read, outbound unfolds in b6; (c) b4 speaks rule 100; (d) b1 speaks the 5432 / web-servers rule; (e) b3 check-in + b11 "traffic has to pass both" |
| Teacher | 7 | Homework promises a translation table | homework b0: "the update request translated step by step" + page 11 pointer; pages desc override |
| Teacher | 8 | Dana's service model never decided | G1 answer: "That's the design we'll build" + "Brightwater: IaaS" tag |
| Motion | M1 | Rule 100 denies the update server | as SME 1; explicit inbound scan in sg-lists b9 |
| Motion | M2 | ~35 still stretches | every listed stretch got the suggested events (or equivalents); counted table in Motion plan check, all < 6 s |
| Motion | M3 | Cues on the wrong occurrence / two-word cues | vpc b2 «runs»/«way»; gateways b1 «come»; sg-lists b4 «no» + «match#2»; scaling «two#2»; connectivity «circuit» line + «carrier» box; vpc b5 «one»/«two»; service-models «patches»; multitenancy «rare»; all keys unique per scene (scripted check) |
| Motion | M4 | Text before its word | (1) gateways b3 address on «address», port on «port#3», table on «writes», row on «line»; (2) b9 column by column; (3) shared b0 mapping on the mapping words; (4) NAT label only in b2b «fix»; (5) sg-lists b0 no labels; (6) intro rows get `opens` (component change 2) |
| Motion | M5 | Hybrid picture mirrored | deployment b5: clinic left, cloud right, link at the tunnel's height; phone vertical; packet starts on «check» |
| Motion | M6 | Analogy table shows mapping early | shared b0: story events first, left cells with the story, right cells on «on-prem», «provider», «measured»; phone two-line cards |
| Motion | M7 | Service grid doesn't fit; layer colours | desktop label column + 126-wide columns + chip band + amber staircase; phone legend layout with no words in cells; no layerColor; b7 fades b6's chips |
| Motion | M8 | Five tiles on phone | phone vertical list (70-unit rows), desktop two-line names; collapses to a glyph strip in shared |
| Motion | M9 | Empty openings | cloud-why opens on the cloud + "?"; nfv on the title + appliance; scaling on the word cards |
| Motion | M10 | Three VpcMap layouts | one VpcMap with fixed desktop + phone slots (table above), `enter: 'cut'` + camera per scene; vpc builds AT the slot and ends on the gateways set |
| Motion | M11 | List card + map don't fit | desktop card x 24–452 with two-line rules; phone camera pan + one direction at a time |
| Motion | M12 | Title draws OSI bars, cue 'almost' | new `title-cloud`; cues { almost: 'cloud' } |
| Motion | M13 | Single-part phone card overflows | component change 1 (card height, "Today's class", previewCue) |
| Motion | M14 | Swapped address on the wrong device | as SME 4 (packet ends at the web server; chips are generic) |
| Motion | M15 | "Direct Connect" never drawn | connectivity b4 «Direct» label "Direct Connect (AWS)"; other names smaller |
| Motion | M16 | Spoken claims with no picture | NIST tag; "Remote-login port open to everyone"; vpc b7 ghost server toggle; gateways b4 public route flash; final b4 chip flip + placed table chip; multitenancy «elevator» and «locked»; homework pages desc override |
| Beginner | 1 | NAT unexplained / used early | vpc b6 "a second kind of door that only lets traffic out" + forward pointer; gateways b2b expansion; b7 "a kind of NAT that uses ports" |
| Beginner | 2 | Public / private addresses | vpc b2b (teacher's beat) + vpc b7 conditions; gateways b1b "a public address the provider gave that server" |
| Beginner | 3 | Rule 100 unspoken; list vs group interaction | sg-lists b4 speaks rule 100; b11 "traffic has to pass both… the server's group never even sees it" with the attacker packet; Ready check 4 |
| Beginner | 4 | Reasons to choose private | deployment b2 last sentence + "Why: strict data rules · max control" tag; multitenancy b2 reworded |
| Phone | 1 | Lookup from the wrong subnet | resolved by decision 2 differently from the phone reviewer's proposal: both subnets get the VPN route, so the web server's lookup is correct; final b3 shows the public subnet's route chip; VGW has a fixed slot |
| Phone | 2 | Title runs off the frame; sub never shows | kicker / "The Cloud" / sub; cues { almost: 'cloud' } |
| Phone | 3 | Map card too short | component change 1 |
| Phone | 4 | Service table on phone | phone legend layout (motion M7) with the phone reviewer's caption band, arrow along the headings and full-width chips; see "judgement calls" below |
| Phone | 5 | sg-lists on phone | camera pan, lower panel one direction at a time, two-line rules, the direction switches on the listed cues, chips clamped left of the path |
| Phone | 6 | vpc on phone | workbench band (ruler, 2×2 checklist, stacked route tables, conditions, lab strip), two-line labels |
| Phone | 7 | gateways on phone | DB under NAT under IGW, two-line chips left of the path, LB/web dimmed, table + banner in the bottom band, lab note as lines, comparison card with ≤ 15-char cells |
| Phone | 8 | final on phone | connectivity framing, 3×2 web grid + count chip, clamped chip, two-line clue rows |
| Phone | 9 | connectivity on phone | pan down 140, middle band (tunnel right, route chips then DX left), two-line tags |
| Phone | 10 | Homework doesn't name start files / purposes; phone rows drop "opens" | homework b1 names each lab's purpose and which file it opens; component change 2 (two-line rows "opens <file>" / "~time · purpose") |
| Phone | 11 | Five tiles on phone | as motion M8 (phone list, strip in shared, two-line mapping cards, band text wraps) |

### SHOULD-FIX applied
SME 1 (ACL expanded), 2 (pass both), 3 (provider caveat), 4 (Amazon-qualified 1:1), 5 (CloudGW + inside global/local),
6 (runtime = Java/Python), 7 (NaaS outside the pin), 8 ("A public subnet isn't a setting"), 10 ("The
objective names two"), 11 (client-to-site chip), 12 ("standard tunnel" — verify the AWS quota page before recording),
13 ("cloud gateways"), 14 (management software in NFV), 15 ("almost the moment"), 16 (homework wording).
Teacher S1 (no spoken minutes), S2 (can-wait lines: 65,536, DX speeds, port ranges), S3 (booking-site tense),
S4 (who patches what), S5 (business park), S6 (NAT forward pointer), S7 (Lab 9 bonus), S8 (virtual appliance vs NFV),
S9 (Lab 10 prep: hardest lab, the exam only asks what each piece does, plain-English lab), S10 (remote-login, VNet spoken, IAM spoken, two web servers), S11 (hypervisor, WAN, workloads,
ephemeral port), S12 (1.2 VPN callback, bus/road picture, hotel link row), S13 (reasons for private), S14 (final clue
list swaps in VPC and hybrid traps), S15 (NAT in a public subnet ≠ DB public), S16 (why min 2), S17 (label slides, not
crossed out), S18 (neutral ✕ for the blocked attack in the cold open).
Motion S1 (red discipline), S2 (deliberate pooling callback, job-glyph tiles, "Brightwater" badge everywhere),
S4 (lab note timing), S5 (one mover in scaling b5 + layout), S6 (web grid in final), S7 (provider chips incl. Oracle),
S8 (Lab 9 bonus chip), S9 (cloud behind the panels / phone badge), S10 (phone route rows), S11 (chip clamping),
S12 (open phone layout), S13 (deployment one panel at a time on phone), S14 (multitenancy bands), S15 (final phone
list). NICE items taken: open «powered»/«bored», VNet spoken, PaaS "you: tables / provider: server".
Beginner 1 (hypervisor in service-models b0 and multitenancy b1), 2 (ACL), 3 (WAN), 4 (carrier), 5 (IGW passes the NAT
packet through unchanged), 6 ("more on why that range in a moment"), 7 (1.1 lesson never said "forty-nine thousand";
the line now says "some starting at forty-nine thousand, some lower"), 8 (resolved by cutting zones, below),
9 (runtime example),
10 (chip fix), 11 (remote-login label).
Phone 1 (intro rows, via component change 2), 2 (homework wording), 3 (vpc b9 "a small model" + shortcut), 4 (inside
global/local + port may not change), 5 (Lab 10 access-list heads-up), 6 (Lab 9 bonus), 7 (chip), 8 (cues), 9
(remote-login label: the number 22 is dropped rather than shown in brackets, since ports come in 1.4), 10–15 (layouts
as written in each scene), 16 (pages row "From/To" on phone, as a component default), 17 (digits before words: kept).

### SHOULD-FIX skipped or changed, with reasons
- **Motion S3 (fewer tables; gateways comparison as a separate `header-fields` scene):** kept the comparison inside
  `nat-gw`, built column by column (this fixes M4.2), because header-fields shows one column at a time on phones, which
  defeats a side-by-side comparison, and the scene keeps the dimmed map behind it. The other tables carry mechanisms.
- **Motion M2 open b0 "«calendar» axis ticks in" with the set drawn from frame 1:** applied as an empty chart frame from
  frame 1 and the axis ticking in on «calendar» (both rules hold).
- **Phone 4 "one column at a time with tabs"** in service-models: not used; the motion designer's four narrow columns
  with a legend (no words in cells) keep the "every column says you" ring and the I → P → S staircase visible at once.
  The phone reviewer's caption band, full-width chips, the strip/pill placement and the arrow along the headings are
  used.
- **Phone MUST-FIX 1's proposed fix** (lookup leaves from the private subnet) was not used; decision 2 (both subnets get
  the VPN route, lookup stays at the web server) resolves the same contradiction and keeps the security list consistent.
- **Teacher S3 CHECK (Lab 8 briefing tense):** no lab change; the video's wording is compatible with "is moving".
- **SME 17:** no change recommended by the SME; "its own public address" kept.
- **SME 9 (show the Zone B spreading) / teacher S2 ("zones can wait") / beginner 8 (move the zone aside):** resolved by
  cutting availability zones from the narration. They aren't an objective bullet, no quiz item asks about them, and the
  cut keeps the video under 38 minutes; chapter page 5 still explains them.
- **Teacher S9 "Type carefully: one wrong letter and the tunnel won't come up":** cut for length; the rest of S9
  (hardest lab, the exam asks only what each piece does, every piece explained) is kept, and the homework says "give it
  a full sitting".
- **Map b0 "not just memorize names":** trimmed for length and stillness; "I want you to really understand each piece"
  keeps the teacher's intent.

### Judgement calls made by the plan editor (round 1; all five reviewers agreed with calls 1–5 in round 2, and call 6's cut order was changed to the teacher's)
1. Blocked attackers (cold open wall, gateways b6, sg-lists b11, final b5) use a neutral grey ✕, not red, to follow
   "red only for faults" (decision 8). The motion designer had accepted red there on the 1.2 precedent; the teacher
   asked for neutral. Red stays for the reply with no way back (gateways b2b), the timed-out query (sg-lists b8), the
   failed server (scaling b2) and the open remote-login port (shared b2).
2. cloud-why is split into two scenes (`cloud-why` b0–b5, `shared` b0–b3, same page) so no component juggles four
   layouts (motion's component note).
3. vpc builds the VPC directly at its VpcMap slot with a left-side workbench, instead of building centrally and
   sliding into place; this removes a risky move and makes the vpc → gateways cut exact.
4. The homework names each lab's start file by reference ("the file you saved at the end of Lab seven", "the file Lab
   eight saved", "Lab nine's file"); the exact file names are on the rows, not read aloud (file names read badly in
   speech).
5. Lab 9 heads-up includes "the router often keeps the original port", so Lab 9's 1025 ↔ 1025 output isn't alarming
   (phone SHOULD 4 CHECK). SME to confirm the wording.
6. Length: 5,688 words in v2 (≈ 37.9 min at 150 wpm; ≈ 32–34 min at the Heart voice's real rate). Cut order if a
   recording ever passes 40 minutes (round 2, the teacher's order): sg-lists b10 with b6's "more on why that range in a
   moment" clause and its tag first, then the NaaS sentence, and the bus/road beat (connectivity b5b) LAST.

### Round 2 (confirmation of v2, 2026-12-10)

Verdicts: **all five APPROVE WITH CHANGES**, and none asks for another round once its changes are in.
- **SME:** 296 claims re-checked (152 new or rewritten: 146 correct, 6 imprecise, 0 wrong); all round-1 WRONG items fixed;
  six one-line narration edits (N1–N6).
- **Master teacher:** every round-1 MUST-FIX resolved except G1, which the line before it answered; four required
  narration edits (N1–N4), three optional (N5–N7), and a different cut order.
- **Motion designer:** every round-1 item fixed or justified; five MUST (engine can't pan at zoom 1, two false cuts, two
  cue traps, VpcMap label collisions, vpc workbench vs cloud) and seven SHOULD items, all layout or cue changes.
- **Blind beginner:** all round-1 findings fixed; would now answer all 42 quiz items without guessing; two wording edits.
- **Phone learner:** five MUST (phone VpcMap budget, vpc workbench, intro row height, lab line order, connectivity
  collisions) and eight SHOULD items, all placements or shorter strings.

| Reviewer | Item | Requested | How v3 applies it |
|---|---|---|---|
| SME | N1 | Drop the 1.25 Gbps figure | connectivity b3: "the provider caps each tunnel's bandwidth, far below what a dedicated circuit can carry"; «caps» tag "per-tunnel cap (set by the provider)"; «dedicated» added; «quarter» removed; chapter alignment item 6 (optional "at the time of writing") |
| SME | N2 | gateways b4 "just passes it through" may be wrong | b4 now says "Whatever happens on the way, the update server only ever sees the NAT gateway's public address, never the database's."; «sees» "all it sees", «never» "hidden" tag; "no flip" and the IGW ✓ dropped |
| SME | N3 | final b3 "The web server's route table" | "The public subnet's route table sends…" (merged with teacher N3: the same wording) |
| SME | N4 | scaling b4: availability is the main reason for min 2 | "If one server fails, the other keeps the site up, and since new servers take a minute or two to start, a spare is already running."; «fails» red ✕, «other», «new», «start», «spare» |
| SME | N5 | sg-lists b10 "You don't need these ranges" too broad | Kept b10 with the SME's wording: "That wide range can wait; the one worth knowing is chapter one point one's, from forty-nine thousand up."; «wait», «worth». Decision vs teacher N5 (cut b10): keep it, because b6 promises "more on why that range in a moment" and the beginner asked for that answer; it is FIRST in the cut order if length ever matters |
| SME | N6 | map "a little over half an hour" is imprecise | Merged with teacher N2: no duration spoken at all ("one class, the longest so far"); the recorded minutes appear on screen on «longest». At the real voice rate (≈ 32–34 min) any spoken phrase would risk being wrong again |
| Teacher | N1 | G1 answered by b6 | Reordered: the guess (now b6) and its answer (b7) play straight after b5; the worked example is now b8 and opens "Now let me make it concrete… With IaaS, Dana's pick, she rents…"; the "chips fade" event is gone (cue «Dana's»; new «concrete», «pick» events keep the gaps ≤ 14 words) |
| Teacher | N2 | map "one class, the longest so far…", `minutesCue` on «longest» | Applied (see SME N6) |
| Teacher | N3 | final b3 "The public subnet's route table" | Applied |
| Teacher | N4 | vpc b7 "Being public isn't a setting on the server. It comes from the subnet's route." | Applied; cues unchanged |
| Teacher | Cut order | sg-lists b10 → NaaS → bus/road last | Judgement call 6 rewritten to that order |
| Teacher | N5 (opt.) | Cut sg-lists b10 | Not cut (see SME N5); first in the cut order |
| Teacher | N6 (opt.) | Softer business-park mapping | Applied: "the areas inside it will be your subnets, and the road signs will be your route tables" |
| Teacher | N7 (opt.) | "through a partner" unexplained | Applied: dropped ("from about fifty megabits up to a hundred gigabits or more") |
| Motion | N1 | No camera pans at z = 1 | VpcMap `shift: { y, part, cue }` prop (phone sg-lists whole map −160; phone connectivity/final VPC group only +140); fixed overlays outside the shifted group; `Comp.cam` only for real zooms; component change 4 rewritten |
| Motion | N2 | Two false cuts | gateways → sg-lists and sg-lists → connectivity dissolve (stated in each visual); vpc → gateways stays a cut; final dissolves |
| Motion | N3 | «zero», «locked» fire early | vpc b5 «zero#3»; connectivity b5b «locked#2» |
| Motion | N4 | VpcMap label collisions | Merged slot table with label slots (desktop: motion's numbers; phone: see the merge note under the table) |
| Motion | N5 | vpc workbench vs cloud; phone title vs cloud | Desktop workbench rows (strip y 70–110, ruler 300–360, range 380–440; tables 120–400 and conditions 410–512 after the cloud leaves); phone two-line title at x 24, y 72/98, VNet pill (24,128), both fading on «range» (merged with phone N2) |
| Motion | N6 | Desktop chips run off the frame at the NAT | Desktop packets are dots with a "packet card" in the free area (y 290–330) and the table under it (y 350–500); sg-lists desktop chips ride right of the path in short form |
| Motion | N7 | Phone route chips cross the tunnel | Tunnel as two straight segments; "R1:" chip left part, "Both subnets:" three-line chip right part (merged with phone N5) |
| Motion | N8 | open: empty area for ~40 s | Desktop dashed "Problem 2" outline + faint "?" on «two»; phone chart full height in b0–b1 (merged with phone N10) |
| Motion | N9 | Phone final clock has no room | Clock at (88,205) under the clinic inset |
| Motion | N10 | Grey ✕: no XBadge grey; too faint | Component change 10: XBadge `tone: 'neutral'` drawn in `--text-primary`; RuleRows the same; the colour rule and every "grey ✕" in the scenes now say neutral ✕ at full text colour |
| Motion | N11 | plan b1 run carried only by the bar | «three» dashed lab-row outlines, «order» numbers, «saved» chain arrows (`labSlots` class-plan option); the plan scene's longest run is now 10 words |
| Motion | N12 | map stagger mismatch | 0.5 s apart (5 s) in both the scene and component change 1 |
| Motion | N12 | sg-lists b3 meta tags; "½×" | One tag slot (desktop above the list card, y 50), tags replace each other; "½×" replaced by "step by step"; phone one line (merged with phone N8) |
| Motion | N12 | gateways b1b chip has no spot | The web label's address line becomes "private 10.20.1.10" and flips to "public address" on «own» |
| Motion | N12 | gateways b2b texts too wide | NAT expansion on the free area's top line; lab chip on two lines |
| Motion | N12 | Three » typos | Fixed (sg-lists b0, sg-lists b2, gateways b9) |
| Motion | N12 | Length at the real voice rate | Length section and Motion plan check: ≈ 32–34 min recorded; 14 words ≈ 4.8 s; the ≤ 14-word rule kept |
| Motion | N12 | DevShape 'db' already exists | Component change 5: 'db', 'door', 'nat', 'compress' are already built; verify against the plan, don't rebuild |
| Beginner | 1 | vpc b9 lab shortcut | "The lab reaches the web server by its private address. That's a shortcut: the lab's 'internet' is just one more router you control, and the lab explains it."; «control» event |
| Beginner | 2 | sg-lists b12 group on a subnet | "…and Microsoft's can attach to a subnet too, but it's still stateful."; «still» adds "· still stateful" |
| Beginner | opt. | Move inside global / local to the homework row | Not applied: the SME and the phone learner both confirmed the gateways b8 bridge to Lab 9's columns as correct and useful; it stays where Lab 9 is introduced |
| Phone | N1 | Phone VpcMap budget | Merged table: VPC 190–480, one-line subnet titles, one-line device names, address tags beside web and DB, DB name at 457, extra servers x 150 / 230, bottom band 490–660 |
| Phone | N2 | vpc phone workbench / title | One-row checklist strip (no 2×2 grid), fades on b5 "table"; title fades on «range»; b2b private tag in the workbench |
| Phone | N3 | Intro rows too short | Component change 2: phone intro rows 80 tall when a lab row has a file; plan b1 Phone line says so |
| Phone | N4 | Lab line order | Time + purpose first, "opens <file>" second, in plan b1, homework b1 and component change 2 (rows already carry `file`/`time`) |
| Phone | N5 | connectivity phone collisions | Records/R1 swapped in the inset; three-line chips in the left/right parts clear of the tunnel; b7 lab notes shown one at a time in the left part instead of a morph |
| Phone | N6 | final b3 route chip | Middle band right part, three lines "Public subnet:" / "192.168.10.0/24" / "→ VPN gateway" |
| Phone | N7 | Two texts too wide | gateways b2b lab chip on two lines; b9 cell "Yes, if allowed" |
| Phone | N8 | sg-lists phone labels and tags | Group/list names become the lower panel's titles; b3 tags as one line under the rules; no Lab 9 chip on phone |
| Phone | N9 | service-models texts wider than a column | "provider stops here", "Brightwater: IaaS" and the NaaS chip go to the caption band; the legend stays for the whole scene |
| Phone | N10 | open b1 server has no room | Server and room in the left gutter at peak height; plot from x 110 |
| Phone | N11 | deployment phone b0 / b4 | Heading fades on b1 "public"; b4 switches panels on «hotel», «house», «own2»; "Where to stay?" on the tab row |
| Phone | N12 | pagesDesc truncated | Parts shortened to "Route tables p5 · NAT steps p6 · Security list p7 · Review p11" (two phone lines) |
| Phone | N13 | gateways b0 heading on phone | In the bottom band |

Checks re-run on v3 (scripts in the session scratchpad: plancheck.mjs, gaps.mjs): every cue word is spoken in its
beat, every cue is one word, no cue key repeats within a scene, and no run between events is longer than 14 words in
any scene. 5,720 words, 119 beats.

APPROVED v3 — 2026-12-10 by the SME, master teacher, motion designer, blind beginner and phone learner (changes applied;
no further round requested).
