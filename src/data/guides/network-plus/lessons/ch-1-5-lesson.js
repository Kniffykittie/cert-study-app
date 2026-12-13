// Narrated video lesson for chapter 1.5 (transmission media and transceivers). ONE video (one class, not parts). An
// ORIGINAL script written for listening, in the teacher voice, following the version 2 template documented at the top of
// ch-1-1-lesson.js.
//
// SOURCE OF TRUTH: the approved video plan, docs/video-plans/network-plus-1-5.md (APPROVED v3, 2026-12-12). Every `say`
// is copied from the plan's SAY lines word for word (exam pins included), and every cue from its SHOW / Phone / layout
// lines («word» → key = the word lower-cased without punctuation, «word#2» = its second occurrence in the beat,
// «word→key» = an explicit key; normWord drops "+", so "SFP+" is the cue word "sfp"). Change the plan first, then this
// file; the `// bN` comment above each beat is the plan's beat label. `visual` holds the on-screen text and the per-scene
// data the plan specifies (table rows, whiteboard cards, lab strips, class-plan options…), so the scene builders read it
// from here; geometry stays in the components unless the plan makes it a per-scene parameter. Tuples are
// [text, cueKey] (the text appears on that cue) unless a comment says otherwise.
// New animation components (plan "Shared drawings" + "New components"): src/components/guide/lessonAnims/np-1-5.js
// (Whiteboard, FiveQs, LinkPath, PairRun, CableEnd, FiberRun, Hallway, FiberArc, Plug, Optic + SwitchFace, AnnexMap,
// Section, OrbitView, LabStrip two-line use, RowTable, Swatch), np-1-5a.js (open … budget), np-1-5b.js (coax …
// connectors), np-1-5c.js (optics … plenum) and np-1-5d.js (wifi-bands … final); the plan's "Component changes" section
// lists the Glyph, KIT, LabStrip, class-plan and AnnexMap changes.
//
// Story: Monday morning, exam room 4: an X-ray crawls onto a PC with a gigabit card on a gigabit switch port, and the
// port came up at 100 Mbps. The ticket goes on Dana's whiteboard beside three projects: the kennel annex 250 m across
// the parking lot, a backup internet line (the main line was cut last month), and faster exam-room Wi-Fi. One question
// under all four (what does the signal travel on?) and Dana's five questions (how far, how fast, what's nearby, does it
// move, what does it cost). Each card is solved where its idea is taught: exam room 4 in categories b6 (Cat 5 + a broken
// pair → Cat 6, 1 Gbps), the annex across annex / connectors / optics / plenum (single-mode OS2, LC, 10GBASE-LR SFP+,
// OFNP / CMP, every spec item ON the AnnexMap), the backup line in coax (cable internet: RG-6, F-type, cable modem) and
// sky (cellular as the other option), the Wi-Fi in wifi-std b6 (Wi-Fi 6 APs on Cat 6a). Payoff in final: all four
// cards ticked and the five questions lit. Three spoken guesses, each answered aloud in the next beat (pauses stay off,
// so no `predict` objects): annex b1 → b2 (G1), optics b6 → b7 (G2), sky b4 → b5–b6 (G3).
//
// Scenes (22, 120 beats, 6,203 words after panel round 1, one part): open (media-open) · title (title-icons) · map (part-map, single part)
// · plan (class-plan intro) · twist (pair-twist) · categories (cat-ladder, exam pin) · plugs (rj-plugs) · names
// (name-decode) · budget (link-budget) · coax (coax-line) · fiber-light (fiber-core) · fiber-modes (fiber-modes, exam
// pin) · annex (annex-fiber) · connectors (fiber-plugs, exam pin) · optics (optic-slots, exam pin) · dac (dac-rack)
// · plenum (plenum-air, exam pin) · wifi-bands (wifi-bands) · wifi-std (wifi-table, exam pin) · sky (sky-links, exam
// pin) · final (media-final) · homework (class-plan homework). Labs 14–16 (network-plus-guide.js) are named in the class
// plan and homework rows, and pointed at in class with the shared two-line LabStrip (no lab pins). Sound effects: only
// the plan's four chimes (categories `fixed`, connectors `comes`, plenum `legal`, final `done`). Not recorded yet: no
// audio module and no marks file (lessons.js registers the bare lesson as a draft).

export const CHAPTER_1_5_MAP = {
  chapter: 'Chapter 1.5 · Transmission media',
  parts: [
    {
      title: 'Cables, fiber, and radio',
      // replaced with the recorded length after recording (the part-map shows it on the map scene's «full» cue)
      minutes: 37,
      items: ['Twisted pair and categories', 'RJ45 and RJ11', 'Reading 802.3 names', 'Coax: F-type and BNC', 'Single-mode vs multimode', 'Fiber connectors', 'Transceivers: SFP and QSFP', 'DAC and twinax', 'Plenum cable', 'Wi-Fi standards', 'Cellular and satellite'],
    },
  ],
}

// Lab ids (network-plus-guide.js) and their intro class-plan descriptions (≤ 30 characters, plan "Class plan rows");
// the homework has its own labDesc with each lab's day
export const LAB_DESC_1_5 = {
  'ch1-5-across-the-parking-lot': 'Fiber to the annex',
  'ch1-5-the-backup-line': 'The coax backup line',
  'ch1-5-reading-the-nameplates': 'Speeds, standards, Wi-Fi',
}

// Dana's whiteboard (plan "Shared drawings · Whiteboard"): four story cards. `fault` = the sub is a live fault (red)
// until the card is ticked; `dock` = the full-size one-line chip text while a scene works on the card (`dockFault` = the
// part of it drawn in red); `answer` = the final scene's two answer lines (phone ≤ 19 characters per line).
const BOARD_CARDS = [
  { id: 'exam4', title: 'Exam room 4', sub: 'only 100 Mbps', fault: true, dock: 'Exam room 4 · 100 Mbps', dockFault: '100 Mbps', dockDone: 'Exam room 4 · 1 Gbps ✓', answer: ['Cat 5 + broken pair', '→ Cat 6'] },
  { id: 'annex', title: 'Kennel annex', sub: '250 m away', dock: 'Kennel annex · 250 m', answer: ['single-mode · LC', 'LR · plenum'] },
  { id: 'backup', title: 'Backup internet', sub: 'main line was cut', fault: true, dock: 'Backup internet · main line cut', dockDone: 'Backup internet ✓', dockAlt: 'Backup internet ✓ · or: cellular ✓', answer: ['RG-6 · F-type', '→ cable modem'] },
  { id: 'wifi', title: 'Exam-room Wi-Fi', sub: 'make it faster', dock: 'Exam-room Wi-Fi · make it faster', answer: ['Wi-Fi 6 · Cat 6a'] },
]
// zoomTab: final b1's title tab while the camera is inside card 2 (panel round 2)
const BOARD = { tab: 'Dana\'s whiteboard', zoomTab: 'Dana\'s whiteboard · Kennel annex', cards: BOARD_CARDS }

// Dana's five questions (plan "FiveQs"): icon kinds for the component's small glyphs + the question text
const FIVE_QS = {
  rows: [
    { icon: 'ruler', text: 'How far?' },
    { icon: 'gauge', text: 'How fast?' },
    { icon: 'bolt-flame', text: 'What\'s nearby?' },
    { icon: 'tablet', text: 'Does it move?' },
    { icon: 'coin-wrench', text: 'What does it cost?' },
  ],
  compact: '5 questions',
  fold: '5 questions ✓',
}

// The AnnexMap's fixed label texts (plan "AnnexMap"): every spec item lands ON the map in its own lane. Desktop / phone
// forms where they differ (phone labels ≤ 17 characters at 19 units).
const ANNEX_LABELS = {
  clinic: 'clinic',
  annex: 'kennel annex',
  lot: 'parking lot',
  closetSwitch: 'closet switch',
  annexSwitch: 'annex switch',
  desk: 'office desk',
  ruler: '250 m',
  rulerTick: '100 m',
  // the cable lane's ONE evolving label (desktop); the phone uses two fixed lines (y 404 / 432)
  cable: ['conduit', 'single-mode fiber (conduit)', 'single-mode fiber · OS2', 'single-mode fiber · OS2 · OFNP'],
  cablePhone: { conduit: 'conduit', l1: 'single-mode fiber', l2: ['OS2', 'OS2 · OFNP'] },
  optic: { d: '10GBASE-LR SFP+', p: 'LR SFP+' },
  panel: { d: 'LC', p: 'LC panel' },
  ceiling: 'CMP · OFNP',
  deskRun: 'Cat 6 · CMP',
}

// LinkPath segment labels (plan "LinkPath": lane A = switch, patch panel, wall jack, PC; lane B = the cords and the wall)
const LINK_LABELS = { switch: 'switch', cord: 'patch cord', panel: 'patch panel', wall: 'wall cable', jack: 'wall jack', pc: 'PC' }

// Real-world colours (plan Conventions: the ONE exception to CSS variables). Fixed fills that don't follow the theme;
// every swatch prints its colour name and gets a 2-unit --text-primary outline (Swatch in np-1-5.js may own these).
const SWATCH = { yellow: '#facc15', orange: '#f97316', aqua: '#22d3ee', lime: '#a3e635', blue: '#2563eb', green: '#16a34a' }

