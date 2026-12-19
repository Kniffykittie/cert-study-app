// Narrated video lesson for chapter 1.8, PART 2 of 2: "New wrappers, new addresses" (chapter pages 4 and 9–11: vxlan,
// ipv6, ipv6-transition, compare). Same version 2 template and the same source-of-truth rules as Part 1 (see the header
// of ch-1-8-lesson.js): this file is GENERATED from the approved plan, docs/video-plans/network-plus-1-8b.md (APPROVED
// v3), by the scratchpad generator l18/L/gen_p2.py; every `say` is the plan's SAY line word for word, and every cue
// comes from its SHOW lines (default key = the normalised word + the beat number, + 'k<n>' for «word#n»; «word→key» = an
// explicit key). The shared sections (map, learning path, shared components, component changes) are in Part 1's plan.
// Animation components: np-1-8.js (shared: ClinicWan, Laptop, FeatureTracker, WrapBar, HexTiles), np-1-8c.js (open,
// vxlan-why, vxlan-wrap, vxlan-walk, headers' `headers-mtu` builder, tenants, dci), np-1-8d.js (ipv6-why, hex, shorten,
// expand, prefixes, types, no-broadcast) and np-1-8e.js (slaac, eui64, dual-stack, tunnel, nat64, which-tool, final);
// headers b0–b3 use np-1-1's `header-fields` (with CC9's ruler); title, map, plan, next and homework are teach.js scenes.
//
// Story: two kinds of address trouble. A cloud provider's two customers both built on 10.0.0.0/24 in one data center,
// and IPv4 has run out, so the clinic's provider hands it a block like 2001:db8:10::/48; then Dana's phone gets only
// IPv6 while WebHost has only IPv4. The four jobs go on Dana's whiteboard (1 Two customers, 2 Riverside, 3 New block,
// 4 Dana's phone), each docking as a chip while its scenes work on it and ticked where it's solved: tenants b2, dci b2,
// prefixes b7, nat64 b8; final closes the board. Three spoken guesses, each answered aloud in the next beat (pauses stay
// off by default; each carries a `predict` object written here from the plan's "Predicts" section): vxlan-walk b3 → b4
// (G1), expand b0 → b1 (G2), nat64 b4 → b5 (G3).
//
// Scenes (26, 156 beats, 6,040 words after the round 1 video panel; 149 / 5,772 before): open (wrap-open) · title (title-icons) · map (part-map, current 1) · plan
// (class-plan intro, doneSummary) · vxlan-why · vxlan-wrap · vxlan-walk · headers (header-fields + headers-mtu) ·
// tenants (vxlan-tenants) · dci (exam pin) · ipv6-why · hex (hex-digits, match cut) · shorten (hex-shorten) · expand
// (hex-expand) · prefixes (ipv6-prefix) · types (ipv6-types, exam pin) · no-broadcast (ipv6-ndp) · slaac (ipv6-slaac) ·
// eui64 · dual-stack · tunnel (ipv6-tunnel) · nat64 · which-tool (exam pin) · final (wrap-final) · next (part-map
// closing) · homework (class-plan homework + footNote). Sound effects (plan Conventions): `chime` payoffs only (tenants
// `job2`, dci `job2`, prefixes `job6`, nat64 `job8`, final `done1`, next `ch`), `buzz` the three red faults (vxlan-why
// b3's unreachable VM, headers b4's dropped frame, types b2's "DHCP failed"), `tick` the counters (hex b0, prefixes b3),
// `whoosh` the VM's move (vxlan-why b2) and the travelling chips (vxlan-wrap b3, vxlan-walk b3, tenants b1, dci b2).
// Not recorded yet: no audio module.

import { CHAPTER_1_8_MAP } from './ch-1-8-lesson'

