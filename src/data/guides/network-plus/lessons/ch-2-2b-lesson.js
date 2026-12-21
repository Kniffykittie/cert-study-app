// Narrated video lesson for chapter 2.2, PART 2 of 2: "Links and loops" (chapter pages 7–12: link-aggregation,
// speed-duplex, spanning-tree, stp-election, mtu, compare). Same version 2 template and the same source-of-truth rules as
// Part 1 (see the header of ch-2-2-lesson.js): this file is GENERATED from the approved plan,
// docs/video-plans/network-plus-2-2b.md (APPROVED v2.2), by the scratchpad generator p22/lesson/gen.mjs; every `say` is
// the plan's SAY line word for word, and every cue comes from the beat's said → shown table and its "Also on the words"
// line (default key = the normalised word + the beat number, + 'k<n>' for «word#n»; «word→key» = an explicit key). One
// plan clash resolved here: loop b3 gives the key ttl3 to both «TTL» and «TTL#2→ttl3», so the first (implicit) one is
// ttl3k1. The shared sections (map, learning path, class-plan rows, LAB_DESC_2_2, shared drawings) are in Part 1's plan.
// Animation components: np-2-2.js (shared: CoreMap, FrameBar, SwitchPair with this part's extensions, DoubleTagFrame,
// WallJack), np-2-2c.js (open, loop, stp, bridge-id, election, slow-link), np-2-2d.js (imaging, rstp, edge, lacp,
// hashing) and np-2-2e.js (duplex, mismatch, mtu, jumbo, symptoms, final); title, map, plan, next and homework are teach.js
// scenes.
//
// Story: "Two cables, one idle." The imaging room's new switch, BldgSW2, gets two cables to BldgSW; a week later one of
// the four ports is blocking and imaging uploads crawl along the other cable. The wrong instinct (a bad cable, a dead
// port) is named and set aside. Dana's whiteboard holds four jobs: 1 Imaging room (answered in imaging b4, fixed in lacp
// b7), 2 Desk ports (edge b5), 3 Old slow PC (mismatch b7) and 4 Imaging archive (jumbo b7); final closes the board.
// Three spoken guesses, each answered aloud in the next beat (pauses stay off by default; each carries a `predict` object
// from the plan's "Predicts" section): slow-link b1 → b2 (G1), mismatch b4 → b5 (G2), jumbo b1 → b2 (G3).
//
// Scenes (22, 127 beats, 5,071 words): open (ll-open) · title (title-icons) · map (part-map, current 1) · plan
// (class-plan intro, all 8 rows) · loop (stp-loop, exam pin) · stp (stp-answer) · bridge-id · election (stp-election-tri,
// exam pin) · slow-link (stp-slow, page pin) · imaging (stp-imaging) · rstp (stp-clock) · edge (stp-edge) · lacp
// (lag-bundle) · hashing (lag-hash) · duplex (duplex-basics) · mismatch (duplex-mismatch, exam pin) · mtu (mtu-sizes) ·
// jumbo (mtu-hops) · symptoms (ll-symptoms) · final (ll-final) · next (part-map closing) · homework (class-plan homework +
// footNote). Every transition dissolves. Sound effects: `chime` on each job's "done" (edge `done5`, lacp `done7`,
// mismatch `done7`, jumbo `done7`) and next `ch`. Not recorded yet: no audio module.

import { CHAPTER_2_2_MAP, LAB_DESC_2_2, LAB_LABEL_2_2 } from './ch-2-2-lesson'

