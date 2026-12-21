// Narrated video lesson for chapter 2.2 (Switching technologies and features), PART 1 of 2: "VLANs, trunks, and SVIs"
// (chapter pages 1–6: switching-basics, vlans, trunking, native-vlan, voice-vlan, svi). An ORIGINAL script written for
// listening, in the teacher voice, following the version 2 template documented at the top of ch-1-1-lesson.js. Part 2
// ("Links and loops", pages 7–12) is ch-2-2b-lesson.js. The two parts replaced the chapter's v1 pilot when they shipped
// (2026-12-21, after the full five-reviewer panel in two rounds); the pilot files were deleted.
//
// SOURCE OF TRUTH: the approved video plan, docs/video-plans/network-plus-2-2.md (APPROVED v2.2), which also holds the
// sections both parts share (the chapter map, the learning path, the class-plan rows of both parts, LAB_DESC_2_2, the
// shared drawings in np-2-2.js). This file is GENERATED from the plan by the scratchpad generator (p22/lesson/gen.mjs):
// every `say` is the plan's SAY line word for word (exam pins included), and every cue comes from the beat's said → shown
// table («word» → key = the word lower-cased with everything but letters and digits removed PLUS the beat number, «word#2»
// = its second occurrence in the beat (key + 'k2'), «word→key» = an explicit key; keys are unique within a scene). Sound
// effects are the ones the tables name ("sfx …", "(pop)", "(…, whoosh)"). Change the plan first, then this file; the
// `// bN` comment above each beat is the plan's beat label. `visual` holds the per-scene data the plan gives as data (the
// title, map, class-plan and homework options); the scene builders draw the rest from the plan's tables.
// Animation components: src/components/guide/lessonAnims/np-2-2.js (the drawings both parts share: CoreMap + coreGeo,
// FrameBar, SwitchPair, DoubleTagFrame, WallJack), np-2-2a.js (open, switch-job, vlans, vlan-db, tag, trunk-config) and
// np-2-2b.js (native, hopping, svi-mgmt, svi-route, svi-up, voice, final); title, map, plan, next1 and homework1 are
// teach.js scenes.
//
// Story: a desk at Brightwater's renovated headquarters: one wall jack, one cable, an IP phone and a PC plugged into the
// back of the phone, and both get addresses from CoreSW's DHCP in two different subnets (10.61.50.21 and 10.61.10.21). The
// question "One port, two networks: how?" docks at the end of the open and is answered in voice b7 (the five steps on the
// desk). The second thread is Dana's five-item audit of BldgSW (Lab 29), ticked one by one ("one of five" … "five of
// five" in svi-mgmt b5). Three spoken guesses, each answered aloud in the next beat and carried as the plan's `predict`
// object (pauses stay off by default): tag b4 → b5 (G1), native b2 → b3 (G2), svi-up b3 → b4 (G3).
//
// Scenes (18, 120 beats, 4,996 words): open (desk-open) · title (title-icons) · map (part-map, two parts) · plan
// (class-plan intro, all 8 rows) · switch-job · vlans (vlan-split) · vlan-db (exam pin) · tag (dot1q-tag, exam pin) ·
// trunk-config · native (native-vlan) · hopping (vlan-hop, exam pin) · svi-mgmt · svi-route · svi-up (exam pin) · voice
// (voice-vlan, exam pin) · final (final-2-2) · next1 (part-map closing) · homework1 (class-plan homework + labPanel, Lab
// 29). Every transition dissolves (no match cuts). Not recorded yet: no audio module (lessons.js registers the bare
// lesson as a draft).

// The chapter map both parts share (plan "Shared sections → The chapter map"); Part 2 imports it. Both parts' items are
// in their teaching order (Part 1 teaches SVIs before the voice VLAN; Part 2 spanning tree before link aggregation).
// `minutes` are estimates until recording (plan "Length": 4,993 words ≈ 33 min for Part 1, 5,071 ≈ 33 for Part 2 at
// 152 wpm); replace them with the recorded lengths (the part-map shows them on each map scene's minutes cue).
export const CHAPTER_2_2_MAP = {
  chapter: 'Chapter 2.2 · Switching',
  parts: [
    {
      title: 'VLANs, trunks, and SVIs',
      short: 'VLANs, trunks, and SVIs',
      minutes: 30,
      items: ['VLANs and the VLAN database', '802.1Q trunks and tags', 'The native VLAN', 'SVIs', 'Voice VLANs'],
    },
    {
      title: 'Links and loops',
      short: 'Links and loops',
      minutes: 31,
      items: ['Why loops are deadly', 'How spanning tree chooses', 'Link aggregation', 'Speed and duplex', 'MTU and jumbo frames'],
    },
  ],
}

// what each lab is for, as the class plan says it (plan "Shared sections → The learning path"; ≤ 30 characters,
// phone-safe; both class-plan intros use it)
export const LAB_DESC_2_2 = {
  'ch2-2-vlans-done-properly': 'Audit: VLANs, mgmt, trunks',
  'ch2-2-two-switches-one-loop': 'Spanning tree + LACP',
  'ch2-2-switch-that-routes': 'L3 switch + phone + PortFast',
}

// Lab 31's title has no colon, so teach.js's short lab name would be the whole 52-character title (plan "Chapter and lab
// alignment" 12): both class-plan intros (and Part 2's homework) pass this `labLabel`
export const LAB_LABEL_2_2 = { 'ch2-2-switch-that-routes': 'Lab 31: A Switch That Routes' }

