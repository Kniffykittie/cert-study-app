// Narrated video lesson for chapter 1.1 (the OSI model). An ORIGINAL script written for listening, in a conversational
// explainer tone (history, real numbers, what is actually on the wire), not the chapter read aloud.
//
// LESSON TEMPLATE (version 2, agreed 2026-12-07 after two reviewer passes): every scene has ONE purpose-built "hero"
// animation (visual { kind: 'anim', name } → src/components/guide/LessonAnims.js) instead of notes or cards. Rules:
// - At most one main thing moving at a time; nothing appears before the narrator says it (use cues).
// - No cards while the narrator talks about something else. Exam tips, chapter pages and Packet Tracer labs go in a PIN
//   beat at the end of a scene: { pin: { type: 'exam' | 'page' | 'lab', page?, lab? }, say }. EVERY pin is NARRATED (user,
//   2026-12-07: "make sure the narrator is reading those things as they come up") and the card shows exactly what is said
//   (exam pins drop the leading "On the exam:"). Page pins say the page number; lab pins say the lab number and name.
//   A pin with no `say` falls back to a silent card held for pinSeconds; don't write new ones.
// - A question from Dana is set up by the narrator and shown as Dana's speech bubble inside the animation.
// - Subtitles show one short phrase at a time; the full transcript sits under the player.
// - Sound effects only for physical events and payoffs: beat.sfx = [[kind, cueKey, delaySeconds?]] with kind whoosh | click |
//   thud | freeze | tick | pop | buzz | chime (chime = a payoff landing, e.g. a ✓).
// - Scene entry: fade-through by default; visual.enter 'cut' when the scene opens on the same picture; 'match' when it opens
//   on the previous scene's hero object exactly where it ended (the X-ray opens on the wrap scene's finished frame).
// - beat.cues = { key: 'word' | 'word#2' (2nd time it's spoken) | seconds }. The scene's animation reads those keys.
// Narration rules: spell numbers as spoken, say "switch one" not SW1, never name colours (themes change them), explain a
// label before it appears, one idea per beat, and say a term out loud before it appears on screen.
// FULL VIDEO (approved outline, 2026-12-07): built in two halves, each reviewed (motion designer + two learners) before the
// next. First half = the preview's opening + layer 1, layer 2, switch learning, ARP. Second half = layer 3 (routing table,
// default gateway, TTL), the hop, layer 4 (ports, TCP handshake and resends, UDP), layers 5–7, wrapping + X-ray as a recap
// of every layer, unwrapping at the server, troubleshooting by layer, the ticket solve, OSI vs TCP/IP, and a final recap.
// Something to do every 1–2 minutes: `predict` beats (tap an answer, see why) plus scene pause `question`s.

