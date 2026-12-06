// Practice for chapter 5.2 (Cabling and Physical Interface Issues). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'Which interface counter counts frames that arrived damaged, failing their error check?',
    options: { A: 'Giants', B: 'Output drops', C: 'CRC', D: 'Runts' },
    answer: 'C',
    explain: {
      A: 'Giants are frames that are too long.',
      B: 'Output drops are good frames discarded because a queue was full.',
      C: 'Correct. A CRC error means the frame check sequence didn\'t match: the frame was damaged.',
      D: 'Runts are frames that are too short.',
    },
    page: 'counters',
  },
  {
    q: 'A port shows "administratively down". What does that mean?',
    options: { A: 'Someone configured shutdown on the port', B: 'The switch shut it itself after a violation', C: 'No signal is arriving from the cable', D: 'It was removed from a link bundle' },
    answer: 'A',
    explain: {
      A: 'Correct. Administratively down means the port was turned off with a shutdown command.',
      B: 'That\'s err-disabled.',
      C: 'That\'s down/down or notconnect.',
      D: 'That\'s suspended.',
    },
    page: 'port-status',
  },
  {
    q: 'Which problem comes from outside the cable, such as a nearby motor or power cable?',
    options: { A: 'Crosstalk', B: 'Attenuation', C: 'A split pair', D: 'Interference' },
    answer: 'D',
    explain: {
      A: 'Crosstalk is leakage between pairs inside the cable or bundle.',
      B: 'Attenuation is loss over distance.',
      C: 'A split pair is a wiring fault in the termination.',
      D: 'Correct. EMI and RFI come from outside sources such as motors, lights, and power cables.',
    },
    page: 'signal-degradation',
  },
  {
    q: 'How much power can an 802.3at (PoE+) switch port supply?',
    options: { A: '15.4 W', B: '30 W', C: '60 W', D: '90 W' },
    answer: 'B',
    explain: {
      A: '15.4 W is 802.3af.',
      B: 'Correct. PoE+ supplies up to 30 W at the port (25.5 W at the device).',
      C: '60 W is 802.3bt Type 3.',
      D: '90 W is 802.3bt Type 4.',
    },
    page: 'poe',
  },
  {
    q: 'A new duplex fiber link shows no link at either end, and both optics are the right type. What is a likely cause?',
    options: { A: 'The two ports are in different VLANs', B: 'The fiber category is too low for 1 Gbps', C: 'The TX and RX strands are transposed', D: 'The port is suspended' },
    answer: 'C',
    explain: {
      A: 'VLANs don\'t stop a physical link coming up.',
      B: 'Categories rate twisted-pair copper, not fiber.',
      C: 'Correct. If each transmitter faces the other\'s transmitter, neither end receives light.',
      D: 'Suspended applies to link-bundle members, and the link would be up.',
    },
    page: 'tx-rx',
  },
]

