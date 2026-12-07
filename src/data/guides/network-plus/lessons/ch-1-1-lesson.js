// Narrated video lesson for chapter 1.1 (the OSI model). An ORIGINAL script written for listening, in a conversational
// explainer tone (history, real numbers, what is actually on the wire), not the chapter read aloud.
// Template every lesson follows (agreed 2026-12-07): cold open (a Brightwater moment) → title → roadmap with page badges →
// scenes that each point back to a chapter page → 🧪 lab cards → 🎯 exam cards → ❓ question set-ups → ✋ try-it pauses → recap → outro.
// Narration rules: spell numbers as spoken, say "switch one" not SW1, never name colours (themes change them), explain a
// label before it appears, one idea per beat.
// visual kinds: stage | card | title {kicker, title, sub} | roadmap {heading, items [{page, label}]} | stack | xray {title} | terminal {title, prompt}.
// beat: { say, show, card?, tryit?, sfx? }. card: { type: page|lab|exam|ask|term|story, page?, lab?, term?, text, label? }.
// tryit: { diagram (GuideDiagram name), prompt, page } pauses the video after the beat.
// show (merged beat by beat): stack { active [layers], labels {n: text}, wrap [{t, layer?, data?}], pdu }, xray { rows [{layer, group, field, value, note}],
// hi (field), hiLayer, bytes [{t, n, layer}] }, term { lines [{c} | {o, tone}] }, upto (roadmap items shown); stage keys as in ch-2-2-lesson.js.
// SAMPLE: only the first part of the lesson is written so far (for the user's approval of style before the full script).

const CLICK_PATH = {
  nodes: [
    { id: 'PC', type: 'pc', x: 70, y: 200, label: 'Front desk' },
    { id: 'SW', type: 'switch', x: 215, y: 200, label: 'Switch' },
    { id: 'R', type: 'router', x: 345, y: 200, label: 'Router' },
    { id: 'NET', type: 'cloud', x: 470, y: 120, label: 'Internet' },
    { id: 'SRV', type: 'server', x: 470, y: 280, label: 'Records' },
  ],
  links: [
    { id: 'l1', a: 'PC', b: 'SW' },
    { id: 'l2', a: 'SW', b: 'R' },
    { id: 'l3', a: 'R', b: 'NET' },
    { id: 'l4', a: 'SW', b: 'SRV' },
  ],
}

const ISLANDS = {
  nodes: [
    { id: 'IBM', type: 'server', x: 110, y: 130, label: 'IBM', sub: 'SNA, 1974' },
    { id: 'DEC', type: 'server', x: 490, y: 130, label: 'DEC', sub: 'DECnet, 1975' },
    { id: 'XRX', type: 'pc', x: 300, y: 280, label: 'Xerox', sub: 'XNS' },
  ],
  links: [
    { id: 'a', a: 'IBM', b: 'DEC' },
    { id: 'b', a: 'IBM', b: 'XRX' },
    { id: 'c', a: 'DEC', b: 'XRX' },
  ],
}

const DATA = { t: 'GET /records', data: true }
const TCP = { t: 'TCP :80', layer: 4 }
const IP = { t: 'IP .11 → .10', layer: 3 }
const ETH = { t: 'Ethernet MACs', layer: 2 }
const FCS = { t: 'FCS', layer: 2 }

const ETH_ROWS = [
  { layer: 2, group: 'Ethernet II (layer 2)', field: 'Destination MAC', value: '00:0c:85:9e:22:0a (Records)', note: 'next device on this link' },
  { layer: 2, group: 'Ethernet II (layer 2)', field: 'Source MAC', value: '00:0c:85:4a:11:0b (Front desk)', note: 'who put it on the wire' },
  { layer: 2, group: 'Ethernet II (layer 2)', field: 'Type', value: '0x0800 (IPv4)', note: 'what is inside' },
]
const IP_ROWS = [
  { layer: 3, group: 'Internet Protocol (layer 3)', field: 'Source IP', value: '192.168.10.11' },
  { layer: 3, group: 'Internet Protocol (layer 3)', field: 'Destination IP', value: '192.168.10.10', note: 'final destination' },
  { layer: 3, group: 'Internet Protocol (layer 3)', field: 'Time to live', value: '128' },
]
const TCP_ROWS = [
  { layer: 4, group: 'Transmission Control Protocol (layer 4)', field: 'Source port', value: '51544' },
  { layer: 4, group: 'Transmission Control Protocol (layer 4)', field: 'Destination port', value: '80 (HTTP)', note: 'which app on the server' },
]
const BYTES = [
  { t: 'Ethernet 14', n: 14, layer: 2 },
  { t: 'IP 20', n: 20, layer: 3 },
  { t: 'TCP 20', n: 20, layer: 4 },
  { t: 'HTTP request', n: 60, layer: 7 },
  { t: 'FCS 4', n: 4, layer: 2 },
]

