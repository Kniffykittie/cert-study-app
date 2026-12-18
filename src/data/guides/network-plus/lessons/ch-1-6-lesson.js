// Narrated video lesson for chapter 1.6 (network topologies, architectures, and types). ONE video (one class, not
// parts). An ORIGINAL script written for listening, in the teacher voice, following the version 2 template documented at
// the top of ch-1-1-lesson.js.
//
// SOURCE OF TRUTH: the approved video plan, docs/video-plans/network-plus-1-6.md (APPROVED v3, 2026-12-13). Every `say`
// is copied from the plan's SAY lines word for word (exam pins included), and every cue from its SHOW / Phone lines
// («word» → key = the word lower-cased without punctuation, «word#2» = its second occurrence in the beat, «word→key» =
// an explicit key; normWord drops "/" and "-", so «0/1» is the cue word "01" and «north-south» is "northsouth"). Change
// the plan first, then this file; the `// bN` comment above each beat is the plan's beat label. `visual` holds the
// on-screen text and the per-scene data the plan specifies (table rows, whiteboard cards, lab strips, class-plan
// options…), so the scene builders read it from here; geometry (coordinates, slots, lanes) stays in the components, as
// the plan's "Shared drawings" section gives it. Tuples are [text, cueKey] (the text appears on that cue) unless a
// comment says otherwise; `{ d, p }` = desktop and phone forms where they differ.
// New animation components (plan "Shared drawings" + "New components"): src/components/guide/lessonAnims/np-1-6.js
// (BrightMap, FourQs, SiteBox, ShapeNet, MeshRing, TierStack, Fabric, LoopTri, FlowView, Ladder and the story glyphs),
// np-1-6a.js (open … p2p), np-1-6b.js (mesh … hybrid), np-1-6c.js (tiers … loops) and np-1-6d.js (fabric-math …
// final); the plan's "Component changes" section lists the Whiteboard `deck`, FourQs, Glyph, class-plan `descAppend`
// list and BrightMap `starRing` changes.
//
// Story: last Saturday at ten past nine every desk at Brightwater went dark at once, the kennel annex too: SW1's power
// supply died, one part with no backup, and the network's shape carried the failure everywhere. The outage goes on
// Dana's whiteboard beside three jobs: a new contractor who needs a map (the only diagram is a year-old photo of the
// whiteboard), the merger with North and South (two links or three?), and Riverside's new data center ("why spine and
// leaf?"). One idea under all four (the network's shape, its topology) and four questions every shape answers (what
// breaks, what it costs, how it grows, how you troubleshoot it). Each card is solved where its idea is taught: the
// outage in star b3 (keep the star; a spare + a UPS), the contractor's map across cdp and hybrid (let CDP draw it, then
// name every shape and mark its SPOFs), the merger in clinics b4 (full mesh, three links, survives HQ going down),
// Riverside in fabric-math b4 (equal, short paths built for east-west). Payoff in final: all four cards ticked, the four
// questions ticked, "the chapter in one breath" ladder, and two traps fixed. Three spoken guesses, each answered aloud in
// the next beat (pauses stay off, so no `predict` objects): clinics b6 → b7 (G1), tier-walk b3 → b4 (G2), loops b3 → b4
// (G3).
//
// Scenes (22, 138 beats, ≈ 5,176 words, one part): open (shape-open) · title (title-icons) · map (part-map, single part)
// · plan (class-plan intro) · shape (shape-views, exam pin) · cdp (cdp-walk) · star (star-spof) · hub-spoke (hub-spoke,
// exam pin) · p2p (p2p-links) · mesh (mesh-count, exam pin) · clinics (tri-clinics) · hybrid (hybrid-names) · tiers
// (tier-stack, exam pin) · tier-walk (tier-walk) · collapsed (collapsed-core) · spine-leaf (fabric, exam pin) · loops
// (loop-storm) · fabric-math (fabric-grow) · flows (flow-compass) · microseg (microseg, exam pin) · final (shape-final)
// · homework (class-plan homework). Labs 17–19 (network-plus-guide.js) are named in the class plan and homework rows, and
// pointed at in class with the shared two-line LabStrip (cdp b6 desktop, clinics b5, fabric-math b5) or a top-lane chip
// (cdp b6 phone, hybrid b3, flows b7); no lab pins. Sound effects: only the plan's five chimes (star `impact`, clinics
// `between`, hybrid `room`, fabric-math `done`, final `done`). Not recorded yet: no audio module and no marks file
// (lessons.js registers the bare lesson as a draft).

export const CHAPTER_1_6_MAP = {
  chapter: 'Chapter 1.6 · Topologies and architectures',
  parts: [
    {
      title: 'Shapes, designs, and flows',
      // replaced with the recorded length after recording (the part-map shows it on the map scene's «class→mins» cue)
      minutes: 32,
      items: ['Physical vs logical, and CDP', 'Star and hub and spoke', 'Point to point', 'Full and partial mesh', 'Hybrid', 'Access, distribution, core', 'Collapsed core', 'Spine and leaf', 'North-south and east-west'],
    },
  ],
}

// Lab ids (network-plus-guide.js) and their intro class-plan descriptions (≤ 30 characters, plan "Class plan rows");
// the homework has its own labDesc with each lab's day
export const LAB_DESC_1_6 = {
  'ch1-6-draw-the-map': 'Map the clinic with CDP',
  'ch1-6-three-clinics': 'Hub and spoke, then mesh',
  'ch1-6-spine-and-leaf': 'Build a small fabric',
}

// Dana's whiteboard (plan "Shared drawings · Whiteboard", Component change 1: the `deck` prop REPLACES np-1-5's
// WB_CARDS). `fault` = the sub is a live fault (red) until the card is ticked; `sub` is one line or a list of lines
// (card 3 has two; its second fades at the start of final b2: Whiteboard `subO`); `pSub` = the phone sub; `photo` /
// `film` / `rack` = the card's small story glyphs (card 2's tilted polaroid with its amber "last year" tag, card 4's
// X-ray film and rack); `dock` = the full-size one-line chip while a scene works on the card (`dockFault` = the part
// drawn in red); `dockAlt` = an in-between dock text; `dockDone` = the ticked chip; `answer` = final's two answer lines
// (phone ≤ 19 characters a line).
const BOARD_CARDS = [
  { id: 'outage', title: 'Saturday outage', sub: 'all desks went dark', fault: true, dock: 'Saturday · all desks dark', dockFault: 'all desks dark', dockDone: 'Saturday outage ✓', answer: ['star: SW1 = SPOF', '→ spare + UPS'] },
  { id: 'contractor', title: 'New contractor', sub: 'starts next week', pSub: 'map by next week', photo: { tag: 'last year' }, dock: 'New contractor · next week', dockAlt: 'New contractor · hybrid', dockDone: 'New contractor ✓ · hybrid', answer: ['stars, links, a hub', 'hybrid, SPOFs found'] },
  { id: 'merger', title: 'Merger', sub: ['North + South', '2 links or 3?'], dock: 'Merger · 2 links or 3?', dockDone: 'Merger ✓ · full mesh', answer: ['full mesh: 3 links', 'survives HQ down'] },
  { id: 'riverside', title: 'Riverside', sub: 'why spine and leaf?', film: true, rack: true, dock: 'Riverside · why spine and leaf?', dockDone: 'Riverside ✓ · equal paths', answer: ['equal paths, ECMP', 'built for east-west'] },
]
const BOARD = { tab: 'Dana’s whiteboard', deck: BOARD_CARDS }

// The four questions every shape answers (plan "FourQs", Component change 2): icon kinds for the component's small
// glyphs + the row text; `compact` = the folded badge, `fold` = final b5's ticked fold
const FOUR_QS = {
  rows: [
    { icon: 'gap', text: 'What breaks?' },
    { icon: 'coin', text: 'What does it cost?' },
    { icon: 'node-plus', text: 'How does it grow?' },
    { icon: 'magnifier', text: 'How to troubleshoot?' },
  ],
  compact: '4 questions',
  fold: '4 questions ✓',
}

// The BrightMap's device labels (plan "Addresses and names"; on-screen form, which the subtitles match). The cable modem
// reads "modem" on the phone.
const BRIGHT_LABELS = {
  BackupISP: 'BackupISP', ISP: 'ISP', Cloud: 'Cloud', modem: { d: 'cable modem', p: 'modem' }, R1: 'R1', WebHost: 'WebHost',
  SW1: 'SW1', ClinicFiber: 'ClinicFiber', AnnexSW: 'AnnexSW', FrontDesk: 'FrontDesk', ExamRoom: 'ExamRoom', Records: 'Records',
  ExamAP: 'ExamAP', KennelPC: 'KennelPC', annex: { d: 'kennel annex', p: 'annex' },
}

