// Practice for chapter 2.2 (Switching Technologies and Features). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'What does an 802.1Q tag on a trunk tell the receiving switch?',
    options: { A: 'Which VLAN the frame belongs to', B: 'Which port the sender is plugged into', C: 'How many hops the frame has taken', D: 'Whether the frame was encrypted' },
    answer: 'A',
    explain: {
      A: 'Correct. The tag\'s 12-bit VLAN ID keeps the frame in its VLAN across the trunk.',
      B: 'Switches learn ports from source MACs, not tags.',
      C: 'Ethernet frames have no hop count; that\'s part of why loops are dangerous.',
      D: '802.1Q doesn\'t encrypt anything.',
    },
    page: 'trunking',
  },
  {
    q: 'Why do switches run spanning tree?',
    options: { A: 'To route between VLANs', B: 'To encrypt traffic between switches', C: 'To prevent loops on redundant links', D: 'To pick the fastest link speed' },
    answer: 'C',
    explain: {
      A: 'Routing between VLANs needs a router or SVIs.',
      B: 'Spanning tree has nothing to do with encryption.',
      C: 'Correct. It blocks redundant ports so frames can\'t circle forever.',
      D: 'Speed is set by autonegotiation.',
    },
    page: 'spanning-tree',
  },
  {
    q: 'An IP phone and the PC plugged into it share one switch port but need different VLANs. What is configured on the port?',
    options: { A: 'A native VLAN', B: 'A voice VLAN', C: 'A port channel', D: 'Jumbo frames' },
    answer: 'B',
    explain: {
      A: 'The native VLAN is the untagged VLAN on a trunk.',
      B: 'Correct. The phone tags its traffic with the voice VLAN; the PC stays in the access VLAN.',
      C: 'A port channel bundles several links.',
      D: 'Jumbo frames change the maximum frame size.',
    },
    page: 'voice-vlan',
  },
  {
    q: 'What is the standard Ethernet MTU?',
    options: { A: '1,518 bytes', B: '9,000 bytes', C: '576 bytes', D: '1,500 bytes' },
    answer: 'D',
    explain: {
      A: '1,518 is the whole frame, including the Ethernet header and FCS.',
      B: '9,000 is a typical jumbo frame MTU.',
      C: '576 is the old minimum IPv4 packet every host must accept.',
      D: 'Correct. The payload can be up to 1,500 bytes.',
    },
    page: 'mtu',
  },
  {
    q: 'A switch port is set to 100 Mbps full duplex by hand; the PC is on auto. Transfers are slow and errors climb. What is the likely cause?',
    options: { A: 'A native VLAN mismatch', B: 'A spanning tree loop', C: 'A duplex mismatch', D: 'A missing SVI' },
    answer: 'C',
    explain: {
      A: 'A native VLAN mismatch affects trunks, not a single PC port\'s speed.',
      B: 'A loop would flood the whole network, not slow one link.',
      C: 'Correct. The PC hears no negotiation and falls back to half duplex.',
      D: 'An SVI provides a VLAN interface; it doesn\'t affect link errors.',
    },
    page: 'speed-duplex',
  },
]

