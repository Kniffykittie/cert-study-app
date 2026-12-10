# Network+ 1.3 Cloud Concepts and Connectivity Options — video plan

Status: DRAFT (plan review pending) · Standard: docs/video-build-standard.md

## Goals
- Make all 17 official leaf bullets understood (objective 1.3): NFV; VPC; network security groups; network security
  lists; internet gateway; NAT gateway; VPN; Direct Connect; public / private / hybrid; SaaS / IaaS / PaaS;
  scalability; elasticity; multitenancy. Plus the supporting ideas the quiz uses: the five cloud characteristics,
  on-premises, shared responsibility, public vs private subnets and route tables, stateful vs stateless filtering,
  scale up vs out, choosing between options.
- Quiz (21 items) + page checks (21): every item must be answerable from the video alone (the blind beginner tests it).
- Labs to set up: Lab 8 "A VPC of Our Own" (45 min, opens brightwater-1-2-firewall.pkt): public/private subnets,
  the internet side only routes to the public one. Lab 9 "The NAT Gateway" (35 min, opens brightwater-1-3-cloud.pkt):
  PAT on CloudGW, `show ip nat translations` (Inside local 10.20.2.10 → Inside global 203.0.113.6). Lab 10 "A Private
  Line to the Cloud" (70 min, opens brightwater-1-3-nat.pkt): site-to-site IPsec R1 ↔ CloudGW.

## Length
About 34 minutes of narration (≈ 5,000 words at 150 words a minute), one video. The user allows up to ~40 minutes when
the teaching needs it; this chapter has 17 bullets and two mechanisms that need slow, step-by-step pictures (the NAT
translation table and a stateless list in both directions).

## Addresses and names (one source of truth: the labs)
- VPC 10.20.0.0/16; public subnet 10.20.1.0/24; private subnet 10.20.2.0/24.
- Booking web server **10.20.1.10** (Lab 8's BookingWeb); booking database **10.20.2.10** (Lab 8's BookingDB).
- In a real cloud the NAT gateway has its own public address: **203.0.113.9**. In Labs 8–10 one router, CloudGW, plays
  the whole cloud edge, so learners will see CloudGW's **203.0.113.6** there; the video says so once (gateways scene).
- The update server on the internet: Lab 9's WebHost **198.51.100.10**.
- Clinic LAN 192.168.10.0/24; Records server on-prem.
- **Chapter text alignment (do in the same build):** ch-1-3.js page 6 and page 7 examples use 10.20.2.15 (database) and
  10.20.1.21 (web server). Change them to 10.20.2.10 and 10.20.1.10 so the book, the video and the labs agree. Check
  ch-1-3-practice.js for the same addresses (none found by grep).

## Story
- **Cold open (problem):** two things Dana must solve. (1) Every spring, vaccination season triples bookings for six
  weeks; a server big enough for that week sits mostly idle the other forty-six. (2) The booking database holds every
  customer's phone number and pet records: it must download security updates every night at 2 a.m., yet nobody on the
  internet may ever be able to reach it. "How can both of those be true?"
- **Thread:** the booking site moves to the cloud; records stay in the clinic (hybrid); Dana builds a VPC with a
  public and a private subnet, gateways, rules, a VPN back to the clinic, and an autoscaling rule.
- **Payoff (final scene):** "A day in Brightwater's cloud": 8 a.m. Monday rush → servers multiply (elasticity);
  9 p.m. a booking comes in through the internet gateway and the web server checks a vaccination in Records over the
  VPN; 2 a.m. the database's update leaves through the NAT gateway; 3 a.m. an attacker's scan finds nothing. Both cold-
  open problems answered on screen.

## Scenes

| # | id | title | min | page | hero animation | pins / labs |
|---|---|---|---|---|---|---|
| 1 | open | Two problems for Dana | 1.3 | cloud-why | `cloud-rush` (new) | — |
| 2 | title | Chapter 1.3 | 0.2 | — | `title` (reused) | — |
| 3 | map | The chapter map | 0.8 | — | `part-map` (reused; single-part two-column items — small change) | — |
| 4 | plan | Class plan | 0.8 | — | `class-plan` intro (reused) | — |
| 5 | cloud-why | What the cloud actually is | 3.0 | cloud-why | `cloud-what` (new) | — |
| 6 | service-models | IaaS, PaaS, SaaS | 3.3 | service-models | `resp-stack` (new) | exam pin |
| 7 | deployment | Public, private, hybrid | 2.5 | deployment | `deploy-models` (new) | — |
| 8 | nfv | Network functions as software | 2.2 | nfv | `nfv-boxes` (new) | — |
| 9 | vpc | Your own network in someone else's cloud | 3.3 | vpc | `vpc-build` (new) | exam pin, Lab 8 pointer |
| 10 | gateways | Internet and NAT gateways | 3.5 | gateways | `nat-gw` (new) | Lab 9 pointer |
| 11 | sg-lists | Security groups and lists | 3.7 | sg-lists | `sg-list` (new) | Lab 7 callback |
| 12 | connectivity | VPN or Direct Connect | 2.7 | connectivity | `vpn-dx` (new) | exam pin, Lab 10 pointer |
| 13 | scaling | Scalability and elasticity | 2.7 | scaling | `autoscale` (new) | exam pin |
| 14 | multitenancy | Sharing the building | 2.1 | multitenancy | `tenants` (new) | — |
| 15 | final | A day in Brightwater's cloud | 2.3 | compare | `cloud-day` (new) | — |
| 16 | homework | Homework | 1.2 | — | `class-plan` homework (reused) | — |

New components live in `src/components/guide/lessonAnims/np-1-3.js` (and `np-1-3b.js` if it grows past ~1,500 lines),
reusing KIT (Device, Pill, Txt, Arrow, Chip, Check, XBadge, Burst, Firewall, tint, mix, along, typed, wrapText) and
np-1-2.js's `Appl`, `Glyph`, `Pkt`, `Lbl`. **One shared VPC drawing** (`VpcMap`, used by vpc, gateways, sg-lists,
connectivity and final) so the network looks identical in every scene: VPC outline at the right, public subnet (top)
holding the load balancer + web server + NAT gateway, private subnet (bottom) holding the database, internet gateway on
the VPC's edge, the internet cloud in the middle, the clinic (router R1 + Records) at the left. Phone: the same map
stacked vertically (internet top, VPC below, clinic as a small inset only when the VPN is on screen).

Conventions for every scene below: «word» = the cue word the event fires on. "Phone:" lines only where the phone
layout differs. Each beat lists what moves; nothing new is drawn before its word.

---

### 1 · open — Two problems for Dana (`cloud-rush`)

Set from frame 1: a year-long bookings chart (Jan–Dec axis, weekly bars), mostly low.

b0 SAY: "Let me start with two problems Dana has to solve this week. The first one is a calendar problem. Every spring,
vaccination season hits, and bookings on the clinic's website triple. For six weeks, the phones and the website are
slammed. Then it calms right back down."
- SHOW: on «spring» six bars in March–April rise to three times the others (grow over 1 s, a pill "×3" lands on the
  tallest on «triple»); on «six» a bracket under those six bars labelled "6 weeks"; on «calms» the bars after them stay low.

