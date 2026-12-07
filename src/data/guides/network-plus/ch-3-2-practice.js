// Practice for chapter 3.2 (Network Monitoring Technologies). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'Which protocol does a monitoring server use to poll switches for interface counters?',
    options: { A: 'SNMP', B: 'Syslog', C: 'NetFlow', D: 'LLDP' },
    answer: 'A',
    explain: {
      A: 'Correct. The manager polls agents for MIB values such as ifInOctets.',
      B: 'Syslog carries log messages pushed by devices.',
      C: 'NetFlow exports conversation records, not polled counters.',
      D: 'LLDP discovers neighbours.',
    },
    page: 'snmp',
  },
  {
    q: 'What does flow data tell you that interface counters don\'t?',
    options: { A: 'The exact contents of every packet sent', B: 'The temperature reading inside the switch', C: 'Whether the switch rebooted during the night', D: 'Which hosts and ports carried the traffic' },
    answer: 'D',
    explain: {
      A: 'Flow records have no payload; that needs packet capture.',
      B: 'Temperature comes from SNMP or the device itself.',
      C: 'sysUpTime (SNMP) shows reboots.',
      D: 'Correct. Flows record source, destination, ports, protocol, and byte counts.',
    },
    page: 'flow',
  },
  {
    q: 'Which SNMP version adds authentication and encryption for each user?',
    options: { A: 'v1', B: 'v2c', C: 'v3', D: 'v2c with a long community string' },
    answer: 'C',
    explain: {
      A: 'v1 uses cleartext community strings.',
      B: 'v2c also uses cleartext community strings.',
      C: 'Correct. v3 has users with authentication and privacy.',
      D: 'A longer community string is still sent in cleartext.',
    },
    page: 'snmp-security',
  },
  {
    q: 'What does a SIEM do beyond storing logs?',
    options: { A: 'Assigns IP addresses to devices that log in', B: 'Correlates events from many sources and alerts', C: 'Replaces NTP by timestamping every log itself', D: 'Mirrors switch ports to an analyser on request' },
    answer: 'B',
    explain: {
      A: 'That is DHCP.',
      B: 'Correct. Correlation and alerting are what make it a SIEM.',
      C: 'Accurate time (NTP) is still essential for correlation.',
      D: 'That is port mirroring on the switch.',
    },
    page: 'logs',
  },
  {
    q: 'Why collect a baseline before setting alert thresholds?',
    options: { A: 'To reduce SNMP polling to once a day', B: 'To encrypt the monitoring traffic in transit', C: 'To discover every device on the network', D: 'To learn what normal looks like at each time' },
    answer: 'D',
    explain: {
      A: 'Baselines need regular data, not less of it.',
      B: 'Baselines don\'t encrypt anything.',
      C: 'That is network discovery.',
      D: 'Correct. You can only spot abnormal once you know normal for that hour and day.',
    },
    page: 'baselines',
  },
]

