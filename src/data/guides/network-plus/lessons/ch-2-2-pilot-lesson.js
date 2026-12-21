// Narrated lesson for chapter 2.2. An original script written for listening (not the chapter text read aloud).
// Narration rules: say "switch one" (not SW1) and spell out numbers as they should be spoken; never refer to colours
// (themes change them), refer to on-screen labels instead; one idea per beat; explain a label before it appears.
// Scene: { id, title, page (section id to read more), visual, beats: [{ say, show }], question? }
// visual: { kind: 'stage', stage } draws nodes and links; { kind: 'card', heading } shows bullets.
// show is merged beat by beat within a scene, except packets (per beat). Keys: colors {node: css var}, badges {node: text}, subs {node: second line under a PC},
// ports [{ link, at, text, tone }], blocked [linkId], down [linkId], hidden [nodeId], table { title, head, rows },
// callouts [{ at, text ('\n' for 2 lines), side above|below|left|right, delay }] and flash [nodeIds] are per beat; legend (text under the stage); links may set labelAt (0–1 along the link); nodes may set subSide: 'right' | 'below-right', ports [{ link, at, text, tone, flip (put the pill on the other side of the link) }], a stage may set padLeft (extra room on the left for callouts), bullets [text], packets [{ path [nodeIds], label, color, delay, stop (0–1: stop part-way along the last hop) }].

const SWITCH_LAN = {
  nodes: [
    { id: 'SW', type: 'switch', x: 300, y: 120, label: 'Switch', wide: 380 },
    { id: 'A', type: 'pc', x: 90, y: 290, label: 'PC A' },
    { id: 'B', type: 'pc', x: 230, y: 290, label: 'PC B' },
    { id: 'C', type: 'pc', x: 370, y: 290, label: 'PC C' },
    { id: 'D', type: 'pc', x: 510, y: 290, label: 'PC D' },
  ],
  links: [
    { id: 'la', a: 'SW', b: 'A', aPort: -150, aPortLabel: '1' },
    { id: 'lb', a: 'SW', b: 'B', aPort: -50, aPortLabel: '2' },
    { id: 'lc', a: 'SW', b: 'C', aPort: 50, aPortLabel: '3' },
    { id: 'ld', a: 'SW', b: 'D', aPort: 150, aPortLabel: '4' },
  ],
}

const TWO_SWITCHES = {
  nodes: [
    { id: 'SW1', type: 'switch', x: 160, y: 110, label: 'SW1' },
    { id: 'SW2', type: 'switch', x: 440, y: 110, label: 'SW2' },
    { id: 'A', type: 'pc', x: 60, y: 265, label: 'Staff A' },
    { id: 'C', type: 'pc', x: 165, y: 285, label: 'Exam C' },
    { id: 'E', type: 'pc', x: 270, y: 265, label: 'Attacker' },
    { id: 'B', type: 'pc', x: 385, y: 285, label: 'Staff B' },
    { id: 'D', type: 'pc', x: 530, y: 265, label: 'Exam D' },
  ],
  links: [
    { id: 'trunk', a: 'SW1', b: 'SW2', label: 'trunk', thick: true },
    { id: 'la', a: 'SW1', b: 'A' },
    { id: 'lc', a: 'SW1', b: 'C' },
    { id: 'le', a: 'SW1', b: 'E' },
    { id: 'lb', a: 'SW2', b: 'B' },
    { id: 'ld', a: 'SW2', b: 'D' },
  ],
}

const TRIANGLE = {
  padLeft: 130,
  nodes: [
    { id: 'SW1', type: 'switch', x: 300, y: 60, label: 'SW1', sub: 'ID 32769 · …:01', subSide: 'right' },
    { id: 'SW2', type: 'switch', x: 130, y: 220, label: 'SW2', sub: 'ID 32769 · …:02', subSide: 'below-right' },
    { id: 'SW3', type: 'switch', x: 470, y: 220, label: 'SW3', sub: 'ID 32769 · …:03' },
    { id: 'PC', type: 'pc', x: 130, y: 322, label: 'PC' },
  ],
  links: [
    { id: 'l12', a: 'SW1', b: 'SW2' },
    { id: 'l13', a: 'SW1', b: 'SW3' },
    { id: 'l23', a: 'SW2', b: 'SW3' },
    { id: 'lp', a: 'SW2', b: 'PC' },
  ],
}

