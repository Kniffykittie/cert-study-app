// Narrated video lesson for chapter 1.7, PART 3 of 3: "Subnetting workout" (chapter pages 11 and 13). Same version 2
// template and the same source-of-truth rules as Part 1 (see the header of ch-1-7-lesson.js): this file is GENERATED from
// the approved plan, docs/video-plans/network-plus-1-7c.md (APPROVED v3), by the scratchpad generator l17/L/gen_p3.py;
// every `say` is the plan's SAY line word for word, and every cue comes from its SHOW / Phone lines. CUE KEYS (Part 3's
// default, plan Conventions): «word» → the normalised word + the beat number (+ 'k<n>' for «word#n»), e.g. «eight#2» in
// b3 → eight3k2; «word→key» = an explicit key (the countdown keys cd<beat>, c3, c2, c1 are explicit). Option lists in
// the visuals name these keys. Animation components: np-1-7.js (shared), np-1-7w.js (the workout pieces: WorkoutFrame,
// Countdown, AnswerRows and the `workout-card` shell every pattern scene names, with stages registered per pattern from
// the scene files), np-1-7e.js (open, toolkit, p1–p3, DeckStack), np-1-7f.js (p4–p7, TwoSides) and np-1-7g.js (p8–p10,
// quickref, final, NetStrip, DeckGrid); title, map, plan, next and homework are teach.js scenes.
//
// Story: almost nothing new, just practice. Dana's deck of ten cards, one per kind of subnetting question; card two
// (10.20.37.5/21: network, first usable, last usable, broadcast) opens the class with the wrong instinct (write all
// thirty-two bits) and a one-minute timer; the promise: about thirty seconds with three small numbers, h, b and the
// block. Every pattern scene deals its card, works it, then flips it to its twin ("Your turn", a countdown, the answer
// worked aloud with praise for the method). The twins are NOT predict beats (reconciliation decision 8); the three
// spoken guesses are: p1 b4 → b5 (G1), p7 b3 → b4 (G2), p10 b2 → b3 (G3), each with its plan `predict` object.
// Payoff (final): card two solved in one beat under thirty seconds, then the ten cards light the numbers each used.
//
// Scenes (19, 135 beats, 4,558 words): open (workout-open) · title (title-icons) · map (part-map, current 2, recaps) ·
// plan (class-plan intro, doneSummary) · toolkit (workout-kit) · p1 … p10 (workout-card; p6 exam pin) · quickref
// (quick-ref, exam pin) · final (workout-final) · next (part-map closing) · homework (class-plan homework + practice
// panel). Sound effects: `tick` on each countdown's "three, two, one" (c3 / c2 / c1), `chime` on next `ch`. No red in
// this video (plan Conventions). Not recorded yet: no audio module.

import { CHAPTER_1_7_MAP } from './ch-1-7-lesson'