b1 SAY: "If the booking site runs on a server in the back office, that server has to be big enough for the busiest week of
the year. Which means for the other forty-six weeks, it's mostly sitting there idle. Paid for, powered on, and bored."
- SHOW: on «server» a rack server icon appears left of the chart with a dashed capacity line drawn at the peak height
  across the whole year; on «forty-six» the gap between the low bars and the capacity line fills with a hatched band
  labelled "idle: 46 weeks"; on «paid» a small meter icon ticks.

b2 SAY: "The second problem is a security problem. The booking database holds every customer's phone number and every
pet's records. It has to download security updates every single night at two in the morning. And yet nobody on the
internet must ever be able to reach it. Out, but never in."
- SHOW: the chart slides left and shrinks (0.6 s) on «second»; a database icon with a lock appears right on «database»;
  on «two» a moon + "2:00 a.m." pill and an arrow going OUT of the database to a cloud labelled "Updates"; on «nobody»
  an arrow coming IN toward the database stops at a wall with a ✕ (red = blocked fault is fine here: it's the rule);
  on «out» the pill "Out, but never in" types under the database.

b3 SAY: "How can both of those be true? By the end of today's class, you'll know exactly how Dana solves both, using the
cloud. Let's go."
- SHOW: two "?" badges pop on the two problem panels on «both»; on «cloud» a cloud outline draws around both panels.
- Motion check: every beat has an event at least every ~4 s.

### 2 · title (`title`)
b0 SAY: "This is chapter one point three: cloud concepts and connectivity options."
- SHOW: reused title animation, title text "Cloud Concepts and Connectivity Options", chapter "1.3".

### 3 · map — The chapter map (`part-map`, single part)
visual: chapter "Chapter 1.3 · Cloud concepts", parts: [{ title: 'Cloud concepts and connectivity', minutes: 34,
items: ['What the cloud really is', 'IaaS, PaaS, and SaaS', 'Public, private, and hybrid', 'NFV', 'VPCs and subnets',
'Internet and NAT gateways', 'Security groups and lists', 'VPN and Direct Connect', 'Scaling and elasticity',
'Multitenancy'] }], current: 0, itemCues.
- **Component change:** with one part, the card spans the frame and the items flow in two columns of five (desktop);
  phone keeps one column at 34-unit spacing (10 rows fit: 104 + 70 + 28 + 18 + 10×34 = 560 < 675).

b0 SAY: "Here's the map for today. One class, about thirty-four minutes, and it's the longest one so far, because
there's a lot of new vocabulary in the cloud, and I want you to really understand each piece, not just memorize names."
- SHOW: card + "You are here" on «map»; "about 34 min" on «thirty-four».

b1 SAY: "First the big ideas: what the cloud really is, the three service models, and the three deployment models. Then a
short stop at network functions as software. Then the hands-on part: building Brightwater's own network inside the
cloud, with its subnets, its two kinds of gateway, and its two kinds of security rules. Then how the clinic connects to
it, how it grows and shrinks, and what it means to share a building with strangers."
- SHOW: items light one by one on their words: «really», «service», «deployment», «software», «subnets», «gateway»,
  «rules», «connects», «grows», «strangers». (10 cues, ~2 s apart.)

### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l8', 'l9', 'l10', 'quiz']

b0 SAY: "And here's how this chapter works, same as always. This video is today's class. Your homework afterwards: read
all eleven pages of the chapter."
- SHOW: today's video row highlighted on «class»; pages row on «eleven».

b1 SAY: "Then three labs in Packet Tracer, in order, because each one opens the file the last one saved. Lab eight, A VPC
of Our Own. Lab nine, The NAT Gateway. And Lab ten, A Private Line to the Cloud. Then the chapter quiz to finish."
- SHOW: rows on «eight», «nine», «ten», «quiz»; each lab row shows its time and start file (existing `opens`).

### 5 · cloud-why — What the cloud actually is (`cloud-what`)

Set: left half "On-premises" (a back-office room outline with a rack), right half empty.

b0 SAY: "So, what is the cloud? Strip away the marketing, and it's a plain idea. Instead of buying servers and putting
them in your own building, you rent computing from a company that runs huge data centers, and you pay for what you use.
That company is called a cloud provider. Amazon, Microsoft and Google are the biggest."
- SHOW: on «buying» a server drops into the back-office rack (left); on «rent» a big data-center building draws on the
  right with "Cloud provider" label on «provider»; three small provider name chips "AWS · Azure · Google Cloud" on «Amazon».

b1 SAY: "The opposite is called on-premises, or on-prem: equipment you own, in a room you control. Brightwater's Records
server in the back office is on-prem. The new booking site from last chapter runs in the cloud."
- SHOW: left panel title "On-premises (on-prem)" types on «on-premises»; a "Records" server labelled inside on
  «Records»; on «booking» a "Booking site" server appears inside the data center.

b2 SAY: "But what makes something cloud, rather than just somebody else's server? There are five characteristics, and the
exam borrows them from a U.S. government definition. Let's take them one at a time."
- SHOW: both panels shrink up to a 40% band; five empty tile slots appear in a row on «five» (preview slots, numbered).

b3 SAY: "One: on-demand self-service. You create servers and networks yourself, from a web page or a script, without
phoning anyone. Two: broad network access. You reach and manage everything over the network."
- SHOW: tile 1 fills on «self-service» (glyph: cursor clicking "Create server"; a server pops out), tile 2 on «broad»
  (glyph: laptop → cloud line).

b4 SAY: "Three: resource pooling. The provider's hardware is shared by many customers. Your virtual machine might sit on the
same physical server as a stranger's. Four: rapid elasticity. Capacity grows and shrinks quickly, often automatically."
- SHOW: tile 3 on «pooling» (one host box with three VM slots, one marked "You"); tile 4 on «elasticity» (three server
  icons appear then two vanish, looping once).

b5 SAY: "And five: measured service. Usage is metered, so you pay per hour, per gigabyte, or per request, just like an
electricity bill."
- SHOW: tile 5 on «measured» (a meter dial whose needle moves); on «hour» "per hour · per GB · per request" types under it.

b6 SAY: "That electricity comparison is worth holding on to. A hundred years ago, a factory ran its own generator. It
bought it, fixed it, and had to size it for the busiest day of the year. Sound familiar? Today it plugs into the grid
and pays for what it uses. Owning the generator is on-prem. The power company is the cloud provider. And the meter is
measured service."
- SHOW: the five tiles shrink to a strip at the top; a two-column mapping table draws: rows appear on «generator»
  ("Your own generator → On-prem servers"), «grid» ("The power company → The cloud provider"), «meter» ("The meter →
  Measured service"). On «busiest» a tiny copy of the cold-open spike chart flashes beside the generator row (callback).

b7 SAY: "Here's where the analogy breaks, and it's important. Electricity is the same everywhere. Cloud services aren't. You
still choose and configure what you rent, and a mistake in your settings is still your mistake."
- SHOW: a fourth row "Where it breaks → your settings are still yours" types on «breaks»; amber outline on it.

b8 SAY: "That's called the shared responsibility model. The provider secures the buildings, the hardware, and their own
software. You secure what you build on top. If the data center's power fails, that's the provider's problem. If you
leave a remote-login port open to the whole internet, that one's yours."
- SHOW: table fades; a two-band bar draws (bottom band "Provider: buildings, hardware, their software"; top band "You:
  what you build and configure") on «shared»; on «power» a lightning icon drops into the provider band; on «port» a
  door icon "port 22 open to everyone" drops into the "You" band with a ✕.
- Phone: bands full width, examples stack under each band.

b9 SAY: "Exactly where that line falls depends on what you rent, which is our next topic."
- SHOW: the boundary line between bands pulses and slides up/down once on «line» (foreshadows the stack).

### 6 · service-models — IaaS, PaaS, SaaS (`resp-stack`)

Set: a five-row stack at the left (bottom→top): "Building, servers, storage, network" · "Virtualization" · "Operating
system + runtime" · "Application" · "Your data + who can access it". Four empty columns to the right with headings
appearing on their words.

b0 SAY: "Running any application takes a stack of layers. At the bottom, the building, the servers, the storage and the
network. On top of that, virtualization, which splits servers into virtual machines. Then the operating system and the
runtime, which is the software platform the app needs, like a database engine. Then the application. And on top, your
data and who's allowed to see it."
- SHOW: rows draw bottom-up, each on its word: «building», «virtualization», «operating», «application», «data».
  On «runtime» a small chip "runtime = what the app runs on" under row 3 for 2 s.

b1 SAY: "On-premises, every layer is yours. You buy it, you run it, you patch it."
- SHOW: column "On-prem" fills five "You" cells bottom-up on «every».

b2 SAY: "Now the first model: IaaS, infrastructure as a service. The provider gives you raw building blocks: virtual
machines, storage and networks. Everything from the operating system up is still yours to install and patch. Most
control, most work."
- SHOW: column "IaaS" heading on «IaaS»; bottom two cells "Provider" on «provider», top three "You" on «everything»;
  a dashed line labelled "provider stops here" settles between virtualization and OS on «control».

b3 SAY: "PaaS, platform as a service. The provider also runs the operating system and the runtime. You bring the
application and your data, and the platform runs it, patches it, and can add capacity when it's busy. A managed
database service is a good example: you create the tables, but you never log in to the server underneath."
- SHOW: column "PaaS"; three Provider cells on «also», two You on «bring»; the dashed line moves up one row (between
  runtime and application) on «platform runs»; on «database» a small example tag under the column "e.g. managed DB".

b4 SAY: "And SaaS, software as a service. The provider runs the whole application. You just use it, usually in a browser,
like web email. What's left for you? Only your data, and who has access to it."
- SHOW: column "SaaS"; four Provider cells on «whole»; one You cell (top) on «only», which glows; the dashed line moves to
  the top on «data». Example tag "e.g. web email".

b5 SAY: "Notice the top row. In every single column, it says you. Your data and who can access it are always your
responsibility, whatever you rent. That's a favorite exam trap."
- SHOW: the whole top row is ringed (one long rounded box across the four "You" cells) on «top»; on «always» a pill
  "Always yours" at the row's right.

b6 SAY: "Let me make it concrete with one booking site, built three ways. With IaaS, Dana rents a virtual machine and
installs Linux, a web server and a database herself, and patches all three every month. With PaaS, she uploads the
site's code and stores bookings in a managed database: the provider patches the operating systems. With SaaS, she
just subscribes to ready-made veterinary booking software, sets the opening hours, and manages the staff logins."
- SHOW: under the IaaS column on «IaaS» a mini Dana icon + "installs + patches the OS" chip; under PaaS on «PaaS»
  "uploads code"; under SaaS on «SaaS» "sets hours, manages logins". Each chip appears on its word.

b7 SAY: "So here's a question for you. Dana patches the operating system every month. Which model is she using? Think
about where the line falls. … The operating system is hers, so it's IaaS."
- SHOW: on «patches» the OS row on the IaaS column pulses; on «line» the three dashed lines blink once; on «hers» a ✓
  on the IaaS heading with a chime.
- (Spoken guess #1, answered in the same beat. No predict pause.)

b8 SAY: "Here's a quick way to remember it. Infrastructure, platform, software: as you go from I, to P, to S, you hand
over more of the stack. Less control, but less work."
- SHOW: an arrow along the column headings "I → P → S" on «remember»; above it "more control" at I and "less work" at S
  on «less».

b9 PIN exam SAY: "On the exam: most control over the operating system means IaaS. Developers just deploying code means
PaaS. Least management, a ready-made app in the browser, means SaaS. You may also see NaaS, network as a service,
which follows the same idea for things like firewalls."
- SHOW: narrated exam card.

### 7 · deployment — Public, private, hybrid (`deploy-models`)

Set: three panel outlines side by side (phone: stacked), titles appear on their words.

b0 SAY: "Service models answer: how much do I rent? Deployment models answer a different question: whose cloud is it, and
who else is using it?"
- SHOW: a heading "How much do I rent?" (small, crossing out) then "Whose cloud is it? Who else uses it?" types on «whose».

b1 SAY: "A public cloud is run by a provider and shared by many customers over the internet. Each customer's things are
kept separate, but they sit on the same pool of hardware. Huge scale, and you pay only for what you use."
- SHOW: panel 1 "Public" on «public»: one big building with many small tenant badges (A, B, C, You…) on «many»; on
  «separate» thin walls between them; a meter on «pay».

b2 SAY: "A private cloud gives one organization the same self-service, elastic style of computing, but on infrastructure
used only by that organization. It can be in its own data center, or hosted by a provider and dedicated to it. More
control, more isolation, but you pay for all of the capacity, whether you use it or not."
- SHOW: panel 2 "Private" on «private»: a building with one tenant badge "One org"; on «hosted» a second smaller
  building with a "dedicated" tag; on «all» every floor of the building highlights including empty ones.

b3 SAY: "And a hybrid cloud combines the two, or a cloud and on-prem systems, connected so they work together."
- SHOW: panel 3 "Hybrid" on «hybrid»: mini public + mini private joined by a link line drawing on «connected».

b4 SAY: "Think of it like a place to stay. Public cloud is a hotel: anyone can book a room, it's all maintained for you,
and you pay per night. Private cloud is owning a house: it's all yours, and you pay for every room whether you use it or
not. Hybrid is owning the house and booking hotel rooms for the relatives at the holidays."
- SHOW: small icons slide into each panel's corner on their words: hotel «hotel», house «house», house+hotel «holidays».

b5 SAY: "Brightwater is about to go hybrid. The booking website runs in a public cloud, where customers can reach it from
anywhere and it can grow in the spring. Patient records stay in the clinic, on-prem. And a secure link joins the two,
so the booking system can check a pet's vaccinations in the records. Public plus on-prem, connected: hybrid."
- SHOW: the three panels slide away; a Brightwater picture draws: public cloud (left) with "Booking site" on «website»;
  clinic building (right) with "Records" on «records»; a locked link between them on «link»; a packet "Vaccinated?"
  travels booking → records and an answer "✓ Yes" travels back on «vaccinations»; label "Hybrid" on «hybrid».

b6 SAY: "A common hybrid trick has a name: cloud bursting. Workloads normally run in the private cloud, and when it runs
out of room, the overflow bursts into the public cloud for a while."
- SHOW: picture swaps (0.5 s) to private-cloud box filling with blocks on «normally»; on «overflow» extra blocks spill
  over an arrow into a public-cloud box; label "Cloud bursting" on «bursting».

b7 SAY: "Two traps to watch for. First, private is about who shares the hardware, not about security. A public cloud
network can be locked down tightly, and a private cloud can be set up badly. Second, you may see community cloud as an
answer: several organizations with the same needs sharing one cloud, like a group of hospitals with the same privacy
rules. It's not on the objective list, but it's a real model and a common distractor."
- SHOW: two trap cards (amber outline) on «first» ("Private = who shares the hardware, not how secure") and «second»
  ("Community: several orgs, same needs").

### 8 · nfv — Network functions as software (`nfv-boxes`)

Set: a branch office outline with an empty rack.

b0 SAY: "Before we build Brightwater's cloud network, one idea that makes it all possible. In chapter one point two, you
met virtual appliances: a firewall or a router running as software instead of on its own box. Network functions
virtualization, NFV for short, takes that idea from one box to a whole network."
- SHOW: on «virtual» one firewall box morphs into a VM tile labelled "Firewall (software)"; on «NFV» the title
  "Network functions virtualization (NFV)" types above.

b1 SAY: "Picture a chain of clinics opening a new branch. The old way, each branch gets three boxes: a router, a firewall,
and a WAN optimizer, which compresses traffic between sites to make slow links feel faster. Three boxes to ship, to
rack, and to keep running."
- SHOW: three physical appliance boxes drop into the rack, one per word: «router», «firewall», «optimizer»; on «ship» a
  small truck icon with "×3"; on «rack» each box's power LED blinks.

b2 SAY: "With NFV, the branch gets one standard server. All three jobs run on it as software, each in its own virtual
machine. Each one is called a virtual network function, a VNF."
- SHOW: the three boxes slide into a single server outline and become three VM tiles inside it on «one»; label "VNF"
  pills on each tile on «VNF».

b3 SAY: "Traffic is steered from one function to the next, router, then firewall, then optimizer, just as if the boxes
were cabled together. That's called service chaining."
- SHOW: a packet enters the server and visits the three tiles in order on «router», «firewall», «optimizer»; a curved
  arrow through all three labelled "service chaining" on «chaining».

b4 SAY: "And here's why it matters. Need a second firewall? Start another copy, in minutes, not weeks. A firewall
update? It's a software change, pushed from head office. Quiet month? Shut copies down."
- SHOW: on «copy» a second firewall tile clones beside the first (pop); on «update» a download arrow from "Head
  office" into the firewall tile with a ✓; on «shut» the extra copy fades out.

b5 SAY: "This is also why cloud networking feels instant. When you create a gateway or a load balancer in a cloud
console, nobody walks into a data center with a box. The provider's software starts it on shared servers. NFV is
often paired with SDN, software-defined networking, which controls the network centrally. That's chapter one point
eight."
- SHOW: a console window with a "Create gateway" button clicked on «create»; a VM tile labelled "Gateway" appears in a
  big shared server rack on «starts»; on «SDN» a chip "SDN = central control (1.8)" next to "NFV = functions as software".

### 9 · vpc — Your own network in someone else's cloud (`vpc-build`, VpcMap introduced)

Set: a large outline "Provider's public cloud" with faint other-tenant blocks.

b0 SAY: "Now let's build. Brightwater's booking servers will sit on hardware shared with thousands of other customers. So
how does Dana give them their own network, with her own addresses and her own rules, that nobody else can see? With a
virtual private cloud: a VPC."
- SHOW: faint tenant blocks pulse on «thousands»; on «own» an empty fenced outline draws inside the cloud; title "Virtual
  private cloud (VPC)" on «VPC». Small note "Azure: VNet" on «VPC» +1 s.

b1 SAY: "A VPC is a private, isolated network that you define inside the provider's public cloud. Careful with that name:
a virtual private cloud is not a private cloud. The hardware underneath is still shared. Your network is isolated by
software."
- SHOW: on «isolated» the fence outline thickens; on «not» an amber trap pill "VPC ≠ private cloud"; on «software» the
  fence becomes a dashed "software wall".

b2 SAY: "Dana makes four decisions. First, an address range for the whole VPC: ten dot twenty dot zero dot zero, slash
sixteen. That slash number says how much of the address is fixed. Slash sixteen fixes the first two numbers, ten and
twenty, so the range runs from ten dot twenty dot zero dot zero all the way to ten dot twenty dot two fifty-five dot two
fifty-five. That's sixty-five thousand five hundred and thirty-six addresses."
- SHOW: VPC label "VPC 10.20.0.0/16" types on «range»; under it a four-box address ruler `10 . 20 . x . x` with the
  first two boxes locked (shaded) on «fixes»; on «ten» the range "10.20.0.0 – 10.20.255.255" types; on «sixty-five»
  "65,536 addresses". Chapter 1.7 pointer chip "/n explained in 1.7" on «sixteen» +2 s (desktop only).

b3 SAY: "Second, split it into subnets. A public subnet, ten dot twenty dot one dot zero slash twenty-four. Slash twenty-
four fixes three numbers, so that's two hundred and fifty-six addresses. And a private subnet, ten dot twenty dot two
dot zero slash twenty-four."
- SHOW: inside the VPC, top box "Public subnet 10.20.1.0/24" on «public»; the ruler shows three locked boxes and "256" on
  «three»; bottom box "Private subnet 10.20.2.0/24" on «private».

b4 SAY: "In Amazon's cloud, each subnet also lives in one availability zone, which is one or more data centers. Spreading
servers across zones lets a service survive an outage. Third decision: route tables. Fourth: security rules. We'll do
the route tables right now, because they're the whole secret."
- SHOW: small zone tags "Zone A" on the subnets on «zone»; numbered checklist at the side: 1 Address range ✓, 2 Subnets ✓
  (on «subnets» recalled), 3 Route tables (on «third»), 4 Security rules (on «fourth»); item 3 highlights on «secret».

b5 SAY: "Every subnet has a route table. Each line reads: traffic for this destination goes to this target. Here's the
public subnet's table. Line one: ten dot twenty dot zero dot zero slash sixteen goes to local. Anything inside the VPC
stays inside the VPC. That line always exists. Line two: zero dot zero dot zero dot zero slash zero, which means
anything else, goes to the internet gateway."
- SHOW: a two-row table attached to the public subnet: header "Destination → Target" on «destination»; row 1 types on
  «line one» (10.20.0.0/16 → local); row 2 on «line two» (0.0.0.0/0 → Internet gateway); an internet-gateway door icon
  draws on the VPC edge on «gateway».

b6 SAY: "Now the private subnet's table. Line one, exactly the same: local. Line two: anything else goes to the NAT
gateway. And that's it. That one line is the only difference between a public subnet and a private one."
- SHOW: the private table builds below the public one: row 1 on «same»; row 2 (0.0.0.0/0 → NAT gateway) on «NAT»; on
  «difference» both row-2 cells get the amber ≠ outline (reuse header-fields look).

b7 SAY: "This is the part people mix up. Public isn't a setting on the server. It belongs to the subnet's route. A server
is reachable from the internet only if its subnet routes to the internet gateway, it has a public address, and the
security rules allow it."
- SHOW: three conditions check in one by one beside the public subnet: «routes» "Route to the internet gateway ✓",
  «address» "A public address ✓", «rules» "Rules allow it ✓".

b8 SAY: "So where does everything go? The load balancer and the booking web servers face customers, so they go in the
public subnet. The booking database, ten dot twenty dot two dot ten, goes in the private one. It's never exposed to the
internet."
- SHOW: tables fade; devices drop into the subnets on their words: «load» load balancer, «web» "Booking web 10.20.1.10",
  «database» "Booking DB 10.20.2.10" in the private subnet with a lock.

b9 SAY: "In Lab eight, you'll build exactly this, with one router standing in for the cloud, and prove that the public
subnet can be reached and the private one can't."
- SHOW: a lab chip "Lab 8 · A VPC of Our Own" slides in at the bottom corner on «eight».

b10 PIN exam SAY: "On the exam: a VPC is an isolated network inside a public cloud. Public subnets route to the internet
gateway. Private subnets don't."

### 10 · gateways — Internet and NAT gateways (`nat-gw`, VpcMap)

Set: VpcMap: internet cloud top-left, internet gateway on the VPC edge, public subnet (LB + web + NAT gateway), private
subnet (DB). Phone: vertical stack.

b0 SAY: "A VPC on its own is sealed. Its servers can talk to each other, but nothing else. Gateways are the doors, and
the exam names two."
- SHOW: VPC edge thickens on «sealed»; a packet bounces web ↔ DB inside on «each other»; on «doors» the two door icons
  pulse (IGW on the edge; NAT gateway box in the public subnet, labelled on «two»).

b1 SAY: "The internet gateway connects the VPC to the internet, in both directions. Customers come in, replies go out.
Inside the VPC, servers keep their private addresses. On the way out, the gateway swaps a server's private address for
that server's own public address, one to one, and back again on the way in. Because each server has its own public
address, the internet can find it."
- SHOW: a customer packet travels internet → IGW → load balancer on «in»; reply back on «out»; on «swaps» a small address
  chip on the packet flips "10.20.1.10" → "public address" as it crosses the IGW, and flips back on «back»; label "1 : 1"
  on the IGW on «one».

b2 SAY: "But the database is different. It needs to reach out for updates, and nobody must reach in. That's the NAT
gateway. The private subnet's route sends anything bound for the internet to it."
- SHOW: DB highlight on «database»; the private route row "0.0.0.0/0 → NAT gateway" flashes beside the private subnet on
  «route»; a path arrow DB → NAT gateway draws on «sends».

b3 SAY: "Watch one update request, step by step. The database, ten dot twenty dot two dot ten, sends from port five oh
one two three. The NAT gateway rewrites the source to its own public address, two oh three dot zero dot one one three dot
nine, port six one zero zero one, and it writes one line in its translation table."
- SHOW: a packet chip "From 10.20.2.10:50123" leaves the DB on «sends»; at the NAT gateway it pauses; the source field
  re-types to "From 203.0.113.9:61001" on «rewrites»; a translation table appears beside the NAT gateway with header
  "Public port | Belongs to" and its first row typing on «table»: "61001 | 10.20.2.10:50123".
- Phone: the table sits under the VPC.

b4 SAY: "The full path out is: database, to the NAT gateway, to the internet gateway, to the internet. That's why, in
Amazon's cloud, the NAT gateway lives in a public subnet. It needs that subnet's route to the internet gateway."
- SHOW: the packet continues NAT → IGW → internet → "Update server 198.51.100.10" on «path»; the NAT gateway's position
  in the public subnet gets a ring on «lives».

b5 SAY: "The update server replies to two oh three dot zero dot one one three dot nine, port six one zero zero one. The NAT
gateway looks up six one zero zero one in its table, finds the database, rewrites the destination back, and delivers
it."
- SHOW: reply packet "To 203.0.113.9:61001" comes back to NAT on «replies»; the table row highlights on «looks»; the
  destination re-types to "To 10.20.2.10:50123" on «rewrites»; the packet reaches the DB with a ✓ on «delivers».

b6 SAY: "Now an attacker sends a packet to the same public address, on a port that isn't in the table. No matching line.
Dropped."
- SHOW: an attacker packet "To 203.0.113.9:4444" arrives at NAT on «attacker»; the table scans its row with a dashed
  outline, "no match" on «no»; XBadge + the packet falls away on «dropped».

b7 SAY: "That's the whole trick. A NAT gateway only lets conversations that started inside get back in. It's the same
remember-the-conversation idea as the stateful firewall from chapter one point two. And since many private servers
share its one public address, told apart by port numbers, it's strictly port address translation, PAT. Chapter two
point one covers that in depth."
- SHOW: banner "Out, but never in" (callback to the cold open, same pill style) on «trick»; on «share» two more DB-like
  servers send through the NAT and get rows 61002, 61003 in the table; chip "PAT (2.1)" on «PAT».

b8 SAY: "In Lab nine you'll set this up on the cloud router and watch the translation table yourself. One heads-up: in the
lab, one router plays both gateways, so the public address you'll see is its own, two oh three dot zero dot one one three
dot six."
- SHOW: lab chip "Lab 9 · The NAT Gateway" on «nine»; a note "In the lab: 203.0.113.6 (CloudGW plays both gateways)" on
  «six».

b9 SAY: "Let's lock it in, side by side. Internet gateway: both directions, one to one, used by public subnets, for
customers reaching a website. NAT gateway: outbound only, many to one, used by private subnets, for a database
downloading updates. Can the internet start a connection? Through the internet gateway, yes, if the rules allow it.
Through the NAT gateway, never."
- SHOW: a 2-column comparison builds row by row on «both» (Direction), «one» (Translation), «public» (Used by),
  «customers» (Typical), «start» (Can the internet start one? Yes / No).

### 11 · sg-lists — Security groups and lists (`sg-list`, VpcMap)

Set: VpcMap zoomed to the two subnets; a gate drawn at the private subnet's border (security list) and a badge-reader
door on the database (security group).

b0 SAY: "There's no physical firewall in a VPC to point at. Instead, providers give you two kinds of software rule sets,
and the exam wants you to tell them apart. Both match traffic by address, protocol and port, like the firewall rules
in chapter one point two. They differ in two ways: where they apply, and whether they remember."
- SHOW: on «two» the gate and the door both pulse with labels; on «where» and «remember» two small question tags appear
  under them: "Where?" "Memory?".

b1 SAY: "A network security group is attached to individual resources, like one virtual machine. And it's stateful. If a
connection is allowed in, the replies are allowed out automatically. You usually write only allow rules, and anything
not allowed is denied."
- SHOW: door on the DB labelled "Security group (on the server)" on «individual»; a memory chip icon on the door with
  "Stateful: remembers" on «stateful»; on «allow» the door's rule card: "Allow TCP 5432 from web-servers".

b2 SAY: "A network security list, often called a network ACL, applies to a whole subnet. Every packet entering or leaving
the subnet is checked. In the most common design, it's stateless, like the access list you built on R1 in Lab seven.
Each packet is judged on its own. Rules are numbered, read in order, and the first match wins."
- SHOW: gate at the private subnet border labelled "Security list (on the subnet)" on «subnet»; on «stateless» chip
  "Stateless: no memory"; on «numbered» the list card unfolds with inbound rules 100, 200, 300, * and outbound 100, 200, *
  (texts from the chapter's table, abbreviated: 100 Deny 198.51.100.0/24 · 200 Allow TCP 5432 from 10.20.1.0/24 · 300
  Allow TCP 1024–65535 from anywhere · * Deny; Out 100 Allow TCP to 10.20.1.0/24 ports 1024–65535 · 200 Allow TCP 443 ·
  * Deny).
- Phone: the list card replaces the map's lower half; the map shrinks above it.

b3 SAY: "Let's follow one database query in and its reply back out. The web server, ten dot twenty dot one dot ten, sends a
query from its port five one five four four to the database on port five four three two. Entering the private subnet,
the list is read top down. Rule one hundred? No match. Rule two hundred: TCP five four three two from the public subnet.
Match. Allowed."
- SHOW: packet "10.20.1.10:51544 → 5432" leaves the web server on «sends»; arrives at the gate on «entering»; row 100
  gets a dashed scan outline + "no match" on «hundred»; row 200 fills on «match» + ✓.

b4 SAY: "Then the security group on the database checks it: it's from a web server, so it's allowed, and the group
remembers this conversation."
- SHOW: packet moves to the door; ✓ on «allowed»; a small memory note "51544 ↔ 5432" appears on the chip on «remembers».

b5 SAY: "Now the reply, from port five four three two back to port five one five four four. The security group lets it
out automatically. It remembered. But the list has no memory. Leaving the subnet, it checks the reply like any other
packet. Outbound rule one hundred: TCP to the public subnet on ports ten twenty-four to sixty-five thousand five hundred
and thirty-five. Five one five four four is in that range. Allowed."
- SHOW: reply packet "5432 → 10.20.1.10:51544" leaves the DB; passes the door with the memory chip glowing on
  «automatically»; at the gate the outbound list is read: row 100 fills on «hundred» with the port range highlighted on
  «range»; ✓ on «allowed»; the reply reaches the web server.

b6 SAY: "Here's the classic mistake. Delete that one outbound rule, and run the same query again. It gets in fine. The
reply hits the final deny, and the query just times out, even though every inbound rule was right."
- SHOW: rule out-100 is struck and fades on «delete»; replay at 2× speed: inbound ✓ ✓ on «fine»; the reply hits row "*"
  which fills red on «deny»; an hourglass + "timed out" at the web server on «times». (Red = a fault: correct.)

b7 SAY: "The same is true the other way round. At two in the morning, when the database downloads its updates, outbound
rule two hundred lets the HTTPS request out, and inbound rule three hundred has to let the replies back in. Stateless
means: write the reply rule too."
- SHOW: rule out-100 restores; on «two» the update request leaves via out-200 (✓); on «three» the reply enters via in-300
  (✓); pill "Stateless = write the reply rule too" on «write».

b8 SAY: "Why ports ten twenty-four and up, not the forty-nine thousand range from chapter one point one? Different operating
systems pick their temporary ports from different ranges, so subnet lists usually allow the wider range."
- SHOW: a number line 0–65535 on «ports» with two bands: 49152–65535 (narrow, "chapter 1.1") and 1024–65535 (wide,
  "lists allow this") on «wider».

b9 SAY: "And using both is called defense in depth: two independent layers, so one mistake doesn't expose the server.
Group on the server, stateful. List on the subnet, stateless."
- SHOW: both the gate and the door light together on «both»; a two-line summary types: "Group: on the server · stateful"
  on «group», "List: on the subnet · stateless" on «list».

b10 SAY: "One note, because the names vary. The objective's network security group is Microsoft's and Oracle's term; Amazon
just says security group. The stateless subnet list is Amazon's network ACL. For the exam, remember the contrast: groups,
on resources, stateful. Lists, on subnets, typically stateless."
- SHOW: three provider chips with their names on «Microsoft», «Amazon», then the contrast line re-glows on «remember».

### 12 · connectivity — VPN or Direct Connect (`vpn-dx`)

Set: clinic (R1 + Records, 192.168.10.0/24) at left, VpcMap (compact) at right, internet cloud between.

b0 SAY: "A hybrid cloud only works if the clinic and the VPC can talk privately. The booking system needs to look things up
in Records, without exposing either one to the internet. There are two ways to connect."
- SHOW: a dotted "?" line between clinic and VPC on «privately»; on «two» two empty path slots appear (upper: through
  the internet; lower: private).

b1 SAY: "Option one: a site-to-site VPN over the internet. One end is the clinic's router. The other end is a VPN gateway
that the provider runs for your VPC. Traffic between them is encrypted and tunneled across the ordinary internet."
- SHOW: upper path: a tunnel draws through the internet cloud from R1 to a "VPN gateway" icon on the VPC edge on
  «site-to-site»; a padlock on the tunnel on «encrypted»; a packet with a lock travels through on «tunneled».

b2 SAY: "Traffic finds the tunnel through the route tables. The VPC's private subnet gets a line: the clinic's network, one
ninety-two dot one sixty-eight dot ten dot zero slash twenty-four, goes to the VPN gateway. And the clinic's router gets
the matching line for ten dot twenty dot zero dot zero slash sixteen."
- SHOW: a row types under the VPC on «line»: "192.168.10.0/24 → VPN gateway"; under R1 on «matching»: "10.20.0.0/16 →
  tunnel".

b3 SAY: "You can set it up in an afternoon, using the internet line you already pay for. The catch: the internet is shared,
so speed and delay vary, and you're limited by your internet line and by the provider's limit per tunnel, about one and
a quarter gigabits a second in Amazon's cloud."
- SHOW: a clock icon "Hours" on «afternoon»; a speed meter on the tunnel whose needle wobbles on «vary»; tag "≈1.25
  Gbps per tunnel (AWS)" on «quarter».

b4 SAY: "Option two: a dedicated private circuit, called Direct Connect in Amazon's cloud. Microsoft calls it ExpressRoute,
and Google calls it Cloud Interconnect. It's a physical circuit from your network to the provider's, through a carrier
or a shared data center, and it never touches the public internet."
- SHOW: lower path: a solid line from R1 through a "Carrier / shared data center" box to the VPC on «circuit»; name chips
  on «ExpressRoute», «Interconnect»; on «never» the internet cloud above dims and a "no internet" tag sits on the line.

b5 SAY: "It's steady and fast, from about fifty megabits through a partner up to a hundred gigabits or more. But it costs
more, it takes weeks to order and install, and here's the trap: it isn't encrypted by default. Its privacy comes from
not crossing the internet. If you need encryption, you add it on top, for example by running a VPN across it."
- SHOW: a steady meter (needle still) on «steady»; "50 Mbps – 100 Gbps+" on «fifty»; a calendar "Weeks" on «weeks»; on
  «encrypted» an open padlock with an amber "not by default" pill; on «VPN» a small lock tunnel draws inside the circuit.

b6 SAY: "Brightwater's booking system makes a few hundred small lookups a day into Records. A VPN costs almost nothing
extra and is ready by the afternoon, so Dana chooses the VPN. If the clinic ever moved all its records to the cloud and
needed fast, constant access, Direct Connect would be worth it, and many companies keep a VPN as its backup."
- SHOW: the lower path dims; the upper tunnel glows; a "Dana's choice ✓" tag on «chooses»; on «backup» the lower path
  returns with the VPN drawn as a dashed backup line above it ("backup" label).

b7 SAY: "You'll build this tunnel in Lab ten, between the clinic's router and the cloud router."
- SHOW: lab chip "Lab 10 · A Private Line to the Cloud" on «ten».

b8 PIN exam SAY: "On the exam: a site-to-site VPN is quick, cheap and encrypted, over the internet. Direct Connect is
private, consistent and costly, and not encrypted by default."

### 13 · scaling — Scalability and elasticity (`autoscale`)

Set: a load balancer at top, two web server icons under it.

b0 SAY: "These next two words appear together so often that people use them as if they mean the same thing. The exam
doesn't. Scalability is a system's ability to handle more work by adding resources. There are two ways to add them."
- SHOW: "Scalability" title on «scalability»; two empty side-by-side panels on «two» titled on their beats.

b1 SAY: "Scale up, or vertical: make one server bigger, with more processor cores and more memory. Simple, but there's a
ceiling, the biggest server you can buy, and resizing often needs a restart."
- SHOW: left panel "Scale up (vertical)": one server icon grows taller on «bigger»; a ceiling line on «ceiling»; a
  restart ↻ icon on «restart».

b2 SAY: "Scale out, or horizontal: add more servers that share the work, behind a load balancer. Almost no ceiling, and
one server failing doesn't take the service down. The opposite directions have names too: scale down makes a server
smaller, and scale in removes servers."
- SHOW: right panel "Scale out (horizontal)": servers multiply 2 → 4 under the LB on «more»; one server gets ✕ but traffic
  continues on «failing»; small labels "↓ scale down" (left) and "← scale in" (right) on «down», «in».

b3 SAY: "Elasticity is something more. It's scaling that happens automatically, in both directions, following demand.
The provider watches a measurement you choose, like how busy the servers are, adds servers when it rises past a
threshold, and removes them when it falls. That's usually called autoscaling."
- SHOW: panels shrink to a strip; a CPU chart draws (y 0–100%) with two threshold lines on «threshold»: 70% (add) and
  30% (remove); "Elasticity = automatic, both directions" title on «elasticity»; "autoscaling" chip on «autoscaling».

b4 SAY: "Here's Dana's rule for vaccination season. If the servers average over seventy percent busy for five minutes, add
one. If they're under thirty percent for fifteen minutes, remove one. Never fewer than two, never more than eight."
- SHOW: rule card types line by line: «seventy» "> 70% for 5 min → add one", «thirty» "< 30% for 15 min → remove one",
  «fewer» "min 2 · max 8".

b5 SAY: "Now, the first Monday of spring, eight in the morning. Bookings surge. Load climbs past seventy, and servers are
added. By eight twenty, there are six. By early afternoon, the rush is over, and the group shrinks back to two."
- SHOW: the chart's line climbs over the 70% line on «surge»; server icons under the chart step 2 → 3 → 4 → 5 → 6 as a
  clock reads 8:05 … 8:20 on «added» / «six»; then line drops under 30% and servers step back to 2 by "1:00 p.m." on
  «shrinks».

b6 SAY: "And because cloud billing is metered, removing servers matters as much as adding them. You stop paying the moment
they're gone. That's Dana's first problem from the start of class, solved."
- SHOW: a bill meter whose rate rises with the server count and falls with it on «metered»; the cold-open chart icon
  appears with a ✓ and chime on «solved».

b7 SAY: "One more way to see the difference. If Dana adds a server by hand every March, the site is scalable, but it isn't
elastic. Every elastic system is scalable, but a scalable system isn't necessarily elastic."
- SHOW: a hand cursor drags a server in under "March" on «hand»; tag "Scalable ✓ · Elastic ✕" on «elastic»; a nested
  diagram (Elastic circle inside Scalable circle) on «every».

b8 PIN exam SAY: "On the exam: elasticity means automatic scaling in both directions. Scalability alone just means it can
grow."

### 14 · multitenancy — Sharing the building (`tenants`)

Set: one physical host (wide box) with five VM slots.

b0 SAY: "Last idea, and it's the one that makes public cloud cheap. Multitenancy means many customers, called tenants,
share the same physical infrastructure, while each sees only its own resources. It's the resource pooling from the
start of class, seen from the customer's side."
- SHOW: VM slots fill with tenant badges (A, B, Brightwater, C, D) on «many»; label "Multitenancy" on «multitenancy»; a
  callback tile "Resource pooling" (from cloud-why) on «pooling».

b1 SAY: "So how are tenants kept apart? Three layers. The hypervisor keeps each customer's virtual machines separate on a
shared server. VPCs keep their networks separate, even when they use the same addresses: two customers can both use ten
dot twenty dot zero dot zero slash sixteen and never see each other. And identity and access management makes sure each
customer's accounts can only touch that customer's things."
- SHOW: walls between VM slots on «hypervisor»; two fenced VPC outlines both labelled "10.20.0.0/16" (Brightwater /
  Tenant B) side by side with no line between them on «same»; a key icon per tenant "IAM" on «identity».

b2 SAY: "Sharing has trade-offs. A noisy neighbor: another tenant's heavy workload on the same hardware can slow yours a
little, which is why some workloads pay for dedicated hosts. Isolation failures: a bug in the provider's isolation could,
in theory, let one tenant see another's data. It's rare, but it's one reason some regulated data stays in a private
cloud."
- SHOW: tenant C's VM bar spikes and Brightwater's bar dips on «noisy»; tag "dedicated host" on «dedicated»; on
  «isolation» a hairline crack on one wall (amber), with "rare" tag.

b3 SAY: "And where your data lives. Providers run regions all over the world, and you choose where your data is stored.
Some laws require it to stay in a particular country, which chapter four point one calls data locality."
- SHOW: a simple world strip with three region pins on «regions»; Brightwater's data pin chosen on «choose»; "data
  locality (4.1)" chip on «locality».

b4 SAY: "Think of an apartment building. Everyone shares the foundations, the plumbing and the elevator, which makes each
apartment far cheaper than a house, while locked doors keep each home private. The analogy breaks here: apartment walls
are physical. Cloud walls are software, so they're only as strong as the provider's code and your own settings."
- SHOW: the host box redraws as an apartment building outline (floors = VMs) on «apartment»; shared parts labelled on
  «foundations», «plumbing»; on «breaks» the walls turn dashed with "software walls" tag.

b5 SAY: "And it isn't only virtual machines. A SaaS booking app might serve two thousand clinics, each seeing only its own
appointments. That's multitenancy too. A private cloud, by definition, has one tenant."
- SHOW: one app window with "2,000 clinics" and many small clinic icons on «two»; a private-cloud building with a single
  badge "1 tenant" on «private».

### 15 · final — A day in Brightwater's cloud (`cloud-day`, VpcMap + clinic)

Set: the full design: clinic (R1, Records) left, internet cloud middle, VPC right (IGW, LB, web servers, NAT gateway,
DB), VPN tunnel clinic ↔ VPC. A clock at the top. Phone: vertical, clinic as a compact inset.

b0 SAY: "Let's put the whole thing together with one day in Brightwater's cloud. Here's the full design: the booking site in
a VPC in the public cloud, the records in the clinic, and a VPN between them. That's a hybrid cloud."
- SHOW: the design lights region by region on «VPC», «records», «VPN»; "Hybrid cloud" tag on «hybrid».

b1 SAY: "Eight in the morning, the first Monday of spring. The rush starts, and the web servers multiply from two to six.
Elasticity."
- SHOW: clock "8:00 a.m." on «eight»; web server icons multiply 2 → 6 on «multiply»; tag "Elasticity" on «elasticity».

b2 SAY: "Nine at night. A customer books an appointment. The request comes in through the internet gateway, to the load
balancer, to a web server in the public subnet. The web server saves it to the database in the private subnet, and that
traffic never leaves the VPC."
- SHOW: clock "9:00 p.m."; customer packet internet → IGW («gateway») → LB («balancer») → web («server»); web → DB on
  «database» with a "local" tag («never»).

b3 SAY: "Before confirming, the booking system checks the pet's vaccination record. That lookup goes through the VPN
tunnel to the Records server in the clinic, and the answer comes back the same way."
- SHOW: packet "Vaccinated?" travels web → VPN tunnel → R1 → Records on «tunnel»; "✓ Up to date" returns on «answer».

b4 SAY: "Two in the morning. The database downloads its security updates. Out through the NAT gateway, with the gateway's
public address, and the replies come back to it."
- SHOW: clock "2:00 a.m."; DB → NAT → IGW → internet "Updates" on «NAT»; reply back on «replies»; the translation table
  mini-row flashes.

b5 SAY: "Three in the morning. An attacker scans the internet looking for databases. Brightwater's has no public address
and no way in. It never even shows up."
- SHOW: clock "3:00 a.m."; an attacker's scan sweeps across the VPC on «scans»; probe toward the DB stops at the NAT/edge
  with ✕ on «way»; the DB stays dim/unlabeled to the attacker's view on «never».

b6 SAY: "Out, but never in. That's Dana's second problem from the start of class, solved. Both problems, one design."
- SHOW: "Out, but never in" pill (same as cold open) with ✓ + chime on «solved»; both cold-open problem thumbnails with ✓
  on «both».

b7 SAY: "On the exam, most questions in this objective are 'which one fits?'. So here's the habit: find the clue word in
the question. Most control? IaaS. Just deploy code? PaaS. Private servers that must only reach out? NAT gateway.
Stateless rules for a whole subnet? Security list. Capacity that follows demand automatically? Elasticity."
- SHOW: the design dims; a clue → answer list types one row per question on «control», «code», «reach», «stateless»,
  «demand».

### 16 · homework (`class-plan` homework)
rowCues: ['p', 'l8', 'l9', 'l10', 'quiz', 'next']

b0 SAY: "That's today's class. Here's your homework. First, read all eleven pages of chapter one point three. The route
tables, the translation table and the security list are all there to study slowly."
- SHOW: pages row on «eleven».

b1 SAY: "Then the labs, in order. Lab eight, A VPC of Our Own, about forty-five minutes. It opens the file you saved at the
end of Lab seven. Lab nine, The NAT Gateway, about thirty-five minutes. And Lab ten, A Private Line to the Cloud. That one
is the longest, about seventy minutes, so give it a full sitting."
- SHOW: lab rows on «eight», «nine», «ten» (each with time + start file, existing `opens`).

b2 SAY: "Then take the chapter quiz. Score eighty percent, and chapter one point three is done. Next class is chapter one
point four: ports, protocols, and the services behind them. I'll see you there."
- SHOW: quiz row on «quiz»; next row on «next» ("Next class: chapter 1.4").

## Class plan rows
Intro (plan scene): today's video → read pages 1–11 → Lab 8 → Lab 9 → Lab 10 → quiz. Homework (last scene): pages
1–11, Labs 8/9/10 with time + start file, quiz, next class 1.4. Both come from `classPlan()`; the chapter's learning
path default (videos → pages → labs → quiz) already matches.

## Predicts
None with pauses. Spoken guesses (answered in the same or the next line): service-models b7 (which model does Dana
use?), sg-lists b6 (the deleted outbound rule: the answer is stated in the same beat). Two in total; the teacher voice
allows about three.

## Ready check (end screen)
1. A database must download updates but never be reachable from the internet. What does its subnet route to? →
   NAT gateway (rewatch: gateways).
2. Which keeps the provider responsible for the OS, while you bring the application and data? → PaaS
   (rewatch: service-models).
3. A stateless subnet list allows TCP 5432 inbound but has no outbound rule for high ports. What happens to the query?
   → It times out; the reply is dropped (rewatch: sg-lists).
4. Which connection to the cloud is private but not encrypted by default? → Direct Connect (rewatch: connectivity).
5. Servers are added at 8 a.m. and removed by lunch, automatically. Which term? → Elasticity (rewatch: scaling).

## Motion plan check (per scene, longest planned stretch with nothing new)
Every beat above lists an event roughly every 2–4 s. Longest planned gaps: cloud-why b6 (the analogy sentence, ~5 s
between «generator» and «grid»), sg-lists b10 (provider names, ~5 s). Both under 6 s on paper; the stillness scan
verifies after recording.

## Pronunciation watch-list (check with the tokenizer before recording)
IaaS, PaaS, SaaS, NaaS (expect "eye-ass" style misreads: likely SPOKEN fixes "I a a S"/"pass"/"sass"? decide after
phonemizing — the common spoken forms are "eye-as", "pass", "sass"), VPC, VNF, NFV, NAT ("nat"), PAT ("pat"), ACL,
IAM, VNet, ExpressRoute, Gbps, Mbps (write "gigabits"/"megabits" in narration), AWS (not spoken), SDN, HTTPS, WAN.

## Review log
- (pending) SME · master teacher · motion designer · blind beginner · phone learner
