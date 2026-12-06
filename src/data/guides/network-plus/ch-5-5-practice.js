// Practice for chapter 5.5 (Troubleshooting Tools and Protocols). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'Which command shows a Windows PC\'s IP address, gateway, DNS servers, and MAC address?',
    options: { A: 'ipconfig /all', B: 'tracert -d', C: 'netstat -an', D: 'nslookup -debug' },
    answer: 'A',
    explain: {
      A: 'Correct. ipconfig /all lists every adapter\'s settings, including DNS servers and the MAC address.',
      B: 'tracert shows the path to a destination.',
      C: 'netstat shows connections and listening ports.',
      D: 'nslookup queries DNS.',
    },
    page: 'host-config',
  },
  {
    q: 'Which tool finds which unlabelled cable at a patch panel goes to a particular wall jack?',
    options: { A: 'Cable certifier', B: 'Visual fault locator', C: 'Toner and probe', D: 'Wi-Fi analyzer' },
    answer: 'C',
    explain: {
      A: 'A certifier proves a known cable\'s performance; it doesn\'t search for one.',
      B: 'A VFL is for fiber faults.',
      C: 'Correct. The toner puts a tone on the cable, and the probe finds it at the other end.',
      D: 'A Wi-Fi analyzer looks at wireless networks.',
    },
    page: 'copper-tools',
  },
  {
    q: 'Users can reach a server by its IP address but not by its name. Which tool should you use next?',
    options: { A: 'Cable tester', B: 'nslookup', C: 'show power inline', D: 'arp -d' },
    answer: 'B',
    explain: {
      A: 'The address works, so the cable is fine.',
      B: 'Correct. If the address works and the name doesn\'t, check what DNS returns.',
      C: 'PoE has nothing to do with name resolution.',
      D: 'Clearing ARP doesn\'t affect DNS.',
    },
    page: 'dns-tools',
  },
  {
    q: 'Which switch command shows which port a MAC address was learned on?',
    options: { A: 'show interfaces counters', B: 'show ip route', C: 'show ip interface brief', D: 'show mac address-table' },
    answer: 'D',
    explain: {
      A: 'show interfaces counters shows traffic and error counts per port, not MAC addresses.',
      B: 'show ip route shows the routing table.',
      C: 'show ip interface brief lists interfaces and their IP addresses.',
      D: 'Correct. The MAC address table maps each learned MAC address to a port and VLAN.',
    },
    page: 'device-commands',
  },
  {
    q: 'What does a protocol analyzer such as Wireshark do?',
    options: { A: 'Tests copper cables for split pairs and opens along their length', B: 'Captures traffic and decodes each packet layer by layer', C: 'Finds breaks in fiber with red light', D: 'Measures the throughput of a path between two chosen hosts' },
    answer: 'B',
    explain: {
      A: 'That\'s a cable tester.',
      B: 'Correct. It records packets and shows every header and field in readable form.',
      C: 'That\'s a visual fault locator.',
      D: 'That\'s a speed tester such as iPerf.',
    },
    page: 'capture',
  },
]

