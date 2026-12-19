// Narrated video lesson for chapter 1.8 (Modern network environments), PART 1 of 2: "Networks run by software"
// (chapter pages 1–3 and 5–8: why-modern, sdn, sd-wan, zero-trust, sase-sse, iac, source-control). An ORIGINAL script
// written for listening, in the teacher voice, following the version 2 template documented at the top of
// ch-1-1-lesson.js. Part 2 ("New wrappers, new addresses", pages 4 and 9–11) is ch-1-8b-lesson.js.
//
// SOURCE OF TRUTH: the approved video plan, docs/video-plans/network-plus-1-8.md (APPROVED v3), which also holds the
// sections both parts share (the chapter map, the learning path, the class-plan intro, the shared components in
// np-1-8.js and the component changes CC1–CC10). This file is GENERATED from the plan by the scratchpad generator
// (l18/L/gen_p1.py): every `say` is the plan's SAY line word for word (exam pins included), and every cue comes from its
// SHOW lines («word» → key = the word lower-cased with everything but letters and digits removed PLUS the beat number,
// «word#2» = its second occurrence in the beat (key + 'k2'), «word→key» = an explicit key; keys are unique within a
// scene: the chapter's convention for both parts, reconciliation decision 5). Change the plan first, then this file; the
// `// bN` comment above each beat is the plan's beat label. `visual` holds the per-scene data the plan gives as data
// (the title, map, class-plan and homework options, match cuts); the scene builders draw the rest from the plan's SHOW
// lines.
// Animation components: src/components/guide/lessonAnims/np-1-8.js (the shared drawings: ClinicWan, Laptop,
// FeatureTracker, WrapBar, HexTiles), np-1-8a.js (open, planes, city, apis, sdn, quarantine, sdn-nav, iac, playbook,
// drift, upgrades) and np-1-8b.js (git, conflict, old-wan, sd-wan, tuesday, zero-trust, patel, sase, one-policy, final);
// title, map, plan, next1 and homework1 are teach.js scenes.
//
// Story: across twenty-two labs every command was typed by hand. Brightwater now runs three clinics, HQ, North and
// South; a security alert names an infected laptop by its MAC address only, and the hunt goes switch by switch until
// North's second switch; then the vet moves the laptop and the hunt starts again ("Now picture three hundred clinics").
// The alert docks as a chip and returns in quarantine, where one controller action quarantines the laptop wherever it
// plugs in and the alert is stamped CLOSED. The second half's thread is the three clinics: the SD-WAN edges (sd-wan,
// tuesday), Dr. Patel at home (patel) and the PoPs (sase, one-policy); final draws "a modern Brightwater". Three spoken
// guesses, each answered aloud in the next beat and carried as the plan's `predict` object (pauses stay off by
// default): sdn-nav b2 → b3 (G1), iac b3 → b4 (G2), tuesday b3 → b4 (G3).
//
// Scenes (26, 170 beats, 6,094 words after the round 1 video panel; 164 / 5,789 before): open (laptop-hunt) · title
// (title-icons) · map (part-map, two parts) · plan (class-plan intro, every row) · planes (plane-stack, exam pin) ·
// city (plane-city) · apis (api-call) · sdn (sdn-layers, match cut, exam pin) · quarantine (sdn-quarantine) · sdn-nav
// (sdn-nav, exam pin) · iac (iac-files) ·
// playbook (playbook-read) · drift (drift-fleet, exam pin) · upgrades (upgrade-steps, exam pin) · git (git-graph) ·
// conflict (git-conflict, match cut, exam pin) · old-wan (wan-hairpin) · sd-wan (sd-wan-overlay, match cut) · tuesday
// (sd-wan-tuesday) · zero-trust (zero-trust, exam pin) · patel (zt-patel) · sase (sase-pops) · one-policy
// (sase-everywhere, exam pin) · final (final-1-8) · next1 (part-map closing) · homework1 (class-plan homework + practice
// panel). Sound effects: the plan's Conventions (`pop` cards and chips, `tick` the hunt's hops, `whoosh` rules or packets
// sent to many devices, `chime` payoffs: quarantine `hunt`, tuesday `row`, final `record`, next1 `done`; `thud` the
// CLOSED stamp; `buzz` city b3's SSH timeout and tuesday b2's loss). Not recorded yet: no audio module (lessons.js
// registers the bare lesson as a draft).

// The chapter map both parts share (plan "Shared sections → The chapter map"); Part 2 imports it. Both parts' items are
// in their teaching order. `minutes` are the recorded lengths (Part 1 38.2 min, Part 2 38.5 min after round 1's re-recording); update them after any re-recording (the part-map shows them on each map scene's minutes cue).
export const CHAPTER_1_8_MAP = {
  chapter: 'Chapter 1.8 · Modern networks',
  parts: [
    {
      title: 'Networks run by software',
      short: 'Networks run by software',
      minutes: 38,
      items: ['Three planes', 'SDN', 'Automation and code', 'SD-WAN', 'Zero trust', 'SASE and SSE'],
    },
    {
      title: 'New wrappers, new addresses',
      short: 'New wrappers, new addresses',
      minutes: 39,
      items: ['VXLAN', 'Reading IPv6 addresses', 'Prefixes, types and EUI-64', 'Getting from IPv4 to IPv6'],
    },
  ],
}

// what each lab is for, as the class plan says it (≤ 30 characters, phone-safe; same style as LAB_DESC_1_7)
export const LAB_DESC_1_8 = {
  'ch1-8-two-stacks': 'Add IPv6 next to IPv4',
  'ch1-8-across-the-ipv4-sea': 'Carry IPv6 over IPv4',
  'ch1-8-golden-config': 'Backups, versions, drift',
}