const LESSON_2_2 = {
  id: 'np-2-2',
  version: 2,
  title: 'Switching Technologies and Features, Part 1: VLANs, Trunks, and SVIs',
  partTitle: 'VLANs, trunks, and SVIs',
  blurb: 'How a switch keeps groups of devices apart and carries them between switches and routers: what a switch does by itself, VLANs and the VLAN database (vlan.dat, the ranges, what deleting a VLAN does), the 802.1Q tag field by field, trunks and their allowed lists, the native VLAN and VLAN hopping, SVIs for managing a switch and for routing on a layer 3 switch (and when an SVI is up), and the voice VLAN that puts an IP phone and the PC behind it in two networks on one port.',
  // recorded 30.2 min
  minutes: 30,
  // plan "Ready check" (none copied from the quiz or the page checks; the plan gives each question, its options and its
  // answer; the explanations are written here)
  readyCheck: [
    {
      q: 'A tagged frame\'s three-bit priority field reads 5. What is that field, and what usually set it?',
      options: {
        A: 'The VLAN ID, set by the switch for VLAN 5',
        B: 'The PCP field, carrying a class of service (CoS) of 5, set by an IP phone for its voice frames',
        C: 'The drop eligible bit, set by a congested router',
        D: 'The TPID, set by the PC\'s network card',
      },
      answer: 'B',
      explain: {
        A: 'The VLAN ID is the tag\'s last twelve bits, not a three-bit field.',
        B: 'Right. The three-bit PCP field holds the class of service, 0 to 7, and an IP phone marks its voice frames with 5.',
        C: 'The drop eligible indicator is a single bit, not three.',
        D: 'The TPID is sixteen bits and always reads 0x8100: it only says "a VLAN tag follows". End devices like a PC don\'t tag their frames.',
      },
      rewatch: 'tag',
    },
    {
      q: 'VLAN 40 is deleted while ports are still assigned to it. Later an admin assigns another port to VLAN 45, which has never existed. On a Cisco switch in its default VTP mode, what happens?',
      options: {
        A: 'Both sets of ports move into VLAN 1',
        B: 'Both stay inactive until someone creates the VLANs by hand',
        C: 'The VLAN 45 port becomes a trunk',
        D: 'VLAN 40\'s ports stay inactive, and VLAN 45 is created automatically',
      },
      answer: 'D',
      explain: {
        A: 'A port keeps its VLAN assignment. It isn\'t moved to VLAN 1, which is the part people miss.',
        B: 'That\'s true for VLAN 40\'s ports, but assigning a port to a VLAN that doesn\'t exist creates it in the default mode.',
        C: 'Assigning an access VLAN never changes the port\'s mode.',
        D: 'Right. Deleting hurts: VLAN 40\'s ports go inactive until it\'s recreated. Assigning creates: VLAN 45 appears, named VLAN0045.',
      },
      rewatch: 'vlan-db',
    },
    {
      q: 'SwitchX\'s end of a trunk uses native VLAN 1; SwitchY\'s end uses native VLAN 999. A device in VLAN 1 on SwitchX sends a broadcast across. Where does it end up on SwitchY?',
      options: {
        A: 'In VLAN 999',
        B: 'In VLAN 1',
        C: 'It\'s dropped at SwitchY',
        D: 'In every VLAN on SwitchY',
      },
      answer: 'A',
      explain: {
        A: 'Right. SwitchX sends its native VLAN untagged; SwitchY sees no tag and files the frame under its own native VLAN, 999. Two VLANs, silently joined.',
        B: 'Untagged frames carry no VLAN number. The receiving switch can only use its own native VLAN, which is 999.',
        C: 'Untagged frames aren\'t dropped, and they aren\'t tagged. They\'re delivered, into the wrong VLAN.',
        D: 'A broadcast floods only inside one VLAN, here the receiving end\'s native VLAN.',
      },
      rewatch: 'native',
    },
    {
      q: 'A layer 3 switch\'s interface vlan 30 has an address and no shutdown, and VLAN 30 exists, but show ip interface brief reads up/down. What\'s the most likely cause?',
      options: {
        A: 'ip routing is turned off',
        B: 'The trunk\'s native VLAN is 999',
        C: 'No port in VLAN 30 is up and forwarding',
        D: 'The SVI needs ip default-gateway',
      },
      answer: 'C',
      explain: {
        A: 'ip routing decides whether the switch routes between VLANs; it doesn\'t decide whether an SVI\'s line protocol is up.',
        B: 'The native VLAN has nothing to do with VLAN 30\'s SVI.',
        C: 'Right. An SVI\'s line protocol needs three things: not shut down, its VLAN exists, and at least one port in that VLAN up and forwarding. The first two are true here.',
        D: 'A default gateway lets a layer 2 switch reply to other subnets. It doesn\'t bring an SVI up.',
      },
      rewatch: 'svi-up',
    },
    {
      q: 'Port Fa0/7 has switchport mode access, switchport access vlan 10 and switchport voice vlan 50, with an IP phone and a PC behind it. Which is true?',
      options: {
        A: 'The phone\'s voice frames are tagged 50; the PC\'s frames arrive untagged and land in VLAN 10',
        B: 'The port is a trunk carrying VLANs 10 and 50',
        C: 'The PC tags its own frames with VLAN 10',
        D: 'Both devices use VLAN 50 and share one DHCP pool',
      },
      answer: 'A',
      explain: {
        A: 'Right. The phone tags its voice frames with VLAN 50; the PC\'s frames pass through the phone untagged, so the switch puts them in the access VLAN, 10.',
        B: 'It\'s still an access port, the one exception to "one data VLAN": only the phone\'s voice frames are tagged.',
        C: 'The PC never knows VLANs exist. Its frames arrive with no tag.',
        D: 'The phone and the PC land in different VLANs, so they get addresses from different pools.',
      },
      rewatch: 'voice',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'One jack, two networks',
      short: 'One jack, two nets',
      noIntro: true,
      page: 'voice-vlan',
      visual: { kind: 'anim', name: 'desk-open' },
      beats: [
        // b0
        {
          say: 'Here\'s a desk at Brightwater\'s headquarters, after its renovation. One network jack in the wall, one cable, and two devices: an IP phone, and a PC, LobbyPC, plugged into the back of the phone.',
          cues: { desk0: 'desk', renovation0: 'renovation', jack0: 'jack', cable0: 'cable', phone0: 'phone', pc0: 'pc', back0: 'back' },
        },
        // b1
        {
          say: 'Both devices get their addresses from DHCP, from the switch itself. The phone gets ten dot sixty-one dot fifty dot twenty-one. The PC gets ten dot sixty-one dot ten dot twenty-one. Two different subnets, through one switch port.',
          cues: { dhcp1: 'dhcp', itself1: 'itself', phone1: 'phone', fifty1: 'fifty', pc1: 'pc', subnets1: 'subnets', port1: 'port' },
        },
        // b2
        {
          say: 'One cable, one port, and yet the two devices sit on separate networks, with separate address pools. And the phone\'s calls can get priority over the PC\'s downloads. How does one switch port do all that?',
          cues: { cable2: 'cable', separate2: 'separate', pools2: 'pools', priority2: 'priority', downloads2: 'downloads', how2: 'how' },
        },
        // b3
        {
          say: 'By the end of today\'s class, you\'ll be able to explain every step of it. It takes four ideas: VLANs, eight oh two dot one Q tags, switch virtual interfaces, and the voice VLAN.',
          cues: { class3: 'class', explain3: 'explain', four3: 'four', vlans3: 'vlans', tags3: 'tags', interfaces3: 'interfaces', voice3: 'voice' },
        },
      ],
    },
    {
      id: 'title',
      title: 'VLANs, Trunks, and SVIs',
      short: 'VLANs, trunks, SVIs',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 2.2 · Part 1',
        title: 'VLANs, Trunks, and SVIs',
        sub: 'The VLAN database, 802.1Q tags, the native VLAN, SVIs and voice VLANs.',
        icons: ['switch', 'switch', 'pc', 'pc', 'router'],
        pill: { text: 'Part 1 of 2', cue: 'p1' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter two point two: switching technologies and features. Part one: VLANs, trunks, and SVIs.',
          cues: { technologies0: 'technologies', features0: 'features', p1: 'one' },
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
        ...CHAPTER_2_2_MAP,
        current: 0,
        previewCue: 'preview',
        minutesCue: 'mins',
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5'],
        peekCues: { peek2: 1 },
        // Part 2's topics brighten as they're named, in item order (phone: Part 2's card opens on «Next», the 1.4 swap)
        peekItemCues: { 1: ['pk1', 'pk2', 'pk3', 'pk4', 'pk5'] },
        brightenCues: { teach: 0, build: 0 },
        // the peek ring settles (phone: Part 1's card opens again) on b1 «five»
        peekEndCue: 'five1',
        // plan map (v2, motion M12): "→ Lab 29" on item 2's line on desktop (item 1's on phones), "→ Lab 31" on item 5's
        tags: [
          { text: '→ Lab 29', cue: 'lab2', at: [456, 264], anchor: 'end', pAt: [500, 220], pAnchor: 'end' },
          { text: '→ Lab 31', cue: 'l31b2', at: [456, 372], anchor: 'end', pAt: [500, 356], pAnchor: 'end' },
        ],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map. This chapter is two classes. Today is about how a switch keeps groups of devices apart, and how it carries them between switches and routers. Next class is about the links themselves: why loops are deadly, how spanning tree chooses which ports to block, bundling cables, speed and duplex, and bigger frames.',
          cues: { here: 'map', mins: 'classes', preview: 'apart', teach: 'carries', peek2: 'next', pk1: 'deadly', pk2: 'chooses', pk3: 'bundling', pk4: 'duplex', pk5: 'frames' },
        },
        // b1
        {
          say: 'Today has five stops. VLANs, and where a switch stores them. Trunks, and the tag on every frame. The native VLAN, the one that travels without a tag. Then the switch\'s own interfaces, SVIs. And last, the voice VLAN, which solves the desk you just saw.',
          cues: { five1: 'five', i1: 'stores', i2: 'tag', i3: 'native', without1: 'without', i4: 'svis', i5: 'voice', desk1: 'desk' },
        },
        // b2
        {
          say: 'You\'ll type most of today\'s settings yourself in the lab after this class, and the rest in Lab thirty-one.',
          cues: { build: 'type', settings2: 'settings', lab2: 'lab', l31b2: 'thirtyone' },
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
        // all 8 real rows (the 1.8 / 2.1 decision: no one-row summary), each at 35% until it lights on its word
        rowCues: ['today', 'p', 'l29', 'v2', 'p2', 'l30', 'l31', 'quiz'],
        previewRows: true,
        labDesc: LAB_DESC_2_2,
        labLabel: LAB_LABEL_2_2,
        lineCues: { l29: { desc: 'd29', opens: 'o29' } },
        // no chain arrow (teach.js draws one only with labSlots): b2's two row pulses carry the Lab 29 → Lab 30 chain
        rowPulse: { prop0: 'l29', item1: 'l29', tw1: 'l29', file2: 'l29', chain2: 'l30', loop2: 'l30', desk2: 'l31' },
        // plan "Shared sections → The class-plan rows": 2.1 Part 1's as built (desktop 392 ≤ 396, phone 516 ≤ 522)
        heights: { d: [44, 44, 72, 44, 44, 50, 50, 44], p: [58, 58, 76, 58, 58, 76, 76, 56] },
      },
      beats: [
        // b0
        {
          say: 'Here\'s how it works. This video is today\'s class. Your homework is pages one to six, and then Lab twenty-nine, VLANs Done Properly.',
          cues: { today: 'video', p: 'six', l29: 'twentynine', prop0: 'properly' },
        },
        // b1
        {
          say: 'Dana has an audit list for the new building\'s switch, and you\'ll fix every item on it. It opens the router-on-a-stick file you saved at the end of Lab twenty-eight.',
          cues: { d29: 'audit', item1: 'item', o29: 'routeronastick', tw1: 'twentyeight' },
        },
        // b2
        {
          say: 'Then next class, part two, and its pages, with two more labs. Lab thirty opens Lab twenty-nine\'s file, so they\'re a chain: two switches and a loop. Lab thirty-one starts a new file: a switch that routes, and the desk from the opening. Then the chapter quiz.',
          cues: { v2: 'two', p2: 'pages', l30: 'thirty', file2: 'file', chain2: 'chain', loop2: 'loop', l31: 'thirtyone', desk2: 'desk', quiz: 'quiz' },
        },
      ],
    },
    {
      id: 'switch-job',
      title: 'What a switch does',
      page: 'switching-basics',
      visual: { kind: 'anim', name: 'switch-job' },
      beats: [
        // b0
        {
          say: 'Last class, routers moved packets between networks. This chapter is about switches, which move frames inside a network, and about the settings you\'ll actually change on them. First, what a switch does all by itself.',
          cues: { routers0: 'routers', switches0: 'switches', frames0: 'frames', settings0: 'settings', first0: 'first', itself0: 'itself' },
        },
        // b1
        {
          say: 'PC A sends a frame to PC C. As it arrives on port one, the switch writes down the frame\'s source MAC address against that port: A lives on port one. That\'s learning.',
          cues: { sends1: 'sends', arrives1: 'arrives', source1: 'source', lives1: 'lives', learning1: 'learning' },
        },
        // b2
        {
          say: 'Then it looks up the destination. If the table knows it, the frame goes out that one port. C isn\'t in the table yet, so the switch floods the frame out every other port. Broadcasts are always flooded too.',
          cues: { destination2: 'destination', knows2: 'knows', port2: 'port', yet2: 'yet', floods2: 'floods', broadcasts2: 'broadcasts' },
          sfx: [['whoosh', 'floods2']],
        },
        // b3
        {
          say: 'Learn from the source, forward by the destination, flood when unsure. That\'s the whole job, done in hardware at full speed. And one detail for today: the flooding stays inside one VLAN. Hold on to those last three words.',
          cues: { learn3: 'learn', forward3: 'forward', flood3: 'flood', hardware3: 'hardware', flooding3: 'flooding', vlan3: 'vlan', words3: 'words' },
        },
        // b4
        {
          say: 'Everything else in this chapter controls three things: which ports a frame may use, how links behave, and how to avoid loops when there\'s more than one path. Today is about the first one, plus the switch\'s own interfaces.',
          cues: { three4: 'three', which4: 'which', behave4: 'behave', loops4: 'loops', first4: 'first', interfaces4: 'interfaces' },
        },
        // b5
        {
          say: 'The exam asks about all three as scenarios: a phone with no network, a slow link, a loop. Your job is to match the symptom to the setting.',
          cues: { scenarios5: 'scenarios', phone5: 'phone', slow5: 'slow', loop5: 'loop', match5: 'match', setting5: 'setting' },
        },
      ],
    },
    {
      id: 'vlans',
      title: 'One switch, separate networks',
      short: 'Separate networks',
      page: 'vlans',
      visual: { kind: 'anim', name: 'vlan-split' },
      beats: [
        // b0
        {
          say: 'Here\'s the new building\'s switch, BldgSW, as you left it in Lab twenty-eight, with BldgR2, the standby router, set aside for now. Staff, exam rooms and lab equipment share the switch. First, picture it with no VLANs at all.',
          cues: { bldgsw0: 'bldgsw', twentyeight0: 'twentyeight', aside0: 'aside', staff0: 'staff', rooms0: 'rooms', equipment0: 'equipment', picture0: 'picture' },
        },
        // b1
        {
          say: 'Every device would hear every broadcast. A broadcast from ExamPC would reach StaffPC and LabPC. And every device could reach every other one directly, with nothing in between to apply a rule.',
          cues: { broadcast1: 'broadcast', exampc1: 'exampc', reach1: 'reach', directly1: 'directly', rule1: 'rule' },
          sfx: [['whoosh', 'reach1']],
        },
        // b2
        {
          say: 'A VLAN, a virtual LAN, splits one switch into separate layer two networks. Each VLAN is its own broadcast domain, the set of devices that hear each other\'s broadcasts. And normally, each VLAN is its own IP subnet.',
          cues: { vlan2: 'vlan', splits2: 'splits', layer2: 'layer', domain2: 'domain', hear2: 'hear', subnet2: 'subnet' },
        },
        // b3
        {
          say: 'Now watch ExamPC\'s broadcast again. The switch floods it only where VLAN twenty goes: here, up the trunk to NewBldg, VLAN twenty\'s gateway. StaffPC and LabPC never hear it. That\'s the flooding rule from a minute ago: inside one VLAN.',
          cues: { broadcast3: 'broadcast', twenty3: 'twenty', here3: 'here', gateway3: 'gateway', hear3: 'hear', inside3: 'inside' },
        },
        // b4
        {
          say: 'Devices in different VLANs can\'t talk unless traffic is routed. That\'s not a weakness, it\'s the point: the router is where you put the rules about who may talk to whom. So is a layer three switch, a switch that can also route; you\'ll meet one later today.',
          cues: { routed4: 'routed', point4: 'point', rules4: 'rules', three4: 'three', later4: 'later' },
        },
        // b5
        {
          say: 'So teams use VLANs for three reasons. Smaller broadcast domains. A place to apply security rules. And changes without recabling: moving a desk to the exam VLAN is one command, not a new cable.',
          cues: { three5: 'three', smaller5: 'smaller', security5: 'security', recabling5: 'recabling', desk5: 'desk', command5: 'command' },
        },
        // b6
        {
          say: 'How does the switch decide a device\'s VLAN? By the port. A port for an end device, a PC, a printer or a camera, is an access port. It carries one data VLAN and sends ordinary frames, with no tag. The PC never knows VLANs exist. The one exception, a phone\'s voice VLAN, comes at the end of class.',
          cues: { decide6: 'decide', port6: 'port', printer6: 'printer', access6: 'access', data6: 'data', ordinary6: 'ordinary', tag6: 'tag', exist6: 'exist', exception6: 'exception', class6: 'class' },
        },
        // b7
        {
          say: 'Each access port takes two lines: switchport mode access, then switchport access vlan twenty, for ExamPC on Fast Ethernet zero slash two. And show vlan brief lists every VLAN, its name and its ports. Notice the trunk ports aren\'t listed under any VLAN: a trunk belongs to many.',
          cues: { lines7: 'lines', twenty7: 'twenty', ethernet7: 'ethernet', brief7: 'brief', name7: 'name', trunk7: 'trunk', many7: 'many' },
        },
      ],
    },
    {
      id: 'vlan-db',
      title: 'The VLAN database',
      page: 'vlans',
      visual: { kind: 'anim', name: 'vlan-db' },
      beats: [
        // b0
        {
          say: 'Lab twenty-nine starts with Dana\'s audit of this switch, five items: where the VLANs are stored, trunks carrying every VLAN, unchecked desk ports, a native VLAN that\'s still VLAN one, and no remote management. You\'ll tick off every one. First: where do those VLANs actually live?',
          cues: { twentynine0: 'twentynine', audit0: 'audit', stored0: 'stored', management0: 'management', carrying0: 'carrying', still0: 'still', desk0: 'desk', tick0: 'tick', live0: 'live' },
        },
        // b1
        {
          say: 'A switch keeps its list of VLANs in the VLAN database. On a Cisco switch, that\'s a file called vlan dot dat, in flash memory, separate from the running configuration. In the lab, show flash lists it next to the switch\'s operating system.',
          cues: { database1: 'database', dat1: 'dat', flash1: 'flash', separate1: 'separate', lab1: 'lab', operating1: 'operating' },
        },
        // b2
        {
          say: 'Here\'s why that matters. Forget to save, reload the switch, and the VLAN list is still there. But which port belongs to which VLAN lives in the running configuration, so unsaved port settings are gone. The list survives; save anyway. That\'s item one, done: one of five.',
          cues: { matters2: 'matters', forget2: 'forget', reload2: 'reload', list2: 'list', portcfg2: 'port', running2: 'running', gone2: 'gone', anyway2: 'anyway', done2: 'done' },
          sfx: [['pop', 'done2']],
        },
        // b3
        {
          say: 'VLAN numbers come in ranges, and the exam asks about them. You\'ll memorize only three facts; the rest you just need to recognize. VLAN one is the default: every port starts in it, and it can\'t be deleted. Two to one thousand one are the normal-range VLANs you create.',
          cues: { ranges3: 'ranges', exam3: 'exam', one3: 'one', deleted3: 'deleted', normal3: 'normalrange', create3: 'create' },
        },
        // b4
        {
          say: 'One thousand two to one thousand five are reserved for old network types, so you can\'t use or delete them. One thousand six to four thousand ninety-four is the extended range, normally saved in the running configuration instead of vlan dot dat. And zero and four thousand ninety-five are never used.',
          cues: { reserved4: 'reserved', delete4: 'delete', extended4: 'extended', running4: 'running', dat4: 'dat', never4: 'never' },
        },
        // b5
        {
          say: 'Use the normal range for real traffic, and keep real traffic off VLAN one. Brightwater uses VLANs ten, twenty and thirty, and tonight in the lab you\'ll add VLANs ninety-nine and nine ninety-nine.',
          cues: { real5: 'real', off5: 'off', ten5: 'ten', ninetynine5: 'ninetynine', n999: 'ninetynine#2' },
        },
        // b6
        {
          say: 'If the ranges feel like a lot, that\'s fine. Memorize three: VLAN one can\'t be deleted, two to one thousand one is yours, and nothing above four thousand ninety-four. Page two\'s table has the rest, for tonight.',
          cues: { lot6: 'lot', three6: 'three', deleted6: 'deleted', yours6: 'yours', above6: 'above', table6: 'table', tonight6: 'tonight' },
        },
        // b7
        {
          say: 'Dana has a story about this list. Last year someone deleted a test VLAN that wasn\'t a test. What happens to the ports that were in it? Let\'s find out on purpose: delete VLAN thirty.',
          cues: { story7: 'story', deleted7: 'deleted', ports7: 'ports', purpose7: 'purpose', thirty7: 'thirty' },
        },
        // b8
        {
          say: 'VLAN thirty vanishes from show vlan brief. But Fast Ethernet zero slash three still says it belongs to VLAN thirty, now marked inactive. The port stops forwarding, and LabPC can\'t even reach its own gateway.',
          cues: { vanishes8: 'vanishes', ethernet8: 'ethernet', inactive8: 'inactive', forwarding8: 'forwarding', gateway8: 'gateway' },
          sfx: [['buzz', 'gateway8']],
        },
        // b9
        {
          say: 'Here\'s the part people miss. The port keeps its assignment. It isn\'t moved to VLAN one, and it doesn\'t come back on its own. Recreate VLAN thirty, and the port comes back, with LabPC\'s ping.',
          cues: { miss9: 'miss', assignment9: 'assignment', one9: 'one', own9: 'own', recreate9: 'recreate', comes9: 'comes', ping9: 'ping' },
        },
        // b10
        {
          say: 'One twist for the exam. Assign a port to a VLAN that doesn\'t exist yet, say VLAN forty, and a Cisco switch, with its default settings, creates that VLAN for you, named VLAN zero zero four zero. Deleting is what hurts. Assigning creates.',
          cues: { twist10: 'twist', exist10: 'exist', forty10: 'forty', creates10: 'creates', named10: 'named', hurts10: 'hurts', assigning10: 'assigning' },
        },
        // b11
        {
          say: 'VTP is Cisco\'s protocol for copying the VLAN list from one switch to others, once it\'s set up. Many networks set it to transparent, where a switch won\'t take other switches\' lists, or turn it off, because one wrong switch can overwrite everyone\'s list. With no VTP domain, as at Brightwater, each switch keeps its own list, so a VLAN has to exist on every switch it crosses. Knowing what VTP is, is enough for now.',
          cues: { vtp11: 'vtp', copying11: 'copying', set11: 'set', transparent11: 'transparent', lists11: 'lists', off11: 'off', overwrite11: 'overwrite', own11: 'own', every11: 'every', enough11: 'enough' },
        },
        // b12 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: the VLAN database holds a switch\'s VLANs, in vlan dot dat on a Cisco switch. VLAN one can\'t be deleted, and deleting a VLAN leaves its ports inactive until it\'s recreated.' },
      ],
    },
    {
      id: 'tag',
      title: 'Inside the 802.1Q tag',
      page: 'trunking',
      visual: { kind: 'anim', name: 'dot1q-tag' },
      beats: [
        // b0
        {
          say: 'This is the slowest part of today\'s class, so we\'ll take it one field at a time. When VLANs have to cross a cable, to another switch or up to a router like NewBldg, that one cable carries many VLANs. Each end of it is a trunk port, and the receiving end has to know which VLAN each frame belongs to.',
          cues: { slow0: 'slowest', field0: 'field', cross0: 'cross', router0: 'router', many0: 'many', trunk0: 'trunk', know0: 'know' },
        },
        // b1
        {
          say: 'Last class you saw the answer: a tag. Today we open it up. The standard is eight oh two dot one Q. As a frame leaves on a trunk, the switch inserts a four-byte tag into the Ethernet header, right after the source MAC address.',
          cues: { answer1: 'answer', tag1: 'tag', open1: 'open', standard1: 'standard', q1: 'q', trunk1: 'trunk', inserts1: 'inserts', fourbyte1: 'fourbyte', source1: 'source' },
          sfx: [['pop', 'inserts1']],
        },
        // b2
        {
          say: 'Inside those four bytes are four fields. First, sixteen bits called the TPID, the tag protocol identifier, and for this tag it\'s always the hex value eight one zero zero. It sits where the type field normally starts, pushing the type field four bytes along, and it says: a VLAN tag follows.',
          cues: { fields2: 'fields', sixteen2: 'sixteen', tpid2: 'tpid', identifier2: 'identifier', hex2: 'hex', type2: 'type', follows2: 'follows' },
        },
        // b3
        {
          say: 'Next, three bits called the PCP, the priority code point. The number in it is the class of service, or CoS, from zero to seven, and QoS uses it. Phones usually set it to five. Then one bit, the DEI, the drop eligible indicator, marking frames that may be dropped first when a link is congested.',
          cues: { three3: 'three', pcp3: 'pcp', point3: 'point', cos3: 'cos', qos3: 'qos', five3: 'five', one3: 'one', dei3: 'dei', indicator3: 'indicator', dropped3: 'dropped' },
        },
        // b4 (spoken guess G1, answered in b5)
        {
          say: 'And the last twelve bits hold the field that matters most, the VLAN identifier, or VID. Twelve bits for the VLAN number. Before I tell you, think about it: how many VLAN numbers can twelve bits count?',
          cues: { twelve4: 'twelve', vid4: 'vid', number4: 'number', think4: 'think', count4: 'count' },
          predict: { id: 'g1-vid', q: 'How many VLAN numbers can twelve bits count?', options: ['4,094 usable (4,096 values)', '1,005', '256', '12'], answer: 0, reveal: '2¹² = 4,096; 0 and 4,095 are reserved, so 1–4,094.' },
        },
        // b5
        {
          say: 'Two to the twelfth is four thousand ninety-six values. Zero and four thousand ninety-five are reserved, so usable VLANs run from one to four thousand ninety-four. If you reached for powers of two, good: that\'s the habit chapter one point seven built.',
          cues: { twelfth5: 'twelfth', zero5: 'zero', ninetyfive5: 'ninetyfive', usable5: 'usable', reached5: 'reached', powers5: 'powers', built5: 'built' },
        },
        // b6
        {
          say: 'Here\'s how I keep the four fields straight: sixteen, three, one, twelve. Add them up and you get thirty-two bits, the four bytes. On the job, the one you\'ll read most is the last twelve, the VLAN number.',
          cues: { straight6: 'straight', sixteen6: 'sixteen', three6: 'three', one6: 'one', twelve6: 'twelve', thirtytwo6: 'thirtytwo', job6: 'job', number6: 'number' },
        },
        // b7
        {
          say: 'Now follow one frame. ExamPC sends an ordinary frame into Fast Ethernet zero slash two, its access port in VLAN twenty. The switch has to send it up the trunk to NewBldg, so it adds the tag, with VID twenty.',
          cues: { now7: 'now', sends7: 'sends', ordinary7: 'ordinary', ethernet7: 'ethernet', twenty7: 'twenty', trunk7: 'trunk', tag7: 'tag', vid7: 'vid' },
        },
        // b8
        {
          say: 'NewBldg reads VID twenty and hands the frame to its VLAN twenty subinterface, the one you built in Lab twenty-eight.',
          cues: { reads8: 'reads', subinterface8: 'subinterface', twentyeight8: 'twentyeight' },
        },
        // b9
        {
          say: 'Between two switches it works the same way. In Lab thirty you\'ll add the imaging room\'s switch: a frame from LabPC crosses tagged VID thirty, and the far switch removes the tag and delivers it only to its VLAN thirty port, ImagingPC. Ordinary end devices, like PCs, never see a tag.',
          cues: { switches9: 'switches', thirty9: 'thirty', crosses9: 'crosses', removes9: 'removes', imagingpc9: 'imagingpc', never9: 'never' },
        },
        // b10
        {
          say: 'One more number. A full-size Ethernet frame is one thousand five hundred eighteen bytes: fourteen of header, the two MAC addresses and the type, up to one thousand five hundred of data, and four of error check at the end. The tag adds four, so a full-size tagged frame is one thousand five hundred twenty-two. Switches allow for that automatically.',
          cues: { number10: 'number', eighteen10: 'eighteen', fourteen10: 'fourteen', data10: 'data', check10: 'check', adds10: 'adds', twentytwo10: 'twentytwo', automatically10: 'automatically' },
        },
        // b11 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: an eight oh two dot one Q tag is four bytes. It holds the TPID, a three-bit priority, a drop bit, and a twelve-bit VLAN ID, for VLANs one to four thousand ninety-four.' },
      ],
    },
    {
      id: 'trunk-config',
      title: 'Configuring trunks',
      page: 'trunking',
      visual: { kind: 'anim', name: 'trunk-config' },
      beats: [
        // b0
        {
          say: 'On BldgSW, configuring a trunk is one line on the port: switchport mode trunk. Some switches, like CoreSW, which you\'ll meet later today, also speak an old Cisco tag format, so they need one line first to pick the standard: switchport trunk encapsulation dot one Q. By default, a trunk carries every VLAN, and Dana\'s list says both of BldgSW\'s trunks do exactly that.',
          cues: { configuring0: 'configuring', port0: 'port', coresw0: 'coresw', format0: 'format', isl0: 'old', line0b: 'line#2', standard0: 'standard', screen0: 'encapsulation', every0: 'every', list0: 'list', both0: 'both' },
        },
        // b1
        {
          say: 'BldgSW has two trunks: G zero slash one, up to NewBldg, and G zero slash two, up to BldgR2, the standby router for the staff gateway. In Packet Tracer, show interfaces trunk lists both, allowing VLANs one to one thousand five; a real Cisco switch shows one to four thousand ninety-four. Either way, that means every VLAN.',
          cues: { two1: 'two', newbldg1: 'newbldg', bldgr21: 'bldgr2', standby1: 'standby', lists1: 'lists', five1: 'five', real1: 'real' },
        },
        // b2
        {
          say: 'Why does that matter? BldgR2 only stands in for the VLAN ten gateway. Yet remember ExamPC\'s broadcast? I set BldgR2 aside then, but that broadcast climbed this cable too, like every broadcast from VLANs twenty and thirty, for nothing. And every extra VLAN on a link is one more path for an attacker.',
          cues: { matter2: 'matter', ten2: 'ten', exampcs2: 'exampcs', bc2: 'broadcast#3', aside2: 'aside', climbed2: 'climbed', nothing2: 'nothing', extra2: 'extra', attacker2: 'attacker' },
        },
        // b3
        {
          say: 'So list only the VLANs each trunk needs, with switchport trunk allowed vlan. On G zero slash one, VLANs ten, twenty, thirty, and ninety-nine for management. On G zero slash two, VLAN ten alone. You\'ll trim both trunks yourself in Lab twenty-nine. That\'s item two, done: two of five.',
          cues: { list3: 'list', allowed3: 'allowed', one3: 'one', management3: 'management', alone3: 'alone', four3: 'trim', done3: 'done' },
          sfx: [['pop', 'done3']],
        },
        // b4
        {
          say: 'Here\'s a trap from the job. That command replaces the whole list, which is what you wanted a moment ago. Picture a trunk carrying VLANs ten and twenty, and someone types allowed vlan seventy to add a printer VLAN. Ten and twenty are gone. To add one, type the keyword add: switchport trunk allowed vlan add seventy.',
          cues: { trap4: 'trap', replaces4: 'replaces', wanted4: 'wanted', picture4: 'picture', seventy4: 'seventy', gone4: 'gone', keyword4: 'keyword' },
        },
        // b5
        {
          say: 'Other vendors describe the same thing differently. An access port in VLAN ten is an untagged member of VLAN ten. A trunk carrying ten, twenty and thirty is a tagged member of all three.',
          cues: { vendors5: 'vendors', access5: 'access', untagged5: 'untagged', trunk5: 'trunk', tagged5: 'tagged' },
        },
        // b6
        {
          say: 'Last, how a port becomes a trunk. Cisco switches can negotiate trunks with a protocol called DTP. Convenient, but risky: a laptop pretending to be a switch, which is called switch spoofing, could talk a desk port into a trunk and see every VLAN. So set every port to access or trunk yourself, and turn negotiation off; on a trunk, that\'s switchport nonegotiate.',
          cues: { becomes6: 'becomes', negotiate6: 'negotiate', dtp6: 'dtp', laptop6: 'laptop', spoofing6: 'spoofing', talk6: 'talk', every6: 'every', yourself6: 'yourself', off6: 'off', nonegotiate6: 'nonegotiate' },
        },
        // b7
        {
          say: 'One more item from Dana\'s list, the desk ports, and it\'s how Lab twenty-nine ends: check a desk port\'s switchport details for the words negotiation of trunking, off. Setting mode access is what turns it off. The desk ports, done: three of five.',
          cues: { item7: 'item', ports7: 'ports', step7: 'ends', details7: 'details', trunking7: 'trunking', access7: 'access', done7: 'done' },
          sfx: [['pop', 'done7']],
        },
      ],
    },
    {
      id: 'native',
      title: 'The native VLAN',
      page: 'native-vlan',
      visual: { kind: 'anim', name: 'native-vlan' },
      beats: [
        // b0
        {
          say: 'One VLAN on every trunk is special: its frames cross without a tag. That\'s the native VLAN, and unless you change it, it\'s VLAN one. Any frame that arrives on a trunk with no tag is treated as part of it.',
          cues: { special0: 'special', without0: 'without', native0: 'native', one0: 'one#2', arrives0: 'arrives', part0: 'part' },
        },
        // b1
        {
          say: 'Why have it at all? So devices that don\'t understand tags still work across a trunk, and because some of the switches\' own messages travel in it, like CDP, Cisco\'s discovery protocol from chapter one point six, and DTP.',
          cues: { understand1: 'understand', work1: 'work', messages1: 'messages', cdp1: 'cdp', discovery1: 'discovery', dtp1: 'dtp' },
        },
        // b2 (spoken guess G2, answered in b3)
        {
          say: 'Rule one: both ends must match. This pair is the one you\'ll build in Lab thirty: BldgSW, and the imaging room\'s switch, BldgSW2. Say BldgSW\'s end uses native VLAN nine ninety-nine, and someone sets BldgSW2\'s end back to VLAN one. Untagged traffic from VLAN one on BldgSW2 crosses the trunk. Where does it land?',
          cues: { rule2: 'rule', match2: 'match', thirty2: 'thirty', bldgsw22: 'bldgsw2', ninetynine2: 'ninetynine', back2: 'back', crosses2: 'crosses', land2: 'land' },
          predict: { id: 'g2-native', q: 'BldgSW: native 999. BldgSW2: native 1. Untagged traffic from VLAN 1 on BldgSW2 crosses. Where does it land on BldgSW?', options: ['In VLAN 999 on BldgSW', 'In VLAN 1 on BldgSW', 'It is dropped', 'It is tagged 999'], answer: 0, reveal: 'BldgSW files any untagged frame under its own native VLAN: 999. Two VLANs, silently joined.' },
        },
        // b3
        {
          say: 'In VLAN nine ninety-nine. BldgSW sees no tag, so it files the frame under its own native VLAN. Two separate VLANs, silently joined into one. The trick that works every time: follow the frame to the far end, and ask which native VLAN that switch uses.',
          cues: { ninetynine3: 'ninetynine', tag3: 'tag', own3: 'own', joined3: 'joined', followed3: 'follow', far3: 'far', uses3: 'uses' },
        },
        // b4
        {
          say: 'Cisco switches catch this for you. CDP messages carry each side\'s native VLAN, so both switches log a native VLAN mismatch, and spanning tree, next class\'s topic, may even block the link. You\'ll trigger that message yourself in Lab thirty, after next class, and then fix it.',
          cues: { catch4: 'catch', cdp4: 'cdp', log4: 'log', mismatch4: 'mismatch', block4: 'block', trigger4: 'trigger', fix4: 'fix' },
        },
        // b5
        {
          say: 'For the exam, remember it this way. A native mismatch doesn\'t drop untagged frames, and doesn\'t tag them. Whatever crosses is delivered, into the wrong VLAN.',
          cues: { remember5: 'remember', dropped5: 'drop', tagged5: 'tag', wrong5: 'wrong' },
        },
      ],
    },
    {
      id: 'hopping',
      title: 'VLAN hopping',
      page: 'native-vlan',
      visual: { kind: 'anim', name: 'vlan-hop' },
      beats: [
        // b0
        {
          say: 'Rule two: don\'t leave the native VLAN on VLAN one. Picture both ends still on the default. VLAN one is where every unconfigured port lands, and right now every spare port on BldgSW is in VLAN one.',
          cues: { rule0: 'rule', picture0: 'picture', unconfigured0: 'unconfigured', spare0: 'spare' },
        },
        // b1
        {
          say: 'So an attacker who plugs into a spare wall jack starts out in the native VLAN. Normal devices never add tags, but attack software can write any bytes it likes, tags included. So the attacker sends a frame with two tags: an outer tag for VLAN one, and an inner tag for VLAN thirty.',
          cues: { attacker1: 'attacker', native1: 'native', normal1: 'normal', software1: 'software', included1: 'included', two1: 'two', outer1: 'outer', inner1: 'inner' },
        },
        // b2
        {
          say: 'BldgSW sees the outer tag. It matches the trunk\'s native VLAN, and native frames cross untagged, so the switch strips that tag and sends the frame across the trunk, except the inner tag is still there.',
          cues: { outer2: 'outer', matches2: 'matches', untagged2: 'untagged', strips2: 'strips', trunk2: 'trunk', inner2: 'inner' },
        },
        // b3
        {
          say: 'BldgSW2 reads that inner tag, thirty, and delivers the frame into VLAN thirty, to ImagingPC, where the attacker had no right to be. That\'s VLAN hopping, by double tagging.',
          cues: { reads3: 'reads', delivers3: 'delivers', right3: 'right', hopping3: 'hopping' },
          sfx: [['buzz', 'right3']],
        },
        // b4
        {
          say: 'It only works one way. ImagingPC\'s replies travel normally and never come back to the attacker\'s VLAN. But one way is enough to send malicious traffic in.',
          cues: { way4: 'way', replies4: 'replies', never4: 'never', enough4: 'enough' },
        },
        // b5
        {
          say: 'The fix is simple. On both ends of every trunk, make the native VLAN an unused VLAN that no access port belongs to, and keep access ports out of VLAN one. With no device in the native VLAN, there\'s nowhere to start the attack.',
          cues: { fix5: 'fix', both5: 'both', unused5: 'unused', out5: 'out', nowhere5: 'nowhere' },
        },
        // b6
        {
          say: 'In Lab twenty-nine you\'ll do the trunk half for the new building: create VLAN nine ninety-nine with no ports in it, make it the native VLAN on both trunks, and tell the routers too, so both ends of each trunk agree. That\'s item four, done: four of five.',
          cues: { twentynine6: 'twentynine', half6: 'half', create6: 'create', ports6: 'ports', trunks6: 'trunks', routers6: 'routers', agree6: 'agree', done6: 'done' },
          sfx: [['pop', 'done6']],
        },
        // b7
        {
          say: 'The lab leaves the spare ports in VLAN one. That\'s safe from double tagging now, but not from switch spoofing: a spare port can still negotiate a trunk. So on a real network, set spare ports to access, move them to an unused VLAN, and shut them. Some switches can even tag the native VLAN, so nothing crosses a trunk untagged at all.',
          cues: { spare7: 'spare', safe7: 'safe', ninetynine7: 'double', spoof7: 'spoofing', shut7: 'shut', advice7: 'access', tag7: 'tag', untagged7: 'untagged' },
        },
        // b8 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: the native VLAN is the one untagged VLAN on a trunk. Both ends must match, and moving it to an unused VLAN stops double-tagging VLAN hopping. Turning DTP off stops a rogue device from forming a trunk.' },
      ],
    },
    {
      id: 'svi-mgmt',
      title: 'An address for a switch',
      short: 'A switch\'s address',
      page: 'svi',
      visual: { kind: 'anim', name: 'svi-mgmt' },
      beats: [
        // b0
        {
          say: 'That\'s VLANs and trunks done, and we\'re past the halfway point of today\'s class. Back to Dana\'s list: nobody can manage BldgSW remotely. To reach a switch over SSH or SNMP, it needs an IP address, but a layer two switch port doesn\'t have one. It just moves frames.',
          cues: { done0: 'done', halfway0: 'halfway', remotely0: 'remotely', ssh0: 'ssh', address0: 'address', frames0: 'frames' },
        },
        // b1
        {
          say: 'The answer is an SVI, a switch virtual interface. Think of it as the switch plugging itself into one VLAN, like one more device there. You create it with interface vlan and a number, give it an IP address, and any port that carries that VLAN can reach it.',
          cues: { svi1: 'svi', itself1: 'itself', device1: 'device', number1: 'number', address1: 'address', reach1: 'reach' },
        },
        // b2
        {
          say: 'BldgSW gets its own management VLAN, ninety-nine, using a spare block from chapter one point seven\'s plan: one seventy-two dot sixteen dot forty dot two thirty-two, slash twenty-nine. NewBldg gets a VLAN ninety-nine subinterface at dot two thirty-three, the gateway, and the switch\'s SVI takes dot two thirty-four.',
          cues: { management2: 'management', sevens2: 'sevens', twentynine2: 'twentynine', subinterface2: 'subinterface', gateway2: 'gateway', thirtyfour2: 'thirtyfour' },
        },
        // b3
        {
          say: 'Why a separate VLAN for it? So only IT devices share a subnet with the switches\' management addresses, and a user VLAN\'s broadcasts and problems never reach them.',
          cues: { separate3: 'separate', it3: 'it', addresses3: 'addresses', broadcasts3: 'broadcasts' },
        },
        // b4
        {
          say: 'Now the line people forget: ip default-gateway, pointing at dot two thirty-three. Why would a switch that doesn\'t route need a gateway? Because when StaffPC, in a different subnet, pings the switch, the switch has to send its reply somewhere.',
          cues: { forget4: 'forget', pointing4: 'pointing', route4: 'route', staffpc4: 'staffpc', pings4: 'pings', reply4: 'reply' },
        },
        // b5
        {
          say: 'Without that line, the switch normally can\'t reply beyond its own slash twenty-nine. That\'s a classic exam scenario: you can\'t reach a layer two switch from another subnet. Check two things: the SVI\'s address, and the default gateway. Remote management, done: five of five, and that\'s Lab twenty-nine, start to finish.',
          cues: { without5: 'without', own5: 'own', scenario5: 'scenario', check5: 'check', address5: 'address', gateway5: 'gateway', remote5: 'remote', done5: 'done', all5: 'five#2', finish5: 'finish' },
          sfx: [['buzz', 'own5'], ['pop', 'done5'], ['chime', 'finish5']],
        },
        // b6
        {
          say: 'And a layer two switch needs just that one SVI. It doesn\'t route between VLANs ten, twenty and thirty. NewBldg still does that. Routing between VLANs with SVIs takes a layer three switch.',
          cues: { one6: 'one', route6: 'route', newbldg6: 'newbldg', three6: 'three' },
        },
      ],
    },
    {
      id: 'svi-route',
      title: 'A switch that routes',
      page: 'svi',
      visual: { kind: 'anim', name: 'svi-route' },
      beats: [
        // b0
        {
          say: 'For the second use of SVIs, we go back to headquarters\' renovation from the opening. That\'s a different Packet Tracer file, built from scratch in Lab thirty-one. Its one switch, CoreSW, is a layer three switch: a switch that can also route.',
          cues: { second0: 'second', renovation0: 'renovation', file0: 'file', thirtyone0: 'thirtyone', coresw0: 'coresw', three0: 'three', route0: 'route' },
        },
        // b1
        {
          say: 'Give it one SVI per VLAN, each with the address that VLAN\'s hosts use as their gateway. Interface vlan ten gets ten dot sixty-one dot ten dot one. Interface vlan twenty gets ten dot sixty-one dot twenty dot one. Then one command turns routing on: ip routing.',
          cues: { svi1: 'svi', gateway1: 'gateway', interface1: 'interface', ifv20: 'interface#2', command1: 'command', routing1: 'routing' },
        },
        // b2
        {
          say: 'StaffPC2, at ten dot sixty-one dot ten dot ten, pings ExamPC2 in VLAN twenty. The packet goes to its gateway, the switch\'s own SVI, gets routed inside the switch, and comes out to ExamPC2. It never leaves the box.',
          cues: { pings2: 'pings', gateway2: 'gateway', routed2: 'routed', comes2: 'comes', box2: 'box' },
        },
        // b3
        {
          say: 'Show ip route proves it: two connected routes, ten dot sixty-one dot ten and ten dot sixty-one dot twenty, each through its VLAN interface. No router anywhere.',
          cues: { route3: 'route', connected3: 'connected', twenty3: 'twenty', interface3: 'interface', router3: 'router' },
        },
        // b4
        {
          say: 'Compare that with router on a stick from last class. There, each VLAN\'s gateway was a subinterface on a router, and every packet between VLANs went up the trunk and back down, sharing that one link. Here, the gateways are SVIs, and the routing happens inside the switch, in hardware, so it\'s faster.',
          cues: { compare4: 'compare', stick4: 'stick', subinterface4: 'subinterface', trunk4: 'trunk', link4: 'link', svis4: 'svis', hardware4: 'hardware', faster4: 'faster' },
        },
        // b5
        {
          say: 'So router on a stick suits a small site with a spare router. SVIs on a layer three switch run most offices and campus distribution layers. On the exam, routing between VLANs on a switch means one SVI per VLAN, plus ip routing.',
          cues: { small5: 'small', svis5: 'svis', offices5: 'offices', exam5: 'exam', plus5: 'plus' },
        },
      ],
    },
    {
      id: 'svi-up',
      title: 'When an SVI is up',
      page: 'svi',
      visual: { kind: 'anim', name: 'svi-up' },
      beats: [
        // b0
        {
          say: 'One more thing about SVIs, and it catches a lot of people. An SVI isn\'t up just because you configured it. CoreSW has a third SVI, Vlan fifty, at ten dot sixty-one dot fifty dot one, for the phones.',
          cues: { catches0: 'catches', configured0: 'configured', third0: 'third', fifty0: 'fifty', phones0: 'phones' },
        },
        // b1
        {
          say: 'Show ip interface brief gives every interface two words. The first is its status: is it switched on, or shut down, which it shows as administratively down? The second is its line protocol: can it actually carry traffic? Vlan ten and Vlan twenty say up, up. Vlan fifty says up, down: switched on, but no traffic.',
          cues: { brief1: 'brief', status1: 'status', administratively1: 'administratively', protocol1: 'protocol', twenty1: 'twenty', down1: 'down#3', notraffic1: 'traffic#2' },
        },
        // b2
        {
          say: 'An SVI\'s line protocol comes up only when three things are true. It isn\'t shut down. Its VLAN exists. And at least one port in that VLAN is up and forwarding: an access port with a device on it, or a trunk that carries the VLAN. The SVI is reached through those ports. No live port, no way in.',
          cues: { three2: 'three', shut2: 'shut', exists2: 'exists', forwarding2: 'forwarding', access2: 'access', trunk2: 'trunk', reached2: 'reached', way2: 'way' },
        },
        // b3 (spoken guess G3, answered in b4)
        {
          say: 'Vlan fifty is down because no port is in VLAN fifty yet: no phone is plugged in. So here\'s my question for you. Shut Fast Ethernet zero slash two, ExamPC2\'s port, the only port in VLAN twenty. What happens to the Vlan twenty SVI?',
          cues: { down3: 'down', yet3: 'yet', plugged3: 'plugged', question3: 'question', shut3: 'shut', only3: 'only', happens3: 'happens' },
          predict: { id: 'g3-svi', q: 'Fa0/2, the only port in VLAN 20, is shut. What does the Vlan20 SVI show?', options: ['up/down, and its route leaves the table', 'up/up: SVIs never go down', 'administratively down', 'It moves to VLAN 1'], answer: 0, reveal: 'No active port in VLAN 20, so the SVI\'s line protocol goes down (up/down, not administratively down: the SVI itself wasn\'t shut) and 10.61.20.0/24 leaves show ip route.' },
        },
        // b4
        {
          say: 'It drops to up, down. Not administratively down: you shut the port, not the SVI. And its connected route vanishes from the routing table, so nothing can be routed to VLAN twenty. Bring the port back, and the SVI comes back. You\'ll do exactly this in Lab thirty-one. If you went straight to the third rule, the active port, you\'re reading SVIs exactly the way the exam wants.',
          cues: { drops4: 'drops', administratively4: 'administratively', port4: 'port', vanishes4: 'vanishes', nothing4: 'nothing', back4: 'back', rule4: 'rule', exam4: 'exam' },
          sfx: [['buzz', 'nothing4']],
        },
        // b5
        {
          say: 'It\'s also why BldgSW\'s management SVI came up the moment VLAN ninety-nine existed: trunk G zero slash one carries VLAN ninety-nine, and that trunk is up. One more default to know: interface vlan one on a Cisco switch starts shut down, so you have to type the command no shutdown before it can come up.',
          cues: { management5: 'management', ninetynine5: 'ninetynine', trunk5: 'trunk', up5: 'up#2', default5: 'default', shut5: 'shut', command5: 'command', come5: 'come' },
        },
        // b6
        {
          say: 'The trap: testing a brand-new SVI with nothing plugged in, and deciding it\'s broken. Before you blame the address, look for an active port in its VLAN.',
          cues: { trap6: 'trap', broken6: 'broken', address6: 'address', active6: 'active' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: an SVI\'s line protocol is up only when it isn\'t shut down, its VLAN exists, and at least one port in that VLAN is up. A layer two switch needs one management SVI and a default gateway. A layer three switch routes with one SVI per VLAN and ip routing.' },
      ],
    },
    {
      id: 'voice',
      title: 'One port, two VLANs',
      page: 'voice-vlan',
      visual: { kind: 'anim', name: 'voice-vlan' },
      beats: [
        // b0
        {
          say: 'Back to the desk from the opening: one jack, an IP phone, and a PC plugged into the phone. The phone is a small computer that sends voice as data, and inside it there\'s a tiny switch, with a second port for the PC.',
          cues: { desk0: 'desk', jack0: 'jack', phone0: 'phone', computer0: 'computer', voice0: 'voice', tiny0: 'tiny', pc0: 'pc#2' },
        },
        // b1
        {
          say: 'So two devices share one switch port, and they need different treatment. Voice needs low delay and steady timing, called low jitter, and usually its own subnet and security rules. The answer is a voice VLAN: a second VLAN on the access port, just for the phone.',
          cues: { share1: 'share', treatment1: 'treatment', jitter1: 'jitter', subnet1: 'subnet', answer1: 'answer', second1: 'second', phone1: 'phone' },
        },
        // b2
        {
          say: 'Fast Ethernet zero slash three stays an access port, with one more line: switchport voice vlan fifty, for the phone, next to access vlan ten for the PC\'s data. Now plug the phone in, and watch five steps.',
          cues: { ethernet2: 'ethernet', line2: 'line', fifty2: 'fifty', ten2: 'ten', plug2: 'plug', five2: 'five' },
          sfx: [['click', 'plug2']],
        },
        // b3
        {
          say: 'One: power. CoreSW\'s ports supply power over the same cable, Power over Ethernet, or PoE, so the phone needs no power brick of its own. The phone boots, its port comes up, and look: the Vlan fifty SVI just went from up, down to up, up.',
          cues: { one3: 'one', supply3: 'supply', poe3: 'poe', brick3: 'brick', boots3: 'boots', up3: 'up', svi3: 'svi', flip3: 'went' },
          sfx: [['pop', 'flip3']],
        },
        // b4
        {
          say: 'Two: the switch tells the phone which voice VLAN to use. It does that with CDP, or with LLDP-MED, the vendor-neutral LLDP extension for phones, which can also hand over the phone\'s priority and power needs.',
          cues: { two4: 'two', tells4: 'tells', cdp4: 'cdp', lldpmed4: 'lldpmed', extension4: 'extension', priority4: 'priority' },
        },
        // b5
        {
          say: 'Three: the phone tags its own voice frames with VLAN fifty, and puts five in the tag\'s PCP field: the CoS value. The phone is the one end device here that tags its own frames. And a switch with QoS turned on, and set to trust the phone, queues those frames ahead of the PC\'s data.',
          cues: { three5: 'three', tags5: 'tags', five5: 'five', cos5: 'cos', device5: 'device', qos5: 'qos', queues5: 'queues' },
        },
        // b6
        {
          say: 'Four: the phone asks DHCP for an address in the voice VLAN. The request arrives on the Vlan fifty SVI, so CoreSW\'s voice pool answers: ten dot sixty-one dot fifty dot twenty-one, with dot one, that SVI, as its gateway. It works because VLAN fifty has an active port now.',
          cues: { four6: 'four', dhcp6: 'dhcp', arrives6: 'arrives', pool6: 'pool', twentyone6: 'twentyone', gateway6: 'gateway', active6: 'active' },
        },
        // b7
        {
          say: 'Five: the PC\'s frames pass through the phone with no tag, so the switch puts them in the access VLAN, VLAN ten. LobbyPC asks DHCP too, and the staff pool gives it ten dot sixty-one dot ten dot twenty-one. Two networks, one port, and voice marked for priority. That\'s the opening, solved.',
          cues: { five7: 'five', tag7: 'tag', access7: 'access', staff7: 'staff', twentyone7: 'twentyone', networks7: 'networks', priority7: 'priority', solved7: 'solved' },
          sfx: [['chime', 'solved7']],
        },
        // b8
        {
          say: 'Notice what didn\'t happen. Earlier I said an access port carries one data VLAN, and this is the one exception. The port never became a trunk. It\'s still an access port: only the phone\'s voice frames are tagged.',
          cues: { notice8: 'notice', said8: 'said', exception8: 'exception', trunk8: 'trunk', access8: 'access#2', tagged8: 'tagged' },
        },
        // b9
        {
          say: 'Why go to this trouble? Voice and data land in separate subnets, with separate DHCP pools and firewall rules. Calls can get priority, once QoS is on and trusts the phone. And each desk needs just one cable.',
          cues: { trouble9: 'trouble', subnets9: 'subnets', pools9: 'pools', priority9: 'priority', cable9: 'cable' },
        },
        // b10
        {
          say: 'Two exam scenarios to know. Phones work, but the PCs behind them get no address: check the access VLAN, because the working phones prove the voice VLAN is fine. And calls are choppy whenever people download files: the phones need a voice VLAN with QoS.',
          cues: { scenarios10: 'scenarios', phones10: 'phones', access10: 'access', prove10: 'prove', choppy10: 'choppy', qos10: 'qos' },
        },
        // b11
        {
          say: 'You\'ll plug this exact phone and PC into CoreSW yourself in Lab thirty-one, after next class.',
          cues: { plug11: 'plug', thirtyone11: 'thirtyone', next11: 'next' },
        },
        // b12 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: a voice VLAN puts an IP phone and the PC behind it in different VLANs on one access port. The phone learns its VLAN from CDP or LLDP-MED and tags its voice frames. The PC\'s frames stay untagged, in the access VLAN.' },
      ],
    },
    {
      id: 'final',
      title: 'Today on one board',
      visual: { kind: 'anim', name: 'final-2-2' },
      beats: [
        // b0
        {
          say: 'Let\'s put today on one board: a symptom, and the setting that fixes it. A port stops working after someone tidies up the VLANs: its VLAN was deleted from the database.',
          cues: { board0: 'board', fixes0: 'fixes', stops0: 'stops', deleted0: 'deleted' },
        },
        // b1
        {
          say: 'Hosts in VLAN twenty on one switch can\'t reach VLAN twenty on another: the VLAN isn\'t allowed on the trunk, or was never created on one switch. A native VLAN mismatch in the logs: the two ends of a trunk disagree.',
          cues: { reach1: 'reach', allowed1: 'allowed', created1: 'created', mismatch1: 'mismatch', disagree1: 'disagree' },
        },
        // b2
        {
          say: 'And the two phone scenarios from a minute ago. Phones work but their PCs don\'t: the access VLAN. Choppy calls: a voice VLAN with QoS. And you can\'t reach a layer two switch from another subnet: check its SVI and its default gateway. And a brand-new SVI that says up, down: no active port in its VLAN yet.',
          cues: { scenarios2: 'scenarios', phones2: 'phones', access2: 'access', choppy2: 'choppy', qos2: 'qos', subnet2: 'subnet', gateway2: 'gateway', newsvi2: 'brandnew', updown2: 'down', active2: 'active' },
        },
        // b3
        {
          say: 'And three look-alikes that cost people points. An access port carries one data VLAN, untagged, plus a phone\'s voice VLAN if it has one. A trunk carries many, tagged, except the native VLAN.',
          cues: { lookalikes3: 'lookalikes', access3: 'access', voice3: 'voice', trunk3: 'trunk', native3: 'native' },
        },
        // b4
        {
          say: 'The native VLAN is the untagged VLAN on a trunk. A voice VLAN is a tagged VLAN on an access port, for a phone. They\'re near opposites, and the exam loves to put them side by side.',
          cues: { native4: 'native', voice4: 'voice', phone4: 'phone', opposites4: 'opposites', side4: 'side' },
        },
        // b5
        {
          say: 'And an SVI is a virtual VLAN interface on a switch, while a subinterface is a logical interface on a router port. Either one can be a VLAN\'s gateway.',
          cues: { svi5: 'svi', subinterface5: 'subinterface', router5: 'router', gateway5: 'gateway' },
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
        ...CHAPTER_2_2_MAP,
        current: 0,
        doneCues: ['d1', 'd2', 'd3', 'd4', 'd5'],
        moveCue: 'move',
        // Part 2's items in its teaching order (= the order spoken)
        nextItemCues: ['n1', 'n2', 'n3', 'n4', 'n5'],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map again. Today: VLANs and the VLAN database, trunks and their tags, the native VLAN, SVIs, and voice VLANs. All done.',
          cues: { here: 'map', d1: 'database', d2: 'tags', d3: 'native', d4: 'svis', d5: 'voice', done0: 'done' },
          sfx: [['chime', 'done0']],
        },
        // b1
        {
          say: 'Next class: the links themselves. Why loops are deadly, how spanning tree chooses which port to block, bundling cables into one, speed and duplex, and jumbo frames.',
          cues: { move: 'next', n1: 'deadly', n2: 'chooses', n3: 'bundling', n4: 'duplex', n5: 'jumbo' },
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
        rowCues: ['p', 'l29', 'next'],
        previewRows: true,
        sub: { d: 'About 1½ hours · 2 evenings', p: 'About 1½ hours · 2 evenings' },
        subCue: 'evenings0',
        // the pages row's text is pagesDesc alone (teach.js pagesFit: desktop one line, phone two)
        pagesDesc: [['Evening 1 · about 45 min', 'fortyfive0'], ['p3 tag fields', 'three0'], ['p6 SVI rules', 'svi0'], ['p2 VTP: the name', 'wait0']],
        lineCues: { l29: { desc: 'd29', opens: 'o29' } },
        labDesc: { 'ch2-2-vlans-done-properly': 'Evening 2 · the audit, fixed' },
        // the "Next class: video part 2" row's phone description (Part 2's map `short`)
        videoShort: { 2: 'Links and loops' },
        // the plan's rowPulse, plus b0 «type» (type0), whose table row pulses the Lab 29 row
        rowPulse: { prop1: 'l29', tw1: 'l29', addresses0: 'p', type0: 'l29', vtp0: 'p', s3: 'l29', s5: 'l29', there4: 'next' },
        // v2 (phone S10 / lead 5): the file the lab saves, named on b1 «copy». teach.js draws no footNote under a labPanel,
        // so (as in 1.8b) it types onto the Lab 29 row: desktop under the row's right-hand text, phone after "opens …"
        descAppend: { l29: { d: [['saves brightwater-2-2-vlans.pkt → Lab 30', 'copy1', 1]], p: [[' → saves …2-2-vlans', 'copy1', 1]] } },
        phoneOpens: { l29: 'opens …2-1-stick.pkt' },
        // Lab 29's own step numbers; the panel's outline draws on b0 «slowly», its title on b2 «read» (desktop only)
        labPanel: {
          lab: 'ch2-2-vlans-done-properly',
          title: 'What you\'ll do in Lab 29',
          titleCue: 'read2',
          outlineCue: 'slowly0',
          // round 1 (motion #7): the six steps show at 35% while the outline draws, so the panel never sits empty
          previewItems: true,
          items: [['1 · Read the VLAN database', 'db2'], ['2 · Delete VLAN 30, restore it', 'del2'], ['3 · Mgmt VLAN 99: SVI + gateway', 'mg2'], ['4 · Trim both trunks', 'tr2'], ['5 · Native VLAN 999, both ends', 'nv2'], ['6 · Check a desk port, save', 'dk2']],
          // note 2 carries a slot cue (b3 «five») so teach.js draws it in the right column on desktop, typed on its own
          // «routers»; without one, the two notes joined into one footer line typed whole on «subinterface»
          notes: [['Step 3: NewBldg needs G0/0.99', 'sub3'], ['Step 5: routers need 999 too', 'rt3', 's5']],
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is about an hour and a half, so split it over two evenings. Evening one: read pages one to six, about forty-five minutes. Read the tag fields on page three and the SVI rules on page six slowly. Page six\'s management example uses the lab\'s own addresses, so you\'ll type them again in Lab twenty-nine. The VTP note on page two can wait: the name and its danger are enough.',
          cues: { class0: 'class', half0: 'half', evenings0: 'evenings', p: 'six', fortyfive0: 'fortyfive', three0: 'three', svi0: 'svi', slowly0: 'slowly', addresses0: 'addresses', type0: 'type', vtp0: 'vtp', wait0: 'wait' },
        },
        // b1
        {
          say: 'Evening two is Lab twenty-nine, VLANs Done Properly, about fifty minutes. It opens the router-on-a-stick file you saved at the end of Lab twenty-eight. Its first step saves your copy as brightwater two dash two dash vlans, and Lab thirty opens that file later.',
          cues: { l29: 'twentynine', prop1: 'properly', d29: 'fifty', o29: 'routeronastick', tw1: 'twentyeight', copy1: 'copy', thirty1: 'thirty', later1: 'later' },
        },
        // b2
        {
          say: 'You\'ll read the VLAN database, delete VLAN thirty and bring it back, give BldgSW its management VLAN and SVI, trim both trunks, move the native VLAN to nine ninety-nine on both ends, and check a desk port before you save.',
          cues: { read2: 'read', db2: 'database', del2: 'thirty', mg2: 'management', tr2: 'trim', nv2: 'native', dk2: 'desk' },
        },
        // b3
        {
          say: 'Two things to watch. In step three, NewBldg needs its own dot ninety-nine subinterface, or StaffPC\'s ping to the switch has nowhere to go. And in step five, set the native VLAN on the routers too, so the two ends of each trunk agree: rule one from today.',
          cues: { watch3: 'watch', s3: 'three', sub3: 'subinterface', ping3: 'ping', s5: 'five', rt3: 'routers', agree3: 'agree' },
        },
        // b4
        {
          say: 'Next class picks up the links between switches: two cables, one loop, and what spanning tree does about it. I\'ll see you there.',
          cues: { next: 'next', cab4: 'cables', loop4: 'loop', there4: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_2_2
