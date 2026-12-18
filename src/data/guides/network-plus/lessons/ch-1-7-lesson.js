// Narrated video lesson for chapter 1.7 (IPv4 addressing and subnetting), PART 1 of 3: "Reading an IPv4 address"
// (chapter pages 1–4). An ORIGINAL script written for listening, in the teacher voice, following the version 2 template
// documented at the top of ch-1-1-lesson.js. Part 2 is ch-1-7b-lesson.js, Part 3 (the subnetting workout) ch-1-7c-lesson.js.
//
// SOURCE OF TRUTH: the approved video plan, docs/video-plans/network-plus-1-7.md (APPROVED v3), which also holds the
// sections all three parts share (the chapter map, the learning path, the class-plan intro, the shared components and
// the component changes CC1–CC9). This file is GENERATED from the plan by the scratchpad generator (l17/L/gen_p1.py):
// every `say` is the plan's SAY line word for word (exam pins included), and every cue comes from its SHOW / Phone lines
// («word» → key = the word lower-cased with everything but letters and digits removed, «word#2» = its second occurrence
// in the beat, «word→key» = an explicit key; keys are unique within a scene). Change the plan first, then this file; the
// `// bN` comment above each beat is the plan's beat label. `visual` holds the per-scene data the plan gives as data
// (the title, map, class-plan and homework options); the scene builders add the on-screen text their components need
// from the plan's SHOW lines.
// Animation components: src/components/guide/lessonAnims/np-1-7.js (the shared drawings: BitCells, MaskLine, AndLadder,
// DecLadder, the BlockLine family, AddressCard, LanMap, MaskLadder, PowRow, AddrGrid …), np-1-7a.js (open, octets,
// two-parts, mask, place, to-binary, nine, prefix) and np-1-7b.js (hosts, and, and26, reserved, block, big-block, tiny,
// solve); title, map, plan, next1 and homework1 are teach.js scenes.
//
// Story: Dana forwards a ticket: a new PC, set up by hand last night, can't load any web page and can't reach FrontDesk
// on the same switch. Its settings read 192.168.10.70 / 255.255.255.192 / 192.168.10.1; one of the three numbers is
// wrong. The ticket docks as a chip and returns where the toolkit touches it (two-parts b3, mask b5, prefix b1, and26);
// solve finds the block (.64–.127), the gateway outside it, the fix (mask 255.255.255.0) and stamps the ticket CLOSED.
// Three spoken guesses, each answered aloud in the next beat and carried as a `predict` object (pauses stay off by
// default): to-binary b4 → b5 (G1), and26 b1 → b2 (G2), solve b2 → b3 (G3).
//
// Scenes (21, 98 beats, 3,999 words): open (ticket-open) · title (title-icons) · map (part-map, three parts) · plan
// (class-plan intro, laterSummary) · octets (addr-bits) · two-parts (two-parts) · mask (mask-line) · place (bit-place) ·
// to-binary (to-binary) · nine (mask-nine) · prefix (prefix-mask) · hosts (host-count, exam pin) · and (and-ladder) ·
// and26 (and-ladder) · reserved (reserved-ends, exam pin) · block (block-size) · big-block (block-third, exam pin) · tiny
// (tiny-blocks, exam pin) · solve (ticket-solve, exam pin) · next1 (part-map closing) · homework1 (class-plan homework +
// practice panel). Sound effects: the plan's Conventions list (`pop` ticket and card rows, `buzz` failed pings, `tick`
// counters, `chime` payoffs, `thud` the CLOSED stamp). Not recorded yet: no audio module and no marks file (lessons.js
// registers the bare lesson as a draft).

// The chapter map all three parts share (plan "Shared sections → The chapter map"); Parts 2 and 3 import it. Part 2's
// items are in teaching order. `minutes` are estimates until recording (plan "Length": ≈ 25 / ≈ 30 / ≈ 27 min); replace
// them with the recorded lengths (the part-map shows them on each map scene's minutes cue).
export const CHAPTER_1_7_MAP = {
  chapter: 'Chapter 1.7 · IPv4 addressing',
  parts: [
    {
      title: 'Reading an IPv4 address',
      short: 'Reading an IPv4 address',
      minutes: 24,
      items: ['32 bits, two parts', 'Binary in your head', 'Masks and prefixes', 'Network, broadcast, usable'],
    },
    {
      title: 'Carving, combining, and special addresses',
      short: 'Carving, combining, special',
      minutes: 29,
      items: ['Subnetting', 'VLSM', 'Classes', 'Summarization', 'Private and public', 'APIPA and loopback'],
    },
    {
      title: 'Subnetting workout',
      short: 'Subnetting workout',
      minutes: 28,
      items: ['Ten exam patterns', 'h, b and the block'],
    },
  ],
}

// Lab ids (network-plus-guide.js) and their class-plan descriptions (≤ 30 characters; Part 2's plan "Class plan rows").
// Part 1 names no lab rows (none follows video 1); Part 2's plan and homework scenes use these.
export const LAB_DESC_1_7 = {
  'ch1-7-what-kind-of-address': 'A tablet gets APIPA',
  'ch1-7-carve-the-block': 'Build the VLSM plan',
  'ch1-7-one-route-for-four': 'One route, four networks',
}