export const CHECKS = {
  'layer1-first': [
    {
      q: 'show interfaces status lists a port as "notconnect". What does the switch know?',
      options: { A: 'Someone typed shutdown on the port', B: 'No signal is arriving on the port', C: 'The port is in the wrong VLAN', D: 'The port is over its PoE budget' },
      answer: 'B',
      explain: {
        A: 'A shutdown port shows "disabled".',
        B: 'Correct. Notconnect means no electrical or optical signal: the cable, jack, or far end.',
        C: 'A wrong VLAN doesn\'t stop the link coming up.',
        D: 'PoE status is shown by show power inline.',
      },
    },
  ],
  'incorrect-cable': [
    {
      q: 'A 10 Gbps copper link on an old cable run comes up at 1 Gbps. What is the most likely cause?',
      options: { A: 'TX and RX are transposed', B: 'A PoE budget problem', C: 'The cable category is too low for 10 Gbps', D: 'The port is administratively down on one end' },
      answer: 'C',
      explain: {
        A: 'Transposed pairs give no link at all.',
        B: 'PoE doesn\'t set the link speed.',
        C: 'Correct. A cable rated below the speed usually negotiates a lower speed or takes errors.',
        D: 'An administratively down port has no link.',
      },
    },
    {
      q: 'In this objective, what does "STP vs UTP" refer to?',
      options: { A: 'Two Spanning Tree Protocol versions', B: 'Single-mode vs multimode fiber', C: 'Two PoE standards', D: 'Shielded vs unshielded twisted pair' },
      answer: 'D',
      explain: {
        A: 'Here STP means shielded twisted pair, not Spanning Tree Protocol.',
        B: 'Fiber types are a separate bullet.',
        C: 'PoE standards are af, at, and bt.',
        D: 'Correct. STP is shielded twisted pair; UTP is unshielded.',
      },
    },
  ],
  'signal-degradation': [
    {
      q: 'Errors on one cable rise only when a nearby elevator runs. What is the best fix?',
      options: { A: 'Reroute it away from the motor, or use shielding or fiber', B: 'Change the port\'s VLAN', C: 'Raise the switch\'s PoE budget', D: 'Replace it with a longer cable that follows the same route' },
      answer: 'A',
      explain: {
        A: 'Correct. The pattern points to EMI; distance, shielding, or fiber fixes it.',
        B: 'VLANs don\'t affect electrical noise.',
        C: 'PoE has nothing to do with the errors.',
        D: 'A longer run adds attenuation without moving it away from the noise.',
      },
    },
    {
      q: 'Which problem is a signal growing weaker over distance?',
      options: { A: 'Crosstalk', B: 'Interference', C: 'Attenuation', D: 'A runt' },
      answer: 'C',
      explain: {
        A: 'Crosstalk is leakage between pairs.',
        B: 'Interference is outside noise.',
        C: 'Correct. Attenuation is loss along the path, which is why media have distance limits.',
        D: 'A runt is a frame that\'s too short.',
      },
    },
  ],
  termination: [
    {
      q: 'Why does a split pair pass a simple continuity test?',
      options: { A: 'Every pin still connects to the same pin at the other end', B: 'Continuity testers only check the cable\'s shield and drain wire', C: 'Split pairs only affect fiber', D: 'The tester checks crosstalk first' },
      answer: 'A',
      explain: {
        A: 'Correct. The pin-to-pin map is right; only the pairing is wrong, which shows up as crosstalk.',
        B: 'Continuity testers check each wire, not just the shield.',
        C: 'Split pairs are a copper fault.',
        D: 'A simple tester doesn\'t measure crosstalk at all.',
      },
    },
    {
      q: 'One end of a cable is terminated T568A and the other T568B. What has been made?',
      options: { A: 'A rollover cable', B: 'A crossover cable', C: 'A shielded patch cable', D: 'A split pair' },
      answer: 'B',
      explain: {
        A: 'A rollover reverses all eight pins; it\'s a console cable.',
        B: 'Correct. A at one end and B at the other swaps the transmit and receive pairs.',
        C: 'Shielding depends on the cable, not the pin order.',
        D: 'A split pair wires the right pins with the wrong pairs at both ends.',
      },
    },
  ],
  'tx-rx': [
    {
      q: 'How should a technician fix transposed strands on a duplex fiber link?',
      options: { A: 'Swap the strands at both ends', B: 'Swap the strands at one end only', C: 'Replace both transceivers', D: 'Look into the fiber to see which strand is lit' },
      answer: 'B',
      explain: {
        A: 'Swapping both ends puts them back the way they were.',
        B: 'Correct. Reversing the pair at one end lines each TX up with the far RX.',
        C: 'The optics are fine; the strands are crossed wrongly.',
        D: 'Never look into a fiber: the light can damage your eyes.',
      },
    },
  ],
  counters: [
    {
      q: 'A port shows 41,000 CRC errors, but a second reading 10 minutes later shows the same number. What does that tell you?',
      options: { A: 'The cable must be replaced right away', B: 'There is a duplex mismatch', C: 'The errors aren\'t happening now', D: 'The port has been suspended' },
      answer: 'C',
      explain: {
        A: 'The errors are old; nothing points to a current cable fault.',
        B: 'A duplex mismatch keeps errors rising.',
        C: 'Correct. Counters are cumulative; only a rising counter shows a current problem.',
        D: 'Error counts don\'t suspend a port.',
      },
    },
    {
      q: 'Giants start rising on a switch port after a server team enables jumbo frames. What is the cause?',
      options: { A: 'Crosstalk on the cable', B: 'An MTU mismatch', C: 'A duplex mismatch', D: 'TX and RX transposed' },
      answer: 'B',
      explain: {
        A: 'Crosstalk causes CRC errors, not oversized frames.',
        B: 'Correct. The server sends frames larger than the port allows.',
        C: 'A duplex mismatch shows CRC errors and runts.',
        D: 'Transposed strands give no link.',
      },
    },
  ],
  'port-status': [
    {
      q: 'A port is err-disabled after a port security violation. What should be done first?',
      options: { A: 'Type no shutdown immediately', B: 'Turn off port security on the whole switch', C: 'Replace the switch', D: 'Find and remove the cause of the violation' },
      answer: 'D',
      explain: {
        A: 'Without removing the cause, the port will shut again.',
        B: 'That removes a protection instead of fixing the problem.',
        C: 'The switch is working as designed.',
        D: 'Correct. Remove the extra device or fix the cause, then reset the port.',
      },
    },
    {
      q: 'show etherchannel summary marks one member port with (s). What does that mean?',
      options: { A: 'It is the bundle\'s standby spanning tree root port', B: 'It has no cable connected', C: 'It\'s suspended: it doesn\'t match the bundle', D: 'It is shut down by an administrator' },
      answer: 'C',
      explain: {
        A: 'Root ports belong to spanning tree, not link bundles.',
        B: 'An unplugged member shows down, not suspended.',
        C: 'Correct. Suspended members are up but kept out of the bundle because their settings or negotiation don\'t match.',
        D: 'A shutdown port shows administratively down.',
      },
    },
  ],
  poe: [
    {
      q: 'Two cameras on a switch work, but a third won\'t power on. The switch\'s log says power was denied. What is the most likely cause?',
      options: { A: 'The power budget is exceeded', B: 'The camera needs a crossover cable', C: 'The port is in the wrong VLAN', D: 'A duplex mismatch' },
      answer: 'A',
      explain: {
        A: 'Correct. The switch has run out of total PoE power for another device.',
        B: 'Cable type doesn\'t stop PoE power.',
        C: 'A VLAN doesn\'t control power.',
        D: 'Duplex has nothing to do with power.',
      },
    },
    {
      q: 'A PoE+ access point starts with one radio switched off when connected to an older switch. What is the likely cause?',
      options: { A: 'Attenuation along a long cable run', B: 'TX and RX transposed', C: 'A giant frame', D: 'The switch supports only 802.3af' },
      answer: 'D',
      explain: {
        A: 'Attenuation causes errors, not partial power.',
        B: 'Transposed pairs give no link.',
        C: 'Giants are a frame-size problem.',
        D: 'Correct. An incorrect PoE standard: 15.4 W isn\'t enough for the full PoE+ device.',
      },
    },
  ],
  transceivers: [
    {
      q: 'An optic transmits −2 dBm and its receiver needs at least −14 dBm. What is the loss budget?',
      options: { A: '16 dB', B: '12 dB', C: '7 dB', D: '−16 dB' },
      answer: 'B',
      explain: {
        A: '16 would come from adding the two values instead of subtracting.',
        B: 'Correct. −2 − (−14) = 12 dB of allowed loss.',
        C: '7 dB is the margin in the chapter\'s example after a 5 dB path.',
        D: 'A loss budget is a positive amount of allowed loss.',
      },
    },
    {
      q: 'A link uses a 10GBASE-SR optic at one end and a 10GBASE-LR optic at the other. What happens?',
      options: { A: 'It falls back and links at 1 Gbps', B: 'It works but with giants', C: 'It works normally', D: 'No link: a transceiver mismatch' },
      answer: 'D',
      explain: {
        A: 'The optics don\'t fall back to another speed.',
        B: 'Giants are a frame-size problem, not an optics one.',
        C: 'SR and LR use different wavelengths and fiber types.',
        D: 'Correct. Both ends must use matching optics.',
      },
    },
  ],
  walkthrough: [
    {
      q: 'In the conference room camera case, why was the cable not replaced?',
      options: { A: 'Cables can\'t be replaced during working hours', B: 'show power inline showed power was denied', C: 'The camera had its own power adapter', D: 'The cable passed a crosstalk test' },
      answer: 'B',
      explain: {
        A: 'There\'s no such rule.',
        B: 'Correct. The test pointed at an incorrect PoE standard, not the cable.',
        C: 'The camera depended entirely on PoE.',
        D: 'No cable test was needed once the power denial was found.',
      },
    },
  ],
  compare: [
    {
      type: 'matching',
      q: 'Match each counter to what it means.',
      terms: ['CRC', 'Runt', 'Giant', 'Output drop'],
      defs: ['A frame that arrived damaged', 'A frame shorter than 64 bytes', 'A frame longer than the allowed maximum', 'A good frame discarded because a queue was full'],
      why: 'CRC = damaged, runt = too short, giant = too long, drop = queue full.',
    },
    {
      type: 'multi',
      q: 'Which TWO are symptoms of a duplex mismatch?',
      options: { A: 'Late collisions on the half-duplex side', B: 'Giants on both sides', C: 'CRC errors and runts on the full-duplex side', D: 'The port is suspended' },
      answers: ['A', 'C'],
      explain: {
        A: 'Correct. The half-duplex side sees the other side\'s transmissions as late collisions.',
        B: 'Giants point to an MTU mismatch.',
        C: 'Correct. The full-duplex side receives broken frames as CRC errors and runts.',
        D: 'Suspension applies to link-bundle members.',
      },
    },
  ],
}

