// Practice for chapter 3.1 (Organizational Processes and Procedures). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'Which diagram shows subnets, VLANs, and how traffic is routed, regardless of where devices physically sit?',
    options: { A: 'A rack diagram', B: 'A logical diagram', C: 'A cable map', D: 'A heat map' },
    answer: 'B',
    explain: {
      A: 'Rack diagrams show device positions in a rack.',
      B: 'Correct. Logical diagrams show how traffic flows.',
      C: 'Cable maps record each cable\'s ends.',
      D: 'Heat maps show Wi-Fi coverage.',
    },
    page: 'diagrams',
  },
  {
    q: 'What does "end of support" (EOS) mean for a switch?',
    options: { A: 'It is no longer sold by the vendor or shops', B: 'Its warranty period has only just started', C: 'No more patches, support, or replacements', D: 'It must be unplugged from the network today' },
    answer: 'C',
    explain: {
      A: 'That describes end of life (EOL) or end of sale.',
      B: 'EOS is the end of the product\'s supported life.',
      C: 'Correct. After EOS nobody will fix or replace it.',
      D: 'It can keep running, at your own risk.',
    },
    page: 'lifecycle',
  },
  {
    q: 'Which agreement states that a provider promises 99.9% uptime and response within 15 minutes?',
    options: { A: 'A service-level agreement', B: 'A license key', C: 'A golden configuration', D: 'A cable certification' },
    answer: 'A',
    explain: {
      A: 'Correct. SLAs define measurable service levels and remedies.',
      B: 'A license grants the right to use software or features.',
      C: 'A golden configuration is a device standard.',
      D: 'Cable certification tests a cable\'s performance.',
    },
    page: 'sla',
  },
  {
    q: 'Before a change is made, what should be written down in case it goes wrong?',
    options: { A: 'The maintenance window\'s end time', B: 'The approver\'s name and role', C: 'A list of the affected users', D: 'A backout plan' },
    answer: 'D',
    explain: {
      A: 'The window\'s timing matters, but it doesn\'t say how to undo anything.',
      B: 'Approval is recorded, but it doesn\'t reverse a failed change.',
      C: 'Knowing who is affected helps notification, not recovery.',
      D: 'Correct. The backout plan says how to undo the change.',
    },
    page: 'change-management',
  },
  {
    q: 'What is a golden (baseline) configuration?',
    options: { A: 'The approved standard for a type of device', B: 'Whatever is running on the device now', C: 'The configuration from the oldest backup', D: 'A configuration that includes every feature' },
    answer: 'A',
    explain: {
      A: 'Correct. New devices are built from it and audited against it.',
      B: 'That\'s the production configuration.',
      C: 'An old backup is just history.',
      D: 'Golden means approved and standard, not maximal.',
    },
    page: 'config-management',
  },
]

