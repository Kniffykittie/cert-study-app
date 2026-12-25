// Narrated video lesson for chapter 2.3 (Wireless devices and technologies), PART 1 of 2: "The air: bands, channels,
// and names" (chapter pages 1–7: wireless-basics, bands, channels, regulatory, ssid, network-types, antennas). An ORIGINAL
// script written for listening, in the teacher voice, following the version 2 template documented at the top of
// ch-1-1-lesson.js. Part 2 ("Locking and running Wi-Fi", pages 8–12) is ch-2-3b-lesson.js.
//
// SOURCE OF TRUTH: the approved video plan, docs/video-plans/network-plus-2-3.md (APPROVED v2.1), which also holds the
// sections both parts share (the chapter map, the learning path, the class-plan rows of both parts, LAB_DESC_2_3, the
// shared drawings in np-2-3.js). This file is GENERATED from the plan by the scratchpad generator (l23/L/gen.mjs, adapted
// from 2.2's): every `say` is the plan's SAY line word for word (exam pins and predicts included), and every cue comes
// from the beat's said → shown table («word» → key = the word lower-cased with everything but letters and digits removed
// PLUS the beat number, «word#2» = its second occurrence in the beat (key + 'k2'), «word→key» = an explicit key; keys are
// unique within a scene). Sound effects are the ones the tables name ("(sfx pop)", "(sfx tick)", …), on the row's cue key.
// Change the plan first, then this file; the `// bN` comment above each beat is the plan's beat label. `visual` holds the
// per-scene data the plan gives as data (the title, map, class-plan and homework options); the scene builders draw the
// rest from the plan's tables.
// Animation components: src/components/guide/lessonAnims/np-2-3.js (the drawings both parts share: ApCell, Client,
// ClinicAir + clinicAirGeo, Spectrum + specX, ScanTable), np-2-3a.js (open, air, bands, steering, channels,
// interference), np-2-3b.js (width, regulatory, dfs, ssid, multi, scan) and np-2-3c.js (types, bridge, mesh, antennas,
// placements, final); title, map, plan, next and homework are teach.js scenes.
//
// Story: Brightwater's North clinic, two miles from a regional airport: twice a day the staff tablets drop off the Wi-Fi
// for a few seconds, and the access point's log reads "radar detected on channel 100, moving to channel 40". The question
// "Radar on 100 → 40: why?" docks at the end of the open, returns in dfs b0 and is solved in dfs b5–b7 (DFS doing its job;
// the fix is a non-DFS channel plan). The second thread is the six decisions of setting up Wi-Fi (air b6), each ticked with
// its name at the end of its last scene. The third is Lab 32's world: the main clinic's ExamAP (Lab 6), VetLaptop,
// WaitingAP and roaming. Three spoken guesses, each answered aloud in the next beat and carried as the plan's `predict`
// object (pauses stay off by default): interference b3 → b4 (G1), scan b2 → b3 (G2), placements b1 → b2 (G3).
//
// Scenes (23, 122 beats, 5,772 words): open (north-open) · title (title-icons) · map (part-map, two parts) · plan
// (class-plan intro, all 8 rows) · air (air-share) · bands (bands-three, exam pin) · steering (band-steer, exam pin) ·
// channels (chan-math) · interference (chan-interfere, G1, exam pin) · width (chan-width) · regulatory (reg-domain) · dfs
// (dfs-radar, payoff, exam pin) · ssid (ssid-names) · multi (multi-ssid) · scan (scan-read, G2, exam pin) · types
// (net-types) · bridge (net-bridge) · mesh (net-mesh) · antennas (ant-shape) · placements (ant-place, G3, exam pin) · final
// (air-final) · next (part-map closing) · homework (class-plan homework + labPanel, Lab 32). Every transition dissolves (no
// match cuts). Not recorded yet: no audio module (lessons.js registers the bare lesson as a draft).

// The chapter map both parts share (plan "Shared sections → The chapter map"); Part 2 imports it. Item order = teaching
// order = page order in both parts. `minutes` are estimates until recording (plan "Length": 5,772 words ≈ 38 min for
// Part 1; Part 2's plan: 5,063 ≈ 33 min, at 152 wpm); replace them with the recorded lengths (the part-map shows them on
// each map scene's minutes cue).
export const CHAPTER_2_3_MAP = {
  chapter: 'Chapter 2.3 · Wireless',
  parts: [
    {
      title: 'The air: bands, channels, and names',
      short: 'The air',
      minutes: 38,
      items: ['Sharing the air', 'Bands', 'Channels', 'Rules for the air (DFS)', 'Names: SSID and BSSID', 'Network types', 'Antennas'],
    },
    {
      title: 'Locking and running Wi-Fi',
      short: 'Locking and running Wi-Fi',
      minutes: 33,
      items: ['Encryption: WPA2 and WPA3', 'Logins: PSK and 802.1X', 'Guest networks', 'Controllers and lightweight APs'],
    },
  ],
}

// what each lab is for, as the class plan says it (plan "Shared sections → The learning path"; ≤ 30 characters,
// phone-safe; both class-plan intros use it)
export const LAB_DESC_2_3 = {
  'ch2-3-two-aps-one-network': 'Two APs, one name, roaming',
  'ch2-3-controller-takes-over': 'Controller + lightweight APs',
  'ch2-3-logins-and-guests': 'Staff logins + guest VLAN',
}

// Lab 34's title has no colon, so teach.js's short lab name would be the whole 36-character title (plan "Shared sections
// → The learning path", Part 2's R3, alignment 9): both class-plan intros and Part 2's homework pass this `labLabel`
export const LAB_LABEL_2_3 = { 'ch2-3-logins-and-guests': 'Lab 34: Logins for Staff' }

