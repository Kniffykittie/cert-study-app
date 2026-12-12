// Narrated video lesson for chapter 1.4 (ports, protocols, services, and traffic types), PART 1 of 2: "Doors and everyday
// services" (chapter pages 1–6). An ORIGINAL script written for listening, in the teacher voice, following the version 2
// template documented at the top of ch-1-1-lesson.js. Part 2 is ch-1-4b-lesson.js.
//
// SOURCE OF TRUTH: the approved video plan, docs/video-plans/network-plus-1-4.md (APPROVED v3, 2026-12-11). Every `say`
// is copied from the plan's SAY lines word for word, and every cue from its SHOW / Phone / v2 lines («word» → key = the
// word lower-cased without punctuation, «word#2» = its second occurrence in the beat, «word→key» = an explicit key; a
// "~4s" after a key is a duration note for the component, not part of the key). Change the plan first, then this file;
// the `// bN` comment above each beat is the plan's beat label (b3b is an extra beat the plan inserted, so array indexes
// run ahead of the labels after it). `visual` holds the on-screen text and per-scene data the plan specifies, so the
// scene builders read it from here; geometry stays in the components unless the plan makes it a per-scene parameter.
// New animation components (plan "New components"): src/components/guide/lessonAnims/np-1-4.js (shared drawings:
// EdgeStrip, DoorBuilding, LogLines, MsgLadder, PacketBar, TicketCard, LabStrip), np-1-4a.js (open … ping-fail) and
// np-1-4b.js (remote-access … log-final); the plan's "Component changes" section lists the teach.js (part-map,
// class-plan), HeaderFields and title-icons changes.
//
// Story: Monday morning, the clinic's brand-new edge firewall, and Dana writing its first real policy. Ticket at 9:05:
// "Front desk can't load the booking site"; the log shows DENY TCP 192.168.10.11:51544 → 10.20.1.10:443 and the one rule
// the old contractor left reads "Allow TCP from source port 443" (the reply rule a stateless filter needs, and nothing
// else). Thread: every service is a door with a number; a firewall is a list of which doors are open, and to whom.
// Payoffs: ticket (from becomes to; CLOSED in about ten seconds) and log-final (four more log lines read with today's
// ports). Three spoken guesses, each answered aloud in the next beat (pauses stay off, so no `predict` objects):
// port-pair b1 → b2, file-transfer b4 → b5, ntp b3 → b4.
//
// Scenes (18, 93 beats, 4,293 words): open (log-open) · title (title-icons) · map (part-map, two parts) · plan
// (class-plan intro) · ports-map (port-doors) · port-pair (pair-rule, exam pin) · ticket (log-read) · proto-field
// (proto-field) · tcp-udp (tcp-udp-pick, exam pin) · ping-fail (ping-fail) · remote-access (remote-doors) · file-transfer
// (file-movers, exam pin) · web-email (web-mail) · dns-dhcp (dora-ladder, exam pin) · ntp (ntp-time) · log-final
// (log-read) · next1 (part-map closing) · homework1 (class-plan homework + labPanel). Lab pointers in class are drawn
// with the shared LabStrip (no lab pins). Sound effects: the plan's chimes only (ticket `closed`, ntp `works`, log-final
// `name`) plus next1's «done» chime from its SHOW line. Not recorded yet: no audio module and no marks file (lessons.js
// registers the bare lesson as a draft).

export const CHAPTER_1_4_MAP = {
  chapter: 'Chapter 1.4 · Ports and protocols',
  parts: [
    {
      title: 'Doors and everyday services',
      // `short` = the compact phone card's title (part-map, component change 3)
      short: 'Doors and everyday services',
      // the recorded length (the part-map shows it on the map scene's «classes» cue)
      minutes: 27,
      items: ['Service, protocol, port', 'The reply swaps the ports', 'IP types: TCP, UDP, ICMP', 'Remote access', 'Moving files', 'Web and email', 'DNS, DHCP and NTP'],
    },
    {
      title: 'Watching, tunnels, and who gets the packet',
      short: 'Watching, tunnels, traffic types',
      minutes: 25,
      items: ['SNMP and syslog', 'Directories and databases', 'Voice calls: SIP', 'Tunnels: GRE and IPsec', 'Four traffic types', 'The secure pairs', 'The whole port list'],
    },
  ],
}

// Lab ids (network-plus-guide.js) and their class-plan descriptions (≤ 30 characters, plan "Class plan rows")
export const LAB_DESC_1_4 = {
  'ch1-4-every-door-has-a-number': 'Ports on the wire',
  'ch1-4-doors-only-where-needed': 'Close doors, SSH not Telnet',
  'ch1-4-keeping-watch': 'Time, logs and SNMP',
}

// The cold-open log entry, split into the spans LogLines brackets (Who? = src, What? = dst, Why? = action). LogLines is
// mono and places each span by character index (plan "Shared drawings"); the phone shows it as three lines.
const COLD_LOG = { action: 'DENY', proto: 'TCP', src: '192.168.10.11:51544', dst: '10.20.1.10:443' }