const LESSON_1_7 = {
  id: 'np-1-7',
  version: 2,
  title: 'IPv4 Addressing, Part 1: Reading an IPv4 Address',
  partTitle: 'Reading an IPv4 address',
  blurb: 'What an IPv4 address really is: thirty-two bits in four octets, a network part and a host part, the subnet mask and the prefix length, the binary you can do in your head, how many hosts a prefix gives, how a device uses the mask, and the network, broadcast and usable addresses of any block, as Dana\'s new PC gets its wrong number found with nothing but a pencil.',
  // estimate until recording (plan "Length": ≈ 25 min recorded)
  minutes: 24,
  // plan "Ready check" (numbers checked with Python's ipaddress; none copied from the quiz)
  readyCheck: [
    {
      q: 'What is 11110000 in decimal?',
      options: { A: '15', B: '224', C: '240', D: '248' },
      answer: 'C',
      explain: {
        A: 'That\'s 00001111, the four ones on the right. Here the ones are on the left: 128 + 64 + 32 + 16.',
        B: 'That\'s 11100000, three ones. Count again: four ones, so add the 16 too.',
        C: 'Right. Four ones on the left: 128 + 64 + 32 + 16 = 240.',
        D: 'That\'s 11111000, five ones. Here there are four: 128 + 64 + 32 + 16 = 240.',
      },
      rewatch: 'place',
    },
    {
      q: 'What is /28 as a dotted-decimal mask, and how many usable hosts does it give?',
      options: { A: '255.255.255.240, 14 hosts', B: '255.255.255.240, 16 hosts', C: '255.255.255.248, 14 hosts', D: '255.255.255.224, 30 hosts' },
      answer: 'A',
      explain: {
        A: 'Right. Four ones in the last octet make 240, and four host bits give two to the fourth, minus two: 14.',
        B: 'The mask is right, but two of the 16 addresses are reserved: the network and the broadcast. 14 are usable.',
        C: '248 is five ones in the last octet: that\'s /29. /28 has four: 240.',
        D: 'That\'s /27: three ones in the last octet and five host bits. /28 has four host bits.',
      },
      rewatch: 'prefix',
    },
    {
      q: 'What are the network and broadcast addresses of 192.168.10.150/27?',
      options: { A: '192.168.10.128 and 192.168.10.159', B: '192.168.10.144 and 192.168.10.159', C: '192.168.10.128 and 192.168.10.191', D: '192.168.10.0 and 192.168.10.255' },
      answer: 'A',
      explain: {
        A: 'Right. /27 is 224, so the block size is 256 − 224 = 32. Counting in 32s: 128, 160. 150 is in the block from 128 to 159.',
        B: '144 would start a block of 16, which is /28. /27 has blocks of 32.',
        C: 'That\'s a block of 64, which is /26. /27 has blocks of 32: 128 to 159.',
        D: 'That\'s the whole /24. The /27 cuts it into blocks of 32.',
      },
      rewatch: 'block',
    },
    {
      q: 'What is the broadcast address of 172.16.12.9/22?',
      options: { A: '172.16.12.255', B: '172.16.13.255', C: '172.16.15.254', D: '172.16.15.255' },
      answer: 'D',
      explain: {
        A: 'The line falls in the third octet, so the block spans more than one third-octet value. /22 is 252: blocks of 4, so 12 to 15.',
        B: 'That\'s a block of 2 in the third octet, which is /23. /22 has blocks of 4: 12 to 15.',
        C: 'That\'s the last usable address. The broadcast is the one after it: 172.16.15.255.',
        D: 'Right. /22 is 255.255.252.0, so count in 4s in the third octet: 12 to 15. The last address is 172.16.15.255.',
      },
      rewatch: 'big-block',
    },
    {
      q: 'A PC is set to 192.168.10.130 with mask 255.255.255.192 and gateway 192.168.10.1. Why can\'t it reach the internet?',
      options: { A: '.130 is the broadcast address of its block', B: '255.255.255.192 isn\'t a valid mask', C: 'Its gateway is outside its block, which runs from .128 to .191', D: '.130 is the network address of its block' },
      answer: 'C',
      explain: {
        A: 'The block is .128 to .191, so its broadcast is .191. .130 is a usable host address.',
        B: '192 is one of the nine mask values: two ones, then six zeros. It\'s /26.',
        C: 'Right. Blocks of 64: .130 is in .128 to .191, and .1 is in .0 to .63. A host can\'t count on a gateway outside its own network, and on the exam that fails.',
        D: 'The network address is .128. .130 is a usable host address.',
      },
      rewatch: 'solve',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'The PC that can\'t reach the front desk',
      short: 'The new PC',
      noIntro: true,
      page: 'scenarios',
      visual: { kind: 'anim', name: 'ticket-open' },
      beats: [
        // b0
        {
          say: 'Last class, I promised to explain all those slash thirties in your labs. To do that, we have to start at the very beginning: what an IPv4 address really is. And Dana has sent us a ticket that\'s going to need every bit of it.',
          cues: { promised: 'promised', thirties: 'thirties', start: 'start', beginning: 'beginning', ipv4: 'ipv4', ticket: 'ticket', bit: 'bit' },
          sfx: [['pop', 'ticket']],
        },
        // b1
        {
          say: 'Someone set up a new PC by hand last night, plugged into the same switch as everyone else. This morning, it can\'t load a single web page, and it can\'t reach FrontDesk either.',
          cues: { new: 'new', hand: 'hand', switch: 'switch', web: 'web', frontdesk: 'frontdesk' },
          sfx: [['buzz', 'web'], ['buzz', 'frontdesk']],
        },
        // b2
        {
          say: 'Here are its settings, straight from the screen. Address: one ninety-two dot one sixty-eight dot ten dot seventy. Subnet mask: two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two. Default gateway: dot one, which is R1.',
          cues: { settings: 'settings', address: 'address', mask: 'mask', m192: 'ninetytwo#2', gateway: 'gateway', r1: 'r1' },
          sfx: [['pop', 'address']],
        },
        // b3
        {
          say: 'Every one of those looks normal. Dana\'s question is a good one: it\'s on the same switch as FrontDesk, so why can\'t it reach it? One of those three numbers is wrong.',
          cues: { normal: 'normal', question: 'question', sw3: 'switch', three: 'three', wrong: 'wrong' },
        },
        // b4
        {
          say: 'By the end of this class, you\'ll find which one with nothing but a pencil. You just need to read an address the way the PC does: as bits.',
          cues: { find: 'find', pencil: 'pencil', way: 'way', bits: 'bits' },
        },
      ],
    },
    {
      id: 'title',
      title: 'Reading an IPv4 Address',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 1.7 · Part 1',
        title: 'Reading an IPv4 Address',
        sub: 'Bits, masks, prefixes, and the network, broadcast, and usable addresses.',
        icons: ['pc', 'switch', 'router', 'server', 'cloud'],
        pill: { text: 'Part 1 of 3', cue: 'p1' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter one point seven: IPv4 addressing and subnetting. Part one: reading an IPv4 address.',
          cues: { almost: 'subnetting', p1: 'one#2' },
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
        ...CHAPTER_1_7_MAP,
        current: 0,
        // CC4: on desktop an item longer than the card's line wraps once ("Network, broadcast, usable")
        wrapItems: true,
        previewCue: 'preview',
        minutesCue: 'mins',
        itemCues: ['i1', 'i2', 'i3', 'i4'],
        peekCues: { peek2: 1, peek3: 2 },
        peekEndCue: 'settle',
        brightenCues: { mh: 0, cb: 1, conversion: 0 },
        // two fixed tags (both leave on b1's first cue, i1), then the aside in the first tag's place. All three sit inside
        // Part 1's card under its items (desktop x 40–318, items end ≈ y 400; at y 506 they crossed the cards' bottom
        // borders and the pills ran past the 24-unit margin); phones centre them in Part 1's open card.
        tags: [
          { text: 'most math on the exam', cue: 't1', out: 'i1', at: [179, 426], pAt: [270, 420], pAnchor: 'middle' },
          { text: '+ useful on the job', cue: 't2', out: 'i1', at: [179, 460], pAt: [270, 456], pAnchor: 'middle' },
        ],
        // the aside stays to the scene's end (plan b2: "it stays"; a long dur instead of `out`)
        aside: { text: 'every step, bit by bit', cue: 'aside', dur: 60, at: [179, 443], anchor: 'middle', pAt: [270, 450] },
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map. Addressing is the most math-heavy topic on the whole exam, and one of the most useful on the job, so this chapter is three classes. Today, we learn to read a single address. Next time, we carve blocks of addresses up and combine them. And the third class is a workout: every pattern the exam asks, worked one at a time.',
          cues: { here: 'map', mh: 'mathheavy', t1: 'exam', t2: 'job', mins: 'classes', preview: 'single', peek2: 'carve', cb: 'combine', peek3: 'workout', settle: 'time#2' },
        },
        // b1
        {
          say: 'Today has four steps. An address is thirty-two bits in two parts. The binary you need, which you can do in your head. Masks and prefixes, which say where the parts split. And the network, broadcast and usable addresses of any block.',
          cues: { i1: 'parts', i2: 'head', i3: 'prefixes', i4: 'usable' },
        },
        // b2
        {
          say: 'We\'ll go slowly. I\'ll show every conversion bit by bit, every time, so nobody gets left behind.',
          cues: { aside: 'slowly', conversion: 'conversion', bye: 'behind' },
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
        rowCues: ['today', 'p', 'v2', 'p2', 'g1', 'g2', 'g3', 'v3', 'p3', 'quiz'],
        previewRows: true,
        // b0 «slowly»: the pages row pulses; b1 «labs»: the three lab rows pulse together (round 1: the real rows replace
        // the CC2 one-row summary, which crammed the rest of the chapter into ~9 px text)
        rowPulse: { slowly: 'p' },
        rowPulseMore: { labs: ['g1', 'g2', 'g3'] },
        labDesc: LAB_DESC_1_7,
      },
      beats: [
        // b0
        {
          say: 'Here\'s how it works. This video is today\'s class. Your homework afterwards is short: the first four pages of the chapter, which go over everything from today, slowly.',
          cues: { today: 'video', p: 'four', slowly: 'slowly' },
        },
        // b1
        {
          say: 'Then the second class, with its pages and all three labs: you\'ll sort the clinic\'s addresses by type in Packet Tracer, carve a block for a new building, and cover four networks with one route. Then the workout class, its two pages, and the chapter quiz.',
          cues: { v2: 'second', p2: 'pages', labs: 'labs', g1: 'addresses', g2: 'carve', g3: 'one', v3: 'workout', p3: 'two', quiz: 'quiz' },
        },
      ],
    },
    {
      id: 'octets',
      title: 'Thirty-two bits, four octets',
      short: '32 bits, 4 octets',
      page: 'ipv4-anatomy',
      visual: { kind: 'anim', name: 'addr-bits' },
      beats: [
        // b0
        {
          say: 'Let\'s start with an address you know: FrontDesk\'s, one ninety-two dot one sixty-eight dot ten dot eleven. You\'ve seen it in almost every lab since Lab one. To you, it\'s four numbers. To FrontDesk, it\'s one number, thirty-two bits long.',
          cues: { frontdesks: 'frontdesks', eleven: 'eleven', lab: 'lab', four: 'four', onenum: 'number', thirtytwo: 'thirtytwo' },
        },
        // b1
        {
          say: 'Nobody wants to read thirty-two ones and zeros, so they\'re chopped into four groups of eight. Each group of eight bits is called an octet, and each octet is written as an ordinary number from zero to two fifty-five, with dots in between. That style is called dotted decimal.',
          cues: { noise: 'ones', chopped: 'chopped', eight: 'eight', octet: 'octet', zero: 'zero', dots: 'dots', decimal: 'decimal' },
        },
        // b2
        {
          say: 'Here are FrontDesk\'s real bits. Don\'t try to read them yet; in a few minutes you\'ll be able to. For now, just notice that each octet\'s eight bits stand for the one number above them.',
          cues: { real: 'real', yet: 'yet', minutes: 'minutes', notice: 'notice', above: 'above' },
        },
      ],
    },
    {
      id: 'two-parts',
      title: 'Network part, host part',
      page: 'ipv4-anatomy',
      visual: { kind: 'anim', name: 'two-parts' },
      beats: [
        // b0
        {
          say: 'Every address has two parts, a bit like a street address has a street name and a house number. The network part says which network the device is on, and every device on that network shares it. The host part says which device it is, and it\'s different for every device.',
          cues: { two: 'two', street: 'street', house: 'house', netp: 'network', device: 'device', shares: 'shares', hostp: 'host', different: 'different' },
        },
        // b1
        {
          say: 'For FrontDesk, the network part is one ninety-two dot one sixty-eight dot ten, and the host part is eleven. I\'ll show you how we know where it splits in a minute. ExamRoom, at dot twelve, has the same network part, so it\'s a neighbor. WebHost is out on the internet, at one ninety-eight dot fifty-one dot one hundred dot ten. It doesn\'t share that network part.',
          cues: { frontdesk: 'frontdesk', ten: 'ten', eleven: 'eleven', how: 'splits', examroom: 'examroom', neighbor: 'neighbor', webhost: 'webhost', inet: 'internet', ninetyeight: 'ninetyeight', share: 'share' },
        },
        // b2
        {
          say: 'That difference decides everything. Every time FrontDesk sends a packet, it asks one question: is this address on my network? If yes, it delivers the packet directly, through the switch. If not, it hands the packet to its default gateway, R1, to route it on.',
          cues: { decides: 'decides', question: 'question', yes: 'yes', switch: 'switch', not: 'not', gateway: 'gateway' },
        },
        // b3
        {
          say: 'Every device makes that decision for every packet, and it all depends on one thing: where the line between the two parts falls. Get the line wrong, and a device sends local traffic to the router, or tries to reach a far-away server directly. Keep that in mind: it\'s our first clue about the new PC.',
          cues: { dec: 'decision', depends: 'depends', line: 'line', wrong: 'wrong', router: 'router', directly: 'directly', pc: 'pc' },
        },
      ],
    },
    {
      id: 'mask',
      title: 'The mask draws the line',
      page: 'ipv4-anatomy',
      visual: { kind: 'anim', name: 'mask-line' },
      beats: [
        // b0
        {
          say: 'So where does the line fall? The address alone can\'t tell you. That\'s the job of the subnet mask. A subnet is one network, or one piece of a bigger one. The mask is a second thirty-two-bit number, written next to the address.',
          cues: { cand: 'line', alone: 'alone', mask: 'mask', sub0: 'subnet#2', piece: 'piece', mrow: 'thirtytwobit' },
        },
        // b1
        {
          say: 'In the mask, a one bit means the address bit in the same position is part of the network, and a zero bit means it\'s part of the host. The ones always come first, in one unbroken run. The clinic\'s mask is two fifty-five dot two fifty-five dot two fifty-five dot zero.',
          cues: { one: 'one', position: 'position', n1: 'network', zero: 'zero', h1: 'host', first: 'first', unbroken: 'unbroken', clinics: 'clinics', d0: 'zero#2' },
        },
        // b2
        {
          say: 'Each two fifty-five is eight ones in a row; I\'ll show you why in a few minutes. So the first three octets are network, and the last octet is host. The mask draws the line.',
          cues: { eight: 'eight', few: 'few', three: 'three', last: 'last', ml: 'line' },
        },
        // b3
        {
          say: 'Writing two fifty-five three times gets old, so there\'s a shorter way: just count the ones. Twenty-four ones is written slash twenty-four, and that\'s called the prefix length. You\'ll also hear it called CIDR notation; more on CIDR next class. One ninety-two dot one sixty-eight dot ten dot eleven slash twenty-four says the address and the line in one go.',
          cues: { old: 'old', count: 'count', twentyfour: 'twentyfour', slash: 'slash', prefix: 'prefix', cidr: 'cidr', ninetytwo: 'ninetytwo', s24: 'slash#2', go: 'go' },
          sfx: [['tick', 'count']],
        },
        // b4
        {
          say: 'Here\'s a way to picture it. A phone number has an area code and then the line number. Two phones with the same area code make a local call; a different area code is long distance. The network part is the area code, the host part is the line number, and long distance means going through the default gateway.',
          cues: { picture: 'picture', area: 'area', ln: 'line', local: 'local', long: 'long', network: 'network', host: 'host', ld: 'long#2', gateway: 'gateway' },
        },
        // b5
        {
          say: 'And here\'s where the picture breaks. In a number like this, the area code is always three digits. An IP network part can be any length, because the mask can move the line. That\'s the whole trick behind subnetting. And that\'s our main suspect for the new PC: its mask may have moved the line. By the end of class, you\'ll know for sure.',
          cues: { breaks: 'breaks', d3: 'three', length: 'length', move: 'move', subnetting: 'subnetting', trouble: 'suspect', moved: 'moved', sure: 'sure' },
          sfx: [['tick', 'move', 0.15], ['tick', 'move', 0.3], ['pop', 'sure']],
        },
      ],
    },
    {
      id: 'place',
      title: 'Binary place values',
      page: 'binary',
      visual: { kind: 'anim', name: 'bit-place' },
      beats: [
        // b0
        {
          say: 'Now the part most people dread: binary. Here\'s the good news. You only ever need one octet at a time, eight bits, and there\'s one simple method that never changes.',
          cues: { dread: 'dread', octet: 'octet', eight: 'eight', method: 'method' },
        },
        // b1
        {
          say: 'In ordinary decimal numbers, each digit is worth ten times the one to its right: ones, tens, hundreds. In binary, each bit is worth two times the one to its right. So start at the right with one, and keep doubling: two, four, eight, sixteen, thirty-two, sixty-four, one twenty-eight.',
          cues: { decimal: 'decimal', ten: 'ten', hundreds: 'hundreds', bin: 'binary', two: 'two', start: 'start', v2: 'two#2', four: 'four', v8: 'eight', sixteen: 'sixteen', thirtytwo: 'thirtytwo', sixtyfour: 'sixtyfour', v128: 'twentyeight' },
        },
        // b2
        {
          say: 'Those eight place values, one twenty-eight down to one, are the numbers you\'ll use on every page of this chapter. Write them across the top of your scratch paper before you start any question.',
          cues: { pv: 'eight', dn: 'down', every: 'every', write: 'write', scratch: 'scratch', question: 'question' },
        },
        // b3
        {
          say: 'Reading binary is just adding. A one bit adds its place value, and a zero adds nothing. Take an octet that starts with two ones, then six zeros. The one twenty-eight bit is on, and the sixty-four bit is on. One twenty-eight plus sixty-four: one ninety-two.',
          cues: { adding: 'adding', adds: 'adds', nothing: 'nothing', take: 'take', ones: 'ones', zeros: 'zeros', twentyeight: 'twentyeight', s64: 'sixtyfour', plus: 'plus', ninetytwo: 'ninetytwo' },
        },
        // b4
        {
          say: 'That\'s the one ninety-two at the start of every address in the clinic. Here\'s another: the thirty-two bit, the four bit, and the one bit are on. Thirty-two plus four plus one is thirty-seven.',
          cues: { st4: 'start', another: 'another', c32: 'thirtytwo', c4: 'four', b1: 'bit#3', thirtyseven: 'thirtyseven' },
        },
        // b5
        {
          say: 'And with all eight bits on, the sum is two fifty-five, the biggest one octet can hold. That\'s why you\'ll never see a three hundred in an address.',
          cues: { all: 'all', sum: 'sum', fiftyfive: 'fiftyfive', biggest: 'biggest', hundred: 'hundred' },
        },
      ],
    },
    {
      id: 'to-binary',
      title: 'From a number to bits',
      page: 'binary',
      visual: { kind: 'anim', name: 'to-binary' },
      beats: [
        // b0
        {
          say: 'Going the other way, from a number to bits, uses subtraction. Start at the left. Ask: does this place value fit into what\'s left? If it does, write a one and subtract. If it doesn\'t, write a zero and move on.',
          cues: { subtraction: 'subtraction', left: 'left', fit: 'fit', one: 'one', zero: 'zero', move: 'move' },
        },
        // b1
        {
          say: 'Let\'s do one sixty-eight, from FrontDesk\'s address. Does one twenty-eight fit into one sixty-eight? Yes: write a one, and one sixty-eight minus one twenty-eight leaves forty.',
          cues: { sixtyeight: 'sixtyeight', fit1: 'fit', yes: 'yes', forty: 'forty' },
        },
        // b2
        {
          say: 'Sixty-four into forty? No: a zero. Thirty-two into forty? Yes: a one, and eight is left. Sixteen into eight? No. Eight into eight? Yes, and nothing is left. So the last three are zeros.',
          cues: { sixtyfour: 'sixtyfour', no: 'no', thirtytwo: 'thirtytwo', y32: 'yes', l8: 'left', sixteen: 'sixteen', e8: 'eight#3', nothing: 'nothing', zeros: 'zeros' },
        },
        // b3
        {
          say: 'So the row has ones under one twenty-eight, thirty-two and eight, and zeros everywhere else. Check it by adding: one twenty-eight plus thirty-two plus eight. One sixty-eight.',
          cues: { done: 'row', zs3: 'zeros', check: 'check', adding: 'adding', ok: 'sixtyeight' },
        },
        // b4 (spoken guess G1, answered in b5)
        {
          say: 'Your turn. Write two hundred in binary, the same way. Pause me if you\'d like a moment; then we\'ll do it together.',
          cues: { turn: 'turn', binary: 'binary', moment: 'moment' },
          predict: { id: 'g1-200', q: '200 in binary?', options: ['11001000', '11000100', '10101000', '11100000'], answer: 0, reveal: '128 + 64 + 8 = 200' },
        },
        // b5
        {
          say: 'One twenty-eight fits: a one, and seventy-two is left. Sixty-four fits: a one, and eight is left. Thirty-two and sixteen don\'t fit. Eight fits exactly. Then zeros. So two hundred has ones under one twenty-eight, sixty-four and eight. If you subtracted at every step instead of guessing, that\'s the method doing the work, and it never fails.',
          cues: { f128: 'twentyeight', seventytwo: 'seventytwo', f64: 'sixtyfour', l8b: 'eight', z16: 'sixteen', exactly: 'exactly', z5: 'zeros', res: 'hundred', o5: 'ones', subtracted: 'subtracted', method: 'method' },
          sfx: [['chime', 'method']],
        },
      ],
    },
    {
      id: 'nine',
      title: 'Only nine mask values',
      page: 'binary',
      visual: { kind: 'anim', name: 'mask-nine' },
      beats: [
        // b0
        {
          say: 'Now a shortcut that saves most of the binary on the exam. Remember, a mask is always a run of ones, then zeros, never mixed. So one octet of a mask can only be one of nine values.',
          cues: { shortcut: 'shortcut', exam: 'exam', run: 'run', mixed: 'mixed', nine: 'nine' },
        },
        // b1
        {
          say: 'Fill the bits in from the left, one at a time, and keep a running total. No bits on is zero. One bit on is one twenty-eight. Add sixty-four: one ninety-two. Add thirty-two: two twenty-four. Then two forty, two forty-eight, two fifty-two, two fifty-four, and all eight ones, two fifty-five.',
          cues: { fill: 'fill', left: 'left', total: 'total', no: 'no', twentyeight: 'twentyeight', ninetytwo: 'ninetytwo', twentyfour: 'twentyfour', forty: 'forty', fortyeight: 'fortyeight', fiftytwo: 'fiftytwo', fiftyfour: 'fiftyfour', fiftyfive: 'fiftyfive' },
        },
        // b2
        {
          say: 'Learn that column. And if you forget it in the exam room, you can rebuild it from the place values in about thirty seconds.',
          cues: { column: 'column', forget: 'forget', rebuild: 'rebuild', thirty: 'thirty' },
        },
        // b3
        {
          say: 'One more set of numbers you\'ll lean on: powers of two. You already know most of them: they\'re the place values. Two to the sixth means six twos multiplied together: sixty-four. Two to the seventh, one twenty-eight. Two to the eighth, two fifty-six. The total number of addresses in a block is always a power of two, so this row keeps coming back.',
          cues: { powers: 'powers', place: 'place', sixth: 'sixth', multiplied: 'multiplied', sixtyfour: 'sixtyfour', seventh: 'seventh', eighth: 'eighth', counts: 'total' },
        },
      ],
    },
    {
      id: 'prefix',
      title: 'Prefix to mask, and back',
      short: 'Prefix and mask',
      page: 'masks-cidr-notation',
      visual: { kind: 'anim', name: 'prefix-mask' },
      beats: [
        // b0
        {
          say: 'With that column, you can turn any prefix into a mask. Take slash twenty-six. Every full group of eight ones is a two fifty-five. And twenty-six is eight, plus eight, plus eight, plus two.',
          cues: { prefix: 'prefix', twentysix: 'twentysix', group: 'group', eq: 'twentysix#2' },
        },
        // b1
        {
          say: 'So three octets of two fifty-five, and a last octet with just two ones: the one twenty-eight bit and the sixty-four bit. That\'s one ninety-two. Same number as the clinic\'s first octet, different job: here it\'s two ones in a mask. The mask is two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two, the very mask on the new PC.',
          cues: { three: 'three', tw: 'ones', twentyeight: 'twentyeight', sixtyfour: 'sixtyfour', ninetytwo: 'ninetytwo', clinics: 'clinics', job: 'job', full: 'mask#2', d1: 'dot', f192: 'ninetytwo#2', pc: 'pc' },
        },
        // b2
        {
          say: 'Try slash twenty. Eight plus eight plus four: two octets of two fifty-five, then four ones, which the column says is two forty, then a zero. Two fifty-five dot two fifty-five dot two forty dot zero. Notice the octet that isn\'t two fifty-five or zero has moved: it\'s the third one now. Soon, we\'ll give that octet a name.',
          cues: { twenty: 'twenty', four: 'four', column: 'column', forty: 'forty', zero: 'zero', dot: 'dot', odd: 'isnt', third: 'third', name: 'name' },
        },
        // b3
        {
          say: 'And back the other way, from a mask to a prefix: just count the ones. Two fifty-five dot two fifty-five dot two forty-eight dot zero. Eight ones, then sixteen, and two forty-eight is five more ones: twenty-one. Slash twenty-one.',
          cues: { back: 'back', count: 'count', m248: 'fortyeight', c8: 'eight', sixteen: 'sixteen', f48: 'fortyeight#2', twentyone: 'twentyone', slash: 'slash' },
        },
        // b4
        {
          say: 'Here\'s one the exam loves. What prefix is two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two? Twenty-four, plus the two ones in one ninety-two: slash twenty-six.',
          cues: { loves: 'loves', pq: 'prefix', mt: 'two', q192: 'ninetytwo', twentyfour: 'twentyfour', tw4: 'ones', p26: 'twentysix' },
        },
      ],
    },
    {
      id: 'hosts',
      title: 'How many hosts?',
      page: 'masks-cidr-notation',
      visual: { kind: 'anim', name: 'host-count' },
      beats: [
        // b0
        {
          say: 'The bits the mask doesn\'t cover belong to the hosts. So the number of host bits is thirty-two minus the prefix. Slash twenty-six leaves six host bits. I\'ll call that number h, for host bits. You\'ll see h in every class of this chapter.',
          cues: { cover: 'cover', thirtytwo: 'thirtytwo', six: 'six', h: 'h', every: 'every' },
        },
        // b1
        {
          say: 'Six bits can count from all zeros to all ones: two to the sixth, sixty-four different patterns. So a slash twenty-six holds sixty-four addresses.',
          cues: { count: 'count', sixth: 'sixth', sixtyfour: 'sixtyfour', addresses: 'addresses' },
          sfx: [['tick', 'count']],
        },
        // b2
        {
          say: 'But two of them are reserved, so a slash twenty-six gives you sixty-two usable host addresses. The formula is two to the h, minus two. I\'ll show you which two are reserved in a few minutes; for now, trust the minus two.',
          cues: { reserved: 'reserved', sixtytwo: 'sixtytwo', formula: 'formula', fh: 'h', few: 'few' },
        },
        // b3
        {
          say: 'These are worth memorizing, because the exam asks for them constantly. Slash twenty-four: two fifty-four. Twenty-five: one twenty-six. Twenty-six: sixty-two. Twenty-seven: thirty. Twenty-eight: fourteen. Twenty-nine: six. And slash thirty: two.',
          cues: { memorizing: 'memorizing', r24: 'twentyfour', r25: 'twentyfive', r26: 'twentysix#2', r27: 'twentyseven', r28: 'twentyeight', r29: 'twentynine', r30: 'thirty#2' },
        },
        // b4
        {
          say: 'Notice the pattern: each step down the table halves the total addresses, two fifty-six, one twenty-eight, sixty-four, and usable is always that total minus two. Halve the total, never the usable number.',
          cues: { halves: 'halves', total: 'total', c256: 'fiftysix', c64: 'sixtyfour', usable: 'usable', mn4: 'minus', never: 'never' },
        },
        // b5
        {
          say: 'This works for any size; just count every host bit, in every octet. Slash twenty-two leaves ten host bits: two in the third octet, and all eight in the fourth. Two to the tenth is one thousand twenty-four; minus two, one thousand twenty-two. The bigger blocks in page three\'s table don\'t need memorizing; the formula gets you there.',
          cues: { anysize: 'size', allbits: 'every#2', twentytwo: 'twentytwo', f4: 'leaves', tenth: 'tenth', r22: 'twentytwo#2', t2: 'table', f42: 'formula' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: usable hosts are two to the h, minus two, where h is thirty-two minus the prefix. Know slash twenty-four through slash thirty by heart.' },
      ],
    },
    {
      id: 'and',
      title: 'How a device uses the mask',
      short: 'Using the mask',
      page: 'masks-cidr-notation',
      visual: { kind: 'anim', name: 'and-ladder' },
      beats: [
        // b0
        {
          say: 'We\'re about halfway through today\'s class. You can read bits, and you can turn any prefix into a mask. If the binary felt slow, that\'s normal; it gets faster every time you do it. Now, let\'s see how a device actually uses the mask.',
          cues: { halfway: 'halfway', bits: 'bits', prefix: 'prefix', normal: 'normal', faster: 'faster', device: 'device' },
        },
        // b1
        {
          say: 'To find which network an address is on, a device runs an AND: it compares the address and the mask, one bit position at a time. The rule is simple: the result is one only when both bits are one. Anything with a zero gives zero.',
          cues: { nf: 'network', and: 'and', position: 'position', rule: 'rule', both: 'both', zero: 'zero' },
        },
        // b2
        {
          say: 'Watch what that does to FrontDesk\'s last two octets. Where the mask has ones, the address bits pass straight through. Where the mask has zeros, the result is zeros. In plain words: keep the network part, and zero out the host part.',
          cues: { watch: 'watch', octets: 'octets', ones: 'ones', through: 'through', zz: 'zeros#2', keep: 'keep', zh: 'zero' },
        },
        // b3
        {
          say: 'So is ExamRoom local to FrontDesk? FrontDesk ANDs its own address with its mask: one ninety-two dot one sixty-eight dot ten dot zero. Then it ANDs ExamRoom\'s address, dot twelve, with the same mask. Same answer. Same network, so FrontDesk delivers it directly through the switch.',
          cues: { local: 'local', fd3: 'frontdesk#2', ands: 'ands', mk3: 'mask', res3: 'zero', twelve: 'twelve', same: 'same', directly: 'directly' },
        },
        // b4
        {
          say: 'And WebHost? One ninety-eight dot fifty-one dot one hundred dot ten, ANDed with FrontDesk\'s mask, gives one ninety-eight dot fifty-one dot one hundred dot zero. A different network. So FrontDesk hands it to its default gateway, R1.',
          cues: { webhost: 'webhost', anded: 'anded', gives: 'gives', wz: 'zero', different: 'different', gateway: 'gateway' },
        },
        // b5
        {
          say: 'You\'ll rarely write that out bit by bit. A mask octet of two fifty-five keeps the address octet as it is. A zero turns it into zero. Only an octet with one of the in-between values, like one ninety-two or two twenty-four, needs real work. That\'s the octet you saw moving in the prefixes. We\'ll call it the interesting octet.',
          cues: { rarely: 'rarely', octet: 'octet', keeps: 'keeps', zk: 'zero', inbetween: 'inbetween', twentyfour: 'twentyfour', moving: 'moving', interesting: 'interesting' },
        },
      ],
    },
    {
      id: 'and26',
      title: 'The ticket\'s mask',
      page: 'masks-cidr-notation',
      visual: { kind: 'anim', name: 'and-ladder' },
      beats: [
        // b0
        {
          say: 'Now let\'s use the mask from the ticket: slash twenty-six, two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two. The first three octets are two fifty-fives, so they pass straight through. The fourth octet is the interesting one.',
          cues: { ticket: 'ticket', twentysix: 'twentysix', ninetytwo: 'ninetytwo', three: 'three', pass: 'pass', fourth: 'fourth' },
        },
        // b1 (spoken guess G2, answered in b2)
        {
          say: 'Here\'s my question for you. With this mask, are FrontDesk, at dot eleven, and the new PC, at dot seventy, on the same network? Work out the fourth octet of each, and see if they match.',
          cues: { question: 'question', eleven: 'eleven', seventy: 'seventy', sn: 'network', f4: 'fourth', match: 'match' },
          predict: { id: 'g2-same', q: 'With /26, are .11 and .70 on the same network?', options: ['Yes', 'No'], answer: 1, reveal: '.11 → .0, .70 → .64' },
        },
        // b2
        {
          say: 'Eleven is eight plus two plus one: all its bits sit on the right, where the mask is zeros. So the result is zero. Seventy is sixty-four plus four plus two. Its sixty-four bit lines up with a one in the mask, so it survives, and the result is sixty-four. Zero and sixty-four: two different networks.',
          cues: { e2: 'eleven', c8: 'eight', c1: 'one', right: 'right', zero: 'zero', s2: 'seventy', lines: 'lines', survives: 'survives', r70: 'sixtyfour#3', different: 'different' },
        },
        // b3
        {
          say: 'Notice where the answer came from: only the top two bits, the ones the mask keeps. Going there first is exactly the right instinct. And it means that with this mask, FrontDesk looks like it\'s on another network, so the new PC won\'t deliver to it directly. It hands that traffic to its gateway instead. Hold that thought: it\'s half of the ticket\'s answer.',
          cues: { straight: 'notice', keeps: 'keeps', instinct: 'instinct', means: 'means', another: 'another', directly: 'directly', gateway: 'gateway', half: 'half' },
        },
      ],
    },
    {
      id: 'reserved',
      title: 'Network and broadcast addresses',
      short: 'Network and broadcast',
      page: 'network-broadcast',
      visual: { kind: 'anim', name: 'reserved-ends' },
      beats: [
        // b0
        {
          say: 'Now, those two reserved addresses I promised you. A subnet, remember, is one network, defined by an address and a mask, like the clinic\'s one ninety-two dot one sixty-eight dot ten dot zero, slash twenty-four. Every subnet sets two of its addresses aside.',
          cues: { promised: 'promised', subnet: 'subnet', mask: 'mask', clinics: 'clinics', zero: 'zero', twentyfour: 'twentyfour', aside: 'aside' },
        },
        // b1
        {
          say: 'The first one has every host bit set to zero. It\'s the network address: the name of the subnet itself, and the way it\'s written in routing tables. For the clinic, that\'s dot zero. You can\'t give it to a device.',
          cues: { first: 'first', hb0: 'zero', network: 'network', name: 'name', routing: 'routing', clinic: 'clinic', device: 'device' },
        },
        // b2
        {
          say: 'The last one has every host bit set to one. It\'s the broadcast address: send to it, and every device on the subnet gets a copy. For the clinic, that\'s dot two fifty-five. A device can\'t have that one either.',
          cues: { last: 'last', broadcast: 'broadcast', send: 'send', copy: 'copy', fiftyfive: 'fiftyfive', either: 'either' },
        },
        // b3
        {
          say: 'Everything in between is usable: dot one to dot two fifty-four. The first usable address is the network address plus one, and the last is the broadcast minus one. That\'s two fifty-six minus two: two fifty-four usable, exactly what the formula said. R1 took dot one, FrontDesk dot eleven, and so on.',
          cues: { between: 'between', fiftyfour: 'fiftyfour', plus: 'plus', minus: 'minus', fiftysix: 'fiftysix', formula: 'formula', r1: 'r1', frontdesk: 'frontdesk', on: 'on' },
        },
        // b4
        {
          say: 'One more you\'ll meet: two fifty-five dot two fifty-five dot two fifty-five dot two fifty-five. That\'s all ones. It\'s called the limited broadcast: it means everyone on the network this device is plugged into, and routers never pass it on. A device uses it before it knows its own subnet, like a new laptop asking for an address.',
          cues: { meet: 'meet', f4: 'fiftyfive#4', all: 'all', limited: 'limited', plugged: 'plugged', pass4: 'pass', knows: 'knows', laptop: 'laptop' },
        },
        // b5 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: the network address has all host bits zero, the broadcast address has all host bits one, and neither one can be given to a device.' },
      ],
    },
    {
      id: 'block',
      title: 'The block size',
      page: 'network-broadcast',
      visual: { kind: 'anim', name: 'block-size' },
      beats: [
        // b0
        {
          say: 'Now the fastest trick in this chapter. If the AND made sense, this is the same idea, done in your head. Let\'s find the network, broadcast and usable range of one address, slash twenty-seven: one ninety-two dot one sixty-eight dot ten dot seventy-seven. First, the mask. Slash twenty-seven is three octets of two fifty-five, then two twenty-four.',
          cues: { trick: 'trick', same0: 'same', nq: 'network', bq: 'broadcast', uq: 'usable', p27: 'twentyseven', seventyseven: 'seventyseven', mask: 'mask', m27: 'twentyseven#2', o3: 'octets', twentyfour: 'twentyfour' },
        },
        // b1
        {
          say: 'The interesting octet is the fourth. Subtract it from two fifty-six: two fifty-six minus two twenty-four is thirty-two. That\'s the block size. Subnets in that octet start at every multiple of thirty-two: zero, thirty-two, sixty-four, ninety-six, and so on up. Each subnet is one block of thirty-two addresses.',
          cues: { fourth: 'fourth', subtract: 'subtract', thirtytwo: 'thirtytwo', block: 'block', t0: 'zero', t32: 'thirtytwo#3', t64: 'sixtyfour', t96: 'ninetysix', up: 'up', each: 'each' },
        },
        // b2
        {
          say: 'Which block holds seventy-seven? It\'s past sixty-four, but not yet ninety-six. So the network address is dot sixty-four, and the broadcast is one below the next block: ninety-six minus one, dot ninety-five.',
          cues: { holds: 'holds', past: 'past', n2: 'network', b2: 'broadcast', ninetyfive: 'ninetyfive' },
        },
        // b3
        {
          say: 'Usable: dot sixty-five to dot ninety-four. That\'s thirty addresses, and the formula agrees. Five host bits: two to the fifth, minus two, thirty.',
          cues: { u3: 'usable', thirty: 'thirty', formula: 'formula', fifth: 'fifth' },
        },
        // b4
        {
          say: 'Why does this work? Two twenty-four has three ones: the one twenty-eight, sixty-four and thirty-two bits. The last network bit in that octet is the thirty-two bit, so the network part can only change in steps of thirty-two. Every bit to its right is a host bit, so inside one block, those bits just count from zero to thirty-one. Check it with an AND: seventy-seven is sixty-four plus eight plus four plus one, and only the sixty-four survives. Dot sixty-four.',
          cues: { why: 'why', m224: 'twentyfour', last: 'last', b32: 'thirtytwo#2', steps: 'steps', hostbits: 'right', to31: 'thirtyone', and: 'and#2', a77: 'seventyseven', plus: 'plus', survives: 'survives', chk: 'sixtyfour#4' },
          sfx: [['tick', 'steps'], ['tick', 'steps', 0.25], ['tick', 'steps', 0.5]],
        },
        // b5
        {
          say: 'So: two fifty-six minus the interesting octet gives you the block size, the value of the mask\'s last one bit. Two fifty-six, not two fifty-five: an octet has two fifty-six values, from zero to two fifty-five. Start from two fifty-five, and every block comes out one short. Some people call it the magic number. Once you have it, you just count in blocks.',
          cues: { rule: 'block', l5: 'last', not255: 'not', vals: 'values', v255: 'fiftyfive#2', short: 'short', magic: 'magic', count: 'count' },
          sfx: [['chime', 'magic'], ['tick', 'count'], ['tick', 'count', 0.25]],
        },
      ],
    },
    {
      id: 'big-block',
      title: 'A block in the third octet',
      short: 'Third-octet blocks',
      page: 'network-broadcast',
      visual: { kind: 'anim', name: 'block-third' },
      beats: [
        // b0
        {
          say: 'Same method, bigger block, slash twenty: one seventy-two dot sixteen dot forty-five dot two hundred. Slash twenty is two fifty-five dot two fifty-five dot two forty dot zero, so the interesting octet is now the third one.',
          cues: { bigger: 'bigger', p20: 'twenty', hundred: 'hundred', mask: 'twenty#2', f240: 'forty', interesting: 'interesting', third: 'third' },
        },
        // b1
        {
          say: 'Block size: two fifty-six minus two forty, sixteen, counted in the third octet. Zero, sixteen, thirty-two, forty-eight. Forty-five sits between thirty-two and forty-eight, so the block starts at thirty-two.',
          cues: { block: 'block', sixteen: 'sixteen', counted: 'counted', t0: 'zero', t16: 'sixteen#2', t32: 'thirtytwo', t48: 'fortyeight', fortyfive: 'fortyfive', starts: 'starts' },
        },
        // b2
        {
          say: 'Network address: one seventy-two dot sixteen dot thirty-two dot zero. Everything after the interesting octet is zeros in the network address, and two fifty-fives in the broadcast. The next block starts at forty-eight, so this one ends at forty-seven, and the broadcast is one seventy-two dot sixteen dot forty-seven dot two fifty-five.',
          cues: { network: 'network', n32: 'thirtytwo', everything: 'everything', zeros: 'zeros', broadcast: 'broadcast', nx48: 'fortyeight', fortyseven: 'fortyseven', bc2: 'broadcast#2', fiftyfive: 'fiftyfive' },
        },
        // b3
        {
          say: 'Usable runs from dot thirty-two dot one to dot forty-seven dot two fifty-four. Thirty-two minus twenty leaves twelve host bits: two to the twelfth, minus two, is four thousand ninety-four hosts.',
          cues: { usable: 'usable', fiftyfour: 'fiftyfour', minus20: 'twenty', twelve: 'twelve', twelfth: 'twelfth', ninetyfour: 'ninetyfour' },
        },
        // b4
        {
          say: 'Now the trap. Inside this block, two addresses look like a broadcast and a network address: dot thirty-two dot two fifty-five, and dot thirty-three dot zero. They aren\'t. Here they\'re ordinary hosts. Only the very first and the very last address of the whole block are reserved.',
          cues: { trap: 'trap', look: 'look', thirtytwo: 'thirtytwo', thirtythree: 'thirtythree', arent: 'arent', first: 'first', last: 'last' },
        },
        // b5 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: find the interesting octet, subtract it from two fifty-six to get the block size, and count in blocks to the network address. The broadcast is the last address before the next block starts.' },
      ],
    },
    {
      id: 'tiny',
      title: 'Slash thirty, thirty-one, thirty-two',
      short: '/30, /31, /32',
      page: 'network-broadcast',
      visual: { kind: 'anim', name: 'tiny-blocks' },
      beats: [
        // b0
        {
          say: 'Last piece. Remember the slash thirties from last chapter? A slash thirty leaves two host bits: four addresses. Take away the network and the broadcast, and exactly two are usable, one for each end of a link.',
          cues: { thirties: 'thirties', two: 'two', four: 'four', network: 'network', broadcast: 'broadcast', usable: 'usable', end: 'end' },
        },
        // b1
        {
          say: 'That\'s R1\'s link to the internet provider: two oh three dot zero dot one one three dot zero, slash thirty. R1 is dot one, ISP is dot two, and dot three is the broadcast. You\'ll read that exact line in R1\'s routing table in Lab twenty, after next class.',
          cues: { r1s: 'r1s', provider: 'provider', oh: 'oh', thirty: 'thirty', isp: 'isp', bc1: 'broadcast', twenty: 'twenty' },
        },
        // b2
        {
          say: 'A slash thirty-one has just two addresses. On a point-to-point link, both are usable, because a link with only two devices doesn\'t need a network or broadcast address. But not all equipment supports it, so slash thirty is still the usual choice.',
          cues: { thirtyone: 'thirtyone', both: 'both', only: 'only', need: 'need', equipment: 'equipment', usual: 'usual' },
        },
        // b3
        {
          say: 'And a slash thirty-two is one single address. It\'s used for a route to just one device, and often for a router\'s loopback interface: a virtual interface that stays up unless you shut it down.',
          cues: { single: 'single', route: 'route', loopback: 'loopback', up: 'up' },
        },
        // b4
        {
          say: 'R1 has one: Loopback zero, ten dot two fifty-five dot two fifty-five dot one, which you added for the syslog test in chapter one point four. In its routing table, it\'s a slash thirty-two, and you\'ll read that line in Lab twenty too.',
          cues: { zero: 'zero', added: 'added', syslog: 'syslog', table: 'table', l20: 'twenty' },
        },
        // b5 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: a slash thirty gives exactly two usable addresses, which is why it\'s the classic choice for a link between two routers.' },
      ],
    },
    {
      id: 'solve',
      title: 'The ticket, solved',
      page: 'scenarios',
      visual: { kind: 'anim', name: 'ticket-solve' },
      beats: [
        // b0
        {
          say: 'Now, back to Dana\'s ticket. You have everything you need. Address: dot seventy. The mask: two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two. Gateway: dot one.',
          cues: { ticket: 'ticket', everything: 'everything', seventy: 'seventy', mk0: 'mask', ninetytwo: 'ninetytwo', gateway: 'gateway' },
        },
        // b1
        {
          say: 'The interesting octet is one ninety-two, so the block size is two fifty-six minus one ninety-two: sixty-four. Seventy is between sixty-four and one twenty-eight. So the new PC\'s network is dot sixty-four, its broadcast is dot one twenty-seven, and its neighbors are dot sixty-five to dot one twenty-six.',
          cues: { interesting: 'interesting', block: 'block', sixtyfour: 'sixtyfour', m70: 'seventy', twentyeight: 'twentyeight', network: 'network', twentyseven: 'twentyseven', neighbors: 'neighbors', twentysix: 'twentysix' },
        },
        // b2 (spoken guess G3, answered in b3)
        {
          say: 'So here\'s the question that cracks it. Where\'s its gateway, dot one? Inside the PC\'s block, or outside it?',
          cues: { cracks: 'cracks', gw2: 'gateway', outside: 'outside' },
          predict: { id: 'g3-gateway', q: 'Is the gateway .1 inside the PC\'s block (.64–.127)?', options: ['Inside', 'Outside'], answer: 1, reveal: '.1 is in the .0–.63 block' },
        },
        // b3
        {
          say: 'Outside. Dot one is in the block from zero to sixty-three, not the PC\'s. As far as this PC can tell, its gateway isn\'t on its network, and a host can\'t count on a gateway outside its own network. On the exam, that fails. If you checked the gateway against the block, that\'s the habit that solves these tickets.',
          cues: { out3: 'outside', sixtythree: 'sixtythree', tell: 'tell', nw3: 'network', hand: 'count', exam3: 'exam', checked: 'checked', habit: 'habit' },
        },
        // b4
        {
          say: 'That explains both symptoms, and Dana\'s question. The internet needs the gateway, so it fails. FrontDesk, at dot eleven, is in the zero block too, so to this PC it looks remote. Sharing a switch doesn\'t help: the PC makes that choice before anything leaves it. So that traffic goes to the gateway as well, and fails. It could reach a device at, say, dot ninety, directly. There just isn\'t one.',
          cues: { symptoms: 'symptoms', question: 'question', internet: 'internet', frontdesk: 'frontdesk', zb: 'zero', remote: 'remote', sharing: 'sharing', choice: 'choice', tr4: 'traffic', pingx: 'fails#2', rch: 'reach', ninety: 'ninety', one: 'one' },
          sfx: [['buzz', 'internet'], ['buzz', 'pingx']],
        },
        // b5
        {
          say: 'So the wrong number was the mask, just as we suspected. The fix: the clinic is one slash twenty-four, so the mask should be two fifty-five dot two fifty-five dot two fifty-five dot zero. Change that one number, and the PC, FrontDesk and the gateway all land in one block. Both pings work.',
          cues: { wrongm: 'wrong', fix: 'fix', twentyfour: 'twentyfour', m5: 'mask#2', zero: 'zero', number: 'number#2', one5: 'block', pings: 'pings', work: 'work' },
          sfx: [['chime', 'pings'], ['thud', 'work']],
        },
        // b6
        {
          say: 'The other possible fix, if the clinic really had been split into slash twenty-sixes, would be a gateway inside the PC\'s own block, like dot sixty-five. Either way, the rule is the same. And in Lab twenty-one, you\'ll make the opposite mistake on purpose. You\'ll give a PC a slash twenty-four mask when its network is really a slash twenty-six. It thinks its network is bigger than it really is, and you\'ll watch what still works.',
          cues: { other: 'other', split: 'split', inside: 'inside', rule: 'rule', twentyone: 'twentyone', purpose: 'purpose', big: 'twentyfour', bg6: 'bigger', works: 'works' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: a host\'s default gateway must be inside the host\'s own subnet. A wrong mask can push it outside.' },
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
        ...CHAPTER_1_7_MAP,
        current: 0,
        doneParts: true,
        wrapItems: true,
        doneCues: ['d1', 'd2', 'd3', 'd4'],
        moveCue: 'move',
        // round 1: the three tools, typed into Part 1's card as they are named (same chips as Part 2's map)
        recap: { part: 0, chips: [['h = 32 − prefix', 'tl1'], ['hosts = 2ʰ − 2', 'tl2'], ['block = 256 − mask', 'tl3']] },
        // Part 2's items in teaching order (= the order spoken)
        nextItemCues: ['n1', 'n2', 'n3', 'n4', 'n5', 'n6'],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map again. Today: thirty-two bits in two parts, binary in your head, masks and prefixes, and the network, broadcast and usable addresses of any block. If you keep three tools from today, keep these. Host bits are thirty-two minus the prefix. Usable hosts are two to the h, minus two. And the block size is two fifty-six minus the interesting octet. All done.',
          cues: { here: 'map', d1: 'parts', d2: 'head', d3: 'prefixes', d4: 'usable', tl1: 'thirtytwo#2', tl2: 'minus#2', tl3: 'fiftysix', done: 'done' },
          sfx: [['chime', 'done']],
        },
        // b1
        {
          say: 'Next class, part two: we split one block into many, size each piece to fit, meet the old classes, and combine blocks into one route. Then the special addresses: private and public, APIPA and loopback.',
          cues: { move: 'next', n1: 'split', n2: 'size', n3: 'classes', n4: 'combine', n5: 'private', n6: 'apipa' },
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
        // teach.js builds the pages row's text from pagesDesc alone (the time is its first part)
        pagesDesc: [['About 40 min', 'forty'], ['pages 1–2: bits and binary', 'pb'], ['3–4: masks and blocks', 'pm']],
        rowPulse: { example: 'p', bk2: 'p', building: 'next', ready: 'next', there: 'next' },
        pagesPulse: { cue: 'change', part: 1 },
        rowGlyphs: { next: [['tiers', 'carve']] },
        // the phone "Next class" row's description on one line (the full part title wrapped onto the row's border)
        videoShort: { 2: 'Carving, combining, special' },
        // CC3: the practice checklist under the two rows (labPanel without a lab)
        labPanel: {
          title: 'Practice on the pages',
          titleCue: 'tools',
          outlineCue: 'tools',
          items: [['Page 2: tap the bits on and off', 'tap'], ['Page 4: check with the calculator', 'calculator'], ['Work by hand first', 'hand'], ['The checks at the end of each page', 'check'], ["Dana's ticket: page 12, after class 2", 'tk'], ['Write 128 … 1 from memory', 'write']],
          notes: [['The exam has no calculator', 'exam']],
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is short: read the first four pages of the chapter, about forty minutes. Today\'s methods are all there, worked step by step: the bits and binary on pages one and two, the masks and blocks on pages three and four.',
          cues: { p: 'four', forty: 'forty', example: 'methods', pb: 'binary', pm: 'blocks' },
        },
        // b1
        {
          say: 'Two pages have tools to play with. On page two, tap bits on and off and watch the number change. On page four, a subnet calculator checks your answers. Do each one by hand first, though: the exam has no calculator.',
          cues: { tools: 'tools', tap: 'tap', change: 'change', calculator: 'calculator', hand: 'hand', exam: 'exam' },
        },
        // b2
        {
          say: 'Then answer the check questions at the end of each page. Dana\'s ticket is written up on page twelve; you\'ll read it after next class. If you can write the place values from memory and find a block size without looking, you\'re ready for part two.',
          cues: { check: 'check', tk: 'twelve', write: 'write', bk2: 'block', ready: 'ready' },
        },
        // b3
        {
          say: 'Next class, we carve Dana\'s new building out of one block of addresses. I\'ll see you there.',
          cues: { next: 'next', carve: 'carve', building: 'building', there: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_1_7
