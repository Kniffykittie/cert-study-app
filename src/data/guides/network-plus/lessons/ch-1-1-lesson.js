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
// TWO PARTS (Phase 211, user 2026-12-08: teach each idea more deeply, with a second example, and pause less): this file is
// Part 1 (layers 1–2 on the local network); ch-1-1b-lesson.js is Part 2 (layers 3–7). Each part opens with its own hook and
// pays it off. About one pause per four to five minutes. Header scenes use the `header-fields` animation (lessonAnims/np-1-1.js).
// FULL VIDEO (approved outline, 2026-12-07, before the split): built in two halves, each reviewed (motion designer + two learners) before the
// next. First half = the preview's opening + layer 1, layer 2, switch learning, ARP. Second half = layer 3 (routing table,
// default gateway, TTL), the hop, layer 4 (ports, TCP handshake and resends, UDP), layers 5–7, wrapping + X-ray as a recap
// of every layer, unwrapping at the server, troubleshooting by layer, the ticket solve, OSI vs TCP/IP, and a final recap.
// TEACHER VOICE (Phase 213, user 2026-12-08: "make it feel like an actual teacher trying to teach you"). Every lesson:
// - speaks in the first person to one learner ("let me show you", "I want you to notice", "watch closely");
// - names the hard parts out loud ("this is the part people mix up") and the common wrong instinct before correcting it;
// - checks in before a big step ("let's lock that in"), and asks the learner to guess before it shows the answer —
//   but only a few times per video (about three), always spoken and rhetorical ("think about it for a second") with the
//   answer in the very next line; never add pauses, clicks or quizzes for small points (user, 2026-12-08: "not too many
//   interactive things… for smaller things");
// - gives study advice: what to memorize (with a memory aid) and what can wait ("layers five and six ride along quietly");
// - normalizes struggle without filler ("nobody gets it all in one sitting"), and praises the method, not luck;
// - opens with the chapter map (`part-map`, lessonAnims/teach.js) and ends with `readyCheck` (3–5 questions, each with
//   `rewatch: sceneId`, shown on the end screen); `marks` on a beat draw a hand-drawn circle / underline / box / arrow on
//   its cue word, like a teacher marking up the board: marks: [{ cue, kind, x, y, w, h | from, to, p?: {phone overrides}, out? }].
// Keep every cue word when rewriting a line, so the animations stay in sync (scratchpad cuecheck.mjs + cuectx.mjs).
// Pauses (Phase 212): about one `predict` per four to five minutes, only "predict what happens" tasks, never one the last line just
// answered, and no scene pause `question`s (the chapter quiz follows the video).

export const CHAPTER_1_1_MAP = {
  chapter: 'Chapter 1.1 · The OSI model',
  parts: [
    { title: 'Seven layers and the local network', minutes: 17, items: ['Why seven layers?', 'Layer 1: bits on the wire', 'Layer 2: frames and MAC addresses', 'How a switch learns', 'Collision and broadcast domains', 'ARP, then Dana\'s ticket'] },
    { title: 'Across networks', minutes: 18, items: ['Layer 3: IP addresses and routers', 'Layer 4: ports, TCP, and UDP', 'Layers 5, 6, and 7', 'The whole trip down and back up', 'Troubleshooting by layer', 'OSI and TCP/IP side by side'] },
  ],
}