const LESSON_1_8B = {
  id: 'np-1-8b',
  version: 2,
  title: 'Modern Network Environments, Part 2: New Wrappers, New Addresses',
  partTitle: 'New wrappers, new addresses',
  blurb: 'VXLAN, the wrapper that stretches one layer 2 segment across a routed data center and between data centers, and what it costs in MTU; then IPv6: hex, shortening and expanding addresses, prefixes and Brightwater\'s /48, address types, NDP instead of broadcast, SLAAC and EUI-64 step by step, and getting from IPv4 to IPv6 with dual stack, tunneling, and NAT64 with DNS64.',
  // estimate until recording (plan "Length": ≈ 33 min at 175 wpm, ≈ 35.6 min at 162 wpm)
  minutes: 39,
  // plan "Ready check" (none copied from the quiz; numbers checked with Python's ipaddress; the plan gives each question
  // and its answer, the options and explanations are written here)
  readyCheck: [
    {
      q: 'What does VXLAN carry inside its UDP packets, and on which port?',
      options: { A: 'A whole Ethernet frame, on UDP 4789', B: 'Only the IP packet, without its Ethernet header, on UDP 4789', C: 'A whole Ethernet frame, on TCP 4789', D: 'An 802.1Q-tagged frame, on UDP 1701' },
      answer: 'A',
      explain: {
        A: 'Right. VXLAN is layer 2 encapsulation: the whole frame, MAC addresses included, rides inside UDP to port 4789.',
        B: 'The point of VXLAN is to keep the frame whole, so the VMs see one layer 2 segment. The Ethernet header goes inside too.',
        C: 'VXLAN uses UDP, not TCP: no handshake, and the traffic inside handles its own resends.',
        D: 'VXLAN replaces the 12-bit VLAN tag with a 24-bit VNI, and its port is 4789.',
      },
      rewatch: 'vxlan-wrap',
    },
    {
      q: 'Shorten 2001:0db8:0000:0010:0000:0000:0000:0001.',
      options: { A: '2001:db8:0:10::1', B: '2001:db8::10::1', C: '2001:db8:0:1::1', D: '2001:db8::10:0:0:0:1' },
      answer: 'A',
      explain: {
        A: 'Right. Drop the leading zeros in each group, then replace the longest run of zero groups, the last three before 1, with ::.',
        B: ':: may appear only once, or nobody could tell how many zeros each one hides.',
        C: 'Only LEADING zeros go. The 0 in 0010 is part of the value, so the group is 10, not 1.',
        D: 'That\'s a valid address, but not the shortest: :: must replace the longest run of zero groups.',
      },
      rewatch: 'shorten',
    },
    {
      q: 'How many /64 networks fit in a /60?',
      options: { A: '4', B: '16', C: '60', D: '256' },
      answer: 'B',
      explain: {
        A: 'That would be 2 bits of difference (a /62). From /60 to /64 is 4 bits.',
        B: 'Right. 64 − 60 = 4 bits, and 2 to the 4th is 16.',
        C: 'Count the bits between the prefixes, then raise 2 to that power: 2 to the (64 − 60) = 16.',
        D: 'That\'s a /56: 8 bits, 2 to the 8th. A /60 has 4 bits to spend.',
      },
      rewatch: 'prefixes',
    },
    {
      q: 'A MAC address starts with 0a. With EUI-64, what does that first byte become?',
      options: { A: '0a', B: '08', C: '0b', D: '2a' },
      answer: 'B',
      explain: {
        A: 'That forgets the flip. EUI-64 always flips the seventh bit of the first byte.',
        B: 'Right. 0a is 0000 1010; the seventh bit (worth 2) is 1, and flipping it gives 0000 1000 = 08.',
        C: 'That changes the last bit. The bit EUI-64 flips is the seventh one, worth 2.',
        D: 'That changes the bit worth 32. The flipped bit is the seventh, worth 2: 0a becomes 08.',
      },
      rewatch: 'eui64',
    },
    {
      q: 'Your phones get only IPv6, and a partner\'s server has only IPv4. Which tools let them talk?',
      options: { A: 'DNS64 with NAT64', B: 'Dual stack on the phones', C: 'A six-in-four tunnel', D: 'NAT64 alone, with no DNS64' },
      answer: 'A',
      explain: {
        A: 'Right. DNS64 hands the phone an IPv6 address built from the server\'s IPv4 one, and the NAT64 gateway translates between them.',
        B: 'Dual stack means each device runs both. These phones have no IPv4 at all.',
        C: 'A tunnel carries IPv6 across an IPv4 network between two IPv6 islands. It doesn\'t translate between the versions.',
        D: 'The phone needs an IPv6 address for the server first. DNS64 is what builds it from the IPv4 record.',
      },
      rewatch: 'nat64',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'Clashing addresses, missing addresses',
      short: 'Clashes and gaps',
      noIntro: true,
      page: 'vxlan',
      visual: { kind: 'anim', name: 'wrap-open' },
      beats: [
        // b0
        {
          say: 'Last class was about networks run by software. Today is about what those networks carry: the packets, and the addresses on them. And it starts with two kinds of trouble. The first is addresses that clash.',
          cues: { software0: 'software', packets0: 'packets', addresses0: 'addresses', trouble0: 'trouble', clash0: 'clash' },
        },
        // b1
        {
          say: 'A cloud provider hosts two customers, A and B. Each one built its servers on the same private range, ten dot zero dot zero dot zero, slash twenty-four, in the same data center.',
          cues: { cloud1: 'cloud', customers1: 'customers', ta: 'a#2', b1: 'b', servers1: 'servers', range1: 'range', same2: 'same#2', data1: 'data' },
        },
        // b2
        {
          say: 'So the very same server addresses exist twice. When a frame heads for one of them, which customer\'s server should get it? The provider has to keep them apart, and it has thousands of customers, not two.',
          cues: { twice2: 'twice', frame2: 'frame', which2: 'which', apart2: 'apart', thousands2: 'thousands', two2: 'two' },
        },
        // b3
        {
          say: 'The second kind of trouble is addresses that run out. An IPv4 address has thirty-two bits, about four point three billion addresses. There are far more devices than that, and the central pool of IPv4 addresses ran dry in twenty eleven.',
          cues: { second3: 'second', out3: 'out', thirtytwo3: 'thirtytwo', four3: 'four', devices3: 'devices', pool3: 'pool', twenty3: 'twenty' },
        },
        // b4
        {
          say: 'So Brightwater\'s provider has given the clinic a new kind of address block, this one. Letters, colons, a double colon. Those letters aren\'t a typo. It\'s IPv6, and by the end of today you\'ll read it as easily as an IPv4 address.',
          cues: { brightwaters4: 'brightwaters', block4: 'block', letters4: 'letters', colons4: 'colons', double4: 'double', typo4: 'typo', ipv64: 'ipv6', read4: 'read', easily4: 'easily' },
        },
        // b5
        {
          say: 'And IPv6 brings its own puzzle. Dana\'s phone is on a mobile network that hands out only IPv6 addresses. The web server she needs, WebHost, has only an IPv4 address. How can they talk at all?',
          cues: { puzzle5: 'puzzle', phone5: 'phone', v6only: 'ipv6#2', webhost5: 'webhost', ipv45: 'ipv4', talk5: 'talk' },
        },
        // b6
        {
          say: 'Those are the four questions on Dana\'s whiteboard today. Two customers on one range. Riverside, the animal hospital that stores Brightwater\'s X-rays, whose servers must move between racks, and even between buildings, and keep their addresses. The clinic\'s new block to plan. And her phone, which has to reach WebHost.',
          cues: { questions6: 'questions', customers6: 'customers', riverside6: 'riverside', xrays6: 'xrays', move6: 'move', buildings6: 'buildings', block6: 'block', phone6: 'phone', webhost6: 'webhost' },
        },
        // b7
        {
          say: 'Two big ideas solve all four jobs: new wrappers, and new addresses. We\'ll start with the wrappers.',
          cues: { wrappers7: 'wrappers', addresses7: 'addresses', start7: 'start' },
        },
      ],
    },
    {
      id: 'title',
      title: 'New Wrappers, New Addresses',
      short: 'New wrappers',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 1.8 · Part 2',
        title: 'New Wrappers, New Addresses',
        sub: 'VXLAN, IPv6 addressing, and getting from IPv4 to IPv6.',
        icons: ['switch', 'server', 'vm', 'router', 'tablet', 'globe'],
        // the plan's visual names the cue 'part'; its SHOW gives «part» with the chapter's default key, part0
        pill: { text: 'Part 2 of 2', cue: 'part0' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter one point eight, part two.',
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
        ...CHAPTER_1_8_MAP,
        current: 1,
        minutesCue: 'mins',
        // round 1 (shared S3): Part 2's four items preview at 35% while b0 recaps Part 1 (on 'today' its card sat empty ~15 s)
        previewCue: 'mins',
        doneParts: true,
        donePop: 'last',
        // recall chips inside Part 1's card (phone: replacing its compact line in turn)
        recap: { part: 0, chips: [['one controller', 'controller0'], ['files + Git', 'git0'], ['SASE: SD-WAN + SSE', 'sase0']] },
        itemCues: ['i1', 'i2', 'i3', 'i4'],
        // b0 «software» Part 1's card glows; b1 «breaking» Part 2's card glows once (plan SHOW)
        brightenCues: { software0: 0, breaking1: 1 },
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map: class two of two, the last one for this chapter. Last class, software took over the network. One controller decides for many devices, configurations live as files in Git, and SASE puts SD-WAN and cloud security together.',
          cues: { here: 'heres', mins: 'class', last: 'last#2', software0: 'software', controller0: 'controller', git0: 'git', sase0: 'sase' },
        },
        // b1
        {
          say: 'Today: VXLAN, the wrapper that stretches a network across a data center. Then reading IPv6 addresses. Then prefixes, address types and EUI-64. And finally, getting from IPv4 to IPv6 without breaking anything.',
          cues: { today: 'today', i1: 'vxlan', i2: 'reading', i3: 'prefixes', i4: 'getting', breaking1: 'breaking' },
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
        rowCues: ['prev1', 'today', 'p', 'l23', 'l24', 'l25', 'quiz'],
        // the rows before today's video fold into one done row; no laterSummary (the quiz is inside this part's block)
        doneSummary: { label: '✓ Part 1 · pages 1–3 + 5–8', ticks: ['prev1', 'prev2'] },
        // no chainCue: Lab 23 doesn't chain into Lab 24; only 24 → 25 does, and the narration says so
        labSlots: { cue: 'labs' },
        labDesc: { 'ch1-8-two-stacks': 'Add IPv6 next to IPv4', 'ch1-8-across-the-ipv4-sea': 'Tunnel IPv6 over IPv4', 'ch1-8-golden-config': 'Backups, drift, versions' },
        // + b0 «VXLAN»: the pages row's description types (plan SHOW)
        lineCues: { p: { desc: 'vxlan0' }, l23: { desc: 'd23', opens: 'o23' }, l24: { desc: 'd24', opens: 'o24' }, l25: { desc: 'd25', opens: 'o25' } },
        rowDesc: { p: { d: 'VXLAN, then IPv6 + the quick reference', p: ['p4 VXLAN', 'p9–11 IPv6 + quick reference'] } },
        subCues: { quiz: 'eighty' },
        // b2 «order»: the Lab 24 and Lab 25 rows pulse together; b3 «domain»: the quiz row glows (plan SHOW)
        rowPulse: { order2: 'l24', domain3: 'quiz' },
        rowPulseMore: { order2: 'l25' },
      },
      beats: [
        // b0
        {
          say: 'You\'ve done part one and its pages. This video is today\'s class. Then your homework: page four on VXLAN, and pages nine to eleven: IPv6, then the chapter\'s quick reference.',
          cues: { prev1: 'one', prev2: 'pages', today: 'video', p: 'four', vxlan0: 'vxlan', eleven0: 'eleven' },
        },
        // b1
        {
          say: 'Then all three of the chapter\'s labs. Lab twenty-three, Two Stacks, opens your address file from chapter one point seven and adds IPv6 to the clinic, right next to IPv4.',
          cues: { labs: 'labs', l23: 'twentythree', o23: 'opens', d23: 'adds' },
        },
        // b2
        {
          say: 'Lab twenty-four, Across the IPv4 Sea, opens your three-clinic summary file and tunnels IPv6 between two clinics. Lab twenty-five, The Golden Config, opens the file Lab twenty-four saves, so do them in order. It practices last class\'s habits by hand.',
          cues: { l24: 'twentyfour', o24: 'opens', d24: 'tunnels', l25: 'twentyfive', saves2: 'saves', o25: 'saves', order2: 'order', d25: 'habits' },
        },
        // b3
        {
          say: 'Then the chapter quiz. Eighty percent finishes chapter one point eight, and with it, all of domain one.',
          cues: { quiz: 'quiz', eighty: 'eighty', domain3: 'domain' },
        },
      ],
    },
    {
      id: 'vxlan-why',
      title: 'One subnet across racks',
      short: 'Across racks',
      page: 'vxlan',
      visual: { kind: 'anim', name: 'vxlan-why' },
      beats: [
        // b0
        {
          say: 'Start with Riverside, the hospital with our X-rays. Remember its data center from chapter one point six: four racks, a leaf switch on top of each, and two spines. Between the leaves, everything is routed.',
          cues: { riverside0: 'riverside', xrays: 'xrays', four0: 'four', leaf0: 'leaf', spines0: 'spines', routed0: 'routed' },
        },
        // b1
        {
          say: 'That means each rack is its own subnet. Routing keeps the fabric free of loops, so spanning tree never has to block a link. That\'s exactly why spine and leaf is built that way.',
          cues: { subnet1: 'subnet', loops1: 'loops', block1: 'block', way1: 'way' },
        },
        // b2
        {
          say: 'Now the problem. Riverside\'s virtualization software moves a running virtual machine, VM-B, from a server in rack one to a server in rack four, to balance the load. The VM keeps running, and it keeps its IP address.',
          cues: { problem2: 'problem', virtual2: 'virtual', vmb: 'vmb', one2: 'one', four2: 'four', running: 'running#2', address2: 'address' },
          sfx: [['whoosh', 'four2']],
        },
        // b3
        {
          say: 'But in chapter one point seven you learned that an IP address only works on its own subnet. Rack four is a different subnet, so the moved VM\'s address still points at rack one. Nobody can reach it.',
          cues: { seven3: 'seven', subnet3: 'subnet', different3: 'different', points3: 'points', nobody3: 'nobody' },
          sfx: [['buzz', 'nobody3']],
        },
        // b4
        {
          say: 'So rack four has to be in the same subnet as rack one. A moving VM needs one layer two segment, one subnet, stretched across racks, across a routed fabric. So do server clusters that find each other by broadcast, and many older applications.',
          cues: { same4: 'same', segment4: 'segment', routed4: 'routed', clusters4: 'clusters', bcast: 'broadcast', applications4: 'applications' },
        },
        // b5
        {
          say: 'And there\'s a second problem, a counting problem. A VLAN ID is twelve bits. Two to the twelfth is four thousand ninety-six, and two of those are reserved, which leaves four thousand ninety-four VLANs.',
          cues: { second5: 'second', vlan5: 'vlan', twelve5: 'twelve', two5: 'two', ninetysix5: 'ninetysix', reserved5: 'reserved', leaves5: 'leaves' },
        },
        // b6
        {
          say: 'For one company, that\'s plenty. For a cloud provider with thousands of customers, each wanting several separate networks, it runs out fast. Remember the two customers on the same range.',
          cues: { plenty6: 'plenty', thousands6: 'thousands', separate6: 'separate', fast6: 'fast', remember6: 'remember' },
        },
      ],
    },
    {
      id: 'vxlan-wrap',
      title: 'Wrap the whole frame',
      page: 'vxlan',
      visual: { kind: 'anim', name: 'vxlan-wrap' },
      beats: [
        // b0
        {
          say: 'Both problems have one answer: VXLAN, the Virtual Extensible LAN. Here\'s the idea before the details. Leave the routed fabric exactly as it is, and build the layer two segment on top of it, as a virtual network.',
          cues: { vxlan0: 'vxlan', extensible0: 'extensible', routed0: 'routed', exactly0: 'exactly', top0: 'top', virt: 'virtual#2' },
        },
        // b1
        {
          say: 'The real network of links and switches is called the underlay. The virtual network riding on top of it is the overlay. You met the word overlay last class, with SD-WAN.',
          cues: { links1: 'links', underlay1: 'underlay', overlay1: 'overlay', sdwan1: 'sdwan' },
        },
        // b2
        {
          say: 'So how does the overlay cross a routed network? It wraps. VXLAN takes an entire Ethernet frame, header and all, and puts it inside a UDP header and an IP header. That\'s layer two encapsulation: a whole frame carried inside a packet.',
          cues: { cross2: 'cross', wraps2: 'wraps', entire2: 'entire', header2: 'header', udp2: 'udp', ip2: 'ip', encapsulation2: 'encapsulation', packet2: 'packet' },
        },
        // b3
        {
          say: 'To the routers in the middle, it\'s just another IP packet, so it crosses any routed network. On the far side, the wrapper comes off, and the frame carries on as if it had never left its switch. The UDP port is forty-seven eighty-nine.',
          cues: { routers3: 'routers', crosses3: 'crosses', comes3: 'comes', carries3: 'carries', switch3: 'switch', fortyseven3: 'fortyseven' },
          sfx: [['whoosh', 'crosses3']],
        },
        // b4
        {
          say: 'Two names go with it. The device that wraps and unwraps is a VTEP, a VXLAN tunnel endpoint. It\'s usually the leaf switch, or the virtual switch inside a hypervisor, the software that runs the VMs. Each VTEP has its own IP address on the underlay.',
          cues: { names4: 'names', vtep4: 'vtep', leaf4: 'leaf', hypervisor4: 'hypervisor', vms4: 'vms', address4: 'address' },
        },
        // b5
        {
          say: 'And the segment number is the VNI, the VXLAN network identifier. It\'s VXLAN\'s version of a VLAN ID, but it\'s twenty-four bits long. Two to the twenty-fourth is over sixteen million segments, instead of four thousand ninety-four.',
          cues: { vni5: 'vni', vlan5: 'vlan', twentyfour5: 'twentyfour', two5: 'two', sixteen5: 'sixteen', ninetyfour5: 'ninetyfour' },
        },
      ],
    },
    {
      id: 'vxlan-walk',
      title: 'Follow one frame',
      page: 'vxlan',
      visual: { kind: 'anim', name: 'vxlan-walk' },
      beats: [
        // b0
        {
          say: 'Let\'s follow one frame. VM-A sits in rack one, behind Leaf1. VM-B, the VM that moved, now sits in rack four, behind Leaf4. Both are in VNI fifty ten, and VM-A sends a frame to VM-B\'s MAC address.',
          cues: { follow0: 'follow', vma: 'vma', leaf10: 'leaf1', vmb: 'vmb', moved0: 'moved', leaf40: 'leaf4', fifty0: 'fifty', frame: 'frame#2' },
        },
        // b1
        {
          say: 'Step one. Leaf1 knows the frame belongs to fifty ten, because VM-A\'s port is configured into that segment. It looks up VM-B\'s MAC in that segment and finds it behind the VTEP at ten dot two fifty-five dot zero dot four: Leaf4. How it learned that, I\'ll show you in a few minutes.',
          cues: { one1: 'one', leaf11: 'leaf1', port1: 'port', looks1: 'looks', finds1: 'finds', vtep1: 'vtep', found: 'leaf4', learned1: 'learned' },
        },
        // b2
        {
          say: 'Step two, the wrapping. Leaf1 adds a VXLAN header with the VNI, a UDP header to port forty-seven eighty-nine, an outer IP header from its own address to Leaf4\'s, and a new outer Ethernet header for the first hop.',
          cues: { two2: 'two', vxlan2: 'vxlan', udp2: 'udp', outer2: 'outer', ip4: 'leaf4s', ethernet2: 'ethernet' },
        },
        // b3 (spoken guess G1, answered in b4)
        {
          say: 'Here\'s a guess for you. The wrapped packet now crosses a spine. Which addresses does the spine actually look at to route it? Think about which header is on the outside.',
          cues: { guess3: 'guess', crosses3: 'crosses', addresses3: 'addresses', think3: 'think', outside3: 'outside' },
          sfx: [['whoosh', 'crosses3']],
          predict: { id: 'spine-reads', q: 'Which addresses does the spine look at to route the wrapped packet?', options: ['The VTEPs\' addresses, in the outer IP header', 'VM-A\'s and VM-B\'s addresses, inside the frame', 'The VNI'], answer: 0, reveal: 'The outside: 10.255.0.1 → 10.255.0.4. The spine never looks inside the wrapper.' },
        },
        // b4
        {
          say: 'The VTEPs\' addresses: ten dot two fifty-five dot zero dot one, to dot four. The spine never looks inside the wrapper, at VM-A or VM-B. If you went to the outside first, that\'s exactly how a router reads a packet.',
          cues: { vteps: 'vteps', four4: 'four', never4: 'never', inside4: 'inside', praise: 'outside', router4: 'router' },
        },
        // b5
        {
          say: 'And because there are two spines, the fabric spreads different flows across both of them, just like your spine and leaf lab, Lab nineteen. Step three is simply routing.',
          cues: { spines5: 'spines', both5: 'both', nineteen5: 'nineteen', step5: 'step' },
        },
        // b6
        {
          say: 'Step four. Leaf4 receives a packet addressed to itself on UDP forty-seven eighty-nine. It strips the outer headers, reads the VNI, fifty ten, and delivers the original frame to VM-B.',
          cues: { four6: 'four', itself6: 'itself', strips6: 'strips', reads6: 'reads', delivers6: 'delivers' },
        },
        // b7
        {
          say: 'Step five. VM-B sees a normal frame from VM-A, as if the two were plugged into the same switch. Neither VM ever knows the wrapper existed. That\'s the overlay doing its job. And that\'s Riverside\'s moved VM: rack four is in rack one\'s segment now, so VM-B still answers at its old address.',
          cues: { five7: 'five', normal7: 'normal', plugged7: 'plugged', switch7: 'switch', wrapper7: 'wrapper', job7: 'job', moved7: 'moved', seg7: 'segment', answers7: 'answers' },
        },
      ],
    },
    {
      id: 'headers',
      title: 'The wrapper up close',
      page: 'vxlan',
      visual: {
        // b0–b3 = np-1-1's header-fields with CC9's ruler (the plan's data); b4–b5 = the MtuBar stage drawn by np-1-8c.js's
        // `headers-mtu` builder, which wraps HeaderFields (it reads these same fields)
        kind: 'anim',
        name: 'headers-mtu',
        caption: 'VXLAN on the wire: outside in',
        fields: [
          { k: 'eth', label: 'Outer Ethernet', size: '14 bytes', cue: 'eth' },
          { k: 'ip', label: 'Outer IP', size: '20 bytes', cue: 'ip' },
          { k: 'udp', label: 'UDP', size: '8 bytes', cue: 'udp' },
          { k: 'vx', label: 'VXLAN header', size: '8 bytes', cue: 'vx' },
          { k: 'orig', label: 'Original frame', cue: 'orig', dim: false },
        ],
        // one column (no second example): the table's job is the field order and the sizes
        cols: [{ name: 'Leaf1 → Leaf4', vals: { eth: 'to the next hop (a spine)', ip: '10.255.0.1 → 10.255.0.4', udp: 'dst port 4789', vx: 'VNI 5010 (24 bits)', orig: 'VM-A → VM-B, untouched' } }],
        // CC9: per-group cues, two phone rows of 25, the short label, the typed total.
        // round 2 (motion S3): the ruler stays up through «cost» and leaves on b4's «links» (np-1-8c hands its 50 to the MtuBar)
        ruler: {
          cue: 'add',
          out: 'links4',
          rows: [{ label: 'Wrap', cue: 'add', groupCues: ['fourteen3', 'twenty3', 'eight3', 'eight3k2'], pWrap: 25, total: { text: '= 50 bytes', cue: 'fifty3' }, groups: [['Eth 14', 14], ['IP 20', 20], ['UDP 8', 8], ['VXLAN 8', 8]] }],
        },
      },
      beats: [
        // b0
        {
          say: 'Now the wrapper up close, from the outside in. On the wire, the outer Ethernet header comes first. That\'s fourteen bytes, addressed to the next hop, a spine.',
          cues: { wrapper0: 'wrapper', outside0: 'outside', eth: 'ethernet', fourteen0: 'fourteen', spine0: 'spine' },
        },
        // b1
        {
          say: 'Then the outer IP header, twenty bytes, from VTEP to VTEP. Then the UDP header, eight bytes, with destination port forty-seven eighty-nine. That port is how Leaf4 knows the packet carries VXLAN.',
          cues: { ip: 'ip', vtep1: 'vtep', udp: 'udp', fortyseven1: 'fortyseven', knows1: 'knows' },
        },
        // b2
        {
          say: 'Then the VXLAN header itself, eight more bytes, holding the twenty-four-bit VNI. And then the original frame, untouched: VM-A\'s own Ethernet header, its IP packet, and its data.',
          cues: { vx: 'vxlan', bits24: 'twentyfourbit', orig: 'original', untouched2: 'untouched', data2: 'data' },
        },
        // b3
        {
          say: 'Add up the wrapper: fourteen, plus twenty, plus eight, plus eight. That\'s fifty bytes, on every single frame. And that has a cost.',
          cues: { add: 'add', fourteen3: 'fourteen', twenty3: 'twenty', eight3: 'eight', eight3k2: 'eight#2', fifty3: 'fifty', cost3: 'cost' },
        },
        // b4
        {
          say: 'Most links take packets of up to fifteen hundred bytes: that\'s the MTU, the maximum transmission unit, the biggest packet a link will carry. A VM sends a full fifteen hundred byte packet, the wrapper adds fifty, and fifteen fifty no longer fits. It\'s dropped, or chopped into fragments.',
          cues: { links4: 'links', hundred4: 'hundred', mtu4: 'mtu', maximum4: 'maximum', carry4: 'carry', full4: 'full', adds4: 'adds', fits4: 'fits', dropped4: 'dropped', chopped4: 'chopped' },
          sfx: [['buzz', 'dropped4']],
        },
        // b5
        {
          say: 'So VXLAN networks raise the MTU on the underlay, usually to nine thousand byte jumbo frames, or at least sixteen hundred, so the wrapped frames fit. Remember that later today: every wrapper costs space.',
          cues: { raise5: 'raise', jumbo5: 'jumbo', sixteen5: 'sixteen', fit5: 'fit', space5: 'space' },
        },
      ],
    },
    {
      id: 'tenants',
      title: 'Two customers, one fabric',
      short: 'Two customers',
      page: 'vxlan',
      visual: { kind: 'anim', name: 'vxlan-tenants' },
      beats: [
        // b0
        {
          say: 'Now the cloud provider\'s two customers. Both chose ten dot zero dot zero dot zero, slash twenty-four. The provider puts customer A\'s servers in VNI ten thousand one, and customer B\'s in VNI ten thousand two.',
          cues: { providers0: 'providers', both0: 'both', twentyfour0: 'twentyfour', as: 'as', one0: 'one', bs: 'bs', two: 'two#2' },
        },
        // b1
        {
          say: 'Each VTEP delivers a frame only to ports in the same VNI. A frame from customer A carries ten thousand one in its wrapper, so it can only reach customer A\'s servers, even though customer B uses the very same addresses.',
          cues: { vtep1: 'vtep', same1: 'same', frame: 'frame#2', carries1: 'carries', reach1: 'reach', very1: 'very' },
          sfx: [['whoosh', 'reach1']],
        },
        // b2
        {
          say: 'So the two identical subnets never see each other\'s traffic. It\'s the way separate VLANs keep traffic apart, but with room for millions of customers instead of four thousand ninety-four. That\'s job one, done.',
          cues: { identical2: 'identical', never2: 'never', vlans2: 'vlans', millions2: 'millions', job2: 'job' },
          sfx: [['chime', 'job2']],
        },
        // b3
        {
          say: 'Now the mix-up the exam loves: VLAN versus VXLAN. A VLAN is a twelve-bit ID in a tag inside the frame, and it stays inside one layer two network, a single switched campus.',
          cues: { mixup: 'mixup', vlan3: 'vlan', vxlan3: 'vxlan', bits12: 'twelvebit', tag3: 'tag', network3: 'network', campus3: 'campus' },
        },
        // b4
        {
          say: 'VXLAN is a twenty-four-bit VNI with the whole frame wrapped in UDP and IP, so it crosses any routed network, even the link between two data centers. A VLAN tag adds four bytes. VXLAN adds about fifty.',
          cues: { bits24: 'twentyfourbit', wrapped4: 'wrapped', routed4: 'routed', centers4: 'centers', four4: 'four', fifty4: 'fifty' },
        },
      ],
    },
    {
      id: 'dci',
      title: 'Between data centers',
      page: 'vxlan',
      visual: { kind: 'anim', name: 'dci' },
      beats: [
        // b0
        {
          say: 'Riverside has a second building too: a backup data center, ready to take over if the main one fails. The links that join data centers are called a data center interconnect, a DCI.',
          cues: { second0: 'second', backup0: 'backup', main0: 'main', fails0: 'fails', links0: 'links', interconnect0: 'interconnect', dci0: 'dci' },
        },
        // b1
        {
          say: 'Data centers use the DCI to copy data to each other, share work, and take over for each other. Now say Riverside\'s X-ray archive has to move to the backup site and keep its IP address. It\'s the rack problem again, only farther.',
          cues: { copy1: 'copy', share1: 'share', take1: 'take', archive1: 'archive', move1: 'move', address1: 'address', farther1: 'farther' },
        },
        // b2
        {
          say: 'Same answer. The VTEPs in each data center wrap the frames, and the routed DCI carries them across. The segment stretches between the two sites, so the archive moves without changing its address. Job two, done.',
          cues: { vteps2: 'vteps', wrap2: 'wrap', carries2: 'carries', segment2: 'segment', moves2: 'moves', changing2: 'changing', job2: 'job' },
          sfx: [['whoosh', 'carries2'], ['chime', 'job2']],
        },
        // b3
        {
          say: 'One caution. Stretching layer two also stretches its problems. A broadcast or a loop in one site can now hit both. So good designs stretch only the segments that really need it.',
          cues: { caution3: 'caution', broadcast3: 'broadcast', loop3: 'loop', hit3: 'hit', designs3: 'designs', need3: 'need' },
        },
        // b4
        {
          say: 'Here\'s the answer I promised. On its own, a VTEP can learn like any switch: when it unwraps a frame, it notes which VTEP that source MAC came from.',
          cues: { promised4: 'promised', learn4: 'learn', unwraps4: 'unwraps', notes4: 'notes' },
        },
        // b5
        {
          say: 'Real networks usually add a control protocol called BGP EVPN, so the VTEPs share that list instead of flooding to find out. Recognize the name; its details aren\'t on this exam.',
          cues: { bgp4: 'bgp', share4: 'share', flooding4: 'flooding', details4: 'details' },
        },
        // b6
        {
          say: 'Here\'s a picture to hold it all together: a shipping container. The car is the original frame. The container, with its customer number painted on, is the VXLAN header and its VNI.',
          cues: { picture5: 'picture', car5: 'car', box: 'container#2', number5: 'number' },
        },
        // b7
        {
          say: 'Trucks, trains and ships are the routed underlay: they only need the container\'s destination. And the ports where it\'s loaded and unloaded are the VTEPs.',
          cues: { trucks6: 'trucks', underlay6: 'underlay', destination6: 'destination', ports6: 'ports', vteps6: 'vteps' },
        },
        // b8
        {
          say: 'And where the picture breaks: a container doesn\'t make the car any bigger. VXLAN makes every frame fifty bytes bigger, which is why the underlay needs a higher MTU.',
          cues: { breaks7: 'breaks', bigger7: 'bigger', vxlan7: 'vxlan', fifty7: 'fifty', mtu7: 'mtu' },
        },
        // b9 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: VXLAN is layer two encapsulation in UDP, port forty-seven eighty-nine. VTEPs wrap and unwrap, a twenty-four-bit VNI gives about sixteen million segments, and it stretches segments across a data center interconnect.' },
      ],
    },
    {
      id: 'ipv6-why',
      title: 'Why IPv6',
      page: 'ipv6',
      visual: { kind: 'anim', name: 'ipv6-why' },
      beats: [
        // b0
        {
          say: 'Now the new addresses. You heard the headline in the open: thirty-two bits, gone by twenty eleven. Here\'s why that number is what it is. Every bit doubles the count, so thirty-two bits give two to the thirty-second: about four point three billion.',
          cues: { addresses0: 'addresses', headline0: 'headline', thirtytwo0: 'thirtytwo', twenty0: 'twenty', why0: 'why', doubles0: 'doubles', two0: 'two', four0: 'four' },
        },
        // b1
        {
          say: 'That sounded endless when IPv4 was designed, in the early nineteen eighties. Today there are phones, laptops, cameras and sensors by the billions, and after the central pool emptied, most of the regional registries ran out too.',
          cues: { designed1: 'designed', eighties1: 'eighties', phones1: 'phones', billions1: 'billions', central1: 'central', registries1: 'registries' },
        },
        // b2
        {
          say: 'You\'ve already seen how networks stretched IPv4: private addresses behind NAT, and carrier-grade NAT on top of that. They work, but they add translation steps, they break some applications, and they hide whole networks behind one shared address.',
          cues: { stretched2: 'stretched', private2: 'private', carriergrade2: 'carriergrade', translation2: 'translation', applications2: 'applications', shared2: 'shared' },
        },
        // b3
        {
          say: 'IPv6 is the long-term fix. The objective calls it mitigating address exhaustion. An IPv6 address has a hundred twenty-eight bits: four times as many bits, which means ninety-six more doublings.',
          cues: { ipv63: 'ipv6', mitigating3: 'mitigating', hundred3: 'hundred', four3: 'four', ninetysix3: 'ninetysix' },
        },
        // b4
        {
          say: 'That\'s about three point four times ten to the thirty-eighth addresses. Enough for every device on earth to have its own globally unique address, many times over, with no NAT needed. And all of those bits have to be written down, which is our next job.',
          cues: { three4: 'three', thirtyeighth4: 'thirtyeighth', earth4: 'earth', unique4: 'unique', nat4: 'nat', written4: 'written' },
        },
      ],
    },
    {
      id: 'hex',
      title: 'Hexadecimal, four bits a digit',
      short: 'Hexadecimal',
      page: 'ipv6',
      visual: { kind: 'anim', name: 'hex-digits', enter: 'match' },
      beats: [
        // b0
        {
          say: 'Writing a hundred twenty-eight ones and zeros would take forever, so IPv6 uses hexadecimal. Here\'s the part people mix up: hex isn\'t a strange new kind of number. It\'s just counting in sixteens instead of tens.',
          cues: { hundred0: 'hundred', forever0: 'forever', hexadecimal0: 'hexadecimal', mix0: 'mix', number0: 'number', sixteens0: 'sixteens' },
          sfx: [['tick', 'sixteens0']],
        },
        // b1
        {
          say: 'Hex has sixteen digits. Zero to nine work as usual, and then the letters A to F carry on. A is ten, B is eleven, C twelve, D thirteen, E fourteen, and F fifteen.',
          cues: { sixteen1: 'sixteen', nine1: 'nine', letters1: 'letters', ten1: 'ten', eleven1: 'eleven', twelve1: 'twelve', thirteen1: 'thirteen', fourteen1: 'fourteen', fifteen1: 'fifteen' },
        },
        // b2
        {
          say: 'And here\'s why IPv6 uses it. Four bits hold exactly sixteen values, so each hex digit stands for exactly four bits. Zero is four zeros. One is zero, zero, zero, one. F is four ones.',
          cues: { four2: 'four', sixteen2: 'sixteen', stands2: 'stands', zero2: 'zero', one2: 'one', f2: 'f' },
        },
        // b3
        {
          say: 'You never convert a whole address at once, only one digit at a time. An IPv6 address is written as eight groups of four hex digits, separated by colons. Four digits times four bits is sixteen bits a group, and eight groups make a hundred twenty-eight.',
          cues: { convert3: 'convert', digit3: 'digit', eight3: 'eight', colons3: 'colons', sixteen3: 'sixteen', hundred3: 'hundred' },
        },
        // b4
        {
          say: 'Here\'s one from the clinic, written out in full. Two zero zero one. Zero D B eight. Zero zero one zero, then zero zero zero one. Then three groups of zeros, and zero zero one one at the end. One digit at a time, it\'s not scary.',
          cues: { clinic4: 'clinic', two4: 'two', d4: 'd', g3: 'zero#4', then4: 'then', three4: 'three', end4: 'end', scary4: 'scary' },
        },
        // b5
        {
          say: 'Two quick reads you\'ll use later. A two-digit hex number is sixteen times the first digit, plus the second. Hex one one is sixteen plus one, seventeen. So never read one one in an address as eleven.',
          cues: { reads5: 'reads', s16: 'sixteen', one5: 'one', seventeen5: 'seventeen', eleven5: 'eleven' },
        },
        // b6
        {
          say: 'And the first digit tells you a lot. Hex two is zero, zero, one, zero. Hex three is zero, zero, one, one. Both start with zero, zero, one.',
          cues: { first6: 'first', two6: 'two', three6: 'three', both6: 'both' },
        },
        // b7
        {
          say: 'Global addresses, the public ones you\'ll meet in a few minutes, are defined by those first three bits: zero, zero, one. Only hex two and hex three start that way, so a global address always starts with a two or a three.',
          cues: { global6: 'global', public6: 'public', bits6: 'bits', only6: 'only', always6: 'always', three6b: 'three#3' },
        },
      ],
    },
    {
      id: 'shorten',
      title: 'Two shortening rules',
      page: 'ipv6',
      visual: { kind: 'anim', name: 'hex-shorten' },
      beats: [
        // b0
        {
          say: 'Nobody types thirty-two hex digits, so there are two rules for shortening. Rule one: drop the leading zeros in any group. Zero D B eight becomes D B eight. Zero zero one zero becomes one zero. Zero zero zero one becomes just one, and four zeros become a single zero.',
          cues: { rules0: 'rules', leading0: 'leading', d0: 'd', t3: 'zero#2', just0: 'just', single0: 'single' },
        },
        // b1
        {
          say: 'Here\'s the trap: only leading zeros. Zero zero one zero can become one zero, but never just one, and never zero zero one. The zeros after the one are part of the value, just like the zero in one hundred ten.',
          cues: { trap1: 'trap', leading1: 'leading', never1: 'never', t001: 'zero#5', value1: 'value', hundred1: 'hundred' },
        },
        // b2
        {
          say: 'Rule two: replace one run of all-zero groups with a double colon. Our address has three zero groups in a row, so they collapse into one double colon. Two zero zero one, D B eight, one zero, one, double colon, one one.',
          cues: { rule2: 'rule', run2: 'run', double2: 'double', three2: 'three', collapse2: 'collapse', res: 'two#2', dc: 'double#3', done: 'one#7' },
        },
        // b3
        {
          say: 'Why only once? If an address had two double colons, nobody could tell how many zero groups each one hides. So when there are two runs of zeros, you shorten the longer run. If they\'re the same length, you shorten the first one.',
          cues: { once3: 'once', two3: 'two', hides3: 'hides', runs3: 'runs', longer3: 'longer', same3: 'same', first3: 'first' },
        },
        // b4
        {
          say: 'For example: two zero zero one, D B eight, then two zero groups, then one, then two more zero groups, then one. Both runs are two groups long, so the first run gets the double colon, and the second stays as zero, zero.',
          cues: { example4: 'example', groups4: 'groups', then: 'then#2', more4: 'more', both4: 'both', first4: 'first', second4: 'second' },
        },
        // b5
        {
          say: 'And by convention, a single zero group stays a zero. The double colon is for a run. An address with zeros left written out isn\'t wrong, by the way. It\'s valid, just not the shortest form.',
          cues: { convention5: 'convention', single5: 'single', run5: 'run', written5: 'written', valid5: 'valid', shortest5: 'shortest' },
        },
        // b6
        {
          say: 'Let\'s do one together, the way the exam asks. Two zero zero one, zero D B eight, then five groups of zeros, then zero zero one zero. Drop the leading zeros, and collapse the five zero groups. Two zero zero one, D B eight, double colon, one zero. Not double colon one: that zero belongs to the value.',
          cues: { together6: 'together', two6: 'two', five6: 'five', last: 'then#2', drop6: 'drop', collapse6: 'collapse', res6: 'two#2', not6: 'not', belongs6: 'belongs' },
        },
      ],
    },
    {
      id: 'expand',
      title: 'Expanding, and addresses that can\'t exist',
      short: 'Expanding',
      page: 'ipv6',
      visual: { kind: 'anim', name: 'hex-expand' },
      beats: [
        // b0 (spoken guess G2, answered in b1)
        {
          say: 'Expanding goes the other way. Here\'s a short one: two zero zero one, D B eight, double colon, A, colon zero, colon five. Your turn for a guess. How many zero groups is that double colon hiding? Count what\'s written first.',
          cues: { expanding0: 'expanding', short0: 'short', d0: 'd', double0: 'double', five0: 'five', guess0: 'guess', count0: 'count' },
          predict: { id: 'colons-hide', q: 'How many zero groups does the :: in 2001:db8::a:0:5 hide?', options: ['2', '3', '4', '5'], answer: 1, reveal: '5 groups written, 8 always: 8 − 5 = 3' },
        },
        // b1
        {
          say: 'Three. Count the groups that are written: two zero zero one, D B eight, A, zero, five. That\'s five. An address always has eight, so the double colon stands for eight minus five, three groups. If you counted first, that\'s the whole trick.',
          cues: { three1: 'three', count1: 'count', two1: 'two', d1: 'd', a1: 'a', c4: 'zero#3', five1: 'five', fivew: 'five#2', has8: 'eight#2', minus1: 'minus', trick1: 'trick' },
        },
        // b2
        {
          say: 'Now put them in, and give every group its four digits back. Two zero zero one. Zero D B eight. Three groups of four zeros. Then zero zero zero A, zero zero zero zero, and zero zero zero five.',
          cues: { put2: 'put', two2: 'two', d2: 'd', three2: 'three', ga: 'a', g7: 'zero#7', five2: 'five' },
        },
        // b3
        {
          say: 'Watch where the A lands: in the sixth group, after the hidden zeros, not before them. That\'s exactly where the wrong exam answers put it.',
          cues: { a3: 'a', after3: 'after', wrong3: 'wrong' },
        },
        // b4
        {
          say: 'Counting also catches addresses that can\'t exist. Two double colons: invalid, because nobody can tell how many zeros each one hides. A group with five digits: invalid, because a group holds at most four.',
          cues: { counting4: 'counting', two4: 'two', invalid4: 'invalid', hides4: 'hides', five4: 'five', four4: 'four' },
        },
        // b5
        {
          say: 'A letter G: invalid, hex stops at F. Nine groups: invalid, there are only eight. But colon colon one, the loopback, is valid. So is F E eight zero, colon colon one. A double colon can even come first.',
          cues: { g5: 'g', f5: 'f', nine5: 'nine', eight5: 'eight', loopback5: 'loopback', valid5: 'valid', e5: 'e', first5: 'first' },
        },
        // b6
        {
          say: 'Page nine has a tool that shortens and expands any address you type. After class, try your own, and check each step against these two rules.',
          cues: { tool6: 'tool', expands6: 'expands', try6: 'try', rules6: 'rules' },
        },
      ],
    },
    {
      id: 'prefixes',
      title: '/64s and Brightwater\'s /48',
      short: '/64s and the /48',
      page: 'ipv6',
      visual: { kind: 'anim', name: 'ipv6-prefix' },
      beats: [
        // b0
        {
          say: 'We\'re about halfway through today\'s class. Now prefixes. IPv6 uses the same slash notation as IPv4, with one difference to say out loud: the prefix length is an ordinary decimal number. Slash sixty-four means sixty-four bits, even though the address itself is written in hex.',
          cues: { halfway0: 'halfway', prefixes0: 'prefixes', slash0: 'slash', difference0: 'difference', decimal0: 'decimal', bits: 'sixtyfour#2', hex0: 'hex' },
        },
        // b1
        {
          say: 'A typical address splits exactly in half. The first sixty-four bits, the first four groups, are the network prefix: which network. The last sixty-four bits, the last four groups, are the interface ID: which device.',
          cues: { half1: 'half', first1: 'first', network1: 'network', last1: 'last', device1: 'device' },
        },
        // b2
        {
          say: 'Brightwater\'s provider gave the clinic two zero zero one, D B eight, one zero, double colon, slash forty-eight. That\'s the documentation range, used in every example. Forty-eight bits is three groups, so the fourth group is left for the clinic.',
          cues: { brightwaters2: 'brightwaters', gave2: 'gave', d2: 'd', fortyeight2: 'fortyeight', documentation2: 'documentation', three2: 'three', fourth2: 'fourth' },
        },
        // b3
        {
          say: 'How many networks fit in that one group? It holds sixteen bits, and two to the sixteenth is sixty-five thousand, five hundred thirty-six slash sixty-fours, for one clinic. The general rule: sixty-four minus the prefix, and two to that power.',
          cues: { networks3: 'networks', sixteen3: 'sixteen', two3: 'two', sixtyfive3: 'sixtyfive', clinic3: 'clinic', general3: 'general', minus3: 'minus' },
          sfx: [['tick', 'networks3']],
        },
        // b4
        {
          say: 'So a slash fifty-six, common for homes and small sites, gives two to the eighth: two hundred fifty-six networks. A slash sixty gives two to the fourth: sixteen.',
          cues: { fiftysix4: 'fiftysix', eighth4: 'eighth', networks4: 'networks', sixty4: 'sixty', fourth4: 'fourth' },
        },
        // b5
        {
          say: 'Where does a slash fifty-six end? Forty-eight bits is three groups, and fifty-six is eight bits more: halfway into the fourth group. Say a site gets one whose fourth group starts A B. Then the last two hex digits, those eight bits, are the site\'s: A B zero zero to A B F F.',
          cues: { end4: 'end', three4b: 'three', halfway4: 'halfway', bits8: 'eight', site4: 'site', starts4: 'starts', those4: 'those', f4: 'f' },
        },
        // b6
        {
          say: 'Here\'s Dana\'s plan. The clinic LAN gets one in the fourth group. Guest Wi-Fi gets two. North clinic gets one one, and remember, that\'s hex: seventeen. And Records sits on the clinic LAN at two zero zero one, D B eight, one zero, one, double colon, one zero.',
          cues: { plan5: 'plan', lan5: 'lan', two5: 'two', north5: 'north', seventeen5: 'seventeen', records5: 'records', d5: 'd', double5: 'double', rec: 'one#7' },
        },
        // b7
        {
          say: 'Every LAN with hosts gets a full slash sixty-four. Nobody shrinks an IPv6 LAN to save addresses: with sixty-five thousand networks to spend, there\'s nothing to save. And you\'ll see in a moment that hosts need all sixty-four bits. That\'s job three, done.',
          cues: { full6: 'full', shrinks6: 'shrinks', spend6: 'spend', nothing6: 'nothing', hosts: 'hosts#2', bits6: 'bits', job6: 'job' },
          sfx: [['chime', 'job6']],
        },
      ],
    },
    {
      id: 'types',
      title: 'Address types',
      page: 'ipv6',
      visual: { kind: 'anim', name: 'ipv6-types' },
      beats: [
        // b0
        {
          say: 'IPv6 addresses come in types, and the first digits give the type away. Global unicast is two zero zero zero, slash three. Slash three means only the first three bits are fixed: zero, zero, one. These are the public addresses, routable on the internet. Brightwater\'s example block sits in this range too, standing in for a real one.',
          cues: { types0: 'types', first0: 'first', global0: 'global', three0: 'three', fixed0: 'fixed', internet0: 'internet', example0: 'example', real0: 'real' },
        },
        // b1
        {
          say: 'Link-local is F E eight zero, slash ten. Every IPv6 interface makes one by itself, the moment IPv6 is turned on. It only works on that one link, and routers use it as their next hop. In Lab twenty-three you\'ll watch one appear on R1 without typing it.',
          cues: { ll: 'linklocal', ten1: 'ten', itself1: 'itself', turned1: 'turned', link1: 'link', hop1: 'hop', twentythree1: 'twentythree' },
        },
        // b2
        {
          say: 'Here\'s the mix-up: link-local is not APIPA. An IPv4 address starting one sixty-nine dot two fifty-four means DHCP failed. An F E eight zero address is normal, and it\'s always there, on every interface, alongside the others. Run ipconfig on your own computer tonight, and you\'ll probably see one.',
          cues: { mixup: 'mixup', apipa2: 'apipa', ip2: 'sixtynine', failed2: 'failed', normal2: 'normal', always2: 'always', ipconfig2: 'ipconfig' },
          sfx: [['buzz', 'failed2']],
        },
        // b3
        {
          say: 'Unique local is F C zero zero, slash seven. In practice it always starts F D, because the F C half is set aside for later. These are private addresses for use inside an organization, IPv6\'s version of RFC1918. Brightwater could give its internal printers F D addresses that never reach the internet.',
          cues: { unique3: 'unique', seven3: 'seven', fd: 'f#2', half3: 'half', private3: 'private', org3: 'organization', rfc19183: 'rfc1918', printers3: 'printers' },
        },
        // b4
        {
          say: 'Multicast is F F zero zero, slash eight: one-to-group delivery. Two groups are worth knowing. F F zero two, colon colon one reaches all nodes on the link: that\'s where a router announces itself. F F zero two, colon colon two reaches all routers: that\'s where a host asks for one.',
          cues: { multicast3: 'multicast', group: 'onetogroup', worth4: 'worth', one4: 'one', nodes4: 'nodes', announces4: 'announces', routers: 'two#4', asks4: 'asks' },
        },
        // b5
        {
          say: 'Then loopback is colon colon one, like one twenty-seven dot zero dot zero dot one. And a plain double colon, the unspecified address, means no address yet. Memorize the five on the exam card coming up. The rest, just recognize.',
          cues: { loopback4: 'loopback', v4lo: 'one#2', plain4: 'plain', unspecified4: 'unspecified', yet4: 'yet', memorize5: 'memorize' },
        },
        // b6
        {
          say: 'Anycast has no prefix of its own. It\'s an ordinary unicast address configured on several devices, and packets go to the nearest one, as you saw in chapter one point four.',
          cues: { anycast5: 'anycast', unicast5: 'unicast', several5: 'several', nearest5: 'nearest' },
        },
        // b7
        {
          say: 'And one trap from the quiz: the type comes from the start of the address. F E eight zero in the middle of an address means nothing. Only an address that begins with F E eight zero is link-local.',
          cues: { trap6: 'trap', start6: 'start', middle6: 'middle', begins6: 'begins' },
        },
        // b8 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: global unicast is two zero zero zero, slash three. Link-local is F E eight zero, slash ten. Unique local is F C zero zero, slash seven. Multicast is F F zero zero, slash eight. And loopback is colon colon one.' },
      ],
    },
    {
      id: 'no-broadcast',
      title: 'No broadcast: NDP',
      page: 'ipv6',
      visual: { kind: 'anim', name: 'ipv6-ndp' },
      beats: [
        // b0
        {
          say: 'Notice what\'s missing from that list: broadcast. IPv6 delivers by unicast, multicast and anycast, and there is no broadcast at all. Every job that used to shout to everyone goes to a multicast group instead.',
          cues: { missing0: 'missing', unicast0: 'unicast', multicast0: 'multicast', anycast0: 'anycast', nobc: 'broadcast#2', shout0: 'shout', group0: 'group' },
        },
        // b1
        {
          say: 'The biggest of those jobs is ARP. IPv6 replaces it with NDP, the Neighbor Discovery Protocol, which runs on ICMPv6, IPv6\'s version of the protocol ping uses.',
          cues: { arp1: 'arp', ndp1: 'ndp', icmpv61: 'icmpv6', ping1: 'ping' },
        },
        // b2
        {
          say: 'Say ExamRoom wants Records\' MAC address. It sends a Neighbor Solicitation, not to everyone, but to a small multicast group built from the end of Records\' own address. It starts F F zero two, colon colon one, colon F F, then the last six hex digits of Records\' address. That\'s not the all-nodes group. Normally, only Records has to look at it.',
          cues: { examroom2: 'examroom', mac2: 'mac', solicitation2: 'solicitation', multicast2: 'multicast', end2: 'end', starts2: 'starts', ff: 'f#3', digits2: 'digits', allnodes: 'allnodes', only2: 'only' },
        },
        // b3
        {
          say: 'Records answers with a Neighbor Advertisement, sent straight back, unicast. With ARP, every device on the LAN had to read the question. You\'ll watch exactly this in Lab twenty-three, in simulation mode.',
          cues: { answers3: 'answers', unicast3: 'unicast', arp3: 'arp', question3: 'question', twentythree3: 'twentythree' },
        },
        // b4
        {
          say: 'And NDP does more than ARP ever did. Routers announce themselves with router advertisements, hosts can ask for one with a router solicitation, and before using a new address, a host checks that nobody else has it.',
          cues: { more4: 'more', announce4: 'announce', ask4: 'ask', solicitation4: 'solicitation', checks4: 'checks' },
        },
      ],
    },
    {
      id: 'slaac',
      title: 'Addresses that build themselves',
      short: 'Self-built addresses',
      page: 'ipv6',
      visual: { kind: 'anim', name: 'ipv6-slaac' },
      beats: [
        // b0
        {
          say: 'So how does a host get its IPv6 address? Three ways. Type it in by hand, which is static. Get it from a DHCPv6 server. Or build it itself, with SLAAC: stateless address autoconfiguration.',
          cues: { host0: 'host', three0: 'three', static0: 'static', dhcpv60: 'dhcpv6', slaac0: 'slaac', autoconfiguration0: 'autoconfiguration' },
        },
        // b1
        {
          say: 'SLAAC works like this. R1 sends a router advertisement: here\'s the prefix, two zero zero one, D B eight, one zero, one, slash sixty-four. Each host takes that prefix and adds its own sixty-four-bit interface ID. No DHCP server is involved.',
          cues: { r11: 'r1', advertisement1: 'advertisement', prefix1: 'prefix', sixtyfour1: 'sixtyfour', adds1: 'adds', involved1: 'involved' },
        },
        // b2
        {
          say: 'And that\'s why LANs must be slash sixty-four: SLAAC needs all sixty-four bits for the interface ID. DHCPv6 is often still used alongside it, to hand out settings like DNS servers.',
          cues: { lans2: 'lans', needs2: 'needs', dhcpv62: 'dhcpv6', alongside2: 'alongside', dns2: 'dns' },
        },
        // b3
        {
          say: 'The host picks its interface ID in one of two ways: a random number, which is common today, for privacy, or a number built from its MAC address, with a method called EUI-64. Packet Tracer\'s PCs use EUI-64, so that\'s what you\'ll see in Lab twenty-three.',
          cues: { picks3: 'picks', random3: 'random', privacy3: 'privacy', mac3: 'mac', eui: 'eui64', pcs3: 'pcs', twentythree3: 'twentythree' },
        },
        // b4
        {
          say: 'And the gateway? FrontDesk\'s IPv6 default gateway is R1\'s link-local address, starting F E eight zero, because that\'s where the advertisement came from. One more reason every interface has a link-local address.',
          cues: { gateway4: 'gateway', ll: 'linklocal', advertisement4: 'advertisement', reason4: 'reason' },
        },
      ],
    },
    {
      id: 'eui64',
      title: 'EUI-64, step by step',
      page: 'ipv6',
      visual: { kind: 'anim', name: 'eui64' },
      beats: [
        // b0
        {
          say: 'EUI-64, step by step, with a MAC address you\'ve already met: the infected laptop from the start of last class. Say it\'s been cleaned up and plugged into the clinic LAN. Its MAC is zero zero, one B, six three, eight four, four five, E six. Yours in Packet Tracer will be different, but the steps are the same.',
          cues: { eui: 'eui64', met0: 'met', laptop0: 'laptop', class0: 'class', cleaned0: 'cleaned', lan0: 'lan', m1: 'zero', m2: 'b', m3: 'three', m4: 'eight', m5: 'five', m6: 'e', different0: 'different' },
        },
        // b1
        {
          say: 'A MAC is forty-eight bits, and the interface ID needs sixty-four. Step one: split the MAC in half, and put F F, F E in the middle. Zero zero, one B, six three, then F F, F E, then eight four, four five, E six. Those two bytes add the missing sixteen bits.',
          cues: { fortyeight0: 'fortyeight', sixtyfour0: 'sixtyfour', one1: 'one', split1: 'split', f1: 'f', middle1: 'middle', b1: 'b', then1: 'then', then2: 'then#2', bytes1: 'bytes', sixteen1: 'sixteen' },
        },
        // b2
        {
          say: 'Step two is the one people forget: flip the seventh bit from the left in the first byte. It\'s the bit worth two. Don\'t worry about why; it\'s called the universal, local bit, and the exam only asks you to flip it. Our first byte is zero zero, so all eight bits are zero.',
          cues: { two2: 'two', forget2: 'forget', seventh2: 'seventh', worth2: 'worth', universal2: 'universal', flip2: 'flip#2', byte2: 'byte#2', zz: 'zero', z8: 'zero#3' },
        },
        // b3
        {
          say: 'Flip the bit worth two, and the byte becomes six zeros, then a one, then a zero. That\'s two. So zero zero becomes zero two.',
          cues: { flip3: 'flip', six3: 'six', one3: 'one', last0: 'zero', eq2: 'two#2', become: 'zero#4' },
        },
        // b4
        {
          say: 'Step three: group the result into four groups of four hex digits. Zero two one B, six three F F, F E eight four, four five E six. That\'s the interface ID.',
          cues: { three4: 'three', group4: 'group', digits4: 'digits', b4: 'b', f4: 'f', eight4: 'eight', g45e6: 'six#2', id4: 'id' },
        },
        // b5
        {
          say: 'Put the clinic\'s prefix in front and drop the leading zeros. Two zero zero one, D B eight, one zero, one, then two one B, six three F F, F E eight four, four five E six. That\'s the laptop\'s whole address.',
          cues: { prefix5: 'prefix', leading5: 'leading', full: 'two', then5: 'then', fe84: 'f#3', e6end: 'six#2', address5: 'address' },
        },
        // b6
        {
          say: 'A second one, where the flip changes more. The MAC three C, five two, eight two, one A, nine F, zero seven. The first byte is three C. In bits, one digit at a time: three is zero, zero, one, one, and C is one, one, zero, zero.',
          cues: { second6: 'second', c6: 'c', two6: 'two', eight6: 'eight', a1: 'a#2', nine6: 'nine', seven6: 'seven', first6: 'first', bits6: 'bits', nib3: 'three#3', nibC: 'c#3' },
        },
        // b7
        {
          say: 'Flip the bit worth two: two zeros, five ones, and a zero. Split it in fours. Zero, zero, one, one is three. And one, one, one, zero is E. That\'s three E.',
          cues: { flip7: 'flip', five7: 'five', fours7: 'fours', nib3b: 'three', three7: 'three#2', e7: 'e' },
        },
        // b8
        {
          say: 'Insert F F, F E in the middle, group it, and the interface ID is three E five two, eight two F F, F E one A, nine F zero seven.',
          cues: { insert7: 'insert', group7: 'group', g2: 'eight', g3: 'a', g4: 'seven' },
        },
        // b9
        {
          say: 'And the flip works both ways. If that bit is already a one, as in A six, it becomes a zero, and A six becomes A four. And the F F, F E in the middle is the giveaway: when you see it in an address, it was built from a MAC.',
          cues: { ways8: 'ways', six8: 'six', zero8: 'zero', four8: 'four', giveaway8: 'giveaway', see8: 'see', mac8: 'mac' },
        },
      ],
    },
    {
      id: 'dual-stack',
      title: 'Run both',
      page: 'ipv6-transition',
      visual: { kind: 'anim', name: 'dual-stack' },
      beats: [
        // b0
        {
          say: 'Last big idea: living with both. IPv4 and IPv6 are different protocols, with different headers and different addresses. An IPv6-only device can\'t talk to an IPv4-only device directly, and the internet won\'t switch over in a day.',
          cues: { both0: 'both', protocols0: 'protocols', headers0: 'headers', addresses0: 'addresses', v6only0: 'ipv6only', talk0: 'talk', directly0: 'directly', day0: 'day' },
        },
        // b1
        {
          say: 'The objective lists three tools here, called compatibility requirements. Each one fits a different situation. The first, and the most common, is dual stack: run both, everywhere. Every device and interface gets an IPv4 address and an IPv6 address, and runs both protocols side by side.',
          cues: { three1: 'three', compatibility1: 'compatibility', situation1: 'situation', dual1: 'dual', everywhere1: 'everywhere', device1: 'device', v6line: 'ipv6', side1: 'side' },
        },
        // b2
        {
          say: 'That\'s the clinic after Lab twenty-three. R1 keeps one ninety-two dot one sixty-eight dot ten dot one, and adds two zero zero one, D B eight, one zero, one, double colon, one. Records keeps dot ten, and adds colon colon one zero. Nothing that worked before stops working.',
          cues: { twentythree2: 'twentythree', keeps2: 'keeps', adds2: 'adds', double2: 'double', records2: 'records', nothing2: 'nothing' },
        },
        // b3
        {
          say: 'When FrontDesk looks up a name, DNS can return both: an A record holds an IPv4 address, and a quad-A record holds an IPv6 address, because the address is four times as long. The device usually tries IPv6 first, and falls back to IPv4 quickly.',
          cues: { name3: 'name', arec: 'a#2', quad: 'quada', four3: 'four', first3: 'first', back3: 'back' },
        },
        // b4
        {
          say: 'The cost is two of everything: two address plans, two sets of firewall rules and access lists, two protocols to troubleshoot. And here\'s the trap: dual stack still needs an IPv4 address on every device. It doesn\'t solve the shortage by itself.',
          cues: { cost4: 'cost', plans4: 'plans', rules4: 'rules', troubleshoot4: 'troubleshoot', trap4: 'trap', still: 'ipv4', shortage4: 'shortage' },
        },
      ],
    },
    {
      id: 'tunnel',
      title: 'Carry IPv6 across IPv4',
      short: 'IPv6 over IPv4',
      page: 'ipv6-transition',
      visual: { kind: 'anim', name: 'ipv6-tunnel' },
      beats: [
        // b0
        {
          say: 'Second tool: tunneling. HQ and South clinic are both ready for IPv6, but the WAN link between them is an older IPv4-only service, and the provider won\'t upgrade it until next year. Two IPv6 islands, in an IPv4 sea.',
          cues: { tunneling0: 'tunneling', hq0: 'hq', south0: 'south', wan0: 'wan', v4only: 'ipv4only', year0: 'year', islands0: 'islands', sea0: 'sea' },
        },
        // b1
        {
          say: 'So the router at each end wraps every IPv6 packet inside an IPv4 packet, sends it across, and unwraps it on the other side. That\'s the tunnels from chapter one point four, and the same wrapping idea as VXLAN.',
          cues: { wraps1: 'wraps', inside1: 'inside', across1: 'across', unwraps1: 'unwraps', tunnels1: 'tunnels', vxlan1: 'vxlan' },
        },
        // b2
        {
          say: 'In Lab twenty-four you\'ll build it. HQ\'s end of the tunnel is its IPv4 address, one seventy-two dot sixteen dot two dot one, and South\'s end is dot two dot two. Inside, the tunnel gets its own IPv6 addresses.',
          cues: { twentyfour2: 'twentyfour', hqs2: 'hqs', one2: 'one', souths2: 'souths', s2: 'two#2', inside2: 'inside', addresses2: 'addresses' },
        },
        // b3
        {
          say: 'A manual tunnel like this is called six-in-four. The outer IPv4 header says protocol forty-one, which means IPv6 inside. That number is on the exam.',
          cues: { sixin: 'sixinfour', fortyone3: 'fortyone', ipv63: 'ipv6', exam3: 'exam' },
        },
        // b4
        {
          say: 'A GRE tunnel, protocol forty-seven, carries IPv6 too. If your Packet Tracer won\'t accept the six-in-four command, GRE is what you\'ll use. Older automatic kinds, like Teredo and ISATAP, are mostly retired: just recognize the names.',
          cues: { gre3: 'gre', fortyseven3: 'fortyseven', pt3: 'packet', accept3: 'accept', use3: 'use', automatic3: 'automatic', retired3: 'retired', names3: 'names' },
        },
        // b5
        {
          say: 'And remember: every wrapper costs space. The outer IPv4 header takes twenty bytes, so the largest IPv6 packet that fits inside is fifteen hundred minus twenty: fourteen eighty. GRE adds four more, so fourteen seventy-six. In the lab you\'ll see fourteen eighty, or fourteen seventy-six with GRE.',
          cues: { space4: 'space', twenty4: 'twenty', fifteen4: 'fifteen', eighty4: 'eighty', four4: 'four', seventysix4: 'seventysix', lab4: 'lab', e80b: 'eighty#2', s76b: 'seventysix#2' },
        },
        // b6
        {
          say: 'One more cost. A firewall in the middle sees only IPv4 traffic between two routers. A firewall that checks only IPv4 rules lets the IPv6 inside slip past, and that matters for security.',
          cues: { firewall5: 'firewall', sees5: 'sees', checks5: 'checks', slip5: 'slip', security5: 'security' },
        },
      ],
    },
    {
      id: 'nat64',
      title: 'An IPv6-only phone meets an IPv4-only server',
      short: 'NAT64',
      page: 'ipv6-transition',
      visual: { kind: 'anim', name: 'nat64' },
      beats: [
        // b0
        {
          say: 'Third tool, for job four. Dana\'s phone is on a mobile network that gives out only IPv6, and several big carriers work this way. WebHost, at one ninety-eight dot fifty-one dot one hundred dot ten, has only IPv4. Dual stack and tunnels can\'t help: the phone has no IPv4 at all.',
          cues: { third0: 'third', job0: 'job', phone0: 'phone', only0: 'only', carriers0: 'carriers', webhost0: 'webhost', ninetyeight0: 'ninetyeight', ipv40: 'ipv4', help0: 'help', all0: 'all' },
        },
        // b1
        {
          say: 'So two helpers work together. The first is DNS64. The phone looks up WebHost\'s name. The name has only an IPv4 address, so DNS64 makes up an IPv6 address, by putting that IPv4 address inside a special prefix, usually six four, F F nine B, double colon, slash ninety-six.',
          cues: { helpers1: 'helpers', dns641: 'dns64', looks1: 'looks', ipv41: 'ipv4', makes1: 'makes', putting1: 'putting', prefix1: 'prefix', usually1: 'usually', ninetysix1: 'ninetysix' },
        },
        // b2
        {
          say: 'The last thirty-two bits hold the IPv4 address, written in hex. That\'s why the prefix is slash ninety-six: ninety-six plus thirty-two makes the full hundred twenty-eight. So let\'s convert it, one octet at a time. Divide by sixteen: the answer is the first hex digit, and the remainder is the second.',
          cues: { thirtytwo2: 'thirtytwo', hex2: 'hex', n96: 'ninetysix', hundred2: 'hundred', convert2: 'convert', octet2: 'octet', sixteen2: 'sixteen', remainder2: 'remainder' },
        },
        // b3
        {
          say: 'One ninety-eight divided by sixteen is twelve, remainder six. Twelve is C in hex. So one ninety-eight is C six.',
          cues: { twelve3: 'twelve', six3: 'six', c3: 'c', res198: 'six#2' },
        },
        // b4 (spoken guess G3, answered in b5)
        {
          say: 'Your turn: fifty-one in hex. How many sixteens fit in it, and what\'s left over?',
          cues: { fiftyone: 'fiftyone', hex4: 'hex', sixteens4: 'sixteens' },
          predict: { id: 'hex-51', q: '51 in hex?', options: ['33', '3f', '51', '23'], answer: 0, reveal: '3 sixteens = 48, remainder 3: 33' },
        },
        // b5
        {
          say: 'Three sixteens make forty-eight, and three are left over: three three. If you went for the sixteens first and then the remainder, that\'s the method. One hundred is six sixteens, ninety-six, plus four: six four. And ten is no sixteens, plus ten, which is A: zero A.',
          cues: { fortyeight5: 'fortyeight', left5: 'left', r33: 'three#4', remainder5: 'remainder', method5: 'method', hundred5: 'hundred', four5: 'four', ten5: 'ten', a5: 'a', r0a: 'zero' },
        },
        // b6
        {
          say: 'Put the four pairs together as two groups of four digits: C six three three, six four zero A. So DNS64 hands the phone six four, F F nine B, double colon, C six three three, colon, six four zero A. It can also be written with the IPv4 address on the end, in dotted decimal.',
          cues: { pairs6: 'pairs', c6: 'c', g640a: 'six#2', hands6: 'hands', cpart: 'c#2', apart: 'a#2', ipv46: 'ipv4', dotted6: 'dotted' },
        },
        // b7
        {
          say: 'Now the second helper, NAT64. The phone sends an ordinary IPv6 packet to that address. Its route for the six four, F F nine B prefix leads to the NAT64 gateway, which takes the IPv4 address back out and translates the whole packet from IPv6 to IPv4.',
          cues: { nat647: 'nat64', packet7: 'packet', route7: 'route', prefix7: 'prefix', gateway7: 'gateway', takes7: 'takes', translates7: 'translates' },
        },
        // b8
        {
          say: 'The gateway sends it from its own IPv4 address and keeps a translation entry. Many phones share that one address, told apart by port numbers, the same idea as the NAT gateway in chapter one point three. WebHost\'s reply comes back as IPv4, and the gateway sends it on to the phone as IPv6. That\'s job four, done.',
          cues: { sends8: 'sends', own8: 'own', entry8: 'entry', port8: 'port', nat8: 'nat', reply8: 'reply', gw3: 'gateway#3', back6: 'ipv6', job8: 'job' },
          sfx: [['chime', 'job8']],
        },
        // b9
        {
          say: 'Decoding works the same way, backwards. C six is twelve times sixteen, plus six: one ninety-eight. Three three is fifty-one, six four is a hundred, and zero A is ten. In Lab twenty-four you\'ll do a few of these on paper, because Packet Tracer can\'t run NAT64.',
          cues: { decoding9: 'decoding', c9: 'c', ninetyeight9: 'ninetyeight', d51: 'fiftyone', hundred9: 'hundred', ten9: 'ten', twentyfour9: 'twentyfour', paper9: 'paper', nat649: 'nat64' },
        },
      ],
    },
    {
      id: 'which-tool',
      title: 'Which tool fits?',
      page: 'ipv6-transition',
      visual: { kind: 'anim', name: 'which-tool' },
      beats: [
        // b0
        {
          say: 'So which tool fits? A network adding IPv6 while everything keeps working over IPv4: dual stack. Two IPv6 sites joined by an IPv4-only link: tunneling. IPv6-only clients that must reach IPv4-only servers: NAT64, with DNS64.',
          cues: { fits0: 'fits', adding0: 'adding', dual0: 'dual', sites0: 'sites', tunneling0: 'tunneling', clients0: 'clients', nat640: 'nat64' },
        },
        // b1
        {
          say: 'And if the real problem is not enough IPv4 addresses for every device? Then IPv6, with NAT64 for the places that are still IPv4-only. Dual stack can\'t be the answer there, because it still needs IPv4 everywhere.',
          cues: { enough1: 'enough', ipv61: 'ipv6', dual1: 'dual', cant1: 'cant', everywhere1: 'everywhere' },
        },
        // b2 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: dual stack runs both. Tunneling carries IPv6 inside IPv4, and six-in-four is protocol forty-one. And NAT64 with DNS64 translates, using the six four, F F nine B prefix.' },
      ],
    },
    {
      id: 'final',
      title: 'Dana\'s whiteboard, done',
      short: 'The whiteboard, done',
      page: 'compare',
      visual: { kind: 'anim', name: 'wrap-final' },
      beats: [
        // b0
        {
          say: 'Back to Dana\'s whiteboard. Two customers on one range: separate VNIs. Riverside\'s moving servers: one layer two segment, stretched by the VTEPs, across racks and across the DCI.',
          cues: { whiteboard0: 'whiteboard', vnis0: 'vnis', segment0: 'segment', dci0: 'dci' },
        },
        // b1
        {
          say: 'The clinic\'s new block: two zero zero one, D B eight, one zero, double colon, slash forty-eight. You can read it now: three groups from the provider, and the fourth group is the clinic\'s, sixty-five thousand slash sixty-fours to plan. And the phone: DNS64 builds the address, and NAT64 translates. All four, done.',
          cues: { block1: 'block', fortyeight1: 'fortyeight', read1: 'read', fourth1: 'fourth', sixtyfive1: 'sixtyfive', phone1: 'phone', done1: 'done' },
          sfx: [['chime', 'done1']],
        },
        // b2
        {
          say: 'Four look-alikes to keep apart. VLAN, a twelve-bit ID inside one network, versus VXLAN, a twenty-four-bit ID across routed ones. Link-local, always there, versus APIPA, a failure. One double colon, never two. And dual stack runs both, tunneling wraps, and NAT64 translates.',
          cues: { la: 'lookalikes', vlan2: 'vlan', vxlan2: 'vxlan', ll: 'linklocal', apipa2: 'apipa', double2: 'double', two2: 'two', dual2: 'dual', wraps2: 'wraps', translates2: 'translates' },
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
        ...CHAPTER_1_8_MAP,
        current: 1,
        doneParts: true,
        doneCues: ['d1', 'd2', 'd3', 'd4'],
        brightenCues: { software0: 0 },
        // inside Part 2's card under its four items (the default desktop spot sat on the cards' bottom borders, and the
        // plan's phone spot (270, 520) on Part 1's compact line). Round 1 (shared S1, teacher MUST): the chapter isn't
        // done before the quiz, so the pill says both classes, and «quiz» adds the quiz tag under it
        chapterPill: { text: 'Both classes ✓', cue: 'ch', at: [690, 420], pAt: [270, 420] },
        tags: [{ text: 'quiz → chapter done', cue: 'quiz0', at: [690, 456], pAt: [270, 456] }],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map one last time. Software running the network. And today: VXLAN, reading IPv6, prefixes and types, and getting from IPv4 to IPv6. That\'s both classes of chapter one point eight. The quiz finishes it.',
          cues: { here: 'map', software0: 'software', d1: 'vxlan', d2: 'reading', d3: 'prefixes', d4: 'getting', ch: 'eight', quiz0: 'quiz' },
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
        rowCues: ['p', 'l23', 'l24', 'l25', 'quiz', 'next'],
        previewRows: true,
        sub: { d: 'Before the next chapter · about 3½ hours over 3 evenings', p: 'About 3½ hours · 3 evenings' },
        subCue: 'evenings0',
        // the pages row's text is pagesDesc alone, in spoken order
        // round 1 (shared S2): each reading on the evening whose lab uses it (p10 before Lab 24, p11 with Lab 25)
        pagesDesc: [['Evening 1 · p4 VXLAN · p9 IPv6', 'p'], ['try the p9 tool', 'tool0'], ['Evening 2 · p10', 'ten2'], ['Evening 3 · p11 reference', 'eleven3']],
        // this scene's own lab descriptions (each lab's evening on its row)
        labDesc: { 'ch1-8-two-stacks': 'Evening 1 · IPv6 next to IPv4', 'ch1-8-across-the-ipv4-sea': 'Evening 2 · tunnel IPv6', 'ch1-8-golden-config': 'Evening 3 · backups, drift' },
        // + b5 «routing»: the "Next class" row's description types (plan SHOW)
        lineCues: { l23: { desc: 'd23', opens: 'o23' }, l24: { desc: 'd24', opens: 'o24' }, l25: { desc: 'd25', opens: 'o25' }, next: { desc: 'routing4' } },
        descAppend: { l24: { d: [['saves brightwater-1-8-tunnel.pkt → Lab 25', 'saves3', 1]], p: [] } },
        rowGlyphs: { l23: [['router', 'r11']], l24: [['swap', 'tunnel2']], l25: [['folder', 'drift3']] },
        rowDesc: {
          quiz: { d: 'Evening 3 · on the chapter\'s last page', p: ['Evening 3 · last page of the chapter', '80% finishes the chapter'] },
          next: { d: 'Routing Technologies', p: 'Routing technologies' },
        },
        // the plan's rowPulse (b3 «order») + the row pulses and glows its SHOW lines name: b0 «nine»; b1 «twenty»,
        // «SLAAC», «NDP»; b2 «ten» (round 1), «twenty-two», «forty-one», «forty-seven», «GRE», «paper»; b3 «eleven»
        // (round 1); b4 «versions», «hand», «golden» (round 1); b5 «eighty», «done», «domain», «there»
        rowPulse: {
          nine0: 'p', ten2: 'p', eleven3: 'p',
          twenty1: 'l23', slaac1: 'l23', ndp1: 'l23',
          twentytwo2: 'l24', fortyone2: 'l24', fortyseven2: 'l24', gre2: 'l24', paper2: 'l24',
          order3: 'l25', versions3: 'l25', hand3: 'l25', golden3: 'l25',
          eighty4: 'quiz', done4: 'quiz', domain4: 'quiz', there4: 'next',
        },
        // CC6: with six rows the phone note sits under the last row
        footNote: {
          d: 'Keep …1-8-dualstack.pkt and …1-8-golden.pkt: chapter 2.1\'s labs open them',
          p: ['Keep …1-8-dualstack.pkt and …1-8-golden.pkt:', 'chapter 2.1\'s labs open them'],
          cue: 'keep',
          glowCue: 'opens',
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is about three and a half hours, so spread it over three evenings. Evening one: read page four, on VXLAN, and page nine, on IPv6 addresses. Packet Tracer can\'t build VXLAN, so page four is your practice for it. Try the address tool on page nine.',
          cues: { class0: 'class', homework0: 'homework', hours0: 'hours', evenings0: 'evenings', p: 'four', nine0: 'nine', practice0: 'practice', tool0: 'tool' },
        },
        // b1
        {
          say: 'Then Lab twenty-three, Two Stacks, about forty-five minutes, the same evening. It opens the address file Lab twenty saved. You\'ll turn on IPv6 on R1, watch the PCs build their own addresses with SLAAC, and see NDP doing ARP\'s job.',
          cues: { l23: 'twentythree', d23: 'fortyfive', o23: 'opens', twenty1: 'twenty', r11: 'r1', slaac1: 'slaac', ndp1: 'ndp' },
        },
        // b2
        {
          say: 'Evening two: first read page ten, on getting from IPv4 to IPv6. Then Lab twenty-four, Across the IPv4 Sea, about fifty minutes. It opens the summary file from Lab twenty-two. You\'ll build the tunnel between HQ and South, find protocol forty-one inside it, or forty-seven if you had to use GRE, and work out NAT64 addresses on paper.',
          cues: { ten2: 'ten', l24: 'twentyfour', d24: 'fifty', o24: 'opens', twentytwo2: 'twentytwo', tunnel2: 'tunnel', fortyone2: 'fortyone', fortyseven2: 'fortyseven', gre2: 'gre', paper2: 'paper' },
        },
        // b3
        {
          say: 'Evening three: page eleven, the chapter\'s quick reference, then Lab twenty-five, The Golden Config, about fifty minutes. It opens the tunnel file that Lab twenty-four saves, so keep them in order.',
          cues: { eleven3: 'eleven', l25: 'twentyfive', d25: 'fifty', o25: 'opens', saves3: 'saves', order3: 'order' },
        },
        // b4
        {
          say: 'It\'s last class\'s drift checks and saved versions, done by hand, and it saves the golden file that chapter two point one starts from. Then take the chapter quiz, on the chapter\'s last page.',
          cues: { drift3: 'drift', versions3: 'versions', hand3: 'hand', golden3: 'golden', quiz: 'quiz' },
        },
        // b5
        {
          say: 'Keep the files these labs save: chapter two point one\'s labs open two of them. Score eighty percent, and chapter one point eight is done, and with it, all of domain one. Next class is chapter two point one: routing technologies. I\'ll see you there.',
          cues: { keep: 'keep', opens: 'open', eighty4: 'eighty', done4: 'done', domain4: 'domain', next: 'next', routing4: 'routing', there4: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_1_8B