const LESSON_1_1 = {
  id: 'np-1-1',
  version: 2,
  title: 'The OSI Model: Following One Click Through Seven Layers',
  blurb: 'Where the seven-layer model came from, what each layer actually adds to your data, how switches, ARP, routers, ports, and TCP do their jobs, how a server unwraps it all, and how to use the layers to find a fault fast.',
  minutes: 25,
  scenes: [
    {
      id: 'open',
      title: 'One click',
      noIntro: true,
      page: 'why',
      visual: { kind: 'anim', name: 'click-open' },
      beats: [
        { say: 'Every time you load a web page, your computer does something slightly absurd.', cues: { click: 'load' }, sfx: [['tick', 'click']] },
        {
          say: 'It takes one tiny request, "show me this page," and wraps it in envelope after envelope: a letter, mailed inside a box, inside a crate, inside a shipping container.',
          cues: { req: 'request', let: 'letter', box: 'box', crate: 'crate', ship: 'container' },
          sfx: [['pop', 'req'], ['click', 'box'], ['click', 'crate'], ['thud', 'ship']],
        },
        {
          say: 'Every layer of wrapping has its own job, its own address, and its own rules. Off it goes. At the far end, the server unwraps it in reverse: container, crate, box, and finally the letter. All in a few thousandths of a second.',
          cues: { job: 'job', addr: 'address', rules: 'rules', go: 'off', c1: 'container', c2: 'crate', c3: 'box', c4: 'letter', ms: 'thousandths' },
          sfx: [['whoosh', 'go'], ['tick', 'c1'], ['tick', 'c2'], ['tick', 'c3'], ['pop', 'c4']],
        },
        {
          say: 'On your first morning at Brightwater Veterinary Clinic, Dana drops a ticket on your desk. The front desk can\'t open patient records.',
          cues: { clinic: 'brightwater', ticket: 'ticket' },
          sfx: [['whoosh', 'ticket']],
        },
        {
          say: 'Is it the cable? The switch? The server? Somewhere in those layers of wrapping, something broke.',
          cues: { q1: 'cable', q2: 'switch', q3: 'server', broke: 'broke' },
          sfx: [['pop', 'q1'], ['pop', 'q2'], ['pop', 'q3']],
          predict: { id: 'ticket-guess', q: 'Your first day. Where would you look first?', options: ['The cable', 'The switch', 'The server'], answer: null, reveal: 'Hold on to that guess. We\'ll check it at the end of the video.' },
        },
        { say: 'By the end of this video, you\'ll know exactly where to look, and more importantly, why. Let\'s go.', cues: { look: 'look', wrapup: 'go' }, sfx: [['whoosh', 'wrapup']] },
      ],
    },
    {
      id: 'title',
      title: 'The OSI model',
      noIntro: true,
      visual: { kind: 'anim', name: 'title', kicker: 'Network+ · Chapter 1.1', title: 'The OSI Model', sub: 'Almost everything else in Network+ hangs off it.' },
      beats: [
        { say: 'This is chapter one point one: the OSI model. It\'s the first chapter for a reason. Almost everything else in Network+ hangs off it.', cues: { almost: 'almost' }, sfx: [['whoosh', '#0']] },
      ],
    },
    {
      id: 'roadmap',
      title: 'The plan',
      visual: {
        kind: 'anim',
        name: 'ladder',
        items: [
          { n: 1, label: 'the wire', page: 'l1' },
          { n: 2, label: 'frames', page: 'l2' },
          { n: 3, label: 'packets', page: 'l3' },
          { n: 4, label: 'ports', page: 'l4' },
        ],
      },
      beats: [
        {
          say: 'Here\'s the plan. First, why anyone bothered to invent a seven-layer model. Then we climb it, rung by rung: the physical wire, frames, packets, and the ports that steer data to the right app.',
          cues: { why: 'why', top: 'seven-layer', r1: 'wire', r2: 'frames', r3: 'packets', r4: 'ports' },
          sfx: [['tick', 'r1'], ['tick', 'r2'], ['tick', 'r3'], ['tick', 'r4']],
        },
        {
          say: 'Then we follow one request all the way down and back up, and use what we\'ve learned on Dana\'s ticket.',
          cues: { down: 'down', up: 'up', ticket: 'ticket' },
        },
      ],
    },
    {
      id: 'history',
      title: 'Why layers? The vendor islands',
      short: 'Why layers?',
      page: 'why',
      visual: { kind: 'anim', name: 'vendor-islands' },
      beats: [
        {
          say: 'Rewind to the nineteen seventies. If you bought computers from IBM, you used IBM\'s networking. DEC, the Digital Equipment Corporation, had its own. Xerox had its own.',
          cues: { seventies: 'seventies', ibm: 'ibm', dec: 'dec', xerox: 'xerox' },
        },
        {
          say: 'Each one worked fine, as long as everything came from the same company. Try to connect an IBM machine to a DEC machine, and they just didn\'t understand each other.',
          cues: { fine: 'fine', connect: 'connect', didnt: 'didnt' },
          sfx: [['buzz', 'didnt']],
        },
        {
          say: 'Different cables. Different addresses. Different rules for who gets to talk.',
          cues: { cables: 'cables', addresses: 'addresses', rules: 'rules' },
          sfx: [['tick', 'cables'], ['tick', 'addresses'], ['tick', 'rules']],
        },
        {
          say: 'So, starting in the late seventies, the International Organization for Standardization worked on a common model, and in nineteen eighty-four it published it: the Open Systems Interconnection reference model. OSI.',
          cues: { late: 'seventies', model: 'model', pub: 'eightyfour', open: 'open', osi: 'osi' },
          sfx: [['click', 'osi']],
        },
        {
          say: 'Here\'s the twist. The software protocols built for OSI mostly lost. The network that grew into the internet had already switched to a different family, TCP/IP, back in nineteen eighty-three.',
          cues: { proto: 'protocols', lost: 'lost', inet: 'internet', tcp: 'tcpip', y83: 'eightythree' },
          sfx: [['thud', 'tcp']],
        },
        {
          say: 'But the model itself, the map of seven layers, won. Engineers still use it every day to describe where a problem lives.',
          cues: { map: 'map', won: 'won', probl: 'problem' },
          sfx: [['whoosh', 'map'], ['pop', 'probl']],
        },
        {
          say: 'On the exam: OSI is a reference model, a shared vocabulary, not software you install. Real networks run TCP/IP.',
          pin: { type: 'exam', text: 'OSI is a reference model, a shared vocabulary, not software you install. Real networks run TCP/IP.' },
        },
      ],
    },
    {
      id: 'seven',
      title: 'Seven layers, one job each',
      page: 'glance',
      visual: { kind: 'anim', name: 'osi-stack' },
      beats: [
        {
          say: 'So what is the model? Seven layers, numbered from the bottom up: physical, data link, network, transport, session, presentation, and application.',
          cues: { build: 'numbered', n1: 'physical', n2: 'data', n3: 'network', n4: 'transport', n5: 'session', n6: 'presentation', n7: 'application' },
          predict: { id: 'cable-layer', q: 'A copper network cable. Which layer is it?', options: ['Layer 1', 'Layer 2', 'Layer 3', 'Layer 7'], answer: 0, reveal: 'Layer 1, physical: the cables, light, and radio that carry the bits.' },
        },
        {
          say: 'Layer one is the physical stuff: copper, light, and radio waves.',
          cues: { l1: 'one', cu: 'copper', li: 'light', ra: 'radio' },
        },
        {
          say: 'Layer seven, at the top, is closest to you: the network services your apps use, like the web.',
          cues: { l7: 'seven', web: 'web' },
        },
        {
          say: 'Here\'s a question Dana asks every new tech, and it\'s a good one: why split networking into seven layers at all?',
          cues: { ask: 'question', q: 'why' },
          sfx: [['pop', 'q']],
        },
        {
          say: 'Because each layer does one job, and doesn\'t care how the others do theirs. Your browser works the same over Wi-Fi, copper, or fiber. Swap the bottom layer, and the top never notices.',
          cues: { job: 'job', wifi: 'wifi', cu2: 'copper', fi: 'fiber', calm: 'notices' },
          sfx: [['tick', 'wifi'], ['tick', 'cu2'], ['tick', 'fi'], ['chime', 'calm', 0.15]],
        },
        {
          say: 'Layers five and six mostly ride along quietly. The ones you\'ll lean on most are one through four, plus seven.',
          cues: { quiet: 'five', main: 'lean' },
        },
        {
          say: 'That\'s why people in this field talk in layer numbers. "It\'s a layer one problem" means: check the cable first.',
          cues: { one: 'problem', cable: 'cable' },
          sfx: [['buzz', 'one']],
        },
        {
          say: 'On the exam: many questions really ask one thing. Which layer is this? Put the device, the address, or the symptom on the right layer, and the answer follows.',
          pin: { type: 'exam', text: 'Many questions really ask one thing: which layer is this? Put the device, address, or symptom on the right layer and the answer follows.' },
        },
      ],
      question: {
        type: 'ordering',
        q: 'Your turn. Put the seven layers in order, from layer one at the bottom to layer seven at the top.',
        items: ['Physical', 'Data link', 'Network', 'Transport', 'Session', 'Presentation', 'Application'],
        why: 'Bottom to top: 1 Physical, 2 Data link, 3 Network, 4 Transport, 5 Session, 6 Presentation, 7 Application.',
        page: 'glance',
      },
    },
    {
      id: 'layer1',
      title: 'Layer 1: just bits',
      page: 'l1',
      visual: { kind: 'anim', name: 'layer-one' },
      beats: [
        {
          say: 'Let\'s climb. Layer one, physical, has exactly one job: move bits, the ones and zeros, from one device to the next.',
          cues: { one: 'one', bits: 'bits', next: 'next' },
          sfx: [['whoosh', 'bits']],
        },
        {
          say: 'On copper, a one and a zero are two different voltages. On fiber, they\'re flashes of light. Over Wi-Fi, they\'re tiny changes in a radio wave.',
          cues: { cu: 'copper', fi: 'fiber', wi: 'wifi' },
          sfx: [['tick', 'cu'], ['tick', 'fi'], ['tick', 'wi']],
        },
        {
          say: 'Layer one has no idea what the bits mean. It doesn\'t read addresses. It just moves the signal.',
          cues: { idea: 'idea', addr: 'addresses', sig: 'signal' },
        },
        {
          say: 'That makes a hub a layer one device. Picture PC A sending some data to PC B, through a hub.',
          cues: { hub: 'hub', send: 'sending' },
          predict: { id: 'hub', multi: true, q: 'PC A sends data to PC B through the hub. Which PCs receive it?', options: ['PC B', 'PC C', 'PC D'], answer: [0, 1, 2], reveal: 'All three. A hub can\'t read addresses, so it repeats everything out of every other port.' },
        },
        {
          say: 'A hub takes whatever comes in on one port, and repeats it out of every other port, to everyone.',
          cues: { comes: 'comes', rep: 'repeats', every: 'everyone' },
          sfx: [['whoosh', 'rep']],
        },
        {
          say: 'The same goes for cables, connectors, and repeaters. And there\'s one thing you\'ll check a hundred times a week: the link light. Light on means layer one is alive. Light off means nothing above it can work.',
          cues: { cab: 'cables', con: 'connectors', rptr: 'repeaters', link: 'link', on: 'on', off: 'off', above: 'above' },
          sfx: [['click', 'on'], ['buzz', 'off']],
        },
        {
          say: 'On the exam: hubs, repeaters, cables, and connectors are layer one. They move bits without reading a single address.',
          pin: { type: 'exam' },
        },
      ],
    },
    {
      id: 'layer2',
      title: 'Layer 2: frames and MAC addresses',
      short: 'Layer 2: frames',
      page: 'l2',
      visual: { kind: 'anim', name: 'frame-anatomy' },
      beats: [
        {
          say: 'Layer two, data link, is where bits become frames. A frame is a package with a header at the front, the data in the middle, and a check at the very end.',
          cues: { two: 'two', frames: 'frames', hdr: 'header', data: 'data', chk: 'check' },
          sfx: [['click', 'hdr'], ['click', 'chk']],
        },
        {
          say: 'The header carries two hardware addresses: where the frame is going, and where it came from. These are MAC addresses. Every network card has one, set at the factory.',
          cues: { going: 'going', came: 'came', mac: 'mac', card: 'card', fac: 'factory' },
        },
        {
          say: 'A MAC address is forty-eight bits, written as twelve hexadecimal digits. Hexadecimal counts zero to nine, then A to F, so one digit stands for four bits.',
          cues: { bits48: 'fortyeight', twelve: 'twelve', hex: 'hexadecimal#2', af: 'f', four: 'four' },
        },
        {
          say: 'The first half usually identifies the company that made the card. The second half is a number that company gives that one card.',
          cues: { first: 'first', made: 'made', second: 'second', one: 'one' },
          sfx: [['tick', 'first'], ['tick', 'second']],
        },
        {
          say: 'One special address, all F\'s, means everyone. That\'s a broadcast.',
          cues: { allf: 'fs', every: 'everyone', bc: 'broadcast' },
          predict: { id: 'bcast', q: 'A frame is sent to the broadcast address, all F\'s. Who has to read it?', options: ['Only the switch', 'Only the records server', 'Every device on the local network'], answer: 2, reveal: 'Every device on the local network.' },
        },
        {
          say: 'Every device on the local network has to stop and read it.',
          cues: { read: 'read' },
          sfx: [['whoosh', 'read']],
        },
        {
          say: 'And the check at the end, the frame check sequence, is a math fingerprint of the whole frame. The sender works it out before the frame leaves.',
          cues: { fcs: 'sequence', fp: 'fingerprint', leaves: 'leaves' },
          sfx: [['whoosh', 'leaves'], ['buzz', 'leaves', 1.5]],
          predict: { id: 'fcs', q: 'On the way, one bit gets damaged. What does the receiver do?', options: ['Fixes the bit', 'Throws the frame away', 'Passes it on anyway'], answer: 1, reveal: 'It throws the frame away. Ethernet doesn\'t repair frames; a higher layer can ask for the data again.' },
        },
        {
          say: 'The receiver works out the fingerprint again. One damaged bit, and it won\'t match, so the frame gets quietly thrown away.',
          cues: { again: 'again', nomatch: 'match', drop: 'thrown' },
          sfx: [['buzz', 'nomatch'], ['thud', 'drop', 0.6]],
        },
        {
          say: 'Want to go deeper? MAC addresses up close is on page five of this chapter. It shows how the forty-eight bits are built, and who hands them out.',
          pin: { type: 'page', page: 'mac', at: 'top' },
        },
      ],
    },
    {
      id: 'switch',
      title: 'How a switch learns',
      page: 'switch',
      visual: { kind: 'anim', name: 'switch-learn' },
      beats: [
        {
          say: 'A switch is a layer two device, and it\'s a lot smarter than a hub. It reads the destination MAC address, and sends the frame only where it needs to go.',
          cues: { sw: 'switch', reads: 'reads', only: 'only' },
        },
        {
          say: 'But a brand new switch doesn\'t know where anyone is. Its MAC address table starts out empty.',
          cues: { table: 'table', empty: 'empty' },
          predict: { id: 'flood', multi: true, q: 'The table is empty. PC A sends a frame to PC B. Which PCs get it?', options: ['PC B', 'PC C', 'PC D'], answer: [0, 1, 2], reveal: 'All three, for now. The switch doesn\'t know where B is yet, so it floods the frame. Watch what it learns.' },
        },
        {
          say: 'So it learns by listening. When PC A sends a frame, the switch writes down the source address: A lives on port one.',
          cues: { send: 'sends', note: 'writes', port: 'one' },
          sfx: [['whoosh', 'send'], ['click', 'note']],
        },
        {
          say: 'It doesn\'t know where B is yet, so it floods the frame out of every other port. When B answers, the switch learns B\'s port too.',
          cues: { flood: 'floods', ans: 'answers', learnB: 'learns' },
          sfx: [['whoosh', 'flood'], ['click', 'learnB']],
          predict: { id: 'learned', multi: true, q: 'Now B\'s answer goes back to A. Which PCs get it?', options: ['PC A', 'PC C', 'PC D'], answer: [0], reveal: 'Only PC A. The switch already learned that A lives on port one.' },
        },
        {
          say: 'So the answer goes only to A. From then on, A and B talk privately, port to port.',
          cues: { onlyA: 'only', priv: 'privately' },
          sfx: [['whoosh', 'onlyA']],
        },
        {
          say: 'That table is the whole reason a switch beats a hub.',
          cues: { beats: 'beats' },
          sfx: [['chime', 'beats', 0.3]],
        },
        {
          say: 'On the exam: a switch learns from the source MAC address of each frame. A frame for an unknown address is flooded out of every port except the one it came in on.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
    },
    {
      id: 'arp',
      title: 'ARP: from an IP address to a MAC address',
      short: 'ARP',
      page: 'arp',
      visual: { kind: 'anim', name: 'arp-ask' },
      beats: [
        {
          say: 'First, the other kind of address. A MAC address is a network card\'s factory ID, and it only matters on the local network. An IP address is a layer three address, like a street address. The network gives it to a device, and it works across networks.',
          cues: { idMac: 'mac', local: 'local', idIp: 'ip', street: 'street', across: 'across' },
        },
        {
          say: 'Every device here has an IP address that starts the same way, so we\'ll just say the last part: point ten for the records server, point eleven for the front desk.',
          cues: { same: 'same', ten: 'ten', eleven: 'eleven' },
        },
        {
          say: 'Now the puzzle. The front desk PC knows the server\'s IP address, point ten. But to build a frame, it needs the server\'s MAC address. Where does that come from?',
          cues: { ip: 'ten', mac: 'mac', where: 'where' },
          sfx: [['pop', 'where']],
        },
        {
          say: 'It asks. ARP, the Address Resolution Protocol, sends a broadcast to everyone on the local network: who has point ten? Tell point eleven.',
          cues: { arp: 'arp', bc: 'broadcast', who: 'who', tell: 'tell' },
          sfx: [['whoosh', 'bc']],
          predict: { id: 'arp-who', q: 'Every device hears the question. Who answers?', options: ['Every device', 'Only the records server', 'The switch'], answer: 1, reveal: 'Only the device that owns .10. Everyone else ignores it.' },
        },
        {
          say: 'Every device hears it, but only the server answers, straight back to the PC: that\'s me, and here\'s my MAC address.',
          cues: { hears: 'hears', answers: 'answers', me: 'me' },
          sfx: [['whoosh', 'answers']],
        },
        {
          say: 'The PC writes the answer in its ARP cache, so it won\'t have to ask again for a while. Now the frame can go.',
          cues: { cache: 'cache', go: 'go' },
          sfx: [['click', 'cache'], ['chime', 'go', 0.2]],
        },
        {
          say: 'Quick check before we climb higher. Layer one moves bits. Layer two moves frames between neighbors, using MAC addresses. And ARP is the bridge from an IP address to a MAC address.',
          cues: { r1: 'one', r2: 'two', r3: 'arp' },
          sfx: [['pop', 'r1'], ['pop', 'r2'], ['pop', 'r3']],
        },
      ],
      question: {
        q: 'The front desk PC knows the records server\'s IP address, but not its MAC address. Both are on the same local network. What does the PC send first?',
        options: { A: 'An ARP request, broadcast to every device on the local network', B: 'A DNS query to look up the server\'s name', C: 'A frame addressed to the switch\'s own MAC address', D: 'A frame addressed to the default gateway\'s MAC address' },
        answer: 'A',
        explain: {
          A: 'Correct. ARP asks "who has this IP address?" as a broadcast, and the owner replies with its MAC address.',
          B: 'DNS turns names into IP addresses. The PC already has the IP address; it needs the MAC address.',
          C: 'A switch forwards frames without being their destination, so frames aren\'t addressed to it.',
          D: 'The gateway is only used for other networks. The server is on the same local network, so the PC needs the server\'s own MAC.',
        },
        page: 'arp',
      },
    },
    {
      id: 'layer3',
      title: 'Layer 3: across networks',
      short: 'Layer 3: routing',
      page: 'l3',
      visual: { kind: 'anim', name: 'ip-route' },
      beats: [
        {
          say: 'Layer two moves frames between neighbors on one local network. But the clinic\'s booking site lives out on the internet, on a different network. Getting there is the job of layer three, the network layer.',
          cues: { nb: 'neighbors', bk: 'booking', l3: 'three' },
          sfx: [['whoosh', 'bk']],
        },
        {
          say: 'Layer three uses IP addresses, and an IP address has two parts. The first part names the network, like a street. The last part names the device, like a house number.',
          cues: { ip: 'ip', two: 'two', st: 'street', hs: 'house' },
          sfx: [['click', 'st'], ['click', 'hs']],
        },
        {
          say: 'Every device on the front desk\'s network starts with the same three numbers: one ninety-two, one sixty-eight, ten. The booking site starts with two oh three, so it\'s on another network.',
          cues: { same: 'same', bks: 'booking', other: 'another' },
          sfx: [['buzz', 'other']],
        },
        {
          say: 'The PC can\'t reach another network on its own, so it sends the packet to its default gateway: the router.',
          cues: { gw: 'gateway', rtr: 'router' },
          sfx: [['whoosh', 'gw']],
        },
        {
          say: 'The router reads the destination IP address, and checks its routing table: a short list of networks, like the clinic\'s own network and its North branch, and where to send each one.',
          cues: { read: 'reads', tbl: 'table', list: 'list' },
          sfx: [['tick', 'list']],
        },
        {
          say: 'Two oh three isn\'t on the list, so it matches the last line: anything else goes to the internet. That line is called the default route.',
          cues: { last: 'last', inet: 'internet', dflt: 'default' },
          sfx: [['click', 'last'], ['whoosh', 'inet']],
        },
        {
          say: 'Every packet also carries a hop counter, called time to live. Each router it passes lowers it by one.',
          cues: { ttl: 'time', one: 'one' },
          sfx: [['tick', 'one', 1.3]],
          predict: { id: 'ttl', q: 'The packet left with a time to live of 64, and it crosses three routers in total. What does it read when it arrives?', options: ['64', '61', '3'], answer: 1, reveal: 'Sixty-one. Each router takes one off: 63, 62, 61.' },
        },
        {
          say: 'Sixty-one. And if the counter ever reaches zero, the router throws the packet away. So a packet can never loop forever, even when two routers point at each other by mistake.',
          cues: { done: 'sixty-one', zero: 'zero', loop: 'loop' },
          sfx: [['tick', '#7', 0.5], ['tick', '#7', 1.2], ['buzz', 'zero', 1.6]],
        },
        {
          say: 'On the exam: routers are layer three devices that join different networks, and the PDU at layer three is called a packet.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
    },
    {
      id: 'hop',
      title: 'Every hop, a new frame',
      page: 'l2',
      visual: { kind: 'anim', name: 'mac-hop' },
      beats: [
        {
          say: 'Here\'s the detail that cracks a lot of tickets. Back to the booking site, on another network, behind a router.',
          cues: { other: 'another', rtr: 'router' },
        },
        {
          say: 'The PC can\'t put the server\'s hardware address in the frame. It addresses the frame to the router instead, while the IP packet inside still says: deliver to the server.',
          cues: { cant: 'cant', go: 'router', ip: 'ip' },
          sfx: [['whoosh', 'go']],
          predict: { id: 'hop-change', q: 'At the router, the frame gets rebuilt for the next hop. What changes?', options: ['The MAC addresses', 'The IP addresses', 'Both of them'], answer: 0, reveal: 'The MAC addresses. A frame only lives for one hop; the IP packet inside keeps the same addresses end to end.' },
        },
        {
          say: 'At the router, the old Ethernet header comes off, and a brand new one goes on, addressed to the server.',
          cues: { off: 'off', on: 'new' },
          sfx: [['tick', 'off'], ['click', 'on'], ['pop', 'on', 0.35]],
        },
        {
          say: 'Then the frame makes its last hop. Hardware addresses change at every hop. The IP addresses normally stay the same, from end to end.',
          cues: { hop: 'last', mac: 'hardware', ipsame: 'ip' },
          sfx: [['whoosh', 'hop']],
        },
        {
          say: 'On the exam: a frame headed to another network carries the router\'s MAC address, not the server\'s.',
          pin: { type: 'exam', at: 'top', text: 'A frame headed to another network carries the router\'s MAC address. MAC addresses change at every hop; IP addresses stay the same end to end.' },
        },
      ],
      question: {
        q: 'The front desk PC sends a frame to a server on a different network. Which MAC address goes in the frame\'s destination field?',
        options: { A: 'The remote server\'s MAC address', B: 'The default gateway router\'s MAC address', C: 'The local switch\'s MAC address', D: 'The broadcast address FF-FF-FF-FF-FF-FF' },
        answer: 'B',
        explain: {
          A: 'The PC can\'t reach the remote server directly at layer 2; that MAC only matters on the server\'s own network.',
          B: 'Correct. The frame only travels to the next hop, the router. The IP packet inside still carries the server\'s IP address.',
          C: 'A switch forwards frames without being their destination; its MAC isn\'t used for traffic passing through it.',
          D: 'Broadcasts are for things like ARP requests, not for ordinary traffic to a known gateway.',
        },
        page: 'l2',
      },
    },
    {
      id: 'layer4',
      title: 'Layer 4: ports, TCP, and UDP',
      short: 'Layer 4: ports',
      page: 'l4',
      visual: { kind: 'anim', name: 'ports-tcp' },
      beats: [
        {
          say: 'Layer three gets the packet to the right computer. But one server can run lots of services at once: a website, email, file sharing. So which one gets the data? That\'s layer four, transport.',
          cues: { pc: 'computer', web: 'website', mail: 'email', file: 'file', which: 'which', l4: 'four' },
          sfx: [['whoosh', 'pc']],
        },
        {
          say: 'Layer four uses port numbers. If the IP address is the building, the port is the apartment door. Web pages use door eighty, or four forty-three when they\'re secure. Sending email uses twenty-five. File sharing, four forty-five.',
          cues: { port: 'port', bld: 'building', door: 'door', p80: 'eighty', p443: 'forty-three', p25: 'twenty-five', p445: 'forty-five' },
          sfx: [['click', 'p443'], ['click', 'p25'], ['click', 'p445']],
        },
        {
          say: 'Your side picks a temporary port too, a big number like fifty-one thousand, so the reply finds its way back to the right browser tab.',
          cues: { tmp: 'temporary', big: 'big', reply: 'reply' },
          sfx: [['whoosh', 'reply']],
        },
        {
          say: 'Layer four has two main protocols. TCP is the careful one. Before any data moves, it does a three-way handshake: SYN, short for synchronize, then SYN-ACK, then ACK, for acknowledge.',
          cues: { tcp: 'tcp', hs: 'handshake', syn: 'syn', synack: 'syn-ack', ack: 'ack' },
          sfx: [['tick', 'syn'], ['tick', 'synack'], ['tick', 'ack']],
        },
        {
          say: 'Then it numbers every piece of data, and the other side acknowledges what it got. If a piece goes missing, TCP sends it again.',
          cues: { num: 'numbers', acks: 'acknowledges', miss: 'missing', again: 'again' },
          sfx: [['buzz', 'miss'], ['whoosh', 'again'], ['chime', 'again', 1.2]],
        },
        {
          say: 'UDP skips all of that. No handshake, no acknowledgments, no resending. It just sends, which makes it faster and lighter.',
          cues: { udp: 'udp', no: 'no', just: 'just', fast: 'faster' },
          sfx: [['whoosh', 'just']],
          predict: { id: 'udp-call', q: 'A live video call loses one tiny piece of audio. Which is better?', options: ['TCP: resend the lost piece', 'UDP: skip the lost piece'], answer: 1, reveal: 'UDP. A resent piece would arrive seconds late, and hearing a word late only makes a live call worse, so live calls skip it and keep going.' },
        },
        {
          say: 'That\'s why web pages, email, and file transfers ride on TCP, while live calls and quick DNS lookups, on port fifty-three, ride on UDP.',
          cues: { tcpL: 'web', udpL: 'live', dns: 'dns' },
          sfx: [['pop', 'tcpL'], ['pop', 'udpL']],
          predict: { id: 'port-match', kind: 'match', q: 'Match each port to the service behind its door.', itemLabel: 'Port', items: ['25', '443', '53', '80', '445'], targets: ['Plain web pages', 'Secure web pages', 'Sending email', 'File sharing', 'DNS lookups'], answer: [2, 1, 4, 0, 3], reveal: 'Eighty is plain web and four forty-three is secure web. Twenty-five sends email, four forty-five is file sharing, and DNS lookups use fifty-three.' },
        },
        {
          say: 'On the exam: TCP is connection-oriented and reliable, with a handshake and acknowledgments. UDP is connectionless and best effort.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
      question: {
        q: 'A server runs a website, an email service, and file sharing. Which part of the incoming data tells it which service should get it?',
        options: { A: 'The destination port number', B: 'The destination IP address', C: 'The destination MAC address', D: 'The time to live' },
        answer: 'A',
        explain: {
          A: 'Correct. The port number (layer 4) picks the service, like an apartment number picks the door.',
          B: 'The IP address gets the packet to the right server, but every service on that server shares it.',
          C: 'The MAC address only gets the frame to the right network card on the local link.',
          D: 'The time to live is a hop counter that stops loops. It says nothing about the service.',
        },
        page: 'l4',
      },
    },
    {
      id: 'upper',
      title: 'Layers 5, 6, and 7',
      short: 'Layers 5–7',
      page: 'upper',
      visual: { kind: 'anim', name: 'upper-three' },
      beats: [
        {
          say: 'Above transport sit the top three layers, where the network meets your application. Real protocols often do all three jobs at once, but the exam asks about each one by name.',
          cues: { top: 'three', app: 'application', exam: 'exam' },
        },
        {
          say: 'Layer five, session, starts the conversation, keeps track of it, and ends it, a bit like the host of an online meeting. It can also keep save points, so a long transfer picks up where it stopped.',
          cues: { l5: 'five', start: 'starts', ends: 'ends', host: 'host', save: 'save', resume: 'picks' },
          sfx: [['click', 'save'], ['whoosh', 'resume']],
        },
        {
          say: 'Layer six, presentation, makes sure the data arrives in a form the other side can read: text encoding, image formats like JPEG, compression, and encryption.',
          cues: { l6: 'six', form: 'form', enc: 'encoding', jpg: 'jpeg', zip: 'compression', lock: 'encryption' },
          sfx: [['pop', 'enc'], ['pop', 'jpg'], ['pop', 'zip'], ['click', 'lock']],
        },
        {
          say: 'Layer seven, application, is the set of protocols that apps use to talk: HTTP for web pages, DNS for names, DHCP for addresses, and SMTP for email.',
          cues: { l7: 'seven', http: 'http', dns: 'dns', dhcp: 'dhcp', smtp: 'smtp' },
          sfx: [['pop', 'http'], ['pop', 'dns'], ['pop', 'dhcp'], ['pop', 'smtp']],
        },
        {
          say: 'Now a trick question that catches a lot of people.',
          cues: { trick: 'trick' },
          predict: { id: 'browser', q: 'Your web browser. Which layer is it at?', options: ['Layer 7', 'Layer 6', 'No layer at all'], answer: 2, reveal: 'No layer at all. The browser is a program. Layer seven is the protocol it speaks, like HTTP.' },
        },
        {
          say: 'On the exam: encryption, compression, and formats like JPEG are layer six. Layer seven is the protocol, like HTTP or DNS, never the program.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
    },
    {
      id: 'wrap',
      title: 'Watching a request get wrapped',
      short: 'Wrapping a request',
      page: 'encap',
      visual: { kind: 'anim', name: 'encap-lane' },
      beats: [
        {
          say: 'Let\'s watch the wrapping happen for real. The front desk\'s browser asks for the records page, so at layer seven, HTTP writes the request.',
          cues: { l7: 'seven', req: 'request' },
          sfx: [['pop', 'req']],
        },
        {
          say: 'Layers six and five mostly pass it along. Down at layer four, transport, it gets its first header: port numbers. Port eighty tells the server this is for its web service.',
          cues: { pass: 'six', l4: 'four', hdr4: 'header', p80: 'eighty' },
          sfx: [['click', 'hdr4']],
        },
        {
          say: 'Wrapping data in a header like this is called encapsulation, and the bundle gets a new name: a segment.',
          cues: { enc: 'encapsulation', nseg: 'segment' },
        },
        {
          say: 'Layer three adds the IP addresses: from the front desk, point eleven, to the records server, point ten. Now it\'s a packet.',
          cues: { l3: 'three', hdr3: 'addresses', a11: 'eleven', a10: 'ten', npkt: 'now' },
          sfx: [['click', 'hdr3']],
        },
        {
          say: 'Layer two adds the MAC addresses for the next hop, plus the frame check sequence at the very end. Now it\'s a frame.',
          cues: { l2: 'two', hdr2: 'adds', mac: 'mac', fcs: 'end', dmg: 'check', nfrm: 'now' },
          sfx: [['click', 'hdr2'], ['click', 'fcs']],
        },
        {
          say: 'So it\'s envelope, inside envelope, inside envelope. Then layer one turns the whole thing into pulses on the wire: ones and zeros.',
          cues: { e1: 'envelope', e2: 'envelope#2', e3: 'envelope#3', l1: 'one', bits: 'pulses', nbits: 'ones' },
          sfx: [['click', 'e1'], ['click', 'e2'], ['thud', 'e3'], ['whoosh', 'bits']],
        },
        {
          say: 'Your turn. Step through it yourself, and watch each header get added.',
          cues: { turn: 'turn' },
          tryit: { diagram: 'encap-stepper', page: 'encap', prompt: 'Tap through the steps and watch each layer add its header. (The stepper follows an HTTPS request on port 443; the layers work exactly the same way.) Press Continue when you\'re done.' },
        },
        {
          say: 'You\'ll do this for real in Lab four, Under the Hood. Packet Tracer\'s Simulation mode lets you open the packets from this exact request and see every layer.',
          pin: { type: 'lab', lab: 'ch1-1-under-the-hood' },
        },
      ],
    },
    {
      id: 'xray',
      title: 'X-ray: inside one frame',
      page: 'l2',
      visual: { kind: 'anim', name: 'frame-xray', enter: 'match' },
      beats: [
        {
          say: 'Now let\'s freeze the frame we just built, on the cable between the front desk PC and the switch, and look inside it.',
          cues: { freeze: 'freeze', inside: 'inside' },
          sfx: [['freeze', '#0', 1.45], ['whoosh', 'inside']],
          predict: { id: 'mac-bytes', kind: 'bytes', multi: true, q: 'These are the first fourteen bytes of the frame. Tap the six bytes that make up the destination MAC address.', options: ['00', '0c', '85', '9e', '22', '0a', '00', '0c', '85', '4a', '11', '0b', '08', '00'], answer: [0, 1, 2, 3, 4, 5], reveal: 'The first six. An Ethernet frame starts with the destination, then the source in the next six, then two bytes that say what\'s inside. Notice both addresses start 00:0C:85: the same maker\'s first half.' },
        },
        {
          say: 'The first fourteen bytes are the Ethernet header, and the first six of those are the destination MAC address, for this link.',
          cues: { hex: 'fourteen', six: 'six', dst: 'destination', link: 'link' },
        },
        {
          say: 'The records server is on the same local network, so that\'s the server\'s own network card.',
          cues: { note: 'records', card: 'card' },
        },
        {
          say: 'The next six bytes are the source: the front desk PC itself. Then two bytes that say what\'s inside. Here, it\'s IPv4.',
          cues: { src: 'source', typ: 'inside', here: 'here', v4: 'ipv4' },
        },
        {
          say: 'Inside the frame sits the packet, with the IP addresses: from point eleven to point ten.',
          cues: { pkt: 'packet', ipad: 'addresses', a11: 'eleven', a10: 'ten' },
        },
        {
          say: 'And inside that, the TCP segment, with destination port eighty: the web service on the records server.',
          cues: { seg: 'segment', dport: 'destination', p80: 'eighty' },
        },
      ],
    },
    {
      id: 'decap',
      title: 'Unwrapping at the server',
      short: 'Unwrapping',
      page: 'decap',
      visual: { kind: 'anim', name: 'decap-server' },
      beats: [
        {
          say: 'Now follow that frame to the records server, and watch it unwrap. That\'s called decapsulation. Each layer reads its own header, takes it off, and passes the rest up.',
          cues: { srv: 'server', unwrap: 'unwrap', dec: 'decapsulation', pass: 'up' },
          sfx: [['whoosh', 'srv']],
        },
        {
          say: 'Layer two checks the fingerprint at the end, and the destination MAC address. It\'s for me. A type field says IPv4 is inside, so up it goes.',
          cues: { fcs: 'fingerprint', mac: 'mac', me2: 'me', type: 'type', up2: 'up' },
          sfx: [['chime', 'me2'], ['whoosh', 'up2']],
        },
        {
          say: 'Layer three checks the destination IP address. That\'s me too. Its protocol field says TCP, so up to layer four.',
          cues: { ip: 'ip', me3: 'me', proto: 'protocol', up3: 'up' },
          sfx: [['chime', 'me3'], ['whoosh', 'up3']],
        },
        {
          say: 'Layer four reads destination port eighty, and hands the data to the web service. TCP sends back an acknowledgment.',
          cues: { port: 'port', p80: 'eighty', web: 'web', ack: 'acknowledgment' },
          sfx: [['click', 'p80'], ['whoosh', 'ack']],
        },
        {
          say: 'The web service reads the request and builds the records page. Then the reply makes the whole trip again, the other way.',
          cues: { req: 'request', page: 'page', reply: 'reply' },
          sfx: [['pop', 'page'], ['whoosh', 'reply']],
        },
        {
          say: 'The devices along the way unwrap too, but only as far as they need.',
          cues: { way: 'way', need: 'need' },
          predict: { id: 'switch-depth', q: 'A switch in the middle of the path. How far does it unwrap the frame?', options: ['Only the frame header: layer 2', 'Up to the IP packet: layer 3', 'All the way to the data'], answer: 0, reveal: 'Only the frame. A switch decides on MAC addresses. A router goes one layer deeper and reads the IP address.' },
        },
        {
          say: 'On the exam: each device decides at the highest layer it understands. A switch reads MAC addresses, a router reads IP addresses, and a firewall, which filters traffic, can read ports too.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
    },
    {
      id: 'troubleshoot',
      title: 'Troubleshooting by layer',
      short: 'Troubleshooting',
      page: 'troubleshoot',
      visual: { kind: 'anim', name: 'layer-detective' },
      beats: [
        {
          say: 'Here\'s where the model really pays off. Each layer depends on the ones below it. So a broken cable takes down the website just as surely as a crashed server does.',
          cues: { dep: 'depends', cable: 'cable', web: 'website', crash: 'crashed' },
          sfx: [['buzz', 'cable']],
        },
        {
          say: 'So you check in order. Bottom-up starts at the cable and climbs: best when you have no idea where the fault is. Top-down starts at the app: best when just one app is failing. Divide and conquer starts in the middle, usually with a ping, a quick are-you-there test at layer three.',
          cues: { bu: 'bottom-up', td: 'top-down', dc: 'divide', ping: 'ping' },
          sfx: [['whoosh', 'bu'], ['whoosh', 'td'], ['whoosh', 'dc']],
        },
        {
          say: 'And symptoms point to layers. No link light? Layer one.',
          cues: { sym: 'symptoms', link: 'link', l1: 'one' },
          sfx: [['click', 'l1']],
        },
        {
          say: 'Ping works, but the web page won\'t load? Look at layers four to seven: a blocked port, or a service that\'s down.',
          cues: { pw: 'works', l47: 'four', port: 'port', svc: 'service' },
          sfx: [['click', 'l47']],
        },
        {
          say: 'It works by IP address, but not by name?',
          cues: { ipok: 'ip', name: 'name' },
          predict: { id: 'dns', q: 'It works by IP address, but not by name. What\'s broken?', options: ['DNS', 'The cable', 'ARP'], answer: 0, reveal: 'DNS, the service that turns names into IP addresses. The cable is fine, because the IP address works.' },
        },
        {
          say: 'That\'s DNS, at layer seven.',
          cues: { dns: 'dns' },
          sfx: [['click', 'dns']],
        },
        {
          say: 'Try one yourself.',
          cues: { try: 'try' },
          predict: { id: 'subnet', q: 'A PC reaches the printers on its own network, but nothing on any other network. Which layer do you check first?', options: ['Layer 1: the cable', 'Layer 3: its gateway, mask, and routes', 'Layer 7: DNS'], answer: 1, reveal: 'Layer three. Local traffic works, so the cable and the switch are fine. Leaving the network is layer three\'s job, so check the default gateway first.' },
        },
        {
          say: 'On the exam: fix the lowest broken layer first. A fault at layer one breaks every layer above it.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
      question: {
        q: 'One app on a PC won\'t connect, while every other app on the same PC works normally. Which troubleshooting approach fits best?',
        options: { A: 'Top-down, starting at the application', B: 'Bottom-up, starting at the cable', C: 'Replace the network cable first', D: 'Restart the switch the PC is connected to' },
        answer: 'A',
        explain: {
          A: 'Correct. Other apps work, so the lower layers are fine. Start where the problem is: the app, its port, and its service.',
          B: 'Bottom-up is a good default when you have no idea where the fault is. Here the working apps already prove layers 1 to 3.',
          C: 'A bad cable would break every app, not just one.',
          D: 'The switch is carrying the other apps\' traffic fine, so restarting it only causes an outage.',
        },
        page: 'troubleshoot',
      },
    },
    {
      id: 'case',
      title: 'Case closed',
      page: 'troubleshoot',
      visual: { kind: 'anim', name: 'case-closed' },
      beats: [
        {
          say: 'Back to Dana\'s ticket. The front desk can\'t open patient records. A pro works bottom-up, one layer at a time, starting at layer one.',
          cues: { tk: 'ticket', rec: 'records', up: 'bottom-up', l1: 'one#2' },
          sfx: [['whoosh', 'tk']],
        },
        {
          say: 'Layer one: is there a link? Look at the switch port for the records server. Its link light is dark.',
          cues: { look: 'look', dark: 'dark' },
          sfx: [['buzz', 'dark']],
        },
        {
          say: 'Behind the server, the cable is hanging half out of its port. Someone bumped it. That\'s a physical problem: layer one.',
          cues: { cable: 'cable', half: 'half', phys: 'physical' },
          sfx: [['whoosh', 'cable']],
        },
        {
          say: 'Plug it back in, and the light comes on. Now the request gets through: frame, packet, segment, all the way up to the app.',
          cues: { plug: 'plug', light: 'light', thru: 'through', f: 'frame', p: 'packet', s: 'segment' },
          sfx: [['click', 'plug'], ['whoosh', 'thru'], ['chime', 'thru', 3.75]],
        },
        {
          say: 'Ticket closed, in about two minutes, because you knew where to look.',
          cues: { closed: 'closed', mins: 'minutes' },
          sfx: [['thud', 'closed']],
        },
      ],
    },
    {
      id: 'tcpip',
      title: 'OSI and the TCP/IP model',
      short: 'OSI vs TCP/IP',
      page: 'tcpip',
      visual: { kind: 'anim', name: 'osi-tcpip' },
      beats: [
        {
          say: 'One last piece. OSI isn\'t the only model. The internet actually runs on TCP/IP, and its model has just four layers.',
          cues: { osi: 'osi', tcpip: 'tcp/ip', four: 'four' },
          sfx: [['whoosh', 'tcpip']],
        },
        {
          say: 'Its application layer covers OSI layers five, six, and seven. Transport is layer four. Internet is layer three. And network access covers layers one and two.',
          cues: { app: 'application', tr: 'transport', inet: 'internet', na: 'access' },
          sfx: [['click', 'app'], ['click', 'tr'], ['click', 'inet'], ['click', 'na']],
        },
        {
          say: 'Now put the two models together.',
          cues: { pair: 'together' },
          predict: { id: 'router-tcpip', q: 'A router works at OSI layer three. Which TCP/IP layer is that?', options: ['Internet', 'Transport', 'Network access'], answer: 0, reveal: 'Internet. OSI layer three, the network layer, is the TCP/IP internet layer: IP addresses and routing.' },
        },
        {
          say: 'On the exam: TCP/IP\'s application layer covers OSI layers five to seven. A bare layer number, like layer three, means the OSI layer.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
      question: {
        q: 'In the four-layer TCP/IP model, which layer covers the work of OSI layers 1 and 2?',
        options: { A: 'Network access', B: 'Internet', C: 'Transport', D: 'Application' },
        answer: 'A',
        explain: {
          A: 'Correct. Network access (sometimes called link) covers the physical and data link layers: Ethernet and Wi-Fi.',
          B: 'The internet layer matches OSI layer 3: IP addresses and routing.',
          C: 'Transport matches OSI layer 4: TCP and UDP.',
          D: 'The TCP/IP application layer covers OSI layers 5, 6, and 7.',
        },
        page: 'tcpip',
      },
    },
    {
      id: 'final',
      title: 'Lock it in',
      page: 'glance',
      visual: { kind: 'anim', name: 'final-recap' },
      beats: [
        {
          say: 'Let\'s lock it in. Seven layers, numbered from the bottom up: physical, data link, network, transport, session, presentation, application.',
          cues: { r1: 'seven' },
          sfx: [['pop', 'r1']],
        },
        {
          say: 'On the way down, each layer wraps the data in its own header: segment, packet, frame, bits. On the way up, each layer takes its own header off.',
          cues: { r2: 'wraps' },
          sfx: [['pop', 'r2']],
        },
        {
          say: 'MAC addresses change at every hop. IP addresses go end to end. And ports pick the app.',
          cues: { r3: 'mac', r4: 'ports' },
          sfx: [['pop', 'r3'], ['pop', 'r4']],
        },
        {
          say: 'And when you have no idea where a fault is, start at the bottom, and climb.',
          cues: { brk: 'fault', bot: 'bottom', climb: 'climb' },
          sfx: [['chime', 'bot', 1.7]],
        },
        {
          say: 'Next, take the chapter quiz to lock this in. Then open Lab one, Day One, and build the clinic in Packet Tracer.',
          pin: { type: 'lab', lab: 'ch1-1-day-one', at: 'top' },
        },
      ],
    },
  ],
}

export default LESSON_1_1