export const CHECKS = {
  'why-monitor': [
    {
      q: 'Which of these is a push method, where the device sends data without being asked?',
      options: { A: 'SNMP Get requests', B: 'Ping checks every minute', C: 'Syslog messages', D: 'API queries for status' },
      answer: 'C',
      explain: {
        A: 'Get requests are the manager polling (pull).',
        B: 'Ping checks are initiated by the monitor (pull).',
        C: 'Correct. Devices send syslog messages as events happen.',
        D: 'Querying an API is pulling data.',
      },
    },
    {
      q: 'In the objective, how do "methods" differ from "solutions"?',
      options: { A: 'Methods are hardware; solutions are software', B: 'Methods collect data; solutions use it for a job', C: 'Methods are for wired networks; solutions for Wi-Fi', D: 'Methods are free; solutions need a license' },
      answer: 'B',
      explain: {
        A: 'Both can be hardware or software.',
        B: 'Correct. SNMP, flows, and logs feed traffic, performance, availability, and configuration monitoring.',
        C: 'Both apply to wired and wireless networks.',
        D: 'Cost isn\'t the distinction.',
      },
    },
  ],
  snmp: [
    {
      q: 'An interface counter reads 1,200,000,000 bytes, then 1,275,000,000 bytes 300 seconds later. What is the average rate?',
      options: { A: '250 kbps', B: '2 Mbps', C: '20 Mbps', D: '75 Mbps' },
      answer: 'B',
      explain: {
        A: 'That\'s the byte rate (250,000 bytes per second) read as bits: it forgets the × 8.',
        B: 'Correct. 75,000,000 × 8 ÷ 300 = 2,000,000 bps.',
        C: 'That is ten times too high.',
        D: 'That treats the byte change as megabits with no time division.',
      },
    },
    {
      q: 'Why are 64-bit (HC) counters used on fast links?',
      options: { A: '32-bit counters can wrap between polls', B: '64-bit counters are encrypted in transit', C: 'Only 64-bit counters work over UDP 161', D: '32-bit counters can\'t count error frames' },
      answer: 'A',
      explain: {
        A: 'Correct. At 1 Gbps a 32-bit byte counter wraps in about 34 seconds.',
        B: 'Counter size has nothing to do with encryption.',
        C: 'Both are carried the same way.',
        D: 'The issue is overflow speed, not what is counted.',
      },
    },
  ],
  'snmp-security': [
    {
      q: 'Which UDP port receives SNMP traps at the manager?',
      options: { A: '161', B: '514', C: '162', D: '2055' },
      answer: 'C',
      explain: {
        A: '161 is where agents listen for polls.',
        B: '514 is syslog.',
        C: 'Correct. Traps and informs go to UDP 162.',
        D: '2055 is a common NetFlow export port.',
      },
    },
    {
      q: 'Which SNMPv3 level both authenticates and encrypts?',
      options: { A: 'noAuthNoPriv', B: 'authNoPriv', C: 'readOnly', D: 'authPriv' },
      answer: 'D',
      explain: {
        A: 'Neither authenticates properly nor encrypts.',
        B: 'Authenticates but doesn\'t encrypt.',
        C: 'Read-only is an access right, not a v3 security level.',
        D: 'Correct. Hash authentication plus AES privacy.',
      },
    },
  ],
  flow: [
    {
      q: 'Which technology samples one in N packets instead of tracking every flow?',
      options: { A: 'NetFlow v5', B: 'sFlow', C: 'IPFIX', D: 'SPAN' },
      answer: 'B',
      explain: {
        A: 'NetFlow v5 tracks flows (sampling is optional, not its design).',
        B: 'Correct. Sampling keeps it light on busy switches.',
        C: 'IPFIX is the standard flow export format, not sample-based by design.',
        D: 'SPAN mirrors whole traffic.',
      },
    },
    {
      q: 'Flow records show a PC sent 40 MB to a cloud server on TCP 443. What can\'t they show?',
      options: { A: 'The destination address', B: 'The protocol and port', C: 'What data was inside', D: 'How many bytes were sent' },
      answer: 'C',
      explain: {
        A: 'Destination IP is a key field.',
        B: 'Protocol and ports are key fields.',
        C: 'Correct. Flow records contain no payload.',
        D: 'Byte counts are part of every record.',
      },
    },
  ],
  'packet-capture': [
    {
      q: 'Which filter decides what is saved to the capture file?',
      options: { A: 'Capture filter', B: 'Display filter', C: 'Port security', D: 'Access list on the switch' },
      answer: 'A',
      explain: {
        A: 'Correct. Unmatched packets are never written.',
        B: 'Display filters only hide packets already captured.',
        C: 'Port security limits MAC addresses on a port.',
        D: 'An ACL filters forwarding, not capture.',
      },
    },
    {
      q: 'A laptop plugged into a spare switch port sees almost none of another PC\'s traffic. Why?',
      options: { A: 'Wireshark needs a paid license to see that traffic', B: 'Unicast frames go only to the destination\'s port', C: 'Packet captures only work when run on a router', D: 'The other PC is using IPv6 instead of IPv4' },
      answer: 'B',
      explain: {
        A: 'Wireshark is free.',
        B: 'Correct. A switch forwards unicast only to the destination port; you need mirroring or a tap.',
        C: 'Capture works on any interface that receives the traffic.',
        D: 'IPv6 traffic is captured the same way.',
      },
    },
  ],
  'port-mirroring': [
    {
      q: 'Which mirroring type carries copies across a routed network inside GRE?',
      options: { A: 'Local SPAN', B: 'RSPAN', C: 'A passive tap', D: 'ERSPAN' },
      answer: 'D',
      explain: {
        A: 'Local SPAN stays on one switch.',
        B: 'RSPAN uses a VLAN between switches, not routing.',
        C: 'A tap is hardware in one link.',
        D: 'Correct. Encapsulated SPAN uses GRE over IP.',
      },
    },
    {
      q: 'The team is hunting CRC errors on a link. Why might port mirroring miss them?',
      options: { A: 'The switch drops errored frames before mirroring', B: 'Mirroring only works on the switch\'s fiber ports', C: 'The switch encrypts every mirrored copy it sends', D: 'CRC errors are recorded only in the flow data' },
      answer: 'A',
      explain: {
        A: 'Correct. A tap copies the raw signal, including errored frames.',
        B: 'Mirroring works on copper and fiber.',
        C: 'Mirrored copies aren\'t encrypted by the switch.',
        D: 'Flow data doesn\'t record CRC errors either.',
      },
    },
  ],
  baselines: [
    {
      q: 'A static "alert above 70%" threshold misses a jump from 5% to 35% at 3 a.m. Which approach would catch it?',
      options: { A: 'Lower the static threshold to 30% all day long', B: 'Alert on any change of more than 10 points', C: 'Use a dynamic threshold from that hour\'s baseline', D: 'Alert on the 24-hour average instead of each poll' },
      answer: 'C',
      explain: {
        A: 'It would catch this, but busy daytime hours sit above 30% and would alert constantly.',
        B: 'Normal morning ramp-ups change by more than 10 points, so this floods you with alerts.',
        C: 'Correct. 35% is far above normal for 3 a.m.',
        D: 'A short spike barely moves a 24-hour average, so it hides the anomaly.',
      },
    },
    {
      q: 'Staff have started ignoring monitoring emails because dozens arrive every day. What is this?',
      options: { A: 'Baseline drift', B: 'Alert fatigue', C: 'Counter wrap', D: 'Configuration drift' },
      answer: 'B',
      explain: {
        A: 'Drift is normal slowly changing, not ignored alerts.',
        B: 'Correct. Too many alerts teach people to ignore them.',
        C: 'Counter wrap is an SNMP counter overflow.',
        D: 'Configuration drift is unrecorded config change.',
      },
    },
  ],
  logs: [
    {
      q: 'Why must every device sending syslog have accurate time?',
      options: { A: 'Syslog won\'t start until NTP has fully synchronised', B: 'So events from all devices line up in one timeline', C: 'The timestamps are used to encrypt every message', D: 'Accurate time lowers each message\'s severity level' },
      answer: 'B',
      explain: {
        A: 'Syslog runs without NTP, just with misleading times.',
        B: 'Correct. Correlation depends on comparable timestamps.',
        C: 'Timestamps don\'t encrypt anything.',
        D: 'Severity is set by the event, not the clock.',
      },
    },
    {
      q: 'Which SIEM step turns differently formatted logs into common fields?',
      options: { A: 'Port mirroring', B: 'Correlation', C: 'Retention policy', D: 'Normalisation' },
      answer: 'D',
      explain: {
        A: 'Mirroring copies traffic, not logs.',
        B: 'Correlation links events after they are normalised.',
        C: 'Retention is how long logs are kept.',
        D: 'Correct. Parsing into time, source, user, action, and result.',
      },
    },
  ],
  api: [
    {
      q: 'The monitoring tool opens a help desk ticket the moment a VPN tunnel goes down. Which mechanism does that?',
      options: { A: 'An SNMP GetBulk request every hour', B: 'A scheduled weekly discovery scan', C: 'A capture display filter on port 443', D: 'A webhook to the help desk API' },
      answer: 'D',
      explain: {
        A: 'GetBulk reads tables from an agent.',
        B: 'Discovery finds devices.',
        C: 'Display filters are for reading captures.',
        D: 'Correct. A webhook calls the other system\'s API when the event happens.',
      },
    },
    {
      q: 'How should an API key used by monitoring be handled?',
      options: { A: 'Like a password, with least privilege', B: 'Kept in the script so it never expires', C: 'Given read/write so one key does all jobs', D: 'Rotated only when someone leaves the team' },
      answer: 'A',
      explain: {
        A: 'Correct. Store securely, read-only where possible, rotate.',
        B: 'Keys should expire and be rotated; a script is also a place keys leak from (for example into source control).',
        C: 'Monitoring needs read access only. One all-powerful key is a bigger loss if it leaks.',
        D: 'Rotate on a schedule as well, and immediately if a key may have leaked.',
      },
    },
  ],
  discovery: [
    {
      q: 'Which discovery source reveals devices that block ping?',
      options: { A: 'A ping sweep of each subnet', B: 'ARP and MAC address tables', C: 'A capture display filter', D: 'The monthly SLA report' },
      answer: 'B',
      explain: {
        A: 'Devices that block ICMP don\'t reply to a sweep.',
        B: 'Correct. Any device that sends traffic appears in these tables.',
        C: 'Display filters read existing captures.',
        D: 'SLA reports don\'t list devices.',
      },
    },
    {
      q: 'Which discovery type shows what appeared or disappeared since last week?',
      options: { A: 'Ad hoc', B: 'Passive survey', C: 'Scheduled', D: 'Port mirroring' },
      answer: 'C',
      explain: {
        A: 'Ad hoc gives a one-off picture.',
        B: 'A passive survey is a Wi-Fi measurement.',
        C: 'Correct. Regular runs build a history of changes.',
        D: 'Mirroring copies traffic.',
      },
    },
  ],
  solutions: [
    {
      type: 'matching',
      q: 'Match each monitoring solution to the question it answers.',
      terms: ['Traffic analysis', 'Performance monitoring', 'Availability monitoring', 'Configuration monitoring'],
      defs: ['Who and what is using the network?', 'How well is it working?', 'Is it up?', 'Has it changed from the standard?'],
      why: 'Traffic analysis looks at usage, performance at quality, availability at up/down, and configuration at changes and compliance.',
    },
    {
      q: 'Which measurement matters most for voice and video quality besides latency?',
      options: { A: 'Uptime percentage', B: 'Jitter', C: 'Number of VLANs', D: 'Config backup size' },
      answer: 'B',
      explain: {
        A: 'Uptime says whether it works, not how smoothly.',
        B: 'Correct. Variation in delay breaks up real-time media.',
        C: 'VLAN count doesn\'t affect call quality.',
        D: 'Backups don\'t affect traffic quality.',
      },
    },
  ],
  compare: [
    {
      q: 'Which pair is "manager asks on a schedule" vs "agent reports at once"?',
      options: { A: 'Flow vs capture', B: 'Poll vs trap', C: 'Syslog vs SIEM', D: 'SPAN vs tap' },
      answer: 'B',
      explain: {
        A: 'Those differ in detail (who vs contents), not who starts.',
        B: 'Correct. Polls go to UDP 161; traps come to UDP 162.',
        C: 'Those differ in analysis, not initiation.',
        D: 'Those are two ways to copy traffic.',
      },
    },
    {
      q: 'Why does a trap sometimes never reach the manager, while an inform does?',
      options: { A: 'Traps use TCP, which times out on busy links', B: 'Informs are always sent twice by default', C: 'Informs are acknowledged and resent if lost', D: 'Traps are only sent outside business hours' },
      answer: 'C',
      explain: {
        A: 'Traps use UDP, which has no delivery guarantee.',
        B: 'Informs are resent only if no acknowledgement arrives.',
        C: 'Correct. The acknowledgement makes informs reliable.',
        D: 'Traps are sent whenever events happen.',
      },
    },
  ],
}

