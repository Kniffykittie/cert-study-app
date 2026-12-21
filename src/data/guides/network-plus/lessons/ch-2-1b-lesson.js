// Narrated video lesson for chapter 2.1, PART 2 of 2: "Choosing, translating, and sharing the gateway" (chapter pages
// 7–11: route-selection, nat-pat, fhrp, subinterfaces, compare). Same version 2 template and the same source-of-truth
// rules as Part 1 (see the header of ch-2-1-lesson.js): this file is GENERATED from the approved plan,
// docs/video-plans/network-plus-2-1b.md (APPROVED v3), by the scratchpad generator l21/L/gen_p2.py; every `say` is the
// plan's SAY line word for word, and every cue comes from its SHOW and "Also on the words" lines (default key = the
// normalised word + the beat number, + 'k<n>' for «word#n»; «word→key» = an explicit key). The shared sections (map,
// learning path, shared components, component changes) are in Part 1's plan.
// Animation components: np-2-1.js (shared: routerGeo + ClinicRouters, RouteTable, RouteLine, AdLadder), np-2-1c.js (open,
// contains, longest, ad, metric), np-2-1d.js (nat-why, nat-kinds, pat-table, nat-limits, stick-why, subifs, stick-walk)
// and np-2-1e.js (fhrp-why, vip, hsrp, fhrp-kinds, one-trip, final); title, map, plan, next and homework are teach.js
// scenes.
//
// Story: "Three routes, one packet." HQ holds a static /22, an OSPF /24 and a default, and a packet for 10.1.2.5 matches
// all three; the wrong instinct (static's distance of 1 beats OSPF's 110) is named and set aside. Dana's whiteboard holds
// four jobs: 1 Which route? (answered in longest b1), 2 Backup line (the front desk's replies never come back; ticked in
// pat-table b4), 3 New building (three subnets, one cable; ticked in stick-walk b4) and 4 Second router (the staff gateway
// can't die; ticked in hsrp b4). one-trip follows one packet through all four answers; final closes the board. Three
// spoken guesses, each answered aloud in the next beat (pauses stay off by default; each carries a `predict` object
// written here from the plan's "Predicts" section): longest b4 → b5 (G1), pat-table b2 → b3 (G2), hsrp b5 → b6 (G3).
//
// Scenes (23, 119 beats after panel round 1; 4,801 words at approval, 5,026 after round 1): open (rs-open) · title (title-icons) · map (part-map, current 1) · plan
// (class-plan intro, all 8 rows) · contains (rs-contains) · longest (rs-longest) · ad (rs-ad) · metric (rs-metric, exam
// pin + page pin) · nat-why · nat-kinds · pat-table · nat-limits (exam pin) · stick-why · subifs · stick-walk · fhrp-why ·
// vip (fhrp-vip) · hsrp (hsrp-time) · fhrp-kinds (exam pin) · one-trip · final (rs-final) · next (part-map closing) ·
// homework (class-plan homework + footNote). Every transition dissolves (no match cuts in this part). Sound effects
// (plan Conventions): `chime` payoffs only (longest `ospf1`, pat-table `done4`, stick-walk `done4`, hsrp `done4`,
// one-trip `home3`, next `ch`), `buzz` the red faults that land on a word (open `fails6`, nat-why `lost1`, fhrp-why
// `fails0`, hsrp `dies2`), `whoosh` the request's first trip over the backup line (nat-why `out0`). Not recorded yet: no
// audio module.

import { CHAPTER_2_1_MAP, LAB_DESC_2_1 } from './ch-2-1-lesson'