const LESSON_1_8 = {
  id: 'np-1-8',
  version: 2,
  title: 'Modern Network Environments, Part 1: Networks Run by Software',
  partTitle: 'Networks run by software',
  blurb: 'The three planes every network device runs and why typing commands device by device doesn\'t scale; SDN and its controller; infrastructure as code with playbooks, drift checks and upgrades; source control with Git; SD-WAN and its four features; zero trust; and SASE and SSE, as an infected laptop is hunted switch by switch across Brightwater\'s three clinics and then quarantined from one place in seconds.',
  // recorded: 36.5 min
  minutes: 38,
  // plan "Ready check" (none copied from the quiz or the page checks; the plan gives each question and its answer, the
  // options and explanations are written here)
  readyCheck: [
    {
      q: 'A routing protocol such as OSPF learns a new route. Which plane did that work?',
      options: { A: 'The data plane', B: 'The control plane', C: 'The management plane', D: 'The application layer' },
      answer: 'B',
      explain: {
        A: 'The data plane forwards packets using the table. Deciding what goes in the table is someone else\'s job.',
        B: 'Right. Routing protocols, spanning tree and ARP are the control plane: the part that decides and builds the tables.',
        C: 'The management plane is how people and tools reach the device: SSH, SNMP, syslog. OSPF doesn\'t run there.',
        D: 'That\'s one of SDN\'s three layers, not one of a device\'s three planes. OSPF works in the control plane.',
      },
      rewatch: 'planes',
    },
    {
      q: 'An SDN controller loses contact with its switches for ten minutes. What happens to traffic, and what can\'t happen?',
      options: {
        A: 'All traffic stops until the controller is back',
        B: 'Traffic keeps flowing on the rules already in place, but no policy change or reroute can happen until it\'s back',
        C: 'The switches take over and change policy on their own',
        D: 'Only traffic to the internet stops',
      },
      answer: 'B',
      explain: {
        A: 'The controller isn\'t in the forwarding path. The devices\' data planes keep forwarding with the rules they have.',
        B: 'Right. Forwarding is the data plane, on the devices. What stops is change: no new policy and no reroute.',
        C: 'The decisions were moved to the controller, so without it nothing new is decided. The old rules simply stay.',
        D: 'Nothing about the controller is tied to internet traffic. Every flow keeps using its existing rules.',
      },
      rewatch: 'sdn-nav',
    },
    {
      q: 'A branch\'s SD-WAN edge sends cloud email straight to the internet instead of through HQ. What is that called, and which SD-WAN feature decides it?',
      options: {
        A: 'Local breakout, decided by being application aware',
        B: 'Backhauling, decided by being transport agnostic',
        C: 'Local breakout, decided by zero-touch provisioning',
        D: 'Hairpinning, decided by being application aware',
      },
      answer: 'A',
      explain: {
        A: 'Right. Sending traffic out at the branch is local breakout, and the edge chooses it because it recognises the application.',
        B: 'Backhauling is the opposite: sending branch traffic to HQ first. Transport agnostic means any link type can carry the overlay.',
        C: 'It is local breakout, but zero-touch provisioning is how a new edge sets itself up, not how traffic is steered.',
        D: 'Hairpinning is the old detour through HQ. Breaking out locally is what removes it.',
      },
      rewatch: 'tuesday',
    },
    {
      q: 'A playbook pushed a change to 40 switches, but one was powered off. What finds that switch later?',
      options: {
        A: 'A drift or compliance check that compares each device\'s real configuration with the intended one',
        B: 'Idempotence: the playbook fixes the switch by itself while it is off',
        C: 'The commit history in the central repository',
        D: 'A dynamic inventory',
      },
      answer: 'A',
      explain: {
        A: 'Right. A drift check compares what each device really runs with what it should run, so the missed switch shows up.',
        B: 'Idempotent means running the playbook again changes nothing extra. Nothing reaches a switch that is off.',
        C: 'The history shows what was intended and who changed it, not what each switch is actually running.',
        D: 'An inventory lists the devices to manage. It doesn\'t compare their configurations.',
      },
      rewatch: 'drift',
    },
    {
      q: 'A vet at home can open the Records app but not the file shares, and loses access the moment the laptop fails a health check. Which SSE service and which two zero trust ideas are at work?',
      options: {
        A: 'ZTNA; least privilege and continuous policy-based authentication',
        B: 'A secure web gateway; least privilege and a one-time login',
        C: 'CASB; MFA and geofencing',
        D: 'A full-tunnel VPN; least privilege and trust inside the network',
      },
      answer: 'A',
      explain: {
        A: 'Right. ZTNA connects the user to one app, least privilege limits it to Records, and the device is checked again during the session (re-checked authorization is also a fair way to say it).',
        B: 'A secure web gateway filters web traffic. And zero trust never stops at one login: access is checked again during the session.',
        C: 'A CASB controls cloud apps such as file sharing services, and geofencing isn\'t what removed the access here.',
        D: 'A VPN puts the laptop on the network, and zero trust gives no trust for being inside it.',
      },
      rewatch: 'patel',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'The infected laptop',
      noIntro: true,
      page: 'sdn',
      visual: { kind: 'anim', name: 'laptop-hunt' },
      beats: [
        // b0
        {
          say: 'Across twenty-two labs, you\'ve typed every command on every device by hand: hostnames, addresses, routes, access lists. With a few routers, that\'s fine. Today\'s question is what happens when it isn\'t.',
          cues: { twentytwo0: 'twentytwo', hostnames0: 'hostnames', addresses0: 'addresses', routes0: 'routes', lists0: 'lists', few0: 'few', isnt0: 'isnt' },
        },
        // b1
        {
          say: 'Brightwater now runs three clinics: HQ, North and South, each with its own switches. This morning, a security alert names a laptop that\'s infected. All it gives you is the laptop\'s MAC address.',
          cues: { three1: 'three', hq1: 'hq', north1: 'north', south1: 'south', switches1: 'switches', alert1: 'alert', infected1: 'infected', mac1: 'mac' },
          sfx: [['pop', 'alert1']],
        },
        // b2
        {
          say: 'By hand, the first job is finding it. You log into a switch, read its MAC address table, and look for that address. Not here. Next switch. Not here either.',
          cues: { hand2: 'hand', log2: 'log', table2: 'table', look2: 'look', here2: 'here', next2: 'next', either2: 'either' },
          sfx: [['tick', 'log2'], ['tick', 'next2']],
        },
        // b3
        {
          say: 'North\'s first switch: no. North\'s second switch: there it is, on one port. Now you log into that switch and shut that port down. That took four switches, and this clinic network is small.',
          cues: { first3: 'first', second3: 'second', there3: 'there', port3: 'port', shut3: 'shut', four3: 'four', small3: 'small' },
        },
        // b4
        {
          say: 'Then the vet carries the laptop to another room, plugs it in, and you start the whole hunt again. Now picture three hundred clinics. By the end of today\'s class, the same job takes one action, in one place, in seconds.',
          cues: { carries4: 'carries', plugs4: 'plugs', again4: 'again', pic4: 'picture', three4: 'three', hundred4: 'hundred', one4: 'one', seconds4: 'seconds' },
        },
      ],
    },
    {
      id: 'title',
      title: 'Networks Run by Software',
      short: 'Run by software',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 1.8 · Part 1',
        title: 'Networks Run by Software',
        sub: 'The three planes, SDN, automation and code, SD-WAN, zero trust, SASE and SSE.',
        icons: ['router', 'switch', 'server', 'cloud', 'pc'],
        pill: { text: 'Part 1 of 2', cue: 'p1' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter one point eight: modern network environments. Part one: networks run by software.',
          cues: { almost: 'environments', p1: 'one#2' },
        },
      ],
    },
    {
      id: 'map',
      title: 'The chapter map',
      short: 'The map',
      visual: {
        kind: 'anim',
        name: 'part-map',
        ...CHAPTER_1_8_MAP,
        current: 0,
        previewCue: 'preview',
        minutesCue: 'mins',
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6'],
        peekCues: { peek2: 1 },
        brightenCues: { central: 0, ipv6: 1, start: 0 },
        // round 1 (shared S3): the one end-anchored aside straddled Part 2's card border and sat still for 6 s; now three
        // tags type on their own words under PART 1's card (desktop x 40–468 at y 500, below the cards' bottom 484; phone
        // stacked inside Part 1's card under its items) and all leave on b2 «problem#2→bye»
        tags: [
          { text: 'exam: what', cue: 'aside', out: 'bye', at: [108, 500], pAt: [150, 422] },
          { text: 'which problem', cue: 'problem2', out: 'bye', at: [266, 500], pAt: [380, 422] },
          { text: 'features', cue: 'features2', out: 'bye', at: [411, 500], pAt: [270, 458] },
        ],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map. This chapter is two classes. Today is about networks run by software: devices configured, checked and secured from one central place, instead of one at a time. Next class: new ways to wrap traffic, and IPv6, the new addresses.',
          cues: { here: 'map', mins: 'classes', preview: 'software', central: 'central', peek2: 'next', ipv6: 'ipv6' },
        },
        // b1
        {
          say: 'Today has six stops. The three planes every device has. Software-defined networking. Automation, and keeping configuration as code. SD-WAN, for the links between sites. Zero trust. And SASE and SSE: security delivered from the cloud.',
          cues: { i1: 'planes', i2: 'networking', i3: 'code', i4: 'sites', i5: 'zero', i6: 'cloud' },
        },
        // b2
        {
          say: 'None of these are things you\'ll configure on the exam. You need to know what each one is, which problem it solves, and its key features. So for each one, I\'ll start with the problem.',
          cues: { aside: 'exam', problem2: 'problem', features2: 'features', start: 'start', bye: 'problem#2' },
        },
      ],
    },
    {
      id: 'plan',
      title: 'Class plan',
      visual: {
        kind: 'anim',
        name: 'class-plan',
        mode: 'intro',
        // round 1 (shared S1, as chapter 1.7's round 1): the real rows replace v2's one-row laterSummary, which crammed
        // the second class into ~9 px text and left the lower half of the frame empty
        rowCues: ['today', 'p', 'v2', 'p2', 'g1', 'g2', 'g3', 'quiz'],
        previewRows: true,
        labDesc: LAB_DESC_1_8,
        // b0 «eight»: the pages row pulses, «cover→td2» today's row once more; b1 «labs»: the three lab rows pulse
        // together; «drift→g3b» and «intended→g3c»: Lab 25's row pulses as its purpose is said
        rowPulse: { eight: 'p', td2: 'today', g3b: 'g3', g3c: 'g3' },
        rowPulseMore: { labs: ['g1', 'g2', 'g3'] },
      },
      beats: [
        // b0
        {
          say: 'Here\'s how it works. This video is today\'s class. Your homework afterwards is reading only: pages one to three, and five to eight, the pages for everything we cover today.',
          cues: { today: 'video', p: 'reading', eight: 'eight', td2: 'cover' },
        },
        // b1
        {
          say: 'Then the second class, with its pages and all three labs. You\'ll add IPv6 next to IPv4 in the clinic, carry IPv6 across a link that only speaks IPv4, and practice today\'s automation habits by hand: backups, versions, and catching drift, a device that no longer matches its intended configuration. Then the chapter quiz.',
          cues: { v2: 'second', p2: 'pages', labs: 'labs', g1: 'add', g2: 'carry', g3: 'practice', g3b: 'drift', g3c: 'intended', quiz: 'quiz' },
        },
      ],
    },
    {
      id: 'planes',
      title: 'Three jobs, three planes',
      short: 'Three planes',
      page: 'why-modern',
      visual: { kind: 'anim', name: 'plane-stack' },
      beats: [
        // b0
        {
          say: 'Every technology today builds on one idea. A network device does three different jobs at once, and each job is called a plane.',
          cues: { idea0: 'idea', three0: 'three', jobs0: 'jobs', plane0: 'plane' },
        },
        // b1
        {
          say: 'The data plane, also called the forwarding plane, moves traffic. For every packet, it looks up the destination in a table and sends it out the right port, millions of times a second, usually in dedicated hardware.',
          cues: { data1: 'data', fwd1: 'forwarding', moves1: 'moves', table1: 'table', port1: 'port', millions1: 'millions', hardware1: 'hardware' },
        },
        // b2
        {
          say: 'The control plane decides what goes in that table. Routing protocols, which let routers share paths, plus spanning tree, which stops loops, and ARP, which finds hardware addresses, all run here. It\'s the thinking part, and it only changes the table when something in the network changes.',
          cues: { control2: 'control', decides2: 'decides', routing2: 'routing', share2: 'share', tree2: 'tree', loops2: 'loops', arp2: 'arp', mac2: 'hardware', thinking2: 'thinking', something2: 'something', chg: 'changes#2' },
        },
        // b3
        {
          say: 'And the management plane is how people and tools reach the device to configure and watch it: the command line over SSH, SNMP, syslog, and web pages.',
          cues: { management3: 'management', people3: 'people', tools3: 'tools', configure3: 'configure', ssh3: 'ssh', snmp3: 'snmp', syslog3: 'syslog', pages3: 'pages' },
        },
        // b4
        {
          say: 'Watch all three in one change on R1. You SSH in and type a default route toward the ISP. That\'s the management plane: how your instruction got in.',
          cues: { watch4: 'watch', ssh4: 'ssh', type4: 'type', isp4: 'isp', m4: 'management', gotin: 'in#3' },
        },
        // b5
        {
          say: 'R1 checks the route is valid and adds it to its routing table: that\'s the control plane, deciding the path. Then FrontDesk sends a packet to WebHost. R1 matches the default route and sends it out G0/1. That\'s the data plane, and it repeats for every packet without you doing anything.',
          cues: { checks5: 'checks', adds5: 'adds', c5: 'control', frontdesk5: 'frontdesk', matches5: 'matches', g015: 'g01', d5: 'data', every5: 'every' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: the data plane forwards, the control plane decides and builds the tables, and the management plane is how you configure and monitor, with SSH, SNMP and syslog.' },
      ],
    },
    {
      id: 'city',
      title: 'A city, and a locked door',
      short: 'A city, a locked door',
      page: 'why-modern',
      visual: { kind: 'anim', name: 'plane-city' },
      beats: [
        // b0
        {
          say: 'A city\'s roads do the same three jobs. Cars driving through intersections are the moving traffic: that\'s the data plane.',
          cues: { roads0: 'roads', jobs0: 'jobs', cars0: 'cars', traffic0: 'traffic', data0: 'data' },
        },
        // b1
        {
          say: 'The traffic engineers who plan signal timings and detours make the decisions: the control plane. And the city office where you ask for a new stop sign is how changes get made: the management plane.',
          cues: { engineers1: 'engineers', timings1: 'timings', detours1: 'detours', control1: 'control', office1: 'office', sign1: 'sign', management1: 'management' },
        },
        // b2
        {
          say: 'Here\'s where the picture breaks, and it\'s the key to the next scene. A city\'s engineers already work centrally, for the whole city. In a traditional network, every device has its own control plane and decides on its own.',
          cues: { breaks2: 'breaks', key2: 'key', centrally2: 'centrally', traditional2: 'traditional', own2: 'own', decides2: 'decides' },
        },
        // b3
        {
          say: 'One more angle, from a real outage. Say a bad change locks you out of a switch: SSH stops answering. The PCs plugged into it keep working. Your management plane is broken, but the data plane never noticed.',
          cues: { angle3: 'angle', outage3: 'outage', locks3: 'locks', answering3: 'answering', pcs3: 'pcs', broken3: 'broken', noticed3: 'noticed' },
          sfx: [['buzz', 'answering3']],
        },
        // b4
        {
          say: 'That\'s why the planes matter: they can fail separately, and as you\'ll see next, they can even live in separate boxes.',
          cues: { planes4: 'planes', fail4: 'fail', live4: 'live' },
        },
      ],
    },
    {
      id: 'apis',
      title: 'Why typing doesn\'t scale',
      short: 'APIs',
      page: 'why-modern',
      visual: { kind: 'anim', name: 'api-call' },
      beats: [
        // b0
        {
          say: 'Now back to scale. Picture three hundred clinics, each with a router, two switches and a firewall, plus thousands of cloud servers that appear and disappear every hour.',
          cues: { scale0: 'scale', hundred0: 'hundred', router0: 'router', switches0: 'switches', firewall0: 'firewall', thousands0: 'thousands', disappear0: 'disappear', hour0: 'hour' },
          sfx: [['pop', 'hundred0']],
        },
        // b1
        {
          say: 'Typing doesn\'t scale. It\'s slow. Every typo is a possible outage. And devices that should be identical slowly stop being identical.',
          cues: { typing1: 'typing', slow1: 'slow', typo1: 'typo', outage1: 'outage', identical1: 'identical', stop1: 'stop' },
        },
        // b2
        {
          say: 'To let software do the work, devices need a way for programs to talk to them. The command line is built for people: it prints text for a human to read. A program needs structured answers.',
          cues: { software2: 'software', talk2: 'talk', people2: 'people', human2: 'human', structured2: 'structured' },
        },
        // b3
        {
          say: 'That\'s an API, an application programming interface: a defined way for one program to ask another for information or make a change, with structured requests and replies.',
          cues: { api3: 'api', ask3: 'ask', change3: 'change', replies3: 'replies' },
        },
        // b4
        {
          say: 'Most network APIs today are REST APIs. Each thing, a device, an interface or a policy, has its own web address, and programs use ordinary HTTPS requests: GET to read it, POST or PUT to create or change it.',
          cues: { rest4: 'rest', dev4: 'device', pol4: 'policy', address4: 'address', https4: 'https', get4: 'get', read4: 'read', post4: 'post', chg4: 'change' },
        },
        // b5
        {
          say: 'The data travels as JSON: labelled name and value pairs that people and programs can both read. Here\'s R1\'s hostname and NTP server. When software talks to a router, whether it\'s an SDN controller, which you\'ll meet in a moment, or an automation tool, this is how.',
          cues: { json5: 'json', pairs5: 'pairs', hostname5: 'hostname', ntp5: 'ntp', controller5: 'controller', automation5: 'automation', how5: 'how' },
        },
      ],
    },
    {
      id: 'sdn',
      title: 'Software-defined networking',
      short: 'SDN',
      page: 'sdn',
      visual: { kind: 'anim', name: 'sdn-layers', enter: 'match' },
      beats: [
        // b0
        {
          say: 'So far, every router and switch you\'ve built has its own control plane. To change a policy, say, the guest network may not reach the Records server, you log into every device it affects and type it there.',
          cues: { own0: 'own', policy0: 'policy', records0: 'records', hop: 'every#2' },
        },
        // b1
        {
          say: 'Software-defined networking, SDN, separates the control plane from the data plane, and moves the decisions into one central controller: software, often on a cluster of servers, that sees the whole network at once.',
          cues: { separates1: 'separates', decisions1: 'decisions', central1: 'central', controller1: 'controller', cluster1: 'cluster', whole1: 'whole' },
        },
        // b2
        {
          say: 'The switches and routers keep their data planes, and they keep forwarding traffic. But they follow the forwarding rules the controller gives them.',
          cues: { data2: 'data', forwarding2: 'forwarding', rules2: 'rules' },
          sfx: [['whoosh', 'rules2']],
        },
        // b3
        {
          say: 'SDN is drawn as three layers. At the bottom, the infrastructure layer: the devices, forwarding. In the middle, the control layer: the controller. On top, the application layer: programs that ask for network behavior, like a security tool or a dashboard.',
          cues: { three3: 'three', infrastructure3: 'infrastructure', control3: 'control', application3: 'application', security3: 'security', dashboard3: 'dashboard' },
        },
        // b4
        {
          say: 'Between the layers are two kinds of API. Applications talk to the controller through the northbound API, usually REST over HTTPS. The controller talks to the devices through the southbound API: for example OpenFlow, NETCONF, or the vendor\'s own protocol. Recognize those names; you won\'t need to know how they work.',
          cues: { two4: 'two', northbound4: 'northbound', rest4: 'rest', southbound4: 'southbound', openflow4: 'openflow', vendors4: 'vendors', recog4: 'recognize' },
        },
        // b5
        {
          say: 'A word of warning. North and south here just describe the drawing: applications above, devices below. They have nothing to do with north-south traffic from chapter one point six.',
          cues: { warning5: 'warning', drawing5: 'drawing', above5: 'above', below5: 'below', northsouth5: 'northsouth' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: the northbound API sits between applications and the controller. The southbound API sits between the controller and the devices.' },
      ],
    },
    {
      id: 'quarantine',
      title: 'One policy, every switch',
      short: 'One policy',
      page: 'sdn',
      visual: { kind: 'anim', name: 'sdn-quarantine' },
      beats: [
        // b0
        {
          say: 'Here\'s how a policy change happens in SDN. An admin defines it once in the controller, or an application asks for it through the northbound API.',
          cues: { policy0: 'policy', once0: 'once', application0: 'application', northbound0: 'northbound' },
          sfx: [['pop', 'once0']],
        },
        // b1
        {
          say: 'The controller works out which devices are affected, pushes the right rules to each one through the southbound API, and the devices report back. When something changes, it recalculates and pushes again.',
          cues: { works1: 'works', affected1: 'affected', pushes1: 'pushes', southbound1: 'southbound', back1: 'back', changes1: 'changes', again1: 'again' },
          sfx: [['whoosh', 'pushes1']],
        },
        // b2
        {
          say: 'That\'s central policy management, one of the features on the exam\'s list: describe what you want once, in one place, and it\'s applied everywhere, the same way.',
          cues: { central2: 'central', describe2: 'describe', once2: 'once', place2: 'place', everywhere2: 'everywhere', same2: 'same' },
        },
        // b3
        {
          say: 'Now the infected laptop. With a controller, it\'s one action: quarantine this MAC address. The controller already knows where it is, because every switch reports what it sees, and programs that switch at once.',
          cues: { laptop3: 'laptop', quarantine3: 'quarantine', knows3: 'knows', reports3: 'reports', programs3: 'programs' },
        },
        // b4
        {
          say: 'And when the vet plugs it in somewhere else, the controller applies the rule there too. No hunt.',
          cues: { plugs4: 'plugs', else4: 'else', applies4: 'applies', there4: 'there', hunt: 'hunt' },
          sfx: [['thud', 'hunt'], ['chime', 'hunt']],
        },
        // b5
        {
          say: 'Before we leave SDN, back to that exam list. SDN and SD-WAN share one list of four features, and you\'ve just met the first: central policy management. Here\'s the second: application aware.',
          cues: { share5: 'share', four5: 'four', first5: 'first', central5: 'central', second5: 'second', aware5: 'aware' },
        },
        // b6
        {
          say: 'The controller can see traffic flows across the whole network, and it has APIs for applications. So the network can treat traffic by the application it belongs to, not just by address and port. Video calls get priority, and backups take a less busy path. You\'ll see this in full with SD-WAN.',
          cues: { flow6: 'flows', apis6: 'apis', treat6: 'treat', address6: 'address', priority6: 'priority', backups6: 'backups', sdwan6: 'sdwan' },
        },
      ],
    },
    {
      id: 'sdn-nav',
      title: 'A navigation app',
      page: 'sdn',
      visual: { kind: 'anim', name: 'sdn-nav' },
      beats: [
        // b0
        {
          say: 'Here\'s a picture for SDN. Traditional devices are like drivers with paper maps: each one plans its own route from what it can see.',
          cues: { picture0: 'picture', drivers0: 'drivers', own0: 'own', see0: 'see' },
        },
        // b1
        {
          say: 'SDN is the navigation app. One service sees every road and every traffic jam, and gives each car turn-by-turn directions. The app where you type a destination is an application, using the northbound API.',
          cues: { navigation1: 'navigation', road1: 'road', jam1: 'jam', directions1: 'directions', destination1: 'destination', northbound1: 'northbound' },
        },
        // b2 (spoken guess, answered in b3)
        {
          say: 'So here\'s my question for you. The controller goes offline. Does the traffic stop?',
          cues: { question2: 'question', controller2: 'controller', offline2: 'offline', stop2: 'stop' },
          predict: { id: 'ctrl-down', q: 'The SDN controller goes offline. Does the traffic stop?', options: ['Yes: nothing can forward', 'No: devices keep forwarding with the rules they have', 'Only the northbound API stops'], answer: 1, reveal: 'Forwarding is the data plane, on the devices. What stops is change.' },
        },
        // b3
        {
          say: 'No. Most people guess yes, because the controller sounds like the brain. But in most SDN designs, the devices keep forwarding with the rules they already have. What stops is change: no new policy and no reroute until the controller is back. If you split it by plane, forwarding versus deciding, that\'s exactly the right way to think about it.',
          cues: { no3: 'no', brain3: 'brain', rules3: 'rules', change3: 'change', reroute3: 'reroute', back3: 'back', plane3: 'plane', deciding3: 'deciding', right3: 'right' },
        },
        // b4
        {
          say: 'And that\'s where the picture breaks. Without the app, a driver can still read road signs and decide. In a pure SDN design, a device without its controller can\'t decide anything new. That\'s why controllers run as redundant clusters, not one box.',
          cues: { breaks4: 'breaks', signs4: 'signs', cant4: 'cant', clusters4: 'clusters' },
        },
        // b5
        {
          say: 'One look-alike before we move on. SDN is not NFV, from chapter one point three. NFV runs network functions, like firewalls and routers, as software on ordinary servers. SDN centralizes the decisions about how traffic flows. The two are often used together.',
          cues: { lookalike5: 'lookalike', nfv5: 'nfv', functions5: 'functions', software5: 'software', centralizes5: 'centralizes', together5: 'together' },
        },
        // b6
        {
          say: 'On the job, SDN turns a day of logging into devices into one change, keeps every device consistent, and gives you one place to see the network. You\'ll meet it in data centers, in campus networks, and in the cloud, which is SDN under the hood.',
          cues: { day6: 'day', consistent6: 'consistent', place6: 'place', data6: 'data', campus6: 'campus', cloud6: 'cloud' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: SDN separates the control plane from the data plane and centralizes control in a controller. Its features share one list with SD-WAN; here you\'ve met central policy management and application aware.' },
      ],
    },
    {
      id: 'iac',
      title: 'Infrastructure as code',
      page: 'iac',
      visual: { kind: 'anim', name: 'iac-files' },
      beats: [
        // b0
        {
          say: 'Quick check before we move on: if you can say what the controller does, and what keeps working when it\'s gone, you\'re on track. SDN is one way to stop typing. The second is infrastructure as code, or IaC. You describe your network, the devices and their settings, in text files, and a tool reads the files and applies them for you.',
          cues: { check0: 'check', ctl0: 'controller', working0: 'working', typing0: 'typing', infrastructure0: 'infrastructure', iac0: 'iac', describe0: 'describe', text0: 'text', tool0: 'tool', applies0: 'applies' },
        },
        // b1
        {
          say: 'The files become the record of how things should be. To change the network, you change a file and run the tool, instead of logging into devices.',
          cues: { record1: 'record', chg: 'change#2', run1: 'run', instead1: 'instead' },
        },
        // b2
        {
          say: 'Files come in two styles. An imperative file lists the steps: log in, enter configuration mode, type vlan twenty. A declarative file describes the end state: VLAN twenty, for the exam rooms, exists on these switches, and the tool works out the steps.',
          cues: { two2: 'two', imperative2: 'imperative', steps2: 'steps', mode2: 'mode', twenty2: 'twenty', declarative2: 'declarative', state2: 'state', switches2: 'switches', works2: 'works' },
        },
        // b3 (spoken guess, answered in b4)
        {
          say: 'Most tools lean declarative, and that gives them a useful property. Here\'s a question for you. You run a playbook, a file of tasks for the tool, that sets the NTP server on every router. Right after it finishes, you run the same playbook again. What changes on the routers the second time?',
          cues: { lean3: 'lean', property3: 'property', question3: 'question', playbook3: 'playbook', tasks3: 'tasks', router3: 'router', finishes3: 'finishes', again3: 'again', second3: 'second' },
          predict: { id: 'idempotent', q: 'You run the same playbook a second time, right after the first. What changes?', options: ['Every router gets the line added again', 'Nothing: every router already matches', 'The routers reload'], answer: 1, reveal: 'Declarative tools only change what differs: idempotent.' },
        },
        // b4
        {
          say: 'Nothing. If you pictured the line being added a second time, that\'s the keystroke way of thinking. Each task describes a state, not keystrokes, and every router already matches, so the tool changes nothing, and says so.',
          cues: { nothing4: 'nothing', pictured4: 'pictured', state4: 'state', matches4: 'matches', says4: 'says' },
        },
        // b5
        {
          say: 'That\'s called idempotent: run it once or ten times, and you get the same result, with no duplicates and no needless changes. If you reasoned from the end state instead of the steps, that\'s the right instinct.',
          cues: { idempotent5: 'idempotent', ten5: 'ten', duplicates5: 'duplicates', needless5: 'needless', end5: 'end', instinct5: 'instinct' },
          sfx: [['pop', 'idempotent5']],
        },
        // b6
        {
          say: 'You\'ll hear two tool names: Ansible, popular for network devices because it connects over SSH or APIs and needs no software on the device, and Terraform, popular for cloud resources. The exam asks about the ideas, not a particular tool.',
          cues: { ansible6: 'ansible', ssh6: 'ssh', terraform6: 'terraform', ideas6: 'ideas' },
        },
      ],
    },
    {
      id: 'playbook',
      title: 'A playbook, line by line',
      short: 'A playbook',
      page: 'iac',
      visual: { kind: 'anim', name: 'playbook-read' },
      beats: [
        // b0
        {
          say: 'The exam groups the automation side of infrastructure as code into four features. First: playbooks, templates and reusable tasks.',
          cues: { four0: 'four', playbooks0: 'playbooks' },
        },
        // b1
        {
          say: 'A playbook is a file listing tasks to run, in order, against a group of devices. Three things first. The inventory is the list of devices, sorted into groups. Variables live in their own file, one line each. And playbooks are written in YAML, plain text where indentation shows what belongs to what.',
          cues: { file1: 'file', order1: 'order', inventory1: 'inventory', groups1: 'groups', variables1: 'variables', line1: 'line', yaml1: 'yaml', indentation1: 'indentation' },
        },
        // b2
        {
          say: 'Here\'s a short one. You won\'t write YAML on the exam; you only need to read it, and if it looks strange, that\'s normal. The first line names the play, this set of tasks. Hosts says which devices: every router in the group clinic routers. And tasks starts the list of steps, run in order on each device.',
          cues: { read2: 'read', first2: 'first', play2: 'play', hosts2: 'hosts', group2: 'group', tasks2: 'tasks#2', order2: 'order' },
        },
        // b3
        {
          say: 'Task one sets the NTP server. Its line says: make sure this command is in the configuration. That\'s the declarative idea: each task names a result, not keystrokes, even though the tasks run in order. The part in double curly braces is a blank, filled in from the variable file for each device.',
          cues: { one3: 'one', sure3: 'sure', declarative3: 'declarative', keystrokes3: 'keystrokes', order3: 'order', braces3: 'braces', filled3: 'filled' },
        },
        // b4
        {
          say: 'Task two sets the login banner, the warning people see when they log in, and changes nothing if the banner\'s already there. Those two modules, ios config and ios banner, are ready-made building blocks that check and edit a Cisco configuration.',
          cues: { two4: 'two', warning4: 'warning', nothing4: 'nothing', modules4: 'modules', blocks4: 'blocks' },
        },
        // b5
        {
          say: 'That blank-filling is a template: one configuration with blanks, filled in per device from variables, like a form letter with each person\'s name dropped in. And a reusable task, such as set the clinic\'s NTP and syslog servers, is written once and used in many playbooks.',
          cues: { template5: 'template', device5: 'device', letter5: 'letter', reusable5: 'reusable', syslog5: 'syslog', once5: 'once', pb5: 'playbooks' },
          sfx: [['pop', 'pb5']],
        },
      ],
    },
    {
      id: 'drift',
      title: 'Three hundred routers',
      page: 'iac',
      visual: { kind: 'anim', name: 'drift-fleet' },
      beats: [
        // b0
        {
          say: 'Let\'s run it at scale. The NTP server is changing on all three hundred routers. By hand, that\'s about five minutes each: log in, configure, check, save. That\'s twenty-five hours of work, with three hundred chances to mistype the address.',
          cues: { scale0: 'scale', hundred0: 'hundred', five0: 'five', log0: 'log', configure0: 'configure', check0: 'check', save0: 'save', twentyfive0: 'twentyfive', mistype0: 'mistype' },
        },
        // b1
        {
          say: 'And on the day, two routers are offline for repairs. Nobody remembers them, so they keep the old setting.',
          cues: { two1: 'two', remembers1: 'remembers', old1: 'old' },
        },
        // b2
        {
          say: 'With infrastructure as code, you change one variable, NTP server, in one file, and run the playbook. A few minutes later, the report says: two hundred ninety-eight changed, and two unreachable.',
          cues: { variable2: 'variable', run2: 'run', minutes2: 'minutes', report2: 'report', ninetyeight2: 'ninetyeight', unreachable2: 'unreachable' },
          sfx: [['whoosh', 'minutes2']],
        },
        // b3
        {
          say: 'Those two are configuration drift, the second feature on the exam\'s list: the gap between what a device\'s configuration should be and what it really is. Drift usually comes from changes nobody wrote down, like an emergency fix at two a.m. on South that removed its logging line and was never put back.',
          cues: { drift3: 'drift', second3: 'second', gap3: 'gap', really3: 'really', emergency3: 'emergency', south3: 'south', logging3: 'logging', back3: 'back' },
        },
        // b4
        {
          say: 'A tool compares every device\'s real configuration with the intended one, and reports the differences. A compliance check goes further: it tests each device against a standard, SSH only, NTP set, logging on, banner present, and lists every device that fails.',
          cues: { compare: 'compares', differences4: 'differences', compliance4: 'compliance', standard4: 'standard', ssh4: 'ssh', ntp4: 'ntp', log4: 'logging', banner4: 'banner', fails4: 'fails' },
          sfx: [['pop', 'compliance4']],
        },
        // b5
        {
          say: 'Then the tool can remediate, putting the intended configuration back, or flag the difference for a person to review. Next week, when the two routers come back online, the check flags them, and the same playbook fixes them.',
          cues: { remediate5: 'remediate', flag5: 'flag', week5: 'week', online5: 'online', flags5: 'flags', fixes5: 'fixes' },
          sfx: [['pop', 'fixes5']],
        },
        // b6
        {
          say: 'You\'ll catch drift by hand in Lab twenty-five, after next class. You\'ll play the night-shift engineer who adds a route on South and writes nothing down, then catch it by comparing South with its saved version.',
          cues: { lab25: 'twentyfive', nightshift6: 'nightshift', route6: 'route', south6: 'south', comparing6: 'comparing' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: drift means a device\'s real configuration differs from the intended one. Compliance means testing configurations against a standard.' },
      ],
    },
    {
      id: 'upgrades',
      title: 'Upgrades and inventories',
      short: 'Upgrades',
      page: 'iac',
      visual: { kind: 'anim', name: 'upgrade-steps' },
      beats: [
        // b0
        {
          say: 'Feature three: upgrades. Upgrading the operating system on hundreds of devices by hand takes weeks, and invites mistakes. An automated upgrade follows the same careful steps on every device.',
          cues: { three0: 'three', hundreds0: 'hundreds', weeks0: 'weeks', mistakes0: 'mistakes', careful0: 'careful' },
        },
        // b1
        {
          say: 'Check the current version and the free space. Back up the configuration. Copy the new software image, the operating system file, and verify its checksum: a fingerprint of the file, so a copy with even one changed bit is caught.',
          cues: { check1: 'check', back1: 'back', copy1: 'copy', system1: 'system', checksum1: 'checksum', fingerprint1: 'fingerprint', bit1: 'bit' },
        },
        // b2
        {
          say: 'Set the new image as the one the device boots from, and reload in the maintenance window. Then confirm that interfaces, neighbors and routes came back, and roll back to the old image if they didn\'t.',
          cues: { boot2: 'boots', reload2: 'reload', confirm2: 'confirm', roll2: 'roll' },
        },
        // b3
        {
          say: 'And it\'s staged: a few devices first, then the rest, once those look healthy. Say tonight\'s upgrade goes to ten routers first. One doesn\'t get its routes back, so it rolls back to the old image, and the other two hundred ninety wait until you know why.',
          cues: { staged3: 'staged', rest3: 'rest', healthy3: 'healthy', ten3: 'ten', routes3: 'routes', rolls3: 'rolls', ninety3: 'ninety', why3: 'why' },
        },
        // b4
        {
          say: 'In Lab twenty-five, you\'ll write these steps as a runbook, a step-by-step plan, for Brightwater\'s three routers.',
          cues: { lab4: 'twentyfive', steps4: 'steps', routers4: 'routers' },
        },
        // b5
        {
          say: 'Feature four: dynamic inventories. Remember, the inventory is the list of devices a playbook acts on. A static inventory is a file someone keeps by hand, and it goes stale.',
          cues: { four5: 'four', inventory5: 'inventory', static5: 'static', stale5: 'stale' },
        },
        // b6
        {
          say: 'A dynamic inventory is built at the moment the automation runs, by asking a source of truth: a cloud provider\'s API, an IP address management system, an SDN controller, or an asset database. So when cloud autoscaling, the cloud growing by itself when it\'s busy, adds three web servers overnight, tonight\'s playbook includes them, and retired devices just disappear.',
          cues: { dynamic6: 'dynamic', moment6: 'moment', cloud6: 'cloud', address6: 'address', controller6: 'controller', database6: 'database', auto6: 'autoscaling', servers6: 'servers', disappear6: 'disappear' },
          sfx: [['pop', 'servers6']],
        },
        // b7
        {
          say: 'One catch: mistakes scale too. A typo in a playbook reaches three hundred routers as fast as a correct change does. That\'s why infrastructure as code files are tested, reviewed by a second person, and kept under source control, which is next.',
          cues: { mist7: 'mistakes', hundred7: 'hundred', correct7: 'correct', why7: 'why', tested7: 'tested', reviewed7: 'reviewed', source7: 'source', next7: 'next' },
        },
        // b8 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam, the four automation features are playbooks, templates and reusable tasks; configuration drift and compliance; upgrades; and dynamic inventories.' },
      ],
    },
    {
      id: 'git',
      title: 'Source control',
      page: 'source-control',
      visual: { kind: 'anim', name: 'git-graph' },
      beats: [
        // b0
        {
          say: 'If the configuration lives in files, those files need the same care that programmers give their code. That\'s source control, and Git is by far the most common system. Careful with one name: some people call the whole thing version control, but on the exam, version control is just the first of source control\'s four features.',
          cues: { files0: 'files', care0: 'care', source0: 'source', git0: 'git', careful0: 'careful', version0: 'version', whole0: 'whole', exam0: 'exam', first0: 'first', four0: 'four', feature0: 'features' },
        },
        // b1
        {
          say: 'First, version control. Every commit is a saved snapshot of the files, with who changed them, when, and a message saying why. The lines that changed between two commits are called the diff.',
          cues: { version1: 'version', commit1: 'commit', who1: 'who', when1: 'when', why1: 'why', diff1: 'diff' },
          sfx: [['pop', 'commit1']],
        },
        // b2
        {
          say: 'So you can compare any two versions, or go back to any earlier one. If Friday\'s change broke something, you see exactly what it was, and undo it in one step.',
          cues: { compare2: 'compare', back2: 'back', fridays2: 'fridays', exactly2: 'exactly', undo2: 'undo' },
        },
        // b3
        {
          say: 'Second, the central repository. The repository, or repo, is the project\'s full set of files and their history. A central copy on a server is the shared, authoritative one. Everyone pulls the latest work from it, pushes their changes to it, and the automation reads from it too. It\'s the single source of truth for what the network should look like.',
          cues: { central3: 'central', repo: 'repository#2', history3: 'history', server3: 'server', pulls3: 'pulls', pushes3: 'pushes', automation3: 'automation', truth3: 'truth' },
        },
        // b4
        {
          say: 'Third, branching. A branch is a separate line of changes that starts from the main version. You make and test your change on the branch, while main, what\'s running in production, stays untouched.',
          cues: { branching4: 'branching', branch4: 'branch', starts4: 'starts', test4: 'test', main4: 'main#2', untouched4: 'untouched' },
        },
        // b5
        {
          say: 'When it\'s ready, you open a merge request, also called a pull request. A teammate reviews the diff, automated tests run, and only then is the branch merged into main.',
          cues: { merge5: 'merge', reviews5: 'reviews', tests5: 'tests', merged5: 'merged' },
          sfx: [['pop', 'merged5']],
        },
      ],
    },
    {
      id: 'conflict',
      title: 'A VLAN at North',
      page: 'source-control',
      visual: { kind: 'anim', name: 'git-conflict', enter: 'match' },
      beats: [
        // b0
        {
          say: 'Let\'s add a VLAN at North the proper way. You pull the latest version from the central server, then create a branch called add north imaging VLAN.',
          cues: { vlan0: 'vlan', pull0: 'pull', branch0: 'branch' },
        },
        // b1
        {
          say: 'You edit North\'s variables file to add VLAN forty, named Imaging, and commit with a message: add imaging VLAN forty at North, for the new X-ray room.',
          cues: { edit1: 'edit', forty1: 'forty', commit1: 'commit', message1: 'message', room1: 'room' },
        },
        // b2
        {
          say: 'You push the branch and open a merge request. Dana reviews the diff: three lines added, nothing removed.',
          cues: { push2: 'push', request2: 'request', dana2: 'dana', three2: 'three' },
        },
        // b3
        {
          say: 'But an hour earlier, Sam, another tech on the team, merged a branch that also added VLAN forty, but named it X-ray. When you merge, Git sees that you both changed the same line, in different ways.',
          cues: { earlier3: 'earlier', sam3: 'sam', merged3: 'merged', named3: 'named', merge3: 'merge', same3: 'same' },
        },
        // b4
        {
          say: 'It doesn\'t guess, and it doesn\'t silently overwrite either. It reports a merge conflict, shows both versions side by side, and a person decides. That\'s the fourth feature: conflict identification.',
          cues: { guess4: 'guess', overwrite4: 'overwrite', conflict4: 'conflict', decides4: 'decides', identification4: 'identification' },
        },
        // b5
        {
          say: 'You and Sam agree on Imaging, fix the line, and the merge completes. The automation runs the playbook against North, and the history now shows who added VLAN forty, when, why, and who approved it.',
          cues: { agree5: 'agree', fix5: 'fix', completes5: 'completes', runs5: 'runs', history5: 'history', who5: 'who', when5: 'when', why5: 'why', approved5: 'approved' },
          sfx: [['pop', 'completes5']],
        },
        // b6
        {
          say: 'And if two people change different parts of a file, Git combines them by itself. A conflict appears only when the same lines, or lines right next to each other, change in different ways.',
          cues: { different6: 'different', itself6: 'itself', same6: 'same', next6: 'next' },
        },
        // b7
        {
          say: 'Picture a shared document with version history and suggested edits. The history is version control. The shared folder is the central repository. A suggestion waiting for approval is a branch with a merge request. Two people rewriting the same sentence is a conflict.',
          cues: { document7: 'document', hist7: 'history', folder7: 'folder', suggestion7: 'suggestion', mr7: 'merge', two7: 'two', sentence7: 'sentence' },
        },
        // b8
        {
          say: 'Where it breaks: a shared document merges everyone\'s typing live. Git branches are separate copies, combined only when someone merges them, and conflicts appear only at that moment.',
          cues: { breaks8: 'breaks', live8: 'live', separate8: 'separate', merges8: 'merges#2', conflicts8: 'conflicts', moment8: 'moment' },
        },
        // b9
        {
          say: 'You\'ll practice these habits by hand in Lab twenty-five, after next class: one central store for every router\'s configuration, versions kept side by side, and a change log that reads like a commit message.',
          cues: { twentyfive9: 'twentyfive', store9: 'store', versions9: 'versions', log9: 'log' },
        },
        // b10 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam, source control\'s four features are version control, the central repository, branching, and conflict identification.' },
      ],
    },
    {
      id: 'old-wan',
      title: 'The old branch WAN',
      page: 'sd-wan',
      visual: { kind: 'anim', name: 'wan-hairpin' },
      beats: [
        // b0
        {
          say: 'We\'re a little past halfway through today\'s class, and that\'s a good place to take a breath. So far, software has been running the devices. Now it runs the links between sites.',
          cues: { halfway0: 'halfway', breath0: 'breath', devices0: 'devices', links0: 'links' },
          sfx: [['pop', 'halfway0']],
        },
        // b1
        {
          say: 'Here\'s the old way. Companies linked branches to headquarters with MPLS circuits, multiprotocol label switching: the carrier carries your traffic across its own private network, kept apart from the internet. Performance is guaranteed, and the monthly bill matches.',
          cues: { old1: 'old', mpls1: 'mpls', multiprotocol1: 'multiprotocol', carrier1: 'carrier', private1: 'private', internet1: 'internet', guaranteed1: 'guaranteed', bill1: 'bill' },
        },
        // b2
        {
          say: 'The design was usually hub and spoke, from chapter one point six. Every branch connected to the data center at HQ, and all branch traffic went there first, even internet traffic, which passed through HQ\'s firewall on the way out.',
          cues: { hub2: 'hub', branch2: 'branch', data2: 'data', first2: 'first', inet2: 'internet', firewall2: 'firewall' },
        },
        // b3
        {
          say: 'That worked while every application lived at HQ. Now most live in the cloud: email, the practice-management system, video calls. So a branch\'s cloud traffic goes to HQ, then out to the internet.',
          cues: { worked3: 'worked', cloud3: 'cloud', email3: 'email', practicemanagement3: 'practicemanagement', video3: 'video', hq3: 'hq#2', inet3: 'internet' },
        },
        // b4
        {
          say: 'It\'s the hairpin idea from chapter one point six, on a bigger scale, and it has a name: backhauling. It costs extra delay, and expensive MPLS bandwidth spent on traffic that never needed to go there.',
          cues: { hairpin4: 'hairpin', name4: 'name', backhaul4: 'backhauling', delay4: 'delay', expensive4: 'expensive', never4: 'never' },
        },
        // b5
        {
          say: 'Meanwhile, ordinary business broadband and 5G have become fast and cheap, but they come with no guarantees. So how do you use cheap links and still keep the calls clear?',
          cues: { broadband5: 'broadband', '5g5': '5g', cheap5: 'cheap', guarantees5: 'guarantees', calls5: 'calls' },
        },
      ],
    },
    {
      id: 'sd-wan',
      title: 'SD-WAN',
      page: 'sd-wan',
      visual: { kind: 'anim', name: 'sd-wan-overlay', enter: 'match' },
      beats: [
        // b0
        {
          say: 'SD-WAN, software-defined wide area networking, applies SDN\'s ideas to the links between sites. Each site gets an SD-WAN edge device.',
          cues: { sdwan0: 'sdwan', wide0: 'wide', ideas0: 'ideas', edge0: 'edge' },
          sfx: [['pop', 'edge0']],
        },
        // b1
        {
          say: 'The edges build encrypted tunnels to each other, IPsec from chapter one point four, over whatever links each site has. Together the tunnels form an overlay: a virtual network running on top of the real links.',
          cues: { tunnels1: 'tunnels', ipsec1: 'ipsec', whatever1: 'whatever', together1: 'together', overlay1: 'overlay', real1: 'real' },
          sfx: [['whoosh', 'tunnels1']],
        },
        // b2
        {
          say: 'A central orchestrator, usually a cloud dashboard, holds the policies and the configuration for every edge. The exam lists four features. They\'re the same shared list as SDN\'s, so two will sound familiar. Let\'s take them one at a time.',
          cues: { central2: 'central', orchestrator2: 'orchestrator', policies2: 'policies', four2: 'four', shared2: 'shared', time2: 'time' },
        },
        // b3
        {
          say: 'Transport agnostic. The overlay doesn\'t care what the links underneath are: MPLS, cable broadband, fiber, 4G or 5G, or satellite all work, and an edge can use several at once. Careful: transport here means the WAN link, not TCP and UDP. Agnostic means it doesn\'t depend on any one kind.',
          cues: { agnostic3: 'agnostic', mpls3: 'mpls', cable3: 'cable', fiber3: 'fiber', '5g3': '5g', satellite3: 'satellite', several3: 'several', careful3: 'careful', tcp3: 'tcp', depend3: 'depend' },
        },
        // b4
        {
          say: 'Application aware. The edge recognizes which application each flow belongs to, and keeps measuring every path\'s latency, jitter, which is how much the delay varies, and packet loss, the QoS terms from chapter one point two. Policies then say which application gets which path.',
          cues: { aware4: 'aware', recognizes4: 'recognizes', latency4: 'latency', jitter4: 'jitter', varies4: 'varies', loss4: 'loss', pol4: 'policies' },
        },
        // b5
        {
          say: 'Zero-touch provisioning. A new edge is shipped to the site, someone with no network training plugs it in, and it contacts the vendor\'s cloud, proves its identity with its serial number and a built-in certificate, finds its orchestrator, and downloads its configuration. No engineer travels.',
          cues: { zerotouch5: 'zerotouch', shipped5: 'shipped', plugs5: 'plugs', contacts5: 'contacts', identity5: 'identity', orch5: 'orchestrator', downloads5: 'downloads', travels5: 'travels' },
        },
        // b6
        {
          say: 'And central policy management, the same feature as in SDN: policies are defined once in the orchestrator, like voice gets the best path everywhere, and pushed to every edge. So three hundred sites follow the same rules, and a change takes minutes.',
          cues: { central6: 'central', sdn6: 'sdn', once6: 'once', pushed6: 'pushed', hundred6: 'hundred', minutes6: 'minutes' },
          sfx: [['whoosh', 'pushed6']],
        },
        // b7
        {
          say: 'Here\'s how I remember the four: any link, knows the app, plugs itself in, one rulebook.',
          cues: { remember7: 'remember', link7: 'link', app7: 'app', plug7: 'plugs', rulebook7: 'rulebook' },
          sfx: [['pop', 'link7'], ['pop', 'app7'], ['pop', 'plug7'], ['pop', 'rulebook7']],
        },
      ],
    },
    {
      id: 'tuesday',
      title: 'Tuesday at North',
      page: 'sd-wan',
      visual: { kind: 'anim', name: 'sd-wan-tuesday' },
      beats: [
        // b0
        {
          say: 'Now Brightwater on SD-WAN. Each clinic, HQ, North and South, gets an edge with two links: cable broadband, and a 5G backup. The orchestrator holds three policies.',
          cues: { brightwater0: 'brightwater', edge0: 'edge', broadband0: 'broadband', '5g0': '5g', three0: 'three' },
        },
        // b1
        {
          say: 'Phone calls take the path with the lowest jitter, and move if jitter goes over thirty milliseconds or loss goes over one percent. X-ray uploads take either link, cheapest first. And the practice-management cloud app goes straight out to the internet at each clinic, which is called local breakout, or direct internet access.',
          cues: { phone1: 'phone', lowest1: 'lowest', thirty1: 'thirty', percent1: 'percent', xray1: 'xray', cheapest1: 'cheapest', practicemanagement1: 'practicemanagement', straight1: 'straight', breakout1: 'breakout', direct1: 'direct' },
        },
        // b2
        {
          say: 'Tuesday, ten o\'clock. North\'s broadband starts losing four percent of its packets. The edge\'s measurements show it within seconds.',
          cues: { tuesday2: 'tuesday', four2: 'four', measurements2: 'measurements', seconds2: 'seconds' },
          sfx: [['buzz', 'four2']],
        },
        // b3 (spoken guess, answered in b4)
        {
          say: 'Your turn. Policy says calls move when loss goes over one percent. Which traffic moves to the 5G link: the calls, the X-ray uploads, or both?',
          cues: { turn3: 'turn', policy3: 'policy', pct3: 'percent', fiveg3: '5g', calls3: 'calls#2', uploads3: 'uploads', both3: 'both' },
          predict: { id: 'which-moves', q: 'North’s broadband is losing 4% of its packets. Which traffic moves to 5G?', options: ['The calls', 'The X-ray uploads', 'Both'], answer: 0, reveal: 'Only the calls: the uploads use TCP, which resends what was lost.' },
        },
        // b4
        {
          say: 'Only the calls. Moving everything is tempting, but it isn\'t needed. The calls move to 5G automatically, and staff notice nothing. The X-ray uploads stay on broadband: TCP resends the lost pieces, so the upload still finishes, just slower. A live call can\'t wait for resends, so it moves. If you checked each policy row against the problem, that\'s the right method, and it\'s application aware in action.',
          cues: { c4: 'calls', move4: 'move', nothing4: 'nothing', up4: 'uploads', resends4: 'resends', slower4: 'slower', live4: 'live', mv4: 'moves', row: 'row' },
          sfx: [['chime', 'row']],
        },
        // b5
        {
          say: 'Ten forty: the provider fixes the cable line, the measurements recover, and the calls move back.',
          cues: { forty5: 'forty', fixes5: 'fixes', recover5: 'recover', back5: 'back' },
        },
        // b6
        {
          say: 'Next month, a fourth clinic opens. The edge is shipped, the receptionist plugs it in, and zero-touch provisioning brings it online with the same three policies.',
          cues: { fourth6: 'fourth', shipped6: 'shipped', plugs6: 'plugs', zerotouch6: 'zerotouch', same6: 'same' },
          sfx: [['whoosh', 'zerotouch6']],
        },
        // b7
        {
          say: 'And that\'s the answer to the old hairpin. Cloud traffic leaves each clinic directly, which is local breakout, chosen by the edge because it\'s application aware. Cheap links carry the load, and the orchestrator keeps every site on one set of rules.',
          cues: { hairpin7: 'hairpin', directly7: 'directly', breakout7: 'breakout', aware7: 'aware', cheap7: 'cheap', orch7: 'orchestrator', rules7: 'rules' },
        },
        // b8
        {
          say: 'On the exam, listen for the phrase. Use broadband, LTE, which is 4G, and MPLS together: transport agnostic. Voice on the link with the lowest jitter: application aware. Cloud apps straight out at the branch: local breakout, also application aware. Plugged in and configures itself: zero-touch. One place for every site\'s rules: central policy.',
          cues: { lte8: 'lte', ag8: 'agnostic', voice8: 'voice', aw8: 'aware', cloud8: 'cloud', breakout8: 'breakout', configures8: 'configures', zt8: 'zerotouch', place8: 'place', cp8: 'policy' },
        },
      ],
    },
    {
      id: 'zero-trust',
      title: 'Zero trust',
      page: 'zero-trust',
      visual: { kind: 'anim', name: 'zero-trust' },
      beats: [
        // b0
        {
          say: 'So far, software runs the devices and the links. The last two stops are about who gets to use them: security. The old model was a castle and a moat: a strong firewall at the edge, and everything inside treated as trusted. Being on the clinic LAN was, in effect, a pass to everything on it.',
          cues: { devices0: 'devices', links0: 'links', who0: 'who', security0: 'security', castle0: 'castle', moat0: 'moat', firewall0: 'firewall', inside0: 'inside', lan0: 'lan', pass0: 'pass' },
        },
        // b1
        {
          say: 'That model has three weak spots today. The inside isn\'t one place anymore: staff work from home, apps run in the cloud, and laptops move between networks.',
          cues: { three1: 'three', one1: 'one', home1: 'home', cloud1: 'cloud', laptops1: 'laptops' },
        },
        // b2
        {
          say: 'Attackers get inside: one phishing email or one stolen password puts them on the trusted side, and from there they move east-west, machine to machine inside the network, to everything else. And insiders make mistakes, and a trusted network gives a mistake a wide reach.',
          cues: { attackers2: 'attackers', phishing2: 'phishing', password2: 'password', trusted2: 'trusted', eastwest2: 'eastwest', mistakes2: 'mistakes', reach2: 'reach' },
        },
        // b3
        {
          say: 'Zero trust architecture removes automatic trust based on where you are on the network. Never trust, always verify. Every request to every resource is checked against policy, whether it comes from the internet or from the desk next to the server.',
          cues: { removes3: 'removes', never3: 'never', request3: 'request', policy3: 'policy', internet3: 'internet', desk3: 'desk' },
        },
        // b4
        {
          say: 'It isn\'t a single product. It\'s a design approach, and the US standards body, NIST, publishes a reference for it. It\'s built from three ideas on the exam\'s list.',
          cues: { product4: 'product', design4: 'design', nist4: 'nist', three4: 'three' },
        },
        // b5
        {
          say: 'First, policy-based authentication. Authentication proves who, or what, is asking. In zero trust, a policy decides how much proof is needed, from the context of each request: who the user is, usually with multifactor authentication, the device\'s health, the location, the time, and how risky the request looks.',
          cues: { policybased5: 'policybased', proves5: 'proves', pol5: 'policy', proof5: 'proof', context5: 'context', user5: 'user', multifactor5: 'multifactor', health5: 'health', location5: 'location', time5: 'time', risky5: 'risky' },
        },
        // b6
        {
          say: 'So a managed laptop in the clinic might need a password and a phone prompt, and an unknown tablet from another country might be refused outright.',
          cues: { managed6: 'managed', prompt6: 'prompt', unknown6: 'unknown', refused6: 'refused' },
        },
        // b7
        {
          say: 'Second, authorization. Authentication asks, who are you? Authorization asks, what are you allowed to do? Zero trust decides it per resource and per request, and it keeps checking during the session.',
          cues: { authorization7: 'authorization', authn: 'authentication', allowed7: 'allowed', resource7: 'resource', session7: 'session' },
        },
        // b8
        {
          say: 'Two parts do the work. The policy decision point is the policy engine that decides yes or no. The policy enforcement point is a gateway, a proxy, or an agent, a small program on the device. It sits in the path and actually allows or blocks the connection.',
          cues: { decision8: 'decision', yes8: 'yes', enforcement8: 'enforcement', gateway8: 'gateway', program8: 'program', path8: 'path', blocks8: 'blocks' },
        },
        // b9
        {
          say: 'Third, least privilege access. Each user and device gets only the access its job needs, for only as long as it needs it: specific applications rather than whole networks, and admin rights for a change window, rather than for good.',
          cues: { least9: 'least', only9: 'only', long9: 'long', applications9: 'applications', admin9: 'admin', good9: 'good' },
        },
        // b10 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: authentication proves who you are, and authorization decides what you may do. The decision point decides, and the enforcement point allows or blocks.' },
      ],
    },
    {
      id: 'patel',
      title: 'Dr. Patel, from home',
      page: 'zero-trust',
      visual: { kind: 'anim', name: 'zt-patel' },
      beats: [
        // b0
        {
          say: 'Let\'s watch it work. Dr. Patel opens the Records app from home. Her laptop\'s request goes to a policy enforcement point, not straight to the Records server.',
          cues: { work0: 'work', patel0: 'patel', records0: 'records', enforcement0: 'enforcement', straight0: 'straight' },
        },
        // b1
        {
          say: 'The decision point checks her identity: her password, plus a push prompt on her phone. Then the device: company-managed, disk encrypted, patched this week. Then the context: her usual city, at normal working hours. All three together are policy-based authentication.',
          cues: { identity1: 'identity', device1: 'device', managed: 'companymanaged', encrypted1: 'encrypted', patched1: 'patched', context1: 'context', all1: 'all', policybased1: 'policybased' },
        },
        // b2
        {
          say: 'Policy says vets may use the Records app. So she\'s authorized for that one application, and nothing else: not the routers, not the file shares, not the rest of the network. That\'s least privilege.',
          cues: { vets2: 'vets', authorized2: 'authorized', nothing2: 'nothing', routers2: 'routers', shares2: 'shares', least2: 'least' },
          sfx: [['pop', 'least2']],
        },
        // b3
        {
          say: 'An hour later, her laptop\'s antivirus reports a problem. The device no longer meets policy, so the decision point says no, and the enforcement point ends the session until it\'s fixed. She was checked at sign-in, and she keeps being checked.',
          cues: { hour3: 'hour', antivirus3: 'antivirus', policy3: 'policy', decision3: 'decision', ends3: 'ends', fixed3: 'fixed', keeps3: 'keeps' },
        },
        // b4
        {
          say: 'Compare a traditional VPN. Once connected, her laptop would be on the clinic network, able to reach anything the firewall allowed, for as long as the VPN stayed up. That\'s the difference between a VPN and zero trust network access, or ZTNA: zero trust for remote access, one app at a time.',
          cues: { vpn4: 'vpn', network4: 'network', anything4: 'anything', long4: 'long', difference4: 'difference', access4: 'access', ztna4: 'ztna', app4: 'app' },
        },
        // b5
        {
          say: 'Inside the network, zero trust shows up as microsegmentation, from chapter one point six: rules between individual servers, so a compromised server can\'t reach its neighbors just because they share a subnet.',
          cues: { microsegmentation5: 'microsegmentation', rules5: 'rules', compromised5: 'compromised', neighbors5: 'neighbors', subnet5: 'subnet' },
        },
        // b6
        {
          say: 'Here\'s a picture to keep. A house key opens the front door, and then every room is open to you. A hotel key card is issued only after the front desk checks your ID, opens only your room, stops working at checkout, and is checked by every door you try.',
          cues: { house6: 'house', room6: 'room', hotel6: 'hotel', id6: 'id', only6: 'only#2', checkout6: 'checkout', door6: 'door#2' },
        },
        // b7
        {
          say: 'Front desk checking your ID: policy-based authentication. Room four twelve: authorization. Only your room, only until checkout: least privilege. The lock on each door is the enforcement point, and the hotel\'s key system is the decision point. And the house key? That\'s the old castle and moat.',
          cues: { id7: 'id', twelve7: 'twelve', checkout7: 'checkout', lock7: 'lock', system7: 'system', castle7: 'castle' },
        },
        // b8
        {
          say: 'Where it breaks: a hotel checks you once, at the desk. Zero trust keeps checking all through the session, and can take access away mid-stay, just as it did with Dr. Patel\'s laptop.',
          cues: { breaks8: 'breaks', once8: 'once', keeps8: 'keeps', midstay8: 'midstay', laptop8: 'laptop' },
        },
      ],
    },
    {
      id: 'sase',
      title: 'SASE and SSE',
      page: 'sase-sse',
      visual: { kind: 'anim', name: 'sase-pops' },
      beats: [
        // b0
        {
          say: 'One more problem. Security used to sit in one place: the firewall, web filter and VPN concentrator at headquarters. Now a vet might work from a farm on 5G, using cloud apps that never touch HQ. Sending that traffic back through HQ just to be checked adds delay, and a security stack in one building doesn\'t follow anyone.',
          cues: { place0: 'place', firewall0: 'firewall', filter0: 'filter', vpn0: 'vpn', farm0: 'farm', '5g0': '5g', cloud0: 'cloud', back0: 'back', delay0: 'delay', follow0: 'follow' },
        },
        // b1
        {
          say: 'SASE, pronounced sassy, moves security out to the cloud, close to wherever users are. A SASE provider runs points of presence, called PoPs: data centers in many cities. Users and sites connect to the nearest PoP, which applies the organization\'s policy, then sends the traffic on.',
          cues: { sase1: 'sase', security1: 'security', wherever1: 'wherever', points1: 'points', cities1: 'cities', users2: 'users#2', nearest1: 'nearest', policy1: 'policy', on1: 'on' },
          sfx: [['pop', 'points1']],
        },
        // b2
        {
          say: 'SASE is two halves in one cloud service: SD-WAN networking, from a few scenes ago, plus a set of cloud security services. Its full name is Secure Access Service Edge, but the exam objective spells it Secure Access Secure Edge. Recognize both.',
          cues: { halves2: 'halves', sdwan2: 'sdwan', sec2: 'security', svc: 'service#2', spells2: 'spells', both2: 'both' },
        },
        // b3
        {
          say: 'SSE, Security Service Edge, is that security half on its own, without SD-WAN. A company that already has an SD-WAN it likes can add SSE from a different provider. So, SASE equals SD-WAN plus SSE.',
          cues: { sse3: 'sse', without3: 'without', likes3: 'likes', provider3: 'provider', equals3: 'equals' },
        },
        // b4
        {
          say: 'Inside SSE are usually four services. A secure web gateway, or SWG, filters web traffic: it blocks malicious and banned sites, and scans downloads. So a phishing link in an email is blocked before the page loads.',
          cues: { four4: 'four', gateway4: 'gateway', blocks4: 'blocks', scans4: 'scans', phishing4: 'phishing', loads4: 'loads' },
          sfx: [['pop', 'gateway4']],
        },
        // b5
        {
          say: 'A cloud access security broker, or CASB, sees and controls how cloud apps are used, especially data going into them. Uploading patient records to a personal file-sharing account is blocked.',
          cues: { broker5: 'broker', casb5: 'casb', controls5: 'controls', data5: 'data', uploading5: 'uploading', blocked5: 'blocked' },
        },
        // b6
        {
          say: 'Zero trust network access gives access to specific applications after checking identity, device and context. It\'s zero trust for remote access, replacing broad VPN access. A vet at home reaches the Records app, and nothing else.',
          cues: { network6: 'network', specific6: 'specific', identity6: 'identity', vpn6: 'vpn', home6: 'home', else6: 'else' },
        },
        // b7
        {
          say: 'And firewall as a service, or FWaaS, is a firewall run by the provider in its PoPs, so a branch\'s non-web traffic is filtered without a firewall box at the branch.',
          cues: { fw7: 'firewall', prov7: 'provider', pops7: 'pops', branchs7: 'branchs', box7: 'box' },
        },
        // b8
        {
          say: 'To remember the four: the web, cloud apps, your own private apps, and everything else. Gateway, broker, zero trust access, firewall.',
          cues: { web8: 'web', cloud8: 'cloud', private8: 'private', everything8: 'everything', gw8: 'gateway', br8: 'broker', zero8: 'zero', fw8: 'firewall' },
        },
      ],
    },
    {
      id: 'one-policy',
      title: 'One policy, everywhere',
      page: 'sase-sse',
      visual: { kind: 'anim', name: 'sase-everywhere' },
      beats: [
        // b0
        {
          say: 'Follow one request. A vet\'s laptop opens a cloud app. The provider\'s agent on the laptop sends the request through an encrypted tunnel to the nearest PoP.',
          cues: { request0: 'request', app0: 'app', agent0: 'agent', tunnel0: 'tunnel', nearest0: 'nearest' },
          sfx: [['whoosh', 'tunnel0']],
        },
        // b1
        {
          say: 'At the PoP, the secure web gateway checks the destination and scans the content, the broker checks what\'s being uploaded, and if the app is a private one, zero trust access checks identity and device.',
          cues: { gateway1: 'gateway', destination1: 'destination', scans1: 'scans', broker1: 'broker', uploaded1: 'uploaded', private1: 'private' },
        },
        // b2
        {
          say: 'If policy allows it, the PoP forwards the request to the app. The reply comes back the same way, and it\'s scanned too.',
          cues: { allows2: 'allows', forwards2: 'forwards', reply2: 'reply', scanned2: 'scanned' },
        },
        // b3
        {
          say: 'Now Brightwater. At the clinics, each SD-WAN edge sends internet and cloud traffic to the nearest PoP instead of to HQ. On the road, a vet\'s laptop connects to a PoP fifteen milliseconds away, instead of sixty to HQ. The same web filtering, the same broker rules, and zero trust access to Records all apply.',
          cues: { clinics3: 'clinics', near3: 'nearest', hq3: 'hq', road3: 'road', fifteen3: 'fifteen', sixty3: 'sixty', filtering3: 'filtering', br3: 'broker', records3: 'records' },
        },
        // b4
        {
          say: 'And when Dana blocks a risky file-sharing site, she does it once, in the SASE console. It takes effect for every clinic and every remote user at the same time.',
          cues: { dana4: 'dana', blocks4: 'blocks', once4: 'once', every4: 'every', remote4: 'remote', same4: 'same' },
          sfx: [['whoosh', 'every4']],
        },
        // b5
        {
          say: 'Why it matters: the same security wherever users are, better performance because there\'s no hairpin through HQ, and fewer boxes to buy and maintain at each site. The trade-off is depending on one provider for both connectivity and security.',
          cues: { security5: 'security', performance5: 'performance', boxes5: 'boxes', tradeoff5: 'tradeoff' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: SASE equals SD-WAN plus SSE. SSE is the security services alone: a secure web gateway, a CASB, zero trust network access, and usually firewall as a service.' },
      ],
    },
    {
      id: 'final',
      title: 'A modern Brightwater',
      visual: { kind: 'anim', name: 'final-1-8' },
      beats: [
        // b0
        {
          say: 'Let\'s go back to where we started: the infected laptop, and three clinics to search. Here\'s how a modern Brightwater handles it.',
          cues: { started0: 'started', laptop0: 'laptop', search0: 'search', modern0: 'modern' },
        },
        // b1
        {
          say: 'The controller quarantines it with one policy, wherever it plugs in, and the switches keep forwarding on their own data planes. Every change to the network is a file in the central repository, reviewed on a branch and applied by a playbook, and a nightly check catches any router that drifts.',
          cues: { quarantines1: 'quarantines', plugs1: 'plugs', forwarding1: 'forwarding', chg1: 'change', file1: 'file', branch1: 'branch', playbook1: 'playbook', nightly1: 'nightly', drifts1: 'drifts' },
        },
        // b2
        {
          say: 'The links between clinics are an SD-WAN, steered by application from one orchestrator. And every user, in a clinic or on the road, goes through a nearby PoP that checks every request: zero trust, delivered as SASE.',
          cues: { sdwan2: 'sdwan', application2: 'application', orchestrator2: 'orchestrator', user2: 'user', pop2: 'pop', request2: 'request', sase2: 'sase' },
        },
        // b3
        {
          say: 'Six ideas, one theme: decide once, centrally, and let software apply it everywhere, the same way, with a record of who changed what.',
          cues: { six3: 'six', once3: 'once', everywhere3: 'everywhere', record: 'record' },
          sfx: [['chime', 'record']],
        },
        // b4
        {
          say: 'Before we stop, the look-alikes that cost points. First, the network ones. SDN centralizes decisions; NFV runs functions as software. And SD-WAN is SDN\'s idea applied to the WAN.',
          cues: { lookalikes4: 'lookalikes', net4: 'network', sdn4: 'centralizes', nfv4: 'nfv', software4: 'software', sdwan4: 'sdwan', wan4: 'wan' },
        },
        // b5
        {
          say: 'Security next. Authentication is who you are; authorization is what you may do. ZTNA reaches one app; a VPN reaches the network. And SSE is SASE without the SD-WAN.',
          cues: { sec5: 'security', authn5: 'authentication', authorization5: 'authorization', ztna5: 'ztna', network5: 'network', ssew5: 'sse', sase5: 'sase', sse5: 'sdwan' },
        },
        // b6
        {
          say: 'And automation. Drift is a difference from the intended configuration; compliance is a test against a standard. A static inventory is kept by hand; a dynamic one is built at run time. If you can say these, you\'re ready for part two.',
          cues: { auto6: 'automation', drift6: 'drift', comp6: 'compliance', standard6: 'standard', static6: 'static', dyn6: 'dynamic', hand6: 'hand', time6: 'time', ready6: 'ready' },
        },
      ],
    },
    {
      id: 'next1',
      title: 'Part one, done',
      short: 'The map',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'part-map',
        ...CHAPTER_1_8_MAP,
        current: 0,
        doneCues: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'],
        moveCue: 'move',
        // Part 2's items in its teaching order (= the order spoken, reconciliation decision 3)
        nextItemCues: ['n1', 'n2', 'n3', 'n4'],
        brightenCues: { v6: 1, builds: 1 },
        // two short spoken-detail pills inside Part 2's card under its items on desktop, under the cards on phones (stillness: "stretch networks across data centers" and "its
        // prefixes and address types" each had ≥ 6 s with nothing moving), one at a time
        tags: [
          { text: 'whole frames · across data centers', cue: 'stretch1', out: 'v6', at: [706, 400], pAt: [270, 610] },
          { text: 'prefixes · address types', cue: 'types1', out: 'builds', at: [706, 400], pAt: [270, 610] },
        ],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map again. Today: the three planes, SDN, automation and configuration as code, SD-WAN, zero trust, and SASE and SSE. All done.',
          cues: { here: 'map', d1: 'planes', d2: 'sdn', d3: 'code', d4: 'sdwan', d5: 'trust', d6: 'sse', done: 'done' },
          sfx: [['chime', 'done']],
        },
        // b1
        {
          say: 'Next class: new wrappers and new addresses. VXLAN wraps whole frames to stretch networks across data centers. Then IPv6: how to read and shorten its addresses, its prefixes and address types, how a device builds its own address, and how IPv4 and IPv6 get along.',
          cues: { move: 'next', n1: 'vxlan', stretch1: 'stretch', v6: 'ipv6', n2: 'read', n3: 'prefixes', types1: 'types', builds: 'builds', n4: 'ipv4' },
        },
      ],
    },
    {
      id: 'homework1',
      title: 'Homework',
      visual: {
        kind: 'anim',
        name: 'class-plan',
        mode: 'homework',
        rowCues: ['p', 'next'],
        previewRows: true,
        // the pages row's text is pagesDesc alone (the time is its first part)
        pagesDesc: [['About 50 min', 'fifty'], ['4: next class', 'p4'], ['1–3: planes, SDN, SD-WAN', 'pa'], ['5–6: zero trust, SASE', 'pb'], ['7–8: IaC, Git', 'pc']],
        // the plan's rowPulse + b3 «IPv6» (the "Next class" row pulses)
        rowPulse: { tracer: 'p', v6h: 'next', ipv63: 'next', there: 'next' },
        // b3 «wrap»: the swap Glyph pops at the "Next class" row's right end (the plan's visual names the cue 'wrap'; its
        // SHOW line gives «wrap» with the chapter's default key, wrap3)
        rowGlyphs: { next: [['swap', 'wrap3']] },
        // 1.7's CC3: the practice checklist under the two rows (labPanel without a lab)
        labPanel: {
          title: 'Tonight: reading only',
          titleCue: 'read',
          outlineCue: 'read',
          items: [['Page 3: SD-WAN\'s four features', 'four'], ['Page 6: what\'s inside SSE', 'inside'], ['Page 7: the playbook line by line', 'line'], ['The check at the end of each page', 'check'], ['No Packet Tracer tonight', 'tracer']],
        },
        // round 1 (shared S2), drawn by teach.js's class-plan homework `afterRows`: the three labs as dashed rows under
        // the "Next class" row (35%, desktop 44 / phone 56 tall, sub "after class 2"), a chain arrow Lab 24 → Lab 25 on
        // «file», Lab 25 to full with its purpose typed on «twenty», and the labPanel moved under the last row. 
        // (the old labPanel note and the rowPulse entries `file` / `twenty` were dropped once it was drawn).
        afterRows: {
          rows: [
            { label: 'Lab 23: Two Stacks', sub: 'after class 2', cue: 'after' },
            { label: 'Lab 24: Across the IPv4 Sea', sub: 'after class 2', cue: 'after' },
            { label: 'Lab 25: The Golden Config', sub: 'after class 2', cue: 'after', raiseCue: 'twenty', desc: 'backups · versions · drift', descCue: 'twenty' },
          ],
          chain: { from: 1, to: 2, cue: 'file' },
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is reading only: pages one to three and five to eight, about fifty minutes. Page four waits for next class. Pages one to three are the planes, SDN and SD-WAN. Five to eight are zero trust, SASE, infrastructure as code, and source control.',
          cues: { p: 'reading', fifty: 'fifty', p4: 'waits', pa: 'sdwan', pb: 'sase', pc: 'control' },
        },
        // b1
        {
          say: 'While you read, say SD-WAN\'s four features out loud, list what\'s inside SSE, and read the playbook on page seven line by line. Then answer the check at the end of each page.',
          cues: { read: 'read', four: 'four', inside: 'inside', line: 'line', check: 'check' },
        },
        // b2
        {
          say: 'No Packet Tracer tonight. All three of this chapter\'s labs come after next class: two are IPv6 work, and the third continues in the file the second one saves. That last one, Lab twenty-five, is where you\'ll practice today\'s backups, drift and versions by hand.',
          cues: { tracer: 'tracer', after: 'after', v6h: 'ipv6', file: 'file', twenty: 'twentyfive' },
        },
        // b3
        {
          say: 'Next class, we wrap whole frames inside packets, and meet IPv6. I\'ll see you there.',
          cues: { next: 'next', wrap3: 'wrap', ipv63: 'ipv6', there: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_1_8
