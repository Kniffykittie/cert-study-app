// Practice for chapter 5.4 (Performance Issues). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'What is the difference between bandwidth and throughput?',
    options: { A: 'They are two names for the same thing', B: 'Throughput is always higher than bandwidth', C: 'Bandwidth is capacity; throughput is what gets through', D: 'Bandwidth is measured in milliseconds and throughput in Mbps' },
    answer: 'C',
    explain: {
      A: 'They are related but different.',
      B: 'Throughput can never exceed the capacity.',
      C: 'Correct. Throughput is the real rate, always somewhat below the link\'s bandwidth.',
      D: 'Both are rates in bits per second; latency is measured in ms.',
    },
    page: 'throughput',
  },
  {
    q: 'Which measurement describes how much the delay varies from packet to packet?',
    options: { A: 'Jitter', B: 'Latency', C: 'Bandwidth', D: 'Packet loss' },
    answer: 'A',
    explain: {
      A: 'Correct. Jitter is the variation in latency.',
      B: 'Latency is the delay itself.',
      C: 'Bandwidth is capacity.',
      D: 'Loss is packets that never arrive.',
    },
    page: 'loss-jitter',
  },
  {
    q: 'Which 2.4 GHz channels don\'t overlap each other in most regions?',
    options: { A: '1, 2, and 3', B: '1, 6, and 11', C: '3, 6, and 10', D: '1, 4, and 8' },
    answer: 'B',
    explain: {
      A: 'Channels next to each other overlap heavily.',
      B: 'Correct. 1, 6, and 11 are far enough apart not to overlap.',
      C: 'Channels 3 and 6 are only three apart, so they overlap.',
      D: 'Channels only 3–4 apart (1–4, 4–8) still overlap.',
    },
    page: 'wifi-interference',
  },
  {
    q: 'A link sits at 100% use every evening while backups run, and its output drops climb. What is this?',
    options: { A: 'Jitter only', B: 'A roaming problem', C: 'Insufficient wireless coverage', D: 'Congestion' },
    answer: 'D',
    explain: {
      A: 'Jitter may result, but the root problem is more traffic than the link can send.',
      B: 'Roaming is about Wi-Fi clients moving between APs.',
      C: 'Coverage is about Wi-Fi signal across an area.',
      D: 'Correct. More traffic than the link can send fills its queue and causes drops.',
    },
    page: 'congestion',
  },
  {
    q: 'A Wi-Fi phone stays connected to a distant AP at a low data rate, even though another AP is right overhead. What is this called?',
    options: { A: 'A sticky client', B: 'Adjacent-channel interference', C: 'A bottleneck', D: 'Packet loss' },
    answer: 'A',
    explain: {
      A: 'Correct. The client clings to the old AP instead of roaming.',
      B: 'That\'s overlapping channels corrupting each other.',
      C: 'A bottleneck is the slowest part of a path.',
      D: 'Loss may follow, but the behaviour described is a sticky client.',
    },
    page: 'wifi-roaming',
  },
]