export const CHECKS = {
  'switching-basics': [
    {
      q: 'A switch receives a frame for a MAC address it hasn\'t learned yet. What does it do?',
      options: { A: 'Drops it and waits for an ARP reply', B: 'Floods it out the VLAN\'s other ports', C: 'Sends it only to the default gateway', D: 'Returns it to the port it came from' },
      answer: 'B',
      explain: {
        A: 'Switches don\'t drop unknown unicast frames; they flood them.',
        B: 'Correct. Every other port in the same VLAN gets a copy until the MAC is learned.',
        C: 'Switches forward by MAC; the default gateway is a host setting for other subnets.',
        D: 'A frame is never sent back out the port it arrived on.',
      },
    },
    {
      q: 'Calls break up whenever staff download large files. Which change is the best fix?',
      options: { A: 'Jumbo frames for the phones', B: 'Phones in the native VLAN', C: 'A faster spanning tree mode', D: 'A voice VLAN with QoS' },
      answer: 'D',
      explain: {
        A: 'Bigger frames don\'t give voice any priority, and phones send small packets anyway.',
        B: 'The native VLAN is a trunk setting; it gives phones no priority.',
        C: 'Spanning tree speed affects failover, not congestion during downloads.',
        D: 'Correct. A voice VLAN lets phone traffic be identified and given priority.',
      },
    },
  ],
  vlans: [
    {
      q: 'Where does a Cisco switch store its VLAN database by default?',
      options: { A: 'In the startup configuration', B: 'In vlan.dat in flash memory', C: 'In the MAC address table', D: 'On the router at the default gateway' },
      answer: 'B',
      explain: {
        A: 'Normal-range VLANs are kept separately from the configuration files.',
        B: 'Correct. That\'s why VLANs survive a reload even if the configuration wasn\'t saved.',
        C: 'The MAC table maps addresses to ports and is rebuilt constantly.',
        D: 'Each switch keeps its own VLAN database.',
      },
    },
    {
      q: 'An administrator deletes VLAN 30 from a switch. What happens to the ports that were assigned to it?',
      options: { A: 'They move to VLAN 1 automatically', B: 'They are converted into trunk ports', C: 'They go inactive until it\'s recreated', D: 'They keep forwarding in VLAN 30' },
      answer: 'C',
      explain: {
        A: 'They keep their VLAN 30 assignment; they aren\'t moved.',
        B: 'Port modes don\'t change when a VLAN is deleted.',
        C: 'Correct. A port in a VLAN that doesn\'t exist can\'t forward; recreating the VLAN restores it.',
        D: 'The VLAN no longer exists in the database, so the ports can\'t forward.',
      },
    },
  ],
  trunking: [
    {
      q: 'How large is an 802.1Q tag?',
      options: { A: '4 bytes', B: '12 bits', C: '2 bytes', D: '8 bytes' },
      answer: 'A',
      explain: {
        A: 'Correct. TPID (16 bits) + priority (3) + DEI (1) + VLAN ID (12) = 32 bits.',
        B: '12 bits is just the VLAN ID field.',
        C: 'The TPID alone is 2 bytes.',
        D: 'The tag is 4 bytes; two stacked tags would be 8.',
      },
    },
    {
      q: 'Why restrict a trunk with switchport trunk allowed vlan 10,20,30?',
      options: { A: 'It turns the trunk into an access port', B: 'It changes the trunk\'s native VLAN', C: 'It encrypts the listed VLANs only', D: 'It keeps other VLANs off the link' },
      answer: 'D',
      explain: {
        A: 'It stays a trunk; only the carried VLANs change.',
        B: 'The native VLAN is set with a separate command.',
        C: 'Trunks don\'t encrypt.',
        D: 'Correct. Fewer broadcasts on the link and fewer paths for an attacker.',
      },
    },
  ],
  'native-vlan': [
    {
      q: 'What crosses a trunk without a tag?',
      options: { A: 'Every VLAN except VLAN 1', B: 'Frames in the native VLAN', C: 'Only the voice VLAN', D: 'Nothing; every frame is tagged' },
      answer: 'B',
      explain: {
        A: 'It\'s the reverse: only the native VLAN (VLAN 1 by default) is untagged.',
        B: 'Correct. Untagged frames on a trunk belong to the native VLAN.',
        C: 'The voice VLAN is tagged, and it\'s an access-port feature.',
        D: 'The native VLAN is the untagged exception, unless native tagging is enabled.',
      },
    },
    {
      q: 'Which change best protects against double-tagging VLAN hopping?',
      options: { A: 'Move native to an unused VLAN', B: 'Turn on jumbo frames on trunks', C: 'Use VLAN 1 for all user ports', D: 'Make every switch port a trunk' },
      answer: 'A',
      explain: {
        A: 'Correct. If no access port is in the native VLAN, an attacker can\'t start there.',
        B: 'Frame size doesn\'t affect tagging attacks.',
        C: 'Users in VLAN 1 (the default native VLAN) make the attack easier.',
        D: 'More trunks means more risk, not less.',
      },
    },
  ],
  'voice-vlan': [
    {
      q: 'On a port with access VLAN 10 and voice VLAN 50, how does traffic from the PC behind the phone travel?',
      options: { A: 'Tagged with VLAN 50', B: 'Tagged with VLAN 10', C: 'Untagged, in VLAN 10', D: 'Untagged, in VLAN 50' },
      answer: 'C',
      explain: {
        A: 'VLAN 50 tags are the phone\'s voice traffic.',
        B: 'The PC doesn\'t tag; access-VLAN traffic is untagged.',
        C: 'Correct. The PC sends ordinary frames, which land in the access VLAN.',
        D: 'Untagged frames on this port belong to the access VLAN, 10.',
      },
    },
    {
      q: 'How does the IP phone learn which voice VLAN to use?',
      options: { A: 'The PC plugged into the phone', B: 'CDP or LLDP-MED from the switch', C: 'A spanning tree BPDU it receives', D: 'The trunk\'s native VLAN setting' },
      answer: 'B',
      explain: {
        A: 'The PC knows nothing about VLANs; its frames are untagged. (Some vendors\' phones can learn a VLAN from a DHCP option, but the switch-based method is CDP or LLDP-MED, sent before the phone asks DHCP for an address.)',
        B: 'Correct. The switch announces it with CDP (Cisco) or LLDP-MED (standard).',
        C: 'BPDUs carry spanning tree information only.',
        D: 'The native VLAN is a trunk setting.',
      },
    },
  ],
  svi: [
    {
      q: 'A layer 2 switch has an SVI at 172.16.40.234 but can\'t be managed from another subnet. What is it most likely missing?',
      options: { A: 'ip default-gateway', B: 'ip routing turned on', C: 'A port channel uplink', D: 'A voice VLAN on Fa0/1' },
      answer: 'A',
      explain: {
        A: 'Correct. Without a default gateway, the switch can\'t send replies to other subnets.',
        B: 'ip routing turns a layer 3 switch into a router; a layer 2 switch only needs a gateway.',
        C: 'Aggregation adds bandwidth; it doesn\'t fix reachability.',
        D: 'Voice VLANs are for phones.',
      },
    },
    {
      q: 'An SVI for VLAN 20 isn\'t shut down and VLAN 20 exists, but the SVI\'s line protocol is down. What is the likely reason?',
      options: { A: 'ip routing is turned on', B: 'The native VLAN is 999', C: 'The switch is the root bridge', D: 'No port in VLAN 20 is up' },
      answer: 'D',
      explain: {
        A: 'Routing being on doesn\'t take SVIs down.',
        B: 'The native VLAN doesn\'t affect another VLAN\'s SVI.',
        C: 'Being root doesn\'t affect SVIs.',
        D: 'Correct. An SVI needs at least one up port (access or trunk) in its VLAN.',
      },
    },
  ],
  'link-aggregation': [
    {
      q: 'Which LACP mode combination will NOT form a bundle?',
      options: { A: 'Active on both ends', B: 'Active on one end, passive on the other', C: 'Passive on both ends', D: 'Passive on one end, active on the other' },
      answer: 'C',
      explain: {
        A: 'Both sides start negotiation, so the bundle forms.',
        B: 'The active side starts and the passive side answers, so it forms.',
        C: 'Correct. Passive only answers; with nobody starting, no bundle forms.',
        D: 'One side is active, so it starts negotiation and the bundle forms, just like B.',
      },
    },
    {
      q: 'A 2 × 1 Gbps port channel carries one large backup transfer. About how fast can that single transfer go?',
      options: { A: '1 Gbps', B: '2 Gbps', C: '500 Mbps', D: '4 Gbps' },
      answer: 'A',
      explain: {
        A: 'Correct. Traffic is shared per conversation, so one transfer uses one member.',
        B: '2 Gbps is the total across many conversations.',
        C: 'Bundling doesn\'t halve a member\'s speed.',
        D: 'The bundle\'s total is 2 Gbps.',
      },
    },
  ],
  'speed-duplex': [
    {
      q: 'Which pair of symptoms points to a duplex mismatch?',
      options: { A: 'Late collisions on one end, CRC on the other', B: 'Native VLAN mismatch logs on both switches', C: 'One port blocking on the second switch', D: 'Small pings fail while big file copies work fine' },
      answer: 'A',
      explain: {
        A: 'Correct. The half-duplex end sees late collisions; the full-duplex end sees damaged frames.',
        B: 'That\'s a trunk configuration problem.',
        C: 'A blocked port is normal spanning tree behavior.',
        D: 'That\'s backwards; MTU problems break large transfers, not small pings.',
      },
    },
    {
      q: 'What is the rule for setting speed and duplex by hand?',
      options: { A: 'Set only the switch side, never the PC', B: 'Only set the PC side by hand', C: 'Set both ends the same, or neither', D: 'Always set half duplex for safety' },
      answer: 'C',
      explain: {
        A: 'Setting one side makes the other guess, which causes mismatches.',
        B: 'Same problem from the other direction.',
        C: 'Correct. Matching hand settings or autonegotiation on both ends avoids mismatches.',
        D: 'Half duplex throws away half the capacity and invites collisions.',
      },
    },
  ],
  'spanning-tree': [
    {
      q: 'Why does a layer 2 loop cause a broadcast storm instead of fading out?',
      options: { A: 'Switches add more broadcasts each second', B: 'Ethernet frames have no TTL', C: 'Routers forward the broadcasts back', D: 'BPDUs are flooded continuously' },
      answer: 'B',
      explain: {
        A: 'Switches don\'t create broadcasts; they copy the ones that arrive.',
        B: 'Correct. Nothing counts down, so copies circle forever and every new broadcast adds more.',
        C: 'Routers don\'t forward broadcasts.',
        D: 'BPDUs are small, regular messages; the storm is user traffic multiplying.',
      },
    },
    {
      q: 'What happens to a port that spanning tree blocks?',
      options: { A: 'It is physically shut down by the switch', B: 'It is removed from all of its VLANs', C: 'It is converted into a trunk port', D: 'It stays up but forwards no user frames' },
      answer: 'D',
      explain: {
        A: 'The link stays up; only forwarding stops.',
        B: 'VLAN membership doesn\'t change.',
        C: 'Port modes aren\'t changed by spanning tree.',
        D: 'Correct. It still listens for BPDUs and can unblock if an active link fails.',
      },
    },
  ],
  'stp-election': [
    {
      q: 'All switches use the default priority. Which becomes the root bridge?',
      options: { A: 'The one with the lowest MAC address', B: 'The one with the most active ports', C: 'The one with the fastest uplinks', D: 'The one that was powered on first' },
      answer: 'A',
      explain: {
        A: 'Correct. With equal priorities, the lower MAC breaks the tie.',
        B: 'Port count isn\'t part of the bridge ID.',
        C: 'Link speed affects path cost, not the root election.',
        D: 'Boot order doesn\'t decide the election.',
      },
    },
    {
      type: 'ordering',
      q: 'Put spanning tree\'s decisions in order.',
      items: ['Elect the root bridge (lowest bridge ID)', 'Each non-root switch picks its root port (lowest cost to the root)', 'Each link picks a designated port', 'Block every remaining port'],
      why: 'The root comes first because every other decision is measured toward it; then root ports, then designated ports, and whatever is left blocks.',
    },
  ],
  mtu: [
    {
      q: 'Servers use MTU 9000, but one switch on the path is still at 1500. What do users notice?',
      options: { A: 'Nothing; the switch fragments frames', B: 'Small pings work, large transfers fail', C: 'All traffic fails, including small pings', D: 'A native VLAN mismatch message' },
      answer: 'B',
      explain: {
        A: 'Switches can\'t fragment; they drop oversized frames.',
        B: 'Correct. Small packets fit, so the fault looks intermittent and confusing.',
        C: 'Small packets still fit under 1,500 bytes.',
        D: 'MTU problems don\'t produce VLAN messages.',
      },
    },
    {
      q: 'Which traffic most often uses jumbo frames?',
      options: { A: 'Guest Wi-Fi web browsing', B: 'Voice calls from IP phones', C: 'Storage traffic to a SAN', D: 'DHCP address requests' },
      answer: 'C',
      explain: {
        A: 'Guest traffic crosses the internet at 1,500 bytes.',
        B: 'Voice packets are small; size isn\'t the issue.',
        C: 'Correct. Large storage transfers benefit from fewer, bigger frames.',
        D: 'DHCP messages are tiny.',
      },
    },
  ],
  compare: [
    {
      type: 'matching',
      q: 'Match each symptom to its likely cause.',
      terms: ['"Native VLAN mismatch" log message', 'Slow transfers with CRC errors', 'Second inter-switch link adds no bandwidth', 'Pings work, large copies hang'],
      defs: ['Trunk ends disagree on the untagged VLAN', 'Duplex mismatch', 'Spanning tree blocking the extra link', 'MTU mismatch on one hop'],
      why: 'Each symptom points to one setting: native VLAN, duplex, spanning tree vs aggregation, and MTU.',
    },
    {
      q: 'What is the difference between an SVI and a router subinterface?',
      options: { A: 'An SVI needs a trunk; a subinterface an access port', B: 'An SVI is IPv6-only, and a subinterface IPv4-only', C: 'SVI lives on a switch; subinterface on a router port', D: 'They are just two names for the very same feature' },
      answer: 'C',
      explain: {
        A: 'Subinterfaces need a trunk; an SVI just needs an up port in its VLAN.',
        B: 'Both carry IPv4 and IPv6.',
        C: 'Correct. interface vlan 10 on a switch vs G0/0.10 on a router: both can be a VLAN\'s gateway.',
        D: 'They solve the same problem in different devices, so they aren\'t the same feature.',
      },
    },
  ],
}