const LESSON_1_7C = {
  id: 'np-1-7c',
  version: 2,
  title: 'IPv4 Addressing, Part 3: Subnetting Workout',
  partTitle: 'Subnetting workout',
  blurb: 'Ten exam patterns, each worked once and then given back as a twin for you to try: sizing for a number of hosts, blocks in the third and second octets, dotted masks, usable or not, counting subnets, subnets and hosts together, starting from the class, summaries and the leftover space, all with the same three numbers: h, b and the block.',
  // estimate until recording (plan "Length": ≈ 26–28 min recorded)
  minutes: 29,
  // plan "Ready check" (all new, checked with Python's ipaddress)
  readyCheck: [
    {
      q: 'What is the network address of 172.16.77.10/21?',
      options: { A: '172.16.72.0', B: '172.16.77.0', C: '172.16.64.0', D: '172.16.76.0' },
      answer: 'A',
      explain: {
        A: 'Right. /21 is 248 in the third octet, so the block is 8: count 64, 72, 80. 77 is in the block from 72 to 79.',
        B: 'The line isn\'t at the third dot. /21 cuts the third octet into blocks of 8, and 77 isn\'t a multiple of 8.',
        C: 'That\'s a block of 16, which is /20. /21 has blocks of 8: 72 to 79.',
        D: 'That\'s a block of 4, which is /22. /21 has blocks of 8.',
      },
      rewatch: 'p2',
    },
    {
      q: 'What is the smallest prefix for a subnet of 900 hosts?',
      options: { A: '/23', B: '/22', C: '/21', D: '/24' },
      answer: 'B',
      explain: {
        A: 'A /23 leaves nine host bits: two to the ninth, minus two, is 510. Too few.',
        B: 'Right. Ten host bits: two to the tenth, minus two, is 1,022, enough for 900. 32 − 10 = /22.',
        C: 'A /21 works, with 2,046 hosts, but it isn\'t the smallest that does.',
        D: 'A /24 gives 254 hosts. Far too few.',
      },
      rewatch: 'p1',
    },
    {
      q: 'Can a host use 10.3.15.255/20?',
      options: { A: 'Yes, it\'s a normal host address', B: 'No, it\'s the broadcast address', C: 'No, it\'s the network address', D: 'No, the mask is invalid' },
      answer: 'B',
      explain: {
        A: 'Not here. /20 has blocks of 16 in the third octet, 0 to 15, so 10.3.15.255 is the block\'s last address: its broadcast.',
        B: 'Right. Blocks of 16 in the third octet: 0 to 15. The last address of the block, 10.3.15.255, is the broadcast.',
        C: 'The network address is the block\'s first address, 10.3.0.0.',
        D: '/20 is 255.255.240.0, and 240 is one of the nine mask values.',
      },
      rewatch: 'p5',
    },
    {
      q: 'How many /27s fit in a /22?',
      options: { A: '5', B: '16', C: '32', D: '30' },
      answer: 'C',
      explain: {
        A: 'Five is b, the borrowed bits: 27 − 22. The subnets are two to the b.',
        B: 'That\'s two to the fourth: one bit short. 27 − 22 = 5, and two to the fifth is 32.',
        C: 'Right. b = 27 − 22 = 5, and subnets are two to the b: 32.',
        D: 'Subnet counts have no minus two. That\'s only for hosts.',
      },
      rewatch: 'p6',
    },
    {
      q: 'Which single route summarizes 192.168.40.0/24 through 192.168.47.0/24?',
      options: { A: '192.168.40.0/22', B: '192.168.40.0/21', C: '192.168.32.0/20', D: '192.168.40.0/23' },
      answer: 'B',
      explain: {
        A: 'A /22 covers only four networks, 40 to 43.',
        B: 'Right. Eight networks, 40 to 47, are a block of 8 in the third octet: /21. 40 is a multiple of 8, so it lines up.',
        C: 'A /20 covers sixteen networks, 32 to 47, so it claims eight that aren\'t in the list.',
        D: 'A /23 covers only two networks, 40 and 41.',
      },
      rewatch: 'p9',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'Four questions, one address',
      short: 'Four questions',
      noIntro: true,
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-open' },
      beats: [
        // b0
        {
          say: 'Welcome to the last class of chapter one point seven. This one is different: almost nothing new today, just practice. Dana kept a deck of cards from studying for this exam, one card for every kind of subnetting question. Ten cards. Here\'s one of them.',
          cues: { welcome0: 'welcome', last0: 'last', different0: 'different', practice0: 'practice', deck0: 'deck', kind0: 'kind', ten0: 'ten', here: 'heres' },
        },
        // b1
        {
          say: 'Ten dot twenty dot thirty-seven dot five, slash twenty-one. The card asks four things at once: the network address, the first usable address, the last usable address, and the broadcast address.',
          cues: { ten1: 'ten', twentyone1: 'twentyone', four1: 'four', network1: 'network', first1: 'first', last1: 'last', broadcast1: 'broadcast' },
        },
        // b2
        {
          say: 'On the exam you\'d have about a minute for this, and this is where people panic. Slash twenty-one doesn\'t stop at a dot, so the line between network and host falls in the middle of the third number, thirty-seven. So most people start writing out all thirty-two bits.',
          cues: { minute2: 'minute', panic2: 'panic', dot2: 'dot', line2: 'line', middle2: 'middle', thirtyseven2: 'thirtyseven', thirtytwo2: 'thirtytwo' },
        },
        // b3
        {
          say: 'You won\'t need to. By the end of today you\'ll answer this card in about thirty seconds, with three small numbers. And every card in Dana\'s deck comes down to the same three. Let\'s find out what they are.',
          cues: { wont3: 'wont', answer3: 'answer', thirty3: 'thirty', three3: 'three', every3: 'every', same3: 'same', find3: 'find' },
        },
      ],
    },
    {
      id: 'title',
      title: 'Subnetting Workout',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 1.7 · Part 3',
        title: 'Subnetting Workout',
        sub: 'Ten exam patterns, three numbers: h, b and the block.',
        icons: ['pc', 'switch', 'router', 'server', 'cloud'],
        pill: { text: 'Part 3 of 3', cue: 'three0' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter one point seven, part three: the subnetting workout.',
          cues: { three0: 'three', almost: 'workout' },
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
        current: 2,
        wrapItems: true,
        doneParts: true,
        donePop: 'behind0',
        // round 1: Part 3's two items show at 35% from the first word, so its card isn't empty during the recap
        previewCue: 'here',
        minutesCue: 'slowly1',
        itemCues: ['i1', 'i2'],
        brightenCues: { read0: 0, carved0: 1 },
        // CC4: recall chips in both done parts' cards (Part 2's ticked topics fold into "✓ 6 topics" on desktop)
        recaps: [
          { part: 0, chips: [['read one address', 'single0'], ['network, broadcast', 'broadcast0']] },
          { part: 1, chips: [['carve into subnets', 'subnets0'], ['summarize blocks', 'summaries0'], ['special ranges', 'special0']] },
        ],
        tags: [{ text: '✎ a twin per card', cue: 'lifting1', at: [900, 450], pAt: [270, 300], anchor: 'end', pAnchor: 'middle' }],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map. Parts one and two are behind you. In part one you learned to read a single address: its mask, its network and its broadcast. In part two you carved blocks into subnets, combined them into summaries, and met the special ranges.',
          cues: { here: 'map', behind0: 'behind', read0: 'read', single0: 'single', broadcast0: 'broadcast', carved0: 'carved', subnets0: 'subnets', summaries0: 'summaries', special0: 'special' },
        },
        // b1
        {
          say: 'Today the map has just two items: ten exam patterns, and the three numbers underneath all of them. It\'s a workout, so we\'ll go slowly at first, and you\'ll do some of the lifting.',
          cues: { preview: 'today', i1: 'patterns', i2: 'numbers', slowly1: 'slowly', lifting1: 'lifting' },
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
        rowCues: ['prev1', 'today', 'p', 'quiz1'],
        // CC2: everything before today's video folds into one done row (no laterSummary: nothing follows this block)
        doneSummary: { label: '✓ Parts 1–2 · pages 1–10 + 12 · Labs 20–22', ticks: ['prev1', 'prev2', 'prev3'] },
        pagesDesc: [['about 45 min', 'minutes1'], ['ten patterns p11', 'patterns1'], ['quick reference p13', 'reference1']],
        rowPulse: { eleven1: 'p', thirteen1: 'p', skipped: 'prev1' },
        subCues: { quiz1: 'eighty1' },
      },
      beats: [
        // b0
        {
          say: 'You\'ve done the first two classes, their pages, and Labs twenty, twenty-one and twenty-two. If you skipped a lab, do it before the quiz. This video is today\'s class.',
          cues: { prev1: 'two', prev2: 'pages', prev3: 'labs', today: 'video', skipped: 'skipped' },
        },
        // b1
        {
          say: 'Afterwards, your homework: two pages, about forty-five minutes. Page eleven: today\'s ten patterns, on paper. Page thirteen: the quick reference. Then the chapter quiz, where eighty percent finishes the chapter.',
          cues: { p: 'homework', minutes1: 'minutes', eleven1: 'eleven', patterns1: 'patterns', thirteen1: 'thirteen', reference1: 'reference', quiz1: 'quiz', eighty1: 'eighty' },
        },
      ],
    },
    {
      id: 'toolkit',
      title: 'Three numbers and the kit',
      short: 'The kit',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-kit' },
      beats: [
        // b0
        {
          say: 'Before the first card, let\'s lay out the tools. You already own all three, and you\'ve met their names in parts one and two. The first is h, the host bits: thirty-two minus the prefix.',
          cues: { tools0: 'tools', own0: 'own', names0: 'names', host0: 'host', thirtytwo0: 'thirtytwo' },
        },
        // b1
        {
          say: 'Take the clinic\'s network, one ninety-two dot one sixty-eight dot ten dot zero, slash twenty-four, and suppose we split it into slash twenty-sixes. Thirty-two minus twenty-six is six. So h is six, and h gives you the hosts: two to the sixth, minus two. Sixty-two usable hosts in each subnet.',
          cues: { clinics1: 'clinics', twentyfour1: 'twentyfour', split1: 'split', six1: 'six', h6: 'h#2', hosts1: 'hosts', sixtytwo1: 'sixtytwo' },
        },
        // b2
        {
          say: 'The second is b, the borrowed bits: the new prefix minus the prefix you started with. Twenty-six minus twenty-four is two. So b is two, and b gives you the subnets: two to the b. Two times two, four subnets.',
          cues: { borrowed2: 'borrowed', started2: 'started', two2: 'two', b2: 'b#2', subnets2: 'subnets', four2: 'four' },
        },
        // b3
        {
          say: 'Here\'s the mix-up to watch. h always counts back from thirty-two. b counts from where you started. Swap them, and you\'ll answer a hosts question with a subnet count.',
          cues: { mixup3: 'mixup', thirtytwo3: 'thirtytwo', started3: 'started', swap3: 'swap', count3: 'count' },
        },
        // b4
        {
          say: 'The third is the block size: two fifty-six minus the mask octet that isn\'t two fifty-five or zero. That\'s the interesting octet from part one. Slash twenty-six is two fifty-five, two fifty-five, two fifty-five, one ninety-two. Two fifty-six minus one ninety-two: sixty-four.',
          cues: { block4: 'block', octet4: 'octet', interesting4: 'interesting', slash4: 'slash', m1: 'fiftyfive#2', m2: 'fiftyfive#3', m3: 'fiftyfive#4', ninetytwo4: 'ninetytwo', sixtyfour4: 'sixtyfour' },
        },
        // b5
        {
          say: 'And the block tells you where every subnet starts. Count in sixty-fours: zero, sixty-four, one twenty-eight, one ninety-two. Those would be its four subnets.',
          cues: { starts5: 'starts', sixtyfours5: 'sixtyfours', zero5: 'zero', sixtyfour5: 'sixtyfour', twentyeight5: 'twentyeight', ninetytwo5: 'ninetytwo', four5: 'four' },
        },
        // b6
        {
          say: 'Keep three things handy with them. First, the powers of two. Page two\'s table goes as far as two to the twelfth: four thousand ninety-six. Today you\'ll need one more: two to the thirteenth, eight thousand one ninety-two. Page eleven lists a few beyond that. Each one just doubles the last.',
          cues: { handy6: 'handy', powers6: 'powers', table6: 'table', twelfth6: 'twelfth', more6: 'more', thirteenth6: 'thirteenth', beyond6: 'beyond', doubles6: 'doubles' },
        },
        // b7
        {
          say: 'Second, the nine mask values: zero, one twenty-eight, one ninety-two, two twenty-four, two forty, two forty-eight, two fifty-two, two fifty-four and two fifty-five. The small number over each one is how many ones it has. Third, the boundary rule: every subnet starts on a multiple of its own block size. That\'s the whole kit.',
          cues: { nine7: 'nine', zero7: 'zero', twentyeight7: 'twentyeight', ninetytwo7: 'ninetytwo', twentyfour7: 'twentyfour', forty7: 'forty', fortyeight7: 'fortyeight', fiftytwo7: 'fiftytwo', fiftyfour7: 'fiftyfour', fiftyfive7: 'fiftyfive', ones7: 'ones', boundary7: 'boundary', multiple7: 'multiple', kit7: 'kit' },
        },
        // b8
        {
          say: 'Here\'s how each card goes. I work one example with you, all the way through. Then I show you its twin: a fresh problem with the same shape. If you want to try it yourself, pause the video when I count down. Then we work it together, step by step.',
          cues: { card8: 'card', example8: 'example', twin8: 'twin', fresh8: 'fresh', try8: 'try', pause8: 'pause', together8: 'together' },
        },
      ],
    },
    {
      // visual.title / short = the WorkoutFrame top chip (desktop / phone), plan Set
      id: 'p1',
      title: 'Pattern 1: size for N hosts',
      short: '1 · N hosts',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-card', pattern: 1, title: 'Pattern 1 · size for N hosts', short: 'Pattern 1', pChip: '1 · N hosts', twin: { cue: 'turn6' }, countdown: [{ cue: 'cd7', digits: ['c3', 'c2', 'c1'] }] },
      beats: [
        // b0
        {
          say: 'Card one: how big a subnet do you need for a number of hosts? On the exam the number is often a big one. Five hundred hosts: which prefix?',
          cues: { one0: 'one', hosts0: 'hosts', big0: 'big#2', five0: 'five' },
        },
        // b1
        {
          say: 'Only h matters on this card. We want the smallest h where two to the h, minus two, is at least five hundred. Two to the eighth is two fifty-six; minus two, two fifty-four. Not enough.',
          cues: { only1: 'only', smallest1: 'smallest', least1: 'least', eighth1: 'eighth', fiftyfour1: 'fiftyfour', enough1: 'enough' },
        },
        // b2
        {
          say: 'Two to the ninth is five twelve; minus two, five ten. That\'s enough. So h is nine, and the prefix is thirty-two minus nine: slash twenty-three. As a mask, that\'s two fifty-five, two fifty-five, two fifty-four, zero.',
          cues: { ninth2: 'ninth', ten2: 'ten', enough2: 'enough', nine2: 'nine', twentythree2: 'twentythree', mask2: 'mask', fiftyfour2: 'fiftyfour' },
        },
        // b3
        {
          say: 'Same move for a thousand hosts. Two to the ninth gave five ten: too few. Two to the tenth is one thousand twenty-four; minus two, one thousand twenty-two. So h is ten, and the answer is slash twenty-two.',
          cues: { thousand3: 'thousand', few3: 'few', tenth3: 'tenth', twentytwo3: 'twentytwo', h10: 'ten#2', a22: 'twentytwo#2' },
        },
        // b4 (spoken guess G1, answered in b5)
        {
          say: 'Now the trap on this card. Thirty PCs, plus the router\'s own interface, the gateway. A slash twenty-seven gives thirty usable hosts. Is that enough? Think about it for a second.',
          cues: { trap4: 'trap', thirty4: 'thirty', routers4: 'routers', gateway4: 'gateway', twentyseven4: 'twentyseven', enough4: 'enough' },
          predict: { id: 'g1-router', q: '30 PCs + the router: is a /27 (30 usable) enough?', options: ['Yes, 30 fits', 'No, one short'], answer: 1, reveal: '31 addresses: a /27 is one short, so a /26 (62).' },
        },
        // b5
        {
          say: 'No: it\'s one short. Thirty PCs plus one router is thirty-one addresses, and a slash twenty-seven holds thirty. You need a slash twenty-six, with sixty-two. If you counted the router, that\'s exactly the habit the exam tests: count every device that needs an address, the gateway included.',
          cues: { short5: 'short', thirtyone5: 'thirtyone', twentysix5: 'twentysix', counted5: 'counted', habit5: 'habit', gateway5: 'gateway' },
        },
        // b6
        {
          say: 'Your turn. A warehouse needs three thousand host addresses on one subnet. What\'s the smallest prefix that works?',
          cues: { turn6: 'turn', warehouse6: 'warehouse', thousand6: 'thousand', smallest6: 'smallest' },
        },
        // b7
        {
          say: 'Pause the video now if you want to work it out. Three, two, one.',
          cues: { cd7: 'pause', c3: 'three', c2: 'two', c1: 'one' },
          sfx: [['tick', 'c3'], ['tick', 'c2'], ['tick', 'c1']],
        },
        // b8
        {
          say: 'Two to the eleventh, minus two, is two thousand forty-six: too few. Two to the twelfth, minus two, is four thousand ninety-four: enough. So h is twelve, and thirty-two minus twelve is slash twenty. The mask: two fifty-five, two fifty-five, two forty, zero.',
          cues: { eleventh8: 'eleventh', few8: 'few', twelfth8: 'twelfth', enough8: 'enough', twelve8: 'twelve', twenty8: 'twenty', mask8: 'mask' },
        },
        // b9
        {
          say: 'Climb the powers of two until you\'ve passed the number you need: that\'s the whole method for card one.',
          cues: { climb9: 'climb', passed9: 'passed', one9: 'one' },
        },
      ],
    },
    {
      id: 'p2',
      title: 'Pattern 2: the block in the third octet',
      short: '2 · 3rd octet',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-card', pattern: 2, title: 'Pattern 2 · block in the 3rd octet', short: 'Pattern 2', pChip: '2 · 3rd octet', twin: { cue: 'turn11' }, countdown: [{ cue: 'cd12', digits: ['c3', 'c2', 'c1'] }] },
      beats: [
        // b0
        {
          say: 'Card two is the one from the start of class: ten dot twenty dot thirty-seven dot five, slash twenty-one. Network, first, last and broadcast.',
          cues: { two0: 'two', start0: 'start', network0: 'network' },
        },
        // b1
        {
          say: 'Step one, the mask. Twenty-one is eight plus eight plus five. So the mask starts two fifty-five, two fifty-five, then an octet with five ones, then zero.',
          cues: { mask1: 'mask', eight1: 'eight', e2: 'eight#2', five1: 'five', m1: 'fiftyfive', m2: 'fiftyfive#2', ones1: 'ones', zero1: 'zero' },
        },
        // b2
        {
          say: 'Five ones are one twenty-eight, sixty-four, thirty-two, sixteen and eight. Add them up: two forty-eight. That\'s the octet that isn\'t two fifty-five or zero, so this time the block lives in the third octet.',
          cues: { five2: 'five', twentyeight2: 'twentyeight', sixtyfour2: 'sixtyfour', thirtytwo2: 'thirtytwo', sixteen2: 'sixteen', eight2: 'eight', fortyeight2: 'fortyeight', not: 'isnt', block2: 'block', third2: 'third' },
        },
        // b3
        {
          say: 'Step two, the block size. Two fifty-six minus two forty-eight is eight. Counting in the third octet, networks start at zero, eight, sixteen, twenty-four, thirty-two, forty, and so on.',
          cues: { block3: 'block', eight3: 'eight', third3: 'third', zero3: 'zero', t8: 'eight#2', sixteen3: 'sixteen', twentyfour3: 'twentyfour', thirtytwo3: 'thirtytwo', forty3: 'forty' },
        },
        // b4
        {
          say: 'Step three: which block? The third number is thirty-seven, and thirty-seven sits between thirty-two and forty. So it\'s in the block that starts at thirty-two.',
          cues: { which4: 'which', thirtyseven4: 'thirtyseven', between4: 'between', starts4: 'starts' },
        },
        // b5
        {
          say: 'Now build the answers. The network copies the octets before the block, ten dot twenty. It puts thirty-two in the block octet, and zero after it. Ten dot twenty dot thirty-two dot zero.',
          cues: { build5: 'build', copies5: 'copies', thirtytwo5: 'thirtytwo', zero5: 'zero', net: 'ten#2' },
        },
        // b6
        {
          say: 'The broadcast is one less than the next block. The next block starts at forty, so the third octet is thirty-nine, and the last octet is all ones: two fifty-five. Ten dot twenty dot thirty-nine dot two fifty-five.',
          cues: { broadcast6: 'broadcast', next6: 'next', forty6: 'forty', thirtynine6: 'thirtynine', ones6: 'ones', fiftyfive6: 'fiftyfive', ten6: 'ten' },
        },
        // b7
        {
          say: 'First usable: the network plus one, dot thirty-two dot one. Last usable: the broadcast minus one, dot thirty-nine dot two fifty-four. And h is thirty-two minus twenty-one, eleven. Two to the eleventh, minus two: two thousand and forty-six hosts.',
          cues: { first7: 'first', last7: 'last', fiftyfour7: 'fiftyfour', h7: 'h', eleven7: 'eleven', fortysix7: 'fortysix' },
        },
        // b8
        {
          say: 'Why zero and two fifty-five in the last octet? Because that whole octet is host bits. The network has every host bit off. The broadcast has every host bit on.',
          cues: { why8: 'why', last8: 'last', host8: 'host', off8: 'off', on8: 'on' },
        },
        // b9
        {
          say: 'One more, quickly, because speed is the point. One seventy-two dot thirty dot two hundred dot nine, slash nineteen. Nineteen is eight, eight and three, and three ones make two twenty-four.',
          cues: { quickly9: 'quickly', hundred9: 'hundred', n19: 'nineteen#2', twentyfour9: 'twentyfour' },
        },
        // b10
        {
          say: 'Block thirty-two. Two hundred sits between one ninety-two and two twenty-four. Network: one seventy-two dot thirty dot one ninety-two dot zero. Broadcast: one less than two twenty-four, so one seventy-two dot thirty dot two twenty-three dot two fifty-five.',
          cues: { block10: 'block', hundred10: 'hundred', ninetytwo10: 'ninetytwo', network10: 'network', broadcast10: 'broadcast', less10: 'less', twentythree10: 'twentythree', fiftyfive10: 'fiftyfive' },
        },
        // b11
        {
          say: 'Your turn. Ten dot sixty dot ninety-three dot fourteen, slash twenty-two. Find the network and the broadcast.',
          cues: { turn11: 'turn', ten11: 'ten', network11: 'network' },
        },
        // b12
        {
          say: 'Pause the video now if you want to work it out. Three, two, one.',
          cues: { cd12: 'pause', c3: 'three', c2: 'two', c1: 'one' },
          sfx: [['tick', 'c3'], ['tick', 'c2'], ['tick', 'c1']],
        },
        // b13
        {
          say: 'Twenty-two is eight, eight and six, and six ones make two fifty-two. Two fifty-six minus two fifty-two: the block is four, in the third octet. The quick way to find the block: four goes into ninety-three twenty-three times, and twenty-three fours is ninety-two. So ninety-three sits between ninety-two and ninety-six.',
          cues: { twentytwo13: 'twentytwo', fiftytwo13: 'fiftytwo', four13: 'four', third13: 'third', quick13: 'quick', goes13: 'goes', fours13: 'fours', ninetythree13: 'ninetythree#2', ninetytwo13: 'ninetytwo#2' },
        },
        // b14
        {
          say: 'Network: ten dot sixty dot ninety-two dot zero. Broadcast: one less than ninety-six, so ten dot sixty dot ninety-five dot two fifty-five. If you found ninety-two by dividing or by counting in fours, you\'ve got this card.',
          cues: { network14: 'network', broadcast14: 'broadcast', less14: 'less', ninetyfive14: 'ninetyfive', fiftyfive14: 'fiftyfive', counting14: 'counting', card14: 'card' },
        },
      ],
    },
    {
      id: 'p3',
      title: 'Pattern 3: the second octet, or no block',
      short: '3 · 2nd octet',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-card', pattern: 3, title: 'Pattern 3 · 2nd octet, or none', short: 'Pattern 3', pChip: '3 · 2nd octet', twin: { cue: 'turn7' }, countdown: [{ cue: 'cd8', digits: ['c3', 'c2', 'c1'] }] },
      beats: [
        // b0
        {
          say: 'Card three moves the block one octet to the left. Ten dot one hundred dot five dot one, slash twelve.',
          cues: { three0: 'three', left0: 'left', ten0: 'ten' },
        },
        // b1
        {
          say: 'Twelve is eight plus four. So the mask is two fifty-five, then four ones, two forty, then zero and zero. The interesting octet is now the second one. The block: two fifty-six minus two forty, sixteen.',
          cues: { twelve1: 'twelve', ff1: 'fiftyfive', four1: 'four#2', forty1: 'forty', zero1: 'zero', second1: 'second', sixteen1: 'sixteen' },
        },
        // b2
        {
          say: 'Count in sixteens in the second octet: zero, sixteen, thirty-two, forty-eight. Then sixty-four, eighty, ninety-six, one twelve. One hundred sits between ninety-six and one twelve, so the block starts at ninety-six.',
          cues: { sixteens2: 'sixteens', zero2: 'zero', sixteen2: 'sixteen', thirtytwo2: 'thirtytwo', fortyeight2: 'fortyeight', sixtyfour2: 'sixtyfour', eighty2: 'eighty', ninetysix2: 'ninetysix', twelve2: 'twelve', hundred2: 'hundred', starts2: 'starts' },
        },
        // b3
        {
          say: 'Network: ten dot ninety-six dot zero dot zero. Every octet after the block octet is zero. The broadcast: one twelve minus one is one eleven, then two fifty-fives. Ten dot one eleven dot two fifty-five dot two fifty-five.',
          cues: { network3: 'network', after3: 'after', broadcast3: 'broadcast', eleven3: 'eleven', fiftyfives3: 'fiftyfives', bc: 'ten#2' },
        },
        // b4
        {
          say: 'This explains a range you met in part two. The private block one seventy-two dot sixteen, slash twelve, has the same block of sixteen in the second octet. It starts at sixteen and ends at sixteen plus sixteen minus one: thirty-one. That\'s why the private range runs from one seventy-two dot sixteen to one seventy-two dot thirty-one.',
          cues: { explains4: 'explains', range4: 'range', private4: 'private', same4: 'same', starts4: 'starts', minus4: 'minus', thirtyone4: 'thirtyone', runs4: 'runs' },
        },
        // b5
        {
          say: 'Carrier-grade NAT\'s range, the space internet providers use for customers behind their own NAT, is one hundred dot sixty-four, slash ten. Ten is eight plus two, so the mask\'s second octet is one ninety-two, and two fifty-six minus one ninety-two is sixty-four. So it runs up to one hundred dot one twenty-seven.',
          cues: { carriergrade5: 'carriergrade', providers5: 'providers', own5: 'own', sixtyfour5: 'sixtyfour', ten5: 'ten', plus5: 'plus', second5: 'second', ninetytwo5: 'ninetytwo', b64: 'sixtyfour#2', twentyseven5: 'twentyseven' },
        },
        // b6
        {
          say: 'And when every mask octet is two fifty-five or zero, there\'s no block to find at all. One seventy-two dot twenty dot nine dot nine, slash sixteen. Keep the two fifty-five octets, one seventy-two dot twenty. Then zeros for the network, and two fifty-fives for the broadcast. The same works for slash eight and slash twenty-four.',
          cues: { every6: 'every', block6: 'block', nine6: 'nine', keep6: 'keep', zeros6: 'zeros', broadcast6: 'broadcast', eight6: 'eight' },
        },
        // b7
        {
          say: 'Your turn. Ten dot seventy-seven dot two hundred dot three, slash eleven. Network and broadcast?',
          cues: { turn7: 'turn', ten7: 'ten', network7: 'network' },
        },
        // b8
        {
          say: 'Pause the video now if you want to work it out. Three, two, one.',
          cues: { cd8: 'pause', c3: 'three', c2: 'two', c1: 'one' },
          sfx: [['tick', 'c3'], ['tick', 'c2'], ['tick', 'c1']],
        },
        // b9
        {
          say: 'Eleven is eight plus three: two fifty-five, two twenty-four, zero, zero. Block thirty-two, in the second octet: zero, thirty-two, sixty-four, ninety-six. Seventy-seven sits between sixty-four and ninety-six.',
          cues: { eleven9: 'eleven', twentyfour9: 'twentyfour', block9: 'block', t0: 'zero#3', t32: 'thirtytwo#2', sixtyfour9: 'sixtyfour', ninetysix9: 'ninetysix', seventyseven9: 'seventyseven' },
        },
        // b10
        {
          say: 'Network: ten dot sixty-four dot zero dot zero. Broadcast: ten dot ninety-five dot two fifty-five dot two fifty-five. And notice: the two hundred didn\'t matter at all. Once the block is in the second octet, everything after it is host bits.',
          cues: { network10: 'network', broadcast10: 'broadcast', ninetyfive10: 'ninetyfive', fiftyfive10: 'fiftyfive', notice10: 'notice', hundred10: 'hundred', matter10: 'matter', second10: 'second', host10: 'host' },
        },
      ],
    },
    {
      id: 'p4',
      title: 'Pattern 4: a dotted mask',
      short: '4 · dotted mask',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-card', pattern: 4, title: 'Pattern 4 · a dotted mask', short: 'Pattern 4', pChip: '4 · dotted mask', twin: { cue: 'turn5' }, countdown: [{ cue: 'cd6', digits: ['c3', 'c2', 'c1'] }], nums: { block: [{ cue: 'block2', value: '= 8' }, { cue: 'sixtyfour7', value: '= 64' }] } },
      beats: [
        // b0
        {
          say: 'Card four gives you the mask in dotted form, the way a real device shows it. Ten dot one dot seventy-seven dot nine, mask two fifty-five, two fifty-five, two forty-eight, zero.',
          cues: { four0: 'four', dotted0: 'dotted', device0: 'device', ten0: 'ten', mask2: 'mask#2', fortyeight0: 'fortyeight', zero0: 'zero' },
        },
        // b1
        {
          say: 'Turn it into a prefix by counting the ones. Two fifty-five is eight ones. Two forty-eight is five: it\'s one of the nine mask values, the one with five ones. So eight, plus eight, plus five, plus zero: slash twenty-one.',
          cues: { prefix1: 'prefix', counting1: 'counting', eight1: 'eight', five1: 'five', nine1: 'nine', plus1: 'plus', twentyone1: 'twentyone' },
        },
        // b2
        {
          say: 'From there, it\'s card two again. Block eight in the third octet. Seventy-seven sits between seventy-two and eighty. Network: ten dot one dot seventy-two dot zero. Broadcast: ten dot one dot seventy-nine dot two fifty-five.',
          cues: { again2: 'again', block2: 'block', seventyseven2: 'seventyseven', seventytwo2: 'seventytwo', network2: 'network', broadcast2: 'broadcast', seventynine2: 'seventynine', fiftyfive2: 'fiftyfive' },
        },
        // b3
        {
          say: 'This card has a second trick. Is two fifty-five, two fifty-five, two fifty-five, two fifty a valid mask? Write two fifty in binary: five ones, then a zero, a one, and a zero. There\'s a gap in the middle of the ones.',
          cues: { trick3: 'trick', valid3: 'valid', binary3: 'binary', ones3: 'ones', z1: 'zero', o1: 'one', z2: 'zero#2', middle3: 'middle' },
        },
        // b4
        {
          say: 'A mask is all ones, then all zeros, with no gaps. So two fifty can\'t be a mask octet, and that\'s why there are only nine values. Two fifty-five, two fifty-five, zero, two fifty-five fails too: ones after zeros. If an octet isn\'t one of the nine, or ones come back after a zero, the mask is invalid.',
          cues: { ones4: 'ones', zeros4: 'zeros', gaps4: 'gaps', cant4: 'cant', nine4: 'nine', zero4: 'zero', after4: 'after', isnt4: 'isnt', back4: 'back', invalid4: 'invalid' },
        },
        // b5
        {
          say: 'Your turn, two questions. A host is one seventy-two dot sixteen dot one fifty dot twenty, with mask two fifty-five, two fifty-five, one ninety-two, zero. What\'s the prefix, and what\'s the network? And a bonus: is two fifty-five, two fifty-five, two fifty-five, two thirty-six a real mask?',
          cues: { turn5: 'turn', host5: 'host', mask5: 'mask', prefix5: 'prefix', bonus5: 'bonus', thirtysix5: 'thirtysix' },
        },
        // b6
        {
          say: 'Same steps as the worked one. Pause now if you like. Three, two, one.',
          cues: { cd6: 'same', c3: 'three', c2: 'two', c1: 'one#2' },
          sfx: [['tick', 'c3'], ['tick', 'c2'], ['tick', 'c1']],
        },
        // b7
        {
          say: 'One ninety-two is two ones, so eight, eight, two, zero: slash eighteen. The block is sixty-four, in the third octet: zero, sixty-four, one twenty-eight, one ninety-two. One fifty sits in the block that starts at one twenty-eight. Network: one seventy-two dot sixteen dot one twenty-eight dot zero.',
          cues: { two7: 'two', eighteen7: 'eighteen', sixtyfour7: 'sixtyfour', t0: 'zero#2', t64: 'sixtyfour#2', twentyeight7: 'twentyeight', t192: 'ninetytwo#2', fifty7: 'fifty', starts7: 'starts', network7: 'network' },
        },
        // b8
        {
          say: 'And two thirty-six? It\'s not one of the nine. In binary it\'s three ones, a zero, two ones, then two zeros: a zero inside the ones. Not a mask. Checking it against the list of nine is the fastest way to spot it.',
          cues: { thirtysix8: 'thirtysix', nine8: 'nine', binary8: 'binary', three8: 'three', zero8: 'zero', ones2: 'two#2', zeros8: 'zeros', inside8: 'inside', mask8: 'mask', fastest8: 'fastest' },
        },
      ],
    },
    {
      id: 'p5',
      title: 'Pattern 5: is it usable?',
      short: '5 · usable?',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-card', pattern: 5, title: 'Pattern 5 · is it usable?', short: 'Pattern 5', pChip: '5 · usable?', twin: { cue: 'turn5' }, countdown: [{ cue: 'cd6', digits: ['c3', 'c2', 'c1'] }], nums: { h: [{ cue: 'four1', state: 'off' }, { cue: 'thirtytwo7', state: 'off' }], b: [{ cue: 'four1', state: 'off' }, { cue: 'thirtytwo7', state: 'off' }], block: [{ cue: 'four1', value: '= 4' }, { cue: 'thirtytwo7', value: '= 32' }] }, pill: { text: 'halfway', cue: 'halfway8' } },
      beats: [
        // b0
        {
          say: 'Card five: a host is given ten dot five dot eleven dot two fifty-five, slash twenty-two. Can it use that address?',
          cues: { five0: 'five', host0: 'host', twentytwo0: 'twentytwo', use0: 'use' },
        },
        // b1
        {
          say: 'Don\'t judge it by the last number. Work it out. Slash twenty-two is two fifty-two in the third octet, so the block is four. Eight, nine, ten and eleven make one block.',
          cues: { judge1: 'judge', work1: 'work', fiftytwo1: 'fiftytwo', four1: 'four', eight1: 'eight', nine1: 'nine', ten1: 'ten', eleven1: 'eleven' },
        },
        // b2
        {
          say: 'Network: ten dot five dot eight dot zero. The next block starts at twelve, so the broadcast is ten dot five dot eleven dot two fifty-five. That\'s this exact address. It\'s the broadcast, so no host can use it.',
          cues: { network2: 'network', eight2: 'eight', zero2: 'zero', twelve2: 'twelve', broadcast2: 'broadcast', exact2: 'exact', use2: 'use' },
        },
        // b3
        {
          say: 'Now change one digit: ten dot five dot ten dot two fifty-five. It still ends in two fifty-five. But this block\'s broadcast is eleven dot two fifty-five, so ten dot two fifty-five is an ordinary, usable host.',
          cues: { change3: 'change', swap: 'ten#2', ends3: 'ends', broadcast3: 'broadcast', eleven3: 'eleven', ordinary3: 'ordinary', usable3: 'usable' },
        },
        // b4
        {
          say: 'That\'s the trap. In any subnet bigger than a slash twenty-four, meaning a shorter prefix like this slash twenty-two, an address ending in dot zero or dot two fifty-five can be a normal host. Only the very first and the very last address of the whole block are reserved.',
          cues: { trap4: 'trap', bigger4: 'bigger', shorter4: 'shorter', zero4: 'zero', fiftyfive4: 'fiftyfive', normal4: 'normal', first4: 'first', last4: 'last' },
        },
        // b5
        {
          say: 'Your turn. Both of these are slash nineteen: ten dot nine dot sixty-four dot zero, and ten dot nine dot ninety-five dot zero. Which one can a host use?',
          cues: { turn5: 'turn', nineteen5: 'nineteen', sixtyfour5: 'sixtyfour', ninetyfive5: 'ninetyfive', which5: 'which' },
        },
        // b6
        {
          say: 'Pencil ready? Pause now. Three, two, one.',
          cues: { cd6: 'pencil', c3: 'three', c2: 'two', c1: 'one' },
          sfx: [['tick', 'c3'], ['tick', 'c2'], ['tick', 'c1']],
        },
        // b7
        {
          say: 'Slash nineteen is two twenty-four in the third octet: block thirty-two. Both sit in the block from sixty-four to ninety-five. So ten dot nine dot sixty-four dot zero is the very first address: the network. Not usable.',
          cues: { twentyfour7: 'twentyfour', thirtytwo7: 'thirtytwo', both7: 'both', ninetyfive7: 'ninetyfive', first7: 'first', usable7: 'usable' },
        },
        // b8
        {
          say: 'And ten dot nine dot ninety-five dot zero only looks like a network address. The broadcast is ninety-five dot two fifty-five, so ninety-five dot zero is a normal host. If you found the block first, well done. Five cards down, five to go: we\'re halfway. If one felt fast, that\'s normal: replay it before you go on.',
          cues: { looks8: 'looks', broadcast8: 'broadcast', normal8: 'normal', found8: 'found', cards8: 'cards', halfway8: 'halfway', replay8: 'replay' },
        },
      ],
    },
    {
      id: 'p6',
      title: 'Pattern 6: counting subnets',
      short: '6 · count subnets',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-card', pattern: 6, title: 'Pattern 6 · counting subnets', short: 'Pattern 6', pChip: '6 · count subnets', twin: { cue: 'turn7' }, countdown: [{ cue: 'cd8', digits: ['c3', 'c2', 'c1'] }], nums: { h: [{ cue: 'h2', state: 'lit' }, { cue: 'twelve2', value: '= 12' }, { cue: 'around4', state: 'q' }, { cue: 'one4', value: '= 9' }, { cue: 'count5', state: 'empty' }, { cue: 'thirteen9', value: '= 13' }], b: [{ cue: 'b1', state: 'lit' }, { cue: 'four1', value: '= 4' }, { cue: 'around4', state: 'q' }, { cue: 'seven4', value: '= 7' }, { cue: 'count5', state: 'q' }, { cue: 'four5', value: '= 4' }, { cue: 'b9', state: 'lit' }, { cue: 'three9', value: '= 3' }], block: [{ cue: 'block3', value: '= 16' }, { cue: 'around4', state: 'off' }, { cue: 'count5', state: 'empty' }, { cue: 'block10', value: '= 32' }] } },
      beats: [
        // b0
        {
          say: 'Card six counts subnets, and the twist is where you start. One seventy-two dot sixteen dot zero dot zero, slash sixteen, split into slash twenties. How many subnets, and how many hosts in each?',
          cues: { six0: 'six', twist0: 'twist', start0: 'start', split0: 'split', hosts0: 'hosts' },
        },
        // b1
        {
          say: 'This is where b earns its place. b is the new prefix minus the old one: twenty minus sixteen, four. Two to the fourth: sixteen subnets.',
          cues: { b1: 'b', minus1: 'minus', four1: 'four', fourth1: 'fourth', subnets1: 'subnets' },
        },
        // b2
        {
          say: 'And h is thirty-two minus twenty: twelve. Two to the twelfth, minus two: four thousand ninety-four hosts in each. Not four thousand ninety-six: the minus two is the network and broadcast addresses.',
          cues: { h2: 'h', twelve2: 'twelve', ninetyfour2: 'ninetyfour', not2: 'not', network2: 'network' },
        },
        // b3
        {
          say: 'Can you list them? The block is sixteen in the third octet, so they start at dot zero, dot sixteen, dot thirty-two, dot forty-eight, and on up. The third one is one seventy-two dot sixteen dot thirty-two dot zero, slash twenty. The last one starts at dot two forty.',
          cues: { list3: 'list', block3: 'block', zero3: 'zero', s16: 'sixteen#2', thirtytwo3: 'thirtytwo', fortyeight3: 'fortyeight', up3: 'up', third: 'third#2', twenty3: 'twenty', last3: 'last' },
        },
        // b4
        {
          say: 'Turn it around. From the same slash sixteen, you need subnets of at least five hundred hosts. Card one says that\'s a slash twenty-three. So b is twenty-three minus sixteen: seven. Two to the seventh: one hundred twenty-eight subnets.',
          cues: { around4: 'around', same4: 'same', hundred4: 'hundred', one4: 'one', twentythree4: 'twentythree', seven4: 'seven', seventh4: 'seventh', twentyeight4: 'twentyeight' },
        },
        // b5
        {
          say: 'One more count you\'ll see: how many slash twenty-sixes fit in a slash twenty-two? Don\'t list them. b is twenty-six minus twenty-two, four. So, sixteen.',
          cues: { count5: 'count', twentysixes5: 'twentysixes', twentytwo5: 'twentytwo', list5: 'list', four5: 'four', sixteen5: 'sixteen' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam, subnets are two to the b, with no minus two. Some older books subtract two, because old rules and early routers avoided the first and last subnets. Modern equipment uses them all, and so does the exam.' },
        // b7
        {
          say: 'Your turn. One seventy-two dot twenty dot zero dot zero, slash sixteen, split into slash nineteens. How many subnets, how many hosts in each, and where does the fifth subnet start?',
          cues: { turn7: 'turn', split7: 'split', hosts7: 'hosts', fifth7: 'fifth' },
        },
        // b8
        {
          say: 'Now you do the lifting. Three, two, one.',
          cues: { cd8: 'now', c3: 'three', c2: 'two', c1: 'one' },
          sfx: [['tick', 'c3'], ['tick', 'c2'], ['tick', 'c1']],
        },
        // b9
        {
          say: 'b is nineteen minus sixteen: three, so eight subnets. h is thirty-two minus nineteen: thirteen. Two to the thirteenth is eight thousand one ninety-two; minus two, eight thousand one hundred ninety hosts each.',
          cues: { b9: 'b', three9: 'three', eight9: 'eight', thirteen9: 'thirteen', thirteenth9: 'thirteenth', ninety9: 'ninety' },
        },
        // b10
        {
          say: 'The block is thirty-two in the third octet: zero, thirty-two, sixty-four, ninety-six, and the fifth one starts at one twenty-eight. That\'s one seventy-two dot twenty dot one twenty-eight dot zero, on a slash nineteen. Dot zero is counted as the first subnet: that\'s the habit the exam expects.',
          cues: { block10: 'block', zero10: 'zero', s32: 'thirtytwo#2', sixtyfour10: 'sixtyfour', ninetysix10: 'ninetysix', fifth10: 'fifth', seventytwo10: 'seventytwo', nineteen10: 'nineteen', counted10: 'counted', habit10: 'habit' },
        },
      ],
    },
    {
      id: 'p7',
      title: 'Pattern 7: subnets and hosts together',
      short: '7 · both',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-card', pattern: 7, title: 'Pattern 7 · subnets and hosts', short: 'Pattern 7', pChip: '7 · both', twin: { cue: 'turn6' }, countdown: [{ cue: 'cd7', digits: ['c3', 'c2', 'c1'] }], nums: { h: [{ cue: 'five2', value: '= 5' }, { cue: 'change3', state: 'q' }, { cue: 'six4', value: 'need 6' }, { cue: 'twentyseven9', value: '= 5 → /27' }], b: [{ cue: 'three1', value: '= 3' }, { cue: 'four4', value: 'need 3' }, { cue: 'four8', value: '= 4' }], block: [{ cue: 'turn6', state: 'off' }] } },
      beats: [
        // b0
        {
          say: 'Card seven asks for both at once. From one ninety-two dot one sixty-eight dot one dot zero, slash twenty-four, you need six subnets, all the same size, each with at least twenty-five hosts.',
          cues: { seven0: 'seven', both0: 'both', ninetytwo0: 'ninetytwo', twentyfour0: 'twentyfour', six0: 'six', twentyfive0: 'twentyfive', same0: 'same' },
        },
        // b1
        {
          say: 'Start with the subnets. Find the smallest b, so that two to the b is at least six. Two to the second is four: too few. Two to the third is eight. So b is three, and the prefix is twenty-four plus three: slash twenty-seven.',
          cues: { subnets1: 'subnets', smallest1: 'smallest', least1: 'least', second1: 'second', few1: 'few', third1: 'third', three1: 'three', twentyseven1: 'twentyseven' },
        },
        // b2
        {
          say: 'Now check the hosts. A slash twenty-seven leaves five host bits: two to the fifth, minus two, thirty. Thirty is at least twenty-five, so it works, with two subnets to spare.',
          cues: { hosts2: 'hosts', five2: 'five', thirty2: 'thirty', works2: 'works', spare2: 'spare' },
        },
        // b3 (spoken guess G2, answered in b4)
        {
          say: 'Now change one number: six subnets of at least forty hosts. Will that still fit in the same slash twenty-four? Take a guess.',
          cues: { change3: 'change', forty3: 'forty', fit3: 'fit', guess3: 'guess' },
          predict: { id: 'g2-fit', q: '6 equal subnets of ≥ 40 hosts from one /24?', options: ['Fits as /26s', 'Won\'t fit'], answer: 1, reveal: '40 hosts needs a /26, and a /24 holds only four /26s.' },
        },
        // b4
        {
          say: 'It won\'t. Forty hosts need six host bits, a slash twenty-six. But a slash twenty-four holds only four slash twenty-sixes, and you need six. Good if you checked both sides: the subnet count and the host count pull against each other, so always test both.',
          cues: { wont4: 'wont', six4: 'six', twentysix4: 'twentysix', four4: 'four', good4: 'good', subnet4: 'subnet', hostc: 'host#2', pull4: 'pull', test4: 'test' },
        },
        // b5
        {
          say: 'The fix: start from a bigger block. A slash twenty-three holds eight slash twenty-sixes, so six fit. Or use VLSM, different sizes from one block, if they don\'t all need forty.',
          cues: { bigger5: 'bigger', eight5: 'eight', vlsm5: 'vlsm' },
        },
        // b6
        {
          say: 'Your turn. From one ninety-two dot one sixty-eight dot eight dot zero, slash twenty-four, you need ten equal subnets, each with at least twenty hosts. Can it be done?',
          cues: { turn6: 'turn', eight6: 'eight', ten6: 'ten', twenty6: 'twenty', done6: 'done' },
        },
        // b7
        {
          say: 'Pause now. Three, two, one.',
          cues: { cd7: 'pause', c3: 'three', c2: 'two', c1: 'one' },
          sfx: [['tick', 'c3'], ['tick', 'c2'], ['tick', 'c1']],
        },
        // b8
        {
          say: 'Ten subnets need four borrowed bits, because two to the third is only eight. That makes slash twenty-eights, and a slash twenty-eight has only fourteen hosts. Not enough.',
          cues: { ten8: 'ten', four8: 'four', eight8: 'eight', twentyeights8: 'twentyeights', fourteen8: 'fourteen' },
        },
        // b9
        {
          say: 'Try the other side. Twenty hosts need a slash twenty-seven, and one slash twenty-four holds only eight of those. Not enough either. Neither side works, so no: not from one slash twenty-four. If you tested both directions, that\'s exactly the method.',
          cues: { other9: 'other', twentyseven9: 'twentyseven', eight9: 'eight', neither9: 'neither', no9: 'no', tested9: 'tested' },
        },
      ],
    },
    {
      id: 'p8',
      title: 'Pattern 8: start from the class',
      short: '8 · class',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-card', pattern: 8, title: 'Pattern 8 · start from the class', short: 'Pattern 8', pChip: '8 · class', twin: { cue: 'turn3' }, countdown: [{ cue: 'cd4', digits: ['c3', 'c2', 'c1'] }] },
      beats: [
        // b0
        {
          say: 'Card eight starts from a class. A class B network is subnetted with the mask two fifty-five, two fifty-five, two fifty-five, zero. How many subnets?',
          cues: { eight0: 'eight', b0: 'b', mask0: 'mask', subnets0: 'subnets' },
        },
        // b1
        {
          say: 'The class only gives you where to start. Class A defaults to slash eight, class B to slash sixteen, and class C to slash twenty-four. This is class B, so we start at sixteen. The mask in use is slash twenty-four. So b is twenty-four minus sixteen: eight. Two to the eighth: two hundred fifty-six subnets, each with two fifty-four hosts.',
          cues: { start1: 'start', defaults1: 'defaults', sixteen1: 'sixteen', c24: 'twentyfour', at16: 'sixteen#2', twentyfour1: 'twentyfour#2', eight1: 'eight#2', eighth1: 'eighth', fiftyfour1: 'fiftyfour' },
        },
        // b2
        {
          say: 'That\'s all the class is for: where you start counting. From there, it\'s card six again.',
          cues: { all2: 'all', counting2: 'counting', six2: 'six' },
        },
        // b3
        {
          say: 'Your turn. Take the network ten dot zero dot zero dot zero. It\'s subnetted with the mask two fifty-five, two fifty-five, two forty, zero. How many subnets, and how many hosts in each?',
          cues: { turn3: 'turn', ten3: 'ten', mask3: 'mask', subnets3: 'subnets' },
        },
        // b4
        {
          say: 'Pause now. Three, two, one.',
          cues: { cd4: 'pause', c3: 'three', c2: 'two', c1: 'one' },
          sfx: [['tick', 'c3'], ['tick', 'c2'], ['tick', 'c1']],
        },
        // b5
        {
          say: 'Ten is below one twenty-eight, so it\'s class A, and the default is slash eight. Two forty in the third octet makes the mask slash twenty. So b is twenty minus eight: twelve. Four thousand ninety-six subnets.',
          cues: { below5: 'below', class5: 'class', eight5: 'eight', twenty5: 'twenty', twelve5: 'twelve', ninetysix5: 'ninetysix' },
        },
        // b6
        {
          say: 'And h is thirty-two minus twenty: also twelve. Four thousand ninety-four hosts each. Same twelve, two answers: subnets have no minus two, hosts do. If you caught that difference, you\'ve got cards six and eight.',
          cues: { h6: 'h', twelve6: 'twelve', ninetyfour6: 'ninetyfour', same6: 'same', subnets6: 'subnets', caught6: 'caught' },
        },
      ],
    },
    {
      id: 'p9',
      title: 'Pattern 9: summarizing',
      short: '9 · summary',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-card', pattern: 9, title: 'Pattern 9 · summarizing', short: 'Pattern 9', pChip: '9 · summary', twin: { cue: 'turn5' }, countdown: [{ cue: 'cd6', digits: ['c3', 'c2', 'c1'] }] },
      beats: [
        // b0
        {
          say: 'Card nine goes the other way: combining networks. You built this one in Lab twenty-two. North had four networks, ten dot one dot zero through ten dot one dot three, each a slash twenty-four. HQ reached all four with one slash twenty-two.',
          cues: { nine0: 'nine', combining0: 'combining', lab0: 'lab', four0: 'four', three0: 'three', twentyfour0: 'twentyfour', hq0: 'hq', sum: 'twentytwo#2' },
        },
        // b1
        {
          say: 'Here\'s the shortcut. For N networks in a row, all slash twenty-fours, the summary gives back one of its bits each time N doubles. Two networks: slash twenty-three. Four: slash twenty-two. Eight: slash twenty-one. Sixteen: slash twenty. So on this card, b counts bits given back, not borrowed.',
          cues: { shortcut1: 'shortcut', row1: 'row', summary1: 'summary', bits1: 'bits', two1: 'two', four1: 'four', eight1: 'eight', sixteen1: 'sixteen', given1: 'given' },
        },
        // b2
        {
          say: 'And two conditions. N must be a power of two: two, four, eight or sixteen networks, never six. And the first network\'s third octet must be a multiple of N. North\'s four start at zero, a multiple of four. That\'s why the slash twenty-two works.',
          cues: { conditions2: 'conditions', power2: 'power', never2: 'never', multiple2: 'multiple', zero2: 'zero', works2: 'works' },
        },
        // b3
        {
          say: 'Try it: one ninety-two dot one sixty-eight dot sixteen through dot twenty-three. Count them: that\'s eight networks. Sixteen is a multiple of eight, so the summary is slash twenty-one: one ninety-two dot one sixty-eight dot sixteen dot zero.',
          cues: { try3: 'try', sixteen3: 'sixteen', twentythree3: 'twentythree', count3: 'count', eight3: 'eight', multiple3: 'multiple', twentyone3: 'twentyone', ans: 'ninetytwo#2' },
        },
        // b4
        {
          say: 'Now ten dot one dot one through ten dot one dot four: four networks again. But they start at one, and one isn\'t a multiple of four. Ten dot one dot zero, slash twenty-two, would cover zero to three. It misses four, and it claims zero, which isn\'t there. You\'d need three routes: one alone, two and three together, and four alone.',
          cues: { now4: 'now', four4: 'four', start4: 'start', isnt4: 'isnt', zero4: 'zero', cover4: 'cover', misses4: 'misses', claims4: 'claims', routes: 'three#2', alone4: 'alone', together4: 'together', alone4k2: 'alone#2' },
        },
        // b5
        {
          say: 'Your turn. Ten dot forty dot twelve dot zero through ten dot forty dot nineteen dot zero, all slash twenty-fours. Can one route summarize them exactly? And if not, what\'s the fewest routes?',
          cues: { turn5: 'turn', twelve5: 'twelve', nineteen5: 'nineteen', exactly5: 'exactly' },
        },
        // b6
        {
          say: 'Pause now. Three, two, one.',
          cues: { cd6: 'pause', c3: 'three', c2: 'two', c1: 'one' },
          sfx: [['tick', 'c3'], ['tick', 'c2'], ['tick', 'c1']],
        },
        // b7
        {
          say: 'That\'s eight networks, so you\'d want a slash twenty-one, and a slash twenty-one has to start on a multiple of eight. Twelve isn\'t one. Look where the boundaries fall: eight and sixteen. The group crosses the line at sixteen.',
          cues: { eight7: 'eight', twentyone7: 'twentyone', multiple7: 'multiple', twelve7: 'twelve', boundaries7: 'boundaries', crosses7: 'crosses' },
        },
        // b8
        {
          say: 'So split it at sixteen. Twelve to fifteen is four networks starting at twelve, a multiple of four: ten dot forty dot twelve dot zero, slash twenty-two. Sixteen to nineteen is another four: ten dot forty dot sixteen dot zero, slash twenty-two. Two routes.',
          cues: { split8: 'split', fifteen8: 'fifteen', multiple8: 'multiple', twentytwo8: 'twentytwo', nineteen8: 'nineteen', r2: 'twentytwo#2', two8: 'two' },
        },
        // b9
        {
          say: 'A single route that crosses sixteen needs a block of thirty-two, so it starts at zero: ten dot forty dot zero dot zero, slash nineteen. That\'s networks zero to thirty-one, so it would claim twenty-four that don\'t exist. If you split at the boundary, nice work. That\'s why the chapter says to number your networks on boundaries from the start.',
          cues: { single9: 'single', crosses9: 'crosses', thirtytwo9: 'thirtytwo', forty9: 'forty', nineteen9: 'nineteen', thirtyone9: 'thirtyone', claim9: 'claim', exist9: 'exist', split9: 'split', nice9: 'nice', chapter9: 'chapter', boundaries9: 'boundaries', start9: 'start' },
        },
      ],
    },
    {
      id: 'p10',
      title: 'Pattern 10: the leftover space',
      short: '10 · leftover',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-card', pattern: 10, title: 'Pattern 10 · the leftover space', short: 'Pattern 10', pChip: '10 · leftover', twin: { cue: 'turn5' }, countdown: [{ cue: 'cd6', digits: ['c3', 'c2', 'c1'], low: true }] },
      beats: [
        // b0
        {
          say: 'Last card, and you placed this one in part two and in Lab twenty-one: the new building. After the VLSM plan, one seventy-two dot sixteen dot forty still has free space: dot two twenty-eight to dot two fifty-five. The imaging room needs twelve devices. Now do it at exam speed.',
          cues: { last0: 'last', placed0: 'placed', lab0: 'lab', building0: 'building', vlsm0: 'vlsm', free0: 'free', twentyeight0: 'twentyeight', fiftyfive0: 'fiftyfive', twelve0: 'twelve', speed0: 'speed' },
        },
        // b1
        {
          say: 'Twelve devices, plus the router, is thirteen. So h is four: fourteen usable, a slash twenty-eight. Block size: sixteen.',
          cues: { thirteen1: 'thirteen', h1: 'h', four1: 'four', fourteen1: 'fourteen', twentyeight1: 'twentyeight', sixteen1: 'sixteen' },
        },
        // b2 (spoken guess G3, answered in b3)
        {
          say: 'The free space starts at dot two twenty-eight. Can the new subnet start right there? You know the rule.',
          cues: { free2: 'free', twentyeight2: 'twentyeight', rule2: 'rule' },
          predict: { id: 'g3-228', q: 'Can the /28 start at .228?', options: ['Yes, it is free', 'No, 228 is not a multiple of 16'], answer: 1, reveal: 'A /28 starts on a multiple of 16: .240.' },
        },
        // b3
        {
          say: 'It can\'t. A block must start on a multiple of its own size, and two twenty-eight isn\'t a multiple of sixteen. The slash twenty-eight that holds two twenty-eight really starts at two twenty-four, and that overlaps the link to the clinic. If you checked the multiple first, that\'s the rule that matters.',
          cues: { cant3: 'cant', multiple3: 'multiple', isnt3: 'isnt', really3: 'really', overlaps3: 'overlaps', checked3: 'checked' },
        },
        // b4
        {
          say: 'So walk up the multiples of sixteen. Two twenty-four is taken, and the next one is two forty. One seventy-two dot sixteen dot forty dot two forty, slash twenty-eight. Usable: dot two forty-one to dot two fifty-four.',
          cues: { walk4: 'walk', taken4: 'taken', forty4: 'forty', twentyeight4: 'twentyeight', usable4: 'usable' },
        },
        // b5
        {
          say: 'Your turn. With that room in place, Dana wants a small network for the new building\'s switches and its router: five addresses. Where does it go?',
          cues: { turn5: 'turn', room5: 'room', switches5: 'switches', five5: 'five', go5: 'go' },
        },
        // b6
        {
          say: 'Pause now. Three, two, one.',
          cues: { cd6: 'pause', c3: 'three', c2: 'two', c1: 'one' },
          sfx: [['tick', 'c3'], ['tick', 'c2'], ['tick', 'c1']],
        },
        // b7
        {
          say: 'Five hosts: h is three, six usable, so a slash twenty-nine with a block of eight. What\'s still free now is dot two twenty-eight to dot two thirty-nine. Multiples of eight in there: two thirty-two. Two twenty-eight isn\'t one.',
          cues: { three7: 'three', twentynine7: 'twentynine', eight7: 'eight', free7: 'free', thirtynine7: 'thirtynine', multiples7: 'multiples', thirtytwo7: 'thirtytwo', isnt7: 'isnt' },
        },
        // b8
        {
          say: 'So it\'s one seventy-two dot sixteen dot forty dot two thirty-two, slash twenty-nine, usable dot two thirty-three to dot two thirty-eight. Dot two twenty-eight to two thirty-one stays spare: one slash thirty. Keep this answer. In Lab twenty-nine, in chapter two point two, the building\'s management network lands on exactly this block.',
          cues: { thirtytwo8: 'thirtytwo', usable8: 'usable', thirtyeight8: 'thirtyeight', spare8: 'spare', keep8: 'keep', management8: 'management', block8: 'block' },
        },
      ],
    },
    {
      id: 'quickref',
      title: 'Quick reference and look-alikes',
      short: 'Quick reference',
      page: 'compare',
      visual: { kind: 'anim', name: 'quick-ref' },
      beats: [
        // b0
        {
          say: 'Ten cards done. Before we close, here\'s page thirteen, the quick reference: what to know cold for the exam. First, the special ranges from part two.',
          cues: { done0: 'done', thirteen0: 'thirteen', cold0: 'cold', special0: 'special' },
        },
        // b1
        {
          say: 'The three private ranges, called RFC nineteen eighteen: ten slash eight, one seventy-two dot sixteen slash twelve, which runs to one seventy-two dot thirty-one, and one ninety-two dot one sixty-eight slash sixteen. One sixty-nine dot two fifty-four is APIPA: DHCP failed. One twenty-seven is loopback: the device talking to itself.',
          cues: { private1: 'private', eight1: 'eight', twelve1: 'twelve', thirtyone1: 'thirtyone', r3: 'sixteen#2', apipa1: 'apipa', failed1: 'failed', loopback1: 'loopback' },
        },
        // b2
        {
          say: 'Two twenty-four to two thirty-nine is class D, multicast. Two forty and up is class E, experimental, except all two fifty-fives: that\'s the limited broadcast. One hundred dot sixty-four slash ten is carrier-grade NAT. And the three documentation ranges, like the two oh three block our labs use, are set aside for examples.',
          cues: { twentyfour2: 'twentyfour', multicast2: 'multicast', forty2: 'forty', experimental2: 'experimental', limited2: 'limited', sixtyfour2: 'sixtyfour', three2: 'three', documentation2: 'documentation', labs2: 'labs', examples2: 'examples' },
        },
        // b3
        {
          say: 'Second, the method for any subnet question, in five steps. One: write the mask. Two: find the interesting octet and the block size. Three: count in blocks to the network. Four: the broadcast is the next block, minus one. Five: usable is everything between, and hosts are two to the h, minus two.',
          cues: { second3: 'second', method3: 'method', five3: 'five', mask3: 'mask', interesting3: 'interesting', count3: 'count', broadcast3: 'broadcast', usable3: 'usable', hosts3: 'hosts' },
        },
        // b4
        {
          say: 'Third, the look-alikes that cost points. APIPA isn\'t one of the RFC nineteen eighteen ranges: one is a failure, the other is a choice. A one twenty-seven loopback address is the device itself, not a router\'s loopback interface. One seventy-two dot thirty-two is public. And a class isn\'t a prefix: the class only sets the default mask.',
          cues: { third4: 'third', apipa4: 'apipa', failure4: 'failure', loopback4: 'loopback', interface4: 'interface', public4: 'public', class4: 'class', default4: 'default' },
        },
        // b5
        {
          say: 'A longer prefix splits a block: that\'s subnetting. A shorter one combines blocks: that\'s summarizing. CIDR allows any prefix length, not just eight, sixteen and twenty-four; VLSM uses different prefixes inside one block. And the network and broadcast addresses, all host bits off and all host bits on, never go on a device. The one exception is a slash thirty-one link, where both addresses are used.',
          cues: { longer5: 'longer', subnetting5: 'subnetting', shorter5: 'shorter', summarizing5: 'summarizing', cidr5: 'cidr', vlsm5: 'vlsm', network5: 'network', off5: 'off', device5: 'device', thirtyone5: 'thirtyone' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam, there\'s no calculator. As soon as the exam starts, before your first question, write two lists on the note board, or the online whiteboard: the powers of two, and the nine mask values. Then work every subnet question from them.' },
      ],
    },
    {
      id: 'final',
      title: 'Card two in thirty seconds',
      short: 'Card two again',
      page: 'patterns',
      visual: { kind: 'anim', name: 'workout-final' },
      beats: [
        // b0
        {
          say: 'Let\'s go back to the card from the start of class. Ten dot twenty dot thirty-seven dot five, slash twenty-one. Watch how short it is now.',
          cues: { back0: 'back', ten0: 'ten', twentyone0: 'twentyone', watch0: 'watch' },
        },
        // b1
        {
          say: 'Twenty-one is eight, eight, five: two forty-eight, so the block is eight in the third octet. Thirty-seven is in thirty-two to thirty-nine. Network: dot thirty-two dot zero. Broadcast: dot thirty-nine dot two fifty-five. First and last are one inside each. And h is eleven: two thousand and forty-six hosts.',
          cues: { twentyone1: 'twentyone', fortyeight1: 'fortyeight', block1: 'block', third1: 'third', thirtyseven1: 'thirtyseven', network1: 'network', broadcast1: 'broadcast', inside1: 'inside', eleven1: 'eleven' },
        },
        // b2
        {
          say: 'Under thirty seconds, with three small numbers. And here\'s the whole deck. Sizing for hosts: h. Counting subnets: b, with h for the hosts in each. Finding a network or a broadcast: the block. Placing or summarizing: the block\'s boundary rule.',
          cues: { under2: 'under', three2: 'three', deck2: 'deck', sizing2: 'sizing', counting2: 'counting', hosts2: 'hosts#2', finding2: 'finding', placing2: 'placing', summarizing2: 'summarizing' },
        },
        // b3
        {
          say: 'Every card came down to the same three numbers: h, b and the block. That\'s what you take into the exam.',
          cues: { every3: 'every', h3: 'h', b3: 'b', block3: 'block', exam3: 'exam' },
        },
        // b4
        {
          say: 'It only gets fast one way: by doing more of them. Page eleven has every card on paper. The subnet calculator on page four will check your answers, but do each one by hand first.',
          cues: { fast4: 'fast', doing4: 'doing', eleven4: 'eleven', calculator4: 'calculator', answers4: 'answers', hand4: 'hand' },
        },
      ],
    },
    {
      id: 'next',
      title: 'The map, complete',
      short: 'The map',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'part-map',
        ...CHAPTER_1_7_MAP,
        current: 2,
        wrapItems: true,
        doneParts: true,
        doneCues: ['d1', 'd2'],
        brightenCues: { reading: 0, carving: 1 },
        chapterPill: { text: 'Chapter 1.7 ✓', cue: 'ch', pAt: [270, 300] },
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map one last time. Reading one address. Carving, combining and the special ranges. And today: ten patterns, three numbers. That\'s chapter one point seven.',
          cues: { here: 'map', reading: 'reading', carving: 'carving', d1: 'patterns', d2: 'numbers', ch: 'seven' },
          sfx: [['chime', 'ch']],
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
        rowCues: ['p', 'quiz1', 'next'],
        previewRows: true,
        pagesDesc: [['About 45 min', 'minutes0'], ['p11: ten patterns', 'eleven0'], ['p13: quick reference', 'reference1']],
        lineCues: { quiz1: { desc: 'dq' }, next: { desc: 'dn' } },
        descAppend: { next: ['· IPv6', 'ipv62'] },
        // phone: one line, so the quiz row never types past its own border
        rowDesc: { quiz1: { p: '80% finishes the chapter' } },
        subCues: { quiz1: 'eighty1' },
        // + «shown» (the pages row pulses, plan SHOW)
        rowPulse: { shown0: 'p', thirteen1: 'p' },
        rowPulseAll: 'done2',
        // CC3: the practice checklist under the rows (labPanel without a lab; the plan calls it the CC3 `panel`)
        labPanel: {
          title: 'With a pencil',
          titleCue: 'pencil0',
          outlineCue: 'pencil0',
          items: [['No Packet Tracer tonight', 'tracer0'], ['Work each card on paper', 'paper0'], ['Then read its answer', 'answer0'], ['Page 11: the try-it', 'tryit0'], ['Page 13: two drills', 'drills1']],
          notes: [['The exam has no calculator', 'hand1']],
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework starts with two pages, about forty-five minutes with a pencil, and no Packet Tracer tonight. Page eleven has all ten cards, with every number shown. Work each one on paper first, then read the answer, and finish with the try-it, the practice problem at the end.',
          cues: { class0: 'class', p: 'homework', minutes0: 'minutes', pencil0: 'pencil', eleven0: 'eleven', shown0: 'shown', paper0: 'paper', answer0: 'answer', tryit0: 'tryit', tracer0: 'tracer' },
        },
        // b1
        {
          say: 'Page thirteen is the quick reference and the look-alikes, with two more drills. Do them by hand too: the exam has no calculator. Then the chapter quiz. It covers every page of the chapter, all three classes, and eighty percent finishes it.',
          cues: { thirteen1: 'thirteen', reference1: 'reference', drills1: 'drills', hand1: 'hand', quiz1: 'quiz', dq: 'every', eighty1: 'eighty' },
        },
        // b2
        {
          say: 'Next class is chapter one point eight, modern network environments, where we meet IPv6 and the addresses get a lot longer. Well done today. I\'ll see you there.',
          cues: { next: 'next', dn: 'modern', ipv62: 'ipv6', done2: 'done' },
        },
      ],
    },
  ],
}

export default LESSON_1_7C