export const CHECKS = {
  'tools-intro': [
    {
      q: 'What is the best way to choose a troubleshooting tool?',
      options: { A: 'Always start with a protocol analyzer, because it sees every layer at once', B: 'Use whichever tool you know best, since speed matters most in an outage', C: 'Work out what you need to find out, then pick the tool that answers it', D: 'Always start with a cable tester' },
      answer: 'C',
      explain: {
        A: 'A capture is powerful but often slower than a simple command.',
        B: 'A familiar tool may not answer the question at all.',
        C: 'Correct. Each tool answers one kind of question well.',
        D: 'Layer 1 tests are only the right start when the symptoms point there.',
      },
    },
    {
      q: 'Which group of tools works at layer 1?',
      options: { A: 'Toner, cable tester, and visual fault locator', B: 'nslookup, dig, and the hosts file', C: 'netstat, Nmap, and other port scanners in general', D: 'ping and traceroute' },
      answer: 'A',
      explain: {
        A: 'Correct. Hardware tools test the cable, the connectors, and the light.',
        B: 'Those query DNS, at layer 7.',
        C: 'Those look at layer 4 ports.',
        D: 'Those test layer 3 reachability and paths.',
      },
    },
  ],
  'ping-trace': [
    {
      q: 'A PC at 10.61.10.101 pings 10.61.10.150 and gets "Reply from 10.61.10.101: Destination host unreachable." What does this mean?',
      options: { A: 'The target answered the ping but was too busy to reply within the timeout', B: 'A routing loop somewhere in the path sent the packet back', C: 'The DNS name couldn\'t be resolved', D: 'The PC sent ARP for the target on its own subnet and nobody answered' },
      answer: 'D',
      explain: {
        A: 'The message comes from the PC itself, not the target.',
        B: 'A loop shows "TTL expired in transit".',
        C: 'The ping used an address, not a name.',
        D: 'Correct. The error comes from the PC\'s own address because its ARP request got no answer.',
      },
    },
    {
      q: 'A traceroute shows "* * *" at hop 2, but hops 3 and 4 answer and the trace completes. What should you conclude?',
      options: { A: 'Hop 2 is down, so all traffic is being rerouted around it', B: 'Hop 2 doesn\'t send time-exceeded replies, but forwards traffic normally', C: 'The destination is unreachable', D: 'There is a routing loop at hop 2 that keeps sending packets back and forth' },
      answer: 'B',
      explain: {
        A: 'If hop 2 were down, hops 3 and 4 couldn\'t answer.',
        B: 'Correct. Stars in the middle of a working trace are normal.',
        C: 'The trace completes, so the destination is reachable.',
        D: 'A loop shows the same addresses repeating.',
      },
    },
  ],
  'host-config': [
    {
      q: 'ipconfig /all shows the address 169.254.33.7 and no default gateway. What is the most likely cause?',
      options: { A: 'The PC didn\'t get an answer from a DHCP server', B: 'The DNS server is wrong', C: 'The default route on the router is missing or wrong', D: 'The web server is not listening on its port' },
      answer: 'A',
      explain: {
        A: 'Correct. 169.254.x.x is APIPA: the PC gave itself an address after DHCP failed.',
        B: 'A wrong DNS server doesn\'t change the address.',
        C: 'A router\'s routes don\'t affect the PC\'s own address.',
        D: 'A server\'s ports don\'t affect the PC\'s address.',
      },
    },
    {
      q: 'On a PC, the MAC address listed for the gateway in arp -a keeps changing between checks. What could this indicate?',
      options: { A: 'Normal DHCP renewals on the PC every few minutes', B: 'A slow DNS server', C: 'A duplicate IP address or ARP spoofing', D: 'A split pair in the PC\'s patch cable' },
      answer: 'C',
      explain: {
        A: 'DHCP renewals don\'t change the gateway\'s MAC address.',
        B: 'DNS doesn\'t affect the ARP cache.',
        C: 'Correct. Two devices are answering for the gateway\'s address. (A router replacement or some first-hop redundancy setups can change it legitimately, so check before you panic.)',
        D: 'A split pair causes errors, not a different MAC address.',
      },
    },
  ],
  'dns-tools': [
    {
      q: 'nslookup returns "Non-existent domain" for a name. What does this tell you?',
      options: { A: 'The DNS server is unreachable from this PC\'s subnet', B: 'The DNS server answered that there is no such name', C: 'The PC has no IP address and can\'t send queries', D: 'UDP 53 is blocked' },
      answer: 'B',
      explain: {
        A: 'An unreachable server gives "request timed out" instead.',
        B: 'Correct. The server replied NXDOMAIN: the name is misspelled or the record is missing.',
        C: 'Without an address, the query wouldn\'t get an answer at all.',
        D: 'A blocked port means no answer, not an answer saying no.',
      },
    },
    {
      q: 'Which dig command asks the server 10.61.10.7 directly for booking.brightwater.internal?',
      options: { A: 'dig -x booking.brightwater.internal', B: 'dig +trace 10.61.10.7 booking.brightwater.internal', C: 'dig booking.brightwater.internal MX +short', D: 'dig @10.61.10.7 booking.brightwater.internal' },
      answer: 'D',
      explain: {
        A: '-x is for reverse lookups of addresses.',
        B: '+trace follows the lookup from the root servers.',
        C: 'This asks the default server for an MX record.',
        D: 'Correct. @server sends the question to that server.',
      },
    },
  ],
  netstat: [
    {
      q: 'netstat on a server shows "TCP 127.0.0.1:8443 0.0.0.0:0 LISTENING". Why can\'t other PCs connect to port 8443?',
      options: { A: 'The service only listens on the loopback address', B: 'Port 8443 is blocked by every switch on the network', C: 'The service isn\'t running', D: 'The server has no default gateway configured for it' },
      answer: 'A',
      explain: {
        A: 'Correct. 127.0.0.1 accepts connections only from the server itself.',
        B: 'Switches don\'t block ports by default, and the output shows the cause.',
        C: 'It is running: it\'s LISTENING.',
        D: 'A gateway affects other subnets, not this local-only listener.',
      },
    },
    {
      q: 'A PC\'s netstat shows a connection to 172.16.50.10:443 stuck in SYN_SENT. What does that mean?',
      options: { A: 'The connection is working normally', B: 'The other side closed the connection', C: 'The PC sent a SYN and got no reply', D: 'The PC is listening on port 443' },
      answer: 'C',
      explain: {
        A: 'A working connection shows ESTABLISHED.',
        B: 'That would be CLOSE_WAIT.',
        C: 'Correct. Something drops the attempt, or the server is down.',
        D: 'Listening shows LISTENING, on the PC\'s own address.',
      },
    },
  ],
  capture: [
    {
      q: 'You plug a laptop running Wireshark into a spare access port to watch a server\'s traffic, but see almost none of it. Why?',
      options: { A: 'Wireshark can\'t decode TCP traffic from a server', B: 'The switch only sends the laptop frames meant for it', C: 'The server encrypts every frame it sends on the wire', D: 'Access ports block broadcasts' },
      answer: 'B',
      explain: {
        A: 'Wireshark decodes TCP.',
        B: 'Correct. A switch forwards unicast only to the port where the destination is; use SPAN or a tap.',
        C: 'Encryption hides contents but you would still see the packets.',
        D: 'Access ports pass broadcasts in their VLAN.',
      },
    },
    {
      q: 'Which tcpdump command records only DNS traffic to a file?',
      options: { A: 'tcpdump -r dns.pcap port 53', B: 'tcpdump -c 100 -i eth0 -n -v port 53', C: 'tcpdump -i eth0 -w dns.pcap port 53', D: 'tcpdump -i eth0 -n -v port 53' },
      answer: 'C',
      explain: {
        A: '-r reads an existing file.',
        B: '-c stops after 100 packets, and the DNS packets only go to the screen, not to a file.',
        C: 'Correct. -w writes to a file, and "port 53" is the capture filter.',
        D: 'This shows the DNS traffic on screen but doesn\'t save it to a file.',
      },
    },
  ],
  nmap: [
    {
      q: 'An Nmap scan shows port 22 as "closed". What happened?',
      options: { A: 'The host answered with a reset: it\'s reachable but nothing listens on 22', B: 'No answer came back at all, so Nmap gave up waiting for the host to reply', C: 'A firewall dropped the probe before it reached the SSH service', D: 'The SSH service is running and accepted the handshake normally' },
      answer: 'A',
      explain: {
        A: 'Correct. closed = RST from the host.',
        B: 'No answer is reported as filtered.',
        C: 'A dropped probe is reported as filtered.',
        D: 'A running service is reported as open.',
      },
    },
    {
      q: 'What must you have before running Nmap against a network?',
      options: { A: 'A cable tester to check the links being scanned', B: 'Written permission and an agreed scope', C: 'A SPAN session mirroring every port being scanned', D: 'A static IP address on every host' },
      answer: 'B',
      explain: {
        A: 'Nmap needs no hardware tools.',
        B: 'Correct. Unauthorised scanning can be illegal, triggers IDS alerts, and can crash fragile devices.',
        C: 'Nmap sends its own probes; it doesn\'t need a mirror port.',
        D: 'Nmap scans whatever addresses the hosts have.',
      },
    },
  ],
  'discovery-speed': [
    {
      q: 'Which command shows the neighbouring device\'s name, model, port, and IP address on a Cisco switch?',
      options: { A: 'show cdp neighbors detail', B: 'show spanning-tree summary', C: 'show power inline', D: 'show ip route' },
      answer: 'A',
      explain: {
        A: 'Correct. CDP detail adds the neighbour\'s IP address, software version, and more.',
        B: 'show spanning-tree summary shows spanning tree state, not neighbours.',
        C: 'show power inline shows PoE.',
        D: 'show ip route shows routes.',
      },
    },
    {
      q: 'You want to measure throughput and jitter between a floor 2 PC and a server in the closet. Which tool fits?',
      options: { A: 'ping -n 100 from the floor 2 PC to the server in the closet', B: 'An internet speed test site run from the floor 2 PC', C: 'netstat -s on the server during the busiest hours of the day', D: 'iPerf, with a server on one end and a client on the other' },
      answer: 'D',
      explain: {
        A: 'ping measures latency and loss, not throughput.',
        B: 'A speed test site measures the path to the internet, not between your two devices.',
        C: 'netstat -s shows protocol counters, not the throughput of a path.',
        D: 'Correct. iPerf tests between two points you choose, and its UDP mode reports jitter and loss.',
      },
    },
  ],
  'copper-tools': [
    {
      q: 'A basic continuity tester shows every wire connected to the matching pin, but the link has many errors. Which fault could the tester have missed?',
      options: { A: 'An open wire', B: 'A short between two wires', C: 'A split pair', D: 'A wire on the wrong pin' },
      answer: 'C',
      explain: {
        A: 'A continuity tester reports opens.',
        B: 'A continuity tester reports shorts.',
        C: 'Correct. A split pair connects pin to pin correctly but mixes the pairs; it needs a tester that measures crosstalk.',
        D: 'Wrong pins show up on the wire map.',
      },
    },
    {
      q: 'Why is toning harder on a cable that is still patched into a live switch port?',
      options: { A: 'The tone can erase the switch\'s VLAN database and its saved configuration', B: 'An active port can soak up the tone, and PoE can damage some toners', C: 'The probe only detects fiber cables, so a patched copper cable is invisible', D: 'The switch\'s MAC address table cancels out the tone signal on the cable' },
      answer: 'B',
      explain: {
        A: 'A tone doesn\'t touch the switch\'s configuration.',
        B: 'Correct. The tone is easier to find on an unplugged cable, and PoE voltage is a risk to the toner.',
        C: 'The probe is for copper cables.',
        D: 'The MAC address table has nothing to do with the tone.',
      },
    },
  ],
  'fiber-wifi-tools': [
    {
      q: 'What does a visual fault locator do?',
      options: { A: 'Draws a graph of loss along a fiber many kilometres long', B: 'Shines red light into a fiber so breaks and tight bends glow', C: 'Measures the signal strength of every nearby Wi-Fi network', D: 'Copies every bit on a link to a separate monitor port for analysis' },
      answer: 'B',
      explain: {
        A: 'That\'s an OTDR.',
        B: 'Correct. The red light leaks out at the fault, so you can see it.',
        C: 'That\'s a Wi-Fi analyzer.',
        D: 'That\'s a tap.',
      },
    },
    {
      q: 'Wi-Fi in the break room drops every lunchtime, but a Wi-Fi analyzer shows nothing unusual. Which tool could find the cause?',
      options: { A: 'A toner and its probe', B: 'A cable tester', C: 'A spectrum analyzer', D: 'dig and nslookup' },
      answer: 'C',
      explain: {
        A: 'A toner finds cables.',
        B: 'The problem is in the air, not the cable.',
        C: 'Correct. A spectrum analyzer sees non-Wi-Fi energy, such as a microwave oven, which a Wi-Fi analyzer can\'t.',
        D: 'dig queries DNS.',
      },
    },
  ],
  'device-commands': [
    {
      q: 'On a switch, a PC\'s MAC address is learned on Gi0/2, along with forty other MAC addresses. What does that tell you?',
      options: { A: 'Gi0/2 is probably an uplink: follow the address to the next switch', B: 'The PC is plugged directly into Gi0/2 on this switch, not elsewhere', C: 'The MAC address table is full and has stopped learning', D: 'The PC is in the wrong VLAN and is being flooded instead' },
      answer: 'A',
      explain: {
        A: 'Correct. Many addresses on one port means another switch is behind it; CDP shows which.',
        B: 'An access port normally has one or two addresses.',
        C: 'Forty entries is nowhere near full.',
        D: 'The table shows the VLAN separately; nothing here says it\'s wrong.',
      },
    },
    {
      q: 'How can you tell whether a configuration change has been saved?',
      options: { A: 'show vlan brief and show interfaces trunk', B: 'show ip arp followed by show mac address-table', C: 'show interfaces status on every port, then show vlan brief', D: 'Comparing show running-config with show startup-config' },
      answer: 'D',
      explain: {
        A: 'show vlan brief shows VLANs, not whether the config is saved.',
        B: 'show ip arp shows the ARP table.',
        C: 'show interfaces status shows port state.',
        D: 'Correct. Running is in use; startup is what loads after a reload; a difference is an unsaved change.',
      },
    },
  ],
  compare: [
    {
      q: 'Which tool runs on a server and shows which ports that server itself is listening on, without probing over the network?',
      options: { A: 'Nmap', B: 'netstat', C: 'traceroute', D: 'A tap' },
      answer: 'B',
      explain: {
        A: 'Nmap runs from elsewhere and shows what is reachable through the network.',
        B: 'Correct. netstat lists the local listening ports and connections.',
        C: 'traceroute shows the path.',
        D: 'A tap copies a link\'s traffic.',
      },
    },
    {
      type: 'matching',
      q: 'Match each question to the tool that answers it.',
      terms: ['Which cable goes to this jack?', 'Is the fiber patch cord broken?', 'Which channels are the APs here on?', 'What is on the other end of this switch port?'],
      defs: ['Toner and probe', 'Visual fault locator', 'Wi-Fi analyzer', 'CDP or LLDP'],
      why: 'A toner finds cables, a VFL shows fiber faults, a Wi-Fi analyzer reads the air, and CDP/LLDP names the neighbour.',
    },
  ],
}