const LESSON_2_1B = {
  id: 'np-2-1b',
  version: 2,
  title: 'Routing Technologies, Part 2: Choosing, Translating, and Sharing the Gateway',
  partTitle: 'Choosing, translating, and sharing the gateway',
  blurb: 'How a router chooses between routes that all match (longest prefix, then administrative distance, then metric); NAT and PAT, as the backup internet line loses the front desk\'s replies until PAT shares one public address; router on a stick, with subinterfaces carrying three VLANs over one cable; and first hop redundancy, a virtual gateway two routers share, with HSRP\'s election, failover and preemption; then one packet crosses all of it.',
  // estimate until recording (plan "Length": 4,801 words ≈ 31.6 min at 152 wpm)
  minutes: 30,
  // plan "Ready check" (none copied from the quiz or the page checks; numbers checked; the plan gives each question and
  // its answer, the options and explanations are written here)
  readyCheck: [
    {
      q: 'HQ has S 10.1.0.0/22 [1/0], O 10.1.2.0/24 [110/2] and S* 0.0.0.0/0 [1/0]. Which route carries a packet to 10.1.1.200?',
      options: {
        A: 'The OSPF /24',
        B: 'The static /22',
        C: 'The default route',
        D: 'The /22 and the default share it, because both have a distance of 1',
      },
      answer: 'B',
      explain: {
        A: 'The /24 covers only 10.1.2.0 to 10.1.2.255, so it doesn\'t contain 10.1.1.200. It isn\'t even a candidate.',
        B: 'Right. 10.1.1.200 is inside 10.1.0.0/22 (10.1.0.0 to 10.1.3.255) but not inside 10.1.2.0/24, and of the routes that contain it, /22 is longer than /0.',
        C: 'The default contains every address, but the /22 contains this one too and is longer. Longest prefix comes first.',
        D: 'Distance only compares routes to the same prefix. Here the prefixes differ, so the longest one wins outright.',
      },
      rewatch: 'longest',
    },
    {
      q: 'OSPF and RIP both offer a route to exactly the same prefix. Which goes in the routing table?',
      options: {
        A: 'Whichever route was learned first',
        B: 'The RIP route: its hop count is a smaller number than OSPF\'s cost',
        C: 'Both, and they share the traffic',
        D: 'The OSPF route: its distance of 110 beats RIP\'s 120',
      },
      answer: 'D',
      explain: {
        A: 'Order doesn\'t matter. The router compares administrative distances.',
        B: 'Metrics only compare routes from the same protocol. Between two protocols, administrative distance decides.',
        C: 'Sharing (ECMP) happens only for equal routes from the same protocol. Between two protocols one route wins.',
        D: 'Right. Same prefix, different sources: the lower administrative distance wins, and OSPF\'s 110 is lower than RIP\'s 120.',
      },
      rewatch: 'ad',
    },
    {
      q: 'In R1\'s PAT table, what is 192.0.2.2:49201?',
      options: {
        A: 'ExamRoom\'s inside global address and port: how its traffic appears outside',
        B: 'ExamRoom\'s inside local address and port',
        C: 'WebHost\'s outside address and port',
        D: 'FrontDesk\'s inside global address and port',
      },
      answer: 'A',
      explain: {
        A: 'Right. 192.0.2.2 is R1\'s public address on the backup line, and port 49201 is the outside port PAT gave ExamRoom because the front desk already had 49200.',
        B: 'ExamRoom\'s inside local address is its private one, 192.168.10.12, with its own port 49200.',
        C: 'WebHost is the outside side of the row: 198.51.100.10, port 443.',
        D: 'FrontDesk kept 192.0.2.2:49200. The second row, port 49201, is ExamRoom\'s.',
      },
      rewatch: 'pat-table',
    },
    {
      q: 'Two HSRP routers both keep priority 100; their real addresses are .125 and .126. If they start at the same time, which becomes active?',
      options: {
        A: 'Both, sharing the load',
        B: 'The one at .125',
        C: 'The one at .126',
        D: 'Neither, until one is given a higher priority',
      },
      answer: 'C',
      explain: {
        A: 'HSRP has one active router and one standby. Sharing the load is GLBP\'s trick.',
        B: 'A tie goes to the HIGHER real address, so .126 wins.',
        C: 'Right. On a priority tie, the higher real address wins. (Without preemption, whichever router comes up first stays active.)',
        D: 'A tie doesn\'t stop the election: the higher real address breaks it.',
      },
      rewatch: 'hsrp',
    },
    {
      q: 'On a router, what does encapsulation dot1Q 30 under G0/0.30 do?',
      options: {
        A: 'It gives the subinterface an address ending in .30',
        B: 'It ties that subinterface to frames tagged VLAN 30',
        C: 'It makes G0/0 an access port in VLAN 30',
        D: 'It puts the subinterface in HSRP group 30',
      },
      answer: 'B',
      explain: {
        A: 'The address comes from a separate ip address line. Encapsulation sets the VLAN tag.',
        B: 'Right. The subinterface handles the frames tagged VLAN 30 on the trunk (the .30 in its name is only a label).',
        C: 'Routers don\'t have access ports. The cable is a trunk, and each subinterface takes one VLAN\'s tag.',
        D: 'HSRP groups are set with standby commands, not with encapsulation.',
      },
      rewatch: 'subifs',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'Three routes, one packet',
      short: 'Three routes',
      noIntro: true,
      page: 'route-selection',
      visual: { kind: 'anim', name: 'rs-open' },
      beats: [
        // b0
        {
          say: 'Last class, routers learned their routes: typed in by hand, or shared by OSPF, EIGRP and BGP. Today starts with a harder question. What does a router do when it knows more than one route that could carry the same packet?',
          cues: { last0: 'last', hand0: 'hand', ospf0: 'ospf', eigrp0: 'eigrp', bgp0: 'bgp', today0: 'today', question0: 'question', packet0: 'packet', router0: 'router', more0: 'more' },
        },
        // b1
        {
          say: 'Here\'s HQ, from the three-clinic network you met last class. Say North\'s ten dot one dot two network has become a real LAN, learned through OSPF, while someone left an old static summary route in place.',
          cues: { hq1: 'hq', network1: 'network', norths1: 'norths', lan1: 'lan', ospf1: 'ospf', summary1: 'summary' },
        },
        // b2
        {
          say: 'So HQ\'s table holds three routes. A static route to ten dot one dot zero dot zero, slash twenty-two. An OSPF route to ten dot one dot two dot zero, slash twenty-four. And say HQ also had a default route, out to the internet.',
          cues: { three2: 'three', static2: 'static', ospf2: 'ospf', default2: 'default', internet2: 'internet', twentytwo2: 'twentytwo', twentyfour2: 'twentyfour' },
        },
        // b3
        {
          say: 'Now a packet arrives for ten dot one dot two dot five. Check it against each route, and all three could carry it. Which one does HQ use?',
          cues: { packet3: 'packet', each3: 'each', all3: 'all', use3: 'use', five3: 'five' },
        },
        // b4
        {
          say: 'Most people\'s first instinct is the static route: its administrative distance, A D for short, is one, and that beats OSPF\'s one hundred ten. That instinct is wrong. If you did Lab twenty-six, step three already showed you the answer, so hold that thought. You\'ll have the full reason in a few minutes.',
          cues: { instinct4: 'instinct', distance4: 'distance', short4: 'short', hundred4: 'hundred', wrong4: 'wrong', lab4: 'lab', thought4: 'thought', minutes4: 'minutes' },
        },
        // b5
        {
          say: 'That\'s the first job on Dana\'s whiteboard today. Here are the other three.',
          cues: { first5: 'first', three5: 'three' },
        },
        // b6
        {
          say: 'Two: the backup internet line from chapter one point five. When the main line fails, a floating static route sends traffic out the backup, just as you learned last class. That happens on R1, the main clinic\'s edge router, in your clinic file, not on HQ. R1 itself gets through. But the front desk PC doesn\'t: its replies never come back.',
          cues: { backup6: 'backup', floating6: 'floating', r1tag: 'r1', hqtag: 'hq', r1ok: 'r1#2', pc6: 'pc', fails6: 'fails', learned6: 'learned', separate6: 'hq' },
          sfx: [['buzz', 'fails6']],
        },
        // b7
        {
          say: 'Three: the new building from chapter one point seven. Three departments, three subnets, and a separate router cable for each. Dana wants one switch and a single cable to the router.',
          cues: { building7: 'building', subnets7: 'subnets', single7: 'single', dana7: 'dana' },
        },
        // b8
        {
          say: 'And four: that router is the only way out for every staff PC. If it dies, they\'re all cut off. A second router is coming, but how do the PCs use it without changing a single setting?',
          cues: { four8: 'four', dies8: 'dies', coming8: 'coming', setting8: 'setting', only8: 'only' },
        },
        // b9
        {
          say: 'Choosing a route, translating addresses, one cable for many networks, and sharing a gateway. That\'s today\'s class.',
          cues: { choosing9: 'choosing', translating9: 'translating', cable9: 'cable', sharing9: 'sharing', class9: 'class' },
        },
      ],
    },
    {
      id: 'title',
      title: 'Choosing, Translating, and Sharing the Gateway',
      short: 'Choose, translate, share',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 2.1 · Part 2',
        title: 'Choosing, Translating, and Sharing the Gateway',
        sub: 'Route selection, NAT and PAT, router on a stick, and first hop redundancy.',
        icons: ['router', 'fork', 'nat', 'switch', 'router', 'pc'],
        pLines: ['Choosing,', 'Translating, and', 'Sharing the Gateway'],
        // the plan names the pill's cue 'part'; its SHOW cue «part» has the chapter's default key, part0
        pill: { text: 'Part 2 of 2', cue: 'part0' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter two point one, part two.',
          cues: { part0: 'part' },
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
        ...CHAPTER_2_1_MAP,
        current: 1,
        minutesCue: 'mins',
        previewCue: 'mins',
        doneParts: true,
        donePop: 'last',
        // Part 1's recall chips inside its card on their words (phone: each replaces its compact line in turn)
        recap: { part: 0, chips: [['routing table', 'table0'], ['static + floating', 'floating0'], ['OSPF cost', 'cost0']] },
        // Part 2's items in teaching order (router on a stick before FHRP), lit on b1's words
        itemCues: ['i1', 'i2', 'i3', 'i4'],
        // plan SHOW: b0 «OSPF» Part 1's OSPF item glows (its card brightens, the nearest thing part-map draws); b1 «Today»
        // and «gateway» Part 2's card glows
        brightenCues: { ospf0: 0, today: 1, gateway1: 1 },
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map: class two of two. Last class, you learned to read a routing table, with the distance and metric in brackets, how a floating static route waits behind a better one, and how OSPF adds up cost to find the best path.',
          cues: { here: 'heres', mins: 'class', last: 'last', table0: 'table', brackets0: 'brackets', floating0: 'floating', cost0: 'cost', ospf0: 'ospf' },
        },
        // b1
        {
          say: 'Today: how a router chooses between routes, how NAT and PAT translate addresses, how one cable carries several networks, and how two routers share one gateway.',
          cues: { today: 'today', i1: 'chooses', i2: 'nat', i3: 'cable', i4: 'share', gateway1: 'gateway' },
        },
      ],
    },
    {
      id: 'plan',
      title: 'Class plan',
      visual: {
        kind: 'anim',
        name: 'class-plan',
        mode: 'intro', doneO: 0.8,
        // Part 1's decision for both intros: all 8 real rows, previewRows, no doneSummary; rows 1–3 tick as done on b0's
        // «one», «six», «twenty-six»
        rowCues: ['prev1', 'prev2', 'prev3', 'today', 'p', 'l27', 'l28', 'quiz'],
        previewRows: true,
        // no chainCue: Labs 27 and 28 open different files
        labSlots: { cue: 'labs' },
        labDesc: LAB_DESC_2_1,
        lineCues: { p: { desc: 'choosing0' }, l27: { desc: 'd27', opens: 'o27' }, l28: { desc: 'd28', opens: 'o28' } },
        rowDesc: { p: { d: 'routes · NAT · FHRP · subinterfaces · reference', p: 'p7 routes · p8 NAT · p9–10 · p11' } },
        subCues: { quiz: 'eighty' },
        videoShort: { 2: 'Choosing, translating, sharing' },
        // plan SHOW: the rows that pulse or glow on their words
        rowPulse: { reference0: 'p', twentythree1: 'l27', pat1: 'l27', twentyone2: 'l28', gateway2: 'l28', finishes3: 'quiz' },
        // phone: Part 1's intro heights, except the pages row (today's, lit): 62 so its box (54) is "roomy" and the label
        // and its description line sit 21 apart, not 19 (they overlapped); 520 ≤ 522. Desktop (panel round 1): the pages row
        // 66 and the lab rows 58 tall so their two lines and the moving progress bar fit inside (the bar ran through the
        // description), the three done rows 38 (total 395 ≤ the old 396). Phone round 2: the Lab 27 / 28 rows 84 so the
        // moving bar runs under their "opens …pkt" line, not through it (the done rows and the quiz give the room; 522)
        heights: { d: [38, 38, 38, 49.5, 66, 58, 58, 49.5], p: [54, 54, 76, 58, 62, 84, 84, 50] },
      },
      beats: [
        // b0
        {
          say: 'You\'ve done part one, pages one to six, and Lab twenty-six. This video is today\'s class. Then your homework: pages seven to eleven, on choosing routes, NAT, first hop redundancy, subinterfaces, and the chapter\'s quick reference.',
          cues: { prev1: 'one', prev2: 'six', prev3: 'twentysix', today: 'video', p: 'seven', choosing0: 'choosing', reference0: 'reference' },
        },
        // b1
        {
          say: 'Then two labs. Lab twenty-seven, Two Doors to the Internet, opens your dual-stack file from Lab twenty-three. You\'ll make the backup line take over by itself, and let the PCs share one public address with PAT.',
          cues: { labs: 'labs', l27: 'twentyseven', o27: 'opens', twentythree1: 'twentythree', d27: 'backup', pat1: 'pat' },
        },
        // b2
        {
          say: 'Lab twenty-eight, One Cable, Two Routers, opens the new building\'s file from Lab twenty-one. You\'ll route three networks over one cable, then add a second router behind a shared gateway address.',
          cues: { l28: 'twentyeight', o28: 'opens', twentyone2: 'twentyone', d28: 'networks', gateway2: 'gateway' },
        },
        // b3
        {
          say: 'Then the chapter quiz. Eighty percent finishes chapter two point one.',
          cues: { quiz: 'quiz', eighty: 'eighty', finishes3: 'finishes' },
        },
      ],
    },
    {
      id: 'contains',
      title: 'Which routes contain the address?',
      short: 'Which routes contain it?',
      page: 'route-selection',
      visual: { kind: 'anim', name: 'rs-contains' },
      beats: [
        // b0
        {
          say: 'Back to HQ\'s three routes. A router chooses with three rules, always in the same order, and the exam tests them hard, so we\'ll take them one at a time. But before any rule, it asks one question of every route: does this route contain the destination address at all?',
          cues: { back0: 'back', rules0: 'rules', order0: 'order', exam0: 'exam', time0: 'time', question0: 'question', destination0: 'destination' },
        },
        // b1
        {
          say: 'A route\'s prefix is a range of addresses. Slash twenty-two leaves ten host bits, so ten dot one dot zero dot zero, slash twenty-two, runs from ten dot one dot zero dot zero up to ten dot one dot three dot two fifty-five. That\'s one thousand twenty-four addresses.',
          cues: { range1: 'range', twentytwo1: 'twentytwo', bits1: 'ten', runs1: 'runs', up1: 'up', thousand1: 'thousand', p1b: 'twentytwo#2' },
        },
        // b2
        {
          say: 'Slash twenty-four is smaller: ten dot one dot two dot zero through dot two fifty-five, two hundred fifty-six addresses, sitting inside the slash twenty-two. And slash zero has no network bits at all, so it contains every address there is.',
          cues: { smaller2: 'smaller', through2: 'through', fiftysix2: 'fiftysix', inside2: 'inside', zero2: 'zero#2', every2: 'every' },
        },
        // b3
        {
          say: 'Now drop the packet\'s address onto the ranges. Ten dot one dot two dot five lands inside the slash twenty-four, inside the slash twenty-two, and inside the default route. All three contain it, so all three are candidates.',
          cues: { drop3: 'drop', twentyfour3: 'twentyfour', twentytwo3: 'twentytwo', default3: 'default', candidates3: 'candidates', ranges3: 'ranges', five3: 'five' },
        },
        // b4
        {
          say: 'Try two more. Ten dot one dot three dot nine misses the slash twenty-four, so only two routes contain it. And a web server\'s address, like one ninety-eight dot fifty-one dot one hundred dot ten, matches only the default route. The candidates change with every destination.',
          cues: { try4: 'try', nine4: 'nine', misses4: 'misses', two4: 'two#2', hundred4: 'hundred', destination4: 'destination', web4: 'web', matches4: 'matches' },
        },
      ],
    },
    {
      id: 'longest',
      title: 'Rule one: longest prefix match',
      short: 'Rule 1: longest prefix',
      page: 'route-selection',
      visual: { kind: 'anim', name: 'rs-longest' },
      beats: [
        // b0
        {
          say: 'Rule one: longest prefix match. Of all the routes that contain the destination, the one with the longest prefix, the most specific, wins, whatever its source. Here, slash twenty-four is longer than slash twenty-two, which is longer than slash zero.',
          cues: { one0: 'one', contain0: 'contain', specific0: 'specific', source0: 'source', p24: 'twentyfour', p22: 'twentytwo', order0: 'longer#2', zero0: 'zero' },
        },
        // b1
        {
          say: 'So HQ uses the OSPF route, even though its administrative distance, one hundred ten, is higher than the static route\'s one. That\'s the answer to the opening question. Comparing distances first is the mistake the exam is built to catch.',
          cues: { ospf1: 'ospf', hundred1: 'hundred', static1: 'static', answer1: 'answer', mistake1: 'mistake', catch1: 'catch' },
          sfx: [['chime', 'ospf1']],
        },
        // b2
        {
          say: 'Here, both routes happen to point at North, so the packet goes the same way either way. But a static route and a learned route won\'t always agree, and when they don\'t, this rule decides where the packet goes.',
          cues: { north2: 'north', agree2: 'agree', decides2: 'decides', both2: 'both', packet2: 'packet', static2: 'static', learned2: 'learned' },
        },
        // b3
        {
          say: 'You\'ve seen this already. In Lab twenty-six, before you removed the static routes, HQ held a static route to South\'s whole slash twenty-four, and an OSPF route to just one address, ten dot two dot zero dot one, slash thirty-two. Your ping to South used the OSPF slash thirty-two, because it\'s longer.',
          cues: { already3: 'already', lab3: 'lab', twentyfour3: 'twentyfour', thirtytwo3: 'thirtytwo', ping3: 'ping', longer3: 'longer', removed3: 'removed', hq3: 'hq', ospf3: 'ospf', address3: 'address' },
        },
        // b4 (spoken guess G1, answered in b5)
        {
          say: 'Your turn. A packet for ten dot one dot three dot nine arrives at HQ. Which route carries it? Use the same two steps: which routes contain it, then which is longest.',
          cues: { turn4: 'turn', nine4: 'nine', contain4: 'contain', longest4: 'longest', carries4: 'carries', steps4: 'steps' },
          predict: { id: 'g1-longest', q: 'A packet for 10.1.3.9 arrives at HQ. Which route carries it?', options: ['S 10.1.0.0/22, the static summary', 'O 10.1.2.0/24, the OSPF route', 'S* 0.0.0.0/0, the default route'], answer: 0, reveal: '10.1.3.9 is outside the /24, so only the /22 and the /0 contain it, and /22 is longer.' },
        },
        // b5
        {
          say: 'The static slash twenty-two. Ten dot one dot three dot nine isn\'t inside the slash twenty-four, so that route isn\'t even a candidate. Of the two left, slash twenty-two is longer than slash zero. If you checked what contains the address before you compared lengths, that\'s exactly the method.',
          cues: { static5: 'static', inside5: 'inside', left5: 'left', longer5: 'longer', method5: 'method', candidate5: 'candidate', checked5: 'checked', compared5: 'compared' },
        },
        // b6
        {
          say: 'On the exam the numbers change, but the trap doesn\'t. A static route to ten dot twenty dot zero dot zero, slash sixteen, and an OSPF route to ten dot twenty dot thirty dot zero, slash twenty-four. For a packet to ten dot twenty dot thirty dot seven, the OSPF slash twenty-four wins. Longest prefix first, always.',
          cues: { exam6: 'exam', sixteen6: 'sixteen', twentyfour6: 'twentyfour', seven6: 'seven', wins6: 'wins', always6: 'always', trap6: 'trap', static6: 'static', ospf6: 'ospf' },
        },
      ],
    },
    {
      id: 'ad',
      title: 'Rule two: administrative distance',
      short: 'Rule 2: distance',
      page: 'route-selection',
      visual: { kind: 'anim', name: 'rs-ad' },
      beats: [
        // b0
        {
          say: 'Rule two only comes into play when rule one ties: two routes to exactly the same prefix, from different sources. Then the source with the lower administrative distance wins. As you saw last class, administrative distance is the router\'s trust ranking of route sources. Lower means more trusted.',
          cues: { two0: 'two', ties0: 'ties', sources0: 'sources', lower0: 'lower', saw0: 'saw', ranking0: 'ranking', trusted0: 'trusted' },
        },
        // b1
        {
          say: 'Say OSPF also learned ten dot one dot zero dot zero, slash twenty-two, the very prefix of HQ\'s static summary. A packet for ten dot one dot one dot nine matches both, with the same length, so rule one can\'t choose. Static\'s distance is one, OSPF\'s is one hundred ten, so the static route wins.',
          cues: { ospf1: 'ospf', summary1: 'summary', nine1: 'nine', length1: 'length', choose1: 'choose', statics1: 'statics', hundred1: 'hundred', wins1: 'wins', twentytwo1: 'twentytwo', prefix1: 'prefix' },
        },
        // b2
        {
          say: 'And the losing route doesn\'t even appear in the routing table. Show ip route lists only the winner for each prefix. That\'s exactly how your floating static route from last class stays hidden: distance two fifty loses to one until the main route disappears.',
          cues: { appear2: 'appear', winner2: 'winner', floating2: 'floating', fifty2: 'fifty', disappears2: 'disappears' },
        },
        // b3
        {
          say: 'Here\'s the trust ranking from last class. Connected networks, zero, the most trusted of all. Static, one. External BGP, twenty. EIGRP, ninety. OSPF, one hundred ten. RIP, one hundred twenty. External EIGRP, routes EIGRP brought in from outside, one seventy. Internal BGP, two hundred. And your floating static, two fifty. Today we add one more: two fifty-five, which means the route is never installed.',
          cues: { trust3: 'trust', connected3: 'connected', static3: 'static', ext3: 'external', eigrp3: 'eigrp', ospf3: 'ospf', rip3: 'rip', info3: 'rip', copied3: 'brought', internal3: 'internal', floating3: 'floating', three3: 'today', installed3: 'installed', ff3: 'fiftyfive' },
        },
        // b4
        {
          say: 'Here\'s how I remember it. What you set up yourself is trusted most: the cable you plugged in, zero, and the route you typed, one. Then the routing protocols, from external BGP, twenty, to RIP, one hundred twenty. Routes that arrived second-hand sit near the bottom: external EIGRP, and internal BGP, passed between BGP routers inside your own network. Your floating static sits below them, on purpose. Learn all nine by heart; two fifty-five you only need to recognise.',
          cues: { yourself4: 'yourself', plugged4: 'plugged', typed4: 'typed', protocols4: 'protocols', ext4: 'external', rip4: 'rip', secondhand4: 'secondhand', bottom4: 'bottom', copied4: 'external#2', passed4: 'passed', floating4: 'floating', purpose4: 'purpose', heart4: 'heart', recognise4: 'recognise' },
        },
        // b5
        {
          say: 'One more example. If EIGRP and OSPF both offered South\'s ten dot two dot zero dot zero, slash twenty-four, EIGRP\'s route would win, because ninety beats one hundred ten.',
          cues: { example5: 'example', eigrp5: 'eigrp', ospf5: 'ospf', twentyfour5: 'twentyfour', ninety5: 'ninety' },
        },
        // b6
        {
          say: 'And the trap: distance only ever compares routes to the same prefix. It never beats a longer prefix. You saw that with ten dot one dot two dot five.',
          cues: { trap6: 'trap', never6: 'never', five6: 'five', saw6: 'saw' },
        },
      ],
    },
    {
      id: 'metric',
      title: 'Rule three: metric',
      page: 'route-selection',
      visual: { kind: 'anim', name: 'rs-metric' },
      beats: [
        // b0
        {
          say: 'Rule three: metric. When one protocol offers several paths to the same prefix, the lowest metric wins. You met OSPF\'s metric last class: cost, added up over the links the packet leaves through, plus the destination network itself.',
          cues: { three0: 'three', paths0: 'paths', lowest0: 'lowest', cost0: 'cost', destination0: 'destination', added0: 'added', leaves0: 'leaves' },
        },
        // b1
        {
          say: 'HQ to South\'s loopback, which stands in for South\'s LAN: ten dot two dot zero dot one. Directly, the cost is one plus one: two. Through North, it\'s one plus one plus one: three. Both are OSPF, so the metric decides. Cost two wins, and it\'s the only path HQ installs.',
          cues: { directly1: 'directly', plus1: 'plus', north1: 'north', three1: 'three', decides1: 'decides', wins1: 'wins', installs1: 'installs', loopback1: 'loopback', stands1: 'stands', lan1: 'lan' },
        },
        // b2
        {
          say: 'If the costs tie, the router keeps both. In Lab twenty-six, HQ\'s route to the small network on the cable between North and South showed two via lines with the same cost. That\'s equal-cost multipath, or ECMP: the traffic is shared across both paths.',
          cues: { tie2: 'tie', lab2: 'lab', link2: 'cable', same2: 'same', ecmp2: 'ecmp', shared2: 'shared' },
        },
        // b3
        {
          say: 'Here\'s the trap. A metric only means something inside its own protocol. Take OSPF\'s cost of two, and an EIGRP metric, say one hundred thirty thousand, eight hundred sixteen. They measure completely different things, like kilometres and kilograms. That\'s why administrative distance exists: it decides between protocols, and the metric decides within one.',
          cues: { trap3: 'trap', two3: 'two', sixteen3: 'sixteen', different3: 'different', kilometres3: 'kilometres', between3: 'between', within3: 'within', metric3: 'metric' },
        },
        // b4
        {
          say: 'So here are all three rules, in the order the router uses them. One: longest prefix. Two: for the same prefix, the lowest administrative distance. Three: within one protocol, the lowest metric, and ties share the traffic.',
          cues: { rules4: 'rules', one4: 'one', two4: 'two', r3: 'three#2', ties4: 'ties' },
        },
        // b5 (exam pin)
        { pin: { type: 'exam', at: 'bottom' }, say: 'On the exam: route selection checks prefix length first, and the longest wins, then administrative distance, then metric. Know the distances: connected zero, static one, eBGP twenty, EIGRP ninety, OSPF one hundred ten, RIP one hundred twenty, external EIGRP one seventy, iBGP two hundred, and a floating static, often two fifty.' },
        // b6 (exam pin)
        { pin: { type: 'page', page: 'route-selection', at: 'bottom' }, say: 'Page seven has a route lookup tool. Type any destination, and it shows which routes match and which rule decides. Try it tonight.' },
      ],
    },
    {
      id: 'nat-why',
      title: 'Private addresses on the backup line',
      short: 'Private on the backup',
      page: 'nat-pat',
      visual: { kind: 'anim', name: 'nat-why' },
      beats: [
        // b0
        {
          say: 'Job two: the backup line. Here\'s R1, the main clinic\'s edge router from your clinic file, with its main internet line on the right and the backup on the left. The front desk PC sends a request to WebHost, a web server out on the internet. Today the main line is down, so R1\'s floating static route sends it out the backup.',
          cues: { job0: 'job', r10: 'r1', file0: 'file', mainline: 'main#2', bkline: 'backup#2', front0: 'front', request0: 'request', webhost0: 'webhost', srv0: 'server', down0: 'down', floating0: 'floating', out0: 'out#2' },
          sfx: [['whoosh', 'out0']],
        },
        // b1
        {
          say: 'The request may get there. But look at its source address: one ninety-two dot one sixty-eight dot ten dot eleven, a private address from chapter one point seven. WebHost replies to that address, and no router on the internet, the backup provider included, has a route to private addresses. The reply is lost.',
          cues: { there1: 'there', source1: 'source', private1: 'private', replies1: 'replies', inet1: 'internet', included1: 'included', route1: 'route', lost1: 'lost' },
          sfx: [['buzz', 'lost1']],
        },
        // b2 (r1, split out of b1: the learner's instinct named, Lab 5's route called a lab shortcut; keys kept from b1)
        {
          say: 'You might be thinking: the main line worked without any of this. It did, but only because back in Lab five, the main provider was given a route to the clinic\'s network: a lab shortcut no real provider would take. On the real internet, the main line would need NAT too.',
          cues: { thinking2: 'thinking', worked1: 'worked', given1: 'given', five1: 'five', shortcut2: 'shortcut', real1: 'real#2', nat2: 'nat' },
        },
        // b3 (was b2)
        {
          say: 'So why does R1\'s own traffic get through? R1 sends from its own address on the backup link, one ninety-two dot zero dot two dot two. Like WebHost\'s address, treat it as a real public one. The backup provider is connected to that address, so its replies find their way home.',
          cues: { own2: 'own', link2: 'link', wh2: 'webhosts', documentation2: 'treat', pub2: 'public', connected2: 'connected', home2: 'home', sends2: 'sends', provider2: 'provider' },
        },
        // b4 (was b3)
        {
          say: 'That\'s the fix. If R1 rewrites the front desk\'s packets so they come from one ninety-two dot zero dot two dot two, the replies come back to R1, and R1 rewrites them back. That rewriting is network address translation: NAT.',
          cues: { fix3: 'fix', rewrites3: 'rewrites', come3: 'come', replies3: 'replies', rwb3: 'rewrites#2', translation3: 'translation', nat3: 'nat' },
        },
        // b5 (was b4)
        {
          say: 'NAT has its own words for these addresses, and the exam uses them. Inside means your network, and outside means the internet. Local is an address as seen from inside, and global is how it\'s seen from outside. So the front desk\'s real address is its inside local address. The public address it appears as is its inside global address.',
          cues: { own4: 'own', inside4: 'inside', outside4: 'outside', local4: 'local', global4: 'global', real4: 'real', appears4: 'appears' },
        },
        // b6 (was b5)
        {
          say: 'The server\'s side has names too. Its real public address is the outside global address, and outside local is how it looks from inside, which is usually the same. Inside local and inside global are the two you\'ll use most.',
          cues: { servers5: 'servers', global5: 'global', same5: 'same', most5: 'most', local5: 'local' },
        },
        // b7 (r1, new: the inside-global mix-up named and normalised; teacher M2, lead decision)
        {
          say: 'Here\'s the one people trip on. Inside global sounds as if it belongs to the internet, but it\'s still your front desk PC, just as the internet sees it. Inside or outside says whose device it is; local or global says who\'s looking. If that feels slippery now, that\'s normal: the translation table in a minute makes it concrete.',
          cues: { trip7: 'trip', ig7: 'global', belongs7: 'belongs', front7: 'front', sees7: 'sees', whose7: 'whose', looking7: 'looking', normal7: 'normal', table7: 'table' },
        },
      ],
    },
    {
      id: 'nat-kinds',
      title: 'Three kinds of NAT',
      page: 'nat-pat',
      visual: { kind: 'anim', name: 'nat-kinds' },
      beats: [
        // b0
        {
          say: 'There are three kinds of NAT, and the difference is how many inside devices share each public address. First, static NAT: one to one. One private address always maps to the same public address.',
          cues: { three0: 'three', share0: 'share', static0: 'static', one0: 'one', maps0: 'maps' },
        },
        // b1
        {
          say: 'That\'s for a server the outside must reach at a fixed address. Say the clinic hosted its own booking server: static NAT would give that one server its own public address. It costs one public address per server.',
          cues: { server1: 'server', reach1: 'reach', booking1: 'booking', costs1: 'costs' },
        },
        // b2
        {
          say: 'Second, dynamic NAT: a pool. Inside devices borrow a public address from the pool while they\'re active, and give it back afterwards. A pool of ten addresses, two oh three dot zero dot one thirteen dot ten through dot nineteen, serves ten devices at a time. An eleventh device\'s traffic is dropped until an address is released and times out.',
          cues: { second2: 'second', pool2: 'pool', borrow2: 'borrow', back2: 'back', nineteen2: 'nineteen', ten2: 'ten#3', eleventh2: 'eleventh', released2: 'released', active2: 'active', addresses2: 'addresses', through2: 'through' },
        },
        // b3
        {
          say: 'Third, port address translation, PAT, also called NAT overload. Many inside devices share one public address at the same time, and the router tells their conversations apart by port number. This is what nearly every home and office router does.',
          cues: { third3: 'third', overload3: 'overload', many3: 'many', port3: 'port#2', home3: 'home', share3: 'share', conversations3: 'conversations', time3: 'time' },
        },
        // b4
        {
          say: 'So: static is one to one, dynamic borrows from a pool, and PAT is many to one, told apart by ports. On the backup line, R1 runs PAT on its one address, one ninety-two dot zero dot two dot two.',
          cues: { static4: 'static', dynamic4: 'dynamic', many4: 'many', r14: 'r1', address4: 'address' },
        },
      ],
    },
    {
      id: 'pat-table',
      title: 'Two PCs, one address',
      page: 'nat-pat',
      visual: { kind: 'anim', name: 'pat-table' },
      beats: [
        // b0
        {
          say: 'Let\'s watch PAT keep two conversations apart. The front desk PC and the exam room PC both open a page on WebHost at the same time.',
          cues: { conversations0: 'conversations', front0: 'front', exam0: 'exam', webhost0: 'webhost', time0: 'time' },
        },
        // b1
        {
          say: 'The front desk sends from one ninety-two dot one sixty-eight dot ten dot eleven, source port forty-nine two hundred, to WebHost on port four forty-three. R1 rewrites the source to one ninety-two dot zero dot two dot two, keeps port forty-nine two hundred, and writes the pair into its translation table.',
          cues: { sends1: 'sends', port1: 'port', fortythree1: 'fortythree', rewrites1: 'rewrites', keeps1: 'keeps', table1: 'table' },
        },
        // b2 (spoken guess G2, answered in b3)
        {
          say: 'Now the exam room PC sends from dot twelve. And by chance, it also picked source port forty-nine two hundred. So here\'s my question for you. R1 can\'t use one ninety-two dot zero dot two dot two, port forty-nine two hundred, twice. What does it do?',
          cues: { twelve2: 'twelve', chance2: 'chance', question2: 'question', twice2: 'twice', do2: 'do', use2: 'use', port2b: 'port#2' },
          predict: { id: 'g2-pat-port', q: 'R1 can\'t use 192.0.2.2 port 49200 twice. What does it do?', options: ['It picks a different outside port: 49201', 'It drops the exam room PC\'s request', 'It uses a second public address', 'It waits until the front desk\'s connection ends'], answer: 0, reveal: 'Same outside address, a different outside port: 192.0.2.2:49201. The port keeps each row unique.' },
        },
        // b3
        {
          say: 'It picks a different free outside port, here forty-nine two oh one. Source one ninety-two dot zero dot two dot two, port forty-nine two oh one, goes into the second row. If you saw that the port is what has to stay unique, you\'ve got the whole idea of PAT.',
          cues: { different3: 'different', port3: 'port', source3: 'source', row3: 'row', unique3: 'unique', port3b: 'port#2' },
        },
        // b4
        {
          say: 'Now the replies. WebHost answers both at the same public address, one to port forty-nine two hundred and the other to forty-nine two oh one. R1 looks up each port in its table, rewrites the destination back, and sends one reply to the front desk and the other to the exam room. Job two, done.',
          cues: { replies4: 'replies', looks4: 'looks', rewrites4: 'rewrites', front4: 'front', exam4: 'exam', done4: 'done', both4: 'both', address4: 'address', other4: 'other' },
          sfx: [['chime', 'done4']],
        },
        // b5
        {
          say: 'Read the table one row at a time. Inside local is each PC\'s real address and port. Inside global is what the internet sees. Outside is the server. Every row is one conversation, and the port column is what keeps the rows apart.',
          cues: { row5: 'row', local5: 'local', global5: 'global', outside5: 'outside', conversation5: 'conversation', apart5: 'apart' },
        },
        // b6
        {
          say: 'In Lab twenty-seven, WebHost sits behind the main provider, so the backup provider\'s test server, one ninety-two dot zero dot two dot two hundred, stands in for it. You\'ll give R1 a short list of the inside addresses to translate, and read this table with show ip nat translations. Pings have no port, so ICMP\'s query ID plays the part of the port.',
          cues: { lab6: 'lab', main6: 'main', test6: 'test', internet6: 'stands', list6: 'list', table6: 'table', translations6: 'translations', port6: 'port', id6: 'id' },
        },
      ],
    },
    {
      id: 'nat-limits',
      title: 'Inbound, and what NAT isn\'t',
      short: 'What NAT isn\'t',
      page: 'nat-pat',
      visual: { kind: 'anim', name: 'nat-limits' },
      beats: [
        // b0
        {
          say: 'One gap in PAT: it only handles conversations that start inside. A request that arrives from the internet matches no row, so R1 has nowhere to send it.',
          cues: { gap0: 'gap', inside0: 'inside', arrives0: 'arrives', row0: 'row', nowhere0: 'nowhere' },
        },
        // b1
        {
          say: 'To let the outside start a connection to an inside server, you add a fixed rule: traffic to R1\'s public address on TCP port four forty-three goes to port four forty-three on the records server, one ninety-two dot one sixty-eight dot ten dot ten. That\'s port forwarding: static NAT for one port.',
          cues: { outside1: 'outside', server1: 'server', rule1: 'rule', public1: 'public', f43b: 'fortythree#2', records1: 'records', ten1e: 'ten#2', forwarding1: 'forwarding' },
        },
        // b2
        {
          say: 'And one myth to drop. NAT hides your inside addresses, so people often call it a security feature. But NAT isn\'t a firewall: hiding an address isn\'t the same as checking traffic against rules. Keep a real firewall.',
          cues: { myth2: 'myth', hides2: 'hides', firewall2: 'firewall', rules2: 'rules', real2: 'real', security2: 'security' },
        },
        // b3
        {
          say: 'NAT has other costs, too. It breaks the idea that an address means the same thing everywhere, so some protocols need workarounds: voice over IP, IPsec without the NAT traversal from chapter one point four, and peer-to-peer apps. And logs on the outside show only the shared address, not which PC it was.',
          cues: { costs3: 'costs', voice3: 'voice', ipsec3: 'ipsec', peertopeer3: 'peertopeer', logs3: 'logs', everywhere3: 'everywhere', workarounds3: 'workarounds', shared3: 'shared', idea3: 'idea' },
        },
        // b4
        {
          say: 'And IPv6, from chapter one point eight, has so many addresses that it doesn\'t need NAT to share them.',
          cues: { ipv64: 'ipv6', share4: 'share', addresses4: 'addresses' },
        },
        // b5 (exam pin)
        { pin: { type: 'exam', at: 'top' }, say: 'On the exam: static NAT is one to one, dynamic NAT borrows from a pool, and PAT is many to one, by port. Port forwarding lets the outside reach an inside server. NAT hides addresses, but it isn\'t a firewall.' },
      ],
    },
    {
      id: 'stick-why',
      title: 'Three subnets, one cable',
      short: 'Three subnets',
      page: 'subinterfaces',
      visual: { kind: 'anim', name: 'stick-why' },
      beats: [
        // b0
        {
          say: 'That\'s routes and NAT done, and we\'re past halfway through today\'s class. If the NAT words are still settling, that\'s normal: Lab twenty-seven\'s translation table is where they click. Job three: the new building. In Lab twenty-one, back in chapter one point seven, you carved its block into three subnets and gave each one its own router port and cable: staff, exam rooms, and lab equipment.',
          cues: { done0: 'done', halfway0: 'halfway', normal0: 'normal', click0: 'click', job0: 'job', subnets0: 'subnets', port0: 'port', staff0: 'staff', rooms0: 'rooms', equipment0: 'equipment', building0: 'building', lab0: 'lab#2', carved0: 'carved' },
        },
        // b1
        {
          say: 'That works for three. But a building with ten departments would need ten router ports and ten cables. The answer is a switch with VLANs: separate networks inside one switch, which chapter two point two covers in depth.',
          cues: { three1: 'three', ports1: 'ten#2', switch1: 'switch', vlans1: 'vlans', depth1: 'depth', separate1: 'separate' },
        },
        // b2
        {
          say: 'A switch has two kinds of port. An access port belongs to one VLAN and sends ordinary frames to the PC plugged into it. The PC never knows VLANs exist.',
          cues: { kinds2: 'kinds', access2: 'access', ordinary2: 'ordinary', exist2: 'exist', plugged2: 'plugged' },
        },
        // b3
        {
          say: 'A trunk port carries many VLANs over one cable. On a trunk, the switch adds a four-byte eight oh two dot one Q tag to each frame from these VLANs, holding its VLAN number, so the far end knows which network the frame belongs to. Before delivering a frame out an access port, the switch removes the tag again.',
          cues: { trunk3: 'trunk', tag3: 'tag', number3: 'number', removes3: 'removes', many3: 'many', adds3: 'adds', far3: 'far', belongs3: 'belongs', delivering3: 'delivering' },
        },
      ],
    },
    {
      id: 'subifs',
      title: 'Subinterfaces',
      page: 'subinterfaces',
      visual: { kind: 'anim', name: 'subifs' },
      beats: [
        // b0
        {
          say: 'Now the router\'s side. Connect it to the switch with one trunk, and split its one physical port into subinterfaces: logical interfaces named like G zero slash zero dot ten, dot twenty and dot thirty.',
          cues: { routers0: 'routers', trunk0: 'trunk', split0: 'split', ten0: 'ten', twenty0: 'twenty', thirty0: 'thirty', subinterfaces0: 'subinterfaces', logical0: 'logical' },
        },
        // b1
        {
          say: 'Each subinterface is told which VLAN tag it handles. Encapsulation dot one Q ten means: accept and send frames tagged with VLAN ten. Then it gets an IP address, and that address becomes the VLAN\'s default gateway.',
          cues: { tag1: 'tag', encapsulation1: 'encapsulation', accept1: 'accept', address1: 'address', gateway1: 'gateway', send1: 'send' },
        },
        // b2
        {
          say: 'The number after the dot is only a name. By habit it matches the VLAN, but the encapsulation command is what really ties a subinterface to its VLAN.',
          cues: { name2: 'name', habit2: 'habit', ties2: 'ties' },
        },
        // b3
        {
          say: 'The whole plan fits in one table. Dot ten: VLAN ten, staff, one seventy-two dot sixteen dot forty dot one, slash twenty-five. Dot twenty: VLAN twenty, exam rooms, dot one twenty-nine, slash twenty-six. Dot thirty: VLAN thirty, lab equipment, dot one ninety-three, slash twenty-seven. Each address is the gateway the PCs already use.',
          cues: { table3: 'table', staff3: 'staff', rooms3: 'rooms', equipment3: 'equipment', already3: 'already', twentyfive3: 'twentyfive', v20: 'vlan#2', twentyseven3: 'twentyseven', gateway3: 'gateway' },
        },
        // b4
        {
          say: 'One physical port, one cable, three networks. This design is called router on a stick. In Lab twenty-eight you\'ll build exactly this, and in Packet Tracer\'s simulation mode you can see the VLAN number in each frame\'s tag.',
          cues: { port4: 'port', cable4: 'cable', networks4: 'networks', stick4: 'stick', lab4: 'lab', tag4: 'tag', build4: 'build', simulation4: 'simulation', number4: 'number' },
        },
      ],
    },
    {
      id: 'stick-walk',
      title: 'Up the trunk and back down',
      short: 'Up the trunk',
      page: 'subinterfaces',
      visual: { kind: 'anim', name: 'stick-walk' },
      beats: [
        // b0
        {
          say: 'Let\'s follow one ping. StaffPC, in VLAN ten, pings LabPC, in VLAN thirty. LabPC is on another network, so StaffPC sends the packet to its gateway, one seventy-two dot sixteen dot forty dot one.',
          cues: { ping0: 'ping', ten0: 'ten', thirty0: 'thirty', network0: 'network', gateway0: 'gateway' },
        },
        // b1
        {
          say: 'One: the switch tags the frame VLAN ten and sends it up the trunk. The router receives it on G zero slash zero dot ten.',
          cues: { one1: 'one', tags1: 'tags', trunk1: 'trunk', receives1: 'receives' },
        },
        // b2
        {
          say: 'Two: the router looks up LabPC\'s address. The longest match is its connected network, one seventy-two dot sixteen dot forty dot one ninety-two, slash twenty-seven, on dot thirty. So it routes the packet out G zero slash zero dot thirty.',
          cues: { two2: 'two', looks2: 'looks', longest2: 'longest', routes2: 'routes', connected2: 'connected', twentyseven2: 'twentyseven', thirty2: 'thirty' },
        },
        // b3
        {
          say: 'Three: dot thirty tags it VLAN thirty and sends it back down the same cable. Four: the switch removes the tag and delivers the frame out LabPC\'s access port.',
          cues: { three3: 'three', tags3: 'tags', down3: 'down', four3: 'four', removes3: 'removes', delivers3: 'delivers' },
        },
        // b4
        {
          say: 'So every packet routed between VLANs crosses the trunk twice, up and back down, and every VLAN shares that one link\'s bandwidth. That\'s router on a stick\'s trade-off. It saves ports and cables, and it suits a small site like the new building. Job three, done.',
          cues: { twice4: 'twice', shares4: 'shares', tradeoff4: 'tradeoff', saves4: 'saves', done4: 'done', routed4: 'routed', suits4: 'suits', building4: 'building' },
          sfx: [['chime', 'done4']],
        },
        // b5
        {
          say: 'Bigger sites route between VLANs inside a layer three switch instead, with a virtual interface for each VLAN, called an SVI. That\'s chapter two point two. And subinterfaces aren\'t only for VLANs: one physical link to a provider can carry separate connections to several sites, one subinterface each.',
          cues: { layer5: 'layer', svi5: 'svi', wan5: 'provider', sites5: 'sites#2', virtual5: 'virtual', subinterfaces5: 'subinterfaces' },
        },
      ],
    },
    {
      id: 'fhrp-why',
      title: 'One gateway, one weak point',
      short: 'One weak point',
      page: 'fhrp',
      visual: { kind: 'anim', name: 'fhrp-why' },
      beats: [
        // b0
        {
          say: 'Job four: the staff network can\'t go down. Every PC has exactly one default gateway address. StaffPC\'s gateway, on NewBldg, is one seventy-two dot sixteen dot forty dot one. If NewBldg fails, every staff PC is cut off.',
          cues: { job0: 'job', gateway0: 'gateway', newbldg0: 'newbldg', fails0: 'fails', off0: 'off', staff0: 'staff', pc0: 'pc', staffpcs0: 'staffpcs' },
          sfx: [['buzz', 'fails0']],
        },
        // b1
        {
          say: 'So add a second router, BldgR2, on the same network. Does that fix it? Not by itself. The PCs still send everything to dot one, and nobody told them about the new router. The gateway is still a single point of failure.',
          cues: { second1: 'second', itself1: 'itself', everything1: 'everything', told1: 'told', failure1: 'failure', bldgr21: 'bldgr2', network1: 'network', gateway1: 'gateway' },
        },
        // b2
        {
          say: 'You could change every PC\'s gateway by hand after a failure. Nobody wants that at two in the morning. What we need is a gateway address that doesn\'t belong to either router.',
          cues: { hand2: 'hand', morning2: 'morning', either2: 'either' },
        },
      ],
    },
    {
      id: 'vip',
      title: 'A virtual IP, and a virtual MAC',
      short: 'Virtual IP and MAC',
      page: 'fhrp',
      visual: { kind: 'anim', name: 'fhrp-vip' },
      beats: [
        // b0
        {
          say: 'That\'s what a first hop redundancy protocol, an FHRP, does. Two routers share one virtual IP address, a VIP, and the PCs use the VIP as their gateway. Here, the VIP is one seventy-two dot sixteen dot forty dot one, the address the PCs already have.',
          cues: { fhrp0: 'fhrp', share0: 'share', vip0: 'vip', already0: 'already', gateway0: 'gateway', here0: 'here', addr0: 'address#2', sixteen0: 'sixteen' },
        },
        // b1
        {
          say: 'Each router keeps its own real address too. In Lab twenty-eight, NewBldg\'s subinterface moves from dot one to dot one twenty-five, and BldgR2 gets dot one twenty-six. That frees dot one to become the virtual address, without touching a single PC.',
          cues: { real1: 'real', moves1: 'moves', twentysix1: 'twentysix', frees1: 'frees', pc1: 'pc', bldgr21: 'bldgr2' },
        },
        // b2
        {
          say: 'Why share a virtual MAC address too? Remember ARP: a PC asks once for its gateway\'s MAC address, then caches it. If that MAC belonged to NewBldg\'s own port, the PCs\' caches would keep sending to the dead router after a failure. So the routers share a virtual MAC as well, and it moves with the VIP.',
          cues: { mac2: 'mac', arp2: 'arp', caches2: 'caches', dead2: 'dead', moves2: 'moves', belonged2: 'belonged', share2: 'share#2', caches2b: 'caches#2' },
        },
        // b3
        {
          say: 'One router, the active router, answers for the VIP and forwards the PCs\' traffic. The other is the standby: it listens, and waits. The PCs never need to know which is which.',
          cues: { active3: 'active', forwards3: 'forwards', standby3: 'standby', listens3: 'listens', which3: 'which' },
        },
      ],
    },
    {
      id: 'hsrp',
      title: 'Election, failover and preemption',
      short: 'HSRP failover',
      page: 'fhrp',
      visual: { kind: 'anim', name: 'hsrp-time' },
      beats: [
        // b0
        {
          say: 'Here\'s how Cisco\'s version, HSRP, picks the active router and fails over. Both routers join group one with the same VIP. They elect the router with the higher priority, a number from zero to two fifty-five that defaults to one hundred.',
          cues: { hsrp0: 'hsrp', group0: 'group', priority0: 'priority', zero0: 'zero', hundred0: 'hundred', elect0: 'elect' },
        },
        // b1
        {
          say: 'In Lab twenty-eight, you\'ll give NewBldg a priority of one hundred ten, so it wins. If the priorities tied, the higher real address would win instead, and that would be BldgR2, at dot one twenty-six. So always set the priority on the router you want active.',
          cues: { ten1: 'ten', wins1: 'wins', tied1: 'tied', bldgr21: 'bldgr2', active1: 'active', lab1: 'lab', always1: 'always' },
        },
        // b2
        {
          say: 'Both routers send a hello every three seconds, and BldgR2 listens for NewBldg\'s. Now watch the clock. NewBldg dies, and the hellos stop. BldgR2 waits for the hold time, ten seconds with no hello by default, before it decides the active router is gone.',
          cues: { hello2: 'hello', three2: 'three', clock2: 'clock', dies2: 'dies', stop2: 'stop', hold2: 'hold', gone2: 'gone', sec2b: 'seconds#2', decides2: 'decides' },
          sfx: [['buzz', 'dies2']],
        },
        // b3
        {
          say: 'At the hold time, BldgR2 becomes active. It takes over the VIP and the virtual MAC, and sends a gratuitous ARP: an unrequested ARP reply, broadcast, so the switch learns which port the virtual MAC now lives behind.',
          cues: { active3: 'active', takes3: 'takes', gratuitous3: 'gratuitous', switch3: 'switch', behind3: 'behind' },
        },
        // b4
        {
          say: 'From StaffPC\'s side, a few pings time out, then the replies come back. Its gateway is still dot one, and its ARP cache still holds the same virtual MAC. It never noticed which router answered. Job four, done.',
          cues: { pings4: 'pings', back4: 'back', gateway4: 'gateway', cache4: 'cache', done4: 'done', noticed4: 'noticed' },
          sfx: [['chime', 'done4']],
        },
        // b5 (spoken guess G3, answered in b6)
        {
          say: 'Now NewBldg comes back. Here\'s my question. Preemption is the setting that lets a higher-priority router take back the active role, and in HSRP it\'s off by default. With it off, who\'s active now?',
          cues: { back5: 'back', preemption5: 'preemption', off5: 'off', now5: 'now#2', higherpriority5: 'higherpriority', role5: 'role' },
          predict: { id: 'g3-preempt', q: 'NewBldg, priority 110, comes back. Preemption is off. Who\'s active now?', options: ['BldgR2 stays active', 'NewBldg takes over, because 110 is higher', 'Both routers are active'], answer: 0, reveal: 'Without preemption the backup keeps the job until it fails too, and in HSRP preemption is off by default.' },
        },
        // b6
        {
          say: 'BldgR2 stays active, even though NewBldg has the higher priority. Without preemption, the backup keeps the job until it fails too. If you remembered that the default is off, well spotted: that\'s an exam favourite.',
          cues: { stays6: 'stays', higher6: 'higher', fails6: 'fails', off6: 'off' },
        },
        // b7
        {
          say: 'With preempt on, which is what you\'ll set on NewBldg in the lab, NewBldg takes the active role back as soon as it returns. You want that when the main router is the better one, say with a faster uplink.',
          cues: { on7: 'on', back7: 'back', faster7: 'faster', lab7: 'lab', returns7: 'returns', main7: 'main', better7: 'better' },
        },
      ],
    },
    {
      id: 'fhrp-kinds',
      title: 'Three FHRPs, and VIPs elsewhere',
      short: 'Three FHRPs',
      page: 'fhrp',
      visual: { kind: 'anim', name: 'fhrp-kinds' },
      beats: [
        // b0
        {
          say: 'HSRP isn\'t the only FHRP. There are three names to know. HSRP is Cisco\'s, with an active and a standby router, and preemption off by default.',
          cues: { only0: 'only', three0: 'three', hsrp0: 'hsrp#2', active0: 'active', preemption0: 'preemption' },
        },
        // b1
        {
          say: 'VRRP is the open standard, so it works across vendors. Its routers are called master and backup, and newer documents say active and backup. Preemption is on by default.',
          cues: { vrrp1: 'vrrp', vendors1: 'vendors', newer1: 'newer', on1: 'on' },
        },
        // b2
        {
          say: 'GLBP is Cisco\'s too, but it shares the load. Several routers forward for the same VIP, each with its own virtual MAC, instead of leaving the standby idle.',
          cues: { glbp2: 'glbp', load2: 'load', mac2: 'mac', idle2: 'idle', several2: 'several' },
        },
        // b3
        {
          say: 'A VIP isn\'t only for gateways. Any address that isn\'t tied to one physical device is a virtual IP. You met another one in chapter one point two: the load balancer in front of the booking site. Customers connect to its VIP, and it hands each connection to a healthy server.',
          cues: { gateways3: 'gateways', device3: 'device', booking3: 'booking', customers3: 'customers', healthy3: 'healthy', virtual3: 'virtual', met3: 'met', balancer3: 'balancer' },
        },
        // b4
        {
          say: 'Here\'s a picture for the whole idea: a hospital\'s on-call phone number. Patients always call the same number. Whichever doctor is on call carries the phone, and if that doctor becomes unavailable, the phone is handed to the backup. The number is the VIP, the doctor carrying the phone is the active router, and the backup doctor is the standby.',
          cues: { oncall4: 'oncall', doctor4: 'doctor', backup4: 'backup', num4: 'vip', active4: 'active', standby4: 'standby', carries4: 'carries', unavailable4: 'unavailable', handed4: 'handed' },
        },
        // b5
        {
          say: 'Where it breaks: a hand-off waits for a person to notice. Routers notice by themselves when the hellos stop, and announce the change with that gratuitous ARP.',
          cues: { breaks5: 'breaks', person5: 'person', routers5: 'routers', hellos5: 'hellos', arp5: 'arp' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam', at: 'bottom' }, say: 'On the exam: an FHRP gives hosts a virtual gateway that survives a router failure. HSRP: Cisco, active and standby. VRRP: the open standard, master and backup. GLBP: Cisco, and it shares the load. A VIP is any address not tied to one device.' },
      ],
    },
    {
      id: 'one-trip',
      title: 'One packet, end to end',
      short: 'One packet',
      page: 'compare',
      visual: { kind: 'anim', name: 'one-trip' },
      beats: [
        // b0
        {
          say: 'Let\'s put the whole class together with one packet. Dana\'s plan for next year is to cable the new building to R1, at the main clinic. Picture that day, with the main internet line down again. StaffPC opens a page on WebHost.',
          cues: { together0: 'together', plan0: 'plan', down0: 'down', webhost0: 'webhost', cable0: 'cable', picture0: 'picture' },
        },
        // b1
        {
          say: 'Stop one, the gateway, in the new building\'s network. StaffPC sends to its gateway, the VIP, dot one. NewBldg is active, so NewBldg forwards it. If NewBldg had failed, BldgR2 would have answered at the same address.',
          cues: { stop1: 'stop', vip1: 'vip', forwards1: 'forwards', bldgr21: 'bldgr2', buildings1: 'buildings' },
        },
        // b2
        {
          say: 'Stop two, the route. NewBldg\'s only match for WebHost is its default route, toward R1. At R1, in the main clinic, the main default route left the table when R1\'s main interface went down, so the floating static, distance two fifty, has floated in. It carries the packet to the backup line.',
          cues: { stop2: 'stop', match2: 'match', r12: 'r1', left2: 'left', floating2: 'floating', carries2: 'carries', clinic2: 'clinic' },
        },
        // b3
        {
          say: 'Stop three, the translation, still at R1. The new building\'s addresses are private too, so they\'re added to the list of inside addresses R1 translates. On the way out the backup line, PAT rewrites the source, one seventy-two dot sixteen dot forty dot two, to R1\'s own address, one ninety-two dot zero dot two dot two, with a port of its own, and records the row. WebHost\'s reply comes back to that address and port, and R1 sends it home to StaffPC.',
          cues: { stop3: 'stop', private3: 'private', list3: 'list', rewrites3: 'rewrites', records3: 'records', reply3: 'reply', home3: 'home', r13: 'r1', backup3: 'backup', pat3b: 'pat', own3: 'own', port3a: 'port', source3: 'source' },
          sfx: [['chime', 'home3']],
        },
        // b4
        {
          say: 'Gateway, route, translation. Three decisions on three different devices, and StaffPC never saw any of them.',
          cues: { gateway4: 'gateway', route4: 'route', translation4: 'translation', never4: 'never' },
        },
      ],
    },
    {
      id: 'final',
      title: 'Dana\'s whiteboard, done',
      short: 'The board, done',
      page: 'compare',
      visual: { kind: 'anim', name: 'rs-final' },
      beats: [
        // b0
        {
          say: 'Back to Dana\'s whiteboard. Which route wins for ten dot one dot two dot five? The OSPF slash twenty-four, because longest prefix comes first. Why couldn\'t the front desk use the backup line? Private addresses can\'t come home, so PAT shares R1\'s address. One cable for three networks: subinterfaces on a trunk. And the second router: an FHRP\'s virtual gateway.',
          cues: { back0: 'back', twentyfour0: 'twentyfour', pat0: 'pat', subinterfaces0: 'subinterfaces', fhrps0: 'fhrps', route0: 'route', ospf0: 'ospf', longest0: 'longest', front0: 'front', private0: 'private' },
        },
        // b1
        {
          say: 'Five look-alikes cost the most points. Distance ranks sources for the same prefix; the metric ranks paths inside one protocol. A longer prefix always beats a lower distance. Dynamic NAT lends each active device its own address from a pool; PAT shares one by port. HSRP is Cisco\'s; VRRP is the open standard. And a subinterface lives on a router; an SVI is a VLAN\'s interface inside a switch, which is how a layer three switch routes between VLANs.',
          cues: { lookalikes1: 'lookalikes', distance1: 'distance', longer1: 'longer', dynamic1: 'dynamic', hsrp1: 'hsrp', subinterface1: 'subinterface', metric1: 'metric', dist1b: 'distance#2', pat1: 'pat', vrrp1: 'vrrp', svi1: 'svi', l3b1: 'three' },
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
        ...CHAPTER_2_1_MAP,
        current: 1,
        doneParts: true,
        doneCues: ['d1', 'd2', 'd3', 'd4'],
        brightenCues: { learn0: 0 },
        // the 1.8 settled form: the chapter isn't done before the quiz; both under Part 1's compact card on phones (as
        // built, Part 2's card ends ≈ y 484 and the compact card spans ≈ 500–562, so the plan's 470 / 506 sat on both cards'
        // edges: moved to 596 / 632)
        chapterPill: { text: 'Both classes ✓', cue: 'ch', at: [690, 420], pAt: [270, 596] },
        tags: [{ text: 'quiz → chapter done', cue: 'quiz0', at: [690, 456], pAt: [270, 632] }],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map, complete. Last class: how routers learn routes. Today: choosing a route, NAT and PAT, router on a stick, and sharing the gateway. That\'s both classes of chapter two point one. The quiz finishes it.',
          cues: { here: 'map', learn0: 'learn', d1: 'choosing', d2: 'nat', d3: 'stick', d4: 'sharing', ch: 'classes', quiz0: 'quiz' },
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
        rowCues: ['p', 'l27', 'l28', 'quiz', 'next'],
        previewRows: true,
        sub: { d: 'Before the next chapter · about 3 hours over 3 evenings', p: 'About 3 hours · 3 evenings' },
        subCue: 'evenings0',
        // the pages row's text is pagesDesc alone (desktop one line, phone two)
        // round 1: evening 2 reads page ten (router on a stick, the lab's first half) before page nine
        pagesDesc: [['Evening 1 · p7–8', 'p'], ['try the p7 tool', 'tool0'], ['Evening 2 · p10 → p9', 'nine2'], ['Evening 3 · p11', 'eleven3']],
        // b4 «switching»: the "Next class" row's description types
        lineCues: { l27: { desc: 'd27', opens: 'o27' }, l28: { desc: 'd28', opens: 'o28' }, next: { desc: 'switching4' } },
        labDesc: { 'ch2-1-two-doors': 'Evening 1 · backup + PAT', 'ch2-1-one-cable-two-routers': 'Evening 2 · trunk + HSRP' },
        // round 1: rowGlyphs dropped (desktop drew only Lab 28's, phones only Lab 27's, and neither was explained)
        rowDesc: {
          // round 1 («copy»): desktop only; the phone row keeps labDesc (≤ 30 characters)
          l27: { d: 'Evening 1 · backup + PAT · save a copy first' },
          quiz: { d: 'Evening 3 · on the chapter\'s last page', p: ['Evening 3 · last page of the chapter', '80% finishes the chapter'] },
          next: { d: 'Switching Technologies and Features', p: 'Switching technologies' },
        },
        // plan SHOW: the rows that pulse or glow on their words
        rowPulse: { eight0: 'p', copy1: 'l27', floating1: 'l27', table1: 'l27', nine2: 'p', page2: 'p', half2: 'l28', stick2: 'l28', twentyone2: 'l28', vip2: 'l28', fail2: 'l28', eleven3: 'p', eighty3: 'quiz', done3: 'quiz', there4: 'next' },
        footNote: {
          // round 1: the full file names (≈ 800 units on desktop, from x 64; phone three lines ≤ 31 characters)
          d: 'Keep brightwater-2-1-backup.pkt and brightwater-2-1-stick.pkt: 2.2 and 2.3 open them',
          p: ['Keep brightwater-2-1-backup.pkt', 'and brightwater-2-1-stick.pkt:', 'chapters 2.2 and 2.3 open them'],
          cue: 'keep',
          glowCue: 'open4',
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is about three hours, so spread it over three evenings. Evening one: read pages seven and eight, on choosing routes and on NAT, and try the route lookup tool on page seven.',
          cues: { class0: 'class', homework0: 'homework', evenings0: 'evenings', p: 'seven', eight0: 'eight', tool0: 'tool' },
        },
        // b1
        {
          say: 'Then Lab twenty-seven, Two Doors to the Internet, about fifty minutes, the same evening. It opens the dual-stack file Lab twenty-three saved, and its first step saves a copy under a new name, so that file stays safe. You\'ll add the floating backup route, watch the front desk\'s replies get lost, fix them with PAT, and read the translation table.',
          cues: { l27: 'twentyseven', d27: 'fifty', o27: 'opens', copy1: 'copy', floating1: 'floating', lost1: 'lost', pat1: 'pat', table1: 'table' },
        },
        // b2
        {
          say: 'Evening two: read pages nine and ten, on first hop redundancy and subinterfaces. Page ten, router on a stick, is the lab\'s first half, so you can read it first. Then Lab twenty-eight, One Cable, Two Routers, about sixty-five minutes. It opens the new building\'s file from Lab twenty-one. You\'ll build router on a stick, add BldgR2 behind the VIP, then shut NewBldg\'s staff subinterface and watch the VIP move.',
          cues: { nine2: 'nine', subif2: 'subinterfaces', page2: 'page', half2: 'half', l28: 'twentyeight', d28: 'sixtyfive', o28: 'opens', stick2: 'stick#2', move2: 'move', twentyone2: 'twentyone', vip2: 'VIP', fail2: 'shut' },
        },
        // b3
        {
          say: 'Evening three: page eleven, the chapter\'s quick reference and look-alikes, then the chapter quiz. Score eighty percent, and chapter two point one is done.',
          cues: { eleven3: 'eleven', quiz: 'quiz', eighty3: 'eighty', done3: 'done' },
        },
        // b4
        {
          say: 'Keep the files these labs save. The next two chapters\' labs open them. Next class is chapter two point two: switching, where VLANs, trunks and SVIs get the full treatment. I\'ll see you there.',
          cues: { keep: 'keep', open4: 'open', next: 'next#2', switching4: 'switching', there4: 'there', treatment4: 'treatment' },
        },
      ],
    },
  ],
}

export default LESSON_2_1B
