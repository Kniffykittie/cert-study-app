// Narrated video lesson for chapter 1.4, PART 2 of 2: "Watching, tunnels, and who gets the packet" (chapter pages 7–13).
// Same version 2 template and the same source-of-truth rules as Part 1 (see the header of ch-1-4-lesson.js): every `say`
// is copied word for word from the approved plan, docs/video-plans/network-plus-1-4.md (APPROVED v3, 2026-12-11), and
// every cue from its SHOW / Phone / v2 lines. New animation components: src/components/guide/lessonAnims/np-1-4.js
// (shared drawings) plus np-1-4c.js (open2 … voice) and np-1-4d.js (gre … final2).
//
// Story: Dana's firewall policy went live; two tickets are waiting. (1) The new internet phones ring and connect, but
// nobody hears anything. (2) The VPN to the cloud says it's up, keys agreed, but nothing passes. Clue: "Dana's policy
// opened the door everyone knows about. Both services need a second door." Thread: how many doors does this service
// need? Payoffs: voice b4–b5 (RTP's high UDP ports; ticket one CLOSED), ipsec b5–b6 (ESP is protocol 50 with no port;
// ticket two CLOSED), final2 (both tickets + the "how many doors?" habit) and the closing map. Three spoken guesses,
// each answered aloud in the next beat (pauses stay off, so no `predict` objects): snmp b5 → b6, ipsec b5 → b6,
// secure-pairs b3 → b4.
//
// Scenes (16, 83 beats, 3,953 words): open2 (two-tickets) · title2 (title-icons) · map2 (part-map, current 1) · plan2
// (class-plan intro) · snmp (snmp-ward, exam pin) · syslog (syslog-sev) · directory (ldap-sql) · voice (sip-rtp) · gre
// (gre-wrap) · ipsec (ipsec-parts, exam pin) · traffic-types (cast-types) · secure-pairs (secure-pairs) · port-list
// (port-memory, exam pin) · final2 (two-tickets closing) · next2 (part-map closing) · homework2 (class-plan homework).
// Sound effects: the plan's chimes only (voice `closed`, ipsec `closed`, final2 `fixed`) plus next2's «done» chime from
// its SHOW line. Not recorded yet: no audio module and no marks file.

import { CHAPTER_1_4_MAP, LAB_DESC_1_4 } from './ch-1-4-lesson'

// the two tickets of the cold open; final2 shows both CLOSED with their two doors filled in
const TICKETS = [
  { number: 1, title: 'Phones ring, no sound' },
  { number: 2, title: 'VPN up, nothing passes' },
]

