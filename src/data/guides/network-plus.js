// Original study-guide content mapped to the public CompTIA N10-009 exam objectives.
// Never copy or closely paraphrase a published book's text, structure, figures, or questions.

const ch_1_1 = {
  id: '1.1',
  title: 'The OSI Reference Model',
  objective: 'Explain concepts related to the Open Systems Interconnection (OSI) reference model.',
  minutes: 20,
  summary: 'The seven-layer model network pros use to describe where a device, protocol, or problem lives — and how data is wrapped and unwrapped as it crosses a network.',
  sections: [
    {
      heading: 'Why a model at all?',
      blocks: [
        { type: 'p', text: 'Sending a web page from a server to your phone involves electrical signals, hardware addresses, IP routing, port numbers, encryption, and the HTTP protocol all at once. The OSI model splits that work into seven layers so that each piece can be designed, explained, and troubleshot on its own. Each layer does one job and relies on the layer below it.' },
        { type: 'p', text: 'Real networks run the TCP/IP suite, not "OSI protocols", so the OSI model is a vocabulary rather than software you install. That vocabulary is everywhere: a technician who says "it\'s a layer 1 problem" means the cable, port, or signal, and a "layer 3 switch" is a switch that can also route. On the exam, many questions are really asking "which layer is this?"' },
      ],
    },
    {
      heading: 'The seven layers at a glance',
      blocks: [
        { type: 'diagram', name: 'osi-stack' },
        { type: 'p', text: 'Layers are numbered from the bottom. Layer 1 touches the wire; layer 7 is closest to the user\'s software. Two memory aids, depending on which end you start from:' },
        { type: 'list', items: [
          'Bottom up (1 → 7): "Please Do Not Throw Sausage Pizza Away" — Physical, Data link, Network, Transport, Session, Presentation, Application.',
          'Top down (7 → 1): "All People Seem To Need Data Processing".',
        ] },
      ],
    },
    {
      heading: 'Layer 1 — Physical',
      blocks: [
        { type: 'p', text: 'The physical layer moves raw bits as electrical voltage on copper, pulses of light in fiber, or radio waves. It defines the things you can touch and measure: cable types and pinouts, connectors, signal levels, frequencies, and data rates. It has no idea what the bits mean.' },
        { type: 'list', items: [
          'Unit of data: bits.',
          'Devices that work only here: hubs (repeat every signal out every port except the one it arrived on), repeaters, media converters, and the cables, connectors, and transceivers themselves.',
          'Typical problems: unplugged or damaged cable, bad connector, wrong cable type, too long a run, interference, or no link light.',
        ] },
      ],
    },
    {
      heading: 'Layer 2 — Data link',
      blocks: [
        { type: 'p', text: 'The data link layer moves data between devices on the same local network segment. It packages bits into frames, gives each network interface a hardware (MAC) address, and controls access to the shared medium — for example, CSMA/CD on legacy half-duplex Ethernet and CSMA/CA on Wi-Fi. A MAC address is 48 bits, normally written as six pairs of hexadecimal (base-16: 0–9 and A–F) digits such as 00-1A-2B-3C-4D-5E; you will also see 00:1A:2B:3C:4D:5E and 001A.2B3C.4D5E. The first 24 bits are the OUI (organizationally unique identifier), which identifies the manufacturer; the vendor assigns the last 24. The broadcast MAC address, FF-FF-FF-FF-FF-FF, reaches every device on the segment.' },
        { type: 'p', text: 'Every frame ends with a frame check sequence (FCS): a cyclic redundancy check (CRC), a math checksum of the frame that the receiver recalculates. If the values differ, the frame is corrupt and is silently discarded. Ethernet uses the FCS only to detect errors; it does not resend a dropped frame — recovery is left to a higher layer such as TCP. (Wi-Fi is the exception: 802.11 acknowledges each frame and retransmits at layer 2.)' },
        { type: 'list', items: [
          'Unit of data: frames.',
          'Addresses: MAC addresses.',
          'Devices: switches and bridges (forward frames by MAC address), wireless access points (bridge wireless clients onto the wired LAN), and network interface cards.',
          'Also here: 802.1Q tags, which mark which VLAN (virtual LAN, a logically separate network on shared switches) a frame belongs to, and layer 2\'s two sublayers — Logical Link Control (LLC, IEEE 802.2) and Media Access Control (MAC, defined per medium, e.g. 802.3 Ethernet and 802.11 Wi-Fi).',
          'ARP links layers 2 and 3: it finds the MAC address that belongs to a known IPv4 address on the local segment.',
        ] },
      ],
    },
    {
      heading: 'Layer 3 — Network',
      blocks: [
        { type: 'p', text: 'The network layer gets data from one network to another. It uses logical addresses (IPv4 and IPv6) and chooses a path through routers to reach the destination network. Because MAC addresses only matter on the local segment, a router strips the incoming frame, looks at the IP packet inside, and builds a new frame for the next hop.' },
        { type: 'list', items: [
          'Unit of data: packets.',
          'Addresses: IP addresses.',
          'Devices: routers and layer 3 switches.',
          'Protocols commonly placed here: IPv4, IPv6, ICMP (used by ping — it has no port numbers), IPsec (encryption at layer 3), and routing protocols such as OSPF.',
          'Each router decrements the packet\'s TTL (IPv6: hop limit) and drops it at zero, which stops routing loops. An IPv4 packet larger than the next link\'s MTU can be fragmented.',
        ] },
      ],
    },
    {
      heading: 'Layer 4 — Transport',
      blocks: [
        { type: 'p', text: 'The transport layer delivers data between the right applications on two hosts, using port numbers to tell conversations apart — for example, TCP 443 for HTTPS or UDP 53 for DNS. It is also where the choice between reliability and speed is made.' },
        { type: 'table', head: ['', 'TCP', 'UDP'], rows: [
          ['Connection', 'Connection-oriented: three-way handshake (SYN, SYN-ACK, ACK) before data; FIN and ACK from each side to close', 'Connectionless: just sends'],
          ['Reliability', 'Sequence numbers, acknowledgments, and retransmission of lost data', 'Best effort: no acknowledgments or retransmission'],
          ['Flow control', 'Windowing (the receiver advertises how much data it can accept) slows the sender', 'None'],
          ['Header size', '20 bytes minimum', '8 bytes'],
          ['Unit of data', 'Segment', 'Datagram'],
          ['Good for', 'Web, email, file transfer, SSH', 'Real-time voice and video calls, DNS queries (zone transfers and large replies use TCP 53), DHCP'],
        ] },
      ],
    },
    {
      heading: 'Layers 5, 6, and 7 — Session, Presentation, Application',
      blocks: [
        { type: 'p', text: 'The upper three layers are often grouped together because, in the TCP/IP world, a single application protocol usually handles all three jobs.' },
        { type: 'list', items: [
          'Layer 5 — Session: sets up, manages, and tears down the conversation (session) between applications, including checkpoints and recovery. Examples: remote procedure call (RPC) and NetBIOS session service.',
          'Layer 6 — Presentation: makes sure data arrives in a format the receiver can read — character encoding (ASCII, Unicode), compression, and file formats such as JPEG. Encryption and decryption are traditionally assigned here too, so pick layer 6 when a question says "encryption" — though real protocols such as TLS don\'t fit neatly into a single OSI layer.',
          'Layer 7 — Application: the network services an application uses, such as HTTP/HTTPS, DNS, DHCP, SMTP, FTP, and SSH. The web browser itself is not "layer 7" — the HTTP it speaks is.',
        ] },
        { type: 'p', text: 'Upper-layer data has no special PDU name; it is simply called data. Devices that inspect content at this level — web application firewalls, next-generation firewalls (which identify applications, not just ports), proxies, and application-aware load balancers — are often described as "layer 7" devices.' },
      ],
    },
    {
      heading: 'Encapsulation and decapsulation',
      blocks: [
        { type: 'p', text: 'As data travels down the stack on the sending host, each layer wraps what it received from the layer above with its own header. This is encapsulation. The receiving host does the reverse, moving up the stack and removing one header at a time: decapsulation.' },
        { type: 'diagram', name: 'encapsulation' },
        { type: 'steps', items: [
          'The application creates data (for example, an HTTP request).',
          'Transport adds a TCP or UDP header with source and destination ports → segment or datagram.',
          'Network adds an IP header with source and destination IP addresses → packet.',
          'Data link adds a header with MAC addresses and a trailer with the FCS → frame.',
          'Physical sends the frame as a stream of bits.',
        ] },
        { type: 'p', text: 'Only the data link layer adds a trailer as well as a header. On the receiver, each layer reads only the header added by the same layer on the sender. Devices make decisions at their highest layer: a switch on MAC addresses, a router on IP addresses, and a firewall rule for TCP 443 on IP addresses plus ports.' },
      ],
    },
    {
      heading: 'Using the model to troubleshoot',
      blocks: [
        { type: 'p', text: 'Because each layer depends on the one below it, a failure low in the stack breaks everything above it. That is why many technicians work bottom-up: Is there a link light (layer 1)? Does the switch see the device\'s MAC address (layer 2)? Does the host have a valid IP address and default gateway (the router that leads off the local network), and can it ping (layer 3)? Is the port open (layer 4)? Does the application respond (layer 7)?' },
        { type: 'p', text: 'Top-down (start at the application) and divide-and-conquer (start in the middle, for example with a ping) are equally valid approaches — choose the one that fits the symptoms.' },
      ],
    },
    {
      heading: 'OSI compared with the TCP/IP model',
      blocks: [
        { type: 'table', head: ['TCP/IP model (4 layers)', 'OSI layers it covers'], rows: [
          ['Application', '5 Session, 6 Presentation, 7 Application'],
          ['Transport', '4 Transport'],
          ['Internet', '3 Network'],
          ['Network access (link)', '1 Physical, 2 Data link'],
        ] },
        { type: 'p', text: 'Some references split network access into separate physical and data link layers, giving a five-layer model. When an exam question says "layer 3" or "layer 7", assume it means the OSI numbering.' },
      ],
    },
  ],
  tips: [
    'Learn each layer\'s PDU: bits (1), frames (2), packets (3), segments or datagrams (4), data (5–7).',
    'Tie addresses to layers: MAC = layer 2, IP = layer 3, port number = layer 4.',
    'When a question describes a device, ask what it makes decisions on — signals only (layer 1), MAC addresses (layer 2), IP addresses (layer 3), or content (layer 7).',
  ],
  traps: [
    'A hub is layer 1 and a switch is layer 2, even though they look alike — the switch reads MAC addresses and forwards to one port; the hub repeats out every other port.',
    'The FCS lets layer 2 detect a corrupt frame, but Ethernet does not fix or resend it. On Ethernet, recovery is left to TCP (layer 4) or the application.',
    'A "layer 3 switch" is a switch that can also route between VLANs; that does not make every switch a layer 3 device.',
    'The application layer is the protocol (HTTP, DNS), not the program (the browser).',
    'Collision vs broadcast domains: each switch port is its own collision domain, and a hub is one shared collision domain. A router (or a VLAN boundary) separates broadcast domains; a switch does not.',
  ],
  keyTerms: [
    { term: 'PDU (protocol data unit)', def: 'The name for a unit of data at a given layer: bit, frame, packet, segment/datagram, or data.' },
    { term: 'Encapsulation', def: 'Adding a layer\'s header (and, at layer 2, trailer) around the data handed down from the layer above.' },
    { term: 'Decapsulation', def: 'Removing headers one layer at a time as data moves up the stack on the receiver.' },
    { term: 'MAC address', def: 'A 48-bit hardware address used to deliver frames on the local segment (layer 2).' },
    { term: 'FCS (frame check sequence)', def: 'A cyclic redundancy check (CRC) — a math checksum — in the frame trailer that lets the receiver detect corrupted frames.' },
    { term: 'Port number', def: 'A 16-bit layer 4 value that identifies the application or service on a host.' },
    { term: 'Three-way handshake', def: 'SYN, SYN-ACK, ACK — how TCP establishes a connection before sending data.' },
  ],
  labs: [
    { href: '/study-hub/labs/network-plus-fundamentals/lab1-network-topology', label: 'Lab 1 — Build and document a topology (cabling at layer 1, addressing at layer 3)' },
  ],
}

const NETWORK_PLUS_GUIDE = {
  cert: 'network-plus',
  title: 'Network+ N10-009 Study Guide',
  domains: [
    {
      key: '1.0 Networking Concepts',
      chapters: [
        ch_1_1,
        { id: '1.2', title: 'Networking Appliances, Applications, and Functions', ready: false },
        { id: '1.3', title: 'Cloud Concepts and Connectivity', ready: false },
        { id: '1.4', title: 'Ports, Protocols, Services, and Traffic Types', ready: false },
        { id: '1.5', title: 'Transmission Media and Transceivers', ready: false },
        { id: '1.6', title: 'Network Topologies, Architectures, and Types', ready: false },
        { id: '1.7', title: 'IPv4 Addressing and Subnetting', ready: false },
        { id: '1.8', title: 'Modern Network Environments', ready: false },
      ],
    },
  ],
}

export default NETWORK_PLUS_GUIDE