const LESSON_1_1 = {
  id: 'np-1-1',
  version: 2,
  title: 'The OSI Model, Part 1: Seven Layers and the Local Network',
  partTitle: 'Seven layers and the local network',
  blurb: 'Why the seven-layer model exists, what each layer does, layer 1 bits, the Ethernet frame field by field, how a switch learns, collision and broadcast domains, and ARP, ending with Dana\'s ticket solved.',
  minutes: 17,
  readyCheck: [
    {
      "q": "PC A sends a frame to PC B through a hub. Who receives it?",
      "options": {
        "A": "Only PC B",
        "B": "Every other device on the hub",
        "C": "Only devices whose MAC address starts like PC B's",
        "D": "Nobody until the hub learns where PC B is"
      },
      "answer": "B",
      "explain": {
        "A": "That's what a switch does once it has learned PC B's port. A hub can't read addresses.",
        "B": "Right. A hub is layer one: it repeats the signal out of every other port.",
        "C": "A hub never reads a MAC address at all.",
        "D": "Hubs don't learn anything. Learning is a switch's job."
      },
      "rewatch": "layer1"
    },
    {
      "q": "What comes first in an Ethernet frame header?",
      "options": {
        "A": "The source MAC address",
        "B": "The type field",
        "C": "The destination MAC address",
        "D": "The frame check sequence"
      },
      "answer": "C",
      "explain": {
        "A": "The source comes second, right after the destination.",
        "B": "The type field comes after both MAC addresses.",
        "C": "Right. Destination first, so a switch can start deciding early.",
        "D": "The frame check sequence is a trailer at the very end."
      },
      "rewatch": "eth-fields"
    },
    {
      "q": "A brand new switch receives its first frame, from PC A to PC B. What does it write in its MAC address table?",
      "options": {
        "A": "PC A's MAC address, on the port the frame came in on",
        "B": "PC B's MAC address, on the port the frame goes out of",
        "C": "Nothing until PC B answers",
        "D": "PC A's IP address"
      },
      "answer": "A",
      "explain": {
        "A": "Right. A switch learns from the SOURCE address of every frame it receives.",
        "B": "The switch doesn't know PC B's port yet. That's why it floods the frame.",
        "C": "It learns PC A's port straight away, from this first frame.",
        "D": "A switch works at layer two. Its table holds MAC addresses, not IP addresses."
      },
      "rewatch": "switch"
    },
    {
      "q": "Six PCs are plugged into one switch, with no router. How many broadcast domains is that?",
      "options": {
        "A": "Six",
        "B": "Seven",
        "C": "Zero",
        "D": "One"
      },
      "answer": "D",
      "explain": {
        "A": "Six is the number of collision domains: one per switch port.",
        "B": "There's no router here, so nothing splits the broadcasts.",
        "C": "There's always at least one broadcast domain.",
        "D": "Right. A switch passes broadcasts out of every port, so it's all one broadcast domain. Only a router splits them."
      },
      "rewatch": "domains"
    },
    {
      "q": "The front desk PC knows the records server's IP address, but not its MAC address. What does it send?",
      "options": {
        "A": "A frame with the data to all F's",
        "B": "An ARP broadcast asking who has that IP address",
        "C": "A request to the router for the server's MAC address",
        "D": "Nothing. The switch fills in the MAC address"
      },
      "answer": "B",
      "explain": {
        "A": "It doesn't send the data yet. It first has to learn the server's MAC address.",
        "B": "Right. ARP asks everyone on the local network, and only the server answers.",
        "C": "The router only comes in when the server is on another network. Records is local.",
        "D": "A switch forwards frames. It never writes addresses into them."
      },
      "rewatch": "arp"
    }
  ],
  scenes: [
    {
      id: 'open',
      title: 'One click',
      noIntro: true,
      page: 'why',
      visual: { kind: 'anim', name: 'click-open' },
      beats: [
        { say: 'Here\'s something I want you to notice the next time you load a web page. Your computer does something slightly absurd.', cues: { click: 'load' }, sfx: [['tick', 'click']] },
        {
          say: 'It takes one tiny request, "show me this page," and wraps it in envelope after envelope. Picture a letter, mailed inside a box, inside a crate, inside a shipping container.',
          cues: { req: 'request', let: 'letter', box: 'box', crate: 'crate', ship: 'container' },
          sfx: [['pop', 'req'], ['click', 'box'], ['click', 'crate'], ['thud', 'ship']],
        },
        {
          say: 'Every layer of wrapping has its own job, usually its own address, and its own rules. Off it goes. At the far end, the server unwraps it in reverse: container, crate, box, and finally the letter. All in a few thousandths of a second. Don\'t worry about the details yet. That picture is all I want you to hold on to for now.',
          cues: { job: 'job', addr: 'address', rules: 'rules', go: 'off', c1: 'container', c2: 'crate', c3: 'box', c4: 'letter', ms: 'thousandths' },
          sfx: [['whoosh', 'go'], ['tick', 'c1'], ['tick', 'c2'], ['tick', 'c3'], ['pop', 'c4']],
        },
        {
          say: 'Now, picture your first morning at Brightwater Veterinary Clinic. Dana, the clinic\'s IT lead, drops a ticket on your desk. The front desk can\'t open patient records.',
          cues: { clinic: 'brightwater', ticket: 'ticket' },
          sfx: [['whoosh', 'ticket']],
        },
        {
          say: 'Is it the cable? The switch? The server? Somewhere in those layers of wrapping, something broke. Before I teach you anything, take a guess. There\'s no wrong answer yet.',
          cues: { q1: 'cable', q2: 'switch', q3: 'server', broke: 'broke' },
          sfx: [['pop', 'q1'], ['pop', 'q2'], ['pop', 'q3']],
          predict: { id: 'ticket-guess', q: 'Your first day. Where would you look first?', options: ['The cable', 'The switch', 'The server'], answer: null, reveal: 'Hold on to that guess. We\'ll check it at the end of the video.' },
        },
        { say: 'By the end of this part, you\'ll know exactly where to look, and, more importantly, why. Let\'s go.', cues: { look: 'look', wrapup: 'go' }, sfx: [['whoosh', 'wrapup']] },
      ],
    },
    {
      id: 'title',
      title: 'The OSI model',
      noIntro: true,
      visual: { kind: 'anim', name: 'title', kicker: 'Network+ · Chapter 1.1', title: 'The OSI Model', sub: 'Almost everything else in Network+ hangs off it.' },
      beats: [
        { say: 'This is chapter one point one: the OSI model. It comes first for a reason. Almost everything else in Network+ hangs off it.', cues: { almost: 'almost' }, sfx: [['whoosh', '#0']] },
      ],
    },
    {
      id: 'map',
      title: 'Your map for this chapter',
      short: 'The map',
      visual: { kind: 'anim', name: 'part-map', ...CHAPTER_1_1_MAP, current: 0, itemCues: ['i0', 'i1', 'i2', 'i3', 'i4', 'i5'] },
      beats: [
        { say: 'Before we start, let me show you the whole map, so you always know where you are. This chapter comes in two parts, and right now, you\'re here, in part one.', cues: { here: 'here' }, sfx: [['pop', 'here']] },
        { say: 'In this part, we stay on one local network: why the layers exist, then layer one, layer two, how a switch learns, collision and broadcast domains, and ARP. Then you\'ll use all of it to solve a real ticket.', cues: { items: 'stay', i0: 'exist', i1: 'one#2', i2: 'two', i3: 'learns', i4: 'collision', i5: 'arp' } },
        { say: 'And I\'ll be straight with you. This is a big chapter, and everything after it is built on it. Nobody gets it all in one sitting. If something feels fuzzy at first, that\'s normal, and it doesn\'t mean you\'re behind. We\'ll come back to every idea more than once.' },
      ],
    },
    {
      id: 'plan',
      title: 'How this chapter works',
      short: 'Class plan',
      visual: { kind: 'anim', name: 'class-plan', mode: 'intro', rowCues: ['today', 'p1', 'l1', 'l2', 'v2', 'p2', 'l3', 'l4', 'quiz'] },
      beats: [
        { say: 'Here\'s how every chapter works. Think of this video as the class. And today\'s class is part one.', cues: { today: 'one' }, sfx: [['pop', 'today']] },
        { say: 'After class comes your homework. You read pages one to eight in the chapter, then you do two labs in Packet Tracer: Lab one, Day One, and Lab two, Watch the Conversation.', cues: { p1: 'eight', l1: 'day', l2: 'watch' } },
        { say: 'Then you come back for part two, and do the same again: pages nine to sixteen, then Labs three and four.', cues: { v2: 'back', p2: 'sixteen', l3: 'labs', l4: 'four' } },
        { say: 'Last, the chapter quiz. Score eighty percent or better, and the chapter is done. So that\'s the rhythm: class, then homework, then a quick check. The checklist on the chapter\'s first page keeps track of it for you.', cues: { quiz: 'quiz' } },
      ],
    },
    {
      id: 'roadmap',
      title: 'The climb',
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
          say: 'Here\'s how we\'ll climb. First, why anyone bothered to invent a seven-layer model at all. Then up it, rung by rung: the physical wire and frames today, and in part two, packets, and the ports that steer data to the right app.',
          cues: { why: 'why', top: 'seven-layer', r1: 'wire', r2: 'frames', r3: 'packets', r4: 'ports' },
          sfx: [['tick', 'r1'], ['tick', 'r2'], ['tick', 'r3'], ['tick', 'r4']],
        },
        {
          say: 'By the end of part two, you\'ll follow one request all the way down and back up. And by the end of this part, you\'ll close Dana\'s ticket yourself.',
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
          say: 'Let\'s start with a story, because it explains why this model exists at all. Rewind to the nineteen seventies. If you bought computers from IBM, you used IBM\'s networking. DEC, the Digital Equipment Corporation, had its own. Xerox had its own.',
          cues: { seventies: 'seventies', ibm: 'ibm', dec: 'dec', xerox: 'xerox' },
        },
        {
          say: 'Each one worked fine, as long as everything came from the same company. But try to connect an IBM machine to a DEC machine, and they just didn\'t understand each other.',
          cues: { fine: 'fine', connect: 'connect', didnt: 'didnt' },
          sfx: [['buzz', 'didnt']],
        },
        {
          say: 'Different cables. Different addresses. Different rules for who gets to talk. Imagine running a clinic where the front desk and the lab could never share a file.',
          cues: { cables: 'cables', addresses: 'addresses', rules: 'rules' },
          sfx: [['tick', 'cables'], ['tick', 'addresses'], ['tick', 'rules']],
        },
        {
          say: 'So, starting in the late seventies, the International Organization for Standardization worked on a common model, and in nineteen eighty-four it published it: the Open Systems Interconnection reference model. OSI.',
          cues: { late: 'seventies', model: 'model', pub: 'eightyfour', open: 'open', osi: 'osi' },
          sfx: [['click', 'osi']],
        },
        {
          say: 'Now here\'s the twist, and it trips a lot of people up. A protocol is just an agreed set of rules for how two devices talk. The software protocols built for OSI mostly lost. The network that grew into the internet had already switched to a different family, TCP/IP, back in nineteen eighty-three. You\'ll meet TCP/IP properly in part two.',
          cues: { proto: 'protocols', lost: 'lost', inet: 'internet', tcp: 'tcpip', y83: 'eightythree' },
          sfx: [['thud', 'tcp']],
        },
        {
          say: 'But the model itself, the map of seven layers, won. Engineers still use it every day to describe where a problem lives. So when you study OSI, you\'re not learning a product. You\'re learning the language the whole field speaks.',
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
          say: 'So what is the model? Seven layers, numbered from the bottom up: physical, data link, network, transport, session, presentation, and application. You will need that order, so here\'s a way to remember it: Please Do Not Throw Sausage Pizza Away. One word per layer, starting at the bottom.',
          cues: { build: 'numbered', n1: 'physical', n2: 'data', n3: 'network', n4: 'transport', n5: 'session', n6: 'presentation', n7: 'application', m1: 'please', m2: 'do', m3: 'not', m4: 'throw', m5: 'sausage', m6: 'pizza', m7: 'away' },
        },
        {
          say: 'Layer one is the physical stuff: copper, light, and radio waves.',
          cues: { l1: 'one', cu: 'copper', li: 'light', ra: 'radio' },
        },
        {
          say: 'Layer seven, at the top, is closest to you: the network services your apps use, like the web. In between, every layer has its own job. Layer two moves frames between neighbors. Layer three moves packets from one network to another. And layer four hands the data to the right app, and can resend anything that goes missing.',
          cues: { l7: 'seven', web: 'web' },
        },
        {
          say: 'Here\'s a question Dana asks every new tech, and I want you to really think about it: why split networking into seven layers at all?',
          cues: { ask: 'question', q: 'why' },
          sfx: [['pop', 'q']],
        },
        {
          say: 'Because each layer does one job, and doesn\'t care how the others do theirs. Your browser works the same over Wi-Fi, copper, or fiber. Swap the bottom layers, and the top never notices. That\'s the whole trick.',
          cues: { job: 'job', wifi: 'wifi', cu2: 'copper', fi: 'fiber', calm: 'notices' },
          sfx: [['tick', 'wifi'], ['tick', 'cu2'], ['tick', 'fi'], ['chime', 'calm', 0.15]],
        },
        {
          say: 'Here\'s a study tip. Layers five and six do quieter jobs: five keeps a conversation going, and six handles formats, like a JPEG photo, and encryption. They get their full turn in part two. Day to day, you\'ll lean most on one through four, plus seven.',
          cues: { quiet: 'five', main: 'lean' },
        },
        {
          say: 'That\'s why people in this field talk in layer numbers. When a coworker says, "it\'s a layer one problem," they mean: check the cable first. And that\'s how good techs troubleshoot a dead connection: start at layer one and climb, one layer at a time. Hold on to that. You\'ll use it on Dana\'s ticket.',
          cues: { one: 'problem', cable: 'cable' },
          sfx: [['buzz', 'one']],
        },
        {
          say: 'On the exam: many questions really ask one thing. Which layer is this? Put the device, the address, or the symptom on the right layer, and the answer follows.',
          pin: { type: 'exam', text: 'Many questions really ask one thing: which layer is this? Put the device, address, or symptom on the right layer and the answer follows.' },
        },
      ],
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
          say: 'Here\'s the part people miss. Layer one has no idea what the bits mean. It doesn\'t read addresses. It just moves the signal.',
          cues: { idea: 'idea', addr: 'addresses', sig: 'signal' },
        },
        {
          say: 'A hub is a simple box that joins several cables, and it only handles bits. That makes a hub a layer one device. Let\'s test that idea. Picture PC A sending some data to PC B, through a hub. Watch which PCs receive it.',
          cues: { hub: 'hub', send: 'sending' },
          predict: { id: 'hub', multi: true, q: 'PC A sends data to PC B through the hub. Which PCs receive it?', options: ['PC B', 'PC C', 'PC D'], answer: [0, 1, 2], reveal: 'All three. A hub can\'t read addresses, so it repeats everything out of every other port.' },
        },
        {
          say: 'A hub takes whatever comes in on one port, and repeats it out of every other port, to everyone. It can\'t do anything smarter, because it never reads an address.',
          cues: { comes: 'comes', rep: 'repeats', every: 'everyone' },
          sfx: [['whoosh', 'rep']],
        },
        {
          say: 'The same goes for cables, connectors, and repeaters, which just boost a weak signal so it can travel farther. And here\'s a habit I want you to build, because you\'ll use it a hundred times a week: the link light, the little LED beside a network port. Light on means the two ends can hear each other. Light off means nothing above it can work. In Packet Tracer, it\'s the coloured dot at each end of a cable: green is up, red is down, and amber for the first thirty seconds or so is normal, while a switch port gets ready. You\'ll see all three in Lab one.',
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
          say: 'Layer two, data link, is where bits become frames. A frame is a package with a header at the front, the data in the middle, and a check at the very end. On wired networks, layer two is almost always Ethernet, so from here on, a frame means an Ethernet frame.',
          cues: { two: 'two', frames: 'frames', hdr: 'header', data: 'data#2', chk: 'check' },
          sfx: [['click', 'hdr'], ['click', 'chk']],
        },
        {
          say: 'The header carries two hardware addresses: where the frame is going, and where it came from. These are MAC addresses. Every network card, or interface, has one, set at the factory.',
          cues: { going: 'going', came: 'came', mac: 'mac', card: 'card', fac: 'factory' },
        },
        {
          say: 'A MAC address is forty-eight bits, written as twelve hexadecimal digits. If hexadecimal is new to you, don\'t panic. It just counts zero to nine, then A to F: sixteen digits. Four bits make exactly sixteen patterns, so one digit stands for four bits. Eight bits make a byte, so a MAC address is six bytes, written as six pairs of digits. Cisco devices write the same address as three groups of four, with dots in between. That\'s the form you\'ll copy down in Lab one.',
          cues: { bits48: 'fortyeight', twelve: 'twelve', hex: 'hexadecimal#2', af: 'f', four: 'four' },
        },
        {
          say: 'The first half, called the OUI, usually identifies the company that made the card. The second half is a number that company gives that one card. Together, they\'re meant to be unique in the world.',
          cues: { first: 'first', made: 'made', second: 'second', one: 'one' },
          marks: [
            { cue: 'made', kind: 'underline', delay: 0.2, x: 214, y: 389, w: 220, h: 24, p: { x: 94, y: 387, w: 114, h: 22 } },
            { cue: 'one', kind: 'underline', delay: 0.2, x: 568, y: 389, w: 136, h: 24, p: { x: 328, y: 387, w: 124, h: 22 } },
          ],
          sfx: [['tick', 'first'], ['tick', 'second']],
        },
        {
          say: 'One special address, all F\'s, means everyone. That\'s a broadcast.',
          cues: { allf: 'fs', every: 'everyone', bc: 'broadcast' },
        },
        {
          say: 'Every device on the local network has to stop and read it. Remember that, because it matters in a few minutes.',
          cues: { read: 'read' },
          sfx: [['whoosh', 'read']],
        },
        {
          say: 'And the check at the end, the frame check sequence, is a math fingerprint of the whole frame. The sender works it out before the frame leaves.',
          cues: { fcs: 'sequence', fp: 'fingerprint', leaves: 'leaves' },
          sfx: [['whoosh', 'leaves'], ['buzz', 'leaves', 1.5]],
        },
        {
          say: 'The receiver works out the fingerprint again. One damaged bit, and it won\'t match, so the frame gets quietly thrown away. Notice what I said: thrown away, not fixed. Ethernet never resends a damaged frame. If the data really has to arrive, a higher layer notices the gap and asks for it again. That\'s TCP, in part two.',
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
      id: 'eth-fields',
      title: 'Inside an Ethernet frame',
      short: 'Ethernet up close',
      page: 'l2',
      visual: {
        kind: 'anim',
        name: 'header-fields',
        preview: { cue: 'open' },
        caption: 'Ethernet frame, field by field',
        total: '14-byte header + 4-byte FCS',
        totalCue: 'fourteen',
        fields: [
          { k: 'dst', label: 'Destination MAC', size: '6 bytes', cue: 'dst' },
          { k: 'src', label: 'Source MAC', size: '6 bytes', cue: 'src' },
          { k: 'type', label: 'Type', size: '2 bytes', cue: 'type' },
          { k: 'data', label: 'Data', size: '46 to 1,500 bytes', cue: 'data', dim: true },
          { k: 'fcs', label: 'FCS', size: '4 bytes', cue: 'fcs' },
        ],
        cols: [
          { name: 'Front desk → Records', vals: { dst: '00:0C:85:9E:22:0A', src: '00:0C:85:4A:11:0B', type: '0x0800 (IPv4)', data: 'the IP packet', fcs: 'A1 3F 09 7C' } },
          { name: 'An ARP broadcast', cue: 'arpf', valCues: { dst: 'c2dst', src: 'c2dst', type: 'c2type', data: 'c2type', fcs: 'c2type' }, vals: { dst: 'FF:FF:FF:FF:FF:FF', src: '00:0C:85:4A:11:0B', type: '0x0806 (ARP)', data: 'the ARP question', fcs: '5E 02 B8 11' } },
        ],
        notes: [{ cue: 'always', text: 'Destination first, then source.', warn: true }],
      },
      beats: [
        {
          say: 'Let\'s open a frame up and read it, field by field, the way Packet Tracer shows it in Lab two. This is the one the front desk PC sends to the records server.',
          cues: { open: 'open' },
          sfx: [['whoosh', 'open']],
        },
        {
          say: 'First come six bytes of destination MAC: the records server\'s card. The destination always comes first, so a switch can start deciding before the rest of the frame arrives. Then six bytes of source MAC: the front desk PC.',
          cues: { dst: 'destination', always: 'always', src: 'source' },
          marks: [{ cue: 'always', kind: 'circle', x: 344, y: 166, w: 205, h: 24, p: { x: 244, y: 173, w: 195, h: 23 }, out: 'src' }],
          sfx: [['click', 'dst'], ['click', 'src']],
        },
        {
          say: 'Then two bytes of type, called the EtherType, which say what\'s inside. Hex zero eight zero zero means an IPv4 packet: the layer three package, with IP addresses on it, which you\'ll open in part two. Then the data itself, from forty-six up to fifteen hundred bytes. And last, the frame check sequence, the four-byte fingerprint. That\'s fourteen bytes of header in front, and four bytes behind. That number, fourteen, is worth memorizing.',
          cues: { type: 'type', data: 'data', fcs: 'frame', fourteen: 'fourteen' },
          sfx: [['click', 'type'], ['click', 'data'], ['click', 'fcs']],
        },
        {
          say: 'Now a second frame, so you can see the same fields doing a different job. When the PC needs a MAC address, it sends an ARP broadcast, which you\'ll meet in a minute. Same three header fields, different contents: the destination is all F\'s, everyone, and the type is hex zero eight zero six, ARP.',
          cues: { arpf: 'second', every: 'everyone', c2dst: 'destination', c2type: 'six' },
          sfx: [['whoosh', 'arpf']],
        },
        {
          say: 'On the exam: an untagged Ethernet header is fourteen bytes: destination MAC, source MAC, and type. The four-byte frame check sequence rides at the very end, as a trailer.',
          pin: { type: 'exam', at: 'bottom' },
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
          say: 'A switch is a layer two device, and it\'s a lot smarter than a hub. Once it knows where everyone is, it reads the destination MAC address, and sends the frame only where it needs to go.',
          cues: { sw: 'switch', reads: 'reads', only: 'only' },
        },
        {
          say: 'But a brand new switch doesn\'t know where anyone is. Its MAC address table starts out empty. So the very first frame is a special case. Watch what the switch does with it.',
          cues: { table: 'table', empty: 'empty' },
          predict: { id: 'flood', multi: true, q: 'The table is empty. PC A sends a frame to PC B. Which PCs get it?', options: ['PC B', 'PC C', 'PC D'], answer: [0, 1, 2], reveal: 'All three, for now. The switch doesn\'t know where B is yet, so it floods the frame. Watch what it learns.' },
        },
        {
          say: 'Watch closely, because this is the part people mix up. The switch learns by listening. When PC A sends a frame, the switch writes down the source address, not the destination: A lives on port one.',
          cues: { send: 'sends', note: 'writes', port: 'one' },
          marks: [{ cue: 'note', kind: 'circle', delay: 1.1, x: 104, y: 434, w: 196, h: 22, p: { x: 98, y: 611, w: 196, h: 23 } }],
          sfx: [['whoosh', 'send'], ['click', 'note']],
        },
        {
          say: 'It doesn\'t know where B is yet, so it floods the frame out of every other port. When B answers, the switch learns B\'s port too.',
          cues: { flood: 'floods', ans: 'answers', learnB: 'learns' },
          sfx: [['whoosh', 'flood'], ['click', 'learnB']],
        },
        {
          say: 'So the answer goes only to A. From then on, A and B talk privately, port to port. And if a device goes quiet for a few minutes, its entry ages out, so a laptop moved to another port is simply learned again.',
          cues: { onlyA: 'only', priv: 'privately' },
          sfx: [['whoosh', 'onlyA']],
        },
        {
          say: 'That table is the whole reason a switch beats a hub. One warning about words: here, a port is a physical socket on the switch. In part two, you\'ll meet ports at layer four, and those are numbers, not sockets.',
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
      id: 'domains',
      title: 'Collision domains and broadcast domains',
      short: 'Domains',
      page: 'switch',
      visual: { kind: 'anim', name: 'domains' },
      beats: [
        {
          say: 'Next, two terms the exam loves, and a lot of people find slippery: collision domains and broadcast domains. Let\'s take them one at a time. On a hub, if two devices send at the same moment, their signals crash into each other. That\'s a collision, and everyone on a hub shares one collision domain.',
          cues: { coll: 'crash', share: 'shares' },
          sfx: [['buzz', 'coll']],
        },
        {
          say: 'A switch gives every port its own lane, so frames on different ports never collide. Each switch port, with its cable, is its own collision domain.',
          cues: { sw: 'switch', each: 'each' },
          sfx: [['click', 'each']],
        },
        {
          say: 'But, and this is the key part, a broadcast still goes out of every port. So everything on a switch shares one broadcast domain, unless it\'s split into VLANs, which you\'ll meet in chapter two point two.',
          cues: { bc: 'broadcast', bdom: 'shares' },
          sfx: [['whoosh', 'bc']],
        },
        {
          say: 'A router stops broadcasts. Each router interface is its own broadcast domain. You\'ll meet routers properly in part two.',
          cues: { bc2: 'router', stops: 'stops' },
          sfx: [['thud', 'stops']],
        },
        {
          say: 'So here\'s the rule of thumb. Collision domains: one per cable plugged into a switch port. Broadcast domains: one per router interface. So a switch with four PCs and a link to a router has five collision domains, one per cable, and just one broadcast domain. And a cable between two switches counts once, not twice.',
          cues: { rule: 'rule', five: 'five', one: 'one#4' },
          predict: { id: 'domains-count', q: 'A switch has four PCs plugged in, plus one link to a router. How many collision domains does the switch have, and how many broadcast domains?', options: ['5 collision, 1 broadcast', '1 collision, 1 broadcast', '4 collision, 4 broadcast', '5 collision, 5 broadcast'], answer: 0, reveal: 'Five collision domains: one per cable, and the router\'s cable counts too. One broadcast domain: the switch passes broadcasts everywhere, and only the router stops them.' },
        },
        {
          say: 'On the exam: a hub is one big collision domain, every switch port and its cable is its own collision domain, and routers and VLANs split broadcast domains.',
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
          say: 'Before ARP can make sense, you need the other kind of address. A MAC address is a network card\'s factory ID, and it only matters on the local network. An IP address is a layer three address, like a street address. The network gives it to a device, and it works across networks.',
          cues: { idMac: 'mac', local: 'local', idIp: 'ip', street: 'street', across: 'across' },
        },
        {
          say: 'Every device here has an IP address that starts the same way, so we\'ll just say the last part: point ten for the records server, point eleven for the front desk.',
          cues: { same: 'same', ten: 'ten', eleven: 'eleven' },
        },
        {
          say: 'Now here\'s a puzzle, and give it a second of thought. The front desk PC knows the server\'s IP address, point ten. But to build a frame, it needs the server\'s MAC address. Where does that come from?',
          cues: { ip: 'ten', mac: 'mac', where: 'where' },
          sfx: [['pop', 'where']],
        },
        {
          say: 'Simple: it asks. ARP, the Address Resolution Protocol, sends a broadcast to everyone on the local network: who has point ten? Tell point eleven.',
          cues: { arp: 'arp', bc: 'broadcast', who: 'who', tell: 'tell' },
          sfx: [['whoosh', 'bc']],
        },
        {
          say: 'Every device hears it, but only the server answers, straight back to the PC: that\'s me, and here\'s my MAC address.',
          cues: { hears: 'hears', answers: 'answers', me: 'me' },
          sfx: [['whoosh', 'answers']],
        },
        {
          say: 'The PC writes the answer in its ARP cache, so it won\'t have to ask again for a while. On a PC, the command arp dash a shows you that cache. Now the frame can go. In Lab two, you\'ll slow Packet Tracer down, watch this same ask and answer, and run arp dash a yourself.',
          cues: { cache: 'cache', go: 'go' },
          sfx: [['click', 'cache'], ['chime', 'go', 0.2]],
        },
        {
          say: 'Let\'s lock that in before we climb higher. Layer one moves bits. Layer two moves frames between neighbors, using MAC addresses. And ARP is the bridge from an IP address to a MAC address, but only on the local network. To reach another network, a PC asks for its router\'s MAC address instead, because the router is its default gateway. That\'s part two.',
          cues: { r1: 'one', r2: 'two', r3: 'arp', gw: 'router\'s' },
          sfx: [['pop', 'r1'], ['pop', 'r2'], ['pop', 'r3']],
        },
        {
          say: 'On the exam: an ARP request is a broadcast to all F\'s, and the reply comes straight back to whoever asked. To reach another network, a PC ARPs for its default gateway.',
          pin: { type: 'exam', text: 'An ARP request is a broadcast to all F\'s, and the reply comes straight back to whoever asked. To reach another network, a PC ARPs for its default gateway.' },
        },
      ],
    },
    {
      id: 'case',
      title: 'Case closed',
      page: 'troubleshoot',
      visual: { kind: 'anim', name: 'case-closed' },
      beats: [
        {
          say: 'Now let\'s go back to Dana\'s ticket, and this time, you drive. The front desk can\'t open patient records. Bottom-up is a good method here: one layer at a time, starting at layer one.',
          cues: { tk: 'ticket', rec: 'records', up: 'bottom-up', l1: 'one#2' },
          sfx: [['whoosh', 'tk']],
        },
        {
          say: 'So, layer one: is there a link? Look at the switch port for the records server. Its link light is dark.',
          cues: { look: 'look', dark: 'dark' },
          sfx: [['buzz', 'dark']],
        },
        {
          say: 'Behind the server, the cable is hanging half out of its port. Someone bumped it. That\'s a physical problem: layer one. Whatever you guessed at the start, the method found it, and the method is what you just learned. You\'ll fix this exact cable yourself in Lab three, after part two, plus a couple of nastier faults.',
          cues: { cable: 'cable', half: 'half', phys: 'physical' },
          sfx: [['whoosh', 'cable']],
        },
        {
          say: 'Plug it back in, and the light comes on. Now the request gets through: the frame at layer two, the packet at three, the segment at four, all the way up to the app. You\'ll name those wrappers properly in part two.',
          cues: { plug: 'plug', light: 'light', thru: 'through', f: 'frame', p: 'packet', s: 'segment' },
          sfx: [['click', 'plug'], ['whoosh', 'thru'], ['chime', 'thru', 3.75]],
        },
        {
          say: 'Ticket closed, in about two minutes. Not because you got lucky, but because you started at the bottom and knew where to look.',
          cues: { closed: 'closed', mins: 'minutes' },
          sfx: [['thud', 'closed']],
        },
      ],
    },
    {
      id: 'next',
      title: 'Coming up in part two',
      noIntro: true,
      visual: { kind: 'anim', name: 'part-map', ...CHAPTER_1_1_MAP, current: 0, doneCues: ['d0', 'd1', 'd2', 'd3', 'd4', 'd5'], moveCue: 'mv', nextItemCues: ['n0', 'n1', 'n1', 'n3', 'n3', 'n3'] },
      beats: [
        { say: 'That\'s part one, and that was a lot, so give yourself some credit: bits, frames, MAC addresses, switches, and ARP, all on one local network. In part two, the request leaves the building: IP addresses and routers, ports and TCP, and then the whole trip down the stack and back up.', cues: { here: 0, d0: 'credit', d1: 'bits', d2: 'frames', d3: 'switches', d4: 'switches', d5: 'arp', mv: 'part#2', n0: 'ip', n1: 'ports', n3: 'trip' }, sfx: [['whoosh', '#0'], ['pop', 'd5'], ['whoosh', 'mv']] },
      ],
    },
    {
      id: 'homework',
      title: 'Your homework',
      short: 'Homework',
      visual: { kind: 'anim', name: 'class-plan', mode: 'homework', rowCues: ['p1', 'l1', 'l2', 'next'] },
      beats: [
        { say: 'So here\'s your homework before part two. First, read pages one to eight. Most of it you met today, and the pages add a few new ideas too, like full and half duplex, how devices take turns on a shared wire, and multicast. Give page six a little extra time.', cues: { p1: 'eight' } },
        { say: 'Then Lab one, Day One, where you build the clinic network and map it layer by layer. You\'ll find it under Labs, in Study Guide Labs, and on this chapter\'s checklist. You do the labs in Packet Tracer, Cisco\'s free network simulator, and the Labs page says where to get it. Start a new, empty file. The lab walks you through every click, including a few router commands we haven\'t covered yet. Give it about thirty-five minutes, and save it as brightwater one dash one.', cues: { l1: 'day' } },
        { say: 'Then Lab two, Watch the Conversation, where you watch ARP and the switch\'s MAC table fill in for yourself. It opens that same file, and so does Lab three later, so keep it.', cues: { l2: 'watch' } },
        { say: 'Please don\'t skip the labs. Seeing it happen with your own eyes makes part two much easier. When you\'re done, come back for part two, across networks. The chapter quiz comes after part two\'s homework. I\'ll see you there.', cues: { next: 'come' } },
      ],
    },
  ],
}

export default LESSON_1_1