const LESSON_1_1 = {
  id: 'np-1-1',
  title: 'The OSI Model: Following One Click Through Seven Layers',
  blurb: 'Preview: the opening of the full lesson. Where the seven-layer model came from, what each layer actually adds to your data, and how professionals use it to find what\'s broken.',
  minutes: 5,
  scenes: [
    {
      id: 'open',
      title: 'One click',
      noIntro: true,
      page: 'why',
      visual: { kind: 'stage', stage: CLICK_PATH },
      beats: [
        { say: 'Every time you load a web page, your computer does something slightly absurd.', show: { flash: ['PC'] } },
        {
          say: 'It takes one tiny request, "show me this page", and wraps it in envelope after envelope, like a letter mailed inside a box, inside a crate, inside a shipping container.',
          show: { packets: [{ path: ['PC', 'SW', 'SRV'], label: 'request', delay: 0.6 }] },
        },
        {
          say: 'Every layer of wrapping has its own job, its own address, and its own rules. At the far end, the server peels them off again, in reverse, in a few thousandths of a second.',
          show: { packets: [{ path: ['SRV', 'SW', 'PC'], label: 'page', delay: 0.4 }] },
        },
        {
          say: 'On your first morning at Brightwater Veterinary Clinic, Dana drops a ticket on your desk. The front desk can\'t open patient records. Is it the cable? The switch? The server? Somewhere in those layers of wrapping, something broke.',
          show: { down: ['l4'], flash: ['SRV'] },
          card: { type: 'ask', label: 'Ticket 1042', text: 'Front desk can\'t open patient records. Where do you even start?' },
        },
        {
          say: 'By the end of this video, you\'ll know exactly where to look, and more importantly, why. Let\'s go.',
          show: { down: [] },
        },
      ],
    },
    {
      id: 'title',
      title: 'The OSI model',
      noIntro: true,
      visual: { kind: 'title', kicker: 'Network+ · Chapter 1.1', title: 'The OSI Model', sub: 'Seven layers, one click, and how to know which layer to blame.' },
      beats: [
        { say: 'This is chapter one point one: the OSI model. It\'s the first chapter for a reason. Almost everything else in Network+ hangs off it.', sfx: 'whoosh' },
      ],
    },
    {
      id: 'roadmap',
      title: 'The plan',
      visual: {
        kind: 'roadmap',
        heading: 'Where we\'re going',
        items: [
          { page: 'why', label: 'Why a layered model exists at all' },
          { page: 'glance', label: 'The seven layers at a glance' },
          { page: 'l1', label: 'Layer 1: cables, light, and radio' },
          { page: 'l2', label: 'Layer 2: frames and MAC addresses' },
          { page: 'l3', label: 'Layer 3: packets and IP addresses' },
          { page: 'l4', label: 'Layer 4: ports, TCP, and UDP' },
          { page: 'encap', label: 'Following one request down the stack' },
          { page: 'troubleshoot', label: 'Using the layers to troubleshoot' },
        ],
      },
      beats: [
        { say: 'Here\'s the plan. First, why anyone bothered to invent a seven-layer model. Then the layers at a glance.', show: { upto: 2 } },
        { say: 'Then we climb the stack: the physical wire, frames and hardware addresses, packets and IP addresses, and the ports that steer data to the right app.', show: { upto: 6 } },
        {
          say: 'Finally, we follow a single request all the way down and back up, and use what we\'ve learned to crack Dana\'s ticket. Each of these matches a page in the chapter. Tap the page badge any time to read more.',
          show: { upto: 8 },
          card: { type: 'page', page: 'why', text: 'Every topic in this video has its own page in the chapter, with diagrams, examples, and a quick check.' },
        },
      ],
    },
    {
      id: 'history',
      title: 'Why layers? The vendor islands',
      page: 'why',
      visual: { kind: 'stage', stage: ISLANDS },
      beats: [
        {
          say: 'Rewind to the nineteen seventies. If you bought computers from IBM, you used IBM\'s networking. Digital Equipment Corporation, DEC, had its own. Xerox had its own.',
          show: { down: ['a', 'b', 'c'] },
          card: { type: 'story', text: '1970s: every vendor had its own networking, and they couldn\'t talk to each other.' },
        },
        {
          say: 'Each one worked fine, as long as everything you owned came from the same company. Try to connect an IBM machine to a DEC machine, and they simply didn\'t understand each other. Different cables, different addresses, different rules for who gets to talk.',
          show: { flash: ['IBM', 'DEC'] },
          sfx: 'buzz',
        },
        {
          say: 'So in nineteen seventy-seven, the International Organization for Standardization started work on a common model, and in nineteen eighty-four it published it: the Open Systems Interconnection reference model. OSI.',
          show: { down: [], packets: [{ path: ['IBM', 'DEC'], delay: 0.4 }, { path: ['XRX', 'IBM'], delay: 0.9 }] },
        },
        {
          say: 'Here\'s the twist. The protocols built for OSI mostly lost. ARPANET, the network that grew into the internet, had already switched to TCP/IP on the first of January, nineteen eighty-three. But the model itself, the map of layers, won. Engineers still use it every day to say where a problem lives.',
          card: { type: 'exam', text: 'OSI is a reference model, a shared vocabulary, not software you install. Real networks run TCP/IP; the chapter\'s last page lines the two up.' },
        },
      ],
    },
    {
      id: 'seven',
      title: 'Seven layers, one job each',
      page: 'glance',
      visual: { kind: 'stack' },
      beats: [
        {
          say: 'So what is the model? Seven layers, numbered from the bottom up. Layer one is the physical stuff: copper, light, and radio waves.',
          show: { stack: { active: [1], labels: { 1: 'cable, fiber, Wi-Fi' } } },
        },
        {
          say: 'Layer seven, at the top, is closest to you: the network services your apps use, like the web.',
          show: { stack: { active: [7], labels: { 1: 'cable, fiber, Wi-Fi', 7: 'web, email, DNS' } } },
        },
        {
          say: 'Here\'s a question Dana asks every new tech, and it\'s a good one.',
          card: { type: 'ask', text: 'Why split networking into seven layers at all?' },
        },
        {
          say: 'Because each layer does one job, and doesn\'t care how the others do theirs. Your browser works exactly the same over Wi-Fi, copper, or fiber. Swap the bottom layer, and the top never notices.',
          show: { stack: { active: [7, 1], labels: { 1: 'Wi-Fi → fiber: swapped!', 7: 'browser: unchanged' } } },
        },
        {
          say: 'And that\'s why people in this field talk in layer numbers. "It\'s a layer one problem" means: check the cable first.',
          show: { stack: { active: [1, 2, 3, 4, 5, 6, 7], labels: { 1: 'cables, signals', 2: 'MAC addresses', 3: 'IP addresses', 4: 'ports', 7: 'apps' } } },
          card: { type: 'exam', text: 'Many Network+ questions are really asking one thing: which layer is this? Place the device, address, or symptom on the right layer and you can answer them.' },
        },
      ],
    },
    {
      id: 'wrap',
      title: 'Watching a request get wrapped',
      page: 'encap',
      visual: { kind: 'stack' },
      beats: [
        {
          say: 'Let\'s watch the wrapping happen. The front desk\'s browser, up at layer seven, writes a request: get me the records page.',
          show: { stack: { active: [7], labels: { 7: 'HTTP' }, wrap: [DATA], pdu: 'Data' } },
        },
        {
          say: 'Layer four, transport, adds a header with port numbers. Port eighty tells the server this is for its web service. Now the bundle has a new name: a segment.',
          show: { stack: { active: [4], labels: { 7: 'HTTP', 4: 'TCP' }, wrap: [TCP, DATA], pdu: 'Segment' } },
          card: { type: 'term', term: 'Encapsulation', text: 'each layer wrapping the data from the layer above in its own header' },
        },
        {
          say: 'Layer three adds the IP addresses: where it came from, point eleven, and where it\'s going, the records server at point ten. Now it\'s a packet.',
          show: { stack: { active: [3], labels: { 7: 'HTTP', 4: 'TCP', 3: 'IP' }, wrap: [IP, TCP, DATA], pdu: 'Packet' } },
        },
        {
          say: 'Layer two adds hardware addresses for the next hop, plus a checksum at the very end, called the frame check sequence, so the receiver can spot damage. Now it\'s a frame.',
          show: { stack: { active: [2], labels: { 7: 'HTTP', 4: 'TCP', 3: 'IP', 2: 'Ethernet' }, wrap: [ETH, IP, TCP, DATA, FCS], pdu: 'Frame' } },
        },
        {
          say: 'And layer one turns the whole thing into pulses on the wire. Envelope, inside envelope, inside envelope.',
          show: { stack: { active: [1], labels: { 7: 'HTTP', 4: 'TCP', 3: 'IP', 2: 'Ethernet', 1: 'bits on copper' }, wrap: [ETH, IP, TCP, DATA, FCS], pdu: 'Bits' } },
          card: { type: 'lab', lab: 'ch1-1-under-the-hood', text: 'In Packet Tracer\'s Simulation mode you\'ll open real packets from this exact request and see every layer.' },
        },
        {
          say: 'Your turn. Step the request down the stack yourself, and watch each header get added.',
          tryit: { diagram: 'encap-stepper', page: 'encap', prompt: 'Tap through the steps and watch each layer add its header. (The stepper follows an HTTPS request on port 443; the layers work exactly the same way.) Press Continue when you\'re done.' },
        },
      ],
    },
    {
      id: 'xray',
      title: 'X-ray: inside one frame',
      page: 'l2',
      visual: { kind: 'xray', title: 'X-ray: one frame on the front desk\'s cable' },
      beats: [
        {
          say: 'Now let\'s freeze one of those frames on the cable between the front desk PC and the switch, and look inside it, byte by byte.',
          show: { xray: { rows: ETH_ROWS, bytes: BYTES, hiLayer: 2 } },
          sfx: 'whoosh',
        },
        {
          say: 'The first six bytes are the destination MAC address: the hardware address of the device this frame is headed to on this link. The records server is on the same local network, so that\'s the server\'s own network card.',
          show: { xray: { rows: ETH_ROWS, bytes: BYTES, hiLayer: 2, hi: 'Destination MAC' } },
        },
        {
          say: 'The next six bytes are the source: the front desk PC itself. Then a type field that says what\'s inside. Here, it\'s IPv4.',
          show: { xray: { rows: ETH_ROWS, bytes: BYTES, hiLayer: 2, hi: 'Type' } },
          card: { type: 'page', page: 'mac', text: 'MAC addresses up close: how the 48 bits are built, and who assigns them.' },
        },
        {
          say: 'Inside the frame sits the packet, with the IP addresses: from point eleven to point ten.',
          show: { xray: { rows: [...ETH_ROWS, ...IP_ROWS], bytes: BYTES, hiLayer: 3, hi: 'Destination IP' } },
        },
        {
          say: 'And inside that, the TCP segment, with destination port eighty: the web service on the records server.',
          show: { xray: { rows: [...ETH_ROWS, ...IP_ROWS, ...TCP_ROWS], bytes: BYTES, hiLayer: 4, hi: 'Destination port' } },
        },
        {
          say: 'Now, here\'s the detail that cracks a lot of tickets. If the server were on another network, that destination MAC would belong to the router instead. Hardware addresses change at every hop. IP addresses normally stay the same from end to end.',
          show: { xray: { rows: [...ETH_ROWS, ...IP_ROWS, ...TCP_ROWS], bytes: BYTES, hiLayer: 2, hi: 'Destination MAC' } },
          card: { type: 'exam', text: 'MAC address = layer 2, local to each hop. IP address = layer 3, end to end. A frame to a remote network is addressed to the router\'s MAC.' },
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
  ],
}

export default LESSON_1_1