const LESSON_2_2B = {
  id: 'np-2-2b',
  version: 2,
  title: 'Switching Technologies and Features, Part 2: Links and Loops',
  partTitle: 'Links and loops',
  blurb: 'Why two cables between two switches make a deadly loop, and how spanning tree decides which port to block: the bridge ID, the four-step election worked twice on a triangle, then with real numbers in the imaging room; classic versus rapid recovery, PortFast and BPDU guard; link aggregation with LACP and how a bundle shares traffic; speed, duplex and the evidence a duplex mismatch leaves; and MTU and jumbo frames, which every hop must agree on.',
  // recorded 30.7 min
  minutes: 31,
  // plan "Ready check" (none copied from the quiz or the page checks; numbers checked; the plan gives each question, its
  // options and its answer; the explanations are written here)
  readyCheck: [
    {
      q: 'Two switches run VLAN 1. SW-A has priority 32769 and MAC 0000.0c11.1111; SW-B has priority 28673 and MAC 0000.0c99.9999. Which is the root bridge?',
      options: {
        A: 'SW-A, the lower MAC',
        B: 'SW-B, the lower priority',
        C: 'Neither, they tie',
        D: 'Whichever booted first',
      },
      answer: 'B',
      explain: {
        A: 'The MAC address only breaks a tie. The priority is compared first, and 28673 is lower than 32769.',
        B: 'Right. 28673 is 28672 + VLAN 1, lower than 32769 (32768 + 1), and the priority is compared before the MAC.',
        C: 'The priorities differ, so there\'s no tie to break.',
        D: 'Boot order plays no part: the lowest bridge ID wins, priority first, then the MAC.',
      },
      rewatch: 'bridge-id',
    },
    {
      q: 'SW3 can reach the root directly over a 10 Mbps link, or through SW2 over two 1 Gbps links. Which is SW3\'s root port?',
      options: {
        A: 'The direct port, because it\'s one hop',
        B: 'Both, sharing the load',
        C: 'The port toward SW2 (4 + 4 = 8 beats 100)',
        D: 'Neither: both block',
      },
      answer: 'C',
      explain: {
        A: 'Spanning tree counts cost, not hops. A 10 Mbps link costs 100, more than 4 + 4.',
        B: 'A switch has exactly one root port; spanning tree never lets two paths to the root forward at once.',
        C: 'Right. Through SW2 costs 4 + 4 = 8, much cheaper than 100 straight to the root. Add up both paths before deciding.',
        D: 'Every switch except the root keeps one root port: its cheapest path to the root.',
      },
      rewatch: 'slow-link',
    },
    {
      q: 'One end of a new port channel is set to LACP passive. What must the other end be for the bundle to form?',
      options: {
        A: 'Active',
        B: 'Passive',
        C: 'Desirable',
        D: 'Auto',
      },
      answer: 'A',
      explain: {
        A: 'Right. A passive end only answers, so the other end must start the negotiation: active.',
        B: 'If both ends are passive, nobody asks, and the bundle never forms.',
        C: 'Desirable is a PAgP mode, Cisco\'s own protocol. It doesn\'t talk to LACP.',
        D: 'Auto is a PAgP mode too, not an LACP one.',
      },
      rewatch: 'lacp',
    },
    {
      q: 'A switch port\'s counters show late collisions, and the PC on it reports CRC errors. Which end is running half duplex?',
      options: {
        A: 'The PC',
        B: 'Both',
        C: 'Neither: it\'s a cable fault',
        D: 'The switch port',
      },
      answer: 'D',
      explain: {
        A: 'The PC counts CRC errors, the full-duplex end\'s sign: it receives frames the half-duplex end cut off.',
        B: 'Two half-duplex ends would wait their turn and agree. The two different counters point to a mismatch.',
        C: 'Late collisions on one end and CRC errors on the other is the signature of a duplex mismatch, not a cable.',
        D: 'Right. Late collisions are counted on the half-duplex side, CRC errors on the full-duplex side.',
      },
      rewatch: 'mismatch',
    },
    {
      q: 'Why does the jumbo-frame test use ping -f -l 8972?',
      options: {
        A: '8,972 is the largest standard frame',
        B: '8,972 bytes of data + 8 (ICMP) + 20 (IP) = 9,000, the jumbo MTU',
        C: '-l sets the PC\'s MTU',
        D: '8,972 leaves room for an 802.1Q tag',
      },
      answer: 'B',
      explain: {
        A: 'A standard frame carries at most 1,500 bytes of data. 8,972 is sized for a 9,000-byte MTU.',
        B: 'Right. The ICMP header adds 8 and the IP header 20, so 8,972 bytes of data make a 9,000-byte packet, and -f forbids fragmenting it.',
        C: '-l sets the size of the ping\'s data, not the PC\'s MTU; -f says don\'t fragment.',
        D: 'The tag sits in the Ethernet header, outside the MTU. The 28 bytes are the ICMP and IP headers.',
      },
      rewatch: 'jumbo',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'Two cables, one idle',
      noIntro: true,
      visual: { kind: 'anim', name: 'll-open' },
      beats: [
        // b0
        {
          say: 'Last class, you tidied the new building\'s switch: its VLAN database, its trunks and native VLAN, and a management address. Today that building gets a second switch, and a second cable.',
          cues: { last0: 'last', switch0: 'switch', database0: 'database', trunks0: 'trunks', native0: 'native', management0: 'management', today0: 'today', sw0: 'switch#2', cable0: 'cable' },
        },
        // b1
        {
          say: 'The imaging room gets that new switch, BldgSW2, the one you met last class. Dana wants two cables between the switches, so that one bad cable can\'t take imaging down.',
          cues: { imaging1: 'imaging', bldgsw21: 'bldgsw2', met1: 'met', two1: 'two', cables1: 'cables', switches1: 'switches', down1: 'down', dana1: 'dana' },
        },
        // b2
        {
          say: 'A week later, two things look wrong. One of the four ports on those cables is blocking: the link is up, but the port isn\'t forwarding anything. And on busy mornings, imaging uploads crawl along the other cable.',
          cues: { wrong2: 'wrong', four2: 'four', blocking2: 'blocking', up2: 'up', forwarding2: 'forwarding', uploads2: 'uploads', crawl2: 'crawl' },
        },
        // b3
        {
          say: 'Most people\'s first guess is a bad cable, or a dead port. It\'s neither. The switches blocked that port on purpose, and by the end of today\'s class you\'ll know exactly why, and how to put both cables to work.',
          cues: { guess3: 'guess', neither3: 'neither', purpose3: 'purpose', why3: 'why', both3: 'both' },
        },
        // b4
        {
          say: 'That\'s the first job on Dana\'s whiteboard. Here are the other three, all at headquarters, on its new core switch, CoreSW.',
          cues: { first4: 'first', three4: 'three', headquarters4: 'headquarters', coresw4: 'coresw' },
        },
        // b5
        {
          say: 'Two: desk ports. A PC plugged into a desk port waits about thirty seconds before the port passes any traffic, and Dana wants to shut out any switch a visitor plugs in.',
          cues: { two5: 'two', thirty5: 'thirty', traffic5: 'traffic', visitor5: 'visitor', out5: 'plugs' },
        },
        // b6
        {
          say: 'Three: an old mystery. Before the renovation, an exam room PC was slow for months. Pings worked fine, but file copies crawled. Dana wants to know why, so the new core never repeats it.',
          cues: { three6: 'three', mystery6: 'mystery', pings6: 'pings', crawled6: 'crawled', why6: 'why', repeats6: 'repeats' },
        },
        // b7
        {
          say: 'And four: the new imaging archive wants jumbo frames. What has to change, and how do you test it?',
          cues: { four7: 'four', jumbo7: 'jumbo', change7: 'change', test7: 'test' },
        },
        // b8
        {
          say: 'Spanning tree, bundled links, speed and duplex, and frame sizes. That\'s today\'s class.',
          cues: { spanning8: 'spanning', bundled8: 'bundled', duplex8: 'duplex', sizes8: 'sizes', class8: 'class' },
        },
      ],
    },
    {
      id: 'title',
      title: 'Links and Loops',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 2.2 · Part 2',
        title: 'Links and Loops',
        sub: 'Spanning tree, link aggregation, speed and duplex, and jumbo frames.',
        icons: ['switch', 'switch', 'p2p', 'twist', 'disks'],
        pill: { text: 'Part 2 of 2', cue: 'part0' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter two point two, part two.',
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
        ...CHAPTER_2_2_MAP,
        current: 1,
        previewCue: 'mins',
        minutesCue: 'mins',
        doneParts: true,
        donePop: 'last',
        // Part 1's recall chips inside its card on their words (phone: each replaces its compact line in turn)
        recap: { part: 0, chips: [['VLAN database', 'database0'], ['tags + native', 'tags0'], ['SVIs', 'svi0']] },
        // Part 2's items in teaching order (spanning tree before link aggregation), lit on b1's words
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5'],
        brightenCues: { today: 1, link1: 1 },
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map: class two of two. Last class, you built the VLAN database, tagged VLANs across trunks with a native VLAN for untagged frames, and gave switches their own addresses with SVIs.',
          cues: { here: 'heres', mins: 'class', last: 'last', database0: 'database', tags0: 'native', svi0: 'svis' },
        },
        // b1
        {
          say: 'Today: why a loop is deadly, how spanning tree chooses what to block and how fast it recovers, link aggregation, speed and duplex, and jumbo frames.',
          cues: { today: 'today', i1: 'loop', i2: 'chooses', recovers1: 'recovers', i3: 'aggregation', i4: 'duplex', i5: 'jumbo', link1: 'link' },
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
        // «one», «six», «twenty-nine»
        rowCues: ['prev1', 'prev2', 'prev3', 'today', 'p', 'l30', 'l31', 'quiz'],
        previewRows: true,
        // no chainCue: Lab 30 opens Lab 29's file (said in b1, named on its "opens" line); Lab 31 is a new file
        labSlots: { cue: 'labs' },
        labDesc: LAB_DESC_2_2,
        labLabel: LAB_LABEL_2_2,
        lineCues: { p: { desc: 'link0' }, l30: { desc: 'd30', opens: 'o30' }, l31: { desc: 'd31', opens: 'o31' } },
        // round 1 (phone #14): the phone pages row names p11 and p12; the phone quiz row carries its pass mark
        rowDesc: { p: { d: 'aggregation · duplex · spanning tree · MTU · reference', p: ['p7 LAG · p8 duplex · p9–10 STP', 'p11 MTU · p12 review'] }, quiz: { p: '80% finishes the chapter' } },
        subCues: { quiz: 'eighty3' },
        videoShort: { 2: 'Links and loops' },
        rowPulse: { reference0: 'p', jumbo0: 'p', twentynine1: 'l30', root1: 'l30', rapid1: 'l30', lacp1: 'l30', port2: 'l31', voice2: 'l31', mtu2: 'l31', finishes3: 'quiz' },
        // plan R2: 2.1 Part 2's as built (desktop 395, phone 522)
        heights: { d: [38, 38, 38, 49.5, 66, 58, 58, 49.5], p: [48, 48, 62, 58, 80, 80, 80, 64] },
      },
      beats: [
        // b0
        {
          say: 'You\'ve done part one, pages one to six, and Lab twenty-nine. This video is today\'s class. Then your homework: pages seven to twelve, on link aggregation, speed and duplex, spanning tree, and jumbo frames, and the chapter\'s quick reference.',
          cues: { prev1: 'one', prev2: 'six', prev3: 'twentynine', today: 'video', p: 'seven', link0: 'link', reference0: 'reference', jumbo0: 'jumbo' },
        },
        // b1
        {
          say: 'Then two labs. Lab thirty, Two Switches, One Loop, opens the file you saved in Lab twenty-nine. You\'ll watch spanning tree block a port, choose the root, time classic against rapid recovery, then bundle both cables with LACP.',
          cues: { labs: 'labs', l30: 'thirty', o30: 'opens', twentynine1: 'twentynine', d30: 'block', lacp1: 'lacp', root1: 'root', rapid1: 'rapid' },
        },
        // b2
        {
          say: 'Lab thirty-one, A Switch That Routes, and a Phone That Shares a Port, starts a new file for headquarters\' new core. It uses last class\'s SVIs and voice VLAN, then today\'s PortFast, BPDU guard, speed and duplex, and MTU.',
          cues: { l31: 'thirtyone', o31: 'new', d31: 'svis', voice2: 'voice', mtu2: 'mtu', port2: 'port' },
        },
        // b3
        {
          say: 'Then the chapter quiz. Eighty percent finishes chapter two point two.',
          cues: { quiz: 'quiz', eighty3: 'eighty', finishes3: 'finishes' },
        },
      ],
    },
    {
      id: 'loop',
      title: 'Why loops are deadly',
      page: 'spanning-tree',
      visual: { kind: 'anim', name: 'stp-loop' },
      beats: [
        // b0
        {
          say: 'Let\'s start with why that port blocks. Redundancy is good: with two cables, one can fail and imaging stays up. But to a switch, two paths between the same two switches make a loop.',
          cues: { blocks0: 'blocks', redundancy0: 'redundancy', fail0: 'fail', up0: 'up', paths0: 'paths', loop0: 'loop' },
        },
        // b1
        {
          say: 'Switches run spanning tree out of the box, so picture it switched off for a moment. ImagingPC sends one broadcast, an ARP request asking who has its gateway\'s address. BldgSW2 floods it out every other port, so a copy goes down each cable.',
          cues: { box1: 'box', off1: 'off', broadcast1: 'broadcast', address1: 'address', floods1: 'floods', cable1: 'cable' },
        },
        // b2
        {
          say: 'BldgSW gets two copies. It floods each one out every other port, and that includes the other cable, straight back to BldgSW2.',
          cues: { two2: 'two', floods2: 'floods', other2: 'other', back2: 'back' },
        },
        // b3
        {
          say: 'BldgSW2 does the same in return, and nothing ever stops them. An IP packet carries a time to live, a TTL, that counts down at every router. But an Ethernet frame has no TTL at all, so each copy goes round and round forever.',
          cues: { same3: 'same', stops3: 'stops', ip3: 'ip', ttl3k1: 'ttl', router3: 'router', ethernet3: 'ethernet', ttl3: 'ttl#2', forever3: 'forever' },
        },
        // b4
        {
          say: 'And it gets worse. Every new broadcast, every ARP and every DHCP request, adds two more copies that never die. In bigger networks, where a switch has three or more looped ports, copies multiply at every pass. Within seconds the cables are full: a broadcast storm.',
          cues: { worse4: 'worse', arp4: 'arp', dhcp4: 'dhcp', die4: 'die', three4: 'three', multiply4: 'multiply', seconds4: 'seconds', storm4: 'storm' },
        },
        // b5
        {
          say: 'Meanwhile the MAC address tables go wrong. Copies of ImagingPC\'s broadcast keep arriving on both cables, so BldgSW learns its MAC on Fast Ethernet zero slash twenty-three, then on twenty-four, then twenty-three again. That\'s called MAC flapping, and the devices in the VLAN get duplicate frames.',
          cues: { tables5: 'tables', arriving5: 'arriving', learns5: 'learns', twentythree5: 'twentythree', twentyfour5: 'twentyfour', again5: 'again', flapping5: 'flapping', duplicate5: 'duplicate' },
        },
        // b6
        {
          say: 'The exam\'s favorite version: on a switch with spanning tree off, someone joins two wall ports with one patch cable, and the whole floor freezes. One cable, and a broadcast storm.',
          cues: { favorite6: 'favorite', off6: 'off', patch6: 'patch', freezes6: 'freezes', storm6: 'storm' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: a layer two loop shows up as a broadcast storm, MAC addresses flapping between ports, and duplicate frames. A native VLAN mismatch message, from last class, is a different problem: it isn\'t a loop.' },
      ],
    },
    {
      id: 'stp',
      title: 'Spanning tree\'s answer',
      short: 'STP\'s answer',
      page: 'spanning-tree',
      visual: { kind: 'anim', name: 'stp-answer' },
      beats: [
        // b0
        {
          say: 'Spanning tree is the fix, and its standard is eight oh two dot one D. The switches find every redundant path and block just enough ports to leave exactly one active path between any two points: a tree, with branches and no loops.',
          cues: { fix0: 'fix', eight0: 'eight', redundant0: 'redundant', block0: 'block', one0: 'one#2', tree0: 'tree#2' },
        },
        // b1
        {
          say: 'The blocked port isn\'t shut down. It stays connected, it still hears the switches\' messages, and it forwards no user frames. If the active cable fails, spanning tree unblocks the spare.',
          cues: { shut1: 'shut', connected1: 'connected', user1: 'user', fails1: 'fails', spare1: 'spare' },
        },
        // b2
        {
          say: 'To do all this, the switches swap small messages called BPDUs, bridge protocol data units, every two seconds. Bridge is just the old word for a switch.',
          cues: { bpdus2: 'bpdus', units2: 'units', seconds2: 'seconds', switch2: 'switch' },
        },
        // b3
        {
          say: 'Here\'s a picture to hang it on. Think of a city that closes some streets, so every neighborhood has one loop-free route to the center. Nobody is cut off: you can still reach any neighborhood through the center.',
          cues: { picture3: 'picture', closes3: 'closes', route3: 'route', center3: 'center', through3: 'through' },
        },
        // b4
        {
          say: 'Map it across. Each neighborhood is a switch, and the center is the root bridge, the one switch the whole tree is built around. Each neighborhood\'s best road to the center is that switch\'s root port. The barricades are blocked ports, and reopening one after an accident is spanning tree unblocking a port.',
          cues: { switch4: 'switch', root4: 'root', around4: 'around', road4: 'road', barricades4: 'barricades', accident4: 'accident', unblock4: 'port#2' },
        },
        // b5
        {
          say: 'And where the picture breaks: a city keeps its busy roads open. Classic spanning tree just leaves the blocked cable sitting idle. That\'s one big reason link aggregation exists, and you\'ll put it to work later today.',
          cues: { breaks5: 'breaks', open5: 'open', idle5: 'idle', aggregation5: 'aggregation' },
        },
      ],
    },
    {
      id: 'bridge-id',
      title: 'The bridge ID',
      page: 'stp-election',
      visual: { kind: 'anim', name: 'bridge-id' },
      beats: [
        // b0
        {
          say: 'This next part is the one people find hardest, so we\'ll take it slowly, and do it three times: on the book\'s triangle, with one slower link, then on our imaging room. Spanning tree builds its tree in four steps, and every step compares numbers. The first number is the bridge ID. Every switch has one, and lower is better, all the way through.',
          cues: { hardest0: 'hardest', three0: 'three', triangle0: 'triangle', slower0: 'slower', room0: 'room', four0: 'four', numbers0: 'numbers', bridge0: 'bridge', lower0: 'lower', through0: 'through' },
        },
        // b1
        {
          say: 'A bridge ID has two parts. First a priority, which defaults to thirty-two thousand, seven hundred sixty-eight. Then the switch\'s MAC address, forty-eight bits, burned into the switch.',
          cues: { two1: 'two', priority1: 'priority', thirtytwo1: 'thirtytwo', mac1: 'mac', fortyeight1: 'fortyeight', burned1: 'burned' },
        },
        // b2
        {
          say: 'Now the part people find strange. Cisco switches run a separate spanning tree for every VLAN, so each tree needs its own bridge ID. Here\'s the trick: the priority field is sixteen bits, and its low twelve bits hold the VLAN number.',
          cues: { strange2: 'strange', separate2: 'separate', own2: 'own', sixteen2: 'sixteen', twelve2: 'twelve', number2: 'number' },
        },
        // b3
        {
          say: 'That\'s called the extended system ID. It\'s twelve bits, the same size as the VLAN number in last class\'s eight oh two dot one Q tag.',
          cues: { extended3: 'extended', twelve3: 'twelve', tag3: 'tag', vlan3: 'vlan' },
        },
        // b4
        {
          say: 'That leaves only the top four bits for you to set. Their values are thirty-two thousand, seven hundred sixty-eight; then half that, sixteen thousand, three hundred eighty-four; then eight thousand, one hundred ninety-two; then four thousand ninety-six. So priority moves in steps of four thousand ninety-six, and any priority you type has to be one of those steps. Memorize just two numbers: the default, and the step.',
          cues: { top4: 'top', thirtytwo4: 'thirtytwo', half4: 'half', sixteen4: 'sixteen', eight4: 'eight', ninetysix4: 'ninetysix', steps4: 'steps', step4: 'ninetysix#2', type4: 'type', memorize4: 'memorize', stepb4: 'step' },
        },
        // b5
        {
          say: 'Put it together for VLAN thirty on a switch left at the default. Thirty-two thousand, seven hundred sixty-eight, plus thirty, gives thirty-two thousand, seven hundred ninety-eight. That\'s what BldgSW and BldgSW2 both show in Lab thirty.',
          cues: { thirty5: 'thirty', default5: 'default', plus5: 'plus', gives5: 'gives', bldgsw5: 'bldgsw', bldgsw25: 'bldgsw2', lab5: 'lab' },
        },
        // b6
        {
          say: 'And when two priorities tie, the lower MAC address breaks the tie. Out of the box every switch has the same priority, so the root is often the oldest switch in some closet, because older switches tend to have lower MAC addresses. Hold that thought: you\'ll fix it for Brightwater in a few minutes.',
          cues: { tie6: 'tie', mac6: 'mac', box6: 'box', same6: 'same', oldest6: 'oldest', older6: 'older', thought6: 'thought', minutes6: 'minutes' },
        },
      ],
    },
    {
      id: 'election',
      title: 'Four steps on a triangle',
      short: 'Four steps',
      page: 'stp-election',
      visual: { kind: 'anim', name: 'stp-election-tri' },
      beats: [
        // b0
        {
          say: 'Let\'s walk the four steps on the chapter\'s own example: three switches in a triangle, SW1, SW2 and SW3, every link a gigabit. All three have priority thirty-two thousand, seven hundred sixty-nine: the default, plus VLAN one, the default VLAN.',
          cues: { example0: 'example', triangle0: 'triangle', sw10: 'sw1', sw20: 'sw2', sw30: 'sw3', gigabit0: 'gigabit', thirtytwo0: 'thirtytwo', one0: 'one' },
        },
        // b1
        {
          say: 'First, how do the switches even agree? At the start, every switch claims to be the root, and says so in its BPDUs. Each BPDU carries the root it believes in, and the sender\'s cost to reach it. Cost is spanning tree\'s distance: the lower, the closer to the root.',
          cues: { agree1: 'agree', claims1: 'claims', bpdus1: 'bpdus', believes1: 'believes', cost1: 'cost', distance1: 'distance', closer1: 'closer' },
        },
        // b2
        {
          say: 'When a switch hears a BPDU naming a lower root than the one it believes in, it accepts that root, adds the cost of the link it heard it on, and passes the news along. Within seconds, everyone agrees.',
          cues: { lower2: 'lower', accepts2: 'accepts', adds2: 'adds', passes2: 'passes', agrees2: 'agrees' },
        },
        // b3
        {
          say: 'Step one: elect the root bridge, the lowest bridge ID. The priorities tie, so the MAC addresses decide. SW1\'s MAC is the lowest, so SW1 is the root: the center of the tree, the switch every cost is measured to.',
          cues: { one3: 'one', tie3: 'tie', decide3: 'decide', low3: 'lowest#2', root3: 'root#2', center3: 'center', measured3: 'measured' },
        },
        // b4
        {
          say: 'Step two: every other switch picks one root port, its cheapest path to the root. Cost depends on speed. Here\'s the exam\'s table: ten megabits costs one hundred, a hundred megabits costs nineteen, a gigabit costs four, and ten gigabits costs two.',
          cues: { two4: 'two', cheapest4: 'cheapest', speed4: 'speed', hundred4: 'hundred', nineteen4: 'nineteen', gigabit4: 'gigabit', four4: 'four', ten4: 'two#2' },
        },
        // b5
        {
          say: 'For SW2, the direct link to SW1 costs four. Going round through SW3 costs four plus four, eight. Four is cheaper, so SW2\'s root port faces SW1, and it forwards. SW3 works it out the same way. These are the classic short costs the exam uses; some switches use a long method with much bigger numbers, but the rule doesn\'t change.',
          cues: { direct5: 'direct', round5: 'round', eight5: 'eight', cheaper5: 'cheaper', faces5: 'faces', forwards5: 'forwards', sw3b5: 'sw3#2', short5: 'short', bigger5: 'bigger' },
        },
        // b6
        {
          say: 'Step three: every link gets one designated port, the end closer to the root, the one port allowed to forward onto that link, so no frame arrives twice. Every port on the root is designated, so SW1\'s two ends are done. On the link between SW2 and SW3, both ends are four from the root. A tie.',
          cues: { three6: 'three', closer6: 'closer', forwards6: 'forward', rootb6: 'root#2', done6: 'done', sw36: 'sw3', four6: 'four', tie6: 'tie' },
        },
        // b7
        {
          say: 'A tie goes to the lower bridge ID. SW2\'s MAC is lower than SW3\'s, so SW2\'s end is designated.',
          cues: { lower7: 'lower', sw2s7: 'sw2s', designated7: 'designated' },
        },
        // b8
        {
          say: 'Step four: everything else blocks. SW3\'s port toward SW2 is neither a root port nor a designated port, so it becomes an alternate port, also called non-designated, and it blocks. The loop is broken, and traffic from SW2 to SW3 now goes up through SW1.',
          cues: { four8: 'four', toward8: 'toward', neither8: 'neither', alternate8: 'alternate', broken8: 'broken', sw18: 'sw1' },
        },
        // b9 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: root bridge first, then a root port on every other switch, then a designated port on every link, then block the rest. The lowest bridge ID wins the root, and the lowest cost wins the root port.' },
      ],
    },
    {
      id: 'slow-link',
      title: 'A slower link',
      page: 'stp-election',
      visual: { kind: 'anim', name: 'stp-slow' },
      beats: [
        // b0
        {
          say: 'Now change one thing. The link between SW1 and SW3 is only a hundred megabits, so it costs nineteen. The bridge IDs haven\'t changed, so SW1 is still the root.',
          cues: { change0: 'change', sw30: 'sw3', hundred0: 'hundred', nineteen0: 'nineteen', root0: 'root' },
        },
        // b1 (spoken guess G1, answered in b2)
        {
          say: 'So here\'s my question for you. Which port is SW3\'s root port now? Add up both of its paths before you answer.',
          cues: { question1: 'question', sw3s1: 'sw3s', paths1: 'paths', answer1: 'answer' },
          predict: { id: 'g1-slow-link', q: 'SW1–SW3 is now 100 Mbps (cost 19). Which port is SW3\'s root port?', options: ['The port toward SW1 (one hop)', 'The port toward SW2 (4 + 4 = 8)', 'Both, sharing the traffic'], answer: 1, reveal: 'Through SW2 costs 4 + 4 = 8, cheaper than 19 straight to SW1.' },
        },
        // b2
        {
          say: 'Straight to SW1 costs nineteen. Through SW2 costs four plus four, eight. Eight is cheaper, so SW3\'s root port is now the port toward SW2. SW2 keeps its direct link: four beats four plus nineteen. If you added both paths before deciding, that\'s exactly the method.',
          cues: { straight2: 'straight', through2: 'through', eight2: 'eight', cheaper2: 'cheaper', toward2: 'toward', keeps2: 'keeps', nineteen2: 'nineteen#2', method2: 'method' },
        },
        // b3
        {
          say: 'Now the designated ports. On the slow link, SW1 is the root, cost zero, so its end is designated. On the link between SW2 and SW3, SW2 is four from the root and SW3 is eight, so SW2\'s end is designated, and SW3\'s end is its root port.',
          cues: { designated3: 'designated', slow3: 'slow', zero3: 'zero', four3: 'four', eight3: 'eight', des3: 'designated#3', port3: 'port', link3: 'link#2' },
        },
        // b4
        {
          say: 'That leaves SW3\'s end of the slow link: not a root port, not designated, so it blocks. The slow link is the one left idle, which is exactly what you want: the fast links carry the traffic. And if that took you two passes, that\'s normal.',
          cues: { leaves4: 'leaves', designated4: 'designated', blocks4: 'blocks', idle4: 'idle', want4: 'want', fast4: 'fast', traf4: 'traffic', normal4: 'normal' },
        },
        // b5 (page pin)
        { pin: { type: 'page', page: 'stp-election' }, say: 'You can try both triangles yourself with the spanning tree tool on page ten: pick a root, slow a link, and watch the ports move.' },
      ],
    },
    {
      id: 'imaging',
      title: 'Back to the imaging room',
      short: 'The imaging room',
      page: 'stp-election',
      visual: { kind: 'anim', name: 'stp-imaging' },
      beats: [
        // b0
        {
          say: 'Back to the imaging room, with real numbers. Both switches start at the default, thirty-two thousand, seven hundred ninety-eight for VLAN thirty, so whichever has the lower MAC address becomes the root. That depends on the MACs Packet Tracer gave them, so in your lab it could be either one.',
          cues: { back0: 'back', thirtytwo0: 'thirtytwo', mac0: 'mac', root0: 'root', either0: 'either', both0: 'both', vlan0: 'vlan', packet0: 'packet' },
        },
        // b1
        {
          say: 'Dana wants BldgSW as the root, because that\'s where the routers connect. In Lab thirty, one command on BldgSW, spanning-tree vlan, the list of VLANs, then priority four thousand ninety-six, sets it for every VLAN in use.',
          cues: { dana1: 'dana', routers1: 'routers', command1: 'command', four1: 'four', use1: 'use', list1: 'list', priority1: 'priority' },
        },
        // b2
        {
          say: 'So VLAN thirty\'s bridge ID on BldgSW is four thousand ninety-six plus thirty: four thousand one hundred twenty-six. That\'s lower than thirty-two thousand, seven hundred ninety-eight, so BldgSW wins step one.',
          cues: { vlan2: 'thirtys', plus2: 'plus', twentysix2: 'twentysix', lower2: 'lower', wins2: 'wins' },
        },
        // b3
        {
          say: 'Step two: BldgSW2 picks its root port. Both cables are Fast Ethernet, a hundred megabits each, so each costs nineteen. Both paths cost nineteen. A tie.',
          cues: { two3: 'two', ethernet3: 'ethernet', hundred3: 'hundred', nineteen3: 'nineteen', tie3: 'tie' },
        },
        // b4
        {
          say: 'When root port costs tie, a switch first picks the neighbor with the lower bridge ID. Here both cables lead to the same neighbor, so that can\'t break it. The next tie-breaker is the port ID: a port priority, the same on every port unless you change it, then the port number. And it\'s the sending neighbor\'s port ID that counts, here the root\'s, not BldgSW2\'s own. BldgSW\'s port twenty-three beats its port twenty-four, so BldgSW2\'s port twenty-three, cabled to it, becomes the root port.',
          cues: { tie4: 'tie', neighbor4: 'neighbor', same4: 'same', cant4: 'cant', pid4: 'id#2', change4: 'change', number4: 'number', own4: 'own', twentythree4: 'twentythree', twentyfour4: 'twentyfour', cabled4: 'cabled' },
        },
        // b5
        {
          say: 'So BldgSW2\'s port twenty-three is its root port, and forwards. BldgSW\'s ends are designated, because every port on the root is. And BldgSW2\'s port twenty-four is neither: alternate, blocking. That\'s the idle cable from the start of class.',
          cues: { root5: 'root', designated5: 'designated', neither5: 'neither', blocking5: 'blocking', idle5: 'idle', every5: 'every', start5: 'start' },
        },
        // b6
        {
          say: 'In Lab thirty you\'ll see this in show spanning-tree vlan thirty. It lists port twenty-three as the root port, forwarding, and port twenty-four as the alternate, blocking, each written in short form. Spanning tree did its job. But that cable still sits idle, and we\'ll put it to work after one more spanning tree problem: time.',
          cues: { lab6: 'lab', show6: 'show', lists6: 'lists', root6: 'root', alternate6: 'alternate', short6: 'short', job6: 'job', idle6: 'idle', work6: 'work', time6: 'time' },
        },
      ],
    },
    {
      id: 'rstp',
      title: 'Thirty seconds, or one',
      short: '30 s or 1',
      page: 'stp-election',
      visual: { kind: 'anim', name: 'stp-clock' },
      beats: [
        // b0
        {
          say: 'So when the active cable fails, how long until the spare takes over? With classic eight oh two dot one D, the spare has to earn its way to forwarding.',
          cues: { fails0: 'fails', spare0: 'spare', classic0: 'classic', earn0: 'earn' },
        },
        // b1
        {
          say: 'From blocking it goes to listening: fifteen seconds of exchanging BPDUs, forwarding nothing. Then learning: fifteen more seconds of filling its MAC table, still forwarding nothing. Then, at last, forwarding.',
          cues: { listening1: 'listening', fifteen1: 'fifteen', learning1: 'learning', table1: 'table', last1: 'last' },
        },
        // b2
        {
          say: 'That\'s about thirty seconds. And when the failure is further away, the switch only notices it when BPDUs stop arriving, so the port first waits up to twenty seconds in blocking: thirty to fifty in all. In Lab thirty you shut the port itself, so there\'s no extra wait: a continuous ping from ImagingPC to LabPC loses about thirty seconds of replies.',
          cues: { thirty2: 'thirty', further2: 'further', stop2: 'stop', twenty2: 'twenty', fifty2: 'fifty', itself2: 'itself', ping2: 'ping', replies2: 'replies' },
        },
        // b3
        {
          say: 'Rapid spanning tree, RSTP, eight oh two dot one w, fixes that. It keeps the alternate port ready, so when the root port fails, the alternate moves straight to forwarding. Recovery takes about a second. And between two switches, a new link comes up fast too: one switch proposes, the other agrees, and the link forwards at once.',
          cues: { rapid3: 'rapid', rstp3: 'rstp', ready3: 'ready', straight3: 'straight', second3: 'second', fixes3: 'fixes', propose3: 'proposes', agrees3: 'agrees' },
        },
        // b4
        {
          say: 'Its port states are discarding, learning and forwarding: discarding covers classic\'s disabled, blocking and listening states. It\'s the modern IEEE standard. On Cisco switches you turn it on with spanning-tree mode rapid-pvst: rapid spanning tree, per VLAN. In the lab: about thirty seconds of lost pings before, one or two after.',
          cues: { discarding4: 'discarding', replaces4: 'covers', three4: 'listening', ieee4: 'ieee', pvst4: 'cisco', start4: 'turn', rapidpvst4: 'rapidpvst', vlan4: 'vlan', before4: 'before', after4: 'after' },
        },
        // b5
        {
          say: 'One more set of names. Cisco\'s classic mode, PVST+, runs one spanning tree per VLAN, which is why the VLAN number sits in the bridge ID, and it lets different VLANs use different roots and links. Rapid PVST+ is the same idea, using RSTP. And MSTP, eight oh two dot one s, groups many VLANs into a few trees instead. For the exam, the names are enough.',
          cues: { naming5: 'set', pvst5: 'pvst', bridge5: 'bridge', roots5: 'roots', rapid5: 'rapid', mstp5: 'mstp', instead5: 'instead', vlan5: 'vlan', groups5: 'groups', names5: 'names#2' },
        },
      ],
    },
    {
      id: 'edge',
      title: 'PortFast and BPDU guard',
      short: 'PortFast + guard',
      page: 'stp-election',
      visual: { kind: 'anim', name: 'stp-edge' },
      beats: [
        // b0
        {
          say: 'Now headquarters, and job two. That thirty-second wait hits every desk port too. When StaffPC2 boots, its port spends thirty seconds listening and learning before it forwards a single frame.',
          cues: { headquarters0: 'headquarters', two0: 'two', desk0: 'desk', boots0: 'boots', listening0: 'listening', frame0: 'frame' },
        },
        // b1
        {
          say: 'A PC is an edge device: it can\'t make a loop, so there\'s nothing to wait for. PortFast tells a port to skip listening and learning and forward at once. Use it only on ports to end devices, never on a port to another switch.',
          cues: { edge1: 'edge', loop1: 'loop', portfast1: 'portfast', skip1: 'skip', once1: 'once', end1: 'end', switch1: 'switch' },
        },
        // b2
        {
          say: 'You might expect rapid spanning tree to fix this wait. It doesn\'t: that quick proposal and agreement needs a switch on the other end, and a PC can\'t agree, so the desk port still waits. That\'s why PortFast is also how you mark an edge port with rapid spanning tree. In Lab thirty-one it goes on CoreSW\'s desk ports, one to four, and that includes the phone\'s port: a phone with one PC behind it is still an edge.',
          cues: { expect2: 'expect', handshake2: 'proposal', agree2: 'agree', answer2: 'waits', portfast2: 'portfast', mark2: 'mark', lab2: 'lab', desk2: 'desk#2', phones2: 'phones', behind2: 'behind', edge2: 'edge#2' },
        },
        // b3
        {
          say: 'But PortFast trusts that nobody plugs in a switch: if someone does, the port forwards at once, before spanning tree can spot a loop. So pair it with BPDU guard. A PC never sends BPDUs. If one arrives on a BPDU guard port, a switch must be on the other end, and the port shuts itself down.',
          cues: { trusts3: 'trusts', does3: 'does', loop3: 'loop', guard3: 'guard', never3: 'never', arrives3: 'arrives', sw3: 'switch#2', down3: 'down' },
        },
        // b4
        {
          say: 'In the lab you play the visitor: you plug a spare switch, RogueSW, into desk port four. Within seconds CoreSW logs a BPDU guard message, and port four goes err-disabled: shut down by the switch for a violation.',
          cues: { visitor4: 'visitor', roguesw4: 'roguesw', four4: 'four', logs4: 'logs', errdisabled4: 'errdisabled', violation4: 'violation' },
        },
        // b5
        {
          say: 'It stays down until you fix it: take the rogue switch away, then shut the port down and bring it back up with no shutdown. Job two, done.',
          cues: { stays5: 'stays', away5: 'away', shut5: 'shut', no5: 'no', done5: 'done' },
          sfx: [['chime', 'done5']],
        },
        // b6
        {
          say: 'One more angle the exam likes. Someone joins two wall ports with one patch cable, on a switch where spanning tree is on and the desk ports have BPDU guard. The switch\'s own BPDU goes out one port and comes back in the other, and the receiving port err-disables. Often both do. No storm.',
          cues: { angle6: 'angle', patch6: 'patch', on6: 'on', desk6: 'desk', guard6: 'guard', own6: 'own', back6: 'back', errdisables6: 'errdisables', storm6: 'storm', both6: 'both' },
        },
      ],
    },
    {
      id: 'lacp',
      title: 'Two cables, one link',
      page: 'link-aggregation',
      visual: { kind: 'anim', name: 'lag-bundle' },
      beats: [
        // b0
        {
          say: 'Back to the imaging room, and job one. We\'re about halfway through today\'s class, and the hardest part, the election, is behind you. Now let\'s put that idle cable to work. More cables won\'t do it: spanning tree blocks every extra one. The answer is link aggregation.',
          cues: { back0: 'back', halfway0: 'halfway', election0: 'election', idle0: 'idle', more0: 'more', extra0: 'extra', aggregation0: 'aggregation' },
        },
        // b1
        {
          say: 'Link aggregation bundles several physical links into one logical link. Cisco calls it an EtherChannel, and the logical interface is a port channel: here, port channel one, shown as P O one. You\'ll also hear LAG, and on servers, NIC teaming.',
          cues: { bundles1: 'bundles', logical1: 'logical', etherchannel1: 'etherchannel', po1: 'one#2', lag1: 'lag', teaming1: 'teaming' },
        },
        // b2
        {
          say: 'Here\'s why it fixes our problem. Spanning tree sees the bundle as just one link. One link between two switches is no loop, so nothing blocks, and the switches spread their traffic over both cables.',
          cues: { sees2: 'sees', loop2: 'loop', blocks2: 'blocks', both2: 'both', cables2: 'cables', onelink2: 'one#2' },
        },
        // b3
        {
          say: 'Two switches have to agree on a bundle, and there are three ways. LACP, the Link Aggregation Control Protocol, is the open standard: eight oh two dot three A D, now eight oh two dot one A X. Its modes are active, which starts the negotiation, and passive, which only answers.',
          cues: { agree3: 'agree', three3: 'three', lacp3: 'lacp', standard3: 'standard', ax3: 'a#3', active3: 'active', passive3: 'passive', ad3: 'three#2' },
        },
        // b4
        {
          say: 'Here\'s the trap: if both ends are passive, nobody asks, and the bundle never forms. At least one end must be active.',
          cues: { trap4: 'trap', passive4: 'passive', asks4: 'asks', active4: 'active' },
        },
        // b5
        {
          say: 'PAgP is Cisco\'s own version, with desirable and auto, and at least one end must be desirable. And static mode on skips negotiation: both ends are simply set to on.',
          cues: { pagp5: 'pagp', desirable5: 'desirable', des5: 'desirable#2', static5: 'static', on5: 'on#2' },
        },
        // b6
        {
          say: 'In Lab thirty, both switches get channel-group one, mode active, on ports twenty-three and twenty-four. Show etherchannel summary then shows Po1, S U: layer two and in use, with both ports flagged P, bundled.',
          cues: { lab6: 'lab', channelgroup6: 'channelgroup', twentyfour6: 'twentyfour', summary6: 'summary', use6: 'use', bundled6: 'bundled' },
        },
        // b7
        {
          say: 'And show spanning-tree now lists Po1, forwarding, with nothing blocked. Both cables carry traffic, and in a minute you\'ll see how they share it. Job one, done.',
          cues: { spanningtree7: 'spanningtree', nothing7: 'nothing', traffic7: 'traffic', share7: 'share', done7: 'done' },
          sfx: [['chime', 'done7']],
        },
      ],
    },
    {
      id: 'hashing',
      title: 'One conversation, one cable',
      short: 'Sharing a bundle',
      page: 'link-aggregation',
      visual: { kind: 'anim', name: 'lag-hash' },
      beats: [
        // b0
        {
          say: 'Now, how does a bundle share the traffic? It doesn\'t split each frame across the cables. It runs a hash: a quick calculation on the addresses in each frame, the source and destination MAC or IP addresses, and on some switches the TCP or UDP port numbers too, and the answer picks the cable.',
          cues: { share0: 'share', split0: 'split', hash0: 'hash', addresses0: 'addresses', mac0: 'mac', tcp0: 'tcp', cable0: 'cable' },
        },
        // b1
        {
          say: 'Here\'s a simple version. Take the last bit of the source MAC, and the last bit of the destination MAC. If they\'re the same, the answer is zero; if they differ, it\'s one. Zero means cable one, one means cable two.',
          cues: { simple1: 'simple', source1: 'source', destination1: 'destination', same1: 'same', differ1: 'differ', zero1: 'zero#2', two1: 'two' },
        },
        // b2
        {
          say: 'Say ImagingPC\'s MAC ends in a one bit. Talking to LabPC, whose MAC ends in a one, the answer is zero: cable one. Talking to its gateway, ending in zero, the answer is one: cable two. Two conversations, over both cables.',
          cues: { say2: 'say', one2: 'one', labpc2: 'labpc', zero2: 'zero', gateway2: 'gateway', two2: 'two', both2: 'both' },
        },
        // b3
        {
          say: 'The same pair of addresses always gives the same answer, so each conversation stays on one cable and its frames arrive in order. Many conversations spread across every cable. But one huge conversation, like a single backup stream, uses only one.',
          cues: { always3: 'always', order3: 'order', many3: 'many', huge3: 'huge', only3: 'one#3', stays3: 'stays' },
        },
        // b4
        {
          say: 'On the exam it\'s usually two one-gigabit links: two gigabits in total, but never two gigabits to one transfer. Our Po1 has two hundred megabits in total, and one upload still tops out at a hundred. On a busy morning there are more conversations: more imaging machines, more destinations. But every server off our subnet is reached through the gateway, so a hash on MAC addresses alone gives those uploads the same answer. A hash that also uses IP addresses spreads them over both cables.',
          cues: { exam4: 'exam', total4: 'total', transfer4: 'transfer', po14: 'po1', upload4: 'upload', hund4: 'hundred#2', machines4: 'machines', destinations4: 'destinations', ip4: 'ip', spreads4: 'spreads', cables4: 'cables', matters4: 'reached', gateways4: 'gateway', same4: 'same' },
        },
        // b5
        {
          say: 'A bundle has rules. Every member must match: the same speed and duplex, and the same mode: all access ports in one VLAN, or all trunks with the same allowed VLANs and native VLAN. A member that doesn\'t match is suspended from the bundle.',
          cues: { rules5: 'rules', speed5: 'speed', mode5: 'mode', allowed5: 'allowed', native5: 'native', suspended5: 'suspended', trunks5: 'trunks' },
        },
        // b6
        {
          say: 'And if a member fails, the bundle carries on with the rest at lower capacity, and spanning tree doesn\'t recalculate at all.',
          cues: { fails6: 'fails', carries6: 'carries', capacity6: 'capacity', all6: 'all' },
        },
        // b7
        {
          say: 'So why LACP rather than on? With on, nothing checks that both ends really belong to the same bundle, so if one cable is plugged into the wrong switch, it joins the bundle anyway, and that can make a loop. LACP only bundles links that both ends agree on.',
          cues: { why7: 'why', nothing7: 'nothing', loop7: 'loop', agree7: 'agree', miscabled7: 'wrong', belong7: 'belong' },
        },
      ],
    },
    {
      id: 'duplex',
      title: 'Speed, duplex, and autonegotiation',
      short: 'Speed and duplex',
      page: 'speed-duplex',
      visual: { kind: 'anim', name: 'duplex-basics' },
      beats: [
        // b0
        {
          say: 'Job three: the old slow PC. First, the settings behind it. Every Ethernet link has two settings that both ends have to agree on. Speed: ten, a hundred, a thousand megabits or more. And duplex.',
          cues: { three0: 'three', settings0: 'settings', ethernet0: 'ethernet', agree0: 'agree', speed0: 'speed', thousand0: 'thousand', duplex0: 'duplex' },
        },
        // b1
        {
          say: 'Full duplex sends and receives at the same time. Half duplex takes turns, the old shared hub behavior from chapter one point one, where two senders at once means a collision.',
          cues: { full1: 'full', time1: 'time', half1: 'half', hub1: 'hub', collision1: 'collision', senders1: 'senders' },
        },
        // b2
        {
          say: 'By default both ends use autonegotiation. When the link comes up, each port advertises what it can do, and the two pick the best that both support. And the rule if you ever set them by hand: set both ends the same, or neither. Only do it for an old or special device, like some medical equipment, and write it down.',
          cues: { autonegotiation2: 'autonegotiation', advertises2: 'advertises', best2: 'best', support2: 'support', hand2: 'hand', same2: 'same', neither2: 'neither', med2: 'medical' },
        },
        // b3
        {
          say: 'One exception: gigabit over copper, one thousand BASE-T, needs autonegotiation left on, even if you fix the speed, because the two ends also use it to agree which one provides the timing signal. And on fiber, the transceiver sets the speed and duplex is always full.',
          cues: { exception3: 'exception', baset3: 'baset', spd3: 'speed', agree3: 'agree', timing3: 'timing', fiber3: 'fiber', full3: 'full' },
        },
        // b4
        {
          say: 'In Lab thirty-one you\'ll read CoreSW\'s desk ports with show interfaces status. Each connected desk port says full and a hundred, with a little a in front of both: the a means autonegotiated. Both ends agreed.',
          cues: { lab4: 'lab', status4: 'status', hundred4: 'hundred', autonegotiated4: 'autonegotiated', agreed4: 'agreed' },
        },
      ],
    },
    {
      id: 'mismatch',
      title: 'Reading the evidence',
      page: 'speed-duplex',
      visual: { kind: 'anim', name: 'duplex-mismatch' },
      beats: [
        // b0
        {
          say: 'Now that old mystery, back before the renovation. Years ago, to fix some other problem, someone set the old switch\'s port by hand, which feels safe: speed one hundred, duplex full. The PC was left on auto.',
          cues: { mystery0: 'mystery', years0: 'years', prob0: 'problem', hand0: 'hand', safe0: 'safe', full0: 'full', auto0: 'auto' },
        },
        // b1
        {
          say: 'The PC listens for negotiation and hears nothing. It can still tell the speed from the signal, so it picks a hundred. But it has to guess the duplex, and the standard says: guess half.',
          cues: { listens1: 'listens', nothing1: 'nothing', signal1: 'signal', guess1: 'guess', half1: 'half' },
        },
        // b2
        {
          say: 'Now one end is full and the other is half. The half duplex end thinks the cable is shared. So when the switch sends while the PC is sending, the PC sees a collision, stops mid-frame, and sends again.',
          cues: { full2: 'full', shared2: 'shared', sending2: 'sending', collision2: 'collision', stops2: 'stops', again2: 'again', half2: 'half' },
        },
        // b3
        {
          say: 'Because the switch never waits its turn, the collision can come anywhere in a frame. One noticed after the first sixty-four bytes is called a late collision; on a healthy cable every collision shows up before that, so it never happens. So the PC\'s end counts late collisions.',
          cues: { waits3: 'waits', anywhere3: 'anywhere', sixtyfour3: 'sixtyfour', late3: 'late', never3: 'never#2', collisions3: 'collisions' },
        },
        // b4 (spoken guess G2, answered in b5)
        {
          say: 'Here\'s my question. Those cut-off frames land on the switch. What does the switch\'s end count?',
          cues: { question4: 'question', cutoff4: 'cutoff', count4: 'count' },
          predict: { id: 'g2-duplex', q: 'Cut-off frames from the half-duplex PC reach the full-duplex switch port. What does the switch count?', options: ['Late collisions', 'CRC errors (and runts)', 'Nothing: the frames are fine'], answer: 1, reveal: 'A cut-off frame fails its FCS checksum, so the full-duplex end counts CRC errors; fragments under 64 bytes are runts.' },
        },
        // b5
        {
          say: 'CRC errors. Every frame ends with an FCS, a checksum calculated with a CRC, and a cut-off frame fails it. Fragments shorter than sixty-four bytes are also counted as runts. If you thought of the checksum, you\'re reading the evidence the right way.',
          cues: { crc5: 'crc', fcs5: 'fcs', calculated5: 'calculated', fails5: 'fails', runts5: 'runts', evidence5: 'evidence' },
        },
        // b6
        {
          say: 'And the user\'s view: pings work, because they\'re tiny, but file copies crawl. It\'s a classic case of it works, but it\'s slow.',
          cues: { pings6: 'pings', tiny6: 'tiny', crawl6: 'crawl', slow6: 'slow' },
        },
        // b7
        {
          say: 'So the pattern to remember: the half side feels the crash, so it counts late collisions; the full side gets the broken pieces, so it counts CRC errors. The cause was that hand-set port. On the new core, the fix is simple: leave both ends on auto, or set both by hand, the same. Do that, and the errors stop and copies run at full speed. Job three, done.',
          cues: { remember7: 'remember', crash7: 'crash', pieces7: 'pieces', cause7: 'cause', core7: 'core', fix7: 'fix', auto7: 'auto', same7: 'same', stop7: 'stop', speed7: 'speed', done7: 'done' },
          sfx: [['chime', 'done7']],
        },
        // b8 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: a duplex mismatch shows late collisions on the half duplex end and CRC errors on the full duplex end. Set both ends the same, or leave both on auto.' },
      ],
    },
    {
      id: 'mtu',
      title: 'MTU and frame sizes',
      page: 'mtu',
      visual: { kind: 'anim', name: 'mtu-sizes' },
      beats: [
        // b0
        {
          say: 'Job four: jumbo frames for the imaging archive. First, the MTU, the maximum transmission unit: the biggest payload a link will carry in one frame.',
          cues: { four0: 'four', mtu0: 'mtu', payload0: 'payload', frame0: 'frame' },
        },
        // b1
        {
          say: 'Last class you added up a full frame: a fourteen-byte header, up to one thousand five hundred bytes of data, and a four-byte FCS. That\'s one thousand five hundred eighteen, or one thousand five hundred twenty-two with a tag.',
          cues: { last1: 'last', hdr1: 'fourteenbyte', five1: 'five', fcs1: 'fcs', eighteen1: 'eighteen', tag1: 'tag' },
        },
        // b2
        {
          say: 'That one thousand five hundred is the MTU. Here\'s the trap: the MTU is the payload, not the whole frame. If a question says one thousand five hundred eighteen, it\'s asking about the frame.',
          cues: { mtu2: 'mtu', trap2: 'trap', payload2: 'payload', eighteen2: 'eighteen', question2: 'question' },
        },
        // b3
        {
          say: 'Jumbo frames raise the MTU, usually to nine thousand bytes. Drawn to scale, one jumbo frame carries as much as six standard ones, so a big file moves in a sixth as many frames, with less work spent on headers and on each frame.',
          cues: { jumbo3: 'jumbo', nine3: 'nine', six3: 'six', sixth3: 'sixth', headers3: 'headers', scale3: 'scale' },
        },
        // b4
        {
          say: 'Where do they help? Storage traffic, like iSCSI and NFS to a SAN or a NAS from chapter one point two. Virtual machine migrations. And overlays like VXLAN from chapter one point eight, which add headers of their own, so a full-size frame no longer fits in one thousand five hundred.',
          cues: { help4: 'help', storage4: 'storage', virtual4: 'virtual', vxlan4: 'vxlan', own4: 'own', fits4: 'fits', san4: 'san' },
        },
      ],
    },
    {
      id: 'jumbo',
      title: 'Every hop must agree',
      page: 'mtu',
      visual: { kind: 'anim', name: 'mtu-hops' },
      beats: [
        // b0
        {
          say: 'Here\'s the catch with jumbo frames: every hop on the path must agree. A switch drops any frame bigger than its port\'s MTU, and it can\'t split a frame into smaller ones. Layer two has no way to fragment.',
          cues: { catch0: 'catch', hop0: 'hop', drops0: 'drops', split0: 'split', fragment0: 'fragment' },
        },
        // b1 (spoken guess G3, answered in b2)
        {
          say: 'So picture the imaging server and its archive both set to nine thousand, while CoreSW is still at one thousand five hundred. Think about it for a second: a normal ping, and a big file copy. Which one works?',
          cues: { server1: 'server', archive1: 'archive', coresw1: 'coresw', ping1: 'ping', copy1: 'copy', works1: 'works', think1: 'think' },
          predict: { id: 'g3-mtu', q: 'Server and archive at MTU 9000, CoreSW still at 1500. Which works?', options: ['Both work: CoreSW fragments the big frames', 'The ping works; the big copy hangs', 'Neither works'], answer: 1, reveal: 'Small packets fit through a 1500 hop; full-size jumbo frames are dropped there, and a switch can\'t fragment.' },
        },
        // b2
        {
          say: 'The ping works, because it\'s small enough to fit through. The big copy fails, because its full-size frames are dropped at CoreSW. Small things work and big transfers hang. If you reasoned it from size, small fits and big doesn\'t, you\'ve just diagnosed an MTU mismatch.',
          cues: { ping2: 'ping', copy2: 'copy', hang2: 'hang', diagnosed2: 'diagnosed', drop2: 'dropped', small2: 'small#2' },
        },
        // b3
        {
          say: 'If a router sits on the path, it can split an oversized IPv4 packet, but most systems set a flag in the packet that says don\'t fragment, so it\'s dropped there too.',
          cues: { router3: 'router', split3: 'split', oversized3: 'oversized', flag3: 'flag', dropped3: 'dropped', too3: 'too' },
        },
        // b4
        {
          say: 'The test is a ping that\'s too big for any one-thousand-five-hundred hop, and isn\'t allowed to fragment. On Windows that\'s ping minus f, which sets the don\'t fragment flag, and minus l, the length of the data: eight thousand nine hundred seventy-two bytes. Why that number?',
          cues: { test4: 'test', hop4: 'hop', fragment4: 'fragment', flag4: 'flag', l4: 'l', length4: 'length', seventytwo4: 'seventytwo', why4: 'why' },
        },
        // b5
        {
          say: 'Add the eight-byte ICMP header, and the twenty-byte IP header. Eight thousand nine hundred seventy-two, plus eight, plus twenty, makes exactly nine thousand: the jumbo MTU. If any hop is still at one thousand five hundred, this ping fails while a normal one works.',
          cues: { icmp5: 'icmp', ip5: 'ip', plus5: 'plus', tw5: 'twenty', exactly5: 'exactly', mtu5: 'mtu', fails5: 'fails', works5: 'works', hop5: 'hop' },
        },
        // b6
        {
          say: 'So Dana\'s plan for the archive, from Lab thirty-one: list every device on the path, the server\'s network card, every switch port and link in between, and the storage. Set all of them to nine thousand. Test with the big ping. And keep the storage traffic in its own VLAN, so jumbo frames never meet a device that can\'t take them.',
          cues: { plan6: 'plan', list6: 'list', card6: 'card', nine6: 'nine', test6: 'test', vlan6: 'vlan', them6: 'them#2', switch6: 'switch', storage6: 'storage', traf6: 'traffic' },
        },
        // b7
        {
          say: 'One lab detail matters. CoreSW is a thirty-five sixty, and on it only its two gigabit ports can run jumbo frames. So the server and the archive would need gigabit ports; in a real build, often a storage switch of their own. In the lab you\'ll check the MTU, one thousand five hundred today, and write that plan. Job four, done.',
          cues: { detail7: 'detail', sixty7: 'sixty', gigabit7: 'gigabit', jumbo7: 'jumbo', archive7: 'archive', storsw7: 'storage', check7: 'check', plan7: 'plan', done7: 'done' },
          sfx: [['chime', 'done7']],
        },
      ],
    },
    {
      id: 'symptoms',
      title: 'Symptom to setting',
      page: 'compare',
      visual: { kind: 'anim', name: 'll-symptoms' },
      beats: [
        // b0
        {
          say: 'The exam asks this chapter as scenarios: here\'s a symptom, which setting fixes it? Here are today\'s four, plus one from last class.',
          cues: { scenarios0: 'scenarios', symptom0: 'symptom', four0: 'four', class0: 'class' },
        },
        // b1
        {
          say: 'A second link between switches added no bandwidth: spanning tree is blocking it, so bundle the links with LACP. Slow transfers, with CRC errors on one end and late collisions on the other: a duplex mismatch, so set both ends the same.',
          cues: { bandwidth1: 'bandwidth', blocking1: 'blocking', lacp1: 'lacp', transfers1: 'transfers', crc1: 'crc', late1: 'late', mismatch1: 'mismatch', same1: 'same' },
        },
        // b2
        {
          say: 'The whole network floods and freezes right after a cable was added: a loop, with spanning tree off. The fix: spanning tree on, and BPDU guard on the desk ports. Pings work, but large transfers hang: an MTU mismatch, with jumbo frames on some hops only. Unlike the duplex row, where copies crawl and errors climb, here big transfers just stop. And from last class: a native VLAN mismatch message means the trunk\'s two ends disagree on the untagged VLAN.',
          cues: { freezes2: 'freezes', loop2: 'loop', guard2: 'guard', pings2: 'pings', hang2: 'hang', mismatch2: 'mismatch', hops2: 'hops', crawl2: 'crawl', stop2: 'stop', native2: 'native', untagged2: 'untagged' },
        },
      ],
    },
    {
      id: 'final',
      title: 'Dana\'s whiteboard, done',
      short: 'The whiteboard',
      page: 'compare',
      visual: { kind: 'anim', name: 'll-final' },
      beats: [
        // b0
        {
          say: 'Back to Dana\'s whiteboard. Why did an imaging cable block? Spanning tree broke the loop, and LACP put both cables to work as port channel one. The desk ports: PortFast to start at once, and BPDU guard to shut out switches. The old slow PC: a duplex mismatch from that hand-set port, fixed by letting both ends negotiate. And the archive: nine thousand on every hop, tested with the big ping.',
          cues: { back0: 'back', block0: 'block', loop0: 'loop', one0: 'one', portfast0: 'portfast', guard0: 'guard', pc0: 'pc', handset0: 'handset', negotiate0: 'negotiate', hop0: 'hop', ping0: 'ping' },
        },
        // b1
        {
          say: 'Five look-alikes cost the most points. Link aggregation uses every link as one; spanning tree blocks the extra ones. LACP is the open standard, active and passive; PAgP is Cisco\'s, desirable and auto. Classic spanning tree takes thirty to fifty seconds; rapid takes about one. There\'s one root port on every switch except the root, but one designated port on every link. And the MTU, one thousand five hundred, is the payload; the frame is bigger.',
          cues: { lookalikes1: 'lookalikes', aggregation1: 'aggregation', blocks1: 'blocks', lacp1: 'lacp', pagp1: 'pagp', classic1: 'classic', rapid1: 'rapid', root1: 'root', designated1: 'designated', mtu1: 'mtu', payload1: 'payload', bigger1: 'bigger' },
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
        ...CHAPTER_2_2_MAP,
        current: 1,
        doneParts: true,
        doneCues: ['d1', 'd2', 'd3', 'd4', 'd5'],
        brightenCues: { learn0: 0 },
        // 2.1 Part 2's as-built phone positions, under Part 1's compact card
        chapterPill: { text: 'Both classes ✓', cue: 'ch', at: [690, 420], pAt: [270, 596] },
        tags: [{ text: 'quiz → chapter done', cue: 'quiz0', at: [690, 456], pAt: [270, 632] }],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map, complete. Last class: VLANs, trunks and SVIs. Today: why loops are deadly, how spanning tree chooses, link aggregation, speed and duplex, and jumbo frames. That\'s both classes of chapter two point two. The quiz finishes it.',
          cues: { here: 'map', learn0: 'vlans', d1: 'deadly', d2: 'chooses', d3: 'aggregation', d4: 'duplex', d5: 'jumbo', ch: 'classes', quiz0: 'quiz' },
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
        rowCues: ['p', 'l30', 'l31', 'quiz', 'next'],
        previewRows: true,
        sub: { d: 'Before the next chapter · a little over 3 hours, 3 evenings', p: 'About 3 hours · 3 evenings' },
        subCue: 'evenings0',
        // the pages row's text is pagesDesc alone (desktop one line; phones wrap the joined text at 40 characters)
        pagesDesc: [['Evening 1 · p7, 9, 10', 'p'], ['p10 STP tool', 'tool0'], ['Evening 2 · p8, 11', 'eight2'], ['Evening 3 · p12', 'twelve3']],
        labLabel: LAB_LABEL_2_2,
        // b4 «wireless»: the "Next class" row's description types
        lineCues: { l30: { desc: 'd30', opens: 'o30' }, l31: { desc: 'd31', opens: 'o31' }, next: { desc: 'wireless4' } },
        labDesc: { 'ch2-2-two-switches-one-loop': 'Evening 1 · STP + LACP', 'ch2-2-switch-that-routes': 'Evening 2 · edge ports + MTU' },
        rowDesc: {
          // desktop only: a phone lab row keeps its two lines (the save is the phone footNote's first line)
          l30: { d: 'Evening 1 · STP + LACP · saves brightwater-2-2-loop.pkt' },
          quiz: { d: 'Evening 3 · on the chapter\'s last page', p: ['Evening 3 · last page of the chapter', '80% finishes the chapter'] },
          next: { d: 'Wireless Devices and Technologies', p: 'Wireless' },
        },
        // the plan's rowPulse, plus b2 «eight» (eight2), whose table row also pulses the pages row
        rowPulse: { ten0: 'p', agg0: 'p', eight2: 'p', copy1: 'l30', loop1: 'l30', room1: 'l30', mismatch1: 'l30', half2: 'l31', voice2: 'l31', rogue2: 'l31', guard2: 'l31', plan2: 'l31', twelve3: 'p', eighty3: 'quiz', done3: 'quiz', there4: 'next', open4: 'l31' },
        // round 1 (phone #15): on phones Lab 30's save is the Lab 30 row's third line (phoneLabExtra), typed on b1 «loop#2»
        phoneLabExtra: { l30: ['saves brightwater-2-2-loop.pkt', 'loop1'], l31: ['saves brightwater-2-2-core.pkt · Lab 33', 'keep'] },
        footNote: {
          d: 'Keep brightwater-2-2-core.pkt: chapter 2.3\'s Lab 33 opens it',
          // round 2 (phone N7): on phones the keep-file note is the Lab 31 row's third line (phoneLabExtra), so no footNote lines
          p: [],
          cue: 'keep',
          glowCue: 'open4',
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is a little over three hours, so spread it over three evenings. Evening one: read pages seven, nine and ten, on link aggregation and spanning tree, and try the spanning tree tool on page ten.',
          cues: { class0: 'class', homework0: 'homework', evenings0: 'evenings', p: 'seven', tool0: 'tool', ten0: 'ten#2', agg0: 'aggregation' },
        },
        // b1
        {
          say: 'Then Lab thirty, Two Switches, One Loop, about sixty minutes, the same evening. It opens the file Lab twenty-nine saved, and its first step saves a copy as brightwater two two loop, so Lab twenty-nine\'s file stays safe. It\'s today\'s imaging room by hand, plus one native VLAN mismatch from last class, caused on purpose.',
          cues: { l30: 'thirty', d30: 'sixty', o30: 'opens', copy1: 'copy', loop1: 'loop#2', room1: 'room', mismatch1: 'mismatch' },
        },
        // b2
        {
          say: 'Evening two: pages eight and eleven, on speed and duplex and on MTU. Then Lab thirty-one, about sixty minutes, in a new file for headquarters\' new core switch. Its first half is last class\'s SVIs and voice VLAN. Then today\'s: shut out a rogue switch with BPDU guard, read speed and duplex, and write the jumbo plan.',
          cues: { eight2: 'eight', l31: 'thirtyone', d31: 'sixty', o31: 'new', half2: 'half', guard2: 'guard', plan2: 'plan', voice2: 'voice', rogue2: 'rogue' },
        },
        // b3
        {
          say: 'Evening three: page twelve, the chapter\'s quick reference and look-alikes, then the chapter quiz. Score eighty percent, and chapter two point two is done.',
          cues: { twelve3: 'twelve', quiz: 'quiz', eighty3: 'eighty', done3: 'done' },
        },
        // b4
        {
          say: 'Keep the file Lab thirty-one saves: chapter two point three\'s Lab thirty-three opens it. Next class is chapter two point three: wireless, from bands and channels to locking Wi-Fi down. I\'ll see you there.',
          cues: { keep: 'keep', open4: 'opens', next: 'next', wireless4: 'wireless', there4: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_2_2B
