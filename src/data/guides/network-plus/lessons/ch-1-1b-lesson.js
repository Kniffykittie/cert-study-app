// Narrated video lesson for chapter 1.1, PART 2 of 2 (layers 3–7). Same version 2 template as Part 1 (see the header of
// ch-1-1-lesson.js). Story continues from Part 1: Records (.10) is local; the booking site (203.0.113.50) is on another network.

import { CHAPTER_1_1_MAP } from './ch-1-1-lesson'

const LESSON_1_1B = {
  id: 'np-1-1b',
  version: 2,
  title: 'The OSI Model, Part 2: Across Networks and Back Up the Stack',
  partTitle: 'Across networks and back up the stack',
  blurb: 'IP addresses and routing, the IP header field by field, what changes at every hop, ports and sockets, the TCP header field by field and UDP, the top three layers, one request wrapped and unwrapped, troubleshooting by layer, and TCP/IP.',
  minutes: 17,
  readyCheck: [
    {
      "q": "A packet leaves with a time to live of 64 and crosses four routers. What does it read when it arrives?",
      "options": {
        "A": "64",
        "B": "60",
        "C": "4",
        "D": "68"
      },
      "answer": "B",
      "explain": {
        "A": "Every router lowers the time to live by one.",
        "B": "Right. Four routers, four off: 63, 62, 61, 60.",
        "C": "Time to live counts down from where it started, not up from zero.",
        "D": "It only ever goes down."
      },
      "rewatch": "layer3"
    },
    {
      "q": "A frame crosses a router on its way to the booking site. What changes?",
      "options": {
        "A": "The source and destination IP addresses",
        "B": "Nothing at all",
        "C": "The MAC addresses, and the time to live drops by one",
        "D": "The port numbers"
      },
      "answer": "C",
      "explain": {
        "A": "The IP addresses stay the same from end to end (unless NAT is involved, which comes later).",
        "B": "The router builds a brand new frame for the next link.",
        "C": "Right. New MAC addresses for every link, the same IP addresses end to end, and one less hop on the counter.",
        "D": "Port numbers live at layer four, and routers leave them alone."
      },
      "rewatch": "hop"
    },
    {
      "q": "A live video call needs speed more than perfect delivery. Which transport fits it best?",
      "options": {
        "A": "UDP",
        "B": "TCP",
        "C": "ARP",
        "D": "IP"
      },
      "answer": "A",
      "explain": {
        "A": "Right. UDP has no handshake and no resends, so a lost piece is simply skipped instead of holding up the call.",
        "B": "TCP would resend lost pieces, and the call would stutter while it waits.",
        "C": "ARP finds MAC addresses. It doesn't carry data.",
        "D": "IP is layer three. The choice here is a layer four one."
      },
      "rewatch": "layer4"
    },
    {
      "q": "Every website fails to load, but you can ping the website's IP address. Which layer would you check next?",
      "options": {
        "A": "Layer one, the cable",
        "B": "Layer two, the switch",
        "C": "Layer three, the router",
        "D": "Layer seven, the name lookup (DNS)"
      },
      "answer": "D",
      "explain": {
        "A": "The ping works, so the cable is fine.",
        "B": "The ping crossed the switch, so layer two works too.",
        "C": "The ping reached the address, so routing works.",
        "D": "Right. The layers below are proven by the ping. Names failing while addresses work points at DNS."
      },
      "rewatch": "troubleshoot"
    },
    {
      "q": "In the TCP/IP model, which layer does a router work at?",
      "options": {
        "A": "Network access",
        "B": "Internet",
        "C": "Transport",
        "D": "Application"
      },
      "answer": "B",
      "explain": {
        "A": "Network access covers OSI layers one and two: switches and cables.",
        "B": "Right. TCP/IP's internet layer matches OSI layer three, where routers work.",
        "C": "Transport is ports, TCP, and UDP.",
        "D": "Application covers OSI layers five to seven."
      },
      "rewatch": "tcpip"
    }
  ],
  scenes: [
    {
      id: 'title2',
      title: 'Part two: across networks',
      noIntro: true,
      visual: { kind: 'anim', name: 'title', kicker: 'Network+ · Chapter 1.1 · Part 2', title: 'Across Networks', sub: 'IP addresses, routers, ports, TCP, and the trip back up the stack.' },
      beats: [
        { say: 'Welcome to part two of the OSI model. In part one, everything stayed on one local network: bits, frames, MAC addresses, switches, and ARP. Now the request has to leave the building, and that\'s where it gets interesting.', cues: { almost: 'part' }, sfx: [['whoosh', '#0']] },
        { say: 'Here\'s the puzzle I want you to carry through this whole video: MAC addresses only work on the local network. So how does a frame from the front desk ever reach a booking site out on the internet? By the end of this video, you\'ll know, and you\'ll follow one request all the way down the stack and back up.', cues: { puzzle: 'puzzle' } },
      ],
    },
    {
      id: 'map2',
      title: 'Your map for this chapter',
      short: 'The map',
      visual: { kind: 'anim', name: 'part-map', ...CHAPTER_1_1_MAP, current: 1 },
      beats: [
        { say: 'Here\'s the map again. Part one is behind you, and you\'re here, in part two.', cues: { here: 'here' }, sfx: [['pop', 'here']] },
        { say: 'In this part, we stay with the same request as it climbs: layer three and routers, layer four and ports, then the top three layers. Then we follow the whole trip, and troubleshoot it layer by layer. If part one still feels shaky, that\'s fine. Every idea from it comes back here, in a new setting.', cues: { items: 'stay' } },
      ],
    },
    {
      id: 'plan2',
      title: 'Today\'s class and your homework',
      short: 'The plan',
      visual: { kind: 'anim', name: 'class-plan', mode: 'intro', rowCues: ['v1', 'p1', 'l1', 'l2', 'today', 'p2', 'l3', 'l4', 'quiz'] },
      beats: [
        { say: 'Quick check on the plan. Before this class, you watched part one, read pages one to eight, and did Labs one and two.', cues: { v1: 'watched', p1: 'eight', l1: 'labs', l2: 'two' } },
        { say: 'If you haven\'t done the labs yet, that\'s okay. Watch this anyway, and just do them before the quiz.' },
        { say: 'Today\'s class is part two. Your homework after it is pages nine to sixteen, then Labs three and four, and then the chapter quiz.', cues: { today: 'two', p2: 'sixteen', l3: 'three', l4: 'four', quiz: 'quiz' }, sfx: [['pop', 'two']] },
      ],
    },
    {
      id: 'layer3',
      title: 'Layer 3: across networks',
      short: 'Layer 3: routing',
      page: 'l3',
      visual: { kind: 'anim', name: 'ip-route' },
      beats: [
        {
          say: 'Let\'s start climbing. Layer two moves frames between neighbors on one local network. But the clinic\'s booking site lives out on the internet, on a different network. Getting there is the job of layer three, the network layer.',
          cues: { nb: 'neighbors', bk: 'booking', l3: 'three' },
          sfx: [['whoosh', 'bk']],
        },
        {
          say: 'Layer three uses IP addresses, and an IP address has two parts. The first part names the network, like a street. The last part names the device, like a house number. Hold on to that picture, because everything at this layer builds on it.',
          cues: { ip: 'ip', two: 'two', st: 'street', hs: 'house' },
          sfx: [['click', 'st'], ['click', 'hs']],
        },
        {
          say: 'So look at the numbers. Every device on the front desk\'s network starts with the same three numbers: one ninety-two, one sixty-eight, ten. The booking site starts with two oh three, so it\'s on another network.',
          cues: { same: 'same', bks: 'booking', other: 'another' },
          sfx: [['buzz', 'other']],
        },
        {
          say: 'Now, the PC can\'t reach another network on its own, so it does the one thing it can: it sends the packet to its default gateway, the router. Remember that name, default gateway. It shows up on a lot of help desk tickets.',
          cues: { gw: 'gateway', rtr: 'router' },
          sfx: [['whoosh', 'gw']],
        },
        {
          say: 'The router reads the destination IP address, and checks its routing table: a short list of networks, like the clinic\'s own network and its North branch, and where to send each one.',
          cues: { read: 'reads', tbl: 'table', list: 'list' },
          sfx: [['tick', 'list']],
        },
        {
          say: 'Two oh three isn\'t on the list, so it matches the last line: anything else goes to the internet. That line is called the default route. Compare a packet for the North branch: it matches the North line, and goes out the link to North. The router always picks the line that matches best, and uses the default only when nothing else does. People often get that backwards, so say it to yourself once: best match first, the default only as a last resort.',
          cues: { last: 'last', inet: 'internet', dflt: 'default', north: 'north' },
          sfx: [['click', 'last'], ['whoosh', 'inet']],
        },
        {
          say: 'Every packet also carries a hop counter, called time to live. Each router it passes lowers it by one. So if it leaves the PC at sixty-four and crosses three routers, what does it read? Think about it for a second.',
          cues: { ttl: 'time', one: 'one' },
          sfx: [['tick', 'one', 1.3]],
          predict: { id: 'ttl', q: 'The packet left with a time to live of 64, and it crosses three routers in total. What does it read when it arrives?', options: ['64', '61', '3'], answer: 1, reveal: 'Sixty-one. Each router takes one off: 63, 62, 61.' },
        },
        {
          say: 'Sixty-one: one lower for every router. And if the counter ever reaches zero, the router throws the packet away. So a packet can never loop forever, even when two routers point at each other by mistake. That\'s the whole reason the counter exists.',
          cues: { done: 'sixty-one', zero: 'zero', loop: 'loop' },
          sfx: [['tick', '#7', 0.5], ['tick', '#7', 1.2], ['buzz', 'zero', 1.6]],
        },
        {
          say: 'On the exam: routers are layer three devices that join different networks, and the bundle at layer three, its protocol data unit or PDU, is called a packet.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
    },
    {
      id: 'ip-fields',
      title: 'Inside an IP packet',
      short: 'IP header up close',
      page: 'l3',
      visual: {
        kind: 'anim',
        name: 'header-fields',
        caption: 'IP header, the fields that matter',
        total: '20 bytes',
        totalCue: 'twenty',
        fields: [
          { k: 'ver', label: 'Version', size: '4 bits', cue: 'ver' },
          { k: 'ttl', label: 'Time to live', size: '1 byte', cue: 'ttl' },
          { k: 'proto', label: 'Protocol', size: '1 byte', cue: 'proto' },
          { k: 'src', label: 'Source IP', size: '4 bytes', cue: 'src' },
          { k: 'dst', label: 'Destination IP', size: '4 bytes', cue: 'dst' },
          { k: 'other', label: 'Other fields', size: 'length, checksum…', cue: 'other', dim: true },
        ],
        cols: [
          { name: 'Leaving the front desk', vals: { ver: '4', ttl: '64', proto: '6 (TCP)', src: '192.168.10.11', dst: '203.0.113.50', other: 'checksum 1C4E' } },
          { name: 'Three routers later', cue: 'later', vals: { ver: '4', ttl: '61', proto: '6 (TCP)', src: '192.168.10.11', dst: '203.0.113.50', other: 'checksum 1F4E' } },
        ],
      },
      beats: [
        {
          say: 'Now let\'s look at what layer three actually writes on the packet, the way you\'ll see it in a capture tool. There are lots of fields, but only five matter for this course, so that\'s where we\'ll focus.',
          cues: { five: 'five' },
          sfx: [['whoosh', '#0']],
        },
        {
          say: 'Version: four, for IPv4. Time to live: sixty-four, the hop counter you just watched. Protocol says what\'s inside: six means TCP, and seventeen means UDP. Those two numbers, six and seventeen, are worth memorizing.',
          cues: { ver: 'version', ttl: 'time', proto: 'protocol' },
          sfx: [['click', 'ver'], ['click', 'ttl'], ['click', 'proto']],
        },
        {
          say: 'Then the source address, the front desk, and the destination address, the booking site. Add a few housekeeping fields, like a length and a checksum, and that\'s twenty bytes.',
          cues: { src: 'source', dst: 'destination', other: 'housekeeping', twenty: 'twenty' },
          sfx: [['click', 'src'], ['click', 'dst']],
        },
        {
          say: 'Now the same packet, three routers later. The time to live is down to sixty-one, and each router redid the checksum to match. But the source and destination addresses haven\'t changed at all. Hang on to that, because the next scene depends on it.',
          cues: { later: 'later', same: 'changed' },
          sfx: [['whoosh', 'later']],
        },
        {
          say: 'On the exam: the IP header carries the source and destination IP addresses, the TTL, and a protocol number: six for TCP, seventeen for UDP.',
          pin: { type: 'exam', at: 'bottom' },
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
          say: 'Here\'s the detail that cracks a lot of tickets, so slow down with me here. Back to the booking site, on another network, behind a router.',
          cues: { other: 'another', rtr: 'router' },
        },
        {
          say: 'This is the part people mix up. The PC can\'t put the server\'s hardware address in the frame. It addresses the frame to the router instead, while the IP packet inside still says: deliver to the server. To learn the router\'s MAC address, the PC uses ARP, asking for its default gateway, not for the server.',
          cues: { cant: 'cant', go: 'router', ip: 'ip' },
          sfx: [['whoosh', 'go']],
          predict: { id: 'hop-change', q: 'At the router, the frame gets rebuilt for the next hop. What changes?', options: ['The MAC addresses', 'The IP addresses', 'Both of them'], answer: 0, reveal: 'The MAC addresses. A frame only lives for one hop; the IP packet inside keeps the same addresses end to end.' },
        },
        {
          say: 'At the router, the old Ethernet header comes off, and a brand new one goes on. Its source is now the router\'s own MAC address, and its destination is the server\'s.',
          cues: { off: 'off', on: 'new' },
          sfx: [['tick', 'off'], ['click', 'on'], ['pop', 'on', 0.35]],
        },
        {
          say: 'Then the frame makes its last hop. Hardware addresses change at every hop. The IP addresses normally stay the same, from end to end. Hop one: from the PC\'s MAC to the router\'s. Hop two: from the router\'s MAC to the server\'s. Both times, the same IP addresses inside.',
          cues: { hop: 'last', mac: 'hardware', ipsame: 'ip' },
          sfx: [['whoosh', 'hop']],
        },
        {
          say: 'On the exam: a frame headed to another network carries the router\'s MAC address, not the server\'s.',
          pin: { type: 'exam', at: 'top', text: 'A frame headed to another network carries the router\'s MAC address. MAC addresses change at every hop; IP addresses stay the same end to end.' },
        },
      ],
    },
    {
      id: 'layer4',
      title: 'Layer 4: ports, TCP, and UDP',
      short: 'Layer 4: ports',
      page: 'l4',
      visual: { kind: 'anim', name: 'ports-tcp' },
      beats: [
        {
          say: 'Layer three gets the packet to the right computer. But think about this: one server can run lots of services at once, a website, email, file sharing. So which one gets the data? That\'s layer four, transport.',
          cues: { pc: 'computer', web: 'website', mail: 'email', file: 'file', which: 'which', l4: 'four' },
          sfx: [['whoosh', 'pc']],
        },
        {
          say: 'Layer four uses port numbers. If the IP address is the building, the port is the apartment door. Web pages use door eighty, or four forty-three when they\'re secure. Sending email uses twenty-five. File sharing, four forty-five. Don\'t try to memorize every port today. Chapter one point four drills them, and these few are a good start.',
          cues: { port: 'port', bld: 'building', door: 'door', p80: 'eighty', p443: 'forty-three', p25: 'twenty-five', p445: 'forty-five' },
          sfx: [['click', 'p443'], ['click', 'p25'], ['click', 'p445']],
        },
        {
          say: 'Your side picks a temporary port too, a big number like fifty-one thousand, so the reply finds its way back to the right browser tab. Open two tabs to the same site, and each tab gets its own temporary port. An IP address plus a port is called a socket, and your socket plus the server\'s socket identify one conversation.',
          cues: { tmp: 'temporary', big: 'big', reply: 'reply' },
          sfx: [['whoosh', 'reply']],
        },
        {
          say: 'Layer four has two main protocols. TCP is the careful one. Before any data moves, it does a three-way handshake: SYN, short for synchronize, then SYN-ACK, then ACK, for acknowledge. SYN says: let\'s talk, and here\'s my starting number. SYN-ACK says: got it, and here\'s mine. ACK says: got yours. Now both sides are ready.',
          cues: { tcp: 'tcp', hs: 'handshake', syn: 'syn', synack: 'syn-ack', ack: 'ack' },
          sfx: [['tick', 'syn'], ['tick', 'synack'], ['tick', 'ack']],
        },
        {
          say: 'Then it numbers every piece of data, and the other side acknowledges what it got. If a piece goes missing, TCP sends it again. That\'s what reliable means, and you\'ll see that word on the exam.',
          cues: { num: 'numbers', acks: 'acknowledges', miss: 'missing', again: 'again' },
          sfx: [['buzz', 'miss'], ['whoosh', 'again'], ['chime', 'again', 1.2]],
        },
        {
          say: 'Now the other one. UDP skips all of that. No handshake, no acknowledgments, no resending. It just sends, which makes it faster and lighter.',
          cues: { udp: 'udp', no: 'no', just: 'just', fast: 'faster' },
          sfx: [['whoosh', 'just']],
          predict: { id: 'udp-call', q: 'A live video call loses one tiny piece of audio. Which is better?', options: ['TCP: resend the lost piece', 'UDP: skip the lost piece'], answer: 1, reveal: 'UDP. A resent piece would arrive seconds late, and hearing a word late only makes a live call worse, so live calls skip it and keep going.' },
        },
        {
          say: 'That\'s why web pages, email, and file transfers ride on TCP, while live calls and quick DNS lookups, on port fifty-three, ride on UDP. On a call, a late piece of voice is useless anyway, so resending it would only make things worse.',
          cues: { tcpL: 'web', udpL: 'live', dns: 'dns' },
          sfx: [['pop', 'tcpL'], ['pop', 'udpL']],
        },
        {
          say: 'On the exam: TCP is connection-oriented and reliable, with a handshake and acknowledgments. UDP is connectionless and best effort.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
    },
    {
      id: 'tcp-fields',
      title: 'Inside a TCP segment',
      short: 'TCP header up close',
      page: 'l4',
      visual: {
        kind: 'anim',
        name: 'header-fields',
        caption: 'TCP header, field by field',
        total: '20 bytes',
        totalCue: 'twenty',
        fields: [
          { k: 'sp', label: 'Source port', size: '2 bytes', cue: 'sp' },
          { k: 'dp', label: 'Destination port', size: '2 bytes', cue: 'dp' },
          { k: 'seq', label: 'Sequence number', size: '4 bytes', cue: 'seq' },
          { k: 'ack', label: 'Ack number', size: '4 bytes', cue: 'ack' },
          { k: 'flags', label: 'Flags', size: 'SYN, ACK, FIN…', cue: 'flags' },
          { k: 'win', label: 'Window', size: '2 bytes', cue: 'win' },
        ],
        cols: [
          { name: 'Front desk: SYN', vals: { sp: '51544', dp: '80', seq: '1000', ack: '—', flags: 'SYN', win: '64,240' } },
          { name: 'Server: SYN-ACK', cue: 'reply', vals: { sp: '80', dp: '51544', seq: '7000', ack: '1001', flags: 'SYN, ACK', win: '65,535' } },
        ],
        notes: [
          { cue: 'tiny', text: 'UDP header: two ports, a length, a checksum. 8 bytes.' },
          { cue: 'names', text: 'TCP bundle = segment · UDP bundle = datagram' },
        ],
      },
      beats: [
        {
          say: 'Let\'s open up the TCP header that layer four adds. This is how TCP actually keeps those promises.',
          cues: { prom: 'promises' },
          sfx: [['whoosh', '#0']],
        },
        {
          say: 'Two bytes of source port: the front desk\'s temporary port, fifty-one thousand five forty-four. Two bytes of destination port: eighty, the web service.',
          cues: { sp: 'source', dp: 'destination' },
          sfx: [['click', 'sp'], ['click', 'dp']],
        },
        {
          say: 'Then a sequence number, which numbers the data, so the other side can put it back in order and spot a gap. An acknowledgment number, which says: I\'ve got everything up to here. Flags mark special segments, like SYN, ACK, and FIN, to finish. And the window says how much the sender may send before it waits for an acknowledgment. You don\'t need every flag. Those three are the ones you\'ll actually see.',
          cues: { seq: 'sequence', ack: 'acknowledgment', flags: 'flags', win: 'window' },
          sfx: [['click', 'seq'], ['click', 'ack'], ['click', 'flags'], ['click', 'win']],
        },
        {
          say: 'Now the server\'s reply, the SYN-ACK. The ports have swapped: from eighty, back to fifty-one thousand five forty-four. And its acknowledgment number, one thousand and one, says: I got your number one thousand, send the next one.',
          cues: { reply: 'reply' },
          sfx: [['whoosh', 'reply']],
        },
        {
          say: 'UDP\'s header is tiny by comparison: two ports, a length, and a checksum. Eight bytes, against TCP\'s twenty. That\'s part of why UDP is lighter. And the names differ: a TCP bundle is a segment, and a UDP bundle is a datagram. That one\'s an easy exam point, so lock it in.',
          cues: { tiny: 'tiny', twenty: 'twenty', names: 'names' },
        },
      ],
    },
    {
      id: 'upper',
      title: 'Layers 5, 6, and 7',
      short: 'Layers 5–7',
      page: 'upper',
      visual: { kind: 'anim', name: 'upper-three' },
      beats: [
        {
          say: 'Above transport sit the top three layers, where the network meets your application. Real protocols often do all three jobs at once, but the exam asks about each one by name. So let\'s take them one at a time.',
          cues: { top: 'three', app: 'application', exam: 'exam' },
        },
        {
          say: 'Layer five, session, starts the conversation, keeps track of it, and ends it, a bit like the host of an online meeting. It can also keep save points, so a long transfer picks up where it stopped. Say the Wi-Fi drops halfway through downloading an X-ray: with a save point, it resumes instead of starting over.',
          cues: { l5: 'five', start: 'starts', ends: 'ends', host: 'host', save: 'save', resume: 'picks' },
          sfx: [['click', 'save'], ['whoosh', 'resume']],
        },
        {
          say: 'Layer six, presentation, makes sure the data arrives in a form the other side can read: text encoding, image formats like JPEG, compression, and encryption. Your phone shrinking a photo before it sends it is presentation at work. And the encryption inside HTTPS counts as a layer six job in the model, even though HTTPS itself is a layer seven protocol.',
          cues: { l6: 'six', form: 'form', enc: 'encoding', jpg: 'jpeg', zip: 'compression', lock: 'encryption' },
          sfx: [['pop', 'enc'], ['pop', 'jpg'], ['pop', 'zip'], ['click', 'lock']],
        },
        {
          say: 'Layer seven, application, is the set of protocols that apps use to talk: HTTP for web pages, DNS for names, DHCP for addresses, and SMTP for email. Those four are worth knowing cold.',
          cues: { l7: 'seven', http: 'http', dns: 'dns', dhcp: 'dhcp', smtp: 'smtp' },
          sfx: [['pop', 'http'], ['pop', 'dns'], ['pop', 'dhcp'], ['pop', 'smtp']],
        },
        {
          say: 'Here\'s a trick that catches a lot of people. Your browser isn\'t at any layer: it\'s a program. Layer seven is the protocol it speaks, like HTTP.',
          cues: { trick: 'trick' },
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
          say: 'Now let\'s put it all together, and watch the wrapping happen for real. The front desk\'s browser asks for the records page, so at layer seven, HTTP writes the request.',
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
          say: 'Remember the letter, box, crate, and container from part one? The letter is the data. The box is the segment, the crate is the packet, and the container is the frame. Each bundle is a protocol data unit, or PDU.',
          cues: { turn: 'remember', lt: 'letter#2', bx: 'box#2', cr: 'crate#2', ct: 'container#2' },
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
          say: 'Now let\'s freeze the frame we just built, on the cable between the front desk PC and the switch, and look inside it. This is exactly what a capture tool shows you.',
          cues: { freeze: 'freeze', inside: 'inside' },
          sfx: [['freeze', '#0', 1.45], ['whoosh', 'inside']],
          predict: { id: 'mac-bytes', kind: 'bytes', multi: true, q: 'These are the first fourteen bytes of the frame. Tap the six bytes that make up the destination MAC address.', options: ['00', '0c', '85', '9e', '22', '0a', '00', '0c', '85', '4a', '11', '0b', '08', '00'], answer: [0, 1, 2, 3, 4, 5], reveal: 'The first six. An Ethernet frame starts with the destination, then the source in the next six, then two bytes that say what\'s inside. Notice both addresses start 00:0C:85: the same maker\'s first half.' },
        },
        {
          say: 'So the first six bytes are the destination MAC for this link: the records server\'s own network card, because it\'s on the same local network. The next six are the source, the front desk PC. Then two bytes say what\'s inside: IPv4.',
          cues: { hex: 0, six: 'six', dst: 'destination', link: 'link', note: 'records', card: 'card', src: 'source', typ: 'two', here: 'inside', v4: 'ipv4' },
        },
        {
          say: 'Inside the frame sits the packet, from point eleven to point ten. And inside that, the TCP segment, to port eighty: the web service on the records server.',
          cues: { pkt: 'packet', ipad: 'packet', a11: 'eleven', a10: 'ten', seg: 'segment', dport: 'port', p80: 'eighty' },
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
          say: 'Now follow that frame to the records server, and watch it unwrap. That\'s called decapsulation. Each layer reads its own header, takes it off, and passes the rest up. It\'s just the wrapping, in reverse.',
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
          say: 'Here\'s the part people miss. The devices along the way unwrap too, but only as far as they need. A switch stops at the frame, layer two. A router opens the packet, layer three.',
          cues: { way: 'way', need: 'need' },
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
          say: 'So you check in order. Bottom-up starts at the cable and climbs: best when you have no idea where the fault is. Top-down starts at the app: best when just one app is failing. Divide and conquer starts in the middle, usually with a ping, a quick are-you-there test at layer three. If you\'re ever unsure which to use, bottom-up is never wrong. It\'s just slower.',
          cues: { bu: 'bottom-up', td: 'top-down', dc: 'divide', ping: 'ping' },
          sfx: [['whoosh', 'bu'], ['whoosh', 'td'], ['whoosh', 'dc']],
        },
        {
          say: 'Here\'s the habit that makes this fast: symptoms point to layers. No link light? Layer one.',
          cues: { sym: 'symptoms', link: 'link', l1: 'one' },
          sfx: [['click', 'l1']],
        },
        {
          say: 'Ping works, but the web page won\'t load? Look at layers four to seven: a blocked port, or a service that\'s down.',
          cues: { pw: 'works', l47: 'four', port: 'port', svc: 'service' },
          sfx: [['click', 'l47']],
        },
        {
          say: 'Now one I want you to think about. It works by IP address, but not by name?',
          cues: { ipok: 'ip', name: 'name' },
          predict: { id: 'dns', q: 'It works by IP address, but not by name. What\'s broken?', options: ['DNS', 'The cable', 'ARP'], answer: 0, reveal: 'DNS, the service that turns names into IP addresses. The cable is fine, because the IP address works.' },
        },
        {
          say: 'That\'s DNS, at layer seven. When addresses work and names don\'t, check the name service first.',
          cues: { dns: 'dns' },
          sfx: [['click', 'dns']],
        },
        {
          say: 'Try this one: a PC reaches everything on its own network, but nothing beyond it. Local works, remote fails: that points to layer three, usually a wrong default gateway.',
          cues: { try: 'try' },
        },
        {
          say: 'On the exam: fix the lowest broken layer first. A fault at layer one breaks every layer above it.',
          pin: { type: 'exam', at: 'top' },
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
          say: 'One last piece, and it clears up a lot of confusion. OSI isn\'t the only model. The internet actually runs on TCP/IP, and its model has just four layers.',
          cues: { osi: 'osi', tcpip: 'tcp/ip', four: 'four' },
          sfx: [['whoosh', 'tcpip']],
        },
        {
          say: 'Its application layer covers OSI layers five, six, and seven. Transport is layer four. Internet is layer three. And network access covers layers one and two.',
          cues: { app: 'application', tr: 'transport', inet: 'internet', na: 'access' },
          sfx: [['click', 'app'], ['click', 'tr'], ['click', 'inet'], ['click', 'na']],
        },
        {
          say: 'Now put the two models together. A router works at OSI layer three, the network layer. In TCP/IP, that\'s the internet layer.',
          cues: { pair: 'together', inet2: 'internet' },
        },
        {
          say: 'On the exam: TCP/IP\'s application layer covers OSI layers five to seven. A bare layer number, like layer three, means the OSI layer.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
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
          say: 'MAC addresses change at every hop. IP addresses go end to end. And ports pick the app. If that makes sense to you now, you\'ve understood the hardest idea in this chapter.',
          cues: { r3: 'mac', r4: 'ports' },
          sfx: [['pop', 'r3'], ['pop', 'r4']],
        },
        {
          say: 'And when you have no idea where a fault is, start at the bottom, and climb. You did exactly that with Dana\'s ticket, and it works on every ticket after it.',
          cues: { brk: 'fault', bot: 'bottom', climb: 'climb' },
          sfx: [['chime', 'bot', 1.7]],
        },
      ],
    },
    {
      id: 'homework2',
      title: 'Your homework',
      short: 'Homework',
      visual: { kind: 'anim', name: 'class-plan', mode: 'homework', rowCues: ['p2', 'l3', 'l4', 'quiz', 'next'] },
      beats: [
        { say: 'Here\'s your homework. Read pages nine to sixteen first. They go deeper on everything from today, with worked examples you can take at your own pace.', cues: { p2: 'sixteen' } },
        { say: 'Then two labs. Lab three, Ticket ten forty-two, has you fix faults at three different layers, working bottom-up, the way you just learned. Lab four, Under the Hood, follows a real web request: DNS, the TCP handshake, and HTTP.', cues: { l3: 'ticket', l4: 'hood' } },
        { say: 'Last, take the chapter quiz. Score eighty percent, and chapter one point one is done. Next up is chapter one point two: the boxes that sit in a network\'s path, like firewalls and load balancers. I\'ll see you in the next class.', cues: { quiz: 'quiz', next: 'next' } },
      ],
    },
  ],
}

export default LESSON_1_1B