export const QUIZ = [
  {
    q: 'A multimode optic is connected to a yellow-jacketed fiber patch cord and the link won\'t come up. What is the most likely cause?',
    options: { A: 'Attenuation over a long run', B: 'The port is administratively down on the switch', C: 'A single-mode cable with a multimode optic', D: 'A PoE budget problem' },
    answer: 'C',
    explain: {
      A: 'A patch cord is short; the problem is the fiber type.',
      B: 'The scenario points to the cable, and nothing mentions shutdown.',
      C: 'Correct. Yellow usually means single-mode; a multimode optic can launch only a little of its light into the small core.',
      D: 'Fiber optics aren\'t PoE devices.',
    },
    page: 'incorrect-cable',
  },
  {
    q: 'A factory installs cabling next to large motors. Which cable choice best reduces errors from electrical noise?',
    options: { A: 'Grounded shielded twisted pair, or fiber', B: 'Unshielded Cat 5 cable with tighter twists', C: 'A longer patch cord', D: 'A crossover cable' },
    answer: 'A',
    explain: {
      A: 'Correct. A grounded shield blocks EMI, and fiber isn\'t affected by it at all.',
      B: 'UTP relies only on its twists and is more exposed to strong noise.',
      C: 'Length adds attenuation and doesn\'t block noise.',
      D: 'Crossover changes pin order, not noise immunity.',
    },
    page: 'incorrect-cable',
  },
  {
    q: 'Two old switches without auto-MDIX are joined with a straight-through cable. What happens?',
    options: { A: 'They link, but only at half their normal speed', B: 'The ports become suspended', C: 'Giants appear on both ports', D: 'No link, because transmit meets transmit' },
    answer: 'D',
    explain: {
      A: 'The cable doesn\'t reduce the speed; there\'s no link at all.',
      B: 'Suspension is for link-bundle members.',
      C: 'Nothing is received, so no frames are counted.',
      D: 'Correct. Like devices need a crossover cable when auto-MDIX isn\'t available.',
    },
    page: 'incorrect-cable',
  },
  {
    q: 'A certifier reports near-end crosstalk failures on a new run. What is the most likely cause?',
    options: { A: 'Too much untwisting at the jack or plug', B: 'An MTU mismatch between the two switches', C: 'The run is fiber', D: 'An exceeded PoE budget' },
    answer: 'A',
    explain: {
      A: 'Correct. Pairs untwisted too far at the termination leak into each other.',
      B: 'MTU is a frame-size setting, not a cable property.',
      C: 'Fiber has no crosstalk between copper pairs.',
      D: 'PoE budget doesn\'t cause crosstalk.',
    },
    page: 'signal-degradation',
  },
  {
    q: 'Which TWO actions reduce interference on a copper run?',
    type: 'multi',
    options: { A: 'Cross power cables at right angles', B: 'Make the run longer', C: 'Keep the cable away from motors and power runs', D: 'Untwist the pairs further' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. Crossing at 90° limits how much noise is induced.',
      B: 'A longer run only adds attenuation.',
      C: 'Correct. Distance from the noise source is the simplest fix.',
      D: 'Untwisting makes the cable more vulnerable, not less.',
    },
    page: 'signal-degradation',
  },
  {
    q: 'A fiber link\'s receive power has drifted from −7 dBm to −13 dBm over a month. What should be checked first?',
    options: { A: 'The PoE budget', B: 'The port\'s VLAN', C: 'Whether the two strands are now transposed', D: 'Dirty or damaged connectors and bends' },
    answer: 'D',
    explain: {
      A: 'PoE doesn\'t affect optical power.',
      B: 'A VLAN doesn\'t change light levels.',
      C: 'Transposed strands would give no light, not a slow drift.',
      D: 'Correct. A gradual drop usually means dirt, damage, or a disturbed cable.',
    },
    page: 'transceivers',
  },
  {
    q: 'A cable works at 100 Mbps but fails at 1 Gbps. A tester shows a fault on the brown pair. Why does the speed matter?',
    options: { A: '1 Gbps uses all four pairs; 100 Mbps uses two', B: 'Only 1 Gbps Ethernet uses frame error checking', C: 'The brown pair carries PoE only', D: '100 Mbps runs over fiber instead' },
    answer: 'A',
    explain: {
      A: 'Correct. 10/100 uses pins 1, 2, 3, and 6; 1 Gbps needs all four pairs.',
      B: 'Every Ethernet speed checks frames with a CRC.',
      C: 'PoE can use different pairs, but that doesn\'t explain the speed failure.',
      D: '100BASE-TX runs over copper.',
    },
    page: 'termination',
  },
  {
    q: 'Pins 1–8 are wired in the colour order white/orange, orange, white/green, green, white/blue, blue, white/brown, brown at both ends. Which fault is this?',
    options: { A: 'A crossover', B: 'TX/RX transposed', C: 'A split pair', D: 'A rollover' },
    answer: 'C',
    explain: {
      A: 'A crossover swaps pairs between ends on purpose.',
      B: 'Transposed TX/RX gives no link; a split pair usually links.',
      C: 'Correct. The pins match end to end, but pairs are split, causing crosstalk.',
      D: 'A rollover reverses all pins for a console connection.',
    },
    page: 'termination',
  },
  {
    q: 'Both ends of a new fiber link show down/down. A light meter shows light on the strand each switch transmits on, and none on the strand it receives on. What is the fix?',
    options: { A: 'Reverse the duplex pair at one end', B: 'Replace both optics with long-range ones', C: 'Raise the PoE budget', D: 'Set the speed manually on both ends' },
    answer: 'A',
    explain: {
      A: 'Correct. The strands are transposed; reversing them at one end lines up TX and RX.',
      B: 'The optics are fine; the light just goes to the wrong place.',
      C: 'PoE isn\'t involved.',
      D: 'Speed settings don\'t fix crossed strands.',
    },
    page: 'tx-rx',
  },
  {
    q: 'A port\'s output drops are rising quickly, and all its error counters are flat. What is the most likely cause?',
    options: { A: 'A damaged cable', B: 'More traffic than the port can send', C: 'A duplex mismatch', D: 'An unsupported transceiver in the port' },
    answer: 'B',
    explain: {
      A: 'A damaged cable shows CRC errors.',
      B: 'Correct. Drops without errors mean the frames were fine but the queue overflowed: congestion.',
      C: 'A duplex mismatch shows errors and collisions.',
      D: 'An unsupported optic usually err-disables the port.',
    },
    page: 'counters',
  },
  {
    q: 'A server\'s NIC was hard-set to 100 Mbps full duplex, and the switch port was left on auto. Which result is most likely?',
    options: { A: 'Giants on the server', B: 'The port becomes suspended', C: 'The link never comes up, because the speeds differ', D: 'A duplex mismatch: the switch picks half duplex' },
    answer: 'D',
    explain: {
      A: 'Giants are an MTU problem.',
      B: 'Suspension applies to link-bundle members.',
      C: 'The link comes up; the speed is detected, but the duplex isn\'t.',
      D: 'Correct. With no autonegotiation from the server, the switch detects the speed and assumes half duplex.',
    },
    page: 'counters',
  },
  {
    q: 'Which counter rises when frames shorter than 64 bytes arrive?',
    options: { A: 'Giants', B: 'Output drops', C: 'Runts', D: 'Late collisions' },
    answer: 'C',
    explain: {
      A: 'Giants are too long.',
      B: 'Drops are good frames lost to full queues.',
      C: 'Correct. Runts are below Ethernet\'s minimum frame size.',
      D: 'Late collisions are counted on the half-duplex side of a mismatch.',
    },
    page: 'counters',
  },
  {
    q: 'A port shows "disabled" in show interfaces status, and its description says "Quarantined, ticket 2107". What should the technician do?',
    options: { A: 'Enable it, since staff on that floor need ports', B: 'Leave it shut until ticket 2107 says otherwise', C: 'Replace the cable', D: 'Turn off BPDU guard' },
    answer: 'B',
    explain: {
      A: 'It was shut deliberately; enabling it could reconnect an infected device.',
      B: 'Correct. Administratively down is a human decision; check the reason before reopening.',
      C: 'The cable isn\'t the reason the port is down.',
      D: 'BPDU guard didn\'t shut this port.',
    },
    page: 'port-status',
  },
  {
    q: 'Which situation causes a switch to put a port into the err-disabled state?',
    options: { A: 'An administrator typed shutdown on the interface', B: 'BPDU guard detected a switch on an access port', C: 'The cable was unplugged', D: 'The port was added to a VLAN' },
    answer: 'B',
    explain: {
      A: 'That gives administratively down.',
      B: 'Correct. BPDU guard, port security, link flapping, and unsupported optics are common causes.',
      C: 'An unplugged cable gives notconnect.',
      D: 'VLAN changes don\'t disable a port.',
    },
    page: 'port-status',
  },
  {
    q: 'A 24-port 802.3af switch has a 370 W budget. How many devices drawing the full 15.4 W can it power at once?',
    options: { A: '24 (about 370 W)', B: '12 (about 185 W)', C: '48 (about 740 W)', D: '30 (about 462 W)' },
    answer: 'A',
    explain: {
      A: 'Correct. 24 × 15.4 W = 369.6 W, just inside 370 W.',
      B: '12 devices would use only half the budget.',
      C: 'A 24-port switch has 24 ports, and 740 W is over budget.',
      D: '30 × 15.4 W is 462 W, over budget, and there are only 24 ports.',
    },
    page: 'poe',
  },
  {
    q: 'A new pan-tilt-zoom camera needs 802.3bt Type 3. Which port can power it?',
    options: { A: 'An 802.3af port (15.4 W)', B: 'An 802.3at PoE+ port supplying 30 W', C: 'An 802.3bt port, or a bt injector', D: 'Any port with auto-MDIX' },
    answer: 'C',
    explain: {
      A: '15.4 W is far below the 60 W the camera needs.',
      B: '30 W is still too little: an incorrect standard.',
      C: 'Correct. Only 802.3bt (or an 802.3bt injector) supplies 60 W.',
      D: 'Auto-MDIX is about pairs, not power.',
    },
    page: 'poe',
  },
  {
    q: 'An outdoor camera works all day but reboots every night. The switch is close to its PoE budget. Why does night matter?',
    options: { A: 'Its infrared lights and heater draw more at night', B: 'Crosstalk on the cable gets worse in the cold', C: 'The port is suspended at night', D: 'It streams more video at night, overloading the port' },
    answer: 'A',
    explain: {
      A: 'Correct. Extra night-time draw pushes the switch past its budget.',
      B: 'Crosstalk depends on the cable and terminations, and doesn\'t reboot a powered device.',
      C: 'Suspension isn\'t time-based.',
      D: 'Traffic volume can cause drops, but not a power reboot.',
    },
    page: 'poe',
  },
  {
    q: 'A long-range 40 km optic on a 3-metre patch cord gives errors. What is the likely cause and fix?',
    options: { A: 'Too little light; replace the cable', B: 'Too much light; add an attenuator', C: 'TX and RX are transposed; swap the strands at one end', D: 'An incorrect PoE standard; fit a PoE injector instead' },
    answer: 'B',
    explain: {
      A: 'A short patch loses almost nothing; there\'s too much light, not too little.',
      B: 'Correct. A high-power optic on a short run saturates the far receiver; an attenuator brings it into range.',
      C: 'Transposed strands give no link, not errors.',
      D: 'Optics don\'t use PoE.',
    },
    page: 'transceivers',
  },
  {
    q: 'Which command shows a transceiver\'s transmit and receive power on a Cisco switch?',
    options: { A: 'show power inline', B: 'show interfaces transceiver', C: 'show interfaces counters errors', D: 'show etherchannel summary' },
    answer: 'B',
    explain: {
      A: 'That shows PoE power for powered devices.',
      B: 'Correct. Digital optical monitoring readings appear in show interfaces transceiver.',
      C: 'That shows error counters, not optical power.',
      D: 'That shows link-bundle members.',
    },
    page: 'transceivers',
  },
  {
    q: 'A new IP phone has no link light and no power. The port is fine and the phone has no power adapter. What should be checked before replacing the cable?',
    options: { A: 'The phone\'s voice VLAN on the port', B: 'The MTU setting', C: 'PoE: show power inline for that port', D: 'The polarity of the fiber patch cords' },
    answer: 'C',
    explain: {
      A: 'A VLAN wouldn\'t stop the phone powering on.',
      B: 'MTU doesn\'t affect power or link.',
      C: 'Correct. A PoE device with no power looks like a dead cable; check power first.',
      D: 'A desk phone uses copper.',
    },
    page: 'walkthrough',
  },
  {
    type: 'matching',
    q: 'Match each scenario to the most likely cause.',
    terms: ['No link at either end on a new fiber run', 'Errors rise when a machine nearby runs', 'Third camera denied power', 'Bundle member marked (s)'],
    defs: ['TX/RX transposed', 'Interference', 'Power budget exceeded', 'Suspended port'],
    why: 'Crossed strands give no light; errors that follow a machine are EMI; denied power means the budget is used up; (s) marks a suspended bundle member.',
    page: 'compare',
  },
  {
    type: 'ordering',
    q: 'Put these physical checks in a sensible bottom-to-top order for a port with no link.',
    items: ['Check the link lights at both ends', 'Run show interfaces status for the port\'s state', 'Check PoE with show power inline if the device depends on it', 'Check the cable, patch cords, and transceivers', 'Look at the interface counters once the link is up'],
    why: 'Start with what you can see, read the port\'s state, check power for PoE devices before swapping cables (a powerless device looks like a dead cable), then the physical path; counters only help once the link is up.',
    page: 'compare',
  },
]
