// Narrated video lesson for chapter 1.7, PART 2 of 3: "Carving, combining, and special addresses" (chapter pages 5–10
// and 12). Same version 2 template and the same source-of-truth rules as Part 1 (see the header of ch-1-7-lesson.js):
// this file is GENERATED from the approved plan, docs/video-plans/network-plus-1-7b.md (APPROVED v3), by the scratchpad
// generator l17/L/gen_p2.py; every `say` is the plan's SAY line word for word, and every cue comes from its SHOW / Phone
// lines (default key = the normalised word, «word→key» = an explicit key). The shared sections (map, learning path,
// shared components, component changes) are in Part 1's plan. Animation components: np-1-7.js (shared), np-1-7c.js (open,
// why-split, borrow, two-questions, vlsm-why, vlsm-build, boundaries, classes, with DotNet, ParkingLot and WB_DECK_17B)
// and np-1-7d.js (cidr, summarize, not-clean, private, apipa, loopback, scenarios, final, with LoopPC, TicketRows and
// RoomPlan); title, map, plan, next and homework are teach.js scenes.
//
// Story: "Last class you read one address. Today Dana hands you a whole block": 172.16.40.0/24 for the new building next
// door (Staff about 100, exam rooms 50, lab equipment 20, a link back to the clinic). Equal pieces don't fit; the block
// becomes card 1 on Dana's whiteboard beside three more jobs that are the three labs (North's four networks, the lobby
// tablet with a 169.254 address, "label every address"). Each card docks while its scene works on it and ticks where
// it's solved; payoff: the VLSM plan with .228–.255 free (vlsm-build b5), the board closed (final). Three spoken guesses,
// each answered aloud in the next beat (pauses stay off by default; each carries a `predict` object like Parts 1 and 3):
// two-questions b2 → b3 (G1), boundaries b3 → b4 (G2), summarize b6 → b7 (G3).
//
// Scenes (21, 120 beats, 4,833 words): open (carve-open) · title (title-icons) · map (part-map, current 1) · plan
// (class-plan intro, doneSummary + laterSummary) · why-split (split-why) · borrow (borrow-bits, exam pin) · two-questions
// (size-two) · vlsm-why (vlsm-why) · vlsm-build (vlsm-build, exam pin) · boundaries (vlsm-bound) · classes (class-bits,
// exam pin) · cidr (cidr-why) · summarize (sum-four) · not-clean (sum-messy, exam pin) · private (rfc1918, exam pin) ·
// apipa (apipa, exam pin) · loopback (loopback) · scenarios (scenario-three) · final (carve-final) · next (part-map
// closing) · homework (class-plan homework + footNote). Sound effects: the plan's chimes (vlsm-build `grow`, summarize
// `job`, private `done`, apipa `solved`, final `labeled`, next `done`). Not recorded yet: no audio module.

import { CHAPTER_1_7_MAP, LAB_DESC_1_7 } from './ch-1-7-lesson'

