// Narrated video lesson for chapter 3.1 (Organizational processes and procedures), PART 1 of 2: "Knowing what you have"
// (chapter pages 1–7: why-processes, diagrams, layer-diagrams, inventory, ipam, sla, survey). An ORIGINAL script written for
// listening, in the teacher voice, on the version 2 template documented at the top of ch-1-1-lesson.js. Part 2 ("Changing
// it safely", pages 8–12) is ch-3-1b-lesson.js.
//
// SOURCE OF TRUTH: the video plan, docs/video-plans/network-plus-3-1.md, which also holds the sections both parts share.
// This file is GENERATED from it by scripts/lesson-build/plan/gen.mjs: every say is the plan's SAY line word for word, and
// every cue comes from the beat's said → shown table (the key rules are in the header of ch-2-4-lesson.js). Change the plan
// first. Animations: src/components/guide/lessonAnims/np-3-1.js (the drawings both parts share) and np-3-1a.js … np-3-1c.js;
// title, map, plan, next and homework are teach.js scenes.
//
// Story: a storm takes out headquarters' second floor at 2 a.m., and nobody wrote anything down. Its four questions (which
// closet? what settings? who replaces it? what changed?) come back in final, the same night with the binder this class
// fills; the second and the fourth are handed to Part 2. Three spoken guesses, each answered aloud in the next beat (pauses
// stay off by default): layers b6 (G1), ipam b6 (G2), fifty b1 (G3).
// 26 scenes, 127 beats, 5,904 words.

// The chapter map both parts share; Part 2 imports it. Item order = teaching order = page order. The minutes are estimates
// until recording: replace them with the recorded lengths (the map scenes show them).
export const CHAPTER_3_1_MAP = {
  chapter: 'Chapter 3.1 · Processes and procedures',
  parts: [
    {
      title: 'Knowing what you have',
      short: 'Knowing what you have',
      minutes: 36,
      items: ['Four kinds of diagram', 'Diagrams by layer', 'Asset inventory', 'IP address management', 'Service-level agreements', 'Wireless surveys'],
    },
    {
      title: 'Changing it safely',
      short: 'Changing it safely',
      minutes: 32,
      items: ['End of life, end of support', 'Software updates', 'Change management', 'Configuration management', 'Which document, which process'],
    },
  ],
}

// what each lab is for, as the class plan says it (≤ 30 characters; both class-plan intros use it)
export const LAB_DESC_3_1 = {
  'ch3-1-draw-it-three-ways': 'Draw headquarters, 3 layers',
  'ch3-1-the-change-window': 'One change, start to finish',
  'ch3-1-golden-and-retired': 'A config check, a retirement',
}

// Lab 40's full title runs off a phone row; both intros and Part 2's homework show the short one
export const LAB_LABEL_3_1 = { 'ch3-1-golden-and-retired': 'Lab 40: The Golden Standard' }