const LESSON_1_4 = {
  id: 'np-1-4',
  version: 2,
  title: 'Ports and Protocols, Part 1: Doors and Everyday Services',
  partTitle: 'Doors and everyday services',
  blurb: 'Service, protocol and port, the request and reply port swap, how firewall rules name the server\'s port, the IP types TCP, UDP and ICMP, remote access with SSH, Telnet and RDP, moving files with FTP, SFTP, TFTP and SMB, web and email ports, and the quiet services DNS, DHCP and NTP, as Dana reads her new firewall\'s log.',
  minutes: 27,
  readyCheck: [
    {
      q: 'FrontDesk sends an HTTPS request to the booking server from its temporary port 51544. In the reply, what is the destination port?',
      options: {
        A: '443',
        B: '51544',
        C: '80',
        D: 'A new temporary port the server picks',
      },
      answer: 'B',
      explain: {
        A: '443 is where the request went. In the reply it becomes the source port: the server answers from the door it listens on.',
        B: 'Right. The reply simply swaps the ports: it comes from 443, back to 51544, the exact door FrontDesk is waiting at.',
        C: '80 is plain HTTP. This conversation is HTTPS on 443, and the reply goes back to the client\'s temporary port.',
        D: 'The server doesn\'t pick a new port. It answers from 443 to the port the client picked, 51544.',
      },
      rewatch: 'port-pair',
    },
    {
      q: 'Which firewall rule lets the clinic\'s computers reach a secure website?',
      options: {
        A: 'Allow TCP from source port 443',
        B: 'Allow TCP to destination port 443',
        C: 'Allow UDP to destination port 443',
        D: 'Allow TCP to destination port 445',
      },
      answer: 'B',
      explain: {
        A: 'Only the server sends from 443, in its replies. This is the old contractor\'s rule: the request comes from a temporary port, so it never matches.',
        B: 'Right. The only number you know in advance is the server\'s port, so the rule names it as the destination: to 443, not from it.',
        C: 'HTTPS runs on TCP. Every port belongs to a transport, so write both.',
        D: '445 is SMB, the folder. 443 is the padlock.',
      },
      rewatch: 'ticket',
    },
    {
      q: 'A brand-new IP phone has no account anywhere, and it must download its settings file while it boots. Which protocol and port does it use?',
      options: {
        A: 'FTP, TCP 21',
        B: 'SFTP, TCP 22',
        C: 'TFTP, UDP 69',
        D: 'SMB, TCP 445',
      },
      answer: 'C',
      explain: {
        A: 'FTP needs a login, and the phone has no account.',
        B: 'SFTP runs inside SSH and needs a login too.',
        C: 'Right. TFTP has no login at all: a booting device just gets a file by its exact name.',
        D: 'SMB is Windows file sharing, and it needs a login as well.',
      },
      rewatch: 'file-transfer',
    },
    {
      q: 'A phone\'s email app sends a message to its own mail provider, with a login and encryption. Which port does the exam expect?',
      options: {
        A: 'TCP 25',
        B: 'TCP 587',
        C: 'TCP 443',
        D: 'TCP 389',
      },
      answer: 'B',
      explain: {
        A: '25 is mail servers talking to each other. Many providers block it from homes and phones.',
        B: 'Right. 587 is your device handing mail to your own server, with a login. The exam calls it SMTPS.',
        C: '443 is HTTPS, the secure web.',
        D: '389 is LDAP, for directory lookups.',
      },
      rewatch: 'web-email',
    },
    {
      q: 'On one laptop, every HTTPS site fails its certificate check, while plain HTTP pages load, other PCs are fine and DNS works. What do you check first?',
      options: {
        A: 'The laptop\'s DNS server setting',
        B: 'The laptop\'s clock, and whether NTP is syncing it',
        C: 'Whether TCP port 80 is blocked',
        D: 'The laptop\'s DHCP lease',
      },
      answer: 'B',
      explain: {
        A: 'DNS works, and the HTTP pages load by name.',
        B: 'Right. HTTPS checks every certificate\'s dates against the local clock, so a wrong clock makes every certificate look invalid. Let NTP set the time.',
        C: 'Port 80 is working: the plain HTTP pages load.',
        D: 'The laptop has an address and reaches the network, so DHCP did its job.',
      },
      rewatch: 'ntp',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'The line in the log',
      short: 'The line in the log',
      noIntro: true,
      page: 'ports-map',
      visual: {
        kind: 'anim',
        name: 'log-open',
        clock: ['Mon 9:00', 'Mon 9:05'],
        dana: 'First real policy',
        policy: { title: 'Firewall policy v1', rows: 3, slot: '___', bad: 'Allow TCP from source port 443', tag: 'left by the old contractor', psst: 'psst' },
        ticket: 'Front desk can\'t load the booking site',
        log: COLD_LOG,
        decode: ['Who?', 'What?', 'Why?'],
        stopwatch: '10 s',
        // b3: the booking server as a DoorBuilding with three shut doors and "?" plates (no numbers yet); phone y_top 270
        building: { name: 'Booking server', addr: '10.20.1.10', roofTag: 'cloud (VPC)', doors: [{ id: 'd1', port: '?' }, { id: 'd2', port: '?' }, { id: 'd3', port: '?' }], yTop: 270 },
      },
      beats: [
        // b0
        {
          say: 'Monday morning at Brightwater. The clinic has a brand-new firewall at its edge, and Dana\'s job this week is to write its first real policy. Here\'s a secret about firewall policies: in the end, they\'re mostly lists of port numbers.',
          cues: { monday: 'monday', brandnew: 'brand-new', danas: 'dana\'s', policy: 'policy', secret: 'secret', lists: 'lists', numbers: 'numbers' },
        },
        // b1
        {
          say: 'At five past nine, the first ticket arrives. Front desk can\'t load the booking site. Dana opens the firewall\'s log, and finds this line.',
          cues: { nine: 'nine', ticket: 'ticket', load: 'load', log: 'log', finds: 'finds', line: 'line' },
        },
        // b2
        {
          say: 'Right now, that might look like noise. By the end of today\'s class, you\'ll read it in about ten seconds: who is asking, what they\'re asking for, and why the firewall said no. You\'ll also spot the mistake in the one rule the old contractor left behind: allow TCP from source port four forty-three.',
          cues: { noise: 'noise', ten: 'ten', who: 'who', what: 'what', no: 'no', mistake: 'mistake', contractor: 'contractor', allow: 'allow', fortythree: 'forty-three' },
        },
        // b3
        {
          say: 'Here\'s the big idea for the whole chapter. Every service on a network listens behind a door with a number on it. A firewall is a list of which doors are open, and to whom. So let\'s learn the doors.',
          cues: { idea: 'idea', service: 'service', door: 'door', number: 'number', firewall: 'firewall', open: 'open', whom: 'whom', learn: 'doors#2' },
        },
      ],
    },
    {
      id: 'title',
      title: 'Doors and Everyday Services',
      noIntro: true,
      visual: { kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 1.4 · Part 1', title: 'Doors and Everyday Services', sub: 'How ports work, and the services everyone uses.', icons: ['door', 'server', 'lock', 'pc', 'globe', 'router'], pill: 'Part 1 of 2', pillCue: 'p1' },
      beats: [
        // b0
        {
          say: 'This is chapter one point four: ports, protocols, services, and traffic types. Part one.',
          cues: { almost: 'types', p1: 'one#2' },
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
        ...CHAPTER_1_4_MAP,
        current: 0,
        previewCue: 'preview',
        minutesCue: 'mins',
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7'],
        // component change 3: ring a non-current part's card (b2 «two→peek»; the ring settles on «secure»)
        peekCues: { peek: 1 },
        peekEndCue: 'everything',
        // each Part 2 topic brightens as it is named (panel round 1)
        peekItemCues: { 1: ['monitoring', 'directories', 'voice', 'tunnels', 'four', 'secure', 'everything'] },
        // b0 extras (plan b0 SHOW; unsure whether part-map or a wrapper draws them, so the data lives here): part 2's card
        // brightens briefly on «ports»; a neutral "1 sitting ✗" tag on «nobody»; a "Lab 11" pill under the gap between the
        // cards on «lab» with a "×3" badge on «three»
        brightenCues: { ports: 1 },
        aside: { cue: 'nobody', text: '1 sitting ✗' },
        gapPill: { cue: 'lab', text: 'Lab 11', badgeCue: 'three', badge: '×3' },
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map. This chapter has more numbers to memorize than any other chapter: twenty port entries, the protocols that have no ports at all, and four traffic types. Nobody learns twenty ports in one sitting, so it\'s two classes, with a lab in between, and you\'ll meet every port at least three times.',
          cues: { here: 'map', preview: 'twenty', ports: 'ports', mins: 'classes', nobody: 'nobody', lab: 'lab', three: 'three' },
        },
        // b1
        {
          say: 'Today, part one: what a port really is, and why a reply swaps the numbers. The IP types underneath, TCP, UDP and ICMP. Then the services everyone touches: remote access, moving files, web and email. And the three quiet services every network runs, for names, addresses and time.',
          cues: { i1: 'port', i2: 'swaps', i3: 'underneath', i4: 'remote', i5: 'files', i6: 'email', i7: 'quiet' },
        },
        // b2
        {
          say: 'Part two is monitoring, directories, voice calls, tunnels, the four traffic types, and the secure version of everything.',
          cues: { peek: 'two', monitoring: 'monitoring', directories: 'directories', voice: 'voice', tunnels: 'tunnels', four: 'four', secure: 'secure', everything: 'everything' },
        },
      ],
    },
    {
      id: 'plan',
      title: 'Class plan',
      visual: {
        videoShort: { 2: 'Watching, tunnels, traffic types' },
        kind: 'anim',
        name: 'class-plan',
        mode: 'intro',
        rowCues: ['today', 'p', 'l11', 'v2', 'p2', 'l12', 'l13', 'quiz'],
        // component change 2: this part's rows full, the later rows label-only compact rows at 45% until named
        compactOther: true,
        // per-row heights from the plan (desktop 362 ≤ 396, phone 468 ≤ 522); the component may derive these itself
        rowHeights: { d: [54, 54, 54, 40, 40, 40, 40, 40], p: [64, 64, 80, 52, 52, 52, 52, 52] },
        lineCues: { l11: { desc: 'wire', opens: 'opens' } },
        labDesc: LAB_DESC_1_4,
      },
      beats: [
        // b0
        {
          say: 'And here\'s how it works. This video is today\'s class. Afterwards, your homework is the first six pages of the chapter, and then Lab eleven, Every Door Has a Number. You\'ll catch today\'s ports on the wire in Packet Tracer, and it opens the file Lab ten saved.',
          cues: { today: 'video', p: 'six', l11: 'eleven', wire: 'wire', opens: 'opens' },
        },
        // b1
        {
          say: 'Then part two of the video, its pages, and two more labs: Lab twelve, Doors Only Where Needed, and Lab thirteen, Keeping Watch. Then the chapter quiz.',
          cues: { v2: 'two', p2: 'pages', l12: 'twelve', l13: 'thirteen', quiz: 'quiz' },
        },
      ],
    },
    {
      id: 'ports-map',
      title: 'Service, protocol, port',
      short: 'Service, protocol, port',
      page: 'ports-map',
      visual: {
        kind: 'anim',
        name: 'port-doors',
        client: 'FrontDesk',
        // DoorBuilding "Records" (phone y_top 300); plates start blank and type on their cues; d4 grows the building in b5
        building: {
          name: 'Records',
          addr: '192.168.10.10',
          yTop: 300,
          doors: [
            { id: 'd1', port: 80, tr: 'TCP', name: 'web' },
            { id: 'd2', port: 53, tr: 'TCP', name: 'DNS' },
            { id: 'd3', port: 53, tr: 'UDP', name: 'DNS' },
            { id: 'd4', port: 8080, tr: 'TCP', name: 'web' },
          ],
          rooms: [{ name: 'web', doors: ['d1'] }, { name: 'DNS', doors: ['d2', 'd3'] }],
        },
        tag11: 'from chapter 1.1',
        letter: 'apartment #?',
        mixup: 'often mixed up',
        // the three word cards (titles on «service→w1» etc.; lines on b1's cues); phone card 2 is two lines
        cards: [
          { title: 'Service', lines: ['the job', '… serving web pages'] },
          { title: 'Protocol', lines: ['the rules', 'what to send, in what order', 'e.g. HTTP'], phone: ['Protocol · the rules (e.g. HTTP)', 'what to send, in what order'] },
          { title: 'Port', lines: ['the door number'] },
        ],
        chips: { get: 'GET /page', ok: '200 OK', client: ':51544' },
        merged: 'web service · HTTP · TCP 80',
        pill: 'Always: transport + number',
        iana: 'IANA: Internet Assigned Numbers Authority',
        strip: {
          label: '0 … 65535',
          scale: 'not to scale',
          segments: [
            { name: 'well-known', range: '0–1023', tag: 'standard services' },
            { name: 'registered', range: '1024–49151' },
            { name: 'dynamic', range: '49152–65535', tag: 'varies by OS' },
          ],
          dots: [{ n: '3389', seg: 1 }, { n: '51544', seg: 2, tag: 'a client\'s temporary port', alt: '= ephemeral' }],
          page: 'page 1',
        },
        star: 'fixed, famous',
        convention: 'convention, not law',
        ngfw: 'NGFW (1.2): inspects the traffic',
        exam: 'Exam: assume standard ports',
        // b5 «checks … fooled»: a number-only gate waves a non-web chip through door 80
        fool: { gate: 'number-only check', chip: 'not web · TCP 80', chipP: 'not web · :80' },
      },
      beats: [
        // b0
        {
          say: 'You met port numbers in chapter one point one: the number that gets data to the right program on a computer, like an apartment number on a letter. Today we learn the actual numbers. But first, I want to untangle three words that get mixed up all the time: service, protocol, and port.',
          cues: { ch11: 'one', program: 'program', apartment: 'apartment', letter: 'letter', numbers: 'numbers#2', untangle: 'untangle', w1: 'service', w2: 'protocol', w3: 'port#2' },
        },
        // b1
        {
          say: 'A service is the job a server does for you, like serving web pages. A protocol is the agreed set of rules for doing that job: what to send, in what order, and what the replies mean. For the web, that\'s HTTP: the browser asks for a page, and the server answers OK and sends it. And the port is the number of the door where the server listens for that protocol. For HTTP, that\'s TCP port eighty.',
          cues: { job: 'job', serving: 'serving', protocol: 'protocol', rules: 'rules', order: 'order', replies: 'replies', http: 'http', asks: 'asks', answers: 'answers', door: 'door', listens: 'listens', eighty: 'eighty' },
        },
        // b2
        {
          say: 'So say it as one sentence: the web service uses the HTTP protocol, on TCP port eighty. Notice the TCP. Every port belongs to a transport protocol. TCP port fifty-three and UDP port fifty-three are two different doors, even though DNS happens to use both. So when you write a port down, always write the transport with it.',
          cues: { sentence: 'sentence', svc2: 'service', http2: 'http', e80s: 'eighty', tcp2: 'tcp#2', transport: 'transport', fiftythree: 'fifty-three', udp: 'udp', different: 'different', dns: 'dns', always: 'always' },
        },
        // b3
        {
          say: 'Who decides the numbers? An organization called IANA keeps the official list, in three ranges. Well-known ports, zero to ten twenty-three, are for standard services, which is why most of today\'s ports are small. Registered ports run from ten twenty-four to forty-nine one fifty-one, and a few of ours live there, like thirty-three eighty-nine. And dynamic ports, from forty-nine one fifty-two up, are set aside for the temporary port a client picks for its own side of a conversation, though some systems pick from other ranges. The chapter calls them ephemeral ports.',
          cues: { iana: 'iana', three: 'three', wellknown: 'well-known', twentythree: 'twenty-three', standard: 'standard', registered: 'registered', fiftyone: 'fifty-one', thirtythree: 'thirty-three', dynamic: 'dynamic', temporary: 'temporary', conversation: 'conversation', systems: 'systems', ephemeral: 'ephemeral' },
        },
        // b4
        {
          say: 'You don\'t need every edge today; they\'re on the chapter\'s first page. Keep just one: well-known ports end at ten twenty-three. What matters most is the pattern. The server waits on a fixed, famous number. The client comes from a temporary one it picked a moment ago.',
          cues: { edges: 'edge', wk1023: 'twenty-three', pattern: 'pattern', srv4: 'server', client: 'client', picked: 'picked' },
        },
        // b5
        {
          say: 'And fixed doesn\'t mean forced. A port number is a convention, not a law. Port eighty means web only because servers agree to listen there. An admin can run a web server on eighty-eighty, and it works exactly the same. So a firewall that checks only the number can be fooled. That\'s why next-generation firewalls look at the traffic itself. For the exam, always assume the standard ports.',
          cues: { forced: 'forced', convention: 'convention', e80b5: 'eighty', agree: 'agree', admin: 'admin', eightyeighty: 'eighty-eighty', same: 'same', checks: 'checks', fooled: 'fooled', nextgeneration: 'next-generation', std5: 'standard' },
        },
      ],
    },
    {
      id: 'port-pair',
      title: 'The reply swaps the ports',
      short: 'The reply swap',
      page: 'ports-map',
      visual: {
        kind: 'anim',
        name: 'pair-rule',
        // HeaderFields data (np-1-1.js header-fields, via hfLayout); phoneCue = component change 5
        caption: 'One HTTPS request and its reply',
        sub: 'FrontDesk → booking server',
        preview: { cue: 'field', n: 5 },
        fields: [
          { k: 'sa', label: 'From address', cue: 'from' },
          { k: 'sp', label: 'From port', cue: 'temporary' },
          { k: 'da', label: 'To address', cue: 'to' },
          { k: 'dp', label: 'To port', cue: 'wellknown' },
          { k: 'tr', label: 'Transport', cue: 'tcp' },
        ],
        cols: [
          { name: 'Request', vals: { sa: '192.168.10.11', sp: '51544', da: '10.20.1.10', dp: '443', tr: 'TCP' } },
          {
            name: 'Reply',
            cue: 'answers',
            phoneCue: 'swaps',
            mark: ['sp', 'dp'],
            // the ports' flight is drawn by pair-rule (np-1-4a.js) from «swaps», landing on «forty-three»
            valCues: { sa: 'answers', da: 'answers', tr: 'answers', sp: 'fortythree', dp: 'fortythree' },
            was: { sp: 'was 51544', dp: 'was 443' },
            vals: { sa: '10.20.1.10', sp: '443', da: '192.168.10.11', dp: '51544', tr: 'TCP' },
          },
        ],
        // the pair-rule wrapper's own pieces
        socket: 'socket',
        guess: { desktop: '?', phone: 'reply: ?', header: 'Reply →' },
        chip: 'who answers whom?',
        lab: { lab: 11, text: 'watch the swap', item: 'Records' },
        phoneMini: [['Server port', '443 (you know it)'], ['Client port', '51544 (random)']],
        rule: { line1: 'Allow TCP to 10.20.1.10 port 443', struck: 'from port 443', line2: 'Allow TCP from port 443 (replies)' },
        lane: { chip: 'from :443', left: 'stateful (1.2)', right: 'stateless filter · 1.3 security list' },
      },
      beats: [
        // b0
        {
          say: 'Let\'s watch one conversation, field by field. FrontDesk opens the booking site over HTTPS. Its request carries four numbers, plus the transport. From: FrontDesk\'s address, and a temporary port it just picked, five one five four four. To: the booking server\'s address, and the well-known port for HTTPS, four forty-three. All of it rides in TCP.',
          cues: { field: 'field', https: 'https', from: 'from', temporary: 'temporary', to: 'to', wellknown: 'well-known', tcp: 'tcp' },
        },
        // b1 (spoken guess G1, answered in b2)
        {
          say: 'An address and a port together make a socket, and these two sockets name this one conversation. Now the booking server answers. Before I show you, think: in the reply, what\'s the source port, and what\'s the destination port?',
          cues: { socket: 'socket', sockets: 'sockets', answers: 'answers', think: 'think', qs: 'source', qd: 'destination' },
        },
        // b2
        {
          say: 'The reply simply swaps them. It comes from four forty-three, back to five one five four four, the exact door FrontDesk is waiting at. If you worked it out from who\'s answering whom, that\'s the right way to think about it. In Lab eleven, you\'ll step through the same kind of exchange, FrontDesk to Records, and watch the swap yourself.',
          cues: { swaps: 'swaps', fortythree: 'forty-three', back: 'back', waiting: 'waiting', worked: 'worked', whom: 'whom', eleven: 'eleven', records: 'records', swap2: 'swap' },
        },
        // b3
        {
          say: 'Let\'s lock that in, because that swap explains how firewall rules are written. The only number you know in advance is the server\'s port. The client\'s port is random. So a rule that lets the clinic reach the booking site says: allow TCP to port four forty-three. Not from it. To it.',
          cues: { lock: 'lock', firewall: 'firewall', advance: 'advance', random: 'random', allow: 'allow', not: 'not', to3: 'to#2' },
        },
        // b4
        {
          say: 'What about the replies coming back from four forty-three? A stateful firewall, from chapter one point two, remembers the request and lets its reply back in automatically. A stateless filter, like the security list from chapter one point three, has no memory, so it needs a second rule for the replies.',
          cues: { replies: 'replies', stateful: 'stateful', remembers: 'remembers', reply: 'reply', automatically: 'automatically', stateless: 'stateless', memory: 'memory', second: 'second' },
        },
        // b5 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: a request goes from a temporary port to the server\'s well-known port, and the reply swaps them. Firewall rules name the server\'s port, as the destination.' },
      ],
    },
    {
      id: 'ticket',
      title: 'Ten seconds',
      page: 'ports-map',
      visual: {
        kind: 'anim',
        name: 'log-read',
        mode: 'ticket',
        entries: [COLD_LOG],
        stopwatch: '10 s',
        ticket: 'Front desk can\'t load the booking site',
        policy: { title: 'Firewall policy v1', rule: 'Allow TCP from source port 443', deny: '* Deny everything else', fixed: 'Allow TCP to 10.20.1.10 port 443' },
        brackets: { src: 'FrontDesk', tmp: 'temporary', dst: 'booking server', port: '443 = HTTPS' },
        // decode rows: Who ✓ (b0), What ✓ (b1), Why ? → Why ✓ (b2)
        decode: {
          who: 'Who ✓ FrontDesk, the client',
          what: 'What ✓ HTTPS on the booking server',
          whyQ: 'Why ? a rule said no',
          why: 'Why ✓ no rule matched → implicit deny',
        },
        chips: { reply: 'from :443', request: 'from :51544' },
        tags: { stateless: 'matches replies · not this request', only: 'the only rule', noMatch: 'no match', stateful: 'stateful (1.2): replies allowed automatically' },
      },
      beats: [
        // b0
        {
          say: 'Now back to Dana\'s log line. Read it the way a tech does. Each address is followed by a colon and a port. So FrontDesk, from port five one five four four, a temporary port, means FrontDesk is the client.',
          cues: { log: 'log', tech: 'tech', colon: 'colon', frontdesk: 'frontdesk', tmp: 'temporary', client: 'client' },
        },
        // b1
        {
          say: 'To the booking server, on TCP four forty-three. That\'s HTTPS, the secure web. And the action is deny: the firewall dropped it.',
          cues: { booking: 'booking', fortythree: 'forty-three', secure: 'secure', deny: 'deny', dropped: 'dropped' },
        },
        // b2
        {
          say: 'Now the rule: allow TCP from source port four forty-three. Who sends from four forty-three? Normally, only the server, in its replies. So this is the reply rule a stateless filter needs, from a minute ago, and it\'s the only rule there is. The request comes from five one five four four, so the rule doesn\'t match it. It falls through to the implicit deny, the invisible last line from chapter one point two that drops everything not allowed.',
          cues: { rule: 'rule', source: 'source', replies: 'replies', stateless: 'stateless', only2: 'only#2', request: 'request', match: 'match', implicit: 'implicit', drops: 'drops' },
        },
        // b3
        {
          say: 'The fix starts with one word: from becomes to. Allow TCP to the booking server, port four forty-three. Dana\'s new firewall is stateful, so the replies come back on their own. Ticket closed, in about ten seconds.',
          cues: { fix: 'fix', word: 'word', to3: 'to', allow3: 'allow', stateful: 'stateful', closed: 'closed', ten: 'ten' },
          sfx: [['chime', 'closed']],
        },
      ],
    },
    {
      id: 'proto-field',
      title: 'Under the ports',
      page: 'ip-types',
      visual: {
        kind: 'anim',
        name: 'proto-field',
        // PacketBar: "IP header | payload"; the IP header's small fields
        header: ['…', 'Protocol', 'Source', 'Destination'],
        receiver: '?',
        ipv6: 'IPv6: next header',
        // the five-row "IP types" table (v2): number · name · has ports
        table: {
          title: 'IP types',
          col: 'Has ports?',
          rows: [
            { n: '6', name: 'TCP', ports: 'Yes', cue: 'six' },
            { n: '17', name: 'UDP', ports: 'Yes', cue: 'seventeen' },
            { n: '1', name: 'ICMP', ports: 'No', cue: 'one' },
            { n: '47 · 50 · 51', name: 'GRE · ESP · AH', names: ['GRE', 'ESP', 'AH'], nameCues: ['gre', 'esp', 'ah'], sub: '→ part 2', ports: 'No', cue: 'tunnels', numCues: ['fortyseven', 'fifty', 'fiftyone'] },
            // SCTP DOES have ports; it is only "not on the list" (the exam's IP types), so the tag sits by the name, neutral
            { n: '132', name: 'SCTP (page 2)', ports: 'Yes', dim: true, cue: 'sctp', tag: 'not on the list' },
          ],
        },
        mixup: 'mix-up',
        chips: { ping: 'ping → port ?', permit: 'permit icmp' },
        lab: { lab: 11, text: 'read the protocol field' },
      },
      beats: [
        // b0
        {
          say: 'Ports live inside TCP and UDP headers. But TCP and UDP are only two of the things an IP packet can carry. So how does the receiver know what\'s inside? Every IP version four header has a protocol field: a number that names the cargo. IP version six calls it next header.',
          cues: { ports: 'ports', udp: 'udp', things: 'things', receiver: 'receiver', field: 'field', cargo: 'cargo', next: 'next' },
        },
        // b1
        {
          say: 'Six means TCP. Seventeen means UDP. One means ICMP, the network\'s own message service. Network Plus calls these the IP types. In part two, you\'ll meet three more that build tunnels: GRE is forty-seven, ESP is fifty, and AH is fifty-one.',
          cues: { six: 'six', seventeen: 'seventeen', one: 'one', types: 'types', tunnels: 'tunnels', gre: 'GRE', fortyseven: 'forty-seven', esp: 'ESP', fifty: 'fifty', ah: 'AH', fiftyone: 'fifty-one' },
        },
        // b2
        {
          say: 'Here\'s the part people get wrong. Of these, only TCP and UDP have ports. ICMP has no port field at all, so there\'s no port for ping. A firewall rule for ping names the protocol itself: permit ICMP. If you ever catch yourself looking for the ping port, stop. There isn\'t one.',
          cues: { wrong: 'wrong', only: 'only', icmp2: 'icmp', ping: 'ping', permit: 'permit', stop: 'stop' },
        },
        // b3
        {
          say: 'The table on the chapter\'s second page also lists a rarer one, SCTP, that you may see as a wrong answer. And in Lab eleven, you\'ll read this protocol field on real packets.',
          cues: { table: 'table', sctp: 'sctp', answer: 'answer', eleven: 'eleven', packets: 'packets' },
        },
      ],
    },
    {
      id: 'tcp-udp',
      title: 'Why TCP or UDP?',
      page: 'ip-types',
      visual: {
        kind: 'anim',
        name: 'tcp-udp-pick',
        bins: ['TCP', 'UDP'],
        reasons: ['Every byte must arrive → TCP', 'Tiny, or late = lost → UDP', 'No partner yet → UDP', 'Small, constant updates → UDP'],
        tcpChips: [['web', 'web'], ['email', 'email'], ['file', 'file'], ['login', 'login']],
        // the UDP set, lit in order on s1…s6 in b4 (TFTP's chip drops in on «tftp→s3»)
        udpSet: [['DNS', 's1'], ['DHCP', 's2'], ['TFTP', 's3'], ['NTP', 's4'], ['SNMP', 's5'], ['syslog', 's6']],
        voice: 'voice',
        tftpTag: 'file mover, soon',
        sip: 'SIP: phone calls',
        tcpAll: 'everything else',
        cantTag: 'can\'t: no partner',
        aid: 'UDP: quick · constant · clueless',
      },
      beats: [
        // b0
        {
          say: 'Chapter one point one compared the two. TCP is reliable: a handshake, acknowledgments, and resending anything lost. UDP just sends. So why does each service pick the one it does? I\'ll give you four reasons, and they explain most of today\'s ports.',
          cues: { compared: 'compared', handshake: 'handshake', resending: 'resending', sends: 'sends', four: 'four' },
        },
        // b1
        {
          say: 'Reason one: when every byte must arrive, in order, use TCP. A web page, an email, a file, a remote login. One missing piece and the result is broken.',
          cues: { every: 'every', web: 'web', email: 'email', file: 'file', login: 'login', broken: 'broken' },
        },
        // b2
        {
          say: 'Reason two: when the exchange is tiny, or late is as bad as lost, use UDP. A DNS lookup is one question and one answer, and if it\'s lost, the client just asks again. A live voice call can\'t wait for a resend either.',
          cues: { tiny: 'tiny', dns: 'dns', question: 'question', lost: 'lost#2', again: 'again', voice: 'voice', resend: 'resend' },
        },
        // b3
        {
          say: 'Reason three: when there\'s nobody to shake hands with yet. A device asking for an address with DHCP doesn\'t know who the server is, so it calls out to everyone. TCP needs one known partner, so it can\'t work that way.',
          cues: { nobody: 'nobody', dhcp: 'dhcp', everyone: 'everyone', partner: 'partner' },
        },
        // b4
        {
          say: 'Reason four: simple devices sending lots of small updates, where losing one isn\'t a disaster: time sync, which is NTP; monitoring, which is SNMP, a central system asking each device how it\'s doing; and log messages, which is syslog. That gives you the set to learn. DNS, DHCP, TFTP, NTP, SNMP and syslog run over UDP. TFTP is a tiny file mover you\'ll meet in a few minutes. SIP, which sets up internet phone calls, can use either. Almost everything else is TCP.',
          cues: { simple: 'simple', time: 'time', monitoring: 'monitoring', log: 'log', set: 'set', s1: 'dns', s3: 'tftp', s5: 'snmp#2', s6: 'syslog#2', tiny4: 'tiny', sip: 'sip', tcp4: 'tcp', s2: 'dhcp', s4: 'ntp#2' },
        },
        // b5
        {
          say: 'A memory aid: UDP is for the quick, the constant, and the clueless. Quick lookups, constant small updates, and clueless devices that are just booting: no address yet, so DHCP, and almost no software yet, so TFTP.',
          cues: { aid: 'aid', q1: 'quick', c1: 'constant', cl1: 'clueless', quick: 'quick#2', constant: 'constant#2', clueless: 'clueless#2', d5: 'dhcp', t5: 'tftp', software: 'software', address: 'address' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: DNS, DHCP, TFTP, NTP, SNMP and syslog use UDP. Almost everything else on the list uses TCP, and SIP can use either.' },
      ],
    },
    {
      id: 'ping-fail',
      title: 'ICMP, and the ping that lies',
      short: 'The ping that lies',
      page: 'ip-types',
      visual: {
        kind: 'anim',
        name: 'ping-fail',
        // "a company's" network on purpose (its own device column, not the Brightwater EdgeStrip)
        devices: ['Laptop', 'Internet', 'Firewall', 'Web server'],
        report: 'report',
        noPorts: 'no ports',
        cards: [
          { title: 'Echo request / reply → ping', pic: 'echo' },
          { title: 'Time exceeded → traceroute', pic: 'ttl' },
          { title: 'Destination unreachable', pic: 'noroute', noRoute: 'no route', host: 'can\'t deliver' },
        ],
        terminal: 'Request timed out.',
        rules: { allow: 'allow TCP 443', deny: 'deny ICMP from the internet', denyP: 'deny ICMP (protocol 1)' },
        chips: { tcp: 'TCP 443', icmp: 'protocol 1' },
        pill: 'A failed ping = ICMP didn\'t get through',
        nothing: 'nothing more',
        lab: { lab: 11, text: 'open a ping', bar: 'IP header', field: 'Protocol: 1', l4: 'Layer 4: none' },
        services: { heading: 'services', icons: ['terminal', 'folder', 'envelope'] },
      },
      beats: [
        // b0
        {
          say: 'Now ICMP. It doesn\'t carry your data. It carries reports about the network itself, riding straight inside IP, with no TCP, no UDP, and no ports. You already know its most famous messages.',
          cues: { icmp: 'icmp', data: 'data', reports: 'reports', ip: 'ip', ports: 'ports', messages: 'messages' },
        },
        // b1
        {
          say: 'Echo request and echo reply: that\'s ping, asking are you there, and getting yes back. Time exceeded: a router dropped a packet whose time to live ran out, which is how traceroute maps a path. And destination unreachable: a router has no route to that network, or can\'t deliver to the host.',
          cues: { echo: 'echo', are: 'are', yes: 'yes', time: 'time', dropped: 'dropped', traceroute: 'traceroute', destination: 'destination', route: 'route', host: 'host' },
        },
        // b2
        {
          say: 'Here\'s a puzzle I\'ve seen fool a lot of new techs. You ping a company\'s web server, and every ping times out. Yet the website loads perfectly in your browser. Is the server down? No.',
          cues: { puzzle: 'puzzle', ping: 'ping', times: 'times', website: 'website', down: 'down', no: 'no' },
        },
        // b3
        {
          say: 'The browser uses TCP four forty-three, which the company\'s firewall allows. Ping uses ICMP, protocol one, and many companies block it at the edge, so outsiders can\'t easily map which addresses are alive. A failed ping proves less than people think. It tells you ICMP didn\'t get through. Nothing more.',
          cues: { browser: 'browser', icmp3: 'icmp', block: 'block', map: 'map', failed: 'failed', nothing: 'nothing' },
        },
        // b4
        {
          say: 'In Lab eleven, you\'ll open a ping in Packet Tracer and see it for yourself: an IP header, protocol one, and no port section at all. That\'s the foundations done. From here, it\'s the services themselves, one job at a time.',
          cues: { eleven: 'eleven', ping4: 'ping', header: 'header', p1b: 'one', port: 'port', foundations: 'foundations', services: 'services', job: 'job' },
        },
      ],
    },
    {
      id: 'remote-access',
      title: 'Remote access: 22, 23, 3389',
      short: 'Remote access',
      page: 'remote-access',
      visual: {
        kind: 'anim',
        name: 'remote-doors',
        desk: 'Dana\'s PC',
        // R1's closet as a DoorBuilding variant (phone y_top 260); b5 swaps it to the Windows server Records
        closet: {
          name: 'R1',
          yTop: 260,
          doors: [
            { id: 'telnet', port: 23, tr: 'TCP', name: 'Telnet', tag: '1969' },
            { id: 'ssh', port: 22, tr: 'TCP', name: 'SSH', add: '+ SFTP' },
          ],
        },
        server: { name: 'Records', doors: [{ id: 'rdp', port: 3389, tr: 'TCP', name: 'RDP' }] },
        vnc: { port: 5900, tr: 'TCP', name: 'VNC (page 3)', tag: 'weak' },
        terminal: 'R1>',
        password: 'Password: Spring2026',
        fingerprint: 'SHA256:4f…c1',
        keys: ['private', 'public'],
        saved: 'R1 ✓',
        warning: 'fingerprint changed!',
        sftp: 'SFTP = file transfer inside SSH',
        nextTag: '→ next scene',
        rule: 'deny TCP 3389 from the internet',
        home: 'home',
        // b7: the rules are applied ON the diagram (23 shut ✕ / 22 lit, a fence on 3389 + the VPN tube, an edge wall with
        // three probes bouncing off it); this is only the small 3-line corner legend, each part typed on its own cue
        policy: {
          title: 'Dana\'s management policy',
          rows: [
            [['SSH only', 'only'], [' · Telnet off', 'off']],
            [['RDP: clinic', 'clinic7'], [' or VPN only', 'vpn7']],
            [['Edge: no inbound', 'edge'], [' 22', 'n22'], [' · 23', 'n23'], [' · 3389', 'n3389']],
          ],
          fence: 'clinic / VPN only',
        },
        lab: { lab: 12, text: 'Doors Only Where Needed' },
      },
      beats: [
        // b0
        {
          say: 'First job: managing devices from your desk. Routers and servers live in closets, and you reach them over the network. Either as a command line, where you type and it prints text, or as a whole graphical desktop.',
          cues: { desk: 'desk', closets: 'closets', network: 'network', command: 'command', prints: 'prints', desktop: 'desktop' },
        },
        // b1
        {
          say: 'The original command-line tool is Telnet, on TCP twenty-three. It comes from a time when networks were trusted, so it sends everything as plain text: every command, and your username and password. Anyone capturing traffic on the path reads the password straight off the screen.',
          cues: { telnet: 'telnet', twentythree: 'twenty-three', trusted: 'trusted', plain: 'plain', password: 'password', capturing: 'capturing', screen: 'screen' },
        },
        // b2
        {
          say: 'Think of Telnet as a postcard: everyone who handles it can read it. The replacement is SSH, Secure Shell, on TCP twenty-two, and it\'s a sealed letter. Before anything else, the two ends set up an encrypted session, and only then do you log in. So your password crosses the network encrypted, and so does everything after it.',
          cues: { postcard: 'postcard', read: 'read', ssh: 'ssh', twentytwo: 'twenty-two', sealed: 'sealed', encrypted: 'encrypted', log: 'log', everything: 'everything' },
        },
        // b3
        {
          say: 'SSH also checks who you\'re talking to. Every SSH server has a key pair: a private key that never leaves it, and a public key it shows to anyone. The first time you connect, you\'re shown a short summary of that public key, called a fingerprint, and your computer remembers it. If a different machine ever pretends to be that server, you get a warning. That\'s checking the seal before you open the letter.',
          cues: { checks: 'checks', key: 'key', connect: 'connect', summary: 'summary', fingerprint: 'fingerprint', remembers: 'remembers', pretends: 'pretends', warning: 'warning', seal: 'seal', private: 'private', public: 'public' },
        },
        // b4
        {
          say: 'File one more thing away: SSH\'s port also carries file transfers. SFTP runs inside SSH, so it\'s twenty-two as well. Hold that thought; it comes back in the next scene.',
          cues: { file0: 'file', file: 'file#2', sftp: 'sftp', tt4: 'twenty-two', next: 'next' },
        },
        // b5
        {
          say: 'Now the graphical one. RDP, the Remote Desktop Protocol, is built into Windows and runs on TCP thirty-three eighty-nine. You see the other computer\'s whole desktop, and help desks live on it. It\'s encrypted, but it\'s one of the most attacked services on the internet. Attackers scan for thirty-three eighty-nine all day and guess passwords. So the rule is simple: never leave it open to the internet. Reach it over a VPN.',
          cues: { rdp: 'rdp', windows5: 'windows', thirtythree: 'thirty-three', desk5: 'desktop#2', help: 'help', enc5: 'encrypted', attacked: 'attacked', attackers: 'attackers', guess: 'guess', never: 'never', vpn: 'vpn' },
        },
        // b6
        {
          say: 'You may also see VNC, on fifty-nine hundred: a remote desktop that works on any operating system. Its built-in protection is weak, so it\'s normally reached through SSH or a VPN, too.',
          cues: { vnc: 'vnc', any: 'any', weak: 'weak', ssh6: 'ssh' },
        },
        // b7
        {
          say: 'Put together, that\'s Dana\'s management policy. Switches and routers: SSH only, with Telnet turned off. Windows machines: RDP only from inside the clinic, or over the VPN. And at the edge, no inbound twenty-two, twenty-three or thirty-three eighty-nine from the internet at all. In Lab twelve, you\'ll set up Telnet on R1 first, see what it exposes, and then switch it to SSH.',
          cues: { policy: 'policy', only: 'only', off: 'off', windows: 'windows', clinic7: 'clinic', vpn7: 'vpn', edge: 'edge', n22: 'twenty-two', n23: 'twenty-three', n3389: 'thirty-three', twelve: 'twelve', tel7: 'telnet#2', ssh7: 'ssh#2' },
        },
      ],
    },
    {
      id: 'file-transfer',
      title: 'Moving files: 20/21, 22, 69, 445',
      short: 'Moving files',
      page: 'file-transfer',
      visual: {
        kind: 'anim',
        name: 'file-movers',
        // four stages (A FTP ladder b0–b3b, B TFTP b4–b6, C SMB b7–b8, D comparison card b9)
        questions: ['Login?', 'Encrypted?', 'TCP or UDP?'],
        // tracker chips: name on line 1, port on line 2; chips 3–4 stay blank through b4 (the guess)
        tracker: [
          { name: 'FTP', port: 'TCP 20/21', tags: ['old', 'odd'] },
          { name: 'SFTP', port: 'TCP 22' },
          { name: 'TFTP', port: 'UDP 69' },
          { name: 'SMB', port: 'TCP 445' },
        ],
        ladder: {
          actors: ['Client', 'FTP server'],
          lanes: ['control', 'data'],
          control: 'TCP 21 · control',
          chips: ['USER / PASS', 'LIST', 'RETR file'],
          active: { label: 'Active mode', from: ':20', tag: 'not a reply' },
          passive: { label: 'Passive mode', chip: 'use a high port' },
          exposed: 'PASS Spring2026',
        },
        cousins: [
          { name: 'SFTP', fill: 'inside SSH', tube: 'TCP 22', tag: 'no data connection', struck: 'FTP + lock' },
          { name: 'FTPS', fill: 'FTP + TLS', tags: ['TLS: see web, next', 'not on the list'] },
        ],
        pill: 'SFTP = SSH = 22',
        tftp: {
          phone: 'IP phone',
          server: 'TFTP server',
          file: 'phone.cfg',
          tags: { account: 'no account', login: 'login', noLogin: 'no login', noEnc: 'no encryption' },
          arrows: ['get phone.cfg', 'put'],
          devices: ['switch: firmware', 'boots from the network', 'R1-confg'],
          zone: 'inside only',
        },
        labTftp: { lab: 11, text: 'back up R1 with TFTP', item: 'R1-confg' },
        smb: { share: 'S: shared drive', readOnly: 'read-only', rule: 'deny TCP 445 from the internet' },
        pair: { left: { port: 'TCP 443', icon: 'padlock' }, right: { port: 'TCP 445', icon: 'folder' }, tag: '− points', pill: '443 padlock · 445 folder' },
        // stage D: one column per protocol (cells type on c1…c4); phone rows in words
        compare: [
          { name: 'FTP', port: 'TCP 20/21', login: 'yes', encrypted: 'no', cue: 'c1' },
          { name: 'SFTP', port: 'TCP 22', login: 'yes', encrypted: 'yes', cue: 'c2' },
          { name: 'TFTP', port: 'UDP 69', login: 'no', encrypted: 'no', cue: 'c3' },
          { name: 'SMB', port: 'TCP 445', login: 'yes', encrypted: 'can be', cue: 'c4' },
        ],
      },
      beats: [
        // b0
        {
          say: 'We\'re about halfway through today. Next job: moving files. Four protocols on the list do it, and for each one you should be able to say three things. Does it need a login? Is it encrypted? And is it TCP or UDP?',
          cues: { halfway: 'halfway', files: 'files', four: 'four', list0: 'list', three: 'three', login: 'login', encrypted: 'encrypted', udp: 'udp' },
        },
        // b1
        {
          say: 'FTP, the File Transfer Protocol, is old and still everywhere, and it\'s odd: it uses two connections. The control connection goes to TCP twenty-one. You log in there, and send commands: list this folder, get this file. That connection stays open for the whole session.',
          cues: { ftp: 'ftp', twentyone: 'twenty-one', old: 'old', odd: 'odd', two: 'two', control: 'control', log: 'log', list: 'list', get1: 'get', open: 'open', session: 'session' },
        },
        // b2
        {
          say: 'Every file, and even every folder listing, then travels on a separate data connection. In the original active mode, the server opens it, from its port twenty, back to the client. To the client\'s firewall, that looks like a stranger starting a conversation, not a reply, so it\'s usually blocked. So almost everyone uses passive mode: the server names a high, temporary port, and the client connects to it.',
          cues: { file: 'file', separate: 'separate', active: 'active', twenty: 'twenty', stranger: 'stranger', reply: 'reply', passive: 'passive', names: 'names', connects: 'connects' },
        },
        // b3
        {
          say: 'And the big weakness: FTP sends the login and the files as plain text, just like Telnet. Its secure cousins have confusing names, so I\'m going to slow down here. SFTP is not FTP with security bolted on. It\'s a different protocol that runs inside SSH, which is why it\'s twenty-two, with no second connection. FTPS is the other one: ordinary FTP wrapped in TLS, the same encryption that secures web pages, coming up in a few minutes. It isn\'t on this objective\'s port list.',
          cues: { weakness: 'weakness', telnet: 'telnet', cousins: 'cousins', sftp: 'sftp', bolted: 'bolted', runs: 'runs', ssh: 'ssh', second: 'second', ftps: 'ftps', tls: 'tls', web: 'web', objectives: 'objective\'s' },
        },
        // b3b
        {
          say: 'If you remember one line, make it this one: SFTP, SSH, twenty-two. Same door.',
          cues: { line: 'line', twentytwo: 'twenty-two', door: 'door' },
        },
        // b4 (spoken guess G2, answered in b5)
        {
          say: 'Here\'s a quick one before the next protocol. A brand-new IP phone powers on, and it has to download its settings file from a server before it can do anything. It has no account anywhere. Which file protocol could it use?',
          cues: { quick: 'quick', phone: 'phone', settings: 'settings', account: 'account', fp: 'protocol#2' },
        },
        // b5
        {
          say: 'TFTP, the Trivial File Transfer Protocol, on UDP sixty-nine. Nice work if you got there by ruling out everything that needs a login. TFTP has no login at all, no folder listings, and no encryption. You can only get a file by its exact name, or put one. That\'s exactly why booting devices use it: a phone fetching its settings, a switch loading firmware, a computer starting up from the network. And admins use it to back up router configurations.',
          cues: { tftp: 'tftp', sixtynine: 'sixty-nine', ruling: 'ruling', nologin: 'login#2', listings: 'listings', encryption: 'encryption', get5: 'get', put: 'put', booting: 'booting', set5: 'settings', firmware: 'firmware', network: 'network', configurations: 'configurations' },
        },
        // b6
        {
          say: 'Because anyone who knows a file\'s name can fetch it, TFTP belongs only on trusted internal networks. In Lab eleven, you\'ll back up R1 with TFTP, then open the backup and find something in it that should worry you.',
          cues: { anyone: 'anyone', trusted: 'trusted', eleven: 'eleven', backup: 'backup', worry: 'worry' },
        },
        // b7
        {
          say: 'Last file mover: SMB, Server Message Block, on TCP four forty-five. It\'s Windows file sharing: every mapped drive and shared folder, and most NAS boxes. You open and edit a file right where it sits, and it locks the file so two people can\'t save over each other. Never let four forty-five reach the internet. In twenty seventeen, the WannaCry ransomware spread worldwide through exactly that door.',
          cues: { last: 'last', smb: 'smb', fortyfive: 'forty-five', windows: 'windows', mapped: 'mapped', nas: 'nas', edit: 'edit', locks: 'locks', never: 'never', wannacry: 'wannacry' },
        },
        // b8
        {
          say: 'And watch this pair, because it costs more exam points than any other: four forty-three and four forty-five. Four forty-three is the padlock, the secure web. Four forty-five is the folder, shared drives. Padlock, folder. Say it out loud once.',
          cues: { pair: 'pair', points: 'points', d443: 'forty-three', d445: 'forty-five', padlock: 'padlock', folder: 'folder', pad2: 'padlock#2', fold2: 'folder#2', loud: 'loud' },
        },
        // b9
        {
          say: 'Here are all four side by side. FTP: twenty and twenty-one, TCP, a login, not encrypted. SFTP: twenty-two, TCP, a login, encrypted. TFTP: sixty-nine, UDP, no login, not encrypted. And SMB: four forty-five, TCP, a login, and it can be encrypted.',
          cues: { here: 'here', c1: 'ftp', c2: 'sftp', c3: 'tftp', c4: 'smb', l1: 'login', l2: 'login#2', l3: 'login#3', l4: 'login#4', e1: 'encrypted', e2: 'encrypted#2', e3: 'encrypted#3', e4: 'encrypted#4' },
        },
        // b10 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: SFTP runs inside SSH on twenty-two. FTPS is FTP over TLS. TFTP is UDP sixty-nine, with no login. And four forty-five is SMB, not HTTPS.' },
      ],
    },
    {
      id: 'web-email',
      title: 'Web and email: 80, 443, 25, 587',
      short: 'Web and email',
      page: 'web-email',
      visual: {
        kind: 'anim',
        name: 'web-mail',
        // the booking server as a two-door DoorBuilding (phone y_top 200)
        building: { name: 'Booking server', yTop: 200, doors: [{ id: 'http', port: 80, tr: 'TCP', name: 'HTTP' }, { id: 'https', port: 443, tr: 'TCP', name: 'HTTPS' }] },
        chips: { get: 'GET /', getBook: 'GET /book' },
        // desktop: the label above the browser card (its bar types http://booking on «HTTP»)
        browser: 'FrontDesk browser',
        // the TLS tube's four numbered beads (cues s1…s4)
        beads: ['connect', 'certificate', 'keys', 'HTTP inside'],
        // phone: numbered legend card for the four steps (rows on s1…s4); row 2's checks on matches / authority / expired
        legend: ['Connect to TCP 443', 'Certificate', 'Agree on keys', 'HTTP inside the encrypted session'],
        legendChecks: ['name', 'trusted CA', 'not expired'],
        cert: { lines: ['Certificate', 'booking.brightwater.example', 'trusted CA', 'valid until 2027'], phoneName: 'booking site', chip: '✓ booking site' },
        redirect: { sign: '→ use HTTPS', typed: 'http://booking…', phoneTyped: 'http://booking' },
        mail: {
          nodes: ['Dana\'s phone', 'Clinic mail server', 'Owner\'s mail provider', 'Max\'s owner'],
          labels: { send: 'send', read: 'read (not on this list)' },
          message: 'Max is due for his rabies shot',
          submission: { door: 'TCP 587', label: 'SMTPS 587' },
          relay: { door: 'TCP 25', label: 'plain SMTP 25', tag: 'server ↔ server', dns: 'where\'s their mail server?' },
          name: { full: ' = Simple Mail Transfer Protocol', secured: 'SMTPS = SMTP + login + encryption' },
          summary: ['25: server ↔ server', '587: your device → your server'],
        },
        caveat: { pill: 'Exam: SMTPS = 587', door: 'TCP 465', also: 'also called SMTPS', alsoShort: 'also SMTPS', arrow: 'IMAP · POP3, not on list' },
      },
      beats: [
        // b0
        {
          say: 'Next, the web. HTTP, on TCP eighty, is how a browser asks for pages and a server sends them back. On its own it\'s plain text: anyone in the path can read the page, or even change it. HTTPS is the same HTTP, carried inside an encrypted TLS session, on TCP four forty-three. Here\'s what happens when you connect.',
          cues: { http: 'http', asks: 'asks', back: 'back', plain: 'plain', change: 'change', https: 'https', same: 'same', carried: 'carried', encrypted0: 'encrypted', tls: 'tls', ft0: 'forty-three', connect: 'connect' },
        },
        // b1
        {
          say: 'One: the browser connects to four forty-three. Two: the server sends its certificate, a digital ID card for the booking site, and the browser checks three things: the name matches the site, a trusted authority issued it, and it hasn\'t expired. Three: the two sides agree on encryption keys. Four: only now does ordinary HTTP happen, inside the encrypted session. The padlock in the address bar means all of that worked.',
          cues: { s1: 'one', connects: 'connects', s2: 'two', certificate: 'certificate', id: 'id', booking: 'booking', matches: 'matches', authority: 'authority', expired: 'expired', s3: 'three#2', keys: 'keys', s4: 'four#2', ordinary: 'ordinary', padlock: 'padlock', worked: 'worked' },
        },
        // b2
        {
          say: 'Today almost every site uses HTTPS. Port eighty usually stays open for one job only: to tell the visitor, use HTTPS instead, and send them on to four forty-three. So a customer who types the address without the S touches port eighty first, then four forty-three.',
          cues: { https2: 'https', eighty: 'eighty', visitor: 'visitor', instead: 'instead', send: 'send', types: 'types', first: 'first', then: 'then' },
        },
        // b3
        {
          say: 'Now email. Sending mail and reading your inbox are different protocols, and this objective is about sending. Follow one reminder email to a pet owner. Dana types, Max is due for his rabies shot, and taps Send.',
          cues: { email: 'email', sending: 'sending', reading: 'reading', reminder: 'reminder', max: 'max', sendit: 'send' },
        },
        // b4
        {
          say: 'Her phone hands it to the clinic\'s own mail server, on TCP five eighty-seven. Sending mail uses SMTP, the Simple Mail Transfer Protocol. On five eighty-seven she has to log in, and the connection gets encrypted, so Network Plus calls it SMTPS: SMTP, secured.',
          cues: { hands: 'hands', eightyseven: 'eighty-seven', smtp4: 'smtp', simple: 'simple', log: 'log', encrypted: 'encrypted', smtps: 'smtps' },
        },
        // b5
        {
          say: 'Then the clinic\'s server looks up the pet owner\'s mail server in DNS, and hands the message over on TCP twenty-five. That\'s plain SMTP: mail servers talking to each other.',
          cues: { dns: 'dns', over: 'over', twentyfive: 'twenty-five', smtp: 'smtp', talking: 'talking' },
        },
        // b6
        {
          say: 'Why doesn\'t her phone just use twenty-five? Because many internet providers block twenty-five from homes and phones, to stop infected computers sending spam. Five eighty-seven, with a login, means only real customers can send. So: twenty-five, server to server. Five eighty-seven, your device to your own server.',
          cues: { phone: 'phone', block: 'block', spam: 'spam', login: 'login', so: 'so', e87: 'eighty-seven#2' },
        },
        // b7
        {
          say: 'One heads-up on that name: in the real world you\'ll also see four sixty-five called SMTPS, but the exam pairs SMTPS with five eighty-seven, so that\'s your answer. And Max\'s owner reads the email later with a different protocol, IMAP or POP three, which aren\'t on this list.',
          cues: { headsup: 'heads-up', sixtyfive: 'sixty-five', exam: 'exam', answer: 'answer', reads: 'reads', imap: 'imap' },
        },
      ],
    },
    {
      id: 'dns-dhcp',
      title: 'Names and addresses: 53, 67/68',
      short: 'DNS and DHCP',
      page: 'core-services',
      visual: {
        kind: 'anim',
        name: 'dora-ladder',
        strip: ['DNS', 'DHCP', 'NTP'],
        dns: { plate: 'port 53', name: 'records.clinic.local', addr: '192.168.10.10', doors: ['UDP 53', 'TCP 53'], zone: 'zone transfer', servers: ['main', 'backup'] },
        dhcp: {
          actors: ['New exam PC', 'DHCP server'],
          stay: 'stay with me',
          mini: ['UDP', 'fixed ports', 'broadcast'],
          // b2 «why fix the client's door too?»
          why: { addr: 'address: ?', port: 'temporary port: ?', answer: 'answer', bcast: 'broadcast · every client listens on :68', bcastShort: 'broadcast · every client on :68' },
          gives: ['IP', 'mask', 'gateway', 'DNS server'],
          ports: { server: 'UDP 67 · server', client: 'UDP 68 · client' },
          messages: [
            { label: 'Discover', broadcast: true, fields: ['From 0.0.0.0 :68', 'To 255.255.255.255 :67'] },
            { label: 'Offer', addr: '192.168.10.100', port: ':68' },
            { label: 'Request: I\'ll take it', broadcast: true },
            { label: 'Acknowledge' },
          ],
          ghost: 'not chosen',
          leased: '192.168.10.100',
          dora: 'D · O · R · A',
        },
        // b5: the two-network sketch shared with Part 2's traffic-types
        sketch: { words: ['broadcast', 'unicast'], relay: 'DHCP relay', chip: 'four traffic types: part 2' },
        lab: { lab: 11, text: 'ARP broadcast vs ping' },
      },
      beats: [
        // b0
        {
          say: 'Now the three quiet services every network runs. Users never think about them, until one breaks and everything seems to break at once. First, DNS, on port fifty-three: it turns names, like records dot clinic dot local, into addresses.',
          cues: { three: 'three', breaks: 'breaks', dns: 'dns', fiftythree: 'fifty-three', names: 'names', addresses: 'addresses' },
        },
        // b1
        {
          say: 'What\'s new today is that DNS uses both transports. Ordinary lookups use UDP fifty-three: one small question, one small answer, and if it\'s lost, the client asks again. Zone transfers use TCP fifty-three. A zone transfer copies a whole set of DNS records from a main server to a backup one, and that has to arrive complete. TCP is also used when an answer is too big for one UDP message.',
          cues: { both: 'both', lookups: 'lookups', question: 'question', answer: 'answer', again: 'again', zone: 'zone', copies: 'copies', main: 'main', backup: 'backup', complete: 'complete', big: 'big' },
        },
        // b2
        {
          say: 'Second, DHCP, the Dynamic Host Configuration Protocol. Stay with me on this one, because it uses everything from today: UDP, fixed ports, and a broadcast. It hands each device its address, its mask, which tells it how big its local network is, its default gateway, and its DNS server. And unusually, it fixes the port at both ends. The server listens on UDP sixty-seven. The client listens on UDP sixty-eight. Why fix the client\'s door too? A device with no address yet can\'t offer a temporary port, so the server answers to a door everyone agreed on in advance.',
          cues: { dhcp: 'dhcp', stay: 'stay', everything: 'everything', udp2: 'udp', fixed: 'fixed', bcast2: 'broadcast', address: 'address', mask: 'mask', gateway: 'gateway', dns2: 'dns', both2: 'both', sixtyseven: 'sixty-seven', sixtyeight: 'sixty-eight', why2: 'why', yet: 'yet', temporary: 'temporary', ans2: 'answers', everyone: 'everyone', agreed: 'agreed', second: 'second' },
        },
        // b3
        {
          say: 'I want you to watch a new exam-room PC join. It has no address yet, so it starts with a broadcast: a message to every device on the local network. That\'s Discover. It goes from address all zeros, which means no address yet, port sixty-eight, to the everyone address, all two fifty-fives, port sixty-seven. Is there a DHCP server here?',
          cues: { examroom: 'exam-room', broadcast: 'broadcast', every: 'every', discover: 'discover', zeros: 'zeros', fiftyfives: 'fifty-fives', here: 'here' },
        },
        // b4
        {
          say: 'Offer: a server answers, on port sixty-eight: you can have dot one hundred. Request: the PC broadcasts, I\'ll take it, so any other server that made an offer knows it wasn\'t chosen. And Acknowledge: the server confirms, and the PC starts using the address. Discover, Offer, Request, Acknowledge: DORA.',
          cues: { offer: 'offer', request: 'request', broadcasts: 'broadcasts', other: 'other', chosen: 'chosen', acknowledge: 'acknowledge', using: 'using', dora: 'dora', hundred: 'hundred', o68: 'sixty-eight' },
        },
        // b5
        {
          say: 'Keep one word from that: broadcast. Ordinary one-to-one traffic, like a web request, is called unicast. A broadcast goes to every device on the local network, and routers don\'t pass it on. That\'s why a DHCP server on another network needs a router set up as a DHCP relay, which passes the request on to the server. In Lab eleven, you\'ll watch an ARP broadcast flood the clinic and stop at R1. Part two covers all four traffic types.',
          cues: { bc5: 'broadcast', unicast: 'unicast', routers: 'routers', another: 'another', relay: 'relay', four: 'four', keep: 'keep', passes: 'passes', eleven: 'eleven', flood: 'flood' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: DNS is fifty-three, UDP for lookups and TCP for zone transfers. DHCP is UDP sixty-seven for the server and sixty-eight for the client: Discover, Offer, Request, Acknowledge.' },
      ],
    },
    {
      id: 'ntp',
      title: 'Time: NTP 123',
      page: 'core-services',
      visual: {
        kind: 'anim',
        name: 'ntp-time',
        door: 'UDP 123 · NTP',
        ms: '≈ ms',
        pill: '1 · 2 · 3, keep time',
        strata: ['0 · atomic clock / GPS', '1 · a server wired to it', '2 · learns from 1'],
        lab: { text: 'Lab 13', records: 'plays the top clock', step: '+1' },
        reasons: ['Logs', 'Logins', 'Certificates'],
        logs: ['firewall', 'switch', 'server'],
        skew: '± 5 min',
        puzzle: {
          chips: ['HTTP page ✓', 'other PCs ✓', 'DNS ✓'],
          clock: 'Jan 2001',
          cert: ['Certificate valid from 2025', 'Laptop clock: Jan 2001 ≠'],
          // b4 «sync»: the clock line retypes to this
          fixed: ['Laptop clock: ', 'today'],
          notValid: 'not yet valid',
          spotted: 'HTTPS fails · HTTP works',
          share: 'what do they share?',
        },
      },
      beats: [
        // b0
        {
          say: 'Third quiet service: time. NTP, the Network Time Protocol, on UDP one twenty-three, keeps every clock in sync, usually to within a few milliseconds. Memory aid: one, two, three, keep time.',
          cues: { time: 'time', ntp: 'ntp', sync: 'sync', milliseconds: 'milliseconds', memory: 'memory' },
        },
        // b1
        {
          say: 'It works as a ladder of strata. Stratum zero is a reference clock, an atomic clock or a GPS receiver. A stratum one server is wired directly to one. A stratum two server learns its time from stratum one, and so on down. In Lab thirteen, Records plays the clinic\'s top clock, and R1, learning from it, ends up one step down, at stratum two.',
          cues: { strata: 'strata', zero: 'zero', st1: 'one', st2: 'two', down: 'down', thirteen: 'thirteen', records: 'records', r1: 'r1', learning: 'learning', step: 'step' },
        },
        // b2
        {
          say: 'Why should a network tech care about a few seconds? Three reasons. Logs: when an incident spans a firewall, a switch and a server, you line their logs up by time, and wrong clocks scramble the story. Logins: work-account logins on a Windows network fail if a computer\'s clock is more than five minutes off. And certificates, which brings me to a puzzle.',
          cues: { care: 'care', three: 'three', logs: 'logs', incident: 'incident', line: 'line', scramble: 'scramble', logins: 'logins', five: 'five', certificates: 'certificates', puzzle: 'puzzle', windows: 'windows' },
        },
        // b3 (spoken guess G3, answered in b4)
        {
          say: 'A vet\'s laptop comes back from repair, and suddenly every secure website says your connection is not private. Plain HTTP pages load fine. Other PCs are fine. DNS works. So which of today\'s services is broken on that laptop?',
          cues: { repair: 'repair', private: 'private', plain: 'plain', other: 'other', dns: 'dns', broken: 'broken' },
        },
        // b4
        {
          say: 'Time. The repair shop replaced the motherboard battery, and the clock now says January, two thousand one. HTTPS checks every certificate\'s dates against the local clock, so every certificate looks not yet valid. Turn on automatic time, let NTP sync, and every site works again. If you spotted that only HTTPS failed and asked what all HTTPS sites share, that\'s real troubleshooting.',
          cues: { time4: 'time', battery: 'battery', january: 'january', dates: 'dates', valid: 'valid', sync4: 'sync', works: 'works', spotted: 'spotted', share: 'share', troubleshooting: 'troubleshooting' },
          sfx: [['chime', 'works']],
        },
      ],
    },
    {
      id: 'log-final',
      title: 'Reading Dana\'s log',
      visual: {
        kind: 'anim',
        name: 'log-read',
        mode: 'final',
        // entry 0 is the fixed booking line; entries 1–4 are on screen only (never spoken in full)
        entries: [
          { action: 'ALLOW', proto: 'TCP', src: '192.168.10.11:51544', dst: '10.20.1.10:443' },
          { action: 'DENY', proto: 'TCP', src: '198.51.100.77:50211', dst: '203.0.113.1:3389', brackets: { src: 'internet stranger', dst: 'clinic (R1)', port: '3389 = RDP' }, verdict: 'blocked (good)' },
          { action: 'DENY', proto: 'TCP', src: '198.51.100.77:50290', dst: '203.0.113.1:445', brackets: { port: '445', win: '445 = SMB' }, verdict: 'blocked (good)' },
          { action: 'ALLOW', proto: 'UDP', src: '192.168.10.10:50877', dst: '1.1.1.1:53', brackets: { src: ':50877 temporary', port: 'UDP 53 = DNS' }, verdict: 'allowed', tag: 'part 2' },
          { action: 'DENY', proto: 'TCP', src: '192.168.10.12:50133', dst: '198.51.100.10:23', brackets: { src: 'ExamRoom', port: '23 = Telnet' }, verdict: 'blocked', chip: '→ SSH 22' },
        ],
        // phone summaries, in words (never "denied ✓")
        summaries: ['443 · HTTPS · allowed', '3389 · RDP probe · blocked (good)', '445 · SMB probe · blocked (good)', '53 · DNS to 1.1.1.1 · allowed', '23 · Telnet out · blocked'],
        rule: 'Allow TCP to … port 443',
        fixedTag: 'fixed ✓ · the 9:05 ticket',
        band0: '443 = HTTPS to the booking server',
        tray: { title: 'learned today', ports: ['20', '21', '22', '23', '25', '53', '67', '68', '69', '80', '123', '443', '445', '587', '3389'] },
      },
      beats: [
        // b0
        {
          say: 'Let\'s finish where we started, with Dana\'s firewall log, because by now you can read all of it. Here are four more lines from Monday.',
          cues: { finish: 'finish', read: 'read', four: 'four' },
        },
        // b1
        {
          say: 'Line one. From a stranger on the internet, to the clinic\'s address on the internet, on TCP thirty-three eighty-nine. That\'s someone knocking on Remote Desktop, hoping it\'s open. Denied, and it should stay denied.',
          cues: { l1: 'one', stranger: 'stranger', inet: 'internet#2', thirtythree: 'thirty-three', knocking: 'knocking', denied: 'denied' },
        },
        // b2
        {
          say: 'Line two. The same stranger, now trying TCP four forty-five. Padlock or folder? Folder: Windows file sharing, the WannaCry door. Denied. Good.',
          cues: { l2: 'two', fortyfive: 'forty-five', padlock: 'padlock', fold2: 'folder#2', wannacry: 'wannacry', good: 'good' },
        },
        // b3
        {
          say: 'Line three. Records, from a temporary port, to an outside address on UDP fifty-three. That\'s a DNS lookup going out, and it\'s allowed. That address, one dot one dot one dot one, is a special one. We\'ll meet it again in part two.',
          cues: { l3: 'three', temporary: 'temporary', fiftythree: 'fifty-three', allowed: 'allowed', special: 'special', pt2: 'two' },
        },
        // b4
        {
          say: 'Line four. ExamRoom, trying to reach a server on the internet, on TCP twenty-three. That\'s Telnet: a plain-text login leaving the building. Dana\'s policy blocks it, and she\'ll go and find out who\'s using Telnet, and move them to SSH.',
          cues: { l4: 'four', examroom: 'examroom', twentythree: 'twenty-three', plaintext: 'plain-text', blocks: 'blocks', find: 'find', ssh: 'ssh' },
        },
        // b5
        {
          say: 'Look at what you can do now. Read any log line, write a rule against the right port, and name the service behind most of the numbers on the list.',
          cues: { look: 'look', log: 'log', rule: 'rule', name: 'name' },
          sfx: [['chime', 'name']],
        },
      ],
    },
    {
      id: 'next1',
      title: 'Part one, done',
      noIntro: true,
      visual: { kind: 'anim', name: 'part-map', ...CHAPTER_1_4_MAP, current: 0, doneCues: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'], moveCue: 'move', nextItemCues: ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7'] },
      beats: [
        // b0
        {
          say: 'Here\'s the map again. Today: ports and the reply swap, the IP types, remote access, moving files, web and email, and the three quiet services. All done.',
          cues: { here: 'map', d1: 'ports', d2: 'swap', d3: 'types', d4: 'remote', d5: 'files', d6: 'email', d7: 'quiet', done: 'done' },
          sfx: [['chime', 'done']],
        },
        // b1
        {
          say: 'Next class, part two: monitoring with SNMP and syslog, directories and databases, voice calls, tunnels, the four traffic types, the secure pairs, and the whole port list in one place.',
          cues: { move: 'next', n1: 'monitoring', n2: 'directories', n3: 'voice', n4: 'tunnels', n5: 'four', n6: 'secure', n7: 'list' },
        },
      ],
    },
    {
      id: 'homework1',
      title: 'Homework',
      visual: {
        videoShort: { 2: 'Watching, tunnels, traffic types' },
        kind: 'anim',
        name: 'class-plan',
        mode: 'homework',
        rowCues: ['p', 'l11', 'next'],
        pagesDesc: [['Port pair p1', 'pair'], ['TCP or UDP p2', 'table'], ['DORA p6', 'dhcp']],
        lineCues: { l11: { desc: 'd11', opens: 'o11' } },
        previewRows: true,
        labDesc: LAB_DESC_1_4,
        // component change 2: a numbered checklist under the rows that types on the spoken words. The panel's outline
        // draws on «slowly» (b0); its title appears with the Lab 11 row's description on «forty-five→d11» (desktop only);
        // note line 3's slot outlines on «step» and the note glows on «udp».
        labPanel: {
          lab: 'ch1-4-every-door-has-a-number',
          title: 'What you\'ll catch in Lab 11',
          items: [['1 · Inventory Records\' services', 'inventory'], ['2 · HTTPS + HTTP: the port pair', 'https'], ['3 · FTP login on 21', 'ftp'], ['4 · TFTP backup of R1', 'tftp'], ['5 · A ping and a broadcast: no ports', 'broadcast']],
          notes: [['→ saves brightwater-1-4-ports.pkt', 'copy'], ['(Lab 12 opens it)', 'copy'], ['Step 1\'s syslog port: page 2', 'syslog']],
          outlineCue: 'slowly',
          titleCue: 'd11',
          noteSlotCue: 'step',
          glowCue: 'udp',
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework: read the first six pages of the chapter. The port pair, the TCP or UDP table on page two, and the DHCP steps are all there to study slowly.',
          cues: { class: 'class', p: 'six', pair: 'pair', table: 'table', dhcp: 'dhcp', slowly: 'slowly' },
        },
        // b1
        {
          say: 'Then Lab eleven, Every Door Has a Number, linked in the homework list under this video, about forty-five minutes. You\'ll take an inventory of the Records server\'s services, then catch HTTPS, FTP, TFTP, a ping and a broadcast on the wire, and read the ports in each. It opens the file Lab ten saved, and saves its own copy for Lab twelve. Its first step also asks for one port from part two, syslog\'s: you\'ll find it in the table on page two, with the other UDP services.',
          cues: { l11: 'eleven', d11: 'forty-five', inventory: 'inventory', https: 'https', ftp: 'ftp', tftp: 'tftp', broadcast: 'broadcast', o11: 'opens', copy: 'copy', step: 'step', syslog: 'syslog\'s', udp: 'udp' },
        },
        // b2
        {
          say: 'Then come back for part two: monitoring, tunnels, and who gets the packet. I\'ll see you there.',
          cues: { next: 'two', packet: 'packet' },
        },
      ],
    },
  ],
}

export default LESSON_1_4