export const QUIZ = [
  {
    q: 'In SNMP, which component runs on the switch and answers requests?',
    options: { A: 'The manager', B: 'The agent', C: 'The collector', D: 'The MIB browser' },
    answer: 'B',
    explain: {
      A: 'The manager is the monitoring system that asks.',
      B: 'Correct. The agent answers from its MIB.',
      C: 'Collectors receive flows or logs.',
      D: 'A MIB browser is a manager-side tool.',
    },
    page: 'snmp',
  },
  {
    q: 'What is an OID?',
    options: { A: 'A numbered address for one MIB value', B: 'An encrypted SNMPv3 user password', C: 'One of the key fields in a flow record', D: 'A syslog severity level from 0 to 7' },
    answer: 'A',
    explain: {
      A: 'Correct. For example 1.3.6.1.2.1.1.5.0 is sysName.',
      B: 'v3 passwords aren\'t OIDs.',
      C: 'Flow fields have their own names.',
      D: 'Severities run from 0 to 7.',
    },
    page: 'snmp',
  },
  {
    q: 'A monitoring graph shows sysUpTime dropped to near zero overnight. What is the most likely cause?',
    options: { A: 'The interface counters wrapped', B: 'The community string changed', C: 'Traffic was unusually low', D: 'The device rebooted' },
    answer: 'D',
    explain: {
      A: 'Counter wrap affects traffic counters, not uptime.',
      B: 'A wrong community stops replies entirely.',
      C: 'Uptime doesn\'t measure traffic.',
      D: 'Correct. Uptime restarts from zero when the agent restarts.',
    },
    page: 'snmp',
  },
  {
    q: 'Which SNMP request changes a value on the device, and so should rarely be allowed?',
    options: { A: 'Get', B: 'GetBulk', C: 'Set', D: 'Trap' },
    answer: 'C',
    explain: {
      A: 'Get only reads.',
      B: 'GetBulk reads tables.',
      C: 'Correct. Set writes, so read-write access is dangerous.',
      D: 'Traps are notifications from the agent.',
    },
    page: 'snmp',
  },
  {
    type: 'multi',
    q: 'Which TWO are problems with SNMP v2c community strings?',
    options: { A: 'They travel in cleartext', B: 'They can\'t be used for traps', C: 'Defaults like public are widely known', D: 'They require a SIEM' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. Anyone capturing traffic learns them.',
      B: 'v2c traps do use a community string.',
      C: 'Correct. Attackers try public and private first.',
      D: 'SNMP has nothing to do with SIEM requirements.',
    },
    page: 'snmp-security',
  },
  {
    q: 'An SNMPv3 user is set to authNoPriv. What is still exposed?',
    options: { A: 'Nothing; it is fully secure', B: 'The username can be forged freely', C: 'The message contents can be read', D: 'The device can be rebooted remotely' },
    answer: 'C',
    explain: {
      A: 'Without privacy, contents aren\'t encrypted.',
      B: 'Authentication prevents forgery.',
      C: 'Correct. Authenticated but not encrypted.',
      D: 'Security level doesn\'t grant reboots.',
    },
    page: 'snmp-security',
  },
  {
    q: 'Which is NOT one of the classic NetFlow flow key fields?',
    options: { A: 'The source IP address', B: 'The destination port', C: 'The input interface', D: 'The packet\'s payload' },
    answer: 'D',
    explain: {
      A: 'Source IP is a key field.',
      B: 'Destination port is a key field.',
      C: 'Input interface is a key field.',
      D: 'Correct. Flow records hold header fields and counts, not payloads.',
    },
    page: 'flow',
  },
  {
    q: 'Which flow format is the IETF standard based on NetFlow v9?',
    options: { A: 'IPFIX', B: 'sFlow', C: 'ERSPAN', D: 'SNMPv3' },
    answer: 'A',
    explain: {
      A: 'Correct. IPFIX is the vendor-neutral version.',
      B: 'sFlow is a separate sampling technology.',
      C: 'ERSPAN mirrors traffic over GRE.',
      D: 'SNMPv3 is a management protocol.',
    },
    page: 'flow',
  },
  {
    q: 'A user reports that one web application keeps disconnecting. Counters and flows look normal. What should the technician do next?',
    options: { A: 'Increase the SNMP polling rate to 1 minute', B: 'Move syslog to a different UDP port', C: 'Run a scheduled network discovery', D: 'Capture the application\'s packets' },
    answer: 'D',
    explain: {
      A: 'More counters won\'t show why the session drops.',
      B: 'The syslog port is unrelated.',
      C: 'Discovery finds devices, not session problems.',
      D: 'Correct. A capture shows resets, retransmissions, or errors in the conversation.',
    },
    page: 'packet-capture',
  },
  {
    q: 'Mirroring two busy 1 Gbps ports, both directions, to one 1 Gbps destination port. What is likely?',
    options: { A: 'Some copies are dropped', B: 'The source ports slow down', C: 'The switch reboots', D: 'Traffic is encrypted' },
    answer: 'A',
    explain: {
      A: 'Correct. The destination can\'t carry up to 4 Gbps of copies.',
      B: 'Mirroring doesn\'t throttle the sources.',
      C: 'Oversubscription drops copies; it doesn\'t crash the switch.',
      D: 'Mirroring doesn\'t encrypt.',
    },
    page: 'port-mirroring',
  },
  {
    q: 'A security team needs a permanent, complete copy of the internet uplink for its IDS. Which is the better choice?',
    options: { A: 'A temporary SPAN session', B: 'SNMP polling every minute', C: 'A network tap on the uplink', D: 'A display filter in Wireshark' },
    answer: 'C',
    explain: {
      A: 'SPAN can drop copies and hides errors; it suits ad hoc work.',
      B: 'Polling gives counters, not traffic.',
      C: 'Correct. A tap in the link copies every frame, errors included, and isn\'t affected by the switch\'s workload.',
      D: 'Display filters only read captures.',
    },
    page: 'port-mirroring',
  },
  {
    q: 'Which baseline period best captures both time-of-day and day-of-week patterns?',
    options: { A: 'One hour of polling', B: 'One business day', C: 'One weekend', D: 'Two to four weeks' },
    answer: 'D',
    explain: {
      A: 'One hour can\'t show daily patterns.',
      B: 'One day misses weekly patterns.',
      C: 'A weekend misses the working week entirely.',
      D: 'Correct. Long enough to see time-of-day and day-of-week patterns.',
    },
    page: 'baselines',
  },
  {
    q: 'Which rule helps prevent brief spikes from paging the on-call engineer?',
    options: { A: 'Alert only if above 90% for 10 minutes', B: 'Alert on the average of the last 24 hours', C: 'Poll every 10 seconds instead of 5 minutes', D: 'Alert the moment any poll exceeds 90%' },
    answer: 'A',
    explain: {
      A: 'Correct. Duration rules ignore momentary spikes.',
      B: 'A 24-hour average hides real problems for hours.',
      C: 'Faster polling sees more short spikes, so more pages.',
      D: 'That pages on every momentary spike.',
    },
    page: 'baselines',
  },
  {
    q: 'An attacker deletes a router\'s local log after breaking in. What still preserves the evidence?',
    options: { A: 'The router\'s saved startup configuration file', B: 'Messages already sent to the syslog collector', C: 'The SNMP read-only community string it uses', D: 'The switch\'s MAC address table entries for it' },
    answer: 'B',
    explain: {
      A: 'The startup configuration doesn\'t hold logs.',
      B: 'Correct. Copies on the collector survive local deletion.',
      C: 'A community string isn\'t a log.',
      D: 'MAC tables don\'t record events.',
    },
    page: 'logs',
  },
  {
    q: 'Which syslog transport adds encryption for messages in transit?',
    options: { A: 'UDP 514 with severity 0', B: 'UDP 162 with an inform', C: 'TCP 6514 with TLS', D: 'UDP 2055 with NetFlow' },
    answer: 'C',
    explain: {
      A: 'Traditional UDP syslog is unencrypted.',
      B: '162 is SNMP traps.',
      C: 'Correct. Syslog over TLS protects contents and delivery.',
      D: '2055 is a common NetFlow port.',
    },
    page: 'logs',
  },
  {
    q: 'A SIEM links 40 failed logins, a foreign login, and a large download into one incident. What capability is this?',
    options: { A: 'Retention', B: 'Normalisation', C: 'Discovery', D: 'Correlation' },
    answer: 'D',
    explain: {
      A: 'Retention keeps logs; it doesn\'t link them.',
      B: 'Normalisation formats logs first.',
      C: 'Discovery finds devices.',
      D: 'Correct. Correlation rules connect related events.',
    },
    page: 'logs',
  },
  {
    q: 'Which monitoring data is most likely to come only through an API rather than SNMP?',
    options: { A: 'A cloud provider\'s VPN tunnel status', B: 'A switch port\'s inbound byte counter', C: 'A router\'s uptime since last reboot', D: 'An interface changing to down state' },
    answer: 'A',
    explain: {
      A: 'Correct. Cloud platforms expose status through their APIs.',
      B: 'Switch counters are classic SNMP values.',
      C: 'sysUpTime is an SNMP value.',
      D: 'Link-down is an SNMP trap or syslog event.',
    },
    page: 'api',
  },
  {
    q: 'A technician is troubleshooting a new branch and runs one discovery scan of its subnet. Which type is this?',
    options: { A: 'Scheduled', B: 'Continuous', C: 'Ad hoc', D: 'Synthetic' },
    answer: 'C',
    explain: {
      A: 'Scheduled scans run automatically and repeatedly.',
      B: 'Discovery isn\'t continuous in this sense.',
      C: 'Correct. Run once, on demand.',
      D: 'Synthetic refers to scripted service tests.',
    },
    page: 'discovery',
  },
  {
    q: 'What is the main reason port scans are run only with written permission?',
    options: { A: 'They look like an attack and trigger alarms', B: 'They reveal every password stored on the host', C: 'Every firewall blocks them unless approved', D: 'They only work from inside a SIEM server' },
    answer: 'A',
    explain: {
      A: 'Correct. IDS and SIEM rules treat scans as reconnaissance, and scanning without permission can break company policy or the law.',
      B: 'A scan shows open ports and services, not passwords.',
      C: 'Many firewalls let scans through; that\'s why they are useful to attackers too.',
      D: 'Scanners such as Nmap run from any computer.',
    },
    page: 'discovery',
  },
  {
    q: 'Every minute, the monitor loads the booking web page and records how long it takes. What is this?',
    options: { A: 'Flow export to a collector', B: 'A synthetic test', C: 'An SNMP trap from the server', D: 'Port mirroring to a sniffer' },
    answer: 'B',
    explain: {
      A: 'Flow export records real traffic.',
      B: 'Correct. A scripted test that finds problems before users do.',
      C: 'Traps are sent by agents on events.',
      D: 'Mirroring copies traffic.',
    },
    page: 'solutions',
  },
  {
    q: 'Which solution would alert when someone adds a VLAN to a switch outside a maintenance window?',
    options: { A: 'Availability monitoring', B: 'Traffic analysis of flows', C: 'Performance monitoring', D: 'Configuration monitoring' },
    answer: 'D',
    explain: {
      A: 'Availability checks up/down status.',
      B: 'Traffic analysis looks at usage.',
      C: 'Performance looks at latency, loss, and utilisation.',
      D: 'Correct. Change messages and backups compared with the golden configuration.',
    },
    page: 'solutions',
  },
  {
    type: 'ordering',
    q: 'Put the flow monitoring pipeline in order.',
    items: ['The router builds a record per conversation', 'The record is exported over UDP', 'The collector stores it', 'An analyser reports top talkers'],
    why: 'Exporters create and send flow records, collectors store them, and analysers turn them into reports.',
    page: 'flow',
  },
  {
    q: 'A switch has logging trap warnings set. Which of these messages reaches the syslog collector?',
    options: { A: '%SYS-5-CONFIG_I: Configured from console', B: '%LINK-3-UPDOWN: Gi0/2 changed state to down', C: '%SYS-6-LOGGINGHOST_STARTSTOP: Logging started', D: 'A level 7 debug message about OSPF hellos' },
    answer: 'B',
    explain: {
      A: 'Level 5 (notification) is less serious than warnings (4), so it isn\'t sent.',
      B: 'Correct. Level 3 (error) is more serious than 4, so it\'s forwarded.',
      C: 'Level 6 (informational) is below the warnings threshold.',
      D: 'Debugging (7) is the least serious level and isn\'t forwarded.',
    },
    page: 'logs',
  },
]