const LESSON_1_6 = {
  id: 'np-1-6',
  version: 2,
  title: 'The Shape of a Network',
  blurb: 'Physical and logical topologies, discovering a network with CDP and LLDP, star and hub and spoke, point to point, full and partial mesh, hybrid, the three-tier model, collapsed core, spine and leaf, and north-south and east-west traffic, as Dana works through her whiteboard.',
  minutes: 32,
  readyCheck: [
    {
      q: 'A company wants a full mesh between seven sites. How many links does it need?',
      options: {
        A: '14',
        B: '21',
        C: '42',
        D: '49',
      },
      answer: 'B',
      explain: {
        A: 'That\'s seven times two. Each site needs a link to the six others, not two.',
        B: 'Right. Seven times six is forty-two link ends, and every link has two ends, so forty-two divided by two: twenty-one.',
        C: 'That\'s seven times six, every link counted twice. Halve it: twenty-one.',
        D: 'That\'s seven times seven. A site doesn\'t need a link to itself, and every link has two ends.',
      },
      rewatch: 'mesh',
    },
    {
      q: 'Two branches each link only to head office. How does a file get from one branch to the other?',
      options: {
        A: 'Straight across, branch to branch',
        B: 'Up to head office and back out to the other branch',
        C: 'It can\'t, until a branch-to-branch link is added',
        D: 'Through the nearest other branch',
      },
      answer: 'B',
      explain: {
        A: 'In hub and spoke there is no branch-to-branch link. Each branch has one link, to the hub.',
        B: 'Right. That\'s hairpinning: the traffic goes up to the hub and back out again.',
        C: 'It can get there, just the long way: through the hub.',
        D: 'Branches link only to the hub, never to each other.',
      },
      rewatch: 'hub-spoke',
    },
    {
      q: 'In the three-tier model, which layer routes between VLANs and applies the access lists?',
      options: {
        A: 'Access',
        B: 'Distribution',
        C: 'Core',
        D: 'Spine',
      },
      answer: 'B',
      explain: {
        A: 'Access is where end devices plug in: PoE, VLAN assignment, and port security.',
        B: 'Right. Distribution is where policy lives: access lists, quality of service, and routing between VLANs.',
        C: 'The core carries as little policy as possible, so nothing slows the traffic down.',
        D: 'Spine is a layer of spine and leaf, a data-center design, not of the three-tier model.',
      },
      rewatch: 'tiers',
    },
    {
      q: 'A spine-and-leaf fabric has five leaves and four spines. How many leaf-to-spine cables does it need?',
      options: {
        A: '9',
        B: '10',
        C: '20',
        D: '36',
      },
      answer: 'C',
      explain: {
        A: 'That adds them. Every leaf connects to every spine, so multiply.',
        B: 'That\'s the mesh formula on five. Leaves never link to leaves, so it\'s just leaves times spines.',
        C: 'Right. Every leaf to every spine: five leaves times four spines, twenty cables.',
        D: 'That\'s the mesh formula on all nine switches. Leaves never link to leaves, and spines never link to spines.',
      },
      rewatch: 'fabric-math',
    },
    {
      q: 'A web server queries a database server in the same data center. Which traffic flow is that?',
      options: {
        A: 'North-south',
        B: 'East-west',
        C: 'Hairpinning',
        D: 'Point to point',
      },
      answer: 'B',
      explain: {
        A: 'North-south crosses the edge, like a user reaching a server from outside.',
        B: 'Right. Server to server inside the data center stays inside: east-west.',
        C: 'Hairpinning is branch traffic going up to a hub and back out, in hub and spoke.',
        D: 'Point to point is a link shape, not a direction of traffic.',
      },
      rewatch: 'flows',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'Saturday, every desk dark',
      short: 'Every desk dark',
      noIntro: true,
      page: 'topology-why',
      visual: {
        kind: 'anim',
        name: 'shape-open',
        labels: BRIGHT_LABELS,
        // b0: the media tags from 1.5's map (all fade together on «step»)
        mediaTags: [['Cat 6', 'cable'], ['fiber', 'cable'], ['coax', 'cable'], ['1 Gbps', 'speed'], ['802.11n', 'standard']],
        mediaOut: 'step',
        // the clock chip (dock lane): "Saturday" → "Sat 9:10" → + " · every desk down" (the second half red)
        clock: [['Saturday', 'saturday'], ['Sat 9:10', 'nine']],
        clockDown: [' · every desk down', 'once'],
        // b1: end devices go `offline` (powered, cut off) one by one; the annex column together on «kennel»
        offline: [[['FrontDesk'], 'freezes'], [['ExamRoom'], 'drops'], [['Records'], 'records'], [['ExamAP'], 'wifi'], [['ClinicFiber', 'AnnexSW', 'KennelPC'], 'kennel']],
        // b2: SW1 goes `dark` (unpowered) with the red fault tag (desktop `left` slot; phone top lane, replacing the clock)
        fault: { d: 'power supply failed', p: 'SW1: power supply failed', cue: 'supply' },
        // b2: SW1's five downstream links flash red in turn on «hangs» (not R1–SW1); ✓ on the devices still up on «nothing»
        downLinks: ['FrontDesk', 'ExamRoom', 'Records', 'ExamAP', 'ClinicFiber'],
        stillUp: ['R1', 'ISP', 'Cloud'],
        // b3–b4: the map shrinks into card 1 on «whiteboard»; per-card cues (plan open b3–b4)
        board: BOARD,
        cardCues: {
          outage: { title: 'whiteboard' },
          outlines: 'three',
          contractor: { title: 'contractor', sub: 'starts', photo: 'photo', tag: 'year' },
          merger: { title: 'merging', sub: 'north', sub2: 'card3' },
          riverside: { title: 'riverside', film: 'xrays', rack: 'data', sub: 'spine' },
        },
        // b5: the right-panel heading, then FourQs slots and rows on their words
        heading: [['The network’s shape', 'underneath'], ['= its topology', 'topology']],
        headingPhone: [['The network’s shape', 'underneath'], ['The network’s shape = its topology', 'topology']],
        decides: ['What the shape decides', 'decides'],
        fourQs: FOUR_QS,
        rowCues: ['breaks', 'costs', 'grows', 'troubleshoot'],
        // b6: the rows fold into the "4 questions" badge; ↺ circles it
        foldCue: 'keep',
        loopCue: 'every',
      },
      beats: [
        // b0
        {
          say: 'Last class, you mapped every link in the clinic: its cable, its speed, its standard. Today we step back and look at the shape all those links make together. Because last Saturday, that shape cost Brightwater a morning.',
          cues: { mapped: 'mapped', cable: 'cable', speed: 'speed', standard: 'standard', step: 'step', shape: 'shape', together: 'together', saturday: 'saturday', morning: 'morning' },
        },
        // b1
        {
          say: 'At ten past nine, the front desk is booking a patient when the screen freezes. Then the exam room\'s PC drops. Then the records server, the Wi-Fi, and even the kennel annex across the parking lot. Every desk, all at once.',
          cues: { nine: 'nine', booking: 'booking', freezes: 'freezes', drops: 'drops', records: 'records', wifi: 'wi-fi', kennel: 'kennel', parking: 'parking', once: 'once' },
        },
        // b2
        {
          say: 'Dana finds the cause in a minute: one box. SW1\'s power supply died, and every device that hangs off SW1 went down with it. Nothing else was broken. One part failed, with no backup, and the shape of the network carried that failure to every desk.',
          cues: { cause: 'cause', box: 'box', supply: 'supply', hangs: 'hangs', nothing: 'nothing', failed: 'failed', backup: 'backup', hull: 'shape', desk: 'desk' },
        },
        // b3
        {
          say: 'That outage goes on Dana\'s whiteboard, next to three more jobs this month. Next week a new contractor starts, and the only network diagram is a photo of this whiteboard from last year.',
          cues: { whiteboard: 'whiteboard', three: 'three', contractor: 'contractor', starts: 'starts', photo: 'photo', year: 'year' },
        },
        // b4
        {
          say: 'Brightwater is merging with two other clinics, North and South: link them with two lines, or three? And Riverside Animal Hospital, which will store our X-rays, has just rebuilt its data center as something called spine and leaf.',
          cues: { merging: 'merging', north: 'north', card3: 'three', riverside: 'riverside', xrays: 'x-rays', data: 'data', spine: 'spine' },
        },
        // b5
        {
          say: 'Four jobs, one idea underneath all of them: the network\'s shape, which is called its topology. And the shape decides four things: what breaks when one part fails, what it costs, how it grows, and how you troubleshoot it.',
          cues: { jobs: 'four', underneath: 'underneath', topology: 'topology', decides: 'decides', breaks: 'breaks', costs: 'costs', grows: 'grows', troubleshoot: 'troubleshoot' },
        },
        // b6
        {
          say: 'Keep those four questions in mind. I\'ll ask them of the first shapes, and then you\'ll start asking them yourself.',
          cues: { keep: 'keep', every: 'first', again: 'yourself' },
        },
      ],
    },
    {
      id: 'title',
      title: 'The Shape of a Network',
      noIntro: true,
      visual: { kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 1.6', title: 'The Shape of a Network', sub: 'Topologies, architectures, and traffic flows.', icons: ['star-topo', 'switch', 'router', 'spine-leaf', 'server', 'cloud'] },
      beats: [
        // b0
        {
          say: 'This is chapter one point six: network topologies, architectures, and types, meaning the ways traffic flows through them.',
          cues: { almost: 'topologies' },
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
        ...CHAPTER_1_6_MAP,
        current: 0,
        previewCue: 'preview',
        minutesCue: 'mins',
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7', 'i8', 'i9'],
        // b0's aside: one text at a time (each replaces the one before), all out on b1's «basics→out». ★ here = "how this
        // class works", and the aside's own words say so (plan map)
        tags: [
          { text: 'fewer names to memorize', cue: 'names', out: 'pictures', at: [896, 452], anchor: 'end', pAt: [270, 580], pAnchor: 'middle', c: 'var(--text-primary)' },
          { text: '+ more pictures to understand', cue: 'pictures', out: 'draw', at: [896, 452], anchor: 'end', pAt: [270, 580], pAnchor: 'middle', c: 'var(--text-primary)' },
          { text: '★ draw it', cue: 'draw', out: 'break', at: [896, 452], anchor: 'end', pAt: [270, 580], pAnchor: 'middle', c: 'var(--text-primary)' },
          { text: '★ draw it, then break it', cue: 'break', out: 'out', at: [896, 452], anchor: 'end', pAt: [270, 580], pAnchor: 'middle', c: 'var(--text-primary)' },
        ],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map for today: one class. Compared with last time, there are fewer names to memorize and more pictures to understand, so I\'ll draw every shape, and then break it.',
          cues: { here: 'map', mins: 'class', preview: 'compared', names: 'names', pictures: 'pictures', draw: 'draw', break: 'break' },
        },
        // b1
        {
          say: 'First the basics, physical and logical, then the shapes: star and hub and spoke, point to point, mesh, and hybrid. Then the designs built from them: the three tiers of a campus, the collapsed core, and spine and leaf. And last, which way the traffic flows.',
          cues: { out: 'basics', i1: 'logical', i2: 'spoke', i3: 'point', i4: 'mesh', i5: 'hybrid', i6: 'tiers', i7: 'collapsed', i8: 'leaf', i9: 'flows' },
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
        rowCues: ['today', 'p', 'l17', 'l18', 'l19', 'quiz'],
        // NO chainCue: only Lab 17 continues a saved file; Labs 18 and 19 start new, empty files (plan "Class plan rows")
        labSlots: { cue: 'three', numCue: 'order' },
        labDesc: LAB_DESC_1_6,
        lineCues: { l17: { desc: 'd17', opens: 'o17' }, l18: { desc: 'd18', opens: 'o18' }, l19: { desc: 'd19', opens: 'o19' } },
        // the quiz row's sub ("80% finishes the chapter") waits for «eighty»
        subCues: { quiz: 'eighty' },
        // desktop lab rows are taller so the two right-hand lines clear the moving progress bar at the row's bottom edge
        heights: { d: [54, 54, 64, 64, 64, 54] },
      },
      beats: [
        // b0
        {
          say: 'And here\'s how it works. This video is today\'s class. Afterwards, your homework is the chapter\'s ten pages.',
          cues: { today: 'video', p: 'ten' },
        },
        // b1
        {
          say: 'Then three labs in Packet Tracer. Lab seventeen, Draw the Map, opens your file from the last chapter and lets the devices map the clinic for you. Lab eighteen, Three Clinics, starts a new file: hub and spoke, then mesh. Lab nineteen, Spine and Leaf, starts another new file and builds a small model of Riverside\'s data center. Then the chapter quiz, where eighty percent finishes the chapter.',
          cues: { three: 'three', order: 'packet', l17: 'seventeen', o17: 'opens', d17: 'devices', l18: 'eighteen', o18: 'starts', d18: 'hub', l19: 'nineteen', o19: 'another', d19: 'builds', quiz: 'quiz', eighty: 'eighty' },
        },
      ],
    },
    {
      id: 'shape',
      title: 'Physical and logical',
      page: 'topology-why',
      visual: {
        kind: 'anim',
        name: 'shape-views',
        labels: BRIGHT_LABELS,
        // b0: two empty pills on «two», then their texts; the T boundary draws on «lan»; "edge" right of R1 on «wan»
        pills: {
          lan: { d: [['LAN', 'lan'], ['LAN: local area network', 'local']], p: [['LAN', 'lan'], ['LAN: local area', 'local']] },
          wan: { d: [['WAN', 'wan'], ['WAN: wide area network', 'wide']], p: [['WAN', 'wan'], ['WAN: wide area', 'wide']] },
        },
        glow: [[['SW1'], 'switch'], [['FrontDesk', 'ExamRoom'], 'pcs'], [['Records'], 'servers'], [['ISP', 'Cloud', 'BackupISP'], 'apart']],
        edgeTag: ['edge', 'wan'],
        rentedTag: ['rented line', 'rented'],
        // b1: two tabs replace the pills
        tabs: [['Physical', 'phys'], ['Logical', 'logic']],
        tabsCue: 'tabs',
        flowPath: ['FrontDesk', 'SW1', 'R1', 'ISP', 'WebHost'],
        // b2: the physical path R1 → ISP → Cloud with hop pills "1" / "2", then the tunnel; the `tun` slot's lines
        hopPills: ['1', '2'],
        tun: [[['', 'chapter 1.3'], 'three'], [['direct', 'neighbors'], 'neighbors'], [['logically', '1 link'], 'link']],
        // b3: the VLAN star (ShapeNet: a switch, six PCs; desktop one row, phone two columns staff | guest)
        vlanStar: {
          star: ['physical star', 'star'],
          groups: [{ tag: 'staff', cue: 'staff', vlan: 'staff VLAN' }, { tag: 'guest', cue: 'guest', vlan: 'guest VLAN' }],
          vlanCue: 'vlans',
          router: { d: 'only through a router', p: ['only through', 'a router'], cue: 'router' },
          unchanged: ['cables unchanged ✓', 'cable'],
          check: { d: '→ check the logical setup', p: 'check: logical setup', cue: 'check' },
        },
      },
      beats: [
        // b0
        {
          say: 'First, two words you\'ll hear all day. A LAN, a local area network, covers one site you control: the clinic\'s switch, its PCs, its servers. A WAN, a wide area network, links sites that are far apart, usually over lines rented from a provider.',
          cues: { two: 'two', lan: 'lan', local: 'local', switch: 'switch', pcs: 'pcs', servers: 'servers', wan: 'wan', wide: 'wide', apart: 'apart', rented: 'rented' },
        },
        // b1
        {
          say: 'A topology is the shape those links make, and every network has two of them. The physical topology is how the cables actually run: which port plugs into which. The logical topology is how the data actually flows.',
          cues: { topology: 'topology', tabs: 'two', phys: 'physical', cables: 'cables', port: 'port', logic: 'logical', flows: 'flows' },
        },
        // b2
        {
          say: 'Here\'s where they differ. Physically, R1 reaches the cloud through ISP\'s router and the internet. But the VPN tunnel you built in chapter one point three makes R1 and the cloud\'s router direct neighbors. Logically, that\'s one link.',
          cues: { differ: 'differ', physically: 'physically', internet: 'internet', vpn: 'vpn', three: 'three', neighbors: 'neighbors', logically: 'logically', link: 'link' },
        },
        // b3
        {
          say: 'A second example, closer to home. Six PCs plugged into one switch are a physical star. Split them into a staff network and a guest network, called VLANs, and logically they become two networks that can only reach each other through a router. And not one cable moved. So when two VLANs can\'t talk, check the logical setup before the cables.',
          cues: { second: 'second', six: 'six', star: 'star', staff: 'staff', guest: 'guest', vlans: 'vlans', twonets: 'two', router: 'router', cable: 'cable', check: 'check' },
        },
        // b4 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam, read the scenario\'s verbs. If it describes how things are cabled, it\'s asking about the physical topology. If it describes how data travels, it\'s the logical one.' },
      ],
    },
    {
      id: 'cdp',
      title: 'Let the devices draw the map',
      short: 'CDP draws the map',
      page: 'topology-why',
      visual: {
        kind: 'anim',
        name: 'cdp-walk',
        labels: BRIGHT_LABELS,
        board: BOARD,
        dockCard: 'contractor',
        dockCue: 'contractors',
        // b0: the tag lines in the cleared bottom band (phone: the LLDP line wraps onto a third line)
        tagLines: {
          cdp: [['CDP', 'cdp'], ['CDP: Cisco Discovery Protocol', 'discovery']],
          lldp: [['standard:', 'standard'], ['LLDP', 'lldp'], ['LLDP: Link Layer Discovery Protocol', 'link']],
          lldpPhone: [['standard:', 'standard'], ['LLDP', 'lldp'], [['LLDP: Link Layer', 'Discovery Protocol'], 'link']],
        },
        // b1: R1's announcement chip (KIT Chip) builds word by word; the tag lines become the timers
        announce: [['R1', 'name'], ['R1 · 2911', 'model'], ['R1 · 2911 · Gig 0/0', 'port']],
        timers: [['CDP: every 60 s', 'sixty'], ['LLDP: every 30 s', 'thirty']],
        prompt: ['>_', 'command'],
        // b2–b4: SW1's neighbor table (RowTable in the bottom band). Platform / Capability are the chapter's simplified
        // strings; plan "For the build" 1: copy Packet Tracer's real strings at build time (or caption "(simplified)").
        sw1Table: {
          prompt: ['SW1# show cdp neighbors', 'type'],
          headers: ['Device ID', 'Local Intrfce', 'Capability', 'Platform', 'Port ID'],
          headersPhone: ['Device ID · Local Intrfce · Cap', 'Platform · Port ID'],
          headerCue: 'lists',
          rows: [
            { cells: ['R1', 'Gig 0/1', 'R', '2911', 'Gig 0/0'], phone: ['R1 · Gig 0/1 · R', '2911 · Gig 0/0'], cue: 'directly' },
            { cells: ['ClinicFiber', 'Fas 0/5', 'S', 'PT-Switch', 'Fas 0/1'], phone: ['ClinicFiber · Fas 0/5 · S', 'PT-Switch · Fas 0/1'], cue: 'runs' },
          ],
        },
        // b2: every "Gig" / "Fas" glows on «gigfas»; the key (desktop dock lane right part; phone top lane, swapping
        // with the dock chip for 2.5 s)
        gigKey: { d: [['Gig = Gigabit Ethernet', 'gigabit'], [' · Fas = Fast Ethernet', 'fast']], p: [['Gig = Gigabit', 'gigabit'], [' · Fas = Fast', 'fast']] },
        // b3: map port tags as each cell rings
        portTags: [['Gig 0/1', 'my'], ['Gig 0/0', 'own'], ['Fas 0/5', 'fa05']],
        // b4: Capability + Platform fade for the beat; amber words after the two headers (phone: the header words glow)
        mine: ['mine', 'mine'],
        theirs: ['theirs', 'theirs'],
        minePhone: ['Local Intrfce', 'Port ID'],
        // b5
        noCdp: ['no CDP here', 'nocdp'],
        macTag: { d: 'MAC table · chapter 1.1', p: ['MAC table', 'chapter 1.1'], cue: 'ch11' },
        // b6: the walk (marker hops R1 → ISP → ClinicFiber) and R1's table
        r1Table: {
          prompt: 'R1# show cdp neighbors',
          cue: 'again',
          rows: [
            { cells: ['SW1', 'Gig 0/0', 'S', '2960', 'Gig 0/1'], phone: ['SW1 · Gig 0/0 · S', '2960 · Gig 0/1'] },
            { cells: ['ISP', 'Gig 0/1', 'R', '2911', 'Gig 0/0'], phone: ['ISP · Gig 0/1 · R', '2911 · Gig 0/0'] },
          ],
        },
        walk: [['R1', 'hop'], ['ISP', 'walking'], ['ClinicFiber', 'walking']],
        // desktop: the LabStrip (two-line) with the desk row faded; phone: a top-lane chip instead
        lab: { lab: 17, text: 'let CDP draw the clinic’s map', cue: 'hop', pulse: 'seventeen', phoneChip: 'Lab 17 · let CDP draw the map' },
        // b7: the provider-link habit
        softwareChip: ['R1 · 2911 · IOS 15', 'software'],
        insideTag: { d: 'inside: handy', p: 'inside: OK ✓', cue: 'inside' },
        offTag: { d: ['no cdp enable', 'on G0/1 and G0/2'], p: ['no cdp enable', 'on G0/1', 'and G0/2'], cue: 'cmd7' },
      },
      beats: [
        // b0
        {
          say: 'Now the contractor\'s problem: a network with no diagram. You don\'t have to guess. Cisco devices run CDP, the Cisco Discovery Protocol, and most vendors, Cisco included, also support a vendor-neutral standard that does the same job: LLDP, the Link Layer Discovery Protocol.',
          cues: { contractors: 'contractor\'s', diagram: 'diagram', guess: 'guess', cdp: 'cdp', discovery: 'discovery', vendors: 'vendors', standard: 'standard', lldp: 'lldp', link: 'link' },
        },
        // b1
        {
          say: 'Every minute or so, each switch and router announces its name, its model, and the port it\'s using to whatever is plugged into it: CDP every sixty seconds, LLDP every thirty. Good to know, but the command matters more than the timers.',
          cues: { minute: 'minute', announces: 'announces', name: 'name', model: 'model', port: 'port', plugged: 'plugged', sixty: 'sixty', thirty: 'thirty', command: 'command' },
        },
        // b2
        {
          say: 'So on SW1 you type show cdp neighbors, and it lists every directly connected device that runs CDP. Gig and Fas in the port names are short for Gigabit Ethernet and Fast Ethernet.',
          cues: { sw1: 'sw1', type: 'type', lists: 'lists', directly: 'directly', runs: 'runs', gigfas: 'gig', gigabit: 'gigabit', fast: 'fast' },
        },
        // b3
        {
          say: 'Read each row as a sentence, with SW1 speaking. R1, a 2911 router, is plugged into my port Gig 0/1, on its own port Gig 0/0. ClinicFiber, a switch, is on my port Fas 0/5.',
          cues: { sentence: 'sentence', speaking: 'speaking', r1row: 'r1', router: 'router', my: '0/1', own: '0/0', clinicfiber: 'clinicfiber', switch: 'switch', fa05: '0/5' },
        },
        // b4
        {
          say: 'The part people mix up is whose port is whose. The local interface column is mine. Port ID is the neighbor\'s.',
          cues: { mixup: 'mix', mine: 'mine', theirs: 'neighbor\'s' },
        },
        // b5
        {
          say: 'Notice who\'s missing: the PCs, the records server, and this simple access point. None of them runs CDP here, so you find them from the switch\'s MAC address table, from chapter one point one, or by following the cables.',
          cues: { missing: 'missing', pcs: 'pcs', access: 'access', nocdp: 'runs', mac: 'mac', ch11: 'chapter', cables: 'cables' },
        },
        // b6
        {
          say: 'Then you hop to R1 and ask again, and keep walking, device by device, until the whole map is drawn. That\'s Lab seventeen.',
          cues: { hop: 'hop', again: 'again', walking: 'walking', drawn: 'drawn', seventeen: 'seventeen' },
        },
        // b7
        {
          say: 'One habit to take with you. CDP tells anyone on the link your model and software version. Inside the clinic that\'s handy. On the links to the internet providers, it\'s free information for an attacker, so in that lab you\'ll switch it off on R1\'s two provider-facing ports. The command is no cdp enable, typed on each of those ports.',
          cues: { habit: 'habit', anyone: 'anyone', software: 'software', inside: 'inside', providers: 'providers', attacker: 'attacker', off: 'off', cmd7: 'command' },
        },
      ],
    },
    {
      id: 'star',
      title: 'The star and its weak point',
      short: 'The star',
      page: 'star',
      visual: {
        kind: 'anim',
        name: 'star-spof',
        labels: BRIGHT_LABELS,
        board: BOARD,
        // b0: the BrightMap `starRing` morph (Component change 8) on «star»; tags in the `top` slot / phone top lane
        ringCue: 'star',
        starTag: ['star', 'star'],
        closetTag: ['network closet', 'closet'],
        flash: [[['FrontDesk', 'ExamRoom'], 'pc'], [['Records'], 'server'], [['ExamAP'], 'access']],
        // b1–b2: FourQs callback chips (the chip's text changes on each cue)
        chips: [['4 questions', 'questions'], ['What does it cost?', 'cost'], ['How does it grow?', 'grow'], ['How to troubleshoot?', 'troubleshoot'], ['What breaks?', 'breaks']],
        costAnswer: { d: '1 port + 1 cable per device', p: '1 port + 1 cable each', cue: 'little' },
        stillSpof: ['still a SPOF', 'stillspof'],
        fourQs: FOUR_QS,
        newPc: { label: 'new PC', tag: '+1 cable', cue: 'pluscable' },
        // b2: card 1 docks on «saturday»; the SPOF definition in the `left` slot / phone `pLeft`
        dockCard: 'outage',
        dockCue: 'saturday',
        noBackup: ['no backup', 'backup'],
        spofTag: [[['single point', 'of failure'], 'single'], ['(SPOF)', 'spof']],
        // b3: Dana's fix on the map; the dock chip ticks on «impact» (chime)
        keepTag: ['keep the star', 'no'],
        spare: ['spare', 'shelf'],
        ups: ['UPS', 'ups'],
        dockDone: 'impact',
        // b4: the word "hub"
        hubWarn: [['⚠ the word hub', 'caution'], ['hub = the center', 'name']],
        switchTag: ['star: a switch at the center', 'switch'],
      },
      beats: [
        // b0
        {
          say: 'Let\'s name the most common shape of all: the star. Every device connects to one central device, and to nothing else. Almost every wired office is a physical star: each PC, server, and access point has its own cable back to a switch in the network closet.',
          cues: { shape: 'shape', star: 'star', central: 'central', else: 'else', pc: 'pc', server: 'server', access: 'access', cable: 'cable', closet: 'closet' },
        },
        // b1
        {
          say: 'Now our four questions. What does a star cost? Very little: one switch port and one cable per device. How does it grow? Easily: a new device is one more cable. How do you troubleshoot it? Easily too: a bad cable takes down only the device on it.',
          cues: { questions: 'questions', cost: 'cost', little: 'little', grow: 'grow', pluscable: 'cable#2', troubleshoot: 'troubleshoot', bad: 'bad', only: 'only' },
        },
        // b2
        {
          say: 'And what breaks? Its one weakness is the center. If SW1 fails, everything on it is cut off, which is exactly what happened last Saturday. A part that everything else depends on, with no backup, is called a single point of failure, or SPOF.',
          cues: { breaks: 'breaks', center: 'center', fails: 'fails', cut: 'cut', saturday: 'saturday', depends: 'depends', backup: 'backup', single: 'single', spof: 'spof' },
        },
        // b3
        {
          say: 'So did Dana change the shape? No. A star is still the right design for desks. She kept a spare switch on the shelf, so a dead switch is a quick swap, and put SW1 on a UPS, an uninterruptible power supply, so a short power cut can\'t take it down either. Same shape, and SW1 is still a single point of failure, but the impact is much smaller.',
          cues: { keep: 'shape', no: 'no', desks: 'desks', spare: 'spare', shelf: 'shelf', swap: 'swap', ups: 'ups', uninterruptible: 'uninterruptible', powercut: 'cut', stillspof: 'single', impact: 'impact' },
          sfx: [['chime', 'impact']],
        },
        // b4
        {
          say: 'One word of caution. In chapter one point one, a hub was an old device that repeats every signal out of every other port. In a topology name, hub just means the device in the middle. A modern star has a switch at its center.',
          cues: { caution: 'caution', hub: 'hub', repeats: 'repeats', name: 'name', middle: 'middle', switch: 'switch' },
        },
      ],
    },
    {
      id: 'hub-spoke',
      title: 'Hub and spoke',
      page: 'star',
      visual: {
        kind: 'anim',
        name: 'hub-spoke',
        // SiteBoxes: HQ (label to its right) and Branch 1–4 (Branch 1 and 2 are the TOP pair, so the hairpin is a V)
        sites: { hq: 'Head office', branches: ['Branch 1', 'Branch 2', 'Branch 3', 'Branch 4'] },
        topTag: [['hub and spoke', 'hub']],
        hqLabel: [['Head office = hub', 'head']],
        // b2: HQ's label gains " · SPOF" in amber (phone: an amber "SPOF" left of HQ)
        hqSpof: { d: ' · SPOF', p: 'SPOF', cue: 'hubspof' },
        bottomTags: [['hairpinning', 'hairpinning'], ['10 branches → 10 links', 'ten'], ['hairpin: 2 links, not 1', 'long']],
        chips: [['What does it cost?', 'cost'], ['What breaks?', 'breaks']],
        fourQs: FOUR_QS,
        // b3: the long way's cost
        delayTag: ['+ delay', 'delay'],
        callChips: [['in', 'in'], ['out', 'out']],
        bandwidthTag: { d: [['uses head office’s bandwidth', 'bandwidth'], ['for traffic not its own', 'isnt']], p: [['uses head office’s bandwidth', 'bandwidth'], ['for traffic not its own', 'isnt']] },
        // b4: the airline analogy (SiteBox kind 'airport'); b5: where it breaks
        airline: { cities: ['small city', 'cities'], hub: ['hub airport', 'hubair'], change: ['change planes', 'changing'], stranded: ['stranded', 'strands'] },
        partialTag: [['hub and spoke →', 'turns'], ['hub and spoke → partial mesh', 'partial'], ['(page 4)', 'minutes']],
      },
      beats: [
        // b0
        {
          say: 'Now scale the star up to a whole company, and it gets a new name: hub and spoke. Head office is the hub. Each branch office is a spoke, with one link back to the hub, and nothing else.',
          cues: { star: 'star', company: 'company', hub: 'hub', head: 'head', branch: 'branch', links: 'spoke#2', link: 'link', else: 'else' },
        },
        // b1
        {
          say: 'Each branch reaches head office directly. But when Branch 1 needs Branch 2, the traffic goes up to the hub and back out again. Network people call that hairpinning.',
          cues: { directly: 'directly', b1: '1', b2: '2', up: 'up', back: 'back', hairpinning: 'hairpinning' },
        },
        // b2
        {
          say: 'What does it cost? Very little: ten branches need only ten links. And what breaks? The hub. It\'s a single point of failure for the whole company, and branch-to-branch traffic always takes the long way round.',
          cues: { cost: 'cost', ten: 'ten', breaks: 'breaks', hubspof: 'hub', co2: 'company', branchtobranch: 'branch-to-branch', long: 'long' },
        },
        // b3
        {
          say: 'Why does the long way matter on the job? A video call between two branches picks up extra delay. And the hub\'s links carry that call twice, once in and once out, using head-office bandwidth for traffic that isn\'t even for head office.',
          cues: { matter: 'matter', video: 'video', delay: 'delay', twice: 'twice', in: 'in', out: 'out', bandwidth: 'bandwidth', isnt: 'isn\'t' },
        },
        // b4
        {
          say: 'Airlines fly the same way. Small cities each have flights to one hub airport, so getting from one small city to another means changing planes at the hub. And a snowstorm at the hub strands everybody.',
          cues: { airlines: 'airlines', cities: 'cities', hubair: 'hub', changing: 'changing', snowstorm: 'snowstorm', strands: 'strands' },
        },
        // b5
        {
          say: 'Here\'s where the analogy breaks. A passenger can buy a direct flight. A branch can\'t, unless someone adds a link between two branches, and that turns the design into a partial mesh, which you\'ll meet in a few minutes.',
          cues: { analogy: 'breaks', direct: 'direct', cant: 'can\'t', adds: 'adds', turns: 'turns', partial: 'partial', minutes: 'minutes' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: CompTIA lists star and hub and spoke as one item, so a question may use either name for the same shape. In everyday use, star usually means a LAN around a switch, and hub and spoke a WAN around a central site.' },
      ],
    },
    {
      id: 'p2p',
      title: 'Point to point',
      page: 'point-to-point',
      visual: {
        kind: 'anim',
        name: 'p2p-links',
        labels: BRIGHT_LABELS,
        wanTag: ['point to point', 'point'],
        fibTag: [['point to', 'point'], 'fiber'],
        tunTag: [['logical', 'point to point'], 'logically'],
        // b2: the three-pair strip (map faded out)
        pairs: [
          { kind: 'leased', tag: ['leased line', 'carrier'], bill: ['$ / month', 'month'] },
          { kind: 'routers', tag: ['router to router', 'pointtopoint'] },
          { kind: 'bridge', tag: ['wireless bridge', 'antennas'] },
        ],
        // b3
        oneWay: ['one way out', 'choose'],
        chips: [['How to troubleshoot?', 'troubleshoot'], ['What breaks?', 'weakness']],
        fourQs: FOUR_QS,
        // b4: the /30 address strip (one caption that changes), then /31
        strip30: { tag: '/30', boxes: ['.0', '.1', '.2', '.3'], words: ['network', 'R1', 'ISP', 'broadcast'], reserved: ['2 reserved', 'reserved'], usable: ['2 usable', 'usable'], ends: [['R1 .1', 'each'], ['ISP .2', 'each']] },
        strip31: { tag: '/31', boxes: ['.0', '.1'], cue: '31' },
        mathTag: ['chapter 1.7', 'math'],
        // b5: the backup line is cabled but R1 has no route through it yet (no traffic on it)
        backupTag: [['backup', 'line'], 'backup'],
        needsRoute: { d: [['needs a route', 'learns'], [' (2.1)', 'ch21']], p: [[['needs a', 'route'], 'learns'], [['needs a', 'route (2.1)'], 'ch21']] },
        ispSpof: ['SPOF', 'single'],
      },
      beats: [
        // b0
        {
          say: 'The simplest shape of all: one link between exactly two devices, and nothing else on it. That\'s point to point. You\'ve already built several.',
          cues: { simplest: 'simplest', link: 'link', two: 'two', nothing: 'nothing', point: 'point', several: 'several' },
        },
        // b1
        {
          say: 'R1\'s link to its internet provider. The fiber across the parking lot to the annex. And the VPN tunnel to the cloud: physically it crosses the internet, but logically its two ends are directly connected.',
          cues: { provider: 'provider', fiber: 'fiber', annex: 'annex', tunnel: 'tunnel', physically: 'physically', logically: 'logically', connected: 'connected' },
        },
        // b2
        {
          say: 'Out in the world, companies join two sites with a leased line: a private circuit rented from a carrier, and billed every month whether it\'s busy or idle. Routers inside a network are linked with point-to-point links too. And buildings that can see each other but can\'t easily be cabled are often joined by a wireless bridge: two directional antennas aimed precisely at each other.',
          cues: { world: 'world', leased: 'leased', carrier: 'carrier', month: 'month', idle: 'idle', routers: 'routers', pointtopoint: 'point-to-point', buildings: 'buildings', cabled: 'cabled', wireless: 'wireless', directional: 'directional', antennas: 'antennas' },
        },
        // b3
        {
          say: 'Why use it? There\'s nothing to share and no one else to choose: whatever one end sends goes to the other. It\'s also the easiest link to troubleshoot, because there are only two ends to check.',
          cues: { share: 'share', choose: 'choose', other: 'other', troubleshoot: 'troubleshoot', ends: 'two' },
        },
        // b4
        {
          say: 'A link with only two devices needs only two addresses. That\'s why your ISP links used a /30: a block of four addresses where the first and last are set aside, so exactly two are usable, one for each end. A /31 is a block of just two, both usable. Chapter one point seven shows why.',
          cues: { two4: 'two', subnet: 'addresses', '30': '/30', four: 'four', network: 'first', broadcasts: 'last', reserved: 'aside', usable: 'usable', each: 'each', '31': '/31', skips: 'just', both: 'both', math: 'why#2' },
        },
        // b5
        {
          say: 'And the weakness: if that one link fails, the two ends are cut off. The fix is a second, independent link, like the backup cable line you built last chapter. But R1 doesn\'t use it on its own yet; you\'ll set that up in chapter two point one, so for now, ISP is still a single point of failure.',
          cues: { weakness: 'weakness', fails: 'fails', cut: 'cut', second: 'second', backup: 'backup', learns: 'yet', ch21: 'chapter#2', single: 'single' },
        },
      ],
    },
    {
      id: 'mesh',
      title: 'Full and partial mesh',
      short: 'Mesh',
      page: 'mesh',
      visual: {
        kind: 'anim',
        name: 'mesh-count',
        // MeshRing: four routers labelled on «routers»
        labels: ['A', 'B', 'C', 'D'],
        fullTag: [['full mesh', 'full'], ['full mesh · most redundant', 'redundancy']],
        hopPill: ['1 hop', 'hop'],
        chip: ['What does it cost?', 'catch'],
        fourQs: FOUR_QS,
        // b1–b2: the worked lines (phone: one line that grows)
        worked: { d: [['4 × 3 = 12 link ends', 'twelve'], ['÷ 2', 'divided'], ['÷ 2 = 6 links', 'six']], p: [['4 × 3 = 12 link ends', 'twelve'], ['4 × 3 = 12 link ends ÷ 2', 'divided'], ['4 × 3 = 12 link ends ÷ 2 = 6 links', 'six']] },
        // b3: the formula (its brackets drawn clearly), its sub and the memorize tag (★ = "to memorize", its words say so)
        formula: ['n × (n − 1) ÷ 2', 'formula'],
        formulaSub: ['n = number of devices', 'devices'],
        memorize: ['★ everyone × everyone else, ÷ 2', 'memorize'],
        // b4: growth (RowTable; the rings re-lay out at 5 / 10 / 20 nodes, no labels at 10 and 20)
        growth: {
          headers: ['Devices', 'Links', 'Ports each'],
          rows: [
            { cells: ['5', '10', '4'], phone: '5 → 10 links · 4 each', cue: 'five' },
            { cells: ['10', '45', '9'], phone: '10 → 45 · 9 each', cue: 'fortyfive' },
            { cells: ['20', '190', '19'], phone: '20 → 190 · 19 each', cue: 'hundred' },
          ],
          bracket: ['× 4+', 'quadruples'],
          kept: { d: [['full mesh: kept for', 'kept'], ['a few critical devices', 'important'], [': core routers', 'core']], p: [['kept for a few', 'kept'], ['kept for a few: core routers', 'core']] },
        },
        // b5: the partial example (five big sites on a pentagon + three small branches)
        partial: {
          tag: { d: [['partial mesh:', 'partial'], ['links where they matter', 'matter']], p: [['partial mesh:', 'partial'], ['partial mesh: where they matter', 'matter']] },
          dataCenters: ['data center', 'data'],
          offices: ['office', 'offices'],
          branch: 'branch',
          balance: [['resilience', 'compromise'], ['cost', 'cost']],
          wans: ['most real WANs', 'wans'],
        },
        // b6: wireless mesh (four access points in a row)
        wireless: { wired: ['wired', 'cable'], slower: ['slower each hop', 'drops'] },
      },
      beats: [
        // b0
        {
          say: 'In a mesh, devices have more than one path to each other, so traffic can route around a failure. In a full mesh, every device has a direct link to every other one: the most redundancy you can get, and every pair is one hop apart.',
          cues: { mesh: 'mesh', path: 'path', failure: 'failure', full: 'full', direct: 'direct', redundancy: 'redundancy', hop: 'hop' },
        },
        // b1
        {
          say: 'The catch is the number of links. Let\'s count with four routers: A, B, C, and D. Each one needs a link to the other three. Four times three is twelve link ends.',
          cues: { catch: 'catch', count: 'count', routers: 'routers', d: 'd', three: 'three', twelve: 'twelve' },
        },
        // b2
        {
          say: 'But every link has two ends. The A to B link is counted once from A, and again from B. So twelve divided by two: six links.',
          cues: { ends: 'ends', once: 'once', again: 'again', divided: 'divided', six: 'six' },
        },
        // b3
        {
          say: 'That\'s the formula: n times one less than n, divided by two, where n is the number of devices. To memorize it: everyone times everyone else, then halve it, because each link has two ends.',
          cues: { formula: 'formula', less: 'less', two: 'two', devices: 'devices', memorize: 'memorize', halve: 'halve', ends3: 'ends' },
        },
        // b4
        {
          say: 'And watch how fast it grows. Five devices need ten links. Ten devices need forty-five. Twenty need a hundred ninety. Going from ten sites to twenty more than quadruples the links, which is why full mesh is kept for a few very important devices, like the core routers of a big network.',
          cues: { grows: 'grows', five: 'five', fortyfive: 'forty-five', hundred: 'hundred', quadruples: 'quadruples', kept: 'kept', important: 'important', core: 'core' },
        },
        // b5
        {
          say: 'A partial mesh adds extra links only where they matter. A company might link its two data centers and its three biggest offices to each other, and give each small branch one link to the nearest big site. It\'s the compromise between full mesh\'s resilience and hub and spoke\'s low cost, and it\'s what most real WANs look like.',
          cues: { partial: 'partial', matter: 'matter', data: 'data', offices: 'offices', other: 'other', branch: 'branch', compromise: 'compromise', cost: 'cost', wans: 'wans' },
        },
        // b6
        {
          say: 'The same idea works over radio: it\'s how home mesh Wi-Fi kits work. Access points relay traffic to each other, so only one or two need a cable. The trade-off: each relay hop usually sends the same data again over the same air, so speed drops with each hop away from the wired one.',
          cues: { radio: 'radio', home: 'home', relay: 'relay', only: 'only', cable: 'cable', tradeoff: 'trade-off', resend: 'again', drops: 'drops', wired: 'wired' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: full mesh needs n times one less than n, divided by two, links. Practice it with four, five, and six devices.' },
      ],
    },
    {
      id: 'clinics',
      title: 'Two links or three?',
      page: 'mesh',
      visual: {
        kind: 'anim',
        name: 'tri-clinics',
        board: BOARD,
        dockCard: 'merger',
        dockCue: 'merger',
        sites: { hq: 'HQ (Brightwater)', north: 'North', south: 'South' },
        // the link counter pill: its text is REPLACED on each cue (desktop ≤ 2 lines of ≤ 12 characters; phone one line)
        counter: [
          { d: ['links: 2'], p: 'links: 2', cue: 'count' },
          { d: ['+1 link'], p: '+1 link', cue: 'one' },
          { d: ['3 × 2 ÷ 2'], p: '3 × 2 ÷ 2', cue: 'divided' },
          { d: ['3 × 2 ÷ 2', '= 3 links'], p: '3 × 2 ÷ 2 = 3 links', cue: 'links' },
          { d: ['3 sites:', '3 links'], p: '3 sites: 3 links', cue: 'lot' },
          { d: ['20 sites:'], p: '20 sites:', cue: 'twenty' },
          { d: ['20 sites:', '190 links'], p: '20 sites: 190 links', cue: 'ninety', warn: true },
          { d: ['20 sites →', 'partial mesh'], p: '20 → partial mesh', cue: 'partial' },
        ],
        // the traceroute card (LogLines, 360 wide on desktop); addresses on screen only, never spoken
        trace: {
          first: [['North# traceroute 10.2.0.1', 'trace'], ['1  172.16.1.1  (HQ)', 'hop1'], ['2  172.16.2.2  (South)', 'hop2']],
          ping: [['North# ping 10.2.0.1', 'reach'], ['.....', 'reach'], ['Success rate is 0 percent', 'all', 'fault']],
          again: [['North# traceroute 10.2.0.1', 'again'], ['1  172.16.3.2  (South)', 'again']],
        },
        hopsTags: [['2 hops', 'hops'], ['1 hop', 'hop']],
        hqSpof: ['SPOF', 'single'],
        newLinkTag: ['+1 link', 'extra'],
        dockDone: 'between',
        lab: { lab: 18, text: 'hub and spoke, then mesh', cue: 'eighteen', sub: 'new file · trace it, power off HQ, add a link' },
        // b6–b7: spoken guess G1 (six regional offices)
        turn: { pill: ['your turn', 'turn'], ring: 6, q: ['? links', 'q'], slot: ['6 × ? ÷ 2', 'work'], hint: '★ everyone × everyone else ÷ 2' },
        answer: [['6 × 5', 'five'], ['6 × 5 = 30', 'thirty'], ['6 × 5 = 30 ÷ 2', 'div2'], ['6 × 5 = 30 ÷ 2 = 15 links', 'fifteen']],
        centre15: ['15', 'fifteen'],
        trapTag: ['30 = every link counted twice', 'trap'],
      },
      beats: [
        // b0
        {
          say: 'Now Dana\'s merger. Brightwater becomes head office, HQ, with the two other clinics, North and South. Hub and spoke needs two links: HQ to North, and HQ to South.',
          cues: { merger: 'merger', hq: 'hq', north: 'north', south: 'south', count: 'two#2', ln: 'north#2', ls: 'south#2' },
        },
        // b1
        {
          say: 'Trace from North to South\'s network, and the path goes North, HQ, South: two hops, a hairpin through head office.',
          cues: { trace: 'trace', path: 'path', hop1: 'hq', hop2: 'south', hops: 'hops', hairpin: 'hairpin' },
        },
        // b2
        {
          say: 'Now the storm hits the hub. Power off HQ, and North can\'t reach South at all. Head office is a single point of failure.',
          cues: { storm: 'storm', power: 'power', reach: 'reach', all: 'all', single: 'single' },
        },
        // b3
        {
          say: 'Full mesh adds one link: North straight to South. Three sites, three times two, divided by two: three links.',
          cues: { full: 'full', one: 'one', straight: 'straight', sites: 'sites', divided: 'divided', links: 'links' },
        },
        // b4
        {
          say: 'Trace again, and North reaches South in one hop. Power off HQ again, and North and South keep talking over their own link. For one extra link, the hub stopped being a single point of failure between them.',
          cues: { again: 'again', hop: 'hop', power2: 'power', talking: 'talking', extra: 'extra', between: 'between' },
          sfx: [['chime', 'between']],
        },
        // b5
        {
          say: 'You\'ll build both designs in Lab eighteen and watch the trace change. With three sites, one more link buys a lot. With twenty, a full mesh would cost a hundred ninety links, and a partial mesh would make far more sense.',
          cues: { eighteen: 'eighteen', trace5: 'trace', lot: 'lot', twenty: 'twenty', ninety: 'ninety', partial: 'partial' },
        },
        // b6 (spoken guess G1, answered in b7)
        {
          say: 'Here\'s one for you. A company wants a full mesh between six regional offices. How many links? Remember: everyone times everyone else, then halve it.',
          cues: { turn: 'one', six: 'six', q: 'links', work: 'remember' },
        },
        // b7
        {
          say: 'Six times five is thirty, divided by two: fifteen. If you remembered to halve it, you dodged the trap answer, thirty.',
          cues: { five: 'five', thirty: 'thirty', div2: 'divided', fifteen: 'fifteen', halve: 'halve', trap: 'trap' },
        },
      ],
    },
    {
      id: 'hybrid',
      title: 'What real networks look like',
      short: 'Hybrid',
      page: 'hybrid',
      visual: {
        kind: 'anim',
        name: 'hybrid-names',
        labels: BRIGHT_LABELS,
        board: BOARD,
        dockCard: 'contractor',
        dockCue: 'contractors',
        // b0: three glyphs join with "+" into "hybrid"
        glyphs: [['star-topo', 'p2p', 'mesh'], 'rarely'],
        hybridWord: ['hybrid', 'hybrid'],
        // b1–b2: every shape named in its BrightMap slot (lint b2 first: every slot filled at once)
        names: [
          { slot: 'left', text: 'star', pText: 'star', cue: 'desks', hull: 'sw1' },
          { slot: 'annexTag', text: 'star', pText: 'star', cue: 'annex', hull: 'annex' },
          { slot: 'fib', text: ['point to', 'point'], cue: 'fiber' },
          { slot: 'wanL', text: 'point to point', cue: 'provider' },
          { slot: 'wanM', text: ['point to', 'point'], cue: 'modem' },
          { slot: 'isp', text: 'hub and spoke', cue: 'hub', hull: 'isp' },
          { slot: 'tun', text: ['logical', 'point to point'], cue: 'tunnel' },
        ],
        spokes: [['R1', 'linking'], ['WebHost', 'webhost'], ['Cloud', 'cloud']],
        // b3: the whole map is a hybrid; the SPOF tags (amber); the Lab 17 chip
        hybridTag: { d: ['hybrid', 'whole'], p: ['New contractor · hybrid', 'whole'] },
        dockDone: 'room',
        spofs: [
          { at: 'SW1', d: 'SPOF', p: 'SW1: SPOF', cue: 'spof1' },
          { at: 'R1', d: 'SPOF', p: 'SPOF', cue: 'spof2' },
          { at: 'ISP', d: 'SPOF', p: 'SPOF', cue: 'spofisp' },
          { at: 'fiber', d: 'SPOF', p: 'SPOF', cue: 'spoffib' },
        ],
        spofsPulse: 'spofs',
        labChip: ['Lab 17 · mark every SPOF', 'seventeen'],
        // b4–b6: the pet-supply chain (ShapeNet replacing the map)
        chain: {
          head: 'head office',
          dc: 'data center',
          stores: ['… 40 stores', 'forty'],
          star: ['star', 'switch'],
          hubSpoke: ['hub and spoke', 'spoke'],
          fullMesh: ['full mesh', 'mesh'],
          fiber: ['point to point', 'fiber5'],
          hybrid: ['hybrid', 'whole5'],
        },
        rule: [['exam rule: hybrid', 'rule'], ['mix → hybrid', 'hyb6']],
        oneShape: ['one shape → name it', 'one'],
      },
      beats: [
        // b0
        {
          say: 'Real networks are rarely one pure shape. A hybrid topology combines two or more, each used where it fits best. So let\'s name the shapes in Brightwater\'s own map: the contractor\'s job.',
          cues: { rarely: 'rarely', hybrid: 'hybrid', combines: 'combines', best: 'best', brightwaters: 'brightwater\'s', contractors: 'contractor\'s' },
        },
        // b1
        {
          say: 'The desks around SW1: a star. The annex around AnnexSW: a second, smaller star. And the fiber joining the two: point to point.',
          cues: { desks: 'desks', annex: 'annex', smaller: 'smaller', fiber: 'fiber' },
        },
        // b2
        {
          say: 'R1\'s links to the provider and to the cable modem: two more point-to-point links. The provider\'s router, ISP, linking the clinic, WebHost from chapter one point two, and the cloud: hub and spoke, with ISP as the hub. And the VPN tunnel: a logical point-to-point link.',
          cues: { provider: 'provider', modem: 'modem', isp: 'isp', linking: 'linking', webhost: 'webhost', cloud: 'cloud', hub: 'hub', tunnel: 'tunnel' },
        },
        // b3
        {
          say: 'So the whole thing is a hybrid, and that\'s normal for anything bigger than a single room. Now its weak spots: SW1, R1, ISP, and the annex fiber are each a single point of failure, and you\'ll find the rest in Lab seventeen.',
          cues: { whole: 'whole', normal: 'normal', room: 'room', weak: 'weak', spof1: 'sw1', spof2: 'r1', spofisp: 'isp', spoffib: 'fiber', spofs: 'single#2', seventeen: 'seventeen' },
          sfx: [['chime', 'room']],
        },
        // b4
        {
          say: 'One more, from outside the clinic. A pet-supply chain has forty stores, a head office, and two data centers. In each store, the registers and PCs are cabled to one switch: a star. Each store has one VPN to head office, and nothing else: hub and spoke.',
          cues: { outside: 'outside', petsupply: 'pet-supply', forty: 'forty', data: 'data', store: 'store', switch: 'switch', vpn: 'vpn', spoke: 'spoke' },
        },
        // b5
        {
          say: 'Head office and the two data centers each link to the other two: a full mesh of three. The link between the two data centers is a dedicated fiber line: point to point. And the whole company: hybrid.',
          cues: { dc5: 'data', other: 'other', mesh: 'mesh', dclink: 'link#2', fiber5: 'fiber', whole5: 'whole', hyb5: 'hybrid' },
        },
        // b6
        {
          say: 'So here\'s the exam rule. If a scenario mixes several shapes, the answer is hybrid. If it describes one clear shape, like every device cabled to one switch, name that shape instead.',
          cues: { rule: 'rule', mixes: 'mixes', hyb6: 'hybrid', clear: 'clear', one: 'switch', instead: 'instead' },
        },
      ],
    },
    {
      id: 'tiers',
      title: 'Access, distribution, core',
      short: 'Three tiers',
      page: 'three-tier',
      visual: {
        kind: 'anim',
        name: 'tier-stack',
        // b0: the half-time pill (desktop: five shape glyphs tick on beside it; phone: the pill's text changes)
        halfway: { pill: ['halfway', 'halfway'], glyphs: [['star-topo', 'hub-spoke', 'p2p', 'mesh', 'hybrid'], 'shapes'], pPill: ['halfway · shapes ✓', 'shapes'] },
        bands: [['Core', 'Distribution', 'Access'], 'layers'],
        buildings: [['Building A', 'Building C'], 'buildings'],
        nurse: 'nurse',
        server: 'server',
        // Right-lane notes (desktop ≤ 21 characters a line; each band's notes at its y; a later line REPLACES the one on
        // the same line index; every note fades on the next beat's first cue unless noted). Entries: [line, text, cue].
        notes: {
          access: [[1, 'devices plug in', 'plug'], [2, 'PoE', 'poe'], [2, 'PoE · VLANs', 'assignment'], [3, 'port security', 'security'], [4, '2 uplinks each', 'two']],
          distB2: [[1, 'L3 (multilayer)', 'multilayer'], [2, 'aggregation:', 'aggregation'], [3, 'many uplinks → 1 pair', 'aggregation'], [2, 'aggregation layer:', 'agglayer'], [2, 'distribution block:', 'block'], [3, 'pair + its switches', 'block']],
          // b3 (line 1 "L3 (multilayer)" stays from b2 to the end of b3)
          distB3: [[2, 'policy:', 'rules'], [3, 'rules for traffic', 'rules'], [3, 'ACLs', 'acl'], [3, 'ACLs · QoS', 'quality'], [3, 'ACLs · QoS · VLANs', 'ivr'], [2, 'routed at', 'routed'], [3, 'distribution', 'routed']],
          core: [[1, 'fast transport', 'fast'], [2, 'minimal policy', 'little']],
        },
        // phone: the bottom lane, two lines, one band's note at a time: [[line 1, line 2], cue]
        notesPhone: [
          [['Access: devices plug in', 'PoE · VLANs · port security'], 'plug'],
          [['Access: devices plug in', '2 uplinks each'], 'two'],
          [['Distribution: L3 pair', ''], 'multilayer'],
          [['Distribution: L3 pair', 'many uplinks → 1 pair'], 'aggregation'],
          [['= the aggregation layer', 'many uplinks → 1 pair'], 'agglayer'],
          [['= the aggregation layer', 'block = pair + its switches'], 'block'],
          [['Policy: ACLs · QoS', 'routing between VLANs'], 'rules'],
          [['Core: fast transport', 'minimal policy'], 'fast'],
        ],
        // b3: the `vlan` variant (the nurse's PC becomes "staff", one guest PC under Building A's second access switch)
        vlan: { staff: ['staff', 'vlan'], guest: ['guest', 'vlan'] },
        // b5: the roads analogy (glyph + text in the right lane at each band; phone: three glyphs in the bottom lane)
        roads: [
          { glyph: 'street', text: 'local streets', pText: 'streets', cue: 'streets' },
          { glyph: 'mainroad', text: 'main road', pText: 'main road', cue: 'main', more: ['main road + lights', 'lights'] },
          { glyph: 'highway', text: 'highway', pText: 'highway', cue: 'highway' },
        ],
        driveway: 'driveways',
        car: 'travel',
        // b6: where the picture breaks (the closure stays INSIDE the road picture, so tier-walk b3's guess isn't answered)
        notRoads: ['≠ roads', 'breaks'],
        closure: { closed: ['closed', 'closure'], second: ['second main road', 'closure'], detour: 'detour' },
      },
      beats: [
        // b0
        {
          say: 'We\'re about halfway through today\'s class. The basic shapes are behind you; now come the designs built out of them. If the shapes felt like a lot, that\'s normal: the designs just reuse them. To cable a whole campus, with thousands of users in many buildings, engineers use the three-tier hierarchical model: three layers, each with one clear job.',
          cues: { halfway: 'halfway', shapes: 'shapes', designs: 'designs', felt: 'shapes#2', normal: 'normal', campus: 'campus', users: 'users', buildings: 'buildings', threetier: 'three-tier', layers: 'layers', job: 'job' },
        },
        // b1
        {
          say: 'Start at the bottom. Access is where end devices plug in: the switches in every closet, with power over Ethernet, PoE, for phones and access points, VLAN assignment, and port security, which limits which devices may use a port. Each access switch connects up to the layer above over an uplink, and it usually has two.',
          cues: { bottom: 'bottom', access: 'access', plug: 'plug', closet: 'closet', poe: 'poe', assignment: 'assignment', security: 'security', limits: 'limits', locked: 'port#2', above: 'above', uplink: 'uplink', two: 'two' },
        },
        // b2
        {
          say: 'Distribution is the next layer up: a pair of multilayer switches in each building, switches that can also route. Every access switch\'s uplinks land on that pair, which is called aggregation: the building\'s traffic gathered in one place, so you\'ll also hear distribution called the aggregation layer. One building\'s pair plus the access switches under it is a distribution block.',
          cues: { distribution: 'distribution', pair: 'pair', multilayer: 'multilayer', route: 'route', uplinks: 'uplinks', aggregation: 'aggregation', gathered: 'gathered', agglayer: 'aggregation#2', under: 'under', block: 'block' },
        },
        // b3
        {
          say: 'Distribution is also where policy lives. Policy means the rules about which traffic may go where: access lists like the one you wrote on R1, quality of service, and routing between VLANs. Remember, a VLAN splits one switch into separate networks, so traffic between them has to be routed, and the distribution pair does it.',
          cues: { policy: 'policy', rules: 'rules', acl: 'lists', quality: 'quality', ivr: 'vlans', vlan: 'vlan', separate: 'separate', routed: 'routed', does: 'does' },
        },
        // b4
        {
          say: 'And the core moves traffic between distribution blocks as fast as possible: two or more very fast switches or routers, carrying as little policy as possible, so nothing slows the traffic down.',
          cues: { core: 'core', between: 'between', fast: 'fast', pair5: 'two', little: 'little', slows: 'slows' },
        },
        // b5
        {
          say: 'Picture roads. Access is the local streets in front of each house. Distribution is each town\'s main road, with the traffic lights and the rules. And the core is the highway between towns: no lights, no driveways, just fast travel.',
          cues: { roads: 'roads', streets: 'streets', house: 'house', main: 'main', lights: 'lights', rules5: 'rules', highway: 'highway', driveways: 'driveways', travel: 'travel' },
        },
        // b6
        {
          say: 'Here\'s where the picture breaks: roads mostly just branch. A network deliberately doubles its main roads and its highway, two distribution switches and two core switches, so one closure never blocks a route.',
          cues: { breaks: 'breaks', doubles: 'doubles', dist2: 'two', core2: 'two#2', closure: 'closure', detour: 'route' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: end devices, PoE, or port security point to access. Aggregation, routing between VLANs, or where access lists are applied point to distribution. A high-speed backbone with minimal processing points to core.' },
      ],
    },
    {
      id: 'tier-walk',
      title: 'Follow one packet, then break it',
      short: 'Follow one packet',
      page: 'three-tier',
      visual: {
        kind: 'anim',
        name: 'tier-walk',
        nurse: 'nurse',
        server: 'server',
        routed: ['routed', 'routes'],
        // b2: numbers 1–5 on the path's switches (0.5 s apart from «count»), then the pill
        count: ['1', '2', '3', '4', '5'],
        fivePill: { d: [['5 switches', 'five'], [['5 switches', 'every trip between', 'buildings'], 'predictable']], p: [['5 switches', 'five'], ['5 switches · every trip', 'predictable']] },
        nurseQ: ['?', 'nurses'],
        // b4: the answer to G2
        gateway: ['gateway', 'gateway'],
        // b5–b6: notes (desktop right lane; phone bottom lane)
        noSingle: [['no single failure', 'cuts anything off'], 'single'],
        accessSpof: [['SPOF for its', 'own devices'], 'spof6'],
        // b7: why policy sits at distribution
        check: ['+ check', 'work'],
        slows: ['slows every packet', 'cost'],
        // b8: the three payoffs
        payoffs: ['3 payoffs', 'three'],
        ghostBlock: ['Building D', 'adding'],
        chip: ['How to troubleshoot?', 'look'],
        fourQs: FOUR_QS,
      },
      beats: [
        // b0
        {
          say: 'Let\'s follow one packet. A nurse in Building A opens a file on a server in Building C. Her PC\'s frame enters the access switch in her closet.',
          cues: { packet: 'packet', nurse: 'nurse', file: 'file', frame: 'frame', closet: 'closet' },
        },
        // b1
        {
          say: 'The access switch sends it up one of its two uplinks to Building A\'s distribution pair, which routes it out of her VLAN and checks it against policy. Distribution then hands it to the core, which carries it across the campus at full speed.',
          cues: { up: 'up', routes: 'routes', policy: 'policy', core: 'core', across: 'across', speed: 'speed' },
        },
        // b2
        {
          say: 'Building C\'s distribution pair passes it down to the access switch the server hangs off. Count the switches: access, distribution, core, distribution, access. Five, on every trip between buildings, so the delay is predictable.',
          cues: { passes: 'passes', down: 'down', count: 'count', core3: 'core', five: 'five', predictable: 'predictable' },
        },
        // b3 (spoken guess G2, answered in b4)
        {
          say: 'Now break something. One of Building A\'s two distribution switches dies. What happens to the nurse\'s file? Think about what every access switch has two of.',
          cues: { break: 'break', dies: 'dies', nurses: 'nurse\'s', think: 'think' },
        },
        // b4
        {
          say: 'Barely a blip. Her access switch still has its second uplink, to the surviving distribution switch, which takes over her gateway address, the one her PC sends everything to, so her traffic simply takes that path. If you went straight to the two uplinks, that\'s the habit: look for the spare path before you predict an outage.',
          cues: { barely: 'barely', second: 'second', surviving: 'surviving', gateway: 'gateway', sends: 'sends', path: 'path', uplinks: 'uplinks', habit: 'habit', spare: 'spare' },
        },
        // b5
        {
          say: 'Same idea one layer up. If a core switch fails, every distribution switch still has a link to the other core switch. That\'s why distribution and core come in pairs: no single distribution or core switch can cut anything off.',
          cues: { layer: 'layer', fails: 'fails', other: 'other', pairs: 'pairs', single: 'single' },
        },
        // b6
        {
          say: 'The one exception is the access switch itself. It\'s still a single point of failure for the devices plugged into it, which is why important devices sometimes get two connections.',
          cues: { exception: 'exception', spof6: 'single', devices: 'devices', important: 'important', two: 'two' },
        },
        // b7
        {
          say: 'And why does policy sit at distribution, not the core? Checking traffic against rules adds work to every packet. At distribution, each pair checks only its own building\'s traffic. At the core, every packet on the whole campus would pay that cost. So the rules go where traffic enters or leaves a building, and the core just carries it.',
          cues: { pol7: 'policy', work: 'work', own: 'own', whole: 'whole', cost: 'cost', enters: 'enters', carries: 'carries' },
        },
        // b8
        {
          say: 'That layered pattern pays off three more ways. Adding a building means adding one distribution block. A problem in one building\'s access layer stays in that building. And it tells you where to look: one floor down points at that floor\'s access switch, a whole building down at its distribution pair, everything slow at the core.',
          cues: { three: 'three', adding: 'adding', block: 'block', stays: 'stays', look: 'look', floor: 'floor', bldg: 'whole', slow: 'slow' },
        },
      ],
    },
    {
      id: 'collapsed',
      title: 'Collapsed core',
      page: 'collapsed-core',
      visual: {
        kind: 'anim',
        name: 'collapsed-core',
        bands: ['Core', 'Distribution', 'Access'],
        buildings: ['Building A', 'Building C'],
        // b0
        fortyTag: [['40 buildings', '→ 40 blocks'], 'forty'],
        nothingTag: ['core: nothing to join', 'nothing'],
        // b1: the `collapsed` variant: merged band label, then the router / firewall / server on the pair
        merged: [['Core +', 'distribution'], 'merge'],
        attach: [['router', 'routers'], ['firewall', 'routers'], ['server', 'servers']],
        twoTier: [[['two tiers'], 'twotier'], [['collapsed core', '= two tiers'], 'collapsed']],
        // b2: the `floors` variant (Brightwater's three floors; phone: no outline or band labels, the name in the top lane)
        floors: {
          name: ['Brightwater', 'brightwater'],
          labels: [['Floor 1', 'Floor 2', 'Floor 3'], 'floors'],
          noCore: ['no separate core', 'core'],
          closet: ['main closet', 'two'],
          r1: ['R1', 'r1'],
          records: ['Records', 'records'],
        },
        // b3: today's clinic (R1 above SW1, desks unlabelled, ClinicFiber → AnnexSW → KennelPC)
        today: {
          tag: ['today', 'today'],
          labels: { R1: 'R1', SW1: 'SW1', ClinicFiber: 'ClinicFiber', AnnexSW: 'AnnexSW', KennelPC: 'KennelPC' },
          access: ['access switches', 'annex'],
          routing: ['does the routing', 'routing'],
        },
        // b4: outgrowing it (pair glyphs; the "Building" labels fade when the diamond forms)
        grow: {
          pairs: ['Building 1', 'Building 2'],
          mesh: [['a full mesh', 'mesh'], ['a full mesh: 6 links', 'six'], ['a full mesh: 6 links · and growing', 'climbs']],
          tiers: ['→ three tiers', 'predictable'],
        },
      },
      beats: [
        // b0
        {
          say: 'A core exists to join distribution blocks together. A campus with forty buildings has forty blocks, so it needs a core to join them. But a single office building has just one block. A separate core would have nothing to join: expensive switches connecting one block to itself.',
          cues: { join: 'join', forty: 'forty', needs: 'needs', single: 'single', block: 'block', nothing: 'nothing', itself: 'itself' },
        },
        // b1
        {
          say: 'So small sites collapse it. The core and distribution layers merge into one layer, usually a redundant pair of multilayer switches. Access switches connect up to that pair, and so do the routers, firewalls, and servers. That\'s a two-tier design, called a collapsed core.',
          cues: { collapse: 'collapse', merge: 'merge', redundant: 'redundant', access: 'access', routers: 'routers', servers: 'servers', twotier: 'two-tier', collapsed: 'collapsed' },
        },
        // b2
        {
          say: 'Take Brightwater. If the main clinic grew to three floors with a switch on each, Dana wouldn\'t buy a separate core. She\'d put two multilayer switches in the main closet. Each floor\'s switch gets one uplink to each of them, and R1 and the records server connect to the pair too.',
          cues: { brightwater: 'brightwater', three: 'three', floors: 'floors', core: 'core', two: 'two', closet: 'closet', uplink: 'uplink', r1: 'r1', records: 'records', pair2: 'pair' },
        },
        // b3
        {
          say: 'Either switch of the pair can fail, and every floor stays online. And today, the clinic is even simpler: SW1 and the annex switch are its access switches, and R1 does the routing a distribution layer would do.',
          cues: { fail: 'fail', online: 'online', today: 'today', sw1acc: 'sw1', annex: 'annex', routing: 'routing', do: 'do' },
        },
        // b4
        {
          say: 'When do you outgrow it? With a second building, two collapsed-core pairs can simply be linked to each other. By four buildings, linking every pair to every other is a full mesh: six links, and the count climbs with every building. A separate core makes the paths predictable again: each building just links to the core.',
          cues: { outgrow: 'outgrow', second: 'second', linked: 'linked', four4: 'four', mesh: 'mesh', six: 'six', climbs: 'climbs', core4: 'core', predictable: 'predictable' },
        },
      ],
    },
    {
      id: 'spine-leaf',
      title: 'Spine and leaf',
      page: 'spine-leaf',
      visual: {
        kind: 'anim',
        name: 'fabric',
        // b0–b1: TierStack `servers` variant; block tags read "Block A" / "Block C"
        servers: { d: ['server 1', 'server 2', 'server 3'], p: [['server', '1'], ['server', '2'], ['server', '3']] },
        blocks: ['Block A', 'Block C'],
        dcTag: ['data center', 'data'],
        users: ['users', 'users'],
        roles: { web: ['web', 'web'], db: ['database', 'web'] },
        later: ['→ later', 'end'],
        uneven: [['three-tier:', 'uneven paths'], 'poorly'],
        pills: [['1 switch', 'same'], ['5 switches', 'five'], ['1 vs 5', 'depends']],
        // b2: the Fabric (2 spines, 4 leaves on racks)
        bands: [['Spine', 'Leaf (ToR)'], 'two'],
        tor: ['ToR = top-of-rack', 'topofrack'],
        // b3
        rulesPill: ['2 rules', 'rules'],
        // b4
        threePill: { d: ['3 switches', 'three'], p: ['3 switches · every path', 'three'] },
        // b5
        fabricTag: ['fabric', 'fabric'],
        l3: ['L3', 'route'],
        // b6: path cost
        cost: [['cost', 'cost'], ['cost: hops', 'hops'], ['cost: hops or speed', 'speeds']],
        sameCost: ['= cost', 'costs'],
        // b7: ECMP (phone: the top lane keeps "ECMP"; the long form sits under the racks)
        tie: ['tie', 'tie'],
        ecmp: [['ECMP', 'ecmp'], ['ECMP: equal-cost multipath', 'multipath']],
      },
      beats: [
        // b0
        {
          say: 'Inside a data center, traffic looks different. Most of it isn\'t users reaching servers; it\'s servers talking to other servers, like a web server asking a database. I\'ll show you why near the end of class. And the three-tier model handles that poorly.',
          cues: { data: 'data', users: 'users', talking: 'talking', web: 'web', end: 'end', poorly: 'poorly' },
        },
        // b1
        {
          say: 'Two servers on the same access switch are one switch apart. Two in different blocks are five apart: access, distribution, core, distribution, access. So the delay between two servers depends on where each one happens to sit.',
          cues: { same: 'same', different: 'different', five: 'five', core: 'core', depends: 'depends' },
        },
        // b2
        {
          say: 'Spine and leaf is built for server-to-server traffic, and it has just two layers. Leaf switches connect the servers, usually one or two at the top of each rack, so they\'re also called top-of-rack switches. Spine switches connect the leaves together.',
          cues: { spine: 'spine', two: 'two', leafsw: 'leaf#2', top: 'top', topofrack: 'top-of-rack', spinesw: 'spine#2', leaves: 'leaves' },
        },
        // b3
        {
          say: 'Two strict rules. Every leaf connects to every spine. And leaves never connect to other leaves, and spines never connect to other spines.',
          cues: { rules: 'rules', connects: 'connects', never: 'never', spines: 'spines' },
        },
        // b4
        {
          say: 'Follow what those rules give you. A server on one leaf reaches a server on any other leaf the same way: up to a spine, then down to its leaf. Always leaf, spine, leaf: three switches, so every path is the same length, and the delay is predictable.',
          cues: { follow: 'follow', server: 'server', other: 'other', up: 'up', down: 'down', always: 'always', three: 'three', path: 'path', predictable: 'predictable' },
        },
        // b5
        {
          say: 'The whole set of leaves and spines is called a fabric: it behaves like one big network. And these leaves and spines are switches that also route, like the multilayer switches in a campus.',
          cues: { fabric: 'fabric', network: 'network', route: 'route', multilayer: 'multilayer', campus: 'campus' },
        },
        // b6
        {
          say: 'Routing gives every path a cost, based on its hops or its link speeds. Here, every path between two leaves crosses exactly one spine, over links of the same speed, so every path costs the same.',
          cues: { cost: 'cost', hops: 'hops', speeds: 'speeds', exactly: 'exactly', costs: 'costs' },
        },
        // b7
        {
          say: 'Normally, routing picks the single cheapest path. Here there\'s a tie, so the switches use all the equal paths at once. That\'s ECMP: equal-cost multipath. Different conversations spread across different spines, and no link sits idle.',
          cues: { cheapest: 'cheapest', tie: 'tie', once: 'once', ecmp: 'ecmp', multipath: 'multipath', spread: 'spread', idle: 'idle' },
        },
        // b8
        {
          say: 'And losing a spine just removes one of the paths. Power off a spine, and the traffic carries on through the other one.',
          cues: { losing: 'losing', removes: 'removes', power: 'power', carries: 'carries' },
        },
        // b9 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: every leaf connects to every spine; leaves never connect to leaves, and spines never connect to spines. Between racks, server to server is always leaf, spine, leaf.' },
      ],
    },
    {
      id: 'loops',
      title: 'Why fabrics route',
      page: 'spine-leaf',
      visual: {
        kind: 'anim',
        name: 'loop-storm',
        // b0: the router triangle (TTL counts down to 0), then b1 the switch triangle (no TTL: a broadcast storm)
        titles: { routers: ['routers (layer 3)', 'route'], switches: ['switches (layer 2)', 'switching'] },
        ttlChip: ['TTL 64', 'ttl'],
        ttlCount: [['64, 63, 62', 'lowers'], ['3, 2, 1', 'loop'], ['0', 'dies']],
        dropped: { d: 'dropped: the loop dies', p: ['dropped:', 'the loop dies'], cue: 'dies' },
        frameChip: [['no TTL', 'frames'], ['broadcast', 'broadcast']],
        counter: [['frames: 2 → 6 → 20', 'new'], ['frames: 10,000+', 'seconds']],
        storm: ['broadcast storm', 'storm'],
        // b2: Spanning Tree
        stpTag: ['Spanning Tree Protocol (STP)', 'stp'],
        notCable: ['Spanning Tree · chapter 2.2', 'ch22'],
        blocked: ['blocked', 'block'],
        // b3–b5: spoken guess G3 (two leaves, four spines; all six non-root uplinks drawn blocked: the SME's ruling)
        l2Tag: ['plain layer 2 + Spanning Tree', 'stp3'],
        guessPill: [['? of 4 carry traffic', 'how'], ['effectively 1 of 4', 'one'], ['4 of 4 carry traffic', 'four5']],
        // b4 (SME round 1): a spanning tree over 6 switches keeps 5 of the 8 links and blocks 3 (Leaf 2's links to Spines 2–4;
        // root = Spine 1); Leaf 1's links to Spines 2–4 stay up but idle
        blockedPerLeaf: ['3 of 8 blocked · leaf to leaf uses 1 spine', 'eightlinks'],
        idle: 'idle',
        // b0 (round 1): the check-in card
        checkin: { title: 'The deepest 2 minutes', normal: '↺ a second watch is normal', exam: ['exam needs:', 'fabrics route, nothing blocked'] },
        later: ['One name for later', 'later'],
        routedTag: ['routed (layer 3)', 'routeall'],
        ttlRide: ['TTL', 'ttl5'],
        share: ['same layer 2 network', 'share'],
        vxlan: [['VXLAN tunnel', 'vxlan'], ['VXLAN tunnel · chapter 1.8', 'eight']],
      },
      beats: [
        // b0
        {
          say: 'This next part is the deepest two minutes of today. If it takes a second watch, that\'s normal; the exam only needs the conclusion. Why do these fabrics route at layer three, between leaves and spines, instead of switching one big layer two network? Remember TTL from chapter one point two: every IP packet carries a counter, and each router lowers it by one, so a packet caught in a loop eventually dies.',
          cues: { deepest: 'deepest', normal: 'normal', route: 'route', switching: 'switching', ttl: 'ttl', counter: 'counter', lowers: 'lowers', loop: 'loop', dies: 'dies' },
        },
        // b1
        {
          say: 'Ethernet frames have no TTL. Cable three switches in a triangle, and one broadcast frame can circle forever, both ways round. Every new broadcast adds more copies that never die, and within seconds the links are full. That\'s a broadcast storm.',
          cues: { frames: 'frames', triangle: 'triangle', broadcast: 'broadcast', circle: 'circle', both: 'both', new: 'new', seconds: 'seconds', storm: 'storm' },
        },
        // b2
        {
          say: 'The layer two protocol that prevents this is the Spanning Tree Protocol, STP. You\'ll meet it in chapter two point two. It works by blocking ports, so a link stays cabled but carries no traffic, until no loop remains.',
          cues: { prevents: 'prevents', stp: 'spanning', ch22: 'chapter', block: 'blocking', cabled: 'cabled', remains: 'remains' },
        },
        // b3 (spoken guess G3, answered in b4)
        {
          say: 'So picture two leaves, each with four uplinks, one to each of the same four spines, running plain layer two with Spanning Tree. Leaf, spine, the other leaf, another spine, and back: that\'s a loop, many times over. How many of each leaf\'s four uplinks actually carry traffic?',
          cues: { leaves: 'leaves', four: 'four', spines: 'spines', stp3: 'spanning', trace: 'leaf', loop3: 'loop', times: 'times', how: 'how' },
        },
        // b4
        {
          say: 'Effectively one. Spanning Tree blocks three of the eight links, and every frame between the leaves has to cross one spine. So each leaf paid for four uplinks and gets the bandwidth of one. If you spotted that blocking means unused links, you\'ve found the reason fabrics route.',
          cues: { one: 'effectively', blocks: 'blocks', eightlinks: 'eight', stop: 'cross', four4: 'four', quarter: 'bandwidth', spotted: 'spotted' },
        },
        // b5
        {
          say: 'Route instead: routers don\'t flood broadcasts, they pick loop-free paths, and a TTL backs them up. So nothing needs blocking, and all four uplinks carry traffic.',
          cues: { routeall: 'route', flood: 'flood', loopfree: 'loop-free', ttl5: 'ttl', four5: 'four' },
        },
        // b6
        {
          say: 'One name for later. When servers in different racks still need to share one layer two network, a tunnel called VXLAN carries that traffic across the routed fabric. Chapter one point eight covers it; for today, just know the name.',
          cues: { later: 'later', servers: 'servers', share: 'share', tunnel: 'tunnel', vxlan: 'vxlan', fabric: 'fabric', eight: 'eight', name: 'name#2' },
        },
      ],
    },
    {
      id: 'fabric-math',
      title: 'Count the cables',
      page: 'spine-leaf',
      visual: {
        kind: 'anim',
        name: 'fabric-grow',
        board: BOARD,
        dockCard: 'riverside',
        dockCue: 'riverside',
        racks: { d: ['rack 1', 'rack 2', 'rack 3', 'rack 4'], p: ['1', '2', '3', '4'] },
        film: ['xray', 'xrays'],
        // the cable counter (short forms only) and the rule line
        counter: [['? cables', 'cables'], ['1 … 8', 'every'], ['4 × 2 = 8', 'eight'], ['6 × 3 = 18', 'eighteen']],
        rule: ['cables = leaves × spines', 'rule'],
        // b2: growth
        chip: ['How does it grow?', 'growing'],
        fourQs: FOUR_QS,
        growTags: [['+2', 'plus2'], ['+1 spine = +5 cables', 'plus5']],
        // b3: the mesh-formula trap
        ghostFormula: ['n × (n − 1) ÷ 2', 'formula'],
        // b4: Riverside's answer (chime on «every#2→done»)
        paths: ['3 switches', 'paths'],
        dockDone: 'done',
        // b5: Lab 19 (the fabric shrinks to 2 × 2)
        lab: { lab: 19, text: 'a two-spine, two-leaf fabric', cue: 'nineteen', sub: 'new file · routers play the switches', subCue: 'routers' },
      },
      beats: [
        // b0
        {
          say: 'Now Riverside, the animal hospital that will store our X-rays. Its data center has four racks, a leaf on top of each, and two spines. Let\'s count the cables between them.',
          cues: { riverside: 'riverside', xrays: 'x-rays', four: 'four', two: 'two', cables: 'cables' },
        },
        // b1
        {
          say: 'Every leaf to every spine: four leaves times two spines, eight cables. Each leaf has two uplinks, and each spine has four downlinks. So the rule is simply leaves times spines.',
          cues: { every: 'every', eight: 'eight', uplinks: 'uplinks', downlinks: 'downlinks', rule: 'rule' },
        },
        // b2
        {
          say: 'Growing it is just as tidy. A fifth rack adds one leaf and two cables, one to each spine, and nothing else is touched. Need more bandwidth between racks? Add a spine, cabled to every leaf.',
          cues: { growing: 'growing', fifth: 'fifth', plus2: 'two', touched: 'touched', bandwidth: 'bandwidth', add: 'add', plus5: 'every' },
        },
        // b3
        {
          say: 'The exam loves this one, and the trap is reaching for the mesh formula. Leaves never link to leaves, so it\'s just multiplication: six leaves and three spines need six times three, eighteen links.',
          cues: { exam: 'exam', trap: 'trap', formula: 'formula', never: 'never', multiplication: 'multiplication', six: 'six', three: 'three', six2: 'six#2', eighteen: 'eighteen' },
        },
        // b4
        {
          say: 'So Dana\'s question has an answer. Riverside chose spine and leaf because its traffic is mostly servers talking to servers, and every one of those paths is equally short and spread across every spine.',
          cues: { answer: 'answer', servers: 'servers', paths: 'paths', spread: 'spread', done: 'every#2' },
          sfx: [['chime', 'done']],
        },
        // b5
        {
          say: 'In Lab nineteen, you\'ll build a small model of it: two spines and two leaves, played by routers, since Packet Tracer has no data-center switches. You\'ll trace leaf, spine, leaf, then power off a spine and watch the traffic keep flowing.',
          cues: { nineteen: 'nineteen', small: 'two', routers: 'routers', trace: 'trace', power: 'power', flowing: 'flowing' },
        },
      ],
    },
    {
      id: 'flows',
      title: 'North-south and east-west',
      short: 'Traffic flows',
      page: 'traffic-flows',
      visual: {
        kind: 'anim',
        name: 'flow-compass',
        // FlowView: five servers (the north-south arrow lands on web)
        servers: ['login', 'cache', 'web', 'app', 'database'],
        compass: ['N', 'E', 'S', 'W'],
        internet: 'internet',
        firewall: 'edge firewall',
        outline: 'data center',
        // b1
        nsTag: ['north-south', 'northsouth'],
        ewTag: ['east-west', 'eastwest'],
        // b2: where the boundary is drawn
        dcTag: ['data center', 'data'],
        usersNs: ['north-south', 'ns2'],
        company: { d: [[['same company,'], 'company'], [['same company,', 'outside the data center'], 'outside']], p: [[['same company,'], 'company'], [['same company,', 'outside the', 'data center'], 'outside']] },
        // b3
        office: ['office', 'office'],
        hallEw: ['east-west', 'inside'],
        userServer: { d: 'user → server: north-south', p: ['user → server:', 'north-south'], cue: 'user' },
        serverServer: { d: 'server → server: east-west', p: ['server → server:', 'east-west'], cue: 'ew2' },
        // b4: then and now (the call counter ticks with the arcs to 24)
        era: [['years ago', 'years'], ['today', 'today']],
        calls: { to: 24, cue: 'dozens' },
        arcs: [['web', 'app', 'web'], ['app', 'database', 'database'], ['app', 'cache', 'cache'], ['app', 'login', 'login']],
        // b5
        spineLeaf: ['spine and leaf', 'spine'],
        // b6–b7: Brightwater's own flows on the BrightMap (T boundary, cloud VPC outline, lanes, legend)
        labels: BRIGHT_LABELS,
        inside: { d: 'inside the clinic', p: 'the clinic', cue: 'clinic' },
        customer: ['customer', 'customers'],
        booking: ['booking site', 'booking'],
        vpc: ['cloud VPC', 'cloud'],
        legend: [{ d: '—— north-south: crosses the edge', p: '— north-south', cue: 'ns6' }, { d: '- - east-west: stays inside', p: '- - east-west', cue: 'ew6' }],
        downNotSouth: ['↓ ≠ south', 'page'],
        labChip: ['Lab 17 · sort the clinic’s flows', 'seventeen'],
      },
      beats: [
        // b0
        {
          say: 'Last idea: which way traffic flows. Network diagrams are traditionally drawn like a map, with the internet at the top, the north, and the servers side by side along the bottom, east and west.',
          cues: { flows: 'flows', map: 'map', internet: 'internet', north: 'north', servers: 'servers', east: 'east', west: 'west' },
        },
        // b1
        {
          say: 'Traffic that crosses the network\'s edge, in or out, is north-south; diagrams put the edge at the top, so it runs up and down the page. Traffic that stays inside, between servers, is east-west.',
          cues: { edge1: 'edge', out: 'out', northsouth: 'north-south', page1: 'page', between: 'between', eastwest: 'east-west' },
        },
        // b2
        {
          say: 'Where you draw the boundary matters. North-south means crossing the edge of whatever you\'re looking at. In a data center, users reaching a server are north-south, even if they work for the same company, because they\'re outside the data center.',
          cues: { boundary: 'boundary', crossing: 'crossing', data: 'data', users: 'users', ns2: 'north-south#2', company: 'company', outside: 'outside' },
        },
        // b3
        {
          say: 'Look at a whole office instead, and a staff PC reaching a server down the hall stays inside: east-west. The exam usually means the data-center view: user to server is north-south, server to server is east-west.',
          cues: { office: 'office', hall: 'hall', inside: 'inside', exam: 'exam', user: 'user', ew2: 'east-west#2' },
        },
        // b4
        {
          say: 'Why does it matter? Years ago, most data-center traffic was north-south: a user asked a server for something, and it answered. Today, one request can set off dozens of server-to-server calls: the web server asks an application server, which asks a database, a cache, and a login service.',
          cues: { years: 'years', asked: 'asked', answered: 'answered', today: 'today', dozens: 'dozens', web: 'web', database: 'database', cache: 'cache', login: 'login' },
        },
        // b5
        {
          say: 'So in most modern data centers, east-west traffic far outweighs north-south. That\'s exactly the traffic spine and leaf is built for: short, equal paths between any two servers.',
          cues: { ew5: 'east-west', outweighs: 'outweighs', ns5: 'north-south', spine: 'spine', equal: 'equal' },
        },
        // b6
        {
          say: 'And Brightwater\'s own traffic. The clinic reaching the internet crosses the clinic\'s edge, and customers reaching the booking site cross the edge of its cloud network: both north-south. KennelPC opening a patient record, and R1 sending its logs to the records server, stay inside the clinic: east-west.',
          cues: { brightwaters: 'brightwater\'s', clinic: 'clinic', inet6: 'internet', edge: 'edge', customers: 'customers', booking: 'booking', cloud: 'cloud', network: 'network', ns6: 'north-south', kennelpc: 'kennelpc', logs: 'logs', in6: 'inside', ew6: 'east-west' },
        },
        // b7
        {
          say: 'They run down the page here, but they never leave the clinic, and that\'s what counts: inside or outside, not up or down. You\'ll sort these same flows in Lab seventeen.',
          cues: { page: 'page', leave: 'leave', counts: 'counts', out7: 'outside', updown: 'down#2', seventeen: 'seventeen' },
        },
      ],
    },
    {
      id: 'microseg',
      title: 'Microsegmentation',
      page: 'traffic-flows',
      visual: {
        kind: 'anim',
        name: 'microseg',
        // Brightwater's booking web server, its database, the Records server and the backups (book p. 9), each in a fence
        // (fences hidden until b3); the component keeps its internal slot names (backups, file server, web, database)
        servers: { d: ['backups', 'Records', 'web', 'database'], p: ['backups', 'Records', 'web', 'database'] },
        outline: 'data center',
        firewall: 'edge firewall',
        internet: 'internet',
        inspected: ['inspected', 'crossing'],
        // b1: the attacker comes in through a door the edge allows
        attacker: ['attacker', 'attacker'],
        allowed: { d: 'allowed: web request', p: 'allowed: web', cue: 'attacker' },
        compromised: ['compromised', 'bug'],
        ewTag: ['east-west', 'eastwest'],
        notSeen: ['doesn’t see it', 'never'],
        // b3: microsegmentation (time rewinds: the web server stays red)
        msTag: ['microsegmentation', 'microsegmentation'],
        dbPort: ['database port only', 'dbport'],
        logged: ['denied · logged ×2', 'logged'],
        // b4: the cloud version
        vpc: ['cloud VPC', 'cloud'],
        sg: ['security groups (1.3)', 'sg'],
      },
      beats: [
        // b0
        {
          say: 'It matters for security too. The firewall at the network\'s edge, from chapter one point two, is a north-south control: it sees traffic crossing the edge.',
          cues: { security: 'security', firewall: 'firewall', northsouth: 'north-south', crossing: 'crossing' },
        },
        // b1
        {
          say: 'Now picture Brightwater\'s booking web server, and an attacker breaks into it through a software bug. Everything they do next, moving from server to server, is east-west, and the edge firewall normally never sees it.',
          cues: { websrv: 'web', attacker: 'attacker', bug: 'bug', next: 'next', eastwest: 'east-west', never: 'never' },
        },
        // b2
        {
          say: 'Without more rules, the web server can reach every other server: its own database, which it needs, but also the Records server and the backups. So the attacker moves on to those.',
          cues: { without: 'without', every: 'every', database: 'database', file: 'records', backups: 'backups', moves: 'moves' },
        },
        // b3
        {
          say: 'With microsegmentation, rules around each group of servers say the web server may reach the database only on its database port, and nothing else. The attacker\'s attempts to reach the Records server and the backups are dropped and logged.',
          cues: { microsegmentation: 'microsegmentation', rules: 'rules', group: 'group', dbport: 'database', nothing: 'nothing', attempts: 'attempts', dropped: 'dropped', logged: 'logged' },
        },
        // b4
        {
          say: 'In the cloud, you\'ve already seen this: the security groups from chapter one point three, one around the web servers and one around the database, each allowing only what\'s needed.',
          cues: { cloud: 'cloud', sg: 'security', web: 'web', dbfence: 'database', needed: 'needed' },
        },
        // b5 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: north-south crosses the edge, and edge firewalls see it. East-west stays inside, and filtering it between servers is called microsegmentation.' },
      ],
    },
    {
      id: 'final',
      title: 'Dana\'s whiteboard, done',
      short: 'The whiteboard, done',
      page: 'compare',
      visual: {
        kind: 'anim',
        name: 'shape-final',
        board: BOARD,
        // b0–b3: each card's answer lines type on their cues (a line given as parts builds part by part); the ✓ lands
        // on `tick`; `fade` = what fades as the card highlights (card 2's photo + tag, card 3's second sub line, card 4's
        // film + rack glyphs)
        answers: {
          // round 1 (SME): the SPOF is NOT solved. Line 1 becomes "SW1 still a SPOF" (amber marker) on «still»; the
          // spare + UPS only shrink the impact; the ✓ (the outage job done) lands on «still». Three lines (the
          // component draws card 1's answer itself)
          outage: { at: 'outage', lines: [[['star: SW1 = SPOF', 'star']], [['→ spare + UPS', 'spare']], [['shrink the impact', 'ups']]], still: ['SW1 still a SPOF', 'still'], tick: 'still' },
          contractor: { at: 'map', fade: 'map', lines: [[['stars', 'stars'], [', links', 'pointtopoint'], [', a hub', 'hub']], [['hybrid, SPOFs found', 'hybrid']]], tick: 'marked' },
          merger: { at: 'merger', fade: 'merger', lines: [[['full mesh: 3 links', 'three']], [['survives HQ down', 'survive']]], tick: 'survive', hairpin: 'hairpin' },
          riverside: { at: 'riverside', fade: 'riverside', lines: [[['equal paths, ECMP', 'path']], [['built for east-west', 'eastwest']]], tick: 'done' },
        },
        allPulse: 'loop',
        // b4–b5: FourQs unfold and tick, then fold
        fourQs: FOUR_QS,
        unfold: 'questions',
        tickCues: ['breaks', 'costs', 'grows', 'troubleshoot'],
        fold: 'breath',
        // b5–b6: the Ladder ("the chapter in one breath"), one row per design on its word
        ladder: {
          heading: ['The chapter in one breath', 'breath'],
          rows: [
            { glyph: 'star-topo', text: 'star', cue: 'center' },
            { glyph: 'hub-spoke', text: 'hub and spoke', cue: 'branches' },
            { glyph: 'p2p', text: 'point to point', cue: 'ends' },
            { glyph: 'mesh', text: 'full mesh', cue: 'pair' },
            { glyph: 'partial', text: 'partial mesh', cue: 'partial' },
            { glyph: 'hybrid', text: 'hybrid', cue: 'mix' },
            { glyph: 'tiers', text: 'three-tier', cue: 'campus' },
            { glyph: 'collapsed', text: 'collapsed core', cue: 'building' },
            { glyph: 'spine-leaf', text: 'spine and leaf', cue: 'servertoserver' },
            { glyph: 'ns', text: 'north-south', cue: 'edge' },
            { glyph: 'ew', text: 'east-west', cue: 'inside' },
          ],
        },
        // b7: two trap sketches replace the board (the Ladder stays)
        traps: {
          cue: 'traps',
          leafLink: { draw: 'leaves', bad: ['breaks spine and leaf', 'break'], fix: ['add a spine', 'spines'] },
          coreAcl: { draw: 'access', bad: ['wrong layer', 'wrong'], fix: 'distribution', fast: 'fast' },
        },
      },
      beats: [
        // b0
        {
          say: 'Let\'s close the loop on Dana\'s whiteboard. Saturday\'s outage: SW1 is the center of a star, a single point of failure, so it got a spare and a UPS. It\'s still a single point of failure, just a much shorter outage.',
          cues: { loop: 'loop', outage: 'outage', star: 'star', spare: 'spare', ups: 'ups', still: 'still' },
        },
        // b1
        {
          say: 'The contractor\'s map: two stars, point-to-point links, a hub and spoke around the provider, and a tunnel. A hybrid, with its single points of failure marked.',
          cues: { map: 'map', stars: 'stars', pointtopoint: 'point-to-point', hub: 'hub', hybrid: 'hybrid', marked: 'marked' },
        },
        // b2
        {
          say: 'The merger: a full mesh of three links, so North and South no longer hairpin through HQ, and they survive HQ going down.',
          cues: { merger: 'merger', three: 'three', hairpin: 'hairpin', survive: 'survive' },
        },
        // b3
        {
          say: 'And Riverside: spine and leaf, because its traffic is east-west, and every path between racks is leaf, spine, leaf, spread across every spine.',
          cues: { riverside: 'riverside', eastwest: 'east-west', path: 'path', done: 'spread' },
          sfx: [['chime', 'done']],
        },
        // b4
        {
          say: 'Those four questions work on any design the exam shows you: what breaks, what it costs, how it grows, and how you troubleshoot it.',
          cues: { questions: 'questions', breaks: 'breaks', costs: 'costs', grows: 'grows', troubleshoot: 'troubleshoot' },
        },
        // b5
        {
          say: 'Now the chapter in one breath. One center: star. Branches through a hub: hub and spoke. Two ends: point to point. Every pair linked: full mesh. Extra links only where they matter: partial mesh. A mix of shapes: hybrid.',
          cues: { breath: 'breath', center: 'center', branches: 'branches', ends: 'ends', pair: 'pair', partial: 'partial', mix: 'mix' },
        },
        // b6
        {
          say: 'A big campus: three tiers. One building: collapsed core. Heavy server-to-server traffic: spine and leaf. Traffic crossing the edge: north-south. Staying inside: east-west.',
          cues: { campus: 'campus', building: 'building', servertoserver: 'server-to-server', edge: 'edge', inside: 'inside' },
        },
        // b7
        {
          say: 'And watch for two traps. Two leaves cabled straight to each other for capacity break the design: capacity comes from adding spines. And access lists on the core are the wrong layer: policy belongs at distribution, so the core stays fast.',
          cues: { traps: 'traps', leaves: 'leaves', break: 'break', spines: 'spines', access: 'access', wrong: 'wrong', distribution: 'distribution', fast: 'fast' },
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
        rowCues: ['p', 'l17', 'l18', 'l19', 'quiz', 'next'],
        previewRows: true,
        pagesDesc: [['Day 1: all ten pages', 'day1']],
        lineCues: { l17: { desc: 'd17', opens: 'o17' }, l18: { desc: 'd18', opens: 'o18' }, l19: { desc: 'd19', opens: 'o19' } },
        // homework only: each lab row carries its day (overrides the intro's LAB_DESC_1_6)
        labDesc: {
          'ch1-6-draw-the-map': 'Day 2 · Map it with CDP',
          'ch1-6-three-clinics': 'Day 2 · Hub-and-spoke vs mesh',
          'ch1-6-spine-and-leaf': 'Day 3 · Build a small fabric',
        },
        // Component change 4: `descAppend` takes a LIST of [text, cue, lineIndex] per row, each typing on its own cue.
        // `{ d }` = desktop only (phones draw nothing: Lab 17's phone second line is the 32-character opens line);
        // `{ p }` = phone only. Plan homework b1 types "(Lab 16" on «sixteen» and completes "· Reading the Nameplates)" on
        // «nameplates»: one entry typing on «sixteen» (the component may split it at «nameplates»; unsure, see the
        // `descAppendParts` note below).
        descAppend: {
          // phone: no Lab 17 append (its line 1 is the 32-character opens line; "· keep the save" ran off the frame)
          l17: { d: [['saves brightwater-1-6-map.pkt → 1.7', 'keepmap', 1]], p: [['· keep the save', 'keepmap', 0]] },
          l18: { d: [['saves brightwater-1-6-branches.pkt → 1.7', 'branches', 1]], p: [['· keep the save', 'branches', 1]] },
        },
        // plan homework b1: the Lab 16 append types in two parts, "(Lab 16" on «sixteen», then "· Reading the Nameplates)"
        // on «nameplates» (kept here for the builder in case the component types an entry in parts)
        // desktop line 0 is just "(Lab 16)": the full lab name ran into the right-hand "saves …" text (shared-drawings check)
        // rowPulse { cueKey: rowCueKey }: b4 «Keep» the Lab 17 row pulses, «save→today» the Lab 18 row (plan
        // Component change 4: { keep: 'l17', today: 'l18' }); the other pulses / glows in the SHOW lines (b0 «shapes» the
        // pages description, b1 «first» the Lab 17 row, b2 «mesh» Lab 18, b3 «riversides» Lab 19, b4 «hwrow» every row in
        // turn and «hwsteps» Lab 17 glows, b5 «eighty» the quiz row's "80% finishes the chapter", «there» the next row)
        // are listed in `rowPulseMore` for the builder
        rowPulse: { keep: 'l17', today: 'l18' },
        rowPulseMore: { shapes: 'p', first: 'l17', mesh: 'l18', riversides: 'l19', hwsteps: 'l17', eighty: 'quiz', there: 'next' },
        rowPulseAll: 'hwrow',
        rowGlyphs: { l17: [['cdp-ring', 'cdp'], ['star-topo', 'shape'], ['ns', 'flows']] },
        // `sub` with a phone form, pulsed on «three→days»
        sub: { d: 'Before the next chapter · about 4 hours over 3 days', p: 'About 4 hours · 3 days' },
        subCue: 'days',
        rowDesc: {
          // phone Lab 17: a shorter purpose so line 0 has room for "· keep the save" (line 1 is the 32-character opens line)
          l17: { d: 'Day 2 · Map it with CDP', p: 'Day 2 · CDP map' },
          quiz: { d: 'Day 3 · covers every page', p: ['Day 3 · covers every page', '80% finishes the chapter'] },
          next: { d: 'IPv4 Addressing and Subnetting', p: 'IPv4 addressing and subnetting' },
        },
        // b5: the next row's description starts typing on «/30s→30s» and finishes on «subnetting»
        rowDescCues: { next: '30s', nextDone: 'subnetting' },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is about four hours, so spread it over three days. Day one: read all ten pages, about eighty minutes.',
          cues: { class: 'class', p: 'homework', days: 'three', day1: 'ten', shapes: 'eighty' },
        },
        // b1
        {
          say: 'Day two: Lab seventeen, Draw the Map, about forty minutes. It opens the file you saved at the end of Lab sixteen, Reading the Nameplates; if you don\'t have it, do that lab first.',
          cues: { day2: 'two', l17: 'seventeen', d17: 'minutes', o17: 'opens', sixteen: 'sixteen', nameplates: 'nameplates', first: 'first' },
        },
        // b2
        {
          say: 'You\'ll let CDP draw the clinic\'s map, name every shape on it, and sort its traffic flows. Then Lab eighteen, Three Clinics, about fifty-five minutes, in a new empty file: hub and spoke, then a full mesh.',
          cues: { cdp: 'cdp', shape: 'shape', flows: 'flows', l18: 'eighteen', d18: 'fifty-five', o18: 'empty', mesh: 'mesh' },
        },
        // b3
        {
          say: 'Day three: Lab nineteen, Spine and Leaf, about an hour, in another new file, where you build Riverside\'s fabric. Then take the chapter quiz.',
          cues: { day3: 'day', l19: 'nineteen', d19: 'hour', o19: 'another', riversides: 'riverside\'s', quiz: 'quiz' },
        },
        // b4
        {
          say: 'Keep the files these labs save: chapter one point seven\'s labs open the map from Lab seventeen and the branches from Lab eighteen. Every row in the homework list under this video opens its steps.',
          cues: { keep: 'keep', today: 'save', keepmap: 'map', branches: 'branches', hwrow: 'row', hwsteps: 'steps' },
        },
        // b5
        {
          say: 'Score eighty percent, and chapter one point six is done. Next class is chapter one point seven: what all those /30s in today\'s labs really mean. IPv4 addressing and subnetting. I\'ll see you there.',
          cues: { eighty: 'eighty', next: 'next', '30s': '/30s', subnetting: 'subnetting', there: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_1_6
