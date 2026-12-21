// Narrated video lesson for chapter 2.1 (Routing technologies), PART 1 of 2: "How routers learn routes" (chapter pages
// 1–6: routing-basics, static-routing, dynamic-routing, ospf, eigrp, bgp). An ORIGINAL script written for listening, in
// the teacher voice, following the version 2 template documented at the top of ch-1-1-lesson.js. Part 2 ("Choosing,
// translating, and sharing the gateway", pages 7–11) is ch-2-1b-lesson.js.
//
// SOURCE OF TRUTH: the approved video plan, docs/video-plans/network-plus-2-1.md (APPROVED v3), which also holds the
// sections both parts share (the chapter map, the learning path, the class-plan intro, the shared components in
// np-2-1.js and the component changes). This file is GENERATED from the plan by the scratchpad generator (l21/L/gen_p1.py):
// every `say` is the plan's SAY line word for word (exam pins included), and every cue comes from its SHOW lines («word»
// → key = the word lower-cased with everything but letters and digits removed PLUS the beat number, «word#2» = its second
// occurrence in the beat (key + 'k2'), «word→key» = an explicit key; keys are unique within a scene: the chapter's
// convention for both parts). Change the plan first, then this file; the `// bN` comment above each beat is the plan's
// beat label. `visual` holds the per-scene data the plan gives as data (the title, map, class-plan and homework options,
// match cuts); the scene builders draw the rest from the plan's SHOW lines.
// Animation components: src/components/guide/lessonAnims/np-2-1.js (the drawings both parts share: routerGeo +
// ClinicRouters, RouteTable, RouteLine, AdLadder), np-2-1a.js (open, table, sources, route-line, static, floating,
// dynamic, families, ospf) and np-2-1b.js (cost, heal, areas, eigrp, dual, bgp, bgp-bw, final); title, map, plan, next1
// and homework1 are teach.js scenes.
//
// Story: every route between Brightwater's three clinics, HQ, North and South, was typed by hand. The HQ–South link
// fails: with static routes South goes dark from HQ; with OSPF the routers tell each other and within seconds HQ's route
// reads O 10.2.0.1/32 [110/3] via 172.16.1.2, through North. The question "Why did 2 become 3?" docks at the end of the
// open and is answered in heal (the payoff). Three spoken guesses, each answered aloud in the next beat and carried as the
// plan's `predict` object (pauses stay off by default): route-line b2 → b3 (G1), heal b0 → b1 (G2), dual b5 → b6 (G3).
//
// Scenes (22, 149 beats, 5,669 words): open (link-fails) · title (title-icons) · map (part-map, two parts) · plan
// (class-plan intro, all 8 rows) · table (route-table-intro) · sources (route-sources) · route-line (exam pin) · static
// (static-routes) · floating (floating-static, match cut, exam pin) · dynamic (dyn-steps) · families (proto-families, exam
// pin) · ospf (ospf-steps) · cost (ospf-cost) · heal (ospf-heal, match cut) · areas (ospf-areas, exam pin) · eigrp
// (eigrp-basics) · dual (eigrp-dual, match cut, exam pin) · bgp (bgp-as) · bgp-bw (bgp-brightwater, exam pin) · final
// (final-2-1) · next1 (part-map closing) · homework1 (class-plan homework + labPanel, Lab 26). Sound effects (plan
// Conventions): `buzz` the real failures (open `down1`, `down3`; floating `down4`; heal `answer1`; dual `cut7`), `whoosh`
// the LSA floods (open `tell3`, ospf `lsas5`, heal `lsas1`), `tick` the cost chips and the "+1" additions (cost b4, b5),
// `pop` heal's ✓ (`does2`), `chime` payoffs only (heal `three1` and `two3`, dual `right6`, next1 `done0`). Not recorded
// yet: no audio module (lessons.js registers the bare lesson as a draft).

// The chapter map both parts share (plan "Shared sections → The chapter map"); Part 2 imports it. Both parts' items are
// in their teaching order (Part 2 teaches router on a stick before FHRP). `minutes` are the recorded lengths (35.5 / 29.9 min of narration) (plan
// "Length": ≈ 37 min for Part 1, ≈ 31.6 for Part 2 at 152 wpm); replace them with the recorded lengths (the part-map
// shows them on each map scene's minutes cue).
export const CHAPTER_2_1_MAP = {
  chapter: 'Chapter 2.1 · Routing',
  parts: [
    {
      title: 'How routers learn routes',
      short: 'How routers learn routes',
      minutes: 36,
      items: ['Reading a route', 'Static and floating static', 'How routers share routes', 'OSPF', 'EIGRP', 'BGP'],
    },
    {
      title: 'Choosing, translating, and sharing the gateway',
      short: 'Choosing, translating, sharing',
      minutes: 30,
      items: ['Choosing a route', 'NAT and PAT', 'Router on a stick', 'Sharing the gateway (FHRP)'],
    },
  ],
}

// what each lab is for, as the class plan says it (plan "Shared sections → The learning path"; ≤ 30 characters,
// phone-safe; both class-plan intros use it)
export const LAB_DESC_2_1 = {
  'ch2-1-let-the-routers-talk': 'OSPF across the clinics',
  'ch2-1-two-doors': 'Backup line: floating + PAT',
  'ch2-1-one-cable-two-routers': 'Router on a stick + HSRP',
}