const STAFF = 'var(--accent-purple)'
const EXAM = 'var(--accent-blue)'
const PLAIN = 'var(--text-secondary)'
const BAD = 'var(--error)'
const STP_LEGEND = 'Every link: 1 Gbps, cost 4 · DP = designated port (forwards) · RP = root port (forwards) · BLOCK = blocked port'

const ELECTED = [
  { link: 'l12', at: 'SW1', text: 'DP', flip: true }, { link: 'l13', at: 'SW1', text: 'DP' },
  { link: 'l12', at: 'SW2', text: 'RP', flip: true }, { link: 'l13', at: 'SW3', text: 'RP' },
  { link: 'l23', at: 'SW2', text: 'DP' }, { link: 'l23', at: 'SW3', text: 'BLOCK', tone: 'error' },
]

const RAPID = [
  'Voice VLAN: the phone\'s traffic gets its own VLAN and priority',
  'SVI: a VLAN\'s own IP interface on the switch; layer 3 switches route with them',
  'Link aggregation (LACP): several cables act as one link',
  'Duplex mismatch: slow link full of errors; set both ends the same way',
  'PortFast + BPDU guard on desk ports',
  'Jumbo frames (MTU 9000) must be allowed on every hop',
]

const WRAP = [
  'Learn from the source, forward by the destination, flood when unsure',
  'VLANs separate networks; access ports belong to one VLAN',
  'Trunks tag; the native VLAN is untagged, must match, and shouldn\'t be VLAN 1',
  'Spanning tree: root, root ports, designated ports, block the rest',
  'Next: read the chapter, try the election diagram, take the quiz, then Labs 29–31',
]