export const CHECKS = {
  'perf-intro': [
    {
      q: 'Which application suffers most from high jitter?',
      options: { A: 'An overnight backup', B: 'A large file download', C: 'A voice call', D: 'An email being sent' },
      answer: 'C',
      explain: {
        A: 'Backups care about throughput, not timing.',
        B: 'Downloads care about throughput.',
        C: 'Correct. Real-time voice needs packets at an even pace.',
        D: 'Email tolerates delay and variation easily.',
      },
    },
    {
      q: 'Why compare a latency reading with the baseline?',
      options: { A: 'Baselines double the measured speed', B: 'A number is only high compared with normal', C: 'Baselines replace the need to measure latency at all', D: 'Latency can\'t be measured without one' },
      answer: 'B',
      explain: {
        A: 'Baselines don\'t change readings.',
        B: 'Correct. 40 ms is normal to another country and bad inside a building.',
        C: 'You still need the current measurement.',
        D: 'Ping measures latency without a baseline; the baseline gives it meaning.',
      },
    },
  ],
  throughput: [
    {
      q: 'Wired PCs get 480 Mbps on a 500 Mbps plan, but Wi-Fi laptops get 140 Mbps. Where is the limit?',
      options: { A: 'The internet line', B: 'The ISP\'s DNS servers', C: 'The laptops\' Wi-Fi connection', D: 'The core switch\'s routing table' },
      answer: 'C',
      explain: {
        A: 'Wired PCs prove the line delivers.',
        B: 'DNS doesn\'t limit throughput.',
        C: 'Correct. Shared, half-duplex Wi-Fi is the slower part of their path.',
        D: 'Routing works for both.',
      },
    },
    {
      q: 'Why can a single TCP transfer over a long distance be slow even on a fast link?',
      options: { A: 'Long links always drop packets', B: 'TCP only works on LANs', C: 'Distance lowers the link\'s bandwidth along the whole route', D: 'Only so much data can be in flight per round trip' },
      answer: 'D',
      explain: {
        A: 'Distance doesn\'t have to cause loss.',
        B: 'TCP works across the internet.',
        C: 'The link rate doesn\'t change with distance.',
        D: 'Correct. Window ÷ round-trip time caps one connection\'s throughput.',
      },
    },
  ],
  congestion: [
    {
      q: 'A file copy crosses a 1 Gbps LAN, a 100 Mbps link, and another 1 Gbps LAN. What is the most it can reach?',
      options: { A: 'About 100 Mbps', B: 'About 1 Gbps', C: 'About 2.1 Gbps', D: 'About 700 Mbps' },
      answer: 'A',
      explain: {
        A: 'Correct. The 100 Mbps link is the bottleneck for the whole path.',
        B: 'The middle link can\'t carry 1 Gbps.',
        C: 'Link speeds don\'t add up along a path.',
        D: 'There is no averaging; the slowest part decides.',
      },
    },
    {
      q: 'An access switch has 48 × 1 Gbps ports and 2 × 10 Gbps uplinks. What is this design called?',
      options: { A: 'A broadcast storm', B: 'Oversubscription', C: 'Jitter buffering', D: 'Port mirroring' },
      answer: 'B',
      explain: {
        A: 'A storm is a layer 2 loop problem.',
        B: 'Correct. More port capacity than uplink capacity, which is normal unless everyone sends at once.',
        C: 'Jitter buffers are in phones.',
        D: 'Mirroring copies traffic for analysis.',
      },
    },
  ],
  latency: [
    {
      q: 'Ping to a server is 2 ms most of the day but rises to 200 ms during busy periods. What is the most likely cause?',
      options: { A: 'Queuing on a congested link', B: 'The distance to the server', C: 'A satellite link', D: 'A wrong subnet mask on the server' },
      answer: 'A',
      explain: {
        A: 'Correct. Latency that rises with load is waiting in queues.',
        B: 'Distance doesn\'t change during the day.',
        C: 'A satellite link would be slow all the time.',
        D: 'A wrong mask breaks reachability, not timing.',
      },
    },
    {
      q: 'Roughly how long does light take to travel 1,000 km through fiber?',
      options: { A: 'About 0.05 ms', B: 'About 5 ms', C: 'About 50 ms', D: 'About 500 ms' },
      answer: 'B',
      explain: {
        A: 'Too fast: light in fiber covers about 200,000 km per second.',
        B: 'Correct. About 5 ms per 1,000 km.',
        C: 'Ten times too slow.',
        D: 'That\'s closer to a GEO satellite round trip.',
      },
    },
  ],
  'loss-jitter': [
    {
      q: 'Why does packet loss slow down a TCP file transfer instead of corrupting the file?',
      options: { A: 'TCP ignores lost packets', B: 'Lost packets are rebuilt by the switches along the path', C: 'TCP resends lost data and slows its rate', D: 'File transfers use UDP' },
      answer: 'C',
      explain: {
        A: 'TCP detects and recovers lost data.',
        B: 'Switches don\'t rebuild packets.',
        C: 'Correct. Resending and backing off keeps data complete but reduces speed.',
        D: 'File transfers usually use TCP.',
      },
    },
    {
      q: 'Which change best protects voice calls from queuing behind a large backup?',
      options: { A: 'A longer DHCP lease', B: 'A larger MTU on every port in the building', C: 'Turning off the voice VLAN', D: 'QoS with a priority queue for marked voice' },
      answer: 'D',
      explain: {
        A: 'Leases don\'t affect queuing.',
        B: 'A bigger MTU makes large frames bigger, not voice faster.',
        C: 'The voice VLAN helps identify voice traffic.',
        D: 'Correct. QoS lets voice skip the queue while the backup waits.',
      },
    },
  ],
  'wifi-interference': [
    {
      q: 'What is the difference between co-channel and adjacent-channel interference?',
      options: { A: 'Co-channel interference only ever affects the 5 GHz band', B: 'Same channel takes turns; overlapping channels corrupt', C: 'Adjacent-channel interference only affects wired networks', D: 'There is no difference' },
      answer: 'B',
      explain: {
        A: 'Both happen in any band.',
        B: 'Correct. APs on the same channel share airtime; overlapping channels garble each other\'s frames.',
        C: 'Both are wireless problems.',
        D: 'They behave quite differently.',
      },
    },
    {
      q: 'Wi-Fi slows only at lunchtime near the break room, and only on 2.4 GHz. What is a likely cause?',
      options: { A: 'A duplex mismatch on the AP\'s switch port', B: 'An exhausted DHCP pool for the break room', C: 'A microwave oven interfering with 2.4 GHz', D: 'A routing loop' },
      answer: 'C',
      explain: {
        A: 'Duplex mismatches affect wired links.',
        B: 'Exhaustion stops new clients joining; it doesn\'t slow existing ones at lunch.',
        C: 'Correct. Microwave ovens emit noise in the 2.4 GHz band.',
        D: 'A loop would affect everything, not just 2.4 GHz at lunch.',
      },
    },
  ],
  'wifi-signal': [
    {
      q: 'A client shows −65 dBm signal with a noise floor of −95 dBm. What is its SNR?',
      options: { A: '30 dB', B: '160 dB', C: '−30 dB', D: '65 dB' },
      answer: 'A',
      explain: {
        A: 'Correct. −65 − (−95) = 30 dB above the noise.',
        B: 'You subtract the noise from the signal, not add them.',
        C: 'SNR is how far the signal is above the noise, so it\'s positive here.',
        D: '65 is the signal level alone, without the noise.',
      },
    },
    {
      q: 'Which of these weakens a Wi-Fi signal the most as it passes through?',
      options: { A: 'An open doorway between two rooms', B: 'A wooden bookshelf full of paper files', C: 'A large glass window facing the car park outside', D: 'A concrete wall with metal and water pipes' },
      answer: 'D',
      explain: {
        A: 'An open doorway barely affects the signal.',
        B: 'Wood absorbs a little.',
        C: 'Ordinary glass absorbs relatively little (coated glass more).',
        D: 'Correct. Concrete, metal, and water absorb and reflect heavily.',
      },
    },
  ],
  'wifi-coverage': [
    {
      q: 'Why can turning one AP\'s power to maximum fail to fix a weak area?',
      options: { A: 'APs can\'t change power', B: 'Clients hear the AP, but their replies can\'t reach it', C: 'Higher transmit power changes the AP\'s SSID and channel', D: 'Power only affects 5 GHz' },
      answer: 'B',
      explain: {
        A: 'Most APs can adjust their transmit power.',
        B: 'Correct. Wi-Fi is two-way; small devices transmit far more weakly than APs.',
        C: 'Power doesn\'t change the SSID.',
        D: 'Power applies to every band.',
      },
    },
  ],
  'wifi-disassoc': [
    {
      q: 'Only one model of tablet keeps dropping off Wi-Fi; other devices in the same rooms are fine. What should be checked first?',
      options: { A: 'The internet line\'s speed and the ISP\'s online status page', B: 'The core routing table', C: 'That device\'s driver, power saving, and reason codes', D: 'The PoE budget of the switch' },
      answer: 'C',
      explain: {
        A: 'Other devices work, so the line is fine.',
        B: 'Routing isn\'t device-specific.',
        C: 'Correct. A device-specific pattern points to that device\'s behaviour; reason codes confirm it.',
        D: 'The tablets aren\'t powered by the switch.',
      },
    },
  ],
  'wifi-roaming': [
    {
      q: 'Phones get a new IP address and drop calls when walking between two APs. What is the likely misconfiguration?',
      options: { A: 'The APs put clients in different subnets', B: 'The APs both have 802.11r fast roaming enabled', C: 'The phones use QoS', D: 'The APs are on channels 1 and 11' },
      answer: 'A',
      explain: {
        A: 'Correct. Moving to a different VLAN or subnet forces a new address mid-call.',
        B: '802.11r makes roaming faster, not worse.',
        C: 'QoS helps calls.',
        D: 'Different non-overlapping channels are correct for neighbouring APs.',
      },
    },
    {
      q: 'Which standard speeds up roaming by setting up security keys before the client moves?',
      options: { A: '802.11k', B: '802.11r', C: '802.1Q', D: '802.3af' },
      answer: 'B',
      explain: {
        A: '802.11k gives clients a list of neighbour APs.',
        B: 'Correct. 802.11r (fast transition) prepares keys so the move takes tens of milliseconds.',
        C: '802.1Q is VLAN tagging.',
        D: '802.3af is PoE.',
      },
    },
  ],
  compare: [
    {
      type: 'matching',
      q: 'Match each symptom to the most likely cause.',
      terms: ['Robotic voice; delay varies widely', 'Never faster than one 100 Mbps link', 'Laptop stays on a far AP at a low rate', 'Two nearby APs both on channel 6'],
      defs: ['Jitter', 'Bottleneck', 'Sticky client', 'Co-channel interference'],
      why: 'Varying delay is jitter; one slow link caps the path; clinging to a far AP is a sticky client; the same channel nearby is co-channel interference.',
    },
  ],
}