export const QUIZ = [
  {
    q: 'Which VLAN can\'t be deleted from a Cisco switch?',
    options: { A: 'VLAN 999', B: 'VLAN 10', C: 'VLAN 1', D: 'VLAN 4094' },
    answer: 'C',
    explain: {
      A: '999 is an ordinary normal-range VLAN.',
      B: '10 is an ordinary VLAN you create.',
      C: 'Correct. VLAN 1 is the default VLAN and always exists.',
      D: '4094 is an extended-range VLAN you can create and delete.',
    },
    page: 'vlans',
  },
  {
    q: 'What does an access port send to the PC plugged into it?',
    options: { A: 'Frames tagged with the PC\'s VLAN', B: 'Ordinary untagged frames', C: 'Frames for every VLAN', D: 'Only BPDUs' },
    answer: 'B',
    explain: {
      A: 'Tags stay on trunks; the PC never sees them.',
      B: 'Correct. The device doesn\'t need to know VLANs exist.',
      C: 'An access port carries one VLAN.',
      D: 'BPDUs are spanning tree messages, not user traffic.',
    },
    page: 'vlans',
  },
  {
    q: 'Which field of the 802.1Q tag holds the VLAN number?',
    options: { A: 'TPID', B: 'PCP', C: 'DEI', D: 'VID' },
    answer: 'D',
    explain: {
      A: 'TPID (0x8100) says a tag follows.',
      B: 'PCP carries the priority (class of service).',
      C: 'DEI marks frames that may be dropped first.',
      D: 'Correct. The 12-bit VLAN identifier.',
    },
    page: 'trunking',
  },
  {
    q: 'Why is Cisco DTP usually turned off?',
    options: { A: 'It slows every trunk to 100 Mbps', B: 'It blocks the native VLAN on trunks', C: 'It turns spanning tree off on the port', D: 'A rogue device could form a trunk' },
    answer: 'D',
    explain: {
      A: 'DTP doesn\'t change link speed.',
      B: 'DTP doesn\'t block VLANs.',
      C: 'DTP and spanning tree are separate.',
      D: 'Correct. A trunk would give that device access to every VLAN.',
    },
    page: 'trunking',
  },
  {
    q: 'One switch\'s trunk uses native VLAN 1 and the other\'s uses native VLAN 999. What happens to untagged frames?',
    options: { A: 'They are dropped on both switches', B: 'They cross into a different VLAN', C: 'They get tagged with VLAN 999', D: 'They are converted to jumbo frames' },
    answer: 'B',
    explain: {
      A: 'They\'re delivered, just into the wrong VLAN.',
      B: 'Correct. Untagged VLAN 1 traffic from one side lands in VLAN 999 on the other, joining two VLANs.',
      C: 'Native VLAN frames cross untagged.',
      D: 'Frame size doesn\'t change.',
    },
    page: 'native-vlan',
  },
  {
    q: 'Phones on a floor work, but the PCs plugged into the phones get no network. What should you check first?',
    options: { A: 'The access (data) VLAN on the ports', B: 'The voice VLAN on the phones\' ports', C: 'The spanning tree root bridge', D: 'The MTU on the uplink trunk' },
    answer: 'A',
    explain: {
      A: 'Correct. The phones prove the voice VLAN works; PC traffic uses the access VLAN.',
      B: 'The phones work, so the voice VLAN is fine.',
      C: 'A root problem would affect phones too.',
      D: 'An MTU problem wouldn\'t stop PCs getting an address.',
    },
    page: 'voice-vlan',
  },
  {
    q: 'What priority value does an IP phone usually put in its voice frames\' 802.1Q tag?',
    options: { A: '0', B: '7', C: '1', D: '5' },
    answer: 'D',
    explain: {
      A: '0 is best effort, the default for ordinary data.',
      B: '7 is reserved for network control traffic.',
      C: '1 is background, lower than best effort.',
      D: 'Correct. Class of service 5 is the usual voice marking.',
    },
    page: 'voice-vlan',
  },
  {
    q: 'Which configuration makes a layer 3 switch route between VLAN 10 and VLAN 20?',
    options: { A: 'Two subinterfaces with dot1Q', B: 'An SVI per VLAN, plus ip routing', C: 'A port channel with LACP active', D: 'A voice VLAN plus PortFast on ports' },
    answer: 'B',
    explain: {
      A: 'Subinterfaces are router-on-a-stick, on a router.',
      B: 'Correct. Each SVI is its VLAN\'s gateway; ip routing turns routing on.',
      C: 'Aggregation bundles links.',
      D: 'Those are access-port features.',
    },
    page: 'svi',
  },
  {
    q: 'Why is routing between VLANs with SVIs usually faster than router on a stick?',
    options: { A: 'No trip up a trunk to a router and back', B: 'SVIs send jumbo frames by default', C: 'SVIs turn off spanning tree on the switch', D: 'SVIs compress traffic between VLANs' },
    answer: 'A',
    explain: {
      A: 'Correct. Routing happens inside the switch\'s hardware instead of over one trunk link twice.',
      B: 'SVIs use the normal MTU unless changed.',
      C: 'Spanning tree still runs.',
      D: 'There\'s no compression.',
    },
    page: 'svi',
  },
  {
    type: 'multi',
    q: 'Which TWO are true of link aggregation?',
    options: { A: 'Spanning tree sees the bundle as one link', B: 'Each frame is split across all members', C: 'Members must have matching settings', D: 'It needs PAgP on non-Cisco switches' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. So no member is blocked.',
      B: 'Each conversation uses one member; frames aren\'t split.',
      C: 'Correct. Mismatched speed, duplex, or VLAN settings suspend a member.',
      D: 'PAgP is Cisco-only; non-Cisco switches use LACP.',
    },
    page: 'link-aggregation',
  },
  {
    q: 'Which standard defines LACP?',
    options: { A: '802.1Q', B: '802.1w', C: '802.3ad', D: '802.1D' },
    answer: 'C',
    explain: {
      A: '802.1Q is VLAN tagging.',
      B: '802.1w is Rapid Spanning Tree.',
      C: 'Correct. LACP began as 802.3ad and now lives in 802.1AX.',
      D: '802.1D is the original spanning tree.',
    },
    page: 'link-aggregation',
  },
  {
    q: 'A switch port is hard-set to 100 Mbps full duplex and the PC is left on auto. Which duplex does the PC fall back to?',
    options: { A: 'Full', B: 'Half', C: 'Whatever the switch used last time', D: 'It refuses to link' },
    answer: 'B',
    explain: {
      A: 'With no negotiation from the switch, the PC can\'t learn it should use full.',
      B: 'Correct. The standard tells it to assume half, causing a mismatch.',
      C: 'There\'s no memory of earlier links.',
      D: 'The link comes up; that\'s why the problem is easy to miss.',
    },
    page: 'speed-duplex',
  },
  {
    q: 'What is required for 1000BASE-T (gigabit over copper) links?',
    options: { A: 'Half duplex on both ends', B: 'Jumbo frames on both ends', C: 'A voice VLAN on the port', D: 'Autonegotiation enabled' },
    answer: 'D',
    explain: {
      A: 'Gigabit copper runs full duplex in practice.',
      B: 'Jumbo frames are optional.',
      C: 'Voice VLANs are unrelated to link speed.',
      D: 'Correct. 1000BASE-T requires autonegotiation, even if the speed is fixed.',
    },
    page: 'speed-duplex',
  },
  {
    q: 'On a switch with spanning tree turned off, someone connects two wall ports with one patch cable and the whole floor\'s network freezes. What happened?',
    options: { A: 'A duplex mismatch on that port', B: 'A loop and a broadcast storm', C: 'A native VLAN mismatch on trunks', D: 'A missing default gateway setting' },
    answer: 'B',
    explain: {
      A: 'A mismatch slows one link; it doesn\'t freeze a floor.',
      B: 'Correct. Without spanning tree blocking the loop (STP turned off or BPDUs filtered), frames circle and multiply. With spanning tree running (and no BPDU filtering), BPDU guard on the desk ports would have shut one of them at once.',
      C: 'That joins two VLANs; it doesn\'t freeze everything.',
      D: 'That stops off-subnet traffic for one device.',
    },
    page: 'spanning-tree',
  },
  {
    q: 'What is the default (short-method) spanning tree path cost of a 100 Mbps link?',
    options: { A: '4', B: '100', C: '2', D: '19' },
    answer: 'D',
    explain: {
      A: '4 is 1 Gbps.',
      B: '100 is 10 Mbps.',
      C: '2 is 10 Gbps.',
      D: 'Correct. 100 Mbps links cost 19.',
    },
    page: 'stp-election',
  },
  {
    q: 'How do you make sure the core switch becomes the root bridge?',
    options: { A: 'Create the most VLANs on it', B: 'Give it the highest MAC address', C: 'Turn on PortFast on its ports', D: 'Give it the lowest priority' },
    answer: 'D',
    explain: {
      A: 'The number of VLANs doesn\'t affect the bridge ID.',
      B: 'A higher MAC makes it less likely to win.',
      C: 'PortFast is for edge ports, not the root.',
      D: 'Correct. Lower bridge ID wins, and priority (for example 4096) is compared first.',
    },
    page: 'stp-election',
  },
  {
    q: 'What is the main advantage of RSTP over the original 802.1D spanning tree?',
    options: { A: 'It never blocks any ports at all', B: 'It routes between VLANs', C: 'It converges in about a second', D: 'It doesn\'t use BPDUs' },
    answer: 'C',
    explain: {
      A: 'RSTP still blocks redundant ports.',
      B: 'Spanning tree doesn\'t route.',
      C: 'Correct. 802.1D can take 30–50 seconds.',
      D: 'RSTP still exchanges BPDUs.',
    },
    page: 'stp-election',
  },
  {
    q: 'A visitor plugs a small switch into a desk port configured with PortFast and BPDU guard. What happens?',
    options: { A: 'The visitor\'s switch becomes root', B: 'The port moves to the native VLAN', C: 'The port is err-disabled', D: 'Nothing changes' },
    answer: 'C',
    explain: {
      A: 'BPDU guard stops it before it can affect the tree.',
      B: 'VLAN assignment doesn\'t change.',
      C: 'Correct. A BPDU arriving on that port shuts it down.',
      D: 'BPDU guard exists precisely to react to this.',
    },
    page: 'stp-election',
  },
  {
    q: 'How big is a full-size standard Ethernet frame carrying an 802.1Q tag?',
    options: { A: '1,500 bytes', B: '1,522 bytes', C: '1,518 bytes', D: '9,000 bytes' },
    answer: 'B',
    explain: {
      A: '1,500 is the MTU, the payload only.',
      B: 'Correct. 1,518 plus the 4-byte tag.',
      C: '1,518 is the untagged frame.',
      D: '9,000 is a jumbo MTU.',
    },
    page: 'mtu',
  },
  {
    q: 'Which test confirms jumbo frames work end to end between two Windows servers?',
    options: { A: 'A large don\'t-fragment ping', B: 'show vlan brief on each switch', C: 'A normal ping between them', D: 'show etherchannel summary output' },
    answer: 'A',
    explain: {
      A: 'Correct. ping -f -l 8972 fails if any hop can\'t carry 9,000-byte packets.',
      B: 'That lists VLANs, not MTU.',
      C: 'A normal ping is small and would pass even with a 1500 hop.',
      D: 'That shows port channels.',
    },
    page: 'mtu',
  },
  {
    type: 'matching',
    q: 'Match each feature to its description.',
    terms: ['Native VLAN', 'Voice VLAN', 'SVI', 'Port channel'],
    defs: ['Untagged VLAN on a trunk', 'Tagged phone VLAN on an access port', 'Virtual layer 3 interface for a VLAN', 'Several links bundled as one'],
    why: 'Native VLAN = untagged on trunks; voice VLAN = phone traffic on access ports; SVI = interface vlan N; port channel = link aggregation.',
    page: 'compare',
  },
  {
    q: 'Which is NOT a symptom of a layer 2 loop?',
    options: { A: 'MAC addresses flapping between ports', B: 'Links saturated with broadcasts', C: 'Duplicate frames arriving', D: 'A native VLAN mismatch log message' },
    answer: 'D',
    explain: {
      A: 'Flapping is a loop symptom.',
      B: 'Broadcast storms are the main loop symptom.',
      C: 'Duplicate frames are a loop symptom.',
      D: 'Correct. That message comes from CDP comparing trunk settings.',
    },
    page: 'spanning-tree',
  },
]