export const CHECKS = {
  'why-processes': [
    {
      q: 'Which four families of process does objective 3.1 cover?',
      options: { A: 'Documentation, monitoring, security, and recovery', B: 'Documentation, life cycle, change, and configuration', C: 'Routing, switching, wireless, and security', D: 'Planning, purchasing, installation, and billing' },
      answer: 'B',
      explain: {
        A: 'Monitoring and recovery are chapters 3.2 and 3.3; security is domain 4.',
        B: 'Correct. Documentation, life-cycle, change, and configuration management.',
        C: 'Those are technology areas from other chapters.',
        D: 'Those are business functions, not the objective\'s families.',
      },
    },
    {
      q: 'Why does good documentation shorten an overnight outage?',
      options: { A: 'It speeds up the vendor\'s RMA shipping', B: 'It raises the SLA\'s uptime target', C: 'It removes the need for configuration backups', D: 'It points to the device, port, and saved config' },
      answer: 'D',
      explain: {
        A: 'Shipping speed depends on the support contract, not your documents.',
        B: 'Documents don\'t change what the SLA promises.',
        C: 'Documentation doesn\'t replace configuration backups; you need both.',
        D: 'Correct. The technician knows where to go and what "right" looks like.',
      },
    },
  ],
  diagrams: [
    {
      q: 'A contractor needs to know which rooms a cable run passes through. Which diagram helps?',
      options: { A: 'A physical diagram', B: 'A logical diagram', C: 'A layer 3 diagram', D: 'An IPAM report' },
      answer: 'A',
      explain: {
        A: 'Correct. Physical diagrams show locations and cable runs.',
        B: 'Logical diagrams ignore physical location.',
        C: 'Layer 3 diagrams show subnets and routing.',
        D: 'IPAM tracks addresses.',
      },
    },
    {
      q: 'Which record tells you that room 214\'s jack is patch panel port 2A-07 on IDF2SW Fa0/7?',
      options: { A: 'The rack diagram', B: 'The SLA', C: 'The heat map', D: 'The cable map' },
      answer: 'D',
      explain: {
        A: 'Rack diagrams show which U a device occupies.',
        B: 'SLAs define service levels.',
        C: 'Heat maps show Wi-Fi signal.',
        D: 'Correct. Cable maps record both ends of each cable.',
      },
    },
  ],
  'layer-diagrams': [
    {
      q: 'Which diagram shows which VLANs each trunk carries?',
      options: { A: 'Layer 1', B: 'Layer 3', C: 'Layer 2', D: 'Rack diagram' },
      answer: 'C',
      explain: {
        A: 'Layer 1 shows media, ports, and speeds.',
        B: 'Layer 3 shows subnets and routing.',
        C: 'Correct. VLANs, trunks, and spanning tree are layer 2.',
        D: 'Rack diagrams show positions in a rack.',
      },
    },
    {
      q: 'Which command output gives you the facts for a layer 3 diagram?',
      options: { A: 'show ip route', B: 'show vlan brief', C: 'show cdp neighbors', D: 'show interfaces status' },
      answer: 'A',
      explain: {
        A: 'Correct. Routes, subnets, and gateways are layer 3.',
        B: 'VLANs are layer 2.',
        C: 'CDP neighbors describe physical connections (layer 1/2).',
        D: 'Interface status shows speed, duplex, and link (layer 1).',
      },
    },
  ],
  inventory: [
    {
      q: 'A vendor announces a flaw in one switch model below a certain software version. Which record finds every affected switch fastest?',
      options: { A: 'The cable map', B: 'The heat map', C: 'The asset inventory', D: 'The rack elevation' },
      answer: 'C',
      explain: {
        A: 'Cable maps don\'t track software versions.',
        B: 'Heat maps show Wi-Fi coverage.',
        C: 'Correct. It lists model and software version for every device.',
        D: 'Rack diagrams show positions, not software.',
      },
    },
    {
      q: 'Which license type must be renewed, and may stop working if it lapses?',
      options: { A: 'Perpetual', B: 'Subscription', C: 'Per-device', D: 'Site-wide' },
      answer: 'B',
      explain: {
        A: 'Perpetual licenses are bought once and kept.',
        B: 'Correct. Subscriptions run for a term and must be renewed.',
        C: 'Per-device is how licenses are counted; it can be perpetual or subscription.',
        D: 'A site license covers a location; it says nothing about renewal.',
      },
    },
  ],
  ipam: [
    {
      q: 'A technician gives a printer an address "that looked free," and it conflicts with a DHCP lease. What would have prevented this?',
      options: { A: 'A wireless heat map of the floor', B: 'A signed SLA with the ISP', C: 'A rack diagram of the closet', D: 'Checking the IPAM record first' },
      answer: 'D',
      explain: {
        A: 'Heat maps are for Wi-Fi coverage.',
        B: 'SLAs define service levels.',
        C: 'Rack diagrams don\'t track addresses.',
        D: 'Correct. IPAM shows which ranges are static and which belong to DHCP.',
      },
    },
    {
      q: 'Which is an advantage of an IPAM tool over a spreadsheet?',
      options: { A: 'It reads live DHCP/DNS data and finds unknown addresses', B: 'It removes the need to document any static addresses', C: 'It configures VLANs on switches to match each subnet', D: 'It hands out addresses without needing a DHCP server' },
      answer: 'A',
      explain: {
        A: 'Correct. Tools integrate with DHCP/DNS and scan subnets.',
        B: 'Statics still need recording; the tool just makes it easier.',
        C: 'VLANs are configured on switches; IPAM records them.',
        D: 'IPAM works with DHCP; it doesn\'t replace it.',
      },
    },
  ],
  sla: [
    {
      q: 'About how much downtime does 99.9% availability allow in a 30-day month?',
      options: { A: 'About 4 minutes', B: 'About 43 minutes', C: 'About 7 hours', D: 'About 3.6 days' },
      answer: 'B',
      explain: {
        A: 'That\'s 99.99%.',
        B: 'Correct. A 30-day month has 43,200 minutes; 0.1% of that is 43.2 minutes.',
        C: 'That\'s 99%.',
        D: 'That\'s 99% over a whole year.',
      },
    },
    {
      q: 'An SLA promises a ticket is acknowledged in 15 minutes and fixed in 4 hours. What are those two measures?',
      options: { A: 'Uptime and network latency', B: 'Warranty and license counts', C: 'Firmware and patch levels', D: 'Response and resolution time' },
      answer: 'D',
      explain: {
        A: 'Those are availability and performance.',
        B: 'Those are inventory items.',
        C: 'Those are software management.',
        D: 'Correct. Response = starting work; resolution = fixed.',
      },
    },
  ],
  survey: [
    {
      q: 'Which survey connects to the network while walking and measures real throughput and roaming?',
      options: { A: 'Predictive', B: 'Passive', C: 'Active', D: 'Spectrum analysis' },
      answer: 'C',
      explain: {
        A: 'Predictive surveys are software models.',
        B: 'Passive surveys listen without connecting.',
        C: 'Correct. Active surveys measure performance as a client.',
        D: 'Spectrum analysis looks at raw radio energy and interference, not client performance.',
      },
    },
    {
      q: 'A heat map shows −78 dBm in a room where staff make Wi-Fi calls. What does it mean?',
      options: { A: 'The signal there is excellent for calls', B: 'It\'s too weak for reliable calls', C: 'The channel there is overloaded by users', D: 'It\'s too strong; turn the AP\'s power down' },
      answer: 'B',
      explain: {
        A: 'Excellent is around −30 to −50 dBm.',
        B: 'Correct. Voice typically needs about −67 dBm or better.',
        C: 'Signal strength alone doesn\'t show channel load.',
        D: '−78 dBm is weak, not strong: closer to zero is stronger.',
      },
    },
  ],
  lifecycle: [
    {
      q: 'Which comes first in a product\'s vendor life cycle?',
      options: { A: 'End of support (last date of patches)', B: 'Decommissioning by the customer', C: 'The certificate of destruction', D: 'End of sale (often announced as EOL)' },
      answer: 'D',
      explain: {
        A: 'End of support follows end of life, often years later.',
        B: 'Decommissioning is your process, usually around or before EOS.',
        C: 'Disposal records come last.',
        D: 'Correct. The product stops being sold first; support ends later. (Vendors use the terms slightly differently, but end of support always comes last.)',
      },
    },
    {
      q: 'Why must a router\'s configuration be erased before it\'s recycled?',
      options: { A: 'It holds passwords, keys, and communities', B: 'Recyclers won\'t accept configured routers', C: 'Erasing it renews the vendor\'s warranty', D: 'Erasing it removes the end-of-support date' },
      answer: 'A',
      explain: {
        A: 'Correct. The next owner could read the secrets.',
        B: 'The reason is security, not the recycler.',
        C: 'Erasing doesn\'t affect warranty.',
        D: 'EOS dates are set by the vendor.',
      },
    },
  ],
  software: [
    {
      type: 'ordering',
      q: 'Put a safe software update in order.',
      items: ['Read the release notes', 'Verify the image hash', 'Test on a lab device', 'Back up and open a change request', 'Deploy to one device first'],
      why: 'Understand the update, make sure the file is genuine, prove it in a lab, prepare the change and backup, then roll out in stages.',
    },
    {
      q: 'What is firmware?',
      options: { A: 'A cloud license used by routers', B: 'Low-level software in hardware', C: 'A list of approved configurations', D: 'A type of network patch cable' },
      answer: 'B',
      explain: {
        A: 'Licenses aren\'t firmware.',
        B: 'Correct. For example, boot code or an AP\'s internal software.',
        C: 'That describes golden configurations.',
        D: 'Firmware is software.',
      },
    },
  ],
  'change-management': [
    {
      q: 'Which type of change is low-risk, routine, and pre-approved?',
      options: { A: 'Emergency', B: 'Normal', C: 'Standard', D: 'Backout' },
      answer: 'C',
      explain: {
        A: 'Emergency changes are urgent and fast-tracked.',
        B: 'Normal changes need full review.',
        C: 'Correct. Standard changes follow a written, pre-approved procedure.',
        D: 'A backout is undoing a change, not a type.',
      },
    },
    {
      q: 'What is a change advisory board (CAB) for?',
      options: { A: 'Reviewing and approving changes', B: 'Carrying out the change in the window', C: 'Writing each technician\'s backout plan', D: 'Monitoring the network after changes' },
      answer: 'A',
      explain: {
        A: 'Correct. A group reviews changes so one person\'s blind spot doesn\'t cause an outage.',
        B: 'The assigned technician or team implements the change.',
        C: 'The change owner writes the backout plan; the CAB reviews it.',
        D: 'Monitoring is operations work, not approval.',
      },
    },
  ],
  'config-management': [
    {
      q: 'A switch\'s configuration no longer matches the approved standard, and nobody recorded why. What is this called?',
      options: { A: 'A backout', B: 'Decommissioning', C: 'Configuration drift', D: 'A standard change' },
      answer: 'C',
      explain: {
        A: 'Backout is reversing a change.',
        B: 'Decommissioning is retiring a device.',
        C: 'Correct. Drift is an unrecorded difference from the golden configuration.',
        D: 'A standard change is pre-approved, recorded work, not an unrecorded difference.',
      },
    },
    {
      q: 'Why store configuration backups securely?',
      options: { A: 'They are very large and fill disks', B: 'They contain passwords and keys', C: 'They expire after a week otherwise', D: 'They can only be read once each time' },
      answer: 'B',
      explain: {
        A: 'Configuration files are small.',
        B: 'Correct. Anyone who reads them learns the device\'s secrets.',
        C: 'Backups don\'t expire on their own.',
        D: 'Backups can be read any number of times.',
      },
    },
  ],
  compare: [
    {
      type: 'matching',
      q: 'Match each need to the record that answers it.',
      terms: ['Which U is the switch in?', 'Which subnets route where?', 'When do patches stop?', 'Is it the approved standard?'],
      defs: ['Rack diagram', 'Layer 3 diagram', 'EOS date in the inventory', 'Golden configuration'],
      why: 'Rack diagrams show positions, L3 diagrams show routing, the inventory holds EOS dates, and the golden configuration is the standard.',
    },
    {
      q: 'Which pair is "a copy of what was running" vs "the approved standard"?',
      options: { A: 'Backup vs golden configuration', B: 'Physical vs logical network diagram', C: 'End of life vs end of support', D: 'Software patch vs device firmware' },
      answer: 'A',
      explain: {
        A: 'Correct. A backup records history; golden defines the standard.',
        B: 'Those are two kinds of diagram.',
        C: 'Those are vendor milestones.',
        D: 'Those are kinds of software update.',
      },
    },
  ],
}