const LESSON_3_1 = {
  id: 'np-3-1',
  version: 2,
  title: 'Organizational Processes and Procedures, Part 1: Knowing What You Have',
  partTitle: 'Knowing what you have',
  blurb: 'What you should know about a network before anything goes wrong. A storm night with no paperwork, and the documents that would have helped: physical and logical diagrams, rack diagrams and cable maps, and the same network drawn at layers 1, 2, and 3. The asset inventory, with licenses, warranties, and support contracts. IP address management, and how to pick a safe address. Service-level agreements, and what 99.9% means in minutes. And wireless surveys: reading a signal in dBm, and what a heat map shows you.',
  // the plan's estimate until recording (5,904 words at 156–181 a minute)
  minutes: 36,
  readyCheck: [
    {
      q: 'The label on a wall jack is gone, and you need to know which switch port it goes to. Which document do you open?',
      options: {
        A: 'Layer 3 diagram',
        B: 'SLA',
        C: 'Cable map',
        D: 'Heat map',
      },
      answer: 'C',
      explain: {
        A: 'A layer 3 diagram shows subnets, gateways, and routes. Wall jacks and switch ports aren\'t on it.',
        B: 'An SLA is a promise about a service, such as its uptime. It says nothing about cables.',
        C: 'Right. A cable map follows each run from the jack, through the patch panel, to the switch port. You can read it from either end.',
        D: 'A heat map shows how strong the Wi-Fi is in each spot. It doesn\'t show cables.',
      },
      rewatch: 'closer',
    },
    {
      q: 'A drawing shows two subnets with CoreSW\'s gateway address in each, and no port numbers. Which is it?',
      options: {
        A: 'Layer 3 diagram',
        B: 'Layer 1 diagram',
        C: 'Rack diagram',
        D: 'Cable map',
      },
      answer: 'A',
      explain: {
        A: 'Right. Subnets, gateways, and routes are layer 3. It leaves out the ports on purpose.',
        B: 'Layer 1 is the opposite: ports, cable types, and speeds, with no subnets.',
        C: 'A rack diagram shows which device sits at which U in one rack.',
        D: 'A cable map lists where each cable starts and ends, so it would be full of port numbers.',
      },
      rewatch: 'layers',
    },
    {
      q: 'The firewall still passes traffic, but it hasn\'t learned a new attack for two months. What most likely lapsed?',
      options: {
        A: 'Its warranty',
        B: 'Its perpetual license',
        C: 'The SLA',
        D: 'Its signature subscription',
      },
      answer: 'D',
      explain: {
        A: 'A warranty covers hardware that breaks. This firewall still works.',
        B: 'A perpetual license doesn\'t run out. You buy it once and keep that right to use the software.',
        C: 'An SLA is a promise about a service, such as an internet line. It doesn\'t bring the firewall new signatures.',
        D: 'Right. New signatures come with a subscription. When it ends, the firewall often keeps working with the old ones, so nobody notices.',
      },
      rewatch: 'license',
    },
    {
      q: 'A provider\'s SLA is 99.9% a month, windows excluded. It was down 25 minutes in the window and 40 outside it. What now?',
      options: {
        A: 'Broken: 65 minutes',
        B: 'Kept: 40 is less than 43.2',
        C: 'Broken: any daytime outage counts',
        D: 'Can\'t tell without a year of data',
      },
      answer: 'B',
      explain: {
        A: 'That adds the 25 minutes inside the maintenance window, and this SLA leaves those out.',
        B: 'Right. Take out the window first, then compare. 99.9% of a 30-day month allows 43.2 minutes, and 40 is under that.',
        C: 'The SLA counts minutes. One outage breaks it only if the month\'s total goes over 43.2.',
        D: 'This promise is measured by the month, so one month\'s minutes are enough.',
      },
      rewatch: 'fifty',
    },
    {
      q: 'Two spots measure −58 dBm and −74 dBm. Which is ready for a voice call?',
      options: {
        A: 'The −74 one: it\'s the bigger number',
        B: 'Both',
        C: 'The −58 one: it\'s closer to zero',
        D: 'Neither',
      },
      answer: 'C',
      explain: {
        A: 'These numbers are negative, so −74 is further from zero. It\'s the weaker signal.',
        B: 'The voice target is −67 dBm or better. −74 doesn\'t reach it.',
        C: 'Right. Closer to zero is stronger, and −58 is better than the −67 dBm target for voice.',
        D: '−58 dBm is a strong signal. It\'s well past the −67 dBm target for voice.',
      },
      rewatch: 'signal',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'The 2 a.m. call',
      noIntro: true,
      page: 'why-processes',
      visual: { kind: 'anim', name: 'night-open' },
      beats: [
        // b0
        {
          say: 'It\'s two o\'clock in the morning. A storm has knocked out the power at Brightwater\'s headquarters, long enough to empty the batteries. When it comes back, the second floor\'s network doesn\'t. No phones up there, no Wi-Fi, no computers. And the technician on call tonight has never been inside this building.',
          cues: { two0: 'two', storm0: 'storm', hq0: 'headquarters', batteries0: 'batteries', back0: 'back', second0: 'second', phones0: 'phones', wifi0: 'wifi', computers0: 'computers', technician0: 'technician', never0: 'never' },
          sfx: [['buzz', 'second0']],
        },
        // b1
        {
          say: 'The first idea is the natural one: drive over, and start looking. So here they are at quarter past two, opening doors. Which closet feeds the second floor? Nobody wrote it down.',
          cues: { drive1: 'drive', quarter1: 'quarter', doors1: 'doors', which1: 'which', nobody1: 'nobody' },
        },
        // b2
        {
          say: 'Say they find the switch. What settings should it have? And if it\'s dead, who replaces it, and how fast? So they start changing things to see what helps. And by three thirty, they can\'t say what they\'ve changed.',
          cues: { switch2: 'switch', settings2: 'settings', replaces2: 'replaces', changing2: 'changing', three2: 'three', changed2: 'changed' },
        },
        // b3
        {
          say: 'With luck, it\'s fixed by mid-morning. Now take the same storm, the same building, and the same technician, but with the right paperwork. Forty minutes. The technician didn\'t get any smarter. Somebody just wrote things down, weeks before the storm.',
          cues: { midmorning3: 'midmorning', same3: 'same', technician3: 'technician', with3k2: 'with#2', forty3: 'forty', smarter3: 'smarter', wrote3: 'wrote' },
          sfx: [['pop', 'with3k2'], ['chime', 'forty3']],
        },
      ],
    },
    {
      id: 'title',
      title: 'Title',
      short: 'Knowing what you have',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 3.1 · Part 1',
        title: 'Knowing what you have',
        pLines: ['Knowing', 'what you have'],
        sub: 'Organizational processes and procedures',
        icons: ['folder', 'rack', 'printer', 'wifi', 'router'],
        pill: { text: 'Part 1 of 2', cue: 'p1' },
      },
      beats: [
        // b0
        {
          say: 'Domain two was about building the network. Domain three, Network Operations, is about running it, day after day, without surprises. This is chapter three point one, part one: knowing what you have.',
          cues: { icons: 'building', almost: 'operations', days0: 'day', p1: 'one#2' },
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
        ...CHAPTER_3_1_MAP,
        current: 0,
        previewCue: 'preview',
        minutesCue: 'mins',
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6'],
        peekCues: { peek2: 1 },
        // Part 2's topics brighten as they're named (phone: its card opens on «Next»)
        peekItemCues: { 1: ['pk1', 'pk2', 'pk3', 'pk4', 'pk5'] },
        // the ring settles (phone: Part 1's card opens again) on b1 «six»
        peekEndCue: 'six1',
        // b0 «network» (its table row: a glow while the whole network is named)
        brightenCues: { net0: 0 },
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map. This chapter is two classes. Today is everything you should know about a network before anything goes wrong. Next class is how you change it without breaking it: old equipment, updates, change management, and configurations. Then we choose the right document for the job.',
          cues: { here: 'map', mins: 'classes', preview: 'today', net0: 'network', peek2: 'next', pk1: 'old', pk2: 'updates', pk3: 'change#2', pk4: 'configurations', pk5: 'choose' },
        },
        // b1
        {
          say: 'Today has six stops. Four kinds of diagram. Then the same network drawn layer by layer. The inventory: what you own, and who\'ll replace it. IP addresses, and who has which. Service-level agreements, where a promise turns into minutes. And wireless surveys, a map of something you can\'t see.',
          cues: { six1: 'six', i1: 'diagram', i2: 'layer', i3: 'inventory', i4: 'addresses', i5: 'servicelevel', i6: 'wireless' },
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
        rowCues: ['today', 'p', 'l38', 'v2', 'p2', 'l39', 'l40', 'quiz'],
        previewRows: true,
        labDesc: LAB_DESC_3_1,
        labLabel: LAB_LABEL_3_1,
        lineCues: { l38: { desc: 'd38', opens: 'o38' } },
        rowPulse: { layers1: 'l38', list1: 'l38', file1: 'l38' },
        // 2.4 Part 1's as built (desktop 392 ≤ 396, phone 516 ≤ 522)
        heights: { d: [44, 44, 72, 44, 44, 50, 50, 44], p: [58, 58, 76, 58, 58, 76, 76, 56] },
      },
      beats: [
        // b0
        {
          say: 'Here\'s how I\'ve planned it. This video is today\'s class. Your homework is pages one to seven, and then Lab thirty-eight, Draw It Three Ways.',
          cues: { today: 'video', p: 'seven', l38: 'thirtyeight' },
        },
        // b1
        {
          say: 'You\'ll take our own headquarters, ask its switches what\'s really there, and draw it at three layers. Then you\'ll build its inventory and its address sheet. It opens the file you saved at the end of Lab thirty-seven, the one with the healthy closets.',
          cues: { d38: 'headquarters', layers1: 'three', list1: 'inventory', file1: 'file', o38: 'thirtyseven' },
        },
        // b2
        {
          say: 'Then next class is part two: its pages, two more labs, thirty-nine and forty, and the chapter quiz, which covers both parts.',
          cues: { v2: 'two', p2: 'pages', l39: 'thirtynine', l40: 'forty', quiz: 'quiz' },
        },
      ],
    },
    {
      id: 'families',
      title: 'Four families of paperwork',
      short: 'Four families',
      page: 'why-processes',
      visual: { kind: 'anim', name: 'paper-families' },
      beats: [
        // b0
        {
          say: 'The exam objective sorts all this paperwork into four families. Take one switch, our second-floor switch, IDF2SW. Each family answers a different question about it.',
          cues: { four0: 'four', switch0: 'switch', idf2sw0: 'idf2sw', question0: 'question' },
        },
        // b1
        {
          say: 'Documentation answers: what do we have? Where it is, what it\'s plugged into, and who supports it. Life-cycle management answers: how long will it last, and what keeps it safe until then? Software gets updated. Equipment gets old, the vendor stops fixing it, and you want to plan for that day.',
          cues: { documentation1: 'documentation', have1: 'have', lifecycle1: 'lifecycle', last1: 'last', updated1: 'updated', stops1: 'stops', plan1: 'plan' },
        },
        // b2
        {
          say: 'Change management answers: how does it change? Somebody asks, somebody approves, and somebody writes down what was done. And configuration management answers: what are its settings now, and what should they be?',
          cues: { change2: 'change', chq2: 'change#2', asks2: 'asks', configuration2: 'configuration', settings2: 'settings', now2: 'now', should2: 'should' },
        },
        // b3
        {
          say: 'Now put the storm\'s four questions beside them. Which closet, and who replaces it? That\'s documentation, and that\'s today. What settings, and what changed? Those belong to the other families, and they\'re next class.',
          cues: { storms3: 'storms', closet3: 'closet', replaces3: 'replaces', today3: 'today', settings3: 'settings', changed3: 'changed', other3: 'other', next3: 'next' },
          sfx: [['tick', 'closet3']],
        },
        // b4
        {
          say: 'One more thing about the exam. Many of these questions give you a situation and ask which document or process fits. So for every page we add to the binder today, ask two things. What question does it answer? And what does it leave out?',
          cues: { exam4: 'exam', qs4: 'questions', fits4: 'fits', binder4: 'binder', answer4: 'question', leave4: 'leave' },
        },
      ],
    },
    {
      id: 'diagrams',
      title: 'Physical and logical',
      short: 'Physical, logical',
      page: 'diagrams',
      visual: { kind: 'anim', name: 'two-diagrams' },
      beats: [
        // b0
        {
          say: 'First, diagrams. Here\'s a piece of headquarters: two floors, two switches, and three computers. No single drawing can answer every question, so networks get drawn several ways.',
          cues: { floors0: 'floors', switches0: 'switches', three0: 'three', one0: 'drawing', several0: 'several' },
        },
        // b1
        {
          say: 'A physical diagram shows where things really are, and how they\'re connected: the building, the floor, the room, the closet, the cable, and the port at each end. You\'d use it to find a device, to plan a cable run, or to show a contractor where to drill. It won\'t tell you which VLAN anything is in.',
          cues: { physical1: 'physical', building1: 'building', room1: 'room', closet1: 'closet', cable1: 'cable', port1: 'port', find1: 'find', run1: 'run', contractor1: 'contractor', vlan1: 'vlan' },
        },
        // b2
        {
          say: 'A logical diagram shows how traffic flows, no matter where the boxes sit: subnets, VLANs, gateways, firewalls, VPN tunnels. You\'d use it when something can\'t be reached, or when you\'re planning a new subnet. It leaves out the rooms, the racks, and the cables.',
          cues: { logical2: 'logical', traffic2: 'traffic', subnets2: 'subnets', gate2: 'gateways', firewalls2: 'firewalls', tun2: 'tunnels', reached2: 'reached', planning2: 'planning', out2: 'rooms' },
        },
        // b3
        {
          say: 'I want you to watch where the computers go. Floor2PC is upstairs, in VLAN ten. StaffPC2 is downstairs, and it\'s in VLAN ten too. So on the logical diagram, they sit together. ExamPC2 is on the same floor as StaffPC2, but it\'s in VLAN twenty, so it sits apart. The logical diagram doesn\'t care about the stairs.',
          cues: { wat3: 'watch', computers3: 'computers', floor2pc3: 'floor2pc', staffpc23: 'staffpc2', ten3: 'ten#2', together3: 'together', exampc23: 'exampc2', twenty3: 'twenty', apart3: 'apart', stairs3: 'stairs' },
        },
        // b4
        {
          say: 'And each one goes out of date for a different reason. Move a switch, or run a new cable, and the physical diagram is wrong. Change an address, a VLAN, or a route, and it\'s the logical one. So after any change, ask yourself: which drawing just stopped being true?',
          cues: { move4: 'move', physical4: 'physical', change4: 'change', logical4: 'logical', which4: 'which' },
        },
        // b5 (exam pin)
        { pin: { type: 'exam', at: 'bottom' }, say: 'On the exam: where is it, and what is it plugged into? That\'s a physical diagram. How does traffic get from here to there? That\'s a logical one.', cues: { where5: 'where', plugged5: 'plugged', physical5: 'physical', traf5: 'traffic', logical5: 'logical' } },
      ],
    },
    {
      id: 'closer',
      title: 'Rack diagrams and cable maps',
      short: 'Rack and cable maps',
      page: 'diagrams',
      visual: { kind: 'anim', name: 'rack-cable' },
      beats: [
        // b0
        {
          say: 'Now go inside the closet, and you need two more. You\'ve met the first one, in chapter two point four: a rack diagram, also called a rack elevation. It\'s a drawing of the rack from the front, and often from the back too, with each device in its exact U position, the slot it sits in.',
          cues: { closet0: 'closet', two0: 'two', first0: 'first', rack0: 'rack', elevation0: 'elevation', front0: 'front', back0: 'back', position0: 'position' },
        },
        // b1
        {
          say: 'Here\'s the one for IDF-2. The patch panel, at U seven. Our switch, IDF2SW, at U five. The fiber panel at three, and the battery backup at the bottom. So you can plan. Is there space for one more switch? Is there a free outlet on the PDU, the rack\'s power strip? And is there room for the air to move?',
          cues: { idf21: 'idf2', patch1: 'patch', five1: 'five', fiber1: 'fiber', battery1: 'battery', space1: 'space', outlet1: 'outlet', pdu1: 'pdu', strip1: 'power', air1: 'air' },
        },
        // b2
        {
          say: 'And you can talk to somebody who\'s standing there. You both have the same drawing. You say: the switch at U five. And their hand goes to the right box. What it leaves out is where each cable goes after it leaves the rack.',
          cues: { talk2: 'talk', same2: 'same', five2: 'five', hand2: 'hand', leaves2: 'leaves', goes2: 'cable' },
          sfx: [['tick', 'hand2']],
        },
        // b3
        {
          say: 'The second one is the cable map. For each cable, it records the label, what\'s at both ends, the type and category, the length, and the test results. And here\'s what surprised me: often, a cable map isn\'t a map at all. It\'s a table.',
          cues: { cable3: 'cable', label3: 'label', ends3: 'ends', type3: 'type', len3: 'length', test3: 'test', sur3: 'surprised', often3: 'often', map3: 'map#3', table3: 'table' },
        },
        // b4
        {
          say: 'So let\'s read one row. Room two-fourteen, jack one. That\'s panel two A, port one. It\'s patched to IDF2SW, port F A zero slash one. Cat 6, thirty-eight meters. And it passed certification: a more advanced tester, a certifier, measured that it meets the standard for its category.',
          cues: { twofourteen4: 'twofourteen', panel4: 'panel', patched4: 'patched', cat4: 'cat', certification4: 'certification', certifier4: 'certifier', std4: 'standard' },
        },
        // b5
        {
          say: 'And a row reads both ways. Somebody calls: the jack in room two-fourteen is dead. Read it forward, and you\'re at a port you can touch. Or say you want to unplug that port. Read it backward, and you know whose jack goes dark. What it doesn\'t say is where that switch is.',
          cues: { row5: 'row', calls5: 'calls', dead5: 'dead', forward5: 'forward', touch5: 'touch', unplug5: 'unplug', backward5: 'backward', drk5: 'dark', where5: 'where' },
        },
      ],
    },
    {
      id: 'trace',
      title: 'One fault, four documents',
      short: 'Four documents',
      page: 'diagrams',
      visual: { kind: 'anim', name: 'four-docs' },
      beats: [
        // b0
        {
          say: 'Let me show you all four working together. It\'s an ordinary day, and a vet calls. Floor2PC, the computer in room two-fourteen, can\'t reach the records server. Everybody else can. Only this PC can\'t. Four documents, four questions, and one fault to find.',
          cues: { four0: 'four', vet0: 'vet', records0: 'records', everybody0: 'everybody', only0: 'only', questions0: 'questions', pc0: 'floor2pc', rm0: 'room' },
          sfx: [['buzz', 'vet0']],
        },
        // b1
        {
          say: 'First, the logical diagram: how should this traffic flow? The PC is in VLAN ten, on ten dot sixty-one dot ten dot zero, slash twenty-four. So is the records server. Same subnet, so nothing has to be routed, and we can leave the gateway alone. So start with what only this PC uses: its own cable.',
          cues: { logical1: 'logical', pc1: 'pc', vl1: 'vlan', twentyfour1: 'twentyfour', server1: 'server', same1: 'same', routed1: 'routed', on1: 'only', cable1: 'cable' },
        },
        // b2
        {
          say: 'Second, the cable map: which port is this PC on? You\'ve already read this row. Room two-fourteen, jack one, ends at IDF2SW, F A zero slash one.',
          cues: { cable2: 'cable', read2: 'read', jack2: 'jack', ends2: 'ends', idf2sw2: 'idf2sw' },
        },
        // b3
        {
          say: 'Third, the physical diagram: where is that switch? It\'s in IDF-2, the storeroom in the middle of the second floor. And fourth, the rack diagram: which box is it? U five, below the patch panel.',
          cues: { physical3: 'physical', idf23: 'idf2', second3: 'second', rack3: 'rack', five3: 'five', patch3: 'patch' },
        },
        // b4
        {
          say: 'You open the cabinet, and there it is: on panel two A, the patch cord for port one is hanging loose. You push it back in, and the link light comes on. Two minutes. You didn\'t search. You followed the paper.',
          cues: { cabinet4: 'cabinet', panel4: 'panel', port4: 'port', loose4: 'loose', push4: 'push', light4: 'light', minutes4: 'minutes', followed4: 'followed' },
          sfx: [['click', 'push4'], ['chime', 'minutes4']],
        },
        // b5
        {
          say: 'And remember the order, because each document handed you to the next one. How should it flow? Which port? Which room? Which box?',
          cues: { order5: 'order', hand5: 'handed', flow5: 'flow', port5: 'port', room5: 'room', box5: 'box' },
        },
      ],
    },
    {
      id: 'layers',
      title: 'The same network, three times',
      short: 'Three layers',
      page: 'layer-diagrams',
      visual: { kind: 'anim', name: 'layer-three-views' },
      beats: [
        // b0
        {
          say: 'The objective also splits diagrams a second way: by layer. Layer one is close to the physical diagram, without the walls and the rooms. Layers two and three split the logical one between them. Here\'s a small piece of our network: two switches and three computers. And watch what disappears from page to page.',
          cues: { layer0: 'layer', one0: 'one', walls0: 'walls', two0: 'two', log0: 'logical', switches0: 'switches', computers0: 'computers', disappears0: 'disappears', page0: 'page' },
        },
        // b1
        {
          say: 'Layer one is the hardware: the devices, the ports they use, the kind of cable, and the speed. Floor2PC goes to F A zero slash one, on Cat 6. And between the two switches there\'s fiber, at one gigabit: from gig zero slash two on CoreSW, to gig zero slash one on IDF2SW.',
          cues: { layer1: 'layer', ports1: 'ports', cable1: 'cable', speed1: 'speed', floor2pc1: 'floor2pc', cat1: 'cat', fiber1: 'fiber', gig1: 'gig', idf2sw1: 'idf2sw' },
        },
        // b2
        {
          say: 'What does it leave out? VLANs, and IP addresses. It helps you spot a missing cable, or a link that\'s slower than it should be. But say somebody puts Floor2PC\'s port in VLAN thirty, and the line between the switches isn\'t set up to carry thirty. The cable\'s perfect, the link light is on, and the PC is still cut off. This page won\'t show you why.',
          cues: { leave2: 'leave', vlans2: 'vlans', addresses2: 'addresses', missing2: 'missing', slower2: 'slower', port2: 'port', thirty2: 'thirty', carry2: 'carry', perfect2: 'perfect', cut2: 'cut', why2: 'why' },
        },
        // b3
        {
          say: 'Layer two. The same boxes, but now each port has a VLAN. StaffPC2 is in VLAN ten, and ExamPC2 in VLAN twenty. Upstairs, Floor2PC is in ten, with VLAN fifty for the phone on the same jack. And the line between the switches is a trunk, carrying ten, twenty, and fifty.',
          cues: { layer3: 'layer', boxes3: 'boxes', staffpc23: 'staffpc2', exampc23: 'exampc2', floor2pc3: 'floor2pc', fifty3: 'fifty', line3: 'line', trunk3: 'trunk', carrying3: 'carrying' },
        },
        // b4
        {
          say: 'Two more things from chapter two point two go here. Port channels: several links bundled into one. And what spanning tree decided: which switch is the root, and which port is blocked. So you open this page to see how far a VLAN reaches, or where a loop could form. What does it leave out? Routing. You can see VLAN ten and VLAN twenty. You can\'t see how anything gets from one to the other.',
          cues: { channels4: 'channels', root4: 'root', blocked4: 'blocked', reaches4: 'reaches', loop4: 'loop', lv4: 'leave', routing4: 'routing', ten4: 'ten', twenty4: 'twenty', one4: 'one#2' },
        },
        // b5
        {
          say: 'Layer three, and the picture comes apart. The boxes are now subnets, and each one matches a VLAN. Ten dot sixty-one dot ten holds StaffPC2 and Floor2PC. Ten dot sixty-one dot twenty holds ExamPC2. CoreSW stands between them. It\'s a switch that can also route, so it\'s the gateway you saw on the logical diagram. The phones have a subnet too, left off here. What does it leave out? Ports and cables.',
          cues: { layer5: 'layer', apart5: 'apart', subnets5: 'subnets', holds5: 'holds', twenty5: 'twenty', coresw5: 'coresw', between5: 'between', gateway5: 'gateway', phones5: 'phones', two5: 'left', out4: 'leave', ports5: 'ports', matches5: 'matches', routes5: 'route' },
        },
        // b6 (spoken guess G1, answered in b7)
        {
          say: 'Now look again, because a box is missing. IDF2SW was on the first two pages. It\'s still plugged in, and it\'s still working. So why isn\'t it on the layer three diagram? Don\'t think about where it is. Think about what this page is for.',
          cues: { missing6: 'missing', first6: 'first', working6: 'working', why6: 'why', dia5: 'diagram', for6: 'page' },
          predict: { id: 'missing-switch', q: 'IDF2SW is working. Why isn\'t it on the layer 3 diagram?', options: ['It has no IP address', 'It doesn\'t route between subnets', 'It\'s on a different floor'], answer: 1, reveal: 'Layer 3 shows how packets get from one subnet to another. IDF2SW only moves frames inside a VLAN.' },
        },
        // b7
        {
          say: 'Because it doesn\'t route. Layer three shows how packets get from one subnet to another, and that\'s CoreSW\'s job. IDF2SW only moves frames along, inside a VLAN. It does have an address, dot three, so we can manage it. So if you draw it on this page at all, draw it like the PCs: one more host in the ten subnet. That\'s how you\'ll do it in Lab thirty-eight.',
          cues: { route7: 'route', packets7: 'packets', core6: 'coresws', frames7: 'frames', address7: 'address', host7: 'host', sub6: 'ten', got6: 'thirtyeight', dot7: 'three#2', draw7: 'draw' },
          sfx: [['pop', 'got6']],
        },
        // b8
        {
          say: 'And why not put it all on one big page? Every port, every VLAN, every subnet, and now nobody can read it. That\'s why we split them. Page three of the chapter has a tool that flips between them.',
          cues: { big8: 'big', pile7: 'vlan', pile8: 'subnet', read8: 'read', split8: 'split', three8: 'three', flips8: 'flips' },
        },
      ],
    },
    {
      id: 'commands',
      title: 'Ask the switches',
      page: 'layer-diagrams',
      visual: { kind: 'anim', name: 'ask-switches' },
      beats: [
        // b0
        {
          say: 'So where does all this come from? Nobody remembers every port, and nobody has to. The switches know. You ask them, and you write down the answers. And each layer has its own commands.',
          cues: { remembers0: 'remembers', switches0: 'switches', write0: 'write', commands0: 'commands' },
        },
        // b1
        {
          say: 'I\'ll give you one to learn for each layer. Layer one: show CDP neighbors. Cisco devices introduce themselves to whatever they\'re plugged into, and this command lists them, with the port. For other vendors, it\'s show LLDP neighbors. Show interfaces status adds each port\'s speed. One trap I\'d watch for: CDP and LLDP work at layer two. But sort a command by what it tells you. Ports and cables? That goes on the layer one page.',
          cues: { cdp1: 'cdp', lists1: 'lists', cab1: 'introduce', port1: 'port', lldp1: 'lldp', status1: 'status', speed1: 'speed', trap1: 'trap', prot1: 'work', tell1: 'tells', pg1b: 'page', learn1: 'learn' },
        },
        // b2
        {
          say: 'Layer two: learn show VLAN brief, each VLAN and its ports. The helper is show interfaces trunk, what each trunk carries. Layer three: learn show IP route, the subnets. The helper is show IP interface brief, the gateway addresses. So the three to learn are CDP neighbors, VLAN brief, IP route. In Lab thirty-eight, you\'ll run all of these except the LLDP one.',
          cues: { vlan2: 'vlan', por2: 'ports', trunk2: 'trunk', three2: 'three', interface2: 'interface', route2: 'route', one2: 'learn#3', cdp2: 'cdp', vb2: 'vlan#3', rt2: 'route#2', thirtyeight2: 'thirtyeight', lldp2: 'lldp' },
        },
        // b3
        {
          say: 'There are also discovery tools that ask every device for you, and draw a first version. But somebody still has to check it, and add what a tool can\'t see, like a cable\'s category, or which room it goes to.',
          cues: { discovery3: 'discovery', first3: 'first', check3: 'check', see3: 'see', room3: 'room', cat3: 'category' },
        },
        // b4 (exam pin)
        { pin: { type: 'exam', at: 'bottom' }, say: 'On the exam: cable types, ports, and speeds are layer one. VLANs and trunks are layer two. Subnets, gateways, and routes are layer three.', cues: { cable4: 'cable', vlans4: 'vlans', subnets4: 'subnets' } },
      ],
    },
    {
      id: 'record',
      title: 'One line in the inventory',
      short: 'The inventory',
      page: 'inventory',
      visual: { kind: 'anim', name: 'asset-record' },
      beats: [
        // b0
        {
          say: 'The diagrams tell you where a device is, and what it\'s plugged into. They don\'t tell you who made it, who owns it, or who\'ll send you a new one. That\'s the asset inventory: a list of everything the organization owns that matters to the network.',
          cues: { where0: 'where', plugged0: 'plugged', made0: 'made', new0: 'new', inventory0: 'inventory', everything0: 'everything', net0: 'network' },
        },
        // b1
        {
          say: 'Here\'s one page of it, for our second-floor switch. First, the hardware. The make and model: a Cisco twenty-nine sixty. The serial number, because the vendor will ask for it. The asset tag, which is our own numbered label on the box. Where it is, down to the rack position. Who owns it, and when we bought it.',
          cues: { page1: 'page', hardware1: 'hardware', model1: 'model', serial1: 'serial', ven1: 'vendor', tag1: 'tag', label1: 'label', position1: 'position', owns1: 'owns', bought1: 'bought' },
          sfx: [['tick', 'tag1']],
        },
        // b2
        {
          say: 'Then the software: its name, its version, and where it\'s installed. One command, show version, gives you that, plus the model and the serial number. Then the licenses, the warranty, and the support contract. Those are the ones that cost money, so I\'ll take them slowly.',
          cues: { software2: 'software', version2: 'version', installed2: 'installed', show2: 'show', gives2: 'gives', mod2: 'model', licenses2: 'licenses', warranty2: 'warranty', support2: 'support', money2: 'money' },
        },
        // b3
        {
          say: 'You\'ll also hear a bigger name: configuration management database, or CMDB. Careful: here, configuration means more than a switch\'s settings. It\'s the inventory, plus how the pieces depend on each other. IDF2SW hangs off CoreSW, and the second floor\'s phones hang off IDF2SW. So if that switch fails, you can see who\'s going to call you.',
          cues: { lng3: 'bigger', database3: 'database', cmdb3: 'cmdb', settings3: 'settings', pieces3: 'pieces', hangs3: 'hangs', phones3: 'phones', fails3: 'fails', call3: 'call', plus3: 'inventory', conf3: 'configuration#2' },
        },
        // b4
        {
          say: 'And what doesn\'t belong here? How busy the switch is right now. That changes every second, and it\'s a job for monitoring, in chapter three point two. The switch\'s full settings don\'t belong here either. They\'re kept as a backup, and that\'s next class. The inventory is for facts that stay the same for months.',
          cues: { belong4: 'belong', busy4: 'busy', sec4: 'second', monitoring4: 'monitoring', set4: 'settings', backup4: 'backup', class4: 'class', months4: 'months' },
        },
      ],
    },
    {
      id: 'license',
      title: 'Licenses, warranty, support',
      short: 'License and support',
      page: 'inventory',
      visual: { kind: 'anim', name: 'license-support' },
      beats: [
        // b0
        {
          say: 'A license is your permission to use something. There are two kinds. A perpetual license, you buy once, and you keep it. Support for it usually still costs extra. A subscription, you have to renew, often every year. And if you don\'t, features can stop working.',
          cues: { permission0: 'permission', perpetual0: 'perpetual', buy0: 'buy', extra0: 'extra', subscription0: 'subscription', renew0: 'renew', stop0: 'stop' },
        },
        // b1
        {
          say: 'They\'re counted in different ways too: per device, per user, or per feature. So the inventory answers a money question. Say you paid for twenty seats. A seat is one user, or one device, that\'s allowed to use it. And twenty-three people use it. The vendor\'s audit will find that. Or only twelve use it, and you\'re wasting money every year.',
          cues: { device1: 'device', user1: 'user', feature1: 'feature', twenty1: 'twenty', twentythree1: 'twentythree', audit1: 'audit', twelve1: 'twelve', wasting1: 'wasting', seat1: 'seat' },
        },
        // b2
        {
          say: 'Here\'s the one that bites quietly. The clinic\'s firewall has a signature subscription. Signatures are descriptions of known attacks, and new ones arrive all the time. Say nobody renews it. The firewall doesn\'t stop. Traffic keeps passing, and everything looks fine. But no new signatures arrive, so a new attack can walk straight through. The early warning was a date, sitting in the inventory.',
          cues: { firewall2: 'firewall', learns2: 'signatures', renews2: 'renews', passing2: 'passing', fine2: 'fine', walk2: 'walk', date2: 'date', nosig2: 'signatures#2', sub2: 'subscription' },
        },
        // b3
        {
          say: 'Now the hardware. New equipment usually comes with a warranty: the maker\'s promise to repair or replace it if it fails, until a certain date. A support contract is something you pay for on top. It can add software updates, engineers you can call, and a faster replacement.',
          cues: { hardware3: 'hardware', warranty3: 'warranty', fai3: 'fails', dat3: 'date', contract3: 'contract', updates3: 'updates', engineers3: 'engineers', faster3: 'faster' },
        },
        // b4
        {
          say: 'How fast is faster? That\'s the level you bought. Next business day, the level we bought for IDF2SW: call on a Friday morning, and the new switch arrives on Monday. Around the clock with four-hour replacement costs more, but the new one comes within about four hours, even if you call at three in the morning.',
          cues: { level4: 'level', business4: 'business', friday4: 'friday', monday4: 'monday', clock4: 'clock', more4: 'more', fr4: 'four', three4: 'three', ours4: 'bought#2' },
          sfx: [['tick', 'monday4']],
        },
        // b5
        {
          say: 'And when you call, the vendor will ask for two things: the serial number, and the contract. With those, they open an RMA, a return merchandise authorization. That means they\'ve approved the return, and they ship you a new one. It\'s a short call, if the inventory is good.',
          cues: { vendor5: 'vendor', serial5: 'serial', contract5: 'contract', rma5: 'rma', return5: 'return', appr4: 'approved', ship5: 'ship', short5: 'short' },
          sfx: [['pop', 'short5']],
        },
      ],
    },
    {
      id: 'flaw',
      title: 'Are we affected?',
      page: 'inventory',
      visual: { kind: 'anim', name: 'flaw-search' },
      beats: [
        // b0
        {
          say: 'Now watch the inventory at work. A switch vendor announces a serious flaw. It affects the thirty-five sixty, running any version older than twelve two fifty-five. And the manager asks one question: are we affected?',
          cues: { announces0: 'announces', thirtyfive0: 'thirtyfive', older0: 'older', man0: 'manager', affected0: 'affected' },
          sfx: [['pop', 'announces0']],
        },
        // b1
        {
          say: 'Without an inventory, somebody logs into every device, at three sites, one after another, and hopes they didn\'t forget one. There goes the morning.',
          cues: { logs1: 'logs', three1: 'three', another1: 'another', forget1: 'forget', morning1: 'morning' },
        },
        // b2
        {
          say: 'With one, you filter. Model: thirty-five sixty. The rows fall away until one is left. Then the version. You compare versions part by part, from the left. Twelve two forty-four is older than twelve two fifty-five, because forty-four is less than fifty-five. And twelve one is older than both, because one is less than two.',
          cues: { filter2: 'filter', model2: 'model', fall2: 'fall', version2: 'version', part2: 'part', v44: 'fortyfour', v55: 'fiftyfive', less2: 'less', v1: 'one#3', both2: 'both', v2: 'two#3' },
        },
        // b3
        {
          say: 'That leaves one switch. CoreSW is our only thirty-five sixty, and it runs an older twelve two release. So yes, we\'re affected, by one switch. One minute, one answer. And the same record says it\'s under a support contract that includes updates, so we\'re allowed to download the fix. How you install it without breaking anything? That\'s next class.',
          cues: { one3: 'one', coresw3: 'coresw', onl3: 'only', release3: 'release', aff3: 'affected', minute3: 'minute', contract3: 'contract', download3: 'download', next3: 'next' },
          sfx: [['chime', 'minute3']],
        },
        // b4
        {
          pin: { type: 'exam', at: 'bottom' },
          say: 'On the exam: which devices run this version, or how fast will this one be replaced? That\'s the asset inventory. A license you have to renew is a subscription. One you buy once is perpetual.',
          cues: { run4: 'run', replaced4: 'replaced', inventory4: 'inventory', renew4: 'renew', perpetual4: 'perpetual' },
        },
      ],
    },
    {
      id: 'ipam',
      title: 'The address that looked free',
      short: 'It looked free',
      page: 'ipam',
      visual: { kind: 'anim', name: 'ipam-duplicate' },
      beats: [
        // b0
        {
          say: 'I want to stop for a moment, because you\'re halfway. The diagrams find the box. The layer views show how it\'s connected. The inventory tells you who made it, and who replaces it. If those three feel different now, you\'re in good shape. If they still blur together, start tonight with page two\'s worked example. Next, addresses.',
          cues: { halfway0: 'halfway', diagrams0: 'diagrams', views0: 'views', inventory0: 'inventory', th0: 'three', addresses0: 'addresses', blur0: 'blur' },
        },
        // b1
        {
          say: 'A new label printer arrives, and somebody has to give it an address. They try ten dot sixty-one dot ten dot forty. Nothing answers, so it looks free. They type it in, the printer prints, and everybody\'s happy.',
          cues: { printer1: 'printer', try1: 'try', nothing1: 'nothing', type1: 'type', prints1: 'prints' },
          sfx: [['pop', 'prints1']],
        },
        // b2
        {
          say: 'Until the afternoon. Now the printer works, and then it doesn\'t. And in an exam room, a tablet keeps dropping off the network, and coming back. Two strange faults, on two devices that have nothing to do with each other. Except for one thing.',
          cues: { works2: 'works', tablet2: 'tablet', strange2: 'strange', noth1: 'nothing', except2: 'except' },
          sfx: [['buzz', 'strange2']],
        },
        // b3
        {
          say: 'They have the same address. Dot forty sits inside CoreSW\'s DHCP pool, or scope: the addresses it hands out by itself. And the tablet already had it. It was only asleep when somebody checked. No answer doesn\'t mean nobody\'s home. So now a computer sends its ARP question, who has dot forty, and both of them answer. Traffic goes to one, then the other, and each keeps dropping out.',
          cues: { same3: 'same', pool3: 'pool', scope3: 'scope', hands3: 'hands', asleep3: 'asleep', home3: 'home', arp3: 'arp', both3: 'both', traffic3: 'traffic', drop2: 'dropping' },
        },
        // b4
        {
          say: 'What was missing is IPAM, IP address management: one record of every subnet and every address. For each subnet, it lists the network and its mask, the VLAN, what it\'s for, the gateway, which part DHCP hands out, and who has each static address. And it tells you how full it is.',
          cues: { ipam4: 'ipam', management4: 'management', every4: 'every', lst4: 'lists', mask4: 'mask', vlan4: 'vlan', gateway4: 'gateway', dhcp4: 'dhcp', static4: 'static', full4: 'full' },
        },
        // b5
        {
          say: 'Look at our own page. Dot one to dot twenty are excluded from the pool. They\'re for static addresses, the ones you set by hand. Dot one is the gateway. Dot three is IDF2SW. Dot six is our monitoring server. And from twenty-one up, DHCP hands them out. What it leaves out is where each device is. That\'s the inventory\'s job.',
          cues: { page5: 'page', twenty5: 'twenty', excluded5: 'excluded', static5: 'static', gateway5: 'gateway', idf2sw5: 'idf2sw', monitoring5: 'monitoring', twentyone5: 'twentyone', where5: 'where', inventorys5: 'inventorys' },
        },
        // b6 (spoken guess G2, answered in b7)
        {
          say: 'So, the printer. Here are three offers. Dot forty-one. Dot six. Or dot twelve. Which one would you give it? Hold each one against the page. Whose range is it in? And does somebody have it already?',
          cues: { printer6: 'printer', fortyone6: 'fortyone', six6: 'six', twelve6: 'twelve', which6: 'which', range6: 'range', have6: 'have' },
          predict: { id: 'printer-address', q: 'Which address would you give the new printer?', options: ['10.61.10.41', '10.61.10.6', '10.61.10.12'], answer: 2, reveal: '.41 is in the DHCP scope, so a client can be given it later. .6 is MonitorServer. .12 is in the static range and free: use it, and write it down.' },
        },
        // b7
        {
          say: 'Dot twelve. Dot forty-one belongs to DHCP, so sooner or later a client may get it. Dot six is taken. Twelve is in the static range, and nobody has it. If you checked the page before you picked, that\'s the habit. And then comes the step people skip: you write it down.',
          cues: { twelve7: 'twelve', fortyone7: 'fortyone', cl6: 'client', taken7: 'taken', static7: 'static', bef6: 'checked', habit7: 'habit', write7: 'write' },
          sfx: [['pop', 'twelve7']],
        },
      ],
    },
    {
      id: 'ddi',
      title: 'When a spreadsheet isn\'t enough',
      short: 'Beyond a spreadsheet',
      page: 'ipam',
      visual: { kind: 'anim', name: 'ddi-tool' },
      beats: [
        // b0
        {
          say: 'At a small site, that page can be a spreadsheet. It works until two people edit it at the same time, or until somebody forgets to write one down.',
          cues: { spreadsheet0: 'spreadsheet', two0: 'two', forgets0: 'forgets' },
        },
        // b1
        {
          say: 'So bigger networks use an IPAM tool, often sold as one product called DDI: DNS, DHCP, and IPAM. Don\'t mix up the last two. DHCP hands out addresses. IPAM keeps the record of all of them, the static ones too. It also scans for addresses nobody wrote down, remembers who had one last Tuesday, and stops you from planning two subnets that overlap.',
          cues: { tool1: 'tool', prod1: 'product', dns1: 'dns', dhcp1: 'dhcp', ip1: 'ipam#2', leases1: 'record', scans1: 'scans', wrote1: 'wrote', tuesday1: 'tuesday', planning1: 'planning', overlap1: 'overlap', hands1: 'hands', static1: 'static' },
        },
        // b2
        {
          say: 'My favorite is the warning. Say it tells you that a subnet is ninety-two percent full. Nothing is broken yet. You\'ve got time to make room, or plan a second subnet. Wait until it\'s really full, and the next laptop gets no lease. It gives itself a one sixty-nine dot two fifty-four address, and can\'t reach anything it needs.',
          cues: { warning2: 'warning', ninetytwo2: 'ninetytwo', time2: 'time', second2: 'second', full2k2: 'full#2', laptop2: 'laptop', sixtynine2: 'sixtynine', reaches2: 'reach' },
          sfx: [['buzz', 'laptop2']],
        },
        // b3 (exam pin)
        { pin: { type: 'exam', at: 'bottom' }, say: 'On the exam: before you give a device a static address, check the IPAM record. And if a subnet is filling up, the tool that warns you first is IPAM.', cues: { before3: 'before', check3: 'check', filling3: 'filling' } },
      ],
    },
    {
      id: 'sla',
      title: 'A promise with numbers in it',
      short: 'The SLA',
      page: 'sla',
      visual: { kind: 'anim', name: 'sla-contract' },
      beats: [
        // b0
        {
          say: 'Everything so far, we wrote about ourselves. The next page is a promise from somebody else. The internet line goes down, and you call the provider. They say: we\'ll look into it, it\'ll be fixed soon. How long is soon? An hour? Tomorrow?',
          cues: { promise0: 'promise', down0: 'down', call0: 'call', soon0: 'soon', tomorrow0: 'tomorrow' },
          sfx: [['buzz', 'down0']],
        },
        // b1
        {
          say: 'A service-level agreement, an SLA, turns soon into a number. It\'s a written agreement between a provider and a customer. It says what level of service you\'ll get, how it\'s measured, and what happens if you don\'t get it.',
          cues: { servicelevel1: 'servicelevel', written1: 'written', level1: 'level', measured1: 'measured', happens1: 'happens' },
        },
        // b2
        {
          say: 'You already know one. The pizza shop says: thirty minutes, or it\'s free. Thirty minutes is the target. The tracker in the app is the measurement. Free is what happens if they miss it. And the fine print says: not in storms. That\'s the part that doesn\'t count.',
          cues: { pizza2: 'pizza', thirty2: 'thirty', target2: 'target', tracker2: 'tracker', meas2: 'measurement', free2k2: 'free#2', fin2: 'print', storms2: 'storms', count2: 'count' },
        },
        // b3
        {
          say: 'And here\'s where the pizza helps the most. A free pizza doesn\'t save a party that\'s already ruined. A credit on your bill doesn\'t pay for an afternoon of canceled appointments. The SLA tells you what to expect. It doesn\'t stop the failure. That part is still your job.',
          cues: { piz3: 'pizza', party3: 'party', ruined3: 'ruined', credit3: 'credit', appointments3: 'appointments', expect3: 'expect', stop3: 'stop', job3: 'part' },
        },
        // b4
        {
          say: 'Now let\'s say this is ours, for headquarters\' internet line. Availability: ninety-nine point nine percent, each month, not each year. Response: a critical ticket is acknowledged within fifteen minutes. Resolution: a critical outage is fixed within four hours.',
          cues: { ours4: 'ours', availability4: 'availability', mo4: 'month', response4: 'response', acknowledged4: 'acknowledged', resolution4: 'resolution', fixed4: 'fixed' },
        },
        // b5
        {
          say: 'This is the pair people mix up, so I\'ll pull them apart. Response: somebody has answered, and taken the ticket. Resolution: it works again. So fifteen minutes after your call, the line can still be down, and the promise is kept. One more thing: your own team can be the provider too. Promise the clinic fifteen minutes, and that ticket goes to the top of your list.',
          cues: { pair5: 'pair', apart5: 'apart', answered5: 'answered', works5: 'works', still5: 'still', kept5: 'kept', team5: 'team', cli5: 'clinic', top5: 'top' },
        },
        // b6
        {
          say: 'The rest, you only need to recognize. Performance: the most latency, or delay, and the most packet loss you should see. Support hours, and who to escalate to: who comes in when the first person can\'t solve it. A monthly report. And service credits, money off the bill when they miss a target.',
          cues: { rest6: 'rest', latency6: 'latency', loss6: 'loss', hours6: 'hours', escalate6: 'escalate', slv6: 'solve', report6: 'report', credits6: 'credits', target6: 'target' },
        },
      ],
    },
    {
      id: 'nines',
      title: 'What a percentage costs in minutes',
      short: 'Percent to minutes',
      page: 'sla',
      visual: { kind: 'anim', name: 'uptime-steps' },
      beats: [
        // b0
        {
          say: 'Ninety-nine point nine percent sounds like always. So let\'s turn it into time, one step at a time. A month of thirty days. Times twenty-four hours. Times sixty minutes. That\'s forty-three thousand two hundred minutes in a month.',
          cues: { always0: 'always', time0: 'time', thirty0: 'thirty', twentyfour0: 'twentyfour', sixty0: 'sixty', fortythree0: 'fortythree', month0: 'minutes#2' },
        },
        // b1
        {
          say: 'If the line has to work ninety-nine point nine percent of that time, it may be down for the rest: point one percent. That\'s one part in a thousand. So divide by a thousand. Forty-three point two minutes. The line can be dead for almost three quarters of an hour, every single month, and the promise is kept.',
          cues: { work1: 'work', pct1: 'percent', rest1: 'rest', thousand1: 'thousand', divide1: 'divide', fortythree1: 'fortythree', dead1: 'dead', mon1: 'month', kept1: 'kept' },
          sfx: [['tick', 'fortythree1']],
        },
        // b2
        {
          say: 'Now the pattern. Each nine you add allows ten times less. So one more nine, ninety-nine point nine nine: four point three minutes a month. And one nine fewer, plain ninety-nine percent, is ten times more. That\'s over seven hours, every month.',
          cues: { ten2: 'ten', lab2: 'nine#4', four2: 'four', fewer2: 'fewer', plain2: 'plain', seven2: 'seven' },
        },
        // b3
        {
          say: 'People call ninety-nine point nine three nines. You may also see it per year. I wouldn\'t learn a table. Learn one line: three nines, forty-three minutes a month. Twelve of those is almost nine hours a year. Then move by ten. Four nines: divide by ten, and it\'s about fifty-three minutes. Five nines, divide again: about five minutes.',
          cues: { three3: 'three', year3: 'year', line3: 'line', ft3: 'fortythree', hours3: 'hours', move3: 'move', div3: 'divide', less3: 'ten#2', fiftythree3: 'fiftythree', again3: 'again', fivenines3: 'five', five3k2: 'about#2', twelve3: 'twelve' },
        },
      ],
    },
    {
      id: 'fifty',
      title: 'The fifty-minute month',
      short: '50 minutes down',
      page: 'sla',
      visual: { kind: 'anim', name: 'fifty-minutes' },
      beats: [
        // b0
        {
          say: 'Here\'s the kind of question to be ready for. Last month, our line was down for fifty minutes in all. Twenty of them were on a Sunday, at two in the morning, while the provider did planned work. The other thirty were on a Wednesday afternoon, with a full waiting room.',
          cues: { exam0: 'question', fifty0: 'fifty', sunday0: 'sunday', planned0: 'planned', wednesday0: 'wednesday', waiting0: 'waiting' },
          sfx: [['buzz', 'wednesday0']],
        },
        // b1 (spoken guess G3, answered in b2)
        {
          say: 'The SLA says ninety-nine point nine percent a month, and that\'s forty-three minutes. It also says: not counting the maintenance window, the hours agreed in advance for planned work. Ours is Sundays, from one to three. So, fifty minutes down. Did the provider break the promise? Before you compare, look at which minutes count.',
          cues: { says1: 'says', fortythree1: 'fortythree', window1: 'window', sundays1: 'sundays', fifty1: 'fifty', break1: 'break', count1: 'count' },
          predict: { id: 'fifty', q: '50 minutes down: 20 inside the maintenance window, 30 outside. The SLA is 99.9% a month, maintenance excluded. Broken?', options: ['Yes: 50 is more than 43.2', 'No: only 30 minutes count', 'Yes: any daytime outage breaks it'], answer: 1, reveal: 'Take out the 20 minutes in the window. 30 is less than 43.2, so the SLA is met, even though users suffered.' },
        },
        // b2
        {
          say: 'No. Do it in this order. Start with everything: fifty. Take out what doesn\'t count: the twenty on Sunday, because they\'re inside the window. That leaves thirty. Now compare: thirty is less than forty-three point two. The promise was kept, and there\'s no credit.',
          cues: { order2: 'order', fifty2: 'fifty', take2: 'take', in2: 'inside', thirty2: 'thirty', compare2: 'compare', kept2: 'kept' },
          sfx: [['pop', 'compare2']],
        },
        // b3
        {
          say: 'And it was still a terrible Wednesday. Both are true. If you took out the window before you compared, you\'ve got the method. And if a business wants those Sunday hours to count too, it has to ask for that before it signs.',
          cues: { terrible3: 'terrible', true3: 'true', cmp3: 'compared', method3: 'method', sunday3: 'sunday', ask3: 'ask', signs3: 'signs' },
        },
      ],
    },
    {
      id: 'links',
      title: 'Two lines, two providers',
      short: 'Two providers',
      page: 'sla',
      visual: { kind: 'anim', name: 'two-links' },
      beats: [
        // b0
        {
          say: 'The practice manager remembers that Wednesday. The promise was kept, and the waiting room was still full. Forty-three minutes is too long, so now they want four nines. But the provider only sells three. You could argue with the provider. Or you could stop depending on one line.',
          cues: { manager0: 'manager', wednesday0: 'wednesday', kept0: 'kept', fortythree0: 'fortythree', four0: 'four', thr0: 'three', argue0: 'argue', one0: 'one' },
        },
        // b1
        {
          say: 'Add a second line. Say line one is down point one percent of the time: one part in a thousand. Line two, the same. You only lose the internet when both are down at the same moment. That\'s a thousandth of a thousandth: one in a million. Four nines allows a hundred in a million. So two ordinary lines beat it, a hundred times over.',
          cues: { second1: 'second', one1: 'one', two1: 'two', both1: 'both', thousandth1: 'thousandth', million1: 'million', four1: 'four', beat1: 'beat', hundred1: 'hundred#2', part1: 'thousand', hunm1: 'hundred' },
        },
        // b2
        {
          say: 'But that sum has two conditions. First, the router has to switch over by itself, like the backup route in chapter two point one. And second, the lines have to be independent: two providers, and two routes into the building. If both cables lie in the same trench, one backhoe takes them both. And your one in a million happens on a Wednesday.',
          cues: { conditions2: 'conditions', switch2: 'switch', bk2: 'backup', sec2: 'second', independent2: 'independent', providers2: 'providers', routes2: 'routes', trench2: 'trench', backhoe2: 'backhoe', mil2: 'million', wednesday2: 'wednesday' },
          sfx: [['thud', 'backhoe2']],
        },
        // b3
        {
          say: 'So when the exam says the business needs more uptime than the SLA of its only link, the answer is a second, independent link, with automatic failover. You\'ve built one: the backup line in Lab twenty-seven. An SLA doesn\'t make a line better. A design does.',
          cues: { needs3: 'needs', only3: 'only', second3: 'second', failover3: 'failover', lab3: 'lab', design3: 'design' },
        },
      ],
    },
    {
      id: 'agreements',
      title: 'The SLA\'s relatives',
      page: 'sla',
      visual: { kind: 'anim', name: 'agreement-cards' },
      beats: [
        // b0
        {
          say: 'The SLA has four relatives, and any of them can turn up as an answer choice. The EULA, the end user license agreement: you accept it when you install software. The MOU, a memorandum of understanding: two partners write down what each intends to do. Say, Brightwater and an animal shelter plan a vaccination day together. Unlike an SLA, there\'s no measured target, and no credit if somebody\'s late.',
          cues: { relatives0: 'relatives', turn0: 'turn', eula0: 'eula', lic0: 'license', acc0: 'accept', mou0: 'mou', understanding0: 'understanding', intends0: 'intends', shelter0: 'shelter', vaccination0: 'vaccination', unlike0: 'unlike', target0: 'target', credit0: 'credit' },
          sfx: [['click', 'acc0']],
        },
        // b1
        {
          say: 'The NDA, a non-disclosure agreement. Somebody gets to see your information, and promises to keep it to themselves. And the AUP, an acceptable use policy: what users may do on the network, and what they may not. You click yes to it before you get a password.',
          cues: { nda1: 'nda', nondisclosure1: 'nondisclosure', promises1: 'promises', aup1: 'aup', policy1: 'policy', users1: 'users', net1: 'network', click1: 'click', pwd1: 'password' },
          sfx: [['click', 'click1']],
        },
        // b2
        {
          say: 'Let me try the words on a real case. A contractor is going to plan new cabling for us, and needs our network diagrams. Those drawings show every closet and every link. So before we hand them over, the contractor signs an NDA. Not an AUP, because nobody\'s getting a login. And not an SLA, because nobody\'s promising a service level.',
          cues: { case2: 'case', contractor2: 'contractor', cab2: 'cabling', diagrams2: 'diagrams', closet2: 'closet', hand2: 'hand', nda2: 'nda', aup2: 'aup', sla2: 'sla' },
          sfx: [['pop', 'nda2']],
        },
        // b3 (exam pin)
        { pin: { type: 'exam', at: 'bottom' }, say: 'On the exam, look for the cue words. Numbers and credits: SLA. Partners and intentions: MOU. Keep it secret: NDA. Rules for users: AUP. Terms for software: EULA.', cues: { cue3: 'cue', numbers3: 'numbers', partners3: 'partners', secret3: 'secret', rules3: 'rules', terms3: 'terms' } },
      ],
    },
    {
      id: 'signal',
      title: 'Reading a signal in dBm',
      short: 'Signal in dBm',
      page: 'survey',
      visual: { kind: 'anim', name: 'signal-ladder' },
      beats: [
        // b0
        {
          say: 'The last page in the binder is a picture of something you can\'t see: Wi-Fi coverage. To read it, you need one kind of number. How strong is the signal when it arrives? A device reports that as RSSI, received signal strength indicator, and it\'s usually given in dBm: decibels, compared with one milliwatt.',
          cues: { picture0: 'picture', read0: 'read', strong0: 'strong', rssi0: 'rssi', received0: 'received', dec0: 'decibels', milliwatt0: 'milliwatt' },
        },
        // b1
        {
          say: 'Two things trip people up. The first: the numbers are negative. On this scale, zero doesn\'t mean nothing. It means exactly one milliwatt. What reaches your laptop is a tiny part of that, so it lands below zero. And that means closer to zero is stronger. Minus fifty beats minus seventy, even though seventy looks bigger.',
          cues: { negative1: 'negative', zer1: 'nothing', exact1: 'exactly', mw1: 'milliwatt', tiny1: 'tiny', below1: 'below', closer1: 'closer', fifty1: 'fifty', seventy1: 'seventy', looks1: 'looks' },
        },
        // b2
        {
          say: 'The second: it isn\'t a ruler. You met this with antennas, in chapter two point three: ten decibels is ten times the power. So every ten steps down, ten times less. From minus fifty to minus sixty, ten times less. To minus seventy, ten times less again. That\'s a hundred times less than minus fifty.',
          cues: { ruler2: 'ruler', antennas2: 'antennas', pow2: 'power', steps2: 'steps', sixty2: 'sixty', seventy2: 'seventy', hundred2: 'hundred' },
        },
        // b3
        {
          say: 'So what\'s good enough? Walk away from the access point. Minus thirty to minus fifty: excellent, you\'re right beside it. Minus sixty-seven or better: good enough for voice and video calls. Around minus seventy: fine for web and email. Minus eighty and weaker: slow, and it drops. Of those, I\'d learn minus sixty-seven.',
          cues: { walk3: 'walk', excellent3: 'excellent', sixtyseven3: 'sixtyseven', voice3: 'voice', web3: 'web', eighty3: 'eighty', learn3: 'learn' },
        },
        // b4
        {
          say: 'One more number goes with it. There\'s always some radio noise, and the signal has to stand out above it. That gap is the signal-to-noise ratio, SNR. Signal at minus sixty-five, noise at minus ninety: a gap of twenty-five dB. Aim for twenty-five or more. Now raise the noise to minus seventy. The same signal, but the gap is only five, and the connection struggles.',
          cues: { num4: 'number', noise4: 'noise', above4: 'above', signaltonoise4: 'signaltonoise', snr4: 'snr', sixtyfive4: 'sixtyfive', ninety4: 'ninety', count4: 'gap#2', twentyfive4: 'twentyfive', targ4: 'aim', noisy4: 'raise', same4: 'same', struggles4: 'struggles' },
        },
        // b5 (exam pin)
        { pin: { type: 'exam', at: 'bottom' }, say: 'On the exam: signal strength is in dBm, it\'s negative, and closer to zero is stronger. For voice, look for minus sixty-seven or better.', cues: { strength5: 'strength', neg5: 'negative', zero5: 'zero', voice5: 'voice' } },
      ],
    },
    {
      id: 'surveys',
      title: 'Predict, listen, connect',
      short: 'Three surveys',
      page: 'survey',
      visual: { kind: 'anim', name: 'three-surveys' },
      beats: [
        // b0
        {
          say: 'A wireless survey, or site survey, predicts, or measures, how Wi-Fi behaves in a real building. A floor plan alone won\'t tell you, because walls, metal shelves, and even people get in the way of the signal. There are three kinds. One predicts, one listens, and one connects.',
          cues: { site0: 'site', predicts0: 'predicts', real0: 'real', plan0: 'plan', walls0: 'walls', shelves0: 'shelves', people0: 'people', three0: 'three', before0: 'predicts#2', listens0: 'listens', connects0: 'connects' },
        },
        // b1
        {
          say: 'Predictive comes first, before anything is installed. You give the software your floor plan, and what the walls are made of. It works out how many access points you need, and where. But nobody has measured anything yet. If you tell it the wrong wall, it draws you the wrong map.',
          cues: { predictive1: 'predictive', software1: 'software', made1: 'made', points1: 'points', where1: 'where', measured1: 'measured', wrong1: 'wrong' },
        },
        // b2
        {
          say: 'Passive usually comes once the access points are up. You walk the building with a survey tool that only listens. It hears each access point around you: how strong, how noisy, on which channel. That\'s how you find a weak corner, interference, or a rogue access point, one that nobody approved.',
          cues: { passive2: 'passive', walk2: 'walk', listens2: 'listens', hears2: 'hears', chan2: 'channel', weak2: 'weak', interference2: 'interference', rogue2: 'rogue' },
        },
        // b3
        {
          say: 'Active means that the survey tool joins the network and uses it. Now you measure throughput, the real speed, then latency and packet loss, and whether the connection survives the walk from one access point to the next. Passive tells you that the signal is there. Active tells you that it works.',
          cues: { active3: 'active', joins3: 'joins', throughput3: 'throughput', lat3: 'latency', loss3: 'loss', survives3: 'survives', next3: 'next', passive3: 'passive', there3: 'there', active3b: 'active#2', works3: 'works' },
          sfx: [['tick', 'survives3']],
        },
        // b4
        {
          pin: { type: 'exam', at: 'bottom' },
          say: 'On the exam: a floor plan and software, nothing installed yet: predictive. Walk around and only listen: passive. Join the network, and measure how fast it really is: active.',
          cues: { pred4: 'predictive', pass4: 'passive', act4: 'active' },
        },
      ],
    },
    {
      id: 'heatmap',
      title: 'Room 218',
      page: 'survey',
      visual: { kind: 'anim', name: 'heat-map-218' },
      beats: [
        // b0
        {
          say: 'The result of a survey is a heat map: your floor plan, colored or shaded by how strong the signal is at each spot. Let me show you ours. For our second floor, the predictive survey said three access points. They went up. Then the passive survey found a weak patch. Consulting room two-eighteen: minus seventy-eight.',
          cues: { heat0: 'heat', strong0: 'strong', spot0: 'spot', flr0: 'floor#2', three0: 'three', passive0: 'passive', patch0: 'patch', twoeighteen0: 'twoeighteen', seventyeight0: 'seventyeight' },
        },
        // b1
        {
          say: 'The map shows where it\'s weak. It doesn\'t show why. So look at the wall. On the other side is the X-ray room, lined with lead. Lead stops X-rays, and it blocks Wi-Fi too. The closest access point is a few steps away, and its signal barely gets through. The software only knows the walls you describe, and nobody had told it about the lead.',
          cues: { where1: 'where', wall1: 'wall', xray1: 'xray', lead1: 'lead', blocks1: 'blocks', closest1: 'closest', steps1: 'steps', thr1: 'through', software1: 'software', told1: 'told' },
        },
        // b2
        {
          say: 'The instinct is to turn up the power. But the wall would still be there. So they move one access point, four meters along the corridor, to where its signal misses that wall. Then they measure again. Minus sixty-four. Is that enough for a phone call in there? Minus sixty-four is closer to zero than minus sixty-seven, so yes.',
          cues: { power2: 'power', still2: 'still', move2: 'move', four2: 'four', misses2: 'misses', again2: 'again', sixtyfour2: 'sixtyfour', enough2: 'enough', closer2: 'closer', sixtyseven2: 'sixtyseven', yes2: 'yes' },
          sfx: [['tick', 'sixtyfour2'], ['chime', 'yes2']],
        },
        // b3
        {
          say: 'Last, the active survey. Somebody walks the corridor on a Wi-Fi call, and the call stays clear. And then the heat maps go in the binder, because they\'re the baseline. When somebody says the Wi-Fi was better last year, you can measure again, and compare.',
          cues: { active3: 'active', corr3: 'corridor', clear3: 'clear', binder3: 'binder', baseline3: 'baseline', bett3: 'better', meas3: 'measure', compare3: 'compare' },
        },
        // b4
        {
          say: 'And survey again when the building changes: a new wall, new metal shelves, or a room with a new job. A heat map is like each document today. It\'s true on the day you make it.',
          cues: { chg4: 'changes', wall4: 'wall', shelves4: 'shelves', job4: 'job', tod4: 'today', true4: 'true' },
        },
      ],
    },
    {
      id: 'final',
      title: 'The same night, with the binder',
      short: 'With the binder',
      visual: { kind: 'anim', name: 'night-binder' },
      beats: [
        // b0
        {
          say: 'So, back to two in the morning. The same storm. The same technician, who has still never been inside this building. But this time, there\'s a binder.',
          cues: { two0: 'two', storm0: 'storm', technician0: 'technician', never0: 'never', binder0: 'binder' },
          sfx: [['pop', 'binder0']],
        },
        // b1
        {
          say: 'Which closet? The physical diagram: the second floor hangs off IDF-2, the storeroom in the middle of the floor. Which box? The rack diagram: U five. And what\'s it plugged into? The layer one diagram: gig zero slash one, over fiber, to CoreSW. That\'s the first question answered, before they\'ve climbed the stairs.',
          cues: { physical1: 'physical', storeroom1: 'storeroom', rack1: 'rack', five1: 'five', layer1: 'layer', gig1: 'gig', fib1: 'fiber', coresw1: 'coresw', answered1: 'answered', stairs1: 'stairs' },
        },
        // b2
        {
          say: 'At the closet, the switch has power, but it came back with settings missing. So last night\'s backup goes back on. Is it right? The layer two page says what this line should carry: VLANs ten, twenty, and fifty. It matches. How a switch can lose settings, and why that backup exists, is next class.',
          cues: { power2: 'power', missing2: 'missing', backup2: 'backup', right2: 'right', layer2: 'layer', ten2: 'ten', matches2: 'matches', lose2: 'lose', nxt2: 'next' },
        },
        // b3
        {
          say: 'And if the switch had been dead? Then the inventory page: its serial number, and a contract with replacement on the next business day. One short call. And the address page says it\'s dot three, so the new switch gets the same address as the old one. The second floor waits for the box, but nobody\'s guessing. That\'s the third question.',
          cues: { dead3: 'dead', inventory3: 'inventory', contr3: 'contract', call3: 'call', address3: 'address', same3: 'same', waits3: 'waits', guessing3: 'guessing', third3: 'third' },
        },
        // b4
        {
          say: 'And two pages stay in the binder. The SLA, because the internet line did nothing wrong tonight. And the wireless survey, because nobody moved a wall. That\'s a skill too: knowing which page you don\'t need.',
          cues: { two4: 'two', sla4: 'sla', survey4: 'survey', mov4: 'moved', need4: 'need' },
        },
        // b5
        {
          say: 'Two forty. The second floor\'s lights come on. Forty minutes, and the technician writes down what was wrong and what they did. What changed? That\'s the storm\'s last question, and it\'s for next class. Nobody was a genius tonight. Weeks ago, on a quiet afternoon, somebody wrote down what we have. And every time something moved, they fixed the page. After Lab thirty-eight, that somebody is you.',
          cues: { forty5: 'forty', lights5: 'lights', writes5: 'writes', did5: 'did', chg5: 'changed', nxt5: 'next', gen5: 'genius', quiet5: 'quiet', wrote5: 'wrote', thirtyeight5: 'thirtyeight', fixed5: 'fixed' },
          sfx: [['chime', 'lights5'], ['thud', 'did5', 0.35]],
        },
      ],
    },
    {
      id: 'next',
      title: 'The map, done',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'part-map',
        ...CHAPTER_3_1_MAP,
        current: 0,
        doneCues: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'],
        moveCue: 'move',
        nextItemCues: ['n1', 'n2', 'n3', 'n4', 'n5'],
        brightenCues: { done0: 0, break1: 1 },
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map again, and this time, each page has its question. Diagrams: where is it, and how does traffic flow? The layers: which ports, which VLANs, which subnets? The inventory: what is it, and who replaces it? IP addresses: who has which, and what\'s free? Service levels: what were we promised? And wireless surveys: where does the signal reach? Match the question to the page, and you\'ve got today.',
          cues: { here: 'map', d1: 'diagrams', d2: 'layers', d3: 'inventory', d4: 'addresses', d5: 'levels', d6: 'wireless', done0: 'match' },
          sfx: [['pop', 'done0']],
        },
        // b1
        {
          say: 'Next class: changing all of it without breaking it. When equipment reaches its end of life. How to update software safely. Then change management, and configuration management. And finally, which document or process fits which situation.',
          cues: { move: 'next', break1: 'breaking', n1: 'life', n2: 'software', n3: 'change', n4: 'configuration', n5: 'document' },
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
        rowCues: ['p', 'l38', 'next'],
        previewRows: true,
        sub: { d: 'About 1 h 40 min · 2 evenings', p: 'About 1 h 40 min · 2 evenings' },
        subCue: 'evenings0',
        pagesDesc: [['Evening 1 · about 50 min', 'fifty0'], ['p3: layer views', 'flip0'], ['p6: guess, then type', 'guess0']],
        lineCues: { l38: { desc: 'd38', opens: 'o38' } },
        labDesc: { 'ch3-1-draw-it-three-ways': 'Evening 2 · draw what\'s there' },
        videoShort: { 2: 'Changing it safely' },
        rowPulse: { calc0: 'p', file1: 'l38', sv1: 'l38', keep1: 'l38', papers1: 'l38', core2b: 'l38', both2b: 'l38', sta5b: 'l38', per3b: 'l38', tech4: 'l38', quiz6: 'next', there6: 'next' },
        descAppend: {
          l38: { d: [['saves brightwater-3-1-docs.pkt · Lab 39 opens it', 'saves1', 1]], p: [] },
          next: { d: [[' · starts with one short command', 'cmd6']], p: [['First: one short command', 'cmd6', 1]] },
        },
        phoneBarRoom: 7,
        phoneLabExtra: { l38: ['saves brightwater-3-1-docs.pkt', 'saves1'] },
        // the blank second line takes the phone's typed "First: one short command"
        rowDesc: { next: { p: ['Changing it safely', ' '] } },
        // the item numbers are Lab 38's own step numbers; the fourth value is the item's glow cue
        labPanel: {
          lab: 'ch3-1-draw-it-three-ways',
          title: 'What you\'ll do in Lab 38',
          titleCue: 'i1b',
          outlineCue: 'l38',
          previewItems: true,
          items: [['1 · Layer 1: CDP, interfaces status', 'i1b', undefined, 'sta5b'], ['2 · Layer 2: VLANs, trunks', 'i2b', undefined, 'both2b'], ['3 · Layer 3: subnets, gateways', 'i3b', undefined, 'two2b'], ['4 · Inventory: show version', 'i4b', undefined, 'tab3b'], ['5 · Addresses: show ip dhcp binding', 'i5b', undefined, 'n5b'], ['6 · Trace Floor2PC, page by page', 'i6b', undefined, 'agree4']],
        },
        // one reminder at a time in the panel's notes place (each leaves when the next arrives)
        footNotes: [
          { d: 'Beside you: Lab 35 port map, Lab 36 rack', p: ['Beside you: Lab 35 port map, Lab 36 rack'], cue: 'papers1', glowCue: 'rack1' },
          { d: 'CDP: no PCs, no servers', p: ['CDP: no PCs, no servers'], cue: 'n6b' },
          { d: 'PCs, servers: from the canvas', p: ['PCs, servers: from the canvas'], cue: 'n7b' },
          { d: 'Passwords: in the lab\'s hints', p: ['Passwords: in the lab\'s hints'], cue: 'n8b', glowCue: 'rep5b' },
          { d: '5 subnets here, not 2', p: ['5 subnets here, not 2'], cue: 'n0b' },
          { d: 'No warranty date? Write unknown', p: ['No warranty date? Write unknown'], cue: 'n4b', glowCue: 'unk3b' },
          { d: 'Half are leases, half set by hand', p: ['Half are leases, half set by hand'], cue: 'n5b' },
          { d: 'Beside you: Lab 35 port map, Lab 36 rack', p: ['Beside you: Lab 35 port map, Lab 36 rack'], cue: 'i6b', outCue: 'quiz6' },
          { d: 'Chapter quiz: after part 2', p: ['Chapter quiz: after part 2'], cue: 'quiz6' },
        ],
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is about an hour and forty minutes, so split it over two evenings. Evening one: read pages one to seven, about fifty minutes. On page three, flip through the layer views. And on page six, guess before you type a number into the uptime calculator.',
          cues: { class0: 'class', half0: 'forty', evenings0: 'evenings', p: 'seven', fifty0: 'fifty', flip0: 'flip', panel0: 'six', guess0: 'guess', calc0: 'calculator' },
        },
        // b1
        {
          say: 'Evening two is Lab thirty-eight, Draw It Three Ways, about fifty minutes. It opens the file you saved at the end of Lab thirty-seven, brightwater two dash four dash healthy. First, save a copy as brightwater three dash one dash docs, because the next lab opens that one. And keep two papers beside you: your port map from Lab thirty-five, and your rack drawing from Lab thirty-six.',
          cues: { l38: 'thirtyeight', d38: 'fifty', file1: 'file', sv1: 'saved', o38: 'healthy', saves1: 'copy', keep1: 'next', papers1: 'papers', map1: 'map', rack1: 'rack' },
        },
        // b2
        {
          say: 'Layer one starts on CoreSW. Show CDP neighbors won\'t list the PCs and servers, because they don\'t introduce themselves. For those, look at the canvas, and use show interfaces status for the speed. Layer two is VLANs and trunks, on both switches. IDF2SW will ask for the passwords you set in Lab thirty-seven, and the hint in that step repeats them.',
          cues: { core2b: 'coresw', i1b: 'one', i2b: 'vlans', n6b: 'cdp', n7b: 'canvas', sta5b: 'status', both2b: 'both', n8b: 'passwords', rep5b: 'repeats' },
        },
        // b3
        {
          say: 'Layer three is subnets and gateways, and yours will be bigger than mine: CoreSW has five subnets, not two. Then show version, on both switches, fills your inventory table. If you don\'t know when a warranty ends, write unknown. That\'s an honest answer, and it tells the next person what to find out.',
          cues: { i4b: 'version', tab3b: 'table', n4b: 'warranty', unk3b: 'unknown', per3b: 'person', i3b: 'three', n0b: 'bigger', two2b: 'five' },
        },
        // b4
        {
          say: 'The DHCP bindings fill half of your address sheet. The other half is the static addresses, the ones you set by hand in earlier labs. And for the last step, you trace Floor2PC through every page you made. If all the pages agree, you could hand them to that technician, at two in the morning.',
          cues: { i5b: 'bindings', i6b: 'trace', n5b: 'static', agree4: 'agree', tech4: 'technician' },
        },
        // b5
        {
          say: 'Leave the chapter quiz until after next class. It covers both parts. Next time, somebody types one short command at ten in the morning, and the whole second floor goes quiet. I\'ll see you there.',
          cues: { quiz6: 'quiz', next: 'class', cmd6: 'command', there6: 'quiet' },
        },
      ],
    },
  ],
}

export default LESSON_3_1