const LESSON_1_5 = {
  id: 'np-1-5',
  version: 2,
  title: 'Copper, Glass, and Radio: What Every Packet Travels On',
  blurb: 'Twisted pair and its categories, RJ45 and RJ11, reading 802.3 names, the 100-meter budget and autonegotiation, coax with F-type and BNC, single-mode and multimode fiber, SC, LC, ST and MPO, SFP and QSFP optics, DAC and twinax, plenum cable, the Wi-Fi bands and 802.11 standards, and cellular and satellite links, as Dana works through her whiteboard.',
  minutes: 37,
  readyCheck: [
    {
      q: 'A 10 Gbps access point must be cabled 85 meters from its switch over twisted pair. Which category is the minimum?',
      options: {
        A: 'Cat 5e',
        B: 'Cat 6',
        C: 'Cat 6a',
        D: 'Cat 8',
      },
      answer: 'C',
      explain: {
        A: 'Cat 5e is the minimum for a gigabit, not ten.',
        B: 'Cat 6 carries ten gigabits only to fifty-five meters, and this run is eighty-five.',
        C: 'Right. Cat 6a carries ten gigabits the full hundred meters, so eighty-five is fine.',
        D: 'Cat 8 only reaches thirty meters. It\'s for short links inside a data center.',
      },
      rewatch: 'categories',
    },
    {
      q: 'A switch module is labeled 10GBASE-SR. Which fiber does it need?',
      options: {
        A: 'Single-mode',
        B: 'Multimode',
        C: 'Either kind works',
        D: 'Twinax copper',
      },
      answer: 'B',
      explain: {
        A: 'Single-mode is for L and E optics: long reach and extended reach.',
        B: 'Right. S means short reach, and short-reach optics run on multimode at eight fifty nanometers.',
        C: 'The fiber and the optics must match. The wrong kind either won\'t link or won\'t be reliable.',
        D: 'Twinax is the copper inside a DAC. The letter for that is C, not S.',
      },
      rewatch: 'fiber-modes',
    },
    {
      q: 'A new duplex fiber link stays dark, although the optics and the cable match and every connector is clean. What do you try next?',
      options: {
        A: 'Replace both optics',
        B: 'Swap the two fibers of the pair at one end',
        C: 'Change the fiber to multimode',
        D: 'Hard-set both ports to full duplex',
      },
      answer: 'B',
      explain: {
        A: 'The optics already match. Nothing says they\'re broken.',
        B: 'Right. That\'s polarity: transmit must arrive at receive. A reversed pair stays dark with no error at all.',
        C: 'The fiber and the optics already match. Changing the fiber would break that.',
        D: 'Duplex settings belong to copper autonegotiation, and a dark link has no light reaching the receiver at all.',
      },
      rewatch: 'connectors',
    },
    {
      q: 'A cable will run above a drop ceiling that carries return air. What rating must it have?',
      options: {
        A: 'CM, general purpose',
        B: 'CMR, riser',
        C: 'CMP, plenum',
        D: 'Any rating, if the cable is shielded',
      },
      answer: 'C',
      explain: {
        A: 'CM is only for inside walls and ordinary spaces. Its PVC jacket makes thick, toxic smoke when it burns.',
        B: 'Riser cable is for vertical shafts between floors, and never in a plenum.',
        C: 'Right. That space is a plenum, so the fire code requires plenum-rated cable: CMP.',
        D: 'Shielding is about electrical noise. The fire rating is printed on the jacket, and only CMP is allowed here.',
      },
      rewatch: 'plenum',
    },
    {
      q: 'A laptop supports only 802.11g, and the new network broadcasts only on 5 GHz. What happens?',
      options: {
        A: 'It connects at 802.11g speeds',
        B: 'It connects, but only with a 20 MHz channel',
        C: 'It can\'t see the network at all',
        D: 'It connects on channel 1, 6 or 11',
      },
      answer: 'C',
      explain: {
        A: 'Backward compatibility only works on a band both sides use. 802.11g never uses five gigahertz.',
        B: 'Channel width doesn\'t matter here. The laptop\'s radio never listens on five gigahertz.',
        C: 'Right. 802.11g is two point four only, so a network broadcast only on five is invisible to it.',
        D: 'Channels 1, 6 and 11 are on two point four, and this network isn\'t broadcasting there.',
      },
      rewatch: 'wifi-std',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'Exam room four',
      short: 'Exam room four',
      noIntro: true,
      page: 'choosing-media',
      visual: {
        kind: 'anim',
        name: 'media-open',
        roomTag: 'Exam room 4',
        clock: 'Mon 8:40',
        // the X-ray viewer's bar creeps continuously from «x-ray» to the end of b1 (it IS the symptom): % at each cue,
        // then 12% by the end of b1
        xray: { steps: [['0%', 'xray'], ['3%', 'waits'], ['5%', 'waits2'], ['9%', 'twenty']], end: '12%', slow: 'slow' },
        badges: { pc: '1 Gbps', switch: '1 Gbps' },
        cli: { title: 'Port to exam room 4', guess: '1 Gbps?', value: '100 Mbps', tenth: '= 1/10' },
        gapPill: '?',
        board: BOARD,
        bookings: 'bookings: 0',
        // b3: the medium question (MediaIcon copper / fiber / radio, `mono`), then the FiveQs heading
        heading: 'What does the signal travel on?',
        headingLines: ['What does the', 'signal travel on?'],
        media: [['copper', 'copper'], ['fiber', 'glass'], ['radio', 'radio']],
        mediumLine: '= the transmission medium',
        heading5: 'The medium: five questions',
        fiveQs: FIVE_QS,
        // b4 notes: row 1 'attenuation' then a second line 'twisted pair: 100 m' (phone: one line 'attenuation · 100 m');
        // row 3 'noise' then 'noise · fire code' (phone 'noise · fire')
        notes: {
          // (panel round 1: the second line types "twisted pair:" on «twisted→tp» and gets "100 m" on «hundred»)
          far: [['attenuation', 'attenuation'], ['twisted pair:', 'tp'], ['twisted pair: 100 m', 'm100']],
          farPhone: [['attenuation', 'attenuation'], ['attenuation · TP', 'tp'], ['attenuation · TP 100 m', 'm100']],
          nearby: [['noise', 'noise'], ['noise · fire code', 'fire']],
          nearbyPhone: [['noise', 'noise'], ['noise · fire', 'fire']],
        },
        badgeTag: 'scenario questions',
      },
      beats: [
        // b0
        {
          say: 'Monday morning at Brightwater. In exam room four, a vet opens a patient\'s X-ray, and waits. And waits. The PC has a gigabit network card. The switch port is gigabit too. So why does the image crawl in like it\'s twenty years ago?',
          cues: { monday: 'monday', four: 'four', xray: 'x-ray', waits: 'waits', waits2: 'waits#2', card: 'card', too: 'too', crawl: 'crawl', twenty: 'twenty' },
        },
        // b1
        {
          say: 'Dana checks the switch. The port that leads to exam room four didn\'t connect at a gigabit. It came up at a hundred megabits, a tenth of what both ends can do. So something between them can\'t keep up. Hold on to that; we\'ll find it early in today\'s class.',
          cues: { checks: 'checks', leads: 'leads', gigabit: 'gigabit', hundred: 'hundred', tenth: 'tenth', between: 'between', hold: 'hold', early: 'early' },
        },
        // b2
        {
          say: 'That ticket goes on Dana\'s whiteboard, next to three projects Brightwater has this month. A new kennel annex, two hundred fifty meters across the parking lot, needs a network link. The clinic needs a backup internet line, because last month the main line was cut, and bookings stopped for a whole day. And the vets want faster Wi-Fi in the exam rooms.',
          cues: { whiteboard: 'whiteboard', annex: 'annex', fifty: 'fifty', parking: 'parking', backup: 'backup', cut: 'cut', bookings: 'bookings', wifi: 'wi-fi' },
        },
        // b3
        {
          say: 'Four jobs, and one question underneath all of them: what does the signal travel on? Copper, glass, or radio. That\'s called the transmission medium. And Dana picks it the same way every time, with five questions.',
          cues: { jobs: 'four', underneath: 'underneath', copper: 'copper', glass: 'glass', radio: 'radio', medium: 'medium', five: 'five' },
        },
        // b4
        {
          say: 'How far? Every medium fades with distance, which is called attenuation, and twisted pair, the ordinary cable at every desk, stops at a hundred meters. How fast? What\'s nearby, like electrical noise, or a fire code? Does it move? A tablet that walks between rooms needs radio. And what does it cost, for the cable, the parts at each end, and the labor?',
          cues: { far: 'far', attenuation: 'attenuation', m100: 'hundred', fast: 'fast', nearby: 'nearby', noise: 'noise', fire: 'fire', move: 'move', walks: 'walks', cost: 'cost', parts: 'parts', labor: 'labor', tp: 'twisted' },
        },
        // b5
        {
          say: 'Keep those five in your pocket: almost every scenario question on this chapter is one of them in disguise.',
          cues: { pocket: 'pocket', scenario: 'scenario', disguise: 'disguise' },
        },
      ],
    },
    {
      id: 'title',
      title: 'Copper, Glass, and Radio',
      noIntro: true,
      visual: { kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 1.5', title: 'Copper, Glass, and Radio', sub: 'Transmission media and transceivers: what every packet travels on.', icons: ['twist', 'coax', 'fiber', 'optic', 'wifi', 'dish'] },
      beats: [
        // b0
        {
          say: 'This is chapter one point five: transmission media and transceivers.',
          cues: { almost: 'transmission' },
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
        ...CHAPTER_1_5_MAP,
        current: 0,
        previewCue: 'preview',
        minutesCue: 'mins',
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7', 'i8', 'i9', 'i10', 'i11'],
        // b0's aside (teacher N5: no tick beside "not all"): three texts, one after another, all out on b1's «copper→out».
        // part-map's `aside` holds one text, so they are three `tags` entries with `out` cues (plan, phone C4)
        tags: [
          { text: 'normal: nobody keeps it all', cue: 'viewing', out: 'memorize', at: [920, 72], anchor: 'end', pAt: [270, 592], pAnchor: 'middle', c: 'var(--text-primary)' },
          { text: '★ what to memorize', cue: 'memorize', out: 'trick', at: [920, 72], anchor: 'end', pAt: [270, 592], pAnchor: 'middle', c: 'var(--text-primary)' },
          { text: '★ what to memorize + tricks', cue: 'trick', out: 'out', at: [920, 72], anchor: 'end', pAt: [270, 592], pAnchor: 'middle', c: 'var(--text-primary)' },
        ],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map for today: one class, and a full one, because this chapter is a shopping guide. It\'s packed with names and numbers. Nobody keeps them all after one viewing, so I\'ll tell you which ones to memorize, and give you a trick for the hardest.',
          cues: { here: 'map', mins: 'full', preview: 'packed', viewing: 'viewing', memorize: 'memorize', trick: 'trick' },
        },
        // b1
        {
          say: 'We start with copper: why the wires twist, the categories, and the plugs. Then the names of the Ethernet standards, and coax. Then glass: single-mode and multimode fiber, and its connectors. Then the modules that plug into switches, the short copper cables inside a rack, and the fire rating on cable. And last, the air: Wi-Fi, cellular, and satellite.',
          cues: { out: 'copper', i1: 'twist', i2: 'plugs', i3: 'ethernet', i4: 'coax', i5: 'multimode', i6: 'connectors', i7: 'modules', i8: 'rack', i9: 'fire', i10: 'wi-fi', i11: 'satellite' },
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
        rowCues: ['today', 'p', 'l14', 'l15', 'l16', 'quiz'],
        labSlots: { cue: 'three', numCue: 'order', chainCue: 'saved' },
        labDesc: LAB_DESC_1_5,
        // component change 8: the quiz row's sub ("80% finishes the chapter") waits for «eighty» instead of drawing with
        // the row on «quiz»
        subCues: { quiz: 'eighty' },
      },
      beats: [
        // b0
        {
          say: 'And here\'s how it works. This video is today\'s class. Afterwards, your homework is the chapter\'s twelve pages.',
          cues: { today: 'video', p: 'twelve' },
        },
        // b1
        {
          say: 'Then three labs in Packet Tracer, in order, each one opening the file the last one saved. Lab fourteen, Across the Parking Lot, runs fiber to the annex. Lab fifteen, The Backup Line, connects the cable modem. Lab sixteen, Reading the Nameplates, surveys every link\'s speed. Then the chapter quiz, where eighty percent finishes the chapter.',
          cues: { three: 'three', order: 'order', saved: 'saved', l14: 'fourteen', l15: 'fifteen', l16: 'sixteen', quiz: 'quiz', eighty: 'eighty' },
        },
      ],
    },
    {
      id: 'twist',
      title: 'Why the wires twist',
      short: 'Why wires twist',
      page: 'twisted-pair',
      visual: {
        kind: 'anim',
        name: 'pair-twist',
        jacketTag: 'Twisted pair',
        // b0: the three device icons that plug into the jacket's left end, each on its word
        devices: [['pc', 'desk'], ['phone', 'phone'], ['ap', 'access']],
        // PairRun's scope panel (b1): heading types on «receiver→rxhead»; lane labels with their line samples
        scope: { head: 'Receiver', lanes: [{ text: 'Wire 1', line: 'solid' }, { text: 'Wire 2', line: 'dashed' }, { text: 'Difference', line: 'double' }] },
        emi: 'EMI',
        noiseLeft: 'noise left',
        tighter: 'tighter twists → faster',
        // b4: the CableEnd's labels (desktop leader labels to the right; phone stacked under the ring, y 426 / 454 / 482 / 510)
        utp: 'UTP: unshielded',
        stp: 'shielded',
        foil: 'foil',
        braid: 'braid',
        fiberTag: { d: ['fiber:', 'ignores it'], p: 'fiber: ignores it' },
        // b5: the names line, then the amber "≠" tag (desktop one line; phone two lines)
        stpName: 'STP = shielded twisted pair',
        ftpName: '· FTP (foil)',
        notTag: { parts: [['≠', 'nothing'], [' file transfer', 'transfer'], [' · ≠ Spanning Tree', 'spanning'], [' (chapter 2)', 'chapter']], p: ['≠ file transfer', '≠ Spanning Tree (chapter 2)'] },
        stpPhone: 'STP · FTP',
        // b6
        panel: 'patch panel',
        closet: 'closet: where wall cables end',
        noGround: 'no ground: collects noise',
      },
      beats: [
        // b0
        {
          say: 'Let\'s start with the cable you\'ll touch most: twisted pair. Almost every desk, phone and access point connects with it. Cut one open, and inside you\'ll find four pairs of thin copper wires, and each pair is twisted around itself.',
          cues: { twisted: 'twisted', desk: 'desk', phone: 'phone', access: 'access', cut: 'cut', four: 'four', copper: 'copper', itself: 'itself' },
        },
        // b1
        {
          say: 'Why twist them? Let me show you the trick, because it comes back later today. Each pair carries one signal as a difference between its two wires: one goes up while the other goes down. The receiver only cares about that difference.',
          cues: { trick: 'trick', signal: 'signal', difference: 'difference', up: 'up', down: 'down', rxhead: 'receiver', cares: 'cares' },
        },
        // b2
        {
          say: 'Now a motor starts up next to the cable, and its electrical noise, called EMI, hits the pair. Because the wires are twisted, they keep trading places, so the noise hits both of them almost equally. Both wires jump by the same amount, and when the receiver takes the difference, the noise cancels out.',
          cues: { motor: 'motor', emi: 'emi', trading: 'trading', equally: 'equally', jump: 'jump', rx: 'receiver', cancels: 'cancels' },
        },
        // b3
        {
          say: 'Untwist them, and one wire sits closer to the motor than the other, so the noise doesn\'t cancel. That\'s why tighter, more precise twists let a cable carry faster data.',
          cues: { untwist: 'untwist', closer: 'closer', cancel: 'cancel', tighter: 'tighter', faster: 'faster' },
        },
        // b4
        {
          say: 'Most twisted pair is UTP: unshielded twisted pair, where the twisting is its only protection. Shielded cable adds a layer of foil or braided metal around the pairs, for places full of electrical noise, like beside an X-ray machine\'s power supply; fiber, coming later, ignores that noise completely.',
          cues: { utp: 'utp', only: 'only', shielded: 'shielded', foil: 'foil', braided: 'braided', electrical: 'electrical', xray: 'x-ray', fib: 'fiber' },
        },
        // b5
        {
          say: 'You\'ll see it written STP, shielded twisted pair, or FTP for foil, and those letters have nothing to do with file transfer, or with Spanning Tree, a switch feature you\'ll meet in chapter two.',
          cues: { stp: 'stp', ftp: 'ftp', nothing: 'nothing', transfer: 'transfer', spanning: 'spanning', chapter: 'chapter' },
        },
        // b6
        {
          say: 'One catch: the shield must be connected to ground, normally at the patch panel, the strip in the network closet where the wall cables end. A shield that isn\'t continuous end to end, and bonded to ground, the electrical path that drains the noise away, can collect noise instead of blocking it.',
          cues: { catch: 'catch', ground: 'ground', panel: 'panel', closet: 'closet', grounded: 'continuous', collect: 'collect', blocking: 'blocking', bonded: 'bonded', drains: 'drains' },
        },
      ],
    },
    {
      id: 'categories',
      title: 'Categories set the speed',
      short: 'Categories',
      page: 'twisted-pair',
      visual: {
        kind: 'anim',
        name: 'cat-ladder',
        // RowTable: four headers (phone header one line); rows in the order they're named, Cat 5 at the top; Cat 7 slides
        // in between 6a and 8 in b4. Per-cell cues; a cell with no cue appears with its row. `dist` cells of Cat 5, 5e and
        // 6 fill on b4's «hundred→h100» (the rule is spoken there). `subs` type onto the row's sub-line on their cues.
        headers: ['Category', 'Tested to', 'Speed', 'Distance'],
        headerPhone: 'Cat · MHz · Speed · Reach',
        catTag: 'Cat = category',
        rows: [
          { id: 'cat5', cat: 'Cat 5', cue: 'r5', mhz: ['100 MHz', 'hundred'], speed: ['100 Mbps', 'megabits'], dist: ['100 m', 'h100'], subs: [['exam rule', 'megabits']], phone: ['Cat 5 · 100 Mbps', '100 MHz · exam rule'] },
          { id: 'cat5e', cat: 'Cat 5e', cue: 'r5e', mhz: ['100 MHz', 'r5e'], speed: ['1 Gbps', 'gigabit'], dist: ['100 m', 'h100'], subs: [['e = enhanced', 'enhanced'], [' · stricter limits', 'stricter'], [', 4 pairs', 'all4']], star: ['★ minimum for any new gigabit run', 'minimum'], phone: ['Cat 5e ★ · 1 Gbps', '100 MHz · e = enhanced'] },
          { id: 'cat6', cat: 'Cat 6', cue: 'r6', mhz: ['250 MHz', 'fifty'], speed: ['1 Gbps', 'also'], dist: ['100 m', 'h100'], subs: [['10 Gbps only to 55 m', 'ten']], subTone: 'warn', ring: ['55 m', 'fiftyfive'], tag: ['mix-up', 'mix'], phone: ['Cat 6 · 1 Gbps', '250 MHz · 10 Gbps only to 55 m'] },
          // the ghost "100 m" cell appears in this (still empty) row on «full», then becomes its distance on «6a→r6a»
          { id: 'cat6a', cat: 'Cat 6a', cue: 'r6a', ghost: ['100 m', 'full'], mhz: ['500 MHz', 'five'], speed: ['10 Gbps', 'r6a'], dist: ['100 m', 'r6a'], subs: [['a = augmented', 'augmented']], ap: ['AP at 85 m', 'eightyfive'], hi: 'min10', star: ['☆ 10 Gbps at 100 m: Cat 6a minimum', 'star6a'], phone: ['Cat 6a · 10 Gbps', '500 MHz · a = augmented · AP 85 m'] },
          // reading-only row (--text-secondary), slides in between 6a and 8 on «7»
          { id: 'cat7', cat: 'Cat 7', cue: '7', secondary: true, speed: ['10 Gbps', '7'], dist: ['100 m', '7'], subs: [['shielded', 'shielded'], [' · rare in the U.S.', 'installed'], [' · page 2', 'reading']], phone: ['Cat 7 · 10 Gbps · 100 m', 'shielded · rare in the U.S. · page 2'] },
          { id: 'cat8', cat: 'Cat 8', cue: 'r8', mhz: ['2,000 MHz', 'r8'], speed: ['25 / 40 Gbps', 'forty'], dist: ['30 m', 'thirty'], subs: [['data centers', 'data']], ring: ['30 m', 't30'], phone: ['Cat 8 · 25 / 40 Gbps', '2,000 MHz · data centers'] },
        ],
        // b0's sine sample (fades on b1's first cue)
        wave: { tags: [['changes per second = hertz (Hz)', 'hertz'], ['1 MHz = 1,000,000 / s', 'million']], bits: '1 0 1 1 0 …' },
        // phone note lane (y 600): one at a time, each replaces the last
        // phone (panel round 2): the stricter-limits line sits right under the Cat 5e row (until Cat 6 arrives); the two
        // marks keep their own legend lines in the footer under the table (★ = new-gigabit minimum, ☆ = Cat 6a)
        phoneStricter: ['stricter limits: all 4 pairs at once', 'stricter'],
        phoneNotes: [['★ minimum for any new gigabit run', 'minimum'], ['☆ 10 Gbps at 100 m: Cat 6a minimum', 'star6a']],
        // b5–b6: the LinkPath (desktop y 340; phone vertical, then a scaled column at x 90 in b6)
        link: LINK_LABELS,
        board: BOARD,
        dockCard: 'exam4',
        payoff: {
          pc: 'Exam room 4',
          speed: '100 Mbps',
          speedFixed: '1 Gbps ✓',
          wallTag: 'Cat 5',
          wallTagNew: 'Cat 6',
          age: 'cabled ~20 years ago',
          exam: 'Exam: Cat 5 = 100 Mbps',
          // b6 (panel round 1): exam rule first, then the field fault (no pin numbers)
          fieldTag: 'In the field',
          tester: { pair: 'pair 4 broken', lines: [['100 Mbps: 2 pairs', 'two'], ['1 Gbps: all 4 pairs', 'all']] },
        },
      },
      beats: [
        // b0
        {
          say: 'Twisted pair is sold in categories, Cat for short. Each one is tested to carry a higher frequency. Frequency is how many times per second a signal can change, measured in hertz, and a megahertz is a million changes a second. More changes per second leave room for more bits.',
          cues: { categories: 'categories', cat: 'cat', tested: 'tested', freq: 'frequency#2', change: 'change', hertz: 'hertz', million: 'million', bits: 'bits' },
        },
        // b1
        {
          say: 'Here\'s the ladder the exam uses. I want you to watch the speed and distance; the megahertz only explains why. Cat 5: a hundred megahertz, and on the exam, a hundred megabits.',
          cues: { ladder: 'ladder', watch: 'speed', megahertz: 'megahertz', r5: '5', hundred: 'hundred', megabits: 'megabits' },
        },
        // b2
        {
          say: 'Cat 5e, the enhanced version: still a hundred megahertz, but tested to stricter noise limits between the pairs, because gigabit sends on all four pairs at once. That\'s the minimum for any new gigabit run. Cat 6: two hundred fifty megahertz, also a gigabit.',
          cues: { r5e: '5e', enhanced: 'enhanced', stricter: 'stricter', gigabit: 'gigabit', all4: 'four', minimum: 'minimum', r6: '6', fifty: 'fifty', also: 'also' },
        },
        // b3
        {
          say: 'Now the part people mix up. Cat 6 can carry ten gigabits, but only to fifty-five meters. For ten gigabits across the full hundred meters, you need Cat 6a, the augmented version, at five hundred megahertz. So a ten-gig access point eighty-five meters away needs Cat 6a. And at the top, Cat 8, for data centers: twenty-five or forty gigabits, but only thirty meters.',
          cues: { mix: 'mix', ten: 'ten', fiftyfive: 'fifty-five', full: 'full', r6a: '6a', augmented: 'augmented', five: 'five', eightyfive: 'eighty-five', r8: '8', data: 'data', forty: 'forty', thirty: 'thirty' },
        },
        // b4
        {
          say: 'Memory trick: every twisted-pair category stops at a hundred meters, except Cat 8 at thirty. The letters mean better: e for enhanced, a for augmented. Cat 7 exists too: shielded, ten gigabits to a hundred meters, but it\'s rarely installed in the U.S. For ten gig at a hundred meters, the answer you want is Cat 6a. I\'ve left the rest to the reading.',
          cues: { trick: 'trick', h100: 'hundred', t30: 'thirty', letters: 'letters', '7': '7', shielded: 'shielded', installed: 'installed', min10: 'answer', star6a: '6a', reading: 'reading' },
        },
        // b5
        {
          say: 'One more habit: a link is only as fast as its weakest part. And the cable run includes everything: the cable in the wall, which ends on a patch panel in the closet; the jack at the desk; and the short patch cords at each end.',
          cues: { habit: 'habit', weakest: 'weakest', everything: 'everything', wall: 'wall', panel: 'panel', cl4: 'closet', jack: 'jack', cords: 'cords' },
        },
        // b6
        {
          say: 'So, exam room four, and Dana\'s second question: how fast? The wall jack\'s label says Cat 5: that wing was cabled twenty years ago. For the exam, stop there: Cat 5 means a hundred megabits. But in the field, Dana also tests the cable, and one of its four pairs is broken, so the ports fell back to a hundred, which needs only two pairs; gigabit needs all four. She re-cables the run with Cat 6, and the port comes up at a gigabit.',
          cues: { room4: 'four', label: 'label', twenty: 'twenty', examrule: 'exam#2', real: 'field', designed: 'also', tests: 'tests', broken: 'broken', two: 'two', all: 'all', recables: 're-cables', comes: 'comes', fixed: 'gigabit#2', howfast: 'fast', fellback: 'fell' },
          sfx: [['chime', 'fixed']],
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: Cat 5 means a hundred megabits. Cat 5e and Cat 6 carry a gigabit to a hundred meters. Cat 6 carries ten gigabits only to fifty-five meters, Cat 6a ten the full hundred, and Cat 8 twenty-five or forty, but only to thirty.' },
      ],
    },
    {
      id: 'plugs',
      title: 'RJ45 and RJ11',
      page: 'twisted-pair',
      visual: {
        kind: 'anim',
        name: 'rj-plugs',
        rj45: { label: 'RJ45 · Ethernet', tag: '8P8C' },
        rj11: { label: 'RJ11', dsl: 'phone · DSL', tag: '6P2C / 6P4C' },
        widths: ['wider', 'narrower'],
        // b2: the help-desk ticket (KIT TicketCard); its ✕ is REPLACED by the ✓ on «culprit» (never both)
        ticket: { title: 'Desk has no network', answer: 'phone cord in the network jack' },
        cordTag: 'phone cord',
      },
      beats: [
        // b0
        {
          say: 'Now the plugs on the ends. Ethernet uses the RJ45: eight positions, with eight contacts fitted, so you\'ll see it written eight P eight C.',
          cues: { plugs: 'plugs', rj45: 'rj45', positions: 'positions', contacts: 'contacts', p: 'p' },
        },
        // b1
        {
          say: 'Its smaller cousin is the RJ11, for phone lines and DSL, which is internet over the old phone wires. Six positions, usually just two or four contacts. Side by side, the RJ11 is visibly narrower.',
          cues: { rj11: 'rj11', phone: 'phone', dsl: 'dsl', six: 'six', two: 'two', four: 'four', narrower: 'narrower' },
        },
        // b2
        {
          say: 'And here\'s the classic help-desk call. An RJ11 fits into an Ethernet jack. It may even click. But it only reaches the middle contacts, so nothing works, and it can bend the jack\'s outer pins. If someone plugged a phone cord into the network jack, that\'s your culprit.',
          cues: { helpdesk: 'help-desk', fits: 'fits', jack: 'ethernet', click: 'click', middle: 'middle', nothing: 'nothing', bend: 'bend', cord: 'cord', culprit: 'culprit' },
        },
      ],
    },
    {
      id: 'names',
      title: 'Reading 802.3 names',
      short: '802.3 names',
      page: 'ethernet-standards',
      visual: {
        kind: 'anim',
        name: 'name-decode',
        title: 'IEEE 802.3 · Ethernet',
        ieeeTag: 'writes the Ethernet + Wi-Fi standards',
        // b0 (panel round 2): the plate's space before «letters» (desktop two lines; phone two lines)
        ieeeBig: ['IEEE = the engineering group', 'behind Ethernet and Wi-Fi'],
        readHint: 'What you need to read:',
        // dimmed (--text-secondary): the narration says nobody remembers these
        amendments: '802.3ab · 802.3an · 802.3ba · 802.3bz',
        plate: '10GBASE-SR',
        blocks: [
          { text: '10G', label: ['speed: 10 Gbps', 'speed'] },
          { text: 'BASE', label: ['baseband', 'baseband'] },
          { text: '-SR', label: ['medium', 'medium'] },
        ],
        lanes: { one: 'one signal', many: 'broadband (cable TV)' },
        tRow: ['T = twisted pair', '· 1000BASE-T'],
        onFiber: 'on fiber:',
        rulerTag: 'not to scale',
        // reach ruler markers (desktop labels alternate above / below; phone: tick letter + short distance, legend at x 40)
        markers: [
          { k: 'S', cue: 's', text: 'S = short · a few 100 m', short: '100s m', legend: 'S = short' },
          { k: 'L', cue: 'l', text: 'L = long · up to 10 km', short: '10 km', legend: 'L = long' },
          { k: 'E', cue: 'e', text: 'E = extended · 40 km', short: '40 km', legend: 'E = extended' },
        ],
        kindsTag: 'S and L: different fiber (soon)',
        lanesTag: '4 + 4',
        cRow: ['C = twinax copper', '(later today)'],
        // b4's reading list (phone: two lines, name in mono then the meaning)
        reading: [
          { name: '1000BASE-T', cue: '1000baset', text: '1 Gbps · twisted pair', phone: '1 Gbps · twisted pair' },
          { name: '10GBASE-T', cue: '10gbaset', text: '10 Gbps · twisted pair', add: ['· Cat 6a for 100 m', '6a'], phone: '10 Gbps · twisted pair · Cat 6a' },
          { name: '10GBASE-LR', cue: '10gbaselr', text: '10 Gbps · long · 10 km', marker: 'L', phone: '10 Gbps · long · 10 km' },
          { name: '10GBASE-ER', cue: '10gbaseer', text: '10 Gbps · extended · 40 km', marker: 'E', phone: '10 Gbps · extended · 40 km' },
          // panel round 1 (narration item 8): the name on «1000BASE-SX→sxlx», its meaning on «multimode→sxmm»
          { name: '1000BASE-SX / LX', cue: 'sxlx', meanCue: 'sxmm', text: '1 Gbps · multimode / single-mode', marker: 'SL', phone: '1 Gbps · multimode / single-mode' },
        ],
        lab: { lab: 16, text: 'name every link', cue: 'sixteen', sub: 'the 802.3 name of each clinic link', subCue: 'clinic' },
      },
      beats: [
        // b0
        {
          say: 'Ethernet\'s rules come from a family of standards called 802.3, written by the IEEE, the engineering group behind Ethernet and Wi-Fi standards. Each version adds letters after 802.3, like 802.3ab, and nobody remembers those. What you do need to read is each standard\'s short name, because the name tells you exactly what it is.',
          cues: { '8023': '802.3', ieee: 'ieee', letters: 'letters', nobody: 'nobody', read: 'read', name: 'name', what: 'what' },
        },
        // b1
        {
          say: 'Take 10GBASE-SR apart. The number up front is the speed: ten gigabits. BASE means baseband: one signal uses the cable\'s whole capacity, instead of splitting it into many channels the way cable TV does. And the letters after the dash name the medium.',
          cues: { apart: 'apart', speed: 'speed', baseband: 'baseband', capacity: 'capacity', channels: 'channels', tv: 'tv', dash: 'letters', medium: 'medium' },
        },
        // b2
        {
          say: 'T means twisted pair, as in 1000BASE-T. On fiber, the first letter after the dash is the reach. S is short: a few hundred meters. L is long: up to about ten kilometers. E is extended: forty kilometers. And short and long even use different kinds of fiber; you\'ll see why in a few minutes.',
          cues: { t: 't', eg1: '1000base-t', fiber: 'fiber', reach: 'reach', s: 's', l: 'l', e: 'e', kinds: 'kinds', minutes: 'minutes' },
        },
        // b3
        {
          say: 'Two more details. A number at the end counts lanes, separate paths whose speeds add up, so SR4 uses four fibers each way. And a C means twinax copper, which you\'ll meet later today.',
          cues: { details: 'details', lanes: 'lanes', four: 'four', c: 'c', later: 'later' },
        },
        // b4
        {
          say: 'Now let\'s read a few together. 1000BASE-T: one gigabit on twisted pair. 10GBASE-T: ten gigabits on twisted pair, which means Cat 6a for the full hundred meters. 10GBASE-LR: ten gigabits, long reach, ten kilometers. And 10GBASE-ER: forty kilometers. And 1000BASE-SX and LX follow the same letters: multimode and single-mode. In Lab sixteen, you\'ll write the 802.3 name of every link in the clinic.',
          cues: { together: 'together', '1000baset': '1000base-t', '10gbaset': '10gbase-t', '6a': '6a', '10gbaselr': '10gbase-lr', '10gbaseer': '10gbase-er', sixteen: 'sixteen', clinic: 'clinic', sxlx: '1000base-sx', sxmm: 'multimode' },
        },
      ],
    },
    {
      id: 'budget',
      title: 'A hundred meters, and autonegotiation',
      short: '100 m + autoneg',
      page: 'ethernet-standards',
      visual: {
        kind: 'anim',
        name: 'link-budget',
        link: LINK_LABELS,
        // b0: the LinkPath's brackets (tier 2 = whole path, tier 1 = wall + cords) and the changed segment labels
        whole: { d: '100 m', p: 'whole path ≤ 100 m' },
        wall: { bracket: '≤ 90 m', label: 'wall cable · solid core', permanent: '≤ 90 m · permanent link' },
        cords: { bracket: '≤ 10 m in total', phone: '≤ 10 m (both cords)', label: 'flexible cord' },
        // b1: out of budget (desktop stretch; phone: the wall's second line changes)
        over: { length: '95 m', tag: 'over budget', fixes: [['closet closer to the desk', 'closet'], ['fiber', 'fiber']], phone: 'fix: closet closer · or fiber' },
        // b2–b3: two ports, the advertisement cards
        ports: { switch: 'switch port', printer: 'printer' },
        duplex: { full: 'full duplex: both ways at once', half: 'half: take turns' },
        adverts: { switch: 'I can: 10 / 100 / 1000 · full, half', printer: 'I can: 10 / 100 · full, half' },
        best: '100 · full',
        autoneg: 'autonegotiation',
        noConfig: 'no configuration',
        trap: {
          tag: 'trap',
          setByHand: 'set by hand: 100 / full',
          auto: 'auto',
          notAdvertising: 'not advertising',
          sensed: 'speed: 100 ✓ (sensed)',
          halfQ: 'duplex: half?',
          turns: 'takes turns',
          // panel round 1: the tag follows «collided», its gloss «garble», then «stop, resend» as it's said
          collision: ['collided?', ' stop, resend'],
          garble: 'like two people talking at once',
          mismatch: 'duplex mismatch',
        },
        rule: ['Both auto,', 'Both auto, or both the same'],
        lab: { lab: 16, text: 'read every port\'s speed', cue: 'sixteen', sub: 'what each negotiated · one set by hand', subCue: 'hand' },
        // panel round 1: the Lab 16 card names the command; its sub grows on «negotiated», «hundred», «hand» (phone: one
        // line, replaced on each cue)
        labSub: [['SW1: show interfaces status', 'negot'], [' · desks top out at 100', 'top100'], [' · one end set by hand', 'hand']],
        labSubPhone: [['show interfaces status', 'negot'], ['show int status · desks: 100', 'top100'], ['desks: 100 · then one set by hand', 'hand']],
        // b4 (panel round 1): the fix shown on the two ports
        fixCards: { auto: 'auto ✓', same: 'set: 100 / full ✓' },
      },
      beats: [
        // b0
        {
          say: 'Every twisted-pair standard stops at a hundred meters or less, and that hundred covers the whole path from the switch to the device. The cabling standards split it: up to ninety meters of solid-core cable in the walls, where each of the eight wires is one stiff strand of copper, called the permanent link, plus up to ten meters of flexible patch cords, for both ends together.',
          cues: { hundred: 'hundred', whole: 'whole', split: 'split', ninety: 'ninety', stiff: 'stiff', permanent: 'permanent', ten: 'ten', flexible: 'flexible', together: 'together', walls: 'walls' },
        },
        // b1
        {
          say: 'So a desk that\'s ninety-five meters of wall cable away is out of budget before you add a single patch cord. The fix is a closet closer to the desk, or fiber.',
          cues: { ninetyfive: 'ninety-five', budget: 'budget', closet: 'closet', fiber: 'fiber' },
        },
        // b2
        {
          say: 'Now, speed and duplex. Full duplex means a link sends and receives at the same time; half duplex means it takes turns. When you plug in a cable, the two ports advertise what they can do, and pick the best that both support. That\'s autonegotiation. It\'s why a gigabit switch port and an old hundred-megabit printer settle on a hundred, full duplex, with nobody configuring anything.',
          cues: { duplex: 'duplex', full: 'full', half: 'half', plug: 'plug', advertise: 'advertise', best: 'best', autonegotiation: 'autonegotiation', printer: 'printer', nobody: 'nobody' },
        },
        // b3
        {
          say: 'Here\'s the trap. If someone hard-sets one end, say the switch port, to a hundred full duplex, and leaves the other end on automatic, the hard-set port stops advertising. The automatic side can still sense the speed, but it has no duplex information, so it assumes half. It thinks it must take turns, so when both sides send at once, it thinks two senders collided, the way two people talking over each other garble the line, and it stops and resends: slow transfers and errors. That\'s a duplex mismatch.',
          cues: { trap: 'trap', hardsets: 'hard-sets', setfull: 'full', automatic: 'automatic', stops: 'stops', speed: 'speed', assume: 'half', turns: 'turns', bothsend: 'both', collision: 'collided', errors: 'errors', mismatch: 'mismatch', garble: 'garble' },
        },
        // b4
        {
          say: 'The rule: leave both ends automatic, or set both ends the same. In Lab sixteen, you\'ll read what each port negotiated (that lab switch\'s desk ports top out at a hundred), then set one end by hand and see that it no longer shows as negotiated.',
          cues: { rule: 'rule', same: 'same', sixteen: 'sixteen', hand: 'hand', negot: 'negotiated', top100: 'hundred', auto4: 'automatic' },
        },
      ],
    },
    {
      id: 'coax',
      title: 'Coax: F-type and BNC',
      short: 'Coax',
      page: 'coax',
      visual: {
        kind: 'anim',
        name: 'coax-line',
        era: '1980s Ethernet',
        // b0: the two places coax lives (slot 1 under one bracket, slot 2)
        uses: { tvBracket: 'cable TV + internet' },
        // b1: the cross-section's layers, ringing in on their words [cueKey, label]
        layers: [['conductor', 'conductor'], ['insulation', 'insulation'], ['shield', 'foil shield'], ['braid', 'braid'], ['jacket', 'jacket']],
        axis: 'one shared axis = co-axial',
        // b2: the two RG types, each with its icons and its plug
        rg: [
          { name: 'RG-6', cue: 'rg6', icons: [['tv', 'satellite'], ['modem', 'satellite'], ['dish', 'satellite']], plug: 'ftype', plugLabel: 'F-type', plugCue: 'ftype' },
          { name: 'RG-59', cue: 'rg59', icons: [['camera', 'cam2']], plug: 'bnc', plugLabel: 'BNC', plugCue: 'bnc' },
        ],
        // b3
        pinTag: 'the wire is the pin',
        bncName: ['BNC = Bayonet Neill–Concelman', '(two inventors)'],
        bayonet: 'bayonet: push + twist',
        testGear: 'test gear',
        // b4: the backup chain (Whiteboard card 3 docks)
        board: BOARD,
        dockCard: 'backup',
        chain: { street: 'street coax', docsis: 'DOCSIS', modem: 'cable modem', ftype: 'F-type', rj45: 'RJ45', router: 'R1' },
        // b5: DSL alternative, then the street split
        dsl: { modem: 'DSL modem', rj11: 'RJ11', slow: 'slow here' },
        routes: { main: 'main: fiber · provider 1', backup: 'backup: coax · cable co.', short: ['fiber', 'coax'] },
        separate: 'separate cables ✓',
        lab: { lab: 15, text: 'the coax backup line', cue: 'fifteen', sub: 'R1 → cable modem', subCue: 'labmodem', subAdd: ' → coax to the cable co.', subAddCue: 'labco' },
      },
      beats: [
        // b0
        {
          say: 'Next, coaxial cable, or coax. It was Ethernet\'s first cable back in the eighties, and today it lives on in two places: cable TV and cable internet, and security cameras.',
          cues: { coax: 'coax', eighties: 'eighties', tv: 'tv', internet: 'internet', cameras: 'cameras' },
        },
        // b1
        {
          say: 'Here\'s how it\'s built. One copper conductor runs down the center. Around it, plastic insulation, then a metal shield of foil and braid, then the jacket. Every layer shares the same center line, which is what coaxial means, so the shield wraps the signal completely and keeps noise out.',
          cues: { conductor: 'conductor', insulation: 'insulation', shield: 'shield', braid: 'braid', jacket: 'jacket', axis: 'center#2', coaxial: 'coaxial', completely: 'completely', noise: 'noise' },
        },
        // b2
        {
          say: 'Coax types have RG numbers. Two to know: RG-6, the thicker one, for cable TV, cable internet and satellite dishes, with an F-type connector. And RG-59, for short runs of older analog video, like security cameras, with a BNC connector.',
          cues: { rg6: 'rg-6', satellite: 'satellite', ftype: 'f-type', rg59: 'rg-59', cam2: 'cameras', bnc: 'bnc' },
        },
        // b3
        {
          say: 'Tell those two connectors apart by how they lock. The F-type screws on by hand, and the cable\'s own center wire is the pin. The BNC, short for Bayonet Neill–Concelman after its two inventors, pushes on and locks with a quarter twist, like a bayonet. You\'ll also see BNC on test gear.',
          cues: { lock: 'lock', screws: 'screws', pin: 'pin', bayonet: 'bayonet', inventors: 'inventors', pushes: 'pushes', quarter: 'quarter', bay2: 'bayonet#2', test: 'test' },
        },
        // b4
        {
          say: 'Now Brightwater\'s backup line. Cable internet runs over the cable TV network, following a standard called DOCSIS. The RG-6 coax screws into a cable modem with an F-type connector, and the modem hands you ordinary Ethernet on an RJ45 port. Neighbors share the street\'s capacity, so speeds can dip at busy times.',
          cues: { backup: 'backup', net4: 'network', docsis: 'docsis', modem: 'modem', f4: 'f-type', rj45: 'rj45', neighbors: 'neighbors', dip: 'dip' },
        },
        // b5
        {
          say: 'Dana\'s other option was DSL from the phone company, over the old phone wire with an RJ11 cord: cheap, but slow here, because DSL weakens with distance from the phone exchange. She picks cable: a different company, and different cables in the street, so one digger is very unlikely to cut both lines. You\'ll wire exactly this chain in Lab fifteen: the clinic\'s router, R1, the cable modem, and coax to the cable company.',
          cues: { dsl: 'dsl', rj11: 'rj11', slow: 'slow', dsldist: 'distance', picks: 'picks', street: 'different#2', digger: 'digger', unlikely: 'unlikely', fifteen: 'fifteen', labmodem: 'modem', labco: 'company#3' },
        },
      ],
    },
    {
      id: 'fiber-light',
      title: 'Light in glass',
      page: 'fiber',
      visual: {
        kind: 'anim',
        name: 'fiber-core',
        // b0 (the light pulses keep travelling through the whole scene once «flashes» starts them)
        strand: 'one strand',
        hair: '≈ a hair',
        noEmi: 'no EMI',
        noRadiated: 'no radiated signal',
        fade: ['copper', 'fiber'],
        places: [['two buildings', 'buildings'], ['city', 'cities'], ['ocean', 'oceans']],
        // b1
        core: 'core',
        cladding: 'cladding',
        tir: 'total internal reflection',
        // b2
        micron: '1 micron (µm) = 1/1000 mm',
        trio: { d: ['hair ≈ 70 µm', '9 / 125 µm', '50 / 125 µm'], p: ['hair 70 µm', '9 / 125 µm', '50 / 125 µm'] },
        nm: 'nm',
        wavelengths: [['850', 'w850'], ['1310', 'ten'], ['1550', 'fifteen']],
        band: 'infrared · invisible',
        opticTag: 'optic = plug-in laser module',
        fadeCaption: 'signal left after distance',
        opticLabel: 'optic',
      },
      beats: [
        // b0
        {
          say: 'Now glass. Fiber optic cable carries data as flashes of light through a strand of glass about as thin as a human hair. Light picks up no electrical noise, gives off no signal anyone could pick up without touching the glass, and fades far more slowly than electricity on copper. That\'s why fiber runs between buildings, between cities, and under oceans.',
          cues: { glass: 'glass', flashes: 'flashes', strand: 'strand', hair: 'hair', noise: 'noise', gives: 'gives', nearby: 'touching', slowly: 'slowly', buildings: 'buildings', cities: 'cities', oceans: 'oceans' },
        },
        // b1
        {
          say: 'How does the light stay inside? Each strand has a core, where the light travels, wrapped in cladding, a layer of glass made to bend light slightly differently. When light hits the boundary at a shallow angle, it bounces back in instead of escaping. That\'s called total internal reflection, and it keeps the light inside around gentle bends, for kilometers.',
          cues: { inside: 'inside', core: 'core', cladding: 'cladding', differently: 'differently', boundary: 'boundary', bounces: 'bounces', reflection: 'reflection', bends: 'bends' },
        },
        // b2
        {
          say: 'Two units, and then you\'re ready. Core widths are measured in microns, thousandths of a millimeter. A human hair is about seventy. And light\'s color is its wavelength, measured in nanometers. Fiber uses eight fifty, thirteen ten and fifteen fifty nanometers, all infrared, so you can\'t see them. Which brings one safety rule: never look into the end of a fiber, or into an optic, the small laser module a fiber plugs into. Invisible light can still damage your eye.',
          cues: { units: 'units', microns: 'microns', seventy: 'seventy', wavelength: 'wavelength', nanometers: 'nanometers', w850: 'eight', ten: 'ten', fifteen: 'fifteen', infrared: 'infrared', never: 'never', optic: 'optic', module: 'module', beam: 'invisible', damage: 'damage' },
        },
      ],
    },
    {
      id: 'fiber-modes',
      title: 'Single-mode vs multimode',
      short: 'Single vs multimode',
      page: 'fiber',
      visual: {
        kind: 'anim',
        name: 'fiber-modes',
        // b0: the two end views
        ends: [
          { label: 'single-mode', cue: 'singlemode', core: ['9 / 125 µm', 'nine'] },
          { label: 'multimode', cue: 'multimode', core: ['50 / 125', 'fifty'], alt: ['or 62.5 / 125', 'half'] },
        ],
        cladding: '125 µm',
        notToScale: 'not to scale',
        // b1–b2
        runs: ['single-mode', 'multimode'],
        modeTags: ['1', '2', '3'],
        keyIdea: 'key idea',
        bits: ['1 0 1', '?'],
        dispersion: 'modal dispersion',
        // b2 phone: the received pulses, full width under the runs
        inset: ['single-mode out: sharp', 'multimode out: blurred'],
        // b3: Hallway
        sameSpacing: 'same spacing in = same spacing out',
        breaks: 'where the picture stops working',
        tired: 'no tiring',
        track: ['start', 'finish'],
        // b4 compare picture: the cost marks (cable, single-mode optic, multimode optic)
        cost: ['$', '$$', '$'],
        // b4 reach rulers, in proportion: multimode ≈ a quarter of the frame, single-mode runs off the edge
        reachFlags: { sm: '→ 10 km+', mm: '≈ 300–550 m', nts: 'not to scale' },
        // b4: the trade-off columns
        columns: ['Single-mode', 'Multimode'],
        opticTag: [['optic = plug-in module', 'optic'], [' · light source (laser)', 'laser'], [' + detector', 'detector']],
        smRows: [['lasers', 'lasers'], [' · 1310 / 1550 nm', 'thirteen'], ['10 km and beyond', 'beyond'], ['cable: cheap', 'cheap'], ['optics: cost more', 'costmore']],
        mmRows: [['cheaper light · 850 nm', 'cheaper'], ['LEDs on old gear, lasers today', 'leds'], ['hundreds of m', 'hundreds'], ['inside buildings, data centers', 'building']],
        // phone texts (≤ 20 characters; the first sm row combines «lasers» + «thirteen»)
        smRowsPhone: [['lasers', 'lasers'], ['lasers 1310/1550', 'thirteen'], ['10 km and beyond', 'beyond'], ['cable: cheap', 'cheap'], ['optics: cost more', 'costmore']],
        mmRowsPhone: [['cheaper light · 850', 'cheaper'], ['LEDs (old) · lasers', 'leds'], ['hundreds of m', 'hundreds'], ['inside buildings,\ndata centers', 'building']],
        // b5
        lettersTag: 'from the 802.3 names: S · L · E',
        chips: { mm: 'S', sm: 'L · E' },
        headersPhone: ['Single-mode · L, E', 'Multimode · S'],
        // b6–b7: jacket swatches (real-world colours; every swatch prints its name)
        grades: [['OS1 / OS2', 'os1'], ['OM1–OM5', 'om1']],
        swatches: [
          { side: 'sm', name: 'yellow', label: 'yellow', fill: SWATCH.yellow, cue: 'yellow' },
          { side: 'mm', name: 'orange', label: 'orange · OM1, OM2', fill: SWATCH.orange, cue: 'orange' },
          { side: 'mm', name: 'aqua', label: 'aqua · OM3, OM4', fill: SWATCH.aqua, cue: 'aqua' },
          { side: 'mm', name: 'lime', label: 'lime · OM5', fill: SWATCH.lime, cue: 'lime' },
        ],
        brackets: [['single-mode', 'memorize'], ['multimode', 'colors']],
        trap: { tag: '⚠ upgrade trap', d: '⚠ upgrade trap: SR on OM1 ≈ 33 m', p: 'Trap: 10GBASE-SR on OM1 ≈ 33 m' },
        // b6–b7: the grade printed on each jacket stub; the SR link's stop flag; phone memory lines (no room for brackets)
        prints: ['OS2', 'OM1', 'OM3', 'OM5'],
        srFlag: '33 m',
        memorizePhone: ['yellow → single-mode', 'other colors → multimode'],
        // b8: the rule and two failing demo rows (red ✕: a fault)
        rule: ['Fiber and optics', 'Fiber and optics must match'],
        demos: [
          { cue: 'mmoptic', optic: 'multimode optic', fiber: 'single-mode · yellow', swatch: 'yellow', fill: SWATCH.yellow, phone: ['multimode optic →', 'yellow · single-mode ✕'] },
          { cue: 'round', optic: 'single-mode optic', fiber: 'multimode · aqua', swatch: 'aqua', fill: SWATCH.aqua, phone: ['single-mode optic →', 'aqua · multimode ✕'] },
        ],
      },
      beats: [
        // b0
        {
          say: 'There are two kinds of fiber, and the whole difference is the width of the core. Single-mode fiber has a tiny core, about nine microns. Multimode has a wide one, fifty or sixty-two and a half microns. Both have the same hundred twenty-five micron cladding.',
          cues: { two: 'two', width: 'width', singlemode: 'single-mode', nine: 'nine', multimode: 'multimode', fifty: 'fifty', half: 'half', cladding: 'cladding' },
        },
        // b1
        {
          say: 'In the tiny core, light can take only one path, straight down the middle. In the wide core, light takes many paths: some rays go straight, others zigzag off the walls. Each path is called a mode, which is where the names come from: single mode, multi mode.',
          cues: { tiny: 'tiny', one: 'one', many: 'many', zigzag: 'zigzag', mode: 'mode', names: 'names' },
        },
        // b2
        {
          say: 'And that\'s what limits multimode, so I\'m going to slow down: everything about choosing fiber hangs on this idea. The zigzag rays travel farther, so they arrive later than the straight ones. Each flash of light gets smeared out over time. At high speeds, the flashes blur into each other, and the receiver can\'t tell them apart. That\'s called modal dispersion. Single-mode has only one path, so its flashes stay sharp for kilometers.',
          cues: { limits: 'limits', slowdown: 'slow', idea: 'idea', farther: 'farther', later: 'later', smeared: 'smeared', blur: 'blur', apart: 'apart', dispersion: 'dispersion', sharp: 'sharp' },
        },
        // b3
        {
          say: 'Picture runners in a long hallway. In a wide hallway, some run straight down the middle, others weave from wall to wall, so a group that starts together arrives spread out. In a hallway one person wide, everyone runs the same line, so the group arrives exactly as it started. Where the picture stops working: light doesn\'t get tired. The spread comes only from the different path lengths.',
          cues: { hallway: 'hallway', straight: 'straight', weave: 'weave', spread: 'spread', narrowhall: 'wide#2', line: 'line', started: 'started', breaks: 'stops', tired: 'tired', lengths: 'lengths' },
        },
        // b4
        {
          say: 'Now the trade-off. At each end of a fiber sits an optic: the plug-in module with a light source, usually a laser, that sends and a detector that receives. Single-mode optics use lasers at thirteen ten or fifteen fifty nanometers, and reach ten kilometers and far beyond. The cable itself is cheap; those optics cost more. Multimode uses cheaper light sources, mostly at eight fifty: LEDs on older gear and low-cost lasers today, and reaches hundreds of meters: inside a building or a data center.',
          cues: { tradeoff: 'trade-off', optic: 'optic', laser: 'laser', detector: 'detector', lasers: 'lasers', thirteen: 'thirteen', beyond: 'beyond', cheap: 'cheap', costmore: 'optics#2', cheaper: 'cheaper', leds: 'leds', hundreds: 'hundreds', building: 'building' },
        },
        // b5
        {
          say: 'And remember the letters from the 802.3 names? Here\'s why short and long use different fiber. S optics run on multimode. L and E optics almost always run on single-mode.',
          cues: { letters: 'letters', short: 'short', s: 's', l: 'l', e5: 'e' },
        },
        // b6
        {
          say: 'One more way to tell them apart in a closet: the jacket. Single-mode, graded OS1 and OS2, is usually yellow. Multimode, graded OM1 to OM5, is orange on the old grades, aqua on OM3 and OM4, the common ones for ten gigabits, and lime on OM5.',
          cues: { tell6: 'tell', closet: 'closet', jacket: 'jacket', os1: 'os1', yellow: 'yellow', om1: 'om1', orange: 'orange', aqua: 'aqua', lime: 'lime' },
        },
        // b7 (split from b6 in panel round 1)
        {
          say: 'To memorize: yellow means single-mode; the other colors are multimode. And old orange fiber is a classic reason a ten-gig upgrade fails: on OM1, 10GBASE-SR reaches only about thirty-three meters.',
          cues: { memorize: 'memorize', colors: 'colors', classic: 'classic', fails: 'fails', thirtythree: 'thirty-three' },
        },
        // b8
        {
          say: 'And the one rule you must never break: the fiber and the optics must match. A multimode optic on single-mode fiber, or the other way round, either won\'t link, or won\'t be reliable.',
          cues: { rule: 'rule', match: 'match', mmoptic: 'multimode', round: 'round', reliable: 'reliable' },
        },
        // b9 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: single-mode has a narrow core, one path, lasers, and kilometers of reach. Multimode has a wide core, many paths, cheaper light sources, and hundreds of meters. S optics are multimode; L and E are single-mode.' },
      ],
    },
    {
      id: 'annex',
      title: 'Which fiber for the annex?',
      short: 'Fiber for the annex',
      page: 'fiber',
      visual: {
        kind: 'anim',
        name: 'annex-fiber',
        board: BOARD,
        dockCard: 'annex',
        annex: ANNEX_LABELS,
        callback: 'How far?',
        tpTag: { d: 'twisted pair: 100 m', p: '✕ stops at 100 m' },
        pipe: '(a buried pipe)',
        // b1–b2: the two-column comparison band (desktop above the ruler; phone under the scaled map)
        band: {
          left: { head: 'multimode', add: 'OM3 / OM4', rows: [['today: ✓ 1 / 10 Gbps', 'fine'], ['optics: $', 'cheaper']], future: { d: '40 / 100 Gbps at 250 m:', p: '40/100G at 250 m ✕' } },
          right: { head: 'single-mode', rows: ['✓', 'optics: $$'], cable: 'cable: ≈ same · ✓' },
        },
        guess: '?',
        digger: { cost: '$$$', twice: '×2' },
        pill: { d: ['upgrade the optics,', 'keep the cable'], p: 'single-mode: upgrade the optics, keep the cable' },
        digOnce: 'dig once: $$$',
        // b3
        noMetal: 'no metal',
        lab: { lab: 14, text: 'fiber to the annex', cue: 'fourteen', sub: 'build the link', subCue: 'build', subAdd: ' · write the parts list', subAddCue: 'list' },
      },
      beats: [
        // b0
        {
          say: 'Back to Dana\'s whiteboard: the kennel annex, two hundred fifty meters across the parking lot. Her first question, how far, settles it: twisted pair is out, because it stops at a hundred. So it\'s fiber, running underground through a conduit, a buried pipe.',
          cues: { whiteboard: 'whiteboard', fifty: 'fifty', far: 'far', out: 'out', h100: 'hundred#2', fiber: 'fiber', conduit: 'conduit', pipe: 'pipe' },
        },
        // b1 (spoken guess G1, answered in b2)
        {
          say: 'Now a puzzle. At two hundred fifty meters, newer multimode, OM3 or OM4, would work fine at one or ten gigabits, and its optics are cheaper today. Yet Dana pulls single-mode. Why? Think about that conduit.',
          cues: { puzzle: 'puzzle', multimode: 'multimode', om3: 'om3', fine: 'fine', cheaper: 'cheaper', singlemode: 'single-mode', why: 'why', think: 'conduit' },
        },
        // b2
        {
          say: 'Digging that conduit across a parking lot is the expensive part, and nobody wants to dig it twice. A future forty or hundred gigabit link would be past multimode\'s reach at that distance, while single-mode cable costs about the same, and will carry whatever speed the optics at each end support, for decades. If you thought about the next upgrade, not just today\'s, that\'s exactly how a network planner thinks.',
          cues: { digging: 'digging', expensive: 'expensive', twice: 'twice', forty: 'forty', reach: 'reach', same: 'same', opt2: 'optics', decades: 'decades', upgrade: 'upgrade', planner: 'planner' },
        },
        // b3
        {
          say: 'And a bonus outside: fiber with no metal in it can\'t carry a lightning surge from one building to the other, the way a copper cable could. In Lab fourteen, you\'ll build this link in Packet Tracer and write the real parts list for the contractor.',
          cues: { bonus: 'bonus', metal: 'metal', lightning: 'lightning', copper: 'copper', fourteen: 'fourteen', build: 'build', list: 'list' },
        },
      ],
    },
    {
      id: 'connectors',
      title: 'SC, LC, ST, MPO',
      page: 'fiber-connectors',
      visual: {
        kind: 'anim',
        name: 'fiber-plugs',
        // b0
        halfway: 'halfway ✓',
        behind: ['copper', 'coax', 'glass'],
        precise: 'precise work',
        ferrule: 'ferrule',
        // b1–b2: the four plugs (Plug kinds), each with its label, b1 extra line, b2 trick and official name
        plugs: [
          { k: 'sc', label: 'SC', cue: 'sc', trick: ['stick and click', 'm1'], official: ['subscriber connector', 'subscriber'] },
          { k: 'lc', label: 'LC', cue: 'lc', size: ['½ of SC', 'half'], extra: ['on plug-in modules', 'modules'], trick: ['little connector', 'little'], official: ['local connector', 'local'] },
          { k: 'st', label: 'ST', cue: 'st', extra: ['like BNC', 'bnc'], trick: ['stick and twist', 'm2'], official: ['straight tip', 'straight'] },
          { k: 'mpo', label: 'MPO', cue: 'mpo', rows2: 'twentyfour', extra: ['40 / 100 Gbps', 'forty'], official: ['multi-fiber push on', 'multifiber'] },
        ],
        // b3: polarity
        polarity: { tx: 'TX', rx: 'RX', label: 'polarity', positions: ['A', 'B'], clock: 'a whole afternoon', noError: 'no error message' },
        // b4: the closet close-up on the AnnexMap; the panel tag "LC" is added to the map
        annex: ANNEX_LABELS,
        // b5: polish types (real-world swatch colours)
        tips: [
          { name: 'UPC', label: 'blue · UPC', fill: SWATCH.blue, cue: 'upc' },
          { name: 'APC', label: 'green · APC', fill: SWATCH.green, cue: 'apc', angle: ['8°', 'eightdegree'] },
        ],
        dirty: '#1 fiber problem',
        // b5: where a reflection goes off each polish
        reflect: { upc: 'back to the laser', apc: 'into the cladding', provider: 'provider + fiber-TV networks' },
        // b1: the latch motion under each connector (side views)
        sideCaptions: ['push in · click', 'press the latch', 'push · ¼ twist', '12 or 24 fibers'],
        noLight: 'no light',
      },
      beats: [
        // b0
        {
          say: 'We\'re about halfway through today\'s class: the twisted pair, the coax, and the glass itself are behind you. Now, joining two strands of glass so light passes between them is fine work. Each connector holds the fiber in a precise sleeve, usually ceramic, called a ferrule. Two ferrules meet end to end inside a coupler, so the cores line up.',
          cues: { halfway: 'halfway', cu: 'twisted', behind: 'behind', joining: 'joining', light: 'light', work: 'work', ceramic: 'ceramic', ferrule: 'ferrule', coupler: 'coupler', line: 'line' },
        },
        // b1
        {
          say: 'Four connectors are on the exam, and you tell them apart by shape and latch. SC is square: push it in and it clicks, pull to release. LC is small, about half the size of SC, with a latch like an RJ45, and it usually comes in pairs. It\'s the modern standard, the one you\'ll find on the plug-in modules we meet next. ST is round, and it locks with a push and a quarter twist, like the BNC. And MPO is wide, holding twelve or twenty-four fibers in one connector, for forty and hundred gigabit links.',
          cues: { four: 'four', shape: 'shape', latch1: 'latch', sc: 'sc', clicks: 'clicks', lc: 'lc', half: 'half', latch: 'latch#2', pairs: 'pairs', modules: 'modules', st: 'st', twist: 'twist', bnc: 'bnc', mpo: 'mpo', twentyfour: 'twenty-four', forty: 'forty' },
        },
        // b2
        {
          say: 'Memory tricks people use: SC, stick and click. ST, stick and twist. LC, little connector. CompTIA spells them out as subscriber connector, straight tip and local connector, and MPO stands for multi-fiber push on.',
          cues: { m1: 'click', m2: 'twist', little: 'little', subscriber: 'subscriber', straight: 'straight', local: 'local', multifiber: 'multi-fiber' },
        },
        // b3
        {
          say: 'Most fiber links use two strands: one to send, and one to receive. So the transmit fiber at one end must arrive at the receive port at the other. Getting that right is called polarity, and the standard way is A-to-B: the fiber that leaves position A arrives at position B. I\'ve seen this one cost a tech a whole afternoon: reverse one pair in a patch panel, and the link stays dark, with no error at all.',
          cues: { strands: 'strands', send: 'send', receive: 'receive', transmit: 'transmit', arrive: 'arrive', other: 'other', polarity: 'polarity', atob: 'a-to-b', leaves: 'leaves', posb: 'b', afternoon: 'afternoon', reverse: 'reverse', dark: 'dark', error: 'error' },
        },
        // b4
        {
          say: 'That\'s exactly what happens at the annex. The single-mode cable ends on an LC patch panel in the clinic\'s closet, a short LC patch cord runs to the switch, and the link stays dark. The tech swaps the two LC connectors at the panel, transmit meets receive, and the link comes up.',
          cues: { annex: 'annex', panel: 'panel', cord: 'cord', dark4: 'dark', swaps: 'swaps', meets: 'meets', comes: 'comes' },
          sfx: [['chime', 'comes']],
        },
        // b5
        {
          say: 'Two more habits. The tip of each ferrule is polished either almost flat, called UPC, blue on single-mode, or at an eight-degree angle, called APC, which is always green. The angle sends any reflected light into the cladding instead of back at the laser, so provider and fiber-TV networks use it. They don\'t mate properly, so check the colors before you plug in. And keep everything clean: one speck of dust on a nine-micron core blocks much of the light. Dirty connectors are the most common fiber problem there is.',
          cues: { habits: 'habits', upc: 'upc', eightdegree: 'eight-degree', apc: 'apc', mate: 'mate', colors: 'colors', clean: 'clean', speck: 'speck', dirty: 'dirty', reflect: 'reflected', clad: 'cladding', provider: 'provider' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: SC is square and clicks, LC is small and paired, ST is round and twists, and MPO holds twelve or twenty-four fibers. And never plug a blue UPC into a green APC.' },
      ],
    },
    {
      id: 'optics',
      title: 'Transceivers: SFP and QSFP',
      short: 'SFP and QSFP',
      page: 'transceivers',
      visual: {
        kind: 'anim',
        name: 'optic-slots',
        // b0
        noLaser: 'no laser inside',
        tag: [['transceiver', 'transceiver'], [' · optic · module', 'optic']],
        // b1
        sr: '10GBASE-SR · multimode',
        lr: '10GBASE-LR · single-mode',
        everyDistance: 'every distance',
        hotSwap: 'hot-swap',
        lab: { lab: 14, text: 'fit a fiber module', cue: 'fourteen', sub: 'Packet Tracer\'s stand-in for an optic', subCue: 'module', sub2: 'in PT: power off first (real: hot-swap)', sub2Cue: 'ptoff' },
        // b2–b3: the family table (RowTable); family tabs fill on «sfp» and «qsfp»
        table: {
          headers: ['Form factor', 'Speed'],
          families: [['SFP', 'sfp'], ['QSFP', 'qsfp']],
          rows: [
            { family: 0, ff: 'SFP', speed: '1 Gbps', cue: 'sfp' },
            { family: 0, ff: 'SFP+', speed: '10 Gbps', cue: 'sfpplus' },
            { family: 0, ff: 'SFP28', speed: '25 Gbps', cue: 'sfp28' },
            { family: 1, ff: 'QSFP', speed: '', cue: 'qsfp' },
            { family: 1, ff: 'QSFP+', speed: '40 Gbps (4 × 10)', cue: 'qplus', phone: ['QSFP+ · 40 Gbps', '= 4 × 10'] },
            { family: 1, ff: 'QSFP28', speed: '100 Gbps (4 × 25)', cue: 'qsfp28', pulse: 'hundred', phone: ['QSFP28 · 100 Gbps', '= 4 × 25'] },
          ],
        },
        makers: ['Maker A', 'Maker B'],
        lanesTag: '4 lanes',
        // b4: protocol
        protocol: 'Protocol: Ethernet',
        san: 'SAN (chapter 1.2)',
        fcKind: 'protocol ≠ cable',
        fc: ['Fibre Channel (FC)', 'its own switches and adapters'],
        fcPhone: ['SAN: its own switches', 'and adapters'],
        fcOptic: 'Fibre Channel',
        // b5: the match checklist
        checklist: [['same protocol ✓', 'sameproto'], ['same speed ✓', 'speed'], ['same wavelength + fiber type ✓', 'wavelength'], ['the switch accepts it ✓', 'accept']],
        coded: 'coded: an ID the switch checks',
        // b6–b7: the AnnexMap at scale 0.7 (shapes only; labels full size), the sale box → order slip
        annex: ANNEX_LABELS,
        annexScale: 0.7,
        cage: 'SFP+',
        cable: 'single-mode fiber',
        sale: '10GBASE-SR · SALE',
        saleTag: 'multimode · 850 nm',
        order: [['Order: 2 × 10GBASE-LR SFP+', '10gbaselr'], ['1310 nm · single-mode', 'thirteen'], [' · Ethernet', 'ethernet'], ['LC', 'lc'], [' · coded for the switch brand', 'brand']],
        shortcut: 'exam shortcut: read the letters',
      },
      beats: [
        // b0
        {
          say: 'Now the parts that plug into the switch. A switch port that takes fiber doesn\'t have the laser built in. It has an empty slot, and you plug in a transceiver, often called an optic or a module. It converts the switch\'s electrical signals to light, and back.',
          cues: { switch: 'switch', laser: 'laser', slot: 'slot', transceiver: 'transceiver', optic: 'optic', electrical: 'electrical', light: 'light', back: 'back' },
        },
        // b1
        {
          say: 'The same slot can take a short-reach multimode optic today, and a long-reach single-mode one tomorrow, so one switch works for every distance. And optics are hot-swappable: you can pull one and insert another while the switch keeps running. In Lab fourteen, you\'ll fit Packet Tracer\'s version, a fiber module, into a switch yourself. Packet Tracer makes you power the switch off first; a real switch doesn\'t need that.',
          cues: { shortreach: 'short-reach', longreach: 'long-reach', distance: 'distance', hotswappable: 'hot-swappable', running: 'running', fourteen: 'fourteen', module: 'module', ptoff: 'off' },
        },
        // b2
        {
          say: 'Optics come in standard shapes called form factors, so modules from different makers fit the same slot. The exam names two families. SFP, small form-factor pluggable, about the size of an RJ45 jack, is one gigabit. SFP+ is ten gigabits, and SFP28 is twenty-five. So the plain name is one gig, and the plus or the twenty-eight just means faster in the same size slot.',
          cues: { ff0: 'optics', form: 'form', makers: 'makers', families: 'families', sfp: 'sfp', rj45: 'rj45', sfpplus: 'sfp#2', sfp28: 'sfp28', same: 'same#2', plain: 'plain', plus: 'plus' },
        },
        // b3
        {
          say: 'The second family is QSFP, and the Q means quad: four lanes in one wider module. QSFP+ is four times ten, forty gigabits. QSFP28 is four times twenty-five, a hundred gigabits. Four lanes also means one forty-gig port can be split with a breakout cable into four separate ten-gig links.',
          cues: { qsfp: 'qsfp', quad: 'quad', lanes: 'lanes', qplus: 'qsfp#2', qsfp28: 'qsfp28', hundred: 'hundred', fortygig: 'forty-gig', breakout: 'breakout', separate: 'separate' },
        },
        // b4
        {
          say: 'Optics are also built for one protocol. Most are Ethernet. But storage networks, the SANs from chapter one point two, often run Fibre Channel, a storage protocol, not a kind of fiber: a separate network with its own switches and adapters. A Fibre Channel optic can look identical to an Ethernet one and fit the same slot, but it won\'t work in an Ethernet switch. Read the label.',
          cues: { protocol: 'protocol', sans: 'sans', fibre: 'fibre', adapters: 'adapters', identical: 'identical', fit: 'fit', work: 'work', label: 'label', fckind: 'kind' },
        },
        // b5
        {
          say: 'So for a link to come up, both ends must match: the same protocol, the same speed, and the same wavelength and fiber type. And the switch has to accept the module, because some vendors only accept their own coded optics, modules carrying an ID the switch checks. Check before you buy.',
          cues: { match: 'match', sameproto: 'protocol', speed: 'speed', wavelength: 'wavelength', accept: 'accept', coded: 'coded', buy: 'buy' },
        },
        // b6 (spoken guess G2, answered in b7)
        {
          say: 'Dana\'s ordering optics for the annex now. Both switches have SFP+ slots, and the cable is single-mode. The supplier has a box of 10GBASE-SR optics on sale. Will the link come up?',
          cues: { annex: 'annex', slots: 'slots', singlemode: 'single-mode', sale: 'sale', come: 'come' },
        },
        // b7
        {
          say: 'No. SR means short reach, and short-reach optics are multimode, at eight fifty nanometers. On single-mode cable, they won\'t link reliably. Dana orders two 10GBASE-LR optics instead: long reach, thirteen ten nanometers, single-mode, Ethernet, with LC connectors, coded for the switch brand. If you went straight to the letters in the name, that\'s the fastest way to answer this on the exam.',
          cues: { no: 'no', multimode: 'multimode', reliably: 'reliably', '10gbaselr': '10gbase-lr', instead: 'instead', thirteen: 'thirteen', ethernet: 'ethernet', lc: 'lc', brand: 'brand', letters: 'letters', fastest: 'fastest' },
        },
        // b8 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: the Q in QSFP means quad, four lanes. QSFP+ is forty gigabits, QSFP28 is a hundred. And both ends must match: protocol, speed, wavelength and fiber type.' },
      ],
    },
    {
      id: 'dac',
      title: 'DAC and twinax',
      page: 'dac',
      visual: {
        kind: 'anim',
        name: 'dac-rack',
        // b0
        server: 'storage server',
        oneMeter: '1 m',
        cage: 'SFP+',
        price: '$',
        overkill: 'overkill',
        // b1
        builtIn: 'built in',
        noLasers: 'no lasers',
        // b2–b3: twinax beside coax
        ends: { twinax: 'twinax', coax: 'coax' },
        speeds: [['10', 'ten'], ['10 / 25 / 100 Gbps · a few meters', 'hundred']],
        lookAlike: 'look-alike',
        counts: [['1', 'one'], ['2', 'two3']],
        // b4: passive DAC + the comparison grid (phone: two columns of three)
        passive: 'passive: no electronics',
        grid: [['reach: 5–7 m', 'five'], ['cost: lowest', 'cheapest'], ['power: very low', 'power'], ['delay: very low', 'delay'], ['length: fixed', 'fixed'], ['fails → replace the cable', 'whole']],
        gridPhone: [['reach: 5–7 m', 'five'], ['cost: lowest', 'cheapest'], ['power: very low', 'power'], ['delay: very low', 'delay'], ['length: fixed', 'fixed'], ['fails → new cable', 'whole']],
        tooLong: 'too long?',
        aoc: { d: 'AOC: fiber, longer', p: 'AOC = fiber, optics built in, longer' },
        // b5
        sizes: [['SFP+ · 10G', 'size'], ['SFP28 · 25G', 'sfp28']],
        port: '40 Gbps',
        // the one-line annex strip (no mini map): building — fiber — building, with a DAC stub that stops short
        strip: { d: '250 m · single-mode', dist: ['250 m', 'fifty'], fiber: ['single-mode', 'singlemode'], stub: 'a few m' },
      },
      beats: [
        // b0
        {
          say: 'Now the opposite problem, and Dana\'s fifth question, cost, decides it. In a server rack, the switch and a new storage server are one meter apart, and both have SFP+ slots. Buying two optics and a fiber cable for one meter is expensive and wasteful.',
          cues: { rack: 'rack', storage: 'storage', meter: 'meter', slots: 'slots', optics: 'optics', wasteful: 'wasteful', fifth: 'fifth', cost5: 'cost' },
        },
        // b1
        {
          say: 'The cheaper answer is a direct attach copper cable, a DAC: a short copper cable with an SFP-style module permanently attached at each end. It plugs straight into both slots like a pair of optics, but there are no lasers at all.',
          cues: { cheaper: 'cheaper', dac: 'dac', permanently: 'permanently', plugs: 'plugs', ghost: 'optics', lasers: 'lasers' },
        },
        // b2
        {
          say: 'The copper inside is twinax, short for twinaxial: like coax, but with two inner conductors side by side in one shared shield. They carry the signal as a pair, the same noise-cancelling trick as twisted pair, which is how twinax manages ten, twenty-five, even a hundred gigabits over a few meters.',
          cues: { twinax: 'twinax', coax: 'coax', two: 'two', shield: 'shield', pair: 'pair', noisecancelling: 'noise-cancelling', ten: 'ten', hundred: 'hundred' },
        },
        // b3
        {
          say: 'Here\'s the look-alike the exam loves. Coax has one center conductor. Twinax has two.',
          cues: { lookalike: 'look-alike', one: 'one', two3: 'two' },
        },
        // b4
        {
          say: 'The trade-off: a passive DAC, one with no electronics boosting the signal, reaches about five to seven meters. It\'s the cheapest option, uses almost no power, and adds almost no delay. But its length is fixed, and if it fails, you replace the whole cable. For a run a little too long for a DAC, there\'s the fiber version of the same idea: an active optical cable, or AOC, which is fiber with the optics built in at both ends.',
          cues: { passive: 'passive', five: 'five', cheapest: 'cheapest', power: 'power', delay: 'delay', fixed: 'fixed', whole: 'whole', long: 'long', fiber: 'fiber', aoc: 'aoc', ends: 'ends' },
        },
        // b5
        {
          say: 'DACs come in every size, SFP+ for ten gig and SFP28 for twenty-five, and the breakout trick works here too: a QSFP to four SFP+ DAC splits one forty-gig port into four ten-gig server links. Meanwhile, the annex, two hundred fifty meters away, still needs optics and single-mode fiber. A DAC can\'t go that far.',
          cues: { size: 'size', sfp28: 'sfp28', breakout: 'breakout', qsfp: 'qsfp', fortygig: 'forty-gig', srv5: 'server', annex: 'annex', fifty: 'fifty', singlemode: 'single-mode', far: 'far' },
        },
      ],
    },
    {
      id: 'plenum',
      title: 'Plenum cable',
      page: 'plenum',
      visual: {
        kind: 'anim',
        name: 'plenum-air',
        desk: 'office desk',
        // b0: the contractor's quote card
        quote: {
          line1: 'Fiber: single-mode ✓',
          line2: [['Desk run:', 'desk'], ['Desk run: Cat 6 · CM', 'cm']],
          price: '$',
          chip: 'Quote: Cat 6 · CM ?',
          // b5: line 2's "CM" strikes in amber and "CMP" types in its place; line 1 adds "· OFNP"; a footer
          cmp: 'CMP',
          // b5: the annex fiber lies in a wet conduit → indoor-outdoor, and crosses the plenum → OFNP (phone: its own line)
          line1Add: [[' · indoor-outdoor', 'wet'], [' · OFNP', 'ofnp5']],
          line1AddPhone: [['→ indoor-outdoor', 'wet'], [' · OFNP', 'ofnp5']],
          footer: '→ Lab 14 parts list',
        },
        callback: 'What\'s nearby?',
        tile: 'drop ceiling = hanging tiles',
        // b1: the Section
        raised: '(or under a raised floor)',
        plenumLabel: 'plenum (return air)',
        handler: 'air handler',
        print: '… CAT 6 · CM …',
        // b2
        pvc: 'PVC jacket · non-plenum',
        code: 'fire code (U.S.: NEC)',
        printCmp: '… CAT 6 · CMP …',
        // b3: the three ratings in the Section
        printStrip: '… CMP … CMP …',
        ratings: { cmp: 'CMP ✓', cmr: 'CMR', cm: 'CM · non-plenum', cmOk: 'CM ✓' },
        // b4: the one-way ladder (phone: one line in the top band)
        ladder: 'CMP > CMR > CM',
        replace: 'can replace ↓',
        ladderPhone: 'CMP > CMR > CM · can replace ↓',
        costs: '$$',
        ofnp: '… OFNP …',
        // b4 (panel round 1): the rule is drawn as a three-step podium; one caption at a time, in words (not glyphs)
        rankCaps: [['higher replaces lower', 'replace'], ['never the reverse', 'reverse'], ['CMP costs more', 'costs']],
        riserLabel: 'riser shaft · CMR',
        // b4 (panel round 2): the centre-frame podium's words, its verdict and the three "anywhere" slots
        rankWords: ['plenum', 'riser', 'general'],
        verdict: [['CMP can replace CMR or CM ✓', 'replace'], ['CM can\'t replace CMP ✕', 'reverse']],
        slots: ['ceiling', 'shaft', 'wall'],
        rankLine: 'CMP > CMR > CM',
      },
      beats: [
        // b0
        {
          say: 'Back to the annex, and one more line on the contractor\'s quote: the desk cable for the kennel office. Cat 6, rated CM, which means general purpose, the cheaper kind. Dana asks her third question, what\'s nearby: where does it run? Above the drop ceiling, the hanging tile ceiling.',
          cues: { annex: 'annex', quote: 'quote', desk: 'desk', cm: 'cm', cheaper: 'cheaper', nearby: 'nearby', run: 'run', ceiling: 'ceiling', tile: 'tile' },
        },
        // b1
        {
          say: 'In many buildings, the space above a drop ceiling, or under a raised floor, is part of the air conditioning. Return air flows through it on its way back to the air handler, the building\'s big fan unit. That space is called a plenum, and whatever burns in a plenum sends its smoke straight through the building\'s air.',
          cues: { buildings: 'buildings', floor: 'floor', return: 'return', handler: 'handler', fan: 'fan', plenum: 'plenum', burns: 'burns', smoke: 'smoke' },
        },
        // b2
        {
          say: 'Ordinary non-plenum cable has a PVC jacket, a cheap plastic that gives off thick, toxic smoke when it burns. So fire codes, in the U.S. the National Electrical Code, require plenum-rated cable in plenum spaces. Its jacket resists burning, stops burning on its own, and makes far less smoke.',
          cues: { pvc: 'pvc', toxic: 'toxic', codes: 'codes', plenumrated: 'plenum-rated', resists: 'resists', less: 'less' },
        },
        // b3
        {
          say: 'There are three ratings to know, and they\'re printed right on the jacket. CMP, plenum, is allowed in air-handling spaces, and anywhere else. CMR, riser, goes in vertical shafts between floors, where fire mustn\'t climb from floor to floor, but never in a plenum. And CM, general purpose, goes only inside walls and ordinary spaces.',
          cues: { printed: 'printed', cmp: 'cmp', cmr: 'cmr', shafts: 'shafts', climb: 'climb', never: 'never', cmwall: 'cm', ordinary: 'ordinary' },
        },
        // b4
        {
          say: 'If you remember one rule from this scene, make it this one: it only goes one way. A higher rating can replace a lower one, never the reverse. Plenum cable can go anywhere; it just costs more, which is the only reason anyone buys the others. The same ratings exist for fiber, with their own markings, like OFNP for plenum-rated fiber.',
          cues: { rule: 'rule', way: 'way', replace: 'replace', reverse: 'reverse', anywhere: 'anywhere', costs: 'costs', others: 'others', fiber: 'fiber', ofnp: 'ofnp' },
        },
        // b5
        {
          say: 'So the quote changes. The desk run becomes plenum-rated Cat 6, CMP, and the annex fiber, which also lies in a wet conduit, becomes an indoor-outdoor cable that\'s also rated OFNP. It costs more, but it\'s the only legal choice for that space, and it goes on your Lab fourteen parts list.',
          cues: { q5: 'quote', changes: 'changes', cmp5: 'cmp', fib5: 'fiber', ofnp5: 'ofnp', legal: 'legal', fourteen: 'fourteen', wet: 'wet' },
          sfx: [['chime', 'legal']],
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: plenum-rated cable, CMP, is required in air-handling spaces, and a higher rating can always replace a lower one.' },
      ],
    },
    {
      id: 'wifi-bands',
      title: 'Three Wi-Fi bands',
      page: 'wifi',
      visual: {
        kind: 'anim',
        name: 'wifi-bands',
        apLabel: [['access point', 'access'], [' (AP)', 'aps']],
        callback: 'Does it move?',
        title: 'IEEE 802.11 · Wi-Fi',
        bands: [['2.4 GHz', 'four'], ['5 GHz', 'five'], ['6 GHz', 'six']],
        notToScale: 'not to scale',
        ghz: 'GHz = billions of waves / s',
        // b1: range rings, the wall, the room caption and the per-band range tags (phone: the legend lines)
        room: 'more room for wide channels',
        next: '→ next',
        ranges: [['2.4: longest range', 'longest'], ['5: faster, more channels', 'ch5'], ['6: fastest, cleanest, shortest range', 'cleanest']],
        rangesPhone: [['2.4: longest range', 'longest'], ['5: faster, more channels', 'ch5'], ['6: fastest, cleanest, shortest', 'cleanest']],
        // b1: the band blocks' dividers are the "slices" (channels); the wall is labelled
        slices: 'slices = channels',
        wall: 'wall',
        // b2: eleven 2.4 GHz channel arches (GuideDiagram.js channel-overlap maths), then the 5 GHz band as a road of
        // fixed width whose lanes widen (panel round 1: the analogy mapped, and kept apart from QSFP lanes)
        channels: '1 · 6 · 11 (U.S.)',
        road: 'the band = a road of fixed width',
        lane: 'wider channel = wider lane',
        fewer: 'fewer lanes fit',
        qsfp: ['≠ QSFP lanes', ': they don\'t add up for one device', ' · don\'t add up for one device'],
        // b3
        sixE: 'Wi-Fi 6E / Wi-Fi 7 only',
        // b3 (panel round 1): Brightwater's APs use 2.4 and 5 at once; the exam rule
        example: {
          exam: 'exam room', waiting: 'waiting room', corner: 'far corner', xray: 'X-ray', l24Phone: '2.4 GHz · through the wall',
          cue: [['On the exam: range / walls → 2.4', 'exam3'], [' · speed / crowding → 5 or 6', 'speed3']],
          cuePhone: [['range / walls → 2.4', 'exam3'], ['speed / crowding → 5 or 6', 'speed3']],
        },
      },
      beats: [
        // b0
        {
          say: 'Now the air, the answer to Dana\'s fourth question: does it move? Wi-Fi is defined by the IEEE\'s 802.11 family, and the boxes that send it are wireless access points, usually just called APs. Wi-Fi uses three radio bands: two point four, five, and six gigahertz. That\'s the same unit as a cable\'s frequency, hertz: here, billions of waves per second.',
          cues: { air: 'air', move: 'move', '80211': '802.11', access: 'access', aps: 'aps', three: 'three', four: 'four', five: 'five', six: 'six', billions: 'billions' },
        },
        // b1
        {
          say: 'The trade-off is physics. Lower frequencies travel farther and pass through walls better. Higher bands have far more room for wide channels, the slices a band is cut into, which you\'ll see next, so they carry more data, but they fade faster. So two point four has the longest range, five is faster with more channels, and six is the fastest and cleanest, with the shortest range.',
          cues: { farther: 'farther', walls: 'walls', room: 'room', lanes: 'slices', next: 'next', data: 'data', fade: 'fade', longest: 'longest', ch5: 'channels#2', cleanest: 'cleanest' },
        },
        // b2
        {
          say: 'Each band is divided into channels. On two point four, neighboring channels overlap, so only channels one, six and eleven can be used side by side without interfering. Think of the band as a road of fixed width. A wider channel is a wider lane: it carries more at once, but fewer lanes fit across the road. Unlike the QSFP lanes from earlier, these don\'t add up for one device.',
          cues: { divided: 'divided', overlap: 'overlap', eleven: 'eleven', wider: 'wider', highway: 'road', carries: 'carries', fewer: 'fewer', lane: 'lane', qsfp: 'qsfp', onedevice: 'device', think: 'think' },
        },
        // b3
        {
          say: 'And two point four is crowded: microwave ovens and Bluetooth live there too. Six gigahertz is new and empty, but only the newest devices, Wi-Fi 6E and Wi-Fi 7, which you\'ll meet in a moment, can use it. That\'s why Brightwater\'s access points use two point four and five at the same time: two point four reaches the far corner of the waiting room through the walls, and five carries the X-rays in the exam room next to the AP. On the exam, range or walls means two point four; speed or crowding means five or six.',
          cues: { crowded: 'crowded', microwave: 'microwave', bluetooth: 'bluetooth', empty: 'empty', '6e': '6e', moment: 'moment', aps3: 'access', time3: 'time', corner: 'corner', walls3: 'walls', xrays: 'x-rays', exam3: 'exam#2', speed3: 'speed' },
        },
      ],
    },
    {
      id: 'wifi-std',
      title: 'The 802.11 standards',
      short: '802.11 standards',
      page: 'wifi',
      visual: {
        kind: 'anim',
        name: 'wifi-table',
        // RowTable with band `slots` ("2.4 · 5 · 6"): each row's slots fill when it appears; ax's 6 slot fills dashed on «6e»
        headers: ['Standard', 'Name', 'Bands', 'Top speed'],
        slotNames: ['2.4', '5', '6'],
        rows: [
          { std: '802.11b', name: '—', bands: '2.4 only', slots: ['2.4'], speed: ['11 Mbps', 'eleven'], cue: '80211b', phone: ['802.11b', '2.4 GHz only · 11 Mbps'] },
          { std: '802.11a', name: '—', bands: '5 only', slots: ['5'], speed: ['54 Mbps', 'fiftyfour'], cue: '80211a', phone: ['802.11a', '5 GHz only · 54 Mbps'] },
          { std: '802.11g', name: '—', bands: '2.4 only', slots: ['2.4'], speed: ['54 Mbps', 'also'], cue: '80211g', arrowFrom: '80211a', arrowCue: 'bringing', phone: ['802.11g', '2.4 GHz only · 54 Mbps'] },
          { std: '802.11n', name: 'Wi-Fi 4', bands: '2.4 + 5', slots: ['2.4', '5'], speed: ['600 Mbps', 'hundred'], mimo: ['MIMO', 'mimo'], cue: '80211n', phone: ['802.11n · Wi-Fi 4', '2.4 + 5 GHz · 600 Mbps · MIMO'] },
          { std: '802.11ac', name: 'Wi-Fi 5', bands: '5 only', slots: ['5'], speed: ['≈ 6.9 Gbps', 'ac69'], note: ['(in the standard)', 'standard'], cue: '80211ac', phone: ['802.11ac · Wi-Fi 5', '5 GHz only · ≈ 6.9 Gbps'] },
          { std: '802.11ax', name: 'Wi-Fi 6', bands: '2.4 + 5', slots: ['2.4', '5'], speed: ['≈ 9.6 Gbps', 'point'], cue: '80211ax', sixE: { cue: '6e', bands: '2.4 + 5 (6E: + 6)', slot: '6', phone: ['802.11ax · Wi-Fi 6 / 6E', '2.4 + 5 (6E: + 6) · ≈ 9.6 Gbps'] }, phone: ['802.11ax · Wi-Fi 6', '2.4 + 5 GHz · ≈ 9.6 Gbps'] },
          { std: '802.11be', name: 'Wi-Fi 7', bands: '2.4 + 5 + 6', slots: ['2.4', '5', '6'], speed: ['tens of Gbps', 'tens'], cue: '80211be', phone: ['802.11be · Wi-Fi 7', '2.4 + 5 + 6 GHz · tens of Gbps'] },
        ],
        // b0: the lane (desktop y 470; phone y 586 / 622)
        letterTag: '802.11 + letter(s)',
        laneTitle: [['since 2018', 'eighteen'], ['Wi-Fi generations since 2018:', 'generation']],
        generations: [['Wi-Fi 4', 'g4'], ['5', 'g5'], ['6', 'g6'], ['7', 'g7']],
        box: 'Wi-Fi 6',
        boxSide: '802.11ax',
        oldest: 'oldest first',
        // b0 (panel round 1): the three buckets the learner sorts each standard into: [text, cue, delay after the cue]
        buckets: [['2.4 only', 'bucket', 0.6], ['5 only', 'bucket', 2.0], ['both', 'bboth', 0]],
        approx: '≈',
        // b3
        busy: 'busy rooms',
        // b4: the memory trick's tags
        trick: { fiveOnly: '5 only', twoOnly: '2.4 only', both: 'both', xWins: 'ax: the X wins → both', laptop: '2.4 only', ap: '5 GHz only' },
        // b5: the speed cautions (phone lane items replace each other)
        caution: { theoretical: 'theoretical max', real: 'real: ½ or less', compat: 'backward compatible', link: [['2.4 GHz', 'on24'], [' · g speeds (54 Mbps max)', 'speeds']] },
        cautionPhone: [['theoretical max · real: ½ or less', 'theoretical'], ['2.4 GHz · g speeds (54 max)', 'on24']],
        // b6: the exam room (Whiteboard card 4 docks)
        board: BOARD,
        dockCard: 'wifi',
        room: {
          ap: [['802.11n · Wi-Fi 4', 'apn'], ['Wi-Fi 6', 'buys']],
          xray: '40 MB',
          tablet: 'Wi-Fi 6',
          radio: '> 1 Gbps',
          cable: 'Cat 6a',
          port: 'multi-gig port (2.5G+)',
          // «Otherwise» (panel round 2): the counter-case instead of a "bottleneck" label beside the new port
          ghost: '1G port',
          cap: ['a 1G port would cap the AP', 'a 1G port caps the AP'],
          mbits: '≈ 320 megabits',
        },
        lab: { lab: 16, text: 'the laptop\'s Wi-Fi standard', cue: 'sixteen' },
      },
      beats: [
        // b0
        {
          say: 'Now the standards. Each one is 802.11 plus a letter or two, and since twenty eighteen the newer ones also have simple generation numbers, Wi-Fi 4, 5, 6 and 7, which is what you\'ll see on the box. Here\'s the ladder, oldest first. Listen hardest for the bands, because that\'s what the exam asks; as I go, sort each one into a bucket: two point four only, five only, or both. The speeds you only need roughly.',
          cues: { standards: 'standards', letter: 'letter', eighteen: 'eighteen', generation: 'generation', g4: '4', g5: '5', g6: '6', g7: '7', box: 'box', oldest: 'oldest', bands: 'bands', roughly: 'roughly', asks: 'asks', bucket: 'bucket', bboth: 'both' },
        },
        // b1
        {
          say: '802.11b: two point four gigahertz only, eleven megabits. 802.11a: five gigahertz only, fifty-four megabits. 802.11g: two point four only, also fifty-four, bringing those speeds to two point four.',
          cues: { '80211b': '802.11b', eleven: 'eleven', '80211a': '802.11a', fiftyfour: 'fifty-four', '80211g': '802.11g', also: 'also', bringing: 'bringing' },
        },
        // b2
        {
          say: '802.11n is Wi-Fi 4: both bands, up to six hundred megabits, and it added MIMO, several antennas sending at once. 802.11ac is Wi-Fi 5: five gigahertz only, up to about six point nine gigabits in the standard.',
          cues: { '80211n': '802.11n', nboth: 'both', hundred: 'hundred', mimo: 'mimo', '80211ac': '802.11ac', acband: 'five', ac69: 'nine', standard: 'standard' },
        },
        // b3
        {
          say: '802.11ax is Wi-Fi 6: both bands again, about nine point six gigabits, built for busy rooms. Wi-Fi 6E adds the six gigahertz band. And 802.11be, Wi-Fi 7, uses all three bands, at tens of gigabits.',
          cues: { '80211ax': '802.11ax', axboth: 'both', point: 'point', busy: 'busy', '6e': '6e', '80211be': '802.11be', tens: 'tens' },
        },
        // b4
        {
          say: 'Here\'s the memory trick for those bands. 802.11a and 802.11ac, the A and the A C, live on five only. The old pair, b and g, are two point four only. And 802.11n and 802.11ax, the ones with an N or an X, do both. Yes, ax starts with an A too, but the X wins. So a laptop that only speaks two point four will never even see a network broadcast only on five.',
          cues: { trick: 'trick', ra: '802.11a', rac: '802.11ac', a: 'a', b: 'b', g: 'g', n4: '802.11n', ax4: '802.11ax', both: 'both', xwins: 'x#2', laptop: 'laptop', see: 'see' },
        },
        // b5
        {
          say: 'Two cautions about that speed column. These are theoretical maximums, for the best device right next to the AP with nobody else around. Real throughput is often half or less, and everyone on a channel shares it. And Wi-Fi is backward compatible: an old 802.11g laptop still connects to a Wi-Fi 6 AP on two point four, but only at g speeds.',
          cues: { speed: 'speed', theoretical: 'theoretical', device: 'device', nobody: 'nobody', real: 'real', shares: 'shares', backward: 'backward', oldg: '802.11g', connects: 'connects', on24: 'four', speeds: 'speeds' },
        },
        // b6
        {
          say: 'So, the exam rooms. Today\'s access points are 802.11n, Wi-Fi 4, and a forty-megabyte X-ray, that\'s about three hundred twenty megabits, takes several seconds to open on a tablet. The vets\' tablets support Wi-Fi 6, so Dana buys Wi-Fi 6 APs. Each one can pass more than a gigabit to its clients, so she cables them with Cat 6a and plugs them into multi-gigabit switch ports, two point five gig or faster. Otherwise the port behind the AP becomes the bottleneck. In Lab sixteen, you\'ll read which standard the exam-room laptop\'s card speaks.',
          cues: { rooms: 'rooms', apn: '802.11n', fortymegabyte: 'forty-megabyte', tablets: 'tablets', buys: 'buys', gigabit: 'gigabit', '6a': '6a', faster: 'faster', otherwise: 'otherwise', port: 'port', bottleneck: 'bottleneck', sixteen: 'sixteen', mbits: 'megabits', multigig: 'multi-gigabit' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: 802.11a and 802.11ac never use two point four gigahertz, 802.11b and 802.11g never use five, and 802.11n and 802.11ax use both, with 6E adding six.' },
      ],
    },
    {
      id: 'sky',
      title: 'Cellular and satellite',
      short: 'Cellular, satellite',
      page: 'cellular-satellite',
      visual: {
        kind: 'anim',
        name: 'sky-links',
        // b0
        esim: 'eSIM',
        // b1: two rows, each growing on its words
        cellRows: [
          { text: '4G LTE', cue: '4g', adds: [[' · tens of Mbps', 'tens'], [' · 30–50 ms', 'fifty']] },
          { text: '5G', cue: '5g', adds: [[' · hundreds of Mbps', 'hundreds'], [' · less delay', 'less']] },
        ],
        lower: 'lower bands: most coverage',
        // b2 (Whiteboard card 3 docks: "Backup internet ✓", then "… · or: cellular ✓" on «picked»)
        board: BOARD,
        dockCard: 'backup',
        sharesNo: 'shares no cables',
        sameDay: 'running the same day · no digging',
        // b3–b7: OrbitView
        geo: { name: 'GEO', alt: '≈ 35,800 km', notToScale: 'not to scale', turns: 'turns with the Earth', fixed: 'fixed dish ✓' },
        call: { lag: '…', chip: 'call: lag …', talking: 'talking over each other' },
        guess: '?',
        counter: [['0 km', 'calculation'], ['35,800', 'request'], ['× 2', 'down'], ['× 4', 'reply'], ['≈ 143,000 km', 'fortythree'], ['÷ speed of light', 'light']],
        stopwatch: [['0 s', 'calculation'], ['≈ 0.48 s', 'half'], ['+ processing', 'processing'], ['≈ 600 ms', 'six']],
        legs: ['≈ 0.3 s there', '≈ 0.3 s back'],
        // panel round 1: the distance box stays a distance; the division by c is its own arrow / line; the phone gets
        // the payoff in the ground band
        calc: {
          up: 'up, down and back', upPhone: 'up, down, back', div: '÷ 300,000 km/s', alone: 'light alone',
          incl: 'incl. processing', each: '(each way, with processing)', payoff: '≈ 0.3 s there · ≈ 0.3 s back',
          talking: '→ talking over each other',
        },
        // b2: the small icons' labels
        labels: { tent: 'temporary site', van: 'mobile clinic', gauge: 'data cap' },
        legsPhone: ['0.3 s there', '+ 0.3 s back'],
        leo: { name: 'LEO', alt: '500–1,200 km', time: '≈ 25–60 ms' },
        rainFade: 'rain fade',
      },
      beats: [
        // b0
        {
          say: 'Wi-Fi covers a building. To connect a whole site, or something far from any cable, there are two more wireless options. The first is cellular: the same mobile networks phones use. A cellular router takes a SIM card from a carrier, or a built-in eSIM.',
          cues: { building: 'building', site: 'site', options: 'options', cellular: 'cellular', phones: 'phones', router: 'router', sim: 'sim', esim: 'esim' },
        },
        // b1
        {
          say: '4G LTE is widely available: typically tens of megabits, with about thirty to fifty milliseconds of delay. 5G is typically hundreds of megabits, with less delay. Its fastest bands, called millimeter wave, are very fast but short range and easily blocked, so most 5G coverage uses lower bands.',
          cues: { '4g': '4g', tens: 'tens', fifty: 'fifty', '5g': '5g', hundreds: 'hundreds', less: 'less', millimeter: 'millimeter', blocked: 'blocked', lower: 'lower' },
        },
        // b2
        {
          say: 'Cellular shines as a backup internet line, because it shares no cables with the main one; Dana could have picked it too, and a cellular router can be running the same day, with no digging. It\'s great for temporary sites and vehicles, like Brightwater\'s new mobile clinic, a van that visits farms. Just watch the data caps, and check the signal where the router will actually sit.',
          cues: { backup: 'backup', cables: 'cables', picked: 'picked', sameday: 'day', temporary: 'temporary', van: 'van', caps: 'caps', signal: 'signal' },
        },
        // b3
        {
          say: 'Where there\'s no cable and no cell signal, like a farm in the hills, a dish talks to a satellite. And how high that satellite orbits decides almost everything. A geostationary satellite, GEO, sits about thirty-five thousand eight hundred kilometers up, and it stays over one spot, so the dish can stay fixed.',
          cues: { sky0: 'where', farm: 'farm', dish: 'dish', orbits: 'orbits', geostationary: 'geostationary', kilometers: 'kilometers', spot: 'spot', fixed: 'fixed' },
        },
        // b4 (spoken guess G3, asked before the maths, answered in b5–b6)
        {
          say: 'Picture the vet in that van, on a video consult with the main clinic over a GEO dish. Before I do the math: what will she notice? Think about how far her words have to travel.',
          cues: { vet: 'vet', consult: 'consult', geo: 'geo', notice: 'notice', travel: 'travel' },
        },
        // b5
        {
          say: 'The delay. Here\'s why, so stay with me: it\'s the one calculation I\'ll ask you to follow today. A request goes up thirty-five thousand eight hundred kilometers, and back down to a ground station, and the reply makes the same trip back. That\'s about a hundred forty-three thousand kilometers. Even at the speed of light, that takes nearly half a second before any processing, so real round trips are about six hundred milliseconds or more.',
          cues: { delay: 'delay', calculation: 'calculation', request: 'request', down: 'down', reply: 'reply', fortythree: 'forty-three', light: 'light', half: 'half', processing: 'processing', six: 'six' },
        },
        // b6
        {
          say: 'So every time she finishes a sentence, more than half a second passes before she hears the other end start to answer, and they keep talking over each other. Notice you didn\'t need to know anything about the dish or the modem; the distance alone told you. That\'s the habit to keep. The fix is a low Earth orbit service, LEO: satellites only about five hundred to twelve hundred kilometers up, so the round trip drops to about twenty-five to sixty milliseconds.',
          cues: { sentence: 'sentence', hears: 'hears', talking: 'talking', distance: 'distance', instinct: 'habit', fix: 'fix', leo: 'leo', hundred: 'hundred', drops: 'drops', twentyfive: 'twenty-five', notice6: 'notice', dish6: 'dish' },
        },
        // b7
        {
          say: 'LEO satellites race across the sky in minutes, so a service needs a large fleet of them, and the dish tracks them automatically. Both kinds need a clear view of the sky, and heavy rain or snow can weaken the signal, which is called rain fade. So the van uses 5G near town, and a LEO dish on its roof out at the farthest farms.',
          cues: { race: 'race', fleet: 'fleet', tracks: 'tracks', clear: 'clear', rain: 'rain', fade: 'fade', town: '5g', roof: 'roof' },
        },
        // b8 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam, the two numbers to keep: GEO, about six hundred milliseconds round trip; LEO, about twenty-five to sixty milliseconds. GEO sits about thirty-five thousand eight hundred kilometers up; LEO orbits much lower.' },
      ],
    },
    {
      id: 'final',
      title: 'Dana\'s whiteboard, done',
      short: 'The whiteboard, done',
      page: 'compare',
      visual: {
        kind: 'anim',
        name: 'media-final',
        board: BOARD,
        // b0–b2: each card's answer lines type on their cues; the ✓ lands on `tick`
        answers: {
          exam4: { lines: [['Cat 5 + broken pair', 'broken'], ['→ Cat 6', 'recabled']], tick: 'gigabit' },
          annex: { lines: [['single-mode · LC', 'ceiling'], ['LR · plenum', 'ceiling']], tick: 'ceiling' },
          backup: { lines: [['RG-6 · F-type', 'rg6'], ['→ cable modem', 'modem']], tick: 'modem', stubs: 'digger' },
          wifi: { lines: [['Wi-Fi 6 · Cat 6a', '6a']], tick: '6a' },
        },
        // b1: card 2 grows into the complete AnnexMap (the board fades to 0 while it's up); spec labels type on the map
        annex: ANNEX_LABELS,
        annexLabels: [['cable', 'singlemode'], ['panels', 'lc'], ['optics', '10gbaselr'], ['ceiling', 'plenumrated'], ['deskRun', 'plenumrated']],
        // b3: FiveQs light in turn, then fold; the distance ladder, then the two pills
        fiveQs: FIVE_QS,
        fiveCues: ['far', 'fast', 'nearby', 'move', 'costs'],
        ladder: [
          { text: 'twisted pair · 100 m', cue: 'copper' },
          { text: 'DAC · a few m', cue: 'dac' },
          { text: 'multimode · 100s of m', phone: 'multimode · 100s m', cue: 'multimode' },
          { text: 'single-mode · km', cue: 'sm3' },
        ],
        match: 'then: match end to end',
        environment: 'environment beats price',
        envIcons: [{ icon: 'bolt', cue: 'noise', caption: 'fiber · STP' }, { icon: 'ceiling', cue: 'plenum' }, { icon: 'line', cue: 'bk3' }],
        // b2 (panel round 1): the van story closes on its own small card
        van: { title: 'Mobile clinic van', lines: [['5G near town', 'van'], ['LEO dish at farms', 'leo'], ['not GEO: ½ s delay', 'geo']] },
      },
      beats: [
        // b0
        {
          say: 'Let\'s close the loop on Dana\'s whiteboard. Exam room four: a Cat 5 run with a broken pair, re-cabled with Cat 6, and up at a gigabit.',
          cues: { loop: 'loop', four: 'four', broken: 'broken', recabled: 're-cabled', gigabit: 'gigabit' },
        },
        // b1
        {
          say: 'The annex: single-mode fiber in the conduit, LC connectors at both patch panels, a 10GBASE-LR SFP+ optic in each switch, and plenum-rated cable wherever it crosses the return-air ceiling.',
          cues: { annex: 'annex', singlemode: 'single-mode', lc: 'lc', '10gbaselr': '10gbase-lr', plenumrated: 'plenum-rated', ceiling: 'ceiling' },
        },
        // b2
        {
          say: 'The backup line: cable internet, RG-6 coax with an F-type connector into a cable modem, from a different company over different cables, so one digger is very unlikely to cut both lines. And the exam rooms: Wi-Fi 6 access points, cabled with Cat 6a. And the van: 5G near town, and a LEO dish at the farthest farms, because GEO\'s half-second delay would wreck a video call.',
          cues: { backup: 'backup', rg6: 'rg-6', modem: 'modem', company: 'company', cables: 'cables', digger: 'digger', rooms: 'rooms', '6a': '6a', van: 'van', leo: 'leo', geo: 'geos' },
        },
        // b3
        {
          say: 'And notice how Dana decided every one: how far, how fast, what\'s nearby, does it move, and what it costs. Distance decides most choices: twisted pair a hundred meters, a DAC a few, multimode hundreds, single-mode kilometers. Then match everything end to end. And let the environment overrule the price: fiber or shielded cable near electrical noise, plenum cable in air spaces, a different medium for a backup line.',
          cues: { notice: 'notice', far: 'far', fast: 'fast', nearby: 'nearby', move: 'move', costs: 'costs', distance: 'distance', copper: 'twisted', dac: 'dac', multimode: 'multimode', sm3: 'single-mode', match: 'match', environment: 'environment', noise: 'noise', plenum: 'plenum', bk3: 'backup', done: 'line' },
          sfx: [['chime', 'done']],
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
        rowCues: ['p', 'l14', 'l15', 'l16', 'quiz', 'next'],
        previewRows: true,
        pagesDesc: [['Day 1: pages 1–6', 'day1'], ['Day 2: pages 7–12', 'day2']],
        // `next: { desc }` types the next row's description on «shapes» (desktop and phone), not with the row on «next»
        lineCues: { l14: { desc: 'd14', opens: 'o14' }, l15: { desc: 'd15', opens: 'o15' }, l16: { desc: 'd16', opens: 'o16' }, next: { desc: 'shapes' } },
        // homework only: each lab row carries its day (overrides the intro's LAB_DESC_1_5)
        labDesc: {
          'ch1-5-across-the-parking-lot': 'Day 2 · Fiber to the annex',
          'ch1-5-the-backup-line': 'Day 3 · The coax backup line',
          'ch1-5-reading-the-nameplates': 'Day 3 · Speeds and Wi-Fi',
        },
        // component change 8: `sub` with a phone form, pulsed on «three#2→days»
        sub: { d: 'Before the next chapter · about 3½ hours over 3 days', p: 'About 3½ hours · 3 days' },
        subCue: 'days',
        rowDesc: {
          quiz: { d: 'Day 3 · covers every page', p: ['Day 3 · covers every page', '80% finishes the chapter'] },
          next: { d: 'Network Topologies, Architectures, and Types', p: 'Topologies: from star to spine and leaf' },
        },
        // component change 8 (v3): types "(Lab 13)" onto Lab 14's SECOND description line (line index 1) on «thirteen»;
        // desktop (one description line, so it types right-aligned under "opens …") reads "(Lab 13 · Keeping Watch)",
        // typed on «Watch→kw» (the two words are adjacent in the narration)
        descAppend: { l14: { d: ['(Lab 13 · Keeping Watch)', 'kw', 1], p: ['(Lab 13)', 'thirteen', 1] } },
        // rowPulse { cueKey: rowCueKey }: b0 «connectors» the pages description pulses, b1 «first» the Lab 14 row, b3
        // «eighty» the quiz row's "80% finishes the chapter", «there» the next row glows once
        // panel round 1: «row» pulses the first row (every row opens its steps) and «tap» the Lab 14 row
        rowPulse: { connectors: 'p', first: 'l14', hwrow: 'p', tap: 'l14', eighty: 'quiz', there: 'next' },
        rowGlyphs: { next: [['star-topo', 'stars'], ['spine-leaf', 'spine']] },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is about three and a half hours, so spread it over three days. Day one: read pages one to six: the copper, the coax, the fiber, and its connectors.',
          cues: { class: 'class', p: 'homework', days: 'three#2', day1: 'six', connectors: 'connectors' },
        },
        // b1
        {
          say: 'Day two: pages seven to twelve, then Lab fourteen, Across the Parking Lot, about forty-five minutes. You\'ll run fiber to the annex, and write the real parts list. It opens the file you saved at the end of Lab thirteen, Keeping Watch; if you don\'t have it, do that lab first. Every row in the homework list under this video opens its steps, so tonight, tap Lab fourteen.',
          cues: { day2: 'twelve', l14: 'fourteen', d14: 'fiber', o14: 'opens', thirteen: 'thirteen', kw: 'watch', first: 'first', hwrow: 'row', hwsteps: 'steps', tap: 'tap' },
        },
        // b2
        {
          say: 'Day three: Lab fifteen, The Backup Line, about forty minutes, connects the cable modem over coax. It opens Lab fourteen\'s file. Then Lab sixteen, Reading the Nameplates, about thirty-five minutes: a survey of every link, wired and wireless. It opens Lab fifteen\'s file. Then take the chapter quiz.',
          cues: { l15: 'fifteen', d15: 'coax', o15: 'opens', l16: 'sixteen', d16: 'survey', o16: 'opens#2', quiz: 'quiz' },
        },
        // b3
        {
          say: 'Score eighty percent, and chapter one point five is done. Next class is chapter one point six: the shapes networks are built in, from stars to spine and leaf. I\'ll see you there.',
          cues: { eighty: 'eighty', next: 'next', shapes: 'shapes', stars: 'stars', spine: 'spine', there: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_1_5