export const QUIZ = [
  {
    q: 'A 1 Gbps file server serves branch users over a 50 Mbps WAN link. Users complain copies are slow. Upgrading the server to 10 Gbps would…',
    options: { A: 'Make every copy to the branch about ten times faster', B: 'Change nothing: the WAN link is the bottleneck', C: 'Double the copy speed', D: 'Remove the need for QoS' },
    answer: 'B',
    explain: {
      A: 'The 50 Mbps link still limits every copy.',
      B: 'Correct. The slowest part of the path decides; the WAN link must change.',
      C: 'The server isn\'t the limit.',
      D: 'QoS needs depend on the traffic mix, not the server.',
    },
    page: 'congestion',
  },
  {
    q: 'Which TWO are good responses to congestion every night when backups run?',
    type: 'multi',
    options: { A: 'Schedule the backups when the link is idle, or spread them out', B: 'Turn off the backups permanently', C: 'Use QoS so interactive traffic isn\'t starved', D: 'Shorten the DHCP lease time' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. Moving traffic that can wait removes the peak.',
      B: 'Backups are needed (chapter 3.3).',
      C: 'Correct. QoS protects important traffic while the backup uses what\'s left.',
      D: 'Leases don\'t affect link congestion.',
    },
    page: 'congestion',
  },
  {
    q: 'Many devices compete for the same Wi-Fi channel, so each waits its turn to transmit. Which term describes this?',
    options: { A: 'Attenuation', B: 'A routing loop', C: 'Contention', D: 'A duplicate IP' },
    answer: 'C',
    explain: {
      A: 'Attenuation is signal loss over distance.',
      B: 'Loops are about forwarding paths.',
      C: 'Correct. Contention is competition for a shared medium.',
      D: 'Duplicate IPs are an addressing fault.',
    },
    page: 'congestion',
  },
  {
    q: 'A speed test shows 140 Mbps on a 500 Mbps internet plan. What should the technician do FIRST?',
    options: { A: 'Order a faster internet plan', B: 'Replace every switch in the building with faster ones', C: 'Disable QoS on the edge router', D: 'Test from a wired PC near the edge to compare' },
    answer: 'D',
    explain: {
      A: 'The line may already deliver; measure before buying.',
      B: 'Nothing points to the switches yet.',
      C: 'Nothing points to QoS yet; measure before changing settings.',
      D: 'Correct. Measuring at several points shows which part of the path limits throughput.',
    },
    page: 'throughput',
  },
  {
    q: 'A branch reached by a geostationary satellite link shows a ping of about 600 ms all day. What is the cause?',
    options: { A: 'Propagation delay from the satellite distance', B: 'Congestion only at busy times', C: 'A duplex mismatch on the branch\'s access switch', D: 'Co-channel interference' },
    answer: 'A',
    explain: {
      A: 'Correct. The signal travels tens of thousands of km to orbit and back; that delay is constant.',
      B: 'Congestion would vary during the day.',
      C: 'A duplex mismatch causes errors, not a steady 600 ms.',
      D: 'That\'s a Wi-Fi issue.',
    },
    page: 'latency',
  },
  {
    q: 'Remote staff on a full-tunnel VPN find a cloud app slow, while users at HQ don\'t. tracert shows their traffic going through HQ first. What would reduce the latency?',
    options: { A: 'A larger DHCP scope at HQ', B: 'A split tunnel so cloud traffic goes direct', C: 'Turning on BPDU guard on every access port at HQ', D: 'A longer lease on the VPN pool' },
    answer: 'B',
    explain: {
      A: 'Addressing isn\'t the cause.',
      B: 'Correct. Sending cloud traffic direct removes the detour through HQ.',
      C: 'BPDU guard protects switch ports.',
      D: 'Lease length doesn\'t change the path.',
    },
    page: 'latency',
  },
  {
    q: 'Which part of latency grows when a link is busy?',
    options: { A: 'Propagation delay', B: 'Serialization delay', C: 'Queuing delay', D: 'The speed of light' },
    answer: 'C',
    explain: {
      A: 'Propagation depends on distance.',
      B: 'Serialization depends on the link speed and frame size.',
      C: 'Correct. Packets wait longer in queues when more traffic is waiting.',
      D: 'That doesn\'t change.',
    },
    page: 'latency',
  },
  {
    q: 'ping -n 100 to a branch shows 4% loss. Which TWO are likely causes?',
    type: 'multi',
    options: { A: 'A congested link dropping frames', B: 'A correct DNS record', C: 'CRC errors on a damaged cable', D: 'A long DHCP lease' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. Full queues drop frames.',
      B: 'DNS doesn\'t drop pings.',
      C: 'Correct. Damaged frames are discarded.',
      D: 'Leases don\'t drop packets.',
    },
    page: 'loss-jitter',
  },
  {
    q: 'Voice calls sound robotic during busy periods. Ping times to the phone system vary from 15 to 120 ms. What is the best fix?',
    options: { A: 'QoS with a priority queue for voice', B: 'A bigger DHCP scope for all the phones', C: 'Turning off the voice VLAN', D: 'Moving the phones to 2.4 GHz' },
    answer: 'A',
    explain: {
      A: 'Correct. The jitter comes from queuing; priority queuing keeps voice moving.',
      B: 'Addressing isn\'t the cause.',
      C: 'The voice VLAN helps identify and prioritise voice.',
      D: 'That doesn\'t address queuing.',
    },
    page: 'loss-jitter',
  },
  {
    q: 'Which DSCP marking is normally used for voice traffic?',
    options: { A: 'CS0 (0)', B: 'AF11 (10)', C: 'CS1 (8)', D: 'EF (46)' },
    answer: 'D',
    explain: {
      A: 'CS0 is best effort.',
      B: 'AF11 is for lower-priority data classes.',
      C: 'CS1 is often used for "scavenger" background traffic.',
      D: 'Correct. Expedited Forwarding (46) is the standard voice marking.',
    },
    page: 'loss-jitter',
  },
  {
    q: 'Three APs in one area use 2.4 GHz channels 1, 3, and 6. What is the problem?',
    options: { A: 'Co-channel interference between all three of the APs', B: 'Adjacent-channel interference from channel 3', C: 'Insufficient coverage', D: 'A sticky client' },
    answer: 'B',
    explain: {
      A: 'They aren\'t on the same channel.',
      B: 'Correct. Channel 3 overlaps both of its neighbours, 1 and 6.',
      C: 'Three APs in one area isn\'t a coverage gap.',
      D: 'Sticky clients are about roaming.',
    },
    page: 'wifi-interference',
  },
  {
    q: 'APs on DFS channels in 5 GHz suddenly change channel, and clients briefly drop. What caused it?',
    options: { A: 'A duplex mismatch', B: 'An expired DHCP lease on the AP', C: 'A detected radar signal', D: 'BPDU guard on the AP\'s port' },
    answer: 'C',
    explain: {
      A: 'Duplex is a wired setting.',
      B: 'Leases don\'t make APs change channel.',
      C: 'Correct. DFS requires APs to leave a channel where radar is detected.',
      D: 'BPDU guard is a switch feature.',
    },
    page: 'wifi-interference',
  },
  {
    q: 'A voice-grade Wi-Fi design should aim for about what signal strength?',
    options: { A: '−90 dBm', B: '−80 dBm', C: '−67 dBm or stronger', D: '+20 dBm or stronger' },
    answer: 'C',
    explain: {
      A: 'That\'s close to the noise floor.',
      B: 'That\'s barely connected.',
      C: 'Correct. About −67 dBm with 25 dB SNR is the usual voice target.',
      D: 'Received signals are far weaker than that.',
    },
    page: 'wifi-signal',
  },
  {
    q: 'A client\'s signal is −68 dBm, but the noise floor near a factory machine is −75 dBm. What is the problem?',
    options: { A: 'An SNR of only about 7 dB', B: 'The signal is far too strong', C: 'An exhausted DHCP pool', D: 'A routing loop' },
    answer: 'A',
    explain: {
      A: 'Correct. The signal is fine on its own, but barely above the noise.',
      B: '−68 dBm is a normal strength.',
      C: 'The client is connected.',
      D: 'Wireless noise has nothing to do with routing.',
    },
    page: 'wifi-signal',
  },
  {
    q: 'A heat map of a new kennel wing shows large red areas below −80 dBm. What is the best fix?',
    options: { A: 'Change every SSID', B: 'Turn off WPA2', C: 'Raise the corridor AP to its maximum transmit power so it reaches', D: 'Add APs in the wing at moderate power' },
    answer: 'D',
    explain: {
      A: 'SSIDs don\'t change coverage.',
      B: 'Security has nothing to do with signal.',
      C: 'Clients still couldn\'t reach the AP, and the cell would get too large.',
      D: 'Correct. More, well-placed APs fix insufficient coverage.',
    },
    page: 'wifi-coverage',
  },
  {
    q: 'Why do good Wi-Fi designs plan about 15–20% overlap between neighbouring cells?',
    options: { A: 'So clients can roam before losing the old AP', B: 'To create co-channel interference on purpose', C: 'Because APs need overlap to get power', D: 'So every AP uses the same channel' },
    answer: 'A',
    explain: {
      A: 'Correct. Overlap gives a moving client a usable new AP before the old one fades.',
      B: 'Neighbouring cells should use different channels.',
      C: 'Power has nothing to do with overlap.',
      D: 'Neighbours should differ.',
    },
    page: 'wifi-coverage',
  },
  {
    q: 'All the tablets drop at the same time each morning after sitting idle. The log reason code means "inactivity". What is the likely fix?',
    options: { A: 'Raise the idle timeout or change power saving', B: 'Replace the access points on that floor with new ones', C: 'Add a default route', D: 'Change the channel plan' },
    answer: 'A',
    explain: {
      A: 'Correct. The timeout disassociates idle devices; raising it, or keeping Wi-Fi awake, stops the drops.',
      B: 'The APs are doing what they\'re configured to do.',
      C: 'Routing isn\'t involved.',
      D: 'The reason code points to inactivity, not interference.',
    },
    page: 'wifi-disassoc',
  },
  {
    q: 'Many clients across one floor are repeatedly disconnected, and the controller logs a flood of deauthentication frames. What protects against this?',
    options: { A: 'A larger DHCP pool for the whole floor', B: 'Protected management frames (802.11w)', C: 'Longer cables', D: 'Turning off the 5 GHz radios' },
    answer: 'B',
    explain: {
      A: 'Addressing doesn\'t stop forged frames.',
      B: 'Correct. PMF protects management frames so forged deauths are ignored.',
      C: 'Cables are irrelevant.',
      D: 'That doesn\'t stop the attack and removes capacity.',
    },
    page: 'wifi-disassoc',
  },
  {
    q: 'A new AP was added with the same SSID but WPA2-Personal, while the others use 802.1X under a controller. What do users notice?',
    options: { A: 'Faster roaming for everyone in that area of the building', B: 'No change', C: 'Failed or slow logins when roaming to it', D: 'Their IP addresses never change' },
    answer: 'C',
    explain: {
      A: 'Mismatched security makes roaming worse.',
      B: 'The mismatch breaks seamless roaming.',
      C: 'Correct. Every AP sharing an SSID must use the same security settings.',
      D: 'This is about authentication, not addressing.',
    },
    page: 'wifi-roaming',
  },
  {
    q: 'Which pair best reduces sticky clients?',
    options: { A: 'Maximum AP power and a much longer DHCP lease', B: 'Moderate AP power and a minimum RSSI', C: 'One AP for the whole floor', D: 'Turning off 802.11k and 802.11v' },
    answer: 'B',
    explain: {
      A: 'Loud APs make clients cling to distant APs.',
      B: 'Correct. Smaller cells plus a minimum RSSI nudge weak clients to a better AP.',
      C: 'One big cell makes contention worse.',
      D: '802.11k/v help clients find better APs.',
    },
    page: 'wifi-roaming',
  },
  {
    type: 'matching',
    q: 'Match each measurement to what it describes.',
    terms: ['Bandwidth', 'Throughput', 'Latency', 'Packet loss'],
    defs: ['The capacity of a link', 'The data rate actually achieved', 'How long a packet takes to arrive', 'The share of packets that never arrive'],
    why: 'Capacity, achieved rate, delay, and missing packets: four different measures of "slow".',
    page: 'perf-intro',
  },
  {
    type: 'ordering',
    q: 'Put these steps for "the Wi-Fi is slow in room 214" in a sensible order.',
    items: ['Ask when and where it happens, and on which devices', 'Measure in room 214: client RSSI, SNR, data rate, and channel use', 'Form a theory from the readings (for example, a neighbouring AP on the same channel)', 'Change the channel, power, or AP placement', 'Re-test from room 214 and record the result'],
    why: 'Identify the problem, measure, form a theory, fix, then verify and document (chapter 5.1).',
    page: 'compare',
  },
]