const LESSON_2_1 = {
  id: 'np-2-1',
  version: 2,
  title: 'Routing Technologies, Part 1: How Routers Learn Routes',
  partTitle: 'How routers learn routes',
  blurb: 'How a router chooses where each packet goes next: the routing table and its route sources, reading one route line field by field, static and default routes, a floating static backup, how routing protocols share routes, OSPF step by step with its cost sums, areas and wildcard masks, EIGRP and the feasibility check, and BGP between organizations, as the link between two of Brightwater\'s clinics fails and OSPF reroutes around it.',
  // estimate until recording (plan "Length": 5,669 words ≈ 37 min at the Heart voice's ~152 wpm)
  minutes: 36,
  // plan "Ready check" (none copied from the quiz or the page checks; the plan gives each question and its answer, the
  // options and explanations are written here)
  readyCheck: [
    {
      q: 'A router shows S 10.9.0.0/16 [1/0] via 10.0.0.2. Where did the route come from, and what do the 1 and the 0 mean?',
      options: {
        A: 'It\'s a directly connected network; 1 is the interface number and 0 is the metric',
        B: 'OSPF learned it; 1 is the cost and 0 is the area',
        C: 'An administrator typed it; 1 is the administrative distance and 0 is the metric',
        D: 'An administrator typed it; 1 is the metric and 0 is the administrative distance',
      },
      answer: 'C',
      explain: {
        A: 'Connected networks are C (and L for the router\'s own address). S is static, and the brackets hold the distance and the metric.',
        B: 'An OSPF route starts with O and has a distance of 110. S is a static route.',
        C: 'Right. S means static, typed by hand. In the brackets the first number is the administrative distance (1 for a static route) and the second is the metric.',
        D: 'The order is distance first, then metric: [distance/metric].',
      },
      rewatch: 'route-line',
    },
    {
      q: 'A backup default route with distance 200 is configured, but it isn\'t in the routing table. The main default route, distance 1, is there. Why, and when will the backup appear?',
      options: {
        A: 'Both are routes to the same prefix, so the lower distance wins; the backup appears only when the main route is removed, usually when its exit interface goes down',
        B: 'A static route with a distance of 200 is never installed, so the backup must be retyped with distance 1',
        C: 'A router installs only one default route until it reloads, so the backup appears after a reload',
        D: 'The backup has the worse metric; it appears once the main route\'s metric rises above 200',
      },
      answer: 'A',
      explain: {
        A: 'Right. That\'s a floating static route: it waits out of the table and floats in when the main route disappears.',
        B: 'The high distance is the point: it keeps the backup out of the table while the main route is there.',
        C: 'No reload is needed. The backup goes in as soon as the main route is removed.',
        D: 'Administrative distance, not metric, decides between two routes to the same prefix. And a static route\'s metric doesn\'t rise.',
      },
      rewatch: 'floating',
    },
    {
      q: 'HQ–North costs 1, North–South 1, HQ–South has been raised to 5, and South\'s LAN costs 1. What is HQ\'s metric to South\'s LAN, and which neighbor does it use?',
      options: {
        A: '5, over the direct link',
        B: '6, over the direct link',
        C: '2, through North',
        D: '3, through North',
      },
      answer: 'D',
      explain: {
        A: 'The destination LAN\'s cost is added too, so the direct path is 6, and through North (3) is lower anyway.',
        B: '6 is the direct path\'s total, but OSPF picks the lowest total, and through North is only 3.',
        C: 'Count every link on the path and the destination LAN too: 1 + 1 + 1 = 3.',
        D: 'Right. Through North: 1 + 1 + the LAN\'s 1 = 3. The direct path is 5 + 1 = 6, so the lower total wins.',
      },
      rewatch: 'cost',
    },
    {
      q: 'An EIGRP router\'s best total to a network is 50,000. Neighbor X reports its own metric to it, its reported distance, as 48,000; neighbor Y reports 52,000. Which can be a feasible successor?',
      options: {
        A: 'Y only',
        B: 'X only',
        C: 'Both X and Y',
        D: 'Neither',
      },
      answer: 'B',
      explain: {
        A: '52,000 is not less than the best total of 50,000, so Y fails the check.',
        B: 'Right. The check compares the neighbor\'s reported distance with the best total: 48,000 is less than 50,000, so X\'s path can\'t loop back through this router.',
        C: 'Y reports 52,000, which isn\'t less than 50,000. Only X passes.',
        D: 'X reports 48,000, less than the best total, so X passes the check.',
      },
      rewatch: 'dual',
    },
    {
      q: 'Brightwater gets its own address block and two providers, and runs BGP with both. Should HQ, North and South switch from OSPF to BGP?',
      options: {
        A: 'Yes: BGP\'s distance of 20 beats OSPF\'s 110, so it would win anyway',
        B: 'Yes: one routing protocol everywhere is simpler',
        C: 'No: BGP with the providers carries the outside world\'s routes, and OSPF keeps carrying the clinics\' own',
        D: 'No: BGP can only run on a provider\'s routers',
      },
      answer: 'C',
      explain: {
        A: 'Distance only compares routes to the same prefix, and BGP inside one organization (internal BGP) has a distance of 200, below OSPF on purpose.',
        B: 'BGP chooses paths by policy, not by link cost, and it\'s slower to react. Inside the clinics OSPF does the job better.',
        C: 'Right. BGP is built for routing between organizations; inside, OSPF finds paths by cost and heals in seconds. Internal BGP\'s distance of 200 even ranks below OSPF\'s 110 on purpose.',
        D: 'Any organization with its own address block and autonomous system number can run BGP, Brightwater included, on its edge routers.',
      },
      rewatch: 'bgp-bw',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'The link goes down',
      noIntro: true,
      page: 'routing-basics',
      visual: { kind: 'anim', name: 'link-fails' },
      beats: [
        // b0
        {
          say: 'Brightwater\'s three clinics, HQ, North and South, are joined by three links, and every route between them was typed by hand. So here\'s today\'s question: what happens when one of those links fails?',
          cues: { clinics0: 'clinics', joined0: 'joined', typed0: 'typed', question0: 'question', fails0: 'fails' },
        },
        // b1
        {
          say: 'First, the way the clinics run today. Here\'s HQ\'s route to South\'s network, the one you typed in Lab eighteen: everything for South goes straight down the direct link. Now watch that link go down.',
          cues: { today1: 'today', route1: 'route', eighteen1: 'eighteen', straight1: 'straight', down1: 'down#2' },
          sfx: [['buzz', 'down1']],
        },
        // b2
        {
          say: 'HQ can tell its link is gone, so it removes the route. With no other route to South, every packet for South is dropped. North still has a path to South, but nobody told HQ. Until someone types a new route, South is dark.',
          cues: { removes2: 'removes', other2: 'other', dropped2: 'dropped', north2: 'north', told2: 'told', types2: 'types', dark2: 'dark' },
        },
        // b3
        {
          say: 'Now the same failure, with one change: the routers run a routing protocol called OSPF. Here\'s HQ\'s route to South, learned by OSPF this time: still straight down the direct link, with a two at the end. The link goes down, the routers tell each other, and within seconds HQ has a new route, through North.',
          cues: { same3: 'same', change3: 'change', protocol3: 'protocol', ospf3: 'ospf', down3: 'down#2', tell3: 'tell', seconds3: 'seconds', route3: 'route#2', north3: 'north', learned3: 'learned', two3: 'two' },
          sfx: [['buzz', 'down3'], ['whoosh', 'tell3']],
        },
        // b4
        {
          say: 'Two numbers changed. The two became a three, and the next hop, the router it\'s handed to, moved to North. By the end of today\'s class, you\'ll read that line like a sentence, and you\'ll know exactly why the two became a three.',
          cues: { numbers4: 'numbers', three4: 'three', hop4: 'hop', handed4: 'handed', north4: 'north', line4: 'line', sentence4: 'sentence', exactly4: 'exactly' },
        },
      ],
    },
    {
      id: 'title',
      title: 'How Routers Learn Routes',
      short: 'Learning routes',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 2.1 · Part 1',
        title: 'How Routers Learn Routes',
        sub: 'The routing table, static and floating routes, OSPF, EIGRP and BGP.',
        icons: ['router', 'router', 'switch', 'cloud', 'server'],
        pill: { text: 'Part 1 of 2', cue: 'p1' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter two point one: routing technologies, the first chapter of domain two. Part one: how routers learn routes.',
          cues: { technologies0: 'technologies', domain0: 'domain', p1: 'one#2' },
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
        current: 0,
        previewCue: 'preview',
        minutesCue: 'mins',
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6'],
        peekCues: { peek2: 1 },
        // Part 2's topics brighten as they're named, in item order (phone: Part 2's card opens on «Next», the 1.4 swap)
        peekItemCues: { 1: ['pk1', 'pk2', 'pk3', 'pk4'] },
        brightenCues: { teach: 0, build: 0 },
        // the peek ring settles (phone: Part 1's card opens again) on b1 «six»
        peekEndCue: 'six1',
        // positions computed from teach.js's part-map geometry (plan map, v2): the three exam tags under both cards on
        // desktop, inside Part 1's card under its items on phones (two rows); "→ Lab 26" on the OSPF item's line
        tags: [
          { text: 'exam: how it works', cue: 'aside', out: 'bye', at: [150, 506], pAt: [44, 428], pAnchor: 'start' },
          { text: 'what it measures', cue: 'measures2', out: 'bye', at: [380, 506], pAt: [276, 428], pAnchor: 'start' },
          { text: 'where it\'s used', cue: 'used2', out: 'bye', at: [600, 506], pAt: [270, 464] },
          { text: '→ Lab 26', cue: 'lab2', at: [456, 336], anchor: 'end', pAt: [500, 322], pAnchor: 'end' },
        ],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map. This chapter is two classes. Today is about where a router\'s routes come from: the ones you type, and the ones routers teach each other. Next class: how a router chooses when several routes match, translating addresses, routing several networks over one cable, and sharing a gateway.',
          cues: { here: 'map', mins: 'classes', preview: 'from', teach: 'teach', peek2: 'next', pk1: 'chooses', pk2: 'translating', pk3: 'cable', pk4: 'gateway' },
        },
        // b1
        {
          say: 'Today has six stops. How to read a route. Static routes, including one that floats. How routers share routes. Then the three protocols the exam names: OSPF, EIGRP and BGP.',
          cues: { six1: 'six', i1: 'read', i2: 'floats', i3: 'share', i4: 'ospf', i5: 'eigrp', i6: 'bgp' },
        },
        // b2
        {
          say: 'This objective asks you to explain these, not configure them: how each one works, what it measures, and where it\'s used. OSPF you\'ll also build yourself, in the lab after this class.',
          cues: { aside: 'configure', measures2: 'measures', used2: 'used', build: 'build', lab2: 'lab', bye: 'class' },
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
        // all 8 real rows (the 1.8 decision: no one-row summary), each at 35% until it lights on its word
        rowCues: ['today', 'p', 'l26', 'v2', 'p2', 'l27', 'l28', 'quiz'],
        previewRows: true,
        labDesc: LAB_DESC_2_1,
        lineCues: { l26: { desc: 'd26', opens: 'o26' } },
        rowPulse: { talk0: 'l26', opening1: 'l26', twentyfive1: 'l26', itself2: 'l27', gateway2: 'l28' },
        rowGlyphs: { l26: [['fork', 'reroute1']] },
        // plan "Shared sections → The class-plan intro": the phone rows' heights (516 ≤ 522). Desktop: the three lab rows
        // (two-line descriptions) get 56, the others 45 (393 ≤ 396; round-1 motion NICE 11)
        heights: { d: [45, 45, 56, 45, 45, 56, 56, 45], p: [58, 58, 76, 58, 58, 76, 76, 56] },
      },
      beats: [
        // b0
        {
          say: 'Here\'s how it works. This video is today\'s class. Your homework is pages one to six, and then Lab twenty-six, Let the Routers Talk.',
          cues: { today: 'video', p: 'six', l26: 'twentysix', talk0: 'talk' },
        },
        // b1
        {
          say: 'You\'ll turn on OSPF across the three clinics, and watch it reroute around a failed link, just like the opening. It opens the golden file you saved at the end of Lab twenty-five.',
          cues: { d26: 'ospf', reroute1: 'reroute', opening1: 'opening', o26: 'golden', twentyfive1: 'twentyfive' },
        },
        // b2
        {
          say: 'Then part two of the video and its pages, with two more labs: Lab twenty-seven, a backup internet line that takes over by itself, and Lab twenty-eight, two routers sharing one gateway. Then the chapter quiz.',
          cues: { v2: 'two', p2: 'pages', l27: 'twentyseven', itself2: 'itself', l28: 'twentyeight', gateway2: 'gateway', quiz: 'quiz' },
        },
      ],
    },
    {
      id: 'table',
      title: 'The routing table',
      page: 'routing-basics',
      visual: { kind: 'anim', name: 'route-table-intro' },
      beats: [
        // b0
        {
          say: 'Domain one was about what networks are made of. Domain two is about building them, and it starts with a router\'s main job: deciding where each packet goes next.',
          cues: { one0: 'one', building0: 'building', job0: 'job', packet0: 'packet', next0: 'next' },
        },
        // b1
        {
          say: 'To decide, every router keeps a routing table: a list of destination networks, each written as a prefix, and for each one, where to send the packet. Either the next router\'s address, called the next hop, or an exit interface, the router\'s own port to send it out of.',
          cues: { table1: 'table', destination1: 'destination', prefix1: 'prefix', where1: 'where', address1: 'address', hop1: 'hop', interface1: 'interface', port1: 'port' },
        },
        // b2
        {
          say: 'When a packet arrives, the router reads its destination address, finds the best matching entry, and forwards it. Then the next router does the same, hop by hop, until a router that\'s directly connected to the destination\'s network delivers it.',
          cues: { arrives2: 'arrives', reads2: 'reads', best2: 'best', forwards2: 'forwards', same2: 'same', hop2: 'hop', connected2: 'connected', delivers2: 'delivers' },
        },
        // b3
        {
          say: 'Best matching means the most specific entry that contains the destination: the longest prefix. That rule gets its own scene next class, because it\'s the one people forget most.',
          cues: { specific3: 'specific', prefix3: 'prefix', next3: 'next', forget3: 'forget' },
        },
        // b4
        {
          say: 'Here\'s a picture to keep. A router is like a postal sorting office. The rule sheet on the wall is the routing table. Streets in our own town go straight to the local carrier: those are connected networks.',
          cues: { picture4: 'picture', office4: 'office', sheet4: 'sheet', streets4: 'streets', carrier4: 'carrier', connected4: 'connected' },
        },
        // b5
        {
          say: 'Ohio goes on truck seven: that\'s a route with a next hop. And anything with no specific rule goes to the national hub: that\'s the default route.',
          cues: { ohio5: 'ohio', hop5: 'hop', rule5: 'rule', hub5: 'hub', default5: 'default' },
        },
        // b6
        {
          say: 'Where it breaks: a sorting office\'s rules are written by people, but most routers learn and update their rules by talking to other routers. And a router only ever chooses the next hop, never the whole path.',
          cues: { breaks6: 'breaks', people6: 'people', talking6: 'talking', hop6: 'hop', path6: 'path' },
        },
      ],
    },
    {
      id: 'sources',
      title: 'Where routes come from',
      short: 'Route sources',
      page: 'routing-basics',
      visual: { kind: 'anim', name: 'route-sources' },
      beats: [
        // b0
        {
          say: 'Every entry in the table has a source, and the router shows it with a code letter at the start of each line. This one is R1, in the clinic file you\'ve built since your first labs: the single router that connects Brightwater to the internet. HQ, North and South are a practice model of three clinics, in a separate file. R1 isn\'t HQ: two files, two different routers. Let\'s read R1 line by line.',
          cues: { source0: 'source', letter0: 'letter', r10: 'r1', file0: 'file', labs0: 'labs', separate0: 'separate', different0: 'different', line0: 'line#2', internet0: 'internet', practice0: 'practice', isnt0: 'isnt' },
        },
        // b1
        {
          say: 'When an interface has an address and is up, the router adds two lines by itself. C is the connected network: the whole clinic LAN. L is local: R1\'s own address, as a single-address route, slash thirty-two.',
          cues: { up1: 'up', itself1: 'itself', c1: 'c', lan1: 'lan', l1: 'l', thirtytwo1: 'thirtytwo' },
        },
        // b2
        {
          say: 'R1\'s other interfaces do the same. The main internet line and the backup line each add a C and an L, on documentation addresses standing in for public ones. The loopback from chapter one point four is a single address, so its network and its address are the same, and it gets just one line. You saw this exact table in Lab twenty.',
          cues: { main2: 'main', backup2: 'backup', addresses2: 'addresses', documentation2: 'documentation', public2: 'public', loopback2: 'loopback', single2: 'single', same2: 'same#2', oneline2: 'line#3', exact2: 'exact', twenty2: 'twenty' },
        },
        // b3
        {
          say: 'Then the routes someone types. S is static. S with a star is a static default route, the gateway of last resort. You typed this one in Lab five: everything else goes to the internet provider.',
          cues: { types3: 'types', s3: 's', star3: 'star', resort3: 'resort', five3: 'five', provider3: 'provider' },
        },
        // b4
        {
          say: 'Then the learned routes. O comes from OSPF, D from EIGRP, and B from BGP. R1 runs none of them, so it has none of these lines. Careful with D: it doesn\'t stand for distance. D means EIGRP. A handy hook for it is EIGRP\'s algorithm, DUAL.',
          cues: { learned4: 'learned', o4: 'o', d4: 'd', b4: 'b', none4: 'none', careful4: 'careful', distance4: 'distance', dual4: 'dual' },
        },
        // b5
        {
          say: 'So every route comes from one of three places: a connected interface, an administrator typing it, or a routing protocol. Which brings us to reading one full line.',
          cues: { connected5: 'connected', typing5: 'typing', protocol5: 'protocol', fullline5: 'line' },
        },
      ],
    },
    {
      id: 'route-line',
      title: 'Reading one line',
      page: 'routing-basics',
      visual: { kind: 'anim', name: 'route-line' },
      beats: [
        // b0
        {
          say: 'Here\'s that kind of line from HQ\'s routing table, the full way the router prints it, for South\'s whole network as a slash twenty-four. In your lab, the same route shows slash thirty-two; I\'ll show you why when we add up cost. It looks dense, but it\'s really a sentence with six parts, and we\'ll read it from left to right.',
          cues: { line0: 'line', hqs0: 'hqs', prints0: 'prints', net0: 'network', twentyfour0: 'twentyfour', thirtytwo0: 'thirtytwo', dense0: 'dense', six0: 'six', left0: 'left' },
        },
        // b1
        {
          say: 'O: this route was learned from OSPF. Then the destination: ten dot two dot zero dot zero, slash twenty-four, the network for South\'s LAN. That\'s what this line is about.',
          cues: { o1: 'o', destination1: 'destination', twentyfour1: 'twentyfour', lan1: 'lan', about1: 'about' },
        },
        // b2 (spoken guess G1, answered in b3)
        {
          say: 'Now the two numbers in brackets, one hundred ten slash two. Here\'s my question for you. They measure two different things. What would you guess each one is?',
          cues: { brackets2: 'brackets', ten2: 'ten', slash2: 'slash', question2: 'question', things2: 'things', guess2: 'guess' },
          predict: { id: 'g1-brackets', q: 'In [110/2], what are 110 and 2?', options: ['110 = how much the router trusts OSPF; 2 = the cost of this path', '110 = the cost of this path; 2 = the number of hops', '110 = the OSPF port number; 2 = the area'], answer: 0, reveal: 'The first is the administrative distance, the second is the metric.' },
        },
        // b3
        {
          say: 'The first, one hundred ten, is the administrative distance: how much the router trusts OSPF as a source of routes. The second, two, is the metric: OSPF\'s cost for this path. If you reasoned that two different numbers must measure two different things, one about the source and one about the path, that\'s exactly how to read brackets.',
          cues: { administrative3: 'administrative', trusts3: 'trusts', metric3: 'metric', cost3: 'cost', source3: 'source#2', path3: 'path#2', split3: 'brackets', reasoned3: 'reasoned' },
        },
        // b4
        {
          say: 'Administrative distance ranks route sources offering the same prefix. The metric ranks paths within one protocol. A lower number wins in both. And next class puts them in order, with the most specific prefix checked first.',
          cues: { ranks4: 'ranks', prefix4: 'prefix', metric4: 'metric', protocol4: 'protocol', lower4: 'lower', order4: 'order', specific4: 'specific', first4: 'first' },
        },
        // b5
        {
          say: 'Next comes via, one seventy-two dot sixteen dot two dot two. That\'s the next hop: the router to hand the packet to, here South\'s end of the direct link.',
          cues: { via5: 'via', hop5: 'hop', packet5: 'packet', link5: 'link' },
        },
        // b6
        {
          say: 'Then four minutes and eleven seconds: how long ago the route was learned. And GigabitEthernet zero slash one: the exit interface, HQ\'s port toward South. Six parts, one sentence. Reading it is the first thing you\'ll do on any routing ticket.',
          cues: { minutes6: 'minutes', learned6: 'learned', gigabitethernet6: 'gigabitethernet', toward6: 'toward', six6: 'six', sentence6: 'sentence', ticket6: 'ticket' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam', at: 'bottom' }, say: 'On the exam: in brackets like one hundred ten slash two, the first number is the administrative distance and the second is the metric. C and L routes appear by themselves; S with a star is a static default route.' },
      ],
    },
    {
      id: 'static',
      title: 'Static and default routes',
      short: 'Static and default',
      page: 'static-routing',
      visual: { kind: 'anim', name: 'static-routes' },
      beats: [
        // b0
        {
          say: 'Now the routes you type. A static route is a route an administrator writes by hand. You\'ve typed plenty of them. Here\'s HQ\'s route to South, from Lab eighteen.',
          cues: { type0: 'type', hand0: 'hand', plenty0: 'plenty', south0: 'south', eighteen0: 'eighteen' },
        },
        // b1
        {
          say: 'It has three parts. First, the destination network, ten dot two dot zero dot zero. Then its mask, two fifty-five dot two fifty-five dot two fifty-five dot zero. And then where to send packets: a next-hop address, here South\'s end of the link, or an exit interface instead.',
          cues: { three1: 'three', destination1: 'destination', mask1: 'mask', zero1: 'zero#3', where1: 'where', link1: 'link', interface1: 'interface' },
        },
        // b2
        {
          say: 'In the routing table, it becomes S, ten dot two dot zero dot zero, slash twenty-four, one slash zero. A static route has administrative distance one, so for the same prefix, the router trusts it over any routing protocol. Its metric is zero.',
          cues: { table2: 'table', twentyfour2: 'twentyfour', one2: 'one#2', prefix2: 'prefix', trusts2: 'trusts', zero2: 'zero#4' },
        },
        // b3
        {
          say: 'The most useful static route of all is the default route: zero dot zero dot zero dot zero, slash zero. A prefix of zero matches every destination, so it\'s the least specific route there is. The router uses it only when nothing more specific matches.',
          cues: { default3: 'default', slash3: 'slash', every3: 'every', least3: 'least', nothing3: 'nothing' },
        },
        // b4
        {
          say: 'That\'s how R1, the main clinic\'s router, reaches the whole internet with one line. And over in the three-clinic file, it\'s what North and South used in Lab eighteen, sending everything they didn\'t know to HQ.',
          cues: { r1b4: 'r1', internet4: 'internet', line4: 'line', threeclinic4: 'threeclinic', north4: 'north', eighteen4: 'eighteen', hq4: 'hq' },
        },
        // b5
        {
          say: 'Why type routes at all? Static routes have three strengths. They\'re predictable: traffic goes exactly where you said, every time. And they\'re light: no routing messages on the links, and no processor time spent working out paths.',
          cues: { strengths5: 'strengths', predictable5: 'predictable', exactly5: 'exactly', light5: 'light', messages5: 'messages', processor5: 'processor' },
        },
        // b6
        {
          say: 'And they\'re safe at the edge. A router that isn\'t listening to a routing protocol can\'t be fed false routes. That\'s why the router facing the internet often has nothing but a default route.',
          cues: { safe6: 'safe', listening6: 'listening', false6: 'false', internet6: 'internet', default6: 'default' },
        },
        // b7
        {
          say: 'Now the weaknesses, and they\'re big. A static route never adapts: it can vanish when its own link goes down, but it never finds a new path. Every new network means a visit to each router that needs it. And one typo can send traffic in a loop, or into a black hole.',
          cues: { weaknesses7: 'weaknesses', adapts7: 'adapts', vanish7: 'vanish', down7: 'down', path7: 'path', network7: 'network', router7: 'router', typo7: 'typo', loop7: 'loop', hole7: 'hole' },
        },
        // b8
        {
          say: 'With three routers, that\'s manageable. With fifty, it isn\'t. So static routes fit simple places: a small office with one internet link, a branch with only one way out, called a stub network, a backup path, or an edge facing an untrusted network.',
          cues: { manageable8: 'manageable', fifty8: 'fifty', office8: 'office', branch8: 'branch', stub8: 'stub', backup8: 'backup', untrusted8: 'untrusted' },
        },
      ],
    },
    {
      id: 'floating',
      title: 'A backup that floats',
      page: 'static-routing',
      visual: { kind: 'anim', name: 'floating-static' },
      beats: [
        // b0
        {
          say: 'Remember the backhoe from chapter one point five? It cut the clinic\'s main line, and the booking system was offline for a whole day. So Dana added a backup line, through a cable modem to a second provider.',
          cues: { backhoe0: 'backhoe', main0: 'main', day0: 'day', backup0: 'backup', provider0: 'provider' },
        },
        // b1
        {
          say: 'But in Lab fifteen, the backup line did nothing, because no route pointed at it. Today\'s fix is a second default route through the backup provider, with one extra number on the end: two fifty.',
          cues: { fifteen1: 'fifteen', nothing1: 'nothing', second1: 'second', provider1: 'provider', number1: 'number', fifty1: 'fifty' },
        },
        // b2
        {
          say: 'That number is the route\'s administrative distance. Normally, a static route gets one. Remember, distance is the router\'s trust ranking of sources, and a lower number wins.',
          cues: { distance2: 'distance', one2: 'one', ranking2: 'ranking', wins2: 'wins' },
        },
        // b3
        {
          say: 'Both routes are for exactly the same prefix, zero dot zero dot zero dot zero, slash zero, so the distance decides. One beats two fifty, so only the main route goes in the routing table. The backup waits, just out of sight.',
          cues: { same3: 'same', slash3: 'slash', decides3: 'decides', beats3: 'beats', main3: 'main', waits3: 'waits', sight3: 'sight' },
        },
        // b4
        {
          say: 'Then the main line goes down. R1 can tell, because its exit interface went down, so it removes the main route. Now the backup is the best route left, and it floats up into the table. That\'s a floating static route.',
          cues: { down4: 'down', exit4: 'exit', removes4: 'removes', left4: 'left', floats4: 'floats', floating4: 'floating' },
          sfx: [['buzz', 'down4']],
        },
        // b5
        {
          say: 'Routing now sends traffic out the backup line, with nobody typing anything. When the main line comes back, its route returns, one beats two fifty again, and the backup sinks out of view. You\'ll build this in Lab twenty-seven, after next class, with the address translation the backup line also needs.',
          cues: { traffic5: 'traffic', typing5: 'typing', back5: 'back', returns5: 'returns', beats5: 'beats', sinks5: 'sinks', twentyseven5: 'twentyseven', translation5: 'translation' },
        },
        // b6
        {
          say: 'Now the twist, because the exam likes it. A static route is removed only when the router can tell its path is gone, usually because the exit interface went down.',
          cues: { twist6: 'twist', removed6: 'removed', usually6: 'usually', down6: 'down' },
        },
        // b7
        {
          say: 'Picture a different office, whose main line runs through a cable modem, and the provider\'s router behind the modem fails. The cable to the modem stays up, so the main route stays, the backup never floats in, and traffic disappears into a dead end.',
          cues: { picture7: 'picture', modem7: 'modem', fails7: 'fails', stays7: 'stays', route7: 'route', backup7: 'backup', end7: 'end' },
        },
        // b8
        {
          say: 'Real networks fix this with tracking, such as Cisco\'s IP SLA, which keeps testing the path, and removes the route when the test fails.',
          cues: { tracking8: 'tracking', sla8: 'sla', testing8: 'testing', removes8: 'removes', fails8: 'fails' },
        },
        // b9 (exam pin)
        { pin: { type: 'exam', at: 'bottom' }, say: 'On the exam: a floating static route is a backup static route with a higher administrative distance. It stays out of the routing table until the main route disappears.' },
      ],
    },
    {
      id: 'dynamic',
      title: 'How routers share routes',
      short: 'Sharing routes',
      page: 'dynamic-routing',
      visual: { kind: 'anim', name: 'dyn-steps' },
      beats: [
        // b0
        {
          say: 'So instead of typing every route, let the routers do it. A dynamic routing protocol lets routers tell each other which networks they can reach. Each router builds its table from what it learns, and updates it when something changes.',
          cues: { instead0: 'instead', dynamic0: 'dynamic', tell0: 'tell', reach0: 'reach', builds0: 'builds', updates0: 'updates' },
        },
        // b1
        {
          say: 'Most routing protocols follow the same four steps. One: find neighbors. OSPF and EIGRP routers send small hello messages on their interfaces. Routers that hear each other, and agree on some settings, become neighbors.',
          cues: { four1: 'four', one1: 'one', hello1: 'hello', hear1: 'hear', settings1: 'settings', nb1: 'neighbors#2' },
        },
        // b2
        {
          say: 'Two: exchange routing information. Neighbors share what they know: their networks, their links, or their best routes, depending on the protocol.',
          cues: { two2: 'two', networks2: 'networks', links2: 'links', routes2: 'routes', protocol2: 'protocol' },
        },
        // b3
        {
          say: 'Three: calculate the best paths. Each router works out the best path to every network, and puts it in its routing table.',
          cues: { three3: 'three', works3: 'works', network3: 'network', table3: 'table' },
        },
        // b4
        {
          say: 'Four: keep checking. The hellos keep going. If a neighbor goes silent, or a link changes, the routers share the news and recalculate.',
          cues: { four4: 'four', keep4: 'keep', hellos4: 'hellos', silent4: 'silent', changes4: 'changes', news4: 'news', recalculate4: 'recalculate' },
        },
        // b5
        {
          say: 'The moment every router has the same, correct picture again is called convergence. Until then, some packets can be dropped or sent the wrong way, so how fast a protocol converges is one of the main things that sets protocols apart.',
          cues: { correct5: 'correct', convergence5: 'convergence', dropped5: 'dropped', wrong5: 'wrong', fast5: 'fast', converges5: 'converges', apart5: 'apart' },
        },
        // b6
        {
          say: 'And here\'s the trade-off people forget. Those hellos and updates are extra traffic on every link, and static routes send none. Routing protocols win on adapting, on learning new networks, and on scaling, but not on silence.',
          cues: { tradeoff6: 'tradeoff', traffic6: 'traffic', none6: 'none', adapting6: 'adapting', learning6: 'learning', scaling6: 'scaling', silence6: 'silence' },
        },
      ],
    },
    {
      id: 'families',
      title: 'Three ways to sort them',
      short: 'Sorting protocols',
      page: 'dynamic-routing',
      visual: { kind: 'anim', name: 'proto-families' },
      beats: [
        // b0
        {
          say: 'The exam sorts routing protocols three ways. First, where they work. An interior gateway protocol, an IGP, routes inside one organization: OSPF and EIGRP. Brightwater\'s three clinics are an IGP\'s job. An exterior gateway protocol, an EGP, routes between organizations. That\'s BGP.',
          cues: { three0: 'three', where0: 'where', interior0: 'interior', igp0: 'igp', ospf0: 'ospf', eigrp0: 'eigrp', brightwaters0: 'brightwaters', exterior0: 'exterior', egp0: 'egp', bgp0: 'bgp' },
        },
        // b1
        {
          say: 'Second, how they share. Distance vector routers tell their neighbors: here are the networks I can reach, and how far away they are. Each router trusts its neighbors\' summaries, without ever seeing the whole map.',
          cues: { how1: 'how', distance1: 'distance', reach1: 'reach', far1: 'far', summaries1: 'summaries', map1: 'map' },
        },
        // b2
        {
          say: 'RIP, the Routing Information Protocol, is the classic example; your objective doesn\'t name it, so its details can wait. Its metric is hop count: how many routers a packet passes through. Fifteen hops is the most it allows, and sixteen means unreachable, so old news about a lost network can\'t keep bouncing between routers forever. EIGRP is an advanced version of distance vector.',
          cues: { rip2: 'rip', hop2: 'hop', passes2: 'passes', fifteen2: 'fifteen', sixteen2: 'sixteen', bouncing2: 'bouncing', forever2: 'forever', eigrp2: 'eigrp', objective2: 'objective', wait2: 'wait' },
        },
        // b3
        {
          say: 'Link state routers share the details of their own links with every other router in their area, so each one builds a complete map and calculates its own paths. OSPF is the exam\'s example.',
          cues: { link3: 'link', details3: 'details', every3: 'every', complete3: 'complete', calculates3: 'calculates', ospf3: 'ospf' },
        },
        // b4
        {
          say: 'And path vector routers share routes along with the list of autonomous systems, independent networks, each route has passed through: the AS path. That\'s BGP, and it gets its own scene.',
          cues: { path4: 'path', autonomous4: 'autonomous', networks4: 'networks', passed4: 'passed', as4: 'as', bgp4: 'bgp', scene4: 'scene' },
        },
        // b5
        {
          say: 'Here\'s a picture for the first two. Distance vector is like asking for directions in a town where nobody has a map. Each person points you to a neighbor and says roughly how far it is. Link state gives every driver the same full road map, and each one plans their own route.',
          cues: { picture5: 'picture', directions5: 'directions', nobody5: 'nobody', points5: 'points', far5: 'far', link5: 'link', roadmap5: 'map#2', plans5: 'plans' },
        },
        // b6
        {
          say: 'Mapped: the pointing person is the next hop, and how far is the metric. Every driver\'s map is the link-state database. Where it breaks: people giving directions can be wrong for a long time, but distance vector protocols have rules that stop wrong information from looping forever.',
          cues: { person6: 'person', metric6: 'metric', database6: 'database', breaks6: 'breaks', wrong6: 'wrong', rules6: 'rules', forever6: 'forever' },
        },
        // b7
        {
          say: 'Third, what they measure. Each protocol has its own metric: hop count for RIP, cost for OSPF, bandwidth and delay for EIGRP, and a set of policy attributes for BGP. For the first three, a lower metric means a better path.',
          cues: { third7: 'third', measure7: 'measure', hop7: 'hop', cost7: 'cost', bandwidth7: 'bandwidth', policy7: 'policy', lower7: 'lower' },
        },
        // b8 (exam pin)
        { pin: { type: 'exam', at: 'top' }, say: 'On the exam: OSPF and EIGRP are interior gateway protocols, used inside one organization. BGP is the exterior gateway protocol between organizations. OSPF is link state, EIGRP is advanced distance vector, and BGP is path vector.' },
      ],
    },
    {
      id: 'ospf',
      title: 'OSPF, step by step',
      page: 'ospf',
      visual: { kind: 'anim', name: 'ospf-steps' },
      beats: [
        // b0
        {
          say: 'We\'re coming up on the halfway point of today\'s class, and this is the big one. OSPF, Open Shortest Path First, is the most widely used open-standard IGP: open standard means any vendor\'s routers can run it. It\'s link state: every router learns the full map of its area, and works out the shortest path to every network itself. Here are its steps across the three clinics: the same four steps you just learned, split into six, with OSPF\'s own names.',
          cues: { halfway0: 'halfway', ospf0: 'ospf', openstandard0: 'openstandard', vendors0: 'vendors', link0: 'link', map0: 'map', short0: 'shortest#2', itself0: 'itself', steps0: 'steps', clinics0: 'clinics', same0: 'same', six0: 'six', names0: 'names' },
        },
        // b1
        {
          say: 'Step one: each router needs a router ID, its name tag in every OSPF message: a thirty-two-bit number written like an IPv4 address. If you don\'t set one, it takes its highest loopback address; with no loopback, its highest interface address. You\'ll set them by hand in the lab, with an easy pattern. HQ is one dot one dot one dot one. North is two dot two dot two dot two. South is three dot three dot three dot three.',
          cues: { one1: 'one', id1: 'id', tag1: 'tag', thirtytwobit1: 'thirtytwobit', ipv41: 'ipv4', highest1: 'highest', interface1: 'interface', hand1: 'hand', hq1: 'hq', north1: 'north', south1: 'south' },
        },
        // b2
        {
          say: 'Step two: hellos. Every ten seconds on Ethernet, each router sends a hello to the multicast address two twenty-four dot zero dot zero dot five, which reaches every OSPF router on the link. Neighbors must agree on details like the area number and the timers.',
          cues: { hellos2: 'hellos', ten2: 'ten', multicast2: 'multicast', addr2: 'twenty-four', reaches2: 'reaches', agree2: 'agree', timers2: 'timers' },
        },
        // b3
        {
          say: 'If no hello arrives for forty seconds, the dead interval, that neighbor is declared down. Hold on to that number. Forty seconds is how long OSPF waits when a neighbor goes quiet without its link going down.',
          cues: { forty3: 'forty', interval3: 'interval', declared3: 'declared', number3: 'number', quiet3: 'quiet', link3: 'link' },
        },
        // b4
        {
          say: 'Step three: sharing what each router knows. On Ethernet, the routers first elect a designated router, the DR, and a backup, the BDR. Where many routers share one network, say plugged into one switch, each one swaps its information with the DR and its backup, instead of with every other router, which saves a lot of exchanges. On the clinics\' two-router links, your lab still shows one router as DR: it\'s elected anyway, with little to do. And don\'t mix it up with the other DR on the exam\'s acronym list: disaster recovery.',
          cues: { three4: 'three', ethernet4: 'ethernet', designated4: 'designated', backup4: 'backup', many4: 'many', swaps4: 'swaps', dr4: 'dr#2', every4: 'every', tworouter4: 'tworouter', shows4: 'shows', mix4: 'mix', acronym4: 'acronym', saves4: 'saves', elected4: 'elected' },
        },
        // b5
        {
          say: 'What they swap are LSAs, link-state advertisements. Each router describes its own links, the networks on them, and their costs. When two neighbors have exchanged everything, their relationship reaches the Full state.',
          cues: { lsas5: 'lsas', describes5: 'describes', links5: 'links', networks5: 'networks', costs5: 'costs', full5: 'full' },
          sfx: [['whoosh', 'lsas5']],
        },
        // b6
        {
          say: 'Step four: the map. Every router in the area now holds the same collection of LSAs, called the link-state database. It\'s a complete map of the routers and links.',
          cues: { four6: 'four', same6: 'same', database6: 'database', complete6: 'complete', links6: 'links' },
        },
        // b7
        {
          say: 'Step five: each router runs the shortest path first calculation, also called Dijkstra\'s algorithm, on that map, and installs the lowest-cost path to every network as an O route.',
          cues: { five7: 'five', runs7: 'runs', dijkstras7: 'dijkstras', map7: 'map', lowestcost7: 'lowestcost', o7: 'o' },
        },
        // b8
        {
          say: 'And step six: changes. When a link fails, the routers beside it send new LSAs, every router updates its map and reruns the calculation, and the network converges, usually within seconds. That\'s what you saw at the start of class.',
          cues: { six8: 'six', fails8: 'fails', lsas8: 'lsas', updates8: 'updates', reruns8: 'reruns', seconds8: 'seconds', start8: 'start' },
        },
        // b9
        {
          say: 'Here\'s how the six fit the four steps you learned. Router IDs and hellos find the neighbors. The DR and the LSAs exchange what each router knows. The map and the calculation work out the best paths. And reacting to changes is keep checking. Neighbors, LSAs, the shared map, then the calculation: keep that order, because the exam can ask you to put it in sequence.',
          cues: { neighbors9: 'neighbors', lsas9: 'lsas', map9: 'map', calculation9: 'calculation', order9: 'order', sequence9: 'sequence', fit9: 'fit', ids9: 'ids', dr9: 'dr', changes9: 'changes', recap9: 'neighbors#2' },
        },
      ],
    },
    {
      id: 'cost',
      title: 'Adding up the cost',
      page: 'ospf',
      visual: { kind: 'anim', name: 'ospf-cost' },
      beats: [
        // b0
        {
          say: 'Now the number in the route. OSPF\'s metric is called cost, and a path\'s cost is the sum of the costs of the interfaces it leaves through, plus the cost of the last router\'s own interface on the destination network.',
          cues: { number0: 'number', cost0: 'cost', sum0: 'sum', leaves0: 'leaves', dest0: 'destination' },
        },
        // b1
        {
          say: 'By default, each interface\'s cost is one hundred megabits per second, divided by the interface\'s bandwidth, with a minimum of one. So a ten-megabit link costs ten, and a hundred-megabit link costs one.',
          cues: { default1: 'default', divided1: 'divided', minimum1: 'minimum', tenmegabit1: 'tenmegabit', hundredmegabit1: 'hundredmegabit' },
        },
        // b2
        {
          say: 'So what does a gigabit link cost? A hundred divided by a thousand is less than one, and the minimum is one. So a gigabit link costs one too, exactly the same as a hundred-megabit link.',
          cues: { gigabit2: 'gigabit', thousand2: 'thousand', minimum2: 'minimum', too2: 'too', same2: 'same' },
        },
        // b3
        {
          say: 'That happens because the default reference, a hundred megabits, is slower than modern links. Engineers usually raise the reference bandwidth. With a ten-gigabit reference, a gigabit link costs ten, and a ten-gigabit link costs one.',
          cues: { reference3: 'reference', modern3: 'modern', raise3: 'raise', tengigabit3: 'tengigabit', ten3: 'ten', one3: 'one' },
        },
        // b4
        {
          say: 'Every link between the three clinics is gigabit, and your lab keeps the default reference, so every link costs one. In the lab, each clinic\'s LAN is played by a loopback, a pretend interface on the router, so you don\'t need real PCs. A loopback costs one as well.',
          cues: { gigabit4: 'gigabit', default4: 'default', link4: 'link#2', lan4: 'lan', loopback4: 'loopback', pretend4: 'pretend', lo4: 'loopback#2' },
          sfx: [['tick', 'link4']],
        },
        // b5
        {
          say: 'Now add up HQ\'s two ways to South\'s LAN. Directly: HQ\'s link to South, one, plus the destination, South\'s loopback, one. Total, two. Through North: HQ to North, one. North to South, one. South\'s loopback, one. Total, three.',
          cues: { add5: 'add', directly5: 'directly', one5: 'one', plus5: 'plus', loopback5: 'loopback', two5: 'two#2', through5: 'through', north5: 'north#2', north5b: 'north#3', lo5: 'loopback#2', three5: 'three' },
          sfx: [['tick', 'one5'], ['tick', 'loopback5'], ['tick', 'north5'], ['tick', 'north5b'], ['tick', 'lo5']],
        },
        // b6
        {
          say: 'Lowest cost wins, so OSPF picks the direct path, and HQ\'s routing table shows O, ten dot two dot zero dot one, slash thirty-two, one hundred ten slash two.',
          cues: { lowest6: 'lowest', direct6: 'direct', table6: 'table', thirtytwo6: 'thirtytwo', two6: 'two#2' },
        },
        // b7
        {
          say: 'Why slash thirty-two, and not slash twenty-four, like the line we read earlier? Because South\'s LAN in the lab is a loopback, and OSPF advertises a loopback as a single-address route by default, called a host route. A real slash twenty-four network there would cost the same: two.',
          cues: { thirtytwo7: 'thirtytwo', twentyfour7: 'twentyfour', earlier7: 'earlier', lan7: 'lan', loopback7: 'loopback', singleaddress7: 'singleaddress', network7: 'network', cost7: 'cost', host7: 'host', same7: 'same' },
        },
      ],
    },
    {
      id: 'heal',
      title: 'Cut the link',
      page: 'ospf',
      visual: { kind: 'anim', name: 'ospf-heal', enter: 'match' },
      beats: [
        // b0 (spoken guess G2, answered in b1)
        {
          say: 'So, here\'s my question for you. Someone shuts down the link between HQ and South. What does HQ\'s route to South\'s LAN become? Look at the costs on the map.',
          cues: { question0: 'question', shuts0: 'shuts', route0: 'route', become0: 'become', costs0: 'costs', map0: 'map' },
          predict: { id: 'g2-heal', q: 'HQ–South goes down. What does HQ\'s route to South\'s LAN become?', options: ['[110/3] via 172.16.1.2, through North', '[110/2] via 172.16.1.2, through North', 'No route until someone types one', '[110/1] via 172.16.3.2'], answer: 0, reveal: 'Only one path is left, through North: 1 + 1 + 1 = 3.' },
        },
        // b1
        {
          say: 'Here\'s the answer. The interface goes down, so HQ knows at once, with no waiting for the dead interval. HQ and South send new LSAs, every router reruns the calculation, and the only path left is through North. Cost three.',
          cues: { answer1: 'answer', once1: 'once', dead1: 'dead', lsas1: 'lsas', reruns1: 'reruns', left1: 'left', costs1: 'cost', three1: 'three' },
          sfx: [['buzz', 'answer1'], ['whoosh', 'lsas1'], ['chime', 'three1']],
        },
        // b2
        {
          say: 'HQ\'s route becomes one hundred ten slash three, via one seventy-two dot sixteen dot one dot two: North\'s end of their link. If you added up the costs along the only path left, that\'s exactly how OSPF does it.',
          cues: { becomes2: 'becomes', three2: 'three', via2: 'via', norths2: 'norths', costs2: 'costs', exactly2: 'exactly', does2: 'does' },
          sfx: [['pop', 'does2']],
        },
        // b3
        {
          say: 'And there\'s the payoff from the start of class. The administrative distance stayed one hundred ten, because it\'s still OSPF. Inside the brackets, only the metric changed. Two became three, because the path got longer.',
          cues: { payoff3: 'payoff', stayed3: 'stayed', ospf3: 'ospf', brackets3: 'brackets', metric3: 'metric', two3: 'two', longer3: 'longer' },
          sfx: [['chime', 'two3']],
        },
        // b4
        {
          say: 'Traceroute shows the new path. The first hop is North, then South. Bring the link back up, the neighbors return to Full, and the route goes back to one hundred ten slash two, via the direct link.',
          cues: { traceroute4: 'traceroute', north4: 'north', south4: 'south', up4: 'up', full4: 'full', back4: 'back#2', direct4: 'direct' },
        },
        // b5
        {
          say: 'You can also steer OSPF on purpose. Say the direct link is the one we pay more for. Raise its cost to ten, with one command on HQ\'s interface, and the direct path costs ten plus one, eleven. Through North is still three.',
          cues: { steer5: 'steer', pay5: 'pay', ten5: 'ten', command5: 'command', eleven5: 'eleven', three5: 'three' },
        },
        // b6
        {
          say: 'So HQ sends South\'s traffic through North, even with the direct link up. That\'s the last step of Lab twenty-six. And you\'ll see one more thing there: each direction is decided separately. South\'s costs didn\'t change, so South still uses the direct link to reach HQ.',
          cues: { north6: 'north', up6: 'up', twentysix6: 'twentysix', direction6: 'direction', costs6: 'costs', hq6: 'hq#2' },
        },
      ],
    },
    {
      id: 'areas',
      title: 'Areas and wildcard masks',
      short: 'Areas & wildcards',
      page: 'ospf',
      visual: { kind: 'anim', name: 'ospf-areas' },
      beats: [
        // b0
        {
          say: 'Two more OSPF ideas. In a big network, every router keeping a map of everything gets heavy, so OSPF divides the network into areas, and each router keeps a detailed map of only its own area.',
          cues: { ideas0: 'ideas', network0: 'network', heavy0: 'heavy', areas0: 'areas', own0: 'own' },
        },
        // b1
        {
          say: 'Every area connects to the backbone, area zero, through an area border router, an ABR: a router with interfaces in two areas, which passes summaries of each area\'s networks to the other.',
          cues: { backbone1: 'backbone', zero1: 'zero', abr1: 'abr', interfaces1: 'interfaces', summaries1: 'summaries' },
        },
        // b2
        {
          say: 'If Brightwater grew to forty clinics, each region could be its own area, joined to area zero at HQ. With three clinics, area zero alone is plenty. That\'s what your lab does.',
          cues: { forty2: 'forty', region2: 'region', hq2: 'hq', three2: 'three', alone2: 'alone', lab2: 'lab' },
        },
        // b3
        {
          say: 'Second, on a Cisco router you tell OSPF which interfaces to use with network commands, and those use wildcard masks. A wildcard is the inverse of a subnet mask: subtract each octet from two fifty-five. For the slash thirty link, two fifty-five minus two fifty-two gives three. If that feels backwards, that\'s normal: it clicks after a couple of tries.',
          cues: { second3: 'second', cisco3: 'cisco', network3: 'network', wildcard3: 'wildcard', inverse3: 'inverse', subtract3: 'subtract', minus3: 'minus', backwards3: 'backwards' },
        },
        // b4
        {
          say: 'In a wildcard, a zero bit means this bit must match, and a one bit means any value. So zero dot zero dot zero dot three, with two any bits, matches four addresses: the slash thirty link between HQ and North. The command says: run OSPF on any interface in that range, in area zero.',
          cues: { zero4: 'zero', match4: 'match', one4: 'one', three4: 'three', link4: 'link', command4: 'command', range4: 'range', area4: 'area', anybits4: 'any#2' },
        },
        // b5
        {
          say: 'Two more to try. Zero dot zero dot zero dot two fifty-five matches a whole slash twenty-four, like HQ\'s LAN. And a slash twenty-seven mask ends in two twenty-four, so two fifty-five minus two twenty-four gives thirty-one: zero dot zero dot zero dot thirty-one.',
          cues: { try5: 'try', fiftyfive5: 'fiftyfive', lan5: 'lan', twentyseven5: 'twentyseven', minus5: 'minus', w31: 'thirtyone#2' },
        },
        // b6
        {
          say: 'In the lab, North\'s four LANs are one slash twenty-two, so its wildcard is zero dot zero dot three dot two fifty-five. Same rule, one octet over.',
          cues: { norths6: 'norths', twentytwo6: 'twentytwo', wildcard6: 'wildcard', rule6: 'rule', octet6: 'octet' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam', at: 'top' }, say: 'On the exam: OSPF is an open-standard link-state IGP. Its metric is cost, summed along the path, from bandwidth by default. Areas connect to area zero, and its administrative distance is one hundred ten.' },
      ],
    },
    {
      id: 'eigrp',
      title: 'EIGRP',
      page: 'eigrp',
      visual: { kind: 'anim', name: 'eigrp-basics' },
      beats: [
        // b0
        {
          say: 'Next, EIGRP, the Enhanced Interior Gateway Routing Protocol. Cisco created it, and later published how it works, but you\'ll find it almost only on Cisco equipment, so networks that mix vendors choose OSPF, the open standard.',
          cues: { eigrp0: 'eigrp', cisco0: 'cisco', published0: 'published', almost0: 'almost', vendors0: 'vendors', ospf0: 'ospf', standard0: 'standard' },
        },
        // b1
        {
          say: 'It\'s an advanced distance-vector protocol. Some books call it hybrid. Like distance vector, each router learns routes from its neighbors\' reports, but it adds features that make it fast and loop-free.',
          cues: { advanced1: 'advanced', hybrid1: 'hybrid', reports1: 'reports', fast1: 'fast', loopfree1: 'loopfree' },
        },
        // b2
        {
          say: 'Picture Brightwater running EIGRP instead of OSPF. Neighbors find each other with hellos to two twenty-four dot zero dot zero dot ten. When they first meet, they swap their full routing tables, once. After that, they send only changes, not the whole table on a timer like older protocols.',
          cues: { instead2: 'instead', hellos2: 'hellos', ten2: 'ten', full2: 'full', once2: 'once', changes2: 'changes', timer2: 'timer' },
        },
        // b3
        {
          say: 'Its metric combines two things: the slowest bandwidth along the path, and the total delay of the path\'s interfaces. Faster, shorter paths get smaller metrics. The formula multiplies by two hundred fifty-six, which is why EIGRP metrics are big numbers.',
          cues: { metric3: 'metric', slowest3: 'slowest', delay3: 'delay', smaller3: 'smaller', fiftysix3: 'fiftysix', big3: 'big' },
        },
        // b4
        {
          say: 'You won\'t calculate one on the exam. What you need is this: bandwidth and delay by default, and lower is better.',
          cues: { calculate4: 'calculate', bandwidth4: 'bandwidth', lower4: 'lower' },
        },
        // b5
        {
          say: 'Its administrative distance is ninety for internal routes, so the router trusts EIGRP more than OSPF\'s one hundred ten. Routes copied into EIGRP from another source, such as static routes or OSPF, are external routes, with a distance of one seventy.',
          cues: { ninety5: 'ninety', trusts5: 'trusts', ten5: 'ten', copied5: 'copied', static5: 'static', external5: 'external', seventy5: 'seventy' },
        },
      ],
    },
    {
      id: 'dual',
      title: 'The feasibility check',
      page: 'eigrp',
      visual: { kind: 'anim', name: 'eigrp-dual', enter: 'match' },
      beats: [
        // b0
        {
          say: 'Here\'s EIGRP\'s best trick. It\'s the trickiest idea today, so we\'ll go slowly, with real numbers. You\'ll compare them, never work them out. In our picture, call HQ\'s link to North a gigabit fiber link, and give HQ a second, slower hundred-megabit Fast Ethernet backup link to North. EIGRP keeps every path its neighbors report in a topology table.',
          cues: { trick0: 'trick', fiber0: 'fiber', twin0: 'second', backup0: 'backup', north0b: 'north#2', topology0: 'topology', trickiest0: 'trickiest', slowly0: 'slowly', compare0: 'compare', fastethernet0: 'fast' },
        },
        // b1
        {
          say: 'For the fiber path to North\'s LANs, which North sends as one slash twenty-two summary, one hundred thirty thousand, eight hundred sixteen is HQ\'s total metric. For the backup path, it\'s one hundred fifty-six thousand, one hundred sixty. EIGRP\'s algorithm, DUAL, chooses the best one: the successor.',
          cues: { fiber1: 'fiber', lans1: 'lans', sixteen1: 'sixteen', backup1: 'backup', sixty1: 'sixty', dual1: 'dual', successor1: 'successor', summary1: 'summary' },
        },
        // b2
        {
          say: 'The successor goes in the routing table as a D route, with distance ninety and that metric. Now the real question: can the backup path be stored as a ready spare?',
          cues: { table2: 'table', ninety2: 'ninety', metric2: 'metric', backup2: 'backup', spare2: 'spare' },
        },
        // b3
        {
          say: 'DUAL only keeps a path as a ready backup if it can prove it\'s loop-free, and the proof is one check. Take the metric the neighbor at the far end reports for its own path to those LANs. EIGRP calls it the reported distance: a metric, not the administrative distance in the brackets. It must be less than HQ\'s current best total.',
          cues: { ready3: 'ready', prove3: 'prove', check3: 'check', reports3: 'reports', lans3: 'lans', best3: 'best', less3: 'less', reported3: 'reported', admin3: 'administrative' },
        },
        // b4
        {
          say: 'Why does that prove anything? If the neighbor is closer to those LANs than HQ is, it can\'t be routing back through HQ, because a path through HQ would cost it more than HQ\'s own total.',
          cues: { why4: 'why', closer4: 'closer', back4: 'back', hq4b: 'hq#2', cost4: 'cost', total4: 'total' },
        },
        // b5 (spoken guess G3, answered in b6)
        {
          say: 'So here\'s my question for you. North\'s reported distance, the same over either link, is one hundred twenty-eight thousand, two hundred fifty-six. And HQ\'s best total: one hundred thirty thousand, eight hundred sixteen. Does the backup pass?',
          cues: { question5: 'question', reports5: 'reported', fiftysix5: 'fiftysix', best5: 'best', sixteen5: 'sixteen', pass5: 'pass', either5: 'either' },
          predict: { id: 'g3-feasible', q: 'North\'s reported distance is 128,256; HQ\'s best total is 130,816. Is the backup a feasible successor?', options: ['Yes: 128,256 is less than 130,816', 'No: the backup\'s own total, 156,160, is higher than the best', 'No: only paths with equal metrics can be backups'], answer: 0, reveal: 'The check compares the neighbor\'s reported distance with the best total, not the backup\'s total.' },
        },
        // b6
        {
          say: 'Yes. One hundred twenty-eight thousand is less than one hundred thirty thousand, so the backup is stored as the feasible successor. Notice the backup\'s own total, one hundred fifty-six thousand, didn\'t matter. If you compared the neighbor\'s reported distance with the best total, and ignored the backup\'s total, that\'s the check done right.',
          cues: { yes6: 'yes', less6: 'less', stored6: 'stored', feasible6: 'feasible', total6: 'total', matter6: 'matter', compared6: 'compared', ignored6: 'ignored', right6: 'right' },
          sfx: [['chime', 'right6']],
        },
        // b7
        {
          say: 'Now cut the fiber. HQ switches to the backup at once, with no hellos to wait for, no asking its neighbors, and no recalculating. That\'s why EIGRP converges so fast. OSPF converges quickly too, but it has to rerun its calculation.',
          cues: { cut7: 'cut', once7: 'once', hellos7: 'hellos', asking7: 'asking', recalculating7: 'recalculating', fast7: 'fast', ospf7: 'ospf', rerun7: 'rerun' },
          sfx: [['buzz', 'cut7']],
        },
        // b8
        {
          say: 'Now a path that fails. With the fiber back, say HQ also hears about North\'s LANs through South. South\'s reported distance is exactly HQ\'s best total, one hundred thirty thousand, eight hundred sixteen: equal, not less.',
          cues: { fails8: 'fails', back8: 'back', south8: 'south', reports8: 'reported', equal8: 'equal', less8: 'less' },
        },
        // b9
        {
          say: 'So South\'s path is stored, but not as a feasible successor. That doesn\'t mean it loops; the check just can\'t prove it doesn\'t, so DUAL won\'t bet on it. If the successor fails with no feasible successor ready, EIGRP has to ask its neighbors and recalculate first, which takes longer.',
          cues: { stored9: 'stored', feasible9: 'feasible', loops9: 'loops', bet9: 'bet', fails9: 'fails', ask9: 'ask', recalculate9: 'recalculate', longer9: 'longer' },
        },
        // b10
        {
          say: 'One more EIGRP feature: unequal-cost load balancing. Most protocols share traffic only across paths with exactly equal metrics: that\'s ECMP, from chapter one point six. EIGRP can also use unequal paths, with a setting called variance.',
          cues: { unequalcost10: 'unequalcost', equal10: 'equal', ecmp10: 'ecmp', six10: 'six', also10: 'also', unequal10: 'unequal', variance10: 'variance' },
        },
        // b11
        {
          say: 'With variance two, any loop-free path with a metric under two times the best is used too. Two times the best, one hundred thirty thousand, eight hundred sixteen, gives two hundred sixty-one thousand, six hundred thirty-two. The backup\'s one hundred fifty-six thousand is under that, so both links carry traffic, with more over the faster fiber.',
          cues: { variance11: 'variance', times11: 'times', used11: 'used', sixteen11: 'sixteen', thirtytwo11: 'thirtytwo', under11: 'under#2', both11: 'both', faster11: 'faster' },
        },
        // b12 (exam pin)
        { pin: { type: 'exam', at: 'top' }, say: 'On the exam: EIGRP is Cisco\'s advanced distance-vector IGP. Its metric uses bandwidth and delay, a feasible successor makes failover immediate, and its administrative distance is ninety.' },
      ],
    },
    {
      id: 'bgp',
      title: 'BGP: between organizations',
      short: 'BGP',
      page: 'bgp',
      visual: { kind: 'anim', name: 'bgp-as' },
      beats: [
        // b0
        {
          say: 'OSPF and EIGRP route inside one organization. But the internet is tens of thousands of separate organizations\' networks, and something has to route between them. That\'s BGP, the Border Gateway Protocol, the only EGP in use today.',
          cues: { inside0: 'inside', internet0: 'internet', thousands0: 'thousands', between0: 'between', bgp0: 'bgp', only0: 'only' },
        },
        // b1
        {
          say: 'Each independent network on the internet, an internet provider, a cloud company, a large enterprise, is an autonomous system, an AS, with its own AS number.',
          cues: { independent1: 'independent', provider1: 'provider', cloud1: 'cloud', enterprise1: 'enterprise', autonomous1: 'autonomous', as1b: 'as#2', number1: 'number' },
        },
        // b2
        {
          say: 'BGP doesn\'t discover its neighbors the way OSPF does. An administrator names each peer by hand, and the two routers connect over TCP, port one seventy-nine. Unlike OSPF and EIGRP, BGP relies on TCP to deliver its messages reliably.',
          cues: { discover2: 'discover', names2: 'names', hand2: 'hand', tcp2: 'tcp', seventynine2: 'seventynine', unlike2: 'unlike', relies2: 'relies', deliver2: 'deliver', reliably2: 'reliably' },
        },
        // b3
        {
          say: 'Over that session, each AS announces the address blocks it owns or can reach. A provider announces its customers\' blocks, for example.',
          cues: { session3: 'session', announces3: 'announces', reach3: 'reach', customers3: 'customers' },
        },
        // b4
        {
          say: 'Each route carries its AS path: the list of AS numbers it has passed through, each one added on the way out. That\'s why BGP is called path vector. It also prevents loops. A router that sees its own AS number in a path rejects the route.',
          cues: { path4: 'path', list4: 'list', passed4: 'passed', out4: 'out', vector4: 'vector', loops4: 'loops', own4: 'own', rejects4: 'rejects' },
        },
        // b5
        {
          say: 'BGP chooses between routes by policy, using attributes administrators can tune: prefer one provider over another, avoid a particular network, and, all else equal, the shortest AS path. The speed of links isn\'t part of it by default.',
          cues: { policy5: 'policy', tune5: 'tune', provider5: 'provider', shortest5: 'shortest', avoid5: 'avoid', speed5: 'speed', default5: 'default' },
        },
        // b6
        {
          say: 'And it\'s built for scale. The full internet routing table holds about a million IPv4 prefixes. BGP is built to carry that many, and to change slowly and deliberately, not to converge in seconds.',
          cues: { scale6: 'scale', million6: 'million', carry6: 'carry', slowly6: 'slowly', seconds6: 'seconds' },
        },
      ],
    },
    {
      id: 'bgp-bw',
      title: 'Would Brightwater need BGP?',
      short: 'Brightwater and BGP',
      page: 'bgp',
      visual: { kind: 'anim', name: 'bgp-brightwater' },
      beats: [
        // b0
        {
          say: 'So, would Brightwater ever run BGP? Today, no. It has one main provider and a backup line. A default route with a floating static backup is all it needs.',
          cues: { brightwater0: 'brightwater', no0: 'no', main0: 'main', backup0: 'backup', floating0: 'floating', needs0: 'needs' },
        },
        // b1
        {
          say: 'But say Brightwater grows. It gets its own block of public addresses and its own AS number, and connects to two providers. Now it runs BGP with both of them: external BGP, between autonomous systems.',
          cues: { grows1: 'grows', block1: 'block', as1: 'as', providers1: 'providers', bgp1: 'bgp', external1: 'external' },
        },
        // b2
        {
          say: 'It announces its block to both providers, so the internet can reach Brightwater through either one. And it chooses which provider carries its outbound traffic by policy, not by which link is faster.',
          cues: { announces2: 'announces', internet2: 'internet', either2: 'either', outbound2: 'outbound', policy2: 'policy', faster2: 'faster' },
        },
        // b3
        {
          say: 'Inside the clinics, it\'s still OSPF. BGP carries the outside world\'s routes, and OSPF carries the clinics\' own.',
          cues: { inside3: 'inside', ospf3: 'ospf', outside3: 'outside', own3: 'own' },
        },
        // b4
        {
          say: 'BGP between routers in different autonomous systems is external BGP, or eBGP, with an administrative distance of twenty. BGP between routers inside the same AS, spreading the outside routes across it, is internal BGP, or iBGP, with a distance of two hundred.',
          cues: { different4: 'different', ebgp4: 'ebgp', twenty4: 'twenty', inside4: 'inside', spreading4: 'spreading', ibgp4: 'ibgp', hundred4: 'hundred' },
        },
        // b5
        {
          say: 'Why rank internal BGP so low? For destinations inside its own network, a router should trust the view of OSPF or EIGRP over a route that merely passed through BGP. Two hundred loses to one hundred ten and ninety.',
          cues: { low5: 'low', destinations5: 'destinations', trust5: 'trust', merely5: 'merely', loses5: 'loses', ninety5: 'ninety' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam', at: 'top' }, say: 'On the exam: BGP is the exterior gateway protocol between autonomous systems. It\'s path vector, it runs over TCP port one seventy-nine, and it chooses paths by policy. External BGP has a distance of twenty, internal BGP two hundred.' },
      ],
    },
    {
      id: 'final',
      title: 'Every way a route arrives',
      short: 'How routes arrive',
      visual: { kind: 'anim', name: 'final-2-1' },
      beats: [
        // b0
        {
          say: 'Let\'s put today together on Brightwater. Some routes appear by themselves: every interface that\'s up adds its network, and its own address.',
          cues: { together0: 'together', themselves0: 'themselves', network0: 'network', address0: 'address' },
        },
        // b1
        {
          say: 'Some you type: R1\'s default route to the main provider, and the floating backup that waits at two fifty for the backhoe\'s next visit.',
          cues: { type1: 'type', default1: 'default', floating1: 'floating', fifty1: 'fifty', backhoes1: 'backhoes' },
        },
        // b2
        {
          say: 'And some the routers teach each other. OSPF across the three clinics, healing around a failed link by adding up cost. EIGRP would do the same job on an all-Cisco network, with a ready spare from DUAL. And BGP only arrives if Brightwater ever connects to two providers with its own addresses.',
          cues: { teach2: 'teach', healing2: 'healing', cost2: 'cost', eigrp2: 'eigrp', allcisco2: 'allcisco', spare2: 'spare', bgp2: 'bgp', providers2: 'providers' },
        },
        // b3
        {
          say: 'And the brackets in every learned route hold the same two things. The first, administrative distance, says how much the router trusts that kind of route. Here are today\'s, in one place, worth learning by heart.',
          cues: { brackets3: 'brackets', first3: 'first', trusts3: 'trusts', place3: 'place', heart3: 'heart' },
        },
        // b4
        {
          say: 'Connected, zero. Static, one. External BGP, twenty. EIGRP, ninety. OSPF, one hundred ten. RIP, one twenty. External EIGRP, one seventy. Internal BGP, two hundred. And our floating static, two fifty. Lower is more trusted, and next class, you\'ll see exactly when it decides.',
          cues: { static4: 'static', twenty4: 'twenty', ninety4: 'ninety', ten4: 'ten', seventy4: 'seventy', internal4: 'internal', fifty4: 'fifty', lower4: 'lower', decides4: 'decides', connected4: 'connected', zero4: 'zero', ebgp4: 'external', eigrp4: 'eigrp', ospf4: 'ospf', rip4: 'rip', onetwenty4: 'twenty#2', exteigrp4: 'external#2', floating4: 'floating' },
        },
        // b5
        {
          say: 'Before we finish, the look-alikes that cost points. IGP versus EGP: inside one organization, or between organizations. Link state versus distance vector: a full map of your own, or your neighbors\' summaries.',
          cues: { lookalikes5: 'lookalikes', igp5: 'igp', between5: 'between', link5: 'link', map5: 'map', summaries5: 'summaries' },
        },
        // b6
        {
          say: 'OSPF versus EIGRP: open standard, link state and cost; or Cisco, advanced distance vector, bandwidth and delay. And external versus internal BGP: between autonomous systems at twenty, or inside one at two hundred.',
          cues: { ospf6: 'ospf', cost6: 'cost', delay6: 'delay', external6: 'external', twenty6: 'twenty', hundred6: 'hundred' },
        },
        // b7
        {
          say: 'And a default route versus a floating static: the default route catches everything with no more specific match, and a floating static is a backup that stays hidden until the main route disappears. R1\'s floating static is a default route too.',
          cues: { default7: 'default', catches7: 'catches', specific7: 'specific', hidden7: 'hidden', disappears7: 'disappears', too7: 'too', r1s7: 'r1s' },
        },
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
        ...CHAPTER_2_1_MAP,
        current: 0,
        doneCues: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'],
        moveCue: 'move',
        // Part 2's items in its teaching order (= the order spoken)
        nextItemCues: ['n1', 'n2', 'n3', 'n4'],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map again. Today: reading a route, static and floating static routes, how routers share routes, OSPF, EIGRP and BGP. All done.',
          cues: { here: 'map', d1: 'route', d2: 'floating', d3: 'share', d4: 'ospf', d5: 'eigrp', d6: 'bgp', done0: 'done' },
          sfx: [['chime', 'done0']],
        },
        // b1
        {
          say: 'Next class: how a router chooses when several routes match, translating private addresses to share a public one, routing several networks over one cable, and two routers sharing one gateway.',
          cues: { move: 'next', n1: 'chooses', n2: 'translating', public1: 'public', n3: 'cable', n4: 'gateway' },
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
        rowCues: ['p', 'l26', 'next'],
        previewRows: true,
        sub: { d: 'About 2 hours · 2 evenings', p: 'About 2 hours · 2 evenings' },
        subCue: 'evenings0',
        // the pages row's text is pagesDesc alone (laid out by teach.js pagesFit: desktop one line, phone three)
        pagesDesc: [['Evening 1 · about 55 min', 'fiftyfive0'], ['p1 route line', 'line0'], ['p4 cost', 'cost0'], ['p5 the check', 'check0'], ['VRF, IS-IS: names', 'wait0']],
        lineCues: { l26: { desc: 'd26', opens: 'o26' } },
        labDesc: { 'ch2-1-let-the-routers-talk': 'Evening 2 · OSPF, the clinics' },
        // the "Next class: video part 2" row's phone description (Part 2's map `short`, the same text as Part 2's
        // class-plan videoShort)
        videoShort: { 2: 'Choosing, translating, sharing' },
        // the plan's rowPulse + b4 «there» (SHOW: the "Next class" row pulses)
        rowPulse: { talk1: 'l26', twentyfive1: 'l26', step3: 'l26', inst3: 'l26', vrf0: 'p', tables0: 'p', isis0: 'p', providers0: 'p', strange3: 'next', there4: 'next' },
        // Lab 26's own step numbers; note 1's empty slot appears on «instinct» (inst3) and its text types on «specific»
        labPanel: {
          lab: 'ch2-1-let-the-routers-talk',
          title: 'What you\'ll do in Lab 26',
          titleCue: 'read2',
          outlineCue: 'read2',
          items: [['1 · HQ\'s hand-typed routes', 'tbl2'], ['2 · OSPF: IDs and wildcards', 'wild2'], ['3 · Static and O side by side', 'side2'], ['4 · Remove the static routes', 'rm2'], ['5 · Cut HQ–South: [110/3]', 'cut2'], ['6 · Steer with cost 10', 'steer2']],
          notes: [['Step 3: longest prefix, not AD', 'specific3', 'inst3'], ['step 1: save as brightwater-2-1-ospf.pkt', 'saves3']],
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is about two hours, so split it over two evenings. Evening one: read pages one to six, about fifty-five minutes. The route line, the cost sums, and the feasibility check are all there to study slowly. Page one\'s short note on VRF, one router keeping several separate routing tables, and page three\'s mention of IS-IS, another link-state protocol, used by big providers. For those two, the names are enough; the detail can wait.',
          cues: { class0: 'class', hours0: 'hours', evenings0: 'evenings', p: 'six', fiftyfive0: 'fiftyfive', line0: 'line', cost0: 'cost', check0: 'check', slowly0: 'slowly', vrf0: 'vrf', tables0: 'tables', isis0: 'isis', providers0: 'providers', wait0: 'wait' },
        },
        // b1
        {
          say: 'Evening two is Lab twenty-six, Let the Routers Talk, about fifty-five minutes. It opens the golden file, your three-clinic model, saved at the end of Lab twenty-five.',
          cues: { l26: 'twentysix', talk1: 'talk', d26: 'fiftyfive', o26: 'golden', twentyfive1: 'twentyfive' },
        },
        // b2
        {
          say: 'You\'ll read HQ\'s hand-typed routes, turn on OSPF with router IDs and wildcard masks, and see static and OSPF routes side by side, then remove the statics. Then you\'ll cut the link from HQ to South, watch the route become one hundred ten slash three, and steer traffic with cost.',
          cues: { read2: 'read', tbl2: 'handtyped', wild2: 'wildcard', side2: 'side', rm2: 'remove', cut2: 'cut', become2: 'become', three2: 'three', steer2: 'steer' },
        },
        // b3
        {
          say: 'One step there asks which of two routes HQ uses: a static slash twenty-four, or an OSPF slash thirty-two. The answer is the OSPF one: a slash thirty-two is the more specific prefix, and the most specific match is checked before distance. If that feels strange, good: that\'s exactly where next class starts. Lab twenty-six\'s first step saves a copy under a new name, so your golden file stays as it was.',
          cues: { step3: 'step', static3: 'static', thirtytwo3: 'thirtytwo', inst3: 'answer', beats3: 'distance', prefix3: 'prefix', specific3: 'specific', saves3: 'saves', golden3: 'golden', was3: 'was', strange3: 'strange' },
        },
        // b4
        {
          say: 'Next class picks up exactly where this one stops: when several routes match, which one wins. I\'ll see you there.',
          cues: { next: 'next', match4: 'match', wins4: 'wins', there4: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_2_1
