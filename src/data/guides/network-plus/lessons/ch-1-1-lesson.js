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
// SAMPLE: only the first part of the lesson is written so far (for the user's approval of style before the full script).

const LESSON_1_1 = {
  id: 'np-1-1',
  version: 2,
  title: 'The OSI Model: Following One Click Through Seven Layers',
  blurb: 'Preview: the opening of the full lesson. Where the seven-layer model came from, what each layer actually adds to your data, and why the hardware address in a frame changes at every hop.',
  minutes: 7,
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
    },
    {
      id: 'wrap',
      title: 'Watching a request get wrapped',
      page: 'encap',
      visual: { kind: 'anim', name: 'encap-lane', enter: 'match' },
      beats: [
        {
          say: 'Let\'s watch the wrapping happen for real. The front desk\'s browser, up at layer seven, writes a request: get me the records page.',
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
          say: 'Layer two adds the hardware addresses, called MAC addresses, for the next hop. Plus a checksum at the very end, the frame check sequence, so the receiver can spot damage. Now it\'s a frame.',
          cues: { l2: 'two', hdr2: 'hardware', mac: 'mac', fcs: 'end', dmg: 'damage', nfrm: 'now' },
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
          say: 'Now let\'s freeze one of those frames on the cable between the front desk PC and the switch, and look inside it.',
          cues: { freeze: 'freeze', inside: 'inside' },
          sfx: [['freeze', '#0', 1.45], ['whoosh', 'inside']],
        },
        {
          say: 'The first fourteen bytes are the Ethernet header. The first six of those are the destination MAC address: the hardware address of the device this frame is headed to, on this link.',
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
        {
          say: 'Want to go deeper? MAC addresses up close is on page five of this chapter. It shows how the forty-eight bits are built, and who hands them out.',
          pin: { type: 'page', page: 'mac', at: 'top' },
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
          say: 'Now, here\'s the detail that cracks a lot of tickets. What if the server were on another network, behind a router?',
          cues: { other: 'another', rtr: 'router' },
        },
        {
          say: 'The PC can\'t put the server\'s hardware address in the frame. It addresses the frame to the router instead, while the IP packet inside still says: deliver to the server.',
          cues: { cant: 'cant', go: 'router', ip: 'ip' },
          sfx: [['whoosh', 'go']],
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
          say: 'Plug it back in, and the light comes on. Now the request gets through: frame, packet, segment, all the way up to the browser.',
          cues: { plug: 'plug', light: 'light', thru: 'through', f: 'frame', p: 'packet', s: 'segment' },
          sfx: [['click', 'plug'], ['whoosh', 'thru'], ['chime', 'thru', 3.75]],
        },
        {
          say: 'Ticket closed, in about two minutes, because you knew where to look.',
          cues: { closed: 'closed', mins: 'minutes' },
          sfx: [['thud', 'closed']],
        },
        {
          say: 'Quick recap. Seven layers, numbered from the bottom up. Each layer wraps the data in its own header, so it becomes a segment, a packet, a frame, and finally bits. And at every hop, the hardware address changes, while the IP address goes end to end.',
          cues: { r1: 'seven', r2: 'segment', r3: 'hop' },
          sfx: [['pop', 'r1'], ['pop', 'r2'], ['pop', 'r3']],
        },
      ],
    },
  ],
}

export default LESSON_1_1