const LESSON_2_3 = {
  id: 'np-2-3',
  version: 2,
  title: 'Wireless Devices and Technologies, Part 1: The Air: Bands, Channels, and Names',
  partTitle: 'The air: bands, channels, and names',
  blurb: 'How Wi-Fi shares the air and the decisions behind every wireless network: half duplex, CSMA/CA and airtime; the 2.4, 5 and 6 GHz bands and band steering; why only channels 1, 6 and 11 count on 2.4 GHz, co-channel versus adjacent-channel interference, and channel width; each country\'s rules, with radar and DFS solving the North clinic\'s twice-a-day drop; SSIDs, BSSIDs and ESSIDs and how to read a scan; infrastructure, ad hoc, point to point and mesh; and how antennas shape the signal.',
  // estimate until recording (plan "Length": 5,772 words ≈ 38 min at the Heart voice's ~152 wpm)
  minutes: 38,
  // plan "Ready check" (none copied from the quiz or the page checks; the plan gives each question, its options, its
  // answer and the scene to rewatch (question 5 names "bridge, placements": the first is used); the explanations are
  // written here)
  readyCheck: [
    {
      q: 'Two nearby 2.4 GHz access points are set to channels 6 and 8. What happens?',
      options: {
        A: 'They take turns, as if they were one AP',
        B: 'Their signals overlap and they can\'t decode each other, so frames collide and are resent',
        C: 'Nothing: any two different channels are fine',
        D: 'The AP on channel 8 switches to 5 GHz automatically',
      },
      answer: 'B',
      explain: {
        A: 'Taking turns needs the same channel: two access points on one channel decode each other and wait. That\'s co-channel interference.',
        B: 'Right. Channels 6 and 8 are only two apart, so their signals overlap, but neither can decode the other. They don\'t wait for each other, so frames collide: adjacent-channel interference, the worse kind.',
        C: 'On 2.4 GHz, channels need to be five apart to stay clear of each other. Six and eight overlap.',
        D: 'Nothing moves an access point to another band because of a neighbour. Band steering works on clients, and both bands must be set up first.',
      },
      rewatch: 'interference',
    },
    {
      q: 'A U.S. access point set to channel 116 stays silent for about a minute after every reboot. Why?',
      options: {
        A: 'Band steering is waiting for dual-band clients',
        B: 'TPC is lowering its power',
        C: 'Its BSSID changes at each boot',
        D: 'Channel 116 is a DFS channel, so it listens for radar before transmitting',
      },
      answer: 'D',
      explain: {
        A: 'Band steering decides which band a client joins. It never keeps the radio silent.',
        B: 'TPC turns the transmit power down, but the access point still transmits.',
        C: 'The BSSID comes from the radio\'s MAC address and doesn\'t change, and it wouldn\'t silence the radio anyway.',
        D: 'Right. Channel 116 is inside one hundred to one hundred forty-four, a DFS range in the U.S., so the access point listens for radar for about sixty seconds before it may transmit there.',
      },
      rewatch: 'dfs',
    },
    {
      q: 'A dual-band AP broadcasts three SSIDs on both of its radios. How many BSSIDs does a survey app show for it?',
      options: {
        A: '6',
        B: '3',
        C: '2',
        D: '12',
      },
      answer: 'A',
      explain: {
        A: 'Right. There\'s one BSSID per SSID per radio: 3 names × 2 radios = 6.',
        B: 'Three is the number of names. Each radio broadcasts every name with its own BSSID, so the count doubles.',
        C: 'Two is the number of radios. Each radio has a BSSID for every name it carries.',
        D: 'That counts each pair twice. Three names on two radios give six BSSIDs.',
      },
      rewatch: 'multi',
    },
    {
      q: 'A floor of 15 access points on 5 GHz at 160 MHz is slow at busy times, though each AP is fast alone. Which change helps most?',
      options: {
        A: 'Higher-gain antennas on every AP',
        B: 'Hiding the SSID',
        C: 'Narrower channels (20 or 40 MHz), so neighbours get channels of their own',
        D: 'Moving them all to 2.4 GHz at 40 MHz',
      },
      answer: 'C',
      explain: {
        A: 'More gain reshapes and stretches the signal, so the access points hear each other even further away. It adds no channels.',
        B: 'Hiding the name changes nothing about who shares a channel, and it protects nothing either.',
        C: 'Right. At 160 MHz the band has only two or three channels, so fifteen access points pile onto the same ones and take turns. At 20 or 40 MHz there are many more channels to go round.',
        D: 'A 40 MHz channel on 2.4 GHz overlaps almost the whole band, and 2.4 has only three clear channels even at 20 MHz. That makes it worse.',
      },
      rewatch: 'width',
    },
    {
      q: 'A storage building 300 m across a parking lot needs the clinic\'s network, with clear line of sight and no cable. What fits?',
      options: {
        A: 'Two directional antennas aimed at each other, with the same polarization, as a point-to-point bridge',
        B: 'An ad hoc link between two laptops',
        C: 'One omnidirectional AP with a hidden SSID',
        D: 'Mesh APs with no root AP',
      },
      answer: 'A',
      explain: {
        A: 'Right. A point-to-point bridge links two sites, and directional antennas focus the energy along the one path. Their polarization must match, or much of the signal is lost.',
        B: 'Ad hoc connects two devices directly, without an access point. It doesn\'t join a building to the network.',
        C: 'An omnidirectional antenna spreads its energy all around, so little of it reaches a building 300 m away, and hiding the SSID changes nothing about range.',
        D: 'A mesh needs a root access point with a cable to the network. Without one, the mesh has nothing to connect to.',
      },
      rewatch: 'bridge',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'The access point that keeps moving',
      short: 'The AP that moves',
      noIntro: true,
      page: 'regulatory',
      visual: { kind: 'anim', name: 'north-open' },
      beats: [
        // b0
        {
          say: 'Here\'s Brightwater\'s North clinic, two miles from a regional airport. Twice a day, the staff tablets drop off the Wi-Fi for a few seconds, and then they come back on their own.',
          cues: { north0: 'north', miles0: 'miles', airport0: 'airport', twice0: 'twice', tablets0: 'tablets', drop0: 'drop', seconds0: 'seconds', back0: 'back' },
          sfx: [['pop', 'drop0']],
        },
        // b1
        {
          say: 'Nobody changed a setting. Each time, the access point\'s log shows the same line: radar detected on channel one hundred, moving to channel forty.',
          cues: { changed1: 'changed', log1: 'log', same1: 'same', radar1: 'radar', hundred1: 'hundred', moving1: 'moving', forty1: 'forty' },
          sfx: [['pop', 'changed1']],
        },
        // b2
        {
          say: 'Radar? Is the access point broken? Should Dana raise its power, replace it, or change something else? Hold that question.',
          cues: { radar2: 'radar', broken2: 'broken', power2: 'power', replace2: 'replace', else2: 'else', hold2: 'hold' },
        },
        // b3
        {
          say: 'By the end of today\'s class, you\'ll read that log line like a network tech, and you\'ll know the fix. To get there, we start with the air itself: how devices share it, the bands and channels, and the names Wi-Fi networks use.',
          cues: { class3: 'class', read3: 'read', fix3: 'fix', air3: 'air', share3: 'share', channels3: 'channels', names3: 'names' },
        },
      ],
    },
    {
      id: 'title',
      title: 'The Air: Bands, Channels, and Names',
      short: 'Bands, channels, names',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 2.3 · Part 1',
        title: 'The Air: Bands, Channels, and Names',
        sub: 'Sharing the air, bands, channels and DFS, SSIDs and BSSIDs, network types, antennas.',
        icons: ['wifi', 'tablet', 'phone', 'dish', 'wifi'],
        pill: { text: 'Part 1 of 2', cue: 'p1' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter two point three: wireless devices and technologies. Part one: the air, its bands, channels, and names.',
          cues: { wireless0: 'wireless', technologies0: 'technologies', p1: 'one' },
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
        ...CHAPTER_2_3_MAP,
        current: 0,
        previewCue: 'preview',
        minutesCue: 'mins',
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7'],
        peekCues: { peek2: 1 },
        // Part 2's topics brighten as they're named, in item order (phone: Part 2's card opens on «Next», the 1.4 swap)
        peekItemCues: { 1: ['pk1', 'pk2', 'pk3', 'pk4'] },
        brightenCues: { teach: 0, today2: 0 },
        // the peek ring settles (phone: Part 1's card opens again) on b1 «seven»
        peekEndCue: 'seven1',
        // plan map (v2, motion M7 / M8): three short tags on items 3, 4 and 5's lines
        tags: [
          { text: '1 · 6 · 11', cue: 'count1', dur: 2.6, at: [456, 300], anchor: 'end', pAt: [500, 316], pAnchor: 'end' },
          { text: '← radar', cue: 'radar2', at: [456, 336], anchor: 'end', pAt: [500, 350], pAnchor: 'end' },
          { text: '→ Lab 32', cue: 'lab2', at: [456, 372], anchor: 'end', pAt: [500, 384], pAnchor: 'end' },
        ],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map. This chapter is two classes. Today is about the air: how Wi-Fi shares it, the bands and channels it uses, the rules for using them, and how networks are named. Next class is about locking it and running it: encryption, logins, guest networks, and the controllers that run many access points at once.',
          cues: { here: 'map', mins: 'classes', preview: 'air', teach: 'rules', peek2: 'next', pk1: 'encryption', pk2: 'logins', pk3: 'guest', pk4: 'controllers' },
        },
        // b1
        {
          say: 'Today has seven stops. Sharing the air. The three bands. Channels, and why only three of them count on two point four. The rules each country sets, including radar. The names: SSID and BSSID. The ways devices connect. And antennas, which decide where the signal goes.',
          cues: { seven1: 'seven', i1: 'sharing', i2: 'bands', i3: 'channels', count1: 'count', i4: 'radar', i5: 'bssid', i6: 'connect', i7: 'antennas' },
        },
        // b2
        {
          say: 'Everything Lab thirty-two needs is in today\'s class, and the radar log from the opening gets solved right around the halfway point.',
          cues: { lab2: 'thirtytwo', today2: 'class', radar2: 'radar' },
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
        // all 8 real rows (the 1.8 / 2.1 / 2.2 decision: no one-row summary), each at 35% until it lights on its word
        rowCues: ['today', 'p', 'l32', 'v2', 'p2', 'l33', 'l34', 'quiz'],
        previewRows: true,
        labDesc: LAB_DESC_2_3,
        labLabel: LAB_LABEL_2_3,
        lineCues: { l32: { desc: 'd32', opens: 'o32' } },
        // no chain arrow (teach.js draws one only with labSlots): b2's row pulses carry the Lab 31 → Lab 33 → Lab 34 chain
        rowPulse: { net0: 'l32', name1: 'l32', roam1: 'l32', file1: 'l32', backup1: 'l32', core2: 'l33', ctl2: 'l33', chain2: 'l34', guest2: 'l34' },
        // plan "Shared sections → The class-plan rows": 2.2 Part 1's as built (desktop 392 ≤ 396, phone 516 ≤ 522)
        heights: { d: [44, 44, 72, 44, 44, 50, 50, 44], p: [58, 58, 76, 58, 58, 76, 76, 56] },
      },
      beats: [
        // b0
        {
          say: 'Here\'s how it works. This video is today\'s class. Your homework is pages one to seven, and then Lab thirty-two, Two Access Points, One Network.',
          cues: { today: 'video', p: 'seven', l32: 'thirtytwo', net0: 'network' },
        },
        // b1
        {
          say: 'You\'ll give the waiting room its own access point with the same network name, and watch a laptop roam between the two. It opens the file you saved at the end of Lab twenty-seven, the one with the backup internet line.',
          cues: { d32: 'waiting', name1: 'name', roam1: 'roam', file1: 'file', o32: 'twentyseven', backup1: 'backup' },
        },
        // b2
        {
          say: 'Then next class, part two, and its pages, with two more labs. Lab thirty-three goes back to headquarters\' core switch from Lab thirty-one and puts a controller in charge. Lab thirty-four opens Lab thirty-three\'s file, so those two are a chain: staff logins and a guest network. Then the chapter quiz.',
          cues: { v2: 'two', p2: 'pages', l33: 'thirtythree', core2: 'thirtyone', ctl2: 'controller', l34: 'thirtyfour', chain2: 'chain', guest2: 'guest', quiz: 'quiz' },
        },
      ],
    },
    {
      id: 'air',
      title: 'One channel, one talker',
      short: 'One talker',
      page: 'wireless-basics',
      visual: { kind: 'anim', name: 'air-share' },
      beats: [
        // b0
        {
          say: 'First, Wi-Fi from the network\'s point of view. In chapter one point two\'s Lab six, you put ExamAP on SW1\'s port four, and joined VetLaptop to it. The switch learned the laptop\'s MAC address on the access point\'s port. An access point is a bridge: it passes frames between the air and the cable. On the exam, it\'s often written WAP, for wireless access point.',
          cues: { view0: 'view', six0: 'six', examap0: 'examap', four0: 'four', vetlaptop0: 'vetlaptop', learned0: 'learned', port0: 'port#2', bridge0: 'bridge', cable0: 'cable', wap0: 'wap' },
        },
        // b1
        {
          say: 'On a cable, each device has its own wire. In the air, there\'s no wire. Every device on the same channel, the same slice of radio frequency, within range, hears every other one. So only one of them can transmit at a time.',
          cues: { cable1: 'cable', wire1: 'wire', air1: 'air', channel1: 'channel', slice1: 'slice', hears1: 'hears', transmit1: 'transmit' },
        },
        // b2
        {
          say: 'That makes Wi-Fi half duplex, the setting you met last chapter: one direction at a time. Each device listens first, waits until the channel is quiet, then waits a random extra moment before sending. That\'s called CSMA/CA: carrier sense, multiple access, with collision avoidance. Don\'t mix it up with CSMA/CD from chapter one point one, where old wired Ethernet detected collisions.',
          cues: { duplex2: 'duplex', direction2: 'direction', listens2: 'listens', quiet2: 'quiet', random2: 'random', csmaca2: 'csmaca', avoidance2: 'avoidance', csmacd2: 'csmacd', ethernet2: 'ethernet' },
        },
        // b3
        {
          say: 'A radio can\'t hear a collision while it\'s sending, so the receiver usually answers each frame with a short acknowledgment. No acknowledgment, and the sender tries again.',
          cues: { collision3: 'collision', sending3: 'sending', acknowledgment3: 'acknowledgment', again3: 'again' },
        },
        // b4
        {
          say: 'The time a channel spends carrying one device\'s transmission is called airtime, and airtime is the real thing everyone shares. Ten laptops on one channel share its airtime, like ten people sharing one walkie-talkie frequency. Each gets only part of the speed. That\'s why a crowded room can feel slow even when every device shows full bars.',
          cues: { airtime4: 'airtime', shares4: 'shares', ten4: 'ten', ch4: 'channel#2', walkietalkie4: 'walkietalkie', part4: 'part', crowded4: 'crowded', bars4: 'bars' },
        },
        // b5
        {
          say: 'And a slow device makes it worse. An old device sends the same data more slowly, so it holds the channel longer, and everyone else waits. Keep that in mind: it\'s the reason behind the first decision.',
          cues: { slow5: 'slow', data5: 'data', longer5: 'longer', waits5: 'waits', decision5: 'decision' },
        },
        // b6
        {
          say: 'That was today\'s first stop: sharing the air. The other six stops are decisions, because setting up Wi-Fi is really a list of decisions, and the chapter is built around them: which band, which channel and how wide, what the law allows, what the network is called, how devices connect, and where the signal goes. We\'ll tick them off as we go.',
          cues: { decisions6: 'decisions', list6: 'list', band6: 'band', wide6: 'wide', law6: 'law', called6: 'called', connect6: 'connect', goes6: 'goes', tick6: 'tick' },
        },
      ],
    },
    {
      id: 'bands',
      title: 'Three bands',
      page: 'bands',
      visual: { kind: 'anim', name: 'bands-three' },
      beats: [
        // b0
        {
          say: 'Decision one: which band. First, two units. Frequency is how many times per second a radio wave repeats, measured in hertz. Wi-Fi works in three ranges of frequencies called bands: two point four, five, and six gigahertz, which means billions of waves per second. Smaller amounts are in megahertz, millions per second, and a thousand megahertz make one gigahertz.',
          cues: { dec0: 'one', frequency0: 'frequency', repeats0: 'repeats', hertz0: 'hertz', bands0: 'bands', four0: 'four', five0: 'five', six0: 'six', billions0: 'billions', megahertz0: 'megahertz', thousand0: 'thousand' },
        },
        // b1
        {
          say: 'Each band is cut into channels: numbered slices of the band. Two access points on the same channel share its airtime. Two on well-separated channels can both talk at once.',
          cues: { channels1: 'channels', same1: 'same', airtime1: 'airtime', sep1: 'wellseparated' },
        },
        // b2
        {
          say: 'Now the trade-off, and the range part is physics. Lower frequencies travel farther, and pass through walls and floors better. Higher frequencies fade faster, but they have far more room for channels, and for wide ones. So the band decides two things: how far the signal reaches, and how much room there is.',
          cues: { tradeoff2: 'tradeoff', physics2: 'physics', farther2: 'farther', walls2: 'walls', faster2: 'faster', room2: 'room', decides2: 'decides', reaches2: 'reaches', roomk2b: 'room#2' },
        },
        // b3
        {
          say: 'Two point four gigahertz reaches the farthest, and almost every Wi-Fi device supports it. But it has only three channels that don\'t overlap in the U.S., and you\'ll see why in a few minutes. It\'s also crowded: microwave ovens, Bluetooth and baby monitors share it. It suits older and simple devices, like printers, sensors and smart plugs, and coverage at the edges.',
          cues: { farthest3: 'farthest', supports3: 'supports', three3: 'three', why3: 'why', microwave3: 'microwave', bluetooth3: 'bluetooth', monitors3: 'monitors', printers3: 'printers', edges3: 'edges' },
        },
        // b4
        {
          say: 'Five gigahertz has many more channels, about twenty-five at twenty megahertz in the U.S., less interference and more speed, but a shorter range, and some of its channels must watch for radar. Most laptops, phones and tablets use it today.',
          cues: { five4: 'five', twentyfive4: 'twentyfive', interference4: 'interference', shorter4: 'shorter', radar4: 'radar', laptops4: 'laptops' },
        },
        // b5
        {
          say: 'Six gigahertz is the newest: a large, clean band, with up to fifty-nine channels at twenty megahertz in the U.S. Only Wi-Fi six E and Wi-Fi seven devices can use it, and it must use WPA3, the newest Wi-Fi security, or Enhanced Open on an open network; both are next class. It has the shortest range of the three, so it suits dense, high-speed rooms: conference rooms, lecture halls, new offices.',
          cues: { newest5: 'newest', fiftynine5: 'fiftynine', only5: 'only', w7: 'seven', wpa35: 'wpa3', enhanced5: 'enhanced', next5: 'next', shortest5: 'shortest', conference5: 'conference' },
        },
        // b6
        {
          say: 'Why do older devices matter? Remember from chapter one point five: eight oh two dot eleven is the Wi-Fi family, and each letter is a generation; ax is Wi-Fi six. A device that only speaks eight oh two dot eleven b or g can\'t see five or six gigahertz networks at all. Lab thirty-two has a close cousin: VetLaptop\'s Wireless-N card has only a two point four radio, so a five gigahertz access point is invisible to it, even with the right password.',
          cues: { older6: 'older', rem6: 'chapter', speaks6: 'speaks', see6: 'see', lab6: 'lab', vetlaptops6: 'vetlaptops', card6: 'card', family6: 'family', gen6: 'generation', five6: 'five#3', invisible6: 'invisible', password6: 'password' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: range or walls points to two point four gigahertz. Speed or crowding points to five or six. And six gigahertz needs Wi-Fi six E or seven devices, and WPA3, or Enhanced Open on an open network.' },
      ],
    },
    {
      id: 'steering',
      title: 'Band steering',
      page: 'bands',
      visual: { kind: 'anim', name: 'band-steer' },
      beats: [
        // b0
        {
          say: 'Now the waiting room. Lab thirty-two gives it a simple two point four access point, but for now, picture a dual-band one there, one with a radio on each band, serving an old card reader that only speaks eight oh two dot eleven g, two staff tablets, and a dozen visitors\' phones. Left alone, plenty of dual-band phones still join two point four, because its signal often looks stronger. So they all crowd one channel, and share its airtime with that slow reader.',
          cues: { waiting0: 'waiting', simple0: 'simple', dualband0: 'dualband', radio0: 'radio', reader0: 'reader', tablets0: 'tablets', phones0: 'phones', join0: 'join', stronger0: 'stronger', crowd0: 'crowd', slow0: 'slow' },
        },
        // b1
        {
          say: 'Band steering fixes that. The access point broadcasts the same network name on both bands. When a device looks for networks, it sends probe requests on both bands: short messages that ask, is anyone there? Here\'s how steering works, in four steps.',
          cues: { steering1: 'steering', same1: 'same', looks1: 'looks', probe1: 'probe', anyone1: 'anyone', four1: 'four' },
          sfx: [['whoosh', 'probe1']],
        },
        // b2
        {
          say: 'One: the access point hears this phone\'s probe on five gigahertz, and recognizes it by the MAC address in it, so it knows the phone is dual-band. Two: when the same phone probes on two point four, the access point delays its reply, or ignores the first few. Three: the phone hears the five gigahertz answer first, and connects there.',
          cues: { one2: 'one', hears2: 'hears', mac2: 'mac', dualband2: 'dualband', two2: 'two', probes2: 'probes', delays2: 'delays', ignores2: 'ignores', three2: 'three', answer2: 'answer', connects2: 'connects' },
        },
        // b3
        {
          say: 'Four: a device that only speaks two point four keeps asking, and the access point soon answers, so nobody is locked out. The card reader still gets on, on two point four, where it no longer slows everyone else down. That\'s also why you never switch two point four off while old devices still need it: steering delays a reply, it never hides the network.',
          cues: { four3: 'four', asking3: 'asking', answers3: 'answers', locked3: 'locked', reader3: 'reader', slows3: 'slows', sw3: 'switch', off3: 'off', need3: 'need', delays3: 'delays' },
        },
        // b4
        {
          say: 'Some access points also use a politer method. Once a device is connected, the access point can send it a suggestion to move to a better access point or band. That\'s eight oh two dot eleven v. The device is free to ignore it.',
          cues: { politer4: 'politer', conn4: 'connected', suggestion4: 'suggestion', band4: 'band', v4: 'eleven', ignore4: 'ignore' },
        },
        // b5
        {
          say: 'Either way, steering only works when both bands carry the same network name and the same security, so the device sees one network instead of two. And it\'s an access point or controller feature, not something the device asks for. It also only helps a dual-band device: VetLaptop\'s two point four card could never be steered. That\'s decision one, the band.',
          cues: { same5: 'same', security5: 'security', one5: 'one', controller5: 'controller', asks5: 'asks', dualband5: 'dualband', steered5: 'steered', decision5: 'decision' },
          sfx: [['tick', 'decision5']],
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: if devices keep choosing the slower band even though they support the faster one, the answer is band steering. If an old printer can\'t see the network at all, steering isn\'t the cause: check the network is still broadcast on two point four, the only band the printer speaks.' },
      ],
    },
    {
      id: 'channels',
      title: 'Why one, six, and eleven',
      short: 'Why 1, 6, 11',
      page: 'channels',
      visual: { kind: 'anim', name: 'chan-math' },
      beats: [
        // b0
        {
          say: 'Decision two: which channel, and how wide. This is the slowest part of today\'s class, so we\'ll go one number at a time. The two point four gigahertz band is numbered in five megahertz steps. Channel one is centered at two point four one two gigahertz, channel two at two point four one seven, and so on, up to channel eleven at two point four six two.',
          cues: { dec8: 'two', slowest0: 'slowest', num0: 'number', band0: 'band', steps0: 'steps', centered0: 'centered', ch2b0: 'channel#3', seven0: 'seven', so0: 'so#2', eleven0: 'eleven' },
        },
        // b1
        {
          say: 'Here\'s the catch. A Wi-Fi signal isn\'t five megahertz wide. It\'s about twenty megahertz wide: four times the spacing. It reaches about ten megahertz either side of its center.',
          cues: { catch1: 'catch', wide1: 'wide', twenty1: 'twenty', spacing1: 'spacing', either1: 'either' },
        },
        // b2
        {
          say: 'I want you to watch channel one\'s signal. It covers channel two\'s center, its edge reaches channel three\'s center, it runs into channel four\'s signal, and that same edge just touches channel five\'s.',
          cues: { watch2: 'watch', covers2: 'covers', reach2: 'reaches', runs2: 'runs', touches2: 'touches' },
        },
        // b3
        {
          say: 'Count it in megahertz. Four channel numbers apart is four times five: twenty megahertz. Each signal reaches ten toward the other, and ten plus ten is twenty, so the two signals still touch at the edges. Five channel numbers apart is twenty-five megahertz, which leaves a small gap. So two access points must be at least five channel numbers apart.',
          cues: { megahertz3: 'megahertz', four3: 'four', tw3: 'twenty', ten3: 'ten', plus3: 'plus', sig3: 'signals', touch3: 'touch', twentyfive3: 'twentyfive', gap3: 'gap', least3: 'least' },
        },
        // b4
        {
          say: 'Start at channel one and jump five: channel six. Jump five again: channel eleven. In the U.S., that\'s as far as normal Wi-Fi goes, so the band holds exactly three channels that don\'t overlap: one, six, and eleven.',
          cues: { jump4: 'jump', six4: 'six', again4: 'again', eleven4: 'eleven', far4: 'far', exactly4: 'exactly', o4: 'one#2', s4: 'six#2', e4: 'eleven#2' },
          sfx: [['tick', 'o4']],
        },
        // b5
        {
          say: 'Memorize those three numbers: one, six, eleven. Any other set of three crowds two signals together. Even one, five and nine fails in the U.S. band, because four apart still touches. If this still feels slippery, that\'s normal; it clicks with practice. Try it yourself on page three: the chapter has a planner where you set three access points\' channels and watch the signals overlap.',
          cues: { memorize5: 'memorize', crowds5: 'crowds', nine5: 'nine', touches5: 'touches', slip5: 'slippery', page5: 'page', planner5: 'planner', overlap5: 'overlap' },
        },
      ],
    },
    {
      id: 'interference',
      title: 'Same channel, or overlapping?',
      short: 'Same or overlapping?',
      page: 'channels',
      visual: { kind: 'anim', name: 'chan-interfere' },
      beats: [
        // b0
        {
          say: 'Getting this wrong causes two different kinds of interference, and I see people mix them up all the time. First: two nearby access points on the same channel. That\'s co-channel interference.',
          cues: { wrong0: 'wrong', kinds0: 'kinds', mix0: 'mix', nearby0: 'nearby', same0: 'same', cochannel0: 'cochannel' },
        },
        // b1
        {
          say: 'Each one hears the other, and politely waits its turn, exactly as if they were one access point. Together they share one channel\'s airtime, so each gets about half. It\'s slower, but everything still works.',
          cues: { hears1: 'hears', turn1: 'turn', one1b: 'one#2', air1: 'airtime', half1: 'half', works1: 'works' },
        },
        // b2
        {
          say: 'Second: access points on overlapping channels, like one and three. That\'s adjacent-channel interference. Their signals overlap, but they can\'t decode each other: to a radio tuned to channel one, channel three\'s frames are just noise, not a neighbor it should wait for. So they usually don\'t wait. Their frames collide, and both have to resend.',
          cues: { second2: 'second', three2: 'three', adjacent2: 'adjacentchannel', decode2: 'decode', tuned2: 'tuned', noise2: 'noise', wait2: 'wait', wait2b: 'wait#2', collide2: 'collide', resend2: 'resend' },
          sfx: [['buzz', 'collide2']],
        },
        // b3 (spoken guess G1, answered in b4)
        {
          say: 'So here\'s my question for you. Three access points that all hear each other. Plan one puts them on channels one, three and five. Plan two puts all three on channel six. Which plan is worse?',
          cues: { question3: 'question', three3: 'three', plan3: 'plan', plan3b: 'plan#2', worse3: 'worse' },
          predict: { id: 'g1-plans', q: 'Which plan is worse?', options: ['Plan 1: channels 1, 3, 5', 'Plan 2: all on channel 6'], answer: 0, reveal: 'Plan 1. Its channels overlap (1 and 3, 3 and 5; 1 and 5 touch), so frames collide; on 6, 6, 6 they just take turns.' },
        },
        // b4
        {
          say: 'Plan one is worse. One and three overlap heavily, and so do three and five, so frames keep colliding and being resent; even one and five sit edge to edge. On six, six, six, the three just take turns: slow, but clean. If you reasoned from what each access point can hear and decode, that\'s exactly the right way to think about it. And the best plan, of course, is one, six and eleven.',
          cues: { worse4: 'worse', three4: 'three', five4: 'five', edges4: 'edge', colliding4: 'colliding', turns4: 'turns', clean4: 'clean', reasoned4: 'reasoned', dec4b: 'decode', think4: 'think', best4: 'best', e4: 'eleven' },
        },
        // b5
        {
          say: 'That\'s the two point four rule: use one, six and eleven in a repeating pattern, so each access point\'s neighbors all use a different one of the three. In Lab thirty-two, you\'ll put ExamAP on channel one and WaitingAP on six, and you\'ll plan the annex\'s future access point on paper: it gets eleven.',
          cues: { rule5: 'rule', pattern5: 'pattern', neighbors5: 'neighbors', lab5: 'lab', examap5: 'examap', set15: 'one#3', waitingap5: 'waitingap', set65: 'six#2', paper5: 'paper', e5: 'eleven#2' },
        },
        // b6
        {
          say: 'Here\'s a picture for it. Think of channels as lanes on a road, where each lane ends at a toll booth that lets one car through at a time. Cars in the same lane take turns at their booth, like co-channel access points taking turns. A car drifting across the line between two lanes scrapes the cars on both sides: overlapping channels. Here\'s where the picture breaks: a real radio signal is about four lanes wide, so it always spills into the lanes beside it. That\'s why the channels must be five apart, not just next door.',
          cues: { picture6: 'picture', road6: 'road', bridge6: 'booth', car6: 'car', turns6: 'turns', straddling6: 'drifting', scrape6: 'scrapes', breaks6: 'breaks', waits6: 'four', frame6: 'wide', leak6: 'spills', five6: 'five' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: in two point four gigahertz, only channels one, six and eleven don\'t overlap in the U.S. The same channel means taking turns: co-channel interference. Overlapping channels mean collisions and retries: adjacent-channel interference, which is worse.' },
      ],
    },
    {
      id: 'width',
      title: 'Channel width',
      page: 'channels',
      visual: { kind: 'anim', name: 'chan-width' },
      beats: [
        // b0
        {
          say: 'Now, how wide. Twenty megahertz is the basic unit. Newer standards can bond neighboring channels into one wider channel: forty megahertz from eight oh two dot eleven n, eighty and one hundred sixty from eight oh two dot eleven ac and ax, and three hundred twenty in six gigahertz, with Wi-Fi seven. Doubling the width roughly doubles the top speed.',
          cues: { wide0: 'wide', basic0: 'basic', bond0: 'bond', forty0: 'forty', eighty0: 'eighty', sixty0: 'sixty', ax0: 'ax', w320: 'twenty#2', doubles0: 'doubles' },
        },
        // b1
        {
          say: 'The costs come in three. First, fewer separate channels. In five gigahertz in the U.S., there are about twenty-five channels at twenty megahertz, but only about twelve at forty, six at eighty, and two or three at one hundred sixty. Neighboring access points end up sharing. You don\'t need those counts for the exam; just remember that wider means fewer.',
          cues: { costs1: 'costs', fewer1: 'fewer', twentyfive1: 'twentyfive', twelve1: 'twelve', six1: 'six', sixty1: 'sixty', sharing1: 'sharing', counts1: 'counts', wider1b: 'wider', fewer1b: 'fewer#2' },
        },
        // b2
        {
          say: 'Second, more noise. A wider channel listens to a wider slice of the radio spectrum, so it picks up more interference, and the signal must be stronger to reach the fastest speeds. So range at full speed drops. Third, two point four has no room. A forty megahertz channel there uses most of the band, and overlaps two of the three clean channels. Keep two point four at twenty.',
          cues: { noise2: 'noise', spectrum2: 'spectrum', stronger2: 'stronger', drops2: 'drops', third2: 'third', forty2: 'forty', overlaps2: 'overlaps', twenty2: 'twenty' },
        },
        // b3
        {
          say: 'Why do five gigahertz channel numbers jump by four? The numbers still go up in five megahertz steps, but a twenty megahertz channel covers four of them, so only every fourth number is used: thirty-six, forty, forty-four, forty-eight, and so on. They\'re already spaced out, so neighboring five gigahertz channels don\'t overlap the way two point four\'s do.',
          cues: { jump3: 'jump', steps3: 'steps', covers3: 'covers', fourth3: 'fourth', thirtysix3: 'thirtysix', fortyeight3: 'fortyeight', spaced3: 'spaced', overlap3: 'overlap' },
        },
        // b4
        {
          say: 'Here\'s how width plays out. A small office with one access point and no neighbors can use eighty megahertz on five gigahertz: nobody to share with, so the extra speed is free. A hospital floor with twenty access points is different.',
          cues: { plays4: 'plays', office4: 'office', eighty4: 'eighty', share4: 'share', free4: 'free', hospital4: 'hospital', diff4: 'different' },
        },
        // b5
        {
          say: 'At eighty megahertz, the six channels repeat so often that neighboring access points share airtime. Drop to twenty or forty, and there are many more channels, about twenty-five at twenty, so neighbors no longer have to share one. The floor carries more traffic in total, even though each access point\'s top speed is lower. On the exam, a busy floor that\'s slow on wide channels points to narrower ones. That\'s decision two: channel and width.',
          cues: { repeat5: 'repeat', share5: 'share', drop5: 'drop', many5: 'many', neighbors5: 'neighbors', floor5: 'floor', total5: 'total', lower5: 'lower', exam5: 'exam', narrower5: 'narrower', decision5: 'decision' },
          sfx: [['tick', 'decision5']],
        },
      ],
    },
    {
      id: 'regulatory',
      title: 'Each country\'s rules',
      page: 'regulatory',
      visual: { kind: 'anim', name: 'reg-domain' },
      beats: [
        // b0
        {
          say: 'Decision three: what the law allows. Radio spectrum is regulated by each country. In the U.S. that\'s the FCC, the Federal Communications Commission. In Europe, the standards come from ETSI, the European Telecommunications Standards Institute, and each country\'s regulator enforces them. Each set of rules is called a regulatory domain.',
          cues: { dec11: 'three', country0: 'country', fcc0: 'fcc', commission0: 'commission', etsi0: 'etsi', regulator0: 'regulator', domain0: 'domain' },
        },
        // b1
        {
          say: 'A regulatory domain decides three things for Wi-Fi. Which channels are allowed: on two point four, channels twelve and thirteen are fine in much of Europe, but not for normal Wi-Fi in the U.S. How much power an access point may send on each channel. And extra duties on some channels, like watching for radar. Don\'t memorize which country allows which channel; remember what a domain decides: channels, power, and duties.',
          cues: { things1: 'things', allowed1: 'allowed', thirteen1: 'thirteen', eu1: 'europe', us1: 'us', power1: 'power', duties1: 'duties', radar1: 'radar', memorize1: 'memorize', dec1b: 'decides#2', duties1b: 'duties#2' },
        },
        // b2
        {
          say: 'Six gigahertz differs too: all of it is open for Wi-Fi in the U.S., but only the lower part is open in Europe. That\'s why an access point asks for its country code during setup: the code picks which regulatory domain\'s rules it follows. And it\'s why the same model can be sold in regional versions.',
          cues: { differs2: 'differs', open2: 'open', lower2: 'lower', asks2: 'asks', code2: 'code', rules2: 'rules', model2: 'model', regional2: 'regional' },
        },
        // b3
        {
          say: 'Set the wrong country, and the access point may use channels or power it isn\'t allowed to. Some phones and laptops also won\'t connect on a channel their own country forbids. So set the country code right, every time.',
          cues: { wrong3: 'wrong', ch3: 'channels', allowed3: 'allowed', connect3: 'connect', forbids3: 'forbids', right3: 'right' },
        },
      ],
    },
    {
      id: 'dfs',
      title: 'Radar and DFS',
      page: 'regulatory',
      visual: { kind: 'anim', name: 'dfs-radar' },
      beats: [
        // b0
        {
          say: 'Now the radar, and this is where our opening\'s log starts to make sense. Parts of the five gigahertz band are shared with radar: weather radar, military radar and airport radar. Eight oh two dot eleven h is an add-on to the Wi-Fi standard, an amendment, that lets Wi-Fi share them, and it adds two features: DFS, and TPC.',
          cues: { radar0: 'radar', open0: 'openings', five0b: 'five', shared0: 'shared', weather0: 'weather', military0: 'military', airport0: 'airport', addon0: 'addon', share0: 'share', dfs0: 'dfs', tpc0: 'tpc' },
        },
        // b1
        {
          say: 'DFS is dynamic frequency selection, and it works in a fixed order. Step one: before using a DFS channel, one that radar also uses, the access point listens for radar, usually for sixty seconds. On some European weather radar channels, it\'s ten minutes. Nothing is sent while it listens.',
          cues: { selection1: 'selection', order1: 'order', one1: 'one', radar1: 'radar', listens1: 'listens', sixty1: 'sixty', ten1: 'ten', nothing1: 'nothing' },
        },
        // b2
        {
          say: 'Then the access point uses the channel. Step two: if it detects radar later, it must leave the channel quickly, and tell its clients which channel it\'s moving to. Step three: it must avoid that channel for at least thirty minutes.',
          cues: { uses2: 'uses', s2: 'two', detects2: 'detects', leave2: 'leave', tell2: 'tell', s3: 'three', thirty2: 'thirty' },
        },
        // b3
        {
          say: 'TPC is transmit power control. The access point announces the maximum power allowed on the channel, and the access point and its clients stay under it, and turn their power down when they can. That means less interference with radar, and with neighbors.',
          cues: { control3: 'control', maximum3: 'maximum', cl3: 'clients', under3: 'under', down3: 'down', neighbors3: 'neighbors' },
        },
        // b4
        {
          say: 'Which channels are these? In the U.S., the DFS channels are fifty-two to sixty-four, and one hundred to one hundred forty-four. Thirty-six to forty-eight, and one hundred forty-nine to one hundred sixty-five, need no radar checks. An easy way to hold it: the lowest group and the highest group are free; everything in the middle needs radar checks. This is one list worth memorizing.',
          cues: { channels4: 'channels', sixtyfour4: 'sixtyfour', fortyfour4: 'fortyfour', fortyeight4: 'fortyeight', sixtyfive4: 'sixtyfive', checks4: 'checks', low4: 'lowest', high4: 'highest', mid4: 'middle', worth4: 'worth' },
        },
        // b5
        {
          say: 'Now you can read the opening\'s log. Radar detected on channel one hundred, moving to channel forty. Channel one hundred is a DFS channel, and the access point is two miles from an airport. It heard radar, left, and told the tablets where it went. Even with the warning, moving to a new channel takes the tablets a moment, so they drop for a few seconds.',
          cues: { log5: 'log', hundred5: 'hundred', forty5: 'forty', dfs5: 'dfs', miles5: 'miles', heard5: 'heard', told5: 'told', warn5: 'warning', moment5: 'moment' },
        },
        // b6
        {
          say: 'And why twice a day? Channel one hundred is the access point\'s configured channel. After the thirty-minute wait, many access points move back once a fresh radar check on channel one hundred comes up clear. The radar isn\'t caught every minute, only when a sweep is strong enough to trigger detection, and then the access point moves off again, dropping the tablets each time. That short drop twice a day isn\'t a fault. It\'s DFS doing its job.',
          cues: { twice6: 'twice', configured6: 'configured', thirty6: 'thirtyminute', many6: 'many', fresh6: 'fresh', clear6: 'clear', detects6: 'detection', again6: 'again', dropping6: 'dropping', short6: 'short', fault6: 'fault', job6: 'job' },
          sfx: [['chime', 'job6']],
        },
        // b7
        {
          say: 'So Dana doesn\'t raise the power, and doesn\'t replace the access point. More power wouldn\'t help, because DFS has to leave whenever radar appears. The fix is a channel plan for that access point that avoids the DFS channels: thirty-six to forty-eight, and one hundred forty-nine to one hundred sixty-five, so there\'s no DFS channel to go back to. Fewer channels to choose from, nine instead of twenty-five, in exchange for stability.',
          cues: { power7: 'power', replace7: 'replace', help7: 'help', leave7: 'leave', fix7: 'fix', avoids7: 'avoids', fortyeight7: 'fortyeight', sixtyfive7: 'sixtyfive', back7: 'back', fewer7: 'fewer', nine7: 'nine', stability7: 'stability' },
        },
        // b8
        {
          say: 'One more thing you\'ll notice: an access point on a DFS channel takes about a minute to start sending after a reboot. That\'s the listening step, not a slow access point. That\'s decision three: what the law allows.',
          cues: { notice8: 'notice', minute8: 'minute', listening8: 'listening', decision8: 'decision' },
          sfx: [['tick', 'decision8']],
        },
        // b9 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: regulatory impacts usually mean eight oh two dot eleven h, which is DFS plus TPC. DFS listens for radar and leaves a channel when radar appears; TPC lowers power. In the U.S., the DFS channels are fifty-two to sixty-four and one hundred to one hundred forty-four.' },
      ],
    },
    {
      id: 'ssid',
      title: 'SSID, BSSID, and ESSID',
      short: 'SSID, BSSID, ESSID',
      page: 'ssid',
      visual: { kind: 'anim', name: 'ssid-names' },
      beats: [
        // b0
        {
          say: 'We\'re past the halfway point of today\'s class, and that was the hardest number work. Decision four: what the network is called. The SSID, the service set identifier, is the name people see, like Brightwater-Staff. It can be up to thirty-two characters, and an access point announces it several times a second in small broadcast frames called beacons. Beacons are the access point calling out; the probe requests from band steering are devices calling out.',
          cues: { halfway0: 'halfway', num0: 'number', dec13: 'four', identifier0: 'identifier', staff0: 'brightwaterstaff', thirtytwo0: 'thirtytwo', ann0: 'announces', sec0: 'second', beacons0: 'beacons', probe0: 'probe', dev0: 'devices' },
          sfx: [['whoosh', 'beacons0']],
        },
        // b1
        {
          say: 'Behind the name are two more identifiers. Start with the term service set: a group of wireless devices that talk as one network. One access point radio and the devices connected to it form a basic service set, a BSS. Its identifier is the BSSID: a forty-eight bit, MAC-style address, usually the radio\'s own MAC address.',
          cues: { identifiers1: 'identifiers', set1: 'set', group1: 'group', radio1: 'radio', basic1: 'basic', bssid1: 'bssid', fortyeight1: 'fortyeight' },
        },
        // b2
        {
          say: 'In Lab thirty-two, step one, you\'ll find it. Hover over ExamAP, and Port one, the radio, has its own MAC address, different from Port zero, the Ethernet port. That radio address is what a Wi-Fi survey tool, an app that lists the networks around you, shows as the BSSID.',
          cues: { lab2: 'lab', hover2: 'hover', radio2: 'radio', different2: 'different', addr2: 'address#2', survey2: 'survey', networks2: 'networks' },
        },
        // b3
        {
          say: 'Now add WaitingAP, with the same name, the same password and security, on channel six. Each radio keeps its own BSSID. Several access points sharing one name and security, joined by the wired network, form an extended service set, an ESS. Its shared name is the ESSID, which in everyday use is just the SSID.',
          cues: { waitingap3: 'waitingap', name3: 'name', security3: 'security', six3: 'six', own3: 'own', sharing3: 'sharing', wired3: 'wired', extended3: 'extended', essid3: 'essid', everyday3: 'everyday' },
        },
        // b4
        {
          say: 'That\'s one ESSID, two BSSIDs. To a laptop, it\'s one network with two doors. And that\'s what makes roaming possible: a device stays on the same ESSID while it moves from BSSID to BSSID.',
          cues: { bssids4: 'bssids', doors4: 'doors', roaming4: 'roaming', moves4: 'moves' },
        },
        // b5
        {
          say: 'In step three, VetLaptop pings Records over and over, and you switch ExamAP\'s radio off. A few replies time out, then the laptop moves to WaitingAP, and the replies start again. Its network name, its IP address and its gateway stay the same. Only the access point it uses changes: a new BSSID, and here a new channel, six. Notice, too, that you set up each access point by itself. That\'s called an autonomous access point: fine for two or three, painful for thirty. Next class shows the alternative.',
          cues: { three5: 'three', pings5: 'pings', off5: 'off', out5: 'out', moves5: 'moves', again5: 'again', same5: 'same', bssid5: 'bssid', six5: 'six', self5: 'itself', auto5: 'autonomous', thirty5: 'thirty', alt5: 'alternative' },
        },
        // b6
        {
          say: 'There\'s a third kind of service set: an independent BSS, or IBSS, where devices talk directly, with no access point at all. Its BSSID is a random one, made up by the first device. That\'s ad hoc mode, and it\'s coming up in a few minutes.',
          cues: { third6: 'third', independent6: 'independent', point6: 'point', random6: 'random', ad6: 'ad', minutes6: 'minutes' },
        },
      ],
    },
    {
      id: 'multi',
      title: 'One access point, several names',
      short: 'Several names',
      page: 'ssid',
      visual: { kind: 'anim', name: 'multi-ssid' },
      beats: [
        // b0
        {
          say: 'One access point can also broadcast several network names at once, for example Staff and Guest. Each SSID on each radio gets its own BSSID: the access point takes its base MAC address and changes the last digits.',
          cues: { several0: 'several', staff0: 'staff', guest0: 'guest', radio0: 'radio', base0: 'base', digits0: 'digits' },
        },
        // b1
        {
          say: 'So a dual-band access point with two SSIDs has four BSSIDs: Staff and Guest on two point four, and Staff and Guest on five. Two names times two radios.',
          cues: { four1: 'four', f24: 'four#2', five1: 'five', times1: 'times' },
        },
        // b2
        {
          say: 'On the wired side, each SSID can map to its own VLAN, so staff and guest traffic stay apart. You\'ll build exactly that next class. But don\'t overdo the names: every SSID sends its own beacons, so five SSIDs on one channel waste noticeable airtime.',
          cues: { wired2: 'wired', vlan2: 'vlan', apart2: 'apart', next2: 'next', beacons2: 'beacons', five2: 'five', airtime2: 'airtime' },
        },
      ],
    },
    {
      id: 'scan',
      title: 'Reading a scan',
      page: 'ssid',
      visual: { kind: 'anim', name: 'scan-read' },
      beats: [
        // b0
        {
          say: 'Now let\'s read a real Wi-Fi scan, the way a survey app shows it. Four rows, and we\'ll go one column at a time.',
          cues: { scan0: 'scan', four0: 'four', column0: 'column' },
        },
        // b1
        {
          say: 'Column one, the SSID. Brightwater-Staff on rows one, two and four, and Brightwater-Guest on row three. Two network names, and Brightwater-Staff appears three times.',
          cues: { one1: 'one', staff1: 'brightwaterstaff', guest1: 'brightwaterguest', names1: 'names', three1b: 'three#2' },
        },
        // b2 (spoken guess G2, answered in b3)
        {
          say: 'Here\'s my question: Brightwater-Staff shows up three times. How many access points is that?',
          cues: { question2: 'question', many2: 'many' },
          predict: { id: 'g2-aps', q: 'How many access points is that?', options: ['One', 'Two', 'Three'], answer: 1, reveal: 'Two: the first five pairs of the BSSIDs show two base addresses.' },
        },
        // b3
        {
          say: 'Two. The BSSID column shows it. Here\'s the trick: look at the first five pairs of characters in each address. Three rows start zero zero, one a, two b, three c, four d: on many access points, that\'s one access point\'s base address. The fourth row starts zero zero, one a, two b, five e, six f: a second access point. Going straight to the BSSIDs instead of counting names is the habit every survey needs.',
          cues: { two3: 'two', bssid3: 'bssid', trick3: 'trick', pairs3: 'pairs', three3: 'three', four3: 'four', most3: 'many', base3: 'base', fourth3: 'fourth', five3: 'five#2', second3: 'second', str3: 'straight', count3: 'counting', habit3: 'habit' },
          sfx: [['tick', 'four3']],
        },
        // b4
        {
          say: 'Now the channel column. The first access point has three BSSIDs. Staff on channel one, which is two point four. Staff on channel forty-four, a five gigahertz channel. And Guest on channel one again. Guest is only on two point four here, so it\'s three BSSIDs, not the four it would have with both names on both radios. Between them, only the last pair of characters changes.',
          cues: { channel4: 'channel', three4: 'three', four4: 'four', fortyfour4: 'fortyfour', again4: 'again', only4: 'only', three4b: 'three#2', both4: 'both', last4: 'last' },
        },
        // b5
        {
          say: 'And the second access point is on channel six, so the two access points\' two point four radios, on one and six, don\'t overlap. So Brightwater-Staff is one ESSID, spread across two access points and three BSSIDs.',
          cues: { sec5: 'second', six5: 'six', radios5: 'radios', overlap5: 'overlap', essid5: 'essid', bssids5: 'bssids' },
        },
        // b6
        {
          say: 'Now the mistake people make: hiding the SSID isn\'t security. An access point can leave its name out of its beacons, but devices still send the name when they connect, so anyone with a capture tool sees it.',
          cues: { mistake6: 'mistake', hiding6: 'hiding', sec6: 'security', bea6: 'beacons', connect6: 'connect', capture6: 'capture' },
        },
        // b7
        {
          say: 'Worse, a hidden network makes phones call out its name everywhere they go, in their probe requests, even far from the office, because the access point no longer announces it. Use real encryption and logins instead: that\'s next class. That\'s decision four: the network\'s name.',
          cues: { worse7: 'worse', everywhere7: 'everywhere', probe7: 'probe', office7: 'office', encryption7: 'encryption', decision7: 'decision' },
          sfx: [['tick', 'decision7']],
        },
        // b8 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: the SSID is the name. A BSSID identifies one access point radio serving one network name, with a MAC-style address. An ESSID is one name across many access points. Roaming keeps the ESSID and changes the BSSID. And hiding the SSID protects nothing.' },
      ],
    },
    {
      id: 'types',
      title: 'Infrastructure and ad hoc',
      short: 'Network types',
      page: 'network-types',
      visual: { kind: 'anim', name: 'net-types' },
      beats: [
        // b0
        {
          say: 'Decision five: how devices connect. The objective lists four ways to arrange wireless devices, and they differ in two things: who talks to whom, and how the wireless side reaches the wired network.',
          cues: { dec16: 'five', four0: 'four', things0: 'things', whom0: 'whom', wired0: 'wired' },
        },
        // b1
        {
          say: 'Infrastructure mode is normal Wi-Fi. Every device talks only to an access point, and the access point connects to the wired network. Even two laptops in the same room send their frames through the access point. One access point is a BSS, and several with one name are an ESS. Almost every office and home works this way.',
          cues: { infrastructure1: 'infrastructure', only1: 'only', wired1: 'wired', even1: 'even', room1: 'room', thr1: 'through', bss1: 'bss', ess1: 'ess', office1: 'office' },
        },
        // b2
        {
          say: 'Ad hoc means devices talk directly to each other, with no access point: that\'s the IBSS from earlier. It\'s quick to set up, say to move a file between two laptops in a field. But there\'s no central control, no wired connection unless one device shares its own, and the security options are weak.',
          cues: { ad2: 'ad', directly2: 'directly', ibss2: 'ibss', file2: 'file', field2: 'field', control2: 'control', shares2: 'shares', weak2: 'weak' },
        },
        // b3
        {
          say: 'Wi-Fi Direct, which printers and phone screen sharing use, also links devices without a separate access point, but one device quietly plays the access point role. On a business network, an unexpected ad hoc network is usually a sign of a misconfigured device.',
          cues: { direct3: 'direct', printers3: 'printers', separate3: 'separate', role3: 'role', business3: 'business', unexpected3: 'unexpected', misconfigured3: 'misconfigured' },
        },
      ],
    },
    {
      id: 'bridge',
      title: 'Point to point',
      page: 'network-types',
      visual: { kind: 'anim', name: 'net-bridge' },
      beats: [
        // b0
        {
          say: 'Point to point joins exactly two places with one wireless link, usually two buildings, when running cable or fiber isn\'t possible: a road, a river, or a rented building in between.',
          cues: { point0: 'point', two0: 'two', buildings0: 'buildings', cable0: 'cable', road0: 'road', river0: 'river', rented0: 'rented' },
        },
        // b1
        {
          say: 'Each end has a directional antenna aimed at the other: one that focuses its signal one way, more on those in a few minutes. The pair acts as a bridge: the two networks become one. With a clear line of sight, links of several kilometers are common.',
          cues: { directional1: 'directional', aimed1: 'aimed', focuses1: 'focuses', minutes1: 'minutes', bridge1: 'bridge', one1b: 'one#3', sight1: 'sight', kilometers1: 'kilometers' },
        },
        // b2
        {
          say: 'Brightwater\'s case: if it rents the office across the road, a point-to-point bridge with two directional antennas joins it to the clinic, without a cable. A variation is point to multipoint: one central antenna serving several remote sites.',
          cues: { rents2: 'rents', p2p2: 'pointtopoint', joins2: 'joins', cable2: 'cable', multipoint2: 'multipoint', sites2: 'sites' },
        },
      ],
    },
    {
      id: 'mesh',
      title: 'Mesh',
      page: 'network-types',
      visual: { kind: 'anim', name: 'net-mesh' },
      beats: [
        // b0
        {
          say: 'Mesh is the fourth. Instead of each access point needing a cable, mesh access points connect to each other over the air. Only one or a few, the root access points, are cabled to the network. The others relay traffic, hop by hop, toward a root.',
          cues: { mesh0: 'mesh', cable0: 'cable', air0: 'air', root0: 'root', relay0: 'relay', hop0: 'hop' },
        },
        // b1
        {
          say: 'If one mesh access point fails, the others find another path. That\'s the self-healing part of a wireless mesh. The cost: every wireless hop uses airtime again, so throughput falls with each hop, and latency rises.',
          cues: { fails1: 'fails', path1: 'path', selfhealing1: 'selfhealing', cost1: 'cost', airtime1: 'airtime', falls1: 'falls', rises1: 'rises' },
          sfx: [['buzz', 'fails1']],
        },
        // b2
        {
          say: 'Mesh suits places where cabling is hard: warehouses, outdoor areas, older buildings, and the mesh kits people buy for their homes.',
          cues: { hard2: 'hard', warehouses2: 'warehouses', outdoor2: 'outdoor', older2: 'older', homes2: 'homes' },
        },
        // b3
        {
          say: 'Here\'s Brightwater\'s. The vets want Wi-Fi in the outdoor kennel yard, so staff can update records from tablets. The annex already has fiber from chapter one point five\'s lab, but digging a trench for a cable to the yard isn\'t allowed. So two mesh access points on the yard\'s light poles relay to a root access point, cabled in the annex.',
          cues: { brightwaters3: 'brightwaters', yard3: 'yard', tablets3: 'tablets', fiber3: 'fiber', trench3: 'trench', allowed3: 'allowed', poles3: 'poles', root3: 'root', cabled3: 'cabled' },
        },
        // b4
        {
          say: 'Four types, then, and two questions tell them apart. Does everything go through an access point? Infrastructure, yes; ad hoc, no. Is the job linking two sites, or covering an area without cables? Point to point links two sites; mesh covers the area. That\'s decision five: how devices connect.',
          cues: { types4: 'types', questions4: 'questions', through4: 'through', yes4: 'yes', no4: 'no', sites4: 'sites', cov4: 'covering', links4: 'links', covers4: 'covers', decision4: 'decision' },
          sfx: [['tick', 'decision4']],
        },
        { pin: { type: 'exam' }, say: 'On the exam: devices talking directly with no access point is ad hoc. Linking two buildings is point to point, with directional antennas. Covering an area where cables can\'t go, with access points relaying to a cabled root, is mesh.' },
      ],
    },
    {
      id: 'antennas',
      title: 'Shaping the signal',
      page: 'antennas',
      visual: { kind: 'anim', name: 'ant-shape' },
      beats: [
        // b0
        {
          say: 'Decision six: where the signal goes. Here\'s the part people get wrong about antennas: an antenna doesn\'t create power. It shapes where the radio energy goes. Send more energy one way, and less goes everywhere else.',
          cues: { dec19: 'six', wrong0: 'wrong', create0: 'create', shapes0: 'shapes', one0: 'one', less0: 'less' },
        },
        // b1
        {
          say: 'The amount of focusing is the antenna\'s gain, measured in dBi. A decibel compares two strengths on a scale where adding numbers multiplies the power. Here\'s how I keep it straight: plus three decibels is about double, and plus ten is ten times. The i is for isotropic: an imaginary antenna that sends equally in every direction, which is what gain is compared with.',
          cues: { gain1: 'gain', dbi1: 'dbi', decibel1: 'decibel', multiplies1: 'multiplies', str1: 'straight', double1: 'double', ten1: 'ten', isotropic1: 'isotropic', eq1: 'equally', compared1: 'compared' },
        },
        // b2
        {
          say: 'Omnidirectional antennas send in every horizontal direction, in a doughnut shape around the antenna. The small sticks on a home router, and the built-in antennas of most ceiling access points, are omnidirectional. They suit an access point in the middle of the area it serves.',
          cues: { omnidirectional2: 'omnidirectional', horizontal2: 'horizontal', doughnut2: 'doughnut', sticks2: 'sticks', ceiling2: 'ceiling', middle2: 'middle' },
        },
        // b3
        {
          say: 'A higher-gain omni antenna flattens the doughnut. It reaches farther sideways, but covers less above and below, so the floor below, or the desk right under the access point, can end up weaker.',
          cues: { highergain3: 'highergain', flattens3: 'flattens', sideways3: 'sideways', below3: 'below', desk3: 'desk' },
        },
        // b4
        {
          say: 'Directional antennas focus the signal in one direction. A patch or panel antenna makes a wide fan, often sixty to ninety degrees across. A Yagi makes a narrower beam, often twenty to forty degrees. And a parabolic dish, or a grid, which is a dish made of open wire mesh, makes a very narrow, very strong beam, for links between buildings kilometers apart. Don\'t memorize the exact angles; remember the order: patch wide, Yagi narrower, dish narrowest.',
          cues: { directional4: 'directional', patch4: 'patch', ninety4: 'ninety', yagi4: 'yagi', forty4: 'forty', dish4: 'dish', mesh4: 'mesh', strong4: 'strong', kilometers4: 'kilometers', ord4: 'order' },
        },
        // b5
        {
          say: 'So how do you choose? Ask where the users are, relative to the access point. Users all around it: omnidirectional. Users in one direction, like a long hallway or one side of a warehouse, or one distant receiver, like another building: directional.',
          cues: { choose5: 'choose', users5: 'users', around5: 'around', hallway5: 'hallway', warehouse5: 'warehouse', building5: 'building', dir5: 'directional' },
        },
        // b6
        {
          say: 'Directional antennas also keep the signal out of places it shouldn\'t go, like the parking lot. That cuts interference and eavesdropping, though it never replaces encryption.',
          cues: { keep6: 'keep', parking6: 'parking', eavesdropping6: 'eavesdropping', encryption6: 'encryption' },
        },
      ],
    },
    {
      id: 'placements',
      title: 'Three placements',
      page: 'antennas',
      visual: { kind: 'anim', name: 'ant-place' },
      beats: [
        // b0
        {
          say: 'Three placements at Brightwater. The waiting room, with the access point on the ceiling in the middle: omnidirectional.',
          cues: { three0: 'three', waiting0: 'waiting', ceiling0: 'ceiling', omni0: 'omnidirectional' },
        },
        // b1 (spoken guess G3, answered in b2)
        {
          say: 'Now the kennel corridor: forty meters long, three meters wide, and the access point has to sit at one end. Which antenna would you pick?',
          cues: { corridor1: 'corridor', long1: 'long', wide1: 'wide', end1: 'end', pick1: 'pick' },
          predict: { id: 'g3-corridor', q: 'Which antenna would you pick?', options: ['Omnidirectional', 'A patch antenna pointed down the corridor', 'A dish'], answer: 1, reveal: 'A patch (or a Yagi), pointed down the corridor.' },
        },
        // b2
        {
          say: 'A patch antenna, pointed down the corridor. An omnidirectional one would send most of its energy into the walls behind and beside it. A Yagi would also work. The question that picks every antenna is the one you just asked: where are the users?',
          cues: { patch2: 'patch', omnidirectional2: 'omnidirectional', most2: 'most', yagi2: 'yagi', users2: 'users', ant2: 'antenna#2' },
        },
        // b3
        {
          say: 'And the rented office across the road: two parabolic or grid antennas, one on each building, aimed at each other, for the point-to-point bridge.',
          cues: { office3: 'office', parabolic3: 'parabolic', aimed3: 'aimed', bridge3: 'bridge' },
        },
        // b4
        {
          say: 'Two practical points. Polarization: the antennas at the two ends of a link must be oriented the same way, both vertical, say. Turn one sideways, and the signal drops sharply, even though both are aimed perfectly.',
          cues: { points4: 'points', polarization4: 'polarization', ends4: 'ends', same4: 'same', sideways4: 'sideways', sharply4: 'sharply', perfectly4: 'perfectly' },
        },
        // b5
        {
          say: 'And regulations: adding a high-gain antenna can push the radiated power past the legal limit, the one the regulatory domain sets. That\'s why certified antenna and power combinations matter. That\'s decision six: where the signal goes.',
          cues: { regulations5: 'regulations', highgain5: 'highgain', limit5: 'limit', domain5: 'domain', certified5: 'certified', decision5: 'decision' },
          sfx: [['tick', 'decision5']],
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: antennas shape energy, they don\'t add it, and gain is measured in dBi. Omnidirectional covers all around; patch, Yagi and dish focus one way. Point-to-point links use directional antennas with matching polarization.' },
      ],
    },
    {
      id: 'final',
      title: 'Today\'s six decisions',
      short: 'Six decisions',
      visual: { kind: 'anim', name: 'air-final' },
      beats: [
        // b0
        {
          say: 'Here are today\'s six decisions on one board, each with the clue that picks it on the exam. Band: range or walls, two point four; speed or crowding, five or six. Channels: on two point four, one, six, eleven, at twenty megahertz, and narrower channels on a busy five gigahertz floor. The rules: DFS near radar. The name: a BSSID per name per radio, and an ESSID across them. Connection: mesh to cover an area, point to point between buildings. Antennas: omni in the middle, directional for one way.',
          cues: { board0: 'board', band0: 'band', speed0: 'speed', channels0: 'channels', ch1f: 'one#2', ch6f: 'six#3', ch11f: 'eleven', narrower0: 'narrower', rules0: 'rules', radar0: 'radar', name0: 'name', bssid0: 'bssid', essid0: 'essid', connection0: 'connection', mesh0f: 'mesh', p2p0: 'point#3', antennas0: 'antennas', omni0: 'omni', dir0: 'directional', way0: 'way' },
        },
        // b1
        {
          say: 'Three pairs people mix up. Band steering picks a band on one access point; roaming moves between access points. Co-channel means taking turns; adjacent-channel means collisions, and it\'s worse. And a BSSID is one radio\'s network; an ESSID is one name across many.',
          cues: { pairs1: 'pairs', steering1: 'steering', roaming1: 'roaming', cochannel1: 'cochannel', worse1: 'worse', bssid1: 'bssid', many1: 'many' },
        },
        // b2
        {
          say: 'And the opening\'s log line, in one sentence: a DFS channel near an airport heard radar and moved, which is DFS working; it kept coming back because one hundred was its configured channel, and the fix is a non-DFS channel plan.',
          cues: { log2: 'log', radar2: 'radar', working2: 'working', configured2: 'configured', fix2: 'fix', plan2: 'plan' },
          sfx: [['chime', 'plan2']],
        },
      ],
    },
    {
      id: 'next',
      title: 'The map, done',
      short: 'The map',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'part-map',
        ...CHAPTER_2_3_MAP,
        current: 0,
        doneCues: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'],
        moveCue: 'move',
        // Part 2's items in its teaching order (= page order = the order spoken)
        nextItemCues: ['n1', 'n2', 'n3', 'n4'],
        brightenCues: { done0: 0, own1: 1 },
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map again. Today: sharing the air, the three bands, channels, the rules for the air, the names, the ways devices connect, and antennas. All done.',
          cues: { here: 'map', d1: 'air', d2: 'bands', d3: 'channels', d4: 'rules', d5: 'names', d6: 'connect', d7: 'antennas', done0: 'done' },
          sfx: [['pop', 'done0']],
        },
        // b1
        {
          say: 'Next class: locking Wi-Fi and running it. Encryption with WPA2 and WPA3, logins with a shared password, or each person\'s own login with eight oh two dot one X, guest networks, and controllers with lightweight access points.',
          cues: { move: 'next', n1: 'encryption', n2: 'logins', own1: 'own', n3: 'guest', n4: 'controllers' },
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
        rowCues: ['p', 'l32', 'next'],
        previewRows: true,
        sub: { d: 'About 1½ hours · 2 evenings', p: 'About 1½ hours · 2 evenings' },
        subCue: 'evenings0',
        // the pages row's text is pagesDesc alone (phone: "Evening 1 · about 55 min · p3: 1, 6, 11" = 39 characters, so
        // no part breaks across the wrap)
        pagesDesc: [['Evening 1 · about 55 min', 'fiftyfive0'], ['p3: 1, 6, 11', 'three0'], ['p5 the scan', 'scan0'], ['the p3 planner', 'planner0']],
        lineCues: { l32: { desc: 'd32', opens: 'o32' } },
        labDesc: { 'ch2-3-two-aps-one-network': 'Evening 2 · two APs, one name' },
        // the "Next class: video part 2" row's phone description (Part 2's map `short`)
        videoShort: { 2: 'Locking and running Wi-Fi' },
        // no `heights` (teach.js ignores them in homework mode: phone rows stay 80 each, ending at 350 above the panel)
        rowPulse: { net1: 'l32', file1: 'l32', tw1: 'l32', later1: 'l32', watch3: 'l32', s2: 'l32', apart3: 'l32', s4: 'l32', run4: 'next', tn4: 'l32', core4: 'next', there4: 'next' },
        // no footNote (teach.js draws none under a labPanel): the save is typed onto the Lab 32 row (2.2's shipped
        // pattern), and the next row gains Lab 33's start file on b4 «thirty-one»
        descAppend: {
          l32: { d: [['saves brightwater-2-3-waiting.pkt · not reused', 'saves1', 1]], p: [[' → …2-3-waiting.pkt', 'saves1', 1]] },
          next: { d: [[' · Lab 33 opens brightwater-2-2-core.pkt', 'core4']] },
        },
        phoneOpens: { l32: 'opens …2-1-backup.pkt' },
        // plan phone N19: the 80-unit next row's two phone lines (the second typed on «thirty-one»)
        rowDesc: { next: { p: ['Locking and running Wi-Fi', 'Lab 33 opens …2-2-core.pkt'] } },
        // Lab 32's own step numbers; the outline draws on b0 «slowly» with the items at 35% (previewItems), the title on
        // b2 «read»; note 2 carries the slot cue s4, so it sits in the right column and types on its own «paper»
        labPanel: {
          lab: 'ch2-3-two-aps-one-network',
          title: 'What you\'ll do in Lab 32',
          titleCue: 'read2',
          outlineCue: 'slowly0',
          previewItems: true,
          items: [['1 · ExamAP: SSID, channel, BSSID', 'read2b'], ['2 · WaitingAP: same name, ch 6', 'wa2'], ['3 · Roam: ExamAP radio off', 'roam2'], ['4 · Plan AnnexAP on paper', 'plan2'], ['5 · ExamAP5 on 5 GHz', 'g52']],
          notes: [['Step 1: ExamAP set to ch 1', 'n2'], ['Step 4: a plan, not a PT test', 'n4', 's4']],
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is about an hour and a half, so split it over two evenings. Evening one: read pages one to seven, about fifty-five minutes. Take page three\'s channel math and page five\'s scan slowly, and try the channel planner on page three.',
          cues: { class0: 'class', half0: 'half', evenings0: 'evenings', p: 'seven', fiftyfive0: 'fiftyfive', three0: 'threes', scan0: 'scan', slowly0: 'slowly', planner0: 'planner' },
        },
        // b1
        {
          say: 'Evening two is Lab thirty-two, Two Access Points, One Network, about forty minutes. It opens the file you saved at the end of Lab twenty-seven, brightwater two dash one dash backup. It saves as brightwater two dash three dash waiting, and no later lab opens that one.',
          cues: { l32: 'thirtytwo', net1: 'network', d32: 'forty', file1: 'file', tw1: 'twentyseven', o32: 'backup', saves1: 'saves', later1: 'later' },
        },
        // b2
        {
          say: 'You\'ll read ExamAP\'s name, channel and BSSID, add WaitingAP with the same name on channel six, watch VetLaptop roam when ExamAP goes quiet, plan the annex\'s channel on paper, and add a five gigahertz access point that the laptop can\'t see.',
          cues: { read2: 'read', read2b: 'bssid', wa2: 'waitingap', roam2: 'roam', plan2: 'paper', g52: 'five' },
        },
        // b3
        {
          say: 'Two things to watch. Step one has you set ExamAP to channel one, so everyone\'s plan matches. And Packet Tracer doesn\'t model radio interference, so step four is a plan on paper, on purpose.',
          cues: { watch3: 'watch', s2: 'one', n2: 'channel', apart3: 'matches', s4: 'interference', n4: 'paper' },
        },
        // b4
        {
          say: 'Next class: locking Wi-Fi and running it. Lab thirty-three won\'t open Lab thirty-two\'s file: it goes back to headquarters\' core switch from Lab thirty-one. I\'ll see you there.',
          cues: { next: 'next', run4: 'running', tn4: 'thirtytwos', core4: 'thirtyone', there4: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_2_3