const LESSON_1_7B = {
  id: 'np-1-7b',
  version: 2,
  title: 'IPv4 Addressing, Part 2: Carving, Combining, and Special Addresses',
  partTitle: 'Carving, combining, and special addresses',
  blurb: 'Splitting a block by borrowing host bits, sizing for hosts or for subnets, VLSM for Dana\'s new building and why the largest subnet goes first, the five address classes and why CIDR replaced them, summarizing four networks into one route, the private ranges, APIPA and loopback, and three exam scenarios.',
  // estimate until recording (plan "Length": ≈ 27.5 min at 175 wpm, ≈ 30 min at 1.6's pace)
  minutes: 31,
  // plan "Ready check" (numbers checked with Python's ipaddress)
  readyCheck: [
    {
      q: 'A /24 must be split into 6 subnets, borrowing as few bits as possible. Which prefix do you use?',
      options: { A: '/26', B: '/27', C: '/28', D: '/30' },
      answer: 'B',
      explain: {
        A: 'Two borrowed bits make only four subnets: two short.',
        B: 'Right. Two bits give four subnets, too few; three bits give eight. /24 plus three is /27.',
        C: 'Four borrowed bits make sixteen subnets. It works, but it borrows one more bit than you need.',
        D: 'That borrows six bits for sixty-four subnets and leaves two hosts in each. Far more than six are needed.',
      },
      rewatch: 'two-questions',
    },
    {
      q: 'With VLSM, which subnet do you allocate first?',
      options: { A: 'The smallest one, so nothing is wasted', B: 'The one that needs the most hosts', C: 'The point-to-point links', D: 'Whichever is listed first in the request' },
      answer: 'B',
      explain: {
        A: 'Smallest first leaves holes: a bigger subnet has to jump to its next boundary, stranding the addresses in between.',
        B: 'Right. Largest first: every block starts on a multiple of its own size, so the smaller ones fit in after it with no gaps.',
        C: 'The links are the smallest subnets, so they go last, into the space the bigger ones leave.',
        D: 'The order matters: largest first, so every subnet lands on its boundary with no gaps.',
      },
      rewatch: 'boundaries',
    },
    {
      q: 'Which single route summarizes 10.1.0.0/24 through 10.1.3.0/24?',
      options: { A: '10.1.0.0/22', B: '10.1.0.0/23', C: '10.1.0.0/24', D: '10.1.0.0/21' },
      answer: 'A',
      explain: {
        A: 'Right. Four networks, 0 to 3, are a block of four in the third octet: /22. 0 is a multiple of 4, so it lines up.',
        B: 'A /23 is a block of only two networks: 10.1.0 and 10.1.1. It misses 10.1.2 and 10.1.3.',
        C: 'That\'s just the first network.',
        D: 'A /21 covers eight networks, 10.1.0 to 10.1.7, so it also claims four that aren\'t there.',
      },
      rewatch: 'summarize',
    },
    {
      q: 'Is 172.32.0.1 a private address?',
      options: { A: 'Yes: every 172 address is private', B: 'Yes: it\'s in 172.16.0.0/12', C: 'No: the private 172 range stops at 172.31', D: 'No: only 10.0.0.0/8 is private' },
      answer: 'C',
      explain: {
        A: 'Only 172.16 to 172.31 is private. The rest of 172 is public.',
        B: '172.16.0.0/12 runs from 172.16.0.0 to 172.31.255.255. 172.32 is just past it.',
        C: 'Right. 172.16.0.0/12 covers 172.16 to 172.31; 172.32.0.1 is public.',
        D: 'There are three private ranges: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16.',
      },
      rewatch: 'private',
    },
    {
      q: 'A laptop shows 169.254.88.3 and no default gateway. What does that tell you?',
      options: { A: 'Someone typed in a static address', B: 'It couldn\'t reach a DHCP server, so it gave itself an APIPA address', C: 'It\'s using its loopback address', D: 'DHCP worked, but the gateway is down' },
      answer: 'B',
      explain: {
        A: '169.254 is what a device gives itself when nobody answers its DHCP request. It\'s a symptom, not a setting.',
        B: 'Right. 169.254 is APIPA: DHCP failed, so the laptop picked a link-local address and can only reach its own segment.',
        C: 'Loopback is 127, the device talking to itself.',
        D: 'If DHCP had worked, the laptop would have a normal address and a gateway from the server.',
      },
      rewatch: 'apipa',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'One block, four needs',
      noIntro: true,
      page: 'vlsm',
      visual: { kind: 'anim', name: 'carve-open' },
      beats: [
        // b0
        {
          say: 'Last class, you learned to read one address: its network part, its host part, and the block it sits in. Today Dana hands you a whole block, one seventy-two dot sixteen dot forty dot zero, slash twenty-four, and asks you to carve it up.',
          cues: { read: 'read', network: 'network', host: 'host', block: 'block', whole: 'whole', t172: 'seventytwo', sixteen: 'sixteen', forty: 'forty', t0: 'zero', twentyfour: 'twentyfour', carve: 'carve' },
        },
        // b1
        {
          say: 'It\'s for Brightwater\'s new building next door. Staff have about a hundred devices. The exam rooms have fifty. The lab equipment has twenty. And the building needs a link back to the clinic: two addresses, one for each router.',
          cues: { building: 'building', hundred: 'hundred', fifty: 'fifty', twenty: 'twenty', link: 'link', router: 'router' },
        },
        // b2
        {
          say: 'Can it all fit? Try the obvious thing first: cut the block into equal pieces. Two halves give you two pieces of a hundred twenty-six usable addresses. Staff fits, but you have four needs and only two pieces.',
          cues: { fit: 'fit', equal: 'equal', halves: 'halves', staff: 'staff', four: 'four', only: 'pieces#3' },
        },
        // b3
        {
          say: 'So cut smaller. Four quarters give you four pieces, sixty-two addresses each. Now there are enough pieces, but staff\'s hundred won\'t fit in sixty-two. And the link would waste sixty of its sixty-two.',
          cues: { smaller: 'smaller', quarters: 'quarters', enough: 'enough', wont: 'wont', waste: 'waste' },
        },
        // b4
        {
          say: 'Neither works. Equal pieces either run out or come up short, and the small ones waste addresses. By the end of today\'s class, all four will fit in this one block, with room left over.',
          cues: { neither: 'neither', short: 'short', waste2: 'waste', end: 'end', fit4: 'fit', room: 'room' },
        },
        // b5
        {
          say: 'That\'s job one on Dana\'s whiteboard, and there are three more. North clinic is growing from one network to four, and head office doesn\'t want a separate route for every one.',
          cues: { job: 'job', three: 'three', north: 'north', growing: 'growing', office: 'office', routes: 'route' },
        },
        // b6
        {
          say: 'The new lobby tablet shows an address starting with one sixty-nine dot two fifty-four, and it can\'t reach anything. And Dana wants every address the clinic uses labeled: private or public, and which class.',
          cues: { tablet: 'tablet', sixtynine: 'sixtynine', anything: 'anything', labeled: 'labeled', public: 'public', class: 'class' },
        },
        // b7
        {
          say: 'Four jobs, and they\'re today\'s three big ideas: carving a block, combining blocks, and the special addresses that mean something on sight.',
          cues: { jobs: 'four', carving: 'carving', combining: 'combining', special: 'special' },
        },
      ],
    },
    {
      id: 'title',
      title: 'Carving, Combining, and Special Addresses',
      short: 'Carving and combining',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 1.7 · Part 2',
        title: 'Carving, Combining, and Special Addresses',
        // the plan's own title-icons change (C2): explicit phone title lines, three lines at 44
        pLines: ['Carving,', 'Combining, and', 'Special Addresses'],
        sub: 'Subnetting, VLSM, classes, summarization, and the addresses that mean something on sight.',
        icons: ['router', 'switch', 'pc', 'server', 'tablet', 'lock'],
        pill: { text: 'Part 2 of 3', cue: 'part' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter one point seven, part two.',
          cues: { part: 'part', almost: 'two' },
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
        current: 1,
        wrapItems: true,
        minutesCue: 'mins',
        previewCue: 'constantly',
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6'],
        doneParts: true,
        donePop: 'single',
        // recall chips inside Part 1's card (phone: replacing its compact line in turn)
        recap: { part: 0, chips: [['h = 32 − prefix', 'host'], ['hosts = 2ʰ − 2', 'usable'], ['block = 256 − octet', 'block']] },
        // round 1: the narration now spells out the interesting octet and says to keep all three handy, so the block chip
        // glows on «interesting», and all three glow on «handy» (fills an 8 s still)
        recapGlow: [['interesting', [2]], ['handy', null]],
        // «three» Part 3's card brightens; «tools» Part 1's card glows (plan SHOW)
        brightenCues: { three: 2, tools: 0 },
        tags: [{ text: '+ 3 scenarios', cue: 'scenarios', at: [480, 470], pAt: [270, 446] }],
      },
      beats: [
        // b0
        {
          say: 'Here\'s where we are: class two of three. Last time you read single addresses, with three tools. Host bits are thirty-two minus the prefix. Usable hosts are two to the h, minus two. And the block size is two fifty-six minus the mask\'s interesting octet, the one that isn\'t two fifty-five or zero. Keep all three handy: today we use them constantly.',
          cues: { here: 'heres', mins: 'class', three: 'three', single: 'single', tools: 'tools', host: 'host', usable: 'usable', block: 'block', interesting: 'interesting', handy: 'handy', constantly: 'constantly' },
        },
        // b1
        {
          say: 'Today: subnetting, then VLSM for Dana\'s building. Then the old address classes, and how CIDR replaced them, with summarization. Then private and public addresses, APIPA and loopback, and three exam scenarios.',
          cues: { i1: 'subnetting', i2: 'vlsm', i3: 'classes', i4: 'summarization', i5: 'private', i6: 'apipa', scenarios: 'scenarios' },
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
        rowCues: ['prev1', 'today', 'p', 'l20', 'l21', 'l22', 'v3'],
        // CC2: the rows before today's video fold into one done row, the rows after this part's block into one later row
        doneSummary: { label: '✓ Part 1 · pages 1–4', ticks: ['prev1', 'prev2'] },
        laterSummary: { label: 'Then: video 3 · pages 11 + 13 · quiz', ticks: ['v3', 'p3', 'quiz'] },
        // no chainCue: each lab starts from a different file
        labSlots: { cue: 'labs' },
        labDesc: LAB_DESC_1_7,
        // «scenarios»: the pages row's description types (plan SHOW)
        lineCues: { p: { desc: 'scenarios' }, l20: { desc: 'd20', opens: 'o20' }, l21: { desc: 'd21', opens: 'o21' }, l22: { desc: 'd22', opens: 'o22' } },
        rowDesc: { p: { d: 'Subnetting → Classes, + page 12: scenarios', p: ['Subnetting → Classes', '+ page 12: scenarios'] } },
        rowPulse: { apipa: 'l20' },
      },
      beats: [
        // b0
        {
          say: 'You\'ve done part one and its first four pages. This video is today\'s class. Then your homework: pages five to ten, plus the scenarios page, page twelve. Then all three of the chapter\'s labs.',
          cues: { prev1: 'one', prev2: 'four', today: 'video', p: 'five', scenarios: 'scenarios', labs: 'labs' },
        },
        // b1
        {
          say: 'Lab twenty, What Kind of Address Is That, opens your clinic file from chapter one point six, and a tablet gives itself an APIPA address. Lab twenty-one, Carve the Block, starts a new file and builds today\'s plan for the new building. Lab twenty-two, One Route for Four, opens your three-clinic file and reaches four networks with one route.',
          cues: { l20: 'twenty', o20: 'opens', d20: 'tablet', apipa: 'apipa', l21: 'twentyone', o21: 'starts', d21: 'builds', l22: 'twentytwo', o22: 'threeclinic', d22: 'reaches' },
        },
        // b2
        {
          say: 'After that comes part three, the subnetting workout: every exam pattern, worked. Then its two pages, and the chapter quiz.',
          cues: { v3: 'three', p3: 'pages', quiz: 'quiz' },
        },
      ],
    },
    {
      id: 'why-split',
      title: 'Why split a network?',
      page: 'subnetting',
      visual: { kind: 'anim', name: 'split-why' },
      beats: [
        // b0
        {
          say: 'Page five starts with a question: why split a network at all? Picture one big network with a thousand devices on it. It has three problems.',
          cues: { question: 'question', picture: 'picture', thousand: 'thousand', three: 'three' },
        },
        // b1
        {
          say: 'First, noise. Every broadcast, like an ARP request or a DHCP request, reaches every device. A thousand devices means a thousand listeners for every shout.',
          cues: { noise: 'noise', broadcast: 'broadcast', arp: 'arp', dhcp: 'dhcp', listeners: 'listeners', shout: 'shout' },
        },
        // b2
        {
          say: 'Second, no walls. Everyone can reach everyone directly, so there\'s no place to put a rule between, say, the front desk\'s card terminal and the guest Wi-Fi.',
          cues: { walls: 'walls', directly: 'directly', rule: 'rule', terminal: 'terminal', wifi: 'wifi' },
        },
        // b3
        {
          say: 'Third, when something breaks, the problem could be anywhere among those thousand devices.',
          cues: { third: 'third', breaks: 'breaks', anywhere: 'anywhere' },
        },
        // b4
        {
          say: 'Splitting into subnets fixes all three. Each subnet is a smaller broadcast area. The router between them is where rules can live. And when something breaks, you search one small subnet, not the whole thing.',
          cues: { splitting: 'splitting', bc4: 'broadcast', router: 'router', rules: 'rules', search: 'search', whole: 'whole' },
        },
      ],
    },
    {
      id: 'borrow',
      title: 'Borrow host bits',
      page: 'subnetting',
      visual: { kind: 'anim', name: 'borrow-bits' },
      beats: [
        // b0
        {
          say: 'So how do you split one? You move the line between network and host to the right. Take the clinic\'s own block, one ninety-two dot one sixty-eight dot ten dot zero, slash twenty-four, and split it on paper. The real clinic stays one block.',
          cues: { how: 'split', line: 'line', right: 'right', clinics: 'clinics', ninetytwo: 'ninetytwo', sixtyeight: 'sixtyeight', t10: 'ten', zero: 'zero', twentyfour: 'twentyfour', paper: 'paper', stays: 'stays' },
        },
        // b1
        {
          say: 'The whole last octet is host bits: eight of them. Borrow two of those host bits for the network. Now those two bits can number the subnets.',
          cues: { octet: 'octet', eight: 'eight', borrow: 'borrow', net: 'network', number: 'number' },
        },
        // b2
        {
          say: 'Two bits can count from zero up to three: four patterns, so four subnets. Each borrowed bit doubles the count: three bits would give eight, four bits sixteen. That\'s the first formula: subnets equals two to the b, where b is the number of bits you borrowed.',
          cues: { cnt: 'count', patterns: 'patterns', subnets: 'subnets', doubles: 'doubles', sixteen: 'sixteen', formula: 'formula', where: 'where', bdef: 'borrowed#2' },
        },
        // b3
        {
          say: 'And the bits that are left are still host bits: six of them. So each subnet has two to the sixth, sixty-four addresses, and sixty-two you can use. That\'s the host formula you already know.',
          cues: { left: 'left', six: 'six', sixtyfour: 'sixtyfour', sixtytwo: 'sixtytwo', know: 'know' },
        },
        // b4
        {
          say: 'Where does each subnet start? Start from the new mask, written out in full: two fifty-five dot two fifty-five dot two fifty-five dot one ninety-two. Block size: two fifty-six minus one ninety-two is sixty-four. So the subnets start at zero, sixty-four, one twenty-eight, and one ninety-two.',
          cues: { start: 'start', mask: 'mask', m1: 'fiftyfive', m2: 'fiftyfive#2', m3: 'fiftyfive#3', m192: 'ninetytwo', block: 'block', eq64: 'sixtyfour', seg0: 'zero', s64: 'sixtyfour#2', twentyeight: 'twentyeight', s192: 'ninetytwo#3' },
        },
        // b5
        {
          say: 'Why those four numbers? The two borrowed bits: the one twenty-eight bit and the sixty-four bit. With neither on, the subnet starts at zero. The sixty-four bit alone is sixty-four, the one twenty-eight bit alone is one twenty-eight, and both together make one ninety-two.',
          cues: { why5: 'why', bb5: 'borrowed', pl128: 'twentyeight', pl64: 'sixtyfour', p00: 'neither', p01: 'sixtyfour#3', p10: 'twentyeight#3', both: 'both', p11: 'ninetytwo' },
        },
        // b6
        {
          say: 'Fill in the rest with last class\'s method. Subnet one runs from dot zero to dot sixty-three. Dot zero names it, dot sixty-three is its broadcast, and dot one to dot sixty-two are usable. The other three follow the same way, each one a block of sixty-four.',
          cues: { rest: 'rest', one: 'one', names: 'names', broadcast: 'broadcast', usable: 'usable', three: 'three', blk: 'sixtyfour' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: borrowed bits make the subnets, two to the b. The host bits that are left make the hosts, two to the h, minus two.' },
      ],
    },
    {
      id: 'two-questions',
      title: 'Two sizing questions',
      page: 'subnetting',
      visual: { kind: 'anim', name: 'size-two' },
      beats: [
        // b0
        {
          say: 'The exam asks two kinds of sizing question, and they pull in opposite directions. The first: which mask gives at least fifty hosts per subnet?',
          cues: { two: 'two', opposite: 'opposite', first: 'first', mask: 'mask' },
        },
        // b1
        {
          say: 'Work it from the host side. Find the smallest h where two to the h, minus two, is fifty or more. Five host bits give thirty: too few. Six give sixty-two: enough. Six host bits means thirty-two minus six: slash twenty-six.',
          cues: { host: 'host', smallest: 'smallest', fifty: 'fifty', five: 'five', six: 'six', means: 'means', twentysix: 'twentysix' },
        },
        // b2 (spoken guess G1, answered in b3)
        {
          say: 'Now the other way round. A slash twenty-four must be split into five subnets. Which prefix? Think about how many bits you\'d have to borrow, before I answer.',
          cues: { other: 'other', five2: 'five', which: 'which', borrow: 'borrow' },
          predict: { id: 'g1-five', q: 'A /24 must be split into five subnets. Which prefix?', options: ['/25', '/26', '/27', '/28'], answer: 2, reveal: 'Two bits give four subnets: one short. Three bits give eight. /24 + 3 = /27.' },
        },
        // b3
        {
          say: 'Two bits give four subnets: one short. Three bits give eight: enough. So slash twenty-four plus three: slash twenty-seven, with three subnets spare for later. If you counted subnets instead of hosts, that\'s exactly the right instinct for this question.',
          cues: { two3: 'two', three: 'three', plus: 'plus', twentyseven: 'twentyseven', spare: 'spare', counted: 'counted', instinct: 'instinct' },
        },
        // b4
        {
          say: 'Now put the two answers side by side. Slash twenty-seven gives you eight subnets of thirty hosts. Slash twenty-six gives you four subnets of sixty-two. More subnets always means fewer hosts in each, because every bit you borrow comes out of the same eight host bits.',
          cues: { side: 'side', eight: 'eight', four: 'four', fewer: 'fewer', bor4: 'borrow', eight4: 'eight#2' },
        },
      ],
    },
    {
      id: 'vlsm-why',
      title: 'Different sizes from one block',
      short: 'Different sizes',
      page: 'vlsm',
      visual: { kind: 'anim', name: 'vlsm-why' },
      beats: [
        // b0
        {
          say: 'Back to Dana\'s building. Equal-sized subnets couldn\'t do it, because real departments aren\'t the same size. The fix has a name: VLSM, variable length subnet mask.',
          cues: { danas: 'danas', equalsized: 'equalsized', size: 'size', vlsm: 'vlsm', variable: 'variable' },
        },
        // b1
        {
          say: 'Every subnet in the block gets its own prefix length, sized to what it needs. And here\'s the part people mix up: a bigger number after the slash means a smaller subnet. Staff will get a short prefix and a big subnet. The link gets a long prefix and a tiny one.',
          cues: { own: 'own', sized: 'sized', mix: 'mix', staff: 'staff', link: 'link' },
        },
        // b2
        {
          say: 'Here\'s the method, in four steps. One: list every network you need, with its host count. Two: sort them, largest first. Three: for each one, pick the smallest subnet that still fits, and count the router\'s own interface as one of the hosts. Four: place them back to back from the start of the block.',
          cues: { method: 'method', one: 'one', sort: 'two', three: 'three', smallest: 'smallest', routers: 'routers', four4: 'four#2', back: 'back', block: 'block' },
        },
      ],
    },
    {
      id: 'vlsm-build',
      title: 'Carve the block',
      page: 'vlsm',
      visual: { kind: 'anim', name: 'vlsm-build' },
      beats: [
        // b0
        {
          say: 'Let\'s carve one seventy-two dot sixteen dot forty together, one row at a time. Staff first: a hundred hosts, plus the router, makes a hundred and one. Two to the sixth, minus two, is sixty-two: too small. Two to the seventh, minus two, is a hundred twenty-six: it fits. Seven host bits, so slash twenty-five.',
          cues: { pre0: 'forty', tog0: 'together', staff: 'staff', router: 'router', h101: 'one#3', sixtytwo: 'sixtytwo', seventh: 'seventh', fits: 'fits', twentyfive: 'twentyfive' },
        },
        // b1
        {
          say: 'It starts at the very start of the block, dot zero, and takes a hundred twenty-eight addresses: dot zero to dot one twenty-seven. The router takes dot one, and dot one twenty-seven is the broadcast.',
          cues: { starts: 'starts', zero: 'zero', twentyeight: 'twentyeight', twentyseven: 'twentyseven', rtr: 'router', broadcast: 'broadcast' },
        },
        // b2
        {
          say: 'Exam rooms next: fifty, plus the router, fifty-one. Six host bits give sixty-two, so slash twenty-six. It starts right where staff ended, at dot one twenty-eight, and runs sixty-four addresses, to dot one ninety-one.',
          cues: { exam: 'exam', fiftyone: 'fiftyone', p62: 'sixtytwo', ended: 'ended', s128: 'twentyeight', sixtyfour: 'sixtyfour', ninetyone: 'ninetyone' },
        },
        // b3
        {
          say: 'Lab equipment: twenty, plus the router, twenty-one. Five host bits give thirty, so slash twenty-seven, from dot one ninety-two to dot two twenty-three.',
          cues: { lab: 'lab', twentyone: 'twentyone', thirty: 'thirty', ninetytwo: 'ninetytwo', twentythree: 'twentythree' },
        },
        // b4
        {
          say: 'And the link back to the clinic: two hosts, which are the two routers themselves. A slash thirty has exactly two usable addresses, so it takes a block of four, dot two twenty-four to dot two twenty-seven.',
          cues: { link: 'link', routers: 'routers', p30: 'thirty', four: 'four', e227: 'twentyseven' },
        },
        // b5
        {
          say: 'All four fit, back to back. And look what\'s left: dot two twenty-eight to dot two fifty-five, twenty-eight addresses, all together at the end of the block. Room to grow.',
          cues: { fit: 'fit', left: 'left', fiftyfive: 'fiftyfive', addresses: 'addresses', together: 'together', grow: 'grow' },
          sfx: [['chime', 'grow']],
        },
        // b6
        {
          say: 'That\'s VLSM: four subnets of four different sizes, from one slash twenty-four. Equal pieces couldn\'t do that. You\'ll build this plan on a router in Lab twenty-one: the three rooms for real, and the link only on paper. In each subnet, the router takes the first address.',
          cues: { vlsm: 'vlsm', equal: 'equal', build: 'build', lab21: 'lab', rooms: 'rooms', paper: 'paper', rtr2: 'router#2' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: with VLSM, allocate the largest subnet first, and give each need the smallest subnet that still fits it.' },
      ],
    },
    {
      id: 'boundaries',
      title: 'Why largest first',
      page: 'vlsm',
      visual: { kind: 'anim', name: 'vlsm-bound' },
      beats: [
        // b0
        {
          say: 'Why largest first? Because of one rule: a subnet must start on a multiple of its own block size. That starting point is called its boundary.',
          cues: { rule: 'rule', multiple: 'multiple', boundary: 'boundary' },
        },
        // b1
        {
          say: 'A slash twenty-five, a block of a hundred twenty-eight, can only start at zero or one twenty-eight. A slash twenty-six, a block of sixty-four, only at zero, sixty-four, one twenty-eight or one ninety-two. A slash thirty, a block of four, at any multiple of four.',
          cues: { twentyfive: 'twentyfive', hundred: 'hundred', zero: 'zero', t128: 'twentyeight#2', twentysix: 'twentysix', only26: 'only#2', ninetytwo: 'ninetytwo', thirty: 'thirty', any: 'four#2' },
        },
        // b2
        {
          say: 'Largest first, every subnet starts exactly where the last one ended, because each smaller block size divides evenly into the bigger ones. Nothing overlaps, and nothing is wasted between them.',
          cues: { largest: 'largest', ended: 'ended', divides: 'divides', overlaps: 'overlaps', wasted: 'wasted' },
        },
        // b3 (spoken guess G2, answered in b4)
        {
          say: 'Now try it the other way, smallest first. The slash thirty goes in first, at dot zero, taking dot zero to dot three. Where can the slash twenty-seven start? Not at dot four. Think about its boundary.',
          cues: { other: 'other', l30: 'thirty', three: 'three', start: 'start', four: 'four', bnd3: 'boundary' },
          predict: { id: 'g2-start', q: 'The /30 took .0–.3. Where can the /27 start?', options: ['.4', '.8', '.32', '.64'], answer: 2, reveal: 'A /27 starts on a multiple of 32: the next one is .32, leaving a hole from .4 to .31.' },
        },
        // b4
        {
          say: 'It has to jump to dot thirty-two, the next multiple of thirty-two. That leaves a hole from dot four to dot thirty-one: twenty-eight addresses stranded in the middle of the plan. If you jumped straight to dot thirty-two, you used the boundary rule instead of guessing: that\'s the method.',
          cues: { jump: 'jump', hole: 'hole', thirtyone: 'thirtyone', stranded: 'stranded', mid4: 'middle', praise: 'boundary' },
        },
        // b5
        {
          say: 'Then the slash twenty-six lands at sixty-four, and the slash twenty-five at one twenty-eight. Here, everything still fits. But the free space is now a hole in the middle, not one piece at the end. In a bigger plan, every jump leaves another hole, and the free space ends up in scraps.',
          cues: { l26: 'twentysix', l25: 'twentyfive', fits: 'fits', middle: 'middle', end: 'end', jump5: 'jump', scraps: 'scraps' },
        },
        // b6
        {
          say: 'Here\'s a picture to hang it on: dividing a parking lot among the tenants of a new building. The biggest tenant gets the biggest section, smaller tenants get smaller sections, and the spare spaces stay together at the far end.',
          cues: { picture: 'picture', parking: 'parking', tenants: 'tenants', biggest: 'biggest', smaller: 'smaller', spare: 'spare' },
        },
        // b7
        {
          say: 'And where the picture breaks: a real lot can have sections of any size, starting anywhere. Subnets come only in powers of two, they must start on their boundary, and up to a slash thirty, each one loses two addresses, one for the network and one for the broadcast.',
          cues: { breaks: 'breaks', anywhere: 'anywhere', powers: 'powers', bnd7: 'boundary', loses: 'loses', broadcast: 'broadcast' },
        },
        // b8
        {
          say: 'That boundary rule also places anything you add later. In Lab twenty-one, Dana asks for an imaging room with twelve devices. Twelve, plus the router, is thirteen, so a slash twenty-eight, a block of sixteen.',
          cues: { later8: 'later', lab8: 'lab', imaging: 'imaging', tw8: 'twelve', thirteen: 'thirteen', p28: 'twentyeight', blk8: 'sixteen' },
        },
        // b9
        {
          say: 'The free space starts at dot two twenty-eight. Can a slash twenty-eight start there? Two twenty-eight isn\'t a multiple of sixteen, so no. The block of sixteen it falls in starts at two twenty-four, and that\'s the link. The next multiple of sixteen is two forty. So the imaging room runs from dot two forty to dot two fifty-five.',
          cues: { st9: 'starts', mult9: 'multiple', hold9: 'falls', c224: 'twentyfour', link9: 'link', nx240: 'forty', at240: 'forty#2', e255: 'fiftyfive' },
        },
        // b10
        {
          say: 'That leaves twelve addresses, dot two twenty-eight to two thirty-nine, still free: room for a few small links later. Adding things later is exactly when the boundary rule matters.',
          cues: { twelve: 'twelve', e239: 'thirtynine', free10: 'free', links: 'links', rule10: 'rule' },
        },
      ],
    },
    {
      id: 'classes',
      title: 'The five classes',
      page: 'classes',
      visual: { kind: 'anim', name: 'class-bits' },
      beats: [
        // b0
        {
          say: 'Before CIDR, the modern system we\'ll meet next, you need the old one it replaced: address classes. Before nineteen ninety-three, the first few bits of an address set the size of its network. The exam still asks about them.',
          cues: { cidr: 'cidr', nx0: 'next', classes: 'classes', ninetythree: 'ninetythree', bits: 'bits', network: 'network', exam: 'exam' },
        },
        // b1
        {
          say: 'Look at the first octet\'s leading bits. Starts with zero: class A. Starts one, zero: class B. One, one, zero: class C. One, one, one, zero: class D. And one, one, one, one, four ones: class E.',
          cues: { leading: 'leading', ca: 'a', cb: 'b', cc: 'c', cd: 'd', ce: 'e' },
        },
        // b2
        {
          say: 'Turn those bits into numbers, and you get the ranges. Class A runs up to one twenty-seven, because zero, then seven ones, is one twenty-seven. Class B is one twenty-eight to one ninety-one. C is one ninety-two to two twenty-three. D is two twenty-four to two thirty-nine. And E is two forty and up.',
          cues: { numbers: 'numbers', ra: 'a', ones: 'ones', rb: 'b', rc: 'c', rd: 'd', fixed: 'thirtynine', re: 'e' },
        },
        // b3
        {
          say: 'Two of class A\'s numbers are taken. Zero is reserved: it stands for this network, and never goes on a device. And one twenty-seven is loopback, which you\'ll meet later today. So class A is listed as one to one twenty-six. And notice the boundaries: one twenty-eight, one ninety-two, two twenty-four, two forty. They\'re the mask values from last class.',
          cues: { taken: 'taken', zero: 'zero', loopback: 'loopback', later: 'later', twentysix: 'twentysix', boundaries: 'boundaries', mask: 'mask' },
        },
        // b4
        {
          say: 'The first three classes each came with a default mask, and that\'s the part to remember: A is slash eight, B is slash sixteen, and C is slash twenty-four. The host counts are just for scale: A was huge, about sixteen point seven million. B, about sixty-five thousand. And C small, two fifty-four. D is multicast, the group addresses from chapter one point four, and E is experimental. Neither has a default mask.',
          cues: { first: 'first', default: 'default', dont: 'remember', eight: 'eight', mb: 'sixteen', twentyfour: 'twentyfour', scale: 'scale', huge: 'huge', cntb: 'thousand', small: 'small', cntc: 'fiftyfour', multicast: 'multicast', experimental: 'experimental', neither: 'neither' },
        },
        // b5
        {
          say: 'To memorize it: each class adds a one before the zero. Zero. One, zero. One, one, zero. One, one, one, zero. Then all ones. And the boundaries are mask values you already know. Now, the labels job on Dana\'s board: name the class of the clinic\'s addresses.',
          cues: { memorize: 'memorize', adds: 'adds', z5: 'zero', k0: 'zero#2', k10: 'zero#3', k110: 'zero#4', k1110: 'zero#5', k1111: 'ones', bnd5: 'boundaries', fourth: 'labels' },
        },
        // b6
        {
          say: 'BookingWeb, ten dot twenty dot one dot ten: first octet ten, class A. The new building, one seventy-two dot sixteen: class B. FrontDesk, one ninety-two dot one sixty-eight: class C. And two twenty-four dot zero dot zero dot five, the group address OSPF routers use to talk to each other, from chapter one point four: class D.',
          cues: { bookingweb: 'bookingweb', ba: 'a', building: 'building', bb: 'b', frontdesk: 'frontdesk', bc: 'c', ospf: 'ospf', bd: 'd' },
        },
        // b7
        {
          say: 'One trap. A class only tells you the default mask, never the real one. Take last class\'s address, the one ending in dot seventy-seven, slash twenty-seven. It\'s a class C address on a slash twenty-seven subnet. The class comes from the first octet; the prefix says how the network is really divided.',
          cues: { trap: 'trap', def7: 'default', real: 'real', last: 'last', seventyseven: 'seventyseven', cl: 'c', subnet: 'subnet', first7: 'first', divided: 'divided' },
        },
        // b8 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: class A is one to one twenty-six. B, one twenty-eight to one ninety-one. C, one ninety-two to two twenty-three. D is multicast, and E is experimental.' },
      ],
    },
    {
      id: 'cidr',
      title: 'Why CIDR replaced classes',
      short: 'Why CIDR',
      page: 'cidr',
      visual: { kind: 'anim', name: 'cidr-why' },
      beats: [
        // b0
        {
          say: 'We\'re about halfway through today\'s class. Here\'s the problem with classes. Networks came in only three sizes: about sixteen point seven million addresses, sixty-five thousand, or two fifty-four. A company that needed two thousand addresses was too big for a class C, so it got a whole class B, and more than sixty-three thousand addresses went unused.',
          cues: { halfway: 'halfway', problem: 'problem', sizes: 'sizes', million: 'million', thousand: 'thousand', fiftyfour: 'fiftyfour', company: 'company', big: 'big', gotb: 'b', unused: 'unused' },
        },
        // b1
        {
          say: 'And every one of those networks needed its own line in the tables of the big routers at the heart of the internet. By the early nineteen nineties, addresses were running out, and routing tables were filling up.',
          cues: { line: 'line', nineties: 'nineties', out: 'out', filling: 'filling' },
        },
        // b2
        {
          say: 'CIDR, classless inter-domain routing, fixed both in nineteen ninety-three by throwing the fixed sizes away: any prefix length, with no classes. That\'s where the slash notation you\'ve used all chapter comes from. The company needing two thousand addresses gets a slash twenty-one: eleven host bits, two to the eleventh minus two, two thousand forty-six usable.',
          cues: { cidr: 'cidr', classless: 'classless', ninetythree: 'ninetythree', any: 'any', slash: 'slash', co2: 'company', twentyone: 'twentyone', eleven: 'eleven' },
        },
        // b3
        {
          say: 'So CIDR gives you two things. Right-sized networks, like that slash twenty-one. And summarization, also called supernetting: one route that stands in for several networks. That\'s Dana\'s second job.',
          cues: { two: 'two', rightsized: 'rightsized', summarization: 'summarization', supernetting: 'supernetting', second: 'second' },
        },
      ],
    },
    {
      id: 'summarize',
      title: 'One route for four',
      page: 'cidr',
      visual: { kind: 'anim', name: 'sum-four' },
      beats: [
        // b0
        {
          say: 'Here\'s North\'s news: a grooming wing, a pharmacy, and a boarding area, each with its own network. Ten dot one dot one, ten dot one dot two, and ten dot one dot three, all slash twenty-four, beside the ten dot one dot zero it already has.',
          cues: { news: 'news', grooming: 'grooming', pharmacy: 'pharmacy', boarding: 'boarding', t1: 'ten', two: 'two', three: 'three', already: 'already' },
        },
        // b1
        {
          say: 'Head office only has a route for the first one. Ping the pharmacy from HQ, and it fails. You could add three more routes, but with fifty sites, that\'s how routing tables explode.',
          cues: { route: 'route', ping: 'ping', fails: 'fails', ghost3: 'three', fifty: 'fifty', explode: 'explode' },
        },
        // b2
        {
          say: 'Instead, find one block that holds exactly these four. Write each third octet in binary. Zero is all zeros. One has only the one bit on. Two has only the two bit on. Three has both. Everything before those last two bits is the same.',
          cues: { block: 'block', binary: 'binary', zero: 'zero', r1: 'one#2', r2: 'two', r3: 'three', everything: 'everything', same: 'same' },
        },
        // b3
        {
          say: 'So count the shared bits. The first two octets, ten dot one, are sixteen bits that all four share. In the third octet, only the last two bits change, so the first six are shared too. Sixteen plus six is twenty-two, so the summary route is ten dot one dot zero dot zero, slash twenty-two. If that took you two looks, that\'s normal: page seven writes it out row by row.',
          cues: { shared: 'shared', sixteen: 'sixteen', th3: 'third', change: 'change', six: 'six', twentytwo: 'twentytwo', summary: 'summary', res22: 'twentytwo#2', looks3: 'looks', normal3: 'normal' },
        },
        // b4
        {
          say: 'It covers every address from ten dot one dot zero dot zero through ten dot one dot three dot two fifty-five. That\'s exactly North\'s four networks. On HQ, one route covers them all. That\'s job two, and it\'s exactly what you\'ll type in Lab twenty-two.',
          cues: { covers: 'covers', up: 'through', exactly: 'exactly', hq: 'hq', job: 'job', lab: 'lab' },
          sfx: [['chime', 'job']],
        },
        // b5
        {
          say: 'Once you trust the binary, there\'s a shortcut. Four networks need two bits to count them, so slash twenty-four minus two: slash twenty-two. Eight networks would make a slash twenty-one. But it only works if the count is a power of two, and the first network\'s third octet is a multiple of it. Here that\'s zero, and zero is a multiple of four.',
          cues: { shortcut: 'shortcut', b5two: 'two', s22: 'twentytwo', eight: 'eight', works: 'works', power: 'power', multiple: 'multiple', here: 'here', zero4: 'four#2' },
        },
        // b6 (spoken guess G3, answered in b7)
        {
          say: 'Here\'s one for you. Someone types the summary as slash twenty-three instead. Does that still reach all four of North\'s networks? Count what a slash twenty-three covers before I tell you.',
          cues: { turn: 'one', twentythree: 'twentythree', four: 'four', count: 'count' },
          predict: { id: 'g3-23', q: 'Does 10.1.0.0/23 reach all four of North\'s networks?', options: ['Yes', 'No'], answer: 1, reveal: 'A /23 is a block of two networks, 10.1.0 and 10.1.1. 10.1.2 and 10.1.3 fall outside it.' },
        },
        // b7
        {
          say: 'It doesn\'t. A slash twenty-three shares seven bits in the third octet, so it\'s a block of only two networks: dot zero and dot one. The pharmacy and the boarding area fall outside it, and HQ can\'t reach them. If you counted the block\'s size instead of trusting the number, you found the bug the way the lab does.',
          cues: { doesnt: 'doesnt', seven: 'seven', two7: 'two', miss: 'pharmacy', reach: 'reach', size: 'size', bug: 'bug' },
        },
        // b8
        {
          say: 'The opposite mistake is a summary that\'s too short. A slash twenty-one would cover dot zero to dot seven: four networks that don\'t exist at North. Too long misses networks. Too short claims networks that aren\'t there.',
          cues: { opposite: 'opposite', twentyone: 'twentyone', seven8: 'seven', exist: 'exist', long: 'long', short2: 'short#2', there: 'there' },
        },
      ],
    },
    {
      id: 'not-clean',
      title: 'When networks don\'t line up',
      short: 'Messy summaries',
      page: 'cidr',
      visual: { kind: 'anim', name: 'sum-messy' },
      beats: [
        // b0
        {
          say: 'A second example, and a lesson about planning. Suppose North\'s four networks had been numbered one to four instead: ten dot one dot one up to ten dot one dot four.',
          cues: { second: 'second', planning: 'planning', numbered: 'numbered', up: 'up', rows: 'four#3' },
        },
        // b1
        {
          say: 'Four networks need a block of four, and a block of four must start on a multiple of four: zero, four, eight. These start at one, and they cross from the zero-to-three block into the four-to-seven block.',
          cues: { block: 'block', multiple: 'multiple', one: 'one', cross: 'cross', fourtoseven: 'fourtoseven' },
        },
        // b2
        {
          say: 'The smallest clean block that covers one to four is zero to seven: eight networks. Eight networks need three bits, so slash twenty-four minus three: slash twenty-one. And it also claims ten dot one dot zero, five, six and seven: networks that wouldn\'t be North\'s.',
          cues: { longest: 'covers', smallest: 'smallest', bits3: 'bits', twentyone: 'twentyone', claims: 'claims', wouldnt: 'wouldnt' },
        },
        // b3
        {
          say: 'So you\'d need three routes instead: dot one slash twenty-four, dot two slash twenty-three for two and three, and dot four slash twenty-four. Two is a multiple of two, so dot two and dot three make one clean block of two.',
          cues: { three: 'three', r1: 'one', twentythree: 'twentythree', r4: 'four', mult3: 'multiple', clean3: 'clean' },
        },
        // b4
        {
          say: 'The lesson: number your networks on boundaries from the start, and they summarize cleanly. That\'s why companies give each site its own tidy block. The internet\'s routing table holds about a million routes today, and without summarization it would be many times bigger.',
          cues: { lesson: 'lesson', boundaries: 'boundaries', cleanly: 'cleanly', site: 'site', million: 'million', bigger: 'bigger' },
        },
        // b5 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: summarizing makes the prefix shorter, to combine networks into one route. Subnetting makes it longer, to split one network into many.' },
      ],
    },
    {
      id: 'private',
      title: 'Public and private',
      page: 'private-public',
      visual: { kind: 'anim', name: 'rfc1918' },
      beats: [
        // b0
        {
          say: 'Back to the labels job, and the other half of each label: public or private? Public addresses are unique across the whole internet, and there aren\'t enough of them: the whole IPv4 space is only about four point three billion addresses, for far more devices than that.',
          cues: { fourth: 'labels', public: 'public', unique: 'unique', internet: 'internet', space0: 'space', billion: 'billion', devices: 'devices' },
        },
        // b1
        {
          say: 'So a standard called RFC1918 sets aside three private ranges that anyone may use inside their own network, and thousands of companies use the same ones at once. That works because internet routers refuse to carry them, and NAT at the edge swaps them for a public address, like the NAT gateway in chapter one point three.',
          cues: { rfc1918: 'rfc1918', private: 'private', thousands: 'thousands', same: 'same', refuse: 'refuse', nat: 'nat', pub1: 'public', gateway: 'gateway' },
        },
        // b2
        {
          say: 'The three ranges. Ten dot zero dot zero dot zero, slash eight: about sixteen point seven million addresses, the one big companies and cloud networks use. One seventy-two dot sixteen dot zero dot zero, slash twelve: about a million. And one ninety-two dot one sixty-eight dot zero dot zero, slash sixteen: sixty-five thousand five hundred thirty-six, the range in most homes and small offices, and in our clinic.',
          cues: { ranges: 'ranges', eight: 'eight', million: 'million', cloud: 'cloud', seventytwo: 'seventytwo', twelve: 'twelve', m2: 'million#2', ninetytwo: 'ninetytwo', r3: 'sixteen#3', homes: 'homes', clinic: 'clinic' },
        },
        // b3
        {
          say: 'The trap is the middle one. Slash twelve is eight bits in the first octet, and four more in the second. Those four are worth one twenty-eight, sixty-four, thirty-two and sixteen, and they add up to two forty. Written as a mask, that\'s two fifty-five dot two forty dot zero dot zero. Block size: two fifty-six minus two forty, sixteen, counted in the second octet. So the range starts at one seventy-two dot sixteen and ends at one seventy-two dot thirty-one.',
          cues: { trap: 'trap', bits8: 'eight', worth: 'worth', add240: 'forty', mask: 'mask', forty: 'forty#2', block: 'block', sixteen: 'sixteen#2', second: 'second#2', starts: 'starts', thirtyone: 'thirtyone' },
        },
        // b4
        {
          say: 'So one seventy-two dot twenty dot five dot one is private. But one seventy-two dot thirty-two, and one seventy-two dot fifteen, are public. And the last range is only one ninety-two dot one sixty-eight: one ninety-two dot one sixty-nine is already public. Exam questions love these edges.',
          cues: { twenty: 'twenty', thirtytwo: 'thirtytwo', fifteen: 'fifteen', only4: 'only', sixtynine: 'sixtynine', edges: 'edges' },
        },
        // b5
        {
          say: 'A few more ranges aren\'t private, but aren\'t ordinary public addresses either. First, three small documentation ranges. They\'re reserved for books, examples and labs, and never used on the real internet. So our labs use them as the internet. R1\'s internet side is two oh three dot zero dot one one three dot one, and WebHost, the web server in our labs, is one ninety-eight dot fifty-one dot one hundred dot ten.',
          cues: { few: 'few', ordinary: 'ordinary', documentation: 'documentation', reserved: 'reserved', never: 'never', labs: 'labs#2', r1s: 'r1s', r1ip: 'three#3', wh5: 'webhost', server5: 'server', hundred5: 'hundred' },
        },
        // b6
        {
          say: 'And one hundred dot sixty-four, slash ten, is for internet providers. When a provider hides many customers behind its own NAT, which is called carrier-grade NAT, it numbers them from this range. So if a home router\'s internet side shows a one hundred dot sixty-four address, it\'s behind the provider\'s NAT, not on a real public address.',
          cues: { cg: 'hundred', providers: 'providers', hides: 'hides', carriergrade: 'carriergrade', range6: 'range', home: 'home', behind6: 'behind#2' },
        },
        // b7
        {
          say: 'So, Dana\'s labels. FrontDesk is in one ninety-two dot one sixty-eight: private, and class C. BookingWeb: private, the ten range, class A. The new building: private, one seventy-two dot sixteen, class B. R1\'s internet side: a documentation address standing in for a public one. That\'s the labels job done.',
          cues: { frontdesk: 'frontdesk', fc: 'c', bookingweb: 'bookingweb', building: 'building', r1row: 'r1s', doc6: 'documentation', done: 'done' },
          sfx: [['chime', 'done']],
        },
        // b8 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: the private ranges are ten slash eight, one seventy-two dot sixteen slash twelve, which stops at one seventy-two dot thirty-one, and one ninety-two dot one sixty-eight slash sixteen.' },
      ],
    },
    {
      id: 'apipa',
      title: '169.254: nobody answered',
      short: '169.254',
      page: 'apipa-loopback',
      visual: { kind: 'anim', name: 'apipa' },
      beats: [
        // b0
        {
          say: 'Dana\'s last job: the lobby tablet. It\'s set to get its address from DHCP, but no DHCP server on the clinic network is answering yet. Watch what it does instead of giving up.',
          cues: { third: 'last', tablet: 'tablet', dhcp: 'dhcp', answering: 'answering', watch: 'watch' },
        },
        // b1
        {
          say: 'It picks a random address for itself from one sixty-nine dot two fifty-four, slash sixteen, checks that no neighbor is already using it, and carries on. Microsoft calls this APIPA: automatic private IP addressing. Its standard name is IPv4 link-local addressing.',
          cues: { random: 'random', sixteen: 'sixteen', checks: 'checks', carries: 'carries', apipa: 'apipa', automatic: 'automatic', linklocal: 'linklocal' },
        },
        // b2
        {
          say: 'With that address, the tablet can talk to other devices on its own link that did the same thing. But routers never forward one sixty-nine dot two fifty-four, and it has no default gateway. So it can\'t reach anything beyond its own segment.',
          cues: { talk: 'talk', same: 'same', routers: 'routers', forward: 'forward', gateway: 'gateway', segment: 'segment' },
        },
        // b3
        {
          say: 'And here\'s the part people get wrong: one sixty-nine dot two fifty-four isn\'t a setting to fix. It\'s a symptom. It means this device asked for an address, and nobody answered. So you go looking for why nobody answered.',
          cues: { wrong: 'wrong', setting: 'setting', symptom: 'symptom', asked: 'asked', nobody: 'answered', why: 'answered#2' },
        },
        // b4
        {
          say: 'Four checks, in order. Is the cable connected, with the link light on? Is the switch port enabled, and in the right VLAN? Is the DHCP server running, with free addresses left in its pool? And if the server is on another subnet: a DHCP request is a broadcast, and routers don\'t pass broadcasts on. So is the router set to relay it to the server?',
          cues: { cable: 'cable', light: 'light', switch: 'switch', vlan: 'vlan', running: 'running', pool: 'pool', subnet: 'subnet', bcast4: 'broadcast', relaying: 'relay' },
        },
        // b5
        {
          say: 'For the tablet, it\'s check three: Records\' DHCP service is off. In Lab twenty, you\'ll turn it on, with a pool from dot one hundred to dot one forty-nine, and the tablet gets a real address. That\'s the tablet job solved.',
          cues: { c3: 'three', off: 'off', lab: 'lab', turn: 'turn', pool5: 'pool', fortynine: 'fortynine', real: 'real', solved: 'solved' },
          sfx: [['chime', 'solved']],
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: one sixty-nine dot two fifty-four means DHCP failed, and the device can reach only its own local segment.' },
      ],
    },
    {
      id: 'loopback',
      title: '127: talking to yourself',
      short: '127: loopback',
      page: 'apipa-loopback',
      visual: { kind: 'anim', name: 'loopback' },
      beats: [
        // b0
        {
          say: 'The other range on this page is one twenty-seven, slash eight: loopback. Anything sent to it never leaves the device. It\'s handed straight back to the device\'s own network software. The usual address is one twenty-seven dot zero dot zero dot one, and the name localhost points to it.',
          cues: { loopback: 'loopback', leaves: 'leaves', software: 'software', usual: 'usual', chip: 'twentyseven#2', localhost: 'localhost' },
        },
        // b1
        {
          say: 'That makes it a test. Ping one twenty-seven dot zero dot zero dot one, and you\'re testing the computer\'s own TCP/IP software, without touching the network card or the cable. If it fails, the problem is inside the computer. If it works, the TCP/IP software itself is running, so check the rest: the computer\'s own address settings, its network card, the cable, or beyond.',
          cues: { test: 'test', ping: 'ping', testing: 'testing', sw1: 'software', card: 'card', fails: 'fails', works: 'works', fine1: 'running', settings1: 'settings', cab1: 'cable#2' },
        },
        // b2
        {
          say: 'Developers use it too. A web server running on their own laptop is opened at localhost, port eighty-eighty, and nothing crosses the network.',
          cues: { developers: 'developers', laptop: 'laptop', lh2: 'localhost', crosses: 'crosses' },
        },
        // b3
        {
          say: 'Now the mix-up the exam loves. The loopback address, one twenty-seven, is the device talking to itself. A router\'s loopback interface, like R1\'s Loopback zero, is something else: a virtual interface you give an ordinary address.',
          cues: { mixup: 'mixup', address: 'address', itself: 'itself', interface: 'interface', virtual: 'virtual', ordinary: 'ordinary' },
        },
        // b4
        {
          say: 'R1\'s Loopback zero uses an ordinary address, ten dot two fifty-five dot two fifty-five dot one. You added it for the syslog test in chapter one point four\'s labs, and other devices can reach it. Routers use one because it stays up as long as the router does, so it\'s a steady address to reach the router by. Same word, different things.',
          cues: { r1s: 'r1s', ordinary4: 'ordinary', ten4: 'ten', added: 'added', syslog: 'syslog', reach: 'reach', steady: 'steady', different: 'different' },
        },
        // b5
        {
          say: 'Two quick tickets to put this together. A PC can\'t ping one twenty-seven dot zero dot zero dot one: its own network software is broken, so fix that before touching any cable.',
          cues: { tickets: 'tickets', t2: 'ping', sw5: 'software', broken: 'broken' },
        },
        // b6
        {
          say: 'And a PC shows one ninety-two dot one sixty-eight dot ten dot one oh five, but can\'t reach the internet while its neighbors can. That\'s not APIPA. It has a real address on the clinic\'s network, so getting an address worked. Check its gateway and DNS settings next, bottom up, like chapter one point one.',
          cues: { pc: 'pc', five: 'five', internet: 'internet', neighbors: 'neighbors', notap: 'apipa', pool: 'real', gateway: 'gateway' },
        },
      ],
    },
    {
      id: 'scenarios',
      title: 'Given a scenario',
      page: 'scenarios',
      visual: { kind: 'anim', name: 'scenario-three' },
      beats: [
        // b0
        {
          say: 'The objective says given a scenario: the exam describes a situation and asks you to pick or fix an address. Here are three of the chapter\'s scenarios, each using a tool from this chapter. Scenario two, the PC whose gateway sat outside its own subnet, was last class\'s opening ticket.',
          cues: { scenario: 'scenario', pick: 'pick', three: 'three', two: 'two', gateway0: 'gateway' },
        },
        // b1
        {
          say: 'Scenario one: a new printer goes in the exam-room subnet from Dana\'s plan, dot one twenty-eight, slash twenty-six. Which of these can it use: dot one twenty-eight, dot one fifty, dot one ninety-one, or dot two hundred?',
          cues: { one: 'one', printer: 'printer', examroom: 'examroom', twentysix: 'twentysix', which: 'which', c128: 'twentyeight#2', fifty: 'fifty', ninetyone: 'ninetyone', hundred: 'hundred' },
        },
        // b2
        {
          say: 'Block size sixty-four, so the subnet runs from dot one twenty-eight to dot one ninety-one. Dot one twenty-eight is the network address and dot one ninety-one is the broadcast: neither can go on a device. Dot two hundred is outside, in the next block, which in Dana\'s plan is the lab equipment. That leaves dot one fifty.',
          cues: { sixtyfour: 'sixtyfour', e128: 'twentyeight', e191: 'ninetyone', network: 'network', broadcast: 'broadcast', outside: 'outside', lab: 'lab', ok150: 'fifty' },
        },
        // b3
        {
          say: 'Scenario three: Host A is ten dot ten dot five dot twenty, slash twenty-three, and Host B is ten dot ten dot four dot two hundred, slash twenty-three. Same subnet? Find each one\'s block.',
          cues: { s3: 'three', ha: 'a', twentythree: 'twentythree', hb: 'b', same: 'same' },
        },
        // b4
        {
          say: 'Slash twenty-three is the mask two fifty-five dot two fifty-five dot two fifty-four dot zero. The interesting octet is the third one, and the block size is two fifty-six minus two fifty-four: just two. So the blocks go zero, two, four, six. Host A\'s third octet, five, is in the four-to-five block. Host B\'s, four, is in the same block.',
          cues: { mask: 'mask', fiftyfour: 'fiftyfour', third: 'third', block: 'block', blk2: 'two#6', blocks: 'blocks', six: 'six', five: 'five', bs: 'bs' },
        },
        // b5
        {
          say: 'Both are on ten dot ten dot four dot zero, slash twenty-three, which runs up to ten dot ten dot five dot two fifty-five. Same subnet: they talk directly. Notice ten dot ten dot four dot two fifty-five is an ordinary host here: only the block\'s very first and last addresses are reserved. But ten dot ten dot six dot twenty would sit in the next block, six to seven: a different subnet.',
          cues: { both: 'both', b23: 'twentythree', runs: 'runs', same5: 'same', directly: 'directly', notice: 'notice', ordinary: 'ordinary', reserved: 'reserved', six5: 'six', next: 'next', different: 'different' },
        },
        // b6
        {
          say: 'Scenario four: every laptop in one meeting room shows a one sixty-nine dot two fifty-four address. Laptops everywhere else are fine. Where do you look first?',
          cues: { four: 'four', room: 'room', everywhere: 'everywhere', first: 'first' },
        },
        // b7
        {
          say: 'One sixty-nine dot two fifty-four means DHCP failed, but only here. Since everyone else gets an address, the DHCP server itself is probably fine. Suspect what\'s special about this room: its switch, its uplink, or its ports\' VLAN. And if the room is on its own subnet, check the router\'s DHCP relay for it.',
          cues: { only: 'only', everyone: 'everyone', fine: 'fine', switch: 'switch', uplink: 'uplink', vlan: 'vlan', subnet: 'subnet', relay: 'relay' },
        },
      ],
    },
    {
      id: 'final',
      title: 'Dana\'s whiteboard, done',
      short: 'The whiteboard, done',
      page: 'compare',
      visual: { kind: 'anim', name: 'carve-final' },
      beats: [
        // b0
        {
          say: 'Let\'s close Dana\'s board. The new building: VLSM, largest first, a slash twenty-five, twenty-six, twenty-seven and thirty, with twenty-eight addresses free at the end.',
          cues: { board: 'board', building: 'building', largest: 'largest', t26: 'twentysix', t27: 'twentyseven', t30: 'thirty', free: 'free', end: 'end' },
        },
        // b1
        {
          say: 'North: one summary route, ten dot one dot zero dot zero, slash twenty-two, instead of four. The tablet: APIPA, a DHCP failure, not a setting. And every address labeled by type and by class.',
          cues: { north: 'north', summary: 'summary', twentytwo: 'twentytwo', four: 'four', tablet: 'tablet', apipa: 'apipa', setting: 'setting', labeled: 'labeled' },
          sfx: [['chime', 'labeled']],
        },
        // b2
        {
          say: 'And four look-alikes to keep straight. Subnetting makes the prefix longer to split a block; summarizing makes it shorter to combine blocks. VLSM is different sizes inside one block; CIDR is any prefix length, with no classes. APIPA is self-assigned after a failure; the private ranges are assigned on purpose. And a class only tells you the default mask; the prefix tells you the real one.',
          cues: { subnetting: 'subnetting', summarizing: 'summarizing', vlsm: 'vlsm', cidr: 'cidr', ap2: 'apipa', private: 'private', class: 'class', real: 'real' },
        },
      ],
    },
    {
      id: 'next',
      title: 'Part two, done',
      short: 'The map',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'part-map',
        ...CHAPTER_1_7_MAP,
        current: 1,
        wrapItems: true,
        doneParts: true,
        doneCues: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'],
        moveCue: 'move',
        nextItemCues: ['n1', 'n2'],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map again. Today: subnetting, VLSM, the classes, summarization, private and public, APIPA and loopback. All done.',
          cues: { here: 'map', d1: 'subnetting', d2: 'vlsm', d3: 'classes', d4: 'summarization', d5: 'private', d6: 'apipa', done: 'done' },
          sfx: [['chime', 'done']],
        },
        // b1
        {
          say: 'Next class is the workout: ten exam patterns, each one solved with the same three numbers: h, b, and the block size.',
          cues: { move: 'next', n1: 'patterns', numbers: 'numbers', n2: 'block' },
        },
      ],
    },
    {
      id: 'homework',
      title: 'Homework',
      visual: {
        kind: 'anim',
        name: 'class-plan',
        mode: 'homework',
        rowCues: ['p', 'l20', 'l21', 'l22', 'next'],
        previewRows: true,
        sub: { d: 'Before the next class · about 3 hours over 2 evenings', p: 'About 3 hours · 2 evenings' },
        subCue: 'evening',
        // the pages row's text is pagesDesc alone, in spoken order
        pagesDesc: [['p12 scenarios', 'twelve'], ['~45 min', 'min45'], ['VLSM p6', 'vlsm'], ['binary summary p7', 'binary'], ['ranges p8–9', 'ranges']],
        labDesc: LAB_DESC_1_7,
        lineCues: { l20: { desc: 'd20', opens: 'o20' }, l21: { desc: 'd21', opens: 'o21' }, l22: { desc: 'd22', opens: 'o22' } },
        // phone only, so the step-6 append fits the row's first line
        rowDesc: { l21: { p: 'VLSM plan' }, l20: { p: 'You add LobbyTablet' } },
        descAppend: {
          l20: { d: [['from Lab 17', 'seventeen', 1], ['· you add LobbyTablet', 'add20', 0]], p: [] },
          l21: { d: [['step 6: imaging room · .240/28', 'img240', 1]], p: [['· imaging at .240', 'img240', 0]] },
          l22: { d: [['from Lab 18', 'eighteen', 1]], p: [] },
          next: { d: [['· then the chapter quiz (80%)', 'quiz3', 0]], p: [['· then the quiz (80%)', 'quiz3', 0]] },
        },
        // + «slowly» (the pages row glows) and «there» (the next row's description glows), from the plan's SHOW lines
        rowPulse: { twelve: 'p', slowly: 'p', apipa: 'l20', seventeen: 'l20', add20: 'l20', second: 'l21', imaging: 'l21', reaches: 'l22', eighteen: 'l22', there: 'next' },
        // CC9: the notes line under the rows
        footNote: {
          d: 'Save as you go: brightwater-1-7-addresses (Lab 20) · -vlsm (21) · -summary (22)',
          p: ['Save as you go: brightwater-1-7-', 'addresses (20) · -vlsm (21) · -summary (22)'],
          cue: 'files',
          glowCue: 'later',
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework: read pages five to ten, and the scenarios page, page twelve, about forty-five minutes. The VLSM table, the summary in binary, and the special ranges are all there to study slowly.',
          cues: { class: 'class', p: 'five', twelve: 'twelve', min45: 'fortyfive', vlsm: 'vlsm', binary: 'binary', ranges: 'ranges', slowly: 'slowly' },
        },
        // b1
        {
          say: 'Then the labs, in number order. Lab twenty, What Kind of Address Is That, about forty minutes, the same evening as the reading. It opens the clinic file Lab seventeen saved. You add the lobby tablet yourself, watch it give itself APIPA, test it with the loopback ping, and then give it a real address.',
          cues: { l20: 'twenty', d20: 'forty', evening: 'evening', o20: 'opens', seventeen: 'seventeen', add20: 'add', apipa: 'apipa' },
        },
        // b2
        {
          say: 'On a second evening, Lab twenty-one, Carve the Block, about fifty minutes, in a new file: today\'s plan on a router, and a wrong mask you set on purpose, to see which pings it breaks. Its last step fits the imaging room into the free space, at dot two forty, just as we did today. Then Lab twenty-two, One Route for Four, about forty-five minutes. It opens the three-clinic file from Lab eighteen, and one route reaches all four networks at North.',
          cues: { second: 'second', l21: 'twentyone', d21: 'fifty', o21: 'file', router: 'router', mask: 'mask', imaging: 'imaging', img240: 'forty', l22: 'twentytwo', d22: 'fortyfive', o22: 'opens', eighteen: 'eighteen', reaches: 'reaches' },
        },
        // b3
        {
          say: 'Keep the files they save, because later labs open them. Then come back for part three, the subnetting workout, and after it the chapter quiz. I\'ll see you there.',
          cues: { files: 'files', later: 'later', next: 'three', quiz3: 'quiz', there: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_1_7B