const LESSON_2_2 = {
  chapter: '2.2',
  title: 'Switching, explained with animations',
  minutes: 14,
  blurb: 'A narrated walkthrough: watch a switch learn and forward, VLANs and trunk tags, the native VLAN trap, and how spanning tree breaks loops. Three pause-and-answer questions along the way.',
  scenes: [
    {
      id: 'intro',
      title: 'What this lesson covers',
      page: 'switching-basics',
      visual: { kind: 'card', heading: 'In this lesson', icon: '🔀' },
      beats: [
        { say: 'Every desk, phone, and printer in a building plugs into a switch. So many exam questions are really switch problems: something\'s broken, and you pick the setting that fixes it.', show: { bullets: [] } },
        { say: 'First, we\'ll watch a switch make its decisions, frame by frame: how it learns where every device is.', show: { bullets: ['How a switch learns and forwards'] } },
        { say: 'Then VLANs, which split one switch into separate networks; trunks, which carry many VLANs on one cable, and the trap hiding on every trunk; and spanning tree, which stops a loop from taking down a whole floor.', show: { bullets: ['How a switch learns and forwards', 'VLANs and trunks', 'The native VLAN trap', 'Spanning tree, step by step'] } },
        { say: 'Three times I\'ll stop and ask you a question. Try to answer before you look. The chapter pages have every detail; this lesson gives you the ideas first.', show: { bullets: ['How a switch learns and forwards', 'VLANs and trunks', 'The native VLAN trap', 'Spanning tree, step by step', 'Three pause-and-answer questions'] } },
      ],
    },
    {
      id: 'forwarding',
      title: 'How a switch learns and forwards',
      page: 'switching-basics',
      visual: { kind: 'stage', stage: SWITCH_LAN },
      beats: [
        { say: 'Here\'s one switch with four computers, on ports one to four. Next to it is the switch\'s MAC address table: its list of which device lives on which port. The switch has just been turned on, so the table is empty.', show: { table: { title: 'MAC address table', head: ['MAC', 'Port'], rows: [] } } },
        { say: 'PC A sends a frame to PC C. As it arrives on port one, the switch reads the source address and writes it down: A lives on port one. That\'s called learning, and it always uses the source address.', show: { flash: ['SW'], callouts: [{ at: 'SW', text: 'Learned: A is on port 1', delay: 0.9 }], table: { title: 'MAC address table', head: ['MAC', 'Port'], rows: [['A', 'port 1']] }, packets: [{ path: ['A', 'SW'], label: 'to C' }] } },
        { say: 'Now the destination. C isn\'t in the table yet, so the switch does the only safe thing: it floods. A copy goes out every port except the one it came in on.', show: { flash: ['SW'], callouts: [{ at: 'SW', text: 'C? Not in my table.\nFlood it!' }], packets: [{ path: ['SW', 'B'] }, { path: ['SW', 'C'] }, { path: ['SW', 'D'] }] } },
        { say: 'B and D see the frame isn\'t for them, and throw it away. C keeps it.', show: { callouts: [{ at: 'B', text: 'Not for me' }, { at: 'C', text: 'For me!' }, { at: 'D', text: 'Not for me' }] } },
        { say: 'C replies to A. The reply arrives on port three, so the switch writes down: C lives on port three.', show: { flash: ['SW'], callouts: [{ at: 'SW', text: 'Learned: C is on port 3', delay: 0.9 }], table: { title: 'MAC address table', head: ['MAC', 'Port'], rows: [['A', 'port 1'], ['C', 'port 3']] }, packets: [{ path: ['C', 'SW'], label: 'to A' }] } },
        { say: 'This time the switch knows exactly where A is. The reply goes out one port, and nobody else sees it.', show: { callouts: [{ at: 'SW', text: 'I know A: port 1 only' }], packets: [{ path: ['SW', 'A'], label: 'to A' }] } },
        { say: 'That\'s the whole job. Learn from the source. Forward by the destination. Flood when unsure.', show: { callouts: [{ at: 'SW', text: 'Learn · Forward · Flood' }] } },
        { say: 'One more thing to notice. Broadcasts, like an ARP request asking "who has this IP address?", are always flooded, so every device hears them. Keep that in mind: it\'s why we split networks up.', show: { packets: [{ path: ['A', 'SW'], label: 'broadcast' }, { path: ['SW', 'B'], delay: 0.8 }, { path: ['SW', 'C'], delay: 0.8 }, { path: ['SW', 'D'], delay: 0.8 }] } },
      ],
    },
    {
      id: 'q1',
      title: 'Pause: unknown destination',
      page: 'switching-basics',
      visual: { kind: 'card', heading: 'Your turn' },
      beats: [
        { say: 'Your turn. A switch gets a frame for a MAC address that isn\'t in its table. What does it do? Pick an answer on screen.', show: { bullets: [] } },
      ],
      question: {
        q: 'A switch receives a frame whose destination MAC address is not in its table. What does it do?',
        options: { A: 'Drops the frame and waits for an ARP', B: 'Sends it to the default gateway only', C: 'Floods it out every other port', D: 'Returns it out the port it arrived on' },
        answer: 'C',
        explain: {
          A: 'Switches don\'t drop frames for an unknown destination; they flood them.',
          B: 'Switches forward by MAC address, not by gateway.',
          C: 'Correct. Unknown destinations and broadcasts are flooded out every port except the one the frame came in on.',
          D: 'A switch never sends a frame back out the port it arrived on.',
        },
      },
    },
    {
      id: 'vlans',
      title: 'VLANs: one switch, separate networks',
      page: 'vlans',
      visual: { kind: 'stage', stage: SWITCH_LAN },
      beats: [
        { say: 'Same switch. Now we split it in two using VLANs. A VLAN, a virtual LAN, is a separate network inside a switch. A and B are staff computers in VLAN ten. C and D are exam-room computers in VLAN twenty. Watch the labels on their ports.', show: { colors: { A: STAFF, B: STAFF, C: EXAM, D: EXAM }, subs: { A: 'VLAN 10', B: 'VLAN 10', C: 'VLAN 20', D: 'VLAN 20' } } },
        { say: 'A sends a broadcast. Watch where it goes. It reaches B, and stops. C and D never see it. Each VLAN is its own broadcast domain: its own separate network, normally with its own IP subnet.', show: { callouts: [{ at: 'SW', text: 'VLAN 10 only', delay: 0.8 }], packets: [{ path: ['A', 'SW'], label: 'broadcast', color: STAFF }, { path: ['SW', 'B'], color: STAFF, delay: 0.8 }] } },
        { say: 'Here\'s the clever part. The computers don\'t know VLANs exist. The switch decides by port. Port three is set to VLAN twenty. A port that belongs to just one VLAN like this is called an access port. So whatever you plug into port three joins the exam VLAN. Moving a desk to another VLAN is one command, not a new cable.', show: { subs: { C: 'access: VLAN 20' } } },
        { say: 'To get from VLAN ten to VLAN twenty, traffic has to be routed, just like router on a stick in chapter two point one. A router can do it, or a layer three switch, which is a switch that can also route. And that\'s useful: the router is where you put the rules about who may talk to whom.', show: { callouts: [{ at: 'SW', text: 'Other VLAN:\nneeds a router', delay: 0.9 }], packets: [{ path: ['A', 'SW'], label: 'to C: needs routing', color: STAFF }] } },
        { say: 'One catch. A VLAN lives in the switch\'s VLAN database. Delete a VLAN while ports are still assigned to it, and those ports go dark until the VLAN is created again.', show: { colors: { C: BAD, D: BAD }, subs: { C: 'VLAN deleted', D: 'VLAN deleted' } } },
      ],
    },
    {
      id: 'trunks',
      title: 'Trunks and tags',
      page: 'trunking',
      visual: { kind: 'stage', stage: TWO_SWITCHES },
      beats: [
        { say: 'VLANs usually stretch across several switches. Here are two switches, each with a staff computer and an exam computer, and one cable between them, called a trunk. That cable has to carry both VLANs. So how does switch two know which VLAN a frame belongs to?', show: { hidden: ['E'], colors: { A: STAFF, B: STAFF, C: EXAM, D: EXAM }, subs: { A: 'VLAN 10', B: 'VLAN 10', C: 'VLAN 20', D: 'VLAN 20' } } },
        { say: 'Exam computer C sends a frame. It leaves C as a plain frame, with no tag. As it enters the trunk, switch one adds a small label called a tag. The tag says: VLAN twenty.', show: { callouts: [{ at: 'SW1', text: 'Add tag: VLAN 20', delay: 0.9 }], packets: [{ path: ['C', 'SW1'], label: 'no tag', color: EXAM }, { path: ['SW1', 'SW2'], label: 'tag: VLAN 20', color: EXAM, delay: 0.8 }] } },
        { say: 'The standard for these tags is called eight oh two dot one Q. Switch two reads the twenty, removes the tag, and delivers the frame only to its VLAN twenty ports. D gets it. B, in the staff VLAN, never does. The computers never see a tag at all.', show: { flash: ['SW2'], callouts: [{ at: 'SW2', text: 'Tag 20 → remove it,\nsend to VLAN 20 ports' }], packets: [{ path: ['SW2', 'D'], label: 'no tag', color: EXAM }] } },
        { say: 'Inside the tag, twelve bits hold the VLAN number. That allows about four thousand VLANs; two values are reserved, so usable VLANs run from one to four thousand and ninety-four. The tag also has a few priority bits, which phones use, as you\'ll see at the end.', show: { packets: [] } },
        { say: 'Two habits for the exam and the job. Allow only the VLANs a trunk actually needs. And turn trunking on by hand at both ends, with automatic negotiation switched off. Otherwise a laptop pretending to be a switch can ask a port to become a trunk, and see every VLAN.', show: { ports: [{ link: 'trunk', at: 'SW1', text: 'allowed 10,20' }, { link: 'trunk', at: 'SW2', text: 'allowed 10,20', flip: true }] } },
      ],
    },
    {
      id: 'native',
      title: 'The native VLAN trap',
      page: 'native-vlan',
      visual: { kind: 'stage', stage: TWO_SWITCHES },
      beats: [
        { say: 'One VLAN on every trunk is special. Its frames cross without a tag. It\'s called the native VLAN, and unless you change it, it\'s VLAN one. Any frame that arrives on a trunk with no tag is assumed to belong to it.', show: { hidden: ['E'], colors: { A: STAFF, B: STAFF, C: EXAM, D: EXAM }, subs: { A: 'VLAN 10', B: 'VLAN 10', C: 'VLAN 20', D: 'VLAN 20' }, ports: [{ link: 'trunk', at: 'SW1', text: 'native 1' }, { link: 'trunk', at: 'SW2', text: 'native 1', flip: true }], packets: [{ path: ['SW1', 'SW2'], label: 'no tag = native', color: PLAIN }] } },
        { say: 'Trap one: both ends must agree. Suppose switch one says the native VLAN is one, and switch two says it\'s nine ninety-nine.', show: { ports: [{ link: 'trunk', at: 'SW1', text: 'native 1' }, { link: 'trunk', at: 'SW2', text: 'native 999', tone: 'error', flip: true }] } },
        { say: 'Frames from VLAN one cross the trunk with no tag, and land in VLAN nine ninety-nine. Two separate networks, silently joined. Cisco switches notice this, log a native VLAN mismatch, and may block those VLANs on the trunk.', show: { callouts: [{ at: 'SW2', text: 'No tag? My native\nis 999. Into 999!', delay: 0.9 }], packets: [{ path: ['SW1', 'SW2'], label: 'VLAN 1 → 999', color: BAD }] } },
        { say: 'Trap two is an attack called VLAN hopping. Now both ends match, on the default, VLAN one. An attacker plugs a laptop into a spare port, which is also in VLAN one. Their software builds a frame with two tags: VLAN one on the outside, VLAN twenty hidden inside.', show: { hidden: [], colors: { E: BAD }, subs: { E: 'VLAN 1' }, ports: [{ link: 'trunk', at: 'SW1', text: 'native 1' }, { link: 'trunk', at: 'SW2', text: 'native 1', flip: true }], packets: [{ path: ['E', 'SW1'], label: 'tags 1 + 20', color: BAD }] } },
        { say: 'Switch one sees the outer tag is its native VLAN, so it removes that tag and sends the frame across. But the inner tag is still there.', show: { flash: ['SW1'], callouts: [{ at: 'SW1', text: 'Outer tag = native.\nRemove it.' }], packets: [{ path: ['SW1', 'SW2'], label: 'tag 20 left', color: BAD }] } },
        { say: 'Switch two reads that inner tag, VLAN twenty, and delivers the frame into the exam VLAN. Replies can\'t find their way back to the attacker, but they can still send traffic in, and that\'s enough to do damage.', show: { flash: ['SW2'], callouts: [{ at: 'SW2', text: 'Tag 20? Into VLAN 20.' }], packets: [{ path: ['SW2', 'D'], label: 'into VLAN 20', color: BAD }] } },
        { say: 'The fix is simple. On both ends of every trunk, set the native VLAN to one nobody uses, such as nine ninety-nine. And move spare ports out of VLAN one, into an unused VLAN, and shut them down.', show: { colors: { E: PLAIN }, subs: { E: 'unused VLAN, shut' }, ports: [{ link: 'trunk', at: 'SW1', text: 'native 999' }, { link: 'trunk', at: 'SW2', text: 'native 999', flip: true }] } },
      ],
    },
    {
      id: 'q2',
      title: 'Pause: stop the hop',
      page: 'native-vlan',
      visual: { kind: 'card', heading: 'Your turn' },
      beats: [
        { say: 'Your turn. An audit finds every trunk using native VLAN one, and spare ports still in VLAN one. Which change stops the double-tagging attack you just saw? Pick an answer on screen.', show: { bullets: [] } },
      ],
      question: {
        q: 'An audit finds that every trunk uses native VLAN 1, and spare access ports are also in VLAN 1. Which change best prevents double-tagging VLAN hopping?',
        options: { A: 'Enable PortFast on every spare port', B: 'Add VLAN 1 to every allowed list', C: 'Use an unused native VLAN on both ends', D: 'Turn the trunk negotiation back on' },
        answer: 'C',
        explain: {
          A: 'PortFast only speeds up spanning tree on desk ports; it doesn\'t stop tagged frames.',
          B: 'Allowing VLAN 1 everywhere keeps the attack path open.',
          C: 'Correct. With an unused native VLAN that no access port belongs to (set the same on both ends), the outer tag never matches, so the inner tag can\'t slip across. Moving spare ports out of VLAN 1 helps too.',
          D: 'Negotiation makes things worse: a device could talk its way into a trunk.',
        },
      },
    },
    {
      id: 'loops',
      title: 'Why loops are deadly',
      page: 'spanning-tree',
      visual: { kind: 'stage', stage: TRIANGLE },
      beats: [
        { say: 'Now redundancy. Three switches, linked in a triangle, so any one cable can fail and everyone stays connected. Sounds sensible. But to a frame, a triangle is a loop.', show: {} },
        { say: 'IP packets carry a time-to-live that counts down at every router. Ethernet frames don\'t have one, so nothing ever tells a frame to give up.', show: {} },
        { say: 'Watch one broadcast. The PC sends it to switch two. Switch two floods it both ways. Switches one and three flood it on, and the copies come back around the triangle, and around again.', show: { packets: [{ path: ['PC', 'SW2'], label: 'broadcast' }, { path: ['SW2', 'SW1', 'SW3', 'SW2', 'SW1'], delay: 0.8 }, { path: ['SW2', 'SW3', 'SW1', 'SW2', 'SW3'], delay: 0.8 }] } },
        { say: 'Every lap makes more copies. Within seconds the links are full: a broadcast storm. The MAC tables keep changing their minds, because the same computer seems to appear on different ports. Everything on those switches stops working.', show: { flash: ['SW1', 'SW2', 'SW3'], callouts: [{ at: 'SW1', text: 'Broadcast storm!', side: 'left' }], packets: [{ path: ['SW1', 'SW3', 'SW2', 'SW1'], color: BAD }, { path: ['SW3', 'SW2', 'SW1', 'SW3'], color: BAD }, { path: ['SW2', 'SW1', 'SW3', 'SW2'], color: BAD }, { path: ['SW1', 'SW2', 'SW3', 'SW1'], color: BAD, delay: 0.4 }, { path: ['SW3', 'SW1', 'SW2', 'SW3'], color: BAD, delay: 0.4 }] } },
        { say: 'The cure is a protocol called spanning tree. The switches agree on which ports to block, so there\'s exactly one path between any two points. The blocked links stay plugged in as spares, ready if an active link fails.', show: { blocked: ['l23'] } },
      ],
    },
    {
      id: 'election',
      title: 'Spanning tree, step by step',
      page: 'stp-election',
      visual: { kind: 'stage', stage: TRIANGLE },
      beats: [
        { say: 'Here\'s how they decide. Switches swap short messages called BPDUs, that\'s B P D Us, and use them to agree in four steps. Step one: elect a root bridge. Bridge is just an old word for switch. The root is the centre of the tree.', show: { legend: STP_LEGEND } },
        { say: 'Each switch has a bridge ID: a priority number, then its MAC address. The lowest ID wins. Out of the box every switch has the same priority, so it usually comes down to the MAC address. On screen, all three show the same priority, thirty-two thousand, seven hundred and sixty-nine: that\'s Cisco\'s default plus the VLAN number.', show: {} },
        { say: 'Switch one\'s MAC address ends in zero one, the lowest, so switch one becomes the root. All of the root\'s ports forward. On screen, D P means designated port: the forwarding port for that link.', show: { flash: ['SW1'], callouts: [{ at: 'SW1', text: 'Lowest ID:\nI\'m root', side: 'left' }], badges: { SW1: 'ROOT' }, ports: [{ link: 'l12', at: 'SW1', text: 'DP', flip: true }, { link: 'l13', at: 'SW1', text: 'DP' }] } },
        { say: 'Step two: every other switch picks one root port, its cheapest way to the root. Faster links cost less. In the classic cost table the exam uses, a gigabit link costs four.', show: {} },
        { say: 'For switch two, the direct link costs four, and going round through switch three costs eight. So switch two\'s root port, R P on screen, faces switch one. Switch three does the same.', show: { callouts: [{ at: 'SW2', text: 'Direct: 4\nvia SW3: 8', side: 'left' }], ports: [{ link: 'l12', at: 'SW1', text: 'DP', flip: true }, { link: 'l13', at: 'SW1', text: 'DP' }, { link: 'l12', at: 'SW2', text: 'RP', flip: true }, { link: 'l13', at: 'SW3', text: 'RP' }] } },
        { say: 'Step three: on every link, one end is the designated port, the end closer to the root. On the link between switches two and three, both ends have a cost of four to the root. A tie. The lower bridge ID breaks it, so switch two\'s end is designated.', show: { ports: ELECTED.slice(0, 5) } },
        { say: 'Step four: anything left over blocks. Switch three\'s port toward switch two is neither a root port nor a designated port, so it blocks. The loop is broken, and every switch can still reach every other one, through switch one.', show: { flash: ['SW3'], callouts: [{ at: 'SW3', text: 'Not root, not designated:\nblock', side: 'below' }], ports: ELECTED, blocked: ['l23'] } },
        { say: 'Watch the broadcast now. It reaches every switch once. The copy sent toward switch three\'s blocked port is thrown away. No storm.', show: { packets: [{ path: ['PC', 'SW2', 'SW1', 'SW3'], label: 'broadcast' }, { path: ['SW2', 'SW3'], delay: 0.8, color: BAD, stop: 0.7, label: 'dropped' }] } },
        { say: 'Now suppose the link from switch two to switch one fails. Switch three\'s blocked port opens and becomes the designated port, and switch two\'s port toward switch three becomes its new root port: it reaches the root through switch three instead. Classic spanning tree takes thirty to fifty seconds to do that. Rapid spanning tree takes about one second.', show: { callouts: [{ at: 'SW2', text: 'New route:\nvia SW3', side: 'left' }], down: ['l12'], blocked: [], ports: [{ link: 'l13', at: 'SW1', text: 'DP' }, { link: 'l13', at: 'SW3', text: 'RP' }, { link: 'l23', at: 'SW3', text: 'DP' }, { link: 'l23', at: 'SW2', text: 'RP' }] } },
        { say: 'One more tip. Choose your root on purpose. Give your core switch a lower priority, such as four thousand and ninety-six. Otherwise the oldest switch in some closet may win the election.', show: { down: [], ports: ELECTED, blocked: ['l23'] } },
      ],
    },
    {
      id: 'q3',
      title: 'Pause: a slower link',
      page: 'stp-election',
      visual: { kind: 'card', heading: 'Your turn' },
      beats: [
        { say: 'Last one. Same triangle with switch one as root, but the link between switch one and switch three is a slower, hundred-megabit link, costing nineteen. The other two links still cost four each. Which port becomes switch three\'s root port?', show: { bullets: [] } },
      ],
      question: {
        q: 'Same triangle with SW1 as root, but the SW1–SW3 link is 100 Mbps (cost 19). The other two links are gigabit (cost 4). Which port becomes SW3\'s root port?',
        options: { A: 'The port toward SW2, total cost 8', B: 'The port toward SW1, total cost 19', C: 'Both ports, sharing the load', D: 'Neither; SW3 becomes the new root' },
        answer: 'A',
        explain: {
          A: 'Correct. Going through SW2 costs 4 + 4 = 8, which beats 19 direct. The slow link ends up as the blocked one.',
          B: 'The direct link is shorter but slower: 19 is more than 8.',
          C: 'A switch has exactly one root port for each spanning tree.',
          D: 'The root is chosen by bridge ID, which hasn\'t changed, so SW1 stays root.',
        },
      },
    },
    {
      id: 'rapid-fire',
      title: 'Six more settings to look for',
      page: 'compare',
      visual: { kind: 'card', heading: 'Six more settings to look for', icon: '🧰' },
      beats: [
        { say: 'The chapter covers six more settings. Here\'s each one, tied to something you just saw, so you know what to look for when you read.', show: { bullets: [] } },
        { say: 'Voice VLAN. A phone and a PC often share one wall port. The phone puts its own traffic in a separate voice VLAN, and uses those priority bits in the tag so calls go first.', show: { bullets: RAPID.slice(0, 1) } },
        { say: 'S V I, a switched virtual interface. It gives a VLAN its own IP address on the switch itself. A layer three switch uses these to route between VLANs: router on a stick, without the separate router.', show: { bullets: RAPID.slice(0, 2) } },
        { say: 'Link aggregation. Several cables between two switches are bundled into one bigger link, usually agreed with a protocol called L A C P. Spanning tree then treats the bundle as one link, so none of the cables sit blocked.', show: { bullets: RAPID.slice(0, 3) } },
        { say: 'Duplex is whether both ends can talk at the same time. If one end is set to full duplex and the other ends up at half, the link is slow and full of errors. Set both ends the same way.', show: { bullets: RAPID.slice(0, 4) } },
        { say: 'PortFast lets a desk port skip spanning tree\'s thirty-second wait. B P D U guard shuts that port down if a switch\'s B P D U messages ever arrive on it, because a switch has no business on a desk port.', show: { bullets: RAPID.slice(0, 5) } },
        { say: 'And jumbo frames. Raising the maximum frame size, the M T U, to about nine thousand bytes only works if every device on the path allows it. Otherwise the big frames are dropped.', show: { bullets: RAPID } },
      ],
    },
    {
      id: 'wrap',
      title: 'Wrap-up',
      page: 'compare',
      visual: { kind: 'card', heading: 'What to remember', icon: '🧠' },
      beats: [
        { say: 'Let\'s wrap up. A switch learns from source addresses, forwards by destination, and floods when it\'s unsure.', show: { bullets: WRAP.slice(0, 1) } },
        { say: 'VLANs split one switch into separate networks, and an access port belongs to just one VLAN.', show: { bullets: WRAP.slice(0, 2) } },
        { say: 'Trunks carry many VLANs, tagged. The native VLAN is the exception: untagged, the same on both ends, and not left on VLAN one.', show: { bullets: WRAP.slice(0, 3) } },
        { say: 'Spanning tree elects a root, picks root ports and designated ports by cost, and blocks the rest, so redundancy never becomes a loop.', show: { bullets: WRAP.slice(0, 4) } },
        { say: 'Next, read the chapter for the full detail, try the interactive spanning tree diagram on the election page, and take the chapter quiz. Then labs twenty-nine to thirty-one have you build all of this in Packet Tracer. Thanks for watching.', show: { bullets: WRAP } },
      ],
    },
  ],
}

export default LESSON_2_2