const LESSON_1_4B = {
  id: 'np-1-4b',
  version: 2,
  title: 'Ports and Protocols, Part 2: Watching, Tunnels, and Who Gets the Packet',
  partTitle: 'Watching, tunnels, and who gets the packet',
  blurb: 'SNMP polls and traps, syslog and its severities, LDAP, LDAPS and SQL Server, SIP and RTP for voice calls, GRE and the IPsec pieces IKE, AH and ESP, unicast, broadcast, multicast and anycast, the secure pairs, and the whole port list in one place, as Dana closes two tickets that each needed a second door.',
  minutes: 25,
  readyCheck: [
    {
      q: 'A switch reports a failed fan without being asked. What is that message called, and where does it go?',
      options: {
        A: 'A poll, to the agent on UDP 161',
        B: 'A trap, to the manager on UDP 162',
        C: 'A trap, to the manager on UDP 161',
        D: 'A poll, to the manager on UDP 162',
      },
      answer: 'B',
      explain: {
        A: 'A poll is the manager asking. Here the device speaks up on its own.',
        B: 'Right. The agent starts it on its own and sends it to the manager on UDP 162: the bedside alarm.',
        C: '161 is where the agent listens for polls. Traps go to the manager on the next one up, 162.',
        D: 'Nobody asked, so it isn\'t a poll. It\'s a trap.',
      },
      rewatch: 'snmp',
    },
    {
      q: 'A firewall allows UDP 500 and UDP 4500 for a VPN. The IPsec handshake works, but no data flows. What is missing?',
      options: {
        A: 'TCP 443',
        B: 'IP protocol 50 (ESP)',
        C: 'IP protocol 47 (GRE)',
        D: 'UDP 162',
      },
      answer: 'B',
      explain: {
        A: '443 is HTTPS. IPsec\'s data doesn\'t use it.',
        B: 'Right. The data travels as ESP, IP protocol 50, with no port at all, so no port rule matches it. Allow the protocol itself.',
        C: 'GRE carries tunnels but encrypts nothing. This VPN\'s protected data is ESP.',
        D: '162 is where SNMP traps go.',
      },
      rewatch: 'ipsec',
    },
    {
      q: 'Calls on the new internet phones ring and connect, but nobody hears anything. What is the most likely cause?',
      options: {
        A: 'SIP on port 5060 is blocked',
        B: 'The RTP voice stream\'s high UDP ports are blocked',
        C: 'DNS is down',
        D: 'The phones need SIP over TLS on 5061',
      },
      answer: 'B',
      explain: {
        A: 'The phones ring and connect, so SIP\'s signaling is getting through.',
        B: 'Right. SIP sets the call up, but the voices travel in a separate RTP stream on high UDP ports, and a rule for 5060 alone doesn\'t cover them.',
        C: 'The calls connect, so the phones found everything they needed.',
        D: '5061 would only protect the signaling, and the signaling already works.',
      },
      rewatch: 'voice',
    },
    {
      q: 'Which traffic type does IPv6 not have at all?',
      options: {
        A: 'Unicast',
        B: 'Multicast',
        C: 'Anycast',
        D: 'Broadcast',
      },
      answer: 'D',
      explain: {
        A: 'Ordinary one-to-one traffic is unicast in IPv6 too.',
        B: 'IPv6 uses multicast for the jobs broadcast did in IPv4.',
        C: 'IPv6 supports anycast as well.',
        D: 'Right. IPv6 has no broadcast at all. It uses multicast for those jobs instead.',
      },
      rewatch: 'traffic-types',
    },
    {
      q: 'Which secure replacement keeps the same port numbers as the protocol it replaces?',
      options: {
        A: 'SSH, replacing Telnet',
        B: 'LDAPS, replacing LDAP',
        C: 'SNMP version 3, replacing versions 1 and 2c',
        D: 'HTTPS, replacing HTTP',
      },
      answer: 'C',
      explain: {
        A: 'SSH moves from 23 to 22.',
        B: 'LDAPS moves from 389 to 636.',
        C: 'Right. SNMP version 3 still uses 161 and 162. The security is in the version, not the port.',
        D: 'HTTPS moves from 80 to 443.',
      },
      rewatch: 'secure-pairs',
    },
  ],
  scenes: [
    {
      id: 'open2',
      title: 'Two tickets',
      noIntro: true,
      // the plan lists "voice / tunnels" (one ticket each); ticket one is solved first, so the scene links to voice
      page: 'voice',
      visual: {
        kind: 'anim',
        name: 'two-tickets',
        mode: 'open',
        desk: { policy: 'Firewall policy v1', live: 'LIVE' },
        tickets: TICKETS,
        callTimer: '00:12',
        tunnel: { badge: 'UP', keys: 'keys agreed', chip: 'booking DB → Records' },
        doors: { first: 'door 1 ✓', second: 'door 2 ?', noNumber: '#?' },
      },
      beats: [
        // b0
        {
          say: 'Welcome back. Dana\'s firewall policy went live last night, and this morning two tickets are waiting. Ticket one: the clinic\'s new internet phones ring, and the call connects, but nobody can hear anything. Not a word, in either direction.',
          cues: { welcome: 'welcome', live: 'live', t2: 'two', t1: 'one', phones: 'phones', connects: 'connects', nobody: 'nobody', direction: 'direction' },
        },
        // b1
        {
          say: 'Ticket two: the tunnel to the cloud. The VPN says it\'s up: the two ends found each other and agreed on keys. But the booking database still can\'t reach the records server. Nothing passes through the tunnel at all.',
          cues: { tunnel: 'tunnel', up: 'up', keys: 'keys', booking: 'booking', nothing: 'nothing', all: 'all' },
        },
        // b2
        {
          say: 'Here\'s a clue. In both cases, Dana\'s policy opened the door everyone knows about. But both services need a second door, and one of those doors doesn\'t even have a number. By the end of this class, you\'ll know which ones, and you\'ll fix both tickets.',
          cues: { clue: 'clue', door: 'door', second: 'second', which: 'which', fix: 'fix', number: 'number' },
        },
      ],
    },
    {
      id: 'title2',
      title: 'Watching, Tunnels, and Who Gets the Packet',
      short: 'Watching and tunnels',
      noIntro: true,
      visual: { kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 1.4 · Part 2', title: 'Watching, Tunnels, and Who Gets the Packet', sub: 'Monitoring, directories, voice, tunnels, traffic types, and the secure version of everything.', icons: ['eye', 'lock', 'queue', 'globe', 'server', 'door'], pill: 'Part 2 of 2', pillCue: 'part' },
      beats: [
        // b0
        {
          say: 'This is chapter one point four, part two.',
          cues: { almost: 'two', part: 'part' },
        },
      ],
    },
    {
      id: 'map2',
      title: 'The chapter map',
      short: 'The map',
      visual: {
        kind: 'anim',
        name: 'part-map',
        ...CHAPTER_1_4_MAP,
        current: 1,
        previewCue: 'preview',
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7'],
        // component change 3: part 1's card draws a ✓ and ticks its items; the ✓ pops on «behind»
        doneParts: true,
        doneCue: 'behind',
        // recap chips inside part 1's card (desktop: below its ticked items; phone: replacing the compact card's line)
        recapChips: [['door = port', 'door'], ['request → server\'s port', 'request'], ['rules name that port', 'rules']],
      },
      beats: [
        // b0
        {
          say: 'Here\'s where we are. Part one is behind you. Last time: every service is a door with a number, a request goes to the server\'s port, and rules are written against that port. Today: watching the network with SNMP and syslog, directories and databases, voice calls, tunnels, the four traffic types, and finally the secure version of everything, with the whole port list in one place.',
          cues: { here: 'here\'s', behind: 'behind', preview: 'today', i1: 'snmp', i2: 'directories', i3: 'voice', i4: 'tunnels', i5: 'four', i6: 'secure', i7: 'list', door: 'door', request: 'request', rules: 'rules' },
        },
      ],
    },
    {
      id: 'plan2',
      title: 'Class plan',
      visual: {
        videoShort: { 2: 'Watching, tunnels, traffic types' },
        kind: 'anim',
        name: 'class-plan',
        mode: 'intro',
        rowCues: ['prev1', 'today', 'p', 'l12', 'l13', 'quiz'],
        // component change 2: Part 1's three rows collapse into one summary row that ticks on these cues
        doneSummary: { label: '✓ Part 1 · pages 1–6 · Lab 11', ticks: ['prev1', 'prev2', 'prev3'] },
        // per-row heights from the plan (desktop 310 ≤ 396, phone 404 ≤ 522); the component may derive these itself
        rowHeights: { d: [40, 54, 54, 54, 54, 54], p: [52, 64, 64, 80, 80, 64] },
        labSlots: { cue: 'labs' },
        lineCues: { l12: { desc: 'close', opens: 'telnet' }, l13: { opens: 'snmp' } },
        labDesc: LAB_DESC_1_4,
      },
      beats: [
        // b0
        {
          say: 'You\'ve done part one, its pages, and Lab eleven. This video is today\'s class. Then your homework: pages seven to thirteen, and two more labs.',
          cues: { prev1: 'one', prev2: 'pages', prev3: 'eleven', today: 'video', p: 'seven', labs: 'labs' },
        },
        // b1
        {
          say: 'Lab twelve, Doors Only Where Needed: you\'ll close every door the booking server doesn\'t need, and move R1 from Telnet to SSH. Lab thirteen, Keeping Watch: time, logs and SNMP for the clinic. Then the chapter quiz.',
          cues: { l12: 'twelve', close: 'close', telnet: 'telnet', l13: 'thirteen', snmp: 'snmp', quiz: 'quiz' },
        },
      ],
    },
    {
      id: 'snmp',
      title: 'Watching: SNMP 161 and 162',
      short: 'SNMP 161 and 162',
      page: 'monitoring',
      visual: {
        kind: 'anim',
        name: 'snmp-ward',
        manager: { name: 'Monitoring server', role: 'Manager (NMS)' },
        devices: ['Switch', 'R1', 'UPS'],
        upsSub: 'battery backup',
        printer: 'Printer',
        labels: { snmp: 'SNMP: how is each device doing?', syslog: 'Syslog: what happened?' },
        roles: ['agent', 'manager'],
        mib: { leaves: [['sysName = R1', 'name'], ['sysUpTime', 'uptime'], ['ifInOctets', 'counters'], ['temperature', 'temperature']], oid: '1.3.6.1.2.1.1.5', owner: 'in R1’s agent' },
        poll: { lane: 'polling', get: 'GET ifInOctets.1', value: '88,214,331', agent: 'UDP 161 · agent listens', set: 'SET ifAlias' },
        ward: { mib: '= the MIB', polling: '= polling, UDP 161', round: 'next round: 4:00', breaks: 'Where it breaks', silent: 'silent = warning' },
        fan: { clock: '3:00 a.m.', chip: 'UDP ?' },
        trap: { arrow: 'TRAP: fan failed → UDP 162', word: 'trap', own: 'on its own' },
        summary: ['Polls → agent · UDP 161', 'Traps → manager · UDP 162'],
        security: { community: 'community: public', user: 'user: nms 🔒', scrambled: '▒▒▒▒▒▒▒▒', refused: 'no user → refused', defaults: ['public = read', 'private = read + write'], v3: ['user', 'auth · encryption'], pill: 'Security = version, not port' },
        lab: { lab: 13, text: 'Keeping Watch', result: 'sysName = R1', port: 'UDP 161' },
      },
      beats: [
        // b0
        {
          say: 'A network you can\'t see is a network you can\'t fix. Two protocols let one central system watch everything. SNMP reports how each device is doing. Syslog collects what each device says happened. SNMP first.',
          cues: { see: 'see', fix: 'fix', central: 'central', everything: 'everything', snmp: 'snmp', syslog: 'syslog', first: 'first' },
        },
        // b1
        {
          say: 'The Simple Network Management Protocol has two roles. An agent runs on each managed device: a switch, a router, a printer, even a battery backup. A manager, also called the network monitoring system, or NMS, collects from all of them.',
          cues: { roles: 'roles', agent: 'agent', switch: 'switch', router: 'router', printer: 'printer', battery: 'battery', manager: 'manager', collects: 'collects' },
        },
        // b2
        {
          say: 'Each agent keeps what it can report in a MIB, a management information base. It\'s a tree of values, like the device\'s name, its uptime, each interface\'s traffic counters, and its temperature. Each value has a numeric ID, called an OID.',
          cues: { mib: 'mib', tree: 'tree', name: 'name', uptime: 'uptime', counters: 'counters', temperature: 'temperature', oid: 'oid' },
        },
        // b3
        {
          say: 'SNMP\'s two ports match its two directions. Polling: the manager asks an agent, get me interface one\'s traffic counter, and the agent answers. The agent listens on UDP one sixty-one. The manager can also set a value, like an interface\'s description.',
          cues: { directions: 'directions', polling: 'polling', asks: 'asks', answers: 'answers', sixtyone: 'sixty-one', set: 'set' },
        },
        // b4
        {
          say: 'Think of a vet hospital\'s overnight ward. A nurse walks the ward every hour and checks each patient\'s chart. That\'s polling, on one sixty-one. But if a patient suddenly gets worse, an alarm goes off right away, without waiting for the next round. Where the picture breaks: the nurse can see the patient. The manager only knows what agents report, so a device that goes silent is itself a warning.',
          cues: { ward: 'ward', nurse: 'nurse', chart: 'chart', poll4: 'polling', worse: 'worse', alarm: 'alarm', round: 'round', breaks: 'breaks', mgr4: 'manager', silent: 'silent' },
        },
        // b5 (spoken guess G1, answered in b6)
        {
          say: 'So here\'s the question. A fan fails inside a switch at three in the morning. Who starts that message, and which port does it go to?',
          cues: { fan: 'fan', three: 'three', starts: 'starts', port: 'port' },
        },
        // b6
        {
          say: 'The agent starts it, on its own, and sends it to the manager on UDP one sixty-two. That\'s called a trap: the bedside alarm. If you thought, the nurse isn\'t coming for an hour, so the device has to speak up, you\'ve got the idea. Polls go to the agent on one sixty-one. Traps go to the manager on one sixty-two.',
          cues: { ag6: 'agent', own: 'own', sixtytwo: 'sixty-two', trap: 'trap', al6: 'alarm', nu6: 'nurse', speak: 'speak', idea: 'idea', polls: 'polls', traps: 'traps' },
        },
        // b7
        {
          say: 'Now security. SNMP versions one and two-c protect access with a community string: one shared word, like a password, sent in plain text with every message. Lots of devices shipped with the defaults, public and private, and attackers still try those first. SNMP version three adds real usernames, authentication and encryption. And notice: version three still uses one sixty-one and one sixty-two. The security is in the version, not the port.',
          cues: { security: 'security', community: 'community', plain: 'plain', defaults: 'defaults', attackers: 'attackers', v3: 'three', usernames: 'usernames', encryption: 'encryption', notice: 'notice', still: 'still#2', ver7: 'version#3' },
        },
        // b8
        {
          say: 'In Lab thirteen, you\'ll play the manager yourself with Packet Tracer\'s MIB Browser, and read R1\'s name over one sixty-one.',
          cues: { thirteen: 'thirteen', mgr8: 'manager', nm8: 'name', l161: 'sixty-one' },
        },
        // b9 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: the agent is polled on UDP one sixty-one, and it sends traps to the manager on UDP one sixty-two. SNMP version three adds security on the same ports.' },
      ],
    },
    {
      id: 'syslog',
      title: 'Syslog 514 and its severities',
      short: 'Syslog 514',
      page: 'monitoring',
      visual: {
        kind: 'anim',
        name: 'syslog-sev',
        devices: ['Switch', 'R1', 'Firewall'],
        server: { name: 'Syslog server', door: 'UDP 514' },
        bubbles: ['interface down', 'admin logged in', 'packet blocked'],
        // the 0–7 ladder; each row's name types on its cue, and its mnemonic word at the row's right end
        severities: [
          { n: 0, name: 'Emergency', sub: 'device unusable', cue: 'emergency', word: 'Every', wordCue: 'm0' },
          { n: 1, name: 'Alert', cue: 'r1', word: 'Awesome', wordCue: 'awesome' },
          { n: 2, name: 'Critical', cue: 'r2', word: 'Cisco', wordCue: 'cisco' },
          { n: 3, name: 'Error', cue: 'r3', word: 'Engineer', wordCue: 'engineer' },
          { n: 4, name: 'Warning', cue: 'r4', word: 'Will', wordCue: 'will' },
          { n: 5, name: 'Notification', cue: 'r5', word: 'Need', wordCue: 'need' },
          { n: 6, name: 'Informational', cue: 'r6', word: 'Ice', wordCue: 'ice' },
          { n: 7, name: 'Debugging', sub: 'only when asked', cue: 'debugging', word: 'Daily', wordCue: 'daily' },
        ],
        serious: 'more serious ↑',
        message: '%LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down',
        phoneMessage: ['%LINK-3-UPDOWN:', 'Interface GigabitEthernet0/1,', 'changed state to down'],
        brackets: [['LINK', 'facility', 'LINK = facility'], ['3', 'severity 3 = error', '3 = severity: error'], ['UPDOWN', 'event name', 'UPDOWN = event name']],
        tints: { wake: 'page someone', later: 'read later' },
        failure: { clock: '2:14 a.m.', trap: ':162', syslog: ':514', stamp: '02:14:07', strips: ['Switch', 'Firewall', 'AP (read later)'] },
        captions: ['the state now', 'what happened, when'],
        ms: 'same clock',
        lab: { text: 'Lab 13 · syslog to Records', chip: '%…-5-…' },
      },
      beats: [
        // b0
        {
          say: 'Now syslog. Devices constantly say things: an interface went down, someone logged in, a rule blocked a packet. On many devices, those messages sit in a small memory buffer that\'s wiped on restart. Syslog sends each one across the network to a central syslog server, traditionally on UDP five fourteen, where they\'re stored and searched in one place.',
          cues: { syslog: 'syslog', interface: 'interface', logged: 'logged', blocked: 'blocked', buffer: 'buffer', wiped: 'wiped', central: 'central', fourteen: 'fourteen', stored: 'stored', searched: 'searched' },
        },
        // b1
        {
          say: 'Every message carries a severity, from zero to seven, and lower numbers are more serious. Zero is emergency: the device is unusable. Seven is debugging: detailed troubleshooting output that nobody reads unless they asked for it.',
          cues: { severity: 'severity', seven: 'seven', lower: 'lower', emergency: 'emergency', unusable: 'unusable', debugging: 'debugging', asked: 'asked' },
        },
        // b2
        {
          say: 'In order: emergency, alert, critical, error, warning, notification, informational, debugging. And here\'s a sentence to hang them on: Every Awesome Cisco Engineer Will Need Ice cream Daily.',
          cues: { r0: 'emergency', r7: 'debugging', r1: 'alert', r2: 'critical', r3: 'error', r4: 'warning', r5: 'notification', r6: 'informational', sentence: 'sentence', m0: 'every', awesome: 'awesome', cisco: 'cisco', engineer: 'engineer', will: 'will', need: 'need', ice: 'ice', daily: 'daily' },
        },
        // b3
        {
          say: 'Cisco devices print the severity inside each message. Look at this one, about an interface going down. The first word, LINK, is the facility: the part of the device reporting. The number, three, is the severity: error. UPDOWN is a short name for the event. Lower numbers wake people up at night. Higher numbers are for reading later.',
          cues: { print: 'print', look: 'look', down: 'down', link: 'link', three: 'three', updown: 'updown', wake: 'wake', later: 'later' },
        },
        // b4
        {
          say: 'Now both protocols on one failure. At two fourteen in the morning, the cable to the exam-room access point fails. With SNMP, the switch sends a trap to one sixty-two: the dashboard turns that port red, and Dana\'s phone buzzes. With syslog, the switch sends, interface changed state to down, to five fourteen, stamped two fourteen and seven seconds.',
          cues: { both: 'both', morning: 'morning', examroom: 'exam-room', fails: 'fails', trap: 'trap', red: 'red', buzzes: 'buzzes', sl4: 'syslog', stamped: 'stamped', now: 'now' },
        },
        // b5
        {
          say: 'And because every device gets its time from NTP, that stamp lines up exactly with the firewall\'s log and the access point\'s. SNMP answered, what\'s the state of the network? Syslog answered, what happened, and when? Most networks use both. In Lab thirteen, you\'ll send R1\'s messages to Records and read their severity numbers.',
          cues: { ntp: 'ntp', lines: 'lines', millisecond: 'exactly', state: 'state', happened: 'happened', bt5: 'both', thirteen: 'thirteen', sev5: 'severity' },
        },
      ],
    },
    {
      id: 'directory',
      title: 'Directories and databases',
      short: 'LDAP and SQL',
      page: 'directory-db',
      visual: {
        kind: 'anim',
        name: 'ldap-sql',
        directory: { label: 'Active Directory', doors: [{ id: 'ldap', port: 389, tr: 'TCP', name: 'LDAP' }, { id: 'ldaps', port: 636, tr: 'TCP', name: 'LDAPS' }] },
        // group chips pop on «group» (the first two) and the printer chip on «printer»
        groups: ['Nurses', 'Front desk', 'Printer'],
        questions: ['exists?', 'password?', 'member of Nurses?'],
        pattern: { title: 'plain → protected', rows: ['HTTP 80 → HTTPS 443', 'LDAP 389 → LDAPS 636'] },
        app: { name: 'Practice-management app', chip: 'groups?', reply: 'valid · Nurses', pill: 'Apps: LDAPS 636, never LDAP 389' },
        db: { label: 'SQL Server', door: 'TCP 1433', tag: 'Network+ list', other: ['PostgreSQL', '1.3 booking DB', 'TCP 5432'] },
        rule: { lines: ['Allow TCP 1433', 'from the app server → DB'], only: 'only this one', subnet: 'private subnet (1.3)' },
      },
      beats: [
        // b0
        {
          say: 'In any organization of real size, user accounts don\'t live on each computer. They live in one central directory: every user, group, computer and printer, and who belongs to what. The best known is Microsoft\'s Active Directory.',
          cues: { accounts: 'accounts', each: 'each', directory: 'directory', group: 'group', printer: 'printer', belongs: 'belongs', active: 'active' },
        },
        // b1
        {
          say: 'LDAP, the Lightweight Directory Access Protocol, is how you ask a directory questions. Does this user exist? Is this her password? Is she in the nurses group? It uses TCP three eighty-nine, and plain LDAP isn\'t encrypted.',
          cues: { ldap: 'ldap', ask: 'ask', exist: 'exist', password: 'password', nurses: 'nurses', eightynine: 'eighty-nine', encrypted: 'encrypted' },
        },
        // b2
        {
          say: 'LDAPS fixes that by wrapping the whole conversation in TLS, on TCP six thirty-six. It\'s the same pattern as HTTP and HTTPS: identical questions and answers, and a protected version on a different port.',
          cues: { ldaps: 'ldaps', tls: 'tls', thirtysix: 'thirty-six', pattern: 'pattern', https: 'https', port: 'port' },
        },
        // b3
        {
          say: 'Brightwater\'s new practice-management app lets staff sign in with their normal clinic account. A nurse types her password into the app. The app asks the directory, on six thirty-six, to check it and to list her groups. The answer: valid, member of Nurses. Dana\'s rule: applications use LDAPS, never plain LDAP.',
          cues: { practicemanagement: 'practice-management', nurse: 'nurse', types: 'types', asks: 'asks', groups: 'groups', valid: 'valid', rule: 'rule' },
        },
        // b4
        {
          say: 'Now databases. Behind almost every business app sits a database server. The one on the Network Plus list is Microsoft SQL Server, on TCP fourteen thirty-three. Other products use other ports: the booking database in chapter one point three used five four three two.',
          cues: { databases: 'databases', business: 'business', list: 'list', sql: 'sql', thirtythree: 'thirty-three', other: 'other', booking: 'booking', p5432: 'five' },
        },
        // b5
        {
          say: 'And here\'s the networking rule for databases: users never connect to them directly. The application server does, and only the application server should be allowed to. So the rule reads: allow TCP fourteen thirty-three from the app server to the database, and nothing from the internet. That\'s exactly how chapter one point three kept the booking database in a private subnet.',
          cues: { users: 'users', application: 'application', only: 'only', allowed: 'allowed', rule5: 'rule#2', allow: 'allow', app: 'app', internet: 'internet', private: 'private' },
        },
      ],
    },
    {
      id: 'voice',
      title: 'Voice: SIP 5060 and 5061',
      short: 'Voice: SIP',
      page: 'voice',
      visual: {
        kind: 'anim',
        name: 'sip-rtp',
        ticket: TICKETS[0],
        phones: { tag: 'VoIP' },
        lanes: [
          { job: 'Job 1', label: 'Signaling', name: 'SIP', chips: [['Dialing', 'dialing'], ['ringing', 'ringing'], ['answering', 'answering'], ['hang up', 'hang']] },
          { job: 'Job 2', label: 'Media', name: 'RTP', tags: ['UDP', 'high ports, agreed in setup'] },
        ],
        doors: [{ port: '5060', tr: 'TCP/UDP', name: 'SIP' }, { port: '5061', tr: 'TCP', name: 'SIP + TLS' }],
        pill: { desktop: 'Same protocol, second port = TLS', phone: '2nd port = TLS' },
        whom: 'who calls whom',
        srtp: 'SRTP: a separate setting',
        restaurant: { host: '= SIP', meal: '= RTP' },
        // b4: the EdgeStrip with the phone provider in the internet slot and the clinic's phones in the clinic slot
        edge: { provider: 'Phone provider', sip: '5060', rtp: 'high UDP ports', rules: ['Allow UDP 5060 (SIP)', 'Allow the RTP port range'], badge: 'SIP-aware' },
        closed: ['door 1: SIP 5060 ✓', 'door 2: RTP ✓'],
        qos: 'QoS (1.2)',
      },
      beats: [
        // b0
        {
          say: 'Now it\'s time for ticket one. Brightwater\'s new phones are VoIP phones, voice over IP: they plug into the same network as the computers. And a phone call over a network is really two separate jobs, done by two different protocols.',
          cues: { time: 'time', ticket: 'ticket', voip: 'voip', network: 'network', call0: 'call', jobs: 'jobs', protocols: 'protocols' },
        },
        // b1
        {
          say: 'Job one is signaling: setting the call up, and ending it. Dialing, ringing, answering, hold, transfer, hang up. That\'s SIP, the Session Initiation Protocol. Job two is media: the voices themselves. Once the call is set up, the sound travels in a separate stream called RTP, the Real-time Transport Protocol, over UDP, on high port numbers the two ends agree on during setup.',
          cues: { signaling: 'signaling', dialing: 'dialing', ringing: 'ringing', answering: 'answering', hang: 'hang', sip: 'sip', media: 'media', voices: 'voices', stream: 'stream', rtp: 'rtp', udp: 'udp', high: 'high' },
        },
        // b2
        {
          say: 'SIP has two ports on the list. Fifty sixty is SIP without encryption, over UDP or TCP. Fifty sixty-one is SIP inside TLS. That\'s the familiar pattern again: the same protocol, and a second port for the protected version. But notice, fifty sixty-one only protects the signaling: who\'s calling whom. Encrypting the voices is a separate setting, called secure RTP.',
          cues: { ports: 'ports', sixty: 'sixty', sixtyone: 'sixty-one', pattern: 'pattern', protected: 'protected', notice: 'notice', sig2: 'signaling', whom: 'whom', vc2: 'voices' },
        },
        // b3
        {
          say: 'Picture a restaurant. SIP is the host: greets you, finds your table, and later shows you out. RTP is the meal, which arrives separately once you\'re seated. A host who does a perfect job doesn\'t mean the food arrives. Which is exactly ticket one.',
          cues: { restaurant: 'restaurant', host: 'host', table: 'table', meal: 'meal', perfect: 'perfect', food: 'food', tk3: 'ticket' },
        },
        // b4
        {
          say: 'The phones ring and connect, so SIP on fifty sixty is getting through Dana\'s firewall. The silence means the RTP stream isn\'t. It uses different, high UDP ports, and a rule written for fifty sixty alone doesn\'t cover them. The fix: allow the RTP port range the phone system uses, or use a firewall that understands SIP and opens those ports for each call.',
          cues: { ring: 'ring', silence: 'silence', high4: 'high', alone: 'alone', fix: 'fix', range: 'range', understands: 'understands', call: 'call', phones: 'phones' },
        },
        // b5
        {
          say: 'Ticket one, closed. Remember the clue: Dana opened the door everyone knows about, and the call needed a second door. And because voice hates delay, these phones\' packets are also marked for priority with QoS, from chapter one point two.',
          cues: { closed: 'closed', clue: 'clue', second: 'second', delay: 'delay', qos: 'qos' },
          sfx: [['chime', 'closed']],
        },
      ],
    },
    {
      id: 'gre',
      title: 'Protocols with no ports: GRE',
      short: 'GRE',
      page: 'tunnels',
      visual: {
        kind: 'anim',
        name: 'gre-wrap',
        ticket: TICKETS[1],
        tube: { tag: '1.2' },
        chips: { gre: 'GRE', ipsec: 'IPsec', icmp: 'ICMP: protocol 1' },
        tags: { noPorts: 'no ports', mostly: 'mostly no ports', exception: '1 exception', ike: ': IKE · coming up', simplest: 'simplest tunnel', noEnc: 'no encryption' },
        // PacketBar blocks [label, kind] (plan "Shared drawings": hdr | data | enc | new)
        packet: { original: [['IP', 'hdr'], ['TCP', 'hdr'], ['data', 'data']], gre: ['GRE', 'new'], outer: ['IP', 'new'], outerNote: 'to: far end', protocol: '47' },
        why: { chip: 'routes: to a group', design: 'common design', carries: 'GRE: carries', protects: 'IPsec: protects' },
        pptp: { chip: 'PPTP (TCP 1723 + GRE) · page 10', tag: 'obsolete' },
      },
      beats: [
        // b0
        {
          say: 'Now ticket two, the tunnel. In chapter one point two, you learned what a tunnel is: a whole packet wrapped inside another packet, so it can cross a network that wouldn\'t carry it otherwise. Two IP types on the list exist to build tunnels: GRE, and the IPsec family. And like ICMP, most of them have no port numbers. The one exception, IKE, is coming up.',
          cues: { ticket: 'ticket', tun0: 'tunnel', learned: 'learned', wrapped: 'wrapped', inside0: 'packet#2', network: 'network', types: 'types', gre: 'gre', ipsec: 'ipsec', icmp: 'icmp', port: 'port', exception: 'exception', ike0: 'ike' },
        },
        // b1
        {
          say: 'GRE, Generic Routing Encapsulation, is the simplest tunnel there is. It takes a packet, adds a small GRE header, and puts the result inside a new IP packet addressed to the far end. The outer header\'s protocol field says forty-seven. And that\'s all. GRE doesn\'t encrypt anything: anyone who strips off the outer header can read the original packet.',
          cues: { takes: 'takes', adds: 'adds', new: 'new', fortyseven: 'forty-seven', encrypt: 'encrypt', strips: 'strips', read: 'read', gre1: 'gre', simplest: 'simplest' },
        },
        // b2
        {
          say: 'So why use it? Because a basic IPsec tunnel, like Lab ten\'s, only carries ordinary one-to-one traffic between the two sites. But routers share their routes by sending one message to a whole group of routers at once. That\'s called multicast, one of the four traffic types coming up later today, and a basic IPsec tunnel can\'t carry it. GRE can carry those. The common design is GRE inside IPsec: GRE does the carrying, and IPsec does the protecting.',
          cues: { why: 'why', basic: 'basic', ordinary: 'ordinary', sites: 'sites', routes: 'routes', group: 'group', multicast: 'multicast', cant: 'carry', carry: 'carry#2', design: 'design', inside: 'inside', carrying: 'carrying', protecting: 'protecting' },
        },
        // b3
        {
          say: 'And one old tunnel to recognize: PPTP. It used GRE to carry its data, and its encryption is broken. If PPTP shows up in an answer, it\'s almost always the wrong one.',
          cues: { pptp: 'pptp', gre3: 'gre', broken: 'broken', wrong: 'wrong' },
        },
      ],
    },
    {
      id: 'ipsec',
      title: 'IPsec: IKE, AH, ESP',
      page: 'tunnels',
      visual: {
        kind: 'anim',
        name: 'ipsec-parts',
        ticket: TICKETS[1],
        // the EdgeStrip (phone column shifted down for this scene, plan: CloudGW y 240 … R1 590)
        strip: { r1: 'R1 · 203.0.113.1', cloud: 'CloudGW · 203.0.113.6', phoneShiftY: 120 },
        lab10: { tag: 'Lab 10', uses: 'uses ESP ✓', terminal: 'crypto isakmp …' },
        cards: [
          { title: 'IKE · Internet Key Exchange', port: 'UDP 500' },
          { title: 'AH · Authentication Header', port: 'protocol 51' },
          { title: 'ESP · Encapsulating Security Payload', port: 'protocol 50' },
        ],
        foldStrip: 'IKE · AH · ESP',
        noPorts: 'no ports',
        summary: ['AH: authenticates', 'ESP: authenticates + encrypts'],
        pill: 'Confidentiality → ESP',
        modes: {
          tag: 'how much?',
          tunnel: { title: 'Tunnel mode', inner: ['IP', 'TCP', 'data'], outer: 'IP' },
          transport: { title: 'Transport mode', inner: ['TCP', 'data'], stays: 'IP' },
        },
        // RuleRows (moved to np-1-3.js, component change 6)
        rules: {
          title: 'Dana\'s edge policy',
          rows: [
            { seq: '10', action: 'Allow', what: 'UDP 500', cue: 'r10' },
            { seq: '20', action: 'Allow', what: 'UDP 4500', cue: 'fortyfive', tag: 'later' },
            { seq: '*', action: 'Deny', what: 'everything else' },
          ],
          fix: { seq: '15', action: 'Allow', what: 'protocol 50 (ESP)', cue: 'fix' },
          unused: 'unused',
          retitle: 'IPsec through a firewall',
          final: [['UDP 500 · IKE', 'r1'], ['UDP 4500 · NAT traversal', 'r2'], ['Protocol 50 · ESP', 'r3']],
        },
        chain: 'data = ESP → no port',
        noNumber: '#?',
        // b7–b8 NAT close-up (horizontal mini PacketBars; phone labels ≤ 4 characters)
        nat: {
          step: 'step by step',
          chip: 'UDP 4500?',
          box: 'NAT (1.3)',
          boxPat: 'NAT / PAT (1.3)',
          swap: 'private → public',
          ah: ['IP', 'AH', 'data'],
          esp: ['IP', 'ESP', 'data'],
          integrity: 'integrity check = proof nothing changed',
          integrityPhone: ['integrity check =', 'proof nothing changed'],
          shares: 'one public address',
          ports: [':50211', ':50290', ':51544'],
          byPort: 'by port',
          noPort: 'no port',
          udp: 'UDP :4500',
          row: '4500 ↔ R1',
          traversal: 'NAT traversal',
          none: 'no NAT here',
        },
      },
      beats: [
        // b0
        {
          say: 'IPsec isn\'t one protocol. It\'s a framework of three, working together. If you did Lab ten, you built one. Let me show you the names and numbers behind those commands.',
          cues: { protocol: 'protocol', three: 'three', together: 'together', ten: 'ten', names: 'names', commands: 'commands' },
        },
        // b1
        {
          say: 'Piece one: IKE, the Internet Key Exchange. It\'s the handshake. The two VPN gateways talk on UDP five hundred. They prove who they are, with a shared key or certificates, and they agree on the keys that will protect the data.',
          cues: { ike: 'ike', handshake: 'handshake', five: 'five', prove: 'prove', certificates: 'certificates', agree: 'agree' },
        },
        // b2
        {
          say: 'Then the data flows, protected by one of two protocols, and neither one has ports. AH, the Authentication Header, is IP protocol fifty-one. It proves each packet came from the real peer and wasn\'t changed, like a tamper seal, but it doesn\'t hide anything: anyone can still read it. ESP, the Encapsulating Security Payload, is IP protocol fifty. It proves the same things, and it also encrypts the contents.',
          cues: { data: 'data', neither: 'neither', ah: 'ah', fiftyone: 'fifty-one', changed: 'changed', read: 'read', esp: 'esp', p50: 'fifty', encrypts: 'encrypts' },
        },
        // b3
        {
          say: 'So: AH authenticates. ESP authenticates and encrypts. That\'s why nearly every VPN today, including Lab ten\'s, uses ESP. If a question asks for confidentiality in IPsec, the answer is ESP.',
          cues: { ah3: 'ah', esp3: 'esp', ten3: 'ten\'s', confidentiality: 'confidentiality' },
        },
        // b4
        {
          say: 'And one more distinction you\'ll see on the exam: how much of the packet ESP protects. Tunnel mode and transport mode. In tunnel mode, the whole original packet, its IP header included, is protected and wrapped in a new outer header between two gateways. That\'s what site-to-site VPNs use, because the gateways protect traffic for the devices behind them. In transport mode, only the payload, the data after the header, is protected, and the original header stays where it is. That\'s for two hosts protecting their own conversation, or two routers protecting a GRE tunnel between them.',
          cues: { distinction: 'distinction', much: 'much', tunnel: 'tunnel', transport: 'transport', whole: 'whole', outer: 'outer', sitetosite: 'site-to-site', tp2: 'transport#2', payload: 'payload', after: 'after', stays: 'stays', hosts: 'hosts', routers4: 'routers', gre4: 'gre' },
        },
        // b5 (spoken guess G2, answered in b6)
        {
          say: 'We\'re past the halfway point of today. Time to close ticket two. Dana\'s policy opened the VPN ports: UDP five hundred, and UDP forty-five hundred, which I\'ll explain in a minute. The handshake works. No data. Before I say why: what\'s missing from that rule list?',
          cues: { halfway: 'halfway', ticket: 'ticket', policy: 'policy', r10: 'hundred', fortyfive: 'forty-five', explain: 'explain', works: 'works', data5: 'data', missing: 'missing' },
        },
        // b6
        {
          say: 'ESP. The data travels as IP protocol fifty, with no port at all, the door with no number, so no port rule matches it, and it falls through to the final deny. The fix is one line that names the protocol: allow ESP, protocol fifty. Ticket two, closed. And if you reasoned, the data is ESP, and ESP has no port, you just followed the chain the exam is testing.',
          cues: { esp6: 'esp', port: 'port', number: 'number', matches: 'matches', deny: 'deny', fix: 'fix', pr6: 'protocol#2', closed: 'closed', reasoned: 'reasoned', chain: 'chain' },
          sfx: [['chime', 'closed']],
        },
        // b7
        {
          say: 'Now the trickiest idea in the chapter, so stay with me, one step at a time. What\'s forty-five hundred for? It\'s about NAT, network address translation, from chapter one point three: a router swapping a private address for a public one. Remember AH\'s seal, its integrity check, the proof that nothing was changed? It covers the packet\'s IP addresses too. So when NAT rewrites an address, the seal breaks, and the packet is thrown away.',
          cues: { trickiest: 'trickiest', stay: 'stay', ff7: 'forty-five', nat: 'nat', swapping: 'swapping', seal: 'seal', integrity: 'integrity', outer7: 'addresses', rewrites: 'rewrites', breaks: 'breaks', thrown: 'thrown' },
        },
        // b8
        {
          say: 'ESP\'s seal leaves those addresses out, so the rewrite doesn\'t hurt it. But the most common kind of NAT, PAT, port address translation, shares one public address among many devices and keeps their conversations apart by port, and ESP has no port. So when IKE notices NAT in the path, both ends wrap each ESP packet in UDP, on forty-five hundred. Now it has ports NAT can track. That\'s called NAT traversal.',
          cues: { esp8: 'esp\'s', rewrite: 'rewrite', pat: 'pat', shares: 'shares', many: 'many', port8: 'port#2', none8: 'esp', wrap: 'wrap', ff8: 'forty-five', track: 'track', traversal: 'traversal' },
        },
        // b9
        {
          say: 'With no NAT between the two ends, like Dana\'s link, forty-five hundred isn\'t even used, which is why opening it changed nothing. The full list for an IPsec VPN through a firewall: UDP five hundred for IKE, UDP forty-five hundred in case of NAT, and protocol fifty for ESP.',
          cues: { nat9: 'nat', used: 'used', nothing: 'nothing', list: 'list', r1: 'five', r2: 'forty-five#2', r3: 'fifty' },
        },
        // b10 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: IKE is UDP five hundred, or forty-five hundred with NAT. ESP is protocol fifty and encrypts. AH is protocol fifty-one and only authenticates. GRE is forty-seven and encrypts nothing.' },
      ],
    },
    {
      id: 'traffic-types',
      title: 'Who gets the packet',
      page: 'traffic-types',
      visual: {
        kind: 'anim',
        name: 'cast-types',
        tabs: ['Unicast', 'Broadcast', 'Multicast', 'Anycast'],
        // the small-LAN sketch (shared with Part 1's dns-dhcp b5): LAN A = sender S + four PCs, a router, LAN B = three PCs
        lans: { a: 4, b: 3, sender: 'S' },
        chips: {
          cargo: 'HTTP',
          to: 'To: ?',
          normal: 'normal case',
          unicast: 'web · SSH · file',
          arp: 'ARP: who has .1?',
          discover: 'DHCP Discover',
          mac: 'FF-FF-FF-FF-FF-FF',
          everyone: '255.255.255.255',
          domain: 'broadcast domain (1.1)',
          ipv6: 'IPv6: no broadcast',
          ipv6Add: '→ uses multicast',
          group: 'group',
          joined: 'joined',
          ospf: 'OSPF updates → 224.0.0.5',
        },
        range: ['224.0.0.0', '239.255.255.255'],
        igmp: { join: 'IGMP join', snooping: 'IGMP snooping' },
        anycast: { addr: '1.1.1.1', callback: 'log line 3: → 1.1.1.1 :53', tag: 'public DNS server, anycast', resilience: 'speed + resilience', root: 'DNS root servers', cdn: 'CDNs (1.2)' },
        // b8 analogy table; b9 expands row 3 ("Where it breaks"), then rows 3 and 4 as look-alikes
        analogy: {
          rows: [
            { type: 'Unicast', pic: 'paging one person', cue: 'paging', add: 'Dr. Patel → exam room 3', addCue: 'patel' },
            { type: 'Broadcast', pic: 'the fire alarm', cue: 'alarm', add: 'stops at the walls = the router', addP: 'stops at walls = router', addCue: 'walls' },
            { type: 'Multicast', pic: 'a group text', cue: 'text', add: 'only those who joined', addCue: 'signed', more: 'every member gets a copy', moreCue: 'copy' },
            { type: 'Anycast', pic: 'one hotline number', cue: 'hotline', add: 'the nearest clinic answers', addCue: 'near8', more: 'only the nearest answers', moreCue: 'near9' },
          ],
          breaks: 'Where it breaks',
          lookAlike: 'look-alike',
        },
      },
      beats: [
        // b0
        {
          say: 'So far, this chapter has been about what a packet carries. The last item on the objective is about who it\'s for. Every packet\'s destination falls into one of four traffic types, and each one makes switches and routers behave differently.',
          cues: { carries: 'carries', who: 'who', destination: 'destination', four: 'four', switches: 'switches', routers: 'routers' },
        },
        // b1
        {
          say: 'Unicast and broadcast you met in part one, with DHCP, so the first two are a quick review. Unicast: one sender, one receiver. That\'s the normal case, and almost everything in this chapter: a web request, an SSH session, a file copy. Once a switch has learned where the receiver is, the frame goes out exactly one port.',
          cues: { part1: 'part', dhcp1: 'dhcp', unicast: 'unicast#2', one1: 'one#2', receiver: 'receiver', normal: 'normal', web: 'web', learned: 'learned', port: 'port' },
        },
        // b2
        {
          say: 'Broadcast: one sender, everyone on the local network: a switch floods it out of every port. A device uses it when it needs something but doesn\'t know who has it, like an ARP request, or a DHCP Discover. The broadcast MAC address is all Fs, and the IPv4 everyone address is all two fifty-fives.',
          cues: { broadcast: 'broadcast', everyone: 'everyone', floods: 'floods', needs: 'needs', arp: 'arp', discover: 'discover', mac: 'mac', fiftyfives: 'fifty-fives' },
        },
        // b3
        {
          say: 'Two facts I want you to know cold. Routers don\'t forward broadcasts: that\'s what ends a broadcast domain, from chapter one point one. And IPv6 has no broadcast at all. It uses multicast for those jobs instead.',
          cues: { rt3: 'routers', domain: 'domain', ipv6: 'ipv6', mc3: 'multicast' },
        },
        // b4
        {
          say: 'Multicast: one sender, a group that asked for it. The address names a group, not a device. Devices that want the traffic join, and everyone else ignores it. The sender sends each packet once, and the network copies it only where there are members. Think of a training video shown in every exam room at once, or routers sharing routes with each other.',
          cues: { multicast: 'multicast', group: 'group', device: 'device', join: 'join', ignores: 'ignores', once: 'once', copies: 'copies', training: 'training', rt4: 'routers' },
        },
        // b5
        {
          say: 'Multicast addresses have their own range: any IPv4 address whose first number is two twenty-four through two thirty-nine. Hosts tell their router which groups they want with a protocol called IGMP, which is just the join message, and switches that do IGMP snooping listen in on those joins, so they send each group only to the ports with members.',
          cues: { range: 'range', twentyfour: 'twenty-four', thirtynine: 'thirty-nine', igmp: 'igmp', join5: 'join', snooping: 'snooping', joins: 'joins', ports: 'ports' },
        },
        // b6
        {
          say: 'Anycast is the odd one: one address, many places, and the nearest one answers. Several servers around the world share the same IP address. Routers simply deliver each packet along the shortest path, so it reaches whichever copy is closest in routing terms. Remember line three of Dana\'s log? One dot one dot one dot one is exactly that: a public DNS server anyone can use, answering from hundreds of cities.',
          cues: { anycast: 'anycast', places: 'places', nearest: 'nearest', world: 'world', shortest: 'shortest', closest: 'closest', log: 'log', public: 'public', cities: 'cities' },
        },
        // b7
        {
          say: 'If one site fails, routing simply sends traffic to the next nearest, so anycast gives speed and resilience at once. The internet\'s DNS root servers, and many content delivery networks, work the same way.',
          cues: { fails: 'fails', next: 'next', resilience: 'resilience', root: 'root', content: 'content' },
        },
        // b8
        {
          say: 'One picture for all four, in a vet hospital. Unicast is paging one person: Dr. Patel to exam room three. Broadcast is the fire alarm: everyone in the building hears it, but it stops at the building\'s walls. Multicast is a group text to the on-call surgical team: only the people who signed up get it. Anycast is the national emergency vet hotline: one number, and you\'re connected to the nearest clinic.',
          cues: { picture: 'picture', hospital: 'hospital', paging: 'paging', patel: 'patel', alarm: 'alarm', every8: 'everyone', walls: 'walls', text: 'text', signed: 'signed', hotline: 'hotline', near8: 'nearest' },
        },
        // b9
        {
          say: 'Where that breaks: in a group text, the sender picks the recipients. In multicast, the receivers join on their own, and the sender doesn\'t even know who they are. And don\'t confuse multicast with anycast: in multicast, every member gets a copy; in anycast, only the nearest one answers.',
          cues: { breaks: 'breaks', picks: 'picks', join9: 'join', know: 'know', confuse: 'confuse', copy: 'copy', near9: 'nearest' },
        },
      ],
    },
    {
      id: 'secure-pairs',
      title: 'The secure version of everything',
      short: 'The secure pairs',
      page: 'secure-pairs',
      visual: {
        kind: 'anim',
        name: 'secure-pairs',
        table: {
          head: ['Plain text', 'Secure'],
          rows: [
            { plain: 'Telnet TCP 23', secure: 'SSH TCP 22', cue: 'telnet', rcue: 'rssh' },
            { plain: 'FTP TCP 20/21', secure: 'SFTP TCP 22', cue: 'ftp', rcue: 'rsftp', trap: true, trapCue: 'traps', ring: 'secure' },
            { plain: 'HTTP TCP 80', secure: 'HTTPS TCP 443', cue: 'http', rcue: 'rhttps' },
            { plain: 'LDAP TCP 389', secure: 'LDAPS TCP 636', cue: 'ldap', rcue: 'rldaps' },
            { plain: 'SIP UDP/TCP 5060', secure: 'SIP over TLS TCP 5061', cue: 'sip', rcue: 'rtls' },
            { plain: 'SMTP TCP 25', secure: 'SMTPS TCP 587', cue: 'smtp', rcue: 'r587', slotCue: 'mail', slotNote: 'from your own device', slotNoteCue: 'device', add: '+ login', addCue: 'login1', addSec: true },
            { plain: 'SMTP TCP 25, server ↔ server', secure: 'stays TCP 25', cue: 's2s', rcue: 'stays', trap: true, trapCue: 'replaced', amber: true, lockCue: 'encryption', add: 'STARTTLS optional', addCue: 'optional' },
            { plain: 'SNMPv1/v2c UDP 161/162', secure: 'SNMPv3 UDP 161/162', cue: 'keeps', trap: true, ring: 'both' },
            { plain: 'GRE (47)', secure: 'GRE inside ESP (50)', cue: 'gre', rcue: 'rgre' },
            { plain: 'TFTP UDP 69', secure: 'SFTP TCP 22', cue: 'tftp', rcue: 'rsftp3', add: '(when the device can log in)', addCue: 'log' },
          ],
          trap: 'trap',
        },
        audit: {
          lines: [['Switches: Telnet', 'SSH TCP 22 ✓'], ['SNMPv2c, community \'public\'', 'SNMPv3 ✓']],
          struck: 'Telnet on port 2323',
          pill: 'Security = protocol, not number',
        },
        // b5–b7: the booking server's six doors, the EdgeStrip's firewall in front of it, then the CloudGW morph
        building: {
          name: 'Booking server',
          addr: '10.20.1.10',
          yTop: 270,
          doors: [
            { id: 'http', port: 80, tr: 'TCP', name: 'HTTP' },
            { id: 'https', port: 443, tr: 'TCP', name: 'HTTPS' },
            { id: 'ftp', port: 21, tr: 'TCP', name: 'FTP', off: true },
            { id: 'tftp', port: 69, tr: 'UDP', name: 'TFTP', off: true },
            { id: 'dns', port: 53, tr: 'UDP', name: 'DNS', off: true },
            { id: 'ssh', port: 22, tr: 'TCP', name: 'SSH' },
          ],
        },
        closeTitle: 'Close the doors you don\'t need',
        noService: 'no service = no door',
        allow: {
          title: 'Booking server rules',
          rows: ['Customers · TCP 443 · anywhere', 'IT staff · TCP 22 · clinic only', 'Everyone else · nothing (implicit deny)'],
          redirect: '+ TCP 80 (redirect)',
          deny: '* deny everything else',
          crossed: [['Telnet', 't6'], ['FTP', 'f6'], ['SMB', 'smb'], ['Remote Desktop', 'remote']],
        },
        lab: {
          lab: 12,
          text: 'Doors Only Where Needed',
          customers: 'customers: 443 · 80',
          defaultLogin: 'default login!',
          layer1: 'layer 1: services off',
          router: 'CloudGW',
          routerSub: 'cloud\'s gateway router',
          acl: { name: 'PUBLIC-SUBNET:', lines: '443 · 80 · echo replies', header: 'allow / deny rules' },
          noFirewall: 'no firewall in the lab',
          layer2: 'layer 2: the ACL',
        },
      },
      beats: [
        // b0
        {
          say: 'You\'ve probably spotted the pattern running through this chapter: an old protocol that sends everything in plain text, and a newer one that does the same job securely. Exam questions love it, and so does every security audit. Let\'s line them all up.',
          cues: { pattern: 'pattern', old: 'old', newer: 'newer', securely: 'securely', exam: 'exam', audit: 'audit', line: 'line' },
        },
        // b1
        {
          say: 'Telnet, twenty-three, becomes SSH, twenty-two. FTP becomes SFTP, also twenty-two. HTTP, eighty, becomes HTTPS, four forty-three. LDAP, three eighty-nine, becomes LDAPS, six thirty-six. SIP, fifty sixty, becomes SIP over TLS, fifty sixty-one. And for mail your own device sends, SMTP on twenty-five is replaced by SMTPS on five eighty-seven, with a login. Server to server, twenty-five stays.',
          cues: { telnet: 'telnet', rssh: 'ssh', ftp: 'ftp', rsftp: 'sftp', http: 'http', rhttps: 'https', ldap: 'ldap', rldaps: 'ldaps', sip: 'sip', rtls: 'tls', mail: 'mail', device: 'device', smtp: 'smtp', r587: 'eighty-seven', login1: 'login', s2s: 'server', stays: 'stays' },
        },
        // b2
        {
          say: 'Three pairs break the new-port pattern, and they\'re the traps. SFTP shares SSH\'s twenty-two. SNMP version three keeps one sixty-one and one sixty-two. And SMTP on twenty-five isn\'t replaced between mail servers: they keep using it, and can switch on encryption on the same port, but it\'s optional.',
          cues: { traps: 'traps', shares: 'shares', keeps: 'keeps', replaced: 'replaced', encryption: 'encryption', optional: 'optional' },
        },
        // b3 (spoken guess G3, answered in b4)
        {
          say: 'Plus one from today\'s tunnels: GRE alone becomes GRE inside IPsec. And TFTP becomes SFTP, wherever the device is able to log in. Now a classic audit finding. The switches are managed with Telnet, and monitoring uses SNMP version two-c with the community string public. Which change fixes both?',
          cues: { gre: 'gre', rgre: 'inside', tftp: 'tftp', rsftp3: 'sftp', log: 'log', finding: 'finding', tel3: 'telnet', public: 'public', both: 'both' },
        },
        // b4
        {
          say: 'SSH and SNMP version three. Not new port numbers: moving Telnet to another port hides nothing, because the traffic is still plain text. Security comes from the protocol, never from the number. If you went straight to the pairs table, good: that\'s the habit that answers these fast.',
          cues: { ssh: 'ssh', three: 'three', port4: 'port#2', plain: 'plain', number: 'number', pairs: 'pairs', habit: 'habit' },
        },
        // b5
        {
          say: 'The other half of security is closing the doors you don\'t need. Every listening port is a door an attacker can knock on. Two habits. First, turn off services nobody uses: a service that isn\'t running has no open port at all. Second, in the firewall, allow only the ports that are needed, from only the sources that need them, and let the implicit deny drop the rest.',
          cues: { other: 'other', closing: 'closing', listening: 'listening', knock: 'knock', first: 'first', off: 'off', running: 'running', second: 'second', fw5: 'firewall', needed: 'needed', sources: 'sources', dn5: 'deny' },
        },
        // b6
        {
          say: 'Here\'s Dana\'s list for the booking server. Customers on the internet: TCP four forty-three, and eighty only to redirect them, from anywhere. The clinic\'s IT staff: TCP twenty-two, from the clinic\'s network only. Everyone else, for anything else: nothing. No Telnet, no FTP, no SMB, no Remote Desktop.',
          cues: { list: 'list', customers: 'customers', redirect: 'redirect', staff: 'staff', everyone: 'everyone', t6: 'telnet', f6: 'ftp', smb: 'smb', remote: 'remote' },
        },
        // b7
        {
          say: 'In Lab twelve, you\'ll build the customers\' part of this. You\'ll find that Packet Tracer\'s booking server answers FTP with a default login, and you\'ll switch off what isn\'t needed. Then you\'ll add an access list on CloudGW, the cloud\'s gateway router. An access list is the router\'s own set of allow and deny rules, and this one allows only the web ports. The lab has no separate firewall, so that access list plays its part. Then you\'ll switch FTP back on by mistake, and prove the access list still stops the login.',
          cues: { twelve: 'twelve', cust7: 'customers\'', packet: 'packet', default: 'default', switch: 'switch', access: 'access', cloudgw: 'cloudgw', gateway: 'gateway', rules: 'rules', web: 'web', separate: 'separate', plays: 'plays', mistake: 'mistake', stops: 'stops' },
        },
      ],
    },
    {
      id: 'port-list',
      title: 'The whole list in one place',
      short: 'The whole list',
      page: 'compare',
      visual: {
        kind: 'anim',
        name: 'port-memory',
        title: 'Port numbers (not to scale)',
        // desktop row 1 (11 slots) and row 2 (12 slots): [number, name (≤ 7 / ≤ 6 characters per line), transport, cue]
        rows: [
          [
            ['20', 'FTP data', 'TCP', 'g20'], ['21', 'FTP control', 'TCP', 'twentyone'], ['22', 'SSH', 'TCP', 'twentytwo'], ['23', 'Telnet', 'TCP', 'twentythree'],
            ['25', 'SMTP', 'TCP', 'twentyfive'], ['53', 'DNS', 'UDP/TCP', 'fiftythree'], ['67', 'DHCP', 'UDP', 'sixtyseven'], ['68', 'DHCP', 'UDP', 'sixtyeight'],
            ['69', 'TFTP', 'UDP', 'sixtynine'], ['80', 'HTTP', 'TCP', 'eighty'], ['123', 'NTP', 'UDP', 'ntp'],
          ],
          [
            ['161', 'SNMP', 'UDP', 's161'], ['162', 'SNMP', 'UDP', 's162'], ['389', 'LDAP', 'TCP', 'eightynine'], ['443', 'HTTPS', 'TCP', 'fortythree'],
            ['445', 'SMB', 'TCP', 'folder'], ['514', 'syslog', 'UDP', 'fourteen'], ['587', 'SMTPS', 'TCP', 'eightyseven'], ['636', 'LDAPS', 'TCP', 'thirtysix'],
            ['1433', 'SQL Server', 'TCP', 'sql'], ['3389', 'RDP', 'TCP', 'desktop'], ['5060', 'SIP', 'TCP/UDP', 'sip'], ['5061', 'SIP +TLS', 'TCP', 'sixtyone'],
          ],
        ],
        tags: { both: ['number → service', 'service → number'], servers: 'server ↔ server', pair: 'server / client', then: 'then', poll: 'poll', up: 'up', microsoft: 'Microsoft' },
        // b4 arcs (phone: rows); the 23 → 22 arc is amber
        arcs: [['389', '636', 'LDAP → LDAPS'], ['80', '443', 'HTTP → HTTPS'], ['5060', '5061', 'SIP → SIP + TLS'], ['23', '22', 'SSH sits one BELOW', 'amber']],
        shelf: { title: 'No ports · IP protocol numbers', items: [['ICMP 1', 'icmp'], ['GRE 47', 'fortyseven'], ['ESP 50', 'e50'], ['AH 51', 'fiftyone']], ike: 'IKE · UDP 500', ikeAdd: '/ 4500 with NAT' },
        // b7 look-alikes: [left, right, leftCue, rightCue, tiles lit on desktop (port numbers, or shelf items)]; phone = a card of rows
        lookAlikes: [
          ['SFTP: inside SSH', 'FTPS: FTP + TLS', 'sftp', 'ftps', ['22']],
          ['FTP: a login', 'TFTP: none', 'login', 'tftp', ['21', '69']],
          ['161: polls', '162: traps', 'polls', 'traps', ['161', '162']],
          ['67: server', '68: client', 'r4', 'r4b', ['67', '68']],
          ['25: server ↔ server', '587: your device', 'r5', 'r5b', ['25', '587']],
          ['AH: only authenticates', 'ESP: encrypts too', 'ah', 'esp', ['AH 51', 'ESP 50']],
        ],
      },
      beats: [
        // b0
        {
          say: 'Now the big review. I\'ll give you the whole list, with hooks to hang it on. On the exam, you\'ll go both ways: from a number to a service, and from a service to a number. Twenty entries cold is hard. Twenty entries in small groups is much easier.',
          cues: { list: 'list', hooks: 'hooks', both: 'both', svc: 'service#2', twenty: 'twenty', groups: 'groups' },
        },
        // b1
        {
          say: 'Group one counts up: twenty, twenty-one, twenty-two, twenty-three. FTP data, FTP control, SSH, Telnet. Then twenty-five is mail, between servers.',
          cues: { g20: 'twenty', twentyone: 'twenty-one', twentytwo: 'twenty-two', twentythree: 'twenty-three', ftp: 'ftp', ssh: 'ssh', telnet: 'telnet', twentyfive: 'twenty-five', servers: 'servers' },
        },
        // b2
        {
          say: 'Group two: fifty-three is DNS. Sixty-seven and sixty-eight are the DHCP pair, server then client. And sixty-nine, right after, is TFTP: the protocol a booting device often uses right after DHCP gives it an address.',
          cues: { fiftythree: 'fifty-three', sixtyseven: 'sixty-seven', sixtyeight: 'sixty-eight', sixtynine: 'sixty-nine', booting: 'booting' },
        },
        // b3
        {
          say: 'Eighty is the web, and one twenty-three is one, two, three, keep time. One sixty-one and one sixty-two: the manager asks on the first, and the agent raises the alarm on the next one up.',
          cues: { eighty: 'eighty', ntp: 'twenty-three', keep: 'keep', s161: 'sixty-one', s162: 'sixty-two', asks: 'asks', alarm: 'alarm' },
        },
        // b4
        {
          say: 'Secure versions usually sit higher: three eighty-nine to six thirty-six for LDAP, eighty to four forty-three for the web, and fifty sixty to fifty sixty-one for SIP. The big exception is SSH: twenty-two, one below Telnet.',
          cues: { higher: 'higher', eightynine: 'eighty-nine', thirtysix: 'thirty-six', fortythree: 'forty-three', sip: 'sixty', sixtyone: 'sixty-one', exception: 'exception' },
        },
        // b5
        {
          say: 'In the four and five hundreds: five fourteen is syslog, and five eighty-seven is your device sending mail. Four forty-three is the padlock, and four forty-five is the folder. And the big four-digit numbers are Microsoft and voice: fourteen thirty-three, SQL Server. Thirty-three eighty-nine, Remote Desktop. Fifty sixty and sixty-one, SIP.',
          cues: { fourteen: 'fourteen', eightyseven: 'eighty-seven', padlock: 'padlock', folder: 'folder', fourdigit: 'four-digit', microsoft: 'microsoft', sql: 'thirty-three', desktop: 'desktop', sip5: 'sip' },
        },
        // b6
        {
          say: 'And the ones with no port at all: ICMP is protocol one, GRE forty-seven, ESP fifty, and AH fifty-one. IKE is the tunnel piece that does have a port: UDP five hundred, or forty-five hundred with NAT.',
          cues: { port: 'port', icmp: 'icmp', fortyseven: 'forty-seven', e50: 'fifty', fiftyone: 'fifty-one', ike: 'ike', fortyfive: 'forty-five' },
        },
        // b7
        {
          say: 'Finally, the look-alikes that cost points. SFTP inside SSH, versus FTPS, FTP with TLS. FTP with a login, versus TFTP with none. One sixty-one for polls, versus one sixty-two for traps. Sixty-seven, server, versus sixty-eight, client. Twenty-five, server to server, versus five eighty-seven, your device. And AH, which only authenticates, versus ESP, which encrypts too.',
          cues: { finally: 'finally', sftp: 'sftp', ftps: 'ftps', login: 'login', tftp: 'tftp', polls: 'polls', traps: 'traps', r4: 'sixty-seven', r4b: 'sixty-eight', r5: 'twenty-five', r5b: 'eighty-seven', ah: 'ah', esp: 'esp', encrypts: 'encrypts' },
        },
        // b8 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: know every port both ways, with its transport. The UDP ones are DNS, DHCP, TFTP, NTP, SNMP and syslog. And the exam assumes the standard ports, every time.' },
      ],
    },
    {
      id: 'final2',
      title: 'Two tickets, closed',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'two-tickets',
        mode: 'closing',
        tickets: [
          { ...TICKETS[0], stamp: 'CLOSED', doors: ['door 1: SIP 5060 ✓', 'door 2: RTP port range ✓'], chip: 'Phones: SIP + RTP ✓' },
          { ...TICKETS[1], stamp: 'CLOSED', doors: ['door 1: IKE UDP 500 ✓', 'door 2: protocol 50 · no number ✓'], chip: 'Tunnel: IKE + ESP ✓', tag: 'no port' },
        ],
        pill: 'How many doors?',
        chips: [['FTP: 21 + data', 'ftp'], ['DHCP: 67 + 68', 'dhcp'], ['SNMP: 161 + 162', 'snmp'], ['SIP + RTP', 'rtp'], ['IKE + ESP', 'esp1']],
        noNumber: '#?',
      },
      beats: [
        // b0
        {
          say: 'Let\'s close the loop. Two tickets this morning. The phones: SIP\'s door was open, but the voices travel on RTP, through a second door. The tunnel: IKE\'s door was open, but the data travels as ESP, which has no port at all. Both fixed with one line each.',
          cues: { loop: 'loop', phones: 'phones', voices: 'voices', tunnel: 'tunnel', esp: 'esp', port: 'port', fixed: 'fixed' },
          sfx: [['chime', 'fixed']],
        },
        // b1
        {
          say: 'And that\'s the habit to take away: for every service, ask how many doors it needs. FTP has two connections. DHCP has a port at each end. SNMP polls on one number and traps on the next. SIP and RTP, IKE and ESP. One door is rarely the whole story, and sometimes the second door has no number at all.',
          cues: { habit: 'habit', ftp: 'ftp', dhcp: 'dhcp', snmp: 'snmp', rtp: 'rtp', esp1: 'esp', rarely: 'rarely', number: 'number#2' },
        },
      ],
    },
    {
      id: 'next2',
      title: 'The map, complete',
      noIntro: true,
      visual: { kind: 'anim', name: 'part-map', ...CHAPTER_1_4_MAP, current: 1, doneParts: true, doneCues: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'], chapterPill: { cue: 'ch', text: 'Chapter 1.4 ✓' } },
      beats: [
        // b0
        {
          say: 'Here\'s the map one last time. Monitoring, directories, voice, tunnels, traffic types, the secure pairs, and the whole list. Done. That\'s chapter one point four.',
          cues: { here: 'map', d1: 'monitoring', d2: 'directories', d3: 'voice', d4: 'tunnels', d5: 'traffic', d6: 'secure', d7: 'list', done: 'done', ch: 'four' },
          sfx: [['chime', 'done']],
        },
      ],
    },
    {
      id: 'homework2',
      title: 'Homework',
      visual: {
        kind: 'anim',
        name: 'class-plan',
        mode: 'homework',
        rowCues: ['p', 'l12', 'l13', 'quiz', 'next'],
        pagesDesc: [['SNMP p7', 'snmp'], ['IPsec p10', 'ipsec'], ['Port table p13', 'table'], ['read before the quiz', 'q0']],
        lineCues: { l12: { desc: 'd12', opens: 'o12' }, l13: { desc: 'd13', opens: 'o13' } },
        previewRows: true,
        labDesc: LAB_DESC_1_4,
        // b0: the "p13" part pulses on «page→p13»; b1: " · all UDP" is appended to the Lab 13 row's description on «udp»
        pulse: { cue: 'p13', part: 'p13' },
        append: { row: 'l13', cue: 'udp', text: ' · all UDP' },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework: read pages seven to thirteen. The SNMP ports, the syslog levels, the IPsec pieces, and the full port table are all there to review. Page thirteen\'s look-alike table is the one to read right before the quiz.',
          cues: { p: 'seven', snmp: 'snmp', ipsec: 'ipsec', table: 'table', p13: 'page', q0: 'quiz' },
        },
        // b1
        {
          say: 'Then the labs, in order, both linked in the homework list under this video. Lab twelve, Doors Only Where Needed, about fifty-five minutes: close the booking server\'s spare doors, and move R1 from Telnet to SSH. It opens the file Lab eleven saved. Lab thirteen, Keeping Watch, about fifty minutes: time, logs and SNMP for the clinic, all on UDP. It opens Lab twelve\'s file. That\'s a big homework, so split it over two evenings.',
          cues: { l12: 'twelve', d12: 'spare', o12: 'opens', l13: 'thirteen', d13: 'logs', udp: 'udp', o13: 'opens#2' },
        },
        // b2
        {
          say: 'Then take the chapter quiz. It covers both classes, so skim pages one to six again too. Score eighty percent, and chapter one point four is done. Next class is chapter one point five: the cables, fiber and radio waves that all these packets travel on. I\'ll see you there.',
          cues: { quiz: 'quiz', eighty: 'eighty', next: 'next', fiber: 'fiber' },
        },
      ],
    },
  ],
}

export default LESSON_1_4B