export const QUIZ = [
  {
    q: 'A user says "the internet is down". Which command should you run on their PC first to check its own address, gateway, and DNS settings?',
    options: { A: 'nmap -sn', B: 'show ip route', C: 'ipconfig /all', D: 'tcpdump -i eth0' },
    answer: 'C',
    explain: {
      A: 'A scan is far more than this question needs, and needs permission.',
      B: 'That runs on a router, not the PC.',
      C: 'Correct. Check the PC\'s settings before testing the network.',
      D: 'A capture is overkill before checking basic settings.',
    },
    page: 'host-config',
  },
  {
    q: 'A ping returns "TTL expired in transit" from a router. What is the most likely problem?',
    options: { A: 'A firewall blocks ICMP', B: 'A routing loop', C: 'The target is powered off', D: 'The DNS name is wrong' },
    answer: 'B',
    explain: {
      A: 'A blocked ping usually times out.',
      B: 'Correct. The packet circled between routers until its TTL reached zero.',
      C: 'An off target times out or is unreachable.',
      D: 'TTL has nothing to do with DNS.',
    },
    page: 'ping-trace',
  },
  {
    q: 'Users can\'t reach a server. A traceroute to it answers from hops 1 and 2, then shows "* * *" for every hop to 30. Where should you look first?',
    options: { A: 'At the PC\'s own DNS settings and the entries in its hosts file', B: 'At the PC\'s own network cable and its switch port', C: 'At hop 1, the default gateway', D: 'At hop 2: its route onward and the next link or firewall' },
    answer: 'D',
    explain: {
      A: 'The trace uses addresses, and DNS doesn\'t stop packets.',
      B: 'Hops 1 and 2 answer, so the PC\'s cable works.',
      C: 'Hop 1 answers and hop 2 is reached through it.',
      D: 'Correct. Everything up to hop 2 works; the problem starts after it.',
    },
    page: 'ping-trace',
  },
  {
    q: 'Which tool shows loss and latency at each hop along a path?',
    options: { A: 'pathping or mtr', B: 'arp -a', C: 'ipconfig /flushdns', D: 'show vlan brief' },
    answer: 'A',
    explain: {
      A: 'Correct. They trace the path, then ping every hop many times.',
      B: 'arp -a shows the ARP cache.',
      C: 'That empties the DNS cache.',
      D: 'That lists VLANs on a switch.',
    },
    page: 'ping-trace',
  },
  {
    q: 'On a Linux server, which command shows the interface addresses?',
    options: { A: 'ipconfig /all', B: 'netstat -r', C: 'ip addr', D: 'show interfaces' },
    answer: 'C',
    explain: {
      A: 'ipconfig is the Windows command.',
      B: 'netstat -r shows the routing table.',
      C: 'Correct. ip addr (or ip a) lists each interface\'s addresses; ip route shows the routes.',
      D: 'show interfaces is a Cisco device command.',
    },
    page: 'host-config',
  },
  {
    q: 'nslookup returns "DNS request timed out" and "Server: UnKnown, Address: 10.61.10.70". The real DNS server is 10.61.10.7. What is the most likely cause?',
    options: { A: 'The name doesn\'t exist in the zone on the DNS server', B: 'The PC is configured with the wrong DNS server address', C: 'The DNS server has no PTR record set up for its own address', D: 'The web server is down' },
    answer: 'B',
    explain: {
      A: 'A missing name gives "Non-existent domain" from a server that answers.',
      B: 'Correct. Nothing answers at 10.61.10.70, a typo for .7.',
      C: '"UnKnown" only means the PC couldn\'t look up the DNS server\'s own name (its PTR record); a missing PTR record wouldn\'t make every query time out.',
      D: 'nslookup never reached a DNS server, let alone the web server.',
    },
    page: 'dns-tools',
  },
  {
    q: 'dig shows "status: SERVFAIL" for a name. What does this mean?',
    options: { A: 'The name doesn\'t exist in the zone at all', B: 'The answer is authoritative and came straight from the zone\'s own server', C: 'The server couldn\'t get an answer, often a DNSSEC or upstream fault', D: 'The lookup worked and returned an address for the name' },
    answer: 'C',
    explain: {
      A: 'A missing name is NXDOMAIN.',
      B: 'Authoritative answers show the aa flag.',
      C: 'Correct. SERVFAIL means the server failed to answer.',
      D: 'A working lookup is NOERROR.',
    },
    page: 'dns-tools',
  },
  {
    type: 'multi',
    q: 'Which TWO netstat states point to a problem worth investigating?',
    options: { A: 'Many SYN_SENT connections to one server', B: 'LISTENING on 0.0.0.0:443 on a web server', C: 'ESTABLISHED connections to the file server', D: 'Many CLOSE_WAIT connections in one program' },
    answers: ['A', 'D'],
    explain: {
      A: 'Correct. Connection attempts get no reply: something drops them or the server is down.',
      B: 'That is exactly what a web server should show.',
      C: 'Established connections are working.',
      D: 'Correct. The program isn\'t closing connections the other side has closed: usually a bug.',
    },
    page: 'netstat',
  },
  {
    q: 'A capture shows each SYN from a PC to port 443 answered immediately by a RST. What does this tell you?',
    options: { A: 'The server is reachable, but nothing listens on 443 or it rejects it', B: 'A firewall silently drops all of the traffic without sending anything back', C: 'The cable has a split pair that corrupts the handshake packets', D: 'The PC is using the wrong DNS server, so it is reaching the wrong host' },
    answer: 'A',
    explain: {
      A: 'Correct. A reset is an active "no"; a silent drop shows no reply at all.',
      B: 'A silent drop gives no reply, not a reset.',
      C: 'A cabling fault causes errors and loss, not clean resets.',
      D: 'The PC is already connecting to an address, so DNS has done its job.',
    },
    page: 'capture',
  },
  {
    q: 'You need a complete copy of a busy fiber uplink\'s traffic, including damaged frames, without loading the switch. What should you use?',
    options: { A: 'A SPAN session on the switch', B: 'A Wi-Fi analyzer', C: 'A toner and probe', D: 'A passive fiber tap' },
    answer: 'D',
    explain: {
      A: 'SPAN can drop copies when busy and doesn\'t copy damaged frames.',
      B: 'This is a wired fiber link.',
      C: 'A toner finds copper cables.',
      D: 'Correct. A tap copies every bit, errors included, and a passive tap needs no power.',
    },
    page: 'capture',
  },
  {
    q: 'In Wireshark, which kind of filter hides packets you have already captured, without deleting them?',
    options: { A: 'A capture filter', B: 'A display filter', C: 'An access list', D: 'A SPAN filter' },
    answer: 'B',
    explain: {
      A: 'A capture filter decides what is recorded in the first place.',
      B: 'Correct. Display filters such as "dns" or "ip.addr == 10.61.10.7" just change what you see.',
      C: 'ACLs run on network devices, not in Wireshark.',
      D: 'SPAN chooses which ports are copied, not what Wireshark shows.',
    },
    page: 'capture',
  },
  {
    q: 'An Nmap scan reports port 8080 as "filtered", while 80 and 443 on the same host show open. What is the most likely explanation?',
    options: { A: 'The service is listening and accepted the probe normally', B: 'The host answered with a reset because nothing listens there', C: 'A firewall or ACL is dropping the probes', D: 'The host is powered off, and nothing on the subnet answered the probe at all' },
    answer: 'C',
    explain: {
      A: 'A listening service shows open.',
      B: 'A reset shows closed.',
      C: 'Correct. filtered means no answer, usually a filtering device.',
      D: 'Other ports on the host answer, so it\'s on.',
    },
    page: 'nmap',
  },
  {
    q: 'Which Nmap command only finds which hosts are up on 10.61.10.0/24, without scanning ports?',
    options: { A: 'nmap -sV 10.61.10.0/24', B: 'nmap -O 10.61.10.0/24', C: 'nmap -p- 10.61.10.0/24', D: 'nmap -sn 10.61.10.0/24' },
    answer: 'D',
    explain: {
      A: '-sV detects service versions on open ports.',
      B: '-O guesses operating systems.',
      C: '-p- scans all 65,535 ports.',
      D: 'Correct. -sn is host discovery only.',
    },
    page: 'nmap',
  },
  {
    q: 'A switch from another vendor is plugged into a Cisco switch. Which protocol is most likely to let each see the other\'s name and port?',
    options: { A: 'LLDP', B: 'CDP', C: 'DHCP', D: 'SNMP traps' },
    answer: 'A',
    explain: {
      A: 'Correct. LLDP is the vendor-neutral standard; on Cisco it may need "lldp run".',
      B: 'CDP is Cisco\'s own protocol, so other vendors may not support it.',
      C: 'DHCP hands out addresses.',
      D: 'Traps report events to a manager, not neighbours.',
    },
    page: 'discovery-speed',
  },
  {
    q: 'An internet speed test on a laptop shows 90 Mbps on a 500 Mbps plan. What should you do before calling the ISP?',
    options: { A: 'Replace the laptop\'s network card with a faster one and test again', B: 'Repeat it from a wired PC near the router to find the slow part', C: 'Run Nmap against the ISP\'s routers to find which one is slow', D: 'Clear the laptop\'s ARP cache and DNS cache, then test again' },
    answer: 'B',
    explain: {
      A: 'There\'s no evidence yet that the laptop is the problem.',
      B: 'Correct. A wired test shows whether the internet line or the local path (often Wi-Fi) is the limit.',
      C: 'Scanning the ISP without permission is never appropriate.',
      D: 'ARP has nothing to do with throughput.',
    },
    page: 'discovery-speed',
  },
  {
    q: 'A cable tester reports "pair 2 open at 41 m" on a 55 m run. What does this tell you?',
    options: { A: 'The cable is too long for Ethernet and must be shortened to 41 m', B: 'The cable is a crossover, so the wires of pair 2 land on different pins', C: 'Pair 2 has a split pair that mixes its wires with another pair', D: 'A wire in pair 2 is broken or unconnected about 41 m from the tester' },
    answer: 'D',
    explain: {
      A: '55 m is well inside the 100 m limit.',
      B: 'A crossover shows as crossed pairs, not an open.',
      C: 'A split pair is a different fault.',
      D: 'Correct. The tester timed the reflection to find where the wire ends.',
    },
    page: 'copper-tools',
  },
  {
    q: 'A new building\'s cabling must be proven to meet Cat 6A for the installer\'s warranty. Which tool is needed?',
    options: { A: 'A certifier', B: 'A toner and probe', C: 'A continuity tester', D: 'A visual fault locator' },
    answer: 'A',
    explain: {
      A: 'Correct. A certifier measures crosstalk, loss, and length against the category\'s limits.',
      B: 'A toner only finds cables.',
      C: 'A continuity tester checks the wire map, not performance.',
      D: 'A VFL is for fiber.',
    },
    page: 'copper-tools',
  },
  {
    q: 'A fiber link to a building 12 km away is down, and the fault is somewhere along the buried run. Which tool locates it?',
    options: { A: 'A visual fault locator', B: 'An OTDR', C: 'A cable tester', D: 'A Wi-Fi analyzer' },
    answer: 'B',
    explain: {
      A: 'A VFL only reaches a few kilometres and needs you to see the fault.',
      B: 'Correct. An OTDR measures reflections along the whole fiber and shows the distance to the break.',
      C: 'A copper cable tester doesn\'t work on fiber.',
      D: 'This is a cable fault, not Wi-Fi.',
    },
    page: 'fiber-wifi-tools',
  },
  {
    q: 'Which switch command shows whether a phone\'s port is delivering power, and how much?',
    options: { A: 'show vlan brief', B: 'show mac address-table', C: 'show power inline', D: 'show ip arp' },
    answer: 'C',
    explain: {
      A: 'show vlan brief lists VLANs and ports.',
      B: 'The MAC table shows learned addresses.',
      C: 'Correct. It shows each port\'s PoE state and watts, and the budget left.',
      D: 'show ip arp maps IP to MAC addresses.',
    },
    page: 'device-commands',
  },
  {
    type: 'ordering',
    q: 'Put these steps in order to find which switch port the PC at 10.61.10.140 is plugged into.',
    items: ['On the core switch that is its gateway, run show ip arp 10.61.10.140 to get its MAC address', 'On the same core switch, run show mac address-table address for that MAC', 'The MAC is on an uplink, so use show cdp neighbors to find the next switch', 'Repeat the MAC address lookup on that switch until it appears on an access port'],
    why: 'IP to MAC with ARP, MAC to port with the MAC table, then CDP to follow an uplink to the next switch.',
    page: 'device-commands',
  },
  {
    type: 'matching',
    q: 'Match each tool to what it tells you.',
    terms: ['netstat', 'Nmap', 'tracert', 'arp -a'],
    defs: ['What this computer listens on and is connected to', 'Which hosts and ports are reachable from here', 'Which routers the packets pass through', 'Which MAC address goes with each IP on this subnet'],
    why: 'Local ports, remote scanning, the path, and the IP-to-MAC cache.',
    page: 'tools-intro',
  },
  {
    q: 'Users on one floor report slow Wi-Fi. Which tool should you take to that floor first?',
    options: { A: 'A Wi-Fi analyzer', B: 'A visual fault locator', C: 'A toner and probe', D: 'tcpdump on the DNS server' },
    answer: 'A',
    explain: {
      A: 'Correct. It shows the channels, overlap, and signal strength where the users are.',
      B: 'A VFL finds fiber faults.',
      C: 'A toner finds cables.',
      D: 'A DNS capture won\'t explain slow Wi-Fi.',
    },
    page: 'fiber-wifi-tools',
  },
]