export const QUIZ = [
  {
    q: 'What is the main purpose of a physical network diagram?',
    options: { A: 'Showing where devices and cables are', B: 'Showing how packets are routed between subnets', C: 'Listing the software licenses in use', D: 'Recording the uptime targets for each link' },
    answer: 'A',
    explain: {
      A: 'Correct. It shows locations, racks, cable runs, and ports.',
      B: 'That\'s a logical (layer 3) diagram.',
      C: 'Licenses belong in the asset inventory.',
      D: 'Uptime targets belong in an SLA.',
    },
    page: 'diagrams',
  },
  {
    q: 'Which drawing shows each device\'s U position, the patch panels, and the PDUs in a rack?',
    options: { A: 'Cable map', B: 'Heat map', C: 'Logical diagram', D: 'Rack diagram' },
    answer: 'D',
    explain: {
      A: 'Cable maps record cable ends.',
      B: 'Heat maps show Wi-Fi.',
      C: 'Logical diagrams show traffic flow.',
      D: 'Correct. Also called a rack elevation.',
    },
    page: 'diagrams',
  },
  {
    q: 'A layer 1 diagram would include which of these?',
    options: { A: 'The OSPF area of each router', B: 'Cable types and port speeds', C: 'The VLAN allowed on each trunk', D: 'Each subnet\'s gateway address' },
    answer: 'B',
    explain: {
      A: 'Routing is layer 3.',
      B: 'Correct. Layer 1 covers media, ports, and speeds.',
      C: 'VLANs and trunks are layer 2.',
      D: 'Gateways and subnets are layer 3.',
    },
    page: 'layer-diagrams',
  },
  {
    q: 'On a layer 3 diagram, why might a layer 2 access switch such as IDF2SW not appear as a routing hop?',
    options: { A: 'It failed during last night\'s power cut', B: 'It sits in a different building from CoreSW', C: 'It only forwards frames; it doesn\'t route', D: 'Its software license expired last month' },
    answer: 'C',
    explain: {
      A: 'Diagrams show design, not failures.',
      B: 'Location is irrelevant to a logical layer 3 view.',
      C: 'Correct. A layer 2 switch adds no subnets or routing to the picture.',
      D: 'Licensing doesn\'t affect what a diagram shows.',
    },
    page: 'layer-diagrams',
  },
  {
    type: 'multi',
    q: 'Which TWO belong in an asset inventory?',
    options: { A: 'Serial number and location of each switch', B: 'Current CPU utilisation of each device', C: 'Warranty end date and support level', D: 'The full running configuration text' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. Hardware details identify and locate each asset.',
      B: 'Live performance data belongs in monitoring.',
      C: 'Correct. Warranty support details drive replacements.',
      D: 'Configurations belong in configuration management backups.',
    },
    page: 'inventory',
  },
  {
    q: 'A switch fails at 3 a.m. Its support contract says "24×7, 4-hour replacement." Which record told the technician that?',
    options: { A: 'The heat map', B: 'The layer 2 diagram', C: 'The asset inventory', D: 'The golden configuration' },
    answer: 'C',
    explain: {
      A: 'Heat maps cover Wi-Fi.',
      B: 'Layer 2 diagrams show VLANs.',
      C: 'Correct. Warranty and support contract details live in the inventory.',
      D: 'The golden configuration covers settings, not support.',
    },
    page: 'inventory',
  },
  {
    q: 'What does IPAM track?',
    options: { A: 'Switch port speeds and duplex settings', B: 'Subnets, scopes, and address assignments', C: 'Fire suppression zones in each closet', D: 'Votes cast by the change advisory board' },
    answer: 'B',
    explain: {
      A: 'Port settings are on the switch and L1 diagrams.',
      B: 'Correct. IPAM manages the address space.',
      C: 'That\'s facilities documentation.',
      D: 'Approvals live in the change ticket.',
    },
    page: 'ipam',
  },
  {
    q: 'An IPAM tool warns that a subnet is 92% used. Why is that useful?',
    options: { A: 'It shows the whole subnet is insecure', B: 'It means the DHCP server has just failed', C: 'It forces every client lease to renew now', D: 'You can grow it before DHCP runs out' },
    answer: 'D',
    explain: {
      A: 'Utilisation isn\'t a security measure.',
      B: 'The server is fine; it\'s just nearly full.',
      C: 'IPAM doesn\'t force renewals.',
      D: 'Correct. Capacity warnings let you act before devices go without addresses.',
    },
    page: 'ipam',
  },
  {
    q: 'About how much downtime does 99.99% availability allow in a year?',
    options: { A: 'About 8.8 hours', B: 'About 3.6 days', C: 'About 53 minutes', D: 'About 5 minutes' },
    answer: 'C',
    explain: {
      A: 'That\'s 99.9%.',
      B: 'That\'s 99%.',
      C: 'Correct. 0.01% of 525,600 minutes is about 52.6 minutes.',
      D: 'That\'s 99.999%.',
    },
    page: 'sla',
  },
  {
    q: 'The business needs 99.99% uptime, but the only internet link has a 99.9% SLA. What does that suggest?',
    options: { A: 'Add a second, independent link', B: 'The SLA guarantees 99.99% anyway', C: 'Lower the business requirement to 99%', D: 'Ask for a bigger service credit' },
    answer: 'A',
    explain: {
      A: 'Correct. One link can\'t beat its own SLA; redundancy is needed.',
      B: 'The SLA promises 99.9%, ten times more downtime.',
      C: 'The requirement comes from the business, not the link.',
      D: 'Credits don\'t restore lost uptime.',
    },
    page: 'sla',
  },
  {
    q: 'Which survey type predicts coverage from a floor plan before any AP is installed?',
    options: { A: 'Active', B: 'Passive', C: 'Predictive', D: 'Reactive' },
    answer: 'C',
    explain: {
      A: 'Active surveys need an installed network.',
      B: 'Passive surveys listen to existing APs.',
      C: 'Correct. Software models the building and its walls.',
      D: 'Reactive isn\'t a survey type.',
    },
    page: 'survey',
  },
  {
    q: 'A heat map is most often coloured by which measurement?',
    options: { A: 'Signal strength in dBm', B: 'Rack position in U', C: 'Power draw in watts', D: 'Uptime as a percentage' },
    answer: 'A',
    explain: {
      A: 'Correct. Other maps show SNR or channels, but signal strength is the usual one.',
      B: 'That\'s a rack diagram.',
      C: 'Power belongs to the facilities plan.',
      D: 'Uptime belongs to an SLA.',
    },
    page: 'survey',
  },
  {
    q: 'A firewall model reaches end of life (EOL) this year, with end of support in three years. What should the team do now?',
    options: { A: 'Replace it this week, before anything else', B: 'Plan and budget its replacement before EOS', C: 'Stop applying its patches immediately', D: 'Extend its warranty past the EOS date' },
    answer: 'B',
    explain: {
      A: 'It\'s still supported; an orderly plan is better than a rush.',
      B: 'Correct. EOL is the signal to plan; EOS is the deadline.',
      C: 'Patches still arrive until EOS; keep applying them.',
      D: 'Vendors don\'t offer support past end of support; that\'s what EOS means.',
    },
    page: 'lifecycle',
  },
  {
    q: 'Which step belongs in decommissioning a switch?',
    options: { A: 'Adding it to the golden configuration set', B: 'Raising its service-level target to 99.99%', C: 'Upgrading its firmware to the newest release', D: 'Releasing its IPAM entries; marking it retired' },
    answer: 'D',
    explain: {
      A: 'Golden configurations are for devices in service.',
      B: 'SLAs aren\'t set per retired device.',
      C: 'There\'s no point upgrading a device being retired.',
      D: 'Correct. Remove it from IPAM and monitoring, and mark it retired in the inventory (keeping the history), so no stale records remain.',
    },
    page: 'lifecycle',
  },
  {
    q: 'Why verify a software image\'s hash before installing it?',
    options: { A: 'To unlock the device\'s licensed features', B: 'To compress the file before copying it', C: 'To choose the right maintenance window', D: 'To prove it isn\'t corrupt or altered' },
    answer: 'D',
    explain: {
      A: 'Licenses are separate from hashes.',
      B: 'Hashing doesn\'t compress.',
      C: 'Scheduling is a change management step.',
      D: 'Correct. It must match the vendor\'s published value.',
    },
    page: 'software',
  },
  {
    q: 'Why deploy a new switch OS to one device before all the others?',
    options: { A: 'A problem affects one device, not all', B: 'Vendors require one device at a time', C: 'It makes the license cheaper', D: 'It avoids needing a maintenance window' },
    answer: 'A',
    explain: {
      A: 'Correct. Staging limits the damage if the new version misbehaves.',
      B: 'It\'s a good practice, not a vendor rule.',
      C: 'Staging doesn\'t change license cost.',
      D: 'Staged rollouts still use maintenance windows.',
    },
    page: 'software',
  },
  {
    q: 'What happens to an emergency change\'s documentation?',
    options: { A: 'It isn\'t documented at all', B: 'It\'s documented fully afterwards', C: 'It waits for the next CAB meeting first', D: 'It becomes a standard change' },
    answer: 'B',
    explain: {
      A: 'Every change is recorded.',
      B: 'Correct. Speed first, then a full record.',
      C: 'Emergencies can\'t wait for the regular meeting; a smaller group approves them, with a full review afterwards.',
      D: 'An emergency change isn\'t pre-approved routine work.',
    },
    page: 'change-management',
  },
  {
    q: 'What is a maintenance window?',
    options: { A: 'A pre-agreed, low-impact time for changes', B: 'A small window in the network closet door', C: 'The warranty period printed on a device', D: 'The time a UPS can run on its battery alone' },
    answer: 'A',
    explain: {
      A: 'Correct. Users are warned and the business is least affected.',
      B: 'It\'s a time period, not a physical window.',
      C: 'That\'s warranty support.',
      D: 'That\'s UPS runtime.',
    },
    page: 'change-management',
  },
  {
    type: 'ordering',
    q: 'Put the change process in order.',
    items: ['Submit the request', 'Assess risk and plan with a backout', 'Get approval', 'Implement in the maintenance window', 'Verify and document'],
    why: 'A change is requested, assessed and planned, approved, carried out at a safe time, then tested and recorded.',
    page: 'change-management',
  },
  {
    q: 'Which configuration is the one actually running on a live device right now?',
    options: { A: 'Golden', B: 'Backup', C: 'Startup', D: 'Production' },
    answer: 'D',
    explain: {
      A: 'Golden is the approved standard.',
      B: 'Backups are saved copies.',
      C: 'Startup is saved and loaded at boot; it can differ from what is running now.',
      D: 'Correct. On Cisco, the running-config.',
    },
    page: 'config-management',
  },
  {
    q: 'A switch was changed on Tuesday, then lost the change after Friday\'s power cut. What was missed?',
    options: { A: 'Copying the config to TFTP only', B: 'Recording it in the CAB minutes', C: 'An update to the IPAM records', D: 'Saving running config to startup' },
    answer: 'D',
    explain: {
      A: 'A TFTP copy is a backup; the switch still boots from its own startup-config.',
      B: 'Records don\'t change what the switch loads at boot.',
      C: 'IPAM doesn\'t store device configurations.',
      D: 'Correct. Unsaved running-config changes vanish at reboot.',
    },
    page: 'config-management',
  },
  {
    type: 'matching',
    q: 'Match each document or process to its purpose.',
    terms: ['Cable map', 'SLA', 'Change management', 'Golden configuration'],
    defs: ['Records both ends of each cable', 'Defines promised service levels', 'Controls how changes are made', 'Defines the approved device standard'],
    why: 'Each answers a different question: where cables go, what service is promised, how changes happen, and what "correct" looks like.',
    page: 'compare',
  },
  {
    q: 'A contractor will receive Brightwater\'s network diagrams to plan new cabling. Which agreement keeps them from sharing the diagrams?',
    options: { A: 'A service-level agreement', B: 'A non-disclosure agreement', C: 'A memorandum of understanding', D: 'An acceptable use policy' },
    answer: 'B',
    explain: {
      A: 'An SLA sets measurable service targets, not confidentiality.',
      B: 'Correct. An NDA is a promise to keep shared information confidential.',
      C: 'An MOU records intentions between parties; it isn\'t a confidentiality promise.',
      D: 'An AUP tells users how they may use the network.',
    },
    page: 'sla',
  },
  {
    q: 'An SLA promises 99.9% monthly uptime, excluding maintenance windows. The link was down 50 minutes, 20 of them inside a window. Was the SLA breached?',
    options: { A: 'Yes, 50 minutes is over the limit', B: 'No, 30 counted minutes is under 43.2', C: 'Yes, any outage breaches a 99.9% SLA', D: 'No, outages under an hour never count' },
    answer: 'B',
    explain: {
      A: 'The 20 minutes in the maintenance window are excluded, so only 30 count.',
      B: 'Correct. 99.9% of a 30-day month allows 43.2 minutes; only the 30 minutes outside the window count.',
      C: '99.9% allows about 43 minutes of downtime a month.',
      D: 'What counts depends on the agreed percentage and exclusions, not a one-hour rule.',
    },
    page: 'sla',
  },
]
